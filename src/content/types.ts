/**
 * Datentypen der Kursinhalte.
 *
 * Die Inhaltsdateien werden mit `npm run import-content` aus dem SwiftUI-Projekt übernommen
 * (siehe tools/import-content.ts). Die Felder entsprechen den Swift-Modellen:
 * - Lektion:  `InteractiveExample` / `InteractiveExampleStep` (ContentView.swift)
 * - Übung:    `Exercise` (Models/Exercise.swift)
 * - Klausur:  `Exam` / `ExamInfo` / `ExamExercise` (Models/Exam.swift)
 * - Zusammenfassung: `MathTopic.markdownContent` (Models/MathTopic.swift)
 * - Katalog:  `Catalog` (Models/Catalog.swift), Modulthemen: `CurriculumTopic` (Models/Curriculum.swift)
 *
 * Entwürfe (`draft`) filtert der Import wie die iOS-Store-Version heraus; das Feld gibt es hier deshalb nicht.
 */

export type Lang = 'de' | 'en';
export const LANGS: readonly Lang[] = ['de', 'en'];

export type Localized<T = string> = Record<Lang, T>;

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface LessonStep {
  /** Feste ID (UUID, klein geschrieben); daran hängt der Lernstand. */
  id: string;
  text: string;
  formula?: string;
  explanation?: string;
  /** Kapitelzeile, z. B. "Kapitel 3 · Geometrische Beispiele". Gleiche Werte hintereinander bilden ein Kapitel. */
  section?: string;
  /** Name einer erklärenden Grafik (siehe src/visuals). */
  visual?: string;
  /** Hervorgehobene Kernaussage ("Merke"). */
  insight?: string;
  /** Eingebettetes Erklärvideo (16:9, wird im Vollbild quer abgespielt). */
  video?: LessonVideo;
  /** Kurze Verständnisfrage mit Antwortoptionen und Rückmeldung. */
  check?: LessonCheck;
  /** Aufgabe zum Selbstrechnen (Ziehen, Fehler finden, Klausurblick). */
  task?: LessonTask;
}

/**
 * Aufgabe eines Lektionsschritts (LessonTask in LessonTaskView.swift).
 * Welche Felder gesetzt sind, hängt von `type` ab; alle Texte dürfen `\\( … \\)` enthalten.
 */
export interface LessonTask {
  type: 'drag' | 'findError' | 'exam';
  question?: string;
  /** Zum Aufdecken über „Lösung zeigen“. */
  solution?: string;

  // drag
  layout?: 'lines' | 'baskets' | 'order';
  tiles?: string[];
  /** Richtiges Feld je Kachel (gleiche Länge wie `tiles`), −1 für überzählige Kacheln. */
  targets?: number[];
  baskets?: string[];
  hints?: LessonTaskHint[];
  /** Allgemeine Rückmeldung, wenn kein gezielter Hinweis passt. */
  hint?: string;

  // drag (layout "lines", Lücken als {{0}}) und findError: Formelzeilen in LaTeX
  lines?: string[];
  /** findError: Index der ersten falschen Zeile. */
  errorLine?: number;
  /** findError: Rückmeldung je angetippter Zeile. */
  lineFeedback?: string[];

  // exam
  points?: number;
  tip?: string;
  parts?: LessonTaskPart[];
  advice?: string;
  /** Name einer Grafik (wie `LessonStep.visual`), steht nach der ersten Teillösung. */
  sketch?: string;
  /** Brückenkurs: Aufgabe aus einem Eingangstest statt aus einer Klausur. */
  entryTest?: boolean;
}

export interface LessonTaskHint {
  /** Kachel, zu der die Rückmeldung gehört. */
  tile: number;
  /** Fehlt es, gilt der Hinweis für jedes falsche Feld. */
  target?: number;
  text: string;
}

export interface LessonTaskPart {
  /** Teilaufgabe wie „a“; fehlt bei nur einer Lösung. */
  label?: string;
  text: string;
}

/** Erklärvideo (LessonVideo in LessonVideoView.swift), gehostet auf Cloudflare R2. */
export interface LessonVideo {
  /** Kennung aus dem Videokonzept, z. B. "VR-V2" */
  id: string;
  title: string;
  /** Fehlt, solange es das Video in dieser Sprache noch nicht gibt; dann steht ein Platzhalter da. */
  url?: string;
  poster?: string;
  durationSeconds?: number;
  /** Kernaussage, falls das Video nicht laden kann */
  summary?: string;
}

