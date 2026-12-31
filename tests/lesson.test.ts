import assert from 'node:assert/strict';
import { test } from 'node:test';

import { loadArchiveLesson, loadLesson, manifest } from '../src/content/load';
import { LANGS } from '../src/content/types';
import { bulletTerm, chapterFill, chapterForStep, lessonChapters, textBlocks } from '../src/domain/lesson';
import { lessonStepSegments } from '../src/math/templates';

test('Kapitel werden aus aufeinanderfolgenden gleichen Abschnitten gebildet (wie LessonChapter.chapters)', () => {
  const steps = ['A', 'A', 'B', 'A', undefined, undefined].map((section, i) => ({ id: String(i), text: '', section }));
  const chapters = lessonChapters(steps);
  assert.deepEqual(
    chapters.map((c) => [c.title, c.startIndex, c.count]),
    [
      ['A', 0, 2],
      ['B', 2, 1],
      ['A', 3, 1],
      [undefined, 4, 2],
    ],
  );
  assert.equal(chapterForStep(chapters, 2)?.title, 'B');
  assert.equal(chapterFill(chapters[0], 0), 0.5);
  assert.equal(chapterFill(chapters[0], 5), 1);
  assert.equal(chapterFill(chapters[1], 0), 0);
});

test('Text wird in Absätze und Aufzählungen zerlegt (wie ExplanationContent.blocks)', () => {
  const blocks = textBlocks('Erster Absatz\nzweite Zeile\n\n• Punkt 1\n- Punkt 2\nDanach Text');
  assert.deepEqual(blocks, [
    { kind: 'paragraph', text: 'Erster Absatz\nzweite Zeile' },
    { kind: 'bullets', items: ['Punkt 1', 'Punkt 2'] },
    { kind: 'paragraph', text: 'Danach Text' },
  ]);
  assert.deepEqual(bulletTerm('Kern: alle v mit f(v) = 0'), { term: 'Kern', rest: 'alle v mit f(v) = 0' });
  assert.equal(bulletTerm('Kern: \\(f(v) = 0\\)'), null);
});

test('Kapitel und Vorlagen der Lektionen passen zusammen', () => {
  for (const { topic } of manifest.courses.flatMap((c) => c.topics.map((topic) => ({ topic })))) {
    for (const lang of LANGS) {
      const lesson = loadLesson(lang, topic.id);
      assert.ok(lesson, `${lang} ${topic.id}`);
      assert.equal(lesson.steps.length, topic.stats.lessonSteps[lang], `${lang} ${topic.id}`);
      for (const step of lesson.steps) {
        const seg = lessonStepSegments(step, lang);
        assert.ok(seg.before.length > 0, step.id);
      }
    }
  }
  assert.equal(lessonChapters(loadArchiveLesson('de', '3.3')!.steps).length, 8);
});
