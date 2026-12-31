import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

import { EXERCISE_CARDS } from '../src/features/whatsNew/exerciseCards';
import { CLIPS, EDITION, isPending, keepRows, pageText, ringOffset, whatsNewPages, type BallState } from '../src/features/whatsNew/rules';
import { frontIndex, spherePoint } from '../src/features/whatsNew/sphere';
import { BALL_TILT, SLOTS, TILT, buildMesh, descent, drawBall, drawTerrain, endsInDeepestValley, peaks, pickPoint, riseAt, viewAt } from '../src/features/whatsNew/terrain';

const LANGS = ['de', 'en'] as const;

// ---------------------------------------------------------------------------
// Wann der Screen erscheint

test('Erscheint einmal je Ausgabe und nur nach einem früheren Onboarding', () => {
  assert.equal(EDITION, '2.0');
  assert.equal(isPending(null, true), true);
  assert.equal(isPending('1.9', true), true);
  assert.equal(isPending('2.0', true), false);
  assert.equal(isPending(null, false), false);
});

test('Speicher: Bestandsnutzer sehen ihn einmal, nach frischem Onboarding nie, bei Lesefehler nicht', () => {
  // Echte Speicherfunktionen mit einem Speicher im Arbeitsspeicher statt expo-sqlite
  const data = new Map<string, string>();
  let broken = false;
  const require = createRequire(__filename);
  const path = require.resolve('expo-sqlite/kv-store');
  const Storage = {
    getItemSync: (key: string) => {
      if (broken) throw new Error('Speicher nicht lesbar');
      return data.get(key) ?? null;
    },
    setItemSync: (key: string, value: string) => void data.set(key, value),
    removeItemSync: (key: string) => void data.delete(key),
  };
  require.cache[path] = { id: path, filename: path, loaded: true, exports: { __esModule: true, default: Storage } } as unknown as NodeJS.Module;
  const whatsNew = require('../src/storage/whatsNew') as typeof import('../src/storage/whatsNew');
  const onboarding = require('../src/storage/onboarding') as typeof import('../src/storage/onboarding');

  // Bestandsnutzer aus Version 1.x: Onboarding abgeschlossen, Ausgabe unbekannt
  data.set('onboarding.flowState', 'completed');
  assert.equal(whatsNew.isWhatsNewPending(), true);
  broken = true;
  assert.equal(whatsNew.isWhatsNewPending(), false);
  broken = false;
  whatsNew.markWhatsNewSeen();
  assert.equal(whatsNew.isWhatsNewPending(), false);

  // Neue Installation: weder während noch nach dem Onboarding
  data.clear();
  assert.equal(whatsNew.isWhatsNewPending(), false);
  onboarding.completeOnboarding();
  whatsNew.markWhatsNewSeen();
  assert.equal(whatsNew.isWhatsNewPending(), false);
});

// ---------------------------------------------------------------------------
// Seiten und Texte

test('Seiten: die neuen Aufgaben gibt es nur auf Deutsch', () => {
  assert.deepEqual(whatsNewPages('de'), ['intro', 'ball', 'topics', 'exercises', 'videos', 'keep']);
  assert.deepEqual(whatsNewPages('en'), ['intro', 'ball', 'topics', 'videos', 'keep']);
});

test('Texte: Themenzahl eingesetzt, Ball-Text folgt dem Ergebnis', () => {
  assert.equal(pageText('topics', 'de', 'idle', 86).line1, '86 Themen');
  assert.equal(pageText('topics', 'en', 'idle', 86).line1, '86 topics,');
  const states: BallState[] = ['idle', 'rolling', 'deepest', 'other'];
  for (const lang of LANGS) assert.equal(new Set(states.map((s) => pageText('ball', lang, s, 0).copy)).size, 4);
});

test('Android ist kostenlos: kein Text erwähnt Premium, Preise oder Käufe', () => {
  for (const lang of LANGS) {
    const texts = whatsNewPages(lang).flatMap((page) => Object.values(pageText(page, lang, 'idle', 86)).map(String));
    for (const hasArchive of [true, false]) texts.push(...keepRows(lang, hasArchive).flatMap((row) => [row.title, row.detail]));
    for (const text of texts) assert.doesNotMatch(text, /premium|pro\b|aufpreis|cost|unlock|freischalt|€/i);
  }
});

test('Abschlussseite: das Archiv steht nur da, wo es eines gibt', () => {
  assert.deepEqual(keepRows('de', true).map((r) => r.icon), ['chart.line.uptrend.xyaxis', 'archivebox.fill']);
  assert.deepEqual(keepRows('en', false).map((r) => r.icon), ['chart.line.uptrend.xyaxis']);
});

test('Videoring: kürzerer Weg, genau eine Karte in der Mitte', () => {
  for (const lang of LANGS) {
    const count = CLIPS[lang].length;
    for (let current = 0; current < count; current++) {
      const offsets = CLIPS[lang].map((_, i) => ringOffset(i, current, count));
      assert.equal(offsets.filter((o) => o === 0).length, 1);
      assert.ok(offsets.every((o) => Math.abs(o) <= count / 2));
      assert.equal(offsets[(current + 1) % count], 1);
      assert.equal(offsets[(current + count - 1) % count], -1);
    }
    assert.ok(CLIPS[lang].every((c) => c.isSolution === (lang === 'de')));
  }
});

