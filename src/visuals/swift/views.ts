/** Bauanleitungen der Ansichten (SwiftUI-Teilmenge), die layout.ts anordnet. */
import { color as C, type Color, type Context, paths, type Path, type Rect, type Size, type StrokeStyle, strokeStyle } from './graphics';
import type { Weight } from './metrics';
import { call, iter, type Any, type BindingValue } from './values';

/** Schriftwunsch; fehlende Angaben kommen von außen. */
export interface FontSpec {
  size: number;
  weight: Weight;
  design?: 'monospaced' | 'rounded' | 'serif' | 'default';
}
export interface Run {
  s: string;
  font?: FontSpec;
  color?: Color;
  tabular?: boolean;
  italic?: boolean;
  bold?: boolean;
  strike?: boolean;
}
/** x/y als Anteil 0…1, `first` = Grundlinie der ersten Zeile */
export interface Alignment {
  x: number;
  y: number | 'first';
}
export interface A11y {
  label?: string;
  value?: string;
  hint?: string;
  hidden?: boolean;
  selected?: boolean;
  /** ignore/combine: ein Element, contain: Kinder einzeln */
  children?: 'ignore' | 'combine' | 'contain';
  role?: 'button' | 'image' | 'header' | 'adjustable';
  adjust?: (direction: Any) => void;
  action?: () => void;
}

export type ShapeSpec =
  | { $s: 'rect' | 'capsule' | 'circle' | 'ellipse'; inset?: number }
  | { $s: 'rounded'; r: number; inset?: number }
  | { $s: 'path'; path: Path }
  | { $s: 'custom'; value: Any };

export type View =
  | null
  | { $v: 'tuple' | 'group'; c: View[] }
  | { $v: 'if'; c: View }
  | { $v: 'either'; i: 0 | 1; c: View }
  | { $v: 'each'; items: Any[]; id: (x: Any) => Any; content: (x: Any) => View }
  | { $v: 'h' | 'v'; align: number | 'first'; gap: number | null; c: View }
  | { $v: 'z'; align: Alignment; c: View }
  | { $v: 'grid'; align: Alignment; hGap: number | null; vGap: number | null; c: View }
  | { $v: 'row'; c: View }
  | { $v: 'lazygrid'; columns: { gap: number | null }[]; align: number; gap: number | null; c: View }
  | { $v: 'flow'; gap: number; lineGap: number; centered: boolean; c: View }
  | { $v: 'fits'; c: View }
  | { $v: 'geometry'; content: (g: { size: Size }) => View }
  | { $v: 'text'; runs: Run[] }
  | { $v: 'math'; text: string; size: number; bold: boolean; centered: boolean }
  | { $v: 'color'; color: Color }
  | { $v: 'shape'; shape: ShapeSpec; fill?: Color; stroke?: Color; style?: StrokeStyle }
  | { $v: 'spacer'; min: number | null }
  | { $v: 'divider' }
  | { $v: 'empty' }
  | { $v: 'icon'; name: string }
  | { $v: 'canvas'; draw: (ref: { v: Context }, size: Size) => void }
  | { $v: 'papergrid'; gap: number; color: Color; width: number }
  | { $v: 'button'; action: () => void; label: View }
  | { $v: 'slider'; value: BindingValue; range: [number, number]; step: number; onEditing?: (editing: boolean) => void }
  | { $v: 'mod'; m: Modifier; c: View }
  | Any;

export type Modifier =
  | { k: 'frame'; w: number | null; h: number | null; align: Alignment }
  | { k: 'flex'; minW: number | null; idealW: number | null; maxW: number | null; minH: number | null; idealH: number | null; maxH: number | null; align: Alignment }
  | { k: 'pad'; t: number; l: number; b: number; r: number }
  | { k: 'offset' | 'position'; x: number; y: number }
  | { k: 'fixed'; h: boolean; v: boolean }
  | { k: 'over' | 'under'; other: View; align: Alignment }
  | { k: 'env'; set: Partial<EnvPatch> }
  | { k: 'opacity'; v: number }
  | { k: 'clip'; shape: ShapeSpec }
  | { k: 'rotate'; a: number; anchor: { x: number; y: number } }
  | { k: 'scale'; x: number; y: number; anchor: { x: number; y: number } }
  | { k: 'aspect'; ratio: number | null }
  | { k: 'tap'; f: () => void }
  | { k: 'drag'; g: Drag }
  | { k: 'a11y'; set: A11y }
  | { k: 'change'; value: Any; initial: boolean; f: (a: Any, b: Any) => void }
  | { k: 'haptic'; kind: string | ((a: Any, b: Any) => Any); value: Any; when?: (a: Any, b: Any) => boolean }
  | { k: 'task'; id: Any; f: () => Promise<void> }
  | { k: 'id'; id: Any }
  | { k: 'hit'; on: boolean };

