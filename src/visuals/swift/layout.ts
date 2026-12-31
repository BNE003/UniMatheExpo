/**
 * Ordnet die übersetzten Ansichten nach den Regeln von SwiftUI an: Der Behälter schlägt eine Größe vor,
 * das Kind wählt seine eigene. Ergebnis ist eine Liste fertig platzierter Teile (`Item`), die SwiftVisual.tsx
 * zeichnet. Rein in TypeScript, deshalb auch ohne Gerät prüfbar.
 */
import { symbolSizes } from './symbols';
import { color as C, context, svgPath, type CanvasOp, type Color, type StrokeStyle } from './graphics';
import { layoutMath, spokenMath, type MathDraw } from './math';
import { ascent, lineHeight, textWidth, type Font } from './metrics';
import { attach, eq, iter, keyOf, lang, type Any, type BindingValue } from './values';
import { outline, type A11y, type Alignment, type Drag, type EnvPatch, type Modifier, type Run, type ShapeSpec, type View } from './views';

// ---------------------------------------------------------------------------
// Ergebnis

export interface LineRun {
  s: string;
  font: Font;
  color: Color;
  strike?: boolean;
}
interface Placed {
  key: string;
  x: number;
  y: number;
  w: number;
  h: number;
}
export type Item = Placed &
  (
    | { k: 'text'; lines: LineRun[][]; lineH: number; gap: number; align: number }
    | { k: 'math'; items: MathDraw[]; color: Color }
    | { k: 'box'; radius: number; fill?: Color; stroke?: Color; width: number }
    | { k: 'path'; d: string; fill?: Color; stroke?: Color; style?: StrokeStyle }
    | { k: 'canvas'; ops: CanvasOp[] }
    | { k: 'icon'; name: string; size: number; color: Color }
    | { k: 'slider'; value: BindingValue; range: [number, number]; step: number; tint: Color; onEditing?: (e: boolean) => void }
    | {
        k: 'group';
        children: Item[];
        opacity?: number;
        /** Beschneidung mit Eckenradius */
        clip?: number;
        rotate?: number;
        scale?: [number, number];
        anchor?: { x: number; y: number };
        tap?: () => void;
        drag?: Drag;
        disabled?: boolean;
        passive?: boolean;
        a11y?: A11y;
      }
  );

// ---------------------------------------------------------------------------
// Zustand

export interface Effect {
  path: string;
  m: Extract<Modifier, { k: 'change' | 'haptic' | 'task' }>;
}
/** Zustand aller Ansichten einer Grafik, nach ihrem Platz im Baum */
export class Store {
  private cells = new Map<string, Map<string, Any>>();
  private used = new Set<string>();
  constructor(private changed: () => void) {}
  begin() {
    this.used.clear();
  }
  /** Zustand verschwundener Ansichten vergessen */
  end() {
    for (const k of this.cells.keys()) if (!this.used.has(k)) this.cells.delete(k);
  }
  cell(path: string, view: Any) {
    this.used.add(path);
    let cell = this.cells.get(path);
    if (!cell) {
      cell = new Map();
      this.cells.set(path, cell);
    }
    const values = cell;
    return {
      get: (name: string) => {
        if (!values.has(name)) values.set(name, view[`$i_${name}`]);
        return values.get(name);
      },
      set: (name: string, v: Any) => {
        if (eq(values.get(name), v)) return;
        values.set(name, v);
        this.changed();
      },
    };
  }
}

// ---------------------------------------------------------------------------
// Knoten

type P = number | null;
interface Node {
  size: (w: P, h: P) => [number, number];
  /** Grundlinie der ersten Zeile, von oben */
  base: (w: P, h: P) => number;
  put: (x: number, y: number, w: P, h: P, out: Item[]) => void;
  spacer?: boolean;
  /** GridRow */
  cells?: Node[];
}
interface Env extends EnvPatch {
  color: Color;
}
const BASE_ENV: Env = {
  font: { size: 17, weight: 'regular' },
  color: C.primary,
  lineLimit: null,
  minScale: 1,
  tabular: false,
  align: 0,
  lineSpacing: 0,
  tint: C.accent,
  strike: false,
  disabled: false,
};
const NIL = 10;
const DEFAULT_GAP = 8;

function memo(n: Node): Node {
  const sizes = new Map<string, [number, number]>();
  const size = n.size;
  n.size = (w, h) => {
    const k = `${w}|${h}`;
    let s = sizes.get(k);
    if (!s) sizes.set(k, (s = size(w, h)));
    return s;
  };
  return n;
}
const leaf = (size: Node['size'], put: (x: number, y: number, w: number, h: number, out: Item[]) => void): Node =>
  memo({
    size,
    base: (w, h) => leafSize(w, h)[1],
    put: (x, y, w, h, out) => {
      const [a, b] = size(w, h);
      put(x, y, a, b, out);
    },
  });
function leafSize(this: void, w: P, h: P): [number, number] {
  return [w ?? NIL, h ?? NIL];
}

const finite = (v: number, other = 0) => (Number.isFinite(v) ? v : other);

export interface LayoutResult {
  items: Item[];
  width: number;
  height: number;
  effects: Effect[];
}

export class Engine {
  effects: Effect[] = [];
  constructor(private store: Store) {}

