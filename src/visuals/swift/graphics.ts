/**
 * Geometrie, Pfade, Farben und Zeichenfläche (GraphicsContext) der übersetzten Lektionsgrafiken.
 * Das Ergebnis einer Zeichenfläche ist eine Liste einfacher Zeichenbefehle, siehe `CanvasOp`.
 */
import type { Any } from './values';

export interface Point {
  x: number;
  y: number;
}
export interface Size {
  width: number;
  height: number;
}
export interface Rect extends Point, Size {}

export const point = (x = 0, y = 0): Point => ({ x, y });
export const size = (width = 0, height = 0): Size => ({ width, height });
/** Wie CGRect: negative Maße werden auf die andere Seite gelegt. */
export const rect = (x: number, y: number, width: number, height: number): Rect => ({
  x: width < 0 ? x + width : x,
  y: height < 0 ? y + height : y,
  width: Math.abs(width),
  height: Math.abs(height),
});
export const rects = {
  inset: (r: Rect, dx: number, dy: number) => ({ x: r.x + dx, y: r.y + dy, width: Math.max(0, r.width - 2 * dx), height: Math.max(0, r.height - 2 * dy) }),
  union: (a: Rect, b: Rect) => {
    const x = Math.min(a.x, b.x);
    const y = Math.min(a.y, b.y);
    return { x, y, width: Math.max(a.x + a.width, b.x + b.width) - x, height: Math.max(a.y + a.height, b.y + b.height) - y };
  },
  contains: (r: Rect, p: Point) => p.x >= r.x && p.x < r.x + r.width && p.y >= r.y && p.y < r.y + r.height,
};

// ---------------------------------------------------------------------------
// Farben: Name aus der Palette oder feste Farbe, mit Deckkraft

export interface Color {
  /** Name in der Palette (paint.ts) oder `rgb(…)` */
  c: string;
  a: number;
}
const named = (c: string): Color => ({ c, a: 1 });
export const color = Object.fromEntries(
  ('background card border ink secondary tertiary accent accentText accentSoft headerTint success shadow chip brandYellow navy gridLine ' +
    'orange red green blue purple yellow pink teal indigo gray black white clear primary label secondaryLabel ' +
    'appAccentBlue appShadow appSurface appSurfaceStrong seq_point seq_good seq_bad seq_marker')
    .split(' ')
    .map((n) => [n, named({ seq_point: 'accent', seq_good: 'success', seq_bad: 'orange', seq_marker: 'brandYellow' }[n] ?? n)]),
) as Record<string, Color>;
export const alpha = (c: Color, a: number): Color => ({ c: c.c, a: c.a * Math.max(0, Math.min(1, a)) });
export const rgb = (r: number, g: number, b: number, a = 1): Color => {
  const v = (x: number) => Math.round(255 * Math.max(0, Math.min(1, x)));
  return { c: `rgb(${v(r)}, ${v(g)}, ${v(b)})`, a };
};

// ---------------------------------------------------------------------------
// Pfade: verkettete Liste, damit Anhängen den alten Wert nicht verändert

type Segment = [cmd: 'M' | 'L' | 'Q' | 'C' | 'Z', ...n: number[]];
export interface Path {
  prev: Path | null;
  seg: Segment | null;
  /** Letzter Punkt */
  x: number;
  y: number;
}
const EMPTY: Path = { prev: null, seg: null, x: 0, y: 0 };
const add = (p: Path, seg: Segment, x: number, y: number): Path => ({ prev: p, seg, x, y });
export function segments(p: Path): Segment[] {
  const out: Segment[] = [];
  for (let q: Path | null = p; q; q = q.prev) if (q.seg) out.push(q.seg);
  return out.reverse();
}
const K = 0.5522847498;

