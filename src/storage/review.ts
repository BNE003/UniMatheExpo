/**
 * Speicher für die Bewertungsabfrage (ReviewPrompter.swift: review.firstSeen, review.attempts,
 * review.watchedVideos). Ältere Versionen fragten einmalig ab dem 2. Start
 * (review.launchCount / review.asked); das wird beim ersten Start übernommen.
 */
import Storage from 'expo-sqlite/kv-store';

import { WARM_UP, recentAttempts, type ReviewState } from '@/domain/reviewPrompt';

const KEYS = {
  firstSeen: 'review.firstSeen',
  attempts: 'review.attempts',
  watchedVideos: 'review.watchedVideos',
  legacyLaunchCount: 'review.launchCount',
  legacyAsked: 'review.asked',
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

function readJsonArray<T>(key: string, isItem: (v: unknown) => v is T): T[] {
  try {
    const parsed: unknown = JSON.parse(read(key) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter(isItem) : [];
  } catch {
    return [];
  }
}

const isNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const isString = (v: unknown): v is string => typeof v === 'string';

/** Beim App-Start: ersten Start merken (registerLaunch); Nutzer älterer Versionen gelten als eingewöhnt. */
export function registerLaunch(now = Date.now()) {
  if (read(KEYS.firstSeen) !== null) return;
  const legacyUser = read(KEYS.legacyLaunchCount) !== null;
  write(KEYS.firstSeen, String(legacyUser ? now - WARM_UP : now));
  // Wer schon einmal gefragt wurde, bekommt die nächste Anfrage frühestens nach dem ersten Abstand.
  if (read(KEYS.legacyAsked) === 'true' && loadAttempts().length === 0) write(KEYS.attempts, JSON.stringify([now]));
}

const loadAttempts = () => readJsonArray(KEYS.attempts, isNumber);
const loadWatchedVideos = () => readJsonArray(KEYS.watchedVideos, isString);

export function loadReviewState(): ReviewState {
  const firstSeen = Number(read(KEYS.firstSeen));
  return {
    firstSeen: read(KEYS.firstSeen) !== null && Number.isFinite(firstSeen) ? firstSeen : null,
    attempts: loadAttempts(),
    watchedVideos: loadWatchedVideos().length,
  };
}

export function recordReviewAttempt(now = Date.now()) {
  write(KEYS.attempts, JSON.stringify([...recentAttempts(loadAttempts(), now), now]));
}

/** Merkt sich ein gesehenes Video; gibt die neue Anzahl zurück oder null, wenn es schon bekannt war. */
export function addWatchedVideo(id: string): number | null {
  const watched = loadWatchedVideos();
  if (watched.includes(id)) return null;
  watched.push(id);
  write(KEYS.watchedVideos, JSON.stringify(watched));
  return watched.length;
}
