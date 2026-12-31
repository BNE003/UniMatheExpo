// Erzeugt mit `npm run port-visuals` aus LessonOptimizationVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function Ctx_optCurve(self, scale, a, b, color, width = 3, f) {
let path = rt.paths.empty();
let isOpen = false;
$L1: for (const i of rt.iter(new rt.Range(0, 140, true))) {

let x = (a + (((b - a) * i) / 140)); let y = f(x);
if (!(Number.isFinite(y) && (y >= scale.y.lowerBound) && (y <= scale.y.upperBound))) {
isOpen = false;
continue $L1;
}
if (isOpen) {
(path = rt.paths.line(path, SeqScale_point(scale, x, y)));
} else {
(path = rt.paths.move(path, SeqScale_point(scale, x, y)));
isOpen = true;
}
}
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round"));
}
export function Ctx_optArea(self, points, color, line = null, width = 2) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
(path = rt.paths.close(path));
rt.ctx.fill(self, path, color);
{ let $c1, line$2; if (($c1 = line, true) && $c1 != null && (line$2 = $c1, true)) {
rt.ctx.stroke(self, path, line$2, rt.strokeStyle(width, undefined, "round"));
} }
}
export function Ctx_optCan(self, centerX, ground, radius, height, lid = 2.5) {
let tilt = (radius * 0.24);
function ellipse(y) {
return rt.paths.ellipse(rt.paths.empty(), rt.rect((centerX - radius), (y - tilt), (2 * radius), (2 * tilt)));
}
let bottom = (ground - tilt); let top = (bottom - height);
rt.ctx.fill(self, ellipse(bottom), rt.alpha(SeqColor_point(), 0.28));
rt.ctx.fill(self, rt.paths.rect(rt.paths.empty(), rt.rect((centerX - radius), top, (2 * radius), height)), rt.alpha(SeqColor_point(), 0.28));
Ctx_seqLine(self, rt.point((centerX - radius), top), rt.point((centerX - radius), bottom), SeqColor_point(), 2);
Ctx_seqLine(self, rt.point((centerX + radius), top), rt.point((centerX + radius), bottom), SeqColor_point(), 2);
let front = rt.paths.empty();
(front = rt.paths.lines(front, rt.seq.map(new rt.Range(0, 24, true), ((i) => {
let t = ((Math.PI * i) / 24);
return rt.point((centerX - (radius * Math.cos(t))), (bottom + (tilt * Math.sin(t))));
}))));
rt.ctx.stroke(self, front, SeqColor_point(), lid);
rt.ctx.fill(self, ellipse(top), rt.color.card);
rt.ctx.fill(self, ellipse(top), rt.alpha(SeqColor_point(), 0.5));
rt.ctx.stroke(self, ellipse(top), SeqColor_point(), lid);
}
export const OptReadout = rt.struct("OptReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => OptReadout_body(self) });
export function OptReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(22, "display")), self.color)), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const OptCanVisual = rt.struct("OptCanVisual", 'view', [{ n: "radius", w: 'State', d: () => 2.0 }, { n: "best", w: 'State', d: () => 355.1 }], { body: (self) => OptCanVisual_body(self) });
export function OptCanVisual_lids(r) {
return (((2 * Math.PI) * r) * r);
}
export function OptCanVisual_side(r) {
return (660 / r);
}
export function OptCanVisual_body(self) {
let r = self.radius; let height = (330 / ((Math.PI * r) * r));
let lids = OptCanVisual_lids(r); let side = OptCanVisual_side(r); let total = (lids + side);
let found = (total < 264.45);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text(("" + ("Dose mit Radius ") + rt.seqNumber(r) + (" und Höhe ") + rt.seqNumber(height, 1) + (" Zentimeter, Blech ") + rt.seqNumber(total, 0) + (" Quadratzentimeter")), ("" + ("Can with radius ") + rt.seqNumber(r) + (" and height ") + rt.seqNumber(height, 1) + (" centimetres, sheet ") + rt.seqNumber(total, 0) + (" square centimetres"))), ((context, size) => {
let unit = 7.4; let ground = (size.height - 26);
Ctx_optCan(context, 78, ground, (r * unit), (height * unit));
Ctx_seqLabel(context, rt.text(("" + rt.seqNumber((2 * r), 1) + (" cm breit, ") + rt.seqNumber(height, 1) + (" cm hoch")), ("" + rt.seqNumber((2 * r), 1) + (" cm wide, ") + rt.seqNumber(height, 1) + (" cm tall"))), rt.point(10, (size.height - 11)), rt.unit.leading, rt.color.ink, 12, true);
let x = 176; let width = 44; let perArea = 0.53;
let sideHeight = (side * perArea); let lidHeight = (lids * perArea);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(x, (ground - sideHeight), width, sideHeight)), rt.alpha(SeqColor_point(), 0.4));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(x, ((ground - sideHeight) - lidHeight), width, lidHeight)), SeqColor_point());
Ctx_seqLabel(context, rt.text("Deckel + Boden", "Lid + base"), rt.point(((x + width) + 8), (((ground - sideHeight) - (lidHeight / 2)) - 7)), rt.unit.leading, undefined, 11);
Ctx_seqLabel(context, (rt.seqNumber(lids, 0) + " cm²"), rt.point(((x + width) + 8), (((ground - sideHeight) - (lidHeight / 2)) + 7)), rt.unit.leading, rt.color.ink, 12, true);
Ctx_seqLabel(context, rt.text("Mantel", "Side"), rt.point(((x + width) + 8), ((ground - (sideHeight / 2)) - 7)), rt.unit.leading, undefined, 11);
Ctx_seqLabel(context, (rt.seqNumber(side, 0) + " cm²"), rt.point(((x + width) + 8), ((ground - (sideHeight / 2)) + 7)), rt.unit.leading, rt.color.ink, 12, true);
}));
let $__builder1 = OptReadout(rt.text("Blech insgesamt", "Sheet in total"), (rt.seqNumber(total, 1, true) + " cm²"), (found ? SeqColor_good() : rt.color.ink));
let $__builder2 = OptReadout(rt.text("Dein bester Versuch", "Your best try"), (rt.seqNumber(self.best, 1, true) + " cm²"));
let $__builder3 = SeqSlider("Radius r", (("r = " + rt.seqNumber(r, 2, true)) + " cm"), ({ get: (() => self.radius), set: (($0) => {
self.radius = $0;
self.best = Math.min(self.best, (OptCanVisual_lids($0) + OptCanVisual_side($0)));
}) }), new rt.Range(2, 6, true), 0.05);
let $__builder4 = SeqStatus((found ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (found ? rt.text("Sparsamer geht es kaum. Diese Dose ist fast genau so hoch wie breit. Sieht so eine Getränkedose aus?", "It hardly gets more economical. This can is almost exactly as tall as it is wide. Is that what a drinks can looks like?") : ((r < 3.3) ? rt.text("Schlanke Dose: Der Deckel ist klein, dafür ist der Mantel riesig.", "Slim can: the lid is small, but the side is huge.") : ((r > 4.3) ? rt.text("Flache Dose: Der Mantel ist niedrig, dafür kosten Deckel und Boden viel Blech.", "Flat can: the side is low, but lid and base cost a lot of sheet.") : rt.text("Schon nah dran. Findest du eine Dose mit noch etwas weniger Blech?", "Close already. Can you find a can with slightly less sheet?")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", found, ((_u, now) => now));
return $__builder0$2;
}
export const OptFenceVisual = rt.struct("OptFenceVisual", 'view', [{ n: "width", w: 'State', d: () => 8.0 }], { body: (self) => OptFenceVisual_body(self) });
export function OptFenceVisual_body(self) {
let x = self.width; let y = (100 - (2 * x)); let area = (x * y);
let isBest = (Math.abs((x - 25)) < 0.01); let isEmpty = (area < 0.01);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(196, rt.text(("" + ("Weide ") + rt.seqNumber(x, 1) + (" mal ") + rt.seqNumber(y, 1) + (" Meter an einer Mauer")), ("" + ("Pasture ") + rt.seqNumber(x, 1) + (" by ") + rt.seqNumber(y, 1) + (" metres along a wall"))), ((context, size) => {
let unit = 2.8; let middle = (size.width / 2); let wall = 20;
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(0, 0, size.width, wall)), rt.alpha(rt.color.tertiary, 0.55));
Ctx_seqLabel(context, rt.text("Mauer", "Wall"), rt.point(middle, (wall / 2)), undefined, rt.color.ink, undefined, true);
let left = (middle - ((unit * y) / 2)); let right = (middle + ((unit * y) / 2)); let bottom = (wall + (unit * x));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(left, wall, (right - left), (bottom - wall))), rt.alpha(SeqColor_good(), 0.2));
$L2: for (const $i1 of rt.iter([[rt.point(left, wall), rt.point(left, bottom)], [rt.point(left, bottom), rt.point(right, bottom)], [rt.point(right, bottom), rt.point(right, wall)]])) {
if (!(true)) continue; let a = $i1[0]; let b = $i1[1];
Ctx_seqLine(context, a, b, SeqColor_point(), 4);
}
Ctx_seqLabel(context, ("" + ("y = ") + rt.seqNumber(y, 1) + (" m")), rt.point(middle, (bottom + 13)), undefined, rt.color.ink, 13, true);
let beside = (y < 68);
Ctx_seqLabel(context, ("" + ("x = ") + rt.seqNumber(x, 1) + (" m")), rt.point((beside ? (right + 8) : (right - 8)), Math.max(((wall + bottom) / 2), (wall + 10))), (beside ? rt.unit.leading : rt.unit.trailing), rt.color.ink, 13, true);
}));
let $__builder1 = SeqPlot(140, rt.text("Graph der Fläche in Abhängigkeit von x", "Graph of the area depending on x"), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range(0, 50, true), new rt.Range(0, 1400, true), size$2);
Ctx_seqAxes(context$2, scale, [0, 10, 20, 30, 40, 50], [0, 500, 1000], 0);
Ctx_optCurve(context$2, scale, 0, 50, SeqColor_point(), undefined, (($0) => ($0 * (100 - (2 * $0)))));
Ctx_seqLine(context$2, SeqScale_point(scale, x, 0), SeqScale_point(scale, x, area), SeqColor_marker(), 3);
Ctx_seqDot(context$2, SeqScale_point(scale, x, area), (isBest ? SeqColor_good() : SeqColor_marker()), 6);
}));
let $__builder2 = OptReadout(rt.text("Fläche der Weide", "Area of the pasture"), (rt.seqNumber(area, 1) + " m²"), (isBest ? SeqColor_good() : rt.color.ink));
let $__builder3 = SeqSlider(rt.text("Abstand x von der Mauer", "Distance x from the wall"), (("x = " + rt.seqNumber(x, 1)) + " m"), rt.binding(self, "width"), new rt.Range(0, 50, true));
let $__builder4 = SeqStatus((isBest ? SeqStatus_Mood.good : (isEmpty ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), (isBest ? rt.text("Der höchste Punkt des Graphen: 1250 m². Die Weide ist dann doppelt so lang wie tief.", "The highest point of the graph: 1250 m². The pasture is then twice as long as it is deep.") : (isEmpty ? rt.text("Hier bleibt keine Weide übrig. Weiter als 0 bis 50 kann x nicht gehen.", "No pasture is left here. x cannot go beyond 0 to 50.") : rt.text("Oben die Weide, unten ihre Fläche als Punkt auf einem Graphen. Wo liegt der höchste Punkt?", "Above the pasture, below its area as a point on a graph. Where is the highest point?"))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isBest, ((_u, now) => now));
return $__builder0$2;
}
export const OptArchVisual = rt.struct("OptArchVisual", 'view', [{ n: "corner", w: 'State', d: () => 0.5 }, { n: "best", w: 'State', d: () => 11.75 }], { body: (self) => OptArchVisual_body(self) });
export function OptArchVisual_area(x) {
return ((2 * x) * (12 - (x * x)));
}
export function OptArchVisual_body(self) {
let x = self.corner; let y = (12 - (x * x)); let area = OptArchVisual_area(x);
let isBest = (Math.abs((x - 2)) < 0.01);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text(("" + ("Rechteck der Breite ") + rt.seqNumber((2 * x), 1) + (" und Höhe ") + rt.seqNumber(y) + (" unter einer Parabel")), ("" + ("Rectangle of width ") + rt.seqNumber((2 * x), 1) + (" and height ") + rt.seqNumber(y) + (" under a parabola"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-4.2), 4.2, true), new rt.Range(0, 13.4, true), size);
Ctx_seqAxes(context, scale, [(-3), (-2), (-1), 0, 1, 2, 3], [0, 4, 8, 12], 0);
Ctx_optArea(context, [SeqScale_point(scale, (-x), 0), SeqScale_point(scale, (-x), y), SeqScale_point(scale, x, y), SeqScale_point(scale, x, 0)], rt.alpha((isBest ? SeqColor_good() : SeqColor_point()), 0.2), (isBest ? SeqColor_good() : SeqColor_point()), 2.5);
Ctx_optCurve(context, scale, (-Math.sqrt(12)), Math.sqrt(12), rt.color.tertiary, undefined, (($0) => (12 - ($0 * $0))));
Ctx_seqDot(context, SeqScale_point(scale, x, y), SeqColor_marker(), 7);
Ctx_seqLabel(context, ("" + "(" + rt.seqNumber(x) + (" | ") + rt.seqNumber(y) + (")")), ((x > 2.02) ? rt.point((SeqScale_x_2(scale, x) - 22), (SeqScale_y_2(scale, y) - 15)) : rt.point((SeqScale_x_2(scale, x) + 12), (SeqScale_y_2(scale, y) - 9))), ((x > 2.02) ? rt.unit.trailing : rt.unit.leading), rt.color.ink, 12, true);
}));
let $__builder1 = OptReadout(rt.text(("" + ("Fläche ") + rt.seqNumber((2 * x), 1) + (" · ") + rt.seqNumber(y)), ("" + ("Area ") + rt.seqNumber((2 * x), 1) + (" · ") + rt.seqNumber(y))), rt.seqNumber(area, 2), (isBest ? SeqColor_good() : rt.color.ink));
let $__builder2 = OptReadout(rt.text("Dein bester Versuch", "Your best try"), rt.seqNumber(self.best, 2));
let $__builder3 = SeqSlider(rt.text("Rechte Ecke x", "Right corner x"), ("x = " + rt.seqNumber(x, 2, true)), ({ get: (() => self.corner), set: (($0$2) => {
self.corner = $0$2;
self.best = Math.max(self.best, OptArchVisual_area($0$2));
}) }), new rt.Range(0, 3.45, true), 0.05);
let $__builder4 = SeqStatus((isBest ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isBest ? rt.text("Fläche 32, mehr geht nicht. Breite 4, Höhe 8. Die Breite ist 2x, weil das Rechteck nach beiden Seiten reicht.", "Area 32, there is no more. Width 4, height 8. The width is 2x, because the rectangle extends to both sides.") : ((x < 1.7) ? rt.text("Hoch, aber schmal. Lohnt es sich, breiter zu werden?", "Tall but narrow. Is it worth getting wider?") : ((x > 2.3) ? rt.text("Breit, aber flach. Hier kostet jeder Schritt nach außen viel Höhe.", "Wide but flat. Here every step outwards costs a lot of height.") : rt.text("Hier ändert sich die Fläche kaum noch. Das Maximum ist nah.", "Here the area hardly changes any more. The maximum is close.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isBest, ((_u, now) => now));
return $__builder0$2;
}
export const OptBoxVisual = rt.struct("OptBoxVisual", 'view', [{ n: "cut", w: 'State', d: () => 0.6 }, { n: "best", w: 'State', d: () => 69.984 }], { body: (self) => OptBoxVisual_body(self) });
export function OptBoxVisual_volume(x) {
return ((x * (12 - (2 * x))) * (12 - (2 * x)));
}
export function OptBoxVisual_body(self) {
let x = self.cut; let base = (12 - (2 * x)); let volume = OptBoxVisual_volume(x);
let isBest = (Math.abs((x - 2)) < 0.01); let isEmpty = (volume < 0.01);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text(("" + ("Blech mit ausgeschnittenen Ecken der Seite ") + rt.seqNumber(x, 1) + (" und die gefaltete Schachtel")), ("" + ("Sheet with corners of side ") + rt.seqNumber(x, 1) + (" cut out, and the folded box"))), ((context, size) => {
let unit = 10.6; let left = 14; let top = 32;
function sheet(u, v) {
return rt.point((left + (unit * u)), (top + (unit * v)));
}
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(sheet(0, 0), rt.size((12 * unit), (12 * unit)))), rt.alpha(SeqColor_point(), 0.18));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(sheet(x, x), rt.size((base * unit), (base * unit)))), rt.alpha(SeqColor_point(), 0.4));
$L1: for (const u$2 of rt.iter([0, (12 - x)])) {

$L2: for (const v$2 of rt.iter([0, (12 - x)])) {

rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(sheet(u$2, v$2), rt.size((x * unit), (x * unit)))), rt.alpha(rt.color.tertiary, 0.6));
}
}
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(sheet(0, 0), rt.size((12 * unit), (12 * unit)))), SeqColor_point(), 2);
Ctx_seqLabel(context, rt.text("Blech 12 × 12", "Sheet 12 × 12"), rt.point((left + (6 * unit)), 17), undefined, undefined, 12, true);
let s = 7.2; let origin = rt.point(240, 106);
function corner(u$3, v$3, h) {
let half = ((s * base) / 2); let lift = (s * (h - (x / 2)));
let across = ((0.866 * (u$3 - v$3)) * half); let down = ((0.5 * (u$3 + v$3)) * half);
return rt.point((origin.x + across), ((origin.y + down) - lift));
}
let edge = SeqColor_point();
Ctx_optArea(context, [corner((-1), (-1), 0), corner(1, (-1), 0), corner(1, 1, 0), corner((-1), 1, 0)], rt.alpha(SeqColor_point(), 0.4), edge, 1.5);
$L4: for (const $i3 of rt.iter([[[(-1.0), (-1.0)], [1.0, (-1.0)], 0.3], [[(-1.0), (-1.0)], [(-1.0), 1.0], 0.22], [[1.0, (-1.0)], [1.0, 1.0], 0.16], [[(-1.0), 1.0], [1.0, 1.0], 0.16]])) {
if (!(true)) continue; let a = $i3[0]; let b = $i3[1]; let shade = $i3[2];
Ctx_optArea(context, [corner(a[0], a[1], 0), corner(b[0], b[1], 0), corner(b[0], b[1], x), corner(a[0], a[1], x)], rt.alpha(SeqColor_point(), shade), edge, 1.5);
}
Ctx_seqLabel(context, rt.text("Schachtel", "Box"), rt.point(origin.x, 17), undefined, undefined, 12, true);
}));
let $__builder1 = OptReadout(rt.text(("" + ("Volumen ") + rt.seqNumber(x, 1) + (" · ") + rt.seqNumber(base, 1) + (" · ") + rt.seqNumber(base, 1)), ("" + ("Volume ") + rt.seqNumber(x, 1) + (" · ") + rt.seqNumber(base, 1) + (" · ") + rt.seqNumber(base, 1))), (rt.seqNumber(volume, 1) + " cm³"), (isBest ? SeqColor_good() : rt.color.ink));
let $__builder2 = OptReadout(rt.text("Dein bester Versuch", "Your best try"), (rt.seqNumber(self.best, 1) + " cm³"));
let $__builder3 = SeqSlider(rt.text("Seite x der Ecken", "Side x of the corners"), (("x = " + rt.seqNumber(x, 1, true)) + " cm"), ({ get: (() => self.cut), set: (($0) => {
self.cut = $0;
self.best = Math.max(self.best, OptBoxVisual_volume($0));
}) }), new rt.Range(0, 6, true), 0.1);
let $__builder4 = SeqStatus((isBest ? SeqStatus_Mood.good : (isEmpty ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), (isBest ? rt.text("128 cm³ bei x = 2. Boden 8 mal 8, Höhe 2. Ob das wirklich das Maximum ist, prüfen wir gleich mit einer Rechnung.", "128 cm³ at x = 2. Base 8 by 8, height 2. We will check by calculation whether this really is the maximum.") : (isEmpty ? ((x < 1) ? rt.text("Ohne Schnitt gibt es keinen Rand. Das Volumen ist 0.", "Without a cut there is no wall. The volume is 0.") : rt.text("Alles weggeschnitten, der Boden ist verschwunden. Das Volumen ist 0.", "Everything is cut away, the base is gone. The volume is 0.")) : ((x < 2) ? rt.text("Großer Boden, niedriger Rand. Schneide etwas mehr weg.", "Large base, low walls. Cut away a little more.") : rt.text("Hoher Rand, aber der Boden schrumpft in beide Richtungen.", "High walls, but the base shrinks in both directions.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isBest, ((_u, now) => now));
return $__builder0$2;
}
export const OptWireVisual = rt.struct("OptWireVisual", 'view', [{ n: "position", w: 'State', d: () => 10.0 }], { body: (self) => OptWireVisual_body(self) });
export function OptWireVisual_total(x) {
return (((x * x) / (4 * Math.PI)) + (((40 - x) * (40 - x)) / 16));
}
export function OptWireVisual_body(self) {
let x = self.position; let side = ((40 - x) / 4); let radius = (x / (2 * Math.PI)); let total = OptWireVisual_total(x);
let isMax = (x > 39.99); let isLeft = (x < 0.01); let isMin = (Math.abs((x - 17.6)) < 0.25);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(178, rt.text(("" + ("Quadrat mit Seite ") + rt.seqNumber(side, 1) + (" und Kreis mit Radius ") + rt.seqNumber(radius, 1)), ("" + ("Square with side ") + rt.seqNumber(side, 1) + (" and circle with radius ") + rt.seqNumber(radius, 1))), ((context, size) => {
let left = 16; let length = (size.width - 32); let cut = (left + ((length * x) / 40));
Ctx_seqLine(context, rt.point(left, 18), rt.point(cut, 18), rt.alpha(SeqColor_point(), 0.45), 5);
Ctx_seqLine(context, rt.point(cut, 18), rt.point((left + length), 18), SeqColor_point(), 5);
Ctx_seqLine(context, rt.point(cut, 9), rt.point(cut, 27), SeqColor_marker(), 4);
let unit = 9; let middle = 92;
let a = (side * unit); let r = (radius * unit);
let square = rt.rect(((size.width * 0.73) - (a / 2)), (middle - (a / 2)), a, a);
if ((side > 0.05)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), square), rt.alpha(SeqColor_point(), 0.25));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), square), SeqColor_point(), 3);
}
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect(((size.width * 0.27) - r), (middle - r), (2 * r), (2 * r)));
rt.ctx.fill(context, circle, rt.alpha(SeqColor_point(), 0.12));
rt.ctx.stroke(context, circle, rt.alpha(SeqColor_point(), 0.6), 3);
Ctx_seqLabel(context, (rt.seqNumber((side * side), 1) + " cm²"), rt.point((size.width * 0.73), (size.height - 13)), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(context, (rt.seqNumber(((Math.PI * radius) * radius), 1) + " cm²"), rt.point((size.width * 0.27), (size.height - 13)), undefined, rt.color.ink, 13, true);
}));
let $__builder1 = SeqPlot(150, rt.text("Graph der Gesamtfläche, tiefster Punkt bei etwa 17,6, höchster am rechten Rand", "Graph of the total area, lowest point at about 17.6, highest at the right end"), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range(0, 41, true), new rt.Range(30, 140, true), size$2);
Ctx_seqAxes(context$2, scale, [0, 10, 20, 30, 40], [50, 100], 0);
Ctx_optCurve(context$2, scale, 0, 40, SeqColor_point(), undefined, ((x$2) => OptWireVisual_total(x$2)));
Ctx_seqLine(context$2, SeqScale_point(scale, x, 30), SeqScale_point(scale, x, total), SeqColor_marker(), 3);
Ctx_seqDot(context$2, SeqScale_point(scale, x, total), (isMax ? SeqColor_good() : SeqColor_marker()), 6);
}));
let $__builder2 = OptReadout(rt.text("Beide Flächen zusammen", "Both areas together"), (rt.seqNumber(total, 1) + " cm²"), (isMax ? SeqColor_good() : rt.color.ink));
let $__builder3 = SeqSlider(rt.text("Drahtlänge x für den Kreis", "Wire length x for the circle"), (("x = " + rt.seqNumber(x, 1)) + " cm"), rt.binding(self, "position"), new rt.Range(0, 40, true), 0.5);
let $__builder4 = SeqStatus((isMax ? SeqStatus_Mood.good : (isMin ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), (isMax ? rt.text("Das Maximum: der ganze Draht als Kreis. Der Graph steigt hier noch, eine waagerechte Tangente gibt es nicht.", "The maximum: the whole wire as a circle. The graph is still rising here, there is no horizontal tangent.") : (isMin ? rt.text("Hier ist die Tangente waagerecht. Aber das ist die kleinste Fläche, nicht die größte.", "Here the tangent is horizontal. But this is the smallest area, not the largest.") : (isLeft ? rt.text("Alles Quadrat: 100 cm². Das ist viel, aber noch nicht das Meiste.", "All square: 100 cm². That is a lot, but not yet the most.") : rt.text("Gesucht ist die größte Gesamtfläche. Wo liegt der höchste Punkt des Graphen?", "We want the largest total area. Where is the highest point of the graph?")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isMax, ((_u, now) => now));
return $__builder0$2;
}
export const OptDistanceVisual = rt.struct("OptDistanceVisual", 'view', [{ n: "position", w: 'State', d: () => 4.5 }], { body: (self) => OptDistanceVisual_body(self) });
export function OptDistanceVisual_body(self) {
let x = self.position; let squared = (((x - 2.5) * (x - 2.5)) + x); let d = Math.sqrt(squared);
let isBest = (Math.abs((x - 2)) < 0.01);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(176, rt.text(("" + ("Strecke vom Punkt P zu einem Punkt der Wurzelkurve, Länge ") + rt.seqNumber(d)), ("" + ("Segment from P to a point on the square root curve, length ") + rt.seqNumber(d))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 6.4, true), new rt.Range((-0.5), 2.8, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4, 5, 6], [0, 1, 2], 0);
Ctx_optCurve(context, scale, 0, 6.4, SeqColor_point(), undefined, (($0) => Math.sqrt($0)));
let p = SeqScale_point(scale, 2.5, 0); let q = SeqScale_point(scale, x, Math.sqrt(x));
Ctx_seqLine(context, p, q, (isBest ? SeqColor_good() : SeqColor_marker()), 4);
Ctx_seqDot(context, p, rt.color.ink, 5);
Ctx_seqLabel(context, "P", rt.point((p.x + 12), (p.y + 9)), undefined, rt.color.ink, 13, true);
Ctx_seqDot(context, q, SeqColor_marker(), 6.5);
Ctx_seqLabel(context, "Q", rt.point(q.x, (q.y - 15)), undefined, rt.color.ink, 13, true);
}));
let $__builder1 = SeqPlot(170, rt.text("Graphen des Abstands und seines Quadrats, beide am tiefsten bei 2", "Graphs of the distance and its square, both lowest at 2"), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range(0, 6.4, true), new rt.Range(0, 13, true), size$2);
Ctx_seqAxes(context$2, scale$2, [0, 1, 2, 3, 4, 5, 6], [0, 4, 8, 12], 0);
Ctx_optCurve(context$2, scale$2, 0, 5, rt.alpha(SeqColor_point(), 0.5), undefined, (($0$2) => ((($0$2 - 2.5) * ($0$2 - 2.5)) + $0$2)));
Ctx_optCurve(context$2, scale$2, 0, 5, SeqColor_point(), undefined, (($0$3) => Math.sqrt(((($0$3 - 2.5) * ($0$3 - 2.5)) + $0$3))));
Ctx_seqLine(context$2, SeqScale_point(scale$2, x, 0), SeqScale_point(scale$2, x, squared), (isBest ? SeqColor_good() : SeqColor_marker()), 3);
Ctx_seqDot(context$2, SeqScale_point(scale$2, x, squared), (isBest ? SeqColor_good() : SeqColor_marker()), 5.5);
Ctx_seqDot(context$2, SeqScale_point(scale$2, x, d), (isBest ? SeqColor_good() : SeqColor_marker()), 5.5);
Ctx_seqLabel(context$2, "d²", rt.point((SeqScale_x_2(scale$2, 5) + 19), SeqScale_y_2(scale$2, 11.25)), undefined, SeqColor_point(), 14, true);
Ctx_seqLabel(context$2, "d", rt.point((SeqScale_x_2(scale$2, 5) + 19), SeqScale_y_2(scale$2, 3.35)), undefined, SeqColor_point(), 14, true);
}));
let $__builder2 = rt.v.hstack(undefined, 18, (() => {
let $__builder0$2 = OptReadout("d", rt.seqNumber(d, 3), (isBest ? SeqColor_good() : rt.color.ink));
let $__builder1$2 = OptReadout("d²", rt.seqNumber(squared, 2), (isBest ? SeqColor_good() : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Punkt Q bei x", "Point Q at x"), ("x = " + rt.seqNumber(x, 1, true)), rt.binding(self, "position"), new rt.Range(0, 5, true), 0.1);
let $__builder4 = SeqStatus((isBest ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isBest ? rt.text("Beide Graphen sind an derselben Stelle am tiefsten, bei x = 2. Die Werte sind verschieden: d = 1,5 und d² = 2,25.", "Both graphs are lowest at the same place, x = 2. The values differ: d = 1.5 and d² = 2.25.") : rt.text("Mach die Strecke PQ so kurz wie möglich. Achte darauf, wo d und wo d² am tiefsten liegt.", "Make the segment PQ as short as possible. Watch where d and where d² is lowest.")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isBest, ((_u, now) => now));
return $__builder0$3;
}
export const OptRescueVisual = rt.struct("OptRescueVisual", 'view', [{ n: "entry", w: 'State', d: () => 30.0 }], { body: (self) => OptRescueVisual_body(self) });
export function OptRescueVisual_body(self) {
let x = self.entry; let sand = Math.hypot(30, x); let water = Math.hypot(30, (60 - x));
let time = ((sand / 5) + (water / 1.5));
let left = ((x / sand) / 5); let right = (((60 - x) / water) / 1.5);
let isBest = (Math.abs((x - 52)) < 0.5);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text(("" + ("Weg über den Strand und durch das Wasser, Einstieg bei ") + rt.int(Math.trunc(x)) + (" Metern")), ("" + ("Path across the beach and through the water, entry at ") + rt.int(Math.trunc(x)) + (" metres"))), ((context, size) => {
let unit = 3.45; let shore = (size.height / 2); let start = 58;
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(0, 0, size.width, shore)), rt.alpha(SeqColor_point(), 0.2));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(0, shore, size.width, shore)), rt.alpha(SeqColor_marker(), 0.2));
Ctx_seqLabel(context, rt.text("Wasser 1,5 m/s", "Water 1.5 m/s"), rt.point(10, 14), rt.unit.leading, undefined, 12, true);
Ctx_seqLabel(context, rt.text("Sand 5 m/s", "Sand 5 m/s"), rt.point((size.width - 10), (size.height - 14)), rt.unit.trailing, undefined, 12, true);
let a = rt.point(start, (shore + (30 * unit))); let e = rt.point((start + (x * unit)), shore); let b = rt.point((start + (60 * unit)), (shore - (30 * unit)));
Ctx_seqLine(context, rt.point(e.x, (shore - 62)), rt.point(e.x, (shore + 62)), rt.color.secondary, 1.5, true);
let line = (isBest ? SeqColor_good() : SeqColor_point());
Ctx_seqLine(context, a, e, line, 4);
Ctx_seqLine(context, e, b, line, 4);
$L2: for (const $i1 of rt.iter([[a, "α", 1.0], [b, "β", (-1.0)]])) {
if (!(true)) continue; let end = $i1[0]; let name = $i1[1]; let sign = $i1[2];
let direction = Math.atan2((end.y - e.y), (end.x - e.x)); let normal = ((sign * Math.PI) / 2);
let angle = Math.abs((direction - normal));
if (!((angle > 0.12))) {
continue $L2;
}
let arc = rt.paths.empty();
(arc = rt.paths.arc(arc, e, 30, Math.min(direction, normal), Math.max(direction, normal), false));
rt.ctx.stroke(context, arc, rt.color.ink, 1.5);
let half = ((angle > 0.6) ? ((direction + normal) / 2) : (direction + ((direction > normal) ? 0.36 : (-0.36))));
Ctx_seqLabel(context, name, rt.point((e.x + (43 * Math.cos(half))), (e.y + (43 * Math.sin(half)))), undefined, rt.color.ink, 14, true);
}
Ctx_seqDot(context, a, rt.color.ink, 6);
Ctx_seqDot(context, b, rt.color.ink, 6);
Ctx_seqLabel(context, rt.text("Start", "Start"), rt.point((a.x - 11), a.y), rt.unit.trailing, rt.color.ink, 12, true);
Ctx_seqLabel(context, rt.text("Ziel", "Goal"), rt.point((b.x + 11), b.y), rt.unit.leading, rt.color.ink, 12, true);
Ctx_seqDot(context, e, SeqColor_marker(), 7);
}));
let $__builder1 = OptReadout(rt.text(("" + rt.seqNumber((sand / 5), 1) + (" s Sand + ") + rt.seqNumber((water / 1.5), 1) + (" s Wasser")), ("" + rt.seqNumber((sand / 5), 1) + (" s sand + ") + rt.seqNumber((water / 1.5), 1) + (" s water"))), (rt.seqNumber(time, 1, true) + " s"), (isBest ? SeqColor_good() : rt.color.ink));
let $__builder2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = OptRescueVisual_bar(self, "sin α : 5", left, (isBest ? SeqColor_good() : SeqColor_marker()));
let $__builder1$2 = OptRescueVisual_bar(self, "sin β : 1,5", right, (isBest ? SeqColor_good() : SeqColor_point()));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Einstieg ins Wasser", "Entry into the water"), ("" + ("x = ") + rt.int(Math.trunc(x)) + (" m")), rt.binding(self, "entry"), new rt.Range(0, 60, true));
let $__builder4 = SeqStatus((isBest ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isBest ? rt.text("Schneller geht es kaum: rund 32,7 Sekunden. Und die beiden Balken sind gleich lang.", "It hardly gets faster: about 32.7 seconds. And the two bars are equally long.") : ((x === 30) ? rt.text("Das ist der gerade Weg. Er ist der kürzeste, aber nicht der schnellste.", "This is the straight path. It is the shortest, but not the fastest.") : ((left < right) ? rt.text("Der untere Balken ist länger. Lauf noch ein Stück weiter am Strand.", "The lower bar is longer. Run a little further along the beach.") : rt.text("Der obere Balken ist länger. Geh etwas früher ins Wasser.", "The upper bar is longer. Enter the water a little earlier.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isBest, ((_u, now) => now));
return $__builder0$3;
}
export function OptRescueVisual_bar(self, title, value, color) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text((rt.eq(rt.lang(), "english") ? title.replaceAll(",", ".") : title)), rt.appFont(13, "semibold")), rt.color.secondary), 76, undefined, rt.al.leading);
let $__builder1 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$2 = rt.v.frame(rt.v.fill(rt.v.rounded(5), color), Math.max(3, ((geo.size.width * value) / 0.6)));
return $__builder0$2;
})), undefined, 16);
let $__builder2 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value, 3, true)), rt.appFont(13, "semibold"))), rt.color.ink), 44, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
}
export const OptPowersVisual = rt.struct("OptPowersVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "isRevealed", w: 'State', d: () => false }], { body: (self) => OptPowersVisual_body(self) });
export const OptPowersVisual_Pair = rt.struct("OptPowersVisual_Pair", 'plain', [{ n: "a" }, { n: "b" }, { n: "first" }, { n: "second" }, { n: "nameA" }, { n: "nameB" }]);
export const OptPowersVisual_pairs = rt.lazy(() => [OptPowersVisual_Pair(2, 3, "\\(2^3\\)", "\\(3^2\\)", "2", "3"), OptPowersVisual_Pair(3, 4, "\\(3^4\\)", "\\(4^3\\)", "3", "4"), OptPowersVisual_Pair(2, 4, "\\(2^4\\)", "\\(4^2\\)", "2", "4"), OptPowersVisual_Pair(Math.E, Math.PI, "\\(e^{\\pi}\\)", "\\(\\pi^e\\)", "e", "π")]);
export function OptPowersVisual_body(self) {
let pair = rt.seq.at(OptPowersVisual_pairs(), self.choice);
let f = (($0) => (Math.log($0) / $0));
let powerA = Math.pow(pair.a, pair.b); let powerB = Math.pow(pair.b, pair.a);
let tie = (Math.abs((powerA - powerB)) < 1e-9);
let $__builder0$3 = SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(OptPowersVisual_pairs(), (($0$2) => (($0$2.nameA === "e") ? rt.text("\\(e\\) und \\(\\pi\\)", "\\(e\\) and \\(\\pi\\)") : rt.text(("" + $0$2.nameA + (" und ") + $0$2.nameB), ("" + $0$2.nameA + (" and ") + $0$2.nameB))))), ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.isRevealed = false;
}) }));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Graph von l n x durch x mit Punkten bei ") + pair.nameA + (" und ") + pair.nameB), ("" + ("Graph of l n x over x with points at ") + pair.nameA + (" and ") + pair.nameB)), ((context, size) => {
let scale = SeqScale(new rt.Range(1, 6, true), new rt.Range(0.2, 0.4, true), size);
Ctx_seqAxes(context, scale, [1, 2, 3, 4, 5, 6], [0.2, 0.3, 0.4]);
Ctx_optCurve(context, scale, 1, 6, SeqColor_point(), undefined, f);
$L2: for (const $i1 of rt.iter([[pair.a, pair.nameA, pair.b], [pair.b, pair.nameB, pair.a]])) {
if (!(true)) continue; let value = $i1[0]; let name = $i1[1]; let other = $i1[2];
let p = SeqScale_point(scale, value, f(value)); let isHigher = ((!tie) && (f(value) > f(other)));
Ctx_seqLine(context, rt.point(scale.left, p.y), p, (isHigher ? SeqColor_good() : rt.color.tertiary), 1.5, true);
Ctx_seqDot(context, p, (isHigher ? SeqColor_good() : SeqColor_marker()), 6.5);
Ctx_seqLabel(context, name, rt.point((p.x + ((value < (Math.E - 0.01)) ? (-13) : ((value > 2.8) ? 13 : 0))), (p.y - 14)), undefined, rt.color.ink, 14, true);
}
Ctx_seqLabel(context, "ln x / x", rt.point(SeqScale_x_2(scale, 5.4), (SeqScale_y_2(scale, 0.312) - 27)), undefined, SeqColor_point(), 13, true);
}));
let $__builder2;
if (self.isRevealed) {
let $__builder3 = rt.v.hstack(undefined, 24, (() => {
let $__builder0$2 = OptPowersVisual_result(self, pair.first, powerA, ((powerA > powerB) || tie));
let $__builder1$2 = OptPowersVisual_result(self, pair.second, powerB, ((powerB > powerA) || tie));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = SeqStatus(SeqStatus_Mood.good, (tie ? rt.text("Gleich hoch, also gleich groß: Beide Potenzen sind 16.", "Equally high, so equally large: both powers are 16.") : rt.text(("" + ("Es gewinnt die Potenz mit der Basis ") + ((f(pair.a) > f(pair.b)) ? pair.nameA : pair.nameB) + (". Ihr Punkt liegt höher.")), ("" + ("The power with base ") + ((f(pair.a) > f(pair.b)) ? pair.nameA : pair.nameB) + (" wins. Its point is higher.")))));
let $__builder5 = rt.v.block($__builder3, $__builder4);
$__builder2 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Welcher Punkt liegt höher? Lege dich fest, welche Potenz größer ist, und rechne dann nach.", "Which point is higher? Decide which power is larger, then check."));
let $__builder7 = SeqButton(rt.text("Potenzen ausrechnen", "Compute the powers"), "equal", undefined, (() => self.isRevealed = true));
let $__builder8 = rt.v.block($__builder6, $__builder7);
$__builder2 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
return $__builder0$3;
}
export function OptPowersVisual_result(self, title, value, wins) {
return rt.v.a11yChildren(rt.v.flex(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.color(rt.v.fixed(rt.v.math(title, 20, true)), rt.color.ink);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text((((value === rt.round(value)) ? "= " : "≈ ") + rt.seqNumber(value, 2))), rt.appFont(22, "display")), (wins ? SeqColor_good() : rt.color.ink));
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), "combine");
}
export const OptLidVisual = rt.struct("OptLidVisual", 'view', [{ n: "thickness", w: 'State', d: () => 1.0 }], { body: (self) => OptLidVisual_body(self) });
export function OptLidVisual_body(self) {
let k = self.thickness;
let r = Math.pow((165 / (Math.PI * k)), (1 / 3)); let height = (330 / ((Math.PI * r) * r));
let amount = (($0) => (((((k * 2) * Math.PI) * $0) * $0) + (660 / $0)));
let matches = (Math.abs((k - 1.75)) < 0.06);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(SeqPlot(226, rt.text(("" + ("Sparsamste Dose, ") + rt.seqNumber(height, 1) + (" Zentimeter hoch und ") + rt.seqNumber((2 * r), 1) + (" breit")), ("" + ("Most economical can, ") + rt.seqNumber(height, 1) + (" centimetres tall and ") + rt.seqNumber((2 * r), 1) + (" wide"))), ((context, size) => {
let unit = 11.4; let ground = (size.height - 24); let middle = (size.width / 2);
Ctx_optCan(context, middle, ground, (r * unit), (height * unit), (2 * k));
let real = (3.112 * unit); let tall = (10.845 * unit); let bottom = (ground - (real * 0.24));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), rt.rect((middle - real), (bottom - tall), (2 * real), tall)), rt.color.ink, rt.strokeStyle(2.5, undefined, undefined, undefined, [6, 5]));
Ctx_seqLabel(context, rt.text("echte Form", "real shape"), rt.point(middle, (size.height - 11)), undefined, rt.color.ink, 12, true);
})), 124);
let $__builder1 = SeqPlot(226, rt.text(("" + ("Graph des Materials in Abhängigkeit vom Radius, tiefster Punkt bei ") + rt.seqNumber(r, 1)), ("" + ("Graph of the material depending on the radius, lowest point at ") + rt.seqNumber(r, 1))), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range(1.6, 6.2, true), new rt.Range(220, 540, true), size$2);
Ctx_seqAxes(context$2, scale, [2, 3, 4, 5, 6], [300, 400, 500], 0);
Ctx_optCurve(context$2, scale, 1.6, 6.2, SeqColor_point(), undefined, amount);
Ctx_seqLine(context$2, SeqScale_point(scale, r, 220), SeqScale_point(scale, r, amount(r)), SeqColor_good(), 2, true);
Ctx_seqDot(context$2, SeqScale_point(scale, r, amount(r)), SeqColor_good(), 6);
Ctx_seqLabel(context$2, rt.text("Material", "Material"), rt.point(SeqScale_x_2(scale, 3.4), 14), undefined, SeqColor_point(), 12, true);
Ctx_seqLabel(context$2, ("r = " + rt.seqNumber(r, 2, true)), rt.point((SeqScale_x_2(scale, r) + 8), SeqScale_y_2(scale, 236)), rt.unit.leading, rt.color.ink, 12, true);
}));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = OptReadout(rt.text("Höhe durch Breite", "Height over width"), ("" + rt.seqNumber(height, 1) + (" : ") + rt.seqNumber((2 * r), 1) + (" ≈ ") + rt.seqNumber((height / (2 * r)), 2, true)), (matches ? SeqColor_good() : rt.color.ink));
let $__builder2 = SeqSlider(rt.text("Deckel dicker als die Wand", "Lid thicker than the wall"), ("k = " + rt.seqNumber(k, 2, true)), rt.binding(self, "thickness"), new rt.Range(1, 3, true), 0.05);
let $__builder3 = SeqStatus((matches ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (matches ? rt.text("Bei diesem k trifft das Modell fast genau die echte Form.", "With this k the model almost exactly matches the real shape.") : ((k < 1.02) ? rt.text("Überall gleich dickes Blech: so hoch wie breit. Mach Deckel und Boden dicker, bis die gestrichelte Form passt.", "Sheet of equal thickness: as tall as it is wide. Make lid and base thicker until the dashed shape fits.") : rt.text("Vergleiche k mit „Höhe durch Breite“. Fällt dir etwas auf?", "Compare k with “height over width”. Do you notice something?"))));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
})), "success", matches, ((_u, now) => now));
return $__builder0$3;
}