  run(root: View, width: number, env: Partial<EnvPatch> = {}): LayoutResult {
    this.effects = [];
    this.store.begin();
    const node = this.node(root, { ...BASE_ENV, ...env }, '');
    const [w, h] = node.size(width, null);
    const items: Item[] = [];
    node.put(0, 0, width, null, items);
    this.store.end();
    return { items, width: w, height: h, effects: this.effects };
  }

  // -------------------------------------------------------------------------
  // Aufbau

  /** Kinder eines Behälters: Tupel, Bedingungen und Schleifen aufgelöst */
  private flat(v: View, env: Env, path: string, wrap: (v: View) => View = (x) => x): Node[] {
    if (v == null) return [];
    // `@ViewBuilder let content` nimmt eine Closure entgegen
    if (typeof v === 'function') return this.flat(v(), env, path, wrap);
    if (v.$t) {
      const { view, at } = this.open(v, path);
      if (isMany(view)) return this.flat(view, env, `${at}b`, wrap);
      return [this.node(wrap(view), env, `${at}b`)];
    }
    switch (v.$v) {
      case 'tuple':
      case 'group':
        return v.c.flatMap((c: View, i: number) => this.flat(c, env, `${path}.${i}`, wrap));
      case 'if':
        return v.c == null ? [] : this.flat(v.c, env, `${path}?`, wrap);
      case 'either':
        return this.flat(v.c, env, `${path}${v.i ? 'e' : 't'}`, wrap);
      case 'each':
        return v.items.flatMap((x: Any) => this.flat(v.content(x), env, `${path}#${keyOf(v.id(x))}`, wrap));
      case 'empty':
        return [];
      case 'mod':
        // Ein Modifikator auf mehreren Ansichten gilt für jede einzeln.
        if (isMany(v.c)) return this.flat(v.c, env, `${path}m`, (x) => wrap({ $v: 'mod', m: v.m, c: x }));
        return [this.node(wrap(v), env, path)];
      default:
        return [this.node(wrap(v), env, path)];
    }
  }

  private open(v: Any, path: string): { view: View; at: string } {
    const spec = v.$t;
    const at = `${path}/${spec.name}`;
    if (spec.kind === 'shape') return { view: { $v: 'shape', shape: { $s: 'custom', value: v }, fill: undefined }, at };
    const live = attach(v, this.store.cell(at, v));
    return { view: spec.body(live), at };
  }

  node(v: View, env: Env, path: string): Node {
    if (v == null) return empty();
    if (typeof v === 'function') return this.node(v(), env, path);
    if (v.$t) {
      const { view, at } = this.open(v, path);
      return this.node(view, env, `${at}b`);
    }
    if (v.$s) return this.shape({ shape: v, fill: env.color }, path);
    if ('c' in v && 'a' in v && !v.$v) return this.node({ $v: 'color', color: v }, env, path);
    if ('prev' in v && 'seg' in v) return this.shape({ shape: { $s: 'path', path: v }, fill: env.color }, path);
    switch (v.$v) {
      case 'tuple':
      case 'group':
      case 'each':
      case 'if':
      case 'either': {
        const list = this.flat(v, env, path);
        return list.length === 1 ? list[0] : list.length ? stack(list, 'v', 0.5, null) : empty();
      }
      case 'h':
      case 'v':
        return stack(this.flat(v.c, env, path), v.$v, v.align, v.gap);
      case 'z':
        return zstack(this.flat(v.c, env, path), v.align);
      case 'row': {
        const cells = this.flat(v.c, env, path);
        const n = stack(cells, 'h', 0.5, null);
        n.cells = cells;
        return n;
      }
      case 'grid':
        return grid(this.flat(v.c, env, path), v.align, v.hGap ?? DEFAULT_GAP, v.vGap ?? DEFAULT_GAP);
      case 'lazygrid':
        return lazyGrid(this.flat(v.c, env, path), v.columns, v.align, v.gap ?? DEFAULT_GAP);
      case 'flow':
        return flow(this.flat(v.c, env, path), v.gap, v.lineGap, v.centered);
      case 'fits': {
        const list = this.flat(v.c, env, path);
        const pick = (w: P) => list.find((n) => w == null || n.size(null, null)[0] <= w + 0.01) ?? list[list.length - 1];
        return { size: (w, h) => pick(w).size(w, h), base: (w, h) => pick(w).base(w, h), put: (x, y, w, h, out) => pick(w).put(x, y, w, h, out) };
      }
      case 'geometry':
        return leaf(leafSize, (x, y, w, h, out) => {
          const inner = this.node(v.content({ size: { width: w, height: h } }), env, `${path}g`);
          inner.put(x, y, w, h, out);
        });
      case 'text':
        return textNode(v.runs, env, path);
      case 'math':
        return mathNode(v, env, path);
      case 'color':
        return leaf(leafSize, (x, y, w, h, out) => {
          if (v.color.a > 0 && v.color.c !== 'clear') out.push({ k: 'box', key: path, x, y, w, h, radius: 0, fill: v.color, width: 0 });
        });
      case 'shape':
        return this.shape({ shape: v.shape, fill: v.stroke ? v.fill : (v.fill ?? env.color), stroke: v.stroke, style: v.style }, path);
      case 'spacer': {
        const min = v.min ?? DEFAULT_GAP;
        return { spacer: true, size: (w, h) => [w ?? min, h ?? min], base: () => 0, put: () => {}, min } as Node;
      }
      case 'divider':
        return leaf(
          (w) => [w ?? NIL, 1],
          (x, y, w, h, out) => out.push({ k: 'box', key: path, x, y, w, h, radius: 0, fill: C.border, width: 0 }),
        );
      case 'empty':
        return empty();
      case 'icon': {
        const s = env.font.size;
        const [w, h] = (symbolSizes[v.name] ?? [1.18, 1.18]).map((f) => f * s);
        return memo({
          size: () => [w, h],
          // SF-Symbole sitzen mittig auf der Höhe der Großbuchstaben (0,727 em bei Inter)
          base: () => h / 2 + s * 0.36,
          put: (x, y, _w, _h, out) => out.push({ k: 'icon', key: path, x, y, w, h, name: v.name, size: s * 1.18, color: env.color }),
        });
      }
      case 'canvas':
        return leaf(leafSize, (x, y, w, h, out) => {
          const ops: CanvasOp[] = [];
          v.draw({ v: context(ops) }, { width: w, height: h });
          out.push({ k: 'canvas', key: path, x, y, w, h, ops });
        });
      case 'papergrid':
        return leaf(leafSize, (x, y, w, h, out) => {
          let d = '';
          for (let a = 0; a <= w; a += v.gap) d += `M${a} 0V${h}`;
          for (let b = 0; b <= h; b += v.gap) d += `M0 ${b}H${w}`;
          out.push({ k: 'path', key: path, x, y, w, h, d, stroke: v.color, style: { lineWidth: v.width, lineCap: 'butt', lineJoin: 'miter', dash: [], dashPhase: 0 } });
        });
      case 'button': {
        const inner = this.node(v.label, env, `${path}l`);
        return group(inner, path, () => ({ tap: v.action, disabled: env.disabled, a11y: { role: 'button' } }));
      }
      case 'slider':
        return leaf(
          (w) => [w ?? 100, 30],
          (x, y, w, h, out) => out.push({ k: 'slider', key: path, x, y, w, h, value: v.value, range: v.range, step: v.step, tint: env.tint, onEditing: v.onEditing }),
        );
      case 'mod':
        return this.mod(v.m, v.c, env, path);
      default:
        throw new Error(`Unbekannte Ansicht ${v.$v}`);
    }
  }

