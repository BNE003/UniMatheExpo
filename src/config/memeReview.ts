/**
 * Zentrale Konfiguration der einmaligen Meme-Bewertungskarte (nur Android).
 *
 * Kampagne beenden (z. B. wenn Android monetarisiert wird): `enabled` auf false setzen. Danach gilt
 * wieder allein die normale Bewertungslogik (domain/reviewPrompt.ts) – mit allen gespeicherten
 * Sperrfristen und Entscheidungen der Nutzer.
 */
export interface MemeReviewConfig {
  /** Schalter der Kampagne; steht zugleich für die kostenlose Android-Launchphase. */
  enabled: boolean;
  /** Aktive Nutzung im Vordergrund (ohne Onboarding), über alle Sitzungen summiert. */
  minActiveSeconds: number;
  /** Abgeschlossene Lernaktivitäten, gezählt ab dem ersten Start mit dieser Funktion. */
  minCompletedActivities: number;
  /** Ab diesem wirklich abgespielten Anteil zählt ein Erklärvideo (das erste einer Lektion nie, es ist das Intro). */
  minVideoShare: number;
  /** So viele Klausuraufgaben mit vollständig aufgeklappter Lösung genügen, auch ohne „gelöst“-Haken. */
  minExamSolutionsViewed: number;
  /** Wartezeit nach abgeschlossener Navigation zur Übersicht. */
  displayDelayMs: number;
  /** Frühestens so viele Tage nach dem Schließen darf der native Bewertungsdialog kommen. */
  nativeReviewCooldownDays: number;
  showOnlyOnce: boolean;
  androidOnly: boolean;
}

export const MEME_REVIEW_CONFIG: MemeReviewConfig = {
  enabled: true,
  minActiveSeconds: 150,
  minCompletedActivities: 1,
  minVideoShare: 0.5,
  minExamSolutionsViewed: 2,
  displayDelayMs: 1000,
  nativeReviewCooldownDays: 14,
  showOnlyOnce: true,
  androidOnly: true,
};
