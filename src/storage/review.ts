/**
 * Speicher der Bewertungsanfrage (ReviewStateStore in Review/ReviewState.swift) und Übernahme aus den
 * früheren Versionen, die nur einzelne Werte festhielten.
 */
import Storage from 'expo-sqlite/kv-store';

import { REVIEW_CONFIG } from '@/config/review';
import { decodeReviewState, isTime, newReviewState, type ReviewState } from '@/domain/reviewState';

import { isOnboardingComplete } from './onboarding';

const KEYS = {
  state: 'review.state.v1',
  /**
   * Zeitpunkte aller Anfragen. Werden hier weiter mitgeschrieben: Die Meme-Karte liest sie, und so gehen sie
   * auch bei einem unlesbaren Stand nicht verloren.
   */
  attempts: 'review.attempts',
  /** Nur noch gelesen: Versionen 1.2 bis 1.x */
  firstSeen: 'review.firstSeen',
  watchedVideos: 'review.watchedVideos',
  /** Nur noch gelesen: Versionen 1.0 und 1.1 */
  launchCount: 'review.launchCount',
  asked: 'review.asked',
} as const;

function read(key: string): string | null {
  try {
    return Storage.getItemSync(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    Storage.setItemSync(key, value);
  } catch {
    // Die Bewertungsabfrage ist Komfort; ein Fehler darf die App nicht blockieren.
  }
}

function readArray(key: string): unknown[] {
  try {
    const parsed: unknown = JSON.parse(read(key) ?? '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Zeitpunkte bisheriger Anfragen über den nativen Dialog. */
export const loadReviewAttempts = (): number[] => readArray(KEYS.attempts).filter(isTime);

/** Anzahl der vor UniMathe 2.0 vollständig angesehenen Videos. */
export const countLegacyVideos = () => readArray(KEYS.watchedVideos).length;

/** Gespeicherter Stand oder, beim ersten Mal, die Übernahme aus den früheren Versionen. */
export function loadReviewState(now: number): ReviewState {
  const stored = decodeReviewState(read(KEYS.state), now);
  if (stored) return stored;
  const state = newReviewState(now);
  state.attempts = loadReviewAttempts();
  // 1.0 und 1.1 merkten sich nur, dass gefragt wurde, nicht wann.
  if (state.attempts.length === 0 && read(KEYS.asked) === 'true') state.attempts = [now];
  state.isExistingUser = [KEYS.firstSeen, KEYS.launchCount, KEYS.attempts].some((key) => read(key) !== null) || isOnboardingComplete();
  if (state.isExistingUser) {
    // Frühere Nutzung ist belegt, Lernzeit und Lernereignisse sind es nicht: Sie beginnen bei null.
    state.sessionCount = 1;
    state.quietUntil = now + REVIEW_CONFIG.updatePause * 1000;
  }
  saveReviewState(state);
  return state;
}

export function saveReviewState(state: ReviewState) {
  write(KEYS.state, JSON.stringify(state));
  if (state.attempts.length > 0) write(KEYS.attempts, JSON.stringify(state.attempts));
}
