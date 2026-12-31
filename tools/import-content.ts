/**
 * Übernimmt die Kursinhalte aus dem SwiftUI-Projekt (nur lesend) nach assets/content/.
 *
 *   npm run import-content
 *   npm run import-content -- --swift-repo /pfad/zu/UniMatheApp
 *   npm run import-content -- --update-ids     # bewusst geänderte Aufgaben-IDs übernehmen
 *
 * Ergebnis (assets/content/):
 *   manifest.json                       Kurse, sichtbare und abgelöste Themen, Klausuren, Quell-Commit
 *   catalog.json                        katalog.json ohne Entwürfe
 *   curriculum.json                     Themen der Modulpläne (themen.json)
 *   progressMigration.json              migration_1_to_2.json
 *   legacySteps.json                    fortschritt_v1.json
 *   formulas/<kachel-id>.json           gesetzte Kachel-Formel als SVG in currentColor
 *   <lang>/lessons/<datei>.json         Schritt-für-Schritt-Lektionen (beispiele/), auch fürs Archiv
 *   <lang>/exercises/<datei>.json       Übungen (aufgaben/), auch fürs Archiv
 *   <lang>/summaries/<datei>.json       Zusammenfassungen (lerninhalt/), auch für Kurse
 *   <lang>/exams/<klausur>.json         Probeklausuren (klausuren/)
 *   <lang>/flashcards.json              Karteikarten je Thema (karteikarten/karteikarten.json)
 *   <lang>/searchTerms.json             Suchbegriffe je Kachel (suche.json)
 *   <lang>/stepIds.json                 Schritt-IDs je Kachel, wie die App sie zeigt
 * Dazu: src/content/generated/registry.ts (statische require()-Liste für Metro),
 *   docs/content-import-report.md (Prüfbericht), tools/content-ids.lock.json (Titel je stabiler Aufgaben-ID).
 *
 * Welche Datei zu welcher Kachel gehört, steht im Katalog (Models/Catalog.swift). Dateien liegen nur einmal vor,
 * auch wenn mehrere Kacheln sie benutzen. Entwürfe (`draft`) bleiben wie in der iOS-Store-Version draußen:
 * Kacheln, Kapitel, Schritte, Übungen und Karteikarten. Geschrieben wird erst, wenn alle Prüfungen bestanden sind.
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { z } from 'zod';

import type {
  Catalog,
  CatalogTile,
  ContentManifest,
  CurriculumTopic,
  Difficulty,
  ExamEntry,
  ExerciseFile,
  FormulaGraphic,
  Lang,
  Lesson,
  Localized,
  ProgressMigrationMap,
  TopicEntry,
} from '../src/content/types';
import { cutLesson } from '../src/domain/excerpt';

// ---------------------------------------------------------------------------
// Konfiguration

const ROOT = resolve(__dirname, '..');
const CONFIG = JSON.parse(readFileSync(join(__dirname, 'content.config.json'), 'utf8')) as {
  swiftRepo: string;
  appDir: string;
};

const args = process.argv.slice(2);
const argValue = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const SWIFT_REPO = resolve(argValue('--swift-repo') ?? CONFIG.swiftRepo);
const UPDATE_IDS = args.includes('--update-ids');
const SRC = join(SWIFT_REPO, CONFIG.appDir);

const OUT = join(ROOT, 'assets/content');
const REGISTRY = join(ROOT, 'src/content/generated/registry.ts');
const REPORT = join(ROOT, 'docs/content-import-report.md');
const ID_LOCK = join(__dirname, 'content-ids.lock.json');
const LANGS: Lang[] = ['de', 'en'];
const CONTENT_PATHS = [
  'lerninhalt', 'beispiele', 'aufgaben', 'klausuren', 'karteikarten', 'Assets.xcassets/Formeln',
  'katalog.json', 'themen.json', 'suche.json', 'migration_1_to_2.json', 'fortschritt_v1.json',
];

// ---------------------------------------------------------------------------
// Schemas (entsprechen den Swift-Decodable-Modellen)

/** Swift: decodeIfPresent akzeptiert fehlende Felder und null. */
const undef = <T>(v: T | null | undefined) => v ?? undefined;

const IndexSchema = z.object({
  topics: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      filename: z.string(),
      subTopics: z
        .array(z.object({ id: z.string(), title: z.string(), filename: z.string().nullish().transform(undef) }))
        .nullish()
        .transform(undef),
    }),
  ),
});

interface MathTopicJson {
  id: string;
  title: string;
  icon: string;
  description: string;
  subTopics?: MathTopicJson[];
  markdownContent?: string;
}
const MathTopicSchema: z.ZodType<MathTopicJson, z.ZodTypeDef, unknown> = z.lazy(() =>
  z.object({
    id: z.string(),
    title: z.string(),
    icon: z.string(),
    description: z.string(),
    subTopics: z.array(MathTopicSchema).nullish().transform(undef),
    markdownContent: z.string().nullish().transform(undef),
  }),
);

/** Erklärvideo im Schritt (LessonVideo in LessonVideoView.swift), gehostet auf Cloudflare R2. */
const LessonVideoSchema = z.object({
  id: z.string(),
  title: z.string(),
  url: z.string().url(),
  poster: z.string().url().nullish().transform(undef),
  durationSeconds: z.number().nullish().transform(undef),
  summary: z.string().nullish().transform(undef),
});

/** Verständnisfrage im Schritt (LessonCheck). */
const LessonCheckSchema = z.object({
  question: z.string().nullish().transform(undef),
  options: z
    .array(z.object({ text: z.string(), correct: z.boolean(), feedback: z.string().nullish().transform(undef) }))
    .min(2),
});

const optional = <T extends z.ZodTypeAny>(schema: T) => schema.nullish().transform(undef);
const uuid = z.string().uuid().transform((id) => id.toLowerCase());

