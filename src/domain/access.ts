/**
 * Zugangsregeln für Android: Kauf, kostenlose Launchphase, Bestandsnutzer, Freemium.
 * Reine Funktionen ohne Speicher. Das Ergebnis wird nie gespeichert, sondern immer neu berechnet –
 * so kann weder ein Fehler noch ein befristeter Zugang dauerhaft hängen bleiben.
 */
import type { MonetizationConfig } from '@/config/monetization';

export type AccessReason =
  /** Gültiger Lifetime-Kauf */
  | 'purchased'
  /** Monetarisierung aus oder Stichtag noch nicht erreicht: frei für alle */
  | 'free_launch'
  /** Bestandsnutzer im kostenlosen Zeitraum */
  | 'legacy_free'
  /** Reguläres Freemium-Modell */
  | 'free_user'
  /** Installationsdatum oder Kaufstatus wird noch gelesen */
  | 'loading'
  /** Installationsdatum oder Kaufstatus nicht lesbar; Zugang bleibt vorübergehend offen */
  | 'error';

/** Installationsdatum in Millisekunden, sobald es gelesen wurde. */
export type InstallDate = number | 'loading' | 'error';

/** `error` nur, wenn auch kein zuletzt bekannter Kaufstatus vorliegt (siehe features/access/purchases.ts). */
export type PurchaseStatus = 'lifetime' | 'none' | 'loading' | 'error';

export interface Access {
  reason: AccessReason;
  hasPremium: boolean;
  /** null, solange das Installationsdatum nicht bekannt ist */
  installedAt: number | null;
  isLegacyUser: boolean | null;
}

/** Nur in diesem Zeitraum hängt der Zugang vom Installationsdatum ab. */
export const needsInstallDate = (config: MonetizationConfig, now: number) =>
  config.enabled && now >= config.cutoff && now < config.legacyEnd;

function accessReason(config: MonetizationConfig, install: InstallDate, purchase: PurchaseStatus, now: number): AccessReason {
  if (purchase === 'lifetime') return 'purchased';
  if (!config.enabled || now < config.cutoff) return 'free_launch';
  if (needsInstallDate(config, now)) {
    if (typeof install !== 'number') return install;
    if (install < config.cutoff) return 'legacy_free';
  }
  // Ohne freien Zeitraum entscheidet der Kauf; solange er unbekannt ist, wird nichts gesperrt.
  return purchase === 'none' ? 'free_user' : purchase;
}

export function resolveAccess(config: MonetizationConfig, install: InstallDate, purchase: PurchaseStatus, now: number): Access {
  const reason = accessReason(config, install, purchase, now);
  const installedAt = typeof install === 'number' ? install : null;
  return {
    reason,
    // Gesperrt wird nur bei eindeutigem Ergebnis: keine aufblitzende Paywall beim Laden oder bei Fehlern.
    hasPremium: reason !== 'free_user',
    installedAt,
    isLegacyUser: installedAt === null ? null : installedAt < config.cutoff,
  };
}
