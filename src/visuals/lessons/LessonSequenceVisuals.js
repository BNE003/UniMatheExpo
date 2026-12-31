// Erzeugt mit `npm run port-visuals` aus LessonSequenceVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_index, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const SeqDoseVisual = rt.struct("SeqDoseVisual", 'view', [{ n: "days", w: 'State', d: () => 1 }], { body: (self) => SeqDoseVisual_body(self) });
export const SeqDoseVisual_maxDays = rt.lazy(() => 14);
export function SeqDoseVisual_value(self, n) {
return (250 - (150 * Math.pow(0.6, (n - 1))));
}
export function SeqDoseVisual_body(self) {
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(undefined, rt.text(("" + ("Säulen für die Wirkstoffmenge an den Tagen 1 bis ") + rt.int(self.days)), ("" + ("Bars for the amount on days 1 to ") + rt.int(self.days))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.4, 14.6, true), new rt.Range(0, 320, true), size);
Ctx_seqAxes(context, scale, [1, 5, 10, 14], [0, 100, 200], 0);
Ctx_seqLine(context, SeqScale_point(scale, 0.4, 300), SeqScale_point(scale, 14.6, 300), SeqColor_bad(), undefined, true);
Ctx_seqLabel(context, rt.text("Grenze 300 mg", "Limit 300 mg"), rt.point((size.width - 14), (SeqScale_y_2(scale, 300) + 10)), rt.unit.trailing, SeqColor_bad(), undefined, true);
let width = ((SeqScale_x_2(scale, 2) - SeqScale_x_2(scale, 1)) * 0.62);
$L1: for (const n of rt.iter(new rt.Range(1, self.days, true))) {

let top = SeqScale_y_2(scale, SeqDoseVisual_value(self, n));
let bar = rt.rect((SeqScale_x_2(scale, n) - (width / 2)), top, width, (SeqScale_y_2(scale, 0) - top));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), bar, 4), ((n === self.days) ? SeqColor_point() : rt.alpha(SeqColor_point(), 0.4)));
}
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Tag ") + rt.int(self.days)), ("" + ("Day ") + rt.int(self.days)))), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = null;
if ((self.days > 1)) {
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(("+" + rt.seqNumber((SeqDoseVisual_value(self, self.days) - SeqDoseVisual_value(self, (self.days - 1))), 1))), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe($__builder4);
} else {
$__builder2 = rt.v.maybe(null);
}
let $__builder5 = rt.v.color(rt.v.font(rt.v.text((rt.seqNumber(SeqDoseVisual_value(self, self.days), 1) + " mg")), rt.appFont(24, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder5);
}));
let $__builder2$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Nächste Tablette", "Next pill"), "pills.fill", (self.days < SeqDoseVisual_maxDays()), (() => (self.days = (self.days + 1))));
let $__builder1$3 = null;
if ((self.days > 1)) {
let $__builder2$2 = SeqResetButton((() => self.days = 1));
let $__builder3$2 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder3$3 = SeqStatus(SeqStatus_Mood.neutral, ((self.days < 4) ? rt.text("Nimm ein paar Tabletten. Wird die Menge irgendwann gefährlich?", "Take a few pills. Will the amount ever become dangerous?") : ((self.days < 10) ? rt.text("Die Menge steigt weiter, aber der Zuwachs wird jeden Tag kleiner.", "The amount keeps rising, but the increase shrinks every day.") : rt.text("Sie steigt noch immer, scheint aber bei etwa 250 mg zu bleiben. Ob das stimmt, klären wir.", "It is still rising, yet it seems to settle at about 250 mg. We will find out whether that is true."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$3, $__builder3$3);
})), "light", self.days);
return $__builder0$4;
}
export const SeqExplorerVisual = rt.struct("SeqExplorerVisual", 'view', [{ n: "interaction", w: 'Environment', d: () => null }, { n: "choice", w: 'State', d: () => 0 }, { n: "n", w: 'State', d: () => 1.0 }], { body: (self) => SeqExplorerVisual_body(self) });
export const SeqExplorerVisual_Item = rt.struct("SeqExplorerVisual_Item", 'plain', [{ n: "title" }, { n: "y" }, { n: "ticks" }, { n: "value" }, { n: "text" }]);
export function SeqExplorerVisual_items(self) {
return [SeqExplorerVisual_Item("\\(\\frac{1}{n}\\)", new rt.Range((-0.1), 1.15, true), [0, 0.5, 1], (($0) => (1 / $0)), rt.text("Die Glieder werden kleiner und nähern sich 0.", "The terms get smaller and approach 0.")), SeqExplorerVisual_Item("\\((-1)^n\\)", new rt.Range((-1.4), 1.4, true), [(-1), 0, 1], (($0$2) => (((Math.trunc($0$2) % 2) === 0) ? 1 : (-1))), rt.text("Die Glieder springen für immer zwischen −1 und 1.", "The terms jump between −1 and 1 forever.")), SeqExplorerVisual_Item("\\(\\frac{n}{n+1}\\)", new rt.Range((-0.1), 1.15, true), [0, 0.5, 1], (($0$3) => ($0$3 / ($0$3 + 1))), rt.text("Die Glieder wachsen und nähern sich 1.", "The terms grow and approach 1.")), SeqExplorerVisual_Item("\\(\\frac{n^2}{10}\\)", new rt.Range((-2), 42, true), [0, 20, 40], (($0$4) => (($0$4 * $0$4) / 10)), rt.text("Die Glieder wachsen über jede Zahl hinaus.", "The terms grow beyond every number."))];
}
export function SeqExplorerVisual_body(self) {
let item = rt.seq.at(SeqExplorerVisual_items(self), self.choice);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SeqExplorerVisual_items(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$2 = rt.v.gesture(SeqPlot(undefined, item.text, ((context, size) => {
let scale = SeqScale(new rt.Range(0.3, 20.5, true), item.y, size);
Ctx_seqAxes(context, scale, [1, 5, 10, 15, 20], item.ticks);
let active = SeqScale_point(scale, self.n, item.value(self.n));
Ctx_seqLine(context, rt.point(active.x, SeqScale_y_2(scale, Math.max(item.y.lowerBound, 0))), active, rt.alpha(SeqColor_point(), 0.4), 2);
$L2: for (const k of rt.iter(new rt.Range(1, 20, true))) {

Ctx_seqDot(context, SeqScale_point(scale, k, item.value(k)), SeqColor_point(), ((k === Math.trunc(self.n)) ? 6 : 4), (k === Math.trunc(self.n)));
}
})), rt.v.dragEnded(rt.v.dragChanged(rt.v.drag(6), ((value) => self.n = Math.max(1, SeqScale_index(SeqScale(new rt.Range(0.3, 20.5, true), item.y, geo.size), value.location.x)))), ((_u) => {
rt.opt(self.interaction, ($o3) => rt.used($o3));
})));
return $__builder0$2;
})), undefined, 210);
let $__builder2 = SeqSlider(rt.text("Index n", "Index n"), (("" + ("n = ") + rt.int(Math.trunc(self.n)) + (",  aₙ ≈ ")) + rt.seqNumber(item.value(self.n), 3)), rt.binding(self, "n"), new rt.Range(1, 20, true));
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, item.text);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.n);
return $__builder0$3;
}
export const SeqCeilingVisual = rt.struct("SeqCeilingVisual", 'view', [{ n: "ceiling", w: 'State', d: () => 1.2 }], { body: (self) => SeqCeilingVisual_body(self) });
export function SeqCeilingVisual_breaker(self) {
if (!((self.ceiling < 0.9999))) {
return null;
}
return rt.seq.firstWhere(new rt.Range(1, 2000, true), (($0) => (($0 / ($0 + 1)) > (self.ceiling + 1e-9))));
}
export function SeqCeilingVisual_body(self) {
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(undefined, rt.text("Folge n durch n plus 1 mit verschiebbarer Decke", "Sequence n over n plus 1 with a movable ceiling"), ((context, size) => {
let scale = SeqScale(new rt.Range(0.3, 24.5, true), new rt.Range(0.4, 1.3, true), size);
Ctx_seqAxes(context, scale, [1, 5, 10, 15, 20], [0.5, 0.75, 1]);
let y = SeqScale_y_2(scale, self.ceiling);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (size.width - scale.left), y)), rt.alpha((rt.eq(SeqCeilingVisual_breaker(self), null) ? SeqColor_good() : SeqColor_bad()), 0.14));
Ctx_seqLine(context, rt.point(scale.left, y), rt.point((size.width - 6), y), (rt.eq(SeqCeilingVisual_breaker(self), null) ? SeqColor_good() : SeqColor_bad()), 3);
Ctx_seqLabel(context, "S", rt.point((scale.left + 10), (y - 11)), undefined, (rt.eq(SeqCeilingVisual_breaker(self), null) ? SeqColor_good() : SeqColor_bad()), 13, true);
$L1: for (const n of rt.iter(new rt.Range(1, 24, true))) {

let value = (n / (n + 1));
Ctx_seqDot(context, SeqScale_point(scale, n, value), ((value > (self.ceiling + 1e-9)) ? SeqColor_bad() : SeqColor_point()), 4, rt.eq(n, SeqCeilingVisual_breaker(self)));
}
}));
let $__builder1 = SeqSlider(rt.text("Decke S", "Ceiling S"), rt.seqNumber(self.ceiling, 2, true), rt.binding(self, "ceiling"), new rt.Range(0.6, 1.25, true), 0.01);
let $__builder2;
{ let $c2, breaker; if (($c2 = SeqCeilingVisual_breaker(self), true) && $c2 != null && (breaker = $c2, true)) {
let $__builder3 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Keine obere Schranke mehr: Das Glied mit n = ") + rt.int(breaker) + (" ist ") + rt.int(breaker) + (" / ") + rt.int((breaker + 1)) + (" ≈ ") + rt.seqNumber((breaker / (breaker + 1)), 4) + (" und liegt über S.")), ("" + ("No longer an upper bound: the term with n = ") + rt.int(breaker) + (" is ") + rt.int(breaker) + (" / ") + rt.int((breaker + 1)) + (" ≈ ") + rt.seqNumber((breaker / (breaker + 1)), 4) + (" and lies above S."))));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, rt.v.either(0, $__builder4));
} else if ((self.ceiling < 1.005)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Genau hier: S = 1 ist die kleinste obere Schranke, das Supremum. Senke S noch um 0,01 und sieh, was passiert.", "Right here: S = 1 is the least upper bound, the supremum. Lower S by another 0.01 and see what happens."));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(0, rt.v.either(1, $__builder6));
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("S ist eine obere Schranke, denn alle Glieder liegen darunter. Es geht aber noch tiefer.", "S is an upper bound, because all terms lie below it. But you can go lower."));
let $__builder8 = $__builder7;
$__builder2 = rt.v.either(1, $__builder8);
} }
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "success", (rt.eq(SeqCeilingVisual_breaker(self), null) && (self.ceiling < 1.005)), ((_u, now) => now));
return $__builder0$2;
}
export const SeqTubeVisual = rt.struct("SeqTubeVisual", 'view', [{ n: "interaction", w: 'Environment', d: () => null }, { n: "round", w: 'State', d: () => 0 }, { n: "start", w: 'State', d: () => 1.0 }], { body: (self) => SeqTubeVisual_body(self) });
export const SeqTubeVisual_rounds = rt.lazy(() => [0.25, 0.1, 0.05]);
export const SeqTubeVisual_last = rt.lazy(() => 30);
export function SeqTubeVisual_value(self, n) {
return (1 + ((((n % 2) === 0) ? 1 : (-1)) / n));
}
export function SeqTubeVisual_body(self) {
let eps = rt.seq.at(SeqTubeVisual_rounds(), self.round);
let smallest = (Math.trunc(rt.round((1 / eps))) + 1);
let first = Math.trunc(self.start);
let outside = rt.seq.filter(new rt.Range(1, SeqTubeVisual_last(), true), (($0) => (($0 >= first) && ($0 < smallest))));
let won = rt.seq.isEmpty(outside);
let $__builder0$4 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Runde ") + rt.int((self.round + 1)) + (" von 3")), ("" + ("Round ") + rt.int((self.round + 1)) + (" of 3")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Der Gegner wählt", "Your opponent picks")), rt.appFont(14, "medium")), rt.color.secondary);
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(("ε = " + rt.seqNumber(eps))), rt.appFont(15, "bold")), rt.color.success);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
let $__builder1$2 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$3 = rt.v.gesture(SeqPlot(230, rt.text(("" + ("Schlauch der Breite ") + rt.seqNumber(eps) + (" um den Grenzwert 1")), ("" + ("Tube of radius ") + rt.seqNumber(eps) + (" around the limit 1"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.3, 30.5, true), new rt.Range((-0.05), 1.65, true), size);
Ctx_seqAxes(context, scale, [1, 10, 20, 30], [0, 0.5, 1, 1.5]);
let tube = rt.rect(scale.left, SeqScale_y_2(scale, (1 + eps)), (size.width - scale.left), (SeqScale_y_2(scale, (1 - eps)) - SeqScale_y_2(scale, (1 + eps))));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), tube), rt.alpha(SeqColor_good(), 0.22));
Ctx_seqLine(context, SeqScale_point(scale, 0.3, 1), rt.point(size.width, SeqScale_y_2(scale, 1)), SeqColor_good(), 1.5, true);
let x = SeqScale_x_2(scale, (first - 0.5));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (x - scale.left), (size.height - 20))), rt.alpha(rt.color.tertiary, 0.16));
Ctx_seqLine(context, rt.point(x, 0), rt.point(x, (size.height - 20)), SeqColor_marker(), 4);
$L1: for (const n of rt.iter(new rt.Range(1, SeqTubeVisual_last(), true))) {

let color = ((n < first) ? rt.color.tertiary : ((n < smallest) ? SeqColor_bad() : SeqColor_good()));
Ctx_seqDot(context, SeqScale_point(scale, n, SeqTubeVisual_value(self, n)), color, 4.2, ((n >= first) && (n < smallest)));
}
})), rt.v.dragEnded(rt.v.dragChanged(rt.v.drag(6), ((drag) => self.start = Math.max(1, SeqScale_index(SeqScale(new rt.Range(0.3, 30.5, true), new rt.Range(0, 1, true), geo.size), drag.location.x)))), ((_u) => {
rt.opt(self.interaction, ($o2) => rt.used($o2));
})));
return $__builder0$3;
})), undefined, 230);
let $__builder2$2 = SeqSlider(rt.text("Dein Startindex N", "Your starting index N"), ("" + ("N = ") + rt.int(first)), rt.binding(self, "start"), new rt.Range(1, 30, true));
let $__builder3$2;
if (won) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, (((first === smallest) ? rt.text(("" + ("Gewonnen: Ab N = ") + rt.int(first) + (" liegt jedes Glied im Schlauch, für immer.")), ("" + ("You win: from N = ") + rt.int(first) + (" on, every term lies in the tube, forever."))) : rt.text(("" + ("Gewonnen. N = ") + rt.int(first) + (" ist nicht das kleinste, aber das wird auch nicht verlangt.")), ("" + ("You win. N = ") + rt.int(first) + (" is not the smallest, but nobody asks for that.")))) + ((self.round === 2) ? rt.text(" Bei jedem ε > 0 reicht ein N größer als 1/ε.", " For every ε > 0, any N greater than 1/ε works.") : "")));
let $__builder5;
if ((self.round < 2)) {
let $__builder6 = SeqButton(rt.text("Kleineres ε", "Smaller ε"), "arrow.right", undefined, (() => {
self.round = Math.min((self.round + 1), (rt.seq.count(SeqTubeVisual_rounds()) - 1));
self.start = 1;
}));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqButton(rt.text("Noch einmal", "Play again"), "arrow.counterclockwise", undefined, (() => {
self.round = 0;
self.start = 1;
}));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(1, $__builder9);
}
let $__builder10 = rt.v.block($__builder4, $__builder5);
$__builder3$2 = rt.v.either(0, $__builder10);
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.bad, ((rt.seq.count(outside) === 1) ? rt.text(("" + ("Ab N = ") + rt.int(first) + (" liegt noch das Glied mit n = ") + rt.int(rt.seq.at(outside, 0)) + (" draußen.")), ("" + ("From N = ") + rt.int(first) + (" on, the term with n = ") + rt.int(rt.seq.at(outside, 0)) + (" is still outside."))) : rt.text(("" + ("Ab N = ") + rt.int(first) + (" liegen noch ") + rt.int(rt.seq.count(outside)) + (" Glieder draußen. Schiebe N nach rechts.")), ("" + ("From N = ") + rt.int(first) + (" on, ") + rt.int(rt.seq.count(outside)) + (" terms are still outside. Move N to the right.")))));
let $__builder12 = $__builder11;
$__builder3$2 = rt.v.either(1, $__builder12);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3$2);
})), "success", won, ((_u$2, now) => now)), "selection", first);
return $__builder0$4;
}
export const SeqTubeLosesVisual = rt.struct("SeqTubeLosesVisual", 'view', [{ n: "center", w: 'State', d: () => 0.0 }, { n: "width", w: 'State', d: () => 0 }], { body: (self) => SeqTubeLosesVisual_body(self) });
export function SeqTubeLosesVisual_body(self) {
let eps = rt.seq.at([1.5, 0.5], self.width);
let upIn = (Math.abs((1 - self.center)) < (eps - 1e-9)); let downIn = (Math.abs(((-1) - self.center)) < (eps - 1e-9));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\varepsilon = 1{,}5\\)", "\\(\\varepsilon = 0{,}5\\)"], rt.binding(self, "width"));
let $__builder1 = SeqPlot(undefined, rt.text("Folge minus eins hoch n mit verschiebbarem Schlauch", "Sequence minus one to the n with a movable tube"), ((context, size) => {
let scale = SeqScale(new rt.Range(0.3, 20.5, true), new rt.Range((-2.6), 2.6, true), size);
Ctx_seqAxes(context, scale, [1, 5, 10, 15, 20], [(-2), (-1), 0, 1, 2]);
let top = SeqScale_y_2(scale, (self.center + eps)); let bottom = SeqScale_y_2(scale, (self.center - eps));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, top, (size.width - scale.left), (bottom - top))), rt.alpha(SeqColor_good(), 0.2));
Ctx_seqLine(context, rt.point(scale.left, SeqScale_y_2(scale, self.center)), rt.point(size.width, SeqScale_y_2(scale, self.center)), SeqColor_good(), 2, true);
$L1: for (const n of rt.iter(new rt.Range(1, 20, true))) {

let up = ((n % 2) === 0);
Ctx_seqDot(context, SeqScale_point(scale, n, (up ? 1 : (-1))), ((up ? upIn : downIn) ? SeqColor_good() : SeqColor_bad()));
}
}));
let $__builder2 = SeqSlider(rt.text("Vermuteter Grenzwert a", "Suspected limit a"), ("a = " + rt.seqNumber(self.center, 1)), rt.binding(self, "center"), new rt.Range((-2), 2, true), 0.1);
let $__builder3;
if ((upIn && downIn)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Bei ε = 1,5 passt alles hinein. Das genügt nicht: Du musst bei jedem ε gewinnen. Probiere ε = 0,5.", "With ε = 1.5 everything fits. That is not enough: you have to win for every ε. Try ε = 0.5."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((upIn || downIn)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text("Jedes zweite Glied liegt draußen, und das hört nie auf. Kein N hilft.", "Every second term lies outside, and that never ends. No N helps."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text("Alle Glieder liegen draußen.", "All terms lie outside."));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export const SeqRaceVisual = rt.struct("SeqRaceVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => SeqRaceVisual_body(self) });
export const SeqRaceVisual_ns = rt.lazy(() => [3, 5, 10, 20, 50, 100, 1000, 10000]);
export const SeqRaceVisual_Race = rt.struct("SeqRaceVisual_Race", 'plain', [{ n: "title" }, { n: "top" }, { n: "bottom" }, { n: "result" }]);
export function SeqRaceVisual_races(self) {
return [SeqRaceVisual_Race("\\(\\frac{3n^2+2n}{n^2-5}\\)", [["3n²", (($0) => ((3 * $0) * $0))], ["2n", (($0$2) => (2 * $0$2))]], [["n²", (($0$3) => ($0$3 * $0$3))], ["−5", ((_u) => (-5))]], rt.text("Oben bleibt 3n², unten n². Gleich stark, also entscheiden die Vorfaktoren: Grenzwert 3.", "On top 3n² remains, below n². Equally strong, so the coefficients decide: limit 3.")), SeqRaceVisual_Race("\\(\\frac{4n+1}{n^2+1}\\)", [["4n", (($0$4) => (4 * $0$4))], ["1", ((_u$2) => 1)]], [["n²", (($0$5) => ($0$5 * $0$5))], ["1", ((_u$3) => 1)]], rt.text("Oben bleibt 4n, unten n². Der Nenner ist stärker: Grenzwert 0.", "On top 4n remains, below n². The denominator is stronger: limit 0.")), SeqRaceVisual_Race("\\(\\frac{n^3}{2n^2+1}\\)", [["n³", (($0$6) => (($0$6 * $0$6) * $0$6))]], [["2n²", (($0$7) => ((2 * $0$7) * $0$7))], ["1", ((_u$4) => 1)]], rt.text("Oben bleibt n³, unten 2n². Der Zähler ist stärker: Der Bruch wächst über alle Grenzen.", "On top n³ remains, below 2n². The numerator is stronger: the fraction grows without bound."))];
}
export function SeqRaceVisual_body(self) {
let race = rt.seq.at(SeqRaceVisual_races(self), self.choice);
let n = rt.seq.at(SeqRaceVisual_ns(), Math.trunc(self.position));
let top = rt.seq.map(race.top, (($0) => [$0[0], ($0[1])(n)])); let bottom = rt.seq.map(race.bottom, (($0$2) => [$0$2[0], ($0$2[1])(n)]));
let quotient = (rt.seq.reduce(top, 0, (($0$3, $1) => ($0$3 + $1[1]))) / rt.seq.reduce(bottom, 0, (($0$4, $1$2) => ($0$4 + $1$2[1]))));
let $__builder0$4 = SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SeqRaceVisual_races(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0$5) => rt.kp($kp$, $0$5)); })()), rt.binding(self, "choice"));
let $__builder1$2 = rt.v.vstack(0, 8, (() => {
let $__builder0$2 = SeqRaceVisual_bar(self, rt.text("Zähler", "Numerator"), top, SeqColor_point());
let $__builder1 = SeqRaceVisual_bar(self, rt.text("Nenner", "Denominator"), bottom, SeqColor_good());
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$3 = rt.v.color(rt.v.font(rt.v.text(rt.text("Wert des Bruchs", "Value of the fraction")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$3 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.seqNumber(quotient, ((quotient < 1) ? 5 : 3))), rt.appFont(24, "display")), rt.color.ink);
return rt.v.block($__builder0$3, $__builder1$3, $__builder2);
}));
let $__builder3 = SeqSlider("n", ("n = " + rt.seqNumber(n, 0)), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(SeqRaceVisual_ns()) - 1), true));
let $__builder4 = SeqStatus(((self.position >= 6) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.position >= 6) ? race.result : rt.text("Die Balken zeigen, wie viel jeder Term beiträgt. Schiebe n nach rechts: Welche Terme verschwinden?", "The bars show how much each term contributes. Move n to the right: which terms vanish?")));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
}));
return $__builder0$4;
}
export function SeqRaceVisual_bar(self, title, terms, color) {
let total = rt.seq.reduce(terms, 0, (($0, $1) => ($0 + Math.abs($1[1]))));
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.vstack(0, 4, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$5 = rt.v.hstack(undefined, 2, (() => {
let $__builder0$4 = rt.v.each(rt.seq.indices(terms), (($k1) => $k1), ((index) => {
let share = (Math.abs(rt.seq.at(terms, index)[1]) / total);
let $__builder0$3 = rt.v.overlayOf(rt.v.frame(rt.v.fill(rt.v.rounded(6), ((index === 0) ? color : SeqColor_bad())), Math.max(1, ((geo.size.width - 2) * share))), undefined, (() => {
let $__builder0$2 = null;
if ((share > 0.09)) {
let $__builder1 = rt.v.fixed(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(terms, index)[0]), rt.appFont(14, "bold")), rt.color.white), 1));
let $__builder2 = $__builder1;
$__builder0$2 = rt.v.maybe($__builder2);
} else {
$__builder0$2 = rt.v.maybe(null);
}
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
}));
return $__builder0$5;
})), undefined, 34);
return rt.v.block($__builder0, $__builder1$2);
})), "ignore"), ((title + ": ") + rt.seq.joined(rt.seq.map(terms, (($0$2) => ("" + ($0$2[0]) + (" ") + rt.seqNumber(((Math.abs($0$2[1]) / total) * 100), 1) + (" %")))), ", ")));
}
export const SeqSandwichVisual = rt.struct("SeqSandwichVisual", 'view', [{ n: "first", w: 'State', d: () => 1.0 }], { body: (self) => SeqSandwichVisual_body(self) });
export function SeqSandwichVisual_body(self) {
let n0 = self.first;
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(undefined, rt.text("Sinus n durch n zwischen minus ein durch n und ein durch n", "Sine n over n between minus one over n and one over n"), ((context, size) => {
let scale = SeqScale(new rt.Range((n0 - 0.5), (n0 + 30.5), true), new rt.Range((-1.05), 1.05, true), size);
Ctx_seqAxes(context, scale, [Math.trunc(n0), (Math.trunc(n0) + 10), (Math.trunc(n0) + 20), (Math.trunc(n0) + 30)], [(-1), 0, 1]);
let upper = rt.paths.empty(); let lower = rt.paths.empty(); let area = rt.paths.empty();
let xs = rt.seq.map(rt.seq.stride(n0, (n0 + 30), 0.25, true), (($0) => $0));
(upper = rt.paths.lines(upper, rt.seq.map(xs, (($0$2) => SeqScale_point(scale, $0$2, (1 / $0$2))))));
(lower = rt.paths.lines(lower, rt.seq.map(xs, (($0$3) => SeqScale_point(scale, $0$3, ((-1) / $0$3))))));
(area = rt.paths.lines(area, rt.seq.concat(rt.seq.map(xs, (($0$4) => SeqScale_point(scale, $0$4, (1 / $0$4)))), rt.seq.map(rt.seq.reversed(xs), (($0$5) => SeqScale_point(scale, $0$5, ((-1) / $0$5)))))));
rt.ctx.fill(context, area, rt.alpha(SeqColor_good(), 0.18));
rt.ctx.stroke(context, upper, SeqColor_good(), 2.5);
rt.ctx.stroke(context, lower, SeqColor_good(), 2.5);
$L1: for (const n of rt.iter(new rt.Range(Math.trunc(n0), (Math.trunc(n0) + 30), true))) {

Ctx_seqDot(context, SeqScale_point(scale, n, (Math.sin(n) / n)), SeqColor_point(), 3.8);
}
Ctx_seqLabel(context, "1/n", rt.point(SeqScale_x_2(scale, (n0 + 3)), (SeqScale_y_2(scale, (1 / (n0 + 3))) - 12)), undefined, SeqColor_good(), 13, true);
Ctx_seqLabel(context, "−1/n", rt.point(SeqScale_x_2(scale, (n0 + 3)), (SeqScale_y_2(scale, ((-1) / (n0 + 3))) + 12)), undefined, SeqColor_good(), 13, true);
}));
let $__builder1 = SeqSlider(rt.text("Fenster ab n", "Window from n"), ("" + ("n = ") + rt.int(Math.trunc(self.first))), rt.binding(self, "first"), new rt.Range(1, 100, true));
let $__builder2 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Die blauen Punkte springen, aber sie verlassen den grünen Bereich nie. Am Anfang des Fensters reicht er von −") + rt.seqNumber((1 / n0), 3) + (" bis ") + rt.seqNumber((1 / n0), 3) + "."), ("" + ("The blue points jump, but they never leave the green region. At the start of the window it reaches from −") + rt.seqNumber((1 / n0), 3) + (" to ") + rt.seqNumber((1 / n0), 3) + ".")));
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
return $__builder0$2;
}
export const SeqGrowthVisual = rt.struct("SeqGrowthVisual", 'view', [{ n: "n", w: 'State', d: () => 2.0 }], { body: (self) => SeqGrowthVisual_body(self) });
export function SeqGrowthVisual_runners(self) {
let l = Math.log10(self.n);
return [["ln n", Math.log10(Math.log(self.n))], ["√n", (l / 2)], ["n³", (3 * l)], ["2ⁿ", (self.n * Math.log10(2))], ["n!", (rt.gammaLn((self.n + 1)) / Math.log(10))], ["nⁿ", (self.n * l)]];
}
export function SeqGrowthVisual_body(self) {
let sorted = rt.seq.map(rt.seq.sortedBy(rt.seq.enumerated(SeqGrowthVisual_runners(self)), (($0, $1) => rt.lt([$0[1][1], $0[0]], [$1[1][1], $1[0]]))), (() => { let $kp$ = (($k1) => $k1[1]); return (($0$2) => rt.kp($kp$, $0$2)); })());
let longest = Math.max((rt.opt(rt.seq.last(sorted), ($o2) => $o2[1]) ?? 1), 0.5);
let settled = (self.n >= 10);
let $__builder0$6 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$5 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 7, (() => {
let $__builder0$4 = rt.v.each(sorted, (($k3) => $k3[0]), ((runner) => {
let $__builder0$3 = rt.v.a11yChildren(rt.v.hstack(undefined, 10, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(runner[0]), rt.appFont(16, "bold")), rt.color.ink), 40, undefined, rt.al.leading);
let $__builder1 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$2 = rt.v.frame(rt.v.fill(rt.v.rounded(6), SeqGrowthVisual_color(self, runner[0])), Math.max(5, ((geo.size.width * Math.max(0, (runner[1] + 0.2))) / (longest + 0.2))));
return $__builder0$2;
})), undefined, 24);
let $__builder2 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(SeqGrowthVisual_value(self, runner[1])), rt.appFont(13, "semibold"))), rt.color.secondary), 82, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$3;
}));
return $__builder0$4;
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder1$2 = SeqSlider("n", ("" + ("n = ") + rt.int(Math.trunc(self.n))), rt.binding(self, "n"), new rt.Range(2, 60, true));
let $__builder2$2 = SeqStatus((settled ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (settled ? rt.text("Ab n = 10 ändert sich die Reihenfolge nicht mehr. Der Abstand wird nur noch größer.", "From n = 10 on the order no longer changes. The gaps only get bigger.") : rt.text("Oben steht der Langsamste. Ab welchem n überholt niemand mehr?", "The slowest is on top. From which n on does nobody overtake any more?")));
let $__builder3 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text("Die Balken zählen Nullen: doppelt so lang heißt doppelt so viele Stellen.", "The bars count zeros: twice as long means twice as many digits.")), rt.appFont(13)), rt.color.secondary), false, true);
return rt.v.block($__builder0$5, $__builder1$2, $__builder2$2, $__builder3);
})), "success", settled, ((_u, now) => now));
return $__builder0$6;
}
export function SeqGrowthVisual_color(self, name) {
$W2: { const $s1 = name;
if (rt.eq("ln n", $s1) || rt.eq("√n", $s1)) {
return rt.color.tertiary;
break $W2; }
if (rt.eq("n³", $s1)) {
return SeqColor_point();
break $W2; }
if (rt.eq("2ⁿ", $s1)) {
return SeqColor_good();
break $W2; }
{
return SeqColor_bad();
break $W2; }
}
}
export function SeqGrowthVisual_value(self, log) {
if ((log < 5)) {
return rt.seqNumber(Math.pow(10, log), ((log < 2) ? 2 : 0));
}
let exponent = Math.trunc(log);
let digits = rt.seq.joined(rt.seq.map(rt.int(exponent), (($0) => (rt.dictGet(rt.dict([["0", "⁰"], ["1", "¹"], ["2", "²"], ["3", "³"], ["4", "⁴"], ["5", "⁵"], ["6", "⁶"], ["7", "⁷"], ["8", "⁸"], ["9", "⁹"]]), $0) ?? ""))));
return ((rt.seqNumber(Math.pow(10, (log - exponent)), 1) + "·10") + digits);
}
export const SeqCompoundVisual = rt.struct("SeqCompoundVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }], { body: (self) => SeqCompoundVisual_body(self) });
export const SeqCompoundVisual_counts = rt.lazy(() => [1, 2, 4, 12, 365]);
export function SeqCompoundVisual_body(self) {
let count = rt.seq.at(SeqCompoundVisual_counts(), self.choice);
let rate = (1 + (1 / count));
let end = Math.pow(rate, count);
let $__builder0$3 = SeqCard((() => {
let $__builder0 = SeqChips(["1", "2", "4", "12", "365"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Kontostand im Lauf eines Jahres bei ") + rt.int(count) + (" Zinsterminen")), ("" + ("Balance over one year with ") + rt.int(count) + (" interest payments"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1, true), new rt.Range(0.8, 3, true), size);
Ctx_seqAxes(context, scale, [], [1, 2, 3]);
Ctx_seqLabel(context, rt.text("Januar", "January"), rt.point(scale.left, (size.height - 9)), rt.unit.leading);
Ctx_seqLabel(context, rt.text("Dezember", "December"), rt.point((size.width - 12), (size.height - 9)), rt.unit.trailing);
Ctx_seqLine(context, SeqScale_point(scale, 0, Math.E), SeqScale_point(scale, 1, Math.E), SeqColor_good(), 2, true);
Ctx_seqLabel(context, ("e ≈ " + rt.seqNumber(Math.E, 3)), rt.point((scale.left + 8), (SeqScale_y_2(scale, Math.E) - 10)), rt.unit.leading, SeqColor_good(), 13, true);
let stairs = rt.paths.empty();
(stairs = rt.paths.move(stairs, SeqScale_point(scale, 0, 1)));
$L1: for (const k of rt.iter(new rt.Range(1, count, true))) {

let x = (k / count);
(stairs = rt.paths.line(stairs, SeqScale_point(scale, x, Math.pow(rate, (k - 1)))));
(stairs = rt.paths.line(stairs, SeqScale_point(scale, x, Math.pow(rate, k))));
}
rt.ctx.stroke(context, stairs, SeqColor_point(), rt.strokeStyle(3, "round", "round"));
Ctx_seqDot(context, SeqScale_point(scale, 1, end), SeqColor_point(), 5.5);
}));
let $__builder2$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.math(("" + ("\\((1 + \\frac{1}{") + rt.int(count) + ("})^{") + rt.int(count) + ("}\\)")), 17), rt.color.ink);
let $__builder1$2 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((rt.seqNumber(end, 4) + " €")), rt.appFont(24, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, ((self.choice === 0) ? rt.text("Ein Zinstermin: Am Jahresende kommt einmal 1 Euro dazu. Teile den Zins auf mehr Termine auf.", "One payment: at the end of the year 1 euro is added once. Split the interest into more payments.") : ((self.choice < 4) ? rt.text("Mehr Termine bringen mehr, weil auch die Zinsen Zinsen bekommen. Aber der Gewinn wird kleiner.", "More payments earn more, because the interest earns interest too. But the gain gets smaller.") : rt.text("Selbst mit täglichem Zins bleibt der Betrag unter e. Diese Decke durchbricht keine Anzahl von Terminen.", "Even with daily interest the amount stays below e. No number of payments breaks through this ceiling."))));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3);
}));
return $__builder0$3;
}
export const SeqCobwebVisual = rt.struct("SeqCobwebVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "start", w: 'State', d: () => 1.0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => SeqCobwebVisual_body(self) });
export const SeqCobwebVisual_Rule = rt.struct("SeqCobwebVisual_Rule", 'plain', [{ n: "title" }, { n: "max" }, { n: "step" }, { n: "ticks" }, { n: "first" }, { n: "fixed" }, { n: "f" }]);
export const SeqCobwebVisual_rules = rt.lazy(() => [SeqCobwebVisual_Rule("\\(\\sqrt{2 + a_n}\\)", 4, 0.1, [0, 1, 2, 3, 4], 1, [2], (($0) => Math.sqrt((2 + $0)))), SeqCobwebVisual_Rule("\\(0{,}6\\,a_n + 100\\)", 400, 10, [0, 100, 200, 300, 400], 100, [250], (($0$2) => ((0.6 * $0$2) + 100))), SeqCobwebVisual_Rule("\\(a_n^2\\)", 2, 0.1, [0, 0.5, 1, 1.5, 2], 0.9, [0, 1], (($0$3) => ($0$3 * $0$3)))]);
export function SeqCobwebVisual_orbit(self, rule) {
let values = [self.start];
$L2: for (const $i1 of rt.iter(new rt.Range(0, self.steps, false))) {
 if (!((rt.seq.at(values, (rt.seq.count(values) - 1)) <= rule.max))) continue;
(values = rt.seq.append(values, rule.f(rt.seq.at(values, (rt.seq.count(values) - 1)))));
}
return values;
}
export function SeqCobwebVisual_body(self) {
let rule = rt.seq.at(SeqCobwebVisual_rules(), self.choice);
let values = SeqCobwebVisual_orbit(self, rule);
let last = rt.seq.at(values, (rt.seq.count(values) - 1));
let escaped = (last > rule.max);
let isFixed = rt.seq.some(rule.fixed, (($0) => (Math.abs(($0 - self.start)) < 1e-9)));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SeqCobwebVisual_rules(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.start = rt.seq.at(SeqCobwebVisual_rules(), $0$3).first;
self.steps = 0;
}) }));
let $__builder1 = SeqPlot(270, rt.text(("" + ("Spinnwebdiagramm, ") + rt.int(rt.seq.count(values)) + (" Glieder")), ("" + ("Cobweb diagram, ") + rt.int(rt.seq.count(values)) + (" terms"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, rule.max, true), new rt.Range(0, rule.max, true), size);
Ctx_seqAxes(context, scale, [], rule.ticks, 1);
$L2: for (const tick of rt.iter(rule.ticks)) {

Ctx_seqLabel(context, rt.seqNumber(tick, 1), rt.point(SeqScale_x_2(scale, tick), (size.height - 9)));
}
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, rule.max, rule.max), rt.color.tertiary, 2);
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.filter(rt.seq.map(rt.seq.stride(0.0, (rule.max * 1.0001), (rule.max / 100), true), (($0$4) => [$0$4, rule.f($0$4)])), (($0$5) => ($0$5[1] <= (rule.max * 1.02)))), (($0$6) => SeqScale_point(scale, $0$6[0], $0$6[1])))));
rt.ctx.stroke(context, curve, SeqColor_point(), 3);
$L3: for (const value of rt.iter(rule.fixed)) {

Ctx_seqDot(context, SeqScale_point(scale, value, value), SeqColor_good(), 5, true);
}
let web = rt.paths.empty();
(web = rt.paths.move(web, SeqScale_point(scale, self.start, 0)));
$L5: for (const $i4 of rt.iter(rt.seq.zip(values, rt.seq.dropFirst(values)))) {
if (!(true)) continue; let a = $i4[0]; let b = $i4[1];
(web = rt.paths.line(web, SeqScale_point(scale, a, Math.min(b, (rule.max * 1.04)))));
if ((b <= rule.max)) {
(web = rt.paths.line(web, SeqScale_point(scale, b, b)));
}
}
rt.ctx.stroke(context, web, SeqColor_bad(), rt.strokeStyle(2.2, undefined, "round"));
Ctx_seqDot(context, SeqScale_point(scale, self.start, 0), SeqColor_bad(), 5);
}));
let $__builder2 = SeqSlider(rt.text("Startwert a₁", "Starting value a₁"), rt.seqNumber(self.start, 1), ({ get: (() => self.start), set: (($0$7) => {
self.start = $0$7;
self.steps = 0;
}) }), new rt.Range(0, rule.max, true), rule.step);
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Nächstes Glied", "Next term"), "arrow.turn.up.right", ((!escaped) && (self.steps < 12)), (() => (self.steps = (self.steps + 1))));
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
let $__builder4 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.joined(rt.seq.map(rt.seq.suffix(values, 4), (($0$8) => (($0$8 > 99999) ? "…" : rt.seqNumber($0$8, ((self.choice === 1) ? 1 : 3))))), "  →  ")), rt.appFont(15, "semibold"))), rt.color.ink), 1), 0.7);
let $__builder5 = SeqStatus((escaped ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), SeqCobwebVisual_status(self, isFixed, escaped));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4, $__builder5);
})), "light", self.steps);
return $__builder0$3;
}
export function SeqCobwebVisual_status(self, isFixed, escaped) {
if (escaped) {
return rt.text("Die Folge läuft davon. Es gibt zwar den Fixpunkt 1, aber sie entfernt sich von ihm.", "The sequence runs away. The fixed point 1 exists, but the sequence moves away from it.");
}
if ((self.steps === 0)) {
return rt.text("Senkrecht zur blauen Kurve, dann waagerecht zur Diagonalen: So wird aus einem Glied das nächste.", "Go vertically to the blue curve, then horizontally to the diagonal: that turns one term into the next.");
}
if (isFixed) {
return rt.text("Der Startwert ist ein Fixpunkt. Die Folge bleibt für immer dort.", "The starting value is a fixed point. The sequence stays there forever.");
}
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return rt.text("Jeder Startwert führt zum Schnittpunkt bei 2. Probiere auch einen Startwert über 2.", "Every starting value leads to the intersection at 2. Also try a starting value above 2.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Das ist die Folge der Tabletten. Sie läuft auf den Schnittpunkt bei 250 zu.", "This is the pill sequence. It heads for the intersection at 250.");
break $W2; }
{
return ((self.start < 1) ? rt.text("Unter 1 geht es zum Fixpunkt 0. Probiere jetzt einen Startwert knapp über 1.", "Below 1 it goes to the fixed point 0. Now try a starting value just above 1.") : rt.text("Knapp über 1 entfernt sich die Folge vom Fixpunkt 1. Tippe weiter.", "Just above 1 the sequence moves away from the fixed point 1. Keep tapping."));
break $W2; }
}
}
export const SeqSubsequenceVisual = rt.struct("SeqSubsequenceVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }], { body: (self) => SeqSubsequenceVisual_body(self) });
export function SeqSubsequenceVisual_value(self, n) {
return ((((n % 2) === 0) ? 1 : (-1)) * (1 + (1 / n)));
}
export function SeqSubsequenceVisual_isPicked(self, n) {
return rt.seq.at([true, ((n % 2) === 0), ((n % 2) === 1), ((n % 3) === 0)], self.choice);
}
export function SeqSubsequenceVisual_body(self) {
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("alle", "all"), rt.text("gerade", "even"), rt.text("ungerade", "odd"), rt.text("jedes dritte", "every third")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(undefined, rt.text("Glieder der gewählten Teilfolge", "Terms of the chosen subsequence"), ((context, size) => {
let scale = SeqScale(new rt.Range(0.3, 30.5, true), new rt.Range((-2.2), 2.2, true), size);
Ctx_seqAxes(context, scale, [1, 10, 20, 30], [(-2), (-1), 0, 1, 2]);
$L2: for (const $i1 of rt.iter([[1.0, (self.choice !== 2)], [(-1.0), (self.choice !== 1)]])) {
if (!(true)) continue; let limit = $i1[0]; let shown = $i1[1]; if (!(shown)) continue;
Ctx_seqLine(context, SeqScale_point(scale, 0.3, limit), rt.point(size.width, SeqScale_y_2(scale, limit)), SeqColor_good(), 2, true);
}
$L3: for (const n of rt.iter(new rt.Range(1, 30, true))) {

Ctx_seqDot(context, SeqScale_point(scale, n, SeqSubsequenceVisual_value(self, n)), (SeqSubsequenceVisual_isPicked(self, n) ? SeqColor_point() : rt.alpha(rt.color.tertiary, 0.35)), (SeqSubsequenceVisual_isPicked(self, n) ? 4.6 : 3));
}
}));
let $__builder2 = SeqStatus((((self.choice === 1) || (self.choice === 2)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), rt.seq.at([rt.text("Die ganze Folge springt zwischen zwei Höhen und hat keinen Grenzwert. Wähle nur einen Teil der Glieder aus.", "The whole sequence jumps between two levels and has no limit. Pick only some of the terms."), rt.text("n = 2, 4, 6, …: Diese Teilfolge konvergiert gegen 1.", "n = 2, 4, 6, …: this subsequence converges to 1."), rt.text("n = 1, 3, 5, …: Diese Teilfolge konvergiert gegen −1.", "n = 1, 3, 5, …: this subsequence converges to −1."), rt.text("n = 3, 6, 9, …: Hier wechseln gerade und ungerade n ab. Diese Teilfolge springt weiter.", "n = 3, 6, 9, …: even and odd n alternate. This subsequence keeps jumping.")], self.choice));
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
return $__builder0$2;
}
export const SeqBisectVisual = rt.struct("SeqBisectVisual", 'view', [{ n: "stages", w: 'State', d: () => [SeqBisectVisual_Stage((-1), 1, 1)] }], { body: (self) => SeqBisectVisual_body(self) });
export const SeqBisectVisual_Stage = rt.struct("SeqBisectVisual_Stage", 'plain', [{ n: "low" }, { n: "high" }, { n: "index" }]);
export const SeqBisectVisual_limit = rt.lazy(() => 5000);
export const SeqBisectVisual_values = rt.lazy(() => rt.seq.map(new rt.Range(0, SeqBisectVisual_limit(), true), (($0) => Math.sin($0))));
export function SeqBisectVisual_next(stage, right) {
let middle = ((stage.low + stage.high) / 2);
let low = (right ? middle : stage.low); let high = (right ? stage.high : middle);
let $c1, index; if (!(($c1 = rt.seq.firstWhere(new rt.Range((stage.index + 1), SeqBisectVisual_limit(), true), (($0) => ((rt.seq.at(SeqBisectVisual_values(), $0) >= low) && (rt.seq.at(SeqBisectVisual_values(), $0) <= high)))), true) && $c1 != null && (index = $c1, true))) {
return null;
}
return SeqBisectVisual_Stage(low, high, index);
}
export function SeqBisectVisual_body(self) {
let stage = rt.seq.at(self.stages, (rt.seq.count(self.stages) - 1));
let middle = ((stage.low + stage.high) / 2);
let inside = rt.seq.filter(rt.seq.dropFirst(SeqBisectVisual_values()), (($0) => (($0 >= stage.low) && ($0 <= stage.high))));
let left = rt.seq.countWhere(inside, (($0$2) => ($0$2 < middle)));
let $__builder0$6 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(130, rt.text(("" + ("Glieder von sin n im Intervall von ") + rt.seqNumber(stage.low, 4) + (" bis ") + rt.seqNumber(stage.high, 4)), ("" + ("Terms of sin n in the interval from ") + rt.seqNumber(stage.low, 4) + (" to ") + rt.seqNumber(stage.high, 4))), ((context, size) => {
let inset = 26; let width = (size.width - (2 * inset));
function x(value) {
return (inset + ((width * (value - stage.low)) / (stage.high - stage.low)));
}
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(inset, 34, (width / 2), 56)), rt.alpha(SeqColor_point(), 0.12));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((inset + (width / 2)), 34, (width / 2), 56)), rt.alpha(SeqColor_good(), 0.14));
$L2: for (const $i1 of rt.iter(rt.seq.dropFirst(rt.seq.enumerated(SeqBisectVisual_values())))) {
if (!(true)) continue; let n = $i1[0]; let value$2 = $i1[1]; if (!(((value$2 >= stage.low) && (value$2 <= stage.high)))) continue;
let y = (40 + ((n * 37) % 45));
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((x(value$2) - 1.2), y, 2.4, 2.4)), rt.alpha(rt.color.ink, 0.55));
}
Ctx_seqLine(context, rt.point(x(middle), 28), rt.point(x(middle), 96), SeqColor_marker(), 4);
$L4: for (const $i3 of rt.iter([[stage.low, rt.unit.leading], [middle, rt.unit.center], [stage.high, rt.unit.trailing]])) {
if (!(true)) continue; let value$3 = $i3[0]; let anchor = $i3[1];
Ctx_seqLabel(context, rt.seqNumber(value$3, 4), rt.point((x(value$3) + (rt.eq(anchor, rt.unit.leading) ? (-12) : (rt.eq(anchor, rt.unit.trailing) ? 12 : 0))), 112), anchor, rt.color.ink, undefined, true);
}
Ctx_seqLabel(context, rt.text(("" + rt.int(left) + (" Glieder")), ("" + rt.int(left) + (" terms"))), rt.point((inset + (width / 4)), 18), undefined, SeqColor_point(), 13, true);
Ctx_seqLabel(context, rt.text(("" + rt.int((rt.seq.count(inside) - left)) + (" Glieder")), ("" + rt.int((rt.seq.count(inside) - left)) + (" terms"))), rt.point((inset + ((width * 3) / 4)), 18), undefined, SeqColor_good(), 13, true);
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Links", "Left"), "arrow.left", (rt.seq.count(self.stages) < 7), (() => SeqBisectVisual_step(self, false)));
let $__builder1 = SeqButton(rt.text("Rechts", "Right"), "arrow.right", (rt.seq.count(self.stages) < 7), (() => SeqBisectVisual_step(self, true)));
let $__builder2 = null;
if ((rt.seq.count(self.stages) > 1)) {
let $__builder3 = SeqResetButton((() => self.stages = [SeqBisectVisual_Stage((-1), 1, 1)]));
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe($__builder4);
} else {
$__builder2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = rt.v.vstack(0, 6, (() => {
let $__builder0$3 = rt.v.color(rt.v.font(rt.v.text(rt.text("Ausgewählte Glieder", "Chosen terms")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1$3 = (((self$) => ((content) => rt.v.layout(self$, content)))(rt.v.flowLayout(7, 7)))((() => {
let $__builder0$5 = rt.v.each(rt.seq.indices(self.stages), (($k5) => $k5), ((index) => {
let $__builder0$4 = rt.v.background(rt.v.pad(rt.v.pad(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((("" + ("n = ") + rt.int(rt.seq.at(self.stages, index).index) + (":  ")) + rt.seqNumber(rt.seq.at(SeqBisectVisual_values(), rt.seq.at(self.stages, index).index), 3, true))), rt.appFont(13, "semibold"))), rt.color.ink), "horizontal", 9), "vertical", 5), rt.v.fill(rt.v.capsule(), ((index === (rt.seq.count(self.stages) - 1)) ? rt.alpha(rt.color.brandYellow, 0.6) : rt.color.background)));
return $__builder0$4;
}));
return $__builder0$5;
}));
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder3$2 = SeqStatus(((rt.seq.count(self.stages) === 7) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((rt.seq.count(self.stages) === 7) ? rt.text("Die Intervalle ziehen sich auf einen Punkt zusammen, und die ausgewählten Glieder müssen mit. So entsteht eine konvergente Teilfolge.", "The intervals shrink to one point, and the chosen terms have to follow. That creates a convergent subsequence.") : rt.text("Wähle eine Hälfte. Gezählt sind die ersten 5000 Glieder von sin n. Aus jeder Hälfte nehmen wir ein Glied, das weiter hinten steht als das vorige.", "Pick a half. We count the first 5000 terms of sin n. From each half we take a term that comes later than the previous one.")));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2);
})), "light", rt.seq.count(self.stages));
return $__builder0$6;
}
export function SeqBisectVisual_step(self, right) {
{ let $c1, next; if (($c1 = SeqBisectVisual_next(rt.seq.at(self.stages, (rt.seq.count(self.stages) - 1)), right), true) && $c1 != null && (next = $c1, true)) {
(self.stages = rt.seq.append(self.stages, next));
} }
}