  private shape(s: { shape: ShapeSpec; fill?: Color; stroke?: Color; style?: StrokeStyle }, path: string): Node {
    return leaf(
      (w, h) => {
        if (s.shape.$s === 'circle' && (w == null) !== (h == null)) return [w ?? (h as number), h ?? (w as number)];
        return leafSize(w, h);
      },
      (x, y, w, h, out) => {
        const plain = !s.style?.dash.length;
        const r = s.shape.$s;
        const inset = 'inset' in s.shape && s.shape.inset ? s.shape.inset : 0;
        if (plain && (r === 'rect' || r === 'rounded' || r === 'capsule' || r === 'circle')) {
          let [bx, by, bw, bh] = [x + inset, y + inset, Math.max(0, w - 2 * inset), Math.max(0, h - 2 * inset)];
          if (r === 'circle') {
            const d = Math.min(bw, bh);
            [bx, by, bw, bh] = [bx + (bw - d) / 2, by + (bh - d) / 2, d, d];
          }
          const radius = r === 'rect' ? 0 : s.shape.$s === 'rounded' ? Math.min(s.shape.r, bw / 2, bh / 2) : Math.min(bw, bh) / 2;
          const lw = s.stroke ? (s.style?.lineWidth ?? 1) : 0;
          // Linien liegen mittig auf dem Rand, Rahmen in React Native innen.
          out.push({ k: 'box', key: path, x: bx - lw / 2, y: by - lw / 2, w: bw + lw, h: bh + lw, radius: radius + (radius ? lw / 2 : 0), fill: s.fill, stroke: s.stroke, width: lw });
          return;
        }
        const d = svgPath(outline(s.shape, { x: 0, y: 0, width: w, height: h }));
        out.push({ k: 'path', key: path, x, y, w, h, d, fill: s.fill, stroke: s.stroke, style: s.style });
      },
    );
  }

  // -------------------------------------------------------------------------
  // Modifikatoren

