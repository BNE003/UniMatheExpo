/**
 * Lernstand der Lektionen ab UniMathe 2.0 (LessonProgressStore, LessonArchiveStore und EarlierLesson in
 * Models/LessonProgress.swift). Die Übernahme aus 1.x läuft beim ersten Zugriff von selbst.
 */
import Storage from 'expo-sqlite/kv-store';
import { useSyncExternalStore } from 'react';

import { loadLegacySteps } from '@/content/files';
import type { CatalogChapter, Lang, Localized } from '@/content/types';
import { archivedTiles, catalogTile, lessonStepIds } from '@/domain/catalog';
import {
  archiveResumeStep,
  decodeArchive,
  finishArchive,
  finishProgress,
  isArchiveInProgress,
  lessonStatusOf,
  markCompleted,
  recordArchive,
  recordStep,
  resumeStepOf,
  type ArchiveEntry,
  type LessonStatus,
  type ProgressByTopic,
  type TopicProgress,
} from '@/domain/lessonProgress';
import { legacyArchiveEntries, readLegacyProgress } from '@/domain/progressMigration';
import { useLang } from '@/i18n';

import { setTopicCompleted } from './learningPlan';
import { getLessonProgress, readKey, setTopicProgress, subscribeLessonProgress, writeKey } from './progressState';

export type { ArchiveEntry, LessonStatus, ProgressByTopic } from '@/domain/lessonProgress';
export { getLessonProgress } from './progressState';

// ---------------------------------------------------------------------------
// Lernstand von 2.0

/** Abonniert den Lernstand aller Themen; auszuwerten mit `lessonStatus` und `knownChapters`. */
export function useLessonProgress(): ProgressByTopic {
  return useSyncExternalStore(subscribeLessonProgress, getLessonProgress, getLessonProgress);
}

/** Stand der Lektion in einer Sprache; undefined, wenn dort noch nichts gesehen und nichts abgehakt wurde. */
export const lessonStatus = (topicId: string, lang: Lang, progress: ProgressByTopic = getLessonProgress()): LessonStatus | undefined =>
  progress[topicId] && lessonStatusOf(progress[topicId], lessonStepIds(topicId, lang));

/** Stand der Lektion in der Sprache der App, aktualisiert sich von selbst. */
export function useLessonStatus(topicId: string): LessonStatus | undefined {
  return lessonStatus(topicId, useLang(), useLessonProgress());
}

/**
 * Kapitel der angezeigten Lektion, deren Stoff aus UniMathe 1.0 bekannt ist. Nur ein Hinweis, zählt nicht zum
 * Fortschritt. `firstStep` ist die ID des Schritts, mit dem das Kapitel beginnt.
 */
export function knownChapters(topicId: string, lang: Lang, progress: ProgressByTopic = getLessonProgress()): CatalogChapter[] {
  const known = progress[topicId]?.knownChapters ?? [];
  if (known.length === 0) return [];
  const steps = new Set(lessonStepIds(topicId, lang));
  return catalogTile(topicId)?.chapters.filter((c) => known.includes(c.id) && steps.has(c.firstStep)) ?? [];
}

export const useKnownChapters = (topicId: string): CatalogChapter[] => knownChapters(topicId, useLang(), useLessonProgress());

function update(topicId: string, change: (old: TopicProgress | undefined) => TopicProgress | undefined) {
  const old = getLessonProgress()[topicId];
  const next = change(old);
  if (!next || next === old) return;
  setTopicProgress(topicId, next);
  if (next.isFinished) setTopicCompleted(topicId, true);
}

/** Schritt (0-basiert), bei dem es weitergeht; null heißt von vorn. */
export const resumeLessonStep = (lang: Lang, topicId: string): number | null =>
  resumeStepOf(getLessonProgress()[topicId], lessonStepIds(topicId, lang));

/** Bei jedem gezeigten Schritt aufrufen. Der letzte Schritt schließt die Lektion ab, auch im Lernplan. */
export const recordLessonStep = (lang: Lang, topicId: string, step: number) =>
  update(topicId, (old) => recordStep(old, lessonStepIds(topicId, lang), step, Date.now()));

/** „Fertig“: abgeschlossen markieren, nächstes Mal wieder vorne beginnen. */
export const finishLesson = (lang: Lang, topicId: string) =>
  update(topicId, (old) => finishProgress(old, lessonStepIds(topicId, lang), Date.now()));

