/** Übernahme des Lernstands aus Android 1.x, nach ProgressMigrationTests.swift und LessonProgressMigrationTests.swift. */
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { loadLegacySteps, loadProgressMigration } from '../src/content/files';
import type { Lang } from '../src/content/types';
import { catalogTile, lessonStepIds, replacementTiles, tilesWithArchiveLesson, visibleTiles } from '../src/domain/catalog';
import type { LearningPlan } from '../src/domain/learningPlan';
import {
  archiveResumeStep,
  decodeProgress,
  finishProgress,
  fitArchiveEntry,
  lessonStatusOf,
  markCompleted,
  recordArchive,
  recordStep,
  resumeStepOf,
  type TopicProgress,
} from '../src/domain/lessonProgress';
import {
  MIGRATION_KEYS,
  legacyArchiveEntries,
  migrateProgress,
  migrationRecord,
  readLegacyProgress,
  runProgressMigration,
  type KeyValueStore,
  type LegacyStep,
} from '../src/domain/progressMigration';

const mapping = loadProgressMigration();
const legacySteps = loadLegacySteps();

type Topics = Record<string, TopicProgress>;

const lastStep = (id: string) => legacySteps[id].length - 1;
const step = (topicId: string, value = lastStep(topicId), lang: Lang = 'de'): LegacyStep => ({ lang, topicId, step: value });
const migrate = (steps: LegacyStep[], watchedVideos: string[] = [], usedBefore12 = false) =>
  migrateProgress({ steps, watchedVideos, usedBefore12 }, mapping).topics;
const status = (topics: Topics, id: string, lang: Lang) => lessonStatusOf(topics[id], lessonStepIds(id, lang));
const germanSteps = (topics: Topics) => Object.keys(topics).reduce((sum, id) => sum + (status(topics, id, 'de')?.completedCount ?? 0), 0);

class MemoryStore implements KeyValueStore {
  data = new Map<string, string>();
  /** Schreibzugriffe bis zum simulierten Abbruch */
  writesLeft = Infinity;
  constructor(entries: Record<string, string> = {}) {
    this.data = new Map(Object.entries(entries));
  }
  getItemSync = (key: string) => this.data.get(key) ?? null;
  getAllKeysSync = () => [...this.data.keys()];
  setItemSync = (key: string, value: string) => {
    if (this.writesLeft-- <= 0) throw new Error('Abbruch');
    this.data.set(key, value);
  };
}
const progressIn = (kv: MemoryStore) => decodeProgress(kv.getItemSync(MIGRATION_KEYS.progress));
const planIn = (kv: MemoryStore): LearningPlan => JSON.parse(kv.getItemSync(MIGRATION_KEYS.plan)!);

/** So speicherte Android 1.2 den Plan (ohne `module`). */
const oldPlan = (topics: Record<string, boolean>, templateId: string | null = null) =>
  JSON.stringify({
    id: 'p',
    createdAt: 0,
    selectedTopicIds: Object.keys(topics),
    includeExercises: false,
    includeExams: false,
    includeSteps: true,
    items: Object.entries(topics).map(([id, done]) => ({ id, type: 'steps', topicId: id, isCompleted: done })),
    templateId,
  });

// --- Umrechnung --------------------------------------------------------------

test('Zuordnung passt zum Katalog', () => {
  assert.equal(mapping.steps.length, 103);
  assert.equal(new Set(mapping.steps.map((s) => s.to + s.newStep)).size, 103, 'neuer Schritt doppelt vergeben');
  for (const s of mapping.steps) {
    assert.ok(legacySteps[s.from].includes(s.step), s.step);
    assert.ok(lessonStepIds(s.to, 'de').includes(s.newStep), s.newStep);
  }
  const chapters = new Set(visibleTiles().flatMap((t) => t.chapters.map((c) => c.id)));
  assert.ok(Object.keys(mapping.chapters).every((id) => chapters.has(id)));
  assert.deepEqual(new Set(tilesWithArchiveLesson().map((t) => t.id)), new Set(Object.keys(legacySteps)));
});

