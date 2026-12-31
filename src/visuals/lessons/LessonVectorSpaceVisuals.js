// Erzeugt mit `npm run port-visuals` aus LessonVectorSpaceVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const VspVector = rt.struct("VspVector", 'plain', [{ n: "x" }, { n: "y" }]);
export function VspVector_$17(a, b) {
return VspVector((a.x + b.x), (a.y + b.y));
}
export function VspVector_$16(t, a) {
return VspVector((t * a.x), (t * a.y));
}
export function VspVector_text(self) {
let whole = ((self.x === rt.round(self.x)) && (self.y === rt.round(self.y)));
let separator = ((whole || rt.eq(rt.lang(), "english")) ? ", " : "; ");
return (((("(" + rt.seqNumber(self.x)) + separator.replaceAll(" ", " ")) + rt.seqNumber(self.y)) + ")");
}
export function VspVector_isClose(self, other) {
return ((Math.abs((self.x - other.x)) < 1e-6) && (Math.abs((self.y - other.y)) < 1e-6));
}
export const VspPlane = rt.struct("VspPlane", 'plain', [{ n: "x" }, { n: "y" }, { n: "size" }]);
export function VspPlane_unit(self) {
return Math.min((self.size.width / (self.x.upperBound - self.x.lowerBound)), (self.size.height / (self.y.upperBound - self.y.lowerBound)));
}
export function VspPlane_point(self, v) {
let midX = ((self.x.lowerBound + self.x.upperBound) / 2);
let midY = ((self.y.lowerBound + self.y.upperBound) / 2);
return rt.point(((self.size.width / 2) + (VspPlane_unit(self) * (v.x - midX))), ((self.size.height / 2) - (VspPlane_unit(self) * (v.y - midY))));
}
export function Ctx_vspAxes(self, plane, xLabels, yLabels) {
let origin = VspPlane_point(plane, VspVector(0, 0));
let gray = rt.color.tertiary;
Ctx_seqLine(self, rt.point(0, origin.y), rt.point(plane.size.width, origin.y), rt.alpha(gray, 0.7), 1.5);
Ctx_seqLine(self, rt.point(origin.x, 0), rt.point(origin.x, plane.size.height), rt.alpha(gray, 0.7), 1.5);
$L1: for (const n of rt.iter(xLabels)) {

let p = VspPlane_point(plane, VspVector(n, 0));
Ctx_seqLine(self, rt.point(p.x, (p.y - 3)), rt.point(p.x, (p.y + 3)), gray, 1.5);
Ctx_seqLabel(self, rt.seqNumber(n), rt.point(p.x, (p.y + 12)));
}
$L2: for (const n$2 of rt.iter(yLabels)) {

let p$2 = VspPlane_point(plane, VspVector(0, n$2));
Ctx_seqLine(self, rt.point((p$2.x - 3), p$2.y), rt.point((p$2.x + 3), p$2.y), gray, 1.5);
Ctx_seqLabel(self, rt.seqNumber(n$2), rt.point((p$2.x - 8), p$2.y), rt.unit.trailing);
}
}
export function Ctx_vspArrow(self, a, b, color, width = 3.5, dashed = false) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 1))) {
return Ctx_seqDot(self, a, color, width);
}
let ux = (dx / length); let uy = (dy / length);
let head = Math.min((length * 0.6), (7 + (width * 1.6))); let half = (head * 0.55);
let base = rt.point((b.x - (ux * head)), (b.y - (uy * head)));
Ctx_seqLine(self, a, base, color, width, dashed);
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, b));
(tip = rt.paths.line(tip, rt.point((base.x - (uy * half)), (base.y + (ux * half)))));
(tip = rt.paths.line(tip, rt.point((base.x + (uy * half)), (base.y - (ux * half)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export const VspKey = rt.struct("VspKey", 'view', [{ n: "color" }, { n: "text" }], { body: (self) => VspKey_body(self) });
export function VspKey_body(self) {
let $__builder0$2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), self.color), 10, 10);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.text), rt.appFont(14, "semibold")), rt.color.ink), 1), 0.8);
return rt.v.block($__builder0, $__builder1);
}));
return $__builder0$2;
}
export const VspPixel = rt.struct("VspPixel", 'plain', [{ n: "parts" }]);
export function VspPixel_$17(a, b) {
return VspPixel(rt.seq.map(rt.seq.zip(a.parts, b), (($0, $1) => ($0 + $1))));
}
export function VspPixel_shown(self) {
return VspPixel(rt.seq.map(self.parts, (($0) => Math.min(255, Math.max(0, $0)))));
}
export function VspPixel_color(self) {
let c = VspPixel_shown(self).parts;
return rt.rgb((rt.seq.at(c, 0) / 255), (rt.seq.at(c, 1) / 255), (rt.seq.at(c, 2) / 255));
}
export const VspFilterVisual = rt.struct("VspFilterVisual", 'view', [{ n: "step", w: 'State', d: () => 0 }], { body: (self) => VspFilterVisual_body(self) });
export const VspFilterVisual_warm = rt.lazy(() => [40, 10, (-40)]);
export function VspFilterVisual_pixels(self) {
return [[rt.text("Himmel", "Sky"), VspPixel([120, 180, 235])], [rt.text("Mauer", "Wall"), VspPixel([150, 90, 70])], [rt.text("Blume", "Flower"), VspPixel([240, 200, 30])]];
}
export function VspFilterVisual_now(self, start) {
if ((self.step === 0)) {
return start;
}
let warmed = VspPixel_shown(VspPixel_$17(start, VspFilterVisual_warm()));
return ((self.step === 1) ? warmed : VspPixel_shown(VspPixel_$17(warmed, rt.seq.map(VspFilterVisual_warm(), (($0) => (-$0))))));
}
export function VspFilterVisual_isOff(self, start, index) {
if ((self.step === 0)) {
return false;
}
if ((self.step === 1)) {
return !rt.eq(rt.seq.at(VspPixel_$17(start, VspFilterVisual_warm()).parts, index), rt.seq.at(VspFilterVisual_now(self, start).parts, index));
}
return !rt.eq(rt.seq.at(VspFilterVisual_now(self, start).parts, index), rt.seq.at(start.parts, index));
}
export function VspFilterVisual_body(self) {
let $__builder0$6 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(150, rt.text("Links das Original, rechts das Foto nach den Filtern", "Original on the left, photo after the filters on the right"), ((context, size) => {
let half = ((size.width - 6) / 2);
VspFilterVisual_scene(self, context, rt.rect(0, 0, half, size.height), rt.seq.map(VspFilterVisual_pixels(self), (() => { let $kp$ = (($k1) => VspPixel_color($k1[1])); return (($0) => rt.kp($kp$, $0)); })()));
VspFilterVisual_scene(self, context, rt.rect((half + 6), 0, half, size.height), rt.seq.map(VspFilterVisual_pixels(self), (($0$2) => VspPixel_color(VspFilterVisual_now(self, $0$2[1])))));
}));
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.flex(rt.v.text(rt.text("Original", "Original")), undefined, undefined, Infinity);
let $__builder1 = rt.v.flex(rt.v.text(rt.seq.at([rt.text("noch kein Filter", "no filter yet"), rt.text("wärmer", "warmer"), rt.text("wärmer, dann kälter", "warmer, then cooler")], self.step)), undefined, undefined, Infinity);
return rt.v.block($__builder0$2, $__builder1);
})), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder2 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$4 = rt.v.each(rt.seq.indices(VspFilterVisual_pixels(self)), (($k2) => $k2), ((index) => {
let $__builder0$3 = VspFilterVisual_row(self, index);
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqButton(((self.step === 0) ? rt.text("Filter „wärmer“", "Filter “warmer”") : rt.text("Filter „kälter“", "Filter “cooler”")), ((self.step === 0) ? "sun.max.fill" : "snowflake"), (self.step < 2), (() => self.step = Math.min(2, (self.step + 1))));
let $__builder1$3 = null;
if ((self.step > 0)) {
let $__builder2$2 = SeqResetButton((() => self.step = 0));
let $__builder3 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$5, $__builder1$3);
}));
let $__builder4 = SeqStatus(((self.step === 2) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), rt.seq.at([rt.text("„Wärmer“ addiert (40, 10, −40), „kälter“ zieht genau das wieder ab. Tippe auf den ersten Filter.", "“Warmer” adds (40, 10, −40), “cooler” subtracts exactly that. Tap the first filter."), rt.text("Bei der Blume passen zwei Werte nicht mehr auf den Bildschirm: 280 wird zu 255, und −10 wird zu 0.", "For the flower two values no longer fit the screen: 280 becomes 255, and −10 becomes 0."), rt.text("Himmel und Mauer sind wieder wie vorher. Die Blume hat jetzt 215 statt 240 Rot und 40 statt 30 Blau.", "Sky and wall are back to normal. The flower now has 215 instead of 240 red and 40 instead of 30 blue.")], self.step));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3$2, $__builder4);
})), "light", self.step);
return $__builder0$6;
}
export function VspFilterVisual_row(self, index) {
let pixel = rt.seq.at(VspFilterVisual_pixels(self), index); let after = VspFilterVisual_now(self, pixel[1]);
return rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(pixel[0]), rt.appFont(14, "semibold")), rt.color.ink), 58, undefined, rt.al.leading);
let $__builder1 = VspFilterVisual_swatch(self, VspPixel_color(pixel[1]));
let $__builder2 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((k) => {
let $__builder0$2 = VspFilterVisual_number(self, rt.seq.at(pixel[1].parts, k), false);
return $__builder0$2;
}));
let $__builder3 = rt.v.color(rt.v.font(rt.v.icon("arrow.right"), rt.systemFont(11, "bold")), rt.color.tertiary);
let $__builder4 = VspFilterVisual_swatch(self, VspPixel_color(after));
let $__builder5 = rt.v.each(new rt.Range(0, 3, false), (($k2) => $k2), ((k$2) => {
let $__builder0$3 = VspFilterVisual_number(self, rt.seq.at(after.parts, k$2), VspFilterVisual_isOff(self, pixel[1], k$2));
return $__builder0$3;
}));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "combine");
}
export function VspFilterVisual_swatch(self, color) {
return rt.v.frame(rt.v.overlay(rt.v.fill(rt.v.rounded(5), color), rt.v.stroke(rt.v.rounded(5), rt.color.border)), 18, 22);
}
export function VspFilterVisual_number(self, value, off) {
return rt.v.flex(rt.v.fixed(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value, 0)), rt.appFont(13, (off ? "bold" : "medium")))), (off ? SeqColor_bad() : rt.color.ink)), 1)), undefined, undefined, Infinity);
}
export function VspFilterVisual_scene(self, context, r, colors) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), r), rt.seq.at(colors, 0));
let wall = rt.rect(r.x, (r.y + (r.height * 0.66)), r.width, (r.height * 0.34));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), wall), rt.seq.at(colors, 1));
$L1: for (const line of rt.iter(new rt.Range(1, 2, true))) {

let y = (wall.y + ((wall.height * line) / 3));
Ctx_seqLine(context, rt.point(r.x, y), rt.point(((r) => r.x + r.width)(r), y), rt.alpha(rt.color.black, 0.18), 1.5);
}
let center = rt.point(((r) => r.x + r.width / 2)(r), (r.y + (r.height * 0.42)));
Ctx_seqLine(context, center, rt.point(((r) => r.x + r.width / 2)(r), ((r) => r.y + r.height)(r)), rt.rgb(0.2, 0.45, 0.2), 5);
$L2: for (const k of rt.iter(new rt.Range(0, 12, false))) {

let angle = ((k * Math.PI) / 6);
let c = rt.point((center.x + (30 * Math.cos(angle))), (center.y + (30 * Math.sin(angle))));
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((c.x - 12), (c.y - 12), 24, 24)), rt.seq.at(colors, 2));
}
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - 20), (center.y - 20), 40, 40)), rt.rgb(0.3, 0.18, 0.1));
}
export const VspArrowsVisual = rt.struct("VspArrowsVisual", 'view', [{ n: "wx", w: 'State', d: () => 0.0 }, { n: "wy", w: 'State', d: () => 1.0 }, { n: "flag", w: 'State', d: () => 0 }, { n: "order", w: 'State', d: () => 0 }], { body: (self) => VspArrowsVisual_body(self) });
export const VspArrowsVisual_v = rt.lazy(() => VspVector(2, 1));
export const VspArrowsVisual_flags = rt.lazy(() => [VspVector(3, 3), VspVector((-1), 3)]);
export function VspArrowsVisual_body(self) {
let v = VspArrowsVisual_v(); let w = VspVector(self.wx, self.wy); let sum = VspVector_$17(v, w); let goal = rt.seq.at(VspArrowsVisual_flags(), self.flag);
let hit = VspVector_isClose(sum, goal);
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("erst v, dann w", "first v, then w"), rt.text("erst w, dann v", "first w, then v")], rt.binding(self, "order"));
let $__builder1 = SeqPlot(245, rt.text(("" + ("Pfeile v und w aneinandergehängt, Summe ") + VspVector_text(sum) + (", Fahne bei ") + VspVector_text(goal)), ("" + ("Arrows v and w placed tip to tail, sum ") + VspVector_text(sum) + (", flag at ") + VspVector_text(goal))), ((context, size) => {
let plane = VspPlane(new rt.Range((-4.7), 4.7, true), new rt.Range((-2.5), 4.6, true), size);
Ctx_vspAxes(context, plane, [(-4), (-2), 2, 4], [2, 4]);
let zero = VspPlane_point(plane, VspVector(0, 0)); let end = VspPlane_point(plane, sum); let pole = VspPlane_point(plane, goal);
Ctx_seqLine(context, pole, rt.point(pole.x, (pole.y - 30)), SeqColor_good(), 3);
let cloth = rt.paths.empty();
(cloth = rt.paths.lines(cloth, [rt.point(pole.x, (pole.y - 30)), rt.point((pole.x + 17), (pole.y - 23)), rt.point(pole.x, (pole.y - 16))]));
rt.ctx.fill(context, cloth, SeqColor_good());
Ctx_seqDot(context, pole, SeqColor_good(), 4);
let other = VspPlane_point(plane, ((self.order === 0) ? w : v));
Ctx_seqLine(context, zero, other, rt.alpha(rt.color.tertiary, 0.7), 2, true);
Ctx_seqLine(context, other, end, rt.alpha(rt.color.tertiary, 0.7), 2, true);
Ctx_vspArrow(context, zero, end, (hit ? SeqColor_good() : rt.color.secondary), 2.5);
let middle = VspPlane_point(plane, ((self.order === 0) ? v : w));
Ctx_vspArrow(context, zero, middle, ((self.order === 0) ? SeqColor_point() : SeqColor_marker()), 4.5);
Ctx_vspArrow(context, middle, end, ((self.order === 0) ? SeqColor_marker() : SeqColor_point()), 4.5);
}));
let $__builder2$2 = rt.v.hstack(undefined, 14, (() => {
let $__builder0$2 = VspKey(SeqColor_point(), "v = (2, 1)");
let $__builder1$2 = VspKey(SeqColor_marker(), ("" + ("w = ") + VspVector_text(w)));
let $__builder2 = VspKey((hit ? SeqColor_good() : rt.color.secondary), ("" + ("v + w = ") + VspVector_text(sum)));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("w: nach rechts", "w: to the right"), rt.seqNumber(self.wx), rt.binding(self, "wx"), new rt.Range((-4), 2, true));
let $__builder4 = SeqSlider(rt.text("w: nach oben", "w: up"), rt.seqNumber(self.wy), rt.binding(self, "wy"), new rt.Range((-2), 3, true));
let $__builder5 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (hit ? rt.text(("" + ("Angekommen: (2, 1) + ") + VspVector_text(w) + (" = ") + VspVector_text(goal) + (". Tausche die Reihenfolge. Der Weg ist ein anderer, das Ziel bleibt.")), ("" + ("You made it: (2, 1) + ") + VspVector_text(w) + (" = ") + VspVector_text(goal) + (". Swap the order. The path changes, the destination stays."))) : rt.text(("" + ("Die Fahne steht bei ") + VspVector_text(goal) + (", du bist bei ") + VspVector_text(sum) + (". Was fehlt noch?")), ("" + ("The flag is at ") + VspVector_text(goal) + (", you are at ") + VspVector_text(sum) + (". What is missing?")))));
let $__builder6 = null;
if (hit) {
let $__builder7 = SeqButton(((self.flag === 0) ? rt.text("Nächste Fahne", "Next flag") : rt.text("Noch einmal", "Play again")), ((self.flag === 0) ? "flag.fill" : "arrow.counterclockwise"), undefined, (() => {
self.flag = (1 - self.flag);
self.wx = 0;
self.wy = 1;
}));
let $__builder8 = $__builder7;
$__builder6 = rt.v.maybe($__builder8);
} else {
$__builder6 = rt.v.maybe(null);
}
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "success", hit, ((_u, now) => now)), "selection", self.order);
return $__builder0$3;
}
export const VspBlendVisual = rt.struct("VspBlendVisual", 'view', [{ n: "t", w: 'State', d: () => 0.0 }], { body: (self) => VspBlendVisual_body(self) });
export const VspBlendVisual_a = rt.lazy(() => VspVector(1, 4));
export const VspBlendVisual_b = rt.lazy(() => VspVector(5, 2));
export const VspBlendVisual_yellow = rt.lazy(() => VspPixel([240, 200, 30]));
export const VspBlendVisual_blue = rt.lazy(() => VspPixel([40, 60, 160]));
export function VspBlendVisual_body(self) {
let s = (rt.round((self.t * 20)) / 20);
let point = VspVector((VspBlendVisual_a().x + (4 * s)), (VspBlendVisual_a().y - (2 * s)));
let mix = VspPixel(rt.seq.map(rt.seq.zip(VspBlendVisual_yellow().parts, VspBlendVisual_blue().parts), (($0, $1) => ($0 + (s * ($1 - $0))))));
let clipped = !rt.eq(mix, VspPixel_shown(mix));
let found = ((s === 0.5) || (s === 0.75));
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$3 = rt.v.hstack(undefined, 8, (() => {
let $__builder0 = VspBlendVisual_swatch(self, "A", VspBlendVisual_yellow(), 54);
let $__builder1$2 = rt.v.vstack(undefined, 4, (() => {
let $__builder0$2 = rt.v.overlay(rt.v.frame(rt.v.fill(rt.v.rounded(10), VspPixel_color(mix)), undefined, 44), rt.v.stroke(rt.v.rounded(10), (clipped ? SeqColor_bad() : rt.color.border), (clipped ? 3 : 1)));
let $__builder1 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((("(" + rt.seq.joined(rt.seq.map(mix.parts, (($0$2) => rt.seqNumber($0$2, 0))), ", ")) + ")")), rt.appFont(13, "semibold"))), (clipped ? SeqColor_bad() : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = VspBlendVisual_swatch(self, "B", VspBlendVisual_blue(), 54);
return rt.v.block($__builder0, $__builder1$2, $__builder2);
}));
let $__builder1$3 = SeqPlot(220, rt.text(("" + ("Punkt ") + VspVector_text(point) + (" auf der Geraden durch A und B")), ("" + ("Point ") + VspVector_text(point) + (" on the line through A and B"))), ((context, size) => {
let plane = VspPlane(new rt.Range((-1.6), 7.6, true), new rt.Range((-0.6), 5.6, true), size);
Ctx_vspAxes(context, plane, [2, 4, 6], [2, 4]);
let a = VspPlane_point(plane, VspBlendVisual_a()); let b = VspPlane_point(plane, VspBlendVisual_b()); let p = VspPlane_point(plane, point); let zero = VspPlane_point(plane, VspVector(0, 0));
Ctx_seqLine(context, VspPlane_point(plane, VspVector((-1.4), 5.2)), VspPlane_point(plane, VspVector(7.4, 0.8)), rt.alpha(rt.color.tertiary, 0.6), 2, true);
Ctx_vspArrow(context, zero, a, rt.color.tertiary, 2);
Ctx_vspArrow(context, a, p, SeqColor_point(), 4.5);
Ctx_seqDot(context, a, rt.color.ink, 5);
Ctx_seqDot(context, b, rt.color.ink, 5);
Ctx_seqDot(context, p, (found ? SeqColor_good() : SeqColor_marker()), 7, found);
Ctx_seqLabel(context, "A", rt.point((a.x + 4), (a.y - 17)), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, "B", rt.point((b.x + 4), (b.y - 17)), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, "a", rt.point((((zero.x + a.x) / 2) + 12), ((zero.y + a.y) / 2)), undefined, rt.color.secondary, 14, true);
}));
let $__builder2$2 = SeqSlider(rt.text("Anteil t des Weges", "Share t of the way"), ("t = " + rt.seqNumber(s, 2, true)), rt.binding(self, "t"), new rt.Range((-0.5), 1.5, true), 0.05);
let $__builder3 = SeqStatus((found ? SeqStatus_Mood.good : (clipped ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), VspBlendVisual_status(self, s, point, clipped));
return rt.v.block($__builder0$3, $__builder1$3, $__builder2$2, $__builder3);
})), "success", found, ((_u, now) => now));
return $__builder0$4;
}
export function VspBlendVisual_swatch(self, name, pixel, width) {
return rt.v.vstack(undefined, 4, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.rounded(10), VspPixel_color(pixel)), width, 44);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(name), rt.appFont(13, "bold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
}));
}
export function VspBlendVisual_status(self, s, p, clipped) {
if (clipped) {
return rt.text(("" + ("Der Punkt ") + VspVector_text(p) + (" läuft weiter auf der Geraden. Die Farbe hat Werte unter 0 oder über 255, die der Bildschirm nicht zeigen kann.")), ("" + ("The point ") + VspVector_text(p) + (" keeps moving along the line. The colour has values below 0 or above 255 that the screen cannot show.")));
}
$W2: { const $s1 = s;
if (rt.eq(0, $s1)) {
return rt.text("Du stehst bei A, und die Farbe ist reines A. Schiebe t nach rechts.", "You are at A, and the colour is pure A. Move t to the right.");
break $W2; }
if (rt.eq(0.5, $s1)) {
return rt.text(("" + ("Genau die Mitte: ") + VspVector_text(p) + (". Beide Farben sind zur Hälfte dabei.")), ("" + ("Exactly the midpoint: ") + VspVector_text(p) + (". Both colours contribute one half.")));
break $W2; }
if (rt.eq(0.75, $s1)) {
return rt.text(("" + ("Bei ") + VspVector_text(p) + (" hast du drei Viertel des Weges geschafft.")), ("" + ("At ") + VspVector_text(p) + (" you have covered three quarters of the way.")));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Du bist bei B angekommen. Was passiert, wenn du weitergehst?", "You have arrived at B. What happens if you keep going?");
break $W2; }
{
if ((s > 1)) {
return rt.text(("" + ("Du bist über B hinaus, bei ") + VspVector_text(p) + (". Schiebe weiter und beobachte die Farbe.")), ("" + ("You are past B, at ") + VspVector_text(p) + (". Keep going and watch the colour.")));
}
if ((s < 0)) {
return rt.text(("" + ("Du läufst in die Gegenrichtung und bist bei ") + VspVector_text(p) + "."), ("" + ("You are walking the opposite way and are at ") + VspVector_text(p) + "."));
}
return rt.text(("" + ("Du bist bei ") + VspVector_text(p) + (", das sind ") + rt.seqNumber((s * 100), 0) + (" % des Weges von A nach B.")), ("" + ("You are at ") + VspVector_text(p) + (", that is ") + rt.seqNumber((s * 100), 0) + (" % of the way from A to B.")));
break $W2; }
}
}
export const VspLineVisual = rt.struct("VspLineVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "l", w: 'State', d: () => 1.0 }, { n: "m", w: 'State', d: () => 0.5 }], { body: (self) => VspLineVisual_body(self) });
export const VspLineVisual_v = rt.lazy(() => VspVector(2, 1));
export function VspLineVisual_body(self) {
let shift = VspVector(0, ((self.choice === 0) ? 0 : 1));
let p = VspVector_$17(shift, VspVector_$16(self.l, VspLineVisual_v())); let q = VspVector_$17(shift, VspVector_$16(self.m, VspLineVisual_v())); let sum = VspVector_$17(p, q);
let stays = (self.choice === 0);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("durch 0", "through 0"), rt.text("neben 0", "beside 0")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(236, rt.text(("" + ("Gerade mit zwei Punkten ") + VspVector_text(p) + (" und ") + VspVector_text(q) + (" und ihrer Summe ") + VspVector_text(sum)), ("" + ("Line with two points ") + VspVector_text(p) + (" and ") + VspVector_text(q) + (" and their sum ") + VspVector_text(sum))), ((context, size) => {
let plane = VspPlane(new rt.Range((-6.8), 6.8, true), new rt.Range((-4), 5.8, true), size);
Ctx_vspAxes(context, plane, [(-6), (-4), (-2), 2, 4, 6], [(-2), 2, 4]);
let zero = VspPlane_point(plane, VspVector(0, 0));
Ctx_seqLine(context, VspPlane_point(plane, VspVector_$17(shift, VspVector_$16((-3.5), VspLineVisual_v()))), VspPlane_point(plane, VspVector_$17(shift, VspVector_$16(3.5, VspLineVisual_v()))), rt.alpha(SeqColor_point(), 0.35), 7);
Ctx_seqLine(context, VspPlane_point(plane, p), VspPlane_point(plane, sum), rt.alpha(rt.color.tertiary, 0.8), 1.5, true);
Ctx_seqLine(context, VspPlane_point(plane, q), VspPlane_point(plane, sum), rt.alpha(rt.color.tertiary, 0.8), 1.5, true);
Ctx_vspArrow(context, zero, VspPlane_point(plane, sum), (stays ? SeqColor_good() : SeqColor_bad()), 3);
Ctx_vspArrow(context, zero, VspPlane_point(plane, p), SeqColor_point(), 5.5);
Ctx_vspArrow(context, zero, VspPlane_point(plane, q), SeqColor_marker(), 2.5);
Ctx_seqDot(context, VspPlane_point(plane, sum), (stays ? SeqColor_good() : SeqColor_bad()), 6);
}));
let $__builder2$2 = rt.v.hstack(undefined, 12, (() => {
let $__builder0$2 = VspKey(SeqColor_point(), VspVector_text(p));
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.label("+"), rt.appFont(15, "bold")), rt.color.secondary);
let $__builder2 = VspKey(SeqColor_marker(), VspVector_text(q));
let $__builder3 = rt.v.color(rt.v.font(rt.v.label("="), rt.appFont(15, "bold")), rt.color.secondary);
let $__builder4 = VspKey((stays ? SeqColor_good() : SeqColor_bad()), VspVector_text(sum));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3, $__builder4);
}));
let $__builder3$2 = SeqSlider(rt.text("Erster Punkt, λ", "First point, λ"), ("λ = " + rt.seqNumber(self.l, 1)), rt.binding(self, "l"), new rt.Range((-1.5), 1.5, true), 0.5);
let $__builder4$2 = SeqSlider(rt.text("Zweiter Punkt, μ", "Second point, μ"), ("μ = " + rt.seqNumber(self.m, 1)), rt.binding(self, "m"), new rt.Range((-1.5), 1.5, true), 0.5);
let $__builder5 = SeqStatus((stays ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (stays ? rt.text(("" + ("Die Summe ist ") + rt.seqNumber((self.l + self.m), 1) + (" · v und liegt wieder auf der Geraden. Findest du ein Paar, bei dem das nicht klappt?")), ("" + ("The sum is ") + rt.seqNumber((self.l + self.m), 1) + (" · v and lies on the line again. Can you find a pair where this fails?"))) : rt.text("Die Summe liegt nicht auf der Geraden. Suche ein Paar, bei dem sie wieder darauf landet.", "The sum is not on the line. Look for a pair where it lands on the line again.")));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder4$2, $__builder5);
})), "selection", self.choice);
return $__builder0$3;
}
export const VspPlacesVisual = rt.struct("VspPlacesVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "place", w: 'State', d: () => 1.0 }], { body: (self) => VspPlacesVisual_body(self) });
export const VspPlacesVisual_Item = rt.struct("VspPlacesVisual_Item", 'plain', [{ n: "title" }, { n: "names" }, { n: "range" }, { n: "step" }, { n: "y" }, { n: "ticks" }, { n: "f" }, { n: "g" }]);
export function VspPlacesVisual_items(self) {
let x = [3, (-1), 2, 1]; let y = [(-2), 1, 2, (-3)];
return [VspPlacesVisual_Item(rt.text("Liste", "List"), ["x", "y"], new rt.Range(1, 4, true), 1, new rt.Range((-3.6), 4.6, true), [(-2), 0, 2, 4], (($0) => rt.seq.at(x, (Math.trunc($0) - 1))), (($0$2) => rt.seq.at(y, (Math.trunc($0$2) - 1)))), VspPlacesVisual_Item(rt.text("Folge", "Sequence"), ["a", "b"], new rt.Range(1, 8, true), 1, new rt.Range((-1.25), 1.25, true), [(-1), 0, 1], (($0$3) => (1 / $0$3)), (($0$4) => ((((Math.trunc($0$4) % 2) === 0) ? 1 : (-1)) / $0$4))), VspPlacesVisual_Item(rt.text("Funktion", "Function"), ["f", "g"], new rt.Range(0, 2, true), 0.05, new rt.Range((-3.6), 4.4, true), [(-2), 0, 2, 4], (($0$5) => ($0$5 * $0$5)), (($0$6) => (1 - (2 * $0$6))))];
}
export function VspPlacesVisual_body(self) {
let item = rt.seq.at(VspPlacesVisual_items(self), self.choice);
let inside = Math.min(Math.max(self.place, item.range.lowerBound), item.range.upperBound);
let s = ((self.choice === 2) ? (rt.round((inside * 20)) / 20) : rt.round(inside));
let a = item.f(s); let b = item.g(s); let sum = (a + b);
let cancels = (Math.abs(sum) < 1e-9);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(VspPlacesVisual_items(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.place = rt.seq.at(VspPlacesVisual_items(self), $0$2).range.lowerBound;
}) }));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Zwei Vektoren und ihre Summe bis zur Stelle ") + rt.seqNumber(s)), ("" + ("Two vectors and their sum up to place ") + rt.seqNumber(s))), ((context, size) => VspPlacesVisual_draw(self, context, size, item, s)));
let $__builder2$2 = rt.v.hstack(undefined, 16, (() => {
let $__builder0$2 = VspKey(SeqColor_point(), item.names[0]);
let $__builder1$2 = VspKey(SeqColor_marker(), item.names[1]);
let $__builder2 = VspKey(SeqColor_good(), ((item.names[0] + " + ") + item.names[1]));
let $__builder3 = rt.v.spacer(0);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
}));
let $__builder3$2 = SeqSlider(rt.text("Stelle", "Place"), ((self.choice === 2) ? ("x = " + rt.seqNumber(s, 2, true)) : ("" + rt.int(Math.trunc(s)))), rt.binding(self, "place"), item.range, item.step);
let $__builder4 = SeqStatus((cancels ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((VspPlacesVisual_equation(self, a, b, sum) + " ") + VspPlacesVisual_comment(self, s, cancels)));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder4);
})), "success", cancels, ((_u, now) => now));
return $__builder0$3;
}
export function VspPlacesVisual_equation(self, a, b, sum) {
let second = ((b < 0) ? (("(" + rt.seqNumber(b)) + ")") : rt.seqNumber(b));
let exact = rt.seq.every([a, b, sum], (($0) => (Math.abs((($0 * 100) - rt.round(($0 * 100)))) < 1e-6)));
return (((((rt.seqNumber(a) + " + ") + second) + ((exact || (Math.abs(sum) < 1e-9)) ? " = " : " ≈ ")) + rt.seqNumber(sum)) + ".");
}
export function VspPlacesVisual_comment(self, s, cancels) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return (cancels ? rt.text("An der zweiten Stelle heben sich die Werte auf.", "At the second place the values cancel.") : rt.text(("" + ("Das ist der Eintrag ") + rt.int(Math.trunc(s)) + (" der Summe. Eine Liste hat hier vier Stellen.")), ("" + ("This is entry ") + rt.int(Math.trunc(s)) + (" of the sum. This list has four places."))));
break $W2; }
if (rt.eq(1, $s1)) {
return (cancels ? rt.text("An jeder ungeraden Stelle heben sich die Werte auf.", "At every odd place the values cancel.") : rt.text("An den geraden Stellen verdoppelt sich der Wert. Eine Folge hat unendlich viele Stellen.", "At the even places the value doubles. A sequence has infinitely many places."));
break $W2; }
{
return (cancels ? rt.text("Nur bei x = 1 heben sich die beiden Funktionen auf.", "Only at x = 1 do the two functions cancel.") : rt.text("Das ist der Wert der Summe an dieser einen Stelle. Zusammen bilden alle Werte die grüne Kurve.", "This is the value of the sum at this one place. All values together form the green curve."));
break $W2; }
}
}
export function VspPlacesVisual_draw(self, context, size, item, s) {
let pad = ((self.choice === 2) ? 0.08 : 0.5);
let scale = SeqScale(new rt.Range((item.range.lowerBound - pad), (item.range.upperBound + pad), true), item.y, size);
Ctx_seqAxes(context, scale, ((self.choice === 2) ? [0, 1, 2] : [...rt.iter(new rt.Range(1, Math.trunc(item.range.upperBound), true))]), item.ticks);
let zero = SeqScale_y_2(scale, 0);
Ctx_seqLine(context, rt.point(scale.left, zero), rt.point((size.width - 8), zero), rt.color.tertiary, 1.5);
let a = item.f(s); let b = item.g(s);
if ((self.choice === 2)) {
let xs = rt.seq.map(rt.seq.stride(0.0, 2.0001, 0.05, true), (($0) => $0));
$L2: for (const $i1 of rt.iter([[item.f, SeqColor_point()], [item.g, SeqColor_marker()]])) {
if (!(true)) continue; let function$ = $i1[0]; let color = $i1[1];
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(xs, (($0$2) => SeqScale_point(scale, $0$2, function$($0$2))))));
rt.ctx.stroke(context, curve, color, 3);
}
let total = rt.paths.empty();
(total = rt.paths.lines(total, rt.seq.map(rt.seq.filter(xs, (($0$3) => ($0$3 <= (s + 1e-9)))), (($0$4) => SeqScale_point(scale, $0$4, (item.f($0$4) + item.g($0$4)))))));
rt.ctx.stroke(context, total, SeqColor_good(), 4);
} else {
$L3: for (const k of rt.iter(new rt.Range(1, Math.trunc(item.range.upperBound), true))) {

let n = k; let active = (n === s);
let x = SeqScale_x_2(scale, n); let gap = (active ? 5 : 7);
Ctx_seqDot(context, rt.point((x - gap), SeqScale_y_2(scale, item.f(n))), rt.alpha(SeqColor_point(), (active ? 1 : 0.55)), 4);
Ctx_seqDot(context, rt.point((x + gap), SeqScale_y_2(scale, item.g(n))), rt.alpha(SeqColor_marker(), (active ? 1 : 0.7)), 4);
if ((n < s)) {
Ctx_seqDot(context, SeqScale_point(scale, n, (item.f(n) + item.g(n))), SeqColor_good(), 5);
}
}
}
let x$2 = SeqScale_x_2(scale, s);
Ctx_vspArrow(context, rt.point((x$2 - 5), zero), rt.point((x$2 - 5), SeqScale_y_2(scale, a)), SeqColor_point(), 4);
Ctx_vspArrow(context, rt.point((x$2 + 5), SeqScale_y_2(scale, a)), rt.point((x$2 + 5), SeqScale_y_2(scale, (a + b))), SeqColor_marker(), 4);
Ctx_seqDot(context, SeqScale_point(scale, s, (a + b)), SeqColor_good(), 6, true);
}
export const VspClipVisual = rt.struct("VspClipVisual", 'view', [{ n: "red", w: 'State', d: () => 100.0 }, { n: "mode", w: 'State', d: () => 0 }], { body: (self) => VspClipVisual_body(self) });
export function VspClipVisual_body(self) {
let peak = ((self.mode === 0) ? Math.min(255, (self.red + 40)) : (self.red + 40));
let back = (peak - 40);
let same = (back === self.red);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Wann wird abgeschnitten?", "When are values cut off?")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips([rt.text("nach jedem Filter", "after each filter"), rt.text("erst am Schluss", "only at the end")], rt.binding(self, "mode"));
let $__builder2 = SeqPlot(236, rt.text(("" + ("Rotwert ") + rt.int(Math.trunc(self.red)) + (": einzeln angewendet ") + rt.int(Math.trunc(back)) + (", zusammengefasst ") + rt.int(Math.trunc(self.red))), ("" + ("Red value ") + rt.int(Math.trunc(self.red)) + (": one by one ") + rt.int(Math.trunc(back)) + (", combined ") + rt.int(Math.trunc(self.red)))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 300, true), new rt.Range(0, 1, true), size, 16);
let wall = SeqScale_x_2(scale, 255);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(wall, 0, (size.width - wall), size.height)), rt.alpha(SeqColor_bad(), 0.12));
Ctx_seqLine(context, rt.point(wall, 0), rt.point(wall, size.height), SeqColor_bad(), 2.5, (self.mode === 1));
Ctx_seqLabel(context, rt.text("einzeln nacheinander", "one after the other"), rt.point(14, 15), rt.unit.leading, rt.color.ink, 13, true);
Ctx_seqLabel(context, rt.text("erst die Filter zusammenfassen", "combine the filters first"), rt.point(14, 143), rt.unit.leading, rt.color.ink, 13, true);
$L1: for (const y of rt.iter([82, 185])) {

Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 0), y), rt.point((size.width - 8), y), rt.color.tertiary, 2);
$L2: for (const tick of rt.iter([0, 100, 200])) {

Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, tick), (y - 4)), rt.point(SeqScale_x_2(scale, tick), (y + 4)), rt.color.tertiary, 2);
}
}
$L3: for (const tick$2 of rt.iter([0, 100, 200])) {

Ctx_seqLabel(context, ("" + rt.int(tick$2)), rt.point(SeqScale_x_2(scale, tick$2), (size.height - 10)));
}
Ctx_seqLabel(context, "255", rt.point((wall + 6), (size.height - 10)), rt.unit.leading, SeqColor_bad(), 13, true);
let first = rt.point(SeqScale_x_2(scale, self.red), 82); let top = rt.point(SeqScale_x_2(scale, peak), 82); let last = rt.point(SeqScale_x_2(scale, back), 82);
VspClipVisual_hop(self, context, first, top, true, SeqColor_marker());
VspClipVisual_hop(self, context, top, last, false, rt.color.secondary);
let near = (self.red > 180);
Ctx_seqLabel(context, "+40", (near ? rt.point((first.x - 8), 60) : rt.point(((first.x + top.x) / 2), 46)), (near ? rt.unit.trailing : rt.unit.center), rt.color.ink, 13, true);
Ctx_seqLabel(context, "−40", (near ? rt.point((last.x - 8), 106) : rt.point(((last.x + top.x) / 2), 120)), (near ? rt.unit.trailing : rt.unit.center), rt.color.ink, 13, true);
Ctx_seqDot(context, first, SeqColor_point(), 5.5);
Ctx_seqDot(context, last, (same ? SeqColor_good() : SeqColor_bad()), 5.5, true);
Ctx_seqDot(context, rt.point(SeqScale_x_2(scale, self.red), 185), SeqColor_good(), 5.5, true);
}));
let $__builder3 = rt.v.vstack(0, 6, (() => {
let $__builder0$2 = VspClipVisual_line(self, ((self.mode === 0) ? "(r ⊕ 40) ⊕ (−40)" : "(r + 40) + (−40)"), back, (same ? SeqColor_good() : SeqColor_bad()));
let $__builder1$2 = VspClipVisual_line(self, ((self.mode === 0) ? "r ⊕ (40 ⊕ (−40))" : "r + (40 + (−40))"), self.red, SeqColor_good());
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = SeqSlider(rt.text("Rotwert r", "Red value r"), ("" + ("r = ") + rt.int(Math.trunc(self.red))), rt.binding(self, "red"), new rt.Range(0, 255, true), 5);
let $__builder5 = SeqStatus(((!same) ? SeqStatus_Mood.bad : (((self.mode === 1) && (self.red > 215)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), VspClipVisual_status(self, same));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "warning", same, ((_u, now) => (!now)));
return $__builder0$3;
}
export function VspClipVisual_status(self, same) {
if ((!same)) {
return rt.text(("" + ("r + 40 = ") + rt.int((Math.trunc(self.red) + 40)) + (" wird bei 255 abgeschnitten. Danach bleiben 215, zusammengefasst wären es ") + rt.int(Math.trunc(self.red)) + (". Die Klammern machen einen Unterschied.")), ("" + ("r + 40 = ") + rt.int((Math.trunc(self.red) + 40)) + (" is cut off at 255. Then 215 remains, combined it would be ") + rt.int(Math.trunc(self.red)) + (". The brackets make a difference.")));
}
if ((self.mode === 1)) {
return ((self.red > 215) ? rt.text(("" + ("Der Wert darf zwischendurch bis ") + rt.int((Math.trunc(self.red) + 40)) + (" steigen, also über 255 hinaus. Dann kommt er heil zurück.")), ("" + ("In between the value may rise to ") + rt.int((Math.trunc(self.red) + 40)) + (", beyond 255. Then it comes back intact."))) : rt.text("Hier stößt nichts an. Schiebe r über 215 und vergleiche mit der anderen Einstellung.", "Nothing hits the wall here. Move r above 215 and compare with the other setting."));
}
return ((self.red === 215) ? rt.text("Gerade noch: 215 + 40 = 255. Ab 216 geht es schief.", "Just barely: 215 + 40 = 255. From 216 on it goes wrong.") : rt.text(("" + ("Beide Wege führen zurück zu ") + rt.int(Math.trunc(self.red)) + (". Schiebe r weiter nach rechts.")), ("" + ("Both ways lead back to ") + rt.int(Math.trunc(self.red)) + (". Move r further to the right."))));
}
export function VspClipVisual_line(self, term, value, color) {
return rt.v.a11yChildren(rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(term), rt.appFont(15, "semibold")), rt.color.ink);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.label(("" + ("= ") + rt.int(Math.trunc(value)))), rt.appFont(17, "bold"))), color);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
}
export function VspClipVisual_hop(self, context, a, b, up, color) {
if (!((Math.abs((a.x - b.x)) > 1))) {
return;
}
let lift = (up ? (-46) : 46);
let control = rt.point(((a.x + b.x) / 2), (a.y + lift));
let arc = rt.paths.empty();
(arc = rt.paths.move(arc, a));
(arc = rt.paths.quad(arc, b, control));
rt.ctx.stroke(context, arc, color, rt.strokeStyle(3.5, "round"));
}
export const VspLampsVisual = rt.struct("VspLampsVisual", 'view', [{ n: "pressed", w: 'State', d: () => [] }], { body: (self) => VspLampsVisual_body(self) });
export const VspLampsVisual_vectors = rt.lazy(() => [[1, 1, 0, 0], [0, 1, 1, 0], [0, 0, 1, 1]]);
export const VspLampsVisual_goal = rt.lazy(() => [1, 0, 0, 1]);
export function VspLampsVisual_body(self) {
let lamps = rt.seq.map(new rt.Range(0, 4, false), ((k) => (rt.seq.reduce(self.pressed, 0, (($0, $1) => ($0 + rt.seq.at(rt.seq.at(VspLampsVisual_vectors(), $1), k)))) % 2)));
let done = rt.eq(lamps, VspLampsVisual_goal());
let $__builder0$9 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0$4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((k$2) => {
let $__builder0$2 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.vstack(undefined, 6, (() => {
let $__builder0 = rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.icon(((rt.seq.at(lamps, k$2) === 1) ? "lightbulb.fill" : "lightbulb")), rt.systemFont(30, "semibold")), ((rt.seq.at(lamps, k$2) === 1) ? rt.color.navy : rt.color.tertiary)), undefined, undefined, Infinity, 64), rt.v.fill(rt.v.rounded(14), ((rt.seq.at(lamps, k$2) === 1) ? SeqColor_marker() : rt.color.headerTint)));
let $__builder1 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(rt.seq.at(lamps, k$2)))), rt.appFont(18, "bold")), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
})), "ignore"), rt.text(("" + ("Lampe ") + rt.int((k$2 + 1)) + (" ") + ((rt.seq.at(lamps, k$2) === 1) ? "an" : "aus")), ("" + ("Lamp ") + rt.int((k$2 + 1)) + (" ") + ((rt.seq.at(lamps, k$2) === 1) ? "on" : "off"))));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder1$3 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$5 = rt.v.color(rt.v.font(rt.v.text(rt.text("Ziel: (1, 0, 0, 1)", "Goal: (1, 0, 0, 1)")), rt.appFont(15, "bold")), rt.color.success);
let $__builder1$2 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((rt.seq.isEmpty(self.pressed) ? rt.text("noch nichts addiert", "nothing added yet") : rt.seq.joined(rt.seq.map(rt.seq.suffix(self.pressed, 6), (($0$2) => rt.seq.at(["a", "b", "c"], $0$2))), " + "))), rt.appFont(15, "semibold")), rt.color.secondary);
return rt.v.block($__builder0$5, $__builder1$2, $__builder2);
}));
let $__builder2$2 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$7 = rt.v.each(new rt.Range(0, 3, false), (($k2) => $k2), ((k$3) => {
let $__builder0$6 = SeqButton((((("+ " + rt.seq.at(["a", "b", "c"], k$3)) + " = (") + rt.seq.joined(rt.seq.map(rt.seq.at(VspLampsVisual_vectors(), k$3), ((value) => rt.int(value))), ", ")) + ")"), undefined, undefined, (() => (self.pressed = rt.seq.append(self.pressed, k$3))));
return $__builder0$6;
}));
return $__builder0$7;
}));
let $__builder3$2 = rt.v.hstack(0, 10, (() => {
let $__builder0$8 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), VspLampsVisual_status(self, lamps, done));
let $__builder1$4 = null;
if ((!rt.seq.isEmpty(self.pressed))) {
let $__builder2$3 = SeqResetButton((() => self.pressed = []));
let $__builder3 = $__builder2$3;
$__builder1$4 = rt.v.maybe($__builder3);
} else {
$__builder1$4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$8, $__builder1$4);
}));
return rt.v.block($__builder0$4, $__builder1$3, $__builder2$2, $__builder3$2);
})), "light", rt.seq.count(self.pressed)), "success", done, ((_u, now) => now));
return $__builder0$9;
}
export function VspLampsVisual_status(self, lamps, done) {
if (done) {
return rt.text("Geschafft. Die mittleren Lampen haben sich wieder ausgeschaltet: 1 + 1 = 0.", "Done. The middle lamps switched themselves off again: 1 + 1 = 0.");
}
if (rt.seq.isEmpty(self.pressed)) {
return rt.text("Jeder Knopf schaltet zwei Lampen um. Bring die Lampen auf das Ziel.", "Each button switches two lamps. Reach the goal.");
}
if ((rt.seq.count(self.pressed) >= 2) && (rt.seq.at(self.pressed, (rt.seq.count(self.pressed) - 1)) === rt.seq.at(self.pressed, (rt.seq.count(self.pressed) - 2)))) {
return rt.text("Zweimal derselbe Knopf: Der zweite Druck hat den ersten aufgehoben.", "The same button twice: the second press undid the first.");
}
if (rt.eq(lamps, [0, 0, 0, 0])) {
return rt.text("Alle Lampen sind aus. Du bist wieder beim Nullvektor.", "All lamps are off. You are back at the zero vector.");
}
return rt.text(("" + ("Es leuchten ") + rt.int(rt.seq.reduce(lamps, 0, ((lhs, rhs) => (lhs + rhs)))) + (" Lampen. Was passiert, wenn du denselben Knopf noch einmal drückst?")), ("" + rt.int(rt.seq.reduce(lamps, 0, ((lhs$2, rhs$2) => (lhs$2 + rhs$2)))) + (" lamps are on. What happens if you press the same button again?")));
}
export const VspTesterVisual = rt.struct("VspTesterVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "rule", w: 'State', d: () => 0 }, { n: "l", w: 'State', d: () => 2.0 }, { n: "m", w: 'State', d: () => 0.0 }], { body: (self) => VspTesterVisual_body(self) });
export const VspTesterVisual_u = rt.lazy(() => VspVector(1, 2));
export const VspTesterVisual_v = rt.lazy(() => VspVector(2, 1));
export function VspTesterVisual_act(self, t, a) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return VspVector(((t * t) * a.x), ((t * t) * a.y));
break $W2; }
if (rt.eq(1, $s1)) {
return VspVector((t * a.x), 0);
break $W2; }
{
return VspVector((t * a.x), a.y);
break $W2; }
}
}
export function VspTesterVisual_sides(self) {
let u = VspTesterVisual_u(); let v = VspTesterVisual_v();
$W2: { const $s1 = self.rule;
if (rt.eq(0, $s1)) {
return [["λ ⊙ (u + v)", VspTesterVisual_act(self, self.l, VspVector_$17(u, v))], ["λ ⊙ u + λ ⊙ v", VspVector_$17(VspTesterVisual_act(self, self.l, u), VspTesterVisual_act(self, self.l, v))]];
break $W2; }
if (rt.eq(1, $s1)) {
return [["(λ + μ) ⊙ v", VspTesterVisual_act(self, (self.l + self.m), v)], ["λ ⊙ v + μ ⊙ v", VspVector_$17(VspTesterVisual_act(self, self.l, v), VspTesterVisual_act(self, self.m, v))]];
break $W2; }
if (rt.eq(2, $s1)) {
return [["(λμ) ⊙ v", VspTesterVisual_act(self, (self.l * self.m), v)], ["λ ⊙ (μ ⊙ v)", VspTesterVisual_act(self, self.l, VspTesterVisual_act(self, self.m, v))]];
break $W2; }
{
return [["1 ⊙ v", VspTesterVisual_act(self, 1, v)], ["v", v]];
break $W2; }
}
}
export function VspTesterVisual_body(self) {
let sides = VspTesterVisual_sides(self);
let left = sides[0][1]; let right = sides[1][1];
let equal = VspVector_isClose(left, right);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\((\\lambda^2 x, \\lambda^2 y)\\)", "\\((\\lambda x, 0)\\)", "\\((\\lambda x, y)\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqChips(["(S1)", "(S2)", "(S3)", "(S4)"], rt.binding(self, "rule"));
let $__builder2 = SeqPlot(180, rt.text(("" + ("Linke Seite ") + VspVector_text(left) + (", rechte Seite ") + VspVector_text(right)), ("" + ("Left side ") + VspVector_text(left) + (", right side ") + VspVector_text(right))), ((context, size) => {
let plane = VspTesterVisual_window(self, left, right, size);
Ctx_vspAxes(context, plane, [], []);
let zero = VspPlane_point(plane, VspVector(0, 0));
Ctx_vspArrow(context, zero, VspPlane_point(plane, right), (equal ? SeqColor_good() : SeqColor_bad()), (equal ? 7 : 4));
Ctx_vspArrow(context, zero, VspPlane_point(plane, left), SeqColor_point(), (equal ? 2.5 : 4));
}));
let $__builder3 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = VspTesterVisual_line(self, rt.text("links", "left"), sides[0], SeqColor_point());
let $__builder1$2 = VspTesterVisual_line(self, rt.text("rechts", "right"), sides[1], (equal ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = rt.v.color(rt.v.font(rt.v.label(((self.rule === 0) ? "u = (1, 2),  v = (2, 1)" : "v = (2, 1)")), rt.appFont(14, "medium")), rt.color.secondary);
let $__builder5 = null;
if ((self.rule < 3)) {
let $__builder6 = SeqSlider("λ", ("λ = " + rt.seqNumber(self.l, 1)), rt.binding(self, "l"), new rt.Range((-2), 2, true), 0.5);
let $__builder7 = $__builder6;
$__builder5 = rt.v.maybe($__builder7);
} else {
$__builder5 = rt.v.maybe(null);
}
let $__builder8 = null;
if (((self.rule === 1) || (self.rule === 2))) {
let $__builder9 = SeqSlider("μ", ("μ = " + rt.seqNumber(self.m, 1)), rt.binding(self, "m"), new rt.Range((-2), 2, true), 0.5);
let $__builder10 = $__builder9;
$__builder8 = rt.v.maybe($__builder10);
} else {
$__builder8 = rt.v.maybe(null);
}
let $__builder11 = SeqStatus((equal ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad), ((!equal) ? rt.text(("" + ("Verschieden. Dieses eine Beispiel genügt: Die Regel (S") + rt.int((self.rule + 1)) + (") ist verletzt.")), ("" + ("Different. This single example is enough: rule (S") + rt.int((self.rule + 1)) + (") is violated."))) : ((self.rule === 3) ? rt.text("Gleich. Hier gibt es kein λ zum Verändern, nur andere Vektoren v.", "Equal. There is no λ to change here, only other vectors v.") : rt.text("Bei diesen Zahlen gleich. Das beweist noch nichts, probiere andere Zahlen.", "Equal for these numbers. That proves nothing yet, try other numbers."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder8, $__builder11);
})), "selection", equal);
return $__builder0$3;
}
export function VspTesterVisual_line(self, side, entry, color) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), color), 10, 10);
let $__builder1 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(side), rt.appFont(13, "medium")), rt.color.secondary), 44, undefined, rt.al.leading);
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(entry[0]), rt.appFont(15, "semibold")), rt.color.ink);
let $__builder3 = rt.v.spacer(4);
let $__builder4 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(VspVector_text(entry[1])), rt.appFont(16, "bold"))), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "combine");
}
export function VspTesterVisual_window(self, a, b, size) {
let xs = [0, a.x, b.x]; let ys = [0, a.y, b.y];
let pad = ((0.2 * Math.max(1, Math.max((rt.seq.max(xs) - rt.seq.min(xs)), (rt.seq.max(ys) - rt.seq.min(ys))))) + 0.4);
return VspPlane(new rt.Range((rt.seq.min(xs) - pad), (rt.seq.max(xs) + pad), true), new rt.Range((rt.seq.min(ys) - pad), (rt.seq.max(ys) + pad), true), size);
}
