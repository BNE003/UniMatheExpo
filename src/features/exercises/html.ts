/**
 * HTML der Übungen für den Formel-Renderer (ExerciseCard, ExerciseText in Views/ExercisesView.swift,
 * SolutionStepCard in Views/ExerciseDetailView.swift).
 *
 * iOS setzt jeden Text mit Formeln in eine eigene Web-Ansicht. Auf Android wäre das zu teuer: Hier liegen
 * alle Karten einer Stufe bzw. alle Lösungsschritte in einem gemeinsamen Dokument.
 * Ohne `colors` gelten die hellen Farben (Vorschau in tools/preview-math.ts).
 */
import type { Difficulty, Exercise, Lang } from '@/content/types';

import { difficultyLevel, difficultyTints } from './difficulty';
import { parseExerciseStep } from './steps';

export interface ExerciseHtmlColors {
  ink: string;
  secondary: string;
  card: string;
  border: string;
  shadow: string;
  accent: string;
  accentText: string;
  accentSoft: string;
  yellow: string;
  navy: string;
  difficulty: Record<Difficulty, string>;
}

const LIGHT: ExerciseHtmlColors = {
  ink: 'rgb(21, 23, 26)',
  secondary: 'rgb(96, 101, 110)',
  card: '#fff',
  border: 'rgb(229, 231, 236)',
  shadow: 'rgba(0, 0, 0, 0.06)',
  accent: 'rgb(46, 111, 224)',
  accentText: 'rgb(46, 111, 224)',
  accentSoft: 'rgb(232, 240, 253)',
  yellow: 'rgb(252, 225, 109)',
  navy: 'rgb(14, 24, 56)',
  difficulty: difficultyTints.light,
};

/** Auch von den nativen Bausteinen benutzt, damit jeder Text nur einmal vorkommt. */
export const exerciseLabels = {
  de: { points: 'Punkte', step: 'Schritt', easy: 'Leicht', medium: 'Mittel', hard: 'Schwer', examTypical: 'Klausurtypisch', video: 'Lösungsvideo' },
  en: { points: 'points', step: 'Step', easy: 'Easy', medium: 'Medium', hard: 'Hard', examTypical: 'Typical exam task', video: 'Video solution' },
} as const;

// ---------------------------------------------------------------------------
// Text

/** Auszeichnung, die in den Aufgaben vorkommt; jedes andere „<“ ist ein Kleinerzeichen. */
const LONE_LESS_THAN = /<(?!\/?(?:b|i|u|em|strong|sub|sup|br|p|div|span|ul|ol|li|table|thead|tbody|tr|th|td)(?:\s[^<>]*)?\/?>)/gi;

/** „$j<k$“ würde der Browser sonst als Tag `<k$…>` lesen und verschlucken. */
export const escapeLoneLessThan = (html: string) => html.replace(LONE_LESS_THAN, '&lt;');

/**
 * Hält Satzzeichen an der Formel davor, sonst rutscht ein Komma allein in die nächste Zeile
 * (ExerciseText.keepPunctuationWithMath). Abgesetzte Formeln bleiben, wie sie sind.
 */
function keepPunctuation(html: string): string {
  return html.replace(
    /(\$\$[\s\S]+?\$\$)|((?:\\\((?:(?!\\\)).)+\\\)|\$[^$]+\$)[.,;:!?)“”]+)|\\\((?:(?!\\\)).)+\\\)|\$[^$]+\$/g,
    (match, _display, withPunctuation) => (withPunctuation ? `<span class="nowrap">${match}</span>` : match),
  );
}

const inline = (text: string) => keepPunctuation(escapeLoneLessThan(text)).replaceAll('\n', '<br>');

/** Ohne Formeln und Auszeichnung reicht ein nativer Text. */
export const isPlainText = (text: string) => !/[$\\<]/.test(text);

