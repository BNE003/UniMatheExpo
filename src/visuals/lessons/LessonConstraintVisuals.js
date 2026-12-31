// Erzeugt mit `npm run port-visuals` aus LessonConstraintVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function Ctx_lagArrow(self, a, b, color, width = 3) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 3))) {
return;
}
let ux = (dx / length); let uy = (dy / length);
let head = Math.min(10, (length * 0.6));
let base = rt.point((b.x - (ux * head)), (b.y - (uy * head)));
let shaft = rt.paths.empty();
(shaft = rt.paths.move(shaft, a));
(shaft = rt.paths.line(shaft, base));
rt.ctx.stroke(self, shaft, color, rt.strokeStyle(width, "round"));
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, b));
(tip = rt.paths.line(tip, rt.point((base.x - ((uy * head) * 0.55)), (base.y + ((ux * head) * 0.55)))));
(tip = rt.paths.line(tip, rt.point((base.x + ((uy * head) * 0.55)), (base.y - ((ux * head) * 0.55)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export const LagPlane = rt.struct("LagPlane", 'plain', [{ n: "origin" }, { n: "unit" }]);
export function LagPlane_point(self, x, y) {
return rt.point((self.origin.x + (self.unit * x)), (self.origin.y - (self.unit * y)));
}
export function LagPlane_axes(self, context, size) {
let color = rt.alpha(rt.color.tertiary, 0.45);
Ctx_seqLine(context, rt.point(6, self.origin.y), rt.point((size.width - 6), self.origin.y), color, 1);
Ctx_seqLine(context, rt.point(self.origin.x, 6), rt.point(self.origin.x, (size.height - 6)), color, 1);
}
export function LagPlane_circle(self, x, y, radius) {
let center = LagPlane_point(self, x, y);
let r = (self.unit * radius);
return rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - r), (center.y - r), (2 * r), (2 * r)));
}
export const LagValue = rt.struct("LagValue", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => LagValue_body(self) });
export function LagValue_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.flex(rt.v.vstack(0, 1, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1), 0.7);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(12, "semibold")), rt.color.secondary), 1), 0.7);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), "combine");
return $__builder0$2;
}
export const LagHoursVisual = rt.struct("LagHoursVisual", 'view', [{ n: "maths", w: 'State', d: () => 10.0 }, { n: "tried", w: 'State', d: () => rt.set([10]) }], { body: (self) => LagHoursVisual_body(self) });
export function LagHoursVisual_total(self, x) {
return ((12 * Math.sqrt(x)) + (6 * Math.sqrt((20 - x))));
}
export function LagHoursVisual_body(self) {
let physics = (20 - self.maths);
let best = (self.maths === 16);
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(undefined, rt.text("Gesamtpunkte für jede ausprobierte Aufteilung", "Total points for every split you tried"), ((context, size) => {
let scale = SeqScale(new rt.Range((-1), 20.4, true), new rt.Range(20, 66, true), size, undefined, 36);
Ctx_seqAxes(context, scale, [], [20, 30, 40, 50, 60], 0);
$L1: for (const hours of rt.iter([0, 5, 10, 15, 20])) {

Ctx_seqLabel(context, ("" + rt.int(hours)), rt.point(SeqScale_x_2(scale, hours), (size.height - 25)));
}
Ctx_seqLabel(context, rt.text("Stunden Mathe", "Hours of maths"), rt.point((size.width - 12), (size.height - 9)), rt.unit.trailing);
Ctx_seqLabel(context, rt.text("Punkte", "Points"), rt.point((scale.left + 6), 14), rt.unit.leading);
$L2: for (const x of rt.iter(self.tried)) {
 if (!(!rt.eq(x, self.maths))) continue;
Ctx_seqDot(context, SeqScale_point(scale, x, LagHoursVisual_total(self, x)), rt.alpha(SeqColor_point(), 0.45), 4);
}
let now = SeqScale_point(scale, self.maths, LagHoursVisual_total(self, self.maths));
Ctx_seqLine(context, rt.point(now.x, SeqScale_y_2(scale, 20)), now, SeqColor_marker(), 3);
Ctx_seqDot(context, now, (best ? SeqColor_good() : SeqColor_point()), 6, true);
}));
let $__builder1$2 = rt.v.hstack(0, 8, (() => {
let $__builder0$2 = LagValue(rt.text(("" + ("Mathe, ") + rt.seqNumber(self.maths, 1) + (" h")), ("" + ("Maths, ") + rt.seqNumber(self.maths, 1) + (" h"))), rt.seqNumber((12 * Math.sqrt(self.maths)), 2, true));
let $__builder1 = LagValue(rt.text(("" + ("Physik, ") + rt.seqNumber(physics, 1) + (" h")), ("" + ("Physics, ") + rt.seqNumber(physics, 1) + (" h"))), rt.seqNumber((6 * Math.sqrt(physics)), 2, true));
let $__builder2 = LagValue(rt.text("zusammen", "together"), rt.seqNumber(LagHoursVisual_total(self, self.maths), 2, true), (best ? SeqColor_good() : SeqColor_point()));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Stunden für Mathe", "Hours for maths"), (rt.seqNumber(self.maths, 1) + " h"), rt.binding(self, "maths"), new rt.Range(0, 20, true), 0.5);
let $__builder3;
if (best) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("60 Punkte. Geh eine halbe Stunde nach links und nach rechts: Beides ist ein wenig schlechter.", "60 points. Go half an hour to the left and to the right: both are slightly worse."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((Math.abs((self.maths - 16)) <= 2)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Ganz nah dran. Hier ändert sich die Summe kaum noch.", "Very close. Here the total hardly changes any more."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else if ((self.maths < 16)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Verschiebe Zeit zu Mathe. Steigt die Summe noch?", "Move time to maths. Does the total still rise?"));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, rt.v.either(0, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.bad, rt.text("Zu viel Mathe: Die letzten Stunden bringen dort wenig, und in Physik fehlen sie.", "Too much maths: the last hours add little there, and physics misses them."));
let $__builder11 = $__builder10;
$__builder3 = rt.v.either(1, rt.v.either(1, $__builder11));
}
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), self.maths, undefined, ((_u, now$2) => {
(($t3) => (self.tried = $t3[0], $t3[1]))(rt.sets.insert(self.tried, now$2));
})), "success", best, ((_u$2, now$3) => now$3)), "selection", self.maths);
return $__builder0$3;
}
export const LagLevelVisual = rt.struct("LagLevelVisual", 'view', [{ n: "wish", w: 'State', d: () => 54.0 }], { body: (self) => LagLevelVisual_body(self) });
export function LagLevelVisual_better(self) {
if (!((self.wish < 60))) {
return null;
}
let middle = Math.atan(0.5);
let half = Math.acos((self.wish / 60));
let low = Math.max(0, (middle - half)); let high = Math.min((Math.PI / 2), (middle + half));
let right = ((20 * Math.cos(low)) * Math.cos(low));
let left = ((20 * Math.cos(high)) * Math.cos(high));
return new rt.Range(left, right, true);
}
export function LagLevelVisual_body(self) {
let touches = (self.wish === 60);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Höhenlinie für ") + rt.seqNumber(self.wish, 1) + (" Punkte und die Strecke x plus y gleich 20")), ("" + ("Level curve for ") + rt.seqNumber(self.wish, 1) + (" points and the segment x plus y equals 20"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 24, true), new rt.Range(0, 24, true), size, 30, 36);
Ctx_seqAxes(context, scale, [], [0, 5, 10, 15, 20], 0);
$L1: for (const hours of rt.iter([5, 10, 15, 20])) {

Ctx_seqLabel(context, ("" + rt.int(hours)), rt.point(SeqScale_x_2(scale, hours), (size.height - 25)));
}
Ctx_seqLabel(context, rt.text("x Stunden Mathe", "x hours of maths"), rt.point((size.width - 12), (size.height - 9)), rt.unit.trailing);
Ctx_seqLabel(context, rt.text("y Stunden Physik", "y hours of physics"), rt.point((scale.left + 5), 16), rt.unit.leading);
Ctx_seqLine(context, SeqScale_point(scale, 0, 20), SeqScale_point(scale, 20, 0), SeqColor_point(), 3);
{ let $c2, better; if (($c2 = LagLevelVisual_better(self), true) && $c2 != null && (better = $c2, true)) {
Ctx_seqLine(context, SeqScale_point(scale, better.lowerBound, (20 - better.lowerBound)), SeqScale_point(scale, better.upperBound, (20 - better.upperBound)), SeqColor_good(), 7);
} }
let level = rt.paths.empty();
let started = false;
$L3: for (const step of rt.iter(new rt.Range(0, 240, true))) {

let x = (step / 10);
let rest = ((self.wish - (12 * Math.sqrt(x))) / 6);
if (!((rest >= 0))) {
break $L3;
}
let y = (rest * rest);
if (!((y <= 21.5))) {
continue $L3;
}
if (started) {
(level = rt.paths.line(level, SeqScale_point(scale, x, y)));
} else {
(level = rt.paths.move(level, SeqScale_point(scale, x, y)));
started = true;
}
}
let end = ((self.wish / 12) * (self.wish / 12));
if ((started && (end <= 24))) {
(level = rt.paths.line(level, SeqScale_point(scale, end, 0)));
}
rt.ctx.stroke(context, level, SeqColor_marker(), rt.strokeStyle(4, "round", "round"));
if (touches) {
Ctx_seqDot(context, SeqScale_point(scale, 16, 4), SeqColor_good(), 6, true);
}
Ctx_seqLabel(context, "x + y = 20", rt.point((scale.left + 5), SeqScale_y_2(scale, 9)), rt.unit.leading, SeqColor_point(), 13, true);
}));
let $__builder1 = SeqSlider(rt.text("Wunschpunktzahl c", "Points you wish for, c"), ("c = " + rt.seqNumber(self.wish, 1)), rt.binding(self, "wish"), new rt.Range(50, 66, true), 0.5);
let $__builder2;
if (touches) {
let $__builder3 = SeqStatus(SeqStatus_Mood.good, rt.text("Die Höhenlinie berührt die Strecke in einem einzigen Punkt: 16 Stunden Mathe, 4 Stunden Physik. Mehr als 60 geht nicht.", "The level curve touches the segment in a single point: 16 hours of maths, 4 hours of physics. More than 60 is impossible."));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, rt.v.either(0, $__builder4));
} else if ((self.wish > 60)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + rt.seqNumber(self.wish, 1) + (" Punkte sind mit 20 Stunden nicht zu schaffen. Die gelbe Kurve trifft die Strecke nirgends.")), ("" + rt.seqNumber(self.wish, 1) + (" points cannot be reached in 20 hours. The yellow curve never meets the segment."))));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(0, rt.v.either(1, $__builder6));
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Die Höhenlinie schneidet die Strecke. Auf dem grünen Stück gibt es mehr als ") + rt.seqNumber(self.wish, 1) + (" Punkte, du kannst dir also mehr wünschen.")), ("" + ("The level curve crosses the segment. On the green part you get more than ") + rt.seqNumber(self.wish, 1) + (" points, so you can wish for more."))));
let $__builder8 = $__builder7;
$__builder2 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "success", touches, ((_u, now) => now));
return $__builder0$2;
}
export const LagWalkVisual = rt.struct("LagWalkVisual", 'view', [{ n: "angle", w: 'State', d: () => 100.0 }], { body: (self) => LagWalkVisual_body(self) });
export function LagWalkVisual_body(self) {
let t = ((self.angle * Math.PI) / 180);
let x = Math.cos(t); let y = Math.sin(t);
let along = ((y === x) ? 0 : ((-y) + x));
let parallel = (Math.abs(along) < 1e-9);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(290, rt.text(("" + ("Kreis mit den Gradienten von f und g am Punkt bei ") + rt.int(Math.trunc(self.angle)) + (" Grad")), ("" + ("Circle with the gradients of f and g at the point at ") + rt.int(Math.trunc(self.angle)) + (" degrees"))), ((context, size) => {
let plane = LagPlane(rt.point((size.width / 2), (size.height / 2)), 67);
LagPlane_axes(plane, context, size);
$L1: for (const c of rt.iter([(-2.0), (-1), 0, 1, 2])) {

Ctx_seqLine(context, LagPlane_point(plane, ((c / 2) - 3), ((c / 2) + 3)), LagPlane_point(plane, ((c / 2) + 3), ((c / 2) - 3)), rt.alpha(rt.color.tertiary, 0.35), 1.5);
}
let c$2 = (x + y);
Ctx_seqLine(context, LagPlane_point(plane, ((c$2 / 2) - 3), ((c$2 / 2) + 3)), LagPlane_point(plane, ((c$2 / 2) + 3), ((c$2 / 2) - 3)), SeqColor_marker(), 3);
rt.ctx.stroke(context, LagPlane_circle(plane, 0, 0, 1), rt.alpha(SeqColor_point(), 0.55), 3);
let p = LagPlane_point(plane, x, y);
let gTip = LagPlane_point(plane, (x + (0.8 * x)), (y + (0.8 * y)));
let fTip = LagPlane_point(plane, (x + 0.4), (y + 0.4));
Ctx_lagArrow(context, p, gTip, SeqColor_point(), 3);
Ctx_lagArrow(context, p, fTip, SeqColor_good(), (parallel ? 6 : 4));
if ((!parallel)) {
let oTip = LagPlane_point(plane, (x - ((0.4 * along) * y)), (y + ((0.4 * along) * x)));
Ctx_seqLine(context, fTip, oTip, rt.color.tertiary, 1.5, true);
Ctx_lagArrow(context, p, oTip, SeqColor_bad(), 4);
}
Ctx_seqDot(context, p, rt.color.ink, 5);
let gLabel = rt.point((gTip.x + (15 * x)), (gTip.y - (13 * y)));
Ctx_seqLabel(context, "∇g", gLabel, undefined, SeqColor_point(), 14, true);
let shift = (parallel ? 17 : 0);
Ctx_seqLabel(context, "∇f", rt.point(((fTip.x + 12) + (shift * 0.2)), ((fTip.y - 6) + shift)), undefined, SeqColor_good(), 14, true);
}));
let $__builder1 = SeqSlider(rt.text("Dein Ort auf dem Kreis", "Your place on the circle"), (("" + rt.int(Math.trunc(self.angle)) + ("°,  f = ")) + rt.seqNumber((x + y), 2)), rt.binding(self, "angle"), new rt.Range(0, 360, true), 5);
let $__builder2;
if (parallel) {
let $__builder3 = SeqStatus(SeqStatus_Mood.good, ((x > 0) ? rt.text("Kein oranger Teil mehr: Beide Pfeile liegen auf einer Geraden, die Höhenlinie berührt den Kreis. Hier ist f am größten.", "No orange part left: both arrows lie on one line and the level curve touches the circle. Here f is largest.") : rt.text("Auch hier berührt die Höhenlinie den Kreis. Die Pfeile zeigen in entgegengesetzte Richtungen, und f ist am kleinsten.", "Here too the level curve touches the circle. The arrows point in opposite directions, and f is smallest.")));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, ((along > 0) ? rt.text("Die gelbe Höhenlinie schneidet den Kreis. Folge dem orangen Pfeil: f steigt, wenn du den Winkel größer machst.", "The yellow level curve crosses the circle. Follow the orange arrow: f grows if you increase the angle.") : rt.text("Die gelbe Höhenlinie schneidet den Kreis. Folge dem orangen Pfeil: f steigt, wenn du den Winkel kleiner machst.", "The yellow level curve crosses the circle. Follow the orange arrow: f grows if you decrease the angle.")));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(1, $__builder6);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "success", parallel, ((_u, now) => now)), "selection", self.angle);
return $__builder0$2;
}
export const LagProfileVisual = rt.struct("LagProfileVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "seen", w: 'State', d: () => rt.set([0]) }], { body: (self) => LagProfileVisual_body(self) });
export const LagProfileVisual_base = rt.lazy(() => ((Math.asin((1 / Math.sqrt(3.0))) * 180) / Math.PI));
export const LagProfileVisual_angles = rt.lazy(() => [LagProfileVisual_base(), 90, (180 - LagProfileVisual_base()), (180 + LagProfileVisual_base()), 270, (360 - LagProfileVisual_base())]);
export const LagProfileVisual_values = rt.lazy(() => [2, 0, 2, (-2), 0, (-2)]);
export const LagProfileVisual_titles = rt.lazy(() => ["\\((\\sqrt{2},\\,1)\\)", "\\((0,\\,\\sqrt{3})\\)", "\\((-\\sqrt{2},\\,1)\\)", "\\((-\\sqrt{2},\\,-1)\\)", "\\((0,\\,-\\sqrt{3})\\)", "\\((\\sqrt{2},\\,-1)\\)"]);
export function LagProfileVisual_height(self, degrees) {
let t = ((degrees * Math.PI) / 180);
let c = Math.cos(t);
return ((((3 * Math.sqrt(3.0)) * c) * c) * Math.sin(t));
}
export function LagProfileVisual_color(self, index) {
return ((rt.seq.at(LagProfileVisual_values(), index) === 0) ? SeqColor_bad() : SeqColor_good());
}
export function LagProfileVisual_body(self) {
let $__builder0$4 = rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(LagProfileVisual_titles(), rt.binding(self, "choice"));
let $__builder1$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = rt.v.frame(SeqPlot(190, rt.text("Ort des Kandidaten auf dem Kreis", "Position of the candidate on the circle"), ((context, size) => {
let radius = Math.sqrt(3);
let half = ((size.width / 2) - 12);
let plane = LagPlane(rt.point((size.width / 2), (size.height / 2)), (half / radius));
LagPlane_axes(plane, context, size);
rt.ctx.stroke(context, LagPlane_circle(plane, 0, 0, radius), rt.alpha(SeqColor_point(), 0.6), 2.5);
$L1: for (const index of rt.iter(rt.seq.indices(LagProfileVisual_angles()))) {
 if (!(rt.seq.contains(self.seen, index))) continue;
let t = ((rt.seq.at(LagProfileVisual_angles(), index) * Math.PI) / 180);
let p = LagPlane_point(plane, (radius * Math.cos(t)), (radius * Math.sin(t)));
Ctx_seqDot(context, p, LagProfileVisual_color(self, index), 4, (index === self.choice));
}
})), 104);
let $__builder1 = SeqPlot(190, rt.text("Höhenprofil beim Umlauf", "Height profile along the loop"), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range(0, 360, true), new rt.Range((-2.6), 2.6, true), size$2, 26);
Ctx_seqAxes(context$2, scale, [0, 90, 180, 270], [(-2), (-1), 0, 1, 2], 0);
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(rt.seq.stride(0.0, 360, 4, true), (($0) => SeqScale_point(scale, $0, LagProfileVisual_height(self, $0))))));
rt.ctx.stroke(context$2, path, SeqColor_point(), rt.strokeStyle(2.5, undefined, "round"));
$L2: for (const index$2 of rt.iter(rt.seq.indices(LagProfileVisual_angles()))) {
 if (!(rt.seq.contains(self.seen, index$2))) continue;
let p$2 = SeqScale_point(scale, rt.seq.at(LagProfileVisual_angles(), index$2), rt.seq.at(LagProfileVisual_values(), index$2));
if ((index$2 === self.choice)) {
Ctx_seqLine(context$2, rt.point((p$2.x - 20), p$2.y), rt.point((p$2.x + 20), p$2.y), SeqColor_marker(), 4);
}
Ctx_seqDot(context$2, p$2, LagProfileVisual_color(self, index$2), 4.5, (index$2 === self.choice));
}
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$3 = LagValue(rt.text("Winkel", "Angle"), ("" + rt.int(Math.trunc(rt.round(rt.seq.at(LagProfileVisual_angles(), self.choice)))) + ("°")));
let $__builder1$3 = LagValue(rt.text("Wert von f", "Value of f"), rt.seqNumber(rt.seq.at(LagProfileVisual_values(), self.choice), 0), LagProfileVisual_color(self, self.choice));
let $__builder2 = LagValue(rt.text("angesehen", "visited"), rt.text(("" + rt.int(rt.seq.count(self.seen)) + (" von 6")), ("" + rt.int(rt.seq.count(self.seen)) + (" of 6"))));
return rt.v.block($__builder0$3, $__builder1$3, $__builder2);
}));
let $__builder3 = SeqStatus(((rt.seq.at(LagProfileVisual_values(), self.choice) === 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.good), LagProfileVisual_verdict(self));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), self.choice, undefined, ((_u, now) => {
(($t3) => (self.seen = $t3[0], $t3[1]))(rt.sets.insert(self.seen, now));
}));
return $__builder0$4;
}
export function LagProfileVisual_verdict(self) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1) || rt.eq(2, $s1)) {
return rt.text("Ein Gipfel mit dem Wert 2. Höher kommt das Profil nirgends.", "A peak with value 2. The profile gets no higher anywhere.");
break $W2; }
if (rt.eq(3, $s1) || rt.eq(5, $s1)) {
return rt.text("Ein Tal mit dem Wert −2. Tiefer kommt das Profil nirgends.", "A valley with value −2. The profile gets no lower anywhere.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Ein Täuscher: Das Tal hat den Wert 0. Links und rechts geht es hinauf, aber anderswo liegt das Profil viel tiefer.", "A decoy: this valley has value 0. It rises on both sides, but elsewhere the profile is much lower.");
break $W2; }
{
return rt.text("Ein Täuscher: Der Hügel hat den Wert 0. Links und rechts geht es hinunter, aber anderswo liegt das Profil viel höher.", "A decoy: this bump has value 0. It falls on both sides, but elsewhere the profile is much higher.");
break $W2; }
}
}
export const LagCuspVisual = rt.struct("LagCuspVisual", 'view', [{ n: "t", w: 'State', d: () => 1.1 }], { body: (self) => LagCuspVisual_body(self) });
export function LagCuspVisual_body(self) {
let x = (self.t * self.t); let y = ((self.t * self.t) * self.t);
let gx = (((-3) * x) * x); let gy = (2 * y);
let tip = (Math.abs(self.t) < 0.05);
let digits = (((!tip) && (Math.abs(self.t) < 0.25)) ? 4 : 2);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(260, rt.text("Kurve y Quadrat gleich x hoch 3 mit den Gradienten von f und g", "Curve y squared equals x cubed with the gradients of f and g"), ((context, size) => {
let plane = LagPlane(rt.point((size.width * 0.36), (size.height / 2)), 66);
LagPlane_axes(plane, context, size);
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.stride((-1.16), 1.161, 0.04, true), (($0) => LagPlane_point(plane, ($0 * $0), (($0 * $0) * $0))))));
rt.ctx.stroke(context, curve, rt.alpha(SeqColor_point(), 0.55), rt.strokeStyle(3, undefined, "round"));
let p = LagPlane_point(plane, x, y);
Ctx_seqLine(context, rt.point(p.x, 8), rt.point(p.x, (size.height - 8)), SeqColor_marker(), 2.5);
Ctx_lagArrow(context, p, LagPlane_point(plane, (x + (0.15 * gx)), (y + (0.15 * gy))), SeqColor_point(), 3);
Ctx_lagArrow(context, p, LagPlane_point(plane, (x + 0.55), y), SeqColor_good(), 4);
Ctx_seqDot(context, p, (tip ? SeqColor_bad() : rt.color.ink), 5, tip);
Ctx_seqLabel(context, "∇f", rt.point(((p.x + (66 * 0.55)) + 4), (p.y + ((y > 0) ? 15 : (-15)))), undefined, SeqColor_good(), 14, true);
if ((Math.abs(self.t) > 0.75)) {
let end = LagPlane_point(plane, (x + (0.15 * gx)), (y + (0.15 * gy)));
Ctx_seqLabel(context, "∇g", rt.point((end.x - 15), end.y), undefined, SeqColor_point(), 14, true);
}
Ctx_seqLabel(context, "y² = x³", rt.point((size.width - 14), (size.height - 16)), rt.unit.trailing, SeqColor_point(), 13, true);
}));
let $__builder1$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = LagValue("f = x", rt.seqNumber(x, 2));
let $__builder1 = LagValue("∇f", "(1; 0)", SeqColor_good());
let $__builder2 = LagValue("∇g", ("" + "(" + rt.seqNumber(gx, digits) + ("; ") + rt.seqNumber(gy, digits) + (")")), (tip ? SeqColor_bad() : SeqColor_point()));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Dein Ort auf der Kurve", "Your place on the curve"), ("" + "(" + rt.seqNumber(x, 2) + ("; ") + rt.seqNumber(y, Math.max(2, (digits - 1))) + (")")), rt.binding(self, "t"), new rt.Range((-1.1), 1.1, true), 0.1);
let $__builder3;
if (tip) {
let $__builder4 = SeqStatus(SeqStatus_Mood.bad, rt.text("Weiter links geht es nicht, hier ist f am kleinsten. Aber ∇g ist der Nullvektor. Kein λ macht daraus (1; 0).", "You cannot get further left, here f is smallest. But ∇g is the zero vector. No λ turns it into (1; 0)."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Der kleinste Wert von f liegt ganz links. Geh in die Spitze und sieh zu, was mit dem blauen Pfeil passiert.", "The smallest value of f is at the far left. Walk into the tip and watch what happens to the blue arrow."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "selection", self.t);
return $__builder0$3;
}
export const LagShadowVisual = rt.struct("LagShadowVisual", 'view', [{ n: "hours", w: 'State', d: () => 20.0 }], { body: (self) => LagShadowVisual_body(self) });
export function LagShadowVisual_best(self, b) {
return Math.sqrt((180 * b));
}
export function LagShadowVisual_body(self) {
let slope = Math.sqrt((45 / self.hours));
let gain = (LagShadowVisual_best(self, (self.hours + 1)) - LagShadowVisual_best(self, self.hours));
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text("Bestmögliche Punktzahl in Abhängigkeit von der Stundenzahl", "Best possible points depending on the number of hours"), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 62, true), new rt.Range(0, 112, true), size, undefined, 36);
Ctx_seqAxes(context, scale, [], [0, 30, 60, 90], 0);
$L1: for (const tick of rt.iter([0, 10, 20, 30, 40, 50, 60])) {

Ctx_seqLabel(context, ("" + rt.int(tick)), rt.point(SeqScale_x_2(scale, tick), (size.height - 25)));
}
Ctx_seqLabel(context, rt.text("Stunden B", "Hours B"), rt.point((size.width - 12), (size.height - 9)), rt.unit.trailing);
Ctx_seqLabel(context, rt.text("beste Punktzahl", "best total"), rt.point((scale.left + 6), 14), rt.unit.leading);
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.stride(0.0, 62, 0.5, true), (($0) => SeqScale_point(scale, $0, LagShadowVisual_best(self, $0))))));
rt.ctx.stroke(context, curve, SeqColor_point(), 3);
let reach = 11.0;
let left = Math.max(0, (self.hours - reach)); let right = Math.min(62, (self.hours + reach));
Ctx_seqLine(context, SeqScale_point(scale, left, (LagShadowVisual_best(self, self.hours) + (slope * (left - self.hours)))), SeqScale_point(scale, right, (LagShadowVisual_best(self, self.hours) + (slope * (right - self.hours)))), SeqColor_marker(), 4);
Ctx_seqDot(context, SeqScale_point(scale, self.hours, LagShadowVisual_best(self, self.hours)), ((self.hours === 45) ? SeqColor_good() : SeqColor_point()), 6, true);
}));
let $__builder1$2 = rt.v.hstack(0, 8, (() => {
let $__builder0$2 = LagValue(rt.text("beste Punktzahl", "best total"), rt.seqNumber(LagShadowVisual_best(self, self.hours), 1));
let $__builder1 = LagValue(rt.text("λ, die Steigung", "λ, the slope"), rt.seqNumber(slope, 2, true), ((slope >= 1) ? SeqColor_good() : SeqColor_bad()));
let $__builder2 = LagValue(rt.text("mit 1 h mehr", "with 1 h more"), ("+" + rt.seqNumber(gain, 2, true)));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Zeitvorrat B", "Hours available, B"), ("" + rt.int(Math.trunc(self.hours)) + (" h")), rt.binding(self, "hours"), new rt.Range(5, 60, true));
let $__builder3;
if ((self.hours === 45)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("Hier ist λ = 1: Die nächste Stunde bringt etwa einen Punkt, genau so viel wie der Schlaf. Hier hörst du auf.", "Here λ = 1: the next hour adds about one point, exactly what sleep is worth. This is where you stop."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((self.hours < 45)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Die nächste Stunde bringt etwa ") + rt.seqNumber(slope, 2) + (" Punkte. Das ist mehr als ein Punkt, Lernen lohnt sich noch.")), ("" + ("The next hour adds about ") + rt.seqNumber(slope, 2) + (" points. That is more than one point, so studying still pays off."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Die nächste Stunde bringt nur noch etwa ") + rt.seqNumber(slope, 2) + (" Punkte. Geh lieber schlafen.")), ("" + ("The next hour adds only about ") + rt.seqNumber(slope, 2) + (" points. Better go to sleep."))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "success", (self.hours === 45), ((_u, now) => now)), "selection", self.hours);
return $__builder0$3;
}
export const LagDiscVisual = rt.struct("LagDiscVisual", 'view', [{ n: "peak", w: 'State', d: () => 0.4 }], { body: (self) => LagDiscVisual_body(self) });
export function LagDiscVisual_body(self) {
let taut = (self.peak > 1.001);
let edge = (Math.abs((self.peak - 1)) < 0.001);
let dog = Math.min(self.peak, 1);
let lambda = Math.max(0, (self.peak - 1));
let $__builder0$3 = rt.v.haptic(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Scheibe mit Radius 1 und Hügel mit Gipfel bei ") + rt.seqNumber(self.peak, 1)), ("" + ("Disc of radius 1 and hill with its top at ") + rt.seqNumber(self.peak, 1))), ((context, size) => {
let plane = LagPlane(rt.point((size.width * 0.36), (size.height / 2)), 86);
rt.ctx.fill(context, LagPlane_circle(plane, 0, 0, 1), rt.alpha(SeqColor_point(), 0.13));
LagPlane_axes(plane, context, size);
$L1: for (const ring of rt.iter(new rt.Range(1, 8, true))) {

rt.ctx.stroke(context, LagPlane_circle(plane, self.peak, 0, (0.35 * ring)), rt.alpha(rt.color.tertiary, 0.4), 1.5);
}
if (taut) {
rt.ctx.stroke(context, LagPlane_circle(plane, self.peak, 0, (self.peak - 1)), SeqColor_marker(), 3.5);
}
rt.ctx.stroke(context, LagPlane_circle(plane, 0, 0, 1), SeqColor_point(), 3);
let post = LagPlane_point(plane, 0, 0); let d = LagPlane_point(plane, dog, 0);
let leash = rt.paths.empty();
(leash = rt.paths.move(leash, post));
let slack = (Math.sqrt(Math.max(0, (1 - (dog * dog)))) * 0.62);
(leash = rt.paths.quad(leash, d, LagPlane_point(plane, (dog / 2), ((-1.25) * slack))));
rt.ctx.stroke(context, leash, (taut ? SeqColor_bad() : rt.color.secondary), rt.strokeStyle((taut ? 4 : 2.5), "round"));
Ctx_seqDot(context, post, rt.color.ink, 4);
let top = LagPlane_point(plane, self.peak, 0);
let lift = ((taut && (self.peak < 1.35)) ? ((86 * (self.peak - 1)) + 12) : 18);
Ctx_seqLabel(context, rt.text("Gipfel", "Top"), rt.point(top.x, (top.y - lift)), undefined, rt.color.ink, 12, true);
if (taut) {
Ctx_lagArrow(context, d, LagPlane_point(plane, (1 + (0.8 * lambda)), 0), SeqColor_good(), 4);
}
Ctx_seqDot(context, top, rt.color.ink, 3.5);
Ctx_seqDot(context, d, SeqColor_good(), 6, true);
}));
let $__builder1$2 = rt.v.hstack(0, 8, (() => {
let $__builder0$2 = LagValue(rt.text("Hund steht bei", "Dog stands at"), ("" + "(" + rt.seqNumber(dog, 1) + ("; 0)")), SeqColor_good());
let $__builder1 = LagValue(rt.text("Zug der Leine λ", "Pull of the leash λ"), rt.seqNumber(lambda, 1), (taut ? SeqColor_bad() : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Lage des Gipfels a", "Position of the top a"), ("a = " + rt.seqNumber(self.peak, 1)), rt.binding(self, "peak"), new rt.Range(0, 2, true), 0.1);
let $__builder3;
if (edge) {
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Genau auf der Grenze: Der Hund steht am Rand und am Gipfel. Die Leine ist gestreckt, zieht aber noch nicht.", "Right on the border: the dog is at the edge and at the top. The leash is stretched but does not pull yet."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if (taut) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text("Die Leine ist straff. Der Hund steht am Rand, wo die gelbe Höhenlinie den Kreis berührt. Er will weiter und darf nicht.", "The leash is taut. The dog stands at the edge, where the yellow level curve touches the circle. It wants to go on but cannot."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text("Die Leine hängt durch. Der Hund steht am Gipfel im Inneren, die Grenze spielt keine Rolle.", "The leash is slack. The dog stands on the top inside the disc, and the border does not matter."));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "light", taut), "selection", self.peak);
return $__builder0$3;
}