  private mod(m: Modifier, c: View, env: Env, path: string): Node {
    if (m.k === 'env') {
      const set = m.set as Partial<Env>;
      return this.node(c, { ...env, ...set, disabled: env.disabled || !!set.disabled }, path);
    }
    if (m.k === 'id') return this.node(c, env, `${path}=${keyOf(m.id)}`);
    const inner = this.node(c, env, m.k === 'over' || m.k === 'under' ? `${path}c` : path);
    const same = { size: inner.size, base: inner.base };
    switch (m.k) {
      case 'frame': {
        const pw = (w: P) => m.w ?? w;
        const ph = (h: P) => m.h ?? h;
        const size = (w: P, h: P): [number, number] => {
          if (m.w != null && m.h != null) return [m.w, m.h];
          const s = inner.size(pw(w), ph(h));
          return [m.w ?? s[0], m.h ?? s[1]];
        };
        return aligned(inner, size, pw, ph, m.align);
      }
      case 'flex': {
        const propose = (p: P, min: P, ideal: P, max: P): P => {
          let v = p ?? ideal;
          if (min != null && v != null && v < min) v = min;
          if (max != null && v != null && v > max) v = max;
          return v;
        };
        const fit = (own: number, p: P, min: P, max: P): number => {
          let r = own;
          if (min != null) r = Math.max(min, p == null ? r : Math.min(r, Math.max(p, min)));
          if (max != null) r = Math.min(max, p == null ? r : Math.max(r, p));
          return r;
        };
        const pw = (w: P) => propose(w, m.minW, m.idealW, m.maxW);
        const ph = (h: P) => propose(h, m.minH, m.idealH, m.maxH);
        const size = (w: P, h: P): [number, number] => {
          const s = inner.size(pw(w), ph(h));
          return [fit(s[0], pw(w), m.minW, m.maxW), fit(s[1], ph(h), m.minH, m.maxH)];
        };
        return aligned(inner, size, pw, ph, m.align);
      }
      case 'pad': {
        const pw = (w: P) => (w == null ? null : Math.max(0, w - m.l - m.r));
        const ph = (h: P) => (h == null ? null : Math.max(0, h - m.t - m.b));
        return memo({
          size: (w, h) => {
            const s = inner.size(pw(w), ph(h));
            return [Math.max(0, s[0] + m.l + m.r), Math.max(0, s[1] + m.t + m.b)];
          },
          base: (w, h) => inner.base(pw(w), ph(h)) + m.t,
          put: (x, y, w, h, out) => inner.put(x + m.l, y + m.t, pw(w), ph(h), out),
        });
      }
      case 'offset':
        return { ...same, put: (x, y, w, h, out) => inner.put(x + m.x, y + m.y, w, h, out) };
      case 'position':
        return memo({
          size: (w, h) => {
            const s = inner.size(w, h);
            return [w ?? s[0], h ?? s[1]];
          },
          base: (w, h) => inner.base(w, h),
          put: (x, y, w, h, out) => {
            const s = inner.size(w, h);
            inner.put(x + m.x - s[0] / 2, y + m.y - s[1] / 2, w, h, out);
          },
        });
      case 'fixed': {
        const pw = (w: P) => (m.h ? null : w);
        const ph = (h: P) => (m.v ? null : h);
        return { size: (w, h) => inner.size(pw(w), ph(h)), base: (w, h) => inner.base(pw(w), ph(h)), put: (x, y, w, h, out) => inner.put(x, y, pw(w), ph(h), out) };
      }
      case 'aspect': {
        const fit = (w: P, h: P): [P, P] => {
          const s = inner.size(null, null);
          const r = m.ratio ?? s[0] / Math.max(1, s[1]);
          if (w == null && h == null) return [s[0], s[0] / r];
          if (h == null) return [w, (w as number) / r];
          if (w == null) return [h * r, h];
          return w / h > r ? [h * r, h] : [w, w / r];
        };
        return { size: (w, h) => inner.size(...fit(w, h)), base: (w, h) => inner.base(...fit(w, h)), put: (x, y, w, h, out) => inner.put(x, y, ...fit(w, h), out) };
      }
      case 'over':
      case 'under': {
        const other = zstack(this.flat(m.other, env, `${path}o`), m.align);
        return {
          ...same,
          put: (x, y, w, h, out) => {
            const [a, b] = inner.size(w, h);
            const second = () => {
              const s = other.size(a, b);
              const dy = m.align.y === 'first' ? 0 : (b - s[1]) * m.align.y;
              other.put(x + (a - s[0]) * m.align.x, y + dy, a, b, out);
            };
            if (m.k === 'under') second();
            inner.put(x, y, w, h, out);
            if (m.k === 'over') second();
          },
        };
      }
      case 'opacity':
        return group(inner, `${path}o`, () => ({ opacity: m.v }));
      case 'clip':
        return group(inner, `${path}c`, (w, h) => ({ clip: m.shape.$s === 'rounded' ? Math.min(m.shape.r, w / 2, h / 2) : m.shape.$s === 'rect' ? 0 : Math.min(w, h) / 2 }));
      case 'rotate':
        return group(inner, `${path}r`, () => ({ rotate: m.a, anchor: m.anchor }));
      case 'scale':
        return m.x === 1 && m.y === 1 ? inner : group(inner, `${path}s`, () => ({ scale: [m.x, m.y], anchor: m.anchor }));
      case 'hit':
        return m.on ? inner : group(inner, `${path}h`, () => ({ passive: true }));
      case 'tap':
        return group(inner, `${path}t`, () => ({ tap: m.f, disabled: env.disabled }));
      case 'drag':
        return group(inner, `${path}d`, () => ({ drag: m.g, disabled: env.disabled }));
      case 'a11y': {
        // Direkt aufeinander folgende Angaben zusammenfassen
        return {
          ...same,
          put: (x, y, w, h, out) => {
            const own: Item[] = [];
            inner.put(x, y, w, h, own);
            const only = own.length === 1 && own[0].k === 'group' ? own[0] : undefined;
            const [a, b] = inner.size(w, h);
            if (only && Math.abs(only.w - a) < 0.01 && Math.abs(only.h - b) < 0.01) {
              only.a11y = { ...only.a11y, ...m.set };
              out.push(only);
            } else out.push({ k: 'group', key: `${path}a`, x, y, w: a, h: b, children: move(own, -x, -y), a11y: m.set });
          },
        };
      }
      case 'change':
      case 'haptic':
      case 'task':
        this.effects.push({ path: `${path}:${m.k}${this.effects.filter((e) => e.path.startsWith(`${path}:${m.k}`)).length}`, m });
        return inner;
    }
  }
}

