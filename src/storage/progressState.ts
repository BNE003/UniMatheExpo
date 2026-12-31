/**
 * Gemeinsamer Stand für `lessonProgress.ts` und `learningPlan.ts`: Übernahme aus UniMathe 1.x und der Lernstand
 * von 2.0 (`progress.v2`). Bildschirme benutzen `@/storage/lessonProgress`, nicht diese Datei.
 */
import Storage from 'expo-sqlite/kv-store';

import type { Lang } from '@/content/types';
import { decodeProgress, type ProgressByTopic, type TopicProgress } from '@/domain/lessonProgress';
import { MIGRATION_KEYS, runProgressMigration } from '@/domain/progressMigration';
import { deviceLanguage } from '@/i18n';
import { loadLanguage } from '@/storage/settings';

export const appLanguage = (): Lang => loadLanguage() ?? deviceLanguage();

let migrationTried = false;
/** Einmal je Start; nach einem Fehler versucht es der nächste Start erneut. */
export function ensureMigrated() {
  if (migrationTried) return;
  migrationTried = true;
  try {
    runProgressMigration(Storage, appLanguage());
  } catch (error) {
    console.warn('Übernahme des Lernstands verschoben', error);
  }
}

export function readKey(key: string): string | null {
  try {
    return Storage.getItemSync(key);
  } catch {
    return null;
  }
}

export function readJson(key: string): unknown {
  try {
    return JSON.parse(readKey(key) ?? 'null');
  } catch {
    return null;
  }
}

export function writeKey(key: string, value: string | null) {
  try {
    if (value === null) Storage.removeItemSync(key);
    else Storage.setItemSync(key, value);
  } catch {
    // Speichern ist Komfort; ein Fehler darf die App nicht blockieren.
  }
}

let topics: ProgressByTopic | null = null;
const listeners = new Set<() => void>();

export function getLessonProgress(): ProgressByTopic {
  if (!topics) {
    ensureMigrated();
    topics = decodeProgress(readKey(MIGRATION_KEYS.progress));
  }
  return topics;
}

export function setTopicProgress(topicId: string, progress: TopicProgress) {
  topics = { ...getLessonProgress(), [topicId]: progress };
  writeKey(MIGRATION_KEYS.progress, JSON.stringify(topics));
  listeners.forEach((l) => l());
}

export function subscribeLessonProgress(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