test('Eine fertige deutsche Lektion macht kein neues Thema fertig', () => {
  const topics = migrate([step('2.1')]);
  assert.equal(germanSteps(topics), 7);
  for (const tile of replacementTiles('2.1')) assert.notEqual(status(topics, tile.id, 'de')?.isCompleted, true, tile.id);
  assert.ok(topics['ana-folgen'].knownChapters.length > 0);
});

test('Angefangene Lektion überträgt nur erreichte Schritte', () => {
  const expected = mapping.steps.filter((s) => s.from === '2.1' && legacySteps['2.1'].indexOf(s.step) < 40).length;
  assert.ok(expected > 0);
  assert.equal(germanSteps(migrate([step('2.1', 39)])), expected);
});

test('Neu geschriebene Lektion beginnt bei null, bekannter Stoff bleibt als Hinweis', () => {
  const topics = migrate([step('1.4')]);
  assert.equal(status(topics, '1.4', 'de'), undefined);
  assert.ok(topics['1.4'].knownChapters.length > 0);
});

test('Englisch 0.x und 4.x: gleicher Inhalt, die Position bleibt', () => {
  const topics = migrate([step('4.1', 23, 'en')]);
  assert.equal(status(topics, '4.1', 'en')?.completedCount, 24);
  assert.equal(status(topics, '4.1', 'en')?.isCompleted, false);
  assert.equal(resumeStepOf(topics['4.1'], lessonStepIds('4.1', 'en')), 23);
  assert.equal(status(migrate([step('0.3', undefined, 'en')]), '0.3', 'en')?.isCompleted, true);
});

test('Alte englische Lektionen 1.x bis 3.x übertragen nichts', () => {
  for (const [topicId, total] of Object.entries(mapping.englishTotals)) {
    if (total < 2) continue;
    const { topics, report } = migrateProgress({ steps: [step(topicId, total - 1, 'en')], watchedVideos: [], usedBefore12: false }, mapping);
    assert.deepEqual(topics, {}, topicId);
    assert.equal(report[0].sequence, 'english21');
  }
});

test('Aufgeteilte Lektion: deutscher Stand gilt auch in der englischen Fassung, die sie noch zeigt', () => {
  const topics = migrate([step('1.1')]);
  assert.equal(replacementTiles('1.1').length, 4);
  for (const tile of replacementTiles('1.1')) assert.equal(status(topics, tile.id, 'en')?.isCompleted, true, tile.id);
});

test('Beide Sprachen: beim Weiterlernen auf Englisch zählt die englische Position', () => {
  const topics = migrate([step('4.1', 30, 'en'), step('4.1', 10, 'de')]);
  assert.equal(resumeStepOf(topics['4.1'], lessonStepIds('4.1', 'en')), 30);
  assert.equal(status(topics, '4.1', 'en')?.completedCount, 31);
});

test('Stand vielleicht aus Android 1.0: keine Schritte, nur der Hinweis', () => {
  const unsure = migrate([step('2.1', 20)], [], true);
  assert.equal(germanSteps(unsure), 0);
  assert.ok(Object.values(unsure).every((p) => p.completedSteps.length === 0));
  assert.ok(unsure['ana-folgen'].knownChapters.length > 0);
  // Hinter dem Ende der kürzeren Lektion aus 1.0 (29 Schritte) ist die Herkunft wieder eindeutig,
  assert.ok(germanSteps(migrate([step('2.1', 29)], [], true)) > 0);
  // ebenso bei Lektionen, die seit 1.0 unverändert waren.
  assert.deepEqual(migrate([step('4.1', 5)], [], true), migrate([step('4.1', 5)]));
});

test('Unbekannte Themen und Schrittzahlen übertragen nichts', () => {
  const { topics, report } = migrateProgress({ steps: [step('2.1', 99), step('9.9', 3), step('toString', 3)], watchedVideos: [], usedBefore12: false }, mapping);
  assert.deepEqual(topics, {});
  assert.deepEqual(report.map((r) => r.sequence), ['unknown', 'unknown', 'unknown']);
});

