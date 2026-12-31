// Erzeugt mit `npm run port-visuals` aus LessonCurveVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const CurveTint_plus = rt.lazy(() => SeqColor_point());
export const CurveTint_minus = rt.lazy(() => SeqColor_bad());
export function CurveTint_sign(value) {
return ((Math.abs(value) < 1e-9) ? SeqColor_good() : ((value > 0) ? CurveTint_plus() : CurveTint_minus()));
}
export function curveSigned(value, digits = 0) {
let text = rt.seqNumber(value, digits);
return (((value > 0) && !rt.eq(text, "0")) ? ("+" + text) : text);
}
export function Ctx_curveGraph(self, scale, range, width = 3, samples = 240, color, f) {
let inner = self;
(inner = rt.ctx.clip(inner, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 4, (scale.size.width - scale.left), ((scale.size.height - scale.bottom) - 2)))));
if (!((range.upperBound > range.lowerBound))) {
return;
}
let step = ((range.upperBound - range.lowerBound) / samples);
let limit = (3 * (scale.y.upperBound - scale.y.lowerBound));
function at(x) {
return SeqScale_point(scale, x, Math.min((scale.y.upperBound + limit), Math.max((scale.y.lowerBound - limit), f(x))));
}
let path = rt.paths.empty(); let tint = null;
$L1: for (const k of rt.iter(new rt.Range(0, samples, false))) {

let a = (range.lowerBound + (k * step));
let now = color((a + (step / 2)));
if (!rt.eq(now, tint)) {
{ let $c2, tint$2; if (($c2 = tint, true) && $c2 != null && (tint$2 = $c2, true)) {
rt.ctx.stroke(inner, path, tint$2, rt.strokeStyle(width, "round", "round"));
} }
path = rt.paths.empty();
(path = rt.paths.move(path, at(a)));
tint = now;
}
(path = rt.paths.line(path, at((a + step))));
}
{ let $c3, tint$3; if (($c3 = tint, true) && $c3 != null && (tint$3 = $c3, true)) {
rt.ctx.stroke(inner, path, tint$3, rt.strokeStyle(width, "round", "round"));
} }
}
export function Ctx_curveTangent(self, scale, x, y, slope, length, color, width = 4) {
let center = SeqScale_point(scale, x, y); let next = SeqScale_point(scale, (x + 1), (y + slope));
let dx = (next.x - center.x); let dy = (next.y - center.y); let norm = Math.sqrt(((dx * dx) + (dy * dy)));
let ux = (((dx / norm) * length) / 2); let uy = (((dy / norm) * length) / 2);
Ctx_seqLine(self, rt.point((center.x - ux), (center.y - uy)), rt.point((center.x + ux), (center.y + uy)), color, width);
}
export function Ctx_curveAxis(self, scale) {
Ctx_seqLine(self, rt.point(scale.left, SeqScale_y_2(scale, 0)), rt.point((scale.size.width - 8), SeqScale_y_2(scale, 0)), rt.color.tertiary, 1.5);
}
export function Ctx_curveMarker(self, point) {
Ctx_seqDot(self, point, rt.color.navy, 8);
Ctx_seqDot(self, point, SeqColor_marker(), 6);
}
export const CurveValue = rt.struct("CurveValue", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => CurveValue_body(self) });
export function CurveValue_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 2, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(12, "semibold")), rt.color.secondary), 1), 0.7);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity), "vertical", 8), rt.v.fill(rt.v.rounded(12), rt.color.headerTint)), "combine");
return $__builder0$2;
}
export const CurveWaveVisual = rt.struct("CurveWaveVisual", 'view', [{ n: "day", w: 'State', d: () => 4.0 }], { body: (self) => CurveWaveVisual_body(self) });
export function CurveWaveVisual_sick(self, n) {
let t = n;
return (((30 * t) * t) - ((t * t) * t));
}
export function CurveWaveVisual_gain(self, n) {
return (CurveWaveVisual_sick(self, n) - CurveWaveVisual_sick(self, (n - 1)));
}
export function CurveWaveVisual_body(self) {
let today = Math.trunc(self.day);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Säulen für die Zahl der Kranken bis Tag ") + rt.int(today)), ("" + ("Bars for the number of sick people up to day ") + rt.int(today))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.3, 30.7, true), new rt.Range(0, 4300, true), size, 42);
Ctx_seqAxes(context, scale, [1, 10, 20, 30], [0, 1000, 2000, 3000, 4000], 0);
let width = ((SeqScale_x_2(scale, 2) - SeqScale_x_2(scale, 1)) * 0.74);
$L1: for (const n of rt.iter(new rt.Range(1, today, true))) {

let x = (SeqScale_x_2(scale, n) - (width / 2));
let before = SeqScale_y_2(scale, CurveWaveVisual_sick(self, (n - 1))); let now = SeqScale_y_2(scale, CurveWaveVisual_sick(self, n)); let floor = SeqScale_y_2(scale, 0);
let base = rt.rect(x, Math.max(before, now), width, (floor - Math.max(before, now)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), base), rt.alpha(SeqColor_point(), 0.3));
if ((now < before)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(x, now, width, (before - now))), SeqColor_point());
} else {
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), rt.rect((x + 0.75), before, (width - 1.5), (now - before))), SeqColor_bad(), 1.5);
}
}
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = CurveValue(rt.text("Kranke heute", "Sick today"), rt.seqNumber(CurveWaveVisual_sick(self, today), 0));
let $__builder1 = CurveValue(rt.text("gestern dazu", "change yesterday"), ((today > 1) ? curveSigned(CurveWaveVisual_gain(self, (today - 1))) : "–"));
let $__builder2 = CurveValue(rt.text("heute dazu", "change today"), curveSigned(CurveWaveVisual_gain(self, today)), ((CurveWaveVisual_gain(self, today) > 0) ? CurveTint_plus() : CurveTint_minus()));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Heute ist Tag", "Today is day"), ("" + rt.int(today)), rt.binding(self, "day"), new rt.Range(1, 30, true));
let $__builder3 = SeqStatus((((today >= 12) && (today <= 20)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), CurveWaveVisual_status(self, today));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "selection", today);
return $__builder0$3;
}
export function CurveWaveVisual_status(self, day) {
$W2: { const $s1 = day;
if (rt.seq.contains(new rt.Range(-Infinity, 10, false), $s1)) {
return rt.text("Es werden mehr, und jeden Tag kommen mehr dazu als am Tag davor.", "The number rises, and every day more people are added than the day before.");
break $W2; }
if (rt.eq(10, $s1) || rt.eq(11, $s1)) {
return rt.text("299 neue Kranke an einem Tag. Mehr kommen an keinem Tag dazu.", "299 new patients in one day. No day adds more than that.");
break $W2; }
if (rt.seq.contains(new rt.Range(12, 20, true), $s1)) {
return rt.text("Die Zahl steigt noch immer. Aber heute kamen weniger dazu als gestern.", "The number is still rising. But fewer were added today than yesterday.");
break $W2; }
{
return rt.text("Jetzt sinkt die Zahl. Der orange Rahmen zeigt den Rückgang seit gestern. Der Gipfel war am Tag 20.", "Now the number is falling. The orange frame shows the drop since yesterday. The peak was on day 20.");
break $W2; }
}
}
export const CurveSlopeVisual = rt.struct("CurveSlopeVisual", 'view', [{ n: "x", w: 'State', d: () => (-1.7) }], { body: (self) => CurveSlopeVisual_body(self) });
export function CurveSlopeVisual_f(self, x) {
return (((x * x) * x) - (3 * x));
}
export function CurveSlopeVisual_slope(self, x) {
return (((3 * x) * x) - 3);
}
export function CurveSlopeVisual_body(self) {
let x = (rt.round((self.x * 10)) / 10);
let m = CurveSlopeVisual_slope(self, x);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(180, rt.text(("" + ("Graph von f mit Tangente bei x = ") + rt.seqNumber(x, 1)), ("" + ("Graph of f with tangent at x = ") + rt.seqNumber(x, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.1), 2.1, true), new rt.Range((-3.2), 3.2, true), size);
Ctx_seqAxes(context, scale, [(-2), (-1), 0, 1, 2], [(-2), 0, 2]);
Ctx_curveAxis(context, scale);
$L1: for (const zero of rt.iter([(-1.0), 1.0])) {
 if (!((x >= zero))) continue;
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, zero), 6), rt.point(SeqScale_x_2(scale, zero), (size.height - 20)), SeqColor_good(), 1.5, true);
}
Ctx_curveGraph(context, scale, new rt.Range((-2.1), 2.1, true), 2, undefined, ((_u) => rt.alpha(rt.color.tertiary, 0.6)), ((self$) => ((x$2) => CurveSlopeVisual_f(self$, x$2)))(self));
Ctx_curveGraph(context, scale, new rt.Range((-2.1), Math.max(x, (-2.09)), true), undefined, undefined, (($0) => CurveTint_sign(CurveSlopeVisual_slope(self, $0))), ((self$$2) => ((x$3) => CurveSlopeVisual_f(self$$2, x$3)))(self));
Ctx_curveTangent(context, scale, x, CurveSlopeVisual_f(self, x), m, 84, rt.color.ink, 2.5);
Ctx_curveMarker(context, SeqScale_point(scale, x, CurveSlopeVisual_f(self, x)));
Ctx_seqLabel(context, "f", rt.point((scale.left + 12), 18), undefined, rt.color.ink, 15, true);
}));
let $__builder1 = SeqPlot(150, rt.text(("" + ("Graph der Ableitung bis x = ") + rt.seqNumber(x, 1)), ("" + ("Graph of the derivative up to x = ") + rt.seqNumber(x, 1))), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-2.1), 2.1, true), new rt.Range((-4.2), 10.8, true), size$2);
Ctx_seqAxes(context$2, scale$2, [(-2), (-1), 0, 1, 2], [(-3), 0, 5, 10]);
Ctx_curveAxis(context$2, scale$2);
$L2: for (const zero$2 of rt.iter([(-1.0), 1.0])) {
 if (!((x >= zero$2))) continue;
Ctx_seqLine(context$2, rt.point(SeqScale_x_2(scale$2, zero$2), 0), rt.point(SeqScale_x_2(scale$2, zero$2), SeqScale_y_2(scale$2, 0)), SeqColor_good(), 1.5, true);
Ctx_seqDot(context$2, SeqScale_point(scale$2, zero$2, 0), SeqColor_good(), 5);
}
Ctx_curveGraph(context$2, scale$2, new rt.Range((-2.1), Math.max(x, (-2.09)), true), undefined, undefined, (($0$2) => CurveTint_sign(CurveSlopeVisual_slope(self, $0$2))), ((self$$3) => ((x$4) => CurveSlopeVisual_slope(self$$3, x$4)))(self));
Ctx_curveMarker(context$2, SeqScale_point(scale$2, x, m));
Ctx_seqLabel(context$2, "f′", rt.point(((size$2.width / 2) + 34), 18), undefined, rt.color.ink, 15, true);
}));
let $__builder2 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(x, 1)), rt.binding(self, "x"), new rt.Range((-2), 2, true), 0.1);
let $__builder3 = SeqStatus(((Math.abs(m) < 1e-9) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), CurveSlopeVisual_status(self, x, m));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", (Math.abs(m) < 1e-9), ((_u$2, now) => now));
return $__builder0$2;
}
export function CurveSlopeVisual_status(self, x, m) {
if ((Math.abs(m) < 1e-9)) {
return ((x < 0) ? rt.text("Steigung 0. Davor ging es bergauf, danach geht es bergab. Hier trifft f′ die x-Achse.", "Slope 0. It went uphill before and goes downhill after. Here f′ meets the x-axis.") : rt.text("Steigung 0. Davor ging es bergab, danach geht es bergauf. Wieder trifft f′ die x-Achse.", "Slope 0. It went downhill before and goes uphill after. Again f′ meets the x-axis."));
}
let value = rt.seqNumber(m, 2);
return ((m > 0) ? rt.text(("" + ("Die Steigung ist ") + value + (", also positiv: f steigt, und f′ liegt über der x-Achse.")), ("" + ("The slope is ") + value + (", so positive: f rises, and f′ lies above the x-axis."))) : rt.text(("" + ("Die Steigung ist ") + value + (", also negativ: f fällt, und f′ liegt unter der x-Achse.")), ("" + ("The slope is ") + value + (", so negative: f falls, and f′ lies below the x-axis."))));
}
export const CurveTableVisual = rt.struct("CurveTableVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "marks", w: 'State', d: () => rt.seq.repeat(0, 12) }], { body: (self) => CurveTableVisual_body(self) });
export const CurveTableVisual_Item = rt.struct("CurveTableVisual_Item", 'plain', [{ n: "title" }, { n: "factors" }, { n: "x" }, { n: "y" }, { n: "f" }, { n: "done" }]);
export const CurveTableVisual_probes = rt.lazy(() => [(-1.0), 1.0, 3.0]);
export function CurveTableVisual_items(self) {
return [CurveTableVisual_Item("\\(x(x-2)\\)", [["\\(x\\)", (($0) => $0)], ["\\(x-2\\)", (($0$2) => ($0$2 - 2))]], new rt.Range((-1.3), 3.3, true), new rt.Range((-2.7), 1.5, true), (($0$3) => (((($0$3 * $0$3) * $0$3) / 3) - ($0$3 * $0$3))), rt.text("Fertig. f steigt, fällt und steigt wieder. Bei beiden Nullstellen wechselt f′ das Vorzeichen.", "Done. f rises, falls and rises again. f′ changes sign at both zeros.")), CurveTableVisual_Item("\\(x^2(x-2)\\)", [["\\(x^2\\)", (($0$4) => ($0$4 * $0$4))], ["\\(x-2\\)", (($0$5) => ($0$5 - 2))]], new rt.Range((-1.2), 2.9, true), new rt.Range((-1.8), 2, true), (($0$6) => ((Math.pow($0$6, 4) / 4) - ((2 * Math.pow($0$6, 3)) / 3))), rt.text("Fertig. Bei 0 ist f′ null, wechselt aber das Vorzeichen nicht: f fällt davor und danach.", "Done. f′ is zero at 0 but does not change sign: f falls before and after.")), CurveTableVisual_Item("\\(x(2-x)e^{-x}\\)", [["\\(x\\)", (($0$7) => $0$7)], ["\\(2-x\\)", (($0$8) => (2 - $0$8))], ["\\(e^{-x}\\)", (($0$9) => Math.exp((-$0$9)))]], new rt.Range((-0.8), 5, true), new rt.Range((-0.25), 1.6, true), (($0$10) => (($0$10 * $0$10) * Math.exp((-$0$10)))), rt.text("Fertig. e hoch minus x ist immer positiv und ändert nie etwas. Diese Zeile kannst du dir sparen.", "Done. e to the minus x is always positive and never changes anything. You can skip that row."))];
}
export function CurveTableVisual_correct(self, item, row, column) {
let x = rt.seq.at(CurveTableVisual_probes(), column);
let value = ((row < rt.seq.count(item.factors)) ? (rt.seq.at(item.factors, row)[1])(x) : rt.seq.reduce(item.factors, 1, (($0, $1) => ($0 * ($1[1])(x)))));
return ((value > 0) ? 1 : (-1));
}
export function CurveTableVisual_body(self) {
let item = rt.seq.at(CurveTableVisual_items(self), self.choice);
let rows = (rt.seq.count(item.factors) + 1);
let right = rt.seq.map(new rt.Range(0, (rows * 3), false), (($0) => (rt.seq.at(self.marks, $0) === CurveTableVisual_correct(self, item, Math.trunc($0 / 3), ($0 % 3)))));
let wrong = rt.seq.firstWhere(new rt.Range(0, (rows * 3), false), (($0$2) => ((rt.seq.at(self.marks, $0$2) !== 0) && (!rt.seq.at(right, $0$2)))));
let solved = rt.seq.every(right, (($0$3) => $0$3));
let $__builder0$9 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(CurveTableVisual_items(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0$4) => rt.kp($kp$, $0$4)); })()), ({ get: (() => self.choice), set: (($0$5) => {
self.choice = $0$5;
self.marks = rt.seq.repeat(0, 12);
}) }));
let $__builder1$5 = rt.v.grid(undefined, 6, 6, (() => {
let $__builder0$4 = rt.v.gridRow(undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label("x"), rt.appFont(14, "bold")), rt.color.secondary);
let $__builder1 = rt.v.each(["x < 0", "0 < x < 2", "x > 2"], (($k2) => $k2), ((title) => {
let $__builder0$3 = rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "bold")), rt.color.secondary), 1), 0.7), undefined, undefined, Infinity);
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder1$4 = rt.v.each(new rt.Range(0, rows, false), (($k3) => $k3), ((row) => {
let $__builder0$8 = rt.v.gridRow(undefined, (() => {
let $__builder0$6 = rt.v.frame(rt.v.color(rt.v.group((() => {
let $__builder0$5;
if ((row < rt.seq.count(item.factors))) {
let $__builder1$2 = rt.v.fixed(rt.v.math(rt.seq.at(item.factors, row)[0], 16));
let $__builder2 = $__builder1$2;
$__builder0$5 = rt.v.either(0, $__builder2);
} else {
let $__builder3 = rt.v.fixed(rt.v.math("\\(f'(x)\\)", 16, true));
let $__builder4 = $__builder3;
$__builder0$5 = rt.v.either(1, $__builder4);
}
return $__builder0$5;
})), rt.color.ink), 56);
let $__builder1$3 = rt.v.each(new rt.Range(0, 3, false), (($k4) => $k4), ((column) => {
let $__builder0$7 = CurveTableVisual_cell(self, ((row * 3) + column), (row === (rows - 1)), rt.eq(wrong, ((row * 3) + column)), column);
return $__builder0$7;
}));
return rt.v.block($__builder0$6, $__builder1$3);
}));
return $__builder0$8;
}));
return rt.v.block($__builder0$4, $__builder1$4);
}));
let $__builder2$2 = SeqPlot(130, rt.text("Graph von f, soweit die Tabelle stimmt", "Graph of f as far as the table is right"), ((context, size) => {
let scale = SeqScale(item.x, item.y, size, 14);
Ctx_curveAxis(context, scale);
$L5: for (const n of rt.iter([0, 2])) {

Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, n), 4), rt.point(SeqScale_x_2(scale, n), (size.height - 20)), rt.color.tertiary, 1.2, true);
Ctx_seqLabel(context, ("" + rt.int(n)), rt.point(SeqScale_x_2(scale, n), (size.height - 9)));
}
let pieces = [new rt.Range(item.x.lowerBound, 0, true), new rt.Range(0, 2, true), new rt.Range(2, item.x.upperBound, true)];
$L6: for (const column$2 of rt.iter(new rt.Range(0, 3, false))) {
 if (!(rt.seq.at(right, (((rows - 1) * 3) + column$2)))) continue;
let sign = CurveTableVisual_correct(self, item, (rows - 1), column$2);
Ctx_curveGraph(context, scale, rt.seq.at(pieces, column$2), undefined, 80, ((_u) => CurveTint_sign(sign)), item.f);
}
Ctx_seqLabel(context, "f", rt.point((size.width - 16), 16), undefined, rt.color.ink, 15, true);
}));
let $__builder3$2 = SeqStatus((solved ? SeqStatus_Mood.good : (!rt.eq(wrong, null) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), (solved ? item.done : (rt.opt(wrong, (($0$6) => CurveTableVisual_hint(self, item, $0$6))) ?? rt.text("Tippe auf ein Feld: erst Plus, beim zweiten Mal Minus. Jede richtige Spalte in der Zeile f′ zeichnet ein Stück von f.", "Tap a cell: first plus, the second time minus. Every correct column in the f′ row draws a piece of f."))));
return rt.v.block($__builder0, $__builder1$5, $__builder2$2, $__builder3$2);
})), "selection", self.marks), "success", solved, ((_u$2, now) => now));
return $__builder0$9;
}
export function CurveTableVisual_cell(self, index, isResult, isWrong, column) {
let mark = rt.seq.at(self.marks, index);
let tint = ((mark === 0) ? rt.color.tertiary : ((mark > 0) ? CurveTint_plus() : CurveTint_minus()));
return rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => self.marks = rt.setAt(self.marks, index, ((mark === 1) ? (-1) : 1))))), (() => {
let $__builder0 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.label(((mark === 0) ? "?" : ((mark > 0) ? "+" : "−"))), rt.appFont(20, "bold")), ((mark === 0) ? rt.color.tertiary : (isResult ? rt.color.white : tint))), undefined, undefined, Infinity, 44), rt.v.fill(rt.v.rounded(11), ((mark === 0) ? rt.color.background : (isResult ? tint : rt.alpha(tint, 0.14))))), rt.v.stroke(rt.v.rounded(11), (isWrong ? rt.color.ink : rt.color.border), (isWrong ? 2 : 1)));
return $__builder0;
})), (rt.text(("" + ("Spalte ") + rt.int((column + 1)) + (", ")), ("" + ("Column ") + rt.int((column + 1)) + (", "))) + ((mark === 0) ? rt.text("leer", "empty") : ((mark > 0) ? "plus" : "minus"))));
}
export function CurveTableVisual_hint(self, item, index) {
let row = Math.trunc(index / 3); let column = (index % 3); let x = rt.seq.at(CurveTableVisual_probes(), column);
if ((row < rt.seq.count(item.factors))) {
let value = rt.seqNumber((rt.seq.at(item.factors, row)[1])(x), 2);
return rt.text(("" + ("Das umrandete Feld stimmt noch nicht. Setze dort x = ") + rt.seqNumber(x) + (" ein: Der Faktor hat den Wert ") + value + "."), ("" + ("The outlined cell is not right yet. Put in x = ") + rt.seqNumber(x) + (": the factor has the value ") + value + "."));
}
let minus = rt.seq.countWhere(item.factors, (($0) => (($0[1])(x) < 0)));
return ((minus === 1) ? rt.text("Zähle in dieser Spalte die Faktoren mit Minus: Es ist einer. Ein Minus bleibt ein Minus.", "Count the negative factors in this column: there is one. One minus stays a minus.") : ((minus === 0) ? rt.text("In dieser Spalte ist kein Faktor negativ. Dann ist auch das Produkt positiv.", "No factor is negative in this column. So the product is positive too.") : rt.text("Zähle in dieser Spalte die Faktoren mit Minus: Es sind zwei. Minus mal Minus ist Plus.", "Count the negative factors in this column: there are two. Minus times minus is plus.")));
}
export const CurveCriticalVisual = rt.struct("CurveCriticalVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => (-1.2) }, { n: "seen", w: 'State', d: () => rt.set([(-1)]) }], { body: (self) => CurveCriticalVisual_body(self) });
export const CurveCriticalVisual_Item = rt.struct("CurveCriticalVisual_Item", 'plain', [{ n: "title" }, { n: "f" }, { n: "slope" }, { n: "verdict" }, { n: "isExtremum" }]);
export function CurveCriticalVisual_items(self) {
return [CurveCriticalVisual_Item("\\(x^2\\)", (($0) => ($0 * $0)), (($0$2) => (2 * $0$2)), rt.text("Von Minus nach Plus: erst bergab, dann bergauf. Bei 0 liegt ein Tiefpunkt.", "From minus to plus: downhill, then uphill. There is a minimum at 0."), true), CurveCriticalVisual_Item("\\(x^3\\)", (($0$3) => (($0$3 * $0$3) * $0$3)), (($0$4) => ((3 * $0$4) * $0$4)), rt.text("Plus und wieder Plus. Bei 0 ist es kurz flach, dann geht es weiter bergauf. Kein Extremum.", "Plus and plus again. It is flat for a moment at 0, then uphill again. No extremum."), false), CurveCriticalVisual_Item("\\(-x^4\\)", (($0$5) => (-Math.pow($0$5, 4))), (($0$6) => ((-4) * Math.pow($0$6, 3))), rt.text("Von Plus nach Minus: erst bergauf, dann bergab. Bei 0 liegt ein Hochpunkt.", "From plus to minus: uphill, then downhill. There is a maximum at 0."), true), CurveCriticalVisual_Item("\\(|x|\\)", (($0$7) => Math.abs($0$7)), (($0$8) => (($0$8 < 0) ? (-1) : 1)), rt.text("Von Minus nach Plus, also ein Tiefpunkt. Und das, obwohl es bei 0 gar keine Ableitung gibt.", "From minus to plus, so a minimum. And that although there is no derivative at 0."), true)];
}
export function CurveCriticalVisual_body(self) {
let item = rt.seq.at(CurveCriticalVisual_items(self), self.choice);
let x = (rt.round((self.x * 10)) / 10);
let corner = ((self.choice === 3) && (Math.abs(x) < 1e-9));
let done = (rt.seq.contains(self.seen, (-1)) && rt.seq.contains(self.seen, 1));
let $__builder0$3 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(CurveCriticalVisual_items(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.x = (-1.2);
self.seen = rt.set([(-1)]);
}) }));
let $__builder1 = SeqPlot(200, rt.text(("" + ("Graph mit Tangente bei x = ") + rt.seqNumber(x, 1)), ("" + ("Graph with tangent at x = ") + rt.seqNumber(x, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-1.5), 1.5, true), new rt.Range((-2.3), 2, true), size);
Ctx_seqAxes(context, scale, [(-1), 0, 1], [(-2), (-1), 0, 1, 2]);
Ctx_curveAxis(context, scale);
Ctx_curveGraph(context, scale, new rt.Range((-1.5), 1.5, true), undefined, undefined, ((mid) => (rt.seq.contains(self.seen, ((mid < 0) ? (-1) : 1)) ? CurveTint_sign(item.slope(mid)) : rt.color.tertiary)), item.f);
if ((!corner)) {
Ctx_curveTangent(context, scale, x, item.f(x), item.slope(x), 90, rt.color.ink, 2.5);
}
Ctx_curveMarker(context, SeqScale_point(scale, x, item.f(x)));
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = CurveCriticalVisual_box(self, rt.text("f′ links von 0", "f′ left of 0"), (rt.seq.contains(self.seen, (-1)) ? item.slope((-1)) : null));
let $__builder1$2 = CurveValue(rt.text("f′ bei 0", "f′ at 0"), ((self.choice === 3) ? rt.text("keine", "none") : "0"));
let $__builder2 = CurveCriticalVisual_box(self, rt.text("f′ rechts von 0", "f′ right of 0"), (rt.seq.contains(self.seen, 1) ? item.slope(1) : null));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(x, 1)), rt.binding(self, "x"), new rt.Range((-1.2), 1.2, true), 0.1);
let $__builder4 = SeqStatus(((!done) ? SeqStatus_Mood.neutral : (item.isExtremum ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), (done ? item.verdict : (corner ? rt.text("Hier ist ein Knick. Eine Tangente gibt es an dieser Stelle nicht. Wandere weiter.", "There is a kink here, and no tangent at this point. Keep going.") : rt.text("Links von 0 kennst du das Vorzeichen schon. Wandere über 0 hinweg nach rechts.", "You already know the sign left of 0. Move past 0 to the right."))));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), self.x, undefined, ((_u, now) => {
if ((Math.abs(now) > 0.05)) {
(($t2) => (self.seen = $t2[0], $t2[1]))(rt.sets.insert(self.seen, ((now < 0) ? (-1) : 1)));
}
})), "success", done, ((_u$2, now$2) => now$2));
return $__builder0$3;
}
export function CurveCriticalVisual_box(self, title, slope) {
return CurveValue(title, (rt.opt(slope, (($0) => (($0 > 0) ? "+" : "−"))) ?? "?"), (rt.opt(slope, (($0$2) => CurveTint_sign($0$2))) ?? rt.color.tertiary));
}
export const CurveWheelVisual = rt.struct("CurveWheelVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => (-1.5) }], { body: (self) => CurveWheelVisual_body(self) });
export function CurveWheelVisual_f(self, x) {
return ((self.choice === 0) ? (((x * x) * x) - (3 * x)) : Math.pow(x, 4));
}
export function CurveWheelVisual_slope(self, x) {
return ((self.choice === 0) ? (((3 * x) * x) - 3) : (4 * Math.pow(x, 3)));
}
export function CurveWheelVisual_bend(self, x) {
return ((self.choice === 0) ? (6 * x) : ((12 * x) * x));
}
export function CurveWheelVisual_angle(self, x) {
let stretch = ((self.choice === 0) ? 0.55 : 0.5);
let curvature = ((stretch * CurveWheelVisual_bend(self, x)) / Math.pow((1 + Math.pow((stretch * CurveWheelVisual_slope(self, x)), 2)), 1.5));
return (((-100) * ((curvature < 0) ? (-1) : 1)) * Math.sqrt(Math.min(1, (Math.abs(curvature) / 3.4))));
}
export function CurveWheelVisual_body(self) {
let x = (rt.round((self.x * 10)) / 10);
let b = CurveWheelVisual_bend(self, x);
let straight = (Math.abs(b) < 1e-9);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(x^3-3x\\)", "\\(x^4\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.x = (($0 === 0) ? (-1.5) : (-1));
}) }));
let $__builder1 = SeqPlot(210, rt.text(("" + ("Graph als Straße, Position x = ") + rt.seqNumber(x, 1)), ("" + ("Graph as a road, position x = ") + rt.seqNumber(x, 1))), ((context, size) => {
let half = ((self.choice === 0) ? 2.1 : 1.35);
let scale = SeqScale(new rt.Range((-half), half, true), ((self.choice === 0) ? new rt.Range((-3.1), 3.1, true) : new rt.Range((-0.4), 2.8, true)), size);
Ctx_seqAxes(context, scale, ((self.choice === 0) ? [(-2), (-1), 0, 1, 2] : [(-1), 0, 1]), ((self.choice === 0) ? [(-2), 0, 2] : [0, 1, 2]));
Ctx_curveGraph(context, scale, new rt.Range((-half), half, true), 11, undefined, ((_u) => rt.alpha(rt.color.tertiary, 0.22)), ((self$) => ((x$2) => CurveWheelVisual_f(self$, x$2)))(self));
Ctx_curveGraph(context, scale, new rt.Range((-half), Math.max(x, ((-half) + 0.01)), true), undefined, undefined, (($0$2) => CurveTint_sign(CurveWheelVisual_bend(self, $0$2))), ((self$$2) => ((x$3) => CurveWheelVisual_f(self$$2, x$3)))(self));
Ctx_curveTangent(context, scale, x, CurveWheelVisual_f(self, x), CurveWheelVisual_slope(self, x), 80, rt.color.ink, 2.5);
Ctx_curveMarker(context, SeqScale_point(scale, x, CurveWheelVisual_f(self, x)));
}));
let $__builder2$2 = rt.v.hstack(undefined, 16, (() => {
let $__builder0$2 = rt.v.a11yHidden(rt.v.frame(rt.v.rotate(rt.v.color(rt.v.font(rt.v.icon("steeringwheel"), rt.systemFont(52, "medium")), CurveTint_sign(b)), (CurveWheelVisual_angle(self, x) * Math.PI / 180)), 66, 66), true);
let $__builder1$2 = CurveValue(rt.text("Du lenkst", "You steer"), (straight ? rt.text("geradeaus", "straight") : ((b > 0) ? rt.text("nach links", "left") : rt.text("nach rechts", "right"))), CurveTint_sign(b));
let $__builder2 = CurveValue("f″(x)", rt.seqNumber(b, 2), CurveTint_sign(b));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Fahre los", "Drive"), ("x = " + rt.seqNumber(x, 1)), rt.binding(self, "x"), ((self.choice === 0) ? new rt.Range((-2), 2, true) : new rt.Range((-1.2), 1.2, true)), 0.1);
let $__builder4 = SeqStatus((straight ? ((self.choice === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.bad) : SeqStatus_Mood.neutral), CurveWheelVisual_status(self, x, straight));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "success", (straight && (self.choice === 0)), ((_u$2, now) => now));
return $__builder0$3;
}
export function CurveWheelVisual_status(self, x, straight) {
if ((self.choice === 1)) {
return (straight ? rt.text("Kurz geradeaus. Aber davor und danach lenkst du nach links. Die Krümmung wechselt hier nicht.", "Straight for a moment. But before and after you steer left. The curvature does not change here.") : rt.text("Linkskurve. Fahre über 0 hinweg: Wechselt das Lenkrad die Seite?", "Left-hand bend. Drive past 0: does the wheel change sides?"));
}
if (straight) {
return rt.text("Das Lenkrad steht gerade und wechselt die Seite: Hier ist der Wendepunkt. Bergab geht es trotzdem weiter.", "The wheel is straight and changes sides: this is the inflection point. It still goes downhill.");
}
return ((x < 0) ? rt.text("Rechtskurve: f″ ist negativ. Ob es bergauf oder bergab geht, ändert daran nichts.", "Right-hand bend: f″ is negative. Uphill or downhill makes no difference.") : rt.text("Linkskurve: f″ ist positiv, und die Steigung wird immer größer.", "Left-hand bend: f″ is positive, and the slope keeps growing."));
}
export const CurveStackVisual = rt.struct("CurveStackVisual", 'view', [{ n: "day", w: 'State', d: () => 4.0 }], { body: (self) => CurveStackVisual_body(self) });
export const CurveStackVisual_rows = rt.lazy(() => [["f", "Kranke", "patients", new rt.Range((-200), 4300, true), [0, 2000, 4000]], ["f′", "Zuwachs pro Tag", "change per day", new rt.Range((-960), 420, true), [(-900), 0, 300]], ["f″", "Änderung des Zuwachses", "change of the change", new rt.Range((-130), 80, true), [(-120), 0, 60]]]);
export function CurveStackVisual_value(row, t) {
return rt.seq.at([(((30 * t) * t) - ((t * t) * t)), ((60 * t) - ((3 * t) * t)), (60 - (6 * t))], row);
}
export function CurveStackVisual_body(self) {
let t = rt.round(self.day);
let $__builder0$6 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$5 = rt.v.vstack(undefined, 10, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((row) => {
let $__builder0$3 = rt.v.vstack(undefined, 4, (() => {
let $__builder0$2 = rt.v.a11yHidden(rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.text(rt.text(rt.seq.at(CurveStackVisual_rows(), row)[1], rt.seq.at(CurveStackVisual_rows(), row)[2])), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.tabular(rt.v.color(rt.v.label(("" + rt.seq.at(CurveStackVisual_rows(), row)[0] + "(" + rt.int(Math.trunc(t)) + (") = ") + rt.seqNumber(CurveStackVisual_value(row, t), 0))), rt.color.ink));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), rt.appFont(13, "bold")), true);
let $__builder1$2 = CurveStackVisual_plot(self, row, t);
return rt.v.block($__builder0$2, $__builder1$2);
}));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder1$3 = SeqSlider(rt.text("Tag t", "Day t"), ("" + ("t = ") + rt.int(Math.trunc(t))), rt.binding(self, "day"), new rt.Range(0, 30, true));
let $__builder2$2 = SeqStatus((((t === 10) || (t === 20)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), CurveStackVisual_status(self, t));
return rt.v.block($__builder0$5, $__builder1$3, $__builder2$2);
})), "success", ((t === 10) || (t === 20)), ((_u, now) => now));
return $__builder0$6;
}
export function CurveStackVisual_plot(self, row, t) {
let info = rt.seq.at(CurveStackVisual_rows(), row);
let value = CurveStackVisual_value(row, t);
return SeqPlot(((row === 0) ? 112 : 92), rt.text(("" + (info[1]) + (" am Tag ") + rt.int(Math.trunc(t)) + (": ") + rt.seqNumber(value, 0)), ("" + (info[2]) + (" on day ") + rt.int(Math.trunc(t)) + (": ") + rt.seqNumber(value, 0))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 30, true), info[3], size, 42, 20);
Ctx_seqAxes(context, scale, [0, 10, 20, 30], info[4], 0);
Ctx_curveAxis(context, scale);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, t), 4), rt.point(SeqScale_x_2(scale, t), (size.height - 18)), SeqColor_marker(), 3);
Ctx_curveGraph(context, scale, new rt.Range(0, 30, true), undefined, undefined, (($0) => ((row === 0) ? SeqColor_point() : CurveTint_sign(CurveStackVisual_value(row, $0)))), (($0$2) => CurveStackVisual_value(row, $0$2)));
let hit = ((t === 10) || ((t === 20) && (row < 2)));
if (hit) {
Ctx_seqDot(context, SeqScale_point(scale, t, value), SeqColor_good(), 5, true);
} else {
Ctx_curveMarker(context, SeqScale_point(scale, t, value));
}
}));
}
export function CurveStackVisual_status(self, t) {
$W2: { const $s1 = t;
if (rt.eq(0, $s1)) {
return rt.text("Die Welle beginnt. Der Zuwachs ist noch 0, wächst aber sofort.", "The wave begins. The change is still 0 but starts growing at once.");
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 10, false), $s1)) {
return rt.text("f steigt, und f′ steigt auch: Es werden immer schneller mehr Kranke.", "f rises and f′ rises too: the number of patients grows faster and faster.");
break $W2; }
if (rt.eq(10, $s1)) {
return rt.text("Die Wende: f′ ist am größten, f″ geht durch 0, und f wechselt von der Linkskurve in die Rechtskurve.", "The turning point: f′ is largest, f″ passes through 0, and f changes from a left bend to a right bend.");
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 20, false), $s1)) {
return rt.text("f steigt weiter, denn f′ ist positiv. Aber f″ ist negativ: Der Zuwachs schrumpft.", "f keeps rising, because f′ is positive. But f″ is negative: the growth shrinks.");
break $W2; }
if (rt.eq(20, $s1)) {
return rt.text("Der Gipfel: f′ geht durch 0 und wechselt von Plus nach Minus.", "The peak: f′ passes through 0 and changes from plus to minus.");
break $W2; }
{
return rt.text("f′ ist negativ, also sinkt die Zahl der Kranken.", "f′ is negative, so the number of patients falls.");
break $W2; }
}
}
export const CurveMatchVisual = rt.struct("CurveMatchVisual", 'view', [{ n: "round", w: 'State', d: () => 0 }, { n: "picked", w: 'State', d: () => null }], { body: (self) => CurveMatchVisual_body(self) });
export const CurveMatchVisual_Kind = rt.enum("CurveMatchVisual_Kind", [{ n: "right" }, { n: "flipped" }, { n: "second" }, { n: "itself" }]);
export const CurveMatchVisual_Option = rt.struct("CurveMatchVisual_Option", 'plain', [{ n: "kind" }, { n: "f" }]);
export const CurveMatchVisual_Round = rt.struct("CurveMatchVisual_Round", 'plain', [{ n: "f" }, { n: "options" }, { n: "why" }]);
export function CurveMatchVisual_rounds(self) {
return [CurveMatchVisual_Round((($0) => (1.5 - (($0 * $0) / 2))), [CurveMatchVisual_Option(CurveMatchVisual_Kind.flipped, (($0$2) => $0$2)), CurveMatchVisual_Option(CurveMatchVisual_Kind.right, (($0$3) => (-$0$3))), CurveMatchVisual_Option(CurveMatchVisual_Kind.second, ((_u) => (-1))), CurveMatchVisual_Option(CurveMatchVisual_Kind.itself, (($0$4) => (1.5 - (($0$4 * $0$4) / 2))))], rt.text("Richtig. f steigt bis 0 und fällt danach. Also ist f′ erst positiv, dann negativ, und bei 0 null.", "Right. f rises up to 0 and falls afterwards. So f′ is first positive, then negative, and zero at 0.")), CurveMatchVisual_Round((($0$5) => (((($0$5 * $0$5) * $0$5) / 3) - $0$5)), [CurveMatchVisual_Option(CurveMatchVisual_Kind.itself, (($0$6) => (((($0$6 * $0$6) * $0$6) / 3) - $0$6))), CurveMatchVisual_Option(CurveMatchVisual_Kind.flipped, (($0$7) => (1 - ($0$7 * $0$7)))), CurveMatchVisual_Option(CurveMatchVisual_Kind.second, (($0$8) => (2 * $0$8))), CurveMatchVisual_Option(CurveMatchVisual_Kind.right, (($0$9) => (($0$9 * $0$9) - 1)))], rt.text("Richtig. Aus Hochpunkt und Tiefpunkt werden zwei Nullstellen, und am steilsten Stück bergab liegt der tiefste Punkt von f′.", "Right. The maximum and minimum become two zeros, and where f falls most steeply, f′ has its lowest point.")), CurveMatchVisual_Round((($0$10) => (1.2 * Math.exp(((-$0$10) * $0$10)))), [CurveMatchVisual_Option(CurveMatchVisual_Kind.right, (($0$11) => (((-2.4) * $0$11) * Math.exp(((-$0$11) * $0$11))))), CurveMatchVisual_Option(CurveMatchVisual_Kind.second, (($0$12) => ((((4.8 * $0$12) * $0$12) - 2.4) * Math.exp(((-$0$12) * $0$12))))), CurveMatchVisual_Option(CurveMatchVisual_Kind.flipped, (($0$13) => ((2.4 * $0$13) * Math.exp(((-$0$13) * $0$13))))), CurveMatchVisual_Option(CurveMatchVisual_Kind.itself, (($0$14) => (1.2 * Math.exp(((-$0$14) * $0$14)))))], rt.text("Richtig. Der Gipfel wird zur Nullstelle, und die beiden Wendepunkte werden zu Hoch- und Tiefpunkt von f′.", "Right. The peak becomes a zero, and the two inflection points become the maximum and minimum of f′."))];
}
export function CurveMatchVisual_body(self) {
let current = rt.seq.at(CurveMatchVisual_rounds(self), self.round);
let kind = rt.opt(self.picked, (($0) => rt.seq.at(current.options, $0).kind));
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Runde ") + rt.int((self.round + 1)) + (" von 3: Das ist f.")), ("" + ("Round ") + rt.int((self.round + 1)) + (" of 3: this is f.")))), rt.appFont(14, "bold")), rt.color.secondary);
let $__builder1 = SeqPlot(150, rt.text("Graph von f", "Graph of f"), ((context, size) => CurveMatchVisual_draw(self, context, size, current.f, SeqColor_point())));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Welcher Graph gehört zu f′?", "Which graph is f′?")), rt.appFont(15, "bold")), rt.color.ink);
let $__builder3 = rt.v.lazyGrid([rt.v.gridItem(null, 10), rt.v.gridItem(null)], undefined, 10, undefined, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((index) => {
let tint = (rt.eq(self.picked, index) ? (rt.eq(kind, CurveMatchVisual_Kind.right) ? SeqColor_good() : SeqColor_bad()) : rt.color.border);
let $__builder0$3 = rt.v.button((() => rt.animate(null, (() => self.picked = index))), (() => {
let $__builder0$2 = rt.v.overlay(SeqPlot(104, rt.text(("" + ("Graph ") + rt.int((index + 1))), ("" + ("Graph ") + rt.int((index + 1)))), ((context$2, size$2) => CurveMatchVisual_draw(self, context$2, size$2, rt.seq.at(current.options, index).f, (rt.eq(self.picked, index) ? tint : rt.color.ink)))), rt.v.stroke(rt.v.rounded(16), tint, (rt.eq(self.picked, index) ? 3 : 1)));
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder4 = SeqStatus((rt.eq(kind, null) ? SeqStatus_Mood.neutral : (rt.eq(kind, CurveMatchVisual_Kind.right) ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), CurveMatchVisual_text(self, kind, current));
let $__builder5 = null;
if (rt.eq(kind, CurveMatchVisual_Kind.right)) {
let $__builder6 = SeqButton(((self.round < 2) ? rt.text("Nächste Runde", "Next round") : rt.text("Noch einmal", "Play again")), ((self.round < 2) ? "arrow.right" : "arrow.counterclockwise"), undefined, (() => {
self.round = ((self.round + 1) % 3);
self.picked = null;
}));
let $__builder7 = $__builder6;
$__builder5 = rt.v.maybe($__builder7);
} else {
$__builder5 = rt.v.maybe(null);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", rt.eq(kind, CurveMatchVisual_Kind.right), ((_u, now) => now));
return $__builder0$5;
}
export function CurveMatchVisual_draw(self, context, size, f, color) {
let scale = SeqScale(new rt.Range((-2.6), 2.6, true), new rt.Range((-2.6), 2.6, true), size, 12, 10);
Ctx_curveAxis(context, scale);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 0), 6), rt.point(SeqScale_x_2(scale, 0), (size.height - 6)), rt.color.tertiary, 1.5);
Ctx_curveGraph(context, scale, new rt.Range((-2.6), 2.6, true), undefined, undefined, ((_u) => color), f);
}
export function CurveMatchVisual_text(self, kind, current) {
$W2: { const $s1 = kind;
if ($s1 == null) {
return rt.text("Suche zuerst die Stellen, an denen f eine waagerechte Tangente hat. Dort muss f′ null sein.", "First find the places where f has a horizontal tangent. There f′ must be zero.");
break $W2; }
if ($s1 != null && rt.is($s1, "right")) {
return current.why;
break $W2; }
if ($s1 != null && rt.is($s1, "flipped")) {
return rt.text("Die Nullstellen passen, aber das Vorzeichen ist vertauscht. Wo f steigt, muss f′ über der Achse liegen.", "The zeros fit, but the sign is flipped. Where f rises, f′ must lie above the axis.");
break $W2; }
if ($s1 != null && rt.is($s1, "second")) {
return rt.text("Das ist schon die zweite Ableitung. Prüfe: Ist dieser Graph dort null, wo f seine Extrema hat?", "That is already the second derivative. Check: is this graph zero where f has its extrema?");
break $W2; }
if ($s1 != null && rt.is($s1, "itself")) {
return rt.text("Das ist f selbst. f′ zeigt die Steigung, nicht die Höhe: Am Gipfel von f ist f′ null.", "That is f itself. f′ shows the slope, not the height: at the peak of f, f′ is zero.");
break $W2; }
}
}
export const CurveSketchVisual = rt.struct("CurveSketchVisual", 'view', [{ n: "step", w: 'State', d: () => 0 }], { body: (self) => CurveSketchVisual_body(self) });
export function CurveSketchVisual_f(x) {
return ((Math.pow(x, 4) / 4) - ((2 * x) * x));
}
export function CurveSketchVisual_body(self) {
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(260, rt.text(("" + ("Achsenkreuz mit ") + rt.int(self.step) + (" von 5 Informationen")), ("" + ("Axes with ") + rt.int(self.step) + (" of 5 pieces of information"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.6), 3.6, true), new rt.Range((-5.2), 4.2, true), size);
Ctx_seqAxes(context, scale, [(-3), (-2), (-1), 0, 1, 2, 3], [(-4), (-2), 0, 2, 4]);
Ctx_curveAxis(context, scale);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 0), 6), rt.point(SeqScale_x_2(scale, 0), (size.height - 20)), rt.color.tertiary, 1.5);
if ((self.step >= 5)) {
Ctx_curveGraph(context, scale, new rt.Range((-3.6), 3.6, true), 3.5, undefined, ((_u) => SeqColor_point()), ((x) => CurveSketchVisual_f(x)));
}
if ((self.step >= 1)) {
$L1: for (const x$2 of rt.iter([(-Math.sqrt(8.0)), 0, Math.sqrt(8.0)])) {

Ctx_seqDot(context, SeqScale_point(scale, x$2, 0), SeqColor_good(), 5);
}
Ctx_seqLabel(context, rt.text("2,83", "2.83"), rt.point((SeqScale_x_2(scale, 2.83) - 8), (SeqScale_y_2(scale, 0) - 12)), rt.unit.trailing, SeqColor_good(), 12, true);
Ctx_seqLabel(context, rt.text("−2,83", "−2.83"), rt.point((SeqScale_x_2(scale, (-2.83)) + 8), (SeqScale_y_2(scale, 0) - 12)), rt.unit.leading, SeqColor_good(), 12, true);
}
if ((self.step >= 2) && (self.step < 5)) {
$L2: for (const x$3 of rt.iter([(-3.15), 3.15])) {

let top = SeqScale_point(scale, x$3, 3.9); let low = SeqScale_point(scale, x$3, 2.2);
Ctx_seqLine(context, low, top, SeqColor_point(), 3);
Ctx_seqLine(context, top, rt.point((top.x - 6), (top.y + 8)), SeqColor_point(), 3);
Ctx_seqLine(context, top, rt.point((top.x + 6), (top.y + 8)), SeqColor_point(), 3);
}
}
if ((self.step >= 3)) {
$L3: for (const x$4 of rt.iter([(-2.0), 0, 2])) {

let p = SeqScale_point(scale, x$4, CurveSketchVisual_f(x$4));
Ctx_seqLine(context, rt.point((p.x - 20), p.y), rt.point((p.x + 20), p.y), SeqColor_marker(), 4);
Ctx_seqDot(context, p, rt.color.ink, 5);
}
Ctx_seqLabel(context, "H", rt.point((SeqScale_x_2(scale, 0) + 11), (SeqScale_y_2(scale, 0) - 12)), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, "T₁", rt.point(SeqScale_x_2(scale, (-2)), (SeqScale_y_2(scale, (-4)) + 14)), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, "T₂", rt.point(SeqScale_x_2(scale, 2), (SeqScale_y_2(scale, (-4)) + 14)), undefined, rt.color.ink, 14, true);
}
if ((self.step >= 4)) {
let w = (2 / Math.sqrt(3.0));
$L4: for (const x$5 of rt.iter([(-w), w])) {

Ctx_curveTangent(context, scale, x$5, CurveSketchVisual_f(x$5), (Math.pow(x$5, 3) - (4 * x$5)), 46, SeqColor_bad(), 2.5);
Ctx_seqDot(context, SeqScale_point(scale, x$5, CurveSketchVisual_f(x$5)), SeqColor_bad(), 5);
}
Ctx_seqLabel(context, "W₁", rt.point((SeqScale_x_2(scale, (-w)) - 12), (SeqScale_y_2(scale, CurveSketchVisual_f(w)) - 9)), rt.unit.trailing, SeqColor_bad(), 14, true);
Ctx_seqLabel(context, "W₂", rt.point((SeqScale_x_2(scale, w) + 12), (SeqScale_y_2(scale, CurveSketchVisual_f(w)) - 9)), rt.unit.leading, SeqColor_bad(), 14, true);
}
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(CurveSketchVisual_buttonTitle(self), ((self.step < 5) ? "plus" : "checkmark"), (self.step < 5), (() => self.step = Math.min((self.step + 1), 5)));
let $__builder1 = null;
if ((self.step > 0)) {
let $__builder2 = SeqResetButton((() => self.step = 0));
let $__builder3 = $__builder2;
$__builder1 = rt.v.maybe($__builder3);
} else {
$__builder1 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2$2 = SeqStatus(((self.step === 5) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), CurveSketchVisual_status(self));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2);
})), "light", self.step);
return $__builder0$3;
}
export function CurveSketchVisual_buttonTitle(self) {
return rt.seq.at([rt.text("Nullstellen eintragen", "Add the zeros"), rt.text("Verhalten außen", "Behaviour far out"), rt.text("Extrempunkte", "Extrema"), rt.text("Wendepunkte", "Inflection points"), rt.text("Kurve zeichnen", "Draw the curve"), rt.text("Fertig", "Done")], self.step);
}
export function CurveSketchVisual_status(self) {
return rt.seq.at([rt.text("Noch ist alles möglich. Trage eine Information nach der anderen ein. Ab wann kennst du die Kurve?", "Anything is still possible. Add one piece of information after another. When do you know the curve?"), rt.text("Drei Nullstellen. Dazwischen könnte f noch oben oder unten verlaufen.", "Three zeros. In between, f could still run above or below."), rt.text("Links und rechts geht es nach oben. Also kommt die Kurve von oben und verschwindet nach oben.", "It goes up on the left and on the right. So the curve comes from above and leaves upwards."), rt.text("Drei waagerechte Stellen. Dazwischen kann f die Richtung nicht wechseln. Jetzt gibt es kaum noch eine Wahl.", "Three horizontal places. In between, f cannot change direction. Now there is hardly any choice left."), rt.text("An den Wendepunkten ist die Kurve zwischen H und T am steilsten. Zeichne sie im Kopf fertig.", "At the inflection points the curve is steepest between H and T. Finish it in your head."), rt.text("Sah deine Kurve auch so aus? Die Form stand schon nach den Extrempunkten fest.", "Did yours look like this? The shape was already fixed after the extrema.")], self.step);
}
export const CurveZoomVisual = rt.struct("CurveZoomVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "zoom", w: 'State', d: () => 0.0 }], { body: (self) => CurveZoomVisual_body(self) });
export const CurveZoomVisual_widths = rt.lazy(() => [4, 6, 10, 20, 50, 100]);
export const CurveZoomVisual_Item = rt.struct("CurveZoomVisual_Item", 'plain', [{ n: "title" }, { n: "name" }, { n: "f" }, { n: "line" }, { n: "hasPole" }, { n: "y" }, { n: "done" }]);
export function CurveZoomVisual_items(self) {
return [CurveZoomVisual_Item("\\(\\frac{x^2}{x-1}\\)", "y = x + 1", (($0) => (($0 * $0) / ($0 - 1))), (($0$2) => ($0$2 + 1)), true, null, rt.text("Bis auf den dünnen Strich am Pol ist der Graph von weitem eine Gerade: y = x + 1. Oben ist der Grad um 1 größer, die Asymptote ist schräg.", "Apart from the thin spike at the pole, the graph is a line from afar: y = x + 1. The degree on top is larger by 1, the asymptote is slanted.")), CurveZoomVisual_Item("\\(\\frac{2x^2}{x^2+1}\\)", "y = 2", (($0$3) => (((2 * $0$3) * $0$3) / (($0$3 * $0$3) + 1))), ((_u) => 2), false, new rt.Range((-0.6), 2.8, true), rt.text("Übrig bleibt y = 2. Gleicher Grad oben und unten, also entscheiden die Zahlen davor: 2 durch 1.", "What remains is y = 2. Equal degrees, so the leading numbers decide: 2 over 1.")), CurveZoomVisual_Item("\\(\\frac{4x}{x^2+1}\\)", "y = 0", (($0$4) => ((4 * $0$4) / (($0$4 * $0$4) + 1))), ((_u$2) => 0), false, new rt.Range((-2.6), 2.6, true), rt.text("Übrig bleibt die x-Achse. Der Nenner hat den größeren Grad und gewinnt.", "What remains is the x-axis. The denominator has the larger degree and wins."))];
}
export function CurveZoomVisual_body(self) {
let item = rt.seq.at(CurveZoomVisual_items(self), self.choice);
let w = rt.seq.at(CurveZoomVisual_widths(), Math.trunc(self.zoom));
let gap = Math.abs((item.f(w) - item.line(w)));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(CurveZoomVisual_items(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(240, rt.text(("" + ("Graph und Asymptote für x von −") + rt.int(Math.trunc(w)) + (" bis ") + rt.int(Math.trunc(w))), ("" + ("Graph and asymptote for x from −") + rt.int(Math.trunc(w)) + (" to ") + rt.int(Math.trunc(w)))), ((context, size) => {
let range = (item.y ?? new rt.Range(((-w) * 1.2), (w * 1.4), true));
let scale = SeqScale(new rt.Range((-w), w, true), range, size, 38);
let half = Math.trunc((w / 2));
Ctx_seqAxes(context, scale, [((-half) * 2), (-half), 0, half, (half * 2)], (rt.eq(item.y, null) ? [(-w), ((-w) / 2), 0, (w / 2), w] : ((self.choice === 1) ? [0, 1, 2] : [(-2), 0, 2])), 0);
Ctx_curveAxis(context, scale);
if (item.hasPole) {
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 1), 4), rt.point(SeqScale_x_2(scale, 1), (size.height - 20)), SeqColor_bad(), 1.5, true);
Ctx_curveGraph(context, scale, new rt.Range((-w), (1 - 1e-4), true), undefined, 500, ((_u) => SeqColor_point()), item.f);
Ctx_curveGraph(context, scale, new rt.Range((1 + 1e-4), w, true), undefined, 500, ((_u$2) => SeqColor_point()), item.f);
if ((w <= 10)) {
Ctx_seqLabel(context, rt.text("Pol x = 1", "pole x = 1"), rt.point((SeqScale_x_2(scale, 1) + 6), (size.height - 32)), rt.unit.leading, SeqColor_bad(), 12, true);
}
} else {
Ctx_curveGraph(context, scale, new rt.Range((-w), w, true), undefined, 600, ((_u$3) => SeqColor_point()), item.f);
}
Ctx_seqLine(context, SeqScale_point(scale, (-w), item.line((-w))), SeqScale_point(scale, w, item.line(w)), SeqColor_good(), 2, true);
let label = ((self.choice === 0) ? rt.point(SeqScale_x_2(scale, ((-w) * 0.5)), SeqScale_y_2(scale, (w * 0.22))) : rt.point((scale.left + 10), (SeqScale_y_2(scale, item.line((-w))) - 12)));
Ctx_seqLabel(context, item.name, label, ((self.choice === 0) ? rt.unit.center : rt.unit.leading), SeqColor_good(), 13, true);
}));
let $__builder2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = CurveValue(("" + "f(" + rt.int(Math.trunc(w)) + (")")), rt.seqNumber(item.f(w), 4));
let $__builder1$2 = CurveValue(rt.text("Abstand zur Geraden", "Distance to the line"), rt.seqNumber(gap, 4), SeqColor_good());
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Zoome heraus", "Zoom out"), rt.text(("" + ("bis x = ") + rt.int(Math.trunc(w))), ("" + ("up to x = ") + rt.int(Math.trunc(w)))), rt.binding(self, "zoom"), new rt.Range(0, (rt.seq.count(CurveZoomVisual_widths()) - 1), true));
let $__builder4 = SeqStatus(((self.zoom >= 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.zoom >= 4) ? item.done : rt.text("Die blaue Kurve kommt der grünen Geraden näher. Zoome weiter heraus: Was bleibt übrig?", "The blue curve approaches the green line. Zoom out further: what remains?")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.zoom);
return $__builder0$3;
}
export const CurveMeanVisual = rt.struct("CurveMeanVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "xi", w: 'State', d: () => (-1.8) }], { body: (self) => CurveMeanVisual_body(self) });
export function CurveMeanVisual_f(self, x) {
return ((self.choice === 0) ? (((x * x) * x) - (3 * x)) : Math.abs(x));
}
export function CurveMeanVisual_body(self) {
const $t1 = ((self.choice === 0) ? [(-2.0), 2.0] : [(-1.0), 2.0]); let a = $t1[0]; let b = $t1[1];
let x = (rt.round((self.xi * 20)) / 20);
let mean = ((CurveMeanVisual_f(self, b) - CurveMeanVisual_f(self, a)) / (b - a));
let corner = ((self.choice === 1) && (Math.abs(x) < 1e-9));
let slope = ((self.choice === 0) ? (((3 * x) * x) - 3) : ((x < 0) ? (-1.0) : 1.0));
let hit = ((!corner) && (Math.abs((slope - mean)) < 0.1));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(x^3-3x\\)", "\\(|x|\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.xi = (($0 === 0) ? (-1.8) : (-0.8));
}) }));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Graph mit Sekante und Tangente bei ") + rt.seqNumber(x, 2)), ("" + ("Graph with secant and tangent at ") + rt.seqNumber(x, 2))), ((context, size) => {
let scale = ((self.choice === 0) ? SeqScale(new rt.Range((-2.3), 2.3, true), new rt.Range((-3.4), 3.4, true), size) : SeqScale(new rt.Range((-1.4), 2.4, true), new rt.Range((-0.6), 2.4, true), size));
Ctx_seqAxes(context, scale, ((self.choice === 0) ? [(-2), (-1), 0, 1, 2] : [(-1), 0, 1, 2]), ((self.choice === 0) ? [(-2), 0, 2] : [0, 1, 2]));
Ctx_curveAxis(context, scale);
Ctx_curveGraph(context, scale, new rt.Range(a, b, true), undefined, undefined, ((_u) => SeqColor_point()), ((self$) => ((x$2) => CurveMeanVisual_f(self$, x$2)))(self));
Ctx_seqLine(context, SeqScale_point(scale, a, CurveMeanVisual_f(self, a)), SeqScale_point(scale, b, CurveMeanVisual_f(self, b)), SeqColor_good(), 2.5, true);
$L2: for (const end of rt.iter([a, b])) {

Ctx_seqDot(context, SeqScale_point(scale, end, CurveMeanVisual_f(self, end)), SeqColor_point(), 5.5);
}
if ((!corner)) {
Ctx_curveTangent(context, scale, x, CurveMeanVisual_f(self, x), slope, 130, (hit ? SeqColor_good() : SeqColor_bad()), 3.5);
}
Ctx_curveMarker(context, SeqScale_point(scale, x, CurveMeanVisual_f(self, x)));
}));
let $__builder2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = CurveValue(rt.text("Steigung der Sekante", "Slope of the secant"), rt.seqNumber(mean, 2), SeqColor_good());
let $__builder1$2 = CurveValue(rt.text("Steigung der Tangente", "Slope of the tangent"), (corner ? rt.text("keine", "none") : rt.seqNumber(slope, 2)), (hit ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Stelle ξ", "Position ξ"), ("ξ = " + rt.seqNumber(x, 2)), rt.binding(self, "xi"), ((self.choice === 0) ? new rt.Range((-1.95), 1.95, true) : new rt.Range((-0.95), 1.95, true)), 0.05);
let $__builder4 = SeqStatus((hit ? SeqStatus_Mood.good : (((self.choice === 1) && (x >= 0)) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), CurveMeanVisual_status(self, x, hit, corner));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", hit, ((_u$2, now) => now));
return $__builder0$3;
}
export function CurveMeanVisual_status(self, x, hit, corner) {
if (hit) {
return ((x < 0) ? rt.text("Parallel. Genau passt es bei ξ ≈ −1,155. Gibt es rechts noch eine zweite Stelle?", "Parallel. The exact position is ξ ≈ −1.155. Is there a second one on the right?") : rt.text("Parallel. Genau passt es bei ξ ≈ 1,155. Mehrere Stellen sind erlaubt, der Satz verspricht mindestens eine.", "Parallel. The exact position is ξ ≈ 1.155. Several positions are fine, the theorem promises at least one."));
}
if ((self.choice === 0)) {
return rt.text("Verschiebe ξ, bis die Tangente dieselbe Steigung hat wie die grüne Sekante.", "Move ξ until the tangent has the same slope as the green secant.");
}
if (corner) {
return rt.text("Am Knick gibt es keine Tangente. Genau hier springt die Steigung von −1 auf 1 und lässt ⅓ aus.", "There is no tangent at the kink. Right here the slope jumps from −1 to 1 and skips ⅓.");
}
return ((x < 0) ? rt.text("Links ist die Steigung immer −1. Gesucht ist ⅓. Schiebe weiter nach rechts.", "On the left the slope is always −1. We need ⅓. Move further to the right.") : rt.text("Rechts ist die Steigung immer 1. Die Steigung ⅓ kommt nirgends vor. Schuld ist der Knick.", "On the right the slope is always 1. The slope ⅓ never occurs. The kink is to blame."));
}
