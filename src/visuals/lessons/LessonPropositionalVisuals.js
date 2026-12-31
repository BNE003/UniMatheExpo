// Erzeugt mit `npm run port-visuals` aus LessonPropositionalVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function propMark(value) {
return (value ? rt.text("w", "T") : rt.text("f", "F"));
}
export const propRows = rt.lazy(() => [[true, true], [true, false], [false, true], [false, false]]);
export const PropCell = rt.struct("PropCell", 'view', [{ n: "text" }, { n: "color", d: () => rt.color.ink }, { n: "fill", d: () => rt.color.clear }, { n: "height", d: () => 38 }, { n: "label", d: () => "" }, { n: "action", d: () => null }], { body: (self) => PropCell_body(self) });
export function PropCell_body(self) {
let $__builder0;
{ let $c1, action; if (($c1 = self.action, true) && $c1 != null && (action = $c1, true)) {
let $__builder1 = rt.v.a11yLabel(rt.v.button(action, (() => {
let $__builder0$2 = rt.v.flex(rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.text(self.text), rt.appFont(16, "bold")), rt.color.navy), undefined, undefined, Infinity, (self.height - 6)), rt.v.fill(rt.v.rounded(9), rt.color.brandYellow)), undefined, undefined, Infinity, self.height);
return $__builder0$2;
})), ((self.label === "") ? self.text : ((self.label + ": ") + self.text)));
let $__builder2 = $__builder1;
$__builder0 = rt.v.either(0, $__builder2);
} else {
let $__builder3 = rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.text(self.text), rt.appFont(16, "semibold")), self.color), undefined, undefined, Infinity, self.height), rt.v.fill(rt.v.rounded(9), self.fill));
let $__builder4 = $__builder3;
$__builder0 = rt.v.either(1, $__builder4);
} }
return $__builder0;
}
export const PropPanel = rt.struct("PropPanel", 'view', [{ n: "content" }], { body: (self) => PropPanel_body(self) });
export function PropPanel_body(self) {
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(undefined, 2, (() => {
let $__builder0 = self.content;
return $__builder0;
})), 10), undefined, undefined, Infinity), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
return $__builder0$2;
}
export const PropVenn = rt.struct("PropVenn", 'plain', [{ n: "size" }, { n: "small", d: () => false }]);
export function PropVenn_radius(self) {
return Math.min((self.size.height * 0.39), (self.size.width * 0.27));
}
export function PropVenn_center(self) {
return rt.point((self.size.width / 2), (self.size.height * 0.53));
}
export function PropVenn_circle(self, dx) {
return rt.paths.ellipse(rt.paths.empty(), rt.rect(((PropVenn_center(self).x + dx) - PropVenn_radius(self)), (PropVenn_center(self).y - PropVenn_radius(self)), (2 * PropVenn_radius(self)), (2 * PropVenn_radius(self))));
}
export function PropVenn_a(self) {
return PropVenn_circle(self, ((-PropVenn_radius(self)) * 0.58));
}
export function PropVenn_b(self) {
return PropVenn_circle(self, (PropVenn_radius(self) * 0.58));
}
export function PropVenn_fill(self, field, context, color) {
let layer = context;
(layer = rt.ctx.clip(layer, PropVenn_a(self), undefined, (((field === 0) || (field === 1)) ? [] : "inverse")));
(layer = rt.ctx.clip(layer, PropVenn_b(self), undefined, (((field === 0) || (field === 2)) ? [] : "inverse")));
rt.ctx.fill(layer, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), self.size)), color);
}
export function PropVenn_outline(self, context) {
$L1: for (const path of rt.iter([PropVenn_a(self), PropVenn_b(self)])) {

rt.ctx.stroke(context, path, rt.alpha(rt.color.ink, 0.7), 2);
}
let text = (self.small ? 11 : 15);
let r = PropVenn_radius(self);
Ctx_seqLabel(context, "A", rt.point((PropVenn_center(self).x - (r * 1.35)), (PropVenn_center(self).y - (r * 0.98))), undefined, rt.color.ink, (text + 1), true);
Ctx_seqLabel(context, "B", rt.point((PropVenn_center(self).x + (r * 1.35)), (PropVenn_center(self).y - (r * 0.98))), undefined, rt.color.ink, (text + 1), true);
function put(n, x, y) {
Ctx_seqLabel(context, ("" + rt.int(n)), rt.point((PropVenn_center(self).x + (x * r)), (PropVenn_center(self).y + (y * r))), undefined, rt.color.ink, text, true);
}
put(6, 0, (-0.28));
put(12, 0, 0.28);
put(2, (-0.95), (-0.5));
put(4, (-1.25), (-0.08));
put(8, (-0.78), 0.08);
put(10, (-1.0), 0.52);
put(3, 0.95, (-0.35));
put(9, 0.95, 0.35);
let edge = (((self.size.width / 2) / r) - (self.small ? 0.16 : 0.24));
put(1, (-edge), (-0.75));
put(5, (-edge), 0.8);
put(7, edge, (-0.75));
put(11, edge, 0.8);
}
export const propFieldNumbers = rt.lazy(() => ["6, 12", "2, 4, 8, 10", "3, 9", "1, 5, 7, 11"]);
export function propFieldName(field) {
return rt.seq.at([rt.text("gerade und durch 3 teilbar", "even and divisible by 3"), rt.text("gerade, aber nicht durch 3 teilbar", "even but not divisible by 3"), rt.text("durch 3 teilbar, aber nicht gerade", "divisible by 3 but not even"), rt.text("weder gerade noch durch 3 teilbar", "neither even nor divisible by 3")], field);
}
export const PropTin = rt.struct("PropTin", 'view', [{ n: "upright" }, { n: "value" }, { n: "chosen", d: () => false }], { body: (self) => PropTin_body(self) });
export function PropTin_body(self) {
let $__builder0 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.overlay(rt.v.background(rt.v.frame(rt.v.canvas(undefined, undefined, undefined, ((context, size) => {
let w = size.width; let h = size.height;
let lid = rt.rect(6, 6, (w - 12), 34);
let can = rt.paths.empty();
(can = rt.paths.rounded(can, rt.rect(8, 22, (w - 16), (h - 30)), (rt.size(9, 9)).width));
rt.ctx.fill(context.v, can, rt.color.card);
rt.ctx.fill(context.v, can, rt.alpha(SeqColor_point(), (self.upright ? 0.9 : 0.3)));
rt.ctx.fill(context.v, rt.paths.ellipse(rt.paths.empty(), lid), rt.color.card);
rt.ctx.stroke(context.v, rt.paths.ellipse(rt.paths.empty(), lid), SeqColor_point(), 2.5);
if (self.upright) {
Ctx_seqLabel(context.v, (self.value ? rt.text("Nuss-", "Nut") : rt.text("Butter-", "Butter")), rt.point((w / 2), 54), undefined, rt.color.white, 13, true);
Ctx_seqLabel(context.v, rt.text("kekse", "cookies"), rt.point((w / 2), 70), undefined, rt.color.white, 13, true);
} else {
if (self.value) {
let r = 11;
rt.ctx.fill(context.v, rt.paths.ellipse(rt.paths.empty(), rt.rect(((w / 2) - (r * 1.5)), (23 - r), (r * 3), (2 * r))), SeqColor_bad());
Ctx_seqLabel(context.v, "!", rt.point((w / 2), 23), undefined, rt.color.white, 15, true);
}
Ctx_seqLabel(context.v, rt.text("Boden", "Bottom"), rt.point((w / 2), 54), undefined, rt.color.ink, 12, true);
Ctx_seqLabel(context.v, (self.value ? rt.text("Sticker", "sticker") : rt.text("leer", "empty")), rt.point((w / 2), 70), undefined, rt.color.ink, 12, true);
}
})), undefined, 92), rt.v.fill(rt.v.rounded(14), (self.chosen ? rt.alpha(rt.color.brandYellow, 0.55) : rt.color.clear))), rt.v.stroke(rt.v.rounded(14), (self.chosen ? rt.color.brandYellow : rt.color.clear), 3))), (self.upright ? (self.value ? rt.text("Dose mit Nusskeksen, Boden unsichtbar", "Tin of nut cookies, bottom hidden") : rt.text("Dose mit Butterkeksen, Boden unsichtbar", "Tin of butter cookies, bottom hidden")) : (self.value ? rt.text("Umgedrehte Dose mit Sticker, Sorte unsichtbar", "Upside-down tin with sticker, kind hidden") : rt.text("Umgedrehte Dose ohne Sticker, Sorte unsichtbar", "Upside-down tin without sticker, kind hidden"))));
return $__builder0;
}
export const propTinKinds = rt.lazy(() => [[true, true], [true, false], [false, true], [false, false]]);
export const PropTinsVisual = rt.struct("PropTinsVisual", 'view', [{ n: "picked", w: 'State', d: () => rt.set([]) }, { n: "checked", w: 'State', d: () => false }], { body: (self) => PropTinsVisual_body(self) });
export function PropTinsVisual_body(self) {
let needed = rt.set([0, 3]);
let safe = rt.sets.isSubset(needed, self.picked);
let $__builder0$6 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text("Wenn Nüsse drin sind, dann klebt unten ein Sticker.", "If there are nuts inside, then there is a sticker on the bottom.")), rt.appFont(15, "bold")), rt.color.ink), false, true);
let $__builder1 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((index) => {
let $__builder0$3 = rt.v.a11yTraits(rt.v.button((() => {
if (rt.seq.contains(self.picked, index)) {
(($t2) => (self.picked = $t2[0], $t2[1]))(rt.sets.remove(self.picked, index));
} else {
(($t3) => (self.picked = $t3[0], $t3[1]))(rt.sets.insert(self.picked, index));
}
self.checked = false;
}), (() => {
let $__builder0$2 = PropTin(rt.seq.at(propTinKinds(), index)[0], rt.seq.at(propTinKinds(), index)[1], rt.seq.contains(self.picked, index));
return $__builder0$2;
})), (rt.seq.contains(self.picked, index) ? "selected" : []));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqButton(rt.text("Reicht diese Auswahl?", "Is this choice enough?"), "magnifyingglass", ((!rt.seq.isEmpty(self.picked)) && (!self.checked)), (() => self.checked = true));
let $__builder1$2 = null;
if ((!rt.seq.isEmpty(self.picked))) {
let $__builder2 = SeqResetButton((() => {
self.picked = rt.set([]);
self.checked = false;
}));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$5, $__builder1$2);
}));
let $__builder3$2;
if ((!self.checked)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, (rt.seq.isEmpty(self.picked) ? rt.text("Tippe alle Dosen an, die du umdrehen willst.", "Tap every tin you want to turn over.") : ((rt.seq.count(self.picked) === 1) ? rt.text("Du willst 1 Dose umdrehen.", "You want to turn over 1 tin.") : rt.text(("" + ("Du willst ") + rt.int(rt.seq.count(self.picked)) + (" Dosen umdrehen.")), ("" + ("You want to turn over ") + rt.int(rt.seq.count(self.picked)) + (" tins."))))));
let $__builder5 = $__builder4;
$__builder3$2 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((!safe)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text("Das reicht nicht. Unter den Dosen, die du stehen lässt, kann sich noch ein Verstoß gegen die Regel verstecken.", "Not enough. A violation of the rule can still hide among the tins you leave alone."));
let $__builder7 = $__builder6;
$__builder3$2 = rt.v.either(0, rt.v.either(1, $__builder7));
} else if ((rt.seq.count(self.picked) > 2)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Damit bist du sicher, aber du drehst mehr um als nötig. Welche Dose kann die Regel gar nicht brechen?", "This is safe, but you turn over more than you need to. Which tin cannot break the rule at all?"));
let $__builder9 = $__builder8;
$__builder3$2 = rt.v.either(1, rt.v.either(0, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.good, rt.text("Genau diese beiden. Kannst du auch erklären, warum die anderen egal sind?", "Exactly these two. Can you also explain why the others do not matter?"));
let $__builder11 = $__builder10;
$__builder3$2 = rt.v.either(1, rt.v.either(1, $__builder11));
}
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2);
})), "selection", self.picked), "success", ((self.checked && safe) && (rt.seq.count(self.picked) === 2)), ((_u, now) => now));
return $__builder0$6;
}
export const PropTinCheckVisual = rt.struct("PropTinCheckVisual", 'view', [{ n: "tin", w: 'State', d: () => 0 }, { n: "hidden", w: 'State', d: () => 0 }, { n: "seen", w: 'State', d: () => rt.set([0]) }], { body: (self) => PropTinCheckVisual_body(self) });
export function PropTinCheckVisual_nuts(self, tin, hidden) {
return (rt.seq.at(propTinKinds(), tin)[0] ? rt.seq.at(propTinKinds(), tin)[1] : (hidden === 0));
}
export function PropTinCheckVisual_sticker(self, tin, hidden) {
return (rt.seq.at(propTinKinds(), tin)[0] ? (hidden === 0) : rt.seq.at(propTinKinds(), tin)[1]);
}
export function PropTinCheckVisual_broken(self, tin, hidden) {
return (PropTinCheckVisual_nuts(self, tin, hidden) && (!PropTinCheckVisual_sticker(self, tin, hidden)));
}
export function PropTinCheckVisual_decided(self, tin) {
let cases = rt.seq.filter(new rt.Range(0, 2, false), (($0) => rt.seq.contains(self.seen, ((2 * tin) + $0))));
return ((rt.seq.count(cases) === 2) || rt.seq.some(cases, (($0$2) => PropTinCheckVisual_broken(self, tin, $0$2))));
}
export function PropTinCheckVisual_show(self, newTin, newHidden) {
self.tin = newTin;
self.hidden = newHidden;
(($t1) => (self.seen = $t1[0], $t1[1]))(rt.sets.insert(self.seen, ((2 * newTin) + newHidden)));
}
export function PropTinCheckVisual_body(self) {
let upright = rt.seq.at(propTinKinds(), self.tin)[0];
let $__builder0$7 = rt.v.haptic(SeqCard((() => {
let $__builder0$5 = rt.v.hstack(0, 6, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((index) => {
let dangerous = (PropTinCheckVisual_broken(self, index, 0) || PropTinCheckVisual_broken(self, index, 1));
let $__builder0$3 = rt.v.button((() => PropTinCheckVisual_show(self, index, 0)), (() => {
let $__builder0$2 = rt.v.vstack(undefined, 5, (() => {
let $__builder0 = PropTin(rt.seq.at(propTinKinds(), index)[0], rt.seq.at(propTinKinds(), index)[1], (index === self.tin));
let $__builder1 = rt.v.color(rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(((!PropTinCheckVisual_decided(self, index)) ? "?" : (dangerous ? rt.text("umdrehen", "turn over") : rt.text("egal", "skip")))), rt.appFont(13, "bold")), 1), 0.8), ((!PropTinCheckVisual_decided(self, index)) ? rt.color.tertiary : (dangerous ? SeqColor_bad() : rt.color.secondary)));
return rt.v.block($__builder0, $__builder1);
}));
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.text((upright ? rt.text("Was könnte unten kleben?", "What could be on the bottom?") : rt.text("Was könnte drin sein?", "What could be inside?"))), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder2 = SeqChips((upright ? [rt.text("Sticker", "Sticker"), rt.text("kein Sticker", "No sticker")] : [rt.text("Nüsse", "Nuts"), rt.text("keine Nüsse", "No nuts")]), ({ get: (() => self.hidden), set: (($0) => PropTinCheckVisual_show(self, self.tin, $0)) }));
let $__builder3 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$6 = PropTinCheckVisual_value(self, rt.text("Nüsse", "Nuts"), PropTinCheckVisual_nuts(self, self.tin, self.hidden));
let $__builder1$3 = PropTinCheckVisual_value(self, "Sticker", PropTinCheckVisual_sticker(self, self.tin, self.hidden));
let $__builder2$2 = PropTinCheckVisual_value(self, rt.text("Regel", "Rule"), (!PropTinCheckVisual_broken(self, self.tin, self.hidden)));
return rt.v.block($__builder0$6, $__builder1$3, $__builder2$2);
}));
let $__builder4 = SeqStatus((PropTinCheckVisual_broken(self, self.tin, self.hidden) ? SeqStatus_Mood.bad : (rt.seq.every(new rt.Range(0, 4, false), ((self$) => ((tin) => PropTinCheckVisual_decided(self$, tin)))(self)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), PropTinCheckVisual_status(self));
return rt.v.block($__builder0$5, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "selection", ((2 * self.tin) + self.hidden));
return $__builder0$7;
}
export function PropTinCheckVisual_value(self, name, isTrue) {
return rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.vstack(undefined, 2, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(name), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(propMark(isTrue)), rt.appFont(20, "bold")), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity, 52), rt.v.fill(rt.v.rounded(12), rt.color.headerTint)), "combine");
}
export function PropTinCheckVisual_status(self) {
if (PropTinCheckVisual_broken(self, self.tin, self.hidden)) {
return rt.text("Nüsse wahr, Sticker falsch: Hier wäre die Regel gebrochen. Diese Dose musst du umdrehen.", "Nuts true, sticker false: here the rule would be broken. You have to turn this tin over.");
}
if (rt.seq.every(new rt.Range(0, 4, false), ((self$) => ((tin) => PropTinCheckVisual_decided(self$, tin)))(self))) {
return rt.text("Nur zwei Dosen können die Regel brechen: die mit Nüssen und die ohne Sticker.", "Only two tins can break the rule: the one with nuts and the one without a sticker.");
}
if ((!PropTinCheckVisual_decided(self, self.tin))) {
return rt.text("In diesem Fall ist die Regel eingehalten. Sieh dir auch den anderen Fall an.", "In this case the rule is kept. Look at the other case too.");
}
return (PropTinCheckVisual_broken(self, self.tin, (1 - self.hidden)) ? rt.text("Dieser Fall wäre in Ordnung, der andere nicht. Von außen siehst du nicht, welcher vorliegt.", "This case would be fine, the other would not. From outside you cannot tell which one it is.") : rt.text("In beiden Fällen ist die Regel eingehalten. Diese Dose kann sie nicht brechen.", "The rule is kept in both cases. This tin cannot break it."));
}
export const PropFieldsVisual = rt.struct("PropFieldsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "values", w: 'State', d: () => [false, false, false, false] }], { body: (self) => PropFieldsVisual_body(self) });
export const PropFieldsVisual_targets = rt.lazy(() => [[false, false, true, true], [true, false, false, false], [true, true, true, false], [false, true, true, false]]);
export function PropFieldsVisual_body(self) {
let target = rt.seq.at(PropFieldsVisual_targets(), self.choice);
let wrong = rt.seq.firstWhere(new rt.Range(0, 4, false), (($0) => !rt.eq(rt.seq.at(self.values, $0), rt.seq.at(target, $0))));
let $__builder0$6 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\neg A\\)", "\\(A \\land B\\)", "\\(A \\lor B\\)", rt.text("genau eins", "exactly one")], ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.values = [false, false, false, false];
}) }));
let $__builder1 = SeqPlot(190, rt.text("Zwei Kreise mit den Zahlen 1 bis 12. A: gerade, B: durch 3 teilbar.", "Two circles with the numbers 1 to 12. A: even, B: divisible by 3."), ((context, size) => {
let venn = PropVenn(size);
$L1: for (const field of rt.iter(new rt.Range(0, 4, false))) {
 if (!(rt.seq.at(self.values, field))) continue;
PropVenn_fill(venn, field, context, (rt.eq(wrong, null) ? rt.alpha(SeqColor_good(), 0.35) : rt.alpha(SeqColor_point(), 0.3)));
}
PropVenn_outline(venn, context);
}));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("A: n ist gerade,  B: n ist durch 3 teilbar", "A: n is even,  B: n is divisible by 3")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder3 = PropPanel((() => {
let $__builder0$3 = PropFieldsVisual_line(self, "A", (($0$3) => {
let $__builder0$2 = PropCell(propMark(rt.seq.at(propRows(), $0$3)[0]), undefined, undefined, 30);
return $__builder0$2;
}));
let $__builder1$2 = PropFieldsVisual_line(self, "B", (($0$4) => {
let $__builder0$4 = PropCell(propMark(rt.seq.at(propRows(), $0$4)[1]), undefined, undefined, 30);
return $__builder0$4;
}));
let $__builder2$2 = PropFieldsVisual_line(self, rt.seq.at(["¬A", "A ∧ B", "A ∨ B", rt.text("genau eins", "exactly 1")], self.choice), ((index) => {
let $__builder0$5 = PropCell(propMark(rt.seq.at(self.values, index)), undefined, undefined, 42, propFieldName(index), (() => (self.values = rt.setAt(self.values, index, !rt.seq.at(self.values, index)))));
return $__builder0$5;
}));
return rt.v.block($__builder0$3, $__builder1$2, $__builder2$2);
}));
let $__builder4;
{ let $c2, wrong$2; if (($c2 = wrong, true) && $c2 != null && (wrong$2 = $c2, true)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, (rt.seq.contains(self.values, true) ? rt.text(("" + ("Prüfe Spalte ") + rt.int((wrong$2 + 1)) + (": Die Zahlen ") + rt.seq.at(propFieldNumbers(), wrong$2) + (" sind ") + propFieldName(wrong$2) + (". Ist die Formel für sie wahr?")), ("" + ("Check column ") + rt.int((wrong$2 + 1)) + (": the numbers ") + rt.seq.at(propFieldNumbers(), wrong$2) + (" are ") + propFieldName(wrong$2) + (". Is the formula true for them?"))) : rt.text("Tippe auf die gelben Felder und stelle ein, wann die Formel wahr ist.", "Tap the yellow cells and set when the formula is true.")));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, rt.seq.at([rt.text("Richtig. „Nicht A“ färbt alles außerhalb von A, egal was B macht.", "Right. “Not A” colours everything outside A, whatever B does."), rt.text("Richtig. „Und“ färbt nur die Mitte, dort stimmt beides.", "Right. “And” colours only the middle, where both hold."), rt.text("Richtig. „Oder“ färbt drei Felder. Die Mitte mit 6 und 12 gehört dazu.", "Right. “Or” colours three fields. The middle with 6 and 12 is included."), rt.text("Richtig. Beim Entweder-oder fehlt die Mitte: 6 und 12 erfüllen beides.", "Right. With exclusive or the middle is missing: 6 and 12 satisfy both.")], self.choice));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
} }
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.values), "success", rt.eq(wrong, null), ((_u, now) => now));
return $__builder0$6;
}
export function PropFieldsVisual_line(self, title, cell) {
return rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(15, "bold")), rt.color.ink), 1), 0.7), 78, undefined, rt.al.leading);
let $__builder1 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), (($0) => {
let $__builder0$2 = cell($0);
return $__builder0$2;
}));
return rt.v.block($__builder0, $__builder1);
}));
}
export const PropColumnsVisual = rt.struct("PropColumnsVisual", 'view', [{ n: "stage", w: 'State', d: () => 0 }, { n: "guess", w: 'State', d: () => rt.seq.repeat(null, 8) }], { body: (self) => PropColumnsVisual_body(self) });
export const PropColumnsVisual_rows = rt.lazy(() => rt.seq.map(new rt.Range(0, 8, false), (($0) => [($0 < 4), (($0 % 4) < 2), (($0 % 2) === 0)])));
export function PropColumnsVisual_or(r) {
return (rt.seq.at(rt.seq.at(PropColumnsVisual_rows(), r), 0) || rt.seq.at(rt.seq.at(PropColumnsVisual_rows(), r), 1));
}
export function PropColumnsVisual_value(r) {
return (PropColumnsVisual_or(r) && (!rt.seq.at(rt.seq.at(PropColumnsVisual_rows(), r), 2)));
}
export function PropColumnsVisual_body(self) {
let open = rt.seq.filter(new rt.Range(0, 8, false), (($0) => rt.eq(rt.seq.at(self.guess, $0), null)));
let wrong = rt.seq.firstWhere(new rt.Range(0, 8, false), (($0$2) => (!rt.eq(rt.seq.at(self.guess, $0$2), null) && !rt.eq(rt.seq.at(self.guess, $0$2), PropColumnsVisual_value($0$2)))));
let $__builder0$9 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0$7 = PropPanel((() => {
let $__builder0$2 = rt.v.hstack(undefined, 4, (() => {
let $__builder0 = PropColumnsVisual_head(self, "A", 26);
let $__builder1 = PropColumnsVisual_head(self, "B", 26);
let $__builder2 = PropColumnsVisual_head(self, "C", 26);
let $__builder3 = PropColumnsVisual_head(self, "A ∨ B");
let $__builder4 = PropColumnsVisual_head(self, "¬C");
let $__builder5 = PropColumnsVisual_head(self, "F");
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
let $__builder1$4 = rt.v.each(new rt.Range(0, 8, false), (($k1) => $k1), ((r) => {
let $__builder0$6 = rt.v.hstack(undefined, 4, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 3, false), (($k2) => $k2), ((k) => {
let $__builder0$3 = rt.v.frame(PropCell(propMark(rt.seq.at(rt.seq.at(PropColumnsVisual_rows(), r), k)), rt.color.secondary, undefined, 32), 26);
return $__builder0$3;
}));
let $__builder1$2 = PropCell(((self.stage > 0) ? propMark(PropColumnsVisual_or(r)) : ""), rt.color.accentText, rt.color.card, 32);
let $__builder2$2 = PropCell(((self.stage > 1) ? propMark((!rt.seq.at(rt.seq.at(PropColumnsVisual_rows(), r), 2))) : ""), rt.color.accentText, rt.color.card, 32);
let $__builder3$2;
if ((self.stage > 1)) {
let $__builder4$2 = rt.v.overlayOf(PropCell((rt.opt(rt.seq.at(self.guess, r), propMark) ?? "?"), undefined, undefined, 32, rt.text(("" + ("Zeile ") + rt.int((r + 1))), ("" + ("Row ") + rt.int((r + 1)))), (() => self.guess = rt.setAt(self.guess, r, (!(rt.seq.at(self.guess, r) ?? false))))), undefined, (() => {
let $__builder0$5 = null;
if ((rt.eq(wrong, r) && rt.seq.isEmpty(open))) {
let $__builder1$3 = rt.v.pad(rt.v.stroke(rt.v.rounded(9), SeqColor_bad(), 3), "vertical", 2);
let $__builder2$3 = $__builder1$3;
$__builder0$5 = rt.v.maybe($__builder2$3);
} else {
$__builder0$5 = rt.v.maybe(null);
}
return $__builder0$5;
}));
let $__builder5$2 = $__builder4$2;
$__builder3$2 = rt.v.either(0, $__builder5$2);
} else {
let $__builder6 = PropCell("", undefined, rt.color.card, 32);
let $__builder7 = $__builder6;
$__builder3$2 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0$4, $__builder1$2, $__builder2$2, $__builder3$2);
}));
return $__builder0$6;
}));
return rt.v.block($__builder0$2, $__builder1$4);
}));
let $__builder1$6 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$8 = null;
if ((self.stage < 2)) {
let $__builder1$5 = SeqButton(((self.stage === 0) ? rt.text("Spalte A ∨ B ausfüllen", "Fill in column A ∨ B") : rt.text("Spalte ¬C ausfüllen", "Fill in column ¬C")), "arrow.right", undefined, (() => (self.stage = (self.stage + 1))));
let $__builder2$4 = $__builder1$5;
$__builder0$8 = rt.v.maybe($__builder2$4);
} else {
$__builder0$8 = rt.v.maybe(null);
}
let $__builder3$3 = null;
if ((self.stage > 0)) {
let $__builder4$3 = SeqResetButton((() => {
self.stage = 0;
self.guess = rt.seq.repeat(null, 8);
}));
let $__builder5$3 = $__builder4$3;
$__builder3$3 = rt.v.maybe($__builder5$3);
} else {
$__builder3$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$8, $__builder3$3);
}));
let $__builder2$5 = PropColumnsVisual_status(self, rt.seq.count(open), wrong);
return rt.v.block($__builder0$7, $__builder1$6, $__builder2$5);
})), "selection", self.guess), "success", (rt.seq.isEmpty(open) && rt.eq(wrong, null)), ((_u, now) => now));
return $__builder0$9;
}
export function PropColumnsVisual_head(self, title, width = null) {
return rt.v.frame(rt.v.flex(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "bold")), rt.color.ink), 1), undefined, undefined, (width ?? Infinity), 26), width);
}
export function PropColumnsVisual_status(self, open, wrong) {
let $__builder0;
if ((self.stage === 0)) {
let $__builder1 = SeqStatus(SeqStatus_Mood.neutral, rt.text("F steht für (A ∨ B) ∧ ¬C. Schätze zuerst: In wie vielen der acht Zeilen ist F wahr?", "F stands for (A ∨ B) ∧ ¬C. Guess first: in how many of the eight rows is F true?"));
let $__builder2 = $__builder1;
$__builder0 = rt.v.either(0, rt.v.either(0, rt.v.either(0, $__builder2)));
} else if ((self.stage === 1)) {
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, rt.text("A ∨ B ist nur falsch, wenn A und B beide falsch sind. Das sind die letzten zwei Zeilen.", "A ∨ B is false only if A and B are both false. Those are the last two rows."));
let $__builder4 = $__builder3;
$__builder0 = rt.v.either(0, rt.v.either(0, rt.v.either(1, $__builder4)));
} else if ((open > 0)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Jetzt du: F ist wahr, wenn in den beiden blauen Spalten w steht. Tippe auf die gelben Felder.", "Your turn: F is true if both blue columns show T. Tap the yellow cells."));
let $__builder6 = $__builder5;
$__builder0 = rt.v.either(0, rt.v.either(1, rt.v.either(0, $__builder6)));
} else { let $c1, wrong$2; if (($c1 = wrong, true) && $c1 != null && (wrong$2 = $c1, true)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Zeile ") + rt.int((wrong$2 + 1)) + (" stimmt noch nicht. Die blauen Spalten zeigen ") + propMark(PropColumnsVisual_or(wrong$2)) + (" und ") + propMark((!rt.seq.at(rt.seq.at(PropColumnsVisual_rows(), wrong$2), 2))) + (". Verbinde sie mit „und“.")), ("" + ("Row ") + rt.int((wrong$2 + 1)) + (" is not right yet. The blue columns show ") + propMark(PropColumnsVisual_or(wrong$2)) + (" and ") + propMark((!rt.seq.at(rt.seq.at(PropColumnsVisual_rows(), wrong$2), 2))) + (". Combine them with “and”."))));
let $__builder8 = $__builder7;
$__builder0 = rt.v.either(0, rt.v.either(1, rt.v.either(1, $__builder8)));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.good, rt.text("Richtig, F ist in drei Zeilen wahr. Du hast nie mehr als zwei Spalten auf einmal gebraucht.", "Right, F is true in three rows. You never needed more than two columns at a time."));
let $__builder10 = $__builder9;
$__builder0 = rt.v.either(1, $__builder10);
} }
return $__builder0;
}
export const PropRepairVisual = rt.struct("PropRepairVisual", 'view', [{ n: "third", w: 'State', d: () => false }, { n: "fourth", w: 'State', d: () => false }], { body: (self) => PropRepairVisual_body(self) });
export const PropRepairVisual_numbers = rt.lazy(() => ["4, 8, 12", "–", "2, 6, 10", "1, 3, 5, 7, 9, 11"]);
export function PropRepairVisual_body(self) {
let entries = [true, false, self.third, self.fourth];
let $__builder0$7 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text("Ist n durch 4 teilbar (A), dann ist n gerade (B).", "If n is divisible by 4 (A), then n is even (B).")), rt.appFont(15, "bold")), rt.color.ink), false, true);
let $__builder1$5 = PropPanel((() => {
let $__builder0$3 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$2 = PropRepairVisual_title(self, "A", 28);
let $__builder1 = PropRepairVisual_title(self, "B", 28);
let $__builder2 = PropRepairVisual_title(self, rt.text("Zahlen", "Numbers"), null);
let $__builder3 = PropRepairVisual_title(self, "A ⇒ B", 66);
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3);
}));
let $__builder1$4 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((r) => {
let breaks = ((!rt.seq.at(entries, r)) && (r !== 1));
let $__builder0$6 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.frame(PropCell(propMark(rt.seq.at(propRows(), r)[0]), rt.color.secondary), 28);
let $__builder1$2 = rt.v.frame(PropCell(propMark(rt.seq.at(propRows(), r)[1]), rt.color.secondary), 28);
let $__builder2$2 = rt.v.background(rt.v.flex(rt.v.color(rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.font(rt.v.text(((r === 1) ? rt.text("keine", "none") : rt.seq.at(PropRepairVisual_numbers(), r))), rt.appFont(15, "bold"))), 1), 0.8), (breaks ? SeqColor_bad() : ((r === 1) ? rt.color.tertiary : rt.color.ink))), undefined, undefined, Infinity, 32), rt.v.fill(rt.v.rounded(9), (breaks ? rt.alpha(SeqColor_bad(), 0.15) : rt.color.card)));
let $__builder3$3 = rt.v.frame(rt.v.group((() => {
let $__builder0$5;
if ((r === 2)) {
let $__builder1$3 = PropCell(propMark(self.third), undefined, undefined, undefined, rt.text("Zeile 3", "Row 3"), (() => (self.third = !self.third)));
let $__builder2$3 = $__builder1$3;
$__builder0$5 = rt.v.either(0, rt.v.either(0, $__builder2$3));
} else if ((r === 3)) {
let $__builder3$2 = PropCell(propMark(self.fourth), undefined, undefined, undefined, rt.text("Zeile 4", "Row 4"), (() => (self.fourth = !self.fourth)));
let $__builder4 = $__builder3$2;
$__builder0$5 = rt.v.either(0, rt.v.either(1, $__builder4));
} else {
let $__builder5 = PropCell(propMark(rt.seq.at(entries, r)));
let $__builder6 = $__builder5;
$__builder0$5 = rt.v.either(1, $__builder6);
}
return $__builder0$5;
})), 66);
return rt.v.block($__builder0$4, $__builder1$2, $__builder2$2, $__builder3$3);
}));
return $__builder0$6;
}));
return rt.v.block($__builder0$3, $__builder1$4);
}));
let $__builder2$4 = SeqStatus(((self.third && self.fourth) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), ((self.third && self.fourth) ? rt.text("Jetzt passt es: Bei jeder Zahl ist der Satz wahr. Nur mit w in beiden Zeilen bleibt ein richtiger Satz auch richtig.", "Now it works: the sentence is true for every number. Only with T in both rows does a correct sentence stay correct.") : (self.third ? rt.text("Jetzt würde die Zahl 3 den Satz widerlegen. Dabei sagt er über ungerade Zahlen gar nichts.", "Now the number 3 would refute the sentence. But it says nothing at all about odd numbers.") : (self.fourth ? rt.text("Jetzt würde die Zahl 6 den Satz widerlegen. Dabei hat niemand behauptet, dass jede gerade Zahl durch 4 teilbar ist.", "Now the number 6 would refute the sentence. But nobody claimed that every even number is divisible by 4.") : rt.text("Der Satz stimmt für jede Zahl. Mit dieser Tafel würden ihn neun Zahlen widerlegen. Ändere die gelben Einträge.", "The sentence holds for every number. With this table nine numbers would refute it. Change the yellow entries.")))));
return rt.v.block($__builder0, $__builder1$5, $__builder2$4);
})), "selection", [self.third, self.fourth]), "success", (self.third && self.fourth), ((_u, now) => now));
return $__builder0$7;
}
export function PropRepairVisual_title(self, text, width) {
return rt.v.frame(rt.v.flex(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(14, "bold")), rt.color.ink), 1), undefined, undefined, (width ?? Infinity), 26), width);
}
export const PropConverseVisual = rt.struct("PropConverseVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "n", w: 'State', d: () => 1.0 }], { body: (self) => PropConverseVisual_body(self) });
export function PropConverseVisual_body(self) {
let k = Math.trunc(self.n);
let a = ((k % 4) === 0); let b = ((k % 2) === 0);
let premise = rt.seq.at([a, b, (!a), (!b)], self.choice); let conclusion = rt.seq.at([b, a, (!b), (!a)], self.choice);
let broken = (premise && (!conclusion));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(A \\Rightarrow B\\)", "\\(B \\Rightarrow A\\)", "\\(\\neg A \\Rightarrow \\neg B\\)", "\\(\\neg B \\Rightarrow \\neg A\\)"], rt.binding(self, "choice"));
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at([rt.text("Wenn durch 4 teilbar, dann gerade.", "If divisible by 4, then even."), rt.text("Wenn gerade, dann durch 4 teilbar.", "If even, then divisible by 4."), rt.text("Wenn nicht durch 4 teilbar, dann nicht gerade.", "If not divisible by 4, then not even."), rt.text("Wenn nicht gerade, dann nicht durch 4 teilbar.", "If not even, then not divisible by 4.")], self.choice)), rt.appFont(15, "bold")), rt.color.ink), false, true);
let $__builder2 = SeqPlot(200, rt.text(("" + ("Kreis „durch 4 teilbar“ liegt ganz im Kreis „gerade“. Gewählt ist ") + rt.int(k) + "."), ("" + ("The circle “divisible by 4” lies inside the circle “even”. Selected: ") + rt.int(k) + ".")), ((context, size) => {
let outer = rt.rect((size.width * 0.16), 12, (size.width * 0.68), (size.height - 24));
let inner = rt.rect((size.width * 0.44), 46, (size.width * 0.33), (size.height - 92));
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), outer), rt.alpha(SeqColor_point(), 0.13));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), outer), SeqColor_point(), 2);
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), inner), rt.alpha(SeqColor_point(), 0.22));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), inner), SeqColor_point(), 2);
Ctx_seqLabel(context, rt.text("B: gerade", "B: even"), rt.point((size.width * 0.47), 32), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(context, rt.text("A: durch 4", "A: by 4"), rt.point(((r) => r.x + r.width / 2)(inner), (inner.y + 19)), undefined, rt.color.ink, 12, true);
let places = [[4, 0.525, 0.56], [8, 0.605, 0.56], [12, 0.69, 0.56], [2, 0.3, 0.34], [6, 0.25, 0.56], [10, 0.36, 0.7], [1, 0.07, 0.14], [3, 0.08, 0.5], [5, 0.07, 0.86], [7, 0.93, 0.14], [9, 0.92, 0.5], [11, 0.93, 0.86]];
$L2: for (const $i1 of rt.iter(places)) {
if (!(true)) continue; let number = $i1[0]; let x = $i1[1]; let y = $i1[2];
let point = rt.point((x * size.width), (y * size.height));
if ((number === k)) {
Ctx_seqDot(context, point, (broken ? SeqColor_bad() : SeqColor_marker()), 14);
}
Ctx_seqLabel(context, ("" + rt.int(number)), point, undefined, ((number === k) ? (broken ? rt.color.white : rt.color.navy) : rt.color.ink), 15, true);
}
}));
let $__builder3 = SeqSlider(rt.text("Zahl testen", "Test a number"), ("" + ("n = ") + rt.int(k)), rt.binding(self, "n"), new rt.Range(1, 12, true));
let $__builder4 = SeqStatus((broken ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), PropConverseVisual_status(self, k, premise, conclusion));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.n);
return $__builder0$2;
}
export function PropConverseVisual_status(self, k, premise, conclusion) {
if ((premise && (!conclusion))) {
return rt.text(("" + ("Gegenbeispiel gefunden: Bei ") + rt.int(k) + (" ist die Voraussetzung wahr und die Folgerung falsch. Der Satz gilt nicht für alle Zahlen.")), ("" + ("Counterexample found: for ") + rt.int(k) + (" the premise is true and the conclusion false. The sentence does not hold for all numbers.")));
}
let keep = (((self.choice === 0) || (self.choice === 3)) ? rt.text(" Brechen könnte ihn nur eine ungerade Zahl, die durch 4 teilbar ist.", " Only an odd number divisible by 4 could break it.") : rt.text(" Suche weiter.", " Keep looking."));
return ((premise ? rt.text(("" + ("Bei ") + rt.int(k) + (" ist beides wahr, der Satz hält.")), ("" + ("For ") + rt.int(k) + (" both parts are true, the sentence holds."))) : rt.text(("" + ("Bei ") + rt.int(k) + (" ist die Voraussetzung falsch, der Satz sagt hier nichts.")), ("" + ("For ") + rt.int(k) + (" the premise is false, the sentence says nothing here.")))) + keep);
}
export const PropMorganVisual = rt.struct("PropMorganVisual", 'view', [{ n: "left", w: 'State', d: () => 0 }, { n: "right", w: 'State', d: () => 0 }], { body: (self) => PropMorganVisual_body(self) });
export const PropMorganVisual_targets = rt.lazy(() => [[false, true, true, true], [false, false, false, true]]);
export const PropMorganVisual_candidates = rt.lazy(() => [[false, false, false, true], [false, true, true, true]]);
export function PropMorganVisual_body(self) {
let target = rt.seq.at(PropMorganVisual_targets(), self.left); let candidate = rt.seq.at(PropMorganVisual_candidates(), self.right);
let different = rt.seq.filter(new rt.Range(0, 4, false), (($0) => !rt.eq(rt.seq.at(target, $0), rt.seq.at(candidate, $0))));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Diese Verneinung …", "This negation …")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips(["\\(\\neg(A \\land B)\\)", "\\(\\neg(A \\lor B)\\)"], rt.binding(self, "left"));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("… vergleichen mit", "… compared with")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder3 = SeqChips(["\\(\\neg A \\land \\neg B\\)", "\\(\\neg A \\lor \\neg B\\)"], rt.binding(self, "right"));
let $__builder4 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = PropMorganVisual_picture(self, target, [], rt.seq.at(["¬(A ∧ B)", "¬(A ∨ B)"], self.left));
let $__builder1$2 = PropMorganVisual_picture(self, candidate, different, rt.seq.at(["¬A ∧ ¬B", "¬A ∨ ¬B"], self.right));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder5 = rt.v.color(rt.v.font(rt.v.text(rt.text("A: n ist gerade,  B: n ist durch 3 teilbar", "A: n is even,  B: n is divisible by 3")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder6;
if (rt.seq.isEmpty(different)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, ((self.left === 0) ? rt.text("Dieselben Felder. „Nicht beides“ heißt: Mindestens eines fehlt. Aus „und“ ist „oder“ geworden.", "The same fields. “Not both” means at least one is missing. “And” has become “or”.") : rt.text("Dieselben Felder. „Keines von beiden“ heißt: A fehlt und B fehlt. Aus „oder“ ist „und“ geworden.", "The same fields. “Neither” means A is missing and B is missing. “Or” has become “and”.")));
let $__builder8 = $__builder7;
$__builder6 = rt.v.either(0, $__builder8);
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.bad, rt.text("Die orangen Felder stimmen nicht überein. Teste n = 4: gerade, aber nicht durch 3 teilbar. Eine Formel ist wahr, die andere falsch.", "The orange fields do not match. Test n = 4: even but not divisible by 3. One formula is true, the other false."));
let $__builder10 = $__builder9;
$__builder6 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "success", rt.seq.isEmpty(different), ((_u, now) => now));
return $__builder0$3;
}
export function PropMorganVisual_picture(self, values, different, title) {
return rt.v.flex(rt.v.vstack(undefined, 5, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(15, "bold")), rt.color.ink);
let $__builder1 = SeqPlot(112, ((title + ": ") + rt.seq.joined(rt.seq.map(rt.seq.filter(new rt.Range(0, 4, false), (($0) => rt.seq.at(values, $0))), propFieldName), "; ")), ((context, size) => {
let venn = PropVenn(size, true);
$L1: for (const field of rt.iter(new rt.Range(0, 4, false))) {

if (rt.seq.contains(different, field)) {
PropVenn_fill(venn, field, context, rt.alpha(SeqColor_bad(), (rt.seq.at(values, field) ? 0.5 : 0.22)));
} else if (rt.seq.at(values, field)) {
PropVenn_fill(venn, field, context, rt.alpha(SeqColor_point(), 0.3));
}
}
PropVenn_outline(venn, context);
}));
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity);
}
export const PropNormalVisual = rt.struct("PropNormalVisual", 'view', [{ n: "values", w: 'State', d: () => [true, true, true, false, true, false, false, false] }], { body: (self) => PropNormalVisual_body(self) });
export const PropNormalVisual_rows = rt.lazy(() => rt.seq.map(new rt.Range(0, 8, false), (($0) => [($0 < 4), (($0 % 4) < 2), (($0 % 2) === 0)])));
export const PropNormalVisual_presets = rt.lazy(() => [[true, true, true, false, true, false, false, false], [false, false, false, true, false, true, true, false]]);
export function PropNormalVisual_bracket(self, r) {
return rt.seq.joined(rt.seq.map(rt.seq.zip(["A", "B", "C"], rt.seq.at(PropNormalVisual_rows(), r)), ((name, isTrue) => ((isTrue === rt.seq.at(self.values, r)) ? name : ("¬" + name)))), (rt.seq.at(self.values, r) ? " ∧ " : " ∨ "));
}
export function PropNormalVisual_body(self) {
let ones = rt.seq.count(rt.seq.filter(self.values, (($0) => $0)));
let $__builder0$9 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("mindestens zwei", "at least two"), rt.text("genau eine", "exactly one")], ({ get: (() => (rt.seq.firstIndex(PropNormalVisual_presets(), self.values) ?? (-1))), set: (($0$2) => self.values = rt.seq.at(PropNormalVisual_presets(), $0$2)) }));
let $__builder1$5 = PropPanel((() => {
let $__builder0$4 = rt.v.hstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.each(["A", "B", "C"], (($k1) => $k1), ((name) => {
let $__builder0$2 = PropNormalVisual_head(self, name, 24);
return $__builder0$2;
}));
let $__builder1 = PropNormalVisual_head(self, "F", 46);
let $__builder2 = PropNormalVisual_head(self, rt.text("ergibt", "gives"), null);
return rt.v.block($__builder0$3, $__builder1, $__builder2);
}));
let $__builder1$4 = rt.v.each(new rt.Range(0, 8, false), (($k2) => $k2), ((r) => {
let $__builder0$8 = rt.v.hstack(undefined, 4, (() => {
let $__builder0$6 = rt.v.each(new rt.Range(0, 3, false), (($k3) => $k3), ((k) => {
let $__builder0$5 = rt.v.frame(PropCell(propMark(rt.seq.at(rt.seq.at(PropNormalVisual_rows(), r), k)), rt.color.secondary, undefined, 34), 24);
return $__builder0$5;
}));
let $__builder1$2 = rt.v.frame(PropCell(propMark(rt.seq.at(self.values, r)), undefined, undefined, 34, rt.text(("" + ("Zeile ") + rt.int((r + 1))), ("" + ("Row ") + rt.int((r + 1)))), (() => (self.values = rt.setAt(self.values, r, !rt.seq.at(self.values, r))))), 46);
let $__builder2$2 = rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.hstack(undefined, 6, (() => {
let $__builder0$7 = rt.v.color(rt.v.font(rt.v.text((rt.seq.at(self.values, r) ? "DNF" : rt.text("KNF", "CNF"))), rt.appFont(11, "bold")), (rt.seq.at(self.values, r) ? rt.color.accentText : rt.color.secondary));
let $__builder1$3 = rt.v.color(rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(PropNormalVisual_bracket(self, r)), rt.appFont(15, "bold")), 1), 0.75), (rt.seq.at(self.values, r) ? rt.color.accentText : rt.color.ink));
return rt.v.block($__builder0$7, $__builder1$3);
})), undefined, undefined, Infinity, 28), rt.v.fill(rt.v.rounded(9), (rt.seq.at(self.values, r) ? rt.color.accentSoft : rt.color.card))), "combine");
return rt.v.block($__builder0$6, $__builder1$2, $__builder2$2);
}));
return $__builder0$8;
}));
return rt.v.block($__builder0$4, $__builder1$4);
}));
let $__builder2$3 = SeqStatus(((ones === 7) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((ones === 8) ? rt.text("F ist immer wahr. Es gibt keine falsche Zeile, also auch keine Klausel für die KNF.", "F is always true. There is no false row, so there is no clause for the CNF.") : ((ones === 0) ? rt.text("F ist immer falsch. Es gibt keine wahre Zeile, also auch keine Klammer für die DNF.", "F is always false. There is no true row, so there is no bracket for the DNF.") : ((ones === 7) ? rt.text("Geschafft: Die KNF besteht aus einer einzigen Klausel. Sie ist nur in der einen falschen Zeile falsch.", "Done: the CNF consists of a single clause. It is false only in the one false row.") : rt.text(("" + ("Die DNF hat ") + ((ones === 1) ? "eine Klammer" : ("" + rt.int(ones) + (" Klammern"))) + (", die KNF ") + rt.int((8 - ones)) + (" Klauseln. Tippe auf F, bis die KNF nur noch eine Klausel hat.")), ("" + ("The DNF has ") + ((ones === 1) ? "one bracket" : ("" + rt.int(ones) + (" brackets"))) + (", the CNF ") + rt.int((8 - ones)) + (" clauses. Tap F until the CNF has only one clause left.")))))));
return rt.v.block($__builder0, $__builder1$5, $__builder2$3);
})), "selection", self.values);
return $__builder0$9;
}
export function PropNormalVisual_head(self, title, width) {
return rt.v.frame(rt.v.flex(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "bold")), rt.color.ink), 1), undefined, undefined, (width ?? Infinity), 26), width);
}
export const PropCircuitVisual = rt.struct("PropCircuitVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "input", w: 'State', d: () => 0 }, { n: "tested", w: 'State', d: () => rt.set([0]) }], { body: (self) => PropCircuitVisual_body(self) });
export const PropCircuitVisual_Design = rt.struct("PropCircuitVisual_Design", 'plain', [{ n: "title" }, { n: "and" }, { n: "notN" }, { n: "notS" }, { n: "term" }]);
export const PropCircuitVisual_designs = rt.lazy(() => [PropCircuitVisual_Design("\\(n \\cdot s\\)", true, false, false, "n · s"), PropCircuitVisual_Design("\\(n + s\\)", false, false, false, "n + s"), PropCircuitVisual_Design("\\(n \\cdot \\overline{s}\\)", true, false, true, "n · s̄"), PropCircuitVisual_Design("\\(\\overline{n} + s\\)", false, true, false, "n̄ + s")]);
export function PropCircuitVisual_lamp(self, index) {
let design = rt.seq.at(PropCircuitVisual_designs(), self.choice);
let n = !rt.eq(rt.seq.at(propRows(), index)[0], design.notN); let s = !rt.eq(rt.seq.at(propRows(), index)[1], design.notS);
return (design.and ? (n && s) : (n || s));
}
export function PropCircuitVisual_alarm(self, index) {
return (rt.seq.at(propRows(), index)[0] && (!rt.seq.at(propRows(), index)[1]));
}
export function PropCircuitVisual_body(self) {
let design = rt.seq.at(PropCircuitVisual_designs(), self.choice);
let wrong = rt.seq.firstWhere(new rt.Range(0, 4, false), (($0) => (rt.seq.contains(self.tested, $0) && !rt.eq(PropCircuitVisual_lamp(self, $0), PropCircuitVisual_alarm(self, $0)))));
let $__builder0$7 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(PropCircuitVisual_designs(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.input = 0;
self.tested = rt.set([0]);
}) }));
let $__builder1 = SeqPlot(170, rt.text(("" + ("Schaltung mit den Eingängen n und s. Die Lampe ist ") + (PropCircuitVisual_lamp(self, self.input) ? "an" : "aus") + "."), ("" + ("Circuit with inputs n and s. The lamp is ") + (PropCircuitVisual_lamp(self, self.input) ? "on" : "off") + ".")), ((context, size) => PropCircuitVisual_draw(self, design, context, size)));
let $__builder2$3 = PropPanel((() => {
let $__builder0$3 = PropCircuitVisual_line(self, rt.text("n: Nüsse", "n: nuts"), ((index) => {
let $__builder0$2 = PropCell((rt.seq.at(propRows(), index)[0] ? "1" : "0"), undefined, undefined, 26);
return $__builder0$2;
}));
let $__builder1$2 = PropCircuitVisual_line(self, rt.text("s: Sticker", "s: sticker"), ((index$2) => {
let $__builder0$4 = PropCell((rt.seq.at(propRows(), index$2)[1] ? "1" : "0"), undefined, undefined, 26);
return $__builder0$4;
}));
let $__builder2 = PropCircuitVisual_line(self, rt.text("Lampe soll", "lamp should"), ((index$3) => {
let $__builder0$5 = PropCell((PropCircuitVisual_alarm(self, index$3) ? "1" : "0"), undefined, undefined, 26);
return $__builder0$5;
}));
let $__builder3$2 = PropCircuitVisual_line(self, rt.text("Lampe ist", "lamp is"), ((index$4) => {
let $__builder0$6;
if (rt.seq.contains(self.tested, index$4)) {
let $__builder1$3 = rt.v.tap(rt.v.overlay(PropCell((PropCircuitVisual_lamp(self, index$4) ? "1" : "0"), ((PropCircuitVisual_lamp(self, index$4) === PropCircuitVisual_alarm(self, index$4)) ? SeqColor_good() : SeqColor_bad()), rt.alpha(((PropCircuitVisual_lamp(self, index$4) === PropCircuitVisual_alarm(self, index$4)) ? SeqColor_good() : SeqColor_bad()), 0.16), 34), rt.v.stroke(rt.v.rounded(9), ((index$4 === self.input) ? rt.color.brandYellow : rt.color.clear), 3)), undefined, (() => self.input = index$4));
let $__builder2$2 = $__builder1$3;
$__builder0$6 = rt.v.either(0, $__builder2$2);
} else {
let $__builder3 = PropCell("?", undefined, undefined, 34, rt.text(("" + ("Spalte ") + rt.int((index$4 + 1)) + (" testen")), ("" + ("Test column ") + rt.int((index$4 + 1)))), (() => {
self.input = index$4;
(($t2) => (self.tested = $t2[0], $t2[1]))(rt.sets.insert(self.tested, index$4));
}));
let $__builder4 = $__builder3;
$__builder0$6 = rt.v.either(1, $__builder4);
}
return $__builder0$6;
}));
return rt.v.block($__builder0$3, $__builder1$2, $__builder2, $__builder3$2);
}));
let $__builder3$3;
if ((rt.seq.count(self.tested) < 4)) {
let $__builder4$2 = SeqStatus((rt.eq(wrong, null) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad), (rt.eq(wrong, null) ? rt.text("Bis hierher passt es. Tippe auf die Fragezeichen und teste alle vier Eingaben.", "So far it fits. Tap the question marks and test all four inputs.") : rt.text("Im orangen Fall zeigt die Lampe das Falsche. Ein einziger solcher Fall genügt, und die Schaltung ist unbrauchbar.", "In the orange case the lamp is wrong. A single such case is enough to rule the circuit out.")));
let $__builder5 = $__builder4$2;
$__builder3$3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if (rt.eq(wrong, null)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle vier Eingaben stimmen: Die Lampe leuchtet genau bei Nüssen ohne Sticker.", "All four inputs are correct: the lamp lights exactly for nuts without a sticker."));
let $__builder7 = $__builder6;
$__builder3$3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, ((self.choice === 3) ? rt.text("Überall das Gegenteil. Diese Lampe leuchtet genau dann, wenn die Regel eingehalten ist.", "The opposite everywhere. This lamp lights exactly when the rule is kept.") : rt.text("Die orangen Fälle stimmen nicht. Probiere eine andere Schaltung.", "The orange cases are wrong. Try another circuit.")));
let $__builder9 = $__builder8;
$__builder3$3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2$3, $__builder3$3);
})), "selection", self.input), "success", ((rt.seq.count(self.tested) === 4) && rt.eq(wrong, null)), ((_u, now) => now));
return $__builder0$7;
}
export function PropCircuitVisual_line(self, title, cell) {
return rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "bold")), rt.color.ink), 1), 0.7), 84, undefined, rt.al.leading);
let $__builder1 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), (($0) => {
let $__builder0$2 = cell($0);
return $__builder0$2;
}));
return rt.v.block($__builder0, $__builder1);
}));
}
export function PropCircuitVisual_draw(self, design, context, size) {
let top = 52; let bottom = 118; let middle = 85;
let left = 44; let gate = rt.rect((size.width * 0.52), 34, 56, 102);
let row = rt.seq.at(propRows(), self.input);
function wire(on) {
return (on ? SeqColor_point() : rt.alpha(rt.color.tertiary, 0.7));
}
function inlet(name, value, negated, y) {
Ctx_seqLabel(context, ((name + " = ") + (value ? "1" : "0")), rt.point((left - 34), y), rt.unit.leading, rt.color.ink, 14, true);
let start = rt.point((left + 8), y); let end = rt.point(gate.x, y);
if (!(negated)) {
return Ctx_seqLine(context, start, end, wire(value), 3);
}
let box = rt.rect((((start.x + end.x) / 2) - 22), (y - 17), 34, 34);
Ctx_seqLine(context, start, rt.point(box.x, y), wire(value), 3);
Ctx_seqLine(context, rt.point((((r) => r.x + r.width)(box) + 9), y), end, wire((!value)), 3);
block(box, "1");
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect(((r) => r.x + r.width)(box), (y - 4.5), 9, 9)), rt.color.ink, 2);
}
function block(rect, text) {
let path = rt.paths.rounded(rt.paths.empty(), rect, 6);
rt.ctx.fill(context, path, rt.color.card);
rt.ctx.stroke(context, path, rt.color.ink, 2);
Ctx_seqLabel(context, text, rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, rt.color.ink, 18, true);
}
inlet("n", row[0], design.notN, top);
inlet("s", row[1], design.notS, bottom);
block(gate, (design.and ? "&" : "≥1"));
let on$2 = PropCircuitVisual_lamp(self, self.input);
let bulb = rt.point((size.width - 38), middle);
Ctx_seqLine(context, rt.point(((r) => r.x + r.width)(gate), middle), rt.point((bulb.x - 20), middle), wire(on$2), 3);
if (on$2) {
Ctx_seqDot(context, bulb, rt.alpha(SeqColor_marker(), 0.4), 29);
}
Ctx_seqDot(context, bulb, (on$2 ? SeqColor_marker() : rt.color.card), 20);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((bulb.x - 20), (bulb.y - 20), 40, 40)), rt.color.ink, 2);
Ctx_seqLabel(context, (on$2 ? "1" : "0"), bulb, undefined, (on$2 ? rt.color.navy : rt.color.ink), 17, true);
Ctx_seqLabel(context, rt.text("Lampe", "Lamp"), rt.point(bulb.x, (bulb.y + 42)), undefined, rt.color.secondary, 13, true);
}
