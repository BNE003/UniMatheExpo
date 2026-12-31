import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import type { ContentManifest } from '../src/content/types';
import { hasLesson, isBridgeCourse, lessonOrder, replacementTiles, visibleTiles } from '../src/domain/catalog';
import { curriculumTopics, isCovered, missingTopics, planTiles, refresherTiles } from '../src/domain/curriculum';
import {
  AREA_TILES,
  PLAN_TEMPLATES,
  decodePlan,
  expandSelectedTopics,
  generatePlan,
  isRefresherTopic,
  isTopicCompleted,
  matchingTemplate,
  nextTopicId,
  onboardingSelection,
  rebuildPlan,
  replaceRetiredTiles,
  setTopicCompleted,
  templateTopicIds,
  topicProgress,
  wasCompletedBefore,
  type LearningPlanModule,
  type PlanContext,
} from '../src/domain/learningPlan';
import { confirmedExam, decodeModuleSelection, examDaysLeft, examTime, moduleTiles, suggestedExam, type ModuleExam } from '../src/domain/moduleSelection';

const manifest = JSON.parse(readFileSync(join(__dirname, '../assets/content/manifest.json'), 'utf8')) as ContentManifest;
const courses = manifest.courses;
let counter = 0;
const context: PlanContext = { courses, now: 1000, makeId: () => `id${++counter}` };
const plan = (ids: string[], module: LearningPlanModule | null = null) => generatePlan(null, { selection: new Set(ids), module }, context);
const [mathe1, mathe2] = PLAN_TEMPLATES;

test('Vorlagen bestehen aus festen Kachel-Listen, neue Kacheln kommen nicht ungefragt dazu', () => {
  const ids = templateTopicIds(mathe1, courses);
  assert.deepEqual([...ids], [...AREA_TILES['1'], ...AREA_TILES['3']], 'jede Kachel der Liste ist geladen');
  assert.deepEqual([...templateTopicIds(mathe2, courses)], [...AREA_TILES['2']]);
  assert.equal(matchingTemplate(ids, courses)?.id, 'mathe1');
  assert.equal(matchingTemplate(new Set([...ids].slice(1)), courses), undefined);
  assert.equal(matchingTemplate(new Set(), courses), undefined);

  const analysis = courses.find((c) => c.id === '2')!;
  const extra = { ...analysis.topics[0], id: '4.1' };
  const grown = courses.map((c) => (c === analysis ? { ...c, topics: [...c.topics, extra] } : c));
  assert.deepEqual(templateTopicIds(mathe2, grown), templateTopicIds(mathe2, courses));
});

test('Alle fest eingetragenen Kacheln haben eine Lektion', () => {
  for (const id of Object.values(AREA_TILES).flat()) assert.ok(hasLesson(id), id);
});

test('Auswahl in Lernreihenfolge der Kurse; ein Bereich steht für alle seine Themen', () => {
  const ordered = expandSelectedTopics(courses, new Set(['la-gauss', 'grund-aussagen', '0'])).map((t) => t.id);
  assert.deepEqual(ordered, ['grund-aussagen', 'la-gauss', ...AREA_TILES['0']]);
  // Modulpläne beginnen mit dem Brückenkurs.
  assert.equal(expandSelectedTopics(courses, new Set(['la-gauss', '0.3']), true)[0].id, '0.3');
});

test('Plan erstellen, abhaken, Fortschritt und nächstes Thema', () => {
  let current = plan(['1.4', '1.5', 'la-gauss']);
  assert.deepEqual(
    current.items.map((i) => [i.type, i.topicId, i.isCompleted]),
    [
      ['steps', '1.4', false],
      ['steps', '1.5', false],
      ['steps', 'la-gauss', false],
    ],
  );
  assert.deepEqual(topicProgress(current), { completed: 0, total: 3 });
  assert.equal(nextTopicId(current), '1.4');

  current = setTopicCompleted(current, '1.4', true);
  assert.ok(isTopicCompleted(current, '1.4'));
  assert.equal(nextTopicId(current), '1.5');
  assert.equal(setTopicCompleted(current, '1.4', true), current, 'ohne Änderung derselbe Plan');

  // Bearbeiten: Erledigtes bleibt, Id und Erstellungszeit auch; schon gelernte Lektionen zählen beim Hinzufügen mit.
  const edited = generatePlan(current, { selection: new Set(['1.4', 'la-basis', 'la-inverse']) }, { ...context, now: 5000, isLessonDone: (id) => id === 'la-basis' });
  assert.equal(edited.id, current.id);
  assert.equal(edited.createdAt, 1000);
  assert.equal(edited.items[0].id, current.items[0].id);
  assert.deepEqual(topicProgress(edited), { completed: 2, total: 3 });

  current = ['1.5', 'la-gauss'].reduce((p, id) => setTopicCompleted(p, id, true), current);
  assert.equal(nextTopicId(current), null);
});

