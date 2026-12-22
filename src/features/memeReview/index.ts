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

let visible = false;
const listeners = new Set<() => void>();

function setVisible(next: boolean) {
  visible = next;
  listeners.forEach((listener) => listener());
}
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const useMemeReviewVisible = () => useSyncExternalStore(subscribe, () => visible, () => false);

/** Eine Lernaktivität wurde abgeschlossen (Video, Lektion, Übung, Klausur, Karteikarten, Berechnung). */
export function recordLearningActivity() {
  if (MEME_REVIEW_CONFIG.enabled && !loadMemeReviewState().shown) addCompletedActivity();
}

export function canShowMemeReview(): boolean {
  if (visible) return false;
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
  if (canShowMemeReview()) setVisible(true);
}

/** Ob die normale Bewertungslogik gerade den nativen Dialog zeigen darf. */
export const nativeReviewAllowed = () =>
  !visible && allowsNativeReview(MEME_REVIEW_CONFIG, loadMemeReviewState(), isAndroid, Date.now());

// ---------------------------------------------------------------------------
// Ereignisse der Karte

/** Die Karte steht wirklich auf dem Bildschirm: erst jetzt gilt sie als gezeigt. */
export function memeReviewDidShow() {
  recordMemeReviewShown();
  trackMemeReview('meme_review_shown');
}

export function memeReviewDismissed(method: DismissMethod) {
  recordMemeReviewDismissed();
  trackMemeReview('meme_review_dismissed', { method });
}

export async function memeReviewClicked() {
  recordMemeReviewClicked();
  trackMemeReview('meme_review_clicked');
  if (await openPlayStore()) recordMemeReviewStoreOpened();
  else trackMemeReview('meme_review_store_open_failed');
}

/** Nach der Schließanimation. */
export const memeReviewDidHide = () => setVisible(false);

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
