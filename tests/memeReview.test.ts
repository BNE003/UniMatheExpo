import assert from 'node:assert/strict';
import { test } from 'node:test';

import { MEME_REVIEW_CONFIG as config } from '../src/config/memeReview';
import {
  allowsNativeReview,
  DAY,
  examCountsAsActivity,
  isMemeReviewEligible,
  isReturnToOverview,
  knownActiveSeconds,
  minimumGap,
  videoCountsAsActivity,
  type MemeReviewContext,
  type MemeReviewState,
} from '../src/domain/memeReview';


const NOW = Date.UTC(2026, 11, 22, 12);
const state = (patch: Partial<MemeReviewState> = {}): MemeReviewState => ({
  activeSeconds: config.minActiveSeconds,
  completedActivities: 1,
  shown: false,
  shownAt: null,
  clicked: false,
  storeOpened: false,
  closedAt: null,
  ...patch,
});
const context = (patch: Partial<MemeReviewContext> = {}): MemeReviewContext => ({
  isAndroid: true,
  onboardingComplete: true,
  nativeAttempts: [],
  now: NOW,
  ...patch,
});
const eligible = (s: Partial<MemeReviewState> = {}, c: Partial<MemeReviewContext> = {}, cfg = config) =>
  isMemeReviewEligible(cfg, state(s), context(c));

test('Karte: alle Voraussetzungen müssen erfüllt sein', () => {
  assert.equal(eligible(), true);
  assert.equal(eligible({ activeSeconds: config.minActiveSeconds - 1 }), false);
  assert.equal(eligible({ completedActivities: 0 }), false);
  assert.equal(eligible({ shown: true }), false);
  assert.equal(eligible({}, { isAndroid: false }), false);
  assert.equal(eligible({}, { onboardingComplete: false }), false);
  assert.equal(eligible({}, {}, { ...config, enabled: false }), false);
});

test('Karte: wartet die Sperrfrist einer nativen Anfrage ab', () => {
  assert.equal(eligible({}, { nativeAttempts: [NOW - 6 * DAY] }), false);
  assert.equal(eligible({}, { nativeAttempts: [NOW - 7 * DAY] }), true);
  assert.equal(eligible({}, { nativeAttempts: [NOW - 60 * DAY, NOW - 20 * DAY] }), false);
});

test('Nativer Dialog: während der Kampagne erst nach der Karte und einer Woche', () => {
  const allowed = (patch: Partial<MemeReviewState>, now = NOW) => allowsNativeReview(config, state(patch), true, now);
  const closed = { shown: true, shownAt: NOW - 1000, closedAt: NOW };
  assert.equal(allowed({}), false);
  assert.equal(allowed(closed, NOW + 7 * DAY - 1), false);
  assert.equal(allowed(closed, NOW + 7 * DAY), true);
  // App während der offenen Karte beendet: Frist ab dem Anzeigen
  assert.equal(allowed({ shown: true, shownAt: NOW }, NOW + 6 * DAY), false);
  assert.equal(allowed({ shown: true, shownAt: NOW }, NOW + 7 * DAY), true);
});

test('Nativer Dialog: nach geöffnetem Store nie mehr, nach gescheitertem Öffnen wie geschlossen', () => {
  const clicked = { shown: true, shownAt: NOW, clicked: true, closedAt: NOW };
  assert.equal(allowsNativeReview(config, state({ ...clicked, storeOpened: true }), true, NOW + 1000 * DAY), false);
  assert.equal(allowsNativeReview(config, state(clicked), true, NOW + 7 * DAY), true);
});

test('Nach dem Ende der Kampagne: normale Logik, Entscheidungen bleiben', () => {
  const off = { ...config, enabled: false };
  assert.equal(allowsNativeReview(off, state(), true, NOW), true);
  assert.equal(allowsNativeReview(off, state({ shown: true, shownAt: NOW, closedAt: NOW }), true, NOW + DAY), false);
  assert.equal(allowsNativeReview(off, state({ shown: true, clicked: true, storeOpened: true }), true, NOW + 99 * DAY), false);
});

test('iOS bleibt unberührt', () => {
  assert.equal(allowsNativeReview(config, state(), false, NOW), true);
});

test('Nur die Rückkehr zur Übersicht zählt, nicht App-Start oder Tabwechsel zwischen Übersichten', () => {
  assert.equal(isReturnToOverview(null, '/'), false);
  assert.equal(isReturnToOverview('/', '/exams'), false);
  assert.equal(isReturnToOverview('/course/1', '/'), true);
  assert.equal(isReturnToOverview('/exam/mathematik_1', '/exams'), true);
  assert.equal(isReturnToOverview('/tools', '/'), true);
  assert.equal(isReturnToOverview('/video', '/lesson/1.1'), false);
  assert.equal(isReturnToOverview('/', '/tools'), false);
});

test('Bestandsnutzer: gesehene Videos zählen als frühere Nutzung', () => {
  assert.equal(knownActiveSeconds(0), 0);
  assert.equal(knownActiveSeconds(5) >= config.minActiveSeconds, true);
});

test('Video: ab der Hälfte, aber nie das Intro der Lektion', () => {
  assert.equal(videoCountsAsActivity(config, 60, 120, false), true);
  assert.equal(videoCountsAsActivity(config, 59, 120, false), false);
  assert.equal(videoCountsAsActivity(config, 120, 120, true), false);
  assert.equal(videoCountsAsActivity(config, 10, 0, false), false);
  assert.equal(videoCountsAsActivity(config, 10, Number.NaN, false), false);
});

test('Klausur: gelöste Aufgabe, zwei vollständig angesehene Lösungen oder abgelaufene Zeit', () => {
  const exam = { solvedCount: 0, solutionsViewed: 0, timeUp: false };
  assert.equal(examCountsAsActivity(config, exam), false);
  assert.equal(examCountsAsActivity(config, { ...exam, solutionsViewed: 1 }), false);
  assert.equal(examCountsAsActivity(config, { ...exam, solutionsViewed: 2 }), true);
  assert.equal(examCountsAsActivity(config, { ...exam, solvedCount: 1 }), true);
  assert.equal(examCountsAsActivity(config, { ...exam, timeUp: true }), true);
});

test('Karte: Pause nach nativen Anfragen 0, 7, 30, 90 Tage; älter als ein Jahr zählt nicht', () => {
  assert.equal(minimumGap([], NOW), 0);
  assert.equal(minimumGap([NOW - DAY], NOW), 7 * DAY);
  assert.equal(minimumGap([NOW - 40 * DAY, NOW - DAY], NOW), 30 * DAY);
  assert.equal(minimumGap([NOW - 100 * DAY, NOW - 40 * DAY, NOW - DAY], NOW), 90 * DAY);
  assert.equal(minimumGap([NOW - 400 * DAY], NOW), 0);
});
