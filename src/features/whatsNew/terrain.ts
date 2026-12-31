/**
 * Gebirge von „Neu in UniMathe 2.0“ ohne UI (Terrain, StageCamera und Zeichnen in WhatsNewScenes.swift):
 * Höhenfunktion, Weg der Kugel und das fertige Bild als SVG-Pfade.
 *
 * iOS malt rund 1.500 Kacheln einzeln in einen Canvas. Als einzelne SVG-Elemente wäre das zu langsam, deshalb
 * fasst `drawTerrain` Kacheln gleicher Farbe zu einem Pfad zusammen. Das geht, solange sie sich im Bild nicht
 * verdecken: Jede Kachel kommt in die unterste Lage, in der sie nichts überdeckt. Gezeichnet wird Lage für
 * Lage. Das Raster hat die Weite der sichtbaren Linien in iOS.
 */

/** Radius der Scheibe, Dicke unter dem Rand, Überhöhung in der Zeichnung. */
export const RADIUS = 3;
const THICKNESS = 1;
const LIFT = 0.25;
const TILT = 0.68;
const DISTANCE = 13;
/** Drehung beim Start. */
export const START_TURN = 0.55;

const N = 22;
const ROW = N + 1;
const STEP = (2 * RADIUS) / N;
const EDGE = 64;
/** Spaltenbreite für die Prüfung, ob sich Kacheln verdecken. */
const COLUMN = 3;
/** Pfade für Flächen und Linien; mehr braucht kein Blickwinkel (siehe tests/whatsNew.test.ts). */
export const SLOTS = 100;

export type Point = readonly [number, number];

