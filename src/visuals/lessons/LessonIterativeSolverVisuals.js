// Erzeugt mit `npm run port-visuals` aus LessonIterativeSolverVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const IterPoint = rt.struct("IterPoint", 'plain', [{ n: "x" }, { n: "y" }]);
export const IterTest_target = rt.lazy(() => IterPoint(2, 1));
export function IterTest_jacobi(p) {
return IterPoint(((9 - p.y) / 4), ((9 - (2 * p.x)) / 5));
}
export function IterTest_gaussSeidel(p) {
let x = ((9 - p.y) / 4);
return IterPoint(x, ((9 - (2 * x)) / 5));
}
export function IterTest_path(start, steps, rule) {
let points = [start];
$L2: for (const $i1 of rt.iter(new rt.Range(0, Math.max(0, steps), false))) {

(points = rt.seq.append(points, rule(rt.seq.at(points, (rt.seq.count(points) - 1)))));
}
return points;
}
export function IterTest_error(p) {
return Math.max(Math.abs((p.x - IterTest_target().x)), Math.abs((p.y - IterTest_target().y)));
}
export function IterTest_change(p, q) {
return Math.max(Math.abs((p.x - q.x)), Math.abs((p.y - q.y)));
}
export function iterPair(p, digits = 3) {
return (((("(" + rt.seqNumber(p.x, digits)) + "; ") + rt.seqNumber(p.y, digits)) + ")");
}
export function iterLine(context, scale, a, b, c, color) {
if (!(!rt.eq(a, 0) && !rt.eq(b, 0))) {
return;
}
if ((Math.abs(a) < Math.abs(b))) {
let x0 = scale.x.lowerBound; let x1 = scale.x.upperBound;
Ctx_seqLine(context, SeqScale_point(scale, x0, ((c - (a * x0)) / b)), SeqScale_point(scale, x1, ((c - (a * x1)) / b)), color, 2.5);
return;
}
let y0 = scale.y.lowerBound; let y1 = scale.y.upperBound;
Ctx_seqLine(context, SeqScale_point(scale, ((c - (b * y0)) / a), y0), SeqScale_point(scale, ((c - (b * y1)) / a), y1), color, 2.5);
}
export const IterReadout = rt.struct("IterReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color" }], { body: (self) => IterReadout_body(self) });
export function IterReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.flex(rt.v.vstack(0, 2, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), "combine");
return $__builder0$2;
}
export const IterPlateVisual = rt.struct("IterPlateVisual", 'view', [{ n: "steps", w: 'State', d: () => 0 }], { body: (self) => IterPlateVisual_body(self) });
export const IterPlateVisual_last = rt.lazy(() => 9);
export function IterPlateVisual_values(k) {
let t = [0, 0, 0, 0];
$L2: for (const $i1 of rt.iter(new rt.Range(0, Math.max(0, k), false))) {

let a = (((80 + rt.seq.at(t, 1)) + rt.seq.at(t, 2)) / 4);
let b = (((80 + rt.seq.at(t, 0)) + rt.seq.at(t, 3)) / 4);
let c = ((rt.seq.at(t, 0) + rt.seq.at(t, 3)) / 4);
let d = ((rt.seq.at(t, 1) + rt.seq.at(t, 2)) / 4);
t = [a, b, c, d];
}
return t;
}
export function IterPlateVisual_body(self) {
let now = IterPlateVisual_values(self.steps);
let change = ((self.steps > 0) ? (rt.seq.max(rt.seq.map(rt.seq.zip(now, IterPlateVisual_values((self.steps - 1))), (($0, $1) => Math.abs(($0 - $1))))) ?? 0) : 0);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Blech mit vier Punkten. Oben ") + rt.seqNumber(rt.seq.at(now, 0)) + (" Grad, unten ") + rt.seqNumber(rt.seq.at(now, 2)) + (" Grad.")), ("" + ("Plate with four points. Top ") + rt.seqNumber(rt.seq.at(now, 0)) + (" degrees, bottom ") + rt.seqNumber(rt.seq.at(now, 2)) + (" degrees."))), ((context, size) => {
let side = 190;
let box = rt.rect(((size.width - side) / 2), 34, side, side);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), box, 8), rt.color.card);
let xs = [(box.x + (side / 3)), (box.x + ((2 * side) / 3))];
let ys = [(box.y + (side / 3)), (box.y + ((2 * side) / 3))];
$L1: for (const x of rt.iter(xs)) {

Ctx_seqLine(context, rt.point(x, box.y), rt.point(x, ((r) => r.y + r.height)(box)), rt.alpha(rt.color.tertiary, 0.5), 1.5);
}
$L2: for (const y of rt.iter(ys)) {

Ctx_seqLine(context, rt.point(box.x, y), rt.point(((r) => r.x + r.width)(box), y), rt.alpha(rt.color.tertiary, 0.5), 1.5);
}
let corners = [rt.point(box.x, ((r) => r.y + r.height)(box)), rt.point(((r) => r.x + r.width)(box), ((r) => r.y + r.height)(box))];
Ctx_seqLine(context, rt.point(box.x, box.y), rt.seq.at(corners, 0), SeqColor_point(), 6);
Ctx_seqLine(context, rt.seq.at(corners, 0), rt.seq.at(corners, 1), SeqColor_point(), 6);
Ctx_seqLine(context, rt.point(((r) => r.x + r.width)(box), box.y), rt.seq.at(corners, 1), SeqColor_point(), 6);
Ctx_seqLine(context, rt.point(box.x, box.y), rt.point(((r) => r.x + r.width)(box), box.y), SeqColor_bad(), 8);
Ctx_seqLabel(context, "80°", rt.point(((r) => r.x + r.width / 2)(box), (box.y - 16)), undefined, SeqColor_bad(), 15, true);
Ctx_seqLabel(context, "0°", rt.point((box.x - 20), ((r) => r.y + r.height / 2)(box)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "0°", rt.point((((r) => r.x + r.width)(box) + 20), ((r) => r.y + r.height / 2)(box)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "0°", rt.point(((r) => r.x + r.width / 2)(box), (((r) => r.y + r.height)(box) + 14)), undefined, SeqColor_point(), 15, true);
$L4: for (const $i3 of rt.iter(rt.seq.enumerated(now))) {
if (!(true)) continue; let index = $i3[0]; let value = $i3[1];
let center = rt.point(rt.seq.at(xs, (index % 2)), rt.seq.at(ys, Math.trunc(index / 2)));
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - 25), (center.y - 25), 50, 50));
rt.ctx.fill(context, circle, rt.color.card);
rt.ctx.fill(context, circle, rt.alpha(SeqColor_bad(), Math.min(0.75, (0.08 + (value / 50)))));
rt.ctx.stroke(context, circle, rt.color.tertiary, 1.5);
Ctx_seqLabel(context, rt.seqNumber(value, 2), center, undefined, rt.color.ink, 14, true);
}
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Runde ") + rt.int(self.steps)), ("" + ("Round ") + rt.int(self.steps)))), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = null;
if ((self.steps > 0)) {
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(((rt.text("größte Änderung ", "largest change ") + rt.seqNumber(change, 2)) + "°")), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe($__builder4);
} else {
$__builder2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Alle fragen die Nachbarn", "Everyone asks the neighbours"), "arrow.triangle.2.circlepath", (self.steps < IterPlateVisual_last()), (() => self.steps = Math.min((self.steps + 1), IterPlateVisual_last())));
let $__builder1$3 = null;
if ((self.steps > 0)) {
let $__builder2$2 = SeqResetButton((() => self.steps = 0));
let $__builder3$2 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder3$3 = SeqStatus(((self.steps >= IterPlateVisual_last()) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), IterPlateVisual_status(self, change));
return rt.v.block($__builder0, $__builder1$2, $__builder2$3, $__builder3$3);
})), "light", self.steps);
return $__builder0$4;
}
export function IterPlateVisual_status(self, change) {
if ((self.steps === 0)) {
return rt.text("Alle Punkte starten bei 0 Grad. Lass sie ihre Nachbarn fragen.", "All points start at 0 degrees. Let them ask their neighbours.");
}
if ((self.steps < 3)) {
return rt.text("Oben kam die Wärme zuerst an, denn nur dort ist die heiße Kante ein Nachbar.", "The heat reached the top first, because only there the hot edge is a neighbour.");
}
if ((self.steps < IterPlateVisual_last())) {
return rt.text("Die Änderung halbiert sich in jeder Runde. Auf welche beiden Zahlen läuft es hinaus?", "The change halves in every round. Which two numbers is it heading for?");
}
return rt.text("Fast fertig: oben 30 Grad, unten 10 Grad. Dort ist jeder Punkt genau der Durchschnitt seiner Nachbarn.", "Almost there: 30 degrees at the top, 10 at the bottom. There every point is exactly the average of its neighbours.");
}
export const IterFillVisual = rt.struct("IterFillVisual", 'view', [{ n: "done", w: 'State', d: () => 0.0 }], { body: (self) => IterFillVisual_body(self) });
export const IterFillVisual_grid = rt.lazy(() => 5);
export const IterFillVisual_size = rt.lazy(() => 25);
export const IterFillVisual_birth = rt.lazy(() => ((() => {
let cells = rt.seq.repeat(rt.seq.repeat(0, IterFillVisual_size()), IterFillVisual_size());
$L1: for (const i of rt.iter(new rt.Range(0, IterFillVisual_size(), false))) {

cells = rt.setAt(cells, i, rt.setAt(rt.seq.at(cells, i), i, 1));
if (((i % IterFillVisual_grid()) > 0)) {
cells = rt.setAt(cells, i, rt.setAt(rt.seq.at(cells, i), (i - 1), 1));
cells = rt.setAt(cells, (i - 1), rt.setAt(rt.seq.at(cells, (i - 1)), i, 1));
}
if ((i >= IterFillVisual_grid())) {
cells = rt.setAt(cells, i, rt.setAt(rt.seq.at(cells, i), (i - IterFillVisual_grid()), 1));
cells = rt.setAt(cells, (i - IterFillVisual_grid()), rt.setAt(rt.seq.at(cells, (i - IterFillVisual_grid())), i, 1));
}
}
$L2: for (const k of rt.iter(new rt.Range(0, IterFillVisual_size(), false))) {

$L3: for (const i$2 of rt.iter(new rt.Range((k + 1), Math.max(IterFillVisual_size(), (k + 2)), false))) {
 if (!(((i$2 < IterFillVisual_size()) && (rt.seq.at(rt.seq.at(cells, i$2), k) > 0)))) continue;
$L4: for (const j of rt.iter(new rt.Range((k + 1), IterFillVisual_size(), false))) {
 if (!(((rt.seq.at(rt.seq.at(cells, k), j) > 0) && (rt.seq.at(rt.seq.at(cells, i$2), j) === 0)))) continue;
cells = rt.setAt(cells, i$2, rt.setAt(rt.seq.at(cells, i$2), j, (k + 2)));
}
}
}
return cells;
}))());
export const IterFillVisual_original = rt.lazy(() => rt.seq.count(rt.seq.filter(rt.seq.flat(IterFillVisual_birth()), (($0) => ($0 === 1)))));
export function IterFillVisual_body(self) {
let k = Math.trunc(self.done);
let fresh = rt.seq.count(rt.seq.filter(rt.seq.flat(IterFillVisual_birth()), (($0) => (($0 >= 2) && ($0 <= (k + 1))))));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(290, rt.text(("" + ("Muster der Matrix: ") + rt.int(IterFillVisual_original()) + (" alte und ") + rt.int(fresh) + (" neue Einträge")), ("" + ("Pattern of the matrix: ") + rt.int(IterFillVisual_original()) + (" old and ") + rt.int(fresh) + (" new entries"))), ((context, size) => {
let cell = 10.6;
let total = (cell * IterFillVisual_size());
let origin = rt.point(((size.width - total) / 2), ((size.height - total) / 2));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(origin.x, origin.y, total, total)), rt.color.card);
if ((k > 0)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(origin.x, origin.y, (cell * k), total)), rt.alpha(SeqColor_marker(), 0.28));
}
$L1: for (const i of rt.iter(new rt.Range(0, IterFillVisual_size(), false))) {

$L2: for (const j of rt.iter(new rt.Range(0, IterFillVisual_size(), false))) {

let born = rt.seq.at(rt.seq.at(IterFillVisual_birth(), i), j);
if (!(((born === 1) || ((born >= 2) && (born <= (k + 1)))))) {
continue $L2;
}
let rect = rt.rect(((origin.x + (cell * j)) + 1), ((origin.y + (cell * i)) + 1), (cell - 2), (cell - 2));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, 2), ((born === 1) ? SeqColor_point() : SeqColor_bad()));
}
}
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), rt.rect(origin.x, origin.y, total, total)), rt.color.tertiary, 1);
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = IterReadout(rt.text("von Anfang an", "from the start"), ("" + rt.int(IterFillVisual_original())), SeqColor_point());
let $__builder1 = IterReadout(rt.text("neu entstanden", "newly created"), ("" + rt.int(fresh)), SeqColor_bad());
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Eliminierte Spalten", "Eliminated columns"), ("" + rt.int(k)), rt.binding(self, "done"), new rt.Range(0, 24, true));
let $__builder3 = SeqStatus(((fresh > IterFillVisual_original()) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((k === 0) ? rt.text("Fast alles ist leer. Eliminiere die ersten Spalten.", "Almost everything is empty. Eliminate the first columns.") : ((fresh > IterFillVisual_original()) ? rt.text("Es sind mehr neue Einträge entstanden, als am Anfang da waren. Alles zwischen den äußeren Streifen läuft voll.", "More new entries have appeared than there were at the start. Everything between the outer stripes fills up.") : rt.text("Jede eliminierte Spalte hinterlässt neue Zahlen, wo vorher 0 stand.", "Every eliminated column leaves new numbers where there was 0 before."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "selection", k);
return $__builder0$3;
}
export const IterLinesVisual = rt.struct("IterLinesVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "step", w: 'State', d: () => 0.0 }], { body: (self) => IterLinesVisual_body(self) });
export const IterLinesVisual_starts = rt.lazy(() => [IterPoint(0, 0), IterPoint(4, 3), IterPoint(0, 3), IterPoint(4, (-1))]);
export function IterLinesVisual_body(self) {
let k = Math.trunc(self.step);
let path = IterTest_path(rt.seq.at(IterLinesVisual_starts(), Math.min(self.choice, (rt.seq.count(IterLinesVisual_starts()) - 1))), k, ((p) => IterTest_jacobi(p)));
let now = rt.seq.at(path, (rt.seq.count(path) - 1));
let error = IterTest_error(now);
let $__builder0$3 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\((0;\\ 0)\\)", "\\((4;\\ 3)\\)", "\\((0;\\ 3)\\)", "\\((4;\\ -1)\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Zwei Geraden und der Weg des Jacobi-Verfahrens, jetzt bei ") + iterPair(now)), ("" + ("Two lines and the path of the Jacobi method, now at ") + iterPair(now))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.4), 4.5, true), new rt.Range((-1.4), 3.5, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4], [(-1), 0, 1, 2, 3]);
iterLine(context, scale, 4, 1, 9, SeqColor_point());
iterLine(context, scale, 2, 5, 9, rt.color.secondary);
Ctx_seqLabel(context, "4x₁ + x₂ = 9", rt.point(SeqScale_x_2(scale, 1.32), SeqScale_y_2(scale, 3.25)), rt.unit.trailing, SeqColor_point(), 13, true);
Ctx_seqLabel(context, "2x₁ + 5x₂ = 9", rt.point(SeqScale_x_2(scale, 3.35), SeqScale_y_2(scale, 0.92)), undefined, rt.color.secondary, 13, true);
Ctx_seqDot(context, SeqScale_point(scale, 2, 1), SeqColor_good(), 5, true);
if ((rt.seq.count(path) > 1)) {
let old = rt.seq.at(path, (rt.seq.count(path) - 2));
let from = SeqScale_point(scale, old.x, old.y);
let onFirst = SeqScale_point(scale, now.x, old.y); let onSecond = SeqScale_point(scale, old.x, now.y); let new$ = SeqScale_point(scale, now.x, now.y);
Ctx_seqLine(context, from, onFirst, SeqColor_marker(), 2.5);
Ctx_seqLine(context, from, onSecond, SeqColor_marker(), 2.5);
Ctx_seqLine(context, onFirst, new$, SeqColor_marker(), 1.5, true);
Ctx_seqLine(context, onSecond, new$, SeqColor_marker(), 1.5, true);
}
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(path))) {
if (!(true)) continue; let index = $i1[0]; let p$2 = $i1[1];
let current = (index === (rt.seq.count(path) - 1));
Ctx_seqDot(context, SeqScale_point(scale, p$2.x, p$2.y), (current ? SeqColor_point() : rt.alpha(SeqColor_point(), 0.4)), (current ? 6 : 4));
}
}));
let $__builder2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = IterReadout(rt.text("Punkt", "Point"), iterPair(now, 4), SeqColor_point());
let $__builder1$2 = IterReadout(rt.text("Fehler", "Error"), rt.seqNumber(error, 5), SeqColor_bad());
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Jacobi-Schritte k", "Jacobi steps k"), ("" + ("k = ") + rt.int(k)), rt.binding(self, "step"), new rt.Range(0, 8, true));
let $__builder4 = SeqStatus(((error < 0.001) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((k === 0) ? rt.text("Schiebe k. Gelb ist der Weg zu den beiden Geraden, daraus entsteht der neue Punkt.", "Move k. Yellow shows the way to the two lines; together they give the new point.") : ((error < 0.001) ? rt.text("Weniger als ein Tausendstel daneben. Probiere einen anderen Startpunkt.", "Less than a thousandth away. Try another starting point.") : rt.text("Der Punkt springt um das Ziel herum. Zwei Schritte machen aus dem Fehler ein Zehntel.", "The point jumps around the target. Two steps turn the error into one tenth."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", k), "success", (error < 0.001), ((_u, now$2) => now$2));
return $__builder0$3;
}
export const IterRaceVisual = rt.struct("IterRaceVisual", 'view', [{ n: "step", w: 'State', d: () => 0.0 }], { body: (self) => IterRaceVisual_body(self) });
export function IterRaceVisual_body(self) {
let k = Math.trunc(self.step);
let zero = IterPoint(0, 0);
let slow = IterTest_path(zero, k, ((p) => IterTest_jacobi(p)));
let fast = IterTest_path(zero, k, ((p$2) => IterTest_gaussSeidel(p$2)));
let slowError = IterTest_error(rt.seq.at(slow, (rt.seq.count(slow) - 1))); let fastError = IterTest_error(rt.seq.at(fast, (rt.seq.count(fast) - 1)));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text("Treppe des Gauß-Seidel-Verfahrens zum Schnittpunkt und Punkte des Jacobi-Verfahrens", "Staircase of the Gauss–Seidel method to the intersection and points of the Jacobi method"), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.3), 3.1, true), new rt.Range((-0.35), 2.3, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3], [0, 1, 2]);
iterLine(context, scale, 4, 1, 9, rt.alpha(SeqColor_point(), 0.35));
iterLine(context, scale, 2, 5, 9, rt.alpha(rt.color.secondary, 0.45));
Ctx_seqDot(context, SeqScale_point(scale, 2, 1), SeqColor_good(), 5, true);
$L1: for (const p$3 of rt.iter(slow)) {

Ctx_seqDot(context, SeqScale_point(scale, p$3.x, p$3.y), rt.color.tertiary, 5);
}
let corner = rt.seq.at(fast, 0);
$L2: for (const p$4 of rt.iter(rt.seq.dropFirst(fast))) {

let mid = IterPoint(p$4.x, corner.y);
Ctx_seqLine(context, SeqScale_point(scale, corner.x, corner.y), SeqScale_point(scale, mid.x, mid.y), SeqColor_point(), 3);
Ctx_seqLine(context, SeqScale_point(scale, mid.x, mid.y), SeqScale_point(scale, p$4.x, p$4.y), SeqColor_point(), 3);
corner = p$4;
}
$L3: for (const p$5 of rt.iter(fast)) {

Ctx_seqDot(context, SeqScale_point(scale, p$5.x, p$5.y), SeqColor_point(), 4.5);
}
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = IterReadout(rt.text("Fehler Jacobi", "Jacobi error"), rt.seqNumber(slowError, 7), rt.color.secondary);
let $__builder1 = IterReadout(rt.text("Fehler Gauß-Seidel", "Gauss–Seidel error"), rt.seqNumber(fastError, 7), SeqColor_point());
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Schritte k", "Steps k"), ("" + ("k = ") + rt.int(k)), rt.binding(self, "step"), new rt.Range(0, 6, true));
let $__builder3 = SeqStatus(((k >= 3) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((k === 0) ? rt.text("Beide starten bei (0, 0). Schiebe k.", "Both start at (0, 0). Move k.") : ((k < 3) ? rt.text("Blau ist Gauß-Seidel. Es biegt schon in der Mitte des Schritts ab, weil es das neue x₁ kennt.", "Blue is Gauss–Seidel. It turns halfway through the step, because it knows the new x₁.") : rt.text("Gauß-Seidel gewinnt pro Schritt eine Kommastelle, Jacobi nur alle zwei Schritte.", "Gauss–Seidel gains one decimal place per step, Jacobi only every two steps."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "selection", k);
return $__builder0$3;
}
export const IterSpiralVisual = rt.struct("IterSpiralVisual", 'view', [{ n: "coupling", w: 'State', d: () => 1.0 }], { body: (self) => IterSpiralVisual_body(self) });
export const IterSpiralVisual_steps = rt.lazy(() => 12);
export function IterSpiralVisual_body(self) {
let c = self.coupling;
let factor = (c / 2);
let late = Math.pow(factor, 10);
let points = ((() => {
let list = [IterPoint((-1), (-1))];
$L2: for (const $i1 of rt.iter(new rt.Range(0, IterSpiralVisual_steps(), false))) {

let p = rt.seq.at(list, (rt.seq.count(list) - 1));
(list = rt.seq.append(list, IterPoint(((-factor) * p.y), (factor * p.x))));
}
return list;
}))();
let critical = (Math.abs((c - 2)) < 0.01);
let color = (critical ? SeqColor_marker() : ((c < 2) ? SeqColor_good() : SeqColor_bad()));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(260, rt.text(("" + ("Weg des Fehlers bei Kopplung ") + rt.seqNumber(c, 1) + (", Streckfaktor ") + rt.seqNumber(factor, 2)), ("" + ("Path of the error for coupling ") + rt.seqNumber(c, 1) + (", stretching factor ") + rt.seqNumber(factor, 2))), ((context, size) => {
let unit = (size.height / 7);
let mid = rt.point((size.width / 2), (size.height / 2));
function place(p$2) {
return rt.point((mid.x + (unit * p$2.x)), (mid.y - (unit * p$2.y)));
}
Ctx_seqLine(context, rt.point(8, mid.y), rt.point((size.width - 8), mid.y), rt.alpha(rt.color.tertiary, 0.5), 1);
Ctx_seqLine(context, rt.point(mid.x, 8), rt.point(mid.x, (size.height - 8)), rt.alpha(rt.color.tertiary, 0.5), 1);
Ctx_seqLabel(context, rt.text("Fehler in x₁", "error in x₁"), rt.point((size.width - 10), (mid.y + 11)), rt.unit.trailing);
Ctx_seqLabel(context, rt.text("Fehler in x₂", "error in x₂"), rt.point((mid.x + 8), 14), rt.unit.leading);
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(points, place)));
rt.ctx.stroke(context, path, rt.alpha(color, 0.7), 2);
$L4: for (const $i3 of rt.iter(rt.seq.enumerated(points))) {
if (!(true)) continue; let index = $i3[0]; let p$3 = $i3[1]; if (!((index > 0))) continue;
Ctx_seqDot(context, place(p$3), color, 4);
}
Ctx_seqDot(context, place(rt.seq.at(points, 0)), SeqColor_point(), 6, true);
Ctx_seqLabel(context, "Start", rt.point((place(rt.seq.at(points, 0)).x - 14), (place(rt.seq.at(points, 0)).y + 16)), undefined, SeqColor_point(), 13, true);
Ctx_seqDot(context, mid, SeqColor_good(), 4);
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = IterReadout(rt.text("Streckfaktor s/2", "Stretching s/2"), rt.seqNumber(factor, 2), rt.color.ink);
let $__builder1 = IterReadout(rt.text("Fehler nach 10 Schritten", "Error after 10 steps"), ((late < 0.0001) ? (rt.text("unter ", "below ") + rt.seqNumber(0.0001, 4)) : rt.seqNumber(late, 4)), SeqColor_bad());
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Kopplung s", "Coupling s"), ("s = " + rt.seqNumber(c, 1, true)), rt.binding(self, "coupling"), new rt.Range(0.4, 3, true), 0.1);
let $__builder3 = SeqStatus((critical ? SeqStatus_Mood.neutral : ((c < 2) ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), (critical ? rt.text("Genau die Kippstelle: Der Fehler läuft im Quadrat und wird nie kleiner.", "Exactly the tipping point: the error runs around a square and never shrinks.") : ((c < 2) ? rt.text("Der Fehler läuft nach innen. Jeder Schritt dreht ihn um 90 Grad und macht ihn kleiner.", "The error spirals inwards. Every step turns it by 90 degrees and makes it smaller.") : rt.text("Der Fehler fliegt hinaus. Jeder Schritt macht ihn größer, obwohl das System eine Lösung hat.", "The error flies off. Every step makes it larger, although the system has a solution."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "selection", critical);
return $__builder0$3;
}
export const IterModesVisual = rt.struct("IterModesVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => IterModesVisual_body(self) });
export const IterModesVisual_last = rt.lazy(() => 5);
export const IterModesVisual_patterns = rt.lazy(() => [[16, 16, 16, 16], [16, 16, (-16), (-16)], [16, (-16), 16, (-16)], [16, (-16), (-16), 16], [(-30), (-30), (-10), (-10)]]);
export function IterModesVisual_values(choice, k) {
let e = rt.seq.at(IterModesVisual_patterns(), Math.min(Math.max(choice, 0), (rt.seq.count(IterModesVisual_patterns()) - 1)));
$L2: for (const $i1 of rt.iter(new rt.Range(0, Math.max(0, k), false))) {

let outer = ((rt.seq.at(e, 1) + rt.seq.at(e, 2)) / 4);
let inner = ((rt.seq.at(e, 0) + rt.seq.at(e, 3)) / 4);
e = [outer, inner, inner, outer];
}
return e;
}
export function IterModesVisual_body(self) {
let now = IterModesVisual_values(self.choice, self.steps);
let pick = ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.steps = 0;
}) });
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("alle gleich", "all equal"), rt.text("oben gegen unten", "top vs bottom"), rt.text("links gegen rechts", "left vs right"), rt.text("Schachbrett", "chessboard"), rt.text("echter Startfehler", "real starting error")], pick);
let $__builder1 = SeqPlot(190, (rt.text("Fehler an den vier Punkten: ", "Error at the four points: ") + rt.seq.joined(rt.seq.map(now, (($0$2) => rt.seqNumber($0$2, 3))), "; ")), ((context, size) => {
let mid = rt.point((size.width / 2), (size.height / 2));
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(now))) {
if (!(true)) continue; let index = $i1[0]; let value = $i1[1];
let rect = rt.rect((mid.x + (((index % 2) === 0) ? (-104) : 4)), (mid.y + ((Math.trunc(index / 2) === 0) ? (-80) : 4)), 100, 76);
let shape = rt.paths.rounded(rt.paths.empty(), rect, 12);
let strength = Math.min(0.8, ((Math.abs(value) / 30) + ((value === 0) ? 0 : 0.08)));
rt.ctx.fill(context, shape, rt.color.card);
rt.ctx.fill(context, shape, rt.alpha(((value > 0) ? SeqColor_bad() : SeqColor_point()), strength));
rt.ctx.stroke(context, shape, rt.color.tertiary, 1);
Ctx_seqLabel(context, (((value > 0) ? "+" : "") + rt.seqNumber(value, 3)), rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, rt.color.ink, 18, true);
}
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Jacobi-Schritt", "Jacobi step"), "arrow.right", (self.steps < IterModesVisual_last()), (() => self.steps = Math.min((self.steps + 1), IterModesVisual_last())));
let $__builder1$2 = null;
if ((self.steps > 0)) {
let $__builder2 = SeqResetButton((() => self.steps = 0));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3$2 = SeqStatus(((self.steps > 0) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), IterModesVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2);
})), "light", self.steps);
return $__builder0$3;
}
export function IterModesVisual_status(self) {
if ((self.steps === 0)) {
return rt.text("Orange: zu warm, Blau: zu kalt. Mach einen Schritt und lies den Faktor ab.", "Orange: too warm, blue: too cold. Take a step and read off the factor.");
}
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return rt.text("Das Muster bleibt, die Stärke halbiert sich. Faktor 1/2.", "The pattern stays, its strength halves. Factor 1/2.");
break $W2; }
if (rt.eq(1, $s1) || rt.eq(2, $s1)) {
return rt.text("Die Nachbarn heben sich genau auf. Der Fehler ist sofort weg, Faktor 0.", "The neighbours cancel exactly. The error is gone at once, factor 0.");
break $W2; }
if (rt.eq(3, $s1)) {
return rt.text("Die Stärke halbiert sich, und jedes Vorzeichen dreht sich um. Faktor −1/2.", "The strength halves and every sign flips. Factor −1/2.");
break $W2; }
{
return ((self.steps === 1) ? rt.text("Der Unterschied zwischen oben und unten ist verschwunden. Übrig ist nur „alle gleich“.", "The difference between top and bottom has vanished. Only “all equal” is left.") : rt.text("Ab jetzt halbiert sich der Fehler in jedem Schritt, wie beim Muster „alle gleich“.", "From now on the error halves in every step, just like the pattern “all equal”."));
break $W2; }
}
}
export const IterBoundVisual = rt.struct("IterBoundVisual", 'view', [{ n: "step", w: 'State', d: () => 1.0 }], { body: (self) => IterBoundVisual_body(self) });
export const IterBoundVisual_last = rt.lazy(() => 9);
export const IterBoundVisual_path = rt.lazy(() => IterTest_path(IterPoint(0, 0), IterBoundVisual_last(), ((p) => IterTest_jacobi(p))));
export const IterBoundVisual_rows = rt.lazy(() => rt.seq.map(new rt.Range(1, IterBoundVisual_last(), true), ((k) => {
let truth = IterTest_error(rt.seq.at(IterBoundVisual_path(), k));
let after = ((0.4 / 0.6) * IterTest_change(rt.seq.at(IterBoundVisual_path(), k), rt.seq.at(IterBoundVisual_path(), (k - 1))));
let before = ((Math.pow(0.4, k) / 0.6) * 2.25);
return [truth, after, before];
})));
export function IterBoundVisual_body(self) {
let k = Math.min(Math.max(Math.trunc(self.step), 1), IterBoundVisual_last());
let row = rt.seq.at(IterBoundVisual_rows(), (k - 1));
let ready = rt.seq.map(row, (($0) => ($0 <= 0.01)));
let colors = [SeqColor_bad(), SeqColor_point(), rt.color.secondary];
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Fehler und Schranken nach ") + rt.int(k) + (" Schritten in logarithmischer Skala")), ("" + ("Error and bounds after ") + rt.int(k) + (" steps on a logarithmic scale"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.5, 9.5, true), new rt.Range((-4.3), 0.5, true), size, 48);
$L2: for (const $i1 of rt.iter([[0, "1"], [(-1), rt.seqNumber(0.1)], [(-2), rt.seqNumber(0.01)], [(-3), rt.seqNumber(0.001, 3)], [(-4), rt.seqNumber(0.0001, 4)]])) {
if (!(true)) continue; let power = $i1[0]; let text = $i1[1];
let y = SeqScale_y_2(scale, power);
Ctx_seqLine(context, rt.point(scale.left, y), rt.point((size.width - 8), y), ((power === (-2)) ? SeqColor_good() : rt.alpha(rt.color.tertiary, 0.3)), ((power === (-2)) ? 2.5 : 1));
Ctx_seqLabel(context, text, rt.point((scale.left - 6), y), rt.unit.trailing, ((power === (-2)) ? SeqColor_good() : rt.color.secondary), undefined, (power === (-2)));
}
$L3: for (const n of rt.iter(new rt.Range(1, IterBoundVisual_last(), true))) {

Ctx_seqLabel(context, ("" + rt.int(n)), rt.point(SeqScale_x_2(scale, n), (size.height - 9)), undefined, undefined, undefined, (n === k));
}
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((SeqScale_x_2(scale, k) - 13), 4, 26, (size.height - 24))), rt.alpha(SeqColor_marker(), 0.25));
$L4: for (const index of rt.iter([2, 1, 0])) {

let line = rt.paths.empty();
(line = rt.paths.lines(line, rt.seq.map(new rt.Range(1, IterBoundVisual_last(), true), (($0$2) => SeqScale_point(scale, $0$2, Math.log10(rt.seq.at(rt.seq.at(IterBoundVisual_rows(), ($0$2 - 1)), index)))))));
rt.ctx.stroke(context, line, rt.alpha(rt.seq.at(colors, index), 0.45), 2);
$L5: for (const n$2 of rt.iter(new rt.Range(1, IterBoundVisual_last(), true))) {

Ctx_seqDot(context, SeqScale_point(scale, n$2, Math.log10(rt.seq.at(rt.seq.at(IterBoundVisual_rows(), (n$2 - 1)), index))), rt.alpha(rt.seq.at(colors, index), ((n$2 === k) ? 1 : 0.55)), ((n$2 === k) ? 5.5 : 3.5));
}
}
}));
let $__builder1$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = IterBoundVisual_line(self, rt.text("wahrer Fehler", "true error"), rt.seq.at(row, 0), rt.seq.at(ready, 0), rt.seq.at(colors, 0));
let $__builder1 = IterBoundVisual_line(self, rt.text("a posteriori (nachher)", "a posteriori (afterwards)"), rt.seq.at(row, 1), rt.seq.at(ready, 1), rt.seq.at(colors, 1));
let $__builder2 = IterBoundVisual_line(self, rt.text("a priori (vorher)", "a priori (in advance)"), rt.seq.at(row, 2), rt.seq.at(ready, 2), rt.seq.at(colors, 2));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Schritte k", "Steps k"), ("" + ("k = ") + rt.int(k)), rt.binding(self, "step"), new rt.Range(1, 9, true));
let $__builder3 = SeqStatus((rt.seq.at(ready, 2) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), IterBoundVisual_status(self, ready));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "selection", k);
return $__builder0$3;
}
export function IterBoundVisual_line(self, title, value, ok, color) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), color), 10, 10);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.ink);
let $__builder2 = rt.v.spacer(4);
let $__builder3 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value, 5)), rt.appFont(14, "bold"))), rt.color.ink);
let $__builder4 = rt.v.a11yLabel(rt.v.color(rt.v.icon((ok ? "checkmark.circle.fill" : "circle")), (ok ? SeqColor_good() : rt.color.tertiary)), (ok ? rt.text("höchstens 0,01", "at most 0.01") : rt.text("noch über 0,01", "still above 0.01")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "combine");
}
export function IterBoundVisual_status(self, ready) {
if (rt.seq.at(ready, 2)) {
return rt.text("Alle drei liegen unter 0,01. Die Vorhersage von vor dem ersten Schritt war am vorsichtigsten.", "All three are below 0.01. The prediction made before the first step was the most cautious.");
}
if (rt.seq.at(ready, 1)) {
return rt.text("Die a-posteriori-Schranke gibt frei: Jetzt weißt du sicher, dass du aufhören darfst.", "The a posteriori bound gives the all-clear: now you know for sure that you may stop.");
}
if (rt.seq.at(ready, 0)) {
return rt.text("Du bist schon am Ziel, aber du weißt es noch nicht. Beide Schranken liegen über 0,01.", "You are already there, but you do not know it yet. Both bounds are above 0.01.");
}
return rt.text("Der wahre Fehler liegt immer unter den beiden Schranken, aber noch über der grünen Linie.", "The true error always lies below both bounds, but still above the green line.");
}
export const IterHeatVisual = rt.struct("IterHeatVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }], { body: (self) => IterHeatVisual_body(self) });
export const IterHeatVisual_n = rt.lazy(() => 12);
export const IterHeatVisual_marks = rt.lazy(() => [0, 1, 2, 3, 5, 8, 12, 20, 40, 80, 160, 320]);
export function IterHeatVisual_sweep(t) {
let new$ = t;
$L1: for (const i of rt.iter(new rt.Range(0, IterHeatVisual_n(), false))) {

$L2: for (const j of rt.iter(new rt.Range(0, IterHeatVisual_n(), false))) {

let up = ((i === 0) ? 80 : rt.seq.at(t, (((i - 1) * IterHeatVisual_n()) + j)));
let down = ((i === (IterHeatVisual_n() - 1)) ? 0 : rt.seq.at(t, (((i + 1) * IterHeatVisual_n()) + j)));
let left = ((j === 0) ? 0 : rt.seq.at(t, (((i * IterHeatVisual_n()) + j) - 1)));
let right = ((j === (IterHeatVisual_n() - 1)) ? 0 : rt.seq.at(t, (((i * IterHeatVisual_n()) + j) + 1)));
new$ = rt.setAt(new$, ((i * IterHeatVisual_n()) + j), ((((up + down) + left) + right) / 4));
}
}
return new$;
}
export const IterHeatVisual_history = rt.lazy(() => ((() => {
let fields = [];
let t = rt.seq.repeat(0, (IterHeatVisual_n() * IterHeatVisual_n()));
$L1: for (const k of rt.iter(new rt.Range(0, 1500, true))) {

if (rt.seq.contains(IterHeatVisual_marks(), k)) {
(fields = rt.seq.append(fields, t));
}
t = IterHeatVisual_sweep(t);
}
let exact = t;
return rt.seq.map(fields, ((field) => [field, (rt.seq.max(rt.seq.map(rt.seq.zip(field, exact), (($0, $1) => Math.abs(($0 - $1))))) ?? 0)]));
}))());
export function IterHeatVisual_body(self) {
let index = Math.min(Math.max(Math.trunc(self.position), 0), (rt.seq.count(IterHeatVisual_marks()) - 1));
let k = rt.seq.at(IterHeatVisual_marks(), index);
let state = rt.seq.at(IterHeatVisual_history(), index);
let rows = Math.min(k, IterHeatVisual_n());
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(262, rt.text(("" + ("Blech mit 12 mal 12 Punkten nach ") + rt.int(k) + (" Schritten, ") + rt.int(rows) + (" Reihen sind warm")), ("" + ("Plate with 12 by 12 points after ") + rt.int(k) + (" steps, ") + rt.int(rows) + (" rows are warm"))), ((context, size) => {
let cell = 18;
let side = (cell * IterHeatVisual_n());
let origin = rt.point(((size.width - side) / 2), 30);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(origin.x, origin.y, side, side)), rt.color.card);
$L1: for (const i of rt.iter(new rt.Range(0, IterHeatVisual_n(), false))) {

$L2: for (const j of rt.iter(new rt.Range(0, IterHeatVisual_n(), false))) {

let value = rt.seq.at(state[0], ((i * IterHeatVisual_n()) + j));
let rect = rt.rect(((origin.x + (cell * j)) + 1), ((origin.y + (cell * i)) + 1), (cell - 2), (cell - 2));
let shape = rt.paths.rounded(rt.paths.empty(), rect, 3);
rt.ctx.fill(context, shape, ((value > 0) ? rt.alpha(SeqColor_bad(), (0.14 + (0.86 * Math.min(1, (value / 68))))) : rt.alpha(SeqColor_point(), 0.14)));
}
}
let top = (origin.y - 4);
Ctx_seqLine(context, rt.point(origin.x, top), rt.point((origin.x + side), top), SeqColor_bad(), 7);
Ctx_seqLabel(context, "80°", rt.point((origin.x + (side / 2)), (top - 13)), undefined, SeqColor_bad(), 14, true);
Ctx_seqLabel(context, "0°", rt.point((origin.x - 16), (origin.y + (side / 2))), undefined, SeqColor_point(), 14, true);
Ctx_seqLabel(context, "0°", rt.point(((origin.x + side) + 16), (origin.y + (side / 2))), undefined, SeqColor_point(), 14, true);
if (((rows > 0) && (rows < IterHeatVisual_n()))) {
let y = (origin.y + (cell * rows));
Ctx_seqLine(context, rt.point((origin.x - 6), y), rt.point(((origin.x + side) + 6), y), SeqColor_marker(), 3);
}
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = IterReadout(rt.text("Reihen mit Wärme", "Rows with heat"), rt.text(("" + rt.int(rows) + (" von 12")), ("" + rt.int(rows) + (" of 12"))), rt.color.ink);
let $__builder1 = IterReadout(rt.text("größter Fehler", "largest error"), (rt.seqNumber(state[1], ((state[1] < 0.1) ? 4 : 1)) + "°"), SeqColor_bad());
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Jacobi-Schritte", "Jacobi steps"), ("" + ("k = ") + rt.int(k)), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(IterHeatVisual_marks()) - 1), true));
let $__builder3 = SeqStatus(((k >= 320) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), IterHeatVisual_status(self, k));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "selection", index);
return $__builder0$3;
}
export function IterHeatVisual_status(self, k) {
if ((k === 0)) {
return rt.text("Alles steht auf 0 Grad. Nur die oberste Reihe hat die heiße Kante als Nachbarn.", "Everything is at 0 degrees. Only the top row has the hot edge as a neighbour.");
}
if ((k < 12)) {
return rt.text("Die gelbe Linie ist die Front. Die Punkte darunter wissen noch nichts von den 80 Grad.", "The yellow line is the front. The points below it do not know about the 80 degrees yet.");
}
if ((k < 80)) {
return rt.text("Jede Reihe hat jetzt etwas Wärme, aber die Werte sind noch weit vom Ziel entfernt.", "Every row has some heat now, but the values are still far from the target.");
}
if ((k < 320)) {
return rt.text("Das Bild ändert sich kaum noch, und trotzdem ist der Fehler noch da. Hier täuscht man sich leicht.", "The picture hardly changes, yet the error is still there. It is easy to be fooled here.");
}
return rt.text("Erst nach einigen Hundert Schritten stimmt es auf ein Hundertstel Grad.", "Only after several hundred steps is it correct to a hundredth of a degree.");
}
export const IterOmegaVisual = rt.struct("IterOmegaVisual", 'view', [{ n: "omega", w: 'State', d: () => 1.0 }], { body: (self) => IterOmegaVisual_body(self) });
export const IterOmegaVisual_mu = rt.lazy(() => Math.cos((Math.PI / 21)));
export const IterOmegaVisual_best = rt.lazy(() => (2 / (1 + Math.sin((Math.PI / 21)))));
export function IterOmegaVisual_steps(w) {
let rho;
if ((w >= IterOmegaVisual_best())) {
rho = (w - 1);
} else {
let half = ((w * IterOmegaVisual_mu()) / 2);
let root = Math.sqrt(Math.max(0, (((half * half) - w) + 1)));
rho = ((half + root) * (half + root));
}
if (!((rho > 0) && (rho < 1))) {
return 10000;
}
return (Math.log(1e-6) / Math.log(rho));
}
export function IterOmegaVisual_body(self) {
let w = self.omega;
let count = IterOmegaVisual_steps(w);
let near = (Math.abs((w - IterOmegaVisual_best())) < 0.0098);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Schrittzahl von SOR in Abhängigkeit von Omega, bei ") + rt.seqNumber(w, 2) + (" sind es ") + rt.seqNumber(rt.roundTo(count, "up"), 0)), ("" + ("Number of SOR steps depending on omega, ") + rt.seqNumber(rt.roundTo(count, "up"), 0) + (" at ") + rt.seqNumber(w, 2))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.97, 2.0, true), new rt.Range(0, 680, true), size, 38);
Ctx_seqAxes(context, scale, [], [0, 200, 400, 600], 0);
$L1: for (const tick of rt.iter([1.0, 1.25, 1.5, 1.75, 2.0])) {

Ctx_seqLabel(context, rt.seqNumber(tick, 2), rt.point(Math.min(SeqScale_x_2(scale, tick), (size.width - 12)), (size.height - 9)));
}
Ctx_seqLabel(context, rt.text("Schritte", "Steps"), rt.point((size.width - 14), 16), rt.unit.trailing);
let curve = rt.paths.empty();
let points = [];
$L2: for (const i of rt.iter(new rt.Range(0, 240, true))) {

let x = (1 + ((0.978 * i) / 240));
(points = rt.seq.append(points, SeqScale_point(scale, x, Math.min(IterOmegaVisual_steps(x), 680))));
}
(curve = rt.paths.lines(curve, points));
rt.ctx.stroke(context, curve, SeqColor_point(), 3);
let spot = SeqScale_point(scale, w, Math.min(count, 680));
Ctx_seqLine(context, rt.point(spot.x, SeqScale_y_2(scale, 0)), spot, SeqColor_marker(), 3);
Ctx_seqDot(context, spot, (near ? SeqColor_good() : SeqColor_marker()), 7, near);
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Schritte, geschätzt", "Steps, estimated")), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.seqNumber(rt.roundTo(count, "up"), 0)), rt.appFont(24, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider("ω", ("ω = " + rt.seqNumber(w, 2, true)), rt.binding(self, "omega"), new rt.Range(1, 1.96, true), 0.01);
let $__builder3 = SeqStatus((near ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (near ? rt.text("Das ist der beste Wert. Zwölfmal weniger Schritte als mit Gauß-Seidel.", "That is the best value. Twelve times fewer steps than with Gauss–Seidel.") : ((w < 1.005) ? rt.text("ω = 1 ist genau Gauß-Seidel. Geh etwas weiter.", "ω = 1 is exactly Gauss–Seidel. Go a little further.") : ((w < IterOmegaVisual_best()) ? rt.text("Noch zu vorsichtig. Ein größeres ω spart weitere Schritte.", "Still too cautious. A larger ω saves more steps.") : rt.text("Jetzt schießt jeder Schritt übers Ziel hinaus. Bei ω = 2 wäre ganz Schluss.", "Now every step overshoots. At ω = 2 it would stop working altogether.")))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "success", near, ((_u, now) => now));
return $__builder0$3;
}
export const IterValleyVisual = rt.struct("IterValleyVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => IterValleyVisual_body(self) });
export const IterValleyVisual_lastSteps = rt.lazy(() => [8, 2]);
export function IterValleyVisual_times(p) {
return IterPoint(((2 * p.x) - (2 * p.y)), (((-2) * p.x) + (4 * p.y)));
}
export function IterValleyVisual_dot(p, q) {
return ((p.x * q.x) + (p.y * q.y));
}
export function IterValleyVisual_path(conjugate, count) {
let x = IterPoint(0, 0); let r = IterPoint(8, (-4));
let p = r;
let points = [x];
$L2: for (const $i1 of rt.iter(new rt.Range(0, Math.max(0, count), false))) {

let ap = IterValleyVisual_times(p);
let old = IterValleyVisual_dot(r, r); let bottom = IterValleyVisual_dot(p, ap);
if (!((old > 1e-18) && (bottom > 1e-18))) {
break $L2;
}
let alpha = (IterValleyVisual_dot(p, r) / bottom);
x = IterPoint((x.x + (alpha * p.x)), (x.y + (alpha * p.y)));
r = IterPoint((r.x - (alpha * ap.x)), (r.y - (alpha * ap.y)));
let beta = (conjugate ? (IterValleyVisual_dot(r, r) / old) : 0);
p = IterPoint((r.x + (beta * p.x)), (r.y + (beta * p.y)));
(points = rt.seq.append(points, x));
}
return points;
}
export function IterValleyVisual_body(self) {
let mode = Math.min(Math.max(self.choice, 0), 1);
let limit = rt.seq.at(IterValleyVisual_lastSteps(), mode);
let points = IterValleyVisual_path((mode === 1), Math.min(self.steps, limit));
let now = rt.seq.at(points, (rt.seq.count(points) - 1));
let error = Math.max(Math.abs((now.x - 6)), Math.abs((now.y - 2)));
let done = (error < 1e-9);
let pick = ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.steps = 0;
}) });
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("steilster Abstieg", "steepest descent"), "CG"], pick);
let $__builder1 = SeqPlot(240, rt.text(("" + ("Tal mit tiefstem Punkt (6, 2), Weg nach ") + rt.int((rt.seq.count(points) - 1)) + (" Schritten bei ") + iterPair(now)), ("" + ("Valley with lowest point (6, 2), path after ") + rt.int((rt.seq.count(points) - 1)) + (" steps at ") + iterPair(now))), ((context, size) => {
let unit = Math.min((size.width / 14.2), (size.height / 10.2));
function place(x, y) {
return rt.point(((size.width / 2) + (unit * (x - 6))), ((size.height / 2) - (unit * (y - 2))));
}
$L1: for (const level of rt.iter([40.0, 20, 10, 5, 1.5])) {

let ellipse = rt.paths.empty();
let radius = Math.sqrt(level);
let ring = rt.seq.map(new rt.Range(0, 72, true), ((i) => {
let angle = (((i / 72) * 2) * Math.PI);
let u = ((radius * Math.cos(angle)) / Math.sqrt(2));
let v = ((radius * Math.sin(angle)) / Math.sqrt(2));
return place(((6 + u) + v), (2 + v));
}));
(ellipse = rt.paths.lines(ellipse, ring));
(ellipse = rt.paths.close(ellipse));
rt.ctx.fill(context, ellipse, rt.alpha(SeqColor_point(), 0.07));
rt.ctx.stroke(context, ellipse, rt.alpha(SeqColor_point(), 0.45), 1.2);
}
let color = ((mode === 1) ? SeqColor_good() : SeqColor_bad());
$L2: for (const i$2 of rt.iter(new rt.Range(1, Math.max(rt.seq.count(points), 1), false))) {
 if (!((i$2 < rt.seq.count(points)))) continue;
Ctx_seqLine(context, place(rt.seq.at(points, (i$2 - 1)).x, rt.seq.at(points, (i$2 - 1)).y), place(rt.seq.at(points, i$2).x, rt.seq.at(points, i$2).y), color, 3);
}
$L3: for (const p of rt.iter(points)) {

Ctx_seqDot(context, place(p.x, p.y), color, 4);
}
Ctx_seqDot(context, place(0, 0), SeqColor_marker(), 6);
Ctx_seqLabel(context, "Start", rt.point((place(0, 0).x + 2), (place(0, 0).y - 16)), undefined, rt.color.ink, 13, true);
Ctx_seqDot(context, place(6, 2), SeqColor_good(), 5, true);
}));
let $__builder2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = IterReadout(rt.text(("" + ("Schritt ") + rt.int((rt.seq.count(points) - 1)) + (" bei")), ("" + ("Step ") + rt.int((rt.seq.count(points) - 1)) + (" at"))), iterPair(now), rt.color.ink);
let $__builder1$2 = IterReadout(rt.text("Fehler", "Error"), rt.seqNumber(error, 4), SeqColor_bad());
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Nächster Schritt", "Next step"), "figure.walk", (self.steps < limit), (() => self.steps = Math.min((self.steps + 1), limit)));
let $__builder1$3 = null;
if ((self.steps > 0)) {
let $__builder2$2 = SeqResetButton((() => self.steps = 0));
let $__builder3 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder4 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), IterValleyVisual_status(self, mode, (rt.seq.count(points) - 1), done));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4);
})), "light", self.steps);
return $__builder0$4;
}
export function IterValleyVisual_status(self, mode, k, done) {
if (done) {
return rt.text("Zwei Schritte, und du stehst genau am tiefsten Punkt.", "Two steps, and you are exactly at the lowest point.");
}
if ((k === 0)) {
return rt.text("Alles auf einer Ellipse liegt gleich hoch. Geh los.", "Everything on one ellipse is at the same height. Start walking.");
}
if ((k === 1)) {
return rt.text("Der erste Schritt ist bei beiden Verfahren gleich: steil bergab bis zum tiefsten Punkt dieser Strecke.", "The first step is the same for both methods: steeply downhill to the lowest point along this line.");
}
if ((k < 8)) {
return rt.text("Rechter Winkel nach rechtem Winkel. Der Weg pendelt quer zum Tal.", "Right angle after right angle. The path swings across the valley.");
}
return rt.text("Acht Schritte und immer noch nicht da. Probiere jetzt CG.", "Eight steps and still not there. Now try CG.");
}
