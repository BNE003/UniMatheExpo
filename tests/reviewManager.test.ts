/** Entscheidungslogik der Bewertungsanfrage mit eigener Uhr und eigenem Speicher (ReviewManagerTests.swift). */
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

import { MEME_REVIEW_CONFIG } from '../src/config/memeReview';
import { REVIEW_CONFIG as config } from '../src/config/review';
import { LessonReviewTracker } from '../src/domain/lessonReviewTracker';
import { allowsNativeReview, type MemeReviewState } from '../src/domain/memeReview';
import { ReviewManager, type ReviewActivity } from '../src/domain/reviewManager';
import { decodeReviewState, newReviewState, storedDeferral, type ReviewDeferral, type ReviewEvent, type ReviewTrigger } from '../src/domain/reviewState';

const HOUR = 3600;
const DAY = 24 * HOUR;

let now: number;
let stored: string | null;
let manager: ReviewManager;
let timer: (() => void) | null;
let requests: number;
let blocked: ReviewDeferral | null;
let events: { event: string; parameters: Record<string, string | number> }[];

const lastReason = () => events.findLast((e) => e.event === 'review_request_deferred')?.parameters.deferral_reason;
const count = (event: string) => events.filter((e) => e.event === event).length;
const wait = (seconds: number) => {
  now += seconds * 1000;
};

/** Neuer App-Start mit demselben Speicher. */
function launch() {
  timer = null;
  manager = new ReviewManager({
    config,
    now: () => now,
    load: (t) => decodeReviewState(stored, t) ?? newReviewState(t),
    save: (state) => {
      stored = JSON.stringify(state);
    },
    schedule: (run) => {
      timer = run;
      return () => {
        timer = null;
      };
    },
    track: (event, parameters) => events.push({ event, parameters }),
  });
  manager.presenter = { deferral: () => blocked, requestReview: () => requests++ };
  manager.appBecameActive();
}
function relaunch(pause = HOUR) {
  manager.appResigned();
  wait(pause);
  launch();
}
/** Die ruhige Pause nach dem Lernabschnitt ist vorbei. */
function settle() {
  const run = timer;
  timer = null;
  run?.();
}

beforeEach(() => {
  now = new Date(2027, 0, 15, 12).getTime();
  stored = null;
  requests = 0;
  blocked = null;
  events = [];
  launch();
});

/** Ein Lernabschnitt, in dem der Nutzer alle zehn Sekunden den Bildschirm berührt. */
function open(activity: ReviewActivity, seconds: number, done: ReviewEvent[] = []) {
  const token = {};
  manager.begin(activity, token);
  for (let i = 0; i < seconds / 10; i++) {
    wait(10);
    manager.userTouched();
  }
  done.forEach((e) => manager.record(e));
  return token;
}
function study(done: ReviewEvent[] = [], seconds = 200, activity: ReviewActivity = 'lesson') {
  manager.end(open(activity, seconds, done));
  settle();
}
const interactions = (prefix: string): ReviewEvent[] => ['1', '2'].map((n) => ({ kind: 'interaction', id: prefix + n }));
function firstRequest() {
  relaunch();
  study(interactions('a'));
  assert.equal(requests, 1);
}
function learningDays(n: number) {
  for (let i = 0; i < n; i++) {
    relaunch(DAY);
    study();
  }
}

test('Fragt, sobald alles erfüllt ist, und verbraucht die Vormerkung', () => {
  firstRequest();
  assert.deepEqual(manager.state.attempts, [now]);
  assert.equal(manager.state.pending, null);
  assert.equal(count('review_request_attempted'), 1);
});

test('Erste Sitzung: Vormerkung wartet auf das Ende des nächsten Lernabschnitts, nie beim Start', () => {
  study(interactions('a'));
  assert.equal(lastReason(), 'tooFewSessions');
  assert.equal(manager.state.pending, 'interactions');
  relaunch();
  settle();
  assert.equal(requests, 0);
  study([], 20);
  assert.equal(requests, 1);
});

