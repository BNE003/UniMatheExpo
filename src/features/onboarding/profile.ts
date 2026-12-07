/**
 * Antworten und Inhalte des Onboardings ohne UI (Models/OnboardingProfile.swift):
 * Fach, Klausurtermin, Hürden, Ziel, Lernzeit pro Tag und die passenden Klausuren und Themen.
 */
import type { CourseEntry, ExamEntry, Lang, Localized } from '@/content/types';

/** Zweisprachiger Text (obText). */
export const tr = (lang: Lang, de: string, en: string) => (lang === 'en' ? en : de);

// ---------------------------------------------------------------------------
// Fach

export interface OnboardingSubject {
  key: string;
  title: Localized;
  /** SF-Symbol-Name */
  icon: string;
  /** Schwerpunkt im Satz „Erklärvideos zu …“ */
  focus: Localized;
}

export const BRIDGE_COURSE_KEY = 'brueckenkurs';
export const OTHER_SUBJECT_KEY = 'anderes';

export const SUBJECTS: readonly OnboardingSubject[] = [
  { key: 'mathematik_1', title: { de: 'Mathematik I', en: 'Mathematics I' }, icon: 'function', focus: { de: 'Logik, Mengen und Matrizen', en: 'logic, sets and matrices' } },
  { key: 'mathematik_2', title: { de: 'Mathematik II', en: 'Mathematics II' }, icon: 'sum', focus: { de: 'Integralen und Reihen', en: 'integrals and series' } },
  { key: 'statistik', title: { de: 'Statistik I', en: 'Statistics I' }, icon: 'chart.bar', focus: { de: 'Wahrscheinlichkeiten und Verteilungen', en: 'probability and distributions' } },
  { key: 'numerische_mathematik', title: { de: 'Numerik', en: 'Numerics' }, icon: 'number', focus: { de: 'Rundungsfehlern und LR-Zerlegung', en: 'rounding errors and LU decomposition' } },
  { key: 'analysis_1', title: { de: 'Analysis I', en: 'Analysis I' }, icon: 'chart.line.uptrend.xyaxis', focus: { de: 'Grenzwerten und Ableitungen', en: 'limits and derivatives' } },
  { key: 'lineare_algebra_1', title: { de: 'Lineare Algebra I', en: 'Linear Algebra I' }, icon: 'square.grid.3x3', focus: { de: 'Matrizen und Vektorräumen', en: 'matrices and vector spaces' } },
  { key: BRIDGE_COURSE_KEY, title: { de: 'Brückenkurs', en: 'Bridge course' }, icon: 'graduationcap', focus: { de: 'Termen, Gleichungen und Funktionen', en: 'terms, equations and functions' } },
  { key: OTHER_SUBJECT_KEY, title: { de: 'Anderes Fach', en: 'Other subject' }, icon: 'ellipsis', focus: { de: 'den wichtigsten Grundlagen', en: 'the key fundamentals' } },
];

export const findSubject = (key: string | null): OnboardingSubject => SUBJECTS.find((s) => s.key === key) ?? SUBJECTS[0];
export const isSubjectKey = (key: string | null) => SUBJECTS.some((s) => s.key === key);

// ---------------------------------------------------------------------------
// Klausurtermin

export type ExamTiming = 'under2Weeks' | 'weeks2to4' | 'months1to2' | 'laterInSemester' | 'noDate';

interface TimingInfo {
  /** Angenommene Tage bis zur Klausur */
  days: number | null;
  icon: string;
  title: Localized;
  subtitle: Localized;
  summary: Localized;
}

