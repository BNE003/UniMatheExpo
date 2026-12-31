/**
 * Lernplan (Models/LearningPlan.swift): ausgewählte Themen in Lernreihenfolge, je Thema ein Eintrag
 * „Schritt-für-Schritt-Erklärung“. Ein Thema gilt als erledigt, wenn alle seine Einträge abgehakt sind.
 * Ein Plan entsteht aus einer Vorlage (Mathe 1 / Mathe 2), aus einem Hochschulmodul oder aus eigener Auswahl.
 * Reine Logik ohne Speicher.
 */
import type { CourseEntry, Localized, TopicEntry } from '@/content/types';

import { byLessonOrder, hasLesson, replacementTiles, retiredTiles } from './catalog';
import { planTiles } from './curriculum';

export type PlanItemType = 'content' | 'exercises' | 'steps' | 'exams';

export interface PlanItem {
  id: string;
  type: PlanItemType;
  /** null nur beim Eintrag „Klausuren“ */
  topicId: string | null;
  isCompleted: boolean;
  /** In UniMathe 1.0 abgehakt. Nur zur Anzeige, die heutige Lektion ist neu und zählt erst nach dem Lernen. */
  completedBefore?: true;
}

export type PlanTemplateId = 'mathe1' | 'mathe2';

/** Modul, aus dem ein Plan entstanden ist. */
export interface LearningPlanModule {
  title: string;
  university: string;
  lecturer: string | null;
  /** Alle Themen des Modulplans, auch die ohne Lektion. */
  topicIds: string[];
  /** Vorwissen, das nicht im Modulplan steht. */
  refresherTileIds: string[];
  /**
   * Kacheln, die dem Plan schon zugeordnet wurden. Nur neuere kommen automatisch dazu,
   * von Hand entfernte also nicht wieder zurück.
   */
  assignedTileIds: string[];
}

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
  /** Modul aus der Hochschulauswahl; null bei Vorlagen und eigener Auswahl. */
  module: LearningPlanModule | null;
}

