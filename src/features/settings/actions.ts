/**
 * Aktionen der Einstellungen: Links (Support, Rechtliches), Bewertung (SettingsView.swift, SettingsModel.swift).
 */
import * as WebBrowser from 'expo-web-browser';

import { openPlayStore } from '@/features/review/playStore';

/** Webseite im In-App-Browser öffnen (Custom Tabs auf Android). */
export function openWebPage(url: string) {
  return WebBrowser.openBrowserAsync(url);
}

/**
 * „Bewerten“: öffnet immer den Store-Eintrag, unabhängig von den automatischen Anfragen (AppStoreReviewPage).
 * Google rät davon ab, den In-App-Dialog an einen Knopf zu hängen: Er erscheint nicht beliebig oft, der Tipp
 * bliebe dann ohne Wirkung.
 */
export const rateApp = () => void openPlayStore();
