// Erzeugt mit `npm run port-visuals` aus LessonDerivativeVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function Ctx_drvCurve(self, scale, a, b, steps = 160, color, width = 3, dashed = false, f) {
let margin = (scale.y.upperBound - scale.y.lowerBound);
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, steps, true), ((k) => {
let x = (a + (((b - a) * k) / steps));
return SeqScale_point(scale, x, Math.min((scale.y.upperBound + margin), Math.max((scale.y.lowerBound - margin), f(x))));
}))));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [5, 5] : [])));
}
export function Ctx_drvInner(self, scale) {
let inner = self;
(inner = rt.ctx.clip(inner, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (scale.size.width - scale.left), (scale.size.height - 18)))));
return inner;
}
export function Ctx_drvTicks(self, scale, values, digits = 0) {
$L1: for (const value of rt.iter(values)) {

Ctx_seqLabel(self, rt.seqNumber(value, digits), rt.point(SeqScale_x_2(scale, value), (scale.size.height - 9)));
}
}
export function Ctx_drvRing(self, point, color, radius = 5.5) {
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - radius), (point.y - radius), (2 * radius), (2 * radius)));
rt.ctx.fill(self, circle, rt.color.card);
rt.ctx.stroke(self, circle, color, 2.5);
}
export const DrvReadout = rt.struct("DrvReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => DrvReadout_body(self) });
export function DrvReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(24, "display"))), self.color);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const DrvBalloonVisual = rt.struct("DrvBalloonVisual", 'view', [{ n: "time", w: 'State', d: () => 1.0 }], { body: (self) => DrvBalloonVisual_body(self) });
export function DrvBalloonVisual_radius(self, t) {
return (5 * Math.cbrt(t));
}
export function DrvBalloonVisual_body(self) {
let n = Math.trunc(rt.round(self.time));
let growth = (DrvBalloonVisual_radius(self, n) - DrvBalloonVisual_radius(self, (n - 1)));
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Ballon nach ") + rt.int(n) + (" Sekunden, Radius ") + rt.seqNumber(DrvBalloonVisual_radius(self, self.time), 1) + (" Zentimeter")), ("" + ("Balloon after ") + rt.int(n) + (" seconds, radius ") + rt.seqNumber(DrvBalloonVisual_radius(self, self.time), 1) + (" centimetres"))), ((context, size) => {
let center = rt.point(98, 110);
let unit = (86 / 15);
function circle(r) {
return rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - (r * unit)), (center.y - (r * unit)), ((2 * r) * unit), ((2 * r) * unit)));
}
let now = DrvBalloonVisual_radius(self, n); let before = DrvBalloonVisual_radius(self, (n - 1));
rt.ctx.fill(context, circle(now), SeqColor_marker());
rt.ctx.fill(context, circle(before), rt.color.card);
rt.ctx.fill(context, circle(before), rt.alpha(SeqColor_point(), 0.28));
rt.ctx.stroke(context, circle(now), SeqColor_point(), 2.5);
Ctx_seqLine(context, center, rt.point((center.x + (now * unit)), center.y), SeqColor_point(), 2);
let left = 212; let right = (size.width - 12); let base = 196;
let slot = ((right - left) / 27); let height = (120 / 1.4);
Ctx_seqLabel(context, rt.text("Zuwachs je", "Growth per"), rt.point(right, 18), rt.unit.trailing, undefined, 12, true);
Ctx_seqLabel(context, rt.text("Sekunde", "second"), rt.point(right, 32), rt.unit.trailing, undefined, 12, true);
$L1: for (const k of rt.iter(new rt.Range(1, n, true))) {

let h = (Math.min(1.55, (DrvBalloonVisual_radius(self, k) - DrvBalloonVisual_radius(self, (k - 1)))) * height);
let bar = rt.rect((left + ((k - 1) * slot)), (base - h), Math.max(2, (slot - 1)), h);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), bar), ((k === n) ? SeqColor_point() : rt.alpha(SeqColor_point(), 0.4)));
}
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((left - 3), (base - (1.45 * height)), (slot + 6), 3)), rt.color.card);
Ctx_seqLabel(context, "5 cm", rt.point((left - 2), ((base - (1.55 * height)) - 9)), rt.unit.leading, SeqColor_point(), undefined, true);
let goal = (base - (0.5 * height));
Ctx_seqLine(context, rt.point(left, goal), rt.point(right, goal), SeqColor_good(), 1.5, true);
Ctx_seqLabel(context, (rt.seqNumber(0.5) + " cm"), rt.point(right, (goal - 10)), rt.unit.trailing, SeqColor_good(), undefined, true);
Ctx_seqLabel(context, "1", rt.point((left + (slot / 2)), 208));
Ctx_seqLabel(context, "27 s", rt.point(right, 208), rt.unit.trailing);
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Radius", "Radius")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(("+" + rt.seqNumber(growth, 2, true))), rt.appFont(15, "semibold"))), rt.color.secondary);
let $__builder3 = rt.v.color(rt.v.font(rt.v.text((rt.seqNumber(DrvBalloonVisual_radius(self, n), 1, true) + " cm")), rt.appFont(24, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3);
}));
let $__builder2$2 = SeqSlider(rt.text("Zeit", "Time"), ("" + rt.int(n) + (" s")), rt.binding(self, "time"), new rt.Range(1, 27, true));
let $__builder3$2 = SeqStatus(((n === 7) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((n < 7) ? rt.text(("" + ("In Sekunde ") + rt.int(n) + (" kamen ") + rt.seqNumber(growth) + (" cm dazu. In welcher Sekunde sind es zum ersten Mal weniger als 0,5 cm?")), ("" + ("Second ") + rt.int(n) + (" added ") + rt.seqNumber(growth) + (" cm. Which is the first second that adds less than 0.5 cm?"))) : ((n === 7) ? rt.text(("" + ("Gefunden: In der siebten Sekunde sind es nur noch ") + rt.seqNumber(growth) + (" cm, obwohl die Pumpe gleich viel Luft liefert.")), ("" + ("Found it: the seventh second adds only ") + rt.seqNumber(growth) + (" cm, although the pump delivers the same amount of air."))) : rt.text(("" + ("Nur noch ") + rt.seqNumber(growth) + (" cm in dieser Sekunde. Die Luft kommt gleichmäßig, der Radius nicht.")), ("" + ("Only ") + rt.seqNumber(growth) + (" cm in this second. The air comes in evenly, the radius does not grow evenly."))))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2);
})), "success", (n === 7), ((_u, now$2) => now$2)), "selection", n);
return $__builder0$3;
}
export const DrvSecantVisual = rt.struct("DrvSecantVisual", 'view', [{ n: "h", w: 'State', d: () => 1.0 }, { n: "seenRight", w: 'State', d: () => false }, { n: "seenLeft", w: 'State', d: () => false }], { body: (self) => DrvSecantVisual_body(self) });
export function DrvSecantVisual_body(self) {
let isZero = (Math.abs(self.h) < 0.05);
let right = (self.seenRight || ((self.h > 0.05) && (self.h < 0.15))); let left = (self.seenLeft || ((self.h < (-0.05)) && (self.h > (-0.15))));
let done = (right && left);
let slope = (2 + self.h);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text(("" + ("Parabel mit Sekante, Steigung ") + rt.seqNumber(slope, 1)), ("" + ("Parabola with secant, slope ") + rt.seqNumber(slope, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.8), 2.8, true), new rt.Range((-1.2), 7, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2], [0, 2, 4, 6], 0);
Ctx_drvCurve(context, scale, (-0.8), 2.65, undefined, SeqColor_point(), undefined, undefined, (($0) => ($0 * $0)));
if (done) {
Ctx_seqLine(context, SeqScale_point(scale, (-0.1), (-1.2)), SeqScale_point(scale, 2.8, 4.6), SeqColor_good(), 3);
}
let fixed = SeqScale_point(scale, 1, 1);
if ((!isZero)) {
let x = (1 + self.h); let y = (x * x);
let a = (-0.8); let b = 2.8;
Ctx_seqLine(Ctx_drvInner(context, scale), SeqScale_point(scale, a, (1 + (slope * (a - 1)))), SeqScale_point(scale, b, (1 + (slope * (b - 1)))), SeqColor_bad(), 2.5);
if ((Math.abs(self.h) > 0.35)) {
let corner = SeqScale_point(scale, x, 1);
Ctx_seqLine(context, fixed, corner, rt.color.secondary, 1.5, true);
Ctx_seqLine(context, corner, SeqScale_point(scale, x, y), rt.color.secondary, 1.5, true);
Ctx_seqLabel(context, "h", rt.point(((fixed.x + corner.x) / 2), (corner.y + ((self.h > 0) ? 11 : (-11)))), undefined, rt.color.ink, 14, true);
}
Ctx_seqDot(context, SeqScale_point(scale, x, y), SeqColor_marker(), 6);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((SeqScale_x_2(scale, x) - 6), (SeqScale_y_2(scale, y) - 6), 12, 12)), rt.color.ink, 1.5);
}
Ctx_seqDot(context, fixed, SeqColor_point(), 6);
}));
let $__builder1 = DrvReadout(rt.text("Steigung der Sekante", "Slope of the secant"), (isZero ? "–" : rt.seqNumber(slope, 1, true)), (done ? SeqColor_good() : rt.color.ink));
let $__builder2 = SeqSlider(rt.text("Abstand h", "Distance h"), ("h = " + rt.seqNumber(self.h, 1)), rt.binding(self, "h"), new rt.Range((-1.5), 1.5, true), 0.1);
let $__builder3;
if (isZero) {
let $__builder4 = SeqStatus(SeqStatus_Mood.bad, rt.text("Bei h = 0 fallen beide Punkte zusammen. Der Bruch wäre 0/0, es gibt keine Sekante.", "At h = 0 both points coincide. The fraction would be 0/0, there is no secant."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if (done) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Von rechts 2,1 und von links 1,9: Die Steigungen laufen von beiden Seiten auf 2 zu. Die grüne Gerade hat genau diese Steigung.", "2.1 from the right and 1.9 from the left: from both sides the slopes approach 2. The green line has exactly this slope."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else if ((Math.abs(self.h) < 0.15)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, ((self.h > 0) ? rt.text("Schon ganz nah. Prüfe jetzt die andere Seite mit h = −0,1.", "Very close. Now check the other side with h = −0.1.") : rt.text("Schon ganz nah. Prüfe jetzt die andere Seite mit h = 0,1.", "Very close. Now check the other side with h = 0.1.")));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, rt.v.either(0, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Schiebe den gelben Punkt an den blauen heran. Auf welche Zahl läuft die Steigung zu?", "Move the yellow point towards the blue one. Which number does the slope approach?"));
let $__builder11 = $__builder10;
$__builder3 = rt.v.either(1, rt.v.either(1, $__builder11));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), self.h, undefined, (() => {
if (((self.h > 0.05) && (self.h < 0.15))) {
self.seenRight = true;
}
if (((self.h < (-0.05)) && (self.h > (-0.15)))) {
self.seenLeft = true;
}
})), "success", done, ((_u, now) => now)), "selection", self.h);
return $__builder0$2;
}
export const DrvSlopeTraceVisual = rt.struct("DrvSlopeTraceVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }, { n: "reached", w: 'State', d: () => 0.0 }], { body: (self) => DrvSlopeTraceVisual_body(self) });
export function DrvSlopeTraceVisual_body(self) {
let x = ((self.position * Math.PI) / 12);
let far = Math.max(self.reached, self.position);
let done = (far >= 24);
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0 = SeqPlot(150, rt.text(("" + ("Sinuskurve mit Tangente bei ") + rt.seqNumber(x)), ("" + ("Sine curve with tangent at ") + rt.seqNumber(x))), ((context, size) => {
let scale = DrvSlopeTraceVisual_scale(size);
DrvSlopeTraceVisual_axes(self, context, scale);
Ctx_drvCurve(context, scale, 0, (2 * Math.PI), undefined, SeqColor_point(), undefined, undefined, ((a, b, c) => Math.sin(a, b, c)));
let d = (0.75 / Math.sqrt((1 + ((0.35 * Math.cos(x)) * Math.cos(x)))));
Ctx_seqLine(context, SeqScale_point(scale, (x - d), (Math.sin(x) - (d * Math.cos(x)))), SeqScale_point(scale, (x + d), (Math.sin(x) + (d * Math.cos(x)))), SeqColor_marker(), 5);
Ctx_seqDot(context, SeqScale_point(scale, x, Math.sin(x)), SeqColor_point(), 6);
Ctx_seqLabel(context, "sin x", rt.point((size.width - 14), 16), rt.unit.trailing, SeqColor_point(), 14, true);
}));
let $__builder1 = SeqPlot(150, rt.text("Gemessene Steigungen", "Measured slopes"), ((context$2, size$2) => {
let scale$2 = DrvSlopeTraceVisual_scale(size$2);
DrvSlopeTraceVisual_axes(self, context$2, scale$2);
if (done) {
Ctx_drvCurve(context$2, scale$2, 0, (2 * Math.PI), undefined, SeqColor_good(), undefined, undefined, ((a, b, c) => Math.cos(a, b, c)));
}
$L1: for (const k of rt.iter(new rt.Range(0, Math.trunc(far), true))) {

let t = ((k * Math.PI) / 12);
Ctx_seqDot(context$2, SeqScale_point(scale$2, t, Math.cos(t)), ((k === Math.trunc(self.position)) ? SeqColor_marker() : SeqColor_good()), ((k === Math.trunc(self.position)) ? 6 : 3.5));
}
rt.ctx.stroke(context$2, rt.paths.ellipse(rt.paths.empty(), rt.rect((SeqScale_x_2(scale$2, x) - 6), (SeqScale_y_2(scale$2, Math.cos(x)) - 6), 12, 12)), rt.color.ink, 1.5);
Ctx_seqLabel(context$2, (done ? "cos x" : rt.text("Steigung", "Slope")), rt.point(((SeqScale_x_2(scale$2, 0) + SeqScale_x_2(scale$2, (2 * Math.PI))) / 2), 16), undefined, SeqColor_good(), 14, true);
}));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = DrvReadout(rt.text("Steigung an dieser Stelle", "Slope at this point"), rt.seqNumber(Math.cos(x), 2, true));
let $__builder2 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(x, 2, true)), rt.binding(self, "position"), new rt.Range(0, 24, true));
let $__builder3 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (done ? rt.text("Die gemessenen Steigungen liegen alle auf der Kosinuskurve.", "All measured slopes lie on the cosine curve.") : ((Math.trunc(self.position) === 6) ? rt.text("Auf dem Gipfel ist die Tangente waagerecht: Steigung 0. Schiebe weiter.", "At the peak the tangent is horizontal: slope 0. Keep going.") : ((Math.trunc(self.position) === 12) ? rt.text("Hier geht es am steilsten bergab: Steigung −1. Schiebe weiter bis zum Ende.", "Here it goes downhill most steeply: slope −1. Keep going to the end.") : rt.text("Schiebe den Punkt bis zum Ende. Welche Kurve zeichnen die Steigungen?", "Move the point to the end. Which curve do the slopes draw?")))));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
})), self.position, undefined, (() => self.reached = Math.max(self.reached, self.position))), "success", done, ((_u, now) => now)), "selection", self.position);
return $__builder0$3;
}
export function DrvSlopeTraceVisual_scale(size) {
return SeqScale(new rt.Range((-0.25), ((2 * Math.PI) + 0.25), true), new rt.Range((-1.5), 1.5, true), size);
}
export function DrvSlopeTraceVisual_axes(self, context, scale) {
Ctx_seqAxes(context, scale, [], [(-1), 0, 1], 0);
$L2: for (const $i1 of rt.iter([["0", 0], ["π/2", (Math.PI / 2)], ["π", Math.PI], ["3π/2", (1.5 * Math.PI)], ["2π", (2 * Math.PI)]])) {
if (!(true)) continue; let text = $i1[0]; let x = $i1[1];
Ctx_seqLabel(context, text, rt.point(SeqScale_x_2(scale, x), (scale.size.height - 9)));
}
}
export const DrvTangentVisual = rt.struct("DrvTangentVisual", 'view', [{ n: "a", w: 'State', d: () => 0.8 }], { body: (self) => DrvTangentVisual_body(self) });
export function DrvTangentVisual_body(self) {
let isZero = (Math.abs(self.a) < 0.05);
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Graph von x hoch 3 mit Tangente bei ") + rt.seqNumber(self.a, 1)), ("" + ("Graph of x cubed with tangent at ") + rt.seqNumber(self.a, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.25), 2.25, true), new rt.Range((-9.5), 9.5, true), size);
Ctx_seqAxes(context, scale, [], [(-8), (-4), 0, 4, 8], 0);
Ctx_drvTicks(context, scale, [(-2), (-1), 0, 1, 2]);
Ctx_drvCurve(context, scale, (-2.1), 2.1, undefined, SeqColor_point(), undefined, undefined, (($0) => (($0 * $0) * $0)));
let line = (($0$2) => (((self.a * self.a) * self.a) + (((3 * self.a) * self.a) * ($0$2 - self.a))));
Ctx_seqLine(context, SeqScale_point(scale, (-2.25), line((-2.25))), SeqScale_point(scale, 2.25, line(2.25)), SeqColor_good(), 3);
if ((!isZero)) {
Ctx_seqDot(context, SeqScale_point(scale, ((-2) * self.a), line(((-2) * self.a))), SeqColor_bad(), 5, true);
}
Ctx_seqDot(context, SeqScale_point(scale, self.a, ((self.a * self.a) * self.a)), SeqColor_marker(), 6.5);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((SeqScale_x_2(scale, self.a) - 6.5), (SeqScale_y_2(scale, ((self.a * self.a) * self.a)) - 6.5), 13, 13)), rt.color.ink, 1.5);
}));
let $__builder1$2 = rt.v.tabular(rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.text(rt.text(("" + ("Steigung ") + rt.seqNumber(((3 * self.a) * self.a))), ("" + ("Slope ") + rt.seqNumber(((3 * self.a) * self.a))))), SeqColor_good());
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.text((isZero ? rt.text("kein zweiter Treffer", "no second hit") : rt.text(("" + ("zweiter Treffer bei ") + rt.seqNumber(((-2) * self.a), 1)), ("" + ("second hit at ") + rt.seqNumber(((-2) * self.a), 1))))), (isZero ? rt.color.secondary : SeqColor_bad()));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
})), rt.appFont(15, "bold")));
let $__builder2$2 = SeqSlider(rt.text("Berührstelle a", "Point of contact a"), ("a = " + rt.seqNumber(self.a, 1)), rt.binding(self, "a"), new rt.Range((-1), 1, true), 0.1);
let $__builder3 = SeqStatus((isZero ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isZero ? rt.text("Nur bei a = 0 gibt es einen einzigen gemeinsamen Punkt. Und gerade dort geht der Graph durch seine Tangente hindurch.", "Only at a = 0 there is a single common point. And exactly there the graph passes through its tangent.") : rt.text("Die Tangente trifft den Graphen ein zweites Mal. Vergleiche a mit der Stelle des zweiten Treffers. Wo gibt es keinen?", "The tangent meets the graph a second time. Compare a with the position of the second hit. Where is there none?")));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "success", isZero, ((_u, now) => now)), "selection", self.a);
return $__builder0$3;
}
export const DrvZoomVisual = rt.struct("DrvZoomVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => DrvZoomVisual_body(self) });
export const DrvZoomVisual_zooms = rt.lazy(() => [1, 2, 5, 10, 20, 50, 100]);
export const DrvZoomVisual_functions = rt.lazy(() => [["\\(\\sin x\\)", (($0) => Math.sin($0))], ["\\(\\lvert x \\rvert\\)", (($0$2) => Math.abs($0$2))], ["\\(∛x\\)", (($0$3) => Math.cbrt($0$3))], ["\\(x^2 \\sin\\frac{1}{x}\\)", (($0$4) => (($0$4 === 0) ? 0 : (($0$4 * $0$4) * Math.sin((1 / $0$4)))))]]);
export function DrvZoomVisual_body(self) {
let zoom = rt.seq.at(DrvZoomVisual_zooms(), Math.trunc(self.position));
let f = rt.seq.at(DrvZoomVisual_functions(), self.choice)[1];
let isClose = (self.position >= 4);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(DrvZoomVisual_functions(), (() => { let $kp$ = (($k1) => $k1[0]); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.position = 0;
}) }));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Graph um 0, ") + rt.int(Math.trunc(zoom)) + ("-fach vergrößert")), ("" + ("Graph around 0, magnified ") + rt.int(Math.trunc(zoom)) + (" times"))), ((context, size) => {
let scale = SeqScale(new rt.Range(((-1.2) / zoom), (1.2 / zoom), true), new rt.Range(((-0.85) / zoom), (0.85 / zoom), true), size, 48);
let tick = (0.5 / zoom);
Ctx_seqAxes(context, scale, [], [(-tick), 0, tick], 3);
Ctx_drvTicks(context, scale, [((-2) * tick), 0, (2 * tick)], 3);
if ((self.choice === 3)) {
$L2: for (const sign of rt.iter([(-1.0), 1])) {

Ctx_drvCurve(Ctx_drvInner(context, scale), scale, ((-1.2) / zoom), (1.2 / zoom), undefined, rt.color.tertiary, 1.5, true, (($0$3) => ((sign * $0$3) * $0$3)));
}
}
Ctx_drvCurve(Ctx_drvInner(context, scale), scale, ((-1.2) / zoom), (1.2 / zoom), 1200, (isClose ? (((self.choice === 0) || (self.choice === 3)) ? SeqColor_good() : SeqColor_bad()) : SeqColor_point()), undefined, undefined, f);
Ctx_seqDot(context, SeqScale_point(scale, 0, 0), SeqColor_marker(), 5);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((SeqScale_x_2(scale, 0) - 5), (SeqScale_y_2(scale, 0) - 5), 10, 10)), rt.color.ink, 1.5);
}));
let $__builder2 = SeqSlider(rt.text("Lupe", "Magnifier"), ("" + ("× ") + rt.int(Math.trunc(zoom))), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(DrvZoomVisual_zooms()) - 1), true));
let $__builder3 = SeqStatus(((!isClose) ? SeqStatus_Mood.neutral : (((self.choice === 0) || (self.choice === 3)) ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), DrvZoomVisual_status(self, isClose));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.position);
return $__builder0$2;
}
export function DrvZoomVisual_status(self, isClose) {
if (!(isClose)) {
return rt.text("Vergrößere die Stelle 0. Was bleibt am Ende übrig: eine Gerade, ein Knick oder etwas anderes?", "Zoom in on 0. What is left in the end: a straight line, a kink or something else?");
}
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return rt.text("Eine Gerade mit Steigung 1. Sinus ist bei 0 differenzierbar.", "A straight line with slope 1. Sine is differentiable at 0.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Der Knick sieht bei jeder Vergrößerung gleich aus. Links Steigung −1, rechts 1.", "The kink looks the same at every magnification. Slope −1 on the left, 1 on the right.");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Der Graph wird fast senkrecht. Eine senkrechte Gerade hat keine Steigung.", "The graph becomes almost vertical. A vertical line has no slope.");
break $W2; }
{
return rt.text("Es zittert weiter, aber zwischen den grauen Kurven bleibt kein Platz. Übrig bleibt eine waagerechte Gerade, Steigung 0.", "It keeps wiggling, but there is no room between the grey curves. What is left is a horizontal line, slope 0.");
break $W2; }
}
}
export const DrvGlueVisual = rt.struct("DrvGlueVisual", 'view', [{ n: "a", w: 'State', d: () => 1.0 }, { n: "b", w: 'State', d: () => 1.5 }], { body: (self) => DrvGlueVisual_body(self) });
export function DrvGlueVisual_body(self) {
let fits = (Math.abs(((self.a + self.b) - 1)) < 1e-9); let smooth = (Math.abs((self.a - 2)) < 1e-9);
let color = ((!fits) ? SeqColor_bad() : (smooth ? SeqColor_good() : SeqColor_marker()));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Parabel bis 1, danach Gerade mit Steigung ") + rt.seqNumber(self.a, 1)), ("" + ("Parabola up to 1, then a line with slope ") + rt.seqNumber(self.a, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.9), 2.6, true), new rt.Range((-2.3), 5, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2], [(-2), 0, 2, 4], 0);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 1), 0), rt.point(SeqScale_x_2(scale, 1), (size.height - 20)), rt.color.tertiary, 1.5, true);
Ctx_drvCurve(context, scale, (-0.9), 1, undefined, SeqColor_point(), 4, undefined, (($0) => ($0 * $0)));
Ctx_seqLine(context, SeqScale_point(scale, 1, (self.a + self.b)), SeqScale_point(scale, 2.6, ((2.6 * self.a) + self.b)), ((fits && smooth) ? SeqColor_good() : SeqColor_bad()), 4);
if ((!fits)) {
Ctx_drvRing(context, SeqScale_point(scale, 1, (self.a + self.b)), SeqColor_bad());
}
Ctx_seqDot(context, SeqScale_point(scale, 1, 1), ((fits && smooth) ? SeqColor_good() : SeqColor_point()), 6);
}));
let $__builder1$2 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$2 = DrvGlueVisual_row(self, rt.text("Höhe bei 1", "Height at 1"), "1", rt.seqNumber((self.a + self.b), 1), fits);
let $__builder1 = DrvGlueVisual_row(self, rt.text("Steigung bei 1", "Slope at 1"), "2", rt.seqNumber(self.a, 1), smooth);
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Steigung a der Geraden", "Slope a of the line"), ("a = " + rt.seqNumber(self.a, 1)), rt.binding(self, "a"), new rt.Range(0, 3, true), 0.5);
let $__builder3 = SeqSlider(rt.text("Verschiebung b", "Shift b"), ("b = " + rt.seqNumber(self.b, 1)), rt.binding(self, "b"), new rt.Range((-2), 2, true), 0.5);
let $__builder4 = SeqStatus(((!fits) ? SeqStatus_Mood.bad : (smooth ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), ((!fits) ? (smooth ? rt.text("Die Steigungen stimmen, aber es bleibt ein Absatz. Gleiche Steigung allein genügt nicht.", "The slopes match, but there is still a step. Equal slopes alone are not enough.") : rt.text("Hier ist ein Absatz: Die Funktion springt. Bring zuerst die Höhen zusammen.", "There is a step: the function jumps. Match the heights first.")) : (smooth ? rt.text("Kein Absatz und kein Knick. Mit a = 2 und b = −1 ist die Funktion bei 1 differenzierbar.", "No step and no kink. With a = 2 and b = −1 the function is differentiable at 1.") : rt.text("Kein Absatz mehr, aber ein Knick. Ändere die Steigung und gleiche die Höhe mit b wieder aus.", "No step any more, but a kink. Change the slope and correct the height with b."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "success", (fits && smooth), ((_u, now) => now));
return $__builder0$3;
}
export function DrvGlueVisual_row(self, title, left, right, isEqual) {
return rt.v.a11yChildren(rt.v.tabular(rt.v.font(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.color(rt.v.icon((isEqual ? "checkmark.circle.fill" : "xmark.circle.fill")), (isEqual ? SeqColor_good() : SeqColor_bad()));
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder2 = rt.v.spacer();
let $__builder3 = rt.v.color(rt.v.text((rt.text("links ", "left ") + left)), rt.color.ink);
let $__builder4 = rt.v.frame(rt.v.color(rt.v.text((rt.text("rechts ", "right ") + right)), rt.color.ink), 82, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), rt.appFont(14, "bold"))), "combine");
}
export const DrvRectangleVisual = rt.struct("DrvRectangleVisual", 'view', [{ n: "step", w: 'State', d: () => 1.0 }], { body: (self) => DrvRectangleVisual_body(self) });
export function DrvRectangleVisual_body(self) {
let h = self.step;
let dv = ((4 * h) + (h * h));
let done = (h < 0.105);
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text("Rechteck mit Seiten u und v, zwei Streifen und eine Ecke", "Rectangle with sides u and v, two strips and a corner"), ((context, size) => {
let left = 36; let base = (size.height - 26);
let sx = (((size.width - left) - 30) / 3); let sy = ((base - 14) / 9);
function rect(x, y, w, ht) {
return rt.rect((left + (x * sx)), (base - ((y + ht) * sy)), (w * sx), (ht * sy));
}
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect(0, 0, 2, 4)), rt.alpha(rt.color.tertiary, 0.35));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect(2, 0, h, 4)), SeqColor_point());
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect(0, 4, 2, dv)), SeqColor_good());
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect(2, 4, h, dv)), SeqColor_bad());
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), rect(0, 0, 2, 4)), rt.color.ink, 1.5);
Ctx_seqLabel(context, "u · v", rt.point((left + sx), (base - (2 * sy))), undefined, rt.color.ink, 16, true);
Ctx_seqLabel(context, "u = 2", rt.point((left + sx), (base + 13)), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(context, "v = 4", rt.point(4, (base - (2 * sy))), rt.unit.leading, rt.color.ink, 12, true);
if ((h > 0.25)) {
Ctx_seqLabel(context, "Δu", rt.point((left + ((2 + (h / 2)) * sx)), (base + 13)), undefined, SeqColor_point(), 13, true);
Ctx_seqLabel(context, "Δv", rt.point((left - 6), (base - ((4 + (dv / 2)) * sy))), rt.unit.trailing, SeqColor_good(), 13, true);
}
}));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = DrvRectangleVisual_row(self, SeqColor_point(), "v · Δu : Δx", 4);
let $__builder1 = DrvRectangleVisual_row(self, SeqColor_good(), "u · Δv : Δx", ((2 * dv) / h));
let $__builder2 = DrvRectangleVisual_row(self, SeqColor_bad(), "Δu · Δv : Δx", dv);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = DrvReadout(rt.text("Zusammen", "Total"), rt.seqNumber(((4 + ((2 * dv) / h)) + dv), 2), (done ? SeqColor_good() : rt.color.ink));
let $__builder3 = SeqSlider(rt.text("Schritt Δx", "Step Δx"), ("Δx = " + rt.seqNumber(h)), rt.binding(self, "step"), new rt.Range(0.05, 1, true), 0.05);
let $__builder4 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (done ? rt.text("Die Ecke zählt fast nicht mehr mit. Von den Streifen bleiben 4 und 8, zusammen 12. Und (x³)′ ist bei 2 wirklich 12.", "The corner hardly counts any more. The strips leave 4 and 8, together 12. And (x³)′ at 2 really is 12.") : rt.text("Die Zahlen sind Fläche durch Δx. Mach Δx kleiner: Welcher der drei Teile verschwindet?", "The numbers are area divided by Δx. Make Δx smaller: which of the three parts vanishes?")));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "success", done, ((_u, now) => now)), "selection", self.step);
return $__builder0$3;
}
export function DrvRectangleVisual_row(self, color, title, value) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 9, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.rounded(4), color), 16, 16);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(15, "semibold")), rt.color.ink);
let $__builder2 = rt.v.spacer();
let $__builder3 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value, 2, true)), rt.appFont(15, "bold"))), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "combine");
}
export const DrvChainVisual = rt.struct("DrvChainVisual", 'view', [{ n: "x", w: 'State', d: () => 0.3 }], { body: (self) => DrvChainVisual_body(self) });
export function DrvChainVisual_body(self) {
let u = ((2 * self.x) + 1);
let total = (4 * u);
let done = (Math.abs((total - 12)) < 1e-6);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text(("" + ("Ein kleines Stück wird erst um 2, dann um ") + rt.seqNumber((2 * u), 1) + (" gestreckt")), ("" + ("A small piece is stretched first by 2, then by ") + rt.seqNumber((2 * u), 1))), ((context, size) => {
let left = 16; let unit = ((size.width - 32) / 16); let height = 20;
let rows = [34, 104, 182];
let widths = [unit, (2 * unit), (total * unit)];
$L1: for (const k of rt.iter(new rt.Range(0, 2, false))) {

let area = rt.paths.empty();
(area = rt.paths.move(area, rt.point(left, (rt.seq.at(rows, k) + height))));
(area = rt.paths.line(area, rt.point((left + rt.seq.at(widths, k)), (rt.seq.at(rows, k) + height))));
(area = rt.paths.line(area, rt.point((left + rt.seq.at(widths, (k + 1))), rt.seq.at(rows, (k + 1)))));
(area = rt.paths.line(area, rt.point(left, rt.seq.at(rows, (k + 1)))));
(area = rt.paths.close(area));
rt.ctx.fill(context, area, rt.alpha(rt.color.tertiary, 0.22));
}
let colors = [SeqColor_marker(), SeqColor_point(), (done ? SeqColor_good() : SeqColor_point())];
$L2: for (const k$2 of rt.iter(new rt.Range(0, 3, false))) {

let bar = rt.paths.rounded(rt.paths.empty(), rt.rect(left, rt.seq.at(rows, k$2), rt.seq.at(widths, k$2), height), 4);
rt.ctx.fill(context, bar, rt.seq.at(colors, k$2));
}
Ctx_seqLabel(context, ("x = " + rt.seqNumber(self.x, 1)), rt.point(left, 18), rt.unit.leading, rt.color.ink, 15, true);
Ctx_seqLabel(context, ("u = 2x + 1 = " + rt.seqNumber(u, 1)), rt.point(((left + rt.seq.at(widths, 1)) + 10), (rt.seq.at(rows, 1) + (height / 2))), rt.unit.leading, rt.color.ink, 15, true);
Ctx_seqLabel(context, ("y = u² = " + rt.seqNumber((u * u), 2)), rt.point(left, ((rt.seq.at(rows, 2) + height) + 16)), rt.unit.leading, rt.color.ink, 15, true);
Ctx_seqLabel(context, rt.text("g streckt × 2", "g stretches × 2"), rt.point(((left + rt.seq.at(widths, 1)) + 10), (((rt.seq.at(rows, 0) + rt.seq.at(rows, 1)) + height) / 2)), rt.unit.leading, rt.color.ink, 14);
Ctx_seqLabel(context, (rt.text("f streckt × 2u = ", "f stretches × 2u = ") + rt.seqNumber((2 * u), 1)), rt.point((((left + rt.seq.at(widths, 1)) + (0.45 * (rt.seq.at(widths, 2) - rt.seq.at(widths, 1)))) + 12), ((rt.seq.at(rows, 1) + height) + 14)), rt.unit.leading, rt.color.ink, 14);
}));
let $__builder1 = DrvReadout(rt.text(("" + ("Gesamt: 2 mal ") + rt.seqNumber((2 * u), 1)), ("" + ("Total: 2 times ") + rt.seqNumber((2 * u), 1))), ("× " + rt.seqNumber(total, 1)), (done ? SeqColor_good() : rt.color.ink));
let $__builder2 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(self.x, 1)), rt.binding(self, "x"), new rt.Range(0, 1.5, true), 0.1);
let $__builder3 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (done ? rt.text("Zwölffach: g streckt um 2, und f streckt an der Stelle u = 3 um 6. Die Faktoren werden multipliziert.", "Twelvefold: g stretches by 2, and f stretches by 6 at the point u = 3. The factors are multiplied.") : rt.text("f arbeitet an der Stelle u, nicht an der Stelle x. Finde das x, bei dem insgesamt zwölffach gestreckt wird.", "f works at the point u, not at x. Find the x where the total stretch is twelvefold.")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", done, ((_u, now) => now)), "selection", self.x);
return $__builder0$2;
}
export const DrvMirrorVisual = rt.struct("DrvMirrorVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 0.7 }], { body: (self) => DrvMirrorVisual_body(self) });
export function DrvMirrorVisual_body(self) {
let isExp = (self.choice === 0);
let f = (isExp ? (($0) => Math.exp($0)) : (($0$2) => ($0$2 * $0$2)));
let y = f(self.x);
let slope = (isExp ? y : (2 * self.x));
let isFlat = (slope < 1e-9);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("\\(e^x\\) und \\(\\ln x\\)", "\\(e^x\\) and \\(\\ln x\\)"), rt.text("\\(x^2\\) und \\(\\sqrt{x}\\)", "\\(x^2\\) and \\(\\sqrt{x}\\)")], ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.x = (($0$3 === 0) ? 0.7 : 1.3);
}) }));
let $__builder1 = SeqPlot(270, rt.text("Graph und an der Diagonalen gespiegelter Graph", "Graph and its mirror image in the diagonal"), ((context, size) => {
let scale = SeqScale(new rt.Range((-2), 4, true), new rt.Range((-1.6), 3.5, true), size);
Ctx_seqAxes(context, scale, [], [(-1), 0, 1, 2, 3], 0);
Ctx_drvTicks(context, scale, [(-1), 0, 1, 2, 3]);
Ctx_seqLine(context, SeqScale_point(scale, (-1.6), (-1.6)), SeqScale_point(scale, 3.5, 3.5), rt.color.tertiary, 1.5, true);
let from = (isExp ? (-2.0) : 0); let to = (isExp ? 1.4 : 2.0);
let inner = Ctx_drvInner(context, scale);
Ctx_drvCurve(inner, scale, from, to, undefined, SeqColor_point(), undefined, undefined, f);
let mirrored = rt.paths.empty();
(mirrored = rt.paths.lines(mirrored, rt.seq.map(rt.seq.map(new rt.Range(0, 160, true), (($0$4) => (from + (((to - from) * $0$4) / 160)))), (($0$5) => SeqScale_point(scale, f($0$5), $0$5)))));
rt.ctx.stroke(inner, mirrored, SeqColor_good(), rt.strokeStyle(3, "round"));
let d = (0.8 / Math.sqrt((1 + (slope * slope))));
Ctx_seqLine(inner, SeqScale_point(scale, (self.x - d), (y - (d * slope))), SeqScale_point(scale, (self.x + d), (y + (d * slope))), SeqColor_marker(), 5);
Ctx_seqLine(inner, SeqScale_point(scale, (y - (d * slope)), (self.x - d)), SeqScale_point(scale, (y + (d * slope)), (self.x + d)), SeqColor_marker(), 5);
Ctx_seqLine(context, SeqScale_point(scale, self.x, y), SeqScale_point(scale, y, self.x), rt.color.secondary, 1, true);
Ctx_seqDot(context, SeqScale_point(scale, self.x, y), SeqColor_point(), 6);
Ctx_seqDot(context, SeqScale_point(scale, y, self.x), SeqColor_good(), 6);
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = DrvMirrorVisual_box(self, (isExp ? "\\(e^x\\)" : "\\(x^2\\)"), rt.seqNumber(slope, 2), SeqColor_point());
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.label("·"), rt.appFont(18, "bold")), rt.color.secondary);
let $__builder2 = DrvMirrorVisual_box(self, (isExp ? "\\(\\ln x\\)" : "\\(\\sqrt{x}\\)"), (isFlat ? rt.text("senkrecht", "vertical") : rt.seqNumber((1 / slope), 2)), SeqColor_good());
let $__builder3 = rt.v.frame(rt.v.color(rt.v.font(rt.v.label((isFlat ? "" : "= 1")), rt.appFont(20, "display")), rt.color.ink), 40, undefined, rt.al.leading);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
}));
let $__builder3$2 = SeqSlider(rt.text("Stelle auf der blauen Kurve", "Position on the blue curve"), rt.seqNumber(self.x, 1), rt.binding(self, "x"), (isExp ? new rt.Range((-1.5), 1.2, true) : new rt.Range(0, 1.8, true)), 0.1);
let $__builder4 = SeqStatus((isFlat ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), (isFlat ? rt.text("Die waagerechte Tangente wird beim Spiegeln senkrecht. Dort hat die Wurzel keine Ableitung.", "Mirroring turns the horizontal tangent into a vertical one. There the square root has no derivative.") : (isExp ? rt.text("Wird die blaue Steigung größer, wird die grüne kleiner. Ihr Produkt ist immer 1. (Die angezeigten Werte sind gerundet.)", "When the blue slope grows, the green one shrinks. Their product is always 1. (The displayed values are rounded.)") : rt.text("Auch hier ist das Produkt 1. Schiebe jetzt ganz nach links in den Scheitel. Was macht die grüne Tangente?", "Here too the product is 1. Now move all the way left to the vertex. What does the green tangent do?"))));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder4);
})), "selection", self.x);
return $__builder0$3;
}
export function DrvMirrorVisual_box(self, title, value, color) {
return rt.v.background(rt.v.flex(rt.v.vstack(undefined, 3, (() => {
let $__builder0$2 = rt.v.hstack(undefined, 5, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Steigung", "Slope")), rt.appFont(12, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.fixed(rt.v.math(title, 13)), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(value), rt.appFont(18, "bold"))), color);
return rt.v.block($__builder0$2, $__builder1$2);
})), undefined, undefined, Infinity, 54), rt.v.fill(rt.v.rounded(12), rt.alpha(color, 0.1)));
}
