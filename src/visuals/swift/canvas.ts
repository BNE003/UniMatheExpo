/**
 * Wandelt die Zeichenbefehle einer Zeichenfläche in SVG-Teile um und fasst dabei zusammen, was sich
 * zusammenfassen lässt: Einige Grafiken zeichnen Tausende kleiner Flächen, und jedes Teil ist auf Android
 * eine eigene native Ansicht.
 *
 * - Füllung und Rand derselben Form werden ein Teil.
 * - Gleichfarbige Formen werden ein Pfad, auch wenn andere dazwischen gezeichnet wurden – aber nur, wenn
 *   das Bild gleich bleibt: Keine später gezeichnete Form anderer Farbe darf darunterliegen, und
 *   durchscheinende Formen dürfen sich im selben Pfad nicht überdecken (dort würde es sonst zu hell).
 */
import { IDENTITY, paths, svgPath, type CanvasOp } from './graphics';
import { canvasText } from './layout';
import type { Font } from './metrics';
import { colorValue } from './palette';

interface Common {
  /** Matrix für `transform`, fehlt bei der Einheitsmatrix */
  m?: number[];
  opacity?: number;
  /** Beschneidungen, innerste zuerst */
  clips?: { d: string; evenOdd: boolean }[];
}
export type Mark = Common &
  (
    | { k: 'fill'; d: string; color: string; evenOdd: boolean; stroke?: { color: string; width: number; cap: string; join: string } }
    | { k: 'stroke'; d: string; color: string; width: number; cap: string; join: string; dash?: number[] }
    | { k: 'text'; words: { s: string; x: number; y: number; font: Font; color: string }[] }
  );

const EVERYWHERE = 'M-9999-9999H9999V9999H-9999Z';

/** Belegte Flächen im Raster, um überdeckende Formen schnell zu finden */
const CELL = 12;
interface Box {
  l: number;
  t: number;
  r: number;
  b: number;
}
interface Piece extends Box {
  mark: number;
  style: string;
}
class Occupied {
  private cells = new Map<number, Piece[]>();
  private large: Piece[] = [];
  private keys(p: Box): number[] | null {
    const [l, t, r, b] = [Math.floor(p.l / CELL), Math.floor(p.t / CELL), Math.floor(p.r / CELL), Math.floor(p.b / CELL)];
    if (!((r - l + 1) * (b - t + 1) <= 64)) return null;
    const out: number[] = [];
    for (let x = l; x <= r; x++) for (let y = t; y <= b; y++) out.push(x * 4096 + y);
    return out;
  }
  add(p: Piece) {
    const keys = this.keys(p);
    if (!keys) this.large.push(p);
    else
      for (const k of keys) {
        const list = this.cells.get(k);
        if (list) list.push(p);
        else this.cells.set(k, [p]);
      }
  }
  /** Ruft `f` für jedes Stück auf, das `p` überdeckt (ein halber Punkt Überstand zählt nicht). */
  hits(p: Box, f: (q: Piece) => void) {
    const test = (q: Piece) => q.l < p.r - 0.5 && q.r > p.l + 0.5 && q.t < p.b - 0.5 && q.b > p.t + 0.5 && f(q);
    this.large.forEach(test);
    const keys = this.keys(p);
    if (keys) for (const k of keys) this.cells.get(k)?.forEach(test);
    else for (const list of this.cells.values()) list.forEach(test);
  }
}

