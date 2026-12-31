// Erzeugt mit `npm run port-visuals` aus LessonPolynomialBasicsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function Ctx_polCurve(self, scale, color = rt.color.seq_point, width = 3, dashed = false, samples = 360, f) {
let low = scale.y.lowerBound; let high = scale.y.upperBound;
let height = (high - low);
let path = rt.paths.empty();
let previous = null;
$L1: for (const k of rt.iter(new rt.Range(0, Math.max(1, samples), true))) {

let share = (k / Math.max(1, samples));
let x = (scale.x.lowerBound + ((scale.x.upperBound - scale.x.lowerBound) * share));
let $c2, raw; if (!(($c2 = f(x), true) && $c2 != null && (raw = $c2, true) && Number.isFinite(raw))) {
previous = null;
continue $L1;
}
let value = Math.min((high + height), Math.max((low - height), raw));
let point = SeqScale_point(scale, x, value);
{ let $c3, old; if (($c3 = previous, true) && $c3 != null && (old = $c3, true) && (!(((old > high) && (value < low)) || ((old < low) && (value > high))))) {
(path = rt.paths.line(path, point));
} else {
(path = rt.paths.move(path, point));
} }
previous = value;
}
let inside = self;
(inside = rt.ctx.clip(inside, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 2, ((scale.size.width - scale.left) - 6), ((scale.size.height - scale.bottom) - 2)))));
rt.ctx.stroke(inside, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [6, 5] : [])));
}
export function Ctx_polLevel(self, scale, value, color = rt.color.secondary, width = 1.5, dashed = false) {
Ctx_seqLine(self, rt.point(scale.left, SeqScale_y_2(scale, value)), rt.point((scale.size.width - 8), SeqScale_y_2(scale, value)), color, width, dashed);
}
export function Ctx_polUpright(self, scale, value, color = rt.color.secondary, width = 1.5, dashed = false) {
Ctx_seqLine(self, rt.point(SeqScale_x_2(scale, value), 6), rt.point(SeqScale_x_2(scale, value), (scale.size.height - scale.bottom)), color, width, dashed);
}
export function Ctx_polHole(self, point, color = rt.color.seq_bad, radius = 5.5) {
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - radius), (point.y - radius), (2 * radius), (2 * radius)));
rt.ctx.fill(self, circle, rt.color.card);
rt.ctx.stroke(self, circle, color, 2.5);
}
export const PolRow = rt.struct("PolRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => PolRow_body(self) });
export function PolRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1), 0.6);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function polText(coefficients) {
let marks = ["", "x", "x²", "x³", "x⁴"];
let text = "";
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(coefficients))) {
if (!(true)) continue; let index = $i1[0]; let number = $i1[1]; if (!((number !== 0))) continue;
let power = ((rt.seq.count(coefficients) - 1) - index);
let mark = (rt.seq.contains(rt.seq.indices(marks), power) ? rt.seq.at(marks, power) : ("" + ("x^") + rt.int(power)));
let size = (((Math.abs(number) === 1) && (power > 0)) ? "" : ("" + rt.int(Math.abs(number))));
(text = (text + ((text === "") ? ((number < 0) ? "−" : "") : ((number < 0) ? " − " : " + "))));
(text = (text + (size + mark)));
}
return ((text === "") ? "0" : text);
}
export function polInt(value) {
return rt.seqNumber(value, 0);
}
export const PolDolphinVisual = rt.struct("PolDolphinVisual", 'view', [{ n: "time", w: 'State', d: () => 0.0 }], { body: (self) => PolDolphinVisual_body(self) });
export function PolDolphinVisual_height(x) {
return ((((-0.25) * (x - 1)) * (x - 4)) * (x - 4));
}
export function PolDolphinVisual_body(self) {
let tenths = Math.min(60, Math.max(0, Math.trunc(rt.round((self.time * 10)))));
let x = (tenths / 10);
let h = PolDolphinVisual_height(x);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text(("" + ("Höhe des Delfins bis zur Zeit ") + rt.seqNumber(x, 1) + (" Sekunden, gerade ") + rt.seqNumber(h) + (" Meter")), ("" + ("Height of the dolphin up to ") + rt.seqNumber(x, 1) + (" seconds, now ") + rt.seqNumber(h) + (" metres"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.25), 6.35, true), new rt.Range((-5.6), 4.9, true), size);
let water = rt.rect(0, SeqScale_y_2(scale, 0), size.width, (size.height - SeqScale_y_2(scale, 0)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), water), rt.alpha(SeqColor_point(), 0.13));
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(0, 6, true))], [(-4), (-2), 0, 2, 4], 0);
Ctx_polLevel(context, scale, 0, rt.alpha(SeqColor_point(), 0.7), 2);
Ctx_seqLabel(context, rt.text("Luft", "air"), rt.point((size.width - 14), (SeqScale_y_2(scale, 0) - 11)), rt.unit.trailing, undefined, 12, true);
Ctx_seqLabel(context, rt.text("Wasser", "water"), rt.point((size.width - 14), (SeqScale_y_2(scale, 0) + 12)), rt.unit.trailing, undefined, 12, true);
Ctx_polCurve(context, scale, undefined, undefined, undefined, undefined, (($0) => ((($0 >= 0) && ($0 <= x)) ? PolDolphinVisual_height($0) : null)));
$L1: for (const zero of rt.iter([1.0, 4.0])) {
 if (!((x > zero))) continue;
Ctx_seqDot(context, SeqScale_point(scale, zero, 0), SeqColor_marker(), 5);
}
let ahead = SeqScale_point(scale, (x + 0.05), PolDolphinVisual_height((x + 0.05))); let behind = SeqScale_point(scale, (x - 0.05), PolDolphinVisual_height((x - 0.05)));
let angle = Math.atan2((ahead.y - behind.y), (ahead.x - behind.x));
PolDolphinVisual_drawDolphin(context, SeqScale_point(scale, x, h), angle);
}));
let $__builder1 = PolRow(rt.text("Höhe", "Height"), ("" + "h(" + rt.seqNumber(x, 1) + (") ") + (((tenths % 10) === 0) ? "=" : "≈") + (" ") + rt.seqNumber(h) + (" m")), (((tenths === 10) || (tenths === 40)) ? SeqColor_good() : rt.color.ink));
let $__builder2 = SeqSlider(rt.text("Zeit", "Time"), (rt.seqNumber(x, 1) + " s"), rt.binding(self, "time"), new rt.Range(0, 6, true), 0.1);
let $__builder3;
if ((tenths === 10)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("Genau an der Oberfläche. Eben war er noch in der Luft, gleich ist er im Wasser. Er geht hindurch.", "Exactly at the surface. A moment ago he was in the air, soon he is in the water. He passes through."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, rt.v.either(0, $__builder5)));
} else if ((tenths === 40)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Wieder genau an der Oberfläche. Aber vorher und nachher ist er unter Wasser. Er berührt sie nur.", "At the surface again. But before and after he is under water. He only touches it."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(0, rt.v.either(1, $__builder7)));
} else if ((tenths === 60)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text("Nach 1 Sekunde ging es hindurch, nach 4 Sekunden war es nur eine Berührung.", "After 1 second he passed through, after 4 seconds he only touched."));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(0, rt.v.either(1, rt.v.either(0, $__builder9)));
} else if ((tenths < 10)) {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Die Aufzeichnung beginnt mitten im Sprung. Wann ist die Höhe null?", "The recording starts in the middle of a jump. When is the height zero?"));
let $__builder11 = $__builder10;
$__builder3 = rt.v.either(0, rt.v.either(1, rt.v.either(1, $__builder11)));
} else {
let $__builder12 = SeqStatus(SeqStatus_Mood.neutral, ((tenths < 40) ? rt.text("Unter Wasser. Die Höhe ist negativ. Wann erreicht er die Oberfläche wieder?", "Under water. The height is negative. When does he reach the surface again?") : rt.text("Er taucht wieder ab, und zwar immer steiler.", "He dives again, and more and more steeply.")));
let $__builder13 = $__builder12;
$__builder3 = rt.v.either(1, $__builder13);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", ((tenths === 10) || (tenths === 40)), ((_u, now) => now));
return $__builder0$2;
}
export function PolDolphinVisual_drawDolphin(context, point, angle) {
let shape = rt.paths.empty();
(shape = rt.paths.move(shape, rt.point(17, 1)));
(shape = rt.paths.quad(shape, rt.point(0, (-7)), rt.point(10, (-7))));
(shape = rt.paths.line(shape, rt.point((-6), (-13))));
(shape = rt.paths.line(shape, rt.point((-6), (-5.5))));
(shape = rt.paths.quad(shape, rt.point((-17), 0), rt.point((-12), (-3))));
(shape = rt.paths.line(shape, rt.point((-23), (-6))));
(shape = rt.paths.line(shape, rt.point((-21), 1)));
(shape = rt.paths.line(shape, rt.point((-23), 8)));
(shape = rt.paths.line(shape, rt.point((-16), 3)));
(shape = rt.paths.quad(shape, rt.point(17, 1), rt.point(0, 11)));
(shape = rt.paths.close(shape));
let turned = context;
(turned = rt.ctx.translate(turned, point.x, point.y));
(turned = rt.ctx.rotate(turned, angle));
rt.ctx.fill(turned, shape, rt.alpha(rt.color.ink, 0.85));
Ctx_seqDot(turned, rt.point(9, (-2)), rt.color.card, 1.4);
}
export const PolFarVisual = rt.struct("PolFarVisual", 'view', [{ n: "zoom", w: 'State', d: () => 0.0 }], { body: (self) => PolFarVisual_body(self) });
export const PolFarVisual_widths = rt.lazy(() => [5, 10, 20, 50, 100, 200, 500, 1000]);
export function PolFarVisual_value(x) {
return (((((x - 9) * x) + 24) * x) - 16);
}
export function PolFarVisual_body(self) {
let index = Math.min((rt.seq.count(PolFarVisual_widths()) - 1), Math.max(0, Math.trunc(rt.round(self.zoom))));
let width = rt.seq.at(PolFarVisual_widths(), index);
let edge = width;
let cube = ((edge * edge) * edge);
let share = ((PolFarVisual_value(edge) / cube) * 100);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Das Polynom und x hoch drei von −") + rt.int(width) + (" bis ") + rt.int(width)), ("" + ("The polynomial and x cubed from −") + rt.int(width) + (" to ") + rt.int(width))), ((context, size) => {
let scale = SeqScale(new rt.Range(((-edge) * 1.04), (edge * 1.04), true), new rt.Range(((-cube) * 1.12), (cube * 1.12), true), size, 14);
Ctx_polLevel(context, scale, 0);
Ctx_polUpright(context, scale, 0);
$L1: for (const tick of rt.iter([(-width), width])) {

let px = SeqScale_x_2(scale, tick);
Ctx_seqLine(context, rt.point(px, (SeqScale_y_2(scale, 0) - 4)), rt.point(px, (SeqScale_y_2(scale, 0) + 4)), rt.color.secondary, 1.5);
Ctx_seqLabel(context, polInt(tick), rt.point(px, (SeqScale_y_2(scale, 0) + 15)), ((tick < 0) ? rt.unit.leading : rt.unit.trailing), undefined, 12, true);
}
Ctx_polCurve(context, scale, SeqColor_good(), 7, undefined, undefined, (($0) => (($0 * $0) * $0)));
Ctx_polCurve(context, scale, SeqColor_point(), 3, undefined, undefined, (($0$2) => PolFarVisual_value($0$2)));
Ctx_seqLabel(context, "x³", rt.point(26, 20), rt.unit.leading, SeqColor_good(), 15, true);
Ctx_seqLabel(context, "x³ − 9x² + 24x − 16", rt.point(26, 40), rt.unit.leading, SeqColor_point(), 14, true);
}));
let $__builder1 = PolRow(("" + "p(" + polInt(width) + (")")), rt.seqNumber(PolFarVisual_value(edge), 0), SeqColor_point());
let $__builder2 = PolRow(("" + polInt(width) + ("³")), rt.seqNumber(cube, 0), SeqColor_good());
let $__builder3 = SeqSlider(rt.text("Ausschnitt", "Window"), ("" + ("−") + rt.int(width) + (" … ") + rt.int(width)), rt.binding(self, "zoom"), new rt.Range(0, (rt.seq.count(PolFarVisual_widths()) - 1), true));
let $__builder4;
if ((index >= 6)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Am rechten Rand sind es rund ") + rt.seqNumber(share, 0) + (" % von x³. Die Kurven liegen fast aufeinander.")), ("" + ("At the right edge it is about ") + rt.seqNumber(share, 0) + (" % of x³. The curves almost coincide."))));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Am rechten Rand sind es rund ") + rt.seqNumber(share, 0) + (" % von x³. Geh noch weiter weg.")), ("" + ("At the right edge it is about ") + rt.seqNumber(share, 0) + (" % of x³. Move further away."))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", index);
return $__builder0$2;
}
export const PolFactorsVisual = rt.struct("PolFactorsVisual", 'view', [{ n: "mission", w: 'State', d: () => 0 }, { n: "counts", w: 'State', d: () => [1, 0, 0] }, { n: "negative", w: 'State', d: () => false }], { body: (self) => PolFactorsVisual_body(self) });
export const PolFactorsVisual_places = rt.lazy(() => [(-2), 1, 3]);
export const PolFactorsVisual_names = rt.lazy(() => ["x + 2", "x − 1", "x − 3"]);
export function PolFactorsVisual_value(x, counts, negative) {
let result = (negative ? (-1) : 1);
$L2: for (const $i1 of rt.iter(rt.seq.zip(PolFactorsVisual_places(), counts))) {
if (!(true)) continue; let place = $i1[0]; let count = $i1[1];
$L4: for (const $i3 of rt.iter(new rt.Range(0, Math.max(0, count), false))) {

(result = (result * (x - place)));
}
}
return result;
}
export function PolFactorsVisual_formula(counts, negative) {
let powers = ["", "", "²", "³"];
let text = "";
$L2: for (const $i1 of rt.iter(rt.seq.zip(PolFactorsVisual_names(), counts))) {
if (!(true)) continue; let name = $i1[0]; let count = $i1[1]; if (!((count > 0))) continue;
(text = (text + (("" + "(" + name + (")")) + rt.seq.at(powers, Math.min(3, count)))));
}
return ((negative ? "−" : "") + ((text === "") ? "1" : text));
}
export function PolFactorsVisual_goals(self) {
return [rt.text("Berühre die Achse bei −2 und geh bei 1 hindurch. Bei 3 passiert nichts.", "Touch the axis at −2 and pass through at 1. Nothing happens at 3."), rt.text("Berühre die Achse bei 1 und bei 3. Sonst soll der Graph überall darüber liegen.", "Touch the axis at 1 and at 3. Everywhere else the graph should lie above it."), rt.text("Geh an allen drei Stellen hindurch. Ganz rechts soll der Graph nach unten zeigen.", "Pass through at all three places. On the far right the graph should point down.")];
}
export function PolFactorsVisual_kind(count) {
return ((count === 0) ? 0 : (((count % 2) === 1) ? 1 : 2));
}
export const PolFactorsVisual_wanted = rt.lazy(() => [[2, 1, 0], [0, 2, 2], [1, 1, 1]]);
export const PolFactorsVisual_wantedSign = rt.lazy(() => [null, false, true]);
export function PolFactorsVisual_feedback(self, goal) {
$L1: for (const index of rt.iter(new rt.Range(0, 3, false))) {

let have = PolFactorsVisual_kind(rt.seq.at(self.counts, index)); let want = rt.seq.at(rt.seq.at(PolFactorsVisual_wanted(), goal), index);
if (!((have !== want))) {
continue $L1;
}
let place = polInt(rt.seq.at(PolFactorsVisual_places(), index));
let now = rt.seq.at([rt.text("trifft der Graph die Achse nicht", "the graph does not meet the axis"), rt.text("geht der Graph hindurch", "the graph passes through"), rt.text("berührt der Graph die Achse nur", "the graph only touches the axis")], have);
return [false, rt.text(("" + ("Bei ") + place + (" ") + now + (". Das passt noch nicht zum Auftrag.")), ("" + ("At ") + place + (" ") + now + (". That does not fit the task yet.")))];
}
{ let $c2, sign; if (($c2 = rt.seq.at(PolFactorsVisual_wantedSign(), goal), true) && $c2 != null && (sign = $c2, true) && !rt.eq(sign, self.negative)) {
return [false, rt.text("Die Nullstellen stimmen. Oben und unten sind noch vertauscht.", "The zeros are right. Up and down are still swapped.")];
} }
return [true, rt.text(("" + ("Auftrag erfüllt. Der Grad ist ") + rt.int(rt.seq.reduce(self.counts, 0, ((lhs, rhs) => (lhs + rhs)))) + "."), ("" + ("Task solved. The degree is ") + rt.int(rt.seq.reduce(self.counts, 0, ((lhs$2, rhs$2) => (lhs$2 + rhs$2)))) + "."))];
}
export function PolFactorsVisual_body(self) {
let goal = Math.min(2, Math.max(0, self.mission));
let now = self.counts; let minus = self.negative;
let result = PolFactorsVisual_feedback(self, goal);
let sizes = rt.seq.sorted(rt.seq.map(rt.seq.stride((-3.3), 4.3, 0.1, true), (($0) => Math.abs(PolFactorsVisual_value($0, now, minus)))));
let middle = Math.max(0.5, rt.seq.at(sizes, Math.trunc(rt.seq.count(sizes) / 2)));
let $__builder0$6 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map([1, 2, 3], (($0$2) => rt.text(("" + ("Auftrag ") + rt.int($0$2)), ("" + ("Task ") + rt.int($0$2))))), ({ get: (() => self.mission), set: (($0$3) => {
self.mission = $0$3;
self.counts = [0, 0, 0];
self.negative = false;
}) }));
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(PolFactorsVisual_goals(self), goal)), rt.appFont(15, "semibold")), rt.color.ink), false, true);
let $__builder2 = SeqPlot(200, rt.text(("" + ("Graph von ") + PolFactorsVisual_formula(now, minus)), ("" + ("Graph of ") + PolFactorsVisual_formula(now, minus))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.4), 4.4, true), new rt.Range((-1.05), 1.05, true), size, 12);
Ctx_polLevel(context, scale, 0);
Ctx_polUpright(context, scale, 0, rt.color.tertiary);
$L1: for (const tick of rt.iter(new rt.Range((-3), 4, true))) {

Ctx_seqLabel(context, polInt(tick), rt.point(SeqScale_x_2(scale, tick), (size.height - 9)));
}
Ctx_polCurve(context, scale, undefined, undefined, undefined, undefined, ((x) => {
let v = (PolFactorsVisual_value(x, now, minus) / middle);
return (v / (1 + Math.abs(v)));
}));
$L2: for (const index of rt.iter(new rt.Range(0, 3, false))) {
 if (!((rt.seq.at(now, index) > 0))) continue;
Ctx_seqDot(context, SeqScale_point(scale, rt.seq.at(PolFactorsVisual_places(), index), 0), (((rt.seq.at(now, index) % 2) === 1) ? SeqColor_marker() : SeqColor_good()), 6);
}
}));
let $__builder3 = PolRow("p(x) =", PolFactorsVisual_formula(now, minus), (result[0] ? SeqColor_good() : rt.color.ink));
let $__builder4 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$5 = rt.v.each(new rt.Range(0, 3, false), (($k3) => $k3), ((index$2) => {
let $__builder0$4 = rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label(("" + "(" + rt.seq.at(PolFactorsVisual_names(), index$2) + (")"))), rt.appFont(15, "bold")), rt.color.ink);
let $__builder1$3 = rt.v.hstack(undefined, 0, (() => {
let $__builder0$3 = PolFactorsVisual_stepButton(self, "minus", index$2, (-1));
let $__builder1$2 = rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label(("" + rt.int(rt.seq.at(now, index$2)) + ("×"))), rt.appFont(15, "bold"))), rt.color.ink), 26);
let $__builder2$2 = PolFactorsVisual_stepButton(self, "plus", index$2, 1);
return rt.v.block($__builder0$3, $__builder1$2, $__builder2$2);
}));
return rt.v.block($__builder0$2, $__builder1$3);
})), undefined, undefined, Infinity), "vertical", 8), rt.v.fill(rt.v.rounded(14), rt.color.background));
return $__builder0$4;
}));
return $__builder0$5;
}));
let $__builder5 = SeqButton((minus ? rt.text("Minus davor entfernen", "Remove the minus") : rt.text("Minus davor setzen", "Put a minus in front")), "arrow.up.arrow.down", undefined, (() => (self.negative = !self.negative)));
let $__builder6 = SeqStatus((result[0] ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), result[1]);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "success", result[0], ((_u, done) => done));
return $__builder0$6;
}
export function PolFactorsVisual_stepButton(self, icon, index, change) {
let next = (rt.seq.at(self.counts, index) + change);
let allowed = rt.seq.contains(new rt.Range(0, 3, true), next);
return rt.v.a11yLabel(rt.v.disabled(rt.v.button((() => {
if (!(rt.seq.contains(new rt.Range(0, 3, true), (rt.seq.at(self.counts, index) + change)))) {
return;
}
rt.animate(null, (() => (self.counts = rt.setAt(self.counts, index, (rt.seq.at(self.counts, index) + change)))));
}), (() => {
let $__builder0 = rt.v.opacity(rt.v.frame(rt.v.color(rt.v.font(rt.v.icon(icon), rt.systemFont(13, "bold")), rt.color.accentText), 32, 36), (allowed ? 1 : 0.3));
return $__builder0;
})), (!allowed)), (((change > 0) ? rt.text("Faktor hinzufügen: ", "Add factor: ") : rt.text("Faktor entfernen: ", "Remove factor: ")) + rt.seq.at(PolFactorsVisual_names(), index)));
}
export const PolDivideVisual = rt.struct("PolDivideVisual", 'view', [{ n: "round", w: 'State', d: () => 0 }, { n: "wrong", w: 'State', d: () => (-1) }], { body: (self) => PolDivideVisual_body(self) });
export const PolDivideVisual_Choice = rt.struct("PolDivideVisual_Choice", 'plain', [{ n: "title" }, { n: "de" }, { n: "en" }]);
export const PolDivideVisual_answers = rt.lazy(() => [1, 2, 1]);
export const PolDivideVisual_quotient = rt.lazy(() => ["x²", "− 8x", "+ 16"]);
export const PolDivideVisual_choices = rt.lazy(() => [[PolDivideVisual_Choice("x³", "x³ · (x − 1) = x⁴ − x³. Damit käme sogar noch x⁴ dazu.", "x³ · (x − 1) = x⁴ − x³. That would even bring in x⁴."), PolDivideVisual_Choice("x²", "x² · x = x³. Passt.", "x² · x = x³. It fits."), PolDivideVisual_Choice("x", "x · (x − 1) = x² − x. Das x³ bleibt stehen.", "x · (x − 1) = x² − x. The x³ is still there.")], [PolDivideVisual_Choice("8x", "8x · (x − 1) = 8x² − 8x. Zieht man das ab, bleiben vorn −16x². Achte auf das Vorzeichen.", "8x · (x − 1) = 8x² − 8x. Subtracting leaves −16x². Watch the sign."), PolDivideVisual_Choice("−9x", "Dann bleibt noch ein x² übrig. Die −9 stand am Anfang da. Jetzt steht vorn −8x².", "Then one x² is left. The −9 was there at the start. Now −8x² is in front."), PolDivideVisual_Choice("−8x", "−8x · x = −8x². Passt.", "−8x · x = −8x². It fits.")], [PolDivideVisual_Choice("16x", "16x · x = 16x². Es ist aber nur noch 16x zu erledigen.", "16x · x = 16x². But only 16x is left to deal with."), PolDivideVisual_Choice("16", "16 · x = 16x. Passt.", "16 · x = 16x. It fits."), PolDivideVisual_Choice("−16", "−16 · (x − 1) = −16x + 16. Zieht man das ab, bleiben 32x − 32.", "−16 · (x − 1) = −16x + 16. Subtracting leaves 32x − 32.")]]);
export const PolDivideVisual_rows = rt.lazy(() => [[["x³", "− 9x²", "+ 24x", "− 16"], false], [["−(x³", "− x²)", "", ""], true], [["", "− 8x²", "+ 24x", ""], false], [["", "−(−8x²", "+ 8x)", ""], true], [["", "", "16x", "− 16"], false], [["", "", "−(16x", "− 16)"], true], [["", "", "", "0"], false]]);
export function PolDivideVisual_body(self) {
let step = Math.min(3, Math.max(0, self.round));
let picked = self.wrong;
let visible = Math.min(rt.seq.count(PolDivideVisual_rows()), (1 + (2 * step)));
let result = ((step === 0) ? "?" : (rt.seq.joined(rt.seq.prefix(PolDivideVisual_quotient(), step), " ") + ((step < 3) ? "  …" : "")));
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = PolRow(rt.text("Teiler", "Divisor"), "x − 1");
let $__builder1 = PolRow(rt.text("Ergebnis", "Result"), result, ((step === 3) ? SeqColor_good() : SeqColor_point()));
let $__builder2 = SeqPlot(226, rt.text(("" + ("Polynomdivision, ") + rt.int(step) + (" von 3 Runden fertig. Ergebnis bisher ") + result), ("" + ("Polynomial division, ") + rt.int(step) + (" of 3 rounds done. Result so far ") + result)), ((context, size) => {
let columns = rt.seq.map([0.27, 0.51, 0.74, 0.94], (($0) => (size.width * $0)));
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(rt.seq.prefix(PolDivideVisual_rows(), visible)))) {
if (!(true)) continue; let index = $i1[0]; let row = $i1[1];
let y = (20 + (index * 31));
let subtract = row[1];
$L4: for (const $i3 of rt.iter(rt.seq.enumerated(row[0]))) {
if (!(true)) continue; let column = $i3[0]; let text = $i3[1]; if (!((!(text === "")))) continue;
let leading = (((index === (visible - 1)) && (step < 3)) && (column === step));
if (leading) {
let mark = rt.rect((rt.seq.at(columns, column) - 62), (y - 13), 68, 26);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), mark, 7), rt.alpha(SeqColor_marker(), 0.55));
}
let color = (subtract ? rt.color.secondary : ((text === "0") ? SeqColor_good() : rt.color.ink));
Ctx_seqLabel(context, text, rt.point(rt.seq.at(columns, column), y), rt.unit.trailing, color, 18, true);
}
if (subtract) {
let first = (rt.seq.firstIndexWhere(row[0], (($0$2) => (!($0$2 === "")))) ?? 0);
let last = (rt.seq.lastIndexWhere(row[0], (($0$3) => (!($0$3 === "")))) ?? 0);
Ctx_seqLine(context, rt.point((rt.seq.at(columns, first) - 66), (y + 15)), rt.point((rt.seq.at(columns, last) + 3), (y + 15)), rt.color.secondary, 1.5);
}
}
}));
let $__builder3;
if ((step < 3)) {
let $__builder4 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 3, false), (($k5) => $k5), ((index$2) => {
let $__builder0$2 = SeqButton(rt.seq.at(rt.seq.at(PolDivideVisual_choices(), step), index$2).title, undefined, undefined, (() => PolDivideVisual_choose(self, index$2)));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqResetButton((() => {
self.round = 0;
self.wrong = (-1);
}));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
let $__builder8;
if ((step === 3)) {
let $__builder9 = SeqStatus(SeqStatus_Mood.good, rt.text("Rest 0, die Division geht auf. Das Ergebnis x² − 8x + 16 ist ein Quadrat. Welches?", "Remainder 0, the division works out. The result x² − 8x + 16 is a square. Which one?"));
let $__builder10 = $__builder9;
$__builder8 = rt.v.either(0, rt.v.either(0, $__builder10));
} else if (rt.seq.contains(rt.seq.indices(rt.seq.at(PolDivideVisual_choices(), step)), picked)) {
let $__builder11 = SeqStatus(SeqStatus_Mood.bad, rt.text(rt.seq.at(rt.seq.at(PolDivideVisual_choices(), step), picked).de, rt.seq.at(rt.seq.at(PolDivideVisual_choices(), step), picked).en));
let $__builder12 = $__builder11;
$__builder8 = rt.v.either(0, rt.v.either(1, $__builder12));
} else {
let $__builder13 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Runde ") + rt.int((step + 1)) + (": Welcher Term mal x ergibt das gelb markierte Stück?")), ("" + ("Round ") + rt.int((step + 1)) + (": Which term times x gives the piece marked in yellow?"))));
let $__builder14 = $__builder13;
$__builder8 = rt.v.either(1, $__builder14);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder8);
})), "success", step, ((_u, now) => (now > 0)));
return $__builder0$4;
}
export function PolDivideVisual_choose(self, index) {
if (!(rt.seq.contains(rt.seq.indices(PolDivideVisual_answers()), self.round))) {
return;
}
if ((index === rt.seq.at(PolDivideVisual_answers(), self.round))) {
(self.round = (self.round + 1));
self.wrong = (-1);
} else {
self.wrong = index;
}
}
export const PolHornerVisual = rt.struct("PolHornerVisual", 'view', [{ n: "position", w: 'State', d: () => 3.0 }, { n: "seen", w: 'State', d: () => rt.set([]) }], { body: (self) => PolHornerVisual_body(self) });
export const PolHornerVisual_coefficients = rt.lazy(() => [1, (-4), (-7), 10]);
export const PolHornerVisual_zeros = rt.lazy(() => [(-2), 1, 5]);
export function PolHornerVisual_scheme(a) {
let products = [0]; let sums = [rt.seq.at(PolHornerVisual_coefficients(), 0)];
$L1: for (const number of rt.iter(rt.seq.dropFirst(PolHornerVisual_coefficients()))) {

let product = ((rt.seq.last(sums) ?? 0) * a);
(products = rt.seq.append(products, product));
(sums = rt.seq.append(sums, (number + product)));
}
return [products, sums];
}
export function PolHornerVisual_body(self) {
let a = Math.min(10, Math.max((-10), Math.trunc(rt.round(self.position))));
let table = PolHornerVisual_scheme(a);
let value = (rt.seq.last(table[1]) ?? 0);
let found = rt.seq.sorted(rt.sets.union(self.seen, ((value === 0) ? [a] : [])));
let hit = (value === 0);
let $__builder0$2 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(170, rt.text(("" + ("Horner-Schema für a gleich ") + rt.int(a) + (". Untere Zeile: ") + rt.seq.joined(rt.seq.map(table[1], (($0) => polInt($0))), "; ")), ("" + ("Horner scheme for a equal to ") + rt.int(a) + (". Bottom row: ") + rt.seq.joined(rt.seq.map(table[1], (($0$2) => polInt($0$2))), "; "))), ((context, size) => {
let columns = rt.seq.map([0.37, 0.54, 0.72, 0.95], (($0$3) => (size.width * $0$3)));
let lines = [32, 78, 134];
Ctx_seqLabel(context, ("" + ("a = ") + polInt(a)), rt.point(14, rt.seq.at(lines, 1)), rt.unit.leading, rt.color.ink, 16, true);
Ctx_seqLine(context, rt.point((size.width * 0.27), 14), rt.point((size.width * 0.27), 156), rt.color.tertiary, 1.5);
Ctx_seqLine(context, rt.point(12, 106), rt.point((size.width - 12), 106), rt.color.secondary, 1.5);
$L1: for (const k of rt.iter(new rt.Range(0, 4, false))) {

Ctx_seqLabel(context, polInt(rt.seq.at(PolHornerVisual_coefficients(), k)), rt.point(rt.seq.at(columns, k), rt.seq.at(lines, 0)), rt.unit.trailing, rt.color.ink, 18, true);
if ((k > 0)) {
Ctx_seqLabel(context, polInt(rt.seq.at(table[0], k)), rt.point(rt.seq.at(columns, k), rt.seq.at(lines, 1)), rt.unit.trailing, rt.color.secondary, 18, true);
Ctx_seqLine(context, rt.point((rt.seq.at(columns, (k - 1)) + 5), (rt.seq.at(lines, 2) - 10)), rt.point((rt.seq.at(columns, k) - 26), (rt.seq.at(lines, 1) + 12)), SeqColor_marker(), 2);
}
let last = (k === 3);
if (last) {
let box = rt.rect((rt.seq.at(columns, k) - 56), (rt.seq.at(lines, 2) - 15), 62, 30);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), box, 8), rt.alpha((hit ? SeqColor_good() : rt.color.tertiary), 0.22));
}
Ctx_seqLabel(context, polInt(rt.seq.at(table[1], k)), rt.point(rt.seq.at(columns, k), rt.seq.at(lines, 2)), rt.unit.trailing, (last ? (hit ? SeqColor_good() : rt.color.ink) : SeqColor_point()), 18, true);
}
}));
let $__builder1 = PolRow(rt.text("Gefunden", "Found"), (rt.seq.isEmpty(found) ? "–" : rt.seq.joined(rt.seq.map(found, (($0$4) => polInt($0$4))), ";  ")), SeqColor_good());
let $__builder2 = SeqSlider(rt.text("Zahl a", "Number a"), polInt(a), rt.binding(self, "position"), new rt.Range((-10), 10, true));
let $__builder3;
if ((rt.seq.count(found) === rt.seq.count(PolHornerVisual_zeros()))) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle drei gefunden: −2, 1 und 5. Mehr kann es bei Grad 3 nicht geben.", "All three found: −2, 1 and 5. With degree 3 there cannot be more."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if (hit) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Treffer. Die anderen drei Zahlen stehen für ") + polText([...rt.iter(rt.seq.dropLast(table[1]))]) + "."), ("" + ("A hit. The other three numbers stand for ") + polText([...rt.iter(rt.seq.dropLast(table[1]))]) + ".")));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else if (((a !== 0) && ((10 % a) !== 0))) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + "p(" + polInt(a) + (") = ") + polInt(value) + (". ") + polInt(a) + (" ist kein Teiler von 10, diese Zahl kannst du überspringen.")), ("" + "p(" + polInt(a) + (") = ") + polInt(value) + (". ") + polInt(a) + (" does not divide 10, so you can skip this number."))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, rt.v.either(0, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Rechts unten steht p(") + polInt(a) + (") = ") + polInt(value) + (". Keine Nullstelle.")), ("" + ("At the bottom right is p(") + polInt(a) + (") = ") + polInt(value) + (". Not a zero."))));
let $__builder11 = $__builder10;
$__builder3 = rt.v.either(1, rt.v.either(1, $__builder11));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), a, undefined, ((old, now) => {
$L2: for (const number of rt.iter([old, now])) {
 if (!(rt.seq.contains(PolHornerVisual_zeros(), number))) continue;
(($t3) => (self.seen = $t3[0], $t3[1]))(rt.sets.insert(self.seen, number));
}
})), "success", hit, ((_u, now$2) => now$2));
return $__builder0$2;
}
export const PolCostVisual = rt.struct("PolCostVisual", 'view', [{ n: "visits", w: 'State', d: () => 1.0 }], { body: (self) => PolCostVisual_body(self) });
export function PolCostVisual_price(n) {
return (8 + (60 / Math.max(1, n)));
}
export function PolCostVisual_body(self) {
let n = Math.min(120, Math.max(1, Math.trunc(rt.round(self.visits))));
let price = PolCostVisual_price(n);
let exact = ((6000 % n) === 0);
let tint = ((n >= 30) ? SeqColor_good() : SeqColor_point());
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Preis pro Besuch, bei ") + rt.int(n) + (" Besuchen ") + rt.seqNumber(price) + (" Euro")), ("" + ("Price per visit, ") + rt.seqNumber(price) + (" euros for ") + rt.int(n) + (" visits"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2), 122, true), new rt.Range(0, 72, true), size);
Ctx_seqAxes(context, scale, [1, 30, 60, 90, 120], [20, 40, 60], 0);
Ctx_polLevel(context, scale, 8, SeqColor_good(), 2, true);
Ctx_seqLabel(context, "8 €", rt.point((scale.left - 6), SeqScale_y_2(scale, 8)), rt.unit.trailing, SeqColor_good(), 12, true);
$L1: for (const k of rt.iter(new rt.Range(1, 120, true))) {

Ctx_seqDot(context, SeqScale_point(scale, k, PolCostVisual_price(k)), ((k <= n) ? SeqColor_point() : rt.alpha(rt.color.tertiary, 0.5)), 1.8);
}
let here = SeqScale_point(scale, n, price);
Ctx_seqLine(context, rt.point(here.x, SeqScale_y_2(scale, 0)), here, SeqColor_marker(), 2);
Ctx_seqDot(context, here, tint, 6);
}));
let $__builder1 = PolRow(rt.text("Preis pro Besuch", "Price per visit"), ("" + "(" + rt.int((8 * n)) + (" + 60) : ") + rt.int(n) + (" ") + (exact ? "=" : "≈") + (" ") + rt.seqNumber(price, 2, true) + (" €")), tint);
let $__builder2 = SeqSlider(rt.text("Besuche", "Visits"), ("" + rt.int(n)), rt.binding(self, "visits"), new rt.Range(1, 120, true));
let $__builder3;
if ((n >= 90)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Die Schuhe machen pro Besuch nur noch ") + rt.seqNumber((60 / n), 2, true) + (" € aus. Null wird dieser Anteil nie.")), ("" + ("The shoes now add only ") + rt.seqNumber((60 / n), 2, true) + (" € per visit. This part never becomes zero."))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((n >= 30)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, ((n === 30) ? rt.text("Genau 10 €. Klappt es irgendwann auch mit 8 €? Schiebe weiter.", "Exactly 10 €. Will you ever get to 8 €? Keep sliding.") : rt.text("Weniger als 10 €. Klappt es irgendwann auch mit 8 €? Schiebe weiter.", "Less than 10 €. Will you ever get to 8 €? Keep sliding.")));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Noch über 10 €. Von den Schuhen kommen auf jeden Besuch ") + rt.seqNumber((60 / n), 2, true) + (" €.")), ("" + ("Still above 10 €. The shoes add ") + rt.seqNumber((60 / n), 2, true) + (" € to every visit."))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", (n >= 30), ((_u, now) => now));
return $__builder0$2;
}
export const PolGapVisual = rt.struct("PolGapVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "step", w: 'State', d: () => 0.0 }], { body: (self) => PolGapVisual_body(self) });
export const PolGapVisual_distances = rt.lazy(() => [1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01]);
export function PolGapVisual_value(d, kind) {
if (!((Math.abs(d) > 1e-9))) {
return null;
}
$W2: { const $s1 = kind;
if (rt.eq(0, $s1)) {
return (4 + d);
break $W2; }
if (rt.eq(1, $s1)) {
return (2 / d);
break $W2; }
{
return (1 / (d * d));
break $W2; }
}
}
export function PolGapVisual_body(self) {
let kind = Math.min(2, Math.max(0, self.choice));
let index = Math.min((rt.seq.count(PolGapVisual_distances()) - 1), Math.max(0, Math.trunc(rt.round(self.step))));
let d = rt.seq.at(PolGapVisual_distances(), index);
let left = (PolGapVisual_value((-d), kind) ?? 0); let right = (PolGapVisual_value(d, kind) ?? 0);
let near = (index >= 3);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\frac{x^2-2x-3}{x-3}\\)", "\\(\\frac{2}{x-3}\\)", "\\(\\frac{1}{(x-3)^2}\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.step = 0;
}) }));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Graph mit einer Lücke bei 3. Links ") + rt.seqNumber(left) + (", rechts ") + rt.seqNumber(right)), ("" + ("Graph with a gap at 3. Left ") + rt.seqNumber(left) + (", right ") + rt.seqNumber(right))), ((context, size) => {
let scale = SeqScale(new rt.Range(1, 5, true), new rt.Range((-11), 11, true), size);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(1, 5, true))], [(-10), (-5), 0, 5, 10], 0);
Ctx_polLevel(context, scale, 0);
Ctx_polUpright(context, scale, 3, rt.alpha(SeqColor_bad(), 0.8), 2, true);
Ctx_polCurve(context, scale, undefined, undefined, undefined, 480, (($0$2) => PolGapVisual_value(($0$2 - 3), kind)));
$L2: for (const $i1 of rt.iter([[(-d), left], [d, right]])) {
if (!(true)) continue; let offset = $i1[0]; let value = $i1[1];
if ((Math.abs(value) <= 11)) {
Ctx_seqDot(context, SeqScale_point(scale, (3 + offset), value), SeqColor_marker(), 6);
} else {
let up = (value > 0);
let tip = rt.point((SeqScale_x_2(scale, 3) + ((offset < 0) ? (-58) : 58)), (up ? 14 : (SeqScale_y_2(scale, (-11)) - 4)));
let tail = rt.point(tip.x, (tip.y + (up ? 26 : (-26))));
Ctx_seqLine(context, tail, tip, SeqColor_marker(), 5);
$L3: for (const side of rt.iter([(-7.0), 7.0])) {

Ctx_seqLine(context, rt.point((tip.x + side), (tip.y + (up ? 8 : (-8)))), tip, SeqColor_marker(), 5);
}
}
}
if ((kind === 0)) {
Ctx_polHole(context, SeqScale_point(scale, 3, 4));
}
}));
let $__builder2 = PolRow((rt.text("links, x = ", "left, x = ") + rt.seqNumber((3 - d))), rt.seqNumber(left), ((near && (kind > 0)) ? SeqColor_bad() : rt.color.ink));
let $__builder3 = PolRow((rt.text("rechts, x = ", "right, x = ") + rt.seqNumber((3 + d))), rt.seqNumber(right), ((near && (kind > 0)) ? SeqColor_bad() : rt.color.ink));
let $__builder4 = SeqSlider(rt.text("Abstand zur 3", "Distance from 3"), rt.seqNumber(d), rt.binding(self, "step"), new rt.Range(0, (rt.seq.count(PolGapVisual_distances()) - 1), true));
let $__builder5;
if ((!near)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Geh näher an die Lücke heran. Wohin laufen die beiden Werte?", "Move closer to the gap. Where do the two values go?"));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((kind === 0)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text("Beide Seiten treffen sich bei 4. Ein einziger Punkt würde das Loch schließen.", "Both sides meet at 4. A single point would close the hole."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else if ((kind === 1)) {
let $__builder10 = SeqStatus(SeqStatus_Mood.bad, rt.text("Links geht es weit nach unten, rechts weit nach oben. Hier hilft kein Punkt.", "On the left it goes far down, on the right far up. No point can fix this."));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, rt.v.either(0, $__builder11));
} else {
let $__builder12 = SeqStatus(SeqStatus_Mood.bad, rt.text("Beide Seiten schießen nach oben. Auch hier hilft kein Punkt, aber das Vorzeichen bleibt gleich.", "Both sides shoot upwards. No point can fix this either, but the sign stays the same."));
let $__builder13 = $__builder12;
$__builder5 = rt.v.either(1, rt.v.either(1, $__builder13));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", index);
return $__builder0$2;
}
export const PolAsymptoteVisual = rt.struct("PolAsymptoteVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "pick", w: 'State', d: () => (-1) }, { n: "zoom", w: 'State', d: () => 0.0 }], { body: (self) => PolAsymptoteVisual_body(self) });
export const PolAsymptoteVisual_widths = rt.lazy(() => [5, 10, 20, 50, 100, 200]);
export const PolAsymptoteVisual_Line = rt.struct("PolAsymptoteVisual_Line", 'plain', [{ n: "title" }, { n: "slope" }, { n: "shift" }]);
export const PolAsymptoteVisual_lines = rt.lazy(() => [[PolAsymptoteVisual_Line("y = 0", 0, 0), PolAsymptoteVisual_Line("y = 3", 0, 3), PolAsymptoteVisual_Line("y = 6", 0, 6)], [PolAsymptoteVisual_Line("y = 4", 0, 4), PolAsymptoteVisual_Line("y = 1", 0, 1), PolAsymptoteVisual_Line("y = 0", 0, 0)], [PolAsymptoteVisual_Line("y = x − 2", 1, (-2)), PolAsymptoteVisual_Line("y = x", 1, 0), PolAsymptoteVisual_Line("y = x − 1", 1, (-1))]]);
export const PolAsymptoteVisual_answers = rt.lazy(() => [1, 2, 0]);
export function PolAsymptoteVisual_value(x, kind) {
$W2: { const $s1 = kind;
if (rt.eq(0, $s1)) {
return ((((6 * x) * x) - x) / (((2 * x) * x) + 8));
break $W2; }
if (rt.eq(1, $s1)) {
return ((4 * x) / ((x * x) + 4));
break $W2; }
{
return ((Math.abs((x + 1)) < 1e-9) ? null : ((((x * x) - x) - 4) / (x + 1)));
break $W2; }
}
}
export function PolAsymptoteVisual_body(self) {
let kind = Math.min(2, Math.max(0, self.choice));
let options = rt.seq.at(PolAsymptoteVisual_lines(), kind);
let line = (rt.seq.contains(rt.seq.indices(options), self.pick) ? rt.seq.at(options, self.pick) : null);
let right = (self.pick === rt.seq.at(PolAsymptoteVisual_answers(), kind));
let index = Math.min((rt.seq.count(PolAsymptoteVisual_widths()) - 1), Math.max(0, Math.trunc(rt.round(self.zoom))));
let width = rt.seq.at(PolAsymptoteVisual_widths(), index);
let edge = width;
let here = (PolAsymptoteVisual_value(edge, kind) ?? 0);
let far = (index >= 3);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\frac{6x^2-x}{2x^2+8}\\)", "\\(\\frac{4x}{x^2+4}\\)", "\\(\\frac{x^2-x-4}{x+1}\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.pick = (-1);
self.zoom = 0;
}) }));
let $__builder1 = SeqPlot(220, (rt.text(("" + ("Graph von −") + rt.int(width) + (" bis ") + rt.int(width)), ("" + ("Graph from −") + rt.int(width) + (" to ") + rt.int(width))) + (rt.opt(line, (($0$2) => (", " + $0$2.title))) ?? "")), ((context, size) => {
let range = ((kind === 0) ? new rt.Range((-1.2), 7, true) : ((kind === 1) ? new rt.Range((-1.8), 4.6, true) : new rt.Range(((-edge) - 2), (edge + 2), true)));
let scale = SeqScale(new rt.Range((-edge), edge, true), range, size);
let ticks = ((kind === 0) ? [0, 3, 6] : ((kind === 1) ? [(-1), 0, 1, 4] : [(-edge), 0, edge]));
Ctx_seqAxes(context, scale, [(-width), 0, width], ticks, 0);
Ctx_polLevel(context, scale, 0);
Ctx_polUpright(context, scale, 0);
{ let $c1, line$2; if (($c1 = line, true) && $c1 != null && (line$2 = $c1, true)) {
Ctx_polCurve(context, scale, (far ? (right ? SeqColor_good() : SeqColor_bad()) : SeqColor_marker()), 4, true, undefined, (($0$3) => ((line$2.slope * $0$3) + line$2.shift)));
} }
Ctx_polCurve(context, scale, undefined, undefined, undefined, 700, (($0$4) => PolAsymptoteVisual_value($0$4, kind)));
}));
let $__builder2 = SeqChips(rt.seq.map(options, (() => { let $kp$ = (($k2) => $k2.title); return (($0$5) => rt.kp($kp$, $0$5)); })()), rt.binding(self, "pick"));
let $__builder3 = null;
{ let $c3, line$3; if (($c3 = line, true) && $c3 != null && (line$3 = $c3, true)) {
let $__builder4 = PolRow(rt.text(("" + ("Abstand bei x = ") + rt.int(width)), ("" + ("Distance at x = ") + rt.int(width))), ("≈ " + rt.seqNumber(Math.abs(((here - (line$3.slope * edge)) - line$3.shift)), 3)), (far ? (right ? SeqColor_good() : SeqColor_bad()) : rt.color.ink));
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
} }
let $__builder6 = SeqSlider(rt.text("Ausschnitt", "Window"), ("" + ("−") + rt.int(width) + (" … ") + rt.int(width)), rt.binding(self, "zoom"), new rt.Range(0, (rt.seq.count(PolAsymptoteVisual_widths()) - 1), true));
let $__builder7;
if (rt.eq(line, null)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Tippe zuerst: Welche Gerade bleibt übrig, wenn du weit weggehst?", "Guess first: which line is left when you move far away?"));
let $__builder9 = $__builder8;
$__builder7 = rt.v.either(0, rt.v.either(0, $__builder9));
} else if ((!far)) {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Zoome heraus. Wird der Abstand am rechten Rand immer kleiner?", "Zoom out. Does the distance at the right edge keep shrinking?"));
let $__builder11 = $__builder10;
$__builder7 = rt.v.either(0, rt.v.either(1, $__builder11));
} else if (right) {
let $__builder12 = SeqStatus(SeqStatus_Mood.good, rt.text("Der Abstand schrumpft mit jedem Schritt weiter. Das ist die Asymptote.", "The distance shrinks with every step. This is the asymptote."));
let $__builder13 = $__builder12;
$__builder7 = rt.v.either(1, rt.v.either(0, $__builder13));
} else {
let $__builder14 = SeqStatus(SeqStatus_Mood.bad, rt.text("Der Abstand schrumpft nicht bis auf null, hier bleibt immer ein Rest. Probiere eine andere Gerade.", "The distance does not shrink to zero, something always remains. Try another line."));
let $__builder15 = $__builder14;
$__builder7 = rt.v.either(1, rt.v.either(1, $__builder15));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder6, $__builder7);
})), "selection", index);
return $__builder0$2;
}
export const PolSketchVisual = rt.struct("PolSketchVisual", 'view', [{ n: "signs", w: 'State', d: () => [0, 0, 0] }], { body: (self) => PolSketchVisual_body(self) });
export const PolSketchVisual_answers = rt.lazy(() => [1, (-1), 1]);
export const PolSketchVisual_names = rt.lazy(() => ["x < −2", "−2 < x < 1", "x > 1"]);
export const PolSketchVisual_tests = rt.lazy(() => ["−3", "0", "2"]);
export const PolSketchVisual_borders = rt.lazy(() => [new rt.Range((-7), (-2), true), new rt.Range((-2), 1, true), new rt.Range(1, 7, true)]);
export function PolSketchVisual_value(x) {
return ((Math.abs((x + 2)) < 1e-9) ? null : ((2 * (x - 1)) / (x + 2)));
}
export function PolSketchVisual_body(self) {
let now = self.signs;
let complete = (!rt.seq.contains(now, 0));
let miss = rt.seq.firstWhere(new rt.Range(0, 3, false), (($0) => (rt.seq.at(now, $0) !== rt.seq.at(PolSketchVisual_answers(), $0))));
let solved = (complete && rt.eq(miss, null));
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, (solved ? rt.text("Fertige Skizze mit Pol bei −2, Nullstelle 1 und Loch bei 3", "Finished sketch with a pole at −2, zero 1 and a hole at 3") : rt.text("Vorbereitete Skizze ohne Graph", "Prepared sketch without the graph")), ((context, size) => {
let scale = SeqScale(new rt.Range((-7), 7, true), new rt.Range((-7), 10, true), size);
$L1: for (const index of rt.iter(new rt.Range(0, 3, false))) {
 if (!((rt.seq.at(now, index) !== 0))) continue;
let range = rt.seq.at(PolSketchVisual_borders(), index);
let top = ((rt.seq.at(now, index) > 0) ? 6 : SeqScale_y_2(scale, 0));
let bottom = ((rt.seq.at(now, index) > 0) ? SeqScale_y_2(scale, 0) : (size.height - scale.bottom));
let box = rt.rect(SeqScale_x_2(scale, range.lowerBound), top, (SeqScale_x_2(scale, range.upperBound) - SeqScale_x_2(scale, range.lowerBound)), (bottom - top));
let color = ((!complete) ? SeqColor_marker() : ((rt.seq.at(now, index) === rt.seq.at(PolSketchVisual_answers(), index)) ? SeqColor_good() : SeqColor_bad()));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), box), rt.alpha(color, 0.2));
}
Ctx_seqAxes(context, scale, [(-6), (-4), (-2), 1, 3, 5], [(-5), 0, 2, 5, 10], 0);
Ctx_polLevel(context, scale, 0);
Ctx_polUpright(context, scale, 0);
Ctx_polLevel(context, scale, 2, SeqColor_good(), 2, true);
Ctx_polUpright(context, scale, (-2), SeqColor_bad(), 2, true);
if (solved) {
Ctx_polCurve(context, scale, undefined, undefined, undefined, 600, (($0$2) => PolSketchVisual_value($0$2)));
}
Ctx_seqDot(context, SeqScale_point(scale, 1, 0), SeqColor_point(), 5.5);
Ctx_seqDot(context, SeqScale_point(scale, 0, (-1)), SeqColor_point(), 5.5);
Ctx_polHole(context, SeqScale_point(scale, 3, 0.8));
Ctx_seqLabel(context, "y = 2", rt.point((size.width - 14), (SeqScale_y_2(scale, 2) - 10)), rt.unit.trailing, SeqColor_good(), 12, true);
Ctx_seqLabel(context, rt.text("Pol", "pole"), rt.point((SeqScale_x_2(scale, (-2)) - 7), (SeqScale_y_2(scale, (-7)) - 8)), rt.unit.trailing, SeqColor_bad(), 12, true);
Ctx_seqLabel(context, rt.text("Loch", "hole"), rt.point((SeqScale_x_2(scale, 3) + 2), (SeqScale_y_2(scale, 0) + 12)), undefined, SeqColor_bad(), 12, true);
}));
let $__builder1$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 3, false), (($k2) => $k2), ((index$2) => {
let $__builder0$3 = rt.v.flex(rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(PolSketchVisual_names(), index$2)), rt.appFont(14, "bold")), rt.color.ink), 1), 0.8);
let $__builder1 = PolSketchVisual_choiceButton(self, index$2, 1, rt.text("darüber", "above"));
let $__builder2 = PolSketchVisual_choiceButton(self, index$2, (-1), rt.text("darunter", "below"));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
})), undefined, undefined, Infinity);
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder2$2;
if (solved) {
let $__builder3 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle Vorzeichen stimmen. Mit Pol, Nullstelle und y = 2 bleibt dem Graphen kaum ein anderer Weg.", "All signs are right. With the pole, the zero and y = 2 the graph has hardly any other way to go."));
let $__builder4 = $__builder3;
$__builder2$2 = rt.v.either(0, rt.v.either(0, $__builder4));
} else { let $c3, miss$2; if (complete && ($c3 = miss, true) && $c3 != null && (miss$2 = $c3, true)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Der Bereich ") + rt.seq.at(PolSketchVisual_names(), miss$2) + (" stimmt noch nicht. Setze ") + rt.seq.at(PolSketchVisual_tests(), miss$2) + (" in 2(x − 1) : (x + 2) ein.")), ("" + ("The region ") + rt.seq.at(PolSketchVisual_names(), miss$2) + (" is not right yet. Put ") + rt.seq.at(PolSketchVisual_tests(), miss$2) + (" into 2(x − 1) : (x + 2)."))));
let $__builder6 = $__builder5;
$__builder2$2 = rt.v.either(0, rt.v.either(1, $__builder6));
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Setze in jedem Bereich eine Testzahl ein, zum Beispiel −3, 0 und 2.", "Try one test number in each region, for example −3, 0 and 2."));
let $__builder8 = $__builder7;
$__builder2$2 = rt.v.either(1, $__builder8);
} }
return rt.v.block($__builder0, $__builder1$2, $__builder2$2);
})), "success", solved, ((_u, done) => done));
return $__builder0$5;
}
export function PolSketchVisual_choiceButton(self, index, sign, title) {
let active = (rt.seq.at(self.signs, index) === sign);
return rt.v.a11yTraits(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => self.signs = rt.setAt(self.signs, index, sign)))), (() => {
let $__builder0 = rt.v.background(rt.v.flex(rt.v.color(rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(title), rt.appFont(14, "bold")), 1), 0.7), (active ? rt.color.navy : rt.color.ink)), undefined, undefined, Infinity, 40), rt.v.fill(rt.v.rounded(12), (active ? rt.color.brandYellow : rt.color.background)));
return $__builder0;
})), ((rt.seq.at(PolSketchVisual_names(), index) + ", ") + title)), (active ? "selected" : []));
}
