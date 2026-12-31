import assert from 'node:assert/strict';
import { test } from 'node:test';

import { catalogCourses } from '../src/domain/catalog';
import { courseSections, matchingSections, nextCourseTile, searchCourse } from '../src/domain/courseOutline';
import { normalizeSearchText, searchEntry, searchTopics } from '../src/domain/topicSearch';

const ids = (sections: ReturnType<typeof courseSections>) => sections.flatMap((s) => s.tiles.map((t) => t.id));
const hits = (query: string) => ids(matchingSections('2', query, 'de'));

// LessonProgressMigrationTests.swift: testCourseOutline
test('Kurssuche wie in iOS', () => {
  assert.ok(hits('Taylor').includes('ana-taylorpolynome'));
  assert.ok(hits('Lagrange').includes('ana-nebenbedingungen'));
  assert.deepEqual(hits('xyz'), []);
  assert.deepEqual(hits('Wie berechne ich eine Hessematrix?'), ['ana-extremwerte']);
  assert.ok(hits('Stetikeit').includes('ana-stetigkeit'));
  assert.equal(nextCourseTile('2', () => undefined, ['1.4', 'ana-gradient'])?.id, 'ana-gradient');
});

test('Normalisierung: Umlaute, ß, weiche Trennzeichen und Satzzeichen', () => {
  assert.equal(normalizeSearchText('Größter Auf\u00ADgaben-Teiler, L’Hôpital!'), ' grosster aufgaben teiler l hopital ');
  assert.equal(normalizeSearchText('Körper'), normalizeSearchText('Koerper'));
  assert.equal(normalizeSearchText('...'), '  ');
});

test('Vier Stufen: genau, Inhalt, ähnlich, teilweise', () => {
  const entries = [
    searchEntry({ id: 'a', title: 'Stetigkeit', keywords: ['Zwischenwertsatz'], group: 'Grenzwerte', content: ['Sprungstelle'] }),
    searchEntry({ id: 'b', title: 'Grenzwerte', keywords: ['Limes'], group: 'Grenzwerte', content: ['Stetigkeit'] }),
  ];
  const found = (query: string, ...stages: Parameters<typeof searchTopics>[2] & object) =>
    searchTopics(query, entries, stages.length ? stages : undefined).map((h) => h.id);
  assert.deepEqual(searchTopics('Stetigkeit', entries), [{ id: 'a', score: 12 }]);
  assert.deepEqual(found('Grenzwerte'), ['b', 'a'], 'Titel vor Gruppe');
  assert.deepEqual(found('Sprungstelle', 'exact'), []);
  assert.deepEqual(found('Sprungstelle'), ['a']);
  assert.deepEqual(found('Setigkeit', 'content'), []);
  assert.deepEqual(found('Setigkeit', 'similar'), ['a', 'b']);
  assert.deepEqual(found('Limes Quatsch', 'similar'), []);
  assert.deepEqual(found('Limes Quatsch'), ['b']);
  assert.deepEqual(found(''), []);
  assert.deepEqual(found('wie ist'), [], 'nur Füllwörter: sie zählen dann selbst');
});

test('Suche in anderen Kursen nur ohne genauen Treffer im eigenen', () => {
  assert.deepEqual(searchCourse('2', 'Taylor', 'de').others, []);
  const gauss = searchCourse('2', 'Gauß', 'de');
  assert.ok(ids(gauss.others).includes('la-gauss'));
  assert.equal(ids(searchCourse('2', ' ', 'de').own).length, courseSections('2').flatMap((s) => s.tiles).length);
  for (const course of catalogCourses()) {
    if (course.searchPrompt) assert.equal(typeof course.searchPrompt.de, 'string');
  }
});

test('Nächste Lektion: begonnen vor Lernplan vor Kursreihenfolge', () => {
  const state = (isInProgress: boolean, isCompleted: boolean, updatedAt = 0) => ({ isInProgress, isCompleted, updatedAt });
  const progress = new Map([
    ['ana-folgen', state(false, true)],
    ['ana-reihen', state(true, false, 5)],
    ['ana-stetigkeit', state(true, false, 9)],
  ]);
  assert.equal(nextCourseTile('2', (id) => progress.get(id), ['ana-gradient'])?.id, 'ana-stetigkeit');
  assert.equal(nextCourseTile('2', (id) => (id === 'ana-folgen' ? state(false, true) : undefined), [])?.id, 'ana-reihen');
});
