// Erzeugt mit `npm run port-visuals` aus LessonConditioningVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function condSuperscript(exponent) {
let digits = rt.dict([["0", "⁰"], ["1", "¹"], ["2", "²"], ["3", "³"], ["4", "⁴"], ["5", "⁵"], ["6", "⁶"], ["7", "⁷"], ["8", "⁸"], ["9", "⁹"], ["-", "⁻"]]);
return rt.seq.joined(rt.seq.map(rt.int(exponent), (($0) => (rt.dictGet(digits, $0) ?? ""))));
}
export function condSubscript(index) {
let digits = rt.dict([["0", "₀"], ["1", "₁"], ["2", "₂"], ["3", "₃"], ["4", "₄"], ["5", "₅"], ["6", "₆"], ["7", "₇"], ["8", "₈"], ["9", "₉"]]);
return rt.seq.joined(rt.seq.map(rt.int(index), (($0) => (rt.dictGet(digits, $0) ?? ""))));
}
export function condScientific(value, digits = 1) {
if (!(Number.isFinite(value) && !rt.eq(value, 0))) {
return "0";
}
let exponent = Math.trunc(Math.floor(Math.log10(Math.abs(value))));
let mantissa = (value / Math.pow(10, exponent));
let unit = Math.pow(10, digits);
if (((rt.round((Math.abs(mantissa) * unit)) / unit) >= 10)) {
(exponent = (exponent + 1));
(mantissa = (mantissa / 10));
}
if ((exponent === 0)) {
return rt.seqNumber(mantissa, digits, true);
}
return ((rt.seqNumber(mantissa, digits, true) + " · 10") + condSuperscript(exponent));
}
export function condPercent(share) {
let value = (Math.abs(share) * 100);
return (rt.seqNumber(value, ((value < 1) ? 2 : ((value < 20) ? 1 : 0))) + " %");
}
export const CondReadout = rt.struct("CondReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => CondReadout_body(self) });
export function CondReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(22, "display"))), self.color), 1), 0.6);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function Ctx_condArrow(self, x, y, up, color) {
let d = (up ? (-9) : 9);
let path = rt.paths.empty();
(path = rt.paths.move(path, rt.point(x, (y + d))));
(path = rt.paths.line(path, rt.point((x - 5.5), y)));
(path = rt.paths.line(path, rt.point((x + 5.5), y)));
(path = rt.paths.close(path));
rt.ctx.fill(self, path, color);
}
export const CondOvertakeVisual = rt.struct("CondOvertakeVisual", 'view', [{ n: "rear", w: 'State', d: () => 0.0 }, { n: "front", w: 'State', d: () => 0.0 }], { body: (self) => CondOvertakeVisual_body(self) });
export function CondOvertakeVisual_body(self) {
let fast = (82 * (1 + (self.rear / 100)));
let slow = (80 * (1 + (self.front / 100)));
let gain = (fast - slow);
let minutes = ((gain > 0.02) ? (6 / gain) : null);
let isExact = (Math.abs((gain - 2)) < 0.041);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(undefined, (rt.text("Rückstand in Metern über der Zeit in Minuten. ", "Gap in metres over time in minutes. ") + (rt.opt(minutes, (($0) => rt.text(("" + ("Er ist nach ") + rt.seqNumber($0, 1) + (" Minuten null.")), ("" + ("It is zero after ") + rt.seqNumber($0, 1) + (" minutes."))))) ?? rt.text("Er wird nie null.", "It never becomes zero."))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 16, true), new rt.Range((-8), 124, true), size);
Ctx_seqAxes(context, scale, [0, 3, 6, 9, 12, 15], [0, 50, 100], 0);
Ctx_seqLabel(context, rt.text("Rückstand in m über der Zeit in min", "gap in m over time in min"), rt.point((size.width - 12), SeqScale_y_2(scale, 114)), rt.unit.trailing);
Ctx_seqLine(context, SeqScale_point(scale, 0, 100), SeqScale_point(scale, 3, 0), SeqColor_good(), 2, true);
Ctx_seqDot(context, SeqScale_point(scale, 3, 0), SeqColor_good(), 4);
let slope = (((-100) * gain) / 6);
let end = 16.0;
{ let $c1, minutes$2; if (($c1 = minutes, true) && $c1 != null && (minutes$2 = $c1, true)) {
end = Math.min(16, minutes$2);
} else if ((slope > 0)) {
end = Math.min(16, (12 / slope));
} }
let color = (isExact ? SeqColor_good() : (rt.eq(minutes, null) ? SeqColor_bad() : SeqColor_point()));
Ctx_seqLine(context, SeqScale_point(scale, 0, 100), SeqScale_point(scale, end, (100 + (slope * end))), color, 3.5);
{ let $c2, minutes$3; if (($c2 = minutes, true) && $c2 != null && (minutes$3 = $c2, true) && (minutes$3 <= 16)) {
Ctx_seqDot(context, SeqScale_point(scale, minutes$3, 0), color, 6);
} }
}));
let $__builder1 = CondReadout(rt.text("Überholzeit", "Time to overtake"), (rt.opt(minutes, (($0$2) => (rt.seqNumber($0$2, 1) + " min"))) ?? rt.text("nie", "never")), (rt.eq(minutes, null) ? SeqColor_bad() : rt.color.ink));
let $__builder2 = SeqSlider(rt.text("Hinterer Lkw", "Rear truck"), (((rt.seqNumber(fast, 1, true) + " km/h (") + CondOvertakeVisual_signed(self, self.rear)) + ")"), rt.binding(self, "rear"), new rt.Range((-2), 2, true), 0.1);
let $__builder3 = SeqSlider(rt.text("Vorderer Lkw", "Front truck"), (((rt.seqNumber(slow, 1, true) + " km/h (") + CondOvertakeVisual_signed(self, self.front)) + ")"), rt.binding(self, "front"), new rt.Range((-2), 2, true), 0.1);
let $__builder4;
{ let $c3, minutes$4; if (($c3 = minutes, true) && $c3 != null && (minutes$4 = $c3, true)) {
let $__builder5;
if ((isExact && ((Math.abs(self.rear) > 0.05) || (Math.abs(self.front) > 0.05)))) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Beide Tachos irren gleich stark in dieselbe Richtung. Darum bleibt es bei etwa 3 Minuten. Verstelle sie in entgegengesetzte Richtungen.", "Both speedometers are off by the same amount in the same direction. So it stays at about 3 minutes. Move them in opposite directions."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if (isExact) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Der Unterschied ist genau 2 km/h, also 3 Minuten. Verstelle jetzt ein Tempo um 1 %.", "The difference is exactly 2 km/h, so 3 minutes. Now change one speed by 1%."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus((((minutes$4 > 6) || (minutes$4 < 2)) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), rt.text(("" + ("Der Unterschied ist jetzt ") + rt.seqNumber(gain, 2) + (" statt 2 km/h. Darum dauert es ") + rt.seqNumber(minutes$4, 1) + (" statt 3 Minuten.")), ("" + ("The difference is now ") + rt.seqNumber(gain, 2) + (" instead of 2 km/h. So it takes ") + rt.seqNumber(minutes$4, 1) + (" instead of 3 minutes."))));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
let $__builder12 = $__builder5;
$__builder4 = rt.v.either(0, $__builder12);
} else {
let $__builder13 = SeqStatus(SeqStatus_Mood.bad, rt.text("Der hintere Lkw ist nicht mehr schneller. Er kommt nie vorbei, obwohl beide Tachos nur wenig danebenliegen.", "The rear truck is no longer faster. It never gets past, although both speedometers are only slightly off."));
let $__builder14 = $__builder13;
$__builder4 = rt.v.either(1, $__builder14);
} }
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export function CondOvertakeVisual_signed(self, value) {
let text = rt.seqNumber(value, 1, true);
return ((((value > 0.05) ? "+" : "") + ((Math.abs(value) < 0.05) ? "0" : text)) + " %");
}
export const CondAmplifyVisual = rt.struct("CondAmplifyVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 2.0 }], { body: (self) => CondAmplifyVisual_body(self) });
export const CondAmplifyVisual_Item = rt.struct("CondAmplifyVisual_Item", 'plain', [{ n: "title" }, { n: "name" }, { n: "range" }, { n: "y" }, { n: "yTicks" }, { n: "start" }, { n: "f" }, { n: "slope" }]);
export const CondAmplifyVisual_items = rt.lazy(() => [CondAmplifyVisual_Item("\\(x^2\\)", "x²", new rt.Range(0.5, 3, true), new rt.Range((-1), 11, true), [0, 5, 10], 2, (($0) => ($0 * $0)), (($0$2) => (2 * $0$2))), CondAmplifyVisual_Item("\\(\\sqrt{x}\\)", "√x", new rt.Range(0.5, 4, true), new rt.Range((-0.2), 2.4, true), [0, 1, 2], 2, (($0$3) => Math.sqrt($0$3)), (($0$4) => (1 / (2 * Math.sqrt($0$4))))), CondAmplifyVisual_Item("\\(\\ln x\\)", "ln x", new rt.Range(0.5, 4, true), new rt.Range((-0.9), 1.7, true), [0, 1], 3, (($0$5) => Math.log($0$5)), (($0$6) => (1 / $0$6))), CondAmplifyVisual_Item("\\(\\sin x\\)", "sin x", new rt.Range(0.5, 4, true), new rt.Range((-1.2), 1.3, true), [(-1), 0, 1], 1, (($0$7) => Math.sin($0$7)), (($0$8) => Math.cos($0$8)))]);
export function CondAmplifyVisual_body(self) {
let item = rt.seq.at(CondAmplifyVisual_items(), Math.min(Math.max(self.choice, 0), (rt.seq.count(CondAmplifyVisual_items()) - 1)));
let at = Math.min(Math.max(self.x, item.range.lowerBound), item.range.upperBound);
let result = item.f(at);
let kappa = ((Math.abs(result) > 1e-6) ? Math.abs(((at * item.slope(at)) / result)) : null);
let isBad = ((kappa ?? 1000) >= 20);
let color = (isBad ? SeqColor_bad() : SeqColor_good());
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(CondAmplifyVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.x = rt.seq.at(CondAmplifyVisual_items(), Math.min(Math.max($0$2, 0), (rt.seq.count(CondAmplifyVisual_items()) - 1))).start;
}) }));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Kurve von ") + item.name + (" mit einem Streifen von fünf Prozent um x und dem Streifen für das Ergebnis")), ("" + ("Graph of ") + item.name + (" with a strip of five percent around x and the strip for the result"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 4.4, true), item.y, size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4], item.yTicks, 0);
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 4.4, 0), rt.color.tertiary, 1.5);
let low = (at * 0.95); let high = (at * 1.05);
let samples = rt.seq.map(new rt.Range(0, 24, true), (($0$3) => item.f((low + (((high - low) * $0$3) / 24)))));
let bottom = (rt.seq.min(samples) ?? result); let top = (rt.seq.max(samples) ?? result);
let xStrip = rt.rect(SeqScale_x_2(scale, low), 0, (SeqScale_x_2(scale, high) - SeqScale_x_2(scale, low)), (size.height - 22));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), xStrip), rt.alpha(SeqColor_marker(), 0.55));
let yStrip = rt.rect(scale.left, SeqScale_y_2(scale, top), (SeqScale_x_2(scale, high) - scale.left), Math.max(2, (SeqScale_y_2(scale, bottom) - SeqScale_y_2(scale, top))));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), yStrip), rt.alpha(color, 0.35));
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.stride((item.range.lowerBound * 0.9), (item.range.upperBound * 1.06), 0.03, true), (($0$4) => SeqScale_point(scale, $0$4, item.f($0$4))))));
rt.ctx.stroke(context, curve, SeqColor_point(), rt.strokeStyle(3, "round"));
Ctx_seqDot(context, SeqScale_point(scale, at, result), SeqColor_point(), 5.5);
}));
let $__builder2 = SeqSlider(rt.text("Eingabe x", "Input x"), ((((("x = " + rt.seqNumber(at, 2, true)) + ",  ") + item.name) + " ≈ ") + rt.seqNumber(result, 2, true)), ({ get: (() => at), set: (($0$5) => self.x = $0$5) }), item.range, 0.02);
let $__builder3 = CondReadout(rt.text("Verstärkung κ", "Amplification κ"), (rt.opt(kappa, (($0$6) => rt.seqNumber($0$6, (($0$6 < 100) ? 1 : 0)))) ?? "–"), (isBad ? SeqColor_bad() : rt.color.ink));
let $__builder4 = CondAmplifyVisual_status(self, kappa);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export function CondAmplifyVisual_status(self, kappa) {
let $c1, kappa$2; if (!(($c1 = kappa, true) && $c1 != null && (kappa$2 = $c1, true))) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Das Ergebnis ist genau 0. Ein relativer Fehler lässt sich hier nicht einmal angeben.", "The result is exactly 0. A relative error cannot even be stated here."));
}
let out = rt.seqNumber((5 * kappa$2), (((5 * kappa$2) < 20) ? 1 : 0));
if ((kappa$2 >= 20)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Aus 5 % werden rund ") + out + (" %. Das Ergebnis liegt nahe 0, und der Streifen reicht bis zur Null oder darüber hinaus.")), ("" + ("5% turns into about ") + out + ("%. The result is close to 0, and the strip reaches zero or goes beyond it."))));
}
if ((kappa$2 > 3)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Aus 5 % werden rund ") + out + (" %. Es wird schlimmer, je näher das Ergebnis an 0 rückt.")), ("" + ("5% turns into about ") + out + ("%. It gets worse as the result approaches 0."))));
}
return SeqStatus(SeqStatus_Mood.good, ((kappa$2 < 0.95) ? rt.text(("" + ("Aus 5 % werden nur rund ") + out + (" %. Hier wird der Fehler sogar kleiner.")), ("" + ("5% turns into only about ") + out + ("%. Here the error even shrinks."))) : rt.text(("" + ("Aus 5 % werden rund ") + out + (" %. Das ist harmlos.")), ("" + ("5% turns into about ") + out + ("%. That is harmless.")))));
}
export const CondSubtractVisual = rt.struct("CondSubtractVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "y", w: 'State', d: () => 60.0 }], { body: (self) => CondSubtractVisual_body(self) });
export const CondSubtractVisual_x = rt.lazy(() => 82.0);
export function CondSubtractVisual_body(self) {
let isDifference = (self.choice === 0);
let second = Math.min(Math.max(self.y, 40), 81.5);
let total = (CondSubtractVisual_x() + second);
let result = (isDifference ? (CondSubtractVisual_x() - second) : total);
let spread = (0.01 * total);
let kappa = (total / result);
let unsafe = (kappa >= 100);
let limit = (isDifference ? 92.0 : 172.0);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(x - y\\)", "\\(x + y\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(196, rt.text(("" + ("Balken für x, y und das Ergebnis ") + rt.seqNumber(result, 1) + (" plus minus ") + rt.seqNumber(spread, 2)), ("" + ("Bars for x, y and the result ") + rt.seqNumber(result, 1) + (" plus or minus ") + rt.seqNumber(spread, 2))), ((context, size) => {
let left = 26;
let unit = (((size.width - left) - 14) / limit);
let rows = [["x", CondSubtractVisual_x(), 0.82], ["y", second, (0.01 * second)], [(isDifference ? "x − y" : "x + y"), result, spread]];
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(rows))) {
if (!(true)) continue; let index = $i1[0]; let row = $i1[1];
let top = (12 + (index * 60));
let isResult = (index === 2);
Ctx_seqLabel(context, ((((row[0] + " = ") + rt.seqNumber(row[1], 1)) + " ± ") + rt.seqNumber(row[2], 2)), rt.point((left + 7), (top + 8)), rt.unit.leading, rt.color.ink, 13, true);
let from = (row[1] - row[2]); let to = (row[1] + row[2]);
let solid = rt.rect(left, (top + 20), (Math.max(0, from) * unit), 24);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), solid), (isResult ? rt.alpha(SeqColor_good(), 0.75) : rt.alpha(SeqColor_point(), 0.75)));
let soft = rt.rect((left + (from * unit)), (top + 20), ((to - from) * unit), 24);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), soft), SeqColor_bad());
}
Ctx_seqLine(context, rt.point(left, 26), rt.point(left, (size.height - 8)), rt.color.ink, 1.5);
}));
let $__builder2 = SeqSlider(rt.text("Zweite Zahl y", "Second number y"), ("y = " + rt.seqNumber(second, 1, true)), rt.binding(self, "y"), new rt.Range(40, 81.5, true), 0.5);
let $__builder3 = CondReadout(rt.text("Relativer Fehler", "Relative error"), ((rt.text("bis ", "up to ") + rt.seqNumber(kappa, ((kappa < 20) ? 1 : 0))) + " %"), (unsafe ? SeqColor_bad() : rt.color.ink));
let $__builder4;
if ((!isDifference)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Beim Addieren bleibt es immer bei 1 %, egal wo y liegt. Der Fehler wächst, aber das Ergebnis wächst mit.", "When adding, it always stays at 1%, wherever y is. The error grows, but the result grows with it."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if (unsafe) {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text("Das orange Ende reicht über die Null hinaus. Es ist nicht mehr sicher, ob x oder y die größere Zahl ist.", "The orange end reaches beyond zero. It is no longer certain whether x or y is the larger number."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(((kappa > 20) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), rt.text(("" + ("Der Fehler ist immer noch ") + rt.seqNumber(spread, 2) + (" groß, die Differenz nur noch ") + rt.seqNumber(result, 1) + (". Aus 1 % werden ") + rt.seqNumber(kappa, ((kappa < 20) ? 1 : 0)) + (" %.")), ("" + ("The error is still ") + rt.seqNumber(spread, 2) + (", but the difference is only ") + rt.seqNumber(result, 1) + (". 1% turns into ") + rt.seqNumber(kappa, ((kappa < 20) ? 1 : 0)) + ("%."))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export const CondChainVisual = rt.struct("CondChainVisual", 'view', [{ n: "path", w: 'State', d: () => 0 }, { n: "precision", w: 'State', d: () => 0 }, { n: "speed", w: 'State', d: () => 107.0 }], { body: (self) => CondChainVisual_body(self) });
export const CondChainVisual_Row = rt.struct("CondChainVisual_Row", 'plain', [{ n: "id" }, { n: "name" }, { n: "exact" }, { n: "computed" }]);
export function CondChainVisual_Row_error(self) {
return ((self.exact === 0) ? 0 : ((Math.abs(((self.computed / self.exact) - 1)) < 1e-9) ? 0 : Math.abs(((self.computed / self.exact) - 1))));
}
export function CondChainVisual_rounded(value, t) {
if (!(Number.isFinite(value) && (value > 0))) {
return 0;
}
let exponent = Math.floor((Math.log10(value) + 1e-12));
let unit = Math.pow(10, ((t - 1) - exponent));
return (rt.roundTo((((value * unit) * (1 + 1e-12)) + 0.5), "down") / unit);
}
export function CondChainVisual_rows(path, speed, t) {
let a = (speed / 10); let b = ((speed + 1) / 10);
let exact = (((2 * speed) + 1) / 100);
if ((path === 0)) {
let first = CondChainVisual_rounded((a * a), t); let second = CondChainVisual_rounded((b * b), t);
return [CondChainVisual_Row(0, (rt.seqNumber(a, 1, true) + "²"), (a * a), first), CondChainVisual_Row(1, (rt.seqNumber(b, 1, true) + "²"), (b * b), second), CondChainVisual_Row(2, rt.text("Differenz", "Difference"), exact, CondChainVisual_rounded((second - first), t))];
}
let sum = CondChainVisual_rounded((a + b), t);
return [CondChainVisual_Row(0, ((rt.seqNumber(b, 1, true) + " − ") + rt.seqNumber(a, 1, true)), 0.1, 0.1), CondChainVisual_Row(1, ((rt.seqNumber(b, 1, true) + " + ") + rt.seqNumber(a, 1, true)), (a + b), sum), CondChainVisual_Row(2, rt.text("Produkt", "Product"), exact, CondChainVisual_rounded((0.1 * sum), t))];
}
export function CondChainVisual_body(self) {
let t = rt.seq.at([3, 4, 5], Math.min(Math.max(self.precision, 0), 2));
let rows = CondChainVisual_rows(self.path, rt.round(self.speed), t);
let error = (rt.opt(rt.seq.last(rows), ($o1) => CondChainVisual_Row_error($o1)) ?? 0);
let unit = (Math.pow(10, (1 - t)) / 2);
let $__builder0$4 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Weg A: Quadrate", "Path A: squares"), rt.text("Weg B: Klammern", "Path B: factors")], rt.binding(self, "path"));
let $__builder1 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 14, (() => {
let $__builder0$3 = rt.v.each(rows, undefined, ((row) => {
let $__builder0$2 = CondChainVisual_line(self, row, (CondChainVisual_Row_error(row) > (10 * unit)));
return $__builder0$2;
}));
return $__builder0$3;
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2 = SeqSlider(rt.text("Tempo v", "Speed v"), (((rt.seqNumber(self.speed, 0) + " → ") + rt.seqNumber((self.speed + 1), 0)) + " km/h"), rt.binding(self, "speed"), new rt.Range(60, 180, true));
let $__builder3 = SeqChips(rt.seq.map(["3", "4", "5"], (($0) => ($0 + rt.text(" Stellen", " digits")))), rt.binding(self, "precision"));
let $__builder4;
if ((self.path === 1)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Auf Weg B wird zuerst abgezogen, solange noch nichts gerundet ist. Das Ergebnis stimmt genau.", "Path B subtracts first, while nothing has been rounded yet. The result is exactly right."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, rt.v.either(0, $__builder6)));
} else if ((t === 5)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Mit fünf Stellen passen diese Quadrate ganz hinein. Es wird gar nicht mehr gerundet.", "With five digits these squares fit completely. Nothing is rounded any more."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(0, rt.v.either(1, $__builder8)));
} else if ((error === 0)) {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Bei diesem Tempo haben beide Quadrate höchstens vier Stellen. Es wird nicht gerundet. Probiere ein Tempo ab 100.", "At this speed both squares have at most four digits. Nothing is rounded. Try a speed of 100 or more."));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(0, rt.v.either(1, rt.v.either(0, $__builder10)));
} else if ((error > (10 * unit))) {
let $__builder11 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Vor dem Abziehen waren die Fehler unter ") + rt.seqNumber((unit * 100), 2) + (" %. Danach sind es ") + condPercent(error) + "."), ("" + ("Before subtracting, the errors were below ") + rt.seqNumber((unit * 100), 2) + ("%. Afterwards it is ") + condPercent(error) + ".")));
let $__builder12 = $__builder11;
$__builder4 = rt.v.either(0, rt.v.either(1, rt.v.either(1, $__builder12)));
} else {
let $__builder13 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Bei diesem Tempo geht es glimpflich aus, der Fehler ist ") + condPercent(error) + (". Probiere andere Werte.")), ("" + ("At this speed it turns out mildly, the error is ") + condPercent(error) + (". Try other values."))));
let $__builder14 = $__builder13;
$__builder4 = rt.v.either(1, $__builder14);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$4;
}
export function CondChainVisual_line(self, row, isLarge) {
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.vstack(0, 5, (() => {
let $__builder0$2 = rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(row.name), rt.appFont(15, "bold")), rt.color.ink);
let $__builder1 = rt.v.spacer(4);
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(((CondChainVisual_Row_error(row) === 0) ? rt.seqNumber(row.computed, 4) : ((row.id === 2) ? ((rt.seqNumber(row.computed, 4) + rt.text(" statt ", " instead of ")) + rt.seqNumber(row.exact, 4)) : ((rt.seqNumber(row.exact, 4) + " → ") + rt.seqNumber(row.computed, 4))))), rt.appFont(15, "semibold"))), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$4 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$5 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$4 = rt.v.zstack(rt.al.leading, (() => {
let $__builder0$3 = rt.v.fill(rt.v.capsule(), rt.alpha(rt.color.tertiary, 0.2));
let $__builder1$2 = rt.v.frame(rt.v.fill(rt.v.capsule(), (isLarge ? SeqColor_bad() : SeqColor_good())), Math.max(4, (geo.size.width * Math.min(1, (CondChainVisual_Row_error(row) / 0.5)))));
return rt.v.block($__builder0$3, $__builder1$2);
}));
return $__builder0$4;
})), undefined, 10);
let $__builder1$3 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(((CondChainVisual_Row_error(row) === 0) ? "0 %" : condPercent(CondChainVisual_Row_error(row)))), rt.appFont(14, "bold"))), (isLarge ? SeqColor_bad() : rt.color.secondary)), 58, undefined, rt.al.trailing);
return rt.v.block($__builder0$5, $__builder1$3);
}));
return rt.v.block($__builder0$2, $__builder1$4);
})), "ignore"), ((((row.name + ": ") + rt.seqNumber(row.computed, 4)) + rt.text(", relativer Fehler ", ", relative error ")) + condPercent(CondChainVisual_Row_error(row))));
}
export const CondBackwardVisual = rt.struct("CondBackwardVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "computed", w: 'State', d: () => 1.6 }], { body: (self) => CondBackwardVisual_body(self) });
export const CondBackwardVisual_Item = rt.struct("CondBackwardVisual_Item", 'plain', [{ n: "title" }, { n: "name" }, { n: "x0" }, { n: "y0" }, { n: "xRange" }, { n: "yRange" }, { n: "xTicks" }, { n: "yTicks" }, { n: "slider" }, { n: "start" }, { n: "end" }, { n: "f" }, { n: "inverse" }]);
export const CondBackwardVisual_items = rt.lazy(() => [CondBackwardVisual_Item("\\(\\sqrt{x}\\)", "√x", 2, Math.sqrt(2), new rt.Range(0, 3.6, true), new rt.Range(0, 2.1, true), [1, 2, 3], [0, 1, 2], new rt.Range(1.05, 1.8, true), 1.6, 3.6, (($0) => Math.sqrt(Math.max(0, $0))), (($0$2) => ($0$2 * $0$2))), CondBackwardVisual_Item("\\(\\frac{1}{3-x}\\)", "1/(3 − x)", 2.5, 2, new rt.Range(0, 3.2, true), new rt.Range(0, 4.4, true), [1, 2, 3], [0, 1, 2, 3, 4], new rt.Range(1.2, 4, true), 3, 2.77, (($0$3) => (1 / Math.max(0.05, (3 - $0$3)))), (($0$4) => (3 - (1 / Math.max(0.3, $0$4)))))]);
export function CondBackwardVisual_body(self) {
let item = rt.seq.at(CondBackwardVisual_items(), Math.min(Math.max(self.choice, 0), (rt.seq.count(CondBackwardVisual_items()) - 1)));
let y = Math.min(Math.max(self.computed, item.slider.lowerBound), item.slider.upperBound);
let x = item.inverse(y);
let forward = (Math.abs((y - item.y0)) / item.y0);
let backward = (Math.abs((x - item.x0)) / item.x0);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips([(rt.text("flach: ", "flat: ") + rt.seq.at(CondBackwardVisual_items(), 0).title), (rt.text("steil: ", "steep: ") + rt.seq.at(CondBackwardVisual_items(), 1).title)], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.computed = rt.seq.at(CondBackwardVisual_items(), Math.min(Math.max($0, 0), (rt.seq.count(CondBackwardVisual_items()) - 1))).start;
}) }));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Kurve von ") + item.name + (". Das Ergebnis ") + rt.seqNumber(y, 2) + (" gehört exakt zur Eingabe ") + rt.seqNumber(x, 2) + (", gefragt war ") + rt.seqNumber(item.x0, 1) + "."), ("" + ("Graph of ") + item.name + (". The result ") + rt.seqNumber(y, 2) + (" belongs exactly to the input ") + rt.seqNumber(x, 2) + (", the question was ") + rt.seqNumber(item.x0, 1) + ".")), ((context, size) => {
let scale = SeqScale(item.xRange, item.yRange, size);
Ctx_seqAxes(context, scale, item.xTicks, item.yTicks, 0);
let floorY = SeqScale_y_2(scale, 0);
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(new rt.Range(0, 120, true), ((step) => {
let at = ((item.end * step) / 120);
return SeqScale_point(scale, at, item.f(at));
}))));
rt.ctx.stroke(context, curve, SeqColor_point(), rt.strokeStyle(3, "round"));
let exact = SeqScale_point(scale, item.x0, item.y0); let hit = SeqScale_point(scale, x, y);
Ctx_seqLine(context, rt.point(exact.x, floorY), exact, rt.color.secondary, 1.5, true);
Ctx_seqLine(context, exact, rt.point(scale.left, exact.y), rt.color.secondary, 1.5, true);
Ctx_seqLine(context, rt.point(scale.left, hit.y), hit, SeqColor_marker(), 3);
Ctx_seqLine(context, hit, rt.point(hit.x, floorY), SeqColor_marker(), 3);
Ctx_seqLine(context, rt.point(exact.x, floorY), rt.point(hit.x, floorY), SeqColor_good(), 7);
Ctx_seqLine(context, rt.point(scale.left, exact.y), rt.point(scale.left, hit.y), SeqColor_bad(), 7);
Ctx_seqDot(context, exact, rt.color.secondary, 4.5);
Ctx_seqDot(context, hit, SeqColor_point(), 5.5);
Ctx_seqLabel(context, "ỹ", rt.point((scale.left + 16), (hit.y + ((hit.y < exact.y) ? (-11) : 12))), undefined, rt.color.ink, 14, true);
}));
let $__builder2 = SeqSlider(rt.text("Berechnetes Ergebnis", "Computed result"), ("ỹ = " + rt.seqNumber(y, 2, true)), ({ get: (() => y), set: (($0$2) => self.computed = $0$2) }), item.slider, 0.01);
let $__builder3 = CondReadout(rt.text("Rückwärtsfehler (unten)", "Backward error (bottom)"), condPercent(backward), SeqColor_good());
let $__builder4 = CondReadout(rt.text("Vorwärtsfehler (links)", "Forward error (left)"), condPercent(forward), SeqColor_bad());
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, (rt.text(("" + rt.seqNumber(y, 2) + (" ist die exakte Antwort für x̃ = ") + rt.seqNumber(x, 2) + (". Gefragt war x = ") + rt.seqNumber(item.x0, 1) + (". ")), ("" + rt.seqNumber(y, 2) + (" is the exact answer for x̃ = ") + rt.seqNumber(x, 2) + (". The question was x = ") + rt.seqNumber(item.x0, 1) + (". "))) + (((backward < 0.004) && (forward < 0.004)) ? rt.text("Beide Fehler sind fast 0.", "Both errors are almost 0.") : ((self.choice === 0) ? rt.text("Links ist der Fehler kleiner als unten.", "The error on the left is smaller than at the bottom.") : rt.text("Links ist der Fehler viel größer als unten.", "The error on the left is much larger than at the bottom.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
export const CondIntegral_exact = rt.lazy(() => ((() => {
let values = rt.seq.repeat(0, 61);
$L1: for (const n of rt.iter(rt.seq.stride(60, 0, (-1), false))) {

values = rt.setAt(values, (n - 1), ((1 - rt.seq.at(values, n)) / n));
}
return values;
}))());
export function CondIntegral_band(scale, last) {
let path = rt.paths.empty();
let top = rt.seq.map(rt.seq.stride(0.0, last, 0.25, true), (($0) => SeqScale_point(scale, $0, (1 / ($0 + 1)))));
(path = rt.paths.lines(path, rt.seq.concat(top, [SeqScale_point(scale, last, 0), SeqScale_point(scale, 0, 0)])));
(path = rt.paths.close(path));
return path;
}
export function CondIntegral_text(value) {
if ((Math.abs(value) >= 100000)) {
return condScientific(value);
}
return rt.seqNumber(value, ((Math.abs(value) < 1) ? 4 : ((Math.abs(value) < 100) ? 2 : 0)));
}
export const CondForwardVisual = rt.struct("CondForwardVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => CondForwardVisual_body(self) });
export const CondForwardVisual_last = rt.lazy(() => 21);
export const CondForwardVisual_starts = rt.lazy(() => [0.632, 0.632121, (1 - Math.exp((-1)))]);
export function CondForwardVisual_body(self) {
let start = rt.seq.at(CondForwardVisual_starts(), Math.min(Math.max(self.choice, 0), (rt.seq.count(CondForwardVisual_starts()) - 1)));
let count = Math.min(Math.max(self.steps, 0), CondForwardVisual_last());
let values = ((() => {
let list = [start];
let n = 1;
$L1: while ((n <= count)) {

(list = rt.seq.append(list, (1 - (n * rt.seq.at(list, (n - 1))))));
(n = (n + 1));
}
return list;
}))();
let current = rt.seq.at(values, (rt.seq.count(values) - 1));
let broken = rt.seq.firstWhere(rt.seq.indices(values), (($0) => ((rt.seq.at(values, $0) <= 0) || (rt.seq.at(values, $0) > (1 / ($0 + 1))))));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("3 Stellen", "3 digits"), rt.text("6 Stellen", "6 digits"), rt.text("16 Stellen", "16 digits")], ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.steps = 0;
}) }));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Berechnete Werte bis n gleich ") + rt.int(count) + (", zuletzt ") + CondIntegral_text(current)), ("" + ("Computed values up to n equals ") + rt.int(count) + (", latest ") + CondIntegral_text(current))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.5), 21.5, true), new rt.Range((-0.45), 1.1, true), size);
Ctx_seqAxes(context, scale, [0, 5, 10, 15, 20], [0, 0.5, 1], 1);
rt.ctx.fill(context, CondIntegral_band(scale, CondForwardVisual_last()), rt.alpha(SeqColor_good(), 0.28));
$L3: for (const $i2 of rt.iter(rt.seq.enumerated(values))) {
if (!(true)) continue; let n$2 = $i2[0]; let value = $i2[1];
let isFine = ((value > 0) && (value <= (1 / (n$2 + 1))));
let color = (isFine ? SeqColor_point() : SeqColor_bad());
if ((value > 1.05)) {
Ctx_condArrow(context, SeqScale_x_2(scale, n$2), 16, true, color);
} else if ((value < (-0.4))) {
Ctx_condArrow(context, SeqScale_x_2(scale, n$2), (size.height - 34), false, color);
} else {
Ctx_seqDot(context, SeqScale_point(scale, n$2, value), color, 4.5, (n$2 === count));
}
}
}));
let $__builder2 = CondReadout(rt.text("Berechnet", "Computed"), ((("I" + condSubscript(count)) + " = ") + CondIntegral_text(current)), (rt.eq(broken, null) ? rt.color.ink : SeqColor_bad()));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Nächstes n", "Next n"), "arrow.right", (count < CondForwardVisual_last()), (() => self.steps = Math.min((count + 1), CondForwardVisual_last())));
let $__builder1$2 = null;
if ((count > 0)) {
let $__builder2$2 = SeqResetButton((() => self.steps = 0));
let $__builder3 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4;
{ let $c4, broken$2; if (($c4 = broken, true) && $c4 != null && (broken$2 = $c4, true)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, ((((rt.text(("" + ("Seit n = ") + rt.int(broken$2) + (" liegt das Ergebnis nicht mehr im grünen Bereich. Exakt wäre I")), ("" + ("Since n = ") + rt.int(broken$2) + (" the result has left the green region. The exact value is I"))) + condSubscript(count)) + " ≈ ") + rt.seqNumber(rt.seq.at(CondIntegral_exact(), count), 4)) + "."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((count === 0)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Das ist der gerundete Startwert. Rechne Schritt für Schritt weiter.", "This is the rounded starting value. Continue step by step."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, ((((rt.text("Noch im grünen Bereich. Exakt ist I", "Still in the green region. The exact value is I") + condSubscript(count)) + " ≈ ") + rt.seqNumber(rt.seq.at(CondIntegral_exact(), count), 4)) + "."));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
} }
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4);
})), "light", self.steps);
return $__builder0$3;
}
export const CondReverseVisual = rt.struct("CondReverseVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "start", w: 'State', d: () => 6.0 }], { body: (self) => CondReverseVisual_body(self) });
export const CondReverseVisual_guesses = rt.lazy(() => [0, 1, 100]);
export function CondReverseVisual_body(self) {
let guess = rt.seq.at(CondReverseVisual_guesses(), Math.min(Math.max(self.choice, 0), (rt.seq.count(CondReverseVisual_guesses()) - 1)));
let top = Math.min(Math.max(Math.trunc(rt.round(self.start)), 6), 20);
let values = ((() => {
let list = rt.seq.repeat(0, (top + 1));
list = rt.setAt(list, top, guess);
$L1: for (const n of rt.iter(rt.seq.stride(top, 0, (-1), false))) {

list = rt.setAt(list, (n - 1), ((1 - rt.seq.at(list, n)) / n));
}
return list;
}))();
let error = Math.abs((rt.seq.at(values, 5) - rt.seq.at(CondIntegral_exact(), 5)));
let divisor = rt.seq.reduce(rt.seq.stride(6, top, 1, true), 1.0, (($0, $1) => ($0 * $1)));
let isGood = (error < 5e-6);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(["0", "1", "100"], (($0$2) => (rt.text("rate ", "guess ") + $0$2))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Rückwärts gerechnete Werte ab N gleich ") + rt.int(top)), ("" + ("Values computed backwards from N equals ") + rt.int(top))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.5), 21.5, true), new rt.Range((-0.45), 1.1, true), size);
Ctx_seqAxes(context, scale, [0, 5, 10, 15, 20], [0, 0.5, 1], 1);
rt.ctx.fill(context, CondIntegral_band(scale, 21), rt.alpha(SeqColor_good(), 0.28));
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 5), 12), rt.point(SeqScale_x_2(scale, 5), (size.height - 22)), rt.color.tertiary, 1.5, true);
$L3: for (const $i2 of rt.iter(rt.seq.enumerated(values))) {
if (!(true)) continue; let n$2 = $i2[0]; let value = $i2[1];
let off = (Math.abs((value - rt.seq.at(CondIntegral_exact(), n$2))) > 0.01);
let color = ((n$2 === top) ? SeqColor_marker() : (off ? SeqColor_bad() : SeqColor_point()));
if ((value > 1.05)) {
Ctx_condArrow(context, SeqScale_x_2(scale, n$2), 16, true, color);
} else if ((value < (-0.4))) {
Ctx_condArrow(context, SeqScale_x_2(scale, n$2), (size.height - 34), false, color);
} else {
Ctx_seqDot(context, SeqScale_point(scale, n$2, value), color, ((n$2 === top) ? 6 : 4.5), (n$2 === 5));
}
}
}));
let $__builder2 = SeqSlider(rt.text("Start bei N", "Start at N"), ((("I" + condSubscript(top)) + " ≈ ") + rt.seqNumber(guess, 0)), rt.binding(self, "start"), new rt.Range(6, 20, true));
let $__builder3 = CondReadout(rt.text("Ergebnis", "Result"), ("I₅ ≈ " + rt.seqNumber(rt.seq.at(values, 5), 7, true)), (isGood ? SeqColor_good() : rt.color.ink));
let $__builder4 = SeqStatus((isGood ? SeqStatus_Mood.good : ((error > 0.01) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), (((rt.text("Exakt ist I₅ ≈ 0,1455329. Bis dorthin wurde der Startfehler durch ", "The exact value is I₅ ≈ 0.1455329. On the way, the starting error was divided by ") + ((divisor < 1e7) ? rt.seqNumber(divisor, 0) : condScientific(divisor))) + rt.text(" geteilt. ", ". ")) + (isGood ? rt.text("Der geratene Startwert spielt kaum noch eine Rolle.", "The guessed starting value hardly matters any more.") : rt.text("Starte weiter rechts.", "Start further to the right."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isGood, ((_u, now) => now));
return $__builder0$2;
}
export const CondStepVisual = rt.struct("CondStepVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "power", w: 'State', d: () => 1.0 }], { body: (self) => CondStepVisual_body(self) });
export function CondStepVisual_error(k, central) {
let h = Math.pow(10, (-k));
let e = Math.exp(1.0);
let slope = (central ? ((Math.exp((1 + h)) - Math.exp((1 - h))) / (2 * h)) : ((Math.exp((1 + h)) - Math.exp(1)) / h));
return Math.max(Math.abs((slope - e)), 1e-16);
}
export const CondStepVisual_errors = rt.lazy(() => rt.seq.map([false, true], ((central) => rt.seq.map(new rt.Range(1, 16, true), (($0) => CondStepVisual_error($0, central))))));
export function CondStepVisual_body(self) {
let row = Math.min(Math.max(self.choice, 0), 1);
let k = Math.min(Math.max(Math.trunc(rt.round(self.power)), 1), 16);
let error = rt.seq.at(rt.seq.at(CondStepVisual_errors(), row), (k - 1));
let isBest = ((row === 0) ? (k === 8) : rt.seq.contains(new rt.Range(5, 7, true), k));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("vorwärts", "forward"), rt.text("zentral", "central")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Fehler der Ableitung für h von zehn hoch minus eins bis zehn hoch minus sechzehn. Bei h gleich zehn hoch minus ") + rt.int(k) + (" ist er ") + condScientific(error) + "."), ("" + ("Error of the derivative for h from ten to the minus one to ten to the minus sixteen. At h equals ten to the minus ") + rt.int(k) + (" it is ") + condScientific(error) + ".")), ((context, size) => {
let scale = SeqScale(new rt.Range(0.4, 16.6, true), new rt.Range((-11.6), 1.6, true), size, 40);
$L1: for (const tick of rt.iter([0, (-4), (-8)])) {

Ctx_seqLine(context, SeqScale_point(scale, 0.4, tick), SeqScale_point(scale, 16.6, tick), rt.alpha(rt.color.tertiary, 0.25), 1);
Ctx_seqLabel(context, ((tick === 0) ? "1" : ("10" + condSuperscript(tick))), rt.point((scale.left - 6), SeqScale_y_2(scale, tick)), rt.unit.trailing);
}
$L2: for (const tick$2 of rt.iter([1, 4, 8, 12, 16])) {

Ctx_seqLabel(context, ("10" + condSuperscript((-tick$2))), rt.point(SeqScale_x_2(scale, tick$2), (size.height - 9)));
}
let e = Math.exp(1.0); let eps = 1.1e-16;
let method = ((p) => ((row === 0) ? (Math.log10((e / 2)) - p) : (Math.log10((e / 6)) - (2 * p))));
let rounding = ((p$2) => (Math.log10(((((row === 0) ? 2 : 1) * eps) * e)) + p$2));
let methodEnd = ((row === 0) ? 11 : 5.6);
let roundingStart = ((row === 0) ? 4.6 : 4.8);
Ctx_seqLine(context, SeqScale_point(scale, 1, method(1)), SeqScale_point(scale, methodEnd, method(methodEnd)), SeqColor_good(), 2, true);
Ctx_seqLine(context, SeqScale_point(scale, roundingStart, rounding(roundingStart)), SeqScale_point(scale, 16, rounding(16)), SeqColor_bad(), 2, true);
Ctx_seqLabel(context, rt.text("Sekante zu grob", "secant too coarse"), rt.point(SeqScale_x_2(scale, ((row === 0) ? 4.4 : 3.3)), SeqScale_y_2(scale, ((row === 0) ? (-2.6) : (-3.6)))), rt.unit.leading, SeqColor_good(), 12, true);
Ctx_seqLabel(context, rt.text("Rundung", "rounding"), rt.point(SeqScale_x_2(scale, 13.4), SeqScale_y_2(scale, (-5.4))), rt.unit.leading, SeqColor_bad(), 12, true);
$L4: for (const $i3 of rt.iter(rt.seq.enumerated(rt.seq.at(CondStepVisual_errors(), row)))) {
if (!(true)) continue; let index = $i3[0]; let value = $i3[1];
let isActive = ((index + 1) === k);
Ctx_seqDot(context, SeqScale_point(scale, (index + 1), Math.log10(value)), ((isActive && isBest) ? SeqColor_good() : rt.alpha(SeqColor_point(), (isActive ? 1 : 0.45))), (isActive ? 6 : 4), isActive);
}
}));
let $__builder2 = SeqSlider(rt.text("Schrittweite h", "Step size h"), ("h = 10" + condSuperscript((-k))), rt.binding(self, "power"), new rt.Range(1, 16, true));
let $__builder3 = CondReadout(rt.text("Fehler der Ableitung", "Error of the derivative"), condScientific(error), (isBest ? SeqColor_good() : rt.color.ink));
let $__builder4 = CondStepVisual_status(self, row, k, isBest);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isBest, ((_u, now) => now));
return $__builder0$2;
}
export function CondStepVisual_status(self, row, k, isBest) {
if (isBest) {
return SeqStatus(SeqStatus_Mood.good, ((row === 0) ? rt.text("Hier ist der Fehler am kleinsten. Von 16 Ziffern stimmen nur etwa 8.", "Here the error is smallest. Only about 8 of 16 digits are right.") : rt.text("Zwischen 10⁻⁵ und 10⁻⁷ ist der Fehler am kleinsten. Es stimmen etwa 10 Ziffern, zwei mehr als vorwärts.", "Between 10⁻⁵ and 10⁻⁷ the error is smallest. About 10 digits are right, two more than with the forward version.")));
}
if ((k === 16)) {
if ((row === 1)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Beide Funktionswerte sind im Computer gleich. Der Zähler ist 0, und das Programm meldet die Steigung 0.", "Both function values are equal in the computer. The numerator is 0, and the program reports slope 0."));
}
return SeqStatus(SeqStatus_Mood.bad, rt.text("1 + h wird auf 1 gerundet. Der Zähler ist 0, und das Programm meldet die Steigung 0.", "1 + h is rounded to 1. The numerator is 0, and the program reports slope 0."));
}
if ((k > ((row === 0) ? 8 : 7))) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("h ist zu klein. Jetzt überwiegt der Rundungsfehler, und der wird durch h geteilt.", "h is too small. Now the rounding error dominates, and it is divided by h."));
}
return SeqStatus(SeqStatus_Mood.neutral, ((row === 0) ? rt.text("Noch lohnt es sich: Ein zehnmal kleineres h macht den Fehler etwa zehnmal kleiner.", "It still pays off: making h ten times smaller makes the error about ten times smaller.") : rt.text("Noch lohnt es sich: Ein zehnmal kleineres h macht den Fehler etwa hundertmal kleiner.", "It still pays off: making h ten times smaller makes the error about a hundred times smaller.")));
}
