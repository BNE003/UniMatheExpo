import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import type { ContentManifest } from '../src/content/types';
import { coverPath, gridPath, ramp, stageFor, waveFrame } from '../src/features/celebration/wave';
import { SCREENS, previousIndex, restoredIndex, screenProgress } from '../src/features/onboarding/flow';

test('Reihenfolge wie iOS ohne Hochschulauswahl; Videoseite vor dem Ladescreen, „free“ statt Kaufseite', () => {
  assert.deepEqual(SCREENS, [
    'welcome',
    'examSelection',
    'examPreview',
    'examTiming',
    'fitness',
    'hurdles',
    'hurdleSolutions',
    'goal',
    'dailyTime',
    'topicsShowcase',
    'videos',
    'buildingPlan',
    'planSummary',
    'free',
  ]);
});

test('Zurück überspringt den Ladescreen', () => {
  const at = (screen: (typeof SCREENS)[number]) => SCREENS.indexOf(screen);
  assert.equal(previousIndex(at('planSummary')), at('videos'));
  assert.equal(previousIndex(at('videos')), at('topicsShowcase'));
  assert.equal(previousIndex(at('examSelection')), at('welcome'));
});

test('Fortsetzen: gespeicherter Schritt, Ladescreen wird zum Plan, Unbekanntes beginnt von vorn', () => {
  assert.equal(SCREENS[restoredIndex('goal')], 'goal');
  assert.equal(SCREENS[restoredIndex('buildingPlan')], 'planSummary');
  assert.equal(SCREENS[restoredIndex('university')], 'welcome');
  assert.equal(SCREENS[restoredIndex(null)], 'welcome');
});

test('Fortschritt wächst von Schritt zu Schritt und bleibt unter 1', () => {
  assert.equal(screenProgress(0), 0);
  for (let i = 1; i < SCREENS.length; i++) assert.ok(screenProgress(i) > screenProgress(i - 1) && screenProgress(i) < 1);
});

test('Jedes Thema im Katalog hat eine Lektion; das Onboarding darf sie deshalb alle mitzählen', () => {
  const manifest = JSON.parse(readFileSync(join(__dirname, '../assets/content/manifest.json'), 'utf8')) as ContentManifest;
  for (const topic of manifest.courses.flatMap((c) => c.topics)) assert.ok(topic.stats.lessonSteps.de > 0, topic.id);
});

// ---------------------------------------------------------------------------
// Übergangsanimation

const stage = stageFor(390, 844);

/** Alle Punkte eines Pfades aus absoluten M-, L-, H- und V-Befehlen. */
function points(d: string): [number, number][] {
  const out: [number, number][] = [];
  let [x, y] = [0, 0];
  for (const [, command, args] of d.matchAll(/([MLHV])([^MLHV]*)/g)) {
    const v = args.trim().split(/\s+/).map(Number);
    if (command === 'H') x = v[0];
    else if (command === 'V') y = v[0];
    else [x, y] = v;
    out.push([x, y]);
  }
  return out;
}

test('Welle: zeichnet sich nacheinander auf und endet am Bildschirmrand', () => {
  const early = waveFrame(stage, 0.5, 0);
  assert.equal(early.wave, '');
  assert.ok(early.circle > 0 && early.circle < 1);
  const late = waveFrame(stage, 3, 0);
  assert.equal(late.circle, 1);
  assert.ok(Math.max(...points(late.wave).map(([x]) => x)) > stage.width);
  assert.ok(Math.abs(Math.hypot(late.tip[0] - stage.cx, late.tip[1] - stage.cy) - stage.radius) < 1e-6);
});

test('Loch: nichts wird darin gezeichnet, und am Ende ist die App ganz zu sehen', () => {
  for (const share of [0.05, 0.2, 0.5, 0.8, 1]) {
    const hole = share * stage.fullRadius;
    for (const t of [1.5, 2.7, 3.6, 4.2]) {
      const frame = waveFrame(stage, t, hole);
      const drawn = [frame.axes, frame.wave, frame.pointer, frame.link, gridPath(stage, hole, 26)].flatMap(points);
      for (const [x, y] of drawn) assert.ok(Math.hypot(x - stage.cx, y - stage.cy) >= hole - 0.5, `${x}, ${y} bei ${hole}`);
    }
  }
  const corners = [[0, 0], [390, 0], [0, 844], [390, 844]];
  for (const [x, y] of corners) assert.ok(Math.hypot(x - stage.cx, y - stage.cy) < stage.fullRadius);
  assert.equal(gridPath(stage, stage.fullRadius, 26), '');
});

test('Abdeckung: geschlossen ohne Loch, offen mit Kreis', () => {
  assert.equal(coverPath(stage, 0), 'M0 0H390V844H0Z');
  assert.match(coverPath(stage, 100), /a100 100 0 1 0 200 0/);
  assert.equal(ramp(0, 1, 2), 0);
  assert.equal(ramp(1.5, 1, 2), 0.5);
  assert.equal(ramp(3, 1, 2), 1);
});
