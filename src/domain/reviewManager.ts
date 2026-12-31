/**
 * Steuert alle automatischen Bewertungsanfragen über den nativen Dialog (Review/ReviewManager.swift).
 *
 * Ablauf: Ein Lernereignis (`record`) erreicht einen Auslöser und merkt die Anfrage vor. Erst am Ende eines
 * Lernabschnitts (`end`) wird geprüft und nach einer kurzen ruhigen Pause einmal gefragt. Schwellenwerte stehen
 * in config/review.ts, die Regeln in reviewState.ts. Ohne React und ohne native Module, damit alles testbar ist.
 */
import type { ReviewConfig } from '@/config/review';

import {
  addOnce,
  insertEvent,
  isReached,
  recentAttempts,
  registerAttempt,
  REVIEW_TRIGGERS,
  storedDeferral,
  type ReviewDeferral,
  type ReviewEvent,
  type ReviewState,
} from './reviewState';

/** Bereiche, in denen gelernt wird oder keine Anfrage stören darf. */
export type ReviewActivity = 'lesson' | 'exercise' | 'exam' | 'flashcards' | 'reading' | 'video';

export type ReviewAnalyticsEvent =
  | 'review_trigger_reached'
  | 'review_request_queued'
  /** Nur der API-Aufruf. Ob der Dialog erschien oder bewertet wurde, verrät Google nicht. */
  | 'review_request_attempted'
  | 'review_request_deferred';

/** Zeigt den nativen Dialog (features/review/index.ts). */
export interface ReviewPresenter {
  /** Was auf dem Bildschirm gerade gegen den Dialog spricht. */
  deferral(): ReviewDeferral | null;
  requestReview(): void;
}

export interface ReviewManagerOptions {
  config: ReviewConfig;
  load: (now: number) => ReviewState;
  save: (state: ReviewState) => void;
  now?: () => number;
  /** Führt `run` nach `seconds` aus und liefert eine Funktion zum Abbrechen. */
  schedule?: (run: () => void, seconds: number) => () => void;
  track?: (event: ReviewAnalyticsEvent, parameters: Record<string, string | number>) => void;
}

/** Ein geöffneter Lernabschnitt; dasselbe Objekt beendet ihn wieder. */
export type ReviewToken = object;