export interface PlanTemplate {
  id: PlanTemplateId;
  title: Localized;
  subtitle: Localized;
  /** Römische Ziffer für das Vorlagen-Symbol */
  numeral: string;
  /** Themenbereiche (Kurse), aus deren fester Liste die Vorlage besteht */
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

const numbered = (area: string, count: number) => Array.from({ length: count }, (_, i) => `${area}.${i + 1}`);

/** Feste Kachel-Listen. Neue Kacheln eines Kurses landen dadurch nie ungefragt im Plan. */
export const AREA_TILES: Readonly<Record<string, readonly string[]>> = {
  '0': numbered('0', 15),
  // prettier-ignore
  '1': [
    'grund-aussagen', 'grund-quantoren', 'grund-beweise', 'grund-induktion', 'grund-induktion-anwenden',
    'grund-mengen', 'grund-abbildungen', 'grund-bijektiv', 'grund-relationen', '1.4', '1.5',
    'grund-komplexe-zahlen', 'grund-polarform', 'grund-komplexe-wurzeln', 'grund-gruppen',
    'grund-untergruppen', 'grund-homomorphismen', 'grund-ringe', 'grund-polynomringe', 'grund-koerper',
    'grund-endliche-koerper',
  ],
  // prettier-ignore
  '2': [
    'ana-folgen', 'ana-reihen', 'ana-konvergenzkriterien', 'ana-potenzreihen',
    'ana-funktionsgrenzwerte', 'ana-stetigkeit', 'ana-lhospital', 'ana-ableitungen',
    'ana-kurvendiskussion', 'ana-extremwertaufgaben', 'ana-taylorpolynome', 'ana-hauptsatz',
    'ana-substitution', 'ana-partielle-integration', 'ana-partialbruchzerlegung', 'ana-uneigentliche-integrale',
    'ana-partielle-ableitungen', 'ana-gradient', 'ana-extremwerte', 'ana-nebenbedingungen',
    'ana-mehrfachintegrale',
  ],
  // prettier-ignore
  '3': [
    'la-vektorraeume', 'la-untervektorraeume', 'la-linearkombination', 'la-lineare-unabhaengigkeit',
    'la-basis', 'la-matrizen', 'la-gauss', 'la-inverse', 'la-lineare-abbildungen', 'la-kern-bild',
    'la-basiswechsel', 'la-determinante', 'la-determinante-berechnen', 'la-eigenwerte',
    'la-diagonalisierung',
  ],
  '4': numbered('4', 14),
};

export const findTemplate = (id: string | null | undefined) => PLAN_TEMPLATES.find((t) => t.id === id);

/** Alle Einzelthemen mit Lektion in der Reihenfolge der Kurse. Vorbereitete Kacheln gehören noch in keinen Plan. */
export const leafTopics = (courses: readonly CourseEntry[]): TopicEntry[] => courses.flatMap((c) => c.topics.filter((t) => hasLesson(t.id)));

/** Kacheln aus den festen Listen der Themenbereiche, soweit sie geladen sind. */
export function areaTopicIds(courses: readonly CourseEntry[], areaIds: readonly string[]): Set<string> {
  const loaded = new Set(leafTopics(courses).map((t) => t.id));
  return new Set(areaIds.flatMap((area) => AREA_TILES[area] ?? []).filter((id) => loaded.has(id)));
}

export const templateTopicIds = (template: PlanTemplate, courses: readonly CourseEntry[]) => areaTopicIds(courses, template.areaIds);

const sameSet = (a: ReadonlySet<string>, b: ReadonlySet<string>) => a.size === b.size && [...a].every((x) => b.has(x));

/** Die Vorlage, deren Themen genau der Auswahl entsprechen. */
export function matchingTemplate(selection: ReadonlySet<string>, courses: readonly CourseEntry[]): PlanTemplate | undefined {
  if (selection.size === 0) return undefined;
  return PLAN_TEMPLATES.find((t) => sameSet(templateTopicIds(t, courses), selection));
}

/**
 * Ausgewählte Themen in Lernreihenfolge; ein ausgewählter Bereich steht für alle seine Themen.
 * Modulpläne beginnen mit dem Vorwissen, alle anderen folgen der Reihenfolge der Kurse.
 */
export function expandSelectedTopics(courses: readonly CourseEntry[], selection: ReadonlySet<string>, isModulePlan = false): TopicEntry[] {
  const topics = courses.flatMap((course) => {
    const all = leafTopics([course]);
    return selection.has(course.id) ? all : all.filter((t) => selection.has(t.id));
  });
  return isModulePlan ? topics.sort((a, b) => byLessonOrder(a.id, b.id)) : topics;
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

export interface PlanContext {
  courses: readonly CourseEntry[];
  /** Schon außerhalb des Plans abgeschlossene Lektionen zählen beim Hinzufügen mit. */
  isLessonDone?: (topicId: string) => boolean;
  now?: number;
  makeId?: () => string;
}

function buildItems(
  ordered: readonly TopicEntry[],
  options: PlanOptions,
  existing: readonly PlanItem[],
  { isLessonDone, makeId = newPlanId }: PlanContext,
): PlanItem[] {
  const item = (type: PlanItemType, topicId: string): PlanItem =>
    existing.find((i) => i.type === type && i.topicId === topicId) ?? {
      id: makeId(),
      type,
      topicId,
      isCompleted: type === 'steps' && isLessonDone?.(topicId) === true,
    };
  const items: PlanItem[] = [];
  for (const topic of ordered) {
    if (options.includeSteps) items.push(item('steps', topic.id));
    if (options.includeExercises) items.push(item('exercises', topic.id));
  }
  if (options.includeExams) {
    items.push(existing.find((i) => i.type === 'exams') ?? { id: makeId(), type: 'exams', topicId: null, isCompleted: false });
  }
  return items;
}

const DEFAULT_OPTIONS: PlanOptions = { includeExercises: false, includeExams: false, includeSteps: true };

export interface PlanRequest {
  selection: ReadonlySet<string>;
  templateId?: PlanTemplateId | null;
  module?: LearningPlanModule | null;
  options?: PlanOptions;
}

/** Erstellt den Plan neu; abgehakte Themen bleiben beim Bearbeiten erhalten (generatePlan). */
export function generatePlan(previous: LearningPlan | null, request: PlanRequest, context: PlanContext): LearningPlan {
  const { selection, templateId = null, module = null, options = DEFAULT_OPTIONS } = request;
  const ordered = expandSelectedTopics(context.courses, selection, module !== null);
  return {
    id: previous?.id ?? (context.makeId ?? newPlanId)(),
    createdAt: previous?.createdAt ?? context.now ?? Date.now(),
    selectedTopicIds: ordered.map((t) => t.id),
    includeExercises: options.includeExercises,
    includeExams: options.includeExams,
    includeSteps: options.includeSteps,
    items: buildItems(ordered, options, previous?.items ?? [], context),
    templateId,
    module,
  };
}

/**
 * Passt einen gespeicherten Plan an geänderte Inhalte an (rebuildPlanIfNeeded): Abgelöste Kacheln werden ersetzt,
 * Vorlagen-Pläne folgen ihrer Vorlage, neue Lektionen rücken in Modulpläne nach, sonst fallen entfernte Themen weg.
 * Gibt denselben Plan zurück, wenn nichts zu tun ist.
 */
export function rebuildPlan(stored: LearningPlan, context: PlanContext): LearningPlan {
  const { courses } = context;
  const plan = replaceRetiredTiles(stored, context.makeId);

  const template = findTemplate(plan.templateId);
  if (template) {
    const ids = templateTopicIds(template, courses);
    if (ids.size > 0 && !sameSet(ids, new Set(plan.selectedTopicIds))) {
      return generatePlan(plan, { selection: ids, templateId: template.id, options: plan }, context);
    }
  }

  // Lektionen, die seit dem Erstellen dazugekommen sind, rücken in den Modulplan nach.
  if (plan.module) {
    const { module } = plan;
    const loaded = new Set(leafTopics(courses).map((t) => t.id));
    const added = planTiles(module.topicIds).filter((id) => loaded.has(id) && !module.assignedTileIds.includes(id));
    if (added.length > 0) {
      return generatePlan(
        plan,
        {
          selection: new Set([...plan.selectedTopicIds, ...added]),
          module: { ...module, assignedTileIds: [...module.assignedTileIds, ...added] },
          options: plan,
        },
        context,
      );
    }
  }

  const ordered = expandSelectedTopics(courses, new Set(plan.selectedTopicIds), plan.module !== null);
  const items = buildItems(ordered, plan, plan.items, context);
  const changed =
    items.length !== plan.items.length || items.some((item, i) => item.type !== plan.items[i].type || item.topicId !== plan.items[i].topicId);
  return changed ? { ...plan, selectedTopicIds: ordered.map((t) => t.id), items } : plan;
}

/**
 * Tauscht abgelöste Kacheln (z. B. „Integralrechnung“) gegen ihre Nachfolger. Haken gehen nicht auf sie über,
 * bleiben aber als „in 1.0 erledigt“ sichtbar. Derselbe Plan, wenn er keine abgelösten Kacheln enthält.
 */
export function replaceRetiredTiles(plan: LearningPlan, makeId = newPlanId): LearningPlan {
  const { module } = plan;
  const retired = new Set(retiredTiles().map((t) => t.id));
  const used = [...plan.selectedTopicIds, ...(module ? [...module.assignedTileIds, ...module.refresherTileIds] : [])];
  if (!used.some((id) => retired.has(id))) return plan;

  // Ein Modulplan bekommt nur die Nachfolger, die zu seinen Themen passen.
  const wanted = module && new Set(planTiles(module.topicIds));
  const successors = (id: string): string[] => {
    if (!retired.has(id)) return [id];
    const all = replacementTiles(id)
      .map((t) => t.id)
      .filter(hasLesson);
    const matching = all.filter((x) => wanted?.has(x));
    return matching.length > 0 ? matching : all;
  };
  return {
    ...plan,
    selectedTopicIds: plan.selectedTopicIds.flatMap(successors),
    items: plan.items.flatMap((item): PlanItem[] => {
      const { topicId } = item;
      if (topicId === null || !retired.has(topicId)) return [item];
      const before = item.isCompleted || item.completedBefore;
      return successors(topicId).map((id) => ({
        id: makeId(),
        type: item.type,
        topicId: id,
        isCompleted: false,
        ...(before && { completedBefore: true as const }),
      }));
    }),
    module: module && {
      ...module,
      refresherTileIds: module.refresherTileIds.flatMap(successors),
      assignedTileIds: module.assignedTileIds.flatMap(successors),
    },
  };
}

/**
 * Plan aus UniMathe 1.0 für 2.0. Die Auswahl bleibt, Haken gelten nur weiter, wo `isLessonDone` die Lektion
 * vollständig belegt sieht. Alle anderen bleiben als „in 1.0 erledigt“ sichtbar.
 */
export function migratePlan(old: LearningPlan, isLessonDone: (topicId: string) => boolean, makeId = newPlanId): LearningPlan {
  const plan = replaceRetiredTiles(old, makeId);
  return {
    ...plan,
    items: plan.items.map((item): PlanItem => {
      // Übungsklausuren haben kein Thema und sind unverändert.
      if (item.topicId === null) return item;
      const ticked = item.isCompleted || item.completedBefore === true;
      return {
        id: item.id,
        type: item.type,
        topicId: item.topicId,
        isCompleted: isLessonDone(item.topicId) && (ticked || item.type === 'steps'),
        ...(ticked && { completedBefore: true as const }),
      };
    }),
  };
}

export function isTopicCompleted(plan: LearningPlan | null, topicId: string): boolean {
  const items = plan?.items.filter((i) => i.topicId === topicId) ?? [];
  return items.length > 0 && items.every((i) => i.isCompleted);
}

/** In UniMathe 1.0 abgehakt, in 2.0 aber noch offen. */
export const wasCompletedBefore = (plan: LearningPlan | null, topicId: string): boolean =>
  !isTopicCompleted(plan, topicId) && plan?.items.some((i) => i.topicId === topicId && i.completedBefore) === true;

/** Vorwissen, das nicht zum Modul selbst gehört („Auffrischung“). */
export const isRefresherTopic = ({ module }: LearningPlan, topicId: string): boolean =>
  !!module && module.refresherTileIds.includes(topicId) && !module.assignedTileIds.includes(topicId);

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

const SUBJECT_AREAS: Readonly<Record<string, readonly string[]>> = {
  analysis_1: ['2'],
  lineare_algebra_1: ['3'],
  numerische_mathematik: ['4'],
  brueckenkurs: ['0'],
};

/**
 * Plan passend zum Fach aus dem Onboarding (createPlanFromOnboarding): Mathe 1/2 über die Vorlage,
 * andere Fächer mit allen Themen ihres Bereichs; null für Fächer ohne passende Lerninhalte.
 */
export function onboardingSelection(
  subjectKey: string,
  courses: readonly CourseEntry[],
): { selection: Set<string>; templateId: PlanTemplateId | null } | null {
  const template = subjectKey === 'mathematik_1' ? findTemplate('mathe1') : subjectKey === 'mathematik_2' ? findTemplate('mathe2') : undefined;
  const areaIds = template?.areaIds ?? SUBJECT_AREAS[subjectKey];
  if (!areaIds) return null;
  const selection = areaTopicIds(courses, areaIds);
  return selection.size > 0 ? { selection, templateId: template?.id ?? null } : null;
}

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

function decodeModule(raw: unknown): LearningPlanModule | null {
  if (!raw || typeof raw !== 'object') return null;
  const v = raw as Partial<LearningPlanModule>;
  if (typeof v.title !== 'string' || typeof v.university !== 'string') return null;
  return {
    title: v.title,
    university: v.university,
    lecturer: typeof v.lecturer === 'string' ? v.lecturer : null,
    topicIds: strings(v.topicIds),
    refresherTileIds: strings(v.refresherTileIds),
    assignedTileIds: strings(v.assignedTileIds),
  };
}

/** Gespeicherten Plan prüfen (Fassungen 1.x und 2.0); null bei unbrauchbaren Daten. */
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
    selectedTopicIds: strings(v.selectedTopicIds),
    includeExercises: v.includeExercises === true,
    includeExams: v.includeExams === true,
    includeSteps: v.includeSteps !== false,
    items,
    templateId: findTemplate(v.templateId)?.id ?? null,
    module: decodeModule(v.module),
  };
}
