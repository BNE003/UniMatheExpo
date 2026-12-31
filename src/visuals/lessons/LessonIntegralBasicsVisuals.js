// Erzeugt mit `npm run port-visuals` aus LessonIntegralBasicsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const InteRide_edge = rt.lazy(() => 110.0);
export function InteRide_speed(t) {
return ((18 * t) - ((3 * t) * t));
}
export function InteRide_place(t) {
return (((9 * t) * t) - ((t * t) * t));
}
export function intePath(scale, a, b, f) {
let path = rt.paths.empty();
if (!((b > a))) {
return path;
}
let steps = 72;
$L1: for (const k of rt.iter(new rt.Range(0, steps, true))) {

let x = (a + (((b - a) * k) / steps));
let p = SeqScale_point(scale, x, f(x));
if ((k === 0)) {
(path = rt.paths.move(path, p));
} else {
(path = rt.paths.line(path, p));
}
}
return path;
}
export function inteRegion(scale, a, b, f, g = (() => 0)) {
let path = rt.paths.empty();
if (!((b > a))) {
return path;
}
let steps = 72;
$L1: for (const k of rt.iter(new rt.Range(0, steps, true))) {

let x = (a + (((b - a) * k) / steps));
let p = SeqScale_point(scale, x, f(x));
if ((k === 0)) {
(path = rt.paths.move(path, p));
} else {
(path = rt.paths.line(path, p));
}
}
$L2: for (const k$2 of rt.iter(rt.seq.stride(steps, 0, (-1), true))) {

let x$2 = (a + (((b - a) * k$2) / steps));
(path = rt.paths.line(path, SeqScale_point(scale, x$2, g(x$2))));
}
(path = rt.paths.close(path));
return path;
}
export const InteFloor = rt.struct("InteFloor", 'plain', [{ n: "width" }, { n: "y" }, { n: "last", fixed: true, d: () => 140.0 }]);
export function InteFloor_x(self, cm) {
return (38 + ((self.width - 54) * (cm / self.last)));
}
export function InteFloor_draw(self, context) {
let edge = InteFloor_x(self, InteRide_edge());
Ctx_seqLine(context, rt.point(10, self.y), rt.point(edge, self.y), rt.color.tertiary, 3);
let stairs = rt.paths.empty();
(stairs = rt.paths.move(stairs, rt.point(edge, self.y)));
let step = (((self.width - 10) - edge) / 3);
$L1: for (const k of rt.iter(new rt.Range(0, 3, false))) {

let left = (edge + (k * step));
(stairs = rt.paths.line(stairs, rt.point(left, (self.y + ((k + 1) * 7)))));
(stairs = rt.paths.line(stairs, rt.point((left + step), (self.y + ((k + 1) * 7)))));
}
rt.ctx.stroke(context, stairs, SeqColor_bad(), rt.strokeStyle(3, "round", "round"));
$L2: for (const mark of rt.iter([0.0, 50, 110])) {

Ctx_seqLine(context, rt.point(InteFloor_x(self, mark), self.y), rt.point(InteFloor_x(self, mark), (self.y + 5)), rt.color.tertiary, 1.5);
Ctx_seqLabel(context, rt.seqNumber(mark, 0), rt.point((InteFloor_x(self, mark) - ((mark === 110) ? 14 : 0)), (self.y + 15)), undefined, ((mark === 110) ? SeqColor_bad() : rt.color.secondary), undefined, (mark === 110));
}
}
export function InteFloor_robot(self, context, cm, color, label = null) {
let front = InteFloor_x(self, cm);
let base = ((cm > InteRide_edge()) ? (self.y + 7) : self.y);
let body = rt.rect((front - 26), (base - 13), 26, 10);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), body, 5), color);
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((front - 16), (base - 17), 6, 5)), color);
{ let $c1, label$2; if (($c1 = label, true) && $c1 != null && (label$2 = $c1, true)) {
Ctx_seqLabel(context, label$2, rt.point((front - 13), (base - 27)), undefined, rt.color.ink, 13, true);
} }
}
export const InteRow = rt.struct("InteRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => InteRow_body(self) });
export function InteRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(15, "semibold")), rt.color.secondary), false, true);
let $__builder1 = rt.v.spacer(6);
let $__builder2 = rt.v.fixed(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const InteRobotVisual = rt.struct("InteRobotVisual", 'view', [{ n: "time", w: 'State', d: () => 0.0 }, { n: "guess", w: 'State', d: () => 50.0 }], { body: (self) => InteRobotVisual_body(self) });
export function InteRobotVisual_body(self) {
let t = self.time; let tip = self.guess;
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(262, rt.text(("" + ("Nach ") + rt.seqNumber(t, 1) + (" Sekunden zeigt der Roboter ") + rt.seqNumber(InteRide_speed(t), 1) + (" Zentimeter pro Sekunde. Dein Tipp: ") + rt.seqNumber(tip, 0) + (" Zentimeter, die Treppe beginnt bei 110.")), ("" + ("After ") + rt.seqNumber(t, 1) + (" seconds the robot reads ") + rt.seqNumber(InteRide_speed(t), 1) + (" centimetres per second. Your guess: ") + rt.seqNumber(tip, 0) + (" centimetres, the stairs start at 110."))), ((context, size) => {
Ctx_seqLabel(context, rt.text("Tempo in cm pro Sekunde", "Speed in cm per second"), rt.point(12, 12), rt.unit.leading);
let top = context;
(top = rt.ctx.translate(top, 0, 18));
let scale = SeqScale(new rt.Range(0, 6.3, true), new rt.Range(0, 30, true), rt.size(size.width, 150));
Ctx_seqAxes(top, scale, [...rt.iter(new rt.Range(0, 6, true))], [0, 10, 20, 30], 0);
rt.ctx.stroke(top, intePath(scale, 0, 6, ((t$2) => InteRide_speed(t$2))), rt.alpha(rt.color.tertiary, 0.6), 2);
rt.ctx.stroke(top, intePath(scale, 0, t, ((t$3) => InteRide_speed(t$3))), SeqColor_point(), 3.5);
Ctx_seqDot(top, SeqScale_point(scale, t, InteRide_speed(t)), SeqColor_point(), 5, true);
let floor = InteFloor(size.width, 224);
InteFloor_draw(floor, context);
Ctx_seqLabel(context, rt.text("Flur in cm", "Hallway in cm"), rt.point(12, 182), rt.unit.leading);
InteFloor_robot(floor, context, tip, SeqColor_marker(), rt.text("Tipp", "Guess"));
}));
let $__builder1 = SeqSlider(rt.text("Zeit t in Sekunden", "Time t in seconds"), ("t = " + rt.seqNumber(t, 1)), rt.binding(self, "time"), new rt.Range(0, 6, true), 0.5);
let $__builder2 = SeqSlider(rt.text("Dein Tipp: Er hält bei", "Your guess: he stops at"), (rt.seqNumber(tip, 0) + " cm"), rt.binding(self, "guess"), new rt.Range(0, 136, true), 2);
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, InteRobotVisual_status(self, t, tip));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.time);
return $__builder0$2;
}
export function InteRobotVisual_status(self, t, tip) {
if ((t === 0)) {
return rt.text("Der Roboter steht noch. Schiebe die Zeit und beobachte sein Tempo.", "The robot is not moving yet. Move the time and watch its speed.");
}
if ((t < 6)) {
let speed = rt.seqNumber(InteRide_speed(t), 1);
return ((t < 3) ? rt.text(("" + speed + (" cm pro Sekunde, und er wird schneller.")), ("" + speed + (" cm per second, and speeding up."))) : ((t === 3) ? rt.text("27 cm pro Sekunde. Schneller wird er nicht.", "27 cm per second. That is his top speed.") : rt.text(("" + speed + (" cm pro Sekunde, und er wird langsamer.")), ("" + speed + (" cm per second, and slowing down.")))));
}
if ((tip === InteRide_edge())) {
return rt.text("Er hält. Du tippst: genau an der Kante. Die Antwort findest du in Kapitel 3.", "He stops. Your guess: right at the edge. You will find the answer in chapter 3.");
}
return ((tip < InteRide_edge()) ? rt.text(("" + ("Er hält. Du tippst: noch ") + rt.seqNumber((InteRide_edge() - tip), 0) + (" cm bis zur Kante. Die Antwort findest du in Kapitel 3.")), ("" + ("He stops. Your guess: ") + rt.seqNumber((InteRide_edge() - tip), 0) + (" cm before the edge. You will find the answer in chapter 3."))) : rt.text("Er hält. Du tippst: Er liegt schon auf der Treppe. Die Antwort findest du in Kapitel 3.", "He stops. Your guess: he is already down the stairs. You will find the answer in chapter 3."));
}
export const InteShiftVisual = rt.struct("InteShiftVisual", 'view', [{ n: "shift", w: 'State', d: () => 0.0 }, { n: "time", w: 'State', d: () => 2.0 }], { body: (self) => InteShiftVisual_body(self) });
export function InteShiftVisual_body(self) {
let c = self.shift; let t = self.time;
let slope = InteRide_speed(t);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text(("" + ("Ort des Roboters, Kurve um ") + rt.seqNumber(c, 0) + (" nach oben verschoben. Steigung bei ") + rt.seqNumber(t, 1) + (" Sekunden: ") + rt.seqNumber(slope, 1) + "."), ("" + ("Place of the robot, curve shifted up by ") + rt.seqNumber(c, 0) + (". Slope at ") + rt.seqNumber(t, 1) + (" seconds: ") + rt.seqNumber(slope, 1) + ".")), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 6.3, true), new rt.Range(0, 185, true), size, 46);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(0, 6, true))], [0, 40, 80, 120, 160], 0);
rt.ctx.stroke(context, intePath(scale, 0, 6, ((t$2) => InteRide_place(t$2))), rt.color.tertiary, 2.5);
if ((c > 0)) {
rt.ctx.stroke(context, intePath(scale, 0, 6, (($0) => (InteRide_place($0) + c))), SeqColor_point(), 3.5);
} else {
rt.ctx.stroke(context, intePath(scale, 0, 6, ((t$3) => InteRide_place(t$3))), SeqColor_point(), 3.5);
}
$L2: for (const $i1 of rt.iter([[0.0, rt.color.tertiary], [c, SeqColor_marker()]])) {
if (!(true)) continue; let offset = $i1[0]; let color = $i1[1]; if (!((((offset > 0) || rt.eq(color, SeqColor_marker())) || (c > 0)))) continue;
let y = (InteRide_place(t) + offset);
let p = SeqScale_point(scale, t, y); let q = SeqScale_point(scale, (t + 1), (y + slope));
let dx = (q.x - p.x); let dy = (q.y - p.y);
let length = Math.max(1, Math.sqrt(((dx * dx) + (dy * dy))));
let ux = ((dx / length) * 44); let uy = ((dy / length) * 44);
let back = ((t <= 0) ? 0 : 1); let ahead = ((t >= 6) ? 0 : 1);
Ctx_seqLine(context, rt.point((p.x - (ux * back)), (p.y - (uy * back))), rt.point((p.x + (ux * ahead)), (p.y + (uy * ahead))), color, 4);
Ctx_seqDot(context, p, ((offset === c) ? SeqColor_point() : rt.color.tertiary), 5);
}
Ctx_seqDot(context, SeqScale_point(scale, 0, c), ((c === 40) ? SeqColor_good() : SeqColor_point()), 5, (c === 40));
Ctx_seqLabel(context, rt.text("Ort in cm", "Place in cm"), rt.point((size.width - 12), (size.height - 32)), rt.unit.trailing);
}));
let $__builder1 = SeqSlider(rt.text("Startplatz C", "Starting place C"), ("C = " + rt.seqNumber(c, 0)), rt.binding(self, "shift"), new rt.Range(0, 70, true), 10);
let $__builder2 = SeqSlider(rt.text("Zeit t", "Time t"), ("t = " + rt.seqNumber(t, 1)), rt.binding(self, "time"), new rt.Range(0, 6, true), 0.5);
let $__builder3 = InteRow(rt.text("Steigung beider Kurven", "Slope of both curves"), rt.seqNumber(slope, 1));
let $__builder4 = SeqStatus(((c === 40) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((c === 40) ? rt.text("Passt: Diese Kurve beginnt bei 40 cm. Die Steigung ist trotzdem überall dieselbe wie bei der grauen.", "That fits: this curve starts at 40 cm. Its slope is still the same as the grey one everywhere.") : ((c === 0) ? rt.text("Diese Kurve beginnt bei 0. Der Roboter startet aber 40 cm neben der Ladestation.", "This curve starts at 0. But the robot starts 40 cm away from the charging station.") : rt.text(("" + ("Diese Kurve beginnt bei ") + rt.seqNumber(c, 0) + (" cm. Die beiden kurzen Linien bleiben parallel.")), ("" + ("This curve starts at ") + rt.seqNumber(c, 0) + (" cm. The two short lines stay parallel."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (c === 40), ((_u, now) => now));
return $__builder0$2;
}
export const InteStripsVisual = rt.struct("InteStripsVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }], { body: (self) => InteStripsVisual_body(self) });
export const InteStripsVisual_counts = rt.lazy(() => [2, 3, 6, 12, 24, 60]);
export function InteStripsVisual_body(self) {
let index = Math.min((rt.seq.count(InteStripsVisual_counts()) - 1), Math.max(0, Math.trunc(rt.round(self.position))));
let n = rt.seq.at(InteStripsVisual_counts(), index);
let width = (6 / n);
let sum = rt.seq.reduce(new rt.Range(0, n, false), 0.0, (($0, $1) => ($0 + (InteRide_speed(($1 * width)) * width))));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + rt.int(n) + (" Rechtecke unter der Tempokurve, zusammen ") + rt.seqNumber(sum, 2)), ("" + rt.int(n) + (" rectangles under the speed curve, ") + rt.seqNumber(sum, 2) + (" in total"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 6.3, true), new rt.Range(0, 30, true), size);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(0, 6, true))], [0, 10, 20, 30], 0);
$L1: for (const k of rt.iter(new rt.Range(0, n, false))) {

let left = (k * width);
let height = InteRide_speed(left);
if (!((height > 0))) {
continue $L1;
}
let a = SeqScale_point(scale, left, height); let b = SeqScale_point(scale, (left + width), 0);
let bar = rt.paths.rect(rt.paths.empty(), rt.rect(a.x, a.y, (b.x - a.x), (b.y - a.y)));
rt.ctx.fill(context, bar, rt.alpha(SeqColor_point(), 0.28));
rt.ctx.stroke(context, bar, rt.alpha(SeqColor_point(), ((n > 24) ? 0.25 : 0.7)), 1);
}
rt.ctx.stroke(context, intePath(scale, 0, 6, ((t) => InteRide_speed(t))), SeqColor_point(), 3.5);
}));
let $__builder1 = SeqSlider(rt.text("Anzahl der Stücke", "Number of pieces"), ("" + rt.int(n)), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(InteStripsVisual_counts()) - 1), true));
let $__builder2 = InteRow(rt.text("Alle Rechtecke zusammen", "All rectangles together"), (rt.seqNumber(sum, 2) + " cm"), SeqColor_point());
let $__builder3 = SeqStatus(((n === 60) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), InteStripsVisual_status(self, n));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", index);
return $__builder0$2;
}
export function InteStripsVisual_status(self, n) {
$W2: { const $s1 = n;
if (rt.eq(2, $s1)) {
return rt.text("Das erste Rechteck hat die Höhe 0, weil der Roboter am Anfang steht. Das ist noch sehr grob.", "The first rectangle has height 0, because the robot stands still at the start. That is still very rough.");
break $W2; }
if (rt.eq(3, $s1) || rt.eq(6, $s1)) {
return rt.text("Vorn bleibt Platz unter der Kurve, hinten ragen die Rechtecke darüber.", "At the front there is room below the curve, at the back the rectangles stick out.");
break $W2; }
if (rt.eq(12, $s1) || rt.eq(24, $s1)) {
return rt.text("Lücken und Überstände werden immer kleiner. Die Summe ändert sich kaum noch.", "Gaps and overhangs keep shrinking. The sum hardly changes any more.");
break $W2; }
{
return rt.text("Die Rechtecke füllen die Fläche fast genau. Welcher Zahl kommt die Summe immer näher?", "The rectangles fill the area almost exactly. Which number does the sum get closer and closer to?");
break $W2; }
}
}
export const InteClimbVisual = rt.struct("InteClimbVisual", 'view', [{ n: "time", w: 'State', d: () => 1.0 }], { body: (self) => InteClimbVisual_body(self) });
export function InteClimbVisual_body(self) {
let t = self.time;
let before = Math.max(0, (t - 0.5));
let gain = (InteRide_place(t) - InteRide_place(before));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(300, rt.text(("" + ("Fläche unter dem Tempo bis ") + rt.seqNumber(t, 1) + (" Sekunden: ") + rt.seqNumber(InteRide_place(t), 1) + (". Der Ort hat denselben Wert.")), ("" + ("Area under the speed up to ") + rt.seqNumber(t, 1) + (" seconds: ") + rt.seqNumber(InteRide_place(t), 1) + (". The place has the same value."))), ((context, size) => {
Ctx_seqLabel(context, rt.text("Tempo", "Speed"), rt.point(12, 12), rt.unit.leading, undefined, undefined, true);
let top = context;
(top = rt.ctx.translate(top, 0, 16));
let speed = SeqScale(new rt.Range(0, 6.3, true), new rt.Range(0, 30, true), rt.size(size.width, 126));
Ctx_seqAxes(top, speed, [...rt.iter(new rt.Range(0, 6, true))], [0, 10, 20, 30], 0);
rt.ctx.fill(top, inteRegion(speed, 0, before, ((t$2) => InteRide_speed(t$2))), rt.alpha(SeqColor_point(), 0.28));
rt.ctx.fill(top, inteRegion(speed, before, t, ((t$3) => InteRide_speed(t$3))), SeqColor_marker());
rt.ctx.stroke(top, intePath(speed, 0, 6, ((t$4) => InteRide_speed(t$4))), SeqColor_point(), 3);
Ctx_seqLabel(context, rt.text("Ort", "Place"), rt.point(12, 156), rt.unit.leading, undefined, undefined, true);
let bottom = context;
(bottom = rt.ctx.translate(bottom, 0, 160));
let place = SeqScale(new rt.Range(0, 6.3, true), new rt.Range(0, 115, true), rt.size(size.width, 138));
Ctx_seqAxes(bottom, place, [...rt.iter(new rt.Range(0, 6, true))], [0, 54, 108], 0);
rt.ctx.stroke(bottom, intePath(place, 0, 6, ((t$5) => InteRide_place(t$5))), rt.alpha(rt.color.tertiary, 0.6), 2);
rt.ctx.stroke(bottom, intePath(place, 0, t, ((t$6) => InteRide_place(t$6))), SeqColor_good(), 3.5);
if ((t > 0)) {
let low = SeqScale_point(place, t, InteRide_place(before)); let high = SeqScale_point(place, t, InteRide_place(t));
Ctx_seqLine(bottom, SeqScale_point(place, before, InteRide_place(before)), low, rt.color.tertiary, 1.5, true);
Ctx_seqLine(bottom, low, high, SeqColor_marker(), 5);
}
Ctx_seqDot(bottom, SeqScale_point(place, t, InteRide_place(t)), SeqColor_good(), 5);
}));
let $__builder1 = SeqSlider(rt.text("Zeit t", "Time t"), ("t = " + rt.seqNumber(t, 1)), rt.binding(self, "time"), new rt.Range(0, 6, true), 0.5);
let $__builder2 = InteRow(rt.text("Gefärbte Fläche", "Coloured area"), (rt.seqNumber(InteRide_place(t), 1) + " cm"), SeqColor_point());
let $__builder3 = InteRow(rt.text("Höhe der unteren Kurve", "Height of the lower curve"), (rt.seqNumber(InteRide_place(t), 1) + " cm"), SeqColor_good());
let $__builder4 = SeqStatus((((t === 3) || (t === 3.5)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), InteClimbVisual_status(self, t, gain));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.time);
return $__builder0$2;
}
export function InteClimbVisual_status(self, t, gain) {
if ((t === 0)) {
return rt.text("Noch keine Fläche, noch keine Strecke. Schiebe die Zeit nach rechts.", "No area yet, no distance yet. Move the time to the right.");
}
let amount = rt.seqNumber(gain, 1);
if (((t === 3) || (t === 3.5))) {
return rt.text(("" + ("Größter gelber Streifen: ") + amount + (" cm in einer halben Sekunde. Hier ist das Tempo am höchsten und die untere Kurve am steilsten.")), ("" + ("Largest yellow strip: ") + amount + (" cm in half a second. Here the speed is highest and the lower curve is steepest.")));
}
if ((t === 6)) {
return rt.text(("" + ("Der letzte Streifen bringt nur noch ") + amount + (" cm. Das Tempo ist fast 0, die untere Kurve wird flach.")), ("" + ("The last strip adds only ") + amount + (" cm. The speed is almost 0, the lower curve levels off.")));
}
return rt.text(("" + ("Der gelbe Streifen ist ") + amount + (" cm wert. Um genau so viel ist die untere Kurve gestiegen.")), ("" + ("The yellow strip is worth ") + amount + (" cm. That is exactly how much the lower curve has risen.")));
}
export const InteReverseVisual = rt.struct("InteReverseVisual", 'view', [{ n: "time", w: 'State', d: () => 5.0 }], { body: (self) => InteReverseVisual_body(self) });
export function InteReverseVisual_body(self) {
let t = self.time;
let place = InteRide_place(t);
let turn = InteRide_place(6);
let distance = ((t <= 6) ? place : (turn + (turn - place)));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(290, rt.text(("" + ("Nach ") + rt.seqNumber(t, 1) + (" Sekunden ist der Roboter bei ") + rt.seqNumber(place, 1) + (" Zentimetern und ist ") + rt.seqNumber(distance, 1) + (" Zentimeter gefahren.")), ("" + ("After ") + rt.seqNumber(t, 1) + (" seconds the robot is at ") + rt.seqNumber(place, 1) + (" centimetres and has driven ") + rt.seqNumber(distance, 1) + (" centimetres."))), ((context, size) => {
Ctx_seqLabel(context, rt.text("Geschwindigkeit in cm pro Sekunde", "Velocity in cm per second"), rt.point(12, 12), rt.unit.leading);
let top = context;
(top = rt.ctx.translate(top, 0, 18));
let scale = SeqScale(new rt.Range(0, 8.3, true), new rt.Range((-50), 30, true), rt.size(size.width, 180));
Ctx_seqAxes(top, scale, [...rt.iter(new rt.Range(0, 8, true))], [(-40), (-20), 0, 20], 0);
rt.ctx.fill(top, inteRegion(scale, 0, Math.min(t, 6), ((t$2) => InteRide_speed(t$2))), rt.alpha(SeqColor_point(), 0.3));
rt.ctx.fill(top, inteRegion(scale, 6, t, ((t$3) => InteRide_speed(t$3))), rt.alpha(SeqColor_bad(), 0.4));
Ctx_seqLine(top, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 8.3, 0), rt.color.secondary, 1.5);
rt.ctx.stroke(top, intePath(scale, 0, 8, ((t$4) => InteRide_speed(t$4))), rt.alpha(rt.color.tertiary, 0.7), 2);
rt.ctx.stroke(top, intePath(scale, 0, t, ((t$5) => InteRide_speed(t$5))), SeqColor_point(), 3.5);
Ctx_seqDot(top, SeqScale_point(scale, t, InteRide_speed(t)), SeqColor_point(), 5);
let floor = InteFloor(size.width, 254);
InteFloor_draw(floor, context);
if ((t > 6)) {
Ctx_seqLine(context, rt.point(InteFloor_x(floor, place), 226), rt.point(InteFloor_x(floor, turn), 226), SeqColor_bad(), 3);
}
if ((place > 0)) {
Ctx_seqLine(context, rt.point(InteFloor_x(floor, 0), 233), rt.point(InteFloor_x(floor, ((t > 6) ? turn : place)), 233), rt.alpha(SeqColor_point(), 0.5), 3);
}
InteFloor_robot(floor, context, place, SeqColor_good());
}));
let $__builder1 = SeqSlider(rt.text("Zeit t", "Time t"), ("t = " + rt.seqNumber(t, 1)), rt.binding(self, "time"), new rt.Range(0, 8, true), 0.5);
let $__builder2 = InteRow(rt.text("Ort des Roboters", "Place of the robot"), (rt.seqNumber(place, 1) + " cm"), SeqColor_good());
let $__builder3 = InteRow(rt.text("Gefahrene Strecke", "Distance driven"), (rt.seqNumber(distance, 1) + " cm"));
let $__builder4 = SeqStatus(((t > 6) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), InteReverseVisual_status(self, t, (turn - place)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "light", (self.time > 6));
return $__builder0$2;
}
export function InteReverseVisual_status(self, t, back) {
if ((t < 6)) {
return rt.text("Er fährt nur vorwärts. Ort und gefahrene Strecke sind gleich.", "He only drives forwards. Place and distance driven are equal.");
}
if ((t === 6)) {
return rt.text("Geschwindigkeit 0: Einen Augenblick lang steht er. Danach fährt er rückwärts. Schiebe weiter.", "Velocity 0: for an instant he stands still. After that he drives backwards. Keep going.");
}
return rt.text(("" + ("Er ist ") + rt.seqNumber(back, 1) + (" cm zurückgefahren. Beim Ort werden sie abgezogen, bei der gefahrenen Strecke kommen sie dazu.")), ("" + ("He has driven back ") + rt.seqNumber(back, 1) + (" cm. They are subtracted from the place but added to the distance driven.")));
}
export const InteBetweenVisual = rt.struct("InteBetweenVisual", 'view', [{ n: "position", w: 'State', d: () => 1.0 }], { body: (self) => InteBetweenVisual_body(self) });
export function InteBetweenVisual_bow(x) {
return ((4 * x) - (x * x));
}
export function InteBetweenVisual_line(x) {
return x;
}
export function InteBetweenVisual_body(self) {
let x = self.position;
let upper = InteBetweenVisual_bow(x); let lower = InteBetweenVisual_line(x);
let height = (upper - lower);
let met = (Math.abs(height) < 1e-9);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Parabel und Gerade. Bei x gleich ") + rt.seqNumber(x) + (" liegt die Parabel bei ") + rt.seqNumber(upper) + (", die Gerade bei ") + rt.seqNumber(lower) + "."), ("" + ("Parabola and line. At x equals ") + rt.seqNumber(x) + (" the parabola is at ") + rt.seqNumber(upper) + (", the line at ") + rt.seqNumber(lower) + ".")), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.2), 4.4, true), new rt.Range((-0.3), 4.7, true), size);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(0, 4, true))], [0, 1, 2, 3, 4], 0);
if ((x > 0)) {
rt.ctx.fill(context, inteRegion(scale, 0, Math.min(x, 3), ((x$2) => InteBetweenVisual_bow(x$2)), ((x$3) => InteBetweenVisual_line(x$3))), rt.alpha(SeqColor_good(), 0.28));
}
rt.ctx.stroke(context, intePath(scale, 0, 4, ((x$4) => InteBetweenVisual_bow(x$4))), SeqColor_point(), 3.5);
rt.ctx.stroke(context, intePath(scale, 0, 4, ((x$5) => InteBetweenVisual_line(x$5))), rt.color.secondary, 3);
Ctx_seqLabel(context, "4x − x²", rt.point(SeqScale_x_2(scale, 1.25), SeqScale_y_2(scale, 3.95)), rt.unit.trailing, SeqColor_point(), 13, true);
Ctx_seqLabel(context, "x", rt.point(SeqScale_x_2(scale, 4.27), SeqScale_y_2(scale, 4.05)), undefined, rt.color.secondary, 14, true);
let a = SeqScale_point(scale, x, upper); let b = SeqScale_point(scale, x, lower);
Ctx_seqLine(context, a, b, ((height < 0) ? SeqColor_bad() : SeqColor_marker()), 7);
Ctx_seqDot(context, a, SeqColor_point(), 5, met);
Ctx_seqDot(context, b, rt.color.secondary, (met ? 3 : 5));
}));
let $__builder1 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(x)), rt.binding(self, "position"), new rt.Range(0, 4, true), 0.25);
let $__builder2 = InteRow(rt.text("Parabel − Gerade", "Parabola − line"), ("" + rt.seqNumber(upper) + (" − ") + rt.seqNumber(lower) + (" = ") + rt.seqNumber(height)), ((height < 0) ? SeqColor_bad() : rt.color.ink));
let $__builder3 = SeqStatus((met ? SeqStatus_Mood.good : ((height < 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), InteBetweenVisual_status(self, x, height, met));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", met, ((_u, now) => now));
return $__builder0$2;
}
export function InteBetweenVisual_status(self, x, height, met) {
if (met) {
return ((x === 0) ? rt.text("Höhe 0: Hier treffen sich die Graphen zum ersten Mal.", "Height 0: here the graphs meet for the first time.") : rt.text("Höhe 0: Hier treffen sie sich wieder. Dazwischen ist die Fläche eingeschlossen.", "Height 0: here they meet again. The area is enclosed in between."));
}
if ((height < 0)) {
return rt.text("Jetzt liegt die Gerade oben, und die Differenz ist negativ. Dieses Stück ist nicht mehr eingeschlossen.", "Now the line is on top and the difference is negative. This part is no longer enclosed.");
}
return rt.text(("" + ("Die Parabel liegt oben. Der gelbe Streifen ist ") + rt.seqNumber(height) + (" hoch.")), ("" + ("The parabola is on top. The yellow strip is ") + rt.seqNumber(height) + (" high.")));
}
