/**
 * Merkt sich im Arbeitsspeicher, was im sichtbaren Lektionsschritt geschieht (LessonReviewTracker in
 * Review/ReviewTracking.swift). Gezählt und gesichert wird erst beim Verlassen des Schritts, nie bei
 * einzelnen Reglerbewegungen.
 */
import type { ReviewManager } from './reviewManager';

/** Baustein eines Schritts; mehrere Regler einer Grafik zählen nicht doppelt. */
export type LessonElement = 'visual' | 'task' | 'check';

export interface TrackedLesson {
  id: string;
  steps: readonly string[];
  chapters: readonly { startIndex: number; count: number }[];
  /** Gehört die Lektion zum eigenen Lernplan? */
  planned: boolean;
}

interface Usage {
  start: number | null;
  taps: number;
  isEvaluated: boolean;
}

export class LessonReviewTracker {
  private current: string | null = null;
  private shownAt = 0;
  private usage = new Map<LessonElement, Usage>();

  constructor(
    private readonly manager: ReviewManager,
    private readonly lesson: TrackedLesson,
  ) {}

  show(index: number) {
    const step = this.lesson.steps[index];
    if (step === undefined || step === this.current) return;
    this.leaveStep();
    this.current = step;
    this.shownAt = this.manager.activeTime();
  }

  leaveStep() {
    const step = this.current;
    if (step === null) return;
    this.current = null;
    const { manager, lesson } = this;
    const now = manager.activeTime();
    for (const [element, use] of this.usage) {
      const sawResult = use.start !== null && now - use.start >= manager.config.visualViewingTime;
      if (use.isEvaluated || sawResult) manager.record({ kind: 'interaction', id: `${lesson.id}/${step}/${element}` });
    }
    this.usage.clear();
    if (now - this.shownAt < manager.config.stepReadingTime) return;
    const index = lesson.steps.indexOf(step);
    const chapter = lesson.chapters.find((c) => index >= c.startIndex && index < c.startIndex + c.count);
    if (!chapter) return;
    const steps = lesson.steps.slice(chapter.startIndex, chapter.startIndex + chapter.count);
    manager.recordStep(step, lesson, { id: steps[0], steps });
  }

  /** Regler, Auswahl oder Knopf einer Grafik bedient. */
  used(element: LessonElement) {
    const use = this.use(element);
    use.start ??= this.manager.activeTime();
  }

  /** Tipp irgendwo auf der Grafik; erst mehrere gelten als Bedienung. */
  tapped(element: LessonElement) {
    const use = this.use(element);
    if (++use.taps === this.manager.config.visualTaps) this.used(element);
  }

  /** Frage oder Aufgabe beantwortet, die Auswertung ist zu sehen. */
  evaluated(element: LessonElement) {
    this.use(element).isEvaluated = true;
  }

  private use(element: LessonElement): Usage {
    let use = this.usage.get(element);
    if (!use) this.usage.set(element, (use = { start: null, taps: 0, isEvaluated: false }));
    return use;
  }
}
