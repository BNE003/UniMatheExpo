/**
 * Verbindet die Themen der Modulpläne (themen.json) mit den Kacheln der App, portiert aus Models/Curriculum.swift.
 *
 * Die Zuordnung entsteht aus den `topicIds` der Kapitel. Eine neue Kachel im Katalog
 * füllt damit bestehende Lernpläne von selbst auf.
 */
import { loadCurriculumTopics } from '@/content/files';
import type { CurriculumTopic } from '@/content/types';

import { byLessonOrder, catalogTile, hasLesson, isBridgeCourse, isVisibleTile, lessonOrder, visibleTiles } from './catalog';

interface Index {
  topics: readonly CurriculumTopic[];
  position: ReadonlyMap<string, number>;
  tilesByTopic: ReadonlyMap<string, string[]>;
}

/** Uni-Kurse vor Numerik vor Brückenkurs. */
function rank(tileId: string): number {
  const course = catalogTile(tileId)?.course;
  return course === '0' ? 2 : course === '4' ? 1 : 0;
}

let cached: Index | undefined;
function index(): Index {
  if (cached) return cached;
  const topics = loadCurriculumTopics();
  const minutes = new Map<string, Map<string, number>>();
  for (const tile of visibleTiles()) {
    if (!hasLesson(tile.id)) continue;
    for (const chapter of tile.chapters) {
      for (const topic of chapter.topicIds) {
        const byTile = minutes.get(topic) ?? new Map<string, number>();
        byTile.set(tile.id, (byTile.get(tile.id) ?? 0) + chapter.minutes);
        minutes.set(topic, byTile);
      }
    }
  }
  const tilesByTopic = new Map<string, string[]>();
  for (const topic of topics) {
    const fixed = (topic.tiles ?? []).filter((id) => hasLesson(id) && isVisibleTile(id));
    if (fixed.length) {
      tilesByTopic.set(topic.id, fixed);
      continue;
    }
    const best = [...(minutes.get(topic.id) ?? [])]
      .filter(([id]) => !topic.mentionedIn?.includes(id))
      .sort((a, b) => rank(a[0]) - rank(b[0]) || b[1] - a[1] || lessonOrder(a[0]) - lessonOrder(b[0]))[0];
    if (best) tilesByTopic.set(topic.id, [best[0]]);
  }
  cached = { topics, position: new Map(topics.map((t, i) => [t.id, i])), tilesByTopic };
  return cached;
}

/** Alle Themen in fachlicher Reihenfolge. */
export const curriculumTopics = (): readonly CurriculumTopic[] => index().topics;

export function curriculumTopic(topicId: string): CurriculumTopic | undefined {
  const { topics, position } = index();
  const i = position.get(topicId);
  return i === undefined ? undefined : topics[i];
}

/** Kacheln, die ein Thema erklären. Leer, wenn die App es noch nicht hat. */
export const tilesForTopic = (topicId: string): readonly string[] => index().tilesByTopic.get(topicId) ?? [];

export const isCovered = (topicId: string): boolean => tilesForTopic(topicId).length > 0;

/** Themen ohne Kachel in fachlicher Reihenfolge. */
export function missingTopics(topicIds: readonly string[]): CurriculumTopic[] {
  const { position } = index();
  return topicIds
    .filter((id) => !isCovered(id))
    .map(curriculumTopic)
    .filter((t): t is CurriculumTopic => !!t)
    .sort((a, b) => position.get(a.id)! - position.get(b.id)!);
}

/** Kacheln zu mehreren Themen in Lernreihenfolge, ohne Wiederholung. */
export const tilesForTopics = (topicIds: readonly string[]): string[] =>
  [...new Set(topicIds.flatMap((id) => tilesForTopic(id)))].sort(byLessonOrder);

/** Kacheln für einen Lernplan. Der Brückenkurs kommt nie von selbst hinein. */
export const planTiles = (topicIds: readonly string[]): string[] => tilesForTopics(topicIds).filter((id) => !isBridgeCourse(id));

/**
 * Kacheln mit Vorwissen, das der Modulplan nicht selbst behandelt, ohne Brückenkurs.
 * Die am häufigsten gebrauchten werden zuerst gewählt, das Ergebnis steht in Lernreihenfolge.
 */
export function refresherTiles(topicIds: readonly string[], limit = 4): string[] {
  const own = new Set(tilesForTopics(topicIds));
  const known = new Set(topicIds);
  const demand = new Map<string, number>();
  for (const id of topicIds) {
    for (const required of curriculumTopic(id)?.requires ?? []) {
      if (known.has(required)) continue;
      for (const tile of planTiles([required])) if (!own.has(tile)) demand.set(tile, (demand.get(tile) ?? 0) + 1);
    }
  }
  return [...demand]
    .sort((a, b) => b[1] - a[1] || byLessonOrder(a[0], b[0]))
    .slice(0, limit)
    .map(([id]) => id)
    .sort(byLessonOrder);
}
