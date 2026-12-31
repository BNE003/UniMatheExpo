/**
 * Zugriff auf die importierten Inhalte – ausschließlich über stabile IDs.
 */
import { archiveFileOf, catalogTile, excerptLesson, exercisesFileOf, lessonFileOf } from '@/domain/catalog';

import { contentFile, loadExerciseFile, loadFormulaFile, loadLessonFile } from './files';
import { manifest } from './generated/registry';
import type { CourseEntry, Exam, ExerciseFile, FlashcardFile, FormulaGraphic, Lang, Lesson, Summary, TopicEntry } from './types';

export { manifest };
export { loadLegacySteps, loadProgressMigration } from './files';

/** Lektion eines Themas; im Englischen ggf. der passende Ausschnitt der alten Lektion. */
export function loadLesson(lang: Lang, topicId: string): Lesson | undefined {
  const tile = catalogTile(topicId);
  const name = tile && lessonFileOf(tile)?.[lang];
  const lesson = name ? loadLessonFile(lang, name) : undefined;
  return tile && lesson && excerptLesson(lesson, tile, lang);
}

export function loadExercises(lang: Lang, topicId: string): ExerciseFile | undefined {
  const tile = catalogTile(topicId);
  const name = tile && exercisesFileOf(tile)?.[lang];
  return name ? loadExerciseFile(lang, name) : undefined;
}

/** Lektion vor UniMathe 2.0 (Lektionsarchiv), immer vollständig. */
export function loadArchiveLesson(lang: Lang, topicId: string): Lesson | undefined {
  const tile = catalogTile(topicId);
  const name = tile && archiveFileOf('lessons', tile)?.[lang];
  return name ? loadLessonFile(lang, name) : undefined;
}

/** Übungen vor UniMathe 2.0 (Aufgabenarchiv). */
export function loadArchiveExercises(lang: Lang, topicId: string): ExerciseFile | undefined {
  const tile = catalogTile(topicId);
  const name = tile && archiveFileOf('exercises', tile)?.[lang];
  return name ? loadExerciseFile(lang, name) : undefined;
}

/** Zusammenfassung eines Themas oder eines ganzen Kurses (ID "3" bzw. "la-gauss"). */
export const loadSummary = (lang: Lang, id: string) => contentFile<Summary>(`${lang}/${id}/summary`);
export const loadExam = (lang: Lang, examKey: string) => contentFile<Exam>(`${lang}/exams/${examKey}`);
/** Alle Karteikarten einer Sprache, nach Themen in Dateireihenfolge. */
export const loadFlashcards = (lang: Lang) => contentFile<FlashcardFile>(`${lang}/flashcards`) ?? { decks: [] };

/**
 * Gesetzte Formel einer Kachel, in beiden Sprachen gleich. Anzeige mit react-native-svg:
 * `<SvgXml xml={f.svg} width={f.width * k} height={f.height * k} color={farbe} />`.
 */
export const loadFormula = (tileId: string): FormulaGraphic | undefined => loadFormulaFile(tileId);

export function findCourse(courseId: string): CourseEntry | undefined {
  return manifest.courses.find((c) => c.id === courseId);
}

/** Sichtbares Thema. Für Karteikartenstapel und Archiv `findDeckTopic` nehmen. */
export function findTopic(topicId: string): { course: CourseEntry; topic: TopicEntry } | undefined {
  for (const course of manifest.courses) {
    const topic = course.topics.find((t) => t.id === topicId);
    if (topic) return { course, topic };
  }
  return undefined;
}

/**
 * Wie `findTopic`, dazu die abgelösten Kacheln (TopicLibrary.deckTopics): Ihre Stapel bleiben zusammen,
 * bis die Karten auf die neuen Kacheln verteilt sind.
 */
export function findDeckTopic(topicId: string): { course: CourseEntry; topic: TopicEntry } | undefined {
  const visible = findTopic(topicId);
  if (visible) return visible;
  const topic = manifest.retiredTopics.find((t) => t.id === topicId);
  const course = topic && findCourse(topic.courseId);
  return topic && course ? { course, topic } : undefined;
}
