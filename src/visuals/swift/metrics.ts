/** Textbreiten aus den Schriftdateien (fontMetrics.json, erzeugt mit `npm run build-font-metrics`). */
import data from './fontMetrics.json';

export type Weight = 'regular' | 'medium' | 'semibold' | 'bold' | 'display';
interface Metrics {
  ascent: number;
  descent: number;
  widths: Map<number, number>;
  /** Kerning: Zeichenpaar → Änderung in 1/1000 em */
  pairs: Record<string, number>;
}
const cache: Partial<Record<Weight, Metrics>> = {};
function metrics(weight: Weight): Metrics {
  const hit = cache[weight];
  if (hit) return hit;
  const raw = (data as unknown as Record<Weight, { ascent: number; descent: number; runs: Record<string, number[]>; pairs: Record<string, number> }>)[weight];
  const widths = new Map<number, number>();
  for (const [from, list] of Object.entries(raw.runs)) list.forEach((w, i) => widths.set(Number(from) + i, w / 1000));
  return (cache[weight] = { ascent: raw.ascent, descent: raw.descent, widths, pairs: raw.pairs });
}

export interface Font {
  size: number;
  weight: Weight;
  mono?: boolean;
  italic?: boolean;
  /** Ziffern gleicher Breite */
  tabular?: boolean;
}
export const font = (size: number, weight: Weight = 'regular'): Font => ({ size, weight });

export const ascent = (f: Font) => metrics(f.weight).ascent * f.size;
export const lineHeight = (f: Font) => (metrics(f.weight).ascent + metrics(f.weight).descent) * f.size;

const isDigit = (c: number) => c >= 48 && c <= 57;
export function textWidth(text: string, f: Font): number {
  if (f.mono) return [...text].length * 0.602 * f.size;
  const { widths, pairs } = metrics(f.weight);
  let w = 0;
  let before = '';
  for (const ch of text) {
    const c = ch.codePointAt(0)!;
    if (before && !(f.tabular && isDigit(c))) w += (pairs[before + ch] ?? 0) / 1000;
    before = f.tabular && isDigit(c) ? '' : ch;
    if (f.tabular && isDigit(c)) w += widths.get(48)! * 1.02;
    else if ((c >= 0x300 && c <= 0x36f) || (c >= 0x20d0 && c <= 0x20ff) || c === 0x200d || c === 0xfe0f) continue;
    // Nicht in Inter: Ersatzschrift des Systems, geschätzt
    else w += widths.get(c) ?? (c > 0x1f000 ? 1.25 : 0.72);
  }
  return w * f.size;
}
