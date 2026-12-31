/**
 * Verteiltes Wiederholen der Karteikarten wie in der iOS-App (Models/Flashcards.swift):
 * Anki-Planer SM-2 mit Lern- und Neulernschritten, Lerntag ab 4 Uhr, reproduzierbarer Streuung je Karte,
 * Tageslimits und der Reihenfolge einer Abfrage. Reine Logik ohne Speicher, damit sie testbar bleibt.
 *
 * Zeitpunkte sind Millisekunden seit 1970 (wie `Date.now()`).
 */
import type { Flashcard, FlashcardKind, Lang } from '@/content/types';

// ---------------------------------------------------------------------------
// Lernstand einer Karte

export type CardPhase = 'new' | 'learning' | 'review' | 'relearning';
export type CardRating = 'again' | 'hard' | 'good' | 'easy';
export const CARD_RATINGS: readonly CardRating[] = ['again', 'hard', 'good', 'easy'];

export interface CardState {
  phase: CardPhase;
  /** Lernphase: genauer Zeitpunkt. Wiederholphase: Beginn des fälligen Lerntags. */
  due: number;
  /** Abstand bis zur nächsten Wiederholung in Tagen (Wiederholphase; beim Neulernen der Abstand danach). */
  interval: number;
  /** Faktor, mit dem der Abstand bei „Gut“ wächst (Anki: 250 %). */
  ease: number;
  /** Aktueller Lern- bzw. Neulernschritt. */
  step: number;
  /** Wie oft die Karte in der Wiederholphase vergessen wurde. */
  lapses: number;
  /** Anzahl aller Bewertungen; bestimmt auch die Zufallsstreuung. */
  reps: number;
  lastReview?: number;
  /** Problemkarte: wurde sehr oft vergessen (Anki: „Leech“). */
  isLeech: boolean;
}

export const newCardState = (): CardState => ({
  phase: 'new',
  due: 0,
  interval: 0,
  ease: 2.5,
  step: 0,
  lapses: 0,
  reps: 0,
  isLeech: false,
});

/** Gespeicherten Stand lesen; fehlende Felder bekommen ihre Standardwerte (wie init(from:) in Swift). */
export function decodeCardState(raw: unknown): CardState | null {
  if (!raw || typeof raw !== 'object') return null;
  const value = raw as Partial<Record<keyof CardState, unknown>>;
  const base = newCardState();
  const num = (v: unknown, fallback: number) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
  const phase = value.phase;
  return {
    phase: phase === 'learning' || phase === 'review' || phase === 'relearning' ? phase : 'new',
    due: num(value.due, base.due),
    interval: num(value.interval, base.interval),
    ease: num(value.ease, base.ease),
    step: num(value.step, base.step),
    lapses: num(value.lapses, base.lapses),
    reps: num(value.reps, base.reps),
    lastReview: typeof value.lastReview === 'number' ? value.lastReview : undefined,
    isLeech: value.isLeech === true,
  };
}

export const isInLearning = (state: CardState) => state.phase === 'learning' || state.phase === 'relearning';

/** Fällig: Lernkarten zur Minute genau, Wiederholkarten ab Beginn ihres Lerntags. */
export function isDue(state: CardState, now: number): boolean {
  switch (state.phase) {
    case 'new':
      return true;
    case 'learning':
    case 'relearning':
      return state.due <= now;
    case 'review':
      return studyDayIndex(state.due) <= studyDayIndex(now);
  }
}

// ---------------------------------------------------------------------------
// Lerntag

/** Ein Lerntag beginnt wie bei Anki um 4 Uhr nachts, damit spätes Lernen noch zum Vortag zählt. */
export const ROLLOVER_HOUR = 4;
const HOUR = 3_600_000;
const DAY_MS = 86_400_000;
const REFERENCE_UTC = Date.UTC(2001, 0, 1);

/** Nummer des Lerntags (Ortszeit), gezählt ab dem 1. Januar 2001. */
export function studyDayIndex(time: number): number {
  const shifted = new Date(time - ROLLOVER_HOUR * HOUR);
  return Math.round((Date.UTC(shifted.getFullYear(), shifted.getMonth(), shifted.getDate()) - REFERENCE_UTC) / DAY_MS);
}

/** Beginn eines Lerntags (4 Uhr Ortszeit). */
export function studyDayStart(index: number): number {
  return new Date(2001, 0, 1 + index, ROLLOVER_HOUR, 0, 0, 0).getTime();
}

