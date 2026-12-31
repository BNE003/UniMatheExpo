// Erzeugt mit `npm run port-visuals` aus LessonTermAlgebraVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function termNumber(value) {
return rt.seqNumber(value, 2);
}
export function termTail(value) {
return ((value === 0) ? "" : ((value > 0) ? ("" + (" + ") + rt.int(value)) : ("" + (" − ") + rt.int((-value)))));
}
export const TermStep = rt.struct("TermStep", 'plain', [{ n: "text" }, { n: "value" }]);
export const TermTrickBoard = rt.struct("TermTrickBoard", 'view', [{ n: "steps" }, { n: "shown" }], { body: (self) => TermTrickBoard_body(self) });
export function TermTrickBoard_body(self) {
let $__builder0$4 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(self.steps), (($k1) => $k1), ((index) => {
let isDone = (index <= self.shown);
let isLast = (index === (rt.seq.count(self.steps) - 1));
let $__builder0$2 = rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.pad(rt.v.hstack(undefined, 10, (() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(self.steps, index).text), rt.appFont(15, "semibold")), (isDone ? rt.color.ink : rt.color.tertiary)), false, true);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((isDone ? TermTrickBoard_value(self, index) : "?")), rt.appFont(17, "bold"))), TermTrickBoard_color(self, index, isDone, isLast));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "horizontal", 12), undefined, undefined, undefined, 38), rt.v.fill(rt.v.rounded(11), ((index === self.shown) ? rt.color.accentSoft : rt.color.background))), "combine");
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
}
export function TermTrickBoard_value(self, index) {
let $c1, value; if (!(($c1 = rt.seq.at(self.steps, index).value, true) && $c1 != null && (value = $c1, true))) {
return rt.text("geht nicht", "impossible");
}
return termNumber(value);
}
export function TermTrickBoard_color(self, index, isDone, isLast) {
if (!(isDone)) {
return rt.color.tertiary;
}
if (!(!rt.eq(rt.seq.at(self.steps, index).value, null))) {
return SeqColor_bad();
}
return (isLast ? SeqColor_good() : ((index === 0) ? SeqColor_point() : rt.color.ink));
}
export function Ctx_termTile(self, rect, color, text = "", size = 13, strong = false) {
if (!((rect.width > 0.5) && (rect.height > 0.5))) {
return;
}
let path = rt.paths.rounded(rt.paths.empty(), rt.rects.inset(rect, 0.75, 0.75), 2.5);
rt.ctx.fill(self, path, rt.alpha(color, (strong ? 0.75 : 0.3)));
rt.ctx.stroke(self, path, color, 1.2);
if ((!(text === ""))) {
Ctx_seqLabel(self, text, rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, rt.color.ink, size, true);
}
}
export function Ctx_termHole(self, rect) {
let path = rt.paths.rounded(rt.paths.empty(), rt.rects.inset(rect, 1, 1), 2.5);
rt.ctx.fill(self, path, rt.alpha(SeqColor_bad(), 0.1));
rt.ctx.stroke(self, path, SeqColor_bad(), rt.strokeStyle(1.2, undefined, undefined, undefined, [3, 2.5]));
}
export function Ctx_termMosaic(self, size, right, below, units, isFull) {
let x = 74;
let u = 15;
let origin = rt.point(40, 30);
let slots = (right * below);
Ctx_termTile(self, rt.rect(origin.x, origin.y, x, x), SeqColor_point(), "x²", 17);
$L1: for (const i of rt.iter(new rt.Range(0, Math.max(right, 0), false))) {

Ctx_termTile(self, rt.rect(((origin.x + x) + (i * u)), origin.y, u, x), SeqColor_point(), "x", 11);
}
$L2: for (const i$2 of rt.iter(new rt.Range(0, Math.max(below, 0), false))) {

Ctx_termTile(self, rt.rect(origin.x, ((origin.y + x) + (i$2 * u)), x, u), SeqColor_point(), "x", 11);
}
$L3: for (const k of rt.iter(new rt.Range(0, Math.max(slots, 0), false))) {

let column = (k % right);
let row = Math.trunc(k / right);
let cell = rt.rect(((origin.x + x) + (column * u)), ((origin.y + x) + (row * u)), u, u);
if ((k < units)) {
Ctx_termTile(self, cell, (isFull ? SeqColor_good() : SeqColor_point()), undefined, undefined, true);
} else {
Ctx_termHole(self, cell);
}
}
let rest = Math.max(0, (units - slots));
if ((rest > 0)) {
let left = ((size.width - (6 * u)) - 10);
let top = ((origin.y + x) + 22);
Ctx_seqLabel(self, rt.text(("" + ("übrig: ") + rt.int(rest)), ("" + ("left over: ") + rt.int(rest))), rt.point(left, (top - 12)), rt.unit.leading, SeqColor_bad(), 13, true);
$L4: for (const k$2 of rt.iter(new rt.Range(0, rest, false))) {

Ctx_termTile(self, rt.rect((left + ((k$2 % 6) * u)), (top + (Math.trunc(k$2 / 6) * u)), u, u), SeqColor_bad(), undefined, undefined, true);
}
}
Ctx_seqLabel(self, "x", rt.point((origin.x + (x / 2)), (origin.y - 14)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(self, "x", rt.point((origin.x - 16), (origin.y + (x / 2))), undefined, SeqColor_point(), 15, true);
if ((right > 0)) {
Ctx_seqLabel(self, ("" + rt.int(right)), rt.point(((origin.x + x) + ((right * u) / 2)), (origin.y - 14)), undefined, rt.color.ink, 15, true);
}
if ((below > 0)) {
Ctx_seqLabel(self, ("" + rt.int(below)), rt.point((origin.x - 16), ((origin.y + x) + ((below * u) / 2))), undefined, rt.color.ink, 15, true);
}
}
export const TermTrickVisual = rt.struct("TermTrickVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "shown", w: 'State', d: () => 0 }, { n: "tried", w: 'State', d: () => rt.set([]) }], { body: (self) => TermTrickVisual_body(self) });
export const TermTrickVisual_numbers = rt.lazy(() => [3, 8, (-4), 0.5, 100]);
export function TermTrickVisual_body(self) {
let x = rt.seq.at(TermTrickVisual_numbers(), Math.min(self.choice, (rt.seq.count(TermTrickVisual_numbers()) - 1)));
let steps = [TermStep(rt.text("Denk dir eine Zahl", "Think of a number"), x), TermStep(rt.text("Verdopple sie", "Double it"), (2 * x)), TermStep(rt.text("Addiere 10", "Add 10"), ((2 * x) + 10)), TermStep(rt.text("Halbiere das Ergebnis", "Halve the result"), (x + 5)), TermStep(rt.text("Zieh deine Zahl ab", "Subtract your number"), 5)];
let last = (rt.seq.count(steps) - 1);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(TermTrickVisual_numbers(), termNumber), ({ get: (() => self.choice), set: ((index) => {
if ((!rt.seq.isEmpty(self.tried))) {
self.shown = last;
(($t1) => (self.tried = $t1[0], $t1[1]))(rt.sets.insert(self.tried, index));
} else {
self.shown = 0;
}
self.choice = index;
}) }));
let $__builder1 = TermTrickBoard(steps, self.shown);
let $__builder2;
if ((self.shown < last)) {
let $__builder3 = SeqButton(rt.text("Nächster Schritt", "Next step"), "arrow.down", undefined, (() => {
self.shown = Math.min((self.shown + 1), last);
if ((self.shown === last)) {
(($t2) => (self.tried = $t2[0], $t2[1]))(rt.sets.insert(self.tried, self.choice));
}
}));
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Rechne im Kopf mit und tippe erst dann weiter.", "Do it in your head first, then tap."));
let $__builder5 = rt.v.block($__builder3, $__builder4);
$__builder2 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((rt.seq.count(self.tried) < 3)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Am Ende steht 5. Tippe eine andere Zahl an. Bleibt es dabei?", "The result is 5. Tap another number. Does it stay that way?"));
let $__builder7 = $__builder6;
$__builder2 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + rt.int(rt.seq.count(self.tried)) + (" Zahlen probiert, immer 5. Reicht dir das als Beweis für alle Zahlen?")), ("" + rt.int(rt.seq.count(self.tried)) + (" numbers tried, always 5. Is that enough proof for all numbers?"))));
let $__builder9 = $__builder8;
$__builder2 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", self.shown);
return $__builder0$2;
}
export const TermBagsVisual = rt.struct("TermBagsVisual", 'view', [{ n: "pairs", w: 'State', d: () => 5.0 }], { body: (self) => TermBagsVisual_body(self) });
export function TermBagsVisual_body(self) {
let half = Math.trunc(self.pairs);
let added = (2 * half);
let isDone = (half === 7);
let rows = [[rt.text("Zahl denken", "Think of it"), "x", 1, 0], [rt.text("verdoppeln", "double"), "2x", 2, 0], [rt.text(("" + rt.int(added) + (" addieren")), ("" + ("add ") + rt.int(added))), ("" + ("2x + ") + rt.int(added)), 2, added], [rt.text("halbieren", "halve"), ("" + ("x + ") + rt.int(half)), 1, half], [rt.text("Zahl abziehen", "subtract it"), ("" + rt.int(half)), 0, half]];
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(262, rt.text(("" + ("Der Trick mit Beuteln: Am Ende bleiben ") + rt.int(half) + (" Münzen")), ("" + ("The trick with bags: ") + rt.int(half) + (" coins remain"))), ((context, size) => {
let high = ((size.height - 8) / rt.seq.count(rows));
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(rows))) {
if (!(true)) continue; let index = $i1[0]; let row = $i1[1];
let mid = (4 + (high * (index + 0.5)));
if ((index > 0)) {
Ctx_seqLine(context, rt.point(12, (mid - (high / 2))), rt.point((size.width - 12), (mid - (high / 2))), rt.alpha(rt.color.tertiary, 0.3), 1);
}
Ctx_seqLabel(context, row[0], rt.point(12, (mid - 10)), rt.unit.leading, rt.color.secondary, 13);
Ctx_seqLabel(context, row[1], rt.point(12, (mid + 10)), rt.unit.leading, rt.color.ink, 16, true);
$L3: for (const k of rt.iter(new rt.Range(0, row[2], false))) {

TermBagsVisual_drawBag(self, context, rt.point((134 + (k * 32)), mid));
}
let start = ((150 + (Math.max((row[2] - 1), 0) * 32)) + ((row[2] === 0) ? (-26) : 14));
let isResult = ((index === (rt.seq.count(rows) - 1)) && isDone);
$L4: for (const k$2 of rt.iter(new rt.Range(0, row[3], false))) {

let line = ((row[3] > 10) ? ((Math.trunc(k$2 / 10) * 14) - 7) : 0);
let center = rt.point((start + ((k$2 % 10) * 12.6)), (mid + line));
let coin = rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - 5), (center.y - 5), 10, 10));
rt.ctx.fill(context, coin, (isResult ? SeqColor_good() : SeqColor_marker()));
rt.ctx.stroke(context, coin, (isResult ? SeqColor_good() : rt.alpha(rt.color.navy, 0.55)), 1);
}
}
}));
let $__builder1 = SeqSlider(rt.text("Zahl, die addiert wird", "Number to add"), ("" + rt.int(added)), rt.binding(self, "pairs"), new rt.Range(1, 10, true));
let $__builder2;
if (isDone) {
let $__builder3 = SeqStatus(SeqStatus_Mood.good, rt.text("Du addierst 14, die Hälfte davon bleibt: Jetzt kommt immer 7 heraus. Was im Beutel steckt, ist egal.", "You add 14 and half of it remains: now the result is always 7. What is in the bag does not matter."));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, ((half === 1) ? rt.text("So kommt immer 1 heraus. Du willst 7.", "This always gives 1. You want 7.") : rt.text(("" + ("So kommt immer ") + rt.int(half) + (" heraus, egal was im Beutel steckt. Du willst 7.")), ("" + ("This always gives ") + rt.int(half) + (", whatever is in the bag. You want 7.")))));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(1, $__builder6);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "success", isDone, ((_u, now) => now)), "selection", half);
return $__builder0$2;
}
export function TermBagsVisual_drawBag(self, context, center) {
let bag = rt.paths.empty();
let x = center.x; let y = center.y;
(bag = rt.paths.move(bag, rt.point((x - 5), (y - 9))));
(bag = rt.paths.curve(bag, rt.point((x - 9), (y + 15)), rt.point((x - 13), (y - 3)), rt.point((x - 17), (y + 13))));
(bag = rt.paths.line(bag, rt.point((x + 9), (y + 15))));
(bag = rt.paths.curve(bag, rt.point((x + 5), (y - 9)), rt.point((x + 17), (y + 13)), rt.point((x + 13), (y - 3))));
(bag = rt.paths.line(bag, rt.point((x + 8), (y - 16))));
(bag = rt.paths.line(bag, rt.point((x - 8), (y - 16))));
(bag = rt.paths.close(bag));
rt.ctx.fill(context, bag, SeqColor_point());
Ctx_seqLine(context, rt.point((x - 6), (y - 9)), rt.point((x + 6), (y - 9)), SeqColor_marker(), 2.5);
Ctx_seqLabel(context, "x", rt.point(x, (y + 3)), undefined, rt.color.white, 15, true);
}
export const TermBigTrickVisual = rt.struct("TermBigTrickVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "shown", w: 'State', d: () => 0 }, { n: "tried", w: 'State', d: () => rt.set([]) }], { body: (self) => TermBigTrickVisual_body(self) });
export const TermBigTrickVisual_numbers = rt.lazy(() => [3, 10, (-2), 0.5, 0]);
export function TermBigTrickVisual_body(self) {
let x = rt.seq.at(TermBigTrickVisual_numbers(), Math.min(self.choice, (rt.seq.count(TermBigTrickVisual_numbers()) - 1)));
let isZero = (x === 0);
let square = ((x + 4) * (x + 4));
let steps = [TermStep(rt.text("Denk dir eine Zahl", "Think of a number"), x), TermStep(rt.text("Addiere 4", "Add 4"), (x + 4)), TermStep(rt.text("Quadriere das Ergebnis", "Square the result"), square), TermStep(rt.text("Zieh 16 ab", "Subtract 16"), (square - 16)), TermStep(rt.text("Teile durch deine Zahl", "Divide by your number"), (isZero ? null : ((square - 16) / x)))];
if ((!isZero)) {
(steps = rt.seq.append(steps, TermStep(rt.text("Zieh deine Zahl ab", "Subtract your number"), (((square - 16) / x) - x))));
}
let last = (rt.seq.count(steps) - 1);
return rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(TermBigTrickVisual_numbers(), termNumber), ({ get: (() => self.choice), set: ((index) => {
let end = ((rt.seq.at(TermBigTrickVisual_numbers(), index) === 0) ? 4 : 5);
if ((!rt.seq.isEmpty(self.tried))) {
self.shown = end;
(($t1) => (self.tried = $t1[0], $t1[1]))(rt.sets.insert(self.tried, index));
} else {
self.shown = 0;
}
self.choice = index;
}) }));
let $__builder1 = TermTrickBoard(steps, Math.min(self.shown, last));
let $__builder2;
if ((self.shown < last)) {
let $__builder3 = SeqButton(rt.text("Nächster Schritt", "Next step"), "arrow.down", undefined, (() => {
self.shown = Math.min((self.shown + 1), last);
if ((self.shown === last)) {
(($t2) => (self.tried = $t2[0], $t2[1]))(rt.sets.insert(self.tried, self.choice));
}
}));
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Rechne im Kopf mit. Danach kannst du andere Zahlen antippen.", "Do it in your head. Then tap other numbers."));
let $__builder5 = rt.v.block($__builder3, $__builder4);
$__builder2 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if (isZero) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text("Gefunden: Deine Zahl ist 0, und durch 0 kann man nicht teilen. Hier bricht der Trick ab.", "Found it: your number is 0, and you cannot divide by 0. The trick stops here."));
let $__builder7 = $__builder6;
$__builder2 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text("Es kommt 8 heraus. Bei welcher Zahl klappt es nicht?", "The result is 8. For which number does it fail?"));
let $__builder9 = $__builder8;
$__builder2 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", self.shown);
}
export const TermAreaVisual = rt.struct("TermAreaVisual", 'view', [{ n: "opened", w: 'State', d: () => rt.set([]) }], { body: (self) => TermAreaVisual_body(self) });
export const TermAreaVisual_products = rt.lazy(() => ["x²", "3x", "2x", "6"]);
export const TermAreaVisual_factors = rt.lazy(() => ["x · x", "3 · x", "x · 2", "3 · 2"]);
export const TermAreaVisual_widths = rt.lazy(() => [148, 96]);
export const TermAreaVisual_heights = rt.lazy(() => [108, 66]);
export function TermAreaVisual_body(self) {
let count = rt.seq.count(self.opened);
let $__builder0$8 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$6 = rt.v.clip(rt.v.background(rt.v.pad(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 4, (() => {
let $__builder0$2 = rt.v.hstack(undefined, 4, (() => {
let $__builder0 = rt.v.frame(rt.color.clear, 26, 22);
let $__builder1 = rt.v.frame(TermAreaVisual_side(self, "x"), rt.seq.at(TermAreaVisual_widths(), 0));
let $__builder2 = rt.v.frame(TermAreaVisual_side(self, "3"), rt.seq.at(TermAreaVisual_widths(), 1));
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$3 = rt.v.each(new rt.Range(0, 2, false), (($k1) => $k1), ((row) => {
let $__builder0$5 = rt.v.hstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.frame(TermAreaVisual_side(self, ((row === 0) ? "x" : "2")), 26);
let $__builder1$2 = rt.v.each(new rt.Range(0, 2, false), (($k2) => $k2), ((column) => {
let $__builder0$4 = TermAreaVisual_field(self, ((2 * row) + column), rt.seq.at(TermAreaVisual_widths(), column), rt.seq.at(TermAreaVisual_heights(), row));
return $__builder0$4;
}));
return rt.v.block($__builder0$3, $__builder1$2);
}));
return $__builder0$5;
}));
return rt.v.block($__builder0$2, $__builder1$3);
})), undefined, undefined, Infinity), "vertical", 10), "trailing", 20), rt.v.overlay(rt.color.headerTint, rt.v.paperGrid(20))), rt.v.rounded(16));
let $__builder1$5 = rt.v.flex(rt.v.hstack("first", undefined, (() => {
let $__builder0$7 = rt.v.color(rt.v.font(rt.v.text(rt.text("Gesammelt", "Collected")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$4 = rt.v.spacer(8);
let $__builder2$2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(((count === 0) ? "0" : rt.seq.joined(rt.seq.map(rt.seq.sorted(self.opened), (($0) => rt.seq.at(TermAreaVisual_products(), $0))), " + "))), rt.appFont(20, "display")), ((count === 4) ? SeqColor_good() : rt.color.ink)), 1), 0.6);
let $__builder3 = null;
if ((count > 0)) {
let $__builder4 = SeqResetButton((() => self.opened = rt.set([])));
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$7, $__builder1$4, $__builder2$2, $__builder3);
})), undefined, undefined, undefined, 46);
let $__builder2$3 = TermAreaVisual_status(self, count);
return rt.v.block($__builder0$6, $__builder1$5, $__builder2$3);
})), "success", (count === 4), ((_u, now) => now)), "selection", count);
return $__builder0$8;
}
export function TermAreaVisual_status(self, count) {
let $__builder0;
if ((count === 4)) {
let $__builder1 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle vier Felder. 3x und 2x sind gleichartig, zusammen: x² + 5x + 6.", "All four fields. 3x and 2x are like terms, together: x² + 5x + 6."));
let $__builder2 = $__builder1;
$__builder0 = rt.v.either(0, rt.v.either(0, $__builder2));
} else if (rt.eq(self.opened, rt.set([0, 3]))) {
let $__builder3 = SeqStatus(SeqStatus_Mood.bad, rt.text("x² + 6 ist der häufigste Fehler. Du siehst, was dabei fehlt: die beiden gemischten Felder.", "x² + 6 is the most common mistake. You can see what is missing: the two mixed fields."));
let $__builder4 = $__builder3;
$__builder0 = rt.v.either(0, rt.v.either(1, $__builder4));
} else {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, ((count === 0) ? rt.text("Tippe ein Feld an. Seine Fläche ist Breite mal Höhe.", "Tap a field. Its area is width times height.") : rt.text(("" + ("Noch nicht das ganze Rechteck. Offen: ") + rt.int((4 - count)) + "."), ("" + ("Not the whole rectangle yet. Open: ") + rt.int((4 - count)) + "."))));
let $__builder6 = $__builder5;
$__builder0 = rt.v.either(1, $__builder6);
}
return $__builder0;
}
export function TermAreaVisual_side(self, text) {
return rt.v.flex(rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(17, "bold")), rt.color.ink), undefined, undefined, undefined, 22);
}
export function TermAreaVisual_field(self, index, width, height) {
let isOpen = rt.seq.contains(self.opened, index);
let isMixed = ((index === 1) || (index === 2));
let tint = (isMixed ? SeqColor_marker() : SeqColor_point());
return rt.v.a11yTraits(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => (() => { if (isOpen) {
return (($t1) => (self.opened = $t1[0], $t1[1]))(rt.sets.remove(self.opened, index));
} else {
return (($t2) => (self.opened = $t2[0], $t2[1]))(rt.sets.insert(self.opened, index));
} })()))), (() => {
let $__builder0 = rt.v.overlay(rt.v.background(rt.v.frame(rt.v.color(rt.v.font(rt.v.text((isOpen ? rt.seq.at(TermAreaVisual_products(), index) : rt.seq.at(TermAreaVisual_factors(), index))), rt.appFont((isOpen ? 21 : 16), "bold")), (isOpen ? rt.color.ink : rt.color.secondary)), width, height), rt.v.fill(rt.v.rounded(8), (isOpen ? rt.alpha(tint, (isMixed ? 0.55 : 0.32)) : rt.color.card))), rt.v.stroke(rt.v.rounded(8), (isOpen ? tint : rt.color.tertiary), rt.strokeStyle(1.5, undefined, undefined, undefined, (isOpen ? [] : [5, 4]))));
return $__builder0;
})), (isOpen ? rt.seq.at(TermAreaVisual_products(), index) : rt.seq.at(TermAreaVisual_factors(), index))), (isOpen ? "selected" : []));
}
export const TermSwapVisual = rt.struct("TermSwapVisual", 'view', [{ n: "shift", w: 'State', d: () => 0.0 }], { body: (self) => TermSwapVisual_body(self) });
export function TermSwapVisual_body(self) {
let d = Math.trunc(self.shift);
let lost = (10 * d);
let won = (d * (10 - d));
let area = ((10 + d) * (10 - d));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(218, rt.text(("" + ("Grundstück ") + rt.int((10 + d)) + (" mal ") + rt.int((10 - d)) + (" Meter vor dem alten Quadrat 10 mal 10")), ("" + ("Plot of ") + rt.int((10 + d)) + (" by ") + rt.int((10 - d)) + (" metres in front of the old 10 by 10 square"))), ((context, size) => {
let unit = Math.min(((size.width - 70) / 16), ((size.height - 46) / 10));
let left = 44;
let floor = (size.height - 30);
function rect(x, y, w, h) {
return rt.rect((left + (x * unit)), (floor - ((y + h) * unit)), (w * unit), (h * unit));
}
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect(0, 0, 10, (10 - d))), rt.alpha(SeqColor_point(), 0.32));
if ((d > 0)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect(0, (10 - d), 10, d)), rt.alpha(SeqColor_bad(), 0.25));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect(10, 0, d, (10 - d))), rt.alpha(SeqColor_good(), 0.35));
let above = rect(0, (10 - d), 10, d);
Ctx_seqLabel(context, ("" + ("−") + rt.int(lost)), rt.point(((r) => r.x + r.width / 2)(above), ((r) => r.y + r.height / 2)(above)), undefined, rt.color.ink, ((d === 1) ? 11 : 14), true);
let beside = rect(10, 0, d, (10 - d));
if ((d > 1)) {
Ctx_seqLabel(context, ("" + ("+") + rt.int(won)), rt.point(((r) => r.x + r.width / 2)(beside), ((r) => r.y + r.height / 2)(beside)), undefined, rt.color.ink, 14, true);
}
}
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), rect(0, 0, 10, 10)), rt.color.secondary, rt.strokeStyle(1.5, undefined, undefined, undefined, [5, 4]));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), rect(0, 0, (10 + d), (10 - d))), SeqColor_point(), 2.5);
Ctx_seqLabel(context, ("" + rt.int((10 + d)) + (" m")), rt.point((left + (((10 + d) * unit) / 2)), (floor + 14)), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, ("" + rt.int((10 - d)) + (" m")), rt.point((left - 6), (floor - (((10 - d) * unit) / 2))), rt.unit.trailing, rt.color.ink, 14, true);
}));
let $__builder1 = SeqSlider(rt.text("Verschiebung in Metern", "Shift in metres"), ("" + rt.int(d)), rt.binding(self, "shift"), new rt.Range(0, 6, true));
let $__builder2$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Fläche", "Area")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer(8);
let $__builder2 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int((10 + d)) + (" · ") + rt.int((10 - d)) + (" = ") + rt.int(area) + (" m²"))), rt.appFont(20, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3;
if ((d === 0)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Das ist dein Garten: 100 m². Verlängere die eine Seite und verkürze die andere um gleich viel.", "This is your garden: 100 m². Make one side longer and the other shorter by the same amount."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Oben gehen ") + rt.int(lost) + (" m² weg, rechts kommen nur ") + rt.int(won) + (" m² dazu. Es fehlen ") + rt.int((d * d)) + (" m², das ist ") + rt.int(d) + (" · ") + rt.int(d) + "."), ("" + ("You lose ") + rt.int(lost) + (" m² on top and gain only ") + rt.int(won) + (" m² on the right. Missing: ") + rt.int((d * d)) + (" m², which is ") + rt.int(d) + (" · ") + rt.int(d) + ".")));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3);
})), "selection", d);
return $__builder0$3;
}
export const TermRectVisual = rt.struct("TermRectVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "right", w: 'State', d: () => 1.0 }], { body: (self) => TermRectVisual_body(self) });
export const TermRectVisual_terms = rt.lazy(() => [[7, 10], [7, 12], [6, 10]]);
export function TermRectVisual_body(self) {
const $t1 = rt.seq.at(TermRectVisual_terms(), Math.min(self.choice, (rt.seq.count(TermRectVisual_terms()) - 1))); let strips = $t1[0]; let units = $t1[1];
let r = Math.min(Math.max(Math.trunc(self.right), 0), strips);
let s = (strips - r);
let slots = (r * s);
let isFull = (slots === units);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(TermRectVisual_terms(), (($0) => ("" + ("\\(x^2 + ") + rt.int($0[0]) + ("x + ") + rt.int($0[1]) + ("\\)")))), ({ get: (() => self.choice), set: (($0$2) => {
self.right = 1;
self.choice = $0$2;
}) }));
let $__builder1 = SeqPlot(224, rt.text(("" + rt.int(r) + (" Streifen rechts, ") + rt.int(s) + (" unten, ") + rt.int(slots) + (" Plätze in der Ecke für ") + rt.int(units) + (" Einser")), ("" + rt.int(r) + (" strips on the right, ") + rt.int(s) + (" below, ") + rt.int(slots) + (" places in the corner for ") + rt.int(units) + (" units"))), ((context, size) => Ctx_termMosaic(context, size, r, s, units, isFull)));
let $__builder2 = SeqSlider(rt.text("Streifen rechts", "Strips on the right"), ("" + rt.int(r)), rt.binding(self, "right"), new rt.Range(0, strips, true));
let $__builder3;
if (isFull) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Passt: ") + rt.int(r) + (" + ") + rt.int(s) + (" = ") + rt.int(strips) + (" Streifen und ") + rt.int(r) + (" · ") + rt.int(s) + (" = ") + rt.int(units) + (" Einser. Das Rechteck ist (x + ") + rt.int(r) + (") · (x + ") + rt.int(s) + (").")), ("" + ("It fits: ") + rt.int(r) + (" + ") + rt.int(s) + (" = ") + rt.int(strips) + (" strips and ") + rt.int(r) + (" · ") + rt.int(s) + (" = ") + rt.int(units) + (" units. The rectangle is (x + ") + rt.int(r) + (") · (x + ") + rt.int(s) + (")."))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if (((self.choice === 2) && (r === 3))) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text("9 Plätze, mehr schaffst du mit 6 Streifen nicht. Ein Einser bleibt immer übrig: kein Rechteck.", "9 places, you cannot get more with 6 strips. One unit is always left over: no rectangle."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else if ((slots < units)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Die Ecke hat ") + rt.int(r) + (" · ") + rt.int(s) + (" = ") + rt.int(slots) + (" Plätze, du hast aber ") + rt.int(units) + (" Einser. Einige bleiben übrig.")), ("" + ("The corner has ") + rt.int(r) + (" · ") + rt.int(s) + (" = ") + rt.int(slots) + (" places, but you have ") + rt.int(units) + (" units. Some are left over."))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, rt.v.either(0, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Die Ecke hat ") + rt.int(r) + (" · ") + rt.int(s) + (" = ") + rt.int(slots) + (" Plätze, du hast nur ") + rt.int(units) + (" Einser. Es bleiben Löcher.")), ("" + ("The corner has ") + rt.int(r) + (" · ") + rt.int(s) + (" = ") + rt.int(slots) + (" places, but you only have ") + rt.int(units) + (" units. There are holes."))));
let $__builder11 = $__builder10;
$__builder3 = rt.v.either(1, rt.v.either(1, $__builder11));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", isFull, ((_u, now) => now)), "selection", r);
return $__builder0$2;
}
export const TermCornerVisual = rt.struct("TermCornerVisual", 'view', [{ n: "choice", w: 'State', d: () => 2 }, { n: "amount", w: 'State', d: () => 10.0 }], { body: (self) => TermCornerVisual_body(self) });
export const TermCornerVisual_strips = rt.lazy(() => [4, 6, 8]);
export function TermCornerVisual_body(self) {
let p = rt.seq.at(TermCornerVisual_strips(), Math.min(self.choice, (rt.seq.count(TermCornerVisual_strips()) - 1)));
let half = Math.trunc(p / 2);
let need = (half * half);
let units = Math.trunc(self.amount);
let isFull = (units === need);
let start = (("" + ("x² + ") + rt.int(p) + "x") + termTail(units));
let result = (("" + "(x + " + rt.int(half) + (")²")) + termTail((units - need)));
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(TermCornerVisual_strips(), (($0) => ("" + ("\\(x^2 + ") + rt.int($0) + ("x\\)")))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(184, rt.text(("" + ("Quadrat mit Seite x plus ") + rt.int(half) + (", in der Ecke ") + rt.int(need) + (" Plätze für ") + rt.int(units) + (" Einser")), ("" + ("Square with side x plus ") + rt.int(half) + (", ") + rt.int(need) + (" places in the corner for ") + rt.int(units) + (" units"))), ((context, size) => Ctx_termMosaic(context, size, half, half, units, isFull)));
let $__builder2 = SeqSlider(rt.text("Einser", "Units"), ("" + rt.int(units)), rt.binding(self, "amount"), new rt.Range(0, 20, true));
let $__builder3 = rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(((start + " = ") + result)), rt.appFont(20, "display")), rt.color.ink), 1), 0.6), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.center);
let $__builder4;
if (isFull) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Genau voll: Mit ") + rt.int(need) + (" Einsern ist es das Quadrat mit der Seite x + ") + rt.int(half) + "."), ("" + ("Exactly full: with ") + rt.int(need) + (" units it is the square with side x + ") + rt.int(half) + ".")));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((units < need)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Im großen Quadrat ") + (((need - units) === 1) ? "ist noch 1 Platz" : ("" + ("sind noch ") + rt.int((need - units)) + (" Plätze"))) + (" leer. Das ziehst du vom vollen Quadrat ab.")), ("" + ("The big square has ") + (((need - units) === 1) ? "1 empty place" : ("" + rt.int((need - units)) + (" empty places"))) + (". You subtract that from the full square."))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Das Quadrat ist voll, übrig: ") + rt.int((units - need)) + (". Das kommt hinten dazu.")), ("" + ("The square is full, left over: ") + rt.int((units - need)) + (". That is added at the end."))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isFull, ((_u, now) => now)), "selection", units);
return $__builder0$2;
}
export const TermCancelVisual = rt.struct("TermCancelVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }, { n: "tried", w: 'State', d: () => rt.set([0]) }], { body: (self) => TermCancelVisual_body(self) });
export const TermCancelVisual_before = rt.lazy(() => ["\\frac{x+6}{6}", "\\frac{6(x+1)}{6}", "\\frac{x(x+8)}{x}"]);
export const TermCancelVisual_after = rt.lazy(() => ["x+1", "x+1", "x+8"]);
export const TermCancelVisual_first = rt.lazy(() => (-3));
export const TermCancelVisual_last = rt.lazy(() => 6);
export function TermCancelVisual_original(choice, x) {
$W2: { const $s1 = choice;
if (rt.eq(0, $s1)) {
return [(x + 6), 6];
break $W2; }
if (rt.eq(1, $s1)) {
return [(6 * (x + 1)), 6];
break $W2; }
{
return ((x === 0) ? null : [(x * (x + 8)), x]);
break $W2; }
}
}
export function TermCancelVisual_crossed(choice, x) {
return ((choice === 2) ? (x + 8) : (x + 1));
}
export function TermCancelVisual_agrees(choice, x) {
let $c1, top, bottom; if (!(($c1 = TermCancelVisual_original(choice, x), true) && $c1 != null && (top = $c1[0], true) && (bottom = $c1[1], true))) {
return false;
}
return (top === (TermCancelVisual_crossed(choice, x) * bottom));
}
export function TermCancelVisual_text(choice, x) {
let $c1, top, bottom; if (!(($c1 = TermCancelVisual_original(choice, x), true) && $c1 != null && (top = $c1[0], true) && (bottom = $c1[1], true))) {
return rt.text("verboten", "forbidden");
}
if (((top % bottom) === 0)) {
return ("" + ("\\(") + rt.int(Math.trunc(top / bottom)) + ("\\)"));
}
let divisor = (((top % 3) === 0) ? 3 : (((top % 2) === 0) ? 2 : 1));
return ("" + ("\\(\\frac{") + rt.int(Math.trunc(top / divisor)) + ("}{") + rt.int(Math.trunc(bottom / divisor)) + ("}\\)"));
}
export function TermCancelVisual_body(self) {
let kind = Math.min(self.choice, 2);
let x = Math.trunc(self.position);
let isSame = TermCancelVisual_agrees(kind, x);
let seen = self.tried;
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(TermCancelVisual_before(), (($0) => ("" + ("\\(") + $0 + ("\\)")))), ({ get: (() => self.choice), set: ((index) => {
let start = ((index === 2) ? 1 : 0);
self.position = start;
self.tried = rt.set([start]);
self.choice = index;
}) }));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = TermCancelVisual_card(self, rt.text("vor dem Streichen", "before crossing out"), rt.seq.at(TermCancelVisual_before(), kind), TermCancelVisual_text(kind, x), isSame);
let $__builder1 = TermCancelVisual_card(self, rt.text("nach dem Streichen", "after crossing out"), rt.seq.at(TermCancelVisual_after(), kind), ("" + ("\\(") + rt.int(TermCancelVisual_crossed(kind, x)) + ("\\)")), isSame);
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Zahl einsetzen", "Substitute a number"), rt.seqNumber(self.position, 0), ({ get: (() => self.position), set: ((value) => {
self.position = value;
(($t1) => (self.tried = $t1[0], $t1[1]))(rt.sets.insert(self.tried, Math.trunc(value)));
}) }), new rt.Range(TermCancelVisual_first(), TermCancelVisual_last(), true));
let $__builder3 = rt.v.a11yHidden(rt.v.hstack(undefined, 4, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(TermCancelVisual_first(), TermCancelVisual_last(), true), (($k2) => $k2), ((n) => {
let tint = ((!rt.seq.contains(seen, n)) ? rt.alpha(rt.color.tertiary, 0.25) : (TermCancelVisual_agrees(kind, n) ? SeqColor_good() : SeqColor_bad()));
let $__builder0$3 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.text(rt.seqNumber(n, 0)), rt.appFont(13, "bold")), rt.color.ink), undefined, undefined, Infinity, 28), rt.v.fill(rt.v.rounded(7), rt.alpha(tint, (rt.seq.contains(seen, n) ? 0.35 : 1)))), rt.v.stroke(rt.v.rounded(7), ((n === x) ? rt.color.ink : rt.color.clear), 1.5));
return $__builder0$3;
}));
return $__builder0$4;
})), true);
let $__builder4 = TermCancelVisual_status(self, kind, x, isSame, rt.seq.count(seen), rt.seq.contains(seen, 0));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "selection", x);
return $__builder0$5;
}
export function TermCancelVisual_status(self, kind, x, isSame, count, sawZero) {
let $__builder0;
if ((kind === 0)) {
let $__builder1;
if (isSame) {
let $__builder2 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Bei 0 kommt beide Male 1 heraus. Reicht das? Setz noch eine andere Zahl ein.", "At 0 both give 1. Is that enough? Substitute another number."));
let $__builder3 = $__builder2;
$__builder1 = rt.v.either(0, $__builder3);
} else {
let $__builder4 = SeqStatus(SeqStatus_Mood.bad, rt.text("Verschiedene Werte. Hier wurde zu Unrecht gestrichen: Oben ist die 6 nur ein Summand.", "Different values. Crossing out was wrong here: on top, 6 is only a summand."));
let $__builder5 = $__builder4;
$__builder1 = rt.v.either(1, $__builder5);
}
let $__builder6 = $__builder1;
$__builder0 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((kind === 1)) {
let $__builder7 = SeqStatus(((count < 3) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good), ((count < 3) ? rt.text("Gleicher Wert. Prüfe noch ein paar andere Zahlen.", "Same value. Check a few more numbers.") : rt.text("Immer gleich. Oben ist die 6 ein Faktor, deshalb darf man sie kürzen.", "Always the same. On top, 6 is a factor, so it may be cancelled.")));
let $__builder8 = $__builder7;
$__builder0 = rt.v.either(0, rt.v.either(1, $__builder8));
} else if ((x === 0)) {
let $__builder9 = SeqStatus(SeqStatus_Mood.bad, rt.text("Vor dem Streichen steht hier geteilt durch 0. Die 0 bleibt verboten, auch wenn man es danach nicht mehr sieht.", "Before crossing out, this divides by 0. So 0 stays forbidden, even if you no longer see it afterwards."));
let $__builder10 = $__builder9;
$__builder0 = rt.v.either(1, rt.v.either(0, $__builder10));
} else {
let $__builder11 = SeqStatus(((sawZero && (count >= 3)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (sawZero ? rt.text("Gleicher Wert, denn x ist oben ein Faktor. Nur die 0 bleibt verboten.", "Same value, because x is a factor on top. Only 0 stays forbidden.") : rt.text("Gleicher Wert, denn x ist oben ein Faktor. Was passiert bei 0?", "Same value, because x is a factor on top. What happens at 0?")));
let $__builder12 = $__builder11;
$__builder0 = rt.v.either(1, rt.v.either(1, $__builder12));
}
return $__builder0;
}
export function TermCancelVisual_card(self, title, term, value, isSame) {
return rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.pad(rt.v.vstack(undefined, 8, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(12, "semibold")), rt.color.secondary), 1), 0.8);
let $__builder1 = rt.v.frame(rt.v.color(rt.v.fixed(rt.v.math(("" + ("\\(") + term + ("\\)")), 19, true)), rt.color.ink), undefined, 50);
let $__builder2 = rt.v.frame(rt.v.color(rt.v.fixed(rt.v.math(value, 21, true)), (isSame ? SeqColor_good() : SeqColor_bad())), undefined, 50);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "vertical", 10), undefined, undefined, Infinity), rt.v.fill(rt.v.rounded(14), rt.color.headerTint)), "combine");
}
