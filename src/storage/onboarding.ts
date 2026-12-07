/**
 * Zustand und Antworten des Onboardings (OnboardingManager.swift, OnboardingProfileKey).
 * Das Onboarding erscheint, solange es nicht abgeschlossen wurde – also beim ersten Öffnen oder
 * nach „Onboarding zurücksetzen“ in den Einstellungen. Wer es mittendrin verlässt, landet beim
 * nächsten Start wieder auf dem zuletzt gezeigten Schritt.
 */
import Storage from 'expo-sqlite/kv-store';

import { RECOMMENDED_MINUTES, decodeHurdles, encodeHurdles, isGoal, isTiming, type ExamTiming, type Goal, type Hurdle } from '@/features/onboarding/profile';

const KEYS = {
  flowState: 'onboarding.flowState',
  currentScreen: 'onboarding.currentScreen',
  /** Wird auch vom Klausuren-Tab gelesen (z. B. "mathematik_1", "statistik"). */
  examKey: 'onboarding.examKey',
  timing: 'onboarding.timing',
  fitness: 'onboarding.fitness',
  hurdles: 'onboarding.hurdles',
  goal: 'onboarding.goal',
  dailyMinutes: 'onboarding.dailyMinutes',
  /** Nur noch zum Aufräumen alter Installationen (früheres Onboarding und früherer Lernplan) */
  examDate: 'onboarding.examDate',
  diagnosis: 'onboarding.diagnosis',
  planStart: 'plan.startDay',
} as const;

type FlowState = 'notStarted' | 'inProgress' | 'completed';

function read(key: string): string | null {
  try {
    return Storage.getItemSync(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) Storage.removeItemSync(key);
    else Storage.setItemSync(key, value);
  } catch {
    // Speichern ist Komfort; ein Fehler darf das Onboarding nicht blockieren.
  }
}

const flowState = (): FlowState => {
  const value = read(KEYS.flowState);
  return value === 'inProgress' || value === 'completed' ? value : 'notStarted';
};

export const isOnboardingComplete = () => flowState() === 'completed';

export function completeOnboarding() {
  write(KEYS.flowState, 'completed');
  write(KEYS.currentScreen, null);
  // Reste früherer Versionen entfernen
  write(KEYS.examDate, null);
  write(KEYS.diagnosis, null);
  write(KEYS.planStart, null);
}

/** Onboarding beim nächsten Anzeigen wieder ab dem ersten Schritt zeigen (resetOnboarding). */
export function resetOnboarding() {
  write(KEYS.flowState, 'notStarted');
  write(KEYS.currentScreen, null);
}

/** Zuletzt gezeigter Schritt (nur während eines laufenden Onboardings). */
export const loadOnboardingScreen = (): string | null => (flowState() === 'inProgress' ? read(KEYS.currentScreen) : null);

export function saveOnboardingScreen(screen: string) {
  write(KEYS.flowState, 'inProgress');
  write(KEYS.currentScreen, screen);
}

// ---------------------------------------------------------------------------
// Antworten

export interface OnboardingAnswers {
  examKey: string | null;
  timing: ExamTiming | null;
  /** Regler 0…1 */
  fitness: number;
  hurdles: Hurdle[];
  goal: Goal | null;
  dailyMinutes: number;
}

export function loadAnswers(): OnboardingAnswers {
  const timing = read(KEYS.timing);
  const goal = read(KEYS.goal);
  const fitness = Number(read(KEYS.fitness));
  const minutes = Number(read(KEYS.dailyMinutes));
  return {
    examKey: read(KEYS.examKey),
    timing: isTiming(timing) ? timing : null,
    fitness: read(KEYS.fitness) !== null && Number.isFinite(fitness) ? Math.min(1, Math.max(0, fitness)) : 0.5,
    hurdles: decodeHurdles(read(KEYS.hurdles)),
    goal: isGoal(goal) ? goal : null,
    dailyMinutes: Number.isFinite(minutes) && minutes > 0 ? minutes : RECOMMENDED_MINUTES,
  };
}

export function saveAnswers(answers: OnboardingAnswers) {
  write(KEYS.examKey, answers.examKey);
  write(KEYS.timing, answers.timing);
  write(KEYS.fitness, String(answers.fitness));
  write(KEYS.hurdles, encodeHurdles(answers.hurdles));
  write(KEYS.goal, answers.goal);
  write(KEYS.dailyMinutes, String(answers.dailyMinutes));
}

export const loadExamKey = () => read(KEYS.examKey);
