/**
 * Gespeicherter Lernplan (LearningPlanManager, `learningPlan.v2`) und die Modulauswahl aus dem Onboarding
 * (ModuleSelectionStore). Beim ersten Lesen wird ein Plan aus 1.x übernommen und an die aktuellen Inhalte angepasst.
 */
import { useSyncExternalStore } from 'react';

import { manifest } from '@/content/load';
import type { CurriculumTopic, Lang } from '@/content/types';
import { lessonStepIds } from '@/domain/catalog';
import { missingTopics } from '@/domain/curriculum';
import {
  decodePlan,
  generatePlan,
  nextTopicId,
  onboardingSelection,
  rebuildPlan,
  setTopicCompleted as setTopicCompletedIn,
  type LearningPlan,
  type PlanContext,
  type PlanTemplateId,
} from '@/domain/learningPlan';
import { lessonStatusOf, type ProgressByTopic } from '@/domain/lessonProgress';
import { decodeModuleSelection, moduleTiles, type ModuleSelection, type RefresherNeed } from '@/domain/moduleSelection';
import { MIGRATION_KEYS } from '@/domain/progressMigration';

import { appLanguage, ensureMigrated, getLessonProgress, readJson, writeKey } from './progressState';

const KEY = MIGRATION_KEYS.plan;

let loaded = false;
let plan: LearningPlan | null = null;
const listeners = new Set<() => void>();

const save = (next: LearningPlan | null) => writeKey(KEY, next && JSON.stringify(next));

const context = (): PlanContext => {
  const lang = appLanguage();
  return {
    courses: manifest.courses,
    isLessonDone: (id) => lessonStatusOf(getLessonProgress()[id], lessonStepIds(id, lang))?.isCompleted === true,
  };
};

/** Aktueller Plan; null, solange keiner erstellt wurde. */
export function getPlan(): LearningPlan | null {
  if (loaded) return plan;
  loaded = true;
  ensureMigrated();
  const stored = decodePlan(readJson(KEY));
  if (stored) {
    plan = rebuildPlan(stored, context());
    if (plan !== stored) save(plan);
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
  return () => {
    listeners.delete(listener);
  };
}

export function useLearningPlan(): LearningPlan | null {
  return useSyncExternalStore(subscribe, getPlan, getPlan);
}

/** Plan aus der Themenauswahl erstellen oder ändern; Erledigtes bleibt erhalten. */
export function savePlan(selection: ReadonlySet<string>, templateId: PlanTemplateId | null) {
  const previous = getPlan();
  // Ein Modulplan bleibt beim Bearbeiten einer, außer es entsteht genau eine Vorlage.
  const module = templateId === null ? (previous?.module ?? null) : null;
  setPlan(generatePlan(previous, { selection, templateId, module }, context()));
}

export function deletePlan() {
  setPlan(null);
}

/** Hakt nur im Lernplan ab. Von Hand abhaken: `setLessonCompleted` in `@/storage/lessonProgress`. */
export function setTopicCompleted(topicId: string, completed: boolean) {
  const current = getPlan();
  if (current) setPlan(setTopicCompletedIn(current, topicId, completed));
}

/** Bearbeiteter Anteil der Lektion des nächsten Themas (0, wenn noch nicht begonnen). */
export function nextTopicPartial(current: LearningPlan | null, lang: Lang, progress: ProgressByTopic): number {
  const id = nextTopicId(current);
  const status = id === null ? undefined : lessonStatusOf(progress[id], lessonStepIds(id, lang));
  return status?.isInProgress ? status.fraction : 0;
}

/** Themen des Moduls, zu denen es noch keine Lektion gibt („Folgt noch“). */
export const planMissingTopics = (current: LearningPlan | null): CurriculumTopic[] => missingTopics(current?.module?.topicIds ?? []);

/**
 * Plan zum Fach aus dem Onboarding: Mathe 1/2 über die Vorlage, andere Fächer mit allen Themen ihres Bereichs.
 * Mit gewähltem Modul entsteht der Plan aus dessen Themen; nur dafür zählt `need`.
 * Abgeschlossene Lektionen bleiben in jedem Fall abgehakt.
 */
export function createPlanFromOnboarding(subjectKey: string, need: RefresherNeed = { fitness: 0.5, daysUntilExam: null }) {
  const current = getPlan();
  const selected = getModuleSelection();
  if (selected) {
    const tiles = moduleTiles(selected.topicIds, need);
    const module = {
      title: selected.moduleName,
      university: selected.universityShortName,
      lecturer: selected.lecturer?.name ?? null,
      topicIds: selected.topicIds,
      refresherTileIds: tiles.refresher,
      assignedTileIds: tiles.own,
    };
    setPlan(generatePlan(current, { selection: new Set(tiles.all), module }, context()));
    return;
  }
  const found = onboardingSelection(subjectKey, manifest.courses);
  if (found) setPlan(generatePlan(current, found, context()));
}

// ---------------------------------------------------------------------------
// Modulauswahl

/** Hochschulauswahl im Onboarding. Wie auf iOS vorbereitet, aber noch ausgeschaltet: Die Hochschuldaten fehlen. */
export const MODULE_SELECTION_ENABLED: boolean = false;

const MODULE_KEY = 'onboarding.moduleSelection.v1';

let moduleLoaded = false;
let moduleSelection: ModuleSelection | null = null;
const moduleListeners = new Set<() => void>();

/** Gewähltes Modul samt Klausurterminen (`confirmedExam` in domain/moduleSelection). */
export function getModuleSelection(): ModuleSelection | null {
  if (!moduleLoaded) {
    moduleLoaded = true;
    // Eine früher getroffene Auswahl bleibt gespeichert, wirkt aber nicht.
    moduleSelection = MODULE_SELECTION_ENABLED ? decodeModuleSelection(readJson(MODULE_KEY)) : null;
  }
  return moduleSelection;
}

export function setModuleSelection(next: ModuleSelection | null) {
  if (!MODULE_SELECTION_ENABLED) return;
  moduleLoaded = true;
  moduleSelection = next;
  writeKey(MODULE_KEY, next && JSON.stringify(next));
  moduleListeners.forEach((l) => l());
}

function subscribeModule(listener: () => void) {
  moduleListeners.add(listener);
  return () => {
    moduleListeners.delete(listener);
  };
}

export function useModuleSelection(): ModuleSelection | null {
  return useSyncExternalStore(subscribeModule, getModuleSelection, getModuleSelection);
}
