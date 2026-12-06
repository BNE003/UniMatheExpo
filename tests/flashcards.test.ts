import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import type { Flashcard, FlashcardFile } from '../src/content/types';
import {
  type CardRating,
  type CardState,
  cardSeed,
  dayLabel,
  intervalLabel,
  interleave,
  labelUntil,
  newCardState,
  nextDueDate,
  queueCounts,
  schedule,
  studyDayIndex,
  studyDayStart,
  studyQueue,
  unitRandom,
} from '../src/domain/flashcards';

// Lerntage hängen an der Ortszeit; die Vergleichswerte stammen aus der iOS-App mit TZ=Europe/Berlin.
// Node liest TZ bei jeder Datumsberechnung neu, daher genügt es, sie vor den Tests zu setzen.
process.env.TZ = 'Europe/Berlin';

test('Startwerte und Zufall wie FlashcardScheduler.seed / unitRandom (Swift)', () => {
  assert.equal(cardSeed('1.1-01'), 16962033039205379947n);
  assert.equal(cardSeed('2.3-14'), 6810072758682009612n);
  assert.equal(cardSeed('0.15-07'), 2013892474022528505n);
  assert.equal(cardSeed('4.12-03'), 17421047985399272322n);
  assert.equal(unitRandom(cardSeed('1.1-01')), 0.9837252915104422);
  assert.equal(unitRandom(cardSeed('0.15-07')), 0.07533142220754385);
});

test('Lerntag beginnt um 4 Uhr', () => {
  const now = 1_780_000_000_000;
  assert.equal(studyDayIndex(now), 9278);
  assert.equal(studyDayStart(9278), 1_779_933_600_000);
  // 3:59 Uhr gehört noch zum Vortag
  assert.equal(studyDayIndex(studyDayStart(9279) - 60_000), 9278);
  assert.equal(studyDayIndex(studyDayStart(9279)), 9279);
});

/** Bewertungsfolge und Erwartungen: FlashcardScheduler aus Models/Flashcards.swift mit denselben Eingaben ausgeführt. */
const SEQUENCE: CardRating[] = ['good', 'good', 'good', 'good', 'hard', 'again', 'good', 'easy', 'good', 'good', 'again', 'hard', 'good'];
const EXPECTED: Record<string, string> = {
  '1.1-01':
    'learning:0:1780000600:2.50:1:0 review:1:1780020000:2.50:0:0 review:4:1780365600:2.50:0:0 review:12:1781402400:2.50:0:0 review:14:1782612000:2.35:0:0 relearning:1:1782612600:2.15:0:1 review:1:1782698400:2.15:0:1 review:6:1783216800:2.30:0:1 review:11:1784167200:2.30:0:1 review:23:1786154400:2.30:0:1 relearning:1:1786155000:2.10:0:2 relearning:1:1786155900:2.10:0:2 review:1:1786240800:2.10:0:2',
  '2.3-14':
    'learning:0:1780000600:2.50:1:0 review:1:1780020000:2.50:0:0 review:3:1780279200:2.50:0:0 review:6:1780797600:2.50:0:0 review:7:1781402400:2.35:0:0 relearning:1:1781403000:2.15:0:1 review:1:1781488800:2.15:0:1 review:4:1781834400:2.30:0:1 review:9:1782612000:2.30:0:1 review:22:1784512800:2.30:0:1 relearning:1:1784513400:2.10:0:2 relearning:1:1784514300:2.10:0:2 review:1:1784599200:2.10:0:2',
  '0.15-07':
    'learning:0:1780000600:2.50:1:0 review:1:1780020000:2.50:0:0 review:3:1780279200:2.50:0:0 review:8:1780970400:2.50:0:0 review:10:1781834400:2.35:0:0 relearning:1:1781835000:2.15:0:1 review:1:1781920800:2.15:0:1 review:6:1782439200:2.30:0:1 review:13:1783562400:2.30:0:1 review:28:1785981600:2.30:0:1 relearning:1:1785982200:2.10:0:2 relearning:1:1785983100:2.10:0:2 review:1:1786068000:2.10:0:2',
  '4.12-03':
    'learning:0:1780000600:2.50:1:0 review:1:1780020000:2.50:0:0 review:3:1780279200:2.50:0:0 review:6:1780797600:2.50:0:0 review:7:1781402400:2.35:0:0 relearning:1:1781403000:2.15:0:1 review:1:1781488800:2.15:0:1 review:4:1781834400:2.30:0:1 review:10:1782698400:2.30:0:1 review:25:1784858400:2.30:0:1 relearning:1:1784859000:2.10:0:2 relearning:1:1784859900:2.10:0:2 review:1:1784944800:2.10:0:2',
};

