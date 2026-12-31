// Erzeugt mit `npm run port-visuals` aus LessonMultiIntegralVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const MultiView = rt.struct("MultiView", 'plain', [{ n: "origin" }, { n: "ex" }, { n: "ey" }, { n: "ez" }]);
export function MultiView_point(self, x, y, z) {
let px = ((self.origin.x + (self.ex.dx * x)) + (self.ey.dx * y));
let py = (((self.origin.y + (self.ex.dy * x)) + (self.ey.dy * y)) - (self.ez * z));
return rt.point(px, py);
}
export function Ctx_multiShape(self, points, color = null, line = null, width = 1, dashed = false, closed = true) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
if (closed) {
(path = rt.paths.close(path));
}
{ let $c1, color$2; if (($c1 = color, true) && $c1 != null && (color$2 = $c1, true)) {
rt.ctx.fill(self, path, color$2);
} }
{ let $c2, line$2; if (($c2 = line, true) && $c2 != null && (line$2 = $c2, true)) {
rt.ctx.stroke(self, path, line$2, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [5, 4] : [])));
} }
}
export function Ctx_multiFace(self, points, color, opacity, edge = null) {
Ctx_multiShape(self, points, rt.color.card);
Ctx_multiShape(self, points, rt.alpha(color, opacity), (edge ?? rt.alpha(color, 0.5)), 0.7);
}
export function Ctx_multiArrow(self, a, b, color, width = 2.5) {
if (!((Math.hypot((b.x - a.x), (b.y - a.y)) > 4))) {
return;
}
Ctx_seqLine(self, a, b, color, width);
let angle = Math.atan2((b.y - a.y), (b.x - a.x));
let left = rt.point((b.x - (9 * Math.cos((angle - 0.45)))), (b.y - (9 * Math.sin((angle - 0.45)))));
let right = rt.point((b.x - (9 * Math.cos((angle + 0.45)))), (b.y - (9 * Math.sin((angle + 0.45)))));
Ctx_multiShape(self, [b, left, right], color);
}
export const MultiReadout = rt.struct("MultiReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => MultiReadout_body(self) });
export function MultiReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(20, "display")), self.color)), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function MultiSnow_height(x, y) {
return (((x * x) + (y * y)) / 20);
}
export function MultiSnow_slice(x) {
return ((((3 * x) * x) + 9) / 20);
}
export function MultiSnow_volume(x) {
return ((((x * x) * x) + (9 * x)) / 20);
}
export function MultiSnow_view(size) {
return MultiView(rt.point(((size.width - 296) / 2), 172), ({ dx: 46, dy: 12 }), ({ dx: 37, dy: (-21) }), 100);
}
export const MultiRoofVisual = rt.struct("MultiRoofVisual", 'view', [{ n: "fields", w: 'State', d: () => 1.0 }], { body: (self) => MultiRoofVisual_body(self) });
export function MultiRoofVisual_body(self) {
let n = Math.trunc(self.fields);
let volume = (5 - (5 / ((4 * self.fields) * self.fields)));
let mass = (volume * 200);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(244, rt.text(("" + ("Dach mit ") + rt.int((n * n)) + (" Schneesäulen, zusammen ") + rt.seqNumber(volume) + (" Kubikmeter")), ("" + ("Roof with ") + rt.int((n * n)) + (" columns of snow, ") + rt.seqNumber(volume) + (" cubic metres in total"))), ((context, size) => {
let view = MultiSnow_view(size);
let dx = (4 / n); let dy = (3 / n);
Ctx_multiShape(context, [MultiView_point(view, 0, 0, 0), MultiView_point(view, 4, 0, 0), MultiView_point(view, 4, 3, 0), MultiView_point(view, 0, 3, 0)], rt.alpha(rt.color.tertiary, 0.22), rt.color.secondary, 1.2);
$L1: for (const j of rt.iter(rt.seq.stride((n - 1), 0, (-1), true))) {

$L2: for (const i of rt.iter(new rt.Range(0, n, false))) {

let x0 = (i * dx); let x1 = (x0 + dx);
let y0 = (j * dy); let y1 = (y0 + dy);
let h = MultiSnow_height(((x0 + x1) / 2), ((y0 + y1) / 2));
Ctx_multiFace(context, [MultiView_point(view, x0, y0, 0), MultiView_point(view, x1, y0, 0), MultiView_point(view, x1, y0, h), MultiView_point(view, x0, y0, h)], SeqColor_point(), 0.5);
Ctx_multiFace(context, [MultiView_point(view, x1, y0, 0), MultiView_point(view, x1, y1, 0), MultiView_point(view, x1, y1, h), MultiView_point(view, x1, y0, h)], SeqColor_point(), 0.72);
Ctx_multiFace(context, [MultiView_point(view, x0, y0, h), MultiView_point(view, x1, y0, h), MultiView_point(view, x1, y1, h), MultiView_point(view, x0, y1, h)], SeqColor_point(), 0.22);
if ((n <= 3)) {
Ctx_seqDot(context, MultiView_point(view, ((x0 + x1) / 2), ((y0 + y1) / 2), h), SeqColor_marker(), 4);
}
}
}
Ctx_seqLabel(context, "4 m", rt.point((MultiView_point(view, 2, 0, 0).x - 8), (MultiView_point(view, 2, 0, 0).y + 15)), undefined, rt.color.ink, 12, true);
Ctx_seqLabel(context, "3 m", rt.point((MultiView_point(view, 4, 1.5, 0).x + 17), (MultiView_point(view, 4, 1.5, 0).y + 9)), undefined, rt.color.ink, 12, true);
}));
let $__builder1 = SeqSlider(rt.text("Messstellen", "Measuring points"), ("" + rt.int(n) + (" · ") + rt.int(n) + (" = ") + rt.int((n * n))), rt.binding(self, "fields"), new rt.Range(1, 10, true));
let $__builder2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = MultiReadout(rt.text("Alle Säulen zusammen", "All columns together"), (rt.seqNumber(volume, 2, true) + " m³"));
let $__builder1$2 = MultiReadout(rt.text("Gewicht (200 kg je m³)", "Weight (200 kg per m³)"), (rt.seqNumber(mass, 0) + " kg"), ((mass > 900) ? SeqColor_bad() : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3;
if ((n === 1)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Eine einzige Messung in der Mitte: 750 kg, das Dach trägt 900 kg. Alles gut? Miss an mehr Stellen.", "A single measurement in the middle: 750 kg, and the roof carries 900 kg. All fine? Measure in more places."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((n < 6)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Jetzt sind es ") + rt.seqNumber(mass, 0) + (" kg, mehr als die erlaubten 900. Die Messung in der Mitte hat getäuscht.")), ("" + ("Now it is ") + rt.seqNumber(mass, 0) + (" kg, more than the 900 allowed. The measurement in the middle was misleading."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text("Mehr Messstellen ändern kaum noch etwas. Die Summe läuft auf 5 m³ zu, also auf 1000 kg.", "More measuring points hardly change anything. The sum heads for 5 m³, that is 1000 kg."));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", n);
return $__builder0$3;
}
export const MultiSliceVisual = rt.struct("MultiSliceVisual", 'view', [{ n: "cut", w: 'State', d: () => 1.0 }], { body: (self) => MultiSliceVisual_body(self) });
export function MultiSliceVisual_body(self) {
let x = self.cut;
let area = MultiSnow_slice(x); let volume = MultiSnow_volume(x);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(244, rt.text(("" + ("Schneekörper, aufgeschnitten bei x gleich ") + rt.seqNumber(x, 1)), ("" + ("Body of snow, cut open at x equals ") + rt.seqNumber(x, 1))), ((context, size) => {
let view = MultiSnow_view(size);
Ctx_multiShape(context, [MultiView_point(view, 0, 0, 0), MultiView_point(view, 4, 0, 0), MultiView_point(view, 4, 3, 0), MultiView_point(view, 0, 3, 0)], rt.alpha(rt.color.tertiary, 0.22), rt.color.secondary, 1.2);
MultiSliceVisual_body_2(self, context, view, x);
let steps = 16;
let back = rt.seq.map(new rt.Range(0, steps, true), ((k) => {
let t = (x + (((4 - x) * k) / steps));
return MultiView_point(view, t, 3, MultiSnow_height(t, 3));
}));
let front = rt.seq.map(new rt.Range(0, steps, true), ((k$2) => {
let t$2 = (x + (((4 - x) * k$2) / steps));
return MultiView_point(view, t$2, 0, MultiSnow_height(t$2, 0));
}));
let right = rt.seq.map(new rt.Range(0, steps, true), ((k$3) => {
let t$3 = ((3 * k$3) / steps);
return MultiView_point(view, 4, t$3, MultiSnow_height(4, t$3));
}));
if ((x < 3.95)) {
$L1: for (const line of rt.iter([back, front, right])) {

Ctx_multiShape(context, line, undefined, rt.alpha(rt.color.secondary, 0.6), 1.2, true, false);
}
Ctx_multiShape(context, [MultiView_point(view, 4, 0, 0), MultiView_point(view, 4, 0, MultiSnow_height(4, 0))], undefined, rt.alpha(rt.color.secondary, 0.6), 1.2, true, false);
Ctx_multiShape(context, [MultiView_point(view, 4, 3, 0), MultiView_point(view, 4, 3, MultiSnow_height(4, 3))], undefined, rt.alpha(rt.color.secondary, 0.6), 1.2, true, false);
}
let label = MultiView_point(view, x, 0, 0);
Ctx_seqLabel(context, ("x = " + rt.seqNumber(x, 1)), rt.point(Math.min(Math.max(label.x, 34), (size.width - 40)), (label.y + 15)), undefined, rt.color.ink, 12, true);
}));
let $__builder1 = SeqSlider(rt.text("Schnitt bei x", "Cut at x"), ("x = " + rt.seqNumber(x, 1)), rt.binding(self, "cut"), new rt.Range(0, 4, true), 0.1);
let $__builder2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = MultiReadout(rt.text("Gelbe Schnittfläche A(x)", "Yellow cross-section A(x)"), (rt.seqNumber(area, 2, true) + " m²"));
let $__builder1$2 = MultiReadout(rt.text("Volumen bis hierher", "Volume up to here"), (rt.seqNumber(volume, 2, true) + " m³"), (((volume * 200) > 900) ? SeqColor_bad() : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3;
if ((x > 3.95)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle Scheiben zusammen ergeben genau 5 m³, also 1000 kg. Das Dach trägt nur 900 kg.", "All slices together give exactly 5 m³, that is 1000 kg. The roof only carries 900 kg."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((x < 0.05)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Am Rand x = 0 ist die Schnittfläche 0,45 m² groß. Sie hat noch keine Dicke, also ist das Volumen 0.", "At the edge x = 0 the cross-section is 0.45 m². It has no thickness yet, so the volume is 0."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Eine 10 cm dicke Scheibe an dieser Stelle hat etwa ") + rt.seqNumber((area * 0.1), 3) + (" m³. Schiebe weiter: Wo kommt am meisten dazu?")), ("" + ("A slice 10 cm thick at this point has about ") + rt.seqNumber((area * 0.1), 3) + (" m³. Keep sliding: where is most added?"))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.cut);
return $__builder0$3;
}
export function MultiSliceVisual_body_2(self, context, view, x) {
if ((x > 0.01)) {
let cols = Math.max(1, Math.trunc(rt.round((x * 4)))); let rows = 10;
$L1: for (const j of rt.iter(rt.seq.stride((rows - 1), 0, (-1), true))) {

$L2: for (const i of rt.iter(new rt.Range(0, cols, false))) {

let x0 = ((x * i) / cols); let x1 = ((x * (i + 1)) / cols);
let y0 = ((3 * j) / rows); let y1 = ((3 * (j + 1)) / rows);
let corners = rt.seq.map([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], (($0) => MultiView_point(view, $0[0], $0[1], MultiSnow_height($0[0], $0[1]))));
Ctx_multiFace(context, corners, SeqColor_point(), 0.26, rt.alpha(SeqColor_point(), 0.35));
}
}
let frontTop = rt.seq.map(new rt.Range(0, 20, true), ((k) => {
let t = ((x * (20 - k)) / 20);
return MultiView_point(view, t, 0, MultiSnow_height(t, 0));
}));
Ctx_multiFace(context, rt.seq.concat([MultiView_point(view, 0, 0, 0), MultiView_point(view, x, 0, 0)], frontTop), SeqColor_point(), 0.55);
}
let cutTop = rt.seq.map(new rt.Range(0, 20, true), ((k$2) => {
let t$2 = ((3 * (20 - k$2)) / 20);
return MultiView_point(view, x, t$2, MultiSnow_height(x, t$2));
}));
Ctx_multiFace(context, rt.seq.concat([MultiView_point(view, x, 0, 0), MultiView_point(view, x, 3, 0)], cutTop), SeqColor_marker(), 0.9, rt.color.navy);
}
export const MultiStripVisual = rt.struct("MultiStripVisual", 'view', [{ n: "region", w: 'State', d: () => 0 }, { n: "direction", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.4 }], { body: (self) => MultiStripVisual_body(self) });
export function MultiStripVisual_vertical(self, x) {
$W2: { const $s1 = self.region;
if (rt.eq(0, $s1)) {
return [0, x];
break $W2; }
if (rt.eq(1, $s1)) {
return [(x * x), x];
break $W2; }
{
return [0, Math.min(x, (2 - x))];
break $W2; }
}
}
export function MultiStripVisual_horizontal(self, y) {
$W2: { const $s1 = self.region;
if (rt.eq(0, $s1)) {
return [y, 1];
break $W2; }
if (rt.eq(1, $s1)) {
return [y, Math.sqrt(y)];
break $W2; }
{
return [y, (2 - y)];
break $W2; }
}
}
export function MultiStripVisual_formula(self) {
$W2: { const $s1 = [self.region, self.direction];
if (rt.eq(0, $s1[0]) && rt.eq(0, $s1[1])) {
return "\\(\\int_{0}^{1}\\int_{0}^{x} f\\,dy\\,dx\\)";
break $W2; }
if (rt.eq(0, $s1[0])) {
return "\\(\\int_{0}^{1}\\int_{y}^{1} f\\,dx\\,dy\\)";
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(0, $s1[1])) {
return "\\(\\int_{0}^{1}\\int_{x^2}^{x} f\\,dy\\,dx\\)";
break $W2; }
if (rt.eq(1, $s1[0])) {
return "\\(\\int_{0}^{1}\\int_{y}^{\\sqrt{y}} f\\,dx\\,dy\\)";
break $W2; }
if (rt.eq(0, $s1[1])) {
return "\\(\\int_{0}^{1}\\int_{0}^{x} f\\,dy\\,dx+\\int_{1}^{2}\\int_{0}^{2-x} f\\,dy\\,dx\\)";
break $W2; }
{
return "\\(\\int_{0}^{1}\\int_{y}^{2-y} f\\,dx\\,dy\\)";
break $W2; }
}
}
export function MultiStripVisual_body(self) {
let isVertical = (self.direction === 0);
let limit = (((self.region === 2) && isVertical) ? 2 : 1);
let t = Math.min(self.position, limit);
let ends = (isVertical ? MultiStripVisual_vertical(self, t) : MultiStripVisual_horizontal(self, t));
let outer = (isVertical ? "x" : "y"); let inner = (isVertical ? "y" : "x");
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Dreieck", "Triangle"), rt.text("Linse", "Lens"), rt.text("Zelt", "Tent")], rt.binding(self, "region"));
let $__builder1 = SeqPlot(236, rt.text(("" + ("Gebiet mit einem ") + (isVertical ? "senkrechten" : "waagerechten") + (" Streifen")), ("" + ("Region with a ") + (isVertical ? "vertical" : "horizontal") + (" strip"))), ((context, size) => {
let scale = SeqScale(((self.region === 2) ? new rt.Range((-0.12), 2.12, true) : new rt.Range((-0.18), 1.3, true)), new rt.Range((-0.08), 1.16, true), size);
Ctx_seqAxes(context, scale, ((self.region === 2) ? [0, 1, 2] : [0, 1]), [0, 0.5, 1]);
let edge = [];
let last = ((self.region === 2) ? 2 : 1);
$L1: for (const k of rt.iter(new rt.Range(0, 60, true))) {

let x = ((last * k) / 60);
(edge = rt.seq.append(edge, SeqScale_point(scale, x, MultiStripVisual_vertical(self, x)[1])));
}
$L2: for (const k$2 of rt.iter(new rt.Range(0, 60, true))) {

let x$2 = ((last * (60 - k$2)) / 60);
(edge = rt.seq.append(edge, SeqScale_point(scale, x$2, MultiStripVisual_vertical(self, x$2)[0])));
}
Ctx_multiShape(context, edge, rt.alpha(SeqColor_point(), 0.18), SeqColor_point(), 2.5);
let a = (isVertical ? SeqScale_point(scale, t, ends[0]) : SeqScale_point(scale, ends[0], t));
let b = (isVertical ? SeqScale_point(scale, t, ends[1]) : SeqScale_point(scale, ends[1], t));
Ctx_seqLine(context, a, b, SeqColor_marker(), 9);
Ctx_seqDot(context, a, SeqColor_good(), 5);
Ctx_seqDot(context, b, SeqColor_bad(), 5);
$W4: { const $s3 = self.region;
if (rt.eq(0, $s3)) {
Ctx_seqLabel(context, "y = x", rt.point((SeqScale_x_2(scale, 0.62) - 12), (SeqScale_y_2(scale, 0.62) - 14)), rt.unit.trailing, SeqColor_point(), 13, true);
Ctx_seqLabel(context, "x = 1", rt.point((SeqScale_x_2(scale, 1) + 7), SeqScale_y_2(scale, 0.3)), rt.unit.leading, SeqColor_point(), 13, true);
break $W4; }
if (rt.eq(1, $s3)) {
Ctx_seqLabel(context, "y = x", rt.point((SeqScale_x_2(scale, 0.55) - 12), (SeqScale_y_2(scale, 0.55) - 14)), rt.unit.trailing, SeqColor_point(), 13, true);
Ctx_seqLabel(context, "y = x²", rt.point((SeqScale_x_2(scale, 0.75) + 12), (SeqScale_y_2(scale, 0.5) + 2)), rt.unit.leading, SeqColor_point(), 13, true);
break $W4; }
{
Ctx_seqLabel(context, "y = x", rt.point((SeqScale_x_2(scale, 0.55) - 10), (SeqScale_y_2(scale, 0.55) - 12)), rt.unit.trailing, SeqColor_point(), 13, true);
Ctx_seqLabel(context, "y = 2 − x", rt.point((SeqScale_x_2(scale, 1.45) + 10), (SeqScale_y_2(scale, 0.55) - 12)), rt.unit.leading, SeqColor_point(), 13, true);
break $W4; }
}
}));
let $__builder2 = SeqChips([rt.text("senkrecht", "vertical"), rt.text("waagerecht", "horizontal")], rt.binding(self, "direction"));
let $__builder3 = SeqSlider(rt.text("Lage des Streifens", "Position of the strip"), (("" + outer + (" = ")) + rt.seqNumber(t, 2, true)), ({ get: (() => t), set: (($0) => self.position = $0) }), new rt.Range(0, limit, true), 0.05);
let $__builder4 = rt.v.flex(rt.v.color(rt.v.math(MultiStripVisual_formula(self), (((self.region === 2) && isVertical) ? 15 : 18)), rt.color.ink), undefined, undefined, Infinity, 48);
let $__builder5;
if (((self.region === 2) && isVertical)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, ((t <= 1) ? rt.text("Hier endet der Streifen auf y = x. Schiebe über x = 1 hinaus: Dort endet er auf einer anderen Linie.", "Here the strip ends on y = x. Slide beyond x = 1: there it ends on a different line.") : rt.text("Hier endet der Streifen auf y = 2 − x. Weil die obere Grenze wechselt, brauchst du zwei Integrale. Probiere waagerechte Streifen.", "Here the strip ends on y = 2 − x. The upper limit changes, so you need two integrals. Try horizontal strips.")));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqStatus(((self.region === 2) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (rt.text(("" + ("Bei ") + outer + (" = ") + rt.seqNumber(t) + (" läuft ") + inner + (" von ") + rt.seqNumber(ends[0]) + (" (grün) bis ") + rt.seqNumber(ends[1]) + (" (orange).")), ("" + ("At ") + outer + (" = ") + rt.seqNumber(t) + (", ") + inner + (" runs from ") + rt.seqNumber(ends[0]) + (" (green) to ") + rt.seqNumber(ends[1]) + (" (orange)."))) + ((self.region === 2) ? rt.text(" Jeder waagerechte Streifen beginnt und endet auf denselben zwei Linien. Ein Integral genügt.", " Every horizontal strip starts and ends on the same two lines. One integral is enough.") : "")));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", self.position);
return $__builder0$2;
}
export const MultiBoundsVisual = rt.struct("MultiBoundsVisual", 'view', [{ n: "lower", w: 'State', d: () => 0 }, { n: "upper", w: 'State', d: () => 2 }], { body: (self) => MultiBoundsVisual_body(self) });
export const MultiBoundsVisual_titles = rt.lazy(() => ["\\(0\\)", "\\(x\\)", "\\(1\\)"]);
export function MultiBoundsVisual_value(self, choice, x) {
return rt.seq.at([0, x, 1], choice);
}
export function MultiBoundsVisual_body(self) {
let isRight = ((self.lower === 0) && (self.upper === 1));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(226, rt.text("Gesuchtes Dreieck und das Gebiet, das deine Grenzen beschreiben", "Target triangle and the region your limits describe"), ((context, size) => {
let side = 176; let left = (((size.width - side) / 2) - 18); let top = 18;
function p(x, y) {
return rt.point((left + (side * x)), (top + (side * (1 - y))));
}
Ctx_seqLine(context, p(0, 0), p(1.12, 0), rt.color.secondary, 1.2);
Ctx_seqLine(context, p(0, 0), p(0, 1.08), rt.color.secondary, 1.2);
if ((self.lower !== self.upper)) {
let ok = (self.lower < self.upper);
let color = (isRight ? SeqColor_good() : (ok ? SeqColor_point() : SeqColor_bad()));
Ctx_multiShape(context, [p(0, MultiBoundsVisual_value(self, self.lower, 0)), p(1, MultiBoundsVisual_value(self, self.lower, 1)), p(1, MultiBoundsVisual_value(self, self.upper, 1)), p(0, MultiBoundsVisual_value(self, self.upper, 0))], rt.alpha(color, 0.3));
$L1: for (const k of rt.iter(new rt.Range(1, 12, false))) {

let x$2 = (k / 12);
Ctx_seqLine(context, p(x$2, MultiBoundsVisual_value(self, self.lower, x$2)), p(x$2, MultiBoundsVisual_value(self, self.upper, x$2)), rt.alpha(color, 0.7), 1.5);
}
}
Ctx_multiShape(context, [p(0, 0), p(1, 0), p(1, 1)], undefined, SeqColor_marker(), 4);
Ctx_multiShape(context, [p(0, 0), p(1, 0), p(1, 1)], undefined, rt.color.ink, 1.4, true);
Ctx_seqLabel(context, "0", rt.point((left - 9), ((top + side) + 11)));
Ctx_seqLabel(context, "1", rt.point((left + side), ((top + side) + 13)));
Ctx_seqLabel(context, "1", rt.point((left - 10), top));
Ctx_seqLabel(context, "x", rt.point((p(1.12, 0).x + 9), p(1.12, 0).y), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(context, "y", rt.point((left + 11), 9), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(context, rt.text("gesucht", "target"), rt.point(((left + side) + 10), (top + (side * 0.55))), rt.unit.leading, rt.color.ink, 12, true);
}));
let $__builder1 = rt.v.flex(rt.v.color(rt.v.math(("" + ("\\(\\int_{0}^{1}\\int_{") + rt.seq.at(["0", "x", "1"], self.lower) + ("}^{") + rt.seq.at(["0", "x", "1"], self.upper) + ("} e^{x^2}\\,dy\\,dx\\)")), 19), rt.color.ink), undefined, undefined, Infinity, 50);
let $__builder2 = MultiBoundsVisual_row(self, rt.text("y beginnt bei", "y starts at"), rt.binding(self, "lower"));
let $__builder3 = MultiBoundsVisual_row(self, rt.text("y endet bei", "y ends at"), rt.binding(self, "upper"));
let $__builder4 = SeqStatus((isRight ? SeqStatus_Mood.good : (((self.lower === 0) && (self.upper === 2)) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), MultiBoundsVisual_text(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isRight, ((_u, now) => now));
return $__builder0$2;
}
export function MultiBoundsVisual_row(self, title, selection) {
return rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.fixed(SeqChips(MultiBoundsVisual_titles(), selection));
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
}
export function MultiBoundsVisual_text(self) {
$W2: { const $s1 = [self.lower, self.upper];
if (rt.eq(0, $s1[0]) && rt.eq(1, $s1[1])) {
return rt.text("Getroffen. Jeder senkrechte Streifen beginnt auf der x-Achse und endet auf der Geraden y = x.", "That is it. Every vertical strip starts on the x-axis and ends on the line y = x.");
break $W2; }
if (rt.eq(0, $s1[0]) && rt.eq(2, $s1[1])) {
return rt.text("Das ist das ganze Quadrat. Die Grenzen müssen von x abhängen, sonst entsteht kein Dreieck.", "That is the whole square. The limits have to depend on x, otherwise you do not get a triangle.");
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(2, $s1[1])) {
return rt.text("Das ist das andere Dreieck, das über der Geraden. Gesucht ist das darunter.", "That is the other triangle, the one above the line. We want the one below.");
break $W2; }
{ let a; let b; if ((a = $s1[0], true) && (b = $s1[1], true)) {
return rt.text("Anfang und Ende sind gleich. Die Streifen haben keine Länge.", "Start and end are the same. The strips have no length.");
break $W2; } }
{
return rt.text("Hier liegt das Ende unter dem Anfang. Das Integral bekäme das falsche Vorzeichen.", "Here the end lies below the start. The integral would get the wrong sign.");
break $W2; }
}
}
export const MultiRingVisual = rt.struct("MultiRingVisual", 'view', [{ n: "radius", w: 'State', d: () => 1.0 }], { body: (self) => MultiRingVisual_body(self) });
export function MultiRingVisual_body(self) {
let r = self.radius;
let dr = 0.5; let dphi = (Math.PI / 6);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text(("" + ("Ein Rechteck in der r-φ-Ebene und das zugehörige Ringstück bei r gleich ") + rt.seqNumber(r)), ("" + ("A rectangle in the r-φ plane and the ring piece it becomes at r equals ") + rt.seqNumber(r))), ((context, size) => {
let unit = 54;
let center = rt.point(((size.width - 14) - (3 * unit)), (size.height - 26));
function q(rr, phi) {
return rt.point((center.x + (unit * (rr * Math.cos(phi)))), (center.y - (unit * (rr * Math.sin(phi)))));
}
function arc(rr$2, a, b) {
return rt.seq.map(new rt.Range(0, 24, true), (($0) => q(rr$2, (a + (((b - a) * $0) / 24)))));
}
$L1: for (const k of rt.iter(new rt.Range(1, 6, true))) {

Ctx_multiShape(context, arc((k / 2), 0, (Math.PI / 2)), undefined, rt.alpha(rt.color.tertiary, 0.55), undefined, undefined, false);
}
$L2: for (const k$2 of rt.iter(new rt.Range(0, 3, true))) {

Ctx_seqLine(context, center, q(3, (k$2 * dphi)), rt.alpha(rt.color.tertiary, 0.55), 1);
}
let piece = rt.seq.concat(arc((r - (dr / 2)), dphi, (2 * dphi)), [...rt.iter(rt.seq.reversed(arc((r + (dr / 2)), dphi, (2 * dphi))))]);
Ctx_multiShape(context, piece, SeqColor_marker(), rt.color.navy, 1.2);
Ctx_multiShape(context, arc(r, dphi, (2 * dphi)), undefined, SeqColor_bad(), 3, undefined, false);
let foot = q((r - (dr / 2)), dphi); let tip = q((r + (dr / 2)), dphi);
Ctx_seqLine(context, foot, tip, SeqColor_point(), 3.5);
Ctx_seqLabel(context, "dr", rt.point((((foot.x + tip.x) / 2) + 9), (((foot.y + tip.y) / 2) + 11)), undefined, SeqColor_point(), 13, true);
let mid = q((r + (dr / 2)), (1.5 * dphi));
Ctx_seqLabel(context, "r·dφ", rt.point((mid.x + 21), (mid.y - 9)), undefined, SeqColor_bad(), 13, true);
Ctx_seqLabel(context, rt.text("in der Ebene", "in the plane"), rt.point((center.x + (1.5 * unit)), (size.height - 10)), undefined, rt.color.ink, 12, true);
let w = 105; let h = 105; let left = 14; let base = (size.height - 26);
$L3: for (const k$3 of rt.iter(new rt.Range(0, 6, true))) {

Ctx_seqLine(context, rt.point((left + ((w * k$3) / 6)), base), rt.point((left + ((w * k$3) / 6)), (base - h)), rt.alpha(rt.color.tertiary, 0.55), 1);
}
$L4: for (const k$4 of rt.iter(new rt.Range(0, 3, true))) {

Ctx_seqLine(context, rt.point(left, (base - ((h * k$4) / 3))), rt.point((left + w), (base - ((h * k$4) / 3))), rt.alpha(rt.color.tertiary, 0.55), 1);
}
let cell = rt.rect((left + (w * ((r - (dr / 2)) / 3))), (base - ((h * 2) / 3)), (w / 6), (h / 3));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), cell), SeqColor_marker());
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), cell), rt.color.navy, 1.2);
Ctx_seqLabel(context, rt.text("r nach rechts,", "r to the right,"), rt.point((left + (w / 2)), ((base - h) - 26)), undefined, rt.color.secondary, 12);
Ctx_seqLabel(context, rt.text("φ nach oben", "φ upwards"), rt.point((left + (w / 2)), ((base - h) - 11)), undefined, rt.color.secondary, 12);
Ctx_seqLabel(context, rt.text("als Zahlen", "as numbers"), rt.point((left + (w / 2)), (size.height - 10)), undefined, rt.color.ink, 12, true);
}));
let $__builder1 = SeqSlider(rt.text("Abstand r von der Mitte", "Distance r from the centre"), ("r = " + rt.seqNumber(r, 2, true)), rt.binding(self, "radius"), new rt.Range(0.25, 2.75, true), 0.25);
let $__builder2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = MultiReadout(rt.text("Rechteck: dr · dφ", "Rectangle: dr · dφ"), rt.seqNumber((dr * dphi), 3, true));
let $__builder1$2 = MultiReadout(rt.text("Ringstück: r · dr · dφ", "Ring piece: r · dr · dφ"), rt.seqNumber(((r * dr) * dphi), 3, true), SeqColor_bad());
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqStatus(((r === 1) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good), ((r === 1) ? rt.text("Bei r = 1 sind beide Flächen zufällig gleich groß. Schiebe nach außen und nach innen.", "At r = 1 both areas happen to be equal. Slide outwards and inwards.") : ((r > 1) ? rt.text(("" + ("Links hat sich nichts geändert. Rechts ist das Stück jetzt ") + rt.seqNumber(r) + ("-mal so groß, genau der Wert von r.")), ("" + ("Nothing changed on the left. On the right the piece is now ") + rt.seqNumber(r) + (" times as large, exactly the value of r."))) : rt.text(("" + ("Nahe der Mitte schrumpft das Stück auf das ") + rt.seqNumber(r) + ("-Fache. Auch das ist genau der Wert von r.")), ("" + ("Near the centre the piece shrinks to ") + rt.seqNumber(r) + (" times its size. Again exactly the value of r."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.radius);
return $__builder0$3;
}
export const MultiStretchVisual = rt.struct("MultiStretchVisual", 'view', [{ n: "map", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.4 }], { body: (self) => MultiStretchVisual_body(self) });
export function MultiStretchVisual_image(self, u, v) {
$W2: { const $s1 = self.map;
if (rt.eq(0, $s1)) {
return [(u + v), v];
break $W2; }
if (rt.eq(1, $s1)) {
return [(u - v), (u + v)];
break $W2; }
{
return [((3 * u) * Math.cos(v)), ((2 * u) * Math.sin(v))];
break $W2; }
}
}
export function MultiStretchVisual_columns(self, u, v) {
$W2: { const $s1 = self.map;
if (rt.eq(0, $s1)) {
return [[1, 0], [1, 1]];
break $W2; }
if (rt.eq(1, $s1)) {
return [[1, 1], [(-1), 1]];
break $W2; }
{
return [[(3 * Math.cos(v)), (2 * Math.sin(v))], [(((-3) * u) * Math.sin(v)), ((2 * u) * Math.cos(v))]];
break $W2; }
}
}
export function MultiStretchVisual_body(self) {
let u = self.position;
let isEllipse = (self.map === 2);
let vMax = (isEllipse ? (Math.PI / 2) : 1);
let v = (vMax * 0.4); let du = 0.2; let dv = (vMax * 0.2);
let cols = MultiStretchVisual_columns(self, u, v);
let factor = Math.abs(((cols[0][0] * cols[1][1]) - (cols[1][0] * cols[0][1])));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(x=u+v,\\;y=v\\)", "\\(x=u-v,\\;y=u+v\\)", rt.text("Ellipse", "Ellipse")], rt.binding(self, "map"));
let $__builder1 = SeqPlot(208, rt.text(("" + ("Eine Zelle im Gitter und ihr Bild, Flächenfaktor ") + rt.seqNumber(factor)), ("" + ("A grid cell and its image, area factor ") + rt.seqNumber(factor))), ((context, size) => {
let left = 12; let w = 96; let base = (size.height - 28);
function a(uu, vv) {
return rt.point((left + (w * uu)), (base - (w * (vv / vMax))));
}
let unit = ((self.map === 0) ? 92 : ((self.map === 1) ? 80 : 61));
let origin = rt.point(((self.map === 1) ? (size.width - 98) : ((size.width - 14) - (unit * ((self.map === 0) ? 2 : 3)))), base);
function b(uu$2, vv$2) {
let p = MultiStretchVisual_image(self, uu$2, vv$2);
return rt.point((origin.x + (unit * p[0])), (origin.y - (unit * p[1])));
}
let faint = rt.alpha(rt.color.tertiary, 0.6);
$L1: for (const k of rt.iter(new rt.Range(0, 5, true))) {

let t = (k / 5);
Ctx_seqLine(context, a(t, 0), a(t, vMax), faint, 1);
Ctx_seqLine(context, a(0, (t * vMax)), a(1, (t * vMax)), faint, 1);
Ctx_multiShape(context, rt.seq.map(new rt.Range(0, 20, true), (($0) => b(t, ((vMax * $0) / 20)))), undefined, faint, undefined, undefined, false);
Ctx_multiShape(context, rt.seq.map(new rt.Range(0, 20, true), (($0$2) => b(($0$2 / 20), (t * vMax)))), undefined, faint, undefined, undefined, false);
}
Ctx_multiShape(context, [a(u, v), a((u + du), v), a((u + du), (v + dv)), a(u, (v + dv))], SeqColor_marker(), rt.color.navy);
let low = rt.seq.map(new rt.Range(0, 8, true), (($0$3) => b((u + ((du * $0$3) / 8)), v)));
let out = rt.seq.map(new rt.Range(0, 8, true), (($0$4) => b((u + du), (v + ((dv * $0$4) / 8)))));
let high = rt.seq.map(new rt.Range(0, 8, true), (($0$5) => b((u + ((du * (8 - $0$5)) / 8)), (v + dv))));
let back = rt.seq.map(new rt.Range(0, 8, true), (($0$6) => b(u, (v + ((dv * (8 - $0$6)) / 8)))));
Ctx_multiShape(context, rt.seq.concat(rt.seq.concat(rt.seq.concat(low, out), high), back), SeqColor_marker(), rt.color.navy);
let start = b(u, v);
function step(c, d) {
return rt.point((start.x + (unit * (c[0] * d))), (start.y - (unit * (c[1] * d))));
}
let first = step(cols[0], du); let second = step(cols[1], dv);
let far = rt.point(((first.x + second.x) - start.x), ((first.y + second.y) - start.y));
Ctx_multiShape(context, [start, first, far, second], undefined, SeqColor_bad(), 1.6, true);
Ctx_multiArrow(context, start, first, SeqColor_point());
Ctx_multiArrow(context, start, second, SeqColor_good());
Ctx_seqLabel(context, rt.text("Zahlen (u, v)", "Numbers (u, v)"), rt.point((left + (w / 2)), (size.height - 11)), undefined, rt.color.ink, 12, true);
Ctx_seqLabel(context, rt.text("Ebene (x, y)", "Plane (x, y)"), rt.point((size.width - 98), (size.height - 11)), undefined, rt.color.ink, 12, true);
}));
let $__builder2 = SeqSlider(rt.text("Lage der Zelle", "Position of the cell"), ("u = " + rt.seqNumber(u, 1)), rt.binding(self, "position"), new rt.Range(0, 0.8, true), 0.1);
let $__builder3 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = MultiReadout(rt.text("Blauer Pfeil (nach u)", "Blue arrow (along u)"), MultiStretchVisual_vector(self, cols[0]), SeqColor_point());
let $__builder1$2 = MultiReadout(rt.text("Grüner Pfeil (nach v)", "Green arrow (along v)"), MultiStretchVisual_vector(self, cols[1]), SeqColor_good());
let $__builder2$2 = MultiReadout(rt.text("Flächenfaktor |det J|", "Area factor |det J|"), rt.seqNumber(factor));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder4 = SeqStatus(((isEllipse && (u > 0.45)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.map === 0) ? rt.text("Die Zelle wird schief, aber ihre Fläche bleibt gleich. Der Faktor ist überall 1.", "The cell is slanted, but its area stays the same. The factor is 1 everywhere.") : ((self.map === 1) ? rt.text("Gedreht und gestreckt: Jede Zelle wird doppelt so groß, egal wo sie liegt.", "Turned and stretched: every cell doubles in size, wherever it lies.") : rt.text("Hier hängt der Faktor vom Ort ab, er ist 6u. Das orange Parallelogramm passt nur ungefähr, bei kleineren Zellen immer besser.", "Here the factor depends on the place, it is 6u. The orange parallelogram only fits roughly, and better the smaller the cells are."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.position);
return $__builder0$3;
}
export function MultiStretchVisual_vector(self, c) {
return (((("(" + rt.seqNumber(c[0], 1)) + " | ") + rt.seqNumber(c[1], 1)) + ")");
}
export const MultiSphereVisual = rt.struct("MultiSphereVisual", 'view', [{ n: "theta", w: 'State', d: () => 90.0 }, { n: "radius", w: 'State', d: () => 1.6 }], { body: (self) => MultiSphereVisual_body(self) });
export function MultiSphereVisual_body(self) {
let t = ((self.theta * Math.PI) / 180); let r = self.radius;
let dr = 0.4; let d = (Math.PI / 9);
let axis = (r * Math.sin(t));
let volume = (((((r * r) * Math.sin(t)) * dr) * d) * d);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(256, rt.text(("" + ("Kugel mit einem kleinen Raumstück im Abstand ") + rt.seqNumber(r) + (" und Winkel ") + rt.seqNumber(self.theta, 0) + (" Grad vom Nordpol")), ("" + ("Sphere with a small piece of space at distance ") + rt.seqNumber(r) + (" and angle ") + rt.seqNumber(self.theta, 0) + (" degrees from the north pole"))), ((context, size) => {
let unit = 62; let center = rt.point((size.width / 2), (size.height / 2));
let tilt = 0.32;
function p(rr, th, ph) {
let toward = ((rr * Math.sin(th)) * Math.cos(ph)); let side = ((rr * Math.sin(th)) * Math.sin(ph)); let up = (rr * Math.cos(th));
let screenUp = ((up * Math.cos(tilt)) - (toward * Math.sin(tilt)));
return rt.point((center.x + (unit * side)), (center.y - (unit * screenUp)));
}
let big = 1.8;
let faint = rt.alpha(rt.color.tertiary, 0.7);
let outline = rt.rect((center.x - (unit * big)), (center.y - (unit * big)), ((2 * unit) * big), ((2 * unit) * big));
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), outline), rt.alpha(SeqColor_point(), 0.08));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), outline), faint, 1.4);
Ctx_multiShape(context, rt.seq.map(new rt.Range(0, 60, true), (($0) => p(big, (Math.PI / 2), (((2 * Math.PI) * $0) / 60)))), undefined, faint, 1);
Ctx_seqLine(context, p(2.0, 0, 0), p(2.0, Math.PI, 0), rt.color.secondary, 1.4);
Ctx_seqLabel(context, "z", rt.point((p(2.0, 0, 0).x + 10), (p(2.0, 0, 0).y + 2)), undefined, rt.color.ink, 13, true);
let f0 = 0.6; let f1 = (f0 + d); let r0 = (r - (dr / 2)); let r1 = (r + (dr / 2)); let t0 = (t - (d / 2)); let t1 = (t + (d / 2));
let onAxis = rt.point(center.x, p((((r * Math.cos(t)) >= 0) ? (r * Math.cos(t)) : ((-r) * Math.cos(t))), (((r * Math.cos(t)) >= 0) ? 0 : Math.PI), 0).y);
Ctx_seqLine(context, center, p(r0, t, f0), rt.color.secondary, 1.4);
Ctx_seqLine(context, onAxis, p(r, t, f0), SeqColor_bad(), 1.6, true);
function edge(from, to) {
return rt.seq.map(new rt.Range(0, 8, true), ((k) => {
let s = (k / 8);
return p((from[0] + ((to[0] - from[0]) * s)), (from[1] + ((to[1] - from[1]) * s)), (from[2] + ((to[2] - from[2]) * s)));
}));
}
function face(a, b, c, e, opacity) {
Ctx_multiShape(context, rt.seq.concat(rt.seq.concat(rt.seq.concat(edge(a, b), edge(b, c)), edge(c, e)), edge(e, a)), rt.alpha(SeqColor_marker(), opacity), rt.alpha(rt.color.ink, 0.45), 0.9);
}
face([r0, t0, f0], [r0, t0, f1], [r0, t1, f1], [r0, t1, f0], 0.35);
face([r0, t0, f1], [r1, t0, f1], [r1, t1, f1], [r0, t1, f1], 0.35);
face([r0, t0, f0], [r1, t0, f0], [r1, t0, f1], [r0, t0, f1], 0.6);
face([r0, t1, f0], [r1, t1, f0], [r1, t1, f1], [r0, t1, f1], 0.6);
face([r0, t0, f0], [r1, t0, f0], [r1, t1, f0], [r0, t1, f0], 0.75);
face([r1, t0, f0], [r1, t0, f1], [r1, t1, f1], [r1, t1, f0], 0.75);
Ctx_multiShape(context, edge([r0, t1, f0], [r1, t1, f0]), undefined, SeqColor_point(), 3.5, undefined, false);
Ctx_multiShape(context, edge([r1, t0, f0], [r1, t1, f0]), undefined, SeqColor_good(), 3.5, undefined, false);
Ctx_multiShape(context, edge([r1, t, f0], [r1, t, f1]), undefined, SeqColor_bad(), 3.5, undefined, false);
Ctx_seqLabel(context, rt.text("Nordpol", "North pole"), rt.point((p(2.0, 0, 0).x - 8), (p(2.0, 0, 0).y + 2)), rt.unit.trailing, undefined, 11);
}));
let $__builder1 = SeqSlider(rt.text("Kippwinkel ϑ ab Nordpol", "Tilt ϑ from the north pole"), (("ϑ = " + rt.seqNumber(self.theta, 0)) + "°"), rt.binding(self, "theta"), new rt.Range(15, 165, true), 5);
let $__builder2 = SeqSlider(rt.text("Abstand r vom Mittelpunkt", "Distance r from the centre"), ("r = " + rt.seqNumber(r, 1)), rt.binding(self, "radius"), new rt.Range(0.4, 1.6, true), 0.1);
let $__builder3$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = MultiReadout(rt.text("Blau, nach außen: dr", "Blue, outwards: dr"), rt.seqNumber(dr, 2, true), SeqColor_point());
let $__builder1$2 = MultiReadout(rt.text("Grün, kippen: r · dϑ", "Green, tilting: r · dϑ"), rt.seqNumber((r * d), 2, true), SeqColor_good());
let $__builder2$2 = MultiReadout(rt.text("Orange, drehen: r · sin ϑ · dφ", "Orange, turning: r · sin ϑ · dφ"), rt.seqNumber((axis * d), 2, true), SeqColor_bad());
let $__builder3 = MultiReadout(rt.text("Volumen, etwa", "Volume, roughly"), rt.seqNumber(volume, 3, true));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3);
}));
let $__builder4 = SeqStatus((((self.theta <= 30) || (self.theta >= 150)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (((self.theta <= 30) || (self.theta >= 150)) ? rt.text("Nahe am Pol ist es nicht weit bis zur Achse. Beim Drehen kommt man kaum voran, das Stück wird schmal.", "Near the pole the axis is close. Turning hardly gets you anywhere, so the piece becomes narrow.") : ((self.theta === 90) ? rt.text("Am Äquator ist der Abstand zur Achse am größten, nämlich r. Kippe zum Pol: Welche Kante schrumpft?", "At the equator the distance to the axis is largest, namely r. Tilt towards the pole: which edge shrinks?") : rt.text(("" + ("Die gestrichelte Linie ist der Abstand zur Achse, r · sin ϑ = ") + rt.seqNumber(axis) + (". Nur die orange Kante hängt von ihm ab.")), ("" + ("The dashed line is the distance to the axis, r · sin ϑ = ") + rt.seqNumber(axis) + (". Only the orange edge depends on it."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4);
})), "selection", self.theta);
return $__builder0$3;
}
export const MultiBalanceVisual = rt.struct("MultiBalanceVisual", 'view', [{ n: "support", w: 'State', d: () => 2.0 }], { body: (self) => MultiBalanceVisual_body(self) });
export function MultiBalanceVisual_body(self) {
let s = self.support;
let left = (10 * (((((s * s) * s) * s) / 4) + ((4.5 * s) * s)));
let right = (left + (1000 * (2.64 - s)));
let massLeft = (200 * MultiSnow_volume(s));
let isBalanced = (Math.abs((s - 2.64)) < 0.011);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Dach mit Schnee auf einer Stütze bei x gleich ") + rt.seqNumber(s)), ("" + ("Roof with snow on one support at x equals ") + rt.seqNumber(s))), ((context, size) => {
let unit = 64;
let ground = (size.height - 26); let pivot = rt.point(((size.width / 2) + (unit * (s - 2))), (ground - 34));
let most = (30 / (unit * ((s < 2.64) ? (4 - s) : s)));
let angle = (isBalanced ? 0 : Math.max((-most), Math.min(most, ((2.64 - s) * 0.22))));
function p(x, z) {
let along = (unit * (x - s));
return rt.point(((pivot.x + (along * Math.cos(angle))) + (z * Math.sin(angle))), ((pivot.y + (along * Math.sin(angle))) - (z * Math.cos(angle))));
}
function snow(a, b) {
let top = rt.seq.map(new rt.Range(0, 24, true), ((k) => {
let x$2 = (a + (((b - a) * k) / 24));
return p(x$2, (6 + (40 * MultiSnow_slice(x$2))));
}));
return rt.seq.concat(rt.seq.concat([p(a, 6)], top), [p(b, 6)]);
}
Ctx_seqLine(context, rt.point(10, ground), rt.point((size.width - 10), ground), rt.color.secondary, 1.5);
Ctx_multiShape(context, snow(0, s), rt.alpha(SeqColor_point(), 0.3), SeqColor_point(), 1.5);
Ctx_multiShape(context, snow(s, 4), rt.alpha(SeqColor_point(), 0.55), SeqColor_point(), 1.5);
Ctx_multiShape(context, [p(0, 0), p(4, 0), p(4, 6), p(0, 6)], rt.color.ink);
Ctx_multiShape(context, [pivot, rt.point((pivot.x - 15), ground), rt.point((pivot.x + 15), ground)], (isBalanced ? SeqColor_good() : SeqColor_marker()), rt.color.navy);
$L1: for (const k$2 of rt.iter(new rt.Range(0, 4, true))) {

Ctx_seqLabel(context, ("" + rt.int(k$2)), rt.point(((size.width / 2) + (unit * (k$2 - 2))), (size.height - 11)));
}
Ctx_seqLabel(context, (rt.seqNumber(massLeft, 0) + " kg"), p((s / 2), 18), undefined, rt.color.ink, 12, true);
Ctx_seqLabel(context, (rt.seqNumber((1000 - massLeft), 0) + " kg"), p(((s + 4) / 2), 18), undefined, rt.color.ink, 12, true);
}));
let $__builder1 = SeqSlider(rt.text("Stütze bei x", "Support at x"), (rt.seqNumber(s, 2, true) + " m"), rt.binding(self, "support"), new rt.Range(1.4, 3.3, true), 0.02);
let $__builder2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = MultiReadout(rt.text("Drehwirkung links", "Turning effect left"), (rt.seqNumber(left, 0) + " kg·m"));
let $__builder1$2 = MultiReadout(rt.text("Drehwirkung rechts", "Turning effect right"), (rt.seqNumber(right, 0) + " kg·m"));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3;
if (isBalanced) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Gleichgewicht bei x = 2,64. Links liegen nur ") + rt.seqNumber(massLeft, 0) + (" kg, aber sie sitzen im Schnitt weiter weg von der Stütze.")), ("" + ("Balance at x = 2.64. Only ") + rt.seqNumber(massLeft, 0) + (" kg lie on the left, but on average they sit further from the support."))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, ((s < 2.64) ? rt.text("Das Dach kippt nach rechts. Schiebe die Stütze zur schweren Seite.", "The roof tips to the right. Move the support towards the heavy side.") : rt.text("Zu weit. Jetzt kippt das Dach nach links.", "Too far. Now the roof tips to the left.")));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", isBalanced, ((_u, now) => now));
return $__builder0$3;
}
