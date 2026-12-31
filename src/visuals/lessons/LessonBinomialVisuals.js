// Erzeugt mit `npm run port-visuals` aus LessonBinomialVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function binoChoose(n, k) {
if (!((k > 0) && (k < n))) {
return 1;
}
let result = 1;
$L1: for (const i of rt.iter(new rt.Range(1, Math.min(k, (n - k)), true))) {

result = Math.trunc((result * ((n - i) + 1)) / i);
}
return result;
}
export const binoPrizes = rt.lazy(() => [500, 80, 20, 10, 4, 4, 4, 10, 20, 80, 500]);
export function binoPower(base, exponent) {
if (!((exponent > 0))) {
return "";
}
let digits = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
return ((exponent === 1) ? base : (base + rt.seq.at(digits, exponent)));
}
export const BinoLegend = rt.struct("BinoLegend", 'view', [], { body: (self) => BinoLegend_body(self) });
export function BinoLegend_body(self) {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text("Unter jedem Fach: die Nummer, fett darunter der Preis in €", "Below each slot: its number, and in bold the prize in €")), rt.appFont(13)), rt.color.secondary), false, true);
return $__builder0;
}
export const BinoReadout = rt.struct("BinoReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => BinoReadout_body(self) });
export function BinoReadout_body(self) {
let $__builder0$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(20, "display")), self.color), 1), 0.6);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
return $__builder0$2;
}
export function Ctx_binoArea(self, rect, color, text = "", dashed = false) {
if (!((rect.width > 0.5) && (rect.height > 0.5))) {
return;
}
let path = rt.paths.rect(rt.paths.empty(), rect);
rt.ctx.fill(self, path, rt.alpha(color, (dashed ? 0.12 : (rt.eq(color, SeqColor_marker()) ? 0.5 : 0.32))));
rt.ctx.stroke(self, path, color, rt.strokeStyle(2, undefined, undefined, undefined, (dashed ? [5, 4] : [])));
let needed = ((rt.seq.count(text) * 9) + 4);
if ((!(text === "")) && (rect.height > 18) && (rect.width > needed)) {
Ctx_seqLabel(self, text, rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, rt.color.ink, 15, true);
}
}
export const BinoBoardVisual = rt.struct("BinoBoardVisual", 'view', [{ n: "slot", w: 'State', d: () => 5.0 }, { n: "counts", w: 'State', d: () => rt.seq.repeat(0, 11) }, { n: "path", w: 'State', d: () => [] }], { body: (self) => BinoBoardVisual_body(self) });
export function BinoBoardVisual_total(self) {
return rt.seq.reduce(self.counts, 0, ((lhs, rhs) => (lhs + rhs)));
}
export function BinoBoardVisual_drop(self, balls) {
$L2: for (const $i1 of rt.iter(new rt.Range(0, balls, false))) {

let jumps = rt.seq.map(new rt.Range(0, 10, false), ((_u) => (Math.random() < 0.5)));
(self.counts = rt.setAt(self.counts, rt.seq.count(rt.seq.filter(jumps, (($0$2) => $0$2))), (rt.seq.at(self.counts, rt.seq.count(rt.seq.filter(jumps, (($0) => $0)))) + 1)));
self.path = jumps;
}
}
export function BinoBoardVisual_body(self) {
let k = Math.trunc(self.slot);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(300, rt.text(("" + ("Nagelbrett mit zehn Reihen und elf Fächern, ") + rt.int(BinoBoardVisual_total(self)) + (" Kugeln gefallen")), ("" + ("Peg board with ten rows and eleven slots, ") + rt.int(BinoBoardVisual_total(self)) + (" balls dropped"))), ((context, size) => BinoBoardVisual_drawBoard(self, context, size, k)));
let $__builder1 = BinoLegend();
let $__builder2 = SeqSlider(rt.text("Dein Fach", "Your slot"), rt.text(("" + ("Fach ") + rt.int(k)), ("" + ("Slot ") + rt.int(k))), rt.binding(self, "slot"), new rt.Range(0, 10, true));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("1 Kugel", "1 ball"), "circle.fill", (BinoBoardVisual_total(self) < 5000), (() => BinoBoardVisual_drop(self, 1)));
let $__builder1$2 = SeqButton(rt.text("200 Kugeln", "200 balls"), "circle.hexagongrid.fill", (BinoBoardVisual_total(self) < 5000), (() => BinoBoardVisual_drop(self, 200)));
let $__builder2$2 = null;
if ((BinoBoardVisual_total(self) > 0)) {
let $__builder3 = SeqResetButton((() => {
self.counts = rt.seq.repeat(0, 11);
self.path = [];
}));
let $__builder4 = $__builder3;
$__builder2$2 = rt.v.maybe($__builder4);
} else {
$__builder2$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder4$2 = BinoBoardVisual_status(self, k);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4$2);
})), "light", BinoBoardVisual_total(self));
return $__builder0$3;
}
export function BinoBoardVisual_drawBoard(self, context, size, selected) {
let step = ((size.width - 8) / 11);
let middle = (size.width / 2);
let rowHeight = 14;
let floor = (size.height - 38);
function peg(row, right) {
return rt.point((middle + ((right - (row / 2)) * step)), (16 + (row * rowHeight)));
}
let column = rt.rect((peg(10, selected).x - (step / 2)), (16 + (10 * rowHeight)), step, ((size.height - 16) - (10 * rowHeight)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), column), rt.alpha(SeqColor_marker(), 0.28));
$L1: for (const row$2 of rt.iter(new rt.Range(0, 10, false))) {

$L2: for (const right$2 of rt.iter(new rt.Range(0, row$2, true))) {

Ctx_seqDot(context, peg(row$2, right$2), rt.color.tertiary, 2.6);
}
}
let highest = Math.max((rt.seq.max(self.counts) ?? 0), 5);
$L3: for (const k of rt.iter(new rt.Range(0, 10, true))) {

let height = ((78 * rt.seq.at(self.counts, k)) / highest);
let x = peg(10, k).x;
let bar = rt.rect(((x - (step / 2)) + 3), (floor - height), (step - 6), height);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), bar, 3), ((k === selected) ? SeqColor_point() : rt.alpha(SeqColor_point(), 0.4)));
Ctx_seqLabel(context, ("" + rt.int(k)), rt.point(x, (floor + 10)), undefined, rt.color.secondary, 11);
Ctx_seqLabel(context, ("" + rt.int(rt.seq.at(binoPrizes(), k))), rt.point(x, (floor + 25)), undefined, rt.color.ink, 12, true);
}
Ctx_seqLine(context, rt.point(4, floor), rt.point((size.width - 4), floor), rt.color.tertiary, 1.5);
if (!((!rt.seq.isEmpty(self.path)))) {
return;
}
let right$3 = 0;
let line = rt.paths.empty();
(line = rt.paths.move(line, peg(0, 0)));
$L5: for (const $i4 of rt.iter(rt.seq.enumerated(self.path))) {
if (!(true)) continue; let row$3 = $i4[0]; let jump = $i4[1];
(right$3 = (right$3 + (jump ? 1 : 0)));
(line = rt.paths.line(line, peg((row$3 + 1), right$3)));
}
rt.ctx.stroke(context, line, rt.color.ink, rt.strokeStyle(2.5, "round", "round"));
Ctx_seqDot(context, peg(10, right$3), rt.color.ink, 5);
}
export function BinoBoardVisual_status(self, k) {
if (!((BinoBoardVisual_total(self) > 0))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Wähle ein Fach und lass Kugeln fallen. Lohnt es sich auf Dauer?", "Pick a slot and drop some balls. Does it pay off in the long run?"));
}
let back = (rt.seq.at(self.counts, k) * rt.seq.at(binoPrizes(), k));
let de = ("" + ("Fach ") + rt.int(k) + (" wurde ") + rt.int(rt.seq.at(self.counts, k)) + ("-mal getroffen. Bei ") + rt.int(BinoBoardVisual_total(self)) + (" € Einsatz hättest du ") + rt.int(back) + (" € zurück. "));
let en = ("" + ("Slot ") + rt.int(k) + (" was hit ") + rt.int(rt.seq.at(self.counts, k)) + (" times. For a stake of ") + rt.int(BinoBoardVisual_total(self)) + (" € you would get ") + rt.int(back) + (" € back. "));
if ((BinoBoardVisual_total(self) < 200)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text((de + "Das sagt noch fast nichts, lass mehr Kugeln fallen."), (en + "That says almost nothing yet, drop more balls.")));
}
if ((back === BinoBoardVisual_total(self))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text((de + "Genau null auf null. Vergleiche mit anderen Fächern."), (en + "Exactly break-even. Compare with other slots.")));
}
if ((BinoBoardVisual_total(self) >= 5000)) {
return SeqStatus(((back > BinoBoardVisual_total(self)) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), rt.text((de + "Selbst jetzt kann noch Zufall im Spiel sein. Sicher wirst du erst durch Zählen."), (en + "Even now chance may play a part. Only counting will make you sure.")));
}
return ((back > BinoBoardVisual_total(self)) ? SeqStatus(SeqStatus_Mood.good, rt.text((de + "Glück oder ein guter Preis? Lass noch mehr fallen."), (en + "Luck or a good prize? Drop some more."))) : SeqStatus(SeqStatus_Mood.bad, rt.text((de + "Pech oder ein schlechter Preis? Vergleiche mit anderen Fächern."), (en + "Bad luck or a bad prize? Compare with other slots."))));
}
export const BinoSquareVisual = rt.struct("BinoSquareVisual", 'view', [{ n: "a", w: 'State', d: () => 8.0 }], { body: (self) => BinoSquareVisual_body(self) });
export function BinoSquareVisual_body(self) {
let p = Math.trunc(self.a); let q = (10 - Math.trunc(self.a));
let missing = ((2 * p) * q);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(262, rt.text(("" + ("Quadrat mit Seite 10, geteilt in ") + rt.int(p) + (" und ") + rt.int(q)), ("" + ("Square with side 10, split into ") + rt.int(p) + (" and ") + rt.int(q))), ((context, size) => {
let side = 214;
let left = (((size.width - side) / 2) + 8);
let top = 14;
let cut = ((side * p) / 10);
let rest = (side - cut);
Ctx_binoArea(context, rt.rect(left, (top + rest), cut, cut), SeqColor_point(), ("" + ("a² = ") + rt.int((p * p))));
Ctx_binoArea(context, rt.rect((left + cut), top, rest, rest), SeqColor_good(), ((rest > 62) ? ("" + ("b² = ") + rt.int((q * q))) : "b²"));
Ctx_binoArea(context, rt.rect((left + cut), (top + rest), rest, cut), SeqColor_bad(), "ab");
Ctx_binoArea(context, rt.rect(left, top, cut, rest), SeqColor_bad(), "ab");
if ((p > 0)) {
Ctx_seqLabel(context, "a", rt.point((left + (cut / 2)), ((top + side) + 14)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "a", rt.point((left - 14), ((top + rest) + (cut / 2))), undefined, SeqColor_point(), 15, true);
}
if ((q > 0)) {
Ctx_seqLabel(context, "b", rt.point(((left + cut) + (rest / 2)), ((top + side) + 14)), undefined, SeqColor_good(), 15, true);
Ctx_seqLabel(context, "b", rt.point((left - 14), (top + (rest / 2))), undefined, SeqColor_good(), 15, true);
}
}));
let $__builder1 = SeqSlider("a", ("" + ("a = ") + rt.int(p) + (",  b = ") + rt.int(q)), rt.binding(self, "a"), new rt.Range(0, 10, true));
let $__builder2 = BinoReadout("a² + b²", ("" + rt.int((p * p)) + (" + ") + rt.int((q * q)) + (" = ") + rt.int((100 - missing))));
let $__builder3 = BinoReadout(rt.text("vergessen: 2ab", "forgotten: 2ab"), ("" + ("2 · ") + rt.int(p) + (" · ") + rt.int(q) + (" = ") + rt.int(missing)), ((missing === 0) ? rt.color.ink : SeqColor_bad()));
let $__builder4;
if ((missing === 0)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Hier fehlt nichts, weil eine der beiden Zahlen null ist.", "Nothing is missing here, because one of the two numbers is zero."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((p === 5)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text("Mehr kann man nicht vergessen: 50 von 100, die Hälfte der ganzen Fläche.", "You cannot forget more than this: 50 out of 100, half of the whole area."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Ohne die orangen Rechtecke fehlen ") + rt.int(missing) + (" von 100. Geht es noch schlimmer?")), ("" + ("Without the orange rectangles, ") + rt.int(missing) + (" out of 100 are missing. Can it get worse?"))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", p);
return $__builder0$2;
}
export const BinoCutVisual = rt.struct("BinoCutVisual", 'view', [{ n: "b", w: 'State', d: () => 3.0 }, { n: "turn", w: 'State', d: () => 0.0 }], { body: (self) => BinoCutVisual_body(self) });
export function BinoCutVisual_body(self) {
let q = Math.trunc(self.b);
let isDone = (self.turn > 0.99);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(236, (isDone ? rt.text(("" + ("Rechteck, ") + rt.int((10 + q)) + (" breit und ") + rt.int((10 - q)) + (" hoch")), ("" + ("Rectangle, ") + rt.int((10 + q)) + (" wide and ") + rt.int((10 - q)) + (" high"))) : rt.text(("" + ("Quadrat mit Seite 10, aus dem eine Ecke mit Seite ") + rt.int(q) + (" fehlt")), ("" + ("Square with side 10 and a missing corner of side ") + rt.int(q)))), ((context, size) => BinoCutVisual_drawPieces(self, context, size, q, isDone)));
let $__builder1 = SeqSlider(rt.text("Ecke wegschneiden (a = 10)", "Cut away a corner (a = 10)"), ("" + ("b = ") + rt.int(q)), rt.binding(self, "b"), new rt.Range(1, 6, true));
let $__builder2 = SeqSlider(rt.text("Streifen umlegen", "Move the strip"), ("" + rt.int(Math.trunc(rt.round((self.turn * 100)))) + (" %")), rt.binding(self, "turn"), new rt.Range(0, 1, true), 0.05);
let $__builder3;
if (isDone) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Ein Rechteck: ") + rt.int((10 + q)) + (" breit, ") + rt.int((10 - q)) + (" hoch, Fläche ") + rt.int((10 + q)) + (" · ") + rt.int((10 - q)) + (" = ") + rt.int((100 - (q * q))) + (". Genau so viel wie 100 − ") + rt.int((q * q)) + "."), ("" + ("A rectangle: ") + rt.int((10 + q)) + (" wide, ") + rt.int((10 - q)) + (" high, area ") + rt.int((10 + q)) + (" · ") + rt.int((10 - q)) + (" = ") + rt.int((100 - (q * q))) + (". Exactly as much as 100 − ") + rt.int((q * q)) + ".")));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Farbig sind noch 100 − ") + rt.int((q * q)) + (" = ") + rt.int((100 - (q * q))) + (". Schiebe den unteren Regler nach rechts: Was für eine Figur entsteht?")), ("" + ("The coloured area is 100 − ") + rt.int((q * q)) + (" = ") + rt.int((100 - (q * q))) + (". Move the lower slider to the right: which shape appears?"))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", isDone, ((_u, now) => now));
return $__builder0$2;
}
export function BinoCutVisual_drawPieces(self, context, size, q, isDone) {
let unit = Math.min(((size.width - 44) / 16), ((size.height - 44) / 10));
let left = 32;
let floor = (size.height - 28);
function rect(x, y, w, h) {
return rt.rect((left + (x * unit)), (floor - ((y + h) * unit)), (w * unit), (h * unit));
}
let rest = (10 - q);
if ((!isDone)) {
Ctx_binoArea(context, rect(rest, rest, q, q), SeqColor_bad(), "b²", true);
}
Ctx_binoArea(context, rect(0, 0, 10, rest), SeqColor_point());
let t = self.turn;
let startX = (rest / 2); let startY = (10 - (q / 2));
let endX = (10 + (q / 2)); let endY = (rest / 2);
let x$2 = (startX + ((endX - startX) * t));
let y$2 = (startY + ((endY - startY) * t));
let strip = context;
(strip = rt.ctx.translate(strip, (left + (x$2 * unit)), (floor - (y$2 * unit))));
(strip = rt.ctx.rotate(strip, ((90 * self.turn) * Math.PI / 180)));
let shape = rt.paths.rect(rt.paths.empty(), rt.rect((((-rest) * unit) / 2), (((-q) * unit) / 2), (rest * unit), (q * unit)));
rt.ctx.fill(strip, shape, rt.alpha(SeqColor_marker(), 0.75));
rt.ctx.stroke(strip, shape, rt.alpha(rt.color.navy, 0.7), 2);
if (isDone) {
Ctx_seqLabel(context, "a + b", rt.point((left + (((10 + q) * unit) / 2)), (floor + 14)), undefined, rt.color.ink, 15, true);
Ctx_seqLabel(context, "a − b", rt.point((left + (5 * unit)), (floor - ((rest * unit) / 2))), undefined, rt.color.ink, 15, true);
Ctx_seqLine(context, rt.point((left + (5 * unit)), ((floor - ((rest * unit) / 2)) + 11)), rt.point((left + (5 * unit)), (floor - 3)), rt.color.ink, 1.5);
Ctx_seqLine(context, rt.point((left + (5 * unit)), ((floor - ((rest * unit) / 2)) - 11)), rt.point((left + (5 * unit)), ((floor - (rest * unit)) + 3)), rt.color.ink, 1.5);
} else {
Ctx_seqLabel(context, "a", rt.point((left + (5 * unit)), (floor + 14)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "a", rt.point((left - 15), (floor - (5 * unit))), undefined, SeqColor_point(), 15, true);
}
}
export const BinoCompleteVisual = rt.struct("BinoCompleteVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "right", w: 'State', d: () => 1.0 }], { body: (self) => BinoCompleteVisual_body(self) });
export const BinoCompleteVisual_factors = rt.lazy(() => [4, 6, 8]);
export function BinoCompleteVisual_body(self) {
let p = rt.seq.at(BinoCompleteVisual_factors(), self.choice);
let top = (p - self.right);
let isSquare = (Math.abs((self.right - top)) < 0.01);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(BinoCompleteVisual_factors(), (($0) => ("" + ("\\(x^2 + ") + rt.int($0) + ("x\\)")))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.right = 1;
}) }));
let $__builder1 = SeqPlot(256, rt.text(("" + ("Quadrat x mal x mit Streifen der Breite ") + rt.seqNumber(self.right) + (" rechts und ") + rt.seqNumber(top) + (" oben")), ("" + ("Square x by x with strips of width ") + rt.seqNumber(self.right) + (" on the right and ") + rt.seqNumber(top) + (" on top"))), ((context, size) => {
let unit = (212 / (6 + p));
let x = (6 * unit);
let wide = (self.right * unit);
let high = (top * unit);
let left = ((size.width - 212) / 2);
let floor = (size.height - 28);
Ctx_binoArea(context, rt.rect(left, (floor - x), x, x), SeqColor_point(), "x²");
Ctx_binoArea(context, rt.rect((left + x), (floor - x), wide, x), SeqColor_marker(), (rt.seqNumber(self.right) + "x"));
Ctx_binoArea(context, rt.rect(left, ((floor - x) - high), x, high), SeqColor_marker(), (rt.seqNumber(top) + "x"));
Ctx_binoArea(context, rt.rect((left + x), ((floor - x) - high), wide, high), (isSquare ? SeqColor_good() : SeqColor_bad()), (isSquare ? rt.seqNumber((self.right * top)) : "?"), true);
Ctx_seqLabel(context, "x", rt.point((left + (x / 2)), (floor + 14)), undefined, SeqColor_point(), 15, true);
Ctx_seqLabel(context, "x", rt.point((left - 14), (floor - (x / 2))), undefined, SeqColor_point(), 15, true);
if ((self.right > 0)) {
Ctx_seqLabel(context, rt.seqNumber(self.right), rt.point(((left + x) + (wide / 2)), (floor + 14)), undefined, rt.color.ink, 14, true);
}
if ((top > 0)) {
Ctx_seqLabel(context, rt.seqNumber(top), rt.point((left - 16), ((floor - x) - (high / 2))), undefined, rt.color.ink, 14, true);
}
}));
let $__builder2 = SeqSlider(rt.text("Breite des rechten Streifens", "Width of the right strip"), rt.seqNumber(self.right), rt.binding(self, "right"), new rt.Range(0, p, true), 0.5);
let $__builder3;
if (isSquare) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Beide Streifen sind ") + rt.seqNumber(self.right) + (" breit. Zum Quadrat mit der Seite x + ") + rt.seqNumber(self.right) + (" fehlt nur die Ecke ") + rt.seqNumber(self.right) + (" · ") + rt.seqNumber(self.right) + (" = ") + rt.seqNumber((self.right * self.right)) + "."), ("" + ("Both strips are ") + rt.seqNumber(self.right) + (" wide. All that is missing from the square with side x + ") + rt.seqNumber(self.right) + (" is the corner ") + rt.seqNumber(self.right) + (" · ") + rt.seqNumber(self.right) + (" = ") + rt.seqNumber((self.right * self.right)) + ".")));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Die Figur ist ") + BinoCompleteVisual_side(self, self.right) + (" breit und ") + BinoCompleteVisual_side(self, top) + (" hoch. Auch mit einer Ecke wird daraus kein Quadrat.")), ("" + ("The figure is ") + BinoCompleteVisual_side(self, self.right) + (" wide and ") + BinoCompleteVisual_side(self, top) + (" high. Adding the corner does not give a square."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", isSquare, ((_u, now) => now));
return $__builder0$2;
}
export function BinoCompleteVisual_side(self, width) {
return ((width === 0) ? "x" : ("x + " + rt.seqNumber(width)));
}
export const BinoTriangleVisual = rt.struct("BinoTriangleVisual", 'view', [{ n: "row", w: 'State', d: () => 2.0 }, { n: "place", w: 'State', d: () => 1.0 }], { body: (self) => BinoTriangleVisual_body(self) });
export function BinoTriangleVisual_body(self) {
let n = Math.trunc(self.row); let k = Math.min(Math.trunc(self.place), Math.trunc(self.row));
let value = binoChoose(n, k);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(268, rt.text(("" + ("Pascalsches Dreieck bis Zeile ") + rt.int(n) + (", Platz ") + rt.int(k) + (" hat ") + rt.int(value) + (" Wege")), ("" + ("Pascal's triangle up to row ") + rt.int(n) + (", place ") + rt.int(k) + (" has ") + rt.int(value) + (" paths"))), ((context, size) => {
let step = Math.min(40, ((size.width - 10) / 8));
function center(r, c) {
return rt.point(((size.width / 2) + ((c - (r / 2)) * step)), (20 + (r * 32.5)));
}
if ((k > 0)) {
Ctx_seqLine(context, center((n - 1), (k - 1)), center(n, k), SeqColor_point(), 3);
}
if ((k < n)) {
Ctx_seqLine(context, center((n - 1), k), center(n, k), SeqColor_point(), 3);
}
$L1: for (const r$2 of rt.iter(new rt.Range(0, n, true))) {

$L2: for (const c$2 of rt.iter(new rt.Range(0, r$2, true))) {

let isChosen = ((r$2 === n) && (c$2 === k));
let isParent = ((r$2 === (n - 1)) && ((c$2 === k) || (c$2 === (k - 1))));
let color = (isChosen ? SeqColor_marker() : (isParent ? SeqColor_point() : rt.color.card));
Ctx_seqDot(context, center(r$2, c$2), color, 14);
Ctx_seqLabel(context, ("" + rt.int(binoChoose(r$2, c$2))), center(r$2, c$2), undefined, (isChosen ? rt.color.navy : (isParent ? rt.color.white : rt.color.ink)), 14, true);
}
}
}));
let $__builder1 = SeqSlider(rt.text("Zeile (Reihen Nägel)", "Row (rows of pegs)"), ("" + ("n = ") + rt.int(n)), ({ get: (() => self.row), set: (($0) => {
self.row = $0;
self.place = Math.min(self.place, $0);
}) }), new rt.Range(1, 7, true));
let $__builder2 = SeqSlider(rt.text("Platz (Sprünge nach rechts)", "Place (jumps to the right)"), ("" + ("k = ") + rt.int(k)), rt.binding(self, "place"), new rt.Range(0, self.row, true));
let $__builder3 = rt.v.fixed(rt.v.lineSpacing(rt.v.color(rt.v.font(rt.v.text(BinoTriangleVisual_expansion(self, n)), rt.appFont(16, "semibold")), rt.color.ink), 4), false, true);
let $__builder4;
if ((n === 1)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Nach einem Nagel gibt es nur links oder rechts, je ein Weg. Nimm eine Reihe dazu.", "After one peg there is only left or right, one path each. Add another row."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if (((k === 0) || (k === n))) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Am Rand gibt es nur einen Weg: immer ") + ((k === 0) ? "links" : "rechts") + (". Geh nach innen.")), ("" + ("On the edge there is only one path: always ") + ((k === 0) ? "left" : "right") + (". Move inwards."))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let from = binoChoose((n - 1), (k - 1)); let other = binoChoose((n - 1), k);
let $__builder9 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Von links oben kommen ") + rt.int(from) + (", von rechts oben ") + rt.int(other) + (". Zusammen ") + rt.int(from) + (" + ") + rt.int(other) + (" = ") + rt.int(value) + (" Wege.")), ("" + ("From the upper left come ") + rt.int(from) + (", from the upper right ") + rt.int(other) + (". Together ") + rt.int(from) + (" + ") + rt.int(other) + (" = ") + rt.int(value) + (" paths."))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", value);
return $__builder0$2;
}
export function BinoTriangleVisual_expansion(self, n) {
let terms = rt.seq.map(new rt.Range(0, n, true), ((k) => {
let factor = binoChoose(n, k);
return ((((factor === 1) ? "" : ("" + rt.int(factor))) + binoPower("a", (n - k))) + binoPower("b", k));
}));
return ((binoPower("(a + b)", n) + " = ") + rt.seq.joined(terms, " + "));
}
export const BinoChooseVisual = rt.struct("BinoChooseVisual", 'view', [{ n: "picks", w: 'State', d: () => 0 }, { n: "found", w: 'State', d: () => rt.set([0]) }], { body: (self) => BinoChooseVisual_body(self) });
export function BinoChooseVisual_word(self, mask) {
return rt.seq.joined(rt.seq.map(new rt.Range(0, 4, false), (($0) => ((((mask >> $0) & 1) === 1) ? "b" : "a"))));
}
export function BinoChooseVisual_column(self, k) {
return rt.seq.filter(new rt.Range(0, 16, false), (($0) => (rt.seq.contains(self.found, $0) && ([...($0).toString(2)].filter((c) => c === "1").length === k))));
}
export function BinoChooseVisual_term(self, k) {
return (binoPower("a", (4 - k)) + binoPower("b", k));
}
export function BinoChooseVisual_body(self) {
let $__builder0$10 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0$4 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((bracket) => {
let $__builder0$2 = rt.v.flex(rt.v.hstack(undefined, 1, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.label("("), rt.appFont(20, "medium")), rt.color.secondary);
let $__builder1 = BinoChooseVisual_letter(self, bracket, false);
let $__builder2 = BinoChooseVisual_letter(self, bracket, true);
let $__builder3 = rt.v.color(rt.v.font(rt.v.label(")"), rt.appFont(20, "medium")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), undefined, undefined, Infinity);
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder1$3 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.hstack(0, 6, (() => {
let $__builder0$8 = rt.v.each(new rt.Range(0, 4, true), (($k2) => $k2), ((k) => {
let $__builder0$7 = rt.v.flex(rt.v.vstack(undefined, 5, (() => {
let $__builder0$5 = rt.v.color(rt.v.font(rt.v.text(BinoChooseVisual_term(self, k)), rt.appFont(15, "bold")), rt.color.ink);
let $__builder1$2 = rt.v.each(BinoChooseVisual_column(self, k), (($k3) => $k3), ((mask) => {
let $__builder0$6 = rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.text(BinoChooseVisual_word(self, mask)), rt.appFont(14, "bold")), ((mask === self.picks) ? rt.color.navy : rt.color.ink)), undefined, undefined, Infinity, 24), rt.v.fill(rt.v.rounded(7), ((mask === self.picks) ? rt.color.brandYellow : rt.color.card)));
return $__builder0$6;
}));
return rt.v.block($__builder0$5, $__builder1$2);
})), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.top);
return $__builder0$7;
}));
return $__builder0$8;
})), 10), undefined, undefined, undefined, 218, undefined, undefined, rt.al.top), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$3 = rt.v.hstack(undefined, 12, (() => {
let $__builder0$9 = BinoReadout(rt.text("Gefunden", "Found"), rt.text(("" + rt.int(rt.seq.count(self.found)) + (" von 16")), ("" + rt.int(rt.seq.count(self.found)) + (" of 16"))));
let $__builder1$4 = null;
if ((rt.seq.count(self.found) > 1)) {
let $__builder2$2 = SeqResetButton((() => {
self.picks = 0;
self.found = rt.set([0]);
}));
let $__builder3$2 = $__builder2$2;
$__builder1$4 = rt.v.maybe($__builder3$2);
} else {
$__builder1$4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$9, $__builder1$4);
}));
let $__builder3$3 = BinoChooseVisual_status(self);
return rt.v.block($__builder0$4, $__builder1$3, $__builder2$3, $__builder3$3);
})), "light", rt.seq.count(self.found)), "success", (rt.seq.count(BinoChooseVisual_column(self, 2)) === 6), ((_u, now) => now));
return $__builder0$10;
}
export function BinoChooseVisual_letter(self, bracket, isB) {
let isOn = ((((self.picks >> bracket) & 1) === 1) === isB);
return rt.v.a11yTraits(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => {
self.picks = (isB ? (self.picks | (1 << bracket)) : (self.picks & (~(1 << bracket))));
(($t1) => (self.found = $t1[0], $t1[1]))(rt.sets.insert(self.found, self.picks));
}))), (() => {
let $__builder0 = rt.v.background(rt.v.frame(rt.v.color(rt.v.font(rt.v.label((isB ? "b" : "a")), rt.appFont(18, "bold")), (isOn ? rt.color.navy : rt.color.secondary)), 28, 44), rt.v.fill(rt.v.rounded(9), (isOn ? rt.color.brandYellow : rt.color.background)));
return $__builder0;
})), rt.text(("" + ("Klammer ") + rt.int((bracket + 1)) + (", ") + (isB ? "b" : "a")), ("" + ("Bracket ") + rt.int((bracket + 1)) + (", ") + (isB ? "b" : "a")))), (isOn ? "selected" : []));
}
export function BinoChooseVisual_status(self) {
let middle = rt.seq.count(BinoChooseVisual_column(self, 2));
if ((rt.seq.count(self.found) === 16)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Alle 16 Produkte. Die Säulen sind 1, 4, 6, 4 und 1 hoch, das ist Zeile 4 des Dreiecks.", "All 16 products. The columns are 1, 4, 6, 4 and 1 high, which is row 4 of the triangle."));
}
if ((middle === 6)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Sechs Wege zu a²b², mehr gibt es nicht. Findest du auch die übrigen Produkte?", "Six ways to get a²b², and there are no more. Can you find the remaining products too?"));
}
let k = [...(self.picks).toString(2)].filter((c) => c === "1").length;
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Du hast ") + BinoChooseVisual_word(self, self.picks) + (" gewählt, das ist ") + BinoChooseVisual_term(self, k) + (". Wege zu a²b² bisher: ") + rt.int(middle) + "."), ("" + ("You picked ") + BinoChooseVisual_word(self, self.picks) + (", which is ") + BinoChooseVisual_term(self, k) + (". Ways to get a²b² so far: ") + rt.int(middle) + ".")));
}
export const BinoPrizeVisual = rt.struct("BinoPrizeVisual", 'view', [{ n: "slot", w: 'State', d: () => 5.0 }, { n: "seen", w: 'State', d: () => rt.set([5]) }], { body: (self) => BinoPrizeVisual_body(self) });
export function BinoPrizeVisual_body(self) {
let k = Math.trunc(self.slot);
let ways = binoChoose(10, k);
let back = (ways * rt.seq.at(binoPrizes(), k));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(232, rt.text(("" + ("Fach ") + rt.int(k) + (": ") + rt.int(ways) + (" Wege mal ") + rt.int(rt.seq.at(binoPrizes(), k)) + (" Euro sind ") + rt.int(back) + (" Euro, Einsatz 1024 Euro")), ("" + ("Slot ") + rt.int(k) + (": ") + rt.int(ways) + (" paths times ") + rt.int(rt.seq.at(binoPrizes(), k)) + (" euros are ") + rt.int(back) + (" euros, stake 1024 euros"))), ((context, size) => {
let step = ((size.width - 8) / 11);
let floor = (size.height - 38);
let scale = ((floor - 26) / 1200);
$L1: for (const j of rt.iter(new rt.Range(0, 10, true))) {

let x = (4 + ((j + 0.5) * step));
let amount = (binoChoose(10, j) * rt.seq.at(binoPrizes(), j));
let height = (amount * scale);
if ((j === k)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect((x - (step / 2)), 0, step, size.height)), rt.alpha(SeqColor_marker(), 0.28));
}
Ctx_seqLabel(context, ("" + rt.int(j)), rt.point(x, (floor + 10)), undefined, rt.color.secondary, 11);
Ctx_seqLabel(context, ("" + rt.int(rt.seq.at(binoPrizes(), j))), rt.point(x, (floor + 25)), undefined, rt.color.ink, 12, true);
if (!(rt.seq.contains(self.seen, j))) {
continue $L1;
}
let color = ((amount > 1024) ? SeqColor_good() : SeqColor_point());
let bar = rt.rect(((x - (step / 2)) + 3), (floor - height), (step - 6), height);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), bar, 3), ((j === k) ? color : rt.alpha(color, 0.45)));
}
let y = (floor - (1024 * scale));
Ctx_seqLine(context, rt.point(4, y), rt.point((size.width - 4), y), SeqColor_bad(), undefined, true);
Ctx_seqLabel(context, rt.text("Einsatz 1024 €", "Stake 1024 €"), rt.point(8, 11), rt.unit.leading, SeqColor_bad(), 12, true);
Ctx_seqLine(context, rt.point(4, floor), rt.point((size.width - 4), floor), rt.color.tertiary, 1.5);
}));
let $__builder1 = BinoLegend();
let $__builder2 = SeqSlider(rt.text("Fach", "Slot"), ("" + ("k = ") + rt.int(k)), ({ get: (() => self.slot), set: (($0) => {
self.slot = $0;
(($t2) => (self.seen = $t2[0], $t2[1]))(rt.sets.insert(self.seen, Math.trunc($0)));
}) }), new rt.Range(0, 10, true));
let $__builder3 = BinoReadout(rt.text("Wege · Preis", "Paths · prize"), ("" + rt.int(ways) + (" · ") + rt.int(rt.seq.at(binoPrizes(), k)) + (" € = ") + rt.int(back) + (" €")), ((back > 1024) ? SeqColor_good() : rt.color.ink));
let $__builder4;
if ((back > 1024)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Hier hat sich der Betreiber verrechnet: ") + rt.int(back) + (" € zurück bei 1024 € Einsatz, im Schnitt ") + rt.int((back - 1024)) + (" € Gewinn.")), ("" + ("This is where the owner miscalculated: ") + rt.int(back) + (" € back for a stake of 1024 €, a profit of ") + rt.int((back - 1024)) + (" € on average."))));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Im Schnitt fehlen dir ") + rt.int((1024 - back)) + (" € auf 1024 Spiele. Hier verdient der Betreiber.")), ("" + ("On average you lose ") + rt.int((1024 - back)) + (" € in 1024 games. Here the owner makes money."))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (back > 1024), ((_u, now) => now));
return $__builder0$2;
}
export const BinoOrderVisual = rt.struct("BinoOrderVisual", 'view', [{ n: "angle", w: 'State', d: () => 45.0 }], { body: (self) => BinoOrderVisual_body(self) });
export const BinoOrderVisual_mast = rt.lazy(() => rt.point(0, 1));
export const BinoOrderVisual_cloth = rt.lazy(() => [rt.point(0, 1), rt.point(0.55, 0.8), rt.point(0, 0.6)]);
export function BinoOrderVisual_turned(p, degrees) {
let t = ((degrees * Math.PI) / 180);
let c = Math.cos(t); let s = Math.sin(t);
let px = p.x; let py = p.y;
return rt.point(((px * c) - (py * s)), ((px * s) + (py * c)));
}
export function BinoOrderVisual_mirrored(p) {
return rt.point((-p.x), p.y);
}
export function BinoOrderVisual_body(self) {
let degrees = Math.trunc(self.angle);
let isSame = ((degrees % 180) === 0);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0 = BinoOrderVisual_panel(self, rt.text("erst drehen", "turn first"), rt.text("dann spiegeln", "then mirror"), isSame, (($0) => BinoOrderVisual_mirrored(BinoOrderVisual_turned($0, self.angle))));
let $__builder1 = BinoOrderVisual_panel(self, rt.text("erst spiegeln", "mirror first"), rt.text("dann drehen", "then turn"), isSame, (($0$2) => BinoOrderVisual_turned(BinoOrderVisual_mirrored($0$2), self.angle)));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqSlider(rt.text("Drehwinkel (gegen die Uhr)", "Angle (anticlockwise)"), ("" + rt.int(degrees) + ("°")), rt.binding(self, "angle"), new rt.Range(0, 360, true), 15);
let $__builder2;
if (isSame) {
let $__builder3 = SeqStatus(SeqStatus_Mood.good, ((degrees === 180) ? rt.text("Bei 180° ist die Reihenfolge egal. Beide Fahnen stehen gleich.", "At 180° the order does not matter. Both flags end up the same.") : rt.text("Gar nicht oder ganz herum gedreht: Dann ist die Reihenfolge egal. Gibt es noch einen Winkel?", "Not turned at all, or turned all the way round: then the order cannot matter. Is there another angle?")));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, rt.text("Dieselben zwei Bewegungen, aber zwei verschiedene Ergebnisse. Bei welchem Winkel stimmen sie überein?", "The same two moves, but two different results. At which angle do they agree?"));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(1, $__builder6);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
})), "success", isSame, ((_u, now) => now));
return $__builder0$3;
}
export function BinoOrderVisual_panel(self, first, second, isSame, move) {
return rt.v.flex(rt.v.vstack(undefined, 6, (() => {
let $__builder0 = rt.v.fixed(rt.v.textAlign(rt.v.color(rt.v.font(rt.v.text(((first + ",\n") + second)), rt.appFont(14, "semibold")), rt.color.secondary), 0.5), false, true);
let $__builder1 = SeqPlot(156, (((first + ", ") + second) + ("" + (", ") + rt.int(Math.trunc(self.angle)) + ("°"))), ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2));
let radius = 62;
function place(p) {
return rt.point((center.x + (radius * p.x)), (center.y - (radius * p.y)));
}
Ctx_seqLine(context, rt.point(center.x, 4), rt.point(center.x, (size.height - 4)), rt.alpha(rt.color.tertiary, 0.7), 1.5, true);
function flag(map, color, width) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(BinoOrderVisual_cloth(), (($0) => place(map($0))))));
(path = rt.paths.close(path));
rt.ctx.fill(context, path, color);
Ctx_seqLine(context, center, place(map(BinoOrderVisual_mast())), color, width);
}
flag((($0$2) => $0$2), rt.alpha(rt.color.tertiary, 0.35), 3);
flag(move, (isSame ? SeqColor_good() : SeqColor_point()), 4);
Ctx_seqDot(context, center, rt.color.ink, 3.5);
}));
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity);
}
