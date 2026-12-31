/**
 * Reine Lektionslogik, portiert aus ContentView.swift.
 */
import type { LessonStep } from '@/content/types';

/** Ein Kapitel = zusammenhängende Schritte mit gleicher `section` (ContentView.swift: LessonChapter.chapters). */
export interface LessonChapter {
  id: number;
  title: string | undefined;
  startIndex: number;
  count: number;
}

export function lessonChapters(steps: readonly LessonStep[]): LessonChapter[] {
  const result: LessonChapter[] = [];
  steps.forEach((step, index) => {
    const last = result[result.length - 1];
    if (last && last.title === step.section) {
      last.count += 1;
    } else {
      result.push({ id: result.length, title: step.section, startIndex: index, count: 1 });
    }
  });
  return result;
}

/** Kapitel, in dem der Schritt liegt (ProgressHeader.currentChapter). */
export function chapterForStep(chapters: readonly LessonChapter[], step: number): LessonChapter | undefined {
  let found: LessonChapter | undefined;
  for (const c of chapters) if (c.startIndex <= step) found = c;
  return found;
}

/** Füllstand eines Kapitelsegments 0…1 (ProgressHeader.fill(for:)). */
export function chapterFill(chapter: LessonChapter, currentStep: number): number {
  if (currentStep >= chapter.startIndex + chapter.count) return 1;
  if (currentStep < chapter.startIndex) return 0;
  return (currentStep - chapter.startIndex + 1) / chapter.count;
}

export type TextBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'bullets'; items: string[] }
  /** Abgesetzte Formel ohne die `$$` */
  | { kind: 'formula'; formula: string }
  /** Erste Zeile ist die Kopfzeile. */
  | { kind: 'table'; rows: string[][] }
  | { kind: 'quote'; text: string };

/**
 * Lektionstext aus Absätzen, Aufzählungen („• “), abgesetzten Formeln ($$ … $$), Tabellen („| … | … |“)
 * und Aufgabenkästen („> “), getrennt durch Leerzeilen oder den Wechsel der Art (LessonTextBlocks.parse).
 */
export function textBlocks(text: string): TextBlock[] {
  const result: TextBlock[] = [];
  let kind: TextBlock['kind'] | null = null;
  let lines: string[] = [];
  const flush = () => {
    if (kind === 'paragraph') {
      const joined = lines.join('\n').trim();
      if (joined) result.push({ kind, text: joined });
    } else if (kind === 'bullets') result.push({ kind, items: lines });
    else if (kind === 'quote') result.push({ kind, text: lines.join('\n') });
    else if (kind === 'table') {
      const cells = (line: string) => line.split('|').filter((cell) => cell !== '').map((cell) => cell.trim());
      result.push({ kind, rows: lines.map(cells) });
    }
    kind = null;
    lines = [];
  };
  const add = (next: TextBlock['kind'], line: string) => {
    if (kind !== next) flush();
    kind = next;
    lines.push(line);
  };
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('• ') || trimmed.startsWith('- ')) add('bullets', trimmed.slice(2));
    else if (trimmed.startsWith('| ')) add('table', trimmed);
    else if (trimmed.startsWith('> ')) add('quote', trimmed.slice(2));
    else if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length > 4) {
      flush();
      result.push({ kind: 'formula', formula: trimmed.slice(2, -2) });
    } else if (trimmed === '') flush();
    else add('paragraph', line);
  }
  flush();
  return result;
}

/** LessonRichText.containsMath */
export function containsMath(text: string): boolean {
  return text.includes('\\(');
}

/**
 * „Begriff: Erklärung“ in Aufzählungen: Begriff wird fett gesetzt, wenn der Text keine Formel enthält
 * und der Begriff höchstens 32 Zeichen lang ist (LessonBulletTile.termAndRest).
 */
export function bulletTerm(text: string): { term: string; rest: string } | null {
  if (containsMath(text)) return null;
  const i = text.indexOf(': ');
  if (i < 0) return null;
  const term = text.slice(0, i);
  if ([...term].length > 32) return null;
  return { term, rest: text.slice(i + 2) };
}
