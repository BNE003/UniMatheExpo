import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import type { ContentManifest } from '../src/content/types';
import {
  PLAN_TEMPLATES,
  decodePlan,
  expandSelectedTopics,
  generatePlan,
  isTopicCompleted,
  matchingTemplate,
  nextTopicId,
  onboardingSelection,
  rebuildPlan,
  setTopicCompleted,
  templateTopicIds,
  topicProgress,
} from '../src/domain/learningPlan';

const manifest = JSON.parse(readFileSync(join(__dirname, '../assets/content/manifest.json'), 'utf8')) as ContentManifest;
const courses = manifest.courses;
let counter = 0;
const makeId = () => `id${++counter}`;
const [mathe1, mathe2] = PLAN_TEMPLATES;

test('Vorlagen enthalten die Themen ihrer Bereiche (Mathe 1 = Grundlagen + Lineare Algebra)', () => {
  const ids = templateTopicIds(mathe1, courses);
  const expected = courses.filter((c) => c.id === '1' || c.id === '3').flatMap((c) => c.topics.map((t) => t.id));
  assert.deepEqual([...ids].sort(), [...expected].sort());
  assert.ok([...templateTopicIds(mathe2, courses)].every((id) => id.startsWith('2.')));
  assert.equal(matchingTemplate(ids, courses)?.id, 'mathe1');
  assert.equal(matchingTemplate(new Set([...ids].slice(1)), courses), undefined);
  assert.equal(matchingTemplate(new Set(), courses), undefined);
});

test('Auswahl in Lernreihenfolge der Kurse; ein Bereich steht für alle seine Themen', () => {
  const ordered = expandSelectedTopics(courses, new Set(['3.2', '1.2', '0']));
  const bridge = courses.find((c) => c.id === '0')!.topics.map((t) => t.id);
  assert.deepEqual(
    ordered.map((t) => t.id),
    ['1.2', '3.2', ...bridge],
  );
});

test('Plan erstellen, abhaken, Fortschritt und nächstes Thema', () => {
  let plan = generatePlan(null, courses, new Set(['1.1', '1.2', '1.3']), null, undefined, 1000, makeId);
  assert.deepEqual(plan.selectedTopicIds, ['1.1', '1.2', '1.3']);
  assert.deepEqual(
    plan.items.map((i) => [i.type, i.topicId, i.isCompleted]),
    [
      ['steps', '1.1', false],
      ['steps', '1.2', false],
      ['steps', '1.3', false],
    ],
  );
  assert.deepEqual(topicProgress(plan), { completed: 0, total: 3 });
  assert.equal(nextTopicId(plan), '1.1');

  plan = setTopicCompleted(plan, '1.1', true);
  assert.ok(isTopicCompleted(plan, '1.1'));
  assert.equal(nextTopicId(plan), '1.2');
  assert.equal(setTopicCompleted(plan, '1.1', true), plan, 'ohne Änderung derselbe Plan');

  // Bearbeiten: Erledigtes bleibt, Id und Erstellungszeit auch
  const edited = generatePlan(plan, courses, new Set(['1.1', '1.4']), null, undefined, 5000, makeId);
  assert.equal(edited.id, plan.id);
  assert.equal(edited.createdAt, 1000);
  assert.deepEqual(edited.selectedTopicIds, ['1.1', '1.4']);
  assert.equal(edited.items[0].id, plan.items[0].id);
  assert.deepEqual(topicProgress(edited), { completed: 1, total: 2 });

  plan = ['1.2', '1.3'].reduce((p, id) => setTopicCompleted(p, id, true), plan);
  assert.equal(nextTopicId(plan), null);
});

test('Gespeicherte Pläne folgen geänderten Inhalten (rebuildPlanIfNeeded)', () => {
  const plan = generatePlan(null, courses, new Set(['1.1', '9.9']), null, undefined, 0, makeId);
  assert.deepEqual(plan.selectedTopicIds, ['1.1'], 'unbekannte Themen fallen weg');
  assert.equal(rebuildPlan(plan, courses, makeId), plan, 'unverändert → derselbe Plan');

  // Vorlagen-Plan mit veraltetem Themenstand wird an die Vorlage angepasst, Erledigtes bleibt
  const stale = setTopicCompleted({ ...plan, templateId: 'mathe1' }, '1.1', true);
  const rebuilt = rebuildPlan(stale, courses, makeId);
  assert.deepEqual(new Set(rebuilt.selectedTopicIds), templateTopicIds(mathe1, courses));
  assert.ok(isTopicCompleted(rebuilt, '1.1'));

  // Eigener Plan mit entferntem Thema
  const custom = { ...plan, selectedTopicIds: ['1.1', '9.9'], items: [...plan.items, { id: 'x', type: 'steps' as const, topicId: '9.9', isCompleted: true }] };
  assert.deepEqual(rebuildPlan(custom, courses, makeId).selectedTopicIds, ['1.1']);
});

test('Plan aus dem Onboarding-Fach', () => {
  assert.equal(onboardingSelection('mathematik_2', courses)?.templateId, 'mathe2');
  const la = onboardingSelection('lineare_algebra_1', courses);
  assert.equal(la?.templateId, null);
  assert.ok([...la!.selection].every((id) => id.startsWith('3.')));
  assert.equal(onboardingSelection('statistik', courses), null);
});

test('Gespeicherte Daten prüfen', () => {
  assert.equal(decodePlan(null), null);
  assert.equal(decodePlan({ id: 1 }), null);
  const plan = generatePlan(null, courses, new Set(['2.1']), 'mathe2', undefined, 7, makeId);
  assert.deepEqual(decodePlan(JSON.parse(JSON.stringify(plan))), plan);
  assert.equal(decodePlan({ ...plan, templateId: 'unbekannt' })?.templateId, null);
});

test('Jedes Thema hat eine Kapitelanzahl', () => {
  for (const topic of courses.flatMap((c) => c.topics)) {
    assert.ok(topic.stats.lessonChapters.de >= 1, topic.id);
    assert.ok(topic.stats.lessonChapters.en >= 1, topic.id);
  }
});
