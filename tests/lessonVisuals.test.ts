import assert from 'node:assert/strict';
import { test } from 'node:test';

import { lessonVisuals } from '../src/visuals/lessons';
import { canvasMarks } from '../src/visuals/swift/canvas';
import { IDENTITY, paths, type CanvasOp } from '../src/visuals/swift/graphics';
import type { Item } from '../src/visuals/swift/layout';
import { Session } from '../src/visuals/swift/session';
import { symbols } from '../src/visuals/swift/symbols';

const flat = (items: Item[]): Item[] => items.flatMap((i) => (i.k === 'group' ? [i, ...flat(i.children)] : [i]));

test('Jede Lektionsgrafik lässt sich in beiden Sprachen anordnen', () => {
  for (const [name, make] of Object.entries(lessonVisuals))
    for (const english of [false, true]) {
      const { items, height } = new Session(make()()).layout(328, english);
      assert.ok(height > 60 && height < 1400, `${name}: ${height}`);
      let marks = 0;
      for (const it of flat(items)) {
        assert.ok([it.x, it.y, it.w, it.h].every(Number.isFinite), `${name} ${it.key}`);
        if (it.k === 'icon') assert.ok(symbols[it.name], `${name}: Symbol ${it.name}`);
        if (it.k === 'canvas') for (const scheme of ['light', 'dark'] as const) marks = Math.max(marks, canvasMarks(it.ops, scheme).length);
      }
      // Jedes Teil ist auf Android eine eigene native Ansicht.
      assert.ok(marks < 700, `${name}: ${marks} Teile`);
    }
});

test('Bedienen ändert Zustand und Version (sonst zeichnet React nicht neu)', () => {
  const session = new Session(lessonVisuals.optFence()());
  const slider = () => flat(session.layout(328, false).items).find((i) => i.k === 'slider')!;
  const before = session.snapshot();
  slider().value.set(20);
  assert.notEqual(session.snapshot(), before);
  assert.equal(slider().value.get(), 20);
});

test('Zeichenbefehle werden nur zusammengefasst, wenn das Bild gleich bleibt', () => {
  const box = (x: number, c: string, a = 1): CanvasOp => ({
    k: 'fill',
    path: paths.build((p) => {
      p.v = { prev: null, seg: ['M', x, 0], x, y: 0 };
      p.v = { prev: p.v, seg: ['L', x + 10, 10], x: x + 10, y: 10 };
    }),
    color: { c, a },
    evenOdd: false,
    m: IDENTITY,
    clip: null,
    opacity: 1,
  });
  const count = (...ops: CanvasOp[]) => canvasMarks(ops, 'light').length;
  assert.equal(count(box(0, 'red'), box(20, 'blue'), box(40, 'red')), 2); // nebeneinander
  assert.equal(count(box(0, 'red'), box(5, 'blue'), box(8, 'red')), 3); // Rot muss über Blau bleiben
  assert.equal(count(box(0, 'red', 0.5), box(5, 'red', 0.5)), 2); // durchscheinend und überlappend
  assert.equal(count(box(0, 'red', 0.5), box(20, 'red', 0.5)), 1);
  const [mixed] = canvasMarks([box(0, 'white'), box(0, 'black', 0.5)], 'light');
  assert.ok(mixed.k === 'fill' && mixed.color === 'rgb(128, 128, 128)');
});