const isMany = (v: View): boolean =>
  v != null && (typeof v === 'function' || v.$v === 'tuple' || v.$v === 'group' || v.$v === 'each' || v.$v === 'if' || v.$v === 'either' || (v.$v === 'mod' && isMany(v.c)));

const empty = (): Node => ({ size: () => [0, 0], base: () => 0, put: () => {} });
export const move = (items: Item[], dx: number, dy: number): Item[] => {
  if (dx || dy)
    for (const it of items) {
      it.x += dx;
      it.y += dy;
    }
  return items;
};

function group(inner: Node, key: string, props: (w: number, h: number) => Partial<Extract<Item, { k: 'group' }>>): Node {
  return {
    size: inner.size,
    base: inner.base,
    put: (x, y, w, h, out) => {
      const [a, b] = inner.size(w, h);
      const own: Item[] = [];
      inner.put(0, 0, w, h, own);
      out.push({ k: 'group', key, x, y, w: a, h: b, children: own, ...props(a, b) });
    },
  };
}

function aligned(inner: Node, size: Node['size'], pw: (w: P) => P, ph: (h: P) => P, align: Alignment): Node {
  const outer = memo({ size, base: () => 0, put: () => {} }).size;
  const dy = (w: P, h: P) => {
    const b = outer(w, h)[1];
    return align.y === 'first' ? 0 : (b - inner.size(pw(w), ph(h))[1]) * align.y;
  };
  return {
    size: outer,
    base: (w, h) => inner.base(pw(w), ph(h)) + finite(dy(w, h)),
    put: (x, y, w, h, out) => {
      const a = outer(w, h)[0];
      const s = inner.size(pw(w), ph(h));
      inner.put(x + (a - s[0]) * align.x, y + dy(w, h), pw(w), ph(h), out);
    },
  };
}

// ---------------------------------------------------------------------------
// Behälter

interface StackLayout {
  size: [number, number];
  base: number;
  /** Vorschlag und Ort je Kind */
  at: { x: number; y: number; w: P; h: P }[];
}
function stack(list: Node[], axis: 'h' | 'v', align: number | 'first', gap: number | null): Node {
  const H = axis === 'h';
  const gaps = list.slice(1).map((n, i) => gap ?? (n.spacer || list[i].spacer ? 0 : DEFAULT_GAP));
  const gapSum = gaps.reduce((a, b) => a + b, 0);
  const spacerMin = (n: Node) => (n as Node & { min: number }).min;
  const main = (n: Node, p: P, cross: P) => (n.spacer ? (p == null ? spacerMin(n) : Math.max(spacerMin(n), p)) : H ? n.size(p, cross)[0] : n.size(cross, p)[1]);
  const cache = new Map<string, StackLayout>();
  const solve = (w: P, h: P): StackLayout => {
    const key = `${w}|${h}`;
    const hit = cache.get(key);
    if (hit) return hit;
    const total = H ? w : h;
    const cross = H ? h : w;
    const lengths: number[] = [];
    const proposals: P[] = [];
    if (total == null) {
      list.forEach((n, i) => {
        proposals[i] = null;
        lengths[i] = main(n, null, cross);
      });
    } else {
      // Unflexible Kinder zuerst, der Rest teilt sich den übrigen Platz.
      const order = list
        .map((n, i) => {
          const lo = n.spacer ? spacerMin(n) : main(n, 0, cross);
          const hi = n.spacer ? Infinity : main(n, Infinity, cross);
          return { i, flex: hi - lo, spacer: n.spacer ? 1 : 0, lo };
        })
        .sort((a, b) => a.spacer - b.spacer || (a.flex === b.flex ? a.i - b.i : a.flex - b.flex));
      let rest = Math.max(0, total - gapSum);
      let spacers = order.filter((o) => o.spacer).reduce((s, o) => s + o.lo, 0);
      rest = Math.max(0, rest - spacers);
      let count = order.filter((o) => !o.spacer).length;
      for (const o of order) {
        if (o.spacer && spacers >= 0) {
          rest += spacers;
          spacers = -1;
          count = order.filter((q) => q.spacer).length;
        }
        const p = Number.isFinite(rest) ? Math.max(0, rest / count) : Infinity;
        const len = main(list[o.i], p, cross);
        proposals[o.i] = o.spacer ? len : p;
        lengths[o.i] = len;
        rest = Math.max(0, rest - len);
        count--;
      }
    }
    // Querachse
    const cs = list.map((n, i) => (n.spacer ? 0 : H ? n.size(proposals[i], cross)[1] : n.size(cross, proposals[i])[0]));
    let crossSize = 0;
    let bases: number[] = [];
    if (H && align === 'first') {
      bases = list.map((n, i) => (n.spacer ? 0 : n.base(proposals[i], cross)));
      const up = Math.max(0, ...bases);
      const down = Math.max(0, ...cs.map((c, i) => c - bases[i]));
      crossSize = up + down;
      bases = bases.map((b) => up - b);
    } else {
      crossSize = Math.max(0, ...cs);
      bases = cs.map((c) => finite((crossSize - c) * (align as number)));
    }
    let pos = 0;
    const at = list.map((n, i) => {
      const o = H ? { x: pos, y: bases[i], w: proposals[i], h: cross } : { x: bases[i], y: pos, w: cross, h: proposals[i] };
      pos += lengths[i] + (gaps[i] ?? 0);
      return o;
    });
    const size: [number, number] = H ? [pos, crossSize] : [crossSize, pos];
    const real = list.findIndex((n) => !n.spacer);
    let base = size[1];
    if (real >= 0) base = H ? Math.max(...list.map((n, i) => (n.spacer ? 0 : at[i].y + n.base(at[i].w, at[i].h)))) : at[real].y + list[real].base(at[real].w, at[real].h);
    const out = { size, base, at };
    cache.set(key, out);
    return out;
  };
  return {
    size: (w, h) => solve(w, h).size,
    base: (w, h) => solve(w, h).base,
    put: (x, y, w, h, out) => solve(w, h).at.forEach((p, i) => list[i].put(x + p.x, y + p.y, p.w, p.h, out)),
  };
}

