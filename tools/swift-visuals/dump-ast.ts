/**
 * Gibt die Syntaxbäume der Lektionsgrafiken aus dem Swift-Projekt aus, die Vorstufe von port.ts.
 * Nur auf dem Mac mit Xcode. Das Swift-Projekt wird nur gelesen.
 *
 *   npm run dump-swift-visuals -- <Arbeitsordner außerhalb des Repos> [--swift-repo <Pfad>]
 *
 * Ergebnis im Arbeitsordner: `src` (Kopie der Quellen), `ast/<Datei>.json`, `keys.json` (Kennung → lesbarer
 * Name aller verwendeten Funktionen) und `roots.json` (Name im Feld `visual` → Swift-Typ). Braucht rund 1,5 GB Platz.
 *
 * `-dump-ast-format json` bringt den Compiler bei manchen Ausdrücken zum Absturz. ast-workarounds.patch schreibt
 * die betroffenen Stellen in der Kopie gleichbedeutend um.
 */
import { execFile, execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { basename, join, relative, resolve } from 'node:path';

import { resolveFigure } from '../../src/visuals/registry';

const ROOT = resolve(__dirname, '../..');
const args = process.argv.slice(2);
const at = args.indexOf('--swift-repo');
const config = JSON.parse(readFileSync(join(ROOT, 'tools/content.config.json'), 'utf8')) as { swiftRepo: string };
const repo = resolve(ROOT, at >= 0 ? args.splice(at, 2)[1] : config.swiftRepo);
if (!args[0]) throw new Error('Arbeitsordner fehlt');
const work = resolve(args[0]);
const src = join(work, 'src');
const ast = join(work, 'ast');
const app = [join(repo, 'UniMathe/UniMathe'), join(repo, 'UniMathe'), repo].find((p) => existsSync(join(p, 'Views/LessonVectorVisuals.swift')));
if (!app) throw new Error(`Views/LessonVectorVisuals.swift nicht gefunden unter ${repo}`);

mkdirSync(ast, { recursive: true });
const swiftFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? swiftFiles(join(dir, e.name)) : e.name.endsWith('.swift') ? [join(dir, e.name)] : []));
const files = swiftFiles(app).map((f) => {
  const copy = join(src, relative(app, f));
  cpSync(f, copy, { force: true });
  return copy;
});

try {
  execFileSync('patch', ['-p1', '--forward', '--silent', '-d', src, '-i', join(__dirname, 'ast-workarounds.patch')], { stdio: 'pipe' });
} catch (e) {
  console.warn(`ast-workarounds.patch passt nicht mehr ganz:\n${String((e as { stdout?: Buffer }).stdout ?? e)}`);
}

// Grafiken, die eine Lektion verwendet und die es in Android noch nicht als Animation gibt (src/visuals/registry.ts)
(globalThis as { __DEV__?: boolean }).__DEV__ = false; // registry.ts warnt sonst bei jeder fehlenden Grafik
const used = new Set<string>();
for (const lang of ['de', 'en']) {
  const dir = join(ROOT, 'assets/content', lang, 'lessons');
  for (const f of readdirSync(dir)) for (const m of readFileSync(join(dir, f), 'utf8').matchAll(/"visual":\s*"([^"]+)"/g)) used.add(m[1]);
}
const table = readFileSync(join(src, 'Views/LessonVectorVisuals.swift'), 'utf8');
const roots: Record<string, string> = {};
for (const [, name, type] of table.matchAll(/case "(\w+)": return AnyView\((\w+)\(\)\)/g)) if (used.has(name) && !resolveFigure(name, 'de')) roots[name] = type;
writeFileSync(join(work, 'roots.json'), JSON.stringify(roots, null, 1));

const primary = files.filter((f) => /^Lesson(\w+Visuals|SequenceKit)\.swift$/.test(basename(f)) && basename(f) !== 'LessonVectorVisuals.swift');
const sdk = execFileSync('xcrun', ['--sdk', 'iphonesimulator', '--show-sdk-path'], { encoding: 'utf8' }).trim();
const run = (batch: string[]) =>
  new Promise<void>((done, fail) => {
    const chosen = new Set(batch);
    const list = files.flatMap((f) => (chosen.has(f) ? ['-primary-file', f] : [f]));
    const outputs = batch.flatMap((f) => ['-o', join(ast, `${basename(f, '.swift')}.json`)]);
    const flags = `-frontend -dump-ast -dump-ast-format json -target arm64-apple-ios17.0-simulator -swift-version 5 -module-name UniMathe -D DEBUG`.split(' ');
    execFile('xcrun', ['swiftc', ...flags, '-sdk', sdk, '-module-cache-path', join(work, 'modules'), ...list, ...outputs], { maxBuffer: 1 << 28 }, (error, _out, err) => {
      const failed = error && err.split('\n').filter((l) => l.includes('error:'));
      if (failed) fail(new Error(`${batch.map((f) => basename(f)).join(', ')}:\n${failed.slice(0, 5).join('\n') || error.message}`));
      else done();
    });
  });

/** Alle Kennungen verwendeter Deklarationen, lesbar gemacht */
function writeKeys() {
  const usrs = new Set<string>();
  for (const f of readdirSync(ast).filter((n) => n.endsWith('.json')))
    for (const m of readFileSync(join(ast, f), 'utf8').matchAll(/"decl_usr":\s*"((?:[^"\\]|\\.)+)"/g)) usrs.add(JSON.parse(`"${m[1]}"`) as string);
  const list = [...usrs].sort();
  const names = execFileSync('xcrun', ['swift-demangle', '--simplified', '--compact'], {
    input: list.map((u) => (u.startsWith('s:') ? `$s${u.slice(2)}` : u)).join('\n'),
    encoding: 'utf8',
    maxBuffer: 1 << 28,
  }).split('\n');
  writeFileSync(join(work, 'keys.json'), JSON.stringify(Object.fromEntries(list.map((u, i) => [u, names[i]])), null, 1));
  return list.length;
}

async function main() {
  const size = 6;
  const queue = Array.from({ length: Math.ceil(primary.length / size) }, (_, i) => primary.slice(i * size, (i + 1) * size));
  const total = queue.length;
  let ready = 0;
  const broken: string[] = [];
  await Promise.all(
    Array.from({ length: Math.max(1, Math.min(4, availableParallelism() >> 1)) }, async () => {
      for (let batch = queue.shift(); batch; batch = queue.shift()) {
        // Ein Absturz betrifft oft nur eine Datei: dann einzeln weiter und die eine nennen.
        await run(batch).catch(async () => {
          for (const f of batch) await run([f]).catch((e: Error) => broken.push(e.message));
        });
        console.log(`${++ready}/${total}`);
      }
    }),
  );
  console.log(`${primary.length - broken.length} Syntaxbäume, ${Object.keys(roots).length} Grafiken, ${writeKeys()} Kennungen`);
  if (broken.length) {
    console.error(`\nOhne Syntaxbaum (nur schlimm, wenn port.ts Grafiken daraus braucht):\n${broken.join('\n')}`);
    process.exitCode = 1;
  }
}
main().catch((e: unknown) => {
  console.error(e);
  process.exitCode = 1;
});
