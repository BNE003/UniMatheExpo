/**
 * Übersetzt die Grafiken der sichtbaren Lektionen nach src/visuals/lessons.
 *
 *   npm run port-visuals -- <Ordner mit den Syntaxbäumen>
 *
 * Die Syntaxbäume (`ast/*.json`, `keys.json`) erzeugt `npm run dump-swift-visuals` (dump-ast.ts).
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

import { Transpiler, type Module } from './transpile';

const ROOT = resolve(__dirname, '../..');
const OUT = join(ROOT, 'src/visuals/lessons');
const work = process.argv[2];
if (!work) throw new Error('Ordner mit den Syntaxbäumen fehlt');

/** Name im Feld `visual` → Typ, aus dem `switch` in LessonVectorVisuals.swift */
const roots = JSON.parse(readFileSync(join(work, 'roots.json'), 'utf8')) as Record<string, string>;
const keys = new Map(Object.entries(JSON.parse(readFileSync(join(work, 'keys.json'), 'utf8')) as Record<string, string>));

const HOME = 'background card border ink secondary tertiary accent accentText accentSoft headerTint success navy'.split(' ');
const kit = (usr: string, name: string): string | undefined => {
  const key = keys.get(usr) ?? '';
  if (key.startsWith('static HomeStyle.')) {
    if (name === 'yellow') return 'rt.color.brandYellow';
    if (HOME.includes(name)) return `rt.color.${name}`;
  }
  switch (key) {
    case 'seqText(_:_:)':
      return 'rt.text';
    case 'seqNumber(_:_:fixed:)':
      return 'rt.seqNumber';
    case 'static SettingsModel.shared':
      return 'null';
    case 'SettingsModel.language':
      return 'rt.lang()';
    case 'AppLanguage.english(_:)':
      return '"english"';
    case 'AppLanguage.german(_:)':
      return '"german"';
    case 'LessonMathLabel.init(_:size:bold:alignment:slot:)':
      return 'rt.v.math';
    case 'static LessonMathLabel.spoken(_:)':
      return 'rt.spoken';
    case 'BaselineFlow.init(spacing:lineSpacing:centered:)':
      return 'rt.v.flowLayout';
    case 'ExamGridPattern.init(spacing:color:lineWidth:)':
      return 'rt.v.paperGrid';
    case 'LessonInteractionReporter.used()':
      return 'rt.used';
    default:
      return undefined;
  }
};

const names = readdirSync(join(work, 'ast'))
  .filter((f) => /^Lesson\w+\.json$/.test(f) && f !== 'LessonVectorVisuals.json')
  .map((f) => f.replace('.json', ''));
const started = Date.now();
const modules: Module[] = names.map((file) => ({
  file,
  tree: JSON.parse(readFileSync(join(work, 'ast', `${file}.json`), 'utf8')),
  source: readFileSync(join(work, 'src/Views', `${file}.swift`), 'utf8'),
}));
console.log(`${names.length} Syntaxbäume gelesen (${Date.now() - started} ms)`);

const t = new Transpiler(modules, keys, kit);
const { files, registry } = t.run(new Map(Object.entries(roots)));
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
let bytes = 0;
for (const f of files) {
  writeFileSync(join(OUT, `${f.file}.js`), f.code);
  bytes += f.code.length;
}
const byFile = new Map<string, string[]>();
for (const [visual, r] of [...registry].sort(([a], [b]) => a.localeCompare(b))) byFile.set(r.file, [...(byFile.get(r.file) ?? []), `  ${/^\w+$/.test(visual) ? visual : JSON.stringify(visual)}: () => require('./${r.file}').${r.js},`]);
writeFileSync(
  join(OUT, 'index.ts'),
  `// Erzeugt mit \`npm run port-visuals\`. Nicht von Hand ändern.\n/* eslint-disable */\n` +
    `/** Grafik der Lektion → Ansicht; die Datei wird erst beim ersten Gebrauch ausgeführt. */\nexport const lessonVisuals: Record<string, () => (...args: unknown[]) => unknown> = {\n${[...byFile].sort(([a], [b]) => a.localeCompare(b)).flatMap(([, l]) => l).join('\n')}\n};\n`,
);
console.log(`${registry.size} Grafiken, ${files.length} Dateien, ${(bytes / 1e6).toFixed(1)} MB`);
const missing = [...t.missing].sort((a, b) => b[1] - a[1]);
if (missing.length) console.log(`\nOhne Zuordnung (${missing.length}):\n${missing.map(([k, n]) => `${n}\t${k}`).join('\n')}`);
if (t.problems.length) {
  const groups = new Map<string, string[]>();
  for (const p of t.problems) {
    const i = p.indexOf(': ');
    const k = p.slice(i + 2);
    groups.set(k, [...(groups.get(k) ?? []), p.slice(0, i)]);
  }
  console.log(`\nProbleme (${t.problems.length}):\n${[...groups].sort((a, b) => b[1].length - a[1].length).slice(0, 60).map(([k, l]) => `${l.length}\t${k}\t${l.slice(0, 3).join(', ')}`).join('\n')}`);
}
if (missing.length || t.problems.length) process.exitCode = 1;
