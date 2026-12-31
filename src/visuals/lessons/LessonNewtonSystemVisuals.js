// Erzeugt mit `npm run port-visuals` aus LessonNewtonSystemVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const NsysPoint = rt.struct("NsysPoint", 'plain', [{ n: "x" }, { n: "y" }]);
export function NsysPoint_moved(self, d, factor = 1) {
return NsysPoint((self.x + (factor * d.x)), (self.y + (factor * d.y)));
}
export function NsysPoint_distance(self, q) {
return Math.hypot((self.x - q.x), (self.y - q.y));
}
export function NsysPoint_norm(self) {
return Math.max(Math.abs(self.x), Math.abs(self.y));
}
export function NsysPoint_isUsable(self) {
return ((Number.isFinite(self.x) && Number.isFinite(self.y)) && (NsysPoint_norm(self) < 1e8));
}
export const NsysMatrix = rt.struct("NsysMatrix", 'plain', [{ n: "a" }, { n: "b" }, { n: "c" }, { n: "d" }]);
export function NsysMatrix_det(self) {
return ((self.a * self.d) - (self.b * self.c));
}
export const NsysSystem = rt.struct("NsysSystem", 'plain', [{ n: "f" }, { n: "j" }]);
export function NsysSystem_step(self, p) {
return NsysSystem_solve(self.j(p), self.f(p));
}
export function NsysSystem_solve(m, v) {
let det = NsysMatrix_det(m);
if (!(Number.isFinite(det) && (Math.abs(det) > 1e-10))) {
return null;
}
let first = (((-v.x) * m.d) + (m.b * v.y));
let second = (((-v.y) * m.a) + (m.c * v.x));
let d = NsysPoint((first / det), (second / det));
return (NsysPoint_isUsable(d) ? d : null);
}
export const NsysSystem_phone = rt.lazy(() => NsysSystem(((p) => {
let u = (p.x - 4); let v = (p.y + 1);
return NsysPoint((((p.x * p.x) + (p.y * p.y)) - 25), (((u * u) + (v * v)) - 16));
}), ((p$2) => NsysMatrix((2 * p$2.x), (2 * p$2.y), (2 * (p$2.x - 4)), (2 * (p$2.y + 1))))));
export const NsysSystem_hyperbola = rt.lazy(() => NsysSystem(((p) => NsysPoint((((p.x * p.x) + (p.y * p.y)) - 5), ((p.x * p.y) - 2))), ((p$2) => NsysMatrix((2 * p$2.x), (2 * p$2.y), p$2.y, p$2.x))));
export const NsysSystem_wild = rt.lazy(() => NsysSystem(((p) => {
let first = ((((p.x * p.x) * p.x) - (((3 * p.x) * p.y) * p.y)) - 1);
let second = ((((3 * p.x) * p.x) * p.y) - ((p.y * p.y) * p.y));
return NsysPoint(first, second);
}), ((p$2) => {
let s = (3 * ((p$2.x * p$2.x) - (p$2.y * p$2.y))); let t = ((6 * p$2.x) * p$2.y);
return NsysMatrix(s, (-t), t, s);
})));
export const NsysMap = rt.struct("NsysMap", 'plain', [{ n: "x" }, { n: "y" }, { n: "size" }]);
export function NsysMap_unit(self) {
let w = (self.size.width / (self.x.upperBound - self.x.lowerBound)); let h = (self.size.height / (self.y.upperBound - self.y.lowerBound));
return Math.min(w, h);
}
export function NsysMap_at(self, p) {
let mx = ((self.x.lowerBound + self.x.upperBound) / 2); let my = ((self.y.lowerBound + self.y.upperBound) / 2);
return rt.point(((self.size.width / 2) + ((p.x - mx) * NsysMap_unit(self))), ((self.size.height / 2) - ((p.y - my) * NsysMap_unit(self))));
}
export function NsysMap_contains(self, p) {
return (rt.seq.contains(self.x, p.x) && rt.seq.contains(self.y, p.y));
}
export function Ctx_nsysCircle(self, map, m, radius, color, width = 2.5) {
let c = NsysMap_at(map, m); let r = (radius * NsysMap_unit(map));
rt.ctx.stroke(self, rt.paths.ellipse(rt.paths.empty(), rt.rect((c.x - r), (c.y - r), (2 * r), (2 * r))), color, width);
}
export function Ctx_nsysMast(self, map, m, name) {
let c = NsysMap_at(map, m);
rt.ctx.fill(self, rt.paths.rounded(rt.paths.empty(), rt.rect((c.x - 9), (c.y - 9), 18, 18), 5), rt.color.navy);
Ctx_seqLabel(self, name, c, undefined, rt.color.white, 12, true);
}
export function Ctx_nsysLine(self, map, n, p, c, color) {
let square = ((n.x * n.x) + (n.y * n.y));
if (!((square > 1e-9))) {
return;
}
let foot = NsysPoint_moved(p, n, (c / square)); let length = Math.sqrt(square);
let along = NsysPoint(((-n.y) / length), (n.x / length));
if (!(NsysPoint_isUsable(foot) && (NsysPoint_norm(foot) < 1e4))) {
return;
}
Ctx_seqLine(self, NsysMap_at(map, NsysPoint_moved(foot, along, (-60))), NsysMap_at(map, NsysPoint_moved(foot, along, 60)), color, 2.5);
}
export function nsysPair(p, digits = 2) {
return (((("(" + rt.seqNumber(p.x, digits)) + rt.text("; ", ", ")) + rt.seqNumber(p.y, digits)) + ")");
}
export function nsysSteps(n) {
return rt.text(((n === 1) ? "1 Schritt" : ("" + rt.int(n) + (" Schritten"))), ((n === 1) ? "1 step" : ("" + rt.int(n) + (" steps"))));
}
export function nsysSnap(value, parts = 10) {
return (rt.round((value * parts)) / parts);
}
export const NsysRow = rt.struct("NsysRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => NsysRow_body(self) });
export function NsysRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(16, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const nsysMastA = rt.lazy(() => NsysPoint(0, 0));
export const nsysMastB = rt.lazy(() => NsysPoint(4, (-1)));
export const nsysMastC = rt.lazy(() => NsysPoint(1, 7));
export const NsysSearchVisual = rt.struct("NsysSearchVisual", 'view', [{ n: "masts", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 6.0 }, { n: "y", w: 'State', d: () => 6.0 }], { body: (self) => NsysSearchVisual_body(self) });
export function NsysSearchVisual_body(self) {
let p = NsysPoint(nsysSnap(self.x), nsysSnap(self.y));
let all = [["A", nsysMastA(), 5], ["B", nsysMastB(), 4], ["C", nsysMastC(), 5]];
let shown = [...rt.iter(rt.seq.prefix(all, ((self.masts === 0) ? 2 : 3)))];
let errors = rt.seq.map(shown, (($0) => (NsysPoint_distance(p, $0[1]) - $0[2])));
let hits = rt.seq.map(errors, (($0$2) => (Math.abs($0$2) < 0.05)));
let found = (!rt.seq.contains(hits, false));
let lower = (p.y < 0);
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("2 Masten", "2 masts"), rt.text("3 Masten", "3 masts")], rt.binding(self, "masts"));
let $__builder1 = SeqPlot(300, rt.text(("" + ("Karte mit Masten und Kreisen, dein Punkt liegt bei ") + nsysPair(p, 1)), ("" + ("Map with masts and circles, your point is at ") + nsysPair(p, 1))), ((context, size) => {
let map = NsysMap(new rt.Range((-5.6), 10, true), new rt.Range((-6), 8.4, true), size);
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(shown))) {
if (!(true)) continue; let i = $i1[0]; let mast = $i1[1];
Ctx_nsysCircle(context, map, mast[1], mast[2], (rt.seq.at(hits, i) ? SeqColor_good() : rt.alpha(SeqColor_point(), 0.75)));
Ctx_seqLine(context, NsysMap_at(map, mast[1]), NsysMap_at(map, p), rt.color.tertiary, 1.5, true);
}
$L3: for (const mast$2 of rt.iter(shown)) {

Ctx_nsysMast(context, map, mast$2[1], mast$2[0]);
}
Ctx_seqDot(context, NsysMap_at(map, p), (found ? SeqColor_good() : SeqColor_marker()), 7, true);
}));
let $__builder2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(shown), (($k4) => $k4), ((i$2) => {
let $__builder0$2 = NsysRow(rt.text(("" + ("bis ") + rt.seq.at(shown, i$2)[0] + (", gemessen ") + rt.seqNumber(rt.seq.at(shown, i$2)[2]) + (" km")), ("" + ("to ") + rt.seq.at(shown, i$2)[0] + (", measured ") + rt.seqNumber(rt.seq.at(shown, i$2)[2]) + (" km"))), (rt.seqNumber(NsysPoint_distance(p, rt.seq.at(shown, i$2)[1]), 2, true) + " km"), (rt.seq.at(hits, i$2) ? rt.color.success : rt.color.ink));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder3 = SeqSlider(rt.text("nach Osten x", "east x"), rt.seqNumber(p.x, 1), rt.binding(self, "x"), new rt.Range((-3), 8, true), 0.1);
let $__builder4 = SeqSlider(rt.text("nach Norden y", "north y"), rt.seqNumber(p.y, 1), rt.binding(self, "y"), new rt.Range((-5.5), 8, true), 0.1);
let $__builder5;
if (found) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, ((self.masts === 1) ? rt.text("Alle drei Entfernungen passen. Nur hier kann das Handy sein.", "All three distances fit. The phone can only be here.") : (lower ? rt.text("Beide Entfernungen passen. Es gibt aber noch eine zweite Stelle, weiter im Norden.", "Both distances fit. But there is a second place, further north.") : rt.text("Beide Entfernungen passen. Es gibt aber noch eine zweite Stelle, weiter im Süden.", "Both distances fit. But there is a second place, further south."))));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if (rt.seq.contains(hits, true)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Ein Teil stimmt schon. Versuche den Rest zu verbessern, ohne das Erreichte zu verlieren.", "Part of it fits. Try to improve the rest without losing what you have."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Noch passt keine Entfernung. Schiebe den gelben Punkt auf beide Kreise zugleich.", "No distance fits yet. Move the yellow point onto both circles at once."));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", found, ((_u, now) => now));
return $__builder0$4;
}
export const NsysPredictVisual = rt.struct("NsysPredictVisual", 'view', [{ n: "dx", w: 'State', d: () => 0.0 }, { n: "dy", w: 'State', d: () => 0.0 }], { body: (self) => NsysPredictVisual_body(self) });
export function NsysPredictVisual_body(self) {
let d = NsysPoint(nsysSnap(self.dx), nsysSnap(self.dy));
let start = NsysPoint(5, 5);
let real = (NsysSystem_phone().f)(NsysPoint_moved(start, d));
let guess = NsysPoint(((25 + (10 * d.x)) + (10 * d.y)), ((21 + (2 * d.x)) + (12 * d.y)));
let gap = ((d.x * d.x) + (d.y * d.y));
let zero = (NsysPoint_norm(guess) < 0.01);
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(150, rt.text(("" + ("Vorhersage ") + nsysPair(guess, 1) + (", wirklich ") + nsysPair(real, 2)), ("" + ("Prediction ") + nsysPair(guess, 1) + (", actual ") + nsysPair(real, 2))), ((context, size) => {
let scale = SeqScale(new rt.Range((-20), 76, true), new rt.Range(0, 1, true), size, 34);
$L2: for (const $i1 of rt.iter(rt.seq.enumerated([[guess.x, real.x, 25.0], [guess.y, real.y, 21.0]]))) {
if (!(true)) continue; let i = $i1[0]; let row = $i1[1];
let line = ((i === 0) ? 42 : 100);
Ctx_seqLabel(context, ((i === 0) ? "f₁" : "f₂"), rt.point(18, line), undefined, rt.color.ink, 15, true);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, (-20)), line), rt.point(SeqScale_x_2(scale, 76), line), rt.alpha(rt.color.tertiary, 0.6), 2);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, row[2]), (line - 8)), rt.point(SeqScale_x_2(scale, row[2]), (line + 8)), rt.color.secondary, 2);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, row[0]), line), rt.point(SeqScale_x_2(scale, row[1]), line), SeqColor_bad(), 6);
Ctx_seqDot(context, rt.point(SeqScale_x_2(scale, row[1]), line), SeqColor_point(), 6);
let g = rt.rect((SeqScale_x_2(scale, row[0]) - 8), (line - 8), 16, 16);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), g), SeqColor_good(), 3);
}
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 0), 18), rt.point(SeqScale_x_2(scale, 0), 124), rt.alpha(SeqColor_good(), 0.7), 2, true);
$L3: for (const t of rt.iter([0, 25, 50, 75])) {

Ctx_seqLabel(context, ("" + rt.int(t)), rt.point(SeqScale_x_2(scale, t), (size.height - 11)));
}
}));
let $__builder1$2 = rt.v.font(rt.v.hstack(undefined, 14, (() => {
let $__builder0$2 = rt.v.color(rt.v.iconLabel(rt.text("Vorhersage", "prediction"), "circle"), rt.color.success);
let $__builder1 = rt.v.color(rt.v.iconLabel(rt.text("wirklich", "actual"), "circle.fill"), rt.color.accentText);
return rt.v.block($__builder0$2, $__builder1);
})), rt.appFont(13, "semibold"));
let $__builder2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$3 = NsysRow(rt.text("Vorhersage F + J d", "Prediction F + J d"), nsysPair(guess, 1), rt.color.success);
let $__builder1$3 = NsysRow(rt.text("wirklich F(p + d)", "actual F(p + d)"), nsysPair(real, 2));
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder3 = SeqSlider(rt.text("Schritt nach Osten d₁", "step east d₁"), rt.seqNumber(d.x, 1), rt.binding(self, "dx"), new rt.Range((-2), 2, true), 0.1);
let $__builder4 = SeqSlider(rt.text("Schritt nach Norden d₂", "step north d₂"), rt.seqNumber(d.y, 1), rt.binding(self, "dy"), new rt.Range((-2), 2, true), 0.1);
let $__builder5 = SeqStatus((zero ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (zero ? rt.text("Beide Vorhersagen sind null. Merk dir diesen Schritt: d = (−0,9; −1,6).", "Both predictions are zero. Remember this step: d = (−0.9, −1.6).") : ((gap < 0.001) ? rt.text("Ohne Schritt stimmt alles überein. Geh erst ein kleines Stück, dann ein großes.", "Without a step everything agrees. Take a small step first, then a large one.") : ((gap < 0.3) ? rt.text(("" + ("Kleiner Schritt, gute Vorhersage: Sie liegt nur um ") + rt.seqNumber(gap) + (" daneben.")), ("" + ("Small step, good prediction: it is off by only ") + rt.seqNumber(gap) + ".")) : rt.text(("" + ("Die Vorhersage liegt jetzt um ") + rt.seqNumber(gap) + (" daneben, und zwar bei beiden Gleichungen.")), ("" + ("The prediction is now off by ") + rt.seqNumber(gap) + (", for both equations.")))))));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", zero, ((_u, now) => now));
return $__builder0$4;
}
export const NsysLinesVisual = rt.struct("NsysLinesVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => NsysLinesVisual_body(self) });
export const NsysLinesVisual_starts = rt.lazy(() => [NsysPoint(5, 5), NsysPoint(0, (-5)), NsysPoint(8, (-1))]);
export const NsysLinesVisual_last = rt.lazy(() => 9);
export function NsysLinesVisual_path(choice) {
let points = [rt.seq.at(NsysLinesVisual_starts(), Math.min(Math.max(choice, 0), (rt.seq.count(NsysLinesVisual_starts()) - 1)))];
let $c1, p; let $c2, d; $L3: while ((rt.seq.count(points) <= NsysLinesVisual_last()) && ($c1 = rt.seq.last(points), true) && $c1 != null && (p = $c1, true) && ($c2 = NsysSystem_step(NsysSystem_phone(), p), true) && $c2 != null && (d = $c2, true)) {

(points = rt.seq.append(points, NsysPoint_moved(p, d)));
}
return points;
}
export function NsysLinesVisual_body(self) {
let points = NsysLinesVisual_path(self.choice);
let k = Math.min(Math.max(self.steps, 0), (rt.seq.count(points) - 1));
let p = rt.seq.at(points, k);
let next = (((k + 1) < rt.seq.count(points)) ? rt.seq.at(points, (k + 1)) : p);
let value = (NsysSystem_phone().f)(p);
let jac = (NsysSystem_phone().j)(p);
let error = Math.max(Math.abs((NsysPoint_distance(p, nsysMastA()) - 5)), Math.abs((NsysPoint_distance(p, nsysMastB()) - 4)));
let done = (error < 0.0005);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(NsysLinesVisual_starts(), (($0) => ("Start " + nsysPair($0, 0)))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.steps = 0;
}) }));
let $__builder1 = SeqPlot(300, rt.text(("" + ("Karte mit zwei Kreisen und zwei Geraden, Punkt nach ") + nsysSteps(k) + (" bei ") + nsysPair(p)), ("" + ("Map with two circles and two lines, point after ") + nsysSteps(k) + (" at ") + nsysPair(p))), ((context, size) => {
let map = NsysMap(new rt.Range((-5.6), 10, true), new rt.Range((-6), 8.4, true), size);
Ctx_nsysCircle(context, map, nsysMastA(), 5, rt.alpha(SeqColor_point(), 0.45));
Ctx_nsysCircle(context, map, nsysMastB(), 4, rt.alpha(rt.color.secondary, 0.45));
if ((!done)) {
Ctx_nsysLine(context, map, NsysPoint(jac.a, jac.b), p, (-value.x), SeqColor_point());
Ctx_nsysLine(context, map, NsysPoint(jac.c, jac.d), p, (-value.y), rt.color.secondary);
}
$L1: for (const old of rt.iter(rt.seq.prefix(points, k))) {
 if (!(NsysMap_contains(map, old))) continue;
Ctx_seqDot(context, NsysMap_at(map, old), rt.color.tertiary, 4);
}
Ctx_nsysMast(context, map, nsysMastA(), "A");
Ctx_nsysMast(context, map, nsysMastB(), "B");
if (((!done) && NsysMap_contains(map, next))) {
Ctx_seqDot(context, NsysMap_at(map, next), SeqColor_good(), 5);
}
if (NsysMap_contains(map, p)) {
Ctx_seqDot(context, NsysMap_at(map, p), (done ? SeqColor_good() : SeqColor_marker()), 7, true);
}
}));
let $__builder2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = NsysRow((rt.text("Punkt nach ", "Point after ") + nsysSteps(k)), nsysPair(p, 4));
let $__builder1$2 = NsysRow(rt.text("Abstand bis A und B", "Distance to A and B"), ((rt.seqNumber(NsysPoint_distance(p, nsysMastA()), 3) + rt.text(" und ", " and ")) + rt.seqNumber(NsysPoint_distance(p, nsysMastB()), 3)), (done ? rt.color.success : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Zum Schnittpunkt springen", "Jump to the intersection"), "arrow.up.right", ((!done) && ((k + 1) < rt.seq.count(points))), (() => self.steps = Math.min((k + 1), (rt.seq.count(points) - 1))));
let $__builder1$3 = null;
if ((k > 0)) {
let $__builder2$2 = SeqResetButton((() => self.steps = 0));
let $__builder3 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder4 = SeqStatus((done ? SeqStatus_Mood.good : (((!NsysLinesVisual_map(self, p)) || (!NsysLinesVisual_map(self, next))) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), (done ? rt.text(("" + ("Nach ") + nsysSteps(k) + (" stimmen beide Entfernungen auf einen halben Meter genau.")), ("" + ("After ") + nsysSteps(k) + (" both distances are correct to half a metre."))) : ((!NsysLinesVisual_map(self, p)) ? rt.text("Der Punkt liegt weit draußen, außerhalb der Karte. Spring weiter, das Verfahren kommt zurück.", "The point is far out, off the map. Keep jumping, the method comes back.") : ((!NsysLinesVisual_map(self, next)) ? rt.text(("" + ("Die Geraden sind fast parallel. Ihr Schnittpunkt liegt außerhalb der Karte, bei ") + nsysPair(next, 1) + "."), ("" + ("The lines are almost parallel. They meet off the map, at ") + nsysPair(next, 1) + ".")) : ((k === 0) ? rt.text("Jeder Kreis hat eine Gerade als Ersatz bekommen. Wo landet der nächste Punkt?", "Each circle has been replaced by a line. Where will the next point land?") : rt.text("Neuer Punkt, neue Geraden. Sie liegen jetzt dichter an ihren Kreisen.", "New point, new lines. They are now closer to their circles."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4);
})), "light", self.steps);
return $__builder0$4;
}
export function NsysLinesVisual_map(self, p) {
return (rt.seq.contains(new rt.Range((-5.6), 10, true), p.x) && rt.seq.contains(new rt.Range((-6), 8.4, true), p.y));
}
export const NsysBasinsVisual = rt.struct("NsysBasinsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 2.5 }, { n: "y", w: 'State', d: () => 0.5 }], { body: (self) => NsysBasinsVisual_body(self) });
export const NsysBasinsVisual_cells = rt.lazy(() => 60);
export const NsysBasinsVisual_half = rt.lazy(() => 3.0);
export const NsysBasinsVisual_systems = rt.lazy(() => [NsysSystem_hyperbola(), NsysSystem_wild()]);
export const NsysBasinsVisual_solutions = rt.lazy(() => [[NsysPoint(2, 1), NsysPoint(1, 2), NsysPoint((-2), (-1)), NsysPoint((-1), (-2))], [NsysPoint(1, 0), NsysPoint((-0.5), Math.sqrt(0.75)), NsysPoint((-0.5), (-Math.sqrt(0.75)))]]);
export function NsysBasinsVisual_path(system, start) {
let points = [start];
$L2: for (const $i1 of rt.iter(new rt.Range(0, 60, false))) {

let $c3, p; if (!(($c3 = rt.seq.last(points), true) && $c3 != null && (p = $c3, true))) {
break $L2;
}
if ((NsysPoint_norm(system.f(p)) < 1e-8)) {
return [points, true];
}
let $c4, d; if (!(($c4 = NsysSystem_step(system, p), true) && $c4 != null && (d = $c4, true))) {
return [points, false];
}
(points = rt.seq.append(points, NsysPoint_moved(p, d)));
}
return [points, false];
}
export function NsysBasinsVisual_target(index, start) {
let run = NsysBasinsVisual_path(rt.seq.at(NsysBasinsVisual_systems(), index), start);
let $c1, end; if (!(run[1] && ($c1 = rt.seq.last(run[0]), true) && $c1 != null && (end = $c1, true))) {
return (-1);
}
return (rt.seq.firstIndexWhere(rt.seq.at(NsysBasinsVisual_solutions(), index), (($0) => (NsysPoint_distance($0, end) < 0.01))) ?? (-1));
}
export const NsysBasinsVisual_grids = rt.lazy(() => rt.seq.map(rt.seq.indices(NsysBasinsVisual_systems()), ((index) => rt.seq.map(new rt.Range(0, (NsysBasinsVisual_cells() * NsysBasinsVisual_cells()), false), ((cell) => {
let h = ((2 * NsysBasinsVisual_half()) / NsysBasinsVisual_cells());
return NsysBasinsVisual_target(index, NsysPoint(((-NsysBasinsVisual_half()) + (((cell % NsysBasinsVisual_cells()) + 0.5) * h)), ((-NsysBasinsVisual_half()) + ((Math.trunc(cell / NsysBasinsVisual_cells()) + 0.5) * h))));
})))));
export function NsysBasinsVisual_body(self) {
let index = Math.min(Math.max(self.choice, 0), (rt.seq.count(NsysBasinsVisual_systems()) - 1));
let start = NsysPoint(nsysSnap(self.x), nsysSnap(self.y));
let run = NsysBasinsVisual_path(rt.seq.at(NsysBasinsVisual_systems(), index), start);
let mine = NsysBasinsVisual_target(index, start);
let grid = rt.seq.at(NsysBasinsVisual_grids(), index);
let solutions = rt.seq.at(NsysBasinsVisual_solutions(), index);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Kreis und Hyperbel", "Circle and hyperbola"), rt.text("Wilderes System", "Wilder system")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(300, rt.text("Karte der Startpunkte, grün sind alle mit demselben Ziel wie deiner", "Map of starting points, green are all with the same target as yours"), ((context, size) => {
let map = NsysMap(new rt.Range((-NsysBasinsVisual_half()), NsysBasinsVisual_half(), true), new rt.Range((-NsysBasinsVisual_half()), NsysBasinsVisual_half(), true), size);
let h = ((2 * NsysBasinsVisual_half()) / NsysBasinsVisual_cells()); let side = (h * NsysMap_unit(map));
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(grid))) {
if (!(true)) continue; let cell = $i1[0]; let goal = $i1[1];
let corner = NsysMap_at(map, NsysPoint(((-NsysBasinsVisual_half()) + ((cell % NsysBasinsVisual_cells()) * h)), ((-NsysBasinsVisual_half()) + ((Math.trunc(cell / NsysBasinsVisual_cells()) + 1) * h))));
let color = ((goal < 0) ? rt.alpha(SeqColor_bad(), 0.55) : ((goal === mine) ? rt.alpha(SeqColor_good(), 0.4) : rt.alpha(rt.color.tertiary, (((goal % 2) === 0) ? 0.12 : 0.28))));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(corner.x, corner.y, side, side)), color);
}
$L4: for (const $i3 of rt.iter(rt.seq.zip(run[0], rt.seq.dropFirst(run[0])))) {
if (!(true)) continue; let a = $i3[0]; let b = $i3[1];
let from = NsysMap_at(map, a); let to = NsysMap_at(map, b);
Ctx_seqLine(context, from, to, rt.alpha(rt.color.ink, 0.7), 1.5);
}
$L6: for (const $i5 of rt.iter(rt.seq.enumerated(solutions))) {
if (!(true)) continue; let i = $i5[0]; let s = $i5[1];
Ctx_seqDot(context, NsysMap_at(map, s), ((i === mine) ? SeqColor_good() : SeqColor_point()), 6, (i === mine));
}
Ctx_seqDot(context, NsysMap_at(map, start), SeqColor_marker(), 7);
}));
let $__builder2 = NsysRow(rt.text("Lösungen", "Solutions"), ((index === 0) ? "(2, 1), (1, 2), (−2, −1), (−1, −2)" : rt.text("eine rechts, zwei links", "one right, two left")));
let $__builder3 = SeqSlider("Start x", rt.seqNumber(start.x, 1), rt.binding(self, "x"), new rt.Range((-3), 3, true), 0.1);
let $__builder4 = SeqSlider("Start y", rt.seqNumber(start.y, 1), rt.binding(self, "y"), new rt.Range((-3), 3, true), 0.1);
let $__builder5;
if (((mine >= 0) && (mine < rt.seq.count(solutions)))) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Von ") + nsysPair(start, 1) + (" aus endet Newton nach ") + nsysSteps((rt.seq.count(run[0]) - 1)) + (" bei ") + nsysPair(rt.seq.at(solutions, mine)) + (". Alle grünen Startpunkte haben dasselbe Ziel.")), ("" + ("From ") + nsysPair(start, 1) + (" Newton ends at ") + nsysPair(rt.seq.at(solutions, mine)) + (" after ") + nsysSteps((rt.seq.count(run[0]) - 1)) + (". All green starting points share this target."))));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, ((index === 0) ? rt.text(("" + ("Bei ") + nsysPair(start, 1) + (" gibt es keinen Newton-Schritt: Die Jacobi-Matrix ist singulär, die beiden Geraden haben keinen eindeutigen Schnittpunkt.")), ("" + ("At ") + nsysPair(start, 1) + (" there is no Newton step: the Jacobian is singular, the two lines have no unique intersection."))) : rt.text(("" + ("Von ") + nsysPair(start, 1) + (" aus kommt Newton nirgends an, die Jacobi-Matrix ist dort nicht invertierbar.")), ("" + ("From ") + nsysPair(start, 1) + (" Newton gets nowhere, the Jacobian is not invertible there.")))));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", mine);
return $__builder0$2;
}
export const NsysDampedVisual = rt.struct("NsysDampedVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "part", w: 'State', d: () => 1.0 }], { body: (self) => NsysDampedVisual_body(self) });
export const NsysDampedVisual_Item = rt.struct("NsysDampedVisual_Item", 'plain', [{ n: "start" }, { n: "top" }, { n: "ticks" }]);
export const NsysDampedVisual_items = rt.lazy(() => [NsysDampedVisual_Item(NsysPoint(1, 0), 9, [0, 4, 8]), NsysDampedVisual_Item(NsysPoint((-1), 0.5), 40, [0, 20, 40]), NsysDampedVisual_Item(NsysPoint(3, 1), 6, [0, 2, 4, 6])]);
export function NsysDampedVisual_body(self) {
let item = rt.seq.at(NsysDampedVisual_items(), Math.min(Math.max(self.choice, 0), (rt.seq.count(NsysDampedVisual_items()) - 1)));
let system = NsysSystem_hyperbola();
let d = (NsysSystem_step(system, item.start) ?? NsysPoint(0, 0));
let lambda = nsysSnap(self.part, 16);
let before = NsysPoint_norm(system.f(item.start));
let p = NsysPoint_moved(item.start, d, lambda);
let now = NsysPoint_norm(system.f(p));
let better = (now < (before - 1e-9));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(NsysDampedVisual_items(), (($0) => ("Start " + nsysPair($0.start, 1)))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.part = 1;
}) }));
let $__builder1 = SeqPlot(210, rt.text(("" + ("Fehler in den Gleichungen entlang des Schritts, bei λ = ") + rt.seqNumber(lambda, 4) + (" ist er ") + rt.seqNumber(now)), ("" + ("Error in the equations along the step, at λ = ") + rt.seqNumber(lambda, 4) + (" it is ") + rt.seqNumber(now))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1.03, true), new rt.Range(0, item.top, true), size, undefined, 32);
Ctx_seqAxes(context, scale, [], item.ticks, 0);
$L1: for (const t of rt.iter([0, 0.25, 0.5, 0.75, 1])) {

Ctx_seqLabel(context, rt.seqNumber(t), rt.point(SeqScale_x_2(scale, t), (size.height - 9)));
}
let y0 = SeqScale_y_2(scale, before);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, y0, ((size.width - scale.left) - 8), (SeqScale_y_2(scale, 0) - y0))), rt.alpha(SeqColor_good(), 0.14));
Ctx_seqLine(context, rt.point(scale.left, y0), rt.point((size.width - 8), y0), SeqColor_good(), 1.5, true);
let curve = rt.paths.empty();
$L2: for (const i of rt.iter(new rt.Range(0, 128, true))) {

let t$2 = (i / 128);
let q = SeqScale_point(scale, t$2, Math.min(item.top, NsysPoint_norm(system.f(NsysPoint_moved(item.start, d, t$2)))));
if ((i === 0)) {
(curve = rt.paths.move(curve, q));
} else {
(curve = rt.paths.line(curve, q));
}
}
rt.ctx.stroke(context, curve, SeqColor_point(), 2.5);
Ctx_seqLabel(context, rt.text(("" + ("vorher ") + rt.seqNumber(before)), ("" + ("before ") + rt.seqNumber(before))), rt.point((scale.left + 18), (y0 - 9)), rt.unit.leading, SeqColor_good(), 12, true);
Ctx_seqDot(context, SeqScale_point(scale, lambda, Math.min(item.top, now)), (better ? SeqColor_good() : ((lambda === 0) ? SeqColor_marker() : SeqColor_bad())), 7, true);
}));
let $__builder2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = NsysRow(rt.text("Neuer Punkt", "New point"), nsysPair(p, 3));
let $__builder1$2 = NsysRow(rt.text("Größter Fehler ‖F‖∞", "Largest error ‖F‖∞"), rt.seqNumber(now, 3), (better ? rt.color.success : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Anteil λ am Schritt", "Fraction λ of the step"), ("λ = " + rt.seqNumber(lambda, 4)), rt.binding(self, "part"), new rt.Range(0, 1, true), 0.0625);
let $__builder4 = SeqStatus((better ? SeqStatus_Mood.good : ((lambda === 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), ((lambda === 0) ? rt.text("Mit λ = 0 bleibst du stehen. Geh ein kleines Stück los.", "With λ = 0 you stay put. Take a small step.") : (better ? rt.text("Besser als vorher: Der Punkt liegt im grünen Bereich.", "Better than before: the point lies in the green area.") : rt.text("Zu weit. Die Gleichungen sind schlechter erfüllt als am Start.", "Too far. The equations are satisfied less well than at the start."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", better, ((_u, on) => on));
return $__builder0$3;
}
export const NsysRaceVisual = rt.struct("NsysRaceVisual", 'view', [{ n: "digits", w: 'State', d: () => 2.0 }], { body: (self) => NsysRaceVisual_body(self) });
export function NsysRaceVisual_errors(kind) {
let system = NsysSystem_phone(); let goal = NsysPoint(4, 3);
let p = NsysPoint(5, 5); let m = system.j(p);
let list = [];
$L2: for (const $i1 of rt.iter(new rt.Range(0, 24, true))) {

(list = rt.seq.append(list, NsysPoint_norm(NsysPoint((p.x - goal.x), (p.y - goal.y)))));
if ((kind === 0)) {
m = system.j(p);
}
let $c3, d; if (!(($c3 = NsysSystem_solve(m, system.f(p)), true) && $c3 != null && (d = $c3, true))) {
break $L2;
}
p = NsysPoint_moved(p, d);
let square = ((d.x * d.x) + (d.y * d.y));
if (!((square > 1e-26))) {
break $L2;
}
if ((kind === 1)) {
let f = system.f(p);
m = NsysMatrix((m.a + ((f.x * d.x) / square)), (m.b + ((f.x * d.y) / square)), (m.c + ((f.y * d.x) / square)), (m.d + ((f.y * d.y) / square)));
}
}
return list;
}
export const NsysRaceVisual_runs = rt.lazy(() => [NsysRaceVisual_errors(0), NsysRaceVisual_errors(1), NsysRaceVisual_errors(2)]);
export function NsysRaceVisual_body(self) {
let n = Math.min(Math.max(Math.trunc(rt.round(self.digits)), 1), 8);
let goal = Math.pow(10, (-n));
let needed = rt.seq.map(NsysRaceVisual_runs(), ((run) => (rt.seq.firstIndexWhere(run, (($0) => ($0 <= goal))) ?? rt.seq.count(run))));
let names = ["Newton", "Broyden", rt.text("vereinfacht", "simplified")];
let colors = [SeqColor_point(), SeqColor_good(), rt.color.secondary];
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text("Fehler nach jedem Schritt für drei Verfahren", "Error after each step for three methods"), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.4), 21, true), new rt.Range((-9.5), 1, true), size, 42);
$L1: for (const k of rt.iter([0, (-2), (-4), (-6), (-8)])) {

let y = SeqScale_y_2(scale, k);
Ctx_seqLine(context, rt.point(scale.left, y), rt.point((size.width - 8), y), rt.alpha(rt.color.tertiary, 0.25), 1);
Ctx_seqLabel(context, ((k === 0) ? "1" : ("10" + rt.seq.at(["⁻²", "⁻⁴", "⁻⁶", "⁻⁸"], (Math.trunc((-k) / 2) - 1)))), rt.point((scale.left - 6), y), rt.unit.trailing);
}
$L2: for (const k$2 of rt.iter([0, 5, 10, 15, 20])) {

Ctx_seqLabel(context, ("" + rt.int(k$2)), rt.point(SeqScale_x_2(scale, k$2), (size.height - 9)));
}
Ctx_seqLine(context, rt.point(scale.left, SeqScale_y_2(scale, (-n))), rt.point((size.width - 8), SeqScale_y_2(scale, (-n))), SeqColor_marker(), 4);
$L3: for (const i of rt.iter([2, 1, 0])) {

let line = rt.paths.empty(); let last = null;
$L5: for (const $i4 of rt.iter(rt.seq.enumerated(rt.seq.at(NsysRaceVisual_runs(), i)))) {
if (!(true)) continue; let k$3 = $i4[0]; let e = $i4[1]; if (!((k$3 <= 21))) continue;
let value = Math.max((-9.5), Math.log10(Math.max(e, 1e-16)));
let q = SeqScale_point(scale, k$3, value);
if (rt.eq(last, null)) {
(line = rt.paths.move(line, q));
} else {
(line = rt.paths.line(line, q));
}
last = q;
if ((value > (-9.5))) {
Ctx_seqDot(context, q, rt.seq.at(colors, i), ((k$3 === rt.seq.at(needed, i)) ? 5.5 : 3.5), (k$3 === rt.seq.at(needed, i)));
}
if ((value <= (-9.5))) {
break $L5;
}
}
rt.ctx.stroke(context, line, rt.alpha(rt.seq.at(colors, i), 0.7), 2);
}
}));
let $__builder1 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(names), (($k6) => $k6), ((i$2) => {
let matrices = ((i$2 === 0) ? rt.seq.at(needed, i$2) : 1);
let $__builder0$2 = NsysRow(rt.seq.at(names, i$2), rt.text(("" + rt.int(rt.seq.at(needed, i$2)) + (" Schritte, ") + rt.int(matrices) + ("-mal J")), ("" + rt.int(rt.seq.at(needed, i$2)) + (" steps, J ") + rt.int(matrices) + ("×"))), ((i$2 === 2) ? rt.color.ink : ((i$2 === 0) ? rt.color.accentText : rt.color.success)));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder2 = SeqSlider(rt.text("Verlangte Genauigkeit", "Required accuracy"), rt.seqNumber(goal, 8), rt.binding(self, "digits"), new rt.Range(1, 8, true));
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, ((n <= 2) ? rt.text("Für eine grobe Antwort sind alle drei nah beieinander. Verlange mehr Stellen.", "For a rough answer all three are close. Ask for more digits.") : ((n < 6) ? rt.text("Das vereinfachte Verfahren fällt zurück. Dafür stellt es J nur einmal auf.", "The simplified method falls behind. But it sets up J only once.") : rt.text(("" + ("Newton braucht ") + rt.int(rt.seq.at(needed, 0)) + (" Schritte, das vereinfachte Verfahren ") + rt.int(rt.seq.at(needed, 2)) + (". Broyden bleibt nah an Newton und braucht trotzdem nur eine Jacobi-Matrix.")), ("" + ("Newton needs ") + rt.int(rt.seq.at(needed, 0)) + (" steps, the simplified method ") + rt.int(rt.seq.at(needed, 2)) + (". Broyden stays close to Newton and still needs only one Jacobian."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", n);
return $__builder0$4;
}
export const NsysLeastVisual = rt.struct("NsysLeastVisual", 'view', [{ n: "x", w: 'State', d: () => 4.0 }, { n: "y", w: 'State', d: () => 3.0 }], { body: (self) => NsysLeastVisual_body(self) });
export function NsysLeastVisual_body(self) {
let p = NsysPoint(nsysSnap(self.x, 20), nsysSnap(self.y, 20));
let all = [["A", nsysMastA(), 5.4, NsysPoint(5.36, 1.75)], ["B", nsysMastB(), 3.6, NsysPoint(2.95, 2.62)], ["C", nsysMastC(), 5.3, NsysPoint(5.62, 4.02)]];
let rest = rt.seq.map(all, (($0) => ($0[2] - NsysPoint_distance(p, $0[1]))));
let sum = rt.seq.reduce(rest, 0, (($0$2, $1) => ($0$2 + ($1 * $1))));
let found = (sum < 0.0905);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(290, rt.text(("" + ("Ausschnitt mit drei Kreisbögen, dein Punkt liegt bei ") + nsysPair(p)), ("" + ("Detail with three arcs, your point is at ") + nsysPair(p))), ((context, size) => {
let map = NsysMap(new rt.Range(2.7, 6.1, true), new rt.Range(1.4, 4.5, true), size);
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(all))) {
if (!(true)) continue; let i = $i1[0]; let mast = $i1[1];
Ctx_nsysCircle(context, map, mast[1], mast[2], rt.alpha(SeqColor_point(), 0.7));
Ctx_seqLabel(context, mast[0], NsysMap_at(map, mast[3]), undefined, SeqColor_point(), 15, true);
let distance = Math.max(NsysPoint_distance(p, mast[1]), 1e-6);
let foot = NsysPoint_moved(p, NsysPoint(((p.x - mast[1].x) / distance), ((p.y - mast[1].y) / distance)), rt.seq.at(rest, i));
Ctx_seqLine(context, NsysMap_at(map, p), NsysMap_at(map, foot), SeqColor_bad(), 4);
}
Ctx_seqDot(context, NsysMap_at(map, p), (found ? SeqColor_good() : SeqColor_marker()), 7, true);
}));
let $__builder1$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = NsysRow(rt.text("Residuen A, B, C", "Residuals A, B, C"), rt.seq.joined(rt.seq.map(rest, (($0$3) => rt.seqNumber($0$3, 2, true))), rt.text("; ", ", ")));
let $__builder1 = NsysRow(rt.text("Summe der Quadrate S", "Sum of squares S"), rt.seqNumber(sum, 4, true), (found ? rt.color.success : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("nach Osten x", "east x"), rt.seqNumber(p.x, 2, true), rt.binding(self, "x"), new rt.Range(3, 6, true), 0.05);
let $__builder3 = SeqSlider(rt.text("nach Norden y", "north y"), rt.seqNumber(p.y, 2, true), rt.binding(self, "y"), new rt.Range(1.5, 4.4, true), 0.05);
let $__builder4 = SeqStatus((found ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (found ? rt.text("Tiefer geht es mit diesen Reglern kaum. Trotzdem bleiben drei orange Reste, kein Punkt liegt auf allen Kreisen.", "It hardly gets lower with these sliders. Three orange gaps remain, no point lies on all circles.") : ((sum < 0.15) ? rt.text("Schon nah am besten Punkt. Drücke S unter 0,09.", "Close to the best point. Push S down to 0.09.") : rt.text("Die orangen Stücke zeigen, wie weit jeder Kreis entfernt ist. Mach S so klein wie möglich.", "The orange pieces show how far each circle is. Make S as small as possible."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "success", found, ((_u, now) => now));
return $__builder0$3;
}
