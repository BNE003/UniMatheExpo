/**
 * Lernplan (Models/LearningPlan.swift): ausgewählte Themen in Lernreihenfolge, je Thema ein Eintrag
 * „Schritt-für-Schritt-Erklärung“. Ein Thema gilt als erledigt, wenn alle seine Einträge abgehakt sind.
 * Vorlagen Mathe 1 / Mathe 2 fassen ganze Themenbereiche zusammen. Reine Logik ohne Speicher.
 */
import type { CourseEntry, Localized, TopicEntry } from '@/content/types';

export type PlanItemType = 'content' | 'exercises' | 'steps' | 'exams';

export interface PlanItem {
  id: string;
  type: PlanItemType;
  /** null nur beim Eintrag „Klausuren“ */
  topicId: string | null;
  isCompleted: boolean;
}

export type PlanTemplateId = 'mathe1' | 'mathe2';

export interface LearningPlan {
  id: string;
  createdAt: number;
  /** Themen des Plans in Lernreihenfolge */
  selectedTopicIds: string[];
  includeExercises: boolean;
  includeExams: boolean;
  includeSteps: boolean;
  items: PlanItem[];
  /** Vorlage, aus der der Plan entstanden ist; null bei eigener Auswahl. */
  templateId: PlanTemplateId | null;
}

export interface PlanTemplate {
  id: PlanTemplateId;
  title: Localized;
  subtitle: Localized;
  /** Römische Ziffer für das Vorlagen-Symbol */
  numeral: string;
  /** Themenbereiche (Kurse), deren Themen die Vorlage enthält */
  areaIds: readonly string[];
}

export const PLAN_TEMPLATES: readonly PlanTemplate[] = [
  {
    id: 'mathe1',
    title: { de: 'Mathe 1', en: 'Mathematics I' },
    subtitle: { de: 'Grundlagen & Lineare Algebra', en: 'Foundations & linear algebra' },
    numeral: 'I',
    areaIds: ['1', '3'],
  },
  {
    id: 'mathe2',
    title: { de: 'Mathe 2', en: 'Mathematics II' },
    subtitle: { de: 'Folgen, Reihen & Analysis', en: 'Sequences, series & calculus' },
    numeral: 'II',
    areaIds: ['2'],
  },
];

export const findTemplate = (id: string | null | undefined) => PLAN_TEMPLATES.find((t) => t.id === id);

/** Alle Einzelthemen in der Reihenfolge der Kurse. */
export const leafTopics = (courses: readonly CourseEntry[]): TopicEntry[] => courses.flatMap((c) => c.topics);

/** Einzelthemen der Themenbereiche. */
export const areaTopicIds = (courses: readonly CourseEntry[], areaIds: readonly string[]): Set<string> =>
  new Set(courses.filter((c) => areaIds.includes(c.id)).flatMap((c) => c.topics.map((t) => t.id)));

export const templateTopicIds = (template: PlanTemplate, courses: readonly CourseEntry[]) => areaTopicIds(courses, template.areaIds);

const sameSet = (a: ReadonlySet<string>, b: ReadonlySet<string>) => a.size === b.size && [...a].every((x) => b.has(x));

/** Die Vorlage, deren Themen genau der Auswahl entsprechen. */
export function matchingTemplate(selection: ReadonlySet<string>, courses: readonly CourseEntry[]): PlanTemplate | undefined {
  if (selection.size === 0) return undefined;
  return PLAN_TEMPLATES.find((t) => sameSet(templateTopicIds(t, courses), selection));
}

/** Ausgewählte Themen in Lernreihenfolge; ein ausgewählter Bereich steht für alle seine Themen. */
export function expandSelectedTopics(courses: readonly CourseEntry[], selection: ReadonlySet<string>): TopicEntry[] {
  return courses.flatMap((course) => (selection.has(course.id) ? course.topics : course.topics.filter((t) => selection.has(t.id))));
}

export function newPlanId(): string {
  const hex = (n: number) => Array.from({ length: n }, () => Math.floor(Math.random() * 16).toString(16)).join('');
  return `${hex(8)}-${hex(4)}-4${hex(3)}-${hex(4)}-${hex(12)}`.toUpperCase();
}

interface PlanOptions {
  includeExercises: boolean;
  includeExams: boolean;
  includeSteps: boolean;
}

function buildItems(ordered: readonly TopicEntry[], options: PlanOptions, existing: readonly PlanItem[], makeId: () => string): PlanItem[] {
  const item = (type: PlanItemType, topicId: string): PlanItem => {
    const old = existing.find((i) => i.type === type && i.topicId === topicId);
    return { id: old?.id ?? makeId(), type, topicId, isCompleted: old?.isCompleted ?? false };
  };
  const items: PlanItem[] = [];
  for (const topic of ordered) {
    if (options.includeSteps) items.push(item('steps', topic.id));
    if (options.includeExercises) items.push(item('exercises', topic.id));
  }
  if (options.includeExams) {
    const old = existing.find((i) => i.type === 'exams');
    items.push({ id: old?.id ?? makeId(), type: 'exams', topicId: null, isCompleted: old?.isCompleted ?? false });
  }
  return items;
}

