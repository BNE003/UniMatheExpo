// Erzeugt mit `npm run port-visuals` aus LessonGeometryBasicsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const GeoMap = rt.struct("GeoMap", 'plain', [{ n: "x" }, { n: "y" }, { n: "rect" }]);
export function GeoMap_unit(self) {
return Math.min((self.rect.width / (self.x.upperBound - self.x.lowerBound)), (self.rect.height / (self.y.upperBound - self.y.lowerBound)));
}
export function GeoMap_point(self, px, py) {
let midX = ((self.x.lowerBound + self.x.upperBound) / 2);
let midY = ((self.y.lowerBound + self.y.upperBound) / 2);
return rt.point((((r) => r.x + r.width / 2)(self.rect) + (GeoMap_unit(self) * (px - midX))), (((r) => r.y + r.height / 2)(self.rect) - (GeoMap_unit(self) * (py - midY))));
}
export function GeoMap_grid(self, context, xTicks, yTicks, labelled = true) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), self.rect), rt.color.headerTint);
$L1: for (const tick of rt.iter(xTicks)) {

let value = tick;
let strong = (tick === 0);
Ctx_seqLine(context, GeoMap_point(self, value, self.y.lowerBound), GeoMap_point(self, value, self.y.upperBound), rt.alpha(rt.color.tertiary, (strong ? 0.9 : 0.4)), (strong ? 1.5 : 1));
if (labelled && (!strong)) {
Ctx_seqLabel(context, rt.seqNumber(value, 0), rt.point(GeoMap_point(self, value, 0).x, (GeoMap_point(self, 0, 0).y + 10)), undefined, undefined, 10);
}
}
$L2: for (const tick$2 of rt.iter(yTicks)) {

let value$2 = tick$2;
let strong$2 = (tick$2 === 0);
Ctx_seqLine(context, GeoMap_point(self, self.x.lowerBound, value$2), GeoMap_point(self, self.x.upperBound, value$2), rt.alpha(rt.color.tertiary, (strong$2 ? 0.9 : 0.4)), (strong$2 ? 1.5 : 1));
if (labelled && (!strong$2)) {
Ctx_seqLabel(context, rt.seqNumber(value$2, 0), rt.point((GeoMap_point(self, 0, 0).x - 6), GeoMap_point(self, 0, value$2).y), rt.unit.trailing, undefined, 10);
}
}
}
export function Ctx_geoArrow(self, a, b, color, width = 3.5) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 2))) {
Ctx_seqDot(self, b, color, 5);
return;
}
let ex = (dx / length); let ey = (dy / length);
let head = Math.min(12, length);
let base = rt.point((b.x - (ex * head)), (b.y - (ey * head)));
if ((length > head)) {
Ctx_seqLine(self, a, base, color, width);
}
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, b));
(tip = rt.paths.line(tip, rt.point((base.x - (ey * 6.5)), (base.y + (ex * 6.5)))));
(tip = rt.paths.line(tip, rt.point((base.x + (ey * 6.5)), (base.y - (ex * 6.5)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export function Ctx_geoPlane(self, point, color) {
Ctx_seqDot(self, point, rt.color.ink, 8);
Ctx_seqDot(self, point, color, 6.5);
}
export function Ctx_geoRightAngle(self, corner, a, b, color) {
function step(p) {
let dx = (p.x - corner.x); let dy = (p.y - corner.y);
let length = Math.max(1, Math.sqrt(((dx * dx) + (dy * dy))));
return rt.point(((dx / length) * 12), ((dy / length) * 12));
}
let u = step(a); let v = step(b);
let path = rt.paths.empty();
(path = rt.paths.move(path, rt.point((corner.x + u.x), (corner.y + u.y))));
(path = rt.paths.line(path, rt.point(((corner.x + u.x) + v.x), ((corner.y + u.y) + v.y))));
(path = rt.paths.line(path, rt.point((corner.x + v.x), (corner.y + v.y))));
rt.ctx.stroke(self, path, color, 2);
}
export const GeoRow = rt.struct("GeoRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => GeoRow_body(self) });
export function GeoRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(15, "semibold")), rt.color.secondary), 1), 0.7);
let $__builder1 = rt.v.spacer(6);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(16, "bold"))), self.color), 1), 0.65);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function geoTuple(values) {
let whole = rt.seq.every(values, (($0) => ($0 === rt.round($0))));
let separator = (whole ? ", " : rt.text("; ", ", "));
return (("(" + rt.seq.joined(rt.seq.map(values, (($0$2) => rt.seqNumber($0$2, 1))), separator)) + ")");
}
export function geoFactor(value) {
return ((value < 0) ? ("" + "(" + rt.seqNumber(value, 1) + (")")) : rt.seqNumber(value, 1));
}
export function GeoFlight_a(t) {
return [(8 * t), (4 * t), (3 + t)];
}
export function GeoFlight_b(t) {
return [(40 - (4 * t)), (32 - (8 * t)), (5 + t)];
}
export function GeoFlight_distance(p, q) {
return Math.sqrt(rt.seq.reduce(rt.seq.zip(p, q), 0, ((sum, pair) => (sum + ((pair[0] - pair[1]) * (pair[0] - pair[1]))))));
}
export const GeoRadarVisual = rt.struct("GeoRadarVisual", 'view', [{ n: "time", w: 'State', d: () => 0.0 }, { n: "extended", w: 'State', d: () => false }], { body: (self) => GeoRadarVisual_body(self) });
export function GeoRadarVisual_body(self) {
let t = self.time;
let showCourse = self.extended;
let a = GeoFlight_a(t); let b = GeoFlight_b(t);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(276, rt.text(("" + ("Radar von oben nach ") + rt.seqNumber(t, 2) + (" Minuten. Flugzeug A links unten fliegt nach rechts oben, Flugzeug B rechts oben fliegt nach links unten.")), ("" + ("Radar from above after ") + rt.seqNumber(t, 2) + (" minutes. Plane A at the bottom left flies to the upper right, plane B at the top right flies to the lower left."))), ((context, size) => {
let map = GeoMap(new rt.Range((-3), 46, true), new rt.Range((-5), 37, true), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size));
GeoMap_grid(map, context, [0, 10, 20, 30, 40], [0, 10, 20, 30], false);
Ctx_seqLabel(context, rt.text("Norden ↑", "North ↑"), rt.point(12, 15), rt.unit.leading);
Ctx_seqLabel(context, rt.text("Osten →", "East →"), rt.point((size.width - 12), (size.height - 12)), rt.unit.trailing);
Ctx_seqLabel(context, rt.text("1 Kästchen = 10 km", "1 square = 10 km"), rt.point(12, 32), rt.unit.leading);
if (showCourse) {
Ctx_seqLine(context, GeoMap_point(map, rt.seq.at(a, 0), rt.seq.at(a, 1)), GeoMap_point(map, 45, 22.5), rt.alpha(SeqColor_point(), 0.7), undefined, true);
Ctx_seqLine(context, GeoMap_point(map, rt.seq.at(b, 0), rt.seq.at(b, 1)), GeoMap_point(map, 22.5, (-3)), rt.color.secondary, undefined, true);
Ctx_seqDot(context, GeoMap_point(map, 32, 16), SeqColor_bad(), 4, true);
}
Ctx_seqLine(context, GeoMap_point(map, 0, 0), GeoMap_point(map, rt.seq.at(a, 0), rt.seq.at(a, 1)), SeqColor_point(), 3);
Ctx_seqLine(context, GeoMap_point(map, 40, 32), GeoMap_point(map, rt.seq.at(b, 0), rt.seq.at(b, 1)), SeqColor_marker(), 4);
let pa = GeoMap_point(map, rt.seq.at(a, 0), rt.seq.at(a, 1)); let pb = GeoMap_point(map, rt.seq.at(b, 0), rt.seq.at(b, 1));
Ctx_geoPlane(context, pa, SeqColor_point());
Ctx_geoPlane(context, pb, SeqColor_marker());
Ctx_seqLabel(context, (("A: " + rt.seqNumber(rt.seq.at(a, 2), 2)) + rt.text(" km hoch", " km high")), rt.point((pa.x + 13), (pa.y + 13)), rt.unit.leading, rt.color.ink, 13, true);
Ctx_seqLabel(context, (("B: " + rt.seqNumber(rt.seq.at(b, 2), 2)) + rt.text(" km hoch", " km high")), rt.point((pb.x - 13), (pb.y - 11)), rt.unit.trailing, rt.color.ink, 13, true);
}));
let $__builder1 = SeqSlider(rt.text("Zeit", "Time"), (rt.seqNumber(t, 2) + " min"), rt.binding(self, "time"), new rt.Range(0, 1, true), 0.25);
let $__builder2 = SeqButton((showCourse ? rt.text("Kurse ausblenden", "Hide courses") : rt.text("Kurse verlängern", "Extend courses")), "arrow.up.right", undefined, (() => (self.extended = !self.extended)));
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, GeoRadarVisual_status(self, t, showCourse));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export function GeoRadarVisual_status(self, t, course) {
if (course) {
return rt.text("Auf der Karte kreuzen sich die Linien. Ob beide gleichzeitig und gleich hoch dort sind, sieht man nicht.", "On the map the lines cross. Whether both are there at the same time and height cannot be seen.");
}
if ((t < 1)) {
return rt.text("Beide steigen und kommen sich näher. Schiebe die Zeit bis zu einer Minute.", "Both are climbing and getting closer. Move the time up to one minute.");
}
return rt.text("Mehr zeigt das Radar noch nicht. Verlängere die Kurse.", "The radar shows no more than this yet. Extend the courses.");
}
export const GeoArrowVisual = rt.struct("GeoArrowVisual", 'view', [{ n: "footX", w: 'State', d: () => 0.0 }, { n: "footY", w: 'State', d: () => 0.0 }], { body: (self) => GeoArrowVisual_body(self) });
export function GeoArrowVisual_body(self) {
let x = self.footX; let y = self.footY;
let hit = ((x === 1) && (y === 3));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(252, rt.text(("" + ("Pfeil von ") + geoTuple([x, y]) + (" nach ") + geoTuple([(x + 3), (y + 2)]) + (". Der grüne Punkt Z liegt bei 4, 5.")), ("" + ("Arrow from ") + geoTuple([x, y]) + (" to ") + geoTuple([(x + 3), (y + 2)]) + (". The green point Z is at 4, 5."))), ((context, size) => {
let map = GeoMap(new rt.Range((-0.7), 8.7, true), new rt.Range((-0.8), 6.7, true), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size));
GeoMap_grid(map, context, [...rt.iter(new rt.Range(0, 8, true))], [...rt.iter(new rt.Range(0, 6, true))]);
let foot = GeoMap_point(map, x, y); let tip = GeoMap_point(map, (x + 3), (y + 2)); let corner = GeoMap_point(map, (x + 3), y);
Ctx_seqLine(context, foot, corner, rt.color.secondary, 1.5, true);
Ctx_seqLine(context, corner, tip, rt.color.secondary, 1.5, true);
Ctx_seqLabel(context, "3", rt.point(((foot.x + corner.x) / 2), (foot.y - 9)), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(context, "2", rt.point((corner.x + 10), ((corner.y + tip.y) / 2)), undefined, rt.color.ink, 13, true);
Ctx_seqDot(context, GeoMap_point(map, 4, 5), SeqColor_good(), 6, true);
Ctx_seqLabel(context, "Z", rt.point((GeoMap_point(map, 4, 5).x - 17), (GeoMap_point(map, 4, 5).y - 11)), undefined, SeqColor_good(), 15, true);
Ctx_geoArrow(context, foot, tip, SeqColor_point());
Ctx_geoPlane(context, foot, SeqColor_marker());
}));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = GeoRow(rt.text("Fuß", "Tail"), geoTuple([x, y]));
let $__builder1 = GeoRow(rt.text("Spitze", "Tip"), geoTuple([(x + 3), (y + 2)]), (hit ? SeqColor_good() : rt.color.ink));
let $__builder2 = rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.color.border), undefined, 1);
let $__builder3 = GeoRow(rt.text("Spitze minus Fuß", "Tip minus tail"), rt.text("3 nach rechts, 2 nach oben", "3 to the right, 2 up"), SeqColor_point());
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3);
}));
let $__builder2$2 = SeqSlider(rt.text("Fuß nach rechts", "Tail to the right"), rt.seqNumber(x, 0), rt.binding(self, "footX"), new rt.Range(0, 5, true));
let $__builder3$2 = SeqSlider(rt.text("Fuß nach oben", "Tail up"), rt.seqNumber(y, 0), rt.binding(self, "footY"), new rt.Range(0, 4, true));
let $__builder4 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), GeoArrowVisual_status(self, x, y, hit));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4);
})), "success", hit, ((_u, now) => now));
return $__builder0$3;
}
export function GeoArrowVisual_status(self, x, y, hit) {
if (hit) {
return rt.text("Getroffen. Der Fuß ist bei (1, 3). Das ist Z minus Vektor: 4 − 3 = 1 und 5 − 2 = 3.", "Got it. The tail is at (1, 3). That is Z minus the vector: 4 − 3 = 1 and 5 − 2 = 3.");
}
if (((x === 0) && (y === 0))) {
return rt.text("Der Fuß liegt im Nullpunkt. Nur dann hat die Spitze dieselben Zahlen wie der Vektor.", "The tail is at the origin. Only then does the tip have the same numbers as the vector.");
}
return rt.text("Fuß und Spitze haben sich geändert, der Weg dazwischen nicht. Es ist derselbe Vektor.", "Tail and tip have changed, the way between them has not. It is the same vector.");
}
export const GeoAngleVisual = rt.struct("GeoAngleVisual", 'view', [{ n: "b1", w: 'State', d: () => 3.0 }, { n: "b2", w: 'State', d: () => 3.0 }], { body: (self) => GeoAngleVisual_body(self) });
export function GeoAngleVisual_body(self) {
let x = self.b1; let y = self.b2;
let product = ((4 * x) + (2 * y));
let empty = ((x === 0) && (y === 0));
let square = ((product === 0) && (!empty));
let tint = (square ? SeqColor_good() : ((product < 0) ? SeqColor_bad() : SeqColor_point()));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text(("" + ("Blauer Pfeil 4, 2 und gelber Pfeil ") + geoTuple([x, y]) + (". Skalarprodukt ") + rt.seqNumber(product, 0) + "."), ("" + ("Blue arrow 4, 2 and yellow arrow ") + geoTuple([x, y]) + (". Dot product ") + rt.seqNumber(product, 0) + ".")), ((context, size) => {
let map = GeoMap(new rt.Range((-6.2), 6.2, true), new rt.Range((-4.6), 4.6, true), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size));
GeoMap_grid(map, context, [...rt.iter(new rt.Range((-6), 6, true))], [...rt.iter(new rt.Range((-4), 4, true))], false);
let origin = GeoMap_point(map, 0, 0);
if (square) {
Ctx_seqLine(context, GeoMap_point(map, (-2.2), 4.4), GeoMap_point(map, 2.2, (-4.4)), SeqColor_good(), 2, true);
Ctx_geoRightAngle(context, origin, GeoMap_point(map, 4, 2), GeoMap_point(map, x, y), SeqColor_good());
}
Ctx_geoArrow(context, origin, GeoMap_point(map, 4, 2), SeqColor_point());
Ctx_geoArrow(context, origin, GeoMap_point(map, x, y), rt.color.ink, 6);
Ctx_geoArrow(context, origin, GeoMap_point(map, x, y), SeqColor_marker(), 3.5);
Ctx_seqLabel(context, "a", rt.point((GeoMap_point(map, 4, 2).x + 12), (GeoMap_point(map, 4, 2).y + 4)), undefined, SeqColor_point(), 16, true);
if ((!empty)) {
let tip = GeoMap_point(map, x, y);
Ctx_seqLabel(context, "b", rt.point((tip.x + ((x < 0) ? (-12) : 12)), (tip.y + ((y < 0) ? 4 : (-4)))), undefined, rt.color.ink, 16, true);
}
}));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = GeoRow("a · b", ("" + ("4 · ") + geoFactor(x) + (" + 2 · ") + geoFactor(y) + (" = ") + rt.seqNumber(product, 0)), tint);
let $__builder1 = GeoRow(rt.text("Winkel", "Angle"), (empty ? "–" : GeoAngleVisual_angle(self, x, y, product)));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("b nach rechts", "b to the right"), rt.seqNumber(x, 0), rt.binding(self, "b1"), new rt.Range((-4), 4, true));
let $__builder3 = SeqSlider(rt.text("b nach oben", "b up"), rt.seqNumber(y, 0), rt.binding(self, "b2"), new rt.Range((-4), 4, true));
let $__builder4 = SeqStatus((square ? SeqStatus_Mood.good : ((product < 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), GeoAngleVisual_status(self, empty, square, product));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "success", square, ((_u, now) => now));
return $__builder0$3;
}
export function GeoAngleVisual_angle(self, x, y, product) {
if ((product === 0)) {
return "90°";
}
let cosine = (product / Math.sqrt((20 * ((x * x) + (y * y)))));
if (((4 * y) === (2 * x))) {
return ((product > 0) ? "0°" : "180°");
}
if ((((2 * product) * product) === (20 * ((x * x) + (y * y))))) {
return ((product > 0) ? "45°" : "135°");
}
return (("≈ " + rt.seqNumber(((Math.acos(Math.max((-1), Math.min(1, cosine))) * 180) / Math.PI), 0)) + "°");
}
export function GeoAngleVisual_status(self, empty, square, product) {
if (empty) {
return rt.text("Dieser Pfeil hat die Länge 0. Er zeigt nirgendwohin, also gibt es keinen Winkel.", "This arrow has length 0. It points nowhere, so there is no angle.");
}
if (square) {
return rt.text("Skalarprodukt 0, also ein rechter Winkel. Alle passenden Pfeile liegen auf der grünen Linie.", "Dot product 0, so a right angle. All matching arrows lie on the green line.");
}
if ((product < 0)) {
return rt.text("Negativ: Der Winkel ist größer als 90°. b zeigt eher in die Gegenrichtung.", "Negative: the angle is larger than 90°. b points rather the opposite way.");
}
return rt.text("Positiv: Der Winkel ist kleiner als 90°. b zeigt eher in dieselbe Richtung wie a.", "Positive: the angle is smaller than 90°. b points rather the same way as a.");
}
export const GeoCrossVisual = rt.struct("GeoCrossVisual", 'view', [{ n: "shift", w: 'State', d: () => 1.0 }, { n: "height", w: 'State', d: () => 2.0 }], { body: (self) => GeoCrossVisual_body(self) });
export function GeoCrossVisual_body(self) {
let k = self.shift; let h = self.height;
let entry = (4 * h);
let area = Math.abs(entry);
let length = Math.sqrt(((k * k) + (h * h)));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(196, rt.text(("" + ("Parallelogramm mit Grundseite 4 und Höhe ") + rt.seqNumber(Math.abs(h), 0) + (". Fläche ") + rt.seqNumber(area, 0) + "."), ("" + ("Parallelogram with base 4 and height ") + rt.seqNumber(Math.abs(h), 0) + (". Area ") + rt.seqNumber(area, 0) + ".")), ((context, size) => {
let map = GeoMap(new rt.Range((-3.6), 7.6, true), new rt.Range((-3.6), 3.6, true), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size));
GeoMap_grid(map, context, [...rt.iter(new rt.Range((-3), 7, true))], [...rt.iter(new rt.Range((-3), 3, true))], false);
let origin = GeoMap_point(map, 0, 0); let a = GeoMap_point(map, 4, 0); let b = GeoMap_point(map, k, h);
if (!rt.eq(h, 0)) {
let shape = rt.paths.empty();
(shape = rt.paths.move(shape, origin));
(shape = rt.paths.line(shape, a));
(shape = rt.paths.line(shape, GeoMap_point(map, (4 + k), h)));
(shape = rt.paths.line(shape, b));
(shape = rt.paths.close(shape));
rt.ctx.fill(context, shape, rt.alpha(SeqColor_good(), 0.25));
rt.ctx.stroke(context, shape, SeqColor_good(), 1.5);
Ctx_seqLine(context, GeoMap_point(map, k, 0), b, rt.color.secondary, 1.5, true);
let middle = GeoMap_point(map, (2 + (k / 2)), (h / 2));
Ctx_seqLabel(context, rt.seqNumber(area, 0), middle, undefined, rt.color.ink, 17, true);
}
Ctx_geoArrow(context, origin, a, SeqColor_point());
Ctx_geoArrow(context, origin, b, rt.color.ink, 6);
Ctx_geoArrow(context, origin, b, SeqColor_marker());
Ctx_seqLabel(context, "a", rt.point((a.x + 11), (a.y + ((h < 0) ? (-9) : 10))), undefined, SeqColor_point(), 16, true);
if ((!rt.eq(k, 0) || !rt.eq(h, 0))) {
let away = ((h === 0) ? 17 : (((k > 0) && (Math.abs(h) < k)) ? 14 : 6));
let below = ((h < 0) ? away : (-away));
Ctx_seqLabel(context, "b", rt.point((b.x - 13), (b.y + below)), undefined, rt.color.ink, 16, true);
}
}));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = GeoRow(rt.text("Länge von b", "Length of b"), (((length === rt.round(length)) ? "" : "≈ ") + rt.seqNumber(length, 1)));
let $__builder1 = GeoRow(rt.text("Fläche", "Area"), ("" + ("4 · ") + rt.seqNumber(Math.abs(h), 0) + (" = ") + rt.seqNumber(area, 0)), SeqColor_good());
let $__builder2 = GeoRow("a × b", ("" + "(0, 0, " + rt.seqNumber(entry, 0) + (")")), SeqColor_point());
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("b zur Seite", "b sideways"), rt.seqNumber(k, 0), rt.binding(self, "shift"), new rt.Range((-3), 3, true));
let $__builder3 = SeqSlider(rt.text("b nach oben", "b up"), rt.seqNumber(h, 0), rt.binding(self, "height"), new rt.Range((-3), 3, true));
let $__builder4 = SeqStatus(((h === 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), GeoCrossVisual_status(self, h));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "light", entry);
return $__builder0$3;
}
export function GeoCrossVisual_status(self, h) {
if ((h === 0)) {
return rt.text("Beide Pfeile liegen auf einer Linie. Keine Fläche, und im Kreuzprodukt steht dreimal 0.", "Both arrows lie on one line. No area, and all three entries of the cross product are 0.");
}
if ((h < 0)) {
return rt.text("Die Fläche zählt positiv, im Kreuzprodukt steht jetzt ein Minus. Es zeigt in den Tisch hinein.", "The area counts as positive, but the cross product now has a minus. It points into the table.");
}
return rt.text("Die Fläche hängt nur an der Höhe von b. Das Kreuzprodukt zeigt aus dem Tisch heraus, zu dir.", "The area depends only on the height of b. The cross product points out of the table, towards you.");
}
export const GeoMeetVisual = rt.struct("GeoMeetVisual", 'view', [{ n: "clocks", w: 'State', d: () => 0 }, { n: "timeA", w: 'State', d: () => 0.0 }, { n: "timeB", w: 'State', d: () => 0.0 }], { body: (self) => GeoMeetVisual_body(self) });
export function GeoMeetVisual_body(self) {
let single = (self.clocks === 1);
let t = self.timeA;
let s = (single ? self.timeA : self.timeB);
let a = GeoFlight_a(t); let b = GeoFlight_b(s);
let gap = GeoFlight_distance(a, b);
let meet = (gap === 0);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("zwei Uhren", "two clocks"), rt.text("eine Uhr", "one clock")], rt.binding(self, "clocks"));
let $__builder1 = SeqPlot(262, rt.text(("" + ("A ist in ") + geoTuple(a) + (", B in ") + geoTuple(b) + (". Der Abstand ist ") + rt.seqNumber(gap, 1) + (" Kilometer.")), ("" + ("A is at ") + geoTuple(a) + (", B at ") + geoTuple(b) + (". The distance is ") + rt.seqNumber(gap, 1) + (" kilometres."))), ((context, size) => {
let column = 74;
let map = GeoMap(new rt.Range((-2), 46, true), new rt.Range((-11), 37, true), rt.rect(0, 0, (size.width - column), size.height));
GeoMap_grid(map, context, [0, 10, 20, 30, 40], [(-10), 0, 10, 20, 30], false);
Ctx_seqLine(context, GeoMap_point(map, 0, 0), GeoMap_point(map, 44, 22), rt.alpha(SeqColor_point(), 0.45));
Ctx_seqLine(context, GeoMap_point(map, 40, 32), GeoMap_point(map, 19, (-10)), rt.alpha(rt.color.secondary, 0.6));
let pa = GeoMap_point(map, rt.seq.at(a, 0), rt.seq.at(a, 1)); let pb = GeoMap_point(map, rt.seq.at(b, 0), rt.seq.at(b, 1));
if ((!meet)) {
Ctx_seqLine(context, pa, pb, SeqColor_bad(), 2, true);
}
Ctx_geoPlane(context, pb, SeqColor_marker());
Ctx_geoPlane(context, pa, SeqColor_point());
Ctx_seqLabel(context, "A", rt.point(Math.max((pa.x - 8), 13), (pa.y - 21)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "B", rt.point((pb.x + 17), (pb.y + 7)), undefined, rt.color.ink, 15, true);
if (meet) {
Ctx_seqDot(context, pa, SeqColor_good(), 7, true);
}
let x = (size.width - 34);
function level(height) {
return ((size.height - 16) - ((size.height - 54) * ((height - 2) / 9)));
}
Ctx_seqLabel(context, rt.text("Höhe", "Height"), rt.point(x, 13));
Ctx_seqLine(context, rt.point(x, level(2)), rt.point(x, level(11)), rt.color.tertiary, 1.5);
$L1: for (const tick of rt.iter([3, 5, 7, 9, 11])) {

let y = level(tick);
Ctx_seqLine(context, rt.point((x - 4), y), rt.point((x + 4), y), rt.color.tertiary, 1.5);
Ctx_seqLabel(context, ("" + rt.int(tick)), rt.point((x + 20), y));
}
Ctx_geoPlane(context, rt.point(x, level(rt.seq.at(b, 2))), SeqColor_marker());
Ctx_geoPlane(context, rt.point(x, level(rt.seq.at(a, 2))), (meet ? SeqColor_good() : SeqColor_point()));
}));
let $__builder2$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = GeoRow("A", geoTuple(a), SeqColor_point());
let $__builder1$2 = GeoRow("B", geoTuple(b));
let $__builder2 = GeoRow(rt.text("Abstand", "Distance"), ((((gap === rt.round(gap)) ? "" : "≈ ") + rt.seqNumber(gap, 1)) + " km"), (meet ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3;
if (single) {
let $__builder4 = SeqSlider(rt.text("Zeit für beide", "Time for both"), ("t = " + rt.seqNumber(t, 1)), rt.binding(self, "timeA"), new rt.Range(0, 5, true), 0.5);
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqSlider(rt.text("Uhr von A", "Clock of A"), ("t = " + rt.seqNumber(t, 1)), rt.binding(self, "timeA"), new rt.Range(0, 5, true), 0.5);
let $__builder7 = SeqSlider(rt.text("Uhr von B", "Clock of B"), ("s = " + rt.seqNumber(s, 1)), rt.binding(self, "timeB"), new rt.Range(0, 5, true), 0.5);
let $__builder8 = rt.v.block($__builder6, $__builder7);
$__builder3 = rt.v.either(1, $__builder8);
}
let $__builder9 = SeqStatus(((meet || (single && (t === 3))) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), GeoMeetVisual_status(self, single, t, meet));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder9);
})), "success", meet, ((_u, now) => now));
return $__builder0$3;
}
export function GeoMeetVisual_status(self, single, t, meet) {
if (meet) {
return rt.text("Derselbe Ort, dieselbe Höhe. Die Bahnen kreuzen sich. Aber schau auf die Uhren: 4 Minuten und 2 Minuten.", "Same place, same height. The paths cross. But look at the clocks: 4 minutes and 2 minutes.");
}
if (single) {
if ((t === 3)) {
return rt.text("6 km. Näher kommen sie sich bei keiner Einstellung.", "6 km. They do not get closer for any setting.");
}
return ((t < 3) ? rt.text("B ist immer 2 km höher als A. Schiebe weiter: Wird der Abstand kleiner?", "B is always 2 km higher than A. Keep going: does the distance shrink?") : rt.text("Jetzt entfernen sie sich wieder voneinander. Wann war der Abstand am kleinsten?", "Now they are moving apart again. When was the distance smallest?"));
}
return rt.text("Stelle beide Uhren so, dass A und B am selben Ort und gleich hoch sind.", "Set both clocks so that A and B are at the same place and height.");
}
export const GeoPlaneVisual = rt.struct("GeoPlaneVisual", 'view', [{ n: "r", w: 'State', d: () => 0.0 }, { n: "s", w: 'State', d: () => 0.0 }, { n: "lift", w: 'State', d: () => 0.0 }], { body: (self) => GeoPlaneVisual_body(self) });
export function GeoPlaneVisual_project(r, s, h, size) {
let u = ((2.236 * r) - (0.447 * s));
let v = (1.342 * s);
let across = ((0.940 * u) - (0.342 * v));
let back = ((0.342 * u) + (0.940 * v));
let unit = 34.0;
let px = (across * unit);
let py = (((back * 0.5) + (h * 2.598)) * unit);
return rt.point(((size.width * 0.36) + px), ((size.height - 102) - py));
}
export function GeoPlaneVisual_body(self) {
let a = self.r; let b = self.s; let h = self.lift;
let x = ((1 + (2 * a)) + h);
let y = (((1 - a) + b) + (2 * h));
let z = ((3 - b) + (2 * h));
let value = ((x + (2 * y)) + (2 * z));
let onPlane = (h === 0);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(280, rt.text(("" + ("Punkt P ") + geoTuple([x, y, z]) + (". Die Zahl x plus 2y plus 2z ist ") + rt.seqNumber(value, 1) + "."), ("" + ("Point P ") + geoTuple([x, y, z]) + (". The number x plus 2y plus 2z is ") + rt.seqNumber(value, 1) + ".")), ((context, size) => {
function at(r, s, h$2) {
return GeoPlaneVisual_project(r, s, h$2, size);
}
let foot = at(a, b, 0); let top = at(a, b, h);
if ((h < 0)) {
Ctx_seqLine(context, foot, top, SeqColor_bad(), 2, true);
Ctx_geoPlane(context, top, SeqColor_bad());
}
let tile = rt.paths.empty();
(tile = rt.paths.move(tile, at((-0.25), (-0.25), 0)));
(tile = rt.paths.line(tile, at(2.25, (-0.25), 0)));
(tile = rt.paths.line(tile, at(2.25, 2.25, 0)));
(tile = rt.paths.line(tile, at((-0.25), 2.25, 0)));
(tile = rt.paths.close(tile));
rt.ctx.fill(context, tile, rt.alpha(SeqColor_good(), 0.2));
rt.ctx.stroke(context, tile, SeqColor_good(), 1.5);
$L1: for (const step of rt.iter([0.0, 0.5, 1, 1.5, 2])) {

Ctx_seqLine(context, at(step, 0, 0), at(step, 2, 0), rt.alpha(rt.color.secondary, 0.3), 1);
Ctx_seqLine(context, at(0, step, 0), at(2, step, 0), rt.alpha(rt.color.secondary, 0.3), 1);
}
Ctx_geoArrow(context, at(0, 0, 0), at(1, 0, 0), SeqColor_point(), 3);
Ctx_geoArrow(context, at(0, 0, 0), at(0, 1, 0), SeqColor_point(), 3);
Ctx_geoArrow(context, at(0, 0, 0), at(0, 0, 0.85), rt.color.secondary, 3);
Ctx_seqLabel(context, "n", rt.point((at(0, 0, 0.85).x + 13), (at(0, 0, 0.85).y + 6)), undefined, rt.color.ink, 16, true);
Ctx_seqLabel(context, "A", rt.point((at(0, 0, 0).x - 11), (at(0, 0, 0).y + 21)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "B", rt.point((at(1, 0, 0).x + 13), (at(1, 0, 0).y + 20)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "C", rt.point((at(0, 1, 0).x - 13), (at(0, 1, 0).y - 5)), undefined, SeqColor_point(), 15, true);
if ((h > 0)) {
Ctx_seqLine(context, foot, top, SeqColor_bad(), 2, true);
}
if ((h >= 0)) {
Ctx_geoPlane(context, top, (onPlane ? SeqColor_marker() : SeqColor_bad()));
}
Ctx_seqLabel(context, "P", rt.point((top.x + ((h < 0) ? 17 : 15)), (top.y + ((h < 0) ? 8 : (-17)))), undefined, rt.color.ink, 15, true);
}));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = GeoRow("P", geoTuple([x, y, z]));
let $__builder1 = GeoRow("x + 2y + 2z", ("" + rt.seqNumber(x, 1) + (" + 2 · ") + geoFactor(y) + (" + 2 · ") + geoFactor(z) + (" = ") + rt.seqNumber(value, 1)), (onPlane ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Richtung AB", "Direction AB"), ("r = " + rt.seqNumber(a, 1)), rt.binding(self, "r"), new rt.Range(0, 2, true), 0.5);
let $__builder3 = SeqSlider(rt.text("Richtung AC", "Direction AC"), ("s = " + rt.seqNumber(b, 1)), rt.binding(self, "s"), new rt.Range(0, 2, true), 0.5);
let $__builder4 = SeqSlider(rt.text("Vom Hang weg, entlang n", "Away from the slope, along n"), rt.seqNumber(h, 1), rt.binding(self, "lift"), new rt.Range((-1), 1, true), 0.5);
let $__builder5 = SeqStatus((onPlane ? (((a === 0) && (b === 0)) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good) : SeqStatus_Mood.bad), GeoPlaneVisual_status(self, a, b, h));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4, $__builder5);
})), "medium", onPlane);
return $__builder0$3;
}
export function GeoPlaneVisual_status(self, a, b, h) {
if ((h > 0)) {
return rt.text("P schwebt über dem Hang. Die Zahl ist größer als 9.", "P hovers above the slope. The number is larger than 9.");
}
if ((h < 0)) {
return rt.text("P steckt im Berg. Die Zahl ist kleiner als 9.", "P is inside the mountain. The number is smaller than 9.");
}
if (((a === 0) && (b === 0))) {
return rt.text("P steht auf A. Bewege ihn mit den ersten beiden Reglern über den Hang.", "P is on A. Move it across the slope with the first two sliders.");
}
return rt.text("Die Koordinaten haben sich geändert, die Zahl ist immer noch 9.", "The coordinates have changed, the number is still 9.");
}
export const GeoDropVisual = rt.struct("GeoDropVisual", 'view', [{ n: "t", w: 'State', d: () => 0.0 }], { body: (self) => GeoDropVisual_body(self) });
export function GeoDropVisual_body(self) {
let now = self.t;
let fx = (2 * now); let fy = (1 + now);
let wx = (fx - 3); let wy = (fy - 5);
let length = Math.sqrt(((wx * wx) + (wy * wy)));
let product = ((2 * wx) + wy);
let best = (product === 0);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(226, rt.text(("" + ("Weg von P 3, 5 nach F ") + geoTuple([fx, fy]) + (". Länge ") + rt.seqNumber(length, 2) + (", Skalarprodukt ") + rt.seqNumber(product, 1) + "."), ("" + ("Path from P 3, 5 to F ") + geoTuple([fx, fy]) + (". Length ") + rt.seqNumber(length, 2) + (", dot product ") + rt.seqNumber(product, 1) + ".")), ((context, size) => {
let map = GeoMap(new rt.Range((-0.8), 9.2, true), new rt.Range((-0.3), 6.4, true), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size));
GeoMap_grid(map, context, [...rt.iter(new rt.Range(0, 9, true))], [...rt.iter(new rt.Range(0, 6, true))], false);
Ctx_seqLine(context, GeoMap_point(map, (-0.8), 0.6), GeoMap_point(map, 9.2, 5.6), SeqColor_point(), 4);
Ctx_seqLabel(context, "g", rt.point(GeoMap_point(map, 8.8, 5.4).x, (GeoMap_point(map, 8.8, 5.4).y + 18)), undefined, SeqColor_point(), 16, true);
let p = GeoMap_point(map, 3, 5); let f = GeoMap_point(map, fx, fy);
Ctx_seqLine(context, p, f, (best ? SeqColor_good() : SeqColor_bad()), 3);
if (best) {
Ctx_geoRightAngle(context, f, p, GeoMap_point(map, 8, 5), SeqColor_good());
}
Ctx_geoPlane(context, p, SeqColor_good());
Ctx_geoPlane(context, f, SeqColor_marker());
Ctx_seqLabel(context, "P", rt.point((p.x - 15), (p.y - 8)), undefined, rt.color.ink, 16, true);
Ctx_seqLabel(context, "F", rt.point((f.x + 8), (f.y + 18)), undefined, rt.color.ink, 16, true);
}));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = GeoRow(rt.text("Weg von P nach F", "Path from P to F"), geoTuple([wx, wy]));
let $__builder1 = GeoRow(rt.text("Länge", "Length"), (((length === rt.round(length)) ? "" : "≈ ") + rt.seqNumber(length, 2)), (best ? SeqColor_good() : rt.color.ink));
let $__builder2 = GeoRow(rt.text("Skalarprodukt mit u", "Dot product with u"), rt.seqNumber(product, 1), (best ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("F auf der Straße", "F on the road"), ("t = " + rt.seqNumber(now, 1)), rt.binding(self, "t"), new rt.Range(0, 4, true), 0.5);
let $__builder3 = SeqStatus((best ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), GeoDropVisual_status(self, product));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "success", best, ((_u, now$2) => now$2));
return $__builder0$3;
}
export function GeoDropVisual_status(self, product) {
if ((product === 0)) {
return rt.text("Kürzer geht es nicht. Der Weg trifft die Straße im rechten Winkel, das Skalarprodukt ist 0.", "It cannot get shorter. The path meets the road at a right angle, the dot product is 0.");
}
return ((product < 0) ? rt.text("Negativ: Du läufst zu weit nach links. Schiebe F weiter die Straße entlang.", "Negative: you are aiming too far left. Move F further along the road.") : rt.text("Positiv: Du bist schon zu weit. Der Weg wird wieder länger.", "Positive: you have gone too far. The path is getting longer again."));
}