test('Gleiche Schritt-IDs in 3.1 und 3.3 bleiben in ihrem Thema', () => {
  const allowed = new Set([...replacementTiles('3.1').map((t) => t.id), ...mapping.steps.filter((s) => s.from === '3.1').map((s) => s.to)]);
  for (const id of Object.keys(migrate([step('3.1')]))) assert.ok(allowed.has(id), id);
});

test('Ein ganz gesehenes Video ist ein Beleg', () => {
  const s = mapping.steps.find((x) => x.video)!;
  const topics = migrate([], [s.video!, 'https://example.com/anderes.mp4']);
  assert.deepEqual(Object.keys(topics), [s.to]);
  assert.deepEqual(topics[s.to].completedSteps, [s.newStep]);
});

test('Nie mehr als belegt (zufällige Stände)', () => {
  for (let round = 0; round < 60; round++) {
    const steps = Object.keys(legacySteps)
      .filter(() => Math.random() < 0.5)
      .map((id) => step(id, 1 + Math.floor(Math.random() * lastStep(id))));
    const topics = migrate(steps);
    const evidence = new Set(steps.flatMap((s) => legacySteps[s.topicId].slice(0, s.step + 1).map((id) => s.topicId + id)));
    for (const [topicId, progress] of Object.entries(topics)) {
      const oldId = catalogTile(topicId)?.replaces ?? topicId;
      assert.equal(progress.isFinished, false);
      for (const id of progress.completedSteps) {
        const moved = mapping.steps.some((s) => s.to === topicId && s.newStep === id && evidence.has(s.from + s.step));
        assert.ok(moved || evidence.has(oldId + id), `${topicId} ${id}`);
      }
      assert.notEqual(status(topics, topicId, 'de')?.isCompleted, true, topicId);
    }
  }
});

// --- Ablauf und Speicher -----------------------------------------------------

test('Neue Nutzer: nichts zu übernehmen, keine Sicherung', () => {
  const kv = new MemoryStore({ 'settings.language': 'de' });
  runProgressMigration(kv, 'de');
  assert.equal(migrationRecord(kv)?.outcome, 'notNeeded');
  assert.equal(kv.getItemSync(MIGRATION_KEYS.backup), null);
  assert.deepEqual(legacyArchiveEntries(readLegacyProgress(kv)), {});
});

test('Originale bleiben, ein zweiter Lauf ändert nichts', () => {
  const original = { 'lesson.step.de.2.1': '48', 'lesson.step.en.4.1': '5', [MIGRATION_KEYS.legacyPlan]: oldPlan({ '2.1': true }) };
  const kv = new MemoryStore(original);
  runProgressMigration(kv, 'de');
  const first = progressIn(kv);
  assert.ok(Object.keys(first).length > 0);
  runProgressMigration(kv, 'de');
  kv.data.delete(MIGRATION_KEYS.log); // Abbruch vor dem Protokoll
  runProgressMigration(kv, 'de');
  assert.deepEqual(progressIn(kv), first);
  const backup = JSON.parse(kv.getItemSync(MIGRATION_KEYS.backup)!);
  for (const [key, value] of Object.entries(original)) {
    assert.equal(kv.getItemSync(key), value);
    assert.equal(backup[key], value);
  }
});

test('Abbruch nach jedem Schreibzugriff: Der nächste Start holt alles nach', () => {
  const entries = { 'lesson.step.de.2.1': '40', 'lesson.step.en.4.1': '5', [MIGRATION_KEYS.legacyPlan]: oldPlan({ '1.4': true, '2.1': true }) };
  const complete = new MemoryStore(entries);
  runProgressMigration(complete, 'de');
  for (let writes = 0; writes < 5; writes++) {
    const kv = new MemoryStore(entries);
    kv.writesLeft = writes;
    assert.throws(() => runProgressMigration(kv, 'de'));
    assert.equal(migrationRecord(kv), undefined);
    kv.writesLeft = Infinity;
    // Bis zum nächsten Start in 2.0 gelernt und ein Video gesehen
    kv.data.set(MIGRATION_KEYS.watchedVideos, '["https://example.com/neu.mp4"]');
    runProgressMigration(kv, 'de');
    assert.equal(migrationRecord(kv)?.outcome, 'migrated');
    assert.deepEqual(progressIn(kv), progressIn(complete));
    assert.deepEqual(planIn(kv).selectedTopicIds, planIn(complete).selectedTopicIds);
  }
});