/** Erstellt den Plan neu; abgehakte Themen bleiben beim Bearbeiten erhalten (generatePlan). */
export function generatePlan(
  previous: LearningPlan | null,
  courses: readonly CourseEntry[],
  selection: ReadonlySet<string>,
  templateId: PlanTemplateId | null,
  options: PlanOptions = { includeExercises: false, includeExams: false, includeSteps: true },
  now = Date.now(),
  makeId = newPlanId,
): LearningPlan {
  const ordered = expandSelectedTopics(courses, selection);
  return {
    id: previous?.id ?? makeId(),
    createdAt: previous?.createdAt ?? now,
    selectedTopicIds: ordered.map((t) => t.id),
    includeExercises: options.includeExercises,
    includeExams: options.includeExams,
    includeSteps: options.includeSteps,
    items: buildItems(ordered, options, previous?.items ?? [], makeId),
    templateId,
  };
}

/**
 * Passt einen gespeicherten Plan an geänderte Inhalte an (rebuildPlanIfNeeded): Vorlagen-Pläne folgen
 * ihrer Vorlage, sonst fallen entfernte Themen weg. Gibt denselben Plan zurück, wenn nichts zu tun ist.
 */
export function rebuildPlan(plan: LearningPlan, courses: readonly CourseEntry[], makeId = newPlanId): LearningPlan {
  const template = findTemplate(plan.templateId);
  if (template) {
    const ids = templateTopicIds(template, courses);
    if (ids.size > 0 && !sameSet(ids, new Set(plan.selectedTopicIds))) {
      return generatePlan(plan, courses, ids, template.id, plan, plan.createdAt, makeId);
    }
  }
  const ordered = expandSelectedTopics(courses, new Set(plan.selectedTopicIds));
  const items = buildItems(ordered, plan, plan.items, makeId);
  const changed =
    items.length !== plan.items.length || items.some((item, i) => item.type !== plan.items[i].type || item.topicId !== plan.items[i].topicId);
  return changed ? { ...plan, selectedTopicIds: ordered.map((t) => t.id), items } : plan;
}

export function isTopicCompleted(plan: LearningPlan | null, topicId: string): boolean {
  const items = plan?.items.filter((i) => i.topicId === topicId) ?? [];
  return items.length > 0 && items.every((i) => i.isCompleted);
}

/** Abgeschlossene Themen / alle Themen des Plans. */
export function topicProgress(plan: LearningPlan | null): { completed: number; total: number } {
  const ids = plan?.selectedTopicIds ?? [];
  return { completed: ids.filter((id) => isTopicCompleted(plan, id)).length, total: ids.length };
}

/** Erstes noch offenes Thema. */
export const nextTopicId = (plan: LearningPlan | null): string | null =>
  plan?.selectedTopicIds.find((id) => !isTopicCompleted(plan, id)) ?? null;

/** Alle Einträge eines Themas abhaken oder öffnen; derselbe Plan, wenn sich nichts ändert. */
export function setTopicCompleted(plan: LearningPlan, topicId: string, completed: boolean): LearningPlan {
  if (!plan.items.some((i) => i.topicId === topicId && i.isCompleted !== completed)) return plan;
  return { ...plan, items: plan.items.map((i) => (i.topicId === topicId ? { ...i, isCompleted: completed } : i)) };
}

/**
 * Plan passend zum Fach aus dem Onboarding (createPlanFromOnboarding): Mathe 1/2 über die Vorlage,
 * andere Fächer mit allen Themen ihres Bereichs; null für Fächer ohne passende Lerninhalte.
 */
export function onboardingSelection(
  subjectKey: string,
  courses: readonly CourseEntry[],
): { selection: Set<string>; templateId: PlanTemplateId | null } | null {
  const areas: Record<string, readonly string[]> = { analysis_1: ['2'], lineare_algebra_1: ['3'], numerische_mathematik: ['4'], brueckenkurs: ['0'] };
  const template = subjectKey === 'mathematik_1' ? findTemplate('mathe1') : subjectKey === 'mathematik_2' ? findTemplate('mathe2') : undefined;
  const areaIds = template?.areaIds ?? areas[subjectKey];
  if (!areaIds) return null;
  const selection = areaTopicIds(courses, areaIds);
  return selection.size > 0 ? { selection, templateId: template?.id ?? null } : null;
}

/** Gespeicherten Plan prüfen; null bei unbrauchbaren Daten. */
export function decodePlan(raw: unknown): LearningPlan | null {
  if (!raw || typeof raw !== 'object') return null;
  const v = raw as Partial<LearningPlan>;
  if (typeof v.id !== 'string' || !Array.isArray(v.selectedTopicIds) || !Array.isArray(v.items)) return null;
  const items = v.items.filter(
    (i): i is PlanItem =>
      !!i &&
      typeof i.id === 'string' &&
      ['content', 'exercises', 'steps', 'exams'].includes(i.type) &&
      (typeof i.topicId === 'string' || i.topicId === null) &&
      typeof i.isCompleted === 'boolean',
  );
  return {
    id: v.id,
    createdAt: typeof v.createdAt === 'number' ? v.createdAt : Date.now(),
    selectedTopicIds: v.selectedTopicIds.filter((id): id is string => typeof id === 'string'),
    includeExercises: v.includeExercises === true,
    includeExams: v.includeExams === true,
    includeSteps: v.includeSteps !== false,
    items,
    templateId: findTemplate(v.templateId)?.id ?? null,
  };
}
