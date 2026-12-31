// Erzeugt mit `npm run port-visuals` aus LessonFieldExtensionVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const FextFour_names = rt.lazy(() => ["0", "1", "α", "α+1"]);
export function FextFour_add(a, b) {
return (a ^ b);
}
export function FextFour_mul(a, b) {
if (!((a !== 0) && (b !== 0))) {
return 0;
}
let logs = [0, 0, 1, 2]; let powers = [1, 2, 3];
return rt.seq.at(powers, ((rt.seq.at(logs, a) + rt.seq.at(logs, b)) % 3));
}
export const FextFields = rt.struct("FextFields", 'view', [{ n: "titles" }, { n: "values" }, { n: "stained", w: 'Binding' }], { body: (self) => FextFields_body(self) });
export function FextFields_body(self) {
let $__builder0$6 = rt.v.haptic(rt.v.hstack(undefined, 8, (() => {
let $__builder0$5 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((k) => {
let hidden = rt.seq.contains(self.stained, k);
let $__builder0$4 = rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => (() => { if (hidden) {
return (self.stained = rt.seq.removeAllWhere(self.stained, (($0) => ($0 === k))));
} else {
return self.stained = [...rt.iter(rt.seq.suffix(rt.seq.concat(self.stained, [k]), 2))];
} })()))), (() => {
let $__builder0$3 = rt.v.flex(rt.v.vstack(undefined, 6, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.seq.at(self.titles, k)), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.frame(rt.v.zstack(undefined, (() => {
let $__builder0$2 = rt.v.fill(rt.v.rounded(14), (hidden ? rt.alpha(rt.color.tertiary, 0.35) : rt.alpha(((k < 2) ? SeqColor_point() : SeqColor_good()), 0.14)));
let $__builder1 = rt.v.stroke(rt.v.rounded(14), (hidden ? rt.color.tertiary : ((k < 2) ? SeqColor_point() : SeqColor_good())), 1.5);
let $__builder2;
if (hidden) {
let $__builder3 = rt.v.color(rt.v.font(rt.v.icon("cup.and.saucer.fill"), rt.systemFont(20, "semibold")), rt.color.secondary);
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(self.values, k)), rt.appFont(22, "bold")), rt.color.ink), 1), 0.7);
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(1, $__builder6);
}
return rt.v.block($__builder0$2, $__builder1, $__builder2);
})), undefined, 62);
let $__builder2$2 = rt.v.color(rt.v.font(rt.v.text(((k < 2) ? rt.text("Nachricht", "Message") : rt.text("Kontrolle", "Check"))), rt.appFont(11, "medium")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1$2, $__builder2$2);
})), undefined, undefined, Infinity);
return $__builder0$3;
})), ((rt.seq.at(self.titles, k) + ", ") + (hidden ? rt.text("verschmutzt", "stained") : rt.seq.at(self.values, k))));
return $__builder0$4;
}));
return $__builder0$5;
})), "light", self.stained);
return $__builder0$6;
}
export const FextStainVisual = rt.struct("FextStainVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "stained", w: 'State', d: () => [] }], { body: (self) => FextStainVisual_body(self) });
export const FextStainVisual_message = rt.lazy(() => [1, 3]);
export function FextStainVisual_values(self, x, y, c) {
return [x, y, ((x + y) % 4), ((x + (c * y)) % 4)];
}
export function FextStainVisual_matches(self, c) {
let real = FextStainVisual_values(self, FextStainVisual_message()[0], FextStainVisual_message()[1], c);
let found = [];
$L1: for (const x of rt.iter(new rt.Range(0, 4, false))) {

$L2: for (const y of rt.iter(new rt.Range(0, 4, false))) {

let test = FextStainVisual_values(self, x, y, c);
if (rt.seq.every(new rt.Range(0, 4, false), (($0) => (rt.seq.contains(self.stained, $0) || (rt.seq.at(test, $0) === rt.seq.at(real, $0)))))) {
(found = rt.seq.append(found, [x, y]));
}
}
}
return found;
}
export function FextStainVisual_body(self) {
let c = (self.choice + 2);
let found = FextStainVisual_matches(self, c);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Faktor 2", "Factor 2"), rt.text("Faktor 3", "Factor 3")], rt.binding(self, "choice"));
let $__builder1 = FextFields(["x", "y", "x + y", ("" + ("x + ") + rt.int(c) + "y")], rt.seq.map(FextStainVisual_values(self, FextStainVisual_message()[0], FextStainVisual_message()[1], c), ((value) => rt.int(value))), rt.binding(self, "stained"));
let $__builder2;
if ((rt.seq.count(self.stained) < 2)) {
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, (rt.seq.isEmpty(self.stained) ? rt.text("Gerechnet wird modulo 4. Tippe zwei Felder an, um Kaffee darüber zu kippen.", "We compute modulo 4. Tap two fields to spill coffee on them.") : rt.text("Ein einzelner Fleck ist harmlos. Tippe noch ein zweites Feld an.", "A single stain is harmless. Tap a second field.")));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, rt.v.either(0, $__builder4));
} else if ((rt.seq.count(found) === 1)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Gerettet: Nur x = ") + rt.int(rt.seq.at(found, 0)[0]) + (" und y = ") + rt.int(rt.seq.at(found, 0)[1]) + (" passen zu den sauberen Feldern. Versuche einen anderen Fleck.")), ("" + ("Saved: only x = ") + rt.int(rt.seq.at(found, 0)[0]) + (" and y = ") + rt.int(rt.seq.at(found, 0)[1]) + (" match the clean fields. Try another stain."))));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(0, rt.v.either(1, $__builder6));
} else {
let list = rt.seq.map(found, (($0) => ("" + ("x = ") + rt.int($0[0]) + (", y = ") + rt.int($0[1]))));
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Gescheitert: ") + rt.int(rt.seq.count(found)) + (" Nachrichten passen, nämlich ") + rt.seq.joined(list, " und ") + (". Das Handy kann sich nicht entscheiden.")), ("" + ("Failed: ") + rt.int(rt.seq.count(found)) + (" messages match, namely ") + rt.seq.joined(list, " and ") + (". The phone cannot decide."))));
let $__builder8 = $__builder7;
$__builder2 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
return $__builder0$2;
}
export const FextNormVisual = rt.struct("FextNormVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 3.0 }, { n: "b", w: 'State', d: () => 1.0 }], { body: (self) => FextNormVisual_body(self) });
export const FextNormVisual_squares = rt.lazy(() => [2, (-1), 4]);
export function FextNormVisual_number(self, a, b) {
if ((b === 0)) {
return ((a < 0) ? ("" + ("−") + rt.int((-a))) : ("" + rt.int(a)));
}
let w = ((Math.abs(b) === 1) ? "w" : ("" + rt.int(Math.abs(b)) + "w"));
if ((a === 0)) {
return (((b < 0) ? "−" : "") + w);
}
return ((((a < 0) ? ("" + ("−") + rt.int((-a))) : ("" + rt.int(a))) + ((b < 0) ? " − " : " + ")) + w);
}
export function FextNormVisual_signed(self, value) {
return ((value < 0) ? ("" + ("−") + rt.int((-value))) : ("" + rt.int(value)));
}
export function FextNormVisual_body(self) {
let d = rt.seq.at(FextNormVisual_squares(), self.choice);
let p = Math.trunc(self.a); let q = Math.trunc(self.b);
let norm = ((p * p) - ((d * q) * q));
let formula = ((d === (-1)) ? "a² + b²" : ("" + ("a² − ") + rt.int(d) + ("b²")));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(w^2 = 2\\)", "\\(w^2 = -1\\)", "\\(w^2 = 4\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(236, rt.text(("" + ("Gitter der Zahlen a plus b w, gewählt ist ") + FextNormVisual_number(self, p, q) + (", Nenner ") + FextNormVisual_signed(self, norm)), ("" + ("Grid of the numbers a plus b w, chosen ") + FextNormVisual_number(self, p, q) + (", denominator ") + FextNormVisual_signed(self, norm))), ((context, size) => {
let scale = SeqScale(new rt.Range((-5.4), 5.4, true), new rt.Range((-5.4), 5.4, true), size);
Ctx_seqLine(context, SeqScale_point(scale, (-5.4), 0), SeqScale_point(scale, 5.4, 0), rt.alpha(rt.color.tertiary, 0.6), 1);
Ctx_seqLine(context, SeqScale_point(scale, 0, (-5.4)), SeqScale_point(scale, 0, 5.4), rt.alpha(rt.color.tertiary, 0.6), 1);
$L1: for (const n of rt.iter([(-4), (-2), 2, 4])) {

Ctx_seqLabel(context, FextNormVisual_signed(self, n), rt.point(SeqScale_x_2(scale, n), (size.height - 9)));
Ctx_seqLabel(context, FextNormVisual_signed(self, n), rt.point(22, SeqScale_y_2(scale, n)));
}
Ctx_seqLabel(context, "a", rt.point((size.width - 8), (size.height - 9)), undefined, undefined, 13, true);
Ctx_seqLabel(context, "b", rt.point(10, 14), undefined, undefined, 13, true);
$L2: for (const x of rt.iter(new rt.Range((-5), 5, true))) {

$L3: for (const y of rt.iter(new rt.Range((-5), 5, true))) {

let isZero = (((x * x) - ((d * y) * y)) === 0);
let isOrigin = ((x === 0) && (y === 0));
let reveal = ((norm === 0) && (!((p === 0) && (q === 0))));
let color = (isOrigin ? rt.color.tertiary : ((isZero && reveal) ? SeqColor_bad() : rt.alpha(SeqColor_point(), 0.45)));
Ctx_seqDot(context, SeqScale_point(scale, x, y), color, (((isZero && reveal) && (!isOrigin)) ? 4.5 : 3));
}
}
let chosen = SeqScale_point(scale, self.a, self.b);
Ctx_seqDot(context, chosen, SeqColor_marker(), 6.5, true);
}));
let $__builder2 = SeqSlider("a", FextNormVisual_signed(self, p), rt.binding(self, "a"), new rt.Range((-5), 5, true));
let $__builder3 = SeqSlider("b", FextNormVisual_signed(self, q), rt.binding(self, "b"), new rt.Range((-5), 5, true));
let $__builder4 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(((rt.text("Zahl", "Number") + "  ") + FextNormVisual_number(self, p, q))), rt.appFont(15, "semibold")), rt.color.ink);
let $__builder1$2 = rt.v.spacer(8);
let $__builder2$2 = rt.v.color(rt.v.font(rt.v.text(((formula + " = ") + FextNormVisual_signed(self, norm))), rt.appFont(15, "bold")), ((norm === 0) ? SeqColor_bad() : SeqColor_good()));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder5;
if (((p === 0) && (q === 0))) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Das ist die Zahl 0. Durch sie teilt man nie, sie zählt nicht als Fund.", "This is the number 0. You never divide by it, so it does not count."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((norm === 0)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Gefunden: Das Produkt von ") + FextNormVisual_number(self, p, q) + (" und ") + FextNormVisual_number(self, p, (-q)) + (" ist 0, obwohl kein Faktor 0 ist. So entsteht kein Körper.")), ("" + ("Found one: the product of ") + FextNormVisual_number(self, p, q) + (" and ") + FextNormVisual_number(self, p, (-q)) + (" is 0 although neither factor is 0. This is not a field."))));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Teilen durch ") + FextNormVisual_number(self, p, q) + (" klappt: Erweitere mit ") + FextNormVisual_number(self, p, (-q)) + (", dann steht unten ") + FextNormVisual_signed(self, norm) + "."), ("" + ("Dividing by ") + FextNormVisual_number(self, p, q) + (" works: multiply by ") + FextNormVisual_number(self, p, (-q)) + (", and the denominator becomes ") + FextNormVisual_signed(self, norm) + ".")));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", [p, q]);
return $__builder0$3;
}
export const FextReduceVisual = rt.struct("FextReduceVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => FextReduceVisual_body(self) });
export const FextReduceVisual_Rule = rt.struct("FextReduceVisual_Rule", 'plain', [{ n: "linear" }, { n: "constant" }, { n: "text" }, { n: "point" }]);
export const FextReduceVisual_rules = rt.lazy(() => [FextReduceVisual_Rule(0, (-1), "−1", "i"), FextReduceVisual_Rule(0, 2, "2", "√2"), FextReduceVisual_Rule(1, 1, "x + 1", "(1+√5)/2")]);
export const FextReduceVisual_powers = rt.lazy(() => ["1", "x", "x²", "x³", "x⁴"]);
export const FextReduceVisual_start = rt.lazy(() => [1, 1, 3, 2, 1]);
export function FextReduceVisual_state(self, count, rule) {
let c = FextReduceVisual_start();
$L1: for (const k of rt.iter(new rt.Range(0, count, false))) {

let top = (4 - k);
if (!((top >= 2))) {
break $L1;
}
(c = rt.setAt(c, (top - 1), (rt.seq.at(c, (top - 1)) + (rule.linear * rt.seq.at(c, top)))));
(c = rt.setAt(c, (top - 2), (rt.seq.at(c, (top - 2)) + (rule.constant * rt.seq.at(c, top)))));
c = rt.setAt(c, top, 0);
}
return c;
}
export function FextReduceVisual_signed(self, value) {
return ((value < 0) ? ("" + ("−") + rt.int((-value))) : ("" + rt.int(value)));
}
export function FextReduceVisual_body(self) {
let rule = rt.seq.at(FextReduceVisual_rules(), self.choice);
let c = FextReduceVisual_state(self, self.steps, rule);
let previous = FextReduceVisual_state(self, Math.max(0, (self.steps - 1)), rule);
let done = (self.steps >= 3);
let $__builder0$6 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(["\\(x^2 = -1\\)", "\\(x^2 = 2\\)", "\\(x^2 = x + 1\\)"], rt.binding(self, "choice"));
let $__builder1$2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.each([4, 3, 2, 1, 0], (($k1) => $k1), ((k) => {
let gone = (k > (4 - self.steps));
let next = ((!done) && (k === (4 - self.steps)));
let changed = (((self.steps > 0) && (!gone)) && (rt.seq.at(c, k) !== rt.seq.at(previous, k)));
let $__builder0$3 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.vstack(undefined, 5, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.seq.at(FextReduceVisual_powers(), k)), rt.appFont(15, "semibold")), (gone ? rt.color.tertiary : rt.color.secondary));
let $__builder1 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((gone ? "–" : FextReduceVisual_signed(self, rt.seq.at(c, k)))), rt.appFont(21, "bold"))), (gone ? rt.color.tertiary : (next ? rt.color.navy : rt.color.ink))), undefined, undefined, Infinity, 54), rt.v.fill(rt.v.rounded(12), (gone ? rt.alpha(rt.color.tertiary, 0.12) : (next ? SeqColor_marker() : (done ? rt.alpha(SeqColor_good(), 0.2) : rt.alpha(SeqColor_point(), 0.13)))))), rt.v.stroke(rt.v.rounded(12), (changed ? SeqColor_point() : rt.color.clear), 2));
return rt.v.block($__builder0$2, $__builder1);
})), "ignore"), ((rt.seq.at(FextReduceVisual_powers(), k) + ": ") + (gone ? rt.text("ersetzt", "replaced") : FextReduceVisual_signed(self, rt.seq.at(c, k)))));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqButton(rt.text("Höchste Potenz ersetzen", "Replace the highest power"), "arrow.right", (!done), (() => self.steps = Math.min((self.steps + 1), 3)));
let $__builder1$3 = null;
if ((self.steps > 0)) {
let $__builder2 = SeqResetButton((() => self.steps = 0));
let $__builder3 = $__builder2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$5, $__builder1$3);
}));
let $__builder3$2;
if (done) {
let slope = ((Math.abs(rt.seq.at(c, 1)) === 1) ? "x" : ("" + rt.int(Math.abs(rt.seq.at(c, 1))) + "x"));
let rest = ((FextReduceVisual_signed(self, rt.seq.at(c, 0)) + ((rt.seq.at(c, 1) < 0) ? " − " : " + ")) + slope);
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Fertig, der Rest ist ") + rest + (". Setzt du x = ") + rule.point + (" in das ganze Polynom oder in den Rest ein, kommt dasselbe heraus.")), ("" + ("Done, the remainder is ") + rest + (". Plugging x = ") + rule.point + (" into the whole polynomial or into the remainder gives the same value."))));
let $__builder5 = $__builder4;
$__builder3$2 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((self.steps === 0)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Als Erstes ist x⁴ = x² · x² dran. Ein x² davon wird zu ") + rule.text + (". Welche Felder ändern sich?")), ("" + ("First comes x⁴ = x² · x². One x² turns into ") + rule.text + (". Which fields change?"))));
let $__builder7 = $__builder6;
$__builder3$2 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let top = (5 - self.steps);
let lead = FextReduceVisual_signed(self, rt.seq.at(previous, top));
let factor = ((rule.text === "x + 1") ? "(x + 1)" : ((rule.text === "−1") ? "(−1)" : rule.text));
let lower = ((top === 4) ? "x²" : "x");
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Aus ") + lead + (" · ") + rt.seq.at(FextReduceVisual_powers(), top) + (" wurde ") + lead + (" · ") + lower + (" · ") + factor + (". Die umrandeten Felder haben sich geändert.")), ("" + lead + (" · ") + rt.seq.at(FextReduceVisual_powers(), top) + (" became ") + lead + (" · ") + lower + (" · ") + factor + (". The outlined fields have changed."))));
let $__builder9 = $__builder8;
$__builder3$2 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2);
})), self.choice, undefined, (() => self.steps = 0)), "light", self.steps);
return $__builder0$6;
}
export const FextPowersVisual = rt.struct("FextPowersVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "shown", w: 'State', d: () => 2 }], { body: (self) => FextPowersVisual_body(self) });
export const FextPowersVisual_Item = rt.struct("FextPowersVisual_Item", 'plain', [{ n: "title" }, { n: "values" }, { n: "relation" }, { n: "polynomial" }]);
export const FextPowersVisual_names = rt.lazy(() => ["1", "α", "α²", "α³", "α⁴"]);
export const FextPowersVisual_items = rt.lazy(() => [FextPowersVisual_Item("\\(\\sqrt{2}\\)", ["1", "√2", "2"], "2 · 1", "x² − 2"), FextPowersVisual_Item("\\(1+\\sqrt{2}\\)", ["1", "1 + √2", "3 + 2√2"], "2α + 1", "x² − 2x − 1"), FextPowersVisual_Item("\\(\\sqrt[3]{2}\\)", ["1", "∛2", "∛4", "2"], "2 · 1", "x³ − 2"), FextPowersVisual_Item("\\(\\sqrt{2}+\\sqrt{3}\\)", ["1", "√2 + √3", "5 + 2√6", "11√2 + 9√3", "49 + 20√6"], "10α² − 1", "x⁴ − 10x² + 1")]);
export function FextPowersVisual_body(self) {
let item = rt.seq.at(FextPowersVisual_items(), self.choice);
let last = (rt.seq.count(item.values) - 1);
let count = Math.min(self.shown, rt.seq.count(item.values));
let done = (count === rt.seq.count(item.values));
let $__builder0$6 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(FextPowersVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, count, false), (($k2) => $k2), ((k) => {
let old = (k === last);
let $__builder0$3 = rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.pad(rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(FextPowersVisual_names(), k)), rt.appFont(17, "bold")), (old ? SeqColor_good() : SeqColor_point())), 30, undefined, rt.al.leading);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(("= " + rt.seq.at(item.values, k))), rt.appFont(16, "medium")), rt.color.ink);
let $__builder2 = rt.v.spacer(6);
let $__builder3 = rt.v.color(rt.v.font(rt.v.text((old ? ("= " + item.relation) : rt.text("neu", "new"))), rt.appFont(14, "bold")), (old ? SeqColor_good() : SeqColor_point()));
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3);
})), "horizontal", 12), undefined, undefined, undefined, 42), rt.v.fill(rt.v.rounded(12), rt.alpha((old ? SeqColor_good() : SeqColor_point()), 0.12))), "combine");
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder2$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqButton(rt.text("Nächste Potenz", "Next power"), "arrow.down", (!done), (() => self.shown = (count + 1)));
let $__builder1$3 = null;
if ((count > 2)) {
let $__builder2$2 = SeqResetButton((() => self.shown = 2));
let $__builder3$2 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$5, $__builder1$3);
}));
let $__builder3$3;
if (done) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Schluss: ") + rt.seq.at(FextPowersVisual_names(), last) + (" entsteht aus früheren Potenzen. Alles auf eine Seite gebracht heißt das: α ist Nullstelle von ") + item.polynomial + "."), ("" + ("Stop: ") + rt.seq.at(FextPowersVisual_names(), last) + (" is built from earlier powers. With everything on one side, α is a root of ") + item.polynomial + ".")));
let $__builder5 = $__builder4;
$__builder3$3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Bisher ") + rt.int(count) + (" verschiedene Bausteine. Lässt sich ") + rt.seq.at(FextPowersVisual_names(), count) + (" schon aus ihnen zusammensetzen?")), ("" + rt.int(count) + (" different building blocks so far. Can ") + rt.seq.at(FextPowersVisual_names(), count) + (" already be built from them?"))));
let $__builder7 = $__builder6;
$__builder3$3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2$3, $__builder3$3);
})), self.choice, undefined, (() => self.shown = 2)), "success", done, ((_u, now) => now));
return $__builder0$6;
}
export const FextTableVisual = rt.struct("FextTableVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "row", w: 'State', d: () => 2 }], { body: (self) => FextTableVisual_body(self) });
export function FextTableVisual_body(self) {
let isField = ((self.choice % 2) === 0); let isProduct = (self.choice < 2);
let names = (isField ? FextFour_names() : ["0", "1", "2", "3"]);
let entry = ((a, b) => (isField ? (isProduct ? FextFour_mul(a, b) : FextFour_add(a, b)) : ((isProduct ? (a * b) : (a + b)) % 4)));
let line = rt.seq.map(new rt.Range(0, 4, false), (($0) => entry(self.row, $0)));
let complete = (rt.seq.count(rt.set(line)) === 4);
let $__builder0$9 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([("\\(\\mathbb{F}_4\\) " + rt.text("mal", "times")), ("\\(\\mathbb{Z}/4\\) " + rt.text("mal", "times")), "\\(\\mathbb{F}_4\\) plus", "\\(\\mathbb{Z}/4\\) plus"], rt.binding(self, "choice"));
let $__builder1$4 = rt.v.vstack(undefined, 5, (() => {
let $__builder0$4 = rt.v.hstack(undefined, 5, (() => {
let $__builder0$2 = FextTableVisual_cell(self, (isProduct ? "·" : "+"), rt.color.clear, rt.color.secondary);
let $__builder1 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), (($0$2) => {
let $__builder0$3 = FextTableVisual_cell(self, rt.seq.at(names, $0$2), rt.color.clear, rt.color.secondary);
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder1$3 = rt.v.each(new rt.Range(0, 4, false), (($k2) => $k2), ((a$2) => {
let chosen = (a$2 === self.row);
let $__builder0$8 = rt.v.a11yTraits(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => self.row = a$2))), (() => {
let $__builder0$7 = rt.v.hstack(undefined, 5, (() => {
let $__builder0$5 = FextTableVisual_cell(self, rt.seq.at(names, a$2), (chosen ? SeqColor_marker() : rt.color.background), (chosen ? rt.color.navy : rt.color.secondary));
let $__builder1$2 = rt.v.each(new rt.Range(0, 4, false), (($k3) => $k3), ((b$2) => {
let twice = (rt.seq.count(rt.seq.filter(line, (($0$3) => ($0$3 === entry(a$2, b$2))))) > 1);
let tint = (twice ? SeqColor_bad() : SeqColor_good());
let $__builder0$6 = FextTableVisual_cell(self, rt.seq.at(names, entry(a$2, b$2)), (chosen ? rt.alpha(tint, 0.24) : rt.alpha(SeqColor_point(), 0.08)), rt.color.ink);
return $__builder0$6;
}));
return rt.v.block($__builder0$5, $__builder1$2);
}));
return $__builder0$7;
})), ((rt.text("Zeile", "Row") + ("" + (" ") + rt.seq.at(names, a$2) + (": "))) + rt.seq.joined(rt.seq.map(new rt.Range(0, 4, false), (($0$4) => rt.seq.at(names, entry(a$2, $0$4)))), ", "))), (chosen ? "selected" : []));
return $__builder0$8;
}));
return rt.v.block($__builder0$4, $__builder1$3);
}));
let $__builder2 = FextTableVisual_status(self, isField, isProduct, complete, names, line);
return rt.v.block($__builder0, $__builder1$4, $__builder2);
})), "selection", self.row);
return $__builder0$9;
}
export function FextTableVisual_cell(self, text, fill, color) {
return rt.v.background(rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(16, "bold")), color), 1), 0.7), undefined, undefined, Infinity, 42), rt.v.fill(rt.v.rounded(10), fill));
}
export function FextTableVisual_status(self, isField, isProduct, complete, names, line) {
let name = rt.seq.at(names, self.row);
if ((!isProduct)) {
return ((rt.seq.at(line, self.row) === 0) ? SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Jedes Element kommt einmal vor, und ") + name + (" + ") + name + (" ist 0. Schau dir die ganze Diagonale an.")), ("" + ("Every element occurs once, and ") + name + (" + ") + name + (" is 0. Look at the whole diagonal.")))) : SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Jedes Element kommt einmal vor. Hier ist ") + name + (" + ") + name + (" = ") + rt.seq.at(names, rt.seq.at(line, self.row)) + (", also nicht 0.")), ("" + ("Every element occurs once. Here ") + name + (" + ") + name + (" = ") + rt.seq.at(names, rt.seq.at(line, self.row)) + (", which is not 0.")))));
}
if ((self.row === 0)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Mal 0 ergibt immer 0, das ist in jedem Körper so. Interessant sind die anderen Zeilen.", "Times 0 is always 0, in every field. The other rows are the interesting ones."));
}
{ let $c1, partner; if (complete && ($c1 = rt.seq.firstIndex(line, 1), true) && $c1 != null && (partner = $c1, true)) {
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Jedes Element genau einmal: Durch ") + name + (" kann man teilen. Der Kehrwert steht über der 1, es ist ") + rt.seq.at(names, partner) + "."), ("" + ("Every element exactly once: you can divide by ") + name + (". Its inverse is above the 1, namely ") + rt.seq.at(names, partner) + ".")));
} }
return SeqStatus(SeqStatus_Mood.bad, rt.text("0 und 2 kommen doppelt vor, 1 und 3 nie. Durch 2 kann man hier nicht teilen.", "0 and 2 occur twice, 1 and 3 never. You cannot divide by 2 here."));
}
export const FextRepairVisual = rt.struct("FextRepairVisual", 'view', [{ n: "x", w: 'State', d: () => 2 }, { n: "y", w: 'State', d: () => 3 }, { n: "stained", w: 'State', d: () => [] }], { body: (self) => FextRepairVisual_body(self) });
export function FextRepairVisual_body(self) {
let p = FextFour_add(self.x, self.y); let q = FextFour_add(self.x, FextFour_mul(2, self.y));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = FextFields(["x", "y", "x + y", "x + αy"], rt.seq.map([self.x, self.y, p, q], (($0) => rt.seq.at(FextFour_names(), $0))), rt.binding(self, "stained"));
let $__builder1 = SeqButton(rt.text("Andere Nachricht", "Another message"), "shuffle", undefined, (() => {
let next = ((((self.x * 4) + self.y) + 5) % 16);
self.x = Math.trunc(next / 4);
self.y = (next % 4);
}));
let $__builder2;
if ((rt.seq.count(self.stained) < 2)) {
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Gerechnet wird in 𝔽₄ mit α² = α + 1. Kippe Kaffee über zwei Felder.", "We compute in 𝔽₄ with α² = α + 1. Spill coffee on two fields."));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, FextRepairVisual_repair(self, p, q));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(1, $__builder6);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
return $__builder0$2;
}
export function FextRepairVisual_repair(self, p, q) {
let n = FextFour_names();
let sum = FextFour_add(p, q); let rest = FextFour_add(q, self.x);
$W2: { const $s1 = rt.seq.sorted(self.stained);
if (rt.eq([0, 1], $s1)) {
return rt.text(("" + ("Kontrollzahlen addieren: (α+1) · y = ") + rt.seq.at(n, sum) + (". Mal α ergibt y = ") + rt.seq.at(n, self.y) + (". Dann ist x = (x + y) + y = ") + rt.seq.at(n, self.x) + "."), ("" + ("Add the checks: (α+1) · y = ") + rt.seq.at(n, sum) + (". Times α gives y = ") + rt.seq.at(n, self.y) + (". Then x = (x + y) + y = ") + rt.seq.at(n, self.x) + "."));
break $W2; }
if (rt.eq([0, 2], $s1)) {
return rt.text(("" + ("Aus der letzten Zahl: x = (x + αy) + αy = ") + rt.seq.at(n, self.x) + (". Damit ist auch x + y = ") + rt.seq.at(n, p) + (" bekannt.")), ("" + ("From the last number: x = (x + αy) + αy = ") + rt.seq.at(n, self.x) + (". Then x + y = ") + rt.seq.at(n, p) + (" is known too.")));
break $W2; }
if (rt.eq([0, 3], $s1)) {
return rt.text(("" + ("x = (x + y) + y = ") + rt.seq.at(n, self.x) + (". Damit ist auch x + αy = ") + rt.seq.at(n, q) + (" bekannt.")), ("" + ("x = (x + y) + y = ") + rt.seq.at(n, self.x) + (". Then x + αy = ") + rt.seq.at(n, q) + (" is known too.")));
break $W2; }
if (rt.eq([1, 2], $s1)) {
return rt.text(("" + ("x auf die letzte Zahl addieren: α · y = ") + rt.seq.at(n, rest) + (". Mal α+1 ergibt y = ") + rt.seq.at(n, self.y) + (", also x + y = ") + rt.seq.at(n, p) + "."), ("" + ("Add x to the last number: α · y = ") + rt.seq.at(n, rest) + (". Times α+1 gives y = ") + rt.seq.at(n, self.y) + (", so x + y = ") + rt.seq.at(n, p) + "."));
break $W2; }
if (rt.eq([1, 3], $s1)) {
return rt.text(("" + ("y = (x + y) + x = ") + rt.seq.at(n, self.y) + (". Damit ist auch x + αy = ") + rt.seq.at(n, q) + (" bekannt.")), ("" + ("y = (x + y) + x = ") + rt.seq.at(n, self.y) + (". Then x + αy = ") + rt.seq.at(n, q) + (" is known too.")));
break $W2; }
{
return rt.text(("" + ("Die Nachricht ist sauber. Beide Kontrollzahlen rechnet man neu aus: ") + rt.seq.at(n, p) + (" und ") + rt.seq.at(n, q) + "."), ("" + ("The message is clean. Both checks are recomputed: ") + rt.seq.at(n, p) + (" and ") + rt.seq.at(n, q) + "."));
break $W2; }
}
}
export const FextCycleVisual = rt.struct("FextCycleVisual", 'view', [{ n: "field", w: 'State', d: () => 1 }, { n: "element", w: 'State', d: () => 1 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => FextCycleVisual_body(self) });
export const FextCycleVisual_Group = rt.struct("FextCycleVisual_Group", 'plain', [{ n: "title" }, { n: "elements" }, { n: "choices" }]);
export const FextCycleVisual_groups = rt.lazy(() => [FextCycleVisual_Group("\\(\\mathbb{F}_8\\)", ["1", "α", "α²", "α+1", "α²+α", "α²+α+1", "α²+1"], [1, 3, 6]), FextCycleVisual_Group("\\(\\mathbb{F}_9\\)", ["1", "1+i", "2i", "1+2i", "2", "2+2i", "i", "2+i"], [1, 6, 4])]);
export function FextCycleVisual_order(self, exponent, n) {
return (rt.seq.firstWhere(new rt.Range(1, n, true), (($0) => (((exponent * $0) % n) === 0))) ?? n);
}
export function FextCycleVisual_body(self) {
let group = rt.seq.at(FextCycleVisual_groups(), self.field);
let n = rt.seq.count(group.elements);
let exponent = rt.seq.at(group.choices, self.element);
let g = rt.seq.at(group.elements, exponent);
let length = FextCycleVisual_order(self, exponent, n);
let done = (self.steps === length);
let path = rt.seq.map(new rt.Range(0, self.steps, true), (($0) => (($0 * exponent) % n)));
let gText = ((rt.seq.count(g) > 1) ? ("" + "(" + g + (")")) : g);
let $__builder0$4 = rt.v.haptic(rt.v.change(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(FextCycleVisual_groups(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), rt.binding(self, "field"));
let $__builder1$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label("g ="), rt.appFont(15, "bold")), rt.color.secondary);
let $__builder1 = SeqChips(rt.seq.map(group.choices, (($0$3) => rt.seq.at(group.elements, $0$3))), rt.binding(self, "element"));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqPlot(250, (rt.text(("" + ("Kreis der ") + rt.int(n) + (" Elemente außer 0, besucht: ")), ("" + ("Circle of the ") + rt.int(n) + (" nonzero elements, visited: "))) + rt.seq.joined(rt.seq.map(path, (($0$4) => rt.seq.at(group.elements, $0$4))), ", ")), ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2));
let radius = 84;
function spot(k, r) {
let angle = (((2 * Math.PI) * k) / n);
return rt.point((center.x + (r * Math.sin(angle))), (center.y - (r * Math.cos(angle))));
}
$L2: for (const k$2 of rt.iter(new rt.Range(0, self.steps, false))) {

Ctx_seqLine(context, spot(rt.seq.at(path, k$2), radius), spot(rt.seq.at(path, (k$2 + 1)), radius), rt.alpha((done ? SeqColor_good() : SeqColor_point()), ((k$2 === (self.steps - 1)) ? 1 : 0.45)), 2.5);
}
let visited = rt.set(path);
$L3: for (const k$3 of rt.iter(new rt.Range(0, n, false))) {

let current = (k$3 === rt.seq.at(path, self.steps));
let color = (current ? SeqColor_marker() : (rt.seq.contains(visited, k$3) ? (done ? SeqColor_good() : SeqColor_point()) : (done ? SeqColor_bad() : rt.color.tertiary)));
Ctx_seqDot(context, spot(k$3, radius), color, 6.5, current);
let side = spot(k$3, (radius + 20));
let dx = (side.x - center.x);
let anchor = ((Math.abs(dx) < 8) ? rt.unit.center : ((dx > 0) ? rt.unit.leading : rt.unit.trailing));
Ctx_seqLabel(context, rt.seq.at(group.elements, k$3), side, anchor, (rt.seq.contains(visited, k$3) ? rt.color.ink : rt.color.secondary), 13, rt.seq.contains(visited, k$3));
}
}));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton((rt.text("mal ", "times ") + g), "arrow.triangle.2.circlepath", (!done), (() => self.steps = Math.min((self.steps + 1), length)));
let $__builder1$3 = null;
if ((self.steps > 0)) {
let $__builder2$2 = SeqResetButton((() => self.steps = 0));
let $__builder3 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder4;
if (done) {
let $__builder5 = ((length === n) ? SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Nach ") + rt.int(length) + (" Schritten wieder bei 1, und alle ") + rt.int(n) + (" Elemente wurden besucht. ") + g + (" ist ein Erzeuger.")), ("" + ("Back at 1 after ") + rt.int(length) + (" steps, and all ") + rt.int(n) + (" elements were visited. ") + g + (" is a generator.")))) : SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Schon nach ") + rt.int(length) + (" Schritten wieder bei 1. ") + g + (" besucht nur ") + rt.int(length) + (" von ") + rt.int(n) + (" Elementen.")), ("" + ("Back at 1 after only ") + rt.int(length) + (" steps. ") + g + (" visits just ") + rt.int(length) + (" of ") + rt.int(n) + (" elements.")))));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((self.steps === 0)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Du stehst bei 1. Wie viele Schritte brauchst du, bis du wieder dort bist?", "You are at 1. How many steps until you return?"));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Schritt ") + rt.int(self.steps) + (": ") + gText + (" hoch ") + rt.int(self.steps) + (" ist ") + rt.seq.at(group.elements, rt.seq.at(path, self.steps)) + "."), ("" + ("Step ") + rt.int(self.steps) + (": ") + gText + (" to the power ") + rt.int(self.steps) + (" is ") + rt.seq.at(group.elements, rt.seq.at(path, self.steps)) + ".")));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3$2, $__builder4);
})), self.field, undefined, (() => {
self.steps = 0;
self.element = 0;
})), self.element, undefined, (() => self.steps = 0)), "selection", self.steps);
return $__builder0$4;
}
export const FextBytesVisual = rt.struct("FextBytesVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "exponent", w: 'State', d: () => 0.0 }], { body: (self) => FextBytesVisual_body(self) });
export function FextBytesVisual_powers(modulus) {
let list = [1];
$L2: for (const $i1 of rt.iter(new rt.Range(0, 255, false))) {

let next = (rt.seq.at(list, (rt.seq.count(list) - 1)) << 1);
if ((next > 255)) {
(next = (next ^ modulus));
}
(list = rt.seq.append(list, next));
}
return list;
}
export const FextBytesVisual_tables = rt.lazy(() => [FextBytesVisual_powers(0x11D), FextBytesVisual_powers(0x11B)]);
export const FextBytesVisual_cycle = rt.lazy(() => [255, 51]);
export function FextBytesVisual_body(self) {
let table = rt.seq.at(FextBytesVisual_tables(), self.choice);
let n = Math.trunc(self.exponent);
let value = rt.seq.at(table, n);
let visited = rt.set(rt.seq.at(table, new rt.Range(0, n, true)));
let around = (n >= rt.seq.at(FextBytesVisual_cycle(), self.choice));
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("QR-Polynom", "QR polynomial"), rt.text("AES-Polynom", "AES polynomial")], rt.binding(self, "choice"));
let $__builder1 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.each([7, 6, 5, 4, 3, 2, 1, 0], (($k1) => $k1), ((bit) => {
let on = (((value >> bit) & 1) === 1);
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label((on ? "1" : "0")), rt.appFont(17, "bold"))), (on ? rt.color.white : rt.color.secondary)), undefined, undefined, Infinity, 38), rt.v.fill(rt.v.rounded(8), (on ? SeqColor_point() : rt.color.background)));
return $__builder0$2;
}));
return $__builder0$3;
})), "ignore"), rt.text(("" + ("Byte mit dem Zahlenwert ") + rt.int(value)), ("" + ("Byte with the value ") + rt.int(value))));
let $__builder2 = SeqPlot(232, rt.text(("" + rt.int(rt.seq.count(visited)) + (" von 255 Bytes außer 0 besucht")), ("" + rt.int(rt.seq.count(visited)) + (" of 255 nonzero bytes visited"))), ((context, size) => {
let side = ((size.height - 16) / 16);
let left = ((size.width - (16 * side)) / 2);
$L2: for (const byte$ of rt.iter(new rt.Range(0, 256, false))) {

let box = rt.rect(((left + ((byte$ % 16) * side)) + 1), ((8 + (Math.trunc(byte$ / 16) * side)) + 1), (side - 2), (side - 2));
let color = ((byte$ === value) ? SeqColor_marker() : (rt.seq.contains(visited, byte$) ? ((rt.seq.count(visited) === 255) ? SeqColor_good() : SeqColor_point()) : rt.alpha(rt.color.tertiary, 0.28)));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), box, 3), color);
}
}));
let $__builder3 = SeqSlider(rt.text("Wie oft mal α?", "How many times α?"), ("" + rt.int(n)), rt.binding(self, "exponent"), new rt.Range(0, 255, true));
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = SeqButton(rt.text("mal α", "times α"), "arrow.right", (n < 255), (() => self.exponent = Math.min((self.exponent + 1), 255)));
let $__builder1$2 = null;
if ((n > 0)) {
let $__builder2$2 = SeqResetButton((() => self.exponent = 0));
let $__builder3$2 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3$2);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$2);
}));
let $__builder5;
if ((n === 0)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Start bei 1. Mal α schiebt die Bits um einen Platz nach links. Fällt links eine 1 heraus, wird α⁸ ersetzt.", "Start at 1. Times α shifts the bits one place to the left. If a 1 drops out, α⁸ is replaced."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if (((self.choice === 0) && around)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text("Nach 255 Schritten wieder bei 1. Alle Bytes außer 0 wurden besucht, α ist ein Erzeuger.", "Back at 1 after 255 steps. All bytes except 0 were visited, α is a generator."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else if (around) {
let $__builder10 = SeqStatus(SeqStatus_Mood.bad, rt.text("Schon nach 51 Schritten war die 1 wieder da. α besucht hier nur 51 von 255 Bytes.", "The 1 was back after only 51 steps. Here α visits just 51 of 255 bytes."));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, rt.v.either(0, $__builder11));
} else {
let $__builder12 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + rt.int(rt.seq.count(visited)) + (" verschiedene Bytes bisher. Die 1 ist noch nicht wiedergekommen.")), ("" + rt.int(rt.seq.count(visited)) + (" different bytes so far. The 1 has not come back yet."))));
let $__builder13 = $__builder12;
$__builder5 = rt.v.either(1, rt.v.either(1, $__builder13));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", n);
return $__builder0$5;
}
