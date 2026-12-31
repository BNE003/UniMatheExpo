/**
 * Im Onboarding gewähltes Hochschulmodul (Models/ModuleSelection.swift). Reine Logik ohne Speicher.
 * Enthält alles, was Lernplan und Klausurtermin später brauchen.
 */
import { byLessonOrder } from './catalog';
import { planTiles, refresherTiles } from './curriculum';

export interface ModuleExam {
  /** Tag als „2027-02-11“, immer nach deutscher Zeit. */
  date: string;
  startsAt: string | null;
  minutes: number | null;
  isRetake: boolean;
  isProvisional: boolean;
  program: string | null;
  /** Prüft hier die gewählte Lehrperson? */
  matchesLecturer: boolean;
}

export interface ModuleLecturer {
  id: string;
  name: string;
  role: 'examiner' | 'lecturer' | 'responsible' | 'handbook' | null;
  asOf: string | null;
}

export interface ModuleSelection {
  universityId: string;
  universityName: string;
  universityShortName: string;
  moduleId: string;
  moduleName: string;
  ects: number | null;
  asOf: string | null;
  /** Fach-Schlüssel des Onboardings, z. B. „mathematik_1“ */
  subjectKey: string;
  /** Gibt es zu dieser Hochschule Namen, aus denen man wählen kann? */
  hasLecturerChoice: boolean;
  lecturer: ModuleLecturer | null;
  /** Themen des Modulplans (CurriculumTopic.id) */
  topicIds: string[];
  exams: ModuleExam[];
  chosenExamId: string | null;
  /** Hat der Nutzer den gefundenen Termin bestätigt? */
  examConfirmed: boolean;
}

export const examId = (exam: ModuleExam) => [exam.date, exam.startsAt ?? '', exam.program ?? ''].join('|');

const DAY = 86_400_000;

/** Kalendertag in Deutschland als „2027-02-11“. */
function germanDay(now: number): string {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

/** Tage bis zur Klausur, negativ nach dem Termin; null bei unlesbarem Datum. */
export function examDaysLeft(exam: ModuleExam, now = Date.now()): number | null {
  const day = Date.parse(`${exam.date}T00:00:00Z`);
  if (Number.isNaN(day)) return null;
  return Math.round((day - Date.parse(`${germanDay(now)}T00:00:00Z`)) / DAY);
}

/** Uhrzeit wie im Aushang, z. B. „08:00“. */
export const examTime = (exam: ModuleExam): string | null => exam.startsAt?.split('T')[1]?.slice(0, 5) ?? null;

/** Termin der eigenen Lehrperson vor anderen, Erstversuch vor Wiederholung, danach der früheste. */
export function suggestedExam(exams: readonly ModuleExam[]): ModuleExam | null {
  const order = (a: ModuleExam, b: ModuleExam) =>
    Number(b.matchesLecturer) - Number(a.matchesLecturer) || Number(a.isRetake) - Number(b.isRetake) || a.date.localeCompare(b.date);
  return [...exams].sort(order)[0] ?? null;
}

/** Nur Termine, die noch bevorstehen. */
export const upcomingExams = (selection: ModuleSelection, now = Date.now()) =>
  selection.exams.filter((exam) => (examDaysLeft(exam, now) ?? -1) >= 0);

export function chosenExam(selection: ModuleSelection, now = Date.now()): ModuleExam | null {
  const upcoming = upcomingExams(selection, now);
  return upcoming.find((exam) => examId(exam) === selection.chosenExamId) ?? suggestedExam(upcoming);
}

export const confirmedExam = (selection: ModuleSelection, now = Date.now()) => (selection.examConfirmed ? chosenExam(selection, now) : null);

export interface RefresherNeed {
  /** Regler 0…1 aus dem Onboarding */
  fitness: number;
  /** Tage bis zur Klausur; null, wenn unbekannt */
  daysUntilExam: number | null;
}

/**
 * Kacheln zum Modul und dazu Vorwissen zum Auffrischen. Das entfällt, wenn sich jemand sicher fühlt oder kaum Zeit
 * bleibt, außer es gibt zum Modul selbst noch keine Lektion. Der Brückenkurs bleibt immer draußen.
 */
export function moduleTiles(topicIds: readonly string[], { fitness, daysUntilExam }: RefresherNeed): { own: string[]; refresher: string[]; all: string[] } {
  const own = planTiles(topicIds);
  const wantsRefresher = own.length === 0 || (fitness < 0.6 && (daysUntilExam ?? Infinity) >= 14);
  const refresher = wantsRefresher ? refresherTiles(topicIds) : [];
  return { own, refresher, all: [...own, ...refresher].sort(byLessonOrder) };
}

/** Gespeicherte Auswahl prüfen; null bei unbrauchbaren Daten. */
export function decodeModuleSelection(raw: unknown): ModuleSelection | null {
  if (!raw || typeof raw !== 'object') return null;
  const v = raw as Partial<ModuleSelection>;
  const texts = [v.universityId, v.universityName, v.universityShortName, v.moduleId, v.moduleName, v.subjectKey];
  if (!texts.every((x) => typeof x === 'string') || !Array.isArray(v.topicIds) || !Array.isArray(v.exams)) return null;
  return {
    ...(v as ModuleSelection),
    ects: v.ects ?? null,
    asOf: v.asOf ?? null,
    hasLecturerChoice: v.hasLecturerChoice === true,
    lecturer: v.lecturer ?? null,
    topicIds: v.topicIds.filter((x) => typeof x === 'string'),
    exams: v.exams.filter((x) => !!x && typeof x.date === 'string'),
    chosenExamId: v.chosenExamId ?? null,
    examConfirmed: v.examConfirmed === true,
  };
}