function zstack(list: Node[], align: Alignment): Node {
  if (list.length === 1) return list[0];
  const sizes = (w: P, h: P) => list.map((n) => (n.spacer ? ([0, 0] as [number, number]) : n.size(w, h)));
  const size = (w: P, h: P): [number, number] => {
    const s = sizes(w, h);
    return [Math.max(0, ...s.map((a) => a[0])), Math.max(0, ...s.map((a) => a[1]))];
  };
  const dy = (s: [number, number], H: number) => (align.y === 'first' ? 0 : (H - s[1]) * align.y);
  return memo({
    size,
    base: (w, h) => {
      const [, H] = size(w, h);
      return list.length ? list[0].base(w, h) + dy(list[0].size(w, h), H) : 0;
    },
    put: (x, y, w, h, out) => {
      const [W, H] = size(w, h);
      list.forEach((n) => {
        const s = n.size(w, h);
        n.put(x + (W - s[0]) * align.x, y + dy(s, H), w, h, out);
      });
    },
  });
}

function grid(rows: Node[], align: Alignment, hGap: number, vGap: number): Node {
  const cols = Math.max(0, ...rows.map((r) => r.cells?.length ?? 0));
  const solve = (w: P) => {
    const ideal = Array.from({ length: cols }, (_, j) => Math.max(0, ...rows.map((r) => (r.cells?.[j] ? r.cells[j].size(null, null)[0] : 0))));
    const flexible = Array.from({ length: cols }, (_, j) => rows.some((r) => r.cells?.[j] && !Number.isFinite(r.cells[j].size(Infinity, null)[0])));
    let widths = ideal;
    if (w != null && Number.isFinite(w)) {
      const rest = w - hGap * (cols - 1) - ideal.reduce((s, v, j) => s + (flexible[j] ? 0 : v), 0);
      const n = flexible.filter(Boolean).length;
      if (n) widths = ideal.map((v, j) => (flexible[j] ? Math.max(0, rest / n) : v));
      else if (rest < 0) widths = ideal.map((v) => v * ((w - hGap * (cols - 1)) / (w - hGap * (cols - 1) - rest)));
    }
    const total = widths.reduce((s, v) => s + v, 0) + hGap * Math.max(0, cols - 1);
    const heights = rows.map((r) => (r.cells ? Math.max(0, ...r.cells.map((c, j) => c.size(widths[j], null)[1])) : r.size(total, null)[1]));
    return { widths, heights, total, height: heights.reduce((s, v) => s + v, 0) + vGap * Math.max(0, rows.length - 1) };
  };
  return {
    size: (w) => {
      const s = solve(w);
      return [s.total, s.height];
    },
    base: () => 0,
    put: (x, y, w, _h, out) => {
      const s = solve(w);
      let top = y;
      rows.forEach((r, i) => {
        if (!r.cells) r.put(x, top, s.total, s.heights[i], out);
        else {
          let left = x;
          r.cells.forEach((c, j) => {
            const [a, b] = c.size(s.widths[j], s.heights[i]);
            c.put(left + (s.widths[j] - a) * align.x, top + (align.y === 'first' ? 0 : (s.heights[i] - b) * align.y), s.widths[j], s.heights[i], out);
            left += s.widths[j] + hGap;
          });
        }
        top += s.heights[i] + vGap;
      });
    },
  };
}

