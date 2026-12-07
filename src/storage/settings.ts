/**
 * Dauerhafte Einstellungen (iOS: UserDefaults in SettingsModel.swift).
 * Synchroner Key-Value-Speicher auf SQLite-Basis, damit Sprache und Darstellung schon beim
 * ersten Rendern feststehen.
 */
import Storage from 'expo-sqlite/kv-store';

import type { Lang } from '@/content/types';

export type AppearancePreference = 'system' | 'light' | 'dark';

const KEYS = {
  language: 'settings.language',
  appearance: 'settings.appearance',
  haptics: 'settings.haptics',
} as const;

function read(key: string): string | null {
  try {
    return Storage.getItemSync(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    Storage.setItemSync(key, value);
  } catch {
    // Speichern ist Komfort; ein Fehler darf die App nicht blockieren.
  }
}

export function loadLanguage(): Lang | null {
  const value = read(KEYS.language);
  return value === 'de' || value === 'en' ? value : null;
}
export const saveLanguage = (lang: Lang) => write(KEYS.language, lang);

export function loadAppearance(): AppearancePreference {
  const value = read(KEYS.appearance);
  return value === 'light' || value === 'dark' ? value : 'system';
}
export const saveAppearance = (value: AppearancePreference) => write(KEYS.appearance, value);

/** Haptisches Feedback ist standardmäßig an. */
export const loadHapticsEnabled = () => read(KEYS.haptics) !== 'false';
export const saveHapticsEnabled = (enabled: boolean) => write(KEYS.haptics, enabled ? 'true' : 'false');
