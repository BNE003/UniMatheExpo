// Erzeugt mit `npm run port-visuals` aus LessonPartsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function Ctx_partArea(self, points, color, opacity = 0.28) {
if (!((rt.seq.count(points) > 2))) {
return;
}
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
(path = rt.paths.close(path));
rt.ctx.fill(self, path, rt.alpha(color, opacity));
rt.ctx.stroke(self, path, rt.alpha(color, 0.7), 1);
}
export function Ctx_partCurve(self, points, color, width = 3, dashed = false) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [5, 5] : [])));
}
export function partSteps(from, to, count = 90) {
return rt.seq.map(new rt.Range(0, count, true), (($0) => (from + (((to - from) * $0) / count))));
}
export const PartReadout = rt.struct("PartReadout", 'view', [{ n: "color", d: () => null }, { n: "title" }, { n: "value" }, { n: "isTotal", d: () => false }], { body: (self) => PartReadout_body(self) });
export function PartReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = null;
{ let $c1, color; if (($c1 = self.color, true) && $c1 != null && (color = $c1, true)) {
let $__builder1 = rt.v.frame(rt.v.fill(rt.v.rounded(4), color), 14, 14);
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
} }
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder4 = rt.v.spacer(8);
let $__builder5 = rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), (self.isTotal ? rt.appFont(20, "display") : rt.appFont(16, "bold"))), rt.color.ink));
return rt.v.block($__builder0, $__builder3, $__builder4, $__builder5);
})), "combine");
return $__builder0$2;
}
export const PartFormulaRow = rt.struct("PartFormulaRow", 'view', [{ n: "title" }, { n: "formula" }, { n: "tint", d: () => rt.color.ink }], { body: (self) => PartFormulaRow_body(self) });
export function PartFormulaRow_body(self) {
let $__builder0$2 = rt.v.background(rt.v.pad(rt.v.pad(rt.v.flex(rt.v.vstack(0, 4, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(12, "bold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.math((("\\(" + self.formula) + "\\)"), 16.5), self.tint);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), "horizontal", 12), "vertical", 9), rt.v.fill(rt.v.rounded(14), rt.color.headerTint));
return $__builder0$2;
}
export const PartBakeryVisual = rt.struct("PartBakeryVisual", 'view', [{ n: "path", w: 'State', d: () => 0 }, { n: "weeks", w: 'State', d: () => 0.0 }], { body: (self) => PartBakeryVisual_body(self) });
export function PartBakeryVisual_corners(self, s) {
$W2: { const $s1 = self.path;
if (rt.eq(0, $s1)) {
return ((s <= 0.5) ? [[100, 2], [100, (2 + (2 * s))]] : [[100, 2], [100, 3], [(100 + (200 * (s - 0.5))), 3]]);
break $W2; }
if (rt.eq(1, $s1)) {
return ((s <= 0.5) ? [[100, 2], [(100 + (200 * s)), 2]] : [[100, 2], [200, 2], [200, (2 + (2 * (s - 0.5)))]]);
break $W2; }
{
return [[100, 2], [(100 + (100 * s)), (2 + s)]];
break $W2; }
}
}
export function PartBakeryVisual_body(self) {
let way = PartBakeryVisual_corners(self, (self.weeks / 50));
const $t1 = rt.seq.at(way, (rt.seq.count(way) - 1)); let amount = $t1[0]; let price = $t1[1];
let byPeople = rt.seq.reduce(rt.seq.zip(way, rt.seq.dropFirst(way)), 0, (($0, $1) => ($0 + ((($1[1][0] - $1[0][0]) * ($1[1][1] + $1[0][1])) / 2))));
let total = ((amount * price) - 200);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Erst der Preis", "Price first"), rt.text("Erst die Kundschaft", "Customers first"), rt.text("Beides zugleich", "Both at once")], ({ get: (() => self.path), set: (($0$2) => {
self.path = $0$2;
self.weeks = 0;
}) }));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Rechteck aus ") + rt.seqNumber(amount, 0) + (" Brezeln und ") + rt.seqNumber(price, 2) + (" Euro")), ("" + ("Rectangle of ") + rt.seqNumber(amount, 0) + (" pretzels and ") + rt.seqNumber(price, 2) + (" euros"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 225, true), new rt.Range(0, 3.5, true), size, undefined, 36);
Ctx_seqAxes(context, scale, [], [0, 1, 2, 3], 0);
$L2: for (const tick of rt.iter([0, 100, 200])) {

Ctx_seqLabel(context, ("" + rt.int(tick)), rt.point(SeqScale_x_2(scale, tick), (size.height - 26)));
}
Ctx_seqLabel(context, rt.text("Brezeln am Tag", "Pretzels per day"), rt.point(SeqScale_x_2(scale, 112), (size.height - 10)));
Ctx_seqLabel(context, "€", rt.point(12, 14), undefined, undefined, 12, true);
let track = rt.seq.map(way, (($0$3) => SeqScale_point(scale, $0$3[0], $0$3[1])));
Ctx_partArea(context, [SeqScale_point(scale, 0, 0), SeqScale_point(scale, 100, 0), SeqScale_point(scale, 100, 2), SeqScale_point(scale, 0, 2)], rt.color.tertiary, 0.35);
Ctx_seqLabel(context, rt.text("Anfang", "Start"), SeqScale_point(scale, 50, 1.15), undefined, rt.color.ink, 12, true);
Ctx_seqLabel(context, "200 €", SeqScale_point(scale, 50, 0.85), undefined, rt.color.ink, 12, true);
if ((amount > 100)) {
Ctx_partArea(context, rt.seq.concat(track, [SeqScale_point(scale, amount, 0), SeqScale_point(scale, 100, 0)]), SeqColor_point());
}
if ((price > 2)) {
Ctx_partArea(context, rt.seq.concat(track, [SeqScale_point(scale, 0, price), SeqScale_point(scale, 0, 2)]), SeqColor_good());
}
if ((amount > 165)) {
Ctx_seqLabel(context, rt.text("Kundschaft", "Customers"), SeqScale_point(scale, ((100 + amount) / 2), 1), undefined, rt.color.ink, 12, true);
}
if ((price > 2.4)) {
Ctx_seqLabel(context, rt.text("Preis", "Price"), SeqScale_point(scale, 50, ((2 + price) / 2)), undefined, rt.color.ink, 12, true);
}
Ctx_partCurve(context, track, SeqColor_marker(), 4);
Ctx_seqDot(context, SeqScale_point(scale, amount, price), SeqColor_marker(), 6, true);
}));
let $__builder2$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = PartReadout(SeqColor_point(), rt.text("durch neue Kundschaft", "from new customers"), (("+" + rt.seqNumber(byPeople, 2)) + " €"));
let $__builder1$2 = PartReadout(SeqColor_good(), rt.text("durch höheren Preis", "from the higher price"), (("+" + rt.seqNumber((total - byPeople), 2)) + " €"));
let $__builder2 = rt.v.divider();
let $__builder3 = PartReadout(undefined, rt.text("Zuwachs zusammen", "Total increase"), (("+" + rt.seqNumber(total, 2)) + " €"), true);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
}));
let $__builder3$2 = SeqSlider(rt.text("Zeit", "Time"), rt.text(("" + ("Woche ") + rt.int(Math.trunc(self.weeks))), ("" + ("Week ") + rt.int(Math.trunc(self.weeks)))), rt.binding(self, "weeks"), new rt.Range(0, 50, true), 5);
let $__builder4 = PartBakeryVisual_status(self, byPeople);
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2, $__builder4);
})), "success", (self.weeks === 50), ((_u, now) => now));
return $__builder0$3;
}
export function PartBakeryVisual_status(self, byPeople) {
if ((self.weeks === 0)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Lass die Wochen laufen. Wie viel von den 400 € kommt am Ende von der Kundschaft?", "Let the weeks pass. How much of the €400 will come from customers in the end?"));
}
if ((self.weeks < 50)) {
$W2: { const $s1 = self.path;
if (rt.eq(0, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Nur der Preis steigt. Er wirkt auf die 100 Brezeln vom Anfang.", "Only the price rises. It applies to the initial 100 pretzels."));
break $W2; }
if (rt.eq(0, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Jetzt kommt Kundschaft dazu. Jede neue Brezel bringt schon 3 €.", "Now customers arrive. Every new pretzel already brings in €3."));
break $W2; }
if (rt.eq(1, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Nur die Kundschaft wächst. Jede neue Brezel bringt noch 2 €.", "Only the number of customers grows. Every new pretzel still brings in €2."));
break $W2; }
if (rt.eq(1, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Jetzt steigt der Preis. Er wirkt schon auf 200 Brezeln.", "Now the price rises. It already applies to 200 pretzels."));
break $W2; }
{
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Beides wächst zugleich, das Rechteck bekommt oben und rechts etwas dazu.", "Both grow at once, so the rectangle gains at the top and on the right."));
break $W2; }
}
}
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Die Kundschaft bringt ") + rt.seqNumber(byPeople, 0) + (" €, der Preis ") + rt.seqNumber((400 - byPeople), 0) + (" €. Zusammen sind es 400 €. Vergleiche mit den anderen Verläufen.")), ("" + ("Customers bring in €") + rt.seqNumber(byPeople, 0) + (", the price €") + rt.seqNumber((400 - byPeople), 0) + (". Together that is €400. Compare with the other scenarios."))));
}
export const PartRectVisual = rt.struct("PartRectVisual", 'view', [{ n: "position", w: 'State', d: () => 1.0 }], { body: (self) => PartRectVisual_body(self) });
export const PartRectVisual_values = rt.lazy(() => [1.5, 2, 2.5, Math.E, 3, 3.5, 4]);
export function PartRectVisual_body(self) {
let index = Math.trunc(self.position);
let b = rt.seq.at(PartRectVisual_values(), index);
let isE = (index === 3);
let name = (isE ? "e" : rt.seqNumber(b, 1));
let blue = (((b * Math.log(b)) - b) + 1);
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Rechteck mit Breite ") + name + (" und Höhe ") + rt.seqNumber(Math.log(b), 3) + (", geteilt durch die Kurve ln x")), ("" + ("Rectangle of width ") + name + (" and height ") + rt.seqNumber(Math.log(b), 3) + (", divided by the curve ln x"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 4.35, true), new rt.Range(0, 1.78, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4], [0, 0.5, 1, 1.5], 1);
let curve = rt.seq.map(partSteps(1, b), (($0) => SeqScale_point(scale, $0, Math.log($0))));
Ctx_partCurve(context, rt.seq.map(partSteps(b, 4.35), (($0$2) => SeqScale_point(scale, $0$2, Math.log($0$2)))), rt.color.tertiary, 2);
Ctx_partArea(context, rt.seq.concat(rt.seq.concat([SeqScale_point(scale, 0, 0)], curve), [SeqScale_point(scale, 0, Math.log(b))]), SeqColor_good());
Ctx_partArea(context, rt.seq.concat(curve, [SeqScale_point(scale, b, 0)]), SeqColor_point());
let y = 0.1;
$L1: while ((y < (Math.log(b) - 0.02))) {

Ctx_seqLine(context, SeqScale_point(scale, 0.03, y), SeqScale_point(scale, (Math.exp(y) - 0.03), y), rt.alpha(SeqColor_good(), 0.45), 1.2);
(y = (y + 0.1));
}
let x = 1.15;
$L2: while ((x < (b - 0.02))) {

Ctx_seqLine(context, SeqScale_point(scale, x, 0), SeqScale_point(scale, x, Math.log(x)), rt.alpha(SeqColor_point(), 0.45), 1.2);
(x = (x + 0.15));
}
Ctx_partCurve(context, curve, SeqColor_point(), 3.5);
Ctx_seqDot(context, SeqScale_point(scale, b, Math.log(b)), SeqColor_marker(), 6);
Ctx_seqLabel(context, "ln x", SeqScale_point(scale, 4.1, 1.63), undefined, undefined, 13, true);
}));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = PartReadout(undefined, rt.text("Rechteck: b · ln b", "Rectangle: b · ln b"), rt.seqNumber((b * Math.log(b)), 3, true));
let $__builder1 = PartReadout(SeqColor_good(), rt.text("minus Grün: b − 1", "minus green: b − 1"), ("− " + rt.seqNumber((b - 1), 3, true)));
let $__builder2 = rt.v.divider();
let $__builder3 = PartReadout(SeqColor_point(), rt.text("bleibt Blau: Fläche unter ln x", "leaves blue: area under ln x"), rt.seqNumber(blue, 3, true), true);
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3);
}));
let $__builder2$2 = SeqSlider(rt.text("Rechte Grenze b", "Right limit b"), (isE ? "b = e ≈ 2,718".replaceAll(",", rt.text(",", ".")) : ("b = " + name)), rt.binding(self, "position"), new rt.Range(0, 6, true));
let $__builder3$2 = SeqStatus((isE ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isE ? rt.text("Genau 1. Bei b = e ist das Rechteck e breit und 1 hoch, und Grün nimmt e − 1 davon weg.", "Exactly 1. For b = e the rectangle is e wide and 1 high, and green takes away e − 1.") : ((blue < 1) ? rt.text("Blau ist noch kleiner als 1. Du hast es berechnet, ohne ln x zu integrieren. Schiebe weiter.", "Blue is still smaller than 1. You found it without integrating ln x. Keep moving.") : rt.text("Blau ist jetzt größer als 1. Geh wieder ein Stück zurück.", "Blue is now larger than 1. Go back a little."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2);
})), "success", isE, ((_u, now) => now)), "selection", self.position);
return $__builder0$3;
}
export const PartChoiceVisual = rt.struct("PartChoiceVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "pick", w: 'State', d: () => (-1) }], { body: (self) => PartChoiceVisual_body(self) });
export const PartChoiceVisual_Way = rt.struct("PartChoiceVisual_Way", 'plain', [{ n: "button" }, { n: "u" }, { n: "du" }, { n: "dv" }, { n: "v" }, { n: "rest" }, { n: "mood" }, { n: "text" }]);
export const PartChoiceVisual_Item = rt.struct("PartChoiceVisual_Item", 'plain', [{ n: "title" }, { n: "ways" }]);
export function PartChoiceVisual_items(self) {
let derive = (($0) => rt.text(("" + $0 + (" ableiten")), ("" + ("Differentiate ") + $0)));
return [PartChoiceVisual_Item("x\\,e^x", [PartChoiceVisual_Way(derive("x"), "x", "1", "e^x", "e^x", "-\\int 1 \\cdot e^x\\,dx", SeqStatus_Mood.good, rt.text("Leichter. Das x ist verschwunden, das neue Integral kennst du auswendig.", "Easier. The x has disappeared, and you know the new integral by heart.")), PartChoiceVisual_Way(derive("eˣ"), "e^x", "e^x", "x", "\\frac{x^2}{2}", "-\\int \\frac{x^2}{2}\\,e^x\\,dx", SeqStatus_Mood.bad, rt.text("Schwerer. Aus x ist x²/2 geworden, der Grad ist gestiegen.", "Harder. x has become x²/2, so the degree went up."))]), PartChoiceVisual_Item("x \\cos x", [PartChoiceVisual_Way(derive("x"), "x", "1", "\\cos x", "\\sin x", "-\\int 1 \\cdot \\sin x\\,dx", SeqStatus_Mood.good, rt.text("Leichter. Aus dem Kosinus wird nur ein Sinus, und das x ist weg.", "Easier. The cosine merely becomes a sine, and the x is gone.")), PartChoiceVisual_Way(derive("cos x"), "\\cos x", "-\\sin x", "x", "\\frac{x^2}{2}", "+\\int \\frac{x^2}{2} \\sin x\\,dx", SeqStatus_Mood.bad, rt.text("Schwerer. Der Sinus bringt nichts, und die Potenz ist gewachsen.", "Harder. The sine gains nothing, and the power has grown."))]), PartChoiceVisual_Item("x \\ln x", [PartChoiceVisual_Way(derive("x"), "x", "1", "\\ln x", "x \\ln x - x", "-\\int (x \\ln x - x)\\,dx", SeqStatus_Mood.bad, rt.text("Schwerer. Du brauchst erst eine Stammfunktion von ln x, und dann steht x ln x wieder da.", "Harder. You first need an antiderivative of ln x, and then x ln x shows up again.")), PartChoiceVisual_Way(derive("ln x"), "\\ln x", "\\frac{1}{x}", "x", "\\frac{x^2}{2}", "-\\int \\frac{x}{2}\\,dx", SeqStatus_Mood.good, rt.text("Leichter. Der Logarithmus ist weg, und 1/x kürzt sich mit x²/2 zu x/2.", "Easier. The logarithm is gone, and 1/x cancels with x²/2 to give x/2."))]), PartChoiceVisual_Item("e^x \\sin x", [PartChoiceVisual_Way(derive("eˣ"), "e^x", "e^x", "\\sin x", "-\\cos x", "+\\int e^x \\cos x\\,dx", SeqStatus_Mood.neutral, rt.text("Gleich schwer. Statt sin x steht cos x da. Wie es weitergeht, kommt in Kapitel 4.", "Just as hard. cos x has replaced sin x. How to go on follows in chapter 4.")), PartChoiceVisual_Way(derive("sin x"), "\\sin x", "\\cos x", "e^x", "e^x", "-\\int e^x \\cos x\\,dx", SeqStatus_Mood.neutral, rt.text("Gleich schwer, auch auf diesem Weg. Hier hilft erst eine zweite Runde.", "Just as hard this way, too. Only a second round will help here."))])];
}
export function PartChoiceVisual_body(self) {
let item = rt.seq.at(PartChoiceVisual_items(self), self.choice);
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(PartChoiceVisual_items(self), (($0) => (("\\(" + $0.title) + "\\)"))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.pick = (-1);
}) }));
let $__builder1$2 = rt.v.flex(rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Gesucht", "Wanted")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.fixed(rt.v.math((("\\(\\int " + item.title) + "\\,dx\\)"), 21)), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1);
})), undefined, undefined, Infinity);
let $__builder2 = rt.v.flex(SeqChips(rt.seq.map(item.ways, (() => { let $kp$ = (($k1) => $k1.button); return (($0$3) => rt.kp($kp$, $0$3)); })()), rt.binding(self, "pick")), undefined, undefined, Infinity);
let $__builder3;
if ((self.pick >= 0)) {
let way = rt.seq.at(item.ways, self.pick);
let $__builder4 = rt.v.fixed(rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = PartChoiceVisual_column(self, rt.text("ableiten", "differentiate"), ("u = " + way.u), ("u' = " + way.du));
let $__builder1$3 = PartChoiceVisual_column(self, rt.text("integrieren", "integrate"), ("v' = " + way.dv), ("v = " + way.v));
return rt.v.block($__builder0$3, $__builder1$3);
})), false, true);
let $__builder5 = PartFormulaRow(rt.text("Neues Integral", "New integral"), way.rest, (rt.eq(way.mood, SeqStatus_Mood.good) ? SeqColor_good() : (rt.eq(way.mood, SeqStatus_Mood.bad) ? SeqColor_bad() : rt.color.ink)));
let $__builder6 = SeqStatus(way.mood, way.text);
let $__builder7 = rt.v.block($__builder4, $__builder5, $__builder6);
$__builder3 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Welchen Faktor würdest du ableiten? Entscheide dich, bevor du tippst.", "Which factor would you differentiate? Decide before you tap."));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "success", ((self.pick >= 0) && rt.eq(rt.seq.at(item.ways, self.pick).mood, SeqStatus_Mood.good)), ((_u, now) => now));
return $__builder0$4;
}
export function PartChoiceVisual_column(self, title, first, second) {
return rt.v.background(rt.v.padAll(rt.v.flex(rt.v.vstack(0, 6, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(12, "bold")), rt.color.secondary);
let $__builder1 = rt.v.flex(rt.v.color(rt.v.fixed(rt.v.math((("\\(" + first) + "\\)"), 17)), rt.color.ink), undefined, undefined, undefined, 34, undefined, undefined, rt.al.leading);
let $__builder2 = rt.v.flex(rt.v.color(rt.v.fixed(rt.v.math((("\\(" + second) + "\\)"), 17)), rt.color.ink), undefined, undefined, undefined, 34, undefined, undefined, rt.al.leading);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), undefined, undefined, Infinity, undefined, undefined, Infinity, rt.al.topLeading), 12), rt.v.fill(rt.v.rounded(14), rt.color.headerTint));
}
export const PartTableVisual = rt.struct("PartTableVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "round", w: 'State', d: () => 0 }], { body: (self) => PartTableVisual_body(self) });
export const PartTableVisual_Scheme = rt.struct("PartTableVisual_Scheme", 'plain', [{ n: "title" }, { n: "left" }, { n: "right" }, { n: "terms" }, { n: "rest" }, { n: "tail", d: () => "" }]);
export function PartTableVisual_schemes(self) {
return [PartTableVisual_Scheme("x^2 e^x", ["x^2", "2x", "2", "0"], ["e^x", "e^x", "e^x", "e^x"], ["x^2 e^x", "-\\,2x\\,e^x", "+\\,2e^x"], ["\\int x^2 e^x\\,dx", "-\\int 2x\\,e^x\\,dx", "+\\int 2e^x\\,dx", "0"]), PartTableVisual_Scheme("x^3 e^{2x}", ["x^3", "3x^2", "6x", "6", "0"], ["e^{2x}", "\\frac{1}{2}e^{2x}", "\\frac{1}{4}e^{2x}", "\\frac{1}{8}e^{2x}", "\\frac{1}{16}e^{2x}"], ["\\frac{1}{2}x^3 e^{2x}", "-\\,\\frac{3}{4}x^2 e^{2x}", "+\\,\\frac{3}{4}x\\,e^{2x}", "-\\,\\frac{3}{8}e^{2x}"], ["\\int x^3 e^{2x}\\,dx", "-\\int \\frac{3}{2}x^2 e^{2x}\\,dx", "+\\int \\frac{3}{2}x\\,e^{2x}\\,dx", "-\\int \\frac{3}{4}e^{2x}\\,dx", "0"]), PartTableVisual_Scheme("x \\ln x", ["\\ln x", "\\frac{1}{x}"], ["x", "\\frac{x^2}{2}"], ["\\frac{x^2}{2}\\ln x"], ["\\int x \\ln x\\,dx", "-\\int \\frac{x}{2}\\,dx"], "-\\,\\frac{x^2}{4}")];
}
export const PartTableVisual_rowHeight = rt.lazy(() => 52);
export function PartTableVisual_body(self) {
let scheme = rt.seq.at(PartTableVisual_schemes(self), self.choice);
let last = (rt.seq.count(scheme.left) - 1);
let done = (self.round === last);
let $__builder0$9 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(PartTableVisual_schemes(self), (($0) => (("\\(\\int " + $0.title) + "\\,dx\\)"))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.round = 0;
}) }));
let $__builder1$4 = rt.v.background(rt.v.vstack(undefined, 0, (() => {
let $__builder0$3 = rt.v.pad(rt.v.color(rt.v.font(rt.v.hstack(undefined, 0, (() => {
let $__builder0$2 = rt.v.frame(rt.color.clear, 34, 1);
let $__builder1 = rt.v.flex(rt.v.text(rt.text("ableiten", "differentiate")), undefined, undefined, Infinity);
let $__builder2 = rt.v.flex(rt.v.text(rt.text("integrieren", "integrate")), undefined, undefined, Infinity);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
})), rt.appFont(13, "bold")), rt.color.secondary), "vertical", 8);
let $__builder1$3 = rt.v.pad(rt.v.backgroundOf(rt.v.vstack(undefined, 0, (() => {
let $__builder0$6 = rt.v.each(new rt.Range(0, self.round, true), (($k1) => $k1), ((row) => {
let $__builder0$5 = rt.v.frame(rt.v.hstack(undefined, 0, (() => {
let $__builder0$4 = rt.v.frame(rt.v.color(rt.v.font(rt.v.label((((row % 2) === 0) ? "+" : "−")), rt.appFont(18, "bold")), (((row % 2) === 0) ? rt.color.accentText : SeqColor_bad())), 34);
let $__builder1$2 = PartTableVisual_cell(self, rt.seq.at(scheme.left, row), (row === self.round));
let $__builder2$2 = PartTableVisual_cell(self, rt.seq.at(scheme.right, row), (row === self.round));
return rt.v.block($__builder0$4, $__builder1$2, $__builder2$2);
})), undefined, PartTableVisual_rowHeight());
return $__builder0$5;
}));
return $__builder0$6;
})), undefined, (() => {
let $__builder0$7 = rt.v.canvas(undefined, undefined, undefined, ((context, size) => {
let column = ((size.width - 34) / 2);
$L2: for (const row$2 of rt.iter(new rt.Range(0, self.round, false))) {

let a = rt.point(((34 + (column * 0.5)) + 34), (((row$2 + 0.5) * PartTableVisual_rowHeight()) + 5));
let b = rt.point(((34 + (column * 1.5)) - 44), (((row$2 + 1.5) * PartTableVisual_rowHeight()) - 5));
Ctx_seqLine(context.v, a, b, SeqColor_good(), 2.5);
Ctx_seqDot(context.v, b, SeqColor_good(), 3.5);
}
}));
return $__builder0$7;
})), "bottom", 6);
return rt.v.block($__builder0$3, $__builder1$3);
})), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$3 = null;
if ((self.round > 0)) {
let $__builder3 = PartFormulaRow((done ? rt.text("Ergebnis", "Result") : rt.text("Fertig, aus den schrägen Linien", "Finished, from the slanted lines")), (rt.seq.joined(rt.seq.at(scheme.terms, new rt.Range(0, self.round, false)), "\\)  \\(") + (done ? (((scheme.tail === "") ? "" : ("\\)  \\(" + scheme.tail)) + "\\)  \\(+\\,C") : "")), SeqColor_good());
let $__builder4 = $__builder3;
$__builder2$3 = rt.v.maybe($__builder4);
} else {
$__builder2$3 = rt.v.maybe(null);
}
let $__builder5 = PartFormulaRow(((done && (!(scheme.tail === ""))) ? rt.text("Letzte Zeile, schon mit eingerechnet", "Last row, already included") : rt.text("Noch offen, waagerecht in der letzten Zeile", "Still open, across the last row")), rt.seq.at(scheme.rest, self.round));
let $__builder6 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$8 = SeqButton(rt.text("Nächste Zeile", "Next row"), "arrow.down", (!done), (() => self.round = Math.min((self.round + 1), last)));
let $__builder1$5 = null;
if ((self.round > 0)) {
let $__builder2$4 = SeqResetButton((() => self.round = 0));
let $__builder3$2 = $__builder2$4;
$__builder1$5 = rt.v.maybe($__builder3$2);
} else {
$__builder1$5 = rt.v.maybe(null);
}
return rt.v.block($__builder0$8, $__builder1$5);
}));
let $__builder7 = PartTableVisual_status(self, scheme, done);
return rt.v.block($__builder0, $__builder1$4, $__builder2$3, $__builder5, $__builder6, $__builder7);
})), "success", done, ((_u, now) => now)), "selection", self.round);
return $__builder0$9;
}
export function PartTableVisual_cell(self, formula, isOpen) {
return rt.v.flex(rt.v.background(rt.v.pad(rt.v.pad(rt.v.color(rt.v.fixed(rt.v.math((("\\(" + formula) + "\\)"), 18, isOpen)), rt.color.ink), "horizontal", 10), "vertical", 3), rt.v.fill(rt.v.rounded(8), (isOpen ? rt.alpha(SeqColor_marker(), 0.35) : rt.color.clear))), undefined, undefined, Infinity);
}
export function PartTableVisual_status(self, scheme, done) {
if ((self.round === 0)) {
return SeqStatus(SeqStatus_Mood.neutral, ((self.choice === 2) ? rt.text("Der Logarithmus wird abgeleitet, also steht er links. Wird diese Spalte je 0?", "The logarithm gets differentiated, so it goes on the left. Will this column ever become 0?") : rt.text("Noch ist nichts gerechnet. Wie viele Zeilen brauchst du, bis nichts mehr offen ist?", "Nothing has been computed yet. How many rows do you need until nothing is left open?")));
}
if ((!done)) {
return SeqStatus(SeqStatus_Mood.neutral, ((self.round === 1) ? rt.text("Eine Runde fertig, ein Integral bleibt. Links ist der Grad um 1 gesunken.", "One round is finished, one integral remains. On the left the degree has dropped by 1.") : rt.text(("" + rt.int(self.round) + (" Runden fertig, ein Integral bleibt. Links ist der Grad wieder um 1 gesunken.")), ("" + rt.int(self.round) + (" rounds are finished, one integral remains. On the left the degree has dropped by 1 again.")))));
}
return SeqStatus(SeqStatus_Mood.good, ((self.choice === 2) ? rt.text("Links steht keine 0, und sie kommt auch nie. Aber x/2 kannst du sofort integrieren. Also hörst du hier auf.", "There is no 0 on the left, and there never will be. But you can integrate x/2 at once. So you stop here.") : rt.text("Links steht 0, also ist das Restintegral 0. Die schrägen Produkte sind das ganze Ergebnis.", "The left column has reached 0, so the remaining integral is 0. The slanted products are the whole result.")));
}
export const PartLoopVisual = rt.struct("PartLoopVisual", 'view', [{ n: "first", w: 'State', d: () => 1 }, { n: "second", w: 'State', d: () => (-1) }], { body: (self) => PartLoopVisual_body(self) });
export function PartLoopVisual_body(self) {
let start = ((self.first === 0) ? "-e^x \\cos x" : "e^x \\sin x");
let sign = ((self.first === 0) ? "+" : "-");
let inner = ((self.second === 0) ? "e^x \\sin x - I" : "e^x \\cos x + I");
let together = ((self.first === 0) ? ((self.second === 0) ? "-e^x \\cos x + e^x \\sin x - I" : "-e^x \\cos x + e^x \\cos x + I") : ((self.second === 0) ? "e^x \\sin x - e^x \\sin x + I" : "e^x \\sin x - e^x \\cos x - I"));
let works = (self.first === self.second);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = PartLoopVisual_row(self, rt.text("Runde 1", "Round 1"), [rt.text("eˣ ableiten", "Differentiate eˣ"), rt.text("sin x ableiten", "Differentiate sin x")], ({ get: (() => self.first), set: (($0) => {
self.first = $0;
self.second = (-1);
}) }));
let $__builder1 = PartFormulaRow(rt.text("Nach Runde 1", "After round 1"), ("" + ("I = ") + start + (" ") + sign + (" \\int e^x \\cos x\\,dx")));
let $__builder2 = PartLoopVisual_row(self, rt.text("Runde 2", "Round 2"), [rt.text("eˣ ableiten", "Differentiate eˣ"), rt.text("cos x ableiten", "Differentiate cos x")], rt.binding(self, "second"));
let $__builder3;
if ((self.second >= 0)) {
let $__builder4 = PartFormulaRow(rt.text("Das neue Integral", "The new integral"), ("" + ("\\int e^x \\cos x\\,dx = ") + inner));
let $__builder5 = PartFormulaRow(rt.text("Eingesetzt", "Put together"), ("" + ("I = ") + together), (works ? SeqColor_good() : SeqColor_bad()));
let $__builder6 = SeqStatus((works ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (works ? rt.text("Rechts steht −I. Addiere I auf beiden Seiten, dann steht links 2I. Das kannst du auflösen.", "There is −I on the right. Add I on both sides, and the left becomes 2I. You can solve that.") : rt.text("Alles hebt sich weg, übrig bleibt I = I. Runde 2 hat Runde 1 rückgängig gemacht.", "Everything cancels, leaving I = I. Round 2 has undone round 1.")));
let $__builder7 = rt.v.block($__builder4, $__builder5, $__builder6);
$__builder3 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Welchen Faktor leitest du in Runde 2 ab? Überlege erst, dann tippe.", "Which factor do you differentiate in round 2? Think first, then tap."));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", ((self.second >= 0) && works), ((_u, now) => now));
return $__builder0$2;
}
export function PartLoopVisual_row(self, title, titles, selection) {
return rt.v.vstack(0, 7, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "bold")), rt.color.secondary);
let $__builder1 = SeqChips(titles, selection);
return rt.v.block($__builder0, $__builder1);
}));
}
export const PartSinesVisual = rt.struct("PartSinesVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }], { body: (self) => PartSinesVisual_body(self) });
export const PartSinesVisual_results = rt.lazy(() => ["\\frac{\\pi}{2}", "1", "\\frac{\\pi}{4}", "\\frac{2}{3}", "\\frac{3\\pi}{16}", "\\frac{8}{15}", "\\frac{5\\pi}{32}", "\\frac{16}{35}", "\\frac{35\\pi}{256}"]);
export function PartSinesVisual_area(self, n) {
return ((n === 0) ? (Math.PI / 2) : ((n === 1) ? 1 : (((n - 1) / n) * PartSinesVisual_area(self, (n - 2)))));
}
export function PartSinesVisual_chain(self, n) {
if (!((n >= 2))) {
return (("" + "S_" + rt.int(n) + (" = ")) + rt.seq.at(PartSinesVisual_results(), n));
}
let factors = rt.seq.map(rt.seq.stride(n, 2, (-2), true), (($0) => ("" + ("\\frac{") + rt.int(($0 - 1)) + ("}{") + rt.int($0) + ("}"))));
return (((("" + "S_" + rt.int(n) + (" = ")) + rt.seq.joined(rt.seq.concat(factors, [(((n % 2) === 0) ? "\\frac{\\pi}{2}" : "1")]), " \\cdot ")) + " = ") + rt.seq.at(PartSinesVisual_results(), n));
}
export function PartSinesVisual_body(self) {
let n = Math.trunc(self.position);
let isEven = ((n % 2) === 0);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(210, rt.text(("" + ("Fläche unter Sinus hoch ") + rt.int(n) + (" von 0 bis Pi Halbe, Wert ") + rt.seqNumber(PartSinesVisual_area(self, n), 3)), ("" + ("Area under sine to the ") + rt.int(n) + (" from 0 to pi over 2, value ") + rt.seqNumber(PartSinesVisual_area(self, n), 3))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1.65, true), new rt.Range(0, 1.15, true), size);
Ctx_seqAxes(context, scale, [], [0, 0.5, 1], 1);
$L2: for (const $i1 of rt.iter([[0, "0"], [(Math.PI / 4), "π/4"], [(Math.PI / 2), "π/2"]])) {
if (!(true)) continue; let value = $i1[0]; let text = $i1[1];
Ctx_seqLabel(context, text, rt.point(SeqScale_x_2(scale, value), (size.height - 9)));
}
let xs = partSteps(0, (Math.PI / 2));
let curve = ((k) => rt.seq.map(xs, (($0) => SeqScale_point(scale, $0, ((k === 0) ? 1 : Math.pow(Math.sin($0), k))))));
Ctx_partArea(context, rt.seq.concat(rt.seq.concat([SeqScale_point(scale, 0, 0)], curve(n)), [SeqScale_point(scale, (Math.PI / 2), 0)]), SeqColor_point());
if ((n >= 2)) {
Ctx_partCurve(context, curve((n - 2)), rt.color.tertiary, 2, true);
}
Ctx_partCurve(context, curve(n), SeqColor_point(), 3.5);
}));
let $__builder1 = PartFormulaRow(rt.text("Fläche, Schritt für Schritt nach unten", "Area, stepping down"), PartSinesVisual_chain(self, n), (isEven ? SeqColor_point() : SeqColor_good()));
let $__builder2 = PartReadout(SeqColor_point(), rt.text("Fläche", "Area"), ("≈ " + rt.seqNumber(PartSinesVisual_area(self, n), 3, true)), true);
let $__builder3 = SeqSlider(rt.text("Exponent n", "Exponent n"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "position"), new rt.Range(0, 8, true));
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, ((n < 2) ? ((n === 0) ? rt.text("Startwert für gerade n: ein Rechteck mit Breite π/2 und Höhe 1.", "Starting value for even n: a rectangle of width π/2 and height 1.") : rt.text("Startwert für ungerade n: Die Fläche unter dem Sinusbogen ist genau 1.", "Starting value for odd n: the area under the sine arc is exactly 1.")) : (isEven ? rt.text("Gerades n: Die Zweierschritte enden bei S₀ = π/2, also steht π im Ergebnis. Gestrichelt ist die Kurve zwei Stufen tiefer.", "Even n: the steps of two end at S₀ = π/2, so π appears in the result. The dashed curve is two steps down.") : rt.text("Ungerades n: Die Zweierschritte enden bei S₁ = 1, also bleibt ein Bruch ohne π. Gestrichelt ist die Kurve zwei Stufen tiefer.", "Odd n: the steps of two end at S₁ = 1, so a fraction without π remains. The dashed curve is two steps down."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.position);
return $__builder0$2;
}