/** Beginn des nächsten Lerntags. */
export const nextRollover = (now: number) => studyDayStart(studyDayIndex(now) + 1);

// ---------------------------------------------------------------------------
// Planung (Anki-Algorithmus SM-2, wie im aktuellen Anki-Planer)

export interface SchedulerConfig {
  /** Lernschritte neuer Karten (Sekunden). */
  learningSteps: number[];
  /** Schritte nach dem Vergessen einer Wiederholkarte (Sekunden). */
  relearningSteps: number[];
  /** Abstand nach dem letzten Lernschritt (Tage). */
  graduatingInterval: number;
  /** Abstand bei „Einfach“ in der Lernphase (Tage). */
  easyInterval: number;
  startingEase: number;
  minimumEase: number;
  easyBonus: number;
  hardMultiplier: number;
  /** Anteil des alten Abstands nach dem Vergessen (Anki: 0 %). */
  lapseMultiplier: number;
  minimumLapseInterval: number;
  maximumInterval: number;
  /** Ab so vielen Fehlern gilt eine Karte als Problemkarte, danach jede halbe Schwelle erneut. */
  leechThreshold: number;
}

export const standardConfig: SchedulerConfig = {
  learningSteps: [60, 600],
  relearningSteps: [600],
  graduatingInterval: 1,
  easyInterval: 4,
  startingEase: 2.5,
  minimumEase: 1.3,
  easyBonus: 1.3,
  hardMultiplier: 1.2,
  lapseMultiplier: 0,
  minimumLapseInterval: 1,
  maximumInterval: 36_500,
  leechThreshold: 8,
};

const MASK64 = (1n << 64n) - 1n;

function utf8(text: string): number[] {
  const bytes: number[] = [];
  for (const ch of text) {
    const code = ch.codePointAt(0)!;
    if (code < 0x80) bytes.push(code);
    else if (code < 0x800) bytes.push(0xc0 | (code >> 6), 0x80 | (code & 63));
    else if (code < 0x10000) bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 63), 0x80 | (code & 63));
    else bytes.push(0xf0 | (code >> 18), 0x80 | ((code >> 12) & 63), 0x80 | ((code >> 6) & 63), 0x80 | (code & 63));
  }
  return bytes;
}

/** Stabiler Wert je Kartennummer (FNV-1a, 64 Bit), unabhängig vom App-Start. */
export function cardSeed(cardId: string): bigint {
  let hash = 0xcbf29ce484222325n;
  for (const byte of utf8(cardId)) {
    hash ^= BigInt(byte);
    hash = (hash * 0x100000001b3n) & MASK64;
  }
  return hash;
}

