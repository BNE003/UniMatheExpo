/**
 * Gebirge von „Neu in UniMathe 2.0“ ohne UI (Terrain, StageCamera und Zeichnen in WhatsNewScenes.swift):
 * Höhenfunktion, Weg der Kugel und das fertige Bild als SVG-Pfade.
 *
 * iOS malt rund 1.500 Kacheln einzeln in einen Canvas. Als einzelne SVG-Elemente wäre das zu langsam, deshalb
 * fasst `drawTerrain` Kacheln gleicher Farbe zu einem Pfad zusammen. Das geht, solange sie sich im Bild nicht
 * verdecken: Jede Kachel kommt in die unterste Lage, in der sie nichts überdeckt. Gezeichnet wird Lage für
 * Lage.
 *
 * Anders als in iOS gehört das Licht zum Gebirge und nicht zum Bild: Jede Kachel behält beim Drehen ihre Farbe.
 * Die Farben stehen damit schon vor dem ersten Bild fest (`buildMesh`).
 */

/** Radius der Scheibe, Dicke unter dem Rand, Überhöhung in der Zeichnung. */
export const RADIUS = 3;
const THICKNESS = 1;
const LIFT = 0.25;
const DISTANCE = 13;
/** Drehung beim Start. */
export const START_TURN = 0.55;
/** Neigung der Kamera. Zum Zuschauen steht sie höher, sonst läge das tiefste Tal immer hinter seiner Vorderkante. */
export const TILT = 0.68;
export const BALL_TILT = 1.08;

/** Kacheln je Seite; eine Rasterlinie liegt auf jeder zweiten Kante. */
const N = 44;
const ROW = N + 1;
const STEP = (2 * RADIUS) / N;
const EDGE = 120;
/** Farben des Gebirges. */
const COLORS = 48;
/** Kacheln und Linien stehen in Zehntelpunkten: Ganze Zahlen ergeben kurze Pfade und sind schnell geschrieben. */
export const SLOT_SCALE = 0.1;
/** Spaltenbreite für die Prüfung, ob sich Kacheln verdecken, und geduldete Überlappung; beides in Längen der Szene. */
const COLUMN = 0.06;
const OVERLAP = 0.006;
/** Pfade für Flächen und Linien; mehr braucht kein Blickwinkel (siehe tests/whatsNew.test.ts). */
export const SLOTS = 120;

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

/** Blick auf die Szene in einem Bild. */
export interface View {
  width: number;
  height: number;
  unit: number;
  sin: number;
  cos: number;
  sinTilt: number;
  cosTilt: number;
}

export function viewAt(width: number, height: number, turn: number, tilt: number): View {
  'worklet';
  return { width, height, unit: Math.min(width / 7.7, height / 6.4), sin: Math.sin(turn), cos: Math.cos(turn), sinTilt: Math.sin(tilt), cosTilt: Math.cos(tilt) };
}

/** Bildpunkt und Nähe zum Betrachter; leichte Perspektive (StageCamera.project). */
function project(x: number, y: number, z: number, view: View): [number, number, number] {
  'worklet';
  const right = x * view.cos - y * view.sin;
  const back = x * view.sin + y * view.cos;
  const up = z * view.cosTilt + back * view.sinTilt;
  const depth = z * view.sinTilt - back * view.cosTilt;
  const scale = (view.unit * DISTANCE) / (DISTANCE - depth);
  return [view.width / 2 + right * scale, view.height / 2 - up * scale, depth];
}

/** Liegt vor dem Punkt aus Sicht des Betrachters ein Hang? */
function isHidden(x: number, y: number, z: number, view: View): boolean {
  'worklet';
  const slope = view.sinTilt / view.cosTilt;
  for (let t = 0.1; t < 2 * RADIUS; t += 0.1) {
    const px = x - t * view.sin;
    const py = y - t * view.cos;
    const ray = z + t * slope;
    // Höher als der höchste Gipfel oder schon neben der Scheibe
    if (ray > 2.1 || px * px + py * py > RADIUS * RADIUS) return false;
    if (peaks(px, py) * LIFT > ray) return true;
  }
  return false;
}

