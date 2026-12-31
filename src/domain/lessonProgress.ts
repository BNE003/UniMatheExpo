/**
 * Lernstand der Lektionen ab UniMathe 2.0 (Models/LessonProgress.swift): die Menge der gesehenen Schritte
 * statt einer Position. Reine Logik ohne Speicher. Deutsche und englische Lektion haben eigene Schritt-IDs
 * und stören sich deshalb nicht.
 */

export interface TopicProgress {
  completedSteps: readonly string[];
  /** Teilmenge von `completedSteps`, die aus UniMathe 1.0 stammt und seither nicht neu gesehen wurde. */
  migratedSteps: readonly string[];
  /** Kapitel, deren Stoff in UniMathe 1.0 durchgearbeitet wurde. Nur ein Hinweis, zählt nirgends mit. */
  knownChapters: readonly string[];
  /** Zuletzt gezeigter Schritt, höchstens einer je Lektionsfassung. */
  lastSteps: readonly string[];
  /** In 2.0 bis zum Ende gelesen oder von Hand abgehakt. Setzt die Übernahme aus 1.0 nie. */
  isFinished: boolean;
  /** Millisekunden; 0, wenn unbekannt (Übernahme aus 1.0). */
  updatedAt: number;
}

export type ProgressByTopic = Readonly<Record<string, TopicProgress>>;

export const emptyProgress = (updatedAt = 0): TopicProgress => ({
  completedSteps: [],
  migratedSteps: [],
  knownChapters: [],
  lastSteps: [],
  isFinished: false,
  updatedAt,
});

const union = (a: readonly string[], b: readonly string[]): string[] => [...new Set([...a, ...b])];
function without(list: readonly string[], removed: readonly string[]): string[] {
  const set = new Set(removed);
  return list.filter((x) => !set.has(x));
}

/** Vereinigung zweier Stände, damit eine wiederholte Übernahme nichts wegnimmt. */
export function mergeProgress(own: TopicProgress, other: TopicProgress): TopicProgress {
  return {
    completedSteps: union(own.completedSteps, other.completedSteps),
    // Was hier schon selbst gelernt wurde, gilt nicht mehr als übernommen.
    migratedSteps: union(own.migratedSteps, without(other.migratedSteps, own.completedSteps)),
    knownChapters: union(own.knownChapters, other.knownChapters),
    // Der eigene Stand steht hinten und gewinnt beim Weiterlernen.
    lastSteps: [...without(other.lastSteps, own.lastSteps), ...own.lastSteps],
    isFinished: own.isFinished || other.isFinished,
    updatedAt: Math.max(own.updatedAt, other.updatedAt),
  };
}

/** Lernstand einer Lektion in der gerade angezeigten Fassung. */
export interface LessonStatus {
  completedCount: number;
  total: number;
  isCompleted: boolean;
  /** Begonnen, aber noch nicht abgeschlossen. */
  isInProgress: boolean;
  /** Anteil der gesehenen Schritte (0…1). */
  fraction: number;
  updatedAt: number;
}

/** undefined, wenn in dieser Fassung noch nichts gesehen und nichts abgehakt wurde. */
export function lessonStatusOf(progress: TopicProgress | undefined, stepIds: readonly string[]): LessonStatus | undefined {
  if (!progress) return undefined;
  const seen = new Set(progress.completedSteps);
  const total = stepIds.length;
  const completedCount = stepIds.filter((id) => seen.has(id)).length;
  if (!progress.isFinished && completedCount === 0) return undefined;
  const isCompleted = progress.isFinished || completedCount === total;
  const migrated = new Set(progress.migratedSteps);
  return {
    completedCount,
    total,
    isCompleted,
    // Nur den ersten Schritt gesehen: gilt noch nicht als begonnen, außer er kommt aus 1.0.
    isInProgress: !isCompleted && (completedCount > 1 || stepIds.some((id) => migrated.has(id))),
    fraction: isCompleted ? 1 : total > 0 ? completedCount / total : 0,
    updatedAt: progress.updatedAt,
  };
}

/** Schritt, bei dem es weitergeht (nicht am Anfang, nicht auf dem letzten Schritt); null heißt von vorn. */
export function resumeStepOf(progress: TopicProgress | undefined, stepIds: readonly string[]): number | null {
  const id = progress?.lastSteps.filter((s) => stepIds.includes(s)).at(-1);
  const step = id === undefined ? -1 : stepIds.indexOf(id);
  return step > 0 && step < stepIds.length - 1 ? step : null;
}

/** Speichert den gezeigten Schritt; der letzte Schritt schließt die Lektion ab. */
export function recordStep(progress: TopicProgress | undefined, stepIds: readonly string[], step: number, now: number): TopicProgress | undefined {
  const id = stepIds[step];
  if (id === undefined) return progress;
  const old = progress ?? emptyProgress(now);
  // Jede Lektion öffnet auf ihrem ersten Schritt, der meldet sich nicht selbst.
  const shown = [stepIds[0], id];
  return {
    ...old,
    completedSteps: union(old.completedSteps, shown),
    migratedSteps: without(old.migratedSteps, shown),
    lastSteps: [...without(old.lastSteps, stepIds), id],
    isFinished: old.isFinished || step === stepIds.length - 1,
    updatedAt: now,
  };
}