test('Gespeicherte Pläne folgen geänderten Inhalten (rebuildPlanIfNeeded)', () => {
  const current = plan(['1.4', '9.9']);
  assert.deepEqual(current.selectedTopicIds, ['1.4'], 'unbekannte Themen fallen weg');
  assert.equal(rebuildPlan(current, context), current, 'unverändert → derselbe Plan');

  // Vorlagen-Plan mit veraltetem Themenstand wird an die Vorlage angepasst, Erledigtes bleibt
  const stale = setTopicCompleted({ ...current, templateId: 'mathe1' }, '1.4', true);
  const rebuilt = rebuildPlan(stale, context);
  assert.deepEqual(new Set(rebuilt.selectedTopicIds), templateTopicIds(mathe1, courses));
  assert.ok(isTopicCompleted(rebuilt, '1.4'));

  // Eigener Plan mit entferntem Thema
  const custom = { ...current, selectedTopicIds: ['1.4', '9.9'], items: [...current.items, { id: 'x', type: 'steps' as const, topicId: '9.9', isCompleted: true }] };
  assert.deepEqual(rebuildPlan(custom, context).selectedTopicIds, ['1.4']);
});

test('Abgelöste Kacheln werden ersetzt, Haken bleiben nur als Hinweis', () => {
  const items = ['1.4', '2.1'].map((id) => ({ id, type: 'steps' as const, topicId: id, isCompleted: id === '2.1' }));
  const next = replaceRetiredTiles({ ...plan(['1.4']), selectedTopicIds: ['1.4', '2.1'], items });
  const successors = ['ana-folgen', 'ana-reihen', 'ana-konvergenzkriterien', 'ana-potenzreihen'];
  assert.deepEqual(next.selectedTopicIds, ['1.4', ...successors]);
  assert.equal(topicProgress(next).completed, 0);
  assert.deepEqual(next.selectedTopicIds.filter((id) => wasCompletedBefore(next, id)), successors);
  assert.equal(wasCompletedBefore(setTopicCompleted(next, 'ana-folgen', true), 'ana-folgen'), false);
  assert.equal(replaceRetiredTiles(next), next);
  // Der Hinweis übersteht das Speichern und Bearbeiten.
  const stored = decodePlan(JSON.parse(JSON.stringify(next)))!;
  assert.ok(wasCompletedBefore(rebuildPlan(stored, context), 'ana-reihen'));

  // Ein alter Vorlagen-Plan (Mathe 2 aus 1.x) ergibt genau die neue Vorlage.
  const old = ['2.1', '2.2', '2.3', '2.4', '2.5'];
  const template = { ...plan([]), templateId: 'mathe2' as const, selectedTopicIds: old, items: old.map((id) => ({ ...items[1], id, topicId: id })) };
  const migrated = rebuildPlan(template, context);
  assert.deepEqual(new Set(migrated.selectedTopicIds), templateTopicIds(mathe2, courses));
  assert.ok(migrated.selectedTopicIds.every((id) => wasCompletedBefore(migrated, id)));
});

const moduleOf = (topicIds: string[], own: string[], refresher: string[] = []): LearningPlanModule => ({
  title: 'Mathematik I',
  university: 'TU',
  lecturer: null,
  topicIds,
  refresherTileIds: refresher,
  assignedTileIds: own,
});

test('Modulplan: neue Lektionen rücken nach, von Hand entfernte nicht', () => {
  const topicIds = ['gaussian_elimination', 'counting_principles'];
  const refresher = refresherTiles(topicIds);
  const first = plan(['la-gauss', ...refresher], moduleOf(topicIds, ['la-gauss'], refresher));
  assert.equal(rebuildPlan(first, context), first);
  assert.ok(refresher.every((id) => isRefresherTopic(first, id)));
  assert.equal(isRefresherTopic(first, 'la-gauss'), false);
  assert.deepEqual(missingTopics(topicIds).map((t) => t.id), ['counting_principles']);

  const empty = plan([], moduleOf(topicIds, []));
  const grown = rebuildPlan(empty, context);
  assert.deepEqual(grown.selectedTopicIds, ['la-gauss']);
  assert.deepEqual(grown.module?.assignedTileIds, ['la-gauss']);

  const removed = generatePlan(grown, { selection: new Set(), module: grown.module }, context);
  assert.deepEqual(rebuildPlan(removed, context).selectedTopicIds, []);
  assert.deepEqual(decodePlan(JSON.parse(JSON.stringify(grown))), grown);
});

test('Modulplan bekommt nur passende Nachfolger abgelöster Kacheln', () => {
  const topicIds = ['gaussian_elimination'];
  const old = { ...plan([], moduleOf(topicIds, ['3.2'])), selectedTopicIds: ['3.2'], items: [{ id: 'a', type: 'steps' as const, topicId: '3.2', isCompleted: false }] };
  assert.ok(replacementTiles('3.2').length > 1);
  const next = replaceRetiredTiles(old);
  assert.deepEqual(next.selectedTopicIds, ['la-gauss']);
  assert.deepEqual(next.module?.assignedTileIds, ['la-gauss']);
});

