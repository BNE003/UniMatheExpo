// Erzeugt mit `npm run port-visuals` aus LessonDeterminantComputeVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function detcInt(value) {
return rt.seqNumber(value, 0);
}
export function detcFactor(value) {
return ((value < 0) ? ("" + "(" + detcInt(value) + (")")) : detcInt(value));
}
export function detcEntry(row, column) {
let digits = ["₀", "₁", "₂", "₃", "₄", "₅"];
if (!(rt.seq.contains(rt.seq.indices(digits), row) && rt.seq.contains(rt.seq.indices(digits), column))) {
return "a";
}
return (("a" + rt.seq.at(digits, row)) + rt.seq.at(digits, column));
}
export const DetcMatrix = rt.struct("DetcMatrix", 'view', [{ n: "rows" }, { n: "cell", d: () => 46 }, { n: "tint", d: () => ((_u, _u$2) => null) }, { n: "faded", d: () => ((_u$3, _u$4) => false) }, { n: "badge", d: () => ((_u$5, _u$6) => null) }], { body: (self) => DetcMatrix_body(self) });
export function DetcMatrix_body(self) {
let $__builder0$6 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.fixed(rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.color.ink), 2);
let $__builder1 = rt.v.vstack(undefined, 3, (() => {
let $__builder0$5 = rt.v.each(rt.seq.indices(self.rows), (($k1) => $k1), ((r) => {
let $__builder0$4 = rt.v.hstack(undefined, 3, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(rt.seq.at(self.rows, r)), (($k2) => $k2), ((c) => {
let $__builder0$2 = DetcMatrix_field(self, r, c);
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
}));
return $__builder0$5;
}));
let $__builder2 = rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.color.ink), 2);
return rt.v.block($__builder0, $__builder1, $__builder2);
}))), "ignore"), rt.seq.joined(rt.seq.map(rt.seq.enumerated(self.rows), (($0) => ((rt.text("Zeile ", "Row ") + ("" + rt.int(($0[0] + 1)) + (": "))) + rt.seq.joined(rt.seq.map($0[1], detcInt), ", ")))), "; "));
return $__builder0$6;
}
export function DetcMatrix_field(self, r, c) {
let color = self.tint(r, c);
return rt.v.overlayOf(rt.v.background(rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(detcInt(rt.seq.at(rt.seq.at(self.rows, r), c))), rt.appFont(19, "bold"))), (self.faded(r, c) ? rt.color.tertiary : rt.color.ink)), self.cell, (self.cell * 0.82)), rt.v.fill(rt.v.rounded(9), (rt.opt(color, ($o1) => rt.alpha($o1, 0.3)) ?? rt.color.clear))), rt.al.topLeading, (() => {
let $__builder0 = null;
{ let $c2, sign; if (($c2 = self.badge(r, c), true) && $c2 != null && (sign = $c2, true)) {
let $__builder1 = rt.v.pad(rt.v.color(rt.v.font(rt.v.text(sign), rt.appFont(13, "bold")), rt.color.accentText), "leading", 4);
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
} }
return $__builder0;
}));
}
export const DetcClockVisual = rt.struct("DetcClockVisual", 'view', [{ n: "rooms", w: 'State', d: () => 3.0 }], { body: (self) => DetcClockVisual_body(self) });
export function DetcClockVisual_products(n) {
return rt.seq.reduce(new rt.Range(1, Math.max(1, n), true), 1.0, (($0, $1) => ($0 * $1)));
}
export function DetcClockVisual_elimination(n) {
return ((Math.trunc((((n * n) * n) - n) / 3) + n) - 1);
}
export function DetcClockVisual_time(seconds) {
let year = 31557600.0;
$W2: { const $s1 = seconds;
if (rt.seq.contains(new rt.Range(-Infinity, 1e-6, false), $s1)) {
return (rt.seqNumber((seconds * 1e9), 0) + rt.text(" Milliardstel s", " billionths of a s"));
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 1e-3, false), $s1)) {
return (rt.seqNumber((seconds * 1e6), 1) + rt.text(" Millionstel s", " millionths of a s"));
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 1, false), $s1)) {
return (rt.seqNumber((seconds * 1e3), 1) + rt.text(" Tausendstel s", " thousandths of a s"));
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 120, false), $s1)) {
return (rt.seqNumber(seconds, 1) + rt.text(" Sekunden", " seconds"));
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 3600, false), $s1)) {
return (rt.seqNumber((seconds / 60), 0) + rt.text(" Minuten", " minutes"));
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 172800, false), $s1)) {
return (rt.seqNumber((seconds / 3600), 0) + rt.text(" Stunden", " hours"));
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, (2 * year), false), $s1)) {
return (rt.seqNumber((seconds / 86400), 0) + rt.text(" Tage", " days"));
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, (1e6 * year), false), $s1)) {
return (rt.seqNumber((seconds / year), 0) + rt.text(" Jahre", " years"));
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, (1e9 * year), false), $s1)) {
return (rt.seqNumber(((seconds / year) / 1e6), 0) + rt.text(" Millionen Jahre", " million years"));
break $W2; }
{
return (rt.seqNumber(((seconds / year) / 1e9), 0) + rt.text(" Milliarden Jahre", " billion years"));
break $W2; }
}
}
export function DetcClockVisual_body(self) {
let n = Math.trunc(self.rooms);
let slow = (DetcClockVisual_products(n) / 1e9);
let fast = (DetcClockVisual_elimination(n) / 1e9);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(224, rt.text(("" + ("Rechenzeit für ") + rt.int(n) + (" Zimmer. Weg A: ") + DetcClockVisual_time(slow) + (". Weg B: ") + DetcClockVisual_time(fast) + "."), ("" + ("Computing time for ") + rt.int(n) + (" rooms. Method A: ") + DetcClockVisual_time(slow) + (". Method B: ") + DetcClockVisual_time(fast) + ".")), ((context, size) => {
DetcClockVisual_drawRooms(self, context, size, n);
DetcClockVisual_drawTimes(self, context, size, slow, fast);
}));
let $__builder1 = SeqSlider(rt.text("Anzahl der Zimmer", "Number of rooms"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "rooms"), new rt.Range(2, 26, true));
let $__builder2 = SeqStatus(((n >= 20) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), DetcClockVisual_status(self, n));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", n);
return $__builder0$2;
}
export function DetcClockVisual_drawRooms(self, context, size, n) {
let left = 58; let right = (size.width - 58);
let step = ((right - left) / Math.max(1, n)); let side = Math.min(24, (step - 2));
Ctx_seqLabel(context, "24°", rt.point(32, 30), undefined, rt.color.ink, 15, true);
Ctx_seqLabel(context, "3°", rt.point((size.width - 32), 30), undefined, rt.color.ink, 15, true);
Ctx_seqLabel(context, rt.text("Heizraum", "Boiler"), rt.point(32, 48), undefined, undefined, 10);
Ctx_seqLabel(context, rt.text("Treppe", "Stairs"), rt.point((size.width - 32), 48), undefined, undefined, 10);
$L1: for (const k of rt.iter(new rt.Range(0, Math.max(1, n), false))) {

let x = ((left + (step * (k + 0.5))) - (side / 2));
let room = rt.paths.rounded(rt.paths.empty(), rt.rect(x, (30 - (side / 2)), side, side), Math.min(5, (side / 3)));
rt.ctx.fill(context, room, rt.alpha(SeqColor_point(), 0.18));
rt.ctx.stroke(context, room, SeqColor_point(), 1.5);
}
}
export function DetcClockVisual_drawTimes(self, context, size, slow, fast) {
let left = 14; let right = (size.width - 14);
function x(seconds) {
let share = ((Math.log10(Math.max(1e-9, seconds)) + 9.3) / 27.3);
return (left + ((right - left) * Math.min(1, Math.max(0, share))));
}
let marks = [[1e-6, rt.text("1 Millionstel s", "1 millionth s"), rt.unit.center], [1, "1 s", rt.unit.center], [31557600, rt.text("1 Jahr", "1 year"), rt.unit.center], [4.35e17, rt.text("Alter des Alls", "Age of universe"), rt.unit.trailing]];
$L2: for (const $i1 of rt.iter(marks)) {
if (!(true)) continue; let seconds$2 = $i1[0]; let title = $i1[1]; let anchor = $i1[2];
Ctx_seqLine(context, rt.point(x(seconds$2), 72), rt.point(x(seconds$2), (size.height - 24)), rt.alpha(rt.color.tertiary, 0.45), 1);
let place = (rt.eq(anchor, rt.unit.trailing) ? (right + 4) : x(seconds$2));
Ctx_seqLabel(context, title, rt.point(place, (size.height - 12)), anchor, undefined, 10);
}
let bars = [[rt.text("Weg A", "Method A"), slow, ((slow > (fast * 2)) ? SeqColor_bad() : SeqColor_point()), 78], [rt.text("Weg B", "Method B"), fast, SeqColor_good(), 138]];
$L4: for (const $i3 of rt.iter(bars)) {
if (!(true)) continue; let title$2 = $i3[0]; let seconds$3 = $i3[1]; let color = $i3[2]; let y = $i3[3];
Ctx_seqLabel(context, ((title$2 + ":  ") + DetcClockVisual_time(seconds$3)), rt.point((left + 2), (y + 8)), rt.unit.leading, rt.color.ink, 14, true);
let bar = rt.rect(left, (y + 20), Math.max(5, (x(seconds$3) - left)), 18);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), bar, 5), color);
}
}
export function DetcClockVisual_status(self, n) {
$W2: { const $s1 = n;
if (rt.seq.contains(new rt.Range(-Infinity, 4, false), $s1)) {
return rt.text("Bei so wenigen Zimmern sind beide Wege sofort fertig. Schiebe weiter.", "With so few rooms, both methods finish instantly. Keep going.");
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 13, false), $s1)) {
return rt.text("Man merkt noch nichts davon, aber Weg A wächst viel schneller. Jeder Strich auf der Zeitachse ist ein riesiger Sprung.", "You cannot feel it yet, but method A grows much faster. Each mark on the time axis is a huge jump.");
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 20, false), $s1)) {
return rt.text("Jetzt musst du auf Weg A warten. Jedes weitere Zimmer vervielfacht die Zeit.", "Now you have to wait for method A. Every further room multiplies the time.");
break $W2; }
if (rt.eq(20, $s1)) {
return rt.text("Hier sind wir: 77 Jahre gegen einen Augenblick. Beide Wege liefern dieselbe Zahl.", "Here we are: 77 years against an instant. Both methods give the same number.");
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 26, false), $s1)) {
return rt.text("Weg A ist hoffnungslos. Weg B merkt den Unterschied kaum.", "Method A is hopeless. Method B hardly notices the difference.");
break $W2; }
{
return rt.text("Mit 26 Zimmern bräuchte Weg A fast so lange, wie das Weltall alt ist.", "With 26 rooms, method A would take almost as long as the universe has existed.");
break $W2; }
}
}
export const DetcSarrusVisual = rt.struct("DetcSarrusVisual", 'view', [{ n: "step", w: 'State', d: () => 0 }, { n: "wrong", w: 'State', d: () => false }], { body: (self) => DetcSarrusVisual_body(self) });
export const DetcSarrusVisual_values = rt.lazy(() => [[1, 2, 3], [2, 1, 1], [4, 3, 2]]);
export const DetcSarrusVisual_diagonals = rt.lazy(() => [[0, true], [0, false], [1, false], [1, true], [2, false], [2, true]]);
export function DetcSarrusVisual_cells(k) {
let item = rt.seq.at(DetcSarrusVisual_diagonals(), Math.min(Math.max(0, k), (rt.seq.count(DetcSarrusVisual_diagonals()) - 1)));
return rt.seq.map(new rt.Range(0, 3, false), (($0) => [$0, (item[1] ? (item[0] + $0) : ((item[0] + 2) - $0))]));
}
export function DetcSarrusVisual_factors(k) {
return rt.seq.map(DetcSarrusVisual_cells(k), (($0) => rt.seq.at(rt.seq.at(DetcSarrusVisual_values(), $0[0]), ($0[1] % 3))));
}
export function DetcSarrusVisual_product(k) {
return rt.seq.reduce(DetcSarrusVisual_factors(k), 1, ((lhs, rhs) => (lhs * rhs)));
}
export function DetcSarrusVisual_body(self) {
let current = Math.min(self.step, 6); let done = (current === 6);
let $__builder0$3 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text("Matrix mit den Zeilen 1 2 3, 2 1 1, 4 3 2 und den ersten beiden Spalten noch einmal daneben", "Matrix with rows 1 2 3, 2 1 1, 4 3 2 and its first two columns repeated"), ((context, size) => DetcSarrusVisual_draw(self, context, size, current)));
let $__builder1 = DetcSarrusVisual_total(self, rt.text("Fallend, plus", "Falling, plus"), true, current, SeqColor_good());
let $__builder2 = DetcSarrusVisual_total(self, rt.text("Steigend, minus", "Rising, minus"), false, current, SeqColor_bad());
let $__builder3;
if (done) {
let $__builder4 = SeqButton(rt.text("Noch einmal", "Start over"), "arrow.counterclockwise", undefined, (() => {
self.step = 0;
self.wrong = false;
}));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("zählt plus", "counts plus"), "plus", undefined, (() => DetcSarrusVisual_answer(self, true)));
let $__builder1$2 = SeqButton(rt.text("zählt minus", "counts minus"), "minus", undefined, (() => DetcSarrusVisual_answer(self, false)));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
let $__builder8 = SeqStatus((done ? SeqStatus_Mood.good : (self.wrong ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), DetcSarrusVisual_status(self, current, done));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder8);
})), "light", self.step), "error", self.wrong, ((_u, now) => now));
return $__builder0$3;
}
export function DetcSarrusVisual_answer(self, plus) {
if (!((self.step < 6))) {
return;
}
if ((rt.seq.at(DetcSarrusVisual_diagonals(), self.step)[1] === plus)) {
(self.step = (self.step + 1));
self.wrong = false;
} else {
self.wrong = true;
}
}
export function DetcSarrusVisual_total(self, title, falling, current, color) {
let products = rt.seq.map(rt.seq.filter(new rt.Range(0, 6, false), (($0) => (($0 < current) && (rt.seq.at(DetcSarrusVisual_diagonals(), $0)[1] === falling)))), ((k) => DetcSarrusVisual_product(k)));
let text = (rt.seq.isEmpty(products) ? "–" : (rt.seq.joined(rt.seq.map(products, detcInt), " + ") + ((rt.seq.count(products) === 3) ? (" = " + detcInt(rt.seq.reduce(products, 0, ((lhs, rhs) => (lhs + rhs))))) : "")));
return rt.v.a11yChildren(rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(text), rt.appFont(16, "bold"))), ((rt.seq.count(products) === 3) ? color : rt.color.ink));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
}
export function DetcSarrusVisual_draw(self, context, size, current) {
let stepX = Math.min(54, ((size.width - 40) / 5));
function point(r, c) {
return rt.point(((size.width / 2) + ((c - 2) * stepX)), ((size.height / 2) + ((r - 1) * 56)));
}
let edge = ((point(0, 2).x + point(0, 3).x) / 2);
Ctx_seqLine(context, rt.point(edge, 14), rt.point(edge, (size.height - 14)), rt.color.tertiary, 1.5, true);
$L1: for (const k of rt.iter(new rt.Range(0, Math.min((current + 1), 6), false))) {

let cells = DetcSarrusVisual_cells(k); let active = (k === current);
let $c2, a; let $c3, b; if (!(($c2 = rt.seq.first(cells), true) && $c2 != null && (a = $c2, true) && ($c3 = rt.seq.last(cells), true) && $c3 != null && (b = $c3, true))) {
continue $L1;
}
let color = (active ? SeqColor_marker() : rt.alpha((rt.seq.at(DetcSarrusVisual_diagonals(), k)[1] ? SeqColor_good() : SeqColor_bad()), 0.45));
Ctx_seqLine(context, point(a[0], a[1]), point(b[0], b[1]), color, (active ? 26 : 3));
}
$L4: for (const r$2 of rt.iter(new rt.Range(0, 3, false))) {

$L5: for (const c$2 of rt.iter(new rt.Range(0, 5, false))) {

let active$2 = ((current < 6) && rt.seq.some(DetcSarrusVisual_cells(current), (($0) => (($0[0] === r$2) && ($0[1] === c$2)))));
if ((!active$2)) {
Ctx_seqDot(context, point(r$2, c$2), rt.color.headerTint, 13);
}
Ctx_seqLabel(context, detcInt(rt.seq.at(rt.seq.at(DetcSarrusVisual_values(), r$2), (c$2 % 3))), point(r$2, c$2), undefined, (active$2 ? rt.color.navy : ((c$2 > 2) ? rt.color.secondary : rt.color.ink)), 21, true);
}
}
}
export function DetcSarrusVisual_status(self, current, done) {
if (done) {
return rt.text("Alle sechs gebucht: 28 − 23 = 5. Das ist die Determinante.", "All six recorded: 28 − 23 = 5. That is the determinant.");
}
let text = ((rt.seq.joined(rt.seq.map(DetcSarrusVisual_factors(current), detcInt), " · ") + " = ") + detcInt(DetcSarrusVisual_product(current)));
if (self.wrong) {
return rt.text("Schau auf die Richtung von links nach rechts. Fällt die gelbe Schräge, oder steigt sie?", "Look at the direction from left to right. Does the yellow diagonal fall or rise?");
}
return rt.text(("" + ("Schräge ") + rt.int((current + 1)) + (" von 6: ") + text + (". Zählt sie plus oder minus?")), ("" + ("Diagonal ") + rt.int((current + 1)) + (" of 6: ") + text + (". Does it count plus or minus?")));
}
export const DetcRooksVisual = rt.struct("DetcRooksVisual", 'view', [{ n: "columns", w: 'State', d: () => [0, (-1), (-1), (-1)] }, { n: "size", w: 'State', d: () => 3 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => DetcRooksVisual_body(self) });
export function DetcRooksVisual_body(self) {
let n = ((self.size === 4) ? 4 : 3);
let placed = [...rt.iter(rt.seq.prefix(self.columns, n))];
let clash = DetcRooksVisual_clash(placed);
let complete = ((!rt.seq.contains(placed, (-1))) && (!clash));
let total = ((n === 3) ? 6 : 24);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("3 Zeilen", "3 rows"), rt.text("4 Zeilen", "4 rows")], ({ get: (() => (n - 3)), set: (($0) => DetcRooksVisual_change(self, ($0 + 3))) }));
let $__builder1 = rt.v.flex(DetcRooksVisual_board(self, n, placed), undefined, undefined, Infinity);
let $__builder2$2 = rt.v.a11yChildren(rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Gefunden", "Found")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(((("" + rt.int(rt.seq.count(self.found)) + (" ")) + rt.text("von", "of")) + ("" + (" ") + rt.int(total)))), rt.appFont(16, "bold")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
})), "combine");
let $__builder3 = null;
if (rt.seq.some(placed, (($0$2) => ($0$2 >= 0)))) {
let $__builder4 = SeqButton(rt.text("Brett leeren", "Clear board"), "arrow.counterclockwise", undefined, (() => self.columns = [(-1), (-1), (-1), (-1)]));
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
let $__builder6 = SeqStatus((clash ? SeqStatus_Mood.bad : (complete ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), DetcRooksVisual_status(self, n, placed, clash, complete));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder6);
})), "success", rt.seq.count(self.found), ((old, now) => (now > old)));
return $__builder0$3;
}
export function DetcRooksVisual_change(self, value) {
self.size = ((value === 4) ? 4 : 3);
self.columns = [(-1), (-1), (-1), (-1)];
self.found = rt.set([]);
}
export function DetcRooksVisual_tap(self, row, column, n) {
if (!((n === ((self.size === 4) ? 4 : 3)) && (row < n) && (column < n) && rt.seq.contains(rt.seq.indices(self.columns), row))) {
return;
}
self.columns = rt.setAt(self.columns, row, ((rt.seq.at(self.columns, row) === column) ? (-1) : column));
let placed = [...rt.iter(rt.seq.prefix(self.columns, n))];
if ((!rt.seq.contains(placed, (-1))) && (!DetcRooksVisual_clash(placed))) {
(($t1) => (self.found = $t1[0], $t1[1]))(rt.sets.insert(self.found, placed));
}
}
export function DetcRooksVisual_clash(placed) {
let used = rt.seq.filter(placed, (($0) => ($0 >= 0)));
return (rt.seq.count(rt.set(used)) < rt.seq.count(used));
}
export function DetcRooksVisual_inversions(placed) {
let pairs = [];
$L1: for (const i of rt.iter(rt.seq.indices(placed))) {

$L2: for (const j of rt.iter(rt.seq.indices(placed))) {
 if (!(((((j > i) && (rt.seq.at(placed, i) >= 0)) && (rt.seq.at(placed, j) >= 0)) && (rt.seq.at(placed, i) > rt.seq.at(placed, j))))) continue;
(pairs = rt.seq.append(pairs, [i, j]));
}
}
return pairs;
}
export function DetcRooksVisual_board(self, n, placed) {
let side = ((n === 3) ? 62 : 56);
let pairs = (DetcRooksVisual_clash(placed) ? [] : DetcRooksVisual_inversions(placed));
return rt.v.background(rt.v.padAll(rt.v.fixed(rt.v.overlayOf(rt.v.overlayOf(rt.v.a11yHidden(DetcRooksVisual_grid(self, n, ((r, c) => {
let $__builder0 = rt.v.frame(rt.v.overlay(rt.v.fill(rt.v.rounded(9), DetcRooksVisual_fill(r, c, placed)), rt.v.stroke(rt.v.rounded(9), rt.color.border)), side, side);
return $__builder0;
})), true), undefined, (() => {
let $__builder0$2 = rt.v.a11yHidden(rt.v.hit(rt.v.canvas(undefined, undefined, undefined, ((context, _u) => {
function center(r$2) {
return rt.point((((rt.seq.at(placed, r$2) + 0.5) * side) + (rt.seq.at(placed, r$2) * 4)), (((r$2 + 0.36) * side) + (r$2 * 4)));
}
$L2: for (const $i1 of rt.iter(pairs)) {
if (!(true)) continue; let i = $i1[0]; let j = $i1[1];
let from = center(i); let to = center(j); let bow = (((j - i) - 1) * 46);
let path = rt.paths.empty();
(path = rt.paths.move(path, from));
(path = rt.paths.quad(path, to, rt.point((((from.x + to.x) / 2) - bow), (((from.y + to.y) / 2) - bow))));
rt.ctx.stroke(context.v, path, SeqColor_marker(), rt.strokeStyle(3.5, "round"));
}
})), false), true);
return $__builder0$2;
})), undefined, (() => {
let $__builder0$4 = DetcRooksVisual_grid(self, n, ((r$3, c$2) => {
let $__builder0$3 = DetcRooksVisual_square(self, r$3, c$2, n, placed, side);
return $__builder0$3;
}));
return $__builder0$4;
}))), 10), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
}
export function DetcRooksVisual_grid(self, n, cell) {
return rt.v.vstack(undefined, 4, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, n, false), (($k1) => $k1), ((r) => {
let $__builder0$3 = rt.v.hstack(undefined, 4, (() => {
let $__builder0$2 = rt.v.each(new rt.Range(0, n, false), (($k2) => $k2), ((c) => {
let $__builder0 = cell(r, c);
return $__builder0;
}));
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
}));
}
export function DetcRooksVisual_fill(r, c, placed) {
if (!(rt.seq.contains(rt.seq.indices(placed), r) && (rt.seq.at(placed, r) === c))) {
return ((((r + c) % 2) === 0) ? rt.color.card : rt.color.accentSoft);
}
return ((rt.seq.count(rt.seq.filter(placed, (($0) => ($0 === c)))) > 1) ? SeqColor_bad() : SeqColor_point());
}
export function DetcRooksVisual_square(self, r, c, n, placed, side) {
let rook = (rt.seq.contains(rt.seq.indices(placed), r) && (rt.seq.at(placed, r) === c));
return rt.v.a11yTraits(rt.v.a11yLabel(rt.v.button((() => DetcRooksVisual_tap(self, r, c, n)), (() => {
let $__builder0$2 = rt.v.frame(rt.v.color(rt.v.vstack(undefined, 0, (() => {
let $__builder0 = null;
if (rook) {
let $__builder1 = rt.v.frame(rt.v.font(rt.v.label("♜︎"), rt.systemFont(25)), undefined, 27);
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
}
let $__builder3 = rt.v.background(rt.v.pad(rt.v.font(rt.v.text(detcEntry((r + 1), (c + 1))), rt.appFont((rook ? 14 : 16), "bold")), "horizontal", 2), rt.v.fill(rt.v.rounded(4), DetcRooksVisual_fill(r, c, placed)));
return rt.v.block($__builder0, $__builder3);
})), (rook ? rt.color.white : rt.color.secondary)), side, side);
return $__builder0$2;
})), (rt.text(("" + ("Zeile ") + rt.int((r + 1)) + (", Spalte ") + rt.int((c + 1))), ("" + ("Row ") + rt.int((r + 1)) + (", column ") + rt.int((c + 1)))) + (rook ? rt.text(", Turm", ", rook") : ""))), (rook ? "selected" : []));
}
export function DetcRooksVisual_status(self, n, placed, clash, complete) {
if (clash) {
return rt.text("Zwei Türme stehen in derselben Spalte und schlagen sich. Dieses Produkt kommt in der Determinante nicht vor.", "Two rooks share a column and attack each other. This product does not appear in the determinant.");
}
if (!(complete)) {
return rt.text("Tippe in jeder Zeile auf ein Feld. In keiner Spalte dürfen zwei Türme stehen.", "Tap one square in each row. No column may hold two rooks.");
}
let product = rt.seq.joined(rt.seq.map(rt.seq.enumerated(placed), (($0) => detcEntry(($0[0] + 1), ($0[1] + 1)))), " · ");
let count = rt.seq.count(DetcRooksVisual_inversions(placed));
let sign = (((count % 2) === 0) ? rt.text("plus", "plus") : rt.text("minus", "minus"));
let lines = ((count === 0) ? rt.text("Keine gelbe Linie", "No yellow line") : ((count === 1) ? rt.text("Eine gelbe Linie", "One yellow line") : rt.text(("" + rt.int(count) + (" gelbe Linien")), ("" + rt.int(count) + (" yellow lines")))));
if ((n === 3) && (rt.seq.count(self.found) === 6)) {
return rt.text(("" + ("Alle sechs gefunden. Zuletzt ") + product + (": ") + Ext_lowercasedFirst(lines) + (", zählt ") + sign + (". Probiere jetzt vier Zeilen.")), ("" + ("All six found. Last one ") + product + (": ") + Ext_lowercasedFirst(lines) + (", counts ") + sign + (". Now try four rows.")));
}
return rt.text(("" + ("Das Produkt ") + product + (". ") + lines + (", es zählt ") + sign + (". Eine Linie heißt: Der untere Turm steht weiter links. Suche weitere Stellungen.")), ("" + ("The product ") + product + (". ") + lines + (", it counts ") + sign + (". A line means: the lower rook stands further left. Look for more positions.")));
}
export function Ext_lowercasedFirst(self) {
return rt.seq.concat(rt.seq.prefix(self, 1).toLowerCase(), rt.seq.dropFirst(self));
}
export const DetcExpandVisual = rt.struct("DetcExpandVisual", 'view', [{ n: "direction", w: 'State', d: () => 0 }, { n: "line", w: 'State', d: () => 1.0 }], { body: (self) => DetcExpandVisual_body(self) });
export const DetcExpandVisual_values = rt.lazy(() => [[2, 1, 0, 3], [3, 2, 5, 1], [1, 4, 0, 2], [0, 1, 0, 2]]);
export const DetcExpandVisual_minors = rt.lazy(() => rt.seq.map(new rt.Range(0, 4, false), ((r) => rt.seq.map(new rt.Range(0, 4, false), ((c) => DetcExpandVisual_minor(r, c))))));
export function DetcExpandVisual_minor(row, column) {
let m = rt.seq.map(rt.seq.filter(rt.seq.indices(DetcExpandVisual_values()), (($0) => ($0 !== row))), ((r) => rt.seq.map(rt.seq.filter(rt.seq.indices(rt.seq.at(DetcExpandVisual_values(), r)), (($0$2) => ($0$2 !== column))), (($0$3) => rt.seq.at(rt.seq.at(DetcExpandVisual_values(), r), $0$3)))));
let first = (rt.seq.at(rt.seq.at(m, 0), 0) * ((rt.seq.at(rt.seq.at(m, 1), 1) * rt.seq.at(rt.seq.at(m, 2), 2)) - (rt.seq.at(rt.seq.at(m, 1), 2) * rt.seq.at(rt.seq.at(m, 2), 1))));
let second = (rt.seq.at(rt.seq.at(m, 0), 1) * ((rt.seq.at(rt.seq.at(m, 1), 0) * rt.seq.at(rt.seq.at(m, 2), 2)) - (rt.seq.at(rt.seq.at(m, 1), 2) * rt.seq.at(rt.seq.at(m, 2), 0))));
let third = (rt.seq.at(rt.seq.at(m, 0), 2) * ((rt.seq.at(rt.seq.at(m, 1), 0) * rt.seq.at(rt.seq.at(m, 2), 1)) - (rt.seq.at(rt.seq.at(m, 1), 1) * rt.seq.at(rt.seq.at(m, 2), 0))));
return ((first - second) + third);
}
export function DetcExpandVisual_body(self) {
let index = Math.min(3, Math.max(0, (Math.trunc(self.line) - 1))); let byRow = (self.direction === 0);
let cells = rt.seq.map(new rt.Range(0, 4, false), (($0) => (byRow ? [index, $0] : [$0, index])));
let work = rt.seq.count(rt.seq.filter(cells, (($0$2) => (rt.seq.at(rt.seq.at(DetcExpandVisual_values(), $0$2[0]), $0$2[1]) !== 0))));
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("nach einer Zeile", "along a row"), rt.text("nach einer Spalte", "along a column")], rt.binding(self, "direction"));
let $__builder1 = rt.v.flex(DetcMatrix(DetcExpandVisual_values(), undefined, ((r, c) => (((byRow ? r : c) === index) ? SeqColor_marker() : null)), ((r$2, c$2) => (((byRow ? r$2 : c$2) === index) && (rt.seq.at(rt.seq.at(DetcExpandVisual_values(), r$2), c$2) === 0))), ((r$3, c$3) => (((byRow ? r$3 : c$3) === index) ? ((((r$3 + c$3) % 2) === 0) ? "+" : "−") : null))), undefined, undefined, Infinity);
let $__builder2 = SeqSlider((byRow ? rt.text("Zeile", "Row") : rt.text("Spalte", "Column")), ("" + rt.int((index + 1))), rt.binding(self, "line"), new rt.Range(1, 4, true));
let $__builder3 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 5, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((k) => {
let $__builder0$2 = DetcExpandVisual_term(self, rt.seq.at(cells, k)[0], rt.seq.at(cells, k)[1]);
return $__builder0$2;
}));
let $__builder1$2 = rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.alpha(rt.color.tertiary, 0.5)), undefined, 1);
let $__builder2$3 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$4 = rt.v.color(rt.v.font(rt.v.text(rt.text("Summe", "Sum")), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1$3 = rt.v.spacer();
let $__builder2$2 = rt.v.color(rt.v.font(rt.v.text(("det A = " + detcInt(rt.seq.reduce(cells, 0, (($0$3, $1) => ($0$3 + DetcExpandVisual_value($1[0], $1[1]))))))), rt.appFont(17, "bold")), rt.color.ink);
return rt.v.block($__builder0$4, $__builder1$3, $__builder2$2);
}));
return rt.v.block($__builder0$3, $__builder1$2, $__builder2$3);
})), 10), rt.v.fill(rt.v.rounded(14), rt.color.headerTint));
let $__builder4 = SeqStatus(((work === 1) ? SeqStatus_Mood.good : ((work === 4) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), DetcExpandVisual_status(self, work));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (work === 1), ((_u, now) => now));
return $__builder0$5;
}
export function DetcExpandVisual_value(r, c) {
return ((((((r + c) % 2) === 0) ? 1 : (-1)) * rt.seq.at(rt.seq.at(DetcExpandVisual_values(), r), c)) * rt.seq.at(rt.seq.at(DetcExpandVisual_minors(), r), c));
}
export function DetcExpandVisual_term(self, r, c) {
let entry = rt.seq.at(rt.seq.at(DetcExpandVisual_values(), r), c); let sign = ((((r + c) % 2) === 0) ? "+" : "−");
return rt.v.a11yChildren(rt.v.color(rt.v.tabular(rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.label(((entry === 0) ? ("" + sign + (" 0 · …")) : ("" + sign + (" ") + rt.int(entry) + (" · ") + detcFactor(rt.seq.at(rt.seq.at(DetcExpandVisual_minors(), r), c)))));
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.text(((entry === 0) ? rt.text("geschenkt", "for free") : detcInt(DetcExpandVisual_value(r, c))));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), rt.appFont(15, ((entry === 0) ? "medium" : "bold")))), ((entry === 0) ? SeqColor_good() : rt.color.ink)), "combine");
}
export function DetcExpandVisual_status(self, work) {
$W2: { const $s1 = work;
if (rt.eq(1, $s1)) {
return rt.text("Nur eine 3×3-Determinante. Günstiger geht es nicht.", "Only one 3×3 determinant. It does not get cheaper than this.");
break $W2; }
if (rt.eq(4, $s1)) {
return rt.text("Vier 3×3-Determinanten, das ist die teuerste Wahl. Gibt es eine Reihe mit mehr Nullen?", "Four 3×3 determinants, the most expensive choice. Is there a line with more zeros?");
break $W2; }
{
return rt.text(("" + rt.int(work) + (" Determinanten der Größe 3×3. Es geht noch günstiger. Fällt dir an der Summe etwas auf?")), ("" + rt.int(work) + (" determinants of size 3×3. There is a cheaper choice. Do you notice anything about the sum?")));
break $W2; }
}
}
export const DetcLedgerVisual = rt.struct("DetcLedgerVisual", 'view', [{ n: "stage", w: 'State', d: () => 0 }, { n: "wrong", w: 'State', d: () => (-1) }], { body: (self) => DetcLedgerVisual_body(self) });
export const DetcLedgerVisual_matrices = rt.lazy(() => [[[0, 2, 1], [2, 4, 6], [1, 3, 5]], [[2, 4, 6], [0, 2, 1], [1, 3, 5]], [[1, 2, 3], [0, 2, 1], [1, 3, 5]], [[1, 2, 3], [0, 2, 1], [0, 1, 2]], [[1, 2, 3], [0, 2, 1], [0, 0, 3]]]);
export const DetcLedgerVisual_factors = rt.lazy(() => ["1", "−1", "−2", "−2", "−1"]);
export const DetcLedgerVisual_changed = rt.lazy(() => [[], [0, 1], [0], [2], [2]]);
export const DetcLedgerVisual_answers = rt.lazy(() => [1, 2, 0, 3]);
export function DetcLedgerVisual_moves(self) {
return [rt.text("I und II tauschen", "Swap I and II"), rt.text("2 aus Zeile I herausziehen", "Factor 2 out of row I"), "III − I", "2 · III − II"];
}
export function DetcLedgerVisual_body(self) {
let now = Math.min(Math.max(0, self.stage), 4); let done = (now === 4);
let $__builder0$6 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text((done ? rt.text("Dreiecksform erreicht", "Triangular form reached") : (rt.text(("" + ("Schritt ") + rt.int((now + 1)) + (" von 4: ")), ("" + ("Step ") + rt.int((now + 1)) + (" of 4: "))) + rt.seq.at(DetcLedgerVisual_moves(self), now)))), rt.appFont(16, "bold")), rt.color.ink), false, true);
let $__builder1$2 = rt.v.background(rt.v.pad(rt.v.flex(rt.v.hstack(0.5, 10, (() => {
let $__builder0$2 = rt.v.a11yLabel(rt.v.background(rt.v.pad(rt.v.flex(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(DetcLedgerVisual_factors(), now)), rt.appFont(24, "display")), rt.color.navy), 46), "vertical", 6), rt.v.fill(rt.v.rounded(10), rt.color.brandYellow)), (rt.text("Zahl davor: ", "Factor in front: ") + rt.seq.at(DetcLedgerVisual_factors(), now)));
let $__builder1 = rt.v.color(rt.v.font(rt.v.label("·"), rt.appFont(24, "display")), rt.color.ink);
let $__builder2 = DetcMatrix(rt.seq.at(DetcLedgerVisual_matrices(), now), undefined, ((r, c) => ((done && (r === c)) ? SeqColor_good() : (rt.seq.contains(rt.seq.at(DetcLedgerVisual_changed(), now), r) ? rt.alpha(SeqColor_point(), 0.5) : null))));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
})), undefined, undefined, Infinity), "vertical", 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$2;
if (done) {
let $__builder3 = SeqButton(rt.text("Noch einmal", "Start over"), "arrow.counterclockwise", undefined, (() => {
self.stage = 0;
self.wrong = (-1);
}));
let $__builder4 = $__builder3;
$__builder2$2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = rt.v.color(rt.v.font(rt.v.text(rt.text("Was passiert mit der gelben Zahl?", "What happens to the yellow number?")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder6 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = DetcLedgerVisual_option(self, 0);
let $__builder1$3 = DetcLedgerVisual_option(self, 1);
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder1$5 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = DetcLedgerVisual_option(self, 2);
let $__builder1$4 = DetcLedgerVisual_option(self, 3);
return rt.v.block($__builder0$5, $__builder1$4);
}));
return rt.v.block($__builder0$4, $__builder1$5);
}));
let $__builder7 = rt.v.block($__builder5, $__builder6);
$__builder2$2 = rt.v.either(1, $__builder7);
}
let $__builder8 = SeqStatus((done ? SeqStatus_Mood.good : ((self.wrong >= 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), DetcLedgerVisual_status(self, now, done));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder8);
})), "success", self.stage), "error", self.wrong, ((_u, now$2) => (now$2 >= 0)));
return $__builder0$6;
}
export function DetcLedgerVisual_option(self, index) {
let titles = [rt.text("bleibt", "stays"), rt.text("mal −1", "times −1"), rt.text("mal 2", "times 2"), rt.text("mal ½", "times ½")];
return SeqButton(rt.seq.at(titles, index), undefined, undefined, (() => {
if (!(rt.seq.contains(rt.seq.indices(DetcLedgerVisual_answers()), self.stage))) {
return;
}
if ((rt.seq.at(DetcLedgerVisual_answers(), self.stage) === index)) {
(self.stage = (self.stage + 1));
self.wrong = (-1);
} else {
self.wrong = index;
}
}));
}
export function DetcLedgerVisual_status(self, now, done) {
if (done) {
return rt.text("Diagonale 1 · 2 · 3 = 6, mal die Zahl davor: det = −1 · 6 = −6.", "Diagonal 1 · 2 · 3 = 6, times the factor in front: det = −1 · 6 = −6.");
}
if ((self.wrong >= 0)) {
$W2: { const $s1 = now;
if (rt.eq(0, $s1)) {
return rt.text("Beim Tauschen dreht sich das Vorzeichen der Determinante um. Das gleichst du vorne aus.", "Swapping flips the sign of the determinant. Compensate for that in front.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Aus (2 4 6) wird (1 2 3), die Determinante wird halb so groß. Was muss davor, damit der Wert gleich bleibt?", "(2 4 6) becomes (1 2 3), so the determinant is halved. What must go in front to keep the value?");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Zeile III wird hier nicht gestreckt, vor ihr steht keine Zahl. Nur Zeile I wird abgezogen.", "Row III is not scaled here, there is no number in front of it. Only row I is subtracted.");
break $W2; }
{
return rt.text("Vor der ersetzten Zeile III steht eine 2. Die Determinante wird doppelt so groß, das musst du ausgleichen.", "The replaced row III has a 2 in front. The determinant doubles, and you have to compensate.");
break $W2; }
}
}
$W4: { const $s3 = now;
if (rt.eq(0, $s3)) {
return rt.text("Links oben steht eine 0, damit kann man nichts wegräumen. Also wird getauscht.", "The top left entry is 0, which cannot clear anything. So we swap.");
break $W4; }
if (rt.eq(1, $s3)) {
return rt.text("Richtig gebucht. Jetzt haben in Zeile I alle Zahlen den Teiler 2.", "Correct. Now all numbers in row I are divisible by 2.");
break $W4; }
if (rt.eq(2, $s3)) {
return rt.text("Richtig. Unter der 1 soll jetzt überall 0 stehen.", "Correct. Now we want zeros below the 1.");
break $W4; }
{
return rt.text("Richtig. Um Brüche zu vermeiden, rechnen wir jetzt 2 · III − II.", "Correct. To avoid fractions we now compute 2 · III − II.");
break $W4; }
}
}
export const DetcUmbrellaVisual = rt.struct("DetcUmbrellaVisual", 'view', [{ n: "a", w: 'State', d: () => 3.0 }], { body: (self) => DetcUmbrellaVisual_body(self) });
export function DetcUmbrellaVisual_body(self) {
let value = self.a;
let det = (((value - 1) * (value - 1)) * (value + 2));
let zero = (Math.abs(det) < 1e-9);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Drei Streben eines Schirms bei a gleich ") + rt.seqNumber(value, 1)), ("" + ("Three ribs of an umbrella for a equal to ") + rt.seqNumber(value, 1))), ((context, size) => DetcUmbrellaVisual_draw(context, size, value, zero)));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label("det A = (a + 2)(a − 1)²"), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.seqNumber(det, 3)), rt.appFont(24, "display")), (zero ? SeqColor_good() : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Parameter a", "Parameter a"), ("a = " + rt.seqNumber(value, 1)), rt.binding(self, "a"), new rt.Range((-3), 3, true), 0.5);
let $__builder3 = SeqStatus((zero ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), DetcUmbrellaVisual_status(self, value));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "success", zero, ((_u, now) => now));
return $__builder0$3;
}
export function DetcUmbrellaVisual_draw(context, size, a, zero) {
let unit = 44; let foot = rt.point((size.width / 2), (size.height - 74));
let radius = (((a - 1) * Math.sqrt((2.0 / 3.0))) * unit);
let height = (((a + 2) / Math.sqrt(3.0)) * unit);
let ground = rt.rect((foot.x - 148), (foot.y - 52), 296, 104);
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), ground), rt.alpha(rt.color.tertiary, 0.14));
let top = rt.point(foot.x, 18);
Ctx_seqLine(context, foot, top, rt.color.tertiary, 2.5, true);
Ctx_seqLabel(context, rt.text("Stock (1, 1, 1)", "Pole (1, 1, 1)"), rt.point((top.x - 10), (top.y + 2)), rt.unit.trailing, undefined, 12);
let tips = rt.seq.map([75.0, 195.0, 315.0], ((degrees) => {
let angle = ((degrees * Math.PI) / 180);
return rt.point((foot.x + (radius * Math.cos(angle))), ((foot.y - height) + ((radius * Math.sin(angle)) * 0.35)));
}));
let cloth = rt.paths.empty();
(cloth = rt.paths.lines(cloth, tips));
(cloth = rt.paths.close(cloth));
rt.ctx.fill(context, cloth, rt.alpha(SeqColor_point(), 0.16));
rt.ctx.stroke(context, cloth, rt.alpha(SeqColor_point(), 0.6), 1.5);
$L1: for (const tip of rt.iter(tips)) {

Ctx_seqLine(context, foot, tip, (zero ? SeqColor_good() : SeqColor_point()), 4);
Ctx_seqDot(context, tip, (zero ? SeqColor_good() : SeqColor_point()), 5.5);
}
Ctx_seqDot(context, foot, rt.color.ink, 4);
}
export function DetcUmbrellaVisual_status(self, a) {
if ((a === 1)) {
return rt.text("Zugeklappt: Alle drei Spalten sind (1, 1, 1). Suche jetzt die zweite Stelle.", "Closed: all three columns are (1, 1, 1). Now look for the second position.");
}
if ((a === (-2))) {
return rt.text("Flach: Die Streben liegen in einer Ebene, denn ihre Summe ist 0. Vergleiche mit a = 1.", "Flat: the ribs lie in one plane, because their sum is 0. Compare with a = 1.");
}
if ((a > 1)) {
return rt.text("Der Schirm ist nach oben gespannt und umschließt ein Volumen. Was passiert, wenn a kleiner wird?", "The umbrella is open upwards and encloses a volume. What happens as a gets smaller?");
}
if ((a > (-2))) {
return rt.text("Die Streben sind durch den Stock hindurchgeklappt. Der Schirm wird breiter und niedriger.", "The ribs have swung through the pole. The umbrella gets wider and lower.");
}
return rt.text("Jetzt hängt der Schirm nach unten, und die Determinante ist negativ. Die Orientierung hat gewechselt.", "Now the umbrella hangs downwards, and the determinant is negative. The orientation has changed.");
}
export const DetcBandVisual = rt.struct("DetcBandVisual", 'view', [{ n: "diagonal", w: 'State', d: () => 2 }, { n: "count", w: 'State', d: () => 1.0 }], { body: (self) => DetcBandVisual_body(self) });
export function DetcBandVisual_values(d) {
let result = [d, ((d * d) - 1)];
$L1: while ((rt.seq.count(result) < 8)) {

(result = rt.seq.append(result, ((d * rt.seq.at(result, (rt.seq.count(result) - 1))) - rt.seq.at(result, (rt.seq.count(result) - 2)))));
}
return result;
}
export const DetcBandVisual_bounds = rt.lazy(() => [new rt.Range((-1.6), 1.6, true), new rt.Range((-1.6), 1.6, true), new rt.Range((-1), 10, true), new rt.Range((-250), 2800, true)]);
export const DetcBandVisual_ticks = rt.lazy(() => [[(-1), 0, 1], [(-1), 0, 1], [0, 3, 6, 9], [0, 1000, 2000]]);
export function DetcBandVisual_body(self) {
let d = Math.min(3, Math.max(0, self.diagonal)); let n = Math.min(8, Math.max(1, Math.trunc(self.count)));
let list = DetcBandVisual_values(d); let current = rt.seq.at(list, (n - 1));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(d = 0\\)", "\\(d = 1\\)", "\\(d = 2\\)", "\\(d = 3\\)"], rt.binding(self, "diagonal"));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Determinanten der Bandmatrizen der Größe 1 bis ") + rt.int(n) + (" bei d gleich ") + rt.int(d)), ("" + ("Determinants of the band matrices of size 1 to ") + rt.int(n) + (" for d equal to ") + rt.int(d))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.4, 8.5, true), rt.seq.at(DetcBandVisual_bounds(), d), size, 40);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(1, 8, true))], rt.seq.at(DetcBandVisual_ticks(), d), 0);
Ctx_seqLine(context, SeqScale_point(scale, 0.4, 0), SeqScale_point(scale, 8.5, 0), rt.color.tertiary, 1.5);
$L1: for (const k of rt.iter(new rt.Range(1, n, true))) {

let zero = (rt.seq.at(list, (k - 1)) === 0);
Ctx_seqDot(context, SeqScale_point(scale, k, rt.seq.at(list, (k - 1))), (zero ? SeqColor_bad() : SeqColor_point()), ((k === n) ? 6 : 4.5), (k === n));
}
}));
let $__builder2 = SeqSlider(rt.text("Größe der Matrix", "Size of the matrix"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "count"), new rt.Range(1, 8, true));
let $__builder3 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.joined(rt.seq.map(rt.seq.prefix(list, n), detcInt), ";  ")), rt.appFont(15, "semibold"))), rt.color.secondary), 1), 0.7);
let $__builder1$2 = rt.v.spacer(8);
let $__builder2$2 = rt.v.color(rt.v.font(rt.v.text(("D = " + detcInt(current))), rt.appFont(17, "bold")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder4 = SeqStatus(((current === 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), DetcBandVisual_status(self, d, n, list));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", n);
return $__builder0$3;
}
export function DetcBandVisual_status(self, d, n, list) {
let step = ((n < 3) ? "" : ("" + (" ") + rt.int(d) + (" · ") + detcFactor(rt.seq.at(list, (n - 2))) + (" − ") + detcFactor(rt.seq.at(list, (n - 3))) + (" = ") + detcInt(rt.seq.at(list, (n - 1))) + "."));
if ((rt.seq.at(list, (n - 1)) === 0)) {
return (rt.text("Hier ist die Determinante 0, die Matrix ist nicht invertierbar.", "Here the determinant is 0, the matrix is not invertible.") + step);
}
if ((n < 8)) {
return (rt.text("Invertierbar. Schiebe n weiter und achte auf Nullen.", "Invertible. Move n further and watch for zeros.") + step);
}
$W2: { const $s1 = d;
if (rt.eq(0, $s1)) {
return rt.text("Nur bei geradem n invertierbar, die Werte wechseln zwischen −1 und 1.", "Invertible only for even n, the values alternate between −1 and 1.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Bei n = 2, 5 und 8 steht eine 0, danach geht es im selben Takt weiter.", "There is a 0 at n = 2, 5 and 8, and the pattern keeps repeating.");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Das ist unser Flur: Dₙ = n + 1, nie 0.", "This is our corridor: Dₙ = n + 1, never 0.");
break $W2; }
{
return rt.text("Bei d = 3 wächst die Determinante rasant und wird nie 0.", "For d = 3 the determinant grows rapidly and is never 0.");
break $W2; }
}
}
export const DetcCramerVisual = rt.struct("DetcCramerVisual", 'view', [{ n: "x1", w: 'State', d: () => 1.0 }, { n: "x2", w: 'State', d: () => 0.0 }], { body: (self) => DetcCramerVisual_body(self) });
export function DetcCramerVisual_body(self) {
let first = self.x1; let second = self.x2;
let b = rt.point(((3 * first) + second), (first + (2 * second)));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(272, rt.text(("" + ("Blaues Parallelogramm aus a1 und a2, gelbes aus b und a2 mit Fläche ") + rt.seqNumber((5 * first), 1)), ("" + ("Blue parallelogram of a1 and a2, yellow one of b and a2 with area ") + rt.seqNumber((5 * first), 1))), ((context, size) => DetcCramerVisual_draw(context, size, b, (first === 0))));
let $__builder1$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = DetcCramerVisual_area(self, rt.text("Blau: det A", "Blue: det A"), "5", SeqColor_point());
let $__builder1 = rt.v.spacer();
let $__builder2 = DetcCramerVisual_area(self, rt.text("Gelb: det A₁", "Yellow: det A₁"), rt.seqNumber((5 * first), 1), SeqColor_marker());
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider("x₁", rt.seqNumber(first, 1), rt.binding(self, "x1"), new rt.Range(0, 2, true), 0.5);
let $__builder3 = SeqSlider("x₂", rt.seqNumber(second, 1), rt.binding(self, "x2"), new rt.Range((-1), 1, true), 0.5);
let $__builder4 = SeqStatus(((first === 0) ? SeqStatus_Mood.bad : (((first === 1) && (second === 0)) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good)), DetcCramerVisual_status(self, first, second));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "selection", (self.x1 + (10 * self.x2)));
return $__builder0$3;
}
export function DetcCramerVisual_area(self, title, value, color) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 7, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.capsule(), color), 18, 5);
let $__builder1 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(((title + " = ") + value)), rt.appFont(15, "bold"))), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
export function DetcCramerVisual_draw(context, size, b, flat) {
let scale = SeqScale(new rt.Range((-1.5), 8.5, true), new rt.Range((-2.5), 6.5, true), size);
Ctx_seqAxes(context, scale, [0, 2, 4, 6, 8], [(-2), 0, 2, 4, 6], 0);
let origin = SeqScale_point(scale, 0, 0); let second = SeqScale_point(scale, 1, 2);
function shape(x, y) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, [origin, SeqScale_point(scale, x, y), SeqScale_point(scale, (x + 1), (y + 2)), second]));
(path = rt.paths.close(path));
return path;
}
let inner = context;
(inner = rt.ctx.clip(inner, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (size.width - scale.left), (size.height - scale.bottom)))));
Ctx_seqLine(inner, SeqScale_point(scale, (b.x - 6), (b.y - 12)), SeqScale_point(scale, (b.x + 6), (b.y + 12)), rt.color.tertiary, 1.5, true);
rt.ctx.fill(context, shape(b.x, b.y), rt.alpha(SeqColor_marker(), 0.4));
rt.ctx.stroke(context, shape(b.x, b.y), SeqColor_marker(), 2.5);
rt.ctx.stroke(context, shape(3, 1), SeqColor_point(), rt.strokeStyle(2, undefined, undefined, undefined, [6, 4]));
Ctx_seqLine(context, origin, SeqScale_point(scale, 3, 1), SeqColor_point(), 3.5);
Ctx_seqLine(context, origin, second, SeqColor_point(), 3.5);
Ctx_seqDot(context, SeqScale_point(scale, 3, 1), SeqColor_point(), 5);
Ctx_seqDot(context, second, SeqColor_point(), 5);
Ctx_seqLabel(context, "a₁", rt.point((SeqScale_x_2(scale, 3) + 4), (SeqScale_y_2(scale, 1) + 14)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "a₂", rt.point((second.x - 20), (second.y - 12)), undefined, SeqColor_point(), 15, true);
let tip = SeqScale_point(scale, b.x, b.y);
Ctx_seqDot(context, tip, (flat ? SeqColor_bad() : SeqColor_marker()), 6.5, true);
Ctx_seqLabel(context, "b", rt.point((tip.x + 14), (tip.y - 12)), undefined, rt.color.ink, 16, true);
}
export function DetcCramerVisual_status(self, x1, x2) {
if ((x1 === 0)) {
return rt.text("Bei x₁ = 0 liegt b auf der Geraden durch a₂. Die gelbe Fläche ist verschwunden, egal was x₂ ist.", "For x₁ = 0, b lies on the line through a₂. The yellow area is gone, whatever x₂ is.");
}
if ((x1 === 1) && (x2 === 0)) {
return rt.text("Noch ist b = a₁, beide Flächen sind gleich. Verändere zuerst nur x₂.", "Right now b = a₁ and both areas are equal. First change only x₂.");
}
let quotient = ("" + rt.seqNumber((5 * x1), 1) + (" : 5 = ") + rt.seqNumber(x1, 1));
return rt.text(("" + ("Gelb durch Blau: ") + quotient + (", das ist x₁. Bewegst du nur x₂, gleitet b auf der gestrichelten Linie, und die Fläche bleibt.")), ("" + ("Yellow divided by blue: ") + quotient + (", which is x₁. If you change only x₂, b slides along the dashed line and the area stays.")));
}
