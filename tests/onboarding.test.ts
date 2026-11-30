import assert from 'node:assert/strict';
import { test } from 'node:test';

import manifest from '../assets/content/manifest.json';
import type { ExamEntry } from '../src/content/types';
import { canonicalExamKey, examOptions, examTitle, examsForSubject, subjectKey } from '../src/features/onboarding/subjects';

test('Prüfungsauswahl: ein Eintrag je Fach, wichtigste zuerst, ohne DGL', () => {
  assert.equal(canonicalExamKey('mathematik_1_klausur_2'), 'mathematik_1');
  assert.equal(canonicalExamKey('analysis_1_anfaenger'), 'analysis_1');
  const options = examOptions(manifest.exams as ExamEntry[], 'de');
  const keys = options.map((o) => o.key);
  assert.deepEqual(keys.slice(0, 4), ['mathematik_1', 'mathematik_2', 'statistik', 'numerische_mathematik']);
  assert.equal(new Set(keys).size, keys.length);
  assert.ok(!keys.includes('differentialgleichungen'));
  assert.equal(options.find((o) => o.key === 'numerische_mathematik')?.title, 'Numerische Mathematik');
  assert.equal(examOptions(manifest.exams as ExamEntry[], 'en')[0].title, 'Mathematics I');
  // Lineare Algebra erscheint nur einmal, auch wenn die Dateien verschieden heißen
  assert.equal(keys.filter((k) => k.startsWith('lineare_algebra')).length, 1);
});

test('Onboarding nennt Fächer wie die Klausurliste und verspricht nur vorhandene Klausuren', () => {
  const exams = manifest.exams as ExamEntry[];
  for (const option of examOptions(exams, 'en')) {
    const list = examsForSubject(exams, option.key);
    assert.ok(list.length > 0, option.key);
    for (const exam of list) assert.equal(exam.title.en, option.title, exam.key);
  }
  assert.equal(examTitle('analysis_1', 'en'), 'Calculus I');
  assert.equal(subjectKey('lineare_algebra_fortgeschritten'), 'lineare_algebra_1');
  assert.equal(examsForSubject(exams, 'lineare_algebra').length, 3);
  assert.equal(examsForSubject(exams, 'analysis_1').length, 1);
});
