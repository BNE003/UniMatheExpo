// Erzeugt mit `npm run port-visuals` aus LessonSubspaceVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const SspPlane = rt.struct("SspPlane", 'plain', [{ n: "size" }, { n: "unit" }, { n: "origin" }]);
export function SspPlane_at(self, p) {
return rt.point((self.origin.x + (self.unit * p[0])), (self.origin.y - (self.unit * p[1])));
}
export function SspPlane_axes(self, context, step = 1) {
let grey = rt.alpha(rt.color.tertiary, 0.7);
Ctx_seqLine(context, rt.point(0, self.origin.y), rt.point(self.size.width, self.origin.y), grey, 1.2);
Ctx_seqLine(context, rt.point(self.origin.x, 0), rt.point(self.origin.x, self.size.height), grey, 1.2);
$L1: for (const k of rt.iter(rt.seq.stride((-20), 20, step, true))) {
 if (!((k !== 0))) continue;
let px = SspPlane_at(self, [k, 0]); let py = SspPlane_at(self, [0, k]);
if ((px.x > 8) && (px.x < (self.size.width - 8))) {
Ctx_seqLabel(context, rt.seqNumber(k), rt.point(px.x, (px.y + 9)), undefined, undefined, 9);
}
if ((py.y > 8) && (py.y < (self.size.height - 8))) {
Ctx_seqLabel(context, rt.seqNumber(k), rt.point((py.x - 6), py.y), rt.unit.trailing, undefined, 9);
}
}
}
export function SspPlane_line(self, context, p, d, color, width = 3, dashed = false) {
let far = 30.0;
Ctx_seqLine(context, SspPlane_at(self, [(p[0] - (far * d[0])), (p[1] - (far * d[1]))]), SspPlane_at(self, [(p[0] + (far * d[0])), (p[1] + (far * d[1]))]), color, width, dashed);
}
export function SspPlane_arrow(self, context, a = [0, 0], b, color, width = 3) {
sspArrow(context, SspPlane_at(self, a), SspPlane_at(self, b), color, width);
}
export function SspPlane_tag(self, context, text, p, color) {
let tip = SspPlane_at(self, p);
let x = (tip.x + ((p[0] >= 0) ? 13 : (-13))); let y = (tip.y + ((p[1] >= 0) ? (-12) : 13));
Ctx_seqLabel(context, text, rt.point(Math.min((self.size.width - 20), Math.max(20, x)), Math.min((self.size.height - 10), Math.max(10, y))), undefined, color, 14, true);
}
export function sspArrow(context, a, b, color, width = 3) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 3))) {
return Ctx_seqDot(context, b, color, 4);
}
let ex = (dx / length); let ey = (dy / length);
let head = Math.min(11, (length * 0.6));
let base = rt.point((b.x - (head * ex)), (b.y - (head * ey)));
Ctx_seqLine(context, a, base, color, width);
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, b));
(tip = rt.paths.line(tip, rt.point((base.x - ((ey * head) * 0.5)), (base.y + ((ex * head) * 0.5)))));
(tip = rt.paths.line(tip, rt.point((base.x + ((ey * head) * 0.5)), (base.y - ((ex * head) * 0.5)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(context, tip, color);
}
export function sspTuple(values) {
let whole = rt.seq.every(values, (($0) => ($0 === rt.round($0))));
let separator = (whole ? ", " : rt.text("; ", ", "));
return (("(" + rt.seq.joined(rt.seq.map(values, (($0$2) => rt.seqNumber($0$2, 2))), separator)) + ")");
}
export function sspFactor(value) {
return ((value < 0) ? (("(" + rt.seqNumber(value)) + ")") : rt.seqNumber(value));
}
export const SspPipesVisual = rt.struct("SspPipesVisual", 'view', [{ n: "plant", w: 'State', d: () => 0 }, { n: "action", w: 'State', d: () => 0 }], { body: (self) => SspPipesVisual_body(self) });
export const SspPipesVisual_Plant = rt.struct("SspPipesVisual_Plant", 'plain', [{ n: "title" }, { n: "rule" }, { n: "a" }, { n: "b" }, { n: "allows" }]);
export function SspPipesVisual_plants() {
return [SspPipesVisual_Plant(rt.text("dicht", "tight"), rt.text("Regel: x + y = z", "Rule: x + y = z"), [2, 3, 5], [4, (-1), 3], (($0) => ((rt.seq.at($0, 0) + rt.seq.at($0, 1)) === rt.seq.at($0, 2)))), SspPipesVisual_Plant(rt.text("Leck", "leak"), rt.text("Regel: x + y = z + 1, ein Liter geht verloren", "Rule: x + y = z + 1, one litre is lost"), [2, 3, 4], [4, 1, 4], (($0$2) => ((rt.seq.at($0$2, 0) + rt.seq.at($0$2, 1)) === (rt.seq.at($0$2, 2) + 1)))), SspPipesVisual_Plant(rt.text("Ventile", "valves"), rt.text("Regel: x + y = z, dazu x ≥ 0 und y ≥ 0", "Rule: x + y = z, and x ≥ 0 and y ≥ 0"), [2, 3, 5], [4, 1, 5], (($0$3) => ((((rt.seq.at($0$3, 0) + rt.seq.at($0$3, 1)) === rt.seq.at($0$3, 2)) && (rt.seq.at($0$3, 0) >= 0)) && (rt.seq.at($0$3, 1) >= 0)))), SspPipesVisual_Plant(rt.text("Umschalter", "switch"), rt.text("Regel: x + y = z, dazu x = 0 oder y = 0", "Rule: x + y = z, and x = 0 or y = 0"), [2, 0, 2], [0, 3, 3], (($0$4) => (((rt.seq.at($0$4, 0) + rt.seq.at($0$4, 1)) === rt.seq.at($0$4, 2)) && ((rt.seq.at($0$4, 0) * rt.seq.at($0$4, 1)) === 0))))];
}
export const SspPipesVisual_actions = rt.lazy(() => ["a + b", "2 · a", "(−1) · a", "0 · a"]);
export function SspPipesVisual_result(self) {
let item = rt.seq.at(SspPipesVisual_plants(), self.plant);
return rt.seq.map(new rt.Range(0, 3, false), ((i) => {
$W2: { const $s1 = self.action;
if (rt.eq(0, $s1)) {
return (rt.seq.at(item.a, i) + rt.seq.at(item.b, i));
break $W2; }
if (rt.eq(1, $s1)) {
return (2 * rt.seq.at(item.a, i));
break $W2; }
if (rt.eq(2, $s1)) {
return ((rt.seq.at(item.a, i) === 0) ? 0 : (-rt.seq.at(item.a, i)));
break $W2; }
{
return 0;
break $W2; }
}
}));
}
export function SspPipesVisual_body(self) {
let item = rt.seq.at(SspPipesVisual_plants(), self.plant);
let state = SspPipesVisual_result(self);
let possible = item.allows(state);
let tint = (possible ? SeqColor_good() : SeqColor_bad());
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SspPipesVisual_plants(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "plant"));
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(item.rule), rt.appFont(14, "semibold")), rt.color.secondary), false, true);
let $__builder2 = rt.v.color(rt.v.font(rt.v.hstack(undefined, 14, (() => {
let $__builder0$2 = rt.v.text(("a = " + sspTuple([rt.seq.at(item.a, 0), rt.seq.at(item.a, 1), rt.seq.at(item.a, 2)])));
let $__builder1$2 = rt.v.text(("b = " + sspTuple([rt.seq.at(item.b, 0), rt.seq.at(item.b, 1), rt.seq.at(item.b, 2)])));
return rt.v.block($__builder0$2, $__builder1$2);
})), rt.appFont(15, "bold")), rt.color.ink);
let $__builder3 = SeqPlot(176, rt.text(("" + ("Rohrknoten mit den Durchflüssen x ") + rt.seqNumber(rt.seq.at(state, 0)) + (", y ") + rt.seqNumber(rt.seq.at(state, 1)) + (" und z ") + rt.seqNumber(rt.seq.at(state, 2))), ("" + ("Pipe junction with flows x ") + rt.seqNumber(rt.seq.at(state, 0)) + (", y ") + rt.seqNumber(rt.seq.at(state, 1)) + (" and z ") + rt.seqNumber(rt.seq.at(state, 2)))), ((context, size) => {
let knot = rt.point((size.width * 0.5), (size.height * 0.5));
let ends = [rt.point(10, 34), rt.point(10, (size.height - 34)), rt.point((size.width - 10), knot.y)];
$L3: for (const $i2 of rt.iter(rt.seq.enumerated(ends))) {
if (!(true)) continue; let i = $i2[0]; let end = $i2[1];
Ctx_seqLine(context, end, knot, rt.alpha(rt.color.tertiary, 0.35), 28);
let forward = ((i < 2) ? [end, knot] : [knot, end]);
let from = ((rt.seq.at(state, i) >= 0) ? forward[0] : forward[1]); let to = ((rt.seq.at(state, i) >= 0) ? forward[1] : forward[0]);
if (!rt.eq(rt.seq.at(state, i), 0)) {
let start = rt.point((from.x + (0.3 * (to.x - from.x))), (from.y + (0.3 * (to.y - from.y))));
let stop = rt.point((from.x + (0.72 * (to.x - from.x))), (from.y + (0.72 * (to.y - from.y))));
sspArrow(context, start, stop, SeqColor_point(), 5);
}
let name = rt.seq.at(["x", "y", "z"], i);
let spot = rt.seq.at([rt.point(96, 24), rt.point(96, (size.height - 24)), rt.point((size.width - 62), (knot.y - 30))], i);
Ctx_seqLabel(context, ((name + " = ") + rt.seqNumber(rt.seq.at(state, i))), spot, undefined, rt.color.ink, 17, true);
}
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((knot.x - 19), (knot.y - 19), 38, 38)), tint);
Ctx_seqLabel(context, (possible ? "✓" : "!"), knot, undefined, rt.color.white, 19, true);
if ((self.plant === 1)) {
let drop = rt.point((knot.x + 2), (knot.y + 36));
Ctx_seqLine(context, rt.point((knot.x + 2), (knot.y + 23)), drop, SeqColor_bad(), 3, true);
Ctx_seqLabel(context, rt.text("Leck: 1", "leak: 1"), rt.point(drop.x, (drop.y + 12)), undefined, SeqColor_bad(), 13, true);
}
}));
let $__builder4 = SeqChips(SspPipesVisual_actions(), rt.binding(self, "action"));
let $__builder5 = SeqStatus((possible ? SeqStatus_Mood.good : SeqStatus_Mood.bad), ((((rt.seq.at(SspPipesVisual_actions(), self.action) + " = ") + sspTuple([rt.seq.at(state, 0), rt.seq.at(state, 1), rt.seq.at(state, 2)])) + ". ") + SspPipesVisual_comment(self, possible)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", ((self.plant * 10) + self.action));
return $__builder0$3;
}
export function SspPipesVisual_comment(self, possible) {
$W2: { const $s1 = [self.plant, self.action];
if (rt.eq(0, $s1[0]) && rt.eq(0, $s1[1]) || rt.eq(0, $s1[0]) && rt.eq(1, $s1[1])) {
return rt.text("Die Bilanz stimmt wieder, dieser Zustand ist möglich.", "The balance holds again, this state is possible.");
break $W2; }
if (rt.eq(0, $s1[0]) && rt.eq(2, $s1[1])) {
return rt.text("Alles fließt rückwärts, und die Bilanz stimmt immer noch.", "Everything flows backwards and the balance still holds.");
break $W2; }
if (rt.eq(0, $s1[0])) {
return rt.text("Alles steht still. Auch das ist möglich.", "Nothing moves. That is possible too.");
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(0, $s1[1])) {
return rt.text("Hinein 10, hinaus 8. Es müssten 2 Liter verschwinden, das Leck schafft aber genau 1.", "In 10, out 8. Two litres would have to vanish, but the leak takes exactly 1.");
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(1, $s1[1])) {
return rt.text("Hinein 10, hinaus 8. Auch das Leck wurde verdoppelt, das geht nicht.", "In 10, out 8. The leak got doubled too, which is impossible.");
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(2, $s1[1])) {
return rt.text("Jetzt müsste das Leck einen Liter Wasser liefern.", "Now the leak would have to deliver a litre of water.");
break $W2; }
if (rt.eq(1, $s1[0])) {
return rt.text("Nichts fließt hinein, trotzdem müsste ein Liter verschwinden.", "Nothing flows in, yet one litre would have to vanish.");
break $W2; }
if (rt.eq(2, $s1[0]) && rt.eq(2, $s1[1])) {
return rt.text("Wasser müsste rückwärts durch die Ventile. Genau das verhindern sie.", "Water would have to flow back through the valves. They prevent exactly that.");
break $W2; }
if (rt.eq(3, $s1[0]) && rt.eq(0, $s1[1])) {
return rt.text("Beide Zuflüsse wären offen. Das lässt der Umschalter nicht zu.", "Both inlets would be open. The switch does not allow that.");
break $W2; }
{
return rt.text("Dieser Zustand ist möglich. Gibt es eine Rechnung, bei der es schiefgeht?", "This state is possible. Is there a calculation where it fails?");
break $W2; }
}
}
export const SspAttackVisual = rt.struct("SspAttackVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "stretch", w: 'State', d: () => 0 }, { n: "first", w: 'State', d: () => 0.0 }, { n: "second", w: 'State', d: () => 1.0 }, { n: "factor", w: 'State', d: () => 1.0 }], { body: (self) => SspAttackVisual_body(self) });
export const SspAttackVisual_Item = rt.struct("SspAttackVisual_Item", 'plain', [{ n: "title" }, { n: "points" }, { n: "contains" }]);
export const SspAttackVisual_items = rt.lazy(() => [SspAttackVisual_Item("\\(x \\ge 0\\)", [[1, 1], [2, (-1)], [0, 2], [2, 1], [1, (-2)]], ((x, _u) => (x >= 0))), SspAttackVisual_Item("\\(x \\cdot y = 0\\)", [[2, 0], [1, 0], [(-2), 0], [0, 1], [0, 2]], ((x$2, y) => (Math.abs((x$2 * y)) < 1e-9))), SspAttackVisual_Item("\\(y = x^2\\)", [[1, 1], [0, 0], [(-1), 1], [1.5, 2.25], [(-1.5), 2.25]], ((x$3, y$2) => (Math.abs((y$2 - (x$3 * x$3))) < 1e-9))), SspAttackVisual_Item("\\(\\mathbb{Z}^2\\)", [[1, 0], [2, 1], [(-1), 2], [1, (-2)], [0, 1]], ((x$4, y$3) => ((x$4 === rt.round(x$4)) && (y$3 === rt.round(y$3))))), SspAttackVisual_Item("\\(y = \\frac{1}{2}x\\)", [[2, 1], [1, 0.5], [0, 0], [(-1), (-0.5)], [(-2), (-1)]], ((x$5, y$4) => (Math.abs((y$4 - (x$5 / 2))) < 1e-9)))]);
export function SspAttackVisual_body(self) {
let item = rt.seq.at(SspAttackVisual_items(), self.choice);
let p = rt.seq.at(item.points, Math.trunc(self.first)); let q = rt.seq.at(item.points, Math.trunc(self.second));
let sum = [(p[0] + q[0]), (p[1] + q[1])];
let multiple = [(self.factor * p[0]), (self.factor * p[1])];
let r = ((self.stretch === 0) ? sum : multiple);
let inside = item.contains(r[0], r[1]);
let tint = (inside ? SeqColor_good() : SeqColor_bad());
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SspAttackVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.stretch = 0;
self.first = 0;
self.second = 1;
self.factor = 1;
}) }));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Teilmenge der Ebene mit zwei Vektoren und dem Ergebnis ") + sspTuple([r[0], r[1]])), ("" + ("Subset of the plane with two vectors and the result ") + sspTuple([r[0], r[1]]))), ((context, size) => {
let plane = SspPlane(size, 26, rt.point((size.width * 0.5), (size.height * 0.5)));
SspAttackVisual_drawSet(self, context, plane);
SspPlane_axes(plane, context);
if ((self.stretch === 0)) {
Ctx_seqLine(context, SspPlane_at(plane, p), SspPlane_at(plane, r), rt.color.tertiary, 1.5, true);
Ctx_seqLine(context, SspPlane_at(plane, q), SspPlane_at(plane, r), rt.color.tertiary, 1.5, true);
}
SspPlane_arrow(plane, context, undefined, r, tint, 3.5);
if ((self.stretch === 0)) {
SspPlane_arrow(plane, context, undefined, q, SeqColor_point());
}
SspPlane_arrow(plane, context, undefined, p, SeqColor_point());
Ctx_seqDot(context, SspPlane_at(plane, r), tint, 4, true);
}));
let $__builder2 = SeqChips([rt.text("addieren", "add"), rt.text("strecken", "scale")], rt.binding(self, "stretch"));
let $__builder3 = SeqSlider(rt.text("Vektor p aus der Menge", "Vector p from the set"), sspTuple([p[0], p[1]]), rt.binding(self, "first"), new rt.Range(0, 4, true));
let $__builder4;
if ((self.stretch === 0)) {
let $__builder5 = SeqSlider(rt.text("Vektor q aus der Menge", "Vector q from the set"), sspTuple([q[0], q[1]]), rt.binding(self, "second"), new rt.Range(0, 4, true));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqSlider(rt.text("Faktor λ", "Factor λ"), ("λ = " + rt.seqNumber(self.factor)), rt.binding(self, "factor"), new rt.Range((-2), 2, true), 0.5);
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
}
let $__builder9 = SeqStatus((inside ? SeqStatus_Mood.neutral : SeqStatus_Mood.good), SspAttackVisual_text(self, p, q, r, inside));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder9);
})), "success", inside, ((_u, now) => (!now)));
return $__builder0$2;
}
export function SspAttackVisual_text(self, p, q, r, inside) {
let calculation = ((self.stretch === 0) ? ((((sspTuple([p[0], p[1]]) + " + ") + sspTuple([q[0], q[1]])) + " = ") + sspTuple([r[0], r[1]])) : ((((sspFactor(self.factor) + " · ") + sspTuple([p[0], p[1]])) + " = ") + sspTuple([r[0], r[1]])));
if ((!inside)) {
return ((rt.text("Gegenbeispiel gefunden: ", "Counterexample found: ") + calculation) + rt.text(" liegt nicht in der Menge.", " is not in the set."));
}
return (calculation + ((self.choice === 4) ? rt.text(" bleibt auf der Geraden. Such weiter, oder überlege, warum es nie klappt.", " stays on the line. Keep looking, or work out why it never succeeds.") : rt.text(" bleibt in der Menge. Versuch etwas anderes.", " stays in the set. Try something else.")));
}
export function SspAttackVisual_drawSet(self, context, plane) {
let blue = rt.alpha(SeqColor_point(), 0.45);
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(plane.origin.x, 0, (plane.size.width - plane.origin.x), plane.size.height)), rt.alpha(SeqColor_point(), 0.16));
SspPlane_line(plane, context, [0, 0], [0, 1], blue, 4);
break $W2; }
if (rt.eq(1, $s1)) {
SspPlane_line(plane, context, [0, 0], [0, 1], blue, 7);
SspPlane_line(plane, context, [0, 0], [1, 0], blue, 7);
break $W2; }
if (rt.eq(2, $s1)) {
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.stride((-2.6), 2.6, 0.05, true), (($0) => SspPlane_at(plane, [$0, ($0 * $0)])))));
rt.ctx.stroke(context, curve, blue, 5);
break $W2; }
if (rt.eq(3, $s1)) {
$L3: for (const i of rt.iter(new rt.Range((-6), 6, true))) {

$L4: for (const j of rt.iter(new rt.Range((-5), 6, true))) {

Ctx_seqDot(context, SspPlane_at(plane, [i, j]), blue, 3.5);
}
}
break $W2; }
{
SspPlane_line(plane, context, [0, 0], [2, 1], blue, 6);
break $W2; }
}
}
export const SspGrowVisual = rt.struct("SspGrowVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "round", w: 'State', d: () => 0.0 }], { body: (self) => SspGrowVisual_body(self) });
export const SspGrowVisual_Mix = rt.struct("SspGrowVisual_Mix", 'plain', [{ n: "a" }, { n: "b" }]);
export function SspGrowVisual_rounds(start) {
let all = [start];
$L2: for (const $i1 of rt.iter(new rt.Range(1, 3, true))) {

let old = [...rt.iter(rt.seq.at(all, (rt.seq.count(all) - 1)))];
let new$ = rt.set(old);
$L3: for (const x of rt.iter(old)) {

(($t4) => (new$ = $t4[0], $t4[1]))(rt.sets.insert(new$, SspGrowVisual_Mix((-x.a), (-x.b))));
if ((((x.a % 2) === 0) && ((x.b % 2) === 0))) {
(($t5) => (new$ = $t5[0], $t5[1]))(rt.sets.insert(new$, SspGrowVisual_Mix(Math.trunc(x.a / 2), Math.trunc(x.b / 2))));
}
$L6: for (const y of rt.iter(old)) {

(($t7) => (new$ = $t7[0], $t7[1]))(rt.sets.insert(new$, SspGrowVisual_Mix((x.a + y.a), (x.b + y.b))));
}
}
(all = rt.seq.append(all, new$));
}
return all;
}
export const SspGrowVisual_one = rt.lazy(() => SspGrowVisual_rounds(rt.set([SspGrowVisual_Mix(8, 0)])));
export const SspGrowVisual_two = rt.lazy(() => SspGrowVisual_rounds(rt.set([SspGrowVisual_Mix(8, 0), SspGrowVisual_Mix(0, 8)])));
export const SspGrowVisual_v = rt.lazy(() => [2, 1]);
export const SspGrowVisual_other = rt.lazy(() => [(-1), 2]);
export const SspGrowVisual_same = rt.lazy(() => [(-1), (-0.5)]);
export function SspGrowVisual_body(self) {
let step = Math.trunc(self.round);
let w = ((self.choice === 1) ? SspGrowVisual_other() : SspGrowVisual_same());
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("nur v", "only v"), rt.text("v und w", "v and w"), rt.text("w auf der Geraden", "w on the line")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Vektoren, die nach Runde ") + rt.int(step) + (" in U liegen müssen")), ("" + ("Vectors that must lie in U after round ") + rt.int(step))), ((context, size) => {
let plane = SspPlane(size, 24, rt.point((size.width * 0.5), (size.height * 0.5)));
if ((step === 4)) {
if ((self.choice === 1)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size)), rt.alpha(SeqColor_good(), 0.28));
} else {
SspPlane_line(plane, context, [0, 0], SspGrowVisual_v(), SeqColor_good(), 6);
}
}
SspPlane_axes(plane, context, 2);
if ((step < 4)) {
let mixes = ((self.choice === 0) ? rt.seq.at(SspGrowVisual_one(), step) : rt.seq.at(SspGrowVisual_two(), step));
let radius = ((step === 3) ? 2.6 : 4);
$L1: for (const mix of rt.iter(mixes)) {

let a = (mix.a / 8); let b = (mix.b / 8);
let spot = SspPlane_at(plane, [((a * SspGrowVisual_v()[0]) + (b * w[0])), ((a * SspGrowVisual_v()[1]) + (b * w[1]))]);
if ((spot.x > (-4)) && (spot.x < (size.width + 4)) && (spot.y > (-4)) && (spot.y < (size.height + 4))) {
Ctx_seqDot(context, spot, SeqColor_good(), radius);
}
}
}
SspPlane_arrow(plane, context, undefined, SspGrowVisual_v(), SeqColor_point());
SspPlane_tag(plane, context, "v", SspGrowVisual_v(), SeqColor_point());
if ((self.choice > 0)) {
SspPlane_arrow(plane, context, undefined, w, SeqColor_point());
SspPlane_tag(plane, context, "w", w, SeqColor_point());
}
}));
let $__builder2 = SeqSlider(rt.text("Runden", "Rounds"), ((step === 4) ? rt.text("alle Faktoren", "all factors") : ("" + rt.int(step))), rt.binding(self, "round"), new rt.Range(0, 4, true));
let $__builder3 = SeqStatus(((step === 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), SspGrowVisual_message(self, step));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", step);
return $__builder0$2;
}
export function SspGrowVisual_message(self, step) {
if ((step === 0)) {
return rt.text("Damit fängst du an. Schiebe nach rechts: Was erzwingen (U2) und (U3)?", "This is your start. Move right: what do (U2) and (U3) force?");
}
if ((step < 4)) {
return ((self.choice === 1) ? rt.text("Die Punkte breiten sich in alle Richtungen aus und liegen immer dichter.", "The points spread in all directions and get denser and denser.") : rt.text("Neue Punkte kommen dazu, aber keiner verlässt die Gerade durch 0 und v.", "New points appear, but none of them leaves the line through 0 and v."));
}
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return rt.text("Mit allen reellen Faktoren wird es die ganze Gerade durch den Ursprung. Weniger geht nicht.", "With all real factors it becomes the whole line through the origin. Nothing smaller works.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Zwei verschiedene Richtungen erzwingen den ganzen ℝ².", "Two different directions force all of ℝ².");
break $W2; }
{
return rt.text("w liegt schon auf der Geraden und bringt nichts Neues. Es bleibt bei der Geraden.", "w already lies on the line and adds nothing new. It stays a line.");
break $W2; }
}
}
export const SspShiftVisual = rt.struct("SspShiftVisual", 'view', [{ n: "first", w: 'State', d: () => (-2.0) }, { n: "second", w: 'State', d: () => 2.0 }], { body: (self) => SspShiftVisual_body(self) });
export function SspShiftVisual_body(self) {
let p = [self.first, ((self.first / 2) + 2)]; let q = [self.second, ((self.second / 2) + 2)];
let d = [(q[0] - p[0]), (q[1] - p[1])];
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text(("" + ("Verschobene Gerade L, parallele Gerade U durch den Ursprung und die Differenz ") + sspTuple([d[0], d[1]])), ("" + ("Shifted line L, parallel line U through the origin and the difference ") + sspTuple([d[0], d[1]]))), ((context, size) => {
let plane = SspPlane(size, 24, rt.point((size.width * 0.5), (size.height * 0.6)));
SspPlane_axes(plane, context, 2);
SspPlane_line(plane, context, [0, 0], [2, 1], rt.alpha(SeqColor_good(), 0.4), 5);
SspPlane_line(plane, context, [0, 2], [2, 1], rt.alpha(SeqColor_point(), 0.4), 5);
Ctx_seqLabel(context, "L", rt.point(12, (SspPlane_at(plane, [(-6.2), (-1.1)]).y + 17)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "U", rt.point((size.width - 14), (SspPlane_at(plane, [6.2, 3.1]).y + 17)), undefined, SeqColor_good(), 15, true);
SspPlane_arrow(plane, context, p, q, SeqColor_marker(), 4);
SspPlane_arrow(plane, context, undefined, d, SeqColor_good(), 4);
$L2: for (const $i1 of rt.iter([["p", p], ["q", q]])) {
if (!(true)) continue; let name = $i1[0]; let spot = $i1[1];
let dot = SspPlane_at(plane, spot);
Ctx_seqDot(context, dot, SeqColor_point(), 5.5);
if ((!rt.eq(p[0], q[0]) || (name === "p"))) {
Ctx_seqLabel(context, ((p[0] === q[0]) ? "p = q" : name), rt.point((dot.x - 2), (dot.y - 15)), undefined, SeqColor_point(), 15, true);
}
}
if (!rt.eq(d[0], 0)) {
let along = ((d[0] > 0) ? Math.max((d[0] / 2), 1.6) : Math.min((d[0] / 2), (-1.6)));
let middle = SspPlane_at(plane, [along, (along / 2)]);
let shift = (($t3) => [$t3[0], $t3[1]])(((d[0] > 0) ? [(-10), (-15)] : [6, 17]));
Ctx_seqLabel(context, "q − p", rt.point((middle.x + shift[0]), (middle.y + shift[1])), undefined, SeqColor_good(), 14, true);
}
}));
let $__builder1 = SeqSlider(rt.text("p auf L", "p on L"), sspTuple([p[0], p[1]]), rt.binding(self, "first"), new rt.Range((-3), 3, true));
let $__builder2 = SeqSlider(rt.text("q auf L", "q on L"), sspTuple([q[0], q[1]]), rt.binding(self, "second"), new rt.Range((-3), 3, true));
let $__builder3 = SeqStatus(SeqStatus_Mood.good, ((p[0] === q[0]) ? rt.text("p = q, die Differenz ist der Nullvektor. Auch der liegt in U.", "p = q, the difference is the zero vector. It lies in U as well.") : rt.text(("" + ("q − p = ") + sspTuple([d[0], d[1]]) + (". Der zweite Eintrag ist die Hälfte des ersten, also liegt die Differenz in U. Kannst du sie herausbewegen?")), ("" + ("q − p = ") + sspTuple([d[0], d[1]]) + (". The second entry is half the first, so the difference lies in U. Can you move it out?")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", ((self.first * 10) + self.second));
return $__builder0$2;
}
export const SspPolynomialVisual = rt.struct("SspPolynomialVisual", 'view', [{ n: "level", w: 'State', d: () => 1.0 }], { body: (self) => SspPolynomialVisual_body(self) });
export function SspPolynomialVisual_p(self, x) {
return ((x - 1) + self.level);
}
export function SspPolynomialVisual_q(self, x) {
return ((1 - (x * x)) + self.level);
}
export function SspPolynomialVisual_body(self) {
let fits = (self.level === 0);
let tint = (fits ? SeqColor_good() : SeqColor_bad());
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text(("" + ("Zwei Polynome durch den Punkt 1, ") + rt.seqNumber(self.level) + (" und ihre Summe")), ("" + ("Two polynomials through the point 1, ") + rt.seqNumber(self.level) + (" and their sum"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-1.4), 2.4, true), new rt.Range((-3.4), 4.8, true), size);
Ctx_seqAxes(context, scale, [(-1), 0, 1, 2], [(-2), 0, 2, 4], 0);
Ctx_seqLine(context, SeqScale_point(scale, 1, (-3.4)), SeqScale_point(scale, 1, 4.8), rt.color.tertiary, 1.5, true);
let xs = rt.seq.map(rt.seq.stride((-1.4), 2.4, 0.04, true), (($0) => $0));
let curves = [[((self$) => ((x) => SspPolynomialVisual_p(self$, x)))(self), SeqColor_point(), 3], [((self$$2) => ((x$2) => SspPolynomialVisual_q(self$$2, x$2)))(self), rt.alpha(SeqColor_point(), 0.55), 3], [(($0$2) => (SspPolynomialVisual_p(self, $0$2) + SspPolynomialVisual_q(self, $0$2))), tint, 3.5]];
$L2: for (const $i1 of rt.iter(curves)) {
if (!(true)) continue; let f = $i1[0]; let color = $i1[1]; let width = $i1[2];
let path = rt.paths.empty();
let open = false;
$L3: for (const x$3 of rt.iter(xs)) {

let y = f(x$3);
if (!((y > (-3.4)) && (y < 4.8))) {
open = false;
continue $L3;
}
if (open) {
(path = rt.paths.line(path, SeqScale_point(scale, x$3, y)));
} else {
(path = rt.paths.move(path, SeqScale_point(scale, x$3, y)));
open = true;
}
}
rt.ctx.stroke(context, path, color, rt.strokeStyle(width, "round"));
}
Ctx_seqDot(context, SeqScale_point(scale, 1, self.level), SeqColor_marker(), 6, true);
Ctx_seqDot(context, SeqScale_point(scale, 1, (2 * self.level)), tint, 5);
}));
let $__builder1$2 = rt.v.hstack(undefined, 14, (() => {
let $__builder0$2 = SspPolynomialVisual_legend(self, "p", SeqColor_point());
let $__builder1 = SspPolynomialVisual_legend(self, "q", rt.alpha(SeqColor_point(), 0.55));
let $__builder2 = SspPolynomialVisual_legend(self, "p + q", tint);
let $__builder3 = SspPolynomialVisual_legend(self, "(1, c)", SeqColor_marker());
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3);
}));
let $__builder2$2 = SeqSlider(rt.text("Verlangter Wert bei 1", "Required value at 1"), ("c = " + rt.seqNumber(self.level)), rt.binding(self, "level"), new rt.Range((-1), 2, true), 0.5);
let $__builder3$2 = SeqStatus((fits ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (fits ? rt.text("(p + q)(1) = 0 + 0 = 0. Alle drei Graphen gehen durch denselben Punkt, die Summe gehört wieder zu U.", "(p + q)(1) = 0 + 0 = 0. All three graphs pass through the same point, the sum belongs to U again.") : rt.text(("" + "(p + q)(1) = " + rt.seqNumber(self.level) + (" + ") + sspFactor(self.level) + (" = ") + rt.seqNumber((2 * self.level)) + (". Verlangt ist ") + rt.seqNumber(self.level) + (", die Summe gehört nicht zu U.")), ("" + "(p + q)(1) = " + rt.seqNumber(self.level) + (" + ") + sspFactor(self.level) + (" = ") + rt.seqNumber((2 * self.level)) + (". Required is ") + rt.seqNumber(self.level) + (", so the sum is not in U.")))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2);
})), "success", fits, ((_u, now) => now));
return $__builder0$3;
}
export function SspPolynomialVisual_legend(self, name, color) {
return rt.v.hstack(undefined, 5, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), color), 10, 10);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(name), rt.appFont(14, "bold")), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
}));
}
export const SspPlanesVisual = rt.struct("SspPlanesVisual", 'view', [{ n: "steep", w: 'State', d: () => 0.0 }, { n: "turn", w: 'State', d: () => 105.0 }], { body: (self) => SspPlanesVisual_body(self) });
export function SspPlanesVisual_body(self) {
let slope = ((self.steep / 4) * Math.sqrt(2.0));
let angle = ((self.turn * Math.PI) / 180);
let a = (slope * Math.cos(angle)); let b = (slope * Math.sin(angle));
let same = ((self.steep === 4) && (self.turn === 45));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(262, (same ? rt.text("Beide Ebenen liegen aufeinander", "Both planes coincide") : rt.text("Zwei Ebenen, die sich in einer Geraden durch den Ursprung schneiden", "Two planes meeting in a line through the origin")), ((context, size) => {
let eye = ((p) => SspPlanesVisual_project(p, size));
let dx = (1 - b); let dy = (a - 1);
let quadE = SspPlanesVisual_quad(1, 1); let quadF = SspPlanesVisual_quad(a, b);
SspPlanesVisual_fill(self, context, rt.seq.map(quadE, eye), SeqColor_point(), 0.30);
SspPlanesVisual_fill(self, context, rt.seq.map(quadF, eye), rt.color.tertiary, 0.38);
let o = eye([0, 0, 0]);
$L2: for (const $i1 of rt.iter([[[2.2, 0.0, 0.0], "x"], [[0.0, 2.2, 0.0], "y"], [[0.0, 0.0, 2.2], "z"]])) {
if (!(true)) continue; let axis = $i1[0]; let name = $i1[1];
let tip = eye([axis[0], axis[1], axis[2]]);
Ctx_seqLine(context, o, tip, rt.alpha(rt.color.secondary, 0.7), 1.3);
Ctx_seqLabel(context, name, rt.point((tip.x + ((tip.x - o.x) * 0.08)), (tip.y + ((tip.y - o.y) * 0.08))), undefined, rt.color.secondary, 13, true);
}
if ((!same)) {
let length = Math.sqrt(((dx * dx) + (dy * dy)));
let s = (1.6 / Math.max(length, 1e-9));
let end = [(s * dx), (s * dy), (s * (dx + dy))];
Ctx_seqLine(context, eye([(-end[0]), (-end[1]), (-end[2])]), eye(end), SeqColor_good(), 5);
}
Ctx_seqDot(context, o, rt.color.ink, 4);
}));
let $__builder1$2 = rt.v.hstack(undefined, 14, (() => {
let $__builder0$2 = SspPlanesVisual_legend(self, "E", rt.alpha(SeqColor_point(), 0.6));
let $__builder1 = SspPlanesVisual_legend(self, "F", rt.color.tertiary);
let $__builder2 = null;
if ((!same)) {
let $__builder3 = SspPlanesVisual_legend(self, "E ∩ F", SeqColor_good());
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe($__builder4);
} else {
$__builder2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("F: Steigung", "F: slope"), ((self.steep === 0) ? rt.text("flach", "flat") : rt.text(("" + rt.int(Math.trunc((self.steep * 25))) + (" % von E")), ("" + rt.int(Math.trunc((self.steep * 25))) + ("% of E")))), rt.binding(self, "steep"), new rt.Range(0, 6, true));
let $__builder3$2 = SeqSlider(rt.text("F: Drehung gegenüber E", "F: turned against E"), ("" + rt.int((Math.trunc(self.turn) - 45)) + ("°")), rt.binding(self, "turn"), new rt.Range(45, 225, true), 15);
let $__builder4$2 = SeqStatus((same ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), SspPlanesVisual_message(self, same));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4$2);
})), "selection", ((self.steep * 1000) + self.turn));
return $__builder0$3;
}
export function SspPlanesVisual_message(self, same) {
if (same) {
return rt.text("Jetzt liegt F genau auf E. Der Schnitt ist die ganze Ebene, also noch größer.", "Now F lies exactly on E. The intersection is the whole plane, even larger.");
}
if ((self.steep === 0)) {
return rt.text("F ist der Boden z = 0. Die grüne Schnittgerade besteht aus den Vielfachen von (1, −1, 0). Stelle F schräg.", "F is the floor z = 0. The green line of intersection consists of the multiples of (1, −1, 0). Tilt F.");
}
return rt.text("Der Schnitt ist wieder eine ganze Gerade durch den Ursprung. Findest du eine Lage, in der nur ein Punkt übrig bleibt?", "The intersection is again a whole line through the origin. Can you find a position that leaves only a point?");
}
export function SspPlanesVisual_quad(a, b) {
return rt.seq.map(new rt.Range(0, 48, false), ((k) => {
let t = (((k / 48) * 2) * Math.PI);
let x = (1.6 * Math.cos(t)); let y = (1.6 * Math.sin(t));
return [x, y, ((a * x) + (b * y))];
}));
}
export function SspPlanesVisual_project(p, size) {
let turn = (((-20.0) * Math.PI) / 180); let tilt = ((22.0 * Math.PI) / 180);
let right = ((p[0] * Math.cos(turn)) - (p[1] * Math.sin(turn)));
let depth = ((p[0] * Math.sin(turn)) + (p[1] * Math.cos(turn)));
let up = ((p[2] * Math.cos(tilt)) + (depth * Math.sin(tilt)));
let unit = 34.0;
return rt.point(((size.width / 2) + (unit * right)), ((size.height / 2) - (unit * up)));
}
export function SspPlanesVisual_fill(self, context, points, color, opacity) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
(path = rt.paths.close(path));
rt.ctx.fill(context, path, rt.alpha(color, opacity));
rt.ctx.stroke(context, path, color, 1.5);
}
export function SspPlanesVisual_legend(self, name, color) {
return rt.v.hstack(undefined, 5, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), color), 10, 10);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(name), rt.appFont(14, "bold")), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
}));
}
export const SspSplitVisual = rt.struct("SspSplitVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "lean", w: 'State', d: () => 0.5 }, { n: "free", w: 'State', d: () => 1.0 }], { body: (self) => SspSplitVisual_body(self) });
export const SspSplitVisual_v = rt.lazy(() => [3, 2]);
export function SspSplitVisual_body(self) {
let v = SspSplitVisual_v();
let u = ((self.choice === 0) ? [(v[0] - (2 * self.lean)), 0] : [self.free, 0]);
let w = ((self.choice === 1) ? [0, 0] : [(v[0] - u[0]), 2]);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("W andere Gerade", "W another line"), "W = U", "\\(W = \\mathbb{R}^2\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(220, ((self.choice === 1) ? rt.text("Vektor v liegt neben der Achse und wird nicht erreicht", "Vector v lies off the axis and is not reached") : rt.text(("" + ("v als Summe von u ") + sspTuple([u[0], u[1]]) + (" und w ") + sspTuple([w[0], w[1]])), ("" + ("v as the sum of u ") + sspTuple([u[0], u[1]]) + (" and w ") + sspTuple([w[0], w[1]])))), ((context, size) => {
let plane = SspPlane(size, 30, rt.point((size.width * 0.4), (size.height * 0.66)));
if ((self.choice === 2)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size)), rt.alpha(SeqColor_marker(), 0.18));
}
SspPlane_axes(plane, context);
SspPlane_line(plane, context, [0, 0], [1, 0], rt.alpha(SeqColor_point(), 0.35), 6);
Ctx_seqLabel(context, ((self.choice === 1) ? "U = W" : "U"), rt.point((size.width - 10), (plane.origin.y + 24)), rt.unit.trailing, SeqColor_point(), 15, true);
if ((self.choice === 0)) {
SspPlane_line(plane, context, [0, 0], [self.lean, 1], SeqColor_marker(), 5);
let foot = SspPlane_at(plane, [((-1.6) * self.lean), (-1.6)]);
Ctx_seqLabel(context, "W", rt.point((foot.x + 16), foot.y), undefined, rt.color.ink, 15, true);
}
if ((self.choice !== 1)) {
Ctx_seqLine(context, SspPlane_at(plane, w), SspPlane_at(plane, v), rt.color.tertiary, 1.5, true);
SspPlane_arrow(plane, context, undefined, w, rt.color.ink, 3);
SspPlane_arrow(plane, context, undefined, u, SeqColor_point(), 4);
SspPlane_arrow(plane, context, u, v, rt.alpha(rt.color.ink, 0.45), 2.5);
if ((Math.abs(u[0]) > 0.01)) {
Ctx_seqLabel(context, "u", rt.point(SspPlane_at(plane, [((u[0] > 0) ? (u[0] / 2) : Math.min(u[0], (-0.95))), 0]).x, (plane.origin.y + 24)), undefined, SeqColor_point(), 15, true);
}
let part = ((u[0] > 0) ? 0.6 : 0.75);
let side = SspPlane_at(plane, [(part * w[0]), (part * w[1])]);
let shift = (($t1) => [$t1[0], $t1[1]])(((u[0] <= 0) ? [13, 9] : ((w[0] < 0) ? [(-13), 6] : [(-13), (-8)])));
Ctx_seqLabel(context, "w", rt.point((side.x + shift[0]), (side.y + shift[1])), undefined, rt.color.ink, 15, true);
} else {
Ctx_seqLine(context, SspPlane_at(plane, [v[0], 0]), SspPlane_at(plane, v), SeqColor_bad(), 2.5, true);
}
let spot = SspPlane_at(plane, v);
Ctx_seqDot(context, spot, ((self.choice === 1) ? SeqColor_bad() : SeqColor_good()), 6);
Ctx_seqLabel(context, "v", rt.point((spot.x + 14), (spot.y - 9)), undefined, ((self.choice === 1) ? SeqColor_bad() : SeqColor_good()), 16, true);
}));
let $__builder2 = null;
if ((self.choice === 0)) {
let $__builder3 = SeqSlider(rt.text("W geht durch", "W passes through"), sspTuple([self.lean, 1]), rt.binding(self, "lean"), new rt.Range((-1), 2, true), 0.5);
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe(rt.v.either(0, $__builder4));
} else if ((self.choice === 2)) {
let $__builder5 = SeqSlider(rt.text("u frei wählen", "Choose u freely"), sspTuple([u[0], 0]), rt.binding(self, "free"), new rt.Range((-2), 4, true), 0.5);
let $__builder6 = $__builder5;
$__builder2 = rt.v.maybe(rt.v.either(1, $__builder6));
} else {
$__builder2 = rt.v.maybe(null);
}
let $__builder7 = SeqStatus(((self.choice === 0) ? SeqStatus_Mood.good : ((self.choice === 1) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), SspSplitVisual_message(self, u, w));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder7);
})), "selection", self.choice);
return $__builder0$2;
}
export function SspSplitVisual_message(self, u, w) {
let sum = ((((sspTuple([u[0], u[1]]) + " + ") + sspTuple([w[0], w[1]])) + " = ") + sspTuple([3, 2]));
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return (sum + rt.text(". Für dieses W ist das die einzige Möglichkeit.", ". For this W it is the only way."));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Jede Summe u + w hat den zweiten Eintrag 0. v = (3, 2) ist so nicht zu erreichen.", "Every sum u + w has second entry 0. v = (3, 2) cannot be reached.");
break $W2; }
{
return (sum + rt.text(". Verschiebe u, und w gleicht aus. Es gibt unendlich viele Möglichkeiten.", ". Move u and w makes up for it. There are infinitely many ways."));
break $W2; }
}
}
