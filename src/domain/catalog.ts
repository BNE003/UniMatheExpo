/**
 * Verzeichnis aller Kurse, Kacheln und Kapitel, portiert aus Models/Catalog.swift.
 *
 * Dateien, Symbol, Fortschritt und Lernplan hängen an der festen Kachel-ID, nie am Titel.
 * Entwürfe sind schon beim Import entfernt; für die App gibt es sie nicht.
 */
import { loadCatalog, loadStepIds } from '@/content/files';
import type { ArchiveKind, CatalogCourse, CatalogGroup, CatalogTile, Lang, Lesson, Localized } from '@/content/types';

import { cutLesson } from './excerpt';

export { stepsInRanges } from './excerpt';

interface Index {
  courses: readonly CatalogCourse[];
  tiles: readonly CatalogTile[];
  position: ReadonlyMap<string, number>;
}

let cached: Index | undefined;
function index(): Index {
  if (!cached) {
    const { courses, tiles } = loadCatalog();
    cached = { courses, tiles, position: new Map(tiles.map((t, i) => [t.id, i])) };
  }
  return cached;
}

// --- Kurse und Kacheln -------------------------------------------------------

/** Alle Kurse in Anzeigereihenfolge (Brückenkurs zuletzt). */
export const catalogCourses = (): readonly CatalogCourse[] => index().courses;
export const catalogCourse = (courseId: string): CatalogCourse | undefined => index().courses.find((c) => c.id === courseId);

/** Kachel nach ID, auch abgelöste. */
export function catalogTile(tileId: string): CatalogTile | undefined {
  const position = index().position.get(tileId);
  return position === undefined ? undefined : index().tiles[position];
}

/** Kacheln, die als Thema erscheinen, in Katalogreihenfolge. */
export const visibleTiles = (): CatalogTile[] => index().tiles.filter((t) => !t.retired);
/** Unbekannte IDs (auch Entwürfe) gelten als unsichtbar. */
export function isVisibleTile(tileId: string): boolean {
  const tile = catalogTile(tileId);
  return !!tile && !tile.retired;
}
/** Von neuen Kacheln abgelöst: nur noch für Archiv und Karteikarten. */
export const retiredTiles = (): CatalogTile[] => index().tiles.filter((t) => t.retired);

/** Neue Kacheln, die an die Stelle einer alten getreten sind, in Lernreihenfolge. */
export const replacementTiles = (tileId: string): CatalogTile[] => index().tiles.filter((t) => t.replaces === tileId);

/** Kacheln eines Abschnitts der Kursseite. */
export const tilesInGroup = (courseId: string, groupId: string): CatalogTile[] =>
  visibleTiles().filter((t) => t.course === courseId && t.group === groupId);

export function catalogGroup(tileId: string): CatalogGroup | undefined {
  const tile = catalogTile(tileId);
  return tile && catalogCourse(tile.course)?.groups.find((g) => g.id === tile.group);
}

/** Lernreihenfolge über alle Kurse: Brückenkurs zuerst, danach wie im Katalog. Unbekannte IDs zuletzt. */
export function lessonOrder(tileId: string): number {
  const { position, tiles } = index();
  const i = position.get(tileId);
  if (i === undefined) return Number.MAX_SAFE_INTEGER;
  return tiles[i].course === '0' ? i - tiles.length : i;
}
/** Für `ids.sort(byLessonOrder)`. */
export const byLessonOrder = (a: string, b: string): number => lessonOrder(a) - lessonOrder(b);

export const isBridgeCourse = (tileId: string): boolean => catalogTile(tileId)?.course === '0';

/** Kurs eines Themas: „1.3“ → „1“, „ana-gradient“ → „2“ (CourseArea.id in HomeStyle.swift). */
export const courseIdOf = (tileId: string): string => catalogTile(tileId)?.course ?? tileId.split('.')[0];

