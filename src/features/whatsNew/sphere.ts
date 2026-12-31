/** Geometrie der Themenkugel (WhatsNewTopicSphere.draw) ohne UI. */

const TILT = 0.32;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

export interface SpherePoint {
  /** Lage relativ zur Mitte in Vielfachen des Radius */
  x: number;
  y: number;
  /** −1 (hinten) … 1 (vorn) */
  depth: number;
}

/** Punkte sind nach dem goldenen Winkel gleichmäßig verteilt. */
export function spherePoint(index: number, count: number, angle: number): SpherePoint {
  'worklet';
  const v = 1 - (2 * (index + 0.5)) / count;
  const ring = Math.sqrt(1 - v * v);
  const phi = index * GOLDEN + angle;
  const x = ring * Math.sin(phi);
  const z = ring * Math.cos(phi);
  const up = v * Math.cos(TILT) - z * Math.sin(TILT);
  const depth = v * Math.sin(TILT) + z * Math.cos(TILT);
  const scale = 2.6 / (2.6 - depth * 0.7);
  return { x: x * scale, y: -up * scale, depth };
}

/** Das vorderste Thema; es leuchtet und zeigt seinen Namen. */
export function frontIndex(count: number, angle: number): number {
  'worklet';
  let best = -1;
  let depth = -Infinity;
  for (let i = 0; i < count; i++) {
    const d = spherePoint(i, count, angle).depth;
    if (d > depth) {
      depth = d;
      best = i;
    }
  }
  return best;
}
