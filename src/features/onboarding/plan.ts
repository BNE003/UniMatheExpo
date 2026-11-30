/**
 * Logik des Onboardings ohne UI (Views/OnboardingScreens.swift):
 * Prüfungsauswahl, Lernplan-Zeitraum und Themen je Prüfung.
 */
import type { ExamEntry, Lang } from '@/content/types';

export interface ExamOption {
  key: string;
  title: string;
  subtitle: string;
  /** SF-Symbol-Name (iconName(for:)) */
  icon: string;
}

/** Schwierigkeits- und Klausur-Suffixe entfernen (canonicalExamKey). */
export const canonicalExamKey = (key: string) =>
  key.replace(/_(klausur|exam)_\d+$/, '').replace(/_(anfaenger|fortgeschritten|experte|beginner|intermediate|advanced|expert)$/, '');

/** Gleiche Fächer unter verschiedenen Dateinamen (z. B. lineare_algebra_fortgeschritten = Lineare Algebra I). */
const SUBJECT_ALIASES: Record<string, string> = { lineare_algebra: 'lineare_algebra_1' };

/** Fach einer Klausur bzw. eines gespeicherten Prüfungsschlüssels. */
export const subjectKey = (key: string) => {
  const canonical = canonicalExamKey(key);
  return SUBJECT_ALIASES[canonical] ?? canonical;
};

/** Alle Probeklausuren eines Fachs in der Reihenfolge der Klausurliste. */
export const examsForSubject = (exams: readonly ExamEntry[], subject: string) =>
  exams.filter((exam) => subjectKey(exam.key) === subjectKey(subject));

const EXCLUDED = new Set(['differentialgleichungen']);
const PINNED = ['mathematik_1', 'mathematik_2', 'statistik', 'numerische_mathematik'];

const TITLES: Record<string, { de: string; en: string }> = {
  mathematik_1: { de: 'Mathematik I', en: 'Mathematics I' },
  mathematik_2: { de: 'Mathematik II', en: 'Mathematics II' },
  analysis_1: { de: 'Analysis I', en: 'Calculus I' },
  analysis_2: { de: 'Analysis II', en: 'Calculus II' },
  lineare_algebra_1: { de: 'Lineare Algebra I', en: 'Linear Algebra I' },
  lineare_algebra: { de: 'Lineare Algebra', en: 'Linear Algebra' },
  statistik: { de: 'Statistik I', en: 'Statistics I' },
  numerische_mathematik: { de: 'Numerische Mathematik', en: 'Numerical Mathematics' },
};

const SUBTITLES: Record<string, { de: string; en: string }> = {
  mathematik_1: { de: 'Grundlagen und Einstieg', en: 'Fundamentals and first concepts' },
  mathematik_2: { de: 'Aufbau und Vertiefung', en: 'Intermediate core concepts' },
  analysis_1: { de: 'Grenzwerte und Ableitungen', en: 'Limits and derivatives' },
  analysis_2: { de: 'Integrale und Reihen', en: 'Integrals and series' },
  lineare_algebra_1: { de: 'Matrizen und Vektorräume', en: 'Matrices and vector spaces' },
  lineare_algebra: { de: 'Matrizen und lineare Abbildungen', en: 'Matrices and linear maps' },
  statistik: { de: 'Daten, Wahrscheinlichkeiten, Verteilungen', en: 'Data, probability, distributions' },
  numerische_mathematik: { de: 'Algorithmen und Näherungsverfahren', en: 'Approximation and numerical methods' },
};

const ICONS: Record<string, string> = {
  mathematik_1: 'function',
  mathematik_2: 'sum',
  analysis_1: 'chart.line.uptrend.xyaxis',
  analysis_2: 'waveform.path.ecg',
  lineare_algebra_1: 'tablecells',
  lineare_algebra: 'square.grid.3x3',
  statistik: 'chart.bar.xaxis',
  numerische_mathematik: 'number',
};

export const DEFAULT_EXAM_KEY = 'mathematik_1';

/** prettyTitle(from:) */
function prettyTitle(key: string) {
  return key
    .split('_')
    .map((t) => ({ '1': 'I', '2': 'II', '3': 'III' })[t] ?? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase())
    .join(' ');
}

/** Titel wie in der Klausurliste, damit Onboarding, Lernplan und Klausuren dasselbe Fach nennen. */
export const examTitle = (key: string, lang: Lang) => TITLES[subjectKey(key)]?.[lang] ?? prettyTitle(subjectKey(key));