export function canvasMarks(ops: CanvasOp[], scheme: 'light' | 'dark'): Mark[] {
  const out: Mark[] = [];
  /** Teilpfade je Teil, erst am Ende verbunden */
  const parts: string[][] = [];
  const occupied = new Occupied();
  const byStyle = new Map<string, number[]>();
  const clipIds = new Map<unknown, number>();
  /** Alles bis hierher bleibt unangetastet (nach gedrehten oder verschobenen Teilen, deren Lage hier nicht bekannt ist). */
  let floor = -1;
  /** Zuletzt angelegtes Teil, solange es aus einer einzigen Form besteht */
  let last: { d: string; op: CanvasOp; piece?: Piece } | null = null;
  /** Teile mit Rand oder gemischter Farbe nehmen nichts mehr auf. */
  const sealed = new Set<number>();
  const seal = (piece: Piece | undefined, reach: number) => {
    sealed.add(out.length - 1);
    if (!piece) return;
    piece.style = '';
    if (reach) occupied.add({ l: piece.l - reach, t: piece.t - reach, r: piece.r + reach, b: piece.b + reach, mark: piece.mark, style: '' });
  };
  const barrier = () => (floor = out.length - 1);

  for (const op of ops) {
    if (op.k === 'text') {
      last = null;
      out.push(textMark(op, scheme));
      parts.push([]);
      barrier();
      continue;
    }
    let color = colorValue(op.color, scheme);
    const d = svgPath(op.path);
    if (color === 'transparent' || !d) continue;

    // Dieselbe Form noch einmal: Farbe übereinanderlegen oder Rand ergänzen
    const top = out.length - 1;
    const mark = out[top];
    if (last && last.d === d && mark.k === 'fill' && !mark.stroke && parts[top].length === 1 && last.op.m === op.m && last.op.clip === op.clip && last.op.opacity === op.opacity) {
      if (op.k === 'stroke' && !op.style.dash.length && op.opacity === 1) {
        mark.stroke = { color, width: op.style.lineWidth, cap: op.style.lineCap, join: op.style.lineJoin };
        seal(last.piece, op.style.lineWidth);
        last = null;
        continue;
      }
      if (op.k === 'fill' && mark.color.startsWith('rgb(') && op.opacity === 1 && op.evenOdd === mark.evenOdd) {
        color = blend(mark.color, color);
        mark.color = color;
        seal(last.piece, 0);
        continue;
      }
    }

    const pen = op.k === 'stroke' ? op.style : null;
    if (op.m !== IDENTITY) {
      push(op, d, color);
      barrier();
      continue;
    }
    if (!clipIds.has(op.clip)) clipIds.set(op.clip, clipIds.size);
    const style: string = [op.k, color, op.opacity, clipIds.get(op.clip), pen ? [pen.lineWidth, pen.lineCap, pen.lineJoin, pen.dash.join(' ')].join() : op.k === 'fill' && op.evenOdd].join('|');
    const rect = paths.bounds(op.path);
    const reach = pen ? pen.lineWidth * (pen.lineJoin === 'miter' ? 1.5 : 0.5) + 0.5 : 0;
    const box: Box = { l: rect.x - reach, t: rect.y - reach, r: rect.x + rect.width + reach, b: rect.y + rect.height + reach };
    const solid = color.startsWith('rgb(') && op.opacity === 1;
    let blocked = floor;
    const taken = new Set<number>();
    const known = byStyle.get(style);
    if (known && known[known.length - 1] > floor && !(op.k === 'fill' && op.evenOdd))
      occupied.hits(box, (q) => {
        if (q.style !== style) blocked = Math.max(blocked, q.mark);
        else if (!solid) taken.add(q.mark);
      });
    else blocked = out.length;
    const home = known?.find((i) => i > blocked && !taken.has(i) && !sealed.has(i));
    if (home !== undefined) {
      parts[home].push(d);
      occupied.add({ ...box, mark: home, style });
      last = null;
      continue;
    }
    push(op, d, color);
    if (known) known.push(out.length - 1);
    else byStyle.set(style, [out.length - 1]);
    const piece: Piece = { ...box, mark: out.length - 1, style };
    occupied.add(piece);
    last = { d, op, piece };
  }
  out.forEach((mark, i) => {
    if (mark.k !== 'text' && parts[i].length > 1) mark.d = parts[i].join('');
  });
  return out;

  function push(op: Exclude<CanvasOp, { k: 'text' }>, d: string, color: string) {
    if (op.k === 'fill') out.push({ k: 'fill', d, color, evenOdd: op.evenOdd, ...common(op) });
    else {
      const s = op.style;
      out.push({ k: 'stroke', d, color, width: s.lineWidth, cap: s.lineCap, join: s.lineJoin, dash: s.dash.length ? [...s.dash] : undefined, ...common(op) });
    }
    parts.push([d]);
    last = { d, op };
  }
}

const channels = (color: string) => color.match(/[\d.]+/g)!.map(Number);
/** Durchscheinende Farbe auf deckendem Grund */
function blend(under: string, over: string): string {
  const [a, b] = [channels(under), channels(over)];
  const alpha = b[3] ?? 1;
  return `rgb(${[0, 1, 2].map((i) => Math.round(a[i] * (1 - alpha) + b[i] * alpha)).join(', ')})`;
}

function textMark(op: Extract<CanvasOp, { k: 'text' }>, scheme: 'light' | 'dark'): Mark {
  const c = canvasText(op.text, op.box?.width);
  const w = Math.max(0, ...c.widths);
  const h = c.lines.length * c.lineH;
  const words = c.lines.flatMap((line, i) => {
    let x = op.at.x - w * op.anchor.x + (w - c.widths[i]) * op.anchor.x;
    const y = op.at.y - h * op.anchor.y + i * c.lineH + c.ascent;
    return line.map((r, k) => {
      const word = { s: r.s, x, y, font: r.font, color: colorValue(r.color, scheme) };
      x += c.advances[i][k];
      return word;
    });
  });
  return { k: 'text', words, ...common(op) };
}

function common(op: CanvasOp): Common {
  const clips: Common['clips'] = [];
  for (let c = op.clip; c; c = c.next) clips.push({ d: (c.inverse ? EVERYWHERE : '') + svgPath(c.path), evenOdd: c.inverse || c.evenOdd });
  return { m: op.m === IDENTITY ? undefined : [...op.m], opacity: op.opacity < 1 ? op.opacity : undefined, clips: clips.length ? clips : undefined };
}
