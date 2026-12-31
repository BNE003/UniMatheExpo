/**
 * Kleine Formeln ohne Web-Ansicht, für Kacheln, Lücken, Tabellen und Knöpfe (LessonMathLabel.swift).
 * Statt der Systemschriften von iOS dienen die Umrisse der TeX-Schrift, die auch die großen Formeln der App haben.
 */
import glyphData from './mathGlyphs.json';
import { ascent, lineHeight, textWidth, type Font } from './metrics';
import { iter } from './values';

type Glyph = readonly [width: number, path: string];
const glyphs = glyphData as unknown as Record<'italic' | 'upright' | 'big', Record<string, Glyph | undefined>>;

type MathNode =
  | { k: 'letter' | 'upright' | 'op' | 'relation' | 'word'; s: string }
  | { k: 'space'; em: number }
  | { k: 'delimiter'; s: string; tall: boolean }
  | { k: 'fraction' | 'binomial'; a: MathNode[]; b: MathNode[] }
  | { k: 'root'; a: MathNode[]; index: MathNode[] }
  | { k: 'matrix'; rows: MathNode[][][]; left: string; right: string }
  | { k: 'overline'; a: MathNode[] }
  | { k: 'scripts'; sub: MathNode[]; sup: MathNode[] }
  | { k: 'big'; s: string; lower: MathNode[]; upper: MathNode[] }
  | { k: 'slot'; index: number };

const up = (s: string): MathNode => ({ k: 'upright', s });
const table = (k: 'op' | 'relation' | 'upright', text: string) =>
  text.split(' ').map((p): [string, MathNode] => {
    const [name, s] = p.split(':');
    return [name, { k, s: s ?? name }];
  });
const delimiter = (s: string): MathNode => ({ k: 'delimiter', s, tall: false });
const symbols: Record<string, MathNode> = Object.fromEntries([
  ...table(
    'upright',
    'pi:π omega:ω infty:∞ dots:… ldots:… pm:± sin cos ln det exp lambda:λ vartheta:ϑ varphi:φ alpha:α beta:β varepsilon:ε lim max mu:μ sigma:σ Phi:Φ chi:χ theta:θ ' +
      'neg:¬ forall:∀ exists:∃ emptyset:∅ delta:δ gamma:γ epsilon:ε xi:ξ eta:η rho:ρ tau:τ kappa:κ phi:φ psi:ψ nu:ν Delta:Δ Sigma:Σ Omega:Ω Lambda:Λ Gamma:Γ Psi:Ψ ' +
      'partial:∂ nabla:∇ ell:ℓ top:⊤ mp:∓ square:□ cdots:⋯ vdots:⋮ ddots:⋱ arctan arcsin arccos tan log sinh cosh min sup inf ker dim deg gcd arg',
  ),
  ...table('op', 'cdot:· circ:∘ times:× setminus:∖ land:∧ lor:∨ cup:∪ cap:∩ oplus:⊕ otimes:⊗ triangle:△'),
  ...table(
    'relation',
    'sim:∼ equiv:≡ ne:≠ ge:≥ le:≤ approx:≈ Rightarrow:⇒ subseteq:⊆ notin:∉ iff:⇔ Leftrightarrow:⇔ to:→ in:∈ mid:| ll:≪ gg:≫ subset:⊂ supseteq:⊇ nmid:∤ perp:⊥ cong:≅ mapsto:↦ propto:∝ parallel:∥ leq:≤ geq:≥ neq:≠',
  ),
  ...(['lvert:|', 'rvert:|', 'langle:⟨', 'rangle:⟩', 'lVert:‖', 'rVert:‖', '|:‖', 'Vert:‖'].map((p) => [p.split(':')[0], delimiter(p.split(':')[1])]) as [string, MathNode][]),
  [',', { k: 'space', em: 0.17 }],
  [';', { k: 'space', em: 0.28 }],
  ['quad', { k: 'space', em: 1 }],
]);
const functions = new Set('sin cos ln det exp lim max tan arctan arcsin arccos log sinh cosh min sup inf ker dim deg gcd arg rg ggT kgV im Bild span spur'.split(' '));

