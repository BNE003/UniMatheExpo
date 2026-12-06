/**
 * Abläufe der Karteikarten:
 * - useReviewSession: tägliche Abfrage wie bei Anki (FlashcardReviewSession in FlashcardReviewView.swift).
 *   Lernkarten kommen genau dann, wenn ihr Schritt abgelaufen ist, dazwischen Wiederholungen und neue
 *   Karten; ist nichts anderes mehr da, werden Lernkarten vorgezogen.
 * - useRoundSession: freie Runde durch ein Thema mit „Gewusst“/„Nochmal“ (FlashcardRoundSession in
 *   FlashcardRoundView.swift); ändert den Lernstand des verteilten Wiederholens nicht.
 */
import { useState } from 'react';

import type { Flashcard, Lang } from '@/content/types';
import { type CardRating, type FlashcardCounts, LEARN_AHEAD_MS, isInLearning, nextRollover } from '@/domain/flashcards';
import { type RatingUndo, dueQueue, rateCard, stateFor, undoRating } from '@/storage/flashcards';

interface ReviewState {
  current: Flashcard | null;
  main: Flashcard[];
  /** Karten in der Lern- oder Neulernphase, die heute noch einmal kommen. */
  learning: Flashcard[];
  done: number;
  total: number;
  /** Zählt jede vorgelegte Karte, damit auch eine wiederholte Karte neu erscheint. */
  turn: number;
  history: { undo: RatingUndo; card: Flashcard; main: Flashcard[]; learning: Flashcard[]; done: number }[];
}

function takeLearning(learning: Flashcard[], limit: number): [Flashcard | null, Flashcard[]] {
  let best = -1;
  learning.forEach((card, i) => {
    const due = stateFor(card).due;
    if (due <= limit && (best < 0 || due < stateFor(learning[best]).due)) best = i;
  });
  if (best < 0) return [null, learning];
  return [learning[best], learning.filter((_, i) => i !== best)];
}

function pickNext(state: Omit<ReviewState, 'current'>, now: number): ReviewState {
  let [card, learning] = takeLearning(state.learning, now);
  let main = state.main;
  if (!card && main.length > 0) [card, main] = [main[0], main.slice(1)];
  if (!card) [card, learning] = takeLearning(learning, now + LEARN_AHEAD_MS);
  return { ...state, current: card, main, learning };
}

function startReview(lang: Lang): ReviewState {
  const now = Date.now();
  const queue = dueQueue(lang, now);
  return pickNext(
    { main: queue.main, learning: queue.learning, done: 0, total: queue.main.length + queue.learning.length, turn: 0, history: [] },
    now,
  );
}

export function useReviewSession(lang: Lang) {
  const [state, setState] = useState(() => startReview(lang));

  const rate = (rating: CardRating) => {
    const s = state;
    const card = s.current;
    if (!card) return;
    const now = Date.now();
    const undo = rateCard(card, rating, now);
    const next = stateFor(card);
    const comesBack = isInLearning(next) && next.due < nextRollover(now);
    setState(
      pickNext(
        {
          ...s,
          learning: comesBack ? [...s.learning, card] : s.learning,
          done: comesBack ? s.done : s.done + 1,
          turn: s.turn + 1,
          history: [...s.history, { undo, card, main: s.main, learning: s.learning, done: s.done }],
        },
        now,
      ),
    );
  };

  /** Letzte Bewertung zurücknehmen und die Karte erneut vorlegen. */
  const undo = () => {
    const s = state;
    const last = s.history[s.history.length - 1];
    if (!last) return;
    undoRating(last.undo);
    setState({ ...s, current: last.card, main: last.main, learning: last.learning, done: last.done, turn: s.turn + 1, history: s.history.slice(0, -1) });
  };

  /** Verbleibende Karten je Phase (einschließlich der aktuellen). */
  const counts: FlashcardCounts = { new: 0, learning: 0, review: 0 };
  const seen = new Set<string>();
  for (const card of [...(state.current ? [state.current] : []), ...state.main, ...state.learning]) {
    if (seen.has(card.id)) continue;
    seen.add(card.id);
    const phase = stateFor(card).phase;
    if (phase === 'new') counts.new++;
    else if (phase === 'review') counts.review++;
    else counts.learning++;
  }
  const learningDues = state.learning.map((c) => stateFor(c).due);

  return {
    current: state.current,
    done: state.done,
    total: state.total,
    turn: state.turn,
    canUndo: state.history.length > 0,
    isFinished: state.current === null,
    counts,
    /** Lernkarten, die heute noch kommen, aber erst nach dem Vorziehen-Fenster fällig sind. */
    nextLearningDue: learningDues.length ? Math.min(...learningDues) : null,
    rate,
    undo,
  };
}

// ---------------------------------------------------------------------------

function shuffled<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

interface RoundState {
  cards: Flashcard[];
  index: number;
  /** Selbsteinschätzung je Karte der aktuellen Runde */
  knew: Record<string, boolean>;
  turn: number;
  isShuffled: boolean;
}

export function useRoundSession(initialCards: Flashcard[], initiallyShuffled: boolean) {
  const [state, setState] = useState(
    (): RoundState => ({
      cards: initiallyShuffled ? shuffled(initialCards) : initialCards,
      index: 0,
      knew: {},
      turn: 0,
      isShuffled: initiallyShuffled,
    }),
  );

  const answer = (didKnow: boolean) => {
    const s = state;
    const card = s.cards[s.index];
    if (!card) return;
    setState({ ...s, knew: { ...s.knew, [card.id]: didKnow }, index: s.index + 1, turn: s.turn + 1 });
  };

  const goBack = () => {
    const s = state;
    if (s.index === 0) return;
    const knew = { ...s.knew };
    delete knew[s.cards[s.index - 1].id];
    setState({ ...s, index: s.index - 1, knew, turn: s.turn + 1 });
  };

  /** Neue Runde mit den angegebenen Karten (Reihenfolge wie im Stapel oder neu gemischt). */
  const restart = (cards: Flashcard[], shuffle: boolean) => {
    setState((s) => ({ cards: shuffle ? shuffled(cards) : cards, index: 0, knew: {}, turn: s.turn + 1, isShuffled: shuffle }));
  };

  const current = state.cards[state.index] ?? null;
  const knownCount = state.cards.filter((c) => state.knew[c.id] === true).length;
  const missedCards = state.cards.filter((c) => state.knew[c.id] === false);
  return {
    cards: state.cards,
    index: state.index,
    total: state.cards.length,
    turn: state.turn,
    isShuffled: state.isShuffled,
    current,
    isFinished: current === null,
    canGoBack: state.index > 0 && current !== null,
    knownCount,
    missedCards,
    answer,
    goBack,
    restart,
  };
}
