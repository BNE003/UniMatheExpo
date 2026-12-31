// Erzeugt mit `npm run port-visuals` aus LessonLinearSystemBasicsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const LesRow = rt.struct("LesRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => LesRow_body(self) });
export function LesRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function lesTerm(parts) {
let text = "";
$L2: for (const $i1 of rt.iter(parts)) {
if (!(true)) continue; let number = $i1[0]; let name = $i1[1]; if (!((number !== 0))) continue;
let size = ((Math.abs(number) === 1) ? name : ("" + rt.int(Math.abs(number)) + name));
if ((text === "")) {
text = ((number < 0) ? ("−" + size) : size);
} else {
(text = (text + (((number < 0) ? " − " : " + ") + size)));
}
}
return ((text === "") ? "0" : text);
}
export function lesInt(value) {
return ((value < 0) ? ("" + ("−") + rt.int((-value))) : ("" + rt.int(value)));
}
export function Ctx_lesOrigin(self, scale) {
let right = rt.point((scale.size.width - 8), SeqScale_y_2(scale, 0));
let top = rt.point(SeqScale_x_2(scale, 0), 8);
Ctx_seqLine(self, rt.point(scale.left, SeqScale_y_2(scale, 0)), right, rt.color.secondary, 1.5);
Ctx_seqLine(self, rt.point(SeqScale_x_2(scale, 0), (scale.size.height - scale.bottom)), top, rt.color.secondary, 1.5);
Ctx_seqLabel(self, "x", rt.point((right.x - 4), (right.y - 10)), undefined, rt.color.ink, 13, true);
Ctx_seqLabel(self, "y", rt.point((top.x + 11), (top.y + 5)), undefined, rt.color.ink, 13, true);
}
export const LesSeatsVisual = rt.struct("LesSeatsVisual", 'view', [{ n: "adults", w: 'State', d: () => 10.0 }], { body: (self) => LesSeatsVisual_body(self) });
export const LesSeatsVisual_seats = rt.lazy(() => 50);
export const LesSeatsVisual_goal = rt.lazy(() => 340);
export function LesSeatsVisual_body(self) {
let x = Math.min(LesSeatsVisual_seats(), Math.max(0, Math.trunc(rt.round(self.adults))));
let y = (LesSeatsVisual_seats() - x);
let money = ((8 * x) + (5 * y));
let missing = (LesSeatsVisual_goal() - money);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(176, rt.text(("" + ("50 Plätze, davon ") + rt.int(x) + (" Erwachsene und ") + rt.int(y) + (" Kinder")), ("" + ("50 seats, ") + rt.int(x) + (" adults and ") + rt.int(y) + (" children"))), ((context, size) => {
let cell = Math.min(((size.width - 20) / 10), 31);
let left = ((size.width - (10 * cell)) / 2);
let top = ((size.height - (5 * cell)) / 2);
$L1: for (const seat of rt.iter(new rt.Range(0, LesSeatsVisual_seats(), false))) {

let column = (seat % 10); let row = Math.trunc(seat / 10);
let center = rt.point((left + (cell * (column + 0.5))), (top + (cell * (row + 0.5))));
let grown = (seat < x);
Ctx_seqDot(context, center, (grown ? SeqColor_point() : SeqColor_marker()), (grown ? 13 : 10));
Ctx_seqLabel(context, (grown ? "8" : "5"), center, undefined, (grown ? rt.color.white : rt.color.navy), (grown ? 14 : 12), true);
}
}));
let $__builder1 = LesRow(rt.text("Karten", "Tickets"), ("" + rt.int(x) + (" + ") + rt.int(y) + (" = ") + rt.int(LesSeatsVisual_seats())), SeqColor_good());
let $__builder2 = LesRow(rt.text("Kasse", "Till"), ("" + rt.int(money) + (" €")), ((missing === 0) ? SeqColor_good() : ((missing < 0) ? SeqColor_bad() : rt.color.ink)));
let $__builder3 = SeqSlider(rt.text("Erwachsene", "Adults"), ("" + rt.int(x)), rt.binding(self, "adults"), new rt.Range(0, 50, true));
let $__builder4;
if ((missing === 0)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Es passt: 30 Erwachsene und 20 Kinder. 30 · 8 + 20 · 5 = 340.", "It fits: 30 adults and 20 children. 30 · 8 + 20 · 5 = 340."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((missing < 0)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + rt.int((-missing)) + (" € zu viel. So viele Erwachsene waren es nicht.")), ("" + ("€") + rt.int((-missing)) + (" too much. There were not that many adults."))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Es fehlen noch ") + rt.int(missing) + (" €. Um wie viel steigt die Kasse, wenn aus einem Kind eine erwachsene Person wird?")), ("" + ("€") + rt.int(missing) + (" still missing. How much does the till gain when a child becomes an adult?"))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (missing === 0), ((_u, now) => now));
return $__builder0$2;
}
export const LesPointsVisual = rt.struct("LesPointsVisual", 'view', [{ n: "x", w: 'State', d: () => 3.0 }, { n: "y", w: 'State', d: () => 4.0 }, { n: "hits", w: 'State', d: () => rt.set([]) }], { body: (self) => LesPointsVisual_body(self) });
export function LesPointsVisual_total(x, y) {
return ((2 * x) + y);
}
export function LesPointsVisual_collect(self) {
if ((Math.abs((LesPointsVisual_total(self.x, self.y) - 8)) < 0.01)) {
(($t1) => (self.hits = $t1[0], $t1[1]))(rt.sets.insert(self.hits, Math.trunc(rt.round((2 * self.x)))));
}
}
export function LesPointsVisual_body(self) {
let px = self.x; let py = self.y;
let sum = LesPointsVisual_total(px, py);
let fits = (Math.abs((sum - 8)) < 0.01);
let found = rt.seq.sorted(self.hits);
let line = (rt.seq.count(found) >= 4);
let decimal = rt.seq.some(found, (($0) => (($0 % 2) !== 0)));
let $__builder0$3 = rt.v.hapticWhen(rt.v.change(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Koordinatensystem mit dem Punkt ") + rt.seqNumber(px, 1) + ("; ") + rt.seqNumber(py, 1) + (" und ") + rt.int(rt.seq.count(found)) + (" Treffern")), ("" + ("Coordinate system with the point ") + rt.seqNumber(px, 1) + ("; ") + rt.seqNumber(py, 1) + (" and ") + rt.int(rt.seq.count(found)) + (" hits"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 5.4, true), new rt.Range(0, 9.6, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4, 5], [0, 2, 4, 6, 8], 0);
Ctx_lesOrigin(context, scale);
if (line) {
Ctx_seqLine(context, SeqScale_point(scale, 0, 8), SeqScale_point(scale, 4, 0), SeqColor_good(), 3);
}
$L1: for (const hit of rt.iter(found)) {

let hx = (hit / 2);
Ctx_seqDot(context, SeqScale_point(scale, hx, (8 - (2 * hx))), SeqColor_good(), 6);
}
let point = SeqScale_point(scale, px, py);
Ctx_seqLine(context, SeqScale_point(scale, px, 0), point, SeqColor_marker(), 2, true);
Ctx_seqLine(context, SeqScale_point(scale, 0, py), point, SeqColor_marker(), 2, true);
Ctx_seqDot(context, point, (fits ? SeqColor_good() : SeqColor_marker()), 7, true);
}));
let $__builder1 = LesRow("2x + y", ("" + ("2 · ") + rt.seqNumber(px, 1) + (" + ") + rt.seqNumber(py, 1) + (" = ") + rt.seqNumber(sum, 1)), (fits ? SeqColor_good() : rt.color.ink));
let $__builder2 = SeqSlider(rt.text("nach rechts", "to the right"), ("x = " + rt.seqNumber(px, 1)), rt.binding(self, "x"), new rt.Range(0, 5, true), 0.5);
let $__builder3 = SeqSlider(rt.text("nach oben", "upwards"), ("y = " + rt.seqNumber(py, 1)), rt.binding(self, "y"), new rt.Range(0, 9, true), 0.5);
let $__builder4$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2;
if ((line && decimal)) {
let $__builder1$2 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Alle ") + rt.int(rt.seq.count(found)) + (" Treffer liegen auf einer Geraden, auch die mit Komma.")), ("" + ("All ") + rt.int(rt.seq.count(found)) + (" hits lie on one line, the decimals too."))));
let $__builder2$2 = $__builder1$2;
$__builder0$2 = rt.v.either(0, rt.v.either(0, $__builder2$2));
} else if (line) {
let $__builder3$2 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Alle ") + rt.int(rt.seq.count(found)) + (" Treffer liegen auf einer Geraden. Findest du auch einen mit Komma?")), ("" + ("All ") + rt.int(rt.seq.count(found)) + (" hits lie on one line. Can you find one with a decimal, too?"))));
let $__builder4 = $__builder3$2;
$__builder0$2 = rt.v.either(0, rt.v.either(1, $__builder4));
} else if (fits) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Treffer, es kommt genau 8 heraus. Treffer bisher: ") + rt.int(Math.max(1, rt.seq.count(found))) + (". Suche mindestens vier.")), ("" + ("A hit, the result is exactly 8. Hits so far: ") + rt.int(Math.max(1, rt.seq.count(found))) + (". Look for at least four."))));
let $__builder6 = $__builder5;
$__builder0$2 = rt.v.either(1, rt.v.either(0, $__builder6));
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, ((sum > 8) ? rt.text("Das ist zu viel. Geh nach links oder nach unten.", "That is too much. Go left or down.") : rt.text("Das ist zu wenig. Geh nach rechts oder nach oben.", "That is too little. Go right or up.")));
let $__builder8 = $__builder7;
$__builder0$2 = rt.v.either(1, rt.v.either(1, $__builder8));
}
let $__builder9 = null;
if ((!rt.seq.isEmpty(found))) {
let $__builder10 = SeqResetButton((() => {
self.hits = rt.set([]);
self.x = 3;
self.y = 4;
}));
let $__builder11 = $__builder10;
$__builder9 = rt.v.maybe($__builder11);
} else {
$__builder9 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder9);
}));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4$2);
})), self.x, undefined, ((_u, _u$2) => LesPointsVisual_collect(self))), self.y, undefined, ((_u$3, _u$4) => LesPointsVisual_collect(self))), "success", rt.seq.count(found), ((old, now) => (now > old)));
return $__builder0$3;
}
export const LesWalkVisual = rt.struct("LesWalkVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 1.0 }], { body: (self) => LesWalkVisual_body(self) });
export function LesWalkVisual_body(self) {
let onTickets = (self.choice === 0);
let last = (onTickets ? 10 : 8);
let step = Math.min(last, Math.max(0, Math.trunc(rt.round(self.position))));
let x = (5 * step);
let y = (onTickets ? (50 - x) : (68 - (8 * step)));
let tickets = (x + y);
let money = ((8 * x) + (5 * y));
let both = ((tickets === 50) && (money === 340));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("auf „50 Karten“", "on “50 tickets”"), rt.text("auf „340 €“", "on “€340”")], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.position = Math.min(self.position, (($0 === 0) ? 10 : 8));
}) }));
let $__builder1 = SeqPlot(256, rt.text(("" + ("Zwei Geraden, der Punkt liegt bei ") + rt.int(x) + (" Erwachsenen und ") + rt.int(y) + (" Kindern")), ("" + ("Two lines, the point is at ") + rt.int(x) + (" adults and ") + rt.int(y) + (" children"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 56, true), new rt.Range(0, 76, true), size);
Ctx_seqAxes(context, scale, [0, 10, 20, 30, 40, 50], [0, 20, 40, 60], 0);
Ctx_lesOrigin(context, scale);
Ctx_seqLine(context, SeqScale_point(scale, 0, 50), SeqScale_point(scale, 50, 0), SeqColor_point(), (onTickets ? 4 : 2.5));
Ctx_seqLine(context, SeqScale_point(scale, 0, 68), SeqScale_point(scale, 42.5, 0), rt.color.secondary, (onTickets ? 2.5 : 4));
Ctx_seqLabel(context, "8x + 5y = 340", rt.point(SeqScale_x_2(scale, 9), SeqScale_y_2(scale, 62)), rt.unit.leading, rt.color.secondary, 13, true);
Ctx_seqLabel(context, "x + y = 50", rt.point(SeqScale_x_2(scale, 3), SeqScale_y_2(scale, 27)), rt.unit.leading, SeqColor_point(), 13, true);
let point = SeqScale_point(scale, x, y);
Ctx_seqDot(context, point, (both ? SeqColor_good() : SeqColor_marker()), 8, true);
}));
let $__builder2 = LesRow(rt.text("Karten  x + y", "Tickets  x + y"), ("" + rt.int(tickets)), ((tickets === 50) ? SeqColor_good() : SeqColor_bad()));
let $__builder3 = LesRow(rt.text("Kasse  8x + 5y", "Till  8x + 5y"), ("" + rt.int(money) + (" €")), ((money === 340) ? SeqColor_good() : SeqColor_bad()));
let $__builder4 = SeqSlider(rt.text("Gelber Punkt (x, y)", "Yellow point (x, y)"), ("" + "(" + rt.int(x) + (", ") + rt.int(y) + (")")), rt.binding(self, "position"), new rt.Range(0, last, true));
let $__builder5;
if (both) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Hier stimmen beide Angaben. Der Punkt (30, 20) liegt auf beiden Geraden.", "Here both facts are right. The point (30, 20) lies on both lines."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if (onTickets) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Es sind 50 Karten, aber ") + rt.int(Math.abs((money - 340))) + (" € zu ") + ((money > 340) ? "viel" : "wenig") + (". Geh bis zur anderen Geraden.")), ("" + ("There are 50 tickets, but €") + rt.int(Math.abs((money - 340))) + (" too ") + ((money > 340) ? "much" : "little") + (". Move to the other line."))));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Die Kasse stimmt, aber es sind ") + rt.int(Math.abs((tickets - 50))) + (" Karten zu ") + ((tickets > 50) ? "viel" : "wenig") + (". Geh bis zur anderen Geraden.")), ("" + ("The till is right, but there are ") + rt.int(Math.abs((tickets - 50))) + (" tickets too ") + ((tickets > 50) ? "many" : "few") + (". Move to the other line."))));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", both, ((_u, now) => now));
return $__builder0$2;
}
export const LesCancelVisual = rt.struct("LesCancelVisual", 'view', [{ n: "factor", w: 'State', d: () => 1.0 }], { body: (self) => LesCancelVisual_body(self) });
export function LesCancelVisual_body(self) {
let k = Math.min(4, Math.max((-4), Math.trunc(rt.round(self.factor))));
let sx = (3 + k); let sy = (4 - (2 * k)); let right = (17 - k);
let sum = lesTerm([[sx, "x"], [sy, "y"]]);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(214, rt.text(("" + ("Kacheln: Gleichung zwei plus ") + lesInt(k) + (" mal Gleichung eins ergibt ") + sum + (" gleich ") + rt.int(right)), ("" + ("Tiles: equation two plus ") + lesInt(k) + (" times equation one gives ") + sum + (" equals ") + rt.int(right))), ((context, size) => {
let rows = [["II", 3, 4, 17], [("" + lesInt(k) + (" · I")), k, ((-2) * k), (-k)], [rt.text("Summe", "Sum"), sx, sy, right]];
let xLeft = 70; let yLeft = 168; let numberRight = (size.width - 14);
Ctx_seqLabel(context, "x", rt.point((xLeft + 44), 15), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, "y", rt.point((yLeft + 45), 15), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, "=", rt.point((numberRight - 40), 15), undefined, rt.color.ink, 14, true);
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(rows))) {
if (!(true)) continue; let index = $i1[0]; let row = $i1[1];
let middle = rt.seq.at([52, 110, 178], index);
Ctx_seqLabel(context, row[0], rt.point(10, middle), rt.unit.leading, rt.color.ink, 14, true);
let other = ((index === 0) ? [k, ((-2) * k)] : ((index === 1) ? [3, 4] : [0, 0]));
LesCancelVisual_tiles(context, row[1], other[0], "x", SeqColor_point(), rt.color.white, rt.point(xLeft, middle), 4, rt.size(22, 22));
LesCancelVisual_tiles(context, row[2], other[1], "y", SeqColor_marker(), rt.color.navy, rt.point(yLeft, middle), 6, rt.size(15, 22));
Ctx_seqLabel(context, lesInt(row[3]), rt.point(numberRight, middle), rt.unit.trailing, rt.color.ink, 16, true);
}
Ctx_seqLine(context, rt.point(10, 144), rt.point((size.width - 10), 144), rt.color.secondary, 1.5);
}));
let $__builder1 = LesRow(rt.text("Summe", "Sum"), ("" + sum + (" = ") + rt.int(right)), (((sx === 0) || (sy === 0)) ? SeqColor_good() : rt.color.ink));
let $__builder2 = SeqSlider(rt.text("Faktor für Gleichung I", "Factor for equation I"), lesInt(k), rt.binding(self, "factor"), new rt.Range((-4), 4, true));
let $__builder3;
if ((sy === 0)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("Das y ist weg. Aus 5x = 15 folgt x = 3. Findest du auch den Faktor, bei dem x verschwindet?", "The y is gone. 5x = 15 gives x = 3. Can you also find the factor that makes x vanish?"));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((sx === 0)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Das x ist weg. Aus 10y = 20 folgt y = 2. Findest du auch den Faktor, bei dem y verschwindet?", "The x is gone. 10y = 20 gives y = 2. Can you also find the factor that makes y vanish?"));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, ((k === 0) ? rt.text("Mal 0 heißt: Gleichung I kommt gar nicht dazu. Es bleibt II, wie es war.", "Times 0 means equation I is not added at all. II stays as it was.") : rt.text("Es sind noch beide Unbekannten da. Blasse Kacheln heben sich auf.", "Both unknowns are still there. Faded tiles cancel out.")));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", ((sx === 0) || (sy === 0)), ((_u, now) => now)), "selection", k);
return $__builder0$2;
}
export function LesCancelVisual_tiles(context, count, against, name, color, letter, origin, perRow, tile) {
let amount = Math.abs(count);
if (!((amount > 0))) {
Ctx_seqLabel(context, "0", rt.point((origin.x + ((perRow * tile.width) / 2)), origin.y), undefined, rt.color.secondary, 16, true);
return;
}
let cancelled = (((count * against) < 0) ? Math.min(amount, Math.abs(against)) : 0);
let lines = Math.trunc(((amount + perRow) - 1) / perRow);
let top = (origin.y - ((lines * tile.height) / 2));
$L1: for (const index of rt.iter(new rt.Range(0, amount, false))) {

let column = (index % perRow); let line = Math.trunc(index / perRow);
let rect = rt.rect(((origin.x + (column * tile.width)) + 1), ((top + (line * tile.height)) + 1), (tile.width - 2), (tile.height - 2));
let shape = rt.paths.rounded(rt.paths.empty(), rect, 4);
let strength = ((index < cancelled) ? 0.3 : 1);
if ((count > 0)) {
rt.ctx.fill(context, shape, rt.alpha(color, strength));
Ctx_seqLabel(context, name, rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, rt.alpha(letter, ((index < cancelled) ? 0.5 : 1)), 12, true);
} else {
rt.ctx.stroke(context, shape, rt.alpha(SeqColor_bad(), strength), rt.strokeStyle(1.8, undefined, undefined, undefined, [3, 2]));
Ctx_seqLabel(context, name, rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, rt.alpha(rt.color.ink, strength), 12, true);
}
}
}
export const LesStairsVisual = rt.struct("LesStairsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "known", w: 'State', d: () => rt.set([]) }, { n: "tried", w: 'State', d: () => rt.set([]) }, { n: "note", w: 'State', d: () => LesStairsVisual_Note.start }], { body: (self) => LesStairsVisual_body(self) });
export const LesStairsVisual_Note = rt.enum("LesStairsVisual_Note", [{ n: "start" }, { n: "open", p: 2 }, { n: "found", p: 1 }, { n: "used" }]);
export const LesStairsVisual_Model = rt.struct("LesStairsVisual_Model", 'plain', [{ n: "rows" }, { n: "right" }, { n: "solution" }]);
export const LesStairsVisual_models = rt.lazy(() => [LesStairsVisual_Model([[1, 2, (-1)], [0, 1, 3], [0, 0, 2]], [3, 10, 6], [4, 1, 3]), LesStairsVisual_Model([[1, 2, 1], [2, 3, 4], [3, 5, 1]], [9, 17, 22], [2, 3, 1])]);
export const LesStairsVisual_names = rt.lazy(() => ["x", "y", "z"]);
export const LesStairsVisual_numerals = rt.lazy(() => ["I", "II", "III"]);
export function LesStairsVisual_reset(self, index) {
self.choice = index;
self.known = rt.set([]);
self.tried = rt.set([]);
self.note = LesStairsVisual_Note.start;
}
export function LesStairsVisual_tap(self, row, model) {
if (!(rt.seq.contains(rt.seq.indices(model.rows), row))) {
return;
}
(($t1) => (self.tried = $t1[0], $t1[1]))(rt.sets.insert(self.tried, row));
let open = rt.seq.filter(new rt.Range(0, 3, false), (($0) => ((rt.seq.at(rt.seq.at(model.rows, row), $0) !== 0) && (!rt.seq.contains(self.known, $0)))));
{ let $c2, name; if ((rt.seq.count(open) === 1) && ($c2 = rt.seq.first(open), true) && $c2 != null && (name = $c2, true)) {
(($t3) => (self.known = $t3[0], $t3[1]))(rt.sets.insert(self.known, name));
self.note = LesStairsVisual_Note.found(name);
} else if (rt.seq.isEmpty(open)) {
self.note = LesStairsVisual_Note.used;
} else {
self.note = LesStairsVisual_Note.open(row, rt.seq.count(open));
} }
}
export function LesStairsVisual_cell(self, number, name, first, model) {
if (!((number !== 0))) {
return "";
}
let size = Math.abs(number);
let sign = ((number < 0) ? "− " : (first ? "" : "+ "));
if (rt.seq.contains(self.known, name)) {
let value = lesInt(rt.seq.at(model.solution, name));
return (sign + ((size === 1) ? value : ("" + rt.int(size) + (" · ") + value)));
}
return ((sign + ((size === 1) ? "" : ("" + rt.int(size)))) + rt.seq.at(LesStairsVisual_names(), name));
}
export function LesStairsVisual_body(self) {
let model = rt.seq.at(LesStairsVisual_models(), Math.min(Math.max(self.choice, 0), (rt.seq.count(LesStairsVisual_models()) - 1)));
let done = (rt.seq.count(self.known) === 3);
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("erstes System", "first system"), rt.text("zweites System", "second system")], ({ get: (() => self.choice), set: (($0) => LesStairsVisual_reset(self, $0)) }));
let $__builder1 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((row) => {
let $__builder0$2 = LesStairsVisual_rowButton(self, row, model);
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = LesStairsVisual_status(self, done, model);
let $__builder1$2 = null;
if ((!rt.seq.isEmpty(self.tried))) {
let $__builder2 = SeqResetButton((() => LesStairsVisual_reset(self, self.choice)));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$2);
}));
return rt.v.block($__builder0, $__builder1, $__builder2$2);
})), "success", rt.seq.count(self.known), ((old, now) => (now > old)));
return $__builder0$5;
}
export function LesStairsVisual_rowButton(self, row, model) {
let numbers = rt.seq.at(model.rows, row);
let lead = (rt.seq.firstIndexWhere(numbers, (($0) => ($0 !== 0))) ?? 0);
let open = rt.seq.count(rt.seq.filter(new rt.Range(0, 3, false), (($0$2) => ((rt.seq.at(numbers, $0$2) !== 0) && (!rt.seq.contains(self.known, $0$2))))));
return rt.v.button((() => rt.animate(null, (() => LesStairsVisual_tap(self, row, model)))), (() => {
let $__builder0$3 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.pad(rt.v.hstack(undefined, 0, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(LesStairsVisual_numerals(), row)), rt.appFont(14, "bold")), rt.color.secondary), 30, undefined, rt.al.leading);
let $__builder1 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((name) => {
let $__builder0$2 = rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(LesStairsVisual_cell(self, rt.seq.at(numbers, name), name, (name === lead), model)), rt.appFont(18, "bold"))), (rt.seq.contains(self.known, name) ? SeqColor_good() : rt.color.ink)), 1), 0.7), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.trailing);
return $__builder0$2;
}));
let $__builder2 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label(("" + ("= ") + rt.int(rt.seq.at(model.right, row)))), rt.appFont(18, "bold"))), rt.color.ink), 62, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "horizontal", 12), undefined, undefined, undefined, 52), rt.v.fill(rt.v.rounded(14), ((open === 0) ? rt.alpha(SeqColor_good(), 0.14) : rt.color.background))), rt.v.stroke(rt.v.rounded(14), rt.color.border));
return $__builder0$3;
}));
}
export function LesStairsVisual_status(self, done, model) {
let $__builder0;
if (done) {
let $__builder1 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Fertig: x = ") + rt.int(rt.seq.at(model.solution, 0)) + (", y = ") + rt.int(rt.seq.at(model.solution, 1)) + (", z = ") + rt.int(rt.seq.at(model.solution, 2)) + (". Du bist von unten nach oben gegangen.")), ("" + ("Done: x = ") + rt.int(rt.seq.at(model.solution, 0)) + (", y = ") + rt.int(rt.seq.at(model.solution, 1)) + (", z = ") + rt.int(rt.seq.at(model.solution, 2)) + (". You went from bottom to top."))));
let $__builder2 = $__builder1;
$__builder0 = rt.v.either(0, rt.v.either(0, $__builder2));
} else if (((self.choice === 1) && (rt.seq.count(self.tried) === 3))) {
let $__builder3 = SeqStatus(SeqStatus_Mood.bad, rt.text("Keine Zeile verrät eine Zahl. Hier muss man die Treppe erst bauen.", "No equation reveals a number. Here you have to build the staircase first."));
let $__builder4 = $__builder3;
$__builder0 = rt.v.either(0, rt.v.either(1, $__builder4));
} else {
let $__builder5;
$W2: { const $s1 = self.note;
if (rt.is($s1, "start")) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Tippe die Zeile an, aus der man sofort eine Zahl ausrechnen kann.", "Tap the equation that reveals a number right away."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
break $W2; }
{ let row; let count; if (rt.is($s1, "open") && (row = $s1.p[0], true) && (count = $s1.p[1], true)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("In Zeile ") + rt.seq.at(LesStairsVisual_numerals(), Math.min(Math.max(row, 0), 2)) + (" sind noch ") + rt.int(count) + (" Unbekannte offen. Damit kann man nicht anfangen.")), ("" + ("Equation ") + rt.seq.at(LesStairsVisual_numerals(), Math.min(Math.max(row, 0), 2)) + (" still has ") + rt.int(count) + (" unknowns. You cannot start there."))));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
break $W2; } }
{ let name; if (rt.is($s1, "found") && (name = $s1.p[0], true)) {
let $__builder10 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Gefunden: ") + rt.seq.at(LesStairsVisual_names(), Math.min(Math.max(name, 0), 2)) + (" = ") + rt.int(rt.seq.at(model.solution, Math.min(Math.max(name, 0), 2))) + (". Die Zahl ist überall eingesetzt. Welche Zeile geht jetzt?")), ("" + ("Found: ") + rt.seq.at(LesStairsVisual_names(), Math.min(Math.max(name, 0), 2)) + (" = ") + rt.int(rt.seq.at(model.solution, Math.min(Math.max(name, 0), 2))) + (". It has been substituted everywhere. Which equation works now?"))));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, rt.v.either(0, $__builder11));
break $W2; } }
if (rt.is($s1, "used")) {
let $__builder12 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Diese Zeile ist schon fertig. Nimm eine andere.", "This equation is already used. Take another one."));
let $__builder13 = $__builder12;
$__builder5 = rt.v.either(1, rt.v.either(1, $__builder13));
break $W2; }
}
let $__builder14 = $__builder5;
$__builder0 = rt.v.either(1, $__builder14);
}
return $__builder0;
}
export const LesPriceVisual = rt.struct("LesPriceVisual", 'view', [{ n: "price", w: 'State', d: () => 5.0 }, { n: "till", w: 'State', d: () => 0 }], { body: (self) => LesPriceVisual_body(self) });
export function LesPriceVisual_body(self) {
let a = Math.min(8, Math.max(2, Math.trunc(rt.round(self.price))));
let money = ((self.till === 0) ? 340 : 400);
let special = (a === 8);
let kids = (special ? 0 : ((money - 400) / (a - 8)));
let adults = (50 - kids);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Kasse: 340 €", "Till: €340"), rt.text("Kasse: 400 €", "Till: €400")], rt.binding(self, "till"));
let $__builder1 = SeqPlot(256, rt.text(("" + ("Zwei Geraden bei einem Kinderpreis von ") + rt.int(a) + (" Euro")), ("" + ("Two lines for a child ticket of ") + rt.int(a) + (" euros"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-16), 58, true), new rt.Range((-5), 70, true), size);
Ctx_seqAxes(context, scale, [(-10), 0, 10, 20, 30, 40, 50], [0, 20, 40, 60], 0);
Ctx_lesOrigin(context, scale);
let lines = context;
(lines = rt.ctx.clip(lines, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 6, ((size.width - scale.left) - 8), ((size.height - scale.bottom) - 6)))));
function second(y) {
let x = ((money - (a * y)) / 8);
return SeqScale_point(scale, x, y);
}
let same = (special && (money === 400));
Ctx_seqLine(lines, second((-6)), second(72), SeqColor_marker(), (same ? 9 : 4));
Ctx_seqLine(lines, SeqScale_point(scale, (-20), 70), SeqScale_point(scale, 56, (-6)), SeqColor_point(), 3);
if ((!special)) {
Ctx_seqDot(context, SeqScale_point(scale, adults, kids), ((adults < 0) ? SeqColor_bad() : SeqColor_good()), 7, true);
}
}));
let $__builder2 = LesRow(rt.text("Schnittpunkt", "Intersection"), (special ? ((money === 400) ? rt.text("alle Punkte", "all points") : rt.text("keiner", "none")) : ("" + "(" + rt.seqNumber(adults, 0) + (", ") + rt.seqNumber(kids, 0) + (")"))), ((special || (adults < 0)) ? SeqColor_bad() : SeqColor_good()));
let $__builder3 = SeqSlider(rt.text("Kinderpreis a", "Child ticket a"), ("" + rt.int(a) + (" €")), rt.binding(self, "price"), new rt.Range(2, 8, true));
let $__builder4;
if (special) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, ((money === 400) ? rt.text("Beide Geraden liegen aufeinander. Jede Aufteilung ergibt 400 €, die Kasse verrät nichts.", "Both lines coincide. Every split gives €400, the till reveals nothing.") : rt.text("Die Geraden sind parallel. 50 Karten zu 8 € sind 400 €, niemals 340 €.", "The lines are parallel. 50 tickets at €8 make €400, never €340.")));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((adults < 0)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text("Rechnerisch wären das −10 Erwachsene. Bei diesem Preis können also nie 340 € zusammenkommen.", "On paper that would be −10 adults. So at this price you can never end up with €340."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.good, ((money === 400) ? rt.text("Genau eine Lösung: 50 Erwachsene, kein Kind. Nur so kommen 400 € zusammen.", "Exactly one solution: 50 adults, no children. Only then do you get €400.") : rt.text(("" + ("Genau eine Lösung: ") + rt.seqNumber(adults, 0) + (" Erwachsene und ") + rt.seqNumber(kids, 0) + (" Kinder.")), ("" + ("Exactly one solution: ") + rt.seqNumber(adults, 0) + (" adults and ") + rt.seqNumber(kids, 0) + (" children.")))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", a);
return $__builder0$2;
}