const isLetter = (c: string | undefined) => c !== undefined && /\p{L}/u.test(c);
const isNumber = (c: string | undefined) => c !== undefined && /\p{N}/u.test(c);

class MathParser {
  private i = 0;
  private constructor(private chars: string[]) {}

  static math(text: string): MathNode[] {
    return new MathParser(iter(text.replaceAll('{,}', ','))).nodes();
  }

  private nodes(end?: string): MathNode[] {
    const out: MathNode[] = [];
    const c = this.chars;
    while (this.i < c.length) {
      const ch = c[this.i++];
      if (ch === end) break;
      if (ch === ' ' || ch === '&') continue;
      if (ch === '{') {
        if (c[this.i] === '{') {
          this.i++;
          let n = '';
          while (this.i < c.length && c[this.i] !== '}') n += c[this.i++];
          this.i += 2;
          out.push({ k: 'slot', index: Number(n) || 0 });
        } else out.push(...this.nodes('}'));
      } else if (ch === '\\') this.command(out);
      else if (ch === '^' || ch === '_') this.script(ch, out);
      else if (ch === '+') out.push({ k: 'op', s: '+' });
      else if (ch === '-') out.push({ k: 'op', s: '−' });
      else if ('=<>'.includes(ch)) out.push({ k: 'relation', s: ch });
      else if ('()[]|'.includes(ch)) out.push(delimiter(ch));
      else if (isLetter(ch)) out.push({ k: 'letter', s: ch });
      else {
        const last = out.at(-1);
        if ((isNumber(ch) || ch === ',') && last?.k === 'upright' && (isNumber(last.s.at(-1)) || last.s.endsWith(','))) out[out.length - 1] = up(last.s + ch);
        else out.push(up(ch));
      }
    }
    return out;
  }

  private name(): string {
    const c = this.chars;
    if (!isLetter(c[this.i])) return c[this.i++] ?? '';
    let s = '';
    while (isLetter(c[this.i])) s += c[this.i++];
    return s;
  }

  private argument(): MathNode[] {
    const c = this.chars;
    while (c[this.i] === ' ') this.i++;
    if (this.i >= c.length) return [];
    const ch = c[this.i++];
    if (ch === '{') return this.nodes('}');
    if (ch === '\\') {
      const one: MathNode[] = [];
      this.command(one);
      return one;
    }
    return [isNumber(ch) ? up(ch) : { k: 'letter', s: ch }];
  }

  private braces(): string {
    if (this.chars[this.i] !== '{') return '';
    this.i++;
    let s = '';
    while (this.i < this.chars.length && this.chars[this.i] !== '}') s += this.chars[this.i++];
    this.i++;
    return s;
  }