/** Keine Formel und kein Element ist am Ende noch offen. */
function isBalanced(text: string): boolean {
  const rest = text.replace(/\$\$[\s\S]+?\$\$|\\\([\s\S]+?\\\)|\$[^$]+\$/g, '');
  return !/\$|\\\(/.test(rest) && (rest.match(/<\w/g)?.length ?? 0) === (rest.match(/<\//g)?.length ?? 0);
}

/**
 * Anfang einer langen Aufgabenstellung für die Listenkarte, die ohnehin nur etwa fünf Zeilen zeigt.
 * Geschnitten wird nur am Zeilenende, nie in einer Formel oder in einem Element.
 */
export function descriptionPreview(description: string, minLength = 600): string {
  const text = description.replaceAll('\n\n', '\n');
  for (let end = text.indexOf('\n', minLength); end >= 0; end = text.indexOf('\n', end + 1)) {
    const head = text.slice(0, end);
    if (isBalanced(head)) return head;
  }
  return text;
}

/** Für Bildschirmleser: Titel ohne TeX-Zeichen. */
const spoken = (text: string) => text.replace(/<[^>]*>|\$|\\[()]/g, '').replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

// ---------------------------------------------------------------------------
// Stile

function css(c: ExerciseHtmlColors): string {
  const px = (size: number) => `calc(${size}px * var(--font-scale))`;
  return `<style>
.xe{padding:0 16px 14px;color:${c.ink};letter-spacing:-.01em;line-height:1.5;overflow-wrap:break-word;hyphens:auto}
.xe mjx-container{color:inherit!important}
.xe mjx-container[display="true"]{margin:.4em 0!important;padding:5px 0;overflow-x:auto;overflow-y:hidden;max-width:100%}
.xe-text{display:flow-root;padding-bottom:1px}
.xe-card{background:${c.card};border:1px solid ${c.border};border-radius:24px;box-shadow:0 4px 10px ${c.shadow};padding:16px;margin-bottom:14px}
.xe-card:last-child{margin-bottom:0}
.xe-card[data-action]{cursor:pointer;transition:transform .15s ease-out}
.xe-card[data-action]:active{transform:scale(.98)}
.xe-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.xe-pill{display:inline-flex;align-items:center;gap:6px;min-height:28px;padding:0 10px;border-radius:14px;font-size:${px(13)};font-weight:700;white-space:nowrap}
.xe-pill svg{width:13px;height:13px;flex:none}
.xe-head{display:flex;align-items:flex-start;gap:12px}
.xe-num{flex:none;display:flex;align-items:center;justify-content:center;border-radius:50%;font-weight:700;letter-spacing:0}
.xe-title{flex:1;min-width:0;font-weight:700}
.xe-list .xe-num{width:32px;height:32px;font-size:15px;color:${c.accentText};background:${c.accentSoft}}
.xe-list .xe-title{font-size:${px(18)};padding-top:2px}
.xe-list .xe-card>*+*{margin-top:12px}
.xe-desc{max-height:${px(112)};overflow:hidden;font-size:${px(15.5)}}
/* Weiches Auslaufen nur bei gekürztem Text: 100 % ist die volle Höhe, sonst hat der Verlauf die Höhe 0. */
.xe-desc .xe-text{position:relative}
.xe-desc .xe-text::after{content:"";position:absolute;left:0;right:0;top:${px(67)};height:clamp(0px,calc((100% - ${px(112)}) * 999),${px(45)});background:linear-gradient(to bottom,transparent,${c.card})}
.xe-foot{display:flex;align-items:center;gap:10px}
.xe-bars{display:flex;align-items:flex-end;gap:2px}
.xe-bars i{width:4px;border-radius:2px;background:currentColor;opacity:.28}
.xe-bars i.on{opacity:1}
.xe-points{flex:1;min-width:0;color:${c.secondary};font-size:${px(13.5)};font-weight:600;white-space:nowrap}
.xe-start{display:flex;align-items:center;gap:6px;min-height:44px;margin-bottom:3px;padding:0 16px;border-radius:14px;background:${c.yellow};box-shadow:0 3px 0 ${c.navy};color:${c.navy};font-size:${px(15)};font-weight:700;white-space:nowrap}
.xe-start svg{width:15px;height:15px}
.xe-steps .xe-card{padding:18px}
.xe-steps .xe-num{width:28px;height:28px;font-size:14px;color:#fff;background:${c.accent}}
.xe-steps .xe-title{font-size:${px(17)};padding-top:1px}
.xe-steps .xe-body{margin-top:12px;font-size:${px(16)}}
.xe-steps .xe-last{border-color:${c.yellow};box-shadow:0 0 0 1px ${c.yellow},0 4px 10px ${c.shadow}}
.xe-last .xe-num{color:${c.navy};background:${c.yellow}}
.xe-new{animation:um-fade-up .25s ease-out}
</style>`;
}

// ---------------------------------------------------------------------------
// Bausteine

const CAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 13.2v4L12 21l7-3.8v-4L12 17l-7-3.8zM12 3 1 9l11 6 9-4.9V17h2V9L12 3z"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
const ARROW =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M4 12h16M13 5l7 7-7 7"/></svg>';

const pill = (content: string, color: string, background: string) =>
  `<span class="xe-pill" style="color:${color};background:${background}">${content}</span>`;

function difficultyPill(difficulty: Difficulty, lang: Lang, c: ExerciseHtmlColors): string {
  const bars = [1, 2, 3].map((n) => `<i${n <= difficultyLevel[difficulty] ? ' class="on"' : ''} style="height:${12 * (0.4 + 0.2 * n)}px"></i>`).join('');
  const color = c.difficulty[difficulty];
  return pill(`<span class="xe-bars">${bars}</span>${exerciseLabels[lang][difficulty]}`, color, `color-mix(in srgb,${color} 12%,transparent)`);
}

type CardExercise = Pick<Exercise, 'id' | 'title' | 'description' | 'difficulty' | 'points' | 'examTypical' | 'video'>;

/** Alle Aufgaben einer Stufe. Ein Tippen auf eine Karte meldet `open:<id>` (MathView.onAction). */
export function exerciseListHtml(exercises: readonly CardExercise[], lang: Lang, c: ExerciseHtmlColors = LIGHT): string {
  const l = exerciseLabels[lang];
  const cards = exercises.map((e, i) => {
    const badges = [
      e.examTypical && pill(CAP + l.examTypical, c.navy, c.yellow),
      e.video && pill(PLAY + l.video, c.accentText, c.accentSoft),
    ].filter(Boolean);
    const label = [`${i + 1}. ${spoken(e.title)}`, l[e.difficulty], `${e.points} ${l.points}`, e.examTypical && l.examTypical, e.video && l.video];
    return (
      `<div class="xe-card" data-action="open:${e.id}" role="button" tabindex="0" aria-label="${label.filter(Boolean).join(', ')}">` +
      (badges.length ? `<div class="xe-row">${badges.join('')}</div>` : '') +
      `<div class="xe-head"><span class="xe-num">${i + 1}</span><div class="xe-title">${inline(e.title)}</div></div>` +
      `<div class="xe-desc"><div class="xe-text">${inline(descriptionPreview(e.description))}</div></div>` +
      `<div class="xe-foot">${difficultyPill(e.difficulty, lang, c)}<span class="xe-points">${e.points} ${l.points}</span>` +
      `<span class="xe-start">Start${ARROW}</span></div></div>`
    );
  });
  return `<div class="xe xe-list">${css(c)}${cards.join('')}</div>`;
}

/** Einzelner Text mit Formeln (ExerciseText), z. B. die Aufgabenstellung; der Rahmen ist nativ. */
export function exerciseTextHtml(text: string, size: number, bold = false, c: ExerciseHtmlColors = LIGHT): string {
  const style = `padding:0;font-size:calc(${size}px * var(--font-scale));font-weight:${bold ? 700 : 400}`;
  return `<div class="xe" style="${style}">${css(c)}<div class="xe-text">${inline(text)}</div></div>`;
}

/** Titel und Aufgabenstellung in einem Dokument; nur für die Vorschau. */
export const exerciseDetailHtml = (title: string, description: string) =>
  exerciseTextHtml(title, 26, true) + exerciseTextHtml(description, 17);

/**
 * Aufgedeckte Lösungsschritte (SolutionStepCard). Der zuletzt aufgedeckte blendet ein, der letzte der
 * ganzen Lösung ist gelb umrandet: Er fasst zusammen, was man sich merkt.
 */
export function exerciseStepsHtml(steps: readonly string[], lang: Lang, shown = steps.length, c: ExerciseHtmlColors = LIGHT): string {
  if (shown <= 0) return '';
  const cards = steps.slice(0, shown).map((text, i) => {
    const step = parseExerciseStep(text);
    const label = `${exerciseLabels[lang].step} ${i + 1}`;
    const classes = ['xe-card', i === steps.length - 1 && 'xe-last', i === shown - 1 && 'xe-new'].filter(Boolean).join(' ');
    return (
      `<div class="${classes}"><div class="xe-head"><span class="xe-num" role="img" aria-label="${label}">${i + 1}</span>` +
      `<div class="xe-title" role="heading" aria-level="3">${step.title ? inline(step.title) : label}</div></div>` +
      (step.content ? `<div class="xe-body xe-text">${inline(step.content)}</div>` : '') +
      '</div>'
    );
  });
  return `<div class="xe xe-steps">${css(c)}${cards.join('')}</div>`;
}