export interface EnvPatch {
  font: FontSpec;
  color: Color;
  lineLimit: number | null;
  minScale: number;
  tabular: boolean;
  align: number;
  lineSpacing: number;
  tint: Color;
  strike: boolean;
  disabled: boolean;
}
export interface Drag {
  min: number;
  changed?: (v: { location: { x: number; y: number }; startLocation: { x: number; y: number }; translation: Size }) => void;
  ended?: (v: Any) => void;
}

const mod = (c: View, m: Modifier): View => ({ $v: 'mod', m, c });
const env = (c: View, set: Partial<EnvPatch>) => mod(c, { k: 'env', set });
const CENTER: Alignment = { x: 0.5, y: 0.5 };

export const alignments = {
  h: (x: number) => x,
  leading: { x: 0, y: 0.5 },
  trailing: { x: 1, y: 0.5 },
  center: CENTER,
  top: { x: 0.5, y: 0 },
  bottom: { x: 0.5, y: 1 },
  topLeading: { x: 0, y: 0 },
  topTrailing: { x: 1, y: 0 },
  bottomLeading: { x: 0, y: 1 },
  bottomTrailing: { x: 1, y: 1 },
} as const;

const isText = (v: Any): v is { $v: 'text'; runs: Run[] } => v?.$v === 'text';
const runs = (t: Any, patch: (r: Run) => Run) => ({ $v: 'text', runs: t.runs.map(patch) });
const weightOf = (w: Weight | undefined): Weight => w ?? 'regular';

/** `**fett**` und `*kursiv*` in festen Texten (LocalizedStringKey) */
function markdown(s: string): Run[] {
  if (!s.includes('*')) return [{ s }];
  const out: Run[] = [];
  for (const m of s.matchAll(/\*\*(.+?)\*\*|\*(\S(?:.*?\S)?)\*|([^*]+|\*)/gs)) {
    if (m[1]) out.push({ s: m[1], bold: true });
    else if (m[2]) out.push({ s: m[2], italic: true });
    else out.push({ s: m[3] });
  }
  return out;
}

export function shapeOf(s: Any): ShapeSpec {
  if (s?.$s) return s;
  if (s && 'prev' in s && 'seg' in s) return { $s: 'path', path: s };
  return { $s: 'custom', value: s };
}
const paint = (p: Any): Color => (p && 'c' in p && 'a' in p ? p : C.primary);
/** Eine Farbe als Ansicht */
export const asView = (v: Any): View => (v && typeof v === 'object' && 'c' in v && 'a' in v && !v.$v ? { $v: 'color', color: v } : v?.$s || (v && 'seg' in v) ? { $v: 'shape', shape: shapeOf(v), fill: C.primary } : v);

type Edge = 'top' | 'leading' | 'bottom' | 'trailing' | 'horizontal' | 'vertical' | 'all';

