// Erzeugt mit `npm run port-visuals` aus LessonRootFindingVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const RootfModel_root = rt.lazy(() => 2.0945514815423265);
export const RootfModel_cosine = rt.lazy(() => 0.7390851332151607);
export function RootfModel_f(x) {
return ((((x * x) * x) - (2 * x)) - 5);
}
export function RootfModel_slope(x) {
return (((3 * x) * x) - 2);
}
export const RootfModel_halvings = rt.lazy(() => ((() => {
let list = [[2.0, 3.0]];
$L2: for (const $i1 of rt.iter(new rt.Range(0, 20, false))) {

let last = rt.seq.at(list, (rt.seq.count(list) - 1));
let middle = ((last[0] + last[1]) / 2);
(list = rt.seq.append(list, ((RootfModel_f(middle) > 0) ? [last[0], middle] : [middle, last[1]])));
}
return list;
}))());
export function RootfModel_iterate(start, count, rule) {
let values = [start];
$L2: for (const $i1 of rt.iter(new rt.Range(0, Math.max(0, count), false))) {

(values = rt.seq.append(values, rule(rt.seq.at(values, (rt.seq.count(values) - 1)))));
}
return values;
}
export function rootfPower(exponent) {
let small = rt.dict([["-", "⁻"], ["0", "⁰"], ["1", "¹"], ["2", "²"], ["3", "³"], ["4", "⁴"], ["5", "⁵"], ["6", "⁶"], ["7", "⁷"], ["8", "⁸"], ["9", "⁹"]]);
return ("10" + rt.seq.joined(rt.seq.map(rt.int(exponent), (($0) => (rt.dictGet(small, $0) ?? "")))));
}
export function rootfError(value) {
if (!(Number.isFinite(value) && (value > 0))) {
return "0";
}
let exponent = Math.trunc(Math.floor(Math.log10(value)));
let mantissa = (rt.round(((value / Math.pow(10, exponent)) * 10)) / 10);
if ((mantissa >= 10)) {
mantissa = 1;
(exponent = (exponent + 1));
}
if ((exponent >= (-3))) {
return rt.seqNumber(value, Math.max(0, (1 - exponent)));
}
return ((rt.seqNumber(mantissa, 1) + " · ") + rootfPower(exponent));
}
export function rootfDigits(text, reference) {
function whole(number) {
return rt.seq.count(rt.seq.prefixWhile(number, (($0) => (!rt.eq($0, ",") && !rt.eq($0, ".")))));
}
let same = ((whole(text) === whole(reference)) ? rt.seq.count(rt.seq.prefixWhile(rt.seq.zip(text, reference), (($0$2, $1) => ($0$2 === $1)))) : 0);
let head = [{ s: rt.seq.prefix(text, same) }];
head = rt.tintRuns(head, rt.color.success);
let tail = [{ s: rt.seq.dropFirst(text, same) }];
tail = rt.tintRuns(tail, rt.color.secondary);
return [rt.seq.concat(head, tail), Math.max(0, ((same - whole(text)) - 1))];
}
export const RootfRow = rt.struct("RootfRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }, { n: "dot", d: () => null }], { body: (self) => RootfRow_body(self) });
export function RootfRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 7, (() => {
let $__builder0 = null;
{ let $c1, dot; if (($c1 = self.dot, true) && $c1 != null && (dot = $c1, true)) {
let $__builder1 = rt.v.frame(rt.v.fill(rt.v.circle(), dot), 9, 9);
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
} }
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder4 = rt.v.spacer(8);
let $__builder5 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.attributed(self.value), rt.appFont(17, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder3, $__builder4, $__builder5);
})), "combine");
return $__builder0$2;
}
export function Ctx_rootfPowers(self, scale, exponents) {
$L1: for (const exponent of rt.iter(exponents)) {

let y = SeqScale_y_2(scale, exponent);
Ctx_seqLine(self, rt.point(scale.left, y), rt.point((scale.size.width - 8), y), rt.alpha(rt.color.tertiary, 0.25), 1);
Ctx_seqLabel(self, ((exponent === 0) ? "1" : rootfPower(exponent)), rt.point((scale.left - 5), y), rt.unit.trailing);
}
}
export function Ctx_rootfCurve(self, points, color, width = 2.5) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round"));
}
export function Ctx_rootfInside(self, scale, draw) {
let inner = self;
(inner = rt.ctx.clip(inner, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (scale.size.width - scale.left), ((scale.size.height - scale.bottom) + 4)))));
draw(inner);
}
export const RootfKeyVisual = rt.struct("RootfKeyVisual", 'view', [{ n: "key", w: 'State', d: () => 0 }, { n: "presses", w: 'State', d: () => 0 }], { body: (self) => RootfKeyVisual_body(self) });
export const RootfKeyVisual_titles = rt.lazy(() => ["\\(\\cos x\\)", "\\(\\sqrt{x}\\)", "\\(\\frac{1}{x}\\)", "\\(x^2\\)"]);
export const RootfKeyVisual_limits = rt.lazy(() => [70, 70, 70, 5]);
export function RootfKeyVisual_rule(key, x) {
$W2: { const $s1 = key;
if (rt.eq(0, $s1)) {
return Math.cos(x);
break $W2; }
if (rt.eq(1, $s1)) {
return Math.sqrt(Math.max(0, x));
break $W2; }
if (rt.eq(2, $s1)) {
return ((x === 0) ? 0 : (1 / x));
break $W2; }
{
return (x * x);
break $W2; }
}
}
export function RootfKeyVisual_display(value) {
return ((value > 9999) ? rt.seqNumber(value, 0) : rt.seqNumber(value, 10, true));
}
export function RootfKeyVisual_body(self) {
let chosen = Math.min(Math.max(self.key, 0), (rt.seq.count(RootfKeyVisual_titles()) - 1));
let limit = rt.seq.at(RootfKeyVisual_limits(), chosen);
let count = Math.min(Math.max(self.presses, 0), limit);
let values = RootfModel_iterate(2, count, (($0) => RootfKeyVisual_rule(chosen, $0)));
let shown = RootfKeyVisual_display(rt.seq.at(values, count));
let digits = rootfDigits(shown, ((count === 0) ? "" : RootfKeyVisual_display(rt.seq.at(values, (count - 1)))));
let frozen = ((count > 0) && (RootfKeyVisual_display(rt.seq.at(values, (count - 1))) === shown));
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(RootfKeyVisual_titles(), ({ get: (() => chosen), set: (($0$2) => {
self.key = $0$2;
self.presses = 0;
}) }));
let $__builder1$2 = rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.pad(rt.v.flex(rt.v.vstack(1, 2, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(((count === 0) ? rt.text("Start", "Start") : rt.text(("" + ("nach ") + rt.int(count) + ("-mal Drücken")), ("" + ("after ") + rt.int(count) + (" presses"))))), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.font(rt.v.attributed(digits[0]), rt.appFont(30, "display"))), 1), 0.6);
return rt.v.block($__builder0$2, $__builder1);
})), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.trailing), "horizontal", 14), "vertical", 10), rt.v.fill(rt.v.rounded(14), rt.color.headerTint)), "combine");
let $__builder2 = SeqPlot(150, rt.text(("" + ("Anzeige nach jedem Tastendruck, bisher ") + rt.int(count)), ("" + ("Display after each press, ") + rt.int(count) + (" so far"))), ((context, size) => {
let top = ((chosen === 3) ? 20.0 : 2.2);
let scale = SeqScale(new rt.Range((-1), 70.5, true), new rt.Range(((chosen === 0) ? (-0.6) : 0), top, true), size);
Ctx_seqAxes(context, scale, [0, 10, 20, 30, 40, 50, 60, 70], ((chosen === 3) ? [0, 10, 20] : [0, 1, 2]), 0);
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(values))) {
if (!(true)) continue; let n = $i1[0]; let value = $i1[1]; if (!((value <= top))) continue;
Ctx_seqDot(context, SeqScale_point(scale, n, value), ((n === count) ? SeqColor_marker() : rt.alpha(SeqColor_point(), 0.75)), ((n === count) ? 5 : 3));
}
}));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Drücken", "Press"), "hand.tap.fill", (count < limit), (() => self.presses = Math.min((count + 1), limit)));
let $__builder1$3 = SeqButton(rt.text("10-mal", "10 times"), undefined, (count < limit), (() => self.presses = Math.min((count + 10), limit)));
let $__builder2$2 = null;
if ((count > 0)) {
let $__builder3 = SeqResetButton((() => self.presses = 0));
let $__builder4 = $__builder3;
$__builder2$2 = rt.v.maybe($__builder4);
} else {
$__builder2$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3, $__builder2$2);
}));
let $__builder4$2 = SeqStatus((((count === limit) && (chosen === 3)) ? SeqStatus_Mood.bad : (frozen ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), RootfKeyVisual_status(self, chosen, count, frozen, digits[1]));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3$2, $__builder4$2);
})), "light", self.presses);
return $__builder0$4;
}
export function RootfKeyVisual_status(self, key, count, frozen, decimals) {
if ((count === 0)) {
return rt.text("Drück immer wieder dieselbe Taste. Grün werden die Ziffern, die sich beim letzten Drücken nicht geändert haben.", "Keep pressing the same key. Digits that did not change on the last press turn green.");
}
$W2: { const $s1 = key;
if (rt.eq(0, $s1)) {
return (frozen ? rt.text("Die Anzeige steht still. Diese Zahl ändert die Kosinustaste nicht mehr.", "The display stands still. The cosine key no longer changes this number.") : ((decimals === 0) ? rt.text("Die Werte springen noch hin und her, aber die Sprünge werden kleiner.", "The values still jump back and forth, but the jumps get smaller.") : rt.text("Von links nach rechts frieren die Ziffern ein. Es dauert viele Tastendrücke für jede weitere.", "The digits freeze from left to right. Each further one takes many presses.")));
break $W2; }
if (rt.eq(1, $s1)) {
return (frozen ? rt.text("Auch hier steht die Anzeige still, und zwar bei 1. Die Wurzel aus 1 ist 1.", "Here the display stands still too, at 1. The square root of 1 is 1.") : rt.text("Die Werte fallen und kommen der 1 immer näher.", "The values fall and get closer and closer to 1."));
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Diese Taste springt für immer zwischen 2 und 0,5. Die Anzeige kommt nie zur Ruhe.", "This key jumps between 2 and 0.5 forever. The display never settles.");
break $W2; }
{
return ((count >= 5) ? rt.text("Schon über vier Milliarden. Diese Taste läuft davon.", "More than four billion already. This key runs away.") : rt.text("Die Werte wachsen immer schneller.", "The values grow faster and faster."));
break $W2; }
}
}
export const RootfBisectVisual = rt.struct("RootfBisectVisual", 'view', [{ n: "k", w: 'State', d: () => 0.0 }], { body: (self) => RootfBisectVisual_body(self) });
export const RootfBisectVisual_errors = rt.lazy(() => rt.seq.map(RootfModel_halvings(), (($0) => Math.abs(((($0[0] + $0[1]) / 2) - RootfModel_root())))));
export function RootfBisectVisual_body(self) {
let step = Math.min(Math.max(Math.trunc(self.k), 0), (rt.seq.count(RootfModel_halvings()) - 1));
let current = rt.seq.at(RootfModel_halvings(), step);
let middle = ((current[0] + current[1]) / 2);
let error = rt.seq.at(RootfBisectVisual_errors(), step); let bound = ((current[1] - current[0]) / 2);
let worse = ((step > 0) && (error > rt.seq.at(RootfBisectVisual_errors(), Math.max(0, (step - 1)))));
let places = Math.min(8, (2 + Math.trunc(step / 3)));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(140, rt.text(("" + ("Kurve im Intervall von ") + rt.seqNumber(current[0], 6) + (" bis ") + rt.seqNumber(current[1], 6) + (", vergrößert")), ("" + ("Curve on the interval from ") + rt.seqNumber(current[0], 6) + (" to ") + rt.seqNumber(current[1], 6) + (", enlarged"))), ((context, size) => {
let width = (current[1] - current[0]);
let low = RootfModel_f(current[0]); let high = RootfModel_f(current[1]);
let pad = ((high - low) * 0.22);
let scale = SeqScale(new rt.Range((current[0] - (0.12 * width)), (current[1] + (0.12 * width)), true), new rt.Range((low - pad), (high + pad), true), size, 8, 24);
let axis = SeqScale_y_2(scale, 0);
Ctx_seqLine(context, rt.point(8, axis), rt.point((size.width - 8), axis), rt.color.tertiary, 1.5);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, middle), 8), rt.point(SeqScale_x_2(scale, middle), (size.height - 24)), SeqColor_marker(), 4);
let points = rt.seq.map(new rt.Range(0, 60, true), ((i) => {
let x = (current[0] + (width * (i / 60)));
return SeqScale_point(scale, x, RootfModel_f(x));
}));
Ctx_rootfCurve(context, points, SeqColor_point(), 3);
Ctx_seqDot(context, SeqScale_point(scale, current[0], low), SeqColor_point(), 5);
Ctx_seqDot(context, SeqScale_point(scale, current[1], high), SeqColor_point(), 5);
Ctx_seqLabel(context, "−", rt.point((SeqScale_x_2(scale, current[0]) - 11), SeqScale_y_2(scale, low)), undefined, rt.color.ink, 16, true);
Ctx_seqLabel(context, "+", rt.point((SeqScale_x_2(scale, current[1]) + 11), SeqScale_y_2(scale, high)), undefined, rt.color.ink, 16, true);
Ctx_seqDot(context, rt.point(SeqScale_x_2(scale, RootfModel_root()), axis), SeqColor_good(), 5);
Ctx_seqLabel(context, rt.seqNumber(current[0], places), rt.point(8, (size.height - 10)), rt.unit.leading, rt.color.ink, undefined, true);
Ctx_seqLabel(context, rt.seqNumber(middle, places), rt.point(SeqScale_x_2(scale, middle), (size.height - 10)), undefined, rt.color.ink, undefined, true);
Ctx_seqLabel(context, rt.seqNumber(current[1], places), rt.point((size.width - 8), (size.height - 10)), rt.unit.trailing, rt.color.ink, undefined, true);
}));
let $__builder1 = SeqPlot(150, rt.text("Fehler der Mitte und Schranke nach jeder Halbierung", "Error of the midpoint and bound after each halving"), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-0.6), 20.6, true), new rt.Range((-7.4), 0.3, true), size$2, 40);
Ctx_rootfPowers(context$2, scale$2, [0, (-2), (-4), (-6)]);
$L1: for (const n of rt.iter([0, 5, 10, 15, 20])) {

Ctx_seqLabel(context$2, ("" + rt.int(n)), rt.point(SeqScale_x_2(scale$2, n), (size$2.height - 9)));
}
Ctx_rootfCurve(context$2, rt.seq.map(new rt.Range(0, 20, true), (($0) => SeqScale_point(scale$2, $0, ((-($0 + 1)) * Math.log10(2.0))))), rt.color.secondary, 2);
Ctx_seqLabel(context$2, rt.text("Schranke", "Bound"), rt.point(SeqScale_x_2(scale$2, 7.6), SeqScale_y_2(scale$2, (-1.7))), rt.unit.leading, undefined, undefined, true);
$L3: for (const $i2 of rt.iter(rt.seq.enumerated(RootfBisectVisual_errors()))) {
if (!(true)) continue; let n$2 = $i2[0]; let value = $i2[1]; if (!((value > 0))) continue;
let up = ((n$2 > 0) && (value > rt.seq.at(RootfBisectVisual_errors(), (n$2 - 1))));
Ctx_seqDot(context$2, SeqScale_point(scale$2, n$2, Math.log10(value)), (up ? SeqColor_bad() : SeqColor_point()), ((n$2 === step) ? 5.5 : 3.8), (n$2 === step));
}
}));
let $__builder2 = SeqSlider(rt.text("Halbierungen k", "Halvings k"), ("" + ("k = ") + rt.int(step)), rt.binding(self, "k"), new rt.Range(0, 20, true));
let $__builder3 = RootfRow(rt.text("Fehler der Mitte", "Error of the midpoint"), [{ s: rootfError(error) }], (worse ? SeqColor_bad() : rt.color.ink));
let $__builder4 = RootfRow(rt.text("höchstens", "at most"), [{ s: rootfError(bound) }]);
let $__builder5 = SeqStatus((worse ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((step === 0) ? rt.text("Die gelbe Linie ist die Mitte, der grüne Punkt die Nullstelle. Halbiere. Wird die Mitte jedes Mal besser?", "The yellow line is the midpoint, the green dot the root. Halve it. Does the midpoint get better every time?") : (worse ? rt.text("Diese Mitte ist schlechter als die vorige. Die Schranke hat sich trotzdem halbiert.", "This midpoint is worse than the previous one. The bound was halved all the same.") : rt.text("Diesmal ist die Mitte besser als die vorige. Verlassen kannst du dich nur auf die Schranke.", "This time the midpoint is better than the previous one. Only the bound is reliable."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", step);
return $__builder0$2;
}
export const RootfSlopeVisual = rt.struct("RootfSlopeVisual", 'view', [{ n: "tenths", w: 'State', d: () => 5.0 }], { body: (self) => RootfSlopeVisual_body(self) });
export function RootfSlopeVisual_body(self) {
let m = (Math.min(15, Math.max((-15), rt.round(self.tenths))) / 10);
let values = RootfModel_iterate(0.2, 14, (($0) => (1 + (m * ($0 - 1)))));
let gaps = rt.seq.joined(rt.seq.map(rt.seq.prefix(values, 4), (($0$2) => rt.seqNumber(Math.abs(($0$2 - 1)), 3))), "  →  ");
let size = Math.abs(m);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(270, rt.text(("" + ("Spinnwebbild einer Geraden mit Steigung ") + rt.seqNumber(m, 1) + (" durch den Fixpunkt 1")), ("" + ("Cobweb of a line with slope ") + rt.seqNumber(m, 1) + (" through the fixed point 1"))), ((context, area) => {
let scale = SeqScale(new rt.Range(0, 2, true), new rt.Range(0, 2, true), area);
Ctx_seqAxes(context, scale, [0, 1, 2], [0, 1, 2], 0);
Ctx_rootfInside(context, scale, ((inner) => {
Ctx_seqLine(inner, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 2, 2), rt.color.tertiary, 2);
Ctx_seqLine(inner, SeqScale_point(scale, 0, (1 - m)), SeqScale_point(scale, 2, (1 + m)), SeqColor_point(), 3);
let web = [SeqScale_point(scale, 0.2, 0)];
$L2: for (const $i1 of rt.iter(rt.seq.zip(values, rt.seq.dropFirst(values)))) {
if (!(true)) continue; let a = $i1[0]; let b = $i1[1];
(web = rt.seq.append(web, SeqScale_point(scale, a, b)));
(web = rt.seq.append(web, SeqScale_point(scale, b, b)));
if ((Math.abs((b - 1)) > 1.2)) {
break $L2;
}
}
Ctx_rootfCurve(inner, web, SeqColor_bad(), 2.2);
Ctx_seqDot(inner, SeqScale_point(scale, 1, 1), SeqColor_good(), 5, true);
Ctx_seqDot(inner, SeqScale_point(scale, 0.2, 0), SeqColor_bad(), 5);
}));
Ctx_seqLabel(context, "y = x", rt.point(SeqScale_x_2(scale, 1.72), (SeqScale_y_2(scale, 1.72) + 16)), rt.unit.leading, undefined, undefined, true);
}));
let $__builder1 = SeqSlider(rt.text("Steigung der blauen Geraden", "Slope of the blue line"), rt.seqNumber(m, 1), rt.binding(self, "tenths"), new rt.Range((-15), 15, true));
let $__builder2 = RootfRow(rt.text("Abstand", "Distance"), [{ s: gaps }]);
let $__builder3 = SeqStatus(((size < 0.95) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), RootfSlopeVisual_status(self, m));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", m);
return $__builder0$2;
}
export function RootfSlopeVisual_status(self, m) {
if ((Math.abs(m) < 0.05)) {
return rt.text("Waagerecht: Ein einziger Schritt genügt. Merk dir das für das Newton-Verfahren.", "Horizontal: a single step is enough. Keep this in mind for Newton’s method.");
}
if ((m > 1.05)) {
return rt.text("Steiler als die Diagonale: Die Treppe führt vom Fixpunkt weg.", "Steeper than the diagonal: the staircase leads away from the fixed point.");
}
if ((m > 0.95)) {
return rt.text("Die Gerade liegt genau auf der Diagonalen. Jede Zahl ist Fixpunkt, nichts bewegt sich.", "The line lies exactly on the diagonal. Every number is a fixed point, nothing moves.");
}
if ((m > 0)) {
return rt.text(("" + ("Eine Treppe zum Fixpunkt. Jeder Schritt macht den Abstand ") + rt.seqNumber(m, 1) + ("-mal so groß.")), ("" + ("A staircase to the fixed point. Each step multiplies the distance by ") + rt.seqNumber(m, 1) + "."));
}
if ((m > (-0.95))) {
return rt.text(("" + ("Eine Spirale nach innen. Die Werte springen um den Fixpunkt, der Abstand wird jedes Mal ") + rt.seqNumber((-m), 1) + ("-mal so groß.")), ("" + ("A spiral inwards. The values jump around the fixed point, and each step multiplies the distance by ") + rt.seqNumber((-m), 1) + "."));
}
if ((m > (-1.05))) {
return rt.text("Genau −1: Die Werte springen für immer zwischen zwei Zahlen, wie bei der Taste 1/x.", "Exactly −1: the values jump between two numbers forever, as with the 1/x key.");
}
return rt.text("Eine Spirale nach außen. Der Abstand wächst bei jedem Schritt.", "A spiral outwards. The distance grows with every step.");
}
export const RootfFormsVisual = rt.struct("RootfFormsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => RootfFormsVisual_body(self) });
export const RootfFormsVisual_titles = rt.lazy(() => ["\\(\\frac{x^3-5}{2}\\)", "\\(\\sqrt[3]{2x+5}\\)", "\\(\\frac{5}{x^2-2}\\)", "\\(\\sqrt{2+\\frac{5}{x}}\\)"]);
export const RootfFormsVisual_slopes = rt.lazy(() => [6.58, 0.15, (-3.68), (-0.27)]);
export const RootfFormsVisual_limit = rt.lazy(() => 6);
export function RootfFormsVisual_rule(choice, x) {
let value;
$W2: { const $s1 = choice;
if (rt.eq(0, $s1)) {
value = ((((x * x) * x) - 5) / 2);
break $W2; }
if (rt.eq(1, $s1)) {
value = Math.cbrt(((2 * x) + 5));
break $W2; }
if (rt.eq(2, $s1)) {
value = (5 / ((x * x) - 2));
break $W2; }
{
value = ((x > 0) ? Math.sqrt((2 + (5 / x))) : NaN);
break $W2; }
}
return (Number.isFinite(value) ? value : null);
}
export function RootfFormsVisual_body(self) {
let form = Math.min(Math.max(self.choice, 0), (rt.seq.count(RootfFormsVisual_titles()) - 1));
let values = ((() => {
let list = [2.0];
$L2: for (const $i1 of rt.iter(new rt.Range(0, Math.min(Math.max(self.steps, 0), RootfFormsVisual_limit()), false))) {

let $c3, next; if (!(($c3 = RootfFormsVisual_rule(form, rt.seq.at(list, (rt.seq.count(list) - 1))), true) && $c3 != null && (next = $c3, true))) {
break $L2;
}
(list = rt.seq.append(list, next));
}
return list;
}))();
let count = (rt.seq.count(values) - 1);
let arrives = (Math.abs(rt.seq.at(RootfFormsVisual_slopes(), form)) < 1);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(RootfFormsVisual_titles(), ({ get: (() => form), set: (($0) => {
self.choice = $0;
self.steps = 0;
}) }));
let $__builder1 = SeqPlot(240, rt.text(("" + ("Umformung ") + rt.int((form + 1)) + (" als Kurve, Diagonale und ") + rt.int(count) + (" Schritte")), ("" + ("Form ") + rt.int((form + 1)) + (" as a curve, the diagonal and ") + rt.int(count) + (" steps"))), ((context, size) => {
let scale = SeqScale(new rt.Range(1.5, 2.7, true), new rt.Range(1.5, 2.7, true), size);
Ctx_seqAxes(context, scale, [], [1.5, 2, 2.5], 1);
$L4: for (const tick of rt.iter([1.5, 2, 2.5])) {

Ctx_seqLabel(context, rt.seqNumber(tick, 1), rt.point(SeqScale_x_2(scale, tick), (size.height - 9)));
}
Ctx_rootfInside(context, scale, ((inner) => {
Ctx_seqLine(inner, SeqScale_point(scale, 1.5, 1.5), SeqScale_point(scale, 2.7, 2.7), rt.color.tertiary, 2);
let curve = rt.seq.compactMap(new rt.Range(0, 100, true), ((i) => {
let x = (1.5 + (0.012 * i));
let $c5, y; if (!(($c5 = RootfFormsVisual_rule(form, x), true) && $c5 != null && (y = $c5, true))) {
return null;
}
return SeqScale_point(scale, x, Math.min(6, Math.max((-3), y)));
}));
Ctx_rootfCurve(inner, curve, SeqColor_point(), 3);
let web = [SeqScale_point(scale, 2, 1.5)];
$L7: for (const $i6 of rt.iter(rt.seq.zip(values, rt.seq.dropFirst(values)))) {
if (!(true)) continue; let a = $i6[0]; let b = $i6[1];
let shown = Math.min(6, Math.max((-3), b));
(web = rt.seq.append(web, SeqScale_point(scale, a, shown)));
(web = rt.seq.append(web, SeqScale_point(scale, shown, shown)));
if (((b < 1.4) || (b > 2.8))) {
break $L7;
}
}
if ((rt.seq.count(web) > 1)) {
Ctx_rootfCurve(inner, web, SeqColor_bad(), 2.2);
}
Ctx_seqDot(inner, SeqScale_point(scale, RootfModel_root(), RootfModel_root()), SeqColor_good(), 5, true);
Ctx_seqDot(inner, SeqScale_point(scale, 2, 1.5), SeqColor_bad(), 5);
}));
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Nächster Wert", "Next value"), "arrow.turn.up.right", (count < RootfFormsVisual_limit()), (() => self.steps = (count + 1)));
let $__builder1$2 = null;
if ((count > 0)) {
let $__builder2 = SeqResetButton((() => self.steps = 0));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3$2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.joined(rt.seq.map(rt.seq.suffix(values, 4), (($0$2) => ((Math.abs($0$2) > 9999) ? rt.seqNumber($0$2, 0) : rt.seqNumber($0$2, 4)))), "  →  ")), rt.appFont(15, "semibold"))), rt.color.ink), 1), 0.6);
let $__builder4 = SeqStatus(((count < 3) ? SeqStatus_Mood.neutral : (arrives ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), ((count < 3) ? rt.text("Schau zuerst auf den grünen Schnittpunkt: Ist die blaue Kurve dort steiler oder flacher als die Diagonale? Dann tippe.", "First look at the green intersection: is the blue curve steeper or flatter than the diagonal there? Then tap.") : (arrives ? rt.text(("" + ("Kommt an. Am Fixpunkt ist die Steigung etwa ") + rt.seqNumber(rt.seq.at(RootfFormsVisual_slopes(), form), 2) + (", also flacher als die Diagonale.")), ("" + ("It arrives. The slope at the fixed point is about ") + rt.seqNumber(rt.seq.at(RootfFormsVisual_slopes(), form), 2) + (", so flatter than the diagonal."))) : rt.text(("" + ("Kommt nicht an. Am Fixpunkt ist die Steigung etwa ") + rt.seqNumber(rt.seq.at(RootfFormsVisual_slopes(), form), 2) + (", also steiler als die Diagonale.")), ("" + ("It does not arrive. The slope at the fixed point is about ") + rt.seqNumber(rt.seq.at(RootfFormsVisual_slopes(), form), 2) + (", so steeper than the diagonal."))))));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder4);
})), "light", self.steps);
return $__builder0$3;
}
export const RootfBoundsVisual = rt.struct("RootfBoundsVisual", 'view', [{ n: "left", w: 'State', d: () => 0.0 }, { n: "right", w: 'State', d: () => 20.0 }], { body: (self) => RootfBoundsVisual_body(self) });
export const RootfBoundsVisual_Plan = rt.struct("RootfBoundsVisual_Plan", 'plain', [{ n: "promised" }, { n: "proven" }]);
export const RootfBoundsVisual_values = rt.lazy(() => RootfModel_iterate(0.7, 120, (($0) => Math.cos($0))));
export const RootfBoundsVisual_actual = rt.lazy(() => (rt.seq.firstWhere(new rt.Range(1, 120, true), (($0) => (Math.abs((rt.seq.at(RootfBoundsVisual_values(), $0) - RootfModel_cosine())) <= 1e-6))) ?? 120));
export const RootfBoundsVisual_plans = rt.lazy(() => rt.seq.map(new rt.Range(15, 20, true), ((n) => {
let l = Math.sin((n / 20));
let first = Math.abs((rt.seq.at(RootfBoundsVisual_values(), 1) - rt.seq.at(RootfBoundsVisual_values(), 0)));
let promised = (rt.seq.firstWhere(new rt.Range(1, 120, true), (($0) => (((Math.pow(l, $0) / (1 - l)) * first) <= 1e-6))) ?? 120);
let proven = (rt.seq.firstWhere(new rt.Range(1, 120, true), (($0$2) => (((l / (1 - l)) * Math.abs((rt.seq.at(RootfBoundsVisual_values(), $0$2) - rt.seq.at(RootfBoundsVisual_values(), ($0$2 - 1))))) <= 1e-6))) ?? 120);
return RootfBoundsVisual_Plan(promised, proven);
})));
export function RootfBoundsVisual_body(self) {
let low = Math.min(14, Math.max(0, Math.trunc(rt.round(self.left))));
let high = Math.min(20, Math.max(15, Math.trunc(rt.round(self.right))));
let a = (low / 20); let b = (high / 20);
let imageLow = Math.cos(b); let imageHigh = Math.cos(a);
let stays = ((imageLow >= a) && (imageHigh <= b));
let plan = rt.seq.at(RootfBoundsVisual_plans(), (high - 15));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(128, rt.text(("" + ("Intervall von ") + rt.seqNumber(a) + (" bis ") + rt.seqNumber(b) + (", die Kosinuswerte darauf reichen von ") + rt.seqNumber(imageLow, 3) + (" bis ") + rt.seqNumber(imageHigh, 3)), ("" + ("Interval from ") + rt.seqNumber(a) + (" to ") + rt.seqNumber(b) + (", the cosine values on it run from ") + rt.seqNumber(imageLow, 3) + (" to ") + rt.seqNumber(imageHigh, 3))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1, true), new rt.Range(0, 1, true), size, 46);
let top = 32; let below = 74;
$L1: for (const x of rt.iter([a, b])) {

Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, x), top), rt.point(SeqScale_x_2(scale, x), (below + 14)), rt.color.tertiary, 1.5, true);
}
function block(from, to, y, color) {
if (!((to > from))) {
return;
}
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, from), (y - 7), Math.max(1.5, (SeqScale_x_2(scale, to) - SeqScale_x_2(scale, from))), 14)), color);
}
block(a, b, top, SeqColor_marker());
block(imageLow, imageHigh, below, SeqColor_point());
if ((imageLow < a)) {
let edge = SeqScale_x_2(scale, a); let width = Math.max(5, (edge - SeqScale_x_2(scale, imageLow)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((edge - width), (below - 7), width, 14)), SeqColor_bad());
}
if ((imageHigh > b)) {
let edge$2 = SeqScale_x_2(scale, b); let width$2 = Math.max(5, (SeqScale_x_2(scale, imageHigh) - edge$2));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(edge$2, (below - 7), width$2, 14)), SeqColor_bad());
}
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, RootfModel_cosine()), 12), rt.point(SeqScale_x_2(scale, RootfModel_cosine()), (below + 14)), SeqColor_good(), 3);
Ctx_seqLabel(context, "I", rt.point(8, top), rt.unit.leading, rt.color.ink, 14, true);
Ctx_seqLabel(context, "cos(I)", rt.point(4, below), rt.unit.leading, rt.color.ink, 13, true);
$L2: for (const tick of rt.iter([0, 0.25, 0.5, 0.75, 1])) {

Ctx_seqLabel(context, rt.seqNumber(tick), rt.point(SeqScale_x_2(scale, tick), (size.height - 10)));
}
}));
let $__builder1 = SeqSlider(rt.text("linkes Ende", "left end"), rt.seqNumber(a, 2, true), rt.binding(self, "left"), new rt.Range(0, 14, true));
let $__builder2 = SeqSlider(rt.text("rechtes Ende", "right end"), rt.seqNumber(b, 2, true), rt.binding(self, "right"), new rt.Range(15, 20, true));
let $__builder3 = RootfRow(rt.text("schlechtester Faktor L", "worst factor L"), [{ s: rt.seqNumber(Math.sin(b), 2, true) }]);
let $__builder4 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$2 = RootfBoundsVisual_bar(self, rt.text("vorher versprochen", "promised in advance"), (stays ? plan.promised : null), rt.color.secondary);
let $__builder1$2 = RootfBoundsVisual_bar(self, rt.text("nachher bewiesen", "proven afterwards"), (stays ? plan.proven : null), SeqColor_bad());
let $__builder2$2 = RootfBoundsVisual_bar(self, rt.text("wirklich nötig", "really needed"), RootfBoundsVisual_actual(), SeqColor_point());
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder5 = SeqStatus(((!stays) ? SeqStatus_Mood.bad : ((plan.promised <= 38) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), RootfBoundsVisual_status(self, stays, ((imageLow < a) ? imageLow : imageHigh), (imageLow < a), plan.promised, ((low === 0) && (high === 20))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", ((low * 100) + high));
return $__builder0$3;
}
export function RootfBoundsVisual_bar(self, title, count, color) {
return rt.v.vstack(undefined, 4, (() => {
let $__builder0 = RootfRow(title, [{ s: (rt.opt(count, (($0) => rt.text(("" + rt.int($0) + (" Drücke")), ("" + rt.int($0) + (" presses"))))) ?? rt.text("keine Garantie", "no guarantee")) }], undefined, color);
let $__builder1 = rt.v.a11yHidden(rt.v.background(rt.v.frame(rt.v.geometry(((area) => {
let $__builder0$2 = rt.v.frame(rt.v.fill(rt.v.capsule(), color), (area.size.width * Math.min(1, ((count ?? 0) / 80))));
return $__builder0$2;
})), undefined, 8), rt.v.fill(rt.v.capsule(), rt.alpha(rt.color.tertiary, 0.2))), true);
return rt.v.block($__builder0, $__builder1);
}));
}
export function RootfBoundsVisual_status(self, stays, outside, tooLow, promised, start) {
if ((!stays)) {
return (tooLow ? rt.text(("" + ("Der Wert ") + rt.seqNumber(outside, 3, true) + (" ragt links heraus. Das ist keine Selbstabbildung, also gilt der Satz nicht.")), ("" + ("The value ") + rt.seqNumber(outside, 3, true) + (" sticks out on the left. The interval is not mapped into itself, so the theorem does not apply."))) : rt.text(("" + ("Der Wert ") + rt.seqNumber(outside, 3, true) + (" ragt rechts heraus. Das ist keine Selbstabbildung, also gilt der Satz nicht.")), ("" + ("The value ") + rt.seqNumber(outside, 3, true) + (" sticks out on the right. The interval is not mapped into itself, so the theorem does not apply."))));
}
if (start) {
return rt.text("So viel garantiert dir ganz [0, 1]. Rück zuerst das rechte Ende nach links. Was passiert mit L?", "This is what all of [0, 1] guarantees. Move the right end to the left first. What happens to L?");
}
if ((promised <= 38)) {
return rt.text("Das ist das beste Intervall, das du hier einstellen kannst. Der untere Balken passt gerade noch hinein.", "This is the best interval you can set here. The lower bar only just fits inside.");
}
return rt.text("Der untere Balken liegt im oberen, der Satz gilt. Geht es noch enger?", "The lower bar lies inside the upper one, so the theorem applies. Can you go narrower?");
}
export const RootfHeronVisual = rt.struct("RootfHeronVisual", 'view', [{ n: "start", w: 'State', d: () => 1.0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => RootfHeronVisual_body(self) });
export const RootfHeronVisual_target = rt.lazy(() => Math.sqrt(10.0));
export function RootfHeronVisual_body(self) {
let first = Math.min(10, Math.max(1, self.start));
let count = Math.min(Math.max(self.steps, 0), 6);
let x = rt.seq.at(RootfModel_iterate(first, count, (($0) => (($0 + (10 / $0)) / 2))), count);
let partner = (10 / x);
let low = Math.min(x, partner); let high = Math.max(x, partner);
let exact = ((high - low) < 5e-11);
let text = rt.seqNumber(x, 10, true); let other = rt.seqNumber(partner, 10, true);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(120, rt.text(("" + ("Zahlenstrahl mit x = ") + rt.seqNumber(x, 4) + (" und 10 durch x = ") + rt.seqNumber(partner, 4)), ("" + ("Number line with x = ") + rt.seqNumber(x, 4) + (" and 10 over x = ") + rt.seqNumber(partner, 4))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.5, 10.5, true), new rt.Range(0, 1, true), size, 12);
let y = 62;
Ctx_seqLine(context, rt.point(10, y), rt.point((size.width - 10), y), rt.color.tertiary, 2);
$L1: for (const n of rt.iter(new rt.Range(1, 10, true))) {

Ctx_seqLabel(context, ("" + rt.int(n)), rt.point(SeqScale_x_2(scale, n), (size.height - 12)));
}
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, low), y), rt.point(SeqScale_x_2(scale, high), y), rt.alpha(SeqColor_good(), 0.35), 12);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, RootfHeronVisual_target()), (y - 18)), rt.point(SeqScale_x_2(scale, RootfHeronVisual_target()), (y + 18)), SeqColor_good(), 3);
Ctx_seqLabel(context, "√10", rt.point(SeqScale_x_2(scale, RootfHeronVisual_target()), (y + 28)), undefined, SeqColor_good(), 13, true);
Ctx_seqDot(context, rt.point(SeqScale_x_2(scale, partner), y), SeqColor_bad(), 6);
Ctx_seqDot(context, rt.point(SeqScale_x_2(scale, x), y), SeqColor_point(), 6);
let near = (Math.abs((SeqScale_x_2(scale, x) - SeqScale_x_2(scale, partner))) < 44);
Ctx_seqLabel(context, "x", rt.point((SeqScale_x_2(scale, x) + (near ? 12 : 0)), (y - 24)), undefined, SeqColor_point(), 14, true);
Ctx_seqLabel(context, "10/x", rt.point((SeqScale_x_2(scale, partner) - (near ? 18 : 0)), (y - 24)), undefined, SeqColor_bad(), 14, true);
}));
let $__builder1 = SeqSlider(rt.text("Startwert", "Starting value"), rt.seqNumber(first, 1), ({ get: (() => first), set: (($0$2) => {
self.start = $0$2;
self.steps = 0;
}) }), new rt.Range(1, 10, true), 0.5);
let $__builder2 = RootfRow("x", rootfDigits(text, other)[0], undefined, SeqColor_point());
let $__builder3 = RootfRow("10/x", rootfDigits(other, text)[0], undefined, SeqColor_bad());
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Mitte nehmen", "Take the middle"), "arrow.right.and.line.vertical.and.arrow.left", (count < 6), (() => self.steps = (count + 1)));
let $__builder1$2 = null;
if ((count > 0)) {
let $__builder2$2 = SeqResetButton((() => self.steps = 0));
let $__builder3$2 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3$2);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder5 = SeqStatus((exact ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (exact ? rt.text("Zu groß und zu klein stimmen auf zehn Stellen überein. Dazwischen liegt √10, also sind diese Stellen richtig.", "Too big and too small agree in ten places. √10 lies between them, so these places are correct.") : ((count === 0) ? rt.text("Ist x zu klein, dann ist 10/x zu groß, und umgekehrt. Die Wurzel liegt immer dazwischen. Nimm die Mitte.", "If x is too small, then 10/x is too big, and vice versa. The root always lies between them. Take the middle.") : rt.text(("" + ("Nach ") + rt.int(count) + (" ") + ((count === 1) ? "Schritt" : "Schritten") + (" liegt √10 in einem Bereich der Länge ") + rootfError((high - low)) + (". Grün sind gemeinsame Ziffern.")), ("" + ("After ") + rt.int(count) + (" ") + ((count === 1) ? "step" : "steps") + (", √10 lies in a range of length ") + rootfError((high - low)) + (". Common digits are green."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "light", self.steps);
return $__builder0$3;
}
export const RootfRaceVisual = rt.struct("RootfRaceVisual", 'view', [{ n: "k", w: 'State', d: () => 0.0 }], { body: (self) => RootfRaceVisual_body(self) });
export const RootfRaceVisual_runs = rt.lazy(() => [rt.seq.map(rt.seq.prefix(RootfModel_halvings(), 11), (($0) => (($0[0] + $0[1]) / 2))), RootfModel_iterate(2, 10, (($0$2) => Math.cbrt(((2 * $0$2) + 5)))), RootfModel_iterate(2, 10, (($0$3) => ($0$3 - (RootfModel_f($0$3) / RootfModel_slope($0$3)))))]);
export function RootfRaceVisual_body(self) {
let step = Math.min(Math.max(Math.trunc(self.k), 0), 10);
let target = rt.seqNumber(RootfModel_root(), 12, true);
let names = [rt.text("Bisektion", "Bisection"), rt.text("Fixpunkt", "Fixed point"), "Newton"];
let results = rt.seq.map(RootfRaceVisual_runs(), (($0) => rootfDigits(rt.seqNumber(rt.seq.at($0, step), 12, true), target)));
let $__builder0$7 = rt.v.haptic(SeqCard((() => {
let $__builder0$6 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 12, (() => {
let $__builder0$5 = rt.v.each(rt.seq.indices(names), (($k1) => $k1), ((index) => {
let $__builder0$4 = rt.v.vstack(undefined, 6, (() => {
let $__builder0 = RootfRow(rt.seq.at(names, index), rt.seq.at(results, index)[0]);
let $__builder1 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 3, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 12, false), (($k2) => $k2), ((place) => {
let $__builder0$2 = rt.v.frame(rt.v.fill(rt.v.rounded(3), ((place < rt.seq.at(results, index)[1]) ? SeqColor_good() : rt.alpha(rt.color.tertiary, 0.22))), undefined, 9);
return $__builder0$2;
}));
return $__builder0$3;
})), "ignore"), rt.text(("" + rt.int(rt.seq.at(results, index)[1]) + (" von 12 Nachkommastellen richtig")), ("" + rt.int(rt.seq.at(results, index)[1]) + (" of 12 decimal places correct"))));
return rt.v.block($__builder0, $__builder1);
}));
return $__builder0$4;
}));
return $__builder0$5;
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder1$2 = SeqSlider(rt.text("Schritte k", "Steps k"), ("" + ("k = ") + rt.int(step)), rt.binding(self, "k"), new rt.Range(0, 10, true));
let $__builder2 = SeqStatus(((step >= 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), rt.seq.at([rt.text("Grün sind die Ziffern, die schon stimmen. Geh Schritt für Schritt: Wie wächst ihre Zahl in jeder Zeile?", "Digits that are already correct are green. Go step by step: how does their number grow in each row?"), rt.text("Newton zeigt 2,1. Das ist schon nah dran, auch wenn noch keine Nachkommastelle stimmt.", "Newton shows 2.1. That is already close, even though no decimal place is right yet."), rt.text("Newton setzt sich ab.", "Newton pulls ahead."), rt.text("Newton hat mit einem Schritt mehr Stellen gewonnen als die beiden anderen zusammen seit dem Start.", "In a single step Newton gained more places than the other two together since the start."), rt.text("Newton ist fertig. Die anderen brauchen für jede Stelle etwa gleich viele Schritte.", "Newton is done. The others need about the same number of steps for each place.")], Math.min(step, 4)));
return rt.v.block($__builder0$6, $__builder1$2, $__builder2);
})), "selection", step);
return $__builder0$7;
}
export const RootfBudgetVisual = rt.struct("RootfBudgetVisual", 'view', [{ n: "budget", w: 'State', d: () => 2.0 }], { body: (self) => RootfBudgetVisual_body(self) });
export const RootfBudgetVisual_bisection = rt.lazy(() => [...rt.iter(rt.seq.map(rt.seq.prefix(RootfModel_halvings(), 9), (($0) => Math.abs(((($0[0] + $0[1]) / 2) - RootfModel_root())))))]);
export const RootfBudgetVisual_falsi = rt.lazy(() => [3.573e-2, 1.329e-2, 4.912e-3, 1.812e-3, 6.678e-4, 2.460e-4, 9.064e-5, 3.339e-5, 1.230e-5]);
export const RootfBudgetVisual_secant = rt.lazy(() => [3.573e-2, 1.329e-2, 2.727e-4, 2.051e-6, 3.147e-10, 3.633e-16, 6.437e-26, 1.317e-41, 1e-60]);
export const RootfBudgetVisual_newton = rt.lazy(() => [5.449e-3, 5.449e-3, 1.664e-5, 1.664e-5, 1.559e-10, 1.559e-10, 1.368e-20, 1.368e-20, 1.053e-40]);
export function RootfBudgetVisual_body(self) {
let count = Math.min(Math.max(Math.trunc(self.budget), 2), 10);
let index = (count - 2);
let names = [rt.text("Bisektion", "Bisection"), "Regula falsi", rt.text("Sekante", "Secant"), "Newton"];
let series = [[RootfBudgetVisual_bisection(), rt.color.tertiary], [RootfBudgetVisual_falsi(), SeqColor_bad()], [RootfBudgetVisual_secant(), SeqColor_good()], [RootfBudgetVisual_newton(), SeqColor_point()]];
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Fehler von vier Verfahren nach ") + rt.int(count) + (" Auswertungen")), ("" + ("Errors of four methods after ") + rt.int(count) + (" evaluations"))), ((context, size) => {
let scale = SeqScale(new rt.Range(1.7, 10.3, true), new rt.Range((-17), 0, true), size, 42);
Ctx_rootfPowers(context, scale, [0, (-4), (-8), (-12), (-16)]);
$L1: for (const n of rt.iter(new rt.Range(2, 10, true))) {

Ctx_seqLabel(context, ("" + rt.int(n)), rt.point(SeqScale_x_2(scale, n), (size.height - 9)));
}
Ctx_rootfInside(context, scale, ((inner) => {
Ctx_seqLine(inner, rt.point(SeqScale_x_2(scale, count), 6), rt.point(SeqScale_x_2(scale, count), (size.height - 22)), SeqColor_marker(), 4);
$L3: for (const $i2 of rt.iter(series)) {
if (!(true)) continue; let values = $i2[0]; let color = $i2[1];
let points = rt.seq.map(rt.seq.enumerated(values), (($0) => SeqScale_point(scale, ($0[0] + 2), Math.max((-30), Math.log10($0[1])))));
Ctx_rootfCurve(inner, points, color);
$L4: for (const point of rt.iter(points)) {

Ctx_seqDot(inner, point, color, 3.5);
}
}
}));
}));
let $__builder1 = SeqSlider(rt.text("Auswertungen von f oder f′", "Evaluations of f or f′"), ("" + rt.int(count)), rt.binding(self, "budget"), new rt.Range(2, 10, true));
let $__builder2 = rt.v.each(rt.seq.indices(names), (($k5) => $k5), ((row) => {
let value = rt.seq.at(rt.seq.at(series, row)[0], index);
let $__builder0$2 = RootfRow(rt.seq.at(names, row), [{ s: ((value < 1e-16) ? (rt.text("unter ", "below ") + rootfPower((-16))) : rootfError(value)) }], undefined, rt.seq.at(series, row)[1]);
return $__builder0$2;
}));
let $__builder3 = SeqStatus(((count >= 8) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), RootfBudgetVisual_status(self, count));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", count);
return $__builder0$3;
}
export function RootfBudgetVisual_status(self, count) {
$W2: { const $s1 = count;
if (rt.eq(2, $s1) || rt.eq(3, $s1)) {
return rt.text("Newton liegt vorn, hat aber für seinen Schritt f und f′ ausgewertet. Gib allen mehr Auswertungen.", "Newton leads, but its step cost one f and one f′. Give all methods more evaluations.");
break $W2; }
if (rt.eq(4, $s1) || rt.eq(6, $s1)) {
return rt.text("Newton hat gerade einen Schritt beendet und liegt vorn.", "Newton has just finished a step and leads.");
break $W2; }
if (rt.eq(5, $s1) || rt.eq(7, $s1)) {
return rt.text("Newton steckt mitten im Schritt. Die Sekante war schneller, denn sie braucht nur eine Auswertung pro Schritt.", "Newton is in the middle of a step. The secant was faster, because it needs only one evaluation per step.");
break $W2; }
{
return rt.text("Sekante und Newton haben die Genauigkeit von double erreicht. Die beiden vorsichtigen Verfahren sind weit zurück.", "Secant and Newton have reached double precision. The two cautious methods are far behind.");
break $W2; }
}
}
export const RootfStartVisual = rt.struct("RootfStartVisual", 'view', [{ n: "tenths", w: 'State', d: () => 20.0 }], { body: (self) => RootfStartVisual_body(self) });
export const RootfStartVisual_counts = rt.lazy(() => rt.seq.map(new rt.Range((-30), 40, true), ((i) => {
let x = (i / 10);
$L1: for (const n of rt.iter(new rt.Range(0, 150, false))) {

if ((Math.abs((x - RootfModel_root())) < 1e-10)) {
return n;
}
let slope = RootfModel_slope(x);
if (!((Math.abs(slope) > 1e-12))) {
return 150;
}
(x = (x - (RootfModel_f(x) / slope)));
}
return 150;
})));
export function RootfStartVisual_body(self) {
let tick = Math.min(40, Math.max((-30), Math.trunc(rt.round(self.tenths))));
let x0 = (tick / 10);
let height = RootfModel_f(x0); let slope = RootfModel_slope(x0);
let x1 = ((Math.abs(slope) > 1e-9) ? (x0 - (height / slope)) : x0);
let count = rt.seq.at(RootfStartVisual_counts(), (tick + 30));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text(("" + ("Kurve mit Tangente bei ") + rt.seqNumber(x0, 1) + (", sie trifft die Achse bei ") + rt.seqNumber(x1, 2)), ("" + ("Curve with the tangent at ") + rt.seqNumber(x0, 1) + (", it meets the axis at ") + rt.seqNumber(x1, 2))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.1), 4.1, true), new rt.Range((-30), 55, true), size, 12, 8);
let axis = SeqScale_y_2(scale, 0);
Ctx_seqLine(context, rt.point(6, axis), rt.point((size.width - 6), axis), rt.color.tertiary, 1.5);
Ctx_rootfInside(context, scale, ((inner) => {
let points = rt.seq.map(new rt.Range(0, 100, true), ((i) => {
let x = ((-3.1) + (0.072 * i));
return SeqScale_point(scale, x, RootfModel_f(x));
}));
Ctx_rootfCurve(inner, points, SeqColor_point(), 3);
Ctx_seqLine(inner, SeqScale_point(scale, (-3.1), (height + (slope * ((-3.1) - x0)))), SeqScale_point(scale, 4.1, (height + (slope * (4.1 - x0)))), SeqColor_bad(), 2);
Ctx_seqLine(inner, rt.point(SeqScale_x_2(scale, x0), axis), SeqScale_point(scale, x0, height), SeqColor_marker(), 3);
Ctx_seqDot(inner, rt.point(SeqScale_x_2(scale, RootfModel_root()), axis), SeqColor_good(), 5, true);
Ctx_seqDot(inner, SeqScale_point(scale, x0, height), SeqColor_point(), 5);
if ((x1 > (-3.1)) && (x1 < 4.1)) {
Ctx_seqDot(inner, rt.point(SeqScale_x_2(scale, x1), axis), SeqColor_bad(), 5);
}
}));
}));
let $__builder1 = SeqPlot(96, rt.text("Zahl der Newton-Schritte für jeden Startwert", "Number of Newton steps for each starting value"), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-3.1), 4.1, true), new rt.Range(0, 70, true), size$2, 12);
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(RootfStartVisual_counts()))) {
if (!(true)) continue; let i$2 = $i1[0]; let value = $i1[1];
let x$2 = SeqScale_x_2(scale$2, ((i$2 - 30) / 10));
let top = SeqScale_y_2(scale$2, Math.min(value, 70));
let bar = rt.rect((x$2 - 1.6), top, 3.2, Math.max(1, (SeqScale_y_2(scale$2, 0) - top)));
rt.ctx.fill(context$2, rt.paths.rounded(rt.paths.empty(), bar, 1), ((i$2 === (tick + 30)) ? SeqColor_marker() : ((value <= 8) ? SeqColor_good() : SeqColor_bad())));
}
Ctx_seqLine(context$2, rt.point(SeqScale_x_2(scale$2, x0), 6), rt.point(SeqScale_x_2(scale$2, x0), SeqScale_y_2(scale$2, 0)), SeqColor_marker(), 2);
$L3: for (const n of rt.iter(new rt.Range((-3), 4, true))) {

Ctx_seqLabel(context$2, rt.seqNumber(n, 0), rt.point(SeqScale_x_2(scale$2, n), (size$2.height - 9)));
}
}));
let $__builder2 = SeqSlider(rt.text("Startwert x₀", "Starting value x₀"), rt.seqNumber(x0, 1), rt.binding(self, "tenths"), new rt.Range((-30), 40, true));
let $__builder3 = RootfRow(rt.text("erster Schritt nach", "first step to"), [{ s: rt.seqNumber(x1, 2) }], undefined, SeqColor_bad());
let $__builder4 = RootfRow(rt.text("Schritte bis zum Ziel", "steps to the goal"), [{ s: ("" + rt.int(count)) }]);
let $__builder5 = SeqStatus(((count <= 8) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), ((Math.abs(slope) < 1) ? rt.text(("" + ("Fast waagerechte Tangente: Sie trifft die Achse weit draußen, bei ") + rt.seqNumber(x1, 1) + "."), ("" + ("Almost horizontal tangent: it meets the axis far away, at ") + rt.seqNumber(x1, 1) + ".")) : ((count <= 8) ? ((x0 > 0.85) ? rt.text("Rechts vom Tal geht es schnell. Schiebe weiter nach links, bis über die Mulde hinweg.", "To the right of the valley it is fast. Move further left, across the dip.") : rt.text("Glück gehabt: Der erste Schritt springt günstig. Beim Nachbarn sieht es anders aus.", "Lucky: the first steps jump to a good place. The neighbour behaves differently.")) : rt.text("Newton irrt erst umher, bevor es die Nullstelle findet. Ein kleiner Schubs am Startwert ändert alles.", "Newton wanders around before it finds the root. A small nudge to the starting value changes everything."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", tick);
return $__builder0$2;
}
