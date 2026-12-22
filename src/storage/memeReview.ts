/**
 * Speicher der Meme-Bewertungskarte. Eigene Schlüssel, damit weder „Onboarding zurücksetzen“ noch
 * Änderungen am Lernfortschritt den Status berühren.
 */
import Storage from 'expo-sqlite/kv-store';

import { knownActiveSeconds, type MemeReviewState } from '@/domain/memeReview';

import { loadReviewState } from './review';

const KEYS = {
  activeSeconds: 'memeReviewActiveSeconds',
  activities: 'memeReviewCompletedActivities',
  eligible: 'memeReviewEligible',
  shown: 'memeReviewShown',
  shownAt: 'memeReviewShownAt',
  clicked: 'memeReviewClicked',
  clickedAt: 'memeReviewClickedAt',
  storeOpened: 'memeReviewStoreOpened',
  dismissed: 'memeReviewDismissed',
  closedAt: 'memeReviewClosedAt',
} as const;

/** Gilt auch dann für die laufende Sitzung, wenn das Speichern scheitert. */
let shownThisSession = false;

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
    // Die Karte ist Zugabe; ein Fehler darf die App nicht blockieren.
  }
}

function readNumber(key: string): number | null {
  const raw = read(key);
  const value = Number(raw);
  return raw !== null && Number.isFinite(value) ? value : null;
}

const readFlag = (key: string) => read(key) === 'true';

export function loadMemeReviewState(): MemeReviewState {
  return {
    activeSeconds: readNumber(KEYS.activeSeconds) ?? 0,
    completedActivities: readNumber(KEYS.activities) ?? 0,
    shown: shownThisSession || readFlag(KEYS.shown),
    shownAt: readNumber(KEYS.shownAt),
    clicked: readFlag(KEYS.clicked),
    storeOpened: readFlag(KEYS.storeOpened),
    closedAt: readNumber(KEYS.closedAt),
  };
}

/** Beim ersten Start mit dieser Funktion: nachweisbare frühere Nutzung von Bestandsnutzern übernehmen. */
export function initActiveSeconds() {
  if (read(KEYS.activeSeconds) === null) write(KEYS.activeSeconds, String(knownActiveSeconds(loadReviewState().watchedVideos)));
}

export function addActiveSeconds(seconds: number) {
  write(KEYS.activeSeconds, String((readNumber(KEYS.activeSeconds) ?? 0) + seconds));
}

export function addCompletedActivity() {
  write(KEYS.activities, String((readNumber(KEYS.activities) ?? 0) + 1));
}

/** true nur beim ersten Mal. */
export function markMemeReviewEligible(): boolean {
  if (readFlag(KEYS.eligible)) return false;
  write(KEYS.eligible, 'true');
  return true;
}

export function recordMemeReviewShown(now = Date.now()) {
  shownThisSession = true;
  write(KEYS.shown, 'true');
  write(KEYS.shownAt, String(now));
}

export function recordMemeReviewClicked(now = Date.now()) {
  write(KEYS.clicked, 'true');
  write(KEYS.clickedAt, String(now));
  write(KEYS.closedAt, String(now));
}

export const recordMemeReviewStoreOpened = () => write(KEYS.storeOpened, 'true');

export function recordMemeReviewDismissed(now = Date.now()) {
  write(KEYS.dismissed, 'true');
  write(KEYS.closedAt, String(now));
}

/** Nur für die Entwicklung: Karte wieder als nie gezeigt behandeln. Die Nutzungszeit bleibt. */
export function clearMemeReviewStatus() {
  shownThisSession = false;
  for (const key of Object.values(KEYS)) {
    if (key === KEYS.activeSeconds) continue;
    try {
      Storage.removeItemSync(key);
    } catch {
      // siehe write
    }
  }
}