/** Aufgabe im Schritt (LessonTask in LessonTaskView.swift). Unlesbare Aufgaben entfallen wie in iOS. */
const LessonTaskSchema = z.object({
  type: z.enum(['drag', 'findError', 'exam']),
  question: optional(z.string()),
  solution: optional(z.string()),
  layout: optional(z.enum(['lines', 'baskets', 'order'])),
  tiles: optional(z.array(z.string())),
  targets: optional(z.array(z.number().int())),
  baskets: optional(z.array(z.string())),
  hints: optional(z.array(z.object({ tile: z.number().int(), target: optional(z.number().int()), text: z.string() }))),
  hint: optional(z.string()),
  lines: optional(z.array(z.string())),
  errorLine: optional(z.number().int()),
  lineFeedback: optional(z.array(z.string())),
  points: optional(z.number().int()),
  tip: optional(z.string()),
  parts: optional(z.array(z.object({ label: optional(z.string()), text: z.string() }))),
  advice: optional(z.string()),
  sketch: optional(z.string()),
  entryTest: optional(z.boolean()),
});

const draft = optional(z.boolean());
const published = <T extends { draft?: boolean }>(items: T[]) =>
  items.filter((i) => i.draft !== true).map(({ draft: _, ...rest }) => rest);

const LessonSchema = z.object({
  id: optional(z.string()),
  topic: z.string(),
  steps: z
    .array(
      z.object({
        id: uuid,
        text: z.string(),
        formula: optional(z.string()),
        explanation: optional(z.string()),
        section: optional(z.string()),
        visual: optional(z.string()),
        insight: optional(z.string()),
        video: optional(LessonVideoSchema),
        check: optional(LessonCheckSchema),
        task: optional(z.unknown()),
        draft,
      }),
    )
    .transform(published),
});

const ExerciseSchema = z.object({
  id: z.number().int(),
  topic: z.string(),
  title: z.string(),
  description: z.string(),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  points: z.number(),
  solutionSteps: z.array(z.string()).min(1),
});
const ExerciseFileSchema = z.object({
  exercises: z
    .array(ExerciseSchema.extend({ examTypical: optional(z.boolean()), video: optional(LessonVideoSchema), draft }))
    .transform(published),
});

const LocalizedSchema = z.object({ de: z.string(), en: z.string() });
const CatalogSchema = z.object({
  courses: z.array(
    z.object({
      id: z.string(),
      title: LocalizedSchema,
      shortTitle: optional(LocalizedSchema),
      groups: z
        .array(z.object({ id: z.string(), illustration: z.string(), title: LocalizedSchema, shortTitle: LocalizedSchema }))
        .nullish()
        .transform((g) => g ?? []),
      searchPrompt: optional(LocalizedSchema),
    }),
  ),
  tiles: z.array(
    z.object({
      id: z.string(),
      course: z.string(),
      group: optional(z.string()),
      title: LocalizedSchema,
      cardTitle: optional(LocalizedSchema),
      formula: optional(z.string()),
      topicIds: z.array(z.string()).nullish().transform((t) => t ?? []),
      keywords: optional(LocalizedSchema),
      lesson: optional(LocalizedSchema),
      exercises: optional(LocalizedSchema),
      archive: optional(LocalizedSchema),
      archiveLesson: optional(LocalizedSchema),
      replaces: optional(z.string()),
      steps: optional(z.array(z.tuple([uuid, uuid]))),
      retired: optional(z.boolean()),
      englishOutdated: optional(z.boolean()),
      glyph: optional(LocalizedSchema.extend({ style: z.enum(['symbol', 'italic', 'upright']).catch('upright') })),
      requires: z.array(z.string()),
      exams: z.array(z.string()),
      chapters: z
        .array(
          z.object({
            id: z.string(),
            title: LocalizedSchema,
            topicIds: z.array(z.string()),
            level: z.enum(['basic', 'standard', 'advanced']).catch('standard'),
            minutes: z.number().int(),
            firstStep: uuid,
            draft,
          }),
        )
        .transform(published),
      draft,
    }),
  ),
});

const CurriculumSchema = z.object({
  topics: z.array(
    z.object({
      id: z.string(),
      de: z.string(),
      en: z.string(),
      requires: optional(z.array(z.string())),
      tiles: optional(z.array(z.string())),
      mentionedIn: optional(z.array(z.string())),
    }),
  ),
});
const SearchTermsSchema = z.record(z.object({ de: z.array(z.string()), en: z.array(z.string()) }).partial());
const LegacyStepsSchema = z.record(z.array(uuid));
const MigrationSchema = z.object({
  version: z.number().int(),
  steps: z.array(z.object({ from: z.string(), step: uuid, to: z.string(), newStep: uuid, video: optional(z.string()) })),
  chapters: z.record(z.array(z.object({ topic: z.string(), lastStep: z.number().int() }))),
  englishTotals: z.record(z.number().int()),
});

/** Text in beiden Sprachen oder ein String für beide (LocalizedText in Models/Flashcards.swift). */
const LocalizedTextSchema = z.union([
  z.string().transform((s) => ({ de: s, en: s })),
  z.object({ de: z.string(), en: z.string().nullish() }).transform((t) => ({ de: t.de, en: t.en ?? t.de })),
]);
const FLASHCARD_KINDS = [
  'definition', 'theorem', 'axiom', 'formula', 'exercise', 'example',
  'counterexample', 'mistake', 'proof', 'method', 'test', 'intuition',
] as const;
const FlashcardFileSchema = z.object({
  decks: z.array(
    z.object({
      topicID: z.string(),
      cards: z.array(
        z.object({
          id: z.string(),
          type: z.enum(FLASHCARD_KINDS).nullish().transform(undef),
          question: LocalizedTextSchema,
          formula: LocalizedTextSchema.nullish().transform(undef),
          answerFormula: LocalizedTextSchema.nullish().transform(undef),
          answer: LocalizedTextSchema.nullish().transform(undef),
          explanation: LocalizedTextSchema.nullish().transform(undef),
          draft,
        }),
      ).transform(published),
    }),
  ),
});

