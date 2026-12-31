/**
 * Übernimmt den Lernstand aus UniMathe 1.x einmalig nach 2.0 (Models/ProgressMigration.swift,
 * Hintergrund: docs/progress-migration-audit.md im iOS-Projekt).
 *
 * Übertragen wird nur, was nachweislich gesehen wurde und unverändert in 2.0 steht. Fertig wird ein Thema dadurch nur,
 * wenn jeder einzelne Schritt belegt ist. Alles andere bleibt im Archiv und erscheint höchstens als Hinweis.
 *
 * Unterschiede zu iOS: Android 1.x speicherte je Sprache nur den zuletzt gezeigten Schritt (`lesson.step.<lang>.<id>`),
 * ohne Schrittzahl und Datum, und löschte ihn nach „Fertig“. Woher ein Stand stammt, ergibt sich deshalb aus der
 * Sprache und daraus, ob schon eine Version vor 1.2 lief (siehe `sequenceOf`).
 */
import { loadLegacySteps, loadProgressMigration } from '@/content/files';
import type { Lang, ProgressMigrationMap } from '@/content/types';

import { catalogTile, lessonStepIds, replacementTiles, stepsInRanges } from './catalog';
import { decodePlan, migratePlan } from './learningPlan';
import { decodeProgress, emptyProgress, lessonStatusOf, mergeProgress, type ArchiveEntry, type TopicProgress } from './lessonProgress';

/** Die Teile von expo-sqlite/kv-store, die gebraucht werden. */
export interface KeyValueStore {
  getItemSync(key: string): string | null;
  setItemSync(key: string, value: string): void;
  getAllKeysSync(): string[];
}

export const MIGRATION_ID = '1_to_2';

export const MIGRATION_KEYS = {
  /** Daten aus 1.x: werden ab 2.0 nur noch gelesen. */
  legacyStep: 'lesson.step.',
  legacyPlan: 'learningPlan.v1',
  watchedVideos: 'review.watchedVideos',
  /** Schrieben nur die Versionen 1.0 und 1.1. */
  legacyLaunchCount: 'review.launchCount',
  progress: 'progress.v2',
  plan: 'learningPlan.v2',
  flashcardStack: 'flashcards.stack.v1',
  backup: 'progress.backup.v1',
  log: 'progress.migrations',
} as const;

// ---------------------------------------------------------------------------
// Alte Daten

export interface LegacyStep {
  lang: Lang;
  topicId: string;
  /** Zuletzt gezeigter Schritt (0-basiert, immer größer als 0) */
  step: number;
}

export interface LegacyProgress {
  steps: LegacyStep[];
  /** Im Lernplan abgehakte Themen. Kein Beleg für gelesene Schritte: Haken gab es auch von Hand. */
  tickedTopics: string[];
  watchedVideos: string[];
  /** Lief auf dem Gerät schon Version 1.0 oder 1.1? */
  usedBefore12: boolean;
  /** Schlüssel, die sich nicht lesen ließen. */
  unreadable: string[];
}

