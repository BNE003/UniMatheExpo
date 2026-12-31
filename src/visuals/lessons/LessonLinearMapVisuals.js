// Erzeugt mit `npm run port-visuals` aus LessonLinearMapVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const LmapVector = rt.struct("LmapVector", 'plain', [{ n: "x" }, { n: "y" }]);
export function LmapVector_init(x, y) {
const self = { v: LmapVector.raw() };
self.v = rt.w(self.v, "x", x);
self.v = rt.w(self.v, "y", y);
return self.v;
return self.v;
}
export function LmapVector_$17(a, b) {
return LmapVector_init((a.x + b.x), (a.y + b.y));
}
export function LmapVector_$16(s, a) {
return LmapVector_init((s * a.x), (s * a.y));
}
export function LmapVector_isNear(self, other) {
return ((Math.abs((self.x - other.x)) + Math.abs((self.y - other.y))) < 1e-6);
}
export function LmapVector_pair(self) {
let whole = ((Math.abs((self.x - rt.round(self.x))) < 1e-9) && (Math.abs((self.y - rt.round(self.y))) < 1e-9));
return (((("(" + rt.seqNumber(self.x)) + (whole ? ", " : rt.text("; ", ", "))) + rt.seqNumber(self.y)) + ")");
}
export const LmapMatrix = rt.struct("LmapMatrix", 'plain', [{ n: "first" }, { n: "second" }]);
export function LmapMatrix_apply(self, v) {
return LmapVector_$17(LmapVector_$16(v.x, self.first), LmapVector_$16(v.y, self.second));
}
export function LmapMatrix_tex(self) {
return ("" + ("\\begin{pmatrix} ") + lmapTex(self.first.x) + (" & ") + lmapTex(self.second.x) + (" \\\\ ") + lmapTex(self.first.y) + (" & ") + lmapTex(self.second.y) + (" \\end{pmatrix}"));
}
export function lmapTex(value) {
return rt.seqNumber(value).replaceAll(",", "{,}").replaceAll("−", "-");
}
export const LmapPlane = rt.struct("LmapPlane", 'plain', [{ n: "origin" }, { n: "unit" }]);
export function LmapPlane_point(self, v) {
return rt.point((self.origin.x + (self.unit * v.x)), (self.origin.y - (self.unit * v.y)));
}
export const lmapLetterF = rt.lazy(() => [LmapVector_init(0, 0), LmapVector_init(0.8, 0), LmapVector_init(0.8, 1.2), LmapVector_init(2, 1.2), LmapVector_init(2, 2), LmapVector_init(0.8, 2), LmapVector_init(0.8, 3.2), LmapVector_init(2.4, 3.2), LmapVector_init(2.4, 4), LmapVector_init(0, 4)]);
export const lmapLetterJ = rt.lazy(() => [LmapVector_init(3.4, (-1)), LmapVector_init(5.4, (-1)), LmapVector_init(5.4, 4), LmapVector_init(4.6, 4), LmapVector_init(4.6, (-0.2)), LmapVector_init(3.4, (-0.2))]);
export function Ctx_lmapArrow(self, a, b, color, width = 3, head = 11) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 2))) {
return;
}
let size = Math.min(head, (length * 0.6));
let ux = (dx / length); let uy = (dy / length);
let neck = rt.point((b.x - (ux * size)), (b.y - (uy * size)));
Ctx_seqLine(self, a, neck, color, width);
let tip = rt.paths.empty();
(tip = rt.paths.lines(tip, [b, rt.point((neck.x - ((uy * size) * 0.5)), (neck.y + ((ux * size) * 0.5))), rt.point((neck.x + ((uy * size) * 0.5)), (neck.y - ((ux * size) * 0.5)))]));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export function Ctx_lmapBoldArrow(self, a, b) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 2))) {
return;
}
Ctx_lmapArrow(self, a, b, rt.alpha(rt.color.navy, 0.75), 5.5, 15);
Ctx_lmapArrow(self, a, rt.point((b.x - ((2.5 * dx) / length)), (b.y - ((2.5 * dy) / length))), SeqColor_marker(), 3, 11);
}
export function Ctx_lmapBoldDot(self, point) {
Ctx_seqDot(self, point, rt.alpha(rt.color.navy, 0.75), 6.5);
Ctx_seqDot(self, point, SeqColor_marker(), 4.5);
}
export function Ctx_lmapAxes(self, plane, rect) {
Ctx_seqLine(self, rt.point(rect.x, plane.origin.y), rt.point(((r) => r.x + r.width)(rect), plane.origin.y), rt.alpha(rt.color.tertiary, 0.8), 1.2);
Ctx_seqLine(self, rt.point(plane.origin.x, rect.y), rt.point(plane.origin.x, ((r) => r.y + r.height)(rect)), rt.alpha(rt.color.tertiary, 0.8), 1.2);
}
export function Ctx_lmapGrid(self, plane, u, v, color) {
$L1: for (const k of rt.iter(new rt.Range((-9), 9, true))) {

let along = k;
Ctx_seqLine(self, LmapPlane_point(plane, LmapVector_$17(LmapVector_$16(along, v), LmapVector_$16((-20), u))), LmapPlane_point(plane, LmapVector_$17(LmapVector_$16(along, v), LmapVector_$16(20, u))), color, 1);
Ctx_seqLine(self, LmapPlane_point(plane, LmapVector_$17(LmapVector_$16(along, u), LmapVector_$16((-20), v))), LmapPlane_point(plane, LmapVector_$17(LmapVector_$16(along, u), LmapVector_$16(20, v))), color, 1);
}
}
export function Ctx_lmapShape(self, corners, plane, tint, line, width = 2, dashed = false) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(corners, (($0) => LmapPlane_point(plane, $0)))));
(path = rt.paths.close(path));
{ let $c1, tint$2; if (($c1 = tint, true) && $c1 != null && (tint$2 = $c1, true)) {
rt.ctx.fill(self, path, tint$2);
} }
rt.ctx.stroke(self, path, line, rt.strokeStyle(width, undefined, "round", undefined, (dashed ? [5, 4] : [])));
}
export function Ctx_lmapTipLabel(self, text, a, b, color, distance = 15) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.max(1, Math.sqrt(((dx * dx) + (dy * dy))));
Ctx_seqLabel(self, text, rt.point((b.x + ((distance * dx) / length)), (b.y + ((distance * dy) / length))), undefined, color, 13, true);
}
export const LmapPanels = rt.struct("LmapPanels", 'plain', [{ n: "left" }, { n: "right" }]);
export function LmapPanels_init(size) {
const self = { v: LmapPanels.raw() };
let width = ((size.width - 8) / 2);
self.v = rt.w(self.v, "left", rt.rect(0, 24, width, (size.height - 24)));
self.v = rt.w(self.v, "right", rt.rect((width + 8), 24, width, (size.height - 24)));
return self.v;
return self.v;
}
export function LmapPanels_plane(self, rect, span) {
return LmapPlane(rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), (Math.min(rect.width, rect.height) / (2 * span)));
}
export const LmapReadout = rt.struct("LmapReadout", 'view', [{ n: "title" }, { n: "math" }], { body: (self) => LmapReadout_body(self) });
export function LmapReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack(0.5, undefined, (() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary), false, true);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.color(rt.v.fixed(rt.v.math(("" + ("\\(") + self.math + ("\\)")), 17)), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const LmapItalicVisual = rt.struct("LmapItalicVisual", 'view', [{ n: "slant", w: 'State', d: () => 0.0 }, { n: "choice", w: 'State', d: () => 0 }, { n: "seen", w: 'State', d: () => rt.set([]) }], { body: (self) => LmapItalicVisual_body(self) });
export const LmapItalicVisual_points = rt.lazy(() => [["A", LmapVector_init(0, 4)], ["B", LmapVector_init(2, 2)], ["C", LmapVector_init(0, 0)], ["D", LmapVector_init(3.4, (-1))]]);
export function LmapItalicVisual_status(self) {
if (!((self.slant > 0.001))) {
return [SeqStatus_Mood.neutral, rt.text("Noch steht alles gerade. Schiebe die Schräge nach rechts.", "Everything is still upright. Move the slant to the right.")];
}
let mark = rt.seq.at(LmapItalicVisual_points(), self.choice);
let shift = (self.slant * mark[1].y);
let height = rt.seqNumber(mark[1].y);
let factor = ((mark[1].y < 0) ? ("" + "(" + height + (")")) : height);
if ((rt.seq.count(self.seen) === rt.seq.count(LmapItalicVisual_points()))) {
return [SeqStatus_Mood.good, rt.text(("" + ("Alle vier folgen einer Regel: Verschiebung gleich Schräge mal Höhe. Bei ") + (mark[0]) + (" ist das ") + rt.seqNumber(self.slant) + (" · ") + factor + (" = ") + rt.seqNumber(shift) + "."), ("" + ("All four follow one rule: shift equals slant times height. For ") + (mark[0]) + (" that is ") + rt.seqNumber(self.slant) + (" · ") + factor + (" = ") + rt.seqNumber(shift) + "."))];
}
if ((mark[1].y === 0)) {
return [SeqStatus_Mood.neutral, rt.text("C steht auf der Grundlinie und bleibt, wo er ist.", "C stands on the baseline and stays where it is.")];
}
return ((shift > 0) ? [SeqStatus_Mood.neutral, rt.text(("" + (mark[0]) + (" liegt in der Höhe ") + height + (" und rückt um ") + rt.seqNumber(shift) + (" nach rechts. Verfolge auch die anderen Punkte.")), ("" + (mark[0]) + (" lies at height ") + height + (" and moves ") + rt.seqNumber(shift) + (" to the right. Follow the other points too.")))] : [SeqStatus_Mood.neutral, rt.text(("" + (mark[0]) + (" liegt unter der Grundlinie, in der Höhe ") + height + (". Er rückt um ") + rt.seqNumber((-shift)) + (" nach links.")), ("" + (mark[0]) + (" lies below the baseline, at height ") + height + (". It moves ") + rt.seqNumber((-shift)) + (" to the left.")))]);
}
export function LmapItalicVisual_body(self) {
let s = self.slant;
let mark = rt.seq.at(LmapItalicVisual_points(), self.choice);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(232, rt.text(("" + ("Buchstaben F und J mit der Schräge ") + rt.seqNumber(s) + (", markiert ist Punkt ") + (mark[0])), ("" + ("Letters F and J with slant ") + rt.seqNumber(s) + (", point ") + (mark[0]) + (" is marked"))), ((context, size) => {
let unit = Math.min(37, (size.width / 8.6));
let plane = LmapPlane(rt.point(24, ((size.height - 24) - unit)), unit);
let slanted = LmapMatrix(LmapVector_init(1, 0), LmapVector_init(s, 1));
Ctx_seqLine(context, rt.point(0, plane.origin.y), rt.point(size.width, plane.origin.y), rt.alpha(rt.color.secondary, 0.7), 1.4);
Ctx_seqLabel(context, rt.text("Grundlinie", "Baseline"), rt.point((size.width - 8), (plane.origin.y + 11)), rt.unit.trailing);
$L1: for (const letter of rt.iter([lmapLetterF(), lmapLetterJ()])) {

Ctx_lmapShape(context, letter, plane, null, rt.color.tertiary, 1.5, true);
Ctx_lmapShape(context, rt.seq.map(letter, (($0) => LmapMatrix_apply(slanted, $0))), plane, rt.alpha(SeqColor_point(), 0.18), SeqColor_point(), 2.5);
}
$L2: for (const point of rt.iter(LmapItalicVisual_points())) {
 if (!(!rt.eq(point[0], mark[0]))) continue;
Ctx_seqDot(context, LmapPlane_point(plane, LmapMatrix_apply(slanted, point[1])), SeqColor_point(), 4);
}
let start = LmapPlane_point(plane, mark[1]); let end = LmapPlane_point(plane, LmapMatrix_apply(slanted, mark[1]));
Ctx_lmapBoldArrow(context, start, end);
Ctx_lmapBoldDot(context, end);
Ctx_seqLabel(context, mark[0], rt.point((start.x + ((mark[1].y < 0) ? 12 : (-12))), (start.y + ((mark[1].y > 0) ? (-11) : 13))), undefined, rt.color.ink, 14, true);
}));
let $__builder1 = SeqSlider(rt.text("Schräge", "Slant"), rt.seqNumber(s, 2, true), ({ get: (() => self.slant), set: (($0$2) => {
self.slant = $0$2;
if (($0$2 > 0.001)) {
(($t3) => (self.seen = $t3[0], $t3[1]))(rt.sets.insert(self.seen, self.choice));
}
}) }), new rt.Range(0, 0.5, true), 0.05);
let $__builder2 = SeqChips(rt.seq.map(LmapItalicVisual_points(), (() => { let $kp$ = (($k4) => $k4[0]); return (($0$3) => rt.kp($kp$, $0$3)); })()), ({ get: (() => self.choice), set: (($0$4) => {
self.choice = $0$4;
if ((self.slant > 0.001)) {
(($t5) => (self.seen = $t5[0], $t5[1]))(rt.sets.insert(self.seen, $0$4));
}
}) }));
let $__builder3 = SeqStatus(LmapItalicVisual_status(self)[0], LmapItalicVisual_status(self)[1]);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", (rt.seq.count(self.seen) === 4), ((_u, now) => now));
return $__builder0$2;
}
export const LmapTwoWaysVisual = rt.struct("LmapTwoWaysVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "addFirst", w: 'State', d: () => false }, { n: "mapFirst", w: 'State', d: () => false }], { body: (self) => LmapTwoWaysVisual_body(self) });
export const LmapTwoWaysVisual_Rule = rt.struct("LmapTwoWaysVisual_Rule", 'plain', [{ n: "title" }, { n: "f" }]);
export const LmapTwoWaysVisual_u = rt.lazy(() => LmapVector_init(2, 1));
export const LmapTwoWaysVisual_v = rt.lazy(() => LmapVector_init(1, 2));
export function LmapTwoWaysVisual_rules(self) {
return [LmapTwoWaysVisual_Rule(rt.text("schräg stellen", "slant"), (($0) => LmapVector_init(($0.x + (0.5 * $0.y)), $0.y))), LmapTwoWaysVisual_Rule(rt.text("1 nach rechts", "1 to the right"), (($0$2) => LmapVector_init(($0$2.x + 1), $0$2.y))), LmapTwoWaysVisual_Rule("\\((x,\\; \\frac{1}{2}y^2)\\)", (($0$3) => LmapVector_init($0$3.x, ((0.5 * $0$3.y) * $0$3.y))))];
}
export function LmapTwoWaysVisual_body(self) {
let f = rt.seq.at(LmapTwoWaysVisual_rules(self), self.choice).f;
let sumOfImages = LmapVector_$17(f(LmapTwoWaysVisual_u()), f(LmapTwoWaysVisual_v())); let imageOfSum = f(LmapVector_$17(LmapTwoWaysVisual_u(), LmapTwoWaysVisual_v()));
let equal = LmapVector_isNear(sumOfImages, imageOfSum);
let showA = self.addFirst; let showB = self.mapFirst;
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(LmapTwoWaysVisual_rules(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.addFirst = false;
self.mapFirst = false;
}) }));
let $__builder1 = SeqPlot(205, rt.text("Vorher die Vektoren u und v, nachher ihre Bilder auf zwei Wegen", "Before: the vectors u and v. After: their images along two ways"), ((context, size) => {
let unit = Math.min(28, ((size.width - 40) / 10));
let left = LmapPlane(rt.point(16, (size.height - 20)), unit);
let right = LmapPlane(rt.point((16 + (4.3 * unit)), (size.height - 20)), unit);
Ctx_seqLabel(context, rt.text("vorher", "before"), rt.point(left.origin.x, 13), rt.unit.leading, undefined, undefined, true);
Ctx_seqLabel(context, rt.text("nachher", "after"), rt.point((right.origin.x + 6), 13), rt.unit.leading, undefined, undefined, true);
Ctx_lmapAxes(context, left, rt.rect(6, 24, (3.7 * unit), (size.height - 34)));
Ctx_lmapAxes(context, right, rt.rect((right.origin.x - 8), 24, (size.width - right.origin.x), (size.height - 34)));
let zero = LmapVector_init(0, 0);
Ctx_lmapArrow(context, LmapPlane_point(left, zero), LmapPlane_point(left, LmapTwoWaysVisual_u()), SeqColor_point());
Ctx_lmapArrow(context, LmapPlane_point(left, (showA ? LmapTwoWaysVisual_u() : zero)), LmapPlane_point(left, (showA ? LmapVector_$17(LmapTwoWaysVisual_u(), LmapTwoWaysVisual_v()) : LmapTwoWaysVisual_v())), SeqColor_point());
Ctx_seqLabel(context, "u", LmapPlane_point(left, LmapVector_init(1.25, 0.25)), undefined, SeqColor_point(), 13, true);
Ctx_seqLabel(context, "v", LmapPlane_point(left, (showA ? LmapVector_init(2.8, 1.8) : LmapVector_init(0.25, 1.2))), undefined, SeqColor_point(), 13, true);
if (showA) {
Ctx_lmapBoldArrow(context, LmapPlane_point(left, zero), LmapPlane_point(left, LmapVector_$17(LmapTwoWaysVisual_u(), LmapTwoWaysVisual_v())));
}
if (showB) {
Ctx_lmapArrow(context, LmapPlane_point(right, zero), LmapPlane_point(right, f(LmapTwoWaysVisual_u())), SeqColor_point());
Ctx_lmapArrow(context, LmapPlane_point(right, f(LmapTwoWaysVisual_u())), LmapPlane_point(right, sumOfImages), SeqColor_point());
}
if (showA) {
Ctx_lmapBoldArrow(context, LmapPlane_point(right, zero), LmapPlane_point(right, imageOfSum));
}
if ((showA && showB)) {
if (equal) {
Ctx_seqDot(context, LmapPlane_point(right, imageOfSum), SeqColor_good(), 5, true);
} else {
Ctx_seqLine(context, LmapPlane_point(right, imageOfSum), LmapPlane_point(right, sumOfImages), SeqColor_bad(), 2.5, true);
Ctx_seqDot(context, LmapPlane_point(right, imageOfSum), SeqColor_bad(), 4.5);
Ctx_seqDot(context, LmapPlane_point(right, sumOfImages), SeqColor_bad(), 4.5);
}
}
}));
let $__builder2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Erst rechnen", "Add first"), "plus", (!showA), (() => self.addFirst = true));
let $__builder1$2 = SeqButton(rt.text("Erst abbilden", "Map first"), "arrow.right", (!showB), (() => self.mapFirst = true));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3;
if ((showA && showB)) {
let $__builder4 = SeqStatus((equal ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (equal ? rt.text(("" + ("Beide Wege enden bei ") + LmapVector_pair(imageOfSum) + (". Die Reihenfolge ist egal.")), ("" + ("Both ways end at ") + LmapVector_pair(imageOfSum) + (". The order does not matter."))) : rt.text(("" + ("Erst rechnen führt zu ") + LmapVector_pair(imageOfSum) + (", erst abbilden zu ") + LmapVector_pair(sumOfImages) + (". Die Wege trennen sich.")), ("" + ("Adding first leads to ") + LmapVector_pair(imageOfSum) + (", mapping first to ") + LmapVector_pair(sumOfImages) + (". The ways part.")))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, (showA ? rt.text(("" + ("Der gelbe Pfeil u + v wurde als Ganzes abgebildet und landet bei ") + LmapVector_pair(imageOfSum) + (". Geh jetzt den anderen Weg.")), ("" + ("The yellow arrow u + v was mapped as a whole and lands at ") + LmapVector_pair(imageOfSum) + (". Now take the other way."))) : (showB ? rt.text(("" + ("Die Bilder von u und v wurden aneinandergehängt. Ankunft bei ") + LmapVector_pair(sumOfImages) + (". Geh jetzt den anderen Weg.")), ("" + ("The images of u and v were joined tip to tail. Arrival at ") + LmapVector_pair(sumOfImages) + (". Now take the other way."))) : rt.text("Geh beide Wege. Kommst du am selben Punkt an?", "Take both ways. Do you arrive at the same point?"))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "light", (showA && showB));
return $__builder0$3;
}
export const LmapGridVisual = rt.struct("LmapGridVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "time", w: 'State', d: () => 0.0 }, { n: "verdict", w: 'State', d: () => null }], { body: (self) => LmapGridVisual_body(self) });
export const LmapGridVisual_Rule = rt.struct("LmapGridVisual_Rule", 'plain', [{ n: "title" }, { n: "isLinear" }, { n: "reason" }, { n: "f" }]);
export function LmapGridVisual_rules(self) {
return [LmapGridVisual_Rule("\\((x + \\frac{y}{2},\\; y - \\frac{x}{2})\\)", true, rt.text("Linear: Alle Linien bleiben gerade, parallel und gleich weit auseinander.", "Linear: all lines stay straight, parallel and evenly spaced."), (($0) => LmapVector_init(($0.x + (0.5 * $0.y)), ($0.y - (0.5 * $0.x))))), LmapGridVisual_Rule("\\((\\frac{1}{4}x^3,\\; y)\\)", false, rt.text("Nicht linear: Die Linien bleiben gerade, aber die Abstände sind ungleich. (1, 0) geht auf (0,25; 0), (2, 0) auf (2, 0).", "Not linear: the lines stay straight, but the spacing is uneven. (1, 0) goes to (0.25, 0), (2, 0) to (2, 0)."), (($0$2) => LmapVector_init((((0.25 * $0$2.x) * $0$2.x) * $0$2.x), $0$2.y))), LmapGridVisual_Rule("\\((x + \\frac{1}{4}y^2,\\; y)\\)", false, rt.text("Nicht linear: Die senkrechten Linien werden krumm.", "Not linear: the vertical lines become curved."), (($0$3) => LmapVector_init(($0$3.x + ((0.25 * $0$3.y) * $0$3.y)), $0$3.y))), LmapGridVisual_Rule("\\((\\frac{x+y}{2},\\; \\frac{x+y}{2})\\)", true, rt.text("Linear: Alles fällt auf eine Gerade, aber gleiche Abstände bleiben gleich.", "Linear: everything collapses onto a line, but equal distances stay equal."), (($0$4) => LmapVector_init((0.5 * ($0$4.x + $0$4.y)), (0.5 * ($0$4.x + $0$4.y)))))];
}
export function LmapGridVisual_body(self) {
let rule = rt.seq.at(LmapGridVisual_rules(self), self.choice);
let t = self.time;
let arrived = (t > 0.99);
let percent = Math.trunc(rt.round((t * 100)));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(LmapGridVisual_rules(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.time = 0;
self.verdict = null;
}) }));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Gitter der Ebene, zu ") + rt.int(percent) + (" Prozent in der neuen Lage")), ("" + ("Grid of the plane, ") + rt.int(percent) + (" percent of the way to its new position"))), ((context, size) => {
let plane = LmapPlane(rt.point((size.width / 2), (size.height / 2)), (size.height / 6.6));
Ctx_lmapAxes(context, plane, ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size));
function moved(p) {
return LmapVector_$17(LmapVector_$16((1 - t), p), LmapVector_$16(t, rule.f(p)));
}
let steps = rt.seq.map(new rt.Range(0, 32, true), (($0$3) => ((-2) + ($0$3 / 8))));
$L2: for (const k of rt.iter(new rt.Range((-4), 4, true))) {

let c = (0.5 * k);
let upright = rt.paths.empty(); let level = rt.paths.empty();
(upright = rt.paths.lines(upright, rt.seq.map(steps, (($0$4) => LmapPlane_point(plane, moved(LmapVector_init(c, $0$4)))))));
(level = rt.paths.lines(level, rt.seq.map(steps, (($0$5) => LmapPlane_point(plane, moved(LmapVector_init($0$5, c)))))));
let strong = ((k % 2) === 0);
rt.ctx.stroke(context, upright, rt.alpha(SeqColor_point(), (strong ? 0.95 : 0.45)), (strong ? 2 : 1.2));
rt.ctx.stroke(context, level, rt.alpha(SeqColor_good(), (strong ? 0.95 : 0.45)), (strong ? 2 : 1.2));
}
Ctx_lmapBoldDot(context, LmapPlane_point(plane, moved(LmapVector_init(0, 0))));
}));
let $__builder2 = SeqSlider(rt.text("Von vorher nach nachher", "From before to after"), ("" + rt.int(percent) + (" %")), rt.binding(self, "time"), new rt.Range(0, 1, true), 0.05);
let $__builder3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Linear", "Linear"), "checkmark", (arrived && rt.eq(self.verdict, null)), (() => self.verdict = true));
let $__builder1$2 = SeqButton(rt.text("Nicht linear", "Not linear"), "xmark", (arrived && rt.eq(self.verdict, null)), (() => self.verdict = false));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4;
{ let $c3, verdict; if (($c3 = self.verdict, true) && $c3 != null && (verdict = $c3, true)) {
let $__builder5 = SeqStatus(((verdict === rule.isLinear) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (((verdict === rule.isLinear) ? "" : rt.text("Schau noch einmal hin. ", "Look again. ")) + rule.reason));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, (arrived ? rt.text("Prüfe: Sind die Linien gerade und parallel? Sind gleiche Abstände gleich geblieben?", "Check: are the lines straight and parallel? Have equal distances stayed equal?") : rt.text("Schiebe den Regler ganz nach rechts und beobachte die Linien.", "Move the slider all the way to the right and watch the lines.")));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
} }
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.verdict);
return $__builder0$3;
}
export const LmapObliqueVisual = rt.struct("LmapObliqueVisual", 'view', [{ n: "target", w: 'State', d: () => 0 }, { n: "lambda", w: 'State', d: () => 0.0 }, { n: "mu", w: 'State', d: () => 0.0 }], { body: (self) => LmapObliqueVisual_body(self) });
export const LmapObliqueVisual_targets = rt.lazy(() => [LmapVector_init(3, 3), LmapVector_init(1, (-1)), LmapVector_init(0, 3)]);
export const LmapObliqueVisual_v1 = rt.lazy(() => LmapVector_init(2, 1));
export const LmapObliqueVisual_v2 = rt.lazy(() => LmapVector_init(1, 2));
export const LmapObliqueVisual_w1 = rt.lazy(() => LmapVector_init(1, 1));
export const LmapObliqueVisual_w2 = rt.lazy(() => LmapVector_init((-1), 2));
export function LmapObliqueVisual_body(self) {
let goal = rt.seq.at(LmapObliqueVisual_targets(), self.target);
let l = self.lambda; let m = self.mu;
let position = LmapVector_$17(LmapVector_$16(l, LmapObliqueVisual_v1()), LmapVector_$16(m, LmapObliqueVisual_v2())); let image = LmapVector_$17(LmapVector_$16(l, LmapObliqueVisual_w1()), LmapVector_$16(m, LmapObliqueVisual_w2()));
let hit = LmapVector_isNear(position, goal);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(LmapObliqueVisual_targets(), (() => { let $kp$ = (($k1) => LmapVector_pair($k1)); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.target), set: (($0$2) => {
self.target = $0$2;
self.lambda = 0;
self.mu = 0;
}) }));
let $__builder1 = SeqPlot(184, rt.text(("" + ("Vorher der Punkt ") + LmapVector_pair(position) + (", nachher sein Bild ") + LmapVector_pair(image)), ("" + ("Before: the point ") + LmapVector_pair(position) + (". After: its image ") + LmapVector_pair(image))), ((context, size) => {
let panels = LmapPanels_init(size);
LmapObliqueVisual_draw(self, context, panels.left, LmapPanels_plane(panels, panels.left, 4), rt.text("vorher", "before"), LmapObliqueVisual_v1(), LmapObliqueVisual_v2(), ["v₁", "v₂"], l, m, goal, hit);
LmapObliqueVisual_draw(self, context, panels.right, LmapPanels_plane(panels, panels.right, 4), rt.text("nachher", "after"), LmapObliqueVisual_w1(), LmapObliqueVisual_w2(), ["f(v₁)", "f(v₂)"], l, m, null, hit);
Ctx_seqLine(context, rt.point((size.width / 2), 0), rt.point((size.width / 2), size.height), rt.color.border, 2);
}));
let $__builder2 = SeqSlider("λ", ("λ = " + rt.seqNumber(l)), rt.binding(self, "lambda"), new rt.Range((-2), 2, true));
let $__builder3 = SeqSlider("μ", ("μ = " + rt.seqNumber(m)), rt.binding(self, "mu"), new rt.Range((-2), 2, true));
let $__builder4 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (hit ? rt.text(("" + ("Gefunden: λ = ") + rt.seqNumber(l) + (" und μ = ") + rt.seqNumber(m) + (". Mit denselben Zahlen landet das Bild von ") + LmapVector_pair(goal) + (" bei ") + LmapVector_pair(image) + "."), ("" + ("Found: λ = ") + rt.seqNumber(l) + (" and μ = ") + rt.seqNumber(m) + (". With the same numbers the image of ") + LmapVector_pair(goal) + (" lands at ") + LmapVector_pair(image) + ".")) : rt.text(("" + ("Du bist bei ") + LmapVector_pair(position) + (", das Bild bei ") + LmapVector_pair(image) + (". Triff den grünen Punkt ") + LmapVector_pair(goal) + "."), ("" + ("You are at ") + LmapVector_pair(position) + (", the image at ") + LmapVector_pair(image) + (". Hit the green point ") + LmapVector_pair(goal) + "."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", hit, ((_u, now) => now));
return $__builder0$2;
}
export function LmapObliqueVisual_draw(self, context, rect, plane, title, a, b, names, l, m, goal, hit) {
let zero = LmapPlane_point(plane, LmapVector_init(0, 0));
Ctx_seqLabel(context, title, rt.point((rect.x + 8), 13), rt.unit.leading, undefined, undefined, true);
let inner = context;
(inner = rt.ctx.clip(inner, rt.paths.rect(rt.paths.empty(), rect)));
Ctx_lmapGrid(inner, plane, a, b, rt.alpha(SeqColor_point(), 0.28));
Ctx_lmapAxes(inner, plane, rect);
let corner = LmapPlane_point(plane, LmapVector_$16(l, a)); let end = LmapPlane_point(plane, LmapVector_$17(LmapVector_$16(l, a), LmapVector_$16(m, b)));
$L2: for (const $i1 of rt.iter([[rt.alpha(rt.color.navy, 0.75), 6], [SeqColor_marker(), 3.5]])) {
if (!(true)) continue; let color = $i1[0]; let width = $i1[1];
Ctx_seqLine(inner, zero, corner, color, width);
Ctx_seqLine(inner, corner, end, color, width);
}
$L4: for (const $i3 of rt.iter([[a, names[0]], [b, names[1]]])) {
if (!(true)) continue; let vector = $i3[0]; let name = $i3[1];
Ctx_lmapArrow(inner, zero, LmapPlane_point(plane, vector), SeqColor_point(), 2.5, 9);
Ctx_lmapTipLabel(inner, name, zero, LmapPlane_point(plane, vector), rt.color.ink, (rt.eq(goal, null) ? 17 : 12));
}
{ let $c5, goal$2; if (($c5 = goal, true) && $c5 != null && (goal$2 = $c5, true)) {
Ctx_seqDot(inner, LmapPlane_point(plane, goal$2), SeqColor_good(), 6);
} }
if (hit) {
Ctx_seqDot(inner, end, SeqColor_good(), 5, true);
} else {
Ctx_lmapBoldDot(inner, end);
}
}
export const LmapMatrixVisual = rt.struct("LmapMatrixVisual", 'view', [{ n: "target", w: 'State', d: () => 0 }, { n: "arrow", w: 'State', d: () => 0 }, { n: "x1", w: 'State', d: () => 1.0 }, { n: "y1", w: 'State', d: () => 0.0 }, { n: "x2", w: 'State', d: () => 0.0 }, { n: "y2", w: 'State', d: () => 1.0 }], { body: (self) => LmapMatrixVisual_body(self) });
export const LmapMatrixVisual_targets = rt.lazy(() => [LmapMatrix(LmapVector_init(1, 0), LmapVector_init(0.5, 1)), LmapMatrix(LmapVector_init(0, 1), LmapVector_init((-1), 0)), LmapMatrix(LmapVector_init(0, 1), LmapVector_init(1, 0)), LmapMatrix(LmapVector_init(1.5, 0), LmapVector_init(0, 0.5))]);
export function LmapMatrixVisual_reset(self) {
self.arrow = 0;
self.x1 = 1;
self.y1 = 0;
self.x2 = 0;
self.y2 = 1;
}
export function LmapMatrixVisual_body(self) {
let goal = rt.seq.at(LmapMatrixVisual_targets(), self.target);
let matrix = LmapMatrix(LmapVector_init(self.x1, self.y1), LmapVector_init(self.x2, self.y2));
let firstFits = LmapVector_isNear(matrix.first, goal.first); let secondFits = LmapVector_isNear(matrix.second, goal.second);
let solved = (firstFits && secondFits);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("kursiv", "italic"), rt.text("gekippt", "tipped over"), rt.text("vertauscht", "swapped"), rt.text("plattgedrückt", "squashed")], ({ get: (() => self.target), set: (($0) => {
self.target = $0;
LmapMatrixVisual_reset(self);
}) }));
let $__builder1 = SeqPlot(250, rt.text(("" + ("F mit den Pfeilen f(e₁) = ") + LmapVector_pair(matrix.first) + (" und f(e₂) = ") + LmapVector_pair(matrix.second)), ("" + ("F with the arrows f(e₁) = ") + LmapVector_pair(matrix.first) + (" and f(e₂) = ") + LmapVector_pair(matrix.second))), ((context, size) => {
let plane = LmapPlane(rt.point((size.width / 2), (size.height * 0.56)), (size.height / 4.9));
Ctx_lmapAxes(context, plane, ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size));
let letter = rt.seq.map(lmapLetterF(), (($0$2) => LmapVector_$16(0.5, $0$2)));
Ctx_lmapShape(context, letter, plane, null, rt.color.tertiary, 1.5, true);
Ctx_lmapShape(context, rt.seq.map(letter, (($0$3) => LmapMatrix_apply(goal, $0$3))), plane, rt.alpha(SeqColor_good(), 0.28), SeqColor_good(), 2);
Ctx_lmapShape(context, rt.seq.map(letter, (($0$4) => LmapMatrix_apply(matrix, $0$4))), plane, rt.alpha(SeqColor_point(), 0.18), SeqColor_point(), 2.5);
let zero = LmapPlane_point(plane, LmapVector_init(0, 0));
$L2: for (const $i1 of rt.iter([[matrix.first, "f(e₁)"], [matrix.second, "f(e₂)"]])) {
if (!(true)) continue; let vector = $i1[0]; let name = $i1[1]; if (!((!LmapVector_isNear(vector, LmapVector_init(0, 0))))) continue;
let tip = LmapPlane_point(plane, vector);
Ctx_lmapBoldArrow(context, zero, tip);
Ctx_lmapTipLabel(context, name, zero, tip, rt.color.ink, 21);
}
}));
let $__builder2 = LmapReadout(rt.text("Deine Matrix", "Your matrix"), LmapMatrix_tex(matrix));
let $__builder3 = SeqChips(["\\(f(e_1)\\)", "\\(f(e_2)\\)"], rt.binding(self, "arrow"));
let $__builder4 = SeqSlider(rt.text("nach rechts", "to the right"), rt.seqNumber(((self.arrow === 0) ? self.x1 : self.x2)), ((self.arrow === 0) ? rt.binding(self, "x1") : rt.binding(self, "x2")), new rt.Range((-1.5), 1.5, true), 0.5);
let $__builder5 = SeqSlider(rt.text("nach oben", "upwards"), rt.seqNumber(((self.arrow === 0) ? self.y1 : self.y2)), ((self.arrow === 0) ? rt.binding(self, "y1") : rt.binding(self, "y2")), new rt.Range((-1.5), 1.5, true), 0.5);
let $__builder6 = SeqStatus((solved ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (solved ? rt.text("Passt. Du hast nur zwei Pfeile eingestellt, und alle zehn Ecken sitzen.", "It fits. You only set two arrows, and all ten corners are in place.") : (firstFits ? rt.text("f(e₁) stimmt schon. Wohin ist der Pfeil gewandert, der vorher nach oben zeigte?", "f(e₁) is already right. Where did the arrow go that pointed up before?") : (secondFits ? rt.text("f(e₂) stimmt schon. Wohin ist der Pfeil gewandert, der vorher nach rechts zeigte?", "f(e₂) is already right. Where did the arrow go that pointed right before?") : rt.text("Such im grünen F die lange Seite und den unteren Rand. Sie zeigen dir, wohin die Pfeile gehören.", "Find the long side and the bottom edge of the green F. They show you where the arrows belong.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "success", solved, ((_u, now) => now));
return $__builder0$2;
}
export const LmapToolsVisual = rt.struct("LmapToolsVisual", 'view', [{ n: "tool", w: 'State', d: () => 0 }, { n: "degrees", w: 'State', d: () => 30.0 }], { body: (self) => LmapToolsVisual_body(self) });
export function LmapToolsVisual_matrix(tool, degrees) {
let a = ((degrees * Math.PI) / 180);
let c = Math.cos(a); let s = Math.sin(a);
$W2: { const $s1 = tool;
if (rt.eq(0, $s1)) {
return LmapMatrix(LmapVector_init(c, s), LmapVector_init((-s), c));
break $W2; }
if (rt.eq(1, $s1)) {
return LmapMatrix(LmapVector_init(((c * c) - (s * s)), ((2 * s) * c)), LmapVector_init(((2 * s) * c), ((s * s) - (c * c))));
break $W2; }
{
return LmapMatrix(LmapVector_init((c * c), (s * c)), LmapVector_init((s * c), (s * s)));
break $W2; }
}
}
export function LmapToolsVisual_status(self, solved) {
$W2: { const $s1 = [self.tool, solved];
if (rt.eq(0, $s1[0]) && !$s1[1]) {
return rt.text("Aufgabe: Drehe so, dass f(e₁) genau dort liegt, wo e₂ war.", "Task: rotate so that f(e₁) lies exactly where e₂ was.");
break $W2; }
if (rt.eq(0, $s1[0]) && $s1[1]) {
return rt.text("Bei 90° ist f(e₁) = (0, 1), und f(e₂) zeigt nach links. Daher das Minus oben rechts.", "At 90° we get f(e₁) = (0, 1), and f(e₂) points to the left. Hence the minus at the top right.");
break $W2; }
if (rt.eq(1, $s1[0]) && !$s1[1]) {
return rt.text("Aufgabe: Stell den grünen Spiegel so, dass e₁ und e₂ die Plätze tauschen.", "Task: set the green mirror so that e₁ and e₂ swap places.");
break $W2; }
if (rt.eq(1, $s1[0]) && $s1[1]) {
return rt.text("Bei 45° ist die Gerade y = x der Spiegel. Beide Pfeile haben die Plätze getauscht.", "At 45° the line y = x is the mirror. Both arrows have swapped places.");
break $W2; }
if (rt.eq(2, $s1[0]) && !$s1[1]) {
return rt.text("Aufgabe: Dreh die grüne Gerade so, dass e₁ bei der Projektion ganz verschwindet.", "Task: turn the green line so that e₁ vanishes completely in the projection.");
break $W2; }
{
return rt.text("e₁ steht senkrecht auf der Geraden und geht auf 0. Die erste Spalte ist der Nullvektor.", "e₁ is perpendicular to the line and goes to 0. The first column is the zero vector.");
break $W2; }
}
}
export function LmapToolsVisual_body(self) {
let kind = self.tool; let angle = self.degrees;
let whole = Math.trunc(rt.round(angle));
let matrix = LmapToolsVisual_matrix(kind, angle);
let solved = (whole === ((kind === 1) ? 45 : 90));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("drehen", "rotate"), rt.text("spiegeln", "reflect"), rt.text("projizieren", "project")], ({ get: (() => self.tool), set: (($0) => {
self.tool = $0;
self.degrees = 30;
}) }));
let $__builder1 = SeqPlot(270, rt.text(("" + ("Bild des Buchstabens F bei ") + rt.int(whole) + (" Grad")), ("" + ("Image of the letter F at ") + rt.int(whole) + (" degrees"))), ((context, size) => {
let plane = LmapPlane(rt.point((size.width / 2), (size.height / 2)), (size.height / 5));
Ctx_lmapAxes(context, plane, ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size));
if ((kind > 0)) {
let a = ((angle * Math.PI) / 180);
let direction = LmapVector_init(Math.cos(a), Math.sin(a));
Ctx_seqLine(context, LmapPlane_point(plane, LmapVector_$16((-4), direction)), LmapPlane_point(plane, LmapVector_$16(4, direction)), SeqColor_good(), 2.5, (kind === 2));
}
let letter = rt.seq.map(lmapLetterF(), (($0$2) => LmapVector_$16(0.5, $0$2)));
let image = rt.seq.map(letter, (($0$3) => LmapMatrix_apply(matrix, $0$3)));
Ctx_lmapShape(context, letter, plane, rt.alpha(rt.color.tertiary, 0.12), rt.color.tertiary, 1.5, true);
if ((kind === 2)) {
$L2: for (const $i1 of rt.iter(rt.seq.zip(letter, image))) {
if (!(true)) continue; let from = $i1[0]; let to = $i1[1];
Ctx_seqLine(context, LmapPlane_point(plane, from), LmapPlane_point(plane, to), rt.alpha(rt.color.tertiary, 0.6), 1);
}
}
Ctx_lmapShape(context, image, plane, rt.alpha(SeqColor_point(), 0.18), SeqColor_point(), ((kind === 2) ? 5 : 2.5));
let zero = LmapPlane_point(plane, LmapVector_init(0, 0));
$L4: for (const $i3 of rt.iter([[matrix.first, "f(e₁)"], [matrix.second, "f(e₂)"]])) {
if (!(true)) continue; let vector = $i3[0]; let name = $i3[1];
let tip = LmapPlane_point(plane, vector);
if (LmapVector_isNear(vector, LmapVector_init(0, 0))) {
Ctx_lmapBoldDot(context, zero);
continue $L4;
}
Ctx_lmapBoldArrow(context, zero, tip);
if ((kind < 2)) {
Ctx_lmapTipLabel(context, name, zero, tip, rt.color.ink, 21);
} else {
let turn = ((angle * Math.PI) / 180);
let side = ((name === "f(e₁)") ? 24 : (-24));
let place = rt.point((tip.x + (side * Math.sin(turn))), (tip.y + (side * Math.cos(turn))));
Ctx_seqLabel(context, name, place, undefined, rt.color.ink, 13, true);
}
}
}));
let $__builder2 = SeqSlider(((kind === 0) ? rt.text("Drehwinkel φ", "Rotation angle φ") : rt.text("Winkel der Geraden α", "Angle of the line α")), ("" + rt.int(whole) + ("°")), rt.binding(self, "degrees"), new rt.Range(0, 180, true), 15);
let $__builder3 = LmapReadout(rt.text("Matrix, auf 2 Stellen", "Matrix, 2 decimals"), LmapMatrix_tex(matrix));
let $__builder4 = SeqStatus((solved ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), LmapToolsVisual_status(self, solved));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", solved, ((_u, now) => now));
return $__builder0$2;
}
export const LmapDerivativeVisual = rt.struct("LmapDerivativeVisual", 'view', [{ n: "a", w: 'State', d: () => 1.0 }, { n: "b", w: 'State', d: () => 1.0 }, { n: "c", w: 'State', d: () => 0.0 }], { body: (self) => LmapDerivativeVisual_body(self) });
export function LmapDerivativeVisual_body(self) {
let p0 = self.a; let p1 = self.b; let p2 = self.c;
let solved = ((Math.abs((p1 + 1)) < 1e-9) && (Math.abs((p2 - 1)) < 1e-9));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Polynom mit den Koeffizienten ") + rt.seqNumber(self.a) + (", ") + rt.seqNumber(self.b) + (", ") + rt.seqNumber(self.c) + (" und seine Ableitung")), ("" + ("Polynomial with the coefficients ") + rt.seqNumber(self.a) + (", ") + rt.seqNumber(self.b) + (", ") + rt.seqNumber(self.c) + (" and its derivative"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3), 3, true), new rt.Range((-5), 7, true), size);
Ctx_seqAxes(context, scale, [(-2), (-1), 0, 1, 2], [(-4), (-2), 0, 2, 4, 6], 0);
Ctx_seqLine(context, SeqScale_point(scale, 0, (-5)), SeqScale_point(scale, 0, 7), rt.alpha(rt.color.tertiary, 0.6), 1.2);
Ctx_seqLine(context, SeqScale_point(scale, (-3), 0), SeqScale_point(scale, 3, 0), rt.alpha(rt.color.tertiary, 0.6), 1.2);
let inner = context;
(inner = rt.ctx.clip(inner, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (size.width - scale.left), (size.height - 20)))));
let xs = rt.seq.map(new rt.Range(0, 60, true), (($0) => ((-3) + ($0 / 10))));
let curve = rt.paths.empty(); let slope = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(xs, ((x) => SeqScale_point(scale, x, ((p0 + (p1 * x)) + ((p2 * x) * x)))))));
(slope = rt.paths.lines(slope, rt.seq.map(xs, ((x$2) => SeqScale_point(scale, x$2, (p1 + ((2 * p2) * x$2)))))));
rt.ctx.stroke(inner, curve, SeqColor_point(), 3);
rt.ctx.stroke(inner, slope, SeqColor_good(), 3);
Ctx_seqLine(inner, SeqScale_point(scale, (-3), (-7)), SeqScale_point(scale, 3, 5), rt.color.ink, 1.6, true);
Ctx_seqLabel(context, "p", rt.point((scale.left + 12), 14), undefined, SeqColor_point(), 14, true);
Ctx_seqLabel(context, "p′", rt.point((scale.left + 32), 14), undefined, SeqColor_good(), 14, true);
}));
let $__builder1 = rt.v.flex(rt.v.color(rt.v.fixed(rt.v.math(("" + ("\\(\\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix} \\begin{pmatrix} ") + lmapTex(self.a) + (" \\\\ ") + lmapTex(self.b) + (" \\\\ ") + lmapTex(self.c) + (" \\end{pmatrix} = \\begin{pmatrix} ") + lmapTex(self.b) + (" \\\\ ") + lmapTex((2 * self.c)) + (" \\end{pmatrix}\\)")), 17)), rt.color.ink), undefined, undefined, Infinity);
let $__builder2 = SeqSlider("a", ("a = " + rt.seqNumber(self.a)), rt.binding(self, "a"), new rt.Range((-3), 3, true));
let $__builder3 = SeqSlider("b", ("b = " + rt.seqNumber(self.b)), rt.binding(self, "b"), new rt.Range((-3), 3, true));
let $__builder4 = SeqSlider("c", ("c = " + rt.seqNumber(self.c)), rt.binding(self, "c"), new rt.Range((-2), 2, true));
let $__builder5 = SeqStatus((solved ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (solved ? rt.text("Die Ableitung ist −1 + 2x. Schiebe jetzt a: Die blaue Kurve wandert, die grüne Gerade nicht.", "The derivative is −1 + 2x. Now move a: the blue curve shifts, the green line does not.") : ((Math.abs((p2 - 1)) < 1e-9) ? rt.text("Die Steigung der grünen Geraden stimmt schon. Welcher Regler hebt oder senkt sie?", "The slope of the green line is already right. Which slider raises or lowers it?") : rt.text("Bring die grüne Gerade p′ auf die gestrichelte Gerade −1 + 2x.", "Bring the green line p′ onto the dashed line −1 + 2x."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", solved, ((_u, now) => now));
return $__builder0$2;
}
export const LmapPrescribeVisual = rt.struct("LmapPrescribeVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 0.0 }, { n: "y", w: 'State', d: () => 0.0 }], { body: (self) => LmapPrescribeVisual_body(self) });
export const LmapPrescribeVisual_Third = rt.struct("LmapPrescribeVisual_Third", 'plain', [{ n: "vector" }, { n: "image" }, { n: "relation" }, { n: "imageRelation" }]);
export const LmapPrescribeVisual_thirds = rt.lazy(() => [LmapPrescribeVisual_Third(LmapVector_init(1, (-1)), LmapVector_init(2, (-1)), "v₃ = v₁ − v₂", "f(v₁) − f(v₂)"), LmapPrescribeVisual_Third(LmapVector_init(3, 3), LmapVector_init(0, 3), "v₃ = v₁ + v₂", "f(v₁) + f(v₂)"), LmapPrescribeVisual_Third(LmapVector_init(4, 2), LmapVector_init(2, 2), "v₃ = 2v₁", "2f(v₁)")]);
export const LmapPrescribeVisual_v1 = rt.lazy(() => LmapVector_init(2, 1));
export const LmapPrescribeVisual_v2 = rt.lazy(() => LmapVector_init(1, 2));
export const LmapPrescribeVisual_w1 = rt.lazy(() => LmapVector_init(1, 1));
export const LmapPrescribeVisual_w2 = rt.lazy(() => LmapVector_init((-1), 2));
export function LmapPrescribeVisual_body(self) {
let third = rt.seq.at(LmapPrescribeVisual_thirds(), self.choice);
let wish = LmapVector_init(self.x, self.y);
let fits = LmapVector_isNear(wish, third.image);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(LmapPrescribeVisual_thirds(), (($0) => ("v₃ = " + LmapVector_pair($0.vector)))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.x = 0;
self.y = 0;
}) }));
let $__builder1 = SeqPlot(184, rt.text(("" + ("Vorher v₃ = ") + LmapVector_pair(third.vector) + (", nachher dein Wunsch ") + LmapVector_pair(wish)), ("" + ("Before: v₃ = ") + LmapVector_pair(third.vector) + (". After: your choice ") + LmapVector_pair(wish))), ((context, size) => {
let panels = LmapPanels_init(size);
let left = LmapPanels_plane(panels, panels.left, 4.9); let right = LmapPanels_plane(panels, panels.right, 4.2);
let zero = LmapVector_init(0, 0);
Ctx_seqLabel(context, rt.text("vorher", "before"), rt.point(8, 13), rt.unit.leading, undefined, undefined, true);
Ctx_seqLabel(context, rt.text("nachher", "after"), rt.point((panels.right.x + 8), 13), rt.unit.leading, undefined, undefined, true);
Ctx_lmapAxes(context, left, panels.left);
Ctx_lmapAxes(context, right, panels.right);
Ctx_seqLine(context, rt.point((size.width / 2), 0), rt.point((size.width / 2), size.height), rt.color.border, 2);
Ctx_lmapBoldArrow(context, LmapPlane_point(left, zero), LmapPlane_point(left, third.vector));
Ctx_lmapTipLabel(context, "v₃", LmapPlane_point(left, zero), LmapPlane_point(left, third.vector), rt.color.ink, 12);
$L2: for (const $i1 of rt.iter([[LmapPrescribeVisual_v1(), "v₁", 8.0, 14.0], [LmapPrescribeVisual_v2(), "v₂", (-7.0), (-8.0)]])) {
if (!(true)) continue; let vector = $i1[0]; let name = $i1[1]; let dx = $i1[2]; let dy = $i1[3];
let tip = LmapPlane_point(left, vector);
Ctx_lmapArrow(context, LmapPlane_point(left, zero), tip, SeqColor_point(), 2.5, 9);
Ctx_seqLabel(context, name, rt.point((tip.x + dx), (tip.y + dy)), undefined, SeqColor_point(), 13, true);
}
$L4: for (const $i3 of rt.iter([[LmapPrescribeVisual_w1(), "f(v₁)", 24.0, 6.0], [LmapPrescribeVisual_w2(), "f(v₂)", (-10.0), (-13.0)]])) {
if (!(true)) continue; let vector$2 = $i3[0]; let name$2 = $i3[1]; let dx$2 = $i3[2]; let dy$2 = $i3[3];
let tip$2 = LmapPlane_point(right, vector$2);
Ctx_lmapArrow(context, LmapPlane_point(right, zero), tip$2, SeqColor_point(), 2.5, 9);
Ctx_seqLabel(context, name$2, rt.point((tip$2.x + dx$2), (tip$2.y + dy$2)), undefined, SeqColor_point(), 13, true);
}
let end = LmapPlane_point(right, wish);
Ctx_lmapBoldArrow(context, LmapPlane_point(right, zero), end);
Ctx_seqDot(context, end, (fits ? SeqColor_good() : SeqColor_bad()), 4.5, fits);
}));
let $__builder2 = SeqSlider(rt.text("f(v₃) nach rechts", "f(v₃) to the right"), rt.seqNumber(self.x), rt.binding(self, "x"), new rt.Range((-3), 3, true));
let $__builder3 = SeqSlider(rt.text("f(v₃) nach oben", "f(v₃) upwards"), rt.seqNumber(self.y), rt.binding(self, "y"), new rt.Range((-3), 3, true));
let $__builder4 = SeqStatus((fits ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (fits ? rt.text(("" + ("Jetzt gibt es eine: ") + third.relation + (", und für die Bilder gilt dasselbe, ") + third.imageRelation + (" = ") + LmapVector_pair(third.image) + "."), ("" + ("Now there is one: ") + third.relation + (", and the same holds for the images, ") + third.imageRelation + (" = ") + LmapVector_pair(third.image) + ".")) : rt.text(("" + ("Mit f(v₃) = ") + LmapVector_pair(wish) + (" gibt es keine lineare Abbildung. Es ist ") + third.relation + (". Was folgt daraus für f(v₃)?")), ("" + ("With f(v₃) = ") + LmapVector_pair(wish) + (" there is no linear map. We have ") + third.relation + (". What does that imply for f(v₃)?")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", fits, ((_u, now) => now));
return $__builder0$2;
}