const ExamSchema = z.object({
  exam: z.object({
    title: z.string(),
    subtitle: z.string(),
    duration: z.number(),
    totalPoints: z.number(),
    difficulty: z.string(),
    language: z.string(),
    instructions: z.string(),
  }),
  exercises: z.array(ExerciseSchema.extend({ difficulty: z.string() })).min(1),
});

// ---------------------------------------------------------------------------
// Hilfsfunktionen

const sourceFiles = new Set<string>();
const issues: string[] = [];
const errors: string[] = [];

function readJson<T>(relPath: string, schema: z.ZodType<T, z.ZodTypeDef, unknown>): T {
  const abs = join(SRC, relPath);
  sourceFiles.add(relPath);
  const raw = JSON.parse(readFileSync(abs, 'utf8'));
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.issues.slice(0, 3).map((i) => `${i.path.join('.')}: ${i.message}`);
    throw new Error(`Schemafehler in ${relPath}: ${first.join('; ')}`);
  }
  return parsed.data;
}

function firstExisting(candidates: string[]): string | undefined {
  return candidates.find((c) => existsSync(join(SRC, c)));
}

/** Ausgabedateien; geschrieben wird erst, wenn alle Prüfungen bestanden sind. */
const outputs = new Map<string, string>();
const registry = new Map<string, string>();
function writeJson(relPath: string, data: unknown) {
  outputs.set(relPath, JSON.stringify(data) + '\n');
}
const register = (key: string, relPath: string) => registry.set(key, relPath);

/** Gleiche Prüfungen wie UniMathe/tools/content_lib.py: check_tex */
const texIssueCounts = new Map<string, number>();
function checkTex(text: string, where: string) {
  const problems: string[] = [];
  if (/[\x07\x08\x0b\x0c]/.test(text)) problems.push('Steuerzeichen');
  if (count(text, '{') !== count(text, '}')) problems.push('{ } unausgeglichen');
  if (count(text, '\\(') !== count(text, '\\)')) problems.push('\\( \\) unausgeglichen');
  if (count(text.replaceAll('\\$', ''), '$') % 2 !== 0) problems.push('$ unausgeglichen');
  for (const p of problems) {
    texIssueCounts.set(p, (texIssueCounts.get(p) ?? 0) + 1);
    if (issues.length < 400) issues.push(`LaTeX (${p}): ${where}`);
  }
}
const count = (s: string, sub: string) => s.split(sub).length - 1;

function swiftColorToHex(r: number, g: number, b: number) {
  const h = (v: number) =>
    Math.round(Math.min(1, Math.max(0, v)) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`.toUpperCase();
}

function git(...gitArgs: string[]) {
  return execFileSync('git', ['-C', SWIFT_REPO, ...gitArgs], { encoding: 'utf8' }).trim();
}

// ---------------------------------------------------------------------------
// Import

type Step = z.output<typeof LessonSchema>['steps'][number];

/** Prüft alle Texte eines Schritts und liest die Aufgabe; unlesbare Aufgaben entfallen. */
function cleanStep({ task: rawTask, ...step }: Step, where: string): Lesson['steps'][number] {
  for (const key of ['text', 'formula', 'explanation', 'insight'] as const) {
    const v = step[key];
    if (v) checkTex(v, `${where} ${key}`);
  }
  if (step.formula?.includes('$')) issues.push(`$ in formula: ${where}`);
  if (step.video?.summary) checkTex(step.video.summary, `${where} video.summary`);
  if (step.check) {
    if (step.check.question) checkTex(step.check.question, `${where} check.question`);
    step.check.options.forEach((o, k) => {
      checkTex(o.text, `${where} check.option ${k + 1}`);
      if (o.feedback) checkTex(o.feedback, `${where} check.feedback ${k + 1}`);
    });
    if (!step.check.options.some((o) => o.correct)) errors.push(`Verständnisfrage ohne richtige Antwort: ${where}`);
  }
  if (rawTask === undefined) return step;

  const parsed = LessonTaskSchema.safeParse(rawTask);
  if (!parsed.success) {
    issues.push(`Aufgabe nicht lesbar, entfällt wie in iOS: ${where} (${parsed.error.issues[0].path.join('.')}: ${parsed.error.issues[0].message})`);
    return step;
  }
  const task = parsed.data;
  const texts = [
    task.question, task.solution, task.hint, task.tip, task.advice, ...(task.tiles ?? []), ...(task.baskets ?? []),
    ...(task.lineFeedback ?? []), ...(task.hints ?? []).map((h) => h.text), ...(task.parts ?? []).map((p) => p.text),
    ...(task.lines ?? []).map((l) => l.replace(/\{\{\d+\}\}/g, '')),
  ];
  for (const text of texts) if (text) checkTex(text, `${where} task`);
  const broken = (what: string) => issues.push(`Aufgabe unvollständig (${what}): ${where}`);
  if (task.type === 'drag') {
    const fields =
      task.layout === 'baskets' ? (task.baskets?.length ?? 0)
      : task.layout === 'lines' ? new Set((task.lines ?? []).join(' ').match(/\{\{\d+\}\}/g)).size
      : (task.tiles?.length ?? 0);
    if (!task.layout || !task.tiles?.length || task.targets?.length !== task.tiles.length) broken('layout/tiles/targets');
    else if (task.targets.some((t) => t < -1 || t >= fields)) broken('targets außerhalb der Felder');
  }
  if (task.type === 'findError' && (task.errorLine === undefined || !task.lines?.[task.errorLine])) broken('errorLine');
  if (task.type === 'exam' && !task.parts?.length) broken('parts');
  return { ...step, task };
}

const lessons = new Map<string, Lesson>();
function importLesson(lang: Lang, name: string): Lesson | undefined {
  const key = `${lang}/lessons/${name}`;
  const known = lessons.get(key);
  if (known) return known;
  const file = `beispiele/${lang}/${name}.json`;
  if (!existsSync(join(SRC, file))) {
    errors.push(`Lektion fehlt: ${file}`);
    return undefined;
  }
  const raw = readJson(file, LessonSchema);
  const lesson: Lesson = { ...raw, steps: raw.steps.map((s, i) => cleanStep(s, `${file} Schritt ${i + 1}`)) };
  if (!lesson.steps.length) errors.push(`Lektion ohne freigegebene Schritte: ${file}`);
  if (new Set(lesson.steps.map((s) => s.id)).size !== lesson.steps.length) errors.push(`Doppelte Schritt-IDs: ${file}`);
  lessons.set(key, lesson);
  writeJson(`${key}.json`, lesson);
  register(key, `${key}.json`);
  return lesson;
}

const exerciseFiles = new Map<string, ExerciseFile>();
function importExercises(lang: Lang, name: string): ExerciseFile | undefined {
  const key = `${lang}/exercises/${name}`;
  const known = exerciseFiles.get(key);
  if (known) return known;
  const file = `aufgaben/${lang}/${name}.json`;
  if (!existsSync(join(SRC, file))) {
    errors.push(`Übungen fehlen: ${file}`);
    return undefined;
  }
  const data = readJson(file, ExerciseFileSchema);
  if (!data.exercises.length) errors.push(`Datei ohne freigegebene Übungen: ${file}`);
  if (new Set(data.exercises.map((e) => e.id)).size !== data.exercises.length) errors.push(`Doppelte Aufgaben-IDs in ${file}`);
  for (const e of data.exercises) {
    checkTex(e.title, `${file} #${e.id} title`);
    checkTex(e.description, `${file} #${e.id} description`);
    e.solutionSteps.forEach((st, n) => checkTex(st, `${file} #${e.id} Schritt ${n + 1}`));
  }
  exerciseFiles.set(key, data);
  writeJson(`${key}.json`, data);
  register(key, `${key}.json`);
  return data;
}