/** Von Hand abhaken oder wieder öffnen, zugleich im Lernplan. */
export function setLessonCompleted(lang: Lang, topicId: string, completed: boolean) {
  update(topicId, (old) => markCompleted(old, completed, lessonStepIds(topicId, lang), Date.now()));
  setTopicCompleted(topicId, completed);
}

// ---------------------------------------------------------------------------
// Lektionsarchiv: ohne Wirkung auf den Lernstand von 2.0 und den Lernplan

const ARCHIVE_KEY = 'lessonProgress.archive.v1';
/** Schlüssel `<lang>/<alte Themen-ID>` */
export type LessonArchive = Readonly<Record<string, ArchiveEntry>>;

let archive: LessonArchive | null = null;
const archiveListeners = new Set<() => void>();

/** Übernimmt einmal je Lektion, was vor UniMathe 2.0 erreicht wurde. Die alten Daten werden nur gelesen. */
export function getLessonArchive(): LessonArchive {
  if (archive) return archive;
  const own = decodeArchive(readKey(ARCHIVE_KEY));
  try {
    archive = { ...legacyArchiveEntries(readLegacyProgress(Storage)), ...own };
  } catch {
    archive = own;
  }
  return archive;
}

export function useLessonArchive(): LessonArchive {
  return useSyncExternalStore(subscribeArchive, getLessonArchive, getLessonArchive);
}

function subscribeArchive(listener: () => void) {
  archiveListeners.add(listener);
  return () => {
    archiveListeners.delete(listener);
  };
}

function setArchiveEntry(lang: Lang, topicId: string, entry: ArchiveEntry | undefined) {
  if (!entry) return;
  archive = { ...getLessonArchive(), [`${lang}/${topicId}`]: entry };
  writeKey(ARCHIVE_KEY, JSON.stringify(archive));
  archiveListeners.forEach((l) => l());
}

const archiveStepCount = (topicId: string) => loadLegacySteps()[topicId]?.length ?? 0;

export const resumeArchiveStep = (lang: Lang, topicId: string): number | null =>
  archiveResumeStep(getLessonArchive()[`${lang}/${topicId}`], archiveStepCount(topicId));

export const recordArchiveStep = (lang: Lang, topicId: string, step: number) =>
  setArchiveEntry(lang, topicId, recordArchive(getLessonArchive()[`${lang}/${topicId}`], archiveStepCount(topicId), step, Date.now()));

export const finishArchiveLesson = (lang: Lang, topicId: string) =>
  setArchiveEntry(lang, topicId, finishArchive(archiveStepCount(topicId), Date.now()));

/** Was der Nutzer zu einem Thema aus UniMathe 1.0 mitbringt (Karte „Aus UniMathe 1.0“). */
export interface EarlierLesson {
  /** ID der alten Lektion, auch zum Öffnen im Archiv */
  topicId: string;
  title: Localized;
  /** `furthestStep` ist 0-basiert; `total` ist 0, wenn das Thema nur im Lernplan abgehakt war. */
  entry: ArchiveEntry;
  /** Lässt sich die alte Fassung in dieser Sprache noch im Archiv öffnen? */
  isArchived: boolean;
}

/** undefined, wenn die alte Lektion nicht begonnen war oder das Thema sie heute noch zeigt. */
export function earlierLesson(topicId: string, lang: Lang, entries: LessonArchive = getLessonArchive()): EarlierLesson | undefined {
  const oldId = catalogTile(topicId)?.replaces ?? topicId;
  const old = catalogTile(oldId);
  const total = archiveStepCount(oldId);
  const entry = entries[`${lang}/${oldId}`] ?? entries[`${lang === 'de' ? 'en' : 'de'}/${oldId}`];
  if (!old || total === 0 || !entry || !(entry.isCompleted || isArchiveInProgress(entry))) return undefined;
  const isArchived = archivedTiles('lessons', lang).some((t) => t.id === oldId);
  // Zeigt das Thema noch die alte Lektion, steckt der Stand schon im heutigen Fortschritt.
  if (!isArchived && entry.total === total) return undefined;
  return { topicId: oldId, title: old.title, entry, isArchived };
}

export const useEarlierLesson = (topicId: string): EarlierLesson | undefined => earlierLesson(topicId, useLang(), useLessonArchive());
