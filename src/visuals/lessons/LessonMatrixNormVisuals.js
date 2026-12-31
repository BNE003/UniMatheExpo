// Erzeugt mit `npm run port-visuals` aus LessonMatrixNormVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const NrmVector = rt.struct("NrmVector", 'plain', [{ n: "x" }, { n: "y" }]);
export function NrmVector_init(x, y) {
const self = { v: NrmVector.raw() };
self.v = rt.w(self.v, "x", x);
self.v = rt.w(self.v, "y", y);
return self.v;
return self.v;
}
export function NrmVector_init_2(degrees, length = 1) {
const self = { v: NrmVector.raw() };
self.v = rt.w(self.v, "x", (length * Math.cos(((degrees * Math.PI) / 180))));
self.v = rt.w(self.v, "y", (length * Math.sin(((degrees * Math.PI) / 180))));
return self.v;
return self.v;
}
export function NrmVector_length(self) {
return Math.sqrt(((self.x * self.x) + (self.y * self.y)));
}
export function NrmVector_$17(a, b) {
return NrmVector_init((a.x + b.x), (a.y + b.y));
}
export function NrmVector_$16(k, a) {
return NrmVector_init((k * a.x), (k * a.y));
}
export const NrmMatrix = rt.struct("NrmMatrix", 'plain', [{ n: "a" }, { n: "b" }, { n: "c" }, { n: "d" }]);
export function NrmMatrix_apply(self, v) {
return NrmVector_init(((self.a * v.x) + (self.b * v.y)), ((self.c * v.x) + (self.d * v.y)));
}
export function NrmMatrix_inverse(self) {
let det = ((self.a * self.d) - (self.b * self.c));
return NrmMatrix((self.d / det), ((-self.b) / det), ((-self.c) / det), (self.a / det));
}
export const NrmFrame = rt.struct("NrmFrame", 'plain', [{ n: "origin" }, { n: "unit" }]);
export function NrmFrame_point(self, v) {
return rt.point((self.origin.x + (self.unit * v.x)), (self.origin.y - (self.unit * v.y)));
}
export const NrmKind = rt.enum("NrmKind", [{ n: "one", raw: 0 }, { n: "two", raw: 1 }, { n: "infinity", raw: 2 }]);
export function NrmKind_of(self, v) {
$W2: { const $s1 = self;
if (rt.is($s1, "one")) {
return (Math.abs(v.x) + Math.abs(v.y));
break $W2; }
if (rt.is($s1, "two")) {
return NrmVector_length(v);
break $W2; }
if (rt.is($s1, "infinity")) {
return Math.max(Math.abs(v.x), Math.abs(v.y));
break $W2; }
}
}
export function NrmKind_ball(self, radius) {
$W2: { const $s1 = self;
if (rt.is($s1, "one")) {
return [NrmVector_init(radius, 0), NrmVector_init(0, radius), NrmVector_init((-radius), 0), NrmVector_init(0, (-radius))];
break $W2; }
if (rt.is($s1, "two")) {
return rt.seq.map(new rt.Range(0, 120, false), (($0) => NrmVector_init_2(($0 * 3), radius)));
break $W2; }
if (rt.is($s1, "infinity")) {
return [NrmVector_init(radius, radius), NrmVector_init((-radius), radius), NrmVector_init((-radius), (-radius)), NrmVector_init(radius, (-radius))];
break $W2; }
}
}
export function nrmPolygon(points) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
(path = rt.paths.close(path));
return path;
}
export function nrmPair(v, digits = 2) {
return (((("(" + rt.seqNumber(v.x, digits)) + rt.text("; ", ", ")) + rt.seqNumber(v.y, digits)) + ")");
}
export function Ctx_nrmAxes(self, frame, size) {
Ctx_seqLine(self, rt.point(0, frame.origin.y), rt.point(size.width, frame.origin.y), rt.alpha(rt.color.tertiary, 0.5), 1);
Ctx_seqLine(self, rt.point(frame.origin.x, 0), rt.point(frame.origin.x, size.height), rt.alpha(rt.color.tertiary, 0.5), 1);
}
export function Ctx_nrmArrow(self, a, b, color, width = 3) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 1))) {
return;
}
let ux = (dx / length); let uy = (dy / length);
let head = Math.min(10, (length * 0.6));
let base = rt.point((b.x - (head * ux)), (b.y - (head * uy)));
Ctx_seqLine(self, a, base, color, width);
let wing = (head * 0.5);
rt.ctx.fill(self, nrmPolygon([b, rt.point((base.x - (wing * uy)), (base.y + (wing * ux))), rt.point((base.x + (wing * uy)), (base.y - (wing * ux)))]), color);
}
export function Ctx_nrmStrips(self, frame, first, second, w, color) {
$L1: for (const angle of rt.iter([first, second])) {

let along = NrmVector_init_2(angle, 12);
let side = NrmVector_init_2((angle + 90), w);
let corners = [NrmVector_$17(along, side), NrmVector_$17(along, NrmVector_$16((-1), side)), NrmVector_$17(NrmVector_$16((-1), along), NrmVector_$16((-1), side)), NrmVector_$17(NrmVector_$16((-1), along), side)];
rt.ctx.fill(self, nrmPolygon(rt.seq.map(corners, ((self$) => ((v) => NrmFrame_point(self$, v)))(frame))), rt.alpha(SeqColor_point(), 0.2));
Ctx_seqLine(self, NrmFrame_point(frame, along), NrmFrame_point(frame, NrmVector_$16((-1), along)), SeqColor_point(), 1.5);
}
let n1 = NrmVector_init_2((first + 90)); let n2 = NrmVector_init_2((second + 90));
let det = ((n1.x * n2.y) - (n1.y * n2.x));
if (!((w > 0) && (Math.abs(det) > 1e-9))) {
return;
}
function corner(s, t) {
let x = (((s * n2.y) - (t * n1.y)) / det);
let y = (((n1.x * t) - (n2.x * s)) / det);
return NrmFrame_point(frame, NrmVector_init((w * x), (w * y)));
}
let area = nrmPolygon([corner(1, 1), corner(1, (-1)), corner((-1), (-1)), corner((-1), 1)]);
rt.ctx.fill(self, area, rt.alpha(color, 0.75));
rt.ctx.stroke(self, area, color, 2);
}
export const NrmReadout = rt.struct("NrmReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => NrmReadout_body(self) });
export function NrmReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.math(self.title, 15), rt.color.secondary);
let $__builder1 = rt.v.spacer(6);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(22, "display")), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const NrmBearingVisual = rt.struct("NrmBearingVisual", 'view', [{ n: "pair", w: 'State', d: () => 0 }, { n: "error", w: 'State', d: () => 50.0 }], { body: (self) => NrmBearingVisual_body(self) });
export const NrmBearingVisual_towers = rt.lazy(() => [["A", 20, 3.2], ["B", 26, (-3.3)], ["C", 110, 2.7]]);
export const NrmBearingVisual_pairs = rt.lazy(() => [[0, 1], [0, 2], [1, 2]]);
export function NrmBearingVisual_body(self) {
let chosen = rt.seq.at(NrmBearingVisual_pairs(), Math.min(Math.max(self.pair, 0), 2));
let first = rt.seq.at(NrmBearingVisual_towers(), chosen[0]); let second = rt.seq.at(NrmBearingVisual_towers(), chosen[1]);
let w = self.error;
let between = Math.abs((second[1] - first[1]));
let half = (((Math.min(between, (180 - between)) / 2) * Math.PI) / 180);
let worst = (w / Math.sin(half));
let fine = (worst <= 200);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["A + B", "A + C", "B + C"], rt.binding(self, "pair"));
let $__builder1 = SeqPlot(280, rt.text(("" + ("Seekarte mit den Linien durch ") + (first[0]) + (" und ") + (second[0]) + (". Der Ort ist auf ") + rt.seqNumber(worst, 0) + (" Meter genau.")), ("" + ("Chart with the lines through ") + (first[0]) + (" and ") + (second[0]) + (". The position is accurate to ") + rt.seqNumber(worst, 0) + (" metres."))), ((context, size) => {
let frame = NrmFrame(rt.point((size.width / 2), ((size.height / 2) + 6)), 40);
Ctx_nrmStrips(context, frame, first[1], second[1], (w / 1000), (fine ? SeqColor_good() : SeqColor_bad()));
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(NrmBearingVisual_towers()))) {
if (!(true)) continue; let index = $i1[0]; let tower = $i1[1];
let used = ((index === chosen[0]) || (index === chosen[1]));
let spot = NrmFrame_point(frame, NrmVector_init_2(tower[1], tower[2]));
Ctx_seqDot(context, spot, (used ? SeqColor_marker() : rt.color.tertiary), 7, used);
Ctx_seqLabel(context, tower[0], rt.point(spot.x, (spot.y + 21)), undefined, (used ? rt.color.ink : rt.color.secondary), 15, true);
}
let bar = rt.point((size.width - 58), (size.height - 14));
Ctx_seqLine(context, bar, rt.point((bar.x + 40), bar.y), rt.color.secondary, 2);
Ctx_seqLabel(context, "1 km", rt.point((bar.x + 20), (bar.y - 10)));
}));
let $__builder2 = NrmReadout(rt.text("Dein Ort ist genau auf", "Your position is accurate to"), (("± " + rt.seqNumber(worst, 0)) + " m"), (fine ? rt.color.ink : SeqColor_bad()));
let $__builder3 = SeqSlider(rt.text("Fehler jeder Linie", "Error of each line"), (("± " + rt.seqNumber(w, 0)) + " m"), rt.binding(self, "error"), new rt.Range(0, 100, true), 10);
let $__builder4 = SeqStatus(((w === 0) ? SeqStatus_Mood.neutral : (fine ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), ((w === 0) ? rt.text("Ohne Fehler wäre jedes Paar gleich gut. So genau zeichnet aber niemand.", "Without any error every pair would do. But nobody draws that precisely.") : ((self.pair === 0) ? rt.text(("" + ("Die Linien laufen fast in dieselbe Richtung. Aus ± ") + rt.seqNumber(w, 0) + (" m werden ± ") + rt.seqNumber(worst, 0) + (" m, das ist ") + rt.seqNumber((worst / w), 0) + ("-mal so viel.")), ("" + ("The lines run in almost the same direction. ± ") + rt.seqNumber(w, 0) + (" m becomes ± ") + rt.seqNumber(worst, 0) + (" m, that is ") + rt.seqNumber((worst / w), 0) + (" times as much."))) : rt.text(("" + ("Die Linien kreuzen sich fast rechtwinklig. Aus ± ") + rt.seqNumber(w, 0) + (" m werden nur ± ") + rt.seqNumber(worst, 0) + (" m.")), ("" + ("The lines cross at almost a right angle. ± ") + rt.seqNumber(w, 0) + (" m becomes only ± ") + rt.seqNumber(worst, 0) + (" m."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export const NrmBallsVisual = rt.struct("NrmBallsVisual", 'view', [{ n: "kind", w: 'State', d: () => 1 }, { n: "x1", w: 'State', d: () => 3.0 }, { n: "x2", w: 'State', d: () => 1.0 }], { body: (self) => NrmBallsVisual_body(self) });
export function NrmBallsVisual_body(self) {
let norm = (NrmKind.$raw(self.kind) ?? NrmKind.two);
let x = NrmVector_init(self.x1, self.x2);
let values = [NrmKind_of(NrmKind.one, x), NrmKind_of(NrmKind.two, x), NrmKind_of(NrmKind.infinity, x)];
let isZero = (rt.seq.at(values, 2) < 1e-9);
let same = ((!isZero) && ((rt.seq.at(values, 0) - rt.seq.at(values, 2)) < 1e-9));
let widest = ((!isZero) && (Math.abs((Math.abs(self.x1) - Math.abs(self.x2))) < 1e-9));
let $__builder0$5 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\lVert x\\rVert_1\\)", "\\(\\lVert x\\rVert_2\\)", "\\(\\lVert x\\rVert_\\infty\\)"], rt.binding(self, "kind"));
let $__builder1 = SeqPlot(280, rt.text(("" + ("Vektor ") + nrmPair(x, 1) + (" und alle Vektoren mit derselben Norm ") + rt.seqNumber(NrmKind_of(norm, x), 2)), ("" + ("Vector ") + nrmPair(x, 1) + (" and all vectors with the same norm ") + rt.seqNumber(NrmKind_of(norm, x), 2))), ((context, size) => {
let frame = NrmFrame(rt.point((size.width / 2), (size.height / 2)), 21.5);
Ctx_nrmAxes(context, frame, size);
if ((!isZero)) {
let ball = nrmPolygon(rt.seq.map(NrmKind_ball(norm, NrmKind_of(norm, x)), ((self$) => ((v) => NrmFrame_point(self$, v)))(frame)));
rt.ctx.fill(context, ball, rt.alpha(SeqColor_point(), 0.12));
rt.ctx.stroke(context, ball, SeqColor_point(), 2.5);
}
Ctx_nrmArrow(context, frame.origin, NrmFrame_point(frame, x), SeqColor_marker(), 4);
Ctx_seqDot(context, NrmFrame_point(frame, x), SeqColor_marker(), 5);
Ctx_seqLabel(context, "x₁", rt.point((size.width - 12), (frame.origin.y + 11)));
Ctx_seqLabel(context, "x₂", rt.point((frame.origin.x + 18), 9));
}));
let $__builder2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((index) => {
let $__builder0$3 = rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 2, (() => {
let $__builder0$2 = rt.v.color(rt.v.math(rt.seq.at(["\\(\\lVert x\\rVert_1\\)", "\\(\\lVert x\\rVert_2\\)", "\\(\\lVert x\\rVert_\\infty\\)"], index), 14), rt.color.secondary);
let $__builder1$2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(rt.seq.at(values, index), 2)), rt.appFont(18, "bold"))), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2);
})), undefined, undefined, Infinity), "vertical", 7), rt.v.fill(rt.v.rounded(12), ((index === self.kind) ? rt.alpha(SeqColor_point(), 0.16) : rt.color.background))), "combine");
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder3 = SeqSlider(rt.text("Eintrag x₁", "Entry x₁"), rt.seqNumber(self.x1, 1), rt.binding(self, "x1"), new rt.Range((-3), 3, true), 0.5);
let $__builder4 = SeqSlider(rt.text("Eintrag x₂", "Entry x₂"), rt.seqNumber(self.x2, 1), rt.binding(self, "x2"), new rt.Range((-3), 3, true), 0.5);
let $__builder5 = SeqStatus(((same || widest) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isZero ? rt.text("Der Nullvektor. Nur er hat die Norm 0, und zwar in jeder Norm.", "The zero vector. Only this one has norm 0, in every norm.") : (same ? rt.text("Alle drei sind gleich. Das passiert genau dann, wenn nur ein Eintrag ungleich null ist.", "All three are equal. That happens exactly when only one entry is nonzero.") : (widest ? rt.text("Mehr geht im Verhältnis nicht: Beide Einträge haben denselben Betrag, und die 1-Norm ist doppelt so groß wie die ∞-Norm.", "The ratio cannot get larger: both entries have the same absolute value, and the 1-norm is twice the ∞-norm.") : rt.text("Die 1-Norm ist am größten, die ∞-Norm am kleinsten. Wann sind alle drei gleich?", "The 1-norm is largest, the ∞-norm smallest. When are all three equal?")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$5;
}
export const NrmStretchVisual = rt.struct("NrmStretchVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => NrmStretchVisual_body(self) });
export const NrmStretchVisual_matrix = rt.lazy(() => NrmMatrix(2, (-3), 1, 1));
export function NrmStretchVisual_rim(kind, t) {
let square = [NrmVector_init(1, 0), NrmVector_init(1, 1), NrmVector_init(0, 1), NrmVector_init((-1), 1), NrmVector_init((-1), 0), NrmVector_init((-1), (-1)), NrmVector_init(0, (-1)), NrmVector_init(1, (-1))];
let diamond = [NrmVector_init(1, 0), NrmVector_init(0.5, 0.5), NrmVector_init(0, 1), NrmVector_init((-0.5), 0.5), NrmVector_init((-1), 0), NrmVector_init((-0.5), (-0.5)), NrmVector_init(0, (-1)), NrmVector_init(0.5, (-0.5))];
let corners = (rt.eq(kind, NrmKind.one) ? diamond : square);
let index = (Math.max(0, Math.trunc(t)) % 8);
let rest = (t - Math.trunc(t));
return NrmVector_$17(NrmVector_$16((1 - rest), rt.seq.at(corners, index)), NrmVector_$16(rest, rt.seq.at(corners, ((index + 1) % 8))));
}
export function NrmStretchVisual_body(self) {
let kind = ((self.choice === 0) ? NrmKind.infinity : NrmKind.one);
let best = ((self.choice === 0) ? 5 : 4);
let x = NrmStretchVisual_rim(kind, self.position);
let image = NrmMatrix_apply(NrmStretchVisual_matrix(), x);
let size = NrmKind_of(kind, image);
let found = (size > (best - 1e-6));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([("\\(\\infty\\)" + rt.text("-Norm", "-norm")), ("\\(1\\)" + rt.text("-Norm", "-norm"))], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.position = 0;
}) }));
let $__builder1 = SeqPlot(190, rt.text(("" + ("x gleich ") + nrmPair(x) + (", M x gleich ") + nrmPair(image) + (", Norm ") + rt.seqNumber(size, 2)), ("" + ("x equals ") + nrmPair(x) + (", M x equals ") + nrmPair(image) + (", norm ") + rt.seqNumber(size, 2))), ((context, area) => {
let left = NrmFrame(rt.point((area.width * 0.22), 104), 46);
let right = NrmFrame(rt.point((area.width * 0.71), 104), 14);
let unitBall = nrmPolygon(rt.seq.map(NrmKind_ball(kind, 1), ((self$) => ((v) => NrmFrame_point(self$, v)))(left)));
rt.ctx.fill(context, unitBall, rt.alpha(SeqColor_marker(), 0.2));
rt.ctx.stroke(context, unitBall, rt.color.secondary, 1.5);
Ctx_nrmArrow(context, left.origin, NrmFrame_point(left, x), SeqColor_marker(), 4);
Ctx_seqDot(context, NrmFrame_point(left, x), SeqColor_marker(), 5);
let hull = nrmPolygon(rt.seq.map(NrmKind_ball(kind, size), ((self$$2) => ((v$2) => NrmFrame_point(self$$2, v$2)))(right)));
rt.ctx.stroke(context, hull, (found ? SeqColor_good() : rt.color.tertiary), rt.strokeStyle((found ? 2.5 : 1.5), undefined, undefined, undefined, (found ? [] : [4, 4])));
let mapped = nrmPolygon(rt.seq.map(NrmKind_ball(kind, 1), (($0$2) => NrmFrame_point(right, NrmMatrix_apply(NrmStretchVisual_matrix(), $0$2)))));
rt.ctx.fill(context, mapped, rt.alpha(SeqColor_point(), 0.15));
rt.ctx.stroke(context, mapped, rt.alpha(SeqColor_point(), 0.7), 1.5);
Ctx_nrmArrow(context, right.origin, NrmFrame_point(right, image), SeqColor_point(), 3.5);
Ctx_seqDot(context, NrmFrame_point(right, image), SeqColor_point(), 5);
Ctx_seqLabel(context, rt.text("alle x mit Norm 1", "all x with norm 1"), rt.point(left.origin.x, 14), undefined, undefined, 12, true);
Ctx_seqLabel(context, rt.text("ihre Bilder Mx", "their images Mx"), rt.point(right.origin.x, 14), undefined, SeqColor_point(), 12, true);
}));
let $__builder2$2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.text(("x = " + nrmPair(x))), rt.color.secondary);
let $__builder1$2 = rt.v.spacer(6);
let $__builder2 = rt.v.color(rt.v.text(("Mx = " + nrmPair(image))), SeqColor_point());
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
})), rt.appFont(15, "semibold"))), 1), 0.8);
let $__builder3 = NrmReadout(rt.text("Norm von \\(Mx\\)", "Norm of \\(Mx\\)"), rt.seqNumber(size, 2), (found ? rt.color.success : rt.color.ink));
let $__builder4 = SeqSlider(rt.text("Stelle auf dem Rand", "Place on the rim"), (rt.seqNumber(self.position, 1) + " / 8"), rt.binding(self, "position"), new rt.Range(0, 8, true), 0.1);
let $__builder5 = SeqStatus((found ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (found ? rt.text("Gefunden: Stärker streckt M in dieser Norm keinen Vektor. Der grüne Rahmen fasst alle Bilder. x liegt in einer Ecke.", "Found it: in this norm M stretches no vector more. The green frame contains all images. x sits at a corner.") : rt.text(("" + ("x hat die Norm 1, Mx hat die Norm ") + rt.seqNumber(size, 2) + (". Einige Bilder ragen noch über den gestrichelten Rahmen hinaus, es geht also noch mehr.")), ("" + ("x has norm 1, Mx has norm ") + rt.seqNumber(size, 2) + (". Some images still stick out of the dashed frame, so there is more to find.")))));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4, $__builder5);
})), "success", found, ((_u, now) => now));
return $__builder0$3;
}
export const NrmEllipseVisual = rt.struct("NrmEllipseVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "angle", w: 'State', d: () => 0.0 }], { body: (self) => NrmEllipseVisual_body(self) });
export const NrmEllipseVisual_Item = rt.struct("NrmEllipseVisual_Item", 'plain', [{ n: "title" }, { n: "matrix" }, { n: "most" }, { n: "least" }, { n: "reach" }]);
export const NrmEllipseVisual_items = rt.lazy(() => [NrmEllipseVisual_Item("\\(\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}\\)", NrmMatrix(2, 1, 1, 2), 3, 1, 2.9), NrmEllipseVisual_Item("\\(\\begin{pmatrix} 3 & 0 \\\\ 4 & 5 \\end{pmatrix}\\)", NrmMatrix(3, 0, 4, 5), Math.sqrt(45), Math.sqrt(5), 7), NrmEllipseVisual_Item("\\(\\begin{pmatrix} 1 & 1 \\\\ 1 & 1{,}2 \\end{pmatrix}\\)", NrmMatrix(1, 1, 1, 1.2), (1.1 + Math.sqrt(1.01)), (1.1 - Math.sqrt(1.01)), 2)]);
export function NrmEllipseVisual_body(self) {
let item = rt.seq.at(NrmEllipseVisual_items(), Math.min(Math.max(self.choice, 0), (rt.seq.count(NrmEllipseVisual_items()) - 1)));
let x = NrmVector_init_2(self.angle);
let image = NrmMatrix_apply(item.matrix, x);
let factor = NrmVector_length(image);
let isMost = (factor > (item.most * 0.9998));
let isLeast = (factor < (item.least * 1.005));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(NrmEllipseVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.angle = 0;
}) }));
let $__builder1 = SeqPlot(260, rt.text(("" + ("Einheitskreis und seine Bildellipse, Streckung ") + rt.seqNumber(factor, 2)), ("" + ("Unit circle and its image ellipse, stretch ") + rt.seqNumber(factor, 2))), ((context, size) => {
let room = ((size.height / 2) - 8);
let frame = NrmFrame(rt.point((size.width / 2), (size.height / 2)), (room / item.reach));
Ctx_nrmAxes(context, frame, size);
let circle = NrmKind_ball(NrmKind.two, 1);
let ellipse = nrmPolygon(rt.seq.map(circle, (($0$3) => NrmFrame_point(frame, NrmMatrix_apply(item.matrix, $0$3)))));
rt.ctx.fill(context, ellipse, rt.alpha(SeqColor_point(), 0.13));
rt.ctx.stroke(context, ellipse, SeqColor_point(), 2.5);
rt.ctx.stroke(context, nrmPolygon(rt.seq.map(circle, ((self$) => ((v) => NrmFrame_point(self$, v)))(frame))), rt.color.secondary, rt.strokeStyle(1.5, undefined, undefined, undefined, [4, 4]));
Ctx_nrmArrow(context, frame.origin, NrmFrame_point(frame, image), (isMost ? SeqColor_good() : (isLeast ? SeqColor_bad() : SeqColor_point())), 3.5);
Ctx_nrmArrow(context, frame.origin, NrmFrame_point(frame, x), SeqColor_marker(), 3.5);
Ctx_seqDot(context, NrmFrame_point(frame, x), SeqColor_marker(), 5);
Ctx_seqDot(context, NrmFrame_point(frame, image), (isMost ? SeqColor_good() : (isLeast ? SeqColor_bad() : SeqColor_point())), 5);
Ctx_seqDot(context, rt.point(14, 14), SeqColor_marker(), 4);
Ctx_seqLabel(context, rt.text("x auf dem Kreis", "x on the circle"), rt.point(23, 14), rt.unit.leading, undefined, 12);
Ctx_seqDot(context, rt.point(14, 31), SeqColor_point(), 4);
Ctx_seqLabel(context, rt.text("Ax auf der Ellipse", "Ax on the ellipse"), rt.point(23, 31), rt.unit.leading, undefined, 12);
}));
let $__builder2 = NrmReadout(rt.text("Streckfaktor", "Stretch factor"), rt.seqNumber(factor, 2, true), (isMost ? rt.color.success : (isLeast ? SeqColor_bad() : rt.color.ink)));
let $__builder3 = SeqSlider(rt.text("Richtung von x", "Direction of x"), (rt.seqNumber(self.angle, 0) + "°"), rt.binding(self, "angle"), new rt.Range(0, 180, true), 3);
let $__builder4 = SeqStatus((isMost ? SeqStatus_Mood.good : (isLeast ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), (isMost ? rt.text(("" + ("Die stärkste Streckung: Faktor ") + rt.seqNumber(item.most, 2) + (" bei ") + rt.seqNumber(self.angle, 0) + ("°. Das ist die lange Halbachse. Wo ist die schwächste?")), ("" + ("The strongest stretch: factor ") + rt.seqNumber(item.most, 2) + (" at ") + rt.seqNumber(self.angle, 0) + ("°. This is the long semi-axis. Where is the weakest?"))) : (isLeast ? rt.text(("" + ("Die schwächste Streckung: Faktor ") + rt.seqNumber(item.least, 2) + (" bei ") + rt.seqNumber(self.angle, 0) + ("°. Das ist die kurze Halbachse.")), ("" + ("The weakest stretch: factor ") + rt.seqNumber(item.least, 2) + (" at ") + rt.seqNumber(self.angle, 0) + ("°. This is the short semi-axis."))) : rt.text("Dreh x weiter. Wo wird der blaue Pfeil am längsten, wo am kürzesten?", "Keep turning x. Where is the blue arrow longest, where shortest?"))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (isMost || isLeast), ((_u, now) => now));
return $__builder0$2;
}
export const NrmWorstVisual = rt.struct("NrmWorstVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "direction", w: 'State', d: () => 0.0 }, { n: "disturbance", w: 'State', d: () => 0.0 }], { body: (self) => NrmWorstVisual_body(self) });
export function NrmWorstVisual_body(self) {
let bound = ((self.choice === 0) ? 3 : 1);
let inverse = NrmMatrix_inverse(((self.choice === 0) ? NrmMatrix(2, 1, 1, 2) : NrmMatrix(1, 1, 1, (-1))));
let b = NrmVector_init_2(self.direction); let db = NrmVector_init_2(self.disturbance, 0.3);
let x = NrmMatrix_apply(inverse, b); let dx = NrmMatrix_apply(inverse, db);
let factor = ((NrmVector_length(dx) / NrmVector_length(x)) / 0.3);
let reached = ((self.choice === 0) && (factor > (bound - 1e-6)));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}\\)", "\\(\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.direction = 0;
self.disturbance = 0;
}) }));
let $__builder1 = SeqPlot(190, rt.text(("" + ("Links b mit Störung, rechts die Lösung x mit Fehler. Verstärkung ") + rt.seqNumber(factor, 2)), ("" + ("Left b with disturbance, right the solution x with its error. Amplification ") + rt.seqNumber(factor, 2))), ((context, size) => {
let left = NrmFrame(rt.point((size.width * 0.25), 124), 60);
let right = NrmFrame(rt.point((size.width * 0.75), 124), 60);
Ctx_seqLine(context, rt.point((size.width / 2), 0), rt.point((size.width / 2), size.height), rt.alpha(rt.color.tertiary, 0.5), 1);
Ctx_nrmArrow(context, left.origin, NrmFrame_point(left, b), SeqColor_marker(), 4);
Ctx_nrmArrow(context, NrmFrame_point(left, b), NrmFrame_point(left, NrmVector_$17(b, db)), SeqColor_bad());
Ctx_seqDot(context, left.origin, rt.color.secondary, 3);
Ctx_nrmArrow(context, right.origin, NrmFrame_point(right, x), SeqColor_point(), 4);
Ctx_nrmArrow(context, NrmFrame_point(right, x), NrmFrame_point(right, NrmVector_$17(x, dx)), SeqColor_bad());
Ctx_seqDot(context, right.origin, rt.color.secondary, 3);
Ctx_seqLabel(context, rt.text("b, orange Δb", "b, orange Δb"), rt.point(left.origin.x, 14), undefined, undefined, 12, true);
Ctx_seqLabel(context, rt.text("x, orange Δx", "x, orange Δx"), rt.point(right.origin.x, 14), undefined, undefined, 12, true);
Ctx_seqLabel(context, rt.text("Fehler: 30 %", "Error: 30 %"), rt.point(left.origin.x, (size.height - 12)), undefined, SeqColor_bad(), 12, true);
Ctx_seqLabel(context, ((rt.text("Fehler: ", "Error: ") + rt.seqNumber((factor * 30), 0)) + " %"), rt.point(right.origin.x, (size.height - 12)), undefined, SeqColor_bad(), 12, true);
}));
let $__builder2 = NrmReadout(rt.text("Verstärkung", "Amplification"), ((rt.seqNumber(factor, 2, true) + rt.text(" von höchstens ", " of at most ")) + rt.seqNumber(bound, 0)), (reached ? rt.color.success : rt.color.ink));
let $__builder3 = SeqSlider(rt.text("Richtung von b", "Direction of b"), (rt.seqNumber(self.direction, 0) + "°"), rt.binding(self, "direction"), new rt.Range(0, 180, true), 5);
let $__builder4 = SeqSlider(rt.text("Richtung von Δb", "Direction of Δb"), (rt.seqNumber(self.disturbance, 0) + "°"), rt.binding(self, "disturbance"), new rt.Range(0, 180, true), 5);
let $__builder5 = SeqStatus((reached ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.choice === 1) ? rt.text("Hier ist die Konditionszahl 1. Egal wie du drehst, der relative Fehler bleibt genau gleich groß.", "Here the condition number is 1. However you turn, the relative error stays exactly the same.") : (reached ? rt.text("Der schlimmste Fall: x ist so kurz wie möglich und Δx so lang wie möglich. Die Schranke wird wirklich erreicht.", "The worst case: x is as short as possible and Δx as long as possible. The bound really is attained.") : ((factor < 0.99) ? rt.text("Glück gehabt: Der relative Fehler ist sogar kleiner geworden. Mach x kurz und Δx lang.", "Lucky: the relative error has even become smaller. Make x short and Δx long.") : rt.text("Die Schranke 3 ist noch nicht erreicht. Mach x möglichst kurz und Δx möglichst lang.", "The bound 3 is not reached yet. Make x as short and Δx as long as possible.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", reached, ((_u, now) => now));
return $__builder0$2;
}
export const NrmAngleVisual = rt.struct("NrmAngleVisual", 'view', [{ n: "angle", w: 'State', d: () => 6.0 }], { body: (self) => NrmAngleVisual_body(self) });
export function NrmAngleVisual_body(self) {
let half = (((Math.max(self.angle, 1) / 2) * Math.PI) / 180);
let kappa = (1 / Math.tan(half));
let worst = (50 / Math.sin(half));
let good = (self.angle >= 30);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Zwei Linien schneiden sich unter ") + rt.seqNumber(self.angle, 0) + (" Grad")), ("" + ("Two lines cross at ") + rt.seqNumber(self.angle, 0) + (" degrees"))), ((context, size) => {
let frame = NrmFrame(rt.point((size.width / 2), (size.height / 2)), 40);
Ctx_nrmStrips(context, frame, (20 - (self.angle / 2)), (20 + (self.angle / 2)), 0.05, (good ? SeqColor_good() : SeqColor_bad()));
let bar = rt.point((size.width - 58), (size.height - 14));
Ctx_seqLine(context, bar, rt.point((bar.x + 40), bar.y), rt.color.secondary, 2);
Ctx_seqLabel(context, "1 km", rt.point((bar.x + 20), (bar.y - 10)));
}));
let $__builder1 = NrmReadout(rt.text("Konditionszahl \\(\\kappa_2\\)", "Condition number \\(\\kappa_2\\)"), rt.seqNumber(kappa, ((kappa < 10) ? 2 : 0)), (good ? rt.color.success : SeqColor_bad()));
let $__builder2 = NrmReadout(rt.text("Dein Ort ist genau auf", "Your position is accurate to"), (("± " + rt.seqNumber(worst, 0)) + " m"));
let $__builder3 = SeqSlider(rt.text("Schnittwinkel φ", "Angle φ"), (rt.seqNumber(self.angle, 0) + "°"), rt.binding(self, "angle"), new rt.Range(1, 90, true));
let $__builder4 = SeqStatus((good ? SeqStatus_Mood.good : SeqStatus_Mood.bad), ((self.angle >= 85) ? rt.text("Fast rechtwinklig, viel besser geht es nicht. Die Konditionszahl ist nahe bei ihrem kleinsten Wert 1.", "Almost a right angle, it hardly gets better. Here the condition number is close to its smallest value 1.") : (good ? rt.text("Ab 30° bleibt die Konditionszahl unter 4. Der Ort ist auf weniger als 200 m genau.", "From 30° on the condition number stays below 4. The position is accurate to less than 200 m.") : ((self.angle > 10) ? rt.text("Die Überdeckung wird länglich. Jedes Grad weniger kostet jetzt Genauigkeit.", "The overlap gets elongated. Every degree less now costs accuracy.") : rt.text("Halbierst du hier den Winkel, verdoppeln sich Konditionszahl und Ungenauigkeit ungefähr.", "Halve the angle here, and the condition number and the uncertainty roughly double.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export const NrmTiltVisual = rt.struct("NrmTiltVisual", 'view', [{ n: "value", w: 'State', d: () => 1.01 }], { body: (self) => NrmTiltVisual_body(self) });
export function NrmTiltVisual_body(self) {
let thousandths = (Math.trunc(rt.round((self.value * 1000))) - 1000);
let slope = thousandths;
let crossing = ((thousandths === 0) ? null : (10 / slope));
let onMap = (rt.opt(crossing, (($0) => (($0 >= (-6)) && ($0 <= 10)))) ?? false);
let exact = (thousandths === 10);
let turnedLeft = ((thousandths < 0) || (thousandths > 10));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Blick entlang der ersten Linie, die zweite Linie mit a gleich ") + rt.seqNumber(self.value, 3)), ("" + ("View along the first line, the second line with a equal to ") + rt.seqNumber(self.value, 3))), ((context, size) => {
let scale = SeqScale(new rt.Range((-6.5), 10.5, true), new rt.Range((-62), 62, true), size, 14);
Ctx_seqAxes(context, scale, [], []);
$L1: for (const tick of rt.iter([(-5.0), 0, 5, 10])) {

Ctx_seqLabel(context, rt.seqNumber(tick, 0), rt.point(SeqScale_x_2(scale, tick), (size.height - 9)));
}
Ctx_seqLabel(context, "x₂", rt.point(SeqScale_x_2(scale, 7.5), (size.height - 9)), undefined, undefined, undefined, true);
Ctx_seqLine(context, SeqScale_point(scale, (-6.5), 0), SeqScale_point(scale, 10.5, 0), rt.color.secondary, 2.5);
Ctx_seqLabel(context, rt.text("erste Linie", "first line"), rt.point(SeqScale_x_2(scale, ((thousandths > 0) ? (-6.3) : 10.3)), (SeqScale_y_2(scale, 0) - 11)), ((thousandths > 0) ? rt.unit.leading : rt.unit.trailing), undefined, 12, true);
rt.ctx.layer(context, ((layer) => {
(layer.v = rt.ctx.clip(layer.v, rt.paths.rect(rt.paths.empty(), rt.rect(0, 0, size.width, (size.height - 20)))));
Ctx_seqLine(layer.v, SeqScale_point(scale, (-6.5), (((-6.5) * slope) - 10)), SeqScale_point(scale, 10.5, ((10.5 * slope) - 10)), SeqColor_point(), 2.5);
}));
Ctx_seqDot(context, SeqScale_point(scale, 0, (-10)), SeqColor_marker(), 6);
Ctx_seqLabel(context, rt.text("Turm", "tower"), rt.point((SeqScale_x_2(scale, 0) + (turnedLeft ? (-9) : 9)), (SeqScale_y_2(scale, (-10)) + 13)), (turnedLeft ? rt.unit.trailing : rt.unit.leading), undefined, 12, true);
Ctx_seqDot(context, SeqScale_point(scale, 1, 0), SeqColor_good(), 5, true);
Ctx_seqLabel(context, rt.text("Boot", "boat"), rt.point((SeqScale_x_2(scale, 1) + ((thousandths > 10) ? 26 : (-14))), (SeqScale_y_2(scale, 0) + ((thousandths > 10) ? 13 : (-17)))), undefined, SeqColor_good(), 12, true);
{ let $c2, crossing$2; if (($c2 = crossing, true) && $c2 != null && (crossing$2 = $c2, true) && onMap && (!exact)) {
Ctx_seqDot(context, SeqScale_point(scale, crossing$2, 0), SeqColor_bad(), 6);
} }
}));
let $__builder1 = NrmReadout(rt.text("Kreuzung bei", "Crossing at"), (rt.opt(crossing, (($0$2) => nrmPair(NrmVector_init((2 - $0$2), $0$2), 2))) ?? rt.text("keine", "none")), (exact ? rt.color.success : SeqColor_bad()));
let $__builder2 = SeqSlider(rt.text("Eintrag a", "Entry a"), rt.seqNumber(self.value, 3, true), rt.binding(self, "value"), new rt.Range(0.99, 1.03, true), 0.001);
let $__builder3 = SeqStatus((exact ? SeqStatus_Mood.good : SeqStatus_Mood.bad), NrmTiltVisual_status(self, thousandths, crossing, onMap));
let $__builder4 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text("Quer zur ersten Linie ist stark vergrößert. In Wirklichkeit liegen beide fast aufeinander.", "Across the first line the scale is hugely magnified. In reality both lines almost coincide.")), rt.appFont(13)), rt.color.secondary), false, true);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "warning", (thousandths === 0), ((_u, now) => now));
return $__builder0$2;
}
export function NrmTiltVisual_status(self, thousandths, crossing, onMap) {
let $c1, crossing$2; if (!(($c1 = crossing, true) && $c1 != null && (crossing$2 = $c1, true))) {
return rt.text("Bei a = 1 sind die Linien parallel. Es gibt keine Kreuzung, die Matrix ist nicht invertierbar.", "At a = 1 the lines are parallel. There is no crossing, the matrix is not invertible.");
}
if ((thousandths === 10)) {
return rt.text("Richtig abgelesen: Die Kreuzung liegt beim Boot. Kippe die Linie jetzt ein wenig.", "Read correctly: the crossing is at the boat. Now tilt the line a little.");
}
let distance = (Math.sqrt(2.0) * Math.abs((crossing$2 - 1)));
let tilt = ((Math.abs((Math.atan((1 + (thousandths / 1000))) - Math.atan(1.01))) * 180) / Math.PI);
let text = rt.text(("" + ("Nur ") + rt.seqNumber(tilt, 2) + ("° gekippt, und die Kreuzung liegt ") + rt.seqNumber(distance, 1) + (" km vom Boot entfernt.")), ("" + ("Tilted by only ") + rt.seqNumber(tilt, 2) + ("°, and the crossing is ") + rt.seqNumber(distance, 1) + (" km away from the boat.")));
return (onMap ? text : (text + rt.text(" Das ist außerhalb des Bildes.", " That is outside the picture.")));
}
export const NrmHilbertVisual = rt.struct("NrmHilbertVisual", 'view', [{ n: "n", w: 'State', d: () => 2.0 }], { body: (self) => NrmHilbertVisual_body(self) });
export const NrmHilbertVisual_rows = rt.lazy(() => [[27, 6.7e-16], [748, 1.0e-14], [28375, 4.6e-13], [943656, 6.2e-13], [2.9e7, 5.3e-11], [9.9e8, 1.1e-9], [3.4e10, 1.4e-7], [1.1e12, 9.1e-7], [3.5e13, 7.2e-4], [1.2e15, 2.2e-3], [4.1e16, 6.0e-3], [1.3e18, 2.2]]);
export function NrmHilbertVisual_short(self, value) {
if (((value >= 0.001) && (value < 1000000))) {
return rt.seqNumber(value, ((value < 1) ? 4 : ((value < 10) ? 1 : 0)));
}
let exponent = Math.trunc(rt.roundTo(Math.log10(value), "down"));
let digits = rt.seq.joined(rt.seq.map(rt.int(exponent), (($0) => (rt.dictGet(rt.dict([["-", "⁻"], ["0", "⁰"], ["1", "¹"], ["2", "²"], ["3", "³"], ["4", "⁴"], ["5", "⁵"], ["6", "⁶"], ["7", "⁷"], ["8", "⁸"], ["9", "⁹"]]), $0) ?? ""))));
return ((rt.seqNumber((value / Math.pow(10, exponent)), 1) + " · 10") + digits);
}
export function NrmHilbertVisual_body(self) {
let size = Math.trunc(self.n);
let row = rt.seq.at(NrmHilbertVisual_rows(), Math.min(Math.max((size - 2), 0), (rt.seq.count(NrmHilbertVisual_rows()) - 1)));
let right = Math.min(16, Math.max(0, Math.trunc(rt.roundTo((-Math.log10(row[1])), "down"))));
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0$4 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.background(rt.v.padAll(rt.v.vstack(0, 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Richtige Ziffern in der Lösung", "Correct digits in the solution")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.hstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 16, false), (($k1) => $k1), ((index) => {
let $__builder0$2 = rt.v.frame(rt.v.fill(rt.v.rounded(4), ((index < right) ? SeqColor_good() : rt.alpha(SeqColor_bad(), 0.35))), undefined, 34);
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + rt.int(right) + (" von 16")), ("" + rt.int(right) + (" of 16")))), rt.appFont(15, "bold")), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint)), "ignore"), rt.text(("" + rt.int(right) + (" von 16 Ziffern richtig")), ("" + rt.int(right) + (" of 16 digits correct"))));
let $__builder1$2 = NrmReadout(rt.text("Konditionszahl \\(\\kappa_\\infty\\)", "Condition number \\(\\kappa_\\infty\\)"), NrmHilbertVisual_short(self, row[0]));
let $__builder2$2 = NrmReadout(rt.text("Relatives Residuum", "Relative residual"), rt.text("unter 10⁻¹⁶", "below 10⁻¹⁶"), rt.color.success);
let $__builder3 = NrmReadout(rt.text("Relativer Fehler", "Relative error"), NrmHilbertVisual_short(self, row[1]), ((right < 6) ? SeqColor_bad() : rt.color.ink));
let $__builder4 = SeqSlider(rt.text("Größe der Matrix", "Size of the matrix"), ("" + ("n = ") + rt.int(size)), rt.binding(self, "n"), new rt.Range(2, 13, true));
let $__builder5 = SeqStatus(((right === 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((right === 0) ? rt.text("Ein Eintrag müsste 1 sein und liegt um 2,2 daneben. Trotzdem ist das Residuum winzig, die Probe geht auf.", "One entry should be 1 and is off by 2.2. Still the residual is tiny, the check works out.") : ((size < 7) ? rt.text("Noch sind genug Ziffern übrig. Achte darauf, wie schnell die Konditionszahl wächst.", "There are still enough digits left. Watch how fast the condition number grows.") : rt.text("Mit jeder Zeile mehr gehen Ziffern verloren. Das Residuum verrät davon nichts.", "With every additional row digits are lost. The residual tells you nothing about it."))));
return rt.v.block($__builder0$4, $__builder1$2, $__builder2$2, $__builder3, $__builder4, $__builder5);
})), "selection", size);
return $__builder0$5;
}
