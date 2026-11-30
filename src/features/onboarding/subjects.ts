/**
 * Fächer der Probeklausuren ohne UI (Views/OnboardingScreens.swift): Prüfungsauswahl im Onboarding,
 * Fachnamen und Fachfilter der Klausurliste.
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

/** Titel wie in der Klausurliste, damit Onboarding und Klausuren dasselbe Fach nennen. */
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
      subtitle: SUBTITLES[key]?.[lang] ?? (lang === 'en' ? 'Practice exams for this subject' : 'Probeklausuren für dieses Fach'),
      icon: ICONS[key] ?? 'book.closed',
    }));
}
