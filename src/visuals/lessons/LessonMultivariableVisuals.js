// Erzeugt mit `npm run port-visuals` aus LessonMultivariableVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const MvarCamera = rt.struct("MvarCamera", 'plain', [{ n: "size" }, { n: "low" }, { n: "high" }, { n: "lift", d: () => 92 }]);
export function MvarCamera_point(self, x, y, z) {
let unit = Math.min(46, ((self.size.width - 36) / 5.7));
let px = ((self.size.width / 2) + (unit * ((0.78 * x) + (0.64 * y))));
let ground = ((self.size.height - 24) - (unit * 1.06));
let rise = (self.lift * ((z - self.low) / (self.high - self.low)));
let py = ((ground + (unit * ((0.24 * x) - (0.29 * y)))) - rise);
return rt.point(px, py);
}
export function Ctx_mvarSurface(self, camera, f) {
let n = 14;
let step = (4.0 / n);
let floor = rt.seq.map([[(-2.0), (-2.0)], [2.0, (-2.0)], [2.0, 2.0], [(-2.0), 2.0]], (($0) => MvarCamera_point(camera, $0[0], $0[1], camera.low)));
let base = rt.paths.empty();
(base = rt.paths.lines(base, floor));
(base = rt.paths.close(base));
rt.ctx.fill(self, base, rt.alpha(rt.color.tertiary, 0.18));
rt.ctx.stroke(self, base, rt.alpha(rt.color.secondary, 0.5), 1);
$L1: for (const j of rt.iter(rt.seq.stride((n - 1), 0, (-1), true))) {

$L2: for (const i of rt.iter(new rt.Range(0, n, false))) {

let x = ((-2) + (step * i)); let y = ((-2) + (step * j));
let corners = [[x, y], [(x + step), y], [(x + step), (y + step)], [x, (y + step)]];
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(corners, (($0$2) => MvarCamera_point(camera, $0$2[0], $0$2[1], f($0$2[0], $0$2[1]))))));
(path = rt.paths.close(path));
let height = ((f((x + (step / 2)), (y + (step / 2))) - camera.low) / (camera.high - camera.low));
rt.ctx.fill(self, path, rt.color.card);
rt.ctx.fill(self, path, rt.alpha(SeqColor_point(), (0.1 + (0.42 * Math.max(0, Math.min(1, height))))));
rt.ctx.stroke(self, path, rt.alpha(SeqColor_point(), 0.35), 0.6);
}
}
}
export function Ctx_mvarDirections(self, camera, first, second) {
let corner = MvarCamera_point(camera, 2, (-2), camera.low);
$L2: for (const $i1 of rt.iter([[MvarCamera_point(camera, (-2), (-2), camera.low), corner, first, (-6)], [corner, MvarCamera_point(camera, 2, 2, camera.low), second, 6]])) {
if (!(true)) continue; let from = $i1[0]; let to = $i1[1]; let name = $i1[2]; let shift = $i1[3];
let length = Math.hypot((to.x - from.x), (to.y - from.y));
let ux = ((to.x - from.x) / length); let uy = ((to.y - from.y) / length);
let a = rt.point((from.x + ((0.3 * length) * ux)), ((from.y + ((0.3 * length) * uy)) + 6));
let b = rt.point((from.x + ((0.7 * length) * ux)), ((from.y + ((0.7 * length) * uy)) + 6));
Ctx_mvarArrow(self, a, b, 1.6, 3.5);
Ctx_seqLabel(self, name, rt.point((((a.x + b.x) / 2) + shift), (((a.y + b.y) / 2) + 8)), ((shift < 0) ? rt.unit.trailing : rt.unit.leading), rt.color.ink, 12, true);
}
}
export function Ctx_mvarArrow(self, a, b, width = 2.5, t = 5) {
Ctx_seqLine(self, a, b, rt.color.ink, width);
let length = Math.max(1, Math.hypot((b.x - a.x), (b.y - a.y)));
let ux = (((b.x - a.x) / length) * t); let uy = (((b.y - a.y) / length) * t);
let head = rt.paths.empty();
(head = rt.paths.lines(head, [rt.point((b.x + ux), (b.y + uy)), rt.point(((b.x - ux) - uy), ((b.y - uy) + ux)), rt.point(((b.x - ux) + uy), ((b.y - uy) - ux))]));
(head = rt.paths.close(head));
rt.ctx.fill(self, head, rt.color.ink);
}
export function Ctx_mvarStroke(self, path, color, width = 4) {
let style = rt.strokeStyle((width + 2), "round", "round");
rt.ctx.stroke(self, path, rt.alpha(rt.color.navy, 0.55), style);
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round"));
}
export function Ctx_mvarPoint(self, point, color = rt.color.seq_marker, radius = 6) {
Ctx_seqDot(self, point, rt.alpha(rt.color.navy, 0.7), (radius + 1.5));
Ctx_seqDot(self, point, color, radius);
}
export function Ctx_mvarPlane(self, scale, xTicks, yTicks, names = ["x","y"]) {
let axis = rt.alpha(rt.color.secondary, 0.7);
Ctx_seqLine(self, rt.point(SeqScale_x_2(scale, scale.x.lowerBound), SeqScale_y_2(scale, 0)), rt.point(SeqScale_x_2(scale, scale.x.upperBound), SeqScale_y_2(scale, 0)), axis, 1.2);
Ctx_seqLine(self, rt.point(SeqScale_x_2(scale, 0), SeqScale_y_2(scale, scale.y.lowerBound)), rt.point(SeqScale_x_2(scale, 0), SeqScale_y_2(scale, scale.y.upperBound)), axis, 1.2);
$L1: for (const n of rt.iter(xTicks)) {

Ctx_seqLabel(self, rt.seqNumber(n), rt.point(SeqScale_x_2(scale, n), (scale.size.height - 9)));
}
$L2: for (const n$2 of rt.iter(yTicks)) {

Ctx_seqLabel(self, rt.seqNumber(n$2), rt.point((scale.left - 6), SeqScale_y_2(scale, n$2)), rt.unit.trailing);
}
Ctx_seqLabel(self, names[0], rt.point((SeqScale_x_2(scale, scale.x.upperBound) - 4), (SeqScale_y_2(scale, 0) - 9)), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(self, names[1], rt.point((SeqScale_x_2(scale, 0) + 10), (SeqScale_y_2(scale, scale.y.upperBound) + 7)), undefined, rt.color.ink, 13, true);
}
export function mvarContour(scale, level, f) {
let nx = 61; let ny = 51;
let dx = ((scale.x.upperBound - scale.x.lowerBound) / nx);
let dy = ((scale.y.upperBound - scale.y.lowerBound) / ny);
let values = rt.seq.map(new rt.Range(0, ny, true), ((j) => rt.seq.map(new rt.Range(0, nx, true), ((i) => (f((scale.x.lowerBound + (dx * i)), (scale.y.lowerBound + (dy * j))) - level)))));
let path = rt.paths.empty();
$L1: for (const j$2 of rt.iter(new rt.Range(0, ny, false))) {

$L2: for (const i$2 of rt.iter(new rt.Range(0, nx, false))) {

let x = (scale.x.lowerBound + (dx * i$2)); let y = (scale.y.lowerBound + (dy * j$2));
let c = [[x, y, rt.seq.at(rt.seq.at(values, j$2), i$2)], [(x + dx), y, rt.seq.at(rt.seq.at(values, j$2), (i$2 + 1))], [(x + dx), (y + dy), rt.seq.at(rt.seq.at(values, (j$2 + 1)), (i$2 + 1))], [x, (y + dy), rt.seq.at(rt.seq.at(values, (j$2 + 1)), i$2)]];
let hits = [];
$L3: for (const k of rt.iter(new rt.Range(0, 4, false))) {

let a = rt.seq.at(c, k); let b = rt.seq.at(c, ((k + 1) % 4));
if (!(!rt.eq((a[2] < 0), (b[2] < 0)))) {
continue $L3;
}
let s = (a[2] / (a[2] - b[2]));
(hits = rt.seq.append(hits, SeqScale_point(scale, (a[0] + (s * (b[0] - a[0]))), (a[1] + (s * (b[1] - a[1]))))));
}
$L4: for (const k$2 of rt.iter(rt.seq.stride(0, (rt.seq.count(hits) - 1), 2, false))) {

(path = rt.paths.move(path, rt.seq.at(hits, k$2)));
(path = rt.paths.line(path, rt.seq.at(hits, (k$2 + 1))));
}
}
}
return path;
}
export const MvarReadout = rt.struct("MvarReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => MvarReadout_body(self) });
export function MvarReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(18, "bold")), self.color)), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const MvarBillVisual = rt.struct("MvarBillVisual", 'view', [{ n: "price", w: 'State', d: () => 0.30 }, { n: "usage", w: 'State', d: () => 2000.0 }], { body: (self) => MvarBillVisual_body(self) });
export function MvarBillVisual_body(self) {
let dp = (self.price - 0.30); let dv = (self.usage - 2000);
let byPrice = (2000 * dp); let byUsage = (0.30 * dv); let corner = (dp * dv);
let hasPrice = (dp > 0.001); let hasUsage = (dv > 1);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Rechteck aus Verbrauch und Preis, Rechnung ") + rt.seqNumber((self.price * self.usage), 0) + (" Euro")), ("" + ("Rectangle of usage and price, bill ") + rt.seqNumber((self.price * self.usage), 0) + (" euros"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 3100, true), new rt.Range(0, 0.42, true), size);
Ctx_seqAxes(context, scale, [], [0.1, 0.2, 0.3, 0.4], 1);
$L1: for (const n of rt.iter([1000, 2000, 3000])) {

Ctx_seqLabel(context, ("" + rt.int(n)), rt.point(SeqScale_x_2(scale, n), (size.height - 9)));
}
function box(x0, x1, y0, y1, color, opacity) {
let rect = rt.rect(SeqScale_x_2(scale, x0), SeqScale_y_2(scale, y1), (SeqScale_x_2(scale, x1) - SeqScale_x_2(scale, x0)), (SeqScale_y_2(scale, y0) - SeqScale_y_2(scale, y1)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect), rt.alpha(color, opacity));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), rect), rt.color.card, 1.5);
}
box(0, 2000, 0, 0.30, SeqColor_point(), 0.35);
Ctx_seqLabel(context, rt.text("bisher 600 €", "so far €600"), rt.point(SeqScale_x_2(scale, 1000), SeqScale_y_2(scale, 0.15)), undefined, rt.color.ink, 15, true);
if (hasPrice) {
box(0, 2000, 0.30, self.price, SeqColor_marker(), 1);
if ((self.price > 0.33)) {
Ctx_seqLabel(context, rt.text(("" + ("Preis +") + rt.seqNumber(byPrice, 0) + (" €")), ("" + ("price +€") + rt.seqNumber(byPrice, 0))), rt.point(SeqScale_x_2(scale, 1000), SeqScale_y_2(scale, ((0.30 + self.price) / 2))), undefined, rt.color.navy, 13, true);
}
}
if (hasUsage) {
box(2000, self.usage, 0, 0.30, SeqColor_marker(), 1);
if ((self.usage > 2450)) {
let x = SeqScale_x_2(scale, ((2000 + self.usage) / 2));
Ctx_seqLabel(context, rt.text("Ver-", "usage"), rt.point(x, (SeqScale_y_2(scale, 0.15) - 16)), undefined, rt.color.navy, 12, true);
if ((rt.text("de", "en") === "de")) {
Ctx_seqLabel(context, "brauch", rt.point(x, SeqScale_y_2(scale, 0.15)), undefined, rt.color.navy, 12, true);
}
Ctx_seqLabel(context, rt.text(("" + ("+") + rt.seqNumber(byUsage, 0) + (" €")), ("" + ("+€") + rt.seqNumber(byUsage, 0))), rt.point(x, (SeqScale_y_2(scale, 0.15) + 17)), undefined, rt.color.navy, 13, true);
}
}
if ((hasPrice && hasUsage)) {
box(2000, self.usage, 0.30, self.price, SeqColor_bad(), 1);
if (((self.usage > 2450) && (self.price > 0.33))) {
Ctx_seqLabel(context, (("+" + rt.seqNumber(corner, 0)) + " €"), rt.point(SeqScale_x_2(scale, ((2000 + self.usage) / 2)), SeqScale_y_2(scale, ((0.30 + self.price) / 2))), undefined, rt.color.navy, 13, true);
}
}
}));
let $__builder1 = SeqSlider(rt.text("Preis je kWh", "Price per kWh"), (rt.seqNumber(self.price, 2, true) + " €"), rt.binding(self, "price"), new rt.Range(0.30, 0.40, true), 0.01);
let $__builder2 = SeqSlider(rt.text("Verbrauch", "Usage"), (rt.seqNumber(self.usage, 0) + " kWh"), rt.binding(self, "usage"), new rt.Range(2000, 3000, true), 100);
let $__builder3 = MvarReadout(rt.text("Mehrkosten", "Extra cost"), (("+" + rt.seqNumber(((byPrice + byUsage) + corner), 0)) + " €"));
let $__builder4 = SeqStatus(((hasPrice && hasUsage) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((hasPrice && hasUsage) ? rt.text(("" + ("Preis +") + rt.seqNumber(byPrice, 0) + (" € und Verbrauch +") + rt.seqNumber(byUsage, 0) + (" € ergeben zusammen nur ") + rt.seqNumber((byPrice + byUsage), 0) + (" €. Die fehlenden ") + rt.seqNumber(corner, 0) + (" € sind die orange Ecke. Sie gehört zu beiden.")), ("" + ("Price +€") + rt.seqNumber(byPrice, 0) + (" and usage +€") + rt.seqNumber(byUsage, 0) + (" only add up to €") + rt.seqNumber((byPrice + byUsage), 0) + (". The missing €") + rt.seqNumber(corner, 0) + (" are the orange corner. It belongs to both."))) : (hasPrice ? rt.text(("" + ("Nur der Preis hat sich geändert. Alle ") + rt.seqNumber(byPrice, 0) + (" € gehen auf sein Konto. Stelle jetzt auch den Verbrauch höher.")), ("" + ("Only the price has changed. All €") + rt.seqNumber(byPrice, 0) + (" are on its account. Now increase the usage as well."))) : (hasUsage ? rt.text(("" + ("Nur der Verbrauch hat sich geändert. Alle ") + rt.seqNumber(byUsage, 0) + (" € gehen auf sein Konto. Stelle jetzt auch den Preis höher.")), ("" + ("Only the usage has changed. All €") + rt.seqNumber(byUsage, 0) + (" are on its account. Now raise the price as well."))) : rt.text("Das ist die alte Rechnung: 2000 kWh mal 0,30 € sind 600 €. Stelle den Preis auf 0,36 €.", "This is the old bill: 2000 kWh times €0.30 is €600. Set the price to €0.36.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export const MvarSliceVisual = rt.struct("MvarSliceVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "frozen", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 1.0 }], { body: (self) => MvarSliceVisual_body(self) });
export const MvarSliceVisual_Shape = rt.struct("MvarSliceVisual_Shape", 'plain', [{ n: "title" }, { n: "low" }, { n: "high" }, { n: "ticks" }, { n: "f" }]);
export const MvarSliceVisual_shapes = rt.lazy(() => [MvarSliceVisual_Shape("\\(x^2+y^2\\)", 0, 8, [0, 4, 8], (($0, $1) => (($0 * $0) + ($1 * $1)))), MvarSliceVisual_Shape("\\(x^2-y^2\\)", (-4), 4, [(-4), 0, 4], (($0$2, $1$2) => (($0$2 * $0$2) - ($1$2 * $1$2)))), MvarSliceVisual_Shape("\\(6-2x-3y\\)", (-4), 16, [0, 8, 16], (($0$3, $1$3) => ((6 - (2 * $0$3)) - (3 * $1$3))))]);
export function MvarSliceVisual_body(self) {
let shape = rt.seq.at(MvarSliceVisual_shapes(), self.choice);
let cut = (($0) => ((self.frozen === 0) ? shape.f($0, self.position) : shape.f(self.position, $0)));
let places = rt.seq.map(new rt.Range(0, 40, true), (($0$2) => ((-2) + (0.1 * $0$2))));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(MvarSliceVisual_shapes(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$3) => rt.kp($kp$, $0$3)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(224, rt.text("Fläche über der Ebene mit gelber Schnittkurve", "Surface above the plane with a yellow section curve"), ((context, size) => {
let camera = MvarCamera(size, shape.low, shape.high);
Ctx_mvarSurface(context, camera, shape.f);
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(places, (($0$4) => ((self.frozen === 0) ? MvarCamera_point(camera, $0$4, self.position, cut($0$4)) : MvarCamera_point(camera, self.position, $0$4, cut($0$4)))))));
Ctx_mvarStroke(context, path, SeqColor_marker());
Ctx_mvarDirections(context, camera, "x", "y");
}));
let $__builder2 = SeqChips([rt.text("y festhalten", "freeze y"), rt.text("x festhalten", "freeze x")], rt.binding(self, "frozen"));
let $__builder3 = SeqSlider(((self.frozen === 0) ? rt.text("Fester Wert für y", "Fixed value of y") : rt.text("Fester Wert für x", "Fixed value of x")), (((self.frozen === 0) ? "y = " : "x = ") + rt.seqNumber(self.position, 1)), rt.binding(self, "position"), new rt.Range((-2), 2, true), 0.5);
let $__builder4 = SeqPlot(128, rt.text("Die Schnittkurve als gewöhnlicher Graph", "The section curve as an ordinary graph"), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range((-2), 2, true), new rt.Range((shape.low - 0.5), (shape.high + 0.5), true), size$2);
Ctx_seqAxes(context$2, scale, [(-2), (-1), 0, 1, 2], shape.ticks);
let path$2 = rt.paths.empty();
(path$2 = rt.paths.lines(path$2, rt.seq.map(places, (($0$5) => SeqScale_point(scale, $0$5, cut($0$5))))));
Ctx_mvarStroke(context$2, path$2, SeqColor_marker(), 3);
Ctx_seqLabel(context$2, ((self.frozen === 0) ? "x" : "y"), rt.point((size$2.width - 14), (size$2.height - 22)), undefined, rt.color.ink, 13, true);
}));
let $__builder5 = SeqStatus((((self.choice === 1) && (self.frozen === 1)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), MvarSliceVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
export function MvarSliceVisual_status(self) {
let c = (self.position * self.position); let line = rt.seqNumber(self.position, 1);
$W2: { const $s1 = [self.choice, self.frozen];
if (rt.eq(0, $s1[0]) && rt.eq(0, $s1[1])) {
return rt.text(("" + ("Bei y = ") + line + (" bleibt x² + ") + rt.seqNumber(c) + (": eine Parabel, nach oben offen.")), ("" + ("At y = ") + line + (" what remains is x² + ") + rt.seqNumber(c) + (": a parabola opening upwards.")));
break $W2; }
if (rt.eq(0, $s1[0])) {
return rt.text(("" + ("Bei x = ") + line + (" bleibt y² + ") + rt.seqNumber(c) + (": auch eine Parabel, nach oben offen.")), ("" + ("At x = ") + line + (" what remains is y² + ") + rt.seqNumber(c) + (": also a parabola opening upwards.")));
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(0, $s1[1])) {
return rt.text(("" + ("Bei y = ") + line + (" bleibt x² − ") + rt.seqNumber(c) + (": nach oben offen. Halte jetzt x fest.")), ("" + ("At y = ") + line + (" what remains is x² − ") + rt.seqNumber(c) + (": opening upwards. Now freeze x.")));
break $W2; }
if (rt.eq(1, $s1[0])) {
return rt.text(("" + ("Bei x = ") + line + (" bleibt ") + rt.seqNumber(c) + (" − y²: nach unten offen. Diese Fläche ist der Sattel.")), ("" + ("At x = ") + line + (" what remains is ") + rt.seqNumber(c) + (" − y²: opening downwards. This surface is the saddle.")));
break $W2; }
if (rt.eq(0, $s1[1])) {
return rt.text(("" + ("Bei y = ") + line + (" bleibt ") + rt.seqNumber((6 - (3 * self.position))) + (" − 2x: eine Gerade, überall mit Steigung −2.")), ("" + ("At y = ") + line + (" what remains is ") + rt.seqNumber((6 - (3 * self.position))) + (" − 2x: a line, with slope −2 everywhere.")));
break $W2; }
{
return rt.text(("" + ("Bei x = ") + line + (" bleibt ") + rt.seqNumber((6 - (2 * self.position))) + (" − 3y: eine Gerade, überall mit Steigung −3.")), ("" + ("At x = ") + line + (" what remains is ") + rt.seqNumber((6 - (2 * self.position))) + (" − 3y: a line, with slope −3 everywhere.")));
break $W2; }
}
}
export const MvarLevelsVisual = rt.struct("MvarLevelsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "level", w: 'State', d: () => 3.0 }], { body: (self) => MvarLevelsVisual_body(self) });
export const MvarLevelsVisual_titles = rt.lazy(() => ["\\(x^2+y^2\\)", "\\(x^2-y^2\\)", "\\(x \\cdot y\\)"]);
export const MvarLevelsVisual_functions = rt.lazy(() => [(($0, $1) => (($0 * $0) + ($1 * $1))), (($0$2, $1$2) => (($0$2 * $0$2) - ($1$2 * $1$2))), (($0$3, $1$3) => ($0$3 * $1$3))]);
export function MvarLevelsVisual_body(self) {
let f = rt.seq.at(MvarLevelsVisual_functions(), self.choice);
let isZero = (Math.abs(self.level) < 0.01);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(MvarLevelsVisual_titles(), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(256, rt.text(("" + ("Höhenkarte mit hervorgehobener Linie zur Höhe ") + rt.seqNumber(self.level, 1)), ("" + ("Contour map with the line of height ") + rt.seqNumber(self.level, 1) + (" highlighted"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.05), 3.05, true), new rt.Range((-2.45), 2.45, true), size);
Ctx_mvarPlane(context, scale, [(-2), (-1), 1, 2], [(-2), (-1), 1, 2]);
$L1: for (const k of rt.iter(new rt.Range((-4), 6, true))) {
 if (!((k !== 0))) continue;
rt.ctx.stroke(context, mvarContour(scale, k, f), rt.alpha(SeqColor_point(), 0.4), 1.3);
}
if (isZero) {
let path = rt.paths.empty();
if ((self.choice === 1)) {
$L2: for (const sign of rt.iter([1.0, (-1.0)])) {

(path = rt.paths.move(path, SeqScale_point(scale, (-2.45), ((-2.45) * sign))));
(path = rt.paths.line(path, SeqScale_point(scale, 2.45, (2.45 * sign))));
}
} else if ((self.choice === 2)) {
(path = rt.paths.move(path, SeqScale_point(scale, (-3.05), 0)));
(path = rt.paths.line(path, SeqScale_point(scale, 3.05, 0)));
(path = rt.paths.move(path, SeqScale_point(scale, 0, (-2.45))));
(path = rt.paths.line(path, SeqScale_point(scale, 0, 2.45)));
}
Ctx_mvarStroke(context, path, SeqColor_marker());
if ((self.choice === 0)) {
Ctx_mvarPoint(context, SeqScale_point(scale, 0, 0));
}
} else {
Ctx_mvarStroke(context, mvarContour(scale, self.level, f), SeqColor_marker());
}
}));
let $__builder2 = SeqSlider(rt.text("Höhe c", "Height c"), ("c = " + rt.seqNumber(self.level, 1)), rt.binding(self, "level"), new rt.Range((-4), 5, true), 0.5);
let $__builder3 = SeqStatus((isZero ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), MvarLevelsVisual_status(self, isZero));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", isZero, ((_u, now) => now));
return $__builder0$2;
}
export function MvarLevelsVisual_status(self, isZero) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
if (isZero) {
return rt.text("Bei c = 0 ist die Höhenlinie nur noch ein Punkt: der tiefste Punkt der Schale.", "At c = 0 the contour line is just a point: the lowest point of the bowl.");
}
if ((self.level < 0)) {
return rt.text("Leer. Kein Punkt hat eine negative Höhe, denn Quadrate sind nie negativ.", "Empty. No point has a negative height, because squares are never negative.");
}
return rt.text(("" + ("Ein Kreis mit Radius √c ≈ ") + rt.seqNumber(Math.sqrt(self.level)) + (". Sieh dir die Abstände der blauen Kreise an: Außen liegen sie enger.")), ("" + ("A circle with radius √c ≈ ") + rt.seqNumber(Math.sqrt(self.level)) + (". Look at the gaps between the blue circles: they are narrower further out.")));
break $W2; }
if (rt.eq(1, $s1)) {
if (isZero) {
return rt.text("Bei c = 0 entstehen zwei Geraden, y = x und y = −x. Sie kreuzen sich im Sattelpunkt.", "At c = 0 two lines appear, y = x and y = −x. They cross at the saddle point.");
}
return ((self.level > 0) ? rt.text("Zwei Äste links und rechts. Wo beginnt die Form zu kippen? Senke c.", "Two branches on the left and right. Where does the shape flip? Lower c.") : rt.text("Zwei Äste oben und unten. Bei positivem c lagen sie links und rechts.", "Two branches at the top and bottom. For positive c they were on the left and right."));
break $W2; }
{
if (isZero) {
return rt.text("Bei c = 0 sind es die beiden Achsen: Ein Produkt ist null, wenn einer der Faktoren null ist.", "At c = 0 it is the two axes: a product is zero when one of the factors is zero.");
}
return ((self.level > 0) ? rt.text("Beide Faktoren haben dasselbe Vorzeichen. Der Ast rechts oben sieht aus wie die Linie „Rechnung konstant“ beim Strom.", "Both factors have the same sign. The branch at the top right looks like the line “constant bill” for electricity.") : rt.text("Jetzt haben die Faktoren verschiedene Vorzeichen: Die Äste liegen links oben und rechts unten.", "Now the factors have different signs: the branches lie at the top left and bottom right."));
break $W2; }
}
}
export const MvarDomainVisual = rt.struct("MvarDomainVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 1.0 }, { n: "y", w: 'State', d: () => 1.0 }, { n: "tests", w: 'State', d: () => [] }, { n: "revealed", w: 'State', d: () => false }], { body: (self) => MvarDomainVisual_body(self) });
export const MvarDomainVisual_titles = rt.lazy(() => ["\\(\\sqrt{4-x^2-y^2}\\)", "\\(\\ln(y-x^2)\\)", "\\(\\frac{1}{x-y}\\)"]);
export function MvarDomainVisual_isAllowed(self, x, y) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return (((4 - (x * x)) - (y * y)) >= (-1e-9));
break $W2; }
if (rt.eq(1, $s1)) {
return ((y - (x * x)) > 1e-9);
break $W2; }
{
return (Math.abs((x - y)) > 1e-9);
break $W2; }
}
}
export function MvarDomainVisual_body(self) {
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(MvarDomainVisual_titles(), ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.tests = [];
self.revealed = false;
}) }));
let $__builder1 = SeqPlot(270, rt.text(("" + ("Ebene mit Testpunkt bei ") + rt.seqNumber(self.x, 1) + (" und ") + rt.seqNumber(self.y, 1)), ("" + ("Plane with a test point at ") + rt.seqNumber(self.x, 1) + (" and ") + rt.seqNumber(self.y, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.05), 3.05, true), new rt.Range((-2.6), 2.6, true), size);
if (self.revealed) {
MvarDomainVisual_drawRegion(self, context, scale);
}
Ctx_mvarPlane(context, scale, [(-2), (-1), 1, 2], [(-2), (-1), 1, 2]);
$L1: for (const test of rt.iter(self.tests)) {

Ctx_seqDot(context, SeqScale_point(scale, test.x, test.y), (MvarDomainVisual_isAllowed(self, test.x, test.y) ? SeqColor_good() : SeqColor_bad()), 5.5);
}
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((SeqScale_x_2(scale, self.x) - 10), (SeqScale_y_2(scale, self.y) - 10), 20, 20)), rt.alpha(rt.color.navy, 0.55), 5);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((SeqScale_x_2(scale, self.x) - 10), (SeqScale_y_2(scale, self.y) - 10), 20, 20)), SeqColor_marker(), 3);
}));
let $__builder2 = SeqSlider("x", ("x = " + rt.seqNumber(self.x, 1)), rt.binding(self, "x"), new rt.Range((-2.5), 2.5, true), 0.5);
let $__builder3 = SeqSlider("y", ("y = " + rt.seqNumber(self.y, 1)), rt.binding(self, "y"), new rt.Range((-2.5), 2.5, true), 0.5);
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Punkt testen", "Test point"), "mappin", undefined, (() => {
let point = rt.point(self.x, self.y);
(self.tests = rt.seq.removeAllWhere(self.tests, (($0$2) => rt.eq($0$2, point))));
(self.tests = rt.seq.append(self.tests, point));
}));
let $__builder1$2 = SeqButton(rt.text("Gebiet zeigen", "Show region"), "eye.fill", ((rt.seq.count(self.tests) >= 3) && (!self.revealed)), (() => self.revealed = true));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder5 = SeqStatus((rt.opt(rt.seq.last(self.tests), (($0$3) => (MvarDomainVisual_isAllowed(self, $0$3.x, $0$3.y) ? SeqStatus_Mood.good : SeqStatus_Mood.bad))) ?? SeqStatus_Mood.neutral), MvarDomainVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "light", rt.seq.count(self.tests));
return $__builder0$3;
}
export function MvarDomainVisual_drawRegion(self, context, scale) {
let area = rt.alpha(SeqColor_good(), 0.2);
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, (-2)), SeqScale_y_2(scale, 2), (SeqScale_x_2(scale, 2) - SeqScale_x_2(scale, (-2))), (SeqScale_y_2(scale, (-2)) - SeqScale_y_2(scale, 2))));
rt.ctx.fill(context, circle, area);
rt.ctx.stroke(context, circle, SeqColor_good(), 2.5);
break $W2; }
if (rt.eq(1, $s1)) {
let edge = Math.sqrt(2.6);
let points = rt.seq.map(new rt.Range(0, 60, true), ((i) => {
let t = ((-edge) + (((2 * edge) * i) / 60));
return SeqScale_point(scale, t, (t * t));
}));
let region = rt.paths.empty();
(region = rt.paths.lines(region, points));
(region = rt.paths.close(region));
rt.ctx.fill(context, region, area);
let border = rt.paths.empty();
(border = rt.paths.lines(border, points));
rt.ctx.stroke(context, border, SeqColor_good(), rt.strokeStyle(2.5, undefined, undefined, undefined, [6, 5]));
break $W2; }
{
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, (-3.05)), SeqScale_y_2(scale, 2.6), (SeqScale_x_2(scale, 3.05) - SeqScale_x_2(scale, (-3.05))), (SeqScale_y_2(scale, (-2.6)) - SeqScale_y_2(scale, 2.6)))), area);
Ctx_seqLine(context, SeqScale_point(scale, (-2.6), (-2.6)), SeqScale_point(scale, 2.6, 2.6), SeqColor_good(), 2.5, true);
break $W2; }
}
}
export function MvarDomainVisual_status(self) {
let $c1, last; if (!(($c1 = rt.seq.last(self.tests), true) && $c1 != null && (last = $c1, true))) {
return rt.text("Wohin darf der gelbe Ring? Teste einen Punkt innen, einen außen und einen, bei dem du unsicher bist.", "Where may the yellow ring go? Test a point inside, one outside and one you are unsure about.");
}
let a = last.x; let b = last.y; let place = ("" + "(" + rt.seqNumber(a, 1) + (" | ") + rt.seqNumber(b, 1) + (")"));
let inner = ((self.choice === 0) ? ((4 - (a * a)) - (b * b)) : ((self.choice === 1) ? (b - (a * a)) : (a - b)));
let shown = rt.seqNumber(inner);
let verdict;
$W3: { const $s2 = self.choice;
if (rt.eq(0, $s2)) {
verdict = ((inner >= (-1e-9)) ? ((Math.abs(inner) < 1e-9) ? rt.text("Unter der Wurzel steht 0. Das ist erlaubt, der Rand gehört dazu.", "Under the root is 0. That is allowed, the boundary belongs to it.") : rt.text(("" + ("Unter der Wurzel steht ") + shown + (". Erlaubt.")), ("" + ("Under the root is ") + shown + (". Allowed.")))) : rt.text(("" + ("Unter der Wurzel steht ") + shown + (". Das ist negativ, also verboten.")), ("" + ("Under the root is ") + shown + (". That is negative, so it is forbidden."))));
break $W3; }
if (rt.eq(1, $s2)) {
verdict = ((inner > 1e-9) ? rt.text(("" + ("Im Logarithmus steht ") + shown + (". Erlaubt.")), ("" + ("Inside the logarithm is ") + shown + (". Allowed."))) : ((Math.abs(inner) < 1e-9) ? rt.text("Im Logarithmus steht 0. Das ist verboten, der Rand gehört nicht dazu.", "Inside the logarithm is 0. That is forbidden, the boundary does not belong to it.") : rt.text(("" + ("Im Logarithmus steht ") + shown + (". Verboten.")), ("" + ("Inside the logarithm is ") + shown + (". Forbidden.")))));
break $W3; }
{
verdict = ((Math.abs(inner) > 1e-9) ? rt.text(("" + ("Im Nenner steht ") + shown + (". Erlaubt.")), ("" + ("The denominator is ") + shown + (". Allowed."))) : rt.text("Im Nenner steht 0. Verboten.", "The denominator is 0. Forbidden."));
break $W3; }
}
return ((place + ": ") + verdict);
}
export const MvarPathsVisual = rt.struct("MvarPathsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "angle", w: 'State', d: () => 45.0 }, { n: "distance", w: 'State', d: () => 1.0 }], { body: (self) => MvarPathsVisual_body(self) });
export function MvarPathsVisual_f(self, x, y) {
let square = ((x * x) + (y * y));
if (!((square > 1e-12))) {
return 0;
}
return ((self.choice === 0) ? ((x * y) / square) : (((x * x) * y) / square));
}
export function MvarPathsVisual_body(self) {
let radians = ((self.angle * Math.PI) / 180);
let x = (self.distance * Math.cos(radians)); let y = (self.distance * Math.sin(radians));
let value = MvarPathsVisual_f(self, x, y);
let near = (self.distance < 0.075);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\frac{xy}{x^2+y^2}\\)", "\\(\\frac{x^2y}{x^2+y^2}\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.distance = 1;
}) }));
let $__builder1 = SeqPlot(260, rt.text(("" + ("Karte der Funktionswerte mit einem Weg zum Nullpunkt unter ") + rt.int(Math.trunc(self.angle)) + (" Grad")), ("" + ("Map of the function values with a path to the origin at ") + rt.int(Math.trunc(self.angle)) + (" degrees"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-1.53), 1.53, true), new rt.Range((-1.25), 1.25, true), size);
let nx = 40; let ny = 32;
let w = ((SeqScale_x_2(scale, 1.53) - SeqScale_x_2(scale, (-1.53))) / nx); let h = ((SeqScale_y_2(scale, (-1.25)) - SeqScale_y_2(scale, 1.25)) / ny);
$L1: for (const i of rt.iter(new rt.Range(0, nx, false))) {

$L2: for (const j of rt.iter(new rt.Range(0, ny, false))) {

let cx = ((-1.53) + ((3.06 * (i + 0.5)) / nx)); let cy = (1.25 - ((2.5 * (j + 0.5)) / ny));
let v = MvarPathsVisual_f(self, cx, cy);
let color = ((v > 0) ? SeqColor_point() : rt.color.secondary);
let left = rt.round((SeqScale_x_2(scale, (-1.53)) + (w * i))); let right = rt.round((SeqScale_x_2(scale, (-1.53)) + (w * (i + 1))));
let top = rt.round((SeqScale_y_2(scale, 1.25) + (h * j))); let bottom = rt.round((SeqScale_y_2(scale, 1.25) + (h * (j + 1))));
let rect = rt.rect(left, top, (right - left), (bottom - top));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect), rt.alpha(color, Math.min(0.75, (1.45 * Math.abs(v)))));
}
}
Ctx_mvarPlane(context, scale, [(-1), 1], [(-1), 1]);
let ray = rt.paths.empty();
(ray = rt.paths.move(ray, SeqScale_point(scale, (1.2 * Math.cos(radians)), (1.2 * Math.sin(radians)))));
(ray = rt.paths.line(ray, SeqScale_point(scale, 0, 0)));
Ctx_mvarStroke(context, ray, SeqColor_marker(), 3);
Ctx_mvarPoint(context, SeqScale_point(scale, x, y));
Ctx_seqDot(context, SeqScale_point(scale, 0, 0), rt.color.white, 3);
}));
let $__builder2 = SeqSlider(rt.text("Richtung", "Direction"), ("" + rt.int(Math.trunc(self.angle)) + ("°")), rt.binding(self, "angle"), new rt.Range(0, 180, true), 15);
let $__builder3 = SeqSlider(rt.text("Abstand zum Nullpunkt", "Distance to the origin"), rt.seqNumber(self.distance, 2, true), rt.binding(self, "distance"), new rt.Range(0.05, 1.2, true), 0.05);
let $__builder4 = MvarReadout(rt.text("Funktionswert", "Function value"), rt.seqNumber(value, 3));
let $__builder5 = SeqStatus((near ? ((self.choice === 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.good) : SeqStatus_Mood.neutral), MvarPathsVisual_status(self, value, near));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
export function MvarPathsVisual_status(self, value, near) {
let shown = rt.seqNumber(value, 3);
if ((self.choice === 0)) {
return (near ? rt.text(("" + ("Ganz nah am Nullpunkt steht aus dieser Richtung immer noch ") + shown + (". Drehe jetzt nur die Richtung und beobachte den Wert.")), ("" + ("Very close to the origin the value from this direction is still ") + shown + (". Now only turn the direction and watch the value."))) : rt.text(("" + ("Aus dieser Richtung ist der Wert ") + shown + (". Geh näher heran: Ändert er sich?")), ("" + ("From this direction the value is ") + shown + (". Move closer: does it change?"))));
}
return (near ? rt.text("Der Wert ist höchstens so groß wie der Abstand. Drehe die Richtung: Nah am Nullpunkt bleibt er überall klein.", "The value is at most as large as the distance. Turn the direction: near the origin it stays small everywhere.") : rt.text(("" + ("Aus dieser Richtung ist der Wert ") + shown + (". Geh näher heran und vergleiche mit der ersten Funktion.")), ("" + ("From this direction the value is ") + shown + (". Move closer and compare with the first function."))));
}
export const MvarPartialVisual = rt.struct("MvarPartialVisual", 'view', [{ n: "x", w: 'State', d: () => 1.0 }, { n: "y", w: 'State', d: () => 1.0 }], { body: (self) => MvarPartialVisual_body(self) });
export function MvarPartialVisual_f(self, x, y) {
return ((3 - ((x * x) / 2)) - ((y * y) / 4));
}
export function MvarPartialVisual_body(self) {
let fx = (-self.x); let fy = ((-self.y) / 2);
let found = ((fx > 0) && (fy < 0));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(206, rt.text("Hügel mit einem Punkt und zwei Schnittkurven", "Hill with a point and two section curves"), ((context, size) => {
let camera = MvarCamera(size, 0, 3, 80);
Ctx_mvarSurface(context, camera, ((self$) => ((x, y) => MvarPartialVisual_f(self$, x, y)))(self));
let places = rt.seq.map(new rt.Range(0, 40, true), (($0) => ((-2) + (0.1 * $0))));
let east = rt.paths.empty(); let north = rt.paths.empty();
(east = rt.paths.lines(east, rt.seq.map(places, (($0$2) => MvarCamera_point(camera, $0$2, self.y, MvarPartialVisual_f(self, $0$2, self.y))))));
(north = rt.paths.lines(north, rt.seq.map(places, (($0$3) => MvarCamera_point(camera, self.x, $0$3, MvarPartialVisual_f(self, self.x, $0$3))))));
Ctx_mvarStroke(context, north, SeqColor_point(), 3);
Ctx_mvarStroke(context, east, SeqColor_marker(), 3);
Ctx_mvarPoint(context, MvarCamera_point(camera, self.x, self.y, MvarPartialVisual_f(self, self.x, self.y)), rt.color.white, 5);
Ctx_mvarDirections(context, camera, rt.text("x Osten", "x east"), rt.text("y Norden", "y north"));
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = MvarPartialVisual_slice(self, rt.text("nach Osten", "to the east"), "fₓ", self.x, fx, SeqColor_marker(), (($0$4) => MvarPartialVisual_f(self, $0$4, self.y)));
let $__builder1 = MvarPartialVisual_slice(self, rt.text("nach Norden", "to the north"), "f_y", self.y, fy, SeqColor_point(), (($0$5) => MvarPartialVisual_f(self, self.x, $0$5)));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Position x", "Position x"), ("x = " + rt.seqNumber(self.x, 1)), rt.binding(self, "x"), new rt.Range((-1.5), 1.5, true), 0.5);
let $__builder3 = SeqSlider(rt.text("Position y", "Position y"), ("y = " + rt.seqNumber(self.y, 1)), rt.binding(self, "y"), new rt.Range((-1.5), 1.5, true), 0.5);
let $__builder4 = SeqStatus((found ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (found ? rt.text(("" + ("Gefunden: Nach Osten geht es mit Steigung ") + rt.seqNumber(fx) + (" bergauf, nach Norden mit ") + rt.seqNumber(fy) + (" bergab. Am selben Punkt.")), ("" + ("Found: to the east it goes uphill with slope ") + rt.seqNumber(fx) + (", to the north downhill with ") + rt.seqNumber(fy) + (". At the same point."))) : rt.text(("" + ("Hier geht es nach Osten ") + MvarPartialVisual_word(self, fx) + (" und nach Norden ") + MvarPartialVisual_word(self, fy) + (". Gesucht: nach Osten bergauf, nach Norden bergab.")), ("" + ("Here it goes ") + MvarPartialVisual_word(self, fx) + (" to the east and ") + MvarPartialVisual_word(self, fy) + (" to the north. Wanted: uphill to the east, downhill to the north.")))));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "success", found, ((_u, now) => now));
return $__builder0$3;
}
export function MvarPartialVisual_word(self, slope) {
return ((slope > 0) ? rt.text("bergauf", "uphill") : ((slope < 0) ? rt.text("bergab", "downhill") : rt.text("waagerecht", "level")));
}
export function MvarPartialVisual_slice(self, title, name, place, slope, color, curve) {
return rt.v.flex(rt.v.vstack(0, 5, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = SeqPlot(104, ((((title + ", ") + rt.text("Steigung", "slope")) + " ") + rt.seqNumber(slope)), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.1), 2.1, true), new rt.Range((-0.4), 3.6, true), size, 8, 6);
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, 40, true), ((i) => {
let t = ((-2) + (0.1 * i));
return SeqScale_point(scale, t, curve(t));
}))));
Ctx_mvarStroke(context, path, color, 2.5);
let a = (place - 0.95); let b = (place + 0.95);
Ctx_seqLine(context, SeqScale_point(scale, a, (curve(place) - (0.95 * slope))), SeqScale_point(scale, b, (curve(place) + (0.95 * slope))), rt.color.ink, 2);
Ctx_mvarPoint(context, SeqScale_point(scale, place, curve(place)), rt.color.white, 4);
}));
let $__builder2$2 = rt.v.color(rt.v.hstack(undefined, 5, (() => {
let $__builder0$2;
if ((name === "fₓ")) {
let $__builder1$2 = rt.v.fixed(rt.v.math("\\(f_x\\)", 16, true));
let $__builder2 = $__builder1$2;
$__builder0$2 = rt.v.either(0, $__builder2);
} else {
let $__builder3 = rt.v.fixed(rt.v.math("\\(f_y\\)", 16, true));
let $__builder4 = $__builder3;
$__builder0$2 = rt.v.either(1, $__builder4);
}
let $__builder5 = rt.v.tabular(rt.v.font(rt.v.text(("= " + rt.seqNumber(slope))), rt.appFont(16, "bold")));
return rt.v.block($__builder0$2, $__builder5);
})), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2$2);
})), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
}
export const MvarRestVisual = rt.struct("MvarRestVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => MvarRestVisual_body(self) });
export const MvarRestVisual_steps = rt.lazy(() => [1, 0.5, 0.2, 0.1, 0.05, 0.01]);
export function MvarRestVisual_body(self) {
let s = rt.seq.at(MvarRestVisual_steps(), Math.trunc(self.position));
let slope = ((self.choice === 0) ? (6 / Math.sqrt(2.0)) : 0);
let truth = ((u) => ((self.choice === 0) ? ((slope * u) + ((s * u) * u)) : (u / (2 * Math.sqrt(2.0)))));
let ratio = (truth(1) - slope);
let limit = ((self.choice === 0) ? 5.6 : 0.6);
let done = (s < 0.06);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(x^2+y^2\\)", "\\(\\frac{x^2y}{x^2+y^2}\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.position = 0;
}) }));
let $__builder1 = SeqPlot(214, rt.text(("" + ("Wahre Änderung und Vorhersage der Ebene bei Schrittweite ") + rt.seqNumber(s)), ("" + ("True change and prediction of the plane at step size ") + rt.seqNumber(s))), ((context, size) => {
let scale = SeqScale(new rt.Range((-1.15), 1.15, true), new rt.Range((-limit), limit, true), size, 12);
Ctx_seqLine(context, SeqScale_point(scale, (-1.15), 0), SeqScale_point(scale, 1.15, 0), rt.color.tertiary, 1);
Ctx_seqLine(context, SeqScale_point(scale, (-1.05), ((-1.05) * slope)), SeqScale_point(scale, 1.05, (1.05 * slope)), SeqColor_good(), 3);
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, 60, true), ((i) => {
let u$2 = ((-1) + (i / 30));
return SeqScale_point(scale, u$2, truth(u$2));
}))));
rt.ctx.stroke(context, path, SeqColor_point(), rt.strokeStyle(3, "round"));
Ctx_seqLine(context, SeqScale_point(scale, 1, slope), SeqScale_point(scale, 1, truth(1)), SeqColor_bad(), 5);
Ctx_seqDot(context, SeqScale_point(scale, 0, 0), SeqColor_point(), 5);
Ctx_seqLabel(context, rt.text("Funktion", "function"), rt.point(SeqScale_x_2(scale, (-0.98)), 20), rt.unit.leading, SeqColor_point(), 13, true);
Ctx_seqLabel(context, rt.text("Ebene", "plane"), rt.point(SeqScale_x_2(scale, (-0.98)), 37), rt.unit.leading, SeqColor_good(), 13, true);
Ctx_seqLabel(context, rt.text("Rest", "rest"), rt.point(SeqScale_x_2(scale, (-0.98)), 54), rt.unit.leading, SeqColor_bad(), 13, true);
Ctx_seqLabel(context, ("−" + rt.seqNumber(s)), rt.point(SeqScale_x_2(scale, (-1)), (size.height - 9)));
Ctx_seqLabel(context, rt.seqNumber(s), rt.point(SeqScale_x_2(scale, 1), (size.height - 9)));
}));
let $__builder2 = SeqSlider(rt.text("Lupe: Abstand r", "Magnifier: distance r"), ("r = " + rt.seqNumber(s)), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(MvarRestVisual_steps()) - 1), true));
let $__builder3 = MvarReadout(rt.text("Rest", "Rest"), rt.seqNumber((ratio * s), 4));
let $__builder4 = MvarReadout(rt.text("Rest geteilt durch Abstand", "Rest divided by distance"), rt.seqNumber(ratio, 3), (done ? ((self.choice === 0) ? SeqColor_good() : SeqColor_bad()) : rt.color.ink));
let $__builder5 = SeqStatus((done ? ((self.choice === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.bad) : SeqStatus_Mood.neutral), ((self.choice === 0) ? (done ? rt.text("Funktion und Ebene sind nicht mehr zu unterscheiden. Der Rest wird schneller klein als der Abstand.", "Function and plane can no longer be told apart. The rest shrinks faster than the distance.") : rt.text("Die Schale weicht am Rand der Lupe noch von der Ebene ab. Zoome weiter hinein.", "At the edge of the magnifier the bowl still deviates from the plane. Zoom in further.")) : (done ? rt.text("Der Rest wird zwar klein, aber nur genauso schnell wie der Abstand. Kein Zoom bringt die Funktion an die Ebene heran.", "The rest does get small, but only as fast as the distance. No zoom brings the function to the plane.") : rt.text("Hier steigt die Funktion in Diagonalrichtung, die Ebene ist flach. Hilft es, weiter hineinzuzoomen?", "Here the function rises along the diagonal while the plane is flat. Does zooming in help?"))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
export const MvarWalkVisual = rt.struct("MvarWalkVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "time", w: 'State', d: () => 0.4 }], { body: (self) => MvarWalkVisual_body(self) });
export function MvarWalkVisual_body(self) {
let onLine = (self.choice === 0);
let place = ((t) => (onLine ? [t, (2 - t)] : [(2 * Math.cos(t)), (2 * Math.sin(t))]));
let end = (onLine ? 2 : (2 * Math.PI));
const $t1 = place(self.time); let x = $t1[0]; let y = $t1[1];
let vx = (onLine ? 1 : ((-2) * Math.sin(self.time)));
let vy = (onLine ? (-1) : (2 * Math.cos(self.time)));
let first = ((2 * x) * vx); let second = ((2 * y) * vy);
let sum = (first + second);
let still = (Math.abs(sum) < 0.01);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("gerader Weg", "straight path"), rt.text("Weg im Kreis", "circular path")], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.time = (($0 === 0) ? 0.4 : (Math.PI / 6));
}) }));
let $__builder1 = SeqPlot(270, rt.text(("" + ("Höhenkarte mit einem Weg und der Position zur Zeit ") + rt.seqNumber(self.time, 1)), ("" + ("Contour map with a path and the position at time ") + rt.seqNumber(self.time, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.05), 3.05, true), new rt.Range((-2.45), 2.75, true), size);
Ctx_mvarPlane(context, scale, [(-2), (-1), 1, 2], [(-2), (-1), 1, 2]);
$L2: for (const level of rt.iter(new rt.Range(1, 6, true))) {

let r = Math.sqrt(level);
let rect = rt.rect(SeqScale_x_2(scale, (-r)), SeqScale_y_2(scale, r), (SeqScale_x_2(scale, r) - SeqScale_x_2(scale, (-r))), (SeqScale_y_2(scale, (-r)) - SeqScale_y_2(scale, r)));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rect), rt.alpha(SeqColor_point(), 0.45), 1.3);
}
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, 80, true), ((i) => {
let p = place(((end * i) / 80));
return SeqScale_point(scale, p[0], p[1]);
}))));
Ctx_mvarStroke(context, path, SeqColor_marker(), 3);
let a = SeqScale_point(scale, x, y); let b = SeqScale_point(scale, (x + (0.5 * vx)), (y + (0.5 * vy)));
Ctx_mvarArrow(context, a, b);
Ctx_mvarPoint(context, a);
}));
let $__builder2 = SeqSlider(rt.text("Zeit t", "Time t"), ("t = " + rt.seqNumber(self.time, (onLine ? 1 : 2))), rt.binding(self, "time"), new rt.Range(0, end, true), (onLine ? 0.1 : (Math.PI / 12)));
let $__builder3 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$2 = MvarWalkVisual_bar(self, "\\(f_x \\cdot x'\\)", first, SeqColor_point());
let $__builder1$2 = MvarWalkVisual_bar(self, "\\(f_y \\cdot y'\\)", second, SeqColor_point());
let $__builder2$2 = MvarWalkVisual_bar(self, rt.text("Summe", "Sum"), sum, (still ? SeqColor_good() : SeqColor_marker()));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder4 = SeqStatus((still ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (onLine ? (still ? rt.text("Bei t = 1 heben sich die Beiträge auf. Der Weg berührt hier eine Höhenlinie, das ist seine tiefste Stelle.", "At t = 1 the contributions cancel. Here the path touches a contour line, and this is its lowest point.") : ((self.time < 0.05) ? rt.text("Am Start zählt nur y, und y nimmt ab: Du verlierst Höhe. Geh los.", "At the start only y counts, and y decreases: you are losing height. Start walking.") : ((sum < 0) ? rt.text("Du verlierst gerade Höhe: x zieht nach oben, y zieht stärker nach unten. Wann halten sie sich die Waage?", "You are losing height: x pulls up, y pulls down more strongly. When do they balance?") : rt.text("Du gewinnst Höhe: Jetzt überwiegt der Beitrag von x.", "You are gaining height: now the contribution of x prevails.")))) : rt.text("Die beiden Beiträge heben sich in jedem Moment auf. Der Weg folgt einer Höhenlinie, die Höhe bleibt immer 4.", "The two contributions cancel at every moment. The path follows a contour line, the height always stays 4.")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (still && onLine), ((_u, now) => now));
return $__builder0$3;
}
export function MvarWalkVisual_bar(self, title, value, color) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.math(title, 15, true), rt.color.ink), 62, undefined, rt.al.leading);
let $__builder1$2 = rt.v.frame(rt.v.geometry(((geo) => {
let half = (geo.size.width / 2);
let width = (half * (Math.min(4, Math.abs(value)) / 4));
let $__builder0$3 = rt.v.zstack(rt.al.topLeading, (() => {
let $__builder0$2 = rt.v.fill(rt.v.rounded(5), rt.color.headerTint);
let $__builder1 = rt.v.offset(rt.v.frame(rt.v.fill(rt.v.rounded(4), color), Math.max(2, width)), ((value < 0) ? (half - width) : half));
let $__builder2 = rt.v.offset(rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.color.secondary), 1.5), (half - 0.75));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
return $__builder0$3;
})), undefined, 20);
let $__builder2$2 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value, 2)), rt.appFont(14, "bold"))), rt.color.ink), 48, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1$2, $__builder2$2);
})), "combine");
}
export const MvarJacobiVisual = rt.struct("MvarJacobiVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }, { n: "radius", w: 'State', d: () => 2.0 }], { body: (self) => MvarJacobiVisual_body(self) });
export const MvarJacobiVisual_steps = rt.lazy(() => [1, 0.5, 0.2, 0.1, 0.05]);
export const MvarJacobiVisual_phi = rt.lazy(() => (Math.PI / 6));
export function MvarJacobiVisual_image(self, r, angle) {
let x = ((r * Math.cos(angle)) - (self.radius * Math.cos(MvarJacobiVisual_phi())));
let y = ((r * Math.sin(angle)) - (self.radius * Math.sin(MvarJacobiVisual_phi())));
return rt.point(x, y);
}
export function MvarJacobiVisual_columns(self, s) {
let c = Math.cos(MvarJacobiVisual_phi()); let d = Math.sin(MvarJacobiVisual_phi());
return [rt.point((s * c), (s * d)), rt.point((((-s) * self.radius) * d), ((s * self.radius) * c))];
}
export function MvarJacobiVisual_gap(self, s) {
let far = MvarJacobiVisual_image(self, (self.radius + s), (MvarJacobiVisual_phi() + s)); const $t1 = MvarJacobiVisual_columns(self, s); let a = $t1[0]; let b = $t1[1];
let sx = (a.x + b.x); let sy = (a.y + b.y);
return ((Math.hypot((far.x - sx), (far.y - sy)) / Math.hypot(sx, sy)) * 100);
}
export function MvarJacobiVisual_body(self) {
let s = rt.seq.at(MvarJacobiVisual_steps(), Math.trunc(self.position));
let close = (s < 0.11);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text("Ein Quadrat in der r-phi-Ebene und sein krummes Bild in der x-y-Ebene", "A square in the r-phi plane and its curved image in the x-y plane"), ((context, size) => {
MvarJacobiVisual_drawInput(self, context, size);
MvarJacobiVisual_drawOutput(self, context, size, s);
}));
let $__builder1 = SeqSlider(rt.text("Lupe: Schrittweite", "Magnifier: step size"), rt.seqNumber(s), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(MvarJacobiVisual_steps()) - 1), true));
let $__builder2 = SeqSlider(rt.text("Radius r der Ecke", "Radius r of the corner"), ("r = " + rt.seqNumber(self.radius, 1)), rt.binding(self, "radius"), new rt.Range(0.5, 2.5, true), 0.5);
let $__builder3 = MvarReadout(rt.text("Abweichung der fernen Ecke", "Deviation of the far corner"), (rt.seqNumber(MvarJacobiVisual_gap(self, s), 1) + " %"), (close ? SeqColor_good() : rt.color.ink));
let $__builder4 = SeqStatus((close ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (close ? rt.text(("" + ("Das krumme Stück ist fast das grüne Rechteck. Es ist 1 Schritt lang und ") + rt.seqNumber(self.radius, 1) + (" Schritte breit. Das sind die Längen der beiden Spalten: 1 und r.")), ("" + ("The curved piece is almost the green rectangle. It is 1 step long and ") + rt.seqNumber(self.radius, 1) + (" steps wide. These are the lengths of the two columns: 1 and r."))) : rt.text("Blau ist das wahre Bild des Quadrats, grün die Vorhersage der Matrix. Mach den Schritt kleiner: Was passiert mit der Krümmung?", "Blue is the true image of the square, green the prediction of the matrix. Make the step smaller: what happens to the curvature?")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export function MvarJacobiVisual_drawInput(self, context, size) {
let side = 70;
let box = rt.rect(26, ((size.height / 2) - 20), side, side);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), box), rt.alpha(SeqColor_point(), 0.25));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), box), SeqColor_point(), 2);
let thin = rt.alpha(SeqColor_point(), 0.5);
$L1: for (const k of rt.iter(new rt.Range(1, 3, true))) {

let d = ((side * k) / 4);
Ctx_seqLine(context, rt.point((box.x + d), box.y), rt.point((box.x + d), ((r) => r.y + r.height)(box)), thin, 1);
Ctx_seqLine(context, rt.point(box.x, (box.y + d)), rt.point(((r) => r.x + r.width)(box), (box.y + d)), thin, 1);
}
Ctx_mvarPoint(context, rt.point(box.x, ((r) => r.y + r.height)(box)), undefined, 4);
Ctx_seqLabel(context, "r", rt.point(((r) => r.x + r.width / 2)(box), (((r) => r.y + r.height)(box) + 13)), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, "φ", rt.point((box.x - 12), ((r) => r.y + r.height / 2)(box)), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, rt.text("Eingang", "input"), rt.point(((r) => r.x + r.width / 2)(box), 18), undefined, undefined, 13, true);
Ctx_seqLabel(context, rt.text("Ausgang", "output"), rt.point((size.width - 12), 18), rt.unit.trailing, undefined, 13, true);
}
export function MvarJacobiVisual_drawOutput(self, context, size, s) {
let zoom = (70 / s);
let corner = rt.point((size.width - 72), (size.height - 18));
function spot(p) {
return rt.point((corner.x + (p.x * zoom)), (corner.y - (p.y * zoom)));
}
function edge(r0, a0, r1, a1) {
return rt.seq.map(new rt.Range(0, 20, true), ((i) => {
let t = (i / 20);
return spot(MvarJacobiVisual_image(self, (r0 + (t * (r1 - r0))), (a0 + (t * (a1 - a0)))));
}));
}
let r0$2 = self.radius; let r1$2 = (self.radius + s); let a0$2 = MvarJacobiVisual_phi(); let a1$2 = (MvarJacobiVisual_phi() + s);
let outline = edge(r0$2, a0$2, r1$2, a0$2);
(outline = rt.seq.concat(outline, edge(r1$2, a0$2, r1$2, a1$2)));
(outline = rt.seq.concat(outline, edge(r1$2, a1$2, r0$2, a1$2)));
(outline = rt.seq.concat(outline, edge(r0$2, a1$2, r0$2, a0$2)));
let patch = rt.paths.empty();
(patch = rt.paths.lines(patch, outline));
(patch = rt.paths.close(patch));
rt.ctx.fill(context, patch, rt.alpha(SeqColor_point(), 0.25));
$L1: for (const j of rt.iter(new rt.Range(1, 3, true))) {

let t$2 = ((s * j) / 4);
let lines = rt.paths.empty();
(lines = rt.paths.lines(lines, edge((r0$2 + t$2), a0$2, (r0$2 + t$2), a1$2)));
(lines = rt.paths.lines(lines, edge(r0$2, (a0$2 + t$2), r1$2, (a0$2 + t$2))));
rt.ctx.stroke(context, lines, rt.alpha(SeqColor_point(), 0.5), 1);
}
rt.ctx.stroke(context, patch, SeqColor_point(), 2.5);
const $t2 = MvarJacobiVisual_columns(self, s); let c1 = $t2[0]; let c2 = $t2[1];
let frame = rt.paths.empty();
(frame = rt.paths.lines(frame, [spot(rt.point()), spot(c1), spot(rt.point((c1.x + c2.x), (c1.y + c2.y))), spot(c2)]));
(frame = rt.paths.close(frame));
rt.ctx.stroke(context, frame, SeqColor_good(), rt.strokeStyle(3, undefined, "round", undefined, [7, 5]));
Ctx_mvarPoint(context, corner, undefined, 4);
}
