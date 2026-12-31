// Erzeugt mit `npm run port-visuals` aus LessonPowerSeriesVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function powCurve(context, scale, a, b, color, width = 3, f) {
let path = rt.paths.empty(); let isDrawing = false;
let margin = ((scale.y.upperBound - scale.y.lowerBound) * 0.04);
let low = (scale.y.lowerBound - margin); let high = (scale.y.upperBound + margin);
let last = null;
$L1: for (const i of rt.iter(new rt.Range(0, 240, true))) {

let x = (a + (((b - a) * i) / 240)); let y = f(x);
let inside = ((Number.isFinite(y) && (y >= low)) && (y <= high));
if (inside) {
{ let $c2, last$2; if ((!isDrawing) && ($c2 = last, true) && $c2 != null && (last$2 = $c2, true)) {
(path = rt.paths.move(path, SeqScale_point(scale, last$2[0], Math.min(high, Math.max(low, last$2[1])))));
(path = rt.paths.line(path, SeqScale_point(scale, x, y)));
} else if (isDrawing) {
(path = rt.paths.line(path, SeqScale_point(scale, x, y)));
} else {
(path = rt.paths.move(path, SeqScale_point(scale, x, y)));
} }
} else if (isDrawing && Number.isFinite(y)) {
(path = rt.paths.line(path, SeqScale_point(scale, x, Math.min(high, Math.max(low, y)))));
}
isDrawing = inside;
last = rt.opt((Number.isFinite(y) ? [x, y] : null), ($o4) => (($t3) => [$t3[0], $t3[1]])($o4));
}
rt.ctx.stroke(context, path, color, rt.strokeStyle(width, "round", "round"));
}
export function powSineSum(x, count) {
let term = x; let sum = 0.0;
$L1: for (const k of rt.iter(new rt.Range(0, count, false))) {

(sum = (sum + term));
(term = (term * (((-x) * x) / (((2 * k) + 2) * ((2 * k) + 3)))));
}
return sum;
}
export const PowValueRow = rt.struct("PowValueRow", 'view', [{ n: "title" }, { n: "value" }, { n: "isLarge", d: () => true }], { body: (self) => PowValueRow_body(self) });
export function PowValueRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(self.value, (self.isLarge ? rt.appFont(22, "display") : rt.appFont(16, "semibold")))), rt.color.ink), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const PowCalcVisual = rt.struct("PowCalcVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "count", w: 'State', d: () => 1 }], { body: (self) => PowCalcVisual_body(self) });
export const PowCalcVisual_Item = rt.struct("PowCalcVisual_Item", 'plain', [{ n: "title" }, { n: "target" }, { n: "max" }, { n: "y" }, { n: "ticks" }, { n: "term" }]);
export const PowCalcVisual_items = rt.lazy(() => [PowCalcVisual_Item("\\(e^{0{,}3}\\)", Math.exp(0.3), 8, new rt.Range(0.9, 1.45, true), [1, 1.2, 1.4], (($0) => (Math.pow(0.3, $0) / rt.gamma(($0 + 1))))), PowCalcVisual_Item("\\(\\sin 0{,}5\\)", Math.sin(0.5), 5, new rt.Range(0.466, 0.506, true), [0.47, 0.48, 0.49, 0.5], (($0$2) => ((((($0$2 % 2) === 0) ? 1 : (-1)) * Math.pow(0.5, ((2 * $0$2) + 1))) / rt.gamma(((2 * $0$2) + 2))))), PowCalcVisual_Item("\\(\\ln 3\\)", Math.log(3), 8, new rt.Range((-22), 16, true), [(-20), (-10), 0, 10], (($0$3) => ((((($0$3 % 2) === 0) ? 1 : (-1)) * Math.pow(2, ($0$3 + 1))) / ($0$3 + 1))))]);
export function PowCalcVisual_body(self) {
let item = rt.seq.at(PowCalcVisual_items(), self.choice);
let sums = rt.seq.map(new rt.Range(1, self.count, true), ((n) => rt.seq.reduce(new rt.Range(0, n, false), 0, (($0, $1) => ($0 + item.term($1))))));
let sum = rt.seq.at(sums, (self.count - 1));
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(PowCalcVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.count = 1;
}) }));
let $__builder1 = SeqPlot(180, rt.text(("" + ("Zwischensummen nach 1 bis ") + rt.int(self.count) + (" Summanden und der Zielwert")), ("" + ("Partial sums after 1 to ") + rt.int(self.count) + (" terms and the target value"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.5, (item.max + 0.5), true), item.y, size, 40);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(1, item.max, true))], item.ticks);
Ctx_seqLine(context, rt.point(scale.left, SeqScale_y_2(scale, item.target)), rt.point((size.width - 8), SeqScale_y_2(scale, item.target)), SeqColor_good(), 2, true);
$L2: for (const n$2 of rt.iter(new rt.Range(1, rt.seq.count(sums), false))) {

Ctx_seqLine(context, SeqScale_point(scale, n$2, rt.seq.at(sums, (n$2 - 1))), SeqScale_point(scale, (n$2 + 1), rt.seq.at(sums, n$2)), rt.alpha(SeqColor_point(), 0.35), 2);
}
$L3: for (const n$3 of rt.iter(new rt.Range(1, rt.seq.count(sums), true))) {

Ctx_seqDot(context, SeqScale_point(scale, n$3, rt.seq.at(sums, (n$3 - 1))), (((self.choice === 2) && (n$3 > 2)) ? SeqColor_bad() : SeqColor_point()), 5, (n$3 === rt.seq.count(sums)));
}
}));
let $__builder2$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = PowValueRow(rt.text("Letzter Summand", "Last term"), rt.v.text(rt.seqNumber(item.term((self.count - 1)), 7)), false);
let $__builder1$2 = PowValueRow(rt.text("Summe bisher", "Sum so far"), PowCalcVisual_matched(self, sum, item.target));
let $__builder2 = PowValueRow(rt.text("Zielwert", "Target value"), rt.v.color(rt.v.text(rt.seqNumber(item.target, 7, true)), SeqColor_good()), false);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Nächster Summand", "Next term"), "plus", (self.count < item.max), (() => (self.count = (self.count + 1))));
let $__builder1$3 = null;
if ((self.count > 1)) {
let $__builder2$3 = SeqResetButton((() => self.count = 1));
let $__builder3 = $__builder2$3;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder4 = SeqStatus(((self.choice === 2) ? ((self.count > 2) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral) : ((PowCalcVisual_digits(self, sum, item.target) >= 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), PowCalcVisual_status(self, PowCalcVisual_digits(self, sum, item.target)));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder4);
})), "light", self.count);
return $__builder0$4;
}
export function PowCalcVisual_digits(self, value, target) {
let a = [...rt.iter(rt.seqNumber(value, 7, true))]; let b = [...rt.iter(rt.seqNumber(target, 7, true))];
let same = rt.seq.count(rt.seq.prefixWhile(rt.seq.zip(a, b), (($0, $1) => ($0 === $1))));
return Math.max(0, (same - 2));
}
export function PowCalcVisual_matched(self, value, target) {
let text = rt.seqNumber(value, 7, true);
let same = rt.seq.count(rt.seq.prefixWhile(rt.seq.zip(text, rt.seqNumber(target, 7, true)), (($0, $1) => ($0 === $1))));
let cut = ((same > 1) ? same : 0);
return rt.v.joinText(rt.v.color(rt.v.text(rt.seq.prefix(text, cut)), SeqColor_good()), rt.v.text(rt.seq.dropFirst(text, cut)));
}
export function PowCalcVisual_status(self, right) {
if ((self.choice === 2)) {
return ((self.count <= 2) ? rt.text("Die Vorschrift für ln 3 sieht genauso harmlos aus. Tippe weiter.", "The recipe for ln 3 looks just as harmless. Keep tapping.") : rt.text("Es wird mit jedem Summanden schlimmer. Die Summe springt immer weiter vom Zielwert weg.", "Every term makes it worse. The sum jumps further and further away from the target."));
}
if ((self.count === 1)) {
return rt.text("Nimm Summand für Summand dazu. Grüne Ziffern stimmen schon.", "Add term after term. Green digits are already correct.");
}
return ((right >= 4) ? rt.text(("" + rt.int(right) + (" Nachkommastellen stimmen, nach nur ") + rt.int(self.count) + (" Summanden. Mehr als addieren, multiplizieren und teilen war nicht nötig.")), ("" + rt.int(right) + (" decimals are correct after only ") + rt.int(self.count) + (" terms. All it took was adding, multiplying and dividing."))) : rt.text("Der neue Summand ist viel kleiner als der vorige. Die Summe kommt zur Ruhe.", "The new term is much smaller than the previous one. The sum settles down."));
}
export const PowSineVisual = rt.struct("PowSineVisual", 'view', [{ n: "count", w: 'State', d: () => 1.0 }], { body: (self) => PowSineVisual_body(self) });
export const PowSineVisual_reach = rt.lazy(() => rt.seq.map(new rt.Range(0, 12, true), ((n) => ((n === 0) ? 0 : (rt.seq.firstWhere(rt.seq.stride(0.0, 13, 0.01, true), (($0) => (Math.abs((powSineSum($0, n) - Math.sin($0))) >= 0.1))) ?? 13)))));
export function PowSineVisual_body(self) {
let n = Math.trunc(self.count); let degree = ((2 * n) - 1);
let reach = rt.seq.at(PowSineVisual_reach(), n);
let done = (reach >= (2 * Math.PI));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Sinuskurve und Polynom vom Grad ") + rt.int(degree) + (", gute Übereinstimmung bis x gleich ") + rt.seqNumber(reach, 1)), ("" + ("Sine curve and polynomial of degree ") + rt.int(degree) + (", good match up to x equals ") + rt.seqNumber(reach, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 12.6, true), new rt.Range((-2.3), 2.3, true), size);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (SeqScale_x_2(scale, Math.min(reach, 12.6)) - scale.left), (size.height - 20))), rt.alpha(SeqColor_good(), 0.14));
Ctx_seqAxes(context, scale, [0, 3, 9, 12], [(-2), (-1), 0, 1, 2]);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, (2 * Math.PI)), 6), rt.point(SeqScale_x_2(scale, (2 * Math.PI)), (size.height - 20)), SeqColor_marker(), 3);
Ctx_seqLabel(context, "2π", rt.point(SeqScale_x_2(scale, (2 * Math.PI)), (size.height - 9)), undefined, rt.color.ink, undefined, true);
powCurve(context, scale, 0, 12.6, SeqColor_good(), 5, (($0) => Math.sin($0)));
powCurve(context, scale, 0, 12.6, SeqColor_point(), undefined, (($0$2) => powSineSum($0$2, n)));
Ctx_seqLabel(context, "sin x", rt.point(SeqScale_x_2(scale, 11.4), (SeqScale_y_2(scale, (-1)) + 14)), undefined, SeqColor_good(), 13, true);
}));
let $__builder1 = SeqSlider(rt.text("Summanden", "Terms"), rt.text(("" + rt.int(n) + (", also Grad ") + rt.int(degree)), ("" + rt.int(n) + (", so degree ") + rt.int(degree))), rt.binding(self, "count"), new rt.Range(1, 12, true));
let $__builder2 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (done ? rt.text(("" + ("Geschafft: Bis x ≈ ") + rt.seqNumber(reach, 1) + (" ist kaum ein Unterschied zu sehen. Dahinter läuft das Polynom trotzdem davon.")), ("" + ("Done: up to x ≈ ") + rt.seqNumber(reach, 1) + (" you can hardly see a difference. Beyond that the polynomial still runs away."))) : rt.text(("" + ("Bis x ≈ ") + rt.seqNumber(reach, 1) + (" folgt das blaue Polynom der Welle. Wie viele Summanden braucht es für eine ganze Schwingung bis 2π?")), ("" + ("Up to x ≈ ") + rt.seqNumber(reach, 1) + (" the blue polynomial follows the wave. How many terms does it need for a full period up to 2π?")))));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "success", done, ((_u, now) => now));
return $__builder0$2;
}
export const PowTermsVisual = rt.struct("PowTermsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 0.5 }], { body: (self) => PowTermsVisual_body(self) });
export function PowTermsVisual_term(self, k) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return Math.pow(self.x, k);
break $W2; }
if (rt.eq(1, $s1)) {
return Math.pow((self.x / 2), k);
break $W2; }
{
return (Math.pow(self.x, k) / rt.gamma((k + 1)));
break $W2; }
}
}
export function PowTermsVisual_body(self) {
let border = rt.seq.at([1.0, 2.0, Infinity], self.choice);
let isEdge = (Math.abs((self.x - border)) < 0.01); let isInside = (self.x < (border - 0.01));
let top = ((self.choice === 2) ? 12.0 : 2.5);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\sum x^k\\)", "\\(\\sum \\frac{x^k}{2^k}\\)", "\\(\\sum \\frac{x^k}{k!}\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(undefined, rt.text("Balken für die Größe der Summanden Nummer 0 bis 20", "Bars for the size of terms number 0 to 20"), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.7), 20.7, true), new rt.Range(0, top, true), size);
Ctx_seqAxes(context, scale, [0, 5, 10, 15, 20], ((self.choice === 2) ? [0, 5, 10] : [0, 1, 2]), 0);
let width = ((SeqScale_x_2(scale, 1) - SeqScale_x_2(scale, 0)) * 0.7);
$L1: for (const k of rt.iter(new rt.Range(0, 20, true))) {

let value = PowTermsVisual_term(self, k); let isCut = (value > top);
let y = (isCut ? 4 : SeqScale_y_2(scale, value));
let bar = rt.rect((SeqScale_x_2(scale, k) - (width / 2)), y, width, Math.max(1.5, (SeqScale_y_2(scale, 0) - y)));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), bar, 3), (isInside ? SeqColor_point() : rt.alpha(SeqColor_bad(), (isCut ? 0.6 : 1))));
}
}));
let $__builder2 = SeqSlider(rt.text("Eingesetztes x", "Inserted x"), ("x = " + rt.seqNumber(self.x, 1)), rt.binding(self, "x"), new rt.Range(0, 4, true), 0.1);
let $__builder3 = SeqStatus((isInside ? SeqStatus_Mood.good : SeqStatus_Mood.bad), PowTermsVisual_status(self, isEdge, isInside));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "medium", isInside);
return $__builder0$2;
}
export function PowTermsVisual_status(self, isEdge, isInside) {
if ((self.choice === 2)) {
return ((self.x <= 1) ? rt.text("Die Summanden sind sofort winzig. Schiebe x bis 4: Kippt es irgendwann?", "The terms are tiny right away. Move x up to 4: does it ever tip over?") : rt.text("Am Anfang wachsen die Balken noch, dann gewinnt k!. Die Reihe konvergiert, egal wie groß x ist.", "At first the bars still grow, then k! wins. The series converges no matter how large x is."));
}
let factor = rt.seqNumber(((self.choice === 0) ? self.x : (self.x / 2)), 2);
if (isEdge) {
return rt.text("Genau hier kippt es: Alle Summanden sind gleich groß, die Summe wächst über alle Grenzen.", "This is where it tips over: all terms have the same size, the sum grows without bound.");
}
return (isInside ? rt.text(("" + ("Jeder Balken ist das ") + factor + ("-Fache des vorigen. Die Summanden schrumpfen schnell genug, die Reihe konvergiert.")), ("" + ("Each bar is ") + factor + (" times the previous one. The terms shrink fast enough, the series converges."))) : rt.text(("" + ("Jeder Balken ist das ") + factor + ("-Fache des vorigen. Die Summanden wachsen, die Reihe divergiert.")), ("" + ("Each bar is ") + factor + (" times the previous one. The terms grow, the series diverges."))));
}
export const PowIntervalVisual = rt.struct("PowIntervalVisual", 'view', [{ n: "round", w: 'State', d: () => 0 }, { n: "center", w: 'State', d: () => 0.0 }, { n: "radius", w: 'State', d: () => 1.0 }], { body: (self) => PowIntervalVisual_body(self) });
export const PowIntervalVisual_rounds = rt.lazy(() => [["\\(\\sum \\frac{(x-1)^k}{2^k}\\)", 1, 2], ["\\(\\sum \\frac{(x+2)^k}{k}\\)", (-2), 1], ["\\(\\sum (2x-4)^k\\)", 2, 0.5]]);
export function PowIntervalVisual_body(self) {
let goal = rt.seq.at(PowIntervalVisual_rounds(), self.round);
let centerOK = (Math.abs((self.center - goal[1])) < 0.01); let radiusOK = (Math.abs((self.radius - goal[2])) < 0.01);
let won = (centerOK && radiusOK);
let tint = (won ? SeqColor_good() : SeqColor_point());
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Runde ") + rt.int((self.round + 1)) + (" von 3")), ("" + ("Round ") + rt.int((self.round + 1)) + (" of 3")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.fixed(rt.v.math(goal[0], 18)), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = SeqPlot(124, rt.text(("" + ("Zahlengerade mit Intervall von ") + rt.seqNumber((self.center - self.radius), 1) + (" bis ") + rt.seqNumber((self.center + self.radius), 1)), ("" + ("Number line with interval from ") + rt.seqNumber((self.center - self.radius), 1) + (" to ") + rt.seqNumber((self.center + self.radius), 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-5), 5, true), new rt.Range(0, 1, true), size, 12);
let y = 72;
Ctx_seqLine(context, rt.point(6, y), rt.point((size.width - 6), y), rt.color.tertiary, 2);
$L1: for (const k of rt.iter(new rt.Range((-5), 5, true))) {

let x = SeqScale_x_2(scale, k);
Ctx_seqLine(context, rt.point(x, (y - 4)), rt.point(x, (y + 4)), rt.color.tertiary, 1.5);
Ctx_seqLabel(context, rt.seqNumber(k, 0), rt.point(x, (y + 24)), undefined, undefined, 12);
}
let a = rt.point(SeqScale_x_2(scale, Math.max((-5.2), (self.center - self.radius))), y); let b = rt.point(SeqScale_x_2(scale, Math.min(5.2, (self.center + self.radius))), y);
Ctx_seqLine(context, a, b, tint, 7);
$L3: for (const $i2 of rt.iter([[a, (self.center - self.radius)], [b, (self.center + self.radius)]])) {
if (!(true)) continue; let end = $i2[0]; let value = $i2[1]; if (!((Math.abs(value) <= 5))) continue;
Ctx_seqDot(context, end, tint, 7);
Ctx_seqDot(context, end, rt.color.card, 4);
}
let middle = rt.point(SeqScale_x_2(scale, self.center), y);
Ctx_seqLine(context, rt.point(middle.x, 30), rt.point(middle.x, (y + 9)), SeqColor_marker(), 4);
Ctx_seqLabel(context, "x₀", rt.point(middle.x, 18), undefined, rt.color.ink, 14, true);
if ((self.radius >= 1)) {
Ctx_seqLabel(context, "r", rt.point(SeqScale_x_2(scale, (self.center + (self.radius / 2))), (y - 17)), undefined, tint, 14, true);
}
}));
let $__builder2$2 = SeqSlider(rt.text("Entwicklungspunkt x₀", "Center x₀"), ("x₀ = " + rt.seqNumber(self.center, 1)), rt.binding(self, "center"), new rt.Range((-4), 4, true), 0.5);
let $__builder3 = SeqSlider(rt.text("Radius r", "Radius r"), ("r = " + rt.seqNumber(self.radius, 1)), rt.binding(self, "radius"), new rt.Range(0.5, 3, true), 0.5);
let $__builder4 = SeqStatus((won ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), PowIntervalVisual_status(self, goal, centerOK, won));
let $__builder5 = null;
if (won) {
let $__builder6;
if ((self.round < 2)) {
let $__builder7 = SeqButton(rt.text("Nächste Reihe", "Next series"), "arrow.right", undefined, (() => {
self.round = Math.min((self.round + 1), (rt.seq.count(PowIntervalVisual_rounds()) - 1));
self.center = 0;
self.radius = 1;
}));
let $__builder8 = $__builder7;
$__builder6 = rt.v.either(0, $__builder8);
} else {
let $__builder9 = SeqButton(rt.text("Noch einmal", "Play again"), "arrow.counterclockwise", undefined, (() => {
self.round = 0;
self.center = 0;
self.radius = 1;
}));
let $__builder10 = $__builder9;
$__builder6 = rt.v.either(1, $__builder10);
}
let $__builder11 = $__builder6;
$__builder5 = rt.v.maybe($__builder11);
} else {
$__builder5 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3, $__builder4, $__builder5);
})), "success", won, ((_u, now) => now));
return $__builder0$3;
}
export function PowIntervalVisual_status(self, goal, centerOK, won) {
let interval = ((rt.seqNumber((self.center - self.radius), 1) + " < x < ") + rt.seqNumber((self.center + self.radius), 1)).replaceAll(" ", " ");
if (won) {
return rt.text(("" + ("Passt. Die Reihe konvergiert für ") + interval + (". Über die beiden offenen Enden wissen wir noch nichts.")), ("" + ("Correct. The series converges for ") + interval + (". We know nothing yet about the two open ends.")));
}
if (!rt.eq(self.center, 0) && (Math.abs((self.center + goal[1])) < 0.01)) {
return rt.text("Achte auf das Vorzeichen: Bei x₀ wird die Klammer null.", "Watch the sign: at x₀ the bracket becomes zero.");
}
if ((self.round === 2) && (self.center === 4)) {
return rt.text("Setze x = 4 ein: Die Klammer ist dann 4 und nicht 0. Klammere zuerst die 2 aus.", "Insert x = 4: the bracket is then 4 and not 0. Factor out the 2 first.");
}
if ((self.round === 2) && centerOK) {
return rt.text("x₀ stimmt. Für den Radius: Aus (2x − 4)ᵏ wird 2ᵏ · (x − 2)ᵏ.", "x₀ is right. For the radius: (2x − 4)ᵏ becomes 2ᵏ · (x − 2)ᵏ.");
}
if (centerOK) {
return rt.text("x₀ stimmt. Jetzt der Radius: Was ergibt das Quotientenkriterium?", "x₀ is right. Now the radius: what does the ratio test give?");
}
return rt.text(("" + ("Eingestellt ist ") + interval + (". Bei welchem x wird die Klammer null? Dorthin gehört x₀.")), ("" + ("Current setting: ") + interval + (". For which x does the bracket become zero? That is where x₀ belongs.")));
}
export const PowEdgeVisual = rt.struct("PowEdgeVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "side", w: 'State', d: () => 0 }, { n: "guess", w: 'State', d: () => null }], { body: (self) => PowEdgeVisual_body(self) });
export function PowEdgeVisual_sums(self) {
let sum = 0.0;
return rt.seq.map(new rt.Range(1, 40, true), ((k) => {
let sign = (((self.side === 1) && ((k % 2) === 1)) ? (-1.0) : 1.0);
(sum = (sum + (sign / Math.pow(k, self.choice))));
return sum;
}));
}
export function PowEdgeVisual_body(self) {
let converges = rt.seq.at(rt.seq.at([[false, false], [false, true], [true, true]], self.choice), self.side);
let range = rt.seq.at(rt.seq.at([[new rt.Range((-3), 43, true), new rt.Range((-1.6), 0.6, true)], [new rt.Range((-0.4), 5, true), new rt.Range((-1.2), 0.2, true)], [new rt.Range(0, 2, true), new rt.Range((-1.2), 0.2, true)]], self.choice), self.side);
let ticks = rt.seq.at(rt.seq.at([[[0, 20, 40], [(-1), 0]], [[0, 2, 4], [(-1), (-0.5), 0]], [[0, 1, 2], [(-1), (-0.5), 0]]], self.choice), self.side);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\sum x^k\\)", "\\(\\sum \\frac{x^k}{k}\\)", "\\(\\sum \\frac{x^k}{k^2}\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.guess = null;
}) }));
let $__builder1 = SeqChips([rt.text("Rand x = 1", "Edge x = 1"), rt.text("Rand x = −1", "Edge x = −1")], ({ get: (() => self.side), set: (($0$2) => {
self.side = $0$2;
self.guess = null;
}) }));
let $__builder2 = rt.v.hstack("first", 8, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Eingesetzt:", "Inserted:")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(PowEdgeVisual_inserted(self)), rt.appFont(16, "bold")), rt.color.ink), 1), 0.7);
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3;
{ let $c1, guess; if (($c1 = self.guess, true) && $c1 != null && (guess = $c1, true)) {
let $__builder4 = SeqPlot(170, rt.text("Die ersten 40 Zwischensummen", "The first 40 partial sums"), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 41, true), range, size);
Ctx_seqAxes(context, scale, [1, 10, 20, 30, 40], ticks, 1);
$L3: for (const $i2 of rt.iter(rt.seq.enumerated(PowEdgeVisual_sums(self)))) {
if (!(true)) continue; let i = $i2[0]; let value = $i2[1];
Ctx_seqDot(context, SeqScale_point(scale, (i + 1), value), (converges ? SeqColor_good() : SeqColor_bad()), 3.4);
}
}));
let $__builder5 = SeqStatus(((guess === converges) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (((guess === converges) ? rt.text("Richtig getippt. ", "Good call. ") : rt.text("Leider nein. ", "Unfortunately not. ")) + PowEdgeVisual_reason(self)));
let $__builder6 = rt.v.block($__builder4, $__builder5);
$__builder3 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = rt.v.color(rt.v.font(rt.v.text(rt.text("Was tippst du?", "What is your guess?")), rt.appFont(15, "semibold")), rt.color.ink);
let $__builder8 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("konvergiert", "converges"), undefined, undefined, (() => self.guess = true));
let $__builder1$3 = SeqButton(rt.text("divergiert", "diverges"), undefined, undefined, (() => self.guess = false));
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder9 = rt.v.block($__builder7, $__builder8);
$__builder3 = rt.v.either(1, $__builder9);
} }
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.guess);
return $__builder0$4;
}
export function PowEdgeVisual_inserted(self) {
$W2: { const $s1 = [self.choice, self.side];
if (rt.eq(0, $s1[0]) && rt.eq(0, $s1[1])) {
return "1 + 1 + 1 + 1 + …";
break $W2; }
if (rt.eq(0, $s1[0])) {
return "−1 + 1 − 1 + 1 − …";
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(0, $s1[1])) {
return "1 + ½ + ⅓ + ¼ + …";
break $W2; }
if (rt.eq(1, $s1[0])) {
return "−1 + ½ − ⅓ + ¼ − …";
break $W2; }
if (rt.eq(0, $s1[1])) {
return "1 + ¼ + ⅑ + 1/16 + …";
break $W2; }
{
return "−1 + ¼ − ⅑ + 1/16 − …";
break $W2; }
}
}
export function PowEdgeVisual_reason(self) {
$W2: { const $s1 = [self.choice, self.side];
if (rt.eq(0, $s1[0]) && rt.eq(0, $s1[1])) {
return rt.text("Es kommt immer wieder 1 dazu. Die Summanden gehen nicht gegen 0, also divergiert die Reihe.", "Another 1 is added every time. The terms do not tend to 0, so the series diverges.");
break $W2; }
if (rt.eq(0, $s1[0])) {
return rt.text("Die Summen springen für immer zwischen −1 und 0. Die Summanden gehen nicht gegen 0.", "The sums jump between −1 and 0 forever. The terms do not tend to 0.");
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(0, $s1[1])) {
return rt.text("Das ist die harmonische Reihe. Sie wächst quälend langsam, aber über jede Zahl hinaus. Dem Bild sieht man das kaum an.", "This is the harmonic series. It grows painfully slowly, but beyond every number. You can hardly tell from the picture.");
break $W2; }
if (rt.eq(1, $s1[0])) {
return rt.text("Die Vorzeichen wechseln und die Beträge fallen gegen 0. Nach Leibniz konvergiert die Reihe.", "The signs alternate and the absolute values decrease to 0. By Leibniz the series converges.");
break $W2; }
if (rt.eq(0, $s1[1])) {
return rt.text("Bei k² im Nenner werden die Summanden schnell genug klein. Die Reihe konvergiert.", "With k² in the denominator the terms get small fast enough. The series converges.");
break $W2; }
{
return rt.text("Schon mit lauter Pluszeichen konvergiert diese Reihe, mit wechselnden Vorzeichen erst recht.", "This series converges even with all plus signs, so it certainly does with alternating signs.");
break $W2; }
}
}
export const PowWallVisual = rt.struct("PowWallVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "degree", w: 'State', d: () => 4.0 }, { n: "place", w: 'State', d: () => 0.5 }], { body: (self) => PowWallVisual_body(self) });
export function PowWallVisual_f(self, x) {
return ((self.choice === 0) ? (1 / (1 - x)) : (1 / (1 + (x * x))));
}
export function PowWallVisual_partial(self, x, n) {
let u = ((self.choice === 0) ? x : ((-x) * x));
return rt.seq.reduce(new rt.Range(0, ((self.choice === 0) ? n : Math.trunc(n / 2)), true), 0, (($0, $1) => ($0 + Math.pow(u, $1))));
}
export function PowWallVisual_body(self) {
let n = Math.trunc(self.degree);
let value = PowWallVisual_partial(self, self.place, n); let goal = PowWallVisual_f(self, self.place);
let isPole = ((self.choice === 0) && (Math.abs((self.place - 1)) < 0.01));
let isInside = (Math.abs(self.place) < 0.99); let isEdge = (Math.abs((Math.abs(self.place) - 1)) < 0.01);
let y = ((self.choice === 0) ? new rt.Range((-4), 6, true) : new rt.Range((-1.2), 2.2, true));
let $__builder0$3 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\frac{1}{1-x}\\)", "\\(\\frac{1}{1+x^2}\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
if (($0 === 1)) {
self.degree = (Math.trunc(Math.trunc(self.degree) / 2) * 2);
}
}) }));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Funktion und Teilsumme vom Grad ") + rt.int(n) + (", Wände bei minus 1 und 1")), ("" + ("Function and partial sum of degree ") + rt.int(n) + (", walls at minus 1 and 1"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2), 2, true), y, size);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, (-1)), 0, (SeqScale_x_2(scale, 1) - SeqScale_x_2(scale, (-1))), (size.height - 20))), rt.alpha(SeqColor_good(), 0.1));
Ctx_seqAxes(context, scale, [(-2), (-1), 0, 1, 2], ((self.choice === 0) ? [(-3), 0, 3, 6] : [(-1), 0, 1, 2]), 0);
$L1: for (const wall of rt.iter([(-1.0), 1])) {

Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, wall), 0), rt.point(SeqScale_x_2(scale, wall), (size.height - 20)), rt.color.tertiary, 2, true);
}
if ((self.choice === 0)) {
powCurve(context, scale, (-2), 0.999, SeqColor_good(), 5, ((self$) => ((x) => PowWallVisual_f(self$, x)))(self));
powCurve(context, scale, 1.001, 2, SeqColor_good(), 5, ((self$$2) => ((x$2) => PowWallVisual_f(self$$2, x$2)))(self));
} else {
powCurve(context, scale, (-2), 2, SeqColor_good(), 5, ((self$$3) => ((x$3) => PowWallVisual_f(self$$3, x$3)))(self));
}
powCurve(context, scale, (-2), 2, SeqColor_point(), undefined, (($0$2) => PowWallVisual_partial(self, $0$2, n)));
if ((!isPole) && rt.seq.contains(y, goal)) {
Ctx_seqDot(context, SeqScale_point(scale, self.place, goal), SeqColor_good(), 5.5);
}
if (rt.seq.contains(y, value)) {
Ctx_seqDot(context, SeqScale_point(scale, self.place, value), (isInside ? SeqColor_point() : SeqColor_bad()), 5, true);
}
}));
let $__builder2 = SeqSlider(rt.text("Grad der Teilsumme", "Degree of the partial sum"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "degree"), new rt.Range(0, 20, true), ((self.choice === 0) ? 1 : 2));
let $__builder3 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(self.place, 1)), rt.binding(self, "place"), new rt.Range((-2), 2, true), 0.1);
let $__builder4 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.text((rt.text("Funktion ", "Function ") + (isPole ? "–" : rt.seqNumber(goal, 3)))), SeqColor_good());
let $__builder1$2 = rt.v.spacer();
let $__builder2$2 = rt.v.color(rt.v.text((rt.text("Teilsumme ", "Partial sum ") + PowWallVisual_number(self, value))), (isInside ? SeqColor_point() : SeqColor_bad()));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
})), rt.appFont(15, "bold"))), 1), 0.7);
let $__builder5 = SeqStatus((isInside ? ((Math.abs((value - goal)) < 0.01) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral) : SeqStatus_Mood.bad), (isEdge ? rt.text("Genau auf der Wand kommt die Teilsumme nicht zur Ruhe, egal wie hoch der Grad ist.", "Exactly on the wall the partial sum never settles, no matter how high the degree is.") : (isInside ? ((Math.abs((value - goal)) < 0.01) ? rt.text("Zwischen den Wänden schmiegt sich Blau an Grün. Schiebe x jetzt über die Wand hinaus.", "Between the walls blue hugs green. Now move x beyond the wall.") : ((n === 20) ? rt.text("So dicht an der Wand reicht auch Grad 20 noch nicht. Mehr Summanden würden hier helfen, es dauert nur länger.", "This close to the wall even degree 20 is not enough. More terms would help here, it just takes longer.") : rt.text("Zwischen den Wänden wird die Teilsumme mit jedem Grad besser. Erhöhe n.", "Between the walls the partial sum gets better with every degree. Increase n."))) : rt.text("Außerhalb der Wände hilft kein höherer Grad. Er macht den Fehler sogar größer.", "Outside the walls a higher degree does not help. It even makes the error bigger."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$3;
}
export function PowWallVisual_number(self, value) {
return ((Math.abs(value) >= 1000) ? rt.seqNumber(value, 0) : rt.seqNumber(value, 3));
}
export const PowStairsVisual = rt.struct("PowStairsVisual", 'view', [{ n: "byRow", w: 'State', d: () => 0 }, { n: "count", w: 'State', d: () => 1.0 }], { body: (self) => PowStairsVisual_body(self) });
export function PowStairsVisual_body(self) {
let n = Math.trunc(self.count);
let sum = PowStairsVisual_area(self, n);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("nach Säulen", "by columns"), rt.text("nach Zeilen", "by rows")], rt.binding(self, "byRow"));
let $__builder1 = SeqPlot(230, rt.text("Treppe aus Säulen, die immer schmaler und höher werden", "Staircase of columns that get narrower and taller"), ((context, size) => {
let left = 14; let width = (size.width - 28); let unit = ((size.height - 34) / 7); let floor = (size.height - 24);
$L1: for (const k of rt.iter(new rt.Range(1, 7, true))) {

let x = (left + (width * (1 - Math.pow(0.5, (k - 1))))); let w = (width * Math.pow(0.5, k));
$L2: for (const row of rt.iter(new rt.Range(1, k, true))) {

let isOn = ((self.byRow === 1) ? (row <= n) : (k <= n));
let isNew = ((self.byRow === 1) ? (row === n) : (k === n));
let block = rt.rect(x, (floor - (unit * row)), Math.max(1, (w - 1.5)), (unit - 1.5));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), block, Math.min(4, (w / 4))), (isNew ? SeqColor_marker() : (isOn ? ((self.byRow === 1) ? SeqColor_good() : SeqColor_point()) : rt.alpha(rt.color.tertiary, 0.28))));
}
if ((k <= 4)) {
Ctx_seqLabel(context, rt.seq.at(["½", "¼", "⅛", "1/16"], (k - 1)), rt.point((x + (w / 2)), (size.height - 11)), undefined, rt.color.ink, ((k === 4) ? 10 : 13), true);
}
}
}));
let $__builder2 = SeqSlider(((self.byRow === 1) ? rt.text("Zeilen von unten", "Rows from the bottom") : rt.text("Säulen von links", "Columns from the left")), ("" + rt.int(n)), rt.binding(self, "count"), new rt.Range(1, 7, true));
let $__builder3 = PowValueRow(PowStairsVisual_expression(self, n), rt.v.text(rt.seqNumber(sum, 4)));
let $__builder4 = SeqStatus((((self.byRow === 1) && (n >= 5)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.byRow === 0) ? rt.text("Säule k besteht aus k Kästen der Breite 1/2ᵏ und hat die Fläche k/2ᵏ. Wohin die Summe läuft, ist schwer zu sehen. Zähle jetzt nach Zeilen.", "Column k consists of k boxes of width 1/2ᵏ and has area k/2ᵏ. It is hard to see where the sum is heading. Now count by rows.") : ((n < 5) ? rt.text("Jede Zeile ist halb so lang wie die Zeile darunter. Welche Reihe entsteht?", "Each row is half as long as the row below. Which series appears?") : rt.text("1 + ½ + ¼ + ⅛ + … ist die geometrische Reihe mit dem Wert 2. Die Fläche ist dieselbe, also ist auch Σ k/2ᵏ = 2.", "1 + ½ + ¼ + ⅛ + … is the geometric series with value 2. The area is the same, so Σ k/2ᵏ = 2 as well."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.count);
return $__builder0$2;
}
export function PowStairsVisual_area(self, n) {
let sum = 0.0;
$L1: for (const k of rt.iter(new rt.Range(1, n, true))) {

(sum = (sum + ((self.byRow === 1) ? Math.pow(0.5, (k - 1)) : (k * Math.pow(0.5, k)))));
}
return sum;
}
export function PowStairsVisual_expression(self, n) {
let parts = ((self.byRow === 1) ? ["1", "½", "¼", "⅛"] : ["½", "2/4", "3/8", "4/16"]);
return (rt.seq.joined(rt.seq.prefix(parts, Math.min(n, 4)), " + ") + ((n > 4) ? " + …" : ""));
}
export const PowPrecisionVisual = rt.struct("PowPrecisionVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 0.5 }], { body: (self) => PowPrecisionVisual_body(self) });
export function PowPrecisionVisual_need(choice, x) {
let goal = rt.seq.at([Math.exp(x), Math.sin(x), Math.log1p(x)], choice);
let sum = 0.0; let term = ((choice === 0) ? 1.0 : x);
$L1: for (const k of rt.iter(new rt.Range(0, 400, false))) {

(sum = (sum + ((choice === 2) ? (term / (k + 1)) : term)));
if ((Math.abs((sum - goal)) < 1e-6)) {
return (k + 1);
}
$W3: { const $s2 = choice;
if (rt.eq(0, $s2)) {
(term = (term * (x / (k + 1))));
break $W3; }
if (rt.eq(1, $s2)) {
let denominator = (((2 * k) + 2) * ((2 * k) + 3));
(term = (term * (((-x) * x) / denominator)));
break $W3; }
{
(term = (term * (-x)));
break $W3; }
}
}
return 400;
}
export const PowPrecisionVisual_tables = rt.lazy(() => [rt.seq.map(new rt.Range(0, 20, true), (($0) => [($0 / 2), PowPrecisionVisual_need(0, ($0 / 2))])), rt.seq.map(new rt.Range(0, 20, true), (($0$2) => [($0$2 / 2), PowPrecisionVisual_need(1, ($0$2 / 2))])), rt.seq.map(new rt.Range(0, 19, true), (($0$3) => [($0$3 / 20), PowPrecisionVisual_need(2, ($0$3 / 20))]))]);
export function PowPrecisionVisual_body(self) {
let isLog = (self.choice === 2);
let table = rt.seq.at(PowPrecisionVisual_tables(), self.choice);
let isWall = (isLog && (self.x > 0.99));
let count = (isWall ? 500000 : (rt.opt(rt.seq.minBy(table, (($0, $1) => (Math.abs(($0[0] - self.x)) < Math.abs(($1[0] - self.x))))), ($o1) => $o1[1]) ?? 1));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(e^x\\)", "\\(\\sin x\\)", "\\(\\ln(1+x)\\)"], ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.x = 0.5;
}) }));
let $__builder1 = SeqPlot(190, rt.text("Zahl der nötigen Summanden über x", "Number of terms needed against x"), ((context, size) => {
let scale = SeqScale((isLog ? new rt.Range(0, 1.04, true) : new rt.Range(0, 10.4, true)), (isLog ? new rt.Range(0, 175, true) : new rt.Range(0, 40, true)), size);
Ctx_seqAxes(context, scale, (isLog ? [0, 1] : [0, 2, 4, 6, 8, 10]), (isLog ? [0, 50, 100, 150] : [0, 10, 20, 30]), 0);
if (isLog) {
Ctx_seqLabel(context, rt.seqNumber(0.5, 1), rt.point(SeqScale_x_2(scale, 0.5), (size.height - 9)));
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 1), 6), rt.point(SeqScale_x_2(scale, 1), (size.height - 20)), SeqColor_bad(), 2, true);
}
$L2: for (const entry of rt.iter(table)) {

let isActive = ((!isWall) && (Math.abs((entry[0] - self.x)) < 0.01));
let point = SeqScale_point(scale, entry[0], entry[1]);
if (isActive) {
Ctx_seqLine(context, rt.point(point.x, SeqScale_y_2(scale, 0)), point, SeqColor_marker(), 4);
}
Ctx_seqDot(context, point, SeqColor_point(), (isActive ? 5.5 : 3.6), isActive);
}
}));
let $__builder2 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(self.x, 2)), rt.binding(self, "x"), (isLog ? new rt.Range(0, 1, true) : new rt.Range(0, 10, true)), (isLog ? 0.05 : 0.5));
let $__builder3 = PowValueRow(rt.text("Nötige Summanden", "Terms needed"), rt.v.text(((isWall ? "≈ " : "") + rt.seqNumber(count, 0))));
let $__builder4 = SeqStatus((isWall ? SeqStatus_Mood.bad : ((count <= 8) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), PowPrecisionVisual_status(self, isWall, count));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.x);
return $__builder0$2;
}
export function PowPrecisionVisual_status(self, isWall, count) {
if (isWall) {
return rt.text("Am Rand konvergiert die Reihe noch, aber eine halbe Million Summanden macht niemand mit. So rechnet kein Taschenrechner ln 2.", "At the edge the series still converges, but nobody wants half a million terms. No calculator computes ln 2 this way.");
}
if ((self.choice === 2)) {
return ((count <= 20) ? rt.text("Nahe bei 0 geht es schnell. Schiebe x langsam auf die Wand bei 1 zu.", "Close to 0 it is fast. Slowly move x towards the wall at 1.") : rt.text("Je näher die Wand bei 1 kommt, desto mehr Arbeit macht jede Stelle.", "The closer the wall at 1 gets, the more work every digit takes."));
}
return ((count <= 8) ? rt.text("Für kleine x reichen wenige Summanden. Schiebe x nach rechts: Wie teuer wird es?", "For small x a few terms are enough. Move x to the right: how expensive does it get?") : rt.text("Es klappt auch hier, kostet aber mehr Summanden. Ein Rechner macht x deshalb zuerst klein.", "It works here too, but costs more terms. That is why a calculator makes x small first."));
}
export const PowTubeVisual = rt.struct("PowTubeVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "n", w: 'State', d: () => 2.0 }], { body: (self) => PowTubeVisual_body(self) });
export function PowTubeVisual_body(self) {
let end = ((self.choice === 0) ? 1.0 : 0.8);
let power = self.n;
let fits = ((self.choice === 1) && (Math.pow(end, power) < 0.1));
let cut = Math.min(end, Math.pow(0.1, (1 / power)));
let half = Math.pow(0.5, (1 / power));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(0 \\le x \\le 1\\)", "\\(0 \\le x \\le 0{,}8\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Kurve x hoch ") + rt.int(Math.trunc(self.n)) + (" und Schlauch der Breite 0,1 um null")), ("" + ("Curve x to the ") + rt.int(Math.trunc(self.n)) + (" and tube of radius 0.1 around zero"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1.04, true), new rt.Range((-0.2), 1.12, true), size);
Ctx_seqAxes(context, scale, [0, 1], [0, 0.5, 1], 1);
Ctx_seqLabel(context, rt.seqNumber(0.5, 1), rt.point(SeqScale_x_2(scale, 0.5), (size.height - 9)));
if ((self.choice === 1)) {
Ctx_seqLabel(context, rt.seqNumber(0.8, 1), rt.point(SeqScale_x_2(scale, 0.8), (size.height - 9)), undefined, rt.color.ink, undefined, true);
}
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, 0), SeqScale_y_2(scale, 0.1), (SeqScale_x_2(scale, end) - SeqScale_x_2(scale, 0)), (SeqScale_y_2(scale, (-0.1)) - SeqScale_y_2(scale, 0.1)))), rt.alpha(SeqColor_good(), 0.24));
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, end, 0), SeqColor_good(), 2, true);
powCurve(context, scale, 0, cut, SeqColor_point(), 3.5, (($0) => Math.pow($0, power)));
if ((cut < end)) {
powCurve(context, scale, cut, end, SeqColor_bad(), 3.5, (($0$2) => Math.pow($0$2, power)));
}
if ((self.choice === 0)) {
Ctx_seqDot(context, SeqScale_point(scale, 1, 1), SeqColor_good(), 5.5);
Ctx_seqDot(context, SeqScale_point(scale, 1, 0), SeqColor_good(), 5);
Ctx_seqDot(context, SeqScale_point(scale, 1, 0), rt.color.card, 2.6);
}
}));
let $__builder2 = SeqSlider(rt.text("Exponent n", "Exponent n"), ("" + ("n = ") + rt.int(Math.trunc(self.n))), rt.binding(self, "n"), new rt.Range(1, 60, true));
let $__builder3 = SeqStatus((fits ? SeqStatus_Mood.good : SeqStatus_Mood.bad), ((self.choice === 1) ? (fits ? rt.text("Die ganze Kurve liegt im Schlauch. Ein einziges n reicht für alle x zugleich, denn 0,8ⁿ ist der schlimmste Fall.", "The whole curve lies in the tube. One single n works for all x at once, because 0.8ⁿ is the worst case.") : rt.text(("" + ("Das rechte Ende ragt noch heraus: 0,8ⁿ ≈ ") + rt.seqNumber(Math.pow(0.8, self.n), 3) + (". Ab welchem n passt alles?")), ("" + ("The right end still sticks out: 0.8ⁿ ≈ ") + rt.seqNumber(Math.pow(0.8, self.n), 3) + (". From which n on does everything fit?")))) : ((self.n < 20) ? rt.text("Orange liegt außerhalb. Erhöhe n: Verschwindet das orange Stück irgendwann?", "Orange lies outside. Increase n: does the orange piece ever disappear?") : rt.text(("" + ("Das orange Stück rutscht nach rechts, verschwindet aber nie. Bei x ≈ ") + rt.seqNumber(half, 3) + (" ist xⁿ noch immer 0,5.")), ("" + ("The orange piece slides to the right but never disappears. At x ≈ ") + rt.seqNumber(half, 3) + (" xⁿ is still 0.5."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", fits, ((_u, now) => now));
return $__builder0$2;
}
