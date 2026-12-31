/**
 * Abschnitte und Kacheln einer Kursseite, Suche und nächste Lektion, portiert aus CourseOutline (CourseOverviewView.swift).
 */
import { loadSearchTerms } from '@/content/files';
import type { CatalogGroup, CatalogTile, Lang } from '@/content/types';

import { catalogCourse, catalogCourses, hasLesson, plainText, tilesInGroup } from './catalog';
import { curriculumTopic } from './curriculum';
import { SEARCH_STAGES, searchEntry, searchTopics, type SearchEntry, type SearchStage } from './topicSearch';

export interface CourseSection {
  group: CatalogGroup;
  /** Kacheln, die zur Suche passen. */
  tiles: CatalogTile[];
  allTiles: CatalogTile[];
}

/** Abschnitte mit Kacheln; leere entfallen. */
export function courseSections(courseId: string): CourseSection[] {
  return (catalogCourse(courseId)?.groups ?? []).flatMap((group) => {
    const tiles = tilesInGroup(courseId, group.id);
    return tiles.length ? [{ group, tiles, allTiles: tiles }] : [];
  });
}

const entryCache = new Map<string, SearchEntry[]>();

function searchEntries(courseId: string, lang: Lang): SearchEntry[] {
  const key = `${courseId}-${lang}`;
  let entries = entryCache.get(key);
  if (!entries) {
    const terms = loadSearchTerms(lang);
    entries = courseSections(courseId).flatMap(({ group, allTiles }) =>
      allTiles.map((tile) =>
        searchEntry({
          id: tile.id,
          title: tile.title[lang],
          keywords: [tile.keywords?.[lang] ?? '', ...tile.topicIds.map((id) => curriculumTopic(id)?.[lang] ?? '')],
          group: plainText(group.title, lang),
          content: [...tile.chapters.map((c) => c.title[lang]), ...(terms[tile.id] ?? [])],
        }),
      ),
    );
    entryCache.set(key, entries);
  }
  return entries;
}

/** Abschnitte mit passenden Kacheln, die besten zuerst. Ohne Suchtext alle Abschnitte. */
export function matchingSections(
  courseId: string,
  query: string,
  lang: Lang,
  stages: readonly SearchStage[] = SEARCH_STAGES,
): CourseSection[] {
  const all = courseSections(courseId);
  if (!query.trim()) return all;
  const rank = new Map(searchTopics(query, searchEntries(courseId, lang), stages).map((hit, i) => [hit.id, i]));
  return all
    .map((section) => ({
      ...section,
      tiles: section.allTiles.filter((t) => rank.has(t.id)).sort((a, b) => rank.get(a.id)! - rank.get(b.id)!),
    }))
    .filter((section) => section.tiles.length)
    .sort((a, b) => rank.get(a.tiles[0].id)! - rank.get(b.tiles[0].id)!);
}

/**
 * Treffer in diesem Kurs. Passt hier keine Kachel genau, kommen genaue Treffer der anderen Kurse dazu,
 * und nur wenn es die auch nicht gibt, zählen ähnliche Schreibweisen.
 */
export function searchCourse(courseId: string, query: string, lang: Lang): { own: CourseSection[]; others: CourseSection[] } {
  if (!query.trim()) return { own: courseSections(courseId), others: [] };
  const exact = matchingSections(courseId, query, lang, ['exact']);
  if (exact.length) return { own: exact, others: [] };
  const courses = catalogCourses().filter((c) => c.id !== courseId);
  const elsewhere = courses.flatMap((c) => matchingSections(c.id, query, lang, ['exact']));
  if (elsewhere.length) return { own: matchingSections(courseId, query, lang, ['content']), others: elsewhere };
  const own = matchingSections(courseId, query, lang);
  return { own, others: own.length ? [] : courses.flatMap((c) => matchingSections(c.id, query, lang)) };
}

/** Was `nextCourseTile` vom Lernstand einer Lektion braucht. */
export interface TileProgress {
  isInProgress: boolean;
  isCompleted: boolean;
  /** Millisekunden */
  updatedAt: number;
}

/** Zuletzt begonnene Lektion, sonst das nächste offene Thema des Lernplans, sonst das erste offene des Kurses. */
export function nextCourseTile(
  courseId: string,
  progress: (tileId: string) => TileProgress | undefined,
  planTileIds: readonly string[],
): CatalogTile | undefined {
  const ready = courseSections(courseId)
    .flatMap((s) => s.allTiles)
    .filter((t) => hasLesson(t.id));
  let started: { tile: CatalogTile; updatedAt: number } | undefined;
  for (const tile of ready) {
    const state = progress(tile.id);
    if (state?.isInProgress && (!started || state.updatedAt > started.updatedAt)) started = { tile, updatedAt: state.updatedAt };
  }
  if (started) return started.tile;
  const open = ready.filter((t) => !progress(t.id)?.isCompleted);
  for (const id of planTileIds) {
    const tile = open.find((t) => t.id === id);
    if (tile) return tile;
  }
  return open[0];
}
