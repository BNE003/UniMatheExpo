// Erzeugt mit `npm run port-visuals` aus LessonSeriesVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function serHarmonic(n) {
let sum = 0;
$L1: for (const k of rt.iter(rt.seq.stride(1, n, 1, true))) {

(sum = (sum + (1 / k)));
}
return sum;
}
export function serGeometric(first, q, count) {
let sum = 0;
let term = first;
$L2: for (const $i1 of rt.iter(rt.seq.stride(0, count, 1, false))) {

(sum = (sum + term));
(term = (term * q));
}
return sum;
}
export function serRounded(value, digits) {
let unit = Math.pow(10, (-digits));
if ((value > 0) && (value < (unit / 2))) {
return ("< " + rt.seqNumber(unit, digits));
}
let scaled = (value / unit);
let isExact = (Math.abs((scaled - rt.round(scaled))) < 1e-6);
let number = rt.seqNumber(value, digits);
return (isExact ? number : ("≈ " + number));
}
export const SerReadout = rt.struct("SerReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => SerReadout_body(self) });
export function SerReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.flex(rt.v.vstack(0, 1, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(13, "semibold")), rt.color.secondary), 1), 0.8);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(22, "display")), self.color), 1), 0.6);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), "combine");
return $__builder0$2;
}
export function Ctx_serBlock(self, right, top, width, height, color, outline = true) {
let box = rt.rect((right - width), top, width, height);
let shape = rt.paths.rounded(rt.paths.empty(), box, Math.min(4, (height / 4)));
rt.ctx.fill(self, shape, color);
if (outline) {
rt.ctx.stroke(self, shape, rt.color.card, 1.5);
}
}
export const SerBalanceVisual = rt.struct("SerBalanceVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "shifts", w: 'State', d: () => [3, 3, 3] }], { body: (self) => SerBalanceVisual_body(self) });
export function SerBalanceVisual_edges(self) {
let bottom = rt.seq.at(self.shifts, 2);
let middle = (bottom + rt.seq.at(self.shifts, 1));
let top = (middle + rt.seq.at(self.shifts, 0));
return [top, middle, bottom, 0];
}
export function SerBalanceVisual_tipping(self) {
let edges = SerBalanceVisual_edges(self);
let sum = 0;
$L1: for (const k of rt.iter(new rt.Range(1, 3, true))) {

(sum = (sum + rt.seq.at(edges, (k - 1))));
let allowed = (k * (rt.seq.at(edges, k) + 12));
if ((sum > allowed)) {
return k;
}
}
return null;
}
export function SerBalanceVisual_body(self) {
let total = (rt.seq.at(SerBalanceVisual_edges(self), 0) / 24);
let done = (rt.eq(SerBalanceVisual_tipping(self), null) && (rt.seq.at(SerBalanceVisual_edges(self), 0) >= 22));
let reach = (serRounded(total, 3) + ((rt.seq.at(SerBalanceVisual_edges(self), 0) === 24) ? rt.text(" Klotzlänge", " block length") : rt.text(" Klotzlängen", " block lengths")));
let mood = (!rt.eq(SerBalanceVisual_tipping(self), null) ? SeqStatus_Mood.bad : (done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral));
let shift = ({ get: (() => rt.seq.at(self.shifts, self.choice)), set: (($0) => self.shifts = rt.setAt(self.shifts, self.choice, Math.trunc($0))) });
let names = [rt.text("oben", "top"), rt.text("Mitte", "middle"), rt.text("unten", "bottom")];
let joints = [rt.text("Oben über Mitte", "Top over middle"), rt.text("Mitte über unten", "Middle over bottom"), rt.text("Unten über Tisch", "Bottom over table")];
let $__builder0$2 = rt.v.hapticWhen(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text(("" + ("Drei Klötze ragen zusammen ") + rt.seqNumber(total) + (" Klotzlängen über die Tischkante")), ("" + ("Three blocks reach ") + rt.seqNumber(total) + (" block lengths over the edge of the table"))), ((context, size) => SerBalanceVisual_draw(self, context, size, names)));
let $__builder1 = SerReadout(rt.text("Überhang des oberen Klotzes", "Overhang of the top block"), reach, (rt.eq(SerBalanceVisual_tipping(self), null) ? rt.color.ink : SeqColor_bad()));
let $__builder2 = SeqChips(names, rt.binding(self, "choice"));
let $__builder3 = SeqSlider(rt.seq.at(joints, self.choice), serRounded((shift.get() / 24), 3), shift, new rt.Range(0, 16, true));
let $__builder4 = SeqStatus(mood, SerBalanceVisual_status(self, total));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "warning", !rt.eq(SerBalanceVisual_tipping(self), null), ((_u, now) => now)), "success", done, ((_u$2, now$2) => now$2));
return $__builder0$2;
}
export function SerBalanceVisual_draw(self, context, size, names) {
let unit = 126; let edge = (size.width * 0.52); let height = 32; let table = 146;
function x(value) {
return (edge + ((unit * value) / 24));
}
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(0, table, edge, 14)), rt.color.tertiary);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((edge - 44), (table + 14), 16, 40)), rt.alpha(rt.color.tertiary, 0.6));
Ctx_seqLine(context, rt.point(edge, 12), rt.point(edge, table), rt.color.tertiary, 1.5, true);
Ctx_seqLine(context, rt.point(x(24), 12), rt.point(x(24), (table + 14)), SeqColor_good(), 1.5, true);
Ctx_seqLabel(context, rt.text("1 Länge", "1 length"), rt.point(x(24), (table + 27)), undefined, SeqColor_good(), undefined, true);
$L1: for (const k of rt.iter(rt.seq.reversed(new rt.Range(0, 3, false)))) {

let top = (table - (height * (3 - k)));
let layer = context;
{ let $c2, tipping; if (($c2 = SerBalanceVisual_tipping(self), true) && $c2 != null && (tipping = $c2, true) && (k < tipping)) {
let pivot = rt.point(x(rt.seq.at(SerBalanceVisual_edges(self), tipping)), (table - (height * (3 - tipping))));
(layer = rt.ctx.translate(layer, pivot.x, pivot.y));
(layer = rt.ctx.rotate(layer, (9 * Math.PI / 180)));
(layer = rt.ctx.translate(layer, (-pivot.x), (-pivot.y)));
Ctx_serBlock(layer, x(rt.seq.at(SerBalanceVisual_edges(self), k)), top, unit, height, SeqColor_bad());
} else {
Ctx_serBlock(layer, x(rt.seq.at(SerBalanceVisual_edges(self), k)), top, unit, height, rt.alpha(SeqColor_point(), ((k === self.choice) ? 1 : 0.55)));
} }
Ctx_seqLabel(layer, rt.seq.at(names, k), rt.point((x(rt.seq.at(SerBalanceVisual_edges(self), k)) - (unit / 2)), (top + (height / 2))), undefined, rt.color.white, 13, true);
}
}
export function SerBalanceVisual_status(self, total) {
{ let $c1, tipping; if (($c1 = SerBalanceVisual_tipping(self), true) && $c1 != null && (tipping = $c1, true)) {
return rt.seq.at([rt.text("Der obere Klotz kippt. Mehr als seine Hälfte hängt in der Luft.", "The top block tips. More than half of it hangs in the air."), rt.text("Die beiden oberen Klötze kippen gemeinsam. Der größere Teil ihres Gewichts hängt neben dem unteren Klotz.", "The two upper blocks tip together. Most of their weight hangs beyond the bottom block."), rt.text("Der ganze Stapel kippt vom Tisch. Der größere Teil des Gewichts hängt jenseits der Kante.", "The whole stack tips off the table. Most of the weight hangs beyond the edge.")], (tipping - 1));
} }
if ((rt.seq.at(SerBalanceVisual_edges(self), 0) >= 22)) {
return rt.text("Hält gerade noch. So gestapelt schaffen drei Klötze nicht mehr als 11/12 ≈ 0,92.", "It just holds. Stacked like this, three blocks cannot reach more than 11/12 ≈ 0.92.");
}
if ((rt.seq.at(SerBalanceVisual_edges(self), 0) >= 18)) {
return rt.text("Hält. Schon sehr gut, aber ein kleines Stück geht noch.", "It holds. Very good already, but a little more is possible.");
}
return rt.text("Hält. Schaffst du mehr als eine halbe Klotzlänge? Mehr als drei Viertel?", "It holds. Can you get beyond half a block length? Beyond three quarters?");
}
export const SerPartialVisual = rt.struct("SerPartialVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "n", w: 'State', d: () => 3.0 }], { body: (self) => SerPartialVisual_body(self) });
export const SerPartialVisual_last = rt.lazy(() => 20);
export const SerPartialVisual_Item = rt.struct("SerPartialVisual_Item", 'plain', [{ n: "title" }, { n: "term" }, { n: "termRange" }, { n: "termTicks" }, { n: "range" }, { n: "ticks" }, { n: "mood" }, { n: "text" }]);
export function SerPartialVisual_items(self) {
return [SerPartialVisual_Item("\\(\\frac{1}{2^k}\\)", (($0) => Math.pow(0.5, $0)), new rt.Range(0, 0.6, true), [0, 0.5], new rt.Range(0, 1.15, true), [0, 0.5, 1], SeqStatus_Mood.good, rt.text("Die Stufen werden winzig, und die Punkte kommen bei 1 zur Ruhe.", "The steps become tiny, and the points settle at 1.")), SerPartialVisual_Item("\\((-1)^{k+1}\\)", (($0$2) => ((($0$2 % 2) === 1) ? 1 : (-1))), new rt.Range((-1.2), 1.2, true), [(-1), 0, 1], new rt.Range((-0.3), 1.4, true), [0, 1], SeqStatus_Mood.bad, rt.text("Die Punkte springen für immer zwischen 1 und 0. Sie haben kein Ziel.", "The points jump between 1 and 0 forever. They have no destination.")), SerPartialVisual_Item("\\(\\frac{1}{10}\\)", ((_u) => 0.1), new rt.Range(0, 0.6, true), [0, 0.5], new rt.Range(0, 2.3, true), [0, 1, 2], SeqStatus_Mood.bad, rt.text("Jede Stufe ist klein, aber gleich hoch. Die Punkte überschreiten jede Grenze.", "Every step is small but equally high. The points pass every bound.")), SerPartialVisual_Item("\\(\\frac{1}{k}\\)", (($0$3) => (1 / $0$3)), new rt.Range(0, 1.2, true), [0, 1], new rt.Range(0, 4.2, true), [0, 1, 2, 3, 4], SeqStatus_Mood.neutral, rt.text("Die Stufen werden kleiner, die Punkte steigen weiter. Kommen sie zur Ruhe? Das Bild verrät es nicht.", "The steps get smaller, the points keep rising. Do they settle? The picture does not tell."))];
}
export function SerPartialVisual_body(self) {
let item = rt.seq.at(SerPartialVisual_items(self), self.choice);
let m = Math.trunc(self.n);
let sums = SerPartialVisual_partialSums(self, item.term);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SerPartialVisual_items(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1$2 = rt.v.vstack(0, 5, (() => {
let $__builder0$2 = SerPartialVisual_caption(self, rt.text("Summanden", "Summands"));
let $__builder1 = SeqPlot(92, rt.text(("" + ("Säulen der ersten ") + rt.int(m) + (" Summanden")), ("" + ("Bars of the first ") + rt.int(m) + (" summands"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.3, 20.5, true), item.termRange, size, undefined, 8);
Ctx_seqAxes(context, scale, [], item.termTicks, 1);
let width = ((SeqScale_x_2(scale, 2) - SeqScale_x_2(scale, 1)) * 0.62);
$L2: for (const k of rt.iter(new rt.Range(1, m, true))) {

let a = SeqScale_y_2(scale, Math.max(0, item.term(k))); let b = SeqScale_y_2(scale, Math.min(0, item.term(k)));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect((SeqScale_x_2(scale, k) - (width / 2)), a, width, Math.max(1.5, (b - a))), 3), ((k === m) ? SeqColor_marker() : rt.alpha(SeqColor_point(), 0.45)));
}
}));
let $__builder2 = rt.v.pad(SerPartialVisual_caption(self, rt.text("Partialsummen", "Partial sums")), "top", 4);
let $__builder3 = SeqPlot(168, rt.text(("" + ("Punkte der ersten ") + rt.int(m) + (" Partialsummen")), ("" + ("Points of the first ") + rt.int(m) + (" partial sums"))), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range(0.3, 20.5, true), item.range, size$2);
Ctx_seqAxes(context$2, scale$2, [1, 5, 10, 15, 20], item.ticks, 1);
if ((self.choice === 0)) {
Ctx_seqLine(context$2, SeqScale_point(scale$2, 0.3, 1), SeqScale_point(scale$2, 20.5, 1), SeqColor_good(), undefined, true);
}
Ctx_seqLine(context$2, SeqScale_point(scale$2, self.n, rt.seq.at(sums, (m - 1))), SeqScale_point(scale$2, self.n, rt.seq.at(sums, m)), SeqColor_marker(), 6);
$L3: for (const k$2 of rt.iter(new rt.Range(1, m, true))) {

Ctx_seqDot(context$2, SeqScale_point(scale$2, k$2, rt.seq.at(sums, k$2)), SeqColor_point(), ((k$2 === m) ? 5.5 : 4));
}
}));
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3);
}));
let $__builder2$2 = rt.v.hstack(undefined, 12, (() => {
let $__builder0$3 = SerReadout(rt.text(("" + ("Summand Nr. ") + rt.int(m)), ("" + ("Summand no. ") + rt.int(m))), serRounded(item.term(m), 4));
let $__builder1$3 = SerReadout(rt.text(("" + ("Summe bis Nr. ") + rt.int(m)), ("" + ("Sum up to no. ") + rt.int(m))), serRounded(rt.seq.at(sums, m), 4), SeqColor_point());
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder3$2 = SeqSlider(rt.text("Anzahl der Summanden", "Number of summands"), ("" + ("n = ") + rt.int(m)), rt.binding(self, "n"), new rt.Range(1, SerPartialVisual_last(), true));
let $__builder4 = SeqStatus(((m < 8) ? SeqStatus_Mood.neutral : item.mood), ((m < 8) ? rt.text("Schiebe n nach rechts und achte auf die unteren Punkte.", "Move n to the right and watch the lower points.") : item.text));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4);
})), "selection", self.n);
return $__builder0$4;
}
export function SerPartialVisual_partialSums(self, term) {
let sums = [0];
let sum = 0;
$L1: for (const k of rt.iter(new rt.Range(1, SerPartialVisual_last(), true))) {

(sum = (sum + term(k)));
(sums = rt.seq.append(sums, sum));
}
return sums;
}
export function SerPartialVisual_caption(self, text) {
return rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(13, "semibold")), rt.color.secondary);
}
export const SerBarVisual = rt.struct("SerBarVisual", 'view', [{ n: "tenths", w: 'State', d: () => 5.0 }, { n: "n", w: 'State', d: () => 2.0 }], { body: (self) => SerBarVisual_body(self) });
export function SerBarVisual_tickStep(self, end) {
let steps = [1, 2, 5, 10, 20];
return (rt.seq.firstWhere(steps, (($0) => ((end / $0) <= 7))) ?? 50);
}
export function SerBarVisual_body(self) {
let q = (self.tenths / 10);
let count = Math.trunc(self.n);
let converges = (q < 0.999);
let limit = (converges ? (1 / (1 - q)) : 0);
let sum = serGeometric(1, q, count);
let missing = (converges ? (Math.pow(q, count) / (1 - q)) : 0);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(128, rt.text(("" + ("Balken aus ") + rt.int(count) + (" Stücken, zusammen ") + rt.seqNumber(sum) + (" lang")), ("" + ("Bar of ") + rt.int(count) + (" pieces, ") + rt.seqNumber(sum) + (" long in total"))), ((context, size) => {
let end = (converges ? (limit * 1.08) : Math.max((sum * 1.02), 3));
let inset = 14;
function x(value) {
return (inset + (((size.width - (2 * inset)) * value) / end));
}
let top = 44; let height = 40;
if (converges) {
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect(x(0), top, (x(limit) - x(0)), height), 5), rt.alpha(SeqColor_good(), 0.2));
}
let start = 0.0;
$L1: for (const k of rt.iter(new rt.Range(0, count, false))) {

let length = Math.pow(q, k);
let piece = rt.rect(x(start), top, Math.max(0.6, ((x((start + length)) - x(start)) - 1)), height);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), piece, Math.min(5, (piece.width / 3))), rt.alpha((converges ? SeqColor_point() : SeqColor_bad()), (((k % 2) === 0) ? 1 : 0.6)));
let name = ["1", "q", "q²", "q³", "q⁴", "q⁵"];
if ((k < rt.seq.count(name)) && (piece.width > 20)) {
Ctx_seqLabel(context, rt.seq.at(name, k), rt.point(((r) => r.x + r.width / 2)(piece), ((r) => r.y + r.height / 2)(piece)), undefined, rt.color.white, 14, true);
}
(start = (start + length));
}
if (converges) {
Ctx_seqLine(context, rt.point(x(limit), 28), rt.point(x(limit), 94), SeqColor_good(), 3);
Ctx_seqLabel(context, (rt.text("Grenze ", "Limit ") + serRounded(limit, 3)), rt.point(Math.min((x(limit) + 6), (size.width - 10)), 17), rt.unit.trailing, SeqColor_good(), 13, true);
}
Ctx_seqLabel(context, "0", rt.point(x(0), 108));
let step = SerBarVisual_tickStep(self, end);
$L2: for (const tick of rt.iter(rt.seq.stride(step, end, step, true))) {

Ctx_seqLine(context, rt.point(x(tick), 90), rt.point(x(tick), 96), rt.color.tertiary, 1.5);
Ctx_seqLabel(context, rt.seqNumber(tick), rt.point(x(tick), 108));
}
}));
let $__builder1$2 = rt.v.hstack(undefined, 12, (() => {
let $__builder0$2 = SerReadout(rt.text("Länge bisher", "Length so far"), serRounded(sum, 3), SeqColor_point());
let $__builder1 = SerReadout(rt.text("Fehlt bis zur Grenze", "Missing to the limit"), (converges ? serRounded(missing, 3) : rt.text("keine Grenze", "no limit")), (converges ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Faktor q", "Factor q"), ("q = " + rt.seqNumber(q, 1)), rt.binding(self, "tenths"), new rt.Range(1, 12, true));
let $__builder3 = SeqSlider(rt.text("Anzahl der Stücke", "Number of pieces"), ("" + rt.int(count)), rt.binding(self, "n"), new rt.Range(1, 20, true));
let $__builder4 = SeqStatus((converges ? ((count >= 10) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral) : SeqStatus_Mood.bad), (converges ? ((count < 10) ? rt.text("Füge weitere Stücke hinzu. Läuft der Balken über die grüne Linie?", "Add more pieces. Does the bar cross the green line?") : rt.text(("" + ("Für q = ") + rt.seqNumber(q, 1) + (" bleibt der Balken unter der grünen Linie. Probiere ein größeres q.")), ("" + ("For q = ") + rt.seqNumber(q, 1) + (" the bar stays below the green line. Try a larger q.")))) : ((q > 1.05) ? rt.text("Jedes Stück ist länger als das davor. Der Balken wächst über jede Grenze.", "Every piece is longer than the one before. The bar grows beyond every bound.") : rt.text("Bei q = 1 sind alle Stücke gleich lang. Der Balken wächst über jede Grenze.", "For q = 1 all pieces have the same length. The bar grows beyond every bound."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "selection", self.tenths);
return $__builder0$3;
}
export const SerStartVisual = rt.struct("SerStartVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "start", w: 'State', d: () => 0.0 }], { body: (self) => SerStartVisual_body(self) });
export function SerStartVisual_fraction(self, p, r) {
let a = p; let b = r;
$L1: while ((b !== 0)) {

(($t2) => { a = $t2[0]; b = $t2[1]; })([b, (a % b)]);
}
return ((Math.trunc(r / a) === 1) ? ("" + rt.int(Math.trunc(p / a))) : ("" + ("\\frac{") + rt.int(Math.trunc(p / a)) + ("}{") + rt.int(Math.trunc(r / a)) + ("}")));
}
export function SerStartVisual_power(self, base, exponent) {
return rt.seq.reduce(new rt.Range(0, exponent, false), 1, ((x, _u) => (x * base)));
}
export function SerStartVisual_body(self) {
const $t1 = rt.seq.at([[1, 2], [2, 3]], self.choice); let p = $t1[0]; let r = $t1[1];
let q = (p / r); let whole = (1 / (1 - q)); let m = Math.trunc(self.start);
let qTex = ("" + ("\\frac{") + rt.int(p) + ("}{") + rt.int(r) + ("}")); let wholeTex = ("" + rt.int(r));
let valueTex = SerStartVisual_fraction(self, (SerStartVisual_power(self, p, m) * r), SerStartVisual_power(self, r, m));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(q = \\frac{1}{2}\\)", "\\(q = \\frac{2}{3}\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(168, rt.text(("" + ("Ganze Reihe und Reihe ab k gleich ") + rt.int(m)), ("" + ("Whole series and series from k equal to ") + rt.int(m))), ((context, size) => {
let inset = 14;
function x(value) {
return (inset + (((size.width - (2 * inset)) * value) / whole));
}
function bar(top, factor, muted, color) {
let at = 0.0;
$L2: for (const k of rt.iter(new rt.Range(0, 24, false))) {

let length = (factor * Math.pow(q, k));
let piece = rt.rect(x(at), top, Math.max(0.5, ((x((at + length)) - x(at)) - 1)), 36);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), piece, Math.min(5, (piece.width / 3))), ((k < muted) ? rt.alpha(rt.color.tertiary, 0.45) : rt.alpha(color, (((k % 2) === 0) ? 1 : 0.6))));
let exponent = (k + ((factor < 1) ? m : 0));
if ((piece.width > 21) && (exponent < 7)) {
Ctx_seqLabel(context, rt.seq.at(["1", "q", "q²", "q³", "q⁴", "q⁵", "q⁶"], exponent), rt.point(((r) => r.x + r.width / 2)(piece), ((r) => r.y + r.height / 2)(piece)), undefined, rt.color.white, 14, true);
}
(at = (at + length));
}
}
Ctx_seqLabel(context, rt.text("Ganze Reihe ab k = 0", "Whole series from k = 0"), rt.point(inset, 16), rt.unit.leading, undefined, 12, true);
bar(28, 1, m, SeqColor_point());
Ctx_seqLabel(context, rt.text(("" + ("Nur der Rest ab k = ") + rt.int(m) + (", nach vorn geschoben")), ("" + ("Only the rest from k = ") + rt.int(m) + (", moved to the front"))), rt.point(inset, 88), rt.unit.leading, undefined, 12, true);
bar(100, Math.pow(q, self.start), 0, SeqColor_good());
Ctx_seqLabel(context, "0", rt.point(x(0), 153));
$L3: for (const tick of rt.iter(new rt.Range(1, Math.trunc(rt.round(whole)), true))) {

Ctx_seqLabel(context, ("" + rt.int(tick)), rt.point(x(tick), 153));
}
}));
let $__builder2 = SeqSlider(rt.text("Startindex", "Starting index"), ("" + ("k = ") + rt.int(m)), rt.binding(self, "start"), new rt.Range(0, 4, true));
let $__builder3 = rt.v.vstack(0, 10, (() => {
let $__builder0$2 = SerStartVisual_row(self, rt.text("Abziehen", "Subtract"), ((("\\(" + rt.seq.joined(rt.seq.concat([wholeTex], rt.seq.map(new rt.Range(0, m, false), (($0) => SerStartVisual_fraction(self, SerStartVisual_power(self, p, $0), SerStartVisual_power(self, r, $0))))), " - ")) + ((m === 0) ? "" : (" = " + valueTex))) + "\\)"));
let $__builder1$2 = SerStartVisual_row(self, rt.text("Ausklammern", "Factor out"), (("\\(" + ((m === 0) ? wholeTex : ((("(" + qTex) + ("" + (")^{") + rt.int(m) + ("} \\cdot ") + wholeTex + (" = "))) + valueTex))) + "\\)"));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = SeqStatus(((m === 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good), ((m === 0) ? rt.text("Schiebe den Startindex nach rechts. Was fehlt vorn, und welche Form hat der Rest?", "Move the starting index to the right. What is missing at the front, and what does the rest look like?") : rt.text("Der Rest ist dasselbe Bild, nur kleiner. Beide Wege liefern denselben Wert.", "The rest is the same picture, only smaller. Both ways give the same value.")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.start);
return $__builder0$3;
}
export function SerStartVisual_row(self, title, tex) {
return rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.secondary), 106, undefined, rt.al.leading);
let $__builder1 = rt.v.color(rt.v.math(tex, 17), rt.color.ink);
let $__builder2 = rt.v.spacer(0);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
}
export const SerNinesVisual = rt.struct("SerNinesVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "nines", w: 'State', d: () => 1 }], { body: (self) => SerNinesVisual_body(self) });
export const SerNinesVisual_places = rt.lazy(() => [3, 5, 7]);
export function SerNinesVisual_short(self, count) {
return ((count === 0) ? "0" : (rt.text("0,", "0.") + "9".repeat(count)));
}
export function SerNinesVisual_rival(self, place) {
return (SerNinesVisual_short(self, (place - 1)) + "5");
}
export function SerNinesVisual_body(self) {
let place = rt.seq.at(SerNinesVisual_places(), self.choice);
let passed = (self.nines >= place);
let $__builder0$4 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Deine Zahl knapp unter 1", "Your number just below 1")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips(rt.seq.map(SerNinesVisual_places(), ((self$) => ((place$2) => SerNinesVisual_rival(self$, place$2)))(self)), ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.nines = 1;
}) }));
let $__builder2 = SeqPlot(150, rt.text(("" + ("Zahlengerade zwischen ") + SerNinesVisual_short(self, (self.nines - 1)) + (" und 1")), ("" + ("Number line between ") + SerNinesVisual_short(self, (self.nines - 1)) + (" and 1"))), ((context, size) => {
let left = 30; let right = (size.width - 34); let y = 84;
function x(share) {
return (left + ((right - left) * share));
}
Ctx_seqLine(context, rt.point(left, y), rt.point(right, y), rt.color.tertiary, 2);
$L1: for (const k of rt.iter(new rt.Range(0, 10, true))) {

Ctx_seqLine(context, rt.point(x((k / 10)), (y - 5)), rt.point(x((k / 10)), (y + 5)), rt.color.tertiary, 1.5);
}
Ctx_seqLine(context, rt.point(x(0.9), y), rt.point(x(1), y), SeqColor_bad(), 5);
let share$2 = (1 - (5 * Math.pow(10, ((self.nines - 1) - place))));
if (((share$2 > (0.95 - 1e-9)) || ((share$2 >= 0) && (self.nines === place)))) {
Ctx_seqLine(context, rt.point(x(share$2), (y - 26)), rt.point(x(share$2), (y + 9)), SeqColor_marker(), 4);
Ctx_seqLabel(context, rt.text("deine Zahl", "your number"), rt.point(Math.min(x(share$2), (size.width - 38)), (y - 36)), undefined, rt.color.ink, 12, true);
}
Ctx_seqDot(context, rt.point(x(0), y), rt.color.tertiary);
Ctx_seqDot(context, rt.point(x(0.9), y), SeqColor_point(), 6);
Ctx_seqDot(context, rt.point(x(1), y), SeqColor_good(), 6);
Ctx_seqLabel(context, SerNinesVisual_short(self, (self.nines - 1)), rt.point(10, (y + 22)), rt.unit.leading, undefined, 12);
Ctx_seqLabel(context, SerNinesVisual_short(self, self.nines), rt.point((x(0.9) + 8), (y + 22)), rt.unit.trailing, SeqColor_point(), 13, true);
Ctx_seqLabel(context, "1", rt.point(x(1), (y + 22)), undefined, SeqColor_good(), 14, true);
Ctx_seqLabel(context, ((self.nines === 1) ? rt.text("ohne Lupe", "no magnifier") : ((rt.text("Lupe: ", "Magnifier: ") + rt.seqNumber(Math.pow(10, (self.nines - 1)), 0)) + rt.text("-fach", "×"))), rt.point(12, 18), rt.unit.leading, undefined, 12, true);
}));
let $__builder3 = rt.v.hstack(undefined, 12, (() => {
let $__builder0$2 = SerReadout(rt.text("Neunen", "Nines"), ("" + rt.int(self.nines)), SeqColor_point());
let $__builder1$2 = SerReadout(rt.text("Fehlt bis 1", "Missing to 1"), rt.seqNumber(Math.pow(10, (-self.nines)), 10), SeqColor_bad());
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Eine Neun mehr", "One more nine"), "plus.magnifyingglass", (self.nines < 8), (() => (self.nines = (self.nines + 1))));
let $__builder1$3 = null;
if ((self.nines > 1)) {
let $__builder2$2 = SeqResetButton((() => self.nines = 1));
let $__builder3$2 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder5 = SeqStatus((passed ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (passed ? rt.text(("" + ("Überholt: ") + SerNinesVisual_short(self, self.nines) + (" ist größer als deine Zahl. Das gelingt bei jeder Zahl unter 1. Zwischen 0,999… und 1 passt also keine.")), ("" + ("Overtaken: ") + SerNinesVisual_short(self, self.nines) + (" is greater than your number. That works for every number below 1. So nothing fits between 0.999… and 1."))) : rt.text("Deine Zahl liegt noch näher an 1. Hänge weitere Neunen an. Fällt dir auf, dass das Bild immer gleich aussieht?", "Your number is still closer to 1. Add more nines. Do you notice that the picture always looks the same?")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", passed, ((_u, now) => now)), "light", self.nines);
return $__builder0$4;
}
export const SerBallVisual = rt.struct("SerBallVisual", 'view', [{ n: "hits", w: 'State', d: () => 1.0 }], { body: (self) => SerBallVisual_body(self) });
export function SerBallVisual_time(self, n) {
return (0.6 + serGeometric(0.96, 0.8, (n - 1)));
}
export function SerBallVisual_way(self, n) {
return (1.8 + serGeometric(2.304, 0.64, (n - 1)));
}
export function SerBallVisual_fall(self, t) {
return Math.max(0, (1.8 - ((5 * t) * t)));
}
export function SerBallVisual_jump(self, t, flight) {
return Math.max(0, ((5 * t) * (flight - t)));
}
export function SerBallVisual_body(self) {
let n = Math.trunc(self.hits);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text(("" + ("Höhe des Balls über der Zeit bis zum Aufprall Nummer ") + rt.int(n)), ("" + ("Height of the ball over time up to impact number ") + rt.int(n))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 5.8, true), new rt.Range(0, 2, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4, 5], [0, 1, 1.8], 1);
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.stride(0.0, 0.6001, 0.03, true), ((t) => SeqScale_point(scale, t, SerBallVisual_fall(self, t))))));
$L1: for (const k of rt.iter(new rt.Range(1, Math.max(n, 1), false))) {

let begin = SerBallVisual_time(self, k);
let flight = (1.2 * Math.pow(0.8, k));
$L2: for (const s of rt.iter(new rt.Range(0, 16, true))) {

let t$2 = ((flight * s) / 16);
(curve = rt.paths.line(curve, SeqScale_point(scale, (begin + t$2), SerBallVisual_jump(self, t$2, flight))));
}
}
rt.ctx.stroke(context, curve, SeqColor_point(), rt.strokeStyle(2.5, "round", "round"));
Ctx_seqLine(context, SeqScale_point(scale, 5.4, 0), SeqScale_point(scale, 5.4, 1.62), SeqColor_good(), 2.5, true);
Ctx_seqLabel(context, "5,4 s".replaceAll(",", rt.text(",", ".")), rt.point(SeqScale_x_2(scale, 5.4), (SeqScale_y_2(scale, 1.62) - 10)), undefined, SeqColor_good(), 13, true);
Ctx_seqDot(context, SeqScale_point(scale, SerBallVisual_time(self, n), 0), SeqColor_marker(), 6);
}));
let $__builder1$2 = rt.v.hstack(undefined, 12, (() => {
let $__builder0$2 = SerReadout(rt.text("Zeit seit Start", "Time since start"), (rt.seqNumber(SerBallVisual_time(self, n), 3, true) + " s"));
let $__builder1 = SerReadout(rt.text("Weg bisher", "Distance so far"), (rt.seqNumber(SerBallVisual_way(self, n), 3, true) + " m"));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Aufprall Nummer", "Impact number"), ("" + rt.int(n)), rt.binding(self, "hits"), new rt.Range(1, 30, true));
let $__builder3 = SeqStatus(((n < 15) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good), ((n < 15) ? rt.text("Schiebe weiter. Wachsen Zeit und Weg über jede Grenze, wenn der Ball unendlich oft aufprallt?", "Keep going. Do time and distance grow beyond every bound if the ball hits the floor infinitely often?") : rt.text("Beide Zahlen kommen zur Ruhe: die Zeit bei 5,4 s, der Weg bei 8,2 m. Jeder weitere Sprung bringt fast nichts mehr.", "Both numbers settle: the time at 5.4 s, the distance at 8.2 m. Every further jump adds almost nothing.")));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "selection", self.hits);
return $__builder0$3;
}
export const SerOresmeVisual = rt.struct("SerOresmeVisual", 'view', [{ n: "cut", w: 'State', d: () => 0 }, { n: "groups", w: 'State', d: () => 2.0 }], { body: (self) => SerOresmeVisual_body(self) });
export function SerOresmeVisual_body(self) {
let count = Math.trunc(self.groups);
let last = (1 << count);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("echte Länge", "real length"), rt.text("gekürzt", "shortened")], rt.binding(self, "cut"));
let $__builder1 = SeqPlot(236, rt.text(("" + rt.int(count) + (" Gruppen der harmonischen Reihe, jede mindestens ein halb")), ("" + rt.int(count) + (" groups of the harmonic series, each at least one half"))), ((context, size) => {
let left = 92; let right = (size.width - 52);
function x(value) {
return (left + (((right - left) * value) / 0.72));
}
Ctx_seqLine(context, rt.point(x(0.5), 26), rt.point(x(0.5), (size.height - 8)), SeqColor_good(), 2.5, true);
Ctx_seqLabel(context, "½", rt.point(x(0.5), 14), undefined, SeqColor_good(), 15, true);
$L1: for (const g of rt.iter(new rt.Range(1, count, true))) {

let low = ((1 << (g - 1)) + 1); let high = (1 << g);
let y = (32 + ((g - 1) * 33));
let name = ((g === 1) ? "1/2" : ((g === 2) ? "1/3 + 1/4" : ("" + ("1/") + rt.int(low) + (" … 1/") + rt.int(high))));
Ctx_seqLabel(context, name, rt.point((left - 8), (y + 13)), rt.unit.trailing, rt.color.ink, 12, true);
let at = 0.0;
$L2: for (const k of rt.iter(new rt.Range(low, high, true))) {

let length = (1 / ((self.cut === 0) ? k : high));
let piece = rt.rect(x(at), y, Math.max(0.6, ((x((at + length)) - x(at)) - ((g > 4) ? 0.7 : 1.5))), 26);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), piece, Math.min(4, (piece.width / 3))), rt.alpha(SeqColor_point(), (((k % 2) === 0) ? 1 : 0.65)));
(at = (at + length));
}
Ctx_seqLabel(context, rt.seqNumber(at, 3), rt.point((size.width - 8), (y + 13)), rt.unit.trailing, rt.color.ink, 12, true);
}
}));
let $__builder2 = rt.v.hstack(undefined, 12, (() => {
let $__builder0$2 = SerReadout(rt.text(("" + ("Summanden bis 1/") + rt.int(last)), ("" + ("Summands up to 1/") + rt.int(last))), ("" + rt.int(last)));
let $__builder1$2 = SerReadout(((self.cut === 0) ? rt.text("Summe mit der 1 vorn", "Sum with the leading 1") : rt.text("Mindestens", "At least")), serRounded(((self.cut === 0) ? serHarmonic(last) : (1 + (self.groups / 2))), 3), SeqColor_point());
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Anzahl der Gruppen", "Number of groups"), ("" + rt.int(count)), rt.binding(self, "groups"), new rt.Range(1, 6, true));
let $__builder4 = SeqStatus(((self.cut === 1) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.cut === 0) ? rt.text("Jeder Balken reicht mindestens bis zur grünen Linie. Warum? Tippe auf „gekürzt“: Dann wird jeder Summand so klein wie der letzte seiner Gruppe.", "Every bar reaches at least the green line. Why? Tap “shortened”: every summand becomes as small as the last one of its group.") : rt.text("Gekürzt ist jede Gruppe genau ½ lang: 2 · 1/4, 4 · 1/8, 8 · 1/16. Und es kommen immer neue Gruppen.", "Shortened, every group is exactly ½ long: 2 · 1/4, 4 · 1/8, 8 · 1/16. And there are always more groups.")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.groups);
return $__builder0$3;
}
export const SerTowerVisual = rt.struct("SerTowerVisual", 'view', [{ n: "goal", w: 'State', d: () => 0 }, { n: "n", w: 'State', d: () => 1.0 }], { body: (self) => SerTowerVisual_body(self) });
export const SerTowerVisual_smallest = rt.lazy(() => [4, 31, 227]);
export const SerTowerVisual_ranges = rt.lazy(() => [new rt.Range(1, 12, true), new rt.Range(1, 60, true), new rt.Range(1, 260, true)]);
export function SerTowerVisual_body(self) {
let count = Math.trunc(self.n); let best = rt.seq.at(SerTowerVisual_smallest(), self.goal);
let reach = (serHarmonic(count) / 2);
let missing = serRounded(((self.goal + 1) - reach), 3);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("1 Länge", "1 length"), rt.text("2 Längen", "2 lengths"), rt.text("3 Längen", "3 lengths")], ({ get: (() => self.goal), set: (($0) => {
self.goal = $0;
self.n = Math.min(self.n, rt.seq.at(SerTowerVisual_ranges(), $0).upperBound);
}) }));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Stapel aus ") + rt.int(count) + (" Klötzen mit Überhang ") + rt.seqNumber(reach) + (" Klotzlängen")), ("" + ("Stack of ") + rt.int(count) + (" blocks with an overhang of ") + rt.seqNumber(reach) + (" block lengths"))), ((context, size) => {
let unit = 72; let edge = 86; let table = 178;
let height = Math.min(24, (158 / count));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(0, table, edge, 12)), rt.color.tertiary);
$L1: for (const mark of rt.iter(new rt.Range(1, 3, true))) {

let x = (edge + (unit * mark)); let active = (mark === (self.goal + 1));
Ctx_seqLine(context, rt.point(x, 12), rt.point(x, (table + 12)), (active ? SeqColor_good() : rt.alpha(rt.color.tertiary, 0.6)), (active ? 2.5 : 1.5), true);
Ctx_seqLabel(context, ("" + rt.int(mark)), rt.point(x, (table + 26)), undefined, (active ? SeqColor_good() : rt.color.secondary), 13, true);
}
Ctx_seqLine(context, rt.point(edge, 12), rt.point(edge, table), rt.color.tertiary, 1.5, true);
Ctx_seqLabel(context, "0", rt.point(edge, (table + 26)), undefined, undefined, 13, true);
let right = 0.0;
$L2: for (const k of rt.iter(rt.seq.reversed(new rt.Range(1, count, true)))) {

(right = (right + (1 / (2 * k))));
Ctx_serBlock(context, (edge + (unit * right)), (table - (height * ((count - k) + 1))), unit, (height + ((count > 40) ? 0.4 : 0)), rt.alpha(SeqColor_point(), (((count > 40) || ((k % 2) === 1)) ? 1 : 0.7)), (count <= 40));
}
}));
let $__builder2 = rt.v.hstack(undefined, 12, (() => {
let $__builder0$2 = SerReadout(rt.text("Überhang", "Overhang"), (serRounded(reach, 3) + rt.text(" Längen", " lengths")), ((count >= best) ? SeqColor_good() : rt.color.ink));
let $__builder1$2 = SerReadout(rt.text("Neuer Klotz bringt", "New block adds"), ("+ " + rt.seqNumber((1 / (2 * count)), 4)));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Anzahl der Klötze", "Number of blocks"), ("" + ("n = ") + rt.int(count)), rt.binding(self, "n"), rt.seq.at(SerTowerVisual_ranges(), self.goal));
let $__builder4 = SeqStatus(((count >= best) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((count >= best) ? ((count === best) ? rt.text(("" + ("Genau: ") + rt.int(best) + (" Klötze sind die kleinste Anzahl für ") + rt.int((self.goal + 1)) + (" Klotzlänge") + ((self.goal === 0) ? "" : "n") + "."), ("" + ("Exactly: ") + rt.int(best) + (" blocks is the smallest number for ") + rt.int((self.goal + 1)) + (" block length") + ((self.goal === 0) ? "" : "s") + ".")) : rt.text(("" + ("Geschafft. Geht es auch mit weniger als ") + rt.int(count) + (" Klötzen?")), ("" + ("Done. Can you do it with fewer than ") + rt.int(count) + (" blocks?")))) : rt.text(("" + ("Es fehlen noch ") + missing + (" bis zur grünen Linie.")), ("" + missing + (" still missing to the green line.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (count === best), ((_u, now) => now));
return $__builder0$3;
}
export const SerTelescopeVisual = rt.struct("SerTelescopeVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "n", w: 'State', d: () => 3.0 }], { body: (self) => SerTelescopeVisual_body(self) });
export function SerTelescopeVisual_body(self) {
let gap = (self.choice + 1); let count = Math.trunc(self.n);
let sum = ((serHarmonic(count) - serHarmonic((count + gap))) + serHarmonic(gap));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\frac{1}{k} - \\frac{1}{k+1}\\)", "\\(\\frac{1}{k} - \\frac{1}{k+2}\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(236, rt.text(("" + rt.int(count) + (" Zeilen einer Teleskopsumme, übrig bleiben ") + rt.int((2 * gap)) + (" Terme")), ("" + rt.int(count) + (" rows of a telescoping sum, ") + rt.int((2 * gap)) + (" terms remain"))), ((context, size) => {
let column = ((size.width - 44) / 8);
function tile(d, minus, row, alive) {
let middle = (40 + (column * (d - 0.5)));
let center = rt.point(middle, row);
let box = rt.rect(((middle - (column / 2)) + 1), (row - 11), (column - 2), 22);
let color = ((!alive) ? rt.alpha(rt.color.tertiary, 0.22) : (minus ? SeqColor_bad() : SeqColor_point()));
let name = ((d === 1) ? "1" : ("" + ("1/") + rt.int(d)));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), box, 6), color);
Ctx_seqLabel(context, (minus ? ("−" + name) : name), center, undefined, (alive ? rt.color.white : rt.color.secondary), 12, true);
if ((!alive)) {
Ctx_seqLine(context, rt.point((box.x + 4), (((r) => r.y + r.height)(box) - 4)), rt.point((((r) => r.x + r.width)(box) - 4), (box.y + 4)), rt.alpha(rt.color.secondary, 0.7), 1.2);
}
}
$L1: for (const k of rt.iter(new rt.Range(1, count, true))) {

let y = (20 + ((k - 1) * 28));
Ctx_seqLabel(context, ("" + ("k = ") + rt.int(k)), rt.point(34, y), rt.unit.trailing);
tile(k, false, y, (k <= gap));
tile((k + gap), true, y, ((k + gap) > count));
}
Ctx_seqLine(context, rt.point(8, 184), rt.point((size.width - 8), 184), rt.color.tertiary, 1.5);
Ctx_seqLabel(context, rt.text("Rest", "Rest"), rt.point(34, 208), rt.unit.trailing, undefined, undefined, true);
$L2: for (const d$2 of rt.iter(new rt.Range(1, gap, true))) {

tile(d$2, false, 208, true);
tile((count + d$2), true, 208, true);
}
}));
let $__builder2 = SerReadout(rt.text(("" + ("Summe der ersten ") + rt.int(count) + (" Zeilen")), ("" + ("Sum of the first ") + rt.int(count) + (" rows"))), serRounded(sum, 4));
let $__builder3 = SeqSlider(rt.text("Letzte Zeile n", "Last row n"), ("" + ("n = ") + rt.int(count)), rt.binding(self, "n"), new rt.Range(2, 6, true));
let $__builder4 = SeqStatus(((count >= 5) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.choice === 0) ? rt.text(("" + ("Übrig bleiben die 1 vorn und −1/") + rt.int((count + 1)) + (" hinten. Alles dazwischen hebt sich weg.")), ("" + ("What remains is the 1 at the front and −1/") + rt.int((count + 1)) + (" at the end. Everything in between cancels."))) : rt.text("Hier bleiben vorn zwei Brüche und hinten zwei, weil die Partner zwei Zeilen auseinander stehen.", "Here two fractions remain at the front and two at the end, because the partners are two rows apart.")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.n);
return $__builder0$2;
}
