/**
 * Übersetzt die interaktiven Lektionsgrafiken der iOS-App (Views/Lesson…Visuals.swift) nach JavaScript.
 *
 *   npm run port-visuals          # Syntaxbäume mit dem Swift-Compiler erzeugen und übersetzen
 *
 * Grundlage ist der typisierte Syntaxbaum des Swift-Compilers (`-dump-ast -dump-ast-format json`), siehe
 * dump-ast.ts. Darin sind Typen, Überladungen, Standardwerte und ViewBuilder schon aufgelöst; hier wird nur
 * noch Knoten für Knoten Code ausgegeben. SwiftUI und die Standardbibliothek liefert die Laufzeit in
 * src/visuals/swift (`rt`), die Zuordnung steht in externs.ts.
 *
 * Wertsemantik: Alle Swift-Werte sind in JavaScript unveränderlich. Eine Änderung (`a.x = 1`, `list.append(…)`)
 * erzeugt einen neuen Wert und schreibt ihn in die Variable zurück. `inout` ist ein Objekt { v }.
 *
 * Übersetzt wird nur, was von den gewünschten Grafiken aus erreichbar ist.
 */

import { externCall, externValue, type ExternContext } from './externs';

 
type Node = any;

const RESERVED = new Set(
  ('abstract arguments await boolean break byte case catch char class const continue debugger default delete do double else enum eval export ' +
    'extends false final finally float for function goto if implements import in instanceof int interface let long native new null package ' +
    'private protected public return short static super switch synchronized this throw throws transient true try typeof undefined var void ' +
    'volatile while with yield rt React Math Object Array Number String NaN Infinity').split(' '),
);

export function nameOf(x: Node): string {
  while (x && typeof x === 'object') x = 'base_name' in x ? x.base_name : 'name' in x ? x.name : (x.special ?? '');
  return String(x ?? '');
}
const safe = (name: string) => {
  const s = name.replace(/[^A-Za-z0-9_$]/g, (c) => `$${c.charCodeAt(0).toString(36)}`);
  return RESERVED.has(s) || /^\d/.test(s) ? `${s}$` : s;
};

type DeclKind = 'func' | 'init' | 'var' | 'struct' | 'enum' | 'case';
interface Decl {
  kind: DeclKind;
  usr: string;
  js: string;
  file: string;
  node: Node;
  /** Typ, in dem die Deklaration steht (USR), oder externer Typ bei Erweiterungen */
  owner?: TypeInfo;
  isStatic?: boolean;
  isStored?: boolean;
  init?: Node;
  wrapper?: string;
  name: string;
}
interface TypeInfo {
  decl?: Decl;
  /** Gespeicherte Felder in Reihenfolge */
  fields: { name: string; decl: Decl; init?: Node; isLet: boolean; type: string }[];
  members: Map<string, Decl[]>;
  conforms: Set<string>;
  isExtern: boolean;
  path: string;
}

export interface Module {
  file: string;
  tree: Node;
  source: string;
}

export interface Output {
  file: string;
  code: string;
}

export class Transpiler {
  private decls = new Map<string, Decl>();
  private types = new Map<string, TypeInfo>();
  private jsNames = new Set<string>();
  private done = new Map<string, string>();
  private queue: Decl[] = [];
  private deps = new Map<string, Set<string>>();
  /** Nicht zugeordnete externe Funktionen mit Anzahl */
  readonly missing = new Map<string, number>();
  readonly problems: string[] = [];
  private current!: Decl;
  private names!: Set<string>;
  private scopes: Map<string, { js: string; kind: 'let' | 'inout' | 'getter' | 'fn' }>[] = [];
  private optionalBinds: { temp: string; code: string }[][] = [];
  private opaque = new Map<string, string>();
  private breakables: { kind: 'loop' | 'switch'; label: string; swift?: string }[] = [];
  private selfRef: 'none' | 'value' | 'inout' = 'none';
  private temp = 0;
  private extern: ExternContext;
  private sources = new Map<string, string>();

  constructor(
    modules: Module[],
    private demangled: Map<string, string>,
    /** Aus anderen Dateien der App, die in der Laufzeit von Hand nachgebaut sind (Kürzel → JS) */
    private kit: (usrName: string, name: string) => string | undefined,
  ) {
    for (const m of modules) {
      this.sources.set(m.file, m.source);
      this.index(m.tree.items, m.file, undefined);
    }
    this.extern = { isType: (t, name) => t.includes(name) };
  }

  // -------------------------------------------------------------------------
  // Deklarationen sammeln

  private unique(name: string): string {
    let js = safe(name);
    for (let i = 2; this.jsNames.has(js); i++) js = `${safe(name)}_${i}`;
    this.jsNames.add(js);
    return js;
  }

  private add(d: Omit<Decl, 'js'>, path: string): Decl {
    const full: Decl = { ...d, js: this.unique(path ? `${path}_${d.name}` : d.name) };
    if (d.usr) this.decls.set(d.usr, full);
    if (d.owner) {
      const list = d.owner.members.get(d.name) ?? [];
      list.push(full);
      d.owner.members.set(d.name, list);
    }
    return full;
  }