export function smooth(t: number): number {
  'worklet';
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

const lerp = (a: number, b: number, t: number): number => {
  'worklet';
  return a + (b - a) * t;
};

/** Zwei Täler, drei Gipfel. Zum Rand hin laufen sie aus, damit er überall gleich hoch ist. */
export function peaks(x: number, y: number): number {
  'worklet';
  const a = 3 * (1 - x) * (1 - x) * Math.exp(-x * x - (y + 1) * (y + 1));
  const b = 10 * (x / 5 - x * x * x - y * y * y * y * y) * Math.exp(-x * x - y * y);
  const c = Math.exp(-(x + 1) * (x + 1) - y * y) / 3;
  const r = Math.sqrt(x * x + y * y);
  return (a - b - c) * (1 - smooth((r - 1.9) / 1.1)) + 0.18 * r * r;
}

/** Weg der Kugel, immer entgegen dem Gradienten. Ein Punkt je 1/120 Sekunde. */
export function descent(start: Point): Point[] {
  let [x, y] = start;
  const path: Point[] = [start];
  const e = 1e-4;
  const d = 1e-3;
  for (let step = 1; step <= 9 * 240; step++) {
    const gx = (peaks(x + e, y) - peaks(x - e, y)) / (2 * e);
    const gy = (peaks(x, y + e) - peaks(x, y - e)) / (2 * e);
    const g = Math.hypot(gx, gy);
    // Nur in einem echten Tal bremsen, über Sättel und flache Stellen rollt die Kugel weiter.
    const h = peaks(x, y);
    const xx = (peaks(x + d, y) - 2 * h + peaks(x - d, y)) / (d * d);
    const yy = (peaks(x, y + d) - 2 * h + peaks(x, y - d)) / (d * d);
    const xy = (peaks(x + d, y + d) - peaks(x + d, y - d) - peaks(x - d, y + d) + peaks(x - d, y - d)) / (4 * d * d);
    const isValley = xx > 0 && xx * yy > xy * xy;
    if (g < (isValley ? 0.06 : 1e-6)) break;
    const speed = Math.min(2.2, Math.max(isValley ? 0 : 0.7, 1.6 * g)) / 240;
    x -= (gx / g) * speed;
    y -= (gy / g) * speed;
    if (Math.hypot(x, y) > RADIUS) break;
    if (step % 2 === 0) path.push([x, y]);
  }
  return path;
}

/** Liegt die Kugel am Ende im tiefsten Tal? */
export function endsInDeepestValley(path: readonly Point[]): boolean {
  const [x, y] = path[path.length - 1];
  return peaks(x, y) < -5;
}

// ---------------------------------------------------------------------------
// Kamera

/** Bildpunkt und Nähe zum Betrachter; leichte Perspektive (StageCamera.project). */
function project(x: number, y: number, z: number, width: number, height: number, turn: number): [number, number, number] {
  'worklet';
  const right = x * Math.cos(turn) - y * Math.sin(turn);
  const back = x * Math.sin(turn) + y * Math.cos(turn);
  const up = z * Math.cos(TILT) + back * Math.sin(TILT);
  const depth = z * Math.sin(TILT) - back * Math.cos(TILT);
  const scale = (Math.min(width / 7.7, height / 6.4) * DISTANCE) / (DISTANCE - depth);
  return [width / 2 + right * scale, height / 2 - up * scale, depth];
}

/** Vorderster Geländepunkt nahe am Finger, sonst null (drop). */
export function pickPoint(px: number, py: number, width: number, height: number, turn: number): Point | null {
  let best: { score: number; point: Point } | null = null;
  for (let i = 0; i <= 56; i++) {
    for (let j = 0; j <= 56; j++) {
      const x = -2.8 + 0.1 * i;
      const y = -2.8 + 0.1 * j;
      if (Math.hypot(x, y) >= RADIUS - 0.1) continue;
      const [sx, sy, depth] = project(x, y, peaks(x, y) * LIFT, width, height, turn);
      const distance = Math.hypot(sx - px, sy - py);
      if (distance >= 44) continue;
      const score = Math.max(0, distance - 6) - depth * 2;
      if (!best || score < best.score) best = { score, point: [x, y] };
    }
  }
  return best?.point ?? null;
}

// ---------------------------------------------------------------------------
// Farbe

/** Höhenstufen: Blau in den Tälern, Papierweiß in der Mitte, Gelb auf den Gipfeln. */
const STOPS = [
  [-6.2, 0.1, 0.24, 0.68],
  [-3.0, 0.27, 0.5, 0.96],
  [-0.5, 0.8, 0.88, 1.0],
  [1.4, 1.0, 1.0, 1.0],
  [3.6, 1.0, 0.95, 0.7],
  [6.5, 0.99, 0.85, 0.36],
];

export function terrainColor(height: number, light: number): string {
  'worklet';
  let r = STOPS[0][1];
  let g = STOPS[0][2];
  let b = STOPS[0][3];
  for (let i = 0; i + 1 < STOPS.length; i++) {
    const low = STOPS[i];
    const high = STOPS[i + 1];
    if (height <= low[0]) break;
    const t = Math.min(1, (height - low[0]) / (high[0] - low[0]));
    r = lerp(low[1], high[1], t);
    g = lerp(low[2], high[2], t);
    b = lerp(low[3], high[3], t);
  }
  // Schatten auf Papier wird bläulich, auf den gelben Gipfeln warm. Reines Abdunkeln wirkt schmutzig.
  const warm = smooth((height - 1.4) / 2.5);
  const shade = Math.min(1, light);
  const channel = (value: number, keep: number) => Math.round(255 * Math.min(1, value * lerp(shade, 1, keep)));
  return `rgb(${channel(r, 0.55 * warm)}, ${channel(g, lerp(0.35, 0.2, warm))}, ${channel(b, 0.8 * (1 - warm))})`;
}

/** Farbstufen für Höhe und Licht: fein genug für weiche Hänge, grob genug für wenige Pfade. */
const HEIGHT_STEP = 1.1;
const LIGHT_STEP = 0.12;

// ---------------------------------------------------------------------------
// Bild

/** Raster wie auf Karopapier; Ecken außerhalb rücken auf den Rand. */
interface Mesh {
  x: number[];
  y: number[];
  h: number[];
  r: number[];
  inside: boolean[];
  /** Höhe des Randes, überall gleich */
  rim: number;
}

export function buildMesh(): Mesh {
  const mesh: Mesh = { x: [], y: [], h: [], r: [], inside: [], rim: peaks(RADIUS, 0) };
  for (let i = 0; i <= N; i++) {
    for (let j = 0; j <= N; j++) {
      let x = -RADIUS + STEP * i;
      let y = -RADIUS + STEP * j;
      const r = Math.hypot(x, y);
      if (r > RADIUS) {
        x *= RADIUS / r;
        y *= RADIUS / r;
      }
      mesh.x.push(x);
      mesh.y.push(y);
      mesh.h.push(peaks(x, y));
      mesh.r.push(Math.min(r, RADIUS));
      mesh.inside.push(r < RADIUS);
    }
  }
  return mesh;
}

/** Fläche (`fill`) oder Rasterlinien (`fill` ist null). */
export interface Slot {
  d: string;
  fill: string | null;
}

export interface TerrainFrame {
  /** Unterseite, Scheibe, hinterer Rand, Wand und vorderer Rand */
  under: string;
  disc: string;
  rimBack: string;
  wall: string;
  rimFront: string;
  /** In Zeichenreihenfolge */
  slots: Slot[];
}

/** Wie weit sich das Gebirge im Abstand r von der Mitte gehoben hat, `age` Sekunden nach dem Start. */
export function riseAt(age: number, r: number): number {
  'worklet';
  return age > 4 ? 1 : smooth((age - 0.3 - 0.28 * r) / 1.3);
}

export function drawTerrain(mesh: Mesh, width: number, height: number, turn: number, age: number): TerrainFrame {
  'worklet';
  // Eine Nachkommastelle reicht und hält die Pfade kurz.
  const f = (v: number) => Math.round(v * 10) / 10;

  // Rand oben und unten, einmal herum.
  const rimHeight = mesh.rim * riseAt(age, RADIUS) * LIFT;
  const top: number[][] = [];
  const bottom: number[][] = [];
  for (let k = 0; k <= EDGE; k++) {
    const phi = (2 * Math.PI * k) / EDGE - turn;
    const x = RADIUS * Math.cos(phi);
    const y = RADIUS * Math.sin(phi);
    top.push(project(x, y, rimHeight, width, height, turn));
    bottom.push(project(x, y, rimHeight - THICKNESS, width, height, turn));
  }
  let disc = '';
  let under = '';
  let rimBack = '';
  let rimFront = '';
  let wall = '';
  for (let k = 0; k < EDGE; k++) {
    const a = top[k];
    const b = top[k + 1];
    const c = bottom[k + 1];
    const d = bottom[k];
    disc += `${k ? 'L' : 'M'}${f(a[0])} ${f(a[1])}`;
    under += `${k ? 'L' : 'M'}${f(d[0])} ${f(d[1])}`;
    const line = `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`;
    // Die Wand ist dort zu sehen, wo ihre Unterkante außerhalb der Scheibe liegt.
    if ((b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]) > 0) {
      rimFront += line;
      wall += `${line}L${f(c[0])} ${f(c[1])}L${f(d[0])} ${f(d[1])}Z`;
    } else {
      rimBack += line;
    }
  }
  disc += 'Z';
  under += 'Z';

  const count = ROW * ROW;
  const hs: number[] = new Array(count);
  const xs: number[] = new Array(count);
  const ys: number[] = new Array(count);
  for (let k = 0; k < count; k++) {
    const h = mesh.h[k] * riseAt(age, mesh.r[k]);
    const p = project(mesh.x[k], mesh.y[k], h * LIFT, width, height, turn);
    hs[k] = h;
    xs[k] = f(p[0]);
    ys[k] = f(p[1]);
  }

  // Das Licht dreht sich nicht mit: Es kommt im Bild immer von links oben.
  const sin = Math.sin(turn);
  const cos = Math.cos(turn);
  const lightX = -0.5 * cos + 0.3 * sin;
  const lightY = 0.5 * sin + 0.3 * cos;

  // Von hinten nach vorn durch das Raster. `above`/`below` merken sich je Lage und
  // Bildspalte, von wo bis wo schon gemalt ist.
  const di = sin > 0 ? 1 : -1;
  const dj = cos > 0 ? 1 : -1;
  const columns = Math.ceil(width / COLUMN) + 1;
  const above: number[][] = [];
  const below: number[][] = [];
  const fills: Record<number, string>[] = [];
  const lines: string[] = [];
  // Außen läuft die Achse, die eher in die Tiefe zeigt.
  const rowsFirst = Math.abs(sin) > Math.abs(cos);
  for (let m = 0; m < N; m++) {
    for (let n = 0; n < N; n++) {
      const stepI = rowsFirst ? m : n;
      const stepJ = rowsFirst ? n : m;
      const i = di > 0 ? N - 1 - stepI : stepI;
      const j = dj > 0 ? N - 1 - stepJ : stepJ;
      const a = i * ROW + j;
      const b = a + ROW;
      const c = b + 1;
      const d = a + 1;
      if (!mesh.inside[a] && !mesh.inside[b] && !mesh.inside[c] && !mesh.inside[d]) continue;
      // Rückhänge sieht der Betrachter nie.
      if ((xs[c] - xs[a]) * (ys[d] - ys[b]) - (ys[c] - ys[a]) * (xs[d] - xs[b]) > 0) continue;

      // Ober- und Unterkante der Kachel in jeder Spalte, die sie berührt.
      const corners = [a, b, c, d];
      const from = Math.max(0, Math.ceil(Math.min(xs[a], xs[b], xs[c], xs[d]) / COLUMN));
      const to = Math.min(columns - 1, Math.floor(Math.max(xs[a], xs[b], xs[c], xs[d]) / COLUMN));
      const highs: number[] = [];
      const lows: number[] = [];
      let layer = 0;
      for (let column = from; column <= to; column++) {
        const x = column * COLUMN;
        let high = Infinity;
        let low = -Infinity;
        for (let e = 0; e < 4; e++) {
          const p = corners[e];
          const q = corners[(e + 1) % 4];
          if (xs[p] === xs[q] || (x - xs[p]) * (x - xs[q]) > 0) continue;
          const y = ys[p] + ((ys[q] - ys[p]) * (x - xs[p])) / (xs[q] - xs[p]);
          high = Math.min(high, y);
          low = Math.max(low, y);
        }
        highs.push(high);
        lows.push(low);
        for (let l = below.length - 1; l >= layer; l--) {
          if (below[l][column] > high + 0.75 && above[l][column] < low - 0.75) layer = l + 1;
        }
      }
      while (fills.length <= layer) {
        fills.push({});
        lines.push('');
        above.push(new Array(columns).fill(Infinity));
        below.push(new Array(columns).fill(-Infinity));
      }
      for (let k = 0; k < lows.length; k++) {
        above[layer][from + k] = Math.min(above[layer][from + k], highs[k]);
        below[layer][from + k] = Math.max(below[layer][from + k], lows[k]);
      }

      const slopeX = ((hs[b] + hs[c] - hs[a] - hs[d]) / (2 * STEP)) * LIFT;
      const slopeY = ((hs[d] + hs[c] - hs[a] - hs[b]) / (2 * STEP)) * LIFT;
      const light = (0.81 - lightX * slopeX - lightY * slopeY) / Math.sqrt(slopeX * slopeX + slopeY * slopeY + 1);
      const mean = (hs[a] + hs[b] + hs[c] + hs[d]) / 4;
      const shade = Math.min(1, 0.6 + 0.48 * Math.max(0, light));
      const key = Math.round((mean + 8) / HEIGHT_STEP) * 100 + Math.round(shade / LIGHT_STEP);
      const cell = `M${xs[a]} ${ys[a]}L${xs[b]} ${ys[b]}L${xs[c]} ${ys[c]}L${xs[d]} ${ys[d]}Z`;
      fills[layer][key] = (fills[layer][key] ?? '') + cell;
      lines[layer] += cell;
    }
  }

  const slots: Slot[] = [];
  for (let layer = 0; layer < fills.length; layer++) {
    for (const name in fills[layer]) {
      const key = Number(name);
      const level = Math.floor(key / 100);
      slots.push({ d: fills[layer][key], fill: terrainColor(level * HEIGHT_STEP - 8, (key - level * 100) * LIGHT_STEP) });
    }
    if (lines[layer]) slots.push({ d: lines[layer], fill: null });
  }
  return { under, disc, rimBack, wall, rimFront, slots };
}

/** Spur der Kugel bis zum Punkt `index` als [x0, y0, x1, y1, …]; am Ende steht die Kugel selbst. */
export function drawBall(path: readonly Point[], index: number, width: number, height: number, turn: number): { trail: string; x: number; y: number } {
  'worklet';
  const f = (v: number) => Math.round(v * 10) / 10;
  const place = (k: number, lift: number) => {
    const p = path[k];
    return project(p[0], p[1], peaks(p[0], p[1]) * LIFT + lift, width, height, turn);
  };
  const last = Math.min(path.length - 1, Math.max(0, index));
  let trail = '';
  for (let k = 0; k <= last; k += 4) {
    const p = place(k, 0.05);
    trail += `${k ? 'L' : 'M'}${f(p[0])} ${f(p[1])}`;
  }
  const end = place(last, 0.05);
  trail += `L${f(end[0])} ${f(end[1])}`;
  const ball = place(last, 0.16);
  return { trail, x: ball[0], y: ball[1] };
}
