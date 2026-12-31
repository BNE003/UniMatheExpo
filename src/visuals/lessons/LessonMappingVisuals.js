// Erzeugt mit `npm run port-visuals` aus LessonMappingVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const MappHouse_names = rt.lazy(() => ["Ada", "Ben", "Cem", "Dana", "Emil", "Fritzi"]);
export const MappHouse_sizes = rt.lazy(() => [38, 43, 45, 40, 43, 38]);
export function mappSet(items) {
return (rt.seq.isEmpty(items) ? "∅" : (("{" + rt.seq.joined(items, ", ")) + "}"));
}
export function mappSizes(values) {
return mappSet(rt.seq.map(rt.seq.sorted(values), ((value) => rt.int(value))));
}
export function mappInterval(a, b) {
return ((a === b) ? ("" + ("{") + a + ("}")) : ("" + ("[") + a + (", ") + b + ("]")));
}
export function mappList(items) {
if (!((rt.seq.count(items) > 1))) {
return (rt.seq.first(items) ?? "");
}
return ((rt.seq.joined(rt.seq.dropLast(items), ", ") + rt.text(" und ", " and ")) + rt.seq.at(items, (rt.seq.count(items) - 1)));
}
export function Ctx_mappArrow(self, a, b, color, width = 2) {
let angle = Math.atan2((b.y - a.y), (b.x - a.x));
Ctx_seqLine(self, a, b, color, width);
$L1: for (const turn of rt.iter([2.6, (-2.6)])) {

let dx = (Math.cos((angle + turn)) * 8);
let dy = (Math.sin((angle + turn)) * 8);
Ctx_seqLine(self, b, rt.point((b.x + dx), (b.y + dy)), color, width);
}
}
export function Ctx_mappTag(self, text, center, size, fill, ink) {
let rect = rt.rect((center.x - (size.width / 2)), (center.y - (size.height / 2)), size.width, size.height);
rt.ctx.fill(self, rt.paths.rounded(rt.paths.empty(), rect, 9), fill);
rt.ctx.stroke(self, rt.paths.rounded(rt.paths.empty(), rect, 9), rt.color.border, 1);
Ctx_seqLabel(self, text, center, undefined, ink, 14, true);
}
export const MappTraceVisual = rt.struct("MappTraceVisual", 'view', [{ n: "trace", w: 'State', d: () => 41.0 }], { body: (self) => MappTraceVisual_body(self) });
export function MappTraceVisual_body(self) {
let size = Math.trunc(self.trace);
let hits = rt.seq.filter(rt.seq.indices(MappHouse_names()), (($0) => (rt.seq.at(MappHouse_sizes(), $0) === size)));
let names = rt.seq.map(hits, (($0$2) => rt.seq.at(MappHouse_names(), $0$2)));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(268, rt.text(("" + ("Pfeile von sechs Personen zu ihren Schuhgrößen, gewählt ist ") + rt.int(size)), ("" + ("Arrows from six people to their shoe sizes, selected is ") + rt.int(size))), ((context, area) => {
let left = 52; let right = (area.width - 42);
function person(i) {
return rt.point(left, (46 + (i * 38)));
}
function shoe(s) {
return rt.point(right, (34 + ((s - 37) * 24)));
}
Ctx_seqLabel(context, rt.text("Person", "Person"), rt.point(left, 14), undefined, undefined, 12, true);
Ctx_seqLabel(context, rt.text("Größe", "Size"), rt.point(right, 14), undefined, undefined, 12, true);
$L1: for (const i$2 of rt.iter(rt.seq.indices(MappHouse_names()))) {

let isHit = (rt.seq.at(MappHouse_sizes(), i$2) === size);
let a = rt.point((left + 38), person(i$2).y); let end = shoe(rt.seq.at(MappHouse_sizes(), i$2));
Ctx_mappArrow(context, a, rt.point((end.x - 24), end.y), (isHit ? SeqColor_good() : rt.alpha(rt.color.tertiary, 0.55)), (isHit ? 3 : 1.5));
}
$L2: for (const i$3 of rt.iter(rt.seq.indices(MappHouse_names()))) {

let isHit$2 = (rt.seq.at(MappHouse_sizes(), i$3) === size);
Ctx_mappTag(context, rt.seq.at(MappHouse_names(), i$3), person(i$3), rt.size(66, 28), (isHit$2 ? SeqColor_good() : rt.color.card), (isHit$2 ? rt.color.white : rt.color.ink));
}
$L3: for (const s$2 of rt.iter(new rt.Range(37, 46, true))) {

Ctx_mappTag(context, ("" + rt.int(s$2)), shoe(s$2), rt.size(40, 21), ((s$2 === size) ? SeqColor_marker() : rt.color.card), ((s$2 === size) ? rt.color.navy : rt.color.ink));
}
}));
let $__builder1 = SeqSlider(rt.text("Größe des Abdrucks", "Size of the print"), ("" + rt.int(size)), rt.binding(self, "trace"), new rt.Range(37, 46, true));
let $__builder2 = SeqStatus(((rt.seq.count(hits) === 1) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (rt.seq.isEmpty(hits) ? rt.text(("" + ("Größe ") + rt.int(size) + (" trägt hier niemand. Die Liste der Verdächtigen ist leer.")), ("" + ("Nobody here wears size ") + rt.int(size) + (". The list of suspects is empty."))) : ((rt.seq.count(hits) === 1) ? rt.text(("" + ("Nur ") + rt.seq.at(names, 0) + (" trägt ") + rt.int(size) + (". Hier führt die Spur zu genau einer Person.")), ("" + ("Only ") + rt.seq.at(names, 0) + (" wears ") + rt.int(size) + (". Here the trace leads to exactly one person."))) : rt.text(("" + mappList(names) + (" tragen beide ") + rt.int(size) + (". Der Abdruck verrät nicht, wer von beiden es war.")), ("" + mappList(names) + (" both wear ") + rt.int(size) + (". The print does not tell which of the two it was."))))));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", size);
return $__builder0$2;
}
export const MappGridVisual = rt.struct("MappGridVisual", 'view', [{ n: "goal", w: 'State', d: () => 0 }, { n: "marks", w: 'State', d: () => MappGridVisual_start() }], { body: (self) => MappGridVisual_body(self) });
export const MappGridVisual_start = rt.lazy(() => [[false, true, false, false], [true, false, true, false], [false, false, false, false], [false, false, true, false]]);
export const MappGridVisual_letters = rt.lazy(() => ["a", "b", "c", "d"]);
export const MappGridVisual_cell = rt.lazy(() => 44);
export const MappGridVisual_gap = rt.lazy(() => 4);
export function MappGridVisual_goals(self) {
return [rt.text("Baue eine Abbildung.", "Build a mapping."), rt.text("Baue eine Abbildung, die nur das b trifft.", "Build a mapping that hits only b."), rt.text("Baue eine Abbildung, die rechts alles trifft.", "Build a mapping that hits everything on the right.")];
}
export function MappGridVisual_body(self) {
let counts = rt.seq.map(self.marks, (($0) => rt.seq.count(rt.seq.filter($0, (($0$2) => $0$2)))));
let isMap = rt.seq.every(counts, (($0$3) => ($0$3 === 1)));
let hit = rt.seq.filter(new rt.Range(0, 4, false), ((y) => rt.seq.some(self.marks, (($0$4) => rt.seq.at($0$4, y)))));
let reached = (isMap && rt.seq.at([true, rt.eq(hit, [1]), (rt.seq.count(hit) === 4)], self.goal));
let $__builder0$4 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(new rt.Range(1, 3, true), (($0$5) => rt.text(("" + ("Ziel ") + rt.int($0$5)), ("" + ("Goal ") + rt.int($0$5))))), rt.binding(self, "goal"));
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(MappGridVisual_goals(self), self.goal)), rt.appFont(15, "semibold")), rt.color.ink), false, true);
let $__builder2 = rt.v.background(rt.v.padAll(rt.v.hstack(0, 8, (() => {
let $__builder0$2 = MappGridVisual_arrows(self, counts);
let $__builder1$2 = MappGridVisual_grid(self, counts);
return rt.v.block($__builder0$2, $__builder1$2);
})), 8), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder3$2 = rt.v.hstack(0.5, 10, (() => {
let $__builder0$3 = SeqStatus((reached ? SeqStatus_Mood.good : (isMap ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), MappGridVisual_status(self, counts, isMap, reached));
let $__builder1$3 = null;
if (!rt.eq(self.marks, MappGridVisual_start())) {
let $__builder2$2 = SeqResetButton((() => self.marks = MappGridVisual_start()));
let $__builder3 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2);
})), "selection", self.marks), "success", reached, ((_u, now) => now));
return $__builder0$4;
}
export function MappGridVisual_arrows(self, counts) {
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.frame(rt.v.flex(rt.v.canvas(undefined, undefined, undefined, ((context, size) => {
function y(row) {
return ((MappGridVisual_cell() / 2) + (row * (MappGridVisual_cell() + MappGridVisual_gap())));
}
let left = 12; let right = (size.width - 12);
$L1: for (const x of rt.iter(new rt.Range(0, 4, false))) {

$L2: for (const value of rt.iter(new rt.Range(0, 4, false))) {
 if (!(rt.seq.at(rt.seq.at(self.marks, x), value))) continue;
Ctx_mappArrow(context.v, rt.point((left + 12), y(x)), rt.point((right - 12), y((3 - value))), ((rt.seq.at(counts, x) === 1) ? SeqColor_point() : SeqColor_bad()));
}
Ctx_seqLabel(context.v, ("" + rt.int((x + 1))), rt.point(left, y(x)), undefined, ((rt.seq.at(counts, x) === 1) ? rt.color.ink : SeqColor_bad()), 16, true);
Ctx_seqLabel(context.v, rt.seq.at(MappGridVisual_letters(), x), rt.point(right, y((3 - x))), undefined, rt.color.ink, 16, true);
}
})), undefined, undefined, Infinity), undefined, ((4 * MappGridVisual_cell()) + (3 * MappGridVisual_gap())))), rt.text("Pfeildiagramm zum Gitter", "Arrow diagram for the grid"));
}
export function MappGridVisual_grid(self, counts) {
return rt.v.vstack(undefined, MappGridVisual_gap(), (() => {
let $__builder0$4 = rt.v.each(rt.seq.reversed(new rt.Range(0, 4, false)), (($k1) => $k1), ((value) => {
let $__builder0$3 = rt.v.hstack(undefined, MappGridVisual_gap(), (() => {
let $__builder0$2 = rt.v.each(new rt.Range(0, 4, false), (($k2) => $k2), ((x) => {
let $__builder0 = MappGridVisual_cell_2(self, x, value, rt.seq.at(counts, x));
return $__builder0;
}));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder1 = rt.v.hstack(undefined, MappGridVisual_gap(), (() => {
let $__builder0$6 = rt.v.each(new rt.Range(0, 4, false), (($k3) => $k3), ((x$2) => {
let $__builder0$5 = rt.v.frame(rt.v.color(rt.v.font(rt.v.label(("" + rt.int((x$2 + 1)))), rt.appFont(14, "bold")), ((rt.seq.at(counts, x$2) === 1) ? rt.color.ink : SeqColor_bad())), MappGridVisual_cell());
return $__builder0$5;
}));
return $__builder0$6;
}));
return rt.v.block($__builder0$4, $__builder1);
}));
}
export function MappGridVisual_cell_2(self, x, value, count) {
let shape = rt.v.rounded(10);
let bad = (count !== 1);
return rt.v.a11yValue(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => (self.marks = rt.setAt(self.marks, x, rt.setAt(rt.seq.at(self.marks, x), value, !rt.seq.at(rt.seq.at(self.marks, x), value))))))), (() => {
let $__builder0$2 = rt.v.frame(rt.v.overlayOf(rt.v.overlay(rt.v.fill(shape, (bad ? rt.alpha(SeqColor_bad(), 0.14) : rt.color.card)), rt.v.stroke(shape, (bad ? rt.alpha(SeqColor_bad(), 0.55) : rt.color.border))), undefined, (() => {
let $__builder0 = null;
if (rt.seq.at(rt.seq.at(self.marks, x), value)) {
let $__builder1 = rt.v.frame(rt.v.fill(rt.v.circle(), (bad ? SeqColor_bad() : SeqColor_point())), 17, 17);
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
}
return $__builder0;
})), MappGridVisual_cell(), MappGridVisual_cell());
return $__builder0$2;
})), ("" + "(" + rt.int((x + 1)) + (", ") + rt.seq.at(MappGridVisual_letters(), value) + (")"))), (rt.seq.at(rt.seq.at(self.marks, x), value) ? rt.text("Punkt", "point") : rt.text("leer", "empty")));
}
export function MappGridVisual_status(self, counts, isMap, reached) {
{ let $c1, x; if (($c1 = rt.seq.firstIndex(counts, 0), true) && $c1 != null && (x = $c1, true)) {
return rt.text(("" + ("Spalte ") + rt.int((x + 1)) + (" ist leer: Die ") + rt.int((x + 1)) + (" bekommt keinen Wert. Das ist noch keine Abbildung.")), ("" + ("Column ") + rt.int((x + 1)) + (" is empty: ") + rt.int((x + 1)) + (" gets no value. This is not a mapping yet.")));
} }
{ let $c2, x$2; if (($c2 = rt.seq.firstIndexWhere(counts, (($0) => ($0 > 1))), true) && $c2 != null && (x$2 = $c2, true)) {
return rt.text(("" + ("In Spalte ") + rt.int((x$2 + 1)) + (" liegen ") + rt.int(rt.seq.at(counts, x$2)) + (" Punkte: Die ") + rt.int((x$2 + 1)) + (" hat keinen eindeutigen Wert.")), ("" + ("Column ") + rt.int((x$2 + 1)) + (" contains ") + rt.int(rt.seq.at(counts, x$2)) + (" points: ") + rt.int((x$2 + 1)) + (" has no unique value.")));
} }
if (!(reached)) {
return ((self.goal === 1) ? rt.text("Das ist eine Abbildung. Für dieses Ziel müssen alle Punkte in der Zeile b liegen.", "This is a mapping. For this goal all points have to lie in row b.") : rt.text("Das ist eine Abbildung. Für dieses Ziel darf keine Zeile leer sein.", "This is a mapping. For this goal no row may be empty."));
}
$W4: { const $s3 = self.goal;
if (rt.eq(0, $s3)) {
return rt.text("Geschafft. In jeder Spalte liegt genau ein Punkt. Wie viele in einer Zeile liegen, ist egal.", "Done. Every column contains exactly one point. How many lie in a row does not matter.");
break $W4; }
if (rt.eq(1, $s3)) {
return rt.text("Auch das ist erlaubt. Alle Zahlen dürfen denselben Wert haben.", "This is allowed too. All numbers may have the same value.");
break $W4; }
{
return rt.text("Geschafft. Vier Pfeile, vier Ziele, also bekommt jeder Buchstabe genau einen.", "Done. Four arrows, four targets, so every letter gets exactly one.");
break $W4; }
}
}
export const MappCurve = rt.struct("MappCurve", 'plain', [{ n: "title" }, { n: "x" }, { n: "y" }, { n: "step" }, { n: "xTicks" }, { n: "yTicks" }, { n: "turns" }, { n: "inPi", d: () => false }, { n: "value" }]);
export const MappCurve_all = rt.lazy(() => [MappCurve("\\(x^2\\)", new rt.Range((-3), 3, true), new rt.Range((-2), 9.6, true), 1, [(-3), (-2), (-1), 0, 1, 2, 3], [0, 3, 6, 9], [0], undefined, (($0) => ($0 * $0))), MappCurve("\\(|x - 1|\\)", new rt.Range((-4), 6, true), new rt.Range((-2), 5.6, true), 1, [(-4), (-2), 0, 2, 4, 6], [0, 2, 4], [1], undefined, (($0$2) => Math.abs(($0$2 - 1)))), MappCurve("\\(\\sin x\\)", new rt.Range((-1), 2, true), new rt.Range((-1.5), 1.5, true), 0.5, [(-1), 0, 1, 2], [(-1), 0, 1], [(-0.5), 0.5, 1.5], true, (($0$3) => Math.sin(($0$3 * Math.PI))))]);
export function MappCurve_name(self, t) {
if (!(self.inPi)) {
return rt.seqNumber(t);
}
$W2: { const $s1 = t;
if (rt.eq(0, $s1)) {
return "0";
break $W2; }
if (rt.eq(1, $s1)) {
return "π";
break $W2; }
if (rt.eq((-1), $s1)) {
return "−π";
break $W2; }
{
return (rt.seqNumber(t, 1) + "π");
break $W2; }
}
}
export function MappCurve_scale(self, size) {
let pad = ((self.x.upperBound - self.x.lowerBound) * 0.04);
return SeqScale(new rt.Range((self.x.lowerBound - pad), (self.x.upperBound + pad), true), self.y, size);
}
export function MappCurve_path(self, from, to, scale) {
let path = rt.paths.empty();
$L1: for (const k of rt.iter(new rt.Range(0, 120, true))) {

let t = (from + (((to - from) * k) / 120));
let p = SeqScale_point(scale, t, self.value(t));
if ((k === 0)) {
(path = rt.paths.move(path, p));
} else {
(path = rt.paths.line(path, p));
}
}
return path;
}
export function MappCurve_frame(self, context, scale) {
Ctx_seqAxes(context, scale, [], self.yTicks, 0);
let zero = SeqScale_y_2(scale, 0);
Ctx_seqLine(context, rt.point(scale.left, zero), rt.point((scale.size.width - 8), zero), rt.alpha(rt.color.secondary, 0.7), 1.5);
Ctx_seqLine(context, rt.point(scale.left, 8), rt.point(scale.left, (scale.size.height - 20)), rt.alpha(rt.color.secondary, 0.7), 1.5);
$L1: for (const t of rt.iter(self.xTicks)) {

Ctx_seqLabel(context, MappCurve_name(self, t), rt.point(SeqScale_x_2(scale, t), (scale.size.height - 9)));
}
rt.ctx.stroke(context, MappCurve_path(self, self.x.lowerBound, self.x.upperBound, scale), rt.color.tertiary, rt.strokeStyle(2, "round"));
}
export const MappImageVisual = rt.struct("MappImageVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "from", w: 'State', d: () => 1.0 }, { n: "to", w: 'State', d: () => 3.0 }], { body: (self) => MappImageVisual_body(self) });
export function MappImageVisual_body(self) {
let curve = rt.seq.at(MappCurve_all(), self.choice);
let a = curve.value(self.from); let b = curve.value(self.to);
let inside = rt.seq.filter(curve.turns, (($0) => (($0 > self.from) && ($0 < self.to))));
let values = rt.seq.concat([a, b], rt.seq.map(inside, curve.value));
let low = rt.seq.min(values); let high = rt.seq.max(values);
let $__builder0$3 = rt.v.haptic(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(MappCurve_all(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), ({ get: (() => self.choice), set: (($0$3) => MappImageVisual_choose(self, $0$3)) }));
let $__builder1 = SeqPlot(230, rt.text("Kurve mit gewähltem Intervall und seinem Bild auf der senkrechten Achse", "Curve with the chosen interval and its image on the vertical axis"), ((context, size) => {
let scale = MappCurve_scale(curve, size);
MappCurve_frame(curve, context, scale);
let x0 = SeqScale_x_2(scale, self.from); let x1 = SeqScale_x_2(scale, self.to); let top = SeqScale_y_2(scale, high); let bottom = SeqScale_y_2(scale, low);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(x0, 8, (x1 - x0), (size.height - 28))), rt.alpha(SeqColor_marker(), 0.16));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, top, (x1 - scale.left), (bottom - top))), rt.alpha(SeqColor_good(), 0.12));
rt.ctx.stroke(context, MappCurve_path(curve, self.from, self.to, scale), SeqColor_point(), rt.strokeStyle(4, "round"));
Ctx_seqLine(context, rt.point(x0, SeqScale_y_2(scale, 0)), rt.point(x1, SeqScale_y_2(scale, 0)), SeqColor_marker(), 7);
Ctx_seqLine(context, rt.point(scale.left, top), rt.point(scale.left, bottom), SeqColor_good(), 7);
$L2: for (const t of rt.iter(inside)) {

let p = SeqScale_point(scale, t, curve.value(t));
Ctx_seqLine(context, rt.point(scale.left, p.y), p, SeqColor_good(), 1.5, true);
Ctx_seqDot(context, p, SeqColor_good(), 5.5);
}
$L3: for (const t$2 of rt.iter([self.from, self.to])) {

Ctx_seqDot(context, SeqScale_point(scale, t$2, curve.value(t$2)), SeqColor_point(), 5.5);
}
}));
let $__builder2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = MappImageVisual_chip(self, ("A = " + mappInterval(MappCurve_name(curve, self.from), MappCurve_name(curve, self.to))), SeqColor_marker());
let $__builder1$2 = MappImageVisual_chip(self, ("f(A) = " + mappInterval(rt.seqNumber(low), rt.seqNumber(high))), SeqColor_good());
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Linker Rand", "Left end"), MappCurve_name(curve, self.from), ({ get: (() => self.from), set: (($0$4) => {
self.from = $0$4;
self.to = Math.max(self.to, ($0$4 + curve.step));
}) }), new rt.Range(curve.x.lowerBound, (curve.x.upperBound - curve.step), true), curve.step);
let $__builder4 = SeqSlider(rt.text("Rechter Rand", "Right end"), MappCurve_name(curve, self.to), ({ get: (() => self.to), set: (($0$5) => {
self.to = $0$5;
self.from = Math.min(self.from, ($0$5 - curve.step));
}) }), new rt.Range((curve.x.lowerBound + curve.step), curve.x.upperBound, true), curve.step);
let $__builder5;
if (rt.seq.isEmpty(inside)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Hier reichen die Randwerte, denn auf A geht die Kurve nur in eine Richtung. Suche ein A, bei dem das schiefgeht.", "Here the values at the ends suffice, because on A the curve goes in one direction only. Look for an A where this fails."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let naive = mappInterval(rt.seqNumber(Math.min(a, b)), rt.seqNumber(Math.max(a, b)));
let spots = mappList(rt.seq.map(inside, ((self$) => ((t$3) => MappCurve_name(self$, t$3)))(curve)));
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Aus den Rändern allein käme ") + naive + (" heraus. Das stimmt nicht, denn bei x = ") + spots + (" kehrt die Kurve um.")), ("" + ("The ends alone would give ") + naive + (". That is wrong, because the curve turns around at x = ") + spots + ".")));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", self.from), "selection", self.to);
return $__builder0$3;
}
export function MappImageVisual_choose(self, index) {
self.choice = index;
self.from = rt.seq.at([1, 2, (-0.5)], index);
self.to = rt.seq.at([3, 5, 0.5], index);
}
export function MappImageVisual_chip(self, text, color) {
return rt.v.background(rt.v.flex(rt.v.pad(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(15, "bold")), rt.color.ink), 1), 0.7), "vertical", 7), undefined, undefined, Infinity), rt.v.fill(rt.v.rounded(10), rt.alpha(color, 0.28)));
}
export const MappPreimageVisual = rt.struct("MappPreimageVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "low", w: 'State', d: () => 2.0 }, { n: "high", w: 'State', d: () => 7.0 }, { n: "found", w: 'State', d: () => rt.set([2]) }], { body: (self) => MappPreimageVisual_body(self) });
export function MappPreimageVisual_top(self) {
return ((self.choice === 0) ? 9 : 5);
}
export function MappPreimageVisual_middle(self) {
return ((self.choice === 0) ? 0 : 1);
}
export function MappPreimageVisual_reach(self, v) {
return ((self.choice === 0) ? Math.sqrt(v) : v);
}
export function MappPreimageVisual_pieces(self) {
return ((self.high < 0) ? 0 : ((self.low <= 0) ? 1 : 2));
}
export function MappPreimageVisual_name(self, v, side) {
let r = MappPreimageVisual_reach(self, v);
if (((self.choice === 1) || (r === rt.round(r)))) {
return rt.seqNumber((MappPreimageVisual_middle(self) + (side * r)));
}
return ((((side < 0) ? "−" : "") + "√") + rt.seqNumber(v));
}
export function MappPreimageVisual_preimage(self) {
$W2: { const $s1 = MappPreimageVisual_pieces(self);
if (rt.eq(0, $s1)) {
return "∅";
break $W2; }
if (rt.eq(1, $s1)) {
return mappInterval(MappPreimageVisual_name(self, self.high, (-1)), MappPreimageVisual_name(self, self.high, 1));
break $W2; }
{
return ((self.low === self.high) ? (((("{" + MappPreimageVisual_name(self, self.low, (-1))) + ", ") + MappPreimageVisual_name(self, self.low, 1)) + "}") : ((mappInterval(MappPreimageVisual_name(self, self.high, (-1)), MappPreimageVisual_name(self, self.low, (-1))) + " ∪ ") + mappInterval(MappPreimageVisual_name(self, self.low, 1), MappPreimageVisual_name(self, self.high, 1))));
break $W2; }
}
}
export function MappPreimageVisual_body(self) {
let curve = rt.seq.at(MappCurve_all(), self.choice);
let $__builder0$4 = rt.v.hapticWhen(rt.v.haptic(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(rt.seq.prefix(MappCurve_all(), 2), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.low = 2;
self.high = (($0$2 === 0) ? 7 : 4);
}) }));
let $__builder1 = SeqPlot(230, rt.text("Kurve mit waagerechtem Streifen und seinem Urbild auf der waagerechten Achse", "Curve with a horizontal strip and its preimage on the horizontal axis"), ((context, size) => {
let scale = MappCurve_scale(curve, size);
MappCurve_frame(curve, context, scale);
let y0 = SeqScale_y_2(scale, self.high); let y1 = SeqScale_y_2(scale, self.low);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, (y0 - 1.5), (size.width - scale.left), ((y1 - y0) + 3))), rt.alpha(SeqColor_marker(), 0.3));
Ctx_seqLine(context, rt.point(scale.left, y0), rt.point(scale.left, y1), SeqColor_marker(), 7);
if (!((MappPreimageVisual_pieces(self) > 0))) {
return;
}
let outer = MappPreimageVisual_reach(self, self.high); let inner = ((self.low <= 0) ? 0 : MappPreimageVisual_reach(self, self.low));
$L2: for (const side of rt.iter([(-1.0), 1.0])) {

let u = (MappPreimageVisual_middle(self) + (side * inner)); let v = (MappPreimageVisual_middle(self) + (side * outer));
rt.ctx.stroke(context, MappCurve_path(curve, u, v, scale), SeqColor_point(), rt.strokeStyle(4, "round"));
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, u), SeqScale_y_2(scale, 0)), rt.point(SeqScale_x_2(scale, v), SeqScale_y_2(scale, 0)), SeqColor_good(), 7);
$L4: for (const $i3 of rt.iter([[u, self.low], [v, self.high]])) {
if (!(true)) continue; let t = $i3[0]; let value = $i3[1]; if (!((value > 0))) continue;
let p = SeqScale_point(scale, t, value);
Ctx_seqLine(context, p, rt.point(p.x, SeqScale_y_2(scale, 0)), SeqColor_good(), 1.5, true);
Ctx_seqDot(context, p, SeqColor_point(), 5);
}
}
}));
let $__builder2 = rt.v.vstack(0, 8, (() => {
let $__builder0$2 = MappPreimageVisual_chip(self, ("C = " + mappInterval(rt.seqNumber(self.low), rt.seqNumber(self.high))), SeqColor_marker());
let $__builder1$2 = MappPreimageVisual_chip(self, ("f⁻¹(C) = " + MappPreimageVisual_preimage(self)), SeqColor_good());
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Unterer Rand", "Lower end"), rt.seqNumber(self.low), ({ get: (() => self.low), set: (($0$3) => {
self.low = $0$3;
self.high = Math.max(self.high, $0$3);
(($t5) => (self.found = $t5[0], $t5[1]))(rt.sets.insert(self.found, MappPreimageVisual_pieces(self)));
}) }), new rt.Range((-2), MappPreimageVisual_top(self), true));
let $__builder4 = SeqSlider(rt.text("Oberer Rand", "Upper end"), rt.seqNumber(self.high), ({ get: (() => self.high), set: (($0$4) => {
self.high = $0$4;
self.low = Math.min(self.low, $0$4);
(($t6) => (self.found = $t6[0], $t6[1]))(rt.sets.insert(self.found, MappPreimageVisual_pieces(self)));
}) }), new rt.Range((-2), MappPreimageVisual_top(self), true));
let $__builder5 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$3 = MappPreimageVisual_badge(self, rt.text("zwei Teile", "two parts"), 2);
let $__builder1$3 = MappPreimageVisual_badge(self, rt.text("ein Teil", "one part"), 1);
let $__builder2$2 = MappPreimageVisual_badge(self, rt.text("leer", "empty"), 0);
return rt.v.block($__builder0$3, $__builder1$3, $__builder2$2);
}));
let $__builder6 = SeqStatus(((rt.seq.count(self.found) === 3) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), MappPreimageVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "selection", self.low), "selection", self.high), "success", (rt.seq.count(self.found) === 3), ((_u, now) => now));
return $__builder0$4;
}
export function MappPreimageVisual_status(self) {
let end = ((rt.seq.count(self.found) === 3) ? rt.text(" Damit hast du alle drei Fälle gesehen.", " Now you have seen all three cases.") : "");
$W2: { const $s1 = MappPreimageVisual_pieces(self);
if (rt.eq(0, $s1)) {
return (rt.text("Kein Punkt der Kurve liegt im Streifen. Das Urbild ist leer, und das ist eine gültige Antwort.", "No point of the curve lies in the strip. The preimage is empty, and that is a valid answer.") + end);
break $W2; }
if (rt.eq(1, $s1)) {
return (rt.text("Der tiefste Punkt der Kurve liegt im Streifen, deshalb hängen linke und rechte Seite zusammen.", "The lowest point of the curve lies in the strip, so the left and the right side are connected.") + end);
break $W2; }
{
return (rt.text("Der tiefste Punkt liegt unter dem Streifen. Links und rechts davon landet je ein Teil in C.", "The lowest point lies below the strip. On each side of it one part lands in C.") + end);
break $W2; }
}
}
export function MappPreimageVisual_chip(self, text, color) {
return rt.v.background(rt.v.flex(rt.v.pad(rt.v.pad(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(15, "bold")), rt.color.ink), 1), 0.7), "vertical", 7), "horizontal", 12), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(10), rt.alpha(color, 0.28)));
}
export function MappPreimageVisual_badge(self, text, kind) {
let done = rt.seq.contains(self.found, kind);
return rt.v.a11yValue(rt.v.a11yChildren(rt.v.flex(rt.v.color(rt.v.hstack(undefined, 5, (() => {
let $__builder0 = rt.v.font(rt.v.icon((done ? "checkmark.circle.fill" : "circle")), rt.systemFont(13, "bold"));
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(text), rt.appFont(14, "semibold")), 1), 0.8);
return rt.v.block($__builder0, $__builder1);
})), (done ? SeqColor_good() : rt.color.secondary)), undefined, undefined, Infinity, 30), "combine"), (done ? rt.text("gefunden", "found") : rt.text("noch offen", "still open")));
}
export const MappRestVisual = rt.struct("MappRestVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "picked", w: 'State', d: () => rt.set([]) }, { n: "last", w: 'State', d: () => null }, { n: "aligned", w: 'State', d: () => false }], { body: (self) => MappRestVisual_body(self) });
export const MappRestVisual_targets = rt.lazy(() => [rt.set([1]), rt.set([3]), rt.set([0, 2])]);
export const MappRestVisual_numbers = rt.lazy(() => [...rt.iter(new rt.Range((-8), 11, true))]);
export function MappRestVisual_rest(self, n) {
return (((n % 4) + 4) % 4);
}
export function MappRestVisual_body(self) {
let target = rt.seq.at(MappRestVisual_targets(), self.choice);
let wanted = rt.set(rt.seq.filter(MappRestVisual_numbers(), (($0) => rt.seq.contains(target, MappRestVisual_rest(self, $0)))));
let done = rt.eq(self.picked, wanted);
let $__builder0$6 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.label("C ="), rt.appFont(15, "bold")), rt.color.secondary);
let $__builder1 = SeqChips(["\\(\\{1\\}\\)", "\\(\\{3\\}\\)", "\\(\\{0, 2\\}\\)"], ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.picked = rt.set([]);
self.last = null;
}) }));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = rt.v.background(rt.v.padAll(rt.v.lazyGrid(rt.seq.repeat(rt.v.gridItem(null, 6), (self.aligned ? 4 : 5)), undefined, 6, undefined, (() => {
let $__builder0$5 = rt.v.each(MappRestVisual_numbers(), (($k1) => $k1), ((n) => {
let isOn = rt.seq.contains(self.picked, n); let right = rt.seq.contains(wanted, n);
let $__builder0$4 = rt.v.a11yValue(rt.v.button((() => rt.animate(null, (() => {
if (isOn) {
(($t2) => (self.picked = $t2[0], $t2[1]))(rt.sets.remove(self.picked, n));
} else {
(($t3) => (self.picked = $t3[0], $t3[1]))(rt.sets.insert(self.picked, n));
}
self.last = n;
}))), (() => {
let $__builder0$3 = rt.v.overlay(rt.v.background(rt.v.frame(rt.v.flex(rt.v.color(rt.v.font(rt.v.text(rt.seqNumber(n)), rt.appFont(17, "bold")), (isOn ? rt.color.white : rt.color.ink)), undefined, undefined, Infinity), undefined, 44), rt.v.fill(rt.v.rounded(10), ((!isOn) ? rt.color.card : (right ? SeqColor_good() : SeqColor_bad())))), rt.v.stroke(rt.v.rounded(10), rt.color.border));
return $__builder0$3;
})), (isOn ? rt.text("ausgewählt", "selected") : ""));
return $__builder0$4;
}));
return $__builder0$5;
})), 10), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2 = SeqStatus((done ? SeqStatus_Mood.good : (rt.eq(rt.opt(self.last, (($0$3) => (rt.seq.contains(self.picked, $0$3) && (!rt.seq.contains(wanted, $0$3))))), true) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), MappRestVisual_status(self, target, wanted, done));
let $__builder3 = null;
if ((done || self.aligned)) {
let $__builder4 = SeqButton((self.aligned ? rt.text("Zurück in Fünferreihen", "Back to rows of five") : rt.text("In Viererreihen legen", "Arrange in rows of four")), "square.grid.3x3", undefined, (() => (self.aligned = !self.aligned)));
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
})), "selection", self.picked), "success", done, ((_u, now) => now));
return $__builder0$6;
}
export function MappRestVisual_status(self, target, wanted, done) {
if (done) {
if (self.aligned) {
return rt.text("In Viererreihen steht jeder Rest in einer eigenen Spalte. Das Urbild besteht aus ganzen Spalten, und sie gehen in beide Richtungen weiter.", "In rows of four every remainder has its own column. The preimage consists of whole columns, and they continue in both directions.");
}
return ((self.choice === 2) ? rt.text("Geschafft. Rest 0 oder 2 haben genau die geraden Zahlen.", "Done. Exactly the even numbers have remainder 0 or 2.") : rt.text("Geschafft. Die Zahlen liegen immer 4 auseinander, auch im Negativen.", "Done. The numbers are always 4 apart, also among the negatives."));
}
let $c1, n; if (!(($c1 = self.last, true) && $c1 != null && (n = $c1, true))) {
return rt.text("Tippe alle Zahlen an, deren Rest beim Teilen durch 4 in C liegt.", "Tap all numbers whose remainder on division by 4 lies in C.");
}
let r = MappRestVisual_rest(self, n); let q = Math.trunc((n - r) / 4);
let line = (((rt.seqNumber(n) + " = 4 · ") + ((q < 0) ? (("(" + rt.seqNumber(q)) + ")") : ("" + rt.int(q)))) + ("" + (" + ") + rt.int(r)));
if (!(rt.seq.contains(self.picked, n))) {
return rt.text(("" + line + (". Der Rest ist ") + rt.int(r) + "."), ("" + line + (". The remainder is ") + rt.int(r) + "."));
}
let missing = rt.seq.count(rt.sets.subtracting(wanted, self.picked));
return (rt.seq.contains(wanted, n) ? (rt.text(("" + line + (". Der Rest ") + rt.int(r) + (" liegt in C. ")), ("" + line + (". The remainder ") + rt.int(r) + (" lies in C. "))) + ((missing === 0) ? rt.text("Nimm noch die orangen weg.", "Now remove the orange ones.") : rt.text(("" + ("Es fehlen noch ") + rt.int(missing) + "."), ("" + rt.int(missing) + (" still missing."))))) : rt.text(("" + line + (". Der Rest ist ") + rt.int(r) + (", und der liegt nicht in C.")), ("" + line + (". The remainder is ") + rt.int(r) + (", and that is not in C."))));
}
export const MappNightsVisual = rt.struct("MappNightsVisual", 'view', [{ n: "friday", w: 'State', d: () => rt.set([0, 1, 3]) }, { n: "saturday", w: 'State', d: () => rt.set([1, 2, 3]) }], { body: (self) => MappNightsVisual_body(self) });
export function MappNightsVisual_image(self, people) {
return rt.set(rt.seq.map(people, (($0) => rt.seq.at(MappHouse_sizes(), $0))));
}
export function MappNightsVisual_body(self) {
let both = rt.sets.intersection(self.friday, self.saturday);
let traces = rt.sets.intersection(MappNightsVisual_image(self, self.friday), MappNightsVisual_image(self, self.saturday));
let extra = rt.seq.sorted(rt.sets.subtracting(traces, MappNightsVisual_image(self, both)));
let $__builder0$8 = rt.v.hapticWhen(rt.v.haptic(rt.v.haptic(SeqCard((() => {
let $__builder0$5 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.hstack(undefined, 4, (() => {
let $__builder0 = rt.v.frame(rt.v.label(" "), 46);
let $__builder1$2 = rt.v.each(rt.seq.indices(MappHouse_names()), (($k1) => $k1), ((i) => {
let $__builder0$3 = rt.v.flex(rt.v.vstack(undefined, 1, (() => {
let $__builder0$2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(MappHouse_names(), i)), rt.appFont(12, "bold")), rt.color.ink), 1), 0.8);
let $__builder1 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(rt.seq.at(MappHouse_sizes(), i)))), rt.appFont(13, "bold")), (rt.seq.contains(extra, rt.seq.at(MappHouse_sizes(), i)) ? SeqColor_bad() : rt.color.secondary));
return rt.v.block($__builder0$2, $__builder1);
})), undefined, undefined, Infinity);
return $__builder0$3;
}));
return rt.v.block($__builder0, $__builder1$2);
}));
let $__builder1$3 = MappNightsVisual_row(self, "A", rt.text("Freitag", "Friday"), rt.binding(self, "friday"), extra);
let $__builder2 = MappNightsVisual_row(self, "B", rt.text("Samstag", "Saturday"), rt.binding(self, "saturday"), extra);
return rt.v.block($__builder0$4, $__builder1$3, $__builder2);
})), 10), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder1$5 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$6 = MappNightsVisual_line(self, "\\(f(A) \\cap f(B)\\)", rt.text("Größen in beiden Nächten", "Sizes in both nights"), mappSizes(traces), (rt.seq.isEmpty(extra) ? rt.color.ink : SeqColor_bad()));
let $__builder1$4 = MappNightsVisual_line(self, "\\(A \\cap B\\)", rt.text("beide Nächte da", "there both nights"), mappSet(rt.seq.map(rt.seq.sorted(both), (($0) => rt.seq.at(MappHouse_names(), $0)))), rt.color.ink);
let $__builder2$2 = MappNightsVisual_line(self, "\\(f(A \\cap B)\\)", rt.text("deren Größen", "their sizes"), mappSizes(MappNightsVisual_image(self, both)), rt.color.ink);
return rt.v.block($__builder0$6, $__builder1$4, $__builder2$2);
}));
let $__builder2$4 = rt.v.hstack(0.5, 10, (() => {
let $__builder0$7 = SeqStatus((rt.seq.isEmpty(extra) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good), MappNightsVisual_status(self, traces, extra));
let $__builder1$6 = null;
if ((!rt.eq(self.friday, rt.set([0, 1, 3])) || !rt.eq(self.saturday, rt.set([1, 2, 3])))) {
let $__builder2$3 = SeqResetButton((() => {
self.friday = rt.set([0, 1, 3]);
self.saturday = rt.set([1, 2, 3]);
}));
let $__builder3 = $__builder2$3;
$__builder1$6 = rt.v.maybe($__builder3);
} else {
$__builder1$6 = rt.v.maybe(null);
}
return rt.v.block($__builder0$7, $__builder1$6);
}));
return rt.v.block($__builder0$5, $__builder1$5, $__builder2$4);
})), "selection", self.friday), "selection", self.saturday), "success", rt.seq.isEmpty(extra), ((_u, now) => (!now)));
return $__builder0$8;
}
export function MappNightsVisual_status(self, traces, extra) {
{ let $c1, size; if (($c1 = rt.seq.first(extra), true) && $c1 != null && (size = $c1, true)) {
let a = mappList(rt.seq.map(rt.seq.filter(rt.seq.sorted(self.friday), (($0) => (rt.seq.at(MappHouse_sizes(), $0) === size))), (($0$2) => rt.seq.at(MappHouse_names(), $0$2))));
let b = mappList(rt.seq.map(rt.seq.filter(rt.seq.sorted(self.saturday), (($0$3) => (rt.seq.at(MappHouse_sizes(), $0$3) === size))), (($0$4) => rt.seq.at(MappHouse_names(), $0$4))));
return rt.text(("" + ("Gefunden: Größe ") + rt.int(size) + (" kann in beiden Nächten auftauchen, ohne dass jemand mit ") + rt.int(size) + (" zweimal da war. Am Freitag ") + a + (", am Samstag ") + b + "."), ("" + ("Found: size ") + rt.int(size) + (" can show up in both nights without anybody wearing ") + rt.int(size) + (" being there twice. On Friday ") + a + (", on Saturday ") + b + "."));
} }
if (rt.seq.isEmpty(traces)) {
return rt.text("Keine Größe kann in beiden Nächten auftauchen. Schick mehr Leute ins Haus.", "No size can show up in both nights. Send more people to the house.");
}
return rt.text("Noch passt beides zusammen: Jede doppelte Größe gehört zu jemandem, der wirklich zweimal da war.", "So far both agree: every repeated size belongs to somebody who really was there twice.");
}
export function MappNightsVisual_row(self, letter, night, people, extra) {
return rt.v.hstack(undefined, 4, (() => {
let $__builder0$2 = rt.v.frame(rt.v.vstack(0, 0, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(letter), rt.appFont(16, "bold")), rt.color.ink);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(night), rt.appFont(11, "semibold")), rt.color.secondary), 1), 0.7);
return rt.v.block($__builder0, $__builder1);
})), 46, undefined, rt.al.leading);
let $__builder1$3 = rt.v.each(rt.seq.indices(MappHouse_names()), (($k1) => $k1), ((i) => {
let isOn = rt.seq.contains(people.get(), i);
let color = (rt.seq.contains(extra, rt.seq.at(MappHouse_sizes(), i)) ? SeqColor_bad() : SeqColor_point());
let $__builder0$5 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => (() => { if (isOn) {
return (($t2) => (people.set($t2[0]), $t2[1]))(rt.sets.remove(people.get(), i));
} else {
return (($t3) => (people.set($t3[0]), $t3[1]))(rt.sets.insert(people.get(), i));
} })()))), (() => {
let $__builder0$4 = rt.v.frame(rt.v.flex(rt.v.overlayOf(rt.v.overlay(rt.v.fill(rt.v.rounded(10), (isOn ? rt.alpha(color, 0.2) : rt.color.card)), rt.v.stroke(rt.v.rounded(10), (isOn ? rt.alpha(color, 0.7) : rt.color.border))), undefined, (() => {
let $__builder0$3 = null;
if (isOn) {
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.icon("shoeprints.fill"), rt.systemFont(15, "bold")), color);
let $__builder2 = $__builder1$2;
$__builder0$3 = rt.v.maybe($__builder2);
} else {
$__builder0$3 = rt.v.maybe(null);
}
return $__builder0$3;
})), undefined, undefined, Infinity), undefined, 44);
return $__builder0$4;
})), ((rt.seq.at(MappHouse_names(), i) + ", ") + night)), (isOn ? rt.text("da", "there") : rt.text("nicht da", "not there")));
return $__builder0$5;
}));
return rt.v.block($__builder0$2, $__builder1$3);
}));
}
export function MappNightsVisual_line(self, formula, note, value, color) {
let title = rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.fixed(rt.v.math(formula, 16)), rt.color.ink);
let $__builder1 = rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(note), rt.appFont(12, "medium")), rt.color.secondary), 1);
return rt.v.block($__builder0, $__builder1);
}));
let result = rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(value), rt.appFont(15, "bold")), color), 1);
return rt.v.a11yChildren(rt.v.fits(null, (() => {
let $__builder0$3 = rt.v.hstack("first", 8, (() => {
let $__builder0$2 = title;
let $__builder1$2 = rt.v.spacer(4);
let $__builder2 = result;
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder1$4 = rt.v.vstack(0, 2, (() => {
let $__builder0$4 = title;
let $__builder1$3 = rt.v.flex(rt.v.minScale(result, 0.8), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.trailing);
return rt.v.block($__builder0$4, $__builder1$3);
}));
return rt.v.block($__builder0$3, $__builder1$4);
})), "combine");
}
export const MappChainVisual = rt.struct("MappChainVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 2.0 }], { body: (self) => MappChainVisual_body(self) });
export function MappChainVisual_f(self, v) {
return (v + 1);
}
export function MappChainVisual_g(self, v) {
return ((self.choice === 0) ? (v * v) : (v + 3));
}
export function MappChainVisual_body(self) {
let first = MappChainVisual_f(self, self.x); let second = MappChainVisual_g(self, self.x);
let gf = MappChainVisual_g(self, first); let fg = MappChainVisual_f(self, second);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.color(rt.v.fixed(rt.v.math("\\(f(x) = x + 1\\)", 15)), rt.color.ink);
let $__builder1 = rt.v.spacer(0);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqChips(["\\(g(x) = x^2\\)", "\\(g(x) = x + 3\\)"], rt.binding(self, "choice"));
let $__builder2 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 14, (() => {
let $__builder0$3 = MappChainVisual_chain(self, "\\((g \\circ f)(x)\\)", rt.text("erst f, dann g", "first f, then g"), ["f", "g"], [self.x, first, gf], (gf === fg));
let $__builder1$3 = MappChainVisual_chain(self, "\\((f \\circ g)(x)\\)", rt.text("erst g, dann f", "first g, then f"), ["g", "f"], [self.x, second, fg], (gf === fg));
return rt.v.block($__builder0$3, $__builder1$3);
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder3 = SeqSlider(rt.text("Eingabe x", "Input x"), ("x = " + rt.seqNumber(self.x)), rt.binding(self, "x"), new rt.Range((-4), 4, true));
let $__builder4 = SeqStatus(((gf === fg) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), MappChainVisual_status(self, gf, fg));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "selection", self.x);
return $__builder0$4;
}
export function MappChainVisual_status(self, gf, fg) {
if ((self.choice === 1)) {
return rt.text("Bei diesem Paar kommt immer dasselbe heraus, nämlich x + 4. Das ist eine Ausnahme.", "For this pair the result is always the same, namely x + 4. That is an exception.");
}
return ((gf === fg) ? rt.text("Bei x = 0 stimmen beide überein. Gleiche Abbildungen wären sie nur, wenn das bei jedem x so wäre.", "At x = 0 both agree. They would be equal mappings only if this held for every x.") : rt.text(("" + rt.seqNumber(gf) + (" und ") + rt.seqNumber(fg) + (": Die Reihenfolge ändert das Ergebnis. Gibt es ein x, bei dem beide übereinstimmen?")), ("" + rt.seqNumber(gf) + (" and ") + rt.seqNumber(fg) + (": the order changes the result. Is there an x where both agree?"))));
}
export function MappChainVisual_chain(self, formula, note, names, values, equal) {
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.vstack(0, 8, (() => {
let $__builder0$2 = rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.fixed(rt.v.math(formula, 16)), rt.color.ink);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(note), rt.appFont(13, "medium")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$3 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$3 = MappChainVisual_box(self, rt.seq.at(values, 0), rt.color.brandYellow, rt.color.navy);
let $__builder1$2 = MappChainVisual_arrow(self, rt.seq.at(names, 0));
let $__builder2 = MappChainVisual_box(self, rt.seq.at(values, 1), rt.color.card, rt.color.ink);
let $__builder3 = MappChainVisual_arrow(self, rt.seq.at(names, 1));
let $__builder4 = MappChainVisual_box(self, rt.seq.at(values, 2), (equal ? SeqColor_good() : SeqColor_bad()), rt.color.white);
return rt.v.block($__builder0$3, $__builder1$2, $__builder2, $__builder3, $__builder4);
}));
return rt.v.block($__builder0$2, $__builder1$3);
})), "ignore"), ((note + ": ") + rt.seq.joined(rt.seq.map(values, (($0) => rt.seqNumber($0))), ", ")));
}
export function MappChainVisual_box(self, value, fill, ink) {
return rt.v.overlay(rt.v.background(rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value)), rt.appFont(18, "bold"))), ink), 56, 40), rt.v.fill(rt.v.rounded(11), fill)), rt.v.stroke(rt.v.rounded(11), rt.color.border));
}
export function MappChainVisual_arrow(self, name) {
return rt.v.flex(rt.v.vstack(undefined, 0, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(name), rt.appFont(14, "bold")), SeqColor_point());
let $__builder1 = rt.v.color(rt.v.font(rt.v.icon("arrow.right"), rt.systemFont(15, "bold")), SeqColor_point());
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity);
}