test('Jedes Modulthema ist zugeordnet oder steht unter „Folgt noch“; ohne Brückenkurs', () => {
  const ids = curriculumTopics().map((t) => t.id);
  const missing = new Set(missingTopics(ids).map((t) => t.id));
  for (const id of ids) assert.notEqual(missing.has(id), isCovered(id), id);
  assert.ok(isBridgeCourse('0.14'));
  assert.ok(visibleTiles().some((t) => isBridgeCourse(t.id)));
  for (const id of ids) {
    const tiles = moduleTiles([id], { fitness: 0.2, daysUntilExam: null });
    assert.ok(!tiles.all.some(isBridgeCourse), id);
    assert.ok(tiles.own.every((x) => !tiles.refresher.includes(x)), id);
    assert.deepEqual(tiles.all, [...tiles.all].sort((a, b) => lessonOrder(a) - lessonOrder(b)));
    assert.deepEqual(tiles.own, planTiles([id]));
  }
});

test('Vorwissen entfällt bei Sicherheit oder wenig Zeit', () => {
  const topicIds = ['gaussian_elimination', 'eigenvalues', 'taylor_series', 'multiple_integrals'];
  const refresher = (fitness: number, daysUntilExam: number | null) => moduleTiles(topicIds, { fitness, daysUntilExam }).refresher.length;
  assert.ok(refresher(0.5, null) > 0);
  assert.ok(refresher(0.5, 14) > 0);
  assert.equal(refresher(0.5, 13), 0);
  assert.equal(refresher(0.6, null), 0);
});

test('Plan aus dem Onboarding-Fach', () => {
  assert.equal(onboardingSelection('mathematik_2', courses)?.templateId, 'mathe2');
  const la = onboardingSelection('lineare_algebra_1', courses);
  assert.equal(la?.templateId, null);
  assert.deepEqual([...la!.selection], [...AREA_TILES['3']]);
  assert.equal(onboardingSelection('statistik', courses), null);
  assert.equal(onboardingSelection('', courses), null);
});

test('Gespeicherte Daten prüfen', () => {
  assert.equal(decodePlan(null), null);
  assert.equal(decodePlan({ id: 1 }), null);
  const current = generatePlan(null, { selection: templateTopicIds(mathe2, courses), templateId: 'mathe2' }, context);
  assert.deepEqual(decodePlan(JSON.parse(JSON.stringify(current))), current);
  assert.equal(decodePlan({ ...current, templateId: 'unbekannt' })?.templateId, null);
  assert.equal(decodePlan({ ...current, module: 'x' })?.module, null);
});

test('Jedes Thema hat eine Kapitelanzahl', () => {
  for (const topic of courses.flatMap((c) => c.topics)) {
    assert.ok(topic.stats.lessonChapters.de >= 1, topic.id);
    assert.ok(topic.stats.lessonChapters.en >= 1, topic.id);
  }
});

// --- Klausurtermine des Moduls (ModuleSelectionTests.swift) --------------------

const exam = (date: string, extra: Partial<ModuleExam> = {}): ModuleExam => ({
  date,
  startsAt: null,
  minutes: null,
  isRetake: false,
  isProvisional: false,
  program: null,
  matchesLecturer: false,
  ...extra,
});

test('Vorgeschlagener Termin: eigene Lehrperson, dann Erstversuch', () => {
  const retake = exam('2027-02-01', { isRetake: true });
  const first = exam('2027-02-10');
  const own = exam('2027-03-01', { matchesLecturer: true });
  assert.equal(suggestedExam([retake, first]), first);
  assert.equal(suggestedExam([retake, first, own]), own);
  assert.equal(suggestedExam([]), null);
});

test('Tage bis zur Klausur zählen Kalendertage in Deutschland', () => {
  const date = exam('2027-04-02', { startsAt: '2027-04-02T08:00:00+02:00', minutes: 90 });
  // Über die Zeitumstellung am 28.03.2027 hinweg.
  assert.equal(examDaysLeft(date, Date.parse('2027-03-26T22:30:00Z')), 7);
  assert.equal(examDaysLeft(date, Date.parse('2027-03-26T23:30:00Z')), 6);
  assert.equal(examTime(date), '08:00');
  assert.equal(examDaysLeft(exam('unbekannt')), null);
});

test('Modulauswahl: nur ein bestätigter, noch bevorstehender Termin zählt', () => {
  const base = { universityId: 'u', universityName: 'Uni', universityShortName: 'U', moduleId: 'm', moduleName: 'M', subjectKey: 'mathematik_1', topicIds: ['eigenvalues'] };
  const selection = decodeModuleSelection({ ...base, exams: [exam('2027-02-01'), exam('2027-03-01')], examConfirmed: true })!;
  const now = Date.parse('2027-02-10T10:00:00Z');
  assert.equal(confirmedExam(selection, now)?.date, '2027-03-01');
  assert.equal(confirmedExam({ ...selection, examConfirmed: false }, now), null);
  assert.equal(decodeModuleSelection({ ...base, topicIds: null }), null);
});