/** Lektion fertig: abgeschlossen markieren, nächstes Mal wieder vorne beginnen. */
export function finishProgress(progress: TopicProgress | undefined, stepIds: readonly string[], now: number): TopicProgress {
  const old = progress ?? emptyProgress(now);
  return { ...old, lastSteps: without(old.lastSteps, stepIds), isFinished: true, updatedAt: now };
}

/** Von Hand abhaken oder wieder öffnen. Gesehene Schritte bleiben beim Öffnen stehen, solange noch welche fehlen. */
export function markCompleted(
  progress: TopicProgress | undefined,
  completed: boolean,
  stepIds: readonly string[],
  now: number,
): TopicProgress | undefined {
  if (!completed && !progress) return undefined;
  const next = { ...(progress ?? emptyProgress(now)), isFinished: completed, updatedAt: now };
  if (completed || without(stepIds, next.completedSteps).length > 0) return next;
  return {
    ...next,
    completedSteps: without(next.completedSteps, stepIds),
    migratedSteps: without(next.migratedSteps, stepIds),
    lastSteps: without(next.lastSteps, stepIds),
  };
}

// ---------------------------------------------------------------------------
// Lektionsarchiv: Lektionen von vor 2.0 führen ihre Position weiter

export interface ArchiveEntry {
  /** Zuletzt angezeigter Schritt (0-basiert). */
  step: number;
  /** Schrittanzahl der Lektion; 0, wenn das Thema nur im Lernplan abgehakt war. */
  total: number;
  /** Weitester erreichter Schritt (0-basiert). */
  furthestStep: number;
  isCompleted: boolean;
  updatedAt: number;
}

export const isArchiveInProgress = (entry: ArchiveEntry) => !entry.isCompleted && entry.furthestStep > 0;

/** Position in einer Lektion mit `count` Schritten; bei anderer Schrittzahl gleicher Anteil, abgerundet. */
export function fitArchiveEntry(entry: ArchiveEntry, count: number): ArchiveEntry {
  if (count === 0 || entry.total === 0 || entry.total === count) return entry;
  const fit = (position: number) => Math.min(Math.floor((position * count) / entry.total), count - 1);
  const step = fit(entry.step);
  return { ...entry, step, furthestStep: Math.max(step, fit(entry.furthestStep)), total: count };
}

export function archiveResumeStep(entry: ArchiveEntry | undefined, count: number): number | null {
  if (!entry || count === 0) return null;
  const { step } = fitArchiveEntry(entry, count);
  return step > 0 && step < count - 1 ? step : null;
}

export function recordArchive(entry: ArchiveEntry | undefined, count: number, step: number, now: number): ArchiveEntry | undefined {
  if (step < 0 || step >= count) return entry;
  const old = entry && fitArchiveEntry(entry, count);
  return {
    step,
    total: count,
    furthestStep: Math.max(old?.furthestStep ?? 0, step),
    isCompleted: (old?.isCompleted ?? false) || step === count - 1,
    updatedAt: now,
  };
}

export const finishArchive = (count: number, now: number): ArchiveEntry => ({
  step: 0,
  total: count,
  furthestStep: Math.max(count - 1, 0),
  isCompleted: true,
  updatedAt: now,
});

// ---------------------------------------------------------------------------
// Gespeicherte Daten prüfen: Ein defekter Eintrag reißt die übrigen nicht mit.

const isIds = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string');
const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;

function decodeEntries<T>(raw: string | null, decode: (value: Partial<T>) => T | null): Record<string, T> {
  const result: Record<string, T> = {};
  if (!raw) return result;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return result;
  }
  if (!parsed || typeof parsed !== 'object') return result;
  for (const [key, value] of Object.entries(parsed)) {
    const entry = value && typeof value === 'object' ? decode(value as Partial<T>) : null;
    if (entry) result[key] = entry;
  }
  return result;
}

export const decodeProgress = (raw: string | null) =>
  decodeEntries<TopicProgress>(raw, (v) =>
    isIds(v.completedSteps)
      ? {
          completedSteps: v.completedSteps,
          migratedSteps: isIds(v.migratedSteps) ? v.migratedSteps : [],
          knownChapters: isIds(v.knownChapters) ? v.knownChapters : [],
          lastSteps: isIds(v.lastSteps) ? v.lastSteps : [],
          isFinished: v.isFinished === true,
          updatedAt: typeof v.updatedAt === 'number' ? v.updatedAt : 0,
        }
      : null,
  );

export const decodeArchive = (raw: string | null) =>
  decodeEntries<ArchiveEntry>(raw, (v) =>
    isCount(v.step) && isCount(v.total) && isCount(v.furthestStep)
      ? {
          step: v.step,
          total: v.total,
          furthestStep: v.furthestStep,
          isCompleted: v.isCompleted === true,
          updatedAt: typeof v.updatedAt === 'number' ? v.updatedAt : 0,
        }
      : null,
  );
