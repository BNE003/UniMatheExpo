// Erzeugt mit `npm run port-visuals` aus LessonStiffOdeVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const StiffComplex = rt.struct("StiffComplex", 'plain', [{ n: "re" }, { n: "im" }]);
export function StiffComplex_size(self) {
return Math.sqrt(((self.re * self.re) + (self.im * self.im)));
}
export function StiffComplex_$17(a, b) {
return StiffComplex((a.re + b.re), (a.im + b.im));
}
export function StiffComplex_$16(a, b) {
let re = ((a.re * b.re) - (a.im * b.im));
let im = ((a.re * b.im) + (a.im * b.re));
return StiffComplex(re, im);
}
export const StiffMethod = rt.enum("StiffMethod", [{ n: "euler", raw: 0 }, { n: "heun", raw: 1 }, { n: "rungeKutta", raw: 2 }, { n: "implicitEuler", raw: 3 }, { n: "trapezoid", raw: 4 }]);
export function StiffMethod_name(self) {
$W2: { const $s1 = self;
if (rt.is($s1, "euler")) {
return "Euler";
break $W2; }
if (rt.is($s1, "heun")) {
return "Heun";
break $W2; }
if (rt.is($s1, "rungeKutta")) {
return "RK4";
break $W2; }
if (rt.is($s1, "implicitEuler")) {
return rt.text("Implizites Euler", "Implicit Euler");
break $W2; }
if (rt.is($s1, "trapezoid")) {
return rt.text("Trapezregel", "Trapezoidal rule");
break $W2; }
}
}
export function StiffMethod_gain(self, z) {
let one = StiffComplex(1, 0);
$W2: { const $s1 = self;
if (rt.is($s1, "euler")) {
return StiffComplex_size(StiffComplex_$17(one, z));
break $W2; }
if (rt.is($s1, "heun")) {
return StiffComplex_size(StiffMethod_taylor(self, z, 2));
break $W2; }
if (rt.is($s1, "rungeKutta")) {
return StiffComplex_size(StiffMethod_taylor(self, z, 4));
break $W2; }
if (rt.is($s1, "implicitEuler")) {
let below = StiffComplex_size(StiffComplex((1 - z.re), (-z.im)));
return ((below < 1e-9) ? 1e9 : (1 / below));
break $W2; }
if (rt.is($s1, "trapezoid")) {
let above = StiffComplex_size(StiffComplex((1 + (z.re / 2)), (z.im / 2)));
let below$2 = StiffComplex_size(StiffComplex((1 - (z.re / 2)), ((-z.im) / 2)));
return ((below$2 < 1e-9) ? 1e9 : (above / below$2));
break $W2; }
}
}
export function StiffMethod_factor(self, z) {
$W2: { const $s1 = self;
if (rt.is($s1, "euler")) {
return (1 + z);
break $W2; }
if (rt.is($s1, "heun")) {
return StiffMethod_taylor(self, StiffComplex(z, 0), 2).re;
break $W2; }
if (rt.is($s1, "rungeKutta")) {
return StiffMethod_taylor(self, StiffComplex(z, 0), 4).re;
break $W2; }
if (rt.is($s1, "implicitEuler")) {
return ((Math.abs((1 - z)) < 1e-9) ? 1e9 : (1 / (1 - z)));
break $W2; }
if (rt.is($s1, "trapezoid")) {
return ((Math.abs((1 - (z / 2))) < 1e-9) ? 1e9 : ((1 + (z / 2)) / (1 - (z / 2))));
break $W2; }
}
}
export function StiffMethod_taylor(self, z, degree) {
let sum = StiffComplex(1, 0);
let term = StiffComplex(1, 0);
$L1: for (const k of rt.iter(new rt.Range(1, Math.max(1, degree), true))) {

term = StiffComplex_$16(term, z);
term = StiffComplex((term.re / k), (term.im / k));
sum = StiffComplex_$17(sum, term);
}
return sum;
}
export const StiffRow = rt.struct("StiffRow", 'view', [{ n: "title" }, { n: "value" }, { n: "dot", d: () => null }], { body: (self) => StiffRow_body(self) });
export function StiffRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 7, (() => {
let $__builder0 = null;
{ let $c1, dot; if (($c1 = self.dot, true) && $c1 != null && (dot = $c1, true)) {
let $__builder1 = rt.v.frame(rt.v.fill(rt.v.circle(), dot), 9, 9);
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
} }
let $__builder3 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary), false, true);
let $__builder4 = rt.v.spacer(8);
let $__builder5 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), rt.color.ink), 1), 0.7);
return rt.v.block($__builder0, $__builder3, $__builder4, $__builder5);
})), "combine");
return $__builder0$2;
}
export function Ctx_stiffCurve(self, points, color, width = 2.5) {
if (!((rt.seq.count(points) > 1))) {
return;
}
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round"));
}
export function Ctx_stiffInside(self, scale, draw) {
let inner = self;
(inner = rt.ctx.clip(inner, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, Math.max(1, (scale.size.width - scale.left)), Math.max(1, ((scale.size.height - scale.bottom) + 4))))));
draw(inner);
}
export function Ctx_stiffTicks(self, scale, values, digits = 0) {
$L1: for (const value of rt.iter(values)) {

Ctx_seqLabel(self, rt.seqNumber(value, digits), rt.point(SeqScale_x_2(scale, value), (scale.size.height - 9)));
}
}
export function stiffClamp(value, limit) {
if (!(Number.isFinite(value))) {
return limit;
}
return Math.min(limit, Math.max((-limit), value));
}
export function stiffPick(list, index) {
return rt.seq.at(list, Math.min(Math.max(index, 0), (rt.seq.count(list) - 1)));
}
export const StiffDogVisual = rt.struct("StiffDogVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "frames", w: 'State', d: () => 0 }], { body: (self) => StiffDogVisual_body(self) });
export const StiffDogVisual_rates = rt.lazy(() => [60, 12, 10, 8]);
export const StiffDogVisual_last = rt.lazy(() => 12);
export function StiffDogVisual_body(self) {
let rate = stiffPick(StiffDogVisual_rates(), self.choice);
let count = Math.min(Math.max(self.frames, 0), StiffDogVisual_last());
let factor = (1 - (20 / rate));
let values = rt.seq.map(new rt.Range(0, count, true), (($0) => (8 * Math.pow(factor, $0))));
let now = rt.seq.at(values, count);
let gone = (Math.abs(now) > 30);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Bilder pro Sekunde", "Frames per second")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips(rt.seq.map(StiffDogVisual_rates(), (($0$2) => ("" + ("\\(") + rt.int($0$2) + ("\\)")))), ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.frames = 0;
}) }));
let $__builder2 = SeqPlot(undefined, rt.text(("" + ("Ort des Hundes nach ") + rt.int(count) + (" Bildern, die Figur steht bei null")), ("" + ("Position of the dog after ") + rt.int(count) + (" frames, the character stands at zero"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.4), 12.4, true), new rt.Range((-34), 34, true), size);
Ctx_seqAxes(context, scale, [0, 4, 8, 12], [(-30), (-15), 0, 15, 30], 0);
Ctx_seqLine(context, SeqScale_point(scale, (-0.4), 0), SeqScale_point(scale, 12.4, 0), SeqColor_good(), 3);
Ctx_seqLabel(context, rt.text("Figur", "Character"), rt.point((size.width - 14), (SeqScale_y_2(scale, 0) + 11)), rt.unit.trailing, SeqColor_good(), 12, true);
let points = rt.seq.map(rt.seq.enumerated(values), (($0$4) => SeqScale_point(scale, $0$4[0], stiffClamp($0$4[1], 60))));
Ctx_stiffInside(context, scale, (($0$5) => Ctx_stiffCurve($0$5, points, rt.alpha(SeqColor_point(), 0.35), 2)));
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(values))) {
if (!(true)) continue; let k = $i1[0]; let value = $i1[1];
let outside = (Math.abs(value) > 33);
let place = SeqScale_point(scale, k, stiffClamp(value, 32));
if (outside) {
Ctx_seqLabel(context, ((value > 0) ? "▲" : "▼"), place, undefined, SeqColor_bad(), 13, true);
} else {
Ctx_seqDot(context, place, ((Math.abs(value) > 8.01) ? SeqColor_bad() : SeqColor_point()), ((k === count) ? 6 : 4.5), (k === count));
}
}
}));
let $__builder3 = StiffRow(((count === 0) ? rt.text("Start: Ort des Hundes", "Start: position of the dog") : ((count === 1) ? rt.text("Ort nach 1 Bild", "Position after 1 frame") : rt.text(("" + ("Ort nach ") + rt.int(count) + (" Bildern")), ("" + ("Position after ") + rt.int(count) + (" frames"))))), (rt.seqNumber(now, ((Math.abs(now) < 100) ? 2 : 0)) + " m"), (gone ? SeqColor_bad() : SeqColor_point()));
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Nächstes Bild", "Next frame"), "forward.frame.fill", (count < StiffDogVisual_last()), (() => self.frames = Math.min((count + 1), StiffDogVisual_last())));
let $__builder1$2 = null;
if ((count > 0)) {
let $__builder2$2 = SeqResetButton((() => self.frames = 0));
let $__builder3$2 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3$2);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder5 = SeqStatus(((count < 4) ? SeqStatus_Mood.neutral : ((rate > 10) ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), StiffDogVisual_message(self, rate, count, gone));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "light", self.frames);
return $__builder0$3;
}
export function StiffDogVisual_message(self, rate, count, gone) {
if ((count < 4)) {
return rt.text(("" + ("Tippe weiter. Kommt der Hund bei ") + rt.int(rate) + (" Bildern pro Sekunde an?")), ("" + ("Keep tapping. Does the dog arrive at ") + rt.int(rate) + (" frames per second?")));
}
$W2: { const $s1 = rate;
if (rt.eq(60, $s1)) {
return rt.text("Er trottet heran und bleibt stehen. So soll es sein.", "He trots up and stops. That is how it should be.");
break $W2; }
if (rt.eq(12, $s1)) {
return rt.text("Er läuft jedes Mal vorbei, aber immer weniger weit. Am Ende steht er neben der Figur.", "He overshoots every time, but less and less. In the end he stands next to the character.");
break $W2; }
if (rt.eq(10, $s1)) {
return rt.text("Er springt für immer zwischen 8 und −8 hin und her.", "He jumps between 8 and −8 forever.");
break $W2; }
{
return (gone ? rt.text("Weg ist er. Jeder Sprung ist anderthalbmal so weit wie der vorige.", "He is gone. Every jump is one and a half times as long as the last one.") : rt.text("Er landet jedes Mal weiter weg als vorher. Tippe weiter.", "He lands farther away every time. Keep tapping."));
break $W2; }
}
}
export const StiffCurveVisual = rt.struct("StiffCurveVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => (-0.5) }], { body: (self) => StiffCurveVisual_body(self) });
export const StiffCurveVisual_methods = rt.lazy(() => [StiffMethod.euler, StiffMethod.heun, StiffMethod.rungeKutta]);
export const StiffCurveVisual_xs = rt.lazy(() => rt.seq.map(new rt.Range(0, 100, true), (($0) => ((-4.5) + ($0 * 0.05)))));
export function StiffCurveVisual_body(self) {
let method = stiffPick(StiffCurveVisual_methods(), self.choice);
let z = self.position;
let factor = StiffMethod_factor(method, z);
let outside = (Math.abs(factor) > (1 + 1e-9));
let curve = rt.seq.map(StiffCurveVisual_xs(), (($0) => [$0, StiffMethod_factor(method, $0)]));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(StiffCurveVisual_methods(), (() => { let $kp$ = (($k1) => StiffMethod_name($k1)); return (($0$2) => rt.kp($kp$, $0$2)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Faktor R von z für ") + StiffMethod_name(method) + (", dazu die richtige Kurve e hoch z")), ("" + ("Factor R of z for ") + StiffMethod_name(method) + (" and the exact curve e to the z"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-4.5), 0.5, true), new rt.Range((-2.3), 2.3, true), size);
let band = rt.rect(scale.left, SeqScale_y_2(scale, 1), (size.width - scale.left), (SeqScale_y_2(scale, (-1)) - SeqScale_y_2(scale, 1)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), band), rt.alpha(SeqColor_good(), 0.14));
Ctx_seqAxes(context, scale, [], [(-2), (-1), 0, 1, 2], 0);
Ctx_stiffTicks(context, scale, [(-4), (-3), (-2), (-1), 0]);
Ctx_stiffInside(context, scale, ((inner) => {
Ctx_stiffCurve(inner, rt.seq.map(StiffCurveVisual_xs(), (($0$3) => SeqScale_point(scale, $0$3, Math.exp($0$3)))), SeqColor_good(), 2.5);
Ctx_stiffCurve(inner, rt.seq.map(curve, (($0$4) => SeqScale_point(scale, $0$4[0], stiffClamp($0$4[1], 8)))), SeqColor_point(), 3);
Ctx_seqLine(inner, rt.point(SeqScale_x_2(scale, z), 0), rt.point(SeqScale_x_2(scale, z), (size.height - 20)), SeqColor_marker(), 3);
if ((Math.abs(factor) < 2.3)) {
Ctx_seqDot(inner, SeqScale_point(scale, z, factor), (outside ? SeqColor_bad() : SeqColor_point()), 6, true);
}
}));
}));
let $__builder2 = StiffRow(rt.text(("" + StiffMethod_name(method) + (": Faktor R(z)")), ("" + StiffMethod_name(method) + (": factor R(z)"))), rt.seqNumber(factor, 3), (outside ? SeqColor_bad() : SeqColor_point()));
let $__builder3 = StiffRow(rt.text("Richtig wäre e hoch z", "Exact: e to the z"), rt.seqNumber(Math.exp(z), 3), SeqColor_good());
let $__builder4 = SeqSlider("z = h · λ", rt.seqNumber(z, 2), rt.binding(self, "position"), new rt.Range((-4.5), 0, true), 0.05);
let $__builder5 = SeqStatus((outside ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), (outside ? rt.text("Der Faktor liegt außerhalb von −1 bis 1. Die Näherung wächst, obwohl die Lösung abklingt.", "The factor lies outside −1 to 1. The approximation grows although the solution decays.") : ((factor < 0) ? rt.text("Im grünen Streifen, aber negativ: Die Näherung klingt ab und wechselt dabei das Vorzeichen.", "Inside the green strip but negative: the approximation decays while changing its sign.") : rt.text("Im grünen Streifen. Schiebe weiter nach links: Wann verlässt die blaue Kurve ihn?", "Inside the green strip. Keep moving left: when does the blue curve leave it?"))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "warning", outside, ((_u, now) => now));
return $__builder0$2;
}
export const StiffRegions_Strip = rt.struct("StiffRegions_Strip", 'plain', [{ n: "x" }, { n: "low" }, { n: "high" }]);
export const StiffRegions_step = rt.lazy(() => 0.03);
export const StiffRegions_strips = rt.lazy(() => rt.seq.map(StiffMethod.allCases, ((method) => {
let list = [];
$L1: for (const column of rt.iter(new rt.Range(0, 240, true))) {

let x = ((-4.5) + (column * StiffRegions_step()));
let start = null;
$L2: for (const row of rt.iter(new rt.Range(0, 125, true))) {

let y = (row * StiffRegions_step());
let inside = ((row < 125) && (StiffMethod_gain(method, StiffComplex(x, y)) <= (1 + 1e-9)));
if (inside) {
if (rt.eq(start, null)) {
start = y;
}
} else { let $c3, low; if (($c3 = start, true) && $c3 != null && (low = $c3, true)) {
(list = rt.seq.append(list, StiffRegions_Strip(x, low, y)));
start = null;
} }
}
}
return list;
})));
export const StiffPlane = rt.struct("StiffPlane", 'view', [{ n: "methods" }, { n: "choice", w: 'State' }, { n: "problem", w: 'State' }, { n: "ticks", w: 'State' }], { body: (self) => StiffPlane_body(self) });
export const StiffPlane_Problem = rt.struct("StiffPlane_Problem", 'plain', [{ n: "title" }, { n: "values" }, { n: "step" }, { n: "count" }, { n: "digits" }]);
export const StiffPlane_problems = rt.lazy(() => [StiffPlane_Problem("\\(-1,\\ -20\\)", [StiffComplex((-1), 0), StiffComplex((-20), 0)], 0.01, 21, 2), StiffPlane_Problem("\\(-3 \\pm 4i\\)", [StiffComplex((-3), 4), StiffComplex((-3), (-4))], 0.01, 70, 2), StiffPlane_Problem("\\(\\pm i\\)", [StiffComplex(0, 1), StiffComplex(0, (-1))], 0.1, 29, 1)]);
export function StiffPlane_body(self) {
let method = stiffPick(self.methods, self.choice);
let current = stiffPick(StiffPlane_problems(), self.problem);
let h = (Math.min(Math.max(self.ticks, 1), current.count) * current.step);
let points = rt.seq.map(current.values, (($0) => StiffComplex(($0.re * h), ($0.im * h))));
let gains = rt.seq.map(points, (($0$2) => StiffMethod_gain(method, $0$2)));
let worst = (rt.seq.max(gains) ?? 0);
let stable = (worst <= (1 + 1e-9));
let strips = rt.seq.at(StiffRegions_strips(), method.raw);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(self.methods, (() => { let $kp$ = (($k1) => StiffMethod_name($k1)); return (($0$3) => rt.kp($kp$, $0$3)); })()), rt.binding(self, "choice"));
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(rt.text("Eigenwerte λ", "Eigenvalues λ")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder2 = SeqChips(rt.seq.map(StiffPlane_problems(), (() => { let $kp$$2 = (($k2) => $k2.title); return (($0$4) => rt.kp($kp$$2, $0$4)); })()), ({ get: (() => self.problem), set: (($0$5) => {
self.problem = $0$5;
self.ticks = 1;
}) }));
let $__builder3 = SeqPlot(270, rt.text(("" + ("Stabilitätsgebiet von ") + StiffMethod_name(method) + (" mit den Punkten h mal Lambda")), ("" + ("Stability region of ") + StiffMethod_name(method) + (" with the points h times lambda"))), ((context, size) => {
let left = 34;
let unit = (Math.max(1, ((size.width - left) - 12)) / 7);
let half = (Math.max(1, (size.height - 32)) / (2 * unit));
let scale = SeqScale(new rt.Range((-4.4), 2.6, true), new rt.Range((-half), half, true), size);
Ctx_stiffInside(context, scale, ((inner) => {
let area = rt.paths.empty();
let width = ((StiffRegions_step() * unit) + 0.6);
$L3: for (const strip of rt.iter(strips)) {

let x = SeqScale_x_2(scale, strip.x);
let above = SeqScale_y_2(scale, strip.high); let below = SeqScale_y_2(scale, strip.low);
(area = rt.paths.rect(area, rt.rect(x, above, width, (below - above))));
let mirrorTop = SeqScale_y_2(scale, (-strip.low)); let mirrorBottom = SeqScale_y_2(scale, (-strip.high));
(area = rt.paths.rect(area, rt.rect(x, mirrorTop, width, (mirrorBottom - mirrorTop))));
}
rt.ctx.fill(inner, area, rt.alpha(SeqColor_good(), 0.28));
}));
Ctx_seqLine(context, SeqScale_point(scale, (-4.4), 0), SeqScale_point(scale, 2.6, 0), rt.color.tertiary, 1);
Ctx_seqLine(context, SeqScale_point(scale, 0, (-half)), SeqScale_point(scale, 0, half), rt.color.tertiary, 1);
Ctx_stiffTicks(context, scale, [(-4), (-3), (-2), (-1), 0, 1, 2]);
$L4: for (const value of rt.iter([(-2.0), 2.0])) {

Ctx_seqLabel(context, ((value > 0) ? "2i" : "−2i"), rt.point((scale.left - 6), SeqScale_y_2(scale, value)), rt.unit.trailing);
}
$L6: for (const $i5 of rt.iter(rt.seq.enumerated(points))) {
if (!(true)) continue; let index = $i5[0]; let point = $i5[1];
let good = (rt.seq.at(gains, index) <= (1 + 1e-9));
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, point.re, point.im), SeqColor_marker(), 2);
Ctx_seqDot(context, SeqScale_point(scale, point.re, point.im), (good ? SeqColor_point() : SeqColor_bad()), 5.5, (!good));
}
}));
let $__builder4 = StiffRow(rt.text("Größter Faktor |R(hλ)|", "Largest factor |R(hλ)|"), rt.seqNumber(worst, ((Math.abs((worst - 1)) < 0.005) ? 5 : 2)), (stable ? SeqColor_point() : SeqColor_bad()));
let $__builder5 = SeqSlider(rt.text("Schrittweite h", "Step size h"), rt.seqNumber(h, current.digits, true), rt.binding(self, "ticks"), new rt.Range(1, current.count, true));
let $__builder6 = SeqStatus((stable ? SeqStatus_Mood.good : SeqStatus_Mood.bad), StiffPlane_message(self, method, self.problem, stable, worst));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "selection", stable);
return $__builder0$2;
}
export function StiffPlane_message(self, method, problem, stable, worst) {
if (stable) {
if ((worst > (1 - 1e-9))) {
return rt.text("Genau auf dem Rand: Dieser Anteil wächst nicht, er klingt aber auch nicht ab.", "Exactly on the boundary: this part does not grow, but it does not decay either.");
}
return ((rt.eq(method, StiffMethod.implicitEuler) || rt.eq(method, StiffMethod.trapezoid)) ? rt.text("Alle Punkte liegen im grünen Gebiet. Schaffst du es, einen herauszuschieben?", "All points lie in the green region. Can you push one of them out?") : rt.text("Alle Punkte liegen im grünen Gebiet. Wie weit kannst du h noch vergrößern?", "All points lie in the green region. How much larger can you make h?"));
}
if (((problem === 2) && (rt.eq(method, StiffMethod.euler) || rt.eq(method, StiffMethod.heun)))) {
return rt.text("Draußen, und zwar bei jedem h > 0. Eine kleinere Schrittweite macht den Fehler nur langsamer.", "Outside, and that for every h > 0. A smaller step size only slows the error down.");
}
return rt.text("Mindestens ein Punkt liegt draußen. Dieser Anteil wächst bei jedem Schritt.", "At least one point lies outside. This part grows with every step.");
}
export const StiffRegionVisual = rt.struct("StiffRegionVisual", 'view', [{ n: "choice", d: () => 0 }, { n: "problem", d: () => 0 }, { n: "ticks", d: () => 3.0 }], { body: (self) => StiffRegionVisual_body(self) });
export function StiffRegionVisual_body(self) {
let $__builder0 = StiffPlane([StiffMethod.euler, StiffMethod.heun, StiffMethod.rungeKutta], self.choice, self.problem, self.ticks);
return $__builder0;
}
export const StiffHalfplaneVisual = rt.struct("StiffHalfplaneVisual", 'view', [{ n: "choice", d: () => 0 }, { n: "problem", d: () => 0 }, { n: "ticks", d: () => 3.0 }], { body: (self) => StiffHalfplaneVisual_body(self) });
export function StiffHalfplaneVisual_body(self) {
let $__builder0 = StiffPlane([StiffMethod.implicitEuler, StiffMethod.trapezoid], self.choice, self.problem, self.ticks);
return $__builder0;
}
export function stiffUntilLost(values, limit) {
let $c1, first; if (!(($c1 = rt.seq.firstIndexWhere(values, (($0) => (Math.abs($0) > limit))), true) && $c1 != null && (first = $c1, true))) {
return values;
}
return [...rt.iter(rt.seq.at(values, new rt.Range(-Infinity, first, true)))];
}
export const StiffFollowVisual = rt.struct("StiffFollowVisual", 'view', [{ n: "position", w: 'State', d: () => 1.0 }], { body: (self) => StiffFollowVisual_body(self) });
export const StiffFollowVisual_counts = rt.lazy(() => [300, 150, 100, 75, 60, 50, 40, 30, 20, 12]);
export function StiffFollowVisual_track(t) {
return (3 * Math.sin(t));
}
export function StiffFollowVisual_body(self) {
let count = stiffPick(StiffFollowVisual_counts(), Math.trunc(self.position));
let h = (6 / count);
let runs = StiffFollowVisual_simulate(count);
let limit = (count === 60);
let lost = (count < 60);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Weg der Figur und zweier Hunde bei Schrittweite ") + rt.seqNumber(h, 2)), ("" + ("Path of the character and two dogs with step size ") + rt.seqNumber(h, 2))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 6, true), new rt.Range((-6), 6, true), size);
Ctx_seqAxes(context, scale, [0, 2, 4, 6], [(-5), 0, 5], 0);
Ctx_stiffInside(context, scale, ((inner) => {
let path = rt.seq.map(new rt.Range(0, 120, true), (($0) => SeqScale_point(scale, ($0 * 0.05), StiffFollowVisual_track(($0 * 0.05)))));
Ctx_stiffCurve(inner, path, rt.alpha(SeqColor_good(), 0.45), 7);
let early = rt.seq.map(rt.seq.enumerated(stiffUntilLost(runs[0], 7)), (($0$2) => SeqScale_point(scale, ($0$2[0] * h), stiffClamp($0$2[1], 40))));
let late = rt.seq.map(rt.seq.enumerated(runs[1]), (($0$3) => SeqScale_point(scale, ($0$3[0] * h), $0$3[1])));
Ctx_stiffCurve(inner, early, SeqColor_bad(), 2);
Ctx_stiffCurve(inner, late, SeqColor_point(), 2.5);
if ((count <= 40)) {
$L1: for (const point of rt.iter(late)) {

Ctx_seqDot(inner, point, SeqColor_point(), 3.5);
}
}
}));
}));
let $__builder1$2 = rt.v.vstack(0, 5, (() => {
let $__builder0$2 = StiffFollowVisual_legend(self, SeqColor_good(), rt.text("Figur", "Character"));
let $__builder1 = StiffFollowVisual_legend(self, SeqColor_bad(), rt.text("Hund, der am Anfang des Schritts schaut", "Dog that looks at the start of the step"));
let $__builder2 = StiffFollowVisual_legend(self, SeqColor_point(), rt.text("Hund, der ans Ende des Schritts denkt", "Dog that thinks of the end of the step"));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Schrittweite h", "Step size h"), (rt.seqNumber(h, 2, true) + " s"), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(StiffFollowVisual_counts()) - 1), true));
let $__builder3 = SeqStatus(((count === 12) ? SeqStatus_Mood.good : (lost ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), ((count === 12) ? rt.text("Fünfmal so große Schritte, wie der orange Hund verträgt. Der blaue bleibt trotzdem bei der Figur.", "Steps five times as large as the orange dog can take. The blue one still stays with the character.") : (lost ? rt.text("Der orange Hund ist weg. Der blaue bleibt bei der Figur. Geht es auch mit dem größten h?", "The orange dog is gone. The blue one stays with the character. Does it also work with the largest h?") : (limit ? rt.text("Bei h = 0,1 springt der orange Hund ständig um seine Bahn herum. Er kommt nicht mehr zur Ruhe.", "At h = 0.1 the orange dog keeps jumping around his path. He no longer settles.") : rt.text("Beide Hunde bleiben dicht bei der Figur. Vergrößere h.", "Both dogs stay close to the character. Increase h.")))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "warning", lost, ((_u, now) => now));
return $__builder0$3;
}
export function StiffFollowVisual_legend(self, color, text) {
return rt.v.hstack(undefined, 7, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), color), 9, 9);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(13, "medium")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
}));
}
export function StiffFollowVisual_simulate(count) {
let h = (6 / Math.max(1, count));
let early = [2.0]; let late = [2.0];
$L1: for (const k of rt.iter(new rt.Range(0, Math.max(1, count), false))) {

let t = (k * h);
let old = rt.seq.at(early, (rt.seq.count(early) - 1));
(early = rt.seq.append(early, stiffClamp((old - ((20 * h) * (old - StiffFollowVisual_track(t)))), 1e6)));
let sum = (rt.seq.at(late, (rt.seq.count(late) - 1)) + ((20 * h) * StiffFollowVisual_track((t + h))));
(late = rt.seq.append(late, (sum / (1 + (20 * h)))));
}
return [early, late];
}
export const StiffRingingVisual = rt.struct("StiffRingingVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }], { body: (self) => StiffRingingVisual_body(self) });
export const StiffRingingVisual_options = rt.lazy(() => [(-1), (-2), (-4), (-10), (-40), (-100)]);
export function StiffRingingVisual_body(self) {
let z = stiffPick(StiffRingingVisual_options(), Math.trunc(self.position));
let euler = StiffMethod_factor(StiffMethod.implicitEuler, z);
let trapezoid = StiffMethod_factor(StiffMethod.trapezoid, z);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Zehn Schritte mit implizitem Euler und Trapezregel für z gleich ") + rt.seqNumber(z, 0)), ("" + ("Ten steps of implicit Euler and the trapezoidal rule for z equal to ") + rt.seqNumber(z, 0))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.3), 10.3, true), new rt.Range((-1.15), 1.15, true), size);
Ctx_seqAxes(context, scale, [0, 2, 4, 6, 8, 10], [(-1), 0, 1], 0);
let exact = rt.seq.map(new rt.Range(0, 100, true), (($0) => SeqScale_point(scale, ($0 * 0.1), Math.exp(((z * $0) * 0.1)))));
Ctx_stiffCurve(context, exact, rt.alpha(SeqColor_good(), 0.6), 6);
$L2: for (const $i1 of rt.iter([[trapezoid, SeqColor_bad()], [euler, SeqColor_point()]])) {
if (!(true)) continue; let factor = $i1[0]; let color = $i1[1];
let points = rt.seq.map(new rt.Range(0, 10, true), (($0$2) => SeqScale_point(scale, $0$2, Math.pow(factor, $0$2))));
Ctx_stiffCurve(context, points, rt.alpha(color, 0.5), 1.5);
$L3: for (const point of rt.iter(points)) {

Ctx_seqDot(context, point, color, 4.5);
}
}
}));
let $__builder1 = StiffRow(rt.text("Implizites Euler, Faktor", "Implicit Euler, factor"), rt.seqNumber(euler, 3), SeqColor_point());
let $__builder2 = StiffRow(rt.text("Trapezregel, Faktor", "Trapezoidal rule, factor"), rt.seqNumber(trapezoid, 3), SeqColor_bad());
let $__builder3 = StiffRow(rt.text("Exakte Lösung, Faktor", "Exact solution, factor"), ((z < (-8)) ? "≈ 0" : rt.seqNumber(Math.exp(z), 3)), SeqColor_good());
let $__builder4 = SeqSlider("z = h · λ", rt.seqNumber(z, 0), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(StiffRingingVisual_options()) - 1), true));
let $__builder5 = SeqStatus(((z < (-8)) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((z < (-8)) ? rt.text("Der schnelle Anteil müsste nach einem Schritt weg sein. Die Trapezregel lässt ihn lange nachzittern.", "The fast part should be gone after one step. The trapezoidal rule keeps it ringing for a long time.") : ((z < (-2)) ? rt.text("Der Faktor der Trapezregel ist jetzt negativ. Schiebe weiter.", "The factor of the trapezoidal rule is negative now. Keep going.") : rt.text("Hier liegen beide Verfahren vernünftig. Was passiert, wenn der Anteil viel schneller wird?", "Both methods behave well here. What happens when the part gets much faster?"))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
export const StiffCostVisual = rt.struct("StiffCostVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }], { body: (self) => StiffCostVisual_body(self) });
export const StiffCostVisual_sizes = rt.lazy(() => [2, 5, 10, 20, 50, 100, 1000, 10000, 1000000]);
export function StiffCostVisual_body(self) {
let size = stiffPick(StiffCostVisual_sizes(), Math.trunc(self.position));
let forced = (5 * size);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.background(rt.v.padAll(rt.v.vstack(0, 10, (() => {
let $__builder0 = StiffCostVisual_bar(self, rt.text("Genauigkeit verlangt (h = 0,1)", "Accuracy demands (h = 0.1)"), 100, SeqColor_point());
let $__builder1 = StiffCostVisual_bar(self, rt.text("Stabilität von Euler verlangt", "Stability of Euler demands"), forced, ((forced > 100) ? SeqColor_bad() : rt.color.tertiary));
let $__builder2 = StiffCostVisual_bar(self, rt.text("Stabilität implizit verlangt", "Implicit stability demands"), 0, SeqColor_good());
return rt.v.block($__builder0, $__builder1, $__builder2);
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder1$2 = SeqSlider(rt.text("Schneller Eigenwert λ", "Fast eigenvalue λ"), rt.seqNumber((-size), 0), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(StiffCostVisual_sizes()) - 1), true));
let $__builder2$2 = SeqStatus(((forced > 100) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((forced > 100) ? rt.text(("" + ("Euler muss ") + rt.seqNumber(forced, 0) + (" Schritte machen, obwohl 100 für die Genauigkeit reichen würden.")), ("" + ("Euler has to take ") + rt.seqNumber(forced, 0) + (" steps although 100 would be enough for accuracy."))) : ((forced > 99) ? rt.text("Genau hier kippt es: Ab jetzt bestimmt die Stabilität die Schrittweite.", "This is the tipping point: from here on stability dictates the step size.") : rt.text("Noch bestimmt die Genauigkeit. Mache den schnellen Eigenwert größer.", "Accuracy still decides. Make the fast eigenvalue larger."))));
let $__builder3 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text("Zehnmal so viele Schritte machen den Balken immer um dasselbe Stück länger.", "Ten times as many steps always make the bar longer by the same amount.")), rt.appFont(13)), rt.color.secondary), false, true);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3);
})), "selection", self.position);
return $__builder0$3;
}
export function StiffCostVisual_bar(self, title, steps, color) {
return rt.v.a11yChildren(rt.v.vstack(0, 4, (() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(((steps < 1) ? rt.text("nichts", "nothing") : (rt.seqNumber(steps, 0) + rt.text(" Schritte", " steps")))), rt.appFont(13, "bold"))), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$3 = rt.v.frame(rt.v.fill(rt.v.rounded(6), color), Math.max(4, (geo.size.width * ((steps < 1) ? 0 : (Math.log10(steps) / 6.8)))));
return $__builder0$3;
})), undefined, 20);
return rt.v.block($__builder0$2, $__builder1$2);
})), "combine");
}
export const StiffAdamsVisual = rt.struct("StiffAdamsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 1.0 }], { body: (self) => StiffAdamsVisual_body(self) });
export const StiffAdamsVisual_widths = rt.lazy(() => [2, 1, 0.5, 0.25]);
export function StiffAdamsVisual_slope(t) {
return (4 * Math.exp(((-t) / 2)));
}
export function StiffAdamsVisual_body(self) {
let method = Math.min(Math.max(self.choice, 0), 2);
let h = stiffPick(StiffAdamsVisual_widths(), Math.trunc(self.position));
let now = StiffAdamsVisual_slope(2); let before = StiffAdamsVisual_slope((2 - h)); let after = StiffAdamsVisual_slope((2 + h));
let end = ((method === 0) ? now : ((method === 1) ? ((2 * now) - before) : after));
let guess = ((h * (now + end)) / 2);
let exact = (8 * (Math.exp((-1)) - Math.exp(((-(2 + h)) / 2))));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["Euler", "AB2", rt.text("Trapezregel", "Trapezoidal rule")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(220, rt.text("Kurve der Steigungen und Fläche über dem nächsten Schritt", "Curve of slopes and area over the next step"), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 4.2, true), new rt.Range((-1.4), 4.3, true), size);
Ctx_seqAxes(context, scale, [], [0, 2, 4], 0);
let area = rt.paths.empty();
(area = rt.paths.lines(area, [SeqScale_point(scale, 2, 0), SeqScale_point(scale, 2, now), SeqScale_point(scale, (2 + h), end), SeqScale_point(scale, (2 + h), 0)]));
(area = rt.paths.close(area));
rt.ctx.fill(context, area, rt.alpha(SeqColor_point(), 0.22));
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 4.2, 0), rt.color.tertiary, 1);
Ctx_stiffCurve(context, rt.seq.map(new rt.Range(0, 84, true), (($0) => SeqScale_point(scale, ($0 * 0.05), StiffAdamsVisual_slope(($0 * 0.05))))), SeqColor_good(), 3);
let from = ((method === 1) ? SeqScale_point(scale, (2 - h), before) : SeqScale_point(scale, 2, now));
Ctx_seqLine(context, from, SeqScale_point(scale, (2 + h), end), SeqColor_point(), 2.5);
$L1: for (const t of rt.iter([2, (2 + h)])) {

Ctx_seqLine(context, SeqScale_point(scale, t, 0), rt.point(SeqScale_x_2(scale, t), (size.height - 18)), rt.color.tertiary, 1, true);
}
Ctx_seqDot(context, SeqScale_point(scale, 2, now), SeqColor_marker(), 5.5);
if ((method === 1)) {
Ctx_seqDot(context, SeqScale_point(scale, (2 - h), before), SeqColor_marker(), 5.5);
}
if ((method === 2)) {
Ctx_seqDot(context, SeqScale_point(scale, (2 + h), after), SeqColor_marker(), 5.5);
}
Ctx_seqLabel(context, rt.text("jetzt", "now"), rt.point((SeqScale_x_2(scale, 2) - 4), (size.height - 9)), ((h < 0.6) ? rt.unit.trailing : rt.unit.center));
Ctx_seqLabel(context, rt.text("jetzt + h", "now + h"), rt.point((SeqScale_x_2(scale, (2 + h)) + ((h < 0.6) ? 2 : 0)), (size.height - 9)), ((h < 0.6) ? rt.unit.leading : ((h > 1.5) ? rt.unit.trailing : rt.unit.center)));
}));
let $__builder2 = StiffRow(rt.text("Blaue Fläche", "Blue area"), rt.seqNumber(guess, 4, true), SeqColor_point());
let $__builder3 = StiffRow(rt.text("Fläche unter der grünen Kurve", "Area under the green curve"), rt.seqNumber(exact, 4, true), SeqColor_good());
let $__builder4 = StiffRow(rt.text("Fehler", "Error"), rt.seqNumber(Math.abs((guess - exact)), 4, true), SeqColor_bad());
let $__builder5 = SeqSlider(rt.text("Schrittweite h", "Step size h"), rt.seqNumber(h, 2), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(StiffAdamsVisual_widths()) - 1), true));
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, StiffAdamsVisual_message(self, method));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
}));
return $__builder0$2;
}
export function StiffAdamsVisual_message(self, method) {
$W2: { const $s1 = method;
if (rt.eq(0, $s1)) {
return rt.text("Euler tut so, als bliebe die Steigung von jetzt gleich. Halbiere h: Der Fehler wird ungefähr ein Viertel.", "Euler pretends that the current slope stays the same. Halve h: the error drops to about a quarter.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("AB2 verlängert die Gerade durch die letzten zwei Steigungen. Bei kleinem h drückt Halbieren den Fehler etwa auf ein Achtel.", "AB2 extends the line through the last two slopes. For small h, halving pushes the error down to about an eighth.");
break $W2; }
{
return rt.text("Die Trapezregel benutzt die Steigung am Ende. Die kennt man vorher nicht, deshalb ist sie implizit.", "The trapezoidal rule uses the slope at the end. It is not known beforehand, so the method is implicit.");
break $W2; }
}
}
export const StiffRootsVisual = rt.struct("StiffRootsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }], { body: (self) => StiffRootsVisual_body(self) });
export const StiffRootsVisual_counts = rt.lazy(() => [5, 10, 20]);
export function StiffRootsVisual_body(self) {
let count = stiffPick(StiffRootsVisual_counts(), self.choice);
let h = (1 / count);
let runs = StiffRootsVisual_simulate(count);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(h = 0{,}2\\)", "\\(h = 0{,}1\\)", "\\(h = 0{,}05\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Zwei Mehrschrittverfahren mit ") + rt.int(count) + (" Schritten bis zur Zeit eins")), ("" + ("Two multistep methods with ") + rt.int(count) + (" steps up to time one"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1.03, true), new rt.Range((-0.6), 1.6, true), size);
Ctx_seqAxes(context, scale, [], [(-0.5), 0, 0.5, 1, 1.5], 1);
Ctx_stiffTicks(context, scale, [0, 0.5, 1], 1);
Ctx_stiffCurve(context, rt.seq.map(new rt.Range(0, 50, true), (($0) => SeqScale_point(scale, ($0 * 0.02), Math.exp(((-$0) * 0.02))))), rt.alpha(SeqColor_good(), 0.5), 6);
Ctx_stiffInside(context, scale, ((inner) => {
let bad = rt.seq.map(rt.seq.enumerated(stiffUntilLost(runs[1], 3)), (($0$2) => SeqScale_point(scale, ($0$2[0] * h), stiffClamp($0$2[1], 6))));
let good = rt.seq.map(rt.seq.enumerated(runs[0]), (($0$3) => SeqScale_point(scale, ($0$3[0] * h), $0$3[1])));
Ctx_stiffCurve(inner, bad, rt.alpha(SeqColor_bad(), 0.7), 2);
$L1: for (const point of rt.iter(bad)) {

Ctx_seqDot(inner, point, SeqColor_bad(), 4.5);
}
$L2: for (const point$2 of rt.iter(good)) {

Ctx_seqDot(inner, point$2, SeqColor_point(), 4);
}
}));
}));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Wert bei t = 1", "Value at t = 1")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder3 = StiffRow(rt.text("exakt", "exact"), rt.seqNumber(Math.exp((-1)), 4), SeqColor_good());
let $__builder4 = StiffRow(rt.text("AB2, Ordnung 2", "AB2, order 2"), rt.seqNumber(rt.seq.at(runs[0], count), 4), SeqColor_point());
let $__builder5 = StiffRow(rt.text("neues Verfahren, Ordnung 3", "new method, order 3"), rt.seqNumber(rt.seq.at(runs[1], count), ((count === 20) ? 0 : 4)), SeqColor_bad());
let $__builder6 = SeqStatus(((count === 5) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad), ((count === 5) ? rt.text("Mit fünf Schritten liegen beide ungefähr richtig. Wird es mit kleinerem h besser?", "With five steps both are roughly right. Does a smaller h improve things?") : ((count === 10) ? rt.text("AB2 wird genauer. Das neue Verfahren reißt gegen Ende aus.", "AB2 gets more accurate. The new method breaks away towards the end.") : rt.text("Noch kleineres h, und das neue Verfahren landet unter minus vier Millionen.", "An even smaller h, and the new method ends up below minus four million."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "selection", self.choice);
return $__builder0$2;
}
export function StiffRootsVisual_simulate(count) {
let h = (1 / Math.max(1, count));
let second = [1.0, Math.exp((-h))]; let third = [1.0, Math.exp((-h))];
$L1: for (const k of rt.iter(new rt.Range(1, Math.max(2, count), false))) {

let a = rt.seq.at(second, k); let b = rt.seq.at(second, (k - 1));
(second = rt.seq.append(second, (a - ((h / 2) * ((3 * a) - b)))));
let c = rt.seq.at(third, k); let d = rt.seq.at(third, (k - 1));
let slopes = ((-h) * ((4 * c) + (2 * d)));
(third = rt.seq.append(third, ((((-4) * c) + (5 * d)) + slopes)));
}
return [second, third];
}