test('Planer liefert dieselben Abstände wie die iOS-App', () => {
  for (const [id, expected] of Object.entries(EXPECTED)) {
    let state: CardState = newCardState();
    let t = 1_780_000_000_000;
    const out: string[] = [];
    for (const rating of SEQUENCE) {
      state = schedule(state, rating, cardSeed(id), t);
      out.push(
        `${state.phase}:${Math.trunc(state.interval)}:${Math.trunc(state.due / 1000)}:${state.ease.toFixed(2)}:${state.step}:${state.lapses}`,
      );
      t = Math.max(t + 30_000, state.due);
    }
    assert.equal(out.join(' '), expected, id);
  }
});

test('Problemkarte nach 8 Fehlern, danach alle 4', () => {
  let state: CardState = { ...newCardState(), phase: 'review', interval: 5, due: 0 };
  const lapsesWithLeech: number[] = [];
  for (let i = 1; i <= 16; i++) {
    state = schedule({ ...state, phase: 'review', isLeech: false }, 'again', 1n, 1_780_000_000_000);
    if (state.isLeech) lapsesWithLeech.push(state.lapses);
  }
  assert.deepEqual(lapsesWithLeech, [8, 12, 16]);
});

test('Beschriftungen der Bewertungsknöpfe', () => {
  const now = 1_780_000_000_000;
  assert.equal(labelUntil(now + 60_000, now, 'de'), '<1 Min');
  assert.equal(labelUntil(now + 600_000, now, 'de'), '10 Min');
  assert.equal(labelUntil(now + 600_000, now, 'en'), '10 min');
  assert.equal(labelUntil(now + 3 * 3_600_000, now, 'de'), '3 Std');
  assert.equal(dayLabel(1, 'de'), '1 Tag');
  assert.equal(dayLabel(4, 'en'), '4 days');
  assert.equal(dayLabel(45, 'de'), '1,5 Mon.');
  assert.equal(dayLabel(800, 'en'), '2.2 yr');
  const fresh = schedule(newCardState(), 'easy', cardSeed('1.1-01'), now);
  assert.equal(intervalLabel(fresh, now, 'de'), `${fresh.interval} Tage`);
});

test('Neue Karten werden gleichmäßig unter die Wiederholungen gemischt', () => {
  assert.deepEqual(interleave(['r1', 'r2', 'r3', 'r4'], ['n1', 'n2']), ['r1', 'n1', 'r2', 'r3', 'n2', 'r4']);
  assert.deepEqual(interleave([], ['n1']), ['n1']);
});

test('Abfrage: Tageslimit für neue Karten, Lernkarten nach Uhrzeit', () => {
  const now = 1_780_000_000_000;
  const cards: Flashcard[] = Array.from({ length: 30 }, (_, i) => ({ id: `1.1-${i}`, question: 'q' }));
  const states = new Map<string, CardState>();
  states.set('1.1-0', { ...newCardState(), phase: 'learning', due: now + 600_000 });
  states.set('1.1-1', { ...newCardState(), phase: 'learning', due: now + 60_000 });
  states.set('1.1-2', { ...newCardState(), phase: 'review', interval: 3, due: studyDayStart(studyDayIndex(now) - 1) });
  states.set('1.1-3', { ...newCardState(), phase: 'review', interval: 3, due: studyDayStart(studyDayIndex(now) + 2) });
  const stateOf = (c: Flashcard) => states.get(c.id) ?? newCardState();
  const queue = studyQueue(cards, stateOf, { day: studyDayIndex(now), newCards: 5, reviews: 0 }, now);
  assert.deepEqual(queue.learning.map((c) => c.id), ['1.1-1', '1.1-0']);
  assert.deepEqual(queueCounts(queue, stateOf), { new: 15, learning: 2, review: 1 });
  assert.equal(nextDueDate(cards, stateOf, now), now + 60_000);
});

test('Karteikarten: alle Themen mit Karten, IDs eindeutig, DE und EN gleich', () => {
  const read = (lang: string) =>
    JSON.parse(readFileSync(join(__dirname, `../assets/content/${lang}/flashcards.json`), 'utf8')) as FlashcardFile;
  const de = read('de');
  const en = read('en');
  const ids = de.decks.flatMap((d) => d.cards.map((c) => c.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(en.decks.flatMap((d) => d.cards.map((c) => c.id)), ids);
  for (const deck of de.decks) for (const card of deck.cards) assert.ok(card.id.startsWith(`${deck.topicId}-`), card.id);
  assert.ok(ids.length > 700);
});
