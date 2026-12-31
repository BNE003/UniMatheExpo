/**
 * Alle Schwellenwerte der automatischen Bewertungsanfrage an einer Stelle (Review/ReviewConfiguration.swift).
 * Zeiten in Sekunden.
 *
 * Android fragt etwas früher und öfter als iOS, weil die App hier kostenlos ist; der iOS-Wert steht jeweils
 * dabei. Kürzer als einen Monat darf der Abstand zwischen zwei Anfragen nicht werden: Google zeigt den Dialog
 * dann meist nicht, die Anfrage wäre verbraucht
 * (https://developer.android.com/guide/playcore/in-app-review#quotas).
 */
export const DAY_SECONDS = 24 * 60 * 60;

export const REVIEW_CONFIG = {
  // Auslöser (Anzahl unterschiedlicher Elemente seit der letzten Anfrage)

  /** Verständnisfragen, Aufgaben und bediente Grafiken in Lektionen. */
  interactions: 2,
  exercises: 2,
  lessons: 1,
  /** Kapitel, die Schritt für Schritt gelesen wurden. */
  chapters: 2,
  videos: 2,
  exams: 1,
  /** iOS: 15 */
  flashcards: 10,
  /** Lektionen aus dem eigenen Lernplan. */
  plannedLessons: 1,
  /** Auffangregel: ab diesem Lerntag genügt eine weitere abgeschlossene Lernaktivität. iOS: 3 */
  regularUseDays: 2,

  // Wann ein Element als bearbeitet zählt

  /** So lange muss das Ergebnis nach der ersten Eingabe an einer Grafik zu sehen sein. */
  visualViewingTime: 3,
  /** Tipps auf eigene Bedienfelder einer Grafik, die ohne die gemeinsamen Regler auskommt. */
  visualTaps: 3,
  /** Aktive Zeit, ab der ein Lektionsschritt als gelesen gilt. */
  stepReadingTime: 3,
  minimumChapterSteps: 4,
  minimumLessonSteps: 8,
  /** Anteil der Schritte, der beim Erreichen des letzten Schritts gelesen sein muss. */
  lessonReadShare: 0.5,
  /** Aktive Zeit in einer Aufgabe, bevor die vollständig aufgedeckte Lösung zählt. */
  exerciseTime: 20,
  videoWatchedShare: 0.8,
  examMinimumTime: 300,
  /** Anteil bearbeiteter Aufgaben (Lösung angesehen oder markiert), ersatzweise Anteil der Prüfungszeit. */
  examShare: 0.5,

  // Allgemeine Voraussetzungen

  /** iOS: 180 */
  minimumActiveTime: 120,
  minimumSessions: 2,
  /** Erst nach so langer Pause beginnt eine neue Sitzung. */
  sessionTimeout: 30 * 60,
  /** Ohne Berührung zählt die Zeit höchstens so lange weiter (Lesen längerer Texte). */
  idleTimeout: 120,
  /** Aktive Zeit an einem Tag, ab der er als Lerntag gilt. */
  learningDayTime: 60,
  /** Ruhige Zeit nach dem Ende eines Lernabschnitts; jede Berührung darin verschiebt die Anfrage. */
  settleDelay: 1.2,
  /** Nach „Neu in UniMathe 2.0“ und nach der Umstellung bei Bestandsnutzern. */
  updatePause: 10 * 60,

  // Häufigkeit

  secondRequestGap: 30 * DAY_SECONDS,
  /** Weitere Lerntage zwischen erster und zweiter Anfrage. iOS: 3 */
  secondRequestLearningDays: 2,
  /** Ab der dritten Anfrage, auch über den 365-Tage-Zeitraum hinweg. iOS: 90 Tage */
  laterRequestGap: 45 * DAY_SECONDS,
  /** iOS: 3 */
  requestsPerYear: 5,
  yearlyWindow: 365 * DAY_SECONDS,
};
export type ReviewConfig = typeof REVIEW_CONFIG;