const SHORT_TITLES: Record<string, Localized> = {
  '1': { de: 'Grundlagen', en: 'Foundations' },
  '2': { de: 'Analysis', en: 'Calculus' },
  '3': { de: 'Lineare Algebra', en: 'Linear Algebra' },
  '4': { de: 'Numerik', en: 'Numerical Analysis' },
  '0': { de: 'Brückenkurs', en: 'Bridging Course' },
};
/** Kurzname eines Kurses (CourseArea.shortTitle). */
export function courseShortTitle(courseId: string, lang: Lang): string | undefined {
  const course = catalogCourse(courseId);
  return (SHORT_TITLES[courseId] ?? course?.shortTitle ?? course?.title)?.[lang];
}

/** Ohne weiche Trennzeichen, für einzeilige Texte und die Suche. */
export const plainText = (text: Localized, lang: Lang): string => text[lang].replaceAll('\u00AD', '');

// --- Lektionen, Übungen, Ausschnitte ----------------------------------------

/** Alte Kachel, aus der Lektion und Übungen vorerst kommen. */
const sourceTile = (tile: CatalogTile) => (tile.steps && tile.replaces ? catalogTile(tile.replaces) : undefined);

export const lessonFileOf = (tile: CatalogTile): Localized | undefined => tile.lesson ?? sourceTile(tile)?.lesson;
export const exercisesFileOf = (tile: CatalogTile): Localized | undefined => tile.exercises ?? sourceTile(tile)?.exercises;

export function hasLesson(tileId: string): boolean {
  const tile = catalogTile(tileId);
  return !!tile && !!lessonFileOf(tile);
}
export function hasExercises(tileId: string): boolean {
  const tile = catalogTile(tileId);
  return !!tile && !!exercisesFileOf(tile);
}

/** Bereiche, solange die Kachel in dieser Sprache noch einen Ausschnitt der alten Lektion zeigt. */
export function excerptSteps(tile: CatalogTile, lang: Lang): [string, string][] | undefined {
  return lessonFileOf(tile)?.[lang] === sourceTile(tile)?.lesson?.[lang] ? tile.steps : undefined;
}

/** Lektion einer Kachel: ganz oder nur der Ausschnitt, den sie aus der alten Lektion übernimmt. */
export function excerptLesson(lesson: Lesson, tile: CatalogTile, lang: Lang): Lesson {
  const ranges = excerptSteps(tile, lang);
  return ranges ? cutLesson(lesson, ranges, tile.chapters, lang) : lesson;
}

/**
 * Schritt-IDs der Lektion, die eine Kachel in einer Sprache zeigt, samt Ausschnitt (LessonSteps.ids).
 * Liest nur ein kleines Verzeichnis, nicht die Lektion selbst.
 */
export const lessonStepIds = (tileId: string, lang: Lang): readonly string[] => loadStepIds(lang)[tileId] ?? [];

// --- Archiv (ArchiveView.swift) ---------------------------------------------

export const archiveFileOf = (kind: ArchiveKind, tile: CatalogTile): Localized | undefined =>
  kind === 'lessons' ? tile.archiveLesson : tile.archive;

/**
 * Kacheln, deren frühere Lektion oder Übungen in dieser Sprache durch neue ersetzt sind. Solange ein Thema
 * die alte Datei noch selbst zeigt (derzeit meist im Englischen), gehört sie nicht ins Archiv.
 */
export function archivedTiles(kind: ArchiveKind, lang: Lang): CatalogTile[] {
  const current = new Set(visibleTiles().map((t) => (kind === 'lessons' ? lessonFileOf(t) : exercisesFileOf(t))?.[lang]));
  return index()
    .tiles.filter((t) => {
      const file = archiveFileOf(kind, t);
      return !!file && !current.has(file[lang]);
    })
    .sort((a, b) => compareNumeric(a.id, b.id));
}

/** Alle Kacheln mit einer Lektion aus der Zeit vor UniMathe 2.0, unabhängig von der Sprache. */
export const tilesWithArchiveLesson = (): CatalogTile[] => index().tiles.filter((t) => t.archiveLesson);

/** „1.9“ vor „1.10“; ohne Intl, weil Hermes `numeric` nicht überall unterstützt. */
function compareNumeric(a: string, b: string): number {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  if ([...x, ...y].some(Number.isNaN)) return a < b ? -1 : a > b ? 1 : 0;
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] ?? -1) - (y[i] ?? -1);
    if (d) return d;
  }
  return 0;
}
