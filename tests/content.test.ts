import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import {
  findDeckTopic,
  findTopic,
  loadArchiveExercises,
  loadArchiveLesson,
  loadExam,
  loadExercises,
  loadFlashcards,
  loadFormula,
  loadLegacySteps,
  loadLesson,
  loadProgressMigration,
  loadSummary,
  manifest,
} from '../src/content/load';
import { contentFiles } from '../src/content/generated/registry';
import { LANGS } from '../src/content/types';
import {
  archivedTiles,
  byLessonOrder,
  catalogCourses,
  catalogTile,
  courseIdOf,
  courseShortTitle,
  excerptSteps,
  isBridgeCourse,
  isVisibleTile,
  lessonStepIds,
  replacementTiles,
  retiredTiles,
  tilesInGroup,
  tilesWithArchiveLesson,
  visibleTiles,
} from '../src/domain/catalog';
import {
  curriculumTopic,
  curriculumTopics,
  isCovered,
  missingTopics,
  planTiles,
  refresherTiles,
  tilesForTopic,
  tilesForTopics,
} from '../src/domain/curriculum';

const root = join(import.meta.dirname, '../assets/content');
const DRAFTS = [
  'grund-reelle-zahlen', 'ana-fourierreihen', 'ana-laplace', 'ana-fourier-transformation', 'ana-kurvenintegrale',
  'ana-oberflaechenintegrale', 'la-rang', 'la-jordanform', 'la-skalarprodukt', 'la-gram-schmidt', 'la-spektralsatz', 'la-svd',
];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

test('Entwürfe kommen nie in die App', () => {
  const report = readFileSync(join(import.meta.dirname, '../docs/content-import-report.md'), 'utf8');
  // Wird eine Kachel freigegeben, muss sie auch hier aus der Liste.
  assert.ok(report.includes(`(${DRAFTS.length}): ${DRAFTS.join(', ')}`), 'Liste der Entwürfe hat sich geändert');
  for (const path of files(root)) {
    const text = readFileSync(path, 'utf8');
    assert.ok(!text.includes('"draft"'), path);
    for (const id of DRAFTS) assert.ok(!text.includes(`"${id}`) && !path.includes(id.replaceAll('-', '_')), `${id} in ${path}`);
  }
  for (const id of DRAFTS) {
    assert.equal(catalogTile(id), undefined);
    assert.equal(isVisibleTile(id), false);
    assert.equal(findDeckTopic(id), undefined);
    for (const lang of LANGS) assert.equal(loadLesson(lang, id) ?? loadExercises(lang, id) ?? loadSummary(lang, id), undefined);
  }
});