/** Verständnisfrage (LessonCheck). Ohne `question` steht die Frage im Schritttext. */
export interface LessonCheck {
  question?: string;
  options: { text: string; correct: boolean; feedback?: string }[];
}

export interface Lesson {
  id?: string;
  topic: string;
  steps: LessonStep[];
}

export interface Exercise {
  /** Eindeutig nur innerhalb eines Themas. Stabiler Schlüssel: `ex:<themen-id>:<id>`. */
  id: number;
  topic: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  points: number;
  solutionSteps: string[];
  /** Aufgabe, wie sie so oder ähnlich in Klausuren gestellt wird. */
  examTypical?: boolean;
  /** Lösungsvideo zur Aufgabe. */
  video?: LessonVideo;
}

export interface ExerciseFile {
  exercises: Exercise[];
}

export interface Summary {
  title: string;
  description: string;
  /** HTML mit Formeln in `$$…$$` bzw. `$…$`. */
  html: string | null;
}

export interface ExamInfo {
  title: string;
  subtitle: string;
  duration: number;
  totalPoints: number;
  difficulty: string;
  language: string;
  instructions: string;
}

export interface ExamExercise {
  id: number;
  topic: string;
  title: string;
  description: string;
  difficulty: string;
  points: number;
  solutionSteps: string[];
}

export interface Exam {
  exam: ExamInfo;
  exercises: ExamExercise[];
}

export interface TopicStats {
  lessonSteps: Localized<number>;
  /** Kapitel laut Katalog (LessonChapterCounter in HomeStyle.swift), in beiden Sprachen gleich. */
  lessonChapters: Localized<number>;
  lessonVisuals: Localized<number>;
  /** Je Sprache, weil Englisch meist noch die Übungen vor 2.0 zeigt. */
  exercises: Localized<Record<Difficulty, number>>;
}

export interface TopicEntry {
  /** Stabile Kachel-ID aus katalog.json, z. B. "4.3" oder "la-gauss". */
  id: string;
  courseId: string;
  /** Position im Kurs (1-basiert). */
  position: number;
  title: Localized;
  description: Localized;
  /** SF-Symbol-Name aus den iOS-Daten; Android bildet ihn in src/content/icons.ts ab. */
  icon: string;
  stats: TopicStats;
}

export interface CourseEntry {
  id: string;
  title: Localized;
  description: Localized;
  icon: string;
  topics: TopicEntry[];
}

export interface ExamEntry {
  /** Stabiler Schlüssel = deutscher Dateistamm, z. B. "lineare_algebra_1_anfaenger". */
  key: string;
  title: Localized;
  subtitle: Localized;
  durationMinutes: number;
  questions: number;
  icon: string;
  /** Kartenfarbe aus ÜbungsklausurenView.swift als Hex. */
  color: string;
}

export interface ContentManifest {
  schemaVersion: 1;
  source: {
    /** Commit des SwiftUI-Repos, aus dem importiert wurde. */
    commit: string;
    /** true, wenn die Inhaltsordner beim Import nicht committete Änderungen hatten. */
    dirty: boolean;
    /** SHA-256 über alle importierten Quelldateien. */
    contentHash: string;
  };
  /** Kurse mit den sichtbaren Themen (ohne Entwürfe und abgelöste Kacheln). */
  courses: CourseEntry[];
  /** Abgelöste Kacheln: nur für Karteikartenstapel und Archiv, nie als Thema anzeigen. */
  retiredTopics: TopicEntry[];
  exams: ExamEntry[];
}

// ---------------------------------------------------------------------------
// Katalog (katalog.json)

export interface CatalogGroup {
  id: string;
  /** Name der Zeichnung (CourseIllustration.swift). */
  illustration: string;
  title: Localized;
  /** Kurzname für die Schnellauswahl im Kopf. */
  shortTitle: Localized;
}

export interface CatalogCourse {
  id: string;
  title: Localized;
  shortTitle?: Localized;
  /** Abschnitte der Kursseite. */
  groups: CatalogGroup[];
  /** Beispiel im Suchfeld der Kursseite. */
  searchPrompt?: Localized;
}

export interface CatalogGlyph extends Localized {
  style: 'symbol' | 'italic' | 'upright';
}

export interface CatalogChapter {
  id: string;
  title: Localized;
  /** Themen-IDs der Modulpläne (CurriculumTopic.id). */
  topicIds: string[];
  level: 'basic' | 'standard' | 'advanced';
  minutes: number;
  /** ID des Schritts, mit dem das Kapitel beginnt (deutsche bzw. eigene Lektion). */
  firstStep: string;
}

