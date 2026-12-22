/**
 * Steuerung der einmaligen Meme-Bewertungskarte: Voraussetzungen, Sichtbarkeit und Aktionen.
 * Die Sichtbarkeit liegt außerhalb von React, damit es nie zwei Karten gibt.
 */
import { useSyncExternalStore } from 'react';
import { Linking, Platform } from 'react-native';

import { links } from '@/config/links';
import { MEME_REVIEW_CONFIG } from '@/config/memeReview';
import { allowsNativeReview, isMemeReviewEligible } from '@/domain/memeReview';
import {
  addCompletedActivity,
  clearMemeReviewStatus,
  loadMemeReviewState,
  markMemeReviewEligible,
  recordMemeReviewClicked,
  recordMemeReviewDismissed,
  recordMemeReviewShown,
  recordMemeReviewStoreOpened,
} from '@/storage/memeReview';
import { isOnboardingComplete } from '@/storage/onboarding';
import { loadReviewState } from '@/storage/review';

import { trackMemeReview, type DismissMethod } from './analytics';

const isAndroid = Platform.OS === 'android';

/** `preview` ist die Ansicht aus den Einstellungen (Development): Sie speichert und misst nichts. */
type Card = 'hidden' | 'campaign' | 'preview';
let card: Card = 'hidden';
const listeners = new Set<() => void>();

function setCard(next: Card) {
  card = next;
  listeners.forEach((listener) => listener());
}
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const useMemeReviewVisible = () => useSyncExternalStore(subscribe, () => card !== 'hidden', () => false);

/** Eine Lernaktivität wurde abgeschlossen (Video, Lektion, Übung, Klausur, Karteikarten, Berechnung). */
export function recordLearningActivity() {
  if (MEME_REVIEW_CONFIG.enabled && !loadMemeReviewState().shown) addCompletedActivity();
}

export function canShowMemeReview(): boolean {
  if (card !== 'hidden') return false;
  const eligible = isMemeReviewEligible(MEME_REVIEW_CONFIG, loadMemeReviewState(), {
    isAndroid,
    onboardingComplete: isOnboardingComplete(),
    nativeAttempts: loadReviewState().attempts,
    now: Date.now(),
  });
  if (eligible && markMemeReviewEligible()) trackMemeReview('meme_review_eligible');
  return eligible;
}

export function showMemeReview() {
  if (canShowMemeReview()) setCard('campaign');
}

/** Ob die normale Bewertungslogik gerade den nativen Dialog zeigen darf. */
export const nativeReviewAllowed = () =>
  card === 'hidden' && allowsNativeReview(MEME_REVIEW_CONFIG, loadMemeReviewState(), isAndroid, Date.now());

// ---------------------------------------------------------------------------
// Ereignisse der Karte

/** Die Karte steht wirklich auf dem Bildschirm: erst jetzt gilt sie als gezeigt. */
export function memeReviewDidShow() {
  if (card !== 'campaign') return;
  recordMemeReviewShown();
  trackMemeReview('meme_review_shown');
}

export function memeReviewDismissed(method: DismissMethod) {
  if (card !== 'campaign') return;
  recordMemeReviewDismissed();
  trackMemeReview('meme_review_dismissed', { method });
}

export async function memeReviewClicked() {
  const counts = card === 'campaign';
  if (counts) {
    recordMemeReviewClicked();
    trackMemeReview('meme_review_clicked');
  }
  const opened = await openPlayStore();
  if (!counts) return;
  if (opened) recordMemeReviewStoreOpened();
  else trackMemeReview('meme_review_store_open_failed');
}

/** Nach der Schließanimation. */
export const memeReviewDidHide = () => setCard('hidden');

/** Play-Store-App, sonst die Webadresse. */
async function openPlayStore(): Promise<boolean> {
  for (const url of [links.playStoreApp, links.playStore]) {
    try {
      await Linking.openURL(url);
      return true;
    } catch {
      // nächste Adresse versuchen
    }
  }
  return false;
}

// ---------------------------------------------------------------------------
// Nur im Development-Modus

export function previewMemeReview() {
  if (__DEV__ && card === 'hidden') setCard('preview');
}

export function resetMemeReview() {
  if (__DEV__) clearMemeReviewStatus();
}