/** Vorderster Geländepunkt nahe am Finger, sonst null (drop). */
export function pickPoint(px: number, py: number, view: View): Point | null {
  let best: { score: number; point: Point } | null = null;
  for (let i = 0; i <= 56; i++) {
    for (let j = 0; j <= 56; j++) {
      const x = -2.8 + 0.1 * i;
      const y = -2.8 + 0.1 * j;
      if (Math.hypot(x, y) >= RADIUS - 0.1) continue;
      const [sx, sy, depth] = project(x, y, peaks(x, y) * LIFT, view);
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

type Rgb = readonly [number, number, number];

function terrainColor(height: number, light: number): Rgb {
  let rgb: Rgb = [STOPS[0][1], STOPS[0][2], STOPS[0][3]];
  for (let i = 0; i + 1 < STOPS.length; i++) {
    const low = STOPS[i];
    const high = STOPS[i + 1];
    if (height <= low[0]) break;
    const t = Math.min(1, (height - low[0]) / (high[0] - low[0]));
    rgb = [lerp(low[1], high[1], t), lerp(low[2], high[2], t), lerp(low[3], high[3], t)];
  }
  // Schatten auf Papier wird bläulich, auf den gelben Gipfeln warm. Reines Abdunkeln wirkt schmutzig.
  const warm = smooth((height - 1.4) / 2.5);
  const shade = Math.min(1, light);
  const channel = (value: number, keep: number) => 255 * Math.min(1, value * lerp(shade, 1, keep));
  return [channel(rgb[0], 0.55 * warm), channel(rgb[1], lerp(0.35, 0.2, warm)), channel(rgb[2], 0.8 * (1 - warm))];
}

/** Richtung des Lichts am Gebirge: beim Start von links oben. */
const LIGHT_X = -0.5 * Math.cos(START_TURN) + 0.3 * Math.sin(START_TURN);
const LIGHT_Y = 0.5 * Math.sin(START_TURN) + 0.3 * Math.cos(START_TURN);

/** Teilt die Farben in `COLORS` Gruppen ähnlicher Töne (Median-Cut), so feine Stufen sieht man nicht. */
function reduceColors(colors: readonly Rgb[]): { palette: Rgb[]; tone: number[] } {
  let groups = [colors.map((_, k) => k)];
  const spread = (group: number[]) => {
    const ranges = [0, 1, 2].map((c) => {
      const values = group.map((k) => colors[k][c]);
      return Math.max(...values) - Math.min(...values);
    });
    const size = Math.max(...ranges);
    return { size, channel: ranges.indexOf(size) };
  };
  let measured = groups.map((group) => ({ group, ...spread(group) }));
  while (measured.length < COLORS) {
    // Immer die Gruppe mit den größten Farbunterschieden in der Mitte ihres Farbbereichs teilen.
    const widest = measured.reduce((a, b) => (b.size > a.size ? b : a));
    if (widest.size < 1) break;
    const { group, channel } = widest;
    const values = group.map((k) => colors[k][channel]);
    const middle = (Math.min(...values) + Math.max(...values)) / 2;
    const parts = [group.filter((k) => colors[k][channel] <= middle), group.filter((k) => colors[k][channel] > middle)];
    measured = [...measured.filter((m) => m !== widest), ...parts.map((part) => ({ group: part, ...spread(part) }))];
  }
  groups = measured.map((m) => m.group);
  const tone: number[] = new Array(colors.length).fill(0);
  const palette = groups.map((group, index): Rgb => {
    for (const k of group) tone[k] = index;
    const mean = (c: number) => group.reduce((sum, k) => sum + colors[k][c], 0) / group.length;
    return [mean(0), mean(1), mean(2)];
  });
  return { palette, tone };
}

// ---------------------------------------------------------------------------
// Bild

/** Raster wie auf Karopapier; Ecken außerhalb rücken auf den Rand. */
interface Mesh {
  x: number[];
  y: number[];
  h: number[];
  r: number[];
  inside: boolean[];
  /** Farbnummer der Kachel mit dieser Ecke, sonst -1 */
  tone: number[];
  palette: Rgb[];
  /** Höhe des Randes, überall gleich */
  rim: number;
}

export function buildMesh(): Mesh {
  const mesh: Mesh = { x: [], y: [], h: [], r: [], inside: [], tone: [], palette: [], rim: peaks(RADIUS, 0) };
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
      mesh.tone.push(-1);
    }
  }
  const { h, inside } = mesh;
  const cells: number[] = [];
  const colors: Rgb[] = [];
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const a = i * ROW + j;
      const b = a + ROW;
      const c = b + 1;
      const d = a + 1;
      if (!inside[a] && !inside[b] && !inside[c] && !inside[d]) continue;
      const slopeX = ((h[b] + h[c] - h[a] - h[d]) / (2 * STEP)) * LIFT;
      const slopeY = ((h[d] + h[c] - h[a] - h[b]) / (2 * STEP)) * LIFT;
      const light = (0.81 - LIGHT_X * slopeX - LIGHT_Y * slopeY) / Math.sqrt(slopeX * slopeX + slopeY * slopeY + 1);
      cells.push(a);
      colors.push(terrainColor((h[a] + h[b] + h[c] + h[d]) / 4, 0.7 + 0.37 * Math.max(0, light)));
    }
  }
  const { palette, tone } = reduceColors(colors);
  mesh.palette = palette;
  cells.forEach((a, k) => {
    mesh.tone[a] = tone[k];
  });
  return mesh;
}