/** Kachel = Thema der App. Dateien, Fortschritt und Lernplan hängen an `id`, nie am Titel. */
export interface CatalogTile {
  id: string;
  course: string;
  /** Abschnitt der Kursseite; fehlt nur bei abgelösten Kacheln. */
  group?: string;
  title: Localized;
  /** Titel mit weichen Trennstellen (U+00AD) für die schmalen Kacheln der Kursseite. */
  cardTitle?: Localized;
  /** Typische Aufgabe als TeX; die gesetzte Grafik liefert `loadFormula(id)`. */
  formula?: string;
  topicIds: string[];
  /** Zusätzliche Suchbegriffe. */
  keywords?: Localized;
  /** Dateinamen je Sprache; geladen wird über `loadLesson`, `loadExercises`, `loadArchive…`. */
  lesson?: Localized;
  exercises?: Localized;
  archive?: Localized;
  archiveLesson?: Localized;
  /** Alte Kachel, an deren Stelle diese getreten ist. */
  replaces?: string;
  /** Bereiche [erster, letzter Schritt] aus der Lektion von `replaces`. */
  steps?: [string, string][];
  retired?: boolean;
  /** Englisch zeigt noch die Fassung vor 2.0. */
  englishOutdated?: boolean;
  glyph?: CatalogGlyph;
  requires: string[];
  exams: string[];
  chapters: CatalogChapter[];
}

export interface Catalog {
  courses: CatalogCourse[];
  tiles: CatalogTile[];
}

export type ArchiveKind = 'lessons' | 'exercises';

/** Thema aus den Modulplänen (themen.json). */
export interface CurriculumTopic extends Localized {
  id: string;
  /** Themen, die man dafür schon können sollte. */
  requires?: string[];
  /** Fest zugeordnete Kacheln, wenn ein Thema in mehreren vorkommt. */
  tiles?: string[];
  /** Kacheln, die das Thema nur streifen und deshalb nicht zählen. */
  mentionedIn?: string[];
}

/** Suchbegriffe je Kachel (suche.json), in einer Sprache. */
export type SearchTerms = Record<string, string[]>;

/** Schritt-IDs je Kachel in der angezeigten Reihenfolge, in einer Sprache. */
export type StepIds = Record<string, string[]>;

/** migration_1_to_2.json (ProgressMigration.Mapping). */
export interface ProgressMigrationMap {
  version: number;
  /** Inhaltlich unveränderte Schritte der deutschen Lektionen. */
  steps: { from: string; step: string; to: string; newStep: string; video?: string }[];
  /** Neue Kapitel mit allen alten Kapiteln, die darin aufgegangen sind; `lastStep` ist 1-basiert. */
  chapters: Record<string, { topic: string; lastStep: number }[]>;
  /** Schrittzahlen der englischen Lektionen in Version 2.1, deren Inhalt es nicht mehr gibt. */
  englishTotals: Record<string, number>;
}

/** Gesetzte Kachel-Formel als SVG. Alle Farben sind `currentColor`, die Größe gilt bei Schriftgröße 16. */
export interface FormulaGraphic {
  width: number;
  height: number;
  svg: string;
}

/** Art einer Karteikarte (FlashcardKind in Models/Flashcards.swift); steht als Überschrift auf der Karte. */
export type FlashcardKind =
  | 'definition'
  | 'theorem'
  | 'axiom'
  | 'formula'
  | 'exercise'
  | 'example'
  | 'counterexample'
  | 'mistake'
  | 'proof'
  | 'method'
  | 'test'
  | 'intuition';

/** Karteikarte in einer Sprache. Texte enthalten Inline-Formeln als \( … \). */
export interface Flashcard {
  /** Stabile, sprachunabhängige Kartennummer, z. B. "1.9-02" (Thema "1.9"). */
  id: string;
  type?: FlashcardKind;
  question: string;
  /** Formel zur Frage (LaTeX, abgesetzt) */
  formula?: string;
  /** Antwort als Formel (LaTeX, abgesetzt) */
  answerFormula?: string;
  /** Kurze Antwort in Worten */
  answer?: string;
  /** Ausführliche Erklärung, aufklappbar unter der Lösung */
  explanation?: string;
}

export interface FlashcardFile {
  decks: { topicId: string; cards: Flashcard[] }[];
}
