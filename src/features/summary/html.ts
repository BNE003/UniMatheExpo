/**
 * Setzt die Inhalte der Zusammenfassungen in das Aussehen der App (SummaryHTML in Views/TopicDetailView.swift):
 * eine Karte je Abschnitt, Formeln in eigenen Feldern, wichtige Aussagen auf blauem Grund.
 *
 * Eigene Klasse `sum`, damit die Regeln für `.summary` in renderer.css (Matrixrechner) nicht mitwirken.
 */
import type { Lang } from '@/content/types';
import { escapeLoneLessThan } from '@/features/exercises/html';
import type { ColorSchemeName } from '@/theme/tokens';

import { summaryCss } from './palette';

function css(scheme: ColorSchemeName): string {
  const c = summaryCss[scheme];
  const boxes = (suffix: string) => ['.important-set', '.operation', '.relation', 'blockquote'].map((box) => `.sum ${box}${suffix}`).join(',');
  return `<style>
.sum{color:${c.text};font-size:calc(16px * var(--font-scale));line-height:1.55;letter-spacing:-.01em;overflow-wrap:break-word;hyphens:auto;hyphenate-limit-chars:9 5 4}
.sum mjx-container{color:inherit!important}
.sum h1{display:none}
.sum .content-container,.sum .summary{overflow-wrap:break-word;word-break:normal;padding:0}
.sum .section{background:${c.card};border:1px solid ${c.line};border-radius:20px;box-shadow:none;padding:18px 16px;margin-bottom:12px}
.sum .section>:last-child{margin-bottom:0}
.sum h2{display:flex;align-items:flex-start;gap:11px;font-size:1.25em;font-weight:700;line-height:1.3;letter-spacing:-.02em;margin:0 0 14px}
.sum h2>span:last-child{min-width:0}
.sum h2 .num{flex:none;min-width:1.75em;height:1.75em;padding:0 .4em;line-height:1.75em;border-radius:9px;background:#3565D4;color:#fff;font-size:.8em;letter-spacing:0;text-align:center}
.sum h3{font-size:1.05em;font-weight:700;line-height:1.35;margin:16px 0 6px}
.sum h4{font-size:1em;font-weight:600;margin:12px 0 4px}
.sum p{font-size:1em;margin:0 0 10px}
.sum strong{font-weight:600}
.sum h3 strong{font-weight:700}
.sum ul,.sum ol{list-style:none;margin:0 0 10px;padding:0}
.sum ol{counter-reset:item}
.sum li{position:relative;font-size:1em;margin-bottom:7px;padding-left:20px;text-indent:0!important;overflow-x:hidden}
.sum li::before{content:"";position:absolute;left:3px;top:.58em;width:6px;height:6px;border-radius:3px;background:${c.primary}}
.sum ol>li{counter-increment:item;padding-left:26px}
.sum ol>li::before{content:counter(item) ".";left:0;top:0;width:auto;height:auto;background:none;color:${c.primary};font-weight:700}
.sum .math-block{display:block;text-align:center;background:${c.formula};border-radius:12px;padding:12px 10px;margin:10px 0 12px}
.sum mjx-container[display="true"],.sum .math-block{overflow-x:auto;overflow-y:hidden;max-width:100%}
.sum .math-block mjx-container[display="true"]{margin:0!important}
${boxes('')}{background:${c.box};border:none;border-radius:14px;padding:14px;margin:12px 0}
${boxes(' h3')}{color:${c.primary};margin:0 0 8px}
${boxes(' .math-block')}{background:${c.formulaInBox}}
${boxes('>:last-child')},.sum .important-set>div>:last-child{margin-bottom:0}
.sum .venn-diagram{width:100%;max-width:300px;margin:8px auto;text-align:center}
.sum .venn-diagram svg{width:100%;height:auto;margin-bottom:8px}
.sum .diagram-caption{font-size:.9em;color:var(--muted-text-color);text-align:center;margin-top:8px}
</style>`;
}

export function topicSummaryHtml(html: string, lang: Lang, scheme: ColorSchemeName): string {
  // „1. Worum es geht“ → Nummer als blaues Feld vor der Überschrift.
  const body = html.replace(/<h2>\s*(\d+)\.\s*(.*?)<\/h2>/g, '<h2><span class="num">$1</span><span>$2</span></h2>');
  return `<div class="sum" lang="${lang}">${css(scheme)}${escapeSummary(body)}</div>`;
}

/** Zusammenfassungen enthalten mehr Elemente als Aufgaben; nur „<“ direkt vor einem Buchstaben einer Formel stört. */
const escapeSummary = (html: string) =>
  html.replace(/\$\$[\s\S]+?\$\$|\\\([\s\S]+?\\\)|\\\[[\s\S]+?\\\]/g, escapeLoneLessThan);
