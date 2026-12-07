import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  DAY,
  examEarnsReview,
  minimumGap,
  reviewSessionEarnsReview,
  roundEarnsReview,
  shouldAskForReview,
  videoCountsAsWatched,
  videoMoment,
  type ReviewState,
} from '../src/domain/reviewPrompt';

const NOW = Date.UTC(2026, 11, 7, 12);
const state = (patch: Partial<ReviewState> = {}): ReviewState => ({ firstSeen: NOW, attempts: [], watchedVideos: 0, ...patch });

test('Eingewöhnung: Lernmomente erst nach 2 Tagen, Videos sofort', () => {
  assert.equal(shouldAskForReview('lessonCompleted', state(), NOW), false);
  assert.equal(shouldAskForReview('lessonCompleted', state({ firstSeen: NOW - 2 * DAY + 1 }), NOW), false);
  assert.equal(shouldAskForReview('lessonCompleted', state({ firstSeen: NOW - 2 * DAY }), NOW), true);
  assert.equal(shouldAskForReview('secondVideo', state(), NOW), true);
  assert.equal(shouldAskForReview('videoMilestone', state(), NOW), true);
  // Ohne erfassten ersten Start nie vor der Eingewöhnung fragen.
  assert.equal(shouldAskForReview('examFinished', state({ firstSeen: null }), NOW), false);
});

test('Zwei gesehene Videos ersetzen die Eingewöhnung', () => {
  assert.equal(shouldAskForReview('flashcardsCompleted', state({ watchedVideos: 2 }), NOW), true);
  assert.equal(shouldAskForReview('flashcardsCompleted', state({ watchedVideos: 1 }), NOW), false);
});

test('Wachsender Abstand: 0, 7, 30, 90 Tage; Anfragen älter als ein Jahr zählen nicht', () => {
  assert.equal(minimumGap([], NOW), 0);
  assert.equal(minimumGap([NOW - DAY], NOW), 7 * DAY);
  assert.equal(minimumGap([NOW - 40 * DAY, NOW - DAY], NOW), 30 * DAY);
  assert.equal(minimumGap([NOW - 100 * DAY, NOW - 40 * DAY, NOW - DAY], NOW), 90 * DAY);
  assert.equal(minimumGap([NOW - 400 * DAY], NOW), 0);

  const warm = { firstSeen: NOW - 10 * DAY };
  assert.equal(shouldAskForReview('lessonCompleted', state({ ...warm, attempts: [NOW - 6 * DAY] }), NOW), false);
  assert.equal(shouldAskForReview('lessonCompleted', state({ ...warm, attempts: [NOW - 7 * DAY] }), NOW), true);
  assert.equal(shouldAskForReview('secondVideo', state({ attempts: [NOW - 20 * DAY, NOW - 29 * DAY] }), NOW), false);
  assert.equal(shouldAskForReview('secondVideo', state({ attempts: [NOW - 60 * DAY, NOW - 30 * DAY] }), NOW), true);
});

test('Video-Momente: 2. Video, dann 5., 10., 20.', () => {
  assert.deepEqual([1, 2, 3, 5, 10, 20, 21].map(videoMoment), [null, 'secondVideo', null, 'videoMilestone', 'videoMilestone', 'videoMilestone', null]);
  assert.equal(videoCountsAsWatched(90, 100), true);
  assert.equal(videoCountsAsWatched(89, 100), false);
  assert.equal(videoCountsAsWatched(10, 0), false);
  assert.equal(videoCountsAsWatched(10, Number.NaN), false);
});

test('Erfolgserlebnisse: Runde ab 5 Karten mit 60 % gewusst, Wiederholung ab 5 Karten, Klausur zur Hälfte gelöst', () => {
  assert.equal(roundEarnsReview(5, 3), true);
  assert.equal(roundEarnsReview(5, 2), false);
  assert.equal(roundEarnsReview(4, 4), false);
  assert.equal(reviewSessionEarnsReview(5), true);
  assert.equal(reviewSessionEarnsReview(4), false);
  assert.equal(examEarnsReview(5, 3), true);
  assert.equal(examEarnsReview(5, 2), false);
  assert.equal(examEarnsReview(2, 1), false);
  assert.equal(examEarnsReview(2, 2), true);
  assert.equal(examEarnsReview(0, 0), false);
});
