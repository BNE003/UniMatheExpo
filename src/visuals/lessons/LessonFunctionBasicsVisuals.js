// Erzeugt mit `npm run port-visuals` aus LessonFunctionBasicsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function funPair(x, y) {
let isWhole = ((x === rt.round(x)) && (y === rt.round(y)));
let comma = rt.text((isWhole ? ", " : "; "), ", ");
return (((("(" + rt.seqNumber(x, 2)) + comma) + rt.seqNumber(y, 2)) + ")");
}
export function funTide(x) {
return (3 - (2 * Math.cos(((x * Math.PI) / 6))));
}
export function Ctx_funAxes(self, scale, xTicks, yTicks) {
$L1: for (const value of rt.iter(yTicks)) {

let y = SeqScale_y_2(scale, value);
let color = ((value === 0) ? rt.alpha(rt.color.secondary, 0.7) : rt.alpha(rt.color.tertiary, 0.25));
Ctx_seqLine(self, rt.point(scale.left, y), rt.point((scale.size.width - 8), y), color, ((value === 0) ? 1.5 : 1));
Ctx_seqLabel(self, rt.seqNumber(value, 1), rt.point((scale.left - 6), y), rt.unit.trailing);
}
$L2: for (const value$2 of rt.iter(xTicks)) {

let x = SeqScale_x_2(scale, value$2);
let color$2 = ((value$2 === 0) ? rt.alpha(rt.color.secondary, 0.7) : rt.alpha(rt.color.tertiary, 0.25));
Ctx_seqLine(self, rt.point(x, 8), rt.point(x, (scale.size.height - scale.bottom)), color$2, ((value$2 === 0) ? 1.5 : 1));
Ctx_seqLabel(self, rt.seqNumber(value$2, 1), rt.point(x, (scale.size.height - 9)));
}
}
export function Ctx_funCurve(self, scale, a, b, color, width = 3, dashed = false, point) {
if (!((b > a))) {
return;
}
let path = rt.paths.empty();
let steps = 120;
$L1: for (const i of rt.iter(new rt.Range(0, steps, true))) {

let t = (a + (((b - a) * i) / steps));
const $t2 = point(t); let x = $t2[0]; let y = $t2[1];
let p = SeqScale_point(scale, x, y);
if ((i === 0)) {
(path = rt.paths.move(path, p));
} else {
(path = rt.paths.line(path, p));
}
}
let clipped = self;
let frame = rt.rect(scale.left, 6, ((scale.size.width - scale.left) - 4), ((scale.size.height - scale.bottom) - 4));
(clipped = rt.ctx.clip(clipped, rt.paths.rect(rt.paths.empty(), frame)));
rt.ctx.stroke(clipped, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [7, 6] : [])));
}
export function Ctx_funRing(self, point, color, radius = 5) {
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - radius), (point.y - radius), (2 * radius), (2 * radius)));
rt.ctx.fill(self, circle, rt.color.card);
rt.ctx.stroke(self, circle, color, 2.5);
}
export function Ctx_funMark(self, point, radius = 5.5) {
Ctx_seqDot(self, point, rt.color.ink, (radius + 1.5));
Ctx_seqDot(self, point, SeqColor_marker(), radius);
}
export const FunGoal = rt.struct("FunGoal", 'view', [{ n: "count" }, { n: "text" }], { body: (self) => FunGoal_body(self) });
export function FunGoal_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.vstack(0, 3, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.count), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(self.text), rt.appFont(16, "bold")), rt.color.ink), false, true);
return rt.v.block($__builder0, $__builder1);
})), "combine");
return $__builder0$2;
}
export const FunHarboursVisual = rt.struct("FunHarboursVisual", 'view', [{ n: "later", w: 'State', d: () => 0.0 }, { n: "higher", w: 'State', d: () => 0.0 }], { body: (self) => FunHarboursVisual_body(self) });
export const FunHarboursVisual_hours = rt.lazy(() => [2, 5, 8, 11, 14]);
export function FunHarboursVisual_body(self) {
let dx = self.later; let dy = self.higher;
let hits = rt.seq.filter(FunHarboursVisual_hours(), ((x) => {
let inside = (((x - dx) >= (-0.001)) && ((x - dx) <= 12.001));
return (inside && (Math.abs((((funTide((x - dx)) + dy) - funTide((x - 2))) - 1)) < 0.01));
}));
let won = ((dx === 2) && (dy === 1));
let $__builder0$3 = rt.v.hapticWhen(rt.v.haptic(rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 14, (() => {
let $__builder0 = FunHarboursVisual_legend(self, SeqColor_point(), rt.text("großer Hafen", "big harbour"));
let $__builder1 = FunHarboursVisual_legend(self, SeqColor_good(), rt.text("deine Messungen", "your readings"));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqPlot(230, rt.text(("" + ("Wassertiefe über der Uhrzeit. Die Kopie der Kurve ist um ") + rt.seqNumber(dx) + (" Stunden und ") + rt.seqNumber(dy) + (" Meter verschoben, sie trifft ") + rt.int(rt.seq.count(hits)) + (" von 5 Punkten.")), ("" + ("Water depth over time. The copy is shifted by ") + rt.seqNumber(dx) + (" hours and ") + rt.seqNumber(dy) + (" metres and hits ") + rt.int(rt.seq.count(hits)) + (" of 5 points."))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.4), 16.4, true), new rt.Range((-0.6), 8.6, true), size);
Ctx_funAxes(context, scale, [0, 3, 6, 9, 12, 15], [0, 1, 2, 3, 4, 5, 6, 7]);
Ctx_funCurve(context, scale, 0, 12, SeqColor_marker(), 8, undefined, (($0) => [($0 + dx), (funTide($0) + dy)]));
Ctx_funCurve(context, scale, 0, 12, SeqColor_point(), 2.5, undefined, (($0$2) => [$0$2, funTide($0$2)]));
$L1: for (const x$2 of rt.iter(FunHarboursVisual_hours())) {

Ctx_seqDot(context, SeqScale_point(scale, x$2, (funTide((x$2 - 2)) + 1)), SeqColor_good(), 5.5, rt.seq.contains(hits, x$2));
}
Ctx_seqLabel(context, rt.text("Tiefe in m", "Depth in m"), rt.point((SeqScale_x_2(scale, 0) + 7), 16), rt.unit.leading, undefined, undefined, true);
Ctx_seqLabel(context, rt.text("Uhrzeit", "Hour"), rt.point((size.width - 10), (SeqScale_y_2(scale, 0) - 9)), rt.unit.trailing, undefined, undefined, true);
}));
let $__builder2 = SeqSlider(rt.text("Nach rechts (Stunden)", "To the right (hours)"), rt.seqNumber(dx), rt.binding(self, "later"), new rt.Range((-2), 4, true));
let $__builder3 = SeqSlider(rt.text("Nach oben (Meter)", "Upwards (metres)"), rt.seqNumber(dy), rt.binding(self, "higher"), new rt.Range((-1), 2, true));
let $__builder4;
if (won) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle fünf Punkte getroffen: 2 Stunden später, 1 m höher.", "All five points hit: 2 hours later, 1 m higher."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((dx === 2)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Die Uhrzeit passt: Alle Punkte liegen jetzt gleich weit über oder unter der gelben Kurve. Was fehlt noch?", "The timing fits: now every point is equally far above or below the yellow curve. What is still missing?"));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else if (rt.seq.isEmpty(hits)) {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Noch liegt kein Punkt auf der gelben Kurve. Wo ist dein höchster Punkt, und wo ist der höchste Punkt der Kurve?", "No point lies on the yellow curve yet. Where is your highest point, and where is the highest point of the curve?"));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, rt.v.either(0, $__builder10));
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + rt.int(rt.seq.count(hits)) + (" von 5 Punkten getroffen. Es sollen alle fünf sein.")), ("" + rt.int(rt.seq.count(hits)) + (" of 5 points hit. All five should fit."))));
let $__builder12 = $__builder11;
$__builder4 = rt.v.either(1, rt.v.either(1, $__builder12));
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "selection", self.later), "selection", self.higher), "success", won, ((_u, now) => now));
return $__builder0$3;
}
export function FunHarboursVisual_legend(self, color, text) {
return rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), color), 9, 9);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
}));
}
export const FunVerticalVisual = rt.struct("FunVerticalVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => (-2.0) }, { n: "answer", w: 'State', d: () => null }], { body: (self) => FunVerticalVisual_body(self) });
export function FunVerticalVisual_values(curve, x) {
$W2: { const $s1 = curve;
if (rt.eq(0, $s1)) {
return [(x * x)];
break $W2; }
if (rt.eq(1, $s1)) {
let square = (4 - (x * x));
if ((Math.abs(square) < 1e-9)) {
return [0];
}
return ((square < 0) ? [] : [Math.sqrt(square), (-Math.sqrt(square))]);
break $W2; }
if (rt.eq(2, $s1)) {
return ((x < 0) ? [((0.5 * x) + 2)] : [((0.5 * x) - 1)]);
break $W2; }
{
let inside = (x + 2);
if ((Math.abs(inside) < 1e-9)) {
return [0];
}
return ((inside < 0) ? [] : [Math.sqrt(inside), (-Math.sqrt(inside))]);
break $W2; }
}
}
export function FunVerticalVisual_titles(self) {
return [rt.text("Parabel", "Parabola"), rt.text("Kreis", "Circle"), rt.text("mit Sprung", "with a jump"), rt.text("liegende Parabel", "sideways parabola")];
}
export function FunVerticalVisual_body(self) {
let curve = self.choice; let x = self.position;
let found = FunVerticalVisual_values(curve, x);
let isFunction = ((curve === 0) || (curve === 2));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(FunVerticalVisual_titles(self), ({ get: (() => self.choice), set: ((index) => {
self.answer = null;
self.position = (-2);
self.choice = index;
}) }));
let $__builder1 = SeqPlot(240, rt.text(("" + ("Kurve ") + rt.seq.at(FunVerticalVisual_titles(self), curve) + (" mit senkrechter Linie bei x gleich ") + rt.seqNumber(x) + (", ") + rt.int(rt.seq.count(found)) + (" Treffer")), ("" + ("Curve ") + rt.seq.at(FunVerticalVisual_titles(self), curve) + (" with a vertical line at x equal to ") + rt.seqNumber(x) + (", ") + rt.int(rt.seq.count(found)) + (" hits"))), ((context, size) => {
let unit = Math.max(1, ((size.height - 32) / 7.2));
let half = Math.max(1, (((size.width - 46) / unit) / 2));
let scale = SeqScale(new rt.Range((-half), half, true), new rt.Range((-2.6), 4.6, true), size);
Ctx_funAxes(context, scale, [(-4), (-3), (-2), (-1), 0, 1, 2, 3, 4], [(-2), (-1), 0, 1, 2, 3, 4]);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, x), 8), rt.point(SeqScale_x_2(scale, x), (size.height - 22)), SeqColor_marker(), 4);
$W2: { const $s1 = curve;
if (rt.eq(0, $s1)) {
Ctx_funCurve(context, scale, (-2.3), 2.3, SeqColor_point(), undefined, undefined, (($0) => [$0, ($0 * $0)]));
break $W2; }
if (rt.eq(1, $s1)) {
Ctx_funCurve(context, scale, 0, (2 * Math.PI), SeqColor_point(), undefined, undefined, (($0$2) => [(2 * Math.cos($0$2)), (2 * Math.sin($0$2))]));
break $W2; }
if (rt.eq(2, $s1)) {
Ctx_funCurve(context, scale, (-4.6), 0, SeqColor_point(), undefined, undefined, (($0$3) => [$0$3, ((0.5 * $0$3) + 2)]));
Ctx_funCurve(context, scale, 0, 4.6, SeqColor_point(), undefined, undefined, (($0$4) => [$0$4, ((0.5 * $0$4) - 1)]));
Ctx_funRing(context, SeqScale_point(scale, 0, 2), SeqColor_point());
Ctx_seqDot(context, SeqScale_point(scale, 0, (-1)), SeqColor_point(), 5);
break $W2; }
{
Ctx_funCurve(context, scale, (-2.5), 2.5, SeqColor_point(), undefined, undefined, (($0$5) => [(($0$5 * $0$5) - 2), $0$5]));
break $W2; }
}
$L3: for (const y of rt.iter(found)) {
 if (!((y < 4.6))) continue;
Ctx_seqDot(context, SeqScale_point(scale, x, y), ((rt.seq.count(found) > 1) ? SeqColor_bad() : SeqColor_good()), 5.5, true);
}
}));
let $__builder2 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(x)), rt.binding(self, "position"), new rt.Range((-3), 3, true), 0.5);
let $__builder3;
{ let $c4, answer; if (($c4 = self.answer, true) && $c4 != null && (answer = $c4, true)) {
let $__builder4 = SeqStatus(((answer === isFunction) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), FunVerticalVisual_verdict(self, curve, (answer === isFunction)));
let $__builder5 = SeqButton(rt.text("Noch einmal entscheiden", "Decide again"), "arrow.counterclockwise", undefined, (() => self.answer = null));
let $__builder6 = rt.v.block($__builder4, $__builder5);
$__builder3 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(((rt.seq.count(found) > 1) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), FunVerticalVisual_reading(self, x, found));
let $__builder8 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Funktion", "Function"), undefined, undefined, (() => self.answer = true));
let $__builder1$2 = SeqButton(rt.text("Keine Funktion", "Not a function"), undefined, undefined, (() => self.answer = false));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder9 = rt.v.block($__builder7, $__builder8);
$__builder3 = rt.v.either(1, $__builder9);
} }
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.position);
return $__builder0$3;
}
export function FunVerticalVisual_reading(self, x, found) {
let place = rt.seqNumber(x);
if (rt.seq.isEmpty(found)) {
return rt.text(("" + ("Bei x = ") + place + (" trifft die Linie nichts. Das ist erlaubt: Diese Stelle gehört dann eben nicht dazu.")), ("" + ("At x = ") + place + (" the line hits nothing. That is allowed: this position is just not included.")));
}
if ((rt.seq.count(found) === 1)) {
if ((rt.seq.at(found, 0) > 4.6)) {
return rt.text(("" + ("Bei x = ") + place + (" gibt es genau einen Punkt. Er liegt so hoch, dass er nicht mehr ins Bild passt.")), ("" + ("At x = ") + place + (" there is exactly one point. It lies too high to fit into the picture.")));
}
return rt.text(("" + ("Bei x = ") + place + (" gibt es genau einen Punkt. Findest du eine Stelle mit zweien?")), ("" + ("At x = ") + place + (" there is exactly one point. Can you find a position with two?")));
}
return rt.text(("" + ("Bei x = ") + place + (" trifft die Linie zweimal. Zu einer Stelle gehören hier zwei Werte.")), ("" + ("At x = ") + place + (" the line hits twice. One position has two values here.")));
}
export function FunVerticalVisual_verdict(self, curve, isRight) {
$W2: { const $s1 = [curve, isRight];
if (rt.eq(0, $s1[0]) && $s1[1]) {
return rt.text("Stimmt. Jede senkrechte Linie trifft die Parabel genau einmal. Dass −2 und 2 denselben Wert haben, stört nicht.", "Right. Every vertical line hits the parabola exactly once. It does not matter that −2 and 2 share a value.");
break $W2; }
if (rt.eq(0, $s1[0]) && !$s1[1]) {
return rt.text("Doch. Zwei Stellen dürfen denselben Wert haben. Verboten sind nur zwei Werte an einer Stelle, und die gibt es hier nicht.", "It is one. Two positions may share a value. Only two values at one position are forbidden, and that never happens here.");
break $W2; }
if (rt.eq(2, $s1[0]) && $s1[1]) {
return rt.text("Stimmt. Bei x = 0 zählt nur der volle Punkt. Ein Sprung ist erlaubt.", "Right. At x = 0 only the filled dot counts. A jump is allowed.");
break $W2; }
if (rt.eq(2, $s1[0]) && !$s1[1]) {
return rt.text("Doch. Schau bei x = 0 genau hin: Der leere Punkt gehört nicht dazu. Es bleibt ein einziger Wert, nämlich −1.", "It is one. Look closely at x = 0: the empty dot is not included. Only one value is left, namely −1.");
break $W2; }
if (rt.eq(1, $s1[0]) && $s1[1]) {
return rt.text("Stimmt. Bei x = 0 liegen −2 und 2 übereinander, das sind zwei Antworten auf eine Frage.", "Right. At x = 0 both −2 and 2 lie on the curve: two answers to one question.");
break $W2; }
if (rt.eq(1, $s1[0]) && !$s1[1]) {
return rt.text("Schiebe die Linie auf x = 0. Dort trifft sie bei −2 und bei 2. Eine Maschine gibt aber nur eine Antwort.", "Move the line to x = 0. It hits at −2 and at 2. A machine gives only one answer.");
break $W2; }
if ($s1[1]) {
return rt.text("Stimmt. Bei x = 2 liegen −2 und 2 übereinander. Schon eine solche Stelle genügt.", "Right. At x = 2 both −2 and 2 lie on the curve. One such position is enough.");
break $W2; }
{
return rt.text("Schiebe die Linie auf x = 2. Dort trifft sie die Kurve zweimal, bei −2 und bei 2.", "Move the line to x = 2. It hits the curve twice there, at −2 and at 2.");
break $W2; }
}
}
export const FunRangeVisual = rt.struct("FunRangeVisual", 'view', [{ n: "round", w: 'State', d: () => 0 }, { n: "left", w: 'State', d: () => (-2.0) }, { n: "right", w: 'State', d: () => (-1.0) }], { body: (self) => FunRangeVisual_body(self) });
export function FunRangeVisual_isSolved(self, round, a, b) {
$W2: { const $s1 = round;
if (rt.eq(0, $s1)) {
return (((a === 1) && (b === 3)) || ((a === (-3)) && (b === (-1))));
break $W2; }
if (rt.eq(1, $s1)) {
return ((a === (-1)) && (b === 2));
break $W2; }
{
return ((a === (-3)) && (b === 1));
break $W2; }
}
}
export function FunRangeVisual_goals(self) {
return [rt.text("Es sollen genau die Werte von 1 bis 9 herauskommen.", "Exactly the values from 1 to 9 should come out."), rt.text("Beginne links bei −1. Es sollen genau die Werte von 0 bis 4 herauskommen.", "Start at −1 on the left. Exactly the values from 0 to 4 should come out."), rt.text("Rechts ist bei 1 Schluss. Es sollen genau die Werte von 0 bis 9 herauskommen.", "Stop at 1 on the right. Exactly the values from 0 to 9 should come out.")];
}
export function FunRangeVisual_body(self) {
let a = self.left; let b = self.right;
let step = Math.min(Math.max(self.round, 0), 2);
let top = Math.max((a * a), (b * b));
let ends = Math.min((a * a), (b * b));
let low = (((a <= 0) && (b >= 0)) ? 0 : ends);
let solved = FunRangeVisual_isSolved(self, step, a, b);
let $__builder0$2 = rt.v.haptic(rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = FunGoal(rt.text(("" + ("Aufgabe ") + rt.int((step + 1)) + (" von 3")), ("" + ("Task ") + rt.int((step + 1)) + (" of 3"))), rt.seq.at(FunRangeVisual_goals(self), step));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Parabel. Definitionsbereich von ") + rt.seqNumber(a) + (" bis ") + rt.seqNumber(b) + (", Wertebereich von ") + rt.seqNumber(low) + (" bis ") + rt.seqNumber(top) + "."), ("" + ("Parabola. Domain from ") + rt.seqNumber(a) + (" to ") + rt.seqNumber(b) + (", range from ") + rt.seqNumber(low) + (" to ") + rt.seqNumber(top) + ".")), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.6), 3.6, true), new rt.Range((-0.9), 9.8, true), size);
Ctx_funAxes(context, scale, [(-3), (-2), (-1), 0, 1, 2, 3], [0, 1, 4, 9]);
Ctx_funCurve(context, scale, (-3.2), 3.2, rt.alpha(rt.color.tertiary, 0.6), 2, undefined, (($0) => [$0, ($0 * $0)]));
let highest = ((Math.abs(a) >= Math.abs(b)) ? a : b);
Ctx_seqLine(context, SeqScale_point(scale, highest, top), SeqScale_point(scale, 0, top), SeqColor_good(), 1.5, true);
Ctx_seqLine(context, SeqScale_point(scale, a, 0), SeqScale_point(scale, a, (a * a)), SeqColor_marker(), 1.5, true);
Ctx_seqLine(context, SeqScale_point(scale, b, 0), SeqScale_point(scale, b, (b * b)), SeqColor_marker(), 1.5, true);
Ctx_funCurve(context, scale, a, b, SeqColor_point(), 4, undefined, (($0$2) => [$0$2, ($0$2 * $0$2)]));
Ctx_seqLine(context, SeqScale_point(scale, 0, low), SeqScale_point(scale, 0, top), SeqColor_good(), 7);
Ctx_seqLine(context, SeqScale_point(scale, a, 0), SeqScale_point(scale, b, 0), SeqColor_marker(), 7);
Ctx_seqDot(context, SeqScale_point(scale, a, (a * a)), SeqColor_point(), 5);
Ctx_seqDot(context, SeqScale_point(scale, b, (b * b)), SeqColor_point(), 5);
}));
let $__builder2 = SeqSlider(rt.text("Linker Rand a", "Left end a"), ("a = " + rt.seqNumber(a)), ({ get: (() => self.left), set: (($0$3) => {
self.left = $0$3;
self.right = Math.max(self.right, $0$3);
}) }), new rt.Range((-3), 3, true));
let $__builder3 = SeqSlider(rt.text("Rechter Rand b", "Right end b"), ("b = " + rt.seqNumber(b)), ({ get: (() => self.right), set: (($0$4) => {
self.right = $0$4;
self.left = Math.min(self.left, $0$4);
}) }), new rt.Range((-3), 3, true));
let $__builder4 = SeqStatus((solved ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), FunRangeVisual_message(self, step, a, b, low, ends, top, solved));
let $__builder5 = null;
if (solved) {
let $__builder6 = SeqButton(((step < 2) ? rt.text("Nächste Aufgabe", "Next task") : rt.text("Noch einmal", "Again")), ((step < 2) ? "arrow.right" : "arrow.counterclockwise"), undefined, (() => {
self.round = ((step < 2) ? (step + 1) : 0);
self.left = (-2);
self.right = (-1);
}));
let $__builder7 = $__builder6;
$__builder5 = rt.v.maybe($__builder7);
} else {
$__builder5 = rt.v.maybe(null);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", solved, ((_u, now) => now)), "selection", self.left), "selection", self.right);
return $__builder0$2;
}
export function FunRangeVisual_message(self, step, a, b, low, ends, top, solved) {
if (solved) {
$W2: { const $s1 = step;
if (rt.eq(0, $s1)) {
return ((a > 0) ? rt.text("Geschafft mit [1, 3]. Mit [−3, −1] geht es auch, dort läuft die Kurve die gleichen Höhen ab.", "Done with [1, 3]. [−3, −1] works too: the curve passes the same heights there.") : rt.text("Geschafft mit [−3, −1]. Mit [1, 3] geht es auch, dort läuft die Kurve die gleichen Höhen ab.", "Done with [−3, −1]. [1, 3] works too: the curve passes the same heights there."));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Geschafft. An den Rändern stehen 1 und 4. Der tiefste Wert 0 liegt aber mittendrin, bei x = 0.", "Done. The ends give 1 and 4. But the lowest value 0 lies in between, at x = 0.");
break $W2; }
{
return rt.text("Geschafft. Diesmal kommt der größte Wert vom linken Rand: (−3)² = 9.", "Done. This time the largest value comes from the left end: (−3)² = 9.");
break $W2; }
}
}
if ((a === b)) {
return rt.text(("" + ("Nur die Zahl ") + rt.seqNumber(a) + (" darf hinein, also kommt auch nur ein Wert heraus: ") + rt.seqNumber(top) + "."), ("" + ("Only the number ") + rt.seqNumber(a) + (" may go in, so only one value comes out: ") + rt.seqNumber(top) + "."));
}
let range = ("" + ("[") + rt.seqNumber(low) + (", ") + rt.seqNumber(top) + ("]"));
if ((low < ends)) {
return rt.text(("" + ("Wertebereich ") + range + (". Die Ränder ergeben ") + rt.seqNumber((a * a)) + (" und ") + rt.seqNumber((b * b)) + (", der tiefste Wert liegt dazwischen.")), ("" + ("Range ") + range + (". The ends give ") + rt.seqNumber((a * a)) + (" and ") + rt.seqNumber((b * b)) + ("; the lowest value lies in between.")));
}
return rt.text(("" + ("Gerade ist der Wertebereich ") + range + "."), ("" + ("Right now the range is ") + range + "."));
}
export const FunChainVisual = rt.struct("FunChainVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "input", w: 'State', d: () => 2.0 }], { body: (self) => FunChainVisual_body(self) });
export const FunChainVisual_Machine = rt.struct("FunChainVisual_Machine", 'plain', [{ n: "name" }, { n: "run" }]);
export function FunChainVisual_pair(index) {
let square = FunChainVisual_Machine(rt.text("hoch 2", "squared"), (($0) => ($0 * $0)));
let double$ = FunChainVisual_Machine(rt.text("mal 2", "times 2"), (($0$2) => (2 * $0$2)));
$W2: { const $s1 = index;
if (rt.eq(0, $s1)) {
return [FunChainVisual_Machine("+ 1", (($0$3) => ($0$3 + 1))), square];
break $W2; }
if (rt.eq(1, $s1)) {
return [FunChainVisual_Machine("+ 3", (($0$4) => ($0$4 + 3))), double$];
break $W2; }
{
return [FunChainVisual_Machine("+ 3", (($0$5) => ($0$5 + 3))), FunChainVisual_Machine("− 5", (($0$6) => ($0$6 - 5)))];
break $W2; }
}
}
export function FunChainVisual_body(self) {
const $t1 = FunChainVisual_pair(self.choice); let first = $t1[0]; let second = $t1[1];
let x = self.input;
let top = second.run(first.run(x)); let bottom = first.run(second.run(x));
let same = (top === bottom);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("+1 und hoch 2", "+1 and squared"), rt.text("+3 und mal 2", "+3 and times 2"), rt.text("+3 und −5", "+3 and −5")], ({ get: (() => self.choice), set: ((index) => {
self.input = 2;
self.choice = index;
}) }));
let $__builder1 = FunChainVisual_row(self, x, first, second, same);
let $__builder2 = FunChainVisual_row(self, x, second, first, same);
let $__builder3 = SeqSlider(rt.text("Eingabe x", "Input x"), ("x = " + rt.seqNumber(x)), rt.binding(self, "input"), new rt.Range((-4), 4, true));
let $__builder4 = SeqStatus((same ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), FunChainVisual_message(self, self.choice, x, top, bottom));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.input);
return $__builder0$2;
}
export function FunChainVisual_message(self, choice, x, top, bottom) {
if ((choice === 2)) {
return rt.text(("" + ("Beide Wege ergeben ") + rt.seqNumber(top) + (". Findest du eine Eingabe, bei der sie sich unterscheiden?")), ("" + ("Both ways give ") + rt.seqNumber(top) + (". Can you find an input where they differ?")));
}
if ((top === bottom)) {
return rt.text(("" + ("Bei x = ") + rt.seqNumber(x) + (" ergeben beide Wege ") + rt.seqNumber(top) + (". Gilt das auch für die Nachbarn?")), ("" + ("At x = ") + rt.seqNumber(x) + (" both ways give ") + rt.seqNumber(top) + (". Is it true for the neighbours too?")));
}
let gap = rt.seqNumber(Math.abs((top - bottom)));
return ((choice === 1) ? rt.text(("" + rt.seqNumber(top) + (" und ") + rt.seqNumber(bottom) + (": Der Unterschied ist ") + gap + (". Ändert er sich, wenn du x verschiebst?")), ("" + rt.seqNumber(top) + (" and ") + rt.seqNumber(bottom) + (": the difference is ") + gap + (". Does it change when you move x?"))) : rt.text(("" + rt.seqNumber(top) + (" und ") + rt.seqNumber(bottom) + (": Der Unterschied ist ") + gap + (". Bei welchem x verschwindet er?")), ("" + rt.seqNumber(top) + (" and ") + rt.seqNumber(bottom) + (": the difference is ") + gap + (". For which x does it vanish?"))));
}
export function FunChainVisual_row(self, x, a, b, same) {
let middle = a.run(x); let end = b.run(middle);
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.pad(rt.v.hstack(undefined, 4, (() => {
let $__builder0 = FunChainVisual_number(self, x, rt.color.ink);
let $__builder1 = FunChainVisual_arrow(self);
let $__builder2 = FunChainVisual_box(self, a.name);
let $__builder3 = FunChainVisual_arrow(self);
let $__builder4 = FunChainVisual_number(self, middle, rt.color.secondary);
let $__builder5 = FunChainVisual_arrow(self);
let $__builder6 = FunChainVisual_box(self, b.name);
let $__builder7 = FunChainVisual_arrow(self);
let $__builder8 = FunChainVisual_number(self, end, (same ? SeqColor_good() : SeqColor_point()));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6, $__builder7, $__builder8);
})), "vertical", 10), "horizontal", 6), rt.v.fill(rt.v.rounded(14), rt.color.background)), "ignore"), rt.text(("" + ("Aus ") + rt.seqNumber(x) + (" wird erst ") + rt.seqNumber(middle) + (", dann ") + rt.seqNumber(end)), ("" + rt.seqNumber(x) + (" first becomes ") + rt.seqNumber(middle) + (", then ") + rt.seqNumber(end))));
}
export function FunChainVisual_arrow(self) {
return rt.v.color(rt.v.font(rt.v.icon("arrow.right"), rt.systemFont(9, "bold")), rt.color.tertiary);
}
export function FunChainVisual_box(self, name) {
return rt.v.background(rt.v.frame(rt.v.pad(rt.v.color(rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(name), rt.appFont(14, "bold")), 1), 0.7), rt.color.white), "horizontal", 4), 58, 38), rt.v.fill(rt.v.rounded(10), rt.color.accent));
}
export function FunChainVisual_number(self, value, color) {
return rt.v.flex(rt.v.color(rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value)), rt.appFont(17, "bold"))), 1), 0.7), color), undefined, undefined, Infinity);
}
export const FunInverseVisual = rt.struct("FunInverseVisual", 'view', [{ n: "start", w: 'State', d: () => (-2.0) }], { body: (self) => FunInverseVisual_body(self) });
export function FunInverseVisual_body(self) {
let a = self.start;
let isInvertible = (a >= 0);
let s = Math.min((-a), 1);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(310, (isInvertible ? rt.text(("" + ("Parabel ab x gleich ") + rt.seqNumber(a) + (" und ihr Spiegelbild. Das Spiegelbild ist der Graph einer Funktion.")), ("" + ("Parabola from x equal to ") + rt.seqNumber(a) + (" and its mirror image, which is the graph of a function."))) : rt.text(("" + ("Parabel ab x gleich ") + rt.seqNumber(a) + (" und ihr Spiegelbild. Das Spiegelbild hat Stellen mit zwei Werten.")), ("" + ("Parabola from x equal to ") + rt.seqNumber(a) + (" and its mirror image, which has positions with two values.")))), ((context, size) => {
let y = new rt.Range((-2.4), 4.6, true);
let unit = Math.max(1, ((size.height - 32) / 7));
let half = Math.max(1, (((size.width - 46) / unit) / 2));
let scale = SeqScale(new rt.Range((1.1 - half), (1.1 + half), true), y, size);
Ctx_funAxes(context, scale, [(-2), (-1), 0, 1, 2, 3, 4], [(-2), (-1), 0, 1, 2, 3, 4]);
Ctx_seqLine(context, SeqScale_point(scale, (-2.2), (-2.2)), SeqScale_point(scale, 4.4, 4.4), rt.color.tertiary, 1.5, true);
Ctx_seqLabel(context, "y = x", SeqScale_point(scale, 3.55, 4.05), rt.unit.trailing, undefined, undefined, true);
Ctx_funCurve(context, scale, a, 2.1, SeqColor_point(), 4, undefined, (($0) => [$0, ($0 * $0)]));
Ctx_funCurve(context, scale, a, 2.1, SeqColor_good(), 4, undefined, (($0$2) => [($0$2 * $0$2), $0$2]));
if ((a < 0)) {
let last = Math.min((-a), 2.1);
Ctx_funCurve(context, scale, a, last, SeqColor_bad(), 4, undefined, (($0$3) => [($0$3 * $0$3), $0$3]));
Ctx_seqLine(context, SeqScale_point(scale, (-s), (s * s)), SeqScale_point(scale, s, (s * s)), SeqColor_bad(), 1.5, true);
Ctx_seqLine(context, SeqScale_point(scale, (s * s), (-s)), SeqScale_point(scale, (s * s), s), SeqColor_bad(), 1.5, true);
$L1: for (const x of rt.iter([(-s), s])) {

Ctx_funMark(context, SeqScale_point(scale, x, (s * s)));
Ctx_funMark(context, SeqScale_point(scale, (s * s), x));
}
} else {
Ctx_seqLine(context, SeqScale_point(scale, 2, 4), SeqScale_point(scale, 4, 2), rt.color.tertiary, 1.5, true);
Ctx_funMark(context, SeqScale_point(scale, 2, 4));
Ctx_funMark(context, SeqScale_point(scale, 4, 2));
Ctx_seqLabel(context, "(2, 4)", rt.point((SeqScale_x_2(scale, 2) - 10), SeqScale_y_2(scale, 4)), rt.unit.trailing, rt.color.ink, 13, true);
Ctx_seqLabel(context, "(4, 2)", rt.point(SeqScale_x_2(scale, 4), (SeqScale_y_2(scale, 2) + 17)), undefined, rt.color.ink, 13, true);
}
Ctx_seqLabel(context, "f", SeqScale_point(scale, 2.35, 4.35), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, rt.text("Spiegelbild", "Mirror image"), SeqScale_point(scale, 3.1, 0.8), undefined, ((a < 0) ? SeqColor_bad() : SeqColor_good()), 13, true);
}));
let $__builder1 = SeqSlider(rt.text("Definitionsbereich ab a", "Domain starts at a"), ("a = " + rt.seqNumber(a)), rt.binding(self, "start"), new rt.Range((-2), 1, true), 0.5);
let $__builder2;
if ((a < 0)) {
let value = rt.seqNumber((s * s));
let $__builder3 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Der Wert ") + value + (" kommt zweimal vor, bei ") + rt.seqNumber((-s)) + (" und bei ") + rt.seqNumber(s) + (". Das Spiegelbild hat dort zwei Punkte übereinander, es ist keine Funktion.")), ("" + ("The value ") + value + (" occurs twice, at ") + rt.seqNumber((-s)) + (" and at ") + rt.seqNumber(s) + (". The mirror image has two points above each other there, so it is not a function."))));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, rt.v.either(0, $__builder4));
} else if ((a === 0)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Weiter nach links geht es nicht. Ab a = 0 kommt jeder Wert nur einmal vor, und das Spiegelbild ist die Wurzelfunktion.", "You cannot go further left. From a = 0 on, every value occurs only once, and the mirror image is the square root function."));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(0, rt.v.either(1, $__builder6));
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Das Spiegelbild ist eine Funktion. Der Definitionsbereich darf aber noch weiter nach links reichen.", "The mirror image is a function. But the domain can still reach further left."));
let $__builder8 = $__builder7;
$__builder2 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "success", isInvertible, ((_u, now) => now)), "selection", self.start);
return $__builder0$2;
}
export const FunSymmetryVisual = rt.struct("FunSymmetryVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "move", w: 'State', d: () => 0 }], { body: (self) => FunSymmetryVisual_body(self) });
export function FunSymmetryVisual_value(choice, x) {
$W2: { const $s1 = choice;
if (rt.eq(0, $s1)) {
return (x * x);
break $W2; }
if (rt.eq(1, $s1)) {
return ((x * x) * x);
break $W2; }
if (rt.eq(2, $s1)) {
return ((x * x) + x);
break $W2; }
{
return (((x * x) * x) - (3 * x));
break $W2; }
}
}
export function FunSymmetryVisual_body(self) {
let c = self.choice; let turns = (self.move === 1);
let right = FunSymmetryVisual_value(c, 1); let left = FunSymmetryVisual_value(c, (-1));
let expected = (turns ? (-right) : right);
let fits = ((c === 0) ? (!turns) : ((c === 2) ? false : turns));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(x^2\\)", "\\(x^3\\)", "\\(x^2 + x\\)", "\\(x^3 - 3x\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Graph und gelbe Kopie der rechten Hälfte, ") + (turns ? "um den Ursprung gedreht" : "nach links geklappt") + (". ") + (fits ? "Sie passt." : "Sie passt nicht.")), ("" + ("Graph and yellow copy of the right half, ") + (turns ? "turned about the origin" : "folded to the left") + (". ") + (fits ? "It fits." : "It does not fit."))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.6), 2.6, true), new rt.Range((-4.5), 4.5, true), size);
Ctx_funAxes(context, scale, [(-2), (-1), 0, 1, 2], [(-4), (-2), 0, 2, 4]);
Ctx_funCurve(context, scale, (-2.5), 0, rt.alpha(SeqColor_point(), 0.55), 4, undefined, (($0) => [$0, FunSymmetryVisual_value(c, $0)]));
Ctx_funCurve(context, scale, 0, 2.5, SeqColor_point(), 5, undefined, (($0$2) => [$0$2, FunSymmetryVisual_value(c, $0$2)]));
Ctx_funCurve(context, scale, 0, 2.5, (fits ? SeqColor_good() : SeqColor_marker()), 3, true, (($0$3) => [(-$0$3), (turns ? (-FunSymmetryVisual_value(c, $0$3)) : FunSymmetryVisual_value(c, $0$3))]));
Ctx_seqDot(context, SeqScale_point(scale, 1, right), SeqColor_point(), 6);
Ctx_seqDot(context, SeqScale_point(scale, (-1), left), SeqColor_point(), 6);
Ctx_funMark(context, SeqScale_point(scale, (-1), expected), 4);
}));
let $__builder2 = SeqChips([rt.text("Nach links klappen", "Fold to the left"), rt.text("Halb drehen", "Half turn")], rt.binding(self, "move"));
let $__builder3 = SeqStatus((fits ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (fits ? rt.text((("" + ("Passt. Bei 1 steht der Wert ") + rt.seqNumber(right) + (", bei −1 steht ") + rt.seqNumber(left) + (". ")) + (turns ? "Das Vorzeichen wechselt." : "Die Höhe bleibt gleich.")), (("" + ("It fits. The value at 1 is ") + rt.seqNumber(right) + (", at −1 it is ") + rt.seqNumber(left) + (". ")) + (turns ? "The sign changes." : "The height stays the same."))) : (rt.text(("" + ("Passt nicht. Bei −1 müsste ") + rt.seqNumber(expected) + (" stehen, dort ist aber ") + rt.seqNumber(left) + "."), ("" + ("It does not fit. The value at −1 should be ") + rt.seqNumber(expected) + (", but it is ") + rt.seqNumber(left) + ".")) + ((c === 2) ? rt.text(" Hilft die andere Bewegung?", " Does the other move help?") : ""))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", fits, ((_u, now) => now));
return $__builder0$2;
}
export const FunShiftVisual = rt.struct("FunShiftVisual", 'view', [{ n: "round", w: 'State', d: () => 0 }, { n: "dx", w: 'State', d: () => 0.0 }, { n: "dy", w: 'State', d: () => 0.0 }, { n: "checked", w: 'State', d: () => false }], { body: (self) => FunShiftVisual_body(self) });
export const FunShiftVisual_Goal = rt.struct("FunShiftVisual_Goal", 'plain', [{ n: "term" }, { n: "x" }, { n: "y" }]);
export const FunShiftVisual_goals = rt.lazy(() => [FunShiftVisual_Goal("\\((x-3)^2\\)", 3, 0), FunShiftVisual_Goal("\\((x+2)^2\\)", (-2), 0), FunShiftVisual_Goal("\\((x+1)^2-2\\)", (-1), (-2))]);
export function FunShiftVisual_body(self) {
let step = Math.min(Math.max(self.round, 0), (rt.seq.count(FunShiftVisual_goals()) - 1));
let goal = rt.seq.at(FunShiftVisual_goals(), step);
let shiftX = self.dx; let shiftY = self.dy;
let won = ((self.checked && (shiftX === goal.x)) && (shiftY === goal.y));
let $__builder0$3 = rt.v.haptic(rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Runde ") + rt.int((step + 1)) + (" von 3")), ("" + ("Round ") + rt.int((step + 1)) + (" of 3")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.color(rt.v.fixed(rt.v.math(goal.term, 20, true)), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = SeqPlot(250, rt.text(("" + ("Graue Parabel mit Scheitel im Ursprung, gelbe Parabel mit Scheitel in ") + funPair(shiftX, shiftY)), ("" + ("Grey parabola with vertex at the origin, yellow parabola with vertex at ") + funPair(shiftX, shiftY))), ((context, size) => {
let scale = SeqScale(new rt.Range((-5.4), 5.4, true), new rt.Range((-3.6), 5.6, true), size);
Ctx_funAxes(context, scale, [(-4), (-2), 0, 2, 4], [(-2), 0, 2, 4]);
Ctx_funCurve(context, scale, (-2.4), 2.4, rt.color.tertiary, 2.5, undefined, (($0) => [$0, ($0 * $0)]));
Ctx_funCurve(context, scale, (-3), 3, (won ? SeqColor_good() : SeqColor_marker()), 4, undefined, (($0$2) => [($0$2 + shiftX), (($0$2 * $0$2) + shiftY)]));
Ctx_funMark(context, SeqScale_point(scale, shiftX, shiftY));
Ctx_seqLabel(context, funPair(shiftX, shiftY), rt.point(SeqScale_x_2(scale, shiftX), (SeqScale_y_2(scale, shiftY) + 17)), undefined, rt.color.ink, 13, true);
}));
let $__builder2$2 = SeqSlider(rt.text("Nach rechts", "To the right"), rt.seqNumber(self.dx), ({ get: (() => self.dx), set: (($0$3) => {
self.dx = $0$3;
self.checked = false;
}) }), new rt.Range((-4), 4, true));
let $__builder3 = SeqSlider(rt.text("Nach oben", "Upwards"), rt.seqNumber(self.dy), ({ get: (() => self.dy), set: (($0$4) => {
self.dy = $0$4;
self.checked = false;
}) }), new rt.Range((-3), 3, true));
let $__builder4;
if ((!self.checked)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Schiebe die gelbe Parabel dorthin, wo der Graph zu diesem Term liegt. Dann prüfe.", "Move the yellow parabola to where the graph of this term lies. Then check."));
let $__builder6 = SeqButton(rt.text("Prüfen", "Check"), "checkmark", undefined, (() => self.checked = true));
let $__builder7 = rt.v.block($__builder5, $__builder6);
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if (won) {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Richtig. Die Klammer wird bei x = ") + rt.seqNumber(goal.x) + (" zu 0, dort liegt der Scheitel.")), ("" + ("Right. The bracket becomes 0 at x = ") + rt.seqNumber(goal.x) + (", and that is where the vertex lies."))));
let $__builder9 = SeqButton(((step < 2) ? rt.text("Nächste Runde", "Next round") : rt.text("Noch einmal", "Again")), ((step < 2) ? "arrow.right" : "arrow.counterclockwise"), undefined, (() => {
self.round = ((step < 2) ? (step + 1) : 0);
self.dx = 0;
self.dy = 0;
self.checked = false;
}));
let $__builder10 = rt.v.block($__builder8, $__builder9);
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder10));
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.bad, FunShiftVisual_hint(self, goal, shiftX, shiftY));
let $__builder12 = $__builder11;
$__builder4 = rt.v.either(1, $__builder12);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "success", won, ((_u, now) => now)), "selection", self.dx), "selection", self.dy);
return $__builder0$3;
}
export function FunShiftVisual_hint(self, goal, x, y) {
if (!rt.eq(x, goal.x)) {
let inside = (x - goal.x);
let start = rt.text(("" + ("Dein Scheitel liegt bei x = ") + rt.seqNumber(x) + (". Setze das in die Klammer ein: Es kommt ") + rt.seqNumber(inside) + (" heraus und nicht 0.")), ("" + ("Your vertex is at x = ") + rt.seqNumber(x) + (". Put that into the bracket: you get ") + rt.seqNumber(inside) + (", not 0.")));
return (start + ((x === (-goal.x)) ? rt.text(" Probiere die andere Seite.", " Try the other side.") : rt.text(" Für welches x wird sie 0?", " For which x is it 0?")));
}
return ((goal.y === 0) ? rt.text("Waagerecht stimmt es. Hinter der Klammer steht aber nichts mehr, also bleibt die Höhe 0.", "Horizontally it is right. But nothing follows the bracket, so the height stays 0.") : rt.text("Waagerecht stimmt es. Im Scheitel ist die Klammer 0, übrig bleibt die Zahl dahinter. Welche Höhe ist das?", "Horizontally it is right. At the vertex the bracket is 0, so only the number after it is left. Which height is that?"));
}
export const FunStretchVisual = rt.struct("FunStretchVisual", 'view', [{ n: "task", w: 'State', d: () => 0 }, { n: "place", w: 'State', d: () => 0 }, { n: "factor", w: 'State', d: () => 1.0 }], { body: (self) => FunStretchVisual_body(self) });
export const FunStretchVisual_corners = rt.lazy(() => [[0, 0], [1, 2], [3, 1]]);
export const FunStretchVisual_solutions = rt.lazy(() => [[0, 2], [1, 0.5], [1, (-1)], [0, (-1)]]);
export function FunStretchVisual_goals(self) {
return [rt.text("Mach den Graphen doppelt so hoch.", "Make the graph twice as high."), rt.text("Mach den Graphen doppelt so breit.", "Make the graph twice as wide."), rt.text("Klappe ihn an der y-Achse nach links.", "Flip it across the y-axis to the left."), rt.text("Klappe ihn an der x-Achse nach unten.", "Flip it across the x-axis, upside down.")];
}
export function FunStretchVisual_body(self) {
let step = Math.min(Math.max(self.task, 0), (rt.seq.count(FunStretchVisual_solutions()) - 1));
let inner = (self.place === 1);
let a = self.factor;
let solved = ((rt.seq.at(FunStretchVisual_solutions(), step)[0] === self.place) && (rt.seq.at(FunStretchVisual_solutions(), step)[1] === a));
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = FunGoal(rt.text(("" + ("Aufgabe ") + rt.int((step + 1)) + (" von 4")), ("" + ("Task ") + rt.int((step + 1)) + (" of 4"))), rt.seq.at(FunStretchVisual_goals(self), step));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Streckenzug und gelbe Kopie mit dem Faktor ") + rt.seqNumber(a) + (" ") + (inner ? "vor" : "nach") + (" der Maschine")), ("" + ("Broken line and yellow copy with the factor ") + rt.seqNumber(a) + (" ") + (inner ? "before" : "after") + (" the machine"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-6.6), 6.6, true), new rt.Range((-4.6), 4.6, true), size);
Ctx_funAxes(context, scale, [(-6), (-4), (-2), 0, 2, 4, 6], [(-4), (-2), 0, 2, 4]);
FunStretchVisual_draw(self, context, scale, rt.seq.map(FunStretchVisual_corners(), (($0) => SeqScale_point(scale, $0[0], $0[1]))), SeqColor_point(), 3);
let color = (solved ? SeqColor_good() : SeqColor_marker());
if ((inner && (a === 0))) {
Ctx_seqLine(context, SeqScale_point(scale, (-6.4), 0), SeqScale_point(scale, 6.4, 0), color, 4);
} else {
let copy = rt.seq.map(FunStretchVisual_corners(), (($0$2) => (inner ? SeqScale_point(scale, ($0$2[0] / a), $0$2[1]) : SeqScale_point(scale, $0$2[0], (a * $0$2[1])))));
FunStretchVisual_draw(self, context, scale, copy, color, 4);
$L1: for (const p of rt.iter(rt.seq.dropFirst(copy))) {

Ctx_funMark(context, p, 4);
}
}
}));
let $__builder2 = SeqChips(["\\(a \\cdot f(x)\\)", "\\(f(a \\cdot x)\\)"], rt.binding(self, "place"));
let $__builder3 = SeqSlider(rt.text("Faktor a", "Factor a"), ("a = " + rt.seqNumber(a)), rt.binding(self, "factor"), new rt.Range((-2), 2, true), 0.5);
let $__builder4 = SeqStatus((solved ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), FunStretchVisual_message(self, inner, a, solved));
let $__builder5 = null;
if (solved) {
let $__builder6 = SeqButton(((step < 3) ? rt.text("Nächste Aufgabe", "Next task") : rt.text("Noch einmal", "Again")), ((step < 3) ? "arrow.right" : "arrow.counterclockwise"), undefined, (() => {
self.task = ((step < 3) ? (step + 1) : 0);
self.factor = 1;
}));
let $__builder7 = $__builder6;
$__builder5 = rt.v.maybe($__builder7);
} else {
$__builder5 = rt.v.maybe(null);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", solved, ((_u, now) => now)), "selection", self.factor);
return $__builder0$2;
}
export function FunStretchVisual_draw(self, context, scale, points, color, width) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
rt.ctx.stroke(context, path, color, rt.strokeStyle(width, "round", "round"));
$L1: for (const p of rt.iter(points)) {

Ctx_seqDot(context, p, color, width);
}
}
export function FunStretchVisual_message(self, inner, a, solved) {
if ((a === 1)) {
return rt.text("Mal 1 ändert nichts, Gelb liegt genau auf Blau. Verändere den Faktor.", "Times 1 changes nothing, yellow lies exactly on blue. Change the factor.");
}
let start = (solved ? rt.text("Geschafft. ", "Done. ") : "");
let number = rt.seqNumber(a);
if (inner) {
if ((a === 0)) {
return rt.text("Jetzt kommt immer 0 in der Maschine an, egal welches x. Überall steht der Wert f(0) = 0.", "Now 0 always arrives at the machine, whatever x is. The value is f(0) = 0 everywhere.");
}
let place = ((Math.abs(a) === 1.5) ? ((a < 0) ? "−2/3" : "2/3") : rt.seqNumber((1 / a)));
return (start + rt.text(("" + ("Der Punkt (1, 2) liegt jetzt bei x = ") + place + (", denn ") + number + (" · ") + (((a < 0) || ((1 / a) < 0)) ? (("(" + place) + ")") : place) + (" = 1. Die Höhe bleibt 2.")), ("" + ("The point (1, 2) is now at x = ") + place + (", because ") + number + (" · ") + (((1 / a) < 0) ? (("(" + place) + ")") : place) + (" = 1. The height stays 2."))));
}
if ((a === 0)) {
return rt.text("Jeder Wert mal 0 ist 0. Der Graph liegt flach auf der x-Achse.", "Every value times 0 is 0. The graph lies flat on the x-axis.");
}
return (start + rt.text(("" + ("Aus der Höhe 2 wird ") + number + (" · 2 = ") + rt.seqNumber((2 * a)) + (". Die Stelle x = 1 bleibt.")), ("" + ("The height 2 becomes ") + number + (" · 2 = ") + rt.seqNumber((2 * a)) + (". The position x = 1 stays."))));
}
