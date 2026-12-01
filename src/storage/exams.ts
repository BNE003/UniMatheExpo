/**
 * Auswahl der Klausurenliste (iOS: @AppStorage examsSelectedFilter / examsInitialSelectionApplied).
 */
import Storage from 'expo-sqlite/kv-store';

const KEYS = {
  filter: 'exams.selectedFilter',
  initialSelectionApplied: 'exams.initialSelectionApplied',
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
    // Speichern ist Komfort; ein Fehler darf die Liste nicht blockieren.
  }
}

export const loadExamFilter = () => read(KEYS.filter);
export const saveExamFilter = (filter: string) => write(KEYS.filter, filter);

export const isInitialExamSelectionApplied = () => read(KEYS.initialSelectionApplied) === '1';
export const markInitialExamSelectionApplied = () => write(KEYS.initialSelectionApplied, '1');
