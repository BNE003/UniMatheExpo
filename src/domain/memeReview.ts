/**
 * Regeln der einmaligen Meme-Bewertungskarte und ihr Zusammenspiel mit dem nativen Bewertungsdialog.
 * Reine Funktionen ohne Speicher, damit sie testbar sind.
 */
import type { MemeReviewConfig } from '@/config/memeReview';

export const DAY = 24 * 60 * 60 * 1000;

/** So lange wartet die Karte nach nativen Anfragen: 7, 30, dann 90 Tage. Älter als ein Jahr zählt nicht. */
export function minimumGap(attempts: readonly number[], now: number): number {
  const recent = attempts.filter((t) => now - t < 365 * DAY).length;
  return ([0, 7, 30][recent] ?? 90) * DAY;
}

export interface MemeReviewState {
  /** Aktive Nutzung in Sekunden, über alle Sitzungen. */
  activeSeconds: number;
  completedActivities: number;
  shown: boolean;
  shownAt: number | null;
  /** Auf „Bewertung abgeben“ getippt – sagt nichts darüber, ob wirklich bewertet wurde. */
  clicked: boolean;
  /** Der Store ließ sich nach dem Tippen öffnen. */
  storeOpened: boolean;
  /** Zeitpunkt, zu dem die Karte geschlossen wurde (egal wie). */
  closedAt: number | null;
}

export interface MemeReviewContext {
  isAndroid: boolean;
  onboardingComplete: boolean;
  /** Bisherige Anfragen über den nativen Dialog (review.attempts). */
  nativeAttempts: readonly number[];
  now: number;
}

/** Alle dauerhaften Voraussetzungen; ob der Moment passt, entscheidet MemeReviewLayer. */
export function isMemeReviewEligible(config: MemeReviewConfig, state: MemeReviewState, context: MemeReviewContext): boolean {
  if (!config.enabled || !context.onboardingComplete) return false;
  if (config.androidOnly && !context.isAndroid) return false;
  if (state.storeOpened || (config.showOnlyOnce && state.shown)) return false;
  if (state.activeSeconds < config.minActiveSeconds || state.completedActivities < config.minCompletedActivities) return false;
  // Kürzlich nativ gefragt: erst eine Pause abwarten.
  const { nativeAttempts, now } = context;
  return nativeAttempts.length === 0 || now - Math.max(...nativeAttempts) >= minimumGap(nativeAttempts, now);
}

/**
 * Darf der native Dialog automatisch erscheinen? Zusätzlich gelten immer die Regeln aus reviewState.ts.
 * Die Entscheidungen des Nutzers zählen auch nach dem Ende der Kampagne weiter.
 */
export function allowsNativeReview(config: MemeReviewConfig, state: MemeReviewState, isAndroid: boolean, now: number): boolean {
  if (config.androidOnly && !isAndroid) return true;
  if (state.storeOpened) return false;
  if (!state.shown) return !config.enabled; // Während der Kampagne kommt zuerst die Karte.
  const since = state.closedAt ?? state.shownAt;
  return since === null || now - since >= config.nativeReviewCooldownDays * DAY;
}

/** Erklärvideo als Lernaktivität; das Intro einer Lektion zählt nicht. */
export const videoCountsAsActivity = (config: MemeReviewConfig, watchedSeconds: number, duration: number, isIntro: boolean) =>
  !isIntro && Number.isFinite(duration) && duration > 0 && watchedSeconds >= duration * config.minVideoShare;

/** Beendete Klausur als Lernaktivität; sofort wieder abgebrochene zählen nicht. */
export const examCountsAsActivity = (
  config: MemeReviewConfig,
  exam: { solvedCount: number; solutionsViewed: number; timeUp: boolean },
) => exam.timeUp || exam.solvedCount > 0 || exam.solutionsViewed >= config.minExamSolutionsViewed;

/** Übersichten, auf denen die Karte erscheinen darf (Tabs Start, Klausuren, Karten). */
const OVERVIEWS: ReadonlySet<string> = new Set(['/', '/exams', '/cards']);
export const isOverview = (path: string) => OVERVIEWS.has(path);

/** Rückkehr zur Übersicht: nie beim App-Start (kein vorheriger Pfad) und nicht beim Blättern zwischen Übersichten. */
export const isReturnToOverview = (previous: string | null, path: string) =>
  previous !== null && !isOverview(previous) && isOverview(path);

/**
 * Untergrenze der bisherigen Nutzung bei Bestandsnutzern: Zeit wurde früher nicht erfasst, vollständig
 * gesehene Videos schon. Das kürzeste dauert 44,7 s, davon zählen mindestens 90 %.
 */
const MIN_SECONDS_PER_VIDEO = 40;
export const knownActiveSeconds = (watchedVideos: number) => watchedVideos * MIN_SECONDS_PER_VIDEO;
