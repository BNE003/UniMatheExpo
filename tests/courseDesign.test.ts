import assert from 'node:assert/strict';
import { test } from 'node:test';

import { LANGS } from '../src/content/types';
import { catalogCourses, visibleTiles } from '../src/domain/catalog';
import { fitTitle, type TitleStyle } from '../src/features/course/fitTitle';
import { ILLUSTRATION_SIZE, illustrationPaths } from '../src/features/course/illustrations';
import { font, textWidth } from '../src/visuals/swift/metrics';

const TILE: TitleStyle = { size: 14, weight: 'bold', letterSpacing: -0.3 };
const HEADER: TitleStyle = { size: 38, weight: 'display', letterSpacing: -1 };
const SECTION: TitleStyle = { size: 20, weight: 'display', letterSpacing: -0.4 };

test('Jeder Abschnitt hat eine Zeichnung mit gültigen Pfaden', () => {
  for (const course of catalogCourses()) {
    for (const { illustration } of course.groups) {
      const paths = illustrationPaths(illustration);
      assert.ok(paths?.length, illustration);
      for (const path of paths) {
        assert.doesNotMatch(path.d, /NaN|Infinity|undefined/, illustration);
        assert.ok(path.fill || path.stroke, illustration);
      }
    }
  }
  assert.equal(illustrationPaths('gibtesnicht'), undefined);
  assert.equal(illustrationPaths('toString'), undefined);
});

test('Zeichnungen bleiben in ihrer Fläche', () => {
  for (const name of ['dominoes', 'vectors', 'staircase', 'balance', 'rightTriangle', 'eigen', 'floats']) {
    for (const { d } of illustrationPaths(name)!) {
      if (d.includes('a')) continue;
      for (const [, x, y] of d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)) {
        assert.ok(Number(x) >= 0 && Number(x) <= ILLUSTRATION_SIZE.width, `${name}: x ${x}`);
        assert.ok(Number(y) >= 0 && Number(y) <= ILLUSTRATION_SIZE.height, `${name}: y ${y}`);
      }
    }
  }
});

test('Titel trennt nur, wenn das längste Wort nicht passt', () => {
  assert.deepEqual(fitTitle('Aussagen\u00ADlogik', 200, TILE), { text: 'Aussagenlogik', scale: 1 });
  assert.deepEqual(fitTitle('Aussagen\u00ADlogik', 75, TILE), { text: 'Aussagen-\nlogik', scale: 1 });
  assert.ok(fitTitle('Diagonalisierung', 80, TILE).scale < 1);
  assert.equal(fitTitle('Folgen & Reihen', 200, TILE).text, 'Folgen\u00A0& Reihen');
});

test('Kein Titel der Kursseiten bricht mitten im Wort, auch bei großer Schrift', () => {
  // Kachel- und Abschnittsbreiten von 320 bis 411 dp (CourseSections.tsx)
  for (const screen of [320, 360, 411]) {
    for (const fontScale of [1, 1.3]) {
      const card = screen - 26;
      const cases = [
        ...visibleTiles().map((tile) => ({ title: tile.cardTitle ?? tile.title, width: (card - 30) / 2 - 50, style: TILE })),
        ...[...visibleTiles(), ...catalogCourses()].map(({ title }) => ({ title, width: screen - 32, style: HEADER })),
        ...catalogCourses().flatMap((course) =>
          course.groups.map((group) => ({ title: group.title, width: card - 38 - Math.min(160, card * 0.46), style: SECTION })),
        ),
      ];
      for (const { title, width, style } of cases) {
        for (const lang of LANGS) {
          const { text, scale } = fitTitle(title[lang], width, style, fontScale);
          const f = font(style.size * scale * fontScale, style.weight);
          for (const word of text.replaceAll('-', '- ').split(/[ \n]+/)) {
            assert.ok(textWidth(word, f) + style.letterSpacing * word.length * scale <= width, `${text} (${screen} dp × ${fontScale})`);
          }
        }
      }
    }
  }
});