test('Defekte Einträge reißen die übrigen nicht mit', () => {
  const kv = new MemoryStore({ 'lesson.step.de.2.1': 'x', 'lesson.step.fr.1.1': '3', 'lesson.step.en.4.1': '5', [MIGRATION_KEYS.legacyPlan]: '{kaputt' });
  runProgressMigration(kv, 'de');
  assert.deepEqual(migrationRecord(kv)?.unreadable, ['lesson.step.de.2.1', 'lesson.step.fr.1.1', MIGRATION_KEYS.legacyPlan]);
  assert.ok(progressIn(kv)['4.1']);
  assert.equal(kv.getItemSync(MIGRATION_KEYS.legacyPlan), '{kaputt');
});

test('Eigenes Lernen in 2.0 bleibt bei einer nachgeholten Übernahme', () => {
  const ids = lessonStepIds('ana-folgen', 'de');
  const own = recordStep(undefined, ids, 1, 5)!;
  const kv = new MemoryStore({ 'lesson.step.de.2.1': '48', [MIGRATION_KEYS.progress]: JSON.stringify({ 'ana-folgen': own }) });
  runProgressMigration(kv, 'de');
  const merged = progressIn(kv)['ana-folgen'];
  assert.ok(ids.slice(0, 2).every((id) => merged.completedSteps.includes(id) && !merged.migratedSteps.includes(id)));
  assert.ok(merged.completedSteps.length > 2);
  assert.equal(resumeStepOf(merged, ids), 1);
});

// --- Lernplan ----------------------------------------------------------------

test('Plan behält die Auswahl, aber nicht die Haken', () => {
  const kv = new MemoryStore({ 'lesson.step.de.2.1': '48', [MIGRATION_KEYS.legacyPlan]: oldPlan({ '1.4': false, '2.1': true }) });
  runProgressMigration(kv, 'de');
  const plan = planIn(kv);
  const successors = replacementTiles('2.1').map((t) => t.id);
  assert.deepEqual(plan.selectedTopicIds, ['1.4', ...successors]);
  assert.ok(plan.items.every((i) => !i.isCompleted));
  assert.equal(plan.items.filter((i) => i.completedBefore).length, successors.length);
});

test('Englischer Plan behält belegte Haken', () => {
  const kv = new MemoryStore({ 'lesson.step.en.4.1': String(lastStep('4.1')), [MIGRATION_KEYS.legacyPlan]: oldPlan({ '4.1': true, '4.2': true }) });
  runProgressMigration(kv, 'en');
  assert.deepEqual(planIn(kv).items.map((i) => [i.topicId, i.isCompleted, i.completedBefore]), [
    ['4.1', true, true],
    ['4.2', false, true],
  ]);
});

test('Ein gelöschter Plan kommt nicht zurück', () => {
  const kv = new MemoryStore({ [MIGRATION_KEYS.legacyPlan]: oldPlan({ '1.4': false }) });
  runProgressMigration(kv, 'de');
  kv.data.delete(MIGRATION_KEYS.plan);
  runProgressMigration(kv, 'de');
  assert.equal(kv.getItemSync(MIGRATION_KEYS.plan), null);
});

test('Kartenstapel aus dem Plan bleibt bei den alten Themen; eine eigene Auswahl bleibt unberührt', () => {
  const plan = oldPlan({ '1.4': false, '2.1': true });
  const kv = new MemoryStore({ [MIGRATION_KEYS.legacyPlan]: plan });
  runProgressMigration(kv, 'de');
  assert.deepEqual(JSON.parse(kv.getItemSync(MIGRATION_KEYS.flashcardStack)!), ['1.4', '2.1']);
  const own = new MemoryStore({ [MIGRATION_KEYS.legacyPlan]: plan, [MIGRATION_KEYS.flashcardStack]: '[]' });
  runProgressMigration(own, 'de');
  assert.equal(own.getItemSync(MIGRATION_KEYS.flashcardStack), '[]');
});

