/**
 * Zählt die aktive Nutzung und zeigt die Meme-Karte im passenden Moment: kurz nach der Rückkehr zu
 * einer Übersicht. Passt der Moment nicht, bleibt alles gespeichert und die nächste Rückkehr zählt.
 */
import { usePathname } from 'expo-router';
import { useEffect, useRef } from 'react';
import { AppState, Keyboard } from 'react-native';

import { MEME_REVIEW_CONFIG } from '@/config/memeReview';
import { isReturnToOverview } from '@/domain/memeReview';
import { addActiveSeconds, initActiveSeconds, loadMemeReviewState } from '@/storage/memeReview';

import { canShowMemeReview, showMemeReview } from './index';

const TICK_MS = 5000;
/** Der Pfad wechselt schon zu Beginn des Seitenübergangs; so lange dauert er höchstens. */
const TRANSITION_MS = 450;

/** Sekunden im Vordergrund; endet, sobald die nötige Zeit erreicht ist. */
function useActiveTime() {
  useEffect(() => {
    if (!MEME_REVIEW_CONFIG.enabled) return;
    initActiveSeconds();
    const done = () => {
      const state = loadMemeReviewState();
      return state.shown || state.activeSeconds >= MEME_REVIEW_CONFIG.minActiveSeconds;
    };
    if (done()) return;

    let since = AppState.currentState === 'active' ? Date.now() : null;
    const flush = () => {
      if (since === null) return;
      const now = Date.now();
      // Obergrenze: Schläft der JS-Thread oder springt die Uhr, zählt die Lücke nicht als Nutzung.
      const elapsed = Math.min(Math.max(now - since, 0), 2 * TICK_MS);
      since = now;
      addActiveSeconds(elapsed / 1000);
    };
    const stop = () => {
      clearInterval(timer);
      subscription.remove();
    };
    const timer = setInterval(() => {
      flush();
      if (done()) stop();
    }, TICK_MS);
    const subscription = AppState.addEventListener('change', (next) => {
      flush();
      since = next === 'active' ? Date.now() : null;
    });
    return () => {
      flush();
      stop();
    };
  }, []);
}

export function useMemeReviewTrigger() {
  useActiveTime();
  const path = usePathname();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    const previous = previousPath.current;
    previousPath.current = path;
    if (!isReturnToOverview(previous, path) || !canShowMemeReview()) return;

    // Verlässt der Nutzer die Übersicht oder die App oder öffnet sich ein anderes Fenster
    // (Dialog, Modal, Benachrichtigungen), wartet die Karte auf die nächste Rückkehr.
    let interrupted = false;
    const interrupt = () => {
      interrupted = true;
    };
    const subscriptions = [AppState.addEventListener('change', interrupt), AppState.addEventListener('blur', interrupt)];
    const timer = setTimeout(() => {
      if (!interrupted && AppState.currentState === 'active' && !Keyboard.isVisible()) showMemeReview();
    }, TRANSITION_MS + MEME_REVIEW_CONFIG.displayDelayMs);
    return () => {
      clearTimeout(timer);
      subscriptions.forEach((subscription) => subscription.remove());
    };
  }, [path]);
}
