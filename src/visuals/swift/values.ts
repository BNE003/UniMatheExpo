/**
 * Swift-Werte für die übersetzten Lektionsgrafiken (siehe tools/swift-visuals/transpile.ts).
 *
 * Alle Werte sind unveränderlich; Änderungen liefern einen neuen Wert. Tupel und Arrays sind JS-Arrays,
 * `nil` ist `null`, ein ausgelassenes Argument `undefined`.
 */
 
export type Any = any;

// ---------------------------------------------------------------------------
// Vergleich und Schlüssel

export function eq(a: Any, b: Any): boolean {
  if (a === b) return true;
  if (a == null || b == null) return a == null && b == null;
  if (typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((x, i) => eq(x, b[i]));
  if (a instanceof SwiftSet) return b instanceof SwiftSet && a.m.size === b.m.size && [...a.m.keys()].every((k) => b.m.has(k));
  if (a instanceof SwiftDict) return b instanceof SwiftDict && a.m.size === b.m.size && [...a.m].every(([k, v]) => b.m.has(k) && eq(v[1], b.m.get(k)![1]));
  const own = a.$t?.eq;
  if (own) return own(a, b);
  if (a.$t !== b.$t) return false;
  if (a.$n !== undefined) return a.$n === b.$n && eq(a.p, b.p);
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((k) => eq(a[k], b[k]));
}

export function keyOf(v: Any): string | number {
  if (typeof v === 'number') return v === 0 ? 0 : v;
  if (typeof v === 'string') return `s${v}`;
  if (typeof v === 'boolean') return `b${v}`;
  if (v == null) return 'nil';
  if (Array.isArray(v)) return `[${v.map(keyOf).join()}]`;
  if (v instanceof SwiftSet) return `{${[...v.m.keys()].sort().join()}}`;
  if (v.$n !== undefined) return `.${v.$n}${v.p ? keyOf(v.p) : ''}`;
  return `(${Object.keys(v)
    .map((k) => keyOf(v[k]))
    .join()})`;
}

export function cmp(a: Any, b: Any): number {
  if (Array.isArray(a)) {
    for (let i = 0; i < a.length; i++) {
      const c = cmp(a[i], b[i]);
      if (c) return c;
    }
    return 0;
  }
  const own = a?.$t?.lt;
  if (own) return own(a, b) ? -1 : own(b, a) ? 1 : 0;
  if (a && typeof a === 'object' && 'raw' in a) return cmp(a.raw, b.raw);
  return a < b ? -1 : a > b ? 1 : 0;
}
export const lt = (a: Any, b: Any) => cmp(a, b) < 0;

// ---------------------------------------------------------------------------
// Sammlungen

export class SwiftSet {
  constructor(readonly m: Map<string | number, Any>) {}
}
export class SwiftDict {
  constructor(readonly m: Map<string | number, [Any, Any]>) {}
}
export class Range {
  constructor(
    readonly lowerBound: number,
    readonly upperBound: number,
    readonly closed: boolean,
  ) {}
}

export const set = (items: Any): SwiftSet => {
  if (items instanceof SwiftSet) return items;
  const m = new Map<string | number, Any>();
  for (const x of iter(items)) {
    const k = keyOf(x);
    if (!m.has(k)) m.set(k, x);
  }
  return new SwiftSet(m);
};
export const dict = (pairs: [Any, Any][]) => new SwiftDict(new Map(pairs.map((p) => [keyOf(p[0]), p])));

const chars = (s: string): string[] => {
  // Kombinierende Zeichen gehören zum vorigen Zeichen, wie bei Character in Swift.
  const out: string[] = [];
  for (const c of s) {
    const n = c.codePointAt(0)!;
    if (out.length && ((n >= 0x300 && n <= 0x36f) || (n >= 0x20d0 && n <= 0x20ff) || n === 0xfe0f || n === 0x200d)) out[out.length - 1] += c;
    else out.push(c);
  }
  return out;
};

/** Jede Folge als JS-Array. */
export function iter(x: Any): Any[] {
  if (Array.isArray(x)) return x;
  if (x == null) return [];
  if (typeof x === 'string') return chars(x);
  if (x instanceof SwiftSet) return [...x.m.values()];
  if (x instanceof SwiftDict) return [...x.m.values()];
  if (x instanceof Range) {
    const out: number[] = [];
    const end = x.closed ? x.upperBound : x.upperBound - 1;
    for (let i = x.lowerBound; i <= end; i++) out.push(i);
    return out;
  }
  if (x.$t?.cases) return x.$t.cases;
  throw new Error('Keine Folge');
}

/** Ruft eine Closure mit einem Element auf; `{ a, b in }` nimmt ein Tupel auseinander. */
export const call = (f: Any, v: Any) => (f.length > 1 && Array.isArray(v) && v.length === f.length ? f(...v) : f(v));

const inRange = (r: Range, v: number) => v >= r.lowerBound && (r.closed ? v <= r.upperBound : v < r.upperBound);

export const seq = {
  map: (x: Any, f: Any) => iter(x).map((v) => call(f, v)),
  filter: (x: Any, f: Any) => iter(x).filter((v) => call(f, v)),
  filterSet: (x: Any, f: Any) => set(iter(x).filter((v) => call(f, v))),
  compactMap: (x: Any, f: Any) =>
    iter(x)
      .map((v) => call(f, v))
      .filter((v) => v != null),
  flatMap: (x: Any, f: Any) => iter(x).flatMap((v) => iter(call(f, v))),
  flat: (x: Any) => iter(x).flatMap((v) => iter(v)),
  reduce: (x: Any, a: Any, f: Any) => iter(x).reduce((acc, v) => f(acc, v), a),
  reduceInto: (x: Any, a: Any, f: Any) => {
    const ref = { v: a };
    for (const v of iter(x)) f(ref, v);
    return ref.v;
  },
  some: (x: Any, f: Any) => iter(x).some((v) => call(f, v)),
  every: (x: Any, f: Any) => iter(x).every((v) => call(f, v)),
  countWhere: (x: Any, f: Any) => iter(x).filter((v) => call(f, v)).length,
  firstWhere: (x: Any, f: Any) => iter(x).find((v) => call(f, v)) ?? null,
  lastWhere: (x: Any, f: Any) => iter(x).filter((v) => call(f, v)).at(-1) ?? null,
  firstIndexWhere: (x: Any, f: Any) => {
    const i = iter(x).findIndex((v) => call(f, v));
    return i < 0 ? null : i;
  },
  lastIndexWhere: (x: Any, f: Any) => {
    const a = iter(x);
    for (let i = a.length - 1; i >= 0; i--) if (call(f, a[i])) return i;
    return null;
  },
  firstIndex: (x: Any, v: Any) => {
    const i = iter(x).findIndex((y) => eq(y, v));
    return i < 0 ? null : i;
  },
  contains: (x: Any, v: Any): boolean => {
    if (x instanceof SwiftSet) return x.m.has(keyOf(v));
    if (x instanceof Range) return inRange(x, v);
    if (typeof x === 'string') return x.includes(v);
    return iter(x).some((y) => eq(y, v));
  },
  count: (x: Any): number =>
    Array.isArray(x)
      ? x.length
      : x instanceof SwiftSet || x instanceof SwiftDict
        ? x.m.size
        : x instanceof Range
          ? Math.max(0, x.upperBound - x.lowerBound + (x.closed ? 1 : 0))
          : iter(x).length,
  isEmpty: (x: Any) => seq.count(x) === 0,
  first: (x: Any) => iter(x)[0] ?? null,
  last: (x: Any) => iter(x).at(-1) ?? null,
  indices: (x: Any) => new Range(0, seq.count(x), false),
  dropFirst: (x: Any, n = 1) => back(x, iter(x).slice(n)),
  dropLast: (x: Any, n = 1) => back(x, iter(x).slice(0, Math.max(0, iter(x).length - n))),
  prefix: (x: Any, n: number) => back(x, iter(x).slice(0, Math.max(0, n))),
  suffix: (x: Any, n: number) => back(x, n <= 0 ? [] : iter(x).slice(-n)),
  prefixWhile: (x: Any, f: Any) => {
    const a = iter(x);
    const i = a.findIndex((v) => !call(f, v));
    return back(x, i < 0 ? a : a.slice(0, i));
  },
  reversed: (x: Any) => [...iter(x)].reverse(),
  enumerated: (x: Any) => iter(x).map((v, i) => [i, v]),
  joined: (x: Any, sep = '') => iter(x).join(sep),
  sorted: (x: Any) => [...iter(x)].sort(cmp),
  sortedBy: (x: Any, f: Any) => [...iter(x)].sort((a, b) => (f(a, b) ? -1 : f(b, a) ? 1 : 0)),
  max: (x: Any) => iter(x).reduce((a, b) => (a == null || cmp(b, a) > 0 ? b : a), null),
  min: (x: Any) => iter(x).reduce((a, b) => (a == null || cmp(b, a) < 0 ? b : a), null),
  maxBy: (x: Any, f: Any) => iter(x).reduce((a, b) => (a == null || f(a, b) ? b : a), null),
  minBy: (x: Any, f: Any) => iter(x).reduce((a, b) => (a == null || f(b, a) ? b : a), null),
  shuffled: (x: Any) => {
    const a = [...iter(x)];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  repeat: (v: Any, n: number) => Array.from({ length: Math.max(0, n) }, () => v),
  append: (x: Any[], v: Any) => [...x, v],
  concat: (a: Any, b: Any) => [...iter(a), ...iter(b)],
  swapAt: (x: Any[], i: number, j: number) => {
    const a = [...x];
    [a[i], a[j]] = [a[j], a[i]];
    return a;
  },
  /** Verändernde Methoden mit Ergebnis: [neuer Wert, Ergebnis] */
  removeAt: (x: Any[], i: number) => [x.filter((_, k) => k !== i), x[i]],
  removeLast: (x: Any[]) => [x.slice(0, -1), x.at(-1) ?? null],
  removeFirst: (x: Any[]) => [x.slice(1), x[0]],
  removeAllWhere: (x: Any, f: Any) => iter(x).filter((v) => !call(f, v)),
  split: (x: string, sep: string) => iter(x).join('').split(sep).filter(Boolean),
  zip: (a: Any, b: Any) => {
    const p = iter(a);
    const q = iter(b);
    return p.slice(0, Math.min(p.length, q.length)).map((v, i) => [v, q[i]]);
  },
  stride: (from: number, to: number, by: number, through: boolean) => {
    const out: number[] = [];
    for (let i = 0; ; i++) {
      const v = from + i * by;
      if (by > 0 ? (through ? v > to : v >= to) : through ? v < to : v <= to) break;
      out.push(v);
    }
    return out;
  },
  /** Zugriff mit einem Index, einem Bereich oder `...n` */
  at: (x: Any, i: Any) => {
    if (i instanceof Range) return iter(x).slice(Math.max(0, i.lowerBound), i.closed ? i.upperBound + 1 : i.upperBound);
    const v = (typeof x === 'string' ? iter(x) : x instanceof Range ? iter(x) : x)[i];
    if (v === undefined) throw new Error(`Index ${i} außerhalb von ${seq.count(x)}`);
    return v;
  },
};
/** Teil einer Zeichenkette bleibt eine Zeichenkette. */
const back = (x: Any, part: Any[]) => (typeof x === 'string' ? part.join('') : part);

export const sets = {
  insert: (s: SwiftSet, v: Any) => {
    const k = keyOf(v);
    if (s.m.has(k)) return [s, [false, s.m.get(k)]];
    return [new SwiftSet(new Map(s.m).set(k, v)), [true, v]];
  },
  remove: (s: SwiftSet, v: Any) => {
    const k = keyOf(v);
    if (!s.m.has(k)) return [s, null];
    const m = new Map(s.m);
    const old = m.get(k);
    m.delete(k);
    return [new SwiftSet(m), old];
  },
  union: (a: SwiftSet, b: Any) => set([...iter(a), ...iter(b)]),
  intersection: (a: SwiftSet, b: Any) => {
    const o = set(b);
    return new SwiftSet(new Map([...a.m].filter(([k]) => o.m.has(k))));
  },
  subtracting: (a: SwiftSet, b: Any) => {
    const o = set(b);
    return new SwiftSet(new Map([...a.m].filter(([k]) => !o.m.has(k))));
  },
  isSubset: (a: SwiftSet, b: Any) => {
    const o = set(b);
    return [...a.m.keys()].every((k) => o.m.has(k));
  },
};

export const dictGet = (d: SwiftDict, k: Any) => d.m.get(keyOf(k))?.[1] ?? null;
export const dictSet = (d: SwiftDict, k: Any, v: Any) => {
  const m = new Map(d.m);
  if (v == null) m.delete(keyOf(k));
  else m.set(keyOf(k), [k, v]);
  return new SwiftDict(m);
};

export const setAt = (x: Any[], i: Any, v: Any) => {
  const a = [...x];
  if (i instanceof Range) a.splice(i.lowerBound, seq.count(i), ...iter(v));
  else {
    if (i < 0 || i >= a.length) throw new Error(`Index ${i} außerhalb von ${a.length}`);
    a[i] = v;
  }
  return a;
};

// ---------------------------------------------------------------------------
// Zahlen und Text

const exponent = (s: string) => s.replace(/e([+-])(\d)$/, 'e$10$2').replace('e+', 'e+');
/** `"\(Double)"` */
export function dbl(v: number): string {
  if (Number.isNaN(v)) return 'nan';
  if (!Number.isFinite(v)) return v > 0 ? 'inf' : '-inf';
  if (Object.is(v, -0)) return '-0.0';
  if (Number.isInteger(v) && Math.abs(v) < 2 ** 53) return `${v}.0`;
  const a = Math.abs(v);
  return a < 1e-4 || a >= 2 ** 53 ? exponent(v.toExponential()) : String(v);
}
export const int = (v: number) => String(v === 0 ? 0 : v);
export function str(v: Any): string {
  if (v == null) return 'nil';
  if (typeof v === 'number') return int(v);
  if (Array.isArray(v)) return `[${v.map(str).join(', ')}]`;
  if (typeof v === 'object') {
    if (v.$t?.desc) return v.$t.desc(v);
    if (v.$n) return v.$n;
    if (v instanceof SwiftSet) return `[${iter(v).map(str).join(', ')}]`;
  }
  return String(v);
}

/** Kaufmännisch gerundet wie `rounded()` (halbe weg von null). */
export const round = (v: number) => (v < 0 ? -Math.round(-v) : Math.round(v));
export const roundTo = (v: number, rule: string) =>
  rule === 'up' ? Math.ceil(v) : rule === 'down' ? Math.floor(v) : rule === 'towardZero' ? Math.trunc(v) : round(v);

/** Feste Nachkommastellen; `half` rundet genau halbe Werte wie NumberFormatter zur geraden Ziffer. */
function fixed(v: number, digits: number): string {
  if (!Number.isFinite(v)) return Number.isNaN(v) ? 'NaN' : v > 0 ? '∞' : '-∞';
  const f = 10 ** digits;
  const x = Math.abs(v) * f;
  if (x < 1e15 && x % 1 === 0.5) {
    const down = Math.floor(x);
    return ((Math.sign(v) * (down % 2 ? down + 1 : down)) / f).toFixed(digits);
  }
  return v.toFixed(Math.min(100, digits));
}

let language: 'de' | 'en' = 'de';
export const setLanguage = (l: 'de' | 'en') => {
  language = l;
};
export const lang = () => (language === 'en' ? 'english' : 'german');
export const text = (de: string, en: string) => (language === 'en' ? en : de);

/** seqNumber aus LessonSequenceKit.swift */
export function seqNumber(value: number, digits = 2, isFixed = false): string {
  let s = fixed(value, digits);
  if (!/\d/.test(s)) return s.replace('-', '−');
  if (!isFixed && s.includes('.')) s = s.replace(/\.?0+$/, '');
  let [whole, part] = s.replace('-', '').split('.');
  const negative = s.startsWith('-') && /[1-9]/.test(s);
  if (Math.abs(value) >= 10_000) whole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, text('.', ','));
  return `${negative ? '−' : ''}${whole}${part ? text(',', '.') + part : ''}`;
}

/** Ganze Zahl mit Tausenderpunkten */
export const grouped = (v: number | bigint) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, text('.', ','));
export const tintRuns = (runs: Any[], color: Any) => runs.map((r) => ({ ...r, color }));