test('Ohne genug Lernzeit wird nicht gefragt', () => {
  relaunch();
  study(interactions('a'), config.minimumActiveTime - 60);
  assert.equal(lastReason(), 'tooLittleLearningTime');
  study([], 70);
  assert.equal(requests, 1);
});

test('Kurz im Hintergrund ist dieselbe Sitzung', () => {
  relaunch(60);
  assert.equal(manager.state.sessionCount, 1);
  relaunch();
  assert.equal(manager.state.sessionCount, 2);
});

test('Lernzeit: Pausen ohne Berührung zählen höchstens zwei Minuten, außerhalb von Lernabschnitten gar nicht', () => {
  wait(500);
  manager.userTouched();
  assert.equal(manager.activeTime(), 0);
  const token = {};
  manager.begin('lesson', token);
  wait(1000);
  assert.equal(manager.activeTime(), config.idleTimeout);
  manager.end(token);
  assert.equal(manager.activeTime(), config.idleTimeout);
});

// ---------------------------------------------------------------------------
// Lektionen

const lesson = (steps = 10) =>
  new LessonReviewTracker(manager, {
    id: 'l',
    steps: Array.from({ length: steps }, (_, i) => `s${i}`),
    chapters: [
      { startIndex: 0, count: 5 },
      { startIndex: 5, count: steps - 5 },
    ],
    planned: false,
  });

test('Derselbe Regler zählt nur einmal, zwei verschiedene Bausteine merken eine Anfrage vor', () => {
  manager.begin('lesson', {});
  const tracker = lesson();
  for (let round = 0; round < 2; round++) {
    tracker.show(0);
    for (let i = 0; i < 5; i++) {
      tracker.used('visual');
      wait(2);
    }
    tracker.leaveStep();
  }
  assert.deepEqual(manager.state.interactions, ['l/s0/visual']);
  assert.equal(manager.state.pending, null);
  tracker.show(1);
  tracker.evaluated('check');
  tracker.leaveStep();
  assert.equal(manager.state.pending, 'interactions');
});

test('Einzelne Tipps und sofortiges Weiterblättern zählen nicht, mehrere Tipps mit Betrachten schon', () => {
  manager.begin('lesson', {});
  const tracker = lesson();
  tracker.show(0);
  wait(5);
  tracker.tapped('visual');
  tracker.show(1);
  tracker.used('visual');
  wait(1);
  tracker.leaveStep();
  assert.deepEqual(manager.state.interactions, []);
  tracker.show(2);
  for (let i = 0; i < config.visualTaps; i++) tracker.tapped('visual');
  wait(4);
  tracker.leaveStep();
  assert.deepEqual(manager.state.interactions, ['l/s2/visual']);
});

test('Kapitel und Lektion zählen nur, wenn wirklich gelesen wurde', () => {
  manager.begin('lesson', {});
  const read = (seconds: number, from = 0) => {
    const tracker = lesson();
    for (let i = from; i < 10; i++) {
      tracker.show(i);
      wait(seconds);
    }
    tracker.leaveStep();
  };
  read(1); // durchgeblättert
  read(10, 9); // ans Ende gesprungen
  assert.deepEqual([manager.state.chapters, manager.state.lessons], [[], []]);
  read(10);
  assert.equal(manager.state.chapters.length, 2);
  assert.deepEqual(manager.state.lessons, ['l']);
});

test('Lektion ohne Inhalt: nichts passiert', () => {
  const tracker = new LessonReviewTracker(manager, { id: 'x', steps: [], chapters: [], planned: false });
  tracker.show(0);
  tracker.leaveStep();
  assert.equal(manager.state.pending, null);
});

// ---------------------------------------------------------------------------
// Auslöser

