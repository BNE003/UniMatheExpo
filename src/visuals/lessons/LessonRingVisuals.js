// Erzeugt mit `npm run port-visuals` aus LessonRingVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_x_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function ringRest97(digits) {
return rt.seq.reduce(digits, 0, (($0, $1) => (((10 * $0) + $1) % 97)));
}
export function Ctx_ringCell(self, text, rect, color, ink = rt.color.ink, size = 15, bold = true) {
rt.ctx.fill(self, rt.paths.rounded(rt.paths.empty(), rect, 5), color);
Ctx_seqLabel(self, text, rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, ink, size, bold);
}
export function Ctx_ringArrow(self, a, b, color, width = 2, head = 8) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.max(Math.hypot(dx, dy), 0.001);
let ux = (dx / length); let uy = (dy / length);
let base = rt.point((b.x - (ux * head)), (b.y - (uy * head)));
Ctx_seqLine(self, a, base, color, width);
let half = (head * 0.55);
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, b));
(tip = rt.paths.line(tip, rt.point((base.x - (uy * half)), (base.y + (ux * half)))));
(tip = rt.paths.line(tip, rt.point((base.x + (uy * half)), (base.y - (ux * half)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export const RingRow = rt.struct("RingRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => RingRow_body(self) });
export function RingRow_body(self) {
let $__builder0$2 = rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(4);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(16, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
return $__builder0$2;
}
export const RingScannerVisual = rt.struct("RingScannerVisual", 'view', [{ n: "swap", w: 'State', d: () => 0.0 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => RingScannerVisual_body(self) });
export const RingScannerVisual_code = rt.lazy(() => [2, 0, 8, 6, 3, 8, 5, 9, 6, 7, 5, 0, 1]);
export const RingScannerVisual_hidden = rt.lazy(() => rt.seq.filter(new rt.Range(1, 12, true), (($0) => (Math.abs((rt.seq.at(RingScannerVisual_code(), ($0 - 1)) - rt.seq.at(RingScannerVisual_code(), $0))) === 5))));
export function RingScannerVisual_digits(self) {
let result = RingScannerVisual_code();
let k = Math.trunc(self.swap);
if ((k > 0)) {
(result = rt.seq.swapAt(result, (k - 1), k));
}
return result;
}
export function RingScannerVisual_bars(d) {
let left = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
let parity = ["LLLLLL", "LLGLGG", "LLGGLG", "LLGGGL", "LGLLGG", "LGGLLG", "LGGGLL", "LGLGLG", "LGLGGL", "LGGLGL"];
function flip(s) {
return rt.seq.joined(rt.seq.map(s, (($0) => (($0 === "0") ? "1" : "0"))));
}
let text = "101";
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(rt.seq.at(parity, rt.seq.at(d, 0))))) {
if (!(true)) continue; let i = $i1[0]; let kind = $i1[1];
let pattern = rt.seq.at(left, rt.seq.at(d, (i + 1)));
(text = (text + ((kind === "L") ? pattern : rt.seq.joined(rt.seq.reversed(flip(pattern))))));
}
(text = (text + "01010"));
$L3: for (const i$2 of rt.iter(new rt.Range(7, 12, true))) {

(text = (text + flip(rt.seq.at(left, rt.seq.at(d, i$2)))));
}
(text = (text + "101"));
return rt.seq.map(text, (($0$2) => ($0$2 === "1")));
}
export function RingScannerVisual_body(self) {
let k = Math.trunc(self.swap);
let d = RingScannerVisual_digits(self);
let sum = rt.seq.reduce(rt.seq.enumerated(d), 0, (($0, $1) => ($0 + ($1[1] * ((($1[0] % 2) === 0) ? 1 : 3)))));
let passes = ((sum % 10) === 0);
let $__builder0$2 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(172, (rt.text("Strichcode mit den Ziffern ", "Barcode with the digits ") + rt.seq.joined(rt.seq.map(d, ((value) => rt.int(value))), " ")), ((context, size) => {
let bars = RingScannerVisual_bars(d);
let unit = ((size.width - 40) / rt.seq.count(bars));
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(bars))) {
if (!(true)) continue; let i = $i1[0]; let dark = $i1[1]; if (!(dark)) continue;
let rect = rt.rect((20 + (i * unit)), 14, (unit + 0.3), 66);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect), rt.color.ink);
}
let step = ((size.width - 14) / 13);
$L3: for (const i$2 of rt.iter(new rt.Range(0, 13, false))) {

let rect$2 = rt.rect(((7 + (i$2 * step)) + 1.5), 92, (step - 3), 32);
let moved = ((k > 0) && ((i$2 === (k - 1)) || (i$2 === k)));
Ctx_ringCell(context, ("" + rt.int(rt.seq.at(d, i$2))), rect$2, (moved ? SeqColor_marker() : rt.color.card), (moved ? rt.color.navy : rt.color.ink), 17);
Ctx_seqLabel(context, (((i$2 % 2) === 0) ? "·1" : "·3"), rt.point(((r) => r.x + r.width / 2)(rect$2), 137), undefined, undefined, 12, ((i$2 % 2) === 1));
}
Ctx_seqLabel(context, (rt.text("Summe ", "Sum ") + ("" + rt.int(sum))), rt.point((size.width / 2), 157), undefined, (passes ? SeqColor_good() : SeqColor_bad()), 14, true);
}));
let $__builder1 = SeqSlider(rt.text("Nachbarn tauschen", "Swap neighbours"), ((k === 0) ? rt.text("nichts vertauscht", "nothing swapped") : rt.text(("" + ("Stelle ") + rt.int(k) + (" und ") + rt.int((k + 1))), ("" + ("Places ") + rt.int(k) + (" and ") + rt.int((k + 1))))), rt.binding(self, "swap"), new rt.Range(0, 12, true));
let $__builder2;
if ((k === 0)) {
let $__builder3 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Der richtige Code. Die Summe ") + rt.int(sum) + (" endet auf 0, die Kasse piept. Vertausche jetzt zwei Nachbarn.")), ("" + ("The correct code. The sum ") + rt.int(sum) + (" ends in 0, the scanner beeps. Now swap two neighbours."))));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, rt.v.either(0, $__builder4));
} else if (passes) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, (rt.text(("" + ("Falscher Code, aber die Summe ") + rt.int(sum) + (" endet auf 0. Die Kasse merkt nichts. ")), ("" + ("Wrong code, but the sum ") + rt.int(sum) + (" ends in 0. The scanner notices nothing. "))) + ((rt.seq.count(self.found) === rt.seq.count(RingScannerVisual_hidden())) ? rt.text("Du hast beide Lücken gefunden. Was haben die Paare 3, 8 und 5, 0 gemeinsam?", "You found both gaps. What do the pairs 3, 8 and 5, 0 have in common?") : rt.text("Es gibt noch einen solchen Dreher.", "There is one more swap like this."))));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(0, rt.v.either(1, $__builder6));
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Die Summe ") + rt.int(sum) + (" endet nicht auf 0. Die Kasse meldet einen Fehler.")), ("" + ("The sum ") + rt.int(sum) + (" does not end in 0. The scanner reports an error."))));
let $__builder8 = $__builder7;
$__builder2 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
})), Math.trunc(self.swap), undefined, ((_u, now) => {
if (rt.seq.contains(RingScannerVisual_hidden(), now)) {
(($t4) => (self.found = $t4[0], $t4[1]))(rt.sets.insert(self.found, now));
}
})), "selection", Math.trunc(self.swap));
return $__builder0$2;
}
export const RingSignVisual = rt.struct("RingSignVisual", 'view', [{ n: "guess", w: 'State', d: () => (-1.0) }], { body: (self) => RingSignVisual_body(self) });
export function RingSignVisual_body(self) {
let w = Math.trunc(self.guess);
let end = (w - 1);
let fits = (end === 0);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = RingRow(rt.text("Erst die Klammer", "Bracket first"), "(−1) · 0 = 0", SeqColor_good());
let $__builder1 = RingRow(rt.text("Erst verteilen", "Distribute first"), ((("−1 + " + ((w < 0) ? (("(" + rt.seqNumber(w)) + ")") : ("" + rt.int(w)))) + " = ") + rt.seqNumber(end)), (fits ? SeqColor_good() : SeqColor_bad()));
let $__builder2 = SeqPlot(150, rt.text(("" + ("Zahlengerade, der zweite Weg endet bei ") + rt.int(end)), ("" + ("Number line, the second way ends at ") + rt.int(end))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.6), 1.6, true), new rt.Range(0, 1, true), size, 12);
let y = 104;
Ctx_seqLine(context, rt.point(8, y), rt.point((size.width - 8), y), rt.color.tertiary, 2);
$L1: for (const n of rt.iter(new rt.Range((-3), 1, true))) {

let x = SeqScale_x_2(scale, n);
Ctx_seqLine(context, rt.point(x, (y - 5)), rt.point(x, (y + 5)), rt.color.tertiary, 2);
Ctx_seqLabel(context, rt.seqNumber(n), rt.point(x, (y + 22)), undefined, undefined, 13, true);
}
let zero = SeqScale_x_2(scale, 0); let minus = SeqScale_x_2(scale, (-1)); let stop = SeqScale_x_2(scale, end);
Ctx_ringArrow(context, rt.point(zero, 72), rt.point(minus, 72), SeqColor_point(), 4, 11);
Ctx_seqLabel(context, "(−1) · 1", rt.point(((zero + minus) / 2), 58), undefined, SeqColor_point(), 13, true);
if ((w !== 0)) {
Ctx_ringArrow(context, rt.point(minus, 36), rt.point(stop, 36), SeqColor_marker(), 4, 11);
}
Ctx_seqLabel(context, "(−1) · (−1)", rt.point(((minus + stop) / 2), 20), undefined, rt.color.ink, 13, true);
Ctx_seqDot(context, rt.point(zero, y), SeqColor_good(), 6, true);
if ((!fits)) {
Ctx_seqDot(context, rt.point(stop, y), SeqColor_bad(), 6);
}
}));
let $__builder3 = SeqSlider(rt.text("Festlegung für (−1) · (−1)", "Your choice for (−1) · (−1)"), rt.seqNumber(w), rt.binding(self, "guess"), new rt.Range((-2), 2, true));
let $__builder4;
if (fits) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Nur bei 1 kommen beide Wege bei 0 an. Du hattest gar keine Wahl.", "Only with 1 do both ways arrive at 0. You never had a choice."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Der eine Weg ergibt 0, der andere ") + rt.seqNumber(end) + (". Mit dieser Festlegung ist das Distributivgesetz kaputt.")), ("" + ("One way gives 0, the other ") + rt.seqNumber(end) + (". This choice breaks the distributive law."))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", fits, ((_u, now) => now));
return $__builder0$2;
}
export const RingIbanVisual = rt.struct("RingIbanVisual", 'view', [{ n: "position", w: 'State', d: () => 3.0 }], { body: (self) => RingIbanVisual_body(self) });
export const RingIbanVisual_digits = rt.lazy(() => [3, 7, 0, 4, 0, 0, 4, 4, 0, 5, 3, 2, 0, 1, 3, 0, 0, 0, 1, 3, 1, 4, 8, 9]);
export function RingIbanVisual_body(self) {
let k = Math.trunc(self.position);
let before = ringRest97([...rt.iter(rt.seq.prefix(RingIbanVisual_digits(), (k - 1)))]);
let digit = rt.seq.at(RingIbanVisual_digits(), (k - 1));
let joined = ((10 * before) + digit);
let rest = (joined % 97);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(104, rt.text(("" + ("24 Ziffern, davon ") + rt.int(k) + (" verarbeitet")), ("" + ("24 digits, ") + rt.int(k) + (" of them processed"))), ((context, size) => {
let step = ((size.width - 16) / 12);
$L1: for (const i of rt.iter(new rt.Range(0, 24, false))) {

let rect = rt.rect(((8 + ((i % 12) * step)) + 1.5), ((i < 12) ? 14 : 56), (step - 3), 34);
let color = ((i === (k - 1)) ? SeqColor_marker() : ((i < k) ? rt.alpha(SeqColor_point(), 0.22) : rt.color.card));
Ctx_ringCell(context, ("" + rt.int(rt.seq.at(RingIbanVisual_digits(), i))), rect, color, ((i === (k - 1)) ? rt.color.navy : ((i < k) ? rt.color.ink : rt.color.tertiary)), 17);
}
}));
let $__builder1 = RingRow(rt.text("Rest bisher", "Remainder so far"), ("" + rt.int(before)));
let $__builder2 = RingRow(rt.text(("" + ("Ziffer ") + rt.int(digit) + (" anhängen")), ("" + ("Append digit ") + rt.int(digit))), ("" + ("10 · ") + rt.int(before) + (" + ") + rt.int(digit) + (" = ") + rt.int(joined)));
let $__builder3 = RingRow(rt.text("Neuer Rest modulo 97", "New remainder modulo 97"), ("" + rt.int(rest)), SeqColor_point());
let $__builder4 = SeqSlider(rt.text("Verarbeitete Ziffern", "Digits processed"), rt.text(("" + rt.int(k) + (" von 24")), ("" + rt.int(k) + (" of 24"))), rt.binding(self, "position"), new rt.Range(1, 24, true));
let $__builder5;
if ((k === 24)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Am Ende bleibt der Rest 1. Diese IBAN besteht die Prüfung, und du hast nie mit einer Zahl über 1000 gerechnet.", "The final remainder is 1. This IBAN passes, and you never used a number above 1000."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((k === 1)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Die erste Ziffer ist ") + rt.int(digit) + (", das ist auch der erste Rest. Hänge die nächste Ziffer an.")), ("" + ("The first digit is ") + rt.int(digit) + (", which is also the first remainder. Append the next digit."))));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Die ersten ") + rt.int(k) + (" Ziffern bilden eine Zahl mit dem Rest ") + rt.int(rest) + (". Mehr musst du dir für den nächsten Schritt nicht merken.")), ("" + ("The first ") + rt.int(k) + (" digits form a number with remainder ") + rt.int(rest) + (". That is all you need for the next step."))));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", k);
return $__builder0$2;
}
export const RingTableVisual = rt.struct("RingTableVisual", 'view', [{ n: "n", w: 'State', d: () => 6.0 }], { body: (self) => RingTableVisual_body(self) });
export function RingTableVisual_body(self) {
let m = Math.trunc(self.n);
let zeros = rt.seq.flatMap(new rt.Range(1, m, false), ((a) => rt.seq.map(rt.seq.filter(new rt.Range(1, m, false), (($0) => (((a * $0) % m) === 0))), (($0$2) => [a, $0$2]))));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(318, rt.text(("" + ("Multiplikationstafel modulo ") + rt.int(m) + (" mit ") + rt.int(rt.seq.count(zeros)) + (" Nullen")), ("" + ("Multiplication table modulo ") + rt.int(m) + (" with ") + rt.int(rt.seq.count(zeros)) + (" zeros"))), ((context, size) => {
let cell = Math.min(40, ((Math.min(size.width, size.height) - 12) / m));
let left = ((size.width - (cell * m)) / 2);
let top = ((size.height - (cell * m)) / 2);
let font = ((cell < 30) ? 13 : 16);
function rect(row, column) {
return rt.rect(((left + (column * cell)) + 1), ((top + (row * cell)) + 1), (cell - 2), (cell - 2));
}
Ctx_seqLabel(context, "·", rt.point(((r) => r.x + r.width / 2)(rect(0, 0)), ((r) => r.y + r.height / 2)(rect(0, 0))), undefined, undefined, 18, true);
$L1: for (const a$2 of rt.iter(new rt.Range(1, m, false))) {

Ctx_seqLabel(context, ("" + rt.int(a$2)), rt.point(((r) => r.x + r.width / 2)(rect(0, a$2)), ((r) => r.y + r.height / 2)(rect(0, a$2))), undefined, SeqColor_point(), font, true);
Ctx_seqLabel(context, ("" + rt.int(a$2)), rt.point(((r) => r.x + r.width / 2)(rect(a$2, 0)), ((r) => r.y + r.height / 2)(rect(a$2, 0))), undefined, SeqColor_point(), font, true);
$L2: for (const b of rt.iter(new rt.Range(1, m, false))) {

let value = ((a$2 * b) % m);
Ctx_ringCell(context, ("" + rt.int(value)), rect(a$2, b), ((value === 0) ? SeqColor_bad() : rt.color.card), ((value === 0) ? rt.color.white : rt.color.ink), font, (value === 0));
}
}
}));
let $__builder1 = SeqSlider(rt.text("Rechnen modulo n", "Working modulo n"), ("" + ("n = ") + rt.int(m)), rt.binding(self, "n"), new rt.Range(2, 12, true));
let $__builder2;
{ let $c3, first; if (($c3 = rt.seq.first(zeros), true) && $c3 != null && (first = $c3, true)) {
let $__builder3 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + rt.int(first[0]) + (" · ") + rt.int(first[1]) + (" = ") + rt.int((first[0] * first[1])) + (", und das ist 0 modulo ") + rt.int(m) + (". Dabei ist kein Faktor 0.")), ("" + rt.int(first[0]) + (" · ") + rt.int(first[1]) + (" = ") + rt.int((first[0] * first[1])) + (", which is 0 modulo ") + rt.int(m) + (". Yet neither factor is 0."))));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Bei n = ") + rt.int(m) + (" steht nirgends eine 0. Suche die anderen n ohne 0. Was haben sie gemeinsam?")), ("" + ("For n = ") + rt.int(m) + (" there is no 0 anywhere. Find the other n without a 0. What do they have in common?"))));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(1, $__builder6);
} }
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", m);
return $__builder0$2;
}
export const RingHitVisual = rt.struct("RingHitVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 2.0 }], { body: (self) => RingHitVisual_body(self) });
export const RingHitVisual_moduli = rt.lazy(() => [12, 9, 7]);
export function RingHitVisual_divisor(self, x, y) {
return ((y === 0) ? x : RingHitVisual_divisor(self, y, (x % y)));
}
export function RingHitVisual_body(self) {
let n = rt.seq.at(RingHitVisual_moduli(), self.choice);
let factor = Math.min(Math.trunc(self.a), (n - 1));
let images = rt.seq.map(new rt.Range(0, n, false), (($0) => ((factor * $0) % n)));
let hits = rt.set(images);
let d = RingHitVisual_divisor(self, factor, n);
let inverse = rt.seq.firstIndex(images, 1);
let $__builder0$2 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(RingHitVisual_moduli(), (($0$2) => ("" + ("\\(\\mathbb{Z}/") + rt.int($0$2) + ("\\)")))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(200, rt.text(("" + ("Mal ") + rt.int(factor) + (" modulo ") + rt.int(n) + (" trifft ") + rt.int(rt.seq.count(hits)) + (" von ") + rt.int(n) + (" Plätzen")), ("" + ("Times ") + rt.int(factor) + (" modulo ") + rt.int(n) + (" hits ") + rt.int(rt.seq.count(hits)) + (" of ") + rt.int(n) + (" places"))), ((context, size) => {
let step = ((size.width - 16) / n);
let side = Math.min((step - 3), 30);
function x(k) {
return (8 + ((k + 0.5) * step));
}
function box(k$2, y) {
return rt.rect((x(k$2) - (side / 2)), (y - (side / 2)), side, side);
}
Ctx_seqLabel(context, "x", rt.point(10, 14), rt.unit.leading, undefined, 13, true);
Ctx_seqLabel(context, ("" + rt.int(factor) + (" · x")), rt.point(10, 187), rt.unit.leading, undefined, 13, true);
$L1: for (const k$3 of rt.iter(new rt.Range(0, n, false))) {

let color = ((rt.seq.at(images, k$3) === 1) ? SeqColor_good() : (((d > 1) && (rt.seq.at(images, k$3) === 0)) ? SeqColor_bad() : rt.alpha(SeqColor_point(), 0.55)));
let wide = (((rt.seq.at(images, k$3) === 1) || ((d > 1) && (rt.seq.at(images, k$3) === 0))) ? 3 : 1.8);
Ctx_ringArrow(context, rt.point(x(k$3), (42 + (side / 2))), rt.point(x(rt.seq.at(images, k$3)), (156 - (side / 2))), color, wide, 8);
}
$L2: for (const k$4 of rt.iter(new rt.Range(0, n, false))) {

Ctx_ringCell(context, ("" + rt.int(k$4)), box(k$4, 42), rt.alpha(SeqColor_point(), 0.2), undefined, 14);
let hit = rt.seq.contains(hits, k$4);
let color$2 = ((!hit) ? rt.color.card : ((k$4 === 1) ? SeqColor_good() : ((d > 1) ? rt.alpha(SeqColor_bad(), 0.35) : rt.alpha(SeqColor_point(), 0.2))));
Ctx_ringCell(context, ("" + rt.int(k$4)), box(k$4, 156), color$2, ((!hit) ? rt.color.tertiary : ((k$4 === 1) ? rt.color.white : rt.color.ink)), 14, hit);
}
}));
let $__builder2 = SeqSlider(rt.text("Faktor a", "Factor a"), ("" + ("a = ") + rt.int(factor)), rt.binding(self, "a"), new rt.Range(1, (n - 1), true));
let $__builder3;
{ let $c3, inverse$2; if (($c3 = inverse, true) && $c3 != null && (inverse$2 = $c3, true)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Jeder Platz wird genau einmal getroffen, auch die 1: ") + rt.int(factor) + (" · ") + rt.int(inverse$2) + (" = ") + rt.int((factor * inverse$2)) + (" ≡ 1.")), ("" + ("Every place is hit exactly once, including 1: ") + rt.int(factor) + (" · ") + rt.int(inverse$2) + (" = ") + rt.int((factor * inverse$2)) + (" ≡ 1."))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Je ") + rt.int(d) + (" Pfeile landen auf demselben Platz. Getroffen werden nur die Vielfachen von ") + rt.int(d) + (", die 1 nie.")), ("" + rt.int(d) + (" arrows at a time land on the same place. Only the multiples of ") + rt.int(d) + (" are hit, never 1."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
} }
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), self.choice, undefined, ((_u, now) => self.a = Math.min(self.a, (rt.seq.at(RingHitVisual_moduli(), now) - 1)))), "selection", factor);
return $__builder0$2;
}
export const RingPowersVisual = rt.struct("RingPowersVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 3.0 }], { body: (self) => RingPowersVisual_body(self) });
export const RingPowersVisual_moduli = rt.lazy(() => [10, 7, 15]);
export function RingPowersVisual_path(self, a, n) {
let result = [1];
$L1: while (true) {

let next = ((rt.seq.at(result, (rt.seq.count(result) - 1)) * a) % n);
if (rt.seq.contains(result, next)) {
return rt.seq.concat(result, [next]);
}
(result = rt.seq.append(result, next));
}
}
export function RingPowersVisual_body(self) {
let n = rt.seq.at(RingPowersVisual_moduli(), self.choice);
let base = Math.min(Math.trunc(self.a), (n - 1));
let stations = RingPowersVisual_path(self, base, n);
let returns = rt.eq(rt.seq.last(stations), 1);
let phi = rt.seq.at([4, 6, 8], self.choice);
let $__builder0$2 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(RingPowersVisual_moduli(), (($0) => ("" + ("\\(\\mathbb{Z}/") + rt.int($0) + ("\\)")))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(250, (rt.text(("" + ("Potenzen von ") + rt.int(base) + (" modulo ") + rt.int(n) + (": ")), ("" + ("Powers of ") + rt.int(base) + (" modulo ") + rt.int(n) + (": "))) + rt.seq.joined(rt.seq.map(stations, ((value) => rt.int(value))), ", ")), ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2));
function place(k, radius) {
let angle = ((((2 * Math.PI) * k) / n) - (Math.PI / 2));
return rt.point((center.x + (radius * Math.cos(angle))), (center.y + (radius * Math.sin(angle))));
}
let radius$2 = 100;
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - radius$2), (center.y - radius$2), (2 * radius$2), (2 * radius$2))), rt.alpha(rt.color.tertiary, 0.5), 1.5);
let color = (returns ? SeqColor_good() : SeqColor_bad());
$L2: for (const $i1 of rt.iter(rt.seq.zip(stations, rt.seq.dropFirst(stations)))) {
if (!(true)) continue; let p = $i1[0]; let q = $i1[1]; if (!((p !== q))) continue;
let from = place(p, radius$2); let to = place(q, radius$2);
let length = Math.max(Math.hypot((to.x - from.x), (to.y - from.y)), 1);
let cut = (17 / length);
let start = rt.point((from.x + ((to.x - from.x) * cut)), (from.y + ((to.y - from.y) * cut)));
let stop = rt.point((to.x - ((to.x - from.x) * cut)), (to.y - ((to.y - from.y) * cut)));
Ctx_ringArrow(context, start, stop, color, 2.5, 10);
}
$L3: for (const k$2 of rt.iter(new rt.Range(0, n, false))) {

let point = place(k$2, radius$2);
let visited = rt.seq.contains(stations, k$2);
let fill = ((k$2 === 1) ? SeqColor_marker() : (visited ? color : rt.color.card));
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - 14), (point.y - 14), 28, 28));
rt.ctx.fill(context, circle, fill);
rt.ctx.stroke(context, circle, rt.color.border, 1);
Ctx_seqLabel(context, ("" + rt.int(k$2)), point, undefined, ((k$2 === 1) ? rt.color.navy : (visited ? rt.color.white : rt.color.secondary)), 14, true);
}
}));
let $__builder2 = rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.joined(rt.seq.map(stations, ((value$2) => rt.int(value$2))), " → ")), rt.appFont(15, "bold"))), rt.color.ink), 1), 0.6), undefined, undefined, Infinity);
let $__builder3 = SeqSlider(rt.text("Immer wieder mal a", "Times a, again and again"), ("" + ("a = ") + rt.int(base)), rt.binding(self, "a"), new rt.Range(1, (n - 1), true));
let $__builder4;
if (returns) {
let steps = (rt.seq.count(stations) - 1);
let $__builder5 = SeqStatus(SeqStatus_Mood.good, ((steps === 1) ? rt.text("Mal 1 ändert nichts. Der Weg bleibt auf der 1 stehen.", "Times 1 changes nothing. The path stays at 1.") : (rt.text(("" + ("Nach ") + rt.int(steps) + (" Schritten ist der Weg wieder bei 1. ")), ("" + ("After ") + rt.int(steps) + (" steps the path is back at 1. "))) + ((steps === phi) ? rt.text("So viele Einheiten gibt es hier insgesamt.", "That is the total number of units here.") : rt.text(("" + rt.int(steps) + (" teilt ") + rt.int(phi) + (", die Anzahl der Einheiten.")), ("" + rt.int(steps) + (" divides ") + rt.int(phi) + (", the number of units.")))))));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Der Weg verlässt die 1 und kommt nie zurück. ") + rt.int(base) + (" hat mit ") + rt.int(n) + (" einen gemeinsamen Teiler.")), ("" + ("The path leaves 1 and never returns. ") + rt.int(base) + (" shares a common divisor with ") + rt.int(n) + ".")));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), self.choice, undefined, ((_u, now) => self.a = Math.min(self.a, (rt.seq.at(RingPowersVisual_moduli(), now) - 1)))), "selection", base);
return $__builder0$2;
}
export const RingMatrixVisual = rt.struct("RingMatrixVisual", 'view', [{ n: "first", w: 'State', d: () => 1 }, { n: "second", w: 'State', d: () => 2 }], { body: (self) => RingMatrixVisual_body(self) });
export const RingMatrixVisual_matrices = rt.lazy(() => [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [2, 0, 0, 2]]);
export const RingMatrixVisual_titles = rt.lazy(() => rt.seq.map(RingMatrixVisual_matrices(), (($0) => ("" + ("\\(\\begin{pmatrix} ") + rt.int(rt.seq.at($0, 0)) + (" & ") + rt.int(rt.seq.at($0, 1)) + (" \\\\ ") + rt.int(rt.seq.at($0, 2)) + (" & ") + rt.int(rt.seq.at($0, 3)) + (" \\end{pmatrix}\\)")))));
export function RingMatrixVisual_product(self, a, b) {
return [((rt.seq.at(a, 0) * rt.seq.at(b, 0)) + (rt.seq.at(a, 1) * rt.seq.at(b, 2))), ((rt.seq.at(a, 0) * rt.seq.at(b, 1)) + (rt.seq.at(a, 1) * rt.seq.at(b, 3))), ((rt.seq.at(a, 2) * rt.seq.at(b, 0)) + (rt.seq.at(a, 3) * rt.seq.at(b, 2))), ((rt.seq.at(a, 2) * rt.seq.at(b, 1)) + (rt.seq.at(a, 3) * rt.seq.at(b, 3)))];
}
export function RingMatrixVisual_body(self) {
let ab = RingMatrixVisual_product(self, rt.seq.at(RingMatrixVisual_matrices(), self.first), rt.seq.at(RingMatrixVisual_matrices(), self.second));
let ba = RingMatrixVisual_product(self, rt.seq.at(RingMatrixVisual_matrices(), self.second), rt.seq.at(RingMatrixVisual_matrices(), self.first));
let zeroAB = rt.seq.every(ab, (($0) => ($0 === 0))); let zeroBA = rt.seq.every(ba, (($0$2) => ($0$2 === 0)));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Matrix A", "Matrix A")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips(RingMatrixVisual_titles(), rt.binding(self, "first"));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Matrix B", "Matrix B")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder3 = SeqChips(RingMatrixVisual_titles(), rt.binding(self, "second"));
let $__builder4 = SeqPlot(142, ("" + ("AB = ") + rt.str(ab) + (", BA = ") + rt.str(ba)), ((context, size) => {
$L2: for (const $i1 of rt.iter(rt.seq.enumerated([ab, ba]))) {
if (!(true)) continue; let index = $i1[0]; let entries = $i1[1];
let middle = (size.width * ((index === 0) ? 0.27 : 0.73));
Ctx_seqLabel(context, ((index === 0) ? "A · B" : "B · A"), rt.point(middle, 18), undefined, rt.color.ink, 15, true);
$L3: for (const i of rt.iter(new rt.Range(0, 4, false))) {

let rect = rt.rect(((middle - 41) + ((i % 2) * 42)), (36 + (Math.trunc(i / 2) * 46)), 40, 44);
let same = (rt.seq.at(ab, i) === rt.seq.at(ba, i));
Ctx_ringCell(context, ("" + rt.int(rt.seq.at(entries, i))), rect, (same ? rt.color.card : rt.alpha(SeqColor_bad(), 0.35)), undefined, 18);
}
$L4: for (const side of rt.iter([(-1.0), 1.0])) {

let x = (middle + (side * 50));
let bracket = rt.paths.empty();
(bracket = rt.paths.move(bracket, rt.point((x - (side * 6)), 34)));
(bracket = rt.paths.line(bracket, rt.point(x, 34)));
(bracket = rt.paths.line(bracket, rt.point(x, 128)));
(bracket = rt.paths.line(bracket, rt.point((x - (side * 6)), 128)));
rt.ctx.stroke(context, bracket, rt.color.ink, 2);
}
}
}));
let $__builder5;
if ((zeroAB && (!zeroBA))) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Gefunden: AB ist die Nullmatrix, BA nicht. Kein Faktor ist 0, und die Reihenfolge entscheidet.", "Found: AB is the zero matrix, BA is not. Neither factor is 0, and the order decides."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((zeroAB && zeroBA)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text("Eine Matrix, die nicht 0 ist, hat das Quadrat 0. Gesucht ist aber AB = 0 mit BA ≠ 0.", "A nonzero matrix has square 0. But we are looking for AB = 0 with BA ≠ 0."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else if (rt.eq(ab, ba)) {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, ((self.first === self.second) ? rt.text("Zweimal dieselbe Matrix. Da kann die Reihenfolge nichts ändern.", "The same matrix twice. The order cannot matter here.") : rt.text("Hier ist AB = BA. Das Doppelte der Einheitsmatrix verdoppelt nur alle Einträge.", "Here AB = BA. Twice the identity matrix just doubles every entry.")));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, rt.v.either(0, $__builder11));
} else {
let $__builder12 = SeqStatus(SeqStatus_Mood.neutral, rt.text("AB und BA unterscheiden sich in den orangen Einträgen. Finde ein Paar mit AB = 0, aber BA ≠ 0.", "AB and BA differ in the orange entries. Find a pair with AB = 0 but BA ≠ 0."));
let $__builder13 = $__builder12;
$__builder5 = rt.v.either(1, rt.v.either(1, $__builder13));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", (zeroAB && (!zeroBA)), ((_u, now) => now));
return $__builder0$2;
}
export const RingSwapVisual = rt.struct("RingSwapVisual", 'view', [{ n: "swap", w: 'State', d: () => 1.0 }], { body: (self) => RingSwapVisual_body(self) });
export const RingSwapVisual_code = rt.lazy(() => [8, 9, 3, 7, 0, 4, 0, 0, 4, 4, 0, 5, 3, 2, 0, 1, 3, 0, 0, 0]);
export function RingSwapVisual_rest(self, d) {
return ringRest97(rt.seq.concat(rt.seq.concat([...rt.iter(rt.seq.dropFirst(d, 2))], [1, 3, 1, 4]), rt.seq.prefix(d, 2)));
}
export function RingSwapVisual_body(self) {
let k = Math.trunc(self.swap);
let left = rt.seq.at(RingSwapVisual_code(), (k - 1)); let right = rt.seq.at(RingSwapVisual_code(), k);
let typed = rt.seq.map(rt.seq.indices(RingSwapVisual_code()), (($0) => (($0 === (k - 1)) ? right : (($0 === k) ? left : rt.seq.at(RingSwapVisual_code(), $0)))));
let result = RingSwapVisual_rest(self, typed);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(112, rt.text(("" + ("IBAN richtig und mit vertauschten Stellen ") + rt.int(k) + (" und ") + rt.int((k + 1))), ("" + ("IBAN correct and with places ") + rt.int(k) + (" and ") + rt.int((k + 1)) + (" swapped"))), ((context, size) => {
let step = ((size.width - 20) / 24.6);
function x(i) {
let character = (i + 2); let gap = Math.trunc((i + 2) / 4);
return (10 + (((character + (gap * 0.5)) + 0.5) * step));
}
$L2: for (const $i1 of rt.iter(rt.seq.enumerated([RingSwapVisual_code(), typed]))) {
if (!(true)) continue; let line = $i1[0]; let digits = $i1[1];
let y = ((line === 0) ? 38 : 88);
Ctx_seqLabel(context, ((line === 0) ? rt.text("richtig", "correct") : rt.text("getippt", "typed")), rt.point(10, (y - 21)), rt.unit.leading, undefined, 12, true);
Ctx_seqLabel(context, "D", rt.point(x((-2)), y), undefined, undefined, 15, true);
Ctx_seqLabel(context, "E", rt.point(x((-1)), y), undefined, undefined, 15, true);
$L3: for (const i$2 of rt.iter(rt.seq.indices(digits))) {

let moved = ((i$2 === (k - 1)) || (i$2 === k));
if (moved) {
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect((x(i$2) - (step / 2)), (y - 11), step, 22), 3), ((line === 0) ? rt.alpha(SeqColor_point(), 0.22) : SeqColor_marker()));
}
Ctx_seqLabel(context, ("" + rt.int(rt.seq.at(digits, i$2))), rt.point(x(i$2), y), undefined, ((moved && (line === 1)) ? rt.color.navy : rt.color.ink), 15, true);
}
}
}));
let $__builder1 = RingRow(rt.text("Vertauscht", "Swapped"), ("" + rt.int(left) + rt.int(right) + (" → ") + rt.int(right) + rt.int(left)));
let $__builder2 = RingRow(rt.text("Rest modulo 97", "Remainder modulo 97"), ("" + rt.int(result)), ((result === 1) ? ((left === right) ? rt.color.ink : SeqColor_bad()) : SeqColor_good()));
let $__builder3 = SeqSlider(rt.text("Ziffern hinter DE", "Digits after DE"), rt.text(("" + ("Stelle ") + rt.int(k) + (" und ") + rt.int((k + 1))), ("" + ("Places ") + rt.int(k) + (" and ") + rt.int((k + 1)))), rt.binding(self, "swap"), new rt.Range(1, 19, true));
let $__builder4;
if ((left === right)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Zwei gleiche Ziffern. Vertauschen ändert nichts, das ist kein Fehler.", "Two equal digits. Swapping them changes nothing, so this is no error."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Der Rest ist ") + rt.int(result) + (" statt 1. Der Dreher fällt auf. Findest du einen, der durchrutscht?")), ("" + ("The remainder is ") + rt.int(result) + (" instead of 1. The swap is noticed. Can you find one that slips through?"))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", k);
return $__builder0$2;
}