export function format(pattern: string, ...args: Any[]): string {
  let i = 0;
  return pattern.replace(/%(?:(\d+)\$)?([-+0 ]*)(\d*)(?:\.(\d+))?(?:l|ll|h)?([dfeigx@%])/g, (_m, pos, flags, width, digits, kind) => {
    if (kind === '%') return '%';
    const v = pos ? args[Number(pos) - 1] : args[i++];
    let s =
      kind === '@'
        ? str(v)
        : kind === 'd' || kind === 'i'
          ? int(Math.trunc(v))
          : kind === 'x'
            ? Math.trunc(v).toString(16)
            : kind === 'e'
              ? exponent(Number(v).toExponential(digits === undefined ? 6 : Number(digits)))
              : kind === 'g'
                ? String(Number(Number(v).toPrecision(digits === undefined ? 6 : Number(digits) || 1)))
                : fixed(v, digits === undefined ? 6 : Number(digits));
    if (flags.includes('+') && v >= 0) s = `+${s}`;
    return flags.includes('0') ? s.padStart(Number(width || 0), '0') : flags.includes('-') ? s.padEnd(Number(width || 0)) : s.padStart(Number(width || 0));
  });
}

/** `Int("12")`, `Double("1.5")` */
export const parseInteger = (s: Any) => (/^[+-]?\d+$/.test(s) ? Number(s) : null);
export const parseDouble = (s: Any) => (s !== '' && Number.isFinite(Number(s)) ? Number(s) : null);

