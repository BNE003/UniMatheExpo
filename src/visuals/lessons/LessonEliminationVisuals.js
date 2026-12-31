// Erzeugt mit `npm run port-visuals` aus LessonEliminationVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const GauBon_rows = rt.lazy(() => [[1, 1, 1, 8], [2, 3, 1, 13], [1, 2, 3, 17]]);
export function GauBon_goods() {
return [rt.text("Kaffee", "Coffee"), rt.text("Brezel", "Pretzel"), rt.text("Saft", "Juice")];
}
export const gauRoman = rt.lazy(() => ["I", "II", "III"]);
export function gauEquation(terms, right, digits = 1) {
let text = "";
$L2: for (const $i1 of rt.iter(terms)) {
if (!(true)) continue; let value = $i1[0]; let name = $i1[1]; if (!((Math.abs(value) > 1e-9))) continue;
let size = Math.abs(value);
let number = ((Math.abs((size - 1)) < 1e-9) ? "" : rt.seqNumber(size, digits));
let sign = ((value < 0) ? ((text === "") ? "−" : " − ") : ((text === "") ? "" : " + "));
(text = (text + ((sign + number) + name)));
}
return ((((text === "") ? "0" : text) + " = ") + rt.seqNumber(right, digits));
}
export const GauLegend = rt.struct("GauLegend", 'view', [{ n: "color" }, { n: "text" }], { body: (self) => GauLegend_body(self) });
export function GauLegend_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack(undefined, 7, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.capsule(), self.color), 18, 5);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.text), rt.appFont(15, "semibold"))), rt.color.ink), 1), 0.8);
return rt.v.block($__builder0, $__builder1);
})), "combine");
return $__builder0$2;
}
export function Ctx_gauLine(self, scale, a, b, c, color, width, dashed = false) {
if (!(((Math.abs(a) + Math.abs(b)) > 1e-9))) {
return;
}
let inner = self;
(inner = rt.ctx.clip(inner, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (scale.size.width - scale.left), ((scale.size.height - scale.bottom) + 4)))));
let from; let to;
if ((Math.abs(b) >= Math.abs(a))) {
let x0 = (scale.x.lowerBound - 1); let x1 = (scale.x.upperBound + 1);
from = SeqScale_point(scale, x0, ((c - (a * x0)) / b));
to = SeqScale_point(scale, x1, ((c - (a * x1)) / b));
} else {
let y0 = (scale.y.lowerBound - 1); let y1 = (scale.y.upperBound + 1);
from = SeqScale_point(scale, ((c - (b * y0)) / a), y0);
to = SeqScale_point(scale, ((c - (b * y1)) / a), y1);
}
Ctx_seqLine(inner, from, to, color, width, dashed);
}
export const GauReceiptsVisual = rt.struct("GauReceiptsVisual", 'view', [{ n: "coffee", w: 'State', d: () => 2.0 }, { n: "pretzel", w: 'State', d: () => 2.0 }, { n: "juice", w: 'State', d: () => 2.0 }], { body: (self) => GauReceiptsVisual_body(self) });
export function GauReceiptsVisual_total(self, row) {
return (((rt.seq.at(row, 0) * Math.trunc(self.coffee)) + (rt.seq.at(row, 1) * Math.trunc(self.pretzel))) + (rt.seq.at(row, 2) * Math.trunc(self.juice)));
}
export function GauReceiptsVisual_body(self) {
let fits = rt.seq.map(GauBon_rows(), (($0) => (GauReceiptsVisual_total(self, $0) === rt.seq.at($0, 3))));
let count = rt.seq.count(rt.seq.filter(fits, (($0$2) => $0$2)));
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$3 = rt.v.hstack(0, 8, (() => {
let $__builder0$2 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((index) => {
let $__builder0 = GauReceiptsVisual_receipt(self, index, rt.seq.at(fits, index));
return $__builder0;
}));
return $__builder0$2;
}));
let $__builder1 = GauReceiptsVisual_slider(self, 0, rt.binding(self, "coffee"));
let $__builder2 = GauReceiptsVisual_slider(self, 1, rt.binding(self, "pretzel"));
let $__builder3 = GauReceiptsVisual_slider(self, 2, rt.binding(self, "juice"));
let $__builder4 = SeqStatus(((count === 3) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), GauReceiptsVisual_status(self, count));
return rt.v.block($__builder0$3, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (count === 3), ((_u, now) => now));
return $__builder0$4;
}
export function GauReceiptsVisual_slider(self, index, value) {
return SeqSlider((rt.text("Preis ", "Price of ") + rt.seq.at(GauBon_goods(), index)), ("" + rt.int(Math.trunc(value.get())) + (" €")), value, new rt.Range(0, 8, true));
}
export function GauReceiptsVisual_receipt(self, index, fits) {
let row = rt.seq.at(GauBon_rows(), index);
return rt.v.a11yChildren(rt.v.overlay(rt.v.background(rt.v.flex(rt.v.padAll(rt.v.minScale(rt.v.lineLimit(rt.v.vstack(0, 5, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text((rt.text("Bon ", "Receipt ") + ("" + rt.int((index + 1))))), rt.appFont(14, "bold")), rt.color.ink);
let $__builder1 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((k) => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(rt.seq.at(row, k)) + (" × ") + rt.seq.at(GauBon_goods(), k))), rt.appFont(13, "medium")), rt.color.secondary);
return $__builder0$2;
}));
let $__builder2 = rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.alpha(rt.color.tertiary, 0.5)), undefined, 1);
let $__builder3 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(rt.seq.at(row, 3)) + (" €"))), rt.appFont(17, "bold")), rt.color.ink);
let $__builder4 = rt.v.color(rt.v.hstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.font(rt.v.icon((fits ? "checkmark.circle.fill" : "xmark.circle")), rt.systemFont(12, "bold"));
let $__builder1$2 = rt.v.tabular(rt.v.font(rt.v.text((rt.text("du: ", "you: ") + ("" + rt.int(GauReceiptsVisual_total(self, row)) + (" €")))), rt.appFont(13, "bold")));
return rt.v.block($__builder0$3, $__builder1$2);
})), (fits ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), 1), 0.75), 9), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(12), rt.color.headerTint)), rt.v.stroke(rt.v.rounded(12), (fits ? SeqColor_good() : rt.color.border), (fits ? 2 : 1))), "combine");
}
export function GauReceiptsVisual_status(self, count) {
$W2: { const $s1 = count;
if (rt.eq(3, $s1)) {
return rt.text("Alle drei Bons passen. Aber hast du gerechnet oder probiert? Und gibt es vielleicht noch andere Preise?", "All three receipts fit. But did you calculate or just try? And might there be other prices as well?");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Zwei Bons passen schon. Versuch den dritten zu treffen, ohne die anderen beiden zu verlieren.", "Two receipts fit already. Try to match the third without losing the other two.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Ein Bon passt. Sobald du an einem Preis drehst, ändern sich alle drei Summen.", "One receipt fits. As soon as you change one price, all three totals change.");
break $W2; }
{
return rt.text("Noch passt kein Bon. Mach zuerst Bon 1 passend.", "No receipt fits yet. Start by matching receipt 1.");
break $W2; }
}
}
export const GauLinesVisual = rt.struct("GauLinesVisual", 'view', [{ n: "a", w: 'State', d: () => (-1.0) }, { n: "c", w: 'State', d: () => 2.0 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => GauLinesVisual_body(self) });
export function GauLinesVisual_kind(self) {
return (!rt.eq(self.a, 2) ? 0 : (!rt.eq(self.c, 8) ? 1 : 2));
}
export function GauLinesVisual_body(self) {
let a = self.a; let c = self.c; let kind = GauLinesVisual_kind(self);
let y = ((a === 2) ? 0 : ((c - 8) / (a - 2)));
let x = (4 - y);
let visible = ((((x > (-1.01)) && (x < 7.01)) && (y > (-1.01))) && (y < 5.01));
let $__builder0$4 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(0, 5, (() => {
let $__builder0 = GauLegend(SeqColor_point(), "x + y = 4");
let $__builder1 = GauLegend(SeqColor_marker(), gauEquation([[2, "x"], [a, "y"]], c));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqPlot(230, rt.text("Zwei Geraden in der Ebene", "Two lines in the plane"), ((context, size) => {
let scale = SeqScale(new rt.Range((-1), 7, true), new rt.Range((-1), 5, true), size);
Ctx_seqAxes(context, scale, [0, 2, 4, 6], [0, 2, 4]);
Ctx_gauLine(context, scale, 1, 1, 4, SeqColor_point(), ((kind === 2) ? 8 : 3.5));
Ctx_gauLine(context, scale, 2, a, c, SeqColor_marker(), 3.5);
if ((kind === 0) && visible) {
Ctx_seqDot(context, SeqScale_point(scale, x, y), SeqColor_good(), 5.5, true);
}
}));
let $__builder2$2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$3 = GauLinesVisual_badge(self, 0, rt.text("ein Punkt", "one point"));
let $__builder1$3 = GauLinesVisual_badge(self, 1, rt.text("keiner", "none"));
let $__builder2 = GauLinesVisual_badge(self, 2, rt.text("unendlich viele", "infinitely many"));
return rt.v.block($__builder0$3, $__builder1$3, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Zahl a vor dem y", "Number a in front of y"), ("a = " + rt.seqNumber(a, 0)), rt.binding(self, "a"), new rt.Range((-2), 4, true));
let $__builder4 = SeqSlider(rt.text("Rechte Seite c", "Right-hand side c"), ("c = " + rt.seqNumber(c, 0)), rt.binding(self, "c"), new rt.Range(0, 12, true));
let $__builder5 = SeqStatus(((kind === 1) ? SeqStatus_Mood.bad : SeqStatus_Mood.good), GauLinesVisual_status(self, x, y, visible));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3, $__builder4, $__builder5);
})), kind, true, ((_u, now) => {
(($t1) => (self.found = $t1[0], $t1[1]))(rt.sets.insert(self.found, now));
})), "selection", kind);
return $__builder0$4;
}
export function GauLinesVisual_badge(self, index, text) {
let done = (rt.seq.contains(self.found, index) || (GauLinesVisual_kind(self) === index));
return rt.v.a11yTraits(rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.pad(rt.v.color(rt.v.hstack(undefined, 4, (() => {
let $__builder0 = rt.v.font(rt.v.icon((done ? "checkmark.circle.fill" : "circle")), rt.systemFont(12, "bold"));
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(text), rt.appFont(13, "semibold")), 1), 0.8);
return rt.v.block($__builder0, $__builder1);
})), (done ? SeqColor_good() : rt.color.secondary)), "horizontal", 9), "vertical", 6), rt.v.fill(rt.v.capsule(), ((GauLinesVisual_kind(self) === index) ? rt.alpha(SeqColor_good(), 0.16) : rt.color.background))), "combine"), (done ? "selected" : []));
}
export function GauLinesVisual_status(self, x, y, visible) {
$W2: { const $s1 = GauLinesVisual_kind(self);
if (rt.eq(1, $s1)) {
return rt.text("Gleiche Richtung, aber verschoben. Die Geraden treffen sich nie. Verändere jetzt nur c.", "Same direction, but shifted. The lines never meet. Now change only c.");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Die gelbe Gleichung ist genau das Doppelte der blauen. Jeder Punkt der Geraden ist eine Lösung.", "The yellow equation is exactly twice the blue one. Every point on the line is a solution.");
break $W2; }
{
let point = ("" + "(" + rt.seqNumber(x, 2) + ("; ") + rt.seqNumber(y, 2) + (")"));
let exact = (Math.abs((rt.round((100 * y)) - (100 * y))) < 1e-6);
return (((exact ? rt.text(("" + ("Genau ein gemeinsamer Punkt: ") + point + "."), ("" + ("Exactly one common point: ") + point + ".")) : rt.text(("" + ("Genau ein gemeinsamer Punkt, gerundet ") + point + "."), ("" + ("Exactly one common point, rounded ") + point + "."))) + (visible ? "" : rt.text(" Er liegt außerhalb des Bildes.", " It lies outside the picture."))) + rt.text(" Bei welchem a haben beide Geraden dieselbe Richtung?", " For which a do both lines have the same direction?"));
break $W2; }
}
}
export const GauTurnVisual = rt.struct("GauTurnVisual", 'view', [{ n: "factor", w: 'State', d: () => 0.0 }], { body: (self) => GauTurnVisual_body(self) });
export function GauTurnVisual_body(self) {
let factor = self.factor;
let a = (2 + factor); let b = (factor - 1); let c = (2 + (4 * factor));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(0, 5, (() => {
let $__builder0 = GauLegend(SeqColor_point(), "I:  x + y = 4");
let $__builder1 = GauLegend(SeqColor_marker(), (rt.text("neue II:  ", "new II:  ") + gauEquation([[a, "x"], [b, "y"]], c)));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqPlot(230, rt.text("Die Gerade der zweiten Zeile dreht sich um den Punkt 2, 2", "The line of the second row turns about the point 2, 2"), ((context, size) => {
let scale = SeqScale(new rt.Range((-1), 7, true), new rt.Range((-1), 5, true), size);
Ctx_seqAxes(context, scale, [0, 2, 4, 6], [0, 2, 4]);
if (!rt.eq(factor, 0)) {
Ctx_gauLine(context, scale, 2, (-1), 2, rt.color.tertiary, 2, true);
}
Ctx_gauLine(context, scale, 1, 1, 4, SeqColor_point(), 3.5);
Ctx_gauLine(context, scale, a, b, c, SeqColor_marker(), 3.5);
Ctx_seqDot(context, SeqScale_point(scale, 2, 2), SeqColor_good(), 5.5, true);
}));
let $__builder2 = SeqSlider(rt.text("Neue Zeile II = II + λ · I", "New row II = II + λ · I"), ("λ = " + rt.seqNumber(factor, 1)), rt.binding(self, "factor"), new rt.Range((-4), 4, true), 0.5);
let $__builder3 = SeqStatus((((factor === (-2)) || (factor === 1)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), GauTurnVisual_status(self));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
})), "success", ((factor === (-2)) || (factor === 1)), ((_u, now) => now));
return $__builder0$3;
}
export function GauTurnVisual_status(self) {
$W2: { const $s1 = self.factor;
if (rt.eq(0, $s1)) {
return rt.text("Noch ist Zeile II unverändert: 2x − y = 2. Schiebe λ und achte auf den grünen Punkt.", "Row II is still unchanged: 2x − y = 2. Move λ and watch the green point.");
break $W2; }
if (rt.eq((-2), $s1)) {
return rt.text("Das x ist verschwunden, die Gerade liegt waagerecht. Aus −3y = −6 liest du y = 2 ab. Suche jetzt noch die senkrechte Lage.", "The x has vanished, the line is horizontal. From −3y = −6 you read off y = 2. Now find the vertical position.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Das y ist verschwunden, die Gerade steht senkrecht. Aus 3x = 6 liest du x = 2 ab.", "The y has vanished, the line is vertical. From 3x = 6 you read off x = 2.");
break $W2; }
{
return rt.text("Neue Gleichung, neue Gerade, aber derselbe Schnittpunkt (2, 2). Die gestrichelte Linie war die alte Zeile II.", "A new equation, a new line, but the same intersection (2, 2). The dashed line was the old row II.");
break $W2; }
}
}
export const GauEliminateVisual = rt.struct("GauEliminateVisual", 'view', [{ n: "stage", w: 'State', d: () => 0 }, { n: "factor", w: 'State', d: () => 0.0 }, { n: "source", w: 'State', d: () => 0 }, { n: "solved", w: 'State', d: () => 0 }], { body: (self) => GauEliminateVisual_body(self) });
export const GauEliminateVisual_targets = rt.lazy(() => [[1, 0], [2, 0], [2, 1]]);
export function GauEliminateVisual_rows(self) {
let result = GauBon_rows();
if ((self.stage > 0)) {
result = rt.setAt(result, 1, [0, 1, (-1), (-3)]);
}
if ((self.stage > 1)) {
result = rt.setAt(result, 2, [0, 1, 2, 9]);
}
if ((self.stage > 2)) {
result = rt.setAt(result, 2, [0, 0, 3, 12]);
}
return result;
}
export function GauEliminateVisual_body(self) {
let done = (self.stage === 3);
let target = rt.seq.at(GauEliminateVisual_targets(), Math.min(self.stage, 2));
let from = ((self.stage === 2) ? self.source : 0);
let shown = GauEliminateVisual_preview(self, target[0], from);
let zero = ((!done) && (rt.seq.at(rt.seq.at(shown, target[0]), target[1]) === 0));
let spoiled = (((!done) && (self.stage === 2)) && (rt.seq.at(rt.seq.at(shown, 2), 0) !== 0));
let $__builder0$4 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text((done ? rt.text("Fertig ist die Treppe. Jetzt von unten nach oben lesen.", "The staircase is finished. Now read from bottom to top.") : rt.text(("" + ("Schritt ") + rt.int((self.stage + 1)) + (" von 3: Mach die markierte Zahl zu 0.")), ("" + ("Step ") + rt.int((self.stage + 1)) + (" of 3: turn the marked number into 0."))))), rt.appFont(15, "semibold")), rt.color.ink), false, true);
let $__builder1 = GauEliminateVisual_matrix(self, shown, (done ? ((self.solved > 0) ? (3 - self.solved) : (-1)) : target[0]), (done ? null : target), zero);
let $__builder2;
if (done) {
let $__builder3;
if ((self.solved < 3)) {
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text(("" + ("Zeile ") + rt.seq.at(gauRoman(), (2 - self.solved)) + (" lesen")), ("" + ("Read row ") + rt.seq.at(gauRoman(), (2 - self.solved)))), "arrow.up", undefined, (() => self.solved = Math.min((self.solved + 1), 3)));
let $__builder1$2 = SeqResetButton((() => GauEliminateVisual_reset(self)));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqButton(rt.text("Noch einmal", "Start over"), "arrow.counterclockwise", undefined, (() => GauEliminateVisual_reset(self)));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
let $__builder8 = $__builder3;
$__builder2 = rt.v.either(0, $__builder8);
} else {
let $__builder9 = null;
if ((self.stage === 2)) {
let $__builder10 = SeqChips([rt.text("mit Zeile I", "with row I"), rt.text("mit Zeile II", "with row II")], rt.binding(self, "source"));
let $__builder11 = $__builder10;
$__builder9 = rt.v.maybe($__builder11);
} else {
$__builder9 = rt.v.maybe(null);
}
let $__builder12 = SeqSlider((((rt.text("Zeile ", "Row ") + ("" + rt.seq.at(gauRoman(), target[0]) + (" + λ · "))) + rt.text("Zeile ", "row ")) + rt.seq.at(gauRoman(), from)), ("λ = " + rt.seqNumber(self.factor, 0)), rt.binding(self, "factor"), new rt.Range((-3), 3, true));
let $__builder13 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Übernehmen", "Apply"), "checkmark", (zero && (!spoiled)), (() => GauEliminateVisual_advance(self)));
let $__builder1$3 = null;
if ((self.stage > 0)) {
let $__builder2$2 = SeqResetButton((() => GauEliminateVisual_reset(self)));
let $__builder3$2 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder14 = rt.v.block($__builder9, $__builder12, $__builder13);
$__builder2 = rt.v.either(1, $__builder14);
}
let $__builder15 = SeqStatus((done ? ((self.solved === 3) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral) : (spoiled ? SeqStatus_Mood.bad : (zero ? SeqStatus_Mood.good : SeqStatus_Mood.neutral))), (done ? GauEliminateVisual_readingText(self) : GauEliminateVisual_stepText(self, rt.seq.at(shown, target[0]), target, zero, spoiled)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder15);
})), "success", (zero && (!spoiled)), ((_u, now) => now)), "light", (self.stage + self.solved));
return $__builder0$4;
}
export function GauEliminateVisual_reset(self) {
self.stage = 0;
self.factor = 0;
self.source = 0;
self.solved = 0;
}
export function GauEliminateVisual_advance(self) {
if (!((self.stage < 3))) {
return;
}
let target = rt.seq.at(GauEliminateVisual_targets(), self.stage);
let next = rt.seq.at(GauEliminateVisual_preview(self, target[0], ((self.stage === 2) ? self.source : 0)), target[0]);
if (!((rt.seq.at(next, target[1]) === 0) && (rt.seq.at(next, 0) === 0))) {
return;
}
(self.stage = (self.stage + 1));
self.factor = 0;
}
export function GauEliminateVisual_preview(self, row, from) {
let result = GauEliminateVisual_rows(self);
if (!((self.stage < 3))) {
return result;
}
let f = Math.trunc(self.factor);
result = rt.setAt(result, row, rt.seq.map(rt.seq.zip(rt.seq.at(GauEliminateVisual_rows(self), row), rt.seq.at(GauEliminateVisual_rows(self), from)), (($0, $1) => ($0 + (f * $1)))));
return result;
}
export function GauEliminateVisual_matrix(self, values, activeRow, target, zero) {
return rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.pad(rt.v.hstack(undefined, 0, (() => {
let $__builder0 = rt.v.frame(rt.color.clear, 34, 1);
let $__builder1 = rt.v.each(["x", "y", "z", "€"], (($k1) => $k1), ((name) => {
let $__builder0$2 = rt.v.flex(rt.v.color(rt.v.font(rt.v.text(name), rt.appFont(13, "semibold")), rt.color.secondary), undefined, undefined, Infinity);
return $__builder0$2;
}));
return rt.v.block($__builder0, $__builder1);
})), "horizontal", 8);
let $__builder1$2 = rt.v.each(new rt.Range(0, 3, false), (($k2) => $k2), ((r) => {
let $__builder0$4 = GauEliminateVisual_row(self, rt.seq.at(values, r), r, (r === activeRow), (rt.eq(rt.opt(target, ($o3) => $o3[0]), r) ? rt.opt(target, ($o4) => $o4[1]) : null), zero);
return $__builder0$4;
}));
return rt.v.block($__builder0$3, $__builder1$2);
})), 10), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
}
export function GauEliminateVisual_row(self, values, index, active, targetCol, zero) {
let spoken = rt.seq.joined(rt.seq.map(values, (($0) => rt.seqNumber($0, 0))), ", ");
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.hstack(undefined, 0, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(gauRoman(), index)), rt.appFont(14, "bold")), rt.color.secondary), 34, undefined, rt.al.leading);
let $__builder1 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((c) => {
let $__builder0$2 = GauEliminateVisual_cell(self, rt.seq.at(values, c), (rt.eq(c, targetCol) ? (zero ? SeqColor_good() : SeqColor_bad()) : null), (c === 3));
return $__builder0$2;
}));
return rt.v.block($__builder0, $__builder1);
})), "horizontal", 8), rt.v.fill(rt.v.rounded(10), (active ? rt.alpha(SeqColor_marker(), 0.28) : rt.color.clear))), "ignore"), (((rt.text("Zeile ", "Row ") + rt.seq.at(gauRoman(), index)) + ": ") + spoken));
}
export function GauEliminateVisual_cell(self, value, mark, line) {
return rt.v.overlayOf(rt.v.overlayOf(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value, 0)), rt.appFont(19, "bold"))), (mark ?? rt.color.ink)), undefined, undefined, Infinity, 36), undefined, (() => {
let $__builder0 = null;
{ let $c1, mark$2; if (($c1 = mark, true) && $c1 != null && (mark$2 = $c1, true)) {
let $__builder1 = rt.v.frame(rt.v.stroke(rt.v.rounded(9), mark$2, 2), 46, 32);
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
} }
return $__builder0;
})), rt.al.leading, (() => {
let $__builder0$2 = null;
if (line) {
let $__builder1$2 = rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.color.tertiary), 1.5);
let $__builder2$2 = $__builder1$2;
$__builder0$2 = rt.v.maybe($__builder2$2);
} else {
$__builder0$2 = rt.v.maybe(null);
}
return $__builder0$2;
}));
}
export function GauEliminateVisual_stepText(self, row, target, zero, spoiled) {
let equation = gauEquation([[rt.seq.at(row, 0), "x"], [rt.seq.at(row, 1), "y"], [rt.seq.at(row, 2), "z"]], rt.seq.at(row, 3));
if (spoiled) {
return (zero ? rt.text(("" + ("Das y ist weg, aber dafür ist das x wieder da: ") + equation + (". Nimm die Zeile, in der vorn schon eine 0 steht.")), ("" + ("The y is gone, but the x is back: ") + equation + (". Use the row that already starts with a 0."))) : rt.text(("" + ("Zeile I bringt das x zurück: ") + equation + (". Nimm die Zeile, in der vorn schon eine 0 steht.")), ("" + ("Row I brings the x back: ") + equation + (". Use the row that already starts with a 0."))));
}
if (zero) {
return rt.text(("" + ("Geschafft. Die Zeile heißt jetzt ") + equation + "."), ("" + ("Done. The row now reads ") + equation + "."));
}
if ((self.factor === 0)) {
return rt.text("Welches Vielfache musst du addieren? Bei einem negativen λ wird abgezogen.", "Which multiple do you have to add? A negative λ means subtracting.");
}
return rt.text(("" + ("Erlaubt ist das, aber es hilft noch nicht. An der markierten Stelle steht ") + rt.seqNumber(rt.seq.at(row, target[1]), 0) + (" und keine 0.")), ("" + ("This is allowed, but it does not help yet. The marked entry is ") + rt.seqNumber(rt.seq.at(row, target[1]), 0) + (", not 0.")));
}
export function GauEliminateVisual_readingText(self) {
$W2: { const $s1 = self.solved;
if (rt.eq(1, $s1)) {
return rt.text("3z = 12, also z = 4.", "3z = 12, so z = 4.");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("y − 4 = −3, also y = 1.", "y − 4 = −3, so y = 1.");
break $W2; }
if (rt.eq(3, $s1)) {
return rt.text("x + 1 + 4 = 8, also x = 3. Kaffee 3 €, Brezel 1 €, Saft 4 €, ganz ohne Raten.", "x + 1 + 4 = 8, so x = 3. Coffee €3, pretzel €1, juice €4, without any guessing.");
break $W2; }
{
return rt.text("In Zeile III steht nur noch eine Unbekannte. Fang dort an.", "Row III contains only one unknown. Start there.");
break $W2; }
}
}
export const GauThirdVisual = rt.struct("GauThirdVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "juice", w: 'State', d: () => 3.0 }], { body: (self) => GauThirdVisual_body(self) });
export const GauThirdVisual_totals = rt.lazy(() => [17, 21, 22]);
export function GauThirdVisual_cost(self, z) {
let x = (11 - (2 * z)); let y = (z - 3);
return ((self.choice === 0) ? ((x + (2 * y)) + (3 * z)) : (((3 * x) + (4 * y)) + (2 * z)));
}
export function GauThirdVisual_euro(self, value) {
return (rt.seqNumber(value, 2, true) + " €");
}
export function GauThirdVisual_body(self) {
let total = rt.seq.at(GauThirdVisual_totals(), self.choice);
let now = GauThirdVisual_cost(self, self.juice);
let fits = (Math.abs((now - total)) < 1e-9);
let ends = [GauThirdVisual_cost(self, 3), GauThirdVisual_cost(self, 5.5)];
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Welcher dritte Bon liegt auf dem Tisch?", "Which third receipt is on the table?")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips(rt.seq.map(GauThirdVisual_totals(), (($0) => rt.text(("" + rt.seqNumber($0, 0) + (" €")), ("" + ("€") + rt.seqNumber($0, 0))))), rt.binding(self, "choice"));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(((self.choice === 0) ? rt.text("1 Kaffee, 2 Brezeln, 3 Säfte", "1 coffee, 2 pretzels, 3 juices") : rt.text("3 Kaffee, 4 Brezeln, 2 Säfte", "3 coffees, 4 pretzels, 2 juices"))), rt.appFont(15, "semibold")), rt.color.ink);
let $__builder3 = rt.v.vstack(0, 5, (() => {
let $__builder0$2 = GauLegend(SeqColor_point(), (rt.text("Die Waren kosten ", "The goods cost ") + GauThirdVisual_euro(self, now)));
let $__builder1$2 = GauLegend(SeqColor_good(), (rt.text("Auf dem Bon stehen ", "The receipt says ") + GauThirdVisual_euro(self, total)));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = GauThirdVisual_plot(self, total, now, ends, self.juice, self.choice, fits);
let $__builder5 = SeqSlider(rt.text("Saftpreis z", "Juice price z"), GauThirdVisual_euro(self, self.juice), rt.binding(self, "juice"), new rt.Range(3, 5.5, true), 0.25);
let $__builder6 = rt.v.fixed(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(GauThirdVisual_prices(self)), rt.appFont(14, "medium"))), rt.color.secondary), false, true);
let $__builder7 = SeqStatus((fits ? SeqStatus_Mood.good : SeqStatus_Mood.bad), GauThirdVisual_status(self, now, fits));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6, $__builder7);
})), "success", fits, ((_u, now$2) => now$2));
return $__builder0$3;
}
export function GauThirdVisual_prices(self) {
let coffee = GauThirdVisual_euro(self, (11 - (2 * self.juice))); let pretzel = GauThirdVisual_euro(self, (self.juice - 3));
return rt.text(("" + ("Dann kostet ein Kaffee ") + coffee + (" und eine Brezel ") + pretzel + "."), ("" + ("Then a coffee costs ") + coffee + (" and a pretzel ") + pretzel + "."));
}
export function GauThirdVisual_plot(self, total, now, ends, juice, choice, fits) {
return SeqPlot(undefined, rt.text("Kosten der Waren auf dem dritten Bon in Abhängigkeit vom Saftpreis", "Cost of the goods on the third receipt depending on the juice price"), ((context, size) => {
let scale = SeqScale(new rt.Range(2.9, 5.6, true), new rt.Range(12, 25, true), size);
Ctx_seqAxes(context, scale, [3, 4, 5], [15, 20]);
Ctx_seqLine(context, SeqScale_point(scale, 3, ends[0]), SeqScale_point(scale, 5.5, ends[1]), SeqColor_point(), ((choice === 1) ? 8 : 3.5));
Ctx_seqLine(context, SeqScale_point(scale, 2.9, total), SeqScale_point(scale, 5.6, total), SeqColor_good(), 2.5, true);
let dot = SeqScale_point(scale, juice, now);
Ctx_seqLine(context, rt.point(dot.x, SeqScale_y_2(scale, 12)), dot, SeqColor_marker(), 3);
Ctx_seqDot(context, dot, (fits ? SeqColor_good() : SeqColor_bad()), 5.5, true);
}));
}
export function GauThirdVisual_status(self, now, fits) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return (fits ? rt.text("Passt. Die Linien treffen sich nur hier, bei 4 €. Dieser Bon legt alle Preise fest.", "It fits. The lines meet only here, at €4. This receipt determines all prices.") : rt.text(("" + ("Die Waren würden ") + GauThirdVisual_euro(self, now) + (" kosten, auf dem Bon stehen aber 17 €. Schiebe weiter.")), ("" + ("The goods would cost ") + GauThirdVisual_euro(self, now) + (", but the receipt says €17. Keep moving."))));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Passt, und zwar bei jedem Saftpreis. Dieser Bon sagt nichts, was die ersten beiden nicht schon sagen.", "It fits, and it does so for every juice price. This receipt says nothing the first two did not already say.");
break $W2; }
{
return rt.text("Die Waren kosten immer 21 €, nie 22 €. Die Linien sind parallel, kein Preis passt.", "The goods always cost €21, never €22. The lines are parallel, no price fits.");
break $W2; }
}
}
export const GauParamVisual = rt.struct("GauParamVisual", 'view', [{ n: "a", w: 'State', d: () => 0.0 }], { body: (self) => GauParamVisual_body(self) });
export function GauParamVisual_body(self) {
let a = self.a;
let left = ((a * a) - 4); let right = (a - 2);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(0, 5, (() => {
let $__builder0 = GauLegend(SeqColor_point(), (rt.text("links:  a² − 4 = ", "left:  a² − 4 = ") + rt.seqNumber(left, 2)));
let $__builder1 = GauLegend(SeqColor_good(), (rt.text("rechts:  a − 2 = ", "right:  a − 2 = ") + rt.seqNumber(right, 2)));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqPlot(230, rt.text("Parabel a Quadrat minus 4 und Gerade a minus 2", "Parabola a squared minus 4 and line a minus 2"), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.3), 3.3, true), new rt.Range((-6.5), 6.5, true), size);
Ctx_seqAxes(context, scale, [(-3), (-2), (-1), 0, 1, 2, 3], [(-4), 0, 4]);
Ctx_seqLine(context, SeqScale_point(scale, (-3.3), 0), SeqScale_point(scale, 3.3, 0), rt.color.tertiary, 2);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, a), 6), rt.point(SeqScale_x_2(scale, a), (size.height - 20)), SeqColor_marker(), 4);
let curve = rt.paths.empty();
let xs = rt.seq.map(rt.seq.stride((-3.2), 3.2, 0.1, true), (($0) => $0));
(curve = rt.paths.lines(curve, rt.seq.map(xs, (($0$2) => SeqScale_point(scale, $0$2, (($0$2 * $0$2) - 4))))));
rt.ctx.stroke(context, curve, SeqColor_point(), 3);
Ctx_seqLine(context, SeqScale_point(scale, (-3.3), (-5.3)), SeqScale_point(scale, 3.3, 1.3), SeqColor_good(), 3);
Ctx_seqDot(context, SeqScale_point(scale, a, left), SeqColor_point(), 5, (Math.abs(left) < 1e-9));
Ctx_seqDot(context, SeqScale_point(scale, a, right), SeqColor_good(), 5);
}));
let $__builder2 = SeqSlider(rt.text("Parameter a", "Parameter a"), ("a = " + rt.seqNumber(a, 1)), rt.binding(self, "a"), new rt.Range((-3), 3, true), 0.5);
let $__builder3 = SeqStatus(((a === 2) ? SeqStatus_Mood.good : ((a === (-2)) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), GauParamVisual_status(self, left, right));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
})), "selection", (Math.abs(left) < 1e-9));
return $__builder0$3;
}
export function GauParamVisual_status(self, left, right) {
if ((self.a === 2)) {
return rt.text("Beide Seiten sind 0. Die Zeile heißt 0 = 0, also ist z frei: unendlich viele Lösungen.", "Both sides are 0. The row reads 0 = 0, so z is free: infinitely many solutions.");
}
if ((self.a === (-2))) {
return rt.text("Links steht 0, rechts −4. Die Zeile heißt 0 = −4: keine Lösung.", "The left side is 0, the right side is −4. The row reads 0 = −4: no solution.");
}
let equation = gauEquation([[left, "z"]], right, 2);
return rt.text(("" + ("Links steht keine 0, also darfst du teilen. Die Zeile ") + equation + (" hat genau eine Lösung: z = ") + GauParamVisual_result(self) + "."), ("" + ("The left side is not 0, so you may divide. The row ") + equation + (" has exactly one solution: z = ") + GauParamVisual_result(self) + "."));
}
export function GauParamVisual_result(self) {
let doubled = (Math.trunc(rt.round((2 * self.a))) + 4);
let sign = ((doubled < 0) ? "−" : "");
let d = Math.abs(doubled);
if ((d === 1)) {
return (sign + "2");
}
if ((d === 2)) {
return (sign + "1");
}
return (((d % 2) === 0) ? ("" + sign + ("1/") + rt.int(Math.trunc(d / 2))) : ("" + sign + ("2/") + rt.int(d)));
}