/** loadExamOptions(): eine Option je Fach, feste Reihenfolge für die wichtigsten. */
export function examOptions(exams: readonly ExamEntry[], lang: Lang): ExamOption[] {
  const keys: string[] = [];
  for (const exam of exams) {
    const key = subjectKey(exam.key);
    if (!EXCLUDED.has(key) && !keys.includes(key)) keys.push(key);
  }
  const rank = (k: string) => (PINNED.includes(k) ? PINNED.indexOf(k) : PINNED.length + keys.indexOf(k));
  return [...keys]
    .sort((a, b) => rank(a) - rank(b))
    .map((key) => ({
      key,
      title: examTitle(key, lang),
      subtitle: SUBTITLES[key]?.[lang] ?? (lang === 'en' ? "We'll tailor the plan to this subject" : 'Passender Lernplan für dieses Fach'),
      icon: ICONS[key] ?? 'book.closed',
    }));
}

// ---------------------------------------------------------------------------
// Lernplan (PersonalizedPlanOnboardingView)

/** Planlänge ohne Prüfungsdatum (wie iOS). */
export const DEFAULT_PLAN_DAYS = 21;

/** `YYYY-MM-DD` → Tag als UTC-Zeitstempel, ungültig → null. */
function dayValue(isoDay: string): number | null {
  const [y, m, d] = isoDay.split('-').map(Number);
  return y && m && d ? Date.UTC(y, m - 1, d) : null;
}

const todayValue = (today: Date) => Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());

/** Ganze Tage von `from` bis `to` (beide `YYYY-MM-DD`), negativ wenn `to` davor liegt. */
export function daysBetween(from: string, to: string): number | null {
  const a = dayValue(from);
  const b = dayValue(to);
  return a === null || b === null ? null : Math.round((b - a) / 86_400_000);
}

/** Tage bis zur Prüfung (mindestens 1); ohne Datum 21. `examDay` als `YYYY-MM-DD`. */
export function daysUntilExam(examDay: string | null, today = new Date()): number {
  const target = examDay ? dayValue(examDay) : null;
  if (target === null) return DEFAULT_PLAN_DAYS;
  return Math.max(1, Math.round((target - todayValue(today)) / 86_400_000));
}

/** Drei Abschnitte: ~20 % Theorie, bis ~70 % Aufgaben, Rest Klausuren (timelineRanges). */
export function timelineRanges(days: number): [number, number][] {
  const total = Math.max(days, 3);
  const firstEnd = Math.min(Math.max(1, Math.round(total * 0.2)), total - 2);
  const secondEnd = Math.min(Math.max(firstEnd + 1, Math.round(total * 0.7)), total - 1);
  return [
    [1, firstEnd],
    [firstEnd + 1, secondEnd],
    [secondEnd + 1, total],
  ];
}

export function dayRangeLabel([start, end]: [number, number], lang: Lang) {
  const word = lang === 'en' ? 'DAY' : 'TAG';
  return start === end ? `${word} ${start}` : `${word} ${start}-${end}`;
}

/** theoryMainTopics */
export function theoryTopics(key: string, lang: Lang): string[] {
  const topics: Record<string, { de: string[]; en: string[] }> = {
    lineare_algebra_1: {
      de: ['Vektorräume', 'Matrizenrechnung', 'Eigenwerte und Eigenvektoren'],
      en: ['Vector spaces', 'Matrix operations', 'Eigenvalues and eigenvectors'],
    },
    statistik: {
      de: ['Wahrscheinlichkeitsrechnung', 'Verteilungen', 'Hypothesentests'],
      en: ['Probability theory', 'Distributions', 'Hypothesis tests'],
    },
    analysis_1: { de: ['Grenzwerte', 'Ableitungsregeln', 'Kurvendiskussion'], en: ['Limits', 'Derivative rules', 'Curve analysis'] },
    analysis_2: {
      de: ['Integralrechnung', 'Reihen', 'Mehrdimensionale Analysis'],
      en: ['Integral calculus', 'Series', 'Multivariable analysis'],
    },
    numerische_mathematik: {
      de: ['Fehlerrechnung', 'Newton-Verfahren', 'Lineare Gleichungssysteme'],
      en: ['Error analysis', "Newton's method", 'Linear equation systems'],
    },
    mathematik_2: {
      de: ['Integralrechnung', 'Folgen und Reihen', 'Differentialgleichungen'],
      en: ['Integral calculus', 'Sequences and series', 'Differential equations'],
    },
    mathematik_1: {
      de: ['Komplexe Zahlen', 'Gruppen, Ringe und Körper', 'Lineare Abbildungen', 'Gauss-Verfahren'],
      en: ['Complex numbers', 'Groups, rings, and fields', 'Linear maps', 'Gaussian elimination'],
    },
  };
  topics.lineare_algebra = topics.lineare_algebra_1;
  const known = topics[key]?.[lang];
  if (known) return known;
  const title = examTitle(key, lang);
  return lang === 'en'
    ? [`${title}: fundamentals`, `${title}: core methods`, `${title}: typical exam tasks`]
    : [`${title}: Grundlagen`, `${title}: zentrale Methoden`, `${title}: typische Klausuraufgaben`];
}