  private index(items: Node[], file: string, owner: TypeInfo | undefined) {
    const inits = new Map<string, Node>();
    const collectInit = (p: Node, init: Node) => {
      if (p?._kind === 'pattern_named') inits.set(nameOf(p.name), init);
      else if (p?.sub_pattern) collectInit(p.sub_pattern, init);
    };
    for (const it of items ?? []) {
      if (it._kind === 'pattern_binding_decl')
        for (const e of it.pattern_entries ?? []) collectInit(e.pattern, e.processed_init ?? e.original_init);
    }
    const path = owner?.path ?? '';
    for (const it of items ?? []) {
      const name = nameOf(it.name);
      switch (it._kind) {
        case 'struct_decl':
        case 'enum_decl':
        case 'class_decl': {
          const usr = it.usr as string;
          const info: TypeInfo = {
            fields: [],
            members: new Map(),
            conforms: new Set(
              (it.inherits?.conformances ?? []).map((c: Node) => String(c.protocol ?? '')),
            ),
            isExtern: false,
            path: path ? `${path}_${name}` : name,
          };
          info.decl = this.add({ kind: it._kind === 'enum_decl' ? 'enum' : 'struct', usr, file, node: it, owner: undefined, name }, path);
          this.types.set(usr, info);
          this.index(it.members, file, info);
          break;
        }
        case 'extension_decl': {
          const mangled = String(it.extended_type ?? it.type ?? it.interface_type ?? '');
          const usr = 's:' + mangled.replace(/^\$s/, '').replace(/D$/, '');
          let info = this.types.get(usr);
          if (!info) {
            const label = mangled.includes('GraphicsContext') ? 'Ctx' : mangled.includes('CGPoint') ? 'Point' : 'Ext';
            info = this.types.get(`ext:${label}`) ?? { fields: [], members: new Map(), conforms: new Set(), isExtern: true, path: label };
            this.types.set(`ext:${label}`, info);
          }
          this.index(it.members, file, info);
          break;
        }
        case 'func_decl':
          if (!owner && this.kit(it.usr, name)) break;
          this.add({ kind: 'func', usr: it.usr, file, node: it, owner, isStatic: !!it.static, name }, path);
          break;
        case 'constructor_decl':
          this.add({ kind: 'init', usr: it.usr, file, node: it, owner, name: 'init' }, path);
          break;
        case 'enum_case_decl':
          for (const e of it.elements ?? []) this.add({ kind: 'case', usr: e.usr, file, node: e, owner, name: nameOf(e.name) }, path);
          break;
        case 'enum_element_decl':
          if (!this.decls.has(it.usr)) this.add({ kind: 'case', usr: it.usr, file, node: it, owner, name }, path);
          break;
        case 'var_decl': {
          const attrs: Node[] = it.attrs ?? [];
          const custom = attrs.find((a) => a._kind === 'custom_attr' && !a.implicit);
          const wrapper = custom ? /State|Binding|Environment|ScaledMetric|GestureState/.exec(String(custom.type))?.[0] : undefined;
          const isStored = wrapper ? true : it.readImpl === 'stored';
          if (name.startsWith('_') || name.startsWith('$')) {
            // Hüllen der Property Wrapper: _pair, $pair
            if (it.implicit) {
              if (it.usr) this.decls.set(it.usr, { kind: 'var', usr: it.usr, js: '', file, node: it, owner, name, isStored: true });
              break;
            }
          }
          const init = inits.get(name) ?? (wrapper ? inits.get(`_${name}`) : undefined);
          const d = this.add({ kind: 'var', usr: it.usr, file, node: it, owner, isStatic: !!it.static, isStored, init, wrapper, name }, path);
          if (isStored && owner && !it.static && !owner.isExtern)
            owner.fields.push({ name, decl: d, init, isLet: !!it.let, type: String(it.interface_type) });
          break;
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // Einstieg

  /** Übersetzt die Grafiken; Schlüssel ist der Name im Feld `visual`. */
  run(roots: Map<string, string>): { files: Output[]; registry: Map<string, { file: string; js: string }> } {
    const registry = new Map<string, { file: string; js: string }>();
    for (const [visual, typeName] of roots) {
      const d = [...this.decls.values()].find((x) => x.kind === 'struct' && x.name === typeName && !x.owner);
      if (!d) {
        this.problems.push(`${visual}: Typ ${typeName} nicht gefunden`);
        continue;
      }
      this.need(d);
      registry.set(visual, { file: d.file, js: d.js });
    }
    while (this.queue.length) this.emit(this.queue.pop()!);
    const byFile = new Map<string, Decl[]>();
    for (const usr of this.done.keys()) {
      const d = this.decls.get(usr)!;
      byFile.set(d.file, [...(byFile.get(d.file) ?? []), d]);
    }
    const files: Output[] = [];
    const order = new Map([...this.decls.keys()].map((k, i) => [k, i]));
    for (const [file, list] of [...byFile].sort(([a], [b]) => a.localeCompare(b))) {
      list.sort((a, b) => order.get(a.usr)! - order.get(b.usr)!);
      const imports = new Map<string, Set<string>>();
      for (const d of list)
        for (const usr of this.deps.get(d.usr) ?? []) {
          const t = this.decls.get(usr)!;
          if (t.file !== file) imports.set(t.file, (imports.get(t.file) ?? new Set()).add(t.js));
        }
      const head = [...imports]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([f, names]) => `import { ${[...names].sort().join(', ')} } from './${f}';`);
      files.push({
        file,
        code:
          `// Erzeugt mit \`npm run port-visuals\` aus ${file}.swift. Nicht von Hand ändern.\n/* eslint-disable */\n` +
          `import { rt } from '../swift/runtime';\n${head.join('\n')}${head.length ? '\n' : ''}\n${list.map((d) => this.done.get(d.usr)).join('\n')}\n`,
      });
    }
    return { files, registry };
  }

  private need(d: Decl): string {
    if (this.current) {
      const set = this.deps.get(this.current.usr) ?? new Set();
      set.add(d.usr);
      this.deps.set(this.current.usr, set);
    }
    if (!this.done.has(d.usr)) {
      this.done.set(d.usr, '');
      this.queue.push(d);
    }
    return d.js;
  }

  private problem(text: string) {
    this.problems.push(`${this.current?.js}: ${text}`);
  }

  private begin(d: Decl) {
    this.current = d;
    this.names = new Set();
    this.scopes = [new Map()];
    this.optionalBinds = [];
    this.opaque = new Map();
    this.breakables = [];
    this.temp = 0;
    this.selfRef = 'none';
  }

  private emit(d: Decl) {
    this.begin(d);
    let code = '';
    try {
      if (d.kind === 'func') code = this.emitFunc(d);
      else if (d.kind === 'init') code = this.emitInit(d);
      else if (d.kind === 'var') code = this.emitVar(d);
      else if (d.kind === 'struct') code = this.emitStruct(d);
      else if (d.kind === 'enum') code = this.emitEnum(d);
      else code = '';
    } catch (e) {
      this.problem(`Ausnahme ${(e as Error).stack?.split('\n').slice(0, 4).join(' | ')}`);
    }
    this.done.set(d.usr, code);
  }

  // -------------------------------------------------------------------------
  // Deklarationen ausgeben

  private params(list: Node, source?: string): string {
    return (list?.params ?? [])
      .map((p: Node) => {
        const name = nameOf(p.name) || '_';
        const js = this.bind(name, p.inout ? 'inout' : 'let');
        if (p.default_arg === undefined) return js;
        if (p.default_arg === 'nil') return `${js} = null`;
        const text = source ? this.defaultText(source, nameOf(p.apiName) || '_', name) : undefined;
        const value = text === undefined ? undefined : this.defaultValue(text, String(p.interface_type));
        if (value === undefined) {
          this.problem(`Standardwert von ${name} unbekannt: ${text}`);
          return js;
        }
        return `${js} = ${value}`;
      })
      .join(', ');
  }

  /** Quelltext des Standardwerts, denn der Syntaxbaum enthält ihn nicht. */
  private defaultText(signature: string, _api: string, name: string): string | undefined {
    const m = new RegExp(`\\b${name}\\s*:`).exec(signature);
    if (!m) return undefined;
    let depth = 0;
    let start = -1;
    for (let i = m.index + m[0].length; i < signature.length; i++) {
      const c = signature[i];
      if ('([{'.includes(c)) depth++;
      if (')]}'.includes(c)) {
        if (depth === 0) return start < 0 ? undefined : signature.slice(start, i).trim();
        depth--;
      }
      if (c === '=' && depth === 0 && start < 0 && signature[i + 1] !== '=') start = i + 1;
      if (c === ',' && depth === 0) return start < 0 ? undefined : signature.slice(start, i).trim();
    }
    return undefined;
  }

  private defaultValue(text: string, type: string): string | undefined {
    if (/^-?[\d_.]+$/.test(text)) return text.replace(/_/g, '');
    if (/^(true|false)$/.test(text)) return text;
    if (/^"[^"\\]*"$/.test(text)) return JSON.stringify(text.slice(1, -1));
    if (text === '[]') return type.startsWith('$sSh') ? 'rt.set([])' : type.startsWith('$sSD') ? 'rt.dict([])' : '[]';
    if (/^\{ *\$0 *\}$/.test(text)) return '((x) => x)';
    if (/^\{ *_ in 0 *\}$/.test(text)) return '(() => 0)';
    let m = /^(HomeStyle|SeqColor|Color)\.(\w+)((?:\.opacity\([\d.]+\))?)$/.exec(text);
    if (m) {
      const alpha = /[\d.]+(?=\))/.exec(m[3])?.[0];
      const color = `rt.color.${m[1] === 'HomeStyle' && (m[2] === 'yellow') ? 'brandYellow' : m[1] === 'SeqColor' ? `seq_${m[2]}` : m[2]}`;
      return alpha ? `rt.alpha(${color}, ${alpha})` : color;
    }
    m = /^\.(\w+)$/.exec(text);
    if (m) {
      if (type.includes('UnitPoint')) return `rt.unit.${m[1]}`;
      if (type.includes('5ColorV')) return `rt.color.${m[1]}`;
      if (m[1] === 'infinity') return 'Infinity';
      if (m[1] === 'pi') return 'Math.PI';
      const info = this.typeInfo(type);
      const c = info?.members.get(m[1])?.find((x) => x.kind === 'case');
      if (c) return `${this.need(info!.decl!)}.${safe(c.name)}`;
    }
    if (/^\[[-\d., ]+\]$/.test(text)) return text;
    if (/^\([-\d., ]+\)$/.test(text)) return `[${text.slice(1, -1)}]`;
    m = /^\("([^"]*)", "([^"]*)"\)$/.exec(text);
    if (m) return JSON.stringify([m[1], m[2]]);
    if (/^2 \* \.pi$/.test(text)) return '2 * Math.PI';
    if (/^\.pi \/ 2$/.test(text)) return 'Math.PI / 2';
    return undefined;
  }

  private signature(node: Node, file: string): string {
    const src = this.sources.get(file) ?? '';
    const start = rangeStart(node.range);
    const bodyStart = rangeStart(node.body?.range);
    if (start === undefined) return '';
    const bytes = Buffer.from(src, 'utf8');
    return bytes.subarray(start, bodyStart ?? start + 600).toString('utf8');
  }

  /** Swift-Funktionen bekommen `self` als ersten Parameter, außer statische. */
  private selfParam(d: Decl): string[] {
    if (!d.owner || d.isStatic) return [];
    const inout = !!d.node.implicit_self_decl?.inout || (d.node.implicit_self_decl?.interface_type ?? '').endsWith('zD');
    this.selfRef = inout ? 'inout' : 'value';
    this.names.add('self');
    return ['self'];
  }

  private emitFunc(d: Decl): string {
    const self = this.selfParam(d);
    const params = this.params(d.node.params, this.signature(d.node, d.file));
    const isAsync = !!d.node.async;
    return `export ${isAsync ? 'async ' : ''}function ${d.js}(${[...self, params].filter(Boolean).join(', ')}) ${this.block(d.node.body)}`;
  }

  private emitInit(d: Decl): string {
    const info = d.owner!;
    this.selfRef = 'inout';
    this.names.add('self');
    const params = this.params(d.node.params, this.signature(d.node, d.file));
    const type = this.need(info.decl!);
    const failable = String(d.node.interface_type ?? '').includes('Sg');
    return (
      `export function ${d.js}(${params}) {\nconst self = { v: ${type}.raw() };\n` +
      `${this.inner(d.node.body).replace(/\breturn;/g, 'return self.v;')}\nreturn self.v;\n}${failable ? '' : ''}`
    );
  }

  private getterBody(node: Node): Node | undefined {
    return (node.accessors ?? []).find((a: Node) => a.get && !a.implicit)?.body;
  }

  private emitVar(d: Decl): string {
    const getter = this.getterBody(d.node);
    const isStatic = d.isStatic || !d.owner;
    if (d.isStored || !getter) {
      if (!isStatic) return '';
      return `export const ${d.js} = rt.lazy(() => ${d.init ? this.expr(d.init) : 'null'});`;
    }
    const self = isStatic ? [] : this.selfParam(d);
    let code = `export function ${d.js}(${self.join(', ')}) ${this.block(getter)}`;
    const setter = (d.node.accessors ?? []).find((a: Node) => a.set && !a.implicit);
    if (setter) {
      this.scopes = [new Map()];
      this.names = new Set(['self']);
      this.selfRef = setter.implicit_self_decl?.inout ? 'inout' : 'value';
      const p = this.params(setter.params);
      code += `\nexport function ${d.js}_set(self, ${p}) ${this.block(setter.body)}`;
    }
    return code;
  }

  private typeFlags(info: TypeInfo): string {
    const c = [...info.conforms].join(' ');
    // Jede Shape ist auch eine View, darum zuerst prüfen
    return /SwiftUI5ShapeP|InsettableShape/.test(c) ? 'shape' : /SwiftUI4ViewP/.test(c) ? 'view' : /SwiftUI6LayoutP/.test(c) ? 'layout' : 'plain';
  }

  private emitStruct(d: Decl): string {
    const info = this.types.get(d.usr)!;
    const kind = this.typeFlags(info);
    const fields = info.fields.map((f) => {
      const parts = [`n: ${JSON.stringify(f.name)}`];
      if (f.decl.wrapper) parts.push(`w: '${f.decl.wrapper}'`);
      if (f.isLet && f.init) parts.push('fixed: true');
      if (f.init) parts.push(`d: () => ${this.expr(f.init)}`);
      else if (/Sg?D$/.test(f.type) && f.type.endsWith('SgD') && !f.isLet) parts.push('d: () => null');
      return `{ ${parts.join(', ')} }`;
    });
    const extra: string[] = [];
    const member = (name: string) => info.members.get(name)?.[0];
    if (kind === 'view') {
      const body = member('body');
      if (body) extra.push(`body: (self) => ${this.need(body)}(self)`);
    }
    if (kind === 'shape') {
      const path = member('path');
      if (path) extra.push(`path: (self, rect) => ${this.need(path)}(self, rect)`);
    }
    const eq = info.members.get('==')?.find((m) => m.kind === 'func' && !m.node.implicit);
    if (eq) extra.push(`eq: (a, b) => ${this.need(eq)}(a, b)`);
    const lt = info.members.get('<')?.find((m) => m.kind === 'func');
    if (lt) extra.push(`lt: (a, b) => ${this.need(lt)}(a, b)`);
    const desc = member('description');
    if (desc) extra.push(`desc: (self) => ${this.need(desc)}(self)`);
    return `export const ${d.js} = rt.struct(${JSON.stringify(d.js)}, '${kind}', [${fields.join(', ')}]${extra.length ? `, { ${extra.join(', ')} }` : ''});`;
  }

  private emitEnum(d: Decl): string {
    const info = this.types.get(d.usr)!;
    const cases: string[] = [];
    let auto = 0;
    const hasRaw = /RawRepresentable|SYP|s:SY/.test([...info.conforms].join(' ')) || (d.node.inherits?.raw_type ?? '') !== '';
    for (const list of info.members.values())
      for (const c of list) {
        if (c.kind !== 'case') continue;
        const n = (c.node.params?.params ?? []).length;
        const raw = c.node.raw_value_expr ?? c.node.raw_value;
        const parts = [`n: ${JSON.stringify(c.name)}`];
        if (n) parts.push(`p: ${n}`);
        if (raw && typeof raw === 'object') {
          parts.push(`raw: ${this.expr(raw)}`);
          if (raw._kind === 'integer_literal_expr') auto = Number(raw.value) + 1;
        } else if (hasRaw) parts.push(`raw: ${JSON.stringify(/Int/.test(String(d.node.inherits?.raw_type)) || String(d.node.inherits?.raw_type) === '$sSiD' ? auto++ : c.name)}`);
        cases.push(`{ ${parts.join(', ')} }`);
      }
    const eq = info.members.get('==')?.find((m) => m.kind === 'func' && !m.node.implicit);
    return `export const ${d.js} = rt.enum(${JSON.stringify(d.js)}, [${cases.join(', ')}]${eq ? `, { eq: (a, b) => ${this.need(eq)}(a, b) }` : ''});`;
  }

  // -------------------------------------------------------------------------
  // Namen

  private bind(name: string, kind: 'let' | 'inout' | 'getter' | 'fn' = 'let'): string {
    if (name === '_') name = '_u';
    const base = safe(name === 'self' ? 'self$' : name);
    let js = base;
    for (let i = 2; this.names.has(js) || this.jsNames.has(js); i++) js = `${base}$${i}`;
    this.names.add(js);
    this.scopes[this.scopes.length - 1].set(name, { js, kind });
    return js;
  }

  private lookup(name: string) {
    for (let i = this.scopes.length - 1; i >= 0; i--) {
      const hit = this.scopes[i].get(name);
      if (hit) return hit;
    }
    return undefined;
  }

  private fresh(prefix = 't'): string {
    let js: string;
    do js = `$${prefix}${++this.temp}`;
    while (this.names.has(js));
    this.names.add(js);
    return js;
  }

  // -------------------------------------------------------------------------
  // Anweisungen

  private block(body: Node): string {
    return `{\n${this.inner(body)}\n}`;
  }

  private inner(body: Node): string {
    this.scopes.push(new Map());
    const elements: Node[] = body?.elements ?? [];
    // Lokale Funktionen und berechnete Variablen gelten im ganzen Block
    for (const e of elements) {
      if (e._kind === 'func_decl') this.bind(nameOf(e.name), 'fn');
    }
    const getters = new Map<string, Node>();
    for (const e of elements)
      if (e._kind === 'var_decl') {
        const g = this.getterBody(e);
        if (g) getters.set(nameOf(e.name), g);
      }
    let defers = '';
    const out: string[] = [];
    for (const e of elements) {
      if (e._kind === 'defer_stmt') {
        const b = e.temp_decl?.body ?? e.body ?? e.func?.body;
        if (!b) this.problem('defer ohne Rumpf');
        defers ||= this.fresh('d');
        out.push(`${defers}.push(() => {\n${b ? this.inner(b) : ''}\n});`);
        continue;
      }
      out.push(this.stmt(e, getters));
    }
    this.scopes.pop();
    const code = out.filter(Boolean).join('\n');
    return defers ? `const ${defers} = [];\ntry {\n${code}\n} finally {\nwhile (${defers}.length) ${defers}.pop()();\n}` : code;
  }

  private stmt(s: Node, getters?: Map<string, Node>): string {
    switch (s._kind) {
      case 'var_decl': {
        const name = nameOf(s.name);
        const g = getters?.get(name);
        if (!g) return '';
        const js = this.bind(name, 'getter');
        return `const ${js} = () => ${this.block(g)};`;
      }
      case 'pattern_binding_decl':
        return (s.pattern_entries ?? []).map((e: Node) => this.declare(e.pattern, e.processed_init ?? e.original_init, getters)).join(' ');
      case 'func_decl': {
        const hit = this.scopes[this.scopes.length - 1].get(nameOf(s.name))!;
        this.scopes.push(new Map());
        const params = this.params(s.params, this.signature(s, this.current.file));
        const saved = this.breakables;
        this.breakables = [];
        const code = `function ${hit.js}(${params}) ${this.block(s.body)}`;
        this.breakables = saved;
        this.scopes.pop();
        return code;
      }
      case 'return_stmt':
        return s.result && !isVoid(s.result) ? `return ${this.expr(s.result)};` : s.result ? `${this.expr(s.result)}; return;` : 'return;';
      case 'fail_stmt':
        return 'return null;';
      case 'then_stmt':
        return `return ${this.expr(s.result)};`;
      case 'brace_stmt':
        return this.block(s);
      case 'if_stmt':
        return this.ifStmt(s);
      case 'guard_stmt': {
        // Die gebundenen Namen gelten im umgebenden Block, nicht im else-Zweig
        const { decls, cond } = this.conditions(s.conditions);
        return `${decls}if (!(${cond})) ${this.block(s.body)}`;
      }
      case 'while_stmt': {
        this.scopes.push(new Map());
        const { decls, cond } = this.conditions(s.conditions);
        const code = this.loop(s, (body) => `while (${cond}) ${body}`, s.body);
        this.scopes.pop();
        return `${decls}${code}`;
      }
      case 'repeat_while_stmt':
        return this.loop(s, (body) => `do ${body} while (${this.expr(s.condition ?? s.cond)});`, s.body);
      case 'for_each_stmt': {
        this.scopes.push(new Map());
        // `parsed_sequence` ist manchmal noch untypisiert; der aufgelöste Ausdruck steht im Aufruf von makeIterator().
        const iterator = s.iterator_var?.pattern_entries?.[0];
        const call = iterator?.processed_init ?? iterator?.original_init;
        const seq = this.expr(call?.fn?.args?.args?.[0]?.expr ?? s.parsed_sequence);
        const p = unwrapPattern(s.pattern);
        let head: string;
        let prelude = '';
        if (p._kind === 'pattern_named') head = `const ${this.bind(nameOf(p.name))}`;
        else if (p._kind === 'pattern_any') head = `const ${this.fresh('i')}`;
        else {
          const item = this.fresh('i');
          head = `const ${item}`;
          const m = this.match(p, item);
          prelude = m.binds.map(([js, code]) => `let ${js} = ${code};`).join(' ');
          if (m.cond !== 'true') prelude = `if (!(${m.condWithoutBinds})) continue; ${prelude}`;
        }
        if (s.where) prelude += ` if (!(${this.expr(s.where)})) continue;`;
        const code = this.loop(s, (body) => `for (${head} of rt.iter(${seq})) ${body}`, s.body, prelude);
        this.scopes.pop();
        return code;
      }
      case 'switch_stmt':
        return this.switchStmt(s);
      case 'break_stmt': {
        const target = this.breakables[this.breakables.length - 1];
        if (!target) this.problem('break ohne Ziel');
        return `break ${target?.label};`;
      }
      case 'continue_stmt': {
        for (let i = this.breakables.length - 1; i >= 0; i--)
          if (this.breakables[i].kind === 'loop' && (!s.target_label || this.breakables[i].swift === s.target_label)) return `continue ${this.breakables[i].label};`;
        this.problem('continue ohne Schleife');
        return '';
      }
      case 'do_stmt':
        return this.block(s.body);
      case 'do_catch_stmt':
        return `try ${this.block(s.body)} catch { }`;
      case 'typealias':
      case 'struct_decl':
      case 'enum_decl':
      case 'enum_element_decl':
      case 'enum_case_decl':
        if (s._kind === 'struct_decl' || s._kind === 'enum_decl') {
          // Lokaler Typ: wie ein Typ auf oberster Ebene behandeln
          if (!this.decls.has(s.usr)) this.index([s], this.current.file, undefined);
        }
        return '';
      default:
        if (s.type !== undefined || s._kind.endsWith('_expr')) return `${this.expr(s)};`;
        this.problem(`Anweisung ${s._kind}`);
        return '';
    }
  }

  private loop(s: Node, make: (body: string) => string, body: Node, prelude = ''): string {
    const label = this.fresh('L');
    this.breakables.push({ kind: 'loop', label, swift: s.label });
    const code = `${label}: ${make(`{\n${prelude}\n${this.inner(body)}\n}`)}`;
    this.breakables.pop();
    return code;
  }

  private declare(pattern: Node, init: Node | undefined, getters?: Map<string, Node>): string {
    const p = unwrapPattern(pattern);
    if (p._kind === 'pattern_named') {
      const name = nameOf(p.name);
      if (getters?.has(name)) return '';
      const code = init ? this.expr(init) : undefined;
      const js = this.bind(name);
      return code === undefined ? `let ${js}${String(p.type).endsWith('SgD') ? ' = null' : ''};` : `let ${js} = ${code};`;
    }
    if (p._kind === 'pattern_any') return init ? `${this.expr(init)};` : '';
    if (p._kind === 'pattern_tuple') {
      if (!init) return p.elements.map((e: Node) => this.declare(e, undefined)).join(' ');
      const t = this.fresh();
      const code = this.expr(init);
      const m = this.match(p, t);
      return `const ${t} = ${code}; ${m.binds.map(([js, c]) => `let ${js} = ${c};`).join(' ')}`;
    }
    this.problem(`Deklaration ${p._kind}`);
    return '';
  }

  private conditions(list: Node[]): { decls: string; cond: string } {
    let decls = '';
    const parts: string[] = [];
    for (const c of list ?? []) {
      if (c._kind === 'pattern' || (c.pattern && c.initializer)) {
        const t = this.fresh('c');
        const init = this.expr(c.initializer);
        const m = this.match(c.pattern, t);
        decls += `let ${[t, ...m.binds.map(([js]) => js)].join(', ')}; `;
        parts.push(`(${t} = ${init}, true)`, m.cond);
      } else if (c._kind === 'availability' || c._kind === 'pound_available') parts.push('true');
      else parts.push(this.expr(c));
    }
    return { decls, cond: parts.filter((p) => p !== 'true').join(' && ') || 'true' };
  }

  private ifStmt(s: Node): string {
    this.scopes.push(new Map());
    const { decls, cond } = this.conditions(s.conditions);
    const then = this.block(s.then_stmt);
    this.scopes.pop();
    let code = `if (${cond}) ${then}`;
    if (s.else_stmt) {
      const other = s.else_stmt._kind === 'if_stmt' ? this.ifStmt(s.else_stmt) : this.block(s.else_stmt);
      code += s.else_stmt._kind === 'if_stmt' && other.startsWith('if') ? ` else ${other}` : ` else ${other.startsWith('{') ? other : `{ ${other} }`}`;
    }
    return decls ? `{ ${decls}${code} }` : code;
  }

  private switchStmt(s: Node): string {
    const subject = this.fresh('s');
    const label = this.fresh('W');
    let code = `${label}: { const ${subject} = ${this.expr(s.subject_expr)};\n`;
    this.breakables.push({ kind: 'switch', label });
    for (const c of s.cases ?? []) {
      this.scopes.push(new Map());
      const items: Node[] = c.case_label_items ?? [];
      const isDefault = c.default || !items.length || items.some((i) => unwrapPattern(i.pattern)?._kind === 'pattern_any' && !i.guard_expr && !i.where);
      if (isDefault) {
        code += `{\n${this.inner(c.body)}\nbreak ${label}; }\n`;
        this.scopes.pop();
        continue;
      }
      let decls = '';
      const shared = new Map<string, string>();
      const conds = items.map((i) => {
        const m = this.match(i.pattern, subject, shared);
        for (const [js] of m.binds) if (!decls.includes(` ${js};`)) decls += `let ${js}; `;
        const where = i.guard_expr ?? i.where;
        return where ? `(${m.cond} && ${this.expr(where)})` : m.cond;
      });
      const body = this.inner(c.body);
      code += `${decls ? `{ ${decls}` : ''}if (${conds.join(' || ')}) {\n${body}\nbreak ${label}; }${decls ? ' }' : ''}\n`;
      this.scopes.pop();
    }
    this.breakables.pop();
    return `${code}}`;
  }

  /** Muster als Bedingung; Bindungen sind in `cond` als Zuweisungen enthalten. */
  private match(pattern: Node, value: string, shared?: Map<string, string>): { cond: string; condWithoutBinds: string; binds: [string, string][] } {
    const binds: [string, string][] = [];
    const conds: string[] = [];
    const plain: string[] = [];
    const walk = (p0: Node, v: string) => {
      const p = unwrapPattern(p0);
      switch (p?._kind) {
        case undefined:
        case 'pattern_any':
          return;
        case 'pattern_named': {
          const name = nameOf(p.name);
          let js = shared?.get(name);
          if (!js) {
            js = this.bind(name);
            shared?.set(name, js);
          }
          binds.push([js, v]);
          conds.push(`(${js} = ${v}, true)`);
          return;
        }
        case 'pattern_bool':
          conds.push(p.value === true || p.value === 'true' ? v : `!${v}`);
          plain.push(p.value === true || p.value === 'true' ? v : `!${v}`);
          return;
        case 'pattern_tuple':
          p.elements.forEach((e: Node, i: number) => walk(e.pattern ?? e, `${v}[${i}]`));
          return;
        case 'pattern_optional_some':
          conds.push(`${v} != null`);
          plain.push(`${v} != null`);
          walk(p.sub_pattern, v);
          return;
        case 'pattern_enum_element': {
          const element = nameOf(p.element);
          // Eigene Aufzählungen dürfen auch einen Fall `none` haben; Optionale enden mit `Sg`.
          const isOptional = /Sg(?:X[a-z])*D?$/.test(String(p.type ?? ''));
          if (element === 'none' && isOptional) conds.push(`${v} == null`);
          else if (element === 'some' && isOptional) {
            conds.push(`${v} != null`);
            if (p.sub_pattern) walk(p.sub_pattern, v);
            return;
          } else {
            const c = `rt.is(${v}, ${JSON.stringify(element)})`;
            conds.push(c);
            plain.push(c);
          }
          if (p.sub_pattern) {
            let sub = p.sub_pattern;
            while (sub._kind === 'pattern_paren' || (sub._kind === 'pattern_binding' && unwrapPattern(sub)._kind === 'pattern_tuple')) sub = sub.sub_pattern;
            if (sub._kind === 'pattern_tuple') sub.elements.forEach((e: Node, i: number) => walk(e.pattern ?? e, `${v}.p[${i}]`));
            else walk(sub, `${v}.p[0]`);
          }
          return;
        }
        case 'pattern_expr': {
          this.scopes.push(new Map([['$match', { js: v, kind: 'let' as const }]]));
          const c = p.match_expr ? this.expr(p.match_expr) : `rt.eq(${v}, ${this.expr(p.sub_expr)})`;
          this.scopes.pop();
          conds.push(c);
          plain.push(c);
          return;
        }
        default:
          this.problem(`Muster ${p._kind}`);
      }
    };
    walk(pattern, value);
    return { cond: conds.join(' && ') || 'true', condWithoutBinds: plain.join(' && ') || 'true', binds };
  }

  // -------------------------------------------------------------------------
  // Zuweisbare Ausdrücke

  /** Schreibt `value` an die Stelle, die `e` beschreibt. */
  private assign(e: Node, value: string): string {
    switch (e._kind) {
      case 'load_expr':
      case 'paren_expr':
      case 'inout_expr':
      case 'force_value_expr':
      case 'bind_optional_expr':
      case 'lvalue_to_pointer':
      case 'inject_into_optional':
      case 'dot_self_expr':
        return this.assign(e.sub_expr, value);
      case 'discard_assignment_expr':
        return value;
      case 'declref_expr': {
        const name = nameOf(e.decl);
        if (name === 'self') return `self.v = ${value}`;
        const hit = this.lookup(name);
        if (hit) return hit.kind === 'inout' ? `${hit.js}.v = ${value}` : `${hit.js} = ${value}`;
        const d = this.decls.get(e.decl?.decl_usr);
        if (d) return `${this.need(d)}.set(${value})`;
        this.problem(`Zuweisung an ${name}`);
        return value;
      }
      case 'member_ref_expr': {
        const name = nameOf(e.decl);
        const d = this.decls.get(e.decl?.decl_usr);
        const base = e.base;
        if (d && !d.isStored && !d.wrapper) {
          const inout = !!(d.node.accessors ?? []).find((a: Node) => a.set && !a.implicit)?.implicit_self_decl?.inout;
          return `${this.need(d)}_set(${inout ? this.ref(base) : this.expr(base)}, ${value})`;
        }
        if (this.isSelfValue(base)) return `self.${safe(name)} = ${value}`;
        if (d?.wrapper) return `${this.expr(base)}.${safe(name)} = ${value}`;
        if (!d && name === 'wrappedValue') return `${this.expr(base)}.set(${value})`;
        return this.assign(base, `rt.w(${this.expr(base)}, ${JSON.stringify(name)}, ${value})`);
      }
      case 'subscript_expr': {
        const usr = String(e.decl?.decl_usr ?? '');
        const key = this.key(usr);
        // `text.foregroundColor = …`, das einzige verwendete Attribut
        if (key.startsWith('AttributedString.subscript')) return this.assign(e.base, `rt.tintRuns(${this.expr(e.base)}, ${value})`);
        const args = this.args(e.args);
        if (/^Dictionary/.test(key)) return this.assign(e.base, `rt.dictSet(${this.expr(e.base)}, ${args[0]}, ${value})`);
        return this.assign(e.base, `rt.setAt(${this.expr(e.base)}, ${args[0]}, ${value})`);
      }
      case 'tuple_element_expr':
        return this.assign(e.base, `rt.setAt(${this.expr(e.base)}, ${e['field #']}, ${value})`);
      case 'tuple_expr': {
        const t = this.fresh();
        return `((${t}) => { ${e.elements.map((x: Node, i: number) => `${this.assign(x, `${t}[${i}]`)};`).join(' ')} })(${value})`;
      }
      default:
        this.problem(`Zuweisung ${e._kind}`);
        return value;
    }
  }

  /** `self` ohne Schreibrecht: @State und @Binding werden trotzdem über Setter geschrieben. */
  private isSelfValue(base: Node): boolean {
    while (base?.sub_expr && /load_expr|inout_expr|paren_expr/.test(base._kind)) base = base.sub_expr;
    return base?._kind === 'declref_expr' && nameOf(base.decl) === 'self' && this.selfRef === 'value';
  }

  private ref(e: Node): string {
    let x = e;
    while (x?.sub_expr && /inout_expr|load_expr|paren_expr/.test(x._kind)) x = x.sub_expr;
    if (x._kind === 'declref_expr') {
      const name = nameOf(x.decl);
      if (name === 'self') return this.selfRef === 'inout' ? 'self' : 'rt.ref(() => self, () => {})';
      const hit = this.lookup(name);
      if (hit?.kind === 'inout') return hit.js;
    }
    const v = this.fresh('v');
    return `rt.ref(() => ${this.expr(x)}, (${v}) => { ${this.assign(x, v)}; })`;
  }

  // -------------------------------------------------------------------------
  // Ausdrücke

  key(usr: string): string {
    return this.demangled.get(usr) ?? usr;
  }

  private typeInfo(type: string): TypeInfo | undefined {
    const usr = 's:' + type.replace(/^\$s/, '').replace(/(Sg)?z?D$/, '');
    return this.types.get(usr) ?? this.types.get(usr.replace(/m$/, ''));
  }

  private args(list: Node): string[] {
    const out: string[] = (list?.args ?? []).map((a: Node) => {
      if (a.inout || a.expr?._kind === 'inout_expr') return this.ref(a.expr);
      if (a.expr?._kind === 'default_argument_expr') return 'undefined';
      return this.expr(a.expr);
    });
    return out;
  }

  private static trim(args: string[]): string[] {
    const a = [...args];
    while (a.length && a[a.length - 1] === 'undefined') a.pop();
    return a;
  }

  expr(e: Node): string {
    if (e == null) return 'null';
    switch (e._kind) {
      case 'load_expr':
      case 'paren_expr':
      case 'inject_into_optional':
      case 'function_conversion_expr':
      case 'derived_to_base_expr':
      case 'underlying_to_opaque_expr':
      case 'erasure_expr':
      case 'covariant_function_conversion_expr':
      case 'dot_self_expr':
      case 'force_value_expr':
      case 'collection_upcast_expr':
      case 'try_expr':
      case 'open_existential_expr':
      case 'coerce_expr':
      case 'unresolved_type_conversion_expr':
      case 'actor_isolation_erasure_expr':
      case 'unsafe_expr':
      case 'metatype_conversion_expr':
      case 'vararg_expansion_expr':
        return this.expr(e.sub_expr);
      case 'optional_try_expr':
        return this.expr(e.sub_expr);
      case 'await_expr':
        return `(await ${this.expr(e.sub_expr)})`;
      case 'inout_expr':
        return this.expr(e.sub_expr);
      case 'integer_literal_expr':
      case 'float_literal_expr': {
        const v = String(e.value).replace(/_/g, '');
        return e.negative ? `(-${v})` : v;
      }
      case 'boolean_literal_expr':
        return String(e.value) === 'true' ? 'true' : 'false';
      case 'nil_literal_expr':
        return 'null';
      case 'string_literal_expr':
        return JSON.stringify(e.value ?? '');
      case 'interpolated_string_literal_expr':
        return this.interpolation(e);
      case 'array_expr':
        return this.collection(e);
      case 'dictionary_expr':
        return `rt.dict([${(e.elements ?? []).map((x: Node) => (x._kind === 'tuple_expr' ? `[${x.elements.map((y: Node) => this.expr(y)).join(', ')}]` : this.expr(x))).join(', ')}])`;
      case 'tuple_expr':
        return e.elements?.length ? `[${e.elements.map((x: Node) => this.expr(x)).join(', ')}]` : 'undefined';
      case 'destructure_tuple_expr': {
        const t = this.fresh();
        (e.destructured ?? []).forEach((o: Node, i: number) => this.opaque.set(String(o.identity), `${t}[${i}]`));
        return `((${t}) => ${this.expr(e.result_expr)})(${this.expr(e.sub_expr)})`;
      }
      case 'opaque_value_expr': {
        const hit = this.opaque.get(String(e.identity));
        if (hit) return hit;
        this.problem('undurchsichtiger Wert');
        return 'null';
      }
      case 'property_wrapper_value_placeholder_expr':
        return this.expr(e.original_wrapped_value ?? e.opaque_value_placeholder);
      case 'tuple_element_expr':
        return `${this.expr(e.base)}[${e['field #']}]`;
      case 'ternary_expr':
        return `(${this.expr(e.cond_expr)} ? ${this.expr(e.then_expr)} : ${this.expr(e.else_expr)})`;
      case 'assign_expr':
        return this.assign(e.dest, this.expr(e.src));
      case 'autoclosure_expr':
        return this.autoclosure(e);
      case 'capture_list':
        return this.captureList(e);
      case 'closure_expr':
        return this.closure(e);
      case 'keypath_expr':
        return this.keyPath(e);
      case 'keypath_application_expr':
        return `rt.kp(${this.expr(e.keypath)}, ${this.expr(e.base)})`;
      case 'optional_evaluation_expr': {
        this.optionalBinds.push([]);
        let code = this.expr(e.sub_expr);
        const binds = this.optionalBinds.pop()!;
        for (const b of binds.reverse()) code = `rt.opt(${b.code}, (${b.temp}) => ${code})`;
        return code;
      }
      case 'bind_optional_expr': {
        const code = this.expr(e.sub_expr);
        const temp = this.fresh('o');
        const top = this.optionalBinds[this.optionalBinds.length - 1];
        if (!top) {
          this.problem('Optional ohne Auswertung');
          return code;
        }
        top.push({ temp, code });
        return temp;
      }
      case 'single_value_stmt_expr': {
        const saved = this.breakables;
        this.breakables = [];
        const code = `(() => { ${this.stmt(e.stmt)} })()`;
        this.breakables = saved;
        return code;
      }
      case 'declref_expr':
        return this.declRef(e);
      case 'member_ref_expr':
        return this.memberRef(e);
      case 'subscript_expr': {
        const usr = String(e.decl?.decl_usr ?? '');
        const d = this.decls.get(usr);
        if (d) return `${this.need(d)}(${[this.expr(e.base), ...this.args(e.args)].join(', ')})`;
        if (this.key(usr) === 'Binding.subscript<A>(dynamicMember:)') {
          // `$welle.mitte`
          const field = nameOf((findKeyPath(e.args)?.components ?? []).find((c: Node) => c.decl)?.decl);
          return `rt.subBinding(${this.expr(e.base)}, (x) => x.${safe(field)}, (x, v) => rt.w(x, ${JSON.stringify(field)}, v))`;
        }
        return this.externCall(usr, [this.expr(e.base)], this.args(e.args), e);
      }
      case 'binary_expr':
      case 'prefix_unary_expr':
      case 'postfix_unary_expr':
      case 'call_expr':
        return this.call(e);
      case 'dot_syntax_call_expr':
      case 'constructor_ref_call_expr':
        return this.reference(e);
      case 'type_expr':
        return 'undefined';
      case 'discard_assignment_expr':
        return '_';
      case 'default_argument_expr':
        return 'undefined';
      case 'rebind_self_in_constructor_expr':
        return `self.v = ${this.expr(e.sub_expr)}`;
      case 'if_expr':
        return `(${this.expr(e.cond_expr)} ? ${this.expr(e.then_expr)} : ${this.expr(e.else_expr)})`;
      case 'bridge_to_objc_expr':
      case 'foreign_object_conversion':
        return this.expr(e.sub_expr);
      case 'unresolved_dot_expr': {
        // Statische Werte des Bausatzes, die der Compiler hier nicht aufgelöst hat
        const v = this.defaultValue(`${/HomeStyle/.test(String(e.base?.type)) ? 'HomeStyle' : /Color/.test(String(e.base?.type)) ? 'Color' : '?'}.${e.field}`, '');
        if (v) return v;
        this.problem(`unaufgelöst ${e.base?.type} ${e.field}`);
        return 'null';
      }
      default:
        this.problem(`Ausdruck ${e._kind}`);
        return 'null';
    }
  }

  private collection(e: Node): string {
    const items = (e.elements ?? []).map((x: Node) => this.expr(x)).join(', ');
    const t = String(e.type);
    if (t.startsWith('$sSh')) return `rt.set([${items}])`;
    return `[${items}]`;
  }

  private interpolation(e: Node): string {
    const parts: string[] = [];
    const walk = (n: Node) => {
      if (Array.isArray(n)) return n.forEach(walk);
      if (!n || typeof n !== 'object') return;
      if (n._kind === 'call_expr') {
        const callee = n.fn?.fn;
        const name = nameOf(callee?.decl);
        const a = n.args?.args ?? [];
        if (name === 'appendLiteral') {
          const text = a[0]?.expr?.value ?? '';
          if (text) parts.push(JSON.stringify(text));
          return;
        }
        if (name === 'appendInterpolation') {
          const type = String(a[0]?.expr?.type ?? '');
          const v = this.expr(a[0].expr);
          if (/^\$sS[SJ]D$|^\$sSsD$/.test(type)) parts.push(v);
          else if (/^\$sS[iu]D$|UInt|Int\d+V/.test(type)) parts.push(`rt.int(${v})`);
          else if (/^\$sSdD$|CGFloatV\w*D$|^\$sSfD$/.test(type)) parts.push(`rt.dbl(${v})`);
          else parts.push(`rt.str(${v})`);
          return;
        }
      }
      walk(n.elements ?? null);
    };
    walk(e.appending_expr?.body?.elements ?? []);
    if (!parts.length) return '""';
    return parts.length === 1 && parts[0].startsWith('"') ? parts[0] : `("" + ${parts.map((p) => (p.startsWith('(') || /^["\w$.]+(\(|$)/.test(p) ? p : `(${p})`)).join(' + ')})`;
  }

  private autoclosure(e: Node): string {
    const params: Node[] = e.params?.params ?? [];
    this.scopes.push(new Map());
    const names = params.map((p) => this.bind(nameOf(p.name)));
    const code = this.expr(e.single_expr_body);
    this.scopes.pop();
    return `((${names.join(', ')}) => ${wrapObject(code)})`;
  }

  private captureList(e: Node): string {
    this.scopes.push(new Map());
    let decls = '';
    for (const c of e.captures_list ?? e.capture_list ?? e.captures ?? []) {
      const pb = c.pattern_binding ?? c.binding ?? c;
      if (pb?._kind === 'pattern_binding_decl') decls += this.stmt(pb);
    }
    // Schlüsselpfad als Funktion: { $kp$ = \.x; $0[keyPath: $kp$] }
    const body = e.closure_body ?? e.closure;
    const kp = findKeyPath(e);
    if (kp && !decls) {
      this.scopes.pop();
      return this.keyPath(kp);
    }
    const code = this.expr(body);
    this.scopes.pop();
    return decls ? `(() => { ${decls} return ${code}; })()` : code;
  }

  private closure(e: Node): string {
    this.scopes.push(new Map());
    const params = this.params(e.params);
    const saved = this.breakables;
    this.breakables = [];
    const els: Node[] = e.body?.elements ?? [];
    let code: string;
    const isAsync = /Ya/.test(String(e.type)) && JSON.stringify(e.body).includes('await_expr');
    if (els.length === 1 && els[0]._kind === 'return_stmt' && els[0].result && !isVoid(els[0].result)) code = wrapObject(this.expr(els[0].result));
    else code = this.block(e.body);
    this.breakables = saved;
    this.scopes.pop();
    return `(${isAsync ? 'async ' : ''}(${params}) => ${code})`;
  }

  private keyPath(e: Node): string {
    const x = this.fresh('k');
    let code = x;
    for (const c of e.components ?? []) {
      if (c._kind === 'identity') continue;
      if (c._kind === 'member' || c.decl) {
        const usr = String(c.decl?.decl_usr ?? '');
        code = this.property(usr, nameOf(c.decl), code, String(c.type));
        if (code.includes('undefined')) this.problem(`Schlüsselpfad ${this.key(usr)}`);
      } else if (c['field #'] !== undefined || c.index !== undefined) code = `${code}[${c['field #'] ?? c.index}]`;
      else this.problem(`Schlüsselpfad ${c._kind}`);
    }
    return `((${x}) => ${code})`;
  }

  private declRef(e: Node): string {
    const name = nameOf(e.decl);
    if (name === 'self') {
      const own = this.lookup('self');
      if (own) return own.js;
      // In statischen Funktionen ist `self` der Typ selbst
      return this.selfRef === 'inout' ? 'self.v' : this.selfRef === 'value' ? 'self' : 'undefined';
    }
    const usr = String(e.decl?.decl_usr ?? '');
    if (!usr || this.lookup(name)) {
      const hit = this.lookup(name);
      if (hit) return hit.kind === 'inout' ? `${hit.js}.v` : hit.kind === 'getter' ? `${hit.js}()` : hit.js;
    }
    const d = this.decls.get(usr);
    if (d) {
      if (d.kind === 'var') return `${this.need(d)}()`;
      return this.need(d);
    }
    if (!usr) {
      this.problem(`Name ${name} nicht gefunden`);
      return safe(name);
    }
    return this.externRef(usr, name);
  }

  private externRef(usr: string, name: string): string {
    const kit = this.kit(usr, name);
    if (kit) return kit;
    const key = this.key(usr);
    const v = externValue(key, 'undefined');
    if (v !== undefined) return v;
    // Funktion als Wert, z. B. `.map(String.init)` oder `reduce(0, +)`
    const direct = externCall(key, ['a', 'b', 'c'], this.extern);
    if (direct !== undefined && !key.includes('.')) return `((a, b, c) => ${direct})`;
    this.miss(`REF ${key}`);
    return 'null';
  }

  private property(usr: string, name: string, base: string, type: string): string {
    const d = this.decls.get(usr);
    if (d) {
      // Vom Compiler ergänzt: rawValue, allCases
      if (d.node.implicit && name === 'rawValue') return `${base}.raw`;
      if (d.node.implicit && name === 'allCases') return `${this.need(d.owner!.decl!)}.allCases`;
      if (d.isStatic) return `${this.need(d)}()`;
      if (d.kind === 'case') return base;
      if (d.isStored) {
        if (!d.js && name.startsWith('$')) return `rt.binding(${base}, ${JSON.stringify(name.slice(1))})`;
        if (!d.js && name.startsWith('_')) return `rt.storage(${base}, ${JSON.stringify(name.slice(1))})`;
        return `${base}.${safe(name)}`;
      }
      return `${this.need(d)}(${base})`;
    }
    const kit = this.kit(usr, name);
    if (kit) return kit;
    const v = externValue(this.key(usr), base, type);
    if (v !== undefined) return v;
    this.miss(`VAR ${this.key(usr)}`);
    return `${base}.${safe(name)}`;
  }

  private memberRef(e: Node): string {
    const name = nameOf(e.decl);
    const usr = String(e.decl?.decl_usr ?? '');
    const d = this.decls.get(usr);
    // Statische Mitglieder: Basis ist ein Typ
    if (d?.isStatic) return this.property(usr, name, 'undefined', '');
    const base = e.base?._kind === 'type_expr' ? 'undefined' : this.expr(e.base);
    return this.property(usr, name, base, String(e.base?.type ?? ''));
  }

  /** Methode ohne Aufruf, Enum-Fall oder statischer Wert. */
  private reference(e: Node): string {
    const fn = strip(e.fn);
    const usr = String(fn.decl?.decl_usr ?? '');
    const name = nameOf(fn.decl);
    const d = this.decls.get(usr);
    const selfArg = e.args?.args?.[0];
    // Methode als Wert (`map(label)`): Hülle, die erst `self` nimmt
    if (fn._kind === 'autoclosure_expr') return `${this.expr(fn)}(${this.expr(selfArg?.expr)})`;
    if (d) {
      if (isDerived(d)) return 'rt.eq';
      if (d.kind === 'case') return this.enumCase(d);
      if (d.kind === 'init') return this.initRef(d);
      if (d.isStatic) return this.need(d);
      const self = selfArg?.inout || selfArg?.expr?._kind === 'inout_expr' ? this.ref(selfArg.expr) : this.expr(selfArg?.expr);
      return `((...a) => ${this.need(d)}(${self}, ...a))`;
    }
    const kit = this.kit(usr, name);
    if (kit) return kit;
    const key = this.key(usr);
    const self = selfArg && selfArg.expr?._kind !== 'type_expr' ? this.expr(selfArg.expr) : 'undefined';
    const v = externValue(key, self);
    if (v !== undefined) return v;
    const call = externCall(key, self === 'undefined' ? ['a', 'b', 'c'] : [self, 'a', 'b', 'c'], this.extern);
    if (call !== undefined) return `((a, b, c) => ${call})`;
    this.miss(`REF ${key}`);
    if (!key) this.problem(`leerer Verweis ${fn._kind}`);
    return 'null';
  }

  private enumCase(d: Decl): string {
    return `${this.need(d.owner!.decl!)}.${safe(d.name)}`;
  }

  private initRef(d: Decl): string {
    // Von Swift erzeugter Initialisierer: Felder der Reihe nach
    if (d.node.implicit) return this.need(d.owner!.decl!);
    return this.need(d);
  }

  private call(e: Node): string {
    const fn = strip(e.fn);
    const rawArgs: Node[] = e.args?.args ?? [];
    if (fn._kind === 'dot_syntax_call_expr' || fn._kind === 'constructor_ref_call_expr') {
      const target = strip(fn.fn);
      if (target._kind === 'declref_expr' || target._kind === 'other_constructor_ref_expr') {
        const usr = String(target.decl?.decl_usr ?? '');
        const name = nameOf(target.decl);
        const d = this.decls.get(usr);
        const selfArg = fn.args?.args?.[0];
        const isType = !selfArg || strip(selfArg.expr)._kind === 'type_expr' || (/mD$/.test(String(selfArg.expr?.type)) && !d?.owner?.isExtern);
        if (d) {
          const args = Transpiler.trim(this.args(e.args));
          if (isDerived(d)) return `rt.eq(${args.join(', ')})`;
          if (d.kind === 'case') return `${this.need(d.owner!.decl!)}.${safe(d.name)}(${args.join(', ')})`;
          if (d.kind === 'init') return this.initCall(d, rawArgs, args);
          if (d.isStatic) return `${this.need(d)}(${args.join(', ')})`;
          const inoutSelf = !!selfArg?.inout || selfArg?.expr?._kind === 'inout_expr';
          const self = inoutSelf ? this.ref(selfArg.expr) : this.expr(selfArg?.expr);
          return `${this.need(d)}(${[self, ...args].join(', ')})`;
        }
        const kit = this.kit(usr, name);
        if (kit) {
          const args = Transpiler.trim(this.args(e.args));
          return `${kit}(${[...(isType ? [] : [this.expr(selfArg.expr)]), ...args].join(', ')})`;
        }
        const inout = !!selfArg?.inout || selfArg?.expr?._kind === 'inout_expr';
        return this.externCall(usr, isType ? [] : [this.expr(selfArg.expr)], this.externArgs(usr, e.args), e, inout ? selfArg.expr : undefined, rawArgs);
      }
    }
    if (fn._kind === 'declref_expr') {
      const usr = String(fn.decl?.decl_usr ?? '');
      const name = nameOf(fn.decl);
      const local = this.lookup(name);
      if (!usr || local) return `${this.declRef(fn)}(${Transpiler.trim(this.args(e.args)).join(', ')})`;
      const d = this.decls.get(usr);
      if (d) return `${this.need(d)}(${Transpiler.trim(this.args(e.args)).join(', ')})`;
      const kit = this.kit(usr, name);
      if (kit) return `${kit}(${Transpiler.trim(this.args(e.args)).join(', ')})`;
      return this.externCall(usr, [], this.externArgs(usr, e.args), e, undefined, rawArgs);
    }
    const code = this.expr(fn);
    return `${/^[\w$.]+$/.test(code) ? code : `(${code})`}(${Transpiler.trim(this.args(e.args)).join(', ')})`;
  }

  private initCall(d: Decl, raw: Node[], args: string[]): string {
    if (!d.node.implicit) return `${this.need(d)}(${args.join(', ')})`;
    const info = d.owner!;
    const type = this.need(info.decl!);
    // `rawValue:`-Initialisierer
    if (info.decl!.kind === 'enum') return `${type}.$raw(${args.join(', ')})`;
    // Zuordnung über die Namen der Parameter, denn Swift lässt `let x = 1` aus
    const params: Node[] = d.node.params?.params ?? [];
    const order = info.fields.filter((f) => !(f.isLet && f.init) && f.decl.wrapper !== 'Environment');
    if (params.length === 0 || (params.length === order.length && params.every((p, i) => nameOf(p.name) === order[i].name))) return `${type}(${args.join(', ')})`;
    const given = params.map((p, i) => `${JSON.stringify(nameOf(p.name))}: ${args[i] ?? 'undefined'}`);
    return `${type}.$named({ ${given.join(', ')} })`;
  }

  /** Autoclosures bekannter Operatoren direkt einsetzen. */
  private externArgs(usr: string, list: Node): string[] {
    const op = nameOf({ name: this.key(usr) });
    const lazy = /&&|\|\||\?\?/.test(op);
    return (list?.args ?? []).map((a: Node) => {
      const x = a.expr;
      if (a.inout || x?._kind === 'inout_expr') return this.expr(x);
      if (x?._kind === 'default_argument_expr') return 'undefined';
      if (x?._kind === 'autoclosure_expr' && lazy) return this.expr(x.single_expr_body);
      return this.expr(x);
    });
  }

  private miss(key: string) {
    this.missing.set(key, (this.missing.get(key) ?? 0) + 1);
  }

  private externCall(usr: string, self: string[], args: string[], e: Node, inoutSelf?: Node, rawArgs?: Node[]): string {
    const key = this.key(usr);
    const all = [...self, ...args];
    // Zuweisungsoperatoren: erstes Argument wird geschrieben
    const m = /^static .*?(?:\.| )?([-+*/%&|^]=|<<=|>>=) infix/.exec(key);
    if (m && rawArgs) {
      const op = externCall(key.replace(`${m[1]} infix`, `${m[1].slice(0, -1)} infix`), args, this.extern, String(rawArgs[0]?.expr?.type));
      if (op === undefined) this.miss(key);
      return `(${this.assign(rawArgs[0].expr, op ?? 'null')})`;
    }
    const code = externCall(key, all, this.extern, String(e.type), rawArgs?.map((a) => String(a.expr?.type)));
    if (code === undefined) {
      this.miss(key);
      return `rt.missing(${JSON.stringify(key)})`;
    }
    if (inoutSelf) {
      // Verändernde Methoden liefern [neuer Wert, Ergebnis] oder nur den neuen Wert
      if (code.startsWith('MUT2 ')) {
        const t = this.fresh();
        return `((${t}) => (${this.assign(inoutSelf, `${t}[0]`)}, ${t}[1]))(${code.slice(5)})`;
      }
      if (code.startsWith('MUT ')) return `(${this.assign(inoutSelf, code.slice(4))})`;
    }
    if (/^MUT2? /.test(code)) {
      this.problem(`verändernder Aufruf ohne Ziel: ${key}`);
      return code.replace(/^MUT2? /, '');
    }
    return code;
  }
}

// ---------------------------------------------------------------------------

function strip(e: Node): Node {
  while (e && e.sub_expr && /^(paren_expr|function_conversion_expr|load_expr|covariant_function_conversion_expr|force_value_expr|actor_isolation_erasure_expr|dot_self_expr)$/.test(e._kind)) {
    if (e._kind === 'force_value_expr' || e._kind === 'load_expr') {
      const inner = strip(e.sub_expr);
      return inner._kind === 'type_expr' ? inner : e;
    }
    e = e.sub_expr;
  }
  return e;
}

function unwrapPattern(p: Node): Node {
  while (p && /^(pattern_typed|pattern_paren|pattern_binding|pattern_let|pattern_var)$/.test(p._kind)) p = p.sub_pattern;
  return p;
}

/** Vom Compiler erzeugter Vergleich */
const isDerived = (d: Decl) => d.kind === 'func' && !!d.node.implicit && (d.name === '==' || d.name.startsWith('__derived'));
const isVoid = (e: Node) => e._kind === 'tuple_expr' && !(e.elements ?? []).length;
const wrapObject = (code: string) => (code.startsWith('{') ? `(${code})` : code);

function rangeStart(range: Node): number | undefined {
  if (range == null) return undefined;
  if (typeof range === 'object') {
    const s = range.start ?? range[0];
    return typeof s === 'object' ? s.offset : typeof s === 'number' ? s : undefined;
  }
  return undefined;
}

function findKeyPath(n: Node): Node | undefined {
  let found: Node | undefined;
  const walk = (x: Node) => {
    if (found || !x || typeof x !== 'object') return;
    if (Array.isArray(x)) return x.forEach(walk);
    if (x._kind === 'keypath_expr') {
      found = x;
      return;
    }
    Object.values(x).forEach(walk);
  };
  walk(n);
  return found;
}