export function gammaLn(x: number): number {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  const t = x + 5.5 - (x + 0.5) * Math.log(x + 5.5);
  let sum = 1.000000000190015;
  c.forEach((v, i) => (sum += v / (x + 1 + i)));
  return -t + Math.log((2.5066282746310005 * sum) / x);
}
export const gamma = (x: number): number => (Number.isInteger(x) && x > 0 && x < 100 ? Array.from({ length: x - 1 }, (_, i) => i + 1).reduce((a, b) => a * b, 1) : x < 0.5 ? Math.PI / (Math.sin(Math.PI * x) * gamma(1 - x)) : Math.exp(gammaLn(x)));

// ---------------------------------------------------------------------------
// Typen

export interface FieldSpec {
  n: string;
  /** Property Wrapper: State, Binding, Environment */
  w?: string;
  d?: () => Any;
  fixed?: boolean;
}
export interface StructExtra {
  body?: (self: Any) => Any;
  path?: (self: Any, rect: Any) => Any;
  eq?: (a: Any, b: Any) => boolean;
  lt?: (a: Any, b: Any) => boolean;
  desc?: (self: Any) => string;
}
export interface TypeSpec extends StructExtra {
  name: string;
  kind: string;
  fields: FieldSpec[];
  cases?: Any[];
}