function lazyGrid(list: Node[], columns: { gap: number | null }[], align: number, gap: number): Node {
  const n = Math.max(1, columns.length);
  const gaps = columns.slice(0, -1).map((c) => c.gap ?? DEFAULT_GAP);
  const gapSum = gaps.reduce((a, b) => a + b, 0);
  const solve = (w: P) => {
    const width = Math.max(10, ((w ?? n * NIL + gapSum) - gapSum) / n);
    const heights: number[] = [];
    list.forEach((c, i) => {
      const r = Math.floor(i / n);
      heights[r] = Math.max(heights[r] ?? 0, finite(c.size(width, null)[1]));
    });
    return { width, heights };
  };
  return {
    size: (w) => {
      const s = solve(w);
      return [s.width * n + gapSum, s.heights.reduce((a, b) => a + b, 0) + gap * Math.max(0, s.heights.length - 1)];
    },
    base: () => 0,
    put: (x, y, w, _h, out) => {
      const s = solve(w);
      const lefts = columns.map((_, j) => x + j * s.width + gaps.slice(0, j).reduce((a, b) => a + b, 0));
      list.forEach((c, i) => {
        const r = Math.floor(i / n);
        const top = y + s.heights.slice(0, r).reduce((a, b) => a + b, 0) + r * gap;
        const [a, b] = c.size(s.width, s.heights[r]);
        void align;
        c.put(lefts[i % n] + (s.width - a) / 2, top + (s.heights[r] - b) / 2, s.width, s.heights[r], out);
      });
    },
  };
}

function flow(list: Node[], gap: number, lineGap: number, centered: boolean): Node {
  const solve = (w: P) => {
    const limit = w ?? Infinity;
    const rows: { items: { n: Node; x: number; p: P; a: number }[]; w: number; a: number; d: number }[] = [{ items: [], w: 0, a: 0, d: 0 }];
    for (const n of list) {
      let p: P = null;
      let s = n.size(null, null);
      if (s[0] > limit) s = n.size((p = limit), null);
      const a = n.base(p, null);
      let r = rows[rows.length - 1];
      let x = r.items.length ? r.w + gap : 0;
      if (x > 0 && x + s[0] > limit + 0.5) {
        rows.push((r = { items: [], w: 0, a: 0, d: 0 }));
        x = 0;
      }
      r.items.push({ n, x, p, a });
      r.w = x + s[0];
      r.a = Math.max(r.a, a);
      r.d = Math.max(r.d, s[1] - a);
    }
    return rows;
  };
  return memo({
    size: (w) => {
      const rows = solve(w);
      return [Math.ceil(Math.max(0, ...rows.map((r) => r.w))), rows.reduce((s, r) => s + r.a + r.d, 0) + lineGap * (rows.length - 1)];
    },
    base: (w) => solve(w)[0].a,
    put(x, y, w, h, out) {
      const rows = solve(w);
      const W = this.size(w, h)[0];
      let top = y;
      for (const r of rows) {
        const off = centered ? (W - r.w) / 2 : 0;
        for (const it of r.items) it.n.put(x + off + it.x, top + r.a - it.a, it.p, null, out);
        top += r.a + r.d + lineGap;
      }
    },
  });
}

// ---------------------------------------------------------------------------
// Text

const BOLDER = { regular: 'bold', medium: 'bold', semibold: 'bold', bold: 'bold', display: 'display' } as const;
export function resolveRun(r: Run, env: { font: EnvPatch['font']; color: Color; tabular?: boolean; strike?: boolean }): LineRun {
  const f = r.font ?? env.font;
  return {
    s: r.s,
    color: r.color ?? env.color,
    strike: r.strike ?? env.strike,
    font: {
      size: f.size,
      weight: r.bold ? BOLDER[f.weight] : f.weight,
      mono: f.design === 'monospaced',
      italic: r.italic,
      tabular: r.tabular || env.tabular,
    },
  };
}

interface Wrapped {
  lines: LineRun[][];
  widths: number[];
  cut: boolean;
}
const scaled = (r: LineRun, k: number): LineRun => (k === 1 ? r : { ...r, font: { ...r.font, size: r.font.size * k } });
const lineWidth = (l: LineRun[]) => l.reduce((s, r) => s + textWidth(r.s, r.font), 0);

