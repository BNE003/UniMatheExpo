import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import type { ContentManifest, Exam } from '../src/content/types';
import { bold, descriptionRows, formatTime, gradingScale, parseSolutionStep, splitTrailingFormula } from '../src/domain/exam';
import { availableFilters, examCategory, examCourse, filterIncludes, initialSelection, parseFilter } from '../src/domain/examCatalog';

test('Notenschlüssel wie iOS (100 Punkte)', () => {
  const scale = gradingScale(100);
  assert.equal(scale.length, 11);
  assert.deepEqual(scale[0], { grade: '1,0', pointRange: '95 – 100', percentageRange: '95 – 100 %', isPassing: true });
  assert.equal(scale.find((g) => g.grade === '4,0')?.pointRange, '50 – 54');
  assert.deepEqual(scale[10], { grade: '5,0', pointRange: '0 – 49', percentageRange: '0 – 49 %', isPassing: false });
});

test('Zeitformat', () => {
  assert.equal(formatTime(90 * 60), '1:30:00');
  assert.equal(formatTime(59 * 60 + 5), '59:05');
  assert.equal(formatTime(-3), '00:00');
});

test('Alle 32 Klausuren sind in DE und EN vorhanden und haben Lösungen', () => {
  const manifest: ContentManifest = JSON.parse(readFileSync(join(__dirname, '../assets/content/manifest.json'), 'utf8'));
  assert.equal(manifest.exams.length, 32);
  for (const entry of manifest.exams) {
    for (const lang of ['de', 'en']) {
      const exam: Exam = JSON.parse(readFileSync(join(__dirname, `../assets/content/${lang}/exams/${entry.key}.json`), 'utf8'));
      assert.ok(exam.exercises.length > 0);
      for (const ex of exam.exercises) assert.ok(ex.solutionSteps.length > 0, `${entry.key} #${ex.id}`);
    }
  }
});

test('Lösungsschritt: Schritt- und Teilnummer werden zur Überschrift', () => {
  assert.deepEqual(parseSolutionStep('Schritt 1: Teil a): Ausmultiplizieren\nText $x$', false), {
    kicker: 'TEIL A',
    title: 'Ausmultiplizieren',
    body: 'Text $x$',
  });
  assert.deepEqual(parseSolutionStep('Step 3: Conclusion', true), { kicker: 'STEP 3', title: 'Conclusion', body: '' });
});

test('Aufgabentext und Schlussformel', () => {
  assert.deepEqual(descriptionRows('Gegeben:\n a) erstens\nb) zweitens'), [
    { kind: 'intro', text: 'Gegeben:' },
    { kind: 'sub', letter: 'a', text: 'erstens' },
    { kind: 'sub', letter: 'b', text: 'zweitens' },
  ]);
  assert.deepEqual(splitTrailingFormula('Also gilt: $x = 2$.'), { explanation: 'Also gilt:', formula: 'x = 2' });
  assert.equal(splitTrailingFormula('Es gilt $x$ und $y$.'), null);
});

test('Fettschrift **…** außerhalb von Formeln (ExamHTML.bold)', () => {
  assert.equal(bold('**Gegeben:** $x$'), '<strong>Gegeben:</strong> $x$');
  assert.equal(bold('$a**b$ und **c**'), '$a**b$ und <strong>c</strong>');
  assert.equal(bold('nur **offen'), 'nur **offen');
  assert.equal(bold('ohne'), 'ohne');
});

test('Klausurfilter Mathe 1 / Mathe 2 / Themenbereiche', () => {
  assert.equal(examCourse('lineare_algebra_experte'), 'mathe1');
  assert.equal(examCourse('differentialgleichungen_experte'), 'mathe2');
  assert.equal(examCourse('statistik_anfaenger'), null);
  assert.equal(examCategory('mathematik_2_klausur_3'), 'analysis');
  assert.equal(examCategory('mathematik_1_klausur_3'), 'algebra');
  const manifest: ContentManifest = JSON.parse(readFileSync(join(__dirname, '../assets/content/manifest.json'), 'utf8'));
  const keys = manifest.exams.map((e) => e.key);
  assert.deepEqual(availableFilters(keys), [
    'all',
    'course.mathe1',
    'course.mathe2',
    'category.algebra',
    'category.analysis',
    'category.statistics',
    'category.numerics',
  ]);
  assert.ok(filterIncludes('course.mathe2', 'analysis_2_experte'));
  assert.equal(parseFilter('course.mathe9'), 'all');
  // Neue Prüfungsklausuren stehen vorn (Zwischen- und Nachklausuren aus iOS-Commit aef2b2f)
  assert.deepEqual(keys.slice(0, 4), ['mathematik_1_klausur_4', 'mathematik_2_klausur_4', 'mathematik_1_klausur_5', 'mathematik_2_klausur_5']);
  assert.deepEqual(initialSelection(keys, 'mathematik_2'), { filter: 'course.mathe2', index: 0 });
  assert.deepEqual(initialSelection(keys, 'statistics'), { filter: 'category.statistics', index: 0 });
  assert.equal(initialSelection(keys, ''), null);
});
