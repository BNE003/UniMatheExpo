/**
 * Merkt sich, welche Ausgabe von „Neu in UniMathe“ zuletzt gezeigt wurde (WhatsNewStore.swift).
 */
import Storage from 'expo-sqlite/kv-store';

import { EDITION, isPending } from '@/features/whatsNew/rules';
import { isOnboardingComplete } from '@/storage/onboarding';

const KEY = 'whatsNew.seenEdition';

/**
 * Beim App-Start zeigen? Nur wenn das Onboarding schon früher abgeschlossen wurde. Lässt sich der
 * Speicher nicht lesen, bleibt der Screen weg: Er ließe sich dann auch nicht als gesehen merken.
 */
export function isWhatsNewPending(): boolean {
  try {
    return isPending(Storage.getItemSync(KEY), isOnboardingComplete());
  } catch {
    return false;
  }
}

/** Nach dem Schließen und nach jedem Onboarding: Wer gerade erst anfängt, kennt die alte Version nicht. */
export function markWhatsNewSeen() {
  try {
    Storage.setItemSync(KEY, EDITION);
  } catch {
    // Speichern ist Komfort; ein Fehler darf die App nicht blockieren.
  }
}