/** Zeilenumbruch an Leerzeichen und nach Bindestrichen */
function wrap(runs: LineRun[], width: number, limit: number): Wrapped {
  const lines: LineRun[][] = [[]];
  let used = 0;
  let cut = false;
  const push = (r: LineRun, s: string, w: number) => {
    const line = lines[lines.length - 1];
    const last = line[line.length - 1];
    if (last && last.font === r.font && last.color === r.color) last.s += s;
    else line.push({ ...r, s });
    used += w;
  };
  const newLine = () => {
    lines.push([]);
    used = 0;
  };
  // Wörter können über mehrere Abschnitte gehen, deshalb erst Stücke bilden.
  type Piece = { parts: { r: LineRun; s: string }[]; space: boolean; brk?: boolean };
  const pieces: Piece[] = [];
  for (const r of runs)
    for (const s of r.s.match(/\n| +|[^ \n]*?[-–—](?=[^ \n\d])|[^ \n]+/g) ?? []) {
      if (s === '\n') pieces.push({ parts: [], space: false, brk: true });
      else {
        const space = s[0] === ' ';
        const last = pieces[pieces.length - 1];
        const glue = last && !last.brk && !last.space && !space && last.parts[last.parts.length - 1].r !== r;
        if (glue) last.parts.push({ r, s });
        else pieces.push({ parts: [{ r, s }], space });
      }
    }
  const widthOf = (p: Piece) => p.parts.reduce((a, q) => a + textWidth(q.s, q.r.font), 0);
  pieces.forEach((p, i) => {
    if (p.brk) return newLine();
    const w = widthOf(p);
    if (p.space) {
      const next = pieces[i + 1];
      if (used > 0 && (!next || next.brk || used + w + widthOf(next) <= width + 0.01)) for (const q of p.parts) push(q.r, q.s, textWidth(q.s, q.r.font));
      else if (used > 0) newLine();
      return;
    }
    if (used > 0 && used + w > width + 0.01) newLine();
    if (w > width + 0.01) {
      // Zu langes Wort zeichenweise trennen
      for (const q of p.parts)
        for (const ch of iter(q.s)) {
          const cw = textWidth(ch, q.r.font);
          if (used > 0 && used + cw > width + 0.01) newLine();
          push(q.r, ch, cw);
          if (Number.isFinite(width)) cut = true;
        }
    } else for (const q of p.parts) push(q.r, q.s, textWidth(q.s, q.r.font));
  });
  if (lines.length > limit) {
    cut = true;
    lines.length = Math.max(1, limit);
    const last = lines[lines.length - 1];
    const end = last[last.length - 1];
    if (end) {
      while (last.length && lineWidth(last) + textWidth('…', end.font) > width) {
        const r = last[last.length - 1];
        if (r.s.length > 1) r.s = r.s.slice(0, -1);
        else if (last.length > 1) last.pop();
        else break;
      }
      last[last.length - 1].s = `${last[last.length - 1].s.trimEnd()}…`;
    }
  }
  return { lines, widths: lines.map(lineWidth), cut };
}

function textNode(raw: Run[], env: Env, path: string): Node {
  const runs = raw.map((r) => resolveRun(r, env));
  const cache = new Map<string, { t: Wrapped; w: number; h: number; lineH: number; base: number }>();
  const solve = (w: P, h: P) => {
    const key = `${w}|${h}`;
    let hit = cache.get(key);
    if (hit) return hit;
    for (let k = 1; ; k = Math.max(env.minScale, k - 0.04)) {
      const rs = runs.map((r) => scaled(r, k));
      const lineH = Math.max(...rs.map((r) => lineHeight(r.font)));
      let limit = env.lineLimit ?? Infinity;
      if (h != null && Number.isFinite(h)) limit = Math.min(limit, Math.max(1, Math.floor((h + env.lineSpacing + 1) / (lineH + env.lineSpacing))));
      const t = wrap(rs, w ?? Infinity, limit);
      hit = {
        t,
        lineH,
        w: Math.ceil(Math.max(0, ...t.widths) * 2) / 2,
        h: t.lines.length * lineH + (t.lines.length - 1) * env.lineSpacing,
        base: Math.max(...rs.map((r) => ascent(r.font))),
      };
      if (!t.cut || k <= env.minScale) break;
    }
    cache.set(key, hit);
    return hit;
  };
  return {
    size: (w, h) => {
      const s = solve(w, h);
      return [s.w, s.h];
    },
    base: (w, h) => solve(w, h).base,
    put: (x, y, w, h, out) => {
      const s = solve(w, h);
      out.push({ k: 'text', key: path, x, y, w: s.w, h: s.h, lines: s.t.lines, lineH: s.lineH, gap: env.lineSpacing, align: env.align });
    },
  };
}

function mathNode(v: { text: string; size: number; bold: boolean; centered: boolean }, env: Env, path: string): Node {
  const solve = (w: P) => layoutMath(v.text, w ?? Infinity, { size: v.size, bold: v.bold, centered: v.centered });
  return memo({
    size: (w) => {
      const m = solve(w);
      return [m.width, m.height];
    },
    base: (w) => solve(w).baseline,
    put: (x, y, w, _h, out) => {
      const m = solve(w);
      const inner: Item = { k: 'math', key: path, x: 0, y: 0, w: m.width, h: m.height, items: m.items, color: env.color };
      out.push({ k: 'group', key: `${path}m`, x, y, w: m.width, h: m.height, children: [inner], a11y: { label: spokenMath(v.text, lang() === 'english'), children: 'ignore' } });
    },
  });
}

/** Größe eines Textes auf der Zeichenfläche */
export function measureText(text: { runs: Run[] }, box?: { width: number }) {
  const [width, height] = textNode(text.runs, BASE_ENV, '').size(box && Number.isFinite(box.width) ? box.width : null, null);
  return { width, height };
}

/** Zeilen eines Textes auf der Zeichenfläche */
export function canvasText(text: { runs: Run[] }, width?: number) {
  const runs = text.runs.map((r) => resolveRun(r, BASE_ENV));
  const lineH = Math.max(...runs.map((r) => lineHeight(r.font)));
  const t = wrap(runs, width ?? Infinity, Infinity);
  return { lines: t.lines, widths: t.widths, advances: t.lines.map((l) => l.map((r) => textWidth(r.s, r.font))), lineH, ascent: Math.max(...runs.map((r) => ascent(r.font))) };
}