export interface BindingValue {
  get: () => Any;
  set: (v: Any) => void;
}
/** Zustand einer Ansicht; die Zeichenlaufzeit hängt ihn an die Instanz ($st). */
export interface StateCell {
  get: (name: string) => Any;
  set: (name: string, v: Any) => void;
}

export const environment = { lessonInteraction: { used: () => {} } as Any };

export function struct(name: string, kind: string, fields: FieldSpec[], extra: StructExtra = {}): Any {
  const spec: TypeSpec = { name, kind, fields, ...extra };
  const proto: Any = Object.create(null, { $t: { value: spec } });
  const special = fields.some((f) => f.w);
  for (const f of fields) {
    if (f.w === 'State')
      Object.defineProperty(proto, f.n, {
        get(this: Any) {
          return this.$st ? this.$st.get(f.n) : this[`$i_${f.n}`];
        },
        set(this: Any, v: Any) {
          if (this.$st) this.$st.set(f.n, v);
          else this[`$i_${f.n}`] = v;
        },
      });
    else if (f.w === 'Binding')
      Object.defineProperty(proto, f.n, {
        get(this: Any) {
          return this[`$b_${f.n}`].get();
        },
        set(this: Any, v: Any) {
          this[`$b_${f.n}`].set(v);
        },
      });
    else if (f.w) Object.defineProperty(proto, f.n, { get: () => environment.lessonInteraction, set() {} });
  }
  const put = (o: Any, f: FieldSpec, v: Any) => {
    if (f.w === 'State') o[`$i_${f.n}`] = v === undefined ? (f.d ? f.d() : null) : v;
    else if (f.w === 'Binding') o[`$b_${f.n}`] = v;
    else if (!f.w) o[f.n] = v === undefined ? (f.d ? f.d() : undefined) : v;
  };
  const open = fields.filter((f) => !f.fixed && (!f.w || f.w === 'State' || f.w === 'Binding'));
  const make: Any = (...args: Any[]) => {
    const o = Object.create(proto);
    // Swift nimmt private @State-Felder nicht in den Initialisierer auf; die Übersetzung ordnet dann nach Namen zu.
    for (const f of fields) if (!open.includes(f)) put(o, f, undefined);
    open.forEach((f, i) => put(o, f, args[i]));
    return o;
  };
  make.$named = (values: Record<string, Any>) => {
    const o = Object.create(proto);
    for (const f of fields) put(o, f, values[f.n]);
    return o;
  };
  /** Leere Instanz für ausgeschriebene Initialisierer */
  make.raw = () => {
    const o = Object.create(proto);
    for (const f of fields) if (f.d || f.w === 'State') put(o, f, undefined);
    return o;
  };
  make.spec = spec;
  spec.name = name;
  void special;
  return make;
}

