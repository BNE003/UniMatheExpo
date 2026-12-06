/**
 * Karteikarten-Speicher (FlashcardStore in Models/Flashcards.swift): Themen im Stapel, Lernstand je Karte
 * und Tagesfortschritt. Synchroner Key-Value-Speicher; Komponenten abonnieren Änderungen mit
 * `useFlashcardStore()`. Alle Karten sind frei zugänglich.
 */
import Storage from 'expo-sqlite/kv-store';
import { useSyncExternalStore } from 'react';

import { loadFlashcards } from '@/content/load';
import type { Flashcard, Lang } from '@/content/types';
import {
  type CardRating,
  type CardState,
  type DailyProgress,
  type FlashcardCounts,
  type StudyQueue,
  cardSeed,
  decodeCardState,
  newCardState,
  nextDueDate,
  progressOn,
  queueCounts,
  schedule,
  studyDayIndex,
  studyQueue,
} from '@/domain/flashcards';
import { getPlan } from '@/storage/learningPlan';

const KEYS = {
  stack: 'flashcards.stack.v1',
  states: 'flashcards.states.v1',
  daily: 'flashcards.daily.v2',
} as const;

function read<T>(key: string, parse: (raw: unknown) => T | null): T | null {
  try {
    const value = Storage.getItemSync(key);
    return value ? parse(JSON.parse(value)) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    Storage.setItemSync(key, JSON.stringify(value));
  } catch {
    // Speichern ist Komfort; ein Fehler darf die Abfrage nicht blockieren.
  }
}

interface Snapshot {
  stack: ReadonlySet<string>;
  states: Readonly<Record<string, CardState>>;
  daily: DailyProgress;
}

let snapshot: Snapshot | null = null;
const listeners = new Set<() => void>();

function current(): Snapshot {
  if (snapshot) return snapshot;
  const stack = read(KEYS.stack, (raw) => (Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string') : null));
  const states = read(KEYS.states, (raw) => {
    if (!raw || typeof raw !== 'object') return null;
    const result: Record<string, CardState> = {};
    for (const [id, value] of Object.entries(raw)) {
      const state = decodeCardState(value);
      if (state) result[id] = state;
    }
    return result;
  });
  const daily = read(KEYS.daily, (raw) => {
    const v = raw as Partial<DailyProgress> | null;
    return v && typeof v.day === 'number' ? { day: v.day, newCards: v.newCards ?? 0, reviews: v.reviews ?? 0 } : null;
  });
  snapshot = {
    // Erster Start: Themen aus dem Lernplan übernehmen (FlashcardStore.restore).
    stack: new Set(stack ?? (getPlan()?.selectedTopicIds ?? []).filter((id) => flashcardTopicIds('de').includes(id))),
    states: states ?? {},
    daily: daily ?? { day: studyDayIndex(Date.now()), newCards: 0, reviews: 0 },
  };
  return snapshot;
}

function update(next: Partial<Snapshot>) {
  snapshot = { ...current(), ...next };
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Abonniert Stapel, Lernstände und Tagesfortschritt. */
export function useFlashcardStore(): Snapshot {
  return useSyncExternalStore(subscribe, current, current);
}

// Karten

const cache: Partial<Record<Lang, { topicIds: string[]; byTopic: Map<string, Flashcard[]> }>> = {};

function library(lang: Lang) {
  let entry = cache[lang];
  if (!entry) {
    const file = loadFlashcards(lang);
    entry = { topicIds: file.decks.map((d) => d.topicId), byTopic: new Map(file.decks.map((d) => [d.topicId, d.cards])) };
    cache[lang] = entry;
  }
  return entry;
}

/** Themen mit Karten, in Dateireihenfolge. */
export const flashcardTopicIds = (lang: Lang) => library(lang).topicIds;
export const cardsForTopic = (lang: Lang, topicId: string) => library(lang).byTopic.get(topicId) ?? [];

/** Karten der Themen im Stapel, in Dateireihenfolge. */
export function stackCards(lang: Lang, store: Snapshot = current()): Flashcard[] {
  return flashcardTopicIds(lang)
    .filter((id) => store.stack.has(id))
    .flatMap((id) => cardsForTopic(lang, id));
}

// Stapel

export function toggleStack(topicId: string) {
  const stack = new Set(current().stack);
  if (stack.has(topicId)) stack.delete(topicId);
  else stack.add(topicId);
  write(KEYS.stack, [...stack]);
  update({ stack });
}

// Lernstand

export const stateFor = (card: Flashcard, store: Snapshot = current()): CardState => store.states[card.id] ?? newCardState();

export function dueQueue(lang: Lang, now = Date.now(), store: Snapshot = current()): StudyQueue {
  return studyQueue(stackCards(lang, store), (c) => stateFor(c, store), store.daily, now);
}

export function dueCounts(lang: Lang, now = Date.now(), store: Snapshot = current()): FlashcardCounts {
  return queueCounts(dueQueue(lang, now, store), (c) => stateFor(c, store));
}

export function nextStackDueDate(lang: Lang, now = Date.now(), store: Snapshot = current()): number | null {
  return nextDueDate(stackCards(lang, store), (c) => stateFor(c, store), now);
}

/** Lernstand nach einer Bewertung, ohne zu speichern (für die Beschriftung der Knöpfe). */
export function previewRating(card: Flashcard, rating: CardRating, now = Date.now()): CardState {
  return schedule(stateFor(card), rating, cardSeed(card.id), now);
}

/** Alles, was zum Rückgängigmachen einer Bewertung nötig ist. */
export interface RatingUndo {
  cardId: string;
  previous?: CardState;
  previousDaily: DailyProgress;
}

export function rateCard(card: Flashcard, rating: CardRating, now = Date.now()): RatingUndo {
  const store = current();
  const undo: RatingUndo = { cardId: card.id, previous: store.states[card.id], previousDaily: store.daily };
  const before = stateFor(card, store);
  const states = { ...store.states, [card.id]: previewRating(card, rating, now) };
  const today = { ...progressOn(store.daily, now) };
  if (before.phase === 'new') today.newCards += 1;
  if (before.phase === 'review') today.reviews += 1;
  write(KEYS.states, states);
  write(KEYS.daily, today);
  update({ states, daily: today });
  return undo;
}

export function undoRating(undo: RatingUndo) {
  const states = { ...current().states };
  if (undo.previous) states[undo.cardId] = undo.previous;
  else delete states[undo.cardId];
  write(KEYS.states, states);
  write(KEYS.daily, undo.previousDaily);
  update({ states, daily: undo.previousDaily });
}

// Lernrunde: zuletzt gewählte Reihenfolge (iOS: @AppStorage flashcards.round.shuffle)

const SHUFFLE_KEY = 'flashcards.round.shuffle';
export function loadRoundShuffle(): boolean {
  try {
    return Storage.getItemSync(SHUFFLE_KEY) === '1';
  } catch {
    return false;
  }
}
export const saveRoundShuffle = (shuffle: boolean) => {
  try {
    Storage.setItemSync(SHUFFLE_KEY, shuffle ? '1' : '0');
  } catch {
    // Komfort
  }
};
