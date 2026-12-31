// Erzeugt mit `npm run port-visuals` aus LessonHomomorphismVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function homoSet(values) {
return (("{" + rt.seq.joined(rt.seq.map(values, ((value) => rt.int(value))), ", ")) + "}");
}
export function homoTight(text) {
return text.replaceAll(" ", " ");
}
export function Ctx_homoTag(self, text, center, width, height = 32, fill, ink, size = 15) {
let shape = rt.paths.rounded(rt.paths.empty(), rt.rect((center.x - (width / 2)), (center.y - (height / 2)), width, height), 9);
rt.ctx.fill(self, shape, fill);
rt.ctx.stroke(self, shape, rt.color.border, 1);
Ctx_seqLabel(self, text, center, undefined, ink, size, true);
}
export function Ctx_homoArrow(self, a, b, color, width = 2.5) {
let angle = Math.atan2((b.y - a.y), (b.x - a.x));
Ctx_seqLine(self, a, b, color, width);
$L1: for (const turn of rt.iter([2.6, (-2.6)])) {

let dx = (Math.cos((angle + turn)) * 8);
let dy = (Math.sin((angle + turn)) * 8);
Ctx_seqLine(self, b, rt.point((b.x + dx), (b.y + dy)), color, width);
}
}
export const HomoSlideVisual = rt.struct("HomoSlideVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 2.0 }, { n: "b", w: 'State', d: () => 3.0 }], { body: (self) => HomoSlideVisual_body(self) });
export function HomoSlideVisual_place(self, value) {
return ((self.mode === 0) ? (value / 10) : Math.log10(value));
}
export function HomoSlideVisual_body(self) {
let result = ((self.mode === 0) ? (self.a + self.b) : (self.a * self.b));
let isOut = (result > 10.0001);
let sign = ((self.mode === 0) ? "+" : "·");
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Lineal", "Ruler"), rt.text("Rechenschieber", "Slide rule")], rt.binding(self, "mode"));
let $__builder1 = SeqPlot(200, rt.text(("" + ("Zwei Stäbe: Der obere beginnt über der ") + rt.seqNumber(self.a, 1) + (". Unter seiner ") + rt.seqNumber(self.b, 1) + (" steht ") + rt.seqNumber(result, 2)), ("" + ("Two rods: the upper one starts above ") + rt.seqNumber(self.a, 1) + (". Below its ") + rt.seqNumber(self.b, 1) + (" is ") + rt.seqNumber(result, 2))), ((context, size) => {
let left = 20;
let length = (size.width - 40);
let shift = (HomoSlideVisual_place(self, self.a) * length);
let reach = (HomoSlideVisual_place(self, self.b) * length);
let joint = (left + shift);
let end = (joint + reach);
HomoSlideVisual_rod(self, context, left, length, 126, true, rt.color.card);
HomoSlideVisual_rod(self, context, joint, length, 82, false, rt.color.accentSoft);
Ctx_seqLine(context, rt.point(left, 50), rt.point(joint, 50), SeqColor_point(), 7);
Ctx_seqLine(context, rt.point(joint, 50), rt.point(end, 50), SeqColor_marker(), 7);
if ((shift > 14)) {
Ctx_seqLabel(context, rt.seqNumber(self.a, 1), rt.point((left + (shift / 2)), 30), undefined, SeqColor_point(), 15, true);
}
if ((reach > 14) && ((joint + (reach / 2)) < (size.width - 12))) {
Ctx_seqLabel(context, rt.seqNumber(self.b, 1), rt.point((joint + (reach / 2)), 30), undefined, rt.color.ink, 15, true);
}
if ((!isOut)) {
Ctx_seqLine(context, rt.point(end, 50), rt.point(end, 80), SeqColor_good(), 2.5);
Ctx_seqDot(context, rt.point(end, 124), SeqColor_good(), 6);
Ctx_seqLine(context, rt.point(end, 166), rt.point(end, 174), SeqColor_good(), 2.5);
Ctx_seqLabel(context, rt.seqNumber(result, 2), rt.point(Math.min(end, (size.width - 20)), 186), undefined, SeqColor_good(), 16, true);
}
}));
let $__builder2 = SeqSlider(rt.text("Erste Strecke bis", "First length up to"), rt.seqNumber(self.a, 1), rt.binding(self, "a"), new rt.Range(1, 5, true), 0.5);
let $__builder3 = SeqSlider(rt.text("Zweite Strecke bis", "Second length up to"), rt.seqNumber(self.b, 1), rt.binding(self, "b"), new rt.Range(1, 5, true), 0.5);
let $__builder4 = SeqStatus((isOut ? SeqStatus_Mood.bad : ((self.mode === 1) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), HomoSlideVisual_status(self, result, sign, isOut));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", result);
return $__builder0$2;
}
export function HomoSlideVisual_rod(self, context, start, length, top, ticksUp, fill) {
let shape = rt.paths.rounded(rt.paths.empty(), rt.rect((start - 8), top, (length + 16), 40), 7);
rt.ctx.fill(context, shape, fill);
rt.ctx.stroke(context, shape, rt.color.border, 1);
let first = ((self.mode === 0) ? 0 : 1);
$L1: for (const number of rt.iter(new rt.Range(first, 10, true))) {

let x = (start + (HomoSlideVisual_place(self, number) * length));
let edge = (ticksUp ? top : (top + 40));
let inner = (ticksUp ? (top + 10) : (top + 30));
Ctx_seqLine(context, rt.point(x, edge), rt.point(x, inner), rt.color.ink, 1.6);
Ctx_seqLabel(context, ("" + rt.int(number)), rt.point(x, (ticksUp ? (top + 22) : (top + 18))), undefined, rt.color.ink, ((number === 10) ? 10 : 12), true);
}
}
export function HomoSlideVisual_status(self, result, sign, isOut) {
let sum = homoTight(("" + rt.seqNumber(self.a, 1) + (" ") + sign + (" ") + rt.seqNumber(self.b, 1) + (" = ") + rt.seqNumber(result, 2)));
if (isOut) {
return rt.text(("" + sum + (" liegt hinter dem Ende des unteren Stabs. Wie man damit umgeht, kommt in Kapitel 4.")), ("" + sum + (" lies beyond the end of the lower rod. Chapter 4 shows how to deal with that.")));
}
return ((self.mode === 0) ? rt.text(("" + ("Die grüne Linie steht bei ") + rt.seqNumber(result, 2) + (". Mit Linealen addiert man: ") + sum + "."), ("" + ("The green line is at ") + rt.seqNumber(result, 2) + (". Rulers add: ") + sum + ".")) : rt.text(("" + ("Die grüne Linie steht bei ") + rt.seqNumber(result, 2) + (". Dasselbe Aneinanderlegen multipliziert jetzt: ") + sum + "."), ("" + ("The green line is at ") + rt.seqNumber(result, 2) + (". The same move now multiplies: ") + sum + ".")));
}
export const HomoSquareVisual = rt.struct("HomoSquareVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 9.0 }, { n: "b", w: 'State', d: () => 8.0 }], { body: (self) => HomoSquareVisual_body(self) });
export function HomoSquareVisual_map(self, x) {
return rt.seq.at([(x % 12), (2 * x), (x + 1), (x * x)], self.choice);
}
export function HomoSquareVisual_body(self) {
let x = Math.trunc(self.a); let y = Math.trunc(self.b);
let first = HomoSquareVisual_map(self, (x + y));
let second = ((self.choice === 0) ? ((HomoSquareVisual_map(self, x) + HomoSquareVisual_map(self, y)) % 12) : (HomoSquareVisual_map(self, x) + HomoSquareVisual_map(self, y)));
let same = (first === second);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Rest mod 12", "mod 12"), "\\(2a\\)", "\\(a+1\\)", "\\(a^2\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(226, rt.text(("" + ("Erster Weg endet bei ") + rt.int(first) + (", zweiter Weg bei ") + rt.int(second)), ("" + ("First route ends at ") + rt.int(first) + (", second route at ") + rt.int(second))), ((context, size) => {
let l = 78; let r = (size.width - 70);
let top = 44; let low = 172;
Ctx_homoArrow(context, rt.point((l + 62), top), rt.point((r - 40), top), SeqColor_point());
Ctx_homoArrow(context, rt.point(r, (top + 22)), rt.point(r, (low - 44)), SeqColor_point());
Ctx_homoArrow(context, rt.point(l, (top + 22)), rt.point(l, (low - 22)), SeqColor_marker(), 4);
Ctx_homoArrow(context, rt.point((l + 62), low), rt.point((r - 46), low), SeqColor_marker(), 4);
let middle = (((l + r) / 2) + 10);
Ctx_seqLabel(context, rt.text("addieren", "add"), rt.point(middle, (top - 14)), undefined, undefined, 12, true);
Ctx_seqLabel(context, rt.text("addieren", "add"), rt.point(middle, (low - 15)), undefined, undefined, 12, true);
Ctx_seqLabel(context, rt.text("abbilden", "map"), rt.point((l + 10), ((top + low) / 2)), rt.unit.leading, undefined, 12, true);
Ctx_seqLabel(context, rt.text("abbilden", "map"), rt.point((r - 10), (((top + low) / 2) - 8)), rt.unit.trailing, undefined, 12, true);
Ctx_homoTag(context, ("" + rt.int(x)), rt.point((l - 28), top), 50, undefined, rt.color.card, rt.color.ink);
Ctx_homoTag(context, ("" + rt.int(y)), rt.point((l + 28), top), 50, undefined, rt.color.card, rt.color.ink);
Ctx_homoTag(context, ("" + rt.int((x + y))), rt.point(r, top), 60, undefined, rt.color.card, rt.color.ink);
Ctx_homoTag(context, ("" + rt.int(HomoSquareVisual_map(self, x))), rt.point((l - 28), low), 50, undefined, rt.color.card, rt.color.ink);
Ctx_homoTag(context, ("" + rt.int(HomoSquareVisual_map(self, y))), rt.point((l + 28), low), 50, undefined, rt.color.card, rt.color.ink);
let ink = rt.color.white;
Ctx_homoTag(context, ("" + rt.int(first)), rt.point(r, (low - 18)), 70, undefined, (same ? SeqColor_good() : SeqColor_point()), ink);
Ctx_homoTag(context, ("" + rt.int(second)), rt.point(r, (low + 18)), 70, undefined, (same ? SeqColor_good() : SeqColor_marker()), (same ? ink : rt.color.navy));
}));
let $__builder2 = SeqSlider("a", ("" + rt.int(x)), rt.binding(self, "a"), new rt.Range(0, 15, true));
let $__builder3 = SeqSlider("b", ("" + rt.int(y)), rt.binding(self, "b"), new rt.Range(0, 15, true));
let $__builder4 = SeqStatus((same ? SeqStatus_Mood.good : SeqStatus_Mood.bad), HomoSquareVisual_status(self, x, y, first, second, same));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", first);
return $__builder0$2;
}
export function HomoSquareVisual_status(self, x, y, first, second, same) {
if (same) {
return ((self.choice < 2) ? rt.text(("" + ("Beide Wege enden bei ") + rt.int(first) + (". Suche ein Paar, bei dem das nicht klappt.")), ("" + ("Both routes end at ") + rt.int(first) + (". Look for a pair where this fails."))) : rt.text("Hier treffen sich die Wege, weil eine der Zahlen 0 ist. Probiere zwei andere Zahlen.", "Here the routes meet because one of the numbers is 0. Try two other numbers."));
}
return ((self.choice === 2) ? rt.text(("" + ("Der blaue Weg endet bei ") + rt.int(first) + (", der gelbe bei ") + rt.int(second) + (". Auf dem gelben Weg kommt die 1 zweimal dazu.")), ("" + ("The blue route ends at ") + rt.int(first) + (", the yellow one at ") + rt.int(second) + (". On the yellow route the 1 is added twice."))) : rt.text(("" + ("Der blaue Weg endet bei ") + rt.int(first) + (", der gelbe bei ") + rt.int(second) + (". Es fehlt ") + homoTight(("" + ("2 · ") + rt.int(x) + (" · ") + rt.int(y) + (" = ") + rt.int(((2 * x) * y)))) + "."), ("" + ("The blue route ends at ") + rt.int(first) + (", the yellow one at ") + rt.int(second) + (". What is missing is ") + homoTight(("" + ("2 · ") + rt.int(x) + (" · ") + rt.int(y) + (" = ") + rt.int(((2 * x) * y)))) + ".")));
}
export const HomoFinderVisual = rt.struct("HomoFinderVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "k", w: 'State', d: () => 1 }, { n: "tested", w: 'State', d: () => rt.set([1]) }], { body: (self) => HomoFinderVisual_body(self) });
export const HomoFinderVisual_pairs = rt.lazy(() => [[6, 4], [6, 9], [5, 8]]);
export function HomoFinderVisual_body(self) {
const $t1 = (($t2) => [$t2[0], $t2[1]])(rt.seq.at(HomoFinderVisual_pairs(), self.choice)); let n = $t1[0]; let m = $t1[1];
let path = rt.seq.map(new rt.Range(0, n, true), (($0) => (($0 * self.k) % m)));
let end = rt.seq.at(path, n);
let works = (end === 0);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(HomoFinderVisual_pairs(), (($0$2) => ("" + ("\\(\\mathbb{Z}/") + rt.int($0$2[0]) + (" \\to \\mathbb{Z}/") + rt.int($0$2[1]) + ("\\)")))), ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.k = 1;
self.tested = rt.set([1]);
}) }));
let $__builder1 = SeqPlot(224, rt.text(("" + ("Uhr mit ") + rt.int(m) + (" Stunden, ") + rt.int(n) + (" Schritte der Länge ") + rt.int(self.k) + (" enden bei ") + rt.int(end)), ("" + ("Clock with ") + rt.int(m) + (" hours, ") + rt.int(n) + (" steps of length ") + rt.int(self.k) + (" end at ") + rt.int(end))), ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2));
let radius = 78;
function spot(hour, r) {
let angle = (((hour / m) * 2) * Math.PI);
return rt.point((center.x + (r * Math.sin(angle))), (center.y - (r * Math.cos(angle))));
}
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - radius), (center.y - radius), (2 * radius), (2 * radius))), rt.alpha(rt.color.tertiary, 0.4), 1.5);
$L4: for (const $i3 of rt.iter(rt.seq.zip(path, rt.seq.dropFirst(path)))) {
if (!(true)) continue; let from = $i3[0]; let to = $i3[1]; if (!((from !== to))) continue;
Ctx_seqLine(context, spot(from, radius), spot(to, radius), SeqColor_point(), 3);
}
$L5: for (const hour$2 of rt.iter(new rt.Range(0, m, false))) {

Ctx_seqDot(context, spot(hour$2, radius), (rt.seq.contains(path, hour$2) ? SeqColor_point() : rt.color.tertiary), (rt.seq.contains(path, hour$2) ? 5.5 : 3.5));
Ctx_seqLabel(context, ("" + rt.int(hour$2)), spot(hour$2, (radius + 19)), undefined, rt.color.ink, 14, true);
}
Ctx_seqDot(context, spot(end, radius), (works ? SeqColor_good() : SeqColor_bad()), 7, true);
}));
let $__builder2 = SeqSlider(rt.text("Die 1 geht auf k", "The 1 goes to k"), ("" + ("k = ") + rt.int(self.k)), ({ get: (() => self.k), set: (($0$4) => {
self.k = Math.trunc($0$4);
(($t6) => (self.tested = $t6[0], $t6[1]))(rt.sets.insert(self.tested, self.k));
}) }), new rt.Range(0, (m - 1), true));
let $__builder3 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.joined(rt.seq.map(path, ((value) => rt.int(value))), " → ")), rt.appFont(15, "semibold"))), rt.color.ink), 1), 0.7);
let $__builder4 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 5, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, m, false), (($k7) => $k7), ((value$2) => {
let isKnown = rt.seq.contains(self.tested, value$2); let fits = (((n * value$2) % m) === 0);
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label(("" + rt.int(value$2))), rt.appFont(14, "bold"))), (isKnown ? rt.color.white : rt.color.secondary)), undefined, undefined, Infinity, 28), rt.v.fill(rt.v.rounded(8), ((!isKnown) ? rt.color.background : (fits ? SeqColor_good() : SeqColor_bad()))));
return $__builder0$2;
}));
return $__builder0$3;
}))), rt.text(("" + ("Schon geprüft: ") + rt.seq.joined(rt.seq.map(rt.seq.sorted(self.tested), ((value$3) => rt.int(value$3))), ", ")), ("" + ("Already tested: ") + rt.seq.joined(rt.seq.map(rt.seq.sorted(self.tested), ((value$4) => rt.int(value$4))), ", "))));
let $__builder5 = SeqStatus(((works || (rt.seq.count(self.tested) === m)) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), HomoFinderVisual_status(self, n, m, end, works));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", self.k);
return $__builder0$4;
}
export function HomoFinderVisual_status(self, n, m, end, works) {
if ((rt.seq.count(self.tested) === m)) {
let list = rt.seq.filter(new rt.Range(0, m, false), (($0) => (((n * $0) % m) === 0)));
let allowed = homoTight(("" + ("k = ") + rt.seq.joined(rt.seq.map(list, ((value) => rt.int(value))), ", ")));
return (rt.eq(list, [0]) ? rt.text("Alles geprüft: Nur k = 0 klappt. Es gibt nur den Homomorphismus, der alles auf 0 schickt.", "All tested: only k = 0 works. The only homomorphism sends everything to 0.") : rt.text(("" + ("Alles geprüft: Es klappt genau für ") + allowed + "."), ("" + ("All tested: it works exactly for ") + allowed + ".")));
}
return (works ? rt.text(("" + homoTight(("" + rt.int(n) + (" · ") + rt.int(self.k) + (" = ") + rt.int((n * self.k)))) + (" ist ein Vielfaches von ") + rt.int(m) + (". Der Weg schließt sich, k = ") + rt.int(self.k) + (" ist erlaubt.")), ("" + homoTight(("" + rt.int(n) + (" · ") + rt.int(self.k) + (" = ") + rt.int((n * self.k)))) + (" is a multiple of ") + rt.int(m) + (". The path closes, k = ") + rt.int(self.k) + (" is allowed."))) : rt.text(("" + homoTight(("" + rt.int(n) + (" · ") + rt.int(self.k) + (" = ") + rt.int((n * self.k)))) + (" landet bei ") + rt.int(end) + (" statt bei 0. Diese Wahl geht nicht. Prüfe alle k.")), ("" + homoTight(("" + rt.int(n) + (" · ") + rt.int(self.k) + (" = ") + rt.int((n * self.k)))) + (" lands on ") + rt.int(end) + (" instead of 0. This choice fails. Test every k."))));
}
export const HomoFibersVisual = rt.struct("HomoFibersVisual", 'view', [{ n: "k", w: 'State', d: () => 2.0 }], { body: (self) => HomoFibersVisual_body(self) });
export function HomoFibersVisual_body(self) {
let factor = Math.trunc(self.k);
let kernel = rt.seq.filter(new rt.Range(0, 12, false), (($0) => (((factor * $0) % 12) === 0)));
let image = rt.seq.sorted(rt.set(rt.seq.map(new rt.Range(0, 12, false), (($0$2) => ((factor * $0$2) % 12)))));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(272, rt.text(("" + ("Stapel über den Zielen ") + homoSet(image) + (", jeder ") + rt.int(rt.seq.count(kernel)) + (" hoch")), ("" + ("Stacks above the targets ") + homoSet(image) + (", each ") + rt.int(rt.seq.count(kernel)) + (" high"))), ((context, size) => {
let left = 8;
let column = ((size.width - 16) / 12);
let floor = (size.height - 42);
function x(target) {
return (left + (column * (target + 0.5)));
}
Ctx_seqLine(context, rt.point(left, (floor + 3)), rt.point((size.width - left), (floor + 3)), rt.color.tertiary, 1.5);
$L1: for (const target$2 of rt.iter(new rt.Range(0, 12, false))) {

let stack = rt.seq.filter(new rt.Range(0, 12, false), (($0$3) => (((factor * $0$3) % 12) === target$2)));
$L3: for (const $i2 of rt.iter(rt.seq.enumerated(stack))) {
if (!(true)) continue; let level = $i2[0]; let number = $i2[1];
let y = ((floor - 9) - (level * 17.5));
Ctx_homoTag(context, ("" + rt.int(number)), rt.point(x(target$2), y), (column - 2), 16.5, ((target$2 === 0) ? SeqColor_good() : SeqColor_point()), rt.color.white, 12);
}
Ctx_seqLabel(context, ("" + rt.int(target$2)), rt.point(x(target$2), (floor + 15)), undefined, (rt.seq.isEmpty(stack) ? rt.color.tertiary : rt.color.ink), 13, true);
}
Ctx_seqLabel(context, rt.text("landet auf", "lands on"), rt.point((size.width / 2), (size.height - 10)), undefined, undefined, 12, true);
let top = ((floor - (rt.seq.count(kernel) * 17.5)) - 11);
Ctx_seqLabel(context, rt.text("Kern", "kernel"), rt.point((left + 2), Math.max(9, top)), rt.unit.leading, SeqColor_good(), 13, true);
}));
let $__builder1 = SeqSlider(rt.text("Abbildung x ↦ k · x", "Map x ↦ k · x"), ("" + ("k = ") + rt.int(factor)), rt.binding(self, "k"), new rt.Range(0, 11, true));
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.font(rt.v.vstack(0, 5, (() => {
let $__builder0$2 = rt.v.color(rt.v.text((rt.text("Kern: ", "Kernel: ") + homoSet(kernel))), SeqColor_good());
let $__builder1$2 = rt.v.color(rt.v.text((rt.text("Bild: ", "Image: ") + homoSet(image))), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2);
})), rt.appFont(15, "bold"))), 1), 0.7);
let $__builder3 = SeqStatus(((rt.seq.count(kernel) === 1) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((rt.seq.count(kernel) === 1) ? rt.text("Im Kern liegt nur die 0, und jeder Stapel hat ein einziges Element. Nichts geht verloren.", "The kernel contains only 0, and every stack has a single element. Nothing is lost.") : rt.text(("" + rt.int(rt.seq.count(image)) + (" ") + ((rt.seq.count(image) === 1) ? "Stapel" : "Stapel, alle gleich hoch") + (": ") + homoTight(("" + rt.int(rt.seq.count(image)) + (" · ") + rt.int(rt.seq.count(kernel)) + (" = 12"))) + (". Der Kern gibt die Höhe vor.")), ("" + rt.int(rt.seq.count(image)) + (" ") + ((rt.seq.count(image) === 1) ? "stack" : "stacks, all equally high") + (": ") + homoTight(("" + rt.int(rt.seq.count(image)) + (" · ") + rt.int(rt.seq.count(kernel)) + (" = 12"))) + (". The kernel sets the height.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", factor);
return $__builder0$3;
}
export const HomoDiscVisual = rt.struct("HomoDiscVisual", 'view', [{ n: "index", w: 'State', d: () => 8.0 }], { body: (self) => HomoDiscVisual_body(self) });
export const HomoDiscVisual_values = rt.lazy(() => [0.01, 0.02, 0.03, 0.05, 0.1, 0.2, 0.3, 0.5, 1, 2, 3, 5, 10, 20, 30, 50, 100, 200, 300, 500]);
export function HomoDiscVisual_body(self) {
let value = rt.seq.at(HomoDiscVisual_values(), Math.trunc(self.index));
let turns = rt.roundTo((Math.log10(value) + 1e-9), "down");
let part = (Math.log10(value) - turns);
let digit = Math.trunc(rt.round(Math.pow(10, part)));
let isKernel = (digit === 1);
let family = rt.seq.map([0.01, 0.1, 1, 10, 100], (($0) => ($0 * digit)));
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text(("" + ("Runde Skala, der Zeiger steht für ") + rt.seqNumber(value, 2) + (" auf der ") + rt.int(digit)), ("" + ("Round scale, the pointer for ") + rt.seqNumber(value, 2) + (" is at ") + rt.int(digit))), ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2));
let radius = 84;
function spot(share, r) {
let angle = ((share * 2) * Math.PI);
return rt.point((center.x + (r * Math.sin(angle))), (center.y - (r * Math.cos(angle))));
}
let disc = rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - radius), (center.y - radius), (2 * radius), (2 * radius)));
rt.ctx.fill(context, disc, rt.color.card);
rt.ctx.stroke(context, disc, SeqColor_point(), 2.5);
let wedge = rt.paths.empty();
(wedge = rt.paths.move(wedge, center));
$L1: for (const step of rt.iter(new rt.Range(0, 60, true))) {

(wedge = rt.paths.line(wedge, spot(((part * step) / 60), 44)));
}
(wedge = rt.paths.close(wedge));
rt.ctx.fill(context, wedge, rt.alpha(SeqColor_marker(), 0.45));
$L2: for (const number of rt.iter(new rt.Range(1, 9, true))) {

let share$2 = Math.log10(number);
Ctx_seqLine(context, spot(share$2, (radius - 10)), spot(share$2, radius), rt.color.ink, 2);
Ctx_seqLabel(context, ("" + rt.int(number)), spot(share$2, (radius + 15)), undefined, ((number === digit) ? SeqColor_good() : rt.color.ink), ((number === digit) ? 18 : 14), true);
}
Ctx_seqLine(context, center, spot(part, (radius - 2)), SeqColor_marker(), 6);
Ctx_seqDot(context, center, rt.color.ink, 6);
}));
let $__builder1 = SeqSlider(rt.text("Zahl einstellen", "Set the number"), rt.seqNumber(value, 2), rt.binding(self, "index"), new rt.Range(0, (rt.seq.count(HomoDiscVisual_values()) - 1), true));
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((isKernel ? rt.text(("" + ("Genau ") + HomoDiscVisual_turnText(self, turns)), ("" + ("Exactly ") + HomoDiscVisual_turnText(self, turns))) : rt.text(("" + HomoDiscVisual_turnText(self, turns) + (" und ") + rt.seqNumber(part, 3) + (" Umdrehung")), ("" + HomoDiscVisual_turnText(self, turns) + (" and ") + rt.seqNumber(part, 3) + (" of a turn"))))), rt.appFont(15, "semibold"))), rt.color.ink);
let $__builder3 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.each(family, (($k3) => $k3), ((member) => {
let isShown = (Math.abs((member - value)) < (value * 1e-6));
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(member, 2)), rt.appFont(14, "bold"))), (isShown ? rt.color.navy : rt.color.ink)), undefined, undefined, Infinity, 30), rt.v.fill(rt.v.rounded(8), (isShown ? rt.color.brandYellow : rt.color.background)));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder4 = SeqStatus((isKernel ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isKernel ? rt.text(("" + rt.seqNumber(value, 2) + (" zeigt auf die 1, also auf das neutrale Element. Diese Zahl liegt im Kern.")), ("" + rt.seqNumber(value, 2) + (" points to 1, the neutral element. This number lies in the kernel."))) : rt.text(("" + ("Alle fünf Zahlen in der Reihe zeigen auf die ") + rt.int(digit) + (". Die Scheibe kann sie nicht unterscheiden.")), ("" + ("All five numbers in the row point to ") + rt.int(digit) + (". The disc cannot tell them apart.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", digit);
return $__builder0$4;
}
export function HomoDiscVisual_turnText(self, turns) {
let count = Math.trunc(turns);
let number = rt.seqNumber(turns, 0);
return ((Math.abs(count) === 1) ? rt.text(("" + number + (" ganze Umdrehung")), ("" + number + (" full turn"))) : rt.text(("" + number + (" ganze Umdrehungen")), ("" + number + (" full turns"))));
}
export const HomoTablesVisual = rt.struct("HomoTablesVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "order", w: 'State', d: () => [0, 2, 1, 3] }], { body: (self) => HomoTablesVisual_body(self) });
export const HomoTablesVisual_tints = rt.lazy(() => [rt.alpha(rt.color.tertiary, 0.35), SeqColor_point(), SeqColor_marker(), SeqColor_good()]);
export const HomoTablesVisual_inks = rt.lazy(() => [rt.color.ink, rt.color.white, rt.color.navy, rt.color.white]);
export function HomoTablesVisual_names(self) {
return ((self.choice === 0) ? ["1", "i", "−1", "−i"] : ["e", "d", "k", "u"]);
}
export function HomoTablesVisual_combine(self, a, b) {
return ((self.choice === 0) ? ((a + b) % 4) : (a ^ b));
}
export function HomoTablesVisual_body(self) {
let wrong = rt.seq.filter(new rt.Range(0, 16, false), (($0) => (HomoTablesVisual_combine(self, rt.seq.at(self.order, Math.trunc($0 / 4)), rt.seq.at(self.order, ($0 % 4))) !== rt.seq.at(self.order, ((Math.trunc($0 / 4) + ($0 % 4)) % 4)))));
let $__builder0$5 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(1,\\, i,\\, -1,\\, -i\\)", rt.text("Matratze", "Mattress")], ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.order = [0, 2, 1, 3];
}) }));
let $__builder1 = SeqPlot(196, rt.text(("" + ("Zwei Tafeln, ") + rt.int(rt.seq.count(wrong)) + (" von 16 Feldern passen nicht zusammen")), ("" + ("Two tables, ") + rt.int(rt.seq.count(wrong)) + (" of 16 cells do not match"))), ((context, size) => {
let cell = 28;
let width = ((5 * cell) + 4);
let gap = ((size.width - (2 * width)) / 3);
HomoTablesVisual_table(self, context, gap, 36, cell, "ℤ/4, +", [0, 1, 2, 3], ["0", "1", "2", "3"], (($0$3) => $0$3), (($0$4, $1) => (($0$4 + $1) % 4)), rt.set([]));
HomoTablesVisual_table(self, context, ((2 * gap) + width), 36, cell, ((self.choice === 0) ? rt.text("komplexe Zahlen, ·", "complex numbers, ·") : rt.text("Matratze", "mattress")), self.order, HomoTablesVisual_names(self), (($0$5) => (rt.seq.firstIndex(self.order, $0$5) ?? 0)), (($0$6, $1$2) => HomoTablesVisual_combine(self, rt.seq.at(self.order, $0$6), rt.seq.at(self.order, $1$2))), rt.set(wrong));
}));
let $__builder2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((i) => {
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.color(rt.v.lineLimit(rt.v.font(rt.v.label(("" + rt.int(i) + (" ↦ ") + rt.seq.at(HomoTablesVisual_names(self), rt.seq.at(self.order, i)))), rt.appFont(15, "bold")), 1), rt.seq.at(HomoTablesVisual_inks(), i)), undefined, undefined, Infinity, 32), rt.v.fill(rt.v.rounded(9), rt.seq.at(HomoTablesVisual_tints(), i)));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = SeqButton(rt.text("1 und 2 tauschen", "Swap 1 and 2"), undefined, undefined, (() => (self.order = rt.seq.swapAt(self.order, 1, 2))));
let $__builder1$2 = SeqButton(rt.text("2 und 3 tauschen", "Swap 2 and 3"), undefined, undefined, (() => (self.order = rt.seq.swapAt(self.order, 2, 3))));
return rt.v.block($__builder0$4, $__builder1$2);
}));
let $__builder4 = SeqStatus((rt.seq.isEmpty(wrong) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), HomoTablesVisual_status(self, rt.seq.count(wrong)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", rt.seq.isEmpty(wrong), ((_u, now) => now)), "selection", self.order);
return $__builder0$5;
}
export function HomoTablesVisual_table(self, context, x, y, cell, title, heads, names, tint, value, marked) {
Ctx_seqLabel(context, title, rt.point(((x + (2.5 * cell)) + 2), 18), undefined, rt.color.ink, 13, true);
function center(row, column) {
return rt.point(((x + (cell * (column + 0.5))) + ((column > 0) ? 4 : 0)), ((y + (cell * (row + 0.5))) + ((row > 0) ? 4 : 0)));
}
$L1: for (const i of rt.iter(new rt.Range(0, 4, false))) {

Ctx_seqLabel(context, rt.seq.at(names, rt.seq.at(heads, i)), center(0, (i + 1)), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, rt.seq.at(names, rt.seq.at(heads, i)), center((i + 1), 0), undefined, rt.color.ink, 14, true);
}
$L2: for (const row$2 of rt.iter(new rt.Range(0, 4, false))) {

$L3: for (const column$2 of rt.iter(new rt.Range(0, 4, false))) {

let element = value(row$2, column$2); let shade = tint(element);
let c = center((row$2 + 1), (column$2 + 1));
let shape = rt.paths.rounded(rt.paths.empty(), rt.rect(((c.x - (cell / 2)) + 1.5), ((c.y - (cell / 2)) + 1.5), (cell - 3), (cell - 3)), 6);
rt.ctx.fill(context, shape, rt.seq.at(HomoTablesVisual_tints(), shade));
if (rt.seq.contains(marked, ((row$2 * 4) + column$2))) {
rt.ctx.stroke(context, shape, SeqColor_bad(), 3);
}
Ctx_seqLabel(context, rt.seq.at(names, element), c, undefined, rt.seq.at(HomoTablesVisual_inks(), shade), 13, true);
}
}
}
export function HomoTablesVisual_status(self, wrong) {
if ((wrong === 0)) {
return rt.text("Beide Tafeln haben dasselbe Farbmuster. Nur die Namen sind verschieden.", "Both tables have the same colour pattern. Only the names differ.");
}
return ((self.choice === 0) ? rt.text(("" + rt.int(wrong) + (" Felder haben die falsche Farbe. Tausche weiter, es gibt eine passende Zuordnung.")), ("" + rt.int(wrong) + (" cells have the wrong colour. Keep swapping, there is a matching assignment."))) : rt.text(("" + rt.int(wrong) + (" Felder haben die falsche Farbe. Schau auf die Diagonale: Rechts steht dort immer e. Und links?")), ("" + rt.int(wrong) + (" cells have the wrong colour. Look at the diagonal: on the right it is always e. And on the left?"))));
}
export const HomoBlocksVisual = rt.struct("HomoBlocksVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "row", w: 'State', d: () => 1 }, { n: "column", w: 'State', d: () => 3 }], { body: (self) => HomoBlocksVisual_body(self) });
export const HomoBlocksVisual_names = rt.lazy(() => ["e", "s", "r", "sr²", "r²", "sr"]);
export const HomoBlocksVisual_tints = rt.lazy(() => [SeqColor_point(), SeqColor_marker(), SeqColor_good()]);
export const HomoBlocksVisual_inks = rt.lazy(() => [rt.color.white, rt.color.navy, rt.color.white]);
export function HomoBlocksVisual_product(x, y) {
let turn = (((x % 2) === 0) ? (Math.trunc(x / 2) + Math.trunc(y / 2)) : ((Math.trunc(x / 2) + 3) - Math.trunc(y / 2)));
return ((2 * (turn % 3)) + ((x + y) % 2));
}
export function HomoBlocksVisual_order(self) {
return ((self.choice === 0) ? [0, 2, 4, 1, 5, 3] : [0, 1, 2, 3, 4, 5]);
}
export function HomoBlocksVisual_blockSize(self) {
return ((self.choice === 0) ? 3 : 2);
}
export function HomoBlocksVisual_shade(self, x) {
return ((self.choice === 0) ? (x % 2) : Math.trunc(x / 2));
}
export function HomoBlocksVisual_body(self) {
let x = rt.seq.at(HomoBlocksVisual_order(self), self.row); let y = rt.seq.at(HomoBlocksVisual_order(self), self.column);
let block = rt.seq.filter(new rt.Range(0, 36, false), (($0) => ((Math.trunc(Math.trunc($0 / 6) / HomoBlocksVisual_blockSize(self)) === Math.trunc(self.row / HomoBlocksVisual_blockSize(self))) && (Math.trunc(($0 % 6) / HomoBlocksVisual_blockSize(self)) === Math.trunc(self.column / HomoBlocksVisual_blockSize(self))))));
let products = rt.seq.map(block, (($0$2) => HomoBlocksVisual_product(rt.seq.at(HomoBlocksVisual_order(self), Math.trunc($0$2 / 6)), rt.seq.at(HomoBlocksVisual_order(self), ($0$2 % 6)))));
let result = HomoBlocksVisual_product(x, y);
let other = rt.seq.firstWhere(products, (($0$3) => (HomoBlocksVisual_shade(self, $0$3) !== HomoBlocksVisual_shade(self, result))));
let $__builder0$8 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\{e, r, r^2\\}\\)", "\\(\\{e, s\\}\\)"], ({ get: (() => self.choice), set: (($0$4) => {
self.choice = $0$4;
self.row = (($0$4 === 0) ? 1 : 3);
self.column = (($0$4 === 0) ? 3 : 2);
}) }));
let $__builder1$4 = rt.v.background(rt.v.padAll(rt.v.color(rt.v.font(rt.v.vstack(undefined, 2, (() => {
let $__builder0$4 = rt.v.hstack(undefined, 2, (() => {
let $__builder0$2 = rt.v.frame(rt.v.label("·"), 32);
let $__builder1 = rt.v.each(new rt.Range(0, 6, false), (($k1) => $k1), ((j) => {
let $__builder0$3 = rt.v.pad(HomoBlocksVisual_head(self, rt.seq.at(HomoBlocksVisual_order(self), j), (j === self.column)), "leading", (((j > 0) && ((j % HomoBlocksVisual_blockSize(self)) === 0)) ? 6 : 0));
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder1$3 = rt.v.each(new rt.Range(0, 6, false), (($k2) => $k2), ((i) => {
let $__builder0$7 = rt.v.pad(rt.v.hstack(undefined, 2, (() => {
let $__builder0$5 = rt.v.frame(HomoBlocksVisual_head(self, rt.seq.at(HomoBlocksVisual_order(self), i), (i === self.row)), 32);
let $__builder1$2 = rt.v.each(new rt.Range(0, 6, false), (($k3) => $k3), ((j$2) => {
let $__builder0$6 = rt.v.pad(HomoBlocksVisual_cell(self, i, j$2), "leading", (((j$2 > 0) && ((j$2 % HomoBlocksVisual_blockSize(self)) === 0)) ? 6 : 0));
return $__builder0$6;
}));
return rt.v.block($__builder0$5, $__builder1$2);
})), "top", (((i > 0) && ((i % HomoBlocksVisual_blockSize(self)) === 0)) ? 6 : 0));
return $__builder0$7;
}));
return rt.v.block($__builder0$4, $__builder1$3);
})), rt.appFont(14, "bold")), rt.color.secondary), 8), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2 = SeqStatus((rt.eq(other, null) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), HomoBlocksVisual_status(self, x, y, result, other));
return rt.v.block($__builder0, $__builder1$4, $__builder2);
})), "selection", ((6 * self.row) + self.column));
return $__builder0$8;
}
export function HomoBlocksVisual_head(self, x, isOn) {
return rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.text(rt.seq.at(HomoBlocksVisual_names(), x)), (isOn ? rt.color.ink : rt.color.secondary)), 1), 0.8), undefined, undefined, Infinity, 26);
}
export function HomoBlocksVisual_cell(self, i, j) {
let value = HomoBlocksVisual_product(rt.seq.at(HomoBlocksVisual_order(self), i), rt.seq.at(HomoBlocksVisual_order(self), j));
let isOn = ((i === self.row) && (j === self.column));
return rt.v.a11yLabel(rt.v.button((() => {
self.row = i;
self.column = j;
}), (() => {
let $__builder0 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.color(rt.v.minScale(rt.v.lineLimit(rt.v.text(rt.seq.at(HomoBlocksVisual_names(), value)), 1), 0.8), rt.seq.at(HomoBlocksVisual_inks(), HomoBlocksVisual_shade(self, value))), undefined, undefined, Infinity, 36), rt.v.fill(rt.v.rounded(7), rt.seq.at(HomoBlocksVisual_tints(), HomoBlocksVisual_shade(self, value)))), rt.v.strokeBorder(rt.v.rounded(7), rt.color.ink, (isOn ? 3 : 0)));
return $__builder0;
})), ("" + rt.seq.at(HomoBlocksVisual_names(), rt.seq.at(HomoBlocksVisual_order(self), i)) + (" · ") + rt.seq.at(HomoBlocksVisual_names(), rt.seq.at(HomoBlocksVisual_order(self), j)) + (" = ") + rt.seq.at(HomoBlocksVisual_names(), value)));
}
export function HomoBlocksVisual_status(self, x, y, result, other) {
let sum = homoTight(("" + rt.seq.at(HomoBlocksVisual_names(), x) + (" · ") + rt.seq.at(HomoBlocksVisual_names(), y) + (" = ") + rt.seq.at(HomoBlocksVisual_names(), result)));
let $c1, other$2; if (!(($c1 = other, true) && $c1 != null && (other$2 = $c1, true))) {
return ((self.choice === 0) ? rt.text(("" + sum + (". Der ganze Block hat eine Farbe. Tippe andere Blöcke an.")), ("" + sum + (". The whole block has one colour. Tap other blocks."))) : rt.text(("" + sum + (". Dieser Block hat eine Farbe. Sieh dir die anderen Blöcke an.")), ("" + sum + (". This block has one colour. Look at the other blocks."))));
}
return rt.text(("" + sum + (". Im selben Block steht auch ") + rt.seq.at(HomoBlocksVisual_names(), other$2) + (", und das liegt in einer anderen Klasse.")), ("" + sum + (". The same block also contains ") + rt.seq.at(HomoBlocksVisual_names(), other$2) + (", which lies in a different class.")));
}
