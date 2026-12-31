// Erzeugt mit `npm run port-visuals` aus LessonPolyInterpolationVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const IpolWeather_hours = rt.lazy(() => [0, 4, 8]);
export const IpolWeather_values = rt.lazy(() => [10, 18, 18]);
export function IpolWeather_parabola(x) {
return ((10 + (3 * x)) - ((x * x) / 4));
}
export function IpolWeather_clock(x) {
let hour = ((8 + Math.trunc(rt.round(x))) % 24);
return rt.text(("" + rt.int(hour) + (" Uhr")), ("" + rt.int(hour) + (":00")));
}
export function ipolOmega(nodes, x) {
return rt.seq.reduce(nodes, 1.0, (($0, $1) => ($0 * (x - $1))));
}
export function ipolValue(nodes, values, x) {
let sum = 0.0;
$L1: for (const i of rt.iter(rt.seq.indices(nodes))) {
 if (!((i < rt.seq.count(values)))) continue;
let term = rt.seq.at(values, i);
$L2: for (const j of rt.iter(rt.seq.indices(nodes))) {
 if (!((j !== i))) continue;
(term = (term * ((x - rt.seq.at(nodes, j)) / (rt.seq.at(nodes, i) - rt.seq.at(nodes, j)))));
}
(sum = (sum + term));
}
return sum;
}
export function Ctx_ipolCurve(self, scale, a, b, color, width = 3, dashed = false, steps = 160, f) {
let path = rt.paths.empty();
$L1: for (const k of rt.iter(new rt.Range(0, Math.max(1, steps), true))) {

let x = (a + (((b - a) * k) / Math.max(1, steps)));
let raw = SeqScale_y_2(scale, f(x));
let y = Math.min(Math.max(raw, (-60)), (scale.size.height + 60));
let point = rt.point(SeqScale_x_2(scale, x), y);
if ((k === 0)) {
(path = rt.paths.move(path, point));
} else {
(path = rt.paths.line(path, point));
}
}
let clipped = self;
(clipped = rt.ctx.clip(clipped, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (scale.size.width - scale.left), ((scale.size.height - scale.bottom) + 6)))));
rt.ctx.stroke(clipped, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [5, 5] : [])));
}
export function Ctx_ipolClock(self, scale, hours, marked = null) {
$L1: for (const x of rt.iter(hours)) {

Ctx_seqLabel(self, IpolWeather_clock(x), rt.point(SeqScale_x_2(scale, x), (scale.size.height - 9)), undefined, (rt.eq(x, marked) ? rt.color.ink : rt.color.secondary), undefined, rt.eq(x, marked));
}
}
export const IpolRow = rt.struct("IpolRow", 'view', [{ n: "color", d: () => null }, { n: "title" }, { n: "value" }], { body: (self) => IpolRow_body(self) });
export function IpolRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = null;
{ let $c1, color; if (($c1 = self.color, true) && $c1 != null && (color = $c1, true)) {
let $__builder1 = rt.v.frame(rt.v.fill(rt.v.circle(), color), 10, 10);
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
} }
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder4 = rt.v.spacer(8);
let $__builder5 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(16, "bold"))), rt.color.ink), 1), 0.7);
return rt.v.block($__builder0, $__builder3, $__builder4, $__builder5);
})), "combine");
return $__builder0$2;
}
export const IpolGuessVisual = rt.struct("IpolGuessVisual", 'view', [{ n: "guess", w: 'State', d: () => 16.0 }], { body: (self) => IpolGuessVisual_body(self) });
export function IpolGuessVisual_body(self) {
let tip = self.guess;
let cubic = ((19 - tip) / 24);
let curve = ((x) => (IpolWeather_parabola(x) + (((cubic * x) * (x - 4)) * (x - 8))));
let isParabola = (Math.abs((tip - 19)) < 0.01);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Temperaturkurve durch drei Messpunkte und den Tipp ") + rt.seqNumber(tip, 1) + (" Grad um 14 Uhr")), ("" + ("Temperature curve through three measurements and the guess ") + rt.seqNumber(tip, 1) + (" degrees at 14:00"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.5), 8.7, true), new rt.Range(5, 27, true), size);
Ctx_seqAxes(context, scale, [], [10, 15, 20, 25], 0);
Ctx_ipolClock(context, scale, [0, 4, 6, 8], 6);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 6), 6), rt.point(SeqScale_x_2(scale, 6), (size.height - 20)), rt.alpha(SeqColor_marker(), 0.7), 2, true);
Ctx_ipolCurve(context, scale, 0, 8, (isParabola ? SeqColor_good() : SeqColor_point()), undefined, undefined, undefined, curve);
$L1: for (const i of rt.iter(new rt.Range(0, 3, false))) {

Ctx_seqDot(context, SeqScale_point(scale, rt.seq.at(IpolWeather_hours(), i), rt.seq.at(IpolWeather_values(), i)), SeqColor_point(), 6);
}
Ctx_seqDot(context, SeqScale_point(scale, 6, tip), SeqColor_marker(), 7, true);
}));
let $__builder1 = SeqSlider(rt.text("Dein Tipp für 14 Uhr", "Your guess for 14:00"), (rt.seqNumber(tip, 1) + " °"), rt.binding(self, "guess"), new rt.Range(12, 26, true), 0.5);
let $__builder2;
if (isParabola) {
let $__builder3 = SeqStatus(SeqStatus_Mood.good, rt.text("Etwas Besonderes: Bei 19° verschwindet der Teil mit x³. Die Kurve ist eine Parabel.", "Something special: at 19° the x³ part vanishes. The curve is a parabola."));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Auch ") + rt.seqNumber(tip, 1) + ("° passt zu allen drei Messungen. Für 10 Uhr sagt diese Kurve ") + rt.seqNumber(curve(2), 1) + ("°.")), ("" + rt.seqNumber(tip, 1) + ("° also fits all three measurements. For 10:00 this curve says ") + rt.seqNumber(curve(2), 1) + ("°."))));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(1, $__builder6);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "success", isParabola, ((_u, now) => now));
return $__builder0$2;
}
export const IpolPowersVisual = rt.struct("IpolPowersVisual", 'view', [{ n: "power", w: 'State', d: () => 1.0 }], { body: (self) => IpolPowersVisual_body(self) });
export function IpolPowersVisual_body(self) {
let k = Math.max(1, Math.trunc(rt.round(self.power)));
let peak = (k / (k + 1));
let gap = (Math.pow(peak, k) - Math.pow(peak, (k + 1)));
let close = (gap < 0.05);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(200, rt.text(("" + ("Die Kurven x hoch ") + rt.int(k) + (" und x hoch ") + rt.int((k + 1)) + (" von 0 bis 1")), ("" + ("The curves x to the ") + rt.int(k) + (" and x to the ") + rt.int((k + 1)) + (" from 0 to 1"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1.02, true), new rt.Range((-0.04), 1.08, true), size);
Ctx_seqAxes(context, scale, [0, 1], [0, 0.5, 1], 1);
let band = rt.paths.empty();
$L1: for (const j of rt.iter(new rt.Range(0, 80, true))) {

let x = (j / 80);
let point = SeqScale_point(scale, x, Math.pow(x, k));
if ((j === 0)) {
(band = rt.paths.move(band, point));
} else {
(band = rt.paths.line(band, point));
}
}
$L2: for (const j$2 of rt.iter(rt.seq.stride(80, 0, (-1), true))) {

let x$2 = (j$2 / 80);
(band = rt.paths.line(band, SeqScale_point(scale, x$2, Math.pow(x$2, (k + 1)))));
}
rt.ctx.fill(context, band, rt.alpha(SeqColor_bad(), 0.3));
Ctx_ipolCurve(context, scale, 0, 1, SeqColor_point(), undefined, undefined, undefined, (($0) => Math.pow($0, k)));
Ctx_ipolCurve(context, scale, 0, 1, rt.alpha(rt.color.ink, 0.6), 2.5, undefined, undefined, (($0$2) => Math.pow($0$2, (k + 1))));
Ctx_seqLine(context, SeqScale_point(scale, peak, Math.pow(peak, k)), SeqScale_point(scale, peak, Math.pow(peak, (k + 1))), SeqColor_bad(), 4);
}));
let $__builder1 = SeqSlider(rt.text("Exponent k", "Exponent k"), ("" + ("k = ") + rt.int(k)), rt.binding(self, "power"), new rt.Range(1, 12, true));
let $__builder2 = IpolRow(SeqColor_bad(), rt.text("Größter Abstand der Kurven", "Largest gap between the curves"), rt.seqNumber(gap, 3, true));
let $__builder3 = SeqStatus((close ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (close ? rt.text("Überall näher als 0,05. In der Matrix stehen jetzt zwei fast gleiche Spalten.", "Closer than 0.05 everywhere. The matrix now has two almost identical columns.") : rt.text("Die beiden Spalten sind noch gut zu unterscheiden. Erhöhe k.", "The two columns are still easy to tell apart. Increase k.")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", close, ((_u, now) => now));
return $__builder0$2;
}
export const IpolSwitchVisual = rt.struct("IpolSwitchVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "delta", w: 'State', d: () => 2.0 }], { body: (self) => IpolSwitchVisual_body(self) });
export function IpolSwitchVisual_body(self) {
let i = Math.min(Math.max(self.choice, 0), 2);
let shift = self.delta;
let unit = ((x) => ipolValue(IpolWeather_hours(), rt.seq.map([0, 1, 2], (($0) => (($0 === i) ? 1 : 0))), x));
let factor = unit(6);
let before = 19;
let after = (before + (shift * factor));
let name = IpolWeather_clock(rt.seq.at(IpolWeather_hours(), i));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(IpolWeather_hours(), (($0$2) => IpolWeather_clock($0$2))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(190, rt.text(("" + ("Alte und neue Temperaturkurve, der Wert von ") + name + (" ist um ") + rt.seqNumber(shift, 1) + (" Grad verschoben")), ("" + ("Old and new temperature curve, the value at ") + name + (" is shifted by ") + rt.seqNumber(shift, 1) + (" degrees"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.5), 8.7, true), new rt.Range(4, 25, true), size);
Ctx_seqAxes(context, scale, [], [5, 10, 15, 20], 0);
Ctx_ipolClock(context, scale, [0, 4, 6, 8], 6);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 6), 6), rt.point(SeqScale_x_2(scale, 6), (size.height - 20)), rt.alpha(SeqColor_marker(), 0.7), 2, true);
Ctx_ipolCurve(context, scale, 0, 8, rt.color.tertiary, 2.5, undefined, undefined, (($0$3) => IpolWeather_parabola($0$3)));
Ctx_ipolCurve(context, scale, 0, 8, SeqColor_point(), undefined, undefined, undefined, (($0$4) => (IpolWeather_parabola($0$4) + (shift * unit($0$4)))));
$L1: for (const j of rt.iter(new rt.Range(0, 3, false))) {

let moved = (rt.seq.at(IpolWeather_values(), j) + ((j === i) ? shift : 0));
if ((j === i)) {
Ctx_seqDot(context, SeqScale_point(scale, rt.seq.at(IpolWeather_hours(), j), rt.seq.at(IpolWeather_values(), j)), rt.color.tertiary, 5);
}
Ctx_seqDot(context, SeqScale_point(scale, rt.seq.at(IpolWeather_hours(), j), moved), ((j === i) ? SeqColor_marker() : SeqColor_point()), 6, (j === i));
}
Ctx_seqDot(context, SeqScale_point(scale, 6, after), SeqColor_bad(), 5);
}));
let $__builder2 = SeqPlot(112, rt.text(("" + ("Der Schalter zu ") + name + (": 1 an der eigenen Stützstelle, 0 an den anderen")), ("" + ("The switch for ") + name + (": 1 at its own node, 0 at the others"))), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-0.5), 8.7, true), new rt.Range((-0.35), 1.2, true), size$2, undefined, 10);
Ctx_seqAxes(context$2, scale$2, [], [0, 1], 0);
Ctx_ipolCurve(context$2, scale$2, 0, 8, rt.alpha(rt.color.ink, 0.6), 2.5, undefined, undefined, unit);
$L2: for (const j$2 of rt.iter(new rt.Range(0, 3, false))) {

Ctx_seqDot(context$2, SeqScale_point(scale$2, rt.seq.at(IpolWeather_hours(), j$2), ((j$2 === i) ? 1 : 0)), ((j$2 === i) ? SeqColor_marker() : rt.color.tertiary), 5);
}
Ctx_seqLine(context$2, SeqScale_point(scale$2, 6, 0), SeqScale_point(scale$2, 6, factor), SeqColor_bad(), 4);
Ctx_seqLabel(context$2, ("L" + rt.seq.at(["₀", "₁", "₂"], i)), rt.point((size$2.width - 14), 12), undefined, rt.color.ink, 14, true);
}));
let $__builder3 = SeqSlider(rt.text(("" + ("Änderung um ") + name), ("" + ("Change at ") + name)), ((((shift > 0) ? "+" : "") + rt.seqNumber(shift, 1)) + " °"), rt.binding(self, "delta"), new rt.Range((-3), 3, true), 0.5);
let $__builder4 = SeqStatus(((shift === 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad), ((shift === 0) ? rt.text("Nichts verschoben. 14 Uhr zeigt 19°.", "Nothing shifted. 14:00 shows 19°.") : rt.text(("" + ("14 Uhr ändert sich um ") + rt.seqNumber(shift, 1) + (" · ") + rt.seqNumber(factor, 3) + (" = ") + rt.seqNumber((shift * factor), 4) + ("°, also auf ") + rt.seqNumber(after, 4) + ("°. Die beiden anderen Messpunkte bleiben getroffen.")), ("" + ("14:00 changes by ") + rt.seqNumber(shift, 1) + (" · ") + rt.seqNumber(factor, 3) + (" = ") + rt.seqNumber((shift * factor), 4) + ("°, that is to ") + rt.seqNumber(after, 4) + ("°. The other two measurements are still hit.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.delta);
return $__builder0$2;
}
export const IpolGrowVisual = rt.struct("IpolGrowVisual", 'view', [{ n: "count", w: 'State', d: () => 1 }], { body: (self) => IpolGrowVisual_body(self) });
export const IpolGrowVisual_xs = rt.lazy(() => [0, 4, 8, 2]);
export const IpolGrowVisual_ys = rt.lazy(() => [10, 18, 18, 14]);
export const IpolGrowVisual_cs = rt.lazy(() => [10, 2, (-0.25), ((-1.0) / 24)]);
export const IpolGrowVisual_terms = rt.lazy(() => ["10", "+ 2x", "− ¼ · x(x − 4)", "− 1/24 · x(x − 4)(x − 8)"]);
export function IpolGrowVisual_curve(x, count) {
let sum = 0.0; let factor = 1.0;
$L1: for (const k of rt.iter(new rt.Range(0, Math.min(Math.max(count, 0), rt.seq.count(IpolGrowVisual_cs())), false))) {

(sum = (sum + (rt.seq.at(IpolGrowVisual_cs(), k) * factor)));
(factor = (factor * (x - rt.seq.at(IpolGrowVisual_xs(), k))));
}
return sum;
}
export function IpolGrowVisual_body(self) {
let now = Math.min(Math.max(self.count, 1), rt.seq.count(IpolGrowVisual_cs()));
let texts = [rt.text("Ein Punkt: Die Konstante 10 trifft ihn. Nimm den Wert von 12 Uhr dazu.", "One point: the constant 10 hits it. Add the 12:00 value."), rt.text("Der neue Term 2x ist bei 8 Uhr null. Der alte Punkt bleibt getroffen.", "The new term 2x is zero at 8:00. The old point is still hit."), rt.text("x(x − 4) ist bei 8 und 12 Uhr null. Der Faktor −¼ zieht die Kurve durch den Punkt um 16 Uhr.", "x(x − 4) is zero at 8:00 and 12:00. The factor −¼ pulls the curve through the point at 16:00."), rt.text("Der neue Term ist an allen drei alten Stellen null. Um 14 Uhr macht er 1° aus.", "The new term is zero at all three old nodes. At 14:00 it adds 1°.")];
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(215, rt.text(("" + ("Newton-Polynom durch ") + rt.int(now) + (" Punkte")), ("" + ("Newton polynomial through ") + rt.int(now) + (" points"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.5), 8.7, true), new rt.Range(5, 27, true), size);
Ctx_seqAxes(context, scale, [], [10, 15, 20, 25], 0);
Ctx_ipolClock(context, scale, ((now === 4) ? [0, 2, 4, 6, 8] : [0, 4, 6, 8]), 6);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 6), 6), rt.point(SeqScale_x_2(scale, 6), (size.height - 20)), rt.alpha(SeqColor_marker(), 0.7), 2, true);
if ((now > 1)) {
Ctx_ipolCurve(context, scale, 0, 8, rt.color.tertiary, 2.5, true, undefined, (($0) => IpolGrowVisual_curve($0, (now - 1))));
}
Ctx_ipolCurve(context, scale, 0, 8, SeqColor_point(), undefined, undefined, undefined, (($0$2) => IpolGrowVisual_curve($0$2, now)));
$L1: for (const k of rt.iter(new rt.Range(0, now, false))) {

Ctx_seqDot(context, SeqScale_point(scale, rt.seq.at(IpolGrowVisual_xs(), k), rt.seq.at(IpolGrowVisual_ys(), k)), ((k === (now - 1)) ? SeqColor_marker() : SeqColor_point()), 6, (k === (now - 1)));
}
Ctx_seqDot(context, SeqScale_point(scale, 6, IpolGrowVisual_curve(6, now)), SeqColor_good(), 5);
}));
let $__builder1 = rt.v.vstack(0, 3, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, now, false), (($k2) => $k2), ((k$2) => {
let $__builder0$2 = rt.v.pad(rt.v.color(rt.v.font(rt.v.text((((k$2 === 0) ? "p(x) = " : "") + rt.seq.at(IpolGrowVisual_terms(), k$2))), rt.appFont(17, ((k$2 === (now - 1)) ? "bold" : "medium"))), ((k$2 === (now - 1)) ? rt.color.ink : rt.color.secondary)), "leading", ((k$2 === 0) ? 0 : 44));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder2 = IpolRow(SeqColor_good(), rt.text("Wert um 14 Uhr", "Value at 14:00"), (rt.seqNumber(IpolGrowVisual_curve(6, now), 2) + " °"));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = SeqButton(rt.text("Punkt dazunehmen", "Add a point"), "plus", (now < rt.seq.count(IpolGrowVisual_cs())), (() => self.count = Math.min((now + 1), rt.seq.count(IpolGrowVisual_cs()))));
let $__builder1$2 = null;
if ((now > 1)) {
let $__builder2$2 = SeqResetButton((() => self.count = 1));
let $__builder3 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$2);
}));
let $__builder4 = SeqStatus(((now === rt.seq.count(IpolGrowVisual_cs())) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), rt.seq.at(texts, (now - 1)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4);
})), "light", self.count);
return $__builder0$5;
}
export const IpolSchemeVisual = rt.struct("IpolSchemeVisual", 'view', [{ n: "step", w: 'State', d: () => 0 }, { n: "wrong", w: 'State', d: () => null }], { body: (self) => IpolSchemeVisual_body(self) });
export const IpolSchemeVisual_xs = rt.lazy(() => [0, 1, 3, 4]);
export const IpolSchemeVisual_rows = rt.lazy(() => [["1"], ["3", "2"], ["1", "−1", "−1"], ["3", "2", "1", "½"]]);
export const IpolSchemeVisual_Cell = rt.struct("IpolSchemeVisual_Cell", 'plain', [{ n: "row" }, { n: "col" }, { n: "top" }, { n: "pairs" }, { n: "right" }]);
export const IpolSchemeVisual_cells = rt.lazy(() => [IpolSchemeVisual_Cell(1, 1, "3 − 1 = 2", [[1, 0], [4, 0], [3, 1]], 0), IpolSchemeVisual_Cell(2, 1, "1 − 3 = −2", [[3, 0], [3, 1], [1, 0]], 1), IpolSchemeVisual_Cell(3, 1, "3 − 1 = 2", [[4, 1], [4, 0], [4, 3]], 2), IpolSchemeVisual_Cell(2, 2, "−1 − 2 = −3", [[3, 1], [3, 0], [1, 0]], 1), IpolSchemeVisual_Cell(3, 2, "2 − (−1) = 3", [[4, 1], [4, 3], [4, 0]], 0), IpolSchemeVisual_Cell(3, 3, "1 − (−1) = 2", [[4, 3], [4, 1], [4, 0]], 2)]);
export function IpolSchemeVisual_order(row, col) {
return rt.seq.firstIndexWhere(IpolSchemeVisual_cells(), (($0) => (($0.row === row) && ($0.col === col))));
}
export function IpolSchemeVisual_body(self) {
let now = Math.min(Math.max(self.step, 0), rt.seq.count(IpolSchemeVisual_cells()));
let cell = ((now < rt.seq.count(IpolSchemeVisual_cells())) ? rt.seq.at(IpolSchemeVisual_cells(), now) : null);
let $__builder0$11 = rt.v.hapticWhen(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$7 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$2 = rt.v.each(new rt.Range(0, 5, false), (($k1) => $k1), ((c) => {
let $__builder0 = rt.v.flex(rt.v.color(rt.v.font(rt.v.label(rt.seq.at(["xᵢ", "yᵢ", "1.", "2.", "3."], c)), rt.appFont(13, "bold")), rt.color.secondary), undefined, undefined, Infinity);
return $__builder0;
}));
return $__builder0$2;
}));
let $__builder1$2 = rt.v.each(new rt.Range(0, 4, false), (($k2) => $k2), ((row) => {
let $__builder0$6 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.flex(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(rt.seq.at(IpolSchemeVisual_xs(), row)))), rt.appFont(17, "bold")), rt.color.secondary), undefined, undefined, Infinity, 40);
let $__builder1 = rt.v.each(new rt.Range(0, 4, false), (($k3) => $k3), ((col) => {
let $__builder0$5 = IpolSchemeVisual_field(self, row, col, now, cell);
return $__builder0$5;
}));
return rt.v.block($__builder0$4, $__builder1);
}));
return $__builder0$6;
}));
return rt.v.block($__builder0$3, $__builder1$2);
}));
let $__builder1$3;
{ let $c4, cell$2; if (($c4 = cell, true) && $c4 != null && (cell$2 = $c4, true)) {
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((rt.text("Zähler: ", "Numerator: ") + cell$2.top)), rt.appFont(16, "semibold")), rt.color.ink);
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(rt.text("Geteilt durch welchen Abstand?", "Divided by which distance?")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder4 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$9 = rt.v.each(rt.seq.indices(cell$2.pairs), (($k5) => $k5), ((k) => {
let $__builder0$8 = SeqButton(("" + rt.int(rt.seq.at(cell$2.pairs, k)[0]) + (" − ") + rt.int(rt.seq.at(cell$2.pairs, k)[1])), undefined, undefined, (() => {
if (!((self.step === now))) {
return;
}
if ((k === cell$2.right)) {
self.step = Math.min((now + 1), rt.seq.count(IpolSchemeVisual_cells()));
self.wrong = null;
} else {
self.wrong = k;
}
}));
return $__builder0$8;
}));
return $__builder0$9;
}));
let $__builder5;
if (!rt.eq(self.wrong, null)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Im gelben Feld stecken die Punkte bei ") + rt.int(rt.seq.at(IpolSchemeVisual_xs(), (cell$2.row - cell$2.col))) + (" bis ") + rt.int(rt.seq.at(IpolSchemeVisual_xs(), cell$2.row)) + (". Nimm die beiden äußeren davon.")), ("" + ("The yellow cell uses the points from ") + rt.int(rt.seq.at(IpolSchemeVisual_xs(), (cell$2.row - cell$2.col))) + (" to ") + rt.int(rt.seq.at(IpolSchemeVisual_xs(), cell$2.row)) + (". Take the two outer ones."))));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, ((now === 0) ? rt.text("Das gelbe Feld entsteht aus den beiden blauen: links minus links oben.", "The yellow cell comes from the two blue ones: left minus upper left.") : rt.text("Stimmt. Weiter mit dem nächsten gelben Feld.", "Correct. On to the next yellow cell.")));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(1, $__builder9);
}
let $__builder10 = rt.v.block($__builder2, $__builder3, $__builder4, $__builder5);
$__builder1$3 = rt.v.either(0, $__builder10);
} else {
let $__builder11 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$10 = SeqButton(rt.text("Noch einmal", "Once more"), "arrow.counterclockwise", undefined, (() => {
self.step = 0;
self.wrong = null;
}));
return $__builder0$10;
}));
let $__builder12 = SeqStatus(SeqStatus_Mood.good, rt.text("Fertig. Auf der Diagonale stehen die Koeffizienten 1, 2, −1 und ½.", "Done. The diagonal holds the coefficients 1, 2, −1 and ½."));
let $__builder13 = rt.v.block($__builder11, $__builder12);
$__builder1$3 = rt.v.either(1, $__builder13);
} }
return rt.v.block($__builder0$7, $__builder1$3);
})), "success", self.step, ((old, now$2) => (now$2 > old))), "warning", self.wrong, ((_u, now$3) => !rt.eq(now$3, null)));
return $__builder0$11;
}
export function IpolSchemeVisual_field(self, row, col, now, cell) {
let exists = (col <= row);
let place = IpolSchemeVisual_order(row, col);
let isTarget = ((!rt.eq(cell, null) && rt.eq(rt.opt(cell, ($o1) => $o1.row), row)) && rt.eq(rt.opt(cell, ($o2) => $o2.col), col));
let isSource = (rt.opt(cell, ((c) => ((col === (c.col - 1)) && ((row === c.row) || (row === (c.row - 1)))))) ?? false);
let known = (exists && (rt.opt(place, (($0) => ($0 < now))) ?? true));
let done = (rt.eq(cell, null) && (row === col));
let fill = (isTarget ? rt.color.brandYellow : (isSource ? SeqColor_point() : (done ? SeqColor_good() : rt.color.background)));
let $__builder0 = rt.v.a11yHidden(rt.v.background(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((isTarget ? "?" : ((known && (col < rt.seq.count(rt.seq.at(IpolSchemeVisual_rows(), row)))) ? rt.seq.at(rt.seq.at(IpolSchemeVisual_rows(), row), col) : " "))), rt.appFont(17, "bold"))), (isTarget ? rt.color.navy : ((isSource || done) ? rt.color.white : rt.color.ink))), undefined, undefined, Infinity, 40), rt.v.fill(rt.v.rounded(10), (exists ? fill : rt.color.clear))), (!exists));
return $__builder0;
}
export const IpolErrorVisual = rt.struct("IpolErrorVisual", 'view', [{ n: "position", w: 'State', d: () => 20.0 }], { body: (self) => IpolErrorVisual_body(self) });
export function IpolErrorVisual_body(self) {
let nodes = [0, (Math.PI / 2), Math.PI];
let index = Math.trunc(rt.round(Math.min(Math.max(self.position, 0), 40)));
let x = ((Math.PI * index) / 40);
let parabola = ((t) => (((4 / (Math.PI * Math.PI)) * t) * (Math.PI - t)));
let error = ((t$2) => Math.abs((Math.sin(t$2) - parabola(t$2))));
let bound = ((t$3) => (Math.abs(ipolOmega(nodes, t$3)) / 6));
let atNode = ((index % 20) === 0);
let atPeak = rt.seq.contains([5, 6, 7, 33, 34, 35], index);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(180, rt.text(("" + ("Sinus und Interpolationsparabel, x steht bei ") + rt.seqNumber(x, 2)), ("" + ("Sine and interpolating parabola, x is at ") + rt.seqNumber(x, 2))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.1), 3.25, true), new rt.Range((-0.08), 1.15, true), size, undefined, 20);
Ctx_seqAxes(context, scale, [], [0, 0.5, 1], 1);
$L2: for (const $i1 of rt.iter([[0.0, "0"], [(Math.PI / 2), "π/2"], [Math.PI, "π"]])) {
if (!(true)) continue; let t$4 = $i1[0]; let name = $i1[1];
Ctx_seqLabel(context, name, rt.point(SeqScale_x_2(scale, t$4), (size.height - 8)));
}
Ctx_ipolCurve(context, scale, 0, Math.PI, SeqColor_good(), undefined, undefined, undefined, (($0) => Math.sin($0)));
Ctx_ipolCurve(context, scale, 0, Math.PI, SeqColor_point(), 2.5, undefined, undefined, parabola);
$L3: for (const t$5 of rt.iter(nodes)) {

Ctx_seqDot(context, SeqScale_point(scale, t$5, Math.sin(t$5)), SeqColor_point(), 5);
}
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, x), SeqScale_y_2(scale, 0)), rt.point(SeqScale_x_2(scale, x), SeqScale_y_2(scale, Math.max(Math.sin(x), parabola(x)))), SeqColor_marker(), 2, true);
Ctx_seqLine(context, SeqScale_point(scale, x, Math.sin(x)), SeqScale_point(scale, x, parabola(x)), SeqColor_bad(), 5);
}));
let $__builder1 = SeqPlot(120, rt.text("Wahrer Fehler und Fehlerschranke im Vergleich", "True error compared with the error bound"), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-0.1), 3.25, true), new rt.Range((-0.01), 0.28, true), size$2, undefined, 10);
Ctx_seqAxes(context$2, scale$2, [], [0, 0.1, 0.2], 1);
Ctx_ipolCurve(context$2, scale$2, 0, Math.PI, rt.color.secondary, 2.5, true, undefined, bound);
Ctx_ipolCurve(context$2, scale$2, 0, Math.PI, SeqColor_bad(), undefined, undefined, undefined, error);
Ctx_seqLine(context$2, rt.point(SeqScale_x_2(scale$2, x), 4), rt.point(SeqScale_x_2(scale$2, x), (size$2.height - 8)), SeqColor_marker(), 2, true);
Ctx_seqDot(context$2, SeqScale_point(scale$2, x, bound(x)), rt.color.secondary, 4.5);
Ctx_seqDot(context$2, SeqScale_point(scale$2, x, error(x)), SeqColor_bad(), 4.5);
}));
let $__builder2 = SeqSlider(rt.text("Stelle x", "Position x"), ("x ≈ " + rt.seqNumber(x, 2, true)), rt.binding(self, "position"), new rt.Range(0, 40, true));
let $__builder3 = IpolRow(SeqColor_bad(), rt.text("Wahrer Fehler", "True error"), rt.seqNumber(error(x), 3, true));
let $__builder4 = IpolRow(rt.color.secondary, rt.text("Schranke |ω(x)| / 6", "Bound |ω(x)| / 6"), rt.seqNumber(bound(x), 3, true));
let $__builder5 = SeqStatus((atPeak ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (atNode ? rt.text("Eine Stützstelle: Hier ist der Fehler genau 0, und die Schranke auch.", "A node: here the error is exactly 0, and so is the bound.") : (atPeak ? rt.text("Hier ist der Fehler am größten, etwa 0,056. Die Schranke liegt weit darüber.", "The error is largest here, about 0.056. The bound lies far above it.") : rt.text("Der wahre Fehler bleibt unter der Schranke. Wo ist er am größten?", "The true error stays below the bound. Where is it largest?"))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", index);
return $__builder0$2;
}
export const IpolRunge_degrees = rt.lazy(() => [2, 4, 6, 8, 10, 12, 14, 16]);
export const IpolRunge_equalErrors = rt.lazy(() => [0.646, 0.438, 0.617, 1.045, 1.916, 3.663, 7.195, 14.394]);
export const IpolRunge_chebyshevErrors = rt.lazy(() => [0.601, 0.402, 0.264, 0.171, 0.109, 0.069, 0.047, 0.033]);
export function IpolRunge_f(x) {
return (1 / (1 + ((25 * x) * x)));
}
export function IpolRunge_nodes(n, chebyshev) {
let n$2 = Math.max(1, n);
return rt.seq.map(new rt.Range(0, n$2, true), ((k) => {
if (chebyshev) {
let share = (((2 * k) + 1) / ((2 * n$2) + 2));
return Math.cos((share * Math.PI));
}
let part = (k / n$2);
return ((2 * part) - 1);
}));
}
export function IpolRunge_draw(context, size, nodes) {
let scale = SeqScale(new rt.Range((-1.04), 1.04, true), new rt.Range((-1.1), 2.1, true), size);
Ctx_seqAxes(context, scale, [(-1), 0, 1], [(-1), 0, 1, 2], 0);
let values = rt.seq.map(nodes, (() => { let $base$ = undefined; return ((x) => IpolRunge_f(x)); })());
Ctx_ipolCurve(context, scale, (-1), 1, SeqColor_good(), undefined, undefined, undefined, (($0) => IpolRunge_f($0)));
Ctx_ipolCurve(context, scale, (-1), 1, SeqColor_point(), 2.5, undefined, 240, (($0$2) => ipolValue(nodes, values, $0$2)));
$L1: for (const i of rt.iter(rt.seq.indices(nodes))) {

Ctx_seqDot(context, SeqScale_point(scale, rt.seq.at(nodes, i), rt.seq.at(values, i)), SeqColor_point(), 4);
}
}
export const IpolRungeVisual = rt.struct("IpolRungeVisual", 'view', [{ n: "index", w: 'State', d: () => 0.0 }], { body: (self) => IpolRungeVisual_body(self) });
export function IpolRungeVisual_body(self) {
let i = Math.min(Math.max(Math.trunc(rt.round(self.index)), 0), (rt.seq.count(IpolRunge_degrees()) - 1));
let n = rt.seq.at(IpolRunge_degrees(), i);
let error = rt.seq.at(IpolRunge_equalErrors(), i);
let nodes = IpolRunge_nodes(n, false);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Runges Funktion und ihr Interpolationspolynom vom Grad ") + rt.int(n)), ("" + ("Runge's function and its interpolating polynomial of degree ") + rt.int(n))), ((context, size) => IpolRunge_draw(context, size, nodes)));
let $__builder1 = SeqSlider(rt.text("Grad n", "Degree n"), rt.text(("" + ("n = ") + rt.int(n) + (",  ") + rt.int((n + 1)) + (" Punkte")), ("" + ("n = ") + rt.int(n) + (",  ") + rt.int((n + 1)) + (" points"))), rt.binding(self, "index"), new rt.Range(0, (rt.seq.count(IpolRunge_degrees()) - 1), true));
let $__builder2 = IpolRow(SeqColor_bad(), rt.text("Größter Fehler", "Largest error"), rt.seqNumber(error, 2, true));
let $__builder3 = SeqStatus(((n === 4) ? SeqStatus_Mood.good : ((n >= 8) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), ((n === 2) ? rt.text("Drei Punkte sind zu wenig, die Spitze ist viel zu breit. Nimm mehr.", "Three points are too few, the peak is far too wide. Take more.") : ((n === 4) ? rt.text("Kleiner als hier wird der größte Fehler bei geraden Graden nicht. Geh trotzdem weiter.", "Among even degrees the largest error never gets smaller than here. Keep going anyway.") : ((n === 6) ? rt.text("In der Mitte besser, am Rand schon schlechter als bei n = 4.", "Better in the middle, but already worse near the edge than for n = 4.") : ((n < 14) ? rt.text("Am Rand schlägt das Polynom immer weiter aus, obwohl es alle Punkte trifft.", "Near the edge the polynomial swings further and further, although it hits every point.") : rt.text("Die Ausschläge am Rand passen nicht mehr ins Bild. In der Mitte sitzt die Kurve fast genau.", "The swings at the edge no longer fit in the picture. In the middle the curve is almost exact."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.index);
return $__builder0$2;
}
export const IpolNodesVisual = rt.struct("IpolNodesVisual", 'view', [{ n: "outer", w: 'State', d: () => 1.0 }, { n: "inner", w: 'State', d: () => 0.33 }], { body: (self) => IpolNodesVisual_body(self) });
export function IpolNodesVisual_body(self) {
let a = self.outer; let b = self.inner;
let nodes = [(-a), (-b), b, a];
let middle = (((a * a) * b) * b);
let edge = Math.abs(((1 - (a * a)) * (1 - (b * b))));
let half = (((a * a) - (b * b)) / 2);
let between = (half * half);
let highest = Math.max(middle, Math.max(edge, between));
let good = (highest <= 0.136);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(200, rt.text(("" + ("Betrag von Omega für vier Stützstellen, größter Wert ") + rt.seqNumber(highest, 3)), ("" + ("Absolute value of omega for four nodes, largest value ") + rt.seqNumber(highest, 3))), ((context, size) => {
let scale = SeqScale(new rt.Range((-1.04), 1.04, true), new rt.Range((-0.015), 0.32, true), size);
Ctx_seqAxes(context, scale, [(-1), 0, 1], [0, 0.1, 0.2, 0.3], 1);
Ctx_seqLine(context, rt.point(scale.left, SeqScale_y_2(scale, 0.125)), rt.point((size.width - 8), SeqScale_y_2(scale, 0.125)), SeqColor_good(), 2, true);
Ctx_seqLabel(context, "1/8", rt.point(SeqScale_x_2(scale, 0.36), (SeqScale_y_2(scale, 0.125) - 9)), undefined, SeqColor_good(), undefined, true);
Ctx_ipolCurve(context, scale, (-1), 1, (good ? SeqColor_good() : SeqColor_bad()), undefined, undefined, 240, (($0) => Math.abs(ipolOmega(nodes, $0))));
$L1: for (const t of rt.iter(nodes)) {

Ctx_seqDot(context, SeqScale_point(scale, t, 0), SeqColor_marker(), 6);
}
}));
let $__builder1 = SeqSlider(rt.text("Äußeres Paar", "Outer pair"), ("± " + rt.seqNumber(a, 2, true)), rt.binding(self, "outer"), new rt.Range(0.7, 1, true), 0.01);
let $__builder2 = SeqSlider(rt.text("Inneres Paar", "Inner pair"), ("± " + rt.seqNumber(b, 2, true)), rt.binding(self, "inner"), new rt.Range(0.1, 0.6, true), 0.01);
let $__builder3 = IpolRow(SeqColor_bad(), rt.text("Höchster Buckel", "Highest bump"), rt.seqNumber(highest, 3, true));
let $__builder4;
if (good) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Fast perfekt. Das Ideal ist 1/8 = 0,125, dann sind alle Buckel gleich hoch.", "Almost perfect. The ideal is 1/8 = 0.125, then all bumps are equally high."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((highest === between)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text("Am höchsten ist es zwischen dem inneren und dem äußeren Paar. Rück die beiden näher zusammen.", "It is highest between the inner and the outer pair. Move the two closer together."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else if ((highest === edge)) {
let $__builder9 = SeqStatus(SeqStatus_Mood.bad, rt.text("Am höchsten ist es ganz am Rand. Schieb die Stützstellen weiter nach außen.", "It is highest right at the edge. Move the nodes further out."));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, rt.v.either(0, $__builder10));
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.bad, rt.text("Jetzt ist die Mitte am höchsten. Rück das innere Paar wieder zusammen.", "Now the middle is highest. Move the inner pair back together."));
let $__builder12 = $__builder11;
$__builder4 = rt.v.either(1, rt.v.either(1, $__builder12));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", good, ((_u, now) => now));
return $__builder0$2;
}
export const IpolChebyshevVisual = rt.struct("IpolChebyshevVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "index", w: 'State', d: () => 3.0 }], { body: (self) => IpolChebyshevVisual_body(self) });
export function IpolChebyshevVisual_drawCircle(context, size, nodes, chebyshev) {
let width = (size.width - 46);
let radius = (width / 2.08);
let center = rt.point((34 + (width / 2)), (size.height - 18));
let r = Math.min(radius, (size.height - 30));
if (chebyshev) {
let arc = rt.paths.empty();
$L1: for (const k of rt.iter(new rt.Range(0, 60, true))) {

let t = ((Math.PI * k) / 60);
let px = (center.x + (radius * Math.cos(t)));
let py = (center.y - (r * Math.sin(t)));
if ((k === 0)) {
(arc = rt.paths.move(arc, rt.point(px, py)));
} else {
(arc = rt.paths.line(arc, rt.point(px, py)));
}
}
rt.ctx.stroke(context, arc, rt.color.tertiary, 2);
$L2: for (const x of rt.iter(nodes)) {

let height = Math.sqrt(Math.max(0, (1 - (x * x))));
let top = rt.point((center.x + (radius * x)), (center.y - (r * height)));
Ctx_seqLine(context, top, rt.point(top.x, center.y), SeqColor_marker(), 1.5, true);
Ctx_seqDot(context, top, SeqColor_marker(), 4);
}
}
Ctx_seqLine(context, rt.point((center.x - radius), center.y), rt.point((center.x + radius), center.y), rt.color.secondary, 2);
$L3: for (const x$2 of rt.iter(nodes)) {

Ctx_seqDot(context, rt.point((center.x + (radius * x$2)), center.y), SeqColor_point(), 4);
}
}
export function IpolChebyshevVisual_body(self) {
let chebyshev = (self.choice === 1);
let i = Math.min(Math.max(Math.trunc(rt.round(self.index)), 0), (rt.seq.count(IpolRunge_degrees()) - 1));
let n = rt.seq.at(IpolRunge_degrees(), i);
let nodes = IpolRunge_nodes(n, chebyshev);
let error = (chebyshev ? rt.seq.at(IpolRunge_chebyshevErrors(), i) : rt.seq.at(IpolRunge_equalErrors(), i));
let other = (chebyshev ? rt.seq.at(IpolRunge_equalErrors(), i) : rt.seq.at(IpolRunge_chebyshevErrors(), i));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Gleichabständig", "Equally spaced"), rt.text("Tschebyscheff", "Chebyshev")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(200, rt.text(("" + ("Runges Funktion und ihr Interpolationspolynom vom Grad ") + rt.int(n)), ("" + ("Runge's function and its interpolating polynomial of degree ") + rt.int(n))), ((context, size) => IpolRunge_draw(context, size, nodes)));
let $__builder2 = SeqPlot((chebyshev ? 150 : 44), rt.text(("" + ("Lage der ") + rt.int((n + 1)) + (" Stützstellen")), ("" + ("Position of the ") + rt.int((n + 1)) + (" nodes"))), ((context$2, size$2) => IpolChebyshevVisual_drawCircle(context$2, size$2, nodes, chebyshev)));
let $__builder3 = SeqSlider(rt.text("Grad n", "Degree n"), rt.text(("" + ("n = ") + rt.int(n) + (",  ") + rt.int((n + 1)) + (" Punkte")), ("" + ("n = ") + rt.int(n) + (",  ") + rt.int((n + 1)) + (" points"))), rt.binding(self, "index"), new rt.Range(0, (rt.seq.count(IpolRunge_degrees()) - 1), true));
let $__builder4 = IpolRow(SeqColor_bad(), rt.text("Größter Fehler", "Largest error"), rt.seqNumber(error, 3, true));
let $__builder5 = SeqStatus(((n <= 4) ? SeqStatus_Mood.neutral : (chebyshev ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), ((n <= 4) ? rt.text("Bei so wenigen Punkten ist der Unterschied noch klein. Erhöhe n.", "With so few points the difference is still small. Increase n.") : (chebyshev ? rt.text(("" + ("Am Rand liegen die Punkte dicht, und die Ausschläge bleiben klein. Gleichabständig wäre der Fehler ") + rt.seqNumber(other, 2) + "."), ("" + ("The points are dense at the edge, and the swings stay small. Equally spaced, the error would be ") + rt.seqNumber(other, 2) + ".")) : rt.text(("" + ("Überall gleich viele Punkte. Mit Tschebyscheff wäre der Fehler nur ") + rt.seqNumber(other, 3) + "."), ("" + ("Equally many points everywhere. With Chebyshev the error would be only ") + rt.seqNumber(other, 3) + ".")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", self.index);
return $__builder0$2;
}
export const IpolExtraVisual = rt.struct("IpolExtraVisual", 'view', [{ n: "hour", w: 'State', d: () => 6.0 }], { body: (self) => IpolExtraVisual_body(self) });
export function IpolExtraVisual_body(self) {
let x = Math.min(Math.max(self.hour, 0), 24);
let value = IpolWeather_parabola(x);
let tomorrow = (x >= 16);
let clock = (IpolWeather_clock(x) + (tomorrow ? rt.text(" (morgen)", " (tomorrow)") : ""));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Parabel der Temperatur, um ") + clock + (" sagt sie ") + rt.seqNumber(value, 1) + (" Grad")), ("" + ("Temperature parabola, at ") + clock + (" it says ") + rt.seqNumber(value, 1) + (" degrees"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.8), 25, true), new rt.Range((-70), 30, true), size);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, 0), 6, (SeqScale_x_2(scale, 8) - SeqScale_x_2(scale, 0)), (size.height - 28))), rt.alpha(SeqColor_good(), 0.16));
Ctx_seqAxes(context, scale, [], [(-60), (-40), (-20), 0, 20], 0);
$L2: for (const $i1 of rt.iter([[0.0, "8"], [4.0, "12"], [8.0, "16"], [12.0, "20"], [16.0, "0"], [20.0, "4"], [24.0, "8"]])) {
if (!(true)) continue; let t = $i1[0]; let name = $i1[1];
Ctx_seqLabel(context, name, rt.point(SeqScale_x_2(scale, t), (size.height - 9)));
}
Ctx_ipolCurve(context, scale, 0, 24, rt.color.tertiary, 2, true, undefined, (($0) => IpolWeather_parabola($0)));
if ((x > 0)) {
Ctx_ipolCurve(context, scale, 0, Math.min(x, 8), SeqColor_point(), undefined, undefined, undefined, (($0$2) => IpolWeather_parabola($0$2)));
}
if ((x > 8)) {
Ctx_ipolCurve(context, scale, 8, x, SeqColor_bad(), undefined, undefined, undefined, (($0$3) => IpolWeather_parabola($0$3)));
}
$L3: for (const k of rt.iter(new rt.Range(0, 3, false))) {

Ctx_seqDot(context, SeqScale_point(scale, rt.seq.at(IpolWeather_hours(), k), rt.seq.at(IpolWeather_values(), k)), SeqColor_point(), 5);
}
Ctx_seqDot(context, SeqScale_point(scale, x, value), SeqColor_marker(), 7, true);
}));
let $__builder1 = SeqSlider(rt.text("Uhrzeit", "Time"), clock, rt.binding(self, "hour"), new rt.Range(0, 24, true));
let $__builder2$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Die Parabel sagt", "The parabola says")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((rt.seqNumber(value, 1) + " °")), rt.appFont(24, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3;
if ((x <= 8)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("Zwischen den Messungen: Hier halten die Punkte die Kurve auf beiden Seiten fest.", "Between the measurements: here the points hold the curve on both sides."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((x <= 12)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Außerhalb der Messungen. Noch klingt es möglich, aber nichts hält die Kurve mehr fest.", "Outside the measurements. It still sounds possible, but nothing holds the curve any more."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, ((x === 24) ? rt.text("−62° am nächsten Morgen. Die Rechnung stimmt, die Vorhersage ist Unsinn.", "−62° the next morning. The arithmetic is right, the forecast is nonsense.") : rt.text("Die Parabel stürzt immer schneller ab. Mit dem Wetter hat das nichts mehr zu tun.", "The parabola plunges faster and faster. This has nothing to do with the weather any more.")));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3);
})), "selection", self.hour);
return $__builder0$3;
}
