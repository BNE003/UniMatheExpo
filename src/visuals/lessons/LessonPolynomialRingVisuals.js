// Erzeugt mit `npm run port-visuals` aus LessonPolynomialRingVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function polySuperscript(n) {
let digits = rt.dict([["0", "⁰"], ["1", "¹"], ["2", "²"], ["3", "³"], ["4", "⁴"], ["5", "⁵"], ["6", "⁶"], ["7", "⁷"], ["8", "⁸"], ["9", "⁹"]]);
return rt.seq.joined(rt.seq.map(rt.int(n), (($0) => (rt.dictGet(digits, $0) ?? ""))));
}
export function polyString(coefficients) {
let text = "";
$L1: for (const k of rt.iter(rt.seq.reversed(rt.seq.indices(coefficients)))) {
 if (!((rt.seq.at(coefficients, k) !== 0))) continue;
let value = rt.seq.at(coefficients, k);
let size = Math.abs(value);
let power = ((k === 0) ? "" : ((k === 1) ? "x" : ("x" + polySuperscript(k))));
let term = ((((size === 1) && (k > 0)) ? "" : ("" + rt.int(size))) + power);
if ((text === "")) {
text = (((value < 0) ? "−" : "") + term);
} else {
(text = (text + (((value < 0) ? " − " : " + ") + term)));
}
}
return ((text === "") ? "0" : text.replaceAll(" ", " "));
}
export function Ctx_polyPerson(self, number, point) {
Ctx_seqDot(self, point, SeqColor_good(), 11);
Ctx_seqLabel(self, ("" + rt.int(number)), point, undefined, rt.color.white, 13, true);
}
export function polyReduce(f, t, g) {
let result = f;
$L1: while ((rt.seq.count(result) < ((rt.seq.count(t) + rt.seq.count(g)) - 1))) {

(result = rt.seq.append(result, 0));
}
$L2: for (const i of rt.iter(rt.seq.indices(t))) {

$L3: for (const j of rt.iter(rt.seq.indices(g))) {

(result = rt.setAt(result, (i + j), (rt.seq.at(result, (i + j)) - (rt.seq.at(t, i) * rt.seq.at(g, j)))));
}
}
let $c4, last; $L5: while (($c4 = rt.seq.last(result), true) && $c4 != null && (last = $c4, true) && (last === 0)) {

(($t6) => (result = $t6[0], $t6[1]))(rt.seq.removeLast(result));
}
return result;
}
export function polyMod(value, n) {
let rest = (value % n);
return ((rest < 0) ? (rest + n) : rest);
}
export const PolySecretVisual = rt.struct("PolySecretVisual", 'view', [{ n: "code", w: 'State', d: () => 2.0 }, { n: "third", w: 'State', d: () => false }], { body: (self) => PolySecretVisual_body(self) });
export function PolySecretVisual_value(self, x) {
let b = ((self.code - 4) / 4);
let a = ((5 - self.code) - b);
return ((self.code + (a * x)) + ((b * x) * x));
}
export function PolySecretVisual_body(self) {
let hit = (self.third && (Math.trunc(self.code) === 8));
let tint = (self.third ? (hit ? SeqColor_good() : SeqColor_bad()) : SeqColor_point());
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Kurve durch die Punkte der Personen 1 und 4, Code ") + rt.int(Math.trunc(self.code))), ("" + ("Curve through the points of persons 1 and 4, code ") + rt.int(Math.trunc(self.code)))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.35), 5.2, true), new rt.Range((-1), 14.5, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4, 5], [0, 4, 8, 12], 0);
Ctx_seqLine(context, SeqScale_point(scale, 0, (-1)), SeqScale_point(scale, 0, 14.3), SeqColor_marker(), 4);
Ctx_seqLabel(context, "Code", rt.point((SeqScale_x_2(scale, 0) + 7), SeqScale_y_2(scale, 13.6)), rt.unit.leading, rt.color.ink, 12, true);
let curve = rt.paths.empty();
let points = [];
$L1: for (const k of rt.iter(new rt.Range(0, 100, true))) {

let x = (k * 0.052);
let y = PolySecretVisual_value(self, x);
if ((y <= 14.4)) {
(points = rt.seq.append(points, SeqScale_point(scale, x, y)));
}
}
(curve = rt.paths.lines(curve, points));
rt.ctx.stroke(context, curve, tint, rt.strokeStyle(3, "round", "round"));
Ctx_polyPerson(context, 1, SeqScale_point(scale, 1, 5));
Ctx_polyPerson(context, 4, SeqScale_point(scale, 4, 8));
if (self.third) {
if ((!hit)) {
Ctx_seqLine(context, SeqScale_point(scale, 3, 5), SeqScale_point(scale, 3, PolySecretVisual_value(self, 3)), SeqColor_bad(), 2, true);
}
Ctx_polyPerson(context, 3, SeqScale_point(scale, 3, 5));
}
Ctx_seqDot(context, SeqScale_point(scale, 0, self.code), tint, 6, true);
}));
let $__builder1 = SeqSlider(rt.text("Vermuteter Code", "Suspected code"), ("" + rt.int(Math.trunc(self.code))), rt.binding(self, "code"), new rt.Range(0, 12, true));
let $__builder2;
if (self.third) {
let $__builder3 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.spacer();
let $__builder1$2 = SeqResetButton((() => {
self.third = false;
self.code = 2;
}));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = SeqButton(rt.text("Person 3 dazuholen", "Bring in person 3"), "person.fill.badge.plus", undefined, (() => self.third = true));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(1, $__builder6);
}
let $__builder7;
if (hit) {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text("Nur beim Code 8 läuft die Kurve durch alle drei Punkte. Der Tresor geht auf.", "Only for code 8 does the curve pass through all three points. The safe opens."));
let $__builder9 = $__builder8;
$__builder7 = rt.v.either(0, rt.v.either(0, $__builder9));
} else if (self.third) {
let $__builder10 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Beim Code ") + rt.int(Math.trunc(self.code)) + (" hat die Kurve an der Stelle 3 die Höhe ") + rt.seqNumber(PolySecretVisual_value(self, 3), 1) + (", Person 3 hat aber 5. Schiebe weiter.")), ("" + ("For code ") + rt.int(Math.trunc(self.code)) + (" the curve has height ") + rt.seqNumber(PolySecretVisual_value(self, 3), 1) + (" at position 3, but person 3 holds 5. Keep moving."))));
let $__builder11 = $__builder10;
$__builder7 = rt.v.either(0, rt.v.either(1, $__builder11));
} else {
let $__builder12 = SeqStatus(SeqStatus_Mood.neutral, ((Math.trunc(self.code) === 4) ? rt.text("Auch 4 ist möglich, die Kurve ist dann sogar gerade. Findest du einen Code, der nicht passt?", "4 is possible too, the curve is even straight then. Can you find a code that does not fit?") : rt.text(("" + ("Der Code ") + rt.int(Math.trunc(self.code)) + (" ist möglich: Die Kurve läuft durch beide Punkte. Findest du einen, der nicht passt?")), ("" + ("Code ") + rt.int(Math.trunc(self.code)) + (" is possible: the curve passes through both points. Can you find one that does not fit?")))));
let $__builder13 = $__builder12;
$__builder7 = rt.v.either(1, $__builder13);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder7);
})), "success", hit, ((_u, now) => now)), "selection", self.code);
return $__builder0$3;
}
export const PolyProductVisual = rt.struct("PolyProductVisual", 'view', [{ n: "n", w: 'State', d: () => 11.0 }], { body: (self) => PolyProductVisual_body(self) });
export function PolyProductVisual_term(self, value, degree) {
let rest = (value % Math.trunc(self.n));
if ((rest === 0)) {
return "0";
}
return polyString(((degree === 2) ? [0, 0, rest] : ((degree === 1) ? [0, rest] : [rest])));
}
export function PolyProductVisual_body(self) {
let m = Math.trunc(self.n);
let result = [(6 % m), (13 % m), (6 % m)];
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text(("" + ("Rechteck für das Produkt von 2x plus 3 und 3x plus 2 modulo ") + rt.int(m)), ("" + ("Rectangle for the product of 2x plus 3 and 3x plus 2 modulo ") + rt.int(m))), ((context, size) => {
let left = 52; let top = 34;
let wide = (((size.width - left) - 16) * 0.58); let narrow = (((size.width - left) - 16) * 0.42);
let tall = (((size.height - top) - 14) * 0.58); let low = (((size.height - top) - 14) * 0.42);
let cells = [[rt.rect(left, top, wide, tall), 6, 2], [rt.rect((left + wide), top, narrow, tall), 9, 1], [rt.rect(left, (top + tall), wide, low), 4, 1], [rt.rect((left + wide), (top + tall), narrow, low), 6, 0]];
$L2: for (const $i1 of rt.iter(cells)) {
if (!(true)) continue; let rect = $i1[0]; let value = $i1[1]; let degree = $i1[2];
let gone = ((value % m) === 0);
let tint = (gone ? SeqColor_bad() : ((degree === 2) ? SeqColor_good() : SeqColor_point()));
let shape = rt.paths.rounded(rt.paths.empty(), rt.rects.inset(rect, 2, 2), 8);
rt.ctx.fill(context, shape, rt.alpha(tint, (((degree === 0) && (!gone)) ? 0.1 : 0.2)));
rt.ctx.stroke(context, shape, rt.alpha(tint, 0.7), 1.5);
Ctx_seqLabel(context, PolyProductVisual_term(self, value, degree), rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, (gone ? SeqColor_bad() : rt.color.ink), 19, true);
}
Ctx_seqLabel(context, "2x", rt.point((left + (wide / 2)), 18), undefined, rt.color.secondary, 15, true);
Ctx_seqLabel(context, "3", rt.point(((left + wide) + (narrow / 2)), 18), undefined, rt.color.secondary, 15, true);
Ctx_seqLabel(context, "3x", rt.point(28, (top + (tall / 2))), undefined, rt.color.secondary, 15, true);
Ctx_seqLabel(context, "2", rt.point(28, ((top + tall) + (low / 2))), undefined, rt.color.secondary, 15, true);
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Produkt", "Product")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(polyString([rt.seq.at(result, 0), rt.seq.at(result, 1), rt.seq.at(result, 2)])), rt.appFont(22, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Koeffizienten modulo n", "Coefficients modulo n"), ("" + ("n = ") + rt.int(m)), rt.binding(self, "n"), new rt.Range(4, 13, true));
let $__builder3;
if ((m === 6)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.bad, rt.text("2 · 3 = 6 = 0: Der höchste Term ist weg. Auch 3 · 2 fällt weg, und 4x + 3x = 7x = x. Der Grad ist nur noch 1.", "2 · 3 = 6 = 0: the highest term is gone. So is 3 · 2, and 4x + 3x = 7x = x. The degree is only 1."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((m === 13)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("4x + 9x = 13x = 0, der mittlere Term ist weg. Der Grad ist trotzdem 2, denn 6x² bleibt.", "4x + 9x = 13x = 0, the middle term is gone. The degree is still 2, because 6x² remains."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Vor x² steht ") + rt.int((6 % m)) + (", also ist der Grad 2. Bei welchem n verschwindet der höchste Term?")), ("" + ("The coefficient of x² is ") + rt.int((6 % m)) + (", so the degree is 2. For which n does the highest term vanish?"))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "selection", self.n);
return $__builder0$3;
}
export const PolyDivisionVisual = rt.struct("PolyDivisionVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "done", w: 'State', d: () => 0 }, { n: "wrong", w: 'State', d: () => null }], { body: (self) => PolyDivisionVisual_body(self) });
export const PolyDivisionVisual_Exercise = rt.struct("PolyDivisionVisual_Exercise", 'plain', [{ n: "dividend" }, { n: "divisor" }, { n: "rounds" }]);
export const PolyDivisionVisual_exercises = rt.lazy(() => [PolyDivisionVisual_Exercise([1, 3, (-2), 1], [(-2), 1], [[[[0, 1], [0, 0, 1], [0, (-2)]], 1], [[[0, 3], [1], [3]], 2]]), PolyDivisionVisual_Exercise([5, 1, 3, 2], [1, 0, 1], [[[[0, 2], [2], [0, 0, 2]], 0], [[[0, 3], [3], [0, (-1)]], 1]])]);
export function PolyDivisionVisual_body(self) {
let exercise = rt.seq.at(PolyDivisionVisual_exercises(), self.choice);
let used = rt.seq.map(rt.seq.prefix(exercise.rounds, self.done), (($0) => rt.seq.at($0[0], $0[1])));
let rests = rt.seq.reduceInto(used, [exercise.dividend], ((list, t) => (list.v = rt.seq.append(list.v, polyReduce(rt.seq.at(list.v, (rt.seq.count(list.v) - 1)), t, exercise.divisor)))));
let rest = rt.seq.at(rests, (rt.seq.count(rests) - 1));
let finished = (self.done === rt.seq.count(exercise.rounds));
let quotient = rt.seq.reduceInto(used, rt.seq.repeat(0, 4), ((sum, t$2) => {
$L1: for (const k of rt.iter(rt.seq.indices(t$2))) {

(sum.v = rt.setAt(sum.v, k, (rt.seq.at(sum.v, k) + rt.seq.at(t$2, k))));
}
}));
let $__builder0$5 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Aufgabe 1", "Task 1"), rt.text("Aufgabe 2", "Task 2")], ({ get: (() => self.choice), set: (($0$2) => {
self.done = 0;
self.wrong = null;
self.choice = $0$2;
}) }));
let $__builder1$3 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(0, 9, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text((rt.text("Teiler: ", "Divisor: ") + polyString(exercise.divisor))), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = PolyDivisionVisual_row(self, rt.text("Start", "Start"), polyString(exercise.dividend), rt.color.ink);
let $__builder2 = rt.v.each(new rt.Range(0, self.done, false), (($k2) => $k2), ((index) => {
let $__builder0$3 = PolyDivisionVisual_row(self, rt.text("minus", "minus"), (((polyString(rt.seq.at(used, index)) + " · (") + polyString(exercise.divisor)) + ")"), SeqColor_point());
let $__builder1$2 = PolyDivisionVisual_row(self, rt.text("Rest", "Rest"), polyString(rt.seq.at(rests, (index + 1))), ((index === (rt.seq.count(exercise.rounds) - 1)) ? SeqColor_good() : rt.color.ink));
return rt.v.block($__builder0$3, $__builder1$2);
}));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
})), 14), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$2;
if (finished) {
let $__builder3 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Fertig: Der Rest hat kleineren Grad als der Teiler. Quotient ") + polyString(quotient) + (", Rest ") + polyString(rest) + "."), ("" + ("Done: the remainder has smaller degree than the divisor. Quotient ") + polyString(quotient) + (", remainder ") + polyString(rest) + ".")));
let $__builder4 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$4 = rt.v.spacer();
let $__builder1$4 = SeqResetButton((() => {
self.done = 0;
self.wrong = null;
}));
return rt.v.block($__builder0$4, $__builder1$4);
}));
let $__builder5 = rt.v.block($__builder3, $__builder4);
$__builder2$2 = rt.v.either(0, $__builder5);
} else {
let round = rt.seq.at(exercise.rounds, self.done);
let next = (self.done + 1);
let $__builder6 = rt.v.color(rt.v.font(rt.v.text(rt.text("Womit nimmst du den Teiler mal?", "What do you multiply the divisor by?")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder7 = SeqChips(rt.seq.map(round[0], polyString), ({ get: (() => (self.wrong ?? (-1))), set: ((pick) => {
if ((pick === round[1])) {
self.wrong = null;
self.done = next;
} else {
self.wrong = pick;
}
}) }));
let $__builder8;
{ let $c3, wrong; if (($c3 = self.wrong, true) && $c3 != null && (wrong = $c3, true)) {
let after = polyReduce(rest, rt.seq.at(round[0], wrong), exercise.divisor);
let $__builder9 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Dann bliebe ") + polyString(after) + (". Der Grad ist nicht kleiner geworden, denn der höchste Term ist nicht verschwunden.")), ("" + ("That would leave ") + polyString(after) + (". The degree has not dropped, because the highest term did not vanish."))));
let $__builder10 = $__builder9;
$__builder8 = rt.v.either(0, $__builder10);
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Der höchste Term ist ") + PolyDivisionVisual_leading(self, rest) + (", der Teiler beginnt mit ") + PolyDivisionVisual_leading(self, exercise.divisor) + (". Welcher Faktor macht aus dem einen den anderen?")), ("" + ("The highest term is ") + PolyDivisionVisual_leading(self, rest) + (", the divisor starts with ") + PolyDivisionVisual_leading(self, exercise.divisor) + (". Which factor turns one into the other?"))));
let $__builder12 = $__builder11;
$__builder8 = rt.v.either(1, $__builder12);
} }
let $__builder13 = rt.v.block($__builder6, $__builder7, $__builder8);
$__builder2$2 = rt.v.either(1, $__builder13);
}
return rt.v.block($__builder0, $__builder1$3, $__builder2$2);
})), "success", finished, ((_u, now) => now)), "light", self.done);
return $__builder0$5;
}
export function PolyDivisionVisual_leading(self, f) {
let only = rt.seq.repeat(0, rt.seq.count(f));
{ let $c1, last; if (($c1 = rt.seq.last(f), true) && $c1 != null && (last = $c1, true)) {
only = rt.setAt(only, (rt.seq.count(f) - 1), last);
} }
return polyString(only);
}
export function PolyDivisionVisual_row(self, title, text, color) {
return rt.v.a11yChildren(rt.v.hstack("first", 10, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary), 44, undefined, rt.al.leading);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(18, "bold")), color), 1), 0.7);
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
export const PolyRootsVisual = rt.struct("PolyRootsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "n", w: 'State', d: () => 5.0 }], { body: (self) => PolyRootsVisual_body(self) });
export function PolyRootsVisual_value(self, x) {
return polyMod(((x * x) - ((self.choice === 0) ? x : 1)), Math.trunc(self.n));
}
export function PolyRootsVisual_body(self) {
let m = Math.trunc(self.n);
let roots = rt.seq.filter(new rt.Range(0, m, false), (($0) => (PolyRootsVisual_value(self, $0) === 0)));
let prime = rt.seq.every(new rt.Range(2, m, false), (($0$2) => ((m % $0$2) !== 0)));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(x^2 - x\\)", "\\(x^2 - 1\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(236, (rt.text(("" + ("Uhr mit ") + rt.int(m) + (" Zahlen, Nullstellen: ")), ("" + ("Clock with ") + rt.int(m) + (" numbers, roots: "))) + rt.seq.joined(rt.seq.map(roots, ((value) => rt.int(value))), ", ")), ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2));
let radius = 88;
let circle = rt.rect((center.x - radius), (center.y - radius), (2 * radius), (2 * radius));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), circle), rt.alpha(rt.color.tertiary, 0.5), 2);
$L1: for (const x of rt.iter(new rt.Range(0, m, false))) {

let angle = (((2 * Math.PI) * x) / m);
let point = rt.point((center.x + (radius * Math.sin(angle))), (center.y - (radius * Math.cos(angle))));
let isRoot = (PolyRootsVisual_value(self, x) === 0);
let r = (isRoot ? 16 : 13);
let dot = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - r), (point.y - r), (2 * r), (2 * r)));
rt.ctx.fill(context, dot, (isRoot ? SeqColor_good() : rt.color.card));
rt.ctx.stroke(context, dot, (isRoot ? SeqColor_good() : rt.alpha(rt.color.tertiary, 0.6)), 1.5);
Ctx_seqLabel(context, ("" + rt.int(x)), point, undefined, (isRoot ? rt.color.white : rt.color.secondary), 14, true);
}
Ctx_seqLabel(context, ("" + rt.int(rt.seq.count(roots))), rt.point(center.x, (center.y - 8)), undefined, ((rt.seq.count(roots) > 2) ? SeqColor_bad() : rt.color.ink), 36, true);
Ctx_seqLabel(context, ((rt.seq.count(roots) === 1) ? rt.text("Nullstelle", "root") : rt.text("Nullstellen", "roots")), rt.point(center.x, (center.y + 20)), undefined, undefined, 13, true);
}));
let $__builder2 = SeqSlider(rt.text("Rechnen modulo n", "Compute modulo n"), ("" + ("n = ") + rt.int(m)), rt.binding(self, "n"), new rt.Range(2, 15, true));
let $__builder3;
if ((rt.seq.count(roots) > 2)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.bad, (rt.text("Mehr Nullstellen als der Grad erlaubt. ", "More roots than the degree allows. ") + PolyRootsVisual_example(self, roots, m)));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if (prime) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + rt.int(m) + (" ist eine Primzahl. Ohne Nullteiler gibt es höchstens zwei Nullstellen.")), ("" + rt.int(m) + (" is a prime. Without zero divisors there are at most two roots."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + rt.int(m) + (" ist keine Primzahl, es gibt Nullteiler. Bei diesem Polynom entsteht daraus aber keine weitere Nullstelle.")), ("" + rt.int(m) + (" is not a prime, so there are zero divisors. For this polynomial they create no further root, though."))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.n);
return $__builder0$2;
}
export function PolyRootsVisual_example(self, roots, m) {
let $c1, x; if (!(($c1 = rt.seq.firstWhere(roots, (($0) => ((self.choice === 0) ? ($0 > 1) : (($0 > 1) && ($0 < (m - 1)))))), true) && $c1 != null && (x = $c1, true))) {
return "";
}
const $t2 = ((self.choice === 0) ? [x, (x - 1)] : [(x - 1), (x + 1)]); let a = $t2[0]; let b = $t2[1];
let factors = ((self.choice === 0) ? "x(x − 1)" : "(x − 1)(x + 1)");
return rt.text(("" + ("Bei x = ") + rt.int(x) + (" ist ") + factors + (" = ") + rt.int(a) + (" · ") + rt.int(b) + (" = ") + rt.int((a * b)) + (", und das ist 0 modulo ") + rt.int(m) + "."), ("" + ("For x = ") + rt.int(x) + (" we get ") + factors + (" = ") + rt.int(a) + (" · ") + rt.int(b) + (" = ") + rt.int((a * b)) + (", which is 0 modulo ") + rt.int(m) + "."));
}
export const PolyVaultVisual = rt.struct("PolyVaultVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "code", w: 'State', d: () => 0.0 }, { n: "tested", w: 'State', d: () => rt.set([0]) }], { body: (self) => PolyVaultVisual_body(self) });
export function PolyVaultVisual_possible(self, s) {
return ((self.mode === 1) || (((s - 4) % 4) === 0));
}
export function PolyVaultVisual_body(self) {
let s = Math.trunc(self.code);
let b11 = polyMod((3 * (s - 4)), 11);
let a11 = polyMod(((5 - s) - b11), 11);
let all = (rt.seq.count(self.tested) === 11);
let $__builder0$4 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("ganze Zahlen", "integers"), rt.text("modulo 11", "modulo 11")], ({ get: (() => self.mode), set: (($0) => {
self.mode = $0;
self.code = 0;
self.tested = rt.set([0]);
}) }));
let $__builder1 = SeqPlot(220, ((self.mode === 0) ? rt.text(("" + ("Kurve zum Code ") + rt.int(s) + (" durch die Punkte der Personen 1 und 4")), ("" + ("Curve for code ") + rt.int(s) + (" through the points of persons 1 and 4"))) : rt.text(("" + ("Punkte des Polynoms modulo 11 zum Code ") + rt.int(s)), ("" + ("Points of the polynomial modulo 11 for code ") + rt.int(s)))), ((context, size) => (() => { if ((self.mode === 0)) {
return PolyVaultVisual_drawCurve(self, context, size, s);
} else {
return PolyVaultVisual_drawPoints(self, context, size, s, a11, b11);
} })()));
let $__builder2 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 3, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 10, true), (($k1) => $k1), ((value) => {
let known = rt.seq.contains(self.tested, value);
let $__builder0$2 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label(("" + rt.int(value))), rt.appFont(14, "bold"))), (known ? rt.color.white : rt.color.secondary)), undefined, undefined, Infinity, 30), rt.v.fill(rt.v.rounded(7), ((!known) ? rt.color.background : (PolyVaultVisual_possible(self, value) ? SeqColor_good() : SeqColor_bad())))), rt.v.stroke(rt.v.rounded(7), ((value === s) ? rt.color.ink : rt.color.clear), 2));
return $__builder0$2;
}));
return $__builder0$3;
})), "ignore"), (rt.text("Geprüfte Codes, möglich: ", "Tested codes, possible: ") + rt.seq.joined(rt.seq.map(rt.seq.sorted(rt.seq.filterSet(self.tested, ((self$) => ((s$2) => PolyVaultVisual_possible(self$, s$2)))(self))), ((value$2) => rt.int(value$2))), ", ")));
let $__builder3 = SeqSlider(rt.text("Code testen", "Test a code"), ("" + ("s = ") + rt.int(s)), ({ get: (() => self.code), set: ((new$) => {
let from = Math.trunc(self.code); let to = Math.trunc(new$);
self.code = new$;
(self.tested = rt.sets.union(self.tested, new rt.Range(Math.min(from, to), Math.max(from, to), true)));
}) }), new rt.Range(0, 10, true));
let $__builder4;
if (all) {
let $__builder5 = SeqStatus(((self.mode === 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.good), ((self.mode === 0) ? rt.text("Von elf Codes bleiben nur 0, 4 und 8. Die zwei Personen haben viel erfahren. Wechsle zu modulo 11.", "Of eleven codes only 0, 4 and 8 remain. The two persons have learned a lot. Switch to modulo 11.") : rt.text("Zu jedem Code gibt es genau ein Polynom. Die zwei Personen haben nichts erfahren.", "For every code there is exactly one polynomial. The two persons have learned nothing.")));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if (PolyVaultVisual_possible(self, s)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, ((self.mode === 0) ? rt.text(("" + ("Code ") + rt.int(s) + (" ist möglich: a = ") + rt.seqNumber(((6 - s) - Math.trunc(s / 4)), 0) + (" und b = ") + rt.seqNumber((Math.trunc(s / 4) - 1), 0) + (" sind ganze Zahlen. Teste alle Codes.")), ("" + ("Code ") + rt.int(s) + (" is possible: a = ") + rt.seqNumber(((6 - s) - Math.trunc(s / 4)), 0) + (" and b = ") + rt.seqNumber((Math.trunc(s / 4) - 1), 0) + (" are integers. Test all codes."))) : rt.text(("" + ("Code ") + rt.int(s) + (" ist möglich: a = ") + rt.int(a11) + (" und b = ") + rt.int(b11) + (". Prüfe: bei 1 ist ") + rt.int(s) + (" + ") + rt.int(a11) + (" + ") + rt.int(b11) + (" = ") + rt.int(((s + a11) + b11)) + (", also 5. Teste alle Codes.")), ("" + ("Code ") + rt.int(s) + (" is possible: a = ") + rt.int(a11) + (" and b = ") + rt.int(b11) + (". Check: at 1 we get ") + rt.int(s) + (" + ") + rt.int(a11) + (" + ") + rt.int(b11) + (" = ") + rt.int(((s + a11) + b11)) + (", which is 5. Test all codes.")))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Code ") + rt.int(s) + (" scheidet aus: Es müsste b = ") + rt.seqNumber(((s - 4) / 4), 2) + (" sein, und das ist keine ganze Zahl.")), ("" + ("Code ") + rt.int(s) + (" is ruled out: b would have to be ") + rt.seqNumber(((s - 4) / 4), 2) + (", which is not an integer."))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.code), "success", all, ((_u, now) => now));
return $__builder0$4;
}
export function PolyVaultVisual_drawCurve(self, context, size, s) {
let scale = SeqScale(new rt.Range((-0.3), 5.2, true), new rt.Range((-1), 14.5, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4, 5], [0, 4, 8, 12], 0);
let start = s;
let b = ((start - 4) / 4);
let a = ((5 - start) - b);
let points = [];
$L1: for (const k of rt.iter(new rt.Range(0, 100, true))) {

let x = (k * 0.052);
let y = ((start + (a * x)) + ((b * x) * x));
if ((y <= 14.4)) {
(points = rt.seq.append(points, SeqScale_point(scale, x, y)));
}
}
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, points));
let fits = PolyVaultVisual_possible(self, s);
rt.ctx.stroke(context, curve, (fits ? SeqColor_point() : SeqColor_bad()), rt.strokeStyle(3, "round", undefined, undefined, (fits ? [] : [6, 6])));
Ctx_polyPerson(context, 1, SeqScale_point(scale, 1, 5));
Ctx_polyPerson(context, 4, SeqScale_point(scale, 4, 8));
Ctx_seqDot(context, SeqScale_point(scale, 0, start), (fits ? SeqColor_point() : SeqColor_bad()), 6, true);
}
export function PolyVaultVisual_drawPoints(self, context, size, s, a, b) {
let scale = SeqScale(new rt.Range((-0.4), 10.4, true), new rt.Range((-0.6), 10.6, true), size);
Ctx_seqAxes(context, scale, [0, 2, 4, 6, 8, 10], [0, 2, 4, 6, 8, 10], 0);
$L1: for (const x of rt.iter(new rt.Range(0, 10, true))) {

let y = polyMod(((s + (a * x)) + ((b * x) * x)), 11);
let point = SeqScale_point(scale, x, y);
if (((x === 1) || (x === 4))) {
Ctx_polyPerson(context, x, point);
} else {
Ctx_seqDot(context, point, SeqColor_point(), undefined, (x === 0));
}
}
}
export const PolyFactorVisual = rt.struct("PolyFactorVisual", 'view', [{ n: "polynomial", w: 'State', d: () => 0 }, { n: "field", w: 'State', d: () => 1 }, { n: "guess", w: 'State', d: () => null }], { body: (self) => PolyFactorVisual_body(self) });
export const PolyFactorVisual_polynomials = rt.lazy(() => ["x^2+1", "x^2-2", "x^2+x+1", "x^4+1"]);
export const PolyFactorVisual_fields = rt.lazy(() => ["\\mathbb{Q}", "\\mathbb{R}", "\\mathbb{C}", "\\mathbb{F}_2", "\\mathbb{F}_3", "\\mathbb{F}_5"]);
export function PolyFactorVisual_cell(self) {
$W2: { const $s1 = [self.polynomial, self.field];
if (rt.eq(0, $s1[0]) && rt.eq(0, $s1[1]) || rt.eq(0, $s1[0]) && rt.eq(1, $s1[1])) {
return [null, "Ein Quadrat plus 1 ist hier nie 0. Ohne Nullstelle gibt es keinen Linearfaktor.", "A square plus 1 is never 0 here. Without a root there is no linear factor."];
break $W2; }
if (rt.eq(0, $s1[0]) && rt.eq(2, $s1[1])) {
return ["(x-i)(x+i)", "Die Nullstellen sind i und −i.", "The roots are i and −i."];
break $W2; }
if (rt.eq(0, $s1[0]) && rt.eq(3, $s1[1])) {
return ["(x+1)^2", "Der mittlere Term 2x fällt weg, denn 2 = 0.", "The middle term 2x vanishes, because 2 = 0."];
break $W2; }
if (rt.eq(0, $s1[0]) && rt.eq(4, $s1[1])) {
return [null, "Die Werte bei 0, 1, 2 sind 1, 2, 2. Keine Nullstelle.", "The values at 0, 1, 2 are 1, 2, 2. No root."];
break $W2; }
if (rt.eq(0, $s1[0]) && rt.eq(5, $s1[1])) {
return ["(x+2)(x+3)", "Es ist 2 + 3 = 0 und 2 · 3 = 6 = 1.", "We have 2 + 3 = 0 and 2 · 3 = 6 = 1."];
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(0, $s1[1])) {
return [null, "Die Nullstellen wären ±√2, und die sind keine Brüche.", "The roots would be ±√2, and these are not fractions."];
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(1, $s1[1]) || rt.eq(1, $s1[0]) && rt.eq(2, $s1[1])) {
return ["(x-\\sqrt{2})(x+\\sqrt{2})", "Hier ist √2 als Koeffizient erlaubt.", "Here √2 is allowed as a coefficient."];
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(3, $s1[1])) {
return ["x \\cdot x", "Wegen 2 = 0 steht da nur x².", "Because 2 = 0, this is just x²."];
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(4, $s1[1])) {
return [null, "Die Quadrate sind 0, 1, 1. Keines davon ist 2.", "The squares are 0, 1, 1. None of them is 2."];
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(5, $s1[1])) {
return [null, "Die Quadrate sind 0, 1, 4, 4, 1. Keines davon ist 2.", "The squares are 0, 1, 4, 4, 1. None of them is 2."];
break $W2; }
if (rt.eq(2, $s1[0]) && rt.eq(0, $s1[1]) || rt.eq(2, $s1[0]) && rt.eq(1, $s1[1])) {
return [null, "Unter der Wurzel der Lösungsformel steht 1 − 4 = −3. Keine reelle Nullstelle.", "Under the root of the quadratic formula stands 1 − 4 = −3. No real root."];
break $W2; }
if (rt.eq(2, $s1[0]) && rt.eq(2, $s1[1])) {
return ["(x-w)(x-\\bar{w})", "Dabei ist w = −½ + ½√3 · i.", "Here w = −½ + ½√3 · i."];
break $W2; }
if (rt.eq(2, $s1[0]) && rt.eq(3, $s1[1])) {
return [null, "Die Werte bei 0 und 1 sind 1 und 3 = 1. Keine Nullstelle.", "The values at 0 and 1 are 1 and 3 = 1. No root."];
break $W2; }
if (rt.eq(2, $s1[0]) && rt.eq(4, $s1[1])) {
return ["(x+2)^2", "Denn (x + 2)² = x² + 4x + 4, und 4 = 1.", "Because (x + 2)² = x² + 4x + 4, and 4 = 1."];
break $W2; }
if (rt.eq(2, $s1[0]) && rt.eq(5, $s1[1])) {
return [null, "Die Werte bei 0 bis 4 sind 1, 3, 2, 3, 1. Keine Nullstelle.", "The values at 0 to 4 are 1, 3, 2, 3, 1. No root."];
break $W2; }
if (rt.eq(3, $s1[0]) && rt.eq(0, $s1[1])) {
return [null, "Die einzige reelle Zerlegung in zwei Faktoren braucht √2. Mit Brüchen geht es nicht.", "The only real factorisation into two factors needs √2. It does not work with fractions."];
break $W2; }
if (rt.eq(3, $s1[0]) && rt.eq(1, $s1[1])) {
return ["(x^2+\\sqrt{2}x+1)(x^2-\\sqrt{2}x+1)", "Keine reelle Nullstelle und trotzdem zerlegbar. Bei Grad 4 ist das möglich.", "No real root and still reducible. In degree 4 this can happen."];
break $W2; }
if (rt.eq(3, $s1[0]) && rt.eq(2, $s1[1])) {
return ["(x-u)(x+u)(x-\\bar{u})(x+\\bar{u})", "Dabei ist u = (1 + i)/√2.", "Here u = (1 + i)/√2."];
break $W2; }
if (rt.eq(3, $s1[0]) && rt.eq(3, $s1[1])) {
return ["(x+1)^4", "Hier ist (x + 1)² = x² + 1, und das Quadrat davon ist x⁴ + 1.", "Here (x + 1)² = x² + 1, and its square is x⁴ + 1."];
break $W2; }
if (rt.eq(3, $s1[0]) && rt.eq(4, $s1[1])) {
return ["(x^2+x+2)(x^2+2x+2)", "Beide Faktoren haben keine Nullstelle, und das Produkt ist x⁴ + 3x³ + 6x² + 6x + 4.", "Neither factor has a root, and the product is x⁴ + 3x³ + 6x² + 6x + 4."];
break $W2; }
{
return ["(x^2+2)(x^2+3)", "Das Produkt ist x⁴ + 5x² + 6, und modulo 5 bleibt x⁴ + 1.", "The product is x⁴ + 5x² + 6, and modulo 5 this is x⁴ + 1."];
break $W2; }
}
}
export function PolyFactorVisual_body(self) {
let result = PolyFactorVisual_cell(self);
let right = rt.opt(self.guess, (($0) => (($0 === 0) === !rt.eq(result[0], null))));
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(PolyFactorVisual_polynomials(), (($0$2) => ("" + ("\\(") + $0$2 + ("\\)")))), ({ get: (() => self.polynomial), set: (($0$3) => {
self.polynomial = $0$3;
self.guess = null;
}) }));
let $__builder1 = rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.color.border), undefined, 1);
let $__builder2 = SeqChips(rt.seq.map(PolyFactorVisual_fields(), (($0$4) => ("" + ("\\(") + $0$4 + ("\\)")))), ({ get: (() => self.field), set: (($0$5) => {
self.field = $0$5;
self.guess = null;
}) }));
let $__builder3$2 = rt.v.background(rt.v.flex(rt.v.pad(rt.v.vstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.hstack(undefined, 7, (() => {
let $__builder0$2 = rt.v.color(rt.v.fixed(rt.v.math(("" + ("\\(") + rt.seq.at(PolyFactorVisual_polynomials(), self.polynomial) + ("\\)")), 21, true)), rt.color.ink);
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("über", "over")), rt.appFont(16, "medium")), rt.color.secondary);
let $__builder2$2 = rt.v.color(rt.v.fixed(rt.v.math(("" + ("\\(") + rt.seq.at(PolyFactorVisual_fields(), self.field) + ("\\)")), 21, true)), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder1$3;
if (!rt.eq(self.guess, null)) {
let $__builder2$3;
{ let $c1, factors; if (($c1 = result[0], true) && $c1 != null && (factors = $c1, true)) {
let $__builder3 = rt.v.color(rt.v.fixed(rt.v.math(("" + ("\\(= ") + factors + ("\\)")), 17, true)), SeqColor_point());
let $__builder4 = $__builder3;
$__builder2$3 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = rt.v.color(rt.v.font(rt.v.text(rt.text("irreduzibel", "irreducible")), rt.appFont(17, "bold")), SeqColor_point());
let $__builder6 = $__builder5;
$__builder2$3 = rt.v.either(1, $__builder6);
} }
let $__builder7 = $__builder2$3;
$__builder1$3 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = rt.v.color(rt.v.font(rt.v.label("?"), rt.appFont(17, "bold")), rt.color.tertiary);
let $__builder9 = $__builder8;
$__builder1$3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0$3, $__builder1$3);
})), "vertical", 14), undefined, undefined, Infinity), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder4$2 = null;
if (rt.eq(self.guess, null)) {
let $__builder5$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = SeqButton(rt.text("zerlegbar", "reducible"), undefined, undefined, (() => self.guess = 0));
let $__builder1$4 = SeqButton(rt.text("irreduzibel", "irreducible"), undefined, undefined, (() => self.guess = 1));
return rt.v.block($__builder0$4, $__builder1$4);
}));
let $__builder6$2 = $__builder5$2;
$__builder4$2 = rt.v.maybe($__builder6$2);
} else {
$__builder4$2 = rt.v.maybe(null);
}
let $__builder7$2;
{ let $c2, right$2; if (($c2 = right, true) && $c2 != null && (right$2 = $c2, true)) {
let $__builder8$2 = SeqStatus((right$2 ? SeqStatus_Mood.good : SeqStatus_Mood.bad), ((right$2 ? rt.text("Richtig. ", "Correct. ") : rt.text("Leider nein. ", "Not quite. ")) + rt.text(result[1], result[2])));
let $__builder9$2 = $__builder8$2;
$__builder7$2 = rt.v.either(0, $__builder9$2);
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Rate zuerst. Wechsle danach nur den Körper und sieh, was sich ändert.", "Guess first. Then change only the field and see what happens."));
let $__builder11 = $__builder10;
$__builder7$2 = rt.v.either(1, $__builder11);
} }
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4$2, $__builder7$2);
})), "success", rt.eq(right, true), ((_u, now) => now));
return $__builder0$5;
}
export const PolyPowersVisual = rt.struct("PolyPowersVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "n", w: 'State', d: () => 0.0 }], { body: (self) => PolyPowersVisual_body(self) });
export const PolyPowersVisual_moduli = rt.lazy(() => [["\\(x^2+1\\)", 0, 1], ["\\(x^2-1\\)", 0, (-1)], ["\\(x^2+x+1\\)", 1, 1], ["\\(x^2\\)", 0, 0]]);
export function PolyPowersVisual_powers(self, last) {
let m = rt.seq.at(PolyPowersVisual_moduli(), self.choice);
let list = [[1, 0]];
$L2: for (const $i1 of rt.iter(new rt.Range(0, last, false))) {

let old = rt.seq.at(list, (rt.seq.count(list) - 1));
(list = rt.seq.append(list, [((-old[1]) * m[2]), (old[0] - (old[1] * m[1]))]));
}
return list;
}
export function PolyPowersVisual_body(self) {
let k = Math.trunc(self.n);
let list = PolyPowersVisual_powers(self, k);
let now = rt.seq.at(list, k);
let period = rt.seq.at([4, 2, 3, 0], self.choice);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(PolyPowersVisual_moduli(), (() => { let $kp$ = (($k1) => $k1[0]); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.n = 0;
}) }));
let $__builder1 = SeqPlot(236, rt.text(("" + ("x hoch ") + rt.int(k) + (" ist ") + polyString([now[0], now[1]])), ("" + ("x to the ") + rt.int(k) + (" is ") + polyString([now[0], now[1]]))), ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2));
let unit = 78;
function place(a, b) {
return rt.point((center.x + (a * unit)), (center.y - (b * unit)));
}
Ctx_seqLine(context, rt.point(14, center.y), rt.point((size.width - 14), center.y), rt.alpha(rt.color.tertiary, 0.5), 1.5);
Ctx_seqLine(context, rt.point(center.x, 10), rt.point(center.x, (size.height - 10)), rt.alpha(rt.color.tertiary, 0.5), 1.5);
Ctx_seqLabel(context, rt.text("a nach rechts", "a to the right"), rt.point((size.width - 14), (center.y + 22)), rt.unit.trailing);
Ctx_seqLabel(context, rt.text("b nach oben", "b upwards"), rt.point((center.x + 8), 14), rt.unit.leading);
$L3: for (const $i2 of rt.iter(rt.seq.zip(list, rt.seq.dropFirst(list)))) {
if (!(true)) continue; let old = $i2[0]; let new$ = $i2[1];
Ctx_seqLine(context, place(old[0], old[1]), place(new$[0], new$[1]), rt.alpha(SeqColor_point(), 0.45), 2.5);
}
$L4: for (const item of rt.iter(list)) {

Ctx_seqDot(context, place(item[0], item[1]), SeqColor_point(), 6);
}
Ctx_seqDot(context, place(now[0], now[1]), SeqColor_marker(), 7);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((place(now[0], now[1]).x - 10), (place(now[0], now[1]).y - 10), 20, 20)), rt.color.ink, 2);
let named = rt.set([]);
$L5: for (const item$2 of rt.iter(list)) {

let name = polyString([item$2[0], item$2[1]]);
if (!((($t6) => (named = $t6[0], $t6[1]))(rt.sets.insert(named, name))[0])) {
continue $L5;
}
let point = place(item$2[0], item$2[1]);
let right = ((item$2[0] > 0) || ((item$2[0] === 0) && (item$2[1] < 0)));
Ctx_seqLabel(context, name, rt.point((point.x + (right ? 15 : (-15))), (point.y - ((item$2[1] < 0) ? (-8) : 16))), (right ? rt.unit.leading : rt.unit.trailing), rt.color.ink, 15, true);
}
}));
let $__builder2$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(("x" + polySuperscript(k))), rt.appFont(17, "bold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(polyString([now[0], now[1]])), rt.appFont(24, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Exponent n", "Exponent n"), ("" + ("n = ") + rt.int(k)), rt.binding(self, "n"), new rt.Range(0, 12, true));
let $__builder4;
if ((self.choice === 3)) {
let $__builder5 = SeqStatus(((k >= 2) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((k >= 2) ? rt.text("x² = 0, und dabei bleibt es. x ist nicht 0, aber x · x ist 0: ein Nullteiler.", "x² = 0, and it stays that way. x is not 0, but x · x is 0: a zero divisor.") : rt.text("Schiebe n nach rechts. Kommt die 1 zurück?", "Move n to the right. Does the 1 come back?")));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((k >= period)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Es ist x") + polySuperscript(period) + (" = 1. Ab da wiederholt sich alles, und es zählt nur der Rest von n modulo ") + rt.int(period) + "."), ("" + ("We have x") + polySuperscript(period) + (" = 1. From there everything repeats, and only the remainder of n modulo ") + rt.int(period) + (" matters."))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, ((k === 0) ? rt.text("Wir starten bei x⁰ = 1. Schiebe n nach rechts. Kommt die 1 zurück?", "We start at x⁰ = 1. Move n to the right. Does the 1 come back?") : rt.text(("" + ("Jeder Schritt nimmt mit x mal und ersetzt x² durch ") + polyString([(-rt.seq.at(PolyPowersVisual_moduli(), self.choice)[2]), (-rt.seq.at(PolyPowersVisual_moduli(), self.choice)[1])]) + "."), ("" + ("Every step multiplies by x and replaces x² by ") + polyString([(-rt.seq.at(PolyPowersVisual_moduli(), self.choice)[2]), (-rt.seq.at(PolyPowersVisual_moduli(), self.choice)[1])]) + "."))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "selection", self.n);
return $__builder0$3;
}
