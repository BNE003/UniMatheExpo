/**
 * Anschlussstelle für Käufe. Für RevenueCat oder Google Play Billing eine weitere `PurchaseSource`
 * schreiben und in index.ts statt `noPurchases` einsetzen; Regeln und Bildschirme bleiben gleich.
 *
 * Die Quelle merkt sich ihren zuletzt bestätigten Status selbst (Offline-Nutzung) und meldet `error`
 * nur, wenn sie gar keinen kennt. Kostenlose Zugänge kommen hier nie an.
 */
import type { PurchaseStatus } from '@/domain/access';

export interface PurchaseSource {
  getStatus: () => PurchaseStatus;
  /** Meldet Änderungen des Kaufstatus; gibt die Abmeldung zurück. */
  subscribe: (listener: () => void) => () => void;
}

/** Aktuell gibt es auf Android keine Käufe. */
export const noPurchases: PurchaseSource = {
  getStatus: () => 'none',
  subscribe: () => () => {},
};