const timer = (run: () => void, seconds: number) => {
  const id = setTimeout(run, seconds * 1000);
  return () => clearTimeout(id);
};
const dayKey = (time: number) => {
  const d = new Date(time);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

export class ReviewManager {
  readonly config: ReviewConfig;
  readonly state: ReviewState;
  presenter: ReviewPresenter | null = null;

  private readonly options: ReviewManagerOptions;
  private readonly now: () => number;
  private readonly schedule: NonNullable<ReviewManagerOptions['schedule']>;
  private readonly open = new Map<ReviewToken, ReviewActivity>();
  private cancelTimer: (() => void) | null = null;
  private isForeground = false;
  private lastSample: number | null = null;
  private lastTouch: number | null = null;
  private videoStart: number | null = null;

  constructor(options: ReviewManagerOptions) {
    this.options = options;
    this.config = options.config;
    this.now = options.now ?? Date.now;
    this.schedule = options.schedule ?? timer;
    this.state = options.load(this.now());
  }

  // -------------------------------------------------------------------------
  // App-Lebenszyklus

  appBecameActive() {
    if (this.isForeground) return;
    this.isForeground = true;
    const now = this.now();
    const { state } = this;
    if (state.sessionCount === 0 || state.lastActiveAt === null || Math.abs(now - state.lastActiveAt) >= this.config.sessionTimeout * 1000) state.sessionCount++;
    state.lastActiveAt = this.lastSample = this.lastTouch = now;
    this.save();
  }

  appResigned() {
    if (!this.isForeground) return;
    this.accrue();
    this.isForeground = false;
    this.state.lastActiveAt = this.now();
    this.cancelScheduled('inBackground');
    this.save();
  }

  /** Jede Berührung des Bildschirms: verlängert die aktive Lernzeit und hält eine wartende Anfrage auf. */
  userTouched() {
    this.accrue();
    this.lastTouch = this.now();
    this.cancelScheduled('userContinued');
  }

  // -------------------------------------------------------------------------
  // Lernabschnitte

  begin(activity: ReviewActivity, token: ReviewToken) {
    if (this.open.has(token)) return;
    this.accrue();
    this.open.set(token, activity);
    this.lastTouch = this.now();
    if (activity === 'video') this.videoStart = this.lastTouch;
    this.cancelScheduled('activityOpen');
  }

  /** Ende eines Bereichs. `isBreak: false`, wenn der Nutzer nicht von sich aus aufgehört hat. */
  end(token: ReviewToken, isBreak = true) {
    const activity = this.open.get(token);
    if (!activity) return;
    this.accrue();
    this.open.delete(token);
    this.lastTouch = this.now();
    this.save();
    if (isBreak) this.naturalBreak(activity);
  }

  /** Video geschlossen. `watched` zählt jede Sekunde des Videos nur einmal, Vorspulen also nicht. */
  endVideo(token: ReviewToken, id: string, watched: number, duration: number) {
    if (!this.open.has(token)) return;
    // Höchstens die wirklich vergangene Zeit, falls das Video schneller lief.
    this.addActiveTime(Math.min(watched, this.videoStart === null ? 0 : (this.now() - this.videoStart) / 1000));
    const isWatched = Number.isFinite(duration) && duration > 0 && watched >= duration * this.config.videoWatchedShare;
    if (isWatched) this.record({ kind: 'video', id });
    this.end(token, isWatched);
  }

  /** Keine Anfrage unmittelbar nach den Neuigkeiten. */
  pause(seconds: number) {
    this.cancelScheduled('recentUpdate');
    this.state.quietUntil = Math.max(this.state.quietUntil ?? 0, this.now() + seconds * 1000);
    this.save();
  }

  /** Bisherige aktive Lernzeit; Differenzen messen, wie lange ein Schritt oder eine Aufgabe bearbeitet wurde. */
  activeTime(): number {
    this.accrue();
    return this.state.activeSeconds;
  }

  // -------------------------------------------------------------------------
  // Lernereignisse

  record(event: ReviewEvent) {
    const { state } = this;
    if (!insertEvent(state, event)) return;
    // Zählt der Tag durch dieses Ereignis erst als Lerntag, ist es zugleich die Aktivität an diesem Tag.
    this.addLearningDay(dayKey(this.now()));
    if (state.learningDays.length >= this.config.regularUseDays) state.regularUse = true;
    this.queueReachedTriggers();
    // Karteikarten kommen im Sekundentakt; ihr Stand wird am Ende der Runde gesichert.
    if (event.kind !== 'flashcard') this.save();
  }

  /** Ein Lektionsschritt wurde gelesen; daraus ergeben sich Kapitel und Lektion. */
  recordStep(step: string, lesson: { id: string; steps: readonly string[]; planned: boolean }, chapter: { id: string; steps: readonly string[] }) {
    const { config } = this;
    const read = (this.state.readSteps[lesson.id] ??= []);
    addOnce(read, step);
    if (chapter.steps.length >= config.minimumChapterSteps && chapter.steps.every((s) => read.includes(s)))
      this.record({ kind: 'chapter', id: `${lesson.id}/${chapter.id}` });
    if (
      step === lesson.steps.at(-1) &&
      lesson.steps.length >= config.minimumLessonSteps &&
      lesson.steps.filter((s) => read.includes(s)).length >= lesson.steps.length * config.lessonReadShare
    )
      this.record({ kind: 'lesson', id: lesson.id, planned: lesson.planned });
  }

  // -------------------------------------------------------------------------
  // Anfrage

  private queueReachedTriggers() {
    const { state } = this;
    const reached = REVIEW_TRIGGERS.filter((t) => !state.reached.includes(t) && isReached(state, t, this.config));
    for (const trigger of reached) {
      state.reached.push(trigger);
      this.track('review_trigger_reached', { trigger_type: trigger });
    }
    // Weitere Auslöser ändern nichts: Es bleibt bei einer vorgemerkten Anfrage.
    if (state.pending !== null || reached.length === 0) return;
    state.pending = reached[0];
    this.track('review_request_queued');
  }

  private naturalBreak(activity: ReviewActivity) {
    if (this.state.pending === null) return;
    const reason = this.blocker(activity);
    if (reason) return this.defer(reason);
    this.cancelTimer?.();
    this.cancelTimer = this.schedule(() => {
      this.cancelTimer = null;
      this.requestIfPossible(activity);
    }, this.config.settleDelay);
  }

  private requestIfPossible(activity: ReviewActivity) {
    const { state, presenter } = this;
    if (state.pending === null) return;
    const reason = this.blocker(activity) ?? (presenter ? presenter.deferral() : 'noPresenter');
    if (reason) return this.defer(reason);
    this.track('review_request_attempted', { request_number: recentAttempts(state, this.now(), this.config) + 1 });
    // Erst festhalten, dann fragen: Auch ein Abbruch der App darf den Versuch nicht vergessen.
    registerAttempt(state, this.now());
    this.save();
    presenter?.requestReview();
  }

  private blocker(activity: ReviewActivity): ReviewDeferral | null {
    if (!this.isForeground) return 'inBackground';
    // Nach einem Video in einer Lektion ist der Nutzer noch in der Lektion, aber an einer natürlichen Pause.
    for (const other of this.open.values()) if (!(activity === 'video' && other === 'lesson')) return 'activityOpen';
    return storedDeferral(this.state, this.now(), this.config);
  }

  private cancelScheduled(reason: ReviewDeferral) {
    if (!this.cancelTimer) return;
    this.cancelTimer();
    this.cancelTimer = null;
    this.defer(reason);
  }

  /** Die Vormerkung bleibt bestehen und wartet auf das Ende des nächsten Lernabschnitts. */
  private defer(reason: ReviewDeferral) {
    this.track('review_request_deferred', { deferral_reason: reason });
  }

  // -------------------------------------------------------------------------
  // Aktive Lernzeit

  /** Rechnet die Zeit seit der letzten Messung an. Es läuft kein Timer; gemessen wird bei Berührungen und Wechseln. */
  private accrue() {
    const now = this.now();
    const since = this.lastSample;
    this.lastSample = now;
    if (!this.isForeground || since === null || this.lastTouch === null || this.open.size === 0) return;
    // Die Zeit im Video zählt `endVideo` nach den wirklich gesehenen Sekunden.
    for (const activity of this.open.values()) if (activity === 'video') return;
    this.addActiveTime((Math.min(now, this.lastTouch + this.config.idleTimeout * 1000) - since) / 1000);
  }

  private addActiveTime(seconds: number) {
    if (!(seconds > 0)) return;
    const { state } = this;
    const today = dayKey(this.now());
    if (state.currentDay !== today) {
      state.currentDay = today;
      state.currentDaySeconds = 0;
    }
    state.activeSeconds += seconds;
    state.currentDaySeconds += seconds;
    if (state.currentDaySeconds >= this.config.learningDayTime) this.addLearningDay(today);
  }

  /** Neuer Lerntag, außer am Tag der letzten Anfrage selbst. */
  private addLearningDay(day: string) {
    const { attempts, learningDays } = this.state;
    if (attempts.length === 0 || day !== dayKey(Math.max(...attempts))) addOnce(learningDays, day);
  }

  // -------------------------------------------------------------------------

  private save() {
    this.options.save(this.state);
  }

  private track(event: ReviewAnalyticsEvent, extra: Record<string, string | number> = {}) {
    const { state } = this;
    this.options.track?.(event, {
      session_count: state.sessionCount,
      active_learning_time: Math.floor(state.activeSeconds),
      active_learning_days: state.learningDays.length,
      existing_or_new_user: state.isExistingUser ? 'existing' : 'new',
      ...(state.pending && { trigger_type: state.pending }),
      ...extra,
    });
  }
}
