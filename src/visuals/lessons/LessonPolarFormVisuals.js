// Erzeugt mit `npm run port-visuals` aus LessonPolarFormVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const PolarNumber = rt.struct("PolarNumber", 'plain', [{ n: "re" }, { n: "im" }]);
export function PolarNumber_init(re, im) {
const self = { v: PolarNumber.raw() };
self.v = rt.w(self.v, "re", re);
self.v = rt.w(self.v, "im", im);
return self.v;
return self.v;
}
export function PolarNumber_init_2(r, degrees) {
const self = { v: PolarNumber.raw() };
let angle = ((degrees * Math.PI) / 180);
self.v = PolarNumber_init((r * Math.cos(angle)), (r * Math.sin(angle)));
return self.v;
return self.v;
}
export function PolarNumber_length(self) {
return Math.sqrt(((self.re * self.re) + (self.im * self.im)));
}
export function PolarNumber_degrees(self) {
return ((Math.atan2(self.im, self.re) * 180) / Math.PI);
}
export function PolarNumber_mirrored(self) {
return PolarNumber_init(self.re, (-self.im));
}
export function PolarNumber_$17(a, b) {
return PolarNumber_init((a.re + b.re), (a.im + b.im));
}
export function PolarNumber_$16(a, b) {
return PolarNumber_init(((a.re * b.re) - (a.im * b.im)), ((a.re * b.im) + (a.im * b.re)));
}
export function polarText(z, digits = 2) {
let re = rt.seqNumber(z.re, digits); let im = rt.seqNumber(Math.abs(z.im), digits);
let unit = ((im === "1") ? "i" : (im + "i"));
if ((im === "0")) {
return re;
}
let sign = ((z.im < 0) ? "−" : "+");
if ((re === "0")) {
return (((z.im < 0) ? "−" : "") + unit);
}
return ("" + re + (" ") + sign + (" ") + unit);
}
export function polarDegrees(value, digits = 0) {
return (rt.seqNumber(value, digits) + "°");
}
export const PolarPlane = rt.struct("PolarPlane", 'plain', [{ n: "origin" }, { n: "unit" }]);
export function PolarPlane_point(self, z) {
return rt.point((self.origin.x + (self.unit * z.re)), (self.origin.y - (self.unit * z.im)));
}
export function Ctx_polarAxes(self, plane, size, ticks, gap = 6, right = false) {
let color = rt.alpha(rt.color.tertiary, 0.7);
Ctx_seqLine(self, rt.point(6, plane.origin.y), rt.point((size.width - 6), plane.origin.y), color, 1.2);
Ctx_seqLine(self, rt.point(plane.origin.x, 6), rt.point(plane.origin.x, (size.height - 6)), color, 1.2);
$L1: for (const tick of rt.iter(ticks)) {
 if (!((tick !== 0))) continue;
let x = PolarPlane_point(plane, PolarNumber_init(tick, 0)); let y = PolarPlane_point(plane, PolarNumber_init(0, tick));
if ((x.x > 8) && (x.x < (size.width - 8))) {
Ctx_seqLine(self, rt.point(x.x, (x.y - 3)), rt.point(x.x, (x.y + 3)), color, 1.2);
Ctx_seqLabel(self, ((tick < 0) ? ("" + ("−") + rt.int((-tick))) : ("" + rt.int(tick))), rt.point(x.x, ((x.y + gap) + 5)), undefined, undefined, 10);
}
if ((y.y > 8) && (y.y < (size.height - 8))) {
Ctx_seqLine(self, rt.point((y.x - 3), y.y), rt.point((y.x + 3), y.y), color, 1.2);
let name = ((Math.abs(tick) === 1) ? "i" : ("" + rt.int(Math.abs(tick)) + "i"));
Ctx_seqLabel(self, ((tick < 0) ? ("−" + name) : name), rt.point((right ? (y.x + gap) : (y.x - gap)), y.y), (right ? rt.unit.leading : rt.unit.trailing), undefined, 10);
}
}
}
export function Ctx_polarArrow(self, a, b, color, width = 3, dashed = false) {
let angle = Math.atan2((b.y - a.y), (b.x - a.x));
Ctx_seqLine(self, a, b, color, width, dashed);
if (!((Math.hypot((b.x - a.x), (b.y - a.y)) > 6))) {
return;
}
$L1: for (const turn of rt.iter([2.6, (-2.6)])) {

let dx = (Math.cos((angle + turn)) * 10);
let dy = (Math.sin((angle + turn)) * 10);
Ctx_seqLine(self, b, rt.point((b.x + dx), (b.y + dy)), color, width);
}
}
export function Ctx_polarArc(self, plane, radius, from = 0, to, color, width = 2.5) {
let arc = rt.paths.empty();
let steps = Math.max(2, (Math.trunc((Math.abs((to - from)) / 4)) + 1));
$L1: for (const k of rt.iter(new rt.Range(0, steps, true))) {

let degrees = (from + (((to - from) * k) / steps));
let z = PolarNumber_init_2((radius / plane.unit), degrees);
if ((k === 0)) {
(arc = rt.paths.move(arc, PolarPlane_point(plane, z)));
} else {
(arc = rt.paths.line(arc, PolarPlane_point(plane, z)));
}
}
rt.ctx.stroke(self, arc, color, rt.strokeStyle(width, "round"));
}
export function Ctx_polarCircle(self, plane, radius = 1, color, width = 1.5, dashed = false) {
let r = (plane.unit * radius);
let rect = rt.rect((plane.origin.x - r), (plane.origin.y - r), (2 * r), (2 * r));
rt.ctx.stroke(self, rt.paths.ellipse(rt.paths.empty(), rect), color, rt.strokeStyle(width, undefined, undefined, undefined, (dashed ? [5, 5] : [])));
}
export function Ctx_polarTip(self, text, z, plane, size, color, gap = 15) {
let tip = PolarPlane_point(plane, z);
let length = Math.max(PolarNumber_length(z), 0.001);
let x = (tip.x + (gap * (z.re / length)));
let y = (tip.y - (gap * (z.im / length)));
Ctx_seqLabel(self, text, rt.point(Math.min((size.width - 16), Math.max(16, x)), Math.min((size.height - 10), Math.max(10, y))), undefined, color, 14, true);
}
export const PolarReadout = rt.struct("PolarReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => PolarReadout_body(self) });
export function PolarReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(4);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(18, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const PolarPhotoVisual = rt.struct("PolarPhotoVisual", 'view', [{ n: "a", w: 'State', d: () => 1.0 }, { n: "b", w: 'State', d: () => 0.0 }], { body: (self) => PolarPhotoVisual_body(self) });
export const PolarPhotoVisual_tilt = rt.lazy(() => ((Math.atan2(1, 6) * 180) / Math.PI));
export function PolarPhotoVisual_body(self) {
let z = PolarNumber_init(self.a, self.b);
let slope = (PolarNumber_degrees(z) - PolarPhotoVisual_tilt());
let turn = ((Math.abs(PolarNumber_degrees(z)) * Math.PI) / 180);
let need = (Math.cos(turn) + ((4.0 / 3.0) * Math.sin(turn)));
let straight = (Math.abs(slope) < 0.6);
let covered = (PolarNumber_length(z) >= (need - 0.001));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(232, rt.text(("" + ("Foto vom Meer im Rahmen, der Horizont ist um ") + polarDegrees(Math.abs(slope), 1) + (" geneigt")), ("" + ("Photo of the sea in a frame, the horizon is tilted by ") + polarDegrees(Math.abs(slope), 1))), ((context, size) => PolarPhotoVisual_draw(self, context, size, z)));
let $__builder1 = SeqSlider(rt.text("Realteil a", "Real part a"), rt.seqNumber(self.a, 2, true), rt.binding(self, "a"), new rt.Range(0.8, 1.6, true), 0.02);
let $__builder2 = SeqSlider(rt.text("Imaginärteil b", "Imaginary part b"), rt.seqNumber(self.b, 2, true), rt.binding(self, "b"), new rt.Range((-0.4), 0.6, true), 0.02);
let $__builder3 = SeqStatus(((straight && covered) ? SeqStatus_Mood.good : ((straight || rt.eq(z, PolarNumber_init(1, 0))) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), PolarPhotoVisual_status(self, z, slope, straight, covered, need));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", (straight && covered), ((_u, now) => now));
return $__builder0$2;
}
export function PolarPhotoVisual_status(self, z, slope, straight, covered, need) {
if (rt.eq(z, PolarNumber_init(1, 0))) {
return rt.text(("" + ("Mal 1 ändert nichts. Der Horizont fällt nach rechts ab, um ") + polarDegrees(PolarPhotoVisual_tilt(), 1) + (". Welches z = a + bi macht ihn gerade?")), ("" + ("Times 1 changes nothing. The horizon drops to the right by ") + polarDegrees(PolarPhotoVisual_tilt(), 1) + (". Which z = a + bi levels it?")));
}
if ((!straight)) {
let amount = polarDegrees(Math.abs(slope), 1);
return ((slope < 0) ? rt.text(("" + ("Der Horizont fällt noch ") + amount + (" nach rechts ab.")), ("" + ("The horizon still drops ") + amount + (" to the right."))) : rt.text(("" + ("Zu weit gedreht: Jetzt steigt der Horizont um ") + amount + (" nach rechts an.")), ("" + ("Turned too far: now the horizon rises ") + amount + (" to the right."))));
}
if ((!covered)) {
return rt.text("Gerade. In den Ecken fehlt aber noch Bild, dort ist es orange. Vergrößere a und b im selben Verhältnis.", "Level. But some corners are still empty, shown in orange. Increase a and b in the same ratio.");
}
let zoom = rt.seqNumber(PolarNumber_length(z));
return ((PolarNumber_length(z) > (need + 0.1)) ? rt.text(("" + ("Gerade und ohne Lücken. Du vergrößerst auf das ") + zoom + ("-Fache. Es ginge auch mit weniger.")), ("" + ("Level and without gaps. You enlarge by the factor ") + zoom + (". Less would do."))) : rt.text(("" + ("Geschafft. Eine einzige Zahl, z = ") + polarText(z) + (", dreht das Foto um ") + polarDegrees(PolarNumber_degrees(z), 1) + (" und vergrößert es auf das ") + zoom + ("-Fache.")), ("" + ("Done. A single number, z = ") + polarText(z) + (", turns the photo by ") + polarDegrees(PolarNumber_degrees(z), 1) + (" and enlarges it by the factor ") + zoom + ".")));
}
export function PolarPhotoVisual_draw(self, context, size, z) {
let plane = PolarPlane(rt.point((size.width / 2), (size.height / 2)), 58);
let level = PolarNumber_init_2(1, (-PolarPhotoVisual_tilt()));
function scene(x, y) {
return PolarPlane_point(plane, PolarNumber_$16(PolarNumber_$16(z, level), PolarNumber_init(x, y)));
}
function polygon(points) {
return rt.paths.build((($0) => {
($0.v = rt.paths.lines($0.v, points));
($0.v = rt.paths.close($0.v));
}));
}
let half = PolarNumber_init(2, 1.5);
let corners = [PolarNumber_init((-half.re), half.im), PolarNumber_init(half.re, half.im), PolarNumber_init(half.re, (-half.im)), PolarNumber_init((-half.re), (-half.im))];
let photo = polygon(rt.seq.map(corners, (($0$2) => PolarPlane_point(plane, PolarNumber_$16(z, $0$2)))));
let frame = rt.paths.rect(rt.paths.empty(), rt.rect((plane.origin.x - (2 * plane.unit)), (plane.origin.y - (1.5 * plane.unit)), (4 * plane.unit), (3 * plane.unit)));
rt.ctx.fill(context, photo, rt.alpha(SeqColor_point(), 0.12));
rt.ctx.stroke(context, photo, rt.color.tertiary, 1);
let inside = context;
(inside = rt.ctx.clip(inside, frame));
rt.ctx.fill(inside, frame, SeqColor_bad());
(inside = rt.ctx.clip(inside, photo));
rt.ctx.fill(inside, photo, rt.color.card);
rt.ctx.fill(inside, photo, rt.alpha(SeqColor_point(), 0.18));
rt.ctx.fill(inside, polygon([scene((-4), 0), scene(4, 0), scene(4, (-4)), scene((-4), (-4))]), rt.alpha(SeqColor_point(), 0.65));
let sun = scene(1.05, 0.75); let radius = ((0.22 * plane.unit) * PolarNumber_length(z));
rt.ctx.fill(inside, rt.paths.ellipse(rt.paths.empty(), rt.rect((sun.x - radius), (sun.y - radius), (2 * radius), (2 * radius))), SeqColor_marker());
rt.ctx.fill(inside, polygon([scene((-0.95), 0.06), scene((-0.05), 0.06), scene((-0.2), (-0.16)), scene((-0.78), (-0.16))]), rt.color.navy);
rt.ctx.fill(inside, polygon([scene((-0.5), 0.95), scene((-0.5), 0.14), scene(0.02, 0.14)]), rt.color.white);
rt.ctx.fill(inside, polygon([scene((-0.56), 0.8), scene((-0.56), 0.14), scene((-0.9), 0.14)]), rt.alpha(rt.color.white, 0.8));
rt.ctx.stroke(context, frame, rt.color.ink, 2.5);
let y$2 = plane.origin.y;
Ctx_seqLine(context, rt.point((plane.origin.x - (2 * plane.unit)), y$2), rt.point((plane.origin.x + (2 * plane.unit)), y$2), SeqColor_marker(), 2, true);
}
export const PolarPointerVisual = rt.struct("PolarPointerVisual", 'view', [{ n: "goal", w: 'State', d: () => 0 }, { n: "r", w: 'State', d: () => 1.0 }, { n: "phi", w: 'State', d: () => 0.0 }], { body: (self) => PolarPointerVisual_body(self) });
export const PolarPointerVisual_titles = rt.lazy(() => ["\\(1+i\\)", "\\(-2\\)", "\\(-1+\\sqrt{3}\\,i\\)", "\\(-2i\\)"]);
export const PolarPointerVisual_goals = rt.lazy(() => [PolarNumber_init(1, 1), PolarNumber_init((-2), 0), PolarNumber_init((-1), Math.sqrt(3.0)), PolarNumber_init(0, (-2))]);
export const PolarPointerVisual_lengths = rt.lazy(() => ["√2", "2", "2", "2"]);
export const PolarPointerVisual_angles = rt.lazy(() => [45, 180, 120, 270]);
export function PolarPointerVisual_body(self) {
let target = rt.seq.at(PolarPointerVisual_goals(), self.goal);
let z = PolarNumber_init_2(self.r, self.phi);
let rightLength = (Math.abs((self.r - PolarNumber_length(target))) < 0.05);
let rightAngle = (Math.abs((self.phi - rt.seq.at(PolarPointerVisual_angles(), self.goal))) < 1);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(PolarPointerVisual_titles(), rt.binding(self, "goal"));
let $__builder1 = SeqPlot(262, rt.text(("" + ("Zeiger mit Länge ") + rt.seqNumber(self.r, 1) + (" und Winkel ") + polarDegrees(self.phi)), ("" + ("Pointer with length ") + rt.seqNumber(self.r, 1) + (" and angle ") + polarDegrees(self.phi))), ((context, size) => {
let plane = PolarPlane(rt.point((size.width / 2), (size.height / 2)), 50);
Ctx_polarAxes(context, plane, size, [(-3), (-2), (-1), 1, 2, 3], 14);
let tip = PolarPlane_point(plane, z);
let foot = rt.point(tip.x, plane.origin.y); let side = rt.point(plane.origin.x, tip.y);
Ctx_seqLine(context, tip, foot, rt.color.secondary, 1.5, true);
Ctx_seqLine(context, tip, side, rt.color.secondary, 1.5, true);
Ctx_seqDot(context, PolarPlane_point(plane, target), SeqColor_good(), 6, true);
Ctx_polarArc(context, plane, 26, undefined, self.phi, SeqColor_marker(), 4);
Ctx_polarArrow(context, plane.origin, tip, SeqColor_point(), 3.5);
}));
let $__builder2 = SeqSlider(rt.text("Länge r", "Length r"), rt.seqNumber(self.r, 1, true), rt.binding(self, "r"), new rt.Range(0.2, 2.4, true), 0.1);
let $__builder3 = SeqSlider(rt.text("Winkel φ", "Angle φ"), polarDegrees(self.phi), rt.binding(self, "phi"), new rt.Range(0, 345, true), 15);
let $__builder4 = PolarReadout("r cos φ + r sin φ · i", polarText(z));
let $__builder5 = SeqStatus(((rightLength && rightAngle) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), PolarPointerVisual_status(self, rightLength, rightAngle));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", (rightLength && rightAngle), ((_u, now) => now)), "selection", self.phi);
return $__builder0$2;
}
export function PolarPointerVisual_status(self, rightLength, rightAngle) {
if ((rightLength && rightAngle)) {
let angle = polarDegrees(rt.seq.at(PolarPointerVisual_angles(), self.goal)); let length = rt.seq.at(PolarPointerVisual_lengths(), self.goal);
return ((self.goal === 0) ? rt.text("Getroffen: Länge √2 ≈ 1,4 und Winkel 45°.", "Hit: length √2 ≈ 1.4 and angle 45°.") : rt.text(("" + ("Getroffen: Länge ") + length + (" und Winkel ") + angle + "."), ("" + ("Hit: length ") + length + (" and angle ") + angle + ".")));
}
if (rightLength) {
return rt.text("Die Länge stimmt. Jetzt fehlt noch die Richtung.", "The length is right. Now the direction is missing.");
}
if (rightAngle) {
return rt.text("Die Richtung stimmt. Jetzt fehlt noch die Länge.", "The direction is right. Now the length is missing.");
}
return rt.text("Triff den grünen Punkt. Überlege vorher: Wie weit ist er von der 0 entfernt, und in welcher Richtung liegt er?", "Hit the green point. Think first: how far is it from 0, and in which direction does it lie?");
}
export const PolarQuadrantVisual = rt.struct("PolarQuadrantVisual", 'view', [{ n: "phi", w: 'State', d: () => 40.0 }], { body: (self) => PolarQuadrantVisual_body(self) });
export function PolarQuadrantVisual_body(self) {
let z = PolarNumber_init_2(2, self.phi);
let vertical = ((Math.abs((self.phi - 90)) < 1) || (Math.abs((self.phi - 270)) < 1));
let wrong = ((self.phi > 91) && (self.phi < 269));
let shown = ((self.phi < 91) ? self.phi : ((self.phi < 269) ? (self.phi - 180) : (self.phi - 360)));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(256, rt.text(("" + ("Zahl mit Winkel ") + polarDegrees(self.phi) + (", der Taschenrechner zeigt ") + (vertical ? "nichts" : polarDegrees(shown))), ("" + ("Number with angle ") + polarDegrees(self.phi) + (", the calculator shows ") + (vertical ? "nothing" : polarDegrees(shown)))), ((context, size) => {
let plane = PolarPlane(rt.point((size.width / 2), (size.height / 2)), 48);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(plane.origin.x, 0, (size.width - plane.origin.x), size.height)), rt.alpha(SeqColor_good(), 0.1));
Ctx_polarAxes(context, plane, size, []);
Ctx_polarCircle(context, plane, 2, rt.alpha(rt.color.tertiary, 0.6), undefined, true);
if (wrong) {
let ghost = PolarNumber_init_2(2, shown);
Ctx_seqLine(context, PolarPlane_point(plane, z), PolarPlane_point(plane, ghost), rt.alpha(SeqColor_bad(), 0.5), 2, true);
Ctx_polarArrow(context, plane.origin, PolarPlane_point(plane, ghost), SeqColor_bad(), 3);
Ctx_polarTip(context, polarDegrees(shown), ghost, plane, size, SeqColor_bad(), 20);
}
Ctx_polarArc(context, plane, 28, undefined, self.phi, SeqColor_marker(), 4);
Ctx_polarArrow(context, plane.origin, PolarPlane_point(plane, z), SeqColor_point(), 3.5);
Ctx_polarTip(context, "z", z, plane, size, SeqColor_point());
}));
let $__builder1 = SeqSlider(rt.text("Winkel von z", "Angle of z"), polarDegrees(self.phi), rt.binding(self, "phi"), new rt.Range(0, 350, true), 10);
let $__builder2 = PolarReadout(rt.text("Quotient b/a", "Quotient b/a"), (vertical ? "–" : rt.seqNumber(Math.tan(((self.phi * Math.PI) / 180)))));
let $__builder3 = PolarReadout(rt.text("Taschenrechner: arctan(b/a)", "Calculator: arctan(b/a)"), (vertical ? rt.text("Fehler", "Error") : polarDegrees(shown)), ((vertical || wrong) ? SeqColor_bad() : SeqColor_good()));
let $__builder4 = SeqStatus(((vertical || wrong) ? SeqStatus_Mood.bad : SeqStatus_Mood.good), PolarQuadrantVisual_status(self, vertical, wrong, shown));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.phi);
return $__builder0$2;
}
export function PolarQuadrantVisual_status(self, vertical, wrong, shown) {
if (vertical) {
return rt.text("Hier ist a = 0. Durch 0 kann man nicht teilen, den Winkel liest du aus der Lage ab.", "Here a = 0. You cannot divide by 0, so read the angle from the position.");
}
if (wrong) {
return rt.text("Falsch: Der Rechner meint den Punkt gegenüber. Der hat denselben Quotienten. Es fehlen genau 180°.", "Wrong: the calculator means the opposite point. It has the same quotient. Exactly 180° are missing.");
}
if ((self.phi > 269)) {
return rt.text(("" + ("Richtig: ") + polarDegrees(shown) + (" und ") + polarDegrees(self.phi) + (" sind dieselbe Richtung, einmal rechts herum und einmal links herum gemessen.")), ("" + ("Correct: ") + polarDegrees(shown) + (" and ") + polarDegrees(self.phi) + (" are the same direction, measured clockwise and counterclockwise.")));
}
return rt.text("Hier stimmt der Rechner. Drehe z weiter: Ab wann liegt er daneben, und um wie viel?", "Here the calculator is right. Turn z further: when does it start to be wrong, and by how much?");
}
export const PolarFlagVisual = rt.struct("PolarFlagVisual", 'view', [{ n: "goal", w: 'State', d: () => 0 }, { n: "r", w: 'State', d: () => 1.0 }, { n: "phi", w: 'State', d: () => 0.0 }], { body: (self) => PolarFlagVisual_body(self) });
export const PolarFlagVisual_Goal = rt.struct("PolarFlagVisual_Goal", 'plain', [{ n: "r" }, { n: "phi" }, { n: "name" }]);
export const PolarFlagVisual_goals = rt.lazy(() => [PolarFlagVisual_Goal(2, 90, "2i"), PolarFlagVisual_Goal(1.4, 45, "1 + i"), PolarFlagVisual_Goal(0.5, 180, "−½"), PolarFlagVisual_Goal(2, 300, "1 − √3·i")]);
export const PolarFlagVisual_flag = rt.lazy(() => [PolarNumber_init(0, 0), PolarNumber_init(1, 0), PolarNumber_init(0.8, 0.45), PolarNumber_init(0.6, 0)]);
export function PolarFlagVisual_body(self) {
let target = rt.seq.at(PolarFlagVisual_goals(), self.goal);
let z = PolarNumber_init_2(self.r, self.phi);
let rightLength = (Math.abs((self.r - target.r)) < 0.05); let rightAngle = (Math.abs((self.phi - target.phi)) < 1);
let hit = (rightLength && rightAngle);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(new rt.Range(1, 4, true), (($0) => rt.text(("" + ("Ziel ") + rt.int($0)), ("" + ("Goal ") + rt.int($0))))), rt.binding(self, "goal"));
let $__builder1 = SeqPlot(268, rt.text(("" + ("Fahne, gestreckt mit ") + rt.seqNumber(self.r, 1) + (" und gedreht um ") + polarDegrees(self.phi)), ("" + ("Flag, stretched by ") + rt.seqNumber(self.r, 1) + (" and turned by ") + polarDegrees(self.phi))), ((context, size) => {
let plane = PolarPlane(rt.point((size.width / 2), (size.height / 2)), 54);
function path(w) {
return rt.paths.build((($0$2) => {
($0$2.v = rt.paths.lines($0$2.v, rt.seq.map(PolarFlagVisual_flag(), (($0$3) => PolarPlane_point(plane, PolarNumber_$16(w, $0$3))))));
($0$2.v = rt.paths.close($0$2.v));
}));
}
$L1: for (const k of rt.iter(new rt.Range((-8), 8, true))) {

let c = k;
Ctx_seqLine(context, PolarPlane_point(plane, PolarNumber_$16(z, PolarNumber_init(c, (-8)))), PolarPlane_point(plane, PolarNumber_$16(z, PolarNumber_init(c, 8))), rt.alpha(SeqColor_point(), 0.16), 1);
Ctx_seqLine(context, PolarPlane_point(plane, PolarNumber_$16(z, PolarNumber_init((-8), c))), PolarPlane_point(plane, PolarNumber_$16(z, PolarNumber_init(8, c))), rt.alpha(SeqColor_point(), 0.16), 1);
}
Ctx_polarAxes(context, plane, size, [(-2), (-1), 1, 2], undefined, true);
let start = path(PolarNumber_init(1, 0)); let wanted = path(PolarNumber_init_2(target.r, target.phi)); let now = path(z);
rt.ctx.fill(context, start, rt.alpha(rt.color.tertiary, 0.45));
rt.ctx.stroke(context, start, rt.color.tertiary, 2);
rt.ctx.fill(context, wanted, rt.alpha(SeqColor_good(), 0.18));
rt.ctx.stroke(context, wanted, SeqColor_good(), rt.strokeStyle(3, undefined, "round", undefined, [6, 4]));
rt.ctx.fill(context, now, rt.alpha(SeqColor_point(), 0.45));
rt.ctx.stroke(context, now, SeqColor_point(), rt.strokeStyle(3, undefined, "round"));
Ctx_seqDot(context, PolarPlane_point(plane, z), SeqColor_marker(), 6);
Ctx_polarTip(context, "z", z, plane, size, rt.color.ink, 16);
}));
let $__builder2 = SeqSlider(rt.text("Betrag von z", "Modulus of z"), rt.seqNumber(self.r, 1, true), rt.binding(self, "r"), new rt.Range(0.4, 2.2, true), 0.1);
let $__builder3 = SeqSlider(rt.text("Winkel von z", "Angle of z"), polarDegrees(self.phi), rt.binding(self, "phi"), new rt.Range(0, 345, true), 15);
let $__builder4 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), PolarFlagVisual_status(self, target, rightLength, rightAngle));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", hit, ((_u, now$2) => now$2)), "selection", self.phi);
return $__builder0$2;
}
export function PolarFlagVisual_status(self, target, rightLength, rightAngle) {
if ((rightLength && rightAngle)) {
return rt.text(("" + ("Getroffen mit z = ") + target.name + (". Der gelbe Punkt war die 1 und liegt jetzt bei z. Der Rest der Fahne ist mitgekommen.")), ("" + ("Hit with z = ") + target.name + (". The yellow point was 1 and now lies at z. The rest of the flag came along.")));
}
if (rightLength) {
return rt.text("Die Größe passt, die Richtung noch nicht.", "The size fits, the direction does not yet.");
}
if (rightAngle) {
return rt.text("Die Richtung passt, die Größe noch nicht.", "The direction fits, the size does not yet.");
}
return rt.text("Die blaue Fahne soll auf die grüne. Mit welchem z musst du malnehmen?", "The blue flag should land on the green one. By which z do you have to multiply?");
}
export const PolarInverseVisual = rt.struct("PolarInverseVisual", 'view', [{ n: "r", w: 'State', d: () => 2.0 }, { n: "phi", w: 'State', d: () => 40.0 }], { body: (self) => PolarInverseVisual_body(self) });
export function PolarInverseVisual_body(self) {
let z = PolarNumber_init_2(self.r, self.phi);
let inverse = PolarNumber_init_2((1 / self.r), (-self.phi));
let same = (Math.abs((self.r - 1)) < 0.01);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(262, rt.text(("" + ("z mit Betrag ") + rt.seqNumber(self.r, 1) + (", Spiegelbild und Kehrwert")), ("" + ("z with modulus ") + rt.seqNumber(self.r, 1) + (", its mirror image and its reciprocal"))), ((context, size) => {
let plane = PolarPlane(rt.point((size.width / 2), (size.height / 2)), 50);
Ctx_polarAxes(context, plane, size, []);
Ctx_polarCircle(context, plane, undefined, SeqColor_good(), 2);
Ctx_seqLine(context, PolarPlane_point(plane, z), PolarPlane_point(plane, PolarNumber_mirrored(z)), rt.color.tertiary, 1.5, true);
Ctx_polarArc(context, plane, 22, undefined, self.phi, SeqColor_marker(), 4);
Ctx_polarArc(context, plane, 22, undefined, (-self.phi), SeqColor_marker(), 4);
Ctx_polarArrow(context, plane.origin, PolarPlane_point(plane, PolarNumber_mirrored(z)), rt.color.tertiary, 3);
Ctx_polarArrow(context, plane.origin, PolarPlane_point(plane, z), SeqColor_point(), 3.5);
Ctx_polarArrow(context, plane.origin, PolarPlane_point(plane, inverse), SeqColor_good(), 4);
Ctx_polarTip(context, "z", z, plane, size, SeqColor_point());
if ((!same)) {
let offset = PolarNumber_init_2(0.42, (((self.r > 1) && (self.phi > 90)) ? ((-self.phi) + 90) : ((-self.phi) - 90)));
let base = PolarNumber_init_2(((self.r > 1) ? (0.55 / self.r) : (1 / self.r)), (-self.phi));
let anchor = PolarPlane_point(plane, PolarNumber_$17(base, offset));
Ctx_seqLabel(context, "1/z", anchor, undefined, SeqColor_good(), 14, true);
if ((self.r > 1)) {
Ctx_polarTip(context, "z̄", PolarNumber_mirrored(z), plane, size, rt.color.secondary);
} else {
let side = PolarNumber_init_2(0.34, ((-self.phi) + 90));
Ctx_seqLabel(context, "z̄", PolarPlane_point(plane, PolarNumber_$17(PolarNumber_mirrored(z), side)), undefined, rt.color.secondary, 14, true);
}
} else {
Ctx_polarTip(context, "1/z = z̄", inverse, plane, size, SeqColor_good(), 30);
}
}));
let $__builder1 = SeqSlider(rt.text("Betrag von z", "Modulus of z"), rt.seqNumber(self.r, 1, true), rt.binding(self, "r"), new rt.Range(0.5, 2.2, true), 0.1);
let $__builder2 = SeqSlider(rt.text("Winkel von z", "Angle of z"), polarDegrees(self.phi), rt.binding(self, "phi"), new rt.Range(20, 160, true), 10);
let $__builder3 = PolarReadout(rt.text("Betrag von 1/z", "Modulus of 1/z"), rt.seqNumber((1 / self.r)), SeqColor_good());
let $__builder4 = SeqStatus((same ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (same ? rt.text("Auf dem Einheitskreis sind Kehrwert und Spiegelbild dieselbe Zahl. Drehe z ruhig weiter, das bleibt so.", "On the unit circle the reciprocal and the mirror image are the same number. Keep turning z, it stays that way.") : ((self.r > 1) ? rt.text("z liegt außerhalb des Einheitskreises, 1/z innerhalb. Beide Winkel sind gleich groß, nur entgegengesetzt. Wann fallen 1/z und z̄ zusammen?", "z lies outside the unit circle, 1/z inside. Both angles have the same size but opposite direction. When do 1/z and z̄ coincide?") : rt.text("z liegt innerhalb des Einheitskreises, 1/z außerhalb. Wann fallen 1/z und z̄ zusammen?", "z lies inside the unit circle, 1/z outside. When do 1/z and z̄ coincide?"))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", same, ((_u, now) => now));
return $__builder0$2;
}
export const PolarStepsVisual = rt.struct("PolarStepsVisual", 'view', [{ n: "choice", w: 'State', d: () => 2 }, { n: "position", w: 'State', d: () => 1.0 }], { body: (self) => PolarStepsVisual_body(self) });
export const PolarStepsVisual_counts = rt.lazy(() => [1, 2, 3, 4, 6, 8, 12, 20, 50, 100, 1000]);
export const PolarStepsVisual_angles = rt.lazy(() => [60, 90, 180]);
export function PolarStepsVisual_body(self) {
let n = rt.seq.at(PolarStepsVisual_counts(), Math.trunc(self.position));
let phi = ((rt.seq.at(PolarStepsVisual_angles(), self.choice) * Math.PI) / 180);
let factor = PolarNumber_init(1, (phi / n));
let stretch = Math.pow(PolarNumber_length(factor), n);
let turned = (PolarNumber_degrees(factor) * n);
let end = PolarNumber_init_2(stretch, turned);
let goal = PolarNumber_init_2(1, rt.seq.at(PolarStepsVisual_angles(), self.choice));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\varphi = \\frac{\\pi}{3}\\)", "\\(\\varphi = \\frac{\\pi}{2}\\)", "\\(\\varphi = \\pi\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(262, rt.text(("" + ("Weg aus ") + rt.int(n) + (" Schritten von 1 nach ") + polarText(end)), ("" + ("Path of ") + rt.int(n) + (" steps from 1 to ") + polarText(end))), ((context, size) => {
let plane = PolarPlane(rt.point((size.width * 0.62), (size.height * 0.72)), 52);
Ctx_polarAxes(context, plane, size, [(-3), (-2), 2, 3]);
Ctx_polarCircle(context, plane, undefined, rt.color.tertiary, 1.5);
Ctx_polarArc(context, plane, 52, undefined, rt.seq.at(PolarStepsVisual_angles(), self.choice), SeqColor_good(), 3);
let path = rt.paths.empty();
let points = [];
$L1: for (const k of rt.iter(new rt.Range(0, n, true))) {

let part = k;
(points = rt.seq.append(points, PolarPlane_point(plane, PolarNumber_init_2(Math.pow(PolarNumber_length(factor), part), (PolarNumber_degrees(factor) * part)))));
}
(path = rt.paths.lines(path, points));
if ((n <= 20)) {
$L2: for (const p of rt.iter(points)) {

Ctx_seqLine(context, plane.origin, p, rt.alpha(SeqColor_point(), 0.25), 1);
}
}
rt.ctx.stroke(context, path, SeqColor_point(), rt.strokeStyle(3, "round", "round"));
if ((n <= 20)) {
$L3: for (const p$2 of rt.iter(rt.seq.dropLast(points))) {

Ctx_seqDot(context, p$2, SeqColor_point(), 3.2);
}
}
Ctx_seqDot(context, PolarPlane_point(plane, goal), SeqColor_good(), 5, true);
Ctx_seqDot(context, PolarPlane_point(plane, end), SeqColor_marker(), 6);
}));
let $__builder2 = SeqSlider(rt.text("Anzahl der Schritte", "Number of steps"), ("n = " + rt.seqNumber(n, 0)), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(PolarStepsVisual_counts()) - 1), true));
let $__builder3 = PolarReadout(rt.text("Endpunkt", "End point"), polarText(end, 3));
let $__builder4 = PolarReadout(rt.text("gestreckt / gedreht", "stretched / turned"), ((rt.text(("" + rt.seqNumber(stretch, 3) + ("-fach")), ("" + ("×") + rt.seqNumber(stretch, 3))) + " / ") + polarDegrees(turned, 1)));
let $__builder5 = SeqStatus(((n >= 100) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), PolarStepsVisual_status(self, n));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", n);
return $__builder0$2;
}
export function PolarStepsVisual_status(self, n) {
if ((n === 1)) {
return rt.text("Ein einziger großer Schritt senkrecht nach oben. Er dreht zu wenig und streckt zu viel. Nimm mehr Schritte.", "One big step straight up. It turns too little and stretches too much. Take more steps.");
}
if ((n < 20)) {
return rt.text("Jeder Schritt steht senkrecht auf seinem Zeiger. Je kürzer die Schritte, desto weniger wird gestreckt. Wohin wandert der gelbe Endpunkt?", "Every step is perpendicular to its pointer. The shorter the steps, the less it stretches. Where does the yellow end point go?");
}
if ((n < 100)) {
return rt.text("Der Weg schmiegt sich an den Einheitskreis. Was bleibt übrig, wenn das Strecken ganz verschwindet?", "The path hugs the unit circle. What remains when the stretching disappears completely?");
}
let name = rt.seq.at(["π/3", "π/2", "π"], self.choice); let degrees = polarDegrees(rt.seq.at(PolarStepsVisual_angles(), self.choice));
return rt.text(("" + ("Fast nur noch Drehung: Der Weg folgt dem Einheitskreis und endet beim Winkel φ = ") + name + (", also bei ") + degrees + "."), ("" + ("Almost pure rotation: the path follows the unit circle and ends at the angle φ = ") + name + (", that is ") + degrees + "."));
}
export const PolarCosineVisual = rt.struct("PolarCosineVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "phi", w: 'State', d: () => 40.0 }], { body: (self) => PolarCosineVisual_body(self) });
export function PolarCosineVisual_body(self) {
let z = PolarNumber_init_2(1, self.phi);
let second = ((self.mode === 0) ? PolarNumber_mirrored(z) : PolarNumber_init((-z.re), z.im));
let result = PolarNumber_$17(z, second);
let empty = (PolarNumber_length(result) < 0.01);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(e^{i\\varphi} + e^{-i\\varphi}\\)", "\\(e^{i\\varphi} - e^{-i\\varphi}\\)"], rt.binding(self, "mode"));
let $__builder1 = SeqPlot(262, rt.text(("" + ("Zwei Zeiger der Länge 1 und ihre Summe ") + polarText(result)), ("" + ("Two pointers of length 1 and their sum ") + polarText(result))), ((context, size) => {
let plane = PolarPlane(rt.point((size.width / 2), (size.height / 2)), 56);
Ctx_polarAxes(context, plane, size, [(-2), 2]);
Ctx_polarCircle(context, plane, undefined, rt.color.tertiary, undefined, true);
if ((self.mode === 1)) {
Ctx_polarArrow(context, plane.origin, PolarPlane_point(plane, PolarNumber_mirrored(z)), rt.alpha(rt.color.tertiary, 0.6), 2);
}
Ctx_seqLine(context, PolarPlane_point(plane, z), PolarPlane_point(plane, result), rt.alpha(SeqColor_point(), 0.6), 2, true);
Ctx_seqLine(context, PolarPlane_point(plane, second), PolarPlane_point(plane, result), rt.alpha(SeqColor_point(), 0.6), 2, true);
Ctx_polarArrow(context, plane.origin, PolarPlane_point(plane, second), rt.alpha(SeqColor_point(), 0.65), 3);
Ctx_polarArrow(context, plane.origin, PolarPlane_point(plane, z), SeqColor_point(), 3.5);
if ((!empty)) {
Ctx_polarArrow(context, plane.origin, PolarPlane_point(plane, result), SeqColor_good(), 4);
}
Ctx_seqDot(context, PolarPlane_point(plane, result), SeqColor_good(), 5.5);
if ((Math.abs(z.im) > 0.1)) {
let side = ((z.re < 0) ? (-17) : 17);
let top = PolarPlane_point(plane, z); let low = PolarPlane_point(plane, PolarNumber_mirrored(z));
Ctx_seqLabel(context, "eⁱᵠ", rt.point((top.x + side), (top.y - 13)), undefined, SeqColor_point(), 14, true);
Ctx_seqLabel(context, "e⁻ⁱᵠ", rt.point((low.x + side), (low.y + 13)), undefined, ((self.mode === 0) ? SeqColor_point() : rt.color.secondary), 14, true);
}
}));
let $__builder2 = SeqSlider(rt.text("Winkel φ", "Angle φ"), polarDegrees(self.phi), rt.binding(self, "phi"), new rt.Range(0, 180, true), 10);
let $__builder3 = PolarReadout(((self.mode === 0) ? rt.text("Summe = 2 cos φ", "Sum = 2 cos φ") : rt.text("Differenz = 2i sin φ", "Difference = 2i sin φ")), polarText(result), SeqColor_good());
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, PolarCosineVisual_status(self, empty));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.phi);
return $__builder0$2;
}
export function PolarCosineVisual_status(self, empty) {
if ((self.mode === 0)) {
return (empty ? rt.text("Bei 90° zeigen die Zeiger genau entgegengesetzt. Die Summe ist 0, denn cos 90° = 0.", "At 90° the pointers are exactly opposite. The sum is 0, because cos 90° = 0.") : rt.text("Einer zeigt so weit nach oben wie der andere nach unten. Das hebt sich weg, die Summe bleibt auf der reellen Achse. Findest du einen Winkel mit Summe 0?", "One points up as far as the other points down. That cancels, so the sum stays on the real axis. Can you find an angle with sum 0?"));
}
return (empty ? rt.text("Hier sind beide Zeiger gleich, die Differenz ist 0. Auch der Sinus ist hier 0.", "Here both pointers are equal, so the difference is 0. The sine is 0 here, too.") : rt.text("Statt abzuziehen legen wir den umgedrehten Zeiger an. Jetzt heben sich die Realteile weg, und das Ergebnis liegt auf der imaginären Achse.", "Instead of subtracting we attach the reversed pointer. Now the real parts cancel, and the result lies on the imaginary axis."));
}
export const PolarOutletVisual = rt.struct("PolarOutletVisual", 'view', [{ n: "shift", w: 'State', d: () => 30.0 }], { body: (self) => PolarOutletVisual_body(self) });
export function PolarOutletVisual_body(self) {
let first = PolarNumber_init(1, 0); let second = PolarNumber_init_2(1, self.shift);
let volts = (460 * Math.sin(((self.shift * Math.PI) / 360)));
let hit = (Math.abs((self.shift - 120)) < 1);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(176, rt.text(("" + ("Zwei Zeiger mit Winkel ") + polarDegrees(self.shift) + (" und die Verbindung ihrer Spitzen")), ("" + ("Two pointers at an angle of ") + polarDegrees(self.shift) + (" and the line between their tips"))), ((context, size) => {
let plane = PolarPlane(rt.point((size.width / 2), (size.height - 30)), 118);
Ctx_polarArc(context, plane, 24, undefined, self.shift, SeqColor_marker(), 4);
Ctx_polarArrow(context, plane.origin, PolarPlane_point(plane, second), rt.alpha(SeqColor_point(), 0.6), 3.5);
Ctx_polarArrow(context, plane.origin, PolarPlane_point(plane, first), SeqColor_point(), 3.5);
if ((self.shift > 0)) {
Ctx_polarArrow(context, PolarPlane_point(plane, second), PolarPlane_point(plane, first), SeqColor_good(), 3.5);
}
Ctx_seqLabel(context, "L1", rt.point((PolarPlane_point(plane, first).x + 6), (plane.origin.y + 15)), undefined, SeqColor_point(), 14, true);
if ((self.shift > 0)) {
let tip = PolarPlane_point(plane, second);
let y = ((self.shift > 165) ? (tip.y + 15) : Math.max(12, (tip.y - 12)));
Ctx_seqLabel(context, "L2", rt.point((tip.x - ((self.shift > 165) ? 6 : 12)), y), undefined, SeqColor_point(), 14, true);
}
}));
let $__builder1 = SeqPlot(130, rt.text("Verlauf der beiden Spannungen und ihrer Differenz", "Course of the two voltages and their difference"), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range(0, (4 * Math.PI), true), new rt.Range((-2.1), 2.1, true), size$2, 12, 10);
Ctx_seqLine(context$2, SeqScale_point(scale, 0, 0), SeqScale_point(scale, (4 * Math.PI), 0), rt.color.tertiary, 1);
let angle = ((self.shift * Math.PI) / 180);
function curve(f) {
return rt.paths.build(((path) => (path.v = rt.paths.lines(path.v, rt.seq.map(new rt.Range(0, 160, true), ((k) => {
let t = ((k * Math.PI) / 40);
return SeqScale_point(scale, t, f(t));
}))))));
}
rt.ctx.stroke(context$2, curve((($0) => Math.cos($0))), SeqColor_point(), 2.2);
rt.ctx.stroke(context$2, curve((($0$2) => Math.cos(($0$2 + angle)))), rt.alpha(SeqColor_point(), 0.5), 2.2);
rt.ctx.stroke(context$2, curve((($0$3) => (Math.cos($0$3) - Math.cos(($0$3 + angle))))), SeqColor_good(), 3);
}));
let $__builder2 = SeqSlider(rt.text("Verschiebung", "Shift"), polarDegrees(self.shift), rt.binding(self, "shift"), new rt.Range(0, 180, true), 10);
let $__builder3 = PolarReadout(rt.text("L1, L2: je 230 V.  Dazwischen:", "L1, L2: 230 V each.  Between:"), (rt.seqNumber(volts, 0) + " V"), SeqColor_good());
let $__builder4 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), PolarOutletVisual_status(self, hit));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", hit, ((_u, now) => now)), "selection", self.shift);
return $__builder0$2;
}
export function PolarOutletVisual_status(self, hit) {
if (hit) {
return rt.text("398 Volt, rund 400. Genau so sind die Leitungen im Haus verschoben: um ein Drittel einer Schwingung.", "398 volts, about 400. That is exactly how the wires in a house are shifted: by a third of an oscillation.");
}
if ((self.shift < 1)) {
return rt.text("Beide Leitungen schwingen im Gleichtakt. Zwischen ihnen liegt keine Spannung.", "Both wires oscillate in step. There is no voltage between them.");
}
if ((self.shift > 179)) {
return rt.text("Genau im Gegentakt: Die Spannungen verstärken sich zum Doppelten, 460 Volt. Das ist zu viel.", "Exactly out of step: the voltages reinforce to twice the value, 460 volts. That is too much.");
}
return rt.text("Der grüne Pfeil ist die Differenz der Zeiger, die grüne Kurve die Spannung zwischen den Leitungen. Wann sind es rund 400 Volt?", "The green arrow is the difference of the pointers, the green curve the voltage between the wires. When is it about 400 volts?");
}
