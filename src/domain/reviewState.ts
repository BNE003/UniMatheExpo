/**
 * Gespeicherter Stand und Regeln der automatischen Bewertungsanfrage (Review/ReviewState.swift).
 * Reine Funktionen ohne Speicher und Uhr, damit sie testbar sind. Zeitpunkte in Millisekunden seit 1970.
 */
import type { ReviewConfig } from '@/config/review';

/** Wege zu einer Bewertungsanfrage, der wichtigste zuerst. */
export const REVIEW_TRIGGERS = ['interactions', 'learningPlan', 'exam', 'lesson', 'chapters', 'exercises', 'videos', 'flashcards', 'regularUse'] as const;
export type ReviewTrigger = (typeof REVIEW_TRIGGERS)[number];

/** Abgeschlossenes Lernereignis. Die feste ID verhindert doppeltes Zählen. */
export interface ReviewEvent {
  kind: 'interaction' | 'exercise' | 'lesson' | 'chapter' | 'video' | 'exam' | 'flashcard';
  id: string;
  /** Lektion aus dem eigenen Lernplan */
  planned?: boolean;
}

/** Warum gerade nicht gefragt wird. */
export type ReviewDeferral =
  | 'tooFewSessions'
  | 'tooLittleLearningTime'
  | 'alreadyAskedThisSession'
  | 'yearlyLimit'
  | 'tooSoon'
  | 'tooFewLearningDays'
  | 'recentUpdate'
  | 'inBackground'
  | 'activityOpen'
  | 'noPresenter'
  | 'keyboardVisible'
  | 'userContinued'
  /** Die Meme-Karte kommt zuerst oder ist noch nicht lange genug her (domain/memeReview.ts). */
  | 'memeReview';

/** Was seit der letzten Anfrage geschah; beginnt nach jeder Anfrage von vorn. */
interface ReviewPeriod {
  learningDays: string[];
  interactions: string[];
  exercises: string[];
  lessons: string[];
  plannedLessons: string[];
  chapters: string[];
  videos: string[];
  exams: string[];
  flashcards: string[];
  /** Gelesene Schritte je Lektion. */
  readSteps: Record<string, string[]>;
  /** Lernaktivität ab dem nötigen Lerntag abgeschlossen. */
  regularUse: boolean;
  /** Bereits erreichte Auslöser, damit jeder nur einmal gemeldet wird. */
  reached: ReviewTrigger[];
  /** Vorgemerkte Anfrage; wartet auf das Ende eines Lernabschnitts. */
  pending: ReviewTrigger | null;
}

export interface ReviewState extends ReviewPeriod {
  isExistingUser: boolean;
  createdAt: number;
  sessionCount: number;
  lastActiveAt: number | null;
  activeSeconds: number;
  /** Vorher wird nicht gefragt (Neuigkeiten, Umstellung). */
  quietUntil: number | null;
  /** Alle bisherigen Aufrufe der Bewertungs-API. Ob Google den Dialog gezeigt hat, ist nicht feststellbar. */
  attempts: number[];
  lastAttemptSession: number | null;
  currentDay: string | null;
  currentDaySeconds: number;
}

const freshPeriod = (): ReviewPeriod => ({
  learningDays: [],
  interactions: [],
  exercises: [],
  lessons: [],
  plannedLessons: [],
  chapters: [],
  videos: [],
  exams: [],
  flashcards: [],
  readSteps: {},
  regularUse: false,
  reached: [],
  pending: null,
});

export const newReviewState = (now: number): ReviewState => ({
  isExistingUser: false,
  createdAt: now,
  sessionCount: 0,
  lastActiveAt: null,
  activeSeconds: 0,
  quietUntil: null,
  attempts: [],
  lastAttemptSession: null,
  currentDay: null,
  currentDaySeconds: 0,
  ...freshPeriod(),
});

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
export const isTime = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const isString = (v: unknown): v is string => typeof v === 'string';
const isTrigger = (v: unknown): v is ReviewTrigger => REVIEW_TRIGGERS.includes(v as ReviewTrigger);

