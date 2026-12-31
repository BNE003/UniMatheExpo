// Erzeugt mit `npm run port-visuals` aus LessonImproperVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const ImprValueRow = rt.struct("ImprValueRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color" }], { body: (self) => ImprValueRow_body(self) });
export function ImprValueRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), self.color), 10, 10);
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary), false, true);
let $__builder2 = rt.v.spacer(8);
let $__builder3 = rt.v.fixed(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), rt.color.ink), 1));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "combine");
return $__builder0$2;
}
export function Ctx_imprCurve(self, scale, xs, color, width = 2.8, dashed = false, f) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(rt.seq.filter(xs, (($0) => (f($0) <= scale.y.upperBound))), (($0$2) => SeqScale_point(scale, $0$2, f($0$2))))));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [6, 5] : [])));
}
export function Ctx_imprArea(self, scale, xs, color, opacity, f) {
let $c1, first; let $c2, last; if (!(($c1 = rt.seq.first(xs), true) && $c1 != null && (first = $c1, true) && ($c2 = rt.seq.last(xs), true) && $c2 != null && (last = $c2, true))) {
return;
}
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.concat(rt.seq.concat([SeqScale_point(scale, first, 0)], rt.seq.map(xs, (($0) => SeqScale_point(scale, $0, Math.min(f($0), (scale.y.upperBound * 1.05)))))), [SeqScale_point(scale, last, 0)])));
rt.ctx.fill(self, path, rt.alpha(color, opacity));
}
export function imprNumber(value, digits) {
return rt.seqNumber((value * (1 + 1e-9)), digits, true);
}
export function imprSteps(from, to, count = 90) {
return rt.seq.map(new rt.Range(0, count, true), (($0) => (from + (((to - from) * $0) / count))));
}
export const ImprRocketVisual = rt.struct("ImprRocketVisual", 'view', [{ n: "doublings", w: 'State', d: () => 1 }], { body: (self) => ImprRocketVisual_body(self) });
export const ImprRocketVisual_total = rt.lazy(() => 62.5);
export const ImprRocketVisual_maxDoublings = rt.lazy(() => 9);
export function ImprRocketVisual_body(self) {
let distance = Math.pow(2, self.doublings);
let energy = (ImprRocketVisual_total() * (1 - (1 / distance)));
let $__builder0$8 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text(("" + ("Kraftkurve eins durch x Quadrat, Fläche von 1 bis ") + rt.int(Math.trunc(distance)) + (" Erdradien")), ("" + ("Force curve one over x squared, area from 1 to ") + rt.int(Math.trunc(distance)) + (" Earth radii"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 9, true), new rt.Range(0, 1.15, true), size);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(1, 8, true))], [0, 0.5, 1]);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, SeqScale_y_2(scale, 1.15), (SeqScale_x_2(scale, 1) - scale.left), (SeqScale_y_2(scale, 0) - SeqScale_y_2(scale, 1.15)))), rt.alpha(rt.color.tertiary, 0.22));
Ctx_seqLabel(context, rt.text("Erde", "Earth"), rt.point(((scale.left + SeqScale_x_2(scale, 1)) / 2), SeqScale_y_2(scale, 0.12)), undefined, undefined, 11, true);
$L1: for (const k of rt.iter(new rt.Range(1, self.doublings, true))) {

let from = Math.pow(2, (k - 1)); let to = Math.min(9, Math.pow(2, k));
if ((from < 9)) {
Ctx_imprArea(context, scale, imprSteps(from, to), SeqColor_point(), ((k === self.doublings) ? 0.55 : (((k % 2) === 1) ? 0.32 : 0.2)), (($0) => (1 / ($0 * $0))));
}
}
Ctx_imprCurve(context, scale, imprSteps(1, 9), SeqColor_point(), undefined, undefined, (($0$2) => (1 / ($0$2 * $0$2))));
Ctx_seqLabel(context, rt.text("Kraft 1/x²", "force 1/x²"), rt.point(SeqScale_x_2(scale, 1.75), SeqScale_y_2(scale, 0.62)), rt.unit.leading, SeqColor_point(), 13, true);
Ctx_seqLabel(context, rt.text("Entfernung in Erdradien", "distance in Earth radii"), rt.point((size.width - 14), SeqScale_y_2(scale, 1.05)), rt.unit.trailing, undefined, 12);
if ((distance > 9)) {
Ctx_seqLabel(context, rt.text(("" + ("weiter bis ") + rt.int(Math.trunc(distance)) + (" →")), ("" + ("on to ") + rt.int(Math.trunc(distance)) + (" →"))), rt.point((size.width - 14), SeqScale_y_2(scale, 0.16)), rt.unit.trailing, SeqColor_point(), 12, true);
}
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text((rt.text("letzter Abschnitt: +", "last leg: +") + imprNumber((ImprRocketVisual_total() / distance), 1))), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((imprNumber(energy, 1) + " MJ")), rt.appFont(24, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$3 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.overlay(rt.v.clip(rt.v.background(rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$6 = rt.v.hstack(undefined, 0, (() => {
let $__builder0$5 = rt.v.each(new rt.Range(1, self.doublings, true), (($k2) => $k2), ((k$2) => {
let part = Math.pow(0.5, k$2);
let $__builder0$4 = rt.v.overlayOf(rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.alpha(SeqColor_point(), (((k$2 % 2) === 1) ? 1 : 0.65))), (geo.size.width * part)), undefined, (() => {
let $__builder0$3 = null;
if ((k$2 <= 3)) {
let $__builder1$3 = rt.v.fixed(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(imprNumber((ImprRocketVisual_total() * part), 1)), rt.appFont(13, "bold")), rt.color.white), 1));
let $__builder2$2 = $__builder1$3;
$__builder0$3 = rt.v.maybe($__builder2$2);
} else {
$__builder0$3 = rt.v.maybe(null);
}
return $__builder0$3;
}));
return $__builder0$4;
}));
return $__builder0$5;
}));
return $__builder0$6;
})), undefined, 30), rt.color.background), rt.v.rounded(8)), rt.v.stroke(rt.v.rounded(8), rt.color.tertiary, 1))), rt.text(("" + ("Energiebalken, ") + rt.seqNumber(energy, 1) + (" von höchstens 62,5 Megajoule")), ("" + ("Energy bar, ") + rt.seqNumber(energy, 1) + (" of at most 62.5 megajoules"))));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$7 = SeqButton(rt.text("Entfernung verdoppeln", "Double the distance"), "arrow.up.right", (self.doublings < ImprRocketVisual_maxDoublings()), (() => (self.doublings = (self.doublings + 1))));
let $__builder1$4 = null;
if ((self.doublings > 1)) {
let $__builder2$4 = SeqResetButton((() => self.doublings = 1));
let $__builder3 = $__builder2$4;
$__builder1$4 = rt.v.maybe($__builder3);
} else {
$__builder1$4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$7, $__builder1$4);
}));
let $__builder4 = SeqStatus(((self.doublings >= 7) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ImprRocketVisual_status(self, distance));
return rt.v.block($__builder0, $__builder1$2, $__builder2$3, $__builder3$2, $__builder4);
})), "light", self.doublings);
return $__builder0$8;
}
export function ImprRocketVisual_status(self, distance) {
let d = Math.trunc(distance);
$W2: { const $s1 = self.doublings;
if (rt.eq(1, $s1)) {
return rt.text("Vom Boden bis zur doppelten Entfernung braucht ein Kilogramm 31,3 Megajoule. Verdopple weiter: Wird es jedes Mal mehr oder weniger?", "From the ground to twice the distance, one kilogram needs 31.3 megajoules. Keep doubling: does each step cost more or less?");
break $W2; }
if (rt.seq.contains(new rt.Range(2, 5, true), $s1)) {
return rt.text(("" + ("Bis ") + rt.int(d) + (" Erdradien. Der letzte Abschnitt war doppelt so lang wie der davor, hat aber nur halb so viel Energie gekostet.")), ("" + ("Up to ") + rt.int(d) + (" Earth radii. The last leg was twice as long as the one before, yet it cost only half as much energy.")));
break $W2; }
if (rt.eq(6, $s1)) {
return rt.text("64 Erdradien, das ist schon weiter als der Mond. Es fehlt nur noch 1 Megajoule bis zum rechten Rand des Balkens.", "64 Earth radii is already beyond the Moon. Only 1 megajoule is missing to the right end of the bar.");
break $W2; }
{
return rt.text(("" + ("Bis ") + rt.int(d) + (" Erdradien. Von dem, was noch fehlt, kommt jedes Mal die Hälfte dazu. Mehr als 62,5 Megajoule werden es nie.")), ("" + ("Up to ") + rt.int(d) + (" Earth radii. Each time, half of what is still missing is added. It never becomes more than 62.5 megajoules.")));
break $W2; }
}
}
export const ImprPieces = rt.struct("ImprPieces", 'view', [{ n: "atZero" }, { n: "exponent", w: 'Binding' }], { body: (self) => ImprPieces_body(self) });
export const ImprPieces_count = rt.lazy(() => 7);
export function ImprPieces_body(self) {
let critical = (Math.abs((self.exponent - 1)) < 0.01);
let p = (critical ? 1 : self.exponent);
let q = (1 - p);
let first = (critical ? Math.log(2) : (self.atZero ? ((1 - Math.pow(2, (-q))) / q) : ((Math.pow(2, q) - 1) / q)));
let factor = Math.pow(2, (self.atZero ? (-q) : q));
let pieces = rt.seq.map(new rt.Range(0, ImprPieces_count(), false), (($0) => (first * Math.pow(factor, $0))));
let finite = (factor < 0.999);
let f = (($0$2) => Math.pow($0$2, (-p)));
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(165, rt.text(("" + ("Kurve 1 durch x hoch ") + rt.seqNumber(p, 1) + (", Fläche in Stücke zerlegt")), ("" + ("Curve 1 over x to the ") + rt.seqNumber(p, 1) + (", area cut into pieces"))), ((context, size) => {
let scale = (self.atZero ? SeqScale(new rt.Range(0, 1.08, true), new rt.Range(0, 8, true), size) : SeqScale(new rt.Range(0, 16.8, true), new rt.Range(0, 1.12, true), size));
if (self.atZero) {
Ctx_seqAxes(context, scale, [0, 1], [0, 2, 4, 6]);
Ctx_seqLabel(context, "½", rt.point(SeqScale_x_2(scale, 0.5), (size.height - 9)));
Ctx_seqLabel(context, "¼", rt.point(SeqScale_x_2(scale, 0.25), (size.height - 9)));
} else {
Ctx_seqAxes(context, scale, [1, 2, 4, 8, 16], [0, 0.5, 1]);
}
$L1: for (const k of rt.iter(new rt.Range(0, ImprPieces_count(), false))) {

let a = Math.pow(2, k); let b = (2 * a);
if (((!self.atZero) && (b > 16.5))) {
break $L1;
}
Ctx_imprArea(context, scale, (self.atZero ? imprSteps((1 / b), (1 / a)) : imprSteps(a, b)), SeqColor_point(), (((k % 2) === 0) ? 0.5 : 0.25), f);
}
Ctx_imprCurve(context, scale, (self.atZero ? rt.seq.filter(rt.seq.map(new rt.Range(0, 300, true), (($0$3) => Math.pow(0.985, $0$3))), (($0$4) => ($0$4 > 0.011))) : imprSteps(1, 16.8, 160)), SeqColor_point(), undefined, undefined, f);
Ctx_seqLabel(context, (rt.text("p = ", "p = ") + rt.seqNumber(p, 1)), rt.point((size.width - 14), 20), rt.unit.trailing, SeqColor_point(), 14, true);
}));
let $__builder1 = SeqPlot(150, rt.text(("" + ("Säulen für die Inhalte der ersten sieben Stücke, erste ") + rt.seqNumber(rt.seq.at(pieces, 0)) + (", siebte ") + rt.seqNumber(rt.seq.at(pieces, 6))), ("" + ("Bars for the first seven pieces, first ") + rt.seqNumber(rt.seq.at(pieces, 0)) + (", seventh ") + rt.seqNumber(rt.seq.at(pieces, 6)))), ((context$2, size$2) => {
let top = Math.max(rt.seq.at(pieces, 0), rt.seq.at(pieces, (ImprPieces_count() - 1)));
let slot = ((size$2.width - 20) / ImprPieces_count());
let floor = (size$2.height - 24); let room = (floor - 24);
let color = (finite ? SeqColor_good() : SeqColor_bad());
$L3: for (const $i2 of rt.iter(rt.seq.enumerated(pieces))) {
if (!(true)) continue; let k$2 = $i2[0]; let value = $i2[1];
let height = Math.max(1.5, ((room * value) / top));
let x = (10 + (slot * k$2));
rt.ctx.fill(context$2, rt.paths.rounded(rt.paths.empty(), rt.rect((x + (slot * 0.16)), (floor - height), (slot * 0.68), height), 4), rt.alpha(color, 0.75));
Ctx_seqLabel(context$2, imprNumber(value, 2), rt.point((x + (slot / 2)), ((floor - height) - 9)), undefined, rt.color.ink, 12, true);
Ctx_seqLabel(context$2, ((k$2 === 0) ? rt.text("1. Stück", "piece 1") : ("" + rt.int((k$2 + 1)) + ".")), rt.point((x + (slot / 2)), (size$2.height - 11)), undefined, undefined, ((k$2 === 0) ? 10 : 11));
}
}));
let $__builder2 = SeqSlider(rt.text("Hochzahl p", "Exponent p"), ("p = " + rt.seqNumber(p, 1, true)), rt.binding(self, "exponent"), new rt.Range(0.2, 2.4, true), 0.1);
let $__builder3 = ImprValueRow(rt.text("sieben Stücke zusammen", "seven pieces together"), rt.seqNumber(rt.seq.reduce(pieces, 0, ((lhs, rhs) => (lhs + rhs))), 2, true), SeqColor_point());
let $__builder4 = ImprValueRow(rt.text("alle Stücke zusammen", "all pieces together"), (finite ? rt.seqNumber((first / (1 - factor)), 2, true) : "∞"), (finite ? SeqColor_good() : SeqColor_bad()));
let $__builder5 = SeqStatus((finite ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (finite ? rt.text(("" + ("Jedes Stück hat nur ") + ImprPieces_percent(self, factor) + (" % vom Inhalt des vorigen. So bleibt die Summe endlich.")), ("" + ("Each piece has only ") + ImprPieces_percent(self, factor) + ("% of the area of the one before. So the sum stays finite."))) : (critical ? rt.text("Genau hier kippt es: Alle Stücke sind gleich groß. Unendlich oft 0,69 ergibt unendlich.", "This is the tipping point: all pieces have the same size. Infinitely many times 0.69 is infinite.") : rt.text(("" + ("Jedes Stück ist größer als das vorige, nämlich ") + ImprPieces_percent(self, factor) + (" %. Die Summe wächst über jede Zahl.")), ("" + ("Each piece is larger than the one before, namely ") + ImprPieces_percent(self, factor) + ("%. The sum grows beyond every number."))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", critical, ((_u, now) => now)), "selection", self.exponent);
return $__builder0$2;
}
export function ImprPieces_percent(self, factor) {
return rt.seqNumber((factor * 100), 0);
}
export const ImprPowerVisual = rt.struct("ImprPowerVisual", 'view', [{ n: "exponent", w: 'State', d: () => 2.0 }], { body: (self) => ImprPowerVisual_body(self) });
export function ImprPowerVisual_body(self) {
let $__builder0 = ImprPieces(false, rt.binding(self, "exponent"));
return $__builder0;
}
export const ImprPoleVisual = rt.struct("ImprPoleVisual", 'view', [{ n: "exponent", w: 'State', d: () => 2.0 }], { body: (self) => ImprPoleVisual_body(self) });
export function ImprPoleVisual_body(self) {
let $__builder0 = ImprPieces(true, rt.binding(self, "exponent"));
return $__builder0;
}
export const ImprMirrorVisual = rt.struct("ImprMirrorVisual", 'view', [{ n: "fold", w: 'State', d: () => 0.0 }], { body: (self) => ImprMirrorVisual_body(self) });
export function ImprMirrorVisual_body(self) {
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(300, rt.text(("" + ("Kurven 1 durch Wurzel x und 1 durch x Quadrat, die Spitze ist zu ") + rt.int(Math.trunc(self.fold)) + (" Prozent umgeklappt")), ("" + ("Curves 1 over root x and 1 over x squared, the spike is folded ") + rt.int(Math.trunc(self.fold)) + (" percent"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 4.6, true), new rt.Range(0, 4.6, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4], [1, 2, 3, 4], 0);
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 4.6, 4.6), rt.color.tertiary, 1.5, true);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, 0), SeqScale_y_2(scale, 1), (SeqScale_x_2(scale, 1) - SeqScale_x_2(scale, 0)), (SeqScale_y_2(scale, 0) - SeqScale_y_2(scale, 1)))), rt.alpha(SeqColor_marker(), 0.55));
Ctx_seqLabel(context, "1", SeqScale_point(scale, 0.5, 0.5), undefined, rt.color.ink, 16, true);
let t = (self.fold / 100);
let outline = rt.seq.concat(rt.seq.concat([[0.0, 1.0]], rt.seq.map(imprSteps(1, 14, 260), (($0) => [(1 / ($0 * $0)), $0]))), [[0.0, 14.0]]);
let spike = rt.paths.empty();
(spike = rt.paths.lines(spike, rt.seq.map(outline, (($0$2) => SeqScale_point(scale, (((1 - t) * $0$2[0]) + (t * $0$2[1])), (((1 - t) * $0$2[1]) + (t * $0$2[0])))))));
(spike = rt.paths.close(spike));
rt.ctx.fill(context, spike, rt.alpha(SeqColor_point(), 0.45));
rt.ctx.stroke(context, spike, SeqColor_point(), 1.2);
Ctx_imprCurve(context, scale, imprSteps(0.0473, 4.6, 400), SeqColor_point(), undefined, undefined, (($0$3) => (1 / Math.sqrt($0$3))));
Ctx_imprCurve(context, scale, imprSteps(0.45, 4.6, 200), SeqColor_good(), undefined, undefined, (($0$4) => (1 / ($0$4 * $0$4))));
Ctx_seqLabel(context, "1/√x", SeqScale_point(scale, 3.5, 0.78), undefined, SeqColor_point(), 14, true);
Ctx_seqLabel(context, "1/x²", SeqScale_point(scale, 0.98, 2.3), undefined, SeqColor_good(), 14, true);
}));
let $__builder1 = SeqSlider(rt.text("Umklappen", "Fold over"), ("" + rt.int(Math.trunc(self.fold)) + (" %")), rt.binding(self, "fold"), new rt.Range(0, 100, true), 2);
let $__builder2 = SeqStatus(((self.fold >= 100) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.fold >= 100) ? rt.text("Die Spitze liegt jetzt genau unter 1/x² ab der Stelle 1. Ihr Inhalt ist 1. Mit dem gelben Quadrat ergibt das 2.", "The spike now lies exactly below 1/x² from 1 on. Its area is 1. Together with the yellow square that makes 2.") : ((self.fold <= 0) ? rt.text("Unter 1/√x von 0 bis 1 liegen das gelbe Quadrat und die blaue Spitze, die nach oben nie aufhört. Wie groß ist sie?", "Below 1/√x from 0 to 1 lie the yellow square and the blue spike, which never ends at the top. How large is it?") : rt.text("Die Spitze dreht sich um die gestrichelte Diagonale, wie eine Buchseite. Schiebe bis zum Ende.", "The spike turns about the dashed diagonal like a page of a book. Slide to the end."))));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "success", (self.fold >= 100), ((_u, now) => now));
return $__builder0$2;
}
export const ImprBalanceVisual = rt.struct("ImprBalanceVisual", 'view', [{ n: "plan", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 3.0 }], { body: (self) => ImprBalanceVisual_body(self) });
export function ImprBalanceVisual_body(self) {
let b = rt.seq.at([self.a, (self.a + 1), (2 * self.a), Math.sqrt(((self.a * self.a) + 10))], self.plan);
let sum = (((b * b) - (self.a * self.a)) / 2);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(b = a\\)", "\\(b = a + 1\\)", "\\(b = 2a\\)", "\\(b = \\sqrt{a^2 + 10}\\)"], rt.binding(self, "plan"));
let $__builder1 = SeqPlot(210, rt.text(("" + ("Gerade y gleich x, Fläche von minus ") + rt.seqNumber(self.a, 0) + (" bis ") + rt.seqNumber(b, 1)), ("" + ("Line y equals x, area from minus ") + rt.seqNumber(self.a, 0) + (" to ") + rt.seqNumber(b, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-11), 21, true), new rt.Range((-12), 21.5, true), size);
Ctx_seqAxes(context, scale, [(-10), 0, 10, 20], [(-10), 0, 10, 20], 0);
$L2: for (const $i1 of rt.iter([[(-self.a), SeqColor_bad()], [b, SeqColor_point()]])) {
if (!(true)) continue; let end = $i1[0]; let color = $i1[1];
let triangle = rt.paths.empty();
(triangle = rt.paths.lines(triangle, [SeqScale_point(scale, 0, 0), SeqScale_point(scale, end, 0), SeqScale_point(scale, end, end)]));
(triangle = rt.paths.close(triangle));
rt.ctx.fill(context, triangle, rt.alpha(color, 0.4));
}
Ctx_seqLine(context, SeqScale_point(scale, (-11), (-11)), SeqScale_point(scale, 21, 21), rt.alpha(rt.color.ink, 0.75), 2.5);
Ctx_seqLine(context, SeqScale_point(scale, (-11), 0), SeqScale_point(scale, 21, 0), rt.color.tertiary, 1.5);
$L4: for (const $i3 of rt.iter([[(-self.a), "−a"], [b, "b"]])) {
if (!(true)) continue; let end$2 = $i3[0]; let text = $i3[1];
Ctx_seqLine(context, SeqScale_point(scale, end$2, 0), SeqScale_point(scale, end$2, end$2), SeqColor_marker(), 3);
Ctx_seqDot(context, SeqScale_point(scale, end$2, 0), SeqColor_marker(), 5);
Ctx_seqLabel(context, text, rt.point(SeqScale_x_2(scale, end$2), (SeqScale_y_2(scale, 0) + ((end$2 > 0) ? 14 : (-14)))), undefined, rt.color.ink, 14, true);
}
}));
let $__builder2 = SeqSlider(rt.text("Linke Grenze bei −a", "Left end at −a"), (("" + ("a = ") + rt.int(Math.trunc(self.a)) + (",  b = ")) + rt.seqNumber(b, 1)), rt.binding(self, "a"), new rt.Range(1, 10, true));
let $__builder3 = ImprValueRow(rt.text("links (negativ)", "left (negative)"), rt.seqNumber((((-self.a) * self.a) / 2), 1), SeqColor_bad());
let $__builder4 = ImprValueRow(rt.text("rechts (positiv)", "right (positive)"), rt.seqNumber(((b * b) / 2), 1), SeqColor_point());
let $__builder5 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Summe", "Sum")), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2$2 = rt.v.color(rt.v.font(rt.v.text(rt.seqNumber(sum, 1)), rt.appFont(24, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder6 = SeqStatus(((self.plan === 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad), ImprBalanceVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "selection", self.a);
return $__builder0$3;
}
export function ImprBalanceVisual_status(self) {
$W2: { const $s1 = self.plan;
if (rt.eq(0, $s1)) {
return rt.text("Beide Grenzen wandern im gleichen Schritt. Die Summe ist immer 0. Gilt das auch bei einem anderen Fahrplan?", "Both ends move in step. The sum is always 0. Does that also hold for another schedule?");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Rechts nur um 1 weiter, und die Summe ist a + ½. Sie wächst über jede Zahl.", "Only 1 further on the right, and the sum is a + ½. It grows beyond every number.");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Rechts doppelt so weit. Die Summe wächst noch viel schneller, sie ist 1,5 · a².", "Twice as far on the right. The sum grows much faster, it is 1.5 · a².");
break $W2; }
{
return rt.text("Hier bleibt immer genau 5 übrig. Mit einer anderen Zahl als 10 könntest du jeden Wert bekommen, den du willst.", "Here exactly 5 is always left. With a number other than 10 you could get any value you like.");
break $W2; }
}
}
export const ImprCompareVisual = rt.struct("ImprCompareVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "partner", w: 'State', d: () => 1 }], { body: (self) => ImprCompareVisual_body(self) });
export function ImprCompareVisual_body(self) {
let first = (self.choice === 0); let power = ((self.partner === 0) ? 2.0 : 1.0); let scaling = ((self.partner === 2) ? 3.0 : 1.0);
let f = ((x) => (first ? (1 / ((x * x) + x)) : ((2 + Math.sin(x)) / x)));
let g = ((x$2) => (scaling / Math.pow(x$2, power)));
let finite = (self.partner === 0);
let above = ((self.choice === 0) || (self.partner === 2));
let proves = (above === finite);
let color = (proves ? SeqColor_good() : SeqColor_bad());
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Untersucht wird (blau)", "Under investigation (blue)")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips(["\\(\\frac{1}{x^2+x}\\)", "\\(\\frac{2+\\sin x}{x}\\)"], rt.binding(self, "choice"));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Partner (gestrichelt)", "Partner (dashed)")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder3 = SeqChips(["\\(\\frac{1}{x^2}\\)", "\\(\\frac{1}{x}\\)", "\\(\\frac{3}{x}\\)"], rt.binding(self, "partner"));
let $__builder4 = SeqPlot(190, rt.text("Untersuchte Funktion und Vergleichsfunktion ab x gleich 1", "Function under investigation and comparison function from x equals 1"), ((context, size) => {
let scale = SeqScale(new rt.Range(0.6, 12, true), ((self.choice === 0) ? new rt.Range(0, 1.1, true) : new rt.Range(0, 3.2, true)), size);
Ctx_seqAxes(context, scale, [1, 4, 8, 12], ((self.choice === 0) ? [0, 0.5, 1] : [0, 1, 2, 3]));
let xs = imprSteps(1, 12, 220);
Ctx_imprArea(context, scale, xs, color, 0.16, g);
Ctx_imprArea(context, scale, xs, SeqColor_point(), 0.22, f);
Ctx_imprCurve(context, scale, xs, color, 2.6, true, g);
Ctx_imprCurve(context, scale, xs, SeqColor_point(), undefined, undefined, f);
}));
let $__builder5 = ImprValueRow(rt.text("Lage des Partners", "Position of the partner"), (above ? rt.text("darüber", "above") : rt.text("darunter", "below")), color);
let $__builder6 = ImprValueRow(rt.text("Fläche des Partners ab 1", "Area of the partner from 1"), (finite ? "1" : "∞"), color);
let $__builder7 = SeqStatus((proves ? SeqStatus_Mood.good : SeqStatus_Mood.bad), ImprCompareVisual_status(self, above, finite));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6, $__builder7);
})), "success", proves, ((_u, now) => now));
return $__builder0$2;
}
export function ImprCompareVisual_status(self, above, finite) {
$W2: { const $s1 = [above, finite];
if ($s1[0] && $s1[1]) {
return rt.text("Der Partner liegt darüber und hat eine endliche Fläche. Die blaue Fläche passt hinein, also ist sie endlich. Beweis fertig.", "The partner lies above and has a finite area. The blue area fits inside, so it is finite. Proof complete.");
break $W2; }
if (!$s1[0] && !$s1[1]) {
return rt.text("Der Partner liegt darunter und hat schon eine unendliche Fläche. Die blaue ist noch größer, also auch unendlich. Beweis fertig.", "The partner lies below and already has an infinite area. The blue one is even larger, so it is infinite too. Proof complete.");
break $W2; }
if ($s1[0] && !$s1[1]) {
return rt.text("Der Partner liegt darüber, ist aber unendlich groß. Darunter hat Endliches und Unendliches Platz. Das beweist nichts.", "The partner lies above but is infinite. Both finite and infinite areas fit below it. This proves nothing.");
break $W2; }
if (!$s1[0] && $s1[1]) {
return rt.text("Der Partner liegt darunter und ist endlich. Darüber kann Endliches oder Unendliches liegen. Das beweist nichts.", "The partner lies below and is finite. Finite or infinite areas can lie above it. This proves nothing.");
break $W2; }
}
}
export const ImprHornVisual = rt.struct("ImprHornVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }], { body: (self) => ImprHornVisual_body(self) });
export const ImprHornVisual_ends = rt.lazy(() => [2, 5, 10, 100, 1000, 10000, 100000, 1000000]);
export function ImprHornVisual_body(self) {
let b = rt.seq.at(ImprHornVisual_ends(), Math.trunc(self.position));
let volume = (Math.PI * (1 - (1 / b))); let surface = ((2 * Math.PI) * Math.log(b));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(170, rt.text(("" + ("Horn aus der rotierenden Kurve 1 durch x von 1 bis ") + rt.seqNumber(b, 0)), ("" + ("Horn from the rotating curve 1 over x from 1 to ") + rt.seqNumber(b, 0))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.55, 11, true), new rt.Range((-1.15), 1.15, true), size);
Ctx_seqAxes(context, scale, [1, 2, 5, 10], [(-1), 0, 1], 0);
let end = Math.min(b, 11); let xs = imprSteps(1, end);
let body = rt.paths.empty();
(body = rt.paths.lines(body, rt.seq.concat(rt.seq.map(xs, (($0) => SeqScale_point(scale, $0, (1 / $0)))), rt.seq.map(rt.seq.reversed(xs), (($0$2) => SeqScale_point(scale, $0$2, ((-1) / $0$2)))))));
(body = rt.paths.close(body));
rt.ctx.fill(context, body, rt.alpha(SeqColor_point(), 0.3));
$L1: for (const sign of rt.iter([1.0, (-1.0)])) {

let edge = rt.paths.empty();
(edge = rt.paths.lines(edge, rt.seq.map(xs, (($0$3) => SeqScale_point(scale, $0$3, (sign / $0$3))))));
rt.ctx.stroke(context, edge, SeqColor_bad(), 3);
}
$L2: for (const x of rt.iter(rt.seq.concat(rt.seq.filter([1, 1.5, 2, 3, 5, 8], (($0$4) => ($0$4 <= end))), ((b <= 11) ? [b] : [])))) {

let half = (SeqScale_y_2(scale, 0) - SeqScale_y_2(scale, (1 / x))); let wide = (half * 0.22);
let ring = rt.paths.ellipse(rt.paths.empty(), rt.rect((SeqScale_x_2(scale, x) - wide), (SeqScale_y_2(scale, 0) - half), (2 * wide), (2 * half)));
if ((x === 1)) {
rt.ctx.fill(context, ring, rt.alpha(SeqColor_point(), 0.35));
}
rt.ctx.stroke(context, ring, rt.alpha(SeqColor_point(), 0.7), ((x === 1) ? 2 : 1));
}
if ((b > 11)) {
Ctx_seqLabel(context, rt.text(("" + ("weiter bis ") + rt.seqNumber(b, 0) + (" →")), ("" + ("on to ") + rt.seqNumber(b, 0) + (" →"))), rt.point((size.width - 14), SeqScale_y_2(scale, 0.55)), rt.unit.trailing, SeqColor_point(), 13, true);
}
}));
let $__builder1 = ImprHornVisual_bar(self, rt.text("Volumen (Füllung)", "Volume (filling)"), rt.seqNumber(volume, 4, true), (volume / 90), SeqColor_point());
let $__builder2 = ImprHornVisual_bar(self, rt.text("Mantel mindestens (Anstrich)", "Surface at least (paint)"), rt.seqNumber(surface, 1, true), (surface / 90), SeqColor_bad());
let $__builder3 = SeqSlider(rt.text("Horn endet bei b", "Horn ends at b"), ("b = " + rt.seqNumber(b, 0)), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(ImprHornVisual_ends()) - 1), true));
let $__builder4 = SeqStatus(((self.position >= 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.position >= 4) ? rt.text("Das Volumen kommt über π ≈ 3,1416 nie hinaus. Der Mantel wächst mit jeder weiteren Null an b um etwa 14,5, ohne Ende.", "The volume never exceeds π ≈ 3.1416. The surface grows by about 14.5 with every further zero of b, without end.") : rt.text("Verlängere das Horn. Was wächst weiter, und was kommt zur Ruhe?", "Make the horn longer. What keeps growing, and what settles down?")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.position);
return $__builder0$2;
}
export function ImprHornVisual_bar(self, title, value, share, color) {
return rt.v.vstack(0, 5, (() => {
let $__builder0 = ImprValueRow(title, value, color);
let $__builder1 = rt.v.a11yHidden(rt.v.background(rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$2 = rt.v.frame(rt.v.fill(rt.v.rounded(5), color), Math.max(4, (geo.size.width * share)));
return $__builder0$2;
})), undefined, 14), rt.v.fill(rt.v.rounded(5), rt.alpha(rt.color.tertiary, 0.18))), true);
return rt.v.block($__builder0, $__builder1);
}));
}
