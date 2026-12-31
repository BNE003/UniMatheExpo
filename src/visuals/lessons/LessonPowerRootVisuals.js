// Erzeugt mit `npm run port-visuals` aus LessonPowerRootVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function pwrSup(value) {
let digits = rt.dict([["0", "⁰"], ["1", "¹"], ["2", "²"], ["3", "³"], ["4", "⁴"], ["5", "⁵"], ["6", "⁶"], ["7", "⁷"], ["8", "⁸"], ["9", "⁹"], ["-", "⁻"]]);
return rt.seq.joined(rt.seq.map(rt.int(value), (($0) => (rt.dictGet(digits, $0) ?? ""))));
}
export const PwrReadout = rt.struct("PwrReadout", 'view', [{ n: "title" }, { n: "value" }], { body: (self) => PwrReadout_body(self) });
export function PwrReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(23, "display")), rt.color.ink), 1), 0.6);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const PwrFoldVisual = rt.struct("PwrFoldVisual", 'view', [{ n: "guess", w: 'State', d: () => (-1) }, { n: "folds", w: 'State', d: () => 0 }], { body: (self) => PwrFoldVisual_body(self) });
export const PwrFoldVisual_maxFolds = rt.lazy(() => 10);
export function PwrFoldVisual_body(self) {
let n = Math.min(Math.max(self.folds, 0), PwrFoldVisual_maxFolds());
let layers = (1 << n);
let height = (layers * 0.1);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Deine Schätzung bis zum Mond:", "Your guess for reaching the Moon:")), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips([rt.text("rund 40-mal", "about 40"), rt.text("rund 4000-mal", "about 4000"), rt.text("über 4 Millionen", "over 4 million")], rt.binding(self, "guess"));
let $__builder2 = SeqPlot(190, rt.text(("" + ("Säulen für die Dicke des Stapels nach 0 bis ") + rt.int(n) + (" Faltungen")), ("" + ("Bars for the height of the stack after 0 to ") + rt.int(n) + (" folds"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.6), 10.6, true), new rt.Range(0, 112, true), size);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(0, PwrFoldVisual_maxFolds(), true))], [0, 50, 100], 0);
Ctx_seqLabel(context, "mm", rt.point((scale.left + 6), (SeqScale_y_2(scale, 100) + 10)), rt.unit.leading);
let width = ((SeqScale_x_2(scale, 1) - SeqScale_x_2(scale, 0)) * 0.66);
$L1: for (const k of rt.iter(new rt.Range(0, n, true))) {

let top = Math.min(SeqScale_y_2(scale, ((1 << k) * 0.1)), (SeqScale_y_2(scale, 0) - 1.5));
let bar = rt.rect((SeqScale_x_2(scale, k) - (width / 2)), top, width, (SeqScale_y_2(scale, 0) - top));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), bar, Math.min(4, (bar.height / 2))), ((k === n) ? SeqColor_point() : rt.alpha(SeqColor_point(), 0.4)));
}
}));
let $__builder3 = PwrReadout(rt.text(("" + rt.int(n) + ("-mal gefaltet")), ("" + ("Folded ") + rt.int(n) + (" times"))), (((rt.text(((layers === 1) ? "1 Lage" : ("" + rt.int(layers) + (" Lagen"))), ((layers === 1) ? "1 layer" : ("" + rt.int(layers) + (" layers")))) + " · ") + rt.seqNumber(height, 1)) + " mm"));
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Falten", "Fold"), "doc.fill", (n < PwrFoldVisual_maxFolds()), (() => self.folds = Math.min((self.folds + 1), PwrFoldVisual_maxFolds())));
let $__builder1$2 = null;
if ((n > 0)) {
let $__builder2$2 = SeqResetButton((() => self.folds = 0));
let $__builder3$2 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3$2);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, PwrFoldVisual_status(self, n));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "light", self.folds);
return $__builder0$3;
}
export function PwrFoldVisual_status(self, n) {
if ((n === 0)) {
return ((self.guess < 0) ? rt.text("Tippe auf eine Schätzung und falte dann.", "Pick a guess, then start folding.") : rt.text("Merk dir deine Schätzung. Jetzt falte ein paar Mal.", "Remember your guess. Now fold a few times."));
}
if ((n < 7)) {
return rt.text("Jedes Falten verdoppelt die Zahl der Lagen. Noch sieht man kaum etwas.", "Every fold doubles the number of layers. There is not much to see yet.");
}
if ((n === 7)) {
return rt.text("128 Lagen. Mit den Händen ist hier ungefähr Schluss. In Gedanken geht es weiter.", "128 layers. This is roughly where your hands give up. In your mind you can go on.");
}
if ((n < PwrFoldVisual_maxFolds())) {
return rt.text("Jetzt wird es steil. Jede Säule ist doppelt so hoch wie die davor.", "Now it gets steep. Every bar is twice as high as the one before.");
}
return rt.text("Gut 10 cm. Das letzte Falten brachte 512 neue Lagen, so viele, wie vorher insgesamt da waren.", "A little over 10 cm. The last fold added 512 layers, as many as there were in total before.");
}
export const PwrCountVisual = rt.struct("PwrCountVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "m", w: 'State', d: () => 3.0 }, { n: "n", w: 'State', d: () => 2.0 }, { n: "counted", w: 'State', d: () => false }], { body: (self) => PwrCountVisual_body(self) });
export function PwrCountVisual_body(self) {
let kind = self.mode; let top = Math.trunc(self.m); let low = Math.trunc(self.n); let open = self.counted;
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(a^m \\cdot a^n\\)", "\\(\\frac{a^m}{a^n}\\)", "\\((a^m)^n\\)"], ({ get: (() => self.mode), set: (($0) => {
self.mode = $0;
self.counted = false;
}) }));
let $__builder1$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.spacer();
let $__builder1 = rt.v.color(rt.v.fixed(rt.v.math(PwrCountVisual_formula(self, kind, top, low, open), 22, true)), rt.color.ink);
let $__builder2 = rt.v.spacer();
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqPlot(172, rt.text(("" + ("Kacheln für die Faktoren, m gleich ") + rt.int(top) + (", n gleich ") + rt.int(low)), ("" + ("Tiles for the factors, m equals ") + rt.int(top) + (", n equals ") + rt.int(low))), ((context, size) => PwrCountVisual_draw(self, context, size, kind, top, low, open)));
let $__builder3 = SeqSlider("m", ("" + ("m = ") + rt.int(top)), ({ get: (() => self.m), set: (($0$2) => {
self.m = $0$2;
self.counted = false;
}) }), new rt.Range(1, 5, true));
let $__builder4 = SeqSlider("n", ("" + ("n = ") + rt.int(low)), ({ get: (() => self.n), set: (($0$3) => {
self.n = $0$3;
self.counted = false;
}) }), new rt.Range(1, 4, true));
let $__builder5 = SeqButton(rt.text("Nachzählen", "Count"), "number", (!open), (() => self.counted = true));
let $__builder6 = SeqStatus((open ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (open ? PwrCountVisual_answer(self, kind, top, low) : rt.text("Welcher Exponent kommt heraus? Überlege zuerst, dann zähle nach.", "Which exponent will you get? Think first, then count.")));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "success", self.counted, ((_u, now) => now));
return $__builder0$3;
}
export function PwrCountVisual_result(self, kind, m, n) {
return ((kind === 0) ? (m + n) : ((kind === 1) ? (m - n) : (m * n)));
}
export function PwrCountVisual_formula(self, kind, m, n, open) {
let left = ((kind === 0) ? ("" + ("a^{") + rt.int(m) + ("} \\cdot a^{") + rt.int(n) + ("}")) : ((kind === 1) ? ("" + ("\\frac{a^{") + rt.int(m) + ("}}{a^{") + rt.int(n) + ("}}")) : ("" + "(a^{" + rt.int(m) + ("})^{") + rt.int(n) + ("}"))));
if (!(open)) {
return ("" + ("\\(") + left + (" = \\; ?\\)"));
}
let r = PwrCountVisual_result(self, kind, m, n);
let right = ((r > 0) ? ("" + ("a^{") + rt.int(r) + ("}")) : ((r === 0) ? "1" : ((r === (-1)) ? "\\frac{1}{a}" : ("" + ("\\frac{1}{a^{") + rt.int((-r)) + ("}}")))));
return ("" + ("\\(") + left + (" = ") + right + ("\\)"));
}
export function PwrCountVisual_answer(self, kind, m, n) {
let r = PwrCountVisual_result(self, kind, m, n);
$W2: { const $s1 = kind;
if (rt.eq(0, $s1)) {
return rt.text(("" + ("Alle Faktoren liegen nebeneinander, ") + rt.int(m) + (" in Blau und ") + rt.int(n) + (" in Grün. ") + rt.int(m) + (" + ") + rt.int(n) + (" = ") + rt.int(r) + (", also a") + pwrSup(r) + "."), ("" + ("All factors lie side by side, ") + rt.int(m) + (" in blue and ") + rt.int(n) + (" in green. ") + rt.int(m) + (" + ") + rt.int(n) + (" = ") + rt.int(r) + (", so a") + pwrSup(r) + "."));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text(("" + ("Jeder Faktor unten kürzt einen oben weg. Oben bleiben ") + rt.int(m) + (" − ") + rt.int(n) + (" = ") + rt.int(r) + (", also a") + pwrSup(r) + "."), ("" + ("Each factor below cancels one above. ") + rt.int(m) + (" − ") + rt.int(n) + (" = ") + rt.int(r) + (" remain on top, so a") + pwrSup(r) + "."));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Alles kürzt sich weg. Es bleibt 1. Was das für a⁰ bedeutet, kommt in Kapitel 3.", "Everything cancels. What remains is 1. Chapter 3 tells you what that means for a⁰.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text(("" + ("Oben ist alles weggekürzt, dort bleibt eine 1. Unten ") + (((-r) === 1) ? "bleibt noch 1 Faktor" : ("" + ("bleiben noch ") + rt.int((-r)) + (" Faktoren"))) + (". Mehr dazu in Kapitel 3.")), ("" + ("Everything on top is cancelled, a 1 remains there. Below, ") + (((-r) === 1) ? "1 factor is" : ("" + rt.int((-r)) + (" factors are"))) + (" left. More in chapter 3.")));
break $W2; }
{
return rt.text(((n === 1) ? ("" + ("Eine einzige Reihe mit ") + rt.int(m) + (" Faktoren, also a") + pwrSup(r) + ".") : ("" + rt.int(n) + (" Reihen mit je ") + rt.int(m) + (" ") + ((m === 1) ? "Faktor" : "Faktoren") + (". ") + rt.int(m) + (" · ") + rt.int(n) + (" = ") + rt.int(r) + (", also a") + pwrSup(r) + ".")), ((n === 1) ? ("" + ("A single row of ") + rt.int(m) + (" factors, so a") + pwrSup(r) + ".") : ("" + rt.int(n) + (" rows of ") + rt.int(m) + (" each. ") + rt.int(m) + (" · ") + rt.int(n) + (" = ") + rt.int(r) + (", so a") + pwrSup(r) + ".")));
break $W2; }
}
}
export function PwrCountVisual_draw(self, context, size, kind, m, n, open) {
let side = 28; let step = 33;
function row(count, y, struck = 0, color) {
let left = ((((size.width - (count * step)) + step) - side) / 2);
$L1: for (const k of rt.iter(new rt.Range(0, Math.max(count, 0), false))) {

let rect = rt.rect((left + (k * step)), (y - (side / 2)), side, side);
let gone = (open && (k < struck));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, 7), (gone ? rt.alpha(rt.color.tertiary, 0.25) : color(k)));
Ctx_seqLabel(context, "a", rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, (gone ? rt.color.secondary : rt.color.white), 15, true);
if (gone) {
Ctx_seqLine(context, rt.point((rect.x + 3), (((r) => r.y + r.height)(rect) - 3)), rt.point((((r) => r.x + r.width)(rect) - 3), (rect.y + 3)), SeqColor_bad(), 2.5);
}
}
}
let middle = (size.height / 2);
$W3: { const $s2 = kind;
if (rt.eq(0, $s2)) {
row((m + n), middle, undefined, (($0) => (($0 < m) ? SeqColor_point() : SeqColor_good())));
break $W3; }
if (rt.eq(1, $s2)) {
let pairs = Math.min(m, n);
row(m, (middle - 26), pairs, ((_u) => SeqColor_point()));
row(n, (middle + 26), pairs, ((_u$2) => SeqColor_good()));
let half = (((Math.max(m, n) * step) / 2) + 6);
Ctx_seqLine(context, rt.point(((size.width / 2) - half), middle), rt.point(((size.width / 2) + half), middle), rt.color.ink, 2);
break $W3; }
{
$L4: for (const r of rt.iter(new rt.Range(0, Math.max(n, 0), false))) {

row(m, (middle + ((r - ((n - 1) / 2)) * 36)), undefined, ((_u$3) => (((r % 2) === 0) ? SeqColor_point() : SeqColor_good())));
}
break $W3; }
}
}
export const PwrLadderVisual = rt.struct("PwrLadderVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "lowest", w: 'State', d: () => 3 }], { body: (self) => PwrLadderVisual_body(self) });
export const PwrLadderVisual_bases = rt.lazy(() => [2, 3, 10]);
export function PwrLadderVisual_whole(self, base, n) {
return rt.seq.reduce(new rt.Range(0, Math.max(n, 0), false), 1, ((value, _u) => (value * base)));
}
export function PwrLadderVisual_body(self) {
let base = rt.seq.at(PwrLadderVisual_bases(), Math.min(Math.max(self.choice, 0), (rt.seq.count(PwrLadderVisual_bases()) - 1)));
let low = Math.min(Math.max(self.lowest, (-4)), 3);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Basis 2", "Base 2"), rt.text("Basis 3", "Base 3"), rt.text("Basis 10", "Base 10")], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.lowest = 3;
}) }));
let $__builder1 = SeqPlot(262, rt.text(("" + ("Treppe der Potenzen von ") + rt.int(base) + (", aufgedeckt bis Exponent ") + rt.int(low)), ("" + ("Ladder of the powers of ") + rt.int(base) + (", revealed down to exponent ") + rt.int(low))), ((context, size) => {
let step = ((size.height - 16) / 9);
$L1: for (const row of rt.iter(new rt.Range(0, 9, false))) {

let n = (4 - row);
let y = (8 + (step * (row + 0.5)));
let known = (n >= low);
if ((n === low)) {
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect(10, ((y - (step / 2)) + 1), (size.width - 20), (step - 2)), 8), rt.alpha(SeqColor_marker(), 0.35));
}
Ctx_seqLabel(context, ("" + rt.int(base) + pwrSup(n)), rt.point(62, y), rt.unit.trailing, (known ? rt.color.ink : rt.color.tertiary), 16, true);
Ctx_seqLabel(context, "=", rt.point(78, y), undefined, rt.color.secondary, 15);
let text = ((!known) ? "?" : ((n >= 0) ? ("" + rt.int(PwrLadderVisual_whole(self, base, n))) : ("" + ("1/") + rt.int(PwrLadderVisual_whole(self, base, (-n))))));
Ctx_seqLabel(context, text, rt.point(94, y), rt.unit.leading, ((!known) ? rt.color.tertiary : ((n === 0) ? SeqColor_good() : SeqColor_point())), 16, true);
if ((known && (n < 4))) {
Ctx_seqLabel(context, ("" + ("↓ : ") + rt.int(base)), rt.point((size.width - 20), (y - (step / 2))), rt.unit.trailing, SeqColor_bad(), 13, true);
}
}
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Eine Stufe tiefer", "One step down"), "arrow.down", (low > (-4)), (() => self.lowest = Math.max((self.lowest - 1), (-4))));
let $__builder1$2 = null;
if ((low < 3)) {
let $__builder2 = SeqResetButton((() => self.lowest = 3));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3$2 = SeqStatus(((low === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), PwrLadderVisual_status(self, base, low));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2);
})), "selection", self.lowest);
return $__builder0$3;
}
export function PwrLadderVisual_status(self, base, n) {
if ((n > 1)) {
return rt.text(("" + ("Eine Stufe tiefer heißt: ein Faktor weniger, also geteilt durch ") + rt.int(base) + "."), ("" + ("One step down means one factor less, so divide by ") + rt.int(base) + "."));
}
if ((n === 1)) {
return rt.text(("" + ("Noch ein einziger Faktor ") + rt.int(base) + (". Teile noch einmal durch ") + rt.int(base) + (": Was muss auf der nächsten Stufe stehen?")), ("" + ("A single factor ") + rt.int(base) + (" is left. Divide by ") + rt.int(base) + (" once more: what must the next step be?")));
}
if ((n === 0)) {
return rt.text(("" + rt.int(base) + (" : ") + rt.int(base) + (" = 1. Damit das Muster weitergeht, muss ") + rt.int(base) + ("⁰ = 1 sein.")), ("" + rt.int(base) + (" ÷ ") + rt.int(base) + (" = 1. For the pattern to continue, ") + rt.int(base) + ("⁰ has to be 1.")));
}
let bottom = PwrLadderVisual_whole(self, base, (-n));
return rt.text(("" + rt.int(base) + pwrSup(n) + (" ist 1 geteilt durch ") + rt.int(bottom) + (". Das ist klein, aber positiv.")), ("" + rt.int(base) + pwrSup(n) + (" is 1 divided by ") + rt.int(bottom) + (". That is small, but positive.")));
}
export const PwrRootVisual = rt.struct("PwrRootVisual", 'view', [{ n: "x", w: 'State', d: () => 3.0 }], { body: (self) => PwrRootVisual_body(self) });
export function PwrRootVisual_body(self) {
let value = self.x; let back = Math.abs(self.x);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0 = PwrRootVisual_box(self, "x", rt.seqNumber(value, 1), SeqColor_marker(), rt.color.navy);
let $__builder1 = rt.v.color(rt.v.font(rt.v.icon("arrow.right"), rt.systemFont(13, "bold")), rt.color.secondary);
let $__builder2 = PwrRootVisual_box(self, rt.text("Quadrat", "Square"), rt.seqNumber((value * value), 2), SeqColor_point(), rt.color.white);
let $__builder3 = rt.v.color(rt.v.font(rt.v.icon("arrow.right"), rt.systemFont(13, "bold")), rt.color.secondary);
let $__builder4 = PwrRootVisual_box(self, rt.text("Wurzel", "Root"), rt.seqNumber(back, 1), SeqColor_good(), rt.color.white);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
let $__builder1$2 = SeqPlot(190, rt.text(("" + ("Zahlenstrahl mit x gleich ") + rt.seqNumber(value, 1) + (" und dem Ergebnis ") + rt.seqNumber(back, 1)), ("" + ("Number line with x equal to ") + rt.seqNumber(value, 1) + (" and the result ") + rt.seqNumber(back, 1))), ((context, size) => {
let unit = ((size.width - 40) / 11);
let zero = (size.width / 2); let base = (size.height - 28);
let side = (unit * back);
Ctx_seqLine(context, rt.point(10, base), rt.point((size.width - 10), base), rt.color.secondary, 1.5);
$L1: for (const k of rt.iter(new rt.Range((-5), 5, true))) {

let px = (zero + (unit * k));
Ctx_seqLine(context, rt.point(px, (base - 3)), rt.point(px, (base + 3)), rt.color.secondary, 1.5);
Ctx_seqLabel(context, rt.seqNumber(k, 0), rt.point(px, (base + 17)));
}
let blue = rt.rect(((value < 0) ? (zero - side) : zero), (base - side), side, side);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), blue), rt.alpha(SeqColor_point(), 0.22));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), blue), SeqColor_point(), 2);
if ((back >= 2)) {
Ctx_seqLabel(context, ("x² = " + rt.seqNumber((value * value), 2)), rt.point(((r) => r.x + r.width / 2)(blue), ((r) => r.y + r.height / 2)(blue)), undefined, SeqColor_point(), ((back >= 3) ? 14 : 11), true);
}
Ctx_seqLine(context, rt.point(zero, base), rt.point((zero + side), base), SeqColor_good(), 5);
Ctx_seqDot(context, rt.point((zero + (unit * value)), base), SeqColor_marker(), 7, true);
Ctx_seqDot(context, rt.point((zero + side), base), SeqColor_good(), 4.5);
}));
let $__builder2$2 = SeqSlider(rt.text("Deine Zahl x", "Your number x"), ("x = " + rt.seqNumber(value, 1)), rt.binding(self, "x"), new rt.Range((-5), 5, true), 0.5);
let $__builder3$2;
if ((value > 0)) {
let $__builder4$2 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Es kommt wieder ") + rt.seqNumber(value, 1) + (" heraus. Gilt das auch links von der Null?")), ("" + ("You get ") + rt.seqNumber(value, 1) + (" back. Does that also hold to the left of zero?"))));
let $__builder5 = $__builder4$2;
$__builder3$2 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((value < 0)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Aus ") + rt.seqNumber(value, 1) + (" wird ") + rt.seqNumber(back, 1) + (". Beim Quadrieren ging das Minus verloren. Die Wurzel liefert den Abstand zur Null.")), ("" + rt.seqNumber(value, 1) + (" turns into ") + rt.seqNumber(back, 1) + (". Squaring lost the minus sign. The root gives the distance to zero."))));
let $__builder7 = $__builder6;
$__builder3$2 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("0 zum Quadrat ist 0, und die Wurzel daraus ist wieder 0.", "0 squared is 0, and its root is 0 again."));
let $__builder9 = $__builder8;
$__builder3$2 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3$2);
})), "selection", self.x);
return $__builder0$3;
}
export function PwrRootVisual_box(self, title, value, fill, text) {
return rt.v.a11yChildren(rt.v.vstack(undefined, 4, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.background(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(value), rt.appFont(18, "bold"))), text), undefined, undefined, Infinity, 38), rt.v.fill(rt.v.rounded(10), fill));
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
export const PwrHalfVisual = rt.struct("PwrHalfVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "factor", w: 'State', d: () => 1.0 }], { body: (self) => PwrHalfVisual_body(self) });
export function PwrHalfVisual_body(self) {
let steps = ((self.choice === 0) ? 2 : 3);
let f = self.factor;
let values = rt.seq.map(new rt.Range(0, steps, true), (($0) => Math.pow(f, $0)));
let end = (rt.seq.last(values) ?? 1);
let hit = (Math.abs((end - 2)) < 0.02);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("2 halbe Schritte", "2 half steps"), rt.text("3 Drittelschritte", "3 third steps")], ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.factor = 1;
}) }));
let $__builder1 = SeqPlot(200, rt.text(("" + ("Säulen: Start 1, dann ") + rt.int(steps) + ("-mal mal ") + rt.seqNumber(f, 2) + (", am Ende ") + rt.seqNumber(end, 3)), ("" + ("Bars: start 1, then ") + rt.int(steps) + (" times the factor ") + rt.seqNumber(f, 2) + (", ending at ") + rt.seqNumber(end, 3))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.6), (rt.seq.count(values) - 0.4), true), new rt.Range(0, 3.4, true), size);
Ctx_seqAxes(context, scale, [], [0, 1, 2, 3], 0);
let width = 46;
$L1: for (const k of rt.iter(rt.seq.indices(values))) {

let shown = Math.min(rt.seq.at(values, k), 3.35);
let px = SeqScale_x_2(scale, k); let top = SeqScale_y_2(scale, shown);
let last = (k === (rt.seq.count(values) - 1));
let color = ((!last) ? rt.alpha(SeqColor_point(), ((k === 0) ? 0.4 : 0.75)) : (hit ? SeqColor_good() : SeqColor_bad()));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect((px - (width / 2)), top, width, (SeqScale_y_2(scale, 0) - top)), 5), color);
Ctx_seqLabel(context, rt.seqNumber(rt.seq.at(values, k), 2), rt.point(px, (SeqScale_y_2(scale, 0) - 14)), undefined, rt.color.white, 14, true);
if ((rt.seq.at(values, k) > shown)) {
Ctx_seqLabel(context, "↑", rt.point(px, (top + 13)), undefined, rt.color.white, 17, true);
}
Ctx_seqLabel(context, ((k === 0) ? rt.text("Start", "Start") : rt.text(("" + ("Schritt ") + rt.int(k)), ("" + ("Step ") + rt.int(k)))), rt.point(px, (size.height - 9)));
}
Ctx_seqLine(context, rt.point(scale.left, SeqScale_y_2(scale, 2)), rt.point((size.width - 6), SeqScale_y_2(scale, 2)), SeqColor_good(), 2, true);
Ctx_seqLabel(context, rt.text("Ziel: doppelt", "Goal: double"), rt.point((scale.left + 6), (SeqScale_y_2(scale, 2) - 10)), rt.unit.leading, SeqColor_good(), 12, true);
}));
let $__builder2 = SeqSlider(rt.text("Faktor pro Schritt", "Factor per step"), ("· " + rt.seqNumber(f, 2, true)), rt.binding(self, "factor"), new rt.Range(1, 2, true), 0.01);
let $__builder3 = SeqStatus((hit ? SeqStatus_Mood.good : ((end > 2) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), PwrHalfVisual_status(self, steps, f, end, hit));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", hit, ((_u, now) => now));
return $__builder0$2;
}
export function PwrHalfVisual_status(self, steps, f, end, hit) {
if (hit) {
return ((steps === 2) ? rt.text(("" + ("Fast genau: ") + rt.seqNumber(end, 4) + (". Ganz genau trifft nur √2 = 1,41421…")), ("" + ("Almost exact: ") + rt.seqNumber(end, 4) + (". Only √2 = 1.41421… hits it exactly."))) : rt.text(("" + ("Fast genau: ") + rt.seqNumber(end, 4) + (". Ganz genau trifft nur die dritte Wurzel aus 2, das ist 1,25992…")), ("" + ("Almost exact: ") + rt.seqNumber(end, 4) + (". Only the cube root of 2, which is 1.25992…, hits it exactly."))));
}
if ((f < 1.005)) {
return rt.text("Schiebe den Faktor, bis die letzte Säule genau an die grüne Linie reicht.", "Move the factor until the last bar just reaches the green line.");
}
return ((end > 2) ? rt.text(("" + ("Am Ende steht ") + rt.seqNumber(end, 2) + (". Das ist mehr als doppelt.")), ("" + ("You end at ") + rt.seqNumber(end, 2) + (". That is more than double."))) : rt.text(("" + ("Am Ende steht ") + rt.seqNumber(end, 2) + (". Das ist noch nicht doppelt.")), ("" + ("You end at ") + rt.seqNumber(end, 2) + (". That is not double yet."))));
}
export const PwrLogVisual = rt.struct("PwrLogVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "exponent", w: 'State', d: () => 0.0 }], { body: (self) => PwrLogVisual_body(self) });
export const PwrLogVisual_Item = rt.struct("PwrLogVisual_Item", 'plain', [{ n: "title" }, { n: "base" }, { n: "target" }, { n: "targetText" }, { n: "range" }, { n: "solution" }]);
export const PwrLogVisual_items = rt.lazy(() => [PwrLogVisual_Item("\\(2^? = 32\\)", 2, 32, "32", new rt.Range(0, 7, true), 5), PwrLogVisual_Item("\\(3^? = \\frac{1}{9}\\)", 3, (1.0 / 9), "1/9", new rt.Range((-3), 3, true), (-2)), PwrLogVisual_Item("\\(10^? = 1000\\)", 10, 1000, "1000", new rt.Range((-2), 4, true), 3), PwrLogVisual_Item("\\(4^? = 2\\)", 4, 2, "2", new rt.Range((-2), 3, true), 0.5), PwrLogVisual_Item("\\(2^? = 100\\)", 2, 100, "100", new rt.Range(0, 7, true), null)]);
export function PwrLogVisual_body(self) {
let item = rt.seq.at(PwrLogVisual_items(), Math.min(Math.max(self.choice, 0), (rt.seq.count(PwrLogVisual_items()) - 1)));
let low = item.range.lowerBound; let high = item.range.upperBound;
let y = Math.min(Math.max(self.exponent, low), high);
let power = Math.pow(item.base, y);
let hit = (rt.opt(item.solution, (($0) => (Math.abs(($0 - y)) < 0.01))) ?? false);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(PwrLogVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.exponent = 0;
}) }));
let $__builder1 = SeqPlot(118, rt.text(("" + ("Lineal mit Exponenten oben und Potenzwerten unten, Marke bei ") + rt.seqNumber(y, 1)), ("" + ("Ruler with exponents on top and powers below, marker at ") + rt.seqNumber(y, 1))), ((context, size) => {
let left = 30; let right = (size.width - 30);
function px(value) {
return (left + ((right - left) * ((value - low) / (high - low))));
}
let line = 62;
Ctx_seqLabel(context, rt.text("Exponent", "Exponent"), rt.point(10, 12), rt.unit.leading, undefined, 12, true);
Ctx_seqLabel(context, rt.text("Wert der Potenz", "Value of the power"), rt.point(10, (size.height - 11)), rt.unit.leading, undefined, 12, true);
let band = rt.paths.rounded(rt.paths.empty(), rt.rect((px(y) - 17), (line - 32), 34, 64), 9);
rt.ctx.fill(context, band, rt.alpha((hit ? SeqColor_good() : SeqColor_marker()), 0.4));
rt.ctx.stroke(context, band, (hit ? SeqColor_good() : SeqColor_marker()), 2);
Ctx_seqLine(context, rt.point(left, line), rt.point(right, line), SeqColor_point(), 3);
Ctx_seqDot(context, rt.point(px(y), line), (hit ? SeqColor_good() : SeqColor_marker()), 6);
$L2: for (const k of rt.iter(item.range)) {

let x = px(k);
Ctx_seqLine(context, rt.point(x, (line - 6)), rt.point(x, (line + 6)), SeqColor_point(), 2);
Ctx_seqLabel(context, rt.seqNumber(k, 0), rt.point(x, (line - 19)), undefined, rt.color.ink, 14, true);
let whole = rt.seqNumber(rt.round(Math.pow(item.base, Math.abs(k))), 0);
Ctx_seqLabel(context, ((k < 0) ? ("1/" + whole) : whole), rt.point(x, (line + 19)), undefined, SeqColor_point(), 13, true);
}
}));
let $__builder2 = PwrReadout((rt.text("Exponent ", "Exponent ") + rt.seqNumber(y, 1)), (rt.text("Wert ", "Value ") + PwrLogVisual_valueText(self, item.base, y, power)));
let $__builder3 = SeqSlider(rt.text("Exponent", "Exponent"), rt.seqNumber(y, 1), rt.binding(self, "exponent"), new rt.Range(low, high, true), 0.5);
let $__builder4 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), PwrLogVisual_status(self, item, y, power, hit));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", hit, ((_u, now) => now)), "selection", self.exponent);
return $__builder0$2;
}
export function PwrLogVisual_valueText(self, base, y, power) {
if ((y === rt.round(y))) {
return ((y < 0) ? ("1/" + rt.seqNumber(rt.round(Math.pow(base, (-y))), 0)) : rt.seqNumber(rt.round(power), 0));
}
if ((base === 4)) {
return ((y > 0) ? rt.seqNumber(rt.round(power), 0) : rt.seqNumber(power, 3));
}
return ("≈ " + rt.seqNumber(power, ((power < 1) ? 3 : 2)));
}
export function PwrLogVisual_status(self, item, y, power, hit) {
let base = rt.seqNumber(item.base, 0);
if (hit) {
return rt.text(("" + ("Gefunden: ") + base + (" hoch ") + rt.seqNumber(y, 1) + (" ist ") + item.targetText + "."), ("" + ("Found it: ") + base + (" to the power ") + rt.seqNumber(y, 1) + (" is ") + item.targetText + "."));
}
if ((rt.eq(item.solution, null) && (y >= 6))) {
return ((y > 6.99) ? rt.text("128 ist schon zu groß, 64 bei Exponent 6 war zu klein. Der gesuchte Exponent liegt dazwischen.", "128 is already too big, and 64 at exponent 6 was too small. The exponent lies in between.") : rt.text("Noch zu klein, aber bei 7 wäre es schon zu groß. Der gesuchte Exponent liegt zwischen 6 und 7.", "Still too small, but at 7 it would be too big. The exponent lies between 6 and 7."));
}
return ((power < item.target) ? rt.text(("" + ("Zu klein. Gesucht ist ") + item.targetText + (", der Exponent muss größer werden.")), ("" + ("Too small. You are looking for ") + item.targetText + (", so the exponent has to be larger."))) : rt.text(("" + ("Zu groß. Gesucht ist ") + item.targetText + (", der Exponent muss kleiner werden.")), ("" + ("Too big. You are looking for ") + item.targetText + (", so the exponent has to be smaller."))));
}
export const PwrMoonVisual = rt.struct("PwrMoonVisual", 'view', [{ n: "folds", w: 'State', d: () => 10.0 }], { body: (self) => PwrMoonVisual_body(self) });
export const PwrMoonVisual_Mark = rt.struct("PwrMoonVisual_Mark", 'plain', [{ n: "de" }, { n: "en" }, { n: "meters" }]);
export const PwrMoonVisual_marks = rt.lazy(() => [PwrMoonVisual_Mark("Zimmerdecke", "Ceiling", 2.5), PwrMoonVisual_Mark("Eiffelturm", "Eiffel Tower", 330), PwrMoonVisual_Mark("Mount Everest", "Mount Everest", 8849), PwrMoonVisual_Mark("Raumstation", "Space station", 400000), PwrMoonVisual_Mark("Mond", "Moon", 384400000)]);
export function PwrMoonVisual_body(self) {
let n = Math.trunc(self.folds);
let height = (0.0001 * Math.pow(2, n));
let reached = rt.seq.lastWhere(PwrMoonVisual_marks(), (($0) => ($0.meters <= height)));
let arrived = (height >= 384400000);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(300, rt.text(("" + ("Höhenskala, jeder Strich zehnmal so hoch, Stapel bei ") + PwrMoonVisual_length(self, height)), ("" + ("Height scale, each line ten times as high, stack at ") + PwrMoonVisual_length(self, height))), ((context, size) => {
function py(meters) {
return ((size.height - 14) - ((size.height - 28) * ((Math.log10(meters) + 4.3) / 13.6)));
}
let names = ["0,1 mm", "1 mm", "1 cm", "10 cm", "1 m", "10 m", "100 m", "1 km", "10 km", "100 km", "1000 km", rt.text("10 Tsd. km", "10k km"), rt.text("100 Tsd. km", "100k km")];
$L1: for (const k of rt.iter(rt.seq.indices(names))) {

let y = py(Math.pow(10, (k - 4)));
Ctx_seqLine(context, rt.point(84, y), rt.point((size.width - 10), y), rt.alpha(rt.color.tertiary, 0.3), 1);
Ctx_seqLabel(context, ((k === 0) ? (rt.seqNumber(0.1, 1) + " mm") : rt.seq.at(names, k)), rt.point(78, y), rt.unit.trailing);
}
let column = 128;
$L2: for (const k$2 of rt.iter(new rt.Range(0, Math.max(n, 0), true))) {

let y$2 = py((0.0001 * Math.pow(2, k$2)));
Ctx_seqDot(context, rt.point(column, y$2), ((k$2 === n) ? SeqColor_marker() : rt.alpha(SeqColor_point(), 0.7)), ((k$2 === n) ? 7 : 2.4), (k$2 === n));
}
$L3: for (const mark of rt.iter(PwrMoonVisual_marks())) {

let y$3 = py(mark.meters); let done = (mark.meters <= height);
let color = (done ? SeqColor_good() : rt.color.secondary);
Ctx_seqLine(context, rt.point((column + 16), y$3), rt.point((column + 46), y$3), color, 2.5);
Ctx_seqLabel(context, rt.text(mark.de, mark.en), rt.point((column + 53), y$3), rt.unit.leading, color, 13, true);
}
}));
let $__builder1 = PwrReadout(rt.text(("" + rt.int(n) + ("-mal gefaltet")), ("" + ("Folded ") + rt.int(n) + (" times"))), PwrMoonVisual_length(self, height));
let $__builder2 = SeqSlider(rt.text("Wie oft falten?", "How many folds?"), ("" + rt.int(n)), rt.binding(self, "folds"), new rt.Range(0, 44, true));
let $__builder3 = SeqStatus((arrived ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), PwrMoonVisual_status(self, n, height, reached, arrived));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", arrived, ((_u, now) => now)), "selection", self.folds);
return $__builder0$2;
}
export function PwrMoonVisual_length(self, meters) {
if ((meters < 0.01)) {
return (rt.seqNumber((meters * 1000), 1) + " mm");
}
if ((meters < 1)) {
return (rt.seqNumber((meters * 100), 1) + " cm");
}
if ((meters < 1000)) {
return (rt.seqNumber(meters, 1) + " m");
}
let km = (meters / 1000);
return (rt.seqNumber(km, ((km < 100) ? 1 : 0)) + " km");
}
export function PwrMoonVisual_status(self, n, height, reached, arrived) {
if (arrived) {
return ((n === 42) ? rt.text("Angekommen. Mit dem 42. Mal ist der Stapel höher als der Weg zum Mond.", "You made it. With fold number 42 the stack is taller than the distance to the Moon.") : rt.text("Längst am Mond vorbei. Mit wie vielen Malen kommst du gerade so an?", "You are far past the Moon. How many folds are just enough?"));
}
if ((n === 41)) {
return rt.text("Gut die Hälfte des Weges. Es fehlt nur noch ein einziges Mal.", "A little over half the way. Just one more fold is missing.");
}
if ((n === 0)) {
return rt.text("Ein Blatt, noch nicht gefaltet. Schiebe nach rechts und achte auf die Abstände der Punkte.", "One sheet, not folded yet. Move to the right and watch the gaps between the dots.");
}
let $c1, reached$2; if (!(($c1 = reached, true) && $c1 != null && (reached$2 = $c1, true))) {
return rt.text("Alle Punkte haben denselben Abstand: Zehnmal Falten bringt immer rund drei Striche.", "All dots are equally spaced: ten folds always take you up about three lines.");
}
return rt.text(("" + ("Höher als: ") + reached$2.de + (". Der nächste Schritt auf der Skala ist trotzdem nicht länger als der erste.")), ("" + ("Higher than: ") + reached$2.en + (". Still, the next step on this scale is no longer than the first.")));
}