/** Liest einen gespeicherten Stand; fehlende oder unlesbare Felder erhalten den Anfangswert. null: ganz unlesbar. */
export function decodeReviewState(raw: string | null, now: number): ReviewState | null {
  let v: unknown;
  try {
    v = JSON.parse(raw ?? 'null');
  } catch {
    return null;
  }
  if (!isObject(v)) return null;
  const o = v;
  const list = <T>(key: string, is: (x: unknown) => x is T): T[] => (Array.isArray(o[key]) ? (o[key] as unknown[]).filter(is) : []);
  const number = (key: string) => (isTime(o[key]) ? (o[key] as number) : null);
  const readSteps = isObject(o.readSteps) ? o.readSteps : {};
  return {
    isExistingUser: o.isExistingUser === true,
    createdAt: number('createdAt') ?? now,
    sessionCount: number('sessionCount') ?? 0,
    lastActiveAt: number('lastActiveAt'),
    activeSeconds: number('activeSeconds') ?? 0,
    quietUntil: number('quietUntil'),
    attempts: list('attempts', isTime),
    lastAttemptSession: number('lastAttemptSession'),
    currentDay: isString(o.currentDay) ? o.currentDay : null,
    currentDaySeconds: number('currentDaySeconds') ?? 0,
    learningDays: list('learningDays', isString),
    interactions: list('interactions', isString),
    exercises: list('exercises', isString),
    lessons: list('lessons', isString),
    plannedLessons: list('plannedLessons', isString),
    chapters: list('chapters', isString),
    videos: list('videos', isString),
    exams: list('exams', isString),
    flashcards: list('flashcards', isString),
    readSteps: Object.fromEntries(Object.entries(readSteps).map(([k, steps]) => [k, Array.isArray(steps) ? steps.filter(isString) : []])),
    regularUse: o.regularUse === true,
    reached: list('reached', isTrigger),
    pending: isTrigger(o.pending) ? o.pending : null,
  };
}

/** Hängt an, falls noch nicht enthalten; true beim ersten Mal. */
export function addOnce(list: string[], id: string): boolean {
  if (list.includes(id)) return false;
  list.push(id);
  return true;
}

const LISTS = {
  interaction: 'interactions',
  exercise: 'exercises',
  lesson: 'lessons',
  chapter: 'chapters',
  video: 'videos',
  exam: 'exams',
  flashcard: 'flashcards',
} as const;

/** Merkt sich das Ereignis; false, wenn dieses Element schon gezählt war. */
export function insertEvent(state: ReviewState, event: ReviewEvent): boolean {
  if (event.kind === 'lesson' && event.planned) addOnce(state.plannedLessons, event.id);
  return addOnce(state[LISTS[event.kind]], event.id);
}

export function isReached(state: ReviewState, trigger: ReviewTrigger, config: ReviewConfig): boolean {
  switch (trigger) {
    case 'interactions':
      return state.interactions.length >= config.interactions;
    case 'learningPlan':
      return state.plannedLessons.length >= config.plannedLessons;
    case 'exam':
      return state.exams.length >= config.exams;
    case 'lesson':
      return state.lessons.length >= config.lessons;
    case 'chapters':
      return state.chapters.length >= config.chapters;
    case 'exercises':
      return state.exercises.length >= config.exercises;
    case 'videos':
      return state.videos.length >= config.videos;
    case 'flashcards':
      return state.flashcards.length >= config.flashcards;
    case 'regularUse':
      return state.regularUse;
  }
}

/** Anfragen im rollierenden Zeitraum. Zukünftige Zeitstempel (verstellte Uhr) zählen mit. */
export const recentAttempts = (state: ReviewState, now: number, config: ReviewConfig) =>
  state.attempts.filter((t) => now - t < config.yearlyWindow * 1000).length;

/** Gespeicherte Voraussetzungen, unabhängig davon, was gerade auf dem Bildschirm ist. */
export function storedDeferral(state: ReviewState, now: number, config: ReviewConfig): ReviewDeferral | null {
  if (state.lastAttemptSession === state.sessionCount) return 'alreadyAskedThisSession';
  if (state.sessionCount < config.minimumSessions) return 'tooFewSessions';
  if (state.activeSeconds < config.minimumActiveTime) return 'tooLittleLearningTime';
  if (recentAttempts(state, now, config) >= config.requestsPerYear) return 'yearlyLimit';
  if (state.attempts.length > 0) {
    const isSecond = state.attempts.length === 1;
    const gap = isSecond ? config.secondRequestGap : config.laterRequestGap;
    if (now - Math.max(...state.attempts) < gap * 1000) return 'tooSoon';
    if (isSecond && state.learningDays.length < config.secondRequestLearningDays) return 'tooFewLearningDays';
  }
  if (state.quietUntil !== null && now < state.quietUntil) return 'recentUpdate';
  return null;
}

/** Hält den API-Aufruf fest und verbraucht alle bisherigen Lernereignisse. */
export function registerAttempt(state: ReviewState, now: number) {
  state.attempts.push(now);
  state.lastAttemptSession = state.sessionCount;
  Object.assign(state, freshPeriod());
}