test('Dateiliste und Ordner stimmen überein', () => {
  const registry = readFileSync(join(import.meta.dirname, '../src/content/generated/registry.ts'), 'utf8');
  const listed = new Set([...registry.matchAll(/assets\/content\/([^']+)'/g)].map((m) => m[1]));
  for (const rel of listed) assert.ok(existsSync(join(root, rel)), rel);
  for (const path of files(root)) assert.ok(listed.has(path.slice(root.length + 1)), `nicht registriert: ${path}`);
  assert.ok(Object.keys(contentFiles).length >= listed.size - 1);
});

test('Jedes sichtbare Thema hat Lektion, Übungen, Zusammenfassung und Formel', () => {
  assert.deepEqual(
    manifest.courses.flatMap((c) => c.topics.map((t) => t.id)).sort(),
    visibleTiles().map((t) => t.id).sort(),
  );
  for (const tile of visibleTiles()) {
    assert.ok(tile.chapters.length, tile.id);
    assert.ok(loadFormula(tile.id)?.svg.includes('currentColor'), tile.id);
    assert.equal(loadFormula(tile.id)!.svg.match(/<svg/g)!.length, 1, tile.id);
    const { course, topic } = findTopic(tile.id)!;
    assert.equal(course.id, tile.course);
    for (const lang of LANGS) {
      const lesson = loadLesson(lang, tile.id);
      assert.ok(lesson?.steps.length, `${lang} ${tile.id}`);
      assert.deepEqual(lesson.steps.map((s) => s.id), lessonStepIds(tile.id, lang), `${lang} ${tile.id}`);
      const exercises = loadExercises(lang, tile.id)?.exercises ?? [];
      assert.ok(exercises.length, `${lang} ${tile.id}`);
      const { easy, medium, hard } = topic.stats.exercises[lang];
      assert.equal(easy + medium + hard, exercises.length);
      assert.ok(loadSummary(lang, tile.id)?.html, `${lang} ${tile.id}`);
    }
  }
  for (const course of manifest.courses) for (const lang of LANGS) assert.ok(loadSummary(lang, course.id), course.id);
  for (const exam of manifest.exams) for (const lang of LANGS) assert.ok(loadExam(lang, exam.key)?.exercises.length, exam.key);
});

test('Kapitel der eigenen Lektionen beginnen bei vorhandenen Schritten', () => {
  for (const tile of visibleTiles()) {
    const ids = new Set(lessonStepIds(tile.id, 'de'));
    for (const chapter of tile.chapters) assert.ok(ids.has(chapter.firstStep), chapter.id);
  }
});

test('Grafiken der sichtbaren Lektionen stehen im Bericht', () => {
  const report = readFileSync(join(import.meta.dirname, '../docs/content-import-report.md'), 'utf8');
  for (const tile of visibleTiles()) {
    for (const lang of LANGS) {
      for (const step of loadLesson(lang, tile.id)!.steps) {
        for (const name of [step.visual, step.task?.sketch]) if (name) assert.ok(report.includes(`- \`${name}\`: `), name);
      }
    }
  }
});

test('Englische Ausschnitte: aufgeteilte Themen zeigen nur ihren Teil der alten Lektion', () => {
  const tile = catalogTile('ana-reihen')!;
  assert.equal(excerptSteps(tile, 'de'), undefined);
  assert.deepEqual(excerptSteps(tile, 'en'), tile.steps);
  const part = loadLesson('en', 'ana-reihen')!.steps;
  const whole = loadArchiveLesson('en', '2.1')!.steps;
  assert.equal(part[0].id, tile.steps![0][0]);
  assert.equal(part.at(-1)!.id, tile.steps!.at(-1)![1]);
  assert.ok(part.length < whole.length);
  assert.ok(part.every((s) => whole.some((w) => w.id === s.id)));
});

test('Archiv: alte Lektionen haben die Schrittfolge aus fortschritt_v1.json', () => {
  const legacy = loadLegacySteps();
  assert.deepEqual(tilesWithArchiveLesson().map((t) => t.id).sort(), Object.keys(legacy).sort());
  for (const tile of tilesWithArchiveLesson()) {
    for (const lang of LANGS) {
      assert.deepEqual(loadArchiveLesson(lang, tile.id)!.steps.map((s) => s.id), legacy[tile.id], `${lang} ${tile.id}`);
      assert.ok(loadArchiveExercises(lang, tile.id)!.exercises.length);
    }
  }
  // Deutsch ist ganz neu; Englisch zeigt die alten Dateien noch selbst.
  assert.equal(archivedTiles('lessons', 'de').length, 48);
  assert.equal(archivedTiles('exercises', 'de').length, 48);
  assert.deepEqual(archivedTiles('lessons', 'en'), []);
  const ids = archivedTiles('lessons', 'de').map((t) => t.id);
  assert.ok(ids.indexOf('1.9') < ids.indexOf('2.1') && ids.indexOf('0.9') < ids.indexOf('0.10'));
});

test('Migration verweist nur auf vorhandene Schritte und Kapitel', () => {
  const migration = loadProgressMigration();
  const legacy = loadLegacySteps();
  assert.equal(migration.version, 1);
  for (const s of migration.steps) {
    assert.ok(legacy[s.from].includes(s.step), s.step);
    assert.ok(lessonStepIds(s.to, 'de').includes(s.newStep), s.newStep);
  }
  const chapters = new Set(visibleTiles().flatMap((t) => t.chapters.map((c) => c.id)));
  for (const [id, sources] of Object.entries(migration.chapters)) {
    assert.ok(chapters.has(id), id);
    for (const s of sources) assert.ok(s.lastStep >= 1 && s.lastStep <= legacy[s.topic].length, id);
  }
});

test('Aufgaben im Schritt sind vollständig', () => {
  const tasks = visibleTiles().flatMap((t) => loadLesson('de', t.id)!.steps.flatMap((s) => (s.task ? [s.task] : [])));
  assert.ok(tasks.length > 700);
  for (const task of tasks) {
    if (task.type === 'drag') assert.equal(task.targets?.length, task.tiles?.length);
    if (task.type === 'findError') assert.equal(task.lineFeedback?.length, task.lines?.length);
    if (task.type === 'exam') assert.ok(task.parts?.length);
  }
});

test('Karteikarten: abgelöste Stapel bleiben erreichbar', () => {
  for (const lang of LANGS) {
    for (const deck of loadFlashcards(lang).decks) assert.ok(findDeckTopic(deck.topicId)?.topic.title[lang], deck.topicId);
  }
  assert.equal(findTopic('2.1'), undefined);
  assert.equal(findDeckTopic('2.1')?.course.id, '2');
});

test('Katalog: Reihenfolge, Abschnitte und abgelöste Kacheln', () => {
  assert.deepEqual(catalogCourses().map((c) => c.id), ['1', '2', '3', '4', '0']);
  assert.deepEqual(['la-gauss', '4.1', '0.2', 'ana-folgen', '0.1'].sort(byLessonOrder), ['0.1', '0.2', 'ana-folgen', 'la-gauss', '4.1']);
  assert.deepEqual(replacementTiles('2.1').map((t) => t.id), ['ana-folgen', 'ana-reihen', 'ana-konvergenzkriterien', 'ana-potenzreihen']);
  assert.equal(retiredTiles().length, manifest.retiredTopics.length);
  assert.equal(courseIdOf('ana-gradient'), '2');
  assert.equal(courseShortTitle('0', 'en'), 'Bridging Course');
  const grouped = catalogCourses().flatMap((c) => c.groups.flatMap((g) => tilesInGroup(c.id, g.id)));
  assert.equal(grouped.length, visibleTiles().length);
});

// ModuleSelectionTests.swift
test('Modulthemen sind entweder einer Kachel zugeordnet oder fehlen noch', () => {
  const ids = curriculumTopics().map((t) => t.id);
  const missing = new Set(missingTopics(ids).map((t) => t.id));
  for (const id of ids) assert.notEqual(missing.has(id), isCovered(id), id);
  assert.deepEqual(tilesForTopic('gaussian_elimination'), ['la-gauss']);
  assert.ok(missing.has('counting_principles'));
  assert.equal(curriculumTopic('set_basics')?.en, 'Set basics');
  for (const id of ids) for (const tile of tilesForTopic(id)) assert.ok(isVisibleTile(tile), tile);
});

test('Lernpläne nach Modul lassen den Brückenkurs weg', () => {
  assert.ok(isBridgeCourse('0.14'));
  assert.ok(!isBridgeCourse('la-gauss'));
  const ids = curriculumTopics().map((t) => t.id);
  for (let i = 0; i < ids.length; i += 7) {
    const module = ids.slice(i, i + 12);
    const planned = planTiles(module);
    const refresher = refresherTiles(module);
    assert.ok(![...planned, ...refresher].some(isBridgeCourse));
    assert.ok(refresher.length <= 4 && refresher.every((t) => !planned.includes(t)));
    assert.deepEqual(planned, tilesForTopics(module).filter((t) => !isBridgeCourse(t)));
    assert.deepEqual(planned, [...planned].sort(byLessonOrder));
  }
});
