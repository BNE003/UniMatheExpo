import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import type { ContentManifest } from '../src/content/types';
import {
  BRIDGE_COURSE_KEY,
  SUBJECTS,
  TIMING_KEYS,
  daysValue,
  decodeHurdles,
  encodeHurdles,
  findSubject,
  fitnessBucket,
  phaseLabels,
  practiceSummary,
  subjectExams,
  subjectTopics,
} from '../src/features/onboarding/profile';

const manifest = JSON.parse(readFileSync(join(__dirname, '../assets/content/manifest.json'), 'utf8')) as ContentManifest;

test('Klausuren eines Fachs: echte Klausuren zuerst, nur passender Präfix', () => {
  const exams = subjectExams(manifest.exams, 'mathematik_1');
  assert.ok(exams.length > 0);
  assert.ok(exams.every((e) => e.key.startsWith('mathematik_1_')));
  const firstOther = exams.findIndex((e) => !e.key.includes('klausur'));
  if (firstOther >= 0) assert.ok(exams.slice(firstOther).every((e) => !e.key.includes('klausur')));
  assert.deepEqual(subjectExams(manifest.exams, 'gibt_es_nicht'), []);
});

test('Themen: Brückenkurs nur Bereich 0, sonst alles außer Bereich 0', () => {
  const bridge = subjectTopics(manifest.courses, BRIDGE_COURSE_KEY);
  const other = subjectTopics(manifest.courses, 'mathematik_1');
  assert.ok(bridge.length > 0 && other.length > 0);
  assert.ok(bridge.every((t) => t.groupId === '0'));
  assert.ok(other.every((t) => t.groupId !== '0'));
});

test('Fächer: unbekannter Schlüssel fällt auf das erste Fach zurück', () => {
  assert.equal(SUBJECTS.length, 8);
  assert.equal(findSubject(null).key, SUBJECTS[0].key);
  assert.equal(findSubject('statistik').key, 'statistik');
});

test('Hürden: Kodierung hin und zurück, Unbekanntes wird verworfen', () => {
  assert.deepEqual(decodeHurdles(encodeHurdles(['theory', 'time'])), ['theory', 'time']);
  assert.deepEqual(decodeHurdles(null), []);
  assert.deepEqual(decodeHurdles('theory,quatsch'), ['theory']);
});

test('Fitness: fünf Stufen, Ränder geklemmt', () => {
  assert.equal(fitnessBucket(0), 0);
  assert.equal(fitnessBucket(0.5), 2);
  assert.equal(fitnessBucket(1), 4);
  assert.equal(fitnessBucket(-1), 0);
});

test('Übungszeit: Stunden bis zur Klausur bzw. pro Woche ohne Termin', () => {
  assert.deepEqual(practiceSummary(30, 'weeks2to4', 'de')[1], '10 Stunden');
  assert.deepEqual(practiceSummary(15, 'under2Weeks', 'en')[1], '2 hours');
  assert.equal(practiceSummary(30, 'noDate', 'de')[1], '3,5 Stunden');
  assert.equal(practiceSummary(30, 'noDate', 'en')[1], '3.5 hours');
});

test('Phasen und Tage passen zum Klausurtermin', () => {
  assert.deepEqual(phaseLabels('under2Weeks', 'de'), ['Tag 1–3', 'Tag 4–6', 'Tag 7–10']);
  assert.deepEqual(phaseLabels('weeks2to4', 'de'), ['Woche 1', 'Woche 2', 'Woche 3']);
  assert.deepEqual(phaseLabels('noDate', 'en'), ['Phase 1', 'Phase 2', 'Phase 3']);
  assert.deepEqual(daysValue('weeks2to4', 'de'), ['21 Tage', 'bis zur Klausur']);
  assert.deepEqual(daysValue('laterInSemester', 'en'), ['12 wks', 'until the exam']);
  for (const timing of TIMING_KEYS) assert.equal(phaseLabels(timing, 'de').length, 3);
});
