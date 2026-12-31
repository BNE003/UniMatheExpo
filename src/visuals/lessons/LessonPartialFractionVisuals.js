// Erzeugt mit `npm run port-visuals` aus LessonPartialFractionVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function Ctx_fracCurve(self, scale, xs, color, width = 3, dashed = false, f) {
let path = rt.paths.empty();
let last = null;
let height = (scale.y.upperBound - scale.y.lowerBound);
$L1: for (const x of rt.iter(xs)) {

let y = f(x);
if (!(Number.isFinite(y) && (y >= (scale.y.lowerBound - (height * 0.04))) && (y <= (scale.y.upperBound + (height * 0.04))))) {
last = null;
continue $L1;
}
{ let $c2, last$2; if (($c2 = last, true) && $c2 != null && (last$2 = $c2, true) && (Math.abs((last$2 - y)) < (height * 0.5))) {
(path = rt.paths.line(path, SeqScale_point(scale, x, y)));
} else {
(path = rt.paths.move(path, SeqScale_point(scale, x, y)));
} }
last = y;
}
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [6, 6] : [])));
}
export function fracSteps(from, to, count = 160) {
return rt.seq.map(new rt.Range(0, count, true), (($0) => (from + (((to - from) * $0) / count))));
}
export const FracReadout = rt.struct("FracReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => FracReadout_body(self) });
export function FracReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(22, "display")), self.color));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const FracLegend = rt.struct("FracLegend", 'view', [{ n: "items" }], { body: (self) => FracLegend_body(self) });
export function FracLegend_body(self) {
let $__builder0$4 = rt.v.a11yChildren((((self$) => ((content) => rt.v.layout(self$, content)))(rt.v.flowLayout(14, 6)))((() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(self.items), (($k1) => $k1), ((index) => {
let $__builder0$2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.rounded(2), rt.seq.at(self.items, index)[0]), 14, 5);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(rt.seq.at(self.items, index)[1]), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
}));
return $__builder0$2;
}));
return $__builder0$3;
})), "combine");
return $__builder0$4;
}
export const FracRumorVisual = rt.struct("FracRumorVisual", 'view', [{ n: "hours", w: 'State', d: () => 0.0 }], { body: (self) => FracRumorVisual_body(self) });
export function FracRumorVisual_share(t) {
return (1 / (1 + (99 * Math.exp((-t)))));
}
export function FracRumorVisual_body(self) {
let share = FracRumorVisual_share(self.hours);
let known = Math.trunc(rt.round((share * 100)));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(262, rt.text(("" + ("Nach ") + rt.seqNumber(self.hours, 1) + (" Stunden kennen ") + rt.int(known) + (" Prozent das Gerücht")), ("" + ("After ") + rt.seqNumber(self.hours, 1) + (" hours ") + rt.int(known) + (" percent know the rumour"))), ((context, size) => {
let gap = 3; let side = (((size.width - 24) - (19 * gap)) / 20);
$L1: for (const index of rt.iter(new rt.Range(0, 100, false))) {

let order = (((index * 37) + 11) % 100);
let cell = rt.rect((12 + ((index % 20) * (side + gap))), (12 + (Math.trunc(index / 20) * (side + gap))), side, side);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), cell, 3), ((order < known) ? SeqColor_point() : rt.alpha(rt.color.tertiary, 0.25)));
}
let top = ((12 + (5 * (side + gap))) + 6);
let area = rt.size(size.width, (size.height - top));
let plot = context;
(plot = rt.ctx.translate(plot, 0, top));
let scale = SeqScale(new rt.Range(0, 10.4, true), new rt.Range((-5), 104, true), area, 48);
$L2: for (const value of rt.iter([0, 50, 99])) {

let y = SeqScale_y_2(scale, value);
Ctx_seqLine(plot, rt.point(scale.left, y), rt.point((area.width - 8), y), ((value === 0) ? rt.alpha(rt.color.tertiary, 0.4) : rt.alpha(SeqColor_good(), 0.6)), 1.2, (value !== 0));
Ctx_seqLabel(plot, ("" + rt.int(value) + (" %")), rt.point((scale.left - 12), y), rt.unit.trailing);
}
$L3: for (const hour of rt.iter([0, 2, 4, 6, 8, 10])) {

Ctx_seqLabel(plot, ("" + rt.int(hour) + (" h")), rt.point(SeqScale_x_2(scale, hour), (area.height - 9)));
}
if ((self.hours > 0)) {
Ctx_fracCurve(plot, scale, fracSteps(0, self.hours, 80), SeqColor_point(), undefined, undefined, (($0) => (FracRumorVisual_share($0) * 100)));
}
Ctx_seqDot(plot, SeqScale_point(scale, self.hours, (share * 100)), SeqColor_point(), 5, true);
}));
let $__builder1 = FracReadout(rt.text("kennen das Gerücht", "know the rumour"), (rt.seqNumber((share * 100), 1) + " %"));
let $__builder2 = SeqSlider(rt.text("Uhr", "Clock"), (rt.seqNumber(self.hours, 1, true) + " h"), rt.binding(self, "hours"), new rt.Range(0, 10, true), 0.1);
let $__builder3 = FracRumorVisual_status(self, share);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export function FracRumorVisual_status(self, share) {
if ((self.hours < 0.05)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Ein Kästchen sind zehn Leute. Schiebe die Uhr bis 50 % und merk dir die Zeit.", "One box stands for ten people. Move the clock to 50% and remember the time."));
}
if ((share < 0.495)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Lange passiert wenig, dann geht es immer schneller. Weiter bis 50 %.", "For a long time little happens, then it speeds up. Go on to 50%."));
}
if ((share < 0.51)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Die Hälfte ist nach etwa 4,6 Stunden erreicht. Was glaubst du: Wie lange dauert es noch bis 99 %?", "Half is reached after about 4.6 hours. What do you think: how much longer until 99%?"));
}
if ((share < 0.9895)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Jetzt wird es wieder langsamer. Weiter bis 99 %.", "Now it slows down again. Go on to 99%."));
}
return SeqStatus(SeqStatus_Mood.good, rt.text("99 % sind nach etwa 9,2 Stunden erreicht. Die zweite Hälfte hat noch einmal 4,6 Stunden gedauert, genau wie die erste.", "99% is reached after about 9.2 hours. The second half took another 4.6 hours, just like the first."));
}
export const FracBottleneckVisual = rt.struct("FracBottleneckVisual", 'view', [{ n: "percent", w: 'State', d: () => 10.0 }], { body: (self) => FracBottleneckVisual_body(self) });
export function FracBottleneckVisual_body(self) {
let x = (self.percent / 100);
let tell = (0.6 / x); let hear = (0.6 / (1 - x));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Bei ") + rt.int(Math.trunc(self.percent)) + (" Prozent dauert der nächste Prozentpunkt ") + rt.seqNumber((tell + hear), 1) + (" Minuten")), ("" + ("At ") + rt.int(Math.trunc(self.percent)) + (" percent the next percentage point takes ") + rt.seqNumber((tell + hear), 1) + (" minutes"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 100, true), new rt.Range(0, 13.5, true), size);
Ctx_seqAxes(context, scale, [], [0, 5, 10], 0);
$L1: for (const tick of rt.iter([5, 50, 95])) {

Ctx_seqLabel(context, ("" + rt.int(tick) + (" %")), rt.point(SeqScale_x_2(scale, tick), (size.height - 9)));
}
let xs = fracSteps(5, 95, 120);
let lower = (($0) => (60 / $0)); let total = (($0$2) => ((60 / $0$2) + (60 / (100 - $0$2))));
let first = rt.paths.empty(); let second = rt.paths.empty();
(first = rt.paths.lines(first, rt.seq.concat(rt.seq.map(xs, (($0$3) => SeqScale_point(scale, $0$3, lower($0$3)))), [SeqScale_point(scale, 95, 0), SeqScale_point(scale, 5, 0)])));
(second = rt.paths.lines(second, rt.seq.concat(rt.seq.map(xs, (($0$4) => SeqScale_point(scale, $0$4, total($0$4)))), rt.seq.map(rt.seq.reversed(xs), (($0$5) => SeqScale_point(scale, $0$5, lower($0$5)))))));
rt.ctx.fill(context, first, rt.alpha(SeqColor_point(), 0.28));
rt.ctx.fill(context, second, rt.alpha(SeqColor_good(), 0.28));
Ctx_fracCurve(context, scale, xs, rt.color.ink, 2.5, undefined, total);
let px = SeqScale_x_2(scale, self.percent);
Ctx_seqLine(context, rt.point(px, SeqScale_y_2(scale, 0)), rt.point(px, SeqScale_y_2(scale, tell)), SeqColor_point(), 9);
Ctx_seqLine(context, rt.point(px, SeqScale_y_2(scale, tell)), rt.point(px, SeqScale_y_2(scale, (tell + hear))), SeqColor_good(), 9);
Ctx_seqDot(context, rt.point(px, SeqScale_y_2(scale, (tell + hear))), SeqColor_marker(), 5.5);
Ctx_seqLabel(context, rt.text("Minuten je Prozentpunkt", "Minutes per percentage point"), rt.point(((size.width / 2) + 10), 16), undefined, undefined, 12, true);
}));
let $__builder1 = FracLegend([[SeqColor_point(), (("1/x:  " + rt.seqNumber(tell, 1, true)) + " min")], [SeqColor_good(), (("1/(1 − x):  " + rt.seqNumber(hear, 1, true)) + " min")]]);
let $__builder2 = FracReadout(rt.text("zusammen", "together"), (rt.seqNumber((tell + hear), 1, true) + " min"));
let $__builder3 = SeqSlider(rt.text("kennen es schon", "already know it"), ("" + rt.int(Math.trunc(self.percent)) + (" %")), rt.binding(self, "percent"), new rt.Range(5, 95, true));
let $__builder4 = FracBottleneckVisual_status(self);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export function FracBottleneckVisual_status(self) {
if ((self.percent < 35)) {
return SeqStatus(SeqStatus_Mood.neutral, ((self.percent <= 15) ? rt.text("Fast die ganze Wartezeit ist blau: Es gibt zu wenige, die erzählen.", "Almost all the waiting is blue: there are too few people to tell it.") : rt.text("Der größere Teil der Wartezeit ist noch blau. Je mehr Leute erzählen, desto kleiner wird er.", "Most of the waiting is still blue. The more people tell it, the smaller that part gets.")));
}
if ((self.percent > 65)) {
return SeqStatus(SeqStatus_Mood.neutral, ((self.percent >= 85) ? rt.text("Fast die ganze Wartezeit ist grün: Es gibt zu wenige, die es noch nicht kennen.", "Almost all the waiting is green: there are too few people who do not know it yet.") : rt.text("Jetzt ist der größere Teil grün. Wer erzählt, trifft immer öfter Leute, die es schon kennen.", "Now most of it is green. Those who tell it keep meeting people who already know.")));
}
if ((self.percent === 50)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Hier geht es am schnellsten, und beide Teile sind gleich groß. Links und rechts davon ist das Bild gespiegelt.", "This is the fastest point, and both parts are equal. The picture is mirrored left and right of it."));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text("In der Mitte bremst keiner der beiden Teile stark. Wo genau ist die Summe am kleinsten?", "In the middle neither part slows things down much. Where exactly is the sum smallest?"));
}
export const FracLineVisual = rt.struct("FracLineVisual", 'view', [{ n: "slope", w: 'State', d: () => 0.0 }, { n: "offset", w: 'State', d: () => 1.0 }], { body: (self) => FracLineVisual_body(self) });
export function FracLineVisual_f(x) {
return (((((((2 * x) * x) * x) + (x * x)) - x) + 1) / (((x * x) + x) - 2));
}
export function FracLineVisual_body(self) {
let isHit = ((self.slope === 2) && (self.offset === (-1)));
let line = (isHit ? SeqColor_good() : SeqColor_bad());
let $__builder0$6 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Graph des Bruchs und die Gerade mit Steigung ") + rt.int(Math.trunc(self.slope)) + (" und Achsenabschnitt ") + rt.int(Math.trunc(self.offset))), ("" + ("Graph of the fraction and the line with slope ") + rt.int(Math.trunc(self.slope)) + (" and intercept ") + rt.int(Math.trunc(self.offset)))), ((context, size) => {
let scale = SeqScale(new rt.Range((-9), 9, true), new rt.Range((-21), 21, true), size);
Ctx_seqAxes(context, scale, [(-8), (-4), 0, 4, 8], [(-20), (-10), 0, 10, 20], 0);
$L1: for (const pole of rt.iter([(-2.0), 1])) {

Ctx_seqLine(context, SeqScale_point(scale, pole, (-21)), SeqScale_point(scale, pole, 21), rt.alpha(rt.color.tertiary, 0.6), 1, true);
}
Ctx_fracCurve(context, scale, rt.seq.concat(rt.seq.concat(fracSteps((-9), (-2.001), 300), fracSteps((-1.999), 0.999, 300)), fracSteps(1.001, 9, 300)), SeqColor_point(), undefined, undefined, ((x) => FracLineVisual_f(x)));
Ctx_fracCurve(context, scale, fracSteps((-9), 9), line, 2.5, true, (($0) => ((self.slope * $0) + self.offset)));
}));
let $__builder1 = FracLegend([[SeqColor_point(), rt.text("Bruch", "fraction")], [line, rt.text("deine Gerade", "your line")]]);
let $__builder2 = SeqSlider(rt.text("Steigung m", "Slope m"), ("m = " + rt.seqNumber(self.slope, 0)), rt.binding(self, "slope"), new rt.Range(0, 4, true));
let $__builder3 = SeqSlider(rt.text("Achsenabschnitt b", "Intercept b"), ("b = " + rt.seqNumber(self.offset, 0)), rt.binding(self, "offset"), new rt.Range((-3), 3, true));
let $__builder4 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = rt.v.flex(rt.v.color(rt.v.font(rt.v.text(rt.text("Bruch minus Gerade", "Fraction minus line")), rt.appFont(13, "semibold")), rt.color.secondary), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
let $__builder1$3 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$5 = rt.v.each([10.0, 100, 1000], (($k2) => $k2), ((x$2) => {
let $__builder0$4 = rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 2, (() => {
let $__builder0$3 = rt.v.color(rt.v.font(rt.v.text(("x = " + rt.seqNumber(x$2, 0))), rt.appFont(12, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(((FracLineVisual_f(x$2) - (self.slope * x$2)) - self.offset), 3)), rt.appFont(16, "bold"))), rt.color.ink), 1), 0.7);
return rt.v.block($__builder0$3, $__builder1$2);
})), undefined, undefined, Infinity), "vertical", 7), rt.v.fill(rt.v.rounded(10), rt.color.headerTint)), "combine");
return $__builder0$4;
}));
return $__builder0$5;
}));
return rt.v.block($__builder0$2, $__builder1$3);
}));
let $__builder5;
if (isHit) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Getroffen: y = 2x − 1. Der Abstand geht gegen 0. Was übrig bleibt, ist ein echter Bruch.", "You got it: y = 2x − 1. The gap tends to 0. What is left over is a proper fraction."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if (!rt.eq(self.slope, 2)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text("Der Abstand wächst immer weiter. Die Steigung m stimmt noch nicht.", "The gap keeps growing. The slope m is not right yet."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Die Steigung stimmt. Aber der Abstand bleibt bei etwa ") + rt.seqNumber(((-1) - self.offset), 0) + (" stehen und geht nicht gegen 0.")), ("" + ("The slope is right. But the gap settles at about ") + rt.seqNumber(((-1) - self.offset), 0) + (" and does not tend to 0."))));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", isHit, ((_u, now) => now));
return $__builder0$6;
}
export const FracMixerVisual = rt.struct("FracMixerVisual", 'view', [{ n: "a", w: 'State', d: () => (-2.0) }, { n: "b", w: 'State', d: () => 1.0 }], { body: (self) => FracMixerVisual_body(self) });
export function FracMixerVisual_body(self) {
let isHit = ((self.a === 1) && (self.b === 3));
let mix = (isHit ? SeqColor_good() : SeqColor_bad());
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Gegebener Bruch und deine Mischung mit A gleich ") + rt.seqNumber(self.a, 1) + (" und B gleich ") + rt.seqNumber(self.b, 1)), ("" + ("Given fraction and your mix with A equal to ") + rt.seqNumber(self.a, 1) + (" and B equal to ") + rt.seqNumber(self.b, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-5), 4, true), new rt.Range((-9), 9, true), size);
Ctx_seqAxes(context, scale, [(-4), 0, 3], [(-8), (-4), 0, 4, 8], 0);
$L2: for (const $i1 of rt.iter([[(-2.0), "−2"], [1.0, "1"]])) {
if (!(true)) continue; let pole = $i1[0]; let name = $i1[1];
Ctx_seqLine(context, SeqScale_point(scale, pole, (-9)), SeqScale_point(scale, pole, 9), rt.alpha(rt.color.tertiary, 0.8), 1.2, true);
Ctx_seqLabel(context, name, rt.point(SeqScale_x_2(scale, pole), (size.height - 9)), undefined, rt.color.ink, undefined, true);
}
let xs = rt.seq.concat(rt.seq.concat(fracSteps((-5), (-2.01), 200), fracSteps((-1.99), 0.99, 200)), fracSteps(1.01, 4, 200));
Ctx_fracCurve(context, scale, xs, rt.alpha(SeqColor_point(), (isHit ? 0.35 : 1)), (isHit ? 8 : 4), undefined, (($0) => ((1 / ($0 - 1)) + (3 / ($0 + 2)))));
Ctx_fracCurve(context, scale, xs, mix, 2.5, undefined, (($0$2) => ((self.a / ($0$2 - 1)) + (self.b / ($0$2 + 2)))));
}));
let $__builder1 = FracLegend([[SeqColor_point(), rt.text("gegebener Bruch", "given fraction")], [mix, rt.text("deine Mischung", "your mix")]]);
let $__builder2 = SeqSlider(rt.text("A, über x − 1", "A, above x − 1"), ("A = " + rt.seqNumber(self.a, 1)), rt.binding(self, "a"), new rt.Range((-4), 4, true), 0.5);
let $__builder3 = SeqSlider(rt.text("B, über x + 2", "B, above x + 2"), ("B = " + rt.seqNumber(self.b, 1)), rt.binding(self, "b"), new rt.Range((-4), 4, true), 0.5);
let $__builder4 = FracMixerVisual_status(self, isHit);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isHit, ((_u, now) => now));
return $__builder0$2;
}
export function FracMixerVisual_status(self, isHit) {
if (isHit) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Beide Kurven liegen aufeinander: A = 1 und B = 3.", "Both curves coincide: A = 1 and B = 3."));
}
if ((self.a === 1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Bei x = 1 passt es schon, egal was B macht. Jetzt schau auf die Umgebung von x = −2.", "Near x = 1 it already fits, whatever B does. Now look at the region around x = −2."));
}
if ((self.b === 3)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Bei x = −2 passt es schon, egal was A macht. Jetzt schau auf die Umgebung von x = 1.", "Near x = −2 it already fits, whatever A does. Now look at the region around x = 1."));
}
return SeqStatus(SeqStatus_Mood.bad, rt.text("Es passt noch an keiner der beiden Stellen. Verändere nur A und beobachte, wo sich viel bewegt.", "It does not fit at either place yet. Change only A and watch where things move a lot."));
}
export const FracCoverVisual = rt.struct("FracCoverVisual", 'view', [{ n: "covered", w: 'State', d: () => 0 }, { n: "choice", w: 'State', d: () => null }, { n: "foundA", w: 'State', d: () => false }, { n: "foundB", w: 'State', d: () => false }], { body: (self) => FracCoverVisual_body(self) });
export const FracCoverVisual_numbers = rt.lazy(() => [(-2), (-1), 1, 2]);
export function FracCoverVisual_isRight(self) {
return (rt.opt(self.choice, (($0) => (rt.seq.at(FracCoverVisual_numbers(), $0) === ((self.covered === 0) ? 1 : (-2))))) ?? false);
}
export function FracCoverVisual_body(self) {
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Welchen Faktor hältst du zu?", "Which factor do you cover?")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips(["\\(x - 1\\)", "\\(x + 2\\)"], ({ get: (() => self.covered), set: (($0) => {
self.covered = $0;
self.choice = null;
}) }));
let $__builder2$2 = rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 8, (() => {
let $__builder0$2 = rt.v.color(rt.v.fixed(rt.v.math("\\(4x - 1\\)", 24, true, 0.5)), rt.color.ink);
let $__builder1$2 = rt.v.frame(rt.v.fill(rt.v.rounded(1), rt.color.ink), 210, 2.5);
let $__builder2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$3 = FracCoverVisual_factor(self, "(x - 1)", (self.covered === 0));
let $__builder1$3 = FracCoverVisual_factor(self, "(x + 2)", (self.covered === 1));
return rt.v.block($__builder0$3, $__builder1$3);
}));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
})), undefined, undefined, Infinity), "vertical", 16), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(rt.text("Welche Zahl setzt du für x ein?", "Which number do you put in for x?")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder4 = SeqChips(rt.seq.map(FracCoverVisual_numbers(), (($0$2) => ("" + ("\\(") + rt.int(Math.trunc($0$2)) + ("\\)")))), ({ get: (() => (self.choice ?? (-1))), set: (($0$3) => FracCoverVisual_pick(self, $0$3)) }));
let $__builder5 = null;
{ let $c1, choice; if (($c1 = self.choice, true) && $c1 != null && (choice = $c1, true)) {
let $__builder6 = FracCoverVisual_calculation(self, rt.seq.at(FracCoverVisual_numbers(), choice));
let $__builder7 = $__builder6;
$__builder5 = rt.v.maybe($__builder7);
} else {
$__builder5 = rt.v.maybe(null);
} }
let $__builder8 = FracCoverVisual_status(self);
let $__builder9 = null;
if ((self.foundA || self.foundB)) {
let $__builder10 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = FracCoverVisual_result(self, "A", (self.foundA ? "1" : "?"), self.foundA);
let $__builder1$4 = FracCoverVisual_result(self, "B", (self.foundB ? "3" : "?"), self.foundB);
return rt.v.block($__builder0$4, $__builder1$4);
}));
let $__builder11 = $__builder10;
$__builder9 = rt.v.maybe($__builder11);
} else {
$__builder9 = rt.v.maybe(null);
}
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4, $__builder5, $__builder8, $__builder9);
})), "success", FracCoverVisual_isRight(self), ((_u, now) => now));
return $__builder0$5;
}
export function FracCoverVisual_pick(self, index) {
self.choice = index;
if (FracCoverVisual_isRight(self)) {
if ((self.covered === 0)) {
self.foundA = true;
} else {
self.foundB = true;
}
}
}
export function FracCoverVisual_factor(self, text, isCovered) {
return rt.v.a11yLabel(rt.v.overlayOf(rt.v.pad(rt.v.pad(rt.v.opacity(rt.v.color(rt.v.fixed(rt.v.math(("" + ("\\(") + text + ("\\)")), 24, true, 0.5)), rt.color.ink), (isCovered ? 0 : 1)), "horizontal", 8), "vertical", 4), undefined, (() => {
let $__builder0 = null;
if (isCovered) {
let $__builder1 = rt.v.overlay(rt.v.fill(rt.v.rounded(10), rt.color.brandYellow), rt.v.color(rt.v.font(rt.v.icon("hand.point.up.left.fill"), rt.systemFont(19, "bold")), rt.color.navy));
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
}
return $__builder0;
})), (isCovered ? rt.text("zugehaltener Faktor", "covered factor") : rt.spoken(("" + ("\\(") + text + ("\\)")))));
}
export function FracCoverVisual_calculation(self, x) {
let top = ((4 * x) - 1); let bottom = ((self.covered === 0) ? (x + 2) : (x - 1));
let sign = ((self.covered === 0) ? "+ 2" : "- 1");
let shown = ((x < 0) ? ("" + "(" + rt.int(Math.trunc(x)) + (")")) : ("" + rt.int(Math.trunc(x))));
let value = ((bottom === 0) ? rt.text("geht nicht", "impossible") : rt.seqNumber((top / bottom), 2));
return rt.v.a11yChildren(rt.v.hstack(undefined, 10, (() => {
let $__builder0 = rt.v.color(rt.v.fixed(rt.v.math(("" + ("\\(\\frac{4 \\cdot ") + shown + (" - 1}{") + rt.int(Math.trunc(x)) + (" ") + sign + ("} = \\frac{") + rt.int(Math.trunc(top)) + ("}{") + rt.int(Math.trunc(bottom)) + ("}\\)")), 20)), rt.color.ink);
let $__builder1 = rt.v.spacer(4);
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((((bottom === 0) ? "" : "= ") + value)), ((bottom === 0) ? rt.appFont(16, "bold") : rt.appFont(24, "display"))), (FracCoverVisual_isRight(self) ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
}
export function FracCoverVisual_result(self, name, value, done) {
return rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.label(("" + name + (" = ") + value)), rt.appFont(17, "bold")), (done ? SeqColor_good() : rt.color.tertiary)), undefined, undefined, Infinity, 42), rt.v.fill(rt.v.rounded(12), rt.alpha((done ? SeqColor_good() : rt.color.tertiary), 0.12)));
}
export function FracCoverVisual_status(self) {
let own = ((self.covered === 0) ? "x − 1" : "x + 2");
let wanted = ((self.covered === 0) ? "A" : "B"); let other = ((self.covered === 0) ? "B" : "A");
let $c1, choice; if (!(($c1 = self.choice, true) && $c1 != null && (choice = $c1, true))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Der Faktor ") + own + (" ist weg. Welche Zahl macht den Teil mit ") + other + (" zu null?")), ("" + ("The factor ") + own + (" is gone. Which number turns the part with ") + other + (" into zero?"))));
}
if (FracCoverVisual_isRight(self)) {
let both = (self.foundA && self.foundB);
return SeqStatus(SeqStatus_Mood.good, (rt.text(("" + ("Das ist ") + wanted + (". Der Teil mit ") + other + (" enthält den Faktor ") + own + (", und der ist hier null.")), ("" + ("That is ") + wanted + (". The part with ") + other + (" contains the factor ") + own + (", which is zero here."))) + (both ? rt.text(" Damit hast du beide.", " Now you have both.") : rt.text(" Halte jetzt den anderen Faktor zu.", " Now cover the other factor."))));
}
if ((((self.covered === 0) && (rt.seq.at(FracCoverVisual_numbers(), choice) === (-2))) || ((self.covered === 1) && (rt.seq.at(FracCoverVisual_numbers(), choice) === 1)))) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Jetzt wird der Faktor null, der noch dasteht. Du brauchst die Nullstelle von dem, den du zuhältst.", "Now the factor that is still there becomes zero. You need the root of the one you cover."));
}
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Es kommt eine Zahl heraus, aber es ist nicht ") + wanted + (". Bei diesem x ist ") + own + (" nicht null, also mischt ") + other + (" noch mit.")), ("" + ("You get a number, but it is not ") + wanted + (". For this x, ") + own + (" is not zero, so ") + other + (" still interferes."))));
}
export const FracDoubleVisual = rt.struct("FracDoubleVisual", 'view', [{ n: "ansatz", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 2.0 }, { n: "b", w: 'State', d: () => 0.0 }], { body: (self) => FracDoubleVisual_body(self) });
export function FracDoubleVisual_body(self) {
let slope = ((self.ansatz === 0) ? (self.a + self.b) : self.a);
let start = ((self.ansatz === 0) ? (-(self.a + self.b)) : (self.b - self.a));
let isHit = ((slope === 1) && (start === 0));
let color = (isHit ? SeqColor_good() : SeqColor_bad());
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\frac{A}{x-1}+\\frac{B}{x-1}\\)", "\\(\\frac{A}{x-1}+\\frac{B}{(x-1)^2}\\)"], rt.binding(self, "ansatz"));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Gerade y gleich x und dein Zähler mit Steigung ") + rt.seqNumber(slope, 1)), ("" + ("Line y equals x and your numerator with slope ") + rt.seqNumber(slope, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.5), 4.5, true), new rt.Range((-3.2), 4.2, true), size);
Ctx_seqAxes(context, scale, [(-2), 0, 1, 2, 4], [(-2), 0, 2, 4], 0);
Ctx_fracCurve(context, scale, fracSteps((-2.5), 4.5), rt.alpha(SeqColor_point(), (isHit ? 0.35 : 1)), (isHit ? 9 : 4), undefined, (($0) => $0));
Ctx_fracCurve(context, scale, fracSteps((-2.5), 4.5), color, 2.8, undefined, (($0$2) => ((slope * $0$2) + start)));
if ((self.ansatz === 0)) {
Ctx_seqDot(context, SeqScale_point(scale, 1, 0), SeqColor_bad(), 5, true);
}
}));
let $__builder2 = FracLegend([[SeqColor_point(), rt.text("gesuchter Zähler x", "wanted numerator x")], [color, ((self.ansatz === 0) ? "A(x − 1) + B(x − 1)" : "A(x − 1) + B")]]);
let $__builder3 = SeqSlider("A", ("A = " + rt.seqNumber(self.a, 1)), rt.binding(self, "a"), new rt.Range((-3), 3, true), 0.5);
let $__builder4 = SeqSlider("B", ("B = " + rt.seqNumber(self.b, 1)), rt.binding(self, "b"), new rt.Range((-3), 3, true), 0.5);
let $__builder5;
if (isHit) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Getroffen mit A = 1 und B = 1. A regelt die Steigung, B die Höhe an der Stelle 1.", "You got it with A = 1 and B = 1. A controls the slope, B the height at 1."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((self.ansatz === 0)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, ((slope === 1) ? rt.text("Die Steigung stimmt, aber die Gerade liegt zu tief. Bei x = 1 ist sie immer 0, gebraucht wird 1. Wechsle den Ansatz.", "The slope is right, but the line is too low. At x = 1 it is always 0, while 1 is needed. Switch the form.") : rt.text("Was du auch einstellst: Deine Gerade geht immer durch den Punkt (1 | 0). Die blaue nicht.", "Whatever you set, your line always passes through the point (1 | 0). The blue one does not.")));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, ((self.a === 1) ? rt.text("Die Steigung stimmt. Verschiebe die Gerade jetzt mit B nach oben oder unten.", "The slope is right. Now move the line up or down with B.") : rt.text("Jetzt sind A und B zwei echte Regler. Stelle zuerst mit A die Steigung ein.", "Now A and B are two independent controls. Set the slope with A first.")));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", isHit, ((_u, now) => now));
return $__builder0$2;
}
export const FracNinesVisual = rt.struct("FracNinesVisual", 'view', [{ n: "count", w: 'State', d: () => 1 }], { body: (self) => FracNinesVisual_body(self) });
export const FracNinesVisual_shares = rt.lazy(() => [0.5, 0.9, 0.99, 0.999, 0.9999, 0.99999]);
export const FracNinesVisual_names = rt.lazy(() => [["50 %", "50%"], ["90 %", "90%"], ["99 %", "99%"], ["99,9 %", "99.9%"], ["99,99 %", "99.99%"], ["99,999 %", "99.999%"]]);
export function FracNinesVisual_hours(b) {
return (Math.log(99) + Math.log((b / (1 - b))));
}
export function FracNinesVisual_body(self) {
let now = FracNinesVisual_hours(rt.seq.at(FracNinesVisual_shares(), (self.count - 1)));
let before = ((self.count > 1) ? FracNinesVisual_hours(rt.seq.at(FracNinesVisual_shares(), (self.count - 2))) : 0);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(214, rt.text(("" + ("Bis ") + rt.seq.at(FracNinesVisual_names(), (self.count - 1))[0] + (" dauert es ") + rt.seqNumber(now, 1) + (" Stunden")), ("" + ("It takes ") + rt.seqNumber(now, 1) + (" hours to reach ") + rt.seq.at(FracNinesVisual_names(), (self.count - 1))[1])), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 17, true), new rt.Range(0, 6, true), size, 74);
$L1: for (const hour of rt.iter([0, 5, 10, 15])) {

let x = SeqScale_x_2(scale, hour);
Ctx_seqLine(context, rt.point(x, 8), rt.point(x, (size.height - 20)), rt.alpha(rt.color.tertiary, 0.25), 1);
Ctx_seqLabel(context, ("" + rt.int(hour) + (" h")), rt.point(x, (size.height - 9)));
}
$L2: for (const row of rt.iter(new rt.Range(0, rt.seq.count(FracNinesVisual_shares()), false))) {

let y = SeqScale_y_2(scale, ((5 - row) + 0.5)); let isShown = (row < self.count);
Ctx_seqLabel(context, rt.text(rt.seq.at(FracNinesVisual_names(), row)[0], rt.seq.at(FracNinesVisual_names(), row)[1]), rt.point((scale.left - 8), y), rt.unit.trailing, (isShown ? rt.color.ink : rt.color.tertiary), 12, isShown);
if (!(isShown)) {
continue $L2;
}
let from = ((row === 0) ? 0 : FracNinesVisual_hours(rt.seq.at(FracNinesVisual_shares(), (row - 1)))); let to = FracNinesVisual_hours(rt.seq.at(FracNinesVisual_shares(), row));
let bar = rt.rect(SeqScale_x_2(scale, from), (y - 9), (SeqScale_x_2(scale, to) - SeqScale_x_2(scale, from)), 18);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), bar, 5), ((row === (self.count - 1)) ? SeqColor_point() : rt.alpha(SeqColor_point(), 0.4)));
Ctx_seqLabel(context, (("+" + rt.seqNumber((to - from), 1, true)) + " h"), rt.point(((row > 3) ? (bar.x - 6) : (((r) => r.x + r.width)(bar) + 6)), y), ((row > 3) ? rt.unit.trailing : rt.unit.leading), rt.color.secondary, 12, true);
}
}));
let $__builder1 = FracReadout(rt.text("Insgesamt seit 1 %", "In total since 1%"), (rt.seqNumber(now, 1, true) + " h"));
let $__builder2 = FracReadout(rt.text("Von 1000 Leuten fehlen noch", "Out of 1000 people still missing"), rt.seqNumber((1000 * (1 - rt.seq.at(FracNinesVisual_shares(), (self.count - 1)))), 2));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Nächste Marke", "Next mark"), "arrow.right", (self.count < rt.seq.count(FracNinesVisual_shares())), (() => self.count = Math.min((self.count + 1), rt.seq.count(FracNinesVisual_shares()))));
let $__builder1$2 = null;
if ((self.count > 1)) {
let $__builder2$2 = SeqResetButton((() => self.count = 1));
let $__builder3 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = SeqStatus(((self.count === rt.seq.count(FracNinesVisual_shares())) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.count === 1) ? rt.text("Die Hälfte weiß es nach 4,6 Stunden. Werden die nächsten Schritte kürzer?", "Half know it after 4.6 hours. Will the next steps get shorter?") : ((self.count < rt.seq.count(FracNinesVisual_shares())) ? rt.text(("" + ("Dieser Schritt hat ") + rt.seqNumber((now - before), 1) + (" Stunden gedauert, für ") + rt.seqNumber((1000 * (rt.seq.at(FracNinesVisual_shares(), (self.count - 1)) - rt.seq.at(FracNinesVisual_shares(), (self.count - 2)))), 1) + (" Leute.")), ("" + ("This step took ") + rt.seqNumber((now - before), 1) + (" hours, for ") + rt.seqNumber((1000 * (rt.seq.at(FracNinesVisual_shares(), (self.count - 1)) - rt.seq.at(FracNinesVisual_shares(), (self.count - 2)))), 1) + (" people."))) : rt.text("Jede weitere Neun kostet etwa 2,3 Stunden. Vor den 100 % liegen unendlich viele Neunen.", "Every further nine costs about 2.3 hours. Infinitely many nines lie before 100%."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4);
})), "light", self.count);
return $__builder0$3;
}
export const FracSquareVisual = rt.struct("FracSquareVisual", 'view', [{ n: "c", w: 'State', d: () => 12.0 }], { body: (self) => FracSquareVisual_body(self) });
export function FracSquareVisual_body(self) {
let rest = (self.c - 16);
let half = ((rest < 0) ? Math.sqrt((-rest)) : 0);
let zeros = ((rest < 0) ? [(4 - half), (4 + half)] : ((rest === 0) ? [4] : []));
let color = ((rest === 0) ? SeqColor_good() : SeqColor_point());
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Graph von x² − 8x + ") + rt.int(Math.trunc(self.c)) + (" mit ") + rt.int(rt.seq.count(zeros)) + (" Nullstellen")), ("" + ("Graph of x² − 8x + ") + rt.int(Math.trunc(self.c)) + (" with ") + rt.int(rt.seq.count(zeros)) + (" zeros"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 8, true), new rt.Range((-5), 17, true), size);
Ctx_seqAxes(context, scale, [0, 2, 4, 6, 8], [(-4), 0, 4, 8, 12, 16], 0);
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 8, 0), rt.color.secondary, 1.5);
Ctx_fracCurve(context, scale, fracSteps(0, 8), color, undefined, undefined, (($0) => ((($0 - 4) * ($0 - 4)) + rest)));
$L1: for (const zero of rt.iter(zeros)) {

Ctx_seqDot(context, SeqScale_point(scale, zero, 0), SeqColor_marker(), 6);
}
}));
let $__builder1 = FracReadout(rt.text("Nenner", "Denominator"), ("(x − 4)²" + ((rest === 0) ? "" : (((rest < 0) ? " − " : " + ") + rt.seqNumber(Math.abs(rest), 0)))));
let $__builder2 = FracReadout(rt.text("Baustein", "Building block"), ((rest < 0) ? rt.text("zweimal ln", "ln twice") : ((rest === 0) ? "−1/(x − 4)" : "arctan")), color);
let $__builder3 = SeqSlider(rt.text("Zahl c in x² − 8x + c", "Number c in x² − 8x + c"), ("c = " + rt.seqNumber(self.c, 0)), rt.binding(self, "c"), new rt.Range(12, 25, true));
let $__builder4 = FracSquareVisual_status(self, rest, zeros);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (self.c === 16), ((_u, now) => now));
return $__builder0$2;
}
export function FracSquareVisual_status(self, rest, zeros) {
if ((rest === 0)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Genau dazwischen: Die Kurve berührt die Achse nur bei 4. Das ist eine doppelte Nullstelle, hier hilft die Potenzregel.", "Right in between: the curve only touches the axis at 4. That is a double zero, so the power rule helps."));
}
if ((rest > 0)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Keine Nullstelle, der Nenner ist immer mindestens ") + rt.seqNumber(rest, 0) + (". Zerlegen geht nicht, du brauchst den Arkustangens.")), ("" + ("No zero, the denominator is always at least ") + rt.seqNumber(rest, 0) + (". It cannot be split, so you need the arctangent."))));
}
let about = ((rt.seq.at(zeros, 0) === rt.round(rt.seq.at(zeros, 0))) ? "" : rt.text("etwa ", "about "));
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Zwei einfache Nullstellen bei ") + about + rt.seqNumber(rt.seq.at(zeros, 0), 1) + (" und ") + rt.seqNumber(rt.seq.at(zeros, 1), 1) + (". Das gibt zwei Teilbrüche und zwei Logarithmen.")), ("" + ("Two simple zeros at ") + about + rt.seqNumber(rt.seq.at(zeros, 0), 1) + (" and ") + rt.seqNumber(rt.seq.at(zeros, 1), 1) + (". That gives two partial fractions and two logarithms."))));
}
