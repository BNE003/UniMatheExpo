// Erzeugt mit `npm run port-visuals` aus LessonNumberBasicsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function numGcd(a, b) {
return ((b === 0) ? Math.max(Math.abs(a), 1) : numGcd(b, (a % b)));
}
export function Ctx_numCell(self, rect, color, radius = 3) {
rt.ctx.fill(self, rt.paths.rounded(rt.paths.empty(), rt.rects.inset(rect, 1, 1), radius), color);
}
export const NumPizzaVisual = rt.struct("NumPizzaVisual", 'view', [{ n: "tip", w: 'State', d: () => (-1) }, { n: "step", w: 'State', d: () => 0 }], { body: (self) => NumPizzaVisual_body(self) });
export function NumPizzaVisual_body(self) {
let shown = self.step;
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Die WG", "Your flat"), rt.text("Nachbarn", "Neighbours"), rt.text("Gleich viel", "The same")], ({ get: (() => self.tip), set: (($0) => {
self.tip = $0;
self.step = 0;
}) }));
let $__builder1 = SeqPlot(168, NumPizzaVisual_label(self), ((context, size) => {
let gap = 16;
let cell = ((size.width - (3 * gap)) / 12);
let names = [rt.text("Deine WG", "Your flat"), rt.text("Die Nachbarn", "The neighbours")];
let rests = [rt.text("5/6 übrig", "5/6 left"), rt.text("3/4 übrig", "3/4 left")];
let shares = [rt.text("3/4 davon: 15 Stücke", "3/4 of it: 15 pieces"), rt.text("5/6 davon: 15 Stücke", "5/6 of it: 15 pieces")];
$L1: for (const tray of rt.iter(new rt.Range(0, 2, false))) {

let left = (gap + (tray * ((6 * cell) + gap)));
let middle = (left + (3 * cell));
Ctx_seqLabel(context, rt.seq.at(names, tray), rt.point(middle, 17), undefined, rt.color.ink, 13, true);
$L2: for (const row of rt.iter(new rt.Range(0, 4, false))) {

$L3: for (const column of rt.iter(new rt.Range(0, 6, false))) {

let isLeft = ((tray === 0) ? (column < 5) : (row < 3));
let isEaten = ((row < 3) && (column < 5));
let color = ((shown === 0) ? rt.alpha(SeqColor_point(), 0.35) : ((!isLeft) ? rt.alpha(rt.color.tertiary, 0.18) : (((shown === 2) && isEaten) ? SeqColor_point() : rt.alpha(SeqColor_point(), 0.35))));
Ctx_numCell(context, rt.rect((left + (column * cell)), (32 + (row * cell)), cell, cell), color);
}
}
let note = ((shown === 0) ? rt.text("24 Stücke", "24 pieces") : ((shown === 1) ? rt.seq.at(rests, tray) : rt.seq.at(shares, tray)));
Ctx_seqLabel(context, note, rt.point(middle, (48 + (4 * cell))), undefined, ((shown === 2) ? SeqColor_point() : rt.color.secondary), 12, true);
}
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(((self.step === 0) ? rt.text("Zeigen, was übrig ist", "Show what is left") : rt.text("Jetzt wird gegessen", "Now they eat")), "fork.knife", ((self.tip >= 0) && (self.step < 2)), (() => self.step = Math.min((self.step + 1), 2)));
let $__builder1$2 = null;
if ((self.step > 0)) {
let $__builder2 = SeqResetButton((() => {
self.step = 0;
self.tip = (-1);
}));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3$2 = SeqStatus(((self.step === 2) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), NumPizzaVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2);
})), "light", self.step);
return $__builder0$3;
}
export function NumPizzaVisual_label(self) {
return ((self.step === 0) ? rt.text("Zwei Bleche mit je 24 Stücken", "Two trays with 24 pieces each") : ((self.step === 1) ? rt.text("Links sind 5 von 6 Spalten übrig, rechts 3 von 4 Reihen", "On the left 5 of 6 columns are left, on the right 3 of 4 rows") : rt.text("Auf beiden Blechen sind 15 Stücke gegessen, 3 Reihen mit je 5 Stücken", "On both trays 15 pieces are eaten, 3 rows of 5 pieces")));
}
export function NumPizzaVisual_status(self) {
if ((self.tip < 0)) {
return rt.text("Wer isst mehr? Tippe deine Vermutung an.", "Who eats more? Tap your guess.");
}
if ((self.step === 0)) {
return rt.text("Gut, dein Tipp steht. Jetzt schauen wir nach.", "Good, your guess is in. Now let us check.");
}
if ((self.step === 1)) {
return rt.text("Die WG hat mehr übrig, isst davon aber einen kleineren Teil. Bleibst du bei deinem Tipp?", "Your flat has more left but eats a smaller share of it. Do you stick with your guess?");
}
return ((self.tip === 2) ? rt.text("Dein Tipp stimmt. Es ist sogar dasselbe Rechteck: 3 Reihen mit je 5 Stücken.", "Your guess is right. It is even the same rectangle: 3 rows of 5 pieces.") : rt.text("Beide essen gleich viel, und viele tippen zuerst anders. Es ist sogar dasselbe Rechteck: 3 Reihen mit je 5 Stücken.", "Both eat the same, and many people guess differently at first. It is even the same rectangle: 3 rows of 5 pieces."));
}
export const NumLineVisual = rt.struct("NumLineVisual", 'view', [{ n: "round", w: 'State', d: () => 0 }, { n: "numerator", w: 'State', d: () => 0.0 }, { n: "denominator", w: 'State', d: () => 1.0 }], { body: (self) => NumLineVisual_body(self) });
export const NumLineVisual_targets = rt.lazy(() => [[3, 4], [(-3), 2], [5, 3]]);
export function NumLineVisual_body(self) {
let index = Math.min(Math.max(self.round, 0), (rt.seq.count(NumLineVisual_targets()) - 1));
let target = rt.seq.at(NumLineVisual_targets(), index);
let q = Math.max(1, Math.trunc(self.denominator));
let p = Math.trunc(self.numerator);
let fits = (((target[0] * q) % target[1]) === 0);
let hit = ((p * target[1]) === (target[0] * q));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.flex(rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Fahne ") + rt.int((index + 1)) + (" von 3")), ("" + ("Flag ") + rt.int((index + 1)) + (" of 3")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Dein Bruch", "Your fraction")), rt.appFont(14, "medium")), rt.color.secondary);
let $__builder3 = rt.v.color(rt.v.math((("\\(" + NumLineVisual_tex(p, q)) + "\\)"), 19, true), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), undefined, undefined, undefined, 44);
let $__builder1$2 = SeqPlot(128, rt.text(("" + ("Zahlengerade von minus 2 bis 2, jede Einheit in ") + rt.int(q) + (" Teile geteilt, dein Punkt bei ") + rt.int(p) + (" durch ") + rt.int(q)), ("" + ("Number line from minus 2 to 2, each unit cut into ") + rt.int(q) + (" parts, your point at ") + rt.int(p) + (" over ") + rt.int(q))), ((context, size) => {
let left = 24;
let unit = ((size.width - (2 * left)) / 4);
let base = 84;
function x(value) {
return (left + (unit * (value + 2)));
}
Ctx_seqLine(context, rt.point(8, base), rt.point((size.width - 8), base), rt.color.secondary, 2);
$L1: for (const k of rt.iter(new rt.Range(((-2) * q), (2 * q), true))) {

let whole = ((k % q) === 0);
let position = x((k / q));
Ctx_seqLine(context, rt.point(position, (base - (whole ? 9 : 6))), rt.point(position, (base + (whole ? 9 : 6))), (whole ? rt.color.ink : rt.color.secondary), (whole ? 2.5 : 1.5));
if (whole) {
Ctx_seqLabel(context, rt.seqNumber(Math.trunc(k / q), 0), rt.point(position, (base + 25)), undefined, rt.color.ink, 13, true);
}
}
let flag = x((target[0] / target[1]));
Ctx_seqLine(context, rt.point(flag, (base - 10)), rt.point(flag, 18), SeqColor_good(), 3);
let cloth = rt.paths.empty();
(cloth = rt.paths.move(cloth, rt.point(flag, 16)));
(cloth = rt.paths.line(cloth, rt.point((flag + 22), 25)));
(cloth = rt.paths.line(cloth, rt.point(flag, 34)));
(cloth = rt.paths.close(cloth));
rt.ctx.fill(context, cloth, SeqColor_good());
let mine = x((p / q));
Ctx_seqLine(context, rt.point(x(0), base), rt.point(mine, base), SeqColor_point(), 5);
Ctx_seqDot(context, rt.point(mine, base), (hit ? SeqColor_good() : SeqColor_marker()), 7);
}));
let $__builder2$2 = SeqSlider(rt.text("Nenner: Teile je Einheit", "Denominator: parts per unit"), ("" + rt.int(q)), ({ get: (() => self.denominator), set: ((value$2) => {
let limit = (2 * Math.max(1, value$2));
self.denominator = value$2;
self.numerator = Math.min(Math.max(self.numerator, (-limit)), limit);
}) }), new rt.Range(1, 6, true));
let $__builder3$2 = SeqSlider(rt.text("Zähler: Schritte ab 0", "Numerator: steps from 0"), rt.seqNumber(self.numerator, 0), rt.binding(self, "numerator"), new rt.Range(((-2) * q), (2 * q), true));
let $__builder4;
if (hit) {
let common = numGcd(p, q);
let $__builder5 = SeqStatus(SeqStatus_Mood.good, ((common > 1) ? rt.text(("" + ("Getroffen. ") + NumLineVisual_plain(p, q) + (" und ") + NumLineVisual_plain(Math.trunc(p / common), Math.trunc(q / common)) + (" liegen an derselben Stelle.")), ("" + ("You hit it. ") + NumLineVisual_plain(p, q) + (" and ") + NumLineVisual_plain(Math.trunc(p / common), Math.trunc(q / common)) + (" lie at the same place."))) : rt.text(("" + ("Getroffen: ") + NumLineVisual_plain(p, q) + (". Jede Einheit hat ") + rt.int(q) + (" Teile, und du bist ") + rt.int(Math.abs(p)) + (" davon nach ") + ((p < 0) ? "links" : "rechts") + (" gegangen.")), ("" + ("You hit it: ") + NumLineVisual_plain(p, q) + (". Each unit has ") + rt.int(q) + (" parts, and you went ") + rt.int(Math.abs(p)) + (" of them to the ") + ((p < 0) ? "left" : "right") + "."))));
let $__builder6 = SeqButton(((index < 2) ? rt.text("Nächste Fahne", "Next flag") : rt.text("Noch einmal", "Play again")), ((index < 2) ? "arrow.right" : "arrow.counterclockwise"), undefined, (() => {
self.round = ((index < 2) ? (index + 1) : 0);
self.denominator = 1;
self.numerator = 0;
}));
let $__builder7 = rt.v.block($__builder5, $__builder6);
$__builder4 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, (fits ? rt.text("Unter der Fahne liegt jetzt ein Strich. Geh mit dem Zähler dorthin.", "There is a mark under the flag now. Move there with the numerator.") : rt.text("Unter der Fahne liegt noch kein Strich. Ändere den Nenner.", "There is no mark under the flag yet. Change the denominator.")));
let $__builder9 = $__builder8;
$__builder4 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4);
})), "success", hit, ((_u, now) => now));
return $__builder0$3;
}
export function NumLineVisual_tex(p, q) {
return (((p < 0) ? "-" : "") + ("" + ("\\frac{") + rt.int(Math.abs(p)) + ("}{") + rt.int(q) + ("}")));
}
export function NumLineVisual_plain(p, q) {
return (((p < 0) ? "−" : "") + ("" + rt.int(Math.abs(p)) + ("/") + rt.int(q)));
}
export const NumSignsVisual = rt.struct("NumSignsVisual", 'view', [{ n: "first", w: 'State', d: () => 3 }, { n: "wrong", w: 'State', d: () => false }], { body: (self) => NumSignsVisual_body(self) });
export function NumSignsVisual_body(self) {
let lowest = Math.min(3, Math.max((-3), self.first));
let showsWrong = (self.wrong && (lowest === 0));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text(("" + ("Zeilen von 3 mal minus 2 bis ") + rt.int(lowest) + (" mal minus 2, das Ergebnis rückt in jeder Zeile um 2 nach rechts")), ("" + ("Rows from 3 times minus 2 to ") + rt.int(lowest) + (" times minus 2, the result moves 2 to the right in every row"))), ((context, size) => {
let left = 104; let right = 26;
let unit = (((size.width - left) - right) / 12);
function x(value) {
return (left + (unit * (value + 6)));
}
function y(factor) {
return (20 + ((3 - factor) * 29));
}
$L1: for (const value$2 of rt.iter(rt.seq.stride((-6), 6, 2, true))) {

Ctx_seqLine(context, rt.point(x(value$2), 8), rt.point(x(value$2), 208), ((value$2 === 0) ? rt.color.secondary : rt.alpha(rt.color.tertiary, 0.3)), ((value$2 === 0) ? 2 : 1));
Ctx_seqLabel(context, rt.seqNumber(value$2, 0), rt.point(x(value$2), 222), undefined, ((value$2 === 0) ? rt.color.ink : rt.color.secondary), 12, (value$2 === 0));
}
$L2: for (const factor$2 of rt.iter(rt.seq.stride(3, lowest, (-1), true))) {

let point = rt.point(x(((-2) * factor$2)), y(factor$2));
let current = (factor$2 === lowest);
let name = ((factor$2 < 0) ? ("" + "(−" + rt.int((-factor$2)) + (") · (−2)")) : ("" + rt.int(factor$2) + (" · (−2)")));
Ctx_seqLabel(context, name, rt.point(86, point.y), rt.unit.trailing, (current ? rt.color.ink : rt.color.secondary), 14, true);
if ((factor$2 < 3)) {
let before = rt.point(x((((-2) * factor$2) - 2)), y((factor$2 + 1)));
Ctx_seqLine(context, before, point, rt.alpha(SeqColor_point(), 0.35), 2);
}
}
$L3: for (const factor$3 of rt.iter(rt.seq.stride(3, lowest, (-1), true))) {

Ctx_seqDot(context, rt.point(x(((-2) * factor$3)), y(factor$3)), ((factor$3 < 0) ? SeqColor_good() : SeqColor_point()), 6, ((factor$3 === lowest) && (!showsWrong)));
}
if ((lowest === 0)) {
Ctx_seqLabel(context, "(−1) · (−2)", rt.point(86, y((-1))), rt.unit.trailing, rt.color.ink, 14, true);
if (showsWrong) {
Ctx_seqLine(context, rt.point(x(0), y(0)), rt.point(x((-2)), y((-1))), SeqColor_bad(), 2, true);
Ctx_seqDot(context, rt.point(x((-2)), y((-1))), SeqColor_bad(), 6);
} else {
Ctx_seqLabel(context, "?", rt.point(x((-2)), y((-1))), undefined, rt.color.secondary, 17, true);
Ctx_seqLabel(context, "?", rt.point(x(2), y((-1))), undefined, rt.color.secondary, 17, true);
}
}
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2;
if ((lowest === 0)) {
let $__builder1 = SeqButton("−2", undefined, undefined, (() => self.wrong = true));
let $__builder2 = SeqButton("2", undefined, undefined, (() => {
self.wrong = false;
self.first = (-1);
}));
let $__builder3 = rt.v.block($__builder1, $__builder2);
$__builder0$2 = rt.v.either(0, $__builder3);
} else {
let $__builder4 = SeqButton(rt.text("Nächste Zeile", "Next row"), "arrow.down", (lowest > (-3)), (() => self.first = Math.max((-3), (lowest - 1))));
let $__builder5 = $__builder4;
$__builder0$2 = rt.v.either(1, $__builder5);
}
let $__builder6 = null;
if ((lowest < 3)) {
let $__builder7 = SeqResetButton((() => {
self.first = 3;
self.wrong = false;
}));
let $__builder8 = $__builder7;
$__builder6 = rt.v.maybe($__builder8);
} else {
$__builder6 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder6);
}));
let $__builder2$2 = SeqStatus((showsWrong ? SeqStatus_Mood.bad : ((lowest < 0) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), NumSignsVisual_status(self, lowest, showsWrong));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2);
})), "light", self.first);
return $__builder0$3;
}
export function NumSignsVisual_status(self, lowest, showsWrong) {
if (showsWrong) {
return rt.text("Dann würde das Ergebnis plötzlich umkehren. Bisher ging es in jeder Zeile um 2 nach rechts.", "Then the result would suddenly turn back. So far it moved 2 to the right in every row.");
}
if ((lowest === 3)) {
return rt.text("3 · (−2) = −6. Was passiert, wenn der erste Faktor um 1 kleiner wird?", "3 · (−2) = −6. What happens when the first factor gets smaller by 1?");
}
if ((lowest > 0)) {
return rt.text("Das Ergebnis ist um 2 nach rechts gerückt. Bleibt das so?", "The result moved 2 to the right. Does it stay that way?");
}
if ((lowest === 0)) {
return rt.text("0 · (−2) = 0. Jetzt wird der erste Faktor negativ. Wohin geht es weiter, zu −2 oder zu 2?", "0 · (−2) = 0. Now the first factor becomes negative. Where does it go, to −2 or to 2?");
}
if ((lowest === (-1))) {
return rt.text("(−1) · (−2) = 2. Das Muster läuft ungestört weiter, über die 0 hinweg.", "(−1) · (−2) = 2. The pattern continues undisturbed, right across 0.");
}
return rt.text(("" + "(−" + rt.int((-lowest)) + (") · (−2) = ") + rt.int(((-2) * lowest)) + (". Minus mal minus ergibt hier jedes Mal Plus.")), ("" + "(−" + rt.int((-lowest)) + (") · (−2) = ") + rt.int(((-2) * lowest)) + (". Minus times minus gives plus every time.")));
}
export const NumSlicesVisual = rt.struct("NumSlicesVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "parts", w: 'State', d: () => 2.0 }], { body: (self) => NumSlicesVisual_body(self) });
export const NumSlicesVisual_Pair = rt.struct("NumSlicesVisual_Pair", 'plain', [{ n: "a" }, { n: "b" }, { n: "c" }, { n: "d" }]);
export const NumSlicesVisual_pairs = rt.lazy(() => [NumSlicesVisual_Pair(1, 2, 1, 3), NumSlicesVisual_Pair(3, 4, 1, 6), NumSlicesVisual_Pair(1, 4, 2, 5)]);
export function NumSlicesVisual_body(self) {
let pair = rt.seq.at(NumSlicesVisual_pairs(), Math.min(Math.max(self.choice, 0), (rt.seq.count(NumSlicesVisual_pairs()) - 1)));
let n = Math.max(2, Math.trunc(self.parts));
let firstFits = ((n % pair.b) === 0); let secondFits = ((n % pair.d) === 0);
let both = (firstFits && secondFits);
let smallest = Math.trunc((pair.b * pair.d) / numGcd(pair.b, pair.d));
let top = (both ? Math.trunc((pair.a * n) / pair.b) : 0);
let bottom = (both ? Math.trunc((pair.c * n) / pair.d) : 0);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(NumSlicesVisual_pairs(), (($0) => ("" + ("\\(\\frac{") + rt.int($0.a) + ("}{") + rt.int($0.b) + ("}+\\frac{") + rt.int($0.c) + ("}{") + rt.int($0.d) + ("}\\)")))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.parts = 2;
}) }));
let $__builder1 = SeqPlot(196, rt.text(("" + ("Zwei Balken, in ") + rt.int(n) + (" Teile geschnitten. ") + (both ? "Beide gehen auf." : "Noch gehen nicht beide auf.")), ("" + ("Two bars cut into ") + rt.int(n) + (" parts. ") + (both ? "Both fit." : "They do not both fit yet."))), ((context, size) => {
let left = 14;
let width = (size.width - (2 * left));
function bar(top$2, title, fills, end, good) {
Ctx_seqLabel(context, title, rt.point(left, (top$2 - 12)), rt.unit.leading, (good ? rt.color.ink : rt.color.secondary), 13, true);
let frame = rt.rect(left, top$2, width, 32);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), frame), rt.color.card);
let start = 0.0;
$L2: for (const $i1 of rt.iter(fills)) {
if (!(true)) continue; let share = $i1[0]; let color = $i1[1];
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((left + (width * start)), top$2, (width * share), 32)), color);
(start = (start + share));
}
$L3: for (const k of rt.iter(new rt.Range(1, n, false))) {

let x = (left + ((width * k) / n));
Ctx_seqLine(context, rt.point(x, (top$2 + 1)), rt.point(x, (top$2 + 31)), rt.alpha(rt.color.ink, 0.45), 1);
}
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), frame), rt.color.secondary, 1.5);
let x$2 = (left + (width * end));
Ctx_seqLine(context, rt.point(x$2, (top$2 - 1)), rt.point(x$2, (top$2 + 37)), (good ? SeqColor_good() : SeqColor_bad()), 3.5);
}
let one = (pair.a / pair.b); let two = (pair.c / pair.d);
let no = rt.text("geht nicht auf", "does not fit");
bar(26, (("" + rt.int(pair.a) + ("/") + rt.int(pair.b)) + (firstFits ? ("" + (" = ") + rt.int(Math.trunc((pair.a * n) / pair.b)) + ("/") + rt.int(n)) : (": " + no))), [[one, rt.alpha(SeqColor_point(), 0.75)]], one, firstFits);
bar(88, (("" + rt.int(pair.c) + ("/") + rt.int(pair.d)) + (secondFits ? ("" + (" = ") + rt.int(Math.trunc((pair.c * n) / pair.d)) + ("/") + rt.int(n)) : (": " + no))), [[two, SeqColor_marker()]], two, secondFits);
if (both) {
bar(150, rt.text(("" + ("zusammen ") + rt.int(top) + ("/") + rt.int(n) + (" + ") + rt.int(bottom) + ("/") + rt.int(n) + (" = ") + rt.int((top + bottom)) + ("/") + rt.int(n)), ("" + ("together ") + rt.int(top) + ("/") + rt.int(n) + (" + ") + rt.int(bottom) + ("/") + rt.int(n) + (" = ") + rt.int((top + bottom)) + ("/") + rt.int(n))), [[one, rt.alpha(SeqColor_point(), 0.75)], [two, SeqColor_marker()]], (one + two), true);
} else {
Ctx_seqLabel(context, rt.text("Summe: noch nicht ablesbar", "Sum: cannot be read off yet"), rt.point(left, 160), rt.unit.leading, undefined, 13);
}
}));
let $__builder2 = SeqSlider(rt.text("Anzahl der Teile", "Number of parts"), ("" + rt.int(n)), rt.binding(self, "parts"), new rt.Range(2, 24, true));
let $__builder3;
if (both) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, ((n === smallest) ? rt.text(("" + rt.int(n) + (" ist die kleinste Zahl, bei der beide aufgehen. Jetzt zählst du die Teile zusammen: ") + rt.int(top) + (" + ") + rt.int(bottom) + (" = ") + rt.int((top + bottom)) + "."), ("" + rt.int(n) + (" is the smallest number for which both fit. Now you count the parts: ") + rt.int(top) + (" + ") + rt.int(bottom) + (" = ") + rt.int((top + bottom)) + ".")) : rt.text(("" + ("Auch mit ") + rt.int(n) + (" Teilen gehen beide auf. Es gibt aber eine kleinere Zahl. Findest du sie?")), ("" + ("Both fit with ") + rt.int(n) + (" parts too. But there is a smaller number. Can you find it?")))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((firstFits || secondFits)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Ein Balken geht auf, der andere noch nicht. Die Zahl muss zu beiden Nennern passen.", "One bar fits, the other does not yet. The number has to suit both denominators."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Kein Balken endet auf einem Schnitt. Schiebe weiter.", "Neither bar ends on a cut. Keep moving."));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", (both && (n === smallest)), ((_u, now) => now));
return $__builder0$2;
}
export const NumAreaVisual = rt.struct("NumAreaVisual", 'view', [{ n: "round", w: 'State', d: () => 0 }, { n: "rows", w: 'State', d: () => 1.0 }, { n: "columns", w: 'State', d: () => 1.0 }], { body: (self) => NumAreaVisual_body(self) });
export const NumAreaVisual_Goal = rt.struct("NumAreaVisual_Goal", 'plain', [{ n: "rows" }, { n: "columns" }, { n: "top" }, { n: "bottom" }, { n: "de" }, { n: "en" }]);
export const NumAreaVisual_goals = rt.lazy(() => [NumAreaVisual_Goal(4, 6, 1, 2, "genau die Hälfte", "exactly one half"), NumAreaVisual_Goal(3, 5, 2, 5, "genau zwei Fünftel", "exactly two fifths"), NumAreaVisual_Goal(4, 6, 1, 3, "genau ein Drittel", "exactly one third")]);
export function NumAreaVisual_body(self) {
let index = Math.min(Math.max(self.round, 0), (rt.seq.count(NumAreaVisual_goals()) - 1));
let goal = rt.seq.at(NumAreaVisual_goals(), index);
let r = Math.min(Math.max(1, Math.trunc(self.rows)), goal.rows); let c = Math.min(Math.max(1, Math.trunc(self.columns)), goal.columns);
let count = (r * c); let all = (goal.rows * goal.columns);
let hit = ((count * goal.bottom) === (goal.top * all));
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(0, 2, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Aufgabe ") + rt.int((index + 1)) + (" von 3")), ("" + ("Task ") + rt.int((index + 1)) + (" of 3")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Färbe ") + goal.de + (" des Blechs dunkel.")), ("" + ("Make ") + goal.en + (" of the tray dark.")))), rt.appFont(16, "bold")), rt.color.ink), false, true);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqPlot(176, rt.text(("" + ("Blech mit ") + rt.int(goal.rows) + (" Zeilen und ") + rt.int(goal.columns) + (" Spalten, davon ") + rt.int(r) + (" Zeilen und ") + rt.int(c) + (" Spalten gewählt, ") + rt.int(count) + (" von ") + rt.int(all) + (" Stücken")), ("" + ("Tray with ") + rt.int(goal.rows) + (" rows and ") + rt.int(goal.columns) + (" columns, ") + rt.int(r) + (" rows and ") + rt.int(c) + (" columns chosen, ") + rt.int(count) + (" of ") + rt.int(all) + (" pieces"))), ((context, size) => {
let cell = Math.min(((size.width - 60) / goal.columns), (152 / goal.rows));
let left = ((size.width - (cell * goal.columns)) / 2);
let top = ((size.height - (cell * goal.rows)) / 2);
$L1: for (const row of rt.iter(new rt.Range(0, goal.rows, false))) {

$L2: for (const column of rt.iter(new rt.Range(0, goal.columns, false))) {

let inRow = (row < r); let inColumn = (column < c);
let color = ((inRow && inColumn) ? (hit ? SeqColor_good() : SeqColor_point()) : (inColumn ? rt.alpha(SeqColor_point(), 0.28) : (inRow ? rt.alpha(SeqColor_marker(), 0.5) : rt.alpha(rt.color.tertiary, 0.2))));
Ctx_numCell(context, rt.rect((left + (column * cell)), (top + (row * cell)), cell, cell), color, 4);
}
}
}));
let $__builder2 = rt.v.flex(rt.v.color(rt.v.math(("" + ("\\(\\frac{") + rt.int(r) + ("}{") + rt.int(goal.rows) + ("} \\cdot \\frac{") + rt.int(c) + ("}{") + rt.int(goal.columns) + ("} = \\frac{") + rt.int(r) + (" \\cdot ") + rt.int(c) + ("}{") + rt.int(goal.rows) + (" \\cdot ") + rt.int(goal.columns) + ("} = \\frac{") + rt.int(count) + ("}{") + rt.int(all) + ("}\\)")), 19), rt.color.ink), undefined, undefined, Infinity, 48);
let $__builder3 = SeqSlider(rt.text("Zeilen", "Rows"), rt.text(("" + rt.int(r) + (" von ") + rt.int(goal.rows)), ("" + rt.int(r) + (" of ") + rt.int(goal.rows))), rt.binding(self, "rows"), new rt.Range(1, goal.rows, true));
let $__builder4 = SeqSlider(rt.text("Spalten", "Columns"), rt.text(("" + rt.int(c) + (" von ") + rt.int(goal.columns)), ("" + rt.int(c) + (" of ") + rt.int(goal.columns))), rt.binding(self, "columns"), new rt.Range(1, goal.columns, true));
let $__builder5;
if (hit) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Geschafft: ") + rt.int(r) + (" Zeilen mal ") + rt.int(c) + (" Spalten sind ") + rt.int(count) + (" von ") + rt.int(all) + (" Stücken, also ") + goal.de + "."), ("" + ("Done: ") + rt.int(r) + (" rows times ") + rt.int(c) + (" columns are ") + rt.int(count) + (" of ") + rt.int(all) + (" pieces, so ") + goal.en + ".")));
let $__builder7 = SeqButton(((index < 2) ? rt.text("Nächste Aufgabe", "Next task") : rt.text("Noch einmal", "Play again")), ((index < 2) ? "arrow.right" : "arrow.counterclockwise"), undefined, (() => {
self.round = ((index < 2) ? (index + 1) : 0);
self.rows = 1;
self.columns = 1;
}));
let $__builder8 = rt.v.block($__builder6, $__builder7);
$__builder5 = rt.v.either(0, $__builder8);
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, (((count * goal.bottom) < (goal.top * all)) ? rt.text(("" + ("Dunkel ") + ((count === 1) ? "ist 1 Stück" : ("" + ("sind ") + rt.int(count) + (" Stücke"))) + (" von ") + rt.int(all) + (". Das ist noch zu wenig.")), ("" + rt.int(count) + (" of ") + rt.int(all) + (" pieces ") + ((count === 1) ? "is" : "are") + (" dark. That is not enough yet."))) : rt.text(("" + ("Dunkel sind ") + rt.int(count) + (" Stücke von ") + rt.int(all) + (". Das ist zu viel.")), ("" + rt.int(count) + (" of ") + rt.int(all) + (" pieces are dark. That is too much.")))));
let $__builder10 = $__builder9;
$__builder5 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", hit, ((_u, now) => now)), "selection", count);
return $__builder0$3;
}
export const NumPortionVisual = rt.struct("NumPortionVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "size", w: 'State', d: () => 1.0 }], { body: (self) => NumPortionVisual_body(self) });
export const NumPortionVisual_denominators = rt.lazy(() => [4, 3, 8]);
export function NumPortionVisual_body(self) {
let index = Math.min(Math.max(self.choice, 0), 2);
let q = rt.seq.at(NumPortionVisual_denominators(), index);
let p = Math.max(1, Math.trunc(self.size));
let all = (3 * q);
let full = Math.trunc(all / p); let rest = (all % p);
let common = numGcd(all, p);
let unit = rt.seq.at([rt.text("Viertel", "quarters"), rt.text("Drittel", "thirds"), rt.text("Achtel", "eighths")], index);
let result = ((rest === 0) ? ("" + rt.int(full)) : ("" + ("\\frac{") + rt.int(Math.trunc(all / common)) + ("}{") + rt.int(Math.trunc(p / common)) + ("}")));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Viertel", "Quarters"), rt.text("Drittel", "Thirds"), rt.text("Achtel", "Eighths")], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.size = 1;
}) }));
let $__builder1 = SeqPlot(122, rt.text(("" + ("3 Liter in ") + rt.int(all) + (" Teile geschnitten, je ") + rt.int(p) + (" Teile füllen eine Flasche, ") + rt.int(full) + (" volle Flaschen, Rest ") + rt.int(rest)), ("" + ("3 litres cut into ") + rt.int(all) + (" parts, ") + rt.int(p) + (" parts fill one bottle, ") + rt.int(full) + (" full bottles, remainder ") + rt.int(rest))), ((context, canvas) => {
let left = 16;
let width = (canvas.width - (2 * left));
let part = (width / all);
let top = 30;
$L1: for (const k of rt.iter(new rt.Range(0, all, false))) {

let bottle = Math.trunc(k / p);
let color = ((bottle >= full) ? rt.alpha(SeqColor_bad(), 0.55) : (((bottle % 2) === 0) ? SeqColor_point() : rt.alpha(SeqColor_point(), 0.45)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((left + (k * part)), top, part, 44)), color);
if ((k > 0)) {
let x = (left + (k * part));
Ctx_seqLine(context, rt.point(x, top), rt.point(x, (top + 44)), rt.alpha(rt.color.card, (((k % p) === 0) ? 1 : 0.4)), (((k % p) === 0) ? 3 : 1));
}
}
$L2: for (const bottle$2 of rt.iter(new rt.Range(0, full, false))) {
 if (!(((full <= 12) || (((bottle$2 + 1) % 4) === 0)))) continue;
let middle = (left + ((part * p) * (bottle$2 + 0.5)));
Ctx_seqLabel(context, ("" + rt.int((bottle$2 + 1))), rt.point(middle, 17), undefined, SeqColor_point(), 12, true);
}
$L3: for (const litre of rt.iter(new rt.Range(0, 3, true))) {

let x$2 = (left + ((width * litre) / 3));
Ctx_seqLine(context, rt.point(x$2, (top + 47)), rt.point(x$2, (top + 56)), rt.color.ink, 2);
Ctx_seqLabel(context, ((litre === 0) ? "0" : ("" + rt.int(litre) + (" L"))), rt.point(x$2, (top + 70)), undefined, rt.color.ink, 12, true);
}
}));
let $__builder2 = rt.v.flex(rt.v.color(rt.v.math(("" + ("\\(3 : \\frac{") + rt.int(p) + ("}{") + rt.int(q) + ("} = \\frac{3 \\cdot ") + rt.int(q) + ("}{") + rt.int(p) + ("} = ") + result + ("\\)")), 19), rt.color.ink), undefined, undefined, Infinity, 48);
let $__builder3 = SeqSlider(rt.text("Inhalt einer Flasche", "Size of one bottle"), rt.text(("" + rt.int(p) + ("/") + rt.int(q) + (" Liter")), ("" + rt.int(p) + ("/") + rt.int(q) + (" litre"))), rt.binding(self, "size"), new rt.Range(1, 6, true));
let $__builder4 = SeqStatus(((rest === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((rest === 0) ? rt.text(("" + ("3 Liter sind 3 · ") + rt.int(q) + (" = ") + rt.int(all) + (" ") + unit + (". Je ") + rt.int(p) + (" davon füllen eine Flasche: ") + rt.int(all) + (" : ") + rt.int(p) + (" = ") + rt.int(full) + (" Flaschen.")), ("" + ("3 litres are 3 · ") + rt.int(q) + (" = ") + rt.int(all) + (" ") + unit + (". ") + rt.int(p) + (" of them fill one bottle: ") + rt.int(all) + (" : ") + rt.int(p) + (" = ") + rt.int(full) + (" bottles."))) : rt.text(("" + ("3 Liter sind ") + rt.int(all) + (" ") + unit + (". Das ") + ((full === 1) ? "gibt 1 volle Flasche" : ("" + ("gibt ") + rt.int(full) + (" volle Flaschen"))) + (", und ") + rt.int(rest) + (" ") + unit + (" ") + ((rest === 1) ? "bleibt" : "bleiben") + (" übrig. Das ist ") + rt.int(rest) + ("/") + rt.int(p) + (" einer weiteren Flasche.")), ("" + ("3 litres are ") + rt.int(all) + (" ") + unit + (". That makes ") + rt.int(full) + (" full bottle") + ((full === 1) ? "" : "s") + (" with ") + rt.int(rest) + (" of the ") + unit + (" left over, which is ") + rt.int(rest) + ("/") + rt.int(p) + (" of another bottle.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", p);
return $__builder0$2;
}
export const NumBlinkVisual = rt.struct("NumBlinkVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "time", w: 'State', d: () => 0.0 }], { body: (self) => NumBlinkVisual_body(self) });
export const NumBlinkVisual_pairs = rt.lazy(() => [[6, 8], [4, 6], [5, 7]]);
export function NumBlinkVisual_body(self) {
let pair = rt.seq.at(NumBlinkVisual_pairs(), Math.min(Math.max(self.choice, 0), (rt.seq.count(NumBlinkVisual_pairs()) - 1)));
let t = Math.min(48, Math.max(0, Math.trunc(self.time)));
let common = Math.trunc((pair[0] * pair[1]) / numGcd(pair[0], pair[1]));
let together = ((t > 0) && ((t % common) === 0));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(NumBlinkVisual_pairs(), (($0) => rt.text(("" + rt.int($0[0]) + (" und ") + rt.int($0[1])), ("" + rt.int($0[0]) + (" and ") + rt.int($0[1]))))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.time = 0;
}) }));
let $__builder1 = SeqPlot(142, rt.text(("" + ("Zeitstrahl bis 48 Sekunden, jetzt Sekunde ") + rt.int(t) + (". Licht A blitzt alle ") + rt.int(pair[0]) + (", Licht B alle ") + rt.int(pair[1]) + (" Sekunden.")), ("" + ("Timeline up to 48 seconds, now second ") + rt.int(t) + (". Light A flashes every ") + rt.int(pair[0]) + (", light B every ") + rt.int(pair[1]) + (" seconds."))), ((context, size) => {
let left = 34; let right = 16;
function x(second) {
return (left + ((((size.width - left) - right) * second) / 48));
}
let heights = [34, 82];
$L1: for (const second$2 of rt.iter(rt.seq.stride(common, 48, common, true))) {
 if (!((second$2 <= t))) continue;
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect((x(second$2) - 9), 18, 18, 80), 9), rt.alpha(SeqColor_good(), 0.28));
}
Ctx_seqLine(context, rt.point(x(t), 10), rt.point(x(t), 108), SeqColor_marker(), 4);
$L3: for (const $i2 of rt.iter(rt.seq.enumerated([pair[0], pair[1]]))) {
if (!(true)) continue; let row = $i2[0]; let period = $i2[1];
Ctx_seqLabel(context, ((row === 0) ? "A" : "B"), rt.point(14, rt.seq.at(heights, row)), undefined, rt.color.ink, 14, true);
Ctx_seqLine(context, rt.point(x(0), rt.seq.at(heights, row)), rt.point(x(48), rt.seq.at(heights, row)), rt.alpha(rt.color.tertiary, 0.4), 1.5);
$L4: for (const second$3 of rt.iter(rt.seq.stride(0, 48, period, true))) {
 if (!((second$3 <= t))) continue;
let shared = ((second$3 % common) === 0);
Ctx_seqDot(context, rt.point(x(second$3), rt.seq.at(heights, row)), (shared ? SeqColor_good() : SeqColor_point()), ((second$3 === t) ? 7 : 5));
}
}
$L5: for (const second$4 of rt.iter(rt.seq.stride(0, 48, 12, true))) {

Ctx_seqLabel(context, ("" + rt.int(second$4)), rt.point(x(second$4), 126), undefined, undefined, 12);
}
}));
let $__builder2 = SeqSlider(rt.text("Zeit in Sekunden", "Time in seconds"), ("" + rt.int(t) + (" s")), rt.binding(self, "time"), new rt.Range(0, 48, true));
let $__builder3 = SeqStatus((together ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), NumBlinkVisual_status(self, pair, t, common));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", together, ((_u, now) => now));
return $__builder0$2;
}
export function NumBlinkVisual_status(self, pair, t, common) {
if ((t === 0)) {
return rt.text("Start: Beide blitzen zusammen. Wann passiert das zum ersten Mal wieder?", "Start: both flash together. When does this first happen again?");
}
if ((t === common)) {
return ((common === (pair[0] * pair[1])) ? rt.text(("" + ("Sekunde ") + rt.int(t) + (": der erste gemeinsame Blitz. Hier ist es wirklich das Produkt ") + rt.int(pair[0]) + (" · ") + rt.int(pair[1]) + "."), ("" + ("Second ") + rt.int(t) + (": the first shared flash. Here it really is the product ") + rt.int(pair[0]) + (" · ") + rt.int(pair[1]) + ".")) : rt.text(("" + ("Sekunde ") + rt.int(t) + (": der erste gemeinsame Blitz, lange vor ") + rt.int(pair[0]) + (" · ") + rt.int(pair[1]) + (" = ") + rt.int((pair[0] * pair[1])) + "."), ("" + ("Second ") + rt.int(t) + (": the first shared flash, long before ") + rt.int(pair[0]) + (" · ") + rt.int(pair[1]) + (" = ") + rt.int((pair[0] * pair[1])) + ".")));
}
if (((t % common) === 0)) {
return rt.text(("" + ("Sekunde ") + rt.int(t) + (": wieder ein gemeinsamer Blitz. Der erste war aber schon bei ") + rt.int(common) + "."), ("" + ("Second ") + rt.int(t) + (": another shared flash. But the first one came at ") + rt.int(common) + "."));
}
if (((t % pair[0]) === 0)) {
return rt.text(("" + ("Sekunde ") + rt.int(t) + (": Nur Licht A blitzt.")), ("" + ("Second ") + rt.int(t) + (": only light A flashes.")));
}
if (((t % pair[1]) === 0)) {
return rt.text(("" + ("Sekunde ") + rt.int(t) + (": Nur Licht B blitzt.")), ("" + ("Second ") + rt.int(t) + (": only light B flashes.")));
}
return ((t < common) ? rt.text(("" + ("Sekunde ") + rt.int(t) + (": Kein Licht blitzt. Schiebe weiter.")), ("" + ("Second ") + rt.int(t) + (": no light flashes. Keep moving."))) : rt.text(("" + ("Der erste gemeinsame Blitz war bei Sekunde ") + rt.int(common) + "."), ("" + ("The first shared flash was at second ") + rt.int(common) + ".")));
}
export const NumPercentVisual = rt.struct("NumPercentVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "raise", w: 'State', d: () => 0.0 }], { body: (self) => NumPercentVisual_body(self) });
export const NumPercentVisual_discounts = rt.lazy(() => [20, 50]);
export function NumPercentVisual_body(self) {
let discount = rt.seq.at(NumPercentVisual_discounts(), Math.min(Math.max(self.choice, 0), 1));
let low = (100 - discount);
let percent = Math.trunc(self.raise);
let cents = (low * (100 + percent));
let price = (cents / 100);
let added = ((low * percent) / 100);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(NumPercentVisual_discounts(), (($0) => rt.text(("" + rt.int($0) + (" % Rabatt")), ("" + rt.int($0) + (" % off"))))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.raise = 0;
}) }));
let $__builder1 = SeqPlot(200, rt.text(("" + ("Drei Säulen: 100 Euro, ") + rt.int(low) + (" Euro, ") + rt.seqNumber(price) + (" Euro")), ("" + ("Three bars: 100 euros, ") + rt.int(low) + (" euros, ") + rt.seqNumber(price) + (" euros"))), ((context, size) => {
let bottom = (size.height - 28);
let scale = ((bottom - 26) / 165);
let slot = ((size.width - 24) / 3);
let names = [rt.text("vorher", "before"), rt.text("nach Rabatt", "after discount"), rt.text("nach Erhöhung", "after increase")];
let values = [100, low, price];
$L1: for (const k of rt.iter(new rt.Range(0, 3, false))) {

let middle = (12 + (slot * (k + 0.5)));
let height = (scale * rt.seq.at(values, k));
let base = ((k === 2) ? (scale * low) : height);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((middle - 30), (bottom - base), 60, base)), SeqColor_point());
if ((k === 2)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((middle - 30), (bottom - height), 60, (height - base))), SeqColor_marker());
}
Ctx_seqLabel(context, rt.seq.at(names, k), rt.point(middle, (size.height - 13)), undefined, undefined, 12);
Ctx_seqLabel(context, (rt.seqNumber(rt.seq.at(values, k), 2) + " €"), rt.point(middle, (bottom - 16)), undefined, rt.color.white, 14, true);
}
let line = (bottom - (scale * 100));
Ctx_seqLine(context, rt.point((12 + slot), line), rt.point((size.width - 10), line), SeqColor_good(), 2, true);
}));
let $__builder2 = SeqSlider(rt.text("Erhöhung", "Increase"), ("" + rt.int(percent) + (" %")), rt.binding(self, "raise"), new rt.Range(0, 100, true), 5);
let $__builder3;
if ((cents === 10000)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Geschafft: ") + rt.int(percent) + (" % von ") + rt.int(low) + (" Euro sind ") + rt.seqNumber(added) + (" Euro. Damit sind es wieder 100 Euro.")), ("" + ("Done: ") + rt.int(percent) + (" % of ") + rt.int(low) + (" euros are ") + rt.seqNumber(added) + (" euros. That makes 100 euros again."))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((percent === discount)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + rt.int(percent) + (" % von ") + rt.int(low) + (" Euro sind nur ") + rt.seqNumber(added) + (" Euro. Es fehlen noch ") + rt.seqNumber((100 - price)) + (" Euro.")), ("" + rt.int(percent) + (" % of ") + rt.int(low) + (" euros are only ") + rt.seqNumber(added) + (" euros. ") + rt.seqNumber((100 - price)) + (" euros are still missing."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else if ((cents < 10000)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, ((percent === 0) ? rt.text("Der Rabatt ist abgezogen. Schiebe, bis der Preis die grüne Linie trifft.", "The discount is taken off. Move until the price meets the green line.") : rt.text(("" + rt.int(percent) + (" % von ") + rt.int(low) + (" Euro sind ") + rt.seqNumber(added) + (" Euro. Das reicht noch nicht.")), ("" + rt.int(percent) + (" % of ") + rt.int(low) + (" euros are ") + rt.seqNumber(added) + (" euros. That is not enough yet.")))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, rt.v.either(0, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.bad, rt.text("Zu viel: Jetzt ist die Jacke teurer als am Anfang.", "Too much: now the jacket costs more than at the start."));
let $__builder11 = $__builder10;
$__builder3 = rt.v.either(1, rt.v.either(1, $__builder11));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", (cents === 10000), ((_u, now) => now));
return $__builder0$2;
}
export const NumIntervalVisual = rt.struct("NumIntervalVisual", 'view', [{ n: "round", w: 'State', d: () => 0 }, { n: "left", w: 'State', d: () => 1 }, { n: "right", w: 'State', d: () => 1 }], { body: (self) => NumIntervalVisual_body(self) });
export const NumIntervalVisual_Tariff = rt.struct("NumIntervalVisual_Tariff", 'plain', [{ n: "left" }, { n: "right" }, { n: "de" }, { n: "en" }]);
export const NumIntervalVisual_tariffs = rt.lazy(() => [NumIntervalVisual_Tariff(0, 0, "mindestens 2 kg und höchstens 5 kg", "at least 2 kg and at most 5 kg"), NumIntervalVisual_Tariff(1, 0, "mehr als 2 kg und höchstens 5 kg", "more than 2 kg and at most 5 kg"), NumIntervalVisual_Tariff(0, 1, "mindestens 2 kg, aber weniger als 5 kg", "at least 2 kg but less than 5 kg")]);
export function NumIntervalVisual_body(self) {
let index = Math.min(Math.max(self.round, 0), (rt.seq.count(NumIntervalVisual_tariffs()) - 1));
let tariff = rt.seq.at(NumIntervalVisual_tariffs(), index);
let leftClosed = (self.left === 0); let rightClosed = (self.right === 0);
let leftGood = (self.left === tariff.left); let rightGood = (self.right === tariff.right);
let done = (leftGood && rightGood);
let interval = (((leftClosed ? "[" : "(") + "2, 5") + (rightClosed ? "]" : ")"));
let $__builder0$6 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(0, 2, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Tarif ") + rt.int((index + 1)) + (" von 3")), ("" + ("Tariff ") + rt.int((index + 1)) + (" of 3")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text(tariff.de, tariff.en)), rt.appFont(16, "bold")), rt.color.ink), false, true);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqPlot(112, rt.text(("" + ("Zahlengerade, Intervall von 2 bis 5, die 2 gehört ") + (leftClosed ? "" : "nicht ") + ("dazu, die 5 gehört ") + (rightClosed ? "" : "nicht ") + "dazu"), ("" + ("Number line, interval from 2 to 5, 2 is ") + (leftClosed ? "" : "not ") + ("included, 5 is ") + (rightClosed ? "" : "not ") + "included")), ((context, size) => {
let inset = 22; let base = 62;
function x(value) {
return (inset + (((size.width - (2 * inset)) * value) / 7));
}
Ctx_seqLabel(context, interval, rt.point(((x(2) + x(5)) / 2), 27), undefined, (done ? SeqColor_good() : SeqColor_point()), 22, true);
Ctx_seqLine(context, rt.point(8, base), rt.point((size.width - 8), base), rt.color.secondary, 2);
$L1: for (const value$2 of rt.iter(new rt.Range(0, 7, true))) {

Ctx_seqLine(context, rt.point(x(value$2), (base - 6)), rt.point(x(value$2), (base + 6)), rt.color.secondary, 1.5);
Ctx_seqLabel(context, ("" + rt.int(value$2)), rt.point(x(value$2), (base + 26)), undefined, rt.color.ink, 13, ((value$2 === 2) || (value$2 === 5)));
}
Ctx_seqLine(context, rt.point(x(2), base), rt.point(x(5), base), (done ? SeqColor_good() : SeqColor_point()), 7);
$L3: for (const $i2 of rt.iter([[2, leftClosed], [5, rightClosed]])) {
if (!(true)) continue; let value$3 = $i2[0]; let closed = $i2[1];
let point = rt.point(x(value$3), base);
Ctx_seqDot(context, point, (done ? SeqColor_good() : SeqColor_point()), 9);
if ((!closed)) {
Ctx_seqDot(context, point, rt.color.card, 5.5);
}
}
}));
let $__builder2 = rt.v.hstack(0, 12, (() => {
let $__builder0$4 = rt.v.vstack(0, 6, (() => {
let $__builder0$3 = rt.v.color(rt.v.font(rt.v.text(rt.text("Links", "Left")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1$3 = SeqChips(["[2", "(2"], rt.binding(self, "left"));
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder1$5 = rt.v.vstack(0, 6, (() => {
let $__builder0$5 = rt.v.color(rt.v.font(rt.v.text(rt.text("Rechts", "Right")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1$4 = SeqChips(["5]", "5)"], rt.binding(self, "right"));
return rt.v.block($__builder0$5, $__builder1$4);
}));
return rt.v.block($__builder0$4, $__builder1$5);
}));
let $__builder3 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), NumIntervalVisual_status(self, tariff, leftGood, rightGood));
let $__builder4 = null;
if (done) {
let $__builder5 = SeqButton(((index < 2) ? rt.text("Nächster Tarif", "Next tariff") : rt.text("Noch einmal", "Play again")), ((index < 2) ? "arrow.right" : "arrow.counterclockwise"), undefined, (() => {
let next = ((index < 2) ? (index + 1) : 0);
self.round = next;
self.left = (1 - rt.seq.at(NumIntervalVisual_tariffs(), next).left);
self.right = (1 - rt.seq.at(NumIntervalVisual_tariffs(), next).right);
}));
let $__builder6 = $__builder5;
$__builder4 = rt.v.maybe($__builder6);
} else {
$__builder4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "success", done, ((_u, now) => now));
return $__builder0$6;
}
export function NumIntervalVisual_status(self, tariff, leftGood, rightGood) {
if ((!leftGood)) {
return ((tariff.left === 0) ? rt.text("Bei dir fehlt ein Paket mit genau 2 kg. „Mindestens 2“ nimmt es mit.", "You leave out a parcel of exactly 2 kg. “At least 2” includes it.") : rt.text("Bei dir ist ein Paket mit genau 2 kg dabei. „Mehr als 2“ lässt es draußen.", "You include a parcel of exactly 2 kg. “More than 2” leaves it out."));
}
if ((!rightGood)) {
return ((tariff.right === 0) ? rt.text("Links passt es. Rechts fehlt noch ein Paket mit genau 5 kg, denn „höchstens 5“ nimmt es mit.", "The left side is right. On the right a parcel of exactly 5 kg is missing, because “at most 5” includes it.") : rt.text("Links passt es. Rechts ist ein Paket mit genau 5 kg dabei, aber „weniger als 5“ lässt es draußen.", "The left side is right. On the right a parcel of exactly 5 kg is included, but “less than 5” leaves it out."));
}
return rt.text(("" + ("Passt. ") + ((tariff.left === 0) ? "Genau 2 kg gehören dazu" : "Genau 2 kg gehören nicht dazu") + (", ") + ((tariff.right === 0) ? "genau 5 kg gehören dazu" : "genau 5 kg gehören nicht dazu") + "."), ("" + ("That fits. ") + ((tariff.left === 0) ? "Exactly 2 kg is included" : "Exactly 2 kg is not included") + (", ") + ((tariff.right === 0) ? "exactly 5 kg is included" : "exactly 5 kg is not included") + "."));
}
