// Erzeugt mit `npm run port-visuals` aus LessonLinearIndependenceVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const LindPlane = rt.struct("LindPlane", 'plain', [{ n: "size" }, { n: "unit" }, { n: "center", d: () => rt.point() }]);
export function LindPlane_at(self, x, y) {
return rt.point(((self.size.width / 2) + (self.unit * (x - self.center.x))), ((self.size.height / 2) - (self.unit * (y - self.center.y))));
}
export function LindPlane_at_2(self, p) {
return LindPlane_at(self, p.x, p.y);
}
export function $17(a, b) {
return rt.point((a.x + b.x), (a.y + b.y));
}
export function $16(s, a) {
return rt.point((s * a.x), (s * a.y));
}
export function Ctx_lindArrow(self, a, b, color, width = 4, dashed = false) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 3))) {
return;
}
let ux = (dx / length); let uy = (dy / length);
let head = Math.min((6 + (2 * width)), (length * 0.6));
let base = rt.point((b.x - (ux * head)), (b.y - (uy * head)));
Ctx_seqLine(self, a, base, color, width, dashed);
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, b));
(tip = rt.paths.line(tip, rt.point((base.x - ((uy * head) * 0.5)), (base.y + ((ux * head) * 0.5)))));
(tip = rt.paths.line(tip, rt.point((base.x + ((uy * head) * 0.5)), (base.y - ((ux * head) * 0.5)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export function Ctx_lindAxes(self, plane, ticksX, ticksY) {
let origin = LindPlane_at(plane, 0, 0);
Ctx_seqLine(self, rt.point(0, origin.y), rt.point(plane.size.width, origin.y), rt.color.tertiary, 1.2);
Ctx_seqLine(self, rt.point(origin.x, 0), rt.point(origin.x, plane.size.height), rt.color.tertiary, 1.2);
$L1: for (const x of rt.iter(ticksX)) {

let p = LindPlane_at(plane, x, 0);
Ctx_seqLine(self, rt.point(p.x, (p.y - 3)), rt.point(p.x, (p.y + 3)), rt.color.tertiary, 1.2);
Ctx_seqLabel(self, ("" + rt.int(x)).replaceAll("-", "−"), rt.point(p.x, (p.y + 11)));
}
$L2: for (const y of rt.iter(ticksY)) {

let p$2 = LindPlane_at(plane, 0, y);
Ctx_seqLine(self, rt.point((p$2.x - 3), p$2.y), rt.point((p$2.x + 3), p$2.y), rt.color.tertiary, 1.2);
Ctx_seqLabel(self, ("" + rt.int(y)).replaceAll("-", "−"), rt.point((p$2.x - 7), p$2.y), rt.unit.trailing);
}
}
export const LindColor_first = rt.lazy(() => SeqColor_point());
export const LindColor_second = rt.lazy(() => rt.color.ink);
export const LindColor_third = rt.lazy(() => SeqColor_bad());
export const lindV1 = rt.lazy(() => rt.point(2, 1));
export const lindV2 = rt.lazy(() => rt.point(1, 2));
export const lindV3 = rt.lazy(() => rt.point(3, 3));
export function lindThirds(n) {
let sign = ((n < 0) ? "−" : "");
return (((n % 3) === 0) ? (sign + ("" + rt.int(Math.trunc(Math.abs(n) / 3)))) : (sign + ("" + rt.int(Math.abs(n)) + ("/3"))));
}
export const LindMotorsVisual = rt.struct("LindMotorsVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "first", w: 'State', d: () => 1.0 }, { n: "second", w: 'State', d: () => 0.0 }, { n: "third", w: 'State', d: () => 0.0 }], { body: (self) => LindMotorsVisual_body(self) });
export function LindMotorsVisual_body(self) {
let c = ((self.mode === 0) ? self.third : 0);
let p1 = $16(self.first, lindV1());
let p2 = $17(p1, $16(self.second, lindV2()));
let end = $17(p2, $16(c, lindV3()));
let idle = (((self.first === 0) && (self.second === 0)) && (c === 0));
let home = ((Math.abs(end.x) < 1e-9) && (Math.abs(end.y) < 1e-9));
let trip = (home && (!idle));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("alle Motoren", "all motors"), rt.text("Motor 3 defekt", "motor 3 broken")], rt.binding(self, "mode"));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Weg des Greifers, er endet bei ") + rt.seqNumber(end.x, 1) + (" und ") + rt.seqNumber(end.y, 1)), ("" + ("Path of the gripper, ending at ") + rt.seqNumber(end.x, 1) + (" and ") + rt.seqNumber(end.y, 1))), ((context, size) => {
let plane = LindPlane(size, 18);
Ctx_lindAxes(context, plane, [(-6), (-3), 3, 6], [(-6), (-3), 3, 6]);
let start = LindPlane_at(plane, 0, 0);
if (trip) {
let area = rt.paths.empty();
(area = rt.paths.lines(area, [start, LindPlane_at_2(plane, p1), LindPlane_at_2(plane, p2)]));
(area = rt.paths.close(area));
rt.ctx.fill(context, area, rt.alpha(SeqColor_good(), 0.18));
}
Ctx_lindArrow(context, start, LindPlane_at_2(plane, p1), LindColor_first());
Ctx_lindArrow(context, LindPlane_at_2(plane, p1), LindPlane_at_2(plane, p2), LindColor_second());
Ctx_lindArrow(context, LindPlane_at_2(plane, p2), LindPlane_at_2(plane, end), LindColor_third());
Ctx_seqDot(context, start, SeqColor_good(), 5, true);
Ctx_seqDot(context, LindPlane_at_2(plane, end), SeqColor_marker(), 7);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((LindPlane_at_2(plane, end).x - 7), (LindPlane_at_2(plane, end).y - 7), 14, 14)), rt.color.navy, 1.5);
}));
let $__builder2 = SeqSlider(rt.text("Motor 1, Richtung (2, 1)", "Motor 1, direction (2, 1)"), (rt.seqNumber(self.first, 1) + " s"), rt.binding(self, "first"), new rt.Range((-2), 2, true), 0.5);
let $__builder3 = SeqSlider(rt.text("Motor 2, Richtung (1, 2)", "Motor 2, direction (1, 2)"), (rt.seqNumber(self.second, 1) + " s"), rt.binding(self, "second"), new rt.Range((-2), 2, true), 0.5);
let $__builder4 = null;
if ((self.mode === 0)) {
let $__builder5 = SeqSlider(rt.text("Motor 3, Richtung (3, 3)", "Motor 3, direction (3, 3)"), (rt.seqNumber(self.third, 1) + " s"), rt.binding(self, "third"), new rt.Range((-2), 2, true), 0.5);
let $__builder6 = $__builder5;
$__builder4 = rt.v.maybe($__builder6);
} else {
$__builder4 = rt.v.maybe(null);
}
let $__builder7 = LindMotorsVisual_status(self, end, idle, trip);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder7);
})), "success", trip, ((_u, now) => now));
return $__builder0$2;
}
export function LindMotorsVisual_status(self, end, idle, trip) {
let $__builder0;
if (trip) {
let $__builder1 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle Motoren sind gelaufen, und der Greifer steht wieder am Start. Motor 1 und 2 liefen gleich lang, Motor 3 genauso lang in Gegenrichtung.", "All motors ran, and the gripper is back at the start. Motors 1 and 2 ran equally long, motor 3 just as long in the opposite direction."));
let $__builder2 = $__builder1;
$__builder0 = rt.v.either(0, rt.v.either(0, rt.v.either(0, $__builder2)));
} else if (idle) {
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Kein Motor läuft. So steht der Greifer natürlich am Start, das zählt nicht.", "No motor is running. Of course the gripper is at the start then, that does not count."));
let $__builder4 = $__builder3;
$__builder0 = rt.v.either(0, rt.v.either(0, rt.v.either(1, $__builder4)));
} else if (((Math.abs(end.x) > 8.4) || (Math.abs(end.y) > 6.7))) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Der Greifer ist aus dem Bild gefahren, bis (") + rt.seqNumber(end.x, 1) + (" | ") + rt.seqNumber(end.y, 1) + (").")), ("" + ("The gripper has left the picture, it is at (") + rt.seqNumber(end.x, 1) + (" | ") + rt.seqNumber(end.y, 1) + (")."))));
let $__builder6 = $__builder5;
$__builder0 = rt.v.either(0, rt.v.either(1, rt.v.either(0, $__builder6)));
} else if ((self.mode === 1)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Der Greifer steht bei (") + rt.seqNumber(end.x, 1) + (" | ") + rt.seqNumber(end.y, 1) + ("). Schaffst du es ohne Motor 3 zurück, ohne beide auf 0 zu stellen?")), ("" + ("The gripper is at (") + rt.seqNumber(end.x, 1) + (" | ") + rt.seqNumber(end.y, 1) + ("). Can you get back without motor 3, without setting both to 0?"))));
let $__builder8 = $__builder7;
$__builder0 = rt.v.either(0, rt.v.either(1, rt.v.either(1, $__builder8)));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Der Greifer steht bei (") + rt.seqNumber(end.x, 1) + (" | ") + rt.seqNumber(end.y, 1) + ("). Bring ihn zum grünen Start zurück, aber lass dabei Motoren laufen.")), ("" + ("The gripper is at (") + rt.seqNumber(end.x, 1) + (" | ") + rt.seqNumber(end.y, 1) + ("). Bring it back to the green start, but keep motors running."))));
let $__builder10 = $__builder9;
$__builder0 = rt.v.either(1, $__builder10);
}
return $__builder0;
}
export const LindRecipesVisual = rt.struct("LindRecipesVisual", 'view', [{ n: "t", w: 'State', d: () => 0.5 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => LindRecipesVisual_body(self) });
export function LindRecipesVisual_resting(self, t) {
return ((t === (-1)) ? 1 : ((t === (-2)) ? 2 : ((t === 0) ? 3 : null)));
}
export function LindRecipesVisual_body(self) {
let a = (1 + self.t); let b = (2 + self.t); let c = (-self.t);
let p1 = $16(a, lindV1());
let p2 = $17(p1, $16(b, lindV2()));
let goal = rt.point(4, 5);
let $__builder0$3 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(270, rt.text(("" + ("Weg vom Ursprung zum Ziel (4, 5) mit den Laufzeiten ") + rt.seqNumber(a, 1) + (", ") + rt.seqNumber(b, 1) + (" und ") + rt.seqNumber(c, 1)), ("" + ("Path from the origin to the target (4, 5) with running times ") + rt.seqNumber(a, 1) + (", ") + rt.seqNumber(b, 1) + (" and ") + rt.seqNumber(c, 1))), ((context, size) => {
let plane = LindPlane(size, 19, rt.point(1.5, 2));
Ctx_lindAxes(context, plane, [(-4), (-2), 2, 4, 6, 8], [(-4), (-2), 2, 4, 6, 8]);
Ctx_lindArrow(context, LindPlane_at(plane, 0, 0), LindPlane_at_2(plane, p1), LindColor_first());
Ctx_lindArrow(context, LindPlane_at_2(plane, p1), LindPlane_at_2(plane, p2), LindColor_second());
Ctx_lindArrow(context, LindPlane_at_2(plane, p2), LindPlane_at_2(plane, goal), LindColor_third());
Ctx_seqDot(context, LindPlane_at_2(plane, goal), SeqColor_good(), 6, true);
Ctx_seqLabel(context, "w", rt.point((LindPlane_at_2(plane, goal).x - 15), (LindPlane_at_2(plane, goal).y - 10)), undefined, SeqColor_good(), 14, true);
}));
let $__builder1$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = LindRecipesVisual_cell(self, "v₁", a, LindColor_first());
let $__builder1 = LindRecipesVisual_cell(self, "v₂", b, LindColor_second());
let $__builder2 = LindRecipesVisual_cell(self, "v₃", c, LindColor_third());
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Wie oft die Rundreise dazu?", "How many round trips added?"), ("t = " + rt.seqNumber(self.t, 1)), rt.binding(self, "t"), new rt.Range((-3), 1, true), 0.5);
let $__builder3;
{ let $c1, motor; if (($c1 = LindRecipesVisual_resting(self, self.t), true) && $c1 != null && (motor = $c1, true)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, (rt.text(("" + ("Motor ") + rt.int(motor) + (" steht still, und der Greifer kommt trotzdem an.")), ("" + ("Motor ") + rt.int(motor) + (" rests, and the gripper still arrives."))) + ((rt.seq.count(self.found) === 3) ? rt.text(" Das geht mit jedem der drei.", " This works for each of the three.") : rt.text(" Geht es auch ohne einen anderen?", " Does it also work without another one?"))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Das Ziel bleibt w = (4, 5), nur der Weg ändert sich. Finde ein t, bei dem ein Motor ganz ausbleibt.", "The target stays w = (4, 5), only the path changes. Find a t for which one motor is not needed at all."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
} }
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), self.t, undefined, ((_u, now) => {
{ let $c2, motor$2; if (($c2 = LindRecipesVisual_resting(self, now), true) && $c2 != null && (motor$2 = $c2, true)) {
(($t3) => (self.found = $t3[0], $t3[1]))(rt.sets.insert(self.found, motor$2));
} }
})), "success", rt.seq.count(self.found));
return $__builder0$3;
}
export function LindRecipesVisual_cell(self, name, value, color) {
return rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 2, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(name), rt.appFont(14, "bold")), color);
let $__builder1 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value, 1)), rt.appFont(22, "display"))), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity), "vertical", 8), rt.v.fill(rt.v.rounded(12), ((value === 0) ? rt.alpha(SeqColor_good(), 0.18) : rt.color.headerTint))), "combine");
}
export const LindPlaneVisual = rt.struct("LindPlaneVisual", 'view', [{ n: "height", w: 'State', d: () => 0.0 }], { body: (self) => LindPlaneVisual_body(self) });
export function LindPlaneVisual_body(self) {
let gap = (self.height - 2);
let inside = (Math.abs(gap) < 1e-9);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(270, rt.text(("" + ("Ebene z gleich x plus y und ein Vektor mit der Höhe ") + rt.seqNumber(self.height, 1) + (" über dem Punkt (1, 1)")), ("" + ("Plane z equals x plus y and a vector of height ") + rt.seqNumber(self.height, 1) + (" above the point (1, 1)"))), ((context, size) => {
let origin = rt.point((size.width * 0.5), (size.height * 0.75));
let s = 53;
function at(x, y, z) {
let dx = (((-0.72) * x) + (1.18 * y)); let dy = (((0.5 * x) + (0.22 * y)) - z);
return rt.point((origin.x + (s * dx)), (origin.y + (s * dy)));
}
function patch(points, color) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
(path = rt.paths.close(path));
rt.ctx.fill(context, path, color);
}
patch([at(0, 0, 0), at(1.5, 0, 0), at(1.5, 1.5, 0), at(0, 1.5, 0)], rt.alpha(rt.color.tertiary, 0.16));
Ctx_seqLine(context, at(0, 0, 0), at(1.9, 0, 0), rt.color.tertiary, 1.2);
Ctx_seqLine(context, at(0, 0, 0), at(0, 2.1, 0), rt.color.tertiary, 1.2);
Ctx_seqLine(context, at(0, 0, 0), at(0, 0, 3.4), rt.color.tertiary, 1.2);
Ctx_seqLabel(context, "x", at(2.05, 0, 0));
Ctx_seqLabel(context, "y", at(0, 2.22, 0));
Ctx_seqLabel(context, "z", at(0, 0, 3.56));
let e = [at(0, 0, 0), at(1.5, 0, 1.5), at(1.5, 1.5, 3), at(0, 1.5, 1.5)];
patch(e, rt.alpha(SeqColor_point(), 0.16));
let edge = rt.paths.empty();
(edge = rt.paths.lines(edge, e));
(edge = rt.paths.close(edge));
rt.ctx.stroke(context, edge, rt.alpha(SeqColor_point(), 0.5), 1);
Ctx_seqLabel(context, "E", at(0.2, 1.38, 1.58), undefined, SeqColor_point(), 14, true);
Ctx_seqLine(context, at(1, 1, 0), at(1, 1, 2), rt.alpha(rt.color.secondary, 0.7), 1.4, true);
if ((!inside)) {
Ctx_seqLine(context, at(1, 1, 2), at(1, 1, self.height), SeqColor_bad(), 3);
}
Ctx_seqDot(context, at(1, 1, 2), SeqColor_good(), 5, inside);
Ctx_lindArrow(context, at(0, 0, 0), at(1, 0, 1), LindColor_first());
Ctx_lindArrow(context, at(0, 0, 0), at(0, 1, 1), LindColor_first());
Ctx_lindArrow(context, at(0, 0, 0), at(1, 1, self.height), (inside ? SeqColor_good() : SeqColor_marker()));
Ctx_seqLabel(context, "b₁", rt.point((at(1, 0, 1).x - 13), (at(1, 0, 1).y - 4)), undefined, LindColor_first(), 13, true);
Ctx_seqLabel(context, "b₂", rt.point((at(0, 1, 1).x + 13), (at(0, 1, 1).y + 8)), undefined, LindColor_first(), 13, true);
let tip = at(1, 1, self.height);
Ctx_seqLabel(context, "c", rt.point((tip.x + 12), (tip.y + ((gap > 0) ? (-7) : 9))), undefined, rt.color.ink, 14, true);
}));
let $__builder1 = SeqSlider(rt.text("Dritter Eintrag h", "Third entry h"), ("h = " + rt.seqNumber(self.height, 1)), rt.binding(self, "height"), new rt.Range(0, 3.5, true), 0.5);
let $__builder2;
if (inside) {
let $__builder3 = SeqStatus(SeqStatus_Mood.good, rt.text("Genau hier liegt der Vektor in der Ebene, denn 1 + 1 = 2. Er ist b₁ + b₂ und bringt nichts Neues. Die drei sind abhängig.", "Right here the vector lies in the plane, because 1 + 1 = 2. It is b₁ + b₂ and adds nothing new. The three are dependent."));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, ((gap > 0) ? rt.text(("" + ("Die Spitze liegt ") + rt.seqNumber(gap, 1) + (" über der Ebene. Der Vektor zeigt aus E heraus, die drei sind unabhängig.")), ("" + ("The tip is ") + rt.seqNumber(gap, 1) + (" above the plane. The vector points out of E, the three are independent."))) : rt.text(("" + ("Die Spitze liegt ") + rt.seqNumber((-gap), 1) + (" unter der Ebene. Der Vektor zeigt aus E heraus, die drei sind unabhängig.")), ("" + ("The tip is ") + rt.seqNumber((-gap), 1) + (" below the plane. The vector points out of E, the three are independent.")))));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(1, $__builder6);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "success", inside, ((_u, now) => now));
return $__builder0$2;
}
export const LindThirdVisual = rt.struct("LindThirdVisual", 'view', [{ n: "pair", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => (-1.0) }, { n: "y", w: 'State', d: () => 2.0 }], { body: (self) => LindThirdVisual_body(self) });
export function LindThirdVisual_body(self) {
let c = rt.point(self.x, self.y);
let other = ((self.pair === 0) ? lindV2() : rt.point(4, 2));
let n1 = Math.trunc(((2 * self.x) - self.y)); let n2 = Math.trunc(((2 * self.y) - self.x));
let corner = $16((n1 / 3), lindV1());
let covers = ((self.x === (2 * self.y)) || ((self.x * other.y) === (self.y * other.x)));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["\\((2, 1), (1, 2)\\)", "\\((2, 1), (4, 2)\\)"], rt.binding(self, "pair"));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Zwei feste Vektoren und ein beweglicher Vektor c gleich (") + rt.int(Math.trunc(self.x)) + (", ") + rt.int(Math.trunc(self.y)) + (")")), ("" + ("Two fixed vectors and a movable vector c equal to (") + rt.int(Math.trunc(self.x)) + (", ") + rt.int(Math.trunc(self.y)) + (")"))), ((context, size) => {
let plane = LindPlane(size, 21);
Ctx_lindAxes(context, plane, [(-6), (-4), (-2), 2, 4, 6], [(-4), (-2), 2, 4]);
let origin = LindPlane_at(plane, 0, 0);
if ((self.pair === 0)) {
Ctx_seqLine(context, origin, LindPlane_at_2(plane, corner), LindColor_first(), 3, true);
Ctx_seqLine(context, LindPlane_at_2(plane, corner), LindPlane_at_2(plane, c), LindColor_second(), 3, true);
} else {
Ctx_seqLine(context, LindPlane_at(plane, (-8), (-4)), LindPlane_at(plane, 8, 4), rt.alpha(LindColor_first(), 0.4), 2);
}
if (covers) {
Ctx_lindArrow(context, origin, LindPlane_at_2(plane, c), SeqColor_marker(), 11);
}
Ctx_lindArrow(context, origin, LindPlane_at_2(plane, other), LindColor_second(), ((self.pair === 0) ? 4 : 3));
Ctx_lindArrow(context, origin, LindPlane_at_2(plane, lindV1()), LindColor_first(), ((self.pair === 0) ? 4 : 5));
if ((!covers)) {
Ctx_lindArrow(context, origin, LindPlane_at_2(plane, c), SeqColor_marker(), 5);
}
if (((!covers) || ((self.x === 0) && (self.y === 0)))) {
Ctx_seqDot(context, LindPlane_at_2(plane, c), SeqColor_marker(), 5);
}
let length = Math.max(1, Math.sqrt(((self.x * self.x) + (self.y * self.y))));
let labelX = (covers ? ((-self.y) / length) : (self.x / length));
let labelY = (covers ? (self.x / length) : (self.y / length));
Ctx_seqLabel(context, "c", rt.point((LindPlane_at_2(plane, c).x + (16 * labelX)), (LindPlane_at_2(plane, c).y - (16 * labelY))), undefined, rt.color.ink, 14, true);
}));
let $__builder2 = SeqSlider(rt.text("Erster Eintrag von c", "First entry of c"), rt.seqNumber(self.x, 0), rt.binding(self, "x"), new rt.Range((-3), 3, true));
let $__builder3 = SeqSlider(rt.text("Zweiter Eintrag von c", "Second entry of c"), rt.seqNumber(self.y, 0), rt.binding(self, "y"), new rt.Range((-3), 3, true));
let $__builder4 = LindThirdVisual_status(self, n1, n2);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export function LindThirdVisual_status(self, n1, n2) {
let $__builder0;
if (((self.x === 0) && (self.y === 0))) {
let $__builder1 = SeqStatus(SeqStatus_Mood.bad, rt.text("Der Nullvektor. Ihn bekommt man schon mit den Faktoren 0 und 0.", "The zero vector. You get it with the factors 0 and 0."));
let $__builder2 = $__builder1;
$__builder0 = rt.v.either(0, rt.v.either(0, $__builder2));
} else if ((self.pair === 0)) {
let $__builder3 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("c = ") + lindThirds(n1) + (" · (2, 1) + ") + LindThirdVisual_term(self, n2) + (" · (1, 2). Wieder nichts Neues. Findest du ein c, das man nicht zusammensetzen kann?")), ("" + ("c = ") + lindThirds(n1) + (" · (2, 1) + ") + LindThirdVisual_term(self, n2) + (" · (1, 2). Nothing new again. Can you find a c that cannot be put together?"))));
let $__builder4 = $__builder3;
$__builder0 = rt.v.either(0, rt.v.either(1, $__builder4));
} else if ((self.x === (2 * self.y))) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("c = ") + rt.seqNumber(self.y, 0) + (" · (2, 1). Alle drei liegen auf derselben Geraden.")), ("" + ("c = ") + rt.seqNumber(self.y, 0) + (" · (2, 1). All three lie on the same line."))));
let $__builder6 = $__builder5;
$__builder0 = rt.v.either(1, rt.v.either(0, $__builder6));
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Dieses c ist neu, die beiden anderen erreichen es nicht. Trotzdem sind die drei abhängig: 2 · (2, 1) − 1 · (4, 2) + 0 · c = 0.", "This c is new, the other two cannot reach it. Still the three are dependent: 2 · (2, 1) − 1 · (4, 2) + 0 · c = 0."));
let $__builder8 = $__builder7;
$__builder0 = rt.v.either(1, rt.v.either(1, $__builder8));
}
return $__builder0;
}
export function LindThirdVisual_term(self, n) {
return ((n < 0) ? (("(" + lindThirds(n)) + ")") : lindThirds(n));
}
export const LindFunctionsVisual = rt.struct("LindFunctionsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 1.0 }, { n: "b", w: 'State', d: () => 1.0 }, { n: "c", w: 'State', d: () => 0.0 }], { body: (self) => LindFunctionsVisual_body(self) });
export const LindFunctionsVisual_Family = rt.struct("LindFunctionsVisual_Family", 'plain', [{ n: "title" }, { n: "names" }, { n: "parts" }, { n: "range" }, { n: "top" }, { n: "ticks" }]);
export const LindFunctionsVisual_families = rt.lazy(() => [LindFunctionsVisual_Family("\\(x,\\ x^2\\)", ["x", "x²"], [(($0) => $0), (($0$2) => ($0$2 * $0$2))], 2.4, 4.5, [(-4), (-2), 0, 2, 4]), LindFunctionsVisual_Family("\\(\\sin x,\\ \\cos x\\)", ["sin x", "cos x"], [(($0$3) => Math.sin($0$3)), (($0$4) => Math.cos($0$4))], 6.6, 3.2, [(-2), 0, 2]), LindFunctionsVisual_Family("\\(1,\\ \\sin^2 x,\\ \\cos^2 x\\)", ["1", "sin² x", "cos² x"], [((_u) => 1), (($0$5) => (Math.sin($0$5) * Math.sin($0$5))), (($0$6) => (Math.cos($0$6) * Math.cos($0$6)))], 6.6, 4.5, [(-4), (-2), 0, 2, 4])]);
export function LindFunctionsVisual_body(self) {
let family = rt.seq.at(LindFunctionsVisual_families(), self.choice);
let factors = ((self.choice === 2) ? [self.a, self.b, self.c] : [self.a, self.b]);
let idle = rt.seq.every(factors, (($0) => ($0 === 0)));
let flat = (idle || (((self.choice === 2) && (self.b === (-self.a))) && (self.c === (-self.a))));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(LindFunctionsVisual_families(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(210, (flat ? rt.text("Die Summe ist überall null", "The sum is zero everywhere") : rt.text("Graph der Summe, sie ist nicht überall null", "Graph of the sum, it is not zero everywhere")), ((context, size) => {
let scale = SeqScale(new rt.Range((-family.range), family.range, true), new rt.Range((-family.top), family.top, true), size);
Ctx_seqAxes(context, scale, ((family.range < 3) ? [(-2), (-1), 0, 1, 2] : [(-6), (-3), 0, 3, 6]), family.ticks, 0);
Ctx_seqLine(context, SeqScale_point(scale, (-family.range), 0), SeqScale_point(scale, family.range, 0), SeqColor_good(), 2, true);
function sum(x) {
let total = 0.0;
$L2: for (const i of rt.iter(rt.seq.indices(factors))) {

(total = (total + (rt.seq.at(factors, i) * (rt.seq.at(family.parts, i))(x))));
}
return total;
}
let steps = 240;
let path = rt.paths.empty();
let points = [];
$L3: for (const i$2 of rt.iter(new rt.Range(0, steps, true))) {

let x$2 = ((-family.range) + (((2 * family.range) * i$2) / steps));
let y = sum(x$2);
(points = rt.seq.append(points, SeqScale_point(scale, x$2, y)));
}
(path = rt.paths.lines(path, points));
rt.ctx.stroke(context, path, ((flat && (!idle)) ? SeqColor_good() : (idle ? rt.color.tertiary : SeqColor_point())), rt.strokeStyle(3.5, "round", "round"));
}));
let $__builder2 = SeqSlider((rt.text("Faktor vor ", "Factor of ") + rt.seq.at(family.names, 0)), rt.seqNumber(self.a, 1), rt.binding(self, "a"), new rt.Range((-2), 2, true), 0.5);
let $__builder3 = SeqSlider((rt.text("Faktor vor ", "Factor of ") + rt.seq.at(family.names, 1)), rt.seqNumber(self.b, 1), rt.binding(self, "b"), new rt.Range((-2), 2, true), 0.5);
let $__builder4 = null;
if ((self.choice === 2)) {
let $__builder5 = SeqSlider((rt.text("Faktor vor ", "Factor of ") + rt.seq.at(family.names, 2)), rt.seqNumber(self.c, 1), rt.binding(self, "c"), new rt.Range((-2), 2, true), 0.5);
let $__builder6 = $__builder5;
$__builder4 = rt.v.maybe($__builder6);
} else {
$__builder4 = rt.v.maybe(null);
}
let $__builder7;
if (idle) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Alle Faktoren sind 0. Das klappt immer und zählt nicht.", "All factors are 0. That always works and does not count."));
let $__builder9 = $__builder8;
$__builder7 = rt.v.either(0, rt.v.either(0, $__builder9));
} else if (flat) {
let $__builder10 = SeqStatus(SeqStatus_Mood.good, rt.text("Die Summe ist überall 0, für jedes x. Dahinter steckt sin² x + cos² x = 1. Die drei Funktionen sind abhängig.", "The sum is 0 everywhere, for every x. Behind this is sin² x + cos² x = 1. The three functions are dependent."));
let $__builder11 = $__builder10;
$__builder7 = rt.v.either(0, rt.v.either(1, $__builder11));
} else {
let $__builder12 = SeqStatus(SeqStatus_Mood.bad, rt.text("Die blaue Kurve ist nicht überall 0. Einzelne Nullstellen genügen nicht, sie muss ganz auf der grünen Linie liegen.", "The blue curve is not 0 everywhere. Single zeros are not enough, it has to lie on the green line entirely."));
let $__builder13 = $__builder12;
$__builder7 = rt.v.either(1, $__builder13);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder7);
})), "success", (flat && (!idle)), ((_u, now) => now));
return $__builder0$2;
}
export const LindParameterVisual = rt.struct("LindParameterVisual", 'view', [{ n: "t", w: 'State', d: () => 0.5 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => LindParameterVisual_body(self) });
export function LindParameterVisual_body(self) {
let rest = (4 - (self.t * self.t));
let hit = (Math.abs(rest) < 1e-9);
let $__builder0$3 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Vektoren u gleich (1, ") + rt.seqNumber(self.t, 2) + (") und v gleich (") + rt.seqNumber(self.t, 2) + (", 4)")), ("" + ("Vectors u equal to (1, ") + rt.seqNumber(self.t, 2) + (") and v equal to (") + rt.seqNumber(self.t, 2) + (", 4)"))), ((context, size) => {
let plane = LindPlane(size, 27, rt.point(0, 0.6));
Ctx_lindAxes(context, plane, [(-4), (-2), 2, 4], [(-2), 2, 4]);
let origin = LindPlane_at(plane, 0, 0);
let u = rt.point(1, self.t); let v = rt.point(self.t, 4);
Ctx_seqLine(context, LindPlane_at(plane, (-6), ((-6) * self.t)), LindPlane_at(plane, 6, (6 * self.t)), (hit ? SeqColor_good() : rt.alpha(SeqColor_point(), 0.35)), 2, (!hit));
Ctx_lindArrow(context, origin, LindPlane_at_2(plane, v), LindColor_second(), 4);
Ctx_lindArrow(context, origin, LindPlane_at_2(plane, u), LindColor_first(), 5);
Ctx_seqLabel(context, "u", rt.point((LindPlane_at_2(plane, u).x + 13), (LindPlane_at_2(plane, u).y + 9)), undefined, LindColor_first(), 14, true);
Ctx_seqLabel(context, "v", rt.point((LindPlane_at_2(plane, v).x + ((self.t < 0) ? (-13) : 13)), (LindPlane_at_2(plane, v).y + 2)), undefined, LindColor_second(), 14, true);
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label("1 · 4 − t · t"), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(rest, 2)), rt.appFont(24, "display"))), (hit ? rt.color.success : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Parameter t", "Parameter t"), ("t = " + rt.seqNumber(self.t, 2)), rt.binding(self, "t"), new rt.Range((-3), 3, true), 0.25);
let $__builder3;
if (hit) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, (rt.text(("" + ("Abhängig: Beide liegen auf einer Geraden, v = ") + ((self.t > 0) ? "2" : "(−2)") + (" · u.")), ("" + ("Dependent: both lie on one line, v = ") + ((self.t > 0) ? "2" : "(−2)") + (" · u."))) + ((rt.seq.count(self.found) === 2) ? rt.text(" Mehr Ausnahmen gibt es nicht.", " There are no more exceptions.") : rt.text(" Es gibt noch einen zweiten Wert.", " There is a second value."))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Unabhängig: v liegt nicht auf der Geraden durch u. Bei welchen t ändert sich das?", "Independent: v does not lie on the line through u. For which t does that change?"));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), self.t, undefined, ((_u, now) => {
if ((Math.abs((4 - (now * now))) < 1e-9)) {
(($t1) => (self.found = $t1[0], $t1[1]))(rt.sets.insert(self.found, ((now > 0) ? 1 : (-1))));
}
})), "success", hit, ((_u$2, now$2) => now$2));
return $__builder0$3;
}
