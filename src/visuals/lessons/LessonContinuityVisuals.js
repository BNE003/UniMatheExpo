// Erzeugt mit `npm run port-visuals` aus LessonContinuityVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const ContWeather = rt.enum("ContWeather", [{ n: "calm", raw: 0 }, { n: "lively", raw: 1 }, { n: "jump", raw: 2 }]);
export function ContWeather_temperature(self, degrees) {
let x = (degrees % 360);
function s(factor, shift) {
return Math.sin((((factor * (x - shift)) * Math.PI) / 180));
}
$W2: { const $s1 = self;
if (rt.is($s1, "calm")) {
return (((26 + (3 * s(1, 50))) + (1.2 * s(3, 50))) + (1.5 * s(2, 5)));
break $W2; }
if (rt.is($s1, "lively")) {
return (((25 + (1.545085 * s(1, 30))) + (2.5 * s(3, 30))) + s(2, 0));
break $W2; }
if (rt.is($s1, "jump")) {
return ((x < 180) ? 24 : 30);
break $W2; }
}
}
export function ContWeather_difference(self, degrees) {
return (ContWeather_temperature(self, degrees) - ContWeather_temperature(self, (degrees + 180)));
}
export function Ctx_contHole(self, point, color, radius = 5) {
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - radius), (point.y - radius), (2 * radius), (2 * radius)));
rt.ctx.fill(self, circle, rt.color.card);
rt.ctx.stroke(self, circle, color, 2.5);
}
export function Ctx_contCurve(self, scale, a, b, samples = 160, color = rt.color.seq_point, width = 3, f) {
if (!((b > a))) {
return;
}
let span = (scale.y.upperBound - scale.y.lowerBound);
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, samples, true), ((k) => {
let x = (a + (((b - a) * k) / samples));
return SeqScale_point(scale, x, Math.min((scale.y.upperBound + span), Math.max((scale.y.lowerBound - span), f(x))));
}))));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round"));
}
export function Ctx_contTicks(self, scale, values, digits = 2) {
$L1: for (const value of rt.iter(values)) {

Ctx_seqLabel(self, rt.seqNumber(value, digits), rt.point(SeqScale_x_2(scale, value), (scale.size.height - 9)));
}
}
export const ContEquatorVisual = rt.struct("ContEquatorVisual", 'view', [{ n: "angle", w: 'State', d: () => 0.0 }], { body: (self) => ContEquatorVisual_body(self) });
export function ContEquatorVisual_color(self, temperature) {
let t = Math.min(1, Math.max(0, ((temperature - 21) / 10)));
let stops = [[64, 133, 244], [250, 226, 150], [240, 120, 50]];
let k = ((t < 0.5) ? 0 : 1); let u = ((t * 2) - k);
function mix(a, b) {
return ((a + ((b - a) * u)) / 255);
}
return rt.rgb(mix(rt.seq.at(stops, k)[0], rt.seq.at(stops, (k + 1))[0]), mix(rt.seq.at(stops, k)[1], rt.seq.at(stops, (k + 1))[1]), mix(rt.seq.at(stops, k)[2], rt.seq.at(stops, (k + 1))[2]));
}
export function ContEquatorVisual_body(self) {
let weather = ContWeather.calm;
let a = ContWeather_temperature(weather, self.angle); let b = ContWeather_temperature(weather, (self.angle + 180));
let found = (Math.abs((a - b)) < 0.05);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text("Äquator als Kreis mit zwei gegenüberliegenden Orten A und B", "Equator as a circle with two opposite places A and B"), ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2)); let radius = 84;
function place(degrees, r) {
return rt.point((center.x + (r * Math.cos(((degrees * Math.PI) / 180)))), (center.y - (r * Math.sin(((degrees * Math.PI) / 180)))));
}
$L1: for (const k of rt.iter(rt.seq.stride(0.0, 360, 4, false))) {

let arc = rt.paths.empty();
(arc = rt.paths.move(arc, place(k, radius)));
(arc = rt.paths.line(arc, place((k + 4.5), radius)));
rt.ctx.stroke(context, arc, ContEquatorVisual_color(self, ContWeather_temperature(weather, k)), 16);
}
let line = (found ? SeqColor_good() : rt.color.secondary);
Ctx_seqLine(context, place(self.angle, radius), place((self.angle + 180), radius), line, (found ? 3.5 : 2), (!found));
$L3: for (const $i2 of rt.iter([["A", self.angle], ["B", (self.angle + 180)]])) {
if (!(true)) continue; let name = $i2[0]; let degrees$2 = $i2[1];
Ctx_seqDot(context, place(degrees$2, radius), (found ? SeqColor_good() : SeqColor_marker()), 11);
Ctx_seqLabel(context, name, place(degrees$2, radius), undefined, (found ? rt.color.white : rt.color.navy), 13, true);
}
Ctx_seqLabel(context, rt.text("kühl", "cool"), rt.point(14, (size.height - 14)), rt.unit.leading, ContEquatorVisual_color(self, 21.5), 12, true);
Ctx_seqLabel(context, rt.text("warm", "warm"), rt.point((size.width - 14), (size.height - 14)), rt.unit.trailing, ContEquatorVisual_color(self, 31), 12, true);
}));
let $__builder1$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = ContEquatorVisual_reading(self, "A", a);
let $__builder1 = rt.v.spacer();
let $__builder2 = ContEquatorVisual_reading(self, "B", b);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Durchmesser drehen", "Turn the diameter"), ("" + rt.int(Math.trunc(self.angle)) + ("°")), rt.binding(self, "angle"), new rt.Range(0, 360, true));
let $__builder3 = SeqStatus((found ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (found ? rt.text("Gefunden: Hier ist es an beiden Orten gleich warm.", "Found: both places are equally warm here.") : ((a > b) ? rt.text(("" + ("A ist um ") + rt.seqNumber((a - b), 1, true) + (" Grad wärmer als B. Drehe weiter.")), ("" + ("A is ") + rt.seqNumber((a - b), 1, true) + (" degrees warmer than B. Keep turning."))) : rt.text(("" + ("A ist um ") + rt.seqNumber((b - a), 1, true) + (" Grad kühler als B. Drehe weiter.")), ("" + ("A is ") + rt.seqNumber((b - a), 1, true) + (" degrees cooler than B. Keep turning."))))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "success", found, ((_u, now) => now));
return $__builder0$3;
}
export function ContEquatorVisual_reading(self, name, value) {
return rt.v.a11yChildren(rt.v.hstack("first", 7, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(name), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text((rt.seqNumber(value, 1, true) + " °C")), rt.appFont(22, "display")), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
export const ContChecksVisual = rt.struct("ContChecksVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => ContChecksVisual_body(self) });
export const ContChecksVisual_distances = rt.lazy(() => [1, 0.7, 0.5, 0.3, 0.2, 0.1, 0.05, 0.01]);
export const ContChecksVisual_Item = rt.struct("ContChecksVisual_Item", 'plain', [{ n: "title" }, { n: "left" }, { n: "right" }, { n: "value" }, { n: "checks" }, { n: "text" }]);
export function ContChecksVisual_items(self) {
return [ContChecksVisual_Item(rt.text("A", "A"), (($0) => ((($0 * $0) / 2) + 0.5)), (($0$2) => ((($0$2 * $0$2) / 2) + 0.5)), 1, [true, true, true], rt.text("Alle drei Prüfungen bestanden: Diese Funktion ist in 1 stetig.", "All three checks passed: this function is continuous at 1.")), ContChecksVisual_Item(rt.text("B", "B"), (($0$3) => ((0.5 * $0$3) + 0.5)), (($0$4) => ((0.5 * $0$4) + 0.5)), null, [false, true, false], rt.text("Ein Loch: Beide Seiten steuern auf 1 zu, aber f(1) gibt es nicht.", "A hole: both sides head for 1, but f(1) does not exist.")), ContChecksVisual_Item(rt.text("C", "C"), (($0$5) => ((0.5 * $0$5) + 0.5)), (($0$6) => ($0$6 + 1)), 2, [true, false, false], rt.text("Ein Sprung: Links geht es gegen 1, rechts gegen 2. Es gibt keinen gemeinsamen Grenzwert.", "A jump: the left side tends to 1, the right side to 2. There is no common limit.")), ContChecksVisual_Item(rt.text("D", "D"), (($0$7) => (1.5 - (0.5 * $0$7))), (($0$8) => (1.5 - (0.5 * $0$8))), 2, [true, true, false], rt.text("Ein versetzter Punkt: Beide Seiten steuern auf 1 zu, aber f(1) = 2.", "A displaced point: both sides head for 1, but f(1) = 2."))];
}
export function ContChecksVisual_body(self) {
let item = rt.seq.at(ContChecksVisual_items(self), self.choice);
let h = rt.seq.at(ContChecksVisual_distances(), Math.trunc(self.position));
let close = (h <= 0.1);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(ContChecksVisual_items(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.position = 0;
}) }));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Graph nahe der Stelle 1 mit zwei Punkten im Abstand ") + rt.seqNumber(h)), ("" + ("Graph near 1 with two points at distance ") + rt.seqNumber(h))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.2), 2.2, true), new rt.Range(0, 3.2, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2], [0, 1, 2, 3], 0);
Ctx_seqLine(context, SeqScale_point(scale, 1, 0), SeqScale_point(scale, 1, 3.2), rt.color.tertiary, 1.5, true);
Ctx_contCurve(context, scale, (-0.2), 1, undefined, undefined, undefined, item.left);
Ctx_contCurve(context, scale, 1, 2.2, undefined, undefined, undefined, item.right);
$L2: for (const end of rt.iter([item.left(1), item.right(1)])) {
 if (!(!rt.eq(item.value, end))) continue;
Ctx_contHole(context, SeqScale_point(scale, 1, end), SeqColor_point());
}
{ let $c3, value; if (($c3 = item.value, true) && $c3 != null && (value = $c3, true)) {
Ctx_seqDot(context, SeqScale_point(scale, 1, value), SeqColor_point(), 6);
} }
$L5: for (const $i4 of rt.iter([[(1 - h), item.left((1 - h))], [(1 + h), item.right((1 + h))]])) {
if (!(true)) continue; let x = $i4[0]; let y = $i4[1];
Ctx_seqDot(context, SeqScale_point(scale, x, y), rt.color.navy, 6.5);
Ctx_seqDot(context, SeqScale_point(scale, x, y), SeqColor_marker(), 5);
}
}));
let $__builder2$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = ContChecksVisual_number(self, rt.text("von links", "from left"), item.left((1 - h)));
let $__builder1$2 = rt.v.spacer();
let $__builder2 = ContChecksVisual_number(self, rt.text("von rechts", "from right"), item.right((1 + h)));
let $__builder3 = rt.v.spacer();
let $__builder4 = ContChecksVisual_number(self, "f(1)", item.value);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3, $__builder4);
}));
let $__builder3$2 = SeqSlider(rt.text("Abstand zu 1", "Distance to 1"), rt.seqNumber(h), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(ContChecksVisual_distances()) - 1), true));
let $__builder4$2 = null;
if (close) {
let $__builder5 = rt.v.vstack(0, 8, (() => {
let $__builder0$3 = ContChecksVisual_check(self, rt.seq.at(item.checks, 0), rt.text("f(1) gibt es", "f(1) exists"));
let $__builder1$3 = ContChecksVisual_check(self, rt.seq.at(item.checks, 1), rt.text("Den Grenzwert gibt es", "The limit exists"));
let $__builder2$3 = ContChecksVisual_check(self, rt.seq.at(item.checks, 2), rt.text("Beide sind gleich", "Both are equal"));
return rt.v.block($__builder0$3, $__builder1$3, $__builder2$3);
}));
let $__builder6 = $__builder5;
$__builder4$2 = rt.v.maybe($__builder6);
} else {
$__builder4$2 = rt.v.maybe(null);
}
let $__builder7 = SeqStatus((close ? ((self.choice === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.bad) : SeqStatus_Mood.neutral), (close ? item.text : rt.text("Verkleinere den Abstand. Auf welche Höhe steuern die gelben Punkte zu, und sitzt dort auch f(1)?", "Shrink the distance. Which height do the yellow points head for, and is f(1) there too?")));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder4$2, $__builder7);
})), "selection", self.position);
return $__builder0$4;
}
export function ContChecksVisual_number(self, title, value) {
return rt.v.a11yChildren(rt.v.vstack(0, 1, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((rt.opt(value, (($0) => rt.seqNumber($0, 3))) ?? rt.text("fehlt", "missing"))), rt.appFont(18, "bold"))), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
export function ContChecksVisual_check(self, passed, text) {
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.icon((passed ? "checkmark.circle.fill" : "xmark.circle.fill")), rt.systemFont(16, "bold")), (passed ? SeqColor_good() : SeqColor_bad()));
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(15, "semibold")), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
})), "ignore"), ((text + ": ") + (passed ? rt.text("ja", "yes") : rt.text("nein", "no"))));
}
export const ContToleranceVisual = rt.struct("ContToleranceVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "tolerance", w: 'State', d: () => 0 }, { n: "delta", w: 'State', d: () => 0.4 }], { body: (self) => ContToleranceVisual_body(self) });
export const ContToleranceVisual_epsilons = rt.lazy(() => [1, 0.5, 0.2]);
export function ContToleranceVisual_body(self) {
let eps = rt.seq.at(ContToleranceVisual_epsilons(), self.tolerance);
let a = ((self.choice === 0) ? 2.0 : 1.0); let target = ((self.choice === 0) ? 4.0 : 2.0);
let won = ((self.choice === 0) && (((4 * self.delta) + (self.delta * self.delta)) <= (eps + 1e-9)));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Platte", "Plate"), rt.text("Parkgebühr", "Parking fee")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Graph mit Toleranz ") + rt.seqNumber(eps) + (" bei den Werten und ") + rt.seqNumber(self.delta) + (" bei den Stellen")), ("" + ("Graph with tolerance ") + rt.seqNumber(eps) + (" for the values and ") + rt.seqNumber(self.delta) + (" for the positions"))), ((context, size) => {
let scale = SeqScale(new rt.Range((a - 0.62), (a + 0.62), true), ((self.choice === 0) ? new rt.Range(1.8, 7, true) : new rt.Range(0, 5, true)), size);
Ctx_seqAxes(context, scale, [], ((self.choice === 0) ? [2, 3, 4, 5, 6] : [0, 1, 2, 3, 4]), 0);
if ((self.choice === 0)) {
Ctx_contTicks(context, scale, [1.5, 2, 2.5]);
} else {
$L1: for (const minutes of rt.iter([30, 60, 90])) {

Ctx_seqLabel(context, ("" + rt.int(minutes) + (" min")), rt.point(SeqScale_x_2(scale, (minutes / 60)), (size.height - 9)));
}
}
let band = rt.rect(scale.left, SeqScale_y_2(scale, (target + eps)), (size.width - scale.left), (SeqScale_y_2(scale, (target - eps)) - SeqScale_y_2(scale, (target + eps))));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), band), rt.alpha(SeqColor_good(), 0.2));
let strip = rt.rect(SeqScale_x_2(scale, (a - self.delta)), 0, (SeqScale_x_2(scale, (a + self.delta)) - SeqScale_x_2(scale, (a - self.delta))), (size.height - 20));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), strip), rt.alpha(SeqColor_marker(), 0.3));
$L2: for (const x of rt.iter([(a - self.delta), (a + self.delta)])) {

Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, x), 0), rt.point(SeqScale_x_2(scale, x), (size.height - 20)), SeqColor_marker(), 2.5);
}
function piece(low, high, inside, f) {
Ctx_contCurve(context, scale, low, high, 60, (inside ? SeqColor_point() : rt.color.tertiary), (inside ? 4 : 3), f);
}
if ((self.choice === 0)) {
piece(1.38, (2 - self.delta), false, (($0) => ($0 * $0)));
piece((2 + self.delta), 2.62, false, (($0$2) => ($0$2 * $0$2)));
let low$2 = Math.max((2 - self.delta), Math.sqrt((4 - eps))); let high$2 = Math.min((2 + self.delta), Math.sqrt((4 + eps)));
if ((low$2 > (2 - self.delta))) {
Ctx_contCurve(context, scale, (2 - self.delta), low$2, 30, SeqColor_bad(), 5, (($0$3) => ($0$3 * $0$3)));
}
if ((high$2 < (2 + self.delta))) {
Ctx_contCurve(context, scale, high$2, (2 + self.delta), 30, SeqColor_bad(), 5, (($0$4) => ($0$4 * $0$4)));
}
piece(low$2, high$2, true, (($0$5) => ($0$5 * $0$5)));
} else {
piece(0.38, (1 - self.delta), false, ((_u) => 2));
piece((1 - self.delta), 1, true, ((_u$2) => 2));
Ctx_contCurve(context, scale, 1, (1 + self.delta), 4, SeqColor_bad(), 5, ((_u$3) => 4));
piece((1 + self.delta), 1.62, false, ((_u$4) => 4));
Ctx_contHole(context, SeqScale_point(scale, 1, 4), SeqColor_bad());
}
Ctx_seqDot(context, SeqScale_point(scale, a, target), SeqColor_good(), 6);
}));
let $__builder2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Der Kunde verlangt", "The customer wants")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqChips(rt.seq.map(ContToleranceVisual_epsilons(), (($0$6) => ("ε = " + rt.seqNumber($0$6)))), rt.binding(self, "tolerance"));
let $__builder4 = SeqSlider(rt.text("Deine Genauigkeit δ", "Your precision δ"), ("δ = " + ((self.choice === 0) ? rt.seqNumber(self.delta, 2, true) : (rt.seqNumber((self.delta * 60), 1) + " min"))), rt.binding(self, "delta"), new rt.Range(0.01, 0.5, true), 0.01);
let $__builder5 = SeqStatus((won ? SeqStatus_Mood.good : SeqStatus_Mood.bad), ContToleranceVisual_status(self, won));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", won, ((_u$5, now) => now));
return $__builder0$3;
}
export function ContToleranceVisual_status(self, won) {
if ((self.choice === 1)) {
return ((self.delta < 0.03) ? rt.text("Selbst jetzt kostet jeder Moment nach 60 Minuten 4 Euro. Kein δ hilft.", "Even now every moment after 60 minutes costs 4 euros. No δ helps.") : rt.text("Rechts von 60 Minuten liegt der Preis außerhalb der Toleranz (orange). Verkleinere δ. Hilft das?", "To the right of 60 minutes the price lies outside the tolerance (orange). Make δ smaller. Does it help?"));
}
if ((!won)) {
return rt.text("Zu ungenau: Im orangen Teil weicht die Fläche zu stark ab. Verkleinere δ.", "Not precise enough: in the orange part the area is too far off. Make δ smaller.");
}
return ((self.tolerance === 2) ? rt.text("Passt. Auch diese strenge Toleranz hältst du ein. Probiere jetzt die Parkgebühr.", "That works. You meet even this strict tolerance. Now try the parking fee.") : rt.text("Passt: Jede Seitenlänge im gelben Bereich liefert eine erlaubte Fläche. Verlange jetzt ein kleineres ε.", "That works: every side length in the yellow range gives an allowed area. Now ask for a smaller ε."));
}
export const ContRepairVisual = rt.struct("ContRepairVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "height", w: 'State', d: () => 0.0 }], { body: (self) => ContRepairVisual_body(self) });
export const ContRepairVisual_titles = rt.lazy(() => ["\\(\\frac{\\sin x}{x}\\)", "\\(\\frac{\\lvert x \\rvert}{x}\\)", "\\(\\frac{1}{x^2}\\)", "\\(\\sin\\frac{1}{x}\\)"]);
export function ContRepairVisual_body(self) {
let repaired = ((self.choice === 0) && (Math.abs((self.height - 1)) < 0.01));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(ContRepairVisual_titles(), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Graph mit einer Problemstelle bei 0 und einem Punkt in der Höhe ") + rt.seqNumber(self.height, 1)), ("" + ("Graph with a problem at 0 and a point at height ") + rt.seqNumber(self.height, 1))), ((context, size) => {
let reach = rt.seq.at([8, 2, 2, 0.5], self.choice);
let scale = SeqScale(new rt.Range((-reach), reach, true), ((self.choice === 2) ? new rt.Range((-2.2), 6, true) : new rt.Range((-2.2), 2.2, true)), size);
Ctx_seqAxes(context, scale, [], ((self.choice === 2) ? [(-2), 0, 2, 4, 6] : [(-2), (-1), 0, 1, 2]), 0);
Ctx_contTicks(context, scale, [(-reach), 0, reach]);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 0), 0), rt.point(SeqScale_x_2(scale, 0), (size.height - 20)), rt.color.tertiary, 1.5, true);
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
Ctx_contCurve(context, scale, (-reach), reach, 201, undefined, undefined, (($0) => (Math.sin($0) / $0)));
if ((!repaired)) {
Ctx_contHole(context, SeqScale_point(scale, 0, 1), SeqColor_point());
}
break $W2; }
if (rt.eq(1, $s1)) {
Ctx_contCurve(context, scale, (-reach), 0, 2, undefined, undefined, ((_u) => (-1)));
Ctx_contCurve(context, scale, 0, reach, 2, undefined, undefined, ((_u$2) => 1));
$L3: for (const end of rt.iter([(-1.0), 1.0])) {

Ctx_contHole(context, SeqScale_point(scale, 0, end), SeqColor_point());
}
break $W2; }
if (rt.eq(2, $s1)) {
Ctx_contCurve(context, scale, (-reach), (-0.2), 120, undefined, undefined, (($0$2) => (1 / ($0$2 * $0$2))));
Ctx_contCurve(context, scale, 0.2, reach, 120, undefined, undefined, (($0$3) => (1 / ($0$3 * $0$3))));
break $W2; }
{
$L4: for (const sign of rt.iter([(-1.0), 1.0])) {

let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(rt.seq.stride((1 / reach), 260, 0.12, true), (($0$4) => SeqScale_point(scale, (sign / $0$4), Math.sin((sign * $0$4)))))));
rt.ctx.stroke(context, path, SeqColor_point(), rt.strokeStyle(1.6, undefined, "round"));
}
break $W2; }
}
let point = SeqScale_point(scale, 0, self.height);
Ctx_seqDot(context, point, (repaired ? rt.color.white : rt.color.navy), 8);
Ctx_seqDot(context, point, (repaired ? SeqColor_good() : SeqColor_marker()), 6, repaired);
}));
let $__builder2 = SeqSlider(rt.text("Höhe deines Punkts", "Height of your point"), ("c = " + rt.seqNumber(self.height, 1)), rt.binding(self, "height"), new rt.Range((-2), 2, true), 0.1);
let $__builder3 = SeqStatus((repaired ? SeqStatus_Mood.good : ((self.choice === 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), ContRepairVisual_status(self, repaired));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", repaired, ((_u$3, now) => now));
return $__builder0$2;
}
export function ContRepairVisual_status(self, repaired) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return (repaired ? rt.text("Repariert: Bei c = 1 schließt der Punkt die Lücke genau. Jetzt ist die Funktion in 0 stetig.", "Repaired: with c = 1 the point closes the gap exactly. Now the function is continuous at 0.") : rt.text("Von beiden Seiten steuert der Graph auf das Loch zu. Welche Höhe muss dein Punkt haben?", "The graph heads for the hole from both sides. Which height does your point need?"));
break $W2; }
if (rt.eq(1, $s1)) {
return ((Math.abs((Math.abs(self.height) - 1)) < 0.01) ? rt.text("Dein Punkt passt jetzt zu einer Seite, auf der anderen bleibt der Sprung.", "Your point now fits one side, on the other side the jump remains.") : rt.text("Links kommt der Graph bei −1 an, rechts bei 1. Ein einziger Punkt kann nicht zu beiden passen.", "On the left the graph arrives at −1, on the right at 1. A single point cannot fit both."));
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Nahe 0 wachsen die Werte über jede Höhe hinaus. Kein Punkt liegt hoch genug.", "Near 0 the values grow beyond every height. No point is high enough.");
break $W2; }
{
return rt.text("Beliebig nah an 0 schwankt der Graph noch zwischen −1 und 1. Zu keiner Höhe passen alle Werte.", "Arbitrarily close to 0 the graph still swings between −1 and 1. No height fits all values.");
break $W2; }
}
}
export const ContSeamVisual = rt.struct("ContSeamVisual", 'view', [{ n: "a", w: 'State', d: () => (-0.5) }, { n: "b", w: 'State', d: () => 3.0 }], { body: (self) => ContSeamVisual_body(self) });
export function ContSeamVisual_body(self) {
let leftEnd = ((-self.a) + self.b); let rightEnd = ((2 * self.a) + self.b);
let leftOK = (Math.abs((leftEnd - 1)) < 0.01); let rightOK = (Math.abs((rightEnd - 4)) < 0.01);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text("Drei Stücke einer Funktion mit Nahtstellen bei −1 und 2", "Three pieces of a function with seams at −1 and 2"), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.6), 3.6, true), new rt.Range((-3), 8, true), size);
Ctx_seqAxes(context, scale, [], [(-2), 0, 2, 4, 6, 8], 0);
Ctx_contTicks(context, scale, [(-2), (-1), 0, 1, 2, 3]);
Ctx_contCurve(context, scale, (-2.6), (-1), 60, undefined, undefined, (($0) => ($0 * $0)));
Ctx_contCurve(context, scale, 2, 3.6, 2, undefined, undefined, (($0$2) => (8 - (2 * $0$2))));
$L2: for (const $i1 of rt.iter([[(-1.0), 1.0, leftEnd, leftOK], [2.0, 4.0, rightEnd, rightOK]])) {
if (!(true)) continue; let x = $i1[0]; let fixed = $i1[1]; let end = $i1[2]; let ok = $i1[3]; if (!((!ok))) continue;
Ctx_seqLine(context, SeqScale_point(scale, x, fixed), SeqScale_point(scale, x, end), SeqColor_bad(), 3, true);
}
Ctx_contCurve(context, scale, (-1), 2, 2, rt.alpha(rt.color.navy, 0.55), 6, (($0$3) => ((self.a * $0$3) + self.b)));
Ctx_contCurve(context, scale, (-1), 2, 2, SeqColor_marker(), 4, (($0$4) => ((self.a * $0$4) + self.b)));
$L4: for (const $i3 of rt.iter([[(-1.0), leftEnd, leftOK], [2.0, rightEnd, rightOK]])) {
if (!(true)) continue; let x$2 = $i3[0]; let end$2 = $i3[1]; let ok$2 = $i3[2]; if (!((!ok$2))) continue;
Ctx_contHole(context, SeqScale_point(scale, x$2, end$2), SeqColor_bad());
}
Ctx_seqDot(context, SeqScale_point(scale, (-1), 1), (leftOK ? SeqColor_good() : SeqColor_point()), 6);
Ctx_seqDot(context, SeqScale_point(scale, 2, 4), (rightOK ? SeqColor_good() : SeqColor_point()), 6);
}));
let $__builder1 = SeqSlider(rt.text("Steigung a", "Slope a"), ("a = " + rt.seqNumber(self.a, 1)), rt.binding(self, "a"), new rt.Range((-1), 2, true), 0.5);
let $__builder2 = SeqSlider(rt.text("Höhe b", "Height b"), ("b = " + rt.seqNumber(self.b, 1)), rt.binding(self, "b"), new rt.Range(0, 4, true), 0.5);
let $__builder3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = ContSeamVisual_gap(self, rt.text("Lücke bei −1", "Gap at −1"), Math.abs((leftEnd - 1)), leftOK);
let $__builder1$2 = ContSeamVisual_gap(self, rt.text("Lücke bei 2", "Gap at 2"), Math.abs((rightEnd - 4)), rightOK);
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = SeqStatus(((leftOK && rightOK) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((leftOK && rightOK) ? rt.text("Beide Nähte sind geschlossen. Bei a = 1 und b = 2 ist die Funktion überall stetig.", "Both seams are closed. With a = 1 and b = 2 the function is continuous everywhere.") : ((leftOK || rightOK) ? rt.text("Eine Naht sitzt, die andere noch nicht. Wie änderst du die Gerade, ohne die fertige Naht wieder aufzureißen?", "One seam fits, the other does not yet. How can you change the line without tearing the finished seam open?") : rt.text("Beide Enden der gelben Geraden sollen auf die blauen Punkte treffen.", "Both ends of the yellow line should meet the blue points."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (leftOK && rightOK), ((_u, now) => now));
return $__builder0$3;
}
export function ContSeamVisual_gap(self, title, size, closed) {
return rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.pad(rt.v.flex(rt.v.vstack(0, 1, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text((closed ? rt.text("zu", "closed") : rt.seqNumber(size, 1))), rt.appFont(18, "bold")), (closed ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), "horizontal", 12), "vertical", 8), rt.v.fill(rt.v.rounded(12), rt.color.headerTint)), "combine");
}
export const ContBisectVisual = rt.struct("ContBisectVisual", 'view', [{ n: "intervals", w: 'State', d: () => [[0, 1]] }, { n: "wrong", w: 'State', d: () => false }], { body: (self) => ContBisectVisual_body(self) });
export const ContBisectVisual_maxSteps = rt.lazy(() => 7);
export function ContBisectVisual_f(self, x) {
return ((((x * x) * x) + x) - 1);
}
export function ContBisectVisual_body(self) {
let low = rt.seq.at(rt.seq.at(self.intervals, (rt.seq.count(self.intervals) - 1)), 0); let high = rt.seq.at(rt.seq.at(self.intervals, (rt.seq.count(self.intervals) - 1)), 1);
let middle = ((low + high) / 2);
let steps = (rt.seq.count(self.intervals) - 1); let done = (steps === ContBisectVisual_maxSteps());
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Graph von x hoch 3 plus x minus 1 zwischen ") + rt.seqNumber(low, 4) + (" und ") + rt.seqNumber(high, 4)), ("" + ("Graph of x cubed plus x minus 1 between ") + rt.seqNumber(low, 4) + (" and ") + rt.seqNumber(high, 4))), ((context, size) => {
let pad = ((high - low) * 0.06); let reach = (Math.max((-ContBisectVisual_f(self, low)), ContBisectVisual_f(self, high)) * 1.35);
let scale = SeqScale(new rt.Range((low - pad), (high + pad), true), new rt.Range((-reach), reach, true), size, 14);
Ctx_seqLine(context, rt.point(8, SeqScale_y_2(scale, 0)), rt.point((size.width - 8), SeqScale_y_2(scale, 0)), rt.color.tertiary, 2);
Ctx_contCurve(context, scale, (low - pad), (high + pad), undefined, undefined, undefined, ((self$) => ((x) => ContBisectVisual_f(self$, x)))(self));
$L1: for (const x$2 of rt.iter([low, middle, high])) {

let isMiddle = (x$2 === middle);
let color = (isMiddle ? SeqColor_marker() : SeqColor_point());
Ctx_seqLine(context, SeqScale_point(scale, x$2, 0), SeqScale_point(scale, x$2, ContBisectVisual_f(self, x$2)), color, (isMiddle ? 3 : 2), (!isMiddle));
if (isMiddle) {
Ctx_seqDot(context, SeqScale_point(scale, x$2, ContBisectVisual_f(self, x$2)), rt.color.navy, 7.5);
}
Ctx_seqDot(context, SeqScale_point(scale, x$2, ContBisectVisual_f(self, x$2)), color, 6);
let below = (ContBisectVisual_f(self, x$2) < 0);
Ctx_seqLabel(context, (below ? "−" : "+"), rt.point(SeqScale_x_2(scale, x$2), (SeqScale_y_2(scale, ContBisectVisual_f(self, x$2)) + (below ? 16 : (-16)))), undefined, rt.color.ink, 20, true);
Ctx_seqLabel(context, rt.seqNumber(x$2, 4), rt.point(Math.min((size.width - 12), Math.max(12, SeqScale_x_2(scale, x$2))), (size.height - 9)), ((x$2 === low) ? rt.unit.leading : ((x$2 === high) ? rt.unit.trailing : rt.unit.center)), rt.color.ink, undefined, true);
}
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Schritt ") + rt.int(steps)), ("" + ("Step ") + rt.int(steps)))), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((rt.text(("" + "f(" + rt.seqNumber(middle, 4) + (") ≈ ")), ("" + "f(" + rt.seqNumber(middle, 4) + (") ≈ "))) + rt.seqNumber(ContBisectVisual_f(self, middle), 4))), rt.appFont(16, "bold"))), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Linke Hälfte", "Left half"), undefined, (!done), (() => ContBisectVisual_choose(self, false)));
let $__builder1$3 = SeqButton(rt.text("Rechte Hälfte", "Right half"), undefined, (!done), (() => ContBisectVisual_choose(self, true)));
let $__builder2$2 = null;
if ((steps > 0)) {
let $__builder3 = SeqResetButton((() => {
self.intervals = [[0, 1]];
self.wrong = false;
}));
let $__builder4 = $__builder3;
$__builder2$2 = rt.v.maybe($__builder4);
} else {
$__builder2$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3, $__builder2$2);
}));
let $__builder3$2 = SeqStatus((self.wrong ? SeqStatus_Mood.bad : (done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), ContBisectVisual_status(self, steps, done, low, high));
return rt.v.block($__builder0, $__builder1$2, $__builder2$3, $__builder3$2);
})), "light", rt.seq.count(self.intervals));
return $__builder0$4;
}
export function ContBisectVisual_choose(self, right) {
let last = rt.seq.at(self.intervals, (rt.seq.count(self.intervals) - 1)); let middle = ((rt.seq.at(last, 0) + rt.seq.at(last, 1)) / 2);
self.wrong = !rt.eq((ContBisectVisual_f(self, middle) < 0), right);
if ((!self.wrong)) {
(self.intervals = rt.seq.append(self.intervals, (right ? [middle, rt.seq.at(last, 1)] : [rt.seq.at(last, 0), middle])));
}
}
export function ContBisectVisual_status(self, steps, done, low, high) {
if (self.wrong) {
return rt.text("In dieser Hälfte haben beide Enden dasselbe Vorzeichen. Dort garantiert der Satz nichts. Nimm die andere.", "In this half both ends have the same sign. The theorem guarantees nothing there. Take the other one.");
}
if (done) {
return rt.text(("" + ("Die Nullstelle liegt zwischen ") + rt.seqNumber(low, 4) + (" und ") + rt.seqNumber(high, 4) + (". Das Intervall ist nur noch 1/128 breit.")), ("" + ("The zero lies between ") + rt.seqNumber(low, 4) + (" and ") + rt.seqNumber(high, 4) + (". The interval is only 1/128 wide.")));
}
return ((steps === 0) ? rt.text("Die gelbe Linie ist die Mitte. In welcher Hälfte stehen an den Enden verschiedene Vorzeichen?", "The yellow line is the middle. Which half has different signs at its ends?") : rt.text("Richtig. Das Bild ist jetzt auf diese Hälfte vergrößert. Wie geht es weiter?", "Correct. The picture is now zoomed into this half. What comes next?"));
}
export const ContDifferenceVisual = rt.struct("ContDifferenceVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 0.0 }], { body: (self) => ContDifferenceVisual_body(self) });
export function ContDifferenceVisual_body(self) {
let weather = (ContWeather.$raw(self.choice) ?? ContWeather.calm);
let d = ContWeather_difference(weather, self.x);
let hit = (Math.abs(d) < 0.05);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("ruhig", "calm"), rt.text("wechselhaft", "changeable"), rt.text("mit Sprung", "with a jump")], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.x = 0;
}) }));
let $__builder1 = SeqPlot(220, rt.text("Temperaturdifferenz zwischen gegenüberliegenden Orten", "Temperature difference between opposite places"), ((context, size) => {
let scale = SeqScale(new rt.Range((-7), 186, true), new rt.Range((-8), 8, true), size);
Ctx_seqAxes(context, scale, [], [(-6), (-3), 0, 3, 6], 0);
$L1: for (const value of rt.iter([0.0, 90, 180])) {

Ctx_seqLabel(context, ("" + rt.int(Math.trunc(value)) + ("°")), rt.point(SeqScale_x_2(scale, value), (size.height - 9)), rt.unit.center);
}
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 180, 0), SeqColor_good(), 2);
if (rt.eq(weather, ContWeather.jump)) {
Ctx_contCurve(context, scale, 0, 180, 2, undefined, undefined, ((_u) => (-6)));
Ctx_contHole(context, SeqScale_point(scale, 180, (-6)), SeqColor_point());
} else {
Ctx_contCurve(context, scale, 0, 180, undefined, undefined, undefined, ((self$) => ((degrees) => ContWeather_difference(self$, degrees)))(weather));
$L2: for (const k of rt.iter(new rt.Range(0, 1800, false))) {
 if (!(!rt.eq((ContWeather_difference(weather, (k / 10)) < 0), (ContWeather_difference(weather, ((k + 1) / 10)) < 0)))) continue;
Ctx_seqDot(context, SeqScale_point(scale, ((k / 10) + 0.05), 0), SeqColor_good(), 5);
}
}
$L4: for (const $i3 of rt.iter([[0.0, "d(0)"], [180.0, "d(180)"]])) {
if (!(true)) continue; let place = $i3[0]; let name = $i3[1];
let value$2 = ContWeather_difference(weather, place);
Ctx_seqDot(context, SeqScale_point(scale, place, value$2), SeqColor_point(), 6);
Ctx_seqLabel(context, name, rt.point((SeqScale_x_2(scale, place) + ((place === 0) ? 10 : (-10))), (SeqScale_y_2(scale, value$2) + ((value$2 < 0) ? 14 : (-14)))), ((place === 0) ? rt.unit.leading : rt.unit.trailing), SeqColor_point(), 13, true);
}
Ctx_seqLine(context, SeqScale_point(scale, self.x, 0), SeqScale_point(scale, self.x, d), (hit ? SeqColor_good() : SeqColor_bad()), 3);
Ctx_seqDot(context, SeqScale_point(scale, self.x, d), rt.color.navy, 8);
Ctx_seqDot(context, SeqScale_point(scale, self.x, d), (hit ? SeqColor_good() : SeqColor_marker()), 6.5);
}));
let $__builder2 = SeqSlider(rt.text("Längengrad x", "Longitude x"), (("" + rt.int(Math.trunc(self.x)) + ("°,  d = ")) + rt.seqNumber(d, 1, true)), rt.binding(self, "x"), new rt.Range(0, 180, true));
let $__builder3 = SeqStatus((hit ? SeqStatus_Mood.good : (((self.choice === 2) && (self.x === 180)) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), ContDifferenceVisual_status(self, d, hit));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", hit, ((_u$2, now) => now));
return $__builder0$2;
}
export function ContDifferenceVisual_status(self, d, hit) {
if ((self.choice === 2)) {
return ((self.x === 180) ? rt.text("Von −6 auf 6 gesprungen, ohne die 0 zu treffen. Bei dieser Temperatur mit Sprung gibt es kein solches Paar.", "Jumped from −6 to 6 without hitting 0. With this jumping temperature there is no such pair.") : rt.text("Eine erfundene Welt: Auf der einen Hälfte 24 Grad, auf der anderen 30. Schiebe bis 180.", "An invented world: 24 degrees on one half, 30 on the other. Slide to 180."));
}
if (hit) {
return (rt.text("Hier ist d = 0: gegenüber ist es genauso warm.", "Here d = 0: the opposite place is just as warm.") + ((self.choice === 1) ? rt.text(" Bei diesem Wetter gibt es sogar drei solche Stellen.", " In this weather there are even three such places.") : ""));
}
if ((self.x === 0)) {
return rt.text("Am Start ist d negativ. Schiebe bis 180 und vergleiche die beiden Enden.", "At the start d is negative. Slide to 180 and compare the two ends.");
}
if ((self.x === 180)) {
return rt.text("Die Orte haben getauscht: d(180) ist genau −d(0). Dazwischen musste d durch 0.", "The places have swapped: d(180) is exactly −d(0). In between, d had to pass through 0.");
}
return ((d < 0) ? rt.text("Hier ist es kühler als gegenüber.", "Here it is cooler than on the opposite side.") : rt.text("Hier ist es wärmer als gegenüber.", "Here it is warmer than on the opposite side."));
}
export const ContFixpointVisual = rt.struct("ContFixpointVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "heights", w: 'State', d: () => [0.8, 0.95, 0.75, 0.5, 0.65, 0.3] }, { n: "selected", w: 'State', d: () => 3.0 }], { body: (self) => ContFixpointVisual_body(self) });
export function ContFixpointVisual_value(self, x) {
if ((((self.mode === 1) && (x > 0.4)) && (x < 0.6))) {
return ((x < 0.5) ? rt.seq.at(self.heights, 2) : rt.seq.at(self.heights, 3));
}
let k = Math.min(4, Math.trunc((x * 5))); let t = ((x * 5) - k);
return ((rt.seq.at(self.heights, k) * (1 - t)) + (rt.seq.at(self.heights, (k + 1)) * t));
}
export function ContFixpointVisual_fixed(self) {
let found = [];
$L1: for (const k of rt.iter(new rt.Range(0, 400, true))) {

let x = (k / 400); let g = (ContFixpointVisual_value(self, x) - x);
if ((Math.abs(g) < 1e-9)) {
(found = rt.seq.append(found, x));
continue $L1;
}
if (!((k < 400))) {
continue $L1;
}
let y = ((k + 1) / 400); let h = (ContFixpointVisual_value(self, y) - y);
if ((Math.abs(h) >= 1e-9) && !rt.eq((g < 0), (h < 0)) && (!(((self.mode === 1) && (x < 0.5)) && (y >= 0.5)))) {
(found = rt.seq.append(found, (x + (((y - x) * g) / (g - h)))));
}
}
return found;
}
export function ContFixpointVisual_body(self) {
let fixed = ContFixpointVisual_fixed(self); let index = Math.trunc(self.selected); let place = (self.selected / 5);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("stetig", "continuous"), rt.text("mit Sprung", "with a jump")], rt.binding(self, "mode"));
let $__builder1 = SeqPlot(270, (rt.text("Kurve aus sechs Punkten im Quadrat mit Diagonale. ", "Curve through six points in the square with the diagonal. ") + ContFixpointVisual_status(self, fixed)), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.04), 1.04, true), new rt.Range((-0.05), 1.05, true), size);
Ctx_seqAxes(context, scale, [], [0, 0.5, 1]);
Ctx_contTicks(context, scale, [0, 0.2, 0.4, 0.6, 0.8, 1]);
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 1, 1), rt.color.tertiary, 2.5);
Ctx_seqLine(context, SeqScale_point(scale, place, 0), SeqScale_point(scale, place, 1), SeqColor_marker(), 2, true);
if ((self.mode === 0)) {
Ctx_contCurve(context, scale, 0, 1, 100, undefined, undefined, ((self$) => ((x) => ContFixpointVisual_value(self$, x)))(self));
} else {
Ctx_contCurve(context, scale, 0, 0.49999, 100, undefined, undefined, ((self$$2) => ((x$2) => ContFixpointVisual_value(self$$2, x$2)))(self));
Ctx_contCurve(context, scale, 0.5, 1, 100, undefined, undefined, ((self$$3) => ((x$3) => ContFixpointVisual_value(self$$3, x$3)))(self));
Ctx_contHole(context, SeqScale_point(scale, 0.5, rt.seq.at(self.heights, 2)), SeqColor_point());
Ctx_seqDot(context, SeqScale_point(scale, 0.5, rt.seq.at(self.heights, 3)), SeqColor_point(), 5);
}
$L1: for (const k of rt.iter(rt.seq.indices(self.heights))) {
 if (!((k !== index))) continue;
Ctx_seqDot(context, SeqScale_point(scale, (k / 5), rt.seq.at(self.heights, k)), SeqColor_point(), 6);
}
Ctx_seqDot(context, SeqScale_point(scale, place, rt.seq.at(self.heights, index)), rt.color.navy, 9);
Ctx_seqDot(context, SeqScale_point(scale, place, rt.seq.at(self.heights, index)), SeqColor_marker(), 7.5);
$L2: for (const x$4 of rt.iter(fixed)) {

Ctx_seqDot(context, SeqScale_point(scale, x$4, x$4), SeqColor_good(), 5, (rt.seq.count(fixed) <= 5));
}
}));
let $__builder2 = SeqSlider(rt.text("Punkt auswählen", "Choose a point"), ("x = " + rt.seqNumber(place, 1)), rt.binding(self, "selected"), new rt.Range(0, 5, true));
let $__builder3 = SeqSlider(rt.text("Höhe des Punkts", "Height of the point"), (("" + "f(" + rt.seqNumber(place, 1) + (") = ")) + rt.seqNumber(rt.seq.at(self.heights, index), 2, true)), ({ get: (() => rt.seq.at(self.heights, index)), set: (($0) => self.heights = rt.setAt(self.heights, index, (rt.round(($0 * 20)) / 20))) }), new rt.Range(0, 1, true), 0.05);
let $__builder4 = SeqStatus((rt.seq.isEmpty(fixed) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ContFixpointVisual_status(self, fixed));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", rt.seq.count(fixed));
return $__builder0$2;
}
export function ContFixpointVisual_status(self, fixed) {
if (rt.seq.isEmpty(fixed)) {
return rt.text("Ausgewichen. Das geht nur, weil die Funktion bei 0,5 über die Diagonale springt.", "Avoided. That only works because the function jumps over the diagonal at 0.5.");
}
let places = ((rt.seq.count(fixed) === 1) ? rt.text(("" + ("Ein Treffer bei x ≈ ") + rt.seqNumber(rt.seq.at(fixed, 0)) + (". ")), ("" + ("One hit at x ≈ ") + rt.seqNumber(rt.seq.at(fixed, 0)) + (". "))) : ((rt.seq.count(fixed) <= 5) ? rt.text(("" + rt.int(rt.seq.count(fixed)) + (" Treffer. ")), ("" + rt.int(rt.seq.count(fixed)) + (" hits. "))) : rt.text("Ein ganzes Stück liegt auf der Diagonalen. ", "A whole piece lies on the diagonal. ")));
if ((self.mode === 1)) {
return (places + rt.text("Lege die Punkte links von 0,5 über die Diagonale und die rechts davon darunter.", "Put the points left of 0.5 above the diagonal and those to the right below it."));
}
if (rt.eq(fixed, [0])) {
return rt.text("Der Treffer sitzt jetzt am linken Rand: f(0) = 0 liegt auch auf der Diagonalen.", "The hit now sits at the left edge: f(0) = 0 lies on the diagonal too.");
}
if (rt.eq(fixed, [1])) {
return rt.text("Der Treffer sitzt jetzt am rechten Rand: f(1) = 1 liegt auch auf der Diagonalen.", "The hit now sits at the right edge: f(1) = 1 lies on the diagonal too.");
}
return (places + rt.text("Verschiebe die Punkte: Wirst du die Diagonale los?", "Move the points: can you get away from the diagonal?"));
}
export const ContExtremaVisual = rt.struct("ContExtremaVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => ContExtremaVisual_body(self) });
export const ContExtremaVisual_maxSteps = rt.lazy(() => 6);
export const ContExtremaVisual_Item = rt.struct("ContExtremaVisual_Item", 'plain', [{ n: "title" }, { n: "x" }, { n: "y" }, { n: "xTicks" }, { n: "yTicks" }, { n: "place" }, { n: "f" }, { n: "text" }]);
export function ContExtremaVisual_items(self) {
let half = (($0) => (1 - Math.pow(0.5, ($0 + 1))));
return [ContExtremaVisual_Item((("\\(x\\) " + rt.text("auf", "on")) + " \\((0, 1)\\)"), new rt.Range((-0.1), 1.15, true), new rt.Range((-0.1), 1.25, true), [0, 0.5, 1], [0, 0.5, 1], half, (($0$2) => $0$2), rt.text("Es geht immer noch höher. Die 1 wäre das Ziel, aber sie gehört nicht zum Intervall.", "You can always go higher. The target would be 1, but it is not in the interval.")), ContExtremaVisual_Item((("\\(\\frac{1}{x}\\) " + rt.text("auf", "on")) + " \\((0, 1]\\)"), new rt.Range((-0.05), 1.1, true), new rt.Range((-4), 70, true), [0, 0.5, 1], [0, 20, 40, 60], (($0$3) => Math.pow(0.5, $0$3)), (($0$4) => (1 / $0$4)), rt.text("Mit jedem Schritt verdoppelt sich der Wert. Es gibt keine Grenze nach oben.", "Every step doubles the value. There is no upper bound.")), ContExtremaVisual_Item((("\\(\\frac{x}{x+1}\\) " + rt.text("auf", "on")) + " \\([0, \\infty)\\)"), new rt.Range((-2), 70, true), new rt.Range((-0.1), 1.25, true), [0, 20, 40, 60], [0, 0.5, 1], (($0$5) => Math.pow(2, $0$5)), (($0$6) => ($0$6 / ($0$6 + 1))), rt.text("Weiter rechts ist es immer noch ein bisschen höher, und das Intervall endet nie.", "Further right it is always a little higher, and the interval never ends.")), ContExtremaVisual_Item((rt.text("Sprung auf", "Jump on") + " \\([0, 1]\\)"), new rt.Range((-0.1), 1.15, true), new rt.Range((-0.1), 1.25, true), [0, 0.5, 1], [0, 0.5, 1], half, (($0$7) => (($0$7 < 1) ? $0$7 : 0)), rt.text("Kurz vor 1 ist der Wert fast 1, aber f(1) = 0. Der Sprung nimmt dir das Maximum weg.", "Just before 1 the value is almost 1, but f(1) = 0. The jump takes the maximum away.")), ContExtremaVisual_Item((("\\(x^2\\) " + rt.text("auf", "on")) + " \\([-1, 2]\\)"), new rt.Range((-1.3), 2.3, true), new rt.Range((-0.4), 5, true), [(-1), 0, 1, 2], [0, 2, 4], (($0$8) => Math.min(2, (0.5 + (0.5 * $0$8)))), (($0$9) => ($0$9 * $0$9)), rt.text("Angekommen: Der größte Wert ist 4, und er wird bei x = 2 wirklich angenommen.", "You have arrived: the largest value is 4, and it is really attained at x = 2."))];
}
export function ContExtremaVisual_body(self) {
let item = rt.seq.at(ContExtremaVisual_items(self), self.choice);
let place = item.place(self.steps); let value = item.f(place);
let arrived = ((self.choice === 4) && (self.steps >= 3)); let tired = (self.steps >= (ContExtremaVisual_maxSteps() - 1));
let $__builder0$4 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(ContExtremaVisual_items(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.steps = 0;
}) }));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Suche nach dem größten Wert, zuletzt ") + rt.seqNumber(value, 3)), ("" + ("Search for the largest value, latest ") + rt.seqNumber(value, 3))), ((context, size) => {
let scale = SeqScale(item.x, item.y, size);
Ctx_seqAxes(context, scale, [], item.yTicks);
Ctx_contTicks(context, scale, item.xTicks);
$W3: { const $s2 = self.choice;
if (rt.eq(1, $s2)) {
Ctx_contCurve(context, scale, 0.0125, 1, 300, undefined, undefined, item.f);
break $W3; }
if (rt.eq(2, $s2)) {
Ctx_contCurve(context, scale, 0, 70, 300, undefined, undefined, item.f);
break $W3; }
if (rt.eq(4, $s2)) {
Ctx_contCurve(context, scale, (-1), 2, undefined, undefined, undefined, item.f);
break $W3; }
{
Ctx_contCurve(context, scale, 0, 1, 2, undefined, undefined, (($0$3) => $0$3));
break $W3; }
}
$W5: { const $s4 = self.choice;
if (rt.eq(0, $s4)) {
Ctx_contHole(context, SeqScale_point(scale, 0, 0), SeqColor_point());
Ctx_contHole(context, SeqScale_point(scale, 1, 1), SeqColor_point());
break $W5; }
if (rt.eq(1, $s4)) {
Ctx_seqDot(context, SeqScale_point(scale, 1, 1), SeqColor_point(), 5);
break $W5; }
if (rt.eq(2, $s4)) {
Ctx_seqDot(context, SeqScale_point(scale, 0, 0), SeqColor_point(), 5);
break $W5; }
if (rt.eq(3, $s4)) {
Ctx_seqDot(context, SeqScale_point(scale, 0, 0), SeqColor_point(), 5);
Ctx_contHole(context, SeqScale_point(scale, 1, 1), SeqColor_point());
Ctx_seqDot(context, SeqScale_point(scale, 1, 0), SeqColor_point(), 5);
break $W5; }
{
$L6: for (const x of rt.iter([(-1.0), 2])) {

Ctx_seqDot(context, SeqScale_point(scale, x, (x * x)), SeqColor_point(), 5);
}
break $W5; }
}
let at = SeqScale_point(scale, place, value);
Ctx_seqLine(context, rt.point(scale.left, at.y), at, (arrived ? SeqColor_good() : SeqColor_bad()), 2, true);
Ctx_seqDot(context, at, rt.color.navy, 8);
Ctx_seqDot(context, at, (arrived ? SeqColor_good() : SeqColor_marker()), 6.5);
}));
let $__builder2$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(("x = " + rt.seqNumber(place, 4))), rt.appFont(15, "semibold"))), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((rt.text("Wert ", "Value ") + rt.seqNumber(value, 4))), rt.appFont(22, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton((arrived ? rt.text("Höher geht es nicht", "This is the top") : rt.text("Es geht höher", "Go higher")), (arrived ? "flag.fill" : "arrow.up"), ((!arrived) && (!tired)), (() => (self.steps = (self.steps + 1))));
let $__builder1$3 = null;
if ((self.steps > 0)) {
let $__builder2$3 = SeqResetButton((() => self.steps = 0));
let $__builder3 = $__builder2$3;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder4 = SeqStatus((arrived ? SeqStatus_Mood.good : ((self.steps >= 3) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), ((arrived || (self.steps >= 3)) ? item.text : rt.text("Der gelbe Punkt zeigt den bisher größten Wert. Geht es noch höher?", "The yellow point shows the largest value so far. Can you go higher?")));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder4);
})), "light", self.steps), "success", arrived, ((_u, now) => now));
return $__builder0$4;
}
export const ContUniformVisual = rt.struct("ContUniformVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "delta", w: 'State', d: () => 0.4 }, { n: "a", w: 'State', d: () => 1.2 }], { body: (self) => ContUniformVisual_body(self) });
export const ContUniformVisual_eps = rt.lazy(() => 0.5);
export function ContUniformVisual_f(self, x) {
return ((self.choice === 0) ? Math.sqrt(x) : (1 / x));
}
export function ContUniformVisual_failing(self) {
if ((self.choice === 0)) {
return ((self.delta <= (0.25 + 1e-9)) ? [] : [[0, Math.pow((self.delta - 0.25), 2)], [0.25, Math.pow((self.delta + 0.25), 2)]]);
}
return [[0, ((self.delta + Math.sqrt(((self.delta * self.delta) + ((4 * self.delta) / ContUniformVisual_eps())))) / 2)]];
}
export function ContUniformVisual_body(self) {
let failing = ContUniformVisual_failing(self); let all = rt.seq.isEmpty(failing);
let ok = (!rt.seq.some(failing, (($0) => ((self.a >= ($0[0] - 1e-9)) && (self.a < ($0[1] - 1e-9))))));
let $__builder0$2 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips([(("\\(\\sqrt{x}\\) " + rt.text("auf", "on")) + " \\([0, 2]\\)"), (("\\(\\frac{1}{x}\\) " + rt.text("auf", "on")) + " \\((0, 2]\\)")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Graph mit einem Kasten um die Stelle ") + rt.seqNumber(self.a) + (" und einem Streifen für alle Stellen")), ("" + ("Graph with a box around ") + rt.seqNumber(self.a) + (" and a strip for all positions"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.06), 2.05, true), ((self.choice === 0) ? new rt.Range((-0.6), 2, true) : new rt.Range(0, 6, true)), size, undefined, 44);
Ctx_seqAxes(context, scale, [], ((self.choice === 0) ? [0, 0.5, 1, 1.5, 2] : [0, 1, 2, 3, 4, 5]), 1);
Ctx_contTicks(context, scale, [0, 0.5, 1, 1.5, 2]);
let low = Math.max(0, (self.a - self.delta)); let high = Math.min(2, (self.a + self.delta)); let color = (ok ? SeqColor_good() : SeqColor_bad());
let box = rt.rect(SeqScale_x_2(scale, low), SeqScale_y_2(scale, (ContUniformVisual_f(self, self.a) + ContUniformVisual_eps())), (SeqScale_x_2(scale, high) - SeqScale_x_2(scale, low)), (SeqScale_y_2(scale, (ContUniformVisual_f(self, self.a) - ContUniformVisual_eps())) - SeqScale_y_2(scale, (ContUniformVisual_f(self, self.a) + ContUniformVisual_eps()))));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), box), rt.alpha(color, 0.22));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), box), color, 2);
Ctx_contCurve(context, scale, ((self.choice === 0) ? 0 : 0.1), 2, 300, undefined, undefined, ((self$) => ((x) => ContUniformVisual_f(self$, x)))(self));
let tooLow = ((self.choice === 0) ? Math.pow(Math.max(0, (Math.sqrt(self.a) - ContUniformVisual_eps())), 2) : (1 / ((1 / self.a) + ContUniformVisual_eps())));
if ((low < tooLow)) {
Ctx_contCurve(context, scale, Math.max(low, ((self.choice === 0) ? 0 : 0.1)), tooLow, 120, SeqColor_bad(), 5, ((self$$2) => ((x$2) => ContUniformVisual_f(self$$2, x$2)))(self));
}
if ((self.choice === 0)) {
Ctx_contCurve(context, scale, Math.pow((Math.sqrt(self.a) + ContUniformVisual_eps()), 2), high, 60, SeqColor_bad(), 5, ((self$$3) => ((x$3) => ContUniformVisual_f(self$$3, x$3)))(self));
}
Ctx_seqDot(context, SeqScale_point(scale, self.a, ContUniformVisual_f(self, self.a)), rt.color.navy, 7.5);
Ctx_seqDot(context, SeqScale_point(scale, self.a, ContUniformVisual_f(self, self.a)), SeqColor_marker(), 6);
let top = (size.height - 36);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, 0), top, (SeqScale_x_2(scale, 2) - SeqScale_x_2(scale, 0)), 12), 6), SeqColor_good());
$L2: for (const $i1 of rt.iter(failing)) {
if (!(true)) continue; let from = $i1[0]; let to = $i1[1];
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, from), top, Math.max(4, (SeqScale_x_2(scale, Math.min(2, to)) - SeqScale_x_2(scale, from))), 12), 4), SeqColor_bad());
}
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect((SeqScale_x_2(scale, self.a) - 2), (top - 4), 4, 20), 2), rt.color.ink);
}));
let $__builder2 = SeqSlider(rt.text("Dein δ für alle Stellen", "Your δ for all positions"), ("δ = " + rt.seqNumber(self.delta, 2, true)), rt.binding(self, "delta"), new rt.Range(0.01, 0.5, true), 0.01);
let $__builder3 = SeqSlider(rt.text("Stelle a ansehen", "Look at position a"), ("a = " + rt.seqNumber(self.a, 2, true)), rt.binding(self, "a"), ((self.choice === 0) ? new rt.Range(0, 2, true) : new rt.Range(0.2, 2, true)), 0.05);
let $__builder4 = SeqStatus((all ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (all ? rt.text("Der ganze Streifen ist grün: Dieses δ genügt an jeder Stelle. Die Funktion hat ein δ für alle.", "The whole strip is green: this δ works at every position. The function has one δ for all.") : ((self.choice === 0) ? rt.text("In den orangen Bereichen reicht dieses δ nicht. Verkleinere δ, bis der Streifen ganz grün ist.", "In the orange parts this δ is not enough. Make δ smaller until the whole strip is green.") : rt.text(("" + ("Für alle a unter etwa ") + rt.seqNumber(rt.seq.at(failing, 0)[1]) + (" versagt dieses δ. Verkleinere δ: Verschwindet der orange Teil jemals ganz?")), ("" + ("For all a below about ") + rt.seqNumber(rt.seq.at(failing, 0)[1]) + (" this δ fails. Make δ smaller: does the orange part ever vanish?"))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), self.choice, undefined, (() => self.a = Math.max(self.a, 0.2))), "success", all, ((_u, now) => now));
return $__builder0$2;
}