export const TIMINGS: Record<ExamTiming, TimingInfo> = {
  under2Weeks: {
    days: 10,
    icon: 'bolt',
    title: { de: 'In unter 2 Wochen', en: 'In less than 2 weeks' },
    subtitle: { de: 'Jetzt zählt jeder Tag', en: 'Every day counts now' },
    summary: { de: 'Klausur in unter 2 Wochen', en: 'Exam in under 2 weeks' },
  },
  weeks2to4: {
    days: 21,
    icon: 'calendar',
    title: { de: 'In 2 bis 4 Wochen', en: 'In 2 to 4 weeks' },
    subtitle: { de: 'Genug Zeit für einen klaren Plan', en: 'Enough time for a clear plan' },
    summary: { de: 'Klausur in ca. 3 Wochen', en: 'Exam in about 3 weeks' },
  },
  months1to2: {
    days: 45,
    icon: 'clock',
    title: { de: 'In 1 bis 2 Monaten', en: 'In 1 to 2 months' },
    subtitle: { de: 'Du kannst in Ruhe aufbauen', en: 'You can build up calmly' },
    summary: { de: 'Klausur in ca. 6 Wochen', en: 'Exam in about 6 weeks' },
  },
  laterInSemester: {
    days: 84,
    icon: 'book.closed',
    title: { de: 'Später im Semester', en: 'Later this semester' },
    subtitle: { de: 'Wir starten bei den Grundlagen', en: "We'll start with the basics" },
    summary: { de: 'Klausur später im Semester', en: 'Exam later this semester' },
  },
  noDate: {
    days: null,
    icon: 'ellipsis',
    title: { de: 'Noch kein Termin', en: 'No date yet' },
    subtitle: { de: 'Kein Problem', en: 'No problem' },
    summary: { de: 'Noch kein Klausurtermin', en: 'No exam date yet' },
  },
};

export const TIMING_KEYS = Object.keys(TIMINGS) as ExamTiming[];
export const isTiming = (v: string | null): v is ExamTiming => !!v && v in TIMINGS;

/** „in 10 Tagen“ / „in 3 Wochen“ (spanText). */
export function timingSpan(timing: ExamTiming, lang: Lang): string | null {
  const days = TIMINGS[timing].days;
  if (days === null) return null;
  if (days < 14) return tr(lang, `in ${days} Tagen`, `in ${days} days`);
  const weeks = Math.floor(days / 7);
  return tr(lang, `in ${weeks} Wochen`, `in ${weeks} weeks`);
}

// ---------------------------------------------------------------------------
// Hürden

export type Hurdle = 'theory' | 'exercises' | 'relevance' | 'procrastination' | 'time';

export const HURDLES: Record<Hurdle, { icon: string; title: Localized; solutionIcon: string; solution: Localized }> = {
  theory: {
    icon: 'book.closed',
    title: { de: 'Ich verstehe die Theorie nicht', en: "I don't understand the theory" },
    solutionIcon: 'play.circle',
    solution: { de: '150 Erklärvideos, Schritt für Schritt animiert', en: '150 explainer videos, animated step by step' },
  },
  exercises: {
    icon: 'pencil.line',
    title: { de: 'Ich scheitere an Aufgaben', en: 'I get stuck on exercises' },
    solutionIcon: 'pencil.line',
    solution: { de: '1.000 Aufgaben mit ausführlichem Lösungsweg', en: '1,000 exercises with full worked solutions' },
  },
  relevance: {
    icon: 'scope',
    title: { de: 'Ich weiß nicht, was klausurrelevant ist', en: "I don't know what's relevant for the exam" },
    solutionIcon: 'doc.text.magnifyingglass',
    solution: { de: 'Echte Probeklausuren zeigen dir, was drankommt', en: 'Real practice exams show you what comes up' },
  },
  procrastination: {
    icon: 'hourglass',
    title: { de: 'Ich prokrastiniere', en: 'I procrastinate' },
    solutionIcon: 'flag.checkered',
    solution: { de: 'Kleine Tagesziele, die du wirklich schaffst', en: 'Small daily goals you can actually reach' },
  },
  time: {
    icon: 'clock',
    title: { de: 'Mir fehlt die Zeit', en: "I'm short on time" },
    solutionIcon: 'timer',
    solution: { de: 'Kurze Lerneinheiten, die in jede Pause passen', en: 'Short lessons that fit into any break' },
  },
};

