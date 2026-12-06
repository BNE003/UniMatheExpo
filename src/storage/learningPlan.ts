/**
 * Gespeicherter Lernplan (LearningPlanManager, UserDefaults-Schlüssel learningPlan.v1).
 * Beim ersten Lesen wird der Plan an die aktuellen Inhalte angepasst (rebuildPlanIfNeeded).
 */
import Storage from 'expo-sqlite/kv-store';
import { useSyncExternalStore } from 'react';

import { manifest } from '@/content/load';
import {
  decodePlan,
  generatePlan,
  onboardingSelection,
  rebuildPlan,
  setTopicCompleted as setTopicCompletedIn,
  type LearningPlan,
  type PlanTemplateId,
} from '@/domain/learningPlan';

const KEY = 'learningPlan.v1';

let loaded = false;
let plan: LearningPlan | null = null;
const listeners = new Set<() => void>();

function save(next: LearningPlan | null) {
  try {
    if (next) Storage.setItemSync(KEY, JSON.stringify(next));
    else Storage.removeItemSync(KEY);
  } catch {
    // Speichern ist Komfort; ein Fehler darf die App nicht blockieren.
  }
}

/** Aktueller Plan; null, solange keiner erstellt wurde. */
export function getPlan(): LearningPlan | null {
  if (loaded) return plan;
  loaded = true;
  let stored: LearningPlan | null = null;
  try {
    const raw = Storage.getItemSync(KEY);
    stored = raw ? decodePlan(JSON.parse(raw)) : null;
  } catch {
    stored = null;
  }
  if (stored) {
    const rebuilt = rebuildPlan(stored, manifest.courses);
    if (rebuilt !== stored) save(rebuilt);
    plan = rebuilt;
  }
  return plan;
}

function setPlan(next: LearningPlan | null) {
  getPlan();
  if (next === plan) return;
  plan = next;
  save(next);
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useLearningPlan(): LearningPlan | null {
  return useSyncExternalStore(subscribe, getPlan, getPlan);
}

/** Plan aus der Themenauswahl erstellen oder ändern; Erledigtes bleibt erhalten. */
export function savePlan(selection: ReadonlySet<string>, templateId: PlanTemplateId | null) {
  const previous = getPlan();
  setPlan(generatePlan(previous, manifest.courses, selection, templateId));
}

export function deletePlan() {
  setPlan(null);
}

export function setTopicCompleted(topicId: string, completed: boolean) {
  const current = getPlan();
  if (current) setPlan(setTopicCompletedIn(current, topicId, completed));
}

/** Plan zum Fach aus dem Onboarding; ein Plan mit Erledigtem bleibt unangetastet. */
export function createPlanFromOnboarding(subjectKey: string) {
  const current = getPlan();
  if (current?.items.some((i) => i.isCompleted)) return;
  const found = onboardingSelection(subjectKey, manifest.courses);
  if (found) setPlan(generatePlan(current, manifest.courses, found.selection, found.templateId));
}
