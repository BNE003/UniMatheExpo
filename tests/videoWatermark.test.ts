import assert from 'node:assert/strict';
import { test } from 'node:test';

// Nur die reine Layoutlogik; die Komponente selbst braucht React Native.
import { videoRect, watermarkPlacement } from '../src/features/lesson/watermarkLayout';

const noInsets = { top: 0, bottom: 0, left: 0, right: 0 };

test('Videofläche: 16:9 eingepasst, Ränder bei breiteren Bildschirmen', () => {
  assert.deepEqual(videoRect(1600, 900), { x: 0, y: 0, w: 1600, h: 900 });
  const r = videoRect(2000, 900);
  assert.equal(r.w, 1600);
  assert.equal(r.x, 200);
});

test('Wasserzeichen bleibt in der Videofläche und lässt die Leisten frei', () => {
  const screen = { width: 2000, height: 900 };
  // oben rechts: 8 % der Videohöhe Abstand oben, 2 % seitlich innerhalb des Videos
  assert.deepEqual(watermarkPlacement('topTrailing', screen, noInsets), { top: 72, right: 232 });
  // unten: 16 % der Videohöhe Abstand
  assert.deepEqual(watermarkPlacement('bottomLeading', screen, noInsets), { bottom: 144, left: 232 });
  // Safe Area gewinnt, wenn sie größer ist
  assert.deepEqual(watermarkPlacement('bottomTrailing', { width: 800, height: 450 }, { top: 0, bottom: 0, left: 0, right: 60 }), {
    bottom: 72,
    right: 72,
  });
});
