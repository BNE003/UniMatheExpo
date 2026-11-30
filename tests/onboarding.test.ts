import assert from 'node:assert/strict';
import { test } from 'node:test';

import manifest from '../assets/content/manifest.json';
import type { ExamEntry } from '../src/content/types';
import {
  canonicalExamKey,
  dayRangeLabel,
  daysUntilExam,
  examOptions,
  examTitle,
  examsForSubject,
  itemsForToday,
  planStatus,
  subjectKey,
  theoryTopics,
  timelineRanges,
} from '../src/features/onboarding/plan';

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

test('Lernplan in der App: Tag, Abschnitt und Restzeit', () => {
  const today = new Date(2026, 10, 30);
  // 15 Tage bis zur Prüfung, heute gestartet
  let s = planStatus('2026-11-30', '2026-12-15', today);
  assert.deepEqual([s.totalDays, s.day, s.daysLeft, s.phase], [15, 1, 15, 0]);
  // Tag 6 → Aufgabenabschnitt
  s = planStatus('2026-11-25', '2026-12-10', today);
  assert.deepEqual([s.day, s.phase, s.daysLeft], [6, 1, 10]);
  // Ohne Datum: 21 Tage
  s = planStatus('2026-11-30', null, today);
  assert.deepEqual([s.totalDays, s.daysLeft, s.phase], [21, null, 0]);
  // Prüfung vorbei
  s = planStatus('2026-11-01', '2026-11-20', today);
  assert.equal(s.daysLeft, -10);
  assert.equal(s.phase, 2);
  // Prüfung morgen → Klausuren
  assert.equal(planStatus('2026-11-30', '2026-12-01', today).phase, 2);
});

test('Aufgaben für heute: jedes Element kommt im Abschnitt einmal dran', () => {
  const topics = ['a', 'b', 'c', 'd', 'e', 'f'];
  const seen = Array.from({ length: 3 }, (_, d) => itemsForToday(topics, { dayInPhase: d, phaseLength: 3 })).flat();
  assert.deepEqual(seen, topics);
  const long = Array.from({ length: 12 }, (_, d) => itemsForToday(['x', 'y', 'z'], { dayInPhase: d, phaseLength: 12 })).flat();
  assert.deepEqual([...new Set(long)], ['x', 'y', 'z']);
  assert.deepEqual(itemsForToday([], { dayInPhase: 0, phaseLength: 3 }), []);
});

test('Lernplan: Tage bis zur Prüfung und drei Abschnitte wie in iOS', () => {
  const today = new Date(2026, 10, 25);
  assert.equal(daysUntilExam(null, today), 21);
  assert.equal(daysUntilExam('2026-12-05', today), 10);
  assert.equal(daysUntilExam('2026-11-25', today), 1);
  assert.deepEqual(timelineRanges(21), [
    [1, 4],
    [5, 15],
    [16, 21],
  ]);
  assert.deepEqual(timelineRanges(1), [
    [1, 1],
    [2, 2],
    [3, 3],
  ]);
  assert.equal(dayRangeLabel([5, 15], 'de'), 'TAG 5-15');
  assert.equal(dayRangeLabel([3, 3], 'en'), 'DAY 3');
  assert.equal(theoryTopics('mathematik_1', 'de').length, 4);
  assert.deepEqual(theoryTopics('lineare_algebra', 'en'), ['Vector spaces', 'Matrix operations', 'Eigenvalues and eigenvectors']);
});
