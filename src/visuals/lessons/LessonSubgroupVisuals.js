// Erzeugt mit `npm run port-visuals` aus LessonSubgroupVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function subgSet(items) {
return (("{" + rt.seq.joined(rt.seq.map(items, ((value) => rt.int(value))), ", ")) + "}");
}
export function subgGcd(a, b) {
return ((b === 0) ? a : subgGcd(b, (a % b)));
}
export const SubgDial = rt.struct("SubgDial", 'plain', [{ n: "n" }, { n: "size" }]);
export function SubgDial_center(self) {
return rt.point((self.size.width / 2), (self.size.height / 2));
}
export function SubgDial_radius(self) {
return ((self.size.height / 2) - 34);
}
export function SubgDial_point(self, k, factor = 1) {
let angle = (((2 * Math.PI) * k) / self.n);
let r = (SubgDial_radius(self) * factor);
return rt.point((SubgDial_center(self).x + (r * Math.sin(angle))), (SubgDial_center(self).y - (r * Math.cos(angle))));
}
export function SubgDial_label(self, k) {
return SubgDial_point(self, k, ((SubgDial_radius(self) + 19) / SubgDial_radius(self)));
}
export function SubgDial_ring(self, context) {
let box = rt.rect((SubgDial_center(self).x - SubgDial_radius(self)), (SubgDial_center(self).y - SubgDial_radius(self)), (2 * SubgDial_radius(self)), (2 * SubgDial_radius(self)));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), box), rt.alpha(rt.color.tertiary, 0.35), 1.5);
}
export function SubgDial_loop(self, points) {
let path = rt.paths.empty();
let $c1, first; if (!(($c1 = rt.seq.first(points), true) && $c1 != null && (first = $c1, true))) {
return path;
}
(path = rt.paths.move(path, SubgDial_point(self, first)));
$L2: for (const k of rt.iter(rt.seq.dropFirst(points))) {

(path = rt.paths.line(path, SubgDial_point(self, k)));
}
(path = rt.paths.close(path));
return path;
}
export const SubgCell = rt.struct("SubgCell", 'view', [{ n: "top" }, { n: "bottom" }, { n: "isActive" }, { n: "isGood" }], { body: (self) => SubgCell_body(self) });
export function SubgCell_body(self) {
let $__builder0$2 = rt.v.flex(rt.v.vstack(undefined, 2, (() => {
let $__builder0 = rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.text(self.top), rt.appFont(13, "bold")), (self.isActive ? rt.color.navy : rt.color.ink)), undefined, undefined, Infinity, 24), rt.v.fill(rt.v.rounded(6), (self.isActive ? SeqColor_marker() : rt.color.background)));
let $__builder1 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.bottom), rt.appFont(13, "semibold"))), (self.isGood ? SeqColor_good() : rt.color.secondary));
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity);
return $__builder0$2;
}
export const SubgShuffleVisual = rt.struct("SubgShuffleVisual", 'view', [{ n: "deck", w: 'State', d: () => 1 }, { n: "count", w: 'State', d: () => 0.0 }], { body: (self) => SubgShuffleVisual_body(self) });
export const SubgShuffleVisual_decks = rt.lazy(() => [8, 52, 54]);
export const SubgShuffleVisual_periods = rt.lazy(() => [3, 8, 52]);
export function SubgShuffleVisual_body(self) {
let size = rt.seq.at(SubgShuffleVisual_decks(), self.deck); let last = (size - 1); let period = rt.seq.at(SubgShuffleVisual_periods(), self.deck);
let k = Math.trunc(self.count);
let factor = rt.seq.reduce(new rt.Range(0, k, false), 1, ((value, _u) => ((value * 2) % last)));
let isHome = ((k > 0) && ((k % period) === 0));
let isReversed = ((size === 54) && ((k % 52) === 26));
let $__builder0$3 = rt.v.hapticWhen(rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SubgShuffleVisual_decks(), (($0) => rt.text(("" + rt.int($0) + (" Karten")), ("" + rt.int($0) + (" cards"))))), rt.binding(self, "deck"));
let $__builder1 = SeqPlot(190, rt.text(("" + ("Stapel aus ") + rt.int(size) + (" Karten nach ") + rt.int(k) + (" perfekten Mischungen, jede Karte ist ein Balken")), ("" + ("Deck of ") + rt.int(size) + (" cards after ") + rt.int(k) + (" perfect shuffles, every card is a bar"))), ((context, area) => {
let left = 14; let base = (area.height - 36);
let slot = ((area.width - (2 * left)) / size);
let full = (base - 18);
$L1: for (const card of rt.iter(new rt.Range(0, size, false))) {

let place = ((card === last) ? last : ((factor * card) % last));
let height = (10 + (((full - 10) * card) / last));
let x = (left + (place * slot));
let gap = ((slot > 12) ? 4 : 1);
let rect = rt.rect((x + (gap / 2)), (base - height), (slot - gap), height);
let color = ((card === 1) ? SeqColor_marker() : ((isHome || (k === 0)) ? SeqColor_good() : SeqColor_point()));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, Math.min(4, (slot / 3))), color);
}
let place$2 = (factor % last);
let x$2 = (left + ((place$2 + 0.5) * slot));
Ctx_seqDot(context, rt.point(x$2, (base + 9)), SeqColor_marker(), 4.5);
let labelX = Math.min(Math.max(x$2, 66), (area.width - 66));
Ctx_seqLabel(context, rt.text(("" + ("gelbe Karte: Platz ") + rt.int(place$2)), ("" + ("yellow card: place ") + rt.int(place$2))), rt.point(labelX, (base + 24)), undefined, rt.color.ink, 12, true);
}));
let $__builder2 = SeqSlider(rt.text("Mischungen", "Shuffles"), ("" + rt.int(k)), rt.binding(self, "count"), new rt.Range(0, 54, true));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Einmal mischen", "Shuffle once"), "shuffle", (k < 54), (() => (self.count = (self.count + 1))));
let $__builder1$2 = null;
if ((k > 0)) {
let $__builder2$2 = SeqResetButton((() => self.count = 0));
let $__builder3 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = SeqStatus((isHome ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), SubgShuffleVisual_status(self, k, size, period, factor, isHome, isReversed));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4);
})), self.deck, undefined, (() => self.count = 0)), "selection", k), "success", isHome, ((_u$2, now) => now));
return $__builder0$3;
}
export function SubgShuffleVisual_status(self, k, size, period, factor, isHome, isReversed) {
if ((k === 0)) {
return rt.text("Der Stapel ist sortiert, jeder Balken ist eine Karte. Wie oft musst du mischen, bis er wieder so aussieht?", "The deck is sorted, every bar is a card. How often do you have to shuffle until it looks like this again?");
}
if (isHome) {
return ((k === period) ? rt.text(("" + ("Nach ") + rt.int(k) + (" Mischungen liegt jede der ") + rt.int(size) + (" Karten zum ersten Mal wieder an ihrem Platz.")), ("" + ("After ") + rt.int(k) + (" shuffles each of the ") + rt.int(size) + (" cards is back in its place for the first time."))) : rt.text(("" + ("Wieder zurück, denn ") + rt.int(k) + (" = ") + rt.int(Math.trunc(k / period)) + (" · ") + rt.int(period) + (". Bei ") + rt.int(size) + (" Karten passiert das alle ") + rt.int(period) + (" Mischungen.")), ("" + ("Back again, because ") + rt.int(k) + (" = ") + rt.int(Math.trunc(k / period)) + (" · ") + rt.int(period) + (". With ") + rt.int(size) + (" cards this happens every ") + rt.int(period) + (" shuffles."))));
}
if (isReversed) {
return rt.text("Halbzeit: Zwischen der obersten und der untersten Karte liegt alles genau verkehrt herum. Zurück ist der Stapel noch nicht.", "Halfway: between the top and the bottom card everything lies exactly the wrong way round. The deck is not back yet.");
}
return rt.text(("" + ("Noch durcheinander. Die gelbe Karte liegt auf Platz ") + rt.int(factor) + (" statt auf Platz 1.")), ("" + ("Still mixed up. The yellow card is in place ") + rt.int(factor) + (" instead of place 1.")));
}
export const SubgClockVisual = rt.struct("SubgClockVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "step", w: 'State', d: () => 4.0 }, { n: "seen", w: 'State', d: () => rt.set([4]) }], { body: (self) => SubgClockVisual_body(self) });
export const SubgClockVisual_sizes = rt.lazy(() => [12, 10, 7]);
export function SubgClockVisual_body(self) {
let n = rt.seq.at(SubgClockVisual_sizes(), self.choice);
let a = Math.min(Math.trunc(self.step), (n - 1));
let order = Math.trunc(n / subgGcd(a, n));
let path = rt.seq.map(new rt.Range(0, order, false), (($0) => (($0 * a) % n)));
let isAll = (order === n);
let $__builder0$5 = rt.v.haptic(rt.v.change(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SubgClockVisual_sizes(), (($0$2) => ("" + ("\\(\\mathbb{Z}/") + rt.int($0$2) + ("\\)")))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Uhr mit ") + rt.int(n) + (" Punkten, Weg mit Schrittweite ") + rt.int(a)), ("" + ("Clock with ") + rt.int(n) + (" points, path with step ") + rt.int(a))), ((context, size) => {
let dial = SubgDial(n, size);
SubgDial_ring(dial, context);
rt.ctx.stroke(context, SubgDial_loop(dial, path), (isAll ? SeqColor_good() : SeqColor_point()), rt.strokeStyle(2.5, undefined, "round"));
$L1: for (const k of rt.iter(new rt.Range(0, n, false))) {

let isHit = rt.seq.contains(path, k);
Ctx_seqDot(context, SubgDial_point(dial, k), (isHit ? (isAll ? SeqColor_good() : SeqColor_point()) : rt.color.tertiary), (isHit ? 6 : 4), (k === 0));
Ctx_seqLabel(context, ("" + rt.int(k)), SubgDial_label(dial, k), undefined, (isHit ? rt.color.ink : rt.color.secondary), 13, isHit);
}
}));
let $__builder2 = SeqSlider(rt.text("Schrittweite a", "Step a"), ("" + ("a = ") + rt.int(a)), rt.binding(self, "step"), new rt.Range(1, (n - 1), true));
let $__builder3 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.vstack(0, 5, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Schrittweite, darunter ihre Ordnung", "Step, with its order below")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.hstack(undefined, 3, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(1, n, false), (($k2) => $k2), ((k$2) => {
let isKnown = (rt.seq.contains(self.seen, k$2) || (k$2 === a));
let value = Math.trunc(n / subgGcd(k$2, n));
let $__builder0$3 = SubgCell(("" + rt.int(k$2)), (isKnown ? ("" + rt.int(value)) : "?"), (k$2 === a), (isKnown && (value === n)));
return $__builder0$3;
}));
return $__builder0$4;
}));
return rt.v.block($__builder0$2, $__builder1$2);
})), "ignore"), rt.text(("" + ("Ordnung von ") + rt.int(a) + (" ist ") + rt.int(order)), ("" + ("The order of ") + rt.int(a) + (" is ") + rt.int(order))));
let $__builder4 = SeqStatus((isAll ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), SubgClockVisual_status(self, a, n, order, path));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), self.step, undefined, (() => {
(($t3) => (self.seen = $t3[0], $t3[1]))(rt.sets.insert(self.seen, Math.trunc(self.step)));
})), self.choice, undefined, (() => {
self.step = 1;
self.seen = rt.set([1]);
})), "selection", a);
return $__builder0$5;
}
export function SubgClockVisual_status(self, a, n, order, path) {
if ((rt.seq.count(self.seen) === (n - 1))) {
let all = rt.seq.joined(rt.seq.map(rt.seq.filter(new rt.Range(1, n, false), (($0) => (subgGcd($0, n) === 1))), ((value) => rt.int(value))), ", ");
return rt.text(("" + ("Alle Schrittweiten getestet. Jeden Punkt erreichen nur ") + all + (". Mit der ") + rt.int(n) + (" haben sie nur den Teiler 1 gemeinsam.")), ("" + ("All steps tested. Only ") + all + (" reach every point. The only divisor they share with ") + rt.int(n) + (" is 1.")));
}
if ((order === n)) {
return rt.text(("" + ("Schrittweite ") + rt.int(a) + (" besucht alle ") + rt.int(n) + (" Punkte, bevor sie zur 0 zurückkommt.")), ("" + ("Step ") + rt.int(a) + (" visits all ") + rt.int(n) + (" points before it returns to 0.")));
}
return rt.text(("" + ("Nach ") + rt.int(order) + (" Schritten zurück bei 0. Erreicht werden nur ") + subgSet(rt.seq.sorted(path)) + "."), ("" + ("Back at 0 after ") + rt.int(order) + (" steps. Only ") + subgSet(rt.seq.sorted(path)) + (" are reached.")));
}
export const SubgBuildVisual = rt.struct("SubgBuildVisual", 'view', [{ n: "goal", w: 'State', d: () => 0 }, { n: "chosen", w: 'State', d: () => rt.set([0, 3]) }], { body: (self) => SubgBuildVisual_body(self) });
export const SubgBuildVisual_goals = rt.lazy(() => [3, 4, 5]);
export function SubgBuildVisual_gap(self) {
let items = rt.seq.sorted(self.chosen);
$L1: for (const a of rt.iter(items)) {

$L2: for (const b of rt.iter(items)) {
 if (!(((b >= a) && (!rt.seq.contains(self.chosen, ((a + b) % 12)))))) continue;
return [a, b];
}
}
return null;
}
export function SubgBuildVisual_body(self) {
let target = rt.seq.at(SubgBuildVisual_goals(), self.goal);
let gap = SubgBuildVisual_gap(self);
let isClosed = (rt.seq.contains(self.chosen, 0) && rt.eq(gap, null));
let missing = ((rt.seq.isEmpty(self.chosen) || isClosed) ? null : (rt.seq.contains(self.chosen, 0) ? rt.opt(gap, (($0) => (($0[0] + $0[1]) % 12))) : 0));
let $__builder0$6 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SubgBuildVisual_goals(), (($0$2) => rt.text(("" + ("Größe ") + rt.int($0$2)), ("" + ("Size ") + rt.int($0$2))))), rt.binding(self, "goal"));
let $__builder1$2 = rt.v.clip(rt.v.background(rt.v.frame(rt.v.geometry(((geo) => {
let dial = SubgDial(12, geo.size);
let $__builder0$4 = rt.v.zstack(undefined, (() => {
let $__builder0$2 = rt.v.canvas(undefined, undefined, undefined, ((context, _u) => {
SubgDial_ring(dial, context.v);
if ((isClosed && (rt.seq.count(self.chosen) > 1))) {
rt.ctx.stroke(context.v, SubgDial_loop(dial, rt.seq.sorted(self.chosen)), SeqColor_good(), rt.strokeStyle(2.5, undefined, "round"));
}
}));
let $__builder1 = rt.v.each(new rt.Range(0, 12, false), (($k1) => $k1), ((k) => {
let $__builder0$3 = rt.v.position(SubgBuildVisual_dot(self, k, isClosed, rt.eq(missing, k)), SubgDial_point(dial, k));
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1);
}));
return $__builder0$4;
})), undefined, 268), rt.v.overlay(rt.color.headerTint, rt.v.paperGrid(20))), rt.v.rounded(16));
let $__builder2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqButton(rt.text("Fehlende Summen ergänzen", "Add missing sums"), "plus", ((!isClosed) && (!rt.seq.isEmpty(self.chosen))), (() => {
let items = self.chosen;
$L2: for (const a of rt.iter(items)) {

$L3: for (const b of rt.iter(items)) {

(($t4) => (self.chosen = $t4[0], $t4[1]))(rt.sets.insert(self.chosen, ((a + b) % 12)));
}
}
(($t5) => (self.chosen = $t5[0], $t5[1]))(rt.sets.insert(self.chosen, 0));
}));
let $__builder1$3 = SeqResetButton((() => self.chosen = rt.set([0])));
return rt.v.block($__builder0$5, $__builder1$3);
}));
let $__builder3 = SeqStatus(((isClosed && (rt.seq.count(self.chosen) === target)) ? SeqStatus_Mood.good : (isClosed ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), SubgBuildVisual_status(self, target, gap, isClosed));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "selection", self.chosen), "success", (isClosed && (rt.seq.count(self.chosen) === target)), ((_u$2, now) => now));
return $__builder0$6;
}
export function SubgBuildVisual_dot(self, k, isClosed, isMissing) {
let isOn = rt.seq.contains(self.chosen, k);
return rt.v.a11yValue(rt.v.button((() => rt.animate(null, (() => (() => { if (isOn) {
return (($t1) => (self.chosen = $t1[0], $t1[1]))(rt.sets.remove(self.chosen, k));
} else {
return (($t2) => (self.chosen = $t2[0], $t2[1]))(rt.sets.insert(self.chosen, k));
} })()))), (() => {
let $__builder0 = rt.v.frame(rt.v.overlay(rt.v.background(rt.v.frame(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(k))), rt.appFont(15, "bold")), (isOn ? rt.color.white : (isMissing ? SeqColor_bad() : rt.color.ink))), 38, 38), rt.v.fill(rt.v.circle(), (isOn ? (isClosed ? SeqColor_good() : SeqColor_point()) : rt.color.card))), rt.v.stroke(rt.v.circle(), (isMissing ? SeqColor_bad() : rt.color.border), rt.strokeStyle((isMissing ? 2.5 : 1), undefined, undefined, undefined, (isMissing ? [4, 3] : [])))), 44, 44);
return $__builder0;
})), (isOn ? rt.text("ausgewählt", "selected") : (isMissing ? rt.text("fehlt", "missing") : "")));
}
export function SubgBuildVisual_status(self, target, gap, isClosed) {
if (rt.seq.isEmpty(self.chosen)) {
return rt.text("Die leere Menge ist nie eine Untergruppe. Tippe auf Zahlen.", "The empty set is never a subgroup. Tap numbers.");
}
if ((!rt.seq.contains(self.chosen, 0))) {
return rt.text("Die 0 fehlt. Ohne neutrales Element ist es keine Gruppe.", "0 is missing. Without a neutral element it is not a group.");
}
{ let $c1, gap$2; if (($c1 = gap, true) && $c1 != null && (gap$2 = $c1, true)) {
let raw = (gap$2[0] + gap$2[1]); let sum = (raw % 12);
let result = ((raw === sum) ? ("" + rt.int(sum)) : ("" + rt.int(raw) + (" ≡ ") + rt.int(sum)));
return rt.text(("" + ("Nicht abgeschlossen: ") + rt.int(gap$2[0]) + (" + ") + rt.int(gap$2[1]) + (" = ") + result + (", und die ") + rt.int(sum) + (" ist nicht dabei.")), ("" + ("Not closed: ") + rt.int(gap$2[0]) + (" + ") + rt.int(gap$2[1]) + (" = ") + result + (", and ") + rt.int(sum) + (" is not included.")));
} }
let list = subgSet(rt.seq.sorted(self.chosen));
if ((rt.seq.count(self.chosen) === target)) {
return rt.text(("" + ("Geschafft: ") + list + (" ist eine Untergruppe mit ") + rt.int(target) + (" Elementen.")), ("" + ("Done: ") + list + (" is a subgroup with ") + rt.int(target) + (" elements.")));
}
if ((rt.seq.count(self.chosen) === 12)) {
return rt.text(("" + ("Jetzt ist die ganze Uhr dabei. Sie ist eine Untergruppe, aber gesucht sind ") + rt.int(target) + (" Elemente.")), ("" + ("Now the whole clock is included. It is a subgroup, but you are looking for ") + rt.int(target) + (" elements.")));
}
if ((rt.seq.count(self.chosen) === 1)) {
return rt.text("{0} ist die kleinste Untergruppe. Nimm eine weitere Zahl dazu.", "{0} is the smallest subgroup. Add another number.");
}
return ((target === 5) ? rt.text(("" + list + (" ist eine Untergruppe, hat aber ") + rt.int(rt.seq.count(self.chosen)) + (" Elemente. Gelingt es auch mit 5?")), ("" + list + (" is a subgroup, but it has ") + rt.int(rt.seq.count(self.chosen)) + (" elements. Can it be done with 5?"))) : rt.text(("" + list + (" ist eine Untergruppe, hat aber ") + rt.int(rt.seq.count(self.chosen)) + (" Elemente. Gesucht sind ") + rt.int(target) + "."), ("" + list + (" is a subgroup, but it has ") + rt.int(rt.seq.count(self.chosen)) + (" elements. You are looking for ") + rt.int(target) + ".")));
}
export const SubgCosetVisual = rt.struct("SubgCosetVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "shift", w: 'State', d: () => 1.0 }, { n: "kept", w: 'State', d: () => rt.set([0]) }], { body: (self) => SubgCosetVisual_body(self) });
export const SubgCosetVisual_gaps = rt.lazy(() => [6, 4, 3]);
export function SubgCosetVisual_copy(self, g, gap) {
return rt.seq.sorted(rt.seq.map(new rt.Range(0, Math.trunc(12 / gap), false), (($0) => ((g + ($0 * gap)) % 12))));
}
export function SubgCosetVisual_body(self) {
let gap = rt.seq.at(SubgCosetVisual_gaps(), self.choice); let size = Math.trunc(12 / gap);
let g = Math.trunc(self.shift); let index = (g % gap);
let current = SubgCosetVisual_copy(self, g, gap);
let isFull = (rt.seq.count(self.kept) === gap);
let $__builder0$3 = rt.v.hapticWhen(rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SubgCosetVisual_gaps(), (($0) => (("\\(\\{" + rt.seq.joined(rt.seq.map(SubgCosetVisual_copy(self, 0, $0), ((value) => rt.int(value))), ", ")) + "\\}\\)"))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(260, rt.text(("" + ("Uhr mit der verschobenen Kopie ") + subgSet(current) + (" und ") + rt.int(rt.seq.count(self.kept)) + (" behaltenen Kopien")), ("" + ("Clock with the shifted copy ") + subgSet(current) + (" and ") + rt.int(rt.seq.count(self.kept)) + (" kept copies"))), ((context, area) => {
let dial = SubgDial(12, area);
SubgDial_ring(dial, context);
$L1: for (const k of rt.iter(rt.seq.sorted(self.kept))) {

rt.ctx.stroke(context, SubgDial_loop(dial, SubgCosetVisual_copy(self, k, gap)), ((k === 0) ? SeqColor_point() : rt.alpha(SeqColor_good(), 0.7)), rt.strokeStyle(((k === 0) ? 3 : 2), undefined, "round"));
}
rt.ctx.stroke(context, SubgDial_loop(dial, current), SeqColor_marker(), rt.strokeStyle(4, undefined, "round", undefined, (rt.seq.contains(self.kept, index) ? [7, 7] : [])));
$L2: for (const k$2 of rt.iter(new rt.Range(0, 12, false))) {

let isKept = rt.seq.contains(self.kept, (k$2 % gap));
let color = (isKept ? (((k$2 % gap) === 0) ? SeqColor_point() : SeqColor_good()) : rt.color.tertiary);
if (rt.seq.contains(current, k$2)) {
Ctx_seqDot(context, SubgDial_point(dial, k$2), SeqColor_marker(), 10);
}
Ctx_seqDot(context, SubgDial_point(dial, k$2), color, 6);
Ctx_seqLabel(context, ("" + rt.int(k$2)), SubgDial_label(dial, k$2), undefined, rt.color.ink, 13, rt.seq.contains(current, k$2));
}
}));
let $__builder2 = SeqSlider(rt.text("Verschiebung g", "Shift g"), ("" + ("g = ") + rt.int(g)), rt.binding(self, "shift"), new rt.Range(0, 11, true));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Diese Kopie behalten", "Keep this copy"), "pin.fill", (!rt.seq.contains(self.kept, index)), (() => {
(($t3) => (self.kept = $t3[0], $t3[1]))(rt.sets.insert(self.kept, index));
}));
let $__builder1$2 = null;
if ((rt.seq.count(self.kept) > 1)) {
let $__builder2$2 = SeqResetButton((() => self.kept = rt.set([0])));
let $__builder3 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = SeqStatus((isFull ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isFull ? rt.text(("" + ("Die Uhr ist voll: ") + rt.int(gap) + (" Kopien zu je ") + rt.int(size) + (" Punkten, ohne Lücke und ohne Überschneidung. 12 = ") + rt.int(gap) + (" · ") + rt.int(size) + "."), ("" + ("The clock is full: ") + rt.int(gap) + (" copies with ") + rt.int(size) + (" points each, no gaps and no overlaps. 12 = ") + rt.int(gap) + (" · ") + rt.int(size) + ".")) : ((g === 0) ? rt.text("Bei g = 0 liegt die Kopie auf H selbst. Schiebe g weiter.", "At g = 0 the copy lies on H itself. Move g on.") : (((g === index) && rt.seq.contains(self.kept, index)) ? rt.text(("" + rt.int(g) + (" + H = ") + subgSet(current) + (". Diese Kopie hast du behalten. Schiebe g weiter und suche die nächste.")), ("" + rt.int(g) + (" + H = ") + subgSet(current) + (". You have kept this copy. Move g on and look for the next one."))) : (rt.seq.contains(self.kept, index) ? rt.text(("" + rt.int(g) + (" + H = ") + subgSet(current) + (". Diese Kopie hast du schon, sie deckt sich ganz mit ") + ((index === 0) ? "H" : ("" + rt.int(index) + (" + H"))) + "."), ("" + rt.int(g) + (" + H = ") + subgSet(current) + (". You already have this copy, it coincides completely with ") + ((index === 0) ? "H" : ("" + rt.int(index) + (" + H"))) + ".")) : rt.text(("" + rt.int(g) + (" + H = ") + subgSet(current) + (". Kein einziger Punkt davon gehört zu einer Kopie, die du schon hast.")), ("" + rt.int(g) + (" + H = ") + subgSet(current) + (". Not a single point of it belongs to a copy you already have."))))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4);
})), self.choice, undefined, (() => {
self.shift = 1;
self.kept = rt.set([0]);
})), "selection", g), "success", isFull, ((_u, now) => now));
return $__builder0$3;
}
export const SubgLatticeVisual = rt.struct("SubgLatticeVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "picked", w: 'State', d: () => 0 }], { body: (self) => SubgLatticeVisual_body(self) });
export const SubgLatticeVisual_Node = rt.struct("SubgLatticeVisual_Node", 'plain', [{ n: "name" }, { n: "order" }, { n: "x" }, { n: "text" }, { n: "below" }]);
export const SubgLatticeVisual_Chart = rt.struct("SubgLatticeVisual_Chart", 'plain', [{ n: "title" }, { n: "divisors" }, { n: "nodes" }, { n: "closing" }]);
export function SubgLatticeVisual_charts(self) {
let whole = rt.text("Die ganze Gruppe ist immer eine Untergruppe von sich selbst.", "The whole group is always a subgroup of itself.");
return [SubgLatticeVisual_Chart("\\(\\mathbb{Z}/12\\)", [12, 6, 4, 3, 2, 1], [SubgLatticeVisual_Node("ℤ/12", 12, 0.5, whole, [1, 2]), SubgLatticeVisual_Node("⟨2⟩", 6, 0.24, "⟨2⟩ = {0, 2, 4, 6, 8, 10}.", [3, 4]), SubgLatticeVisual_Node("⟨3⟩", 4, 0.76, "⟨3⟩ = {0, 3, 6, 9}.", [4]), SubgLatticeVisual_Node("⟨4⟩", 3, 0.24, "⟨4⟩ = {0, 4, 8}.", [5]), SubgLatticeVisual_Node("⟨6⟩", 2, 0.76, "⟨6⟩ = {0, 6}.", [5]), SubgLatticeVisual_Node("{0}", 1, 0.5, rt.text("Das neutrale Element allein.", "The neutral element alone."), [])], rt.text("In jeder Zeile steht genau eine Untergruppe.", "Every row contains exactly one subgroup.")), SubgLatticeVisual_Chart("\\(D_3\\)", [6, 3, 2, 1], [SubgLatticeVisual_Node("D₃", 6, 0.5, whole, [1, 2, 3, 4]), SubgLatticeVisual_Node("⟨r⟩", 3, 0.08, rt.text("Die Drehungen {e, r, r²}.", "The rotations {e, r, r²}."), [5]), SubgLatticeVisual_Node("⟨s⟩", 2, 0.43, rt.text("Eine Spiegelung und e: {e, s}.", "One reflection and e: {e, s}."), [5]), SubgLatticeVisual_Node("⟨sr⟩", 2, 0.66, rt.text("Eine Spiegelung und e: {e, sr}.", "One reflection and e: {e, sr}."), [5]), SubgLatticeVisual_Node("⟨sr²⟩", 2, 0.89, rt.text("Eine Spiegelung und e: {e, sr²}.", "One reflection and e: {e, sr²}."), [5]), SubgLatticeVisual_Node("{e}", 1, 0.5, rt.text("Das neutrale Element allein.", "The neutral element alone."), [])], rt.text("Jede Zeile ist besetzt, die Zeile 2 sogar dreimal.", "Every row is occupied, row 2 even three times.")), SubgLatticeVisual_Chart("\\(A_4\\)", [12, 6, 4, 3, 2, 1], [SubgLatticeVisual_Node("A₄", 12, 0.5, whole, [1, 2, 3, 4, 5]), SubgLatticeVisual_Node("V", 4, 0.77, rt.text("Die drei halben Drehungen und e.", "The three half turns and e."), [6, 7, 8]), SubgLatticeVisual_Node("C₁", 3, 0.08, rt.text("Drehungen um die Achse durch Ecke 1: 0°, 120°, 240°.", "Rotations about the axis through vertex 1: 0°, 120°, 240°."), [9]), SubgLatticeVisual_Node("C₂", 3, 0.24, rt.text("Drehungen um die Achse durch Ecke 2: 0°, 120°, 240°.", "Rotations about the axis through vertex 2: 0°, 120°, 240°."), [9]), SubgLatticeVisual_Node("C₃", 3, 0.4, rt.text("Drehungen um die Achse durch Ecke 3: 0°, 120°, 240°.", "Rotations about the axis through vertex 3: 0°, 120°, 240°."), [9]), SubgLatticeVisual_Node("C₄", 3, 0.56, rt.text("Drehungen um die Achse durch Ecke 4: 0°, 120°, 240°.", "Rotations about the axis through vertex 4: 0°, 120°, 240°."), [9]), SubgLatticeVisual_Node("T₁", 2, 0.6, rt.text("Eine halbe Drehung und e.", "One half turn and e."), [9]), SubgLatticeVisual_Node("T₂", 2, 0.77, rt.text("Eine halbe Drehung und e.", "One half turn and e."), [9]), SubgLatticeVisual_Node("T₃", 2, 0.94, rt.text("Eine halbe Drehung und e.", "One half turn and e."), [9]), SubgLatticeVisual_Node("{e}", 1, 0.36, rt.text("Das neutrale Element allein.", "The neutral element alone."), [])], rt.text("Die Zeile 6 bleibt leer, obwohl 6 ein Teiler von 12 ist.", "Row 6 stays empty, although 6 divides 12."))];
}
export function SubgLatticeVisual_body(self) {
let chart = rt.seq.at(SubgLatticeVisual_charts(self), self.choice);
let node = rt.seq.at(chart.nodes, Math.min(self.picked, (rt.seq.count(chart.nodes) - 1)));
let rowHeight = 50;
let $__builder0$5 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SubgLatticeVisual_charts(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1$2 = rt.v.clip(rt.v.background(rt.v.frame(rt.v.geometry(((geo) => {
let left = 40; let width = ((geo.size.width - left) - 6);
let place = ((item) => {
let row = (rt.seq.firstIndex(chart.divisors, item.order) ?? 0);
return rt.point((left + (width * item.x)), ((rowHeight * (row + 0.5)) + 4));
});
let $__builder0$4 = rt.v.zstack(undefined, (() => {
let $__builder0$2 = rt.v.canvas(undefined, undefined, undefined, ((context, size) => {
$L3: for (const $i2 of rt.iter(rt.seq.enumerated(chart.divisors))) {
if (!(true)) continue; let row$2 = $i2[0]; let divisor = $i2[1];
let y = ((rowHeight * (row$2 + 0.5)) + 4);
let isEmpty = (!rt.seq.some(chart.nodes, (($0$2) => ($0$2.order === divisor))));
Ctx_seqLabel(context.v, ("" + rt.int(divisor)), rt.point(20, y), undefined, (isEmpty ? SeqColor_bad() : rt.color.secondary), 14, true);
if (isEmpty) {
let box = rt.rect(left, (y - 16), width, 32);
rt.ctx.fill(context.v, rt.paths.rounded(rt.paths.empty(), box, 9), rt.alpha(SeqColor_bad(), 0.14));
}
}
$L4: for (const item$2 of rt.iter(chart.nodes)) {

$L5: for (const k of rt.iter(item$2.below)) {

let isLit = ((item$2.name === node.name) || (rt.seq.at(chart.nodes, k).name === node.name));
Ctx_seqLine(context.v, place(item$2), place(rt.seq.at(chart.nodes, k)), (isLit ? SeqColor_point() : rt.alpha(rt.color.tertiary, 0.6)), (isLit ? 2.5 : 1.5));
}
}
}));
let $__builder1 = rt.v.each(rt.seq.indices(chart.nodes), (($k6) => $k6), ((k$2) => {
let $__builder0$3 = rt.v.position(SubgLatticeVisual_button(self, rt.seq.at(chart.nodes, k$2), (rt.seq.at(chart.nodes, k$2).name === node.name), (() => self.picked = k$2)), place(rt.seq.at(chart.nodes, k$2)));
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1);
}));
return $__builder0$4;
})), undefined, ((rowHeight * rt.seq.count(chart.divisors)) + 8)), rt.color.headerTint), rt.v.rounded(16));
let $__builder2 = SeqStatus(((self.choice === 2) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), (rt.text(("" + node.name + (", Größe ") + rt.int(node.order) + (". ") + node.text + (" ")), ("" + node.name + (", size ") + rt.int(node.order) + (". ") + node.text + (" "))) + chart.closing));
return rt.v.block($__builder0, $__builder1$2, $__builder2);
})), self.choice, undefined, (() => self.picked = 0)), "selection", self.picked);
return $__builder0$5;
}
export function SubgLatticeVisual_button(self, node, isOn, action) {
let shape = rt.v.rounded(9);
return rt.v.a11yTraits(rt.v.a11yLabel(rt.v.button(action, (() => {
let $__builder0 = rt.v.flex(rt.v.overlay(rt.v.background(rt.v.flex(rt.v.pad(rt.v.color(rt.v.fixed(rt.v.lineLimit(rt.v.font(rt.v.text(node.name), rt.appFont(15, "bold")), 1)), (isOn ? rt.color.white : rt.color.ink)), "horizontal", 8), 42, undefined, undefined, 32), rt.v.fill(shape, (isOn ? SeqColor_point() : rt.color.card))), rt.v.stroke(shape, rt.color.border)), undefined, undefined, undefined, 44);
return $__builder0;
})), rt.text(("" + node.name + (", Größe ") + rt.int(node.order)), ("" + node.name + (", size ") + rt.int(node.order)))), (isOn ? "selected" : []));
}
export const SubgRectangleVisual = rt.struct("SubgRectangleVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "base", w: 'State', d: () => 5.0 }, { n: "found", w: 'State', d: () => rt.set([4]) }], { body: (self) => SubgRectangleVisual_body(self) });
export const SubgRectangleVisual_primes = rt.lazy(() => [7, 13, 17]);
export function SubgRectangleVisual_rows(self, a, p) {
let free = rt.set(new rt.Range(1, p, false)); let result = [];
let $c1, start; $L2: while (($c1 = rt.seq.min(free), true) && $c1 != null && (start = $c1, true)) {

let row = [start]; let next = ((start * a) % p);
$L3: while ((next !== start)) {

(row = rt.seq.append(row, next));
next = ((next * a) % p);
}
(free = rt.sets.subtracting(free, row));
(result = rt.seq.append(result, row));
}
return result;
}
export function SubgRectangleVisual_body(self) {
let p = rt.seq.at(SubgRectangleVisual_primes(), self.choice);
let a = Math.min(Math.trunc(self.base), (p - 1));
let grid = SubgRectangleVisual_rows(self, a, p);
let width = rt.seq.count(rt.seq.at(grid, 0));
let divisors = rt.seq.filter(new rt.Range(2, p, false), (($0) => (((p - 1) % $0) === 0)));
let isDone = rt.seq.every(divisors, (($0$2) => (rt.seq.contains(self.found, $0$2) || ($0$2 === width))));
let $__builder0$4 = rt.v.hapticWhen(rt.v.haptic(rt.v.change(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SubgRectangleVisual_primes(), (($0$3) => ("" + ("\\(p = ") + rt.int($0$3) + ("\\)")))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Rechteck aus ") + rt.int(rt.seq.count(grid)) + (" Zeilen mit je ") + rt.int(width) + (" Zahlen")), ("" + ("Rectangle of ") + rt.int(rt.seq.count(grid)) + (" rows with ") + rt.int(width) + (" numbers each"))), ((context, size) => {
let byWidth = ((size.width - 16) / width);
let byHeight = ((size.height - 16) / rt.seq.count(grid));
let tile = Math.min(38, byWidth, byHeight, ...[]);
let left = ((size.width - (tile * width)) / 2);
let top = ((size.height - (tile * rt.seq.count(grid))) / 2);
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(grid))) {
if (!(true)) continue; let r = $i1[0]; let row = $i1[1];
$L4: for (const $i3 of rt.iter(rt.seq.enumerated(row))) {
if (!(true)) continue; let c = $i3[0]; let number = $i3[1];
let rect = rt.rect(((left + (c * tile)) + 1), ((top + (r * tile)) + 1), (tile - 2), (tile - 2));
let shape = rt.paths.rounded(rt.paths.empty(), rect, Math.min(7, (tile / 4)));
rt.ctx.fill(context, shape, ((r === 0) ? SeqColor_point() : rt.color.card));
rt.ctx.stroke(context, shape, ((r === 0) ? SeqColor_point() : rt.color.border), 1);
Ctx_seqLabel(context, ("" + rt.int(number)), rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, ((r === 0) ? rt.color.white : rt.color.ink), Math.min(15, (tile * 0.52)), true);
}
}
}));
let $__builder2 = SeqSlider(rt.text("Faktor a", "Factor a"), ("" + ("a = ") + rt.int(a)), rt.binding(self, "base"), new rt.Range(2, (p - 1), true));
let $__builder3 = rt.v.a11yChildren(rt.v.hstack(undefined, 6, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Breiten:", "Widths:")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.each(divisors, (($k5) => $k5), ((d) => {
let isFound = (rt.seq.contains(self.found, d) || (d === width));
let $__builder0$3 = rt.v.background(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label((isFound ? ("" + rt.int(d)) : "?")), rt.appFont(14, "bold"))), (isFound ? rt.color.white : rt.color.secondary)), 34, undefined, undefined, 28), rt.v.fill(rt.v.rounded(8), (isFound ? SeqColor_good() : rt.color.background)));
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1$2);
})), "combine");
let $__builder4 = SeqStatus((isDone ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), SubgRectangleVisual_status(self, a, p, width, rt.seq.count(grid), isDone));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), self.base, undefined, (() => {
(($t6) => (self.found = $t6[0], $t6[1]))(rt.sets.insert(self.found, rt.seq.count(rt.seq.at(SubgRectangleVisual_rows(self, Math.min(Math.trunc(self.base), (rt.seq.at(SubgRectangleVisual_primes(), self.choice) - 1)), rt.seq.at(SubgRectangleVisual_primes(), self.choice)), 0))));
})), self.choice, undefined, (() => {
self.base = 2;
self.found = rt.set([rt.seq.count(rt.seq.at(SubgRectangleVisual_rows(self, 2, rt.seq.at(SubgRectangleVisual_primes(), self.choice)), 0))]);
})), "selection", a), "success", isDone, ((_u, now) => now));
return $__builder0$4;
}
export function SubgRectangleVisual_status(self, a, p, width, height, isDone) {
let first = ((height === 1) ? rt.text(("" + ("Eine einzige Zeile: ") + rt.int(a) + (" erzeugt alle ") + rt.int((p - 1)) + (" Zahlen.")), ("" + ("A single row: ") + rt.int(a) + (" generates all ") + rt.int((p - 1)) + (" numbers."))) : rt.text(("" + rt.int(height) + (" Zeilen, jede ") + rt.int(width) + (" breit: ") + rt.int(height) + (" · ") + rt.int(width) + (" = ") + rt.int((p - 1)) + (". Also ist ord(") + rt.int(a) + (") = ") + rt.int(width) + "."), ("" + rt.int(height) + (" rows, each ") + rt.int(width) + (" wide: ") + rt.int(height) + (" · ") + rt.int(width) + (" = ") + rt.int((p - 1)) + (". So ord(") + rt.int(a) + (") = ") + rt.int(width) + ".")));
return (isDone ? (first + rt.text(("" + (" Du hast alle Breiten gefunden, und jede teilt ") + rt.int((p - 1)) + "."), ("" + (" You have found all widths, and each of them divides ") + rt.int((p - 1)) + "."))) : first);
}
