/** Lernstand, Archiv und Lernplan zusammen, mit einem Speicher im Arbeitsspeicher statt expo-sqlite. */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const require = createRequire(__filename);
const stub = (name: string, exports: object) => {
  const path = require.resolve(name);
  require.cache[path] = { id: path, filename: path, loaded: true, exports: { __esModule: true, ...exports } } as unknown as NodeJS.Module;
};

const items = ['1.4', '2.1'].map((id) => ({ id, type: 'steps', topicId: id, isCompleted: id === '2.1' }));
const data = new Map([
  ['settings.language', 'de'],
  ['lesson.step.de.2.1', '20'],
  ['lesson.step.en.4.1', '10'],
  ['learningPlan.v1', JSON.stringify({ id: 'p', createdAt: 1, selectedTopicIds: ['1.4', '2.1'], includeSteps: true, items, templateId: null })],
]);
const original = new Map(data);
stub('expo-sqlite/kv-store', {
  default: {
    getItemSync: (key: string) => data.get(key) ?? null,
    setItemSync: (key: string, value: string) => void data.set(key, value),
    removeItemSync: (key: string) => data.delete(key),
    getAllKeysSync: () => [...data.keys()],
  },
});
stub('expo-localization', { getLocales: () => [{ languageCode: 'en' }] });

test('Übernahme, Lernen, Abhaken und Archiv greifen ineinander', () => {
  const lessons = require('../src/storage/lessonProgress') as typeof import('../src/storage/lessonProgress');
  const plans = require('../src/storage/learningPlan') as typeof import('../src/storage/learningPlan');
  const domain = require('../src/domain/learningPlan') as typeof import('../src/domain/learningPlan');

  // Übernahme beim ersten Zugriff
  assert.deepEqual(plans.getPlan()?.selectedTopicIds, ['1.4', 'ana-folgen', 'ana-reihen', 'ana-konvergenzkriterien', 'ana-potenzreihen']);
  assert.equal(lessons.lessonStatus('4.1', 'en')?.completedCount, 11);
  assert.equal(lessons.resumeLessonStep('en', '4.1'), 10);
  const known = lessons.knownChapters('ana-folgen', 'de');
  assert.ok(known.length > 0 && known.every((c) => c.title.de && c.firstStep));

  // Karte „Aus UniMathe 1.0“
  const earlier = lessons.earlierLesson('ana-reihen', 'de');
  assert.equal(earlier?.topicId, '2.1');
  assert.equal(earlier?.entry.furthestStep, 20);
  assert.equal(earlier?.entry.isCompleted, true, 'im Plan abgehakt');
  assert.equal(earlier?.isArchived, true);
  assert.equal(lessons.earlierLesson('4.1', 'en'), undefined, 'zeigt noch die alte Lektion');
  assert.equal(lessons.earlierLesson('la-gauss', 'de'), undefined);

  // Lernen: Der letzte Schritt hakt das Thema auch im Plan ab.
  lessons.recordLessonStep('de', '1.4', 5);
  assert.equal(lessons.resumeLessonStep('de', '1.4'), 5);
  assert.ok(plans.nextTopicPartial(plans.getPlan(), 'de', lessons.getLessonProgress()) > 0);
  lessons.finishLesson('de', '1.4');
  assert.ok(domain.isTopicCompleted(plans.getPlan(), '1.4'));
  assert.equal(plans.nextTopicPartial(plans.getPlan(), 'de', lessons.getLessonProgress()) > 0, true, 'ana-folgen ist aus 1.0 begonnen');
  lessons.setLessonCompleted('de', '1.4', false);
  assert.equal(domain.isTopicCompleted(plans.getPlan(), '1.4'), false);
  assert.equal(lessons.lessonStatus('1.4', 'de')?.isCompleted, false);

  // Archiv: eigener Stand ohne Wirkung auf 2.0
  const before = data.get('progress.v2');
  assert.equal(lessons.resumeArchiveStep('de', '2.1'), 20);
  lessons.recordArchiveStep('de', '2.1', 30);
  assert.equal(lessons.resumeArchiveStep('de', '2.1'), 30);
  assert.equal(data.get('progress.v2'), before);

  // Neues Onboarding: Abgeschlossenes bleibt abgehakt.
  lessons.setLessonCompleted('de', 'la-gauss', true);
  plans.createPlanFromOnboarding('mathematik_1');
  assert.equal(plans.getPlan()?.templateId, 'mathe1');
  assert.ok(domain.isTopicCompleted(plans.getPlan(), 'la-gauss'));
  assert.equal(plans.getModuleSelection(), null);

  // Die Daten aus 1.x sind unverändert.
  for (const [key, value] of original) assert.equal(data.get(key), value, key);
});
