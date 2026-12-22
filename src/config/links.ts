/** Externe Adressen (Support und Rechtliches auf der eigenen Domain unimathe.app). */
const site = 'https://unimathe.app';

export const links = {
  support: `${site}/support`,
  imprint: `${site}/impressum`,
  privacy: `${site}/datenschutz`,
  terms: `${site}/agb`,
  feedback: 'https://insigh.to/b/uni-math',
  /** Google-Play-Eintrag (Paketname aus app.json), Ziel für „Bewerten“, falls der In-App-Dialog nicht verfügbar ist. */
  playStore: 'https://play.google.com/store/apps/details?id=app.unimathe.android',
  /** Derselbe Eintrag direkt in der Play-Store-App */
  playStoreApp: 'market://details?id=app.unimathe.android',
} as const;

/** Name der App, wie im App Store und in den Einstellungen angezeigt. */
export const appName = 'UniMathe';

/** Rechteinhaber für den Copyright-Hinweis; das vollständige Impressum steht auf unimathe.app/impressum. */
export const copyrightOwner = 'Benedikt Held';