export const HURDLE_KEYS = Object.keys(HURDLES) as Hurdle[];

/** Gespeicherte Hürden „theory,time“ → in fester Reihenfolge. */
export const decodeHurdles = (raw: string | null): Hurdle[] => {
  const set = new Set((raw ?? '').split(','));
  return HURDLE_KEYS.filter((h) => set.has(h));
};
export const encodeHurdles = (hurdles: Iterable<Hurdle>): string => {
  const set = new Set(hurdles);
  return HURDLE_KEYS.filter((h) => set.has(h)).join(',');
};

// ---------------------------------------------------------------------------
// Ziel

export type Goal = 'pass' | 'solid' | 'good' | 'best';

export const GOALS: Record<Goal, { icon: string; title: Localized; subtitle: Localized; short: Localized }> = {
  pass: {
    icon: 'flag',
    title: { de: 'Einfach bestehen', en: 'Just pass' },
    subtitle: { de: 'Hauptsache durch die Klausur', en: 'As long as I pass' },
    short: { de: 'Ziel: bestehen', en: 'Goal: pass' },
  },
  solid: {
    icon: 'checkmark.circle',
    title: { de: 'Solide Note', en: 'Solid grade' },
    subtitle: { de: 'Ziel: 3,0 oder besser', en: 'Target: 3.0 or better' },
    short: { de: 'Ziel 3,0', en: 'Target 3.0' },
  },
  good: {
    icon: 'star',
    title: { de: 'Gute Note', en: 'Good grade' },
    subtitle: { de: 'Ziel: 2,0 oder besser', en: 'Target: 2.0 or better' },
    short: { de: 'Ziel 2,0', en: 'Target 2.0' },
  },
  best: {
    icon: 'trophy',
    title: { de: 'Bestnote', en: 'Top grade' },
    subtitle: { de: 'Ziel: 1,x', en: 'Target: 1.x' },
    short: { de: 'Ziel 1,x', en: 'Target 1.x' },
  },
};

export const GOAL_KEYS = Object.keys(GOALS) as Goal[];
export const isGoal = (v: string | null): v is Goal => !!v && v in GOALS;

// ---------------------------------------------------------------------------
// Stand und Lernzeit

const FITNESS_LABELS: Localized<string[]> = {
  de: ['Komplett lost', 'Eher unsicher', 'So halb vorbereitet', 'Ziemlich gut dabei', 'Ganz entspannt'],
  en: ['Totally lost', 'Rather unsure', 'Half prepared', 'Pretty well prepared', 'Totally relaxed'],
};

/** Stufe 0…4 des Reglers 0…1. */
export const fitnessBucket = (value: number) => Math.min(4, Math.max(0, Math.floor(value * 5)));
export const fitnessLabel = (value: number, lang: Lang) => FITNESS_LABELS[lang][fitnessBucket(value)];
export const fitnessEnds = (lang: Lang): [string, string] => [FITNESS_LABELS[lang][0], FITNESS_LABELS[lang][4]];

export const DAILY_OPTIONS: readonly { minutes: number; label: Localized }[] = [
  { minutes: 15, label: { de: 'Einstieg', en: 'Starter' } },
  { minutes: 30, label: { de: 'Empfohlen', en: 'Recommended' } },
  { minutes: 60, label: { de: 'Intensiv', en: 'Intensive' } },
  { minutes: 90, label: { de: 'Klausurmodus', en: 'Exam mode' } },
];
export const RECOMMENDED_MINUTES = 30;

/**
 * „Das sind ca. 5 Stunden gezielte Übung in 3 Wochen.“ bzw. „… pro Woche.“ (summaryText)
 * als [vorher, hervorgehoben, nachher].
 */