test('Aufgabenstapel: je Stufe eine Aufgabe mit gesetzter Formel und drei Schritten', () => {
  assert.deepEqual(EXERCISE_CARDS.map((c) => c.level), ['Leicht', 'Mittel', 'Schwer']);
  for (const card of EXERCISE_CARDS) {
    assert.equal(card.steps.length, 3);
    for (const part of [card.formula, ...card.steps.flat()]) {
      if (typeof part === 'string') continue;
      assert.match(part.d, /^M/);
      assert.doesNotMatch(part.d, /NaN|undefined/);
      assert.ok(part.width > 0 && part.height > 0);
    }
  }
});

// ---------------------------------------------------------------------------
// Gebirge

test('Kugel: rollt bergab und landet je nach Start im tiefsten oder einem anderen Tal', () => {
  const deep = descent([0.9, -1.9]);
  assert.equal(endsInDeepestValley(deep), true);
  const heights = deep.map(([x, y]) => peaks(x, y));
  for (let i = 1; i < heights.length; i++) assert.ok(heights[i] <= heights[i - 1] + 1e-3);
  assert.equal(endsInDeepestValley(descent([-1.6, 0.6])), false);
});

test('Antippen trifft das Gelände unter dem Finger und daneben nichts', () => {
  const view = viewAt(390, 380, 0.55, BALL_TILT);
  for (const target of [[0.4, -1.5], [1.5, 0.5], [-2, 1], [0, 0]] as const) {
    const finger = drawBall([target], 0, view);
    const hit = pickPoint(finger.x, finger.y, view);
    assert.ok(hit);
    const at = drawBall([hit], 0, view);
    assert.ok(Math.hypot(at.x - finger.x, at.y - finger.y) < 24, `${target}`);
  }
  assert.equal(pickPoint(0, 0, view), null);
});

test('Gebirge: in jeder Drehung und Größe reichen die vorbereiteten Pfade', () => {
  const mesh = buildMesh();
  for (const [width, height] of [[320, 200], [360, 300], [390, 380], [430, 460], [620, 700]]) {
    for (let k = 0; k < 240; k++) {
      const { slots, under, disc, wall, rimBack, rimFront } = drawTerrain(mesh, viewAt(width, height, (k * Math.PI) / 120, k % 2 ? TILT : BALL_TILT), 10);
      assert.ok(slots.length > 0 && slots.length <= SLOTS, `${slots.length} Pfade bei ${width}×${height}, Drehung ${k}`);
      for (const d of [under, disc, wall, rimBack, rimFront, ...slots.map((s) => s.d)]) assert.doesNotMatch(d, /NaN|Infinity|undefined/);
    }
  }
  for (let age = 0; age < 4; age += 0.1) assert.ok(drawTerrain(mesh, viewAt(390, 380, 0.55, TILT), age).slots.length <= SLOTS);
});

test('Gebirge: Farben gehören zum Gelände und ändern sich beim Drehen nicht', () => {
  const mesh = buildMesh();
  const known = new Set(mesh.palette.map((rgb) => `rgb(${rgb.map(Math.round).join(', ')})`));
  for (let turn = 0; turn < 2 * Math.PI; turn += 0.1) {
    for (const { fill } of drawTerrain(mesh, viewAt(390, 380, turn, TILT), 10).slots) assert.ok(fill === null || known.has(fill), `${fill}`);
  }
  // Benachbarte Kacheln unterscheiden sich auch durch das Zusammenfassen der Farben nicht grob.
  assert.ok(mesh.palette.length > 30);
});

test('Kugel: im tiefsten Tal meist zu sehen, hinter einem Berg gilt sie als verdeckt', () => {
  const path = descent([0.9, -1.9]);
  const seen = (tilt: number) => Array.from({ length: 72 }, (_, k) => drawBall(path, 1e6, viewAt(390, 380, (k * Math.PI) / 36, tilt))).filter((b) => !b.hidden).length / 72;
  assert.ok(seen(BALL_TILT) > 0.75, `${seen(BALL_TILT)}`);
  assert.ok(seen(TILT) < 0.1);
});

test('Gebirge hebt sich von der Mitte aus', () => {
  assert.equal(riseAt(0, 0), 0);
  assert.ok(riseAt(1, 0) > riseAt(1, 3));
  assert.equal(riseAt(5, 3), 1);
});

// ---------------------------------------------------------------------------
// Themenkugel

test('Themenkugel: vorn ist, was dem Betrachter am nächsten liegt, und Drehen wechselt es', () => {
  const count = 86;
  const seen = new Set<number>();
  for (let angle = 0; angle < 2 * Math.PI; angle += 0.05) {
    const front = frontIndex(count, angle);
    const depth = spherePoint(front, count, angle).depth;
    for (let i = 0; i < count; i++) assert.ok(spherePoint(i, count, angle).depth <= depth);
    seen.add(front);
  }
  assert.ok(seen.size > 5);
  assert.equal(frontIndex(0, 0), -1);
});
