// Erzeugt mit `npm run port-visuals` aus LessonHospitalVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function Ctx_hopCurve(self, scale, xs, color, width = 3, dashed = false, f) {
let path = rt.paths.empty();
let isOpen = false;
let margin = ((scale.y.upperBound - scale.y.lowerBound) * 0.05);
$L1: for (const x of rt.iter(xs)) {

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
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [5, 5] : [])));
}
export function Ctx_hopRing(self, point, color) {
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - 5), (point.y - 5), 10, 10));
rt.ctx.fill(self, circle, rt.color.card);
rt.ctx.stroke(self, circle, color, 2.5);
}
export function hopSteps(from, to, count = 120) {
return rt.seq.map(new rt.Range(0, count, true), (($0) => (from + (((to - from) * $0) / count))));
}
export const HopReadout = rt.struct("HopReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => HopReadout_body(self) });
export function HopReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(22, "display")), self.color));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const HopCandlesVisual = rt.struct("HopCandlesVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }, { n: "zoom", w: 'State', d: () => 0 }], { body: (self) => HopCandlesVisual_body(self) });
export const HopCandlesVisual_hours = rt.lazy(() => [3, 2, 1, 0.5, 0.1, 0.01, 0]);
export function HopCandlesVisual_label(self, x) {
$W2: { const $s1 = x;
if (rt.eq(0, $s1)) {
return rt.text("Mitternacht", "midnight");
break $W2; }
if (rt.eq(0.01, $s1)) {
return rt.text("noch 36 s", "36 s left");
break $W2; }
if (rt.eq(0.1, $s1)) {
return rt.text("noch 6 min", "6 min left");
break $W2; }
if (rt.eq(0.5, $s1)) {
return rt.text("noch 30 min", "30 min left");
break $W2; }
{
return rt.text(("" + ("noch ") + rt.int(Math.trunc(x)) + (" h")), ("" + rt.int(Math.trunc(x)) + (" h left")));
break $W2; }
}
}
export function HopCandlesVisual_body(self) {
let x = rt.seq.at(HopCandlesVisual_hours(), Math.trunc(self.position));
let a = ((3 * x) + (x * x)); let b = (2 * x);
let factor = (((self.zoom === 1) && (x > 0)) ? (18 / a) : 1);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Echte Größe", "Real size"), rt.text("Unter der Lupe", "Magnified")], rt.binding(self, "zoom"));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Kerze A ist ") + rt.seqNumber(a, 4) + (" cm hoch, Kerze B ") + rt.seqNumber(b, 4) + (" cm")), ("" + ("Candle A is ") + rt.seqNumber(a, 4) + (" cm tall, candle B ") + rt.seqNumber(b, 4) + (" cm"))), ((context, size) => {
let ground = (size.height - 34); let unit = ((ground - 48) / 18);
Ctx_seqLine(context, rt.point(24, ground), rt.point((size.width - 24), ground), rt.color.tertiary, 3);
$L2: for (const $i1 of rt.iter([["A", a, (size.width * 0.3), true], ["B", b, (size.width * 0.7), false]])) {
if (!(true)) continue; let name = $i1[0]; let height = $i1[1]; let center = $i1[2]; let isCone = $i1[3];
let shown = (height * factor);
let radius = ((h) => (isCone ? (26 * Math.pow((3 / Math.sqrt((9 + (4 * h)))), 0.5)) : 32));
let body = rt.paths.empty();
let levels = hopSteps(0, height, 24);
(body = rt.paths.lines(body, rt.seq.concat(rt.seq.map(levels, (($0) => rt.point((center - radius($0)), (ground - ((unit * $0) * factor))))), rt.seq.map(rt.seq.reversed(levels), (($0$2) => rt.point((center + radius($0$2)), (ground - ((unit * $0$2) * factor))))))));
(body = rt.paths.close(body));
let tint = (isCone ? SeqColor_point() : rt.alpha(SeqColor_point(), 0.55));
rt.ctx.fill(context, body, tint);
let top = (ground - (unit * shown));
if ((x > 0)) {
let flame = rt.paths.empty();
(flame = rt.paths.move(flame, rt.point(center, (top - 24))));
(flame = rt.paths.quad(flame, rt.point(center, (top - 3)), rt.point((center + 13), (top - 5))));
(flame = rt.paths.quad(flame, rt.point(center, (top - 24)), rt.point((center - 13), (top - 5))));
rt.ctx.fill(context, flame, SeqColor_marker());
rt.ctx.stroke(context, flame, SeqColor_bad(), 1.5);
}
Ctx_seqLabel(context, ("" + name + (":  ") + rt.seqNumber(height, 4) + (" cm")), rt.point(center, (ground + 17)), undefined, rt.color.ink, 14, true);
}
if ((factor > 1.01)) {
Ctx_seqLabel(context, rt.text(("" + ("Höhen ") + rt.seqNumber(factor, ((factor < 10) ? 1 : 0)) + ("-fach")), ("" + ("Heights ×") + rt.seqNumber(factor, ((factor < 10) ? 1 : 0)))), rt.point((size.width - 14), 16), rt.unit.trailing, undefined, 12, true);
}
}));
let $__builder2 = HopReadout(rt.text("A ist so viel mal so hoch wie B", "A is this many times as tall as B"), ((x > 0) ? rt.seqNumber((a / b), 3) : "0 : 0"), ((x > 0) ? rt.color.ink : SeqColor_bad()));
let $__builder3 = SeqSlider(rt.text("Zeit", "Time"), HopCandlesVisual_label(self, x), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(HopCandlesVisual_hours()) - 1), true));
let $__builder4 = HopCandlesVisual_status(self, x);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.position);
return $__builder0$2;
}
export function HopCandlesVisual_status(self, x) {
if ((x === 0)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Beide sind weg. 0 durch 0 lässt sich nicht ausrechnen. Die Zahl kurz davor kennst du trotzdem.", "Both are gone. 0 divided by 0 cannot be computed. Yet you know the number just before."));
}
if ((x > 0.5)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("A schrumpft schneller als B, das Verhältnis fällt. Fällt es bis 0 oder bis 1?", "A shrinks faster than B, so the ratio falls. Does it fall to 0 or to 1?"));
}
if ((self.zoom === 0)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Man sieht kaum noch etwas. Schalte die Lupe ein.", "There is hardly anything left to see. Turn on the magnifier."));
}
return SeqStatus(((x < 0.05) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), rt.text("Unter der Lupe ändert sich das Bild kaum noch: Das Verhältnis bleibt bei etwa 1,5 stehen.", "Under the magnifier the picture hardly changes any more: the ratio settles at about 1.5."));
}
export const HopZoomVisual = rt.struct("HopZoomVisual", 'view', [{ n: "level", w: 'State', d: () => 0.0 }], { body: (self) => HopZoomVisual_body(self) });
export const HopZoomVisual_widths = rt.lazy(() => [1, 0.5, 0.2, 0.1, 0.05, 0.01]);
export function HopZoomVisual_f(self, x) {
return (Math.exp((2 * x)) - 1);
}
export function HopZoomVisual_body(self) {
let w = rt.seq.at(HopZoomVisual_widths(), Math.trunc(self.level));
let x = (w / 2);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text(("" + ("Zwei Kurven durch den Nullpunkt, Ausschnitt von minus ") + rt.seqNumber(w) + (" bis ") + rt.seqNumber(w)), ("" + ("Two curves through the origin, window from minus ") + rt.seqNumber(w) + (" to ") + rt.seqNumber(w))), ((context, size) => {
let scale = SeqScale(new rt.Range((-w), w, true), new rt.Range(((-2.3) * w), (2.3 * w), true), size, 14);
Ctx_seqLine(context, SeqScale_point(scale, (-w), 0), SeqScale_point(scale, w, 0), rt.alpha(rt.color.tertiary, 0.7), 1.5);
Ctx_seqLine(context, SeqScale_point(scale, 0, ((-2.3) * w)), SeqScale_point(scale, 0, (2.3 * w)), rt.alpha(rt.color.tertiary, 0.7), 1.5);
$L1: for (const value of rt.iter([(-w), 0, w])) {

Ctx_seqLabel(context, rt.seqNumber(value), rt.point(SeqScale_x_2(scale, value), (size.height - 9)), ((value < 0) ? rt.unit.leading : ((value > 0) ? rt.unit.trailing : rt.unit.center)));
}
let xs = hopSteps((-w), w);
Ctx_hopCurve(context, scale, xs, rt.color.tertiary, 2, true, (($0) => (2 * $0)));
Ctx_hopCurve(context, scale, xs, rt.color.tertiary, 2, true, (($0$2) => $0$2));
Ctx_hopCurve(context, scale, xs, SeqColor_point(), undefined, undefined, (($0$3) => HopZoomVisual_f(self, $0$3)));
Ctx_hopCurve(context, scale, xs, SeqColor_good(), undefined, undefined, (($0$4) => Math.sin($0$4)));
let top = SeqScale_point(scale, x, Math.min(HopZoomVisual_f(self, x), (2.3 * w)));
Ctx_seqLine(context, SeqScale_point(scale, x, 0), top, SeqColor_marker(), 4);
Ctx_seqDot(context, top, SeqColor_point(), 5.5);
Ctx_seqDot(context, SeqScale_point(scale, x, Math.sin(x)), SeqColor_good(), 5.5);
Ctx_seqLabel(context, "f", rt.point((top.x - 12), (top.y - 11)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "g", rt.point((SeqScale_x_2(scale, x) + 14), (SeqScale_y_2(scale, Math.sin(x)) + 9)), undefined, SeqColor_good(), 15, true);
}));
let $__builder1$2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.font(rt.v.hstack(undefined, 14, (() => {
let $__builder0$2 = rt.v.color(rt.v.text(("f = " + rt.seqNumber(HopZoomVisual_f(self, x), 4))), SeqColor_point());
let $__builder1 = rt.v.color(rt.v.text(("g = " + rt.seqNumber(Math.sin(x), 4))), SeqColor_good());
let $__builder2 = rt.v.spacer(0);
let $__builder3 = rt.v.color(rt.v.text((rt.text("bei x = ", "at x = ") + rt.seqNumber(x, 3))), rt.color.secondary);
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3);
})), rt.appFont(14, "bold"))), 1), 0.8);
let $__builder2$2 = HopReadout(rt.text("f geteilt durch g", "f divided by g"), rt.seqNumber((HopZoomVisual_f(self, x) / Math.sin(x)), 3, true));
let $__builder3$2 = SeqSlider(rt.text("Lupe", "Magnifier"), rt.text(("" + rt.seqNumber((1 / w), 0) + ("-fach")), ("" + ("×") + rt.seqNumber((1 / w), 0))), rt.binding(self, "level"), new rt.Range(0, (rt.seq.count(HopZoomVisual_widths()) - 1), true));
let $__builder4 = SeqStatus(((self.level >= 5) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.level === 0) ? rt.text("Gestrichelt sind die Tangenten im Nullpunkt, mit den Steigungen 2 und 1. Vergrößere: Was passiert mit den Kurven?", "The dashed lines are the tangents at the origin, with slopes 2 and 1. Zoom in: what happens to the curves?") : ((self.level < 5) ? rt.text("Die Kurven legen sich an ihre Tangenten, und der Quotient nähert sich einer Zahl. Welcher?", "The curves settle onto their tangents, and the quotient approaches a number. Which one?") : rt.text("Kurve und Tangente sind nicht mehr zu unterscheiden. Der Quotient ist fast 2 : 1, das Verhältnis der Steigungen.", "Curve and tangent can no longer be told apart. The quotient is almost 2 : 1, the ratio of the slopes."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4);
})), "selection", self.level);
return $__builder0$3;
}
export const HopLadderVisual = rt.struct("HopLadderVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "step", w: 'State', d: () => 0 }, { n: "reply", w: 'State', d: () => HopLadderVisual_Reply.none }], { body: (self) => HopLadderVisual_body(self) });
export const HopLadderVisual_Reply = rt.enum("HopLadderVisual_Reply", [{ n: "none" }, { n: "tooEarly" }, { n: "forbidden" }, { n: "done" }]);
export const HopLadderVisual_Stage = rt.struct("HopLadderVisual_Stage", 'plain', [{ n: "formula" }, { n: "top" }, { n: "bottom" }]);
export const HopLadderVisual_Ladder = rt.struct("HopLadderVisual_Ladder", 'plain', [{ n: "stages" }, { n: "result" }, { n: "forbidden" }]);
export function HopLadderVisual_ladders(self) {
return [HopLadderVisual_Ladder([HopLadderVisual_Stage("\\frac{1-\\cos x}{x^2}", "0", "0"), HopLadderVisual_Stage("\\frac{\\sin x}{2x}", "0", "0"), HopLadderVisual_Stage("\\frac{\\cos x}{2}", "1", "2")], rt.text("Richtig. Der Zähler geht gegen 1, der Nenner ist 2. Grenzwert: 1/2.", "Correct. The numerator tends to 1, the denominator is 2. Limit: 1/2."), rt.text("Hier steht 1/2 und nicht mehr 0/0. Die Regel ist nicht mehr erlaubt, du darfst einsetzen.", "This is 1/2 and no longer 0/0. The rule is not allowed any more, just substitute.")), HopLadderVisual_Ladder([HopLadderVisual_Stage("\\frac{x-\\sin x}{x^3}", "0", "0"), HopLadderVisual_Stage("\\frac{1-\\cos x}{3x^2}", "0", "0"), HopLadderVisual_Stage("\\frac{\\sin x}{6x}", "0", "0"), HopLadderVisual_Stage("\\frac{\\cos x}{6}", "1", "6")], rt.text("Richtig. Dreimal war es 0/0, jetzt steht 1/6 da. Das ist der Grenzwert.", "Correct. It was 0/0 three times, now it reads 1/6. That is the limit."), rt.text("Hier steht 1/6 und nicht mehr 0/0. Die Regel ist nicht mehr erlaubt, du darfst einsetzen.", "This is 1/6 and no longer 0/0. The rule is not allowed any more, just substitute.")), HopLadderVisual_Ladder([HopLadderVisual_Stage("\\frac{e^x-1}{x^2+x}", "0", "0"), HopLadderVisual_Stage("\\frac{e^x}{2x+1}", "1", "1")], rt.text("Richtig. Hier war schon nach einem Schritt Schluss. Grenzwert: 1.", "Correct. Here one step was enough. Limit: 1."), rt.text("Hier steht 1/1, der Grenzwert ist 1. Leitest du trotzdem ab, bekommst du eˣ/2 und damit 1/2. Das ist falsch.", "This is 1/1, so the limit is 1. If you differentiate anyway, you get eˣ/2 and hence 1/2. That is wrong.")), HopLadderVisual_Ladder([HopLadderVisual_Stage("\\frac{e^x-1}{x^2}", "0", "0"), HopLadderVisual_Stage("\\frac{e^x}{2x}", "1", "0")], rt.text("Richtig erkannt: 1/0 ist nicht unbestimmt. Von rechts geht es gegen ∞, von links gegen −∞. Einen beidseitigen Grenzwert gibt es nicht.", "Well spotted: 1/0 is not indeterminate. From the right it tends to ∞, from the left to −∞. There is no two-sided limit."), rt.text("1/0 ist nicht 0/0, also ist die Regel nicht erlaubt. Leitest du trotzdem ab, kommt 1/2 heraus. Das ist falsch.", "1/0 is not 0/0, so the rule is not allowed. If you differentiate anyway, you get 1/2. That is wrong."))];
}
export function HopLadderVisual_body(self) {
let ladder = rt.seq.at(HopLadderVisual_ladders(self), self.choice);
let isLast = (self.step === (rt.seq.count(ladder.stages) - 1));
let $__builder0$6 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(HopLadderVisual_ladders(self), (($0) => (("\\(" + rt.seq.at($0.stages, 0).formula) + "\\)"))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.step = 0;
self.reply = HopLadderVisual_Reply.none;
}) }));
let $__builder1$3 = rt.v.background(rt.v.pad(rt.v.vstack(undefined, 0, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, self.step, true), (($k1) => $k1), ((index) => {
let row = rt.seq.at(ladder.stages, index);
let $__builder0$3 = rt.v.pad(rt.v.hstack(undefined, 12, (() => {
let $__builder0$2 = rt.v.flex(rt.v.color(rt.v.fixed(rt.v.math((("\\(" + row.formula) + "\\)"), 19)), rt.color.ink), 84, undefined, undefined, undefined, undefined, undefined, rt.al.leading);
let $__builder1 = rt.v.spacer(0);
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.text(("" + ("oben → ") + row.top + (",  unten → ") + row.bottom), ("" + ("top → ") + row.top + (",  bottom → ") + row.bottom))), rt.appFont(14, "bold"))), ((row.top === "0") ? rt.color.secondary : SeqColor_good()));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
})), "vertical", 9);
let $__builder1$2 = null;
if ((index < self.step)) {
let $__builder2$2 = rt.v.divider();
let $__builder3 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$2);
}));
return $__builder0$4;
})), "horizontal", 14), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqButton(rt.text("Ableiten", "Differentiate"), undefined, !rt.eq(self.reply, HopLadderVisual_Reply.done), (() => {
if ((self.step >= (rt.seq.count(ladder.stages) - 1))) {
self.reply = HopLadderVisual_Reply.forbidden;
} else {
(self.step = (self.step + 1));
self.reply = HopLadderVisual_Reply.none;
}
}));
let $__builder1$4 = SeqButton(rt.text("Einsetzen", "Substitute"), undefined, !rt.eq(self.reply, HopLadderVisual_Reply.done), (() => self.reply = (isLast ? HopLadderVisual_Reply.done : HopLadderVisual_Reply.tooEarly)));
let $__builder2$3 = null;
if (((self.step > 0) || !rt.eq(self.reply, HopLadderVisual_Reply.none))) {
let $__builder3$2 = SeqResetButton((() => {
self.step = 0;
self.reply = HopLadderVisual_Reply.none;
}));
let $__builder4 = $__builder3$2;
$__builder2$3 = rt.v.maybe($__builder4);
} else {
$__builder2$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$5, $__builder1$4, $__builder2$3);
}));
let $__builder3$3;
$W3: { const $s2 = self.reply;
if (rt.is($s2, "none")) {
let $__builder4$2 = SeqStatus(SeqStatus_Mood.neutral, ((self.step === 0) ? rt.text("Für x → 0 steht hier 0/0. Was machst du?", "For x → 0 this is 0/0. What do you do?") : rt.text("Zähler und Nenner sind getrennt abgeleitet. Schau auf den neuen Typ: noch einmal oder einsetzen?", "Numerator and denominator were differentiated separately. Look at the new type: again, or substitute?")));
let $__builder5 = $__builder4$2;
$__builder3$3 = rt.v.either(0, rt.v.either(0, $__builder5));
break $W3; }
if (rt.is($s2, "tooEarly")) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text("Einsetzen ergibt wieder 0/0, und das ist keine Zahl. Du darfst die Regel noch einmal anwenden.", "Substituting gives 0/0 again, and that is not a number. You may apply the rule once more."));
let $__builder7 = $__builder6;
$__builder3$3 = rt.v.either(0, rt.v.either(1, $__builder7));
break $W3; }
if (rt.is($s2, "forbidden")) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, ladder.forbidden);
let $__builder9 = $__builder8;
$__builder3$3 = rt.v.either(1, rt.v.either(0, $__builder9));
break $W3; }
if (rt.is($s2, "done")) {
let $__builder10 = SeqStatus(SeqStatus_Mood.good, ladder.result);
let $__builder11 = $__builder10;
$__builder3$3 = rt.v.either(1, rt.v.either(1, $__builder11));
break $W3; }
}
return rt.v.block($__builder0, $__builder1$3, $__builder2$4, $__builder3$3);
})), "success", rt.eq(self.reply, HopLadderVisual_Reply.done), ((_u, now) => now));
return $__builder0$6;
}
export const HopAccountsVisual = rt.struct("HopAccountsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => HopAccountsVisual_body(self) });
export const HopAccountsVisual_Race = rt.struct("HopAccountsVisual_Race", 'plain', [{ n: "title" }, { n: "xs" }, { n: "y" }, { n: "ticks" }, { n: "value" }, { n: "speed" }, { n: "start" }, { n: "end" }]);
export function HopAccountsVisual_races(self) {
let decades = rt.seq.map(new rt.Range(0, 12, true), (($0) => Math.pow(10, ($0 / 2))));
return [HopAccountsVisual_Race(rt.text("Konten", "Accounts"), decades, new rt.Range(0, 9.6, true), [0, 3, 6, 9], (($0$2) => ((900 + (2 * $0$2)) / (100 + (3 * $0$2)))), ((_u) => (2.0 / 3)), rt.text("Konto A hat noch viel mehr, wegen des Startguthabens. Schiebe x nach rechts.", "Account A still has far more, thanks to its starting balance. Move x to the right."), rt.text("Die Startguthaben spielen keine Rolle mehr. Das Verhältnis ist bei 2/3 angekommen, dem Verhältnis der Geschwindigkeiten.", "The starting balances no longer matter. The ratio has arrived at 2/3, the ratio of the speeds.")), HopAccountsVisual_Race("\\(\\frac{\\ln x}{\\sqrt{x}}\\)", decades, new rt.Range(0, 2.1, true), [0, 1, 2], (($0$3) => (Math.log($0$3) / Math.sqrt($0$3))), (($0$4) => (2 / Math.sqrt($0$4))), rt.text("Am Anfang gehen Blau und Grün verschiedene Wege. Schiebe x nach rechts.", "At the start blue and green go different ways. Move x to the right."), rt.text("Grün geht gegen 0, und Blau folgt ihm etwas später. Die Wurzel gewinnt gegen den Logarithmus.", "Green tends to 0, and blue follows a little later. The square root beats the logarithm.")), HopAccountsVisual_Race("\\(\\frac{x^2}{e^x}\\)", rt.seq.map(new rt.Range(0, 12, true), (($0$5) => $0$5)), new rt.Range(0, 0.84, true), [0, 0.4, 0.8], (($0$6) => (($0$6 * $0$6) / Math.exp($0$6))), (($0$7) => ((2 * $0$7) / Math.exp($0$7))), rt.text("Beide Quotienten steigen erst. Schiebe x nach rechts.", "Both quotients rise at first. Move x to the right."), rt.text("Beide gehen gegen 0. Die e-Funktion lässt die Potenz weit hinter sich.", "Both tend to 0. The exponential function leaves the power far behind."))];
}
export function HopAccountsVisual_body(self) {
let race = rt.seq.at(HopAccountsVisual_races(self), self.choice);
let x = rt.seq.at(race.xs, Math.trunc(self.position));
let isLog = (self.choice < 2);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(HopAccountsVisual_races(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.position = 0;
}) }));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Quotient der Werte und Quotient der Ableitungen bis x gleich ") + rt.seqNumber(x, 0)), ("" + ("Quotient of the values and quotient of the derivatives up to x equals ") + rt.seqNumber(x, 0))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 12, true), race.y, size, undefined, 26);
Ctx_seqAxes(context, scale, [], race.ticks, 1);
$L2: for (const tick of rt.iter([0, 4, 8, 12])) {

let text = (isLog ? rt.seq.at(["1", "100", rt.seqNumber(10000, 0), ""], Math.trunc(tick / 4)) : ("" + rt.int(tick)));
Ctx_seqLabel(context, ((isLog && (tick === 12)) ? rt.text("1 Mio.", "1 M") : text), rt.point(SeqScale_x_2(scale, tick), (size.height - 10)), ((tick === 12) ? rt.unit.trailing : rt.unit.center));
}
let real = (($0$3) => (isLog ? Math.pow(10, ($0$3 / 2)) : $0$3));
let gone = hopSteps(0, self.position, 90); let ahead = hopSteps(self.position, 12, 90);
Ctx_hopCurve(context, scale, ahead, rt.alpha(SeqColor_good(), 0.25), 2, undefined, (($0$4) => race.speed(real($0$4))));
Ctx_hopCurve(context, scale, ahead, rt.alpha(SeqColor_point(), 0.2), 2, undefined, (($0$5) => race.value(real($0$5))));
Ctx_hopCurve(context, scale, gone, SeqColor_good(), undefined, undefined, (($0$6) => race.speed(real($0$6))));
Ctx_hopCurve(context, scale, gone, SeqColor_point(), undefined, undefined, (($0$7) => race.value(real($0$7))));
Ctx_seqDot(context, SeqScale_point(scale, self.position, race.speed(x)), SeqColor_good(), 5.5);
Ctx_seqDot(context, SeqScale_point(scale, self.position, race.value(x)), SeqColor_point(), 5.5);
}));
let $__builder2 = HopReadout(rt.text("Werte: f durch g", "Values: f over g"), rt.seqNumber(race.value(x), 4), SeqColor_point());
let $__builder3 = HopReadout(rt.text("Ableitungen: f′ durch g′", "Derivatives: f′ over g′"), rt.seqNumber(race.speed(x), 4), SeqColor_good());
let $__builder4 = SeqSlider("x", (("x " + ((isLog && ((Math.trunc(self.position) % 2) === 1)) ? "≈ " : "= ")) + rt.seqNumber(x, 0)), rt.binding(self, "position"), new rt.Range(0, 12, true));
let $__builder5 = SeqStatus(((self.position >= 10) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.position >= 10) ? race.end : race.start));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", self.position);
return $__builder0$2;
}
export const HopPowerVisual = rt.struct("HopPowerVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => HopPowerVisual_body(self) });
export const HopPowerVisual_Item = rt.struct("HopPowerVisual_Item", 'plain', [{ n: "title" }, { n: "xs" }, { n: "base" }, { n: "power" }, { n: "target" }, { n: "start" }, { n: "end" }]);
export function HopPowerVisual_items(self) {
let small = [0.5, 0.1, 0.01, 0.001, 0.0001];
return [HopPowerVisual_Item("\\((1+2x)^{1/x}\\)", small, (($0) => (1 + (2 * $0))), (($0$2) => (1 / $0$2)), 2, rt.text("Die Basis zieht zur 1, der Exponent zieht nach ∞. Wer setzt sich durch?", "The base pulls towards 1, the exponent pulls towards ∞. Who wins?"), rt.text("Keiner gewinnt allein. Der Exponent von e geht gegen 2, also geht die Potenz gegen e² ≈ 7,389.", "Neither wins alone. The exponent of e tends to 2, so the power tends to e² ≈ 7.389.")), HopPowerVisual_Item("\\(x^x\\)", small, (($0$3) => $0$3), (($0$4) => $0$4), 0, rt.text("Basis und Exponent gehen beide gegen 0. Kommt 0 heraus oder 1?", "Base and exponent both tend to 0. Is the result 0 or 1?"), rt.text("Der Exponent von e geht gegen 0, also geht die Potenz gegen e⁰ = 1.", "The exponent of e tends to 0, so the power tends to e⁰ = 1.")), HopPowerVisual_Item("\\(x^{1/x}\\)", [2, 10, 100, 1000, 10000], (($0$5) => $0$5), (($0$6) => (1 / $0$6)), 0, rt.text("Hier läuft x nach ∞. Die Basis wächst, der Exponent geht gegen 0.", "Here x runs to ∞. The base grows, the exponent tends to 0."), rt.text("Der Exponent von e geht gegen 0, also geht die Potenz gegen e⁰ = 1.", "The exponent of e tends to 0, so the power tends to e⁰ = 1."))];
}
export function HopPowerVisual_body(self) {
let item = rt.seq.at(HopPowerVisual_items(self), self.choice);
let x = rt.seq.at(item.xs, Math.trunc(self.position));
let t = (item.power(x) * Math.log(item.base(x)));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(HopPowerVisual_items(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.position = 0;
}) }));
let $__builder1$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = HopPowerVisual_tile(self, rt.text("Basis", "Base"), rt.seqNumber(item.base(x), 4));
let $__builder1 = HopPowerVisual_tile(self, rt.text("Exponent", "Exponent"), rt.seqNumber(item.power(x), 4));
let $__builder2 = HopPowerVisual_tile(self, rt.text("Potenz", "Power"), rt.seqNumber(Math.exp(t), 4));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqPlot(220, rt.text(("" + ("Kurve e hoch t mit Punkt bei t gleich ") + rt.seqNumber(t, 3)), ("" + ("Curve e to the t with a point at t equals ") + rt.seqNumber(t, 3))), ((context, size) => {
let wide = (self.choice === 0);
let scale = SeqScale((wide ? new rt.Range((-0.6), 2.5, true) : new rt.Range((-0.6), 0.6, true)), (wide ? new rt.Range(0, 9.4, true) : new rt.Range(0.4, 1.8, true)), size, undefined, 26);
Ctx_seqAxes(context, scale, (wide ? [0, 1, 2] : [0]), (wide ? [0, 2, 4, 6, 8] : [0.5, 1, 1.5]), 1);
Ctx_hopCurve(context, scale, hopSteps(scale.x.lowerBound, scale.x.upperBound), rt.color.tertiary, 2.5, undefined, (($0$3) => Math.exp($0$3)));
let goal = SeqScale_point(scale, item.target, Math.exp(item.target)); let now = SeqScale_point(scale, t, Math.exp(t));
Ctx_seqLine(context, rt.point(goal.x, SeqScale_y_2(scale, scale.y.lowerBound)), goal, SeqColor_good(), undefined, true);
Ctx_seqLine(context, goal, rt.point(scale.left, goal.y), SeqColor_good(), undefined, true);
Ctx_seqLine(context, rt.point(now.x, SeqScale_y_2(scale, scale.y.lowerBound)), now, SeqColor_point(), 2.5);
Ctx_seqLine(context, now, rt.point(scale.left, now.y), SeqColor_point(), 2.5);
Ctx_seqDot(context, goal, SeqColor_good(), 5, true);
Ctx_seqDot(context, now, SeqColor_point(), 5.5);
Ctx_seqLabel(context, rt.text("Exponent t von e", "Exponent t of e"), rt.point((wide ? SeqScale_x_2(scale, 0.75) : (size.width - 12)), (SeqScale_y_2(scale, scale.y.lowerBound) - 9)), (wide ? rt.unit.center : rt.unit.trailing));
Ctx_seqLabel(context, "eᵗ", rt.point((SeqScale_x_2(scale, (wide ? 2.2 : 0.5)) - 14), (SeqScale_y_2(scale, Math.exp((wide ? 2.2 : 0.5))) - 8)), undefined, undefined, 14, true);
}));
let $__builder3 = HopReadout(rt.text("t = Exponent · ln(Basis)", "t = exponent · ln(base)"), rt.seqNumber(t, 4), SeqColor_point());
let $__builder4 = SeqSlider(((self.choice === 2) ? "x → ∞" : "x → 0"), ("x = " + rt.seqNumber(x, 4)), rt.binding(self, "position"), new rt.Range(0, 4, true));
let $__builder5 = SeqStatus(((self.position >= 3) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.position >= 3) ? item.end : item.start));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4, $__builder5);
})), "selection", self.position);
return $__builder0$3;
}
export function HopPowerVisual_tile(self, title, value) {
return rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 2, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(12, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(value), rt.appFont(16, "bold"))), rt.color.ink), 1), 0.7);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity), "vertical", 8), rt.v.fill(rt.v.rounded(12), rt.color.headerTint)), "combine");
}
export const HopStubVisual = rt.struct("HopStubVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }], { body: (self) => HopStubVisual_body(self) });
export const HopStubVisual_rests = rt.lazy(() => [1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01, 0]);
export function HopStubVisual_body(self) {
let c = rt.seq.at(HopStubVisual_rests(), Math.trunc(self.position));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Verhältnis der Höhen in den letzten zwei Stunden bei Stummeln von ") + rt.seqNumber(c) + (" cm")), ("" + ("Ratio of the heights during the last two hours with stubs of ") + rt.seqNumber(c) + (" cm"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2), 0.12, true), new rt.Range(0.85, 1.65, true), size, undefined, 26);
Ctx_seqAxes(context, scale, [], [1, 1.5], 1);
$L2: for (const $i1 of rt.iter([[(-2.0), "2 h"], [(-1.0), "1 h"], [0.0, "0 h"]])) {
if (!(true)) continue; let t = $i1[0]; let text = $i1[1];
Ctx_seqLabel(context, text, rt.point(SeqScale_x_2(scale, t), (size.height - 10)), ((t === (-2)) ? rt.unit.leading : rt.unit.center));
}
Ctx_seqLine(context, SeqScale_point(scale, (-2), 1.5), SeqScale_point(scale, 0.12, 1.5), SeqColor_good(), undefined, true);
Ctx_seqLabel(context, rt.text("Geschwindigkeiten 3 : 2", "Speeds 3 : 2"), rt.point((scale.left + 6), (SeqScale_y_2(scale, 1.5) - 11)), rt.unit.leading, SeqColor_good(), 12, true);
Ctx_seqLine(context, SeqScale_point(scale, 0, 0.85), SeqScale_point(scale, 0, 1.65), rt.color.tertiary, 1.5);
let xs = rt.seq.concat(rt.seq.concat(hopSteps((-2), (-0.2), 40), hopSteps((-0.2), (-0.01), 60)), hopSteps((-0.01), ((c > 0) ? 0 : (-0.0001)), 60));
Ctx_hopCurve(context, scale, xs, SeqColor_point(), 3.5, undefined, ((t$2) => ((((-3) * t$2) + c) / (((-2) * t$2) + c))));
if ((c > 0)) {
Ctx_seqDot(context, SeqScale_point(scale, 0, 1), SeqColor_bad(), 6);
Ctx_seqLabel(context, "1 : 1", rt.point((SeqScale_x_2(scale, 0) - 12), (SeqScale_y_2(scale, 1) + 13)), rt.unit.trailing, SeqColor_bad(), 13, true);
} else {
Ctx_hopRing(context, SeqScale_point(scale, 0, 1.5), SeqColor_good());
}
}));
let $__builder1 = HopReadout(rt.text("Höhen um Mitternacht", "Heights at midnight"), ("" + rt.seqNumber(c) + (" : ") + rt.seqNumber(c) + (" cm")), ((c > 0) ? rt.color.ink : SeqColor_good()));
let $__builder2 = SeqSlider(rt.text("Stummel c", "Stub c"), (rt.seqNumber(c) + " cm"), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(HopStubVisual_rests()) - 1), true));
let $__builder3 = SeqStatus(((c > 0) ? ((self.position === 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad) : SeqStatus_Mood.good), ((self.position === 0) ? rt.text("Beide Stummel sind gleich hoch, also endet das Verhältnis bei 1. Mach die Stummel kleiner. Endet es dann bei 1,5?", "Both stubs have the same height, so the ratio ends at 1. Make the stubs smaller. Does it end at 1.5 then?") : ((c > 0) ? rt.text(("" + ("Das Verhältnis hält sich länger bei 1,5 und stürzt zum Schluss doch auf 1. Auch ") + rt.seqNumber(c) + (" cm sind nicht null.")), ("" + ("The ratio stays near 1.5 for longer, yet in the end it drops to 1. Even ") + rt.seqNumber(c) + (" cm is not zero."))) : rt.text("Erst jetzt steht 0/0 da. Nur dann entscheiden die Geschwindigkeiten: Der Grenzwert ist 1,5.", "Only now it is 0/0. Only then do the speeds decide: the limit is 1.5."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.position);
return $__builder0$2;
}
export const HopWiggleVisual = rt.struct("HopWiggleVisual", 'view', [{ n: "first", w: 'State', d: () => 2.0 }], { body: (self) => HopWiggleVisual_body(self) });
export function HopWiggleVisual_body(self) {
let $__builder0$3 = SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 16, (() => {
let $__builder0 = HopWiggleVisual_legend(self, SeqColor_point(), rt.text("Werte: f durch g", "Values: f over g"));
let $__builder1 = HopWiggleVisual_legend(self, SeqColor_bad(), rt.text("Ableitungen", "Derivatives"));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqPlot(220, rt.text(("" + ("Quotient x plus Sinus x durch x und Quotient der Ableitungen eins plus Kosinus x ab x gleich ") + rt.int(Math.trunc(self.first))), ("" + ("Quotient x plus sine x over x and quotient of the derivatives one plus cosine x from x equals ") + rt.int(Math.trunc(self.first)))), ((context, size) => {
let scale = SeqScale(new rt.Range(self.first, (self.first + 30), true), new rt.Range((-0.15), 2.15, true), size);
Ctx_seqAxes(context, scale, [(Math.trunc(self.first) + 10), (Math.trunc(self.first) + 20)], [0, 1, 2]);
Ctx_seqLabel(context, ("" + rt.int(Math.trunc(self.first))), rt.point(SeqScale_x_2(scale, self.first), (size.height - 9)));
Ctx_seqLabel(context, ("" + rt.int((Math.trunc(self.first) + 30))), rt.point(SeqScale_x_2(scale, (self.first + 30)), (size.height - 9)), rt.unit.trailing);
let xs = hopSteps(self.first, (self.first + 30), 240);
Ctx_hopCurve(context, scale, xs, SeqColor_bad(), 2.5, undefined, (($0) => (1 + Math.cos($0))));
Ctx_hopCurve(context, scale, xs, SeqColor_point(), 3.5, undefined, (($0$2) => (($0$2 + Math.sin($0$2)) / $0$2)));
}));
let $__builder2 = SeqSlider(rt.text("Fenster ab x", "Window from x"), ("" + ("x = ") + rt.int(Math.trunc(self.first))), rt.binding(self, "first"), new rt.Range(2, 100, true));
let $__builder3 = SeqStatus(((self.first >= 50) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.first < 50) ? rt.text("Schiebe das Fenster nach rechts. Welche der beiden Kurven kommt zur Ruhe?", "Move the window to the right. Which of the two curves settles down?") : rt.text(("" + ("Blau liegt höchstens noch ") + rt.seqNumber((1 / self.first), 3) + (" neben 1. Orange schwingt weiter zwischen 0 und 2, für immer.")), ("" + ("Blue is at most ") + rt.seqNumber((1 / self.first), 3) + (" away from 1. Orange keeps swinging between 0 and 2, forever.")))));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
}));
return $__builder0$3;
}
export function HopWiggleVisual_legend(self, color, text) {
return rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.capsule(), color), 18, 4);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
}));
}
