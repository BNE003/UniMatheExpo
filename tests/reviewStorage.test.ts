/** Übernahme der Bewertungsanfragen aus früheren Versionen, mit einem Speicher im Arbeitsspeicher. */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { beforeEach, test } from 'node:test';

const require = createRequire(__filename);
const data = new Map<string, string>();
const path = require.resolve('expo-sqlite/kv-store');
const Storage = {
  getItemSync: (key: string) => data.get(key) ?? null,
  setItemSync: (key: string, value: string) => void data.set(key, value),
  removeItemSync: (key: string) => data.delete(key),
};
require.cache[path] = { id: path, filename: path, loaded: true, exports: { __esModule: true, default: Storage } } as unknown as NodeJS.Module;

const { countLegacyVideos, loadReviewAttempts, loadReviewState, saveReviewState } = require('../src/storage/review') as typeof import('../src/storage/review');

const NOW = 1_800_000_000_000;
const PAUSE = 10 * 60 * 1000;
beforeEach(() => data.clear());

test('Neuinstallation: leerer Stand ohne Schonzeit', () => {
  const state = loadReviewState(NOW);
  assert.equal(state.isExistingUser, false);
  assert.equal(state.sessionCount, 0);
  assert.equal(state.quietUntil, null);
  assert.deepEqual(loadReviewAttempts(), []);
});

test('Version 1.2: Anfragen bleiben erhalten, gesehene Videos lösen keine neue aus', () => {
  data.set('review.firstSeen', '1');
  data.set('review.attempts', JSON.stringify([NOW - 5000]));
  data.set('review.watchedVideos', '["a","b","c"]');
  const state = loadReviewState(NOW);
  assert.equal(state.isExistingUser, true);
  assert.equal(state.sessionCount, 1);
  assert.equal(state.quietUntil, NOW + PAUSE);
  assert.deepEqual(state.attempts, [NOW - 5000]);
  assert.deepEqual(state.videos, []);
  assert.equal(countLegacyVideos(), 3);
  // Nur einmal übernehmen
  assert.deepEqual(loadReviewState(NOW + 99_999), state);
});

test('Version 1.0: Zeitpunkt der einzigen Anfrage unbekannt, also zählt heute', () => {
  data.set('review.launchCount', '7');
  data.set('review.asked', 'true');
  assert.deepEqual(loadReviewState(NOW).attempts, [NOW]);
  assert.deepEqual(loadReviewAttempts(), [NOW]);
});

test('Neue Anfragen stehen auch dort, wo die Meme-Karte sie liest, und überstehen einen kaputten Stand', () => {
  const state = loadReviewState(NOW);
  state.attempts.push(NOW + 1);
  saveReviewState(state);
  assert.deepEqual(loadReviewAttempts(), [NOW + 1]);
  data.set('review.state.v1', 'kaputt');
  assert.deepEqual(loadReviewState(NOW + 2).attempts, [NOW + 1]);
});