/** Kopie mit einem geänderten Feld. */
export function w(o: Any, field: string, v: Any): Any {
  const copy = Object.create(Object.getPrototypeOf(o));
  Object.assign(copy, o);
  copy[field] = v;
  return copy;
}

/** Kopie, die ihren Zustand aus `cell` liest. */
export function attach(o: Any, cell: StateCell): Any {
  const copy = Object.create(Object.getPrototypeOf(o));
  Object.assign(copy, o);
  Object.defineProperty(copy, '$st', { value: cell });
  return copy;
}

export interface CaseSpec {
  n: string;
  p?: number;
  raw?: Any;
}
export function enumeration(name: string, cases: CaseSpec[], extra: StructExtra = {}): Any {
  const spec: TypeSpec = { name, kind: 'enum', fields: [], ...extra };
  const type: Any = { spec };
  const proto: Any = Object.create(null, { $t: { value: spec } });
  const plain: Any[] = [];
  for (const c of cases) {
    const key = c.n;
    if (c.p) type[key] = (...p: Any[]) => Object.assign(Object.create(proto), { $n: key, p });
    else {
      const v = Object.create(proto);
      v.$n = key;
      if (c.raw !== undefined) Object.defineProperty(v, 'raw', { value: c.raw });
      type[key] = v;
      plain.push(v);
    }
    // Fälle, deren Name in JavaScript reserviert ist
    type[`${key}$`] = type[key];
  }
  spec.cases = plain;
  type.allCases = plain;
  const fromRaw = (r: Any) => plain.find((v) => eq(v.raw, r)) ?? null;
  type.$raw = fromRaw;
  return type;
}
export const is = (v: Any, name: string) => v != null && v.$n === name;

