// Erzeugt mit `npm run port-visuals` aus LessonOneStepVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const OdeMethod = rt.enum("OdeMethod", [{ n: "euler", raw: 0 }, { n: "heun", raw: 1 }, { n: "rk4", raw: 2 }]);
export function OdeMethod_name(self) {
$W2: { const $s1 = self;
if (rt.is($s1, "euler")) {
return "Euler";
break $W2; }
if (rt.is($s1, "heun")) {
return "Heun";
break $W2; }
if (rt.is($s1, "rk4")) {
return "RK4";
break $W2; }
}
}
export function OdeMethod_stages(self) {
return rt.seq.at([1, 2, 4], self.raw);
}
export function OdeMethod_step(self, t, y, h, f) {
let k1 = f(t, y);
$W2: { const $s1 = self;
if (rt.is($s1, "euler")) {
return (y + (h * k1));
break $W2; }
if (rt.is($s1, "heun")) {
let k2 = f((t + h), (y + (h * k1)));
return (y + ((h / 2) * (k1 + k2)));
break $W2; }
if (rt.is($s1, "rk4")) {
let k2$2 = f((t + (h / 2)), (y + ((h / 2) * k1)));
let k3 = f((t + (h / 2)), (y + ((h / 2) * k2$2)));
let k4 = f((t + h), (y + (h * k3)));
let sum = (((k1 + (2 * k2$2)) + (2 * k3)) + k4);
return (y + ((h / 6) * sum));
break $W2; }
}
}
export function OdeMethod_run(self, y0, h, count, f) {
let values = [y0];
$L1: for (const k of rt.iter(new rt.Range(0, Math.max(0, count), false))) {

(values = rt.seq.append(values, OdeMethod_step(self, (k * h), rt.seq.at(values, k), h, f)));
}
return values;
}
export function odeTeaSlope(y) {
return ((-0.1) * (y - 20));
}
export function odeChoice(titles, index) {
return Math.min(Math.max(index, 0), (rt.seq.count(titles) - 1));
}
export function Ctx_odeCurve(self, scale, a, b, samples = 80, color, width = 2.5, dashed = false, f) {
if (!((b > a) && (samples > 0))) {
return;
}
let path = rt.paths.empty();
$L1: for (const i of rt.iter(new rt.Range(0, samples, true))) {

let t = (a + (((b - a) * i) / samples));
let p = SeqScale_point(scale, t, f(t));
if ((i === 0)) {
(path = rt.paths.move(path, p));
} else {
(path = rt.paths.line(path, p));
}
}
rt.ctx.stroke(Ctx_odeClipped(self, scale), path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [5, 5] : [])));
}
export function Ctx_odeClipped(self, scale) {
let copy = self;
(copy = rt.ctx.clip(copy, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, Math.max(0, (scale.size.width - scale.left)), Math.max(0, ((scale.size.height - scale.bottom) + 4))))));
return copy;
}
export function Ctx_odeDash(self, scale, t, y, slope, length, color, width) {
let dx = (SeqScale_x_2(scale, 1) - SeqScale_x_2(scale, 0));
let dy = (SeqScale_y_2(scale, slope) - SeqScale_y_2(scale, 0));
let norm = Math.max(0.0001, Math.sqrt(((dx * dx) + (dy * dy))));
let p = SeqScale_point(scale, t, y);
let ux = (((dx / norm) * length) / 2); let uy = (((dy / norm) * length) / 2);
Ctx_seqLine(self, rt.point((p.x - ux), (p.y - uy)), rt.point((p.x + ux), (p.y + uy)), color, width);
}
export const OdeLegend = rt.struct("OdeLegend", 'view', [{ n: "items" }], { body: (self) => OdeLegend_body(self) });
export function OdeLegend_body(self) {
let $__builder0$4 = rt.v.a11yChildren(rt.v.hstack(undefined, 14, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(self.items), (($k1) => $k1), ((i) => {
let $__builder0$2 = rt.v.hstack(undefined, 5, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), rt.seq.at(self.items, i)[0]), 9, 9);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(self.items, i)[1]), rt.appFont(13, "semibold")), rt.color.secondary), 1), 0.8);
return rt.v.block($__builder0, $__builder1);
}));
return $__builder0$2;
}));
return $__builder0$3;
})), "combine");
return $__builder0$4;
}
export const OdeTeaVisual = rt.struct("OdeTeaVisual", 'view', [{ n: "app", w: 'State', d: () => 0 }, { n: "done", w: 'State', d: () => [0, 0] }], { body: (self) => OdeTeaVisual_body(self) });
export const OdeTeaVisual_steps = rt.lazy(() => [5, 1]);
export const OdeTeaVisual_goal = rt.lazy(() => [1, 7]);
export function OdeTeaVisual_body(self) {
let which = Math.min(Math.max(self.app, 0), 1);
let counts = rt.seq.map(new rt.Range(0, 2, false), ((i) => ((i < rt.seq.count(self.done)) ? Math.min(Math.max(rt.seq.at(self.done, i), 0), rt.seq.at(OdeTeaVisual_goal(), i)) : 0)));
let paths = rt.seq.map(new rt.Range(0, 2, false), ((i$2) => OdeMethod_run(OdeMethod.euler, 100, rt.seq.at(OdeTeaVisual_steps(), i$2), rt.seq.at(counts, i$2), ((_u, y) => odeTeaSlope(y)))));
let current = (rt.seq.last(rt.seq.at(paths, which)) ?? 100);
let minute = (rt.seq.at(counts, which) * rt.seq.at(OdeTeaVisual_steps(), which));
let finished = (rt.seq.at(counts, which) === rt.seq.at(OdeTeaVisual_goal(), which));
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("App A: alle 5 min", "App A: every 5 min"), rt.text("App B: jede min", "App B: every min")], rt.binding(self, "app"));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Teetemperatur nach ") + rt.int(Math.trunc(minute)) + (" Minuten: ") + rt.seqNumber(current, 1) + (" Grad")), ("" + ("Tea temperature after ") + rt.int(Math.trunc(minute)) + (" minutes: ") + rt.seqNumber(current, 1) + (" degrees"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 8, true), new rt.Range(40, 104, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4, 5, 6, 7], [40, 80, 100], 0);
Ctx_seqLabel(context, "60", rt.point((scale.left - 6), SeqScale_y_2(scale, 60)), rt.unit.trailing, SeqColor_good(), undefined, true);
Ctx_seqLine(context, SeqScale_point(scale, 0, 60), SeqScale_point(scale, 8, 60), SeqColor_good(), undefined, true);
Ctx_seqLabel(context, rt.text("trinkbar", "drinkable"), rt.point((SeqScale_x_2(scale, 0) + 6), (SeqScale_y_2(scale, 60) + 11)), rt.unit.leading, SeqColor_good(), undefined, true);
$L1: for (const i$3 of rt.iter([(1 - which), which])) {

let color = ((i$3 === which) ? SeqColor_point() : rt.color.tertiary);
$L2: for (const k of rt.iter(new rt.Range(0, rt.seq.count(rt.seq.at(paths, i$3)), false))) {

let p = SeqScale_point(scale, (k * rt.seq.at(OdeTeaVisual_steps(), i$3)), rt.seq.at(rt.seq.at(paths, i$3), k));
if ((k > 0)) {
Ctx_seqLine(context, SeqScale_point(scale, ((k - 1) * rt.seq.at(OdeTeaVisual_steps(), i$3)), rt.seq.at(rt.seq.at(paths, i$3), (k - 1))), p, color, ((i$3 === which) ? 3 : 2));
}
Ctx_seqDot(context, p, color, ((i$3 === which) ? 4.5 : 3.5), ((i$3 === which) && (k === (rt.seq.count(rt.seq.at(paths, i$3)) - 1))));
}
}
Ctx_seqLabel(context, "min", rt.point((size.width - 10), (size.height - 9)), rt.unit.trailing);
}));
let $__builder2$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("nach ") + rt.int(Math.trunc(minute)) + (" min")), ("" + ("after ") + rt.int(Math.trunc(minute)) + (" min")))), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(((rt.text("gerade ", "now ") + rt.seqNumber(odeTeaSlope(current), 1)) + rt.text(" Grad/min", " deg/min"))), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder3 = rt.v.color(rt.v.font(rt.v.text((rt.seqNumber(current, 1) + "°")), rt.appFont(24, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
}));
let $__builder3$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Nächster Schritt", "Next step"), "arrow.right", (!finished), (() => {
let next = counts;
next = rt.setAt(next, which, Math.min((rt.seq.at(next, which) + 1), rt.seq.at(OdeTeaVisual_goal(), which)));
self.done = next;
}));
let $__builder1$3 = null;
if (!rt.eq(counts, [0, 0])) {
let $__builder2$3 = SeqResetButton((() => self.done = [0, 0]));
let $__builder3$2 = $__builder2$3;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder4 = SeqStatus((finished ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), OdeTeaVisual_status(self, which, counts, finished));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$3, $__builder4);
})), "light", self.done);
return $__builder0$4;
}
export function OdeTeaVisual_status(self, which, counts, finished) {
if (rt.eq(counts, OdeTeaVisual_goal())) {
return rt.text("Dieselbe Regel, zwei Antworten: 5 Minuten und gut sechseinhalb. Wem glaubst du?", "The same rule, two answers: 5 minutes and a good six and a half. Whom do you believe?");
}
if (finished) {
return ((which === 0) ? rt.text("App A meldet: nach genau 5 Minuten 60 Grad. Sie hat nur ein einziges Mal nachgeschaut. Was sagt App B?", "App A reports: 60 degrees after exactly 5 minutes. It looked only once. What does app B say?") : rt.text("App B meldet: Zwischen Minute 6 und 7 fällt der Tee unter 60 Grad. Was sagt App A?", "App B reports: the tea drops below 60 degrees between minutes 6 and 7. What does app A say?"));
}
return ((which === 0) ? rt.text("App A geht 5 Minuten lang mit dem Tempo weiter, das sie jetzt misst.", "App A keeps the current rate for 5 minutes.") : rt.text("App B misst jede Minute neu. Achte darauf, wie das Tempo kleiner wird.", "App B measures again every minute. Watch how the rate gets smaller."));
}
export const OdeFieldVisual = rt.struct("OdeFieldVisual", 'view', [{ n: "rule", w: 'State', d: () => 0 }, { n: "start", w: 'State', d: () => 8.0 }], { body: (self) => OdeFieldVisual_body(self) });
export const OdeFieldVisual_Field = rt.struct("OdeFieldVisual_Field", 'plain', [{ n: "title" }, { n: "x" }, { n: "y" }, { n: "xTicks" }, { n: "yTicks" }, { n: "first" }, { n: "gap" }, { n: "slope" }, { n: "solution" }]);
export const OdeFieldVisual_fields = rt.lazy(() => [OdeFieldVisual_Field("\\(y'=-0{,}1(y-20)\\)", new rt.Range(0, 30, true), new rt.Range(0, 104, true), [0, 10, 20, 30], [0, 20, 60, 100], 0, 10, ((_u, y) => ((-0.1) * (y - 20))), ((s, t) => (20 + ((s - 20) * Math.exp(((-0.1) * t)))))), OdeFieldVisual_Field("\\(y'=y-t\\)", new rt.Range(0, 4, true), new rt.Range((-3), 7, true), [0, 1, 2, 3, 4], [(-2), 0, 2, 4, 6], 0.5, 0.1, ((t$2, y$2) => (y$2 - t$2)), ((s$2, t$3) => ((t$3 + 1) + ((s$2 - 1) * Math.exp(t$3))))), OdeFieldVisual_Field("\\(y'=\\cos t\\)", new rt.Range(0, 8, true), new rt.Range((-3), 3, true), [0, 2, 4, 6, 8], [(-2), 0, 2], (-1.5), 0.3, ((t$4, _u$2) => Math.cos(t$4)), ((s$3, t$5) => (s$3 + Math.sin(t$5))))]);
export function OdeFieldVisual_body(self) {
let key = Math.min(Math.max(self.rule, 0), (rt.seq.count(OdeFieldVisual_fields()) - 1));
let field = rt.seq.at(OdeFieldVisual_fields(), key);
let position = Math.min(Math.max(rt.round(self.start), 0), 10);
let s = (field.first + (field.gap * position));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(OdeFieldVisual_fields(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => key), set: (($0$2) => {
self.rule = $0$2;
self.start = rt.seq.at([8, 6, 5], Math.min(Math.max($0$2, 0), 2));
}) }));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Richtungsfeld mit der Lösung zum Startwert ") + rt.seqNumber(s, 1)), ("" + ("Direction field with the solution starting at ") + rt.seqNumber(s, 1))), ((context, size) => {
let scale = SeqScale(field.x, field.y, size);
Ctx_seqAxes(context, scale, field.xTicks, field.yTicks, 0);
let columns = 13; let rows = 10;
$L2: for (const i of rt.iter(new rt.Range(0, columns, false))) {

$L3: for (const j of rt.iter(new rt.Range(0, rows, false))) {

let t = (field.x.lowerBound + (((field.x.upperBound - field.x.lowerBound) * (i + 0.5)) / columns));
let y = (field.y.lowerBound + (((field.y.upperBound - field.y.lowerBound) * (j + 0.5)) / rows));
Ctx_odeDash(context, scale, t, y, field.slope(t, y), 15, rt.color.tertiary, 1.8);
}
}
$L4: for (const k of rt.iter([0, 10])) {
 if (!(!rt.eq(k, position))) continue;
let other = (field.first + (field.gap * k));
Ctx_odeCurve(context, scale, field.x.lowerBound, field.x.upperBound, undefined, rt.alpha(SeqColor_point(), 0.35), 2, undefined, (($0$3) => field.solution(other, $0$3)));
}
Ctx_odeCurve(context, scale, field.x.lowerBound, field.x.upperBound, undefined, SeqColor_point(), 3.5, undefined, (($0$4) => field.solution(s, $0$4)));
let p = SeqScale_point(scale, field.x.lowerBound, s);
Ctx_seqDot(context, p, SeqColor_marker(), 6);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((p.x - 6), (p.y - 6), 12, 12)), rt.color.ink, 1.5);
}));
let $__builder2 = SeqSlider(rt.text("Startwert y(0)", "Starting value y(0)"), rt.seqNumber(s, ((key === 0) ? 0 : 1)), rt.binding(self, "start"), new rt.Range(0, 10, true));
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, OdeFieldVisual_status(self, key, s));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", position);
return $__builder0$2;
}
export function OdeFieldVisual_status(self, key, s) {
$W2: { const $s1 = key;
if (rt.eq(0, $s1)) {
if ((Math.abs((s - 20)) < 0.5)) {
return rt.text("Start genau bei Zimmertemperatur: Die Steigung ist 0, es passiert nichts.", "Starting exactly at room temperature: the slope is 0, nothing happens.");
}
return ((s < 20) ? rt.text("Kälter als das Zimmer: Jetzt sind die Steigungen positiv, das Getränk wird wärmer. Auch diese Kurve nähert sich 20.", "Colder than the room: now the slopes are positive and the drink warms up. This curve approaches 20 too.") : rt.text("Von oben fallen die Kurven auf 20 Grad zu, anfangs schnell, später langsam. Der Startwert wird immer unwichtiger.", "From above the curves fall towards 20 degrees, fast at first, then slowly. The starting value matters less and less."));
break $W2; }
if (rt.eq(1, $s1)) {
if ((Math.abs((s - 1)) < 0.01)) {
return rt.text("Start genau bei 1: Die Lösung ist die Gerade t + 1. Schiebe um einen Schritt weiter und sieh, was passiert.", "Starting exactly at 1: the solution is the line t + 1. Move one notch and see what happens.");
}
return ((s > 1) ? rt.text("Nur etwas über 1, und die Kurve schießt nach oben. Kleine Unterschiede am Anfang werden hier riesig.", "Just above 1, and the curve shoots up. Small differences at the start become huge here.") : rt.text("Nur etwas unter 1, und die Kurve stürzt ab. Kleine Unterschiede am Anfang werden hier riesig.", "Just below 1, and the curve plunges. Small differences at the start become huge here."));
break $W2; }
{
return rt.text("Striche übereinander sind parallel, denn y kommt in der Regel nicht vor. Die Kurve verschiebt sich nur nach oben oder unten.", "Dashes above each other are parallel, because y does not occur in the rule. The curve only shifts up or down.");
break $W2; }
}
}
export const OdeEulerVisual = rt.struct("OdeEulerVisual", 'view', [{ n: "rule", w: 'State', d: () => 0 }, { n: "level", w: 'State', d: () => 1.0 }], { body: (self) => OdeEulerVisual_body(self) });
export const OdeEulerVisual_titles = rt.lazy(() => ["\\(y'=y\\)", "\\(y'=1-y\\)"]);
export const OdeEulerVisual_counts = rt.lazy(() => [1, 2, 4, 8, 16, 32]);
export function OdeEulerVisual_body(self) {
let key = odeChoice(OdeEulerVisual_titles(), self.rule);
let index = Math.min(Math.max(Math.trunc(rt.round(self.level)), 0), (rt.seq.count(OdeEulerVisual_counts()) - 1));
let n = rt.seq.at(OdeEulerVisual_counts(), index);
let h = (2 / n);
let slope = ((key === 0) ? ((_u, y) => y) : ((_u$2, y$2) => (1 - y$2)));
let exact = ((key === 0) ? (($0) => Math.exp($0)) : (($0$2) => (1 - Math.exp((-$0$2)))));
let first = ((key === 0) ? 1 : 0);
let values = OdeMethod_run(OdeMethod.euler, first, h, n, slope);
let end = (rt.seq.last(values) ?? first);
let goal = exact(2);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(OdeEulerVisual_titles(), rt.binding(self, "rule"));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Euler mit ") + rt.int(n) + (" Schritten bis t gleich 2, Fehler ") + rt.seqNumber(Math.abs((goal - end)), 3)), ("" + ("Euler with ") + rt.int(n) + (" steps up to t equals 2, error ") + rt.seqNumber(Math.abs((goal - end)), 3))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 2.12, true), ((key === 0) ? new rt.Range(0, 8, true) : new rt.Range(0, 2.15, true)), size);
Ctx_seqAxes(context, scale, [0, 1, 2], ((key === 0) ? [0, 2, 4, 6, 8] : [0, 0.5, 1, 1.5, 2]), 1);
Ctx_odeCurve(context, scale, 0, 2, undefined, SeqColor_good(), 3, undefined, exact);
$L1: for (const k of rt.iter(new rt.Range(1, Math.max(rt.seq.count(values), 2), false))) {
 if (!((k < rt.seq.count(values)))) continue;
Ctx_seqLine(context, SeqScale_point(scale, ((k - 1) * h), rt.seq.at(values, (k - 1))), SeqScale_point(scale, (k * h), rt.seq.at(values, k)), SeqColor_point(), 2.5);
}
Ctx_seqLine(context, SeqScale_point(scale, 2, end), SeqScale_point(scale, 2, goal), SeqColor_bad(), 5);
if ((n <= 16)) {
$L2: for (const k$2 of rt.iter(rt.seq.indices(values))) {

Ctx_seqDot(context, SeqScale_point(scale, (k$2 * h), rt.seq.at(values, k$2)), SeqColor_point(), ((n > 8) ? 3 : 4));
}
}
}));
let $__builder2 = OdeLegend([[SeqColor_good(), rt.text("exakt", "exact")], [SeqColor_point(), "Euler"], [SeqColor_bad(), rt.text("Fehler bei t = 2", "error at t = 2")]]);
let $__builder3 = SeqSlider(rt.text("Zahl der Schritte", "Number of steps"), (("" + rt.int(n) + (",  h = ")) + rt.seqNumber(h, 4)), rt.binding(self, "level"), new rt.Range(0, (rt.seq.count(OdeEulerVisual_counts()) - 1), true));
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, OdeEulerVisual_status(self, key, index, Math.abs((goal - end)), first, slope, goal));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", index);
return $__builder0$2;
}
export function OdeEulerVisual_status(self, key, index, error, first, slope, goal) {
let side = ((key === 0) ? rt.text("Euler landet zu tief.", "Euler ends up too low.") : rt.text("Euler landet zu hoch.", "Euler ends up too high."));
let size = ((rt.text(" Fehler am Ende: ", " Error at the end: ") + rt.seqNumber(error, 3)) + ".");
if (!((index > 0))) {
return ((side + size) + rt.text(" Ein einziger Schritt folgt der Kurve überhaupt nicht.", " A single step does not follow the curve at all."));
}
let half = rt.seq.at(OdeEulerVisual_counts(), (index - 1));
let before = Math.abs((goal - (rt.seq.last(OdeMethod_run(OdeMethod.euler, first, (2 / half), half, slope)) ?? first)));
return ((((side + size) + rt.text(" Mit halb so vielen Schritten waren es ", " With half as many steps it was ")) + rt.seqNumber(before, 3)) + ".");
}
export const OdeFanVisual = rt.struct("OdeFanVisual", 'view', [{ n: "rule", w: 'State', d: () => 0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => OdeFanVisual_body(self) });
export const OdeFanVisual_titles = rt.lazy(() => ["\\(y'=y\\)", "\\(y'=-y\\)"]);
export const OdeFanVisual_h = rt.lazy(() => 0.5);
export function OdeFanVisual_body(self) {
let key = odeChoice(OdeFanVisual_titles(), self.rule);
let lambda = ((key === 0) ? 1 : (-1));
let count = Math.min(Math.max(self.steps, 0), 4);
let values = OdeMethod_run(OdeMethod.euler, 1, OdeFanVisual_h(), 4, ((_u, y) => (lambda * y)));
let ends = rt.seq.map(new rt.Range(0, 4, true), ((k) => (rt.seq.at(values, k) * Math.exp((lambda * (2 - (k * OdeFanVisual_h())))))));
let locals = rt.seq.map(new rt.Range(1, 4, true), ((k$2) => ((rt.seq.at(values, (k$2 - 1)) * Math.exp((lambda * OdeFanVisual_h()))) - rt.seq.at(values, k$2))));
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(OdeFanVisual_titles(), ({ get: (() => key), set: (($0) => {
self.rule = $0;
self.steps = 0;
}) }));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Euler nach ") + rt.int(count) + (" von 4 Schritten mit den Nachbarlösungen")), ("" + ("Euler after ") + rt.int(count) + (" of 4 steps with neighbouring solutions"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 2.15, true), ((key === 0) ? new rt.Range(0, 8, true) : new rt.Range(0, 1.08, true)), size);
Ctx_seqAxes(context, scale, [0, 1, 2], ((key === 0) ? [0, 2, 4, 6, 8] : [0, 0.5, 1]), 1);
Ctx_odeCurve(context, scale, 0, 2, undefined, SeqColor_good(), 3, undefined, (($0$2) => Math.exp((lambda * $0$2))));
$L1: for (const k$3 of rt.iter(new rt.Range(0, count, false))) {

let t1 = ((k$3 + 1) * OdeFanVisual_h());
if (((k$3 + 1) < 4)) {
Ctx_odeCurve(context, scale, t1, 2, undefined, rt.alpha(SeqColor_good(), 0.5), 1.8, true, (($0$3) => (rt.seq.at(values, (k$3 + 1)) * Math.exp((lambda * ($0$3 - t1))))));
}
Ctx_seqLine(context, SeqScale_point(scale, t1, rt.seq.at(values, (k$3 + 1))), SeqScale_point(scale, t1, (rt.seq.at(values, (k$3 + 1)) + rt.seq.at(locals, k$3))), SeqColor_bad(), 3.5);
Ctx_seqLine(context, SeqScale_point(scale, (k$3 * OdeFanVisual_h()), rt.seq.at(values, k$3)), SeqScale_point(scale, t1, rt.seq.at(values, (k$3 + 1))), SeqColor_point(), 3);
let bar = rt.rect(SeqScale_x_2(scale, 2.05), SeqScale_y_2(scale, rt.seq.at(ends, k$3)), 9, Math.max(1, ((SeqScale_y_2(scale, rt.seq.at(ends, (k$3 + 1))) - SeqScale_y_2(scale, rt.seq.at(ends, k$3))) - 1)));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), bar, 2), rt.alpha(SeqColor_bad(), (((k$3 % 2) === 0) ? 1 : 0.6)));
}
$L2: for (const k$4 of rt.iter(new rt.Range(0, count, true))) {

Ctx_seqDot(context, SeqScale_point(scale, (k$4 * OdeFanVisual_h()), rt.seq.at(values, k$4)), SeqColor_point(), 4.5);
}
}));
let $__builder2 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = OdeFanVisual_row(self, rt.text("Sprung", "Jump"), rt.text("neu (lokal)", "new (local)"), rt.text("am Ende", "at the end"), true);
let $__builder1$2 = rt.v.each(new rt.Range(0, 4, false), (($k3) => $k3), ((k$5) => {
let $__builder0$3 = OdeFanVisual_row(self, rt.text(("" + ("Schritt ") + rt.int((k$5 + 1))), ("" + ("Step ") + rt.int((k$5 + 1)))), ((k$5 < count) ? rt.seqNumber(rt.seq.at(locals, k$5), 3, true) : "–"), ((k$5 < count) ? rt.seqNumber((rt.seq.at(ends, k$5) - rt.seq.at(ends, (k$5 + 1))), 3, true) : "–"), false);
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1$2);
})), 12), rt.v.fill(rt.v.rounded(14), rt.color.headerTint));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = SeqButton(rt.text("Nächster Schritt", "Next step"), "arrow.right", (count < 4), (() => self.steps = Math.min((count + 1), 4)));
let $__builder1$3 = null;
if ((count > 0)) {
let $__builder2$2 = SeqResetButton((() => self.steps = 0));
let $__builder3 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$3);
}));
let $__builder4 = SeqStatus(((count === 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), OdeFanVisual_status(self, key, count, locals, ends));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4);
})), "light", count);
return $__builder0$5;
}
export function OdeFanVisual_row(self, a, b, c, header) {
return rt.v.a11yChildren(rt.v.color(rt.v.tabular(rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.flex(rt.v.text(a), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
let $__builder1 = rt.v.frame(rt.v.text(b), 96, undefined, rt.al.trailing);
let $__builder2 = rt.v.frame(rt.v.text(c), 84, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), rt.appFont((header ? 13 : 15), (header ? "semibold" : "bold")))), (header ? rt.color.secondary : rt.color.ink)), "combine");
}
export function OdeFanVisual_status(self, key, count, locals, ends) {
if ((count === 0)) {
return rt.text("Grün ist die exakte Lösung. Mach den ersten Schritt: Auf welcher Kurve landest du?", "Green is the exact solution. Take the first step: which curve do you land on?");
}
if ((count === 4)) {
let total = rt.seqNumber((rt.seq.at(ends, 0) - rt.seq.at(ends, 4)), 3);
return ((key === 0) ? rt.text(("" + ("Die Endlängen ergeben zusammen den globalen Fehler ") + total + (". Frühe Sprünge sind auf dem Weg gewachsen, der erste auf mehr als das Vierfache.")), ("" + ("The final lengths add up to the global error ") + total + (". Early jumps grew on the way, the first one more than fourfold."))) : rt.text(("" + ("Die Endlängen ergeben zusammen den globalen Fehler ") + total + (". Frühe Sprünge sind auf dem Weg geschrumpft, der erste auf weniger als ein Viertel.")), ("" + ("The final lengths add up to the global error ") + total + (". Early jumps shrank on the way, the first one to less than a quarter."))));
}
let local = rt.seqNumber(rt.seq.at(locals, (count - 1)), 3, true); let end = rt.seqNumber((rt.seq.at(ends, (count - 1)) - rt.seq.at(ends, count)), 3, true);
return rt.text(("" + ("Du bist auf eine Nachbarkurve gerutscht. Der neue Sprung ist ") + local + (" groß, am rechten Rand wird daraus ") + end + "."), ("" + ("You slipped onto a neighbouring curve. The new jump is ") + local + (", at the right edge it becomes ") + end + "."));
}
export const OdeSlopeVisual = rt.struct("OdeSlopeVisual", 'view', [{ n: "slope", w: 'State', d: () => 1.0 }], { body: (self) => OdeSlopeVisual_body(self) });
export const OdeSlopeVisual_candidates = rt.lazy(() => [1.0, 2.0, 1.5]);
export function OdeSlopeVisual_body(self) {
let m = Math.min(Math.max(self.slope, 0.8), 2.2);
let goal = Math.exp(1.0);
let end = (1 + m);
let error = Math.abs((goal - end));
let hit = (error < 0.0085);
let chosen = (rt.seq.firstIndexWhere(OdeSlopeVisual_candidates(), (($0) => (Math.abs(($0 - m)) < 0.004))) ?? (-1));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Ein Schritt mit Steigung ") + rt.seqNumber(m, 2) + (", Fehler ") + rt.seqNumber(error, 2)), ("" + ("One step with slope ") + rt.seqNumber(m, 2) + (", error ") + rt.seqNumber(error, 2))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.08), 1.2, true), new rt.Range(0.7, 3.3, true), size);
Ctx_seqAxes(context, scale, [0, 1], [1, 2, 3], 0);
Ctx_odeCurve(context, scale, 0, 1, undefined, SeqColor_good(), 3.5, undefined, (($0$2) => Math.exp($0$2)));
Ctx_seqLine(context, SeqScale_point(scale, 0, 1), SeqScale_point(scale, 1, end), SeqColor_point(), 3);
if ((!hit)) {
Ctx_seqLine(context, SeqScale_point(scale, 1, end), SeqScale_point(scale, 1, goal), SeqColor_bad(), 5);
}
Ctx_odeDash(context, scale, 0, 1, 1, 34, rt.color.ink, 3);
Ctx_odeDash(context, scale, 1, 2, 2, 34, rt.color.ink, 3);
Ctx_seqLabel(context, "k₁ = 1", rt.point((SeqScale_x_2(scale, 0) + 8), (SeqScale_y_2(scale, 1) + 16)), rt.unit.leading, rt.color.ink, 13, true);
Ctx_seqLabel(context, "k₂ = 2", rt.point((SeqScale_x_2(scale, 1) - 2), (SeqScale_y_2(scale, 2) + 27)), undefined, rt.color.ink, 13, true);
Ctx_seqDot(context, SeqScale_point(scale, 0, 1), SeqColor_point());
Ctx_seqDot(context, SeqScale_point(scale, 1, goal), SeqColor_good());
Ctx_seqDot(context, SeqScale_point(scale, 1, end), SeqColor_point(), 5, true);
}));
let $__builder1 = SeqSlider(rt.text("Deine Steigung", "Your slope"), rt.seqNumber(m, 2, true), rt.binding(self, "slope"), new rt.Range(0.8, 2.2, true), 0.01);
let $__builder2 = SeqChips([rt.text("Anfang", "Start"), rt.text("Ende", "End"), rt.text("Mittelwert", "Average")], ({ get: (() => chosen), set: (($0$3) => self.slope = rt.seq.at(OdeSlopeVisual_candidates(), Math.min(Math.max($0$3, 0), 2))) }));
let $__builder3 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), OdeSlopeVisual_status(self, m, chosen, hit, error));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", hit, ((_u, now) => now));
return $__builder0$2;
}
export function OdeSlopeVisual_status(self, m, chosen, hit, error) {
let e = rt.seqNumber(error, 2);
if (hit) {
return rt.text("Getroffen. Die perfekte Steigung ist etwa 1,72. Sie liegt zwischen der am Anfang und der am Ende.", "Hit. The perfect slope is about 1.72. It lies between the one at the start and the one at the end.");
}
$W2: { const $s1 = chosen;
if (rt.eq(0, $s1)) {
return rt.text(("" + ("Das ist Euler: die Steigung vom Anfang. Es fehlen ") + e + "."), ("" + ("This is Euler: the slope from the start. It is ") + e + (" short.")));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text(("" + ("Die Steigung vom geschätzten Ende, dem Punkt (1, 2). Jetzt sind es ") + e + (" zu viel.")), ("" + ("The slope from the estimated end, the point (1, 2). Now it is ") + e + (" too much.")));
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text(("" + ("Der Mittelwert aus beiden. Es fehlen nur noch ") + e + (", viel besser als bei Euler.")), ("" + ("The average of both. Only ") + e + (" are missing, much better than Euler.")));
break $W2; }
{
return (((1 + m) < Math.exp(1.0)) ? rt.text(("" + ("Zu flach: Am rechten Rand fehlen ") + e + "."), ("" + ("Too flat: ") + e + (" are missing at the right edge."))) : rt.text(("" + ("Zu steil: Am rechten Rand sind es ") + e + (" zu viel.")), ("" + ("Too steep: it is ") + e + (" too much at the right edge."))));
break $W2; }
}
}
export const OdeStagesVisual = rt.struct("OdeStagesVisual", 'view', [{ n: "stage", w: 'State', d: () => 0 }], { body: (self) => OdeStagesVisual_body(self) });
export const OdeStagesVisual_points = rt.lazy(() => [[0, 1, 1], [0.5, 1.5, 1.5], [0.5, 1.75, 1.75], [1, 2.75, 2.75]]);
export const OdeStagesVisual_result = rt.lazy(() => (1 + (10.25 / 6)));
export const OdeStagesVisual_names = rt.lazy(() => ["k₁", "k₂", "k₃", "k₄"]);
export function OdeStagesVisual_body(self) {
let shown = Math.min(Math.max(self.stage, 0), 5);
let $__builder0$6 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(260, rt.text(("" + ("RK4-Schritt mit ") + rt.int(Math.min(shown, 4)) + (" von 4 Messungen")), ("" + ("RK4 step with ") + rt.int(Math.min(shown, 4)) + (" of 4 measurements"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.08), 1.2, true), new rt.Range(0.7, 3.3, true), size);
Ctx_seqAxes(context, scale, [0, 1], [1, 2, 3], 0);
Ctx_seqLabel(context, "½", rt.point(SeqScale_x_2(scale, 0.5), (size.height - 9)));
Ctx_odeCurve(context, scale, 0, 1, undefined, SeqColor_good(), 3, undefined, (($0) => Math.exp($0)));
if (((shown >= 1) && (shown <= 4))) {
$L1: for (const i of rt.iter(new rt.Range(0, shown, false))) {

let p = rt.seq.at(OdeStagesVisual_points(), i);
let newest = (i === (shown - 1));
if (((i > 0) && newest)) {
Ctx_seqLine(context, SeqScale_point(scale, 0, 1), SeqScale_point(scale, p[0], p[1]), SeqColor_point(), 2, true);
}
Ctx_odeDash(context, scale, p[0], p[1], p[2], (newest ? 50 : 34), (newest ? SeqColor_point() : rt.color.secondary), (newest ? 4 : 2.5));
Ctx_seqDot(context, SeqScale_point(scale, p[0], p[1]), (newest ? SeqColor_point() : rt.color.secondary), (newest ? 5 : 3.5));
}
}
if ((shown === 5)) {
Ctx_seqLine(context, SeqScale_point(scale, 0, 1), SeqScale_point(scale, 1, OdeStagesVisual_result()), SeqColor_point(), 3.5);
Ctx_seqDot(context, SeqScale_point(scale, 1, OdeStagesVisual_result()), SeqColor_point(), 5, true);
}
Ctx_seqDot(context, SeqScale_point(scale, 0, 1), SeqColor_point(), 4.5);
}));
let $__builder1$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 4, false), (($k2) => $k2), ((i$2) => {
let $__builder0$3 = rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 2, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.seq.at(OdeStagesVisual_names(), i$2)), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(((i$2 < shown) ? rt.seqNumber(rt.seq.at(OdeStagesVisual_points(), i$2)[2], 2) : "?")), rt.appFont(17, "bold")), rt.color.ink);
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((((i$2 === 1) || (i$2 === 2)) ? rt.text("zählt 2×", "counts 2×") : rt.text("zählt 1×", "counts 1×"))), rt.appFont(12)), rt.color.secondary);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
})), undefined, undefined, Infinity), "vertical", 8), rt.v.fill(rt.v.rounded(12), ((i$2 === (shown - 1)) ? rt.color.accentSoft : rt.color.headerTint))), "combine");
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder2$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqButton(((shown < 4) ? rt.text("Steigung messen", "Measure slope") : rt.text("Echter Schritt", "Real step")), "arrow.right", (shown < 5), (() => self.stage = Math.min((shown + 1), 5)));
let $__builder1$3 = null;
if ((shown > 0)) {
let $__builder2$2 = SeqResetButton((() => self.stage = 0));
let $__builder3 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$5, $__builder1$3);
}));
let $__builder3$2 = SeqStatus(((shown === 5) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), OdeStagesVisual_text(shown));
return rt.v.block($__builder0, $__builder1$2, $__builder2$3, $__builder3$2);
})), "light", shown);
return $__builder0$6;
}
export function OdeStagesVisual_text(stage) {
$W2: { const $s1 = stage;
if (rt.eq(0, $s1)) {
return rt.text("Start bei 1, die grüne Kurve ist das Ziel. Miss die erste Steigung.", "Start at 1, the green curve is the target. Measure the first slope.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("k₁ ist die Steigung am Anfang. Damit geht es gleich bis zur Mitte.", "k₁ is the slope at the start. It leads us to the middle next.");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Mit k₁ zur Mitte gegangen, dort ist es steiler: 1,5.", "Went to the middle with k₁; it is steeper there: 1.5.");
break $W2; }
if (rt.eq(3, $s1)) {
return rt.text("Zurück zum Start und mit k₂ noch einmal zur Mitte. Der Punkt liegt jetzt näher an der Kurve.", "Back to the start and to the middle again with k₂. The point is closer to the curve now.");
break $W2; }
if (rt.eq(4, $s1)) {
return rt.text("Mit k₃ bis zum Ende: dort ist die Steigung 2,75. Jetzt sind alle vier Messungen da.", "To the end with k₃: the slope there is 2.75. Now all four measurements are there.");
break $W2; }
{
return rt.text("Mit dem gewichteten Mittel 1,708 landet der Schritt bei 2,708. Exakt ist 2,718.", "With the weighted average 1.708 the step ends at 2.708. The exact value is 2.718.");
break $W2; }
}
}
export const OdeRaceVisual = rt.struct("OdeRaceVisual", 'view', [{ n: "level", w: 'State', d: () => 0.0 }], { body: (self) => OdeRaceVisual_body(self) });
export const OdeRaceVisual_errors = rt.lazy(() => rt.seq.map(new rt.Range(0, 8, true), ((j) => {
let work = (4 << j);
return rt.seq.map(OdeMethod.allCases, ((method) => {
let n = Math.trunc(work / OdeMethod_stages(method));
return Math.abs((Math.exp(1.0) - (rt.seq.last(OdeMethod_run(method, 1, (1 / n), n, ((_u, y) => y))) ?? 1)));
}));
})));
export function OdeRaceVisual_body(self) {
let j = Math.min(Math.max(Math.trunc(rt.round(self.level)), 0), 8);
let work = (4 << j);
let row = rt.seq.at(OdeRaceVisual_errors(), j);
let $__builder0$8 = rt.v.haptic(SeqCard((() => {
let $__builder0$7 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 14, (() => {
let $__builder0$6 = rt.v.each(OdeMethod.allCases, (($k1) => $k1.raw), ((method) => {
let error = rt.seq.at(row, method.raw);
let digits = Math.max(0.15, (-Math.log10(Math.max(error, 1e-13))));
let steps = Math.trunc(work / OdeMethod_stages(method));
let $__builder0$5 = rt.v.a11yChildren(rt.v.vstack(0, 5, (() => {
let $__builder0$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(OdeMethod_name(method)), rt.appFont(16, "bold")), rt.color.ink);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(((steps === 1) ? rt.text("1 Schritt", "1 step") : rt.text(("" + rt.int(steps) + (" Schritte")), ("" + rt.int(steps) + (" steps"))))), rt.appFont(13)), rt.color.secondary);
let $__builder2 = rt.v.spacer();
let $__builder3 = null;
if ((j > 0)) {
let $__builder4 = rt.v.color(rt.v.font(rt.v.text((rt.text("Fehler ÷ ", "error ÷ ") + rt.seqNumber((rt.seq.at(rt.seq.at(OdeRaceVisual_errors(), (j - 1)), method.raw) / Math.max(error, 1e-16)), 1))), rt.appFont(14, "bold")), rt.color.success);
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
let $__builder1$3 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$4 = rt.v.zstack(rt.al.leading, (() => {
let $__builder0$3 = rt.v.fill(rt.v.rounded(6), rt.alpha(rt.color.tertiary, 0.15));
let $__builder1$2 = rt.v.frame(rt.v.fill(rt.v.rounded(6), rt.alpha(SeqColor_point(), rt.seq.at([0.45, 0.7, 1], method.raw))), Math.min(geo.size.width, ((geo.size.width * digits) / 12)));
return rt.v.block($__builder0$3, $__builder1$2);
}));
return $__builder0$4;
})), undefined, 18);
let $__builder2$2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((rt.text("Fehler ", "error ") + OdeRaceVisual_text(error))), rt.appFont(14, "semibold"))), rt.color.secondary);
return rt.v.block($__builder0$2, $__builder1$3, $__builder2$2);
})), "combine");
return $__builder0$5;
}));
return $__builder0$6;
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder1$4 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text("Je länger der Balken, desto mehr Nachkommastellen von e stimmen.", "The longer the bar, the more decimals of e are correct.")), rt.appFont(13)), rt.color.secondary), false, true);
let $__builder2$3 = SeqSlider(rt.text("Auswertungen von f", "Evaluations of f"), ("" + rt.int(work)), rt.binding(self, "level"), new rt.Range(0, 8, true));
let $__builder3$2 = SeqStatus(((j >= 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((j === 0) ? rt.text("Vier Auswertungen für jeden. Schon hier liegt RK4 vorn, mit einem einzigen Schritt. Verdopple den Aufwand.", "Four evaluations for each. RK4 already leads, with a single step. Double the effort.") : ((j < 4) ? rt.text("Achte auf die grünen Zahlen: Um welchen Faktor schrumpft der Fehler bei doppeltem Aufwand?", "Watch the green numbers: by what factor does the error shrink when the effort doubles?") : rt.text("Die Faktoren nähern sich 2, 4 und 16. Das sind 2 hoch Ordnung: 1, 2 und 4.", "The factors approach 2, 4 and 16. That is 2 to the order: 1, 2 and 4."))));
return rt.v.block($__builder0$7, $__builder1$4, $__builder2$3, $__builder3$2);
})), "selection", j);
return $__builder0$8;
}
export function OdeRaceVisual_text(error) {
if (!((error > 0) && Number.isFinite(error))) {
return "0";
}
if ((error >= 0.001)) {
return rt.seqNumber(error, 4);
}
let exponent = Math.trunc(Math.floor(Math.log10(error)));
let mantissa = (error / Math.pow(10, exponent));
if ((mantissa >= 9.95)) {
mantissa = 1;
(exponent = (exponent + 1));
}
let digits = rt.dict([["0", "⁰"], ["1", "¹"], ["2", "²"], ["3", "³"], ["4", "⁴"], ["5", "⁵"], ["6", "⁶"], ["7", "⁷"], ["8", "⁸"], ["9", "⁹"], ["-", "⁻"]]);
return ((rt.seqNumber(mantissa, 1) + " · 10") + rt.seq.joined(rt.seq.map(rt.int(exponent), (($0) => (rt.dictGet(digits, $0) ?? "")))));
}
export const OdePhaseVisual = rt.struct("OdePhaseVisual", 'view', [{ n: "method", w: 'State', d: () => 0 }, { n: "steps", w: 'State', d: () => 20.0 }], { body: (self) => OdePhaseVisual_body(self) });
export const OdePhaseVisual_last = rt.lazy(() => 189);
export const OdePhaseVisual_paths = rt.lazy(() => rt.seq.map(OdeMethod.allCases, ((method) => {
let points = [rt.point(1, 0)];
let h = 0.1;
$L1: for (const k of rt.iter(new rt.Range(0, OdePhaseVisual_last(), false))) {

let y = rt.seq.at(points, k).x; let v = rt.seq.at(points, k).y;
let ky1 = v; let kv1 = (-y);
let dy = ky1; let dv = kv1;
if (rt.eq(method, OdeMethod.heun)) {
let ky2 = (v + (h * kv1)); let kv2 = (-(y + (h * ky1)));
dy = ((ky1 + ky2) / 2);
dv = ((kv1 + kv2) / 2);
} else if (rt.eq(method, OdeMethod.rk4)) {
let ky2$2 = (v + ((h / 2) * kv1)); let kv2$2 = (-(y + ((h / 2) * ky1)));
let ky3 = (v + ((h / 2) * kv2$2)); let kv3 = (-(y + ((h / 2) * ky2$2)));
let ky4 = (v + (h * kv3)); let kv4 = (-(y + (h * ky3)));
dy = ((((ky1 + (2 * ky2$2)) + (2 * ky3)) + ky4) / 6);
dv = ((((kv1 + (2 * kv2$2)) + (2 * kv3)) + kv4) / 6);
}
(points = rt.seq.append(points, rt.point((y + (h * dy)), (v + (h * dv)))));
}
return points;
})));
export function OdePhaseVisual_body(self) {
let key = Math.min(Math.max(self.method, 0), (rt.seq.count(OdeMethod.allCases) - 1));
let count = Math.min(Math.max(Math.trunc(rt.round(self.steps)), 0), OdePhaseVisual_last());
let points = rt.seq.at(OdePhaseVisual_paths(), key);
let now = rt.seq.at(points, count);
let radius = Math.sqrt(((now.x * now.x) + (now.y * now.y)));
let rounds = ((count * 0.1) / (2 * Math.PI));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(OdeMethod.allCases, (() => { let $kp$ = (($k1) => OdeMethod_name($k1)); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "method"));
let $__builder1 = SeqPlot(300, rt.text(("" + OdeMethod_name(rt.seq.at(OdeMethod.allCases, key)) + (" nach ") + rt.int(count) + (" Schritten, Abstand zur Mitte ") + rt.seqNumber(radius, 2)), ("" + OdeMethod_name(rt.seq.at(OdeMethod.allCases, key)) + (" after ") + rt.int(count) + (" steps, distance from the centre ") + rt.seqNumber(radius, 2))), ((context, size) => {
let unit = (Math.min(size.width, size.height) / 5.6);
let center = rt.point((size.width / 2), (size.height / 2));
function place(p) {
return rt.point((center.x + (p.x * unit)), (center.y - (p.y * unit)));
}
Ctx_seqLine(context, rt.point(10, center.y), rt.point((size.width - 10), center.y), rt.alpha(rt.color.tertiary, 0.5), 1);
Ctx_seqLine(context, rt.point(center.x, 10), rt.point(center.x, (size.height - 10)), rt.alpha(rt.color.tertiary, 0.5), 1);
Ctx_seqLabel(context, rt.text("Ort y", "position y"), rt.point((size.width - 10), (center.y + 22)), rt.unit.trailing);
Ctx_seqLabel(context, rt.text("Geschwindigkeit v", "velocity v"), rt.point((center.x + 7), 14), rt.unit.leading);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - unit), (center.y - unit), (2 * unit), (2 * unit))), SeqColor_good(), 3);
let path = rt.paths.empty();
(path = rt.paths.move(path, place(rt.seq.at(points, 0))));
$L2: for (const k of rt.iter(new rt.Range(0, count, false))) {

(path = rt.paths.line(path, place(rt.seq.at(points, (k + 1)))));
}
rt.ctx.stroke(context, path, SeqColor_point(), rt.strokeStyle(2, "round", "round"));
let end = place(now);
Ctx_seqLine(context, center, end, ((radius > 1.05) ? SeqColor_bad() : rt.color.tertiary), 1.5, true);
Ctx_seqDot(context, end, SeqColor_point(), 6, true);
}));
let $__builder2 = OdeLegend([[SeqColor_good(), rt.text("exakt: Kreis", "exact: circle")], [SeqColor_point(), OdeMethod_name(rt.seq.at(OdeMethod.allCases, key))]]);
let $__builder3 = SeqSlider(rt.text("Schritte", "Steps"), (rt.text(("" + rt.int(count) + (",  Umläufe: ")), ("" + rt.int(count) + (",  rounds: "))) + rt.seqNumber(rounds, 1, true)), rt.binding(self, "steps"), new rt.Range(0, OdePhaseVisual_last(), true));
let $__builder4 = SeqStatus((((key === 0) && (radius > 1.05)) ? SeqStatus_Mood.bad : ((count > 126) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), OdePhaseVisual_status(self, key, count, radius));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export function OdePhaseVisual_status(self, key, count, radius) {
let r = rt.seqNumber(radius, 2, true);
if ((count < 10)) {
return rt.text("Die Kugel wird losgelassen: Ort 1, Geschwindigkeit 0. Schiebe die Schritte nach rechts.", "The ball is released: position 1, velocity 0. Move the steps to the right.");
}
if ((key === 0)) {
return rt.text(("" + ("Abstand zur Mitte: ") + r + (" statt 1. Euler läuft auf einer Spirale nach außen, die Kugel schwingt immer weiter.")), ("" + ("Distance from the centre: ") + r + (" instead of 1. Euler spirals outwards, the ball swings wider and wider.")));
}
return rt.text(("" + ("Abstand zur Mitte: ") + r + (". Der Weg bleibt auf dem Kreis, soweit man es sehen kann.")), ("" + ("Distance from the centre: ") + r + (". The path stays on the circle as far as you can see.")));
}
export const OdeMilkVisual = rt.struct("OdeMilkVisual", 'view', [{ n: "level", w: 'State', d: () => 0.0 }], { body: (self) => OdeMilkVisual_body(self) });
export const OdeMilkVisual_tolerances = rt.lazy(() => [2, 1, 0.5, 0.1]);
export const OdeMilkVisual_Run = rt.struct("OdeMilkVisual_Run", 'plain', [{ n: "points" }, { n: "rejected" }, { n: "error" }]);
export function OdeMilkVisual_slope(t, y) {
let width = 0.25;
let u = ((t - 4) / width);
let pour = ((15 / (width * Math.sqrt((2 * Math.PI)))) * Math.exp((((-u) * u) / 2)));
return (((-0.1) * (y - 20)) - pour);
}
export const OdeMilkVisual_reference = rt.lazy(() => OdeMethod_run(OdeMethod.rk4, 100, 0.01, 1000, ((t, y) => OdeMilkVisual_slope(t, y))));
export function OdeMilkVisual_exact(t) {
let position = Math.min(Math.max((t * 100), 0), 999.999);
let i = Math.trunc(position);
return (rt.seq.at(OdeMilkVisual_reference(), i) + ((rt.seq.at(OdeMilkVisual_reference(), (i + 1)) - rt.seq.at(OdeMilkVisual_reference(), i)) * (position - i)));
}
export const OdeMilkVisual_runs = rt.lazy(() => rt.seq.map(OdeMilkVisual_tolerances(), ((tol) => {
let t = 0.0; let y = 100.0; let h = 0.5; let rejected = 0;
let points = [[0, 100]];
$L2: for (const $i1 of rt.iter(new rt.Range(0, 400, false))) {
 if (!(((10 - t) > 1e-9))) continue;
h = Math.min(h, (10 - t), 1, ...[]);
let k1 = OdeMilkVisual_slope(t, y);
let k2 = OdeMilkVisual_slope((t + h), (y + (h * k1)));
let err = ((h / 2) * Math.abs((k2 - k1)));
if ((err <= tol)) {
(t = (t + h));
(y = (y + ((h / 2) * (k1 + k2))));
(points = rt.seq.append(points, [t, y]));
} else {
(rejected = (rejected + 1));
}
let factor = (0.9 * Math.sqrt((tol / Math.max(err, 1e-12))));
(h = (h * Math.min(3, Math.max(0.2, factor))));
}
let error = (rt.seq.max(rt.seq.map(points, (($0) => Math.abs(($0[1] - OdeMilkVisual_exact($0[0])))))) ?? 0);
return OdeMilkVisual_Run(points, rejected, error);
})));
export function OdeMilkVisual_body(self) {
let index = Math.min(Math.max(Math.trunc(rt.round(self.level)), 0), (rt.seq.count(OdeMilkVisual_tolerances()) - 1));
let run = rt.seq.at(OdeMilkVisual_runs(), index);
let inside = rt.seq.count(rt.seq.filter(run.points, (($0) => (($0[0] >= 3.25) && ($0[0] <= 4.75)))));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(270, rt.text(("" + ("Tee mit Milch, ") + rt.int((rt.seq.count(run.points) - 1)) + (" Schritte, größter Fehler ") + rt.seqNumber(run.error, 2) + (" Grad")), ("" + ("Tea with milk, ") + rt.int((rt.seq.count(run.points) - 1)) + (" steps, largest error ") + rt.seqNumber(run.error, 2) + (" degrees"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 10.2, true), new rt.Range(30, 104, true), size, undefined, 48);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, 3.5), 0, (SeqScale_x_2(scale, 4.5) - SeqScale_x_2(scale, 3.5)), (size.height - 22))), rt.alpha(SeqColor_marker(), 0.28));
Ctx_seqAxes(context, scale, [0, 2, 4, 6, 8, 10], [40, 60, 80, 100], 0);
Ctx_seqLabel(context, rt.text("Milch", "milk"), rt.point(SeqScale_x_2(scale, 4), 14), undefined, rt.color.ink, 12, true);
Ctx_odeCurve(context, scale, 0, 10, 250, SeqColor_good(), 3, undefined, (($0$2) => OdeMilkVisual_exact($0$2)));
$L1: for (const k of rt.iter(rt.seq.indices(run.points))) {

let p = rt.seq.at(run.points, k);
if ((k > 0)) {
Ctx_seqLine(context, SeqScale_point(scale, rt.seq.at(run.points, (k - 1))[0], rt.seq.at(run.points, (k - 1))[1]), SeqScale_point(scale, p[0], p[1]), SeqColor_point(), 2);
}
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, p[0]), (size.height - 38)), rt.point(SeqScale_x_2(scale, p[0]), (size.height - 24)), SeqColor_point(), 1.5);
}
$L2: for (const p$2 of rt.iter(run.points)) {

Ctx_seqDot(context, SeqScale_point(scale, p$2[0], p$2[1]), SeqColor_point(), 3.2);
}
}));
let $__builder1 = OdeLegend([[SeqColor_good(), rt.text("sehr fein gerechnet", "computed very finely")], [SeqColor_point(), rt.text("Schritte der App", "steps of the app")]]);
let $__builder2$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + rt.int((rt.seq.count(run.points) - 1)) + (" Schritte, ") + rt.int(run.rejected) + (" verworfen")), ("" + rt.int((rt.seq.count(run.points) - 1)) + (" steps, ") + rt.int(run.rejected) + (" rejected")))), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer(6);
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(((rt.text("Fehler bis ", "error up to ") + rt.seqNumber(run.error, 2)) + "°")), rt.appFont(15, "bold")), ((run.error > 1) ? SeqColor_bad() : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Toleranz je Schritt", "Tolerance per step"), (rt.seqNumber(rt.seq.at(OdeMilkVisual_tolerances(), index), 1) + rt.text(" Grad", " deg")), rt.binding(self, "level"), new rt.Range(0, (rt.seq.count(OdeMilkVisual_tolerances()) - 1), true));
let $__builder4 = SeqStatus(((index === 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.good), ((index === 0) ? rt.text("Die App springt fast über die Milch hinweg und merkt kaum etwas davon. Danach zeigt sie viel zu warmen Tee an.", "The app almost jumps over the milk and hardly notices it. Afterwards it shows tea that is far too warm.") : rt.text(("" + ("Rund um die Milch liegen ") + rt.int(inside) + (" der ") + rt.int(rt.seq.count(run.points)) + (" Messpunkte dicht beieinander. Davor und danach sind die Schritte groß.")), ("" + ("Around the milk, ") + rt.int(inside) + (" of the ") + rt.int(rt.seq.count(run.points)) + (" points lie close together. Before and after, the steps are large.")))));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "selection", index);
return $__builder0$3;
}
