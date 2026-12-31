// Erzeugt mit `npm run port-visuals` aus LessonQuadratureVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function quadSigned(value, digits) {
let text = rt.seqNumber(value, digits, true);
let isZero = (Math.abs(value) < (0.5 * Math.pow(10, (-digits))));
return (isZero ? "0" : (((value > 0) ? "+" : "") + text));
}
export const QuadReadout = rt.struct("QuadReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => QuadReadout_body(self) });
export function QuadReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(22, "display"))), self.color), 1), 0.6);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const QuadErrorBar = rt.struct("QuadErrorBar", 'view', [{ n: "title" }, { n: "error" }, { n: "longest" }, { n: "digits", d: () => 2 }, { n: "tolerance", d: () => 0.005 }], { body: (self) => QuadErrorBar_body(self) });
export function QuadErrorBar_body(self) {
let isExact = (Math.abs(self.error) < self.tolerance);
let share = Math.min(1, (Math.abs(self.error) / Math.max(self.longest, 1e-9)));
let $__builder0$4 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "bold")), rt.color.ink), 1), 0.7), 84, undefined, rt.al.leading);
let $__builder1$2 = rt.v.frame(rt.v.geometry(((geo) => {
let half = (geo.size.width / 2);
let $__builder0$3 = rt.v.zstack(rt.al.leading, (() => {
let $__builder0$2 = rt.v.offset(rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.alpha(rt.color.tertiary, 0.5)), 2), (half - 1));
let $__builder1 = null;
if ((!isExact)) {
let $__builder2 = rt.v.offset(rt.v.frame(rt.v.fill(rt.v.rounded(4), SeqColor_bad()), Math.max(3, (half * share))), ((self.error > 0) ? half : (half - Math.max(3, (half * share)))));
let $__builder3 = $__builder2;
$__builder1 = rt.v.maybe($__builder3);
} else {
$__builder1 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1);
}));
return $__builder0$3;
})), undefined, 18);
let $__builder2$2 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((isExact ? "0" : quadSigned(self.error, self.digits))), rt.appFont(14, "bold"))), (isExact ? SeqColor_good() : SeqColor_bad())), 60, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1$2, $__builder2$2);
})), "ignore"), (((self.title + ": ") + rt.text("Fehler ", "error ")) + (isExact ? "0" : quadSigned(self.error, self.digits))));
return $__builder0$4;
}
export function quadSamples(from, to, count = 60) {
return rt.seq.map(new rt.Range(0, Math.max(1, count), true), (($0) => (from + (((to - from) * $0) / Math.max(1, count)))));
}
export function Ctx_quadCurve(self, scale, a, b, color, width = 3, dashed = false, f) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(quadSamples(a, b), (($0) => SeqScale_point(scale, $0, f($0))))));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [5, 5] : [])));
}
export function Ctx_quadArea(self, scale, a, b, color, f, g = (() => 0)) {
let xs = quadSamples(a, b);
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.concat(rt.seq.map(xs, (($0) => SeqScale_point(scale, $0, f($0)))), rt.seq.map(rt.seq.reversed(xs), (($0$2) => SeqScale_point(scale, $0$2, g($0$2)))))));
(path = rt.paths.close(path));
rt.ctx.fill(self, path, color);
}
export function quadParabolaValue(left, middle, right, u) {
let bend = (((left + right) / 2) - middle);
let slope = ((right - left) / 2);
return ((middle + (slope * u)) + ((bend * u) * u));
}
export const QuadRiverVisual = rt.struct("QuadRiverVisual", 'view', [{ n: "count", w: 'State', d: () => 0 }, { n: "style", w: 'State', d: () => 0 }], { body: (self) => QuadRiverVisual_body(self) });
export const QuadRiverVisual_depths = rt.lazy(() => [0, 1.0, 1.9, 2.4, 2.3, 1.4, 0]);
export function QuadRiverVisual_body(self) {
let all = (self.count === 1);
let curved = (self.style === 1);
let xs = (all ? [0, 2, 4, 6, 8, 10, 12] : [0, 6, 12]);
let ds = (all ? QuadRiverVisual_depths() : [0, 2.4, 0]);
let area = (all ? (curved ? 18.4 : 18.0) : (curved ? 19.2 : 14.4));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("3 Messungen", "3 soundings"), rt.text("7 Messungen", "7 soundings")], rt.binding(self, "count"));
let $__builder1 = SeqChips([rt.text("Geraden", "Straight lines"), rt.text("Bögen", "Arcs")], rt.binding(self, "style"));
let $__builder2 = SeqPlot(190, rt.text(("" + ("Querschnitt des Flusses mit ") + rt.int(rt.seq.count(xs)) + (" Lotungen, Fläche ") + rt.seqNumber(area, 1) + (" Quadratmeter")), ("" + ("Cross-section of the river with ") + rt.int(rt.seq.count(xs)) + (" soundings, area ") + rt.seqNumber(area, 1) + (" square metres"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 12, true), new rt.Range((-3.1), 0.5, true), size);
$L1: for (const depth of rt.iter([1.0, 2.0, 3.0])) {

let y = SeqScale_y_2(scale, (-depth));
Ctx_seqLine(context, rt.point(scale.left, y), rt.point((size.width - 8), y), rt.alpha(rt.color.tertiary, 0.25), 1);
Ctx_seqLabel(context, (rt.seqNumber(depth, 0) + " m"), rt.point((scale.left - 5), y), rt.unit.trailing);
}
$L2: for (const x of rt.iter([0, 3, 6, 9, 12])) {

Ctx_seqLabel(context, ("" + rt.int(x)), rt.point(SeqScale_x_2(scale, x), (size.height - 9)));
}
let bed = rt.paths.empty();
(bed = rt.paths.move(bed, SeqScale_point(scale, 0, 0)));
if (curved) {
$L3: for (const k of rt.iter(rt.seq.stride(0, (rt.seq.count(xs) - 2), 2, false))) {

let a = rt.seq.at(xs, k); let b = rt.seq.at(xs, (k + 2));
$L4: for (const x$2 of rt.iter(quadSamples(a, b, 40))) {

let u = ((((2 * x$2) - a) - b) / (b - a));
(bed = rt.paths.line(bed, SeqScale_point(scale, x$2, (-quadParabolaValue(rt.seq.at(ds, k), rt.seq.at(ds, (k + 1)), rt.seq.at(ds, (k + 2)), u)))));
}
}
} else {
$L6: for (const $i5 of rt.iter(rt.seq.zip(xs, ds))) {
if (!(true)) continue; let x$3 = $i5[0]; let d = $i5[1];
(bed = rt.paths.line(bed, SeqScale_point(scale, x$3, (-d))));
}
}
let water = bed;
(water = rt.paths.close(water));
rt.ctx.fill(context, water, rt.alpha(SeqColor_point(), 0.2));
rt.ctx.stroke(context, bed, SeqColor_point(), rt.strokeStyle(3, undefined, "round"));
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 12, 0), rt.alpha(SeqColor_point(), 0.6), 2);
$L8: for (const $i7 of rt.iter(rt.seq.zip(xs, ds))) {
if (!(true)) continue; let x$4 = $i7[0]; let d$2 = $i7[1];
Ctx_seqLine(context, SeqScale_point(scale, x$4, 0), SeqScale_point(scale, x$4, (-d$2)), SeqColor_marker(), 2.5);
Ctx_seqDot(context, SeqScale_point(scale, x$4, (-d$2)), SeqColor_point(), 4.5);
}
Ctx_seqLabel(context, rt.text("Breite in m", "width in m"), rt.point((size.width - 14), SeqScale_y_2(scale, 0.3)), rt.unit.trailing);
}));
let $__builder3 = QuadReadout(rt.text("Fläche", "Area"), (rt.seqNumber(area, 1, true) + " m²"));
let $__builder4 = QuadReadout(rt.text("Wasser pro Sekunde", "Water per second"), (rt.seqNumber((area / 2), 1, true) + " m³"));
let $__builder5 = SeqStatus((all ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (all ? rt.text("Mit sieben Messungen trennen Geraden und Bögen nur noch 0,4 m². Es kommt kaum noch darauf an, wie du verbindest.", "With seven soundings, lines and arcs differ by only 0.4 m². How you connect the points hardly matters any more.") : rt.text("Mit drei Messungen liegen Geraden und Bögen 4,8 m² auseinander. Nimm alle sieben Messungen dazu.", "With three soundings, lines and arcs differ by 4.8 m². Now use all seven soundings.")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
export const QuadBendVisual = rt.struct("QuadBendVisual", 'view', [{ n: "bend", w: 'State', d: () => 1.0 }], { body: (self) => QuadBendVisual_body(self) });
export function QuadBendVisual_body(self) {
let c = self.bend;
let f = ((x) => ((1.6 + (0.4 * (x - 1))) + (((c / 2) * (x - 1)) * (x - 1))));
let chord = ((x$2) => ((1.6 + (0.4 * (x$2 - 1))) + (c / 2)));
let tangent = ((x$3) => (1.6 + (0.4 * (x$3 - 1))));
let $__builder0$3 = SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Kurve mit Sehne und Tangente in der Mitte, zweite Ableitung ") + rt.seqNumber(c, 1)), ("" + ("Curve with chord and tangent at the midpoint, second derivative ") + rt.seqNumber(c, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.15), 2.15, true), new rt.Range(0, 3.4, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2], [0, 1, 2, 3]);
Ctx_quadArea(context, scale, 0, 2, rt.alpha(SeqColor_bad(), 0.28), chord, f);
Ctx_quadArea(context, scale, 0, 2, rt.alpha(SeqColor_good(), 0.28), tangent, f);
$L1: for (const x$4 of rt.iter([0.0, 2.0])) {

Ctx_seqLine(context, SeqScale_point(scale, x$4, 0), SeqScale_point(scale, x$4, f(x$4)), rt.color.tertiary, 1.5);
}
Ctx_quadCurve(context, scale, 0, 2, SeqColor_bad(), 2.5, undefined, chord);
Ctx_quadCurve(context, scale, 0, 2, SeqColor_good(), 2.5, undefined, tangent);
Ctx_quadCurve(context, scale, 0, 2, SeqColor_point(), 3.5, undefined, f);
Ctx_seqDot(context, SeqScale_point(scale, 1, f(1)), SeqColor_good(), 5);
$L2: for (const x$5 of rt.iter([0.0, 2.0])) {

Ctx_seqDot(context, SeqScale_point(scale, x$5, f(x$5)), SeqColor_bad(), 5);
}
}));
let $__builder1$2 = rt.v.hstack(undefined, 14, (() => {
let $__builder0$2 = QuadBendVisual_legend(self, SeqColor_point(), rt.text("Kurve", "curve"));
let $__builder1 = QuadBendVisual_legend(self, SeqColor_bad(), rt.text("Sehne", "chord"));
let $__builder2 = QuadBendVisual_legend(self, SeqColor_good(), rt.text("Tangente", "tangent"));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = QuadErrorBar(rt.text("Trapez", "Trapezoid"), ((2 * c) / 3), 1.4);
let $__builder3 = QuadErrorBar(rt.text("Mittelpunkt", "Midpoint"), ((-c) / 3), 1.4);
let $__builder4 = SeqSlider(rt.text("Krümmung f″", "Curvature f″"), rt.seqNumber(c, 1, true), rt.binding(self, "bend"), new rt.Range((-2), 2, true), 0.5);
let $__builder5 = SeqStatus(((c === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((c === 0) ? rt.text("Ohne Krümmung fallen Sehne, Tangente und Kurve zusammen. Beide Regeln sind exakt.", "Without curvature, chord, tangent and curve coincide. Both rules are exact.") : ((c > 0) ? rt.text("Die Kurve ist nach oben gebogen: Trapez zu groß, Mittelpunkt zu klein. Vergleiche die beiden Zahlen.", "The curve bends upwards: trapezoid too large, midpoint too small. Compare the two numbers.") : rt.text("Die Kurve ist nach unten gebogen, und beide Vorzeichen drehen sich um. Das Verhältnis der Zahlen bleibt.", "The curve bends downwards, and both signs flip. The ratio of the numbers stays the same."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$3;
}
export function QuadBendVisual_legend(self, color, text) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.capsule(), color), 18, 4);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
export const QuadParabolaVisual = rt.struct("QuadParabolaVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }], { body: (self) => QuadParabolaVisual_body(self) });
export const QuadParabolaVisual_Item = rt.struct("QuadParabolaVisual_Item", 'plain', [{ n: "title" }, { n: "top" }, { n: "ticks" }, { n: "gap" }, { n: "left" }, { n: "right" }, { n: "f" }, { n: "text" }]);
export function QuadParabolaVisual_items(self) {
return [QuadParabolaVisual_Item("\\(x^2\\)", 4.4, [0, 2, 4], 0.5, 0, 0, (($0) => ($0 * $0)), rt.text("Die Kurve ist selbst eine Parabel. Es gibt keine Abweichung.", "The curve is a parabola itself. There is no deviation.")), QuadParabolaVisual_Item("\\(x^3\\)", 9, [0, 4, 8], 0.5, (-0.25), 0.25, (($0$2) => (($0$2 * $0$2) * $0$2)), rt.text("Die Parabel liegt daneben, aber links fehlt genau so viel, wie rechts zu viel ist. Das Ergebnis stimmt.", "The parabola is off, but what is missing on the left equals the surplus on the right. The result is correct.")), QuadParabolaVisual_Item("\\(x^4\\)", 18, [0, 8, 16], 2.2, ((-13.0) / 15), (17.0 / 15), (($0$3) => ((($0$3 * $0$3) * $0$3) * $0$3)), rt.text("Jetzt sind die beiden Flächen verschieden groß. Simpson liegt um 0,267 zu hoch.", "Now the two areas differ in size. Simpson is too large by 0.267.")), QuadParabolaVisual_Item("\\(\\frac{1}{1+x}\\)", 1.15, [0, 0.5, 1], 0.05, ((13.0 / 18) - Math.log(2)), ((7.0 / 18) - Math.log(1.5)), (($0$4) => (1 / (1 + $0$4))), rt.text("Kein Polynom, und trotzdem heben sich die Flächen fast auf. Es bleiben nur +0,012.", "Not a polynomial, and yet the areas nearly cancel. Only +0.012 remains."))];
}
export function QuadParabolaVisual_body(self) {
let item = rt.seq.at(QuadParabolaVisual_items(self), Math.min(Math.max(self.choice, 0), (rt.seq.count(QuadParabolaVisual_items(self)) - 1)));
let f = item.f;
let y0 = f(0); let y1 = f(1); let y2 = f(2);
let p = (($0) => quadParabolaValue(y0, y1, y2, ($0 - 1)));
let total = (item.left + item.right);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(QuadParabolaVisual_items(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(170, rt.text("Kurve in Blau und Simpson-Parabel in Gelb durch drei Punkte", "Curve in blue and Simpson parabola in yellow through three points"), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.1), 2.1, true), new rt.Range(0, item.top, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2], item.ticks, 1);
Ctx_quadArea(context, scale, 0, 2, rt.alpha(SeqColor_point(), 0.12), f);
Ctx_quadCurve(context, scale, 0, 2, SeqColor_marker(), 6, undefined, p);
Ctx_quadCurve(context, scale, 0, 2, SeqColor_point(), 2.5, undefined, f);
$L2: for (const x of rt.iter([0.0, 1.0, 2.0])) {

Ctx_seqDot(context, SeqScale_point(scale, x, f(x)), SeqColor_point(), 5);
}
}));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Parabel minus Kurve, vergrößert", "Parabola minus curve, enlarged")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder3 = SeqPlot(130, rt.text(("" + ("Abweichung: links ") + quadSigned(item.left, 3) + (", rechts ") + quadSigned(item.right, 3)), ("" + ("Deviation: left ") + quadSigned(item.left, 3) + (", right ") + quadSigned(item.right, 3))), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-0.1), 2.1, true), new rt.Range((-item.gap), item.gap, true), size$2);
Ctx_seqAxes(context$2, scale$2, [0, 1, 2], [0]);
let gap = (($0$3) => (p($0$3) - f($0$3)));
Ctx_quadArea(context$2, scale$2, 0, 1, rt.alpha(SeqColor_bad(), 0.35), gap);
Ctx_quadArea(context$2, scale$2, 1, 2, rt.alpha(SeqColor_good(), 0.35), gap);
Ctx_quadCurve(context$2, scale$2, 0, 2, rt.alpha(rt.color.ink, 0.7), 2, undefined, gap);
let leftUp = (item.left > 0);
Ctx_seqLabel(context$2, quadSigned(item.left, 3), rt.point(SeqScale_x_2(scale$2, 0.5), (leftUp ? (size$2.height - 36) : 18)), undefined, SeqColor_bad(), 13, true);
Ctx_seqLabel(context$2, quadSigned(item.right, 3), rt.point(SeqScale_x_2(scale$2, 1.5), (leftUp ? 18 : (size$2.height - 36))), undefined, SeqColor_good(), 13, true);
}));
let $__builder4 = QuadReadout(rt.text("Fehler von Simpson", "Simpson’s error"), quadSigned(total, 3), ((Math.abs(total) < 1e-9) ? SeqColor_good() : SeqColor_bad()));
let $__builder5 = SeqStatus(((Math.abs(total) < 1e-9) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), item.text);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
export const QuadPowersVisual = rt.struct("QuadPowersVisual", 'view', [{ n: "rule", w: 'State', d: () => 0 }, { n: "power", w: 'State', d: () => 0.0 }], { body: (self) => QuadPowersVisual_body(self) });
export const QuadPowersVisual_last = rt.lazy(() => 5);
export function QuadPowersVisual_value(rule, k) {
let zero = ((k === 0) ? 1 : 0);
let half = Math.pow(0.5, k);
$W2: { const $s1 = rule;
if (rt.eq(0, $s1)) {
return zero;
break $W2; }
if (rt.eq(1, $s1)) {
return half;
break $W2; }
if (rt.eq(2, $s1)) {
return ((zero + 1) / 2);
break $W2; }
{
return (((zero + (4 * half)) + 1) / 6);
break $W2; }
}
}
export function QuadPowersVisual_isExact(rule, k) {
return (Math.abs((QuadPowersVisual_value(rule, k) - (1 / (k + 1)))) < 1e-9);
}
export function QuadPowersVisual_body(self) {
let k = Math.min(QuadPowersVisual_last(), Math.max(0, Math.trunc(self.power)));
let r = self.rule;
let exact = (1 / (k + 1));
let approx = QuadPowersVisual_value(r, k);
let failure = rt.seq.firstWhere(new rt.Range(0, k, true), (($0) => (!QuadPowersVisual_isExact(r, $0))));
let $__builder0$6 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Linker Rand", "Left end"), rt.text("Mittelpunkt", "Midpoint"), rt.text("Trapez", "Trapezoid"), "Simpson"], rt.binding(self, "rule"));
let $__builder1 = SeqPlot(150, rt.text(("" + ("x hoch ") + rt.int(k) + (" auf 0 bis 1, exakt ") + rt.seqNumber(exact, 4) + (", Regel ") + rt.seqNumber(approx, 4)), ("" + ("x to the ") + rt.int(k) + (" on 0 to 1, exact ") + rt.seqNumber(exact, 4) + (", rule ") + rt.seqNumber(approx, 4))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.05), 1.05, true), new rt.Range(0, 1.15, true), size);
Ctx_seqAxes(context, scale, [0, 1], [0, 0.5, 1]);
let f = (($0$2) => ((k === 0) ? 1 : Math.pow($0$2, k)));
Ctx_quadArea(context, scale, 0, 1, rt.alpha(SeqColor_point(), 0.18), f);
Ctx_quadCurve(context, scale, 0, 1, SeqColor_point(), undefined, undefined, f);
let nodes = rt.seq.at([[0], [0.5], [0, 1], [0, 0.5, 1]], Math.min(Math.max(r, 0), 3));
$L1: for (const x of rt.iter(nodes)) {

Ctx_seqDot(context, SeqScale_point(scale, x, f(x)), SeqColor_marker(), 6, true);
}
}));
let $__builder2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, QuadPowersVisual_last(), true), (($k2) => $k2), ((j) => {
let tested = (j <= k);
let good = QuadPowersVisual_isExact(r, j);
let $__builder0$3 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.vstack(undefined, 4, (() => {
let $__builder0$2 = rt.v.color(rt.v.math(((j === 0) ? "\\(1\\)" : ((j === 1) ? "\\(x\\)" : ("" + ("\\(x^") + rt.int(j) + ("\\)")))), 15, true), rt.color.ink);
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.icon((tested ? (good ? "checkmark" : "xmark") : "questionmark")), rt.systemFont(13, "bold")), (tested ? (good ? SeqColor_good() : SeqColor_bad()) : rt.color.tertiary));
return rt.v.block($__builder0$2, $__builder1$2);
})), undefined, undefined, Infinity, 50), rt.v.fill(rt.v.rounded(10), ((j === k) ? rt.alpha(rt.color.brandYellow, 0.45) : rt.color.background))), "ignore"), (("" + ("x^") + rt.int(j) + (": ")) + (tested ? (good ? rt.text("exakt", "exact") : rt.text("nicht exakt", "not exact")) : rt.text("noch nicht getestet", "not tested yet"))));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder3 = rt.v.tabular(rt.v.hstack("first", undefined, (() => {
let $__builder0$5 = rt.v.color(rt.v.font(rt.v.text((rt.text("Regel ", "Rule ") + rt.seqNumber(approx, 4))), rt.appFont(16, "bold")), rt.color.ink);
let $__builder1$3 = rt.v.spacer();
let $__builder2$2 = rt.v.color(rt.v.font(rt.v.text((rt.text("exakt ", "exact ") + rt.seqNumber(exact, 4))), rt.appFont(16, "bold")), rt.color.secondary);
return rt.v.block($__builder0$5, $__builder1$3, $__builder2$2);
})));
let $__builder4 = SeqSlider(rt.text("Potenz k", "Power k"), ("" + ("k = ") + rt.int(k)), rt.binding(self, "power"), new rt.Range(0, QuadPowersVisual_last(), true));
let $__builder5;
{ let $c3, failure$2; if (($c3 = failure, true) && $c3 != null && (failure$2 = $c3, true)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Bei k = ") + rt.int(failure$2) + (" versagt die Regel zum ersten Mal. Bis Grad ") + rt.int((failure$2 - 1)) + (" ist sie exakt.")), ("" + ("At k = ") + rt.int(failure$2) + (" the rule fails for the first time. It is exact up to degree ") + rt.int((failure$2 - 1)) + ".")));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text("Bis hierhin stimmt alles genau. Erhöhe k, bis die Regel danebenliegt.", "So far everything is exact. Increase k until the rule goes wrong."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(1, $__builder9);
} }
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$6;
}
export const QuadHalveVisual = rt.struct("QuadHalveVisual", 'view', [{ n: "rule", w: 'State', d: () => 1 }, { n: "root", w: 'State', d: () => 0 }, { n: "level", w: 'State', d: () => 0 }], { body: (self) => QuadHalveVisual_body(self) });
export const QuadHalveVisual_maxLevel = rt.lazy(() => 4);
export function QuadHalveVisual_f(x, root) {
return (root ? Math.sqrt(Math.max(0, x)) : (1 / Math.max(x, 0.01)));
}
export function QuadHalveVisual_strips(rule, level) {
return (((rule === 2) ? 2 : 1) << Math.max(0, Math.min(level, QuadHalveVisual_maxLevel())));
}
export function QuadHalveVisual_error(rule, root, n) {
let a = (root ? 0 : 1);
let h = (1 / Math.max(1, n));
let sum = 0.0;
if ((rule === 0)) {
$L1: for (const i of rt.iter(new rt.Range(0, n, false))) {

(sum = (sum + QuadHalveVisual_f((a + ((i + 0.5) * h)), root)));
}
(sum = (sum * h));
} else {
$L2: for (const i$2 of rt.iter(new rt.Range(0, n, true))) {

let isEnd = ((i$2 === 0) || (i$2 === n));
let weight = ((rule === 1) ? (isEnd ? 0.5 : 1) : (isEnd ? 1 : (((i$2 % 2) === 1) ? 4 : 2)));
(sum = (sum + (weight * QuadHalveVisual_f((a + (i$2 * h)), root))));
}
(sum = (sum * ((rule === 1) ? h : (h / 3))));
}
return (sum - (root ? (2.0 / 3) : Math.log(2)));
}
export function QuadHalveVisual_ruleBinding(self) {
return ({ get: (() => self.rule), set: (($0) => {
self.rule = $0;
self.level = 0;
}) });
}
export function QuadHalveVisual_rootBinding(self) {
return ({ get: (() => self.root), set: (($0) => {
self.root = $0;
self.level = 0;
}) });
}
export function QuadHalveVisual_body(self) {
let r = self.rule; let isRoot = (self.root === 1); let current = Math.max(0, Math.min(self.level, QuadHalveVisual_maxLevel()));
let rows = rt.seq.map(new rt.Range(0, current, true), ((step) => {
let n = QuadHalveVisual_strips(r, step);
return [n, QuadHalveVisual_error(r, isRoot, n)];
}));
let n$2 = QuadHalveVisual_strips(r, current);
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Mittelpunkt", "Midpoint"), rt.text("Trapez", "Trapezoid"), "Simpson"], QuadHalveVisual_ruleBinding(self));
let $__builder1 = SeqChips([rt.text("\\(\\frac{1}{x}\\) auf \\([1,2]\\)", "\\(\\frac{1}{x}\\) on \\([1,2]\\)"), rt.text("\\(\\sqrt{x}\\) auf \\([0,1]\\)", "\\(\\sqrt{x}\\) on \\([0,1]\\)")], QuadHalveVisual_rootBinding(self));
let $__builder2 = SeqPlot(150, rt.text(("" + rt.int(n$2) + (" Streifen unter der Kurve")), ("" + rt.int(n$2) + (" strips below the curve"))), ((context, size) => {
let a = (isRoot ? 0 : 1);
let scale = SeqScale(new rt.Range((a - 0.04), (a + 1.04), true), new rt.Range(0, 1.15, true), size);
Ctx_seqAxes(context, scale, [Math.trunc(a), (Math.trunc(a) + 1)], [0, 0.5, 1]);
let g = (($0) => QuadHalveVisual_f($0, isRoot));
let h = (1 / n$2);
let group = ((r === 2) ? 2 : 1);
$L1: for (const i of rt.iter(rt.seq.stride(0, n$2, group, false))) {

let x0 = (a + (i * h)); let x1 = (a + ((i + group) * h));
let mid = ((x0 + x1) / 2);
let shape = ((x) => {
if ((r === 0)) {
return g(mid);
}
let u = ((((2 * x) - x0) - x1) / (x1 - x0));
return ((r === 1) ? (g(x0) + (((g(x1) - g(x0)) * (u + 1)) / 2)) : quadParabolaValue(g(x0), g(mid), g(x1), u));
});
Ctx_quadArea(context, scale, x0, x1, rt.alpha(SeqColor_marker(), (((Math.trunc(i / group) % 2) === 0) ? 0.5 : 0.3)), shape);
Ctx_quadCurve(context, scale, x0, x1, SeqColor_marker(), 2, undefined, shape);
}
Ctx_quadCurve(context, scale, a, (a + 1), SeqColor_point(), 2.5, undefined, g);
}));
let $__builder3 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = QuadHalveVisual_row(self, "n", rt.text("Fehler", "Error"), rt.text("Faktor", "Factor"), true);
let $__builder1$2 = rt.v.each(rt.seq.indices(rows), (($k2) => $k2), ((index) => {
let $__builder0$3 = QuadHalveVisual_row(self, ("" + rt.int(rt.seq.at(rows, index)[0])), quadSigned(rt.seq.at(rows, index)[1], 8), ((index === 0) ? "" : (": " + rt.seqNumber((rt.seq.at(rows, (index - 1))[1] / rt.seq.at(rows, index)[1]), 1, true))), false);
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = SeqButton(rt.text("Streifen verdoppeln", "Double the strips"), "square.split.2x1.fill", (current < QuadHalveVisual_maxLevel()), (() => self.level = Math.min((self.level + 1), QuadHalveVisual_maxLevel())));
let $__builder1$3 = null;
if ((current > 0)) {
let $__builder2$2 = SeqResetButton((() => self.level = 0));
let $__builder3$2 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$3);
}));
let $__builder5 = SeqStatus(((current >= 3) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), QuadHalveVisual_status(self, r, isRoot, current));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "light", self.level);
return $__builder0$5;
}
export function QuadHalveVisual_row(self, n, error, factor, isHead) {
return rt.v.a11yChildren(rt.v.color(rt.v.tabular(rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.frame(rt.v.text(n), 40, undefined, rt.al.leading);
let $__builder1 = rt.v.flex(rt.v.text(error), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.trailing);
let $__builder2 = rt.v.color(rt.v.frame(rt.v.text(factor), 82, undefined, rt.al.trailing), (isHead ? rt.color.secondary : SeqColor_good()));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), rt.appFont((isHead ? 13 : 15), (isHead ? "semibold" : "bold")))), (isHead ? rt.color.secondary : rt.color.ink)), "combine");
}
export function QuadHalveVisual_status(self, rule, isRoot, level) {
if ((level < 2)) {
return rt.text("Verdopple ein paarmal und achte auf die rechte Spalte.", "Double a few times and watch the right column.");
}
if (isRoot) {
return rt.text("Die Wurzel bremst: Der Faktor bleibt unter 3, bei jeder Regel. Ihre Kurve startet bei 0 senkrecht.", "The root slows things down: the factor stays below 3 for every rule. Its curve starts vertically at 0.");
}
return ((rule === 2) ? rt.text("Der Faktor nähert sich 16, also 2 hoch 4. Simpson hat die Ordnung 4.", "The factor approaches 16, that is 2 to the 4th. Simpson has order 4.") : rt.text("Der Faktor ist etwa 4, also 2 hoch 2. Diese Regel hat die Ordnung 2.", "The factor is about 4, that is 2 squared. This rule has order 2."));
}
export const QuadExtrapolateVisual = rt.struct("QuadExtrapolateVisual", 'view', [{ n: "pair", w: 'State', d: () => 0 }, { n: "guess", w: 'State', d: () => 0.684 }], { body: (self) => QuadExtrapolateVisual_body(self) });
export function QuadExtrapolateVisual_pairBinding(self) {
return ({ get: (() => self.pair), set: (($0) => {
self.pair = $0;
self.guess = 0.684;
}) });
}
export function QuadExtrapolateVisual_body(self) {
let fine = (self.pair === 1);
let coarseX = (fine ? 0.25 : 1);
let coarseT = (fine ? (17.0 / 24) : 0.75);
let fineT = (fine ? (1171.0 / 1680) : (17.0 / 24));
let target = (((4 * fineT) - coarseT) / 3);
let hit = (Math.abs((self.guess - target)) < 0.0004);
let g = (hit ? target : self.guess);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(h = 1,\\, \\frac{1}{2}\\)", "\\(h = \\frac{1}{2},\\, \\frac{1}{4}\\)"], QuadExtrapolateVisual_pairBinding(self));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Trapezwerte über h Quadrat mit verlängerter Geraden, Schätzung ") + rt.seqNumber(g, 4)), ("" + ("Trapezoid values over h squared with an extended line, estimate ") + rt.seqNumber(g, 4))), ((context, size) => {
let scale = SeqScale(new rt.Range(((-0.04) * coarseX), (1.08 * coarseX), true), (fine ? new rt.Range(0.677, 0.715, true) : new rt.Range(0.675, 0.765, true)), size, 42);
Ctx_seqAxes(context, scale, [], (fine ? [0.68, 0.69, 0.70, 0.71] : [0.68, 0.70, 0.72, 0.74, 0.76]));
let marks = (fine ? [[0, "0"], [0.0625, "1/16"], [0.25, "1/4"]] : [[0, "0"], [0.25, "1/4"], [1, "1"]]);
$L2: for (const $i1 of rt.iter(marks)) {
if (!(true)) continue; let x = $i1[0]; let name = $i1[1];
Ctx_seqLabel(context, name, rt.point(SeqScale_x_2(scale, x), (size.height - 9)));
}
Ctx_seqLabel(context, "h²", rt.point(SeqScale_x_2(scale, (0.62 * coarseX)), (size.height - 9)), undefined, undefined, undefined, true);
Ctx_seqLine(context, SeqScale_point(scale, 0, scale.y.lowerBound), SeqScale_point(scale, 0, scale.y.upperBound), rt.color.tertiary, 1.5);
if (hit) {
Ctx_seqLine(context, rt.point(scale.left, SeqScale_y_2(scale, Math.log(2))), rt.point((size.width - 8), SeqScale_y_2(scale, Math.log(2))), SeqColor_good(), 1.5, true);
Ctx_seqLabel(context, "ln 2", rt.point((size.width - 14), (SeqScale_y_2(scale, Math.log(2)) - 9)), rt.unit.trailing, SeqColor_good(), 13, true);
}
let fineX = (coarseX / 4);
let end = (1.05 * coarseX);
let slope = ((fineT - g) / fineX);
Ctx_seqLine(context, SeqScale_point(scale, 0, g), SeqScale_point(scale, end, (g + (slope * end))), (hit ? SeqColor_good() : SeqColor_marker()), 3);
Ctx_seqDot(context, SeqScale_point(scale, coarseX, coarseT), SeqColor_point(), 6);
Ctx_seqDot(context, SeqScale_point(scale, fineX, fineT), SeqColor_point(), 6);
Ctx_seqDot(context, SeqScale_point(scale, 0, g), (hit ? SeqColor_good() : SeqColor_marker()), 6, true);
Ctx_seqLabel(context, (fine ? "T(½)" : "T(1)"), rt.point((SeqScale_x_2(scale, coarseX) - 12), (SeqScale_y_2(scale, coarseT) - 12)), rt.unit.trailing, SeqColor_point(), 13, true);
Ctx_seqLabel(context, (fine ? "T(¼)" : "T(½)"), rt.point((SeqScale_x_2(scale, fineX) - 4), (SeqScale_y_2(scale, fineT) - 15)), rt.unit.trailing, SeqColor_point(), 13, true);
}));
let $__builder2 = SeqSlider(rt.text("Wert bei h² = 0", "Value at h² = 0"), rt.seqNumber(g, 4, true), rt.binding(self, "guess"), new rt.Range(0.684, 0.7, true), 0.0005);
let $__builder3;
if (hit) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Beide Punkte liegen auf der Geraden. Sie trifft die Achse bei ") + rt.seqNumber(target, 5) + (", ln 2 ist ") + rt.seqNumber(Math.log(2), 5) + "."), ("" + ("Both points lie on the line. It meets the axis at ") + rt.seqNumber(target, 5) + (", ln 2 is ") + rt.seqNumber(Math.log(2), 5) + ".")));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, ((g < target) ? rt.text("Die Gerade läuft rechts über den zweiten Punkt hinweg. Schiebe den Wert höher.", "On the right the line passes above the second point. Move the value up.") : rt.text("Die Gerade läuft rechts unter dem zweiten Punkt durch. Schiebe den Wert tiefer.", "On the right the line passes below the second point. Move the value down.")));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", hit, ((_u, now) => now));
return $__builder0$2;
}
export const QuadPlaceVisual = rt.struct("QuadPlaceVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.9 }], { body: (self) => QuadPlaceVisual_body(self) });
export const QuadPlaceVisual_River = rt.struct("QuadPlaceVisual_River", 'plain', [{ n: "title" }, { n: "depth" }, { n: "area" }]);
export function QuadPlaceVisual_rivers(self) {
return [QuadPlaceVisual_River(rt.text("Mulde", "Basin"), ((x) => (2.4 * (1 - (x * x)))), 19.2), QuadPlaceVisual_River(rt.text("Schief", "Skewed"), ((x$2) => ((2.4 * (1 - (x$2 * x$2))) * (1 + (0.6 * x$2)))), 19.2), QuadPlaceVisual_River(rt.text("Kanal", "Canal"), ((x$3) => (1.2 + ((0.9 * x$3) * x$3))), 18), QuadPlaceVisual_River(rt.text("Rinne", "Gully"), ((x$4) => ((2.4 * (1 - (x$4 * x$4))) * (1 - (x$4 * x$4)))), 15.36)];
}
export function QuadPlaceVisual_body(self) {
let best = (1 / Math.sqrt(3.0));
let found = (Math.abs((self.position - best)) < 0.006);
let t = (found ? best : self.position);
let all = QuadPlaceVisual_rivers(self);
let river = rt.seq.at(all, Math.min(Math.max(self.choice, 0), (rt.seq.count(all) - 1)));
let errors = rt.seq.map(all, (($0) => ((6 * ($0.depth((-t)) + $0.depth(t))) - $0.area)));
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(all, (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(180, rt.text(("" + ("Flussquerschnitt mit zwei Messstellen im Abstand ") + rt.seqNumber((6 * t), 2) + (" Meter von der Mitte")), ("" + ("River cross-section with two measuring points ") + rt.seqNumber((6 * t), 2) + (" metres from the middle"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-1), 1, true), new rt.Range((-3), 0.4, true), size);
$L2: for (const depth of rt.iter([1.0, 2.0])) {

let y = SeqScale_y_2(scale, (-depth));
Ctx_seqLine(context, rt.point(scale.left, y), rt.point((size.width - 8), y), rt.alpha(rt.color.tertiary, 0.25), 1);
Ctx_seqLabel(context, (rt.seqNumber(depth, 0) + " m"), rt.point((scale.left - 5), y), rt.unit.trailing);
}
$L4: for (const $i3 of rt.iter([[(-1.0), "−1"], [0.0, "0"], [1.0, "1"]])) {
if (!(true)) continue; let x = $i3[0]; let name = $i3[1];
Ctx_seqLabel(context, name, rt.point(SeqScale_x_2(scale, x), (size.height - 9)));
}
let bed = (($0$3) => (-river.depth($0$3)));
Ctx_quadArea(context, scale, (-1), 1, rt.alpha(SeqColor_point(), 0.2), bed);
$L6: for (const $i5 of rt.iter([[(-1.0), 0.0, (-t)], [0.0, 1.0, t]])) {
if (!(true)) continue; let from = $i5[0]; let to = $i5[1]; let node = $i5[2];
let y$2 = bed(node);
let box = rt.rect(SeqScale_x_2(scale, from), SeqScale_y_2(scale, 0), (SeqScale_x_2(scale, to) - SeqScale_x_2(scale, from)), (SeqScale_y_2(scale, y$2) - SeqScale_y_2(scale, 0)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), box), rt.alpha(SeqColor_marker(), 0.28));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), box), SeqColor_marker(), 2);
}
Ctx_quadCurve(context, scale, (-1), 1, SeqColor_point(), undefined, undefined, bed);
$L7: for (const node$2 of rt.iter([(-t), t])) {

Ctx_seqLine(context, SeqScale_point(scale, node$2, 0), SeqScale_point(scale, node$2, bed(node$2)), rt.alpha(rt.color.ink, 0.6), 2);
Ctx_seqDot(context, SeqScale_point(scale, node$2, bed(node$2)), SeqColor_point(), 6);
}
}));
let $__builder2$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = rt.v.flex(rt.v.color(rt.v.font(rt.v.text(rt.text("Fehler der Fläche in m²", "Error of the area in m²")), rt.appFont(13, "semibold")), rt.color.secondary), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
let $__builder1$3 = rt.v.each(rt.seq.indices(all), (($k8) => $k8), ((index) => {
let $__builder0$3 = null;
if ((index < rt.seq.count(errors))) {
let $__builder1$2 = QuadErrorBar(rt.seq.at(all, index).title, rt.seq.at(errors, index), 20, 1, 0.05);
let $__builder2 = $__builder1$2;
$__builder0$3 = rt.v.maybe($__builder2);
} else {
$__builder0$3 = rt.v.maybe(null);
}
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1$3);
}));
let $__builder3 = SeqSlider(rt.text("Abstand t von der Mitte", "Distance t from the middle"), ("±" + rt.seqNumber(t, (found ? 3 : 2), true)), rt.binding(self, "position"), new rt.Range(0, 1, true), 0.01);
let $__builder4 = SeqStatus((found ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (found ? rt.text("Hier stimmen Mulde, Schief und Kanal gleichzeitig, und zwar genau. Nur die Rinne passt nicht.", "Here basin, skewed and canal are right at the same time, and exactly so. Only the gully does not fit.") : ((t > best) ? rt.text("Du misst zu weit außen: Bei Mulde und Schief kommt zu wenig heraus, beim Kanal zu viel.", "You measure too far out: basin and skewed come out too small, the canal too large.") : rt.text("Du misst zu weit innen: Bei Mulde und Schief kommt zu viel heraus, beim Kanal zu wenig.", "You measure too far in: basin and skewed come out too large, the canal too small."))));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "success", found, ((_u, now) => now));
return $__builder0$4;
}
