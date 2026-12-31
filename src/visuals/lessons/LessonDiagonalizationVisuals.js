// Erzeugt mit `npm run port-visuals` aus LessonDiagonalizationVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const DiagVec = rt.struct("DiagVec", 'plain', [{ n: "x" }, { n: "y" }]);
export function DiagVec_init(x, y) {
const self = { v: DiagVec.raw() };
self.v = rt.w(self.v, "x", x);
self.v = rt.w(self.v, "y", y);
return self.v;
return self.v;
}
export function DiagVec_$17(a, b) {
return DiagVec_init((a.x + b.x), (a.y + b.y));
}
export function DiagVec_$16(t, v) {
return DiagVec_init((t * v.x), (t * v.y));
}
export function DiagVec_cross(self, other) {
return ((self.x * other.y) - (self.y * other.x));
}
export const DiagPlane = rt.struct("DiagPlane", 'plain', [{ n: "origin" }, { n: "unit" }]);
export function DiagPlane_at(self, v) {
return rt.point((self.origin.x + (self.unit * v.x)), (self.origin.y - (self.unit * v.y)));
}
export function Ctx_diagArrow(self, a, b, color, width = 4) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 3))) {
return;
}
let ux = (dx / length); let uy = (dy / length);
let head = Math.min((6 + (2 * width)), (length * 0.6));
let base = rt.point((b.x - (ux * head)), (b.y - (uy * head)));
Ctx_seqLine(self, a, base, color, width);
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, b));
(tip = rt.paths.line(tip, rt.point((base.x - ((uy * head) * 0.5)), (base.y + ((ux * head) * 0.5)))));
(tip = rt.paths.line(tip, rt.point((base.x + ((uy * head) * 0.5)), (base.y - ((ux * head) * 0.5)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export function Ctx_diagAxes(self, plane, size) {
let grey = rt.alpha(rt.color.tertiary, 0.7);
Ctx_seqLine(self, rt.point(0, plane.origin.y), rt.point(size.width, plane.origin.y), grey, 1.2);
Ctx_seqLine(self, rt.point(plane.origin.x, 0), rt.point(plane.origin.x, size.height), grey, 1.2);
}
export function Ctx_diagParallelogram(self, plane, a, b, color) {
let path = rt.paths.empty();
(path = rt.paths.move(path, DiagPlane_at(plane, DiagVec_init(0, 0))));
(path = rt.paths.line(path, DiagPlane_at(plane, a)));
(path = rt.paths.line(path, DiagPlane_at(plane, DiagVec_$17(a, b))));
(path = rt.paths.line(path, DiagPlane_at(plane, b)));
(path = rt.paths.close(path));
rt.ctx.fill(self, path, color);
}
export function diagPair(v) {
return rt.text(("" + "(" + rt.seqNumber(v.x) + ("; ") + rt.seqNumber(v.y) + (")")), ("" + "(" + rt.seqNumber(v.x) + (", ") + rt.seqNumber(v.y) + (")")));
}
export const DiagRow = rt.struct("DiagRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => DiagRow_body(self) });
export function DiagRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(16, "bold"))), self.color);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const DiagStairsVisual = rt.struct("DiagStairsVisual", 'view', [{ n: "stairs", w: 'State', d: () => 3.0 }, { n: "way", w: 'State', d: () => 0 }], { body: (self) => DiagStairsVisual_body(self) });
export function DiagStairsVisual_ways(n) {
if ((n <= 0)) {
return [[]];
}
if ((n === 1)) {
return [[1]];
}
return rt.seq.concat(rt.seq.map(DiagStairsVisual_ways((n - 1)), (($0) => rt.seq.concat($0, [1]))), rt.seq.map(DiagStairsVisual_ways((n - 2)), (($0$2) => rt.seq.concat($0$2, [2]))));
}
export function DiagStairsVisual_body(self) {
let n = Math.min(Math.max(Math.trunc(self.stairs), 1), 6);
let all = DiagStairsVisual_ways(n);
let current = Math.min(Math.max(self.way, 0), (rt.seq.count(all) - 1));
let steps = rt.seq.at(all, current);
let single = rt.seq.count(rt.seq.filter(all, (($0) => rt.eq(rt.seq.last($0), 1))));
let double$ = (rt.seq.count(all) - single);
let slider = ({ get: (() => self.stairs), set: (($0$2) => {
self.stairs = $0$2;
self.way = 0;
}) });
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(150, rt.text(("" + ("Treppe mit ") + rt.int(n) + (" Stufen, Schritte ") + rt.seq.joined(rt.seq.map(steps, ((value) => rt.int(value))), ", ")), ("" + ("Staircase with ") + rt.int(n) + (" steps, strides ") + rt.seq.joined(rt.seq.map(steps, ((value$2) => rt.int(value$2))), ", "))), ((context, size) => {
let w = Math.min(((size.width - 60) / (n + 1)), 46);
let h = Math.min(((size.height - 62) / n), 26);
let left = ((size.width - (w * (n + 1))) / 2);
let ground = (size.height - 14);
let outline = rt.paths.empty();
(outline = rt.paths.move(outline, rt.point(left, ground)));
$L1: for (const k of rt.iter(new rt.Range(1, n, true))) {

let x = (left + (w * k));
(outline = rt.paths.line(outline, rt.point(x, (ground - (h * (k - 1))))));
(outline = rt.paths.line(outline, rt.point(x, (ground - (h * k)))));
}
(outline = rt.paths.line(outline, rt.point((left + (w * (n + 1))), (ground - (h * n)))));
let area = outline;
(area = rt.paths.line(area, rt.point((left + (w * (n + 1))), ground)));
(area = rt.paths.close(area));
rt.ctx.fill(context, area, rt.alpha(rt.color.tertiary, 0.18));
rt.ctx.stroke(context, outline, rt.color.secondary, rt.strokeStyle(2.5, undefined, "round"));
function foot(k$2) {
return rt.point((left + (w * (k$2 + 0.5))), ((ground - (h * k$2)) - 6));
}
let level = 0;
$L3: for (const $i2 of rt.iter(rt.seq.enumerated(steps))) {
if (!(true)) continue; let index = $i2[0]; let step = $i2[1];
let from = foot(level); let to = foot((level + step));
let arc = rt.paths.empty();
(arc = rt.paths.move(arc, from));
(arc = rt.paths.quad(arc, to, rt.point((from.x + ((to.x - from.x) * 0.35)), (to.y - 20))));
let last = (index === (rt.seq.count(steps) - 1));
let color = (last ? ((step === 1) ? SeqColor_point() : SeqColor_good()) : rt.color.secondary);
rt.ctx.stroke(context, arc, color, rt.strokeStyle((last ? 4 : 2.5), "round"));
(level = (level + step));
}
level = 0;
Ctx_seqDot(context, foot(0), SeqColor_marker(), 5);
$L4: for (const step$2 of rt.iter(steps)) {

(level = (level + step$2));
Ctx_seqDot(context, foot(level), SeqColor_marker(), 5);
}
}));
let $__builder1 = SeqPlot(((rt.seq.count(all) * 15) + 18), rt.text(("" + rt.int(rt.seq.count(all)) + (" Arten, davon ") + rt.int(single) + (" mit einer Stufe am Ende und ") + rt.int(double$) + (" mit zwei Stufen am Ende")), ("" + rt.int(rt.seq.count(all)) + (" ways, ") + rt.int(single) + (" ending with one stair and ") + rt.int(double$) + (" ending with two stairs"))), ((context$2, size$2) => {
let unit = Math.min(26, ((size$2.width * 0.54) / n));
$L6: for (const $i5 of rt.iter(rt.seq.enumerated(all))) {
if (!(true)) continue; let row = $i5[0]; let path = $i5[1];
let y = (9 + (row * 15));
if ((row === current)) {
rt.ctx.fill(context$2, rt.paths.rounded(rt.paths.empty(), rt.rect(6, y, ((unit * n) + 12), 15), 5), SeqColor_marker());
}
let x$2 = 12;
$L8: for (const $i7 of rt.iter(rt.seq.enumerated(path))) {
if (!(true)) continue; let index$2 = $i7[0]; let step$3 = $i7[1];
let base = (rt.eq(rt.seq.last(path), 1) ? SeqColor_point() : SeqColor_good());
let block = rt.rect((x$2 + 1), (y + 2.5), ((unit * step$3) - 2), 10);
rt.ctx.fill(context$2, rt.paths.rounded(rt.paths.empty(), block, 3), rt.alpha(base, ((index$2 === (rt.seq.count(path) - 1)) ? 1 : 0.4)));
(x$2 = (x$2 + (unit * step$3)));
}
}
let labelX = ((12 + (unit * n)) + 14);
Ctx_seqLabel(context$2, rt.text(("" + rt.int(single) + (" × zuletzt eine Stufe")), ("" + rt.int(single) + (" × last: one stair"))), rt.point(labelX, (9 + (single * 7.5))), rt.unit.leading, SeqColor_point(), 12, true);
if ((double$ > 0)) {
Ctx_seqLabel(context$2, rt.text(("" + rt.int(double$) + (" × zuletzt zwei Stufen")), ("" + rt.int(double$) + (" × last: two stairs"))), rt.point(labelX, ((9 + (single * 15)) + (double$ * 7.5))), rt.unit.leading, SeqColor_good(), 12, true);
}
}));
let $__builder2 = SeqSlider(rt.text("Stufen", "Stairs"), ("" + ("n = ") + rt.int(n)), slider, new rt.Range(1, 6, true));
let $__builder3 = SeqButton(rt.text(("" + ("Nächste Art (") + rt.int((current + 1)) + (" von ") + rt.int(rt.seq.count(all)) + (")")), ("" + ("Next way (") + rt.int((current + 1)) + (" of ") + rt.int(rt.seq.count(all)) + (")"))), "figure.stairs", (rt.seq.count(all) > 1), (() => self.way = ((current + 1) % rt.seq.count(all))));
let $__builder4 = SeqStatus(((n >= 5) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), DiagStairsVisual_status(self, n, rt.seq.count(all), single, double$));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", current);
return $__builder0$2;
}
export function DiagStairsVisual_status(self, n, all, single, double$) {
$W2: { const $s1 = n;
if (rt.eq(1, $s1)) {
return rt.text("Bei einer Stufe gibt es nur eine Art.", "With one stair there is only one way.");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Zwei Arten: zweimal eine Stufe oder beide auf einmal.", "Two ways: one stair twice, or both at once.");
break $W2; }
{
return rt.text(("" + rt.int(n) + (" Stufen, ") + rt.int(all) + (" Arten: ") + rt.int(single) + (" + ") + rt.int(double$) + (". Blau sind so viele wie bei ") + rt.int((n - 1)) + (" Stufen, grün so viele wie bei ") + rt.int((n - 2)) + "."), ("" + rt.int(n) + (" stairs, ") + rt.int(all) + (" ways: ") + rt.int(single) + (" + ") + rt.int(double$) + (". Blue: as many as with ") + rt.int((n - 1)) + (" stairs. Green: as many as with ") + rt.int((n - 2)) + "."));
break $W2; }
}
}
export const DiagGridVisual = rt.struct("DiagGridVisual", 'view', [{ n: "c1", w: 'State', d: () => 0.5 }, { n: "c2", w: 'State', d: () => 0.0 }, { n: "goal", w: 'State', d: () => 0 }], { body: (self) => DiagGridVisual_body(self) });
export const DiagGridVisual_v1 = rt.lazy(() => DiagVec_init(1, 1));
export const DiagGridVisual_v2 = rt.lazy(() => DiagVec_init((-1), 1));
export const DiagGridVisual_solutions = rt.lazy(() => [[1.0, 1.0], [0.5, 1.5], [1.0, (-1.0)]]);
export function DiagGridVisual_body(self) {
let index = Math.min(Math.max(self.goal, 0), (rt.seq.count(DiagGridVisual_solutions()) - 1));
let wanted = rt.seq.at(DiagGridVisual_solutions(), index);
let target = DiagVec_$17(DiagVec_$16((3 * wanted[0]), DiagGridVisual_v1()), DiagVec_$16(wanted[1], DiagGridVisual_v2()));
let a = self.c1; let b = self.c2;
let x = DiagVec_$17(DiagVec_$16(a, DiagGridVisual_v1()), DiagVec_$16(b, DiagGridVisual_v2()));
let image = DiagVec_$17(DiagVec_$16((3 * a), DiagGridVisual_v1()), DiagVec_$16(b, DiagGridVisual_v2()));
let hit = ((Math.abs((a - wanted[0])) < 1e-9) && (Math.abs((b - wanted[1])) < 1e-9));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(270, rt.text(("" + ("x bei ") + diagPair(x) + (", Bild bei ") + diagPair(image) + (", Ziel bei ") + diagPair(target)), ("" + ("x at ") + diagPair(x) + (", image at ") + diagPair(image) + (", target at ") + diagPair(target))), ((context, size) => {
let plane = DiagPlane(rt.point((size.width * 0.42), (size.height - 78)), 27);
$L1: for (const k of rt.iter(new rt.Range((-8), 8, true))) {

let shift1 = DiagVec_$16(k, DiagGridVisual_v2()); let shift2 = DiagVec_$16(k, DiagGridVisual_v1());
let strong = (k === 0);
Ctx_seqLine(context, DiagPlane_at(plane, DiagVec_$17(DiagVec_$16((-12), DiagGridVisual_v1()), shift1)), DiagPlane_at(plane, DiagVec_$17(DiagVec_$16(12, DiagGridVisual_v1()), shift1)), rt.alpha(SeqColor_good(), (strong ? 0.55 : 0.18)), (strong ? 2 : 1));
Ctx_seqLine(context, DiagPlane_at(plane, DiagVec_$17(DiagVec_$16((-12), DiagGridVisual_v2()), shift2)), DiagPlane_at(plane, DiagVec_$17(DiagVec_$16(12, DiagGridVisual_v2()), shift2)), rt.alpha(SeqColor_good(), (strong ? 0.55 : 0.18)), (strong ? 2 : 1));
}
Ctx_diagAxes(context, plane, size);
$L2: for (const k$2 of rt.iter([2, 4])) {

Ctx_seqLabel(context, ("" + rt.int(k$2)), rt.point(DiagPlane_at(plane, DiagVec_init(k$2, 0)).x, (plane.origin.y + 10)), undefined, undefined, 10);
Ctx_seqLabel(context, ("" + rt.int(k$2)), rt.point((plane.origin.x - 6), DiagPlane_at(plane, DiagVec_init(0, k$2)).y), rt.unit.trailing, undefined, 10);
}
let ring = DiagPlane_at(plane, target);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((ring.x - 10), (ring.y - 10), 20, 20)), (hit ? SeqColor_good() : SeqColor_bad()), 3);
Ctx_seqLabel(context, rt.text("Ziel", "Target"), rt.point((ring.x + 15), (ring.y + 1)), rt.unit.leading, (hit ? SeqColor_good() : SeqColor_bad()), 12, true);
let zero = DiagPlane_at(plane, DiagVec_init(0, 0));
Ctx_diagArrow(context, zero, DiagPlane_at(plane, image), SeqColor_good(), 4);
Ctx_diagArrow(context, zero, DiagPlane_at(plane, x), SeqColor_point(), 4);
if (((Math.abs(a) + Math.abs(b)) > 0.1)) {
let tip = DiagPlane_at(plane, x);
Ctx_seqLabel(context, "x", rt.point((tip.x + ((x.x < 0) ? (-11) : 11)), (tip.y + 9)), undefined, SeqColor_point(), 15, true);
}
Ctx_seqDot(context, zero, rt.color.secondary, 3);
}));
let $__builder1$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = DiagGridVisual_coordinates(self, "x", a, b, SeqColor_point());
let $__builder1 = rt.v.spacer(6);
let $__builder2 = rt.v.a11yHidden(rt.v.color(rt.v.font(rt.v.icon("arrow.right"), rt.systemFont(14, "bold")), rt.color.secondary), true);
let $__builder3 = rt.v.spacer(6);
let $__builder4 = DiagGridVisual_coordinates(self, "Ax", (3 * a), b, SeqColor_good());
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3, $__builder4);
}));
let $__builder2$2 = SeqSlider(rt.text("c₁, wie oft (1, 1)", "c₁, how many times (1, 1)"), ("c₁ = " + rt.seqNumber(self.c1, 1)), rt.binding(self, "c1"), new rt.Range((-0.5), 1.5, true), 0.5);
let $__builder3$2 = SeqSlider(rt.text("c₂, wie oft (−1, 1)", "c₂, how many times (−1, 1)"), ("c₂ = " + rt.seqNumber(self.c2, 1)), rt.binding(self, "c2"), new rt.Range((-1), 2, true), 0.5);
let $__builder4$2;
if (hit) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Getroffen. Das Ziel hat die Koordinaten (") + rt.seqNumber((3 * a)) + ("; ") + rt.seqNumber(b) + ("), x hat (") + rt.seqNumber(a) + ("; ") + rt.seqNumber(b) + ("). Nur die erste wurde durch 3 geteilt.")), ("" + ("Hit. The target has the coordinates (") + rt.seqNumber((3 * a)) + (", ") + rt.seqNumber(b) + ("), x has (") + rt.seqNumber(a) + (", ") + rt.seqNumber(b) + ("). Only the first one was divided by 3."))));
let $__builder6 = SeqButton(((index < (rt.seq.count(DiagGridVisual_solutions()) - 1)) ? rt.text("Nächstes Ziel", "Next target") : rt.text("Noch einmal", "Play again")), "scope", undefined, (() => {
self.goal = ((index + 1) % rt.seq.count(DiagGridVisual_solutions()));
self.c1 = 0.5;
self.c2 = 0;
}));
let $__builder7 = rt.v.block($__builder5, $__builder6);
$__builder4$2 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Ziel ") + rt.int((index + 1)) + (" von ") + rt.int(rt.seq.count(DiagGridVisual_solutions())) + (" liegt bei ") + diagPair(target) + (". Zähle im schrägen Gitter, wie viele Schritte es in jede Richtung sind.")), ("" + ("Target ") + rt.int((index + 1)) + (" of ") + rt.int(rt.seq.count(DiagGridVisual_solutions())) + (" is at ") + diagPair(target) + (". Count in the slanted grid how many steps it takes in each direction."))));
let $__builder9 = $__builder8;
$__builder4$2 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4$2);
})), "success", hit, ((_u, now) => now));
return $__builder0$3;
}
export function DiagGridVisual_coordinates(self, name, p, q, color) {
return rt.v.a11yChildren(rt.v.vstack(0, 2, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Eigenkoordinaten von ") + name), ("" + ("Eigen-coordinates of ") + name))), rt.appFont(12, "medium")), rt.color.secondary), 1), 0.8);
let $__builder1 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(diagPair(DiagVec_init(p, q))), rt.appFont(18, "bold"))), color);
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
export const DiagBuildVisual = rt.struct("DiagBuildVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "first", w: 'State', d: () => 30.0 }, { n: "second", w: 'State', d: () => 75.0 }], { body: (self) => DiagBuildVisual_body(self) });
export const DiagBuildVisual_Item = rt.struct("DiagBuildVisual_Item", 'plain', [{ n: "title" }, { n: "a" }, { n: "b" }, { n: "c" }, { n: "d" }]);
export function DiagBuildVisual_Item_image(self, v) {
return DiagVec_init(((self.a * v.x) + (self.b * v.y)), ((self.c * v.x) + (self.d * v.y)));
}
export const DiagBuildVisual_items = rt.lazy(() => [DiagBuildVisual_Item("\\(\\begin{pmatrix} 3 & 1 \\\\ 0 & 2 \\end{pmatrix}\\)", 3, 1, 0, 2), DiagBuildVisual_Item("\\(\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}\\)", 1, 1, 0, 1), DiagBuildVisual_Item("\\(\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}\\)", 2, 0, 0, 2)]);
export function DiagBuildVisual_arrow(degrees) {
return DiagVec_init((1.3 * Math.cos(((degrees * Math.PI) / 180))), (1.3 * Math.sin(((degrees * Math.PI) / 180))));
}
export function DiagBuildVisual_body(self) {
let index = Math.min(Math.max(self.choice, 0), (rt.seq.count(DiagBuildVisual_items()) - 1));
let item = rt.seq.at(DiagBuildVisual_items(), index);
let v = DiagBuildVisual_arrow(self.first); let w = DiagBuildVisual_arrow(self.second);
let imageV = DiagBuildVisual_Item_image(item, v); let imageW = DiagBuildVisual_Item_image(item, w);
let okV = (Math.abs(DiagVec_cross(v, imageV)) < 1e-6); let okW = (Math.abs(DiagVec_cross(w, imageW)) < 1e-6);
let independent = (Math.abs(DiagVec_cross(v, w)) > 1e-6);
let done = ((okV && okW) && independent);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(DiagBuildVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Zwei Pfeile bei ") + rt.int(Math.trunc(self.first)) + (" und ") + rt.int(Math.trunc(self.second)) + (" Grad und ihre Bilder")), ("" + ("Two arrows at ") + rt.int(Math.trunc(self.first)) + (" and ") + rt.int(Math.trunc(self.second)) + (" degrees and their images"))), ((context, size) => {
let plane = DiagPlane(rt.point((size.width / 2), (size.height - 62)), 40);
Ctx_diagAxes(context, plane, size);
if (independent) {
Ctx_diagParallelogram(context, plane, v, w, (done ? rt.alpha(SeqColor_good(), 0.28) : rt.alpha(rt.color.tertiary, 0.16)));
}
let zero = DiagPlane_at(plane, DiagVec_init(0, 0));
$L3: for (const $i2 of rt.iter([[v, imageV, okV, "1"], [w, imageW, okW, "2"]])) {
if (!(true)) continue; let vector = $i2[0]; let image = $i2[1]; let ok = $i2[2]; let name = $i2[3];
Ctx_seqLine(context, DiagPlane_at(plane, DiagVec_$16((-6), vector)), DiagPlane_at(plane, DiagVec_$16(6, vector)), rt.alpha((ok ? SeqColor_good() : rt.color.tertiary), 0.5), 1.2, true);
Ctx_diagArrow(context, zero, DiagPlane_at(plane, image), rt.alpha(SeqColor_point(), 0.4), 3);
Ctx_diagArrow(context, zero, DiagPlane_at(plane, vector), (ok ? SeqColor_good() : SeqColor_bad()), 5);
let side = ((name === "1") ? (-0.32) : 0.32);
let normal = DiagVec_init(((-vector.y) / 1.3), (vector.x / 1.3));
Ctx_seqLabel(context, name, DiagPlane_at(plane, DiagVec_$17(DiagVec_$16(0.85, vector), DiagVec_$16(side, normal))), undefined, (ok ? SeqColor_good() : SeqColor_bad()), 15, true);
}
Ctx_seqDot(context, zero, rt.color.secondary, 3);
}));
let $__builder2 = SeqSlider(rt.text("Pfeil 1 drehen", "Turn arrow 1"), ("" + rt.int(Math.trunc(self.first)) + ("°")), rt.binding(self, "first"), new rt.Range(0, 165, true), 15);
let $__builder3 = SeqSlider(rt.text("Pfeil 2 drehen", "Turn arrow 2"), ("" + rt.int(Math.trunc(self.second)) + ("°")), rt.binding(self, "second"), new rt.Range(0, 165, true), 15);
let $__builder4 = SeqStatus((done ? SeqStatus_Mood.good : ((okV && okW) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), DiagBuildVisual_status(self, index, okV, okW, independent));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", done, ((_u, now) => now));
return $__builder0$2;
}
export function DiagBuildVisual_status(self, index, okV, okW, independent) {
if (((okV && okW) && independent)) {
return ((index === 2) ? rt.text("Hier passt jede Richtung. Zwei verschiedene genügen, und S ist invertierbar.", "Here every direction works. Two different ones are enough, and S is invertible.") : rt.text("Zwei Eigenvektoren in verschiedenen Richtungen. Als Spalten ergeben sie ein invertierbares S.", "Two eigenvectors in different directions. As columns they form an invertible S."));
}
if ((okV && okW)) {
return ((index === 1) ? rt.text("Beide Pfeile sind Eigenvektoren, aber sie liegen auf derselben Geraden. Eine zweite Richtung hat die Scherung nicht.", "Both arrows are eigenvectors, but they lie on the same line. The shear has no second direction.") : rt.text("Beide liegen auf derselben Geraden. S hätte zwei parallele Spalten und keine Inverse. Such eine zweite Richtung.", "Both lie on the same line. S would have two parallel columns and no inverse. Look for a second direction."));
}
if ((okV || okW)) {
let name = (okV ? 1 : 2); let other = (okV ? 2 : 1);
return rt.text(("" + ("Pfeil ") + rt.int(name) + (" ist ein Eigenvektor. Bei Pfeil ") + rt.int(other) + (" zeigt das blaue Bild noch in eine andere Richtung.")), ("" + ("Arrow ") + rt.int(name) + (" is an eigenvector. The blue image of arrow ") + rt.int(other) + (" still points in a different direction.")));
}
return rt.text("Die blassen blauen Pfeile sind die Bilder. Drehe so, dass Pfeil und Bild auf derselben Geraden liegen.", "The pale blue arrows are the images. Turn until arrow and image lie on the same line.");
}
export const DiagDecideVisual = rt.struct("DiagDecideVisual", 'view', [{ n: "index", w: 'State', d: () => 0 }, { n: "stage", w: 'State', d: () => 0 }, { n: "finished", w: 'State', d: () => false }, { n: "hint", w: 'State', d: () => false }], { body: (self) => DiagDecideVisual_body(self) });
export const DiagDecideVisual_Item = rt.struct("DiagDecideVisual_Item", 'plain', [{ n: "matrix" }, { n: "polynomial" }, { n: "answers" }, { n: "shifted" }, { n: "hints" }, { n: "result" }]);
export function DiagDecideVisual_items(self) {
return [DiagDecideVisual_Item("\\(\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\)", "\\(\\lambda^2 + 1\\)", [false], null, [rt.text("λ² + 1 ist für jede reelle Zahl mindestens 1. Es gibt keine reelle Nullstelle.", "λ² + 1 is at least 1 for every real number. There is no real root.")], rt.text("Nicht über ℝ diagonalisierbar, es fehlen Nullstellen. Weitere Fragen erübrigen sich.", "Not diagonalizable over ℝ, roots are missing. No further questions needed.")), DiagDecideVisual_Item("\\(\\begin{pmatrix} 1 & 5 \\\\ 0 & 2 \\end{pmatrix}\\)", "\\((1 - \\lambda)(2 - \\lambda)\\)", [true, true], null, [rt.text("Das Polynom steht schon als Produkt von zwei Linearfaktoren da.", "The polynomial is already a product of two linear factors."), rt.text("Die Eigenwerte sind 1 und 2. Bei einer 2 × 2-Matrix sind das alle.", "The eigenvalues are 1 and 2. For a 2 × 2 matrix those are all.")], rt.text("Diagonalisierbar. Der Schnelltest genügt, einen Rang brauchst du nicht.", "Diagonalizable. The quick test is enough, no rank needed.")), DiagDecideVisual_Item("\\(\\begin{pmatrix} 2 & 0 & 1 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}\\)", "\\((2 - \\lambda)^2(1 - \\lambda)\\)", [true, false, true], "\\(A - 2E = \\begin{pmatrix} 0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & -1 \\end{pmatrix}\\)", [rt.text("Drei Linearfaktoren bei einer 3 × 3-Matrix: Das Polynom zerfällt.", "Three linear factors for a 3 × 3 matrix: the polynomial splits."), rt.text("Die 2 kommt doppelt vor.", "The 2 occurs twice."), rt.text("Die dritte Zeile ist das (−1)-fache der ersten. Der Rang ist 1, also gibt es 3 − 1 = 2 freie Unbekannte.", "The third row is −1 times the first. The rank is 1, so there are 3 − 1 = 2 free unknowns.")], rt.text("Diagonalisierbar: Zur doppelten 2 gehören zwei unabhängige Eigenvektoren.", "Diagonalizable: the double eigenvalue 2 has two independent eigenvectors.")), DiagDecideVisual_Item("\\(\\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 4 \\end{pmatrix}\\)", "\\((1 - \\lambda)^2(4 - \\lambda)\\)", [true, false, false], "\\(A - E = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 3 \\end{pmatrix}\\)", [rt.text("Drei Linearfaktoren bei einer 3 × 3-Matrix: Das Polynom zerfällt.", "Three linear factors for a 3 × 3 matrix: the polynomial splits."), rt.text("Die 1 kommt doppelt vor.", "The 1 occurs twice."), rt.text("Hier sind es zwei Pivots, also Rang 2. Es bleibt nur 3 − 2 = 1 freie Unbekannte.", "There are two pivots, so the rank is 2. Only 3 − 2 = 1 free unknown remains.")], rt.text("Nicht diagonalisierbar: Zur doppelten 1 gibt es nur eine Richtung.", "Not diagonalizable: the double eigenvalue 1 has only one direction.")), DiagDecideVisual_Item("\\(\\begin{pmatrix} 3 & 0 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 3 \\end{pmatrix}\\)", "\\((3 - \\lambda)^3\\)", [true, false, false], "\\(A - 3E = \\begin{pmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}\\)", [rt.text("(3 − λ)³ ist ein Produkt aus drei Linearfaktoren, nur eben dreimal derselbe.", "(3 − λ)³ is a product of three linear factors, just the same one three times."), rt.text("Die 3 kommt dreifach vor.", "The 3 occurs three times."), rt.text("Der Rang ist 1, also gibt es nur 3 − 1 = 2 unabhängige Eigenvektoren. Gebraucht werden aber drei.", "The rank is 1, so there are only 3 − 1 = 2 independent eigenvectors. But three are needed.")], rt.text("Nicht diagonalisierbar: Zwei Richtungen sind bei einem dreifachen Eigenwert zu wenig.", "Not diagonalizable: two directions are too few for a triple eigenvalue."))];
}
export function DiagDecideVisual_questions(self) {
return [rt.text("Zerfällt das Polynom über ℝ in Linearfaktoren?", "Does the polynomial split into linear factors over ℝ?"), rt.text("Sind alle Eigenwerte verschieden?", "Are all eigenvalues different?"), rt.text("Gibt es zum mehrfachen Eigenwert so viele unabhängige Eigenvektoren, wie seine Vielfachheit verlangt?", "Does the repeated eigenvalue have as many independent eigenvectors as its multiplicity demands?")];
}
export function DiagDecideVisual_body(self) {
let all = DiagDecideVisual_items(self);
let now = Math.min(Math.max(self.index, 0), (rt.seq.count(all) - 1));
let item = rt.seq.at(all, now);
let at = Math.min(Math.max(self.stage, 0), (rt.seq.count(item.answers) - 1));
let $__builder0$6 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Matrix ") + rt.int((now + 1)) + (" von ") + rt.int(rt.seq.count(all))), ("" + ("Matrix ") + rt.int((now + 1)) + (" of ") + rt.int(rt.seq.count(all))))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1$3 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.color(rt.v.hstack(0.5, 14, (() => {
let $__builder0$2 = rt.v.fixed(rt.v.math(item.matrix, 17, true));
let $__builder1$2 = rt.v.vstack(0, 4, (() => {
let $__builder0$3 = rt.v.color(rt.v.font(rt.v.text(rt.text("Charakteristisches Polynom", "Characteristic polynomial")), rt.appFont(12, "medium")), rt.color.secondary);
let $__builder1 = rt.v.fixed(rt.v.math(item.polynomial, 17, true));
return rt.v.block($__builder0$3, $__builder1);
}));
let $__builder2 = rt.v.spacer(0);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
})), rt.color.ink), 12), undefined, undefined, Infinity, 92, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$3 = rt.v.each(new rt.Range(0, (self.finished ? rt.seq.count(item.answers) : at), false), (($k1) => $k1), ((k) => {
let $__builder0$4 = null;
if ((k < rt.seq.count(item.answers)) && (k < rt.seq.count(DiagDecideVisual_questions(self)))) {
let $__builder1$4 = DiagDecideVisual_answered(self, rt.seq.at(DiagDecideVisual_questions(self), k), rt.seq.at(item.answers, k));
let $__builder2$2 = $__builder1$4;
$__builder0$4 = rt.v.maybe($__builder2$2);
} else {
$__builder0$4 = rt.v.maybe(null);
}
return $__builder0$4;
}));
let $__builder3;
if ((!self.finished)) {
let $__builder4 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(DiagDecideVisual_questions(self), Math.min(at, (rt.seq.count(DiagDecideVisual_questions(self)) - 1)))), rt.appFont(17, "bold")), rt.color.ink), false, true);
let $__builder5 = null;
{ let $c2, shifted; if ((at === 2) && ($c2 = item.shifted, true) && $c2 != null && (shifted = $c2, true)) {
let $__builder6 = rt.v.color(rt.v.fixed(rt.v.math(shifted, 16, true)), rt.color.ink);
let $__builder7 = $__builder6;
$__builder5 = rt.v.maybe($__builder7);
} else {
$__builder5 = rt.v.maybe(null);
} }
let $__builder8 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqButton(rt.text("Ja", "Yes"), undefined, undefined, (() => DiagDecideVisual_answer(self, true)));
let $__builder1$5 = SeqButton(rt.text("Nein", "No"), undefined, undefined, (() => DiagDecideVisual_answer(self, false)));
return rt.v.block($__builder0$5, $__builder1$5);
}));
let $__builder9;
if (self.hint && (at < rt.seq.count(item.hints))) {
let $__builder10 = SeqStatus(SeqStatus_Mood.bad, rt.seq.at(item.hints, at));
let $__builder11 = $__builder10;
$__builder9 = rt.v.either(0, $__builder11);
} else {
let $__builder12 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Entscheide zuerst selbst. Bei einem Irrtum bekommst du einen Hinweis.", "Decide for yourself first. If you are wrong, you get a hint."));
let $__builder13 = $__builder12;
$__builder9 = rt.v.either(1, $__builder13);
}
let $__builder14 = rt.v.block($__builder4, $__builder5, $__builder8, $__builder9);
$__builder3 = rt.v.either(0, $__builder14);
} else {
let $__builder15 = SeqStatus(SeqStatus_Mood.good, item.result);
let $__builder16 = SeqButton(((now < (rt.seq.count(all) - 1)) ? rt.text("Nächste Matrix", "Next matrix") : rt.text("Noch einmal", "Play again")), "arrow.right", undefined, (() => {
if (!(self.finished)) {
return;
}
self.index = ((now + 1) % rt.seq.count(all));
self.stage = 0;
self.hint = false;
self.finished = false;
}));
let $__builder17 = rt.v.block($__builder15, $__builder16);
$__builder3 = rt.v.either(1, $__builder17);
}
return rt.v.block($__builder0, $__builder1$3, $__builder2$3, $__builder3);
})), "success", self.finished, ((_u, done) => done));
return $__builder0$6;
}
export function DiagDecideVisual_answer(self, value) {
let all = DiagDecideVisual_items(self);
if (!((!self.finished) && rt.seq.contains(rt.seq.indices(all), self.index))) {
return;
}
let answers = rt.seq.at(all, self.index).answers;
if (!(rt.seq.contains(rt.seq.indices(answers), self.stage))) {
return;
}
if (!((rt.seq.at(answers, self.stage) === value))) {
self.hint = true;
return;
}
self.hint = false;
if (((self.stage + 1) < rt.seq.count(answers))) {
(self.stage = (self.stage + 1));
} else {
self.finished = true;
}
}
export function DiagDecideVisual_answered(self, question, value) {
return rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(question), rt.appFont(14)), rt.color.secondary), false, true);
let $__builder1 = rt.v.spacer(6);
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((value ? rt.text("Ja", "Yes") : rt.text("Nein", "No"))), rt.appFont(14, "bold")), rt.color.accentText);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
}
export const DiagCollideVisual = rt.struct("DiagCollideVisual", 'view', [{ n: "a", w: 'State', d: () => 3.0 }], { body: (self) => DiagCollideVisual_body(self) });
export function DiagCollideVisual_body(self) {
let value = self.a;
let lost = (Math.abs((value - 1)) < 1e-9); let equal = (Math.abs((value - 2)) < 1e-9);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(270, rt.text(("" + ("Eigenwerte 1, 2 und ") + rt.seqNumber(value) + (". Eigenvektoren (1, 0) und (1, ") + rt.seqNumber((value - 1)) + (") in der Ebene.")), ("" + ("Eigenvalues 1, 2 and ") + rt.seqNumber(value) + (". Eigenvectors (1, 0) and (1, ") + rt.seqNumber((value - 1)) + (") in the plane."))), ((context, size) => {
let lineY = 44;
function spot(t) {
return (34 + ((size.width - 68) * ((t + 0.5) / 3.5)));
}
Ctx_seqLabel(context, rt.text("Eigenwerte", "Eigenvalues"), rt.point(12, 12), rt.unit.leading, undefined, 12, true);
Ctx_seqLine(context, rt.point(14, lineY), rt.point((size.width - 14), lineY), rt.color.tertiary, 1.5);
$L1: for (const k of rt.iter(new rt.Range(0, 3, true))) {

Ctx_seqLabel(context, ("" + rt.int(k)), rt.point(spot(k), (lineY + 17)), undefined, undefined, 11);
}
Ctx_seqDot(context, rt.point(spot(1), lineY), SeqColor_point(), 7);
Ctx_seqDot(context, rt.point(spot(2), lineY), rt.color.secondary, 7);
let mover = rt.point(spot(value), lineY);
Ctx_seqDot(context, mover, (lost ? SeqColor_bad() : SeqColor_marker()), 5, true);
Ctx_seqLabel(context, "a", rt.point(mover.x, (lineY - 18)), undefined, (lost ? SeqColor_bad() : rt.color.ink), 14, true);
Ctx_seqLine(context, rt.point(0, 76), rt.point(size.width, 76), rt.color.border, 1.5);
Ctx_seqLabel(context, rt.text("Eigenvektoren", "Eigenvectors"), rt.point(12, 90), rt.unit.leading, undefined, 12, true);
let plane = DiagPlane(rt.point((size.width * 0.36), 190), 46);
let v1 = DiagVec_init(1.7, 0); let va = DiagVec_$16(1.7, DiagVec_init(1, (value - 1)));
let room = ((va.y < 0) ? 1.5 : 1.9);
let shown = ((Math.abs(va.y) > room) ? DiagVec_$16((room / Math.abs(va.y)), va) : va);
Ctx_seqLine(context, DiagPlane_at(plane, DiagVec_init((-2), 0)), DiagPlane_at(plane, DiagVec_init(5, 0)), rt.alpha(rt.color.tertiary, 0.7), 1.2);
Ctx_seqLine(context, DiagPlane_at(plane, DiagVec_init(0, (-1.6))), DiagPlane_at(plane, DiagVec_init(0, 1.9)), rt.alpha(rt.color.tertiary, 0.7), 1.2);
Ctx_diagParallelogram(context, plane, v1, shown, rt.alpha(SeqColor_good(), 0.2));
let zero = DiagPlane_at(plane, DiagVec_init(0, 0));
Ctx_diagArrow(context, zero, DiagPlane_at(plane, v1), SeqColor_point(), (lost ? 8 : 4));
Ctx_diagArrow(context, zero, DiagPlane_at(plane, shown), (lost ? SeqColor_bad() : SeqColor_marker()), 4);
Ctx_seqLabel(context, rt.text("zu 1", "for 1"), rt.point((DiagPlane_at(plane, v1).x + 8), (DiagPlane_at(plane, v1).y + ((value < 1) ? (-11) : 11))), rt.unit.leading, SeqColor_point(), 13, true);
if ((!lost)) {
Ctx_seqLabel(context, rt.text("zu a", "for a"), rt.point((DiagPlane_at(plane, shown).x + 8), DiagPlane_at(plane, shown).y), rt.unit.leading, rt.color.ink, 13, true);
}
Ctx_seqDot(context, zero, rt.color.secondary, 3.5, true);
Ctx_seqLabel(context, rt.text("zu 2", "for 2"), rt.point((zero.x - 13), (zero.y - 13)), rt.unit.trailing, rt.color.secondary, 13, true);
}));
let $__builder1 = SeqSlider(rt.text("Eigenwert a", "Eigenvalue a"), ("a = " + rt.seqNumber(value)), rt.binding(self, "a"), new rt.Range((-0.5), 3, true), 0.25);
let $__builder2 = DiagRow(rt.text("Zusammengestoßene Eigenwerte", "Collided eigenvalues"), (lost ? "1 = a" : (equal ? "2 = a" : rt.text("keine", "none"))), (lost ? SeqColor_bad() : rt.color.ink));
let $__builder3 = DiagRow(rt.text("Unabhängige Eigenvektoren", "Independent eigenvectors"), (lost ? "2" : "3"), (lost ? SeqColor_bad() : SeqColor_good()));
let $__builder4;
if (lost) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, rt.text("Hier fallen auch die Vektoren zusammen. Es bleiben zwei Richtungen für drei Dimensionen, die Basis ist verloren.", "Here the vectors collapse too. Two directions remain for three dimensions, the basis is lost."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if (equal) {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, rt.text("Die Eigenwerte sind gleich, die Vektoren bleiben verschieden. Der doppelte Eigenwert schadet nicht.", "The eigenvalues are equal, but the vectors stay different. The double eigenvalue does no harm."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else if ((Math.abs((value - 1)) < 0.3)) {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Die beiden Pfeile sind fast parallel, aber noch verschieden. Das genügt.", "The two arrows are almost parallel, but still different. That is enough."));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, rt.v.either(0, $__builder10));
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Drei verschiedene Eigenwerte, drei unabhängige Vektoren. Schiebe a auf die 2 und danach auf die 1.", "Three different eigenvalues, three independent vectors. Move a to 2 and then to 1."));
let $__builder12 = $__builder11;
$__builder4 = rt.v.either(1, rt.v.either(1, $__builder12));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "medium", (lost || equal), ((_u, now) => now));
return $__builder0$2;
}
export const DiagRoundVisual = rt.struct("DiagRoundVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }], { body: (self) => DiagRoundVisual_body(self) });
export const DiagRoundVisual_last = rt.lazy(() => 12);
export const DiagRoundVisual_root = rt.lazy(() => Math.sqrt(5.0));
export function DiagRoundVisual_big(n) {
return (Math.pow(((1 + DiagRoundVisual_root()) / 2), (n + 1)) / DiagRoundVisual_root());
}
export function DiagRoundVisual_small(n) {
return (Math.pow(((1 - DiagRoundVisual_root()) / 2), (n + 1)) / DiagRoundVisual_root());
}
export function DiagRoundVisual_body(self) {
let n = Math.min(Math.max(Math.trunc(self.position), 0), DiagRoundVisual_last());
let big = DiagRoundVisual_big(n); let small = DiagRoundVisual_small(n);
let count = rt.round((big - small));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(210, rt.text(("" + ("Abstand des großen Teils von der richtigen Anzahl, bei n = ") + rt.int(n) + (" etwa ") + rt.seqNumber(small, 4)), ("" + ("Distance of the big part from the exact count, about ") + rt.seqNumber(small, 4) + (" for n = ") + rt.int(n))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.6), 12.6, true), new rt.Range((-0.65), 0.65, true), size, 38);
let band = rt.rect(scale.left, SeqScale_y_2(scale, 0.5), (size.width - scale.left), (SeqScale_y_2(scale, (-0.5)) - SeqScale_y_2(scale, 0.5)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), band), rt.alpha(SeqColor_good(), 0.16));
Ctx_seqAxes(context, scale, [0, 3, 6, 9, 12], [(-0.5), 0, 0.5], 1);
Ctx_seqLabel(context, rt.text("hier rundet man richtig", "rounding works here"), rt.point((size.width - 14), (SeqScale_y_2(scale, 0.5) + 13)), rt.unit.trailing, SeqColor_good(), 12, true);
Ctx_seqLine(context, SeqScale_point(scale, (-0.6), 0), SeqScale_point(scale, 12.6, 0), SeqColor_good(), 1.5);
$L1: for (const k of rt.iter(new rt.Range(0, DiagRoundVisual_last(), true))) {

let point = SeqScale_point(scale, k, DiagRoundVisual_small(k));
if ((k <= n)) {
Ctx_seqLine(context, SeqScale_point(scale, k, 0), point, rt.alpha(SeqColor_point(), 0.4), 2);
Ctx_seqDot(context, point, SeqColor_point(), ((k === n) ? 6 : 4), (k === n));
}
}
}));
let $__builder1 = SeqSlider(rt.text("Stufen", "Stairs"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "position"), new rt.Range(0, 12, true));
let $__builder2 = DiagRow(rt.text("Großer Teil mit φ", "Big part with φ"), rt.seqNumber(big, 4, true), SeqColor_point());
let $__builder3 = DiagRow(rt.text("Kleiner Teil mit ψ", "Small part with ψ"), rt.seqNumber(small, 4, true), SeqColor_bad());
let $__builder4 = DiagRow(rt.text("Differenz, also Arten", "Difference, the number of ways"), rt.seqNumber(count, 0), SeqColor_good());
let $__builder5 = SeqStatus(((n >= 5) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((n < 5) ? rt.text(("" + ("Der Abstand ist ") + rt.seqNumber(Math.abs(small), 3) + (", also weniger als ½. Er wechselt bei jeder Stufe das Vorzeichen. Schiebe weiter.")), ("" + ("The distance is ") + rt.seqNumber(Math.abs(small), 3) + (", less than ½. It changes sign with every stair. Keep going."))) : rt.text(("" + ("Der kleine Teil war nie größer als ½ und wird immer unwichtiger. ") + rt.seqNumber(big, 4, true) + (" gerundet ist ") + rt.seqNumber(count, 0) + "."), ("" + ("The small part never exceeded ½ and matters less and less. ") + rt.seqNumber(big, 4, true) + (" rounds to ") + rt.seqNumber(count, 0) + "."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", n);
return $__builder0$2;
}
export const DiagLongVisual = rt.struct("DiagLongVisual", 'view', [{ n: "first", w: 'State', d: () => 1.25 }, { n: "second", w: 'State', d: () => 0.5 }, { n: "task", w: 'State', d: () => 0 }], { body: (self) => DiagLongVisual_body(self) });
export const DiagLongVisual_v1 = rt.lazy(() => DiagVec_init(2, 1));
export const DiagLongVisual_v2 = rt.lazy(() => DiagVec_init((-1), 1));
export function DiagLongVisual_tasks(self) {
return [rt.text("Der Vektor soll auf Dauer verschwinden.", "The vector should vanish in the long run."), rt.text("Er soll zur Ruhe kommen, aber nicht im Nullpunkt.", "It should settle down, but not at the origin."), rt.text("Er soll auf Dauer zwischen zwei Punkten hin und her springen.", "In the long run it should jump back and forth between two points.")];
}
export function DiagLongVisual_solved(task, p, q) {
let values = [p, q];
if (!(rt.seq.every(values, (($0) => (Math.abs($0) <= 1))))) {
return false;
}
$W2: { const $s1 = task;
if (rt.eq(0, $s1)) {
return rt.seq.every(values, (($0$2) => (Math.abs($0$2) < 1)));
break $W2; }
if (rt.eq(1, $s1)) {
return (rt.seq.contains(values, 1) && (!rt.seq.contains(values, (-1))));
break $W2; }
{
return rt.seq.contains(values, (-1));
break $W2; }
}
}
export function DiagLongVisual_fate(self, value) {
if ((value === 1)) {
return rt.text("bleibt", "stays");
}
if ((value === (-1))) {
return rt.text("springt", "jumps");
}
if ((value === 0)) {
return rt.text("sofort weg", "gone at once");
}
return ((Math.abs(value) < 1) ? rt.text("verschwindet", "vanishes") : rt.text("wächst", "grows"));
}
export function DiagLongVisual_body(self) {
let all = DiagLongVisual_tasks(self);
let now = Math.min(Math.max(self.task, 0), (rt.seq.count(all) - 1));
let p = self.first; let q = self.second;
let done = DiagLongVisual_solved(now, p, q);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(0, 3, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Auftrag ") + rt.int((now + 1)) + (" von ") + rt.int(rt.seq.count(all))), ("" + ("Task ") + rt.int((now + 1)) + (" of ") + rt.int(rt.seq.count(all))))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(all, now)), rt.appFont(17, "bold")), rt.color.ink), false, true);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqPlot(240, rt.text(("" + ("Bahn des Startvektors mit den Eigenwerten ") + rt.seqNumber(p) + (" und ") + rt.seqNumber(q)), ("" + ("Path of the starting vector with eigenvalues ") + rt.seqNumber(p) + (" and ") + rt.seqNumber(q))), ((context, size) => {
let plane = DiagPlane(rt.point((size.width / 2), (size.height * 0.56)), 36);
Ctx_seqLine(context, DiagPlane_at(plane, DiagVec_$16((-6), DiagLongVisual_v1())), DiagPlane_at(plane, DiagVec_$16(6, DiagLongVisual_v1())), rt.alpha(SeqColor_good(), 0.5), 2);
Ctx_seqLine(context, DiagPlane_at(plane, DiagVec_$16((-6), DiagLongVisual_v2())), DiagPlane_at(plane, DiagVec_$16(6, DiagLongVisual_v2())), rt.alpha(SeqColor_good(), 0.5), 2);
Ctx_seqLabel(context, "v₁", rt.point(DiagPlane_at(plane, DiagVec_$16(1.9, DiagLongVisual_v1())).x, (DiagPlane_at(plane, DiagVec_$16(1.9, DiagLongVisual_v1())).y + 15)), undefined, SeqColor_good(), 14, true);
Ctx_seqLabel(context, "v₂", rt.point((DiagPlane_at(plane, DiagVec_$16(2.8, DiagLongVisual_v2())).x - 14), (DiagPlane_at(plane, DiagVec_$16(2.8, DiagLongVisual_v2())).y + 6)), undefined, SeqColor_good(), 14, true);
let points = rt.seq.map(new rt.Range(0, 14, true), ((n) => DiagPlane_at(plane, DiagVec_$17(DiagVec_$16(Math.pow(p, n), DiagLongVisual_v1()), DiagVec_$16(Math.pow(q, n), DiagLongVisual_v2())))));
$L2: for (const $i1 of rt.iter(rt.seq.zip(points, rt.seq.dropFirst(points)))) {
if (!(true)) continue; let a = $i1[0]; let b = $i1[1];
Ctx_seqLine(context, a, b, rt.alpha(SeqColor_point(), 0.35), 1.6);
}
$L3: for (const point of rt.iter(rt.seq.dropFirst(points))) {

Ctx_seqDot(context, point, SeqColor_point(), 4);
}
{ let $c4, start; if (($c4 = rt.seq.first(points), true) && $c4 != null && (start = $c4, true)) {
Ctx_seqDot(context, start, SeqColor_marker(), 6, true);
Ctx_seqLabel(context, rt.text("Start", "Start"), rt.point((start.x + 14), (start.y - 8)), rt.unit.leading, rt.color.ink, 12, true);
} }
}));
let $__builder2 = SeqSlider(rt.text(("" + ("λ₁, Anteil v₁ ") + DiagLongVisual_fate(self, p)), ("" + ("λ₁, part v₁ ") + DiagLongVisual_fate(self, p))), ("λ₁ = " + rt.seqNumber(p)), rt.binding(self, "first"), new rt.Range((-1.25), 1.25, true), 0.25);
let $__builder3 = SeqSlider(rt.text(("" + ("λ₂, Anteil v₂ ") + DiagLongVisual_fate(self, q)), ("" + ("λ₂, part v₂ ") + DiagLongVisual_fate(self, q))), ("λ₂ = " + rt.seqNumber(q)), rt.binding(self, "second"), new rt.Range((-1.25), 1.25, true), 0.25);
let $__builder4;
if (done) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, DiagLongVisual_success(self, now, p, q));
let $__builder6 = SeqButton(((now < (rt.seq.count(all) - 1)) ? rt.text("Nächster Auftrag", "Next task") : rt.text("Noch einmal", "Play again")), "arrow.right", undefined, (() => {
self.task = ((now + 1) % rt.seq.count(all));
self.first = 1.25;
self.second = 0.5;
}));
let $__builder7 = rt.v.block($__builder5, $__builder6);
$__builder4 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, DiagLongVisual_open(self, now, p, q));
let $__builder9 = $__builder8;
$__builder4 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "success", done, ((_u, now$2) => now$2));
return $__builder0$3;
}
export function DiagLongVisual_success(self, task, p, q) {
$W2: { const $s1 = task;
if (rt.eq(0, $s1)) {
return rt.text("Geschafft. Beide Beträge sind kleiner als 1, also schrumpft jeder Anteil.", "Done. Both absolute values are less than 1, so every part shrinks.");
break $W2; }
if (rt.eq(1, $s1)) {
return (((p === 1) && (q === 1)) ? rt.text("Geschafft, der Vektor bewegt sich gar nicht. Probiere auch, nur einen Eigenwert auf 1 zu stellen.", "Done, the vector does not move at all. Also try setting only one eigenvalue to 1.") : rt.text("Geschafft. Der Anteil zum Eigenwert 1 bleibt stehen, der andere verschwindet.", "Done. The part with eigenvalue 1 stays, the other one vanishes."));
break $W2; }
{
return rt.text("Geschafft. Beim Eigenwert −1 klappt der Anteil in jedem Schritt um und wird nie kleiner.", "Done. With eigenvalue −1 the part flips in every step and never gets smaller.");
break $W2; }
}
}
export function DiagLongVisual_open(self, task, p, q) {
if (((Math.abs(p) > 1) || (Math.abs(q) > 1))) {
return rt.text("Ein Anteil wächst und läuft aus dem Bild. Woran liegt das?", "One part grows and leaves the picture. What causes this?");
}
$W2: { const $s1 = task;
if (rt.eq(0, $s1)) {
return rt.text("Nichts wächst mehr, aber ein Anteil wird auch nicht kleiner.", "Nothing grows any more, but one part does not get smaller either.");
break $W2; }
if (rt.eq(1, $s1)) {
return (((p === (-1)) || (q === (-1))) ? rt.text("Ein Anteil springt für immer hin und her. So kommt der Vektor nicht zur Ruhe.", "One part jumps back and forth forever. The vector does not settle down.") : rt.text("Jetzt verschwindet alles. Ein Anteil müsste stehen bleiben.", "Now everything vanishes. One part would have to stay."));
break $W2; }
{
return rt.text("Noch springt auf Dauer nichts. Welche Zahl ändert nur das Vorzeichen?", "Nothing jumps in the long run yet. Which number changes only the sign?");
break $W2; }
}
}