export const paths = {
  empty: () => EMPTY,
  build: (f: (ref: { v: Path }) => void) => {
    const r = { v: EMPTY };
    f(r);
    return r.v;
  },
  move: (p: Path, a: Point) => add(p, ['M', a.x, a.y], a.x, a.y),
  line: (p: Path, a: Point) => add(p, [p.seg ? 'L' : 'M', a.x, a.y], a.x, a.y),
  lines: (p: Path, list: Point[]) => list.reduce<Path>((q, a, i) => (i ? paths.line(q, a) : paths.move(q, a)), p),
  quad: (p: Path, to: Point, c: Point) => add(p, ['Q', c.x, c.y, to.x, to.y], to.x, to.y),
  curve: (p: Path, to: Point, a: Point, b: Point) => add(p, ['C', a.x, a.y, b.x, b.y, to.x, to.y], to.x, to.y),
  close: (p: Path) => (p.seg ? add(p, ['Z'], p.x, p.y) : p),
  rect: (p: Path, r: Rect) =>
    paths.close(paths.lines(p, [point(r.x, r.y), point(r.x + r.width, r.y), point(r.x + r.width, r.y + r.height), point(r.x, r.y + r.height)])),
  ellipse: (p: Path, r: Rect) => {
    const a = r.width / 2;
    const b = r.height / 2;
    const x = r.x + a;
    const y = r.y + b;
    let q = paths.move(p, point(x + a, y));
    q = paths.curve(q, point(x, y + b), point(x + a, y + K * b), point(x + K * a, y + b));
    q = paths.curve(q, point(x - a, y), point(x - K * a, y + b), point(x - a, y + K * b));
    q = paths.curve(q, point(x, y - b), point(x - a, y - K * b), point(x - K * a, y - b));
    q = paths.curve(q, point(x + a, y), point(x + K * a, y - b), point(x + a, y - K * b));
    return paths.close(q);
  },
  rounded: (p: Path, r: Rect, radius: number) => {
    const c = Math.max(0, Math.min(radius, r.width / 2, r.height / 2));
    if (c === 0) return paths.rect(p, r);
    const k = c * (1 - K);
    const [x0, y0, x1, y1] = [r.x, r.y, r.x + r.width, r.y + r.height];
    let q = paths.move(p, point(x0 + c, y0));
    q = paths.line(q, point(x1 - c, y0));
    q = paths.curve(q, point(x1, y0 + c), point(x1 - k, y0), point(x1, y0 + k));
    q = paths.line(q, point(x1, y1 - c));
    q = paths.curve(q, point(x1 - c, y1), point(x1, y1 - k), point(x1 - k, y1));
    q = paths.line(q, point(x0 + c, y1));
    q = paths.curve(q, point(x0, y1 - c), point(x0 + k, y1), point(x0, y1 - k));
    q = paths.line(q, point(x0, y0 + c));
    q = paths.curve(q, point(x0 + c, y0), point(x0, y0 + k), point(x0 + k, y0));
    return paths.close(q);
  },
  /** Winkel in Bogenmaß; `clockwise` wie in SwiftUI, also im gekippten Koordinatensystem. */
  arc: (p: Path, center: Point, radius: number, from: number, to: number, clockwise: boolean) => {
    let sweep = to - from;
    const full = 2 * Math.PI;
    if (Math.abs(sweep) >= full - 1e-9 && (clockwise ? sweep < 0 : sweep > 0)) sweep = clockwise ? -full : full;
    else if (clockwise) while (sweep > 1e-12) sweep -= full;
    else while (sweep < -1e-12) sweep += full;
    const n = Math.max(1, Math.ceil(Math.abs(sweep) / (Math.PI / 2)));
    const step = sweep / n;
    const k = (4 / 3) * Math.tan(step / 4) * radius;
    const at = (t: number) => point(center.x + radius * Math.cos(t), center.y + radius * Math.sin(t));
    let q = paths.line(p, at(from));
    for (let i = 0; i < n; i++) {
      const a = from + i * step;
      const b = a + step;
      const s = at(a);
      const e = at(b);
      q = paths.curve(q, e, point(s.x - k * Math.sin(a), s.y + k * Math.cos(a)), point(e.x + k * Math.sin(b), e.y - k * Math.cos(b)));
    }
    return q;
  },
  append: (p: Path, other: Path) => segments(other).reduce<Path>((q, s) => add(q, s, (s.at(-2) as number) ?? q.x, (s.at(-1) as number) ?? q.y), p),
  transform: (p: Path, m: Matrix) =>
    segments(p).reduce<Path>((q, s) => {
      if (s[0] === 'Z') return add(q, s, q.x, q.y);
      const n: number[] = [];
      for (let i = 1; i < s.length; i += 2) {
        const a = apply(m, s[i] as number, s[i + 1] as number);
        n.push(a.x, a.y);
      }
      return add(q, [s[0], ...n] as Segment, n.at(-2)!, n.at(-1)!);
    }, EMPTY),
  /** Umgebendes Rechteck der Stützpunkte */
  bounds: (p: Path): Rect => {
    let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
    for (const s of segments(p))
      for (let i = 1; i < s.length; i += 2) {
        x0 = Math.min(x0, s[i] as number);
        x1 = Math.max(x1, s[i] as number);
        y0 = Math.min(y0, s[i + 1] as number);
        y1 = Math.max(y1, s[i + 1] as number);
      }
    return x0 > x1 ? rect(0, 0, 0, 0) : rect(x0, y0, x1 - x0, y1 - y0);
  },
};

