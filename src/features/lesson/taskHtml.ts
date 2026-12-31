/**
 * Aufgaben der Lektion als HTML (LessonTaskView.swift): Klausurblick und „Finde den Fehler“ ganz,
 * von der Zieh-Aufgabe Rückmeldung und Lösung. Antippen meldet `task:…` über `data-action`.
 */
import type { Lang, LessonTask, LessonTaskPart } from '@/content/types';
import { formulaBox, textBlocksHtml } from '@/math/templates';

/** Was schon aufgedeckt oder angetippt ist */
export interface TaskState {
  tip: boolean;
  /** Zahl der aufgedeckten Teillösungen */
  shown: number;
  /** Angetippte Zeile */
  line: number | null;
  solution: boolean;
}
export const freshTask: TaskState = { tip: false, shown: 0, line: null, solution: false };

export function taskAction(state: TaskState, action: string): TaskState {
  if (action === 'task:tip') return { ...state, tip: true };
  if (action === 'task:part') return { ...state, shown: state.shown + 1 };
  if (action === 'task:solution') return { ...state, solution: true };
  const line = /^task:line:(\d+)$/.exec(action);
  return line ? { ...state, line: Number(line[1]) } : state;
}

/** Ergebnis zu sehen: Zeile gewählt oder alle Teillösungen aufgedeckt. Zieh-Aufgaben melden ihr „Prüfen“ selbst. */
export function isEvaluated(task: LessonTask, state: TaskState): boolean {
  if (task.type === 'findError') return state.line !== null;
  return task.type === 'exam' && state.shown > 0 && state.shown >= (task.parts?.length ?? 0);
}

export type Tint = 'blue' | 'green' | 'orange';
const feedback = (title: string, text: string, tint: Tint, lang: Lang, still = false) =>
  `<div class="task-feedback ${tint}${still ? ' still' : ''}"><div class="task-title">${title}</div>${textBlocksHtml(text, lang, 'small')}</div>`;

const DOC =
  '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" d="M6 3h8l4 4v14H6zM9 12h6M9 16h6"/></svg>';
const LENS =
  '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5 21 21"/></svg>';

function solutionHtml(task: LessonTask, state: TaskState, lang: Lang): string {
  if (!task.solution) return '';
  const en = lang === 'en';
  return state.solution
    ? feedback(en ? 'Solution' : 'Lösung', task.solution, 'blue', lang)
    : `<div class="task-link" role="button" data-action="task:solution">${en ? 'Show solution' : 'Lösung zeigen'}</div>`;
}

function examHtml(task: LessonTask, state: TaskState, lang: Lang): string {
  const en = lang === 'en';
  const parts = task.parts ?? [];
  const name = (p: LessonTaskPart, capital: boolean) => (en ? (capital ? 'Solution' : 'solution') : 'Lösung') + (p.label ? ` ${p.label})` : '');
  const button = (title: string, action: string, filled: boolean) => `<div class="task-button${filled ? ' filled' : ''}" role="button" data-action="${action}">${title}</div>`;
  const out: string[] = [];
  if (task.tip) {
    if (state.tip) out.push(feedback(en ? 'Tip' : 'Tipp', task.tip, 'orange', lang, state.shown > 0));
    else if (state.shown === 0) out.push(button(en ? 'Show tip' : 'Tipp zeigen', 'task:tip', false));
  }
  parts.slice(0, state.shown).forEach((p, i) => out.push(feedback(name(p, true), p.text, 'blue', lang, i < state.shown - 1)));
  if (state.shown < parts.length) out.push(button(en ? `Show ${name(parts[state.shown], false)}` : `${name(parts[state.shown], false)} zeigen`, 'task:part', true));
  else if (task.advice) out.push(feedback(en ? 'Secure your points' : 'Punkte sichern', task.advice, 'green', lang));
  return out.join('');
}

function errorHtml(task: LessonTask, state: TaskState, lang: Lang): string {
  const en = lang === 'en';
  const lines = (task.lines ?? []).map((line, i) => {
    const mark = state.line !== i ? '' : i === task.errorLine ? ' right' : ' wrong';
    return (
      `<div class="task-line${mark}" role="button" aria-label="${en ? 'Line' : 'Zeile'} ${i + 1}" data-action="task:line:${i}">` +
      `<span class="num">${i + 1}</span>${formulaBox(line, lang)}</div>`
    );
  });
  const out = [`<div class="task-note">${en ? 'Tap the first line that is wrong.' : 'Tippe auf die erste falsche Zeile.'}</div>`, `<div class="task-lines">${lines.join('')}</div>`];
  if (state.line !== null) {
    const right = state.line === task.errorLine;
    const title = right ? (en ? 'Found it.' : 'Gefunden.') : en ? 'This line is fine.' : 'Diese Zeile stimmt.';
    out.push(feedback(title, task.lineFeedback?.[state.line] ?? '', right ? 'green' : 'orange', lang, state.solution));
  }
  return out.join('');
}

/** Ganze Karte; für Zieh-Aufgaben siehe `dragFeedbackHtml`. Unbekannte Arten werden still übersprungen. */
export function taskHtml(task: LessonTask, state: TaskState, lang: Lang): string {
  const en = lang === 'en';
  if (task.type !== 'exam' && task.type !== 'findError') return '';
  const exam = task.type === 'exam';
  const title = exam ? (task.entryTest ? (en ? 'ENTRY TEST' : 'EINGANGSTEST') : en ? 'EXAM VIEW' : 'KLAUSURBLICK') : en ? 'FIND THE MISTAKE' : 'FINDE DEN FEHLER';
  const points = task.points ? `<span class="task-points">${task.points} ${en ? 'points' : 'Punkte'}</span>` : '';
  const question = task.question ? (exam ? textBlocksHtml(task.question, lang, 'task') : `<div class="bold-question">${textBlocksHtml(task.question, lang, 'task')}</div>`) : '';
  return (
    `<div class="task-card task-stack"><div class="task-head">${exam ? DOC : LENS}<span>${title}</span>${points}</div>${question}` +
    `${exam ? examHtml(task, state, lang) : errorHtml(task, state, lang)}${solutionHtml(task, state, lang)}</div>`
  );
}

/** Unterer Teil der Zieh-Aufgabe: Rückmeldung nach „Prüfen“ und Lösung. */
export function dragFeedbackHtml(task: LessonTask, state: TaskState, message: { solved: boolean; text: string } | null, lang: Lang): string {
  const en = lang === 'en';
  const top = message
    ? feedback(message.solved ? (en ? 'Correct.' : 'Richtig.') : en ? 'Not quite.' : 'Nicht ganz.', message.text, message.solved ? 'green' : 'orange', lang, state.solution)
    : '';
  const bottom = solutionHtml(task, state, lang);
  return top || bottom ? `<div class="task-stack">${top}${bottom}</div>` : '';
}