/** `static let`: erst beim ersten Zugriff berechnen */
export function lazy(make: () => Any): Any {
  let value: Any;
  let ready = false;
  const get: Any = () => {
    if (!ready) {
      value = make();
      ready = true;
    }
    return value;
  };
  get.set = (v: Any) => {
    value = v;
    ready = true;
  };
  return get;
}

// ---------------------------------------------------------------------------
// Verweise

export const ref = (get: () => Any, put: (v: Any) => void) => ({
  get v() {
    return get();
  },
  set v(x: Any) {
    put(x);
  },
});
export const opt = (v: Any, f: (x: Any) => Any) => (v == null ? null : f(v));
export const kp = (f: (x: Any) => Any, v: Any) => f(v);
/** `$name` einer Ansicht */
export const binding = (o: Any, name: string): BindingValue =>
  o[`$b_${name}`] ?? {
    get: () => o[name],
    set: (v: Any) => {
      o[name] = v;
    },
  };
export const storage = (o: Any, name: string) => o[`$i_${name}`];
/** `$wert[2]` oder `$wert.feld` */
export const subBinding = (b: BindingValue, get: (x: Any) => Any, put: (x: Any, v: Any) => Any): BindingValue => ({
  get: () => get(b.get()),
  set: (v) => b.set(put(b.get(), v)),
});
export const missing = (key: string) => {
  throw new Error(`Nicht übersetzt: ${key}`);
};