  private command(out: MathNode[]) {
    const command = this.name();
    switch (command) {
      case 'frac':
      case 'tfrac':
      case 'dfrac':
      case 'binom':
      case 'tbinom': {
        const a = this.argument();
        out.push({ k: command.endsWith('frac') ? 'fraction' : 'binomial', a, b: this.argument() });
        return;
      }
      case 'sqrt': {
        let index: MathNode[] = [];
        if (this.chars[this.i] === '[') {
          this.i++;
          index = this.nodes(']');
        }
        out.push({ k: 'root', a: this.argument(), index });
        return;
      }
      case 'begin':
        return this.environment(out);
      case 'overline':
        out.push({ k: 'overline', a: this.argument() });
        return;
      case 'int':
      case 'iint':
      case 'iiint':
      case 'oint':
      case 'sum':
        out.push({ k: 'big', s: { int: '∫', iint: '∬', iiint: '∭', oint: '∮', sum: '∑' }[command], lower: [], upper: [] });
        return;
      case 'left':
      case 'right':
      case 'bigl':
      case 'bigr':
        if (this.i < this.chars.length) out.push({ k: 'delimiter', s: this.chars[this.i++], tall: true });
        return;
      case 'text':
      case 'operatorname':
      case 'mathrm':
        if (this.chars[this.i] === '{') out.push(up(this.braces()));
        return;
      case 'bar':
      case 'vec':
      case 'hat':
      case 'tilde': {
        const node = this.argument()[0];
        if (!node) return;
        const mark = { bar: '\u0304', vec: '\u20d7', hat: '\u0302', tilde: '\u0303' }[command];
        out.push(node.k === 'letter' || (node.k === 'upright' && command !== 'bar') ? { ...node, s: node.s + mark } : node);
        return;
      }
      case 'mathcal':
      case 'mathbb': {
        const node = this.argument()[0];
        if (node?.k !== 'letter') return;
        const map: Record<string, string> = command === 'mathcal' ? { L: 'ℒ', F: 'ℱ', P: '𝒫', O: '𝒪' } : { N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ', C: 'ℂ', F: '𝔽' };
        out.push(up(map[node.s] ?? node.s));
        return;
      }
      case 'displaystyle':
      case 'limits':
        return;
      case 'phantom':
        this.argument();
        return;
      default:
        out.push(symbols[command] ?? up(command));
    }
  }

  private environment(out: MathNode[]) {
    const c = this.chars;
    const kind = this.braces();
    if (kind === 'array') this.braces();
    const rows: string[][] = [['']];
    let depth = 0;
    const end = `\\end{${kind}}`;
    while (this.i < c.length) {
      const ch = c[this.i];
      if (ch === '\\' && depth === 0) {
        if (c.slice(this.i, this.i + end.length).join('') === end) {
          this.i += end.length;
          break;
        }
        if (c[this.i + 1] === '\\') {
          this.i += 2;
          if (c[this.i] === '[') {
            while (this.i < c.length && c[this.i] !== ']') this.i++;
            this.i++;
          }
          rows.push(['']);
          continue;
        }
      }
      if (ch === '{') depth++;
      if (ch === '}') depth--;
      const row = rows[rows.length - 1];
      if (ch === '&' && depth === 0) row.push('');
      else row[row.length - 1] += ch;
      this.i++;
    }
    const cells = rows.filter((r) => r.some((s) => s.trim())).map((r) => r.map((s) => MathParser.math(s)));
    const [left, right] = { pmatrix: ['(', ')'], bmatrix: ['[', ']'], vmatrix: ['|', '|'], cases: ['{', ''] }[kind] ?? ['', ''];
    out.push({ k: 'matrix', rows: cells, left, right });
  }

  private script(kind: string, out: MathNode[]) {
    const value = this.argument();
    const last = out.at(-1);
    const isSub = kind === '_';
    if (last?.k === 'big') out[out.length - 1] = { ...last, lower: isSub ? value : last.lower, upper: isSub ? last.upper : value };
    else if (last?.k === 'scripts') out[out.length - 1] = { k: 'scripts', sub: isSub ? value : last.sub, sup: isSub ? last.sup : value };
    else out.push({ k: 'scripts', sub: isSub ? value : [], sup: isSub ? [] : value });
  }
}

function isBinary(node: MathNode, previous?: MathNode): boolean {
  if (node.k === 'relation') return true;
  if (!previous || previous.k === 'op' || previous.k === 'relation') return false;
  return previous.k !== 'delimiter' || !'(['.includes(previous.s);
}

/** Umbruch nur vor Rechen- und Vergleichszeichen. */
function breakable(nodes: MathNode[]): MathNode[][] {
  const out: MathNode[][] = [[]];
  nodes.forEach((node, i) => {
    if ((node.k === 'op' || node.k === 'relation') && i > 0 && isBinary(node, nodes[i - 1]) && i < nodes.length - 1) out.push([]);
    out[out.length - 1].push(node);
  });
  return out.filter((c) => c.length);
}

/** Text mit Formeln zwischen `\(` und `\)`; Wörter werden einzeln umbrochen. */
export function mathChunks(text: string): MathNode[][] {
  const out: MathNode[][] = [];
  text.split('\\(').forEach((part, index) => {
    const pieces = index === 0 ? ['', part] : part.split('\\)');
    if (index > 0) out.push(...breakable(MathParser.math(pieces[0])));
    if (pieces.length < 2) return;
    pieces[1]
      .split(' ')
      .filter(Boolean)
      .forEach((word, n) => {
        const node: MathNode = { k: 'word', s: word };
        // Satzzeichen direkt hinter einer Formel bleiben an ihr hängen.
        if (n === 0 && index > 0 && !pieces[1].startsWith(' ') && out.length) out[out.length - 1].push(node);
        else out.push([node]);
      });
  });
  return out;
}

/** Lesbare Fassung für Vorleseprogramme. */
export function spokenMath(text: string, en: boolean): string {
  const read = (nodes: MathNode[]): string =>
    nodes
      .map((n) => {
        switch (n.k) {
          case 'space':
          case 'slot':
            return ' ';
          case 'fraction':
            return read(n.a) + (en ? ' over ' : ' durch ') + read(n.b);
          case 'binomial':
            return read(n.a) + (en ? ' choose ' : ' über ') + read(n.b);
          case 'root':
            return (n.index.length ? read(n.index) + (en ? 'th ' : '-te ') : '') + (en ? 'root of ' : 'Wurzel aus ') + read(n.a);
          case 'matrix':
            return (en ? 'matrix ' : 'Matrix ') + n.rows.map((r, i) => `${en ? 'row' : 'Zeile'} ${i + 1}: ${r.map(read).join(', ')}`).join('; ');
          case 'overline':
            return read(n.a) + (en ? ' bar' : ' quer');
          case 'scripts':
            return (n.sub.length ? ` ${read(n.sub)}` : '') + (n.sup.length ? (en ? ' to the power ' : ' hoch ') + read(n.sup) : '');
          case 'big':
            return n.s + (n.lower.length ? (en ? ' from ' : ' von ') + read(n.lower) + (en ? ' to ' : ' bis ') + read(n.upper) : '');
          default:
            return n.s;
        }
      })
      .join(' ');
  return mathChunks(text).map(read).join(' ').replace(/\s+/g, ' ').trim();
}

// ---------------------------------------------------------------------------
// Satz: Kästen mit Ober- und Unterlänge, y der Grundlinie = 0

export type MathDraw =
  | { k: 'glyph'; d: string; x: number; y: number; s: number }
  | { k: 'line'; d: string; w: number }
  | { k: 'rule'; x: number; y: number; w: number; h: number }
  | { k: 'word'; s: string; x: number; y: number; font: Font }
  | { k: 'slot'; index: number; x: number; y: number; w: number; h: number };
interface Box {
  w: number;
  a: number;
  d: number;
  items: MathDraw[];
}
export interface Slot {
  w: number;
  h: number;
  /** Abstand der Grundlinie von oben */
  baseline: number;
}
export interface MathOptions {
  size: number;
  bold?: boolean;
  slot?: (index: number) => Slot | null;
}

const EMPTY: Box = { w: 0, a: 0, d: 0, items: [] };
const scalePath = (d: string, dx: number, dy: number, s: number) => {
  let i = 0;
  return d.replace(/[A-Z]|-?[\d.]+(?:e-?\d+)?/g, (t) => {
    if (/[A-Z]/.test(t)) {
      i = 0;
      return t;
    }
    return `${Math.round((Number(t) * s + (i++ % 2 ? dy : dx)) * 100) / 100} `;
  });
};
const shift = (b: Box, dx: number, dy: number): MathDraw[] =>
  b.items.map((it) => (it.k === 'line' ? { ...it, d: scalePath(it.d, dx, dy, 1) } : { ...it, x: it.x + dx, y: it.y + dy }));
const row = (boxes: Box[], gap = 0): Box => {
  const out: Box = { w: 0, a: 0, d: 0, items: [] };
  boxes.forEach((b, i) => {
    if (i) out.w += gap;
    out.items.push(...shift(b, out.w, 0));
    out.w += b.w;
    out.a = Math.max(out.a, b.a);
    out.d = Math.max(out.d, b.d);
  });
  return out;
};
const pad = (b: Box, left: number, right: number, top = 0, bottom = 0): Box => ({ w: b.w + left + right, a: b.a + top, d: b.d + bottom, items: left ? shift(b, left, 0) : b.items });
/** Mitte des Kastens auf Höhe des Bruchstrichs */
const onAxis = (b: Box, size: number): Box => {
  const h = b.a + b.d;
  const a = h / 2 + size * 0.28;
  return { w: b.w, a, d: h - a, items: shift(b, 0, b.a - a) };
};

const MARKS: Record<string, string> = { '\u0304': '\u0304', '\u20d7': '\u20d7', '\u0302': '\u0302', '\u0303': '\u0303' };
const TEXT_FONT = (size: number): Font => ({ size, weight: 'regular' });

/** TeX-Zeichen laufen breiter als Times New Roman, deshalb etwas kleiner als 1,1 */
const GLYPH = 1.02;
function serif(text: string, size: number, italic = false, scale = 1): Box {
  const s = (size * GLYPH * scale) / 1000;
  // Zeilenhöhe von Times New Roman in 1,1-facher Größe wie auf iOS; daran hängen alle Abstände.
  const out: Box = { w: 0, a: 0.98 * size * scale, d: 0.238 * size * scale, items: [] };
  const list = [...text];
  let lastWidth = 0;
  for (const ch of list) {
    if (MARKS[ch]) {
      const g = glyphs.upright[ch];
      // Zusatzzeichen stehen in der Schrift links vom Nullpunkt
      if (g) out.items.push({ k: 'glyph', d: g[1], x: out.w - lastWidth / 2 + 0.25 * 1000 * s + (italic ? 0.04 * 1000 * s : 0), y: lastWidth > 0.6 * 1000 * s ? -0.22 * 1000 * s : 0, s });
      out.a = 0.95 * s * 1000;
      continue;
    }
    if (ch === ' ') {
      out.w += 0.28 * 1000 * s;
      continue;
    }
    const g = (italic ? glyphs.italic[ch] : undefined) ?? glyphs.upright[ch] ?? glyphs.italic[ch];
    if (g) {
      out.items.push({ k: 'glyph', d: g[1], x: out.w, y: 0, s });
      lastWidth = g[0] * s;
    } else {
      const f = TEXT_FONT(size * scale);
      out.items.push({ k: 'word', s: ch, x: out.w, y: 0, font: f });
      lastWidth = textWidth(ch, f);
    }
    out.w += lastWidth;
  }
  return out;
}

function bracket(kind: string, w: number, h: number, mirrored: boolean): string {
  const x = w * 0.25;
  const X = (v: number) => (mirrored ? w - v : v);
  const p = (...n: number[]) => n.map((v, i) => (i % 2 ? v : X(v))).join(' ');
  switch (kind) {
    case '(':
    case ')':
      return `M${p(w, 1)}C${p(x * 0.2, h * 0.3, x * 0.2, h * 0.7, w, h - 1)}`;
    case '[':
    case ']':
      return `M${p(w, 1)}L${p(x, 1)}L${p(x, h - 1)}L${p(w, h - 1)}`;
    case '|':
      return `M${p(w * 0.6, 0)}L${p(w * 0.6, h)}`;
    case '{': {
      const r = w * 0.4;
      const m = w * 0.6;
      return `M${p(w, 1)}Q${p(m, 1, m, 1 + r)}L${p(m, h / 2 - r)}Q${p(m, h / 2, m - r, h / 2)}Q${p(m, h / 2, m, h / 2 + r)}L${p(m, h - 1 - r)}Q${p(m, h - 1, w, h - 1)}`;
    }
    default:
      return '';
  }
}

function setRow(nodes: MathNode[], o: MathOptions, leading = true): Box {
  return row(nodes.map((n, i) => setNode(n, nodes[i - 1], nodes[i + 1], o, leading && i === 0, i === 0)));
}

function setNode(node: MathNode, previous: MathNode | undefined, next: MathNode | undefined, o: MathOptions, leading: boolean, first: boolean): Box {
  const { size } = o;
  const gap = size * 0.2;
  // Rechenzeichen bringen in der TeX-Schrift schon Rand mit
  const bearing = size * 0.08;
  const inner = (nodes: MathNode[], scale: number) => setRow(nodes, { ...o, size: size * scale });
  switch (node.k) {
    case 'letter':
      return pad(serif(node.s, size, true), 0, node.s === 'f' ? size * 0.1 : size * 0.02);
    case 'upright': {
      const isFunction = functions.has(node.s);
      const after = isFunction && next && !['delimiter', 'scripts', 'space'].includes(next.k);
      const before = isFunction && previous && ['letter', 'upright', 'fraction', 'binomial', 'scripts', 'slot'].includes(previous.k);
      return pad(serif(node.s, size), before ? size * 0.15 : 0, after ? size * 0.15 : 0);
    }
    case 'word': {
      const f: Font = { size: size * 0.94, weight: o.bold ? 'semibold' : 'regular' };
      return { w: textWidth(node.s, f), a: ascent(f), d: lineHeight(f) - ascent(f), items: [{ k: 'word', s: node.s, x: 0, y: 0, font: f }] };
    }
    case 'op': {
      const binary = first ? !leading : isBinary(node, previous);
      return pad(serif(node.s, size), binary && !first ? gap - bearing : 0, binary ? gap - bearing : 0);
    }
    case 'relation':
      return pad(serif(node.s, size), first ? 0 : gap * 1.2 - bearing, gap * 1.2 - bearing);
    case 'space':
      return { w: size * node.em, a: 1, d: 0, items: [] };
    case 'delimiter': {
      if (node.s === '.') return EMPTY;
      const b = serif(node.s, size, false, node.tall ? 1.75 : 1);
      return node.tall ? onAxis({ ...b, a: b.a, d: b.d }, size) : b;
    }
    case 'fraction': {
      const a = inner(node.a, 0.86);
      const b = inner(node.b, 0.86);
      const bar = Math.max(1, size * 0.055);
      const g = size * 0.12;
      const w = Math.max(a.w, b.w) + 4;
      const axis = -size * 0.28;
      const out: Box = {
        w,
        a: -axis + g + a.a + a.d + bar / 2,
        d: axis + bar / 2 + g + b.a + b.d,
        items: [
          ...shift(a, (w - a.w) / 2, axis - bar / 2 - g - a.d),
          { k: 'rule', x: 0, y: axis - bar / 2, w, h: bar },
          ...shift(b, (w - b.w) / 2, axis + bar / 2 + g + b.a),
        ],
      };
      return pad(out, size * 0.08, size * 0.08);
    }
    case 'binomial': {
      const a = inner(node.a, 0.8);
      const b = inner(node.b, 0.8);
      const w = Math.max(a.w, b.w);
      const h = a.a + a.d + size * 0.1 + b.a + b.d;
      const side = size * 0.32;
      const line = Math.max(1, size * 0.065);
      return onAxis(
        {
          w: w + 2 * side + size * 0.2,
          a: h,
          d: 0,
          items: [
            { k: 'line', d: scalePath(bracket('(', side, h, false), 0, -h, 1), w: line },
            ...shift(a, side + size * 0.1 + (w - a.w) / 2, -h + a.a),
            ...shift(b, side + size * 0.1 + (w - b.w) / 2, -b.d),
            { k: 'line', d: scalePath(bracket(')', side, h, true), w + side + size * 0.2, -h, 1), w: line },
          ],
        },
        size,
      );
    }
    case 'matrix': {
      const cells = node.rows.map((r) => r.map((c) => inner(c, 0.92)));
      const cols = Math.max(0, ...cells.map((r) => r.length));
      const widths = Array.from({ length: cols }, (_, j) => Math.max(0, ...cells.map((r) => r[j]?.w ?? 0)));
      const hGap = size * 0.62;
      const vGap = size * 0.2;
      const lead = node.left ? size * 0.42 : 0;
      const trail = node.right ? size * 0.42 : 0;
      const body = widths.reduce((s, w) => s + w, 0) + hGap * Math.max(0, cols - 1);
      const items: MathDraw[] = [];
      let y = size * 0.1;
      cells.forEach((r, i) => {
        const a = Math.max(size * 0.7, ...r.map((c) => c.a));
        const d = Math.max(size * 0.2, ...r.map((c) => c.d));
        if (i) y += vGap;
        let x = lead;
        r.forEach((c, j) => {
          items.push(...shift(c, x + (node.left === '{' ? 0 : (widths[j] - c.w) / 2), y + a));
          x += widths[j] + hGap;
        });
        y += a + d;
      });
      const h = y + size * 0.1;
      const line = Math.max(1, size * 0.065);
      const edge = size * 0.28;
      if (node.left) items.push({ k: 'line', d: bracket(node.left, edge, h, false), w: line });
      if (node.right) items.push({ k: 'line', d: scalePath(bracket(node.right, edge, h, true), lead + body + trail - edge, 0, 1), w: line });
      const box: Box = { w: lead + body + trail, a: 0, d: h, items };
      return pad(onAxis(box, size), size * 0.06, size * 0.06);
    }
    case 'overline': {
      const b = setRow(node.a, o);
      const h = Math.max(1, size * 0.055);
      const top = b.a + size * 0.04;
      return { w: b.w, a: top + h, d: b.d, items: [...b.items, { k: 'rule', x: 0, y: -top - h, w: b.w, h }] };
    }
    case 'root': {
      const b = setRow(node.a, o);
      const lead = size * 0.72;
      const top = size * 0.14;
      const h = b.a + b.d + top;
      const w = lead + b.w + size * 0.1;
      const hook = Math.min(size * 0.68, h * 0.55);
      const y0 = -b.a - top;
      const sign = `M0 ${h * 0.6}L${hook * 0.22} ${h * 0.52}L${hook * 0.5} ${h * 0.94}L${hook * 0.95} 0.5L${w} 0.5`;
      const left = node.index.length ? size * 0.3 : size * 0.06;
      const out: Box = { w: w + left, a: b.a + top, d: b.d, items: [...shift(b, lead + left, 0), { k: 'line', d: scalePath(sign, left, y0, 1), w: Math.max(1, size * 0.06) }] };
      if (node.index.length) {
        const n = inner(node.index, 0.6);
        out.items.push(...shift(n, 0, y0 - size * 0.05 + n.a));
      }
      return out;
    }
    case 'scripts': {
      const lift = size * 0.42 + (previous?.k === 'matrix' ? size * 0.62 * Math.max(previous.rows.length - 1, 0) : 0);
      const drop = size * 0.18;
      const sub = node.sub.length ? inner(node.sub, 0.7) : EMPTY;
      const sup = node.sup.length ? inner(node.sup, 0.7) : EMPTY;
      return {
        w: sub.w + sup.w + size * 0.06,
        a: Math.max(node.sub.length ? sub.a - drop : 0, node.sup.length ? sup.a + lift : 0),
        d: Math.max(node.sub.length ? sub.d + drop : 0, node.sup.length ? sup.d - lift : 0),
        items: [...shift(sub, 0, drop), ...shift(sup, sub.w, -lift)],
      };
    }
    case 'big': {
      const g = glyphs.big[node.s];
      const s = (size * 1.1) / 1000 / (node.s === '∑' ? 1.25 : 1.35);
      const w = (g?.[0] ?? 500) * s;
      const h = (node.s === '∑' ? 1400 : 2222) * s;
      const upper = node.upper.length ? inner(node.upper, 0.7) : EMPTY;
      const lower = node.lower.length ? inner(node.lower, 0.7) : EMPTY;
      const mid = -size * 0.28;
      const x = w + size * 0.06;
      const top = mid - Math.max(h / 2, size * 0.25 + upper.a + upper.d);
      const bottom = mid + Math.max(h / 2, size * 0.25 + lower.a + lower.d);
      return {
        w: x + Math.max(upper.w, lower.w) + size * 0.15,
        a: -top,
        d: bottom,
        items: [
          ...(g ? [{ k: 'glyph', d: g[1], x: 0, y: mid + 250 * s, s } as MathDraw] : []),
          ...shift(upper, x, top + upper.a),
          ...shift(lower, node.s === '∑' ? x : x - w * 0.25, bottom - lower.d),
        ],
      };
    }
    case 'slot': {
      const slot = o.slot?.(node.index);
      if (!slot) return EMPTY;
      return { w: slot.w, a: slot.baseline, d: slot.h - slot.baseline, items: [{ k: 'slot', index: node.index, x: 0, y: -slot.baseline, w: slot.w, h: slot.h }] };
    }
  }
}

export interface MathLayout {
  width: number;
  height: number;
  /** Grundlinie der ersten Zeile von oben */
  baseline: number;
  items: MathDraw[];
}
const chunkCache = new Map<string, Box[]>();

/** Satz einer Beschriftung; bricht bei `width` um (BaselineFlow). */
export function layoutMath(text: string, width: number, options: MathOptions & { centered?: boolean }): MathLayout {
  const key = options.slot ? '' : `${options.size}|${options.bold ? 1 : 0}|${text}`;
  let boxes = key ? chunkCache.get(key) : undefined;
  if (!boxes) {
    boxes = mathChunks(text).map((c, i) => setRow(c, options, i === 0));
    if (key) {
      if (chunkCache.size > 600) chunkCache.clear();
      chunkCache.set(key, boxes);
    }
  }
  return flow(boxes, width, options.size * 0.27, options.size * 0.4, !!options.centered);
}

function flow(boxes: Box[], width: number, spacing: number, lineSpacing: number, centered: boolean): MathLayout {
  const rows: { items: { b: Box; x: number }[]; w: number; a: number; d: number }[] = [{ items: [], w: 0, a: 0, d: 0 }];
  for (const b of boxes) {
    let r = rows[rows.length - 1];
    let x = r.items.length ? r.w + spacing : 0;
    if (x > 0 && x + b.w > width + 0.5) {
      r = { items: [], w: 0, a: 0, d: 0 };
      rows.push(r);
      x = 0;
    }
    r.items.push({ b, x });
    r.w = x + b.w;
    r.a = Math.max(r.a, b.a);
    r.d = Math.max(r.d, b.d);
  }
  const total = Math.ceil(Math.max(...rows.map((r) => r.w)));
  const outer = centered && Number.isFinite(width) ? Math.min(width, total) : total;
  const items: MathDraw[] = [];
  let y = 0;
  for (const r of rows) {
    const off = centered ? (outer - r.w) / 2 : 0;
    for (const { b, x } of r.items) items.push(...shift(b, off + x, y + r.a));
    y += r.a + r.d + lineSpacing;
  }
  return { width: outer, height: y - lineSpacing, baseline: rows[0].a, items };
}

/** Alle Umrisse einer Beschriftung als ein Pfad. */
export const glyphPath = (items: MathDraw[], dx = 0, dy = 0): string =>
  items
    .map((it) =>
      it.k === 'glyph'
        ? scalePath(it.d, it.x + dx, it.y + dy, it.s)
        : it.k === 'rule'
          ? `M${it.x + dx} ${it.y + dy}h${it.w}v${it.h}h${-it.w}Z`
          : '',
    )
    .join('');
export const movePath = (d: string, dx: number, dy: number) => scalePath(d, dx, dy, 1);