export const v = {
  // ViewBuilder
  block: (...c: View[]): View => (c.length === 1 ? c[0] : { $v: 'tuple', c }),
  maybe: (c: View): View => ({ $v: 'if', c }),
  either: (i: 0 | 1, c: View): View => ({ $v: 'either', i, c }),
  group: (content: () => View): View => ({ $v: 'group', c: [content()] }),
  each: (data: Any, id: ((x: Any) => Any) | undefined, content: (x: Any) => View): View => ({ $v: 'each', items: iter(data), id: id ?? ((x) => x?.id ?? x), content: (x: Any) => call(content, x) }),

  // Behälter
  hstack: (align: number | 'first' | undefined, gap: number | null | undefined, content: () => View): View => ({ $v: 'h', align: align ?? 0.5, gap: gap ?? null, c: content() }),
  vstack: (align: number | undefined, gap: number | null | undefined, content: () => View): View => ({ $v: 'v', align: align ?? 0.5, gap: gap ?? null, c: content() }),
  zstack: (align: Alignment | undefined, content: () => View): View => ({ $v: 'z', align: align ?? CENTER, c: content() }),
  grid: (align: Alignment | undefined, hGap: number | null | undefined, vGap: number | null | undefined, content: () => View): View => ({ $v: 'grid', align: align ?? CENTER, hGap: hGap ?? null, vGap: vGap ?? null, c: content() }),
  gridRow: (_align: Any, content: () => View): View => ({ $v: 'row', c: content() }),
  gridItem: (_size: Any, gap?: number | null) => ({ gap: gap ?? null }),
  lazyGrid: (columns: { gap: number | null }[], align: number | undefined, gap: number | null | undefined, _pinned: Any, content: () => View): View => ({ $v: 'lazygrid', columns, align: align ?? 0.5, gap: gap ?? null, c: content() }),
  flowLayout: (gap = 5, lineGap = 8, centered = false) => ({ gap, lineGap, centered }),
  layout: (l: { gap: number; lineGap: number; centered: boolean }, content: () => View): View => ({ $v: 'flow', ...l, c: content() }),
  fits: (_axes: Any, content: () => View): View => ({ $v: 'fits', c: content() }),
  geometry: (content: (g: { size: Size }) => View): View => ({ $v: 'geometry', content }),

  // Inhalte
  text: (s: string): View => ({ $v: 'text', runs: [{ s: String(s) }] }),
  /** Aus festem Text mit einfacher Auszeichnung */
  label: (s: string): View => ({ $v: 'text', runs: markdown(String(s)) }),
  attributed: (r: Run[]): View => ({ $v: 'text', runs: r }),
  joinText: (a: Any, b: Any): View => ({ $v: 'text', runs: [...a.runs, ...b.runs] }),
  math: (text: string, size = 17, bold = false, align = 0): View => ({ $v: 'math', text, size, bold, centered: align === 0.5 }),
  iconLabel: (title: string, icon: string): View => ({ $v: 'h', align: 0.5, gap: 6, c: { $v: 'tuple', c: [{ $v: 'icon', name: icon }, { $v: 'text', runs: markdown(title) }] } }),
  icon: (name: string): View => ({ $v: 'icon', name }),
  spacer: (min: number | null = null): View => ({ $v: 'spacer', min }),
  divider: (): View => ({ $v: 'divider' }),
  empty: (): View => ({ $v: 'empty' }),
  canvas: (_opaque: Any, _mode: Any, _async: Any, draw: (ref: { v: Context }, size: Size) => void): View => ({ $v: 'canvas', draw }),
  paperGrid: (gap = 22, color: Color = C.gridLine, width = 1): View => ({ $v: 'papergrid', gap, color, width }),
  button: (action: () => void, label: () => View): View => ({ $v: 'button', action, label: label() }),
  textButton: (title: string, action: () => void): View => ({ $v: 'button', action, label: { $v: 'text', runs: markdown(title) } }),
  slider: (value: BindingValue, range: Any, step = 0, onEditing?: (e: boolean) => void): View => ({ $v: 'slider', value, range: [range.lowerBound, range.upperBound], step, onEditing }),

  // Formen
  rounded: (r: number): ShapeSpec => ({ $s: 'rounded', r }),
  capsule: (): ShapeSpec => ({ $s: 'capsule' }),
  circle: (): ShapeSpec => ({ $s: 'circle' }),
  ellipse: (): ShapeSpec => ({ $s: 'ellipse' }),
  rectangle: (): ShapeSpec => ({ $s: 'rect' }),
  fill: (s: Any, p: Any): View => ({ $v: 'shape', shape: shapeOf(s), fill: paint(p) }),
  stroke: (s: Any, p: Any, style: StrokeStyle | number = 1): View => ({ $v: 'shape', shape: shapeOf(s), stroke: paint(p), style: typeof style === 'number' ? strokeStyle(style) : style }),
  strokeBorder: (s: Any, p: Any, width = 1): View => ({ $v: 'shape', shape: { ...shapeOf(s), inset: width / 2 } as ShapeSpec, stroke: paint(p), style: strokeStyle(width) }),
  shapePath: (s: Any, r: Rect) => outline(shapeOf(s), r),

  // Schrift und Farbe
  font: (c: Any, f: FontSpec | null): View => (!f ? c : isText(c) ? runs(c, (r) => ({ ...r, font: r.font ?? f })) : env(c, { font: f })),
  fontWeight: (c: Any, w: Weight): View => (isText(c) ? runs(c, (r) => ({ ...r, font: r.font ? { ...r.font, weight: w } : r.font, bold: w === 'bold' || w === 'semibold' })) : c),
  color: (c: Any, p: Any): View => (p == null ? c : isText(c) ? runs(c, (r) => ({ ...r, color: r.color ?? paint(p) })) : env(c, { color: paint(p) })),
  italic: (c: Any): View => (isText(c) ? runs(c, (r) => ({ ...r, italic: true })) : c),
  tabular: (c: Any): View => (isText(c) ? runs(c, (r) => ({ ...r, tabular: true })) : env(c, { tabular: true })),
  strike: (c: Any, on = true): View => (isText(c) ? runs(c, (r) => ({ ...r, strike: on })) : env(c, { strike: on })),
  lineLimit: (c: View, n: number | null): View => env(c, { lineLimit: n }),
  minScale: (c: View, n: number): View => env(c, { minScale: n }),
  textAlign: (c: View, x: number): View => env(c, { align: x }),
  lineSpacing: (c: View, n: number): View => env(c, { lineSpacing: n }),
  tint: (c: View, p: Color): View => env(c, { tint: p }),
  disabled: (c: View, on: boolean): View => (on ? env(c, { disabled: true }) : env(c, {})),

  // Maße
  frame: (c: View, w?: number | null, h?: number | null, align: Alignment = CENTER): View => mod(c, { k: 'frame', w: w ?? null, h: h ?? null, align }),
  flex: (c: View, minW?: Any, idealW?: Any, maxW?: Any, minH?: Any, idealH?: Any, maxH?: Any, align: Alignment = CENTER): View =>
    mod(c, { k: 'flex', minW: minW ?? null, idealW: idealW ?? null, maxW: maxW ?? null, minH: minH ?? null, idealH: idealH ?? null, maxH: maxH ?? null, align }),
  padAll: (c: View, n: number): View => mod(c, { k: 'pad', t: n, l: n, b: n, r: n }),
  pad: (c: View, edges: Edge | Edge[] = 'all', n: number | null = 16): View => {
    const list = Array.isArray(edges) ? edges : [edges];
    const d = n ?? 16;
    const on = (...e: Edge[]) => (list.some((x) => x === 'all' || e.includes(x)) ? d : 0);
    return mod(c, { k: 'pad', t: on('top', 'vertical'), b: on('bottom', 'vertical'), l: on('leading', 'horizontal'), r: on('trailing', 'horizontal') });
  },
  offset: (c: View, x = 0, y = 0): View => mod(c, { k: 'offset', x, y }),
  offsetSize: (c: View, s: Size): View => mod(c, { k: 'offset', x: s.width, y: s.height }),
  position: (c: View, p: { x: number; y: number }): View => mod(c, { k: 'position', x: p.x, y: p.y }),
  fixed: (c: View, h = true, vertical = true): View => mod(c, { k: 'fixed', h, v: vertical }),
  aspect: (c: View, ratio: number | null): View => mod(c, { k: 'aspect', ratio: ratio ?? null }),

  // Ebenen
  background: (c: View, other: Any, align: Alignment = CENTER): View => mod(c, { k: 'under', other: asView(other), align }),
  overlay: (c: View, other: Any, align: Alignment = CENTER): View => mod(c, { k: 'over', other: asView(other), align }),
  backgroundOf: (c: View, align: Alignment = CENTER, content: () => View): View => mod(c, { k: 'under', other: asView(content()), align }),
  overlayOf: (c: View, align: Alignment = CENTER, content: () => View): View => mod(c, { k: 'over', other: asView(content()), align }),
  opacity: (c: View, n: number): View => mod(c, { k: 'opacity', v: n }),
  clip: (c: View, s: Any): View => mod(c, { k: 'clip', shape: shapeOf(s) }),
  corner: (c: View, r: number): View => mod(c, { k: 'clip', shape: { $s: 'rounded', r } }),
  rotate: (c: View, a: number, anchor = { x: 0.5, y: 0.5 }): View => mod(c, { k: 'rotate', a, anchor }),
  scale: (c: View, s: number, anchor = { x: 0.5, y: 0.5 }): View => mod(c, { k: 'scale', x: s, y: s, anchor }),
  scaleXY: (c: View, x = 1, y = 1, anchor = { x: 0.5, y: 0.5 }): View => mod(c, { k: 'scale', x, y, anchor }),
  /** Ohne Wirkung auf Android (Animationen, Schatten, Trefferflächen) */
  same: (c: View): View => c,

  // Bedienung
  hit: (c: View, on: boolean): View => mod(c, { k: 'hit', on }),
  tap: (c: View, _count: Any, f: () => void): View => mod(c, { k: 'tap', f }),
  tapAt: (c: View, _count: Any, _space: Any, f: (p: { x: number; y: number }) => void): View => mod(c, { k: 'drag', g: { min: -1, ended: (g) => f(g.location) } }),
  gesture: (c: View, g: Drag): View => mod(c, { k: 'drag', g }),
  drag: (min: number | undefined): Drag => ({ min: min ?? 10 }),
  dragChanged: (g: Drag, f: Any): Drag => ({ ...g, changed: f }),
  dragEnded: (g: Drag, f: Any): Drag => ({ ...g, ended: f }),
  change: (c: View, value: Any, initial: boolean | undefined, f: Any): View =>
    mod(c, { k: 'change', value, initial: !!initial, f: (a, b) => (f.length ? f(a, b) : f()) }),
  haptic: (c: View, kind: Any, value: Any): View => mod(c, { k: 'haptic', kind, value }),
  hapticWhen: (c: View, kind: Any, value: Any, when: Any): View => mod(c, { k: 'haptic', kind, value, when: when ?? undefined }),
  task: (c: View, id: Any, f: Any): View => mod(c, { k: 'task', id, f }),
  id: (c: View, id: Any): View => mod(c, { k: 'id', id }),

  // Bedienungshilfen
  a11yChildren: (c: View, children: A11y['children'] = 'ignore'): View => mod(c, { k: 'a11y', set: { children } }),
  a11yLabel: (c: View, s: Any): View => mod(c, { k: 'a11y', set: { label: plain(s) } }),
  a11yValue: (c: View, s: Any): View => mod(c, { k: 'a11y', set: { value: plain(s) } }),
  a11yHint: (c: View, s: Any): View => mod(c, { k: 'a11y', set: { hint: plain(s) } }),
  a11yHidden: (c: View, on = true): View => mod(c, { k: 'a11y', set: { hidden: on } }),
  a11yTraits: (c: View, t: Any): View => {
    const list = iter(Array.isArray(t) ? t : t == null ? [] : [t]);
    return mod(c, { k: 'a11y', set: { ...(list.includes('selected') ? { selected: true } : {}), ...(list.includes('button') ? { role: 'button' as const } : list.includes('image') ? { role: 'image' as const } : {}) } });
  },
  a11yAdjust: (c: View, f: Any): View => mod(c, { k: 'a11y', set: { role: 'adjustable', adjust: f } }),
  a11yAction: (c: View, _kind: Any, f: Any): View => mod(c, { k: 'a11y', set: { action: f } }),
};
const plain = (s: Any): string => (typeof s === 'string' ? s.replace(/\*\*/g, '') : isText(s) ? s.runs.map((r) => r.s).join('') : String(s ?? ''));

