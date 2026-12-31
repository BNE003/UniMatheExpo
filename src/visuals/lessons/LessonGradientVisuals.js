// Erzeugt mit `npm run port-visuals` aus LessonGradientVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const GradSheet = rt.struct("GradSheet", 'plain', [{ n: "origin" }, { n: "unit" }]);
export function GradSheet_point(self, x, y) {
return rt.point((self.origin.x + (self.unit * x)), (self.origin.y - (self.unit * y)));
}
export function Ctx_gradArrow(self, a, b, color, width = 3) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 3))) {
return;
}
let ux = (dx / length); let uy = (dy / length);
let head = Math.min(11, (length * 0.6));
let base = rt.point((b.x - (ux * head)), (b.y - (uy * head)));
Ctx_seqLine(self, a, base, color, width);
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, b));
(tip = rt.paths.line(tip, rt.point((base.x - ((uy * head) * 0.55)), (base.y + ((ux * head) * 0.55)))));
(tip = rt.paths.line(tip, rt.point((base.x + ((uy * head) * 0.55)), (base.y - ((ux * head) * 0.55)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export function Ctx_gradCurve(self, scale, a, b, color, width = 3, dashed = false, f) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, 180, true), ((i) => {
let x = (a + (((b - a) * i) / 180));
return SeqScale_point(scale, x, f(x));
}))));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [6, 6] : [])));
}
export function Ctx_gradOval(self, sheet, c, color, width = 1.3) {
let a = (sheet.unit * Math.sqrt(c)); let b = (sheet.unit * Math.sqrt((c / 2)));
rt.ctx.stroke(self, rt.paths.ellipse(rt.paths.empty(), rt.rect((sheet.origin.x - a), (sheet.origin.y - b), (2 * a), (2 * b))), color, width);
}
export function Ctx_gradHut(self, p) {
let hut = rt.paths.empty();
(hut = rt.paths.lines(hut, [rt.point((p.x - 7), (p.y + 6)), rt.point((p.x - 7), (p.y - 1)), rt.point(p.x, (p.y - 8)), rt.point((p.x + 7), (p.y - 1)), rt.point((p.x + 7), (p.y + 6))]));
(hut = rt.paths.close(hut));
rt.ctx.fill(self, hut, SeqColor_good());
}
export const GradReadout = rt.struct("GradReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => GradReadout_body(self) });
export function GradReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(20, "display")), self.color)), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function gradSigned(value, digits = 1) {
let text = rt.seqNumber(value, digits, true);
let zero = rt.seqNumber(0, digits, true);
if (((text === zero) || (text === ("−" + zero)))) {
return zero;
}
return ((value > 0) ? ("+" + text) : text);
}
export function gradCompass(degrees) {
let names = [rt.text("Osten", "East"), rt.text("Nordosten", "Northeast"), rt.text("Norden", "North"), rt.text("Nordwesten", "Northwest"), rt.text("Westen", "West"), rt.text("Südwesten", "Southwest"), rt.text("Süden", "South"), rt.text("Südosten", "Southeast")];
return rt.seq.at(names, (Math.trunc(rt.round((degrees / 45))) % 8));
}
export const GradFogVisual = rt.struct("GradFogVisual", 'view', [{ n: "angle", w: 'State', d: () => 0.0 }, { n: "seen", w: 'State', d: () => rt.set([0]) }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => GradFogVisual_body(self) });
export function GradFogVisual_slope(degrees) {
let t = ((degrees * Math.PI) / 180);
return ((6 * Math.cos(t)) + (8 * Math.sin(t)));
}
export function GradFogVisual_kind(slope) {
return ((slope > 9.99) ? 0 : ((slope < (-9.99)) ? 1 : ((Math.abs(slope) < 0.36) ? 2 : null)));
}
export function GradFogVisual_turn(self, value) {
let low = Math.trunc((Math.min(self.angle, value) / 4)); let high = Math.trunc((Math.max(self.angle, value) / 4));
if (((high - low) < 12)) {
$L1: for (const k of rt.iter(new rt.Range(low, high, true))) {

(($t2) => (self.seen = $t2[0], $t2[1]))(rt.sets.insert(self.seen, ((k * 4) % 360)));
}
}
(($t3) => (self.seen = $t3[0], $t3[1]))(rt.sets.insert(self.seen, ((Math.trunc((value / 4)) * 4) % 360)));
self.angle = value;
{ let $c4, kind; if (($c4 = GradFogVisual_kind(GradFogVisual_slope(value)), true) && $c4 != null && (kind = $c4, true)) {
(($t5) => (self.found = $t5[0], $t5[1]))(rt.sets.insert(self.found, kind));
} }
}
export function GradFogVisual_body(self) {
let slope = GradFogVisual_slope(self.angle); let kind = GradFogVisual_kind(slope);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(226, rt.text(("" + ("Kompass im Nebel, Blick nach ") + gradCompass(self.angle) + (", Steigung ") + gradSigned(slope) + (" Meter auf 100 Meter")), ("" + ("Compass in the fog, facing ") + gradCompass(self.angle) + (", slope ") + gradSigned(slope) + (" metres per 100 metres"))), ((context, size) => {
let center = rt.point(100, 113); let radius = 58;
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size)), rt.alpha(rt.color.tertiary, 0.2));
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - radius), (center.y - radius), (2 * radius), (2 * radius))), rt.color.card);
$L1: for (const degrees of rt.iter(self.seen)) {

let s = GradFogVisual_slope(degrees); let t = ((degrees * Math.PI) / 180);
let inner = radius; let outer = (inner + (s * 1.9));
let a = rt.point((center.x + (inner * Math.cos(t))), (center.y - (inner * Math.sin(t))));
let b = rt.point((center.x + (outer * Math.cos(t))), (center.y - (outer * Math.sin(t))));
Ctx_seqLine(context, a, b, ((s > 0) ? SeqColor_point() : SeqColor_bad()), 2.6);
}
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - radius), (center.y - radius), (2 * radius), (2 * radius))), rt.color.tertiary, 1.5);
$L3: for (const $i2 of rt.iter([[rt.text("O", "E"), 1.0, 0.0], ["N", 0, (-1)], ["W", (-1), 0], ["S", 0, 1]])) {
if (!(true)) continue; let text = $i2[0]; let dx = $i2[1]; let dy = $i2[2];
Ctx_seqLabel(context, text, rt.point((center.x + (89 * dx)), (center.y + (91 * dy))), undefined, rt.color.ink, 13, true);
}
let t$2 = ((self.angle * Math.PI) / 180);
Ctx_gradArrow(context, center, rt.point((center.x + (50 * Math.cos(t$2))), (center.y - (50 * Math.sin(t$2)))), SeqColor_marker(), 5);
Ctx_seqDot(context, center, rt.color.ink, 5);
let foot = rt.point(258, 124); let tilt = (((slope * 2.6) * Math.PI) / 180);
let ahead = rt.point((foot.x + (54 * Math.cos(tilt))), (foot.y - (54 * Math.sin(tilt)))); let behind = rt.point((foot.x - (54 * Math.cos(tilt))), (foot.y + (54 * Math.sin(tilt))));
let line = (rt.eq(kind, null) ? SeqColor_point() : SeqColor_good());
Ctx_seqLine(context, behind, ahead, line, 5);
Ctx_seqLine(context, rt.point(foot.x, (foot.y - 3)), rt.point(foot.x, (foot.y - 27)), rt.color.ink, 5);
Ctx_seqDot(context, rt.point(foot.x, (foot.y - 37)), rt.color.ink, 6.5);
Ctx_seqLabel(context, rt.text("Dein Schritt", "Your step"), rt.point(foot.x, 24), undefined, undefined, 12);
Ctx_seqLabel(context, (gradSigned(slope) + " m"), rt.point(foot.x, 184), undefined, rt.color.ink, 17, true);
Ctx_seqLabel(context, rt.text("auf 100 m Weg", "per 100 m of path"), rt.point(foot.x, 203), undefined, undefined, 11);
}));
let $__builder1$2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$2 = GradFogVisual_badge(self, 0, rt.text("steil hinauf", "steepest up"));
let $__builder1 = GradFogVisual_badge(self, 1, rt.text("steil hinunter", "steepest down"));
let $__builder2 = GradFogVisual_badge(self, 2, rt.text("eben", "level"));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Blickrichtung", "Facing"), (("" + rt.int(Math.trunc(self.angle)) + ("°, ")) + gradCompass(self.angle)), ({ get: (() => self.angle), set: (($0) => GradFogVisual_turn(self, $0)) }), new rt.Range(0, 360, true));
let $__builder3 = SeqStatus((((rt.seq.count(self.found) === 3) || !rt.eq(kind, null)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), GradFogVisual_status(self, kind, slope));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "success", rt.seq.count(self.found));
return $__builder0$3;
}
export function GradFogVisual_badge(self, index, title) {
let done = rt.seq.contains(self.found, index);
return rt.v.a11yTraits(rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.pad(rt.v.color(rt.v.hstack(undefined, 4, (() => {
let $__builder0 = rt.v.font(rt.v.icon((done ? "checkmark.circle.fill" : "circle")), rt.systemFont(12, "bold"));
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(title), rt.appFont(12, "semibold")), 1), 0.8);
return rt.v.block($__builder0, $__builder1);
})), (done ? rt.color.success : rt.color.secondary)), "horizontal", 8), "vertical", 6), rt.v.fill(rt.v.capsule(), (done ? rt.alpha(rt.color.success, 0.12) : rt.color.background))), "combine"), (done ? "selected" : []));
}
export function GradFogVisual_status(self, kind, slope) {
if ((rt.seq.count(self.found) === 3)) {
return rt.text("Alle drei gefunden: am steilsten hinauf bei etwa 53°, hinunter bei etwa 233°, eben bei etwa 143° und 323°. Vergleiche die Abstände.", "All three found: steepest up at about 53°, down at about 233°, level at about 143° and 323°. Compare the distances.");
}
$W2: { const $s1 = kind;
if (rt.eq(0, $s1)) {
return rt.text("Steiler hinauf geht es nirgends. Merke dir die Gradzahl.", "Nowhere is it steeper uphill. Remember this angle.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Steiler hinunter geht es nirgends. Merke dir die Gradzahl.", "Nowhere is it steeper downhill. Remember this angle.");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Hier bleibst du auf gleicher Höhe. Merke dir die Gradzahl.", "Here you stay at the same height. Remember this angle.");
break $W2; }
{
return ((slope > 0) ? rt.text("Es geht hinauf. Dreh dich weiter: Die Striche am Kreis merken sich, wie steil es war.", "It goes uphill. Keep turning: the marks on the circle remember how steep it was.") : rt.text("Es geht hinunter. Geht es noch steiler?", "It goes downhill. Can it get steeper?"));
break $W2; }
}
}
export const GradCutVisual = rt.struct("GradCutVisual", 'view', [{ n: "choice", w: 'State', d: () => 2 }, { n: "step", w: 'State', d: () => 2.0 }], { body: (self) => GradCutVisual_body(self) });
export const GradCutVisual_Way = rt.struct("GradCutVisual_Way", 'plain', [{ n: "title" }, { n: "x" }, { n: "y" }, { n: "slope" }, { n: "bend" }]);
export function GradCutVisual_ways(self) {
return [GradCutVisual_Way(rt.text("Osten", "East"), 1, 0, 6, 1), GradCutVisual_Way(rt.text("Norden", "North"), 0, 1, 8, 2), GradCutVisual_Way("\\((0{,}8;\\ 0{,}6)\\)", 0.8, 0.6, 9.6, 1.36)];
}
export function GradCutVisual_body(self) {
let way = rt.seq.at(GradCutVisual_ways(self), self.choice);
let mean = (way.slope + (way.bend * self.step));
let isClose = (self.step < 0.15);
let $__builder0$3 = SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(GradCutVisual_ways(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = rt.v.frame(SeqPlot(200, rt.text("Karte mit deinem Weg von P aus", "Map with your path from P"), ((context, size) => {
let sheet = GradSheet(rt.point(15, 160), 19);
$L2: for (const c of rt.iter(rt.seq.stride(4.0, 60, 6.5, true))) {

Ctx_gradOval(context, sheet, c, rt.alpha(SeqColor_point(), 0.35));
}
Ctx_gradHut(context, sheet.origin);
let p = GradSheet_point(sheet, 3, 2);
Ctx_seqLine(context, p, GradSheet_point(sheet, (3 + (2.2 * way.x)), (2 + (2.2 * way.y))), rt.color.tertiary, 1.5, true);
let q = GradSheet_point(sheet, (3 + (self.step * way.x)), (2 + (self.step * way.y)));
Ctx_seqLine(context, p, q, SeqColor_marker(), 4);
Ctx_seqDot(context, q, SeqColor_marker(), 4.5);
Ctx_seqDot(context, p, rt.color.ink, 5);
Ctx_seqLabel(context, "P", rt.point((p.x - 10), (p.y + 11)), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(context, rt.text("Karte", "Map"), rt.point(8, 12), rt.unit.leading);
})), 118);
let $__builder1 = SeqPlot(200, rt.text(("" + ("Höhenprofil des Weges, mittlere Steigung ") + rt.seqNumber(mean, 2)), ("" + ("Height profile of the path, mean slope ") + rt.seqNumber(mean, 2))), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range((-0.4), 2.15, true), new rt.Range(509, 546, true), size$2);
Ctx_seqAxes(context$2, scale, [0, 1, 2], [510, 520, 530, 540], 0);
let height = (($0$2) => ((517 + (way.slope * $0$2)) + ((way.bend * $0$2) * $0$2)));
Ctx_gradCurve(context$2, scale, (-0.4), 2.1, SeqColor_point(), undefined, undefined, height);
let last = Math.min(2.1, ((545 - 517) / mean));
Ctx_seqLine(context$2, SeqScale_point(scale, (-0.4), (517 - (0.4 * mean))), SeqScale_point(scale, last, (517 + (last * mean))), (isClose ? SeqColor_good() : SeqColor_bad()), 2.2);
Ctx_seqDot(context$2, SeqScale_point(scale, self.step, height(self.step)), SeqColor_marker(), 5.5);
Ctx_seqDot(context$2, SeqScale_point(scale, 0, 517), rt.color.ink, 5);
Ctx_seqLabel(context$2, "P", rt.point((SeqScale_x_2(scale, 0) + 9), (SeqScale_y_2(scale, 517) + 12)), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(context$2, rt.text("Höhe in m", "Height in m"), rt.point(8, 9), rt.unit.leading);
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = GradReadout(rt.text("Mittlere Steigung", "Mean slope"), rt.seqNumber(mean, 3), (isClose ? SeqColor_good() : rt.color.ink));
let $__builder3 = SeqSlider(rt.text("Schritt t", "Step t"), ("t = " + rt.seqNumber(self.step, 1, true)), rt.binding(self, "step"), new rt.Range(0.1, 2, true), 0.1);
let $__builder4 = SeqStatus((isClose ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isClose ? rt.text(("" + ("Die Gerade berührt die Kurve fast nur noch in P. Für t → 0 wird die Steigung genau ") + rt.seqNumber(way.slope, 1) + "."), ("" + ("The line now almost only touches the curve at P. For t → 0 the slope becomes exactly ") + rt.seqNumber(way.slope, 1) + ".")) : ((self.step > 1.2) ? rt.text("Auf einem langen Weg mischt sich Steiles mit Flachem. Mach den Schritt kürzer.", "On a long path, steep and flat parts get mixed. Make the step shorter.") : rt.text("Die mittlere Steigung sinkt. Welcher Zahl nähert sie sich?", "The mean slope is going down. Which number does it approach?"))));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$3;
}
export const GradWaveVisual = rt.struct("GradWaveVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "angle", w: 'State', d: () => 0.0 }], { body: (self) => GradWaveVisual_body(self) });
export const GradWaveVisual_vectors = rt.lazy(() => [[6, 8], [(-4), 3]]);
export function GradWaveVisual_body(self) {
const $t1 = rt.seq.at(GradWaveVisual_vectors(), self.choice); let gx = $t1[0]; let gy = $t1[1];
let length = Math.sqrt(((gx * gx) + (gy * gy)));
let t = ((self.angle * Math.PI) / 180);
let slope = ((gx * Math.cos(t)) + (gy * Math.sin(t)));
let ratio = (slope / length);
let mood = (((Math.abs(ratio) > 0.999) || (Math.abs(ratio) < 0.03)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\nabla f = (6,\\ 8)\\)", "\\(\\nabla f = (-4,\\ 3)\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(184, rt.text(("" + ("Gradient, Laufrichtung und Schatten der Länge ") + rt.seqNumber(slope, 1)), ("" + ("Gradient, walking direction and shadow of length ") + rt.seqNumber(slope, 1))), ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2)); let unit = 7.6;
function at(x, y) {
return rt.point((center.x + (unit * x)), (center.y - (unit * y)));
}
Ctx_seqLine(context, at(((-16) * Math.cos(t)), ((-16) * Math.sin(t))), at((16 * Math.cos(t)), (16 * Math.sin(t))), rt.alpha(rt.color.tertiary, 0.7), 1.5);
let foot = at((slope * Math.cos(t)), (slope * Math.sin(t)));
Ctx_seqLine(context, at(gx, gy), foot, rt.color.secondary, 1.5, true);
Ctx_seqLine(context, center, foot, ((slope >= 0) ? SeqColor_good() : SeqColor_bad()), 9);
Ctx_gradArrow(context, center, at(gx, gy), SeqColor_point(), 4);
Ctx_gradArrow(context, center, at((4.2 * Math.cos(t)), (4.2 * Math.sin(t))), SeqColor_marker(), 4);
Ctx_seqDot(context, center, rt.color.ink, 4.5);
let side = ((gx > 0) ? 1 : (-1));
Ctx_seqLabel(context, "∇f", rt.point((at(gx, gy).x + (16 * side)), (at(gx, gy).y - 2)), undefined, SeqColor_point(), 15, true);
let away = ((((gy * Math.cos(t)) - (gx * Math.sin(t))) >= 0) ? (-1.7) : 1.7);
Ctx_seqLabel(context, "v", at(((4 * Math.cos(t)) - (away * Math.sin(t))), ((4 * Math.sin(t)) + (away * Math.cos(t)))), undefined, rt.color.ink, 15, true);
}));
let $__builder2 = SeqPlot(150, rt.text("Steigung in Abhängigkeit von der Richtung, eine Kosinuskurve", "Slope depending on the direction, a cosine curve"), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range(0, 360, true), new rt.Range((-11.5), 11.5, true), size$2);
Ctx_seqAxes(context$2, scale, [], [(-10), (-5), 0, 5, 10], 0);
$L2: for (const degrees of rt.iter([0, 90, 180, 270, 360])) {

Ctx_seqLabel(context$2, ("" + rt.int(degrees) + ("°")), rt.point((SeqScale_x_2(scale, degrees) - ((degrees === 360) ? 6 : 0)), (size$2.height - 9)));
}
Ctx_gradCurve(context$2, scale, 0, 360, SeqColor_point(), undefined, undefined, (($0) => ((gx * Math.cos((($0 * Math.PI) / 180))) + (gy * Math.sin((($0 * Math.PI) / 180))))));
Ctx_seqLine(context$2, SeqScale_point(scale, self.angle, 0), SeqScale_point(scale, self.angle, slope), ((slope >= 0) ? SeqColor_good() : SeqColor_bad()), 5);
Ctx_seqDot(context$2, SeqScale_point(scale, self.angle, slope), SeqColor_marker(), 6);
}));
let $__builder3 = GradReadout(rt.text("Steigung ∇f · v", "Slope ∇f · v"), rt.seqNumber(slope, 2, true), ((slope >= 0) ? rt.color.ink : SeqColor_bad()));
let $__builder4 = SeqSlider(rt.text("Laufrichtung", "Direction"), ("" + rt.int(Math.trunc(self.angle)) + ("°")), rt.binding(self, "angle"), new rt.Range(0, 360, true));
let $__builder5 = SeqStatus(mood, ((ratio > 0.999) ? rt.text(("" + ("Der Schatten ist so lang wie der Gradient selbst. Mehr als ") + rt.seqNumber(length, 0) + (" geht nicht.")), ("" + ("The shadow is as long as the gradient itself. More than ") + rt.seqNumber(length, 0) + (" is impossible."))) : ((ratio < (-0.999)) ? rt.text(("" + ("Genau entgegen dem Gradienten: Hier geht es am steilsten hinunter, mit −") + rt.seqNumber(length, 0) + "."), ("" + ("Exactly against the gradient: here it goes down most steeply, with −") + rt.seqNumber(length, 0) + ".")) : ((Math.abs(ratio) < 0.03) ? rt.text("Rechter Winkel: Der Schatten ist verschwunden. In diese Richtung ist es eben.", "Right angle: the shadow has vanished. In this direction it is level.") : ((slope > 0) ? rt.text("Der Schatten liegt vor dir: Es geht hinauf. Wo ist er am längsten?", "The shadow lies ahead of you: it goes uphill. Where is it longest?") : rt.text("Der Schatten liegt hinter dir: Es geht hinunter.", "The shadow lies behind you: it goes downhill."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", rt.eq(mood, SeqStatus_Mood.good));
return $__builder0$2;
}
export const GradMapVisual = rt.struct("GradMapVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => (-2.0) }, { n: "y", w: 'State', d: () => 1.0 }], { body: (self) => GradMapVisual_body(self) });
export function GradMapVisual_gradient(self) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return [(2 * self.x), (4 * self.y)];
break $W2; }
if (rt.eq(1, $s1)) {
return [self.y, self.x];
break $W2; }
{
return [3, (-2)];
break $W2; }
}
}
export function GradMapVisual_body(self) {
const $t1 = GradMapVisual_gradient(self); let gx = $t1[0]; let gy = $t1[1];
let length = Math.sqrt(((gx * gx) + (gy * gy)));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Kessel", "Bowl"), rt.text("Sattel", "Saddle"), rt.text("Schiefe Ebene", "Sloping plane")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Karte mit Höhenlinien, Gradient ") + rt.seqNumber(gx, 1) + (" und ") + rt.seqNumber(gy, 1)), ("" + ("Map with level curves, gradient ") + rt.seqNumber(gx, 1) + (" and ") + rt.seqNumber(gy, 1))), ((context, size) => {
let sheet = GradSheet(rt.point((size.width / 2), (size.height / 2)), 44);
let faint = rt.alpha(SeqColor_point(), 0.45);
GradMapVisual_drawLevels(self, context, sheet, faint);
GradMapVisual_drawLevel(self, context, sheet, [self.x, self.y], SeqColor_good(), 3);
let p = GradSheet_point(sheet, self.x, self.y);
if ((length > 0.01)) {
let ux = (gx / length); let uy = (gy / length);
Ctx_seqLine(context, GradSheet_point(sheet, (self.x + (0.95 * uy)), (self.y - (0.95 * ux))), GradSheet_point(sheet, (self.x - (0.95 * uy)), (self.y + (0.95 * ux))), rt.color.ink, 1.8, true);
let s = 0.2;
let corner = rt.paths.empty();
(corner = rt.paths.lines(corner, [GradSheet_point(sheet, (self.x + (s * uy)), (self.y - (s * ux))), GradSheet_point(sheet, ((self.x + (s * uy)) + (s * ux)), ((self.y - (s * ux)) + (s * uy))), GradSheet_point(sheet, (self.x + (s * ux)), (self.y + (s * uy)))]));
rt.ctx.stroke(context, corner, rt.color.ink, 1.6);
let zoom = rt.seq.at([0.1, 0.25, 0.18], self.choice);
Ctx_seqDot(context, p, SeqColor_marker(), 7);
Ctx_gradArrow(context, p, GradSheet_point(sheet, (self.x + (zoom * gx)), (self.y + (zoom * gy))), SeqColor_point(), 4);
} else {
Ctx_seqDot(context, p, SeqColor_marker(), 7);
}
}));
let $__builder2 = GradReadout("∇f", (((("(" + rt.seqNumber(gx, 1)) + rt.text("; ", ", ")) + rt.seqNumber(gy, 1)) + ")"));
let $__builder3 = GradReadout(rt.text("Länge des Pfeils |∇f|", "Length of the arrow |∇f|"), rt.seqNumber(length, 2));
let $__builder4 = SeqSlider(rt.text("Nach Osten", "East"), ("x = " + rt.seqNumber(self.x, 2)), rt.binding(self, "x"), new rt.Range((-3), 3, true), 0.25);
let $__builder5 = SeqSlider(rt.text("Nach Norden", "North"), ("y = " + rt.seqNumber(self.y, 2)), rt.binding(self, "y"), new rt.Range((-2), 2, true), 0.25);
let $__builder6 = SeqStatus(((length < 0.01) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), GradMapVisual_status(self, length));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
}));
return $__builder0$2;
}
export function GradMapVisual_status(self, length) {
if ((length < 0.01)) {
return rt.text("Hier ist kein Pfeil mehr übrig: ∇f = 0. Der Boden ist in jeder Richtung eben.", "No arrow is left here: ∇f = 0. The ground is level in every direction.");
}
if ((self.choice === 2)) {
return rt.text("Die Linien haben überall denselben Abstand, und der Pfeil ist überall gleich.", "The lines have the same distance everywhere, and the arrow is the same everywhere.");
}
let long$ = ((self.choice === 0) ? 6.0 : 2.5); let short$ = ((self.choice === 0) ? 3.0 : 1.2);
if ((length >= long$)) {
return rt.text("Langer Pfeil, enge Linien: Hier ist es steil. Der Winkel zur grünen Höhenlinie bleibt 90°.", "Long arrow, close lines: it is steep here. The angle to the green level curve stays 90°.");
}
if ((length <= short$)) {
return rt.text("Kurzer Pfeil, weit auseinander liegende Linien: Hier ist es flach.", "Short arrow, lines far apart: it is flat here.");
}
return rt.text("Der Pfeil steht senkrecht auf der grünen Höhenlinie und zeigt zur höheren Seite.", "The arrow is perpendicular to the green level curve and points to the higher side.");
}
export function GradMapVisual_drawLevels(self, context, sheet, color) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
$L3: for (const c of rt.iter(rt.seq.stride(2.0, 28, 2, true))) {

Ctx_gradOval(context, sheet, c, color);
}
break $W2; }
if (rt.eq(1, $s1)) {
$L4: for (const c$2 of rt.iter(rt.seq.stride((-8.0), 8, 1, true))) {

GradMapVisual_hyperbola(self, context, sheet, c$2, color, 1.3);
}
break $W2; }
{
$L5: for (const c$3 of rt.iter(rt.seq.stride((-18.0), 18, 2, true))) {

GradMapVisual_line(self, context, sheet, c$3, color, 1.3);
}
break $W2; }
}
}
export function GradMapVisual_drawLevel(self, context, sheet, p, color, width) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
Ctx_gradOval(context, sheet, ((p[0] * p[0]) + ((2 * p[1]) * p[1])), color, width);
break $W2; }
if (rt.eq(1, $s1)) {
GradMapVisual_hyperbola(self, context, sheet, (p[0] * p[1]), color, width);
break $W2; }
{
GradMapVisual_line(self, context, sheet, ((3 * p[0]) - (2 * p[1])), color, width);
break $W2; }
}
}
export function GradMapVisual_hyperbola(self, context, sheet, c, color, width) {
if (!((Math.abs(c) > 1e-9))) {
Ctx_seqLine(context, GradSheet_point(sheet, (-4), 0), GradSheet_point(sheet, 4, 0), color, width);
Ctx_seqLine(context, GradSheet_point(sheet, 0, (-3)), GradSheet_point(sheet, 0, 3), color, width);
return;
}
$L1: for (const sign of rt.iter([1.0, (-1.0)])) {

let first = (Math.abs(c) / 3.2); let last = 4.0;
if (!((first < last))) {
continue $L1;
}
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, 50, true), ((i) => {
let u = (first * Math.pow((last / first), (i / 50)));
return GradSheet_point(sheet, (sign * u), (c / (sign * u)));
}))));
rt.ctx.stroke(context, path, color, width);
}
}
export function GradMapVisual_line(self, context, sheet, c, color, width) {
Ctx_seqLine(context, GradSheet_point(sheet, ((c - 6) / 3), (-3)), GradSheet_point(sheet, ((c + 6) / 3), 3), color, width);
}
export const GradImplicitVisual = rt.struct("GradImplicitVisual", 'view', [{ n: "position", w: 'State', d: () => 2.0 }], { body: (self) => GradImplicitVisual_body(self) });
export const GradImplicitVisual_points = rt.lazy(() => [[5, 0], [4, 3], [3, 4], [0, 5], [(-3), 4], [(-4), 3], [(-5), 0], [(-4), (-3)], [(-3), (-4)], [0, (-5)], [3, (-4)], [4, (-3)]]);
export function GradImplicitVisual_body(self) {
const $t1 = rt.seq.at(GradImplicitVisual_points(), Math.trunc(self.position)); let px = $t1[0]; let py = $t1[1];
let x = px; let y = py;
let turns = (py === 0);
let color = (turns ? SeqColor_bad() : SeqColor_good());
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(226, rt.text(("" + ("Kreis mit Punkt ") + rt.int(px) + (", ") + rt.int(py) + (" und vergrößertem Ausschnitt")), ("" + ("Circle with point ") + rt.int(px) + (", ") + rt.int(py) + (" and enlarged section"))), ((context, size) => {
let sheet = GradSheet(rt.point(100, 113), 13.2);
Ctx_seqLine(context, GradSheet_point(sheet, (-6), 0), GradSheet_point(sheet, 6, 0), rt.color.tertiary, 1);
Ctx_seqLine(context, GradSheet_point(sheet, 0, (-7)), GradSheet_point(sheet, 0, 7), rt.color.tertiary, 1);
let r = (5 * sheet.unit);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((sheet.origin.x - r), (sheet.origin.y - r), (2 * r), (2 * r))), SeqColor_point(), 3);
let p = GradSheet_point(sheet, x, y); let half = (2 * sheet.unit);
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), rt.rect((p.x - half), (p.y - half), (2 * half), (2 * half))), color, 2);
Ctx_gradArrow(context, p, GradSheet_point(sheet, (x * 1.42), (y * 1.42)), SeqColor_point(), 3.5);
Ctx_seqDot(context, p, SeqColor_marker(), 5.5);
let edge = 112;
let frame = rt.rect(((size.width - edge) - 12), 54, edge, edge);
let unit = (edge / 4);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), frame), rt.color.card);
let inside = context;
(inside = rt.ctx.clip(inside, rt.paths.rect(rt.paths.empty(), frame)));
function at(a, b) {
return rt.point((((r) => r.x + r.width / 2)(frame) + (unit * (a - x))), (((r) => r.y + r.height / 2)(frame) - (unit * (b - y))));
}
let arc = rt.paths.empty();
(arc = rt.paths.lines(arc, rt.seq.map(new rt.Range(0, 240, true), ((i) => {
let t = (((2 * Math.PI) * i) / 240);
return at((5 * Math.cos(t)), (5 * Math.sin(t)));
}))));
rt.ctx.stroke(inside, arc, color, 3.5);
$L2: for (const shift of rt.iter((turns ? [(((-0.25) * x) / 5), ((0.6 * x) / 5)] : [(-0.7), 0, 0.7]))) {

let a$2 = (x + shift);
Ctx_seqLine(inside, at(a$2, (y - 2.2)), at(a$2, (y + 2.2)), rt.color.secondary, 1.3, true);
if (!((Math.abs(a$2) <= 5))) {
continue $L2;
}
let b$2 = Math.sqrt((25 - (a$2 * a$2)));
$L3: for (const hit of rt.iter([b$2, (-b$2)])) {
 if (!((Math.abs((hit - y)) < 2))) continue;
Ctx_seqDot(inside, at(a$2, hit), SeqColor_marker(), 4.5);
}
}
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), frame), color, 2);
Ctx_seqLabel(context, rt.text("Ausschnitt", "Section"), rt.point(((r) => r.x + r.width / 2)(frame), 38), undefined, undefined, 12);
}));
let $__builder1 = GradReadout("∇F", ("" + "(" + rt.seqNumber((2 * x), 0) + rt.text("; ", ", ") + rt.seqNumber((2 * y), 0) + (")")));
let $__builder2 = GradReadout(rt.text("Steigung der Linie", "Slope of the line"), (turns ? rt.text("senkrecht", "vertical") : ((px === 0) ? "0" : ((((px * py) > 0) ? "−" : "") + ("" + rt.int(Math.abs(px)) + ("/") + rt.int(Math.abs(py)))))), (turns ? SeqColor_bad() : rt.color.ink));
let $__builder3 = SeqSlider(rt.text("Punkt auf dem Kreis", "Point on the circle"), ("" + "(" + rt.seqNumber(x, 0) + rt.text("; ", ", ") + rt.seqNumber(y, 0) + (")")), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(GradImplicitVisual_points()) - 1), true));
let $__builder4 = SeqStatus((turns ? SeqStatus_Mood.bad : SeqStatus_Mood.good), (turns ? rt.text("Hier biegt der Kreis um. Eine gestrichelte Linie trifft ihn zweimal, die andere gar nicht. Das ist kein Graph y = g(x).", "Here the circle turns back. One dashed line hits it twice, the other not at all. This is no graph y = g(x).") : rt.text("Jede gestrichelte Linie trifft den Bogen genau einmal. In diesem Ausschnitt ist er der Graph einer Funktion.", "Each dashed line hits the arc exactly once. In this section it is the graph of a function.")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.position);
return $__builder0$2;
}
export const GradDescentVisual = rt.struct("GradDescentVisual", 'view', [{ n: "eta", w: 'State', d: () => 0.1 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => GradDescentVisual_body(self) });
export function GradDescentVisual_height(p) {
return ((p[0] * p[0]) + ((2 * p[1]) * p[1]));
}
export function GradDescentVisual_path(self) {
let points = [[3, 2]];
$L2: for (const $i1 of rt.iter(new rt.Range(0, self.steps, false))) {

const $t3 = rt.seq.at(points, (rt.seq.count(points) - 1)); let x = $t3[0]; let y = $t3[1];
if (((GradDescentVisual_height([x, y]) < 0.01) || (Math.abs(y) > 2.85))) {
break $L2;
}
(points = rt.seq.append(points, [(x - ((self.eta * 2) * x)), (y - ((self.eta * 4) * y))]));
}
return points;
}
export function GradDescentVisual_body(self) {
let points = GradDescentVisual_path(self);
let last = rt.seq.at(points, (rt.seq.count(points) - 1));
let count = (rt.seq.count(points) - 1);
let arrived = (GradDescentVisual_height(last) < 0.01); let lost = (Math.abs(last[1]) > 2.85);
let bouncing = ((Math.abs((self.eta - 0.5)) < 0.001) && (count >= 3));
let $__builder0$4 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Karte des Talkessels mit deinem Weg nach ") + rt.int(count) + (" Schritten")), ("" + ("Map of the bowl with your path after ") + rt.int(count) + (" steps"))), ((context, size) => {
let sheet = GradSheet(rt.point((size.width / 2), (size.height / 2)), 44);
$L1: for (const c of rt.iter(rt.seq.stride(2.0, 28, 2, true))) {

Ctx_gradOval(context, sheet, c, rt.alpha(SeqColor_point(), 0.4));
}
Ctx_gradHut(context, sheet.origin);
let way = rt.paths.empty();
(way = rt.paths.lines(way, rt.seq.map(points, (($0) => GradSheet_point(sheet, $0[0], $0[1])))));
rt.ctx.stroke(context, way, (lost ? SeqColor_bad() : rt.color.ink), rt.strokeStyle(2.2, "round", "round"));
$L2: for (const p of rt.iter(rt.seq.dropLast(points))) {

Ctx_seqDot(context, GradSheet_point(sheet, p[0], p[1]), rt.color.ink, 3.2);
}
Ctx_seqDot(context, GradSheet_point(sheet, last[0], last[1]), (arrived ? SeqColor_good() : SeqColor_marker()), 7);
Ctx_seqLabel(context, "Start", rt.point((GradSheet_point(sheet, 3, 2).x + 2), (GradSheet_point(sheet, 3, 2).y - 16)), undefined, rt.color.ink, 12, true);
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Schritt ") + rt.int(count)), ("" + ("Step ") + rt.int(count)))), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.tabular(rt.v.color(rt.v.font(rt.v.text((rt.seqNumber((500 + GradDescentVisual_height(last)), 2, true) + " m")), rt.appFont(22, "display")), (lost ? SeqColor_bad() : (arrived ? SeqColor_good() : rt.color.ink))));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Schrittweite η", "Step size η"), ("η = " + rt.seqNumber(self.eta, 2, true)), ({ get: (() => self.eta), set: (($0$2) => {
if ((Math.abs(($0$2 - self.eta)) > 0.001)) {
self.eta = $0$2;
self.steps = 0;
}
}) }), new rt.Range(0.05, 0.6, true), 0.05);
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("1 Schritt", "1 step"), "figure.walk", (((!arrived) && (!lost)) && (self.steps < 60)), (() => (self.steps = (self.steps + 1))));
let $__builder1$3 = SeqButton(rt.text("5 Schritte", "5 steps"), undefined, (((!arrived) && (!lost)) && (self.steps < 60)), (() => (self.steps = (self.steps + 5))));
let $__builder2$3 = null;
if ((self.steps > 0)) {
let $__builder3 = SeqResetButton((() => self.steps = 0));
let $__builder4 = $__builder3;
$__builder2$3 = rt.v.maybe($__builder4);
} else {
$__builder2$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3, $__builder2$3);
}));
let $__builder4$2 = SeqStatus((arrived ? SeqStatus_Mood.good : ((lost || bouncing) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), GradDescentVisual_status(self, count, arrived, lost, bouncing));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4$2);
})), "light", self.steps), "success", arrived, ((_u, now) => now));
return $__builder0$4;
}
export function GradDescentVisual_status(self, count, arrived, lost, bouncing) {
if ((count === 0)) {
return rt.text("Wähle eine Schrittweite und geh los. Die Hütte liegt in der Mitte auf 500 m.", "Choose a step size and start walking. The hut is in the middle at 500 m.");
}
if (lost) {
return rt.text("Aus der Karte gelaufen. Jeder Sprung trägt dich weiter über die Talsohle hinaus als der vorige.", "You left the map. Each jump takes you further past the valley floor than the one before.");
}
if (bouncing) {
return rt.text("Du springst für immer zwischen zwei Hängen hin und her. η = 0,5 ist genau die Grenze.", "You jump back and forth between two slopes forever. η = 0.5 is exactly the limit.");
}
if (arrived) {
return ((count <= 4) ? rt.text(("" + ("In ") + rt.int(count) + (" Schritten bei der Hütte. Mit fester Schrittweite geht es hier kaum schneller.")), ("" + ("At the hut in ") + rt.int(count) + (" steps. With a fixed step size it hardly gets faster here."))) : rt.text(("" + ("Angekommen nach ") + rt.int(count) + (" Schritten. Geht es mit einer anderen Schrittweite schneller?")), ("" + ("Arrived after ") + rt.int(count) + (" steps. Is there a faster step size?"))));
}
if ((self.eta > 0.26)) {
return rt.text("Du schießt über die Talsohle hinaus und musst auf der anderen Seite zurück.", "You overshoot the valley floor and have to come back on the other side.");
}
return rt.text("Erst geht es vor allem nach Süden, denn dort ist es steiler. Die flache Richtung dauert länger.", "First you mainly go south, because it is steeper there. The flat direction takes longer.");
}
export const GradValleysVisual = rt.struct("GradValleysVisual", 'view', [{ n: "start", w: 'State', d: () => 0.8 }], { body: (self) => GradValleysVisual_body(self) });
export function GradValleysVisual_error(w) {
let q = (w * w);
return (((((0.1 * q) * q) - (0.8 * q)) + (0.3 * w)) + 2.5);
}
export function GradValleysVisual_path(self) {
let values = [self.start];
$L2: for (const $i1 of rt.iter(new rt.Range(0, 60, false))) {

let w = rt.seq.at(values, (rt.seq.count(values) - 1));
let slope = (((((0.4 * w) * w) * w) - (1.6 * w)) + 0.3);
(values = rt.seq.append(values, (w - (0.2 * slope))));
}
return values;
}
export function GradValleysVisual_body(self) {
let values = GradValleysVisual_path(self);
let end = rt.seq.at(values, (rt.seq.count(values) - 1));
let isDeep = (end < 0);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Fehlerkurve mit zwei Tälern, Ende bei ") + rt.seqNumber(end, 2)), ("" + ("Error curve with two valleys, end at ") + rt.seqNumber(end, 2))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.2), 3.2, true), new rt.Range((-0.35), 4.9, true), size);
Ctx_seqAxes(context, scale, [(-3), (-2), (-1), 0, 1, 2, 3], [0, 2, 4], 0);
Ctx_gradCurve(context, scale, (-3.05), 3.2, SeqColor_point(), undefined, undefined, (($0) => GradValleysVisual_error($0)));
$L1: for (const w of rt.iter(rt.seq.dropLast(rt.seq.dropFirst(values)))) {

Ctx_seqDot(context, SeqScale_point(scale, w, GradValleysVisual_error(w)), rt.alpha(rt.color.ink, 0.55), 3.4);
}
Ctx_seqDot(context, SeqScale_point(scale, end, GradValleysVisual_error(end)), (isDeep ? SeqColor_good() : SeqColor_bad()), 6, true);
let top = SeqScale_point(scale, self.start, GradValleysVisual_error(self.start));
Ctx_seqDot(context, top, SeqColor_marker(), 7);
let hill = (((((0.4 * self.start) * self.start) * self.start) - (1.6 * self.start)) + 0.3);
let shift = ((hill > 0.05) ? (-20) : ((hill < (-0.05)) ? 20 : 0));
Ctx_seqLabel(context, "Start", rt.point(Math.min(Math.max((top.x + shift), 52), (size.width - 24)), (top.y - 16)), undefined, rt.color.ink, 12, true);
Ctx_seqLabel(context, rt.text("Fehler", "Error"), rt.point(46, 14), rt.unit.leading);
}));
let $__builder1 = GradReadout(rt.text("Fehler am Ende", "Error at the end"), rt.seqNumber(GradValleysVisual_error(end), 2, true), (isDeep ? SeqColor_good() : SeqColor_bad()));
let $__builder2 = SeqSlider(rt.text("Startwert w", "Starting value w"), ("w = " + rt.seqNumber(self.start, 1, true)), rt.binding(self, "start"), new rt.Range((-3), 3, true), 0.1);
let $__builder3 = SeqStatus((isDeep ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (isDeep ? rt.text("Das tiefe Tal. Ab welchem Startwert kippt es, und du landest im anderen?", "The deep valley. From which starting value on do you end up in the other one?") : rt.text("Hängen geblieben: Hier ist der Boden eben, das Verfahren hört auf. Das tiefere Tal nebenan bleibt unentdeckt.", "Stuck: the ground is level here, so the method stops. The deeper valley next door stays undiscovered.")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", isDeep);
return $__builder0$2;
}
export const GradTrapVisual = rt.struct("GradTrapVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "angle", w: 'State', d: () => 0.0 }], { body: (self) => GradTrapVisual_body(self) });
export function GradTrapVisual_body(self) {
let isTrap = (self.choice === 1);
let truth = ((degrees) => {
let c = Math.cos(((degrees * Math.PI) / 180)); let s = Math.sin(((degrees * Math.PI) / 180));
return (isTrap ? ((c * c) * s) : ((6 * c) + (8 * s)));
});
let forecast = (($0) => (isTrap ? 0 : truth($0)));
let gap = Math.abs((truth(self.angle) - forecast(self.angle)));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Talkessel in P", "Bowl at P"), ("\\(\\frac{x^2y}{x^2+y^2}\\)" + rt.text(" in 0", " at 0"))], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(210, rt.text("Wahre Steigung und Vorhersage der Formel für alle Richtungen", "True slope and prediction of the formula for all directions"), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 360, true), (isTrap ? new rt.Range((-0.52), 0.52, true) : new rt.Range((-13), 13, true)), size);
Ctx_seqAxes(context, scale, [], (isTrap ? [(-0.4), (-0.2), 0, 0.2, 0.4] : [(-10), (-5), 0, 5, 10]), 1);
$L1: for (const degrees$2 of rt.iter([0, 90, 180, 270, 360])) {

Ctx_seqLabel(context, ("" + rt.int(degrees$2) + ("°")), rt.point((SeqScale_x_2(scale, degrees$2) - ((degrees$2 === 360) ? 6 : 0)), (size.height - 9)));
}
Ctx_gradCurve(context, scale, 0, 360, rt.alpha(SeqColor_good(), 0.45), 9, undefined, forecast);
Ctx_gradCurve(context, scale, 0, 360, SeqColor_point(), 3, undefined, truth);
if ((gap > 0.005)) {
Ctx_seqLine(context, SeqScale_point(scale, self.angle, forecast(self.angle)), SeqScale_point(scale, self.angle, truth(self.angle)), SeqColor_bad(), 5);
}
Ctx_seqDot(context, SeqScale_point(scale, self.angle, truth(self.angle)), SeqColor_marker(), 6);
}));
let $__builder2 = GradReadout(rt.text("Wahre Steigung (blau)", "True slope (blue)"), rt.seqNumber(truth(self.angle), 2, true), SeqColor_point());
let $__builder3 = GradReadout(rt.text("Formel ∇f · v (grün)", "Formula ∇f · v (green)"), rt.seqNumber(forecast(self.angle), 2, true), SeqColor_good());
let $__builder4 = SeqSlider(rt.text("Richtung", "Direction"), ("" + rt.int(Math.trunc(self.angle)) + ("°")), rt.binding(self, "angle"), new rt.Range(0, 360, true));
let $__builder5 = SeqStatus(((!isTrap) ? SeqStatus_Mood.good : ((gap > 0.005) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), ((!isTrap) ? rt.text("Beide Kurven liegen aufeinander. Der Talkessel ist total differenzierbar, die Formel stimmt in jeder Richtung.", "Both curves coincide. The bowl is totally differentiable, the formula is right in every direction.") : ((gap > 0.005) ? rt.text(("" + ("Die Formel sagt 0, der Boden sagt ") + rt.seqNumber(truth(self.angle), 2, true) + (". Zwei Messungen genügen hier nicht.")), ("" + ("The formula says 0, the ground says ") + rt.seqNumber(truth(self.angle), 2, true) + (". Two measurements are not enough here."))) : rt.text("Entlang der Achsen stimmt die Vorhersage. Dreh dich in eine schräge Richtung.", "Along the axes the prediction is right. Turn to a slanted direction."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