export function practiceSummary(minutes: number, timing: ExamTiming, lang: Lang): [string, string, string] {
  const days = TIMINGS[timing].days;
  const span = timingSpan(timing, lang);
  const before = tr(lang, 'Das sind ca. ', "That's about ");
  if (days !== null && span) {
    const hours = Math.max(1, Math.floor((minutes * days) / 60));
    return [before, tr(lang, `${hours} Stunden`, `${hours} hours`), tr(lang, ` gezielte Übung ${span}.`, ` of focused practice ${span}.`)];
  }
  const weekly = Math.round(((minutes * 7) / 60) * 2) / 2;
  let formatted = Number.isInteger(weekly) ? String(weekly) : weekly.toFixed(1);
  if (lang !== 'en') formatted = formatted.replace('.', ',');
  return [before, tr(lang, `${formatted} Stunden`, `${formatted} hours`), tr(lang, ' gezielte Übung pro Woche.', ' of focused practice per week.')];
}

// ---------------------------------------------------------------------------
// Klausuren und Themen (OnboardingCatalog)

/** Übungsklausuren eines Fachs wie im Klausuren-Tab, echte Klausuren zuerst. */
export function subjectExams(exams: readonly ExamEntry[], subjectKey: string): ExamEntry[] {
  const matches = exams.filter((e) => e.key.startsWith(`${subjectKey}_`));
  return [...matches.filter((e) => e.key.includes('klausur')), ...matches.filter((e) => !e.key.includes('klausur'))];
}

export interface OnboardingTopic {
  id: string;
  groupId: string;
  title: Localized;
  icon: string;
}

export const allTopics = (courses: readonly CourseEntry[]): OnboardingTopic[] =>
  courses.flatMap((c) => c.topics.map((t) => ({ id: t.id, groupId: c.id, title: t.title, icon: t.icon })));

/** Passende Themen zum Fach: Brückenkurs nur seine Themen, sonst alle außer dem Brückenkurs. */
export function subjectTopics(courses: readonly CourseEntry[], subjectKey: string): OnboardingTopic[] {
  const all = allTopics(courses);
  return subjectKey === BRIDGE_COURSE_KEY ? all.filter((t) => t.groupId === '0') : all.filter((t) => t.groupId !== '0');
}

// ---------------------------------------------------------------------------
// Planübersicht

/** Zeitabschnitte der drei Phasen („Tag 1–3“, „Woche 1–2“, „Phase 1“) (phaseLabels). */
export function phaseLabels(timing: ExamTiming, lang: Lang): [string, string, string] {
  const days = TIMINGS[timing].days;
  if (days === null) return ['Phase 1', 'Phase 2', 'Phase 3'];
  if (days < 14) {
    const a = Math.max(1, Math.floor(days / 3));
    const b = Math.max(a + 1, Math.floor((days * 2) / 3));
    const day = tr(lang, 'Tag', 'Day');
    return [`${day} 1–${a}`, `${day} ${a + 1}–${b}`, `${day} ${b + 1}–${days}`];
  }
  const weeks = Math.max(3, Math.floor(days / 7));
  const a = Math.floor(weeks / 3);
  const b = Math.floor((weeks * 2) / 3);
  const range = (from: number, to: number) =>
    from === to ? tr(lang, `Woche ${from}`, `Week ${from}`) : tr(lang, `Woche ${from}–${to}`, `Weeks ${from}–${to}`);
  return [range(1, a), range(a + 1, b), range(b + 1, weeks)];
}

/** Restzeit bis zur Klausur für die Kachel im Plan (daysValue). */
export function daysValue(timing: ExamTiming, lang: Lang): [string, string] {
  const days = TIMINGS[timing].days;
  if (days === null) return [tr(lang, 'Flexibel', 'Flexible'), tr(lang, 'ohne Termin', 'no fixed date')];
  const value = days < 50 ? tr(lang, `${days} Tage`, `${days} days`) : tr(lang, `${Math.floor(days / 7)} Wo.`, `${Math.floor(days / 7)} wks`);
  return [value, tr(lang, 'bis zur Klausur', 'until the exam')];
}
