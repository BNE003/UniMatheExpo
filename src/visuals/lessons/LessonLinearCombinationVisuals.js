// Erzeugt mit `npm run port-visuals` aus LessonLinearCombinationVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const LinVector = rt.struct("LinVector", 'plain', [{ n: "x" }, { n: "y" }, { n: "z" }]);
export function LinVector_init(x, y, z = 0) {
const self = { v: LinVector.raw() };
self.v = rt.w(self.v, "x", x);
self.v = rt.w(self.v, "y", y);
self.v = rt.w(self.v, "z", z);
return self.v;
return self.v;
}
export function LinVector_$17(a, b) {
return LinVector_init((a.x + b.x), (a.y + b.y), (a.z + b.z));
}
export function LinVector_$19(a, b) {
return LinVector_init((a.x - b.x), (a.y - b.y), (a.z - b.z));
}
export function LinVector_$16(s, a) {
return LinVector_init((s * a.x), (s * a.y), (s * a.z));
}
export function LinVector_isNear(self, other) {
let d = LinVector_$19(self, other);
return (((Math.abs(d.x) + Math.abs(d.y)) + Math.abs(d.z)) < 1e-6);
}
export function LinVector_pair(self) {
let separator = rt.text("; ", ", ");
let whole = ((Math.abs((self.x - rt.round(self.x))) < 1e-9) && (Math.abs((self.y - rt.round(self.y))) < 1e-9));
return (((("(" + rt.seqNumber(self.x)) + (whole ? ", " : separator)) + rt.seqNumber(self.y)) + ")");
}
export const LinPlane = rt.struct("LinPlane", 'plain', [{ n: "origin" }, { n: "unit" }]);
export function LinPlane_point(self, v) {
return rt.point((self.origin.x + (self.unit * v.x)), (self.origin.y - (self.unit * v.y)));
}
export const LinCamera = rt.struct("LinCamera", 'plain', [{ n: "origin" }, { n: "unit" }, { n: "turn" }, { n: "tilt" }]);
export function LinCamera_point(self, p) {
let a = ((self.turn * Math.PI) / 180); let e = ((self.tilt * Math.PI) / 180);
let right = (((-p.x) * Math.sin(a)) + (p.y * Math.cos(a)));
let front = ((p.x * Math.cos(a)) + (p.y * Math.sin(a)));
let up = ((p.z * Math.cos(e)) - (front * Math.sin(e)));
return rt.point((self.origin.x + (self.unit * right)), (self.origin.y - (self.unit * up)));
}
export function Ctx_linArrow(self, a, b, color, width = 3, head = 11) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 2))) {
return;
}
let size = Math.min(head, (length * 0.6));
let ux = (dx / length); let uy = (dy / length);
let neck = rt.point((b.x - (ux * size)), (b.y - (uy * size)));
Ctx_seqLine(self, a, neck, color, width);
let tip = rt.paths.empty();
(tip = rt.paths.lines(tip, [b, rt.point((neck.x - ((uy * size) * 0.5)), (neck.y + ((ux * size) * 0.5))), rt.point((neck.x + ((uy * size) * 0.5)), (neck.y - ((ux * size) * 0.5)))]));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export function Ctx_linBoldArrow(self, a, b) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 2))) {
return;
}
Ctx_linArrow(self, a, b, rt.alpha(rt.color.navy, 0.75), 5.5, 15);
Ctx_linArrow(self, a, rt.point((b.x - ((2.5 * dx) / length)), (b.y - ((2.5 * dy) / length))), SeqColor_marker(), 3, 11);
}
export function Ctx_linAxes(self, plane, size) {
Ctx_seqLine(self, rt.point(0, plane.origin.y), rt.point(size.width, plane.origin.y), rt.alpha(rt.color.tertiary, 0.7), 1.2);
Ctx_seqLine(self, rt.point(plane.origin.x, 0), rt.point(plane.origin.x, size.height), rt.alpha(rt.color.tertiary, 0.7), 1.2);
$L1: for (const k of rt.iter(rt.seq.stride((-6), 8, 2, true))) {
 if (!((k !== 0))) continue;
let onX = LinPlane_point(plane, LinVector_init(k, 0)); let onY = LinPlane_point(plane, LinVector_init(0, k));
if (((onX.x > 12) && (onX.x < (size.width - 12)))) {
Ctx_seqLabel(self, rt.seqNumber(k, 0), rt.point(onX.x, (onX.y + 10)));
}
if (((onY.y > 12) && (onY.y < (size.height - 12)))) {
Ctx_seqLabel(self, rt.seqNumber(k, 0), rt.point((onY.x - 11), onY.y));
}
}
}
export function Ctx_linGrid(self, plane, u, v, color) {
$L1: for (const k of rt.iter(new rt.Range((-40), 40, true))) {

let along = k;
Ctx_seqLine(self, LinPlane_point(plane, LinVector_$17(LinVector_$16(along, v), LinVector_$16((-40), u))), LinPlane_point(plane, LinVector_$17(LinVector_$16(along, v), LinVector_$16(40, u))), color, 1);
Ctx_seqLine(self, LinPlane_point(plane, LinVector_$17(LinVector_$16(along, u), LinVector_$16((-40), v))), LinPlane_point(plane, LinVector_$17(LinVector_$16(along, u), LinVector_$16(40, v))), color, 1);
}
}
export function Ctx_linTipLabel(self, text, a, b, other = null, color) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.max(1, Math.sqrt(((dx * dx) + (dy * dy))));
let ux = (dx / length); let uy = (dy / length);
let spot = rt.point((b.x + (14 * ux)), (b.y + (14 * uy)));
{ let $c1, other$2; if (($c1 = other, true) && $c1 != null && (other$2 = $c1, true)) {
let ox = (other$2.x - a.x); let oy = (other$2.y - a.y);
let otherLength = Math.max(1, Math.sqrt(((ox * ox) + (oy * oy))));
if (((((ux * ox) + (uy * oy)) / otherLength) > 0.85)) {
let side = ((((ux * oy) - (uy * ox)) > 0) ? (-14) : 14);
spot = rt.point(((b.x + (2 * ux)) - (side * uy)), ((b.y + (2 * uy)) + (side * ux)));
}
} }
Ctx_seqLabel(self, text, spot, undefined, color, 13, true);
}
export const LinReadout = rt.struct("LinReadout", 'view', [{ n: "title" }, { n: "value" }], { body: (self) => LinReadout_body(self) });
export function LinReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary), false, true);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(16, "bold")), rt.color.ink)), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const LinDroneVisual = rt.struct("LinDroneVisual", 'view', [{ n: "first", w: 'State', d: () => 0.0 }, { n: "second", w: 'State', d: () => 0.0 }, { n: "visited", w: 'State', d: () => rt.set([[0, 0]]) }], { body: (self) => LinDroneVisual_body(self) });
export const LinDroneVisual_goals = rt.lazy(() => [["A", LinVector_init(1, 2, 3)], ["B", LinVector_init(2, (-1), 1)], ["C", LinVector_init(1, 1, 1)]]);
export const LinDroneVisual_b1 = rt.lazy(() => LinVector_init(1, 0, 1));
export const LinDroneVisual_b2 = rt.lazy(() => LinVector_init(0, 1, 1));
export function LinDroneVisual_reached(self, goal) {
return rt.seq.some(self.visited, (($0) => LinVector_isNear(goal, LinVector_$17(LinVector_$16(rt.seq.at($0, 0), LinDroneVisual_b1()), LinVector_$16(rt.seq.at($0, 1), LinDroneVisual_b2())))));
}
export function LinDroneVisual_body(self) {
let position = LinVector_$17(LinVector_$16(self.first, LinDroneVisual_b1()), LinVector_$16(self.second, LinDroneVisual_b2()));
let $__builder0$2 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(292, rt.text(("" + ("Drohne ") + rt.int(Math.trunc(self.first)) + (" Meter östlich, ") + rt.int(Math.trunc(self.second)) + (" Meter nördlich, ") + rt.int(Math.trunc(position.z)) + (" Meter hoch")), ("" + ("Drone ") + rt.int(Math.trunc(self.first)) + (" metres east, ") + rt.int(Math.trunc(self.second)) + (" metres north, ") + rt.int(Math.trunc(position.z)) + (" metres up"))), ((context, size) => {
let camera = LinCamera(rt.point(((size.width / 2) - 14), (size.height / 2)), 29, (-110), 21);
$L1: for (const k of rt.iter(new rt.Range((-2), 2, true))) {

let s = k;
Ctx_seqLine(context, LinCamera_point(camera, LinVector_init(s, (-2))), LinCamera_point(camera, LinVector_init(s, 2)), rt.alpha(rt.color.tertiary, ((k === 0) ? 0.9 : 0.4)), ((k === 0) ? 1.4 : 1));
Ctx_seqLine(context, LinCamera_point(camera, LinVector_init((-2), s)), LinCamera_point(camera, LinVector_init(2, s)), rt.alpha(rt.color.tertiary, ((k === 0) ? 0.9 : 0.4)), ((k === 0) ? 1.4 : 1));
}
Ctx_seqLabel(context, rt.text("Ost", "East"), rt.point((LinCamera_point(camera, LinVector_init(2, 0)).x + 32), (LinCamera_point(camera, LinVector_init(2, 0)).y + 4)), undefined, undefined, undefined, true);
Ctx_seqLabel(context, rt.text("Nord", "North"), rt.point((LinCamera_point(camera, LinVector_init(0, 2)).x - 6), (LinCamera_point(camera, LinVector_init(0, 2)).y - 10)), undefined, undefined, undefined, true);
Ctx_seqLabel(context, rt.text("Raster = Starthöhe", "Grid = starting height"), rt.point((size.width - 10), (size.height - 12)), rt.unit.trailing);
$L2: for (const place of rt.iter(self.visited)) {

Ctx_seqDot(context, LinCamera_point(camera, LinVector_$17(LinVector_$16(rt.seq.at(place, 0), LinDroneVisual_b1()), LinVector_$16(rt.seq.at(place, 1), LinDroneVisual_b2()))), rt.alpha(SeqColor_point(), 0.38), 3.5);
}
$L3: for (const goal of rt.iter(LinDroneVisual_goals())) {

let spot = LinCamera_point(camera, goal[1]); let foot = LinCamera_point(camera, LinVector_init(goal[1].x, goal[1].y));
Ctx_seqLine(context, foot, spot, rt.alpha(SeqColor_good(), 0.55), 1.3, true);
if (LinDroneVisual_reached(self, goal[1])) {
Ctx_seqDot(context, spot, SeqColor_good(), 7);
}
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((spot.x - 9), (spot.y - 9), 18, 18)), SeqColor_good(), 2.5);
Ctx_seqLabel(context, goal[0], rt.point((spot.x + 18), spot.y), undefined, SeqColor_good(), 14, true);
}
let start = LinCamera_point(camera, LinVector_init(0, 0)); let corner = LinCamera_point(camera, LinVector_$16(self.first, LinDroneVisual_b1())); let drone = LinCamera_point(camera, position);
Ctx_seqLine(context, LinCamera_point(camera, LinVector_init(self.first, self.second)), drone, rt.color.secondary, 1.5, true);
Ctx_linArrow(context, start, corner, SeqColor_point());
Ctx_linBoldArrow(context, corner, drone);
Ctx_seqDot(context, drone, rt.color.ink, 6);
}));
let $__builder1 = LinReadout(rt.text("Ort (Ost, Nord, Höhe)", "Position (east, north, height)"), ("" + "(" + rt.seqNumber(position.x, 0) + (", ") + rt.seqNumber(position.y, 0) + (", ") + rt.seqNumber(position.z, 0) + (")")));
let $__builder2 = SeqSlider(rt.text("Hebel 1: Ost und hoch", "Lever 1: east and up"), ("λ = " + rt.seqNumber(self.first, 0)), rt.binding(self, "first"), new rt.Range((-2), 2, true));
let $__builder3 = SeqSlider(rt.text("Hebel 2: Nord und hoch", "Lever 2: north and up"), ("μ = " + rt.seqNumber(self.second, 0)), rt.binding(self, "second"), new rt.Range((-2), 2, true));
let $__builder4 = LinDroneVisual_status(self, position);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), [self.first, self.second], undefined, (() => {
(($t4) => (self.visited = $t4[0], $t4[1]))(rt.sets.insert(self.visited, [Math.trunc(self.first), Math.trunc(self.second)]));
})), "selection", [self.first, self.second]);
return $__builder0$2;
}
export function LinDroneVisual_status(self, position) {
if (LinVector_isNear(position, rt.seq.at(LinDroneVisual_goals(), 0)[1])) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Ziel A erreicht: eine Stufe Hebel 1, zwei Stufen Hebel 2.", "Goal A reached: one step of lever 1, two steps of lever 2."));
}
if (LinVector_isNear(position, rt.seq.at(LinDroneVisual_goals(), 1)[1])) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Ziel B erreicht. Hebel 2 musste dafür rückwärts.", "Goal B reached. Lever 2 had to go backwards."));
}
if (((self.first === 1) && (self.second === 1))) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Du schwebst genau über Ziel C, aber 1 Meter zu hoch. Kommst du tiefer, ohne dich zur Seite zu bewegen?", "You hover exactly above goal C, but 1 metre too high. Can you get lower without moving sideways?"));
}
if ((rt.seq.count(self.visited) >= 9)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Schau auf die Punkte: Alle Orte, an denen du warst, liegen in einer schrägen Ebene. Liegt Ziel C auch darin?", "Look at the dots: all places you visited lie in one slanted plane. Does goal C lie in it, too?"));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Steuere die Ziele A, B und C an. Eines davon geht nicht.", "Fly to the goals A, B and C. One of them is impossible."));
}
export const LinBuildVisual = rt.struct("LinBuildVisual", 'view', [{ n: "goal", w: 'State', d: () => 0 }, { n: "first", w: 'State', d: () => 1.0 }, { n: "second", w: 'State', d: () => 1.0 }], { body: (self) => LinBuildVisual_body(self) });
export const LinBuildVisual_v1 = rt.lazy(() => LinVector_init(2, 1));
export const LinBuildVisual_v2 = rt.lazy(() => LinVector_init(1, 2));
export const LinBuildVisual_goals = rt.lazy(() => [LinVector_init(4, 5), LinVector_init(3, 0), LinVector_init(0, 1.5)]);
export function LinBuildVisual_body(self) {
let target = rt.seq.at(LinBuildVisual_goals(), self.goal);
let corner = LinVector_$16(self.first, LinBuildVisual_v1());
let end = LinVector_$17(corner, LinVector_$16(self.second, LinBuildVisual_v2()));
let hit = LinVector_isNear(end, target);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\((4,\\, 5)\\)", "\\((3,\\, 0)\\)", "\\((0,\\, \\frac{3}{2})\\)"], rt.binding(self, "goal"));
let $__builder1 = SeqPlot(272, rt.text(("" + ("Pfeile zum Punkt ") + LinVector_pair(end) + (", Ziel ") + LinVector_pair(target)), ("" + ("Arrows to the point ") + LinVector_pair(end) + (", goal ") + LinVector_pair(target))), ((context, size) => {
let plane = LinPlane(rt.point(100, 200), 31);
Ctx_linGrid(context, plane, LinBuildVisual_v1(), LinBuildVisual_v2(), rt.alpha(SeqColor_point(), 0.16));
Ctx_linAxes(context, plane, size);
let zero = LinPlane_point(plane, LinVector_init(0, 0)); let a = LinPlane_point(plane, corner); let b = LinPlane_point(plane, end); let g = LinPlane_point(plane, target);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((g.x - 11), (g.y - 11), 22, 22)), SeqColor_good(), 3);
Ctx_seqLine(context, zero, b, (hit ? SeqColor_good() : rt.alpha(rt.color.secondary, 0.7)), (hit ? 3 : 1.5), (!hit));
Ctx_linArrow(context, zero, a, SeqColor_point(), 3.5);
Ctx_linBoldArrow(context, a, b);
Ctx_seqDot(context, b, (hit ? SeqColor_good() : rt.color.ink), 5);
}));
let $__builder2 = SeqSlider(rt.text("Wie oft v₁ = (2, 1)?", "How much of v₁ = (2, 1)?"), ("λ = " + rt.seqNumber(self.first, 1)), rt.binding(self, "first"), new rt.Range((-2), 3, true), 0.5);
let $__builder3 = SeqSlider(rt.text("Wie oft v₂ = (1, 2)?", "How much of v₂ = (1, 2)?"), ("μ = " + rt.seqNumber(self.second, 1)), rt.binding(self, "second"), new rt.Range((-2), 3, true), 0.5);
let $__builder4;
if (hit) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, (rt.text(("" + ("Getroffen mit λ = ") + rt.seqNumber(self.first, 1) + (" und μ = ") + rt.seqNumber(self.second, 1) + "."), ("" + ("Hit with λ = ") + rt.seqNumber(self.first, 1) + (" and μ = ") + rt.seqNumber(self.second, 1) + ".")) + ((self.goal < 2) ? rt.text(" Wähle das nächste Ziel.", " Pick the next goal.") : rt.text(" Hier brauchte es einen Bruch.", " This one needed a fraction."))));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Du bist bei ") + LinVector_pair(end) + (", das Ziel ist ") + LinVector_pair(target) + "."), ("" + ("You are at ") + LinVector_pair(end) + (", the goal is ") + LinVector_pair(target) + ".")));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", hit, ((_u, now) => now));
return $__builder0$2;
}
export const LinCheckVisual = rt.struct("LinCheckVisual", 'view', [{ n: "first", w: 'State', d: () => 0.0 }, { n: "second", w: 'State', d: () => 0.0 }, { n: "third", w: 'State', d: () => 5.0 }], { body: (self) => LinCheckVisual_body(self) });
export function LinCheckVisual_body(self) {
let left = [(self.first + self.second), ((2 * self.first) - self.second), (self.first + (2 * self.second))];
let right = [5, 1, self.third];
let names = ["(I)   λ + μ", "(II)   2λ − μ", "(III)   λ + 2μ"];
let ok = rt.seq.map(new rt.Range(0, 3, false), (($0) => (Math.abs((rt.seq.at(left, $0) - rt.seq.at(right, $0))) < 1e-9)));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(216, rt.seq.joined(rt.seq.map(new rt.Range(0, 3, false), (($0$2) => rt.text(("" + ("Zeile ") + rt.int(($0$2 + 1)) + (": links ") + rt.seqNumber(rt.seq.at(left, $0$2)) + (", rechts ") + rt.seqNumber(rt.seq.at(right, $0$2))), ("" + ("Row ") + rt.int(($0$2 + 1)) + (": left ") + rt.seqNumber(rt.seq.at(left, $0$2)) + (", right ") + rt.seqNumber(rt.seq.at(right, $0$2)))))), ". "), ((context, size) => {
function x(value) {
return (18 + ((size.width - 36) * ((value + 8) / 23)));
}
$L1: for (const row of rt.iter(new rt.Range(0, 3, false))) {

let top = ((row * 70) + 8);
let y = (top + 40);
let tint = (rt.seq.at(ok, row) ? SeqColor_good() : SeqColor_bad());
Ctx_seqLabel(context, ((rt.seq.at(names, row) + " = ") + rt.seqNumber(rt.seq.at(right, row), 0)), rt.point(14, (top + 8)), rt.unit.leading, rt.color.ink, 14, true);
Ctx_seqLabel(context, (rt.seq.at(ok, row) ? rt.text("stimmt", "holds") : rt.text("stimmt nicht", "fails")), rt.point((size.width - 14), (top + 8)), rt.unit.trailing, tint, 13, true);
Ctx_seqLine(context, rt.point(x((-8)), y), rt.point(x(15), y), rt.alpha(rt.color.tertiary, 0.5), 2);
if ((!rt.seq.at(ok, row))) {
Ctx_seqLine(context, rt.point(x(rt.seq.at(left, row)), y), rt.point(x(rt.seq.at(right, row)), y), SeqColor_bad(), 3);
}
Ctx_seqLine(context, rt.point(x(rt.seq.at(right, row)), (y - 10)), rt.point(x(rt.seq.at(right, row)), (y + 10)), SeqColor_good(), 4);
Ctx_seqDot(context, rt.point(x(rt.seq.at(left, row)), y), SeqColor_point(), 6);
Ctx_seqLabel(context, rt.seqNumber(rt.seq.at(left, row), 0), rt.point(x(rt.seq.at(left, row)), (y + 20)), undefined, SeqColor_point(), 13, true);
}
}));
let $__builder1 = SeqSlider(rt.text("Koeffizient vor v₁", "Coefficient of v₁"), ("λ = " + rt.seqNumber(self.first, 0)), rt.binding(self, "first"), new rt.Range((-1), 4, true));
let $__builder2 = SeqSlider(rt.text("Koeffizient vor v₂", "Coefficient of v₂"), ("μ = " + rt.seqNumber(self.second, 0)), rt.binding(self, "second"), new rt.Range((-1), 5, true));
let $__builder3 = SeqSlider(rt.text("Dritter Eintrag von w", "Third entry of w"), ("h = " + rt.seqNumber(self.third, 0)), rt.binding(self, "third"), new rt.Range(0, 10, true));
let $__builder4;
if (((rt.seq.at(ok, 0) && rt.seq.at(ok, 1)) && rt.seq.at(ok, 2))) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle drei Zeilen stimmen: w = (5, 1, 8) = 2v₁ + 3v₂.", "All three rows hold: w = (5, 1, 8) = 2v₁ + 3v₂."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((rt.seq.at(ok, 0) && rt.seq.at(ok, 1))) {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + "(I) und (II) stimmen. Damit steht links in (III) schon 8, verlangt ist " + rt.seqNumber(self.third, 0) + (". An λ und μ darfst du nichts mehr ändern. Bleibt nur h.")), ("" + "(I) and (II) hold. So the left side of (III) is already 8, but " + rt.seqNumber(self.third, 0) + (" is required. You can no longer change λ and μ. Only h is left."))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Bring zuerst (I) und (II) zum Stimmen. Um (III) kümmerst du dich danach.", "First make (I) and (II) hold. Take care of (III) afterwards."));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", rt.eq(ok, [true, true, true]), ((_u, now) => now));
return $__builder0$2;
}
export const LinGrowVisual = rt.struct("LinGrowVisual", 'view', [{ n: "x", w: 'State', d: () => 1.0 }, { n: "y", w: 'State', d: () => 2.0 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => LinGrowVisual_body(self) });
export const LinGrowVisual_v1 = rt.lazy(() => LinVector_init(2, 1));
export function LinGrowVisual_body(self) {
let v2 = LinVector_init(self.x, self.y);
let flat = (Math.abs(((2 * self.y) - self.x)) < 1e-9);
let $__builder0$2 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(244, (flat ? rt.text("Der Spann ist eine Gerade", "The span is a line") : rt.text("Der Spann ist die ganze Ebene", "The span is the whole plane")), ((context, size) => {
let plane = LinPlane(rt.point((size.width / 2), (size.height / 2)), 32);
if (flat) {
Ctx_seqLine(context, LinPlane_point(plane, LinVector_$16((-10), LinGrowVisual_v1())), LinPlane_point(plane, LinVector_$16(10, LinGrowVisual_v1())), rt.alpha(SeqColor_good(), 0.45), 8);
} else {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size)), rt.alpha(SeqColor_good(), 0.13));
Ctx_linGrid(context, plane, LinGrowVisual_v1(), v2, rt.alpha(SeqColor_good(), 0.4));
}
Ctx_linAxes(context, plane, size);
let zero = LinPlane_point(plane, LinVector_init(0, 0)); let a = LinPlane_point(plane, LinGrowVisual_v1()); let b = LinPlane_point(plane, v2);
Ctx_linArrow(context, zero, a, SeqColor_point(), 3.5);
Ctx_linBoldArrow(context, zero, b);
if ((flat && (self.x >= 2))) {
Ctx_linArrow(context, zero, a, SeqColor_point(), 2.5, 9);
}
if (flat) {
Ctx_seqLabel(context, "v₁", rt.point((a.x - 8), (a.y - 14)), undefined, SeqColor_point(), 14, true);
if ((self.x === 0)) {
Ctx_seqDot(context, zero, SeqColor_marker(), 6, true);
}
Ctx_seqLabel(context, "v₂", rt.point((b.x + 10), (b.y + ((self.x === 0) ? 24 : 15))), undefined, rt.color.ink, 14, true);
} else {
Ctx_linTipLabel(context, "v₁", zero, a, b, SeqColor_point());
Ctx_linTipLabel(context, "v₂", zero, b, a, rt.color.ink);
}
}));
let $__builder1 = SeqSlider(rt.text("Erster Eintrag von v₂", "First entry of v₂"), rt.seqNumber(self.x, 0), rt.binding(self, "x"), new rt.Range((-4), 4, true));
let $__builder2 = SeqSlider(rt.text("Zweiter Eintrag von v₂", "Second entry of v₂"), rt.seqNumber(self.y, 0), rt.binding(self, "y"), new rt.Range((-3), 3, true));
let $__builder3 = LinReadout(rt.text("Gefunden", "Found"), rt.text(("" + rt.int(rt.seq.count(self.found)) + (" von 5")), ("" + rt.int(rt.seq.count(self.found)) + (" of 5"))));
let $__builder4 = LinGrowVisual_status(self, flat);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), [self.x, self.y], undefined, (() => {
if ((Math.abs(((2 * self.y) - self.x)) < 1e-9)) {
(($t1) => (self.found = $t1[0], $t1[1]))(rt.sets.insert(self.found, Math.trunc(self.y)));
}
})), "success", rt.seq.count(self.found));
return $__builder0$2;
}
export function LinGrowVisual_status(self, flat) {
if (!(flat)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("v₂ zeigt an der Geraden vorbei. Der Spann ist die ganze Ebene.", "v₂ points away from the line. The span is the whole plane."));
}
if ((rt.seq.count(self.found) === 5)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Alle fünf gefunden. Was haben sie gemeinsam? Jedes ist ein Vielfaches von v₁.", "You found all five. What do they share? Each one is a multiple of v₁."));
}
return SeqStatus(SeqStatus_Mood.good, ((self.x === 0) ? rt.text("Der Nullvektor führt nirgendwohin. Der Spann bleibt die Gerade.", "The zero vector leads nowhere. The span stays a line.") : rt.text(("" + ("Hier ist v₂ = ") + rt.seqNumber(self.y, 0) + (" · v₁. Der Spann bleibt die Gerade.")), ("" + ("Here v₂ = ") + rt.seqNumber(self.y, 0) + (" · v₁. The span stays a line.")))));
}
export const LinCurveVisual = rt.struct("LinCurveVisual", 'view', [{ n: "goal", w: 'State', d: () => 0 }, { n: "first", w: 'State', d: () => 1.0 }, { n: "second", w: 'State', d: () => 0.0 }], { body: (self) => LinCurveVisual_body(self) });
export const LinCurveVisual_goals = rt.lazy(() => [[3, 0, (-1)], [0, 0, 2], [1, 1, 0]]);
export function LinCurveVisual_body(self) {
let target = rt.seq.at(LinCurveVisual_goals(), self.goal);
let constant = (self.first + self.second); let square = (self.first - self.second);
let hit = (((Math.abs((constant - target[0])) < 1e-9) && (Math.abs((square - target[2])) < 1e-9)) && (target[1] === 0));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(3 - x^2\\)", "\\(2x^2\\)", "\\(1 + x\\)"], rt.binding(self, "goal"));
let $__builder1 = SeqPlot(236, rt.text(("" + ("Mischung ") + LinCurveVisual_formula(self, constant, square) + (" und Zielkurve")), ("" + ("Mixture ") + LinCurveVisual_formula(self, constant, square) + (" and goal curve"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.3), 2.3, true), new rt.Range((-3.2), 6.4, true), size);
Ctx_seqAxes(context, scale, [(-2), (-1), 0, 1, 2], [(-2), 0, 2, 4, 6], 0);
Ctx_seqLine(context, SeqScale_point(scale, 0, (-3.2)), SeqScale_point(scale, 0, 6.4), rt.alpha(rt.color.tertiary, 0.7), 1.2);
function curve(c, l, q) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, 92, true), ((step) => {
let x = ((-2.3) + (0.05 * step));
return SeqScale_point(scale, x, ((c + (l * x)) + ((q * x) * x)));
}))));
return path;
}
let clipped = context;
(clipped = rt.ctx.clip(clipped, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (size.width - scale.left), (size.height - 20)))));
rt.ctx.stroke(clipped, curve(target[0], target[1], target[2]), rt.alpha(SeqColor_good(), 0.55), rt.strokeStyle(8, "round"));
rt.ctx.stroke(clipped, curve(constant, 0, square), SeqColor_point(), rt.strokeStyle(3, "round"));
}));
let $__builder2 = LinReadout(rt.text("Deine Mischung", "Your mixture"), LinCurveVisual_formula(self, constant, square));
let $__builder3 = SeqSlider(rt.text("Wie viel von 1 + x²?", "How much of 1 + x²?"), ("λ = " + rt.seqNumber(self.first, 1)), rt.binding(self, "first"), new rt.Range((-1), 3, true), 0.5);
let $__builder4 = SeqSlider(rt.text("Wie viel von 1 − x²?", "How much of 1 − x²?"), ("μ = " + rt.seqNumber(self.second, 1)), rt.binding(self, "second"), new rt.Range((-1), 3, true), 0.5);
let $__builder5;
if (hit) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Deckungsgleich mit λ = ") + rt.seqNumber(self.first, 1) + (" und μ = ") + rt.seqNumber(self.second, 1) + "."), ("" + ("A perfect match with λ = ") + rt.seqNumber(self.first, 1) + (" and μ = ") + rt.seqNumber(self.second, 1) + ".")));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((self.goal === 2)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text("Deine Kurve ist links und rechts der Mitte immer gleich hoch. Die grüne ist es nicht. Kann das je passen?", "Your curve always has the same height left and right of the centre. The green one does not. Can this ever match?"));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Achte auf zwei Dinge: die Höhe bei x = 0 und wie stark die Kurve gebogen ist.", "Watch two things: the height at x = 0 and how strongly the curve bends."));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", hit, ((_u, now) => now));
return $__builder0$2;
}
export function LinCurveVisual_formula(self, c, q) {
if ((q === 0)) {
return rt.seqNumber(c, 1);
}
let size = ((Math.abs(q) === 1) ? "" : rt.seqNumber(Math.abs(q), 1));
if ((c === 0)) {
return ((((q < 0) ? "−" : "") + size) + "x²");
}
return (((rt.seqNumber(c, 1) + ((q < 0) ? " − " : " + ")) + size) + "x²");
}
export const LinThirdVisual = rt.struct("LinThirdVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "turn", w: 'State', d: () => 0.0 }, { n: "checked", w: 'State', d: () => rt.set([]) }], { body: (self) => LinThirdVisual_body(self) });
export const LinThirdVisual_vectors = rt.lazy(() => [LinVector_init(1, (-1), 0), LinVector_init(0, 0, 1), LinVector_init(1, 1, 2), LinVector_init(2, 1, 2)]);
export const LinThirdVisual_edge = rt.lazy(() => 119.7);
export function LinThirdVisual_body(self) {
let w = rt.seq.at(LinThirdVisual_vectors(), self.choice);
let inside = (Math.abs(((w.x + w.y) - w.z)) < 1e-9);
let onEdge = (Math.abs((self.turn - LinThirdVisual_edge())) <= 3);
let $__builder0$2 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(["\\((1,\\, -1,\\, 0)\\)", "\\((0,\\, 0,\\, 1)\\)", "\\((1,\\, 1,\\, 2)\\)", "\\((2,\\, 1,\\, 2)\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(262, (onEdge ? (inside ? rt.text("Von der Seite: Der Pfeil liegt in der Ebene", "From the side: the arrow lies in the plane") : rt.text("Von der Seite: Der Pfeil ragt aus der Ebene", "From the side: the arrow sticks out of the plane")) : rt.text("Ebene mit zwei blauen Pfeilen und einem gelben", "Plane with two blue arrows and a yellow one")), ((context, size) => {
let camera = LinCamera(rt.point((size.width / 2), 154), 36, (225 + (onEdge ? LinThirdVisual_edge() : self.turn)), 35);
function spot(s, t) {
return LinCamera_point(camera, LinVector_init(s, t, (s + t)));
}
let low = (-1.0); let high = 1.6;
let sheet = rt.paths.empty();
(sheet = rt.paths.lines(sheet, [spot(low, low), spot(high, low), spot(high, high), spot(low, high)]));
(sheet = rt.paths.close(sheet));
rt.ctx.fill(context, sheet, rt.alpha(SeqColor_point(), 0.16));
rt.ctx.stroke(context, sheet, rt.alpha(SeqColor_point(), 0.7), (onEdge ? 3 : 1.5));
$L1: for (const k of rt.iter(new rt.Range(0, 6, true))) {

let s$2 = (low + (((high - low) / 6) * k));
Ctx_seqLine(context, spot(s$2, low), spot(s$2, high), rt.alpha(SeqColor_point(), 0.25), 1);
Ctx_seqLine(context, spot(low, s$2), spot(high, s$2), rt.alpha(SeqColor_point(), 0.25), 1);
}
let zero = LinCamera_point(camera, LinVector_init(0, 0));
let b1 = LinCamera_point(camera, LinVector_init(1, 0, 1)); let b2 = LinCamera_point(camera, LinVector_init(0, 1, 1)); let tip = LinCamera_point(camera, w);
Ctx_linArrow(context, zero, b1, SeqColor_point());
Ctx_linArrow(context, zero, b2, SeqColor_point());
Ctx_linBoldArrow(context, zero, tip);
Ctx_seqDot(context, zero, rt.color.ink, 4);
if ((Math.abs((self.turn - LinThirdVisual_edge())) > 25)) {
Ctx_linTipLabel(context, "b₁", zero, b1, undefined, SeqColor_point());
Ctx_linTipLabel(context, "b₂", zero, b2, undefined, SeqColor_point());
}
}));
let $__builder2 = SeqSlider(rt.text("Ansicht drehen", "Turn the view"), ("" + rt.int(Math.trunc(self.turn)) + ("°")), rt.binding(self, "turn"), new rt.Range(0, 150, true), 2);
let $__builder3 = LinReadout(rt.text("Von der Seite geprüft", "Checked from the side"), rt.text(("" + rt.int(rt.seq.count(self.checked)) + (" von 4")), ("" + rt.int(rt.seq.count(self.checked)) + (" of 4"))));
let $__builder4;
if ((!onEdge)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, ((self.turn < LinThirdVisual_edge()) ? rt.text("Von hier lässt sich das nicht entscheiden. Dreh weiter, bis die Ebene nur noch ein Strich ist.", "You cannot tell from here. Keep turning until the plane is just a line.") : rt.text("Etwas zu weit. Dreh ein Stück zurück, bis die Ebene nur noch ein Strich ist.", "A little too far. Turn back until the plane is just a line.")));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if (inside) {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, ((self.choice === 0) ? rt.text("Der gelbe Pfeil liegt genau im Strich: (1, −1, 0) = b₁ − b₂. Dieser Hebel bringt keinen neuen Ort.", "The yellow arrow lies exactly in the line: (1, −1, 0) = b₁ − b₂. This lever brings no new place.") : rt.text("Der gelbe Pfeil liegt genau im Strich: (1, 1, 2) = b₁ + b₂. Dieser Hebel bringt keinen neuen Ort.", "The yellow arrow lies exactly in the line: (1, 1, 2) = b₁ + b₂. This lever brings no new place.")));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.good, rt.text("Der gelbe Pfeil ragt aus dem Strich heraus. Mit diesem Hebel verlässt die Drohne die Ebene.", "The yellow arrow sticks out of the line. With this lever the drone leaves the plane."));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), [self.choice, self.turn], undefined, (() => {
if ((Math.abs((self.turn - LinThirdVisual_edge())) <= 3)) {
(($t2) => (self.checked = $t2[0], $t2[1]))(rt.sets.insert(self.checked, self.choice));
}
})), "success", rt.seq.count(self.checked));
return $__builder0$2;
}
export const LinRebuildVisual = rt.struct("LinRebuildVisual", 'view', [{ n: "history", w: 'State', d: () => [[2, 1, 1, 2]] }], { body: (self) => LinRebuildVisual_body(self) });
export function LinRebuildVisual_v1(self) {
let s = rt.seq.at(self.history, (rt.seq.count(self.history) - 1));
return LinVector_init(rt.seq.at(s, 0), rt.seq.at(s, 1));
}
export function LinRebuildVisual_v2(self) {
let s = rt.seq.at(self.history, (rt.seq.count(self.history) - 1));
return LinVector_init(rt.seq.at(s, 2), rt.seq.at(s, 3));
}
export function LinRebuildVisual_body(self) {
let a = LinRebuildVisual_v1(self); let b = LinRebuildVisual_v2(self);
let collapsed = (Math.abs(((a.x * b.y) - (a.y * b.x))) < 1e-6);
let won = (LinVector_isNear(a, LinVector_init(1, 0)) && LinVector_isNear(b, LinVector_init(0, 1)));
let fractions = rt.seq.some(rt.seq.at(self.history, (rt.seq.count(self.history) - 1)), (($0) => (Math.abs(($0 - rt.round($0))) > 1e-6)));
let moves = (rt.seq.count(self.history) - 1);
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text(("" + ("v₁ = ") + LinVector_pair(a) + (", v₂ = ") + LinVector_pair(b)), ("" + ("v₁ = ") + LinVector_pair(a) + (", v₂ = ") + LinVector_pair(b))), ((context, size) => {
let plane = LinPlane(rt.point((size.width / 2), ((size.height / 2) + 14)), 31);
if (collapsed) {
let direction = (((Math.abs(a.x) + Math.abs(a.y)) > 1e-6) ? a : b);
Ctx_seqLine(context, LinPlane_point(plane, LinVector_$16((-20), direction)), LinPlane_point(plane, LinVector_$16(20, direction)), rt.alpha(SeqColor_bad(), 0.5), 7);
} else {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size)), rt.alpha(SeqColor_good(), 0.1));
Ctx_linGrid(context, plane, a, b, rt.alpha(SeqColor_good(), 0.42));
}
Ctx_linAxes(context, plane, size);
let zero = LinPlane_point(plane, LinVector_init(0, 0)); let tipA = LinPlane_point(plane, a); let tipB = LinPlane_point(plane, b);
Ctx_linArrow(context, zero, tipA, SeqColor_point(), 3.5);
Ctx_linBoldArrow(context, zero, tipB);
Ctx_linTipLabel(context, "v₁", zero, tipA, tipB, SeqColor_point());
if (((Math.abs(b.x) + Math.abs(b.y)) > 1e-6)) {
Ctx_linTipLabel(context, "v₂", zero, tipB, tipA, rt.color.ink);
}
}));
let $__builder1 = LinReadout(rt.text(("" + ("Züge: ") + rt.int(moves)), ("" + ("Moves: ") + rt.int(moves))), ("" + ("v₁ = ") + LinVector_pair(a) + ("   v₂ = ") + LinVector_pair(b)));
let $__builder2;
if (won) {
let $__builder3 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Geschafft in ") + rt.int(moves) + (" Zügen. Das Gitter hat seine Form geändert, aber immer die ganze Ebene gefüllt.")), ("" + ("Done in ") + rt.int(moves) + (" moves. The grid changed its shape but always filled the whole plane."))));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, rt.v.either(0, $__builder4));
} else if (collapsed) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, rt.text("Mal 0 war die Falle: Das Gitter ist zu einer Geraden zusammengefallen. Aus v₁ allein baut niemand das alte v₂ wieder auf. Geh einen Zug zurück.", "Times 0 was the trap: the grid has collapsed to a line. Nobody can rebuild the old v₂ from v₁ alone. Go back one move."));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(0, rt.v.either(1, $__builder6));
} else if (fractions) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Der Spann ist noch immer die ganze Ebene. Aber das Drittel kam zu früh, die Brüche wirst du nicht mehr los. Geh zurück und mach erst beide Einträge von v₂ durch 3 teilbar.", "The span is still the whole plane. But the third came too early, and you cannot get rid of the fractions. Go back and first make both entries of v₂ divisible by 3."));
let $__builder8 = $__builder7;
$__builder2 = rt.v.either(1, rt.v.either(0, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, ((moves === 0) ? rt.text("Ziel: v₁ = (1, 0) und v₂ = (0, 1). Mit welchem Zug wird ein Vektor kürzer?", "Goal: v₁ = (1, 0) and v₂ = (0, 1). Which move makes a vector shorter?") : rt.text("Der Spann ist noch immer die ganze Ebene. Versuche, einen Eintrag zu 0 zu machen.", "The span is still the whole plane. Try to turn an entry into 0.")));
let $__builder10 = $__builder9;
$__builder2 = rt.v.either(1, rt.v.either(1, $__builder10));
}
let $__builder11 = LinRebuildVisual_moveRow(self, rt.text("v₁ wird", "v₁ becomes"), [["v₁ + v₂", LinVector_$17(a, b), b], ["v₁ − v₂", LinVector_$19(a, b), b]], (won || collapsed));
let $__builder12 = LinRebuildVisual_moveRow(self, rt.text("v₂ wird", "v₂ becomes"), [["v₂ + v₁", a, LinVector_$17(b, a)], ["v₂ − v₁", a, LinVector_$19(b, a)]], (won || collapsed));
let $__builder13 = LinRebuildVisual_moveRow(self, rt.text("v₂ wird", "v₂ becomes"), [["⅓ · v₂", a, LinVector_$16((1.0 / 3), b)], ["0 · v₂", a, LinVector_$16(0, b)]], (won || collapsed));
let $__builder14 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Zug zurück", "Undo move"), "arrow.uturn.backward", (moves > 0), (() => {
if ((rt.seq.count(self.history) > 1)) {
(($t1) => (self.history = $t1[0], $t1[1]))(rt.seq.removeLast(self.history));
}
}));
let $__builder1$2 = SeqResetButton((() => self.history = [[2, 1, 1, 2]]));
return rt.v.block($__builder0$2, $__builder1$2);
}));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder11, $__builder12, $__builder13, $__builder14);
})), "success", won, ((_u, now) => now)), "light", rt.seq.count(self.history));
return $__builder0$3;
}
export function LinRebuildVisual_moveRow(self, title, options, disabled) {
return rt.v.hstack(undefined, 10, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.secondary), 58, undefined, rt.al.leading);
let $__builder1 = rt.v.each(rt.seq.indices(options), (($k1) => $k1), ((index) => {
let option = rt.seq.at(options, index);
let largest = Math.max(Math.abs(option[1].x), Math.abs(option[2].x), (Math.abs(option[1].y) * 1.4), ...[(Math.abs(option[2].y) * 1.4)]);
let area = Math.abs(((option[1].x * option[2].y) - (option[1].y * option[2].x)));
let tooSmall = (option[0].startsWith("⅓") && (area < 0.9));
let $__builder0$2 = rt.v.a11yLabel(SeqButton(option[0], undefined, (((!disabled) && (largest <= 5)) && (!tooSmall)), (() => (self.history = rt.seq.append(self.history, [option[1].x, option[1].y, option[2].x, option[2].y])))), ((title + " ") + option[0]));
return $__builder0$2;
}));
return rt.v.block($__builder0, $__builder1);
}));
}
