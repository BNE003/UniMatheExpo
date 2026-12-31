/**
 * Erzeugt src/visuals/swift/fontMetrics.json und mathGlyphs.json für die Lektionsgrafiken:
 *
 * - Zeichenbreiten von Inter (assets/fonts), damit Texte ohne Umweg über die native Seite ausgemessen werden.
 * - Umrisse der TeX-Schriften aus MathJax 3.2.2 (Apache-2.0) für kleine Formeln (LessonMathLabel).
 *
 *   npm run build-font-metrics
 *
 * Die Kerning-Paare misst CoreText (font-kerning.swift, nur auf dem Mac); auf anderen Systemen bleiben die alten stehen.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

 
const ROOT = resolve(__dirname, '..');
const OUT = join(ROOT, 'src/visuals/swift');

function readFont(file: string) {
  const b = readFileSync(join(ROOT, 'assets/fonts', file));
  const tables = new Map<string, number>();
  for (let i = 0; i < b.readUInt16BE(4); i++) tables.set(b.toString('latin1', 12 + i * 16, 16 + i * 16), b.readUInt32BE(12 + i * 16 + 8));
  const t = (name: string) => tables.get(name)!;
  const units = b.readUInt16BE(t('head') + 18);
  const ascent = b.readInt16BE(t('hhea') + 4) / units;
  const descent = -b.readInt16BE(t('hhea') + 6) / units;
  const count = b.readUInt16BE(t('hhea') + 34);
  const advance = (g: number) => b.readUInt16BE(t('hmtx') + 4 * Math.min(g, count - 1)) / units;
  // cmap, Format 4 (Grundebene)
  const cmap = t('cmap');
  let sub = 0;
  for (let i = 0; i < b.readUInt16BE(cmap + 2); i++) {
    const at = cmap + b.readUInt32BE(cmap + 4 + i * 8 + 4);
    if (b.readUInt16BE(at) === 4) sub = at;
  }
  if (!sub) throw new Error(`${file}: keine Zeichentabelle im Format 4`);
  const segs = b.readUInt16BE(sub + 6) / 2;
  const widths: Record<number, number> = {};
  for (let s = 0; s < segs; s++) {
    const end = b.readUInt16BE(sub + 14 + 2 * s);
    const start = b.readUInt16BE(sub + 16 + 2 * segs + 2 * s);
    const delta = b.readUInt16BE(sub + 16 + 4 * segs + 2 * s);
    const rangeAt = sub + 16 + 6 * segs + 2 * s;
    const range = b.readUInt16BE(rangeAt);
    for (let c = start; c <= end && c < 0xffff; c++) {
      let g = range ? b.readUInt16BE(rangeAt + range + 2 * (c - start)) : c;
      if (range && !g) continue;
      g = (g + delta) & 0xffff;
      if (g && c >= 0x20 && c < 0x2c00) widths[c] = Math.round(advance(g) * 1000);
    }
  }
  // Zusammenhängende Bereiche: { Anfang: [Breiten] }
  const runs: Record<string, number[]> = {};
  let from = -2;
  let last = -2;
  for (const c of Object.keys(widths).map(Number)) {
    if (c !== last + 1) runs[(from = c)] = [];
    runs[from].push(widths[c]);
    last = c;
  }
  return { ascent, descent, runs };
}

const fonts = Object.fromEntries(
  [
    ['regular', 'Inter-Regular.ttf'],
    ['medium', 'Inter-Medium.ttf'],
    ['semibold', 'Inter-SemiBold.ttf'],
    ['bold', 'Inter-Bold.ttf'],
    ['display', 'InterDisplay-Bold.ttf'],
  ].map(([k, f]) => [k, readFont(f)]),
);
const kerning =
  process.platform === 'darwin'
    ? JSON.parse(execFileSync('xcrun', ['swift', join(__dirname, 'font-kerning.swift'), join(ROOT, 'assets/fonts')], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }))
    : Object.fromEntries(Object.entries(JSON.parse(readFileSync(join(OUT, 'fontMetrics.json'), 'utf8')) as Record<string, { pairs: unknown }>).map(([k, f]) => [k, f.pairs]));
for (const [k, f] of Object.entries(fonts)) (f as Record<string, unknown>).pairs = kerning[k];
writeFileSync(join(OUT, 'fontMetrics.json'), JSON.stringify(fonts));

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzαβγδεζηθικλμνξπρςστυφχψωϑϕϵ';
const UPRIGHT =
  LETTERS +
  '0123456789.,;:!?\'"()[]{}|/+−=<>*%&#@∞…·∼≡≠≥≤≈⇒±λϑφ∘×∖∧∨¬⊆∉⇔∀∃∅∪∩→∈∣ΓΔΘΛΞΠΣΥΦΨΩ∂∇ℓ⊤∓□⋯⋮⋱⊕⊗△≪≫⊂⊇∤⊥≅↦∝∥⟨⟩‖ℒℱ𝒫𝒪ℕℤℚℝℂ𝔽∫∬∭∮∑∏√↔←↑↓⇐≢⊄⊃∋∄†°′″½ÄÖÜäöüß̸̣̇̂̃̄⃗';

async function main() {
  const MathJax: any = await (require('mathjax') as any).init({ loader: { load: ['input/tex', 'output/svg'] }, startup: { typeset: false } });
  const font = MathJax.startup.output.font;
  /** Umriss mit ausschließlich absoluten Befehlen, y nach unten */
  const outline = (p: string) => {
    let x = 0;
    let y = 0;
    let out = '';
    let prev = '';
    let cx = 0;
    let cy = 0;
    for (const [, cmd, rest] of `M${p}Z`.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
      const n = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
      const put = (c: string, v: number[]) => (out += c + v.map((q, i) => (i % 2 ? -q : q)).join(' '));
      const size = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, S: 4, Z: 0 }[cmd];
      if (size === undefined) throw new Error(`Befehl ${cmd}`);
      if (cmd === 'Z') {
        out += 'Z';
        prev = 'Z';
        continue;
      }
      for (let i = 0; i < n.length; i += size) {
        const a = n.slice(i, i + size);
        if (cmd === 'H') put('L', [(x = a[0]), y]);
        else if (cmd === 'V') put('L', [x, (y = a[0])]);
        else if (cmd === 'T') {
          [cx, cy] = prev === 'Q' || prev === 'T' ? [2 * x - cx, 2 * y - cy] : [x, y];
          put('Q', [cx, cy, a[0], a[1]]);
          [x, y] = a;
        } else if (cmd === 'Q') {
          put('Q', a);
          [cx, cy, x, y] = a;
        } else if (cmd === 'M' || cmd === 'L') {
          put(cmd, a);
          [x, y] = a;
        } else throw new Error(`Befehl ${cmd}`);
        prev = cmd;
      }
    }
    return out;
  };
  const glyph = (variant: string, ch: string) => {
    let c = font.getChar(variant, ch.codePointAt(0));
    // Buchstaben verweisen auf die mathematischen Zeichen jenseits der Grundebene
    if (c?.[3]?.smp) c = font.getChar(variant, c[3].smp) ?? font.getChar('normal', c[3].smp);
    const p = c?.[3]?.p;
    if (!c || p === undefined) return undefined;
    return [Math.round(c[2] * 1000), outline(p)] as const;
  };
  const collect = (variant: string, list: string) => {
    const out: Record<string, readonly [number, string]> = {};
    const lacking: string[] = [];
    for (const ch of list) {
      const g = glyph(variant, ch);
      if (g) out[ch] = g;
      else lacking.push(ch);
    }
    console.log(`${variant}: ${Object.keys(out).length} Zeichen, ohne Umriss: ${lacking.join(' ')}`);
    return out;
  };
  const italic = collect('italic', LETTERS);
  const upright = collect('normal', UPRIGHT);
  const big = collect('-largeop', '∫∬∭∮∑∏');
  writeFileSync(join(OUT, 'mathGlyphs.json'), JSON.stringify({ italic, upright, big }));
}

void main();
