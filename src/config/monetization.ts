/**
 * Zentrale Konfiguration der Android-Monetarisierung. Regeln: domain/access.ts.
 *
 * Alle Zeitpunkte gelten für Europe/Berlin und stehen als ISO-Zeitstempel mit UTC-Offset hier
 * (Winterzeit +01:00, Sommerzeit +02:00 – beim Verschieben den Offset mit anpassen).
 */

/** Solange false, ist auf Android alles für alle kostenlos – unabhängig vom Datum. */
export const ANDROID_MONETIZATION_ENABLED: boolean = false;

/** 03.01.2027, 00:00 Uhr: Wer die App vorher installiert hat, ist Bestandsnutzer. */
export const ANDROID_PREMIUM_CUTOFF_DATE = '2027-01-03T00:00:00+01:00';

/** 01.03.2027, 00:00 Uhr: Ab hier brauchen auch Bestandsnutzer einen Kauf (letzter freier Tag: 28.02.2027). */
export const ANDROID_LEGACY_PREMIUM_END = '2027-03-01T00:00:00+01:00';

export interface MonetizationConfig {
  enabled: boolean;
  /** Zeitpunkte in Millisekunden seit 1970 */
  cutoff: number;
  legacyEnd: number;
}

export const ANDROID_MONETIZATION: MonetizationConfig = {
  enabled: ANDROID_MONETIZATION_ENABLED,
  cutoff: Date.parse(ANDROID_PREMIUM_CUTOFF_DATE),
  legacyEnd: Date.parse(ANDROID_LEGACY_PREMIUM_END),
};