const many = (kind: ReviewEvent['kind'], n: number): ReviewEvent[] => Array.from({ length: n }, (_, i) => ({ kind, id: String(i) }));
const triggers: [ReviewTrigger, ReviewEvent[]][] = [
  ['exercises', many('exercise', config.exercises)],
  ['lesson', many('lesson', 1)],
  ['learningPlan', [{ kind: 'lesson', id: '1', planned: true }]],
  ['exam', many('exam', 1)],
  ['chapters', many('chapter', config.chapters)],
  ['videos', many('video', config.videos)],
  ['flashcards', many('flashcard', config.flashcards)],
];
for (const [trigger, list] of triggers)
  test(`Auslöser ${trigger}: fragt genau beim letzten Ereignis`, () => {
    relaunch();
    study(list.slice(0, -1));
    assert.equal(requests, 0);
    study(list.slice(-1));
    assert.equal(requests, 1);
    assert.equal(events.findLast((e) => e.event === 'review_request_attempted')?.parameters.trigger_type, trigger);
  });

test('Regelmäßige Nutzung: Lerntage allein genügen nicht, eine Aktivität dazu schon', () => {
  learningDays(config.regularUseDays);
  assert.equal(manager.state.pending, null);
  study([{ kind: 'chapter', id: 'a' }]);
  assert.equal(requests, 1);
});

test('Mehrere Auslöser auf einmal: nur eine Anfrage je Sitzung', () => {
  relaunch();
  study([...interactions('a'), ...many('exercise', 2), ...many('exam', 1)]);
  study(interactions('b'));
  assert.equal(requests, 1);
  assert.equal(lastReason(), 'alreadyAskedThisSession');
});

// ---------------------------------------------------------------------------
// Verschieben

function pendingBreak() {
  relaunch();
  manager.end(open('lesson', 200, interactions('a')));
  assert.ok(timer);
}
const interruptions: [string, () => void, ReviewDeferral][] = [
  ['nächster Lernabschnitt', () => manager.begin('exercise', {}), 'activityOpen'],
  ['Berührung', () => manager.userTouched(), 'userContinued'],
  ['Hintergrund', () => manager.appResigned(), 'inBackground'],
  ['Neuigkeiten', () => manager.pause(config.updatePause), 'recentUpdate'],
];
for (const [name, interrupt, reason] of interruptions)
  test(`Verschoben durch: ${name}`, () => {
    pendingBreak();
    interrupt();
    settle();
    assert.equal(requests, 0);
    assert.equal(lastReason(), reason);
    assert.equal(manager.state.pending, 'interactions');
  });

test('Was der Bildschirm blockiert, kostet keinen Versuch', () => {
  pendingBreak();
  blocked = 'keyboardVisible';
  settle();
  assert.equal(requests, 0);
  assert.deepEqual(manager.state.attempts, []);
  blocked = null;
  study([], 20);
  assert.equal(requests, 1);
});

test('Abgelaufene Klausur ist kein Moment zum Fragen, die Vormerkung bleibt', () => {
  relaunch();
  manager.end(open('exam', 400, many('exam', 1)), false);
  settle();
  assert.equal(requests, 0);
  assert.equal(manager.state.pending, 'exam');
});

test('Video in einer Lektion: ab 80 % eine natürliche Pause, in einer Aufgabe nicht', () => {
  relaunch();
  const watch = (id: string, seconds: number) => {
    const token = {};
    manager.begin('video', token);
    wait(seconds);
    manager.endVideo(token, id, seconds, 100);
    settle();
  };
  const token = open('lesson', 20);
  watch('a', 79);
  assert.deepEqual(manager.state.videos, []);
  watch('a', 80);
  watch('b', 100);
  assert.equal(requests, 1);
  manager.end(token);

  relaunch(31 * DAY);
  study();
  relaunch(DAY);
  study();
  open('exercise', 20);
  watch('c', 100);
  watch('d', 100);
  assert.equal(requests, 1);
  assert.equal(lastReason(), 'activityOpen');
});