/** `Date` → `YYYY-MM-DD` in Ortszeit */
export const isoDay = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

// ---------------------------------------------------------------------------
// Lernplan in der App (Startseite)

/**
 * Lektionen, die der Plan für ein Fach durchgeht (Themen-IDs aus manifest.json). Für Statistik gibt
 * es noch keine Lektionen; dort zeigt der Plan nur die Themenliste und die Probeklausuren.
 */
const SUBJECT_TOPICS: Record<string, string[]> = {
  mathematik_1: ['1.9', '1.6', '1.7', '1.8', '3.3', '0.7'],
  mathematik_2: ['2.1', '2.4', '2.5'],
  analysis_1: ['2.1', '2.2', '2.3', '0.12'],
  analysis_2: ['2.4', '2.1', '2.5'],
  lineare_algebra_1: ['3.1', '3.2', '3.3', '3.4', '3.5'],
  numerische_mathematik: ['4.1', '4.7', '4.3', '4.9', '4.11'],
};

export const planTopicIds = (key: string): string[] => SUBJECT_TOPICS[subjectKey(key)] ?? [];

export type PlanPhase = 0 | 1 | 2;

export interface PlanStatus {
  /** Länge des Plans in Tagen (Start bis Prüfung, mindestens 1) */
  totalDays: number;
  /** Heutiger Plantag, 1 … totalDays */
  day: number;
  /** Tage bis zur Prüfung; null ohne Prüfungsdatum */
  daysLeft: number | null;
  /** 0 = Theorie, 1 = Aufgaben, 2 = Klausuren */
  phase: PlanPhase;
  /** Plantag innerhalb des aktuellen Abschnitts (0-basiert) und dessen Länge */
  dayInPhase: number;
  phaseLength: number;
  ranges: [number, number][];
}

/**
 * Stand des Plans am Tag `today`. `startDay` ist der Tag, an dem der Plan gestartet wurde,
 * `examDay` das Prüfungsdatum (ohne Datum läuft der Plan 21 Tage).
 */
export function planStatus(startDay: string, examDay: string | null, today = new Date()): PlanStatus {
  const todayKey = isoDay(today);
  const elapsed = Math.max(0, daysBetween(startDay, todayKey) ?? 0);
  const examOffset = examDay ? daysBetween(startDay, examDay) : null;
  const totalDays = Math.max(1, examOffset ?? DEFAULT_PLAN_DAYS);
  const day = Math.min(totalDays, elapsed + 1);
  const daysLeft = examDay ? daysBetween(todayKey, examDay) : null;
  const ranges = timelineRanges(totalDays);
  // Bei sehr kurzen Plänen (< 3 Tage) reichen die Abschnitte über das Prüfungsdatum hinaus;
  // dann zählt der letzte Abschnitt, der heute schon begonnen hat.
  let phase: PlanPhase = 0;
  ranges.forEach(([start], i) => {
    if (day >= start) phase = i as PlanPhase;
  });
  if (daysLeft !== null && daysLeft <= 1) phase = 2;
  const [start, end] = ranges[phase];
  return { totalDays, day, daysLeft, phase, dayInPhase: Math.max(0, day - start), phaseLength: Math.max(1, end - start + 1), ranges };
}

/**
 * Aufgaben für heute: Die Liste wird gleichmäßig über die Tage des Abschnitts verteilt, sodass am
 * Ende jedes Element einmal dran war. Hat der Abschnitt mehr Tage als Elemente, wiederholt sich die
 * Liste; mindestens ein Element pro Tag.
 */
export function itemsForToday<T>(items: readonly T[], status: Pick<PlanStatus, 'dayInPhase' | 'phaseLength'>): T[] {
  const n = items.length;
  if (n === 0) return [];
  const { dayInPhase: d, phaseLength: length } = status;
  if (length >= n) return [items[Math.floor((d * n) / length) % n]];
  return items.slice(Math.floor((d * n) / length), Math.max(Math.floor(((d + 1) * n) / length), Math.floor((d * n) / length) + 1));
}