/** Fläche (`fill`) oder Rasterlinien (`fill` ist null); Maße in `SLOT_SCALE`. */
export interface Slot {
  d: string;
  fill: string | null;
}

/** Farbe der ebenen Scheibe. */
export const PAPER: Rgb = [249, 249, 254];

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

export function drawTerrain(mesh: Mesh, view: View, age: number): TerrainFrame {
  'worklet';
  // Eine Nachkommastelle reicht und hält die Pfade kurz.
  const f = (v: number) => Math.round(v * 10) / 10;

  // Rand oben und unten, einmal herum.
  const rimHeight = mesh.rim * riseAt(age, RADIUS) * LIFT;
  const top: number[][] = [];
  const bottom: number[][] = [];
  for (let k = 0; k <= EDGE; k++) {
    const phi = (2 * Math.PI * k) / EDGE;
    const x = RADIUS * Math.cos(phi);
    const y = RADIUS * Math.sin(phi);
    top.push(project(x, y, rimHeight, view));
    bottom.push(project(x, y, rimHeight - THICKNESS, view));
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
  const xs: number[] = new Array(count);
  const ys: number[] = new Array(count);
  for (let k = 0; k < count; k++) {
    const p = project(mesh.x[k], mesh.y[k], mesh.h[k] * riseAt(age, mesh.r[k]) * LIFT, view);
    xs[k] = Math.round(p[0] / SLOT_SCALE);
    ys[k] = Math.round(p[1] / SLOT_SCALE);
  }
  const move = (p: number) => `M${xs[p]} ${ys[p]}`;
  const line = (p: number, q: number) => `l${xs[q] - xs[p]} ${ys[q] - ys[p]}`;

  // Von hinten nach vorn durch das Raster. `above`/`below` merken sich je Lage und
  // Bildspalte, von wo bis wo schon gemalt ist.
  const columnWidth = (COLUMN * view.unit) / SLOT_SCALE;
  const overlap = (OVERLAP * view.unit) / SLOT_SCALE;
  const columns = Math.ceil(view.width / SLOT_SCALE / columnWidth) + 1;
  const above: number[][] = [];
  const below: number[][] = [];
  const fills: Record<number, string>[] = [];
  /** Rasterlinien je Lage: quer zur Reihe und an ihr entlang, dazu die Ecke, an der die letzte endet */
  const rungs: string[] = [];
  const rails: string[] = [];
  const railEnd: number[] = [];
  /** Lage jeder schon gezeichneten Kachel */
  const layers: number[] = new Array(count).fill(-1);
  const highs: number[] = [];
  const lows: number[] = [];
  // Reihe für Reihe von hinten nach vorn; quer dazu liegt die Achse, die eher in die Tiefe zeigt.
  const byX = Math.abs(view.sin) > Math.abs(view.cos);
  const along = byX ? 1 : ROW;
  const across = byX ? ROW : 1;
  const outerDown = (byX ? view.sin : view.cos) > 0;
  const innerDown = (byX ? view.cos : view.sin) > 0;
  for (let m = 0; m < N; m++) {
    const outer = outerDown ? N - 1 - m : m;
    // Nachbarn gleicher Farbe und Lage wachsen zu einem Streifen zusammen: auf einer Seite hin, auf der anderen zurück.
    let last = -1;
    let there = '';
    let back = '';
    for (let n = 0; n <= N; n++) {
      const inner = innerDown ? N - 1 - n : n;
      const a = n < N ? outer * across + inner * along : -1;
      const b = a + across;
      const c = b + along;
      const d = a + along;
      const tone = a < 0 ? -1 : mesh.tone[a];
      let layer = -1;
      // Rückhänge sieht der Betrachter nie.
      const facing = tone < 0 ? 0 : ((xs[c] - xs[a]) * (ys[d] - ys[b]) - (ys[c] - ys[a]) * (xs[d] - xs[b])) * (byX ? -1 : 1);
      if (tone >= 0 && facing >= 0) {
        layer = 0;
        // Ober- und Unterkante der Kachel in jeder Spalte, die sie berührt.
        const left = Math.min(xs[a], xs[b], xs[c], xs[d]);
        const right = Math.max(xs[a], xs[b], xs[c], xs[d]);
        let from = Math.max(0, Math.ceil(left / columnWidth));
        let to = Math.min(columns - 1, Math.floor(right / columnWidth));
        // Schmale Kacheln zwischen zwei Spalten zählen zur nächsten, sonst fielen sie durch die Prüfung.
        const isNarrow = from > to;
        if (isNarrow) from = to = Math.min(columns - 1, Math.max(0, Math.round((left + right) / 2 / columnWidth)));
        for (let k = 0; k <= to - from; k++) {
          highs[k] = isNarrow ? Math.min(ys[a], ys[b], ys[c], ys[d]) : Infinity;
          lows[k] = isNarrow ? Math.max(ys[a], ys[b], ys[c], ys[d]) : -Infinity;
        }
        // Kante für Kante über ihre Spalten, die Höhe wächst dabei gleichmäßig.
        for (let e = 0; e < 4 && !isNarrow; e++) {
          let p = e === 0 ? a : e === 1 ? b : e === 2 ? c : d;
          let q = e === 0 ? b : e === 1 ? c : e === 2 ? d : a;
          if (xs[p] > xs[q]) [p, q] = [q, p];
          const x = xs[p];
          const width = xs[q] - x;
          if (width === 0) continue;
          const rise = (ys[q] - ys[p]) / width;
          const end = Math.min(to, Math.floor(xs[q] / columnWidth));
          for (let column = Math.max(from, Math.ceil(x / columnWidth)); column <= end; column++) {
            const y = ys[p] + rise * (column * columnWidth - x);
            const k = column - from;
            if (y < highs[k]) highs[k] = y;
            if (y > lows[k]) lows[k] = y;
          }
        }
        // Von der obersten Lage abwärts: Die erste, die verdeckt wird, entscheidet.
        for (let l = below.length - 1; l >= 0 && layer === 0; l--) {
          const top = above[l];
          const bottom = below[l];
          for (let column = from; column <= to; column++) {
            if (bottom[column] > highs[column - from] + overlap && top[column] < lows[column - from] - overlap) {
              layer = l + 1;
              break;
            }
          }
        }
        while (fills.length <= layer) {
          fills.push({});
          rungs.push('');
          rails.push('');
          railEnd.push(-1);
          above.push(new Array(columns).fill(Infinity));
          below.push(new Array(columns).fill(-Infinity));
        }
        const top = above[layer];
        const bottom = below[layer];
        for (let column = from; column <= to; column++) {
          const k = column - from;
          if (highs[k] < top[column]) top[column] = highs[k];
          if (lows[k] > bottom[column]) bottom[column] = lows[k];
        }
        layers[a] = layer;
      }

      if (last >= 0 && (layer < 0 || layers[last] !== layer || mesh.tone[last] !== tone)) {
        const end = innerDown ? last : last + along;
        const strips = fills[layers[last]];
        strips[mesh.tone[last]] = `${strips[mesh.tone[last]] ?? ''}${there}${line(end, end + across)}${back}z`;
        last = -1;
      }
      if (layer < 0) continue;
      // Ecken in Laufrichtung: von `start` nach `stop`, gegenüber jeweils um `across` versetzt.
      const start = innerDown ? d : a;
      const stop = innerDown ? a : d;
      if (last < 0) {
        there = move(start);
        back = '';
      }
      there += line(start, stop);
      back = line(stop + across, start + across) + back;
      last = a;

      // Jede zweite Kante ist eine Rasterlinie. Hat der Nachbar sie in derselben Lage schon gezeichnet, reicht das;
      // liegt er in einer anderen, zeichnen beide, sonst übermalt der spätere sie zur Hälfte.
      const isEvenRow = outer % 2 === 0;
      if (layers[isEvenRow ? a - across : a + across] !== layer) {
        const p = isEvenRow ? start : start + across;
        const q = isEvenRow ? stop : stop + across;
        rails[layer] += (railEnd[layer] === p ? '' : move(p)) + line(p, q);
        railEnd[layer] = q;
      }
      const isEvenCell = inner % 2 === 0;
      if (layers[isEvenCell ? a - along : a + along] !== layer) {
        const p = isEvenCell ? a : d;
        rungs[layer] += move(p) + line(p, p + across);
      }
    }
  }

  // Beim Start färbt sich das Papier mit dem Anheben ein.
  const tint = age > 4 ? 1 : smooth((age - 0.3) / 1.6);
  const slots: Slot[] = [];
  for (let layer = 0; layer < fills.length; layer++) {
    for (const name in fills[layer]) {
      const rgb = mesh.palette[Number(name)];
      const [red, green, blue] = [0, 1, 2].map((c) => Math.round(lerp(PAPER[c], rgb[c], tint)));
      slots.push({ d: fills[layer][name], fill: `rgb(${red}, ${green}, ${blue})` });
    }
    slots.push({ d: rails[layer] + rungs[layer], fill: null });
  }
  return { under, disc, rimBack, wall, rimFront, slots };
}

/** Kugel mit Spur; was hinter einem Hang liegt, steht getrennt. */
export interface BallFrame {
  trail: string;
  hiddenTrail: string;
  x: number;
  y: number;
  hidden: boolean;
}

/** Spur der Kugel bis zum Punkt `index`; am Ende steht die Kugel selbst. */
export function drawBall(path: readonly Point[], index: number, view: View): BallFrame {
  'worklet';
  const f = (v: number) => Math.round(v * 10) / 10;
  const last = Math.min(path.length - 1, Math.max(0, index));
  let trail = '';
  let hiddenTrail = '';
  let from = '';
  let wasHidden: boolean | null = null;
  let hidden = false;
  for (let k = 0; ; k = Math.min(last, k + 4)) {
    const [x, y] = path[k];
    const z = peaks(x, y) * LIFT;
    const p = project(x, y, z + 0.05, view);
    const at = `${f(p[0])} ${f(p[1])}`;
    // Die Verdeckung ändert sich entlang der Spur nur langsam.
    if (k % 8 === 0 || k === last) hidden = isHidden(x, y, z + 0.16, view);
    if (from) {
      const piece = (hidden === wasHidden ? '' : `M${from}`) + `L${at}`;
      if (hidden) hiddenTrail += piece;
      else trail += piece;
      wasHidden = hidden;
    }
    from = at;
    if (k === last) {
      const ball = project(x, y, z + 0.16, view);
      return { trail, hiddenTrail, x: ball[0], y: ball[1], hidden };
    }
  }
}
