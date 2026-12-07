/**
 * Regeln, wann nach einer Bewertung gefragt wird (Models/ReviewPrompter.swift).
 *
 * Google Play zeigt den Bewertungsdialog wie iOS nur begrenzt oft und entscheidet selbst, ob er
 * erscheint. Darum wird nie mitten in einer Aufgabe, nach einem Fehler oder beim App-Start gefragt,
 * sondern nur direkt nach einem Erfolgserlebnis – und mit wachsendem Abstand.
 * Reine Funktionen ohne Speicher, damit sie testbar sind.
 */

export type ReviewMoment =
  /** Zweites vollständig angesehenes Erklärvideo – der stärkste Moment der App. */
  | 'secondVideo'
  /** Weitere Video-Meilensteine (5., 10., 20. Video). */
  | 'videoMilestone'
  /** Eine Lektion bis zum letzten Schritt durchgearbeitet. */
  | 'lessonCompleted'
  /** Karteikarten-Runde oder Wiederholung mit gutem Ergebnis beendet. */
  | 'flashcardsCompleted'
  /** Übungsklausur beendet und den Großteil als gelöst markiert. */
  | 'examFinished';

export interface ReviewState {
  /** Erster Start (ms seit 1970) oder null, falls noch nicht erfasst. */
  firstSeen: number | null;
  /** Zeitpunkte bisheriger Anfragen (ms), nur die der letzten 365 Tage zählen. */
  attempts: readonly number[];
  /** Anzahl verschiedener, (fast) vollständig angesehener Videos. */
  watchedVideos: number;
}

export const DAY = 24 * 60 * 60 * 1000;
const YEAR = 365 * DAY;
/** Ohne Video-Erlebnis fragen andere Momente erst nach dieser Eingewöhnung. */
export const WARM_UP = 2 * DAY;
const VIDEO_MILESTONES = new Set([5, 10, 20]);

/** Momente, die schon in den ersten Tagen fragen dürfen. */
export const skipsWarmUp = (moment: ReviewMoment) => moment === 'secondVideo' || moment === 'videoMilestone';

export const recentAttempts = (attempts: readonly number[], now: number) => attempts.filter((t) => now - t < YEAR);

/** Wer schon zwei Videos gesehen hat, kennt die App; sonst erst nach zwei Tagen fragen. */
export function isWarmedUp(state: ReviewState, now: number): boolean {
  if (state.watchedVideos >= 2) return true;
  if (state.firstSeen === null) return false;
  return now - state.firstSeen >= WARM_UP;
}

/** Wachsender Abstand: 0 → 7 → 30 → 90 Tage, damit sich die Chancen über Wochen verteilen. */
export function minimumGap(attempts: readonly number[], now: number): number {
  switch (recentAttempts(attempts, now).length) {
    case 0:
      return 0;
    case 1:
      return 7 * DAY;
    case 2:
      return 30 * DAY;
    default:
      return 90 * DAY;
  }
}

export function shouldAskForReview(moment: ReviewMoment, state: ReviewState, now: number): boolean {
  if (!skipsWarmUp(moment) && !isWarmedUp(state, now)) return false;
  const last = state.attempts.length > 0 ? Math.max(...state.attempts) : null;
  if (last === null) return true;
  return now - last >= minimumGap(state.attempts, now);
}

/** Moment nach dem n-ten verschiedenen gesehenen Video (2. Video, dann 5., 10., 20.). */
export function videoMoment(watchedCount: number): ReviewMoment | null {
  if (watchedCount === 2) return 'secondVideo';
  return VIDEO_MILESTONES.has(watchedCount) ? 'videoMilestone' : null;
}

/** Ein Video zählt als gesehen, wenn mindestens 90 % der Sekunden wirklich abgespielt wurden. */
export const videoCountsAsWatched = (watchedSeconds: number, duration: number) =>
  Number.isFinite(duration) && duration > 0 && watchedSeconds >= duration * 0.9;

/** Freie Runde: mindestens 5 Karten und mindestens 60 % gewusst – kein Frust-Erlebnis. */
export const roundEarnsReview = (total: number, known: number) => total >= 5 && known * 10 >= total * 6;

/** Tägliche Wiederholung: mindestens 5 Karten. */
export const reviewSessionEarnsReview = (total: number) => total >= 5;

/** Klausur: mindestens die Hälfte (und mindestens 2) Aufgaben als gelöst markiert. */
export const examEarnsReview = (exerciseCount: number, solvedCount: number) =>
  exerciseCount > 0 && solvedCount >= Math.max(2, Math.floor((exerciseCount + 1) / 2));
