/**
 * Ausschnitte alter Lektionen (InteractiveExample.excerpt in ContentView.swift). Ohne Zugriff auf Inhalte,
 * damit auch der Import damit rechnet.
 */
import type { CatalogChapter, Lang, Lesson, LessonStep } from '@/content/types';

/** Löst Bereiche [erster, letzter Schritt] in die einzelnen Schritt-IDs auf (LessonProgressMigration.steps). */
export function stepsInRanges(ranges: readonly (readonly [string, string])[], stepIds: readonly string[]): string[] {
  return ranges.flatMap(([first, last]) => {
    const from = stepIds.indexOf(first);
    const to = stepIds.indexOf(last);
    return from >= 0 && to >= from ? stepIds.slice(from, to + 1) : [];
  });
}

/** Nur die Schritte aus `ranges`; beginnt darin ein Kapitel der Kachel, gilt deren Kapitelzählung. */
export function cutLesson(
  lesson: Lesson,
  ranges: readonly (readonly [string, string])[],
  chapters: readonly CatalogChapter[],
  lang: Lang,
): Lesson {
  const byId = new Map<string, LessonStep>();
  for (const step of lesson.steps) if (!byId.has(step.id)) byId.set(step.id, step);
  let section: string | undefined;
  const steps = stepsInRanges(ranges, lesson.steps.map((s) => s.id)).map((id) => {
    const step = byId.get(id)!;
    const chapter = chapters.findIndex((c) => c.firstStep === id);
    if (chapter >= 0) section = `${lang === 'en' ? 'Chapter' : 'Kapitel'} ${chapter + 1} · ${chapters[chapter].title[lang]}`;
    return section === undefined ? step : { ...step, section };
  });
  return { ...lesson, steps };
}
