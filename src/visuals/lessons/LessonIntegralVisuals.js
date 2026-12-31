// Erzeugt mit `npm run port-visuals` aus LessonIntegralVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const IntBarrel_start = rt.lazy(() => 10.0);
export const IntBarrel_capacity = rt.lazy(() => 50.0);
export function IntBarrel_rate(t) {
return (12 - ((0.75 * t) * t));
}
export function IntBarrel_gain(t) {
return ((12 * t) - (((t * t) * t) / 4));
}
export function IntBarrel_level(t) {
return (IntBarrel_start() + IntBarrel_gain(t));
}
export function IntBarrel_upper(n) {
let dt = (4 / n);
return rt.seq.reduce(new rt.Range(0, n, false), 0, (($0, $1) => ($0 + (IntBarrel_rate(($1 * dt)) * dt))));
}
export function Ctx_intCurve(self, scale, a, b, steps = 140, color, width = 3, dashed = false, f) {
if (!((b > a))) {
return;
}
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, steps, true), ((k) => {
let x = (a + (((b - a) * k) / steps));
return SeqScale_point(scale, x, f(x));
}))));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [5, 5] : [])));
}
export function Ctx_intArea(self, scale, a, b, steps = 100, color, f, g = (() => 0)) {
if (!((b > a))) {
return;
}
let xs = rt.seq.map(new rt.Range(0, steps, true), (($0) => (a + (((b - a) * $0) / steps))));
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.concat(rt.seq.map(xs, (($0$2) => SeqScale_point(scale, $0$2, f($0$2)))), rt.seq.map(rt.seq.reversed(xs), (($0$3) => SeqScale_point(scale, $0$3, g($0$3)))))));
(path = rt.paths.close(path));
rt.ctx.fill(self, path, color);
}
export function Ctx_intBox(self, scale, x, y, color, opacity, border = true) {
let rect = rt.rect(SeqScale_x_2(scale, x.lowerBound), SeqScale_y_2(scale, y.upperBound), (SeqScale_x_2(scale, x.upperBound) - SeqScale_x_2(scale, x.lowerBound)), (SeqScale_y_2(scale, y.lowerBound) - SeqScale_y_2(scale, y.upperBound)));
rt.ctx.fill(self, rt.paths.rect(rt.paths.empty(), rect), rt.alpha(color, opacity));
if (border) {
rt.ctx.stroke(self, rt.paths.rect(rt.paths.empty(), rect), rt.alpha(color, 0.75), ((rect.width < 9) ? 0.5 : 1));
}
}
export function Ctx_intZero(self, scale) {
Ctx_seqLine(self, rt.point(scale.left, SeqScale_y_2(scale, 0)), rt.point((scale.size.width - 8), SeqScale_y_2(scale, 0)), rt.color.secondary, 1.5);
}
export const IntReadouts = rt.struct("IntReadouts", 'view', [{ n: "items" }], { body: (self) => IntReadouts_body(self) });
export function IntReadouts_body(self) {
let $__builder0$4 = rt.v.hstack(0, 8, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(self.items), (($k1) => $k1), ((index) => {
let $__builder0$2 = rt.v.a11yChildren(rt.v.flex(rt.v.vstack(0, 2, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(self.items, index)[0]), rt.appFont(12, "semibold")), rt.color.secondary), 1), 0.8);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.at(self.items, index)[1]), rt.appFont(20, "display"))), rt.seq.at(self.items, index)[2]), 1), 0.7);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), "combine");
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
}
export const IntGaugeVisual = rt.struct("IntGaugeVisual", 'view', [{ n: "step", w: 'State', d: () => 0.0 }], { body: (self) => IntGaugeVisual_body(self) });
export const IntGaugeVisual_counts = rt.lazy(() => [1, 2, 4, 8, 16]);
export const IntGaugeVisual_german = rt.lazy(() => ["4 min", "2 min", "1 min", "30 s", "15 s"]);
export function IntGaugeVisual_body(self) {
let index = Math.trunc(rt.round(self.step));
let n = rt.seq.at(IntGaugeVisual_counts(), index);
let sum = IntBarrel_upper(n); let level = (IntBarrel_start() + sum);
let safe = (level <= IntBarrel_capacity());
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Rate mit ") + rt.int(n) + (" Rechtecken, dazu die Tonne mit ") + rt.seqNumber(level, 1) + (" von 50 Litern")), ("" + ("Rate with ") + rt.int(n) + (" rectangles and the barrel at ") + rt.seqNumber(level, 1) + (" of 50 litres"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 4.15, true), new rt.Range(0, 13.5, true), rt.size((size.width - 92), size.height));
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4], [0, 4, 8, 12], 0);
let dt = (4 / n);
$L1: for (const k of rt.iter(new rt.Range(0, n, false))) {

let t = (k * dt);
Ctx_intBox(context, scale, new rt.Range(t, (t + dt), true), new rt.Range(0, IntBarrel_rate(t), true), SeqColor_marker(), 0.4);
}
Ctx_intCurve(context, scale, 0, 4, undefined, SeqColor_point(), undefined, undefined, ((t$2) => IntBarrel_rate(t$2)));
$L2: for (const k$2 of rt.iter(new rt.Range(0, n, false))) {
 if (!((n <= 8))) continue;
Ctx_seqDot(context, SeqScale_point(scale, (k$2 * dt), IntBarrel_rate((k$2 * dt))), SeqColor_point(), 4);
}
Ctx_seqLabel(context, rt.text("Liter pro Minute", "litres per minute"), rt.point(SeqScale_x_2(scale, 4.1), 14), rt.unit.trailing, SeqColor_point(), undefined, true);
let left = (size.width - 74); let right = (size.width - 18);
function y(litres) {
return (208 - ((176 * litres) / 60));
}
function water(a, b, color) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(left, y(b), (right - left), (y(a) - y(b)))), color);
}
water(0, 10, rt.alpha(SeqColor_point(), 0.75));
water(10, Math.min(level, 50), rt.alpha(SeqColor_marker(), 0.85));
if ((!safe)) {
water(50, level, SeqColor_bad());
}
let wall = rt.paths.empty();
(wall = rt.paths.move(wall, rt.point(left, y(50))));
(wall = rt.paths.line(wall, rt.point(left, y(0))));
(wall = rt.paths.line(wall, rt.point(right, y(0))));
(wall = rt.paths.line(wall, rt.point(right, y(50))));
rt.ctx.stroke(context, wall, rt.color.ink, rt.strokeStyle(3, "round", "round"));
Ctx_seqLabel(context, "10", rt.point(((left + right) / 2), y(5)), undefined, rt.color.white, 13, true);
Ctx_seqLabel(context, ("+" + rt.seqNumber(sum, 1)), rt.point(((left + right) / 2), y(30)), undefined, rt.color.navy, 13, true);
Ctx_seqLabel(context, rt.text("Rand 50", "rim 50"), rt.point(((left + right) / 2), 18), undefined, (safe ? rt.color.secondary : SeqColor_bad()), undefined, true);
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Höchstens in der Tonne", "At most in the barrel")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((rt.seqNumber(level, 1) + rt.text(" Liter", " litres"))), rt.appFont(24, "display")), (safe ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Ablesen alle", "Read every"), rt.seq.at(IntGaugeVisual_german(), index), rt.binding(self, "step"), new rt.Range(0, 4, true));
let $__builder3 = SeqStatus(((!safe) ? SeqStatus_Mood.bad : ((n === 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), ((!safe) ? rt.text(("" + ("Gerechnet: 10 + ") + rt.seqNumber(sum, 1) + (" = ") + rt.seqNumber(level, 1) + (" Liter. Das wäre zu viel. Es kann aber auch an der groben Rechnung liegen. Lies öfter ab.")), ("" + ("Calculated: 10 + ") + rt.seqNumber(sum, 1) + (" = ") + rt.seqNumber(level, 1) + (" litres. That would be too much. But the rough calculation may be to blame. Read more often."))) : ((n === 4) ? rt.text("10 + 37,5 = 47,5 Liter, und das ist noch zu viel gerechnet. Die Tonne läuft sicher nicht über.", "10 + 37.5 = 47.5 litres, and that is still an overestimate. The barrel definitely does not overflow.") : rt.text(("" + ("Jetzt sind es höchstens ") + rt.seqNumber(level, 1) + (" Liter. Die Schätzung sinkt weiter, aber immer langsamer. Wohin läuft sie?")), ("" + ("Now it is at most ") + rt.seqNumber(level, 1) + (" litres. The estimate keeps falling, but more and more slowly. Where is it heading?"))))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "success", safe, ((_u, now) => now)), "selection", index);
return $__builder0$3;
}
export const IntSqueezeVisual = rt.struct("IntSqueezeVisual", 'view', [{ n: "count", w: 'State', d: () => 4.0 }], { body: (self) => IntSqueezeVisual_body(self) });
export function IntSqueezeVisual_body(self) {
let n = Math.trunc(rt.round(self.count));
let dt = (4 / n);
let upper = IntBarrel_upper(n); let lower = (upper - (12 * dt));
let narrow = (n >= 40);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Untersumme ") + rt.seqNumber(lower) + (", Obersumme ") + rt.seqNumber(upper) + (", Lücke ") + rt.seqNumber((12 * dt))), ("" + ("Lower sum ") + rt.seqNumber(lower) + (", upper sum ") + rt.seqNumber(upper) + (", gap ") + rt.seqNumber((12 * dt)))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 5.65, true), new rt.Range(0, 13.5, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4], [0, 4, 8, 12], 0);
$L1: for (const k of rt.iter(new rt.Range(0, n, false))) {

let t = (k * dt);
let high = IntBarrel_rate(t); let low = Math.max(0, IntBarrel_rate((t + dt)));
if ((low > 0)) {
Ctx_intBox(context, scale, new rt.Range(t, (t + dt), true), new rt.Range(0, low, true), SeqColor_good(), 0.25);
}
Ctx_intBox(context, scale, new rt.Range(t, (t + dt), true), new rt.Range(low, high, true), SeqColor_bad(), 0.55);
Ctx_intBox(context, scale, new rt.Range(4.5, (4.5 + dt), true), new rt.Range(low, high, true), SeqColor_bad(), 0.55);
}
Ctx_intCurve(context, scale, 0, 4, undefined, SeqColor_point(), undefined, undefined, ((t$2) => IntBarrel_rate(t$2)));
Ctx_seqLabel(context, rt.text("Säule", "column"), rt.point(SeqScale_x_2(scale, 4.5), 14), rt.unit.leading, SeqColor_bad(), 12, true);
}));
let $__builder1 = IntReadouts([[rt.text("Untersumme", "Lower sum"), rt.seqNumber(lower, 2, true), SeqColor_good()], [rt.text("Lücke", "Gap"), rt.seqNumber((12 * dt), 2, true), SeqColor_bad()], [rt.text("Obersumme", "Upper sum"), rt.seqNumber(upper, 2, true), rt.color.ink]]);
let $__builder2 = SeqSlider(rt.text("Anzahl der Streifen", "Number of strips"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "count"), new rt.Range(4, 64, true));
let $__builder3 = SeqStatus((narrow ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (narrow ? rt.text(("" + ("Die Säule ist noch immer 12 hoch, aber nur noch ") + rt.seqNumber(dt, 4) + (" breit. Beide Summen treffen sich bei 32.")), ("" + ("The column is still 12 high, but only ") + rt.seqNumber(dt, 4) + (" wide. Both sums meet at 32."))) : rt.text("Die orangen Kästchen ergeben zusammen die Säule. Was bleibt an ihr gleich, wenn du mehr Streifen nimmst, und was schrumpft?", "Together the orange boxes make up the column. What stays the same when you take more strips, and what shrinks?")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", narrow, ((_u, now) => now));
return $__builder0$2;
}
export const IntJumpVisual = rt.struct("IntJumpVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "count", w: 'State', d: () => 5.0 }], { body: (self) => IntJumpVisual_body(self) });
export function IntJumpVisual_body(self) {
let n = Math.trunc(rt.round(self.count));
const $t1 = IntJumpVisual_sums(self, n); let lower = $t1[0]; let upper = $t1[1];
let gap = (upper - lower);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("ohne Sprung", "no jump"), rt.text("ein Sprung", "one jump"), "Dirichlet"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(210, rt.text(("" + ("Untersumme ") + rt.seqNumber(lower) + (", Obersumme ") + rt.seqNumber(upper)), ("" + ("Lower sum ") + rt.seqNumber(lower) + (", upper sum ") + rt.seqNumber(upper))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1.03, true), new rt.Range(0, 1.12, true), size);
Ctx_seqAxes(context, scale, [0, 1], [0, 0.5, 1], 1);
$L2: for (const k of rt.iter(new rt.Range(0, n, false))) {

const $t3 = IntJumpVisual_bounds(self, k, n); let low = $t3[0]; let high = $t3[1];
let x = new rt.Range((k / n), ((k + 1) / n), true);
if ((low > 0)) {
Ctx_intBox(context, scale, x, new rt.Range(0, low, true), SeqColor_good(), 0.25);
}
Ctx_intBox(context, scale, x, new rt.Range(low, high, true), SeqColor_bad(), 0.5);
}
$W5: { const $s4 = self.choice;
if (rt.eq(0, $s4)) {
Ctx_intCurve(context, scale, 0, 1, undefined, SeqColor_point(), undefined, undefined, (($0) => (0.2 + ((0.7 * $0) * $0))));
break $W5; }
if (rt.eq(1, $s4)) {
Ctx_seqLine(context, SeqScale_point(scale, 0, 0.3), SeqScale_point(scale, 0.6, 0.3), SeqColor_point(), 3);
Ctx_seqLine(context, SeqScale_point(scale, 0.6, 0.9), SeqScale_point(scale, 1, 0.9), SeqColor_point(), 3);
Ctx_seqDot(context, SeqScale_point(scale, 0.6, 0.9), SeqColor_point());
break $W5; }
{
$L6: for (const k$2 of rt.iter(new rt.Range(0, 60, true))) {

let x$2 = (k$2 / 60);
Ctx_seqDot(context, SeqScale_point(scale, x$2, 1), SeqColor_point(), 1.7);
Ctx_seqDot(context, SeqScale_point(scale, x$2, 0), SeqColor_point(), 1.7);
}
break $W5; }
}
}));
let $__builder2 = IntReadouts([[rt.text("Untersumme", "Lower sum"), rt.seqNumber(lower, 3, true), SeqColor_good()], [rt.text("Lücke", "Gap"), rt.seqNumber(gap, 3, true), SeqColor_bad()], [rt.text("Obersumme", "Upper sum"), rt.seqNumber(upper, 3, true), rt.color.ink]]);
let $__builder3 = SeqSlider(rt.text("Anzahl der Streifen", "Number of strips"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "count"), new rt.Range(4, 60, true));
let $__builder4 = SeqStatus(((self.choice === 2) ? SeqStatus_Mood.bad : ((n >= 40) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), IntJumpVisual_status(self, n, gap));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.choice);
return $__builder0$2;
}
export function IntJumpVisual_status(self, n, gap) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return ((n >= 40) ? rt.text("Jedes Kästchen ist winzig, die Lücke verschwindet. Integrierbar.", "Every box is tiny, the gap vanishes. Integrable.") : rt.text("In jedem Streifen steht ein kleines Kästchen. Nimm mehr Streifen und beobachte die Lücke.", "There is a small box in every strip. Take more strips and watch the gap."));
break $W2; }
if (rt.eq(1, $s1)) {
return ((n >= 40) ? rt.text("Der Sprung bleibt 0,6 hoch, aber er steckt in einem einzigen, sehr schmalen Streifen. Die Lücke verschwindet trotzdem. Integrierbar.", "The jump stays 0.6 high, but it sits in one very narrow strip. The gap vanishes anyway. Integrable.") : rt.text("Nur ein Streifen enthält den Sprung, alle anderen sind genau. Was passiert mit der Lücke, wenn er schmaler wird?", "Only one strip contains the jump, all others are exact. What happens to the gap when it gets narrower?"));
break $W2; }
{
return rt.text(("" + ("Bei ") + rt.int(n) + (" Streifen ist die Lücke 1, wie bei jeder anderen Zahl. In jedem Streifen kommen die Werte 0 und 1 vor. Nicht integrierbar.")), ("" + ("With ") + rt.int(n) + (" strips the gap is 1, as with every other number. Every strip contains the values 0 and 1. Not integrable.")));
break $W2; }
}
}
export function IntJumpVisual_bounds(self, k, n) {
let a = (k / n); let b = ((k + 1) / n);
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return [(0.2 + ((0.7 * a) * a)), (0.2 + ((0.7 * b) * b))];
break $W2; }
if (rt.eq(1, $s1)) {
return [((a > (0.6 - 1e-9)) ? 0.9 : 0.3), ((b > (0.6 - 1e-9)) ? 0.9 : 0.3)];
break $W2; }
{
return [0, 1];
break $W2; }
}
}
export function IntJumpVisual_sums(self, n) {
return rt.seq.reduce(new rt.Range(0, n, false), [0, 0], ((sum, k) => {
const $t1 = IntJumpVisual_bounds(self, k, n); let low = $t1[0]; let high = $t1[1];
return [(sum[0] + (low / n)), (sum[1] + (high / n))];
}));
}
export const IntSignVisual = rt.struct("IntSignVisual", 'view', [{ n: "border", w: 'State', d: () => 1.0 }], { body: (self) => IntSignVisual_body(self) });
export function IntSignVisual_f(self, x) {
return ((x * x) - (2 * x));
}
export function IntSignVisual_primitive(self, x) {
return ((((x * x) * x) / 3) - (x * x));
}
export function IntSignVisual_body(self) {
let below = (-IntSignVisual_primitive(self, Math.min(self.border, 2))); let above = ((self.border > 2) ? (IntSignVisual_primitive(self, self.border) + (4 / 3)) : 0);
let isBalanced = (Math.abs((self.border - 3)) < 0.05);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Fläche von 0 bis ") + rt.seqNumber(self.border, 1) + (": unter der Achse ") + rt.seqNumber(below) + (", darüber ") + rt.seqNumber(above)), ("" + ("Area from 0 to ") + rt.seqNumber(self.border, 1) + (": below the axis ") + rt.seqNumber(below) + (", above ") + rt.seqNumber(above))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 3.6, true), new rt.Range((-1.4), 4.9, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3], [(-1), 0, 1, 2, 3, 4], 0);
Ctx_intArea(context, scale, 0, Math.min(self.border, 2), undefined, rt.alpha(SeqColor_bad(), 0.4), ((self$) => ((x) => IntSignVisual_f(self$, x)))(self));
Ctx_intArea(context, scale, 2, self.border, undefined, rt.alpha(SeqColor_point(), 0.3), ((self$$2) => ((x$2) => IntSignVisual_f(self$$2, x$2)))(self));
Ctx_intZero(context, scale);
Ctx_intCurve(context, scale, 0, 3.4, undefined, SeqColor_point(), undefined, undefined, ((self$$3) => ((x$3) => IntSignVisual_f(self$$3, x$3)))(self));
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, self.border), 12), rt.point(SeqScale_x_2(scale, self.border), (size.height - 24)), SeqColor_marker(), 4);
if ((self.border > 1.25)) {
Ctx_seqLabel(context, "−", SeqScale_point(scale, 1, (-0.5)), undefined, rt.color.ink, 20, true);
}
if ((self.border > 2.65)) {
Ctx_seqLabel(context, "+", SeqScale_point(scale, 2.6, 0.55), undefined, rt.color.ink, 18, true);
}
}));
let $__builder1 = IntReadouts([[rt.text("unter der Achse", "below the axis"), rt.seqNumber(below, 2, true), SeqColor_bad()], [rt.text("über der Achse", "above the axis"), rt.seqNumber(above, 2, true), SeqColor_point()], [rt.text("Integral", "Integral"), (isBalanced ? "0" : rt.seqNumber((above - below), 2, true)), (isBalanced ? SeqColor_good() : rt.color.ink)]]);
let $__builder2 = SeqSlider(rt.text("Rechte Grenze b", "Right border b"), ("b = " + rt.seqNumber(self.border, 1)), rt.binding(self, "border"), new rt.Range(0.1, 3.4, true), 0.1);
let $__builder3 = SeqStatus((isBalanced ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isBalanced ? rt.text("Bei b = 3 sind beide Stücke gleich groß, das Integral ist 0. Zum Anmalen brauchst du trotzdem Farbe für 1,33 + 1,33 = 2,67.", "At b = 3 both pieces have the same size, the integral is 0. To paint them you still need colour for 1.33 + 1.33 = 2.67.") : ((self.border <= 2) ? rt.text("Bis b = 2 liegt alles unter der Achse, das Integral wird immer kleiner. Schiebe weiter: Wo ist es wieder 0?", "Up to b = 2 everything lies below the axis, the integral keeps falling. Move on: where is it 0 again?") : ((self.border < 3) ? rt.text("Jetzt kommt positive Fläche dazu und gleicht die negative nach und nach aus.", "Now positive area is added and gradually makes up for the negative one.") : rt.text("Jetzt überwiegt der Teil über der Achse, das Integral ist positiv.", "Now the part above the axis dominates, the integral is positive.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", isBalanced, ((_u, now) => now)), "selection", self.border);
return $__builder0$2;
}
export const IntMeanVisual = rt.struct("IntMeanVisual", 'view', [{ n: "height", w: 'State', d: () => 5.0 }], { body: (self) => IntMeanVisual_body(self) });
export function IntMeanVisual_body(self) {
let cross = Math.sqrt(((12 - self.height) / 0.75));
let hill = (((12 - self.height) * cross) - (((cross * cross) * cross) / 4));
let valley = (hill - (32 - (4 * self.height)));
let fits = (Math.abs((self.height - 8)) < 0.05);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Rate mit waagerechter Linie in Höhe ") + rt.seqNumber(self.height, 1) + (", Berg ") + rt.seqNumber(hill) + (", Tal ") + rt.seqNumber(valley)), ("" + ("Rate with a horizontal line at height ") + rt.seqNumber(self.height, 1) + (", hill ") + rt.seqNumber(hill) + (", valley ") + rt.seqNumber(valley))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 4.15, true), new rt.Range(0, 13.5, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4], [0, 4, 8, 12], 0);
Ctx_intBox(context, scale, new rt.Range(0, 4, true), new rt.Range(0, self.height, true), SeqColor_marker(), 0.25);
Ctx_intArea(context, scale, 0, cross, undefined, rt.alpha(SeqColor_point(), 0.35), ((t) => IntBarrel_rate(t)), ((_u) => self.height));
Ctx_intArea(context, scale, cross, 4, undefined, rt.alpha(SeqColor_bad(), 0.45), ((_u$2) => self.height), ((t$2) => IntBarrel_rate(t$2)));
Ctx_intCurve(context, scale, 0, 4, undefined, SeqColor_point(), undefined, undefined, ((t$3) => IntBarrel_rate(t$3)));
Ctx_seqLine(context, SeqScale_point(scale, 0, self.height), SeqScale_point(scale, 4, self.height), (fits ? SeqColor_good() : SeqColor_marker()), 4);
if (fits) {
Ctx_seqLine(context, SeqScale_point(scale, cross, 0), SeqScale_point(scale, cross, self.height), SeqColor_good(), 1.5, true);
Ctx_seqDot(context, SeqScale_point(scale, cross, self.height), SeqColor_good(), 6);
}
}));
let $__builder1 = IntReadouts([[rt.text("Berg über c", "Hill above c"), rt.seqNumber(hill, 2, true), SeqColor_point()], [rt.text("Tal unter c", "Valley below c"), rt.seqNumber(valley, 2, true), SeqColor_bad()], [rt.text("Rechteck 4 · c", "Rectangle 4 · c"), rt.seqNumber((4 * self.height), 1), (fits ? SeqColor_good() : rt.color.ink)]]);
let $__builder2 = SeqSlider(rt.text("Höhe c", "Height c"), ("c = " + rt.seqNumber(self.height, 1)), rt.binding(self, "height"), new rt.Range(3, 11, true), 0.2);
let $__builder3 = SeqStatus((fits ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (fits ? rt.text("Der Berg passt genau in das Tal. Das Rechteck hat dieselbe Fläche wie die Kurve, 32. Die mittlere Rate ist 8 Liter pro Minute.", "The hill fits exactly into the valley. The rectangle has the same area as the curve, 32. The mean rate is 8 litres per minute.") : ((self.height < 8) ? rt.text("Der Berg ist größer als das Tal. Das Rechteck ist noch zu niedrig.", "The hill is bigger than the valley. The rectangle is still too low.") : rt.text("Das Tal ist größer als der Berg. Das Rechteck ist zu hoch.", "The valley is bigger than the hill. The rectangle is too high."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", fits, ((_u$3, now) => now)), "selection", self.height);
return $__builder0$2;
}
export const IntLevelVisual = rt.struct("IntLevelVisual", 'view', [{ n: "time", w: 'State', d: () => 1.0 }], { body: (self) => IntLevelVisual_body(self) });
export function IntLevelVisual_body(self) {
let rate = IntBarrel_rate(self.time); let level = IntBarrel_level(self.time);
let isTop = (Math.abs((self.time - 4)) < 0.05);
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0 = SeqPlot(155, rt.text(("" + ("Rate bei Minute ") + rt.seqNumber(self.time) + (": ") + rt.seqNumber(rate, 1) + (" Liter pro Minute")), ("" + ("Rate at minute ") + rt.seqNumber(self.time) + (": ") + rt.seqNumber(rate, 1) + (" litres per minute"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 6.2, true), new rt.Range((-17), 16, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4, 5, 6], [(-12), 0, 12], 0);
Ctx_intArea(context, scale, 0, Math.min(self.time, 4), undefined, rt.alpha(SeqColor_point(), 0.3), ((t) => IntBarrel_rate(t)));
Ctx_intArea(context, scale, 4, self.time, undefined, rt.alpha(SeqColor_bad(), 0.4), ((t$2) => IntBarrel_rate(t$2)));
Ctx_intZero(context, scale);
Ctx_intCurve(context, scale, 0, 6, undefined, SeqColor_point(), undefined, undefined, ((t$3) => IntBarrel_rate(t$3)));
Ctx_seqLine(context, SeqScale_point(scale, self.time, 0), SeqScale_point(scale, self.time, rate), SeqColor_marker(), 4);
Ctx_seqDot(context, SeqScale_point(scale, self.time, rate), SeqColor_point(), 5.5);
Ctx_seqLabel(context, rt.text("Rate", "rate"), rt.point((size.width - 14), 16), rt.unit.trailing, SeqColor_point(), 13, true);
}));
let $__builder1 = SeqPlot(165, rt.text(("" + ("Wasserstand bei Minute ") + rt.seqNumber(self.time) + (": ") + rt.seqNumber(level, 1) + (" Liter")), ("" + ("Water level at minute ") + rt.seqNumber(self.time) + (": ") + rt.seqNumber(level, 1) + (" litres"))), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range(0, 6.2, true), new rt.Range(0, 60, true), size$2);
Ctx_seqAxes(context$2, scale$2, [0, 1, 2, 3, 4, 5, 6], [0, 20, 40], 0);
Ctx_seqLine(context$2, SeqScale_point(scale$2, 0, 50), SeqScale_point(scale$2, 6.2, 50), SeqColor_bad(), undefined, true);
Ctx_seqLabel(context$2, rt.text("Rand 50", "rim 50"), rt.point((SeqScale_x_2(scale$2, 0) + 6), (SeqScale_y_2(scale$2, 50) - 10)), rt.unit.leading, SeqColor_bad(), undefined, true);
Ctx_intCurve(context$2, scale$2, 0, self.time, undefined, SeqColor_good(), undefined, undefined, ((t$4) => IntBarrel_level(t$4)));
let d = 0.55;
Ctx_seqLine(context$2, SeqScale_point(scale$2, Math.max(0, (self.time - d)), (level - (rate * Math.min(d, self.time)))), SeqScale_point(scale$2, Math.min(6.2, (self.time + d)), (level + (rate * Math.min(d, (6.2 - self.time))))), SeqColor_marker(), 4);
Ctx_seqDot(context$2, SeqScale_point(scale$2, self.time, level), SeqColor_good(), 5.5);
Ctx_seqLabel(context$2, rt.text("Wasserstand", "water level"), rt.point((size$2.width - 14), 16), rt.unit.trailing, SeqColor_good(), 13, true);
}));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = IntReadouts([[rt.text("Rate oben", "Rate above"), rt.seqNumber(rate, 2), SeqColor_point()], [rt.text("Steigung unten", "Slope below"), rt.seqNumber(rate, 2), rt.color.ink], [rt.text("Wasserstand", "Water level"), (rt.seqNumber(level, 1) + " L"), SeqColor_good()]]);
let $__builder2 = SeqSlider(rt.text("Zeit x", "Time x"), (rt.seqNumber(self.time) + " min"), rt.binding(self, "time"), new rt.Range(0, 6, true), 0.25);
let $__builder3 = SeqStatus((isTop ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isTop ? rt.text("Höchststand: 42 Liter. Oben ist die Rate genau 0, unten liegt die gelbe Tangente waagerecht.", "Highest level: 42 litres. Above, the rate is exactly 0. Below, the yellow tangent is horizontal.") : ((self.time < 4) ? rt.text("Die Rate ist positiv, der Stand steigt. Je kleiner die Rate, desto flacher die Kurve unten. Wann ist die Tonne am vollsten?", "The rate is positive, the level rises. The smaller the rate, the flatter the curve below. When is the barrel fullest?") : rt.text("Die Rate ist negativ, der Stand sinkt. Die orange Fläche wird wieder abgezogen.", "The rate is negative, the level falls. The orange area is subtracted again."))));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
})), "success", isTop, ((_u, now) => now)), "selection", self.time);
return $__builder0$3;
}
export const IntStripVisual = rt.struct("IntStripVisual", 'view', [{ n: "width", w: 'State', d: () => 1.5 }], { body: (self) => IntStripVisual_body(self) });
export function IntStripVisual_body(self) {
let low = IntBarrel_rate((2 + self.width));
let quotient = ((IntBarrel_gain((2 + self.width)) - IntBarrel_gain(2)) / self.width);
let narrow = (self.width < 0.15);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Streifen der Breite ") + rt.seqNumber(self.width, 1) + (" mit mittlerer Höhe ") + rt.seqNumber(quotient)), ("" + ("Strip of width ") + rt.seqNumber(self.width, 1) + (" with mean height ") + rt.seqNumber(quotient))), ((context, size) => {
let scale = SeqScale(new rt.Range(1, 4.05, true), new rt.Range(0, 12.5, true), size);
Ctx_seqAxes(context, scale, [1, 2, 3, 4], [0, 3, 6, 9, 12], 0);
Ctx_intArea(context, scale, 1, 2, undefined, rt.alpha(SeqColor_point(), 0.12), ((t) => IntBarrel_rate(t)));
Ctx_intBox(context, scale, new rt.Range(2, (2 + self.width), true), new rt.Range(0, 9, true), SeqColor_bad(), 0.2);
Ctx_intArea(context, scale, 2, (2 + self.width), undefined, rt.alpha(SeqColor_marker(), 0.7), ((t$2) => IntBarrel_rate(t$2)));
Ctx_intBox(context, scale, new rt.Range(2, (2 + self.width), true), new rt.Range(0, Math.max(low, 0), true), SeqColor_good(), 0.3);
Ctx_intCurve(context, scale, 1, 4, undefined, SeqColor_point(), undefined, undefined, ((t$3) => IntBarrel_rate(t$3)));
Ctx_seqDot(context, SeqScale_point(scale, 2, 9), SeqColor_point(), 5.5);
Ctx_seqLabel(context, "r(2) = 9", rt.point((SeqScale_x_2(scale, 2) + 4), (SeqScale_y_2(scale, 9) - 15)), rt.unit.leading, SeqColor_point(), 13, true);
if ((self.width > 0.35)) {
Ctx_seqLabel(context, "h", rt.point(SeqScale_x_2(scale, (2 + (self.width / 2))), (SeqScale_y_2(scale, 0) - 11)), undefined, rt.color.ink, 15, true);
}
}));
let $__builder1 = IntReadouts([[rt.text("kleinste Höhe", "lowest height"), rt.seqNumber(low, 2, true), SeqColor_good()], [rt.text("Streifen : h", "strip : h"), rt.seqNumber(quotient, 2, true), rt.color.ink], [rt.text("größte Höhe", "greatest height"), (("9" + rt.text(",", ".")) + "00"), SeqColor_bad()]]);
let $__builder2 = SeqSlider(rt.text("Breite h", "Width h"), ("h = " + rt.seqNumber(self.width, 1)), rt.binding(self, "width"), new rt.Range(0.1, 2, true), 0.1);
let $__builder3 = SeqStatus((narrow ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (narrow ? rt.text("Beide Rechtecke sind jetzt fast gleich hoch. Dem Quotienten bleibt nur noch die 9, und das ist genau r(2).", "Both rectangles now have almost the same height. The quotient has nowhere to go but 9, and that is exactly r(2).") : rt.text("„Streifen : h“ liegt immer zwischen den beiden Höhen. Mach h kleiner: Auf welche Zahl läuft es zu?", "“Strip : h” always lies between the two heights. Make h smaller: which number does it approach?")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", narrow, ((_u, now) => now)), "selection", self.width);
return $__builder0$2;
}
export const IntChainVisual = rt.struct("IntChainVisual", 'view', [{ n: "x", w: 'State', d: () => 1.0 }], { body: (self) => IntChainVisual_body(self) });
export const IntChainVisual_h = rt.lazy(() => 0.1);
export function IntChainVisual_body(self) {
let u = (self.x * self.x); let next = ((self.x + IntChainVisual_h()) * (self.x + IntChainVisual_h()));
let factor = ((next - u) / IntChainVisual_h());
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(270, rt.text(("" + ("Schritt bei x = ") + rt.seqNumber(self.x, 1) + (" und Streifen bei x² = ") + rt.seqNumber(u)), ("" + ("Step at x = ") + rt.seqNumber(self.x, 1) + (" and strip at x² = ") + rt.seqNumber(u))), ((context, size) => {
let top = SeqScale(new rt.Range(0, 4.6, true), new rt.Range(0, 1, true), rt.size(size.width, 70));
let scale = SeqScale(new rt.Range(0, 4.6, true), new rt.Range(0, 1.7, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4], [0, 0.5, 1], 1);
let line = 44; let base = SeqScale_y_2(scale, 0);
Ctx_seqLine(context, rt.point(SeqScale_x_2(top, 0), line), rt.point(SeqScale_x_2(top, 2.2), line), rt.color.secondary, 2);
$L1: for (const k of rt.iter(new rt.Range(0, 2, true))) {

Ctx_seqLabel(context, ("" + rt.int(k)), rt.point(SeqScale_x_2(top, k), (line - 16)));
}
Ctx_seqLabel(context, rt.text("x läuft hier", "x runs here"), rt.point(SeqScale_x_2(top, 2.35), line), rt.unit.leading, rt.color.ink, 12, true);
let ribbon = rt.paths.empty();
(ribbon = rt.paths.lines(ribbon, [rt.point(SeqScale_x_2(top, self.x), line), rt.point(SeqScale_x_2(top, (self.x + IntChainVisual_h())), line), rt.point(SeqScale_x_2(scale, next), base), rt.point(SeqScale_x_2(scale, u), base)]));
(ribbon = rt.paths.close(ribbon));
rt.ctx.fill(context, ribbon, rt.alpha(SeqColor_marker(), 0.28));
let f = (($0) => (1 / (1 + $0)));
Ctx_intArea(context, scale, 0, u, undefined, rt.alpha(SeqColor_point(), 0.25), f);
Ctx_intArea(context, scale, u, next, undefined, SeqColor_marker(), f);
Ctx_intCurve(context, scale, 0, 4.5, undefined, SeqColor_point(), undefined, undefined, f);
Ctx_seqLine(context, rt.point(SeqScale_x_2(top, self.x), line), rt.point(SeqScale_x_2(top, (self.x + IntChainVisual_h())), line), SeqColor_marker(), 8);
Ctx_seqLabel(context, rt.text("Grenze t = x²", "border t = x²"), rt.point((size.width - 14), SeqScale_y_2(scale, 0.85)), rt.unit.trailing, rt.color.ink, 12, true);
}));
let $__builder1 = IntReadouts([[rt.text("Höhe bei x²", "Height at x²"), rt.seqNumber((1 / (1 + u)), 2, true), SeqColor_point()], [rt.text("Streifen : Schritt", "strip : step"), rt.seqNumber(factor, 1, true), rt.color.ink], ["2x", rt.seqNumber((2 * self.x), 1, true), SeqColor_good()]]);
let $__builder2 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(self.x, 1)), rt.binding(self, "x"), new rt.Range(0.1, 2, true), 0.1);
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, ((self.x < 0.45) ? rt.text("Die Grenze x² läuft hier langsamer als x. Aus dem Schritt 0,1 wird ein schmalerer Streifen.", "Here the border x² moves more slowly than x. The step 0.1 becomes a narrower strip.") : ((self.x < 0.55) ? rt.text("Hier ist 2x = 1: Die Grenze läuft etwa so schnell wie x selbst.", "Here 2x = 1: the border moves about as fast as x itself.") : rt.text(("" + ("Die Grenze x² läuft hier schneller als x. Der neue Streifen ist etwa 2x = ") + rt.seqNumber((2 * self.x), 1) + (" mal so breit wie der Schritt.")), ("" + ("Here the border x² moves faster than x. The new strip is about 2x = ") + rt.seqNumber((2 * self.x), 1) + (" times as wide as the step."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.x);
return $__builder0$2;
}
export const IntBetweenVisual = rt.struct("IntBetweenVisual", 'view', [{ n: "shift", w: 'State', d: () => 0.0 }, { n: "position", w: 'State', d: () => 0.5 }], { body: (self) => IntBetweenVisual_body(self) });
export function IntBetweenVisual_body(self) {
let top = (self.position - self.shift); let bottom = ((self.position * self.position) - self.shift);
let height = (self.position - (self.position * self.position));
let moved = (self.shift > 0.95);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Streifen bei ") + rt.seqNumber(self.position) + (" von ") + rt.seqNumber(bottom) + (" bis ") + rt.seqNumber(top) + (", Höhe ") + rt.seqNumber(height)), ("" + ("Strip at ") + rt.seqNumber(self.position) + (" from ") + rt.seqNumber(bottom) + (" to ") + rt.seqNumber(top) + (", height ") + rt.seqNumber(height))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.12), 1.2, true), new rt.Range((-1.35), 1.3, true), size);
Ctx_seqAxes(context, scale, [0, 1], [(-1), 0, 1], 0);
Ctx_intZero(context, scale);
Ctx_intArea(context, scale, 0, 1, undefined, rt.alpha(SeqColor_good(), 0.25), (($0) => ($0 - self.shift)), (($0$2) => (($0$2 * $0$2) - self.shift)));
Ctx_intCurve(context, scale, (-0.12), 1.12, undefined, rt.color.secondary, undefined, undefined, (($0$3) => (($0$3 * $0$3) - self.shift)));
Ctx_intCurve(context, scale, (-0.12), 1.12, undefined, SeqColor_point(), undefined, undefined, (($0$4) => ($0$4 - self.shift)));
Ctx_seqLine(context, SeqScale_point(scale, self.position, bottom), SeqScale_point(scale, self.position, top), SeqColor_marker(), 9);
Ctx_seqLabel(context, rt.text("oben", "upper"), rt.point(SeqScale_x_2(scale, 0.42), (SeqScale_y_2(scale, (0.42 - self.shift)) - 16)), rt.unit.trailing, SeqColor_point(), 13, true);
Ctx_seqLabel(context, rt.text("unten", "lower"), rt.point(SeqScale_x_2(scale, 0.72), (SeqScale_y_2(scale, (0.5184 - self.shift)) + 13)), rt.unit.leading, rt.color.secondary, 13, true);
}));
let $__builder1 = IntReadouts([[rt.text("oben", "upper"), rt.seqNumber(top), SeqColor_point()], [rt.text("unten", "lower"), rt.seqNumber(bottom), rt.color.secondary], [rt.text("oben − unten", "upper − lower"), rt.seqNumber(height), SeqColor_good()]]);
let $__builder2 = SeqSlider(rt.text("Beide Kurven absenken um", "Lower both curves by"), rt.seqNumber(self.shift, 1), rt.binding(self, "shift"), new rt.Range(0, 1.2, true), 0.1);
let $__builder3 = SeqSlider(rt.text("Stelle des Streifens", "Position of the strip"), ("x = " + rt.seqNumber(self.position)), rt.binding(self, "position"), new rt.Range(0.05, 0.95, true), 0.05);
let $__builder4 = SeqStatus((moved ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (moved ? rt.text("Beide Kurven liegen zwischen 0 und 1 unter der Achse, und der Streifen ist noch genauso hoch. Die Fläche ist weiterhin 1/6.", "Between 0 and 1 both curves lie below the axis, and the strip is still just as high. The area is still 1/6.") : rt.text("Senke beide Kurven ab. Ändert sich die Höhe des gelben Streifens?", "Lower both curves. Does the height of the yellow strip change?")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", moved, ((_u, now) => now));
return $__builder0$2;
}
export const IntRotateVisual = rt.struct("IntRotateVisual", 'view', [{ n: "count", w: 'State', d: () => 4.0 }], { body: (self) => IntRotateVisual_body(self) });
export function IntRotateVisual_body(self) {
let n = Math.trunc(rt.round(self.count));
let volume = (8 * (1 - (1 / n)));
let close = (n >= 30);
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Drehkörper aus ") + rt.int(n) + (" Scheiben, Volumen ") + rt.seqNumber(volume) + (" mal Pi")), ("" + ("Solid made of ") + rt.int(n) + (" discs, volume ") + rt.seqNumber(volume) + (" times pi"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 4.5, true), new rt.Range((-2.4), 2.4, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4], [(-2), 0, 2], 0);
function disc(x, r) {
let ry = (SeqScale_y_2(scale, 0) - SeqScale_y_2(scale, r)); let rx = (ry * 0.2);
return rt.paths.ellipse(rt.paths.empty(), rt.rect((SeqScale_x_2(scale, x) - rx), (SeqScale_y_2(scale, 0) - ry), (2 * rx), (2 * ry)));
}
let dx = (4 / n);
$L1: for (const k of rt.iter(rt.seq.stride((n - 1), 0, (-1), false))) {

let x$2 = (k * dx); let r$2 = Math.sqrt(x$2);
let body = rt.rect(SeqScale_x_2(scale, x$2), SeqScale_y_2(scale, r$2), (SeqScale_x_2(scale, (x$2 + dx)) - SeqScale_x_2(scale, x$2)), (SeqScale_y_2(scale, (-r$2)) - SeqScale_y_2(scale, r$2)));
$L2: for (const part of rt.iter([disc((x$2 + dx), r$2), rt.paths.rect(rt.paths.empty(), body)])) {

rt.ctx.fill(context, part, rt.color.card);
rt.ctx.fill(context, part, rt.alpha(SeqColor_point(), 0.5));
}
rt.ctx.fill(context, disc(x$2, r$2), rt.color.card);
rt.ctx.fill(context, disc(x$2, r$2), rt.alpha(SeqColor_point(), 0.22));
rt.ctx.stroke(context, disc(x$2, r$2), SeqColor_point(), ((n > 20) ? 0.6 : 1.2));
}
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 4.5, 0), rt.color.secondary, 1.2, true);
Ctx_intCurve(context, scale, 0, 4, undefined, SeqColor_good(), undefined, undefined, (($0) => Math.sqrt($0)));
Ctx_intCurve(context, scale, 0, 4, undefined, rt.alpha(SeqColor_good(), 0.5), 2, true, (($0$2) => (-Math.sqrt($0$2))));
Ctx_seqLabel(context, "√x", rt.point(SeqScale_x_2(scale, 1), (SeqScale_y_2(scale, 1) - 18)), undefined, SeqColor_good(), 15, true);
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Volumen aller Scheiben", "Volume of all discs")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((rt.seqNumber(volume) + " π")), rt.appFont(24, "display")), (close ? SeqColor_good() : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Anzahl der Scheiben", "Number of discs"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "count"), new rt.Range(2, 40, true));
let $__builder3 = SeqStatus((close ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (close ? rt.text("Die Treppe ist kaum noch von der Kurve zu unterscheiden. Das Volumen läuft auf 8π zu.", "The staircase can hardly be told from the curve. The volume approaches 8π.") : rt.text("Jede Scheibe ist ein Zylinder mit Radius √x. Die erste hat den Radius 0, man sieht sie nicht. Noch fehlt am Rand etwas. Auf welches Volumen läuft es zu?", "Each disc is a cylinder of radius √x. The first has radius 0, so you cannot see it. Something is still missing at the edge. Which volume does it approach?")));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "success", close, ((_u, now) => now)), "selection", n);
return $__builder0$3;
}