const n2 = (v: number) => (Number.isFinite(v) ? Math.round(v * 100) / 100 : v > 0 ? 9999 : -9999);
export const svgPath = (p: Path, dx = 0, dy = 0): string =>
  segments(p)
    .map((s) => s[0] + s.slice(1).map((v, i) => n2((v as number) + (i % 2 ? dy : dx))).join(' '))
    .join('');

// ---------------------------------------------------------------------------
// Zeichenfläche

export type Matrix = [a: number, b: number, c: number, d: number, tx: number, ty: number];
export const IDENTITY: Matrix = [1, 0, 0, 1, 0, 0];
export const apply = (m: Matrix, x: number, y: number) => point(m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]);
/** Erst `b`, dann `a` */
export const multiply = (a: Matrix, b: Matrix): Matrix => [
  a[0] * b[0] + a[2] * b[1],
  a[1] * b[0] + a[3] * b[1],
  a[0] * b[2] + a[2] * b[3],
  a[1] * b[2] + a[3] * b[3],
  a[0] * b[4] + a[2] * b[5] + a[4],
  a[1] * b[4] + a[3] * b[5] + a[5],
];

export interface StrokeStyle {
  lineWidth: number;
  lineCap: 'butt' | 'round' | 'square';
  lineJoin: 'miter' | 'round' | 'bevel';
  dash: number[];
  dashPhase: number;
}
export const strokeStyle = (lineWidth = 1, lineCap: StrokeStyle['lineCap'] = 'butt', lineJoin: StrokeStyle['lineJoin'] = 'miter', _miter?: number, dash: number[] = [], dashPhase = 0): StrokeStyle => ({
  lineWidth,
  lineCap,
  lineJoin,
  dash,
  dashPhase,
});

interface Clip {
  path: Path;
  inverse: boolean;
  evenOdd: boolean;
  next: Clip | null;
}
export type CanvasOp = { m: Matrix; clip: Clip | null; opacity: number } & (
  | { k: 'fill'; path: Path; color: Color; evenOdd: boolean }
  | { k: 'stroke'; path: Path; color: Color; style: StrokeStyle }
  | { k: 'text'; text: Any; at: Point; anchor: Point; box?: Size }
);
export interface Context {
  list: CanvasOp[];
  m: Matrix;
  clip: Clip | null;
  opacity: number;
}
export const context = (list: CanvasOp[]): Context => ({ list, m: IDENTITY, clip: null, opacity: 1 });

const state = (c: Context) => ({ m: c.m, clip: c.clip, opacity: c.opacity });
export const ctx = {
  fill: (c: Context, path: Path, paint: Color, style?: { evenOdd: boolean }) => {
    c.list.push({ k: 'fill', path, color: paint, evenOdd: !!style?.evenOdd, ...state(c) });
  },
  stroke: (c: Context, path: Path, paint: Color, style: StrokeStyle | number = 1) => {
    c.list.push({ k: 'stroke', path, color: paint, style: typeof style === 'number' ? strokeStyle(style) : style, ...state(c) });
  },
  text: (c: Context, text: Any, at: Point, anchor: Point = { x: 0.5, y: 0.5 }) => {
    c.list.push({ k: 'text', text, at, anchor, ...state(c) });
  },
  textIn: (c: Context, text: Any, r: Rect) => {
    c.list.push({ k: 'text', text, at: r, anchor: { x: 0, y: 0 }, box: r, ...state(c) });
  },
  clip: (c: Context, path: Path, style?: { evenOdd: boolean }, options?: 'inverse' | Any): Context => ({
    ...c,
    clip: { path: c.m === IDENTITY ? path : paths.transform(path, c.m), inverse: options === 'inverse', evenOdd: !!style?.evenOdd, next: c.clip },
  }),
  translate: (c: Context, x: number, y: number): Context => ({ ...c, m: multiply(c.m, [1, 0, 0, 1, x, y]) }),
  rotate: (c: Context, a: number): Context => ({ ...c, m: multiply(c.m, [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]) }),
  scale: (c: Context, x: number, y: number): Context => ({ ...c, m: multiply(c.m, [x, 0, 0, y, 0, 0]) }),
  layer: (c: Context, f: (ref: { v: Context }) => void) => f({ v: c }),
};
