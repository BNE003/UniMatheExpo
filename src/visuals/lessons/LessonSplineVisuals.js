// Erzeugt mit `npm run port-visuals` aus LessonSplineVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function splSolve(diagonal, right) {
let n = Math.min(rt.seq.count(diagonal), rt.seq.count(right));
if (!((n > 0))) {
return [];
}
let d = [...rt.iter(rt.seq.prefix(diagonal, n))]; let r = [...rt.iter(rt.seq.prefix(right, n))];
$L1: for (const i of rt.iter(new rt.Range(1, Math.max(1, n), false))) {

let factor = (1 / rt.seq.at(d, (i - 1)));
(d = rt.setAt(d, i, (rt.seq.at(d, i) - factor)));
(r = rt.setAt(r, i, (rt.seq.at(r, i) - (factor * rt.seq.at(r, (i - 1))))));
}
let m = r;
m = rt.setAt(m, (n - 1), (rt.seq.at(r, (n - 1)) / rt.seq.at(d, (n - 1))));
$L2: for (const i$2 of rt.iter(rt.seq.stride((n - 2), 0, (-1), true))) {

m = rt.setAt(m, i$2, ((rt.seq.at(r, i$2) - rt.seq.at(m, (i$2 + 1))) / rt.seq.at(d, i$2)));
}
return m;
}
export function splRight(y) {
if (!((rt.seq.count(y) > 2))) {
return [];
}
return rt.seq.map(new rt.Range(1, (rt.seq.count(y) - 1), false), ((i) => {
let outer = (rt.seq.at(y, (i - 1)) + rt.seq.at(y, (i + 1)));
return (6 * (outer - (2 * rt.seq.at(y, i))));
}));
}
export function splNatural(y) {
let right = splRight(y);
return rt.seq.concat(rt.seq.concat([0], splSolve(rt.seq.map(right, ((_u) => 4)), right)), [0]);
}
export function splClamped(y, a, b) {
if (!((rt.seq.count(y) > 2))) {
return rt.seq.map(y, ((_u) => 0));
}
let n = (rt.seq.count(y) - 1);
let first = (6 * ((rt.seq.at(y, 1) - rt.seq.at(y, 0)) - a));
let last = (6 * (b - (rt.seq.at(y, n) - rt.seq.at(y, (n - 1)))));
let inner = splRight(y);
return splSolve(rt.seq.concat(rt.seq.concat([2], rt.seq.map(inner, ((_u$2) => 4))), [2]), rt.seq.concat(rt.seq.concat([first], inner), [last]));
}
export function splValue(y, m, x) {
if (!((rt.seq.count(y) > 1) && (rt.seq.count(y) === rt.seq.count(m)) && Number.isFinite(x))) {
return 0;
}
let i = Math.trunc(Math.min(Math.max(x, 0), (rt.seq.count(y) - 1.5)));
let t = (x - i);
let turn = (((2 * rt.seq.at(m, i)) + rt.seq.at(m, (i + 1))) / 6);
let start = ((rt.seq.at(y, (i + 1)) - rt.seq.at(y, i)) - turn);
let cubic = ((rt.seq.at(m, (i + 1)) - rt.seq.at(m, i)) / 6);
let bend = ((rt.seq.at(m, i) / 2) + (t * cubic));
return (rt.seq.at(y, i) + (t * (start + (t * bend))));
}
export const SplReadout = rt.struct("SplReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => SplReadout_body(self) });
export function SplReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(20, "display"))), self.color), 1), 0.6);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function Ctx_splCurve(self, scale, a, b, color, width = 3.5, dashed = false, f) {
if (!((b > a))) {
return;
}
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, 120, true), ((k) => {
let x = (a + (((b - a) * k) / 120));
return SeqScale_point(scale, x, f(x));
}))));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [6, 6] : [])));
}
export function Ctx_splBendStrip(self, scale, m, color) {
Ctx_seqLine(self, SeqScale_point(scale, scale.x.lowerBound, 0), SeqScale_point(scale, scale.x.upperBound, 0), rt.color.tertiary, 1.5);
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(rt.seq.enumerated(m), (($0) => SeqScale_point(scale, $0[0], $0[1])))));
rt.ctx.stroke(self, path, color, rt.strokeStyle(3, "round", "round"));
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(m))) {
if (!(true)) continue; let i = $i1[0]; let value = $i1[1];
Ctx_seqDot(self, SeqScale_point(scale, i, value), color, 4);
}
}
export function Ctx_splTangent(self, scale, x, y, slope, side, color) {
let dx = (SeqScale_x_2(scale, 1) - SeqScale_x_2(scale, 0)); let dy = (SeqScale_y_2(scale, slope) - SeqScale_y_2(scale, 0));
let length = Math.max(1, Math.hypot(dx, dy)); let start = SeqScale_point(scale, x, y);
let end = rt.point((start.x + (((side * 40) * dx) / length)), (start.y + (((side * 40) * dy) / length)));
Ctx_seqLine(self, start, end, color, 3);
}
export const SplSeamVisual = rt.struct("SplSeamVisual", 'view', [{ n: "height", w: 'State', d: () => 2.7 }, { n: "slope", w: 'State', d: () => (-0.3) }, { n: "bend", w: 'State', d: () => 0.6 }], { body: (self) => SplSeamVisual_body(self) });
export const SplSeamVisual_target = rt.lazy(() => [2.0, 0.3, (-0.4)]);
export function SplSeamVisual_body(self) {
let h0 = self.height; let m0 = self.slope; let k0 = self.bend;
let hole = (Math.abs((h0 - SplSeamVisual_target()[0])) > 0.05);
let kink = (Math.abs((m0 - SplSeamVisual_target()[1])) > 0.05);
let jerk = (Math.abs((k0 - SplSeamVisual_target()[2])) > 0.05);
let done = (((!hole) && (!kink)) && (!jerk));
let color = (done ? SeqColor_good() : SeqColor_marker());
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text("Zwei Schienenstücke, die bei der Naht zusammenstoßen", "Two pieces of track meeting at the seam"), ((context, size) => {
let scale = SeqScale(new rt.Range((-2), 2, true), new rt.Range(0, 4, true), size, undefined, 14);
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 0, 4), rt.color.tertiary, 1.5, true);
Ctx_seqLabel(context, rt.text("Naht", "seam"), rt.point((SeqScale_x_2(scale, 0) + 6), 14), rt.unit.leading, undefined, undefined, true);
$L1: for (const x of rt.iter([(-1.5), (-1), (-0.5)])) {

Ctx_seqLine(context, SeqScale_point(scale, x, 0), SeqScale_point(scale, x, SplSeamVisual_left(x)), rt.alpha(rt.color.tertiary, 0.6), 2);
}
Ctx_splCurve(context, scale, (-2), 0, SeqColor_point(), 5, undefined, (($0) => SplSeamVisual_left($0)));
Ctx_splCurve(context, scale, 0, 2, color, 5, undefined, (($0$2) => ((h0 + (m0 * $0$2)) + (((k0 / 2) * $0$2) * $0$2))));
Ctx_seqDot(context, SeqScale_point(scale, 0, SplSeamVisual_target()[0]), SeqColor_point(), 5);
Ctx_seqDot(context, SeqScale_point(scale, 0, h0), (hole ? SeqColor_bad() : color), 5);
}));
let $__builder1$2 = rt.v.vstack(0, 5, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Krümmung entlang der Bahn", "Curvature along the track")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = SeqPlot(74, rt.text(("" + ("Krümmung links −0,4, rechts ") + rt.seqNumber(k0, 1)), ("" + ("Curvature −0.4 on the left, ") + rt.seqNumber(k0, 1) + (" on the right"))), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-2), 2, true), new rt.Range((-1.2), 1.2, true), size$2, undefined, 10);
Ctx_seqAxes(context$2, scale$2, [], [0], 0);
if (jerk) {
Ctx_seqLine(context$2, SeqScale_point(scale$2, 0, SplSeamVisual_target()[2]), SeqScale_point(scale$2, 0, k0), SeqColor_bad(), 3, true);
}
Ctx_seqLine(context$2, SeqScale_point(scale$2, (-2), SplSeamVisual_target()[2]), SeqScale_point(scale$2, 0, SplSeamVisual_target()[2]), SeqColor_point(), 4);
Ctx_seqLine(context$2, SeqScale_point(scale$2, 0, k0), SeqScale_point(scale$2, 2, k0), color, 4);
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Höhe rechts", "Height on the right"), rt.seqNumber(h0, 1, true), rt.binding(self, "height"), new rt.Range(1, 3, true), 0.1);
let $__builder3 = SeqSlider(rt.text("Steigung rechts", "Slope on the right"), rt.seqNumber(m0, 1, true), rt.binding(self, "slope"), new rt.Range((-1), 1, true), 0.1);
let $__builder4 = SeqSlider(rt.text("Krümmung rechts", "Curvature on the right"), rt.seqNumber(k0, 1, true), rt.binding(self, "bend"), new rt.Range((-1), 1, true), 0.1);
let $__builder5 = SplSeamVisual_status(self, hole, kink, jerk);
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", done, ((_u, now) => now));
return $__builder0$3;
}
export function SplSeamVisual_left(x) {
return ((SplSeamVisual_target()[0] + (SplSeamVisual_target()[1] * x)) + (((SplSeamVisual_target()[2] / 2) * x) * x));
}
export function SplSeamVisual_status(self, hole, kink, jerk) {
if (hole) {
let gap = rt.seqNumber(Math.abs((self.height - SplSeamVisual_target()[0])), 1);
return SeqStatus(SeqStatus_Mood.bad, ((self.height > SplSeamVisual_target()[0]) ? rt.text(("" + ("Ein Loch: Das rechte Stück beginnt um ") + gap + (" zu hoch.")), ("" + ("A gap: the right piece starts ") + gap + (" too high."))) : rt.text(("" + ("Ein Loch: Das rechte Stück beginnt um ") + gap + (" zu tief.")), ("" + ("A gap: the right piece starts ") + gap + (" too low.")))));
}
if (kink) {
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Die Höhe passt, aber da ist ein Knick: Die Steigung springt von 0,3 auf ") + rt.seqNumber(self.slope, 1) + "."), ("" + ("The height fits, but there is a kink: the slope jumps from 0.3 to ") + rt.seqNumber(self.slope, 1) + ".")));
}
if (jerk) {
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Die Bahn sieht fertig aus. Der Streifen zeigt aber einen Sprung: Die Krümmung wechselt schlagartig von −0,4 auf ") + rt.seqNumber(self.bend, 1) + (". Im Wagen ruckt es.")), ("" + ("The track looks finished. But the strip shows a jump: the curvature switches abruptly from −0.4 to ") + rt.seqNumber(self.bend, 1) + (". The car jerks."))));
}
return SeqStatus(SeqStatus_Mood.good, rt.text("Geschafft: Höhe, Steigung und Krümmung passen zusammen. Von der Naht merkt niemand mehr etwas.", "Done: height, slope and curvature match. Nobody notices the seam any more."));
}
export const SplLinearVisual = rt.struct("SplLinearVisual", 'view', [{ n: "fields", w: 'State', d: () => 2.0 }], { body: (self) => SplLinearVisual_body(self) });
export function SplLinearVisual_error(n) {
let largest = 0;
$L1: for (const k of rt.iter(new rt.Range(0, 800, true))) {

let x = ((Math.PI * k) / 800);
largest = Math.max(largest, Math.abs((Math.sin(x) - SplLinearVisual_line(x, n))));
}
return largest;
}
export function SplLinearVisual_line(x, n) {
let h = (Math.PI / Math.max(1, n));
let i = Math.min((Math.max(1, n) - 1), Math.max(0, Math.floor((x / h))));
let a = Math.sin((i * h)); let b = Math.sin(((i + 1) * h));
return (a + (((b - a) * (x - (i * h))) / h));
}
export function SplLinearVisual_body(self) {
let n = Math.max(1, Math.trunc(self.fields));
let h = (Math.PI / n);
let worst = SplLinearVisual_error(n);
let bound = ((h * h) / 8);
let done = (worst < 0.01);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(170, rt.text(("" + ("Sinusbogen und Streckenzug mit ") + rt.int(n) + (" Feldern")), ("" + ("Sine arch and polygon with ") + rt.int(n) + (" intervals"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, Math.PI, true), new rt.Range(0, 1.15, true), size, undefined, 14);
Ctx_seqAxes(context, scale, [], [0, 0.5, 1], 1);
Ctx_splCurve(context, scale, 0, Math.PI, SeqColor_point(), 3, undefined, (($0) => Math.sin($0)));
let knots = rt.seq.map(new rt.Range(0, n, true), (($0$2) => SeqScale_point(scale, ($0$2 * h), Math.sin(($0$2 * h)))));
let path = rt.paths.empty();
(path = rt.paths.lines(path, knots));
rt.ctx.stroke(context, path, SeqColor_marker(), rt.strokeStyle(3, "round", "round"));
$L1: for (const p of rt.iter(knots)) {

Ctx_seqDot(context, p, SeqColor_point(), 4);
}
}));
let $__builder1$2 = rt.v.vstack(0, 5, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Abstand zwischen Kurve und Streckenzug", "Distance between curve and polygon")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = SeqPlot(90, rt.text(("" + ("Fehler, höchstens ") + rt.seqNumber(worst, 4)), ("" + ("Error, at most ") + rt.seqNumber(worst, 4))), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range(0, Math.PI, true), new rt.Range(0, 0.24, true), size$2, undefined, 10);
Ctx_seqAxes(context$2, scale$2, [], [0, 0.1, 0.2], 1);
Ctx_seqLine(context$2, SeqScale_point(scale$2, 0, 0.01), SeqScale_point(scale$2, Math.PI, 0.01), SeqColor_good(), 2, true);
let path$2 = rt.paths.empty();
(path$2 = rt.paths.lines(path$2, rt.seq.map(new rt.Range(0, 400, true), ((k) => {
let x = ((Math.PI * k) / 400);
return SeqScale_point(scale$2, x, Math.abs((Math.sin(x) - SplLinearVisual_line(x, n))));
}))));
rt.ctx.stroke(context$2, path$2, (done ? SeqColor_good() : SeqColor_bad()), 2.5);
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SplReadout(rt.text("Größter Fehler", "Largest error"), rt.seqNumber(worst, 4, true), (done ? SeqColor_good() : SeqColor_bad()));
let $__builder3 = SplReadout(rt.text("Schranke h²/8", "Bound h²/8"), rt.seqNumber(bound, 4, true));
let $__builder4 = SeqSlider(rt.text("Anzahl der Felder", "Number of intervals"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "fields"), new rt.Range(2, 16, true));
let $__builder5 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (done ? ((n === 12) ? rt.text("Ab n = 12 liegt der Fehler unter 0,01. Das ist die grüne Linie.", "From n = 12 on the error is below 0.01. That is the green line.") : rt.text("Der Fehler liegt unter 0,01. Es ginge auch schon mit weniger Feldern.", "The error is below 0.01. Fewer intervals would already do.")) : rt.text("Verdopple die Zahl der Felder, zum Beispiel von 2 auf 4 und 8. Durch wie viel teilt sich der Fehler?", "Double the number of intervals, for example from 2 to 4 and 8. By what factor does the error shrink?")));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", done, ((_u, now) => now));
return $__builder0$3;
}
export const SplMomentsVisual = rt.struct("SplMomentsVisual", 'view', [{ n: "first", w: 'State', d: () => 0.0 }, { n: "second", w: 'State', d: () => 0.0 }], { body: (self) => SplMomentsVisual_body(self) });
export const SplMomentsVisual_y = rt.lazy(() => [0, 1, 0, 1]);
export function SplMomentsVisual_body(self) {
let m = [0, self.first, self.second, 0];
let y = SplMomentsVisual_y();
let before = rt.seq.map(new rt.Range(1, 2, true), ((i) => {
let turn = (rt.seq.at(m, (i - 1)) + (2 * rt.seq.at(m, i)));
return ((rt.seq.at(y, i) - rt.seq.at(y, (i - 1))) + (turn / 6));
}));
let after = rt.seq.map(new rt.Range(1, 2, true), ((i$2) => {
let turn$2 = ((2 * rt.seq.at(m, i$2)) + rt.seq.at(m, (i$2 + 1)));
return ((rt.seq.at(y, (i$2 + 1)) - rt.seq.at(y, i$2)) - (turn$2 / 6));
}));
let smooth = rt.seq.map(new rt.Range(0, 1, true), (($0) => (Math.abs((rt.seq.at(before, $0) - rt.seq.at(after, $0))) < 0.02)));
let done = (rt.seq.at(smooth, 0) && rt.seq.at(smooth, 1));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(200, rt.text("Kurve aus drei Stücken durch vier Stützen", "Curve of three pieces through four supports"), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.15), 3.15, true), new rt.Range((-1), 2, true), size, undefined, 14);
Ctx_seqAxes(context, scale, [], [(-1), 0, 1, 2], 0);
$L1: for (const i$3 of rt.iter(new rt.Range(0, 3, true))) {

Ctx_seqLine(context, SeqScale_point(scale, i$3, (-1)), SeqScale_point(scale, i$3, rt.seq.at(y, i$3)), rt.alpha(rt.color.tertiary, 0.6), 2);
}
Ctx_splCurve(context, scale, 0, 3, (done ? SeqColor_good() : SeqColor_point()), 4, undefined, (($0$2) => splValue(y, m, $0$2)));
$L2: for (const i$4 of rt.iter(new rt.Range(0, 1, true))) {
 if (!((!rt.seq.at(smooth, i$4)))) continue;
Ctx_splTangent(context, scale, (i$4 + 1), rt.seq.at(y, (i$4 + 1)), rt.seq.at(before, i$4), (-1), SeqColor_bad());
Ctx_splTangent(context, scale, (i$4 + 1), rt.seq.at(y, (i$4 + 1)), rt.seq.at(after, i$4), 1, SeqColor_bad());
}
$L3: for (const i$5 of rt.iter(new rt.Range(0, 3, true))) {

Ctx_seqDot(context, SeqScale_point(scale, i$5, rt.seq.at(y, i$5)), rt.color.ink, 4.5);
}
}));
let $__builder1$2 = rt.v.vstack(0, 5, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Krümmung s″", "Curvature s″")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = SeqPlot(90, rt.text(("" + ("Krümmung als Streckenzug mit den Werten 0, ") + rt.seqNumber(self.first, 1) + (", ") + rt.seqNumber(self.second, 1) + (", 0")), ("" + ("Curvature as a polygon with values 0, ") + rt.seqNumber(self.first, 1) + (", ") + rt.seqNumber(self.second, 1) + (", 0"))), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-0.15), 3.15, true), new rt.Range((-7), 7, true), size$2, undefined, 10);
Ctx_seqAxes(context$2, scale$2, [], [(-6), 0, 6], 0);
Ctx_splBendStrip(context$2, scale$2, m, SeqColor_marker());
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Krümmung M₁ bei x = 1", "Curvature M₁ at x = 1"), rt.seqNumber(self.first, 1), rt.binding(self, "first"), new rt.Range((-6), 6, true), 0.5);
let $__builder3 = SeqSlider(rt.text("Krümmung M₂ bei x = 2", "Curvature M₂ at x = 2"), rt.seqNumber(self.second, 1), rt.binding(self, "second"), new rt.Range((-6), 6, true), 0.5);
let $__builder4 = SplReadout(rt.text("Steigung bei x = 1", "Slope at x = 1"), (rt.seqNumber(rt.seq.at(before, 0), 2) + (rt.seq.at(smooth, 0) ? " ✓" : ("  →  " + rt.seqNumber(rt.seq.at(after, 0), 2)))), (rt.seq.at(smooth, 0) ? SeqColor_good() : SeqColor_bad()));
let $__builder5 = SplReadout(rt.text("Steigung bei x = 2", "Slope at x = 2"), (rt.seqNumber(rt.seq.at(before, 1), 2) + (rt.seq.at(smooth, 1) ? " ✓" : ("  →  " + rt.seqNumber(rt.seq.at(after, 1), 2)))), (rt.seq.at(smooth, 1) ? SeqColor_good() : SeqColor_bad()));
let $__builder6 = SplMomentsVisual_status(self, done, smooth);
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "success", done, ((_u, now) => now));
return $__builder0$3;
}
export function SplMomentsVisual_status(self, done, smooth) {
if (done) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Kein Knick mehr. Mit M₁ = −4 und M₂ = 4 passen Höhe, Steigung und Krümmung an beiden Nähten.", "No kink any more. With M₁ = −4 and M₂ = 4, height, slope and curvature match at both seams."));
}
if (((self.first === 0) && (self.second === 0))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Ohne Krümmung sind alle Stücke gerade. Die orangen Striche zeigen die Knicke. Drehe an M₁ und M₂.", "Without curvature all pieces are straight. The orange strokes show the kinks. Adjust M₁ and M₂."));
}
if (rt.seq.contains(smooth, true)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Ein Knick ist weg. Drehst du jetzt am anderen Regler, kommt er zurück: Beide Stellen hängen zusammen.", "One kink is gone. If you now move the other slider it comes back: the two places depend on each other."));
}
return SeqStatus(SeqStatus_Mood.bad, rt.text("Die Kurve trifft immer alle vier Stützen. Aber an den Nähten springt noch die Steigung.", "The curve always hits all four supports. But the slope still jumps at the seams."));
}
export const SplLocalVisual = rt.struct("SplLocalVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "lift", w: 'State', d: () => 0.0 }], { body: (self) => SplLocalVisual_body(self) });
export const SplLocalVisual_unit = rt.lazy(() => ((() => {
let y = rt.seq.repeat(0, 11);
y = rt.setAt(y, 5, 1);
return y;
}))());
export const SplLocalVisual_moments = rt.lazy(() => splNatural(SplLocalVisual_unit()));
export function SplLocalVisual_polynomial(x) {
let product = 1;
$L1: for (const k of rt.iter(new rt.Range(0, 10, true))) {
 if (!((k !== 5))) continue;
(product = (product * ((x - k) / (5 - k))));
}
return product;
}
export function SplLocalVisual_reach(f) {
return rt.seq.map(new rt.Range(5, 9, true), ((i) => {
let largest = 0;
$L1: for (const k of rt.iter(new rt.Range(0, 40, true))) {

largest = Math.max(largest, Math.abs(f((i + (k / 40)))));
}
return largest;
}));
}
export const SplLocalVisual_splineReach = rt.lazy(() => SplLocalVisual_reach((($0) => splValue(SplLocalVisual_unit(), SplLocalVisual_moments(), $0))));
export const SplLocalVisual_polynomialReach = rt.lazy(() => SplLocalVisual_reach((($0) => SplLocalVisual_polynomial($0))));
export function SplLocalVisual_body(self) {
let isSpline = (self.choice === 0);
let height = self.lift;
let reach = rt.seq.map((isSpline ? SplLocalVisual_splineReach() : SplLocalVisual_polynomialReach()), (($0) => ($0 * height)));
let $__builder0$6 = SeqCard((() => {
let $__builder0 = SeqChips(["Spline", rt.text("ein Polynom", "one polynomial")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(210, rt.text(("" + ("Bahn über elf Stützen, die mittlere ist um ") + rt.seqNumber(height, 1) + (" Meter angehoben")), ("" + ("Track over eleven supports, the middle one raised by ") + rt.seqNumber(height, 1) + (" metres"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.2), 10.2, true), new rt.Range((-1.6), 6.6, true), size, undefined, 12);
Ctx_seqAxes(context, scale, [], [0, 2, 4, 6], 0);
$L1: for (const i of rt.iter(new rt.Range(0, 10, true))) {

Ctx_seqLine(context, SeqScale_point(scale, i, (-1.6)), SeqScale_point(scale, i, ((i === 5) ? height : 0)), ((i === 5) ? SeqColor_marker() : rt.alpha(rt.color.tertiary, 0.6)), ((i === 5) ? 4 : 2));
}
Ctx_splCurve(context, scale, 0, 10, ((isSpline || (height < 0.05)) ? SeqColor_point() : SeqColor_bad()), 3, undefined, (($0$2) => (height * (isSpline ? splValue(SplLocalVisual_unit(), SplLocalVisual_moments(), $0$2) : SplLocalVisual_polynomial($0$2)))));
$L2: for (const i$2 of rt.iter(new rt.Range(0, 10, true))) {

Ctx_seqDot(context, SeqScale_point(scale, i$2, ((i$2 === 5) ? height : 0)), ((i$2 === 5) ? SeqColor_marker() : rt.color.ink), ((i$2 === 5) ? 5.5 : 3.5));
}
}));
let $__builder2 = rt.v.vstack(0, 6, (() => {
let $__builder0$2 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text("Größte Auslenkung in cm, von der Mitte nach rechts", "Largest displacement in cm, from the middle to the right")), rt.appFont(13, "semibold")), rt.color.secondary), false, true);
let $__builder1$3 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$5 = rt.v.each(rt.seq.indices(reach), (($k3) => $k3), ((i$3) => {
let $__builder0$4 = rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 2, (() => {
let $__builder0$3 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + rt.int((i$3 + 1)) + (". Feld")), ("" + ("Field ") + rt.int((i$3 + 1))))), rt.appFont(11, "medium")), rt.color.secondary);
let $__builder1$2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber((rt.seq.at(reach, i$3) * 100), ((rt.seq.at(reach, i$3) < 0.095) ? 1 : 0))), rt.appFont(16, "bold"))), (((i$3 > 0) && (rt.seq.at(reach, i$3) > 0.2)) ? SeqColor_bad() : rt.color.ink)), 1), 0.7);
return rt.v.block($__builder0$3, $__builder1$2);
})), undefined, undefined, Infinity), "vertical", 7), rt.v.fill(rt.v.rounded(10), rt.color.background)), "combine");
return $__builder0$4;
}));
return $__builder0$5;
}));
return rt.v.block($__builder0$2, $__builder1$3);
}));
let $__builder3 = SeqSlider(rt.text("Mittlere Stütze anheben", "Raise the middle support"), (rt.seqNumber(height, 1, true) + " m"), rt.binding(self, "lift"), new rt.Range(0, 1, true), 0.1);
let $__builder4 = SeqStatus(((height < 0.05) ? SeqStatus_Mood.neutral : (isSpline ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), ((height < 0.05) ? rt.text("Alle Stützen sind gleich hoch. Hebe die mittlere an. Wie weit merkt man das?", "All supports have the same height. Raise the middle one. How far away can you notice it?") : (isSpline ? rt.text(("" + ("Ab dem zweiten Feld bleibt jedes Mal nur gut ein Viertel übrig. Ganz außen sind es noch ") + rt.seqNumber((rt.opt(rt.seq.last(reach), (($0$3) => ($0$3 * 1000))) ?? 0), 1) + (" Millimeter.")), ("" + ("From the second field on, only about a quarter remains each time. At the far end it is just ") + rt.seqNumber((rt.opt(rt.seq.last(reach), (($0$4) => ($0$4 * 1000))) ?? 0), 1) + (" millimetres."))) : rt.text(("" + ("Hier wird es nach außen schlimmer. Im letzten Feld schwingt die Kurve ") + rt.seqNumber((rt.seq.last(reach) ?? 0), 1) + (" Meter hoch, obwohl dort keine Stütze bewegt wurde.")), ("" + ("Here it gets worse towards the end. In the last field the curve swings up ") + rt.seqNumber((rt.seq.last(reach) ?? 0), 1) + (" metres, although no support was moved there."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$6;
}
export const SplEndsVisual = rt.struct("SplEndsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "start", w: 'State', d: () => 0.0 }, { n: "end", w: 'State', d: () => 0.0 }], { body: (self) => SplEndsVisual_body(self) });
export const SplEndsVisual_y = rt.lazy(() => [1, 3, 0, 1]);
export const SplEndsVisual_periodic = rt.lazy(() => [2, (-10), 8, 2]);
export function SplEndsVisual_body(self) {
let kind = self.choice; let a = self.start; let b = self.end;
let y = SplEndsVisual_y();
let m = ((kind === 0) ? splNatural(y) : ((kind === 1) ? splClamped(y, a, b) : SplEndsVisual_periodic()));
let $__builder0$3 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("natürlich", "natural"), rt.text("eingespannt", "clamped"), rt.text("periodisch", "periodic")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(210, rt.text("Spline durch vier Stützen mit gewählter Randbedingung", "Spline through four supports with the chosen boundary condition"), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.9), 3.9, true), new rt.Range((-2), 5, true), size, undefined, 12);
Ctx_seqAxes(context, scale, [], [(-2), 0, 2, 4], 0);
$L1: for (const i of rt.iter(new rt.Range(0, 3, true))) {

Ctx_seqLine(context, SeqScale_point(scale, i, (-2)), SeqScale_point(scale, i, rt.seq.at(y, i)), rt.alpha(rt.color.tertiary, 0.6), 2);
}
let turnA = (((2 * rt.seq.at(m, 0)) + rt.seq.at(m, 1)) / 6); let turnB = ((rt.seq.at(m, 2) + (2 * rt.seq.at(m, 3))) / 6);
let slopeA = ((rt.seq.at(y, 1) - rt.seq.at(y, 0)) - turnA);
let slopeB = ((rt.seq.at(y, 3) - rt.seq.at(y, 2)) + turnB);
if ((kind === 2)) {
Ctx_splCurve(context, scale, (-0.8), 0, rt.alpha(SeqColor_good(), 0.55), 3, true, (($0) => splValue(y, m, ($0 + 3))));
Ctx_splCurve(context, scale, 3, 3.8, rt.alpha(SeqColor_good(), 0.55), 3, true, (($0$2) => splValue(y, m, ($0$2 - 3))));
}
Ctx_splCurve(context, scale, 0, 3, SeqColor_point(), 4, undefined, (($0$3) => splValue(y, m, $0$3)));
if ((kind < 2)) {
let color = ((kind === 1) ? SeqColor_marker() : SeqColor_good());
Ctx_splTangent(context, scale, 0, rt.seq.at(y, 0), slopeA, (-1), color);
Ctx_splTangent(context, scale, 3, rt.seq.at(y, 3), slopeB, 1, color);
}
$L2: for (const i$2 of rt.iter(new rt.Range(0, 3, true))) {

Ctx_seqDot(context, SeqScale_point(scale, i$2, rt.seq.at(y, i$2)), rt.color.ink, 4.5);
}
}));
let $__builder2 = rt.v.vstack(0, 5, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Krümmung s″", "Curvature s″")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1$2 = SeqPlot(90, rt.text(("" + ("Krümmung am Anfang ") + rt.seqNumber(rt.seq.at(m, 0), 1) + (", am Ende ") + rt.seqNumber(rt.seq.at(m, 3), 1)), ("" + ("Curvature ") + rt.seqNumber(rt.seq.at(m, 0), 1) + (" at the start, ") + rt.seqNumber(rt.seq.at(m, 3), 1) + (" at the end"))), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-0.9), 3.9, true), new rt.Range((-22), 22, true), size$2, undefined, 10);
Ctx_seqAxes(context$2, scale$2, [], [(-20), 0, 20], 0);
Ctx_splBendStrip(context$2, scale$2, m, SeqColor_point());
}));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = null;
if ((kind === 1)) {
let $__builder4 = SeqSlider(rt.text("Steigung am Anfang", "Slope at the start"), rt.seqNumber(a, 1), rt.binding(self, "start"), new rt.Range((-3), 3, true), 0.5);
let $__builder5 = SeqSlider(rt.text("Steigung am Ende", "Slope at the end"), rt.seqNumber(b, 1), rt.binding(self, "end"), new rt.Range((-3), 3, true), 0.5);
let $__builder6 = rt.v.block($__builder4, $__builder5);
$__builder3 = rt.v.maybe($__builder6);
} else {
$__builder3 = rt.v.maybe(null);
}
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, ((kind === 0) ? rt.text("Am Anfang und am Ende ist die Krümmung 0. Die Bahn würde dort gerade weiterlaufen.", "At the start and the end the curvature is 0. The track would continue straight there.") : ((kind === 1) ? (((a === 0) && (b === 0)) ? rt.text("Beide Enden sind waagerecht, wie in einem Bahnhof. Gib andere Steigungen vor. In welchem Feld ändert sich am meisten?", "Both ends are level, as in a station. Choose other slopes. In which field does most of the change happen?") : rt.text("Du gibst die Steigungen an den Enden vor. Die vier Höhen bleiben, die Kurve dazwischen passt sich an.", "You prescribe the slopes at the ends. The four heights stay, the curve in between adapts.")) : rt.text("Das Ende passt mit Höhe, Steigung und Krümmung wieder an den Anfang. So kann man im Kreis fahren.", "The end matches the start in height, slope and curvature. So you can ride in circles."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder7);
}));
return $__builder0$3;
}
export const SplBendVisual = rt.struct("SplBendVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "amount", w: 'State', d: () => 0.8 }], { body: (self) => SplBendVisual_body(self) });
export const SplBendVisual_y = rt.lazy(() => [0, 1, 0, 1]);
export const SplBendVisual_m = rt.lazy(() => [0, (-4), 4, 0]);
export function SplBendVisual_shape(kind, x) {
$W2: { const $s1 = kind;
if (rt.eq(0, $s1)) {
return (0.35 * Math.sin((Math.PI * x)));
break $W2; }
if (rt.eq(1, $s1)) {
return (0.12 * Math.sin(((2 * Math.PI) * x)));
break $W2; }
{
let inner = ((-3) + ((x * 2) / 3));
let polynomial = (x * ((10.0 / 3) + (x * inner)));
return (polynomial - splValue(SplBendVisual_y(), SplBendVisual_m(), x));
break $W2; }
}
}
export function SplBendVisual_extra(kind) {
let p4 = Math.pow(Math.PI, 4);
$W2: { const $s1 = kind;
if (rt.eq(0, $s1)) {
return (0.18375 * p4);
break $W2; }
if (rt.eq(1, $s1)) {
return (0.3456 * p4);
break $W2; }
{
return 20;
break $W2; }
}
}
export function SplBendVisual_body(self) {
let kind = self.choice; let c = self.amount;
let energy = (16 + ((c * c) * SplBendVisual_extra(kind)));
let done = (Math.abs(c) < 0.05);
let color = (done ? SeqColor_good() : SeqColor_marker());
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Bogen", "Arch"), rt.text("Welle", "Wave"), rt.text("zum Polynom", "to the polynomial")], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.amount = 0.8;
}) }));
let $__builder1 = SeqPlot(200, rt.text(("" + ("Latte durch vier Nägel, Biegung ") + rt.seqNumber(energy, 1)), ("" + ("Strip through four nails, bending ") + rt.seqNumber(energy, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.15), 3.15, true), new rt.Range((-0.8), 1.8, true), size, undefined, 12);
Ctx_seqAxes(context, scale, [], [0, 1], 0);
if ((!done)) {
Ctx_splCurve(context, scale, 0, 3, rt.alpha(SeqColor_good(), 0.5), 2.5, true, (($0$2) => splValue(SplBendVisual_y(), SplBendVisual_m(), $0$2)));
}
Ctx_splCurve(context, scale, 0, 3, color, 5, undefined, (($0$3) => (splValue(SplBendVisual_y(), SplBendVisual_m(), $0$3) + (c * SplBendVisual_shape(kind, $0$3)))));
$L1: for (const i of rt.iter(new rt.Range(0, 3, true))) {

Ctx_seqDot(context, SeqScale_point(scale, i, rt.seq.at(SplBendVisual_y(), i)), rt.color.ink, 5);
}
}));
let $__builder2 = SplReadout(rt.text("Biegung", "Bending"), rt.seqNumber(energy, 1, true), (done ? SeqColor_good() : rt.color.ink));
let $__builder3 = rt.v.a11yHidden(rt.v.frame(rt.v.geometry(((geo) => {
let unit = (geo.size.width / 52);
let $__builder0$3 = rt.v.zstack(rt.al.leading, (() => {
let $__builder0$2 = rt.v.fill(rt.v.rounded(7), rt.color.background);
let $__builder1$2 = rt.v.frame(rt.v.fill(rt.v.rounded(7), (done ? SeqColor_good() : SeqColor_bad())), Math.max(4, (unit * Math.min(52, energy))));
let $__builder2$2 = rt.v.offset(rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.color.ink), 2), ((unit * 16) - 1));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
return $__builder0$3;
})), undefined, 22), true);
let $__builder4 = SeqSlider(rt.text("Verformung", "Deformation"), rt.seqNumber(c, 1, true), rt.binding(self, "amount"), new rt.Range((-1), 1, true), 0.1);
let $__builder5 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (done ? rt.text("Weniger geht nicht: Bei Verformung 0 liegt der natürliche Spline da, mit der Biegung 16. Probiere auch die anderen Formen.", "It cannot be less: at deformation 0 you see the natural spline, with bending 16. Try the other shapes too.") : (((kind === 2) && (c > 0.95)) ? rt.text("Das ist das eine Polynom vom Grad 3 durch alle vier Punkte. Seine Biegung ist 36, mehr als doppelt so groß.", "This is the single polynomial of degree 3 through all four points. Its bending is 36, more than twice as large.") : rt.text("Die Kurve trifft alle vier Punkte. Kommst du mit der Biegung unter den senkrechten Strich?", "The curve hits all four points. Can you push the bending below the vertical mark?"))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", done, ((_u, now) => now));
return $__builder0$4;
}
