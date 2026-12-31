import { Linking } from 'react-native';

import { links } from '@/config/links';

/** Eintrag der App in der Play-Store-App, sonst im Browser. false, wenn sich nichts öffnen ließ. */
export async function openPlayStore(): Promise<boolean> {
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