export const appFont = (size: number, weight?: Weight): FontSpec => ({ size, weight: weightOf(weight) });
export const systemFont = (size: number, weight?: Weight, design?: FontSpec['design']): FontSpec => ({ size, weight: weightOf(weight), design });

/** Umriss einer Form in einem Rechteck */
export function outline(s: ShapeSpec, r0: Rect): Path {
  const inset = 'inset' in s && s.inset ? s.inset : 0;
  const r = { x: r0.x + inset, y: r0.y + inset, width: Math.max(0, r0.width - 2 * inset), height: Math.max(0, r0.height - 2 * inset) };
  const e = paths.empty();
  switch (s.$s) {
    case 'rect':
      return paths.rect(e, r);
    case 'rounded':
      return paths.rounded(e, r, Math.max(0, s.r - inset));
    case 'capsule':
      return paths.rounded(e, r, Math.min(r.width, r.height) / 2);
    case 'circle': {
      const d = Math.min(r.width, r.height);
      return paths.ellipse(e, { x: r.x + (r.width - d) / 2, y: r.y + (r.height - d) / 2, width: d, height: d });
    }
    case 'ellipse':
      return paths.ellipse(e, r);
    case 'path':
      return s.path;
    case 'custom':
      return s.value.$t.path(s.value, r);
  }
}
