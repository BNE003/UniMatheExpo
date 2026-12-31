// Erzeugt mit `npm run port-visuals` aus LessonTrigBasicsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function trigRad(degrees) {
return ((degrees * Math.PI) / 180);
}
export const TrigPlane = rt.struct("TrigPlane", 'plain', [{ n: "origin" }, { n: "unit" }]);
export function TrigPlane_point(self, x, y) {
return rt.point((self.origin.x + (self.unit * x)), (self.origin.y - (self.unit * y)));
}
export function TrigPlane_polar(self, radius, degrees) {
return TrigPlane_point(self, (radius * Math.cos(trigRad(degrees))), (radius * Math.sin(trigRad(degrees))));
}
export function Ctx_trigCircle(self, plane, radius = 1, color, width = 2) {
let r = (plane.unit * radius);
let rect = rt.rect((plane.origin.x - r), (plane.origin.y - r), (2 * r), (2 * r));
rt.ctx.stroke(self, rt.paths.ellipse(rt.paths.empty(), rect), color, width);
}
export function Ctx_trigArc(self, plane, radius, from, to, color, width = 3) {
if (!((Math.abs((to - from)) > 0.01))) {
return;
}
let path = rt.paths.empty();
let steps = Math.max(2, (Math.trunc((Math.abs((to - from)) / 4)) + 1));
$L1: for (const k of rt.iter(new rt.Range(0, steps, true))) {

let degrees = (from + (((to - from) * k) / steps));
let p = TrigPlane_polar(plane, radius, degrees);
if ((k === 0)) {
(path = rt.paths.move(path, p));
} else {
(path = rt.paths.line(path, p));
}
}
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "butt", "round"));
}
export function Ctx_trigAxes(self, plane, reach) {
let color = rt.alpha(rt.color.tertiary, 0.7);
Ctx_seqLine(self, TrigPlane_point(plane, (-reach), 0), TrigPlane_point(plane, reach, 0), color, 1.2);
Ctx_seqLine(self, TrigPlane_point(plane, 0, (-reach)), TrigPlane_point(plane, 0, reach), color, 1.2);
}
export function Ctx_trigFill(self, points, color) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
(path = rt.paths.close(path));
rt.ctx.fill(self, path, color);
}
export function Ctx_trigRightAngle(self, corner, dx, dy) {
let path = rt.paths.empty();
(path = rt.paths.move(path, rt.point((corner.x + dx), corner.y)));
(path = rt.paths.line(path, rt.point((corner.x + dx), (corner.y + dy))));
(path = rt.paths.line(path, rt.point(corner.x, (corner.y + dy))));
rt.ctx.stroke(self, path, rt.color.secondary, 1.2);
}
export const TrigRow = rt.struct("TrigRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => TrigRow_body(self) });
export function TrigRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function trigPi(twelfths) {
if ((twelfths === 0)) {
return "0";
}
let a = Math.abs(twelfths); let b = 12;
$L1: while ((b !== 0)) {

(($t2) => { a = $t2[0]; b = $t2[1]; })([b, (a % b)]);
}
let top = Math.trunc(Math.abs(twelfths) / a); let bottom = Math.trunc(12 / a);
let text = (((top === 1) ? "π" : ("" + rt.int(top) + ("π"))) + ((bottom === 1) ? "" : ("" + ("/") + rt.int(bottom))));
return ((twelfths < 0) ? ("−" + text) : text);
}
export function trigExact(value) {
let known = [[0.5, "1/2"], [(Math.sqrt(2.0) / 2), "√2/2"], [(Math.sqrt(3.0) / 2), "√3/2"]];
let sign = ((value < 0) ? "−" : "");
$L2: for (const $i1 of rt.iter(known)) {
if (!(true)) continue; let number = $i1[0]; let name = $i1[1]; if (!((Math.abs((Math.abs(value) - number)) < 1e-6))) continue;
return ((number === 0.5) ? (sign + name) : (((sign + name) + " ≈ ") + rt.seqNumber(value, 2)));
}
let isWhole = (Math.abs((value - rt.round(value))) < 1e-6);
return ((isWhole ? "" : "≈ ") + rt.seqNumber(value, 2));
}
export const TrigWheelVisual = rt.struct("TrigWheelVisual", 'view', [{ n: "time", w: 'State', d: () => 0.0 }], { body: (self) => TrigWheelVisual_body(self) });
export function TrigWheelVisual_height(t) {
return (22 - (20 * Math.cos(((t * Math.PI) / 60))));
}
export function TrigWheelVisual_body(self) {
let t = Math.min(120, Math.max(0, self.time));
let height = TrigWheelVisual_height(t);
let mood = ((t === 40) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(262, rt.text(("" + ("Riesenrad, nach ") + rt.int(Math.trunc(t)) + (" Sekunden in ") + rt.seqNumber(height, 1) + (" Metern Höhe")), ("" + ("Ferris wheel, ") + rt.seqNumber(height, 1) + (" metres high after ") + rt.int(Math.trunc(t)) + (" seconds"))), ((context, size) => TrigWheelVisual_draw(t, context, size)));
let $__builder1 = TrigRow(rt.text(("" + ("Höhe nach ") + rt.int(Math.trunc(t)) + (" s")), ("" + ("Height after ") + rt.int(Math.trunc(t)) + (" s"))), (rt.seqNumber(height, 1) + " m"), rt.color.accentText);
let $__builder2 = SeqSlider(rt.text("Zeit", "Time"), ("" + rt.int(Math.trunc(t)) + (" s")), rt.binding(self, "time"), new rt.Range(0, 120, true), 5);
let $__builder3 = SeqStatus(mood, TrigWheelVisual_message(t));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", (t === 40), ((_u, now) => now));
return $__builder0$2;
}
export function TrigWheelVisual_message(t) {
$W2: { const $s1 = t;
if (rt.eq(0, $s1)) {
return rt.text("Du steigst ein. Schiebe die Zeit auf 40 Sekunden.", "You get on. Move the time to 40 seconds.");
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 20, false), $s1)) {
return rt.text("Unten geht es vor allem zur Seite und kaum nach oben.", "At the bottom you mostly move sideways and hardly upwards.");
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 40, false), $s1)) {
return rt.text("Neben der Achse steigst du am schnellsten. Vergleiche die Abstände der Marken.", "Beside the axle you climb fastest. Compare the gaps between the marks.");
break $W2; }
if (rt.eq(40, $s1)) {
return rt.text("32 m. Vom Aufstieg sind 30 von 40 m geschafft, drei Viertel statt zwei Drittel.", "32 m. You have climbed 30 of 40 m, three quarters instead of two thirds.");
break $W2; }
if (rt.seq.contains(new rt.Range(-Infinity, 60, false), $s1)) {
return rt.text("Nach oben hin wird es wieder langsamer.", "Towards the top it slows down again.");
break $W2; }
if (rt.eq(60, $s1)) {
return rt.text("Ganz oben, 42 m. Unten und oben liegen die Marken eng, in der Mitte weit auseinander.", "At the top, 42 m. The marks are close together at the bottom and top, far apart in the middle.");
break $W2; }
if (rt.eq(80, $s1)) {
return rt.text("Wieder 32 m, diesmal auf dem Weg nach unten. Das wird später wichtig.", "32 m again, this time on the way down. This will matter later.");
break $W2; }
if (rt.eq(120, $s1)) {
return rt.text("Eine Runde ist vorbei, du bist wieder beim Einstieg.", "One turn is over, you are back at the start.");
break $W2; }
{
return rt.text("Jetzt geht es abwärts, an denselben Höhen vorbei.", "Now you go down, passing the same heights.");
break $W2; }
}
}
export function TrigWheelVisual_draw(t, context, size) {
let unit = 5.3;
let ground = (size.height - 14);
let plane = TrigPlane(rt.point(126, (ground - (22 * unit))), unit);
let degrees = ((t * 3) - 90);
let cabin = TrigPlane_polar(plane, 20, degrees);
let ruler = (size.width - 62);
Ctx_seqLine(context, rt.point(8, ground), rt.point((size.width - 8), ground), rt.color.tertiary, 2);
$L1: for (const foot of rt.iter([(-26.0), 26.0])) {

Ctx_seqLine(context, plane.origin, rt.point((plane.origin.x + foot), ground), rt.alpha(rt.color.tertiary, 0.6), 3);
}
$L2: for (const k of rt.iter(new rt.Range(0, 12, false))) {

Ctx_seqLine(context, plane.origin, TrigPlane_polar(plane, 20, (degrees + (k * 30))), rt.alpha(rt.color.tertiary, 0.3), 1);
if ((k > 0)) {
Ctx_seqDot(context, TrigPlane_polar(plane, 20, (degrees + (k * 30))), rt.color.tertiary, 4);
}
}
Ctx_trigCircle(context, plane, 20, rt.color.tertiary, 2);
if ((t > 0)) {
Ctx_trigArc(context, plane, 20, (-90), degrees, SeqColor_marker(), 5);
}
Ctx_seqLine(context, cabin, rt.point(ruler, cabin.y), rt.alpha(SeqColor_point(), 0.7), 1.5, true);
Ctx_seqLine(context, rt.point(ruler, ground), rt.point(ruler, (ground - (44 * unit))), rt.color.tertiary, 2);
$L3: for (const mark of rt.iter(rt.seq.stride(0.0, Math.min(60, t), 10, true))) {

let y = (ground - (TrigWheelVisual_height(mark) * unit));
Ctx_seqLine(context, rt.point((ruler - 5), y), rt.point((ruler + 5), y), SeqColor_point(), 3);
Ctx_seqLabel(context, ("" + rt.int(Math.trunc(mark)) + (" s")), rt.point((ruler + 11), y), rt.unit.leading, undefined, 12, (mark === 40));
}
Ctx_seqLine(context, plane.origin, cabin, SeqColor_point(), 2.5);
Ctx_seqDot(context, plane.origin, rt.color.secondary, 4);
Ctx_seqDot(context, cabin, SeqColor_point(), 8, true);
}
export const TrigRatioVisual = rt.struct("TrigRatioVisual", 'view', [{ n: "size", w: 'State', d: () => 20.0 }, { n: "angle", w: 'State', d: () => 30.0 }, { n: "sizes", w: 'State', d: () => rt.set([20]) }], { body: (self) => TrigRatioVisual_body(self) });
export function TrigRatioVisual_body(self) {
let h = self.size; let a = self.angle;
let g = (h * Math.sin(trigRad(a)));
let ratio = Math.sin(trigRad(a));
let seen = rt.sets.union(self.sizes, [Math.trunc(h)]);
let done = ((a === 30) && (rt.seq.count(seen) >= 3));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(226, rt.text(("" + ("Rechtwinkliges Dreieck mit Winkel ") + rt.int(Math.trunc(a)) + (" Grad und Hypotenuse ") + rt.int(Math.trunc(h)) + (" Meter")), ("" + ("Right triangle with angle ") + rt.int(Math.trunc(a)) + (" degrees and hypotenuse ") + rt.int(Math.trunc(h)) + (" metres"))), ((context, canvas) => {
let plane = TrigPlane(rt.point(42, (canvas.height - 26)), 4.6);
let tip = TrigPlane_polar(plane, h, a);
let foot = rt.point(tip.x, plane.origin.y);
Ctx_trigArc(context, plane, h, 0, 90, rt.alpha(rt.color.tertiary, 0.5), 1.5);
Ctx_trigFill(context, [plane.origin, tip, foot], rt.alpha(SeqColor_point(), 0.08));
Ctx_trigRightAngle(context, foot, (-9), (-9));
Ctx_trigArc(context, plane, 5.5, 0, a, SeqColor_marker(), 4);
Ctx_seqLine(context, plane.origin, foot, SeqColor_good(), 4);
Ctx_seqLine(context, foot, tip, SeqColor_point(), 4);
Ctx_seqLine(context, plane.origin, tip, rt.color.ink, 4);
let middle = TrigPlane_polar(plane, (h / 2), a);
let away = trigRad((a + 90));
Ctx_seqLabel(context, "H", rt.point((middle.x + (15 * Math.cos(away))), (middle.y - (15 * Math.sin(away)))), undefined, rt.color.ink, 15, true);
Ctx_seqLabel(context, "G", rt.point((foot.x + 14), ((foot.y + tip.y) / 2)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "A", rt.point(((plane.origin.x + foot.x) / 2), (foot.y + 13)), undefined, SeqColor_good(), 15, true);
}));
let $__builder1 = TrigRow(rt.text("Gegenkathete G", "Opposite side G"), (rt.seqNumber(g, 1) + " m"), rt.color.accentText);
let $__builder2 = TrigRow("G : H", ((((rt.seqNumber(g, 1) + " : ") + rt.seqNumber(h, 0)) + ((Math.abs(((ratio * 1000) - rt.round((ratio * 1000)))) < 1e-6) ? " = " : " ≈ ")) + rt.seqNumber(ratio, 3)));
let $__builder3 = SeqSlider(rt.text("Radius H", "Radius H"), ("" + rt.int(Math.trunc(h)) + (" m")), ({ get: (() => self.size), set: (($0) => {
self.size = $0;
(($t1) => (self.sizes = $t1[0], $t1[1]))(rt.sets.insert(self.sizes, Math.trunc($0)));
}) }), new rt.Range(10, 40, true), 5);
let $__builder4 = SeqSlider(rt.text("Winkel", "Angle"), ("" + rt.int(Math.trunc(a)) + ("°")), rt.binding(self, "angle"), new rt.Range(10, 80, true), 5);
let $__builder5;
if (done) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Bei 30° ist G immer halb so lang wie H, egal wie groß das Rad ist. Probiere jetzt andere Winkel.", "At 30°, G is always half as long as H, no matter how large the wheel is. Now try other angles."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((a === 30)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Verändere nur den Radius. Welche Zahl bleibt stehen?", "Change only the radius. Which number stays the same?"));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Bei ") + rt.int(Math.trunc(a)) + ("° ist G : H rund ") + rt.seqNumber(ratio, 3) + (", und zwar für jeden Radius. Je steiler, desto größer.")), ("" + ("At ") + rt.int(Math.trunc(a)) + ("°, G : H is about ") + rt.seqNumber(ratio, 3) + (" for every radius. The steeper, the larger."))));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", done, ((_u, now) => now));
return $__builder0$2;
}
export const TrigArcVisual = rt.struct("TrigArcVisual", 'view', [{ n: "large", w: 'State', d: () => 0 }, { n: "threads", w: 'State', d: () => 1.0 }], { body: (self) => TrigArcVisual_body(self) });
export function TrigArcVisual_body(self) {
let raw = Math.min(6.3, Math.max(0, self.threads));
let half = (Math.abs((raw - Math.PI)) < 0.03); let full = (Math.abs((raw - (2 * Math.PI))) < 0.03);
let x = (half ? Math.PI : (full ? (2 * Math.PI) : raw));
let isLarge = (self.large === 1);
let degrees = Math.min(360, ((x * 180) / Math.PI));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("kleiner Kreis", "small circle"), rt.text("großer Kreis", "large circle")], rt.binding(self, "large"));
let $__builder1 = SeqPlot(238, rt.text(("" + ("Kreis mit ") + rt.seqNumber(x, 2) + (" Radiuslängen auf dem Rand")), ("" + ("Circle with ") + rt.seqNumber(x, 2) + (" radius lengths along its edge"))), ((context, size) => {
let plane = TrigPlane(rt.point((size.width / 2), (size.height / 2)), (isLarge ? 92 : 54));
Ctx_seqLine(context, TrigPlane_point(plane, (-1), 0), plane.origin, rt.color.tertiary, 1.2, true);
Ctx_trigCircle(context, plane, undefined, rt.color.tertiary, 2);
let whole = Math.trunc((x + 1e-9));
$L1: for (const k of rt.iter(new rt.Range(0, Math.max(0, whole), true))) {

let start = ((k * 180) / Math.PI);
let end = Math.min(degrees, (((k + 1) * 180) / Math.PI));
if (!((end > start))) {
continue $L1;
}
Ctx_trigArc(context, plane, 1, start, end, rt.alpha(SeqColor_point(), (((k % 2) === 0) ? 1 : 0.45)), 8);
if ((k < whole)) {
Ctx_seqLabel(context, ("" + rt.int((k + 1))), TrigPlane_polar(plane, (1 + (16 / plane.unit)), (start + (90 / Math.PI))), undefined, rt.color.ink, 13, true);
}
}
Ctx_seqLine(context, plane.origin, TrigPlane_point(plane, 1, 0), SeqColor_marker(), 5);
Ctx_seqLine(context, plane.origin, TrigPlane_polar(plane, 1, degrees), rt.color.secondary, 2);
Ctx_seqDot(context, plane.origin, rt.color.secondary, 3);
Ctx_seqLabel(context, rt.text("Radius", "radius"), rt.point((plane.origin.x + (plane.unit / 2)), (plane.origin.y + 12)), undefined, rt.color.secondary, 11, true);
}));
let $__builder2 = TrigRow(rt.text("Winkel in Grad", "Angle in degrees"), (((((half || full) || (x === 0)) ? "" : "≈ ") + rt.seqNumber(degrees, 0)) + "°"));
let $__builder3 = SeqSlider(rt.text("Fäden auf dem Rand", "Threads along the edge"), (((half || full) ? "≈ " : "") + rt.seqNumber(x, 2, true)), rt.binding(self, "threads"), new rt.Range(0, 6.3, true), 0.05);
let $__builder4 = SeqStatus(((half || full) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), TrigArcVisual_message(self, x, half, full, isLarge));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (half || full), ((_u, now) => now));
return $__builder0$2;
}
export function TrigArcVisual_message(self, x, half, full, large) {
if (half) {
return (large ? rt.text("Auch beim großen Kreis: etwas mehr als 3 Fäden für die Hälfte, genau π.", "Also for the large circle: a little more than 3 threads for one half, exactly π.") : rt.text("Der halbe Kreis: etwas mehr als 3 Fäden, genau π. Ändert sich das beim großen Kreis?", "Half the circle: a little more than 3 threads, exactly π. Does this change for the large circle?"));
}
if (full) {
return rt.text("Einmal herum: genau 2π, also rund 6,28 Fäden.", "Once around: exactly 2π, about 6.28 threads.");
}
if ((Math.abs((x - 1)) < 0.01)) {
return rt.text("Ein Faden, so lang wie der gelbe Radius. Das ist der Winkel 1, etwa 57°.", "One thread, as long as the yellow radius. This is the angle 1, about 57°.");
}
return ((x < Math.PI) ? rt.text("Lege weiter, bis der halbe Kreis bedeckt ist.", "Keep going until half the circle is covered.") : rt.text("Mehr als der halbe Kreis. Wie viele Fäden sind es bis ganz herum?", "More than half the circle. How many threads to get all the way around?"));
}
export const TrigUnitVisual = rt.struct("TrigUnitVisual", 'view', [{ n: "mission", w: 'State', d: () => 0 }, { n: "angle", w: 'State', d: () => 30.0 }, { n: "found", w: 'State', d: () => rt.set([]) }, { n: "checked", w: 'State', d: () => null }], { body: (self) => TrigUnitVisual_body(self) });
export const TrigUnitVisual_targets = rt.lazy(() => [rt.set([90]), rt.set([30, 150]), rt.set([45, 225])]);
export function TrigUnitVisual_body(self) {
let m = Math.min(Math.max(self.mission, 0), (rt.seq.count(TrigUnitVisual_targets()) - 1));
let degrees = Math.min(345, Math.max(0, Math.trunc(rt.round(self.angle))));
let sine = Math.sin(trigRad(degrees)); let cosine = Math.cos(trigRad(degrees));
let goal = rt.seq.at(TrigUnitVisual_targets(), m);
let hits = rt.sets.intersection(self.found, goal);
let done = rt.eq(hits, goal);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\sin\\varphi = 1\\)", "\\(\\sin\\varphi = \\frac{1}{2}\\)", "\\(\\sin\\varphi = \\cos\\varphi\\)"], ({ get: (() => self.mission), set: (($0) => {
self.mission = $0;
self.found = rt.set([]);
self.checked = null;
}) }));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Einheitskreis mit dem Punkt bei ") + rt.int(degrees) + (" Grad")), ("" + ("Unit circle with the point at ") + rt.int(degrees) + (" degrees"))), ((context, size) => {
let plane = TrigPlane(rt.point((size.width / 2), (size.height / 2)), 94);
let p = TrigPlane_point(plane, cosine, sine); let foot = TrigPlane_point(plane, cosine, 0);
Ctx_trigAxes(context, plane, 1.24);
Ctx_trigCircle(context, plane, undefined, rt.color.tertiary);
$L1: for (const hit of rt.iter(hits)) {

Ctx_seqDot(context, TrigPlane_polar(plane, 1, hit), SeqColor_good(), 6, true);
}
$L3: for (const $i2 of rt.iter([["1", 1.0, 0.0], ["−1", (-1.0), 0.0], ["1", 0.0, 1.0], ["−1", 0.0, (-1.0)]])) {
if (!(true)) continue; let text = $i2[0]; let x = $i2[1]; let y = $i2[2];
let q = TrigPlane_point(plane, x, y);
Ctx_seqLabel(context, text, rt.point((q.x + ((x === 0) ? (-12) : (x * 11))), (q.y + ((x === 0) ? ((-y) * 9) : 11))), undefined, undefined, 11);
}
Ctx_trigArc(context, plane, 0.24, 0, degrees, SeqColor_marker(), 4);
Ctx_seqLine(context, plane.origin, foot, SeqColor_good(), 5);
Ctx_seqLine(context, foot, p, SeqColor_point(), 5);
Ctx_seqLine(context, plane.origin, p, rt.color.ink, 2);
Ctx_seqDot(context, p, rt.color.ink, 6);
}));
let $__builder2 = TrigRow(rt.text("cos φ, wie weit rechts", "cos φ, how far right"), trigExact(cosine), SeqColor_good());
let $__builder3 = TrigRow(rt.text("sin φ, wie hoch", "sin φ, how high"), trigExact(sine), rt.color.accentText);
let $__builder4 = SeqSlider(rt.text("Winkel φ", "Angle φ"), ("" + rt.int(degrees) + ("°")), ({ get: (() => self.angle), set: (($0$2) => {
self.angle = $0$2;
self.checked = null;
}) }), new rt.Range(0, 345, true), 15);
let $__builder5 = SeqButton(rt.text("Diesen Winkel prüfen", "Check this angle"), "checkmark", (!done), (() => {
let now = Math.min(345, Math.max(0, Math.trunc(rt.round(self.angle))));
self.checked = now;
if (rt.seq.contains(rt.seq.at(TrigUnitVisual_targets(), Math.min(Math.max(self.mission, 0), (rt.seq.count(TrigUnitVisual_targets()) - 1))), now)) {
(($t4) => (self.found = $t4[0], $t4[1]))(rt.sets.insert(self.found, now));
}
}));
let $__builder6 = TrigUnitVisual_status(self, m, degrees, goal, hits, done);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "success", done, ((_u, now$2) => now$2));
return $__builder0$2;
}
export function TrigUnitVisual_status(self, m, degrees, goal, hits, done) {
if (done) {
$W2: { const $s1 = m;
if (rt.eq(0, $s1)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Nur ganz oben ist die Höhe 1. Es gibt pro Umdrehung einen einzigen Winkel.", "Only at the very top is the height 1. There is a single angle per turn."));
break $W2; }
if (rt.eq(1, $s1)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("30° und 150°. Beide Punkte liegen gleich hoch, einer rechts und einer links.", "30° and 150°. Both points are equally high, one on the right and one on the left."));
break $W2; }
{
return SeqStatus(SeqStatus_Mood.good, rt.text("45° und 225°. Einmal sind beide Werte positiv, einmal beide negativ.", "45° and 225°. Once both values are positive, once both are negative."));
break $W2; }
}
}
{ let $c3, checked; if (($c3 = self.checked, true) && $c3 != null && (checked = $c3, true) && (checked === degrees)) {
return (rt.seq.contains(goal, checked) ? SeqStatus(SeqStatus_Mood.good, rt.text(("" + rt.int(checked) + ("° passt. Es gibt noch einen zweiten Winkel.")), ("" + rt.int(checked) + ("° works. There is a second angle.")))) : SeqStatus(SeqStatus_Mood.bad, rt.text(("" + rt.int(checked) + ("° passt nicht. Vergleiche die beiden Werte mit der Aufgabe.")), ("" + rt.int(checked) + ("° does not work. Compare the two values with the task.")))));
} }
let task = [rt.text("Bei welchem Winkel ist der Sinus gleich 1?", "At which angle is the sine equal to 1?"), rt.text("Bei welchen Winkeln ist die Höhe genau 1/2?", "At which angles is the height exactly 1/2?"), rt.text("Bei welchen Winkeln sind Sinus und Kosinus gleich, auch im Vorzeichen?", "At which angles are sine and cosine equal, including the sign?")];
return SeqStatus(SeqStatus_Mood.neutral, rt.seq.at(task, m));
}
export const TrigUnrollVisual = rt.struct("TrigUnrollVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 2.0 }], { body: (self) => TrigUnrollVisual_body(self) });
export function TrigUnrollVisual_body(self) {
let cosine = (self.choice === 1);
let step = Math.min(24, Math.max(0, Math.trunc(rt.round(self.position))));
let x = ((step * Math.PI) / 12);
let value = (cosine ? Math.cos(x) : Math.sin(x));
let tint = (cosine ? SeqColor_good() : SeqColor_point());
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\sin x\\)", "\\(\\cos x\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(176, rt.text(("" + ("Einheitskreis und Graph, Wert bei ") + trigPi(step) + (" ist ") + rt.seqNumber(value, 2)), ("" + ("Unit circle and graph, value at ") + trigPi(step) + (" is ") + rt.seqNumber(value, 2))), ((context, size) => {
let plane = TrigPlane(rt.point(60, 82), 46);
let left = 134; let width = ((size.width - left) - 18);
function at(t, y) {
return rt.point((left + (width * (t / (2 * Math.PI)))), (82 - (46 * y)));
}
Ctx_trigAxes(context, plane, 1.12);
Ctx_trigCircle(context, plane, undefined, rt.color.tertiary);
Ctx_seqLine(context, at(0, 0), at((2 * Math.PI), 0), rt.color.tertiary, 1.2);
Ctx_seqLine(context, at(0, (-1.12)), at(0, 1.12), rt.color.tertiary, 1.2);
$L2: for (const $i1 of rt.iter([["1", 1.0], ["−1", (-1.0)]])) {
if (!(true)) continue; let text = $i1[0]; let y$2 = $i1[1];
Ctx_seqLabel(context, text, rt.point((left - 7), (at(0, y$2).y - (y$2 * 10))), rt.unit.trailing);
}
$L3: for (const k of rt.iter([0, 6, 12, 18, 24])) {

let q = at(((k * Math.PI) / 12), 0);
Ctx_seqLine(context, rt.point(q.x, (q.y - 3)), rt.point(q.x, (q.y + 3)), rt.color.tertiary, 1.2);
Ctx_seqLabel(context, trigPi(k), rt.point(q.x, (size.height - 14)));
}
$L5: for (const $i4 of rt.iter([[(2 * Math.PI), rt.alpha(tint, 0.22), 2.0], [x, tint, 3.5]])) {
if (!(true)) continue; let end = $i4[0]; let color = $i4[1]; let line = $i4[2]; if (!((end > 0))) continue;
let path = rt.paths.empty();
let count = Math.max(2, Math.trunc((end * 14)));
$L6: for (const k$2 of rt.iter(new rt.Range(0, count, true))) {

let t$2 = ((end * k$2) / count);
let q$2 = at(t$2, (cosine ? Math.cos(t$2) : Math.sin(t$2)));
if ((k$2 === 0)) {
(path = rt.paths.move(path, q$2));
} else {
(path = rt.paths.line(path, q$2));
}
}
rt.ctx.stroke(context, path, color, rt.strokeStyle(line, "round", "round"));
}
let p = TrigPlane_point(plane, Math.cos(x), Math.sin(x));
Ctx_trigArc(context, plane, 1, 0, (step * 15), SeqColor_marker(), 4);
Ctx_seqLine(context, plane.origin, p, rt.color.secondary, 1.5);
if (cosine) {
Ctx_seqLine(context, plane.origin, TrigPlane_point(plane, Math.cos(x), 0), tint, 5);
} else {
Ctx_seqLine(context, TrigPlane_point(plane, Math.cos(x), 0), p, tint, 5);
Ctx_seqLine(context, p, at(x, value), rt.alpha(tint, 0.6), 1.2, true);
}
Ctx_seqLine(context, at(x, 0), at(x, value), tint, 5);
Ctx_seqDot(context, p, rt.color.ink, 5);
Ctx_seqDot(context, at(x, value), tint, 6);
}));
let $__builder2 = TrigRow((cosine ? rt.text("cos x, wie weit rechts", "cos x, how far right") : rt.text("sin x, wie hoch", "sin x, how high")), trigExact(value), (cosine ? SeqColor_good() : rt.color.accentText));
let $__builder3 = SeqSlider(rt.text("Winkel x", "Angle x"), trigPi(step), rt.binding(self, "position"), new rt.Range(0, 24, true));
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, TrigUnrollVisual_message(self, step, cosine));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export function TrigUnrollVisual_message(self, step, cosine) {
let phase = ((step + (cosine ? 6 : 0)) % 12);
if ((phase === 6)) {
return (cosine ? rt.text("Flach: Der Punkt läuft gerade senkrecht. Nach rechts oder links bewegt er sich kaum.", "Flat: the point is moving vertically. It hardly moves left or right.") : rt.text("Flach: Der Punkt läuft gerade waagerecht. Seine Höhe ändert sich kaum.", "Flat: the point is moving horizontally. Its height hardly changes."));
}
if ((phase === 0)) {
return (cosine ? rt.text("Am steilsten: Der Punkt läuft gerade waagerecht. Der Kosinus ändert sich hier am schnellsten.", "Steepest: the point is moving horizontally. The cosine changes fastest here.") : rt.text("Am steilsten: Der Punkt läuft gerade senkrecht. Die Höhe ändert sich hier am schnellsten.", "Steepest: the point is moving vertically. The height changes fastest here."));
}
let value = (cosine ? Math.cos(((step * Math.PI) / 12)) : Math.sin(((step * Math.PI) / 12)));
let next = (cosine ? Math.cos((((step + 1) * Math.PI) / 12)) : Math.sin((((step + 1) * Math.PI) / 12)));
return ((next > value) ? rt.text("Die Kurve steigt. In welche Richtung läuft der Punkt gerade?", "The curve is rising. Which way is the point moving?") : rt.text("Die Kurve fällt. In welche Richtung läuft der Punkt gerade?", "The curve is falling. Which way is the point moving?"));
}
export const TrigFitVisual = rt.struct("TrigFitVisual", 'view', [{ n: "job", w: 'State', d: () => 0 }, { n: "parameter", w: 'State', d: () => 0 }, { n: "wave", w: 'State', d: () => TrigFitVisual_Wave(2, 1, 8, 0) }], { body: (self) => TrigFitVisual_body(self) });
export const TrigFitVisual_Wave = rt.struct("TrigFitVisual_Wave", 'plain', [{ n: "middle" }, { n: "amplitude" }, { n: "period" }, { n: "shift" }]);
export const TrigFitVisual_Job = rt.struct("TrigFitVisual_Job", 'plain', [{ n: "goal" }, { n: "start" }, { n: "end" }, { n: "top" }, { n: "step" }, { n: "hours" }, { n: "xTicks" }, { n: "yTicks" }, { n: "middles" }, { n: "amplitudes" }, { n: "unit" }]);
export const TrigFitVisual_jobs = rt.lazy(() => [TrigFitVisual_Job(TrigFitVisual_Wave(3, 2, 12, 3), TrigFitVisual_Wave(2, 1, 8, 0), 24, 6.4, 0.5, [0, 3, 6, 9, 12, 15, 18, 21, 24], [0, 6, 12, 18, 24], [0, 1, 3, 5], new rt.Range(1, 5, true), new rt.Range(0.5, 3, true), "m"), TrigFitVisual_Job(TrigFitVisual_Wave(15, 6, 24, 9), TrigFitVisual_Wave(12, 3, 16, 4), 24, 25, 1, [0, 3, 6, 9, 12, 15, 18, 21, 24], [0, 6, 12, 18, 24], [0, 9, 15, 21], new rt.Range(8, 18, true), new rt.Range(1, 9, true), "°C")]);
export function TrigFitVisual_value(w, x) {
return (w.middle + (w.amplitude * Math.sin((((2 * Math.PI) / Math.max(1, w.period)) * (x - w.shift)))));
}
export function TrigFitVisual_select(self, index) {
self.job = index;
self.parameter = 0;
self.wave = rt.seq.at(TrigFitVisual_jobs(), Math.min(Math.max(index, 0), (rt.seq.count(TrigFitVisual_jobs()) - 1))).start;
}
export function TrigFitVisual_body(self) {
let task = rt.seq.at(TrigFitVisual_jobs(), Math.min(Math.max(self.job, 0), (rt.seq.count(TrigFitVisual_jobs()) - 1)));
let now = self.wave;
let hits = rt.seq.filter(task.hours, (($0) => (Math.abs((TrigFitVisual_value(now, $0) - TrigFitVisual_value(task.goal, $0))) < (0.01 * task.top))));
let done = rt.eq(now, task.goal);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Hafen", "Harbour"), rt.text("Sommertag", "Summer day")], ({ get: (() => self.job), set: (($0$2) => TrigFitVisual_select(self, $0$2)) }));
let $__builder1 = SeqPlot(196, rt.text(("" + ("Messpunkte und einstellbare Welle, ") + rt.int(rt.seq.count(hits)) + (" von ") + rt.int(rt.seq.count(task.hours)) + (" Punkten getroffen")), ("" + ("Measured points and adjustable wave, ") + rt.int(rt.seq.count(hits)) + (" of ") + rt.int(rt.seq.count(task.hours)) + (" points hit"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.9), task.end, true), new rt.Range(((-0.04) * task.top), task.top, true), size);
Ctx_seqAxes(context, scale, task.xTicks, task.yTicks, 0);
Ctx_seqLine(context, SeqScale_point(scale, (-0.9), now.middle), SeqScale_point(scale, task.end, now.middle), rt.color.secondary, 1.2, true);
let path = rt.paths.empty();
$L1: for (const k of rt.iter(new rt.Range(0, 160, true))) {

let x = ((task.end * k) / 160);
let q = SeqScale_point(scale, x, TrigFitVisual_value(now, x));
if ((k === 0)) {
(path = rt.paths.move(path, q));
} else {
(path = rt.paths.line(path, q));
}
}
rt.ctx.stroke(context, path, SeqColor_marker(), rt.strokeStyle(4, "round", "round"));
$L2: for (const hour of rt.iter(task.hours)) {

Ctx_seqDot(context, SeqScale_point(scale, hour, TrigFitVisual_value(task.goal, hour)), (rt.seq.contains(hits, hour) ? SeqColor_good() : SeqColor_point()), 5);
}
Ctx_seqLabel(context, task.unit, rt.point((scale.left + 4), 9), rt.unit.leading, undefined, 11, true);
Ctx_seqLabel(context, rt.text("Uhr", "h"), rt.point(SeqScale_x_2(scale, 21), (size.height - 9)), undefined, undefined, 11);
}));
let $__builder2 = rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(TrigFitVisual_formula(self, now)), rt.appFont(17, "bold")), rt.color.ink), 1), 0.7), undefined, undefined, Infinity);
let $__builder3 = SeqChips([rt.text("Mitte", "Middle"), rt.text("Amplitude", "Amplitude"), rt.text("Periode", "Period"), rt.text("Verschiebung", "Shift")], rt.binding(self, "parameter"));
let $__builder4 = TrigFitVisual_slider(self, task);
let $__builder5;
if (done) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle Punkte getroffen. Diese eine Zeile ersetzt die ganze Tabelle.", "All points hit. This one line replaces the whole table."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, TrigFitVisual_hint(self, now, task));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", done, ((_u, now$2) => now$2));
return $__builder0$2;
}
export function TrigFitVisual_slider(self, task) {
let $__builder0;
$W2: { const $s1 = self.parameter;
if (rt.eq(0, $s1)) {
let $__builder1 = SeqSlider(rt.text("Mitte", "Middle"), ((rt.seqNumber(self.wave.middle, 1) + " ") + task.unit), rt.subBinding(rt.binding(self, "wave"), (x) => x.middle, (x, v) => rt.w(x, "middle", v)), task.middles, task.step);
let $__builder2 = $__builder1;
$__builder0 = rt.v.either(0, rt.v.either(0, $__builder2));
break $W2; }
if (rt.eq(1, $s1)) {
let $__builder3 = SeqSlider(rt.text("Amplitude", "Amplitude"), ((rt.seqNumber(self.wave.amplitude, 1) + " ") + task.unit), rt.subBinding(rt.binding(self, "wave"), (x) => x.amplitude, (x, v) => rt.w(x, "amplitude", v)), task.amplitudes, task.step);
let $__builder4 = $__builder3;
$__builder0 = rt.v.either(0, rt.v.either(1, $__builder4));
break $W2; }
if (rt.eq(2, $s1)) {
let $__builder5 = SeqSlider(rt.text("Periode", "Period"), (rt.seqNumber(self.wave.period, 0) + " h"), rt.subBinding(rt.binding(self, "wave"), (x) => x.period, (x, v) => rt.w(x, "period", v)), new rt.Range(6, 28, true), 2);
let $__builder6 = $__builder5;
$__builder0 = rt.v.either(1, rt.v.either(0, $__builder6));
break $W2; }
{
let $__builder7 = SeqSlider(rt.text("Verschiebung", "Shift"), (rt.seqNumber(self.wave.shift, 0) + " h"), rt.subBinding(rt.binding(self, "wave"), (x) => x.shift, (x, v) => rt.w(x, "shift", v)), new rt.Range(0, 12, true));
let $__builder8 = $__builder7;
$__builder0 = rt.v.either(1, rt.v.either(1, $__builder8));
break $W2; }
}
return $__builder0;
}
export function TrigFitVisual_formula(self, w) {
let period = Math.max(1, Math.trunc(w.period));
let a = 2; let b = period;
$L1: while ((b !== 0)) {

(($t2) => { a = $t2[0]; b = $t2[1]; })([b, (a % b)]);
}
let top = Math.trunc(2 / a); let bottom = Math.trunc(period / a);
let factor = (((top === 1) ? "π" : ("" + rt.int(top) + ("π"))) + ((bottom === 1) ? "" : ("" + ("/") + rt.int(bottom))));
let inside = ((w.shift === 0) ? "x" : ("" + "(x − " + rt.seqNumber(w.shift, 0) + (")")));
return ("" + rt.seqNumber(w.amplitude, 1) + (" · sin(") + factor + (" · ") + inside + (") + ") + rt.seqNumber(w.middle, 1));
}
export function TrigFitVisual_hint(self, w, task) {
if (!rt.eq(w.middle, task.goal.middle)) {
return rt.text("Beginne mit der Mitte: genau zwischen dem höchsten und dem tiefsten Punkt.", "Start with the middle: exactly between the highest and the lowest point.");
}
if (!rt.eq(w.amplitude, task.goal.amplitude)) {
return rt.text("Die Mitte stimmt. Wie weit ist es von dort bis zum höchsten Punkt? Das ist die Amplitude.", "The middle is right. How far is it from there to the highest point? That is the amplitude.");
}
if (!rt.eq(w.period, task.goal.period)) {
return rt.text("Die Höhen passen. Wie lange dauert es von einem Tal bis zum nächsten? Das ist die Periode.", "The heights fit. How long from one low to the next? That is the period.");
}
return rt.text("Die Form stimmt schon. Schiebe sie, bis sie dort steigend durch die Mitte läuft, wo es die Punkte tun.", "The shape is right. Shift it until it rises through the middle where the points do.");
}
export const TrigLevelVisual = rt.struct("TrigLevelVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "level", w: 'State', d: () => 0.2 }], { body: (self) => TrigLevelVisual_body(self) });
export function TrigLevelVisual_body(self) {
let cosine = (self.choice === 1);
let c = (rt.round((self.level * 10)) / 10);
let angles = TrigLevelVisual_angles(c, cosine);
let tint = (cosine ? SeqColor_good() : SeqColor_point());
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\sin x = c\\)", "\\(\\cos x = c\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(252, rt.text(("" + ("Einheitskreis mit Linie bei ") + rt.seqNumber(c, 1) + (", ") + rt.int(rt.seq.count(angles)) + (" Treffer")), ("" + ("Unit circle with a line at ") + rt.seqNumber(c, 1) + (", ") + rt.int(rt.seq.count(angles)) + (" hits"))), ((context, size) => {
let plane = TrigPlane(rt.point((size.width / 2), (size.height / 2)), 86);
Ctx_trigAxes(context, plane, 1.38);
Ctx_trigCircle(context, plane, undefined, rt.color.tertiary);
let a = (cosine ? TrigPlane_point(plane, c, (-1.38)) : TrigPlane_point(plane, (-1.72), c));
let b = (cosine ? TrigPlane_point(plane, c, 1.38) : TrigPlane_point(plane, 1.72, c));
Ctx_seqLine(context, a, b, SeqColor_marker(), 4);
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(angles))) {
if (!(true)) continue; let index = $i1[0]; let angle = $i1[1];
let p = TrigPlane_polar(plane, 1, angle);
let foot = (cosine ? TrigPlane_point(plane, 0, Math.sin(trigRad(angle))) : TrigPlane_point(plane, Math.cos(trigRad(angle)), 0));
Ctx_seqLine(context, foot, p, rt.alpha(tint, 0.45), 3);
Ctx_trigArc(context, plane, ((index === 0) ? 0.24 : 0.36), 0, angle, rt.alpha(tint, ((index === 0) ? 1 : 0.5)), 3);
Ctx_seqLine(context, plane.origin, p, rt.color.secondary, 1.5);
Ctx_seqDot(context, p, tint, 7);
let sideways = (cosine ? ((c >= 0) ? 24 : (-24)) : (((angle <= 90) || (angle > 270)) ? 22 : (-22)));
let upwards = ((cosine ? ((angle < 180) || (Math.abs(c) === 1)) : (c >= 0)) ? (-15) : 15);
Ctx_seqLabel(context, (rt.seqNumber(angle, 0) + "°"), rt.point((p.x + sideways), (p.y + upwards)), undefined, rt.color.ink, 13, true);
}
}));
let $__builder2 = SeqSlider((cosine ? rt.text("Wie weit rechts?", "How far right?") : rt.text("Wie hoch?", "How high?")), ("c = " + rt.seqNumber(c, 1)), rt.binding(self, "level"), new rt.Range((-1.2), 1.2, true), 0.1);
let $__builder3 = SeqStatus(((rt.seq.count(angles) === 2) ? SeqStatus_Mood.good : (rt.seq.isEmpty(angles) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), TrigLevelVisual_message(self, c, angles, cosine));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", rt.seq.count(angles));
return $__builder0$2;
}
export function TrigLevelVisual_angles(c, cosine) {
if ((Math.abs(c) > 1.0001)) {
return [];
}
let safe = Math.min(1, Math.max((-1), c));
if (cosine) {
let first = ((Math.acos(safe) * 180) / Math.PI);
return ((Math.abs(safe) === 1) ? [first] : [first, (360 - first)]);
}
let first$2 = ((Math.asin(safe) * 180) / Math.PI);
if ((safe === 1)) {
return [90];
}
if ((safe === (-1))) {
return [270];
}
return ((safe >= 0) ? [first$2, (180 - first$2)] : [(180 - first$2), (360 + first$2)]);
}
export function TrigLevelVisual_message(self, c, angles, cosine) {
let name = (cosine ? "cos" : "sin");
let rounded = rt.seq.some(angles, (($0) => (Math.abs(($0 - rt.round($0))) > 1e-6)));
let about = (rounded ? rt.text("rund ", "about ") : "");
let $c1, first; let $c2, last; if (!(($c1 = rt.seq.first(angles), true) && $c1 != null && (first = $c1, true) && ($c2 = rt.seq.last(angles), true) && $c2 != null && (last = $c2, true))) {
return rt.text(("" + ("Die Linie geht am Kreis vorbei. ") + name + (" x = ") + rt.seqNumber(c, 1) + (" hat keine Lösung.")), ("" + ("The line misses the circle. ") + name + (" x = ") + rt.seqNumber(c, 1) + (" has no solution.")));
}
if ((rt.seq.count(angles) === 1)) {
return rt.text(("" + ("Die Linie berührt den Kreis nur. Eine einzige Lösung pro Umdrehung, bei ") + rt.seqNumber(first, 0) + ("°.")), ("" + ("The line only touches the circle. A single solution per turn, at ") + rt.seqNumber(first, 0) + ("°.")));
}
if (cosine) {
return rt.text(("" + ("Zwei Treffer, übereinander: ") + about + rt.seqNumber(first, 0) + ("° und ") + rt.seqNumber(last, 0) + ("°. Zusammen sind das 360°.")), ("" + ("Two hits, one above the other: ") + about + rt.seqNumber(first, 0) + ("° and ") + rt.seqNumber(last, 0) + ("°. Together that is 360°.")));
}
return rt.text(("" + ("Zwei Treffer, nebeneinander: ") + about + rt.seqNumber(first, 0) + ("° und ") + rt.seqNumber(last, 0) + ("°. Zusammen sind das ") + rt.int(((c >= 0) ? 180 : 540)) + ("°.")), ("" + ("Two hits, side by side: ") + about + rt.seqNumber(first, 0) + ("° and ") + rt.seqNumber(last, 0) + ("°. Together that is ") + rt.int(((c >= 0) ? 180 : 540)) + ("°.")));
}
export const TrigSumVisual = rt.struct("TrigSumVisual", 'view', [{ n: "a", w: 'State', d: () => 30.0 }, { n: "b", w: 'State', d: () => 45.0 }], { body: (self) => TrigSumVisual_body(self) });
export function TrigSumVisual_body(self) {
let first = (Math.cos(trigRad(self.b)) * Math.sin(trigRad(self.a)));
let second = (Math.sin(trigRad(self.b)) * Math.cos(trigRad(self.a)));
let naive = (Math.sin(trigRad(self.a)) + Math.sin(trigRad(self.b)));
let da = self.a; let db = self.b;
let equal = ((self.a === 0) || (self.b === 0));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(246, rt.text(("" + ("Drehung um ") + rt.int(Math.trunc(self.a)) + (" und ") + rt.int(Math.trunc(self.b)) + (" Grad, wahre Höhe ") + rt.seqNumber((first + second), 2) + (", Summe der Sinuswerte ") + rt.seqNumber(naive, 2)), ("" + ("Rotation by ") + rt.int(Math.trunc(self.a)) + (" and ") + rt.int(Math.trunc(self.b)) + (" degrees, true height ") + rt.seqNumber((first + second), 2) + (", sum of the sines ") + rt.seqNumber(naive, 2))), ((context, size) => {
let plane = TrigPlane(rt.point(22, (size.height - 28)), 144);
let bend = TrigPlane_polar(plane, Math.cos(trigRad(db)), da);
let tip = TrigPlane_polar(plane, 1, (da + db));
Ctx_trigArc(context, plane, 1, 0, 90, rt.color.tertiary, 1.5);
Ctx_seqLine(context, plane.origin, rt.point((size.width - 8), plane.origin.y), rt.color.tertiary, 1.2);
Ctx_trigArc(context, plane, 0.22, 0, da, SeqColor_marker(), 4);
Ctx_trigArc(context, plane, 0.3, da, (da + db), rt.alpha(SeqColor_point(), 0.5), 4);
Ctx_seqLine(context, plane.origin, tip, rt.color.secondary, 1.5);
Ctx_seqLine(context, plane.origin, bend, SeqColor_point(), 4);
Ctx_seqLine(context, bend, tip, rt.alpha(SeqColor_point(), 0.5), 4);
Ctx_seqLine(context, bend, rt.point(bend.x, plane.origin.y), rt.alpha(SeqColor_point(), 0.7), 1.2, true);
Ctx_seqDot(context, tip, rt.color.ink, 5);
Ctx_seqLine(context, tip, rt.point(196, tip.y), rt.color.tertiary, 1.2, true);
let base = plane.origin.y;
function bar(x, parts) {
let floor = base;
$L2: for (const $i1 of rt.iter(parts)) {
if (!(true)) continue; let value = $i1[0]; let color = $i1[1]; if (!((value > 0.0005))) continue;
let height = (144 * value);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((x - 19), (floor - height), 38, height)), color);
(floor = (floor - height));
}
}
bar(215, [[first, SeqColor_point()], [second, rt.alpha(SeqColor_point(), 0.5)]]);
bar(282, [[Math.sin(trigRad(da)), SeqColor_bad()], [Math.sin(trigRad(db)), rt.alpha(SeqColor_bad(), 0.55)]]);
Ctx_seqLabel(context, "sin(a+b)", rt.point(212, (base + 13)), undefined, rt.color.ink, 12, true);
Ctx_seqLabel(context, "sin a + sin b", rt.point(281, (base + 13)), undefined, rt.color.ink, 12, true);
}));
let $__builder1 = TrigRow(("" + "sin(a + b) = sin " + rt.int(Math.trunc((self.a + self.b))) + ("°")), rt.seqNumber((first + second), 2, true), rt.color.accentText);
let $__builder2 = TrigRow(("" + ("sin ") + rt.int(Math.trunc(self.a)) + ("° + sin ") + rt.int(Math.trunc(self.b)) + ("°")), rt.seqNumber(naive, 2, true), SeqColor_bad());
let $__builder3 = SeqSlider(rt.text("Erster Winkel a", "First angle a"), ("" + rt.int(Math.trunc(self.a)) + ("°")), rt.binding(self, "a"), new rt.Range(0, 45, true), 15);
let $__builder4 = SeqSlider(rt.text("Zweiter Winkel b", "Second angle b"), ("" + rt.int(Math.trunc(self.b)) + ("°")), rt.binding(self, "b"), new rt.Range(0, 45, true), 15);
let $__builder5;
if (equal) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Gleich hoch. Das klappt nur, weil einer der Winkel 0° ist.", "Equally high. This only works because one of the angles is 0°."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((naive > 1)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text("Die orange Säule ist sogar höher als 1. So hoch liegt kein Punkt auf dem Kreis.", "The orange bar is even higher than 1. No point on the circle is that high."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.bad, rt.text("Orange ist zu hoch. Wie musst du a oder b wählen, damit beide gleich sind?", "Orange is too high. How must you choose a or b to make them equal?"));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
export const TrigCosineVisual = rt.struct("TrigCosineVisual", 'view', [{ n: "angle", w: 'State', d: () => 90.0 }], { body: (self) => TrigCosineVisual_body(self) });
export function TrigCosineVisual_body(self) {
let gamma = self.angle;
let square = (89 - (80 * Math.cos(trigRad(gamma))));
let side = Math.sqrt(Math.max(0, square));
let difference = (square - 89);
let right = (gamma === 90); let seven = (gamma === 60);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(232, rt.text(("" + ("Dreieck mit den Seiten 5 und 8 und dem Winkel ") + rt.int(Math.trunc(gamma)) + (" Grad dazwischen")), ("" + ("Triangle with sides 5 and 8 and an angle of ") + rt.int(Math.trunc(gamma)) + (" degrees between them"))), ((context, size) => {
let plane = TrigPlane(rt.point(126, 130), 19);
let end = TrigPlane_point(plane, 8, 0); let tip = TrigPlane_polar(plane, 5, gamma);
Ctx_trigFill(context, [plane.origin, end, tip], rt.alpha(SeqColor_point(), 0.08));
Ctx_trigArc(context, plane, 1.3, 0, gamma, SeqColor_marker(), 4);
Ctx_seqLine(context, tip, end, SeqColor_point(), 4);
Ctx_seqLine(context, plane.origin, end, rt.color.ink, 3);
Ctx_seqLine(context, plane.origin, tip, rt.color.ink, 3);
Ctx_seqLabel(context, "b = 8", rt.point(((plane.origin.x + end.x) / 2), (plane.origin.y + 13)), undefined, rt.color.ink, 13, true);
let middle = TrigPlane_polar(plane, 2.6, gamma);
let away = trigRad((gamma + 90));
Ctx_seqLabel(context, "a = 5", rt.point((middle.x + (25 * Math.cos(away))), (middle.y - (14 * Math.sin(away)))), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(context, "c", rt.point((((tip.x * 0.4) + (end.x * 0.6)) + 8), (((tip.y * 0.4) + (end.y * 0.6)) - 11)), undefined, SeqColor_point(), 15, true);
let left = 66;
let scale = (((size.width - left) - 14) / 172);
let rows = [["a² + b²", 89, rt.color.tertiary, 166], ["c²", square, SeqColor_point(), 196]];
$L2: for (const $i1 of rt.iter(rows)) {
if (!(true)) continue; let name = $i1[0]; let value = $i1[1]; let color = $i1[2]; let y = $i1[3];
Ctx_seqLabel(context, name, rt.point((left - 8), (y + 10)), rt.unit.trailing, rt.color.ink, 13, true);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect(left, y, Math.max(2, (value * scale)), 20), 4), color);
}
let pythagoras = (left + (89 * scale));
Ctx_seqLine(context, rt.point(pythagoras, 160), rt.point(pythagoras, 222), rt.color.secondary, 1.5, true);
}));
let $__builder1 = TrigRow("c²", ((((Math.abs((square - rt.round(square))) < 1e-6) ? "" : "≈ ") + rt.seqNumber(square, 1)) + (right ? " = 25 + 64" : ((difference < 0) ? (" = 89 − " + rt.seqNumber((-difference), 1)) : (" = 89 + " + rt.seqNumber(difference, 1))))), rt.color.accentText);
let $__builder2 = TrigRow("c", ((seven ? "" : "≈ ") + rt.seqNumber(side, 2)));
let $__builder3 = SeqSlider(rt.text("Winkel γ", "Angle γ"), ("" + rt.int(Math.trunc(gamma)) + ("°")), rt.binding(self, "angle"), new rt.Range(10, 170, true), 10);
let $__builder4;
if (right) {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Rechter Winkel: Pythagoras stimmt genau. Und jetzt in beide Richtungen.", "Right angle: Pythagoras holds exactly. Now try both directions."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if (seven) {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, rt.text("c² = 49, also c = 7. Abgezogen wurde genau die Hälfte von 80, und cos 60° = 1/2.", "c² = 49, so c = 7. Exactly half of 80 was subtracted, and cos 60° = 1/2."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else if ((gamma < 90)) {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Kleiner als 90°: c² ist kleiner als a² + b². Es wird etwas abgezogen.", "Less than 90°: c² is smaller than a² + b². Something is subtracted."));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, rt.v.either(0, $__builder10));
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Größer als 90°: c² ist größer als a² + b². Es kommt etwas dazu.", "More than 90°: c² is larger than a² + b². Something is added."));
let $__builder12 = $__builder11;
$__builder4 = rt.v.either(1, rt.v.either(1, $__builder12));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", seven, ((_u, now) => now));
return $__builder0$2;
}
