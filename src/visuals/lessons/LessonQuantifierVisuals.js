// Erzeugt mit `npm run port-visuals` aus LessonQuantifierVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const QuantLog = rt.struct("QuantLog", 'view', [{ n: "marks" }, { n: "judged", d: () => true }, { n: "onTap", d: () => null }], { body: (self) => QuantLog_body(self) });
export const QuantLog_bikes = rt.lazy(() => ["A", "B", "C"]);
export function QuantLog_hours(self) {
return rt.seq.count(rt.seq.at(self.marks, 0));
}
export function QuantLog_isEmpty(self, hour) {
return (!rt.seq.some(self.marks, (($0) => rt.seq.at($0, hour))));
}
export function QuantLog_isFull(self, bike) {
return rt.seq.every(rt.seq.at(self.marks, bike), (($0) => $0));
}
export function QuantLog_body(self) {
let $__builder0$7 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(rt.text("Stunde", "Hour")), rt.appFont(12, "semibold")), rt.color.secondary), 56, undefined, rt.al.leading);
let $__builder1 = rt.v.each(new rt.Range(0, QuantLog_hours(self), false), (($k1) => $k1), ((hour) => {
let $__builder0$2 = rt.v.flex(rt.v.color(rt.v.font(rt.v.label(("" + rt.int((hour + 1)))), rt.appFont(14, "bold")), ((self.judged && QuantLog_isEmpty(self, hour)) ? SeqColor_bad() : rt.color.secondary)), undefined, undefined, Infinity);
return $__builder0$2;
}));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$3 = rt.v.each(rt.seq.indices(self.marks), (($k2) => $k2), ((bike) => {
let $__builder0$6 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text((rt.text("Rad ", "Bike ") + rt.seq.at(QuantLog_bikes(), bike))), rt.appFont(14, "bold")), ((self.judged && QuantLog_isFull(self, bike)) ? SeqColor_good() : rt.color.ink)), 56, undefined, rt.al.leading);
let $__builder1$2 = rt.v.each(new rt.Range(0, QuantLog_hours(self), false), (($k3) => $k3), ((hour$2) => {
let $__builder0$5 = QuantLog_cell(self, bike, hour$2);
return $__builder0$5;
}));
return rt.v.block($__builder0$4, $__builder1$2);
}));
return $__builder0$6;
}));
return rt.v.block($__builder0$3, $__builder1$3);
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
return $__builder0$7;
}
export function QuantLog_cell(self, bike, hour) {
let isOn = rt.seq.at(rt.seq.at(self.marks, bike), hour);
let full = (self.judged && QuantLog_isFull(self, bike)); let empty = (self.judged && QuantLog_isEmpty(self, hour));
let shape = rt.v.rounded(10);
let box = rt.v.frame(rt.v.flex(rt.v.overlayOf(rt.v.overlay(rt.v.fill(shape, (empty ? rt.alpha(SeqColor_bad(), 0.16) : (full ? rt.alpha(SeqColor_good(), 0.18) : rt.color.card))), rt.v.stroke(shape, (empty ? rt.alpha(SeqColor_bad(), 0.6) : (full ? rt.alpha(SeqColor_good(), 0.6) : rt.color.border)))), undefined, (() => {
let $__builder0 = null;
if (isOn) {
let $__builder1 = rt.v.frame(rt.v.fill(rt.v.circle(), (full ? SeqColor_good() : SeqColor_point())), 18, 18);
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
}
return $__builder0;
})), undefined, undefined, Infinity), undefined, 44);
let label = rt.text(("" + ("Stunde ") + rt.int((hour + 1)) + (", Rad ") + rt.seq.at(QuantLog_bikes(), bike)), ("" + ("Hour ") + rt.int((hour + 1)) + (", bike ") + rt.seq.at(QuantLog_bikes(), bike)));
let value = (isOn ? rt.text("gestohlen", "stolen") : rt.text("nicht gestohlen", "not stolen"));
let $__builder0$2;
{ let $c1, onTap; if (($c1 = self.onTap, true) && $c1 != null && (onTap = $c1, true)) {
let $__builder1$2 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => onTap(bike, hour)))), (() => {
let $__builder0$3 = box;
return $__builder0$3;
})), label), value);
let $__builder2$2 = $__builder1$2;
$__builder0$2 = rt.v.either(0, $__builder2$2);
} else {
let $__builder3 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.a11yChildren(box), label), value);
let $__builder4 = $__builder3;
$__builder0$2 = rt.v.either(1, $__builder4);
} }
return $__builder0$2;
}
export const QuantVerdict = rt.struct("QuantVerdict", 'view', [{ n: "formula" }, { n: "isTrue" }, { n: "note", d: () => "" }], { body: (self) => QuantVerdict_body(self) });
export function QuantVerdict_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.fixed(rt.v.math(self.formula, 17)), rt.color.ink);
let $__builder1 = rt.v.spacer(6);
let $__builder2 = null;
if ((!(self.note === ""))) {
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(self.note), rt.appFont(13, "medium")), rt.color.secondary);
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe($__builder4);
} else {
$__builder2 = rt.v.maybe(null);
}
let $__builder5 = rt.v.background(rt.v.pad(rt.v.frame(rt.v.color(rt.v.font(rt.v.text((self.isTrue ? rt.text("wahr", "true") : rt.text("falsch", "false"))), rt.appFont(14, "bold")), (self.isTrue ? SeqColor_good() : SeqColor_bad())), 56), "vertical", 3), rt.v.fill(rt.v.capsule(), rt.alpha((self.isTrue ? SeqColor_good() : SeqColor_bad()), 0.14)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder5);
})), "combine");
return $__builder0$2;
}
export const QuantBikesVisual = rt.struct("QuantBikesVisual", 'view', [{ n: "day", w: 'State', d: () => 0 }, { n: "answer", w: 'State', d: () => (-1) }], { body: (self) => QuantBikesVisual_body(self) });
export const QuantBikesVisual_days = rt.lazy(() => [[0, 2, 1, 0, 2], [1, 1, 1, 1, 1], [0, 1, (-1), 2, 1]]);
export const QuantBikesVisual_solution = rt.lazy(() => [2, 0, 1]);
export function QuantBikesVisual_body(self) {
let marks = rt.seq.map(new rt.Range(0, 3, false), ((bike) => rt.seq.map(rt.seq.at(QuantBikesVisual_days(), self.day), (($0) => ($0 === bike)))));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Montag", "Monday"), rt.text("Dienstag", "Tuesday"), rt.text("Mittwoch", "Wednesday")], ({ get: (() => self.day), set: (($0$2) => {
self.day = $0$2;
self.answer = (-1);
}) }));
let $__builder1 = QuantLog(marks, (self.answer === rt.seq.at(QuantBikesVisual_solution(), self.day)));
let $__builder2 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text("„Jede Stunde wird ein Fahrrad gestohlen.“ Das …", "“Every hour a bike is stolen.” This is …")), rt.appFont(15, "semibold")), rt.color.ink), false, true);
let $__builder3 = SeqChips([rt.text("stimmt", "true"), rt.text("stimmt nicht", "false"), rt.text("je nachdem", "it depends")], rt.binding(self, "answer"));
let $__builder4 = SeqStatus(((self.answer < 0) ? SeqStatus_Mood.neutral : ((self.answer === rt.seq.at(QuantBikesVisual_solution(), self.day)) ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), QuantBikesVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", self.answer, ((_u, now) => (now === rt.seq.at(QuantBikesVisual_solution(), self.day))));
return $__builder0$2;
}
export function QuantBikesVisual_status(self) {
if (!((self.answer >= 0))) {
return rt.text("Sieh dir jede Spalte an, dann jede Zeile. Was meinst du?", "Look at every column, then at every row. What do you think?");
}
let right = (self.answer === rt.seq.at(QuantBikesVisual_solution(), self.day));
$W2: { const $s1 = self.day;
if (rt.eq(0, $s1)) {
return (right ? rt.text("Genau. In jeder Stunde fehlt irgendein Rad. Dass es immer dasselbe ist, stimmt nicht.", "Exactly. In every hour some bike is stolen. But it is not always the same one.") : rt.text("Prüfe beide Lesarten: Verschwindet jede Stunde irgendein Rad? Und ist es jedes Mal dasselbe?", "Check both readings: does some bike disappear every hour? And is it the same one each time?"));
break $W2; }
if (rt.eq(1, $s1)) {
return (right ? rt.text("Ja, und zwar in beiden Lesarten. Rad B trifft es jede Stunde, also trifft es auch jede Stunde irgendeines.", "Yes, in both readings. Bike B is stolen every hour, so some bike is stolen every hour.") : rt.text("Rad B ist in jeder Stunde dran. Prüfe, ob eine der beiden Lesarten hier überhaupt scheitern kann.", "Bike B is stolen every hour. Check whether either reading can fail here at all."));
break $W2; }
{
return (right ? rt.text("Richtig. In Stunde 3 wurde nichts gestohlen. Damit scheitern beide Lesarten.", "Right. Nothing was stolen in hour 3. So both readings fail.") : rt.text("Sieh dir Stunde 3 an. Was sagt der Satz über diese Stunde?", "Look at hour 3. What does the sentence say about this hour?"));
break $W2; }
}
}
export const QuantMembersVisual = rt.struct("QuantMembersVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "members", w: 'State', d: () => rt.set(new rt.Range((-3), 3, true)) }], { body: (self) => QuantMembersVisual_body(self) });
export const QuantMembersVisual_titles = rt.lazy(() => ["\\(x^2 = 4\\)", "\\(x > 0\\)", "\\(x^2 \\ge x\\)"]);
export function QuantMembersVisual_holds(self, x) {
return rt.seq.at([((x * x) === 4), (x > 0), ((x * x) >= x)], self.choice);
}
export function QuantMembersVisual_body(self) {
let hits = rt.seq.sorted(rt.seq.filterSet(self.members, ((self$) => ((x) => QuantMembersVisual_holds(self$, x)))(self))); let misses = rt.seq.sorted(rt.seq.filterSet(self.members, (($0) => (!QuantMembersVisual_holds(self, $0)))));
let $__builder0$8 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.fixed(rt.v.math("\\(A(x):\\)", 16)), rt.color.secondary);
let $__builder1 = SeqChips(QuantMembersVisual_titles(), rt.binding(self, "choice"));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = rt.v.background(rt.v.padAll(rt.v.hstack(undefined, 5, (() => {
let $__builder0$5 = rt.v.each(new rt.Range((-3), 3, true), (($k1) => $k1), ((x$2) => {
let isIn = rt.seq.contains(self.members, x$2);
let $__builder0$4 = rt.v.a11yValue(rt.v.button((() => rt.animate(null, (() => (() => { if (isIn) {
return (($t2) => (self.members = $t2[0], $t2[1]))(rt.sets.remove(self.members, x$2));
} else {
return (($t3) => (self.members = $t3[0], $t3[1]))(rt.sets.insert(self.members, x$2));
} })()))), (() => {
let $__builder0$3 = rt.v.overlay(rt.v.background(rt.v.frame(rt.v.flex(rt.v.color(rt.v.font(rt.v.text(rt.seqNumber(x$2)), rt.appFont(17, "bold")), (isIn ? rt.color.white : rt.color.tertiary)), undefined, undefined, Infinity), undefined, 44), rt.v.fill(rt.v.rounded(12), ((!isIn) ? rt.color.clear : (QuantMembersVisual_holds(self, x$2) ? SeqColor_good() : SeqColor_bad())))), rt.v.stroke(rt.v.rounded(12), (isIn ? rt.color.clear : rt.color.tertiary), rt.strokeStyle(1.5, undefined, undefined, undefined, [4, 4])));
return $__builder0$3;
})), (isIn ? rt.text("in M", "in M") : rt.text("nicht in M", "not in M")));
return $__builder0$4;
}));
return $__builder0$5;
})), 10), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$2 = rt.v.vstack(undefined, 9, (() => {
let $__builder0$6 = QuantVerdict("\\(\\forall x \\in M:\\; A(x)\\)", rt.seq.isEmpty(misses), (rt.opt(rt.seq.first(misses), (($0$2) => (rt.text("wegen ", "because of ") + rt.seqNumber($0$2)))) ?? ""));
let $__builder1$3 = QuantVerdict("\\(\\exists x \\in M:\\; A(x)\\)", (!rt.seq.isEmpty(hits)), (rt.opt(rt.seq.first(hits), (($0$3) => (rt.text("z. B. ", "e.g. ") + rt.seqNumber($0$3)))) ?? ""));
let $__builder2 = QuantVerdict("\\(\\exists! x \\in M:\\; A(x)\\)", (rt.seq.count(hits) === 1), ((rt.seq.count(hits) === 1) ? "" : rt.text(("" + rt.int(rt.seq.count(hits)) + (" Treffer")), ("" + rt.int(rt.seq.count(hits)) + (" hits")))));
return rt.v.block($__builder0$6, $__builder1$3, $__builder2);
}));
let $__builder3$2 = rt.v.hstack(0.5, 10, (() => {
let $__builder0$7 = SeqStatus((rt.seq.isEmpty(self.members) ? SeqStatus_Mood.neutral : ((rt.seq.isEmpty(misses) && (rt.seq.count(hits) === 1)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), QuantMembersVisual_status(self, hits, misses));
let $__builder1$4 = null;
if ((rt.seq.count(self.members) < 7)) {
let $__builder2$3 = SeqResetButton((() => self.members = rt.set(new rt.Range((-3), 3, true))));
let $__builder3 = $__builder2$3;
$__builder1$4 = rt.v.maybe($__builder3);
} else {
$__builder1$4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$7, $__builder1$4);
}));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3$2);
})), "selection", self.members);
return $__builder0$8;
}
export function QuantMembersVisual_status(self, hits, misses) {
if (rt.seq.isEmpty(self.members)) {
return rt.text("M ist leer: ∀ ist wahr, ∃ ist falsch. Das ist kein Versehen. Warum es so ist, liest du in Kapitel 2.", "M is empty: ∀ is true, ∃ is false. That is no mistake. Chapter 2 explains why.");
}
if ((rt.seq.isEmpty(misses) && (rt.seq.count(hits) === 1))) {
return rt.text("Alle drei sind wahr. M enthält genau eine Zahl, und sie erfüllt A(x).", "All three are true. M contains exactly one number, and it satisfies A(x).");
}
if (rt.seq.isEmpty(misses)) {
return rt.text("Kein Gegenbeispiel in M, also ist ∀ wahr. „Genau ein“ stimmt noch nicht.", "No counterexample in M, so ∀ is true. “Exactly one” does not hold yet.");
}
return (rt.seq.isEmpty(hits) ? rt.text("Keine Zahl in M erfüllt A(x). Damit scheitern alle drei.", "No number in M satisfies A(x). So all three fail.") : rt.text("Grün erfüllt A(x), Orange nicht. Jede orange Zahl in M ist ein Gegenbeispiel für ∀.", "Green satisfies A(x), orange does not. Every orange number in M is a counterexample to ∀."));
}
export const QuantFilterVisual = rt.struct("QuantFilterVisual", 'view', [{ n: "sentence", w: 'State', d: () => 0 }, { n: "link", w: 'State', d: () => 1 }], { body: (self) => QuantFilterVisual_body(self) });
export function QuantFilterVisual_premise(self, n) {
return ((self.sentence === 0) ? ((n % 6) === 0) : ((n % 4) === 0));
}
export function QuantFilterVisual_claim(self, n) {
return ((self.sentence === 0) ? ((n % 3) === 0) : ((n % 2) === 1));
}
export function QuantFilterVisual_holds(self, n) {
return ((self.link === 0) ? ((!QuantFilterVisual_premise(self, n)) || QuantFilterVisual_claim(self, n)) : (QuantFilterVisual_premise(self, n) && QuantFilterVisual_claim(self, n)));
}
export function QuantFilterVisual_body(self) {
let hits = rt.seq.filter(new rt.Range(1, 12, true), ((self$) => ((n) => QuantFilterVisual_holds(self$, n)))(self));
let formula = ((self.sentence === 0) ? (rt.seq.count(hits) === 12) : (!rt.seq.isEmpty(hits)));
let truth = (self.sentence === 0);
let fits = ((self.sentence === 0) === (self.link === 0));
let $__builder0$7 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Satz 1", "Sentence 1"), rt.text("Satz 2", "Sentence 2")], rt.binding(self, "sentence"));
let $__builder1$2 = rt.v.hstack("first", 8, (() => {
let $__builder0$2 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(((self.sentence === 0) ? rt.text("„Jedes Vielfache von 6 ist durch 3 teilbar.“", "“Every multiple of 6 is divisible by 3.”") : rt.text("„Ein Vielfaches von 4 ist ungerade.“", "“Some multiple of 4 is odd.”"))), rt.appFont(15, "semibold")), rt.color.ink), false, true);
let $__builder1 = rt.v.spacer(4);
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((truth ? rt.text("wahr", "true") : rt.text("falsch", "false"))), rt.appFont(14, "bold")), (truth ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = rt.v.color(rt.v.font(rt.v.text(rt.text("Zeichen", "Symbol")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$3 = SeqChips(["\\(\\Rightarrow\\)", "\\(\\land\\)"], rt.binding(self, "link"));
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder3 = rt.v.background(rt.v.padAll(rt.v.lazyGrid(rt.seq.repeat(rt.v.gridItem(null, 6), 6), undefined, 6, undefined, (() => {
let $__builder0$6 = rt.v.each(new rt.Range(1, 12, true), (($k1) => $k1), ((n$2) => {
let on = QuantFilterVisual_holds(self, n$2);
let $__builder0$5 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.a11yChildren(rt.v.background(rt.v.frame(rt.v.flex(rt.v.vstack(undefined, 1, (() => {
let $__builder0$4 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(n$2))), rt.appFont(17, "bold")), (on ? SeqColor_good() : SeqColor_bad()));
let $__builder1$4 = rt.v.color(rt.v.font(rt.v.label((QuantFilterVisual_premise(self, n$2) ? "A" : " ")), rt.appFont(11, "bold")), rt.color.secondary);
return rt.v.block($__builder0$4, $__builder1$4);
})), undefined, undefined, Infinity), undefined, 44), rt.v.fill(rt.v.rounded(10), rt.alpha((on ? SeqColor_good() : SeqColor_bad()), 0.15)))), ("" + rt.int(n$2))), (on ? rt.text("Klammer wahr", "bracket true") : rt.text("Klammer falsch", "bracket false")));
return $__builder0$5;
}));
return $__builder0$6;
})), 10), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder4 = rt.v.color(rt.v.font(rt.v.text(((self.sentence === 0) ? rt.text("A(n): 6 teilt n.  B(n): 3 teilt n.", "A(n): 6 divides n.  B(n): 3 divides n.") : rt.text("A(n): 4 teilt n.  B(n): n ist ungerade.", "A(n): 4 divides n.  B(n): n is odd."))), rt.appFont(13, "medium")), rt.color.secondary);
let $__builder5 = QuantVerdict((((("\\(" + ((self.sentence === 0) ? "\\forall" : "\\exists")) + " n:\\; (A(n) ") + ((self.link === 0) ? "\\Rightarrow" : "\\land")) + " B(n))\\)"), formula);
let $__builder6 = SeqStatus((fits ? SeqStatus_Mood.good : SeqStatus_Mood.bad), QuantFilterVisual_status(self));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4, $__builder5, $__builder6);
}));
return $__builder0$7;
}
export function QuantFilterVisual_status(self) {
$W2: { const $s1 = [self.sentence, self.link];
if (rt.eq(0, $s1[0]) && rt.eq(0, $s1[1])) {
return rt.text("Passt. Zahlen ohne A stören nicht, und 6 und 12 sind beide durch 3 teilbar.", "It fits. Numbers without A do no harm, and 6 and 12 are both divisible by 3.");
break $W2; }
if (rt.eq(0, $s1[0])) {
return rt.text("Passt nicht. Die Formel verlangt, dass jede Zahl ein Vielfaches von 6 ist. Schon die 1 macht sie falsch.", "It does not fit. The formula demands that every number is a multiple of 6. The 1 already makes it false.");
break $W2; }
if (rt.eq(0, $s1[1])) {
return rt.text("Passt nicht. Schon die 1 macht die Formel wahr, obwohl sie gar kein Vielfaches von 4 ist.", "It does not fit. The 1 already makes the formula true, although it is not a multiple of 4.");
break $W2; }
{
return rt.text("Passt. Keine Zahl ist zugleich Vielfaches von 4 und ungerade, also ist auch die Formel falsch.", "It fits. No number is both a multiple of 4 and odd, so the formula is false too.");
break $W2; }
}
}
export const QuantGameVisual = rt.struct("QuantGameVisual", 'view', [{ n: "rule", w: 'State', d: () => 0 }, { n: "order", w: 'State', d: () => 0 }, { n: "round", w: 'State', d: () => 0 }, { n: "y", w: 'State', d: () => 0.0 }, { n: "answered", w: 'State', d: () => false }], { body: (self) => QuantGameVisual_body(self) });
export const QuantGameVisual_challenges = rt.lazy(() => [3, (-6), 8, 0, (-9)]);
export const QuantGameVisual_titles = rt.lazy(() => ["\\(x < y\\)", "\\(x + y = 0\\)", "\\(x \\cdot y = 0\\)"]);
export function QuantGameVisual_holds(self, x, y) {
return rt.seq.at([(x < y), ((x + y) === 0), ((x * y) === 0)], self.rule);
}
export function QuantGameVisual_attack(self, y) {
$W2: { const $s1 = self.rule;
if (rt.eq(0, $s1)) {
return y;
break $W2; }
if (rt.eq(1, $s1)) {
return ((y === 0) ? 1 : y);
break $W2; }
{
return ((y === 0) ? 7 : 1);
break $W2; }
}
}
export function QuantGameVisual_body(self) {
let mine = Math.trunc(self.y);
let x = ((self.order === 0) ? rt.seq.at(QuantGameVisual_challenges(), self.round) : (self.answered ? QuantGameVisual_attack(self, mine) : null));
let won = (rt.opt(x, (($0) => QuantGameVisual_holds(self, $0, mine))) ?? false);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(QuantGameVisual_titles(), ({ get: (() => self.rule), set: (($0$2) => {
self.rule = $0$2;
QuantGameVisual_restart(self);
}) }));
let $__builder1 = SeqChips(["\\(\\forall x \\, \\exists y\\)", "\\(\\exists y \\, \\forall x\\)"], ({ get: (() => self.order), set: (($0$3) => {
self.order = $0$3;
QuantGameVisual_restart(self);
}) }));
let $__builder2$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2;
if ((self.order === 0)) {
let $__builder1$2 = QuantGameVisual_move(self, x, false, 1);
let $__builder2 = QuantGameVisual_move(self, mine, true, 2);
let $__builder3 = rt.v.block($__builder1$2, $__builder2);
$__builder0$2 = rt.v.either(0, $__builder3);
} else {
let $__builder4 = QuantGameVisual_move(self, mine, true, 1);
let $__builder5 = QuantGameVisual_move(self, x, false, 2);
let $__builder6 = rt.v.block($__builder4, $__builder5);
$__builder0$2 = rt.v.either(1, $__builder6);
}
return $__builder0$2;
}));
let $__builder3$2 = SeqPlot(98, (rt.opt(x, (($0$4) => rt.text(("" + ("Zahlengerade, x = ") + rt.int($0$4) + (", y = ") + rt.int(mine)), ("" + ("Number line, x = ") + rt.int($0$4) + (", y = ") + rt.int(mine))))) ?? rt.text(("" + ("Zahlengerade, y = ") + rt.int(mine)), ("" + ("Number line, y = ") + rt.int(mine)))), ((context, size) => {
let scale = SeqScale(new rt.Range((-10.5), 10.5, true), new rt.Range(0, 1, true), size, 12);
let line = 48;
Ctx_seqLine(context, rt.point(10, line), rt.point((size.width - 10), line), rt.color.tertiary, 2);
$L1: for (const tick of rt.iter(new rt.Range((-10), 10, true))) {

let px = SeqScale_x_2(scale, tick);
let long$ = ((tick % 5) === 0);
Ctx_seqLine(context, rt.point(px, (line - (long$ ? 5 : 3))), rt.point(px, (line + (long$ ? 5 : 3))), rt.color.tertiary, 1);
if (long$) {
Ctx_seqLabel(context, rt.seqNumber(tick), rt.point(px, 87));
}
}
{ let $c2, x$2; if (($c2 = x, true) && $c2 != null && (x$2 = $c2, true)) {
let p = rt.point(SeqScale_x_2(scale, x$2), line);
Ctx_seqDot(context, p, SeqColor_point(), 7);
Ctx_seqLabel(context, "x", rt.point(p.x, (line - 26)), undefined, SeqColor_point(), 15, true);
} }
let q = rt.point(SeqScale_x_2(scale, mine), line);
Ctx_seqDot(context, q, rt.color.navy, 7);
Ctx_seqDot(context, q, SeqColor_marker(), 5);
Ctx_seqLabel(context, "y", rt.point(q.x, (line + 17)), undefined, rt.color.ink, 15, true);
}));
let $__builder4$2 = SeqSlider(rt.text("Du wählst y", "You choose y"), ("y = " + rt.seqNumber(self.y)), ({ get: (() => self.y), set: (($0$5) => {
self.y = $0$5;
self.answered = false;
}) }), new rt.Range((-10), 10, true));
let $__builder5$2 = SeqStatus((rt.eq(x, null) ? SeqStatus_Mood.neutral : (won ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), QuantGameVisual_status(self, x, mine, won));
let $__builder6$2;
if ((self.order === 0)) {
let $__builder7 = SeqButton(rt.text("Gegner wählt neues x", "Opponent picks a new x"), "arrow.right", won, (() => self.round = ((self.round + 1) % rt.seq.count(QuantGameVisual_challenges()))));
let $__builder8 = $__builder7;
$__builder6$2 = rt.v.either(0, $__builder8);
} else {
let $__builder9 = SeqButton(rt.text("Festlegen, Gegner zieht", "Commit, opponent moves"), "lock.fill", (!self.answered), (() => self.answered = true));
let $__builder10 = $__builder9;
$__builder6$2 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder4$2, $__builder5$2, $__builder6$2);
})), "success", won, ((_u, now) => now));
return $__builder0$3;
}
export function QuantGameVisual_restart(self) {
self.round = 0;
self.y = 0;
self.answered = false;
}
export function QuantGameVisual_move(self, value, mine, step) {
return rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.pad(rt.v.minScale(rt.v.lineLimit(rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(step) + ".")), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text((mine ? rt.text("Du", "You") : rt.text("Gegner", "Opponent"))), rt.appFont(14, "semibold")), rt.color.ink);
let $__builder2 = rt.v.spacer(2);
let $__builder3 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(((mine ? "y = " : "x = ") + (rt.opt(value, (($0) => rt.seqNumber($0))) ?? "?"))), rt.appFont(15, "bold"))), (mine ? rt.color.ink : SeqColor_point()));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), 1), 0.8), "horizontal", 10), undefined, undefined, Infinity, 38), rt.v.fill(rt.v.rounded(12), (mine ? rt.alpha(rt.color.brandYellow, 0.35) : rt.color.accentSoft))), "combine");
}
export function QuantGameVisual_check(self, x, y) {
let a = rt.seqNumber(x); let b = ((y < 0) ? (("(" + rt.seqNumber(y)) + ")") : ("" + rt.int(y)));
$W2: { const $s1 = self.rule;
if (rt.eq(0, $s1)) {
return ((a + " < ") + rt.seqNumber(y));
break $W2; }
if (rt.eq(1, $s1)) {
return ((((a + " + ") + b) + " = ") + rt.seqNumber((x + y)));
break $W2; }
{
return ((((a + " · ") + b) + " = ") + rt.seqNumber((x * y)));
break $W2; }
}
}
export function QuantGameVisual_status(self, x, y, won) {
let $c1, x$2; if (!(($c1 = x, true) && $c1 != null && (x$2 = $c1, true))) {
return rt.text("Du ziehst zuerst und musst dich festlegen. Such ein y, gegen das der Gegner kein x findet.", "You move first and have to commit. Look for a y against which the opponent finds no x.");
}
let result = QuantGameVisual_check(self, x$2, y);
if ((self.order === 0)) {
if (!(won)) {
return ((self.rule === 0) ? rt.text(("" + result + (" ist falsch. Du siehst x schon, also reagiere darauf.")), ("" + result + (" is false. You already see x, so react to it."))) : rt.text(("" + result + (", das sollte 0 sein. Du siehst x schon, also reagiere darauf.")), ("" + result + (", but it should be 0. You already see x, so react to it."))));
}
let tail = rt.seq.at([rt.text("Mit y = x + 1 gewinnst du jede Runde.", "With y = x + 1 you win every round."), rt.text("Mit y = −x gewinnst du jede Runde.", "With y = −x you win every round."), rt.text("Mit y = 0 gewinnst du jede Runde.", "With y = 0 you win every round.")], self.rule);
return (rt.text(("" + ("Gewonnen: ") + result + (". ")), ("" + ("You win: ") + result + (". "))) + tail);
}
if (won) {
return rt.text(("" + ("Gewonnen: ") + result + (". Dein y = 0 passt zu jedem x, der Gegner ist machtlos.")), ("" + ("You win: ") + result + (". Your y = 0 works for every x, the opponent is powerless.")));
}
$W3: { const $s2 = self.rule;
if (rt.eq(0, $s2)) {
return rt.text(("" + ("Verloren: ") + result + (" ist falsch. Der Gegner nimmt dein eigenes y. Das geht immer.")), ("" + ("You lose: ") + result + (" is false. The opponent takes your own y. That always works.")));
break $W3; }
if (rt.eq(1, $s2)) {
return rt.text(("" + ("Verloren: ") + result + (". Dein y passt nur zu einem einzigen x, und der Gegner nimmt ein anderes.")), ("" + ("You lose: ") + result + (". Your y fits only one single x, and the opponent takes another one.")));
break $W3; }
{
return rt.text(("" + ("Verloren: ") + result + (". Es gibt aber ein y, gegen das der Gegner nichts machen kann.")), ("" + ("You lose: ") + result + (". But there is a y against which the opponent can do nothing.")));
break $W3; }
}
}
export const QuantGridVisual = rt.struct("QuantGridVisual", 'view', [{ n: "goal", w: 'State', d: () => 0 }, { n: "marks", w: 'State', d: () => rt.seq.repeat(rt.seq.repeat(false, 5), 3) }], { body: (self) => QuantGridVisual_body(self) });
export function QuantGridVisual_goals(self) {
return [rt.text("Mach die erste Aussage wahr und die zweite falsch.", "Make the first statement true and the second one false."), rt.text("Mach beide Aussagen wahr.", "Make both statements true."), rt.text("Mach die erste Aussage falsch und die zweite wahr.", "Make the first statement false and the second one true.")];
}
export function QuantGridVisual_body(self) {
let every = rt.seq.every(new rt.Range(0, 5, false), ((hour) => rt.seq.some(self.marks, (($0) => rt.seq.at($0, hour)))));
let full = rt.seq.some(self.marks, (($0$2) => rt.seq.every($0$2, (($0$3) => $0$3))));
let reached = rt.seq.at([(every && (!full)), (every && full), false], self.goal);
let $__builder0$4 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(new rt.Range(1, 3, true), (($0$4) => rt.text(("" + ("Ziel ") + rt.int($0$4)), ("" + ("Goal ") + rt.int($0$4))))), rt.binding(self, "goal"));
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(QuantGridVisual_goals(self), self.goal)), rt.appFont(15, "semibold")), rt.color.ink), false, true);
let $__builder2 = QuantLog(self.marks, undefined, ((bike, hour$2) => (self.marks = rt.setAt(self.marks, bike, rt.setAt(rt.seq.at(self.marks, bike), hour$2, !rt.seq.at(rt.seq.at(self.marks, bike), hour$2))))));
let $__builder3 = rt.v.vstack(undefined, 9, (() => {
let $__builder0$2 = QuantVerdict("\\(\\forall h \\, \\exists r:\\; S(h,\\, r)\\)", every);
let $__builder1$2 = QuantVerdict("\\(\\exists r \\, \\forall h:\\; S(h,\\, r)\\)", full);
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = rt.v.hstack(0.5, 10, (() => {
let $__builder0$3 = SeqStatus((reached ? SeqStatus_Mood.good : (((self.goal === 2) && full) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), QuantGridVisual_status(self, every, full, reached));
let $__builder1$3 = null;
if (rt.seq.contains(rt.seq.flat(self.marks), true)) {
let $__builder2$2 = SeqResetButton((() => self.marks = rt.seq.map(self.marks, (($0$5) => rt.seq.map($0$5, ((_u) => false))))));
let $__builder3$2 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.marks), "success", reached, ((_u$2, now) => now));
return $__builder0$4;
}
export function QuantGridVisual_status(self, every, full, reached) {
if (((self.goal === 2) && full)) {
return rt.text("Die volle Zeile trifft jede Spalte, also ist auch die erste Aussage wahr. Dieses Ziel ist unmöglich.", "The full row hits every column, so the first statement is true as well. This goal is impossible.");
}
if (reached) {
return ((self.goal === 0) ? rt.text("Geschafft. Jede Stunde hat ein Rad, aber kein Rad ist jede Stunde dran.", "Done. Every hour has a bike, but no bike is stolen every hour.") : rt.text("Geschafft. Ein Rad ist jede Stunde dran, und damit ist automatisch jede Stunde versorgt.", "Done. One bike is stolen every hour, and that automatically covers every hour."));
}
if (((self.goal === 0) && full)) {
return rt.text("Eine Zeile ist voll, also ist auch die zweite Aussage wahr. Verteile die Punkte auf mehrere Räder.", "One row is full, so the second statement is true too. Spread the dots over several bikes.");
}
if (every) {
return rt.text("Jede Spalte hat einen Punkt. Für die zweite Aussage muss eine Zeile ganz voll sein.", "Every column has a dot. For the second statement one row has to be completely full.");
}
return rt.text("Tippe in die Felder. Orange Spalten sind noch leer.", "Tap the cells. Orange columns are still empty.");
}
export const QuantNegateVisual = rt.struct("QuantNegateVisual", 'view', [{ n: "example", w: 'State', d: () => 0 }, { n: "step", w: 'State', d: () => 0 }, { n: "wrong", w: 'State', d: () => (-1) }], { body: (self) => QuantNegateVisual_body(self) });
export const QuantNegateVisual_Move = rt.struct("QuantNegateVisual_Move", 'plain', [{ n: "rest" }, { n: "options" }, { n: "right" }, { n: "hints" }]);
export function QuantNegateVisual_examples(self) {
let keepRange = rt.text("Der Bereich bleibt stehen. Nur das ∀ oder ∃ davor dreht sich um.", "The range stays. Only the ∀ or ∃ in front of it flips.");
let turn = rt.text("Der Quantor muss umgedreht werden, sobald das ¬ an ihm vorbeizieht.", "The quantifier has to flip as soon as ¬ passes it.");
return [[QuantNegateVisual_Move("\\forall x \\in \\mathbb{R} \\; \\exists n \\in \\mathbb{N}:\\; n > x", ["\\forall x \\in \\mathbb{R}", "\\exists x \\in \\mathbb{R}", "\\exists x \\notin \\mathbb{R}"], 1, [turn, "", keepRange]), QuantNegateVisual_Move("\\exists n \\in \\mathbb{N}:\\; n > x", ["\\forall n \\in \\mathbb{N}:", "\\exists n \\in \\mathbb{N}:", "\\forall n \\notin \\mathbb{N}:"], 0, ["", turn, keepRange]), QuantNegateVisual_Move("(n > x)", ["n < x", "n \\ge x", "n \\le x"], 2, [rt.text("Und wenn n = x ist? Dann ist n > x falsch, die Verneinung muss also wahr sein.", "What if n = x? Then n > x is false, so the negation has to be true."), rt.text("Für n = 5 und x = 3 wären n > x und n ≥ x beide wahr. Das darf bei einer Verneinung nie passieren.", "For n = 5 and x = 3 both n > x and n ≥ x would be true. That must never happen with a negation."), ""])], [QuantNegateVisual_Move("\\exists y > 0 \\; \\forall x > 0:\\; y \\le x", ["\\forall y \\le 0", "\\exists y > 0", "\\forall y > 0"], 2, [keepRange, turn, ""]), QuantNegateVisual_Move("\\forall x > 0:\\; y \\le x", ["\\forall x > 0:", "\\exists x > 0:", "\\exists x \\le 0:"], 1, [turn, "", keepRange]), QuantNegateVisual_Move("(y \\le x)", ["y > x", "y \\ge x", "y < x"], 0, ["", rt.text("Bei y = x wären dann beide wahr. Aus ≤ wird >, ohne Gleichheit.", "With y = x both would be true. ≤ becomes >, without equality."), rt.text("Für y < x ist y ≤ x ja gerade wahr. Gesucht ist der Fall, in dem es falsch ist.", "For y < x the statement y ≤ x is true. We need the case where it is false.")])], [QuantNegateVisual_Move("\\forall n \\in \\mathbb{N}:\\; (P(n) \\Rightarrow U(n))", ["\\exists n \\in \\mathbb{N}:", "\\exists n \\notin \\mathbb{N}:", "\\forall n \\in \\mathbb{N}:"], 0, ["", keepRange, turn]), QuantNegateVisual_Move("(P(n) \\Rightarrow U(n))", ["P(n) \\Rightarrow \\neg U(n)", "P(n) \\land \\neg U(n)", "\\neg P(n) \\land \\neg U(n)"], 1, [rt.text("Das wäre schon für n = 4 wahr, denn 4 ist nicht prim. Ein Gegenbeispiel muss aber prim sein.", "This would already be true for n = 4, since 4 is not prime. But a counterexample has to be prime."), "", rt.text("Ein Gegenbeispiel zu „Jede Primzahl ist ungerade“ muss selbst prim sein. P(n) bleibt also stehen.", "A counterexample to “every prime is odd” must itself be prime. So P(n) stays.")])]];
}
export function QuantNegateVisual_names(self) {
return [rt.text("Zu jeder reellen Zahl gibt es eine größere natürliche.", "For every real number there is a larger natural one."), rt.text("Es gibt eine kleinste positive reelle Zahl.", "There is a smallest positive real number."), rt.text("Jede Primzahl ist ungerade. P(n): n ist prim, U(n): n ist ungerade.", "Every prime is odd. P(n): n is prime, U(n): n is odd.")];
}
export function QuantNegateVisual_body(self) {
let moves = rt.seq.at(QuantNegateVisual_examples(self), self.example);
let done = rt.seq.joined(rt.seq.map(rt.seq.prefix(moves, self.step), (($0) => rt.seq.at($0.options, $0.right))), " \\; ");
let finished = (self.step === rt.seq.count(moves));
let $__builder0$7 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(new rt.Range(1, 3, true), (($0$2) => rt.text(("" + ("Satz ") + rt.int($0$2)), ("" + ("Sentence ") + rt.int($0$2))))), ({ get: (() => self.example), set: (($0$3) => {
self.example = $0$3;
self.step = 0;
self.wrong = (-1);
}) }));
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(QuantNegateVisual_names(self), self.example)), rt.appFont(15, "semibold")), rt.color.ink), false, true);
let $__builder2$2 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(0, 12, (() => {
let $__builder0$3 = QuantNegateVisual_row(self, rt.text("Vorher", "Before"), (() => {
let $__builder0$2 = rt.v.color(rt.v.fixed(rt.v.math((("\\(\\neg \\, " + rt.seq.at(moves, 0).rest) + "\\)"), 17)), rt.color.secondary);
return $__builder0$2;
}));
let $__builder1$3 = QuantNegateVisual_row(self, rt.text("Jetzt", "Now"), (() => {
let $__builder0$5 = rt.v.hstack("first", 7, (() => {
let $__builder0$4 = null;
if ((!(done === ""))) {
let $__builder1$2 = rt.v.color(rt.v.fixed(rt.v.math((("\\(" + done) + "\\)"), 17)), SeqColor_good());
let $__builder2 = $__builder1$2;
$__builder0$4 = rt.v.maybe($__builder2);
} else {
$__builder0$4 = rt.v.maybe(null);
}
let $__builder3 = null;
if ((!finished)) {
let $__builder4 = rt.v.background(rt.v.pad(rt.v.color(rt.v.font(rt.v.label("¬"), rt.appFont(19, "bold")), rt.color.navy), "horizontal", 6), rt.v.fill(rt.v.rounded(6), SeqColor_marker()));
let $__builder5 = rt.v.color(rt.v.fixed(rt.v.math((("\\(" + rt.seq.at(moves, self.step).rest) + "\\)"), 17)), rt.color.ink);
let $__builder6 = rt.v.block($__builder4, $__builder5);
$__builder3 = rt.v.maybe($__builder6);
} else {
$__builder3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder3);
}));
return $__builder0$5;
}));
return rt.v.block($__builder0$3, $__builder1$3);
})), 12), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder3$2 = null;
if ((!finished)) {
let $__builder4$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Was wird aus dem Stück hinter dem ¬?", "What does the part behind ¬ become?")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder5$2 = SeqChips(rt.seq.map(rt.seq.at(moves, self.step).options, (($0$4) => (("\\(" + $0$4) + "\\)"))), ({ get: (() => self.wrong), set: (($0$5) => {
if ((self.step < rt.seq.count(moves))) {
QuantNegateVisual_pick(self, $0$5, rt.seq.at(moves, self.step));
}
}) }));
let $__builder6$2 = rt.v.block($__builder4$2, $__builder5$2);
$__builder3$2 = rt.v.maybe($__builder6$2);
} else {
$__builder3$2 = rt.v.maybe(null);
}
let $__builder7 = rt.v.hstack(0.5, 10, (() => {
let $__builder0$6 = SeqStatus((finished ? SeqStatus_Mood.good : ((self.wrong >= 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), (finished ? QuantNegateVisual_result(self) : ((self.wrong >= 0) ? rt.seq.at(rt.seq.at(moves, self.step).hints, self.wrong) : ((self.step === 0) ? rt.text("Das ¬ steht ganz vorn. Beginne beim ersten Quantor.", "The ¬ is at the very front. Start with the first quantifier.") : rt.text("Richtig. Das ¬ ist ein Stück nach innen gerückt.", "Right. The ¬ has moved one step inwards.")))));
let $__builder1$4 = null;
if ((self.step > 0)) {
let $__builder2$3 = SeqResetButton((() => {
self.step = 0;
self.wrong = (-1);
}));
let $__builder3$3 = $__builder2$3;
$__builder1$4 = rt.v.maybe($__builder3$3);
} else {
$__builder1$4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$6, $__builder1$4);
}));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder7);
})), "light", self.step);
return $__builder0$7;
}
export function QuantNegateVisual_row(self, title, content) {
return rt.v.vstack(0, 4, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(12, "semibold")), rt.color.secondary);
let $__builder1 = content();
return rt.v.block($__builder0, $__builder1);
}));
}
export function QuantNegateVisual_pick(self, index, move) {
if ((index === move.right)) {
(self.step = (self.step + 1));
self.wrong = (-1);
} else {
self.wrong = index;
}
}
export function QuantNegateVisual_result(self) {
return rt.seq.at([rt.text("Fertig. In Worten: Eine reelle Zahl ist mindestens so groß wie alle natürlichen Zahlen.", "Done. In words: some real number is at least as large as all natural numbers."), rt.text("Fertig. In Worten: Zu jeder positiven Zahl gibt es eine kleinere positive.", "Done. In words: for every positive number there is a smaller positive one."), rt.text("Fertig. In Worten: Es gibt eine Primzahl, die nicht ungerade ist. Die 2 ist so eine.", "Done. In words: there is a prime that is not odd. The 2 is one.")], self.example);
}
export const QuantBoundVisual = rt.struct("QuantBoundVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "order", w: 'State', d: () => 0 }, { n: "bound", w: 'State', d: () => 2.0 }, { n: "place", w: 'State', d: () => 5.0 }], { body: (self) => QuantBoundVisual_body(self) });
export function QuantBoundVisual_f(self, x) {
return ((self.choice === 0) ? (3 * Math.sin(x)) : ((x * x) / 4));
}
export function QuantBoundVisual_attack(self) {
if ((self.choice === 0)) {
return ((self.bound < 3) ? (Math.PI / 2) : null);
}
return rt.seq.firstWhere(rt.seq.map(new rt.Range(0, 8, true), ((v) => v)), (($0) => (QuantBoundVisual_f(self, $0) > self.bound)));
}
export function QuantBoundVisual_body(self) {
let reply = Math.max(1, rt.roundTo(Math.abs(QuantBoundVisual_f(self, self.place)), "up"));
let c = ((self.order === 0) ? self.bound : reply);
let x = ((self.order === 0) ? QuantBoundVisual_attack(self) : self.place);
let won = ((self.order === 1) || rt.eq(QuantBoundVisual_attack(self), null));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(3 \\sin x\\)", "\\(\\frac{x^2}{4}\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqChips(["\\(\\exists C \\, \\forall x\\)", "\\(\\forall x \\, \\exists C\\)"], rt.binding(self, "order"));
let $__builder2 = SeqPlot(220, rt.text(("" + ("Funktion mit einem Streifen von minus ") + rt.int(Math.trunc(c)) + (" bis ") + rt.int(Math.trunc(c))), ("" + ("Function with a strip from minus ") + rt.int(Math.trunc(c)) + (" to ") + rt.int(Math.trunc(c)))), ((context, size) => {
let scale = SeqScale(new rt.Range((-8), 8, true), new rt.Range((-13), 19, true), size);
let top = SeqScale_y_2(scale, c); let bottom = SeqScale_y_2(scale, (-c));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, top, (size.width - scale.left), (bottom - top))), rt.alpha(SeqColor_good(), 0.18));
Ctx_seqAxes(context, scale, [(-8), (-4), 0, 4, 8], [(-10), 0, 10], 0);
$L1: for (const value of rt.iter([c, (-c)])) {

Ctx_seqLine(context, rt.point(scale.left, SeqScale_y_2(scale, value)), rt.point(size.width, SeqScale_y_2(scale, value)), SeqColor_good(), 2);
}
let side = (rt.eq(x, 0) ? ((self.choice === 0) ? (-3.1) : 5.5) : 0);
Ctx_seqLabel(context, "C", rt.point(SeqScale_x_2(scale, side), (top - 9)), undefined, SeqColor_good(), 13, true);
if ((c <= 13)) {
Ctx_seqLabel(context, "−C", rt.point(SeqScale_x_2(scale, side), (bottom + ((c > 9) ? (-10) : 10))), undefined, SeqColor_good(), 13, true);
}
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.stride((-8.0), 8.0, 0.1, true), (($0) => SeqScale_point(scale, $0, QuantBoundVisual_f(self, $0))))));
rt.ctx.stroke(context, curve, SeqColor_point(), 2.5);
{ let $c2, x$2; if (($c2 = x, true) && $c2 != null && (x$2 = $c2, true)) {
let color = (won ? SeqColor_good() : SeqColor_bad());
Ctx_seqLine(context, SeqScale_point(scale, x$2, 0), SeqScale_point(scale, x$2, QuantBoundVisual_f(self, x$2)), color, 2, true);
Ctx_seqDot(context, SeqScale_point(scale, x$2, QuantBoundVisual_f(self, x$2)), color, 5, true);
Ctx_seqLabel(context, "x", rt.point(SeqScale_x_2(scale, x$2), (SeqScale_y_2(scale, QuantBoundVisual_f(self, x$2)) + ((QuantBoundVisual_f(self, x$2) < 0) ? 17 : (-17)))), undefined, color, 14, true);
} }
}));
let $__builder3;
if ((self.order === 0)) {
let $__builder4 = SeqSlider(rt.text("Du wählst C", "You choose C"), ("" + ("C = ") + rt.int(Math.trunc(self.bound))), rt.binding(self, "bound"), new rt.Range(1, 12, true));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqSlider(rt.text("Der Gegner wählt x", "The opponent chooses x"), ("x = " + rt.seqNumber(self.place)), rt.binding(self, "place"), new rt.Range((-8), 8, true));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
let $__builder8 = SeqStatus((won ? SeqStatus_Mood.good : SeqStatus_Mood.bad), QuantBoundVisual_status(self, x, reply));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder8);
}));
return $__builder0$2;
}
export function QuantBoundVisual_status(self, x, reply) {
if ((self.order === 1)) {
let value = rt.seqNumber(QuantBoundVisual_f(self, self.place), 2);
return rt.text(("" + ("Der Wert ist ") + value + (". Du siehst x schon und antwortest mit C = ") + rt.int(Math.trunc(reply)) + (". Das klappt bei jedem x und bei jeder Funktion.")), ("" + ("The value is ") + value + (". You already see x and answer with C = ") + rt.int(Math.trunc(reply)) + (". That works for every x and every function.")));
}
let $c1, x$2; if (!(($c1 = x, true) && $c1 != null && (x$2 = $c1, true))) {
return rt.text(("" + ("Gewonnen. Kein Wert von 3 sin x ist weiter als 3 von der 0 entfernt. Mit C = ") + rt.int(Math.trunc(self.bound)) + (" hast du ein C für alle x.")), ("" + ("You win. No value of 3 sin x is further than 3 from 0. With C = ") + rt.int(Math.trunc(self.bound)) + (" you have one C for all x.")));
}
if ((self.choice === 0)) {
return rt.text(("" + ("Der Gegner nimmt x ≈ 1,57. Dort ist der Wert 3, also mehr als C = ") + rt.int(Math.trunc(self.bound)) + (". Wähle C größer.")), ("" + ("The opponent takes x ≈ 1.57. There the value is 3, more than C = ") + rt.int(Math.trunc(self.bound)) + (". Choose a larger C.")));
}
return rt.text(("" + ("Der Gegner nimmt x = ") + rt.int(Math.trunc(x$2)) + (". Dort ist der Wert ") + rt.seqNumber(QuantBoundVisual_f(self, x$2), 2) + (", also mehr als C = ") + rt.int(Math.trunc(self.bound)) + (". Ein größeres C verschiebt das Problem nur.")), ("" + ("The opponent takes x = ") + rt.int(Math.trunc(x$2)) + (". There the value is ") + rt.seqNumber(QuantBoundVisual_f(self, x$2), 2) + (", more than C = ") + rt.int(Math.trunc(self.bound)) + (". A larger C only moves the problem.")));
}