function parseJson(raw: string | null): unknown {
  try {
    return raw === null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
}

const isMigrationSource = (key: string) =>
  key.startsWith(MIGRATION_KEYS.legacyStep) || key === MIGRATION_KEYS.legacyPlan || key === MIGRATION_KEYS.watchedVideos;

export function readLegacyProgress(kv: KeyValueStore): LegacyProgress {
  const steps: LegacyStep[] = [];
  const unreadable: string[] = [];
  for (const key of kv.getAllKeysSync().filter((k) => k.startsWith(MIGRATION_KEYS.legacyStep)).sort()) {
    const match = /^(de|en)\.(.+)$/.exec(key.slice(MIGRATION_KEYS.legacyStep.length));
    const step = Number(kv.getItemSync(key));
    if (match && Number.isInteger(step) && step > 0) steps.push({ lang: match[1] as Lang, topicId: match[2], step });
    else unreadable.push(key);
  }
  const rawPlan = kv.getItemSync(MIGRATION_KEYS.legacyPlan);
  const plan = decodePlan(parseJson(rawPlan));
  if (rawPlan !== null && !plan) unreadable.push(MIGRATION_KEYS.legacyPlan);
  const videos = parseJson(kv.getItemSync(MIGRATION_KEYS.watchedVideos));
  return {
    steps,
    tickedTopics: [...new Set(plan?.items.flatMap((i) => (i.isCompleted && i.topicId !== null ? [i.topicId] : [])))],
    watchedVideos: Array.isArray(videos) ? videos.filter((v): v is string => typeof v === 'string') : [],
    usedBefore12: kv.getItemSync(MIGRATION_KEYS.legacyLaunchCount) !== null,
    unreadable,
  };
}

/** Schrittfolge, zu der ein alter Stand gehört. */
export type LegacySequence =
  /** Schrittfolge aus `legacySteps`; sie steht auch hinter den heutigen englischen Lektionen. */
  | 'known'
  /** Deutscher Stand, der auch aus der kürzeren Lektion von Android 1.0 stammen kann. */
  | 'ambiguous'
  /** Englische Lektion, deren Inhalt es nicht mehr gibt. */
  | 'english21'
  | 'unknown';

/** Alte Schrittfolge eines Themas; undefined für unbekannte IDs aus dem Speicher. */
function legacyStepsOf(topicId: string): readonly string[] | undefined {
  const all = loadLegacySteps();
  return Object.prototype.hasOwnProperty.call(all, topicId) ? all[topicId] : undefined;
}

/** Schrittzahlen der 16 deutschen Lektionen, die Android 1.1 verlängert hat. */
// prettier-ignore
const GERMAN_TOTALS_1_0: Readonly<Record<string, number>> = {
  '1.1': 37, '1.2': 24, '1.3': 22, '1.6': 19, '1.7': 17, '1.8': 19, '1.9': 20,
  '2.1': 29, '2.2': 23, '2.3': 27, '2.4': 27,
  '3.1': 45, '3.2': 37, '3.3': 35, '3.4': 28, '3.5': 39,
};

/**
 * Erkennt die Schrittfolge und nennt ihre Länge. Geprüft gegen alle früheren Fassungen in assets/content:
 * - Deutsch ab 1.1: genau `legacySteps`. In 1.0 waren 16 Lektionen kürzer, ohne Videos.
 * - Englisch 0.x und 4.x: Schritt für Schritt derselbe Inhalt wie `legacySteps`, aber mit anderen IDs.
 *   Deshalb zählt die Position, nie die ID.
 * - Englisch 1.x bis 3.x: andere Lektionen, nichts übertragbar.
 */
export function sequenceOf(
  { lang, topicId, step }: LegacyStep,
  usedBefore12: boolean,
  mapping: ProgressMigrationMap,
): { sequence: LegacySequence; total: number } {
  const legacy = legacyStepsOf(topicId);
  if (!legacy) return { sequence: 'unknown', total: 0 };
  const englishTotal = lang === 'en' ? mapping.englishTotals[topicId] : undefined;
  const total = englishTotal ?? legacy.length;
  if (step >= total) return { sequence: 'unknown', total };
  if (englishTotal !== undefined) return { sequence: 'english21', total };
  const isAmbiguous = lang === 'de' && usedBefore12 && step < (GERMAN_TOTALS_1_0[topicId] ?? 0);
  return { sequence: isAmbiguous ? 'ambiguous' : 'known', total };
}

// ---------------------------------------------------------------------------
// Umrechnung

export interface TopicReport {
  lang: Lang;
  topicId: string;
  sequence: LegacySequence;
  /** Nachweislich gesehene Schritte der alten Lektion. */
  evidenced: number;
  /** Davon in Fassungen übernommen, die noch die alte Lektion zeigen (derzeit Englisch). */
  keptInOldLesson: number;
  /** Unveränderte Schritte, die in neu geschriebene Lektionen übergegangen sind. */
  movedToNewLesson: number;
}

/** Reine Umrechnung ohne Speicherzugriff. */
export function migrateProgress(
  legacy: Pick<LegacyProgress, 'steps' | 'watchedVideos' | 'usedBefore12'>,
  mapping: ProgressMigrationMap = loadProgressMigration(),
): { topics: Record<string, TopicProgress>; report: TopicReport[] } {
  const topics: Record<string, TopicProgress> = {};
  const report: TopicReport[] = [];
  /** Je alter Lektion: bis zu welchem Schritt der Stoff durchgearbeitet ist. */
  const covered = new Map<string, number>();

  const add = (steps: readonly string[], topicId: string, last?: string) => {
    if (steps.length === 0) return;
    topics[topicId] = mergeProgress(
      { ...emptyProgress(), completedSteps: steps, migratedSteps: steps, lastSteps: last && steps.includes(last) ? [last] : [] },
      topics[topicId] ?? emptyProgress(),
    );
  };

  // Die Sprachen teilen sich die alte Schrittfolge; Englisch zuletzt, weil nur dort die alte Lektion noch läuft.
  for (const entry of [...legacy.steps].sort((a, b) => a.lang.localeCompare(b.lang))) {
    const { lang, topicId, step } = entry;
    const { sequence, total } = sequenceOf(entry, legacy.usedBefore12, mapping);
    const old = legacyStepsOf(topicId) ?? [];
    const evidence = sequence === 'known' ? old.slice(0, step + 1) : [];
    const seen = new Set(evidence);
    // Stand vielleicht aus 1.0: Welche Schritte es waren, ist offen, der Stoff bis zu dieser Stelle aber sicher.
    // Nur ganz am Anfang wichen einige Lektionen in der Reihenfolge ab.
    const reach = sequence === 'known' || (sequence === 'ambiguous' && step >= 4) ? step + 1 : 0;
    covered.set(topicId, Math.max(covered.get(topicId) ?? 0, reach));

    // Fassungen, die noch die alte Lektion zeigen (derzeit Englisch), übernehmen sie Schritt für Schritt.
    const last = step < total - 1 ? old[step] : undefined;
    let kept = 0;
    const takeOver = (ids: readonly string[], newId: string) => {
      const known = ids.filter((id) => seen.has(id));
      kept += known.length;
      add(known, newId, last);
    };
    if (catalogTile(topicId)?.retired) {
      for (const tile of replacementTiles(topicId)) takeOver(stepsInRanges(tile.steps ?? [], old), tile.id);
    } else {
      takeOver(old, topicId);
    }
    // Neu geschriebene Lektionen: nur die wenigen Schritte mit unverändertem Inhalt.
    const moved = mapping.steps.filter((s) => s.from === topicId && seen.has(s.step));
    for (const s of moved) add([s.newStep], s.to);
    report.push({ lang, topicId, sequence, evidenced: evidence.length, keptInOldLesson: kept, movedToNewLesson: moved.length });
  }

  // Ganz angesehene Videos sind auch ohne Lektionsstand belegt.
  const videos = new Set(legacy.watchedVideos);
  for (const s of mapping.steps) if (s.video && videos.has(s.video)) add([s.newStep], s.to);

  for (const [chapterId, sources] of Object.entries(mapping.chapters)) {
    if (sources.length === 0 || !sources.every((s) => (covered.get(s.topic) ?? 0) >= s.lastStep)) continue;
    const topicId = chapterId.split('/')[0];
    const progress = topics[topicId] ?? emptyProgress();
    topics[topicId] = { ...progress, knownChapters: [...progress.knownChapters, chapterId] };
  }
  return { topics, report };
}

/** Stände für das Lektionsarchiv, Schlüssel `<lang>/<alte Themen-ID>`. Die alten Daten werden nur gelesen. */
export function legacyArchiveEntries(legacy: LegacyProgress, mapping: ProgressMigrationMap = loadProgressMigration()): Record<string, ArchiveEntry> {
  const entries: Record<string, ArchiveEntry> = {};
  for (const item of legacy.steps) {
    const { total } = sequenceOf(item, legacy.usedBefore12, mapping);
    if (total === 0) continue;
    // Nach dem letzten Schritt kam nichts mehr; zu große Werte begrenzte schon 1.x beim Öffnen.
    const step = Math.min(item.step, total - 1);
    entries[`${item.lang}/${item.topicId}`] = { step, total, furthestStep: step, isCompleted: step === total - 1, updatedAt: 0 };
  }
  // Nach „Fertig“ löschte 1.x den Schritt; dann belegt nur noch der Haken im Lernplan den Abschluss.
  for (const topicId of legacy.tickedTopics) {
    if (!legacyStepsOf(topicId)) continue;
    for (const lang of ['de', 'en'] as const) {
      const key = `${lang}/${topicId}`;
      entries[key] = { ...(entries[key] ?? { step: 0, total: 0, furthestStep: 0, updatedAt: 0 }), isCompleted: true };
    }
  }
  return entries;
}

// ---------------------------------------------------------------------------
// Ablauf

export interface MigrationRecord {
  outcome: 'migrated' | 'notNeeded';
  mappingVersion: number;
  date: number;
  topics: TopicReport[];
  unreadable: string[];
}

export function migrationRecord(kv: KeyValueStore): MigrationRecord | undefined {
  return (parseJson(kv.getItemSync(MIGRATION_KEYS.log)) as Record<string, MigrationRecord> | null)?.[MIGRATION_ID];
}

/**
 * Läuft beim ersten Start von 2.0. Scheitert ein Schritt, fehlt der Protokolleintrag und der nächste Start versucht es
 * erneut; zusammengeführt wird per Vereinigung, ein zweiter Lauf schadet also nicht. Wirft bei Speicherfehlern.
 */
export function runProgressMigration(kv: KeyValueStore, lang: Lang, now = Date.now()): void {
  if (migrationRecord(kv)) return;
  const finish = (record: Omit<MigrationRecord, 'date'>) =>
    kv.setItemSync(MIGRATION_KEYS.log, JSON.stringify({ [MIGRATION_ID]: { ...record, date: now } }));

  const sources = kv.getAllKeysSync().filter(isMigrationSource);
  if (sources.length === 0) {
    finish({ outcome: 'notNeeded', mappingVersion: 0, topics: [], unreadable: [] });
    return;
  }
  const mapping = loadProgressMigration();

  // 1. Rohdaten sichern, bevor irgendetwas gelesen oder geschrieben wird. Schon Gesichertes bleibt.
  const raw = Object.fromEntries([...sources, MIGRATION_KEYS.legacyLaunchCount].map((key) => [key, kv.getItemSync(key)]));
  const backup = JSON.stringify({ ...raw, ...(parseJson(kv.getItemSync(MIGRATION_KEYS.backup)) as object | null) });
  writeChecked(kv, MIGRATION_KEYS.backup, backup);

  // 2. Lernstand
  const legacy = readLegacyProgress(kv);
  const result = migrateProgress(legacy, mapping);
  const topics: Record<string, TopicProgress> = { ...decodeProgress(kv.getItemSync(MIGRATION_KEYS.progress)) };
  for (const [id, progress] of Object.entries(result.topics)) topics[id] = topics[id] ? mergeProgress(topics[id], progress) : progress;
  writeChecked(kv, MIGRATION_KEYS.progress, JSON.stringify(topics));

  // 3. Lernplan. Ein nicht lesbarer Plan liegt weiter in der Sicherung.
  const oldPlan = decodePlan(parseJson(kv.getItemSync(MIGRATION_KEYS.legacyPlan)));
  if (oldPlan) {
    // Ohne eigene Auswahl folgte der Kartenstapel dem Plan. Die Karten hängen weiter an den alten Themen.
    if (kv.getItemSync(MIGRATION_KEYS.flashcardStack) === null) {
      const decks = oldPlan.selectedTopicIds.filter((id) => legacyStepsOf(id));
      if (decks.length > 0) writeChecked(kv, MIGRATION_KEYS.flashcardStack, JSON.stringify(decks));
    }
    if (kv.getItemSync(MIGRATION_KEYS.plan) === null) {
      const isLessonDone = (id: string) => lessonStatusOf(topics[id], lessonStepIds(id, lang))?.isCompleted === true;
      writeChecked(kv, MIGRATION_KEYS.plan, JSON.stringify(migratePlan(oldPlan, isLessonDone)));
    }
  }

  // 4. Erst jetzt gilt die Übernahme als erledigt.
  finish({ outcome: 'migrated', mappingVersion: mapping.version, topics: result.report, unreadable: legacy.unreadable });
}

function writeChecked(kv: KeyValueStore, key: string, value: string) {
  kv.setItemSync(key, value);
  if (kv.getItemSync(key) !== value) throw new Error(`${key} ließ sich nicht zurücklesen`);
}
