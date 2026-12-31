// Erzeugt mit `npm run port-visuals` aus LessonTaylorVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function Ctx_tayCurve(self, scale, a, b, color, width = 3, dashed = false, f) {
let path = rt.paths.empty();
let isOpen = false;
let margin = ((scale.y.upperBound - scale.y.lowerBound) * 0.04);
$L1: for (const step of rt.iter(new rt.Range(0, 240, true))) {

let x = (a + (((b - a) * step) / 240));
let y = f(x);
if (!(Number.isFinite(y) && (y >= (scale.y.lowerBound - margin)) && (y <= (scale.y.upperBound + margin)))) {
isOpen = false;
continue $L1;
}
if (isOpen) {
(path = rt.paths.line(path, SeqScale_point(scale, x, y)));
} else {
(path = rt.paths.move(path, SeqScale_point(scale, x, y)));
isOpen = true;
}
}
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [6, 5] : [])));
}
export const TayReadout = rt.struct("TayReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => TayReadout_body(self) });
export function TayReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(20, "display")), self.color)), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function tayValue(coefficients, distance) {
return rt.seq.reduce(rt.seq.reversed(coefficients), 0, (($0, $1) => (($0 * distance) + $1)));
}
export function tayFactorial(n) {
return ((n < 2) ? 1 : rt.seq.reduce(new rt.Range(2, n, true), 1.0, (($0, $1) => ($0 * $1))));
}
export const TayLakeVisual = rt.struct("TayLakeVisual", 'view', [{ n: "distance", w: 'State', d: () => 2.0 }], { body: (self) => TayLakeVisual_body(self) });
export const TayLakeVisual_height = rt.lazy(() => 1.8);
export function TayLakeVisual_drop(self, x) {
return (6371000 * (1 - Math.cos((x / 6371))));
}
export function TayLakeVisual_body(self) {
let sunk = TayLakeVisual_drop(self, self.distance);
let visible = Math.max(0, (TayLakeVisual_height() - sunk));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Gekrümmte Wasserfläche, gerader Blick und eine Person in ") + rt.seqNumber(self.distance, 1) + (" Kilometern")), ("" + ("Curved water, straight line of sight and a person ") + rt.seqNumber(self.distance, 1) + (" kilometres away"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 8.4, true), new rt.Range((-5.6), 2.4, true), size);
Ctx_seqAxes(context, scale, [0, 2, 4, 6, 8], [(-4), (-2), 0, 2], 0);
let water = rt.paths.empty();
(water = rt.paths.move(water, rt.point(SeqScale_x_2(scale, 0), SeqScale_y_2(scale, (-5.6)))));
$L1: for (const step of rt.iter(new rt.Range(0, 80, true))) {

let x = ((8.4 * step) / 80);
(water = rt.paths.line(water, SeqScale_point(scale, x, (-TayLakeVisual_drop(self, x)))));
}
(water = rt.paths.line(water, rt.point(SeqScale_x_2(scale, 8.4), SeqScale_y_2(scale, (-5.6)))));
(water = rt.paths.close(water));
rt.ctx.fill(context, water, rt.alpha(SeqColor_point(), 0.18));
Ctx_tayCurve(context, scale, 0, 8.4, SeqColor_point(), undefined, undefined, (($0) => (-TayLakeVisual_drop(self, $0))));
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 8.4, 0), SeqColor_good(), 2.5, true);
Ctx_seqLabel(context, rt.text("dein Blick", "your view"), rt.point(SeqScale_x_2(scale, 8.3), (SeqScale_y_2(scale, 0) - 13)), rt.unit.trailing, SeqColor_good(), 13, true);
Ctx_seqLabel(context, rt.text("Wasser", "water"), rt.point(SeqScale_x_2(scale, 0.25), SeqScale_y_2(scale, (-2.6))), rt.unit.leading, SeqColor_point(), 13, true);
let x$2 = SeqScale_x_2(scale, self.distance); let feet = SeqScale_y_2(scale, (-sunk)); let head = SeqScale_y_2(scale, (TayLakeVisual_height() - sunk)); let eye = SeqScale_y_2(scale, 0);
let split = Math.min(feet, Math.max(head, eye));
if ((feet > split)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((x$2 - 5), split, 10, (feet - split))), SeqColor_bad());
}
if ((split > head)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((x$2 - 5), head, 10, (split - head))), SeqColor_good());
}
Ctx_seqDot(context, rt.point(x$2, (head + 6)), ((head < eye) ? SeqColor_good() : SeqColor_bad()), 7);
}));
let $__builder1 = SeqSlider(rt.text("Entfernung", "Distance"), (rt.seqNumber(self.distance, 1) + " km"), rt.binding(self, "distance"), new rt.Range(0.5, 8, true), 0.5);
let $__builder2 = TayReadout(rt.text("Das Wasser liegt tiefer um", "The water is lower by"), (rt.seqNumber(sunk, 2, true) + " m"), SeqColor_bad());
let $__builder3;
if ((visible === 0)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.bad, rt.text("Von deiner Freundin ist nichts mehr zu sehen. Sie steht ganz unter deiner Blicklinie.", "Nothing of your friend is visible any more. She stands entirely below your line of sight."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((self.distance < 3)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Du siehst noch ") + rt.seqNumber(visible, 2) + (" m von ihr. Schiebe sie weiter weg: Wann ist sie verschwunden?")), ("" + ("You still see ") + rt.seqNumber(visible, 2) + (" m of her. Move her further away: when does she vanish?"))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Nur noch ") + rt.seqNumber(visible, 2) + (" m von ihr ragen über deine Blicklinie. Jeder weitere Kilometer kostet mehr als der vorige.")), ("" + ("Only ") + rt.seqNumber(visible, 2) + (" m of her rise above your line of sight. Every further kilometre costs more than the one before."))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
let $__builder10 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text("Höhen in Metern, Entfernung in Kilometern, also stark überhöht gezeichnet.", "Heights in metres, distance in kilometres, so the drawing is strongly exaggerated.")), rt.appFont(13)), rt.color.secondary), false, true);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder10);
})), "selection", self.distance);
return $__builder0$2;
}
export const TayErrorVisual = rt.struct("TayErrorVisual", 'view', [{ n: "halvings", w: 'State', d: () => 0 }], { body: (self) => TayErrorVisual_body(self) });
export function TayErrorVisual_error(self, h) {
return ((Math.exp(h) - 1) - h);
}
export function TayErrorVisual_body(self) {
let h = Math.pow(0.5, self.halvings);
let factor = (TayErrorVisual_error(self, (2 * h)) / TayErrorVisual_error(self, h));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("e hoch x und die Tangente 1 plus x, Fehler im Abstand ") + rt.seqNumber(h, 4)), ("" + ("e to the x and the tangent 1 plus x, error at distance ") + rt.seqNumber(h, 4))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1.12, true), new rt.Range(0.8, 3, true), size);
Ctx_seqAxes(context, scale, [0, 1], [1, 2, 3], 0);
Ctx_seqLine(context, SeqScale_point(scale, 0, 1), SeqScale_point(scale, 1.12, 2.12), SeqColor_good(), 3);
Ctx_tayCurve(context, scale, 0, 1.12, SeqColor_point(), undefined, undefined, (($0) => Math.exp($0)));
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, h), SeqScale_y_2(scale, 0.8)), SeqScale_point(scale, h, (1 + h)), SeqColor_marker(), 3);
Ctx_seqLine(context, SeqScale_point(scale, h, (1 + h)), SeqScale_point(scale, h, Math.exp(h)), SeqColor_bad(), 5);
Ctx_seqDot(context, SeqScale_point(scale, h, Math.exp(h)), SeqColor_point(), 4.5);
Ctx_seqDot(context, SeqScale_point(scale, h, (1 + h)), SeqColor_good(), 4.5);
Ctx_seqLabel(context, "eˣ", rt.point(SeqScale_x_2(scale, 0.78), (SeqScale_y_2(scale, Math.exp(0.78)) - 14)), rt.unit.trailing, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "1 + x", rt.point(SeqScale_x_2(scale, 0.8), (SeqScale_y_2(scale, 1.8) + 16)), rt.unit.leading, SeqColor_good(), 14, true);
}));
let $__builder1 = TayReadout(rt.text("Abstand h", "Distance h"), rt.seqNumber(h, 4));
let $__builder2 = TayReadout(rt.text("Fehler der Tangente", "Error of the tangent"), rt.seqNumber(TayErrorVisual_error(self, h), 4, true), SeqColor_bad());
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Abstand halbieren", "Halve the distance"), "arrow.left", (self.halvings < 4), (() => (self.halvings = (self.halvings + 1))));
let $__builder1$2 = null;
if ((self.halvings > 0)) {
let $__builder2$2 = SeqResetButton((() => self.halvings = 0));
let $__builder3 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = SeqStatus(((self.halvings >= 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.halvings === 0) ? rt.text("Halbiere den Abstand zur Berührstelle. Wird der Fehler dann auch halb so groß?", "Halve the distance to the point of contact. Does the error halve as well?") : ((self.halvings < 4) ? rt.text(("" + ("Der Abstand hat sich halbiert. Der Fehler vorher war aber ") + rt.seqNumber(factor, 1, true) + ("-mal so groß wie jetzt.")), ("" + ("The distance has halved. But the error before was ") + rt.seqNumber(factor, 1, true) + (" times as large as now."))) : rt.text(("" + ("Der Faktor ist jetzt ") + rt.seqNumber(factor, 1, true) + (" und nähert sich 4. Halber Abstand heißt: ein Viertel des Fehlers.")), ("" + ("The factor is now ") + rt.seqNumber(factor, 1, true) + (" and approaches 4. Half the distance means a quarter of the error."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4);
})), "light", self.halvings);
return $__builder0$3;
}
export const TayNewtonVisual = rt.struct("TayNewtonVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "start", w: 'State', d: () => 3.0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => TayNewtonVisual_body(self) });
export const TayNewtonVisual_Item = rt.struct("TayNewtonVisual_Item", 'plain', [{ n: "title" }, { n: "x" }, { n: "y" }, { n: "xTicks" }, { n: "yTicks" }, { n: "range" }, { n: "first" }, { n: "root" }, { n: "f" }, { n: "slope" }]);
export const TayNewtonVisual_items = rt.lazy(() => [TayNewtonVisual_Item("\\(x^2-2\\)", new rt.Range((-0.3), 4.2, true), new rt.Range((-3), 12, true), [0, 1, 2, 3, 4], [0, 5, 10], new rt.Range(0, 3.5, true), 3, Math.sqrt(2), (($0) => (($0 * $0) - 2)), (($0$2) => (2 * $0$2))), TayNewtonVisual_Item("\\(x^3-2x+2\\)", new rt.Range((-3.2), 2.2, true), new rt.Range((-6), 6, true), [(-3), (-2), (-1), 0, 1, 2], [(-5), 0, 5], new rt.Range((-2.5), 2, true), 0, (-1.7692923542386314), (($0$3) => (((($0$3 * $0$3) * $0$3) - (2 * $0$3)) + 2)), (($0$4) => (((3 * $0$4) * $0$4) - 2))), TayNewtonVisual_Item("\\(\\arctan x\\)", new rt.Range((-6), 6, true), new rt.Range((-2), 2, true), [(-6), (-3), 0, 3, 6], [(-1), 0, 1], new rt.Range(0, 3, true), 1, 0, (($0$5) => Math.atan($0$5)), (($0$6) => (1 / (1 + ($0$6 * $0$6)))))]);
export const TayNewtonVisual_limit = rt.lazy(() => 20);
export function TayNewtonVisual_orbit(self, item) {
let values = [self.start];
$L2: for (const $i1 of rt.iter(new rt.Range(0, self.steps, false))) {

let x = rt.seq.at(values, (rt.seq.count(values) - 1)); let slope = item.slope(x);
if ((Math.abs(slope) < 1e-9)) {
return [values, true];
}
let next = (x - (item.f(x) / slope));
(values = rt.seq.append(values, next));
if ((Math.abs(next) > 1000)) {
break $L2;
}
}
return [values, false];
}
export function TayNewtonVisual_body(self) {
let item = rt.seq.at(TayNewtonVisual_items(), self.choice);
const $t1 = (($t2) => [$t2[0], $t2[1]])(TayNewtonVisual_orbit(self, item)); let values = $t1[0]; let isStuck = $t1[1];
let last = rt.seq.at(values, (rt.seq.count(values) - 1));
let arrived = (Math.abs((last - item.root)) < 5e-4);
let $__builder0$3 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(TayNewtonVisual_items(), (() => { let $kp$ = (($k3) => $k3.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.start = rt.seq.at(TayNewtonVisual_items(), $0$2).first;
self.steps = 0;
}) }));
let $__builder1 = SeqPlot(240, rt.text(("" + ("Newton-Verfahren nach ") + rt.int((rt.seq.count(values) - 1)) + (" Schritten bei x gleich ") + rt.seqNumber(last, 4)), ("" + ("Newton’s method after ") + rt.int((rt.seq.count(values) - 1)) + (" steps at x equal to ") + rt.seqNumber(last, 4))), ((context, size) => {
let scale = SeqScale(item.x, item.y, size);
Ctx_seqAxes(context, scale, item.xTicks, item.yTicks, 0);
Ctx_seqLine(context, SeqScale_point(scale, item.x.lowerBound, 0), SeqScale_point(scale, item.x.upperBound, 0), rt.alpha(rt.color.secondary, 0.7), 1.5);
Ctx_tayCurve(context, scale, item.x.lowerBound, item.x.upperBound, SeqColor_point(), undefined, undefined, item.f);
Ctx_seqDot(context, SeqScale_point(scale, item.root, 0), SeqColor_good(), 5, true);
let clipped = context;
(clipped = rt.ctx.clip(clipped, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (size.width - scale.left), (size.height - 20)))));
$L5: for (const $i4 of rt.iter(rt.seq.enumerated(values))) {
if (!(true)) continue; let index = $i4[0]; let x = $i4[1];
let isNew = (index >= (rt.seq.count(values) - 2));
let color = rt.alpha(SeqColor_bad(), (isNew ? 1 : 0.35));
Ctx_seqLine(clipped, SeqScale_point(scale, x, 0), SeqScale_point(scale, x, item.f(x)), color, 1.5, true);
if (((index + 1) < rt.seq.count(values))) {
Ctx_seqLine(clipped, SeqScale_point(scale, x, item.f(x)), SeqScale_point(scale, rt.seq.at(values, (index + 1)), 0), color, 2.5);
}
if ((isStuck && (index === (rt.seq.count(values) - 1)))) {
Ctx_seqLine(clipped, SeqScale_point(scale, item.x.lowerBound, item.f(x)), SeqScale_point(scale, item.x.upperBound, item.f(x)), color, 2.5);
}
Ctx_seqDot(clipped, SeqScale_point(scale, x, item.f(x)), color, 4);
}
Ctx_seqDot(clipped, SeqScale_point(scale, last, 0), SeqColor_marker(), 5.5);
}));
let $__builder2 = SeqSlider(rt.text("Startwert x₀", "Starting value x₀"), rt.seqNumber(self.start, 1), ({ get: (() => self.start), set: (($0$3) => {
self.start = $0$3;
self.steps = 0;
}) }), item.range, 0.1);
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Nächste Tangente", "Next tangent"), "arrow.down.right", ((((!isStuck) && (!(arrived && (self.steps > 0)))) && (Math.abs(last) <= 1000)) && (self.steps < TayNewtonVisual_limit())), (() => (self.steps = (self.steps + 1))));
let $__builder1$2 = null;
if ((self.steps > 0)) {
let $__builder2$2 = SeqResetButton((() => self.steps = 0));
let $__builder3 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.joined(rt.seq.map(rt.seq.suffix(values, 4), (($0$4) => rt.seqNumber($0$4, ((Math.abs($0$4) > 100) ? 0 : 4)))), "  →  ")), rt.appFont(15, "semibold"))), rt.color.ink), 1), 0.7);
let $__builder5 = TayNewtonVisual_status(self, item, values, isStuck, arrived);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4, $__builder5);
})), "light", self.steps), "success", (arrived && (self.steps > 0)), ((_u, now) => now));
return $__builder0$3;
}
export function TayNewtonVisual_status(self, item, values, isStuck, arrived) {
let last = rt.seq.at(values, (rt.seq.count(values) - 1));
if (isStuck) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Die Tangente ist waagerecht. Sie trifft die Achse nie, es gibt keinen nächsten Punkt.", "The tangent is horizontal. It never meets the axis, so there is no next point."));
}
if ((self.steps === 0)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Leg im gelben Startwert die Tangente an und geh dorthin, wo sie die Achse trifft. Kommst du beim grünen Punkt an?", "Draw the tangent at the yellow starting value and go to where it meets the axis. Do you arrive at the green point?"));
}
if (arrived) {
let count = (rt.seq.count(values) - 1);
if ((count === 1)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Angekommen, nach einem einzigen Schritt. Probiere auch andere Startwerte.", "Arrived after a single step. Try other starting values too."));
}
if ((count > 7)) {
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Angekommen, aber erst nach ") + rt.int(count) + (" Schritten. Suche einen Startwert, der schneller zum Ziel führt.")), ("" + ("Arrived, but only after ") + rt.int(count) + (" steps. Look for a starting value that gets there faster."))));
}
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Angekommen, nach nur ") + rt.int(count) + (" Schritten. Probiere auch andere Startwerte.")), ("" + ("Arrived after only ") + rt.int(count) + (" steps. Try other starting values too."))));
}
if ((rt.seq.count(values) > 2) && (Math.abs((last - rt.seq.at(values, (rt.seq.count(values) - 3)))) < 0.02) && (Math.abs((last - rt.seq.at(values, (rt.seq.count(values) - 2)))) > 0.1)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Das Verfahren springt zwischen zwei Stellen hin und her. So kommt es nie an.", "The method jumps back and forth between two places. It never arrives this way."));
}
if ((!rt.seq.contains(item.x, last))) {
return SeqStatus(SeqStatus_Mood.bad, ((self.choice === 2) ? rt.text("Jeder Sprung geht weiter hinaus als der vorige. Der Startwert lag zu weit von der Nullstelle weg.", "Every jump goes further out than the last. The starting value was too far from the zero.") : rt.text("Weit hinausgeschossen, denn die Tangente war fast waagerecht. Tippe weiter: Findet es zurück?", "Shot far out, because the tangent was almost horizontal. Keep tapping: does it find its way back?")));
}
if ((self.steps === TayNewtonVisual_limit())) {
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Nach ") + rt.int(TayNewtonVisual_limit()) + (" Schritten immer noch nicht am Ziel. Ein besserer Startwert spart viel Arbeit.")), ("" + ("Still not there after ") + rt.int(TayNewtonVisual_limit()) + (" steps. A better starting value saves a lot of work."))));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Der neue Punkt liegt bei ") + rt.seqNumber(last, 4) + (". Dort kommt die nächste Tangente hin.")), ("" + ("The new point is at ") + rt.seqNumber(last, 4) + (". The next tangent goes there."))));
}
export const TayFitVisual = rt.struct("TayFitVisual", 'view', [{ n: "a", w: 'State', d: () => 0.0 }, { n: "b", w: 'State', d: () => 0.0 }], { body: (self) => TayFitVisual_body(self) });
export function TayFitVisual_body(self) {
let secondOK = (Math.abs(((2 * self.a) - 1)) < 1e-6); let thirdOK = (Math.abs(((6 * self.b) - 1)) < 1e-6);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text("e hoch x und das Polynom 1 plus x plus a x Quadrat plus b x hoch 3", "e to the x and the polynomial 1 plus x plus a x squared plus b x cubed"), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.1), 2.1, true), new rt.Range((-1.5), 7, true), size);
Ctx_seqAxes(context, scale, [(-2), (-1), 0, 1, 2], [0, 2, 4, 6], 0);
Ctx_tayCurve(context, scale, (-2.1), 2.1, SeqColor_point(), 3.5, undefined, (($0) => Math.exp($0)));
Ctx_tayCurve(context, scale, (-2.1), 2.1, ((secondOK && thirdOK) ? SeqColor_good() : SeqColor_bad()), 3, true, (($0$2) => tayValue([1, 1, self.a, self.b], $0$2)));
Ctx_seqDot(context, SeqScale_point(scale, 0, 1), SeqColor_marker(), 5);
Ctx_seqLabel(context, "eˣ", rt.point(SeqScale_x_2(scale, (-1.9)), (SeqScale_y_2(scale, 0.15) - 16)), undefined, SeqColor_point(), 15, true);
}));
let $__builder1 = SeqSlider(rt.text("a vor x²", "a in front of x²"), rt.seqNumber(self.a, 3), rt.binding(self, "a"), new rt.Range(0, 1, true), (1.0 / 12));
let $__builder2 = SeqSlider(rt.text("b vor x³", "b in front of x³"), rt.seqNumber(self.b, 3), rt.binding(self, "b"), new rt.Range(0, 1, true), (1.0 / 12));
let $__builder3 = TayReadout(rt.text("Zweite Ableitung bei 0", "Second derivative at 0"), (rt.seqNumber((2 * self.a), 2) + rt.text("  (Ziel 1)", "  (target 1)")), (secondOK ? SeqColor_good() : SeqColor_bad()));
let $__builder4 = TayReadout(rt.text("Dritte Ableitung bei 0", "Third derivative at 0"), (rt.seqNumber((6 * self.b), 2) + rt.text("  (Ziel 1)", "  (target 1)")), (thirdOK ? SeqColor_good() : SeqColor_bad()));
let $__builder5;
if ((secondOK && thirdOK)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle Ableitungen bis zur dritten stimmen. Gebraucht hast du a = 1/2 und b = 1/6, nicht 1 und 1.", "All derivatives up to the third agree. You needed a = 1/2 and b = 1/6, not 1 and 1."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if (secondOK) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Die Krümmung am gelben Punkt stimmt. Jetzt fehlt noch b.", "The curvature at the yellow point is right. Now b is still missing."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else if ((Math.abs((self.a - 1)) < 1e-6)) {
let $__builder10 = SeqStatus(SeqStatus_Mood.bad, rt.text("Mit a = 1 ist die zweite Ableitung 2, also doppelt so groß wie bei eˣ. Beim Ableiten von x² kommt eine 2 nach vorn.", "With a = 1 the second derivative is 2, twice as large as for eˣ. Differentiating x² brings a 2 to the front."));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, rt.v.either(0, $__builder11));
} else {
let $__builder12 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Wert und Steigung bei 0 stimmen schon. Stelle zuerst a so ein, dass auch die zweite Ableitung passt.", "Value and slope at 0 already agree. First set a so that the second derivative fits too."));
let $__builder13 = $__builder12;
$__builder5 = rt.v.either(1, rt.v.either(1, $__builder13));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", (secondOK && thirdOK), ((_u, now) => now)), "selection", (self.a + (10 * self.b)));
return $__builder0$2;
}
export const TayReachVisual = rt.struct("TayReachVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "degree", w: 'State', d: () => 2.0 }], { body: (self) => TayReachVisual_body(self) });
export const TayReachVisual_Item = rt.struct("TayReachVisual_Item", 'plain', [{ n: "title" }, { n: "x" }, { n: "y" }, { n: "xTicks" }, { n: "yTicks" }, { n: "center" }, { n: "f" }, { n: "coefficient" }]);
export const TayReachVisual_items = rt.lazy(() => [TayReachVisual_Item("\\(\\cos x\\), \\(x_0=0\\)", new rt.Range((-6), 6, true), new rt.Range((-2.2), 2.2, true), [(-6), (-3), 0, 3, 6], [(-1), 0, 1], 0, (($0) => Math.cos($0)), (($0$2) => ((($0$2 % 2) === 1) ? 0 : (((($0$2 % 4) === 0) ? 1 : (-1)) / tayFactorial($0$2))))), TayReachVisual_Item("\\(\\cos x\\), \\(x_0=2\\)", new rt.Range((-6), 6, true), new rt.Range((-2.2), 2.2, true), [(-6), (-3), 0, 3, 6], [(-1), 0, 1], 2, (($0$3) => Math.cos($0$3)), (($0$4) => (Math.cos((2 + (($0$4 * Math.PI) / 2))) / tayFactorial($0$4)))), TayReachVisual_Item("\\(\\ln x\\), \\(x_0=1\\)", new rt.Range(0, 4, true), new rt.Range((-2.6), 2.6, true), [0, 1, 2, 3, 4], [(-2), (-1), 0, 1, 2], 1, (($0$5) => (($0$5 > 0) ? Math.log($0$5) : (-Infinity))), (($0$6) => (($0$6 === 0) ? 0 : (((($0$6 % 2) === 1) ? 1 : (-1)) / $0$6))))]);
export function TayReachVisual_reach(self, item, coefficients) {
function edge(direction) {
let distance = 0.0;
$L1: while ((distance < 8)) {

let next = (distance + 0.01); let x = (item.center + (direction * next));
if ((!(Math.abs((item.f(x) - tayValue(coefficients, (direction * next)))) < 0.1))) {
break $L1;
}
distance = next;
}
return (item.center + (direction * distance));
}
return new rt.Range(edge((-1)), edge(1), true);
}
export function TayReachVisual_body(self) {
let item = rt.seq.at(TayReachVisual_items(), self.choice);
let coefficients = rt.seq.map(new rt.Range(0, Math.trunc(self.degree), true), item.coefficient);
let good = TayReachVisual_reach(self, item, coefficients);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(TayReachVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Funktion und Taylorpolynom vom Grad ") + rt.int(Math.trunc(self.degree)) + (", auf 0,1 genau von ") + rt.seqNumber(good.lowerBound, 1) + (" bis ") + rt.seqNumber(good.upperBound, 1)), ("" + ("Function and Taylor polynomial of degree ") + rt.int(Math.trunc(self.degree)) + (", accurate to 0.1 from ") + rt.seqNumber(good.lowerBound, 1) + (" to ") + rt.seqNumber(good.upperBound, 1))), ((context, size) => {
let scale = SeqScale(item.x, item.y, size);
let left = Math.max(good.lowerBound, item.x.lowerBound); let right = Math.min(good.upperBound, item.x.upperBound);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, left), 0, (SeqScale_x_2(scale, right) - SeqScale_x_2(scale, left)), (size.height - 20))), rt.alpha(SeqColor_good(), 0.18));
Ctx_seqAxes(context, scale, item.xTicks, item.yTicks, 0);
Ctx_tayCurve(context, scale, item.x.lowerBound, item.x.upperBound, SeqColor_point(), undefined, undefined, item.f);
Ctx_tayCurve(context, scale, item.x.lowerBound, item.x.upperBound, SeqColor_bad(), 2.5, true, (($0$2) => tayValue(coefficients, ($0$2 - item.center))));
Ctx_seqDot(context, SeqScale_point(scale, item.center, item.f(item.center)), SeqColor_marker(), 5.5);
}));
let $__builder2 = SeqSlider(rt.text("Grad n", "Degree n"), ("" + ("n = ") + rt.int(Math.trunc(self.degree))), rt.binding(self, "degree"), new rt.Range(1, 12, true));
let $__builder3 = TayReadout(rt.text("Auf 0,1 genau", "Accurate to 0.1"), ((rt.seqNumber(good.lowerBound, 2, true) + rt.text(" bis ", " to ")) + rt.seqNumber(good.upperBound, 2, true)), SeqColor_good());
let $__builder4 = SeqStatus((((self.choice === 2) && (self.degree >= 6)) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((self.choice === 2) ? ((self.degree < 6) ? rt.text("Erhöhe den Grad. Wächst der grüne Bereich immer weiter?", "Raise the degree. Does the green range keep growing?") : rt.text("Kurz hinter x = 2 ist Schluss. Dort schießt das Polynom davon, egal wie hoch der Grad ist.", "Just past x = 2 it is over. There the polynomial shoots off, however high the degree.")) : ((self.choice === 1) ? rt.text("Der grüne Bereich liegt jetzt um x = 2. Dort hat das Polynom seine Ableitungen abgeschrieben.", "The green range now lies around x = 2. That is where the polynomial copied its derivatives.") : rt.text("Grün ist die Strecke, auf der Kurve und Polynom höchstens 0,1 auseinanderliegen. Wie viel bringt ein höherer Grad?", "Green is the stretch where curve and polynomial differ by at most 0.1. How much does a higher degree help?"))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.degree);
return $__builder0$2;
}
export const TayXiVisual = rt.struct("TayXiVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "xi", w: 'State', d: () => 1.0 }], { body: (self) => TayXiVisual_body(self) });
export function TayXiVisual_body(self) {
let n = (self.choice + 1);
let top = tayFactorial((n + 1));
let truth = (Math.E - tayValue(rt.seq.map(new rt.Range(0, n, true), (($0) => (1 / tayFactorial($0)))), 1));
let hit = Math.log((truth * top));
let value = (Math.exp(self.xi) / top);
let found = (Math.abs((self.xi - hit)) < 0.0051);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(n=1\\)", "\\(n=2\\)", "\\(n=3\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(210, rt.text(("" + ("Wert der Restgliedformel für ξ von 0 bis 1, wahrer Fehler ") + rt.seqNumber(truth, 4)), ("" + ("Value of the remainder formula for ξ from 0 to 1, true error ") + rt.seqNumber(truth, 4))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1.05, true), new rt.Range(0, (3.1 / top), true), size, 46);
Ctx_seqAxes(context, scale, [0, 1], [0, (1 / top), (2 / top), (3 / top)], 3);
Ctx_seqLine(context, SeqScale_point(scale, 0, truth), SeqScale_point(scale, 1.05, truth), SeqColor_good(), 2.5, true);
Ctx_seqLabel(context, rt.text("wahrer Fehler", "true error"), rt.point(SeqScale_x_2(scale, 0.03), (SeqScale_y_2(scale, truth) - 24)), rt.unit.leading, SeqColor_good(), 13, true);
Ctx_tayCurve(context, scale, 0, 1, SeqColor_point(), undefined, undefined, (($0$2) => (Math.exp($0$2) / top)));
Ctx_seqLine(context, SeqScale_point(scale, self.xi, 0), SeqScale_point(scale, self.xi, value), SeqColor_marker(), 4);
Ctx_seqDot(context, SeqScale_point(scale, self.xi, value), (found ? SeqColor_good() : SeqColor_bad()), 6);
}));
let $__builder2 = SeqSlider(rt.text("Stelle ξ", "Position ξ"), ("ξ = " + rt.seqNumber(self.xi, 2, true)), rt.binding(self, "xi"), new rt.Range(0, 1, true), 0.01);
let $__builder3 = TayReadout(rt.text("Die Formel liefert", "The formula gives"), rt.seqNumber(value, 4, true), (found ? SeqColor_good() : SeqColor_bad()));
let $__builder4 = TayReadout(rt.text("Wahrer Fehler", "True error"), rt.seqNumber(truth, 4, true), SeqColor_good());
let $__builder5;
if (found) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Gefunden: Bei ξ ≈ ") + rt.seqNumber(hit, 2) + (" trifft die Formel den wahren Fehler. Eine solche Stelle gibt es bei jedem n.")), ("" + ("Found it: at ξ ≈ ") + rt.seqNumber(hit, 2) + (" the formula hits the true error. Such a position exists for every n."))));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((self.xi > 0.995)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Das ist der schlimmste Fall: Größer kann der Fehler nicht sein. Schiebe ξ nun dorthin, wo beide Zahlen gleich sind.", "This is the worst case: the error cannot be larger. Now move ξ to where both numbers agree."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, ((value > truth) ? rt.text("Zu groß. Schiebe ξ nach links.", "Too large. Move ξ to the left.") : rt.text("Zu klein. Schiebe ξ nach rechts.", "Too small. Move ξ to the right.")));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", found, ((_u, now) => now));
return $__builder0$2;
}
export const TayCancelVisual = rt.struct("TayCancelVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "count", w: 'State', d: () => 1 }], { body: (self) => TayCancelVisual_body(self) });
export const TayCancelVisual_Item = rt.struct("TayCancelVisual_Item", 'plain', [{ n: "title" }, { n: "given" }, { n: "terms" }, { n: "cancelled" }, { n: "limit" }, { n: "rest" }, { n: "power" }]);
export const TayCancelVisual_items = rt.lazy(() => [TayCancelVisual_Item("\\(\\frac{x-\\sin x}{x^3}\\)", ["x"], ["-x", "+\\frac{x^3}{6}", "-\\frac{x^5}{120}"], 1, "1/6", "o(x)", "x³"), TayCancelVisual_Item("\\(\\frac{e^x-1-x}{x^2}\\)", ["-1", "-x"], ["+1", "+x", "+\\frac{x^2}{2}", "+\\frac{x^3}{6}"], 2, "1/2", "o(x)", "x²"), TayCancelVisual_Item("\\(\\frac{\\cos x-1+\\frac{x^2}{2}}{x^4}\\)", ["-1", "+\\frac{x^2}{2}"], ["+1", "-\\frac{x^2}{2}", "+\\frac{x^4}{24}", "-\\frac{x^6}{720}"], 2, "1/24", "o(x²)", "x⁴")]);
export function TayCancelVisual_body(self) {
let item = rt.seq.at(TayCancelVisual_items(), self.choice);
let isEnough = (self.count > item.cancelled);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(TayCancelVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.count = 1;
}) }));
let $__builder1$2 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(0, 12, (() => {
let $__builder0$2 = TayCancelVisual_row(self, rt.text("Steht schon im Zähler", "Already in the numerator"), item.given, item, true);
let $__builder1 = TayCancelVisual_row(self, rt.text("Aus der Entwicklung", "From the expansion"), [...rt.iter(rt.seq.prefix(item.terms, self.count))], item, false);
return rt.v.block($__builder0$2, $__builder1);
})), 12), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2 = TayReadout(rt.text("Grenzwert", "Limit"), (isEnough ? item.limit : "?"), (isEnough ? SeqColor_good() : SeqColor_bad()));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Nächstes Glied", "Next term"), "plus", (self.count < rt.seq.count(item.terms)), (() => (self.count = (self.count + 1))));
let $__builder1$3 = null;
if ((self.count > 1)) {
let $__builder2$2 = SeqResetButton((() => self.count = 1));
let $__builder3 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder4;
if ((self.count < item.cancelled)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Erst ein Teil des Zählers hat sich weggehoben. Nimm das nächste Glied dazu.", "Only part of the numerator has cancelled so far. Add the next term."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((!isEnough)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Alles hebt sich weg. Übrig ist nur ein Rest, und der kann neben ") + item.power + (" noch alles bedeuten. Hier darfst du nicht aufhören.")), ("" + ("Everything cancels. Only a remainder is left, and next to ") + item.power + (" it can still mean anything. You must not stop here."))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else if ((self.count === (item.cancelled + 1))) {
let $__builder9 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Jetzt bleibt ein Glied stehen. Durch ") + item.power + (" geteilt ist es genau ") + item.limit + (". Das reicht.")), ("" + ("Now one term survives. Divided by ") + item.power + (" it is exactly ") + item.limit + (". That is enough."))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, rt.v.either(0, $__builder10));
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.good, rt.text("Das graue Glied ist richtig, aber unnötig: Nach dem Teilen steht dort noch ein x, und es geht gegen 0.", "The grey term is correct but unnecessary: after dividing it still contains an x and tends to 0."));
let $__builder12 = $__builder11;
$__builder4 = rt.v.either(1, rt.v.either(1, $__builder12));
}
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3$2, $__builder4);
})), "light", self.count);
return $__builder0$4;
}
export function TayCancelVisual_row(self, title, terms, item, isGiven) {
return rt.v.a11yChildren(rt.v.vstack(0, 6, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.hstack(undefined, 7, (() => {
let $__builder0$5 = rt.v.each(rt.seq.indices(terms), (($k1) => $k1), ((index) => {
let isGone = (isGiven ? (((index + item.cancelled) - rt.seq.count(item.given)) < self.count) : (index < item.cancelled));
let isKey = ((!isGiven) && (index === item.cancelled));
let $__builder0$4 = rt.v.overlayOf(rt.v.background(rt.v.flex(rt.v.pad(rt.v.color(rt.v.fixed(rt.v.math(("" + ("\\(") + rt.seq.at(terms, index) + ("\\)")), 17, isKey)), (isKey ? rt.color.white : ((isGone || (!isGiven)) ? rt.color.secondary : rt.color.ink))), "horizontal", 10), undefined, undefined, undefined, 46), rt.v.fill(rt.v.rounded(11), (isKey ? SeqColor_good() : rt.color.card))), undefined, (() => {
let $__builder0$2 = null;
if (isGone) {
let $__builder1 = rt.v.geometry(((geo) => {
let $__builder0$3 = rt.v.stroke(rt.paths.build(((path) => {
(path.v = rt.paths.move(path.v, rt.point(5, (geo.size.height - 8))));
(path.v = rt.paths.line(path.v, rt.point((geo.size.width - 5), 8)));
})), SeqColor_bad(), rt.strokeStyle(2.5, "round"));
return $__builder0$3;
}));
let $__builder2 = $__builder1;
$__builder0$2 = rt.v.maybe($__builder2);
} else {
$__builder0$2 = rt.v.maybe(null);
}
return $__builder0$2;
}));
return $__builder0$4;
}));
return $__builder0$5;
}));
return rt.v.block($__builder0, $__builder1$2);
})), "combine");
}
export const TayFlatVisual = rt.struct("TayFlatVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "degree", w: 'State', d: () => 2.0 }], { body: (self) => TayFlatVisual_body(self) });
export function TayFlatVisual_f(self, x) {
return ((self.choice === 0) ? Math.cos(x) : ((x === 0) ? 0 : Math.exp(((-1) / (x * x)))));
}
export function TayFlatVisual_body(self) {
let n = Math.trunc(self.degree);
let coefficients = rt.seq.map(new rt.Range(0, n, true), (($0) => (((self.choice === 1) || (($0 % 2) === 1)) ? 0 : (((($0 % 4) === 0) ? 1 : (-1)) / tayFactorial($0)))));
let polynomial = tayValue(coefficients, 1);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\cos x\\)", "\\(e^{-1/x^2}\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Funktion und Taylorpolynom vom Grad ") + rt.int(n) + (" um 0")), ("" + ("Function and Taylor polynomial of degree ") + rt.int(n) + (" around 0"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3), 3, true), new rt.Range((-1.4), 1.4, true), size);
Ctx_seqAxes(context, scale, [(-3), (-2), (-1), 0, 1, 2, 3], [(-1), 0, 1], 0);
Ctx_tayCurve(context, scale, (-3), 3, SeqColor_point(), undefined, undefined, ((self$) => ((x) => TayFlatVisual_f(self$, x)))(self));
Ctx_tayCurve(context, scale, (-3), 3, SeqColor_bad(), 2.5, true, (($0$2) => tayValue(coefficients, $0$2)));
Ctx_seqLine(context, SeqScale_point(scale, 1, polynomial), SeqScale_point(scale, 1, TayFlatVisual_f(self, 1)), SeqColor_marker(), 4);
Ctx_seqDot(context, SeqScale_point(scale, 1, TayFlatVisual_f(self, 1)), SeqColor_point(), 5);
Ctx_seqDot(context, SeqScale_point(scale, 1, polynomial), SeqColor_bad(), 5);
}));
let $__builder2 = SeqSlider(rt.text("Grad n", "Degree n"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "degree"), new rt.Range(0, 12, true));
let $__builder3 = TayReadout(rt.text("Funktion bei x = 1", "Function at x = 1"), rt.seqNumber(TayFlatVisual_f(self, 1), 5, true), SeqColor_point());
let $__builder4 = TayReadout(rt.text("Polynom bei x = 1", "Polynomial at x = 1"), rt.seqNumber(polynomial, 5, true), SeqColor_bad());
let $__builder5;
if ((self.choice === 0)) {
let $__builder6 = SeqStatus(((n >= 8) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((n >= 8) ? rt.text("Auf fünf Nachkommastellen gleich. Wähle jetzt die andere Funktion.", "Equal to five decimal places. Now choose the other function.") : rt.text("Erhöhe den Grad, bis beide Zahlen gleich sind.", "Raise the degree until both numbers agree.")));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqStatus(((n >= 6) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((n >= 6) ? rt.text(("" + ("Grad ") + rt.int(n) + (", und das Polynom ist immer noch 0. Es wird die Kurve nie treffen.")), ("" + ("Degree ") + rt.int(n) + (", and the polynomial is still 0. It will never meet the curve."))) : rt.text("Erhöhe auch hier den Grad. Bewegt sich das Polynom?", "Raise the degree here too. Does the polynomial move?")));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", self.degree);
return $__builder0$2;
}