/** Gleichverteilte Zahl in [0, 1) aus einem Startwert (SplitMix64). */
export function unitRandom(seed: bigint): number {
  let z = (seed + 0x9e3779b97f4a7c15n) & MASK64;
  z = ((z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n) & MASK64;
  z = ((z ^ (z >> 27n)) * 0x94d049bb133111ebn) & MASK64;
  z ^= z >> 31n;
  return Number(z >> 11n) / 2 ** 53;
}

/** Wie Swifts `.rounded()`: Hälften von der Null weg. */
const round = (v: number) => Math.sign(v) * Math.round(Math.abs(v));

/** Streubereich wie bei Anki: ab 2,5 Tagen ±1 Tag plus 15 % / 10 % / 5 % je Abschnitt. */
function fuzzDelta(interval: number): number {
  if (interval < 2.5) return 0;
  const ranges = [
    { start: 2.5, end: 7, factor: 0.15 },
    { start: 7, end: 20, factor: 0.1 },
    { start: 20, end: Infinity, factor: 0.05 },
  ];
  return ranges.reduce((delta, r) => delta + r.factor * Math.max(0, Math.min(interval, r.end) - r.start), 1);
}

/** Rundet, streut leicht (damit Karten vom selben Tag nicht für immer zusammen bleiben) und begrenzt. */
function constrain(interval: number, minimumDays: number, fuzz: number, config: SchedulerConfig): number {
  const maximum = config.maximumInterval;
  const minimum = Math.min(Math.max(minimumDays, 1), maximum);
  const value = Math.min(Math.max(interval, minimum), maximum);
  const delta = fuzzDelta(value);
  const lower = Math.min(Math.max(round(value - delta), minimum), maximum);
  const upper = Math.min(Math.max(round(value + delta), lower), maximum);
  return Math.min(lower + Math.floor(fuzz * (upper - lower + 1)), upper);
}

/** „Schwer“ in der Lernphase: im ersten Schritt Mittel aus erstem und zweitem Schritt, sonst Schritt wiederholen. */
function hardDelay(steps: number[], step: number): number {
  if (step !== 0) return steps[step];
  if (steps.length > 1) return (steps[0] + steps[1]) / 2;
  return Math.min(steps[0] * 1.5, steps[0] + 86_400);
}

function isLeech(lapses: number, threshold: number): boolean {
  if (threshold <= 0 || lapses < threshold) return false;
  return (lapses - threshold) % Math.max(1, Math.floor(threshold / 2)) === 0;
}

/** Abstände für Schwer/Gut/Einfach: Schwer < Gut < Einfach, verspätete Wiederholungen zählen mit. */
function passingIntervals(current: number, daysLate: number, ease: number, fuzz: number, config: SchedulerConfig) {
  const hardMinimum = config.hardMultiplier > 1 ? current + 1 : 0;
  const hard = constrain(current * config.hardMultiplier, hardMinimum, fuzz, config);
  const goodMinimum = config.hardMultiplier > 1 ? hard + 1 : current + 1;
  const good = constrain((current + daysLate / 2) * ease, goodMinimum, fuzz, config);
  const easy = constrain((current + daysLate) * ease * config.easyBonus, good + 1, fuzz, config);
  return { hard, good, easy };
}

/**
 * Nächster Lernstand nach einer Bewertung. `seed` macht die Zufallsstreuung je Karte reproduzierbar,
 * damit die Vorschau auf den Knöpfen genau dem späteren Ergebnis entspricht.
 */
export function schedule(
  state: CardState,
  rating: CardRating,
  seed: bigint,
  now: number,
  config: SchedulerConfig = standardConfig,
): CardState {
  const next: CardState = { ...state, reps: state.reps + 1, lastReview: now };
  const today = studyDayIndex(now);
  const fuzz = unitRandom((seed + BigInt(state.reps)) & MASK64);

  const enterStep = (phase: CardPhase, step: number, delaySeconds: number) => {
    next.phase = phase;
    next.step = step;
    next.due = now + delaySeconds * 1000;
  };
  const toReview = (days: number) => {
    next.phase = 'review';
    next.step = 0;
    next.interval = days;
    next.due = studyDayStart(today + days);
  };
  const graduate = (days: number) => {
    next.ease = config.startingEase;
    toReview(days);
  };

  switch (state.phase) {
    case 'new':
    case 'learning': {
      const steps = config.learningSteps;
      const step = state.phase === 'new' ? 0 : Math.min(state.step, Math.max(steps.length - 1, 0));
      switch (rating) {
        case 'again':
          if (steps.length === 0) graduate(config.graduatingInterval);
          else enterStep('learning', 0, steps[0]);
          break;
        case 'hard':
          if (steps.length === 0) graduate(config.graduatingInterval);
          else enterStep('learning', step, hardDelay(steps, step));
          break;
        case 'good':
          if (step + 1 < steps.length) enterStep('learning', step + 1, steps[step + 1]);
          else graduate(constrain(config.graduatingInterval, 1, fuzz, config));
          break;
        case 'easy': {
          const minimum = config.graduatingInterval + (steps.length === 0 ? 0 : 1);
          graduate(constrain(config.easyInterval, minimum, fuzz, config));
          break;
        }
      }
      break;
    }

    case 'relearning': {
      const steps = config.relearningSteps;
      const step = Math.min(state.step, Math.max(steps.length - 1, 0));
      const reviewDays = Math.max(round(state.interval), config.minimumLapseInterval, 1);
      switch (rating) {
        case 'again':
          if (steps.length === 0) toReview(reviewDays);
          else enterStep('relearning', 0, steps[0]);
          break;
        case 'hard':
          if (steps.length === 0) toReview(reviewDays);
          else enterStep('relearning', step, hardDelay(steps, step));
          break;
        case 'good':
          if (step + 1 < steps.length) enterStep('relearning', step + 1, steps[step + 1]);
          else toReview(reviewDays);
          break;
        case 'easy':
          toReview(reviewDays + 1);
          break;
      }
      break;
    }

    case 'review': {
      const current = Math.max(round(state.interval), 1);
      if (rating === 'again') {
        next.lapses += 1;
        next.ease = Math.max(config.minimumEase, state.ease - 0.2);
        const lapseDays = Math.max(config.minimumLapseInterval, round(current * config.lapseMultiplier), 1);
        next.interval = lapseDays;
        if (isLeech(next.lapses, config.leechThreshold)) next.isLeech = true;
        if (config.relearningSteps.length === 0) toReview(lapseDays);
        else enterStep('relearning', 0, config.relearningSteps[0]);
        break;
      }
      const daysLate = Math.max(0, today - studyDayIndex(state.due));
      const intervals = passingIntervals(current, daysLate, state.ease, fuzz, config);
      if (rating === 'hard') {
        next.ease = Math.max(config.minimumEase, state.ease - 0.15);
        toReview(intervals.hard);
      } else if (rating === 'good') {
        toReview(intervals.good);
      } else {
        next.ease = state.ease + 0.15;
        toReview(intervals.easy);
      }
      break;
    }
  }
  return next;
}

// ---------------------------------------------------------------------------
// Beschriftung

function decimal(value: number, lang: Lang): string {
  const text = value < 10 ? value.toFixed(1) : String(Math.round(value));
  return lang === 'en' ? text : text.replace('.', ',');
}

export function dayLabel(days: number, lang: Lang): string {
  const en = lang === 'en';
  if (days < 31) return en ? (days === 1 ? '1 day' : `${days} days`) : days === 1 ? '1 Tag' : `${days} Tage`;
  if (days < 365) return en ? `${decimal(days / 30, lang)} mo` : `${decimal(days / 30, lang)} Mon.`;
  return en ? `${decimal(days / 365, lang)} yr` : `${decimal(days / 365, lang)} J.`;
}

/** „<1 Min“, „10 Min“, „3 Std“, „4 Tage“ … bis zu einem Zeitpunkt. */
export function labelUntil(due: number, now: number, lang: Lang): string {
  const en = lang === 'en';
  const seconds = (due - now) / 1000;
  if (seconds < 90) return en ? '<1 min' : '<1 Min';
  if (seconds < 3_600) return `${round(seconds / 60)} ${en ? 'min' : 'Min'}`;
  if (seconds < 86_400) return `${round(seconds / 3_600)} ${en ? 'h' : 'Std'}`;
  return dayLabel(round(seconds / 86_400), lang);
}

/** Kurzer Text für die Bewertungsknöpfe. */
export function intervalLabel(next: CardState, now: number, lang: Lang): string {
  return next.phase === 'review' ? dayLabel(round(next.interval), lang) : labelUntil(next.due, now, lang);
}

const KIND_TITLES: Record<FlashcardKind, Record<Lang, string>> = {
  definition: { de: 'Definition', en: 'Definition' },
  theorem: { de: 'Satz', en: 'Theorem' },
  axiom: { de: 'Axiom', en: 'Axiom' },
  formula: { de: 'Formel', en: 'Formula' },
  exercise: { de: 'Aufgabe', en: 'Exercise' },
  example: { de: 'Beispiel', en: 'Example' },
  counterexample: { de: 'Gegenbeispiel', en: 'Counterexample' },
  mistake: { de: 'Typischer Fehler', en: 'Common mistake' },
  proof: { de: 'Beweisidee', en: 'Proof idea' },
  method: { de: 'Verfahren', en: 'Method' },
  test: { de: 'Kriterium', en: 'Test' },
  intuition: { de: 'Intuition', en: 'Intuition' },
};

export function kindTitle(kind: FlashcardKind | undefined, lang: Lang, fallback: Record<Lang, string>): string {
  return kind ? KIND_TITLES[kind][lang] : fallback[lang];
}

/** Thema einer Karte: „1.9-02“ → „1.9“, „ana-fourier-02“ → „ana-fourier“. */
export function cardTopicId(cardId: string): string {
  const dash = cardId.lastIndexOf('-');
  return dash < 0 ? cardId : cardId.slice(0, dash);
}

// ---------------------------------------------------------------------------
// Tageslimits und Abfrage

/** Neue Karten pro Tag (wie bei Anki), damit der Stapel nicht auf einmal kommt. */
export const NEW_CARDS_PER_DAY = 20;
/** Höchstens so viele Wiederholungen pro Tag. */
export const REVIEWS_PER_DAY = 200;
/** Ist sonst nichts mehr da, kommen Lernkarten bis zu 20 Minuten früher (Anki: „Lernen vorziehen“). */
export const LEARN_AHEAD_MS = 20 * 60 * 1000;

/** Was heute schon gelernt wurde (für die Tageslimits). */
export interface DailyProgress {
  day: number;
  newCards: number;
  reviews: number;
}

export const progressOn = (daily: DailyProgress, now: number): DailyProgress => {
  const today = studyDayIndex(now);
  return daily.day === today ? daily : { day: today, newCards: 0, reviews: 0 };
};

export interface FlashcardCounts {
  new: number;
  learning: number;
  review: number;
}
export const countsTotal = (c: FlashcardCounts) => c.new + c.learning + c.review;

/** Karten für eine Abfrage: Lernkarten (nach Uhrzeit) und Hauptstapel (Wiederholungen mit neuen Karten gemischt). */
export interface StudyQueue {
  learning: Flashcard[];
  main: Flashcard[];
}

export type StateLookup = (card: Flashcard) => CardState;

/** Neue Karten gleichmäßig zwischen die Wiederholungen verteilen. */
export function interleave<T>(reviews: T[], fresh: T[]): T[] {
  if (reviews.length === 0 || fresh.length === 0) return [...reviews, ...fresh];
  const result: T[] = [];
  let r = 0;
  let n = 0;
  while (r < reviews.length || n < fresh.length) {
    const takeNew = r >= reviews.length || (n < fresh.length && n * reviews.length < r * fresh.length);
    if (takeNew) result.push(fresh[n++]);
    else result.push(reviews[r++]);
  }
  return result;
}

/** Heute anstehende Karten. Lernkarten zählen bis zum Ende des Lerntags, auch wenn ihr Schritt noch läuft. */
export function studyQueue(cards: Flashcard[], stateOf: StateLookup, daily: DailyProgress, now: number): StudyQueue {
  const cutoff = nextRollover(now);
  const learning: Flashcard[] = [];
  const reviews: Flashcard[] = [];
  const fresh: Flashcard[] = [];
  for (const card of cards) {
    const state = stateOf(card);
    if (state.phase === 'new') fresh.push(card);
    else if (isInLearning(state)) {
      if (state.due < cutoff) learning.push(card);
    } else if (isDue(state, now)) reviews.push(card);
  }
  learning.sort((a, b) => stateOf(a).due - stateOf(b).due);
  // Am längsten überfällige zuerst; bei gleichem Tag in fester, gemischter Reihenfolge.
  const seeds = new Map(reviews.map((c) => [c.id, cardSeed(c.id)]));
  reviews.sort((a, b) => {
    const da = studyDayIndex(stateOf(a).due);
    const db = studyDayIndex(stateOf(b).due);
    if (da !== db) return da - db;
    const sa = seeds.get(a.id)!;
    const sb = seeds.get(b.id)!;
    return sa < sb ? -1 : sa > sb ? 1 : 0;
  });
  const today = progressOn(daily, now);
  const main = interleave(
    reviews.slice(0, Math.max(0, REVIEWS_PER_DAY - today.reviews)),
    fresh.slice(0, Math.max(0, NEW_CARDS_PER_DAY - today.newCards)),
  );
  return { learning, main };
}

export function queueCounts(queue: StudyQueue, stateOf: StateLookup): FlashcardCounts {
  const counts: FlashcardCounts = { new: 0, learning: queue.learning.length, review: 0 };
  for (const card of queue.main) {
    if (stateOf(card).phase === 'new') counts.new++;
    else counts.review++;
  }
  return counts;
}

/** Zeitpunkt, zu dem die nächste schon gelernte Karte fällig wird (für „Nächste Karte in …“). */
export function nextDueDate(cards: Flashcard[], stateOf: StateLookup, now: number): number | null {
  let next: number | null = null;
  for (const card of cards) {
    const state = stateOf(card);
    let due: number | null = null;
    if (isInLearning(state)) due = state.due > now ? state.due : null;
    else if (state.phase === 'review') due = isDue(state, now) ? null : studyDayStart(studyDayIndex(state.due));
    if (due !== null && (next === null || due < next)) next = due;
  }
  return next;
}
