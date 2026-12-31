// Erzeugt mit `npm run port-visuals` aus LessonInductionUseVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function indxPower(base, exponent) {
let result = 1;
$L2: for (const $i1 of rt.iter(new rt.Range(0, exponent, false))) {

(result = (result * base));
}
return result;
}
export function indxFactorial(n) {
return ((n < 2) ? 1 : rt.seq.reduce(new rt.Range(2, n, true), 1, ((lhs, rhs) => (lhs * rhs))));
}
export function indxInt(value) {
return rt.seqNumber(value, 0);
}
export function Ctx_indxBar(self, left, y, width, height, color) {
let rect = rt.rect(left, y, Math.max(3, width), height);
rt.ctx.fill(self, rt.paths.rounded(rt.paths.empty(), rect, 6), color);
}
export function Ctx_indxArrow(self, a, b, color) {
Ctx_seqLine(self, a, b, color, 2.5);
Ctx_seqLine(self, rt.point((b.x - 5), (b.y - 5)), b, color, 2.5);
Ctx_seqLine(self, rt.point((b.x - 5), (b.y + 5)), b, color, 2.5);
}
export const IndxPair = rt.struct("IndxPair", 'view', [{ n: "left" }, { n: "right" }], { body: (self) => IndxPair_body(self) });
export function IndxPair_body(self) {
let $__builder0$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0 = IndxPair_cell(self, self.left);
let $__builder1 = IndxPair_cell(self, self.right);
return rt.v.block($__builder0, $__builder1);
}));
return $__builder0$2;
}
export function IndxPair_cell(self, item) {
return rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.pad(rt.v.pad(rt.v.vstack(0, 1, (() => {
let $__builder0$2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), item[2]), 9, 9);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(item[0]), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(item[1]), rt.appFont(18, "bold"))), rt.color.ink), 1), 0.6);
return rt.v.block($__builder0$2, $__builder1$2);
})), "horizontal", 10), "vertical", 7), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(12), rt.color.background)), "combine");
}
export const IndxOffersVisual = rt.struct("IndxOffersVisual", 'view', [{ n: "day", w: 'State', d: () => 1.0 }], { body: (self) => IndxOffersVisual_body(self) });
export function IndxOffersVisual_cube(self, n) {
return ((n * n) * n);
}
export function IndxOffersVisual_double(self, n) {
return (indxPower(2, n) / 100);
}
export function IndxOffersVisual_body(self) {
let n = Math.trunc(self.day);
let a = IndxOffersVisual_cube(self, n); let b = IndxOffersVisual_double(self, n);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = IndxPair([rt.text("A: n³ Euro", "A: n³ euros"), (rt.seqNumber(a, 2) + " €"), rt.color.tertiary], [rt.text("B: 2ⁿ Cent", "B: 2ⁿ cents"), (rt.seqNumber(b, 2, true) + " €"), SeqColor_point()]);
let $__builder1 = SeqPlot(176, rt.text(("" + ("Tag ") + rt.int(n) + (": Angebot A ") + rt.seqNumber(a, 0) + (" Euro, Angebot B ") + rt.seqNumber(b, 2) + (" Euro")), ("" + ("Day ") + rt.int(n) + (": offer A ") + rt.seqNumber(a, 0) + (" euros, offer B ") + rt.seqNumber(b, 2) + (" euros"))), ((context, size) => {
let left = 34;
let full = ((size.width - left) - 14);
let top = Math.max(a, b);
Ctx_seqLabel(context, "A", rt.point(18, 32), undefined, undefined, 15, true);
Ctx_seqLabel(context, "B", rt.point(18, 72), undefined, SeqColor_point(), 15, true);
Ctx_indxBar(context, left, 18, (full * (a / top)), 28, rt.color.tertiary);
Ctx_indxBar(context, left, 58, (full * (b / top)), 28, SeqColor_point());
Ctx_seqLabel(context, rt.text("Wer liegt an welchem Tag vorn?", "Who is ahead on which day?"), rt.point(12, 110), rt.unit.leading, undefined, 12, true);
let step = ((size.width - 24) / 30);
$L1: for (const k of rt.iter(new rt.Range(1, 30, true))) {

let rect = rt.rect(((12 + (step * (k - 1))) + 1), 122, (step - 2), 20);
let color = ((k > n) ? rt.alpha(rt.color.tertiary, 0.18) : ((IndxOffersVisual_double(self, k) > IndxOffersVisual_cube(self, k)) ? SeqColor_point() : rt.color.tertiary));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, 3), color);
if ((k === n)) {
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), rt.rects.inset(rect, (-1.5), (-3)), 4), SeqColor_marker(), 2.5);
}
if (((k === 1) || ((k % 10) === 0))) {
Ctx_seqLabel(context, ("" + rt.int(k)), rt.point(((r) => r.x + r.width / 2)(rect), 157));
}
}
}));
let $__builder2 = SeqSlider(rt.text("Tag", "Day"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "day"), new rt.Range(1, 30, true));
let $__builder3 = IndxOffersVisual_status(self, n, a, b);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", (n >= 20), ((_u, now) => now));
return $__builder0$2;
}
export function IndxOffersVisual_status(self, n, a, b) {
if ((n < 20)) {
let ratio = (a / b);
let digits = ((ratio < 10) ? 1 : 0);
return SeqStatus(SeqStatus_Mood.neutral, ((ratio < 1.95) ? rt.text(("" + ("A liegt noch vorn, aber der Vorsprung schmilzt: nur noch das ") + rt.seqNumber(ratio, 1) + ("-Fache.")), ("" + ("A is still ahead, but the lead is melting: only ") + rt.seqNumber(ratio, 1) + (" times as much."))) : rt.text(("" + ("A zahlt heute etwa das ") + rt.seqNumber(ratio, digits) + ("-Fache von B. Bleibt das so?")), ("" + ("Today A pays about ") + rt.seqNumber(ratio, digits) + (" times as much as B. Will it stay that way?")))));
}
return ((n < 24) ? SeqStatus(SeqStatus_Mood.good, rt.text("Jetzt liegt B vorn. Kommt A noch einmal zurück?", "Now B is ahead. Will A ever come back?")) : SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("B zahlt schon das ") + rt.seqNumber((b / a), 0) + ("-Fache. Aber dreißig Tage sind noch kein Beweis für alle.")), ("" + ("B already pays ") + rt.seqNumber((b / a), 0) + (" times as much. But thirty days are no proof for all days.")))));
}
export const IndxStartVisual = rt.struct("IndxStartVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "start", w: 'State', d: () => 1.0 }], { body: (self) => IndxStartVisual_body(self) });
export const IndxStartVisual_last = rt.lazy(() => 12);
export const IndxStartVisual_Claim = rt.struct("IndxStartVisual_Claim", 'plain', [{ n: "title" }, { n: "left" }, { n: "right" }, { n: "values" }, { n: "stepFrom" }, { n: "first" }]);
export const IndxStartVisual_claims = rt.lazy(() => [IndxStartVisual_Claim("\\(2^n > n^2\\)", "2ⁿ", "n²", (($0) => [indxPower(2, $0), ($0 * $0)]), 3, 5), IndxStartVisual_Claim("\\(2^n > n^3\\)", "2ⁿ", "n³", (($0$2) => [indxPower(2, $0$2), (($0$2 * $0$2) * $0$2)]), 4, 10), IndxStartVisual_Claim("\\(n! > 3^n\\)", "n!", "3ⁿ", (($0$3) => [indxFactorial($0$3), indxPower(3, $0$3)]), 2, 7)]);
export function IndxStartVisual_holds(self, claim, n) {
let pair = claim.values(n);
return (pair[0] > pair[1]);
}
export function IndxStartVisual_trueCases(self, claim) {
return rt.seq.joined(rt.seq.map(rt.seq.filter(new rt.Range(1, IndxStartVisual_last(), true), (($0) => IndxStartVisual_holds(self, claim, $0))), ((value) => rt.int(value))), ", ");
}
export function IndxStartVisual_body(self) {
let claim = rt.seq.at(IndxStartVisual_claims(), self.choice);
let n0 = Math.trunc(self.start);
let pair = claim.values(n0);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(IndxStartVisual_claims(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(168, rt.text(("" + ("Fälle 1 bis 12. Die Aussage stimmt für ") + IndxStartVisual_trueCases(self, claim) + (". Pfeile gibt es ab ") + rt.int(claim.stepFrom) + "."), ("" + ("Cases 1 to 12. The claim is true for ") + IndxStartVisual_trueCases(self, claim) + (". There are arrows from ") + rt.int(claim.stepFrom) + (" on."))), ((context, size) => {
let column = ((size.width - 16) / 6);
$L2: for (const n of rt.iter(new rt.Range(1, IndxStartVisual_last(), true))) {

let x = (8 + (column * (((n - 1) % 6) + 0.4)));
let y = ((n <= 6) ? 46 : 122);
let isIncluded = (n >= n0);
let color = (IndxStartVisual_holds(self, claim, n) ? SeqColor_good() : SeqColor_bad());
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((x - 15), (y - 15), 30, 30)), rt.alpha(color, (isIncluded ? 1 : 0.3)));
Ctx_seqLabel(context, ("" + rt.int(n)), rt.point(x, y), undefined, (isIncluded ? rt.color.white : rt.color.ink), 14, true);
if ((n === n0)) {
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((x - 20), (y - 20), 40, 40)), SeqColor_marker(), 3.5);
Ctx_seqLabel(context, rt.text("Start", "Start"), rt.point(x, (y - 31)), undefined, rt.color.ink, 12, true);
}
if ((n >= claim.stepFrom)) {
Ctx_indxArrow(context, rt.point((x + 22), y), rt.point(((x + column) - 21), y), rt.alpha(SeqColor_point(), (isIncluded ? 1 : 0.4)));
} else {
Ctx_seqLabel(context, "?", rt.point((x + (column / 2)), y), undefined, (isIncluded ? SeqColor_bad() : rt.color.tertiary), 15, true);
}
}
}));
let $__builder2 = IndxPair([(claim.left + rt.text(" beim Start", " at the start")), indxInt(pair[0]), SeqColor_point()], [(claim.right + rt.text(" beim Start", " at the start")), indxInt(pair[1]), rt.color.tertiary]);
let $__builder3 = SeqSlider(rt.text("Start", "Start"), ("" + ("n₀ = ") + rt.int(n0)), rt.binding(self, "start"), new rt.Range(1, IndxStartVisual_last(), true));
let $__builder4 = IndxStartVisual_status(self, claim, n0, pair);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), self.choice, undefined, (() => self.start = 1)), "success", (n0 === claim.first), ((_u, now) => now)), "selection", n0);
return $__builder0$2;
}
export function IndxStartVisual_status(self, claim, n0, pair) {
if ((pair[0] <= pair[1])) {
return SeqStatus(SeqStatus_Mood.bad, (rt.text(("" + indxInt(pair[0]) + (" > ") + indxInt(pair[1]) + (" ist falsch. Hier darfst du nicht beginnen")), ("" + indxInt(pair[0]) + (" > ") + indxInt(pair[1]) + (" is false. You cannot start here"))) + ((n0 >= claim.stepFrom) ? rt.text(", auch wenn der Schritt schon klappt.", ", even though the step already works.") : ".")));
}
if ((n0 < claim.stepFrom)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Der Anfang stimmt, aber der Pfeil von ") + rt.int(n0) + (" zu ") + rt.int((n0 + 1)) + (" fehlt. Die Kette reißt sofort.")), ("" + ("The start is true, but the arrow from ") + rt.int(n0) + (" to ") + rt.int((n0 + 1)) + (" is missing. The chain breaks at once."))));
}
return ((n0 === claim.first) ? SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Gefunden: Der Anfang stimmt, und ab hier fehlt kein Pfeil. Damit ist alles ab ") + rt.int(n0) + (" bewiesen.")), ("" + ("Found it: the start is true and no arrow is missing from here on. Everything from ") + rt.int(n0) + (" on is proved.")))) : SeqStatus(SeqStatus_Mood.good, rt.text("Das ist erlaubt, aber du verschenkst Fälle. Geht es auch früher?", "This is allowed, but you give cases away. Can you start earlier?")));
}
export const IndxBridgeVisual = rt.struct("IndxBridgeVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "size", w: 'State', d: () => 5.0 }], { body: (self) => IndxBridgeVisual_body(self) });
export const IndxBridgeVisual_titles = rt.lazy(() => ["\\(n^2 + n\\)", "\\(n^2 + 2n\\)", "\\(n^2 + 5n\\)", "\\(3n^2\\)"]);
export const IndxBridgeVisual_names = rt.lazy(() => ["n² + n", "n² + 2n", "n² + 5n", "3n²"]);
export function IndxBridgeVisual_candidate(self, n) {
return rt.seq.at([((n * n) + n), ((n * n) + (2 * n)), ((n * n) + (5 * n)), ((3 * n) * n)], self.choice);
}
export function IndxBridgeVisual_body(self) {
let n = Math.trunc(self.size);
let have = ((2 * n) * n); let goal = ((n + 1) * (n + 1)); let value = IndxBridgeVisual_candidate(self, n);
let fits = ((value <= have) && (value >= goal));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(IndxBridgeVisual_titles(), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(174, rt.text(("" + ("Du hast ") + rt.int(have) + (", Zwischenstation ") + rt.int(value) + (", Ziel ") + rt.int(goal)), ("" + ("You have ") + rt.int(have) + (", stopover ") + rt.int(value) + (", goal ") + rt.int(goal))), ((context, area) => {
let left = 14;
let unit = ((area.width - 28) / ((3 * n) * n));
let low = (left + (unit * goal)); let high = (left + (unit * have));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(low, 0, (high - low), area.height)), rt.alpha(SeqColor_good(), 0.16));
Ctx_seqLine(context, rt.point(low, 0), rt.point(low, area.height), SeqColor_good(), undefined, true);
Ctx_seqLine(context, rt.point(high, 0), rt.point(high, area.height), SeqColor_point(), undefined, true);
let rows = [[rt.text(("" + ("Du hast 2n² = ") + rt.int(have)), ("" + ("You have 2n² = ") + rt.int(have))), have, SeqColor_point()], [(rt.seq.at(IndxBridgeVisual_names(), self.choice) + ("" + (" = ") + rt.int(value))), value, (fits ? SeqColor_marker() : SeqColor_bad())], [rt.text(("" + ("Ziel (n+1)² = ") + rt.int(goal)), ("" + ("Goal (n+1)² = ") + rt.int(goal))), goal, SeqColor_good()]];
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(rows))) {
if (!(true)) continue; let index = $i1[0]; let row = $i1[1];
let y = (14 + (54 * index));
Ctx_indxBar(context, left, y, (unit * row[1]), 38, row[2]);
Ctx_seqLabel(context, row[0], rt.point((left + 8), (y + 19)), rt.unit.leading, (((index === 1) && fits) ? rt.color.navy : rt.color.white), 13, true);
}
}));
let $__builder2 = SeqSlider("n", ("" + ("n = ") + rt.int(n)), rt.binding(self, "size"), new rt.Range(5, 12, true));
let $__builder3 = IndxBridgeVisual_status(self, value, have, goal);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", fits, ((_u, now) => now));
return $__builder0$2;
}
export function IndxBridgeVisual_status(self, value, have, goal) {
if ((value > have)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Größer als das, was du hast. Aus ") + rt.int(have) + (" folgt nicht ") + rt.int(value) + "."), ("" + ("Larger than what you have. ") + rt.int(value) + (" does not follow from ") + rt.int(have) + ".")));
}
if ((value < goal)) {
return SeqStatus(SeqStatus_Mood.bad, (((goal - value) === 1) ? rt.text("Es fehlt genau 1, und zwar für jedes n. Du hast ein kleines Stück zu viel weggelassen.", "Exactly 1 is missing, and that for every n. You dropped a little too much.") : rt.text(("" + ("Zu viel weggelassen: ") + rt.int(value) + (" liegt um ") + rt.int((goal - value)) + (" unter dem Ziel. Von hier kommst du nicht mehr hinauf.")), ("" + ("You dropped too much: ") + rt.int(value) + (" is ") + rt.int((goal - value)) + (" below the goal. From here you cannot get back up.")))));
}
return SeqStatus(SeqStatus_Mood.good, ((value === have) ? rt.text("Passt, gerade noch: Bei n = 5 ist 5n = n². Prüfe auch größere n.", "It fits, just about: for n = 5 we have 5n = n². Check larger n too.") : rt.text(("" + ("Passt: ") + rt.int(have) + (" ≥ ") + rt.int(value) + (" ≥ ") + rt.int(goal) + (". Mit jedem größeren n wird der Streifen breiter.")), ("" + ("It fits: ") + rt.int(have) + (" ≥ ") + rt.int(value) + (" ≥ ") + rt.int(goal) + (". The strip gets wider as n grows.")))));
}
export const IndxBernoulliVisual = rt.struct("IndxBernoulliVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "x", w: 'State', d: () => 0.0 }], { body: (self) => IndxBernoulliVisual_body(self) });
export const IndxBernoulliVisual_exponents = rt.lazy(() => [2, 3, 5]);
export function IndxBernoulliVisual_body(self) {
let n = rt.seq.at(IndxBernoulliVisual_exponents(), self.choice);
let curve = Math.pow((1 + self.x), n); let line = (1 + (n * self.x));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(IndxBernoulliVisual_exponents(), (($0) => ("" + ("\\(n = ") + rt.int($0) + ("\\)")))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Kurve (1+x) hoch ") + rt.int(n) + (" und Gerade 1 plus ") + rt.int(n) + "x"), ("" + ("Curve (1+x) to the ") + rt.int(n) + (" and line 1 plus ") + rt.int(n) + "x")), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.7), 1.5, true), new rt.Range((-18), 10, true), size);
Ctx_seqAxes(context, scale, [(-3), (-2), (-1), 0, 1], [(-15), (-10), (-5), 0, 5], 0);
let edge = SeqScale_x_2(scale, (-1));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (edge - scale.left), (size.height - 20))), rt.alpha(SeqColor_bad(), 0.10));
Ctx_seqLine(context, rt.point(edge, 0), rt.point(edge, (size.height - 20)), SeqColor_bad(), 1.5, true);
Ctx_seqLabel(context, rt.text("1 + x negativ", "1 + x negative"), rt.point((edge - 8), 14), rt.unit.trailing, SeqColor_bad(), 12, true);
let clipped = context;
(clipped = rt.ctx.clip(clipped, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (size.width - scale.left), (size.height - 20)))));
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(rt.seq.stride((-3.7), 1.5, 0.04, true), (($0$2) => SeqScale_point(scale, $0$2, Math.max((-60), Math.min(60, Math.pow((1 + $0$2), n))))))));
Ctx_seqLine(clipped, SeqScale_point(scale, (-3.7), (1 - (3.7 * n))), SeqScale_point(scale, 1.5, (1 + (1.5 * n))), rt.color.secondary, 2.5);
rt.ctx.stroke(clipped, path, SeqColor_point(), 3);
Ctx_seqLine(clipped, SeqScale_point(scale, self.x, curve), SeqScale_point(scale, self.x, line), SeqColor_marker(), 4);
Ctx_seqDot(clipped, SeqScale_point(scale, self.x, line), rt.color.secondary, 5);
Ctx_seqDot(clipped, SeqScale_point(scale, self.x, curve), ((curve >= (line - 1e-9)) ? SeqColor_point() : SeqColor_bad()), 6);
}));
let $__builder2 = IndxPair(["(1 + x)ⁿ", rt.seqNumber(curve, 2), SeqColor_point()], ["1 + n·x", rt.seqNumber(line, 2), rt.color.secondary]);
let $__builder3 = SeqSlider("x", ("x = " + rt.seqNumber(self.x, 1)), rt.binding(self, "x"), new rt.Range((-3.5), 1.4, true), 0.1);
let $__builder4 = IndxBernoulliVisual_status(self, n, curve, line);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export function IndxBernoulliVisual_status(self, n, curve, line) {
if ((Math.abs(self.x) < 0.05)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Bei x = 0 berühren sich beide. Schiebe x nach links: Wo liegt die Kurve zum ersten Mal unter der Geraden?", "At x = 0 they touch. Move x to the left: where does the curve first lie below the line?"));
}
if ((curve < (line - 1e-9))) {
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Hier ist die Ungleichung falsch: ") + rt.seqNumber(curve, 2) + (" ist kleiner als ") + rt.seqNumber(line, 2) + "."), ("" + ("Here the inequality is false: ") + rt.seqNumber(curve, 2) + (" is less than ") + rt.seqNumber(line, 2) + ".")));
}
if ((self.x < (-1.05))) {
return SeqStatus(SeqStatus_Mood.neutral, ((n === 2) ? rt.text("Für n = 2 stimmt es sogar hier noch. Der Satz verspricht für x < −1 aber nichts. Probiere n = 3.", "For n = 2 it even holds here. But the theorem promises nothing for x < −1. Try n = 3.") : rt.text("Hier stimmt es noch, aber der Satz verspricht für x < −1 nichts mehr. Geh weiter nach links.", "It still holds here, but for x < −1 the theorem no longer promises anything. Keep going left.")));
}
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Die Kurve liegt über der Geraden, wie der Satz es verspricht. Der gelbe Abstand ist ") + rt.seqNumber((curve - line), 2) + "."), ("" + ("The curve lies above the line, just as the theorem promises. The yellow gap is ") + rt.seqNumber((curve - line), 2) + ".")));
}
export const IndxPizzaVisual = rt.struct("IndxPizzaVisual", 'view', [{ n: "toppings", w: 'State', d: () => 0 }], { body: (self) => IndxPizzaVisual_body(self) });
export function IndxPizzaVisual_names(self) {
return rt.seq.map(rt.seq.enumerated(["Ananas", "Oliven", "Salami", "Mais"]), (($0) => rt.text($0[1], rt.seq.at(["Pineapple", "Olives", "Salami", "Corn"], $0[0]))));
}
export const IndxPizzaVisual_marks = rt.lazy(() => [rt.point((-0.42), (-0.42)), rt.point(0.42, (-0.42)), rt.point((-0.42), 0.42), rt.point(0.42, 0.42)]);
export function IndxPizzaVisual_pizza(self, context, center, radius, choice, isNew) {
let rect = rt.rect((center.x - radius), (center.y - radius), (2 * radius), (2 * radius));
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rect), (isNew ? rt.alpha(SeqColor_marker(), 0.35) : rt.alpha(SeqColor_point(), 0.14)));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rect), (isNew ? SeqColor_marker() : rt.alpha(SeqColor_point(), 0.6)), 2);
$L1: for (const k of rt.iter(new rt.Range(0, 4, false))) {
 if (!(((choice & (1 << k)) !== 0))) continue;
let spot = rt.point((center.x + (radius * rt.seq.at(IndxPizzaVisual_marks(), k).x)), (center.y + (radius * rt.seq.at(IndxPizzaVisual_marks(), k).y)));
Ctx_seqLabel(context, rt.seq.prefix(rt.seq.at(IndxPizzaVisual_names(self), k), 1), spot, undefined, rt.color.ink, (radius * 0.62), true);
}
}
export function IndxPizzaVisual_body(self) {
let half = ((self.toppings === 0) ? 1 : indxPower(2, (self.toppings - 1)));
let total = indxPower(2, self.toppings);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(176, rt.text(("" + ("Beläge: ") + rt.int(self.toppings) + (", verschiedene Pizzen: ") + rt.int(total)), ("" + ("Toppings: ") + rt.int(self.toppings) + (", different pizzas: ") + rt.int(total))), ((context, size) => {
let column = ((size.width - 16) / Math.max(half, 2));
let radius = Math.min(26, ((column / 2) - 2));
let shift = ((half === 1) ? (column / 2) : 0);
if ((self.toppings === 0)) {
Ctx_seqLabel(context, rt.text("Noch kein Belag im Angebot", "No toppings on offer yet"), rt.point(12, 16), rt.unit.leading, undefined, 12, true);
IndxPizzaVisual_pizza(self, context, rt.point((size.width / 2), 92), 26, 0, false);
} else {
Ctx_seqLabel(context, ((rt.text("ohne ", "without ") + rt.seq.at(IndxPizzaVisual_names(self), (self.toppings - 1))) + rt.text(" (die alten)", " (the old ones)")), rt.point(12, 16), rt.unit.leading, undefined, 12, true);
Ctx_seqLabel(context, ((rt.text("mit ", "with ") + rt.seq.at(IndxPizzaVisual_names(self), (self.toppings - 1))) + rt.text(" (die neuen)", " (the new ones)")), rt.point(12, 100), rt.unit.leading, undefined, 12, true);
$L1: for (const k of rt.iter(new rt.Range(0, half, false))) {

let x = ((8 + (column * (k + 0.5))) + shift);
IndxPizzaVisual_pizza(self, context, rt.point(x, 54), radius, k, false);
IndxPizzaVisual_pizza(self, context, rt.point(x, 138), radius, (k + half), true);
}
}
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label(((self.toppings === 0) ? "1" : ("" + rt.int(half) + (" + ") + rt.int(half) + (" = ") + rt.int(total)))), rt.appFont(24, "display")), rt.color.ink);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Beläge: n = ") + rt.int(self.toppings)), ("" + ("Toppings: n = ") + rt.int(self.toppings)))), rt.appFont(14, "semibold")), rt.color.secondary);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(((self.toppings < 4) ? (rt.text("Neuer Belag: ", "New topping: ") + rt.seq.at(IndxPizzaVisual_names(self), self.toppings)) : rt.text("Speisekarte voll", "Menu is full")), ((self.toppings < 4) ? "plus" : null), (self.toppings < 4), (() => (self.toppings = (self.toppings + 1))));
let $__builder1$3 = null;
if ((self.toppings > 0)) {
let $__builder2$2 = SeqResetButton((() => self.toppings = 0));
let $__builder3 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder3$2 = SeqStatus(((self.toppings === 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), IndxPizzaVisual_status(self, half, total));
return rt.v.block($__builder0, $__builder1$2, $__builder2$3, $__builder3$2);
})), "light", self.toppings);
return $__builder0$4;
}
export function IndxPizzaVisual_status(self, half, total) {
$W2: { const $s1 = self.toppings;
if (rt.eq(0, $s1)) {
return rt.text("Ohne Beläge gibt es genau eine Pizza, die leere. Was passiert mit dem ersten Belag?", "Without toppings there is exactly one pizza, the plain one. What does the first topping change?");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Eine alte und eine neue. Nimm den nächsten Belag dazu.", "One old and one new. Add the next topping.");
break $W2; }
if (rt.eq(4, $s1)) {
return rt.text("16 Pizzen. Mit einem fünften Belag stünden alle 16 oben und noch einmal 16 unten.", "16 pizzas. With a fifth topping all 16 would be on top and another 16 below.");
break $W2; }
{
return rt.text(("" + ("Unter jeder alten Pizza liegt ihre Partnerin mit dem neuen Belag. Also doppelt so viele: ") + rt.int(total) + "."), ("" + ("Below each old pizza lies its partner with the new topping. So twice as many: ") + rt.int(total) + "."));
break $W2; }
}
}
export const IndxTilingVisual = rt.struct("IndxTilingVisual", 'view', [{ n: "choice", w: 'State', d: () => 2 }, { n: "hole", w: 'State', d: () => [5, 2] }, { n: "level", w: 'State', d: () => 0 }], { body: (self) => IndxTilingVisual_body(self) });
export const IndxTilingVisual_Tile = rt.struct("IndxTilingVisual_Tile", 'plain', [{ n: "cells" }, { n: "depth" }]);
export function IndxTilingVisual_tiles(self, x, y, size, hx, hy, depth) {
if (!((size > 1))) {
return [];
}
let half = Math.trunc(size / 2);
let cells = [];
let rest = [];
$L1: for (const q of rt.iter(new rt.Range(0, 4, false))) {

let qx = (x + ((q % 2) * half)); let qy = (y + (Math.trunc(q / 2) * half));
if ((hx >= qx) && (hx < (qx + half)) && (hy >= qy) && (hy < (qy + half))) {
(rest = rt.seq.concat(rest, IndxTilingVisual_tiles(self, qx, qy, half, hx, hy, (depth + 1))));
} else {
let cx = (((q % 2) === 0) ? ((qx + half) - 1) : qx);
let cy = ((Math.trunc(q / 2) === 0) ? ((qy + half) - 1) : qy);
(cells = rt.seq.append(cells, [cx, cy]));
(rest = rt.seq.concat(rest, IndxTilingVisual_tiles(self, qx, qy, half, cx, cy, (depth + 1))));
}
}
return rt.seq.concat([IndxTilingVisual_Tile(cells, depth)], rest);
}
export function IndxTilingVisual_moveHole(self, step, count) {
let fields = (count * count);
let next = (((((self.hole[1] * count) + self.hole[0]) + step) + fields) % fields);
self.hole = [(next % count), Math.trunc(next / count)];
self.level = 0;
}
export function IndxTilingVisual_outline(self, tile, cell) {
let path = rt.paths.empty();
$L2: for (const $i1 of rt.iter(tile.cells)) {
if (!(true)) continue; let x = $i1[0]; let y = $i1[1];
(path = rt.paths.rect(path, rt.rect(((x * cell) + 1), ((y * cell) + 1), (cell - 2), (cell - 2))));
$L4: for (const $i3 of rt.iter(tile.cells)) {
if (!(true)) continue; let u = $i3[0]; let v = $i3[1];
if (((u === (x + 1)) && (v === y))) {
(path = rt.paths.rect(path, rt.rect((((x + 1) * cell) - 2), ((y * cell) + 1), 4, (cell - 2))));
}
if (((u === x) && (v === (y + 1)))) {
(path = rt.paths.rect(path, rt.rect(((x * cell) + 1), (((y + 1) * cell) - 2), (cell - 2), 4)));
}
}
}
return path;
}
export function IndxTilingVisual_body(self) {
let n = (self.choice + 1);
let count = indxPower(2, n);
let all = IndxTilingVisual_tiles(self, 0, 0, count, self.hole[0], self.hole[1], 1);
let placed = rt.seq.count(rt.seq.filter(all, (($0) => ($0.depth <= self.level))));
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["2 × 2", "4 × 4", "8 × 8", "16 × 16"], ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.hole = rt.seq.at([[1, 0], [0, 2], [5, 2], [11, 6]], $0$2);
self.level = 0;
}) }));
let $__builder1 = rt.v.frame(rt.v.geometry(((geo) => {
let side = Math.min(geo.size.width, geo.size.height);
let cell = (side / count);
let $__builder0$2 = rt.v.a11yAction(rt.v.a11yAdjust(rt.v.a11yHint(rt.v.a11yValue(rt.v.a11yLabel(rt.v.a11yChildren(rt.v.flex(rt.v.tapAt(rt.v.clip(rt.v.frame(rt.v.canvas(undefined, undefined, undefined, ((context, _u) => {
$L1: for (const y of rt.iter(new rt.Range(0, count, false))) {

$L2: for (const x of rt.iter(new rt.Range(0, count, false))) {

let rect = rt.rect((x * cell), (y * cell), cell, cell);
rt.ctx.fill(context.v, rt.paths.rect(rt.paths.empty(), rect), rt.alpha(rt.color.tertiary, ((((x + y) % 2) === 0) ? 0.16 : 0.28)));
}
}
$L3: for (const tile of rt.iter(all)) {
 if (!((tile.depth <= self.level))) continue;
let color = ((tile.depth === self.level) ? SeqColor_marker() : rt.alpha(SeqColor_point(), (((tile.depth % 2) === 0) ? 0.55 : 0.85)));
rt.ctx.fill(context.v, IndxTilingVisual_outline(self, tile, cell), color);
}
if ((self.level < n)) {
let parts = indxPower(2, self.level);
$L4: for (const k of rt.iter(new rt.Range(0, parts, true))) {

let at = ((side * k) / parts);
Ctx_seqLine(context.v, rt.point(at, 0), rt.point(at, side), rt.alpha(rt.color.ink, 0.7), 2);
Ctx_seqLine(context.v, rt.point(0, at), rt.point(side, at), rt.alpha(rt.color.ink, 0.7), 2);
}
}
let gap = rt.rect((self.hole[0] * cell), (self.hole[1] * cell), cell, cell);
rt.ctx.fill(context.v, rt.paths.rect(rt.paths.empty(), gap), rt.color.black);
rt.ctx.stroke(context.v, rt.paths.rect(rt.paths.empty(), rt.rects.inset(gap, 1, 1)), rt.color.ink, 1.5);
})), side, side), rt.v.rounded(8)), undefined, undefined, ((point) => {
self.hole = [Math.min((count - 1), Math.max(0, Math.trunc((point.x / cell)))), Math.min((count - 1), Math.max(0, Math.trunc((point.y / cell))))];
self.level = 0;
})), undefined, undefined, Infinity)), rt.text(("" + ("Brett mit ") + rt.int(count) + (" mal ") + rt.int(count) + (" Feldern")), ("" + ("Board with ") + rt.int(count) + (" by ") + rt.int(count) + (" squares")))), rt.text(("" + ("Loch in Zeile ") + rt.int((self.hole[1] + 1)) + (", Spalte ") + rt.int((self.hole[0] + 1)) + (". Gelegte Steine: ") + rt.int(placed)), ("" + ("Hole in row ") + rt.int((self.hole[1] + 1)) + (", column ") + rt.int((self.hole[0] + 1)) + (". Tiles placed: ") + rt.int(placed)))), rt.text("Nach oben oder unten wischen versetzt das Loch um ein Feld. Doppeltippen versetzt es eine Zeile tiefer.", "Swipe up or down to move the hole by one square. Double-tap to move it down one row.")), ((direction) => {
$W6: { const $s5 = direction;
if (rt.is($s5, "increment")) {
IndxTilingVisual_moveHole(self, 1, count);
break $W6; }
if (rt.is($s5, "decrement")) {
IndxTilingVisual_moveHole(self, (-1), count);
break $W6; }
{
break $W6;
break $W6; }
}
})), undefined, (() => IndxTilingVisual_moveHole(self, count, count)));
return $__builder0$2;
})), undefined, 288);
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(((self.level === 0) ? rt.text("Ersten Stein legen", "Place the first tile") : rt.text("Weiter zerlegen", "Split further")), "square.grid.2x2.fill", (self.level < n), (() => (self.level = (self.level + 1))));
let $__builder1$2 = null;
if ((self.level > 0)) {
let $__builder2 = SeqResetButton((() => self.level = 0));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$2);
}));
let $__builder3$2 = IndxTilingVisual_status(self, n, count, rt.seq.count(all), placed);
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2);
})), "light", self.level);
return $__builder0$4;
}
export function IndxTilingVisual_status(self, n, count, total, placed) {
if ((self.level === 0)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Das schwarze Feld fehlt. Tippe auf ein anderes, wenn du es verschieben willst.", "The black square is missing. Tap another one if you want to move it."));
}
if ((self.level === n)) {
return SeqStatus(SeqStatus_Mood.good, ((total === 1) ? rt.text("Fertig: Dieses Brett ist selbst ein L-Stein. Das ist der Anfang der Induktion.", "Done: this board is itself an L-tile. This is the base case.") : rt.text(("" + ("Fertig: ") + rt.int(total) + (" Steine bedecken ") + rt.int(((count * count) - 1)) + (" Felder. Verschiebe das Loch und versuche es noch einmal.")), ("" + ("Done: ") + rt.int(total) + (" tiles cover ") + rt.int(((count * count) - 1)) + (" squares. Move the hole and try again.")))));
}
return SeqStatus(SeqStatus_Mood.neutral, ((self.level === 1) ? rt.text("Der gelbe Stein ragt in die drei Viertel ohne Loch. Jetzt fehlt jedem Viertel genau ein Feld.", "The yellow tile reaches into the three quarters without a hole. Now each quarter is missing exactly one square.") : rt.text(("" + ("In jedem kleineren Brett passiert dasselbe. Bisher liegen ") + rt.int(placed) + (" Steine.")), ("" + ("The same happens in every smaller board. ") + rt.int(placed) + (" tiles so far.")))));
}
export const IndxBoundVisual = rt.struct("IndxBoundVisual", 'view', [{ n: "bound", w: 'State', d: () => 2.0 }], { body: (self) => IndxBoundVisual_body(self) });
export const IndxBoundVisual_terms = rt.lazy(() => rt.seq.map(new rt.Range(0, 9, false), (($0) => (3 - (2 * Math.pow((1.0 / 3), $0))))));
export function IndxBoundVisual_body(self) {
let image = ((self.bound + 6) / 3);
let works = (image <= (self.bound + 1e-9));
let tint = (works ? SeqColor_good() : SeqColor_bad());
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Folge mit Schranke ") + rt.seqNumber(self.bound, 1) + ("; die Regel macht daraus ") + rt.seqNumber(image, 2)), ("" + ("Sequence with bound ") + rt.seqNumber(self.bound, 1) + ("; the rule turns it into ") + rt.seqNumber(image, 2))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.4, 9.6, true), new rt.Range(0.5, 5.3, true), size);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(1, 9, true))], [1, 2, 3, 4, 5], 0);
let y = SeqScale_y_2(scale, self.bound); let target = SeqScale_y_2(scale, image);
Ctx_seqLine(context, rt.point(scale.left, target), rt.point((size.width - 6), target), SeqColor_good(), 2, true);
Ctx_seqLine(context, rt.point(scale.left, y), rt.point((size.width - 6), y), SeqColor_marker(), 4);
Ctx_seqLabel(context, "S", rt.point((scale.left + 12), (works ? (y - 12) : (y + 12))), undefined, rt.color.ink, 14, true);
let x = SeqScale_x_2(scale, 8.5);
if ((Math.abs((y - target)) > 9)) {
let tip = (target + ((target > y) ? (-2) : 2)); let wing = ((target > y) ? (-7) : 7);
Ctx_seqLine(context, rt.point(x, y), rt.point(x, tip), tint, 3);
Ctx_seqLine(context, rt.point((x - 5), (tip + wing)), rt.point(x, tip), tint, 3);
Ctx_seqLine(context, rt.point((x + 5), (tip + wing)), rt.point(x, tip), tint, 3);
}
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(IndxBoundVisual_terms()))) {
if (!(true)) continue; let index = $i1[0]; let value = $i1[1];
Ctx_seqDot(context, SeqScale_point(scale, (index + 1), value), ((value > (self.bound + 1e-9)) ? SeqColor_bad() : SeqColor_point()), 5);
}
}));
let $__builder1 = IndxPair([rt.text("Schranke S", "Bound S"), rt.seqNumber(self.bound, 1, true), SeqColor_marker()], [rt.text("Regel ergibt", "Rule gives"), rt.seqNumber(image, 2, true), SeqColor_good()]);
let $__builder2 = SeqSlider(rt.text("Schranke S", "Bound S"), ("S = " + rt.seqNumber(self.bound, 1, true)), rt.binding(self, "bound"), new rt.Range(1, 5, true), 0.1);
let $__builder3;
if (works) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, ((self.bound < 3.05) ? rt.text("Genau hier kippt es: Aus 3 macht die Regel wieder 3. Kleiner geht es nicht.", "This is the tipping point: the rule turns 3 into 3 again. You cannot go lower.") : rt.text(("" + ("Der Schritt gelingt, denn ") + rt.seqNumber(image, 2) + (" ist höchstens ") + rt.seqNumber(self.bound, 1) + (". Geht es auch mit einem kleineren S?")), ("" + ("The step works, because ") + rt.seqNumber(image, 2) + (" is at most ") + rt.seqNumber(self.bound, 1) + (". Does a smaller S work too?")))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Der Schritt scheitert: Aus höchstens ") + rt.seqNumber(self.bound, 1) + (" folgt nur höchstens ") + rt.seqNumber(image, 2) + (", und das ist mehr als S.")), ("" + ("The step fails: from at most ") + rt.seqNumber(self.bound, 1) + (" you only get at most ") + rt.seqNumber(image, 2) + (", which is more than S."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", works, ((_u, now) => now));
return $__builder0$2;
}
export const IndxStampsVisual = rt.struct("IndxStampsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "amount", w: 'State', d: () => 4.0 }], { body: (self) => IndxStampsVisual_body(self) });
export const IndxStampsVisual_sets = rt.lazy(() => [[3, 5], [4, 7], [4, 6]]);
export const IndxStampsVisual_last = rt.lazy(() => 30);
export function IndxStampsVisual_split(self, n) {
const $t1 = rt.seq.at(IndxStampsVisual_sets(), self.choice); let small = $t1[0]; let large = $t1[1];
return rt.opt(rt.seq.firstWhere(rt.seq.stride(Math.trunc(n / large), 0, (-1), true), (($0) => (((n - ($0 * large)) % small) === 0))), (($0$2) => [Math.trunc((n - ($0$2 * large)) / small), $0$2]));
}
export function IndxStampsVisual_runStart(self) {
let small = rt.seq.at(IndxStampsVisual_sets(), self.choice)[0];
return rt.seq.firstWhere(new rt.Range(1, IndxStampsVisual_last(), true), ((start) => rt.seq.every(new rt.Range(start, (start + small), false), (($0) => !rt.eq(IndxStampsVisual_split(self, $0), null)))));
}
export function IndxStampsVisual_possible(self, n) {
let amounts = rt.seq.filter(new rt.Range(1, n, true), (($0) => !rt.eq(IndxStampsVisual_split(self, $0), null)));
return (rt.seq.isEmpty(amounts) ? rt.text("noch keine", "none yet") : rt.seq.joined(rt.seq.map(amounts, ((value) => rt.int(value))), ", "));
}
export function IndxStampsVisual_body(self) {
const $t1 = rt.seq.at(IndxStampsVisual_sets(), self.choice); let small = $t1[0]; let large = $t1[1];
let n = Math.trunc(self.amount);
let run = IndxStampsVisual_runStart(self);
let $__builder0$4 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(IndxStampsVisual_sets(), (($0) => rt.text(("" + rt.int($0[0]) + (" und ") + rt.int($0[1]) + (" Cent")), ("" + rt.int($0[0]) + (" and ") + rt.int($0[1]) + (" cents"))))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(134, (rt.text(("" + ("Beträge bis ") + rt.int(n) + (" Cent, möglich sind: ")), ("" + ("Amounts up to ") + rt.int(n) + (" cents, possible are: "))) + IndxStampsVisual_possible(self, n)), ((context, size) => {
let column = ((size.width - 16) / 10);
$L2: for (const k of rt.iter(new rt.Range(1, IndxStampsVisual_last(), true))) {

let rect = rt.rect(((8 + (column * ((k - 1) % 10))) + 2), (10 + (40 * Math.trunc((k - 1) / 10))), (column - 4), 32);
let isPossible = !rt.eq(IndxStampsVisual_split(self, k), null);
let isRun = (rt.opt(run, (($0$2) => ((k >= $0$2) && (k < ($0$2 + small))))) ?? false);
let isVisited = (k <= n);
let color = ((!isVisited) ? rt.alpha(rt.color.tertiary, 0.15) : (isPossible ? rt.alpha(SeqColor_good(), (isRun ? 1 : 0.5)) : rt.alpha(rt.color.tertiary, 0.5)));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, 7), color);
Ctx_seqLabel(context, ("" + rt.int(k)), rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, ((isVisited && isRun) ? rt.color.white : rt.color.ink), 14, true);
if ((k === n)) {
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), rt.rects.inset(rect, (-1.5), (-1.5)), 8), SeqColor_marker(), 3.5);
}
}
}));
let $__builder2$2 = rt.v.frame(rt.v.hstack(undefined, 5, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(n) + (" ="))), rt.appFont(17, "bold")), rt.color.ink);
let $__builder1$2;
{ let $c3, parts; if (($c3 = IndxStampsVisual_split(self, n), true) && $c3 != null && (parts = $c3, true)) {
let $__builder2 = rt.v.each(new rt.Range(0, (parts[0] + parts[1]), false), (($k4) => $k4), ((k$2) => {
let $__builder0$3 = rt.v.background(rt.v.frame(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(((k$2 < parts[0]) ? small : large)))), rt.appFont(15, "bold")), ((k$2 < parts[0]) ? rt.color.navy : rt.color.white)), 27, 32), rt.v.fill(rt.v.rounded(5), ((k$2 < parts[0]) ? SeqColor_marker() : SeqColor_point())));
return $__builder0$3;
}));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.either(0, $__builder3);
} else {
let $__builder4 = rt.v.color(rt.v.font(rt.v.text(rt.text("geht nicht", "impossible")), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder5 = $__builder4;
$__builder1$2 = rt.v.either(1, $__builder5);
} }
let $__builder6 = rt.v.spacer(0);
return rt.v.block($__builder0$2, $__builder1$2, $__builder6);
})), undefined, 34);
let $__builder3$2 = SeqSlider(rt.text("Betrag", "Amount"), rt.text(("" + rt.int(n) + (" Cent")), ("" + rt.int(n) + (" cents"))), rt.binding(self, "amount"), new rt.Range(1, IndxStampsVisual_last(), true));
let $__builder4$2 = IndxStampsVisual_status(self, n, small, run);
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder4$2);
})), self.choice, undefined, (() => self.amount = 4)), "selection", n);
return $__builder0$4;
}
export function IndxStampsVisual_status(self, n, small, run) {
let $c1, run$2; if (!(($c1 = run, true) && $c1 != null && (run$2 = $c1, true))) {
return SeqStatus(((n >= 12) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((n >= 12) ? rt.text("Jeder zweite Betrag fehlt, und das hört nie auf: Gerade plus gerade bleibt gerade.", "Every second amount is missing, and that never ends: even plus even stays even.") : rt.text("Gehe die Beträge durch. Kommen je vier hintereinander?", "Go through the amounts. Do you ever get four in a row?")));
}
if ((n < ((run$2 + small) - 1))) {
return SeqStatus(SeqStatus_Mood.neutral, (rt.eq(IndxStampsVisual_split(self, n), null) ? rt.text(("" + rt.int(n) + (" Cent lassen sich nicht kleben. Schiebe weiter.")), ("" + rt.int(n) + (" cents cannot be made. Keep going."))) : rt.text(("" + rt.int(n) + (" Cent gehen. Bist du schon sicher, dass ab hier alles geht?")), ("" + rt.int(n) + (" cents work. Are you sure yet that everything works from here on?")))));
}
if ((n === ((run$2 + small) - 1))) {
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + rt.int(small) + (" Beträge hintereinander: ") + rt.int(run$2) + (" bis ") + rt.int(n) + (". Ab jetzt reicht immer eine Marke zu ") + rt.int(small) + (" Cent mehr.")), ("" + rt.int(small) + (" amounts in a row: ") + rt.int(run$2) + (" to ") + rt.int(n) + (". From now on, one more ") + rt.int(small) + ("-cent stamp is always enough."))));
}
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + rt.int(n) + (" = ") + rt.int((n - small)) + (" + ") + rt.int(small) + (". Und ") + rt.int((n - small)) + (" Cent ging schon.")), ("" + rt.int(n) + (" = ") + rt.int((n - small)) + (" + ") + rt.int(small) + (". And ") + rt.int((n - small)) + (" cents already worked."))));
}
export const IndxNeedsVisual = rt.struct("IndxNeedsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 6.0 }], { body: (self) => IndxNeedsVisual_body(self) });
export const IndxNeedsVisual_last = rt.lazy(() => 16);
export function IndxNeedsVisual_titles(self) {
return [rt.text("Summe", "Sum"), "Fibonacci", rt.text("Briefmarken", "Stamps"), rt.text("Primfaktoren", "Prime factors")];
}
export function IndxNeedsVisual_starts(self) {
return rt.seq.at([[1], [1, 2], [8, 9, 10], [2]], self.choice);
}
export function IndxNeedsVisual_first(self) {
return rt.seq.at(IndxNeedsVisual_starts(self), 0);
}
export function IndxNeedsVisual_factors(self, n) {
let a = Math.trunc(Math.sqrt(n));
$L1: while ((a > 1)) {

if (((n % a) === 0)) {
return [a, Math.trunc(n / a)];
}
(a = (a - 1));
}
return null;
}
export function IndxNeedsVisual_needs(self, n) {
if (!((n > IndxNeedsVisual_first(self)) && (!rt.seq.contains(IndxNeedsVisual_starts(self), n)))) {
return [];
}
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return [(n - 1)];
break $W2; }
if (rt.eq(1, $s1)) {
return [(n - 1), (n - 2)];
break $W2; }
if (rt.eq(2, $s1)) {
return [(n - 3)];
break $W2; }
{
return (rt.opt(IndxNeedsVisual_factors(self, n), (($0) => (($0[0] === $0[1]) ? [$0[0]] : [$0[0], $0[1]]))) ?? []);
break $W2; }
}
}
export function IndxNeedsVisual_body(self) {
let n = Math.max(IndxNeedsVisual_first(self), Math.trunc(self.position));
let used = IndxNeedsVisual_needs(self, n);
let $__builder0$2 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(IndxNeedsVisual_titles(self), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(176, (rt.text(("" + ("Fall ") + rt.int(n) + (" stützt sich auf ")), ("" + ("Case ") + rt.int(n) + (" relies on "))) + (rt.seq.isEmpty(used) ? rt.text("keinen Vorgänger", "no earlier case") : rt.seq.joined(rt.seq.map(used, ((value) => rt.int(value))), ", "))), ((context, size) => {
let column = ((size.width - 12) / IndxNeedsVisual_last());
let top = 130;
function center(k) {
return (6 + (column * (k - 0.5)));
}
$L1: for (const k$2 of rt.iter(used)) {

let a = rt.point(center(n), (top - 3)); let b = rt.point(center(k$2), (top - 3));
let rise = (30 + (0.8 * (a.x - b.x)));
let arc = rt.paths.empty();
(arc = rt.paths.move(arc, a));
(arc = rt.paths.quad(arc, b, rt.point(((a.x + b.x) / 2), (top - rise))));
rt.ctx.stroke(context, arc, SeqColor_point(), rt.strokeStyle(3, "round"));
Ctx_seqLine(context, rt.point((b.x - 4), (b.y - 8)), b, SeqColor_point(), 3);
Ctx_seqLine(context, rt.point((b.x + 6), (b.y - 6)), b, SeqColor_point(), 3);
}
$L2: for (const k$3 of rt.iter(new rt.Range(1, IndxNeedsVisual_last(), true))) {

let rect = rt.rect(((center(k$3) - (column / 2)) + 1), top, (column - 2), 30);
let isDark = ((k$3 === n) || rt.seq.contains(IndxNeedsVisual_starts(self), k$3));
let color = ((k$3 === n) ? SeqColor_point() : (rt.seq.contains(IndxNeedsVisual_starts(self), k$3) ? SeqColor_good() : (rt.seq.contains(used, k$3) ? SeqColor_marker() : rt.alpha(rt.color.tertiary, ((k$3 < IndxNeedsVisual_first(self)) ? 0.1 : 0.3)))));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, 5), color);
if (rt.seq.contains(used, k$3)) {
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), rect, 5), SeqColor_marker(), 3);
}
Ctx_seqLabel(context, ("" + rt.int(k$3)), rt.point(center(k$3), (top + 15)), undefined, (isDark ? rt.color.white : (rt.seq.contains(used, k$3) ? rt.color.navy : ((k$3 < IndxNeedsVisual_first(self)) ? rt.color.tertiary : rt.color.ink))), 12, true);
}
}));
let $__builder2 = SeqSlider(rt.text("Neuer Fall", "New case"), ("" + ("n = ") + rt.int(n)), ({ get: (() => n), set: (($0) => self.position = $0) }), new rt.Range(IndxNeedsVisual_first(self), IndxNeedsVisual_last(), true));
let $__builder3 = IndxNeedsVisual_status(self, n, used);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), self.choice, undefined, (() => self.position = rt.seq.at([6, 6, 12, 12], self.choice))), "selection", n);
return $__builder0$2;
}
export function IndxNeedsVisual_status(self, n, used) {
if (rt.seq.contains(IndxNeedsVisual_starts(self), n)) {
return SeqStatus(SeqStatus_Mood.good, ((rt.seq.count(IndxNeedsVisual_starts(self)) === 1) ? rt.text("Der einzige Anfang. Diesen Fall prüfst du von Hand.", "The only base case. You check it by hand.") : rt.text(("" + ("Einer von ") + rt.int(rt.seq.count(IndxNeedsVisual_starts(self))) + (" Anfängen. Der Schritt erreicht diesen Fall nicht, du prüfst ihn von Hand.")), ("" + ("One of ") + rt.int(rt.seq.count(IndxNeedsVisual_starts(self))) + (" base cases. The step does not reach it, so you check it by hand.")))));
}
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Immer nur der direkte Vorgänger, hier ") + rt.int((n - 1)) + (". Das ist die normale Induktion.")), ("" + ("Always just the direct predecessor, here ") + rt.int((n - 1)) + (". This is ordinary induction."))));
break $W2; }
if (rt.eq(1, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("F mit Nummer ") + rt.int(n) + (" ist die Summe der Nummern ") + rt.int((n - 1)) + (" und ") + rt.int((n - 2)) + (". Zwei Bögen, zwei Anfänge.")), ("" + ("F number ") + rt.int(n) + (" is the sum of numbers ") + rt.int((n - 1)) + (" and ") + rt.int((n - 2)) + (". Two arcs, two base cases."))));
break $W2; }
if (rt.eq(2, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + rt.int(n) + (" = ") + rt.int((n - 3)) + (" + 3. Der Bogen springt drei Plätze zurück, also gibt es drei Anfänge.")), ("" + rt.int(n) + (" = ") + rt.int((n - 3)) + (" + 3. The arc jumps back three places, so there are three base cases."))));
break $W2; }
{
let $c3, pair; if (!(($c3 = IndxNeedsVisual_factors(self, n), true) && $c3 != null && (pair = $c3, true))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + rt.int(n) + (" ist prim und braucht keinen Vorgänger.")), ("" + rt.int(n) + (" is prime and needs no earlier case."))));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + rt.int(n) + (" = ") + rt.int(pair[0]) + (" · ") + rt.int(pair[1]) + (". Der direkte Vorgänger ") + rt.int((n - 1)) + (" hilft nicht.")), ("" + rt.int(n) + (" = ") + rt.int(pair[0]) + (" · ") + rt.int(pair[1]) + (". The direct predecessor ") + rt.int((n - 1)) + (" does not help."))));
break $W2; }
}
}
