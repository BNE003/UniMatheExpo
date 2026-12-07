/**
 * Aktionen der Einstellungen: Links (Support, Rechtliches), Bewertung (SettingsView.swift, SettingsModel.swift).
 */
import * as StoreReview from 'expo-store-review';
import * as WebBrowser from 'expo-web-browser';
import { Linking } from 'react-native';

import { links } from '@/config/links';

/** Webseite im In-App-Browser öffnen (Custom Tabs auf Android). */
export function openWebPage(url: string) {
  return WebBrowser.openBrowserAsync(url);
}

/**
 * „Bewerten“: In-App-Bewertungsdialog von Google Play, sonst der Store-Eintrag.
 * Google zeigt den Dialog nur für Installationen aus Play und nicht beliebig oft.
 */
export async function rateApp() {
  try {
    if ((await StoreReview.isAvailableAsync()) && (await StoreReview.hasAction())) {
      await StoreReview.requestReview();
      return;
    }
  } catch {
    // auf den Store-Link ausweichen
  }
  await Linking.openURL(StoreReview.storeUrl() ?? links.playStore);
}
