/**
 * Farbwerte der Lektionsgrafiken. HomeStyle/ExamStyle wie in src/theme/examStyle.ts, dazu die Systemfarben
 * von iOS, die einige Grafiken direkt verwenden. Ohne React Native, damit die Grafiken auch in Node laufen.
 */
import type { Color } from './graphics';

type Scheme = 'light' | 'dark';
type Rgba = [number, number, number, number?];
const both = (l: Rgba, d: Rgba = l): Record<Scheme, Rgba> => ({ light: l, dark: d });

const table: Record<string, Record<Scheme, Rgba>> = {
  background: both([242, 243, 246], [27, 30, 35]),
  card: both([255, 255, 255], [36, 39, 45]),
  border: both([229, 231, 236], [255, 255, 255, 0.08]),
  ink: both([21, 23, 26], [255, 255, 255]),
  secondary: both([96, 101, 110], [170, 175, 184]),
  tertiary: both([140, 145, 154], [130, 136, 146]),
  accent: both([46, 111, 224], [56, 124, 238]),
  accentText: both([46, 111, 224], [96, 158, 255]),
  accentSoft: both([232, 240, 253], [46, 111, 224, 0.2]),
  headerTint: both([226, 234, 249], [30, 36, 48]),
  gridLine: both([46, 111, 224, 0.1], [120, 160, 255, 0.1]),
  success: both([34, 160, 90], [70, 200, 120]),
  brandYellow: both([252, 225, 109]),
  navy: both([14, 24, 56]),
  orange: both([255, 149, 0], [255, 159, 10]),
  red: both([255, 59, 48], [255, 69, 58]),
  green: both([52, 199, 89], [48, 209, 88]),
  blue: both([0, 122, 255], [10, 132, 255]),
  purple: both([175, 82, 222], [191, 90, 242]),
  yellow: both([255, 204, 0], [255, 214, 10]),
  pink: both([255, 45, 85], [255, 55, 95]),
  teal: both([48, 176, 199], [64, 200, 224]),
  indigo: both([88, 86, 214], [94, 92, 230]),
  gray: both([142, 142, 147]),
  black: both([0, 0, 0]),
  white: both([255, 255, 255]),
  appSurface: both([255, 255, 255, 0.94], [38, 43, 51, 0.94]),
  appSurfaceStrong: both([255, 255, 255], [46, 51, 61]),
  appShadow: both([0, 0, 0, 0.08], [0, 0, 0, 0.35]),
  appAccentBlue: both([0, 122, 255], [51, 163, 255]),
  primary: both([0, 0, 0], [255, 255, 255]),
};

export function colorValue(c: Color, scheme: Scheme): string {
  if (c.c === 'clear' || c.a <= 0) return 'transparent';
  let rgba: Rgba | undefined = table[c.c]?.[scheme];
  if (!rgba) {
    const m = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(c.c);
    if (!m) throw new Error(`Unbekannte Farbe ${c.c}`);
    rgba = [Number(m[1]), Number(m[2]), Number(m[3])];
  }
  const a = (rgba[3] ?? 1) * c.a;
  return a >= 1 ? `rgb(${rgba[0]}, ${rgba[1]}, ${rgba[2]})` : `rgba(${rgba[0]}, ${rgba[1]}, ${rgba[2]}, ${Math.round(a * 1000) / 1000})`;
}
