// Erzeugt mit `npm run port-visuals` aus LessonLimitVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function Ctx_limHole(self, point, color, radius = 5.5) {
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - radius), (point.y - radius), (2 * radius), (2 * radius)));
rt.ctx.fill(self, circle, rt.color.card);
rt.ctx.stroke(self, circle, color, 2.5);
}
export function Ctx_limCurve(self, scale, a, b, samples = 200, color, width = 3, f) {
let path = rt.paths.empty();
let isDrawing = false;
let margin = ((scale.y.upperBound - scale.y.lowerBound) * 0.06);
$L1: for (const k of rt.iter(new rt.Range(0, samples, true))) {

let x = (a + (((b - a) * k) / samples));
let y = f(x);
if (!(Number.isFinite(y) && (y > (scale.y.lowerBound - margin)) && (y < (scale.y.upperBound + margin)))) {
isDrawing = false;
continue $L1;
}
if (isDrawing) {
(path = rt.paths.line(path, SeqScale_point(scale, x, y)));
} else {
(path = rt.paths.move(path, SeqScale_point(scale, x, y)));
isDrawing = true;
}
}
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round"));
}
export function Ctx_limRect(self, scale, x, y, color) {
let a = SeqScale_point(scale, x.lowerBound, y.upperBound); let b = SeqScale_point(scale, x.upperBound, y.lowerBound);
rt.ctx.fill(self, rt.paths.rect(rt.paths.empty(), rt.rect(a.x, a.y, (b.x - a.x), (b.y - a.y))), color);
}
export const LimReadout = rt.struct("LimReadout", 'view', [{ n: "title" }, { n: "value" }], { body: (self) => LimReadout_body(self) });
export function LimReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary), false, true);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(24, "display")), rt.color.ink), 1), 0.6);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const LimSpeedVisual = rt.struct("LimSpeedVisual", 'view', [{ n: "side", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => LimSpeedVisual_body(self) });
export const LimSpeedVisual_spans = rt.lazy(() => [1, 0.5, 0.2, 0.1, 0.05, 0.01, 0.001, 0]);
export function LimSpeedVisual_fall(self, t) {
return ((5 * t) * t);
}
export function LimSpeedVisual_body(self) {
let span = rt.seq.at(LimSpeedVisual_spans(), Math.trunc(self.position));
let h = ((self.side === 0) ? span : (-span));
let way = Math.abs((LimSpeedVisual_fall(self, (1 + h)) - 5));
let speed = (10 + (5 * h));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("kurz danach", "just after"), rt.text("kurz davor", "just before")], rt.binding(self, "side"));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Fallweg über der Zeit, Zeitspanne ") + rt.seqNumber(span, 3) + (" Sekunden")), ("" + ("Distance fallen over time, time span ") + rt.seqNumber(span, 3) + (" seconds"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.05), 2.1, true), new rt.Range((-1), 21.5, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2], [0, 5, 10, 15, 20], 0);
Ctx_seqLabel(context, rt.text("Fallweg in m", "distance in m"), rt.point((scale.left + 6), 12), rt.unit.leading);
Ctx_seqLabel(context, rt.text("Zeit in s", "time in s"), rt.point(SeqScale_x_2(scale, 1.5), (size.height - 9)));
if ((span > 0)) {
Ctx_limCurve(context, scale, 0, 2.1, 100, SeqColor_marker(), 4, (($0) => (5 + (speed * ($0 - 1)))));
}
Ctx_limCurve(context, scale, 0, 2.05, undefined, SeqColor_point(), undefined, (($0$2) => LimSpeedVisual_fall(self, $0$2)));
Ctx_seqDot(context, SeqScale_point(scale, 1, 5), SeqColor_point(), 5.5);
if ((span > 0)) {
Ctx_seqDot(context, SeqScale_point(scale, (1 + h), LimSpeedVisual_fall(self, (1 + h))), SeqColor_point(), 5.5, (span > 0.04));
}
}));
let $__builder2 = LimReadout(((span > 0) ? rt.text(("" + rt.seqNumber(way, 6) + (" m in ") + rt.seqNumber(span, 3) + (" s")), ("" + rt.seqNumber(way, 6) + (" m in ") + rt.seqNumber(span, 3) + (" s"))) : rt.text("0 m in 0 s", "0 m in 0 s")), ((span > 0) ? (rt.seqNumber(speed, 3) + " m/s") : "0/0 = ?"));
let $__builder3 = SeqSlider(rt.text("Zeitspanne", "Time span"), (rt.seqNumber(span, 3) + " s"), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(LimSpeedVisual_spans()) - 1), true));
let $__builder4;
if ((span === 0)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, rt.text("Ohne Zeit kein Weg. Die Rechnung 0 durch 0 sagt gar nichts. Geh einen Schritt zurück.", "No time, no distance. The calculation 0 divided by 0 tells you nothing. Go one step back."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((self.position >= 5)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, ((self.side === 0) ? rt.text("Die Werte sinken auf 10 zu. Miss jetzt auch kurz davor. Kommt dort dieselbe Zahl heraus?", "The values sink towards 10. Now measure just before as well. Do you get the same number?") : rt.text("Auch von der anderen Seite steuern die Werte auf 10 zu, jetzt von unten.", "From the other side the values head for 10 too, this time from below.")));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Die Steigung der gelben Geraden ist die Durchschnittsgeschwindigkeit. Mach die Zeitspanne kürzer. Auf welche Zahl läuft sie zu?", "The slope of the yellow line is the average speed. Make the time span shorter. Which number does it head for?"));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.position);
return $__builder0$2;
}
export const LimHoleVisual = rt.struct("LimHoleVisual", 'view', [{ n: "fill", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 0.2 }], { body: (self) => LimHoleVisual_body(self) });
export function LimHoleVisual_body(self) {
let isAt = (Math.abs((self.x - 1)) < 1e-6);
let value = (isAt ? rt.seq.at([null, 2, 5], self.fill) : (self.x + 1));
let gap = Math.abs((self.x - 1));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Loch offen", "open hole"), "\\(f(1) = 2\\)", "\\(f(1) = 5\\)"], rt.binding(self, "fill"));
let $__builder1 = SeqPlot(undefined, rt.text("Gerade x plus 1 mit einem Loch bei x gleich 1", "Line x plus 1 with a hole at x equals 1"), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.1), 2.1, true), new rt.Range((-0.3), 5.6, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2], [0, 1, 2, 3, 4, 5], 0);
Ctx_seqLine(context, SeqScale_point(scale, self.x, (-0.3)), SeqScale_point(scale, self.x, (value ?? 2)), SeqColor_marker(), 4);
Ctx_seqLine(context, SeqScale_point(scale, (-0.1), 0.9), SeqScale_point(scale, 2.1, 3.1), SeqColor_point(), 3);
Ctx_limHole(context, SeqScale_point(scale, 1, 2), SeqColor_point());
if ((self.fill === 1)) {
Ctx_seqDot(context, SeqScale_point(scale, 1, 2), SeqColor_point(), 5.5);
}
if ((self.fill === 2)) {
Ctx_seqDot(context, SeqScale_point(scale, 1, 5), SeqColor_point(), 5.5);
}
{ let $c1, value$2; if (($c1 = value, true) && $c1 != null && (value$2 = $c1, true)) {
Ctx_seqDot(context, SeqScale_point(scale, self.x, value$2), (isAt ? SeqColor_point() : SeqColor_good()), 5.5, true);
} }
}));
let $__builder2 = LimReadout(("x = " + rt.seqNumber(self.x, 2)), ("f(x) = " + (rt.opt(value, (($0) => rt.seqNumber($0, 2))) ?? "?")));
let $__builder3 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(self.x, 2, true)), rt.binding(self, "x"), new rt.Range(0, 2, true), 0.05);
let $__builder4;
if (isAt) {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, rt.seq.at([rt.text("Genau hier gibt es keinen Wert. Der Grenzwert ist trotzdem 2, denn er schaut nur auf die Nachbarn.", "Right here there is no value. The limit is still 2, because it only looks at the neighbours."), rt.text("Jetzt passt der Punkt genau in das Loch. Der Grenzwert war aber schon vorher 2.", "Now the point fits exactly into the hole. But the limit was 2 before as well."), rt.text("Genau hier ist der Wert 5. Alle Nachbarn liegen trotzdem bei 2, also bleibt der Grenzwert 2.", "Right here the value is 5. All neighbours are still near 2, so the limit stays 2.")], self.fill));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((gap < 0.21)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Du bist ") + rt.seqNumber(gap, 2) + (" von 1 entfernt, und f(x) ist ") + rt.seqNumber(gap, 2) + (" von 2 entfernt. Näher an 1 heißt näher an 2.")), ("" + ("You are ") + rt.seqNumber(gap, 2) + (" away from 1, and f(x) is ") + rt.seqNumber(gap, 2) + (" away from 2. Closer to 1 means closer to 2."))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Schiebe x von beiden Seiten an die 1 heran. Ändert es etwas, wie das Loch gestopft ist?", "Move x towards 1 from both sides. Does it matter how the hole is filled?"));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", isAt);
return $__builder0$2;
}
export const LimWaysVisual = rt.struct("LimWaysVisual", 'view', [{ n: "way", w: 'State', d: () => 0 }, { n: "n", w: 'State', d: () => 1.0 }], { body: (self) => LimWaysVisual_body(self) });
export function LimWaysVisual_position(self, k) {
return rt.seq.at([(1 / k), (2 / ((4 * k) + 1)), (2 / ((4 * k) + 3))], self.way);
}
export function LimWaysVisual_goal(self) {
return rt.seq.at([0, 1, (-1)], self.way);
}
export function LimWaysVisual_body(self) {
let last = Math.trunc(self.n);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(x_n = \\frac{1}{n}\\)", "\\(x_n = \\frac{2}{4n+1}\\)", "\\(x_n = \\frac{2}{4n+3}\\)"], rt.binding(self, "way"));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Graph von Sinus pi durch x mit ") + rt.int(last) + (" markierten Stellen, alle in Höhe ") + rt.int(Math.trunc(LimWaysVisual_goal(self)))), ("" + ("Graph of sine pi over x with ") + rt.int(last) + (" marked points, all at height ") + rt.int(Math.trunc(LimWaysVisual_goal(self))))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1.03, true), new rt.Range((-1.35), 1.35, true), size);
Ctx_seqAxes(context, scale, [0, 1], [(-1), 0, 1]);
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.stride(0.97, 60, 0.04, true), (($0) => SeqScale_point(scale, (1 / $0), Math.sin((Math.PI * $0)))))));
rt.ctx.stroke(context, curve, rt.alpha(SeqColor_point(), 0.45), 1.6);
Ctx_seqLine(context, SeqScale_point(scale, 0, LimWaysVisual_goal(self)), SeqScale_point(scale, 1.03, LimWaysVisual_goal(self)), SeqColor_good(), 1.5, true);
$L1: for (const k of rt.iter(new rt.Range(1, last, true))) {

let p = SeqScale_point(scale, LimWaysVisual_position(self, k), LimWaysVisual_goal(self));
Ctx_seqDot(context, p, SeqColor_good(), ((k === last) ? 6 : 4.5), (k === last));
}
}));
let $__builder2 = SeqSlider(rt.text(("" + ("Glied n = ") + rt.int(last)), ("" + ("Term n = ") + rt.int(last))), ((("x ≈ " + rt.seqNumber(LimWaysVisual_position(self, last), 3)) + ",  f(x) = ") + rt.seqNumber(LimWaysVisual_goal(self), 0)), rt.binding(self, "n"), new rt.Range(1, 12, true));
let $__builder3 = SeqStatus(((last < 6) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good), ((last < 6) ? rt.text("Schiebe n nach rechts. Die Stellen wandern zur 0. Welche Höhe haben die Punkte?", "Move n to the right. The positions wander to 0. At which height are the points?") : rt.seq.at([rt.text("Auf diesem Weg ist jeder Wert 0. Sieht nach Grenzwert 0 aus. Prüfe jetzt einen zweiten Weg.", "On this path every value is 0. It looks like the limit is 0. Now check a second path."), rt.text("Auf diesem Weg ist jeder Wert 1. Zwei Wege zur 0, zwei Ziele: Es gibt keinen Grenzwert.", "On this path every value is 1. Two paths to 0, two goals: there is no limit."), rt.text("Auf diesem Weg ist jeder Wert −1. Schon zwei verschiedene Ziele reichen, um den Grenzwert auszuschließen.", "On this path every value is −1. Two different goals are already enough to rule out a limit.")], self.way)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.n);
return $__builder0$2;
}
export const LimBoxVisual = rt.struct("LimBoxVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "tolerance", w: 'State', d: () => 0 }, { n: "delta", w: 'State', d: () => 0.5 }], { body: (self) => LimBoxVisual_body(self) });
export const LimBoxVisual_Item = rt.struct("LimBoxVisual_Item", 'plain', [{ n: "title" }, { n: "a" }, { n: "limit" }, { n: "y" }, { n: "ticks" }, { n: "f" }, { n: "best" }]);
export const LimBoxVisual_items = rt.lazy(() => [LimBoxVisual_Item("\\(10 + 5h\\)", 0, 10, new rt.Range(6.4, 13.6, true), [7, 8, 9, 10, 11, 12, 13], (($0) => (10 + (5 * $0))), (($0$2) => ($0$2 / 5))), LimBoxVisual_Item("\\(x^2\\)", 2, 4, new rt.Range(1.2, 7.6, true), [2, 3, 4, 5, 6, 7], (($0$3) => ($0$3 * $0$3)), (($0$4) => (Math.sqrt((4 + $0$4)) - 2))), LimBoxVisual_Item("\\(\\frac{\\lvert x\\rvert}{x}\\)", 0, 1, new rt.Range((-1.9), 2.6, true), [(-1), 0, 1, 2], (($0$5) => (($0$5 < 0) ? (-1) : 1)), ((_u) => null))]);
export const LimBoxVisual_tolerances = rt.lazy(() => [1, 0.5, 0.2]);
export function LimBoxVisual_body(self) {
let item = rt.seq.at(LimBoxVisual_items(), self.choice);
let eps = rt.seq.at(LimBoxVisual_tolerances(), self.tolerance);
let best = item.best(eps);
let won = (rt.opt(best, (($0) => (self.delta <= ($0 + 1e-9)))) ?? false);
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(LimBoxVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), rt.binding(self, "choice"));
let $__builder1$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Gegner", "Opponent")), rt.appFont(14, "medium")), rt.color.secondary);
let $__builder1 = rt.v.spacer(4);
let $__builder2 = rt.v.each(rt.seq.indices(LimBoxVisual_tolerances()), (($k2) => $k2), ((index) => {
let $__builder0$4 = rt.v.a11yTraits(rt.v.button((() => rt.animate(null, (() => self.tolerance = index))), (() => {
let $__builder0$3 = rt.v.background(rt.v.flex(rt.v.pad(rt.v.color(rt.v.font(rt.v.text(("ε = " + rt.seqNumber(rt.seq.at(LimBoxVisual_tolerances(), index)))), rt.appFont(14, "bold")), ((self.tolerance === index) ? rt.color.white : rt.color.success)), "horizontal", 9), undefined, undefined, undefined, 36), rt.v.fill(rt.v.capsule(), ((self.tolerance === index) ? rt.color.success : rt.alpha(rt.color.success, 0.12))));
return $__builder0$3;
})), ((self.tolerance === index) ? "selected" : []));
return $__builder0$4;
}));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqPlot(240, rt.text(("" + ("Graph mit waagerechtem Streifen der halben Höhe ") + rt.seqNumber(eps) + (" und senkrechtem Streifen der halben Breite ") + rt.seqNumber(self.delta)), ("" + ("Graph with a horizontal strip of half-height ") + rt.seqNumber(eps) + (" and a vertical strip of half-width ") + rt.seqNumber(self.delta))), ((context, size) => {
let scale = SeqScale(new rt.Range((item.a - 0.7), (item.a + 0.7), true), item.y, size);
Ctx_seqAxes(context, scale, [Math.trunc(item.a)], item.ticks, 0);
Ctx_limRect(context, scale, new rt.Range((item.a - 0.7), (item.a + 0.7), true), new rt.Range((item.limit - eps), (item.limit + eps), true), rt.alpha(SeqColor_good(), 0.17));
Ctx_limRect(context, scale, new rt.Range((item.a - self.delta), (item.a + self.delta), true), item.y, rt.alpha(SeqColor_marker(), 0.28));
$L3: for (const edge of rt.iter([(item.a - self.delta), (item.a + self.delta)])) {

Ctx_seqLine(context, SeqScale_point(scale, edge, item.y.lowerBound), SeqScale_point(scale, edge, item.y.upperBound), SeqColor_marker(), 3);
}
let count = 280;
$L4: for (const k of rt.iter(new rt.Range(0, count, false))) {

let u = ((item.a - 0.7) + ((1.4 * k) / count)); let v = (u + (1.4 / count));
if (((u < item.a) && (v > (item.a + 1e-9)))) {
continue $L4;
}
let middle = ((u + v) / 2);
let color = ((Math.abs((middle - item.a)) > self.delta) ? rt.color.tertiary : ((Math.abs((item.f(middle) - item.limit)) < eps) ? SeqColor_good() : SeqColor_bad()));
Ctx_seqLine(context, SeqScale_point(scale, u, item.f((middle - (0.7 / count)))), SeqScale_point(scale, v, item.f((middle + (0.7 / count)))), color, 3.5);
}
Ctx_limHole(context, SeqScale_point(scale, item.a, item.limit), SeqColor_good());
if (rt.eq(best, null)) {
Ctx_limHole(context, SeqScale_point(scale, item.a, (-1)), SeqColor_bad());
}
Ctx_seqLabel(context, "2ε", rt.point((SeqScale_x_2(scale, (item.a + 0.7)) - 4), (SeqScale_y_2(scale, (item.limit + eps)) - 9)), rt.unit.trailing, SeqColor_good(), 13, true);
}));
let $__builder3 = SeqSlider(rt.text("Deine Antwort δ", "Your answer δ"), ("δ = " + rt.seqNumber(self.delta, 2, true)), rt.binding(self, "delta"), new rt.Range(0.02, 0.6, true), 0.02);
let $__builder4;
{ let $c5, best$2; if (($c5 = best, true) && $c5 != null && (best$2 = $c5, true)) {
let $__builder5 = SeqStatus((won ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (won ? rt.text(("" + ("Gewonnen. Im gelben Streifen bleibt der Graph im grünen. Möglich wäre δ bis etwa ") + rt.seqNumber(best$2, 3) + (", ein kleineres ist immer erlaubt.")), ("" + ("You win. Within the yellow strip the graph stays in the green one. δ could go up to about ") + rt.seqNumber(best$2, 3) + ("; a smaller one is always allowed."))) : rt.text("Der Graph bricht durch Deckel oder Boden, das sind die orangen Stücke. Mach δ kleiner.", "The graph breaks through the lid or the floor, those are the orange pieces. Make δ smaller.")));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text("Links von 0 liegt der Graph bei −1, egal wie schmal du den gelben Streifen machst. Hier hilft kein δ.", "Left of 0 the graph sits at −1, no matter how narrow you make the yellow strip. No δ helps here."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
} }
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "success", won, ((_u, now) => now));
return $__builder0$5;
}
export const LimBoundVisual = rt.struct("LimBoundVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "delta", w: 'State', d: () => 0.4 }], { body: (self) => LimBoundVisual_body(self) });
export const LimBoundVisual_factors = rt.lazy(() => [6.0, 7, 8]);
export function LimBoundVisual_body(self) {
let factor = rt.seq.at(LimBoundVisual_factors(), self.choice);
let reach = (factor - 6);
let holds = (self.delta <= (reach + 1e-9));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(LimBoundVisual_factors(), (($0) => ("" + ("\\(") + rt.int(Math.trunc($0)) + ("\\,\\lvert x-3\\rvert\\)")))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Abstand von x Quadrat zu 9 und die Schranke ") + rt.int(Math.trunc(factor)) + (" mal Abstand von x zu 3")), ("" + ("Distance from x squared to 9 and the bound ") + rt.int(Math.trunc(factor)) + (" times the distance from x to 3"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.8, 5.2, true), new rt.Range((-0.6), 18, true), size);
Ctx_seqAxes(context, scale, [1, 2, 3, 4, 5], [0, 5, 10, 15], 0);
Ctx_limRect(context, scale, new rt.Range((3 - self.delta), (3 + self.delta), true), new rt.Range((-0.6), 18, true), rt.alpha(SeqColor_marker(), 0.28));
$L1: for (const edge of rt.iter([(3 - self.delta), (3 + self.delta)])) {

Ctx_seqLine(context, SeqScale_point(scale, edge, (-0.6)), SeqScale_point(scale, edge, 18), SeqColor_marker(), 3);
}
Ctx_limCurve(context, scale, 0.8, 5.2, 220, SeqColor_good(), 2.5, (($0$2) => (factor * Math.abs(($0$2 - 3)))));
Ctx_limCurve(context, scale, 0.8, 5.2, 220, rt.alpha(SeqColor_point(), 0.35), undefined, (($0$3) => Math.abs((($0$3 * $0$3) - 9))));
Ctx_limCurve(context, scale, (3 - self.delta), (3 + Math.min(self.delta, Math.max(reach, 0))), undefined, SeqColor_point(), undefined, (($0$4) => Math.abs((($0$4 * $0$4) - 9))));
if ((!holds)) {
Ctx_limCurve(context, scale, (3 + reach), (3 + self.delta), undefined, SeqColor_bad(), 4, (($0$5) => Math.abs((($0$5 * $0$5) - 9))));
}
}));
let $__builder2$2 = rt.v.hstack(undefined, 18, (() => {
let $__builder0$2 = LimBoundVisual_legend(self, SeqColor_point(), "|x² − 9|");
let $__builder1$2 = LimBoundVisual_legend(self, SeqColor_good(), ("" + rt.int(Math.trunc(factor)) + ("·|x − 3|")));
let $__builder2 = rt.v.spacer(0);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Erlaubter Abstand δ zur 3", "Allowed distance δ from 3"), ("δ = " + rt.seqNumber(self.delta, 1, true)), rt.binding(self, "delta"), new rt.Range(0.1, 2.2, true), 0.1);
let $__builder4;
if ((self.choice === 0)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, rt.text("Mit 6 klappt es nie: Rechts von 3 ist x + 3 schon größer als 6. Du brauchst etwas Luft.", "With 6 it never works: to the right of 3, x + 3 is already greater than 6. You need some room."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if (holds) {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, rt.text("Im gelben Streifen liegt die blaue Kurve unter der grünen. Bis zu welchem δ geht das gut?", "Within the yellow strip the blue curve lies below the green one. Up to which δ does that work?"));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Rechts von x = ") + rt.int((Math.trunc(factor) - 3)) + (" ist x + 3 größer als ") + rt.int(Math.trunc(factor)) + (", und die Abschätzung bricht. Erlaubt ist hier höchstens δ = ") + rt.int(Math.trunc(reach)) + "."), ("" + ("To the right of x = ") + rt.int((Math.trunc(factor) - 3)) + (", x + 3 is greater than ") + rt.int(Math.trunc(factor)) + (", and the estimate breaks. Here δ may be at most ") + rt.int(Math.trunc(reach)) + ".")));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "selection", holds);
return $__builder0$3;
}
export function LimBoundVisual_legend(self, color, text) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 7, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.capsule(), color), 18, 4);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(14, "semibold")), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
export const LimGlueVisual = rt.struct("LimGlueVisual", 'view', [{ n: "c", w: 'State', d: () => 4.2 }], { body: (self) => LimGlueVisual_body(self) });
export function LimGlueVisual_body(self) {
let right = (self.c - 1);
let fits = (Math.abs((right - 2)) < 1e-6);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(undefined, rt.text(("" + ("Zwei Kurvenstücke, die sich bei x gleich 1 treffen sollen, rechtes Ziel ") + rt.seqNumber(right, 1)), ("" + ("Two pieces of a graph that should meet at x equals 1, right-hand goal ") + rt.seqNumber(right, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.5), 3, true), new rt.Range((-1.2), 5, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3], [(-1), 0, 1, 2, 3, 4], 0);
Ctx_seqLine(context, SeqScale_point(scale, 1, (-1.2)), SeqScale_point(scale, 1, 5), rt.alpha(rt.color.tertiary, 0.6), 1.5, true);
if ((!fits)) {
Ctx_seqLine(context, SeqScale_point(scale, 1, 2), SeqScale_point(scale, 1, right), SeqColor_bad(), 4);
}
Ctx_limCurve(context, scale, (-0.5), 1, undefined, SeqColor_point(), undefined, (($0) => (($0 * $0) + 1)));
Ctx_limCurve(context, scale, 1, 3, undefined, SeqColor_point(), undefined, (($0$2) => (self.c - $0$2)));
Ctx_limHole(context, SeqScale_point(scale, 1, 2), (fits ? SeqColor_good() : SeqColor_point()));
if ((!fits)) {
Ctx_limHole(context, SeqScale_point(scale, 1, right), SeqColor_point());
}
Ctx_seqDot(context, SeqScale_point(scale, 1, 0.5), rt.color.secondary, 5);
Ctx_seqLabel(context, "f(1) = 0,5".replaceAll(",", rt.text(",", ".")), rt.point((SeqScale_x_2(scale, 1) - 11), SeqScale_y_2(scale, 0.5)), rt.unit.trailing, undefined, undefined, true);
}));
let $__builder1$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = LimGlueVisual_sideValue(self, rt.text("von links", "from the left"), 2);
let $__builder1 = rt.v.spacer();
let $__builder2 = LimGlueVisual_sideValue(self, rt.text("von rechts", "from the right"), right);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Verschiebung c", "Shift c"), ("c = " + rt.seqNumber(self.c, 1, true)), rt.binding(self, "c"), new rt.Range(1, 5, true), 0.1);
let $__builder3 = SeqStatus((fits ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (fits ? rt.text("Beide Seiten laufen auf 2 zu, also ist der Grenzwert 2. Der graue Punkt f(1) = 0,5 ändert daran nichts.", "Both sides head for 2, so the limit is 2. The grey point f(1) = 0.5 does not change that.") : rt.text(("" + ("Links ist das Ziel 2, rechts ") + rt.seqNumber(right, 1) + (". Zwei Ziele, also kein Grenzwert. Schiebe das rechte Stück passend.")), ("" + ("On the left the goal is 2, on the right ") + rt.seqNumber(right, 1) + (". Two goals, so no limit. Move the right piece into place.")))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "success", fits, ((_u, now) => now));
return $__builder0$3;
}
export function LimGlueVisual_sideValue(self, title, value) {
return rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(rt.seqNumber(value, 1)), rt.appFont(22, "display")), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
export const LimPoleVisual = rt.struct("LimPoleVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "side", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => LimPoleVisual_body(self) });
export const LimPoleVisual_gaps = rt.lazy(() => [1, 0.5, 0.2, 0.1, 0.05, 0.01, 0.001]);
export const LimPoleVisual_Item = rt.struct("LimPoleVisual_Item", 'plain', [{ n: "title" }, { n: "y" }, { n: "ticks" }, { n: "top" }, { n: "bottom" }]);
export const LimPoleVisual_items = rt.lazy(() => [LimPoleVisual_Item("\\(\\frac{x+1}{x-2}\\)", new rt.Range((-34), 34, true), [(-30), (-15), 0, 15, 30], (($0) => ($0 + 1)), (($0$2) => ($0$2 - 2))), LimPoleVisual_Item("\\(\\frac{x+1}{(x-2)^2}\\)", new rt.Range((-12), 62, true), [0, 20, 40, 60], (($0$3) => ($0$3 + 1)), (($0$4) => (($0$4 - 2) * ($0$4 - 2)))), LimPoleVisual_Item("\\(\\frac{x^2-4}{x-2}\\)", new rt.Range((-1), 7, true), [0, 2, 4, 6], (($0$5) => (($0$5 * $0$5) - 4)), (($0$6) => ($0$6 - 2)))]);
export function LimPoleVisual_body(self) {
let item = rt.seq.at(LimPoleVisual_items(), self.choice);
let gap = rt.seq.at(LimPoleVisual_gaps(), Math.trunc(self.position));
let x = ((self.side === 0) ? (2 - gap) : (2 + gap));
let top = item.top(x); let bottom = item.bottom(x); let quotient = (top / bottom);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(LimPoleVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqChips([rt.text("von links", "from the left"), rt.text("von rechts", "from the right")], rt.binding(self, "side"));
let $__builder2 = SeqPlot(190, rt.text(("" + ("Graph bei x gleich 2, markierte Stelle ") + rt.seqNumber(x, 3) + (" mit Wert ") + rt.seqNumber(quotient, 1)), ("" + ("Graph near x equals 2, marked position ") + rt.seqNumber(x, 3) + (" with value ") + rt.seqNumber(quotient, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.8, 3.2, true), item.y, size);
Ctx_seqAxes(context, scale, [1, 2, 3], item.ticks, 0);
Ctx_seqLine(context, SeqScale_point(scale, 2, item.y.lowerBound), SeqScale_point(scale, 2, item.y.upperBound), rt.color.tertiary, 1.5, true);
let f = (($0$2) => (item.top($0$2) / item.bottom($0$2)));
Ctx_limCurve(context, scale, 0.8, 1.9999, 600, SeqColor_point(), undefined, f);
Ctx_limCurve(context, scale, 2.0001, 3.2, 600, SeqColor_point(), undefined, f);
if ((self.choice === 2)) {
Ctx_limHole(context, SeqScale_point(scale, 2, 4), SeqColor_point());
}
if (rt.seq.contains(item.y, quotient)) {
Ctx_seqDot(context, SeqScale_point(scale, x, quotient), SeqColor_good(), 5.5, true);
} else {
let up = (quotient > 0);
let tip = rt.point(SeqScale_x_2(scale, x), (up ? 9 : (size.height - 24)));
let arrow = rt.paths.empty();
(arrow = rt.paths.lines(arrow, [tip, rt.point((tip.x - 7), (tip.y + (up ? 12 : (-12)))), rt.point((tip.x + 7), (tip.y + (up ? 12 : (-12))))]));
(arrow = rt.paths.close(arrow));
rt.ctx.fill(context, arrow, SeqColor_bad());
}
}));
let $__builder3 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = LimPoleVisual_box(self, rt.text("Zähler", "Numerator"), top);
let $__builder1$2 = LimPoleVisual_box(self, rt.text("Nenner", "Denominator"), bottom);
let $__builder2$2 = LimPoleVisual_box(self, rt.text("Quotient", "Quotient"), quotient);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder4 = SeqSlider(rt.text("Abstand zur 2", "Distance to 2"), ("x = " + rt.seqNumber(x, 3)), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(LimPoleVisual_gaps()) - 1), true));
let $__builder5 = SeqStatus(((self.position < 3) ? SeqStatus_Mood.neutral : ((self.choice === 2) ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), LimPoleVisual_status(self, bottom));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", self.position);
return $__builder0$3;
}
export function LimPoleVisual_box(self, title, value) {
return rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.pad(rt.v.pad(rt.v.vstack(0, 2, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(12, "semibold")), rt.color.secondary), 1), 0.8);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value, ((Math.abs(value) < 0.01) ? 6 : 3))), rt.appFont(17, "bold"))), rt.color.ink), 1), 0.6);
return rt.v.block($__builder0, $__builder1);
})), "horizontal", 10), "vertical", 8), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(12), rt.color.headerTint)), "combine");
}
export function LimPoleVisual_status(self, bottom) {
if ((self.position < 3)) {
return rt.text("Rücke näher an die 2. Achte auf den Nenner: Wie klein wird er, und welches Vorzeichen hat er?", "Move closer to 2. Watch the denominator: how small does it get, and what sign does it have?");
}
if ((self.choice === 2)) {
return rt.text("Hier wird auch der Zähler winzig. Der Quotient bleibt bei 4: ein Loch, kein Pol.", "Here the numerator gets tiny too. The quotient stays near 4: a hole, not a pole.");
}
return ((bottom > 0) ? rt.text("Zähler etwa 3, Nenner winzig und positiv: Der Quotient wächst über jede Schranke, also gegen ∞.", "Numerator about 3, denominator tiny and positive: the quotient grows beyond every bound, so towards ∞.") : rt.text("Zähler etwa 3, Nenner winzig und negativ: Der Quotient fällt unter jede Schranke, also gegen −∞.", "Numerator about 3, denominator tiny and negative: the quotient falls below every bound, so towards −∞."));
}
export const LimZoomVisual = rt.struct("LimZoomVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => LimZoomVisual_body(self) });
export const LimZoomVisual_widths = rt.lazy(() => [3, 5, 10, 20, 50, 100]);
export function LimZoomVisual_graph(choice) {
$W2: { const $s1 = choice;
if (rt.eq(0, $s1)) {
return ((x) => (((x * x) + x) / ((x * x) + 1)));
break $W2; }
if (rt.eq(1, $s1)) {
return ((x$2) => ((Math.abs(x$2) < 1e-9) ? 1 : (Math.sin(x$2) / x$2)));
break $W2; }
{
return ((x$3) => (((x$3 * x$3) * x$3) / ((x$3 * x$3) + 1)));
break $W2; }
}
}
export function LimZoomVisual_asymptote(choice) {
$W2: { const $s1 = choice;
if (rt.eq(0, $s1)) {
return ((_u) => 1);
break $W2; }
if (rt.eq(1, $s1)) {
return ((_u$2) => 0);
break $W2; }
{
return ((x) => x);
break $W2; }
}
}
export function LimZoomVisual_body(self) {
let width = rt.seq.at(LimZoomVisual_widths(), Math.trunc(self.position));
let far = (self.position >= 4);
let f = LimZoomVisual_graph(self.choice); let line = LimZoomVisual_asymptote(self.choice);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\frac{x^2+x}{x^2+1}\\)", "\\(\\frac{\\sin x}{x}\\)", "\\(\\frac{x^3}{x^2+1}\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Graph von minus ") + rt.int(Math.trunc(width)) + (" bis ") + rt.int(Math.trunc(width)) + (" mit Asymptote")), ("" + ("Graph from minus ") + rt.int(Math.trunc(width)) + (" to ") + rt.int(Math.trunc(width)) + (" with asymptote"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-width), width, true), ((self.choice === 2) ? new rt.Range((-width), width, true) : new rt.Range((-0.65), 1.65, true)), size, 40);
Ctx_seqAxes(context, scale, [(-Math.trunc(width)), 0, Math.trunc(width)], ((self.choice === 2) ? [(-width), 0, width] : [(-0.5), 0, 0.5, 1, 1.5]), 1);
Ctx_limCurve(context, scale, (-width), width, 1200, SeqColor_point(), undefined, f);
Ctx_seqLine(context, SeqScale_point(scale, (-width), line((-width))), SeqScale_point(scale, width, line(width)), SeqColor_good(), 2.5, true);
}));
let $__builder2 = LimReadout(rt.text("Abstand am rechten Rand", "Gap at the right edge"), rt.seqNumber(Math.abs((f(width) - line(width))), 4));
let $__builder3 = SeqSlider(rt.text("Bildausschnitt", "Window"), ("" + ("−") + rt.int(Math.trunc(width)) + (" … ") + rt.int(Math.trunc(width))), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(LimZoomVisual_widths()) - 1), true));
let $__builder4 = SeqStatus((far ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (far ? rt.seq.at([rt.text("Von Weitem bleibt die Gerade y = 1. Nahe der Mitte schneidet der Graph sie, das ist erlaubt.", "From far away the line y = 1 remains. Near the middle the graph crosses it, and that is allowed."), rt.text("Von Weitem bleibt die x-Achse. Der Graph schneidet sie immer wieder und kommt ihr trotzdem beliebig nah.", "From far away the x-axis remains. The graph keeps crossing it and still gets arbitrarily close."), rt.text("Von Weitem bleibt die schräge Gerade y = x. Die Beule in der Mitte sieht man kaum noch.", "From far away the slanted line y = x remains. You can hardly see the bump in the middle.")], self.choice) : rt.text("Zoome heraus. Die grüne Linie ist eine Vermutung: Bleibt vom Graphen am Ende nur sie übrig?", "Zoom out. The green line is a guess: is it all that remains of the graph in the end?")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.position);
return $__builder0$2;
}
export const LimSqueezeVisual = rt.struct("LimSqueezeVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => LimSqueezeVisual_body(self) });
export const LimSqueezeVisual_widths = rt.lazy(() => [1, 0.5, 0.2, 0.1, 0.05, 0.01]);
export function LimSqueezeVisual_body(self) {
let width = rt.seq.at(LimSqueezeVisual_widths(), Math.trunc(self.position));
let squeezed = (self.choice === 1);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\sin\\frac{1}{x}\\)", "\\(x \\cdot \\sin\\frac{1}{x}\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Fenster von minus ") + rt.seqNumber(width) + (" bis ") + rt.seqNumber(width) + (" um die 0")), ("" + ("Window from minus ") + rt.seqNumber(width) + (" to ") + rt.seqNumber(width) + (" around 0"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-width), width, true), new rt.Range((-1.25), 1.25, true), size);
Ctx_seqAxes(context, scale, [], [(-1), 0, 1]);
$L1: for (const tick of rt.iter([(-width), 0, width])) {

Ctx_seqLabel(context, rt.seqNumber(tick), rt.point((SeqScale_x_2(scale, tick) + ((tick < 0) ? 8 : ((tick > 0) ? (-8) : 0))), (size.height - 9)));
}
if (squeezed) {
let area = rt.paths.empty();
(area = rt.paths.lines(area, [SeqScale_point(scale, (-width), width), SeqScale_point(scale, 0, 0), SeqScale_point(scale, width, width), SeqScale_point(scale, width, (-width)), SeqScale_point(scale, 0, 0), SeqScale_point(scale, (-width), (-width))]));
(area = rt.paths.close(area));
rt.ctx.fill(context, area, rt.alpha(SeqColor_good(), 0.18));
}
Ctx_limCurve(context, scale, (-width), width, 1501, SeqColor_point(), 1.4, (($0) => ((squeezed ? $0 : 1) * Math.sin((1 / $0)))));
if (squeezed) {
$L2: for (const sign of rt.iter([1.0, (-1)])) {

Ctx_seqLine(context, SeqScale_point(scale, (-width), ((-sign) * width)), SeqScale_point(scale, width, (sign * width)), SeqColor_good(), 2.5);
}
}
}));
let $__builder2 = LimReadout(rt.text("Werte liegen zwischen", "Values lie between"), rt.text(("" + ("−") + (squeezed ? rt.seqNumber(width) : "1") + (" und ") + (squeezed ? rt.seqNumber(width) : "1")), ("" + ("−") + (squeezed ? rt.seqNumber(width) : "1") + (" and ") + (squeezed ? rt.seqNumber(width) : "1"))));
let $__builder3 = SeqSlider(rt.text("Näher an die 0", "Closer to 0"), ("|x| ≤ " + rt.seqNumber(width)), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(LimSqueezeVisual_widths()) - 1), true));
let $__builder4 = SeqStatus(((self.position < 3) ? SeqStatus_Mood.neutral : (squeezed ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), ((self.position < 3) ? rt.text("Zoome auf die 0. Beruhigt sich die Kurve, oder schwingt sie weiter gleich hoch?", "Zoom in on 0. Does the curve calm down, or does it keep swinging just as high?") : (squeezed ? rt.text("Die Kurve schwingt noch, aber die grünen Geraden lassen ihr keinen Platz. Der Grenzwert ist 0.", "The curve still swings, but the green lines leave it no room. The limit is 0.") : rt.text("So nah du auch herangehst, die Kurve läuft weiter von −1 bis 1. Sie hat keinen Grenzwert.", "However close you get, the curve keeps running from −1 to 1. It has no limit."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.position);
return $__builder0$2;
}
export const LimArcVisual = rt.struct("LimArcVisual", 'view', [{ n: "angle", w: 'State', d: () => 1.0 }], { body: (self) => LimArcVisual_body(self) });
export function LimArcVisual_body(self) {
let s = Math.sin(self.angle); let t = Math.tan(self.angle); let c = Math.cos(self.angle);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(262, rt.text(("" + ("Einheitskreis mit Winkel ") + rt.seqNumber(self.angle) + (" und drei ineinander liegenden Flächen")), ("" + ("Unit circle with angle ") + rt.seqNumber(self.angle) + (" and three nested areas"))), ((context, size) => {
let r = Math.min(((size.height - 34) / 1.56), (size.width * 0.62));
let o = rt.point(52, (size.height - 22));
function p(x, y) {
return rt.point((o.x + (r * x)), (o.y - (r * y)));
}
function arc(end) {
return rt.seq.map(rt.seq.stride(0, 40, 1, true), (($0) => p(Math.cos(((end * $0) / 40)), Math.sin(((end * $0) / 40)))));
}
let big = rt.paths.empty(); let sector = rt.paths.empty(); let small = rt.paths.empty(); let circle = rt.paths.empty();
(big = rt.paths.lines(big, [o, p(1, 0), p(1, t)]));
(big = rt.paths.close(big));
(sector = rt.paths.lines(sector, rt.seq.concat([o], arc(self.angle))));
(sector = rt.paths.close(sector));
(small = rt.paths.lines(small, [o, p(1, 0), p(c, s)]));
(small = rt.paths.close(small));
(circle = rt.paths.lines(circle, arc((Math.PI / 2))));
rt.ctx.stroke(context, circle, rt.color.tertiary, 1.5);
rt.ctx.fill(context, big, rt.alpha(SeqColor_marker(), 0.6));
rt.ctx.fill(context, sector, rt.color.card);
rt.ctx.fill(context, sector, rt.alpha(SeqColor_point(), 0.45));
rt.ctx.fill(context, small, rt.color.card);
rt.ctx.fill(context, small, rt.alpha(SeqColor_good(), 0.5));
Ctx_seqLine(context, o, p(1.12, 0), rt.color.secondary, 1.5);
Ctx_seqLine(context, o, p(1, t), rt.color.secondary, 1.5);
Ctx_seqLine(context, p(1, 0), p(1, t), SeqColor_marker(), 4);
Ctx_seqLine(context, p(c, 0), p(c, s), SeqColor_good(), 4);
let bow = rt.paths.empty();
(bow = rt.paths.lines(bow, arc(self.angle)));
rt.ctx.stroke(context, bow, SeqColor_point(), rt.strokeStyle(4, "round"));
if ((self.angle > 0.45)) {
Ctx_seqLabel(context, "sin x", rt.point((p(c, 0).x - 6), p(0, (s * 0.42)).y), rt.unit.trailing, rt.color.ink, 13, true);
}
Ctx_seqLabel(context, "tan x", rt.point((p(1, 0).x + 10), Math.min(p(0, (t * 0.72)).y, (o.y - 11))), rt.unit.leading, rt.color.ink, 13, true);
if ((self.angle > 0.25)) {
Ctx_seqLabel(context, "x", rt.point((o.x + (30 * Math.cos((self.angle / 2)))), (o.y - (30 * Math.sin((self.angle / 2))))), undefined, rt.color.ink, 14, true);
}
Ctx_seqLabel(context, "1", rt.point(p(0.5, 0).x, (o.y + 11)));
}));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = LimArcVisual_row(self, SeqColor_good(), rt.text("Dreieck im Kreis", "Triangle inside"), "sin x / 2", (s / 2));
let $__builder1 = LimArcVisual_row(self, SeqColor_point(), rt.text("Kreisstück", "Circular sector"), "x / 2", (self.angle / 2));
let $__builder2 = LimArcVisual_row(self, SeqColor_marker(), rt.text("Großes Dreieck", "Large triangle"), "tan x / 2", (t / 2));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Winkel x im Bogenmaß", "Angle x in radians"), ("x = " + rt.seqNumber(self.angle, 2, true)), rt.binding(self, "angle"), new rt.Range(0.05, 1, true), 0.05);
let $__builder3 = LimReadout("sin x / x", rt.seqNumber((s / self.angle), 4, true));
let $__builder4 = SeqStatus(((self.angle < 0.21) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.angle < 0.21) ? rt.text(("" + ("Die drei Flächen sind fast gleich groß. Der Quotient sitzt zwischen cos x ≈ ") + rt.seqNumber(c, 4) + (" und 1.")), ("" + ("The three areas are almost equal. The quotient sits between cos x ≈ ") + rt.seqNumber(c, 4) + (" and 1."))) : rt.text("Grün liegt in Blau, Blau liegt in Gelb. Mach den Winkel kleiner: Was wird aus den Unterschieden?", "Green lies inside blue, blue lies inside yellow. Make the angle smaller: what happens to the differences?")));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "selection", (self.angle < 0.21));
return $__builder0$3;
}
export function LimArcVisual_row(self, color, title, formula, value) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 9, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.rounded(4), color), 16, 16);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.ink), 1), 0.8);
let $__builder2 = rt.v.spacer(6);
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(formula), rt.appFont(14, "medium")), rt.color.secondary);
let $__builder4 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(value, 4, true)), rt.appFont(14, "bold"))), rt.color.ink), 58, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "combine");
}
