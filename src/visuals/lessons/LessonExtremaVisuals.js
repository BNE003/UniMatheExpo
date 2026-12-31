// Erzeugt mit `npm run port-visuals` aus LessonExtremaVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const ExtColor_up = rt.lazy(() => SeqColor_point());
export const ExtColor_down = rt.lazy(() => SeqColor_bad());
export function ExtColor_sign(value) {
return ((Math.abs(value) < 1e-9) ? rt.color.tertiary : ((value > 0) ? ExtColor_up() : ExtColor_down()));
}
export const ExtScene = rt.struct("ExtScene", 'plain', [{ n: "center" }, { n: "yaw" }, { n: "unit" }, { n: "lift" }, { n: "tilt", fixed: true, d: () => 0.5 }]);
export function ExtScene_init(center, yaw, unit, lift) {
const self = { v: ExtScene.raw() };
self.v = rt.w(self.v, "center", center);
self.v = rt.w(self.v, "yaw", ((yaw * Math.PI) / 180));
self.v = rt.w(self.v, "unit", unit);
self.v = rt.w(self.v, "lift", lift);
return self.v;
return self.v;
}
export function ExtScene_depth(self, x, y) {
return ((x * Math.sin(self.yaw)) + (y * Math.cos(self.yaw)));
}
export function ExtScene_point(self, x, y, z) {
let across = ((x * Math.cos(self.yaw)) - (y * Math.sin(self.yaw)));
let up = (((ExtScene_depth(self, x, y) * self.tilt) * self.unit) + (z * self.lift));
return rt.point((self.center.x + (across * self.unit)), (self.center.y - up));
}
export function Ctx_extSurface(self, scene, rx, ry, limit, f) {
let rings = 12; let sectors = 48;
let grid = [];
$L1: for (const i of rt.iter(new rt.Range(0, rings, true))) {

let r = (i / rings);
(grid = rt.seq.append(grid, rt.seq.map(new rt.Range(0, sectors, true), ((j) => {
let angle = (((2 * Math.PI) * j) / sectors);
let x = ((rx * r) * Math.cos(angle)); let y = ((ry * r) * Math.sin(angle));
return [x, y, f(x, y)];
}))));
}
let tiles = [];
$L2: for (const i$2 of rt.iter(new rt.Range(0, rings, false))) {

$L3: for (const j$2 of rt.iter(new rt.Range(0, sectors, false))) {

let a = rt.seq.at(rt.seq.at(grid, i$2), j$2); let b = rt.seq.at(rt.seq.at(grid, (i$2 + 1)), (j$2 + 1));
(tiles = rt.seq.append(tiles, [ExtScene_depth(scene, ((a[0] + b[0]) / 2), ((a[1] + b[1]) / 2)), i$2, j$2]));
}
}
(tiles = rt.seq.sortedBy(tiles, (($0, $1) => ($0[0] > $1[0]))));
$L4: for (const tile of rt.iter(tiles)) {

let corners = [rt.seq.at(rt.seq.at(grid, tile[1]), tile[2]), rt.seq.at(rt.seq.at(grid, (tile[1] + 1)), tile[2]), rt.seq.at(rt.seq.at(grid, (tile[1] + 1)), (tile[2] + 1)), rt.seq.at(rt.seq.at(grid, tile[1]), (tile[2] + 1))];
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(corners, (($0$2) => ExtScene_point(scene, $0$2[0], $0$2[1], $0$2[2])))));
(path = rt.paths.close(path));
let mean = (rt.seq.reduce(corners, 0, (($0$3, $1$2) => ($0$3 + $1$2[2]))) / 4);
let strength = Math.min(1, (Math.abs(mean) / limit));
let color = ((mean >= 0) ? ExtColor_up() : ExtColor_down());
rt.ctx.fill(self, path, rt.color.card);
rt.ctx.fill(self, path, rt.alpha(color, (0.14 + (0.6 * strength))));
rt.ctx.stroke(self, path, rt.alpha(color, 0.35), 0.6);
}
}
export function Ctx_extSigned(self, points, width) {
$L2: for (const $i1 of rt.iter(rt.seq.zip(points, rt.seq.dropFirst(points)))) {
if (!(true)) continue; let a = $i1[0]; let b = $i1[1];
let path = rt.paths.empty();
(path = rt.paths.move(path, a[0]));
(path = rt.paths.line(path, b[0]));
rt.ctx.stroke(self, path, ExtColor_sign(((a[1] + b[1]) / 2)), rt.strokeStyle(width, "round"));
}
}
export function Ctx_extContour(self, scale, level, cells, color, width, f) {
let dx = ((scale.x.upperBound - scale.x.lowerBound) / cells);
let dy = ((scale.y.upperBound - scale.y.lowerBound) / cells);
let values = rt.seq.map(new rt.Range(0, cells, true), ((i) => rt.seq.map(new rt.Range(0, cells, true), ((j) => (f((scale.x.lowerBound + (i * dx)), (scale.y.lowerBound + (j * dy))) - level)))));
let path = rt.paths.empty();
$L1: for (const i$2 of rt.iter(new rt.Range(0, cells, false))) {

$L2: for (const j$2 of rt.iter(new rt.Range(0, cells, false))) {

let corners = [[i$2, j$2], [(i$2 + 1), j$2], [(i$2 + 1), (j$2 + 1)], [i$2, (j$2 + 1)]];
let hits = [];
$L3: for (const k of rt.iter(new rt.Range(0, 4, false))) {

let p = rt.seq.at(corners, k); let q = rt.seq.at(corners, ((k + 1) % 4));
let u = rt.seq.at(rt.seq.at(values, p[0]), p[1]); let v = rt.seq.at(rt.seq.at(values, q[0]), q[1]);
if (!(!rt.eq((u < 0), (v < 0)))) {
continue $L3;
}
let t = (u / (u - v));
let gx = (p[0] + (t * (q[0] - p[0])));
let gy = (p[1] + (t * (q[1] - p[1])));
(hits = rt.seq.append(hits, SeqScale_point(scale, (scale.x.lowerBound + (gx * dx)), (scale.y.lowerBound + (gy * dy)))));
}
if ((rt.seq.count(hits) >= 2)) {
(path = rt.paths.move(path, rt.seq.at(hits, 0)));
(path = rt.paths.line(path, rt.seq.at(hits, 1)));
}
if ((rt.seq.count(hits) === 4)) {
(path = rt.paths.move(path, rt.seq.at(hits, 2)));
(path = rt.paths.line(path, rt.seq.at(hits, 3)));
}
}
}
rt.ctx.stroke(self, path, color, width);
}
export const ExtLegend = rt.struct("ExtLegend", 'view', [{ n: "items" }], { body: (self) => ExtLegend_body(self) });
export function ExtLegend_body(self) {
let $__builder0$4 = rt.v.a11yChildren((((self$) => ((content) => rt.v.layout(self$, content)))(rt.v.flowLayout(14, 6)))((() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(self.items), (($k1) => $k1), ((index) => {
let $__builder0$2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), rt.seq.at(self.items, index)[0]), 9, 9);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(rt.seq.at(self.items, index)[1]), rt.appFont(13, "medium")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
}));
return $__builder0$2;
}));
return $__builder0$3;
})), "combine");
return $__builder0$4;
}
export function extHigherLower() {
return [[ExtColor_up(), rt.text("höher als der Punkt", "higher than the point")], [ExtColor_down(), rt.text("tiefer als der Punkt", "lower than the point")]];
}
export function extPassHeight(x, y) {
return ((((2 * x) * x) - (((x * x) * x) * x)) - (y * y));
}
export const ExtPassVisual = rt.struct("ExtPassVisual", 'view', [{ n: "angle", w: 'State', d: () => 0.0 }], { body: (self) => ExtPassVisual_body(self) });
export const ExtPassVisual_rx = rt.lazy(() => 1.45);
export const ExtPassVisual_ry = rt.lazy(() => 1.1);
export function ExtPassVisual_path(self, steps = 80) {
let c = Math.cos(((self.angle * Math.PI) / 180)); let d = Math.sin(((self.angle * Math.PI) / 180));
let reach = (1 / Math.sqrt((((c * c) / (ExtPassVisual_rx() * ExtPassVisual_rx())) + ((d * d) / (ExtPassVisual_ry() * ExtPassVisual_ry())))));
return rt.seq.map(new rt.Range(0, steps, true), ((k) => {
let s = (reach * (((2 * k) / steps) - 1));
return [s, (s * c), (s * d), extPassHeight((s * c), (s * d))];
}));
}
export function ExtPassVisual_body(self) {
let c = Math.cos(((self.angle * Math.PI) / 180)); let d = Math.sin(((self.angle * Math.PI) / 180));
let lowest = (((2 * c) * c) > (d * d));
let track = ExtPassVisual_path(self);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(215, rt.text(("" + ("Landschaft mit zwei Gipfeln und einem Pass, Weg in Richtung ") + rt.int(Math.trunc(self.angle)) + (" Grad")), ("" + ("Landscape with two peaks and a pass, path at ") + rt.int(Math.trunc(self.angle)) + (" degrees"))), ((context, size) => {
let scene = ExtScene_init(rt.point((size.width / 2), (size.height * 0.47)), 24, 94, 42);
Ctx_extSurface(context, scene, ExtPassVisual_rx(), ExtPassVisual_ry(), 1.1, extPassHeight);
let way = rt.paths.empty();
(way = rt.paths.lines(way, rt.seq.map(track, (($0) => ExtScene_point(scene, $0[1], $0[2], $0[3])))));
rt.ctx.stroke(context, way, rt.color.navy, rt.strokeStyle(6.5, "round", "round"));
rt.ctx.stroke(context, way, SeqColor_marker(), rt.strokeStyle(4, "round", "round"));
Ctx_seqDot(context, ExtScene_point(scene, 0, 0, 0), rt.color.navy, 7);
Ctx_seqDot(context, ExtScene_point(scene, 0, 0, 0), SeqColor_marker(), 4.5);
}));
let $__builder1 = SeqPlot(120, rt.text("Höhenprofil entlang des Weges", "Height profile along the path"), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range((-1.5), 1.5, true), new rt.Range((-1.4), 1.25, true), size$2, undefined, 12);
Ctx_seqAxes(context$2, scale, [], [(-1), 0, 1], 0);
Ctx_extSigned(context$2, rt.seq.map(track, (($0$2) => [SeqScale_point(scale, $0$2[0], $0$2[3]), $0$2[3]])), 3.5);
Ctx_seqDot(context$2, SeqScale_point(scale, 0, 0), rt.color.navy, 7);
Ctx_seqDot(context$2, SeqScale_point(scale, 0, 0), SeqColor_marker(), 4.5);
Ctx_seqLabel(context$2, "Pass", rt.point(SeqScale_x_2(scale, 0), (SeqScale_y_2(scale, 0) + (lowest ? 17 : (-17)))), undefined, rt.color.ink, 12, true);
}));
let $__builder2 = SeqSlider(rt.text("Wegrichtung", "Direction"), ("" + rt.int(Math.trunc(self.angle)) + ("°")), rt.binding(self, "angle"), new rt.Range(0, 180, true), 5);
let $__builder3 = ExtLegend([[ExtColor_up(), rt.text("höher als der Pass", "higher than the pass")], [ExtColor_down(), rt.text("tiefer als der Pass", "lower than the pass")]]);
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, ExtPassVisual_status(self, lowest));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", lowest);
return $__builder0$2;
}
export function ExtPassVisual_status(self, lowest) {
$W2: { const $s1 = Math.trunc(self.angle);
if (rt.eq(0, $s1) || rt.eq(180, $s1)) {
return rt.text("Der Gratweg von Gipfel zu Gipfel. Nahe am Pass geht es zu beiden Seiten hinauf: „Tiefster Punkt“ stimmt. Drehe weiter.", "The ridge path from peak to peak. Near the pass it rises on both sides: “Lowest point” is right. Keep turning.");
break $W2; }
if (rt.eq(90, $s1)) {
return rt.text("Die Passstraße von Tal zu Tal. Es geht zu beiden Seiten hinunter: „Höchster Punkt“ stimmt.", "The pass road from valley to valley. It falls on both sides: “Highest point” is right.");
break $W2; }
{
return (lowest ? rt.text("Nahe am Pass geht es zu beiden Seiten hinauf. In dieser Richtung ist er der tiefste Punkt.", "Near the pass it rises on both sides. In this direction it is the lowest point.") : rt.text("Es geht zu beiden Seiten hinunter. In dieser Richtung ist der Pass der höchste Punkt.", "It falls on both sides. In this direction the pass is the highest point."));
break $W2; }
}
}
export const ExtCrossVisual = rt.struct("ExtCrossVisual", 'view', [{ n: "x", w: 'State', d: () => 0.5 }, { n: "y", w: 'State', d: () => 0.5 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => ExtCrossVisual_body(self) });
export const ExtCrossVisual_targets = rt.lazy(() => [[1, 0], [(-1), 0], [0, 1], [0, (-1)]]);
export function ExtCrossVisual_hit(self, x, y) {
return rt.seq.firstIndexWhere(ExtCrossVisual_targets(), (($0) => ((Math.abs(($0[0] - x)) < 1e-6) && (Math.abs(($0[1] - y)) < 1e-6))));
}
export function ExtCrossVisual_collect(self) {
{ let $c1, index; if (($c1 = ExtCrossVisual_hit(self, self.x, self.y), true) && $c1 != null && (index = $c1, true)) {
(($t2) => (self.found = $t2[0], $t2[1]))(rt.sets.insert(self.found, index));
} }
}
export function ExtCrossVisual_body(self) {
let fx = ((((3 * self.x) * self.x) + ((3 * self.y) * self.y)) - 3);
let fy = ((6 * self.x) * self.y);
let $__builder0$3 = rt.v.haptic(rt.v.change(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(242, rt.text(("" + ("Kreis für f x gleich null und Achsenkreuz für f y gleich null, eigener Punkt bei ") + rt.seqNumber(self.x) + (", ") + rt.seqNumber(self.y)), ("" + ("Circle for f x equals zero and axes for f y equals zero, your point at ") + rt.seqNumber(self.x) + (", ") + rt.seqNumber(self.y))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2), 2, true), new rt.Range((-1.5), 1.5, true), size);
Ctx_seqAxes(context, scale, [(-1), 0, 1], [(-1), 0, 1], 0);
Ctx_seqLine(context, SeqScale_point(scale, (-2), 0), SeqScale_point(scale, 2, 0), rt.color.secondary, 3);
Ctx_seqLine(context, SeqScale_point(scale, 0, (-1.5)), SeqScale_point(scale, 0, 1.5), rt.color.secondary, 3);
let corner = SeqScale_point(scale, (-1), 1); let opposite = SeqScale_point(scale, 1, (-1));
let circle = rt.rect(corner.x, corner.y, (opposite.x - corner.x), (opposite.y - corner.y));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), circle), SeqColor_point(), 3);
Ctx_seqLabel(context, "fₓ = 0", SeqScale_point(scale, 0.98, 0.98), undefined, SeqColor_point(), 13, true);
Ctx_seqLabel(context, "fᵧ = 0", SeqScale_point(scale, 1.68, 0.21), undefined, rt.color.secondary, 13, true);
$L1: for (const index of rt.iter(self.found)) {

Ctx_seqDot(context, SeqScale_point(scale, rt.seq.at(ExtCrossVisual_targets(), index)[0], rt.seq.at(ExtCrossVisual_targets(), index)[1]), SeqColor_good(), 6, true);
}
let own = SeqScale_point(scale, self.x, self.y);
Ctx_seqDot(context, own, rt.color.navy, 8);
Ctx_seqDot(context, own, SeqColor_marker(), 5.5);
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = ExtCrossVisual_value(self, "\\(f_x\\)", fx);
let $__builder1 = ExtCrossVisual_value(self, "\\(f_y\\)", fy);
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider("x", ("x = " + rt.seqNumber(self.x)), rt.binding(self, "x"), new rt.Range((-1.5), 1.5, true), 0.25);
let $__builder3 = SeqSlider("y", ("y = " + rt.seqNumber(self.y)), rt.binding(self, "y"), new rt.Range((-1.5), 1.5, true), 0.25);
let $__builder4 = SeqStatus(((rt.seq.count(self.found) === 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ExtCrossVisual_status(self, fx, fy));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), self.x, undefined, (() => ExtCrossVisual_collect(self))), self.y, undefined, (() => ExtCrossVisual_collect(self))), "success", rt.seq.count(self.found));
return $__builder0$3;
}
export function ExtCrossVisual_value(self, name, number) {
let zero = (Math.abs(number) < 1e-9);
return rt.v.background(rt.v.flex(rt.v.color(rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.fixed(rt.v.math(name, 16, true));
let $__builder1 = rt.v.tabular(rt.v.font(rt.v.text(("= " + rt.seqNumber(number))), rt.appFont(16, "bold")));
return rt.v.block($__builder0, $__builder1);
})), (zero ? SeqColor_good() : rt.color.ink)), undefined, undefined, Infinity, 40), rt.v.fill(rt.v.rounded(12), (zero ? rt.alpha(SeqColor_good(), 0.14) : rt.color.background)));
}
export function ExtCrossVisual_status(self, fx, fy) {
if ((rt.seq.count(self.found) === 4)) {
return rt.text("Alle vier gefunden. Zwei liegen auf der x-Achse, zwei auf der y-Achse: Das sind die beiden Fälle der Rechnung.", "All four found. Two lie on the x-axis, two on the y-axis: these are the two cases of the calculation.");
}
let zeroX = (Math.abs(fx) < 1e-9); let zeroY = (Math.abs(fy) < 1e-9);
if ((zeroX && zeroY)) {
return rt.text(("" + ("Treffer, beide Ableitungen sind null. Gefunden: ") + rt.int(rt.seq.count(self.found)) + (" von 4.")), ("" + ("Hit, both derivatives are zero. Found: ") + rt.int(rt.seq.count(self.found)) + (" of 4.")));
}
if (zeroY) {
return rt.text("Du bist auf einer Achse, hier ist f nach y abgeleitet null. Die andere Ableitung ist es noch nicht.", "You are on an axis, here the derivative with respect to y is zero. The other one is not yet.");
}
return rt.text("Schiebe den gelben Punkt dorthin, wo beide Werte null sind.", "Move the yellow point to where both values are zero.");
}
export const ExtTaylorVisual = rt.struct("ExtTaylorVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "distance", w: 'State', d: () => 0.5 }], { body: (self) => ExtTaylorVisual_body(self) });
export function ExtTaylorVisual_direction(self) {
return (($t1) => [$t1[0], $t1[1]])(rt.seq.at([[1, 0], [0, 1], [(1 / Math.sqrt(5.0)), (2 / Math.sqrt(5.0))]], self.choice));
}
export function ExtTaylorVisual_body(self) {
let way = ExtTaylorVisual_direction(self);
let exact = (($0) => (Math.exp(($0 * way[0])) * Math.cos(($0 * way[1]))));
let plane = (($0$2) => (1 + ($0$2 * way[0])));
let second = (($0$3) => ((1 + ($0$3 * way[0])) + ((($0$3 * $0$3) * ((way[0] * way[0]) - (way[1] * way[1]))) / 2)));
let planeError = Math.abs((exact(self.distance) - plane(self.distance)));
let secondError = Math.abs((exact(self.distance) - second(self.distance)));
let $__builder0$3 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("nach x", "along x"), rt.text("nach y", "along y"), rt.text("schräg", "diagonal")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(220, rt.text("Fläche, Tangentialebene und Taylorpolynom entlang des Weges", "Surface, tangent plane and Taylor polynomial along the path"), ((context, size) => {
let scale = SeqScale(new rt.Range((-1.6), 1.6, true), new rt.Range((-0.8), 4.4, true), size);
Ctx_seqAxes(context, scale, [(-1), 0, 1], [0, 1, 2, 3, 4], 0);
let s = rt.seq.map(rt.seq.stride((-1.55), 1.551, 0.05, true), (($0$4) => $0$4));
let a = rt.paths.empty(); let b = rt.paths.empty(); let c = rt.paths.empty();
(a = rt.paths.lines(a, rt.seq.map(s, (($0$5) => SeqScale_point(scale, $0$5, exact($0$5))))));
(b = rt.paths.lines(b, rt.seq.map(s, (($0$6) => SeqScale_point(scale, $0$6, plane($0$6))))));
(c = rt.paths.lines(c, rt.seq.map(s, (($0$7) => SeqScale_point(scale, $0$7, second($0$7))))));
rt.ctx.stroke(context, a, SeqColor_point(), 6);
rt.ctx.stroke(context, b, rt.color.tertiary, 2.5);
rt.ctx.stroke(context, c, SeqColor_good(), 2.5);
let x = SeqScale_x_2(scale, self.distance);
Ctx_seqLine(context, rt.point(x, SeqScale_y_2(scale, (-0.8))), rt.point(x, SeqScale_y_2(scale, 4.4)), SeqColor_marker(), 2.5);
Ctx_seqDot(context, SeqScale_point(scale, self.distance, plane(self.distance)), rt.color.tertiary, 4.5);
Ctx_seqDot(context, SeqScale_point(scale, self.distance, exact(self.distance)), SeqColor_point(), 5.5);
Ctx_seqDot(context, SeqScale_point(scale, self.distance, second(self.distance)), SeqColor_good(), 4);
}));
let $__builder2 = ExtLegend([[SeqColor_point(), rt.text("f genau", "f exact")], [rt.color.tertiary, rt.text("Ebene", "plane")], [SeqColor_good(), rt.text("T₂ mit Krümmung", "T₂ with curvature")]]);
let $__builder3 = SeqSlider(rt.text("Entfernung vom Startpunkt", "Distance from the start"), rt.seqNumber(self.distance, 2, true), rt.binding(self, "distance"), new rt.Range(0, 1.5, true), 0.05);
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = ExtTaylorVisual_error(self, rt.text("Fehler der Ebene", "Error of the plane"), planeError);
let $__builder1$2 = ExtTaylorVisual_error(self, rt.text("Fehler von T₂", "Error of T₂"), secondError);
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder5 = SeqStatus(((secondError > 0.05) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((self.distance < 0.01) ? rt.text("Am Startpunkt stimmen alle drei überein. Geh ein Stück weg.", "At the start all three agree. Move away a little.") : ((secondError <= 0.05) ? rt.text("T₂ liegt noch höchstens 0,05 daneben. Geh weiter, bis es nicht mehr reicht.", "T₂ is still off by at most 0.05. Go on until that is no longer true.") : rt.text("Hier liegt auch T₂ um mehr als 0,05 daneben. Eine Näherung gilt nur in der Nähe des Startpunkts.", "Here T₂ is off by more than 0.05 as well. An approximation only holds near the start."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$3;
}
export function ExtTaylorVisual_error(self, title, value) {
return rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(0, 2, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary), 1), 0.8);
let $__builder1 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value, 4, true)), rt.appFont(18, "bold"))), ((value > 0.05) ? SeqColor_bad() : rt.color.ink));
return rt.v.block($__builder0, $__builder1);
})), 10), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(12), rt.color.background)), "combine");
}
export const ExtFormVisual = rt.struct("ExtFormVisual", 'view', [{ n: "b", w: 'State', d: () => 0.0 }, { n: "c", w: 'State', d: () => 2.0 }], { body: (self) => ExtFormVisual_body(self) });
export function ExtFormVisual_q(self, h, k) {
return ((((2 * h) * h) + (((2 * self.b) * h) * k)) + ((self.c * k) * k));
}
export function ExtFormVisual_body(self) {
let det = ((2 * self.c) - (self.b * self.b));
let spread = Math.sqrt(((((2 - self.c) * (2 - self.c)) / 4) + (self.b * self.b)));
let low = (((2 + self.c) / 2) - spread); let high = (((2 + self.c) / 2) + spread);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 14, (() => {
let $__builder0 = rt.v.color(rt.v.math(("" + ("\\(H = \\begin{pmatrix} 2 & ") + ExtFormVisual_math(self, self.b) + (" \\\\ ") + ExtFormVisual_math(self, self.b) + (" & ") + ExtFormVisual_math(self, self.c) + (" \\end{pmatrix}\\)")), 17, true), rt.color.ink);
let $__builder1 = rt.v.spacer(4);
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(("det H = " + rt.seqNumber(det))), rt.appFont(17, "bold"))), ((Math.abs(det) < 1e-9) ? rt.color.ink : ((det > 0) ? ExtColor_up() : ExtColor_down())));
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = SeqPlot(220, rt.text("Fläche der quadratischen Form", "Surface of the quadratic form"), ((context, size) => {
let scene = ExtScene_init(rt.point((size.width / 2), (size.height * 0.59)), 24, 112, 11);
Ctx_extSurface(context, scene, 1, 1, 4, ((self$) => ((h, k) => ExtFormVisual_q(self$, h, k)))(self));
let ring = rt.seq.map(new rt.Range(0, 72, true), ((k$2) => {
let t = ((k$2 * Math.PI) / 36);
return [ExtScene_point(scene, Math.cos(t), Math.sin(t), ExtFormVisual_q(self, Math.cos(t), Math.sin(t))), ExtFormVisual_q(self, Math.cos(t), Math.sin(t))];
}));
Ctx_extSigned(context, ring, 4);
Ctx_seqDot(context, ExtScene_point(scene, 0, 0, 0), rt.color.navy, 6);
Ctx_seqDot(context, ExtScene_point(scene, 0, 0, 0), SeqColor_marker(), 4);
}));
let $__builder2$2 = SeqPlot(120, rt.text(("" + ("Werte von q auf dem Rundgang, kleinster Wert ") + rt.seqNumber(low) + (", größter Wert ") + rt.seqNumber(high)), ("" + ("Values of q around the circle, smallest ") + rt.seqNumber(low) + (", largest ") + rt.seqNumber(high))), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range(0, 360, true), new rt.Range((-5), 7.5, true), size$2);
Ctx_seqAxes(context$2, scale, [0, 90, 180, 270, 360], [(-4), 0, 4], 0);
Ctx_extSigned(context$2, rt.seq.map(new rt.Range(0, 120, true), ((k$3) => {
let t$2 = ((k$3 * Math.PI) / 60);
let value = ExtFormVisual_q(self, Math.cos(t$2), Math.sin(t$2));
return [SeqScale_point(scale, (k$3 * 3), value), value];
})), 3.5);
}));
let $__builder3 = rt.v.color(rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0$3 = rt.v.text((rt.text("Rundgang: kleinster Wert ", "Around: smallest value ") + rt.seqNumber(low)));
let $__builder1$3 = rt.v.spacer(6);
let $__builder2$3 = rt.v.text((rt.text("größter ", "largest ") + rt.seqNumber(high)));
return rt.v.block($__builder0$3, $__builder1$3, $__builder2$3);
})), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder4 = SeqSlider(rt.text("b, neben der Diagonalen", "b, off the diagonal"), ("b = " + rt.seqNumber(self.b)), rt.binding(self, "b"), new rt.Range((-3), 3, true), 0.5);
let $__builder5 = SeqSlider(rt.text("c, unten rechts", "c, bottom right"), ("c = " + rt.seqNumber(self.c)), rt.binding(self, "c"), new rt.Range((-1), 4, true), 0.5);
let $__builder6 = SeqStatus(((Math.abs(det) < 1e-9) ? SeqStatus_Mood.neutral : ((det > 0) ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), ExtFormVisual_status(self, det));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "light", (det < (-1e-9)));
return $__builder0$4;
}
export function ExtFormVisual_math(self, value) {
return rt.seqNumber(value).replaceAll("−", "-").replaceAll(",", "{,}");
}
export function ExtFormVisual_status(self, det) {
if ((Math.abs(det) < 1e-9)) {
return rt.text("Genau auf der Kippe: eine Rinne. In einer Richtung bleibt der Boden eben, und die Determinante ist null.", "Right on the edge: a trough. In one direction the floor stays level, and the determinant is zero.");
}
if ((det > 0)) {
return rt.text("Mulde: Auf dem ganzen Rundgang ist q positiv. Wie weit kannst du b schieben, bis das nicht mehr stimmt?", "Bowl: q is positive all the way around. How far can you move b until this is no longer true?");
}
return ((self.c > 0) ? rt.text("Sattel: Es gibt orange Stücke, also Richtungen hinunter. Dabei sind beide Zahlen auf der Diagonalen positiv.", "Saddle: there are orange parts, so some directions lead down. Yet both numbers on the diagonal are positive.") : rt.text("Sattel: In x-Richtung geht es hinauf, aber es gibt auch Richtungen hinunter.", "Saddle: it rises in the x-direction, but there are also directions leading down."));
}
export const ExtFlatVisual = rt.struct("ExtFlatVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "radius", w: 'State', d: () => 0.9 }, { n: "guess", w: 'State', d: () => 0 }], { body: (self) => ExtFlatVisual_body(self) });
export function ExtFlatVisual_f(self, x, y) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return ((((x * x) * x) * x) + (((y * y) * y) * y));
break $W2; }
if (rt.eq(1, $s1)) {
return ((x * x) + ((y * y) * y));
break $W2; }
{
return ((((x * x) * x) * x) - (((y * y) * y) * y));
break $W2; }
}
}
export function ExtFlatVisual_body(self) {
let ring = rt.seq.map(new rt.Range(0, 120, true), ((k) => {
let t = ((k * Math.PI) / 60);
let x = (self.radius * Math.cos(t)); let y = (self.radius * Math.sin(t));
return [(k * 3), x, y, ExtFlatVisual_f(self, x, y)];
}));
let peak = (rt.seq.max(rt.seq.map(ring, (($0) => Math.abs($0[3])))) ?? 1);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(x^4 + y^4\\)", "\\(x^2 + y^3\\)", "\\(x^4 - y^4\\)"], ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.guess = 0;
self.radius = 0.9;
}) }));
let $__builder1 = SeqPlot(200, rt.text(("" + ("Fläche mit Rundgang im Abstand ") + rt.seqNumber(self.radius)), ("" + ("Surface with a loop at distance ") + rt.seqNumber(self.radius))), ((context, size) => {
let scene = ExtScene_init(rt.point((size.width / 2), (size.height * 0.52)), 24, 112, 38);
Ctx_extSurface(context, scene, 1, 1, 0.8, ((self$) => ((x$2, y$2) => ExtFlatVisual_f(self$, x$2, y$2)))(self));
Ctx_extSigned(context, rt.seq.map(ring, (($0$3) => [ExtScene_point(scene, $0$3[1], $0$3[2], $0$3[3]), $0$3[3]])), 5);
Ctx_seqDot(context, ExtScene_point(scene, 0, 0, 0), rt.color.navy, 6);
Ctx_seqDot(context, ExtScene_point(scene, 0, 0, 0), SeqColor_marker(), 4);
}));
let $__builder2 = SeqPlot(110, rt.text("Höhe auf dem Rundgang, passend vergrößert", "Height along the loop, magnified to fit"), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range(0, 360, true), new rt.Range((-1.2), 1.2, true), size$2);
Ctx_seqAxes(context$2, scale, [0, 90, 180, 270, 360], [0], 0);
Ctx_extSigned(context$2, rt.seq.map(ring, (($0$4) => [SeqScale_point(scale, $0$4[0], ($0$4[3] / peak)), $0$4[3]])), 3.5);
}));
let $__builder3 = ExtLegend(extHigherLower());
let $__builder4 = SeqSlider(rt.text("Radius des Rundgangs", "Radius of the loop"), rt.seqNumber(self.radius, 2, true), rt.binding(self, "radius"), new rt.Range(0.1, 1, true), 0.05);
let $__builder5 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton("Minimum", undefined, (self.guess !== 1), (() => self.guess = 1));
let $__builder1$2 = SeqButton(rt.text("Sattelpunkt", "Saddle point"), undefined, (self.guess !== 2), (() => self.guess = 2));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder6 = SeqStatus(((self.guess === 0) ? SeqStatus_Mood.neutral : (((self.guess === 1) === (self.choice === 0)) ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), ExtFlatVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "selection", self.guess);
return $__builder0$3;
}
export function ExtFlatVisual_status(self) {
if ((self.guess === 0)) {
return rt.text("Verkleinere den Radius. Bleibt der Rundgang ganz blau, oder gibt es immer auch orange Stücke? Tippe dann auf deine Antwort.", "Shrink the radius. Does the loop stay all blue, or are there always orange parts too? Then tap your answer.");
}
$W2: { const $s1 = [self.choice, self.guess];
if (rt.eq(0, $s1[0]) && rt.eq(1, $s1[1])) {
return rt.text("Richtig. Der Rundgang ist bei jedem Radius ganz blau, denn vierte Potenzen sind nie negativ.", "Correct. The loop is all blue for every radius, because fourth powers are never negative.");
break $W2; }
if (rt.eq(0, $s1[0])) {
return rt.text("Für einen Sattel bräuchtest du orange Stücke. Hier gibt es bei keinem Radius welche.", "A saddle would need orange parts. Here there are none for any radius.");
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(2, $s1[1])) {
return rt.text("Richtig. Der orange Teil wird schmaler, verschwindet aber nie. Auf der y-Achse ist f = y³, und das wechselt das Vorzeichen.", "Correct. The orange part gets narrower but never vanishes. On the y-axis f = y³, and that changes its sign.");
break $W2; }
if (rt.eq(1, $s1[0])) {
return rt.text("Sieh um 270° nach: Dort bleibt auch bei kleinem Radius ein oranges Stück. Es gibt also immer tiefere Punkte.", "Look around 270°: an orange part remains there even for a small radius. So there are always lower points.");
break $W2; }
if (rt.eq(2, $s1[1])) {
return rt.text("Richtig. Bei jedem Radius gibt es blaue und orange Stücke. In x-Richtung geht es hinauf, in y-Richtung hinunter.", "Correct. For every radius there are blue and orange parts. It rises along x and falls along y.");
break $W2; }
{
return rt.text("Bei einem Minimum dürfte nichts orange sein. Um 90° und 270° liegt der Rundgang aber tiefer als der Punkt.", "For a minimum nothing may be orange. But around 90° and 270° the loop lies lower than the point.");
break $W2; }
}
}
export const ExtParkVisual = rt.struct("ExtParkVisual", 'view', [{ n: "angle", w: 'State', d: () => 0.0 }], { body: (self) => ExtParkVisual_body(self) });
export function ExtParkVisual_spot(self, degrees) {
let t = ((degrees * Math.PI) / 180);
let x = (2 * Math.sin(t)); let y = (2 * Math.cos(t));
return [x, y, extPassHeight(x, y)];
}
export function ExtParkVisual_body(self) {
let own = ExtParkVisual_spot(self, self.angle);
let walked = rt.seq.map(rt.seq.stride(0.0, self.angle, 2.5, true), (($0) => ExtParkVisual_spot(self, $0)[2]));
let low = (rt.seq.min(walked) ?? own[2]); let high = (rt.seq.max(walked) ?? own[2]);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(270, rt.text(("" + ("Karte des Parks mit Höhenlinien, eigener Standort am Zaun bei ") + rt.int(Math.trunc(self.angle)) + (" Grad")), ("" + ("Map of the park with contour lines, your position on the fence at ") + rt.int(Math.trunc(self.angle)) + (" degrees"))), ((context, size) => {
let half = ((2.25 * size.width) / size.height);
let scale = SeqScale(new rt.Range((-half), half, true), new rt.Range((-2.25), 2.25, true), rt.size(size.width, size.height), 12, 10);
let corner = SeqScale_point(scale, (-2), 2); let opposite = SeqScale_point(scale, 2, (-2));
let disc = rt.paths.ellipse(rt.paths.empty(), rt.rect(corner.x, corner.y, (opposite.x - corner.x), (opposite.y - corner.y)));
let inside = context;
(inside = rt.ctx.clip(inside, disc));
rt.ctx.fill(inside, disc, rt.color.card);
let cells = 44;
let step = (4 / cells);
$L1: for (const i of rt.iter(new rt.Range(0, cells, false))) {

$L2: for (const j of rt.iter(new rt.Range(0, cells, false))) {

let x = ((-2) + ((i + 0.5) * step)); let y = ((-2) + ((j + 0.5) * step));
if (!((((x * x) + (y * y)) < 4.4))) {
continue $L2;
}
let z = extPassHeight(x, y);
let strength = ((z > 0) ? (0.2 + (0.45 * z)) : (0.08 + (0.55 * Math.min(1, ((-z) / 8)))));
let a = SeqScale_point(scale, (x - (step / 2)), (y + (step / 2))); let b = SeqScale_point(scale, (x + (step / 2)), (y - (step / 2)));
rt.ctx.fill(inside, rt.paths.rect(rt.paths.empty(), rt.rect(a.x, a.y, ((b.x - a.x) + 0.4), ((b.y - a.y) + 0.4))), rt.alpha(((z > 0) ? ExtColor_up() : ExtColor_down()), strength));
}
}
$L3: for (const level of rt.iter([(-6.0), (-4), (-2), (-1), 0.5])) {

Ctx_extContour(inside, scale, level, 60, rt.alpha(rt.color.ink, 0.28), 1, extPassHeight);
}
Ctx_extContour(inside, scale, 0, 61, rt.alpha(rt.color.ink, 0.6), 1.5, extPassHeight);
rt.ctx.stroke(context, disc, rt.color.ink, rt.strokeStyle(2.5, undefined, undefined, undefined, [2, 4]));
$L5: for (const $i4 of rt.iter([[(-1.0), "+1"], [1.0, "+1"], [0.0, "0"]])) {
if (!(true)) continue; let x$2 = $i4[0]; let title = $i4[1];
Ctx_seqDot(context, SeqScale_point(scale, x$2, 0), SeqColor_point(), 5);
Ctx_seqLabel(context, title, rt.point(SeqScale_x_2(scale, x$2), (SeqScale_y_2(scale, 0) - 14)), undefined, rt.color.ink, 13, true);
}
let here = SeqScale_point(scale, own[0], own[1]);
Ctx_seqDot(context, here, rt.color.navy, 9);
Ctx_seqDot(context, here, SeqColor_marker(), 6);
}));
let $__builder1 = SeqPlot(120, rt.text("Höhe am Zaun auf dem bisherigen Weg", "Height along the fence so far"), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-14), 360, true), new rt.Range((-9), 1.5, true), size$2);
Ctx_seqAxes(context$2, scale$2, [], [(-8), (-4), 0], 0);
let names = [rt.text("Nord", "N"), rt.text("Ost", "E"), rt.text("Süd", "S"), "West", rt.text("Nord", "N")];
$L7: for (const $i6 of rt.iter(rt.seq.enumerated(names))) {
if (!(true)) continue; let k = $i6[0]; let name = $i6[1];
Ctx_seqLabel(context$2, name, rt.point(SeqScale_x_2(scale$2, (k * 90)), (size$2.height - 9)), ((k === 0) ? rt.unit.leading : ((k === 4) ? rt.unit.trailing : rt.unit.center)));
}
let line = rt.paths.empty();
(line = rt.paths.lines(line, rt.seq.map(rt.seq.stride(0.0, self.angle, 2.5, true), (($0$2) => SeqScale_point(scale$2, $0$2, ExtParkVisual_spot(self, $0$2)[2])))));
rt.ctx.stroke(context$2, line, ExtColor_down(), rt.strokeStyle(3.5, "round", "round"));
Ctx_seqDot(context$2, SeqScale_point(scale$2, self.angle, own[2]), rt.color.navy, 7);
Ctx_seqDot(context$2, SeqScale_point(scale$2, self.angle, own[2]), SeqColor_marker(), 4.5);
}));
let $__builder2 = SeqSlider(rt.text("Weg am Zaun, ab Norden", "Way along the fence, from north"), (rt.text("Höhe ", "height ") + rt.seqNumber(own[2])), rt.binding(self, "angle"), new rt.Range(0, 360, true), 5);
let $__builder3 = SeqStatus(((self.angle >= 360) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ExtParkVisual_status(self, low, high));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export function ExtParkVisual_status(self, low, high) {
if ((self.angle >= 360)) {
return rt.text("Runde geschafft. Am Zaun ist −8 der tiefste Wert, im Osten und im Westen. Kein Punkt am Zaun liegt höher als der Pass, also bleiben die Gipfel mit 1 die höchsten Punkte.", "Lap complete. On the fence −8 is the lowest value, in the east and in the west. No point on the fence is higher than the pass, so the peaks with 1 remain the highest points.");
}
if ((self.angle < 1)) {
return rt.text("Du stehst im Norden am Zaun, Höhe −4. Die Höhen zählen in 100 Metern ab dem Pass. Lauf los.", "You stand at the fence in the north, height −4. Heights count in 100 metres from the pass. Start walking.");
}
return rt.text(("" + ("Bisher am Zaun: tiefster Wert ") + rt.seqNumber(low) + (", höchster Wert ") + rt.seqNumber(high) + "."), ("" + ("On the fence so far: lowest value ") + rt.seqNumber(low) + (", highest value ") + rt.seqNumber(high) + "."));
}
export const ExtFitVisual = rt.struct("ExtFitVisual", 'view', [{ n: "m", w: 'State', d: () => 0.4 }, { n: "b", w: 'State', d: () => 2.5 }], { body: (self) => ExtFitVisual_body(self) });
export const ExtFitVisual_data = rt.lazy(() => [[0, 1], [1, 3], [2, 4], [3, 4]]);
export function ExtFitVisual_body(self) {
let total = rt.seq.reduce(ExtFitVisual_data(), 0, ((sum, p) => {
let gap = (((self.m * p[0]) + self.b) - p[1]);
return (sum + (gap * gap));
}));
let best = (total < 1.0001);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Vier Messpunkte, Gerade und Fehlerquadrate, Summe ") + rt.seqNumber(total)), ("" + ("Four data points, line and squared errors, sum ") + rt.seqNumber(total))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.5), 4.2, true), new rt.Range(0, 6, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3], [0, 2, 4, 6], 0);
Ctx_seqLabel(context, rt.text("Wochen", "weeks"), rt.point((size.width - 10), (size.height - 9)), rt.unit.trailing);
let color = (best ? SeqColor_good() : SeqColor_bad());
$L1: for (const p$2 of rt.iter(ExtFitVisual_data())) {

let a = SeqScale_point(scale, p$2[0], p$2[1]); let c = SeqScale_point(scale, p$2[0], ((self.m * p$2[0]) + self.b));
let side = Math.abs((a.y - c.y));
let square = rt.paths.rect(rt.paths.empty(), rt.rect(a.x, Math.min(a.y, c.y), side, side));
rt.ctx.fill(context, square, rt.alpha(color, 0.2));
rt.ctx.stroke(context, square, color, 1.5);
}
let clipped = context;
(clipped = rt.ctx.clip(clipped, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, size.width, (size.height - 20)))));
Ctx_seqLine(clipped, SeqScale_point(scale, (-0.5), (self.b - (0.5 * self.m))), SeqScale_point(scale, 4.2, (self.b + (4.2 * self.m))), SeqColor_marker(), 6);
Ctx_seqLine(clipped, SeqScale_point(scale, (-0.5), (self.b - (0.5 * self.m))), SeqScale_point(scale, 4.2, (self.b + (4.2 * self.m))), rt.alpha(rt.color.navy, 0.55), 1.5);
$L2: for (const p$3 of rt.iter(ExtFitVisual_data())) {

Ctx_seqDot(context, SeqScale_point(scale, p$3[0], p$3[1]), SeqColor_point(), 6);
}
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Summe der Quadrate S", "Sum of squares S")), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.seqNumber(total, 2, true)), rt.appFont(24, "display")), (best ? SeqColor_good() : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Steigung m", "Slope m"), ("m = " + rt.seqNumber(self.m, 1, true)), rt.binding(self, "m"), new rt.Range(0, 2, true), 0.1);
let $__builder3 = SeqSlider(rt.text("Höhe b bei Woche 0", "Height b at week 0"), ("b = " + rt.seqNumber(self.b, 1, true)), rt.binding(self, "b"), new rt.Range(0, 3, true), 0.1);
let $__builder4 = SeqStatus((best ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (best ? rt.text("Kleiner geht es nicht: S = 1 bei m = 1 und b = 1,5. Jede kleine Änderung macht die Summe größer.", "It cannot get smaller: S = 1 at m = 1 and b = 1.5. Every small change makes the sum bigger.") : ((total < 1.5) ? ExtFitVisual_nearHint(self) : rt.text("Schiebe erst m, bis S nicht mehr kleiner wird, dann b, dann wieder m.", "First move m until S stops shrinking, then b, then m again."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "success", best, ((_u, now) => now));
return $__builder0$3;
}
export function ExtFitVisual_nearHint(self) {
if ((Math.abs((self.m - 1)) < 0.05)) {
return rt.text("Sehr nah am Minimum. Die Steigung m passt schon, stell nur noch b nach.", "Very close to the minimum. The slope m already fits, now only adjust b.");
}
return ((self.m < 1) ? rt.text("Sehr nah am Minimum. Mach m noch etwas größer, auch wenn S dabei kurz steigt, und stell dann b nach.", "Very close to the minimum. Make m a little bigger, even if S rises for a moment, then adjust b.") : rt.text("Sehr nah am Minimum. Mach m wieder etwas kleiner, auch wenn S dabei kurz steigt, und stell dann b nach.", "Very close to the minimum. Make m a little smaller again, even if S rises for a moment, then adjust b."));
}
