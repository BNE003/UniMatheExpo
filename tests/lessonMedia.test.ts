import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import type { Lesson } from '../src/content/types';
import { checkHtml, lessonStepSegments } from '../src/math/templates';

const root = join(import.meta.dirname, '../assets/content/de');
const lessons: Lesson[] = readdirSync(root).flatMap((dir) => {
  try {
    return [JSON.parse(readFileSync(join(root, dir, 'lesson.json'), 'utf8')) as Lesson];
  } catch {
    return [];
  }
});
const steps = lessons.flatMap((l) => l.steps);

test('Lernvideos verweisen auf R2 und haben ein Vorschaubild', () => {
  const videos = steps.flatMap((s) => (s.video ? [s.video] : []));
  assert.ok(videos.length >= 60);
  for (const v of videos) {
    assert.match(v.url, /^https:\/\/.+\.mp4$/, v.id);
    assert.ok(v.poster, v.id);
  }
});

test('Verständnisfragen: genau die richtige Antwort wird grün markiert', () => {
  const step = steps.find((s) => s.check)!;
  const correct = step.check!.options.findIndex((o) => o.correct);
  const wrong = step.check!.options.findIndex((o) => !o.correct);
  const open = checkHtml(step.check!, null, 'de');
  assert.ok(!open.includes('check-feedback'));
  const answered = checkHtml(step.check!, wrong, 'de');
  assert.equal(answered.match(/check-option correct/g)?.length, step.check!.options.filter((o) => o.correct).length);
  assert.ok(answered.includes('check-option wrong'));
  assert.ok(answered.includes('Nicht ganz.'));
  assert.ok(checkHtml(step.check!, correct, 'de').includes('Richtig.'));
});

test('Schritte mit Video teilen den Text vor der Videokarte', () => {
  const step = steps.find((s) => s.video && (s.formula || s.insight || s.explanation));
  if (!step) return;
  const { after } = lessonStepSegments(step, 'de');
  assert.ok(after);
});
