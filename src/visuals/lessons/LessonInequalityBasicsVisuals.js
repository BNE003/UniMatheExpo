// Erzeugt mit `npm run port-visuals` aus LessonInequalityBasicsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const IneqAxis = rt.struct("IneqAxis", 'plain', [{ n: "range" }, { n: "width" }, { n: "y" }, { n: "inset", d: () => 22 }]);
export function IneqAxis_x(self, value) {
let share = ((value - self.range.lowerBound) / (self.range.upperBound - self.range.lowerBound));
return (self.inset + ((self.width - (2 * self.inset)) * share));
}
export function IneqAxis_point(self, value) {
return rt.point(IneqAxis_x(self, value), self.y);
}
export function IneqAxis_draw(self, context, ticks, labels = true) {
Ctx_seqLine(context, rt.point(8, self.y), rt.point((self.width - 8), self.y), rt.color.tertiary, 1.5);
$L1: for (const tick of rt.iter(ticks)) {

let px = IneqAxis_x(self, tick);
Ctx_seqLine(context, rt.point(px, (self.y - 4)), rt.point(px, (self.y + 4)), rt.color.tertiary, 1.5);
if (labels) {
Ctx_seqLabel(context, rt.seqNumber(tick, 0), rt.point(px, (self.y + 17)));
}
}
}
export function IneqAxis_trail(self, context, start, end, color) {
$L1: for (const value of rt.iter(rt.seq.stride(Math.min(start, end), (Math.max(start, end) + 1e-9), 0.5, true))) {

{ let $c2, tint; if (($c2 = color(value), true) && $c2 != null && (tint = $c2, true)) {
Ctx_seqDot(context, IneqAxis_point(self, value), tint, 4);
} }
}
}
export function IneqAxis_marker(self, context, value, label, height = 26) {
let p = IneqAxis_point(self, value);
Ctx_seqLine(context, rt.point(p.x, (p.y - height)), rt.point(p.x, (p.y - 7)), SeqColor_marker(), 4);
Ctx_seqLabel(context, label, rt.point(Math.min(Math.max(p.x, 30), (self.width - 30)), ((p.y - height) - 10)), undefined, rt.color.ink, 13, true);
}
export const IneqRow = rt.struct("IneqRow", 'view', [{ n: "title" }, { n: "value" }, { n: "badge" }, { n: "color" }], { body: (self) => IneqRow_body(self) });
export function IneqRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack(0.5, 8, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(15, "semibold")), rt.color.secondary), 1), 0.7);
let $__builder1 = rt.v.spacer(6);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(16, "bold"))), rt.color.ink), 1), 0.7);
let $__builder3 = rt.v.background(rt.v.flex(rt.v.pad(rt.v.fixed(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.badge), rt.appFont(14, "bold")), self.color), 1)), "horizontal", 9), 34, undefined, undefined, 28), rt.v.fill(rt.v.rounded(8), rt.alpha(self.color, 0.14)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "combine");
return $__builder0$2;
}
export function ineqFactor(value) {
return ((value < 0) ? ("" + "(" + rt.seqNumber(value, 1) + (")")) : rt.seqNumber(value, 1));
}
export function ineqTruth(value) {
return (value ? rt.text("wahr", "true") : rt.text("falsch", "false"));
}
export const IneqFridgeVisual = rt.struct("IneqFridgeVisual", 'view', [{ n: "hours", w: 'State', d: () => 0.0 }], { body: (self) => IneqFridgeVisual_body(self) });
export function IneqFridgeVisual_temperature(t) {
return (20 - (3 * t));
}
export function IneqFridgeVisual_fits(t) {
return ((IneqFridgeVisual_temperature(t) >= 2) && (IneqFridgeVisual_temperature(t) <= 8));
}
export function IneqFridgeVisual_body(self) {
let t = self.hours;
let degrees = IneqFridgeVisual_temperature(t);
let ok = IneqFridgeVisual_fits(t);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(196, rt.text(("" + ("Nach ") + rt.seqNumber(t, 1) + (" Stunden sind es ") + rt.seqNumber(degrees, 1) + (" Grad. Erlaubt sind 2 bis 8 Grad.")), ("" + ("After ") + rt.seqNumber(t, 1) + (" hours it is ") + rt.seqNumber(degrees, 1) + (" degrees. Allowed: 2 to 8 degrees."))), ((context, size) => {
let top = IneqAxis(new rt.Range((-5), 21, true), size.width, 66);
let zone = rt.rect(IneqAxis_x(top, 2), 50, (IneqAxis_x(top, 8) - IneqAxis_x(top, 2)), 32);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), zone, 6), rt.alpha(SeqColor_good(), 0.22));
IneqAxis_draw(top, context, [(-4), 2, 8, 14, 20]);
Ctx_seqLabel(context, rt.text("Temperatur in Grad", "Temperature in degrees"), rt.point(12, 14), rt.unit.leading);
Ctx_seqDot(context, IneqAxis_point(top, degrees), (ok ? SeqColor_good() : SeqColor_bad()), 7);
Ctx_seqLabel(context, (rt.seqNumber(degrees, 1) + "°"), rt.point(IneqAxis_x(top, degrees), 38), undefined, rt.color.ink, 14, true);
let bottom = IneqAxis(new rt.Range(0, 8, true), size.width, 158);
Ctx_seqLabel(context, rt.text("Stunden seit dem Einschalten", "Hours since switching on"), rt.point(12, 112), rt.unit.leading);
IneqAxis_draw(bottom, context, [...rt.iter(new rt.Range(0, 8, true))]);
IneqAxis_trail(bottom, context, 0, t, (($0) => (IneqFridgeVisual_fits($0) ? SeqColor_good() : SeqColor_bad())));
Ctx_seqDot(context, IneqAxis_point(bottom, t), (ok ? SeqColor_good() : SeqColor_bad()), 5.5, true);
}));
let $__builder1 = SeqSlider(rt.text("Zeit t", "Time t"), ("t = " + rt.seqNumber(t, 1)), rt.binding(self, "hours"), new rt.Range(0, 8, true), 0.5);
let $__builder2 = SeqStatus((ok ? SeqStatus_Mood.good : ((t === 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), IneqFridgeVisual_status(self, t, ok));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "success", ok, ((_u, now) => now));
return $__builder0$2;
}
export function IneqFridgeVisual_status(self, t, ok) {
if ((t === 0)) {
return rt.text("Am Anfang ist es mit 20 Grad viel zu warm. Schiebe die Zeit nach rechts.", "At the start it is far too warm at 20 degrees. Move the time to the right.");
}
if ((t < 4)) {
return rt.text("Noch zu warm. Die Temperatur liegt über 8 Grad.", "Still too warm. The temperature is above 8 degrees.");
}
if ((t === 4)) {
return rt.text("Genau 8 Grad. Ab jetzt darf der Impfstoff hinein.", "Exactly 8 degrees. From now on the vaccine may go in.");
}
if ((t === 6)) {
return rt.text("Genau 2 Grad. Jetzt muss jemand die Kühlung herunterdrehen.", "Exactly 2 degrees. Now someone has to turn the cooling down.");
}
if (ok) {
return rt.text("Passt. Die Temperatur liegt zwischen 2 und 8 Grad.", "That works. The temperature is between 2 and 8 degrees.");
}
return rt.text("Zu kalt. Grün waren nur die Zeiten von 4 bis 6 Stunden.", "Too cold. Only the times from 4 to 6 hours were green.");
}
export const IneqFlipVisual = rt.struct("IneqFlipVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "c", w: 'State', d: () => 2.0 }], { body: (self) => IneqFlipVisual_body(self) });
export function IneqFlipVisual_body(self) {
let multiply = (self.choice === 1);
let factor = self.c;
let a = (multiply ? ((-2) * factor) : ((-2) + factor));
let b = (multiply ? (3 * factor) : (3 + factor));
let sign = ((a < b) ? "<" : ((a > b) ? ">" : "="));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("plus c", "plus c"), rt.text("mal c", "times c")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(186, rt.text(("" + ("Aus minus 2 wird ") + rt.seqNumber(a, 0) + (", aus 3 wird ") + rt.seqNumber(b, 0) + "."), ("" + ("Minus 2 becomes ") + rt.seqNumber(a, 0) + (", 3 becomes ") + rt.seqNumber(b, 0) + ".")), ((context, size) => {
let before = IneqAxis(new rt.Range((-10), 10, true), size.width, 44);
let after = IneqAxis(new rt.Range((-10), 10, true), size.width, 142);
Ctx_seqLine(context, rt.point(IneqAxis_x(before, (-2)), 52), rt.point(IneqAxis_x(after, a), 134), rt.alpha(SeqColor_point(), 0.5), 2.5);
Ctx_seqLine(context, rt.point(IneqAxis_x(before, 3), 52), rt.point(IneqAxis_x(after, b), 134), rt.alpha(SeqColor_good(), 0.5), 2.5);
IneqAxis_draw(before, context, [(-10), (-5), 0, 5, 10], false);
IneqAxis_draw(after, context, [(-10), (-5), 0, 5, 10]);
Ctx_seqDot(context, IneqAxis_point(before, (-2)), SeqColor_point(), 6);
Ctx_seqDot(context, IneqAxis_point(before, 3), SeqColor_good(), 6);
Ctx_seqLabel(context, "−2", rt.point(IneqAxis_x(before, (-2)), 24), undefined, SeqColor_point(), 14, true);
Ctx_seqLabel(context, "3", rt.point(IneqAxis_x(before, 3), 24), undefined, SeqColor_good(), 14, true);
Ctx_seqDot(context, IneqAxis_point(after, b), SeqColor_good(), 6);
Ctx_seqDot(context, IneqAxis_point(after, a), SeqColor_point(), ((a === b) ? 3.5 : 6));
Ctx_seqLabel(context, rt.text("vorher", "before"), rt.point(12, 24), rt.unit.leading);
Ctx_seqLabel(context, rt.text("nachher", "after"), rt.point(12, 106), rt.unit.leading);
}));
let $__builder2$2 = rt.v.a11yChildren(rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.font(rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = rt.v.color(rt.v.text(((IneqFlipVisual_term(self, (-2), multiply, factor) + " = ") + rt.seqNumber(a, 0))), SeqColor_point());
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.text(sign), rt.appFont(22, "bold")), ((sign === "<") ? rt.color.ink : SeqColor_bad()));
let $__builder2 = rt.v.color(rt.v.text(((rt.seqNumber(b, 0) + " = ") + IneqFlipVisual_term(self, 3, multiply, factor))), SeqColor_good());
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
})), rt.appFont(16, "bold"))), 1), 0.7), undefined, undefined, Infinity), "combine");
let $__builder3 = SeqSlider(rt.text("Zahl c", "Number c"), ("c = " + rt.seqNumber(factor, 0)), rt.binding(self, "c"), new rt.Range((-3), 3, true));
let $__builder4 = SeqStatus(((sign === "<") ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad), IneqFlipVisual_status(self, multiply, factor));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "medium", sign);
return $__builder0$3;
}
export function IneqFlipVisual_term(self, number, multiply, factor) {
return ((rt.seqNumber(number, 0) + (multiply ? " · " : " + ")) + ineqFactor(factor));
}
export function IneqFlipVisual_status(self, multiply, factor) {
if ((!multiply)) {
if ((factor === 0)) {
return rt.text("Plus 0 ändert nichts. Schiebe c in beide Richtungen.", "Plus 0 changes nothing. Move c in both directions.");
}
return ((factor < 0) ? rt.text("Beide wandern gleich weit nach links. Die Reihenfolge bleibt. Probiere jetzt „mal c“.", "Both move left by the same amount. The order stays. Now try “times c”.") : rt.text("Beide wandern gleich weit. Die Reihenfolge bleibt. Schiebe c auch ins Negative.", "Both move by the same amount. The order stays. Also make c negative."));
}
if ((factor === 0)) {
return rt.text("Beide landen auf der 0. Wer vorher größer war, ist nicht mehr zu erkennen.", "Both land on 0. You can no longer tell which one was larger.");
}
if ((factor < 0)) {
return rt.text("Die Linien kreuzen sich. Die Plätze sind getauscht, also dreht sich das Zeichen um.", "The lines cross. The places are swapped, so the sign turns around.");
}
return ((factor === 1) ? rt.text("Mal 1 ändert nichts. Probiere größere und negative Zahlen.", "Times 1 changes nothing. Try larger and negative numbers.") : rt.text("Der Abstand wird größer, aber wer links war, bleibt links. Was passiert bei negativem c?", "The distance grows, but whoever was on the left stays on the left. What happens for negative c?"));
}
export const IneqSignsVisual = rt.struct("IneqSignsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => (-5.0) }], { body: (self) => IneqSignsVisual_body(self) });
export const IneqSignsVisual_Item = rt.struct("IneqSignsVisual_Item", 'plain', [{ n: "title" }, { n: "names" }, { n: "zeros" }]);
export const IneqSignsVisual_items = rt.lazy(() => [IneqSignsVisual_Item("\\((x+2)(x-3)\\)", ["x + 2", "x − 3"], [(-2), 3]), IneqSignsVisual_Item("\\((x-1)^2\\)", ["x − 1", "x − 1"], [1, 1])]);
export function IneqSignsVisual_color(value) {
return ((value > 0) ? SeqColor_good() : ((value < 0) ? SeqColor_bad() : rt.color.secondary));
}
export function IneqSignsVisual_badge(value) {
return ((value > 0) ? "+" : ((value < 0) ? "−" : "0"));
}
export function IneqSignsVisual_body(self) {
let index = self.choice;
let item = rt.seq.at(IneqSignsVisual_items(), index);
let now = self.x;
let first = (now - item.zeros[0]);
let second = (now - item.zeros[1]);
let product = (first * second);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(IneqSignsVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.x = (-5);
}) }));
let $__builder1 = SeqPlot(104, rt.text(("" + ("Zahlengerade bis x gleich ") + rt.seqNumber(now, 1) + (", gefärbt nach dem Vorzeichen des Produkts")), ("" + ("Number line up to x equals ") + rt.seqNumber(now, 1) + (", coloured by the sign of the product"))), ((context, size) => {
let axis = IneqAxis(new rt.Range((-5), 6, true), size.width, 68);
IneqAxis_draw(axis, context, [...rt.iter(new rt.Range((-5), 6, true))]);
IneqAxis_trail(axis, context, (-5), now, (($0$3) => IneqSignsVisual_color((($0$3 - item.zeros[0]) * ($0$3 - item.zeros[1])))));
IneqAxis_marker(axis, context, now, ("x = " + rt.seqNumber(now, 1)));
}));
let $__builder2$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = IneqRow(rt.seq.at(item.names, 0), rt.seqNumber(first, 1), IneqSignsVisual_badge(first), IneqSignsVisual_color(first));
let $__builder1$2 = IneqRow(rt.seq.at(item.names, 1), rt.seqNumber(second, 1), IneqSignsVisual_badge(second), IneqSignsVisual_color(second));
let $__builder2 = rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.color.border), undefined, 1);
let $__builder3 = IneqRow(rt.text("Produkt", "Product"), rt.seqNumber(product, 2), IneqSignsVisual_badge(product), IneqSignsVisual_color(product));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
}));
let $__builder3$2 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(now, 1)), rt.binding(self, "x"), new rt.Range((-5), 6, true), 0.5);
let $__builder4 = SeqStatus(((now >= 6) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), IneqSignsVisual_status(self, index, now));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder4);
})), "medium", IneqSignsVisual_badge(product));
return $__builder0$3;
}
export function IneqSignsVisual_status(self, index, x) {
if ((index === 1)) {
if ((x < 1)) {
return rt.text("Zweimal dieselbe Klammer, zweimal Minus. Das Produkt ist positiv. Bleibt das so?", "The same bracket twice, two minus signs. The product is positive. Will it stay that way?");
}
if ((x === 1)) {
return rt.text("Beide Klammern sind 0, also auch das Produkt.", "Both brackets are 0, so the product is 0 too.");
}
return rt.text("Beide Klammern haben gleichzeitig gewechselt. Das Produkt ist wieder positiv. Negativ war es nie.", "Both brackets changed at the same time. The product is positive again. It was never negative.");
}
if (((x === (-2)) || (x === 3))) {
return rt.text("Eine Klammer ist 0, also auch das Produkt. Hier liegt eine Nullstelle.", "One bracket is 0, so the product is 0 too. This is a zero.");
}
if ((x < (-2))) {
return rt.text("Beide Klammern sind negativ. Minus mal Minus ergibt Plus.", "Both brackets are negative. Minus times minus gives plus.");
}
if ((x < 3)) {
return rt.text("Verschiedene Vorzeichen, also ist das Produkt negativ. Diese Zahlen suchen wir.", "Different signs, so the product is negative. These are the numbers we are looking for.");
}
if ((x < 6)) {
return rt.text("Beide Klammern sind positiv, also ist das Produkt wieder positiv.", "Both brackets are positive, so the product is positive again.");
}
return rt.text("Gewechselt hat das Produkt nur bei −2 und bei 3. Negativ ist es genau dazwischen.", "The product changed sign only at −2 and at 3. It is negative exactly in between.");
}
export const IneqDenominatorVisual = rt.struct("IneqDenominatorVisual", 'view', [{ n: "x", w: 'State', d: () => 6.0 }], { body: (self) => IneqDenominatorVisual_body(self) });
export function IneqDenominatorVisual_old(x) {
return (!rt.eq(x, 0) && ((6 / x) < 2));
}
export function IneqDenominatorVisual_new(x) {
return (6 < (2 * x));
}
export function IneqDenominatorVisual_body(self) {
let now = self.x;
let allowed = !rt.eq(now, 0);
let before = IneqDenominatorVisual_old(now); let after = IneqDenominatorVisual_new(now);
let agree = (before === after);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(104, rt.text(("" + ("Zahlengerade von x gleich ") + rt.seqNumber(now, 1) + (" bis 6. Grün: Beide Zeilen sind sich einig. Orange: Sie widersprechen sich.")), ("" + ("Number line from x equals ") + rt.seqNumber(now, 1) + (" to 6. Green: both lines agree. Orange: they disagree."))), ((context, size) => {
let axis = IneqAxis(new rt.Range((-5), 6, true), size.width, 68);
IneqAxis_draw(axis, context, [...rt.iter(new rt.Range((-5), 6, true))]);
IneqAxis_trail(axis, context, now, 6, (($0) => (($0 === 0) ? rt.color.secondary : ((IneqDenominatorVisual_old($0) === IneqDenominatorVisual_new($0)) ? SeqColor_good() : SeqColor_bad()))));
IneqAxis_marker(axis, context, now, ("x = " + rt.seqNumber(now, 1)));
}));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = IneqRow(rt.text("Alt: 6 : x < 2", "Old: 6 : x < 2"), (allowed ? (rt.seqNumber((6 / now), 2) + " < 2") : "6 : 0"), (allowed ? ineqTruth(before) : rt.text("verboten", "forbidden")), ((!allowed) ? rt.color.secondary : (before ? SeqColor_good() : SeqColor_bad())));
let $__builder1 = IneqRow(rt.text("Neu: 6 < 2 · x", "New: 6 < 2 · x"), ("6 < " + rt.seqNumber((2 * now), 1)), ineqTruth(after), (after ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(now, 1)), rt.binding(self, "x"), new rt.Range((-5), 6, true), 0.5);
let $__builder3 = SeqStatus((((!allowed) || (now === 6)) ? SeqStatus_Mood.neutral : (agree ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), IneqDenominatorVisual_status(self, now));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "warning", (agree || (!allowed)), ((_u, now$2) => (!now$2)));
return $__builder0$3;
}
export function IneqDenominatorVisual_status(self, x) {
if ((x === 0)) {
return rt.text("Durch 0 kann man nicht teilen. Diese Zahl ist von Anfang an verboten.", "You cannot divide by 0. This number is forbidden from the start.");
}
if ((x === 6)) {
return rt.text("Beide Zeilen sind wahr. Schiebe x nach links und vergleiche.", "Both lines are true. Move x to the left and compare.");
}
if ((x > 3)) {
return rt.text("Beide Zeilen sind wahr. Sie sind sich einig.", "Both lines are true. They agree.");
}
if ((x > 0)) {
return rt.text("Beide Zeilen sind falsch. Auch das ist Einigkeit: x ist in keiner von beiden eine Lösung.", "Both lines are false. That is agreement too: x solves neither of them.");
}
return rt.text("Widerspruch: Die alte Zeile ist wahr, die neue falsch. Diese Lösung ging beim Malnehmen verloren.", "Contradiction: the old line is true, the new one is false. This solution was lost when multiplying.");
}
export const IneqDistanceVisual = rt.struct("IneqDistanceVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "value", w: 'State', d: () => (-1.0) }], { body: (self) => IneqDistanceVisual_body(self) });
export function IneqDistanceVisual_holds(choice, value) {
let distance = Math.abs((value - 5));
$W2: { const $s1 = choice;
if (rt.eq(0, $s1)) {
return (distance <= 3);
break $W2; }
if (rt.eq(1, $s1)) {
return (distance === 3);
break $W2; }
{
return (distance > 3);
break $W2; }
}
}
export function IneqDistanceVisual_body(self) {
let relation = self.choice;
let now = self.value;
let distance = Math.abs((now - 5));
let ok = IneqDistanceVisual_holds(relation, now);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("höchstens 3", "at most 3"), rt.text("genau 3", "exactly 3"), rt.text("mehr als 3", "more than 3")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(138, rt.text(("" + ("Die Temperatur ") + rt.seqNumber(now, 1) + (" hat den Abstand ") + rt.seqNumber(distance, 1) + (" zur 5.")), ("" + ("The temperature ") + rt.seqNumber(now, 1) + (" has distance ") + rt.seqNumber(distance, 1) + (" from 5."))), ((context, size) => {
let axis = IneqAxis(new rt.Range((-1), 11, true), size.width, 104);
IneqAxis_draw(axis, context, [...rt.iter(new rt.Range((-1), 11, true))]);
IneqAxis_trail(axis, context, (-1), now, (($0) => (IneqDistanceVisual_holds(relation, $0) ? SeqColor_good() : SeqColor_bad())));
Ctx_seqLine(context, rt.point(IneqAxis_x(axis, 5), 50), rt.point(IneqAxis_x(axis, 5), 96), SeqColor_point(), 2, true);
Ctx_seqLabel(context, rt.text("Mitte 5", "Centre 5"), rt.point(IneqAxis_x(axis, 5), 14), undefined, SeqColor_point(), 13, true);
if ((distance > 0)) {
Ctx_seqLine(context, rt.point(IneqAxis_x(axis, now), 56), rt.point(IneqAxis_x(axis, 5), 56), SeqColor_point(), 5);
Ctx_seqLabel(context, rt.seqNumber(distance, 1), rt.point(((IneqAxis_x(axis, now) + IneqAxis_x(axis, 5)) / 2), 37), undefined, rt.color.ink, 14, true);
}
Ctx_seqLine(context, rt.point(IneqAxis_x(axis, now), 54), rt.point(IneqAxis_x(axis, now), 97), SeqColor_marker(), 4);
}));
let $__builder2 = IneqRow("|T − 5|", (((("|" + rt.seqNumber(now, 1)) + " − 5| = ") + rt.seqNumber(distance, 1)) + ((relation === 0) ? " ≤ 3" : ((relation === 1) ? " = 3" : " > 3"))), ineqTruth(ok), (ok ? SeqColor_good() : SeqColor_bad()));
let $__builder3 = SeqSlider(rt.text("Temperatur T", "Temperature T"), ("T = " + rt.seqNumber(now, 1)), rt.binding(self, "value"), new rt.Range((-1), 11, true), 0.5);
let $__builder4 = SeqStatus(((now >= 11) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), IneqDistanceVisual_status(self, relation, now));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", ok);
return $__builder0$2;
}
export function IneqDistanceVisual_status(self, relation, value) {
if (!((value >= 11))) {
return ((value === (-1)) ? rt.text("Schiebe T ganz nach rechts. Wo werden die Punkte grün?", "Move T all the way to the right. Where do the points turn green?") : ((value < 5) ? rt.text("T liegt links von der 5. T − 5 ist negativ, der Betrag macht daraus den Abstand.", "T is to the left of 5. T − 5 is negative, the absolute value turns it into the distance.") : ((value === 5) ? rt.text("T ist genau die Mitte. Der Abstand ist 0.", "T is exactly the centre. The distance is 0.") : rt.text("T liegt rechts von der 5. T − 5 ist positiv und schon der Abstand.", "T is to the right of 5. T − 5 is positive and already the distance."))));
}
$W2: { const $s1 = relation;
if (rt.eq(0, $s1)) {
return rt.text("Ein Stück um die Mitte: 2 ≤ T ≤ 8. Wechsle jetzt das Zeichen.", "One piece around the centre: 2 ≤ T ≤ 8. Now change the sign.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Nur zwei Zahlen sind genau 3 entfernt: 2 und 8.", "Only two numbers are exactly 3 away: 2 and 8.");
break $W2; }
{
return rt.text("Zwei Stücke außen: T < 2 oder T > 8. Die Ränder 2 und 8 fehlen.", "Two pieces outside: T < 2 or T > 8. The boundaries 2 and 8 are missing.");
break $W2; }
}
}
export const IneqRopeVisual = rt.struct("IneqRopeVisual", 'view', [{ n: "x", w: 'State', d: () => 2.0 }], { body: (self) => IneqRopeVisual_body(self) });
export const IneqRopeVisual_rope = rt.lazy(() => 6.0);
export function IneqRopeVisual_body(self) {
let now = self.x;
let left = Math.abs(now); let right = Math.abs((now - 4));
let sum = (left + right);
let ok = (sum <= IneqRopeVisual_rope());
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(168, rt.text(("" + ("Ring bei ") + rt.seqNumber(now, 1) + (". Abstand zu den Haken ") + rt.seqNumber(left, 1) + (" und ") + rt.seqNumber(right, 1) + (", zusammen ") + rt.seqNumber(sum, 1) + (" Meter.")), ("" + ("Ring at ") + rt.seqNumber(now, 1) + (". Distances to the hooks ") + rt.seqNumber(left, 1) + (" and ") + rt.seqNumber(right, 1) + (", together ") + rt.seqNumber(sum, 1) + (" metres."))), ((context, size) => {
let axis = IneqAxis(new rt.Range((-2), 6, true), size.width, 70);
IneqAxis_draw(axis, context, [...rt.iter(new rt.Range((-2), 6, true))]);
let ringX = IneqAxis_x(axis, now);
Ctx_seqLine(context, rt.point(IneqAxis_x(axis, 0), 40), rt.point(ringX, 40), SeqColor_point(), 4);
Ctx_seqLine(context, rt.point(IneqAxis_x(axis, 4), 48), rt.point(ringX, 48), SeqColor_good(), 4);
$L1: for (const hook of rt.iter([0.0, 4.0])) {

Ctx_seqLine(context, rt.point(IneqAxis_x(axis, hook), 30), rt.point(IneqAxis_x(axis, hook), 66), rt.color.ink, 3);
Ctx_seqLabel(context, rt.text("Haken", "Hook"), rt.point(IneqAxis_x(axis, hook), 17));
}
let ring = rt.paths.ellipse(rt.paths.empty(), rt.rect((ringX - 9), 35, 18, 18));
rt.ctx.stroke(context, ring, SeqColor_marker(), 5);
let scale = ((size.width - 44) / 8);
Ctx_seqLabel(context, rt.text("gebrauchtes Seil", "rope needed"), rt.point(22, 110), rt.unit.leading);
let first = rt.rect(22, 122, (scale * left), 24);
let second = rt.rect(((r) => r.x + r.width)(first), 122, (scale * right), 24);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), first), SeqColor_point());
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), second), SeqColor_good());
if ((left >= 0.5)) {
Ctx_seqLabel(context, rt.seqNumber(left, 1), rt.point(((r) => r.x + r.width / 2)(first), 134), undefined, rt.color.white, 13, true);
}
if ((right >= 0.5)) {
Ctx_seqLabel(context, rt.seqNumber(right, 1), rt.point(((r) => r.x + r.width / 2)(second), 134), undefined, rt.color.white, 13, true);
}
let limit = (22 + (scale * IneqRopeVisual_rope()));
Ctx_seqLine(context, rt.point(limit, 116), rt.point(limit, 154), SeqColor_bad(), 3);
Ctx_seqLabel(context, rt.text("6 m", "6 m"), rt.point(limit, 107), undefined, SeqColor_bad(), 13, true);
}));
let $__builder1 = IneqRow("|x| + |x − 4|", ((((rt.seqNumber(left, 1) + " + ") + rt.seqNumber(right, 1)) + " = ") + rt.seqNumber(sum, 1)), (ok ? rt.text("reicht", "enough") : rt.text("zu kurz", "too short")), (ok ? SeqColor_good() : SeqColor_bad()));
let $__builder2 = SeqSlider(rt.text("Ring bei x", "Ring at x"), ("x = " + rt.seqNumber(now, 1)), rt.binding(self, "x"), new rt.Range((-2), 6, true), 0.5);
let $__builder3 = SeqStatus((((now === (-1)) || (now === 5)) ? SeqStatus_Mood.good : (ok ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), IneqRopeVisual_status(self, now));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "warning", ok, ((_u, now$2) => (!now$2)));
return $__builder0$2;
}
export function IneqRopeVisual_status(self, x) {
if ((x === (-1))) {
return rt.text("Bei −1 ist das Seil gerade gespannt: 1 + 5 = 6. Weiter nach links geht es nicht.", "At −1 the rope is just tight: 1 + 5 = 6. You cannot go further left.");
}
if ((x === 5)) {
return rt.text("Bei 5 ist das Seil gerade gespannt: 5 + 1 = 6. Weiter nach rechts geht es nicht.", "At 5 the rope is just tight: 5 + 1 = 6. You cannot go further right.");
}
if (((x < (-1)) || (x > 5))) {
return rt.text("So weit reicht das Seil nicht. Geh zurück, bis die Summe wieder 6 ist.", "The rope does not reach this far. Go back until the sum is 6 again.");
}
if (((x < 0) || (x > 4))) {
return rt.text("Außerhalb der Haken wird die Summe größer, weil beide Strecken länger werden.", "Outside the hooks the sum grows, because both stretches get longer.");
}
return rt.text("Zwischen den Haken ist die Summe immer 4. Was die eine Strecke gewinnt, verliert die andere.", "Between the hooks the sum is always 4. What one stretch gains, the other loses.");
}
