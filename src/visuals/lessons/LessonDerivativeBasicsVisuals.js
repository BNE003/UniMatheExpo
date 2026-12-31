// Erzeugt mit `npm run port-visuals` aus LessonDerivativeBasicsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function DifTour_height(x) {
return ((x * x) * (6 - x));
}
export function DifTour_slope(x) {
return ((3 * x) * (4 - x));
}
export function Ctx_difCurve(self, scale, from, to, color, width = 3, f) {
if (!((to > from))) {
return;
}
let steps = 90;
let path = rt.paths.empty();
$L1: for (const i of rt.iter(new rt.Range(0, steps, true))) {

let x = (from + (((to - from) * i) / steps));
let p = SeqScale_point(scale, x, f(x));
if ((i === 0)) {
(path = rt.paths.move(path, p));
} else {
(path = rt.paths.line(path, p));
}
}
let clipped = self;
let top = SeqScale_y_2(scale, scale.y.upperBound); let bottom = SeqScale_y_2(scale, scale.y.lowerBound);
(clipped = rt.ctx.clip(clipped, rt.paths.rect(rt.paths.empty(), rt.rect(0, top, scale.size.width, (bottom - top)))));
rt.ctx.stroke(clipped, path, color, rt.strokeStyle(width, "round", "round"));
}
export function Ctx_difTangent(self, scale, x0, y0, slope, reach, color, width = 3, dashed = false) {
let clipped = self;
(clipped = rt.ctx.clip(clipped, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (scale.size.width - scale.left), (scale.size.height - scale.bottom)))));
Ctx_seqLine(clipped, SeqScale_point(scale, (x0 - reach), (y0 - (slope * reach))), SeqScale_point(scale, (x0 + reach), (y0 + (slope * reach))), color, width, dashed);
}
export const DifRow = rt.struct("DifRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => DifRow_body(self) });
export function DifRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(15, "semibold")), rt.color.secondary), 1), 0.7);
let $__builder1 = rt.v.spacer(6);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const DifCell = rt.struct("DifCell", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => DifCell_body(self) });
export function DifCell_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.vstack(undefined, 3, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(12, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(15, "bold"))), self.color);
return rt.v.block($__builder0, $__builder1);
})), 1), 0.7), undefined, undefined, Infinity, 50), rt.v.fill(rt.v.rounded(12), rt.color.background)), "combine");
return $__builder0$2;
}
export function difSigned(value, digits) {
return (((value > 0) ? "+" : "") + rt.seqNumber(value, digits));
}
export const DifRideVisual = rt.struct("DifRideVisual", 'view', [{ n: "start", w: 'State', d: () => 0.0 }], { body: (self) => DifRideVisual_body(self) });
export function DifRideVisual_body(self) {
let a = self.start;
let b = (a + 1);
let gain = (DifTour_height(b) - DifTour_height(a));
let best = (a === 1.5);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Höhenprofil der Tour. Der Abschnitt von Kilometer ") + rt.seqNumber(a, 1) + (" bis ") + rt.seqNumber(b, 1) + (" ist markiert.")), ("" + ("Height profile of the tour. The section from kilometre ") + rt.seqNumber(a, 1) + (" to ") + rt.seqNumber(b, 1) + (" is highlighted."))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.1), 5.2, true), new rt.Range(0, 37, true), size, 42);
$L1: for (const units of rt.iter([0.0, 10, 20, 30])) {

let y = SeqScale_y_2(scale, units);
Ctx_seqLine(context, rt.point(scale.left, y), rt.point((size.width - 8), y), rt.alpha(rt.color.tertiary, 0.25), 1);
Ctx_seqLabel(context, (rt.seqNumber((units * 10), 0) + " m"), rt.point((scale.left - 5), y), rt.unit.trailing);
}
$L2: for (const km of rt.iter(new rt.Range(0, 5, true))) {

Ctx_seqLabel(context, ("" + rt.int(km)), rt.point(SeqScale_x_2(scale, km), (size.height - 9)));
}
Ctx_seqLabel(context, "km", rt.point(18, (size.height - 9)));
let band = rt.rect(SeqScale_x_2(scale, a), 8, (SeqScale_x_2(scale, b) - SeqScale_x_2(scale, a)), (SeqScale_y_2(scale, 0) - 8));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), band), rt.alpha(SeqColor_marker(), 0.32));
Ctx_difCurve(context, scale, 0, 5, SeqColor_point(), undefined, ((x) => DifTour_height(x)));
Ctx_seqLine(context, SeqScale_point(scale, a, DifTour_height(a)), SeqScale_point(scale, b, DifTour_height(b)), (best ? SeqColor_good() : rt.color.secondary), 2.5, true);
Ctx_seqDot(context, SeqScale_point(scale, a, DifTour_height(a)), (best ? SeqColor_good() : SeqColor_point()), 6);
Ctx_seqDot(context, SeqScale_point(scale, b, DifTour_height(b)), (best ? SeqColor_good() : SeqColor_point()), 6);
}));
let $__builder1 = DifRow(rt.text("Höhenunterschied", "Height difference"), (difSigned((gain * 10), 1) + " m"));
let $__builder2 = DifRow(rt.text("Steigung im Durchschnitt", "Average slope"), (difSigned(gain, 2) + " %"), (best ? SeqColor_good() : rt.color.ink));
let $__builder3 = SeqSlider(rt.text("Abschnitt von km bis km", "Section from km to km"), rt.text(("" + rt.seqNumber(a, 1) + (" bis ") + rt.seqNumber(b, 1)), ("" + rt.seqNumber(a, 1) + (" to ") + rt.seqNumber(b, 1))), rt.binding(self, "start"), new rt.Range(0, 4, true), 0.5);
let $__builder4 = SeqStatus((best ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), DifRideVisual_status(self, a));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", best, ((_u, now) => now));
return $__builder0$2;
}
export function DifRideVisual_status(self, a) {
if ((a === 0)) {
return rt.text("Der Anfang ist noch gemütlich. Schiebe den Abschnitt nach rechts.", "The beginning is still gentle. Move the section to the right.");
}
if ((a < 1.5)) {
return rt.text("Es wird steiler. Geht noch mehr?", "It is getting steeper. Is there more?");
}
if ((a === 1.5)) {
return rt.text("Auf diesem Kilometer geht es am steilsten bergauf. Aber wo genau kommt das Schild hin?", "This is the steepest kilometre uphill. But where exactly should the sign go?");
}
if ((a < 3.5)) {
return rt.text("Hier wird es schon wieder flacher.", "Here it is already getting flatter again.");
}
if ((a === 3.5)) {
return rt.text("Kurz hinauf und gleich wieder hinunter. Im Durchschnitt bleibt fast nichts übrig, und das ist kein Zufall: Oben ist es flach.", "Up a little and straight down again. On average almost nothing remains, and that is no accident: the top is flat.");
}
return rt.text("Jetzt geht es bergab, die Steigung ist negativ.", "Now it goes downhill, the slope is negative.");
}
export const DifSecantVisual = rt.struct("DifSecantVisual", 'view', [{ n: "level", w: 'State', d: () => 0 }], { body: (self) => DifSecantVisual_body(self) });
export const DifSecantVisual_gaps = rt.lazy(() => [1.0, 0.5, 0.1, 0.01]);
export function DifSecantVisual_secant(h) {
return ((DifTour_height((1 + h)) - DifTour_height(1)) / h);
}
export function DifSecantVisual_body(self) {
let shown = Math.min(Math.max(self.level, 0), (rt.seq.count(DifSecantVisual_gaps()) - 1));
let h = rt.seq.at(DifSecantVisual_gaps(), shown);
let done = (shown === (rt.seq.count(DifSecantVisual_gaps()) - 1));
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Graph der Tour mit Geraden durch den Punkt bei 1 und Nachbarpunkte im Abstand ") + rt.seqNumber(h, 2)), ("" + ("Graph of the tour with lines through the point at 1 and neighbours at distance ") + rt.seqNumber(h, 2))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.15), 2.25, true), new rt.Range((-3), 20, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2], [0, 5, 10, 15]);
Ctx_difCurve(context, scale, 0, 2.25, SeqColor_point(), undefined, ((x) => DifTour_height(x)));
$L1: for (const step of rt.iter([(-h), h])) {

Ctx_difTangent(context, scale, 1, 5, DifSecantVisual_secant(step), 1.4, (done ? SeqColor_good() : SeqColor_marker()), 3);
}
if ((!done)) {
$L2: for (const step$2 of rt.iter([(-h), h])) {

Ctx_seqDot(context, SeqScale_point(scale, (1 + step$2), DifTour_height((1 + step$2))), SeqColor_marker(), 6.5);
Ctx_seqDot(context, SeqScale_point(scale, (1 + step$2), DifTour_height((1 + step$2))), rt.color.navy, 2.5);
}
}
Ctx_seqDot(context, SeqScale_point(scale, 1, 5), (done ? SeqColor_good() : SeqColor_point()), 6.5);
}));
let $__builder1$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = DifSecantVisual_row(self, rt.text("Abstand h", "Distance h"), rt.text("von links", "from left"), rt.text("von rechts", "from right"), true);
let $__builder1 = rt.v.each(new rt.Range(0, shown, true), (($k3) => $k3), ((i) => {
let gap = rt.seq.at(DifSecantVisual_gaps(), i);
let $__builder0$3 = DifSecantVisual_row(self, rt.seqNumber(gap, 2), rt.seqNumber(DifSecantVisual_secant((-gap)), 2), rt.seqNumber(DifSecantVisual_secant(gap), 2), false, (i === shown));
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = SeqButton(rt.text("Näher heran", "Move closer"), "arrow.right.and.line.vertical.and.arrow.left", (!done), (() => self.level = Math.min((self.level + 1), (rt.seq.count(DifSecantVisual_gaps()) - 1))));
let $__builder1$3 = null;
if ((shown > 0)) {
let $__builder2 = SeqResetButton((() => self.level = 0));
let $__builder3 = $__builder2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$3);
}));
let $__builder3$2 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), DifSecantVisual_status(self, shown));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2);
})), "light", self.level);
return $__builder0$5;
}
export function DifSecantVisual_row(self, a, b, c, header, strong = false) {
return rt.v.a11yChildren(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.flex(rt.v.text(a), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
let $__builder1 = rt.v.flex(rt.v.text(b), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.trailing);
let $__builder2 = rt.v.flex(rt.v.text(c), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), rt.appFont((header ? 13 : 16), (header ? "semibold" : "bold")))), ((header || (!strong)) ? rt.color.secondary : rt.color.ink)), 1), 0.7), "combine");
}
export function DifSecantVisual_status(self, level) {
$W2: { const $s1 = level;
if (rt.eq(0, $s1)) {
return rt.text("Links ist die Steigung 5, rechts 11. Die Steigung genau bei 1 liegt irgendwo dazwischen.", "On the left the slope is 5, on the right 11. The slope exactly at 1 is somewhere in between.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Die beiden Werte rücken zusammen. Hast du schon einen Tipp?", "The two values are moving together. Do you have a guess yet?");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Nur noch 0,6 Unterschied. Auf welche Zahl läuft es zu?", "Only 0.6 apart now. Which number are they heading for?");
break $W2; }
{
return rt.text("Links fast 9, rechts fast 9. Die Steigung genau bei Kilometer 1 ist 9, also 9 %. Die grüne Gerade ist die Tangente.", "Almost 9 on the left, almost 9 on the right. The slope exactly at kilometre 1 is 9, so 9 %. The green line is the tangent.");
break $W2; }
}
}
export const DifStretchVisual = rt.struct("DifStretchVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "c", w: 'State', d: () => 1.0 }], { body: (self) => DifStretchVisual_body(self) });
export function DifStretchVisual_body(self) {
let times = (self.choice === 1);
let factor = self.c;
let height = (times ? factor : (1 + factor));
let slope = (times ? (2 * factor) : 2);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(x^2 + c\\)", "\\(c \\cdot x^2\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.c = 1;
}) }));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Parabel nach der Änderung, Steigung der Tangente bei 1: ") + rt.seqNumber(slope, 1)), ("" + ("Parabola after the change, slope of the tangent at 1: ") + rt.seqNumber(slope, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.1), 2.6, true), new rt.Range((-4), 7.5, true), size);
Ctx_seqAxes(context, scale, [(-2), (-1), 0, 1, 2], [(-3), 0, 3, 6], 0);
Ctx_difCurve(context, scale, (-2.1), 2.6, rt.color.tertiary, 2, (($0$2) => ($0$2 * $0$2)));
Ctx_difCurve(context, scale, (-2.1), 2.6, SeqColor_point(), undefined, (($0$3) => (times ? ((factor * $0$3) * $0$3) : (($0$3 * $0$3) + factor))));
Ctx_difTangent(context, scale, 1, height, slope, 0.9, SeqColor_good());
Ctx_seqDot(context, SeqScale_point(scale, 1, height), SeqColor_good(), 6);
}));
let $__builder2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = DifCell(rt.text("Höhe bei 1", "Height at 1"), rt.seqNumber(height, 1));
let $__builder1$2 = DifCell(rt.text("Steigung bei 1", "Slope at 1"), rt.seqNumber(slope, 1), SeqColor_good());
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Zahl c", "Number c"), ("c = " + rt.seqNumber(factor, 1)), rt.binding(self, "c"), new rt.Range((-2), 3, true), 0.5);
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, DifStretchVisual_status(self, times, factor));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.c);
return $__builder0$3;
}
export function DifStretchVisual_status(self, times, c) {
if ((!times)) {
if ((c === 0)) {
return rt.text("Plus 0 ändert nichts, das ist wieder das alte x². Die Steigung ist 2.", "Plus 0 changes nothing, this is the old x² again. The slope is 2.");
}
return ((c === 1) ? rt.text("Grau ist das alte x². Schiebe c und achte auf die Steigung.", "Grey is the old x². Move c and watch the slope.") : rt.text("Die Höhe hat sich geändert, die Steigung ist immer noch 2. Probiere jetzt „mal c“.", "The height has changed, the slope is still 2. Now try multiplying."));
}
if ((c === 1)) {
return rt.text("Mal 1 ändert nichts. Schiebe c und vergleiche beide Zahlen.", "Times 1 changes nothing. Move c and compare both numbers.");
}
if ((c === 0)) {
return rt.text("Mal 0 macht alles flach. Die Steigung ist 0.", "Times 0 makes everything flat. The slope is 0.");
}
if ((c < 0)) {
return rt.text(("" + ("Der Graph ist umgeklappt. Aus bergauf wird bergab: ") + rt.seqNumber(c, 1) + (" · 2 = ") + rt.seqNumber((2 * c), 1) + "."), ("" + ("The graph is flipped. Uphill becomes downhill: ") + rt.seqNumber(c, 1) + (" · 2 = ") + rt.seqNumber((2 * c), 1) + "."));
}
return rt.text(("" + ("Alle Höhen sind mit ") + rt.seqNumber(c, 1) + (" malgenommen, die Steigung auch: ") + rt.seqNumber(c, 1) + (" · 2 = ") + rt.seqNumber((2 * c), 1) + "."), ("" + ("All heights are multiplied by ") + rt.seqNumber(c, 1) + (", and so is the slope: ") + rt.seqNumber(c, 1) + (" · 2 = ") + rt.seqNumber((2 * c), 1) + "."));
}
export const DifGearsVisual = rt.struct("DifGearsVisual", 'view', [{ n: "gear", w: 'State', d: () => 0 }, { n: "turns", w: 'State', d: () => 0.0 }], { body: (self) => DifGearsVisual_body(self) });
export const DifGearsVisual_teeth = rt.lazy(() => [40.0, 20.0, 10.0]);
export function DifGearsVisual_body(self) {
let index = Math.min(Math.max(self.gear, 0), (rt.seq.count(DifGearsVisual_teeth()) - 1));
let factor = (40 / rt.seq.at(DifGearsVisual_teeth(), index));
let crank = self.turns;
let wheel = (factor * crank);
let hit = ((index === 2) && (crank === 1));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("1. Gang", "1st gear"), rt.text("2. Gang", "2nd gear"), rt.text("3. Gang", "3rd gear")], ({ get: (() => self.gear), set: (($0) => {
self.gear = $0;
self.turns = 0;
}) }));
let $__builder1 = SeqPlot(178, rt.text(("" + ("Kurbel: ") + rt.seqNumber(crank, 2) + (" Umdrehungen. Hinterrad: ") + rt.seqNumber(wheel, 2) + (" Umdrehungen.")), ("" + ("Crank: ") + rt.seqNumber(crank, 2) + (" turns. Rear wheel: ") + rt.seqNumber(wheel, 2) + (" turns."))), ((context, size) => {
let rear = rt.point((size.width * 0.29), 78); let front = rt.point((size.width * 0.76), 78);
let small = (rt.seq.at(DifGearsVisual_teeth(), index) * 0.75); let big = 30; let tyre = 64;
function circle(center, r) {
return rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - r), (center.y - r), (2 * r), (2 * r)));
}
function hand(center$2, r$2, amount) {
let angle = (((2 * Math.PI) * amount) - (Math.PI / 2));
return rt.point((center$2.x + (r$2 * Math.cos(angle))), (center$2.y + (r$2 * Math.sin(angle))));
}
rt.ctx.stroke(context, circle(rear, tyre), SeqColor_point(), 6);
let mark = hand(rear, tyre, wheel);
Ctx_seqLine(context, rear, mark, rt.alpha(SeqColor_point(), 0.5), 3);
Ctx_seqLine(context, rt.point(rear.x, (rear.y - small)), rt.point(front.x, (front.y - big)), rt.color.secondary, 2.5, true);
Ctx_seqLine(context, rt.point(rear.x, (rear.y + small)), rt.point(front.x, (front.y + big)), rt.color.secondary, 2.5, true);
rt.ctx.fill(context, circle(rear, small), rt.alpha(rt.color.tertiary, 0.5));
rt.ctx.stroke(context, circle(rear, small), rt.color.secondary, 2.5);
rt.ctx.fill(context, circle(front, big), rt.alpha(SeqColor_marker(), 0.55));
rt.ctx.stroke(context, circle(front, big), rt.color.secondary, 2.5);
let pedal = hand(front, 46, crank);
Ctx_seqLine(context, front, pedal, rt.color.ink, 5);
Ctx_seqDot(context, pedal, SeqColor_marker(), 8);
Ctx_seqDot(context, mark, SeqColor_good(), 7);
Ctx_seqLabel(context, rt.text("Hinterrad", "Rear wheel"), rt.point(rear.x, (size.height - 14)), undefined, undefined, 12, true);
Ctx_seqLabel(context, rt.text("Kurbel", "Crank"), rt.point(front.x, (size.height - 14)), undefined, undefined, 12, true);
}));
let $__builder2$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = DifCell(rt.text("Kurbel", "Crank"), (rt.seqNumber(crank, 2) + "×"));
let $__builder1$2 = DifCell(rt.text("Hinterrad", "Rear wheel"), (rt.seqNumber(wheel, 2) + "×"));
let $__builder2 = DifCell(rt.text("Weg", "Distance"), (rt.seqNumber((2 * wheel), 2) + " m"), (hit ? SeqColor_good() : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Kurbel drehen", "Turn the crank"), (rt.seqNumber(crank, 2) + "×"), rt.binding(self, "turns"), new rt.Range(0, 2, true), 0.25);
let $__builder4 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), DifGearsVisual_status(self, crank, factor));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "success", hit, ((_u, now) => now));
return $__builder0$3;
}
export function DifGearsVisual_status(self, crank, factor) {
if ((crank === 0)) {
return rt.text("Dreh die Kurbel genau einmal herum. Wie weit kommst du?", "Turn the crank exactly once. How far do you get?");
}
if ((crank === 1)) {
let line = ("" + rt.seqNumber(factor, 0) + (" · 2 = ") + rt.seqNumber((2 * factor), 0));
return ((factor === 4) ? rt.text(("" + ("Geschafft: ") + line + (". Vier Raddrehungen, jede bringt 2 Meter, das sind 8 Meter.")), ("" + ("Done: ") + line + (". Four wheel turns, 2 metres each, make 8 metres."))) : rt.text(("" + ("Pro Kurbelumdrehung: ") + line + (" Meter. Gesucht sind 8 Meter, probiere einen anderen Gang.")), ("" + ("Per crank turn: ") + line + (" metres. We want 8 metres, try another gear."))));
}
if ((factor === 1)) {
return rt.text("Das Hinterrad dreht sich genauso schnell wie die Kurbel. Stell die Kurbel auf genau 1.", "The rear wheel turns exactly as fast as the crank. Set the crank to exactly 1.");
}
return rt.text(("" + ("Das Hinterrad dreht sich ") + rt.seqNumber(factor, 0) + ("-mal so schnell wie die Kurbel. Stell die Kurbel auf genau 1.")), ("" + ("The rear wheel turns ") + rt.seqNumber(factor, 0) + (" times as fast as the crank. Set the crank to exactly 1.")));
}
export const DifTraceVisual = rt.struct("DifTraceVisual", 'view', [{ n: "x", w: 'State', d: () => 0.0 }], { body: (self) => DifTraceVisual_body(self) });
export function DifTraceVisual_color(slope) {
return ((slope > 0) ? SeqColor_good() : ((slope < 0) ? SeqColor_bad() : rt.color.secondary));
}
export function DifTraceVisual_body(self) {
let now = self.x;
let slope = DifTour_slope(now);
let height = DifTour_height(now);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Der Weg f", "The path f")), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = SeqPlot(160, rt.text(("" + ("Der Weg. Bei Kilometer ") + rt.seqNumber(now, 1) + (" ist die Höhe ") + rt.seqNumber(height, 1) + "."), ("" + ("The path. At kilometre ") + rt.seqNumber(now, 1) + (" the height is ") + rt.seqNumber(height, 1) + ".")), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.15), 5.3, true), new rt.Range((-2), 38, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4, 5], [0, 10, 20, 30], 0);
Ctx_difCurve(context, scale, 0, 5, SeqColor_point(), undefined, ((x) => DifTour_height(x)));
Ctx_difTangent(context, scale, now, height, slope, 0.65, DifTraceVisual_color(slope), 3.5);
Ctx_seqDot(context, SeqScale_point(scale, now, height), DifTraceVisual_color(slope), 6.5);
}));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Die Steigung f′", "The slope f′")), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder3 = SeqPlot(160, rt.text(("" + ("Die Steigung. Bei Kilometer ") + rt.seqNumber(now, 1) + (" ist sie ") + rt.seqNumber(slope, 2) + "."), ("" + ("The slope. At kilometre ") + rt.seqNumber(now, 1) + (" it is ") + rt.seqNumber(slope, 2) + ".")), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-0.15), 5.3, true), new rt.Range((-17), 15, true), size$2);
Ctx_seqAxes(context$2, scale$2, [0, 1, 2, 3, 4, 5], [(-10), 0, 10], 0);
Ctx_seqLine(context$2, rt.point(scale$2.left, SeqScale_y_2(scale$2, 0)), rt.point((size$2.width - 8), SeqScale_y_2(scale$2, 0)), rt.color.secondary, 1.5);
Ctx_difCurve(context$2, scale$2, 0, Math.min(now, 4), SeqColor_good(), undefined, ((x$2) => DifTour_slope(x$2)));
Ctx_difCurve(context$2, scale$2, 4, now, SeqColor_bad(), undefined, ((x$3) => DifTour_slope(x$3)));
Ctx_seqDot(context$2, SeqScale_point(scale$2, now, slope), DifTraceVisual_color(slope), 6.5);
}));
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = DifCell(rt.text("Höhe", "Height"), rt.seqNumber(height, 1));
let $__builder1$2 = DifCell(rt.text("Steigung", "Slope"), rt.seqNumber(slope, 2), DifTraceVisual_color(slope));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder5 = SeqSlider(rt.text("Kilometer x", "Kilometre x"), ("x = " + rt.seqNumber(now, 1)), rt.binding(self, "x"), new rt.Range(0, 5, true), 0.5);
let $__builder6 = SeqStatus((((now === 2) || (now === 4)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), DifTraceVisual_status(self, now));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "medium", ((now === 2) || (now === 4)));
return $__builder0$3;
}
export function DifTraceVisual_status(self, x) {
if ((x === 0)) {
return rt.text("Am Start ist es flach. Fahr los und beobachte beide Bilder.", "At the start it is flat. Set off and watch both pictures.");
}
if ((x < 2)) {
return rt.text("Es geht bergauf, und es wird steiler. Das untere Bild steigt.", "Uphill, and getting steeper. The lower picture rises.");
}
if ((x === 2)) {
return rt.text("Das untere Bild ist hier am höchsten: Steigung 12. Steiler bergauf wird es nirgends.", "The lower picture is at its highest here: slope 12. The climb never gets steeper.");
}
if ((x < 4)) {
return rt.text("Es geht immer noch bergauf, aber weniger steil. Das untere Bild fällt und ist noch über 0.", "Still uphill, but less steep. The lower picture falls and is still above 0.");
}
if ((x === 4)) {
return rt.text("Oben. Der Weg ist flach, das untere Bild geht durch die 0.", "At the top. The path is flat, the lower picture passes through 0.");
}
return rt.text("Bergab. Das untere Bild liegt unter 0.", "Downhill. The lower picture is below 0.");
}
export const DifNightVisual = rt.struct("DifNightVisual", 'view', [{ n: "road", w: 'State', d: () => 0 }, { n: "lamp", w: 'State', d: () => 0.0 }], { body: (self) => DifNightVisual_body(self) });
export function DifNightVisual_height(road, x) {
$W2: { const $s1 = road;
if (rt.eq(0, $s1)) {
return ((-x) * x);
break $W2; }
if (rt.eq(1, $s1)) {
return ((x * x) * x);
break $W2; }
{
return (x * x);
break $W2; }
}
}
export function DifNightVisual_body(self) {
let shown = self.road;
let light = self.lamp;
let reach = (0.14 + (0.96 * light));
let clear = (light >= 0.4);
let up = rt.text("bergauf", "uphill"); let down = rt.text("bergab", "downhill");
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Straße A", "Road A"), rt.text("Straße B", "Road B"), rt.text("Straße C", "Road C")], ({ get: (() => self.road), set: (($0) => {
self.road = $0;
self.lamp = 0;
}) }));
let $__builder1 = SeqPlot(190, (clear ? DifNightVisual_status(self, shown, true) : rt.text("Dunkle Straße, nur ein kurzes flaches Stück ist beleuchtet", "Dark road, only a short flat piece is lit")), ((context, size) => {
let scale = SeqScale(new rt.Range((-1.2), 1.2, true), new rt.Range((-1.35), 1.35, true), size, 12);
let left = SeqScale_x_2(scale, (-reach)); let right = SeqScale_x_2(scale, reach);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(0, 0, left, size.height)), rt.alpha(rt.color.navy, 0.82));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(right, 0, (size.width - right), size.height)), rt.alpha(rt.color.navy, 0.82));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(left, 0, (right - left), size.height)), rt.alpha(SeqColor_marker(), 0.28));
Ctx_difCurve(context, scale, (-reach), reach, SeqColor_point(), 5, (($0$2) => DifNightVisual_height(shown, $0$2)));
Ctx_seqDot(context, SeqScale_point(scale, 0, 0), SeqColor_good(), 7);
Ctx_seqLabel(context, rt.text("du", "you"), rt.point(SeqScale_x_2(scale, 0), (SeqScale_y_2(scale, 0) + ((shown === 0) ? (-20) : 20))), undefined, rt.color.ink, 13, true);
}));
let $__builder2$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = DifCell(rt.text("davor", "before"), (clear ? ((shown === 2) ? down : up) : "?"), ((!clear) ? rt.color.secondary : ((shown === 2) ? SeqColor_bad() : SeqColor_good())));
let $__builder1$2 = DifCell(rt.text("bei dir", "at you"), rt.text("flach", "flat"));
let $__builder2 = DifCell(rt.text("danach", "after"), (clear ? ((shown === 0) ? down : up) : "?"), ((!clear) ? rt.color.secondary : ((shown === 0) ? SeqColor_bad() : SeqColor_good())));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Helligkeit der Lampe", "Brightness of the lamp"), (rt.seqNumber((light * 100), 0) + " %"), rt.binding(self, "lamp"), new rt.Range(0, 1, true), 0.1);
let $__builder4 = SeqStatus((((!clear) || (shown === 1)) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good), DifNightVisual_status(self, shown, clear));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "medium", clear);
return $__builder0$3;
}
export function DifNightVisual_status(self, road, clear) {
if ((!clear)) {
return rt.text("Du siehst nur: Hier ist es flach. Gipfel, Senke oder etwas anderes? Leg dich fest und dreh die Lampe auf.", "All you can see: it is flat here. Peak, valley or something else? Make a guess and turn up the lamp.");
}
$W2: { const $s1 = road;
if (rt.eq(0, $s1)) {
return rt.text("Vorher bergauf, danach bergab. Du stehst auf einem Gipfel.", "Uphill before, downhill after. You are standing on a peak.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Vorher bergauf, danach wieder bergauf. Weder Gipfel noch Senke, nur ein flacher Absatz.", "Uphill before, uphill again after. Neither peak nor valley, just a flat step.");
break $W2; }
{
return rt.text("Vorher bergab, danach bergauf. Du stehst in einer Senke.", "Downhill before, uphill after. You are standing in a valley.");
break $W2; }
}
}
export const DifSketchVisual = rt.struct("DifSketchVisual", 'view', [{ n: "stage", w: 'State', d: () => 0 }], { body: (self) => DifSketchVisual_body(self) });
export const DifSketchVisual_last = rt.lazy(() => 4);
export function DifSketchVisual_value(x) {
return ((((x * x) * x) + ((3 * x) * x)) - 4);
}
export function DifSketchVisual_body(self) {
let shown = Math.min(Math.max(self.stage, 0), DifSketchVisual_last());
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(250, DifSketchVisual_status(self, shown), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.6), 2.2, true), new rt.Range((-6), 4.5, true), size);
Ctx_seqAxes(context, scale, [(-3), (-2), (-1), 0, 1, 2], [(-4), (-2), 0, 2, 4], 0);
Ctx_seqLine(context, rt.point(scale.left, SeqScale_y_2(scale, 0)), rt.point((size.width - 8), SeqScale_y_2(scale, 0)), rt.color.tertiary, 1.5);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 0), SeqScale_y_2(scale, 4.5)), rt.point(SeqScale_x_2(scale, 0), SeqScale_y_2(scale, (-6))), rt.color.tertiary, 1.5);
Ctx_difCurve(context, scale, (-3.25), (-3.02), SeqColor_point(), undefined, ((x) => DifSketchVisual_value(x)));
Ctx_difCurve(context, scale, 1.22, 1.42, SeqColor_point(), undefined, ((x$2) => DifSketchVisual_value(x$2)));
if ((shown >= DifSketchVisual_last())) {
Ctx_difCurve(context, scale, (-3.25), 1.42, SeqColor_point(), undefined, ((x$3) => DifSketchVisual_value(x$3)));
}
if ((shown >= 1)) {
$L1: for (const x$4 of rt.iter([(-2.0), 1.0])) {

Ctx_seqDot(context, SeqScale_point(scale, x$4, 0), SeqColor_good(), 5.5);
}
Ctx_seqDot(context, SeqScale_point(scale, 0, (-4)), SeqColor_good(), 5.5);
}
if ((shown >= 2)) {
$L3: for (const $i2 of rt.iter([[(-2.0), 0.0], [0.0, (-4.0)]])) {
if (!(true)) continue; let x$5 = $i2[0]; let y = $i2[1];
Ctx_seqLine(context, rt.point((SeqScale_x_2(scale, x$5) - 24), SeqScale_y_2(scale, y)), rt.point((SeqScale_x_2(scale, x$5) + 24), SeqScale_y_2(scale, y)), SeqColor_good(), 3.5);
}
Ctx_seqLabel(context, "H(−2, 0)", rt.point(SeqScale_x_2(scale, (-2)), (SeqScale_y_2(scale, 0) - 16)), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(context, "T(0, −4)", rt.point((SeqScale_x_2(scale, 0) + 8), (SeqScale_y_2(scale, (-4)) + 17)), rt.unit.leading, rt.color.ink, 13, true);
}
if ((shown >= 3)) {
Ctx_seqDot(context, SeqScale_point(scale, (-1), (-2)), SeqColor_marker(), 6.5);
Ctx_seqDot(context, SeqScale_point(scale, (-1), (-2)), rt.color.navy, 2.5);
Ctx_seqLabel(context, "W(−1, −2)", rt.point((SeqScale_x_2(scale, (-1)) - 12), (SeqScale_y_2(scale, (-2)) + 8)), rt.unit.trailing, rt.color.ink, 13, true);
}
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Nächster Schritt", "Next step"), "pencil", (shown < DifSketchVisual_last()), (() => self.stage = Math.min((self.stage + 1), DifSketchVisual_last())));
let $__builder1 = null;
if ((shown > 0)) {
let $__builder2 = SeqResetButton((() => self.stage = 0));
let $__builder3 = $__builder2;
$__builder1 = rt.v.maybe($__builder3);
} else {
$__builder1 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2$2 = SeqStatus(((shown === DifSketchVisual_last()) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), DifSketchVisual_status(self, shown));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2);
})), "light", self.stage);
return $__builder0$3;
}
export function DifSketchVisual_status(self, stage) {
$W2: { const $s1 = stage;
if (rt.eq(0, $s1)) {
return rt.text("Außen kommt der Graph von links unten und geht nach rechts oben. An welchen Stellen trifft er die Achsen?", "The graph comes from the lower left and leaves to the upper right. Where does it meet the axes?");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Achsenpunkte bei −2, 1 und −4. In welchen dieser Punkte ist der Graph flach?", "Axis points at −2, 1 and −4. At which of these points is the graph flat?");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Bei H und T liegt der Graph waagerecht. Wo fällt er dazwischen am steilsten?", "At H and T the graph is horizontal. Where does it fall most steeply in between?");
break $W2; }
if (rt.eq(3, $s1)) {
return rt.text("Genau in der Mitte, bei W, mit der Steigung −3. Verbinde jetzt im Kopf alle Punkte.", "Exactly in the middle, at W, with slope −3. Now connect all the points in your mind.");
break $W2; }
{
return rt.text("Hinauf bis H, durch W hinunter bis T, dann durch die 1 nach oben. Bei −2 berührt der Graph die Achse nur.", "Up to H, down through W to T, then up through 1. At −2 the graph only touches the axis.");
break $W2; }
}
}
export const DifParcelVisual = rt.struct("DifParcelVisual", 'view', [{ n: "width", w: 'State', d: () => 5.0 }, { n: "tried", w: 'State', d: () => rt.set([]) }], { body: (self) => DifParcelVisual_body(self) });
export function DifParcelVisual_volume(x) {
return (((x * x) * (120 - (4 * x))) / 1000);
}
export function DifParcelVisual_body(self) {
let x = self.width;
let current = Math.trunc(rt.round(x));
let points = rt.seq.sorted(rt.sets.union(self.tried, [current]));
let liters = DifParcelVisual_volume(x);
let hit = (current === 20);
let $__builder0$3 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(122, rt.text(("" + ("Paket: ") + rt.int(current) + (" mal ") + rt.int(current) + (" Zentimeter, ") + rt.int((120 - (4 * current))) + (" Zentimeter lang")), ("" + ("Parcel: ") + rt.int(current) + (" by ") + rt.int(current) + (" centimetres, ") + rt.int((120 - (4 * current))) + (" centimetres long"))), ((context, size) => {
let unit = 2.05;
let side = (x * unit); let length = ((120 - (4 * x)) * unit);
let shift = (side * 0.38);
let left = (((size.width - length) - shift) / 2); let bottom = 104;
let a = rt.point(left, (bottom - side)); let b = rt.point((left + length), (bottom - side));
let c = rt.point((left + length), bottom); let d = rt.point(left, bottom);
function up(p) {
return rt.point((p.x + shift), (p.y - shift));
}
function face(points$2, opacity) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, points$2));
(path = rt.paths.close(path));
rt.ctx.fill(context, path, rt.alpha(SeqColor_point(), opacity));
rt.ctx.stroke(context, path, SeqColor_point(), rt.strokeStyle(2, undefined, "round"));
}
face([a, b, c, d], 0.22);
face([a, up(a), up(b), b], 0.12);
face([b, up(b), up(c), c], (hit ? 0.6 : 0.4));
}));
let $__builder1 = SeqPlot(170, rt.text(("" + ("Volumen in Litern über der Breite. Bei ") + rt.int(current) + (" sind es ") + rt.seqNumber(liters, 1) + (" Liter.")), ("" + ("Volume in litres against the width. At ") + rt.int(current) + (" it is ") + rt.seqNumber(liters, 1) + (" litres."))), ((context$2, size$2) => {
let scale = SeqScale(new rt.Range((-0.8), 31, true), new rt.Range((-1), 18.5, true), size$2);
Ctx_seqAxes(context$2, scale, [0, 5, 10, 15, 20, 25, 30], [0, 5, 10, 15], 0);
$L1: for (const value of rt.iter(points)) {
 if (!((value !== current))) continue;
Ctx_seqDot(context$2, SeqScale_point(scale, value, DifParcelVisual_volume(value)), rt.alpha(SeqColor_point(), 0.55), 4);
}
Ctx_seqDot(context$2, SeqScale_point(scale, x, liters), (hit ? SeqColor_good() : SeqColor_point()), 6, true);
}));
let $__builder2$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = DifCell(rt.text("Breite x", "Width x"), ("" + rt.int(current) + (" cm")));
let $__builder1$2 = DifCell(rt.text("Länge", "Length"), ("" + rt.int((120 - (4 * current))) + (" cm")));
let $__builder2 = DifCell(rt.text("Volumen", "Volume"), (rt.seqNumber(liters, 1) + " l"), (hit ? SeqColor_good() : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Breite x in cm", "Width x in cm"), ("" + ("x = ") + rt.int(current)), rt.binding(self, "width"), new rt.Range(0, 30, true));
let $__builder4 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), DifParcelVisual_status(self, current));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), self.width, undefined, ((old, new$) => {
(($t2) => (self.tried = $t2[0], $t2[1]))(rt.sets.insert(self.tried, Math.trunc(rt.round(old))));
(($t3) => (self.tried = $t3[0], $t3[1]))(rt.sets.insert(self.tried, Math.trunc(rt.round(new$))));
})), "success", hit, ((_u, now) => now));
return $__builder0$3;
}
export function DifParcelVisual_status(self, x) {
if ((x === 0)) {
return rt.text("Breite 0, also kein Paket. Das ist der linke Rand.", "Width 0, so there is no parcel. This is the left edge.");
}
if ((x === 30)) {
return rt.text("Für die Länge bleibt nichts übrig. Das ist der rechte Rand.", "Nothing is left for the length. This is the right edge.");
}
if ((x < 10)) {
return rt.text("Lang und dünn. Da passt wenig hinein.", "Long and thin. It does not hold much.");
}
if ((x < 20)) {
return rt.text("Es passt immer mehr hinein. Wird das Paket noch dicker, noch mehr?", "It holds more and more. If it gets thicker still, even more?");
}
if ((x === 20)) {
return rt.text("16 Liter. Kein anderer ganzer Zentimeter schafft mehr. Schau links und rechts davon.", "16 litres. No other whole centimetre does better. Look to the left and right of it.");
}
return rt.text("Dick und kurz. Jetzt wird es mit jedem Zentimeter weniger.", "Thick and short. Now it gets less with every centimetre.");
}