/**
 * SVG aus tools/formeln_erzeugen.js für react-native-svg: Farbe `currentColor`, keine verschachtelten <svg>
 * (dort gingen Versatz und Beschnitt verloren). MathJax setzt sie nur für den gestreckten Strich „∣“.
 */
function formulaGraphic(tileId: string): FormulaGraphic | undefined {
  const file = `Assets.xcassets/Formeln/formel-${tileId}.imageset/formel-${tileId}.svg`;
  if (!existsSync(join(SRC, file))) {
    errors.push(`Formelgrafik fehlt: ${file}`);
    return undefined;
  }
  sourceFiles.add(file);
  const source = readFileSync(join(SRC, file), 'utf8').trim();
  const size = source.match(/^<svg [^>]*width="([\d.]+)" height="([\d.]+)"/);
  const svg = source
    .replaceAll('#000000', 'currentColor')
    .replace(/ class="[^"]*"/g, '')
    .replace(/<svg width="[\d.]+" height="[\d.]+" y="([-\d.]+)" x="([-\d.]+)" viewBox="0 ([-\d.]+) [\d.]+ ([\d.]+)"><path d="M139 -249H137Q125 [^"]*"[^>]*><\/path><\/svg>/g,
      (_, y, x, top, height) => `<rect x="${Number(x) + 119}" y="${Number(y)}" width="40" height="${height}"></rect>`);
  if (!size || svg.lastIndexOf('<svg') > 0) {
    errors.push(`Formelgrafik nicht umwandelbar: ${file}`);
    return undefined;
  }
  return { width: Number(size[1]), height: Number(size[2]), svg };
}