// --- Archiv ------------------------------------------------------------------

test('Archiv zeigt den alten Stand, auch wo nur noch der Haken im Plan blieb', () => {
  const kv = new MemoryStore({ 'lesson.step.de.2.1': '20', 'lesson.step.en.3.3': '24', [MIGRATION_KEYS.legacyPlan]: oldPlan({ '1.4': true, '2.1': false }) });
  const entries = legacyArchiveEntries(readLegacyProgress(kv));
  assert.deepEqual(entries['de/2.1'], { step: 20, total: 49, furthestStep: 20, isCompleted: false, updatedAt: 0 });
  assert.deepEqual(entries['en/3.3'], { step: 24, total: 25, furthestStep: 24, isCompleted: true, updatedAt: 0 });
  assert.deepEqual(entries['de/1.4'], { step: 0, total: 0, furthestStep: 0, isCompleted: true, updatedAt: 0 });
  assert.equal(archiveResumeStep(entries['de/2.1'], 49), 20);
});

test('Archivposition: unbekannte Länge anteilig, Haken ohne Position unverändert, Weiterlernen', () => {
  const entry = { step: 5, total: 10, furthestStep: 5, isCompleted: false, updatedAt: 0 };
  assert.equal(fitArchiveEntry(entry, 4).step, 2);
  const ticked = { step: 0, total: 0, furthestStep: 0, isCompleted: true, updatedAt: 0 };
  assert.equal(fitArchiveEntry(ticked, 4), ticked);
  assert.deepEqual(recordArchive({ ...entry, furthestStep: 8 }, 10, 6, 7), { step: 6, total: 10, furthestStep: 8, isCompleted: false, updatedAt: 7 });
  assert.equal(recordArchive(undefined, 10, 9, 7)?.isCompleted, true);
});

// --- Lernen in 2.0 -----------------------------------------------------------

test('Lernen, Weiterlernen, Fertig und Abhaken', () => {
  const ids = lessonStepIds('1.4', 'de');
  let progress = recordStep(undefined, ids, 6, 1)!;
  // Ein Sprung nach vorn zählt nur die gezeigten Schritte.
  assert.equal(lessonStatusOf(progress, ids)?.completedCount, 2);
  assert.equal(lessonStatusOf(progress, ids)?.isInProgress, true);
  assert.equal(resumeStepOf(progress, ids), 6);
  // Die englische Lektion hat ihren eigenen Stand.
  assert.equal(lessonStatusOf(progress, lessonStepIds('1.4', 'en')), undefined);
  assert.equal(recordStep(progress, ids, ids.length, 2), progress, 'ungültiger Schritt ändert nichts');

  progress = finishProgress(progress, ids, 3);
  assert.equal(lessonStatusOf(progress, ids)?.isCompleted, true);
  assert.equal(resumeStepOf(progress, ids), null);

  // Wieder öffnen: Gesehenes bleibt, solange noch Schritte fehlen.
  progress = markCompleted(progress, false, ids, 4)!;
  assert.equal(lessonStatusOf(progress, ids)?.completedCount, 2);
  const all = ids.reduce<TopicProgress | undefined>((p, _, i) => recordStep(p, ids, i, 5), undefined)!;
  assert.equal(all.isFinished, true);
  assert.equal(lessonStatusOf(markCompleted(all, false, ids, 6), ids), undefined);
  assert.equal(markCompleted(undefined, false, ids, 6), undefined);
});

test('Gespeicherter Lernstand: ein defekter Eintrag reißt die übrigen nicht mit', () => {
  const good = recordStep(undefined, ['a', 'b', 'c'], 1, 1)!;
  assert.deepEqual(decodeProgress(JSON.stringify({ a: good, b: { completedSteps: 'x' }, c: null })), { a: good });
  assert.deepEqual(decodeProgress('{kaputt'), {});
});
