/**
 * Einordnung der Probeklausuren für die Klausurenliste (ÜbungsklausurenView.swift: ExamTopic,
 * ExamCourse, ExamCategory, ExamFilter). Alle Zuordnungen gehen vom deutschen Dateistamm aus.
 */
import type { Lang } from '@/content/types';

export type ExamCourse = 'mathe1' | 'mathe2';
export type ExamCategory = 'algebra' | 'analysis' | 'statistics' | 'numerics';
export type ExamFilter = 'all' | `course.${ExamCourse}` | `category.${ExamCategory}`;

export const EXAM_COURSES: readonly ExamCourse[] = ['mathe1', 'mathe2'];
export const EXAM_CATEGORIES: readonly ExamCategory[] = ['algebra', 'analysis', 'statistics', 'numerics'];

const MATHE1_PREFIXES = ['mathematik_1', 'analysis_1', 'lineare_algebra'];
const MATHE2_PREFIXES = ['mathematik_2', 'analysis_2', 'differentialgleichungen'];

export function examCategory(key: string): ExamCategory {
  if (key.startsWith('statistik')) return 'statistics';
  if (key.startsWith('numerische')) return 'numerics';
  if (key.startsWith('analysis') || key.startsWith('mathematik_2') || key.startsWith('differentialgleichungen')) return 'analysis';
  return 'algebra';
}

/** Mathe 1 / Mathe 2; Statistik und Numerik gehören zu keinem der beiden Kurse. */
export function examCourse(key: string): ExamCourse | null {
  if (MATHE1_PREFIXES.some((p) => key.startsWith(p))) return 'mathe1';
  if (MATHE2_PREFIXES.some((p) => key.startsWith(p))) return 'mathe2';
  return null;
}

export const CATEGORY_GLYPH: Record<ExamCategory, string> = {
  algebra: 'λ',
  analysis: '∫',
  statistics: 'σ',
  numerics: '≈',
};

export const CATEGORY_FORMULA: Record<ExamCategory, string> = {
  algebra: 'det(A − λI) = 0',
  analysis: 'f′(x) = lim (f(x+h) − f(x)) / h',
  statistics: 'P(A ∩ B) = P(A) · P(B | A)',
  numerics: 'xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)',
};

const COURSE_TITLE: Record<ExamCourse, Record<Lang, string>> = {
  mathe1: { de: 'Mathe 1', en: 'Math 1' },
  mathe2: { de: 'Mathe 2', en: 'Math 2' },
};

const CATEGORY_TITLE: Record<ExamCategory, Record<Lang, string>> = {
  algebra: { de: 'Algebra', en: 'Algebra' },
  analysis: { de: 'Analysis', en: 'Analysis' },
  statistics: { de: 'Statistik', en: 'Statistics' },
  numerics: { de: 'Numerik', en: 'Numerics' },
};

export function filterTitle(filter: ExamFilter, lang: Lang): string {
  if (filter === 'all') return lang === 'en' ? 'All' : 'Alle';
  const [kind, value] = filter.split('.') as ['course' | 'category', string];
  return kind === 'course' ? COURSE_TITLE[value as ExamCourse][lang] : CATEGORY_TITLE[value as ExamCategory][lang];
}

export function filterIncludes(filter: ExamFilter, key: string): boolean {
  if (filter === 'all') return true;
  if (filter.startsWith('course.')) return examCourse(key) === filter.slice('course.'.length);
  return examCategory(key) === filter.slice('category.'.length);
}

export function parseFilter(raw: string | null): ExamFilter {
  if (raw === 'all') return 'all';
  if (raw?.startsWith('course.') && EXAM_COURSES.includes(raw.slice(7) as ExamCourse)) return raw as ExamFilter;
  if (raw?.startsWith('category.') && EXAM_CATEGORIES.includes(raw.slice(9) as ExamCategory)) return raw as ExamFilter;
  return 'all';
}

/** Alle, Mathe 1, Mathe 2 und danach die Themenbereiche, die tatsächlich vorkommen. */
export function availableFilters(keys: readonly string[]): ExamFilter[] {
  const courses = EXAM_COURSES.filter((c) => keys.some((k) => examCourse(k) === c)).map((c) => `course.${c}` as const);
  const categories = EXAM_CATEGORIES.filter((c) => keys.some((k) => examCategory(k) === c)).map((c) => `category.${c}` as const);
  return ['all', ...courses, ...categories];
}

/** Im Onboarding gewählter Fach-Schlüssel (deutsch oder englisch) → Präfix der deutschen Klausurdateien. */
export function germanFilePrefix(onboardingKey: string): string {
  const englishToGerman: [string, string][] = [
    ['mathematics_', 'mathematik_'],
    ['linear_algebra', 'lineare_algebra'],
    ['numerical_mathematics', 'numerische_mathematik'],
    ['statistics', 'statistik'],
    ['differential_equations', 'differentialgleichungen'],
  ];
  let prefix = onboardingKey.trim().toLowerCase();
  for (const [english, german] of englishToGerman) {
    if (prefix.startsWith(english)) prefix = german + prefix.slice(english.length);
  }
  return prefix;
}

/**
 * Beim ersten Öffnen des Tabs: Filter und große Karte passend zum Onboarding-Fach
 * (Mathe 1/2 → Kurs-Chip, sonst der Themen-Chip).
 */
export function initialSelection(keys: readonly string[], onboardingKey: string | null): { filter: ExamFilter; index: number } | null {
  const prefix = germanFilePrefix(onboardingKey ?? '');
  if (!prefix) return null;
  const match = keys.find((k) => k.startsWith(prefix));
  if (!match) return null;
  const course = examCourse(match);
  const filter: ExamFilter = course ? `course.${course}` : `category.${examCategory(match)}`;
  const index = Math.max(0, keys.filter((k) => filterIncludes(filter, k)).findIndex((k) => k.startsWith(prefix)));
  return { filter, index };
}