function main() {
  if (!existsSync(SRC)) throw new Error(`Swift-Projekt nicht gefunden: ${SRC}`);

  const commit = git('rev-parse', 'HEAD');
  const dirtyFiles = git('status', '--porcelain', '--', ...CONTENT_PATHS.map((d) => join(CONFIG.appDir, d)))
    .split('\n')
    .filter(Boolean);

  // --- Katalog --------------------------------------------------------------
  const source = readJson('katalog.json', CatalogSchema);
  const draftIds = new Set(source.tiles.filter((t) => t.draft).map((t) => t.id));
  const notDraft = (ids: string[]) => ids.filter((id) => !draftIds.has(id));
  const tiles: CatalogTile[] = source.tiles
    .filter((t) => !t.draft)
    .map(({ draft: _, ...t }) => ({ ...t, requires: notDraft(t.requires) }));
  const tileById = new Map(tiles.map((t) => [t.id, t]));
  if (tileById.size !== tiles.length) errors.push('Doppelte Kachel-IDs in katalog.json');
  const visible = tiles.filter((t) => !t.retired);
  const catalog: Catalog = { courses: source.courses, tiles };
  for (const t of visible) {
    if (!source.courses.find((c) => c.id === t.course)?.groups.some((g) => g.id === t.group)) {
      errors.push(`Kachel ${t.id}: Abschnitt ${t.course}/${t.group} fehlt im Katalog`);
    }
  }

  // --- Kurse und Themen -----------------------------------------------------
  const indexes = {
    de: readJson('lerninhalt/de/index.json', IndexSchema),
    en: readJson('lerninhalt/en/index_en.json', IndexSchema),
  };
  const idsOf = (l: Lang) => JSON.stringify(indexes[l].topics.map((t) => [t.id, (t.subTopics ?? []).map((s) => s.id)]));
  if (idsOf('de') !== idsOf('en')) errors.push('Themen-IDs in index.json (DE) und index_en.json (EN) unterscheiden sich.');
  const indexed = indexes.de.topics.flatMap((c) => (c.subTopics ?? []).map((s) => s.id)).filter((id) => !draftIds.has(id));
  const differing = [...indexed.filter((id) => !visible.some((t) => t.id === id)), ...visible.map((t) => t.id).filter((id) => !indexed.includes(id))];
  if (differing.length) errors.push(`index.json und katalog.json nennen verschiedene Themen: ${differing.join(', ')}`);

  /** TopicLibrary.swift: Datei mit Sprachsuffix, sonst ohne. Mehrere Themen können dieselbe Datei nennen. */
  const importSummary = (lang: Lang, id: string, filename: string | undefined) => {
    const base = (filename ?? '').replace(/\.json$/, '');
    const file = firstExisting(lang === 'en' ? [`lerninhalt/en/${base}_en.json`, `lerninhalt/en/${base}.json`] : [`lerninhalt/de/${base}.json`]);
    if (!base || !file) {
      errors.push(`Zusammenfassung fehlt: ${lang} ${id} (${filename ?? 'ohne Datei'})`);
      return undefined;
    }
    const topic = readJson(file, MathTopicSchema);
    const html = topic.markdownContent ?? null;
    const out = `${lang}/summaries/${base}.json`;
    if (!outputs.has(out)) {
      if (html) checkTex(html, file);
      else issues.push(`Keine Zusammenfassung: ${lang} ${id}`);
      writeJson(out, { title: topic.title, description: topic.description, html });
    }
    register(`${lang}/${id}/summary`, out);
    return topic;
  };

  const idLock: Record<string, string> = {};
  const parityRows: string[] = [];
  const visualTiles = new Map<string, Set<string>>();
  const archiveVisuals = new Set<string>();
  const stepIds: Localized<Record<string, string[]>> = { de: {}, en: {} };
  const totals = {
    steps: { de: 0, en: 0 }, exercises: { de: 0, en: 0 }, videos: { de: 0, en: 0 },
    tasks: { de: 0, en: 0 }, checks: { de: 0, en: 0 }, excerpts: 0,
  };
  const visualsOf = (lesson: Lesson) => lesson.steps.flatMap((s) => [s.visual, s.task?.sketch]).filter((v): v is string => !!v);

  /** Lektion, wie die App sie zeigt (Catalog.lessonFile und excerptSteps). */
  const sourceOf = (tile: CatalogTile) => (tile.steps && tile.replaces ? tileById.get(tile.replaces) : undefined);
  const shownLesson = (tile: CatalogTile, lang: Lang) => {
    const name = (tile.lesson ?? sourceOf(tile)?.lesson)?.[lang];
    const lesson = name ? importLesson(lang, name) : undefined;
    const ranges = name && name === sourceOf(tile)?.lesson?.[lang] ? tile.steps : undefined;
    if (!lesson || !ranges) return { lesson, isExcerpt: false };
    for (const id of ranges.flat()) {
      if (!lesson.steps.some((s) => s.id === id)) errors.push(`Ausschnitt von ${tile.id} (${lang}): Schritt ${id} fehlt in ${name}`);
    }
    return { lesson: cutLesson(lesson, ranges, tile.chapters, lang), isExcerpt: true };
  };

  const topicEntry = (tile: CatalogTile, position: number, description: Localized, icon: string): TopicEntry => {
    const count = (): Record<Difficulty, number> => ({ easy: 0, medium: 0, hard: 0 });
    const stats: TopicEntry['stats'] = {
      lessonSteps: { de: 0, en: 0 },
      lessonChapters: { de: tile.chapters.length, en: tile.chapters.length },
      lessonVisuals: { de: 0, en: 0 },
      exercises: { de: count(), en: count() },
    };
    for (const lang of LANGS) {
      const { lesson, isExcerpt } = shownLesson(tile, lang);
      if (lesson) {
        if (!lesson.steps.length) errors.push(`Leere Lektion: ${lang} ${tile.id}`);
        stats.lessonSteps[lang] = lesson.steps.length;
        stats.lessonVisuals[lang] = lesson.steps.filter((s) => s.visual).length;
        if (tile.retired) visualsOf(lesson).forEach((v) => archiveVisuals.add(v));
        else {
          stepIds[lang][tile.id] = lesson.steps.map((s) => s.id);
          for (const v of visualsOf(lesson)) visualTiles.set(v, (visualTiles.get(v) ?? new Set()).add(tile.id));
          totals.steps[lang] += lesson.steps.length;
          totals.videos[lang] += lesson.steps.filter((s) => s.video).length;
          totals.tasks[lang] += lesson.steps.filter((s) => s.task).length;
          totals.checks[lang] += lesson.steps.filter((s) => s.check).length;
          if (isExcerpt) totals.excerpts++;
        }
        if (lang === 'de' && !isExcerpt) {
          for (const c of tile.chapters) {
            if (!lesson.steps.some((s) => s.id === c.firstStep)) issues.push(`Kapitel ${c.id} beginnt mit unbekanntem Schritt ${c.firstStep}`);
          }
        }
      } else if (!tile.retired) issues.push(`Vorbereitete Kachel ohne Lektion: ${lang} ${tile.id}`);

      const name = (tile.exercises ?? sourceOf(tile)?.exercises)?.[lang];
      const data = name ? importExercises(lang, name) : undefined;
      for (const e of data?.exercises ?? []) {
        stats.exercises[lang][e.difficulty]++;
        if (lang === 'de') idLock[`ex:${tile.id}:${e.id}`] = e.title;
      }
      if (!tile.retired) totals.exercises[lang] += data?.exercises.length ?? 0;

      // Archiv: Dateien vor UniMathe 2.0
      if (tile.archiveLesson) {
        const old = importLesson(lang, tile.archiveLesson[lang]);
        if (old) visualsOf(old).forEach((v) => archiveVisuals.add(v));
      }
      if (tile.archive) {
        const old = importExercises(lang, tile.archive[lang]);
        if (lang === 'de') for (const e of old?.exercises ?? []) idLock[`archive:${tile.id}:${e.id}`] = e.title;
      }
    }
    return { id: tile.id, courseId: tile.course, position, title: tile.title, description, icon, stats };
  };

  const courses: ContentManifest['courses'] = [];
  for (const [ci, courseIdx] of indexes.de.topics.entries()) {
    const enIdx = indexes.en.topics[ci];
    const de = importSummary('de', courseIdx.id, courseIdx.filename);
    const en = importSummary('en', courseIdx.id, enIdx?.filename);
    if (!de || !en) continue;
    const topics: TopicEntry[] = [];
    for (const [ti, subIdx] of (courseIdx.subTopics ?? []).entries()) {
      const tile = tileById.get(subIdx.id);
      if (!tile || tile.retired) continue;
      const topicDe = importSummary('de', tile.id, subIdx.filename);
      const enSub = enIdx.subTopics?.[ti];
      const topicEn = importSummary('en', tile.id, enSub?.filename);
      if (!topicDe || !topicEn) continue;
      if (tile.title.de !== subIdx.title || tile.title.en !== enSub?.title) {
        issues.push(`Titel in index.json ≠ Katalog für ${tile.id}; Android zeigt den Katalogtitel „${tile.title.de}“ / „${tile.title.en}“`);
      }
      const entry = topicEntry(tile, topics.length + 1, { de: topicDe.description, en: topicEn.description }, topicDe.icon);
      topics.push(entry);
      const s = entry.stats;
      const sum = (l: Lang) => s.exercises[l].easy + s.exercises[l].medium + s.exercises[l].hard;
      const old = tile.englishOutdated || sourceOf(tile)?.lesson?.en === tile.lesson?.en;
      parityRows.push(
        `| ${tile.id} | ${tile.title.de} | ${s.lessonSteps.de} (${s.lessonVisuals.de}) | ${s.lessonSteps.en} (${s.lessonVisuals.en}) | ${sum('de')} / ${sum('en')} | ${sourceOf(tile)?.lesson?.en === tile.lesson?.en ? 'Ausschnitt' : old ? 'alte Fassung' : ''} |`,
      );
    }
    // IndexResponse.swift: Kurse ohne sichtbare Themen erscheinen nicht.
    if (!topics.length) continue;
    courses.push({
      id: courseIdx.id,
      title: { de: de.title, en: en.title },
      description: { de: de.description, en: en.description },
      icon: de.icon,
      topics,
    });
  }

  const retiredTopics = tiles
    .filter((t) => t.retired)
    .map((t, i) => topicEntry(t, i + 1, { de: '', en: '' }, 'function'));

  // Archivierte Übungen haben in beiden Sprachen dieselben IDs.
  for (const tile of tiles) {
    if (!tile.archive) continue;
    const ids = LANGS.map((l) => exerciseFiles.get(`${l}/exercises/${tile.archive![l]}`)?.exercises.map((e) => e.id).join());
    if (ids[0] !== ids[1]) issues.push(`Archiv: Aufgaben-IDs DE/EN verschieden in ${tile.id}`);
  }

  // --- Formelgrafiken, Modulthemen, Suche, Migration -------------------------
  let formulas = 0;
  for (const tile of tiles) {
    if (!tile.formula) continue;
    const graphic = formulaGraphic(tile.id);
    if (!graphic) continue;
    writeJson(`formulas/${tile.id}.json`, graphic);
    register(`formulas/${tile.id}`, `formulas/${tile.id}.json`);
    formulas++;
  }

  const curriculum: CurriculumTopic[] = readJson('themen.json', CurriculumSchema).topics.map((t) => ({
    ...t,
    tiles: t.tiles && notDraft(t.tiles),
    mentionedIn: t.mentionedIn && notDraft(t.mentionedIn),
  }));
  const curriculumIds = new Set(curriculum.map((t) => t.id));
  for (const t of curriculum) {
    for (const id of t.tiles ?? []) if (!tileById.has(id)) errors.push(`themen.json: ${t.id} nennt unbekannte Kachel ${id}`);
    for (const id of t.requires ?? []) if (!curriculumIds.has(id)) issues.push(`themen.json: ${t.id} braucht unbekanntes Thema ${id}`);
  }
  for (const t of tiles) {
    for (const id of new Set([...t.topicIds, ...t.chapters.flatMap((c) => c.topicIds)])) {
      if (!curriculumIds.has(id)) issues.push(`Kachel ${t.id} nennt unbekanntes Modulthema ${id}`);
    }
  }

  const terms = readJson('suche.json', SearchTermsSchema);
  const legacySteps = readJson('fortschritt_v1.json', LegacyStepsSchema);
  const migration: ProgressMigrationMap = readJson('migration_1_to_2.json', MigrationSchema);
  for (const lang of LANGS) {
    writeJson(`${lang}/searchTerms.json`, Object.fromEntries(visible.map((t) => [t.id, terms[t.id]?.[lang] ?? []])));
    register(`${lang}/searchTerms`, `${lang}/searchTerms.json`);
    writeJson(`${lang}/stepIds.json`, stepIds[lang]);
    register(`${lang}/stepIds`, `${lang}/stepIds.json`);
    for (const tile of tiles) {
      if (!tile.archiveLesson) continue;
      const ids = lessons.get(`${lang}/lessons/${tile.archiveLesson[lang]}`)?.steps.map((s) => s.id);
      if (ids?.join() !== legacySteps[tile.id]?.join()) issues.push(`Archivlektion ${tile.id} (${lang}) weicht von fortschritt_v1.json ab`);
    }
  }
  for (const s of migration.steps) {
    if (!stepIds.de[s.to]?.includes(s.newStep)) errors.push(`migration_1_to_2.json: Schritt ${s.newStep} fehlt in ${s.to}`);
    if (!legacySteps[s.from]?.includes(s.step)) errors.push(`migration_1_to_2.json: alter Schritt ${s.step} fehlt in ${s.from}`);
  }
  const chapterIds = new Set(visible.flatMap((t) => t.chapters.map((c) => c.id)));
  for (const id of Object.keys(migration.chapters)) if (!chapterIds.has(id)) errors.push(`migration_1_to_2.json: Kapitel ${id} fehlt im Katalog`);
  for (const [name, data] of Object.entries({ catalog, curriculum, legacySteps, progressMigration: migration })) {
    writeJson(`${name}.json`, data);
    register(name, `${name}.json`);
  }

  // --- Klausuren ------------------------------------------------------------
  const examSwift = readFileSync(join(SRC, 'ÜbungsklausurenView.swift'), 'utf8');
  sourceFiles.add('ÜbungsklausurenView.swift');
  const enName: Record<string, string> = {};
  for (const m of examSwift.matchAll(/case "([a-z0-9_]+)":\s*return "([a-z0-9_]+)"/g)) enName[m[1]] = m[2];

  const exams: ExamEntry[] = [];
  let examExercises = 0;
  for (const m of examSwift.matchAll(/ExamTopic\(([\s\S]*?)\n\s*\)/g)) {
    const body = m[1];
    const str = (k: string) => body.match(new RegExp(`${k}: "([^"]*)"`))?.[1];
    const num = (k: string) => Number(body.match(new RegExp(`${k}: (\\d+)`))?.[1]);
    const color = body.match(/Color\(red: ([\d.]+), green: ([\d.]+), blue: ([\d.]+)\)/);
    const key = str('examFilename');
    if (!key || !color) throw new Error(`Klausur in ÜbungsklausurenView.swift nicht lesbar: ${body.slice(0, 80)}`);
    const files: Localized = { de: `klausuren/de/${key}.json`, en: `klausuren/en/${enName[key] ?? key}.json` };
    const counts: number[] = [];
    for (const lang of LANGS) {
      if (!existsSync(join(SRC, files[lang]))) {
        errors.push(`Klausurdatei fehlt: ${files[lang]}`);
        continue;
      }
      const exam = readJson(files[lang], ExamSchema);
      counts.push(exam.exercises.length);
      exam.exercises.forEach((e) => {
        checkTex(e.description, `${files[lang]} #${e.id}`);
        e.solutionSteps.forEach((st, n) => checkTex(st, `${files[lang]} #${e.id} Schritt ${n + 1}`));
        if (lang === 'de') idLock[`exam:${key}:${e.id}`] = e.title;
      });
      examExercises += lang === 'de' ? exam.exercises.length : 0;
      writeJson(`${lang}/exams/${key}.json`, exam);
      register(`${lang}/exams/${key}`, `${lang}/exams/${key}.json`);
    }
    if (counts.length === 2 && counts[0] !== counts[1]) errors.push(`Klausur ${key}: DE ${counts[0]} / EN ${counts[1]} Aufgaben`);
    exams.push({
      key,
      title: { de: str('title') ?? key, en: str('titleEnglish') ?? key },
      subtitle: { de: str('subtitle') ?? '', en: str('subtitleEnglish') ?? '' },
      durationMinutes: num('duration'),
      questions: num('questions'),
      icon: str('icon') ?? 'doc',
      color: swiftColorToHex(Number(color[1]), Number(color[2]), Number(color[3])),
    });
  }

  // --- Karteikarten (Models/Flashcards.swift) ------------------------------
  const flashcardFile = readJson('karteikarten/karteikarten.json', FlashcardFileSchema);
  const cardIds = new Set<string>();
  let flashcardCount = 0;
  for (const deck of flashcardFile.decks) {
    if (!tileById.has(deck.topicID)) errors.push(`Karteikarten für unbekanntes Thema ${deck.topicID}`);
    for (const card of deck.cards) {
      if (cardIds.has(card.id)) errors.push(`Karteikarte doppelt: ${card.id}`);
      cardIds.add(card.id);
      if (!card.id.startsWith(`${deck.topicID}-`)) issues.push(`Karteikarte ${card.id} liegt im Stapel ${deck.topicID}`);
      for (const field of ['question', 'formula', 'answerFormula', 'answer', 'explanation'] as const) {
        const text = card[field];
        if (text) for (const lang of LANGS) checkTex(text[lang], `Karteikarte ${card.id} ${field} (${lang})`);
      }
      flashcardCount++;
    }
  }
  for (const lang of LANGS) {
    const pick = (t?: Localized) => (t ? t[lang] : undefined);
    writeJson(`${lang}/flashcards.json`, {
      decks: flashcardFile.decks.map((deck) => ({
        topicId: deck.topicID,
        cards: deck.cards.map((card) => ({
          id: card.id,
          type: card.type,
          question: card.question[lang],
          formula: pick(card.formula),
          answerFormula: pick(card.answerFormula),
          answer: pick(card.answer),
          explanation: pick(card.explanation),
        })),
      })),
    });
    register(`${lang}/flashcards`, `${lang}/flashcards.json`);
  }

  // --- Grafiken: verwendete Namen gegen iOS-Implementierung -------------------
  const visualSwift = readFileSync(join(SRC, 'Views/LessonVectorVisuals.swift'), 'utf8');
  const implemented = new Set([...visualSwift.matchAll(/case "([A-Za-z0-9]+)":/g)].map((m) => m[1]));
  const visualsUsed = new Set([...visualTiles.keys(), ...archiveVisuals]);
  const missingInIos = [...visualsUsed].filter((v) => !implemented.has(v));
  if (missingInIos.length) errors.push(`Grafiken ohne iOS-Implementierung: ${missingInIos.join(', ')}`);

  // --- ID-Stabilität --------------------------------------------------------
  const idChanges: string[] = [];
  if (existsSync(ID_LOCK)) {
    const previous = JSON.parse(readFileSync(ID_LOCK, 'utf8')) as Record<string, string>;
    for (const [key, title] of Object.entries(previous)) {
      if (!(key in idLock)) idChanges.push(`entfernt: ${key} („${title}“)`);
      else if (idLock[key] !== title) idChanges.push(`geändert: ${key} „${title}“ → „${idLock[key]}“`);
    }
  }
  if (idChanges.length && !UPDATE_IDS) {
    errors.push(
      `Bestehende Aufgaben-IDs haben sich geändert (Lernfortschritt hängt daran). Prüfen und ggf. mit --update-ids übernehmen:\n  ` +
        idChanges.slice(0, 30).join('\n  '),
    );
  }

  if (errors.length) {
    console.error('\nImport abgebrochen:\n- ' + errors.join('\n- '));
    process.exit(1);
  }

  // --- Ausgabe --------------------------------------------------------------
  const hash = createHash('sha256');
  for (const f of [...sourceFiles].sort()) hash.update(f).update(readFileSync(join(SRC, f)));
  const manifest: ContentManifest = {
    schemaVersion: 1,
    source: { commit, dirty: dirtyFiles.length > 0, contentHash: hash.digest('hex').slice(0, 16) },
    courses,
    retiredTopics,
    exams,
  };
  writeJson('manifest.json', manifest);

  rmSync(OUT, { recursive: true, force: true });
  for (const [rel, text] of outputs) {
    const abs = join(OUT, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, text);
  }

  writeFileSync(
    ID_LOCK,
    JSON.stringify(Object.fromEntries(Object.entries(idLock).sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))), null, 1) + '\n',
  );

  mkdirSync(dirname(REGISTRY), { recursive: true });
  writeFileSync(
    REGISTRY,
    [
      '// Generiert von tools/import-content.ts – nicht von Hand ändern.',
      "import type { ContentManifest } from '../types';",
      '',
      "export const manifest: ContentManifest = require('../../../assets/content/manifest.json');",
      '',
      '/** Lädt eine Inhaltsdatei erst beim ersten Zugriff. */',
      'export const contentFiles: Record<string, () => unknown> = {',
      ...[...registry]
        .map(([key, rel]) => `  '${key}': () => require('../../../assets/content/${rel}'),`)
        .sort(),
      '};',
      '',
    ].join('\n'),
  );

  const byName = (a: string, b: string) => a.localeCompare(b, 'en');
  const onlyArchive = [...archiveVisuals].filter((v) => !visualTiles.has(v)).sort(byName);
  const bytes = [...outputs.values()].reduce((n, t) => n + Buffer.byteLength(t), 0);
  const report = [
    '# Bericht: Inhaltsimport aus dem SwiftUI-Projekt',
    '',
    `Generiert von \`tools/import-content.ts\`. Quelle: \`${relative(ROOT, SRC) || SRC}\`, Commit \`${commit.slice(0, 10)}\`${dirtyFiles.length ? `, **mit ${dirtyFiles.length} nicht committeten Änderungen in den Inhaltsordnern**` : ''}, Inhalts-Hash \`${manifest.source.contentHash}\`.`,
    '',
    '## Umfang',
    '',
    `- Kurse: ${courses.length}, sichtbare Themen: ${visible.length}, abgelöste Kacheln: ${retiredTopics.length}, Kapitel: ${visible.reduce((n, t) => n + t.chapters.length, 0)}`,
    `- Als Entwurf weggelassene Kacheln (${draftIds.size}): ${[...draftIds].join(', ') || 'keine'}`,
    `- Dateien: ${lessons.size} Lektionen, ${exerciseFiles.size} Übungsdateien (DE+EN, mit Archiv), ${formulas} Formelgrafiken; insgesamt ${(bytes / 1e6).toFixed(1)} MB`,
    `- Lektionsschritte der sichtbaren Themen: DE ${totals.steps.de}, EN ${totals.steps.en} (${totals.excerpts} Themen zeigen im Englischen einen Ausschnitt der alten Lektion)`,
    `- Verständnisfragen: DE ${totals.checks.de}, EN ${totals.checks.en}; Aufgaben im Schritt: DE ${totals.tasks.de}, EN ${totals.tasks.en}`,
    `- Lernvideos: DE ${totals.videos.de}, EN ${totals.videos.en}`,
    `- Übungen der sichtbaren Themen: DE ${totals.exercises.de}, EN ${totals.exercises.en} (geteilte alte Dateien je Thema gezählt)`,
    `- Modulthemen: ${curriculum.length}; Migration 1 → 2: ${migration.steps.length} Schritte, ${Object.keys(migration.chapters).length} Kapitel`,
    `- Klausuren: ${exams.length} mit ${examExercises} Aufgaben (je Sprache)`,
    `- Karteikarten: ${flashcardCount} in ${flashcardFile.decks.length} Stapeln (je Sprache)`,
    `- Verwendete Grafiken: ${visualTiles.size} in sichtbaren Lektionen, dazu ${onlyArchive.length} nur im Archiv`,
    `- Stabile IDs in \`tools/content-ids.lock.json\`: ${Object.keys(idLock).length}${idChanges.length ? ` (${idChanges.length} Änderungen übernommen)` : ''}`,
    '',
    '## Themen',
    '',
    'Lektion: Schritte (davon mit Grafik), so wie die App sie zeigt. Letzte Spalte: Stand des Englischen.',
    '',
    '| ID | Thema | Lektion DE | Lektion EN | Übungen DE / EN | Englisch |',
    '|---|---|---|---|---|---|',
    ...parityRows,
    '',
    '## LaTeX-Auffälligkeiten',
    '',
    texIssueCounts.size
      ? [...texIssueCounts.entries()].map(([k, v]) => `- ${k}: ${v}`).join('\n')
      : 'Keine.',
    '',
    '## Weitere Hinweise',
    '',
    ...(issues.length ? issues.map((i) => `- ${i}`) : ['Keine.']),
    '',
    '## Grafiken sichtbarer Lektionen (Name: Themen)',
    '',
    ...[...visualTiles].sort((a, b) => byName(a[0], b[0])).map(([v, ids]) => `- \`${v}\`: ${[...ids].join(', ')}`),
    '',
    '## Grafiken nur im Archiv',
    '',
    onlyArchive.map((v) => `\`${v}\``).join(' · ') || 'Keine.',
    '',
  ].join('\n');
  mkdirSync(dirname(REPORT), { recursive: true });
  writeFileSync(REPORT, report);

  console.log(
    `Import ok: ${visible.length} Themen, ${retiredTopics.length} abgelöste, ${draftIds.size} Entwürfe weggelassen, ${exams.length} Klausuren, ` +
      `${flashcardCount} Karteikarten, ${visualTiles.size} Grafiken, ${idChanges.length} ID-Änderungen, ` +
      `Commit ${commit.slice(0, 10)}${dirtyFiles.length ? ' (dirty)' : ''}. Bericht: ${relative(ROOT, REPORT)}`,
  );
}

main();
