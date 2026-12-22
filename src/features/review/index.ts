/**
 * Fragt in Momenten nach einer Bewertung, in denen UniMathe gerade überzeugt hat (ReviewPrompter.swift).
 * Auf Android über den In-App-Bewertungsdialog von Google Play (expo-store-review); Google entscheidet
 * selbst, ob er erscheint.
 */
import * as StoreReview from 'expo-store-review';
import { AppState } from 'react-native';

import { shouldAskForReview, videoMoment, type ReviewMoment } from '@/domain/reviewPrompt';
import { nativeReviewAllowed } from '@/features/memeReview';
import { addWatchedVideo, loadReviewState, recordReviewAttempt } from '@/storage/review';

export { registerLaunch } from '@/storage/review';

/** Auf Android kommt während der Kampagne zuerst die Meme-Karte (config/memeReview.ts). */
const canAsk = (moment: ReviewMoment) => nativeReviewAllowed() && shouldAskForReview(moment, loadReviewState(), Date.now());

/** Fragt nach einer Bewertung, sofern der Moment und der Abstand zur letzten Anfrage passen. */
export function requestReview(moment: ReviewMoment, delaySeconds = 0.6) {
  if (!canAsk(moment)) return;
  setTimeout(async () => {
    // Erneut prüfen: In der Wartezeit kann ein anderer Moment schon gefragt haben.
    if (!canAsk(moment) || AppState.currentState !== 'active') return;
    try {
      if (!(await StoreReview.isAvailableAsync())) return;
      recordReviewAttempt();
      await StoreReview.requestReview();
    } catch {
      // ohne Play-Dienste (z. B. Emulator) einfach nichts tun
    }
  }, delaySeconds * 1000);
}

/** Ein Erklärvideo wurde (fast) vollständig angesehen. Zählt jedes Video nur einmal. */
export function videoWatched(id: string) {
  const count = addWatchedVideo(id);
  const moment = count === null ? null : videoMoment(count);
  // Nach dem Zurückdrehen ins Hochformat, sonst geht der Dialog in der Rotation unter.
  if (moment) requestReview(moment, 0.9);
}