// ---------------------------------------------------------------------------
// Häufigkeit

test('Zweite Anfrage nach 30 Tagen und zwei weiteren Lerntagen', () => {
  firstRequest();
  relaunch(29 * DAY);
  study(interactions('b'));
  assert.equal(lastReason(), 'tooSoon');
  relaunch(DAY);
  study();
  assert.equal(requests, 2);

  // Lange weg: Der Abstand stimmt, aber erst der zweite Lerntag genügt.
  stored = null;
  requests = 0;
  launch();
  firstRequest();
  relaunch(60 * DAY);
  study(interactions('c'));
  assert.equal(lastReason(), 'tooFewLearningDays');
  relaunch(DAY);
  study();
  assert.equal(requests, 2);
});

test('Wer täglich lernt, wird nie öfter als vorgesehen gefragt', () => {
  const asked: number[] = [];
  for (let day = 0; day < 730; day++) {
    relaunch(DAY);
    const before = requests;
    study([...interactions(`${day}`), { kind: 'lesson', id: `${day}` }]);
    if (requests > before) asked.push(day);
  }
  asked.slice(1).forEach((day, i) => assert.ok(day - asked[i] >= (i === 0 ? 30 : 45), `${asked}`));
  for (const day of asked) assert.ok(asked.filter((d) => d >= day && d < day + 365).length <= config.requestsPerYear, `${asked}`);
  assert.equal(asked.filter((d) => d < 365).length, config.requestsPerYear);
});

test('Abstand gilt auch über das Jahresfenster hinweg', () => {
  const state = newReviewState(now);
  state.sessionCount = 9;
  state.activeSeconds = 999;
  state.attempts = [400, 380, 20].map((d) => now - d * DAY * 1000);
  assert.equal(storedDeferral(state, now, config), 'tooSoon');
});

// ---------------------------------------------------------------------------
// Zusammenspiel mit der Meme-Karte

test('Die Meme-Karte kommt zuerst; danach eine Woche Ruhe, dann fragt der nächste Lernabschnitt', () => {
  const meme: MemeReviewState = { activeSeconds: 999, completedActivities: 1, shown: false, shownAt: null, clicked: false, storeOpened: false, closedAt: null };
  manager.presenter = {
    deferral: () => (allowsNativeReview(MEME_REVIEW_CONFIG, meme, true, now) ? null : 'memeReview'),
    requestReview: () => requests++,
  };
  const presenter = manager.presenter;
  const again = (pause: number) => {
    relaunch(pause);
    manager.presenter = presenter;
    study();
  };
  study(interactions('a'));
  again(DAY);
  assert.equal(lastReason(), 'memeReview');
  Object.assign(meme, { shown: true, shownAt: now, closedAt: now });
  again(6 * DAY);
  assert.equal(requests, 0);
  assert.deepEqual(manager.state.attempts, []);
  again(DAY);
  assert.equal(requests, 1);
  // Wer über die Karte in den Store gegangen ist, wird nie mehr gefragt.
  meme.storeOpened = true;
  for (let i = 0; i < 5; i++) {
    again(60 * DAY);
    study(interactions(`s${i}`));
  }
  assert.equal(requests, 1);
});

// ---------------------------------------------------------------------------
// Speicher

test('Gespeicherter Stand: fehlende und kaputte Felder erhalten Anfangswerte', () => {
  assert.equal(decodeReviewState(null, now), null);
  assert.equal(decodeReviewState('kaputt', now), null);
  assert.equal(decodeReviewState('[]', now), null);
  assert.deepEqual(decodeReviewState('{"sessionCount":4,"attempts":[1,"x",null],"pending":"unbekannt","readSteps":{"l":["a",1]}}', now), {
    ...newReviewState(now),
    sessionCount: 4,
    attempts: [1],
    readSteps: { l: ['a'] },
  });
  study(interactions('a'));
  assert.deepEqual(decodeReviewState(stored, now), manager.state);
});
