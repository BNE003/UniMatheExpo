/**
 * HTML-Bausteine für den Formel-Renderer (assets/math/renderer.html).
 *
 * Nachgebaut aus der iOS-App:
 * - LessonRichText / LessonFormulaView (Views/LessonMathViews.swift)
 * - ExplanationContent, LessonBulletTile (ContentView.swift)
 * - LaTeXView-Inhalte für Zusammenfassungen und Übungen (LaTeXView.swift)
 *
 * Die Vorlagen erzeugen nur den Inhalt; Stile und das Setzen der Formeln übernimmt der Renderer.
 */
import type { Lang, LessonCheck, LessonStep } from '@/content/types';
import { bold, descriptionRows, splitTrailingFormula } from '@/domain/exam';
import { bulletTerm, textBlocks } from '@/domain/lesson';

export function escapeHtml(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

/**
 * Verhindert Zeilenumbrüche zwischen Inline-Formel und anschließender Klammer bzw. Satzzeichen
 * (LessonRichText.keepPunctuationWithMath).
 */
export function keepPunctuationWithMath(html: string): string {
  return html.replace(/([(„]?)(\\\(.*?\\\))([.,;:!?)“]*)/g, '<span class="nowrap">$1$2$3</span>');
}

/** Fließtext mit Inline-Formeln \( … \) (LessonRichText). */
export function richText(text: string): string {
  return keepPunctuationWithMath(escapeHtml(text)).replaceAll('\n', '<br>');
}

const labels = {
  de: { keyIdea: 'MERKE', swipe: 'Wischen für mehr', check: 'KURZ GEPRÜFT', correct: 'Richtig.', wrong: 'Nicht ganz.' },
  en: { keyIdea: 'KEY IDEA', swipe: 'Swipe to see more', check: 'QUICK CHECK', correct: 'Correct.', wrong: 'Not quite.' },
} as const;

/** Abgesetzte Formel mit Auto-Verkleinern und eigenem Scrollbalken (LessonFormulaView). */
export function formulaBox(formula: string, lang: Lang): string {
  return [
    '<div class="formula-card">',
    `<div class="fx-scroll"><div class="fx-inner">$$${escapeHtml(formula)}$$</div></div>`,
    '<div class="fx-track"><div class="fx-thumb"></div></div>',
    `<div class="fx-hint">← ${labels[lang].swipe} →</div>`,
    '</div>',
  ].join('');
}

function bulletTile(text: string, index: number): string {
  const split = bulletTerm(text);
  const body = split
    ? `<strong>${escapeHtml(split.term)}</strong> – ${escapeHtml(split.rest)}`
    : richText(text);
  return `<div class="bullet"><span class="bullet-num">${index + 1}</span><div class="bullet-text">${body}</div></div>`;
}

function textBlocksHtml(text: string): string {
  return textBlocks(text)
    .map((block) =>
      block.kind === 'paragraph'
        ? `<div class="lesson-text">${richText(block.text)}</div>`
        : `<div class="bullets">${block.items.map(bulletTile).join('')}</div>`,
    )
    .join('');
}

const LIGHTBULB_SVG =
  '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>';

function tailHtml(step: LessonStep, lang: Lang): string {
  const parts: string[] = [];
  if (step.formula) parts.push(formulaBox(step.formula, lang));
  if (step.explanation) parts.push(`<div class="explanation lesson-text small">${richText(step.explanation)}</div>`);
  if (step.insight) {
    parts.push(
      `<div class="insight"><div class="insight-head">${LIGHTBULB_SVG}<span>${labels[lang].keyIdea}</span></div>` +
        `<div class="lesson-text small bold">${richText(step.insight)}</div></div>`,
    );
  }
  return parts.join('');
}

/**
 * Inhalt eines Lektionsschritts in der Reihenfolge von ExplanationContent:
 * Text → Grafik → Video → Formel → Erklärung → Merke → Verständnisfrage.
 * Grafik und Videokarte sind native Komponenten; mit einer davon gibt es zwei HTML-Teile.
 * Die Verständnisfrage hat ihren eigenen Teil (`checkHtml`), weil sie sich beim Antippen ändert.
 */
export function lessonStepSegments(step: LessonStep, lang: Lang): { before: string; after: string | null } {
  const before = textBlocksHtml(step.text);
  const after = tailHtml(step, lang);
  if (step.visual || step.video) return { before, after: after || null };
  return { before: before + after, after: null };
}

const QUESTION_SVG =
  '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.6v.4"/><circle cx="12" cy="17" r="1.2" fill="currentColor"/></svg>';

/**
 * Verständnisfrage (LessonCheckView): Antwortoptionen A, B, C …; nach dem Antippen werden die
 * gewählte und die richtige Antwort markiert und die Rückmeldung erscheint. Antippen meldet
 * `check:<index>` über `data-action`.
 */
export function checkHtml(check: LessonCheck, selected: number | null, lang: Lang): string {
  const answered = selected !== null && selected >= 0 && selected < check.options.length;
  const options = check.options
    .map((option, i) => {
      const state = answered ? (option.correct ? ' correct' : i === selected ? ' wrong' : '') : '';
      const letter = String.fromCharCode(65 + i);
      return (
        `<div class="check-option${state}" data-action="check:${i}" role="button">` +
        `<span class="check-letter">${letter}</span><div class="check-text lesson-text small">${richText(option.text)}</div></div>`
      );
    })
    .join('');
  let feedback = '';
  if (answered) {
    const option = check.options[selected];
    feedback =
      `<div class="check-feedback ${option.correct ? 'ok' : 'no'}"><div class="check-verdict">${option.correct ? labels[lang].correct : labels[lang].wrong}</div>` +
      (option.feedback ? `<div class="lesson-text small">${richText(option.feedback)}</div>` : '') +
      '</div>';
  }
  return (
    `<div class="check"><div class="insight-head">${QUESTION_SVG}<span>${labels[lang].check}</span></div>` +
    (check.question ? `<div class="check-question lesson-text bold">${richText(check.question)}</div>` : '') +
    `<div class="check-options">${options}</div>${feedback}</div>`
  );
}

/** Zusammenfassung (TopicDetailView → LaTeXView mit markdownContent). */
export function summaryHtml(html: string): string {
  return `<div class="content-container summary">${html}</div>`;
}

const lineBreaks = (text: string) => text.replaceAll('\n', '<br>');

/**
 * Aufgabentext einer Klausuraufgabe (ExamHTML.description): Einleitung als Absatz,
 * „a) …“ als Zeilen mit Buchstaben-Abzeichen.
 */
export function examDescriptionHtml(description: string): string {
  const rows = descriptionRows(description)
    .map((row) =>
      row.kind === 'sub'
        ? `<div class="x-sub"><span class="x-badge">${row.letter}</span><div class="x-text">${bold(row.text)}</div></div>`
        : `<p class="x-intro">${bold(row.text)}</p>`,
    )
    .join('');
  return `<div class="x-exam">${rows}</div>`;
}

/** Inhalt eines aufgeklappten Lösungsschritts (ExamHTML.step): Erklärung, Schlussformel im Kasten. */
export function examStepBodyHtml(body: string): string {
  const split = splitTrailingFormula(body);
  if (split) {
    const explanation = split.explanation ? `<p class="x-expl">${lineBreaks(bold(split.explanation))}</p>` : '';
    return `<div class="x-exam">${explanation}<div class="x-box">$$${split.formula}$$</div></div>`;
  }
  return `<div class="x-exam"><p class="x-expl last">${lineBreaks(bold(body))}</p></div>`;
}

/** Aufgabentext/Lösungsschritt (ExerciseDetailView: addHtmlLineBreaks). */
export function exerciseTextHtml(text: string): string {
  return `<div class="content-container exercise">${text.replaceAll('\n', '<br>')}</div>`;
}

// ---------------------------------------------------------------------------
// Übungen (ContentView.swift: ExercisesView/ExerciseCard, Views/ExerciseDetailView.swift)

const exerciseLabels = {
  de: { points: 'Punkte', start: 'Start', step: 'Schritt', easy: 'Einfach', medium: 'Mittel', hard: 'Schwer' },
  en: { points: 'points', start: 'Start', step: 'Step', easy: 'Easy', medium: 'Medium', hard: 'Hard' },
} as const;

interface ExerciseLike {
  id: number;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}

/**
 * Alle Aufgaben eines Schwierigkeitsgrads in einem Dokument. Ein Tippen auf eine Karte meldet
 * `open:<id>` (MathView.onAction).
 */
export function exerciseListHtml(exercises: readonly ExerciseLike[], lang: Lang): string {
  const l = exerciseLabels[lang];
  const cards = exercises.map(
    (e) =>
      `<div class="ex-card" data-action="open:${e.id}" role="button">` +
      `<div class="ex-card-head"><div class="ex-card-title">${lineBreaks(e.title)}</div><div class="ex-points">${e.points} ${l.points}</div></div>` +
      `<div class="ex-card-desc">${lineBreaks(e.description)}</div>` +
      `<div class="ex-card-foot"><span class="ex-badge ${e.difficulty}">${l[e.difficulty]}</span><span class="ex-start">${l.start}</span></div>` +
      `</div>`,
  );
  return `<div class="ex-list">${cards.join('')}</div>`;
}

/** Aufgabenkarte der Detailseite. */
export function exerciseDetailHtml(title: string, description: string): string {
  return (
    `<div class="ex-card static"><div class="ex-card-title">${lineBreaks(title)}</div>` +
    `<div class="ex-card-desc">${lineBreaks(description)}</div></div>`
  );
}

/** Aufgedeckte Lösungsschritte (SolutionStepView). */
export function exerciseStepsHtml(steps: readonly string[], lang: Lang): string {
  const label = exerciseLabels[lang].step;
  return steps
    .map((s, i) => `<div class="ex-step"><div class="ex-step-head">${label} ${i + 1}</div><div>${lineBreaks(s)}</div></div>`)
    .join('');
}

// ---------------------------------------------------------------------------
// Karteikarten (FlashcardFace in Views/FlashcardReviewView.swift)

export interface FlashcardHtmlColors {
  blueSoft: string;
  yellowSoft: string;
  yellowBorder: string;
  yellowText: string;
  explanationFill: string;
  border: string;
  secondary: string;
}

/** Formelkasten in eigener Farbe (LessonFormulaView auf getöntem Grund). */
function tintedFormula(formula: string, lang: Lang, fill: string, border: string): string {
  return formulaBox(formula, lang).replace(
    '<div class="formula-card">',
    `<div class="formula-card fc-formula" style="background:${fill};border-color:${border}">`,
  );
}

/** Vorderseite: Frage in Worten, darunter optional die Formel auf blauem Grund. */
export function flashcardQuestionHtml(card: { question: string; formula?: string }, lang: Lang, colors: FlashcardHtmlColors): string {
  const question = `<div class="fc-question">${richText(card.question)}</div>`;
  return card.formula ? question + tintedFormula(card.formula, lang, colors.blueSoft, 'transparent') : question;
}

const lightbulb = (color: string) =>
  `<svg class="fc-bulb" viewBox="0 0 24 24" aria-hidden="true"><path fill="${color}" d="M9 21h6v-1H9v1zm3-19a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2z"/></svg>`;

/**
 * Rückseite: Antwortformel auf gelbem Grund, Antwort in Worten und die aufklappbare Erklärung.
 * Antippen der Erklärung meldet `explain` (MathView onAction).
 */
export function flashcardAnswerHtml(
  card: { answerFormula?: string; answer?: string; explanation?: string },
  lang: Lang,
  colors: FlashcardHtmlColors,
  showExplanation: boolean,
): string {
  const parts: string[] = [];
  if (card.answerFormula) parts.push(tintedFormula(card.answerFormula, lang, colors.yellowSoft, colors.yellowBorder));
  if (card.answer) parts.push(`<div class="fc-answer">${richText(card.answer)}</div>`);
  if (card.explanation) {
    const title = lang === 'en' ? 'Explanation' : 'Erklärung';
    parts.push(
      `<div class="fc-expl" style="background:${colors.explanationFill};border-color:${colors.border}">` +
        `<div class="fc-expl-head" data-action="explain" role="button" aria-expanded="${showExplanation}">` +
        `${lightbulb(colors.yellowText)}<span class="fc-expl-title">${title}</span>` +
        `<span class="fc-chevron${showExplanation ? ' open' : ''}" style="border-color:${colors.secondary}"></span></div>` +
        (showExplanation ? `<div class="fc-expl-body">${richText(card.explanation)}</div>` : '') +
        '</div>',
    );
  }
  return parts.join('');
}
