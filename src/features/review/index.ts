/**
 * Automatische Bewertungsanfrage (Review/ReviewManager.swift, Review/ReviewTracking.swift): verbindet den
 * Manager aus domain/reviewManager.ts mit Speicher, App-Zustand und dem In-App-Dialog von Google Play.
 * Google entscheidet selbst, ob der Dialog erscheint, und meldet es nicht zurück.
 *
 * Auf Android kommt zuerst die Meme-Karte (features/memeReview); solange sie aussteht und einige Tage danach
 * bleibt eine vorgemerkte Anfrage einfach liegen.
 */
import * as StoreReview from 'expo-store-review';
import { useEffect, useRef, useState } from 'react';
import { AppState, Keyboard } from 'react-native';

import { REVIEW_CONFIG } from '@/config/review';
import { LessonReviewTracker, type TrackedLesson } from '@/domain/lessonReviewTracker';
import { ReviewManager, type ReviewActivity, type ReviewPresenter } from '@/domain/reviewManager';
import { nativeReviewAllowed } from '@/features/memeReview';
import { loadReviewState, saveReviewState } from '@/storage/review';

export const reviewManager = new ReviewManager({
  config: REVIEW_CONFIG,
  load: loadReviewState,
  save: saveReviewState,
  // Es ist kein Analysedienst eingebaut; im Development-Modus erscheinen die Ereignisse in der Konsole.
  track: (event, parameters) => {
    if (__DEV__) console.log('[review]', event, parameters);
  },
});

const presenter: ReviewPresenter = {
  deferral() {
    if (AppState.currentState !== 'active') return 'inBackground';
    if (Keyboard.isVisible()) return 'keyboardVisible';
    return nativeReviewAllowed() ? null : 'memeReview';
  },
  requestReview() {
    // Ohne Play-Dienste (z. B. Emulator) einfach nichts tun.
    StoreReview.requestReview().catch(() => undefined);
  },
};

/** Zählt Sitzungen und aktive Zeit; einmal beim App-Start aufrufen. */
export function startReviewManager() {
  const update = (state: string | null | undefined) => (state === 'active' ? reviewManager.appBecameActive() : reviewManager.appResigned());
  update(AppState.currentState);
  const subscription = AppState.addEventListener('change', update);
  return () => subscription.remove();
}

/** Gehört zur Hauptansicht. Onboarding und „Neu in UniMathe 2.0“ zeigen sie nicht, dort wird also nie gefragt. */
export function useReviewPresenter() {
  useEffect(() => {
    reviewManager.presenter = presenter;
    return () => {
      reviewManager.presenter = null;
    };
  }, []);
}

/**
 * Meldet Beginn und Ende eines Lernabschnitts. `onEnd` läuft vor der Prüfung und hält fest, was in dem
 * Abschnitt geschafft wurde; mit `false` als Ergebnis hat der Nutzer nicht von sich aus aufgehört.
 */
export function useReviewActivity(activity: ReviewActivity, { active = true, onEnd }: { active?: boolean; onEnd?: () => boolean | void } = {}) {
  const callback = useRef(onEnd);
  useEffect(() => {
    callback.current = onEnd;
  });
  useEffect(() => {
    if (!active) return;
    const token = {};
    reviewManager.begin(activity, token);
    return () => {
      const isBreak = callback.current?.() !== false;
      reviewManager.end(token, isBreak);
    };
  }, [activity, active]);
}

/** Lernabschnitt einer Lektion; liefert den Tracker für die Bausteine des sichtbaren Schritts. */
export function useLessonReview(lesson: () => TrackedLesson, step: number): LessonReviewTracker {
  // Eine Seite zeigt immer dieselbe Lektion.
  const [tracker] = useState(() => new LessonReviewTracker(reviewManager, lesson()));
  useReviewActivity('lesson', { onEnd: () => tracker.leaveStep() });
  useEffect(() => tracker.show(step), [tracker, step]);
  return tracker;
}
