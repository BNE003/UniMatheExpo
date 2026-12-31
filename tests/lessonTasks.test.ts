import assert from 'node:assert/strict';
import { test } from 'node:test';

import { loadArchiveLesson, loadLesson, manifest } from '../src/content/load';
import { LANGS, type LessonTask } from '../src/content/types';
import { archivedTiles } from '../src/domain/catalog';
import { check, hintFor, isReady, isSolved, newBoard, nextFree, place, remove, tilesIn } from '../src/domain/dragBoard';
import { textBlocks } from '../src/domain/lesson';
import { dragFeedbackHtml, freshTask, taskAction, taskHtml } from '../src/features/lesson/taskHtml';
import { richText, textBlocksHtml } from '../src/math/templates';
import { resolveFigure } from '../src/visuals/registry';
import { layoutMath } from '../src/visuals/swift/math';
import { lessonVisuals } from '../src/visuals/lessons';

const lessons = LANGS.flatMap((lang) => [
  ...manifest.courses.flatMap((c) => c.topics).map((t) => ({ lang, id: t.id, lesson: loadLesson(lang, t.id)! })),
  ...archivedTiles('lessons', lang).map((t) => ({ lang, id: `archive/${t.id}`, lesson: loadArchiveLesson(lang, t.id)! })),
]);
const steps = lessons.flatMap(({ lang, id, lesson }) => lesson.steps.map((step) => ({ lang, where: `${lang} ${id} ${step.id}`, step })));

test('Textblöcke: Tabelle, Kasten, abgesetzte Formel und fett (wie LessonTextBlocks.parse)', () => {
  assert.deepEqual(textBlocks('Vorher\n| a | b |\n| 1 | \\(x\\) |\n> Aufgabe\n> Zeile 2\n$$x^2$$\nNachher'), [
    { kind: 'paragraph', text: 'Vorher' },
    { kind: 'table', rows: [['a', 'b'], ['1', '\\(x\\)']] },
    { kind: 'quote', text: 'Aufgabe\nZeile 2' },
    { kind: 'formula', formula: 'x^2' },
    { kind: 'paragraph', text: 'Nachher' },
  ]);
  assert.equal(richText('**Merke:** a < b'), '<b>Merke:</b> a &lt; b');
  for (const { lang, where, step } of steps) assert.ok(!textBlocksHtml(step.text, lang).includes('**'), where);
});

test('Lücken: Kachel tauschen, prüfen, Hinweise', () => {
  const task: LessonTask = {
    type: 'drag',
    layout: 'lines',
    lines: ['{{0}} + {{1}}'],
    tiles: ['a', 'b', 'c'],
    targets: [0, 1, -1],
    hints: [{ tile: 2, target: 1, text: 'gezielt' }, { tile: 2, text: 'allgemein' }],
  };
  let b = newBoard(task);
  assert.equal(nextFree(b), 0);
  b = place(b, 1, 0);
  b = place(b, 0, 0); // verdrängt b
  assert.deepEqual(tilesIn(b, 0), [0]);
  assert.equal(b.placed.has(1), false);
  b = place(b, 2, 1);
  assert.ok(isReady(b));
  const first = check(b);
  assert.deepEqual(first.mistakes, [{ tile: 2, target: 1 }]);
  assert.equal(hintFor(first.mistakes, task.hints), 'gezielt');
  b = first.board;
  assert.ok(b.locked.has(0) && b.wrong.has(2) && !isSolved(b));
  assert.equal(place(b, 1, 0), b); // feste Kachel bleibt liegen
  assert.equal(remove(b, 0), b);
  assert.ok(isSolved(check(place(b, 1, 1)).board));
});

test('Körbe nehmen mehrere Kacheln auf', () => {
  let b = newBoard({ type: 'drag', layout: 'baskets', baskets: ['A', 'B'], tiles: ['1', '2', '3'], targets: [0, 0, 1] });
  b = place(place(b, 0, 0), 1, 0);
  assert.deepEqual(tilesIn(b, 0), [0, 1]);
  assert.equal(isReady(b), false);
  assert.ok(isSolved(check(place(b, 2, 1)).board));
});

test('Jede Aufgabe lässt sich darstellen und lösen', () => {
  let count = 0;
  for (const { lang, where, step } of steps) {
    const { task } = step;
    if (!task) continue;
    count++;
    assert.ok(!step.check && !step.visual && !step.video, where);
    if (task.type === 'drag') {
      const targets = task.targets!;
      assert.equal(targets.length, task.tiles!.length, where);
      let b = newBoard(task);
      targets.forEach((t, tile) => t >= 0 && (b = place(b, tile, t)));
      assert.ok(isReady(b) && isSolved(check(b).board), where);
      for (const text of [...task.tiles!, ...(task.baskets ?? [])]) {
        const { width } = layoutMath(text, 260, { size: 17 });
        assert.ok(width > 0 && width <= 262, `${where}: ${text} (${width})`);
      }
      if ((task.layout ?? 'lines') === 'lines') {
        const slots = task.lines!.flatMap((line) => layoutMath(line, 280, { size: 18, slot: () => ({ w: 70, h: 46, baseline: 28 }) }).items.filter((it) => it.k === 'slot'));
        assert.equal(slots.length, b.targetCount, where);
      }
      assert.ok(dragFeedbackHtml(task, freshTask, { solved: true, text: 'x' }, lang).includes('green'), where);
      continue;
    }
    assert.equal(task.sketch, undefined, `${where}: Skizze in Klausuraufgabe wird noch nicht dargestellt`);
    let state = freshTask;
    const actions = () => [...taskHtml(task, state, lang).matchAll(/data-action="(.*?)"/g)].map((m) => m[1]);
    if (task.type === 'exam') {
      for (let i = 0; i < 20 && actions().length; i++) state = taskAction(state, actions()[0]);
      assert.deepEqual(actions(), [], where);
      assert.equal(state.shown, task.parts?.length ?? 0, where);
    } else {
      assert.equal(task.lineFeedback?.length, task.lines!.length, where);
      state = taskAction(state, `task:line:${task.errorLine}`);
      assert.ok(taskHtml(task, state, lang).includes('task-line right'), where);
    }
  }
  assert.ok(count > 700, String(count));
});

test('Jede Grafik der Lektionen gibt es', () => {
  for (const { lang, where, step } of steps)
    if (step.visual) assert.ok(step.visual in lessonVisuals || resolveFigure(step.visual, lang), `${where}: ${step.visual}`);
});
