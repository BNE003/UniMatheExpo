/**
 * Messpunkte der Meme-Karte. In UniMathe ist kein Analytics-System eingebaut, darum wird nichts
 * gesendet; im Development-Modus erscheinen die Ereignisse in der Konsole. Ein späteres System
 * (mit Einwilligung des Nutzers) wird nur hier angeschlossen.
 */
export type DismissMethod = 'close_button' | 'backdrop' | 'android_back';

interface MemeReviewEvents {
  meme_review_eligible: undefined;
  meme_review_shown: undefined;
  meme_review_clicked: undefined;
  meme_review_dismissed: { method: DismissMethod };
  meme_review_store_open_failed: undefined;
}

export function trackMemeReview<E extends keyof MemeReviewEvents>(event: E, ...params: MemeReviewEvents[E] extends undefined ? [] : [MemeReviewEvents[E]]) {
  if (__DEV__) console.log('[meme-review]', event, ...params);
}
