/**
 * Rohe Inhaltsdateien aus der generierten Liste. Jede Datei wird erst beim ersten Zugriff ausgewertet.
 * Bildschirme benutzen `@/content/load` und `@/domain/catalog`, nicht diese Datei.
 */
import { contentFiles } from './generated/registry';
import type {
  Catalog,
  CurriculumTopic,
  ExerciseFile,
  FormulaGraphic,
  Lang,
  Lesson,
  ProgressMigrationMap,
  SearchTerms,
  StepIds,
} from './types';

export function contentFile<T>(key: string): T | undefined {
  const load = Object.prototype.hasOwnProperty.call(contentFiles, key) ? contentFiles[key] : undefined;
  return load ? (load() as T) : undefined;
}

function required<T>(key: string): T {
  const data = contentFile<T>(key);
  if (data === undefined) throw new Error(`Inhaltsdatei fehlt: ${key}`);
  return data;
}

export const loadCatalog = () => required<Catalog>('catalog');
/** Alle Themen der Modulpläne in fachlicher Reihenfolge (themen.json). */
export const loadCurriculumTopics = () => required<CurriculumTopic[]>('curriculum');
export const loadSearchTerms = (lang: Lang) => required<SearchTerms>(`${lang}/searchTerms`);
export const loadStepIds = (lang: Lang) => required<StepIds>(`${lang}/stepIds`);
/** migration_1_to_2.json für die Übernahme des Lernstands aus 1.x. */
export const loadProgressMigration = () => required<ProgressMigrationMap>('progressMigration');
/** fortschritt_v1.json: Schrittfolge aller Lektionen vor UniMathe 2.0, je Kachel. */
export const loadLegacySteps = () => required<Record<string, string[]>>('legacySteps');

export const loadLessonFile = (lang: Lang, name: string) => contentFile<Lesson>(`${lang}/lessons/${name}`);
export const loadExerciseFile = (lang: Lang, name: string) => contentFile<ExerciseFile>(`${lang}/exercises/${name}`);
export const loadFormulaFile = (tileId: string) => contentFile<FormulaGraphic>(`formulas/${tileId}`);
