// Erzeugt mit `npm run port-visuals` aus LessonGroupVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const GrpTriangle_names = rt.lazy(() => ["e", "r", "r²", "s", "s ◦ r", "s ◦ r²"]);
export const GrpTriangle_perms = rt.lazy(() => [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]]);
export const GrpTriangle_turn = rt.lazy(() => 1);
export const GrpTriangle_turnBack = rt.lazy(() => 2);
export const GrpTriangle_flip = rt.lazy(() => 3);
export function GrpTriangle_product(a, b) {
let p = rt.seq.at(GrpTriangle_perms(), a); let q = rt.seq.at(GrpTriangle_perms(), b);
return (rt.seq.firstIndex(GrpTriangle_perms(), [rt.seq.at(p, rt.seq.at(q, 0)), rt.seq.at(p, rt.seq.at(q, 1)), rt.seq.at(p, rt.seq.at(q, 2))]) ?? 0);
}
export function GrpTriangle_spoken(index) {
let side = (GrpTriangle_isBack(index) ? rt.text("Rückseite", "back side") : rt.text("Vorderseite", "front side"));
return rt.text(("" + side + (", oben die Ecke ") + rt.int(GrpTriangle_top(index))), ("" + side + (", corner ") + rt.int(GrpTriangle_top(index)) + (" on top")));
}
export function GrpTriangle_isBack(index) {
return (index >= 3);
}
export function GrpTriangle_top(index) {
return ((rt.seq.firstIndex(rt.seq.at(GrpTriangle_perms(), index), 0) ?? 0) + 1);
}
export function Ctx_grpPlate(self, index, center, radius, showSide = false) {
let places = rt.seq.map(new rt.Range(0, 3, false), ((k) => {
let angle = ((Math.PI / 2) + (((2 * Math.PI) / 3) * k));
return rt.point((center.x + (radius * Math.cos(angle))), (center.y - (radius * Math.sin(angle))));
}));
let path = rt.paths.empty();
(path = rt.paths.lines(path, places));
(path = rt.paths.close(path));
let back = GrpTriangle_isBack(index);
rt.ctx.fill(self, path, (back ? rt.color.accentSoft : SeqColor_point()));
rt.ctx.stroke(self, path, SeqColor_point(), rt.strokeStyle(((radius > 40) ? 3 : 1.5), undefined, "round"));
let dot = ((radius > 40) ? 14 : 7);
$L1: for (const corner of rt.iter(new rt.Range(0, 3, false))) {

let point = rt.seq.at(places, rt.seq.at(rt.seq.at(GrpTriangle_perms(), index), corner));
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - dot), (point.y - dot), (2 * dot), (2 * dot)));
rt.ctx.fill(self, circle, rt.color.card);
rt.ctx.stroke(self, circle, SeqColor_point(), ((radius > 40) ? 2.5 : 1.2));
Ctx_seqLabel(self, ("" + rt.int((corner + 1))), point, undefined, rt.color.ink, ((radius > 40) ? 16 : 9.5), true);
}
if (showSide) {
Ctx_seqLabel(self, (back ? rt.text("hinten", "back") : rt.text("vorn", "front")), center, undefined, (back ? rt.color.accentText : rt.color.white), 13, true);
}
}
export function Ctx_grpMattress(self, side, head, rect, large) {
let shape = rt.paths.rounded(rt.paths.empty(), rect, (large ? 12 : 6));
rt.ctx.fill(self, shape, ((side === 0) ? SeqColor_point() : rt.color.accentSoft));
rt.ctx.stroke(self, shape, SeqColor_point(), (large ? 3 : 1.5));
let ink = ((side === 0) ? rt.color.white : rt.color.accentText);
let inset = (large ? 20 : 9);
let stripeY = ((head === 0) ? (rect.y + (2 * inset)) : (((r) => r.y + r.height)(rect) - (2 * inset)));
Ctx_seqLine(self, rt.point((rect.x + 6), stripeY), rt.point((((r) => r.x + r.width)(rect) - 6), stripeY), rt.alpha(ink, 0.7), (large ? 3 : 1.5));
Ctx_seqLabel(self, ((side === 0) ? "A" : "B"), rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, ink, (large ? 34 : 15), true);
if (large) {
Ctx_seqLabel(self, ((head === 0) ? "1" : "2"), rt.point(((r) => r.x + r.width / 2)(rect), (rect.y + inset)), undefined, ink, 16, true);
Ctx_seqLabel(self, ((head === 0) ? "2" : "1"), rt.point(((r) => r.x + r.width / 2)(rect), (((r) => r.y + r.height)(rect) - inset)), undefined, ink, 16, true);
}
}
export const GrpKeys = rt.struct("GrpKeys", 'view', [{ n: "values" }, { n: "isEnabled" }, { n: "action" }], { body: (self) => GrpKeys_body(self) });
export function GrpKeys_body(self) {
let $__builder0$4 = rt.v.opacity(rt.v.disabled(rt.v.hstack(undefined, 7, (() => {
let $__builder0$3 = rt.v.each(self.values, (($k1) => $k1), ((value) => {
let $__builder0$2 = rt.v.button((() => rt.animate(null, (() => self.action(value)))), (() => {
let $__builder0 = rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(value))), rt.appFont(17, "bold")), rt.color.accentText), undefined, undefined, Infinity, 44), rt.v.fill(rt.v.rounded(12), rt.color.accentSoft));
return $__builder0;
}));
return $__builder0$2;
}));
return $__builder0$3;
})), (!self.isEnabled)), (self.isEnabled ? 1 : 0.4));
return $__builder0$4;
}
export const GrpTable = rt.struct("GrpTable", 'view', [{ n: "corner" }, { n: "heads" }, { n: "cell" }, { n: "action" }], { body: (self) => GrpTable_body(self) });
export const GrpTable_Cell = rt.struct("GrpTable_Cell", 'plain', [{ n: "text" }, { n: "tint" }, { n: "isEnabled" }, { n: "spoken", d: () => null }]);
export function GrpTable_body(self) {
let $__builder0$7 = rt.v.flex(rt.v.flex(rt.v.vstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.hstack(undefined, 6, (() => {
let $__builder0 = GrpTable_head(self, self.corner);
let $__builder1 = rt.v.each(rt.seq.indices(self.heads), (($k1) => $k1), (($0) => {
let $__builder0$2 = GrpTable_head(self, rt.seq.at(self.heads, $0));
return $__builder0$2;
}));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$3 = rt.v.each(rt.seq.indices(self.heads), (($k2) => $k2), ((row) => {
let $__builder0$6 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$4 = GrpTable_head(self, rt.seq.at(self.heads, row));
let $__builder1$2 = rt.v.each(rt.seq.indices(self.heads), (($k3) => $k3), ((column) => {
let $__builder0$5 = GrpTable_field(self, row, column);
return $__builder0$5;
}));
return rt.v.block($__builder0$4, $__builder1$2);
}));
return $__builder0$6;
}));
return rt.v.block($__builder0$3, $__builder1$3);
})), undefined, undefined, 300), undefined, undefined, Infinity);
return $__builder0$7;
}
export function GrpTable_head(self, text) {
return rt.v.flex(rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(16, "bold")), rt.color.secondary), undefined, undefined, Infinity, 44);
}
export function GrpTable_field(self, row, column) {
let item = self.cell(row, column);
let tint = (item.tint ?? rt.color.tertiary);
return rt.v.a11yLabel(rt.v.hit(rt.v.button((() => {
if (!(item.isEnabled)) {
return;
}
rt.animate(null, (() => self.action(row, column)));
}), (() => {
let $__builder0 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.text(item.text), rt.appFont(17, "bold")), (rt.eq(item.tint, null) ? rt.color.secondary : rt.color.ink)), undefined, undefined, Infinity, 44), rt.v.fill(rt.v.rounded(10), rt.alpha(tint, (rt.eq(item.tint, SeqColor_marker()) ? 0.3 : 0.18)))), rt.v.stroke(rt.v.rounded(10), rt.alpha(tint, (rt.eq(item.tint, null) ? 0.35 : 0.9)), 1.5));
return $__builder0;
})), item.isEnabled), (rt.text(("" + ("Zeile ") + rt.seq.at(self.heads, row) + (", Spalte ") + rt.seq.at(self.heads, column) + (": ")), ("" + ("Row ") + rt.seq.at(self.heads, row) + (", column ") + rt.seq.at(self.heads, column) + (": "))) + (item.spoken ?? item.text)));
}
export const GrpMattressVisual = rt.struct("GrpMattressVisual", 'view', [{ n: "moves", w: 'State', d: () => [] }], { body: (self) => GrpMattressVisual_body(self) });
export function GrpMattressVisual_path(self) {
let states = [[0, 0]];
$L1: for (const move of rt.iter(self.moves)) {

let last = rt.seq.at(states, (rt.seq.count(states) - 1));
(states = rt.seq.append(states, [((move === 0) ? last[0] : (1 - last[0])), ((move === 1) ? last[1] : (1 - last[1]))]));
}
return states;
}
export function GrpMattressVisual_names(self) {
return [rt.text("Drehen", "Turn"), rt.text("Kippen", "Roll"), rt.text("Überschlagen", "Flip over")];
}
export function GrpMattressVisual_body(self) {
let states = GrpMattressVisual_path(self);
let now = rt.seq.at(states, (rt.seq.count(states) - 1));
let visited = rt.set(rt.seq.map(states, (($0) => ((2 * $0[0]) + $0[1]))));
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(224, rt.text(("" + ("Matratze im Bett, Seite ") + ((now[0] === 0) ? "A" : "B") + (" oben, Ende ") + rt.int((now[1] + 1)) + (" am Kopf. ") + rt.int(rt.seq.count(visited)) + (" von 4 Lagen besucht")), ("" + ("Mattress in the bed, side ") + ((now[0] === 0) ? "A" : "B") + (" up, end ") + rt.int((now[1] + 1)) + (" at the head. ") + rt.int(rt.seq.count(visited)) + (" of 4 positions visited"))), ((context, size) => {
let bed = rt.rect(34, 34, 96, 172);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect((bed.x - 10), 24, (bed.width + 20), 7), 3), rt.color.secondary);
Ctx_seqLabel(context, rt.text("Kopfende", "Head of the bed"), rt.point(((r) => r.x + r.width / 2)(bed), 13), undefined, undefined, 12, true);
Ctx_grpMattress(context, now[0], now[1], bed, true);
Ctx_seqLabel(context, rt.text("schon dran", "already used"), rt.point((size.width - 78), 13), undefined, undefined, 12, true);
$L1: for (const index of rt.iter(new rt.Range(0, 4, false))) {

let side = Math.trunc(index / 2); let head = (index % 2);
let x = ((size.width - 116) + (head * 76));
let y = (30 + (side * 97));
let rect = rt.rect((x - 20), y, 40, 66);
if (rt.seq.contains(visited, index)) {
Ctx_grpMattress(context, side, head, rect, false);
} else {
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), rect, 6), rt.color.tertiary, rt.strokeStyle(1.5, undefined, undefined, undefined, [4, 4]));
}
Ctx_seqLabel(context, (((side === 0) ? "A" : "B") + ("" + rt.int((head + 1)))), rt.point(x, (y + 77)), undefined, (rt.seq.contains(visited, index) ? rt.color.ink : rt.color.secondary), 12, true);
if (((side === now[0]) && (head === now[1]))) {
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), rt.rects.inset(rect, (-5), (-5)), 9), SeqColor_marker(), 3);
}
}
}));
let $__builder1 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 3, false), (($k2) => $k2), ((move) => {
let $__builder0$2 = SeqButton(rt.seq.at(GrpMattressVisual_names(self), move), undefined, undefined, (() => (self.moves = rt.seq.append(self.moves, move))));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder2$2 = rt.v.hstack(0.5, 10, (() => {
let $__builder0$4 = GrpMattressVisual_status(self, rt.seq.count(visited));
let $__builder1$2 = null;
if ((!rt.seq.isEmpty(self.moves))) {
let $__builder2 = SeqResetButton((() => self.moves = []));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$2);
}));
return rt.v.block($__builder0, $__builder1, $__builder2$2);
})), "light", rt.seq.count(self.moves));
return $__builder0$5;
}
export function GrpMattressVisual_status(self, visited) {
let $c1, first; if (!(($c1 = rt.seq.first(self.moves), true) && $c1 != null && (first = $c1, true))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Lage A1. Such dir einen Handgriff aus und wiederhole nur diesen.", "Position A1. Pick one move and repeat only that one."));
}
let same = (rt.seq.count(rt.set(self.moves)) === 1);
if ((same && (rt.seq.count(self.moves) === 1))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Eine neue Lage. Jetzt noch einmal derselbe Handgriff.", "A new position. Now the same move once more."));
}
if (same) {
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Nur mit „") + rt.seq.at(GrpMattressVisual_names(self), first) + ("“ pendelst du zwischen zwei Lagen. Setz zurück und versuch einen anderen.")), ("" + ("With “") + rt.seq.at(GrpMattressVisual_names(self), first) + ("” alone you swing between two positions. Reset and try another one."))));
}
if ((visited === 4)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Alle vier Lagen waren dran. Du musstest dafür aber den Handgriff wechseln.", "All four positions were used. But you had to switch between moves."));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + rt.int(visited) + (" von 4 Lagen waren dran. Jetzt wechselst du schon zwischen Handgriffen.")), ("" + rt.int(visited) + (" of 4 positions used. You are already switching between moves."))));
}
export const GrpClosedVisual = rt.struct("GrpClosedVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "open", w: 'State', d: () => rt.set([]) }, { n: "items", fixed: true, d: () => [GrpClosedVisual_Item("\\(\\{-1, 0, 1\\},\\; +\\)", "+", [(-1), 0, 1], (($0, $1) => ($0 + $1))), GrpClosedVisual_Item("\\(\\{-1, 0, 1\\},\\; \\cdot\\)", "·", [(-1), 0, 1], (($0$2, $1$2) => ($0$2 * $1$2))), GrpClosedVisual_Item("\\(\\{0, 1, 2, 3\\},\\; a - b\\)", "−", [0, 1, 2, 3], (($0$3, $1$3) => ($0$3 - $1$3)))] }], { body: (self) => GrpClosedVisual_body(self) });
export const GrpClosedVisual_Item = rt.struct("GrpClosedVisual_Item", 'plain', [{ n: "title" }, { n: "sign" }, { n: "set" }, { n: "rule" }]);
export function GrpClosedVisual_number(self, value) {
return ((value < 0) ? ("" + ("−") + rt.int((-value))) : ("" + rt.int(value)));
}
export function GrpClosedVisual_bracket(self, value) {
return ((value < 0) ? ("" + "(" + GrpClosedVisual_number(self, value) + (")")) : ("" + rt.int(value)));
}
export function GrpClosedVisual_body(self) {
let item = rt.seq.at(self.items, self.choice);
let n = rt.seq.count(item.set);
let selection = ({ get: (() => self.choice), set: (($0) => {
if (($0 !== self.choice)) {
self.open = rt.set([]);
}
self.choice = $0;
}) });
let results = rt.seq.map(rt.seq.sorted(rt.seq.filterSet(self.open, (($0$2) => ($0$2 < (n * n))))), ((index) => {
let a = rt.seq.at(item.set, Math.trunc(index / n)); let b = rt.seq.at(item.set, (index % n));
return [a, b, item.rule(a, b)];
}));
let bad = rt.seq.firstWhere(results, (($0$3) => (!rt.seq.contains(item.set, $0$3[2]))));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(self.items, (() => { let $kp$ = (($k1) => $k1.title); return (($0$4) => rt.kp($kp$, $0$4)); })()), selection);
let $__builder1 = GrpTable(item.sign, rt.seq.map(item.set, ((self$) => ((value) => GrpClosedVisual_number(self$, value)))(self)), ((row, column) => {
if (!(rt.seq.contains(self.open, ((row * n) + column)))) {
return GrpTable_Cell("?", null, true, rt.text("noch verdeckt", "still hidden"));
}
let value$2 = item.rule(rt.seq.at(item.set, row), rt.seq.at(item.set, column));
return GrpTable_Cell(GrpClosedVisual_number(self, value$2), (rt.seq.contains(item.set, value$2) ? SeqColor_good() : SeqColor_bad()), false);
}), ((row$2, column$2) => {
(($t2) => (self.open = $t2[0], $t2[1]))(rt.sets.insert(self.open, ((row$2 * n) + column$2)));
}));
let $__builder2;
{ let $c3, bad$2; if (($c3 = bad, true) && $c3 != null && (bad$2 = $c3, true)) {
let $__builder3 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + GrpClosedVisual_number(self, bad$2[0]) + (" ") + item.sign + (" ") + GrpClosedVisual_bracket(self, bad$2[1]) + (" = ") + GrpClosedVisual_number(self, bad$2[2]) + (" fällt heraus. Dieses eine Feld genügt: Die Menge ist nicht abgeschlossen.")), ("" + GrpClosedVisual_number(self, bad$2[0]) + (" ") + item.sign + (" ") + GrpClosedVisual_bracket(self, bad$2[1]) + (" = ") + GrpClosedVisual_number(self, bad$2[2]) + (" falls outside. This one cell is enough: the set is not closed."))));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, rt.v.either(0, $__builder4));
} else if ((rt.seq.count(self.open) === (n * n))) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Alle ") + rt.int((n * n)) + (" Ergebnisse liegen in der Menge. Jetzt ist bewiesen, dass sie abgeschlossen ist.")), ("" + ("All ") + rt.int((n * n)) + (" results lie in the set. Now it is proved that the set is closed."))));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(0, rt.v.either(1, $__builder6));
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, (rt.seq.isEmpty(self.open) ? rt.text("Wo würdest du zuerst nachsehen, wenn du ein Gegenbeispiel suchst?", "Where would you look first if you wanted a counterexample?") : rt.text(("" + ("Bisher ist alles in der Menge. Noch ") + rt.int(((n * n) - rt.seq.count(self.open))) + (" Felder sind offen, sicher bist du also nicht.")), ("" + ("So far everything is in the set. ") + rt.int(((n * n) - rt.seq.count(self.open))) + (" cells are still hidden, so you cannot be sure.")))));
let $__builder8 = $__builder7;
$__builder2 = rt.v.either(1, $__builder8);
} }
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", rt.seq.count(self.open));
return $__builder0$2;
}
export const GrpPlateVisual = rt.struct("GrpPlateVisual", 'view', [{ n: "moves", w: 'State', d: () => [] }, { n: "found", w: 'State', d: () => rt.set([0]) }], { body: (self) => GrpPlateVisual_body(self) });
export function GrpPlateVisual_state(self) {
return rt.seq.reduce(self.moves, 0, (($0, $1) => GrpTriangle_product(($1 ? GrpTriangle_turn() : GrpTriangle_flip()), $0)));
}
export function GrpPlateVisual_formula(self) {
if (!((!rt.seq.isEmpty(self.moves)))) {
return "e";
}
let shown = rt.seq.joined(rt.seq.map(rt.seq.reversed(rt.seq.suffix(self.moves, 6)), (($0) => ($0 ? "r" : "s"))), " ◦ ");
return ((rt.seq.count(self.moves) > 6) ? (shown + " ◦ …") : shown);
}
export function GrpPlateVisual_body(self) {
let now = GrpPlateVisual_state(self);
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(216, rt.text(("" + ("Platte: ") + GrpTriangle_spoken(now) + (". ") + rt.int(rt.seq.count(self.found)) + (" von 6 Lagen gefunden")), ("" + ("Plate: ") + GrpTriangle_spoken(now) + (". ") + rt.int(rt.seq.count(self.found)) + (" of 6 positions found"))), ((context, size) => {
Ctx_grpPlate(context, now, rt.point(86, 122), 74, true);
$L1: for (const index of rt.iter(new rt.Range(0, 6, false))) {

let x = ((size.width - 128) + ((index % 3) * 49));
let y = ((index < 3) ? 52 : 150);
if (rt.seq.contains(self.found, index)) {
Ctx_grpPlate(context, index, rt.point(x, y), 18);
Ctx_seqLabel(context, rt.seq.at(GrpTriangle_names(), index), rt.point(x, (y + 31)), undefined, rt.color.ink, 12, true);
} else {
Ctx_seqLabel(context, "?", rt.point(x, y), undefined, rt.color.tertiary, 20, true);
}
}
}));
let $__builder1$2 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(GrpPlateVisual_formula(self)), rt.appFont(16, "semibold")), rt.color.secondary), 1), 0.7);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(("= " + rt.seq.at(GrpTriangle_names(), now))), rt.appFont(22, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}))), ((GrpPlateVisual_formula(self) + " = ") + rt.seq.at(GrpTriangle_names(), now)).replaceAll("◦", rt.text("nach", "after")));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("r drehen", "r turn"), "arrow.counterclockwise", undefined, (() => GrpPlateVisual_step(self, true)));
let $__builder1$3 = SeqButton(rt.text("s wenden", "s flip"), "arrow.left.and.right", undefined, (() => GrpPlateVisual_step(self, false)));
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder3$2 = rt.v.hstack(0.5, 10, (() => {
let $__builder0$4 = GrpPlateVisual_status(self);
let $__builder1$4 = null;
if ((!rt.seq.isEmpty(self.moves))) {
let $__builder2$3 = SeqResetButton((() => self.moves = []));
let $__builder3 = $__builder2$3;
$__builder1$4 = rt.v.maybe($__builder3);
} else {
$__builder1$4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$4);
}));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2);
})), "light", rt.seq.count(self.moves));
return $__builder0$5;
}
export function GrpPlateVisual_step(self, turn) {
(self.moves = rt.seq.append(self.moves, turn));
(($t1) => (self.found = $t1[0], $t1[1]))(rt.sets.insert(self.found, GrpPlateVisual_state(self)));
}
export function GrpPlateVisual_status(self) {
if (rt.eq(self.moves, [true, false])) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Erst r, dann s: Die 3 liegt oben. Setz zurück und probiere erst s, dann r.", "First r, then s: 3 is on top. Reset and try first s, then r."));
}
if (rt.eq(self.moves, [false, true])) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Erst s, dann r: Die 2 liegt oben. Bei „erst r, dann s“ ist es die 3.", "First s, then r: 2 is on top. With “first r, then s” it is 3."));
}
if ((rt.seq.count(self.found) === 6)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Alle sechs Lagen gefunden. Eine siebte gibt es nicht.", "All six positions found. There is no seventh."));
}
if (rt.seq.isEmpty(self.moves)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Die Platte liegt in der Ausgangslage. Drehe und wende sie.", "The plate is in its starting position. Turn and flip it."));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + rt.int(rt.seq.count(self.found)) + (" von 6 Lagen gefunden. Oben liegt die ") + rt.int(GrpTriangle_top(GrpPlateVisual_state(self))) + "."), ("" + rt.int(rt.seq.count(self.found)) + (" of 6 positions found. Corner ") + rt.int(GrpTriangle_top(GrpPlateVisual_state(self))) + (" is on top."))));
}
export const GrpUndoVisual = rt.struct("GrpUndoVisual", 'view', [{ n: "moves", w: 'State', d: () => [] }], { body: (self) => GrpUndoVisual_body(self) });
export function GrpUndoVisual_body(self) {
let start = GrpTriangle_product(GrpTriangle_turn(), GrpTriangle_flip());
let now = rt.seq.reduce(self.moves, start, (($0, $1) => GrpTriangle_product(($1 ? GrpTriangle_turnBack() : GrpTriangle_flip()), $0)));
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text(("" + ("Jetzt: ") + GrpTriangle_spoken(now) + (". Ziel: ") + GrpTriangle_spoken(0)), ("" + ("Now: ") + GrpTriangle_spoken(now) + (". Goal: ") + GrpTriangle_spoken(0))), ((context, size) => {
Ctx_seqLabel(context, rt.text("jetzt", "now"), rt.point((size.width * 0.27), 14), undefined, undefined, 12, true);
Ctx_seqLabel(context, rt.text("Ziel", "goal"), rt.point((size.width * 0.73), 14), undefined, undefined, 12, true);
Ctx_grpPlate(context, now, rt.point((size.width * 0.27), 114), 60, true);
Ctx_grpPlate(context, 0, rt.point((size.width * 0.73), 114), 60, true);
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Zurückdrehen", "Turn back"), "arrow.clockwise", (!rt.seq.contains(self.moves, true)), (() => (self.moves = rt.seq.append(self.moves, true))));
let $__builder1 = SeqButton(rt.text("Wenden", "Flip"), "arrow.left.and.right", (!rt.seq.contains(self.moves, false)), (() => (self.moves = rt.seq.append(self.moves, false))));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2$2 = rt.v.hstack(0.5, 10, (() => {
let $__builder0$3 = GrpUndoVisual_status(self);
let $__builder1$3 = null;
if ((!rt.seq.isEmpty(self.moves))) {
let $__builder2 = SeqResetButton((() => self.moves = []));
let $__builder3 = $__builder2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2);
})), "success", rt.eq(self.moves, [true, false]), ((_u, now$2) => now$2));
return $__builder0$4;
}
export function GrpUndoVisual_status(self) {
return (() => { $W2: { const $s1 = self.moves;
if (rt.eq([], $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Erst wurde gewendet, dann gedreht. Was nimmst du zuerst zurück?", "It was flipped first, then turned. What do you undo first?"));
break $W2; }
if (rt.eq([true], $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Die Drehung ist weg. Jetzt liegt die Platte so, als wäre nur gewendet worden.", "The turn is gone. The plate now lies as if it had only been flipped."));
break $W2; }
if (rt.eq([false], $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Die Vorderseite liegt schon oben. Fehlt nur noch das Zurückdrehen?", "The front is already up. Is turning back all that is missing?"));
break $W2; }
if (rt.eq([true, false], $s1)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Geschafft: erst zurückdrehen, dann wenden. Das ist s ◦ r².", "Done: first turn back, then flip. That is s ◦ r²."));
break $W2; }
{
return SeqStatus(SeqStatus_Mood.bad, rt.text("Die Vorderseite ist oben, aber die Platte ist verdreht. Setz zurück und fang mit dem letzten Handgriff an.", "The front is up, but the plate is rotated. Reset and start with the last move."));
break $W2; }
} })();
}
export const GrpClockVisual = rt.struct("GrpClockVisual", 'view', [{ n: "choice", w: 'State', d: () => 2 }, { n: "first", w: 'State', d: () => 5.0 }, { n: "second", w: 'State', d: () => 2.0 }], { body: (self) => GrpClockVisual_body(self) });
export const GrpClockVisual_sizes = rt.lazy(() => [4, 7, 12]);
export function GrpClockVisual_body(self) {
let n = rt.seq.at(GrpClockVisual_sizes(), self.choice);
let a = Math.min(Math.trunc(self.first), (n - 1)); let b = Math.min(Math.trunc(self.second), (n - 1));
let sum = (a + b); let rest = (sum % n);
let $__builder0$2 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(GrpClockVisual_sizes(), (($0) => ("" + ("\\(\\mathbb{Z}/") + rt.int($0) + ("\\)")))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(236, rt.text(("" + ("Uhr mit ") + rt.int(n) + (" Stunden, der Zeiger steht auf ") + rt.int(rest)), ("" + ("Clock with ") + rt.int(n) + (" hours, the hand points to ") + rt.int(rest))), ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2));
function point(hour, radius) {
let angle = (((2 * Math.PI) * hour) / n);
return rt.point((center.x + (radius * Math.sin(angle))), (center.y - (radius * Math.cos(angle))));
}
function arc(from, length, radius$2, color) {
if (!((length > 0))) {
return;
}
let path = rt.paths.empty();
let steps = (12 * length);
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, steps, true), (($0$2) => point((from + ($0$2 / 12)), radius$2)))));
rt.ctx.stroke(context, path, color, rt.strokeStyle(8, "round"));
}
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - 108), (center.y - 108), 216, 216)), rt.color.card);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - 108), (center.y - 108), 216, 216)), rt.color.border, 1.5);
arc(0, a, 66, SeqColor_point());
arc(a, b, 52, SeqColor_marker());
Ctx_seqLine(context, center, point(rest, 38), ((rest === 0) ? SeqColor_good() : rt.color.ink), 4);
Ctx_seqDot(context, center, rt.color.ink, 5);
$L1: for (const hour$2 of rt.iter(new rt.Range(0, n, false))) {

let at = point(hour$2, 90);
if ((hour$2 === rest)) {
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((at.x - 14), (at.y - 14), 28, 28)), ((rest === 0) ? SeqColor_good() : rt.color.secondary));
}
Ctx_seqLabel(context, ("" + rt.int(hour$2)), at, undefined, ((hour$2 === rest) ? rt.color.card : rt.color.ink), 15, true);
}
}));
let $__builder2 = SeqSlider(rt.text("a (blau)", "a (blue)"), ("" + ("a = ") + rt.int(a)), rt.binding(self, "first"), new rt.Range(0, (n - 1), true));
let $__builder3 = SeqSlider(rt.text("b (gelb)", "b (yellow)"), ("" + ("b = ") + rt.int(b)), rt.binding(self, "second"), new rt.Range(0, (n - 1), true));
let $__builder4;
if ((rest === 0)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, ((a === 0) ? rt.text("0 + 0 = 0. Die 0 ist neutral und zu sich selbst invers. Stell ein anderes a ein.", "0 + 0 = 0. 0 is neutral and its own inverse. Choose another a.") : rt.text(("" + rt.int(a) + (" + ") + rt.int(b) + (" = ") + rt.int(n) + (", also 0 auf dieser Uhr. ") + rt.int(b) + (" ist invers zu ") + rt.int(a) + "."), ("" + rt.int(a) + (" + ") + rt.int(b) + (" = ") + rt.int(n) + (", which is 0 on this clock. ") + rt.int(b) + (" is the inverse of ") + rt.int(a) + "."))));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, ((sum >= n) ? rt.text(("" + rt.int(a) + (" + ") + rt.int(b) + (" = ") + rt.int(sum) + (", und ") + rt.int(sum) + (" − ") + rt.int(n) + (" = ") + rt.int(rest) + (". Welches b führt auf die 0?")), ("" + rt.int(a) + (" + ") + rt.int(b) + (" = ") + rt.int(sum) + (", and ") + rt.int(sum) + (" − ") + rt.int(n) + (" = ") + rt.int(rest) + (". Which b leads to 0?"))) : rt.text(("" + rt.int(a) + (" + ") + rt.int(b) + (" = ") + rt.int(sum) + (". Welches b führt auf die 0?")), ("" + rt.int(a) + (" + ") + rt.int(b) + (" = ") + rt.int(sum) + (". Which b leads to 0?")))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), self.choice, undefined, (() => {
let top = (rt.seq.at(GrpClockVisual_sizes(), self.choice) - 1);
self.first = Math.min(self.first, top);
self.second = Math.min(self.second, top);
})), "success", ((rest === 0) && (a > 0)), ((_u, now) => now));
return $__builder0$2;
}
export const GrpSudokuVisual = rt.struct("GrpSudokuVisual", 'view', [{ n: "cells", w: 'State', d: () => rt.seq.repeat((-1), 9) }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => GrpSudokuVisual_body(self) });
export const GrpSudokuVisual_names = rt.lazy(() => ["e", "a", "b", "c"]);
export const GrpSudokuVisual_solutions = rt.lazy(() => [[0, 3, 2, 3, 0, 1, 2, 1, 0], [0, 3, 2, 3, 1, 0, 2, 0, 1], [2, 3, 0, 3, 0, 1, 0, 1, 2], [3, 0, 2, 0, 3, 1, 2, 1, 0]]);
export function GrpSudokuVisual_entry(self, row, column) {
return ((row === 0) ? column : ((column === 0) ? row : rt.seq.at(self.cells, (((3 * (row - 1)) + column) - 1))));
}
export function GrpSudokuVisual_clashes(self, row, column) {
let value = GrpSudokuVisual_entry(self, row, column);
if (!((value >= 0))) {
return false;
}
return rt.seq.some(new rt.Range(0, 4, false), (($0) => ((($0 !== column) && (GrpSudokuVisual_entry(self, row, $0) === value)) || (($0 !== row) && (GrpSudokuVisual_entry(self, $0, column) === value)))));
}
export function GrpSudokuVisual_hasClash(self) {
return rt.seq.some(new rt.Range(1, 4, false), ((row) => rt.seq.some(new rt.Range(1, 4, false), (($0) => GrpSudokuVisual_clashes(self, row, $0)))));
}
export function GrpSudokuVisual_isSolved(self) {
return ((!rt.seq.contains(self.cells, (-1))) && (!GrpSudokuVisual_hasClash(self)));
}
export function GrpSudokuVisual_canFinish(self) {
return rt.seq.some(GrpSudokuVisual_solutions(), ((solution) => rt.seq.every(rt.seq.indices(self.cells), (($0) => ((rt.seq.at(self.cells, $0) < 0) || (rt.seq.at(self.cells, $0) === rt.seq.at(solution, $0)))))));
}
export function GrpSudokuVisual_isMattress(self) {
return rt.seq.every(new rt.Range(1, 4, false), (($0) => (GrpSudokuVisual_entry(self, $0, $0) === 0)));
}
export function GrpSudokuVisual_body(self) {
let $__builder0$3 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = GrpTable("◦", GrpSudokuVisual_names(), ((row, column) => {
let value = GrpSudokuVisual_entry(self, row, column);
let fixed = ((row === 0) || (column === 0));
let tint = ((value < 0) ? null : (fixed ? SeqColor_point() : (GrpSudokuVisual_clashes(self, row, column) ? SeqColor_bad() : ((GrpSudokuVisual_isSolved(self) && (row === column)) ? SeqColor_good() : SeqColor_marker()))));
return GrpTable_Cell(((value < 0) ? "" : rt.seq.at(GrpSudokuVisual_names(), value)), tint, (!fixed), GrpSudokuVisual_spoken(self, row, column));
}), ((row$2, column$2) => {
let index = (((3 * (row$2 - 1)) + column$2) - 1);
self.cells = rt.setAt(self.cells, index, ((rt.seq.at(self.cells, index) === 3) ? (-1) : (rt.seq.at(self.cells, index) + 1)));
if (GrpSudokuVisual_isSolved(self)) {
(($t1) => (self.found = $t1[0], $t1[1]))(rt.sets.insert(self.found, GrpSudokuVisual_isMattress(self)));
}
}));
let $__builder1$2 = rt.v.hstack(0.5, 10, (() => {
let $__builder0$2 = GrpSudokuVisual_status(self);
let $__builder1 = null;
if (rt.seq.some(self.cells, (($0) => ($0 >= 0)))) {
let $__builder2 = SeqResetButton((() => self.cells = rt.seq.repeat((-1), 9)));
let $__builder3 = $__builder2;
$__builder1 = rt.v.maybe($__builder3);
} else {
$__builder1 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1);
}));
return rt.v.block($__builder0, $__builder1$2);
})), "selection", self.cells), "success", GrpSudokuVisual_isSolved(self), ((_u, now) => now));
return $__builder0$3;
}
export function GrpSudokuVisual_spoken(self, row, column) {
let value = GrpSudokuVisual_entry(self, row, column);
if (!((value >= 0))) {
return rt.text("leer", "empty");
}
return (rt.seq.at(GrpSudokuVisual_names(), value) + ((((row > 0) && (column > 0)) && GrpSudokuVisual_clashes(self, row, column)) ? rt.text(", doppelt", ", repeated") : ""));
}
export function GrpSudokuVisual_status(self) {
if (GrpSudokuVisual_isSolved(self)) {
let more = ((rt.seq.count(self.found) === 2) ? rt.text(" Damit hast du beide Baupläne.", " Now you have both blueprints.") : (GrpSudokuVisual_isMattress(self) ? rt.text(" Setz zurück und such eine Lösung, bei der auf der Diagonale nicht nur e steht.", " Reset and look for a solution whose diagonal shows more than e.") : rt.text(" Setz zurück und such eine Lösung, die keine Uhr ist.", " Reset and look for a solution that is not a clock.")));
if (GrpSudokuVisual_isMattress(self)) {
return SeqStatus(SeqStatus_Mood.good, (rt.text("Auf der Diagonale steht nur e. Das ist die Matratze.", "The diagonal shows only e. That is the mattress.") + more));
}
let x = (rt.seq.firstWhere(new rt.Range(1, 4, false), (($0) => (GrpSudokuVisual_entry(self, $0, $0) !== 0))) ?? 1);
let second = GrpSudokuVisual_entry(self, x, x); let third = GrpSudokuVisual_entry(self, x, second);
let chain = ("" + rt.seq.at(GrpSudokuVisual_names(), x) + (", ") + rt.seq.at(GrpSudokuVisual_names(), second) + (", ") + rt.seq.at(GrpSudokuVisual_names(), third) + (", e"));
return SeqStatus(SeqStatus_Mood.good, (rt.text(("" + ("Immer wieder ") + rt.seq.at(GrpSudokuVisual_names(), x) + (" ergibt ") + chain + (". Das ist eine Uhr mit vier Stunden.")), ("" + ("Repeating ") + rt.seq.at(GrpSudokuVisual_names(), x) + (" gives ") + chain + (". That is a clock with four hours."))) + more));
}
if (GrpSudokuVisual_hasClash(self)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("In einer Zeile oder Spalte steht ein Element doppelt. Das verbietet die Kürzungsregel.", "An element appears twice in a row or column. The cancellation rule forbids that."));
}
if ((!GrpSudokuVisual_canFinish(self))) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Noch steht nichts doppelt, aber so lässt sich die Tafel nicht mehr füllen. Ändere eines deiner Felder.", "Nothing is repeated yet, but the table can no longer be completed this way. Change one of your cells."));
}
let left = rt.seq.count(rt.seq.filter(self.cells, (($0$2) => ($0$2 < 0))));
return SeqStatus(SeqStatus_Mood.neutral, ((left === 9) ? rt.text("Fang mit a ◦ a an. Was kann dort stehen und was nicht?", "Start with a ◦ a. What can stand there and what cannot?") : rt.text(("" + ("Bisher passt alles. Noch ") + rt.int(left) + (" Felder. Manche sind schon erzwungen.")), ("" + ("Everything fits so far. ") + rt.int(left) + (" cells to go. Some are already forced.")))));
}
export const GrpCyclesVisual = rt.struct("GrpCyclesVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "cycles", w: 'State', d: () => [[1]] }, { n: "isDone", w: 'State', d: () => false }, { n: "wrong", w: 'State', d: () => null }], { body: (self) => GrpCyclesVisual_body(self) });
export const GrpCyclesVisual_maps = rt.lazy(() => [[3, 5, 4, 1, 2, 6], [4, 6, 3, 5, 1, 2]]);
export function GrpCyclesVisual_image(self, x) {
return rt.seq.at(rt.seq.at(GrpCyclesVisual_maps(), self.choice), (x - 1));
}
export function GrpCyclesVisual_current(self) {
return (rt.seq.last(rt.seq.at(self.cycles, (rt.seq.count(self.cycles) - 1))) ?? 1);
}
export function GrpCyclesVisual_notation(self) {
let shown = (self.isDone ? rt.seq.filter(self.cycles, (($0) => (rt.seq.count($0) > 1))) : self.cycles);
return rt.seq.joined(rt.seq.map(rt.seq.enumerated(shown), ((index, cycle) => {
let open = ((!self.isDone) && (index === (rt.seq.count(shown) - 1)));
return (("(" + rt.seq.joined(rt.seq.map(cycle, ((value) => rt.int(value))), " ")) + (open ? " …" : ")"));
})));
}
export function GrpCyclesVisual_body(self) {
let used = rt.set(rt.seq.flatMap(self.cycles, (($0) => $0)));
let $__builder0$4 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\alpha\\)", "\\(\\beta\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(116, (rt.text("Zwei-Zeilen-Form: ", "Two-line form: ") + rt.seq.joined(rt.seq.map(new rt.Range(1, 6, true), (($0$2) => ("" + rt.int($0$2) + (" → ") + rt.int(GrpCyclesVisual_image(self, $0$2))))), ", ")), ((context, size) => {
let step = ((size.width - 24) / 6);
$L1: for (const x of rt.iter(new rt.Range(1, 6, true))) {

let column = (12 + (step * (x - 0.5)));
let active = ((!self.isDone) && (x === GrpCyclesVisual_current(self)));
if (active) {
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect((column - 20), 8, 40, 100), 12), rt.alpha(SeqColor_marker(), 0.75));
}
let ink = (active ? rt.color.navy : (rt.seq.contains(used, x) ? SeqColor_point() : rt.color.ink));
Ctx_seqLabel(context, ("" + rt.int(x)), rt.point(column, 28), undefined, ink, 20, true);
Ctx_seqLabel(context, "↓", rt.point(column, 57), undefined, (active ? rt.color.navy : rt.color.secondary), 15, true);
Ctx_seqLabel(context, ("" + rt.int(GrpCyclesVisual_image(self, x))), rt.point(column, 87), undefined, ink, 20, true);
}
}));
let $__builder2$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Zykel", "Cycles")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(GrpCyclesVisual_notation(self)), rt.appFont(22, "display")), rt.color.ink), 1), 0.7);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = GrpKeys([...rt.iter(new rt.Range(1, 6, true))], (!self.isDone), ((self$) => ((value) => GrpCyclesVisual_answer(self$, value)))(self));
let $__builder4 = rt.v.hstack(0.5, 10, (() => {
let $__builder0$3 = GrpCyclesVisual_status(self);
let $__builder1$3 = null;
if ((rt.seq.count(used) > 1)) {
let $__builder2$3 = SeqResetButton(((self$$2) => (() => GrpCyclesVisual_reset(self$$2)))(self));
let $__builder3$2 = $__builder2$3;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), self.choice, undefined, (() => GrpCyclesVisual_reset(self))), "success", self.isDone, ((_u, now) => now));
return $__builder0$4;
}
export function GrpCyclesVisual_reset(self) {
self.cycles = [[1]];
self.isDone = false;
self.wrong = null;
}
export function GrpCyclesVisual_answer(self, value) {
if (!((value === GrpCyclesVisual_image(self, GrpCyclesVisual_current(self))))) {
self.wrong = value;
return;
}
self.wrong = null;
if (!((value === rt.seq.at(rt.seq.at(self.cycles, (rt.seq.count(self.cycles) - 1)), 0)))) {
(self.cycles = rt.setAt(self.cycles, (rt.seq.count(self.cycles) - 1), rt.seq.append(rt.seq.at(self.cycles, (rt.seq.count(self.cycles) - 1)), value)));
return;
}
let used = rt.set(rt.seq.flatMap(self.cycles, (($0) => $0)));
{ let $c1, next; if (($c1 = rt.seq.firstWhere(new rt.Range(1, 6, true), (($0$2) => (!rt.seq.contains(used, $0$2)))), true) && $c1 != null && (next = $c1, true)) {
(self.cycles = rt.seq.append(self.cycles, [next]));
} else {
self.isDone = true;
} }
}
export function GrpCyclesVisual_status(self) {
if (self.isDone) {
let fixed = rt.seq.joined(rt.seq.map(rt.seq.filter(new rt.Range(1, 6, true), (($0) => (GrpCyclesVisual_image(self, $0) === $0))), ((value) => rt.int(value))), ", ");
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Alle Zahlen sind verteilt. Der Fixpunkt ") + fixed + (" wird weggelassen.")), ("" + ("All numbers are placed. The fixed point ") + fixed + (" is left out."))));
}
{ let $c1, wrong; if (($c1 = self.wrong, true) && $c1 != null && (wrong = $c1, true)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Nicht die ") + rt.int(wrong) + (". Such die ") + rt.int(GrpCyclesVisual_current(self)) + (" oben und lies die Zahl darunter.")), ("" + ("Not ") + rt.int(wrong) + (". Find ") + rt.int(GrpCyclesVisual_current(self)) + (" in the top row and read the number below."))));
} }
let last = rt.seq.at(self.cycles, (rt.seq.count(self.cycles) - 1));
if (((rt.seq.count(last) === 1) && (rt.seq.count(self.cycles) > 1))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Der Kreis ist geschlossen. Kleinste freie Zahl ist die ") + rt.int(GrpCyclesVisual_current(self)) + (". Wohin geht sie?")), ("" + ("The loop is closed. The smallest free number is ") + rt.int(GrpCyclesVisual_current(self)) + (". Where does it go?"))));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Wohin geht die ") + rt.int(GrpCyclesVisual_current(self)) + ("? Tippe auf die Zahl.")), ("" + ("Where does ") + rt.int(GrpCyclesVisual_current(self)) + (" go? Tap the number."))));
}
export const GrpComposeVisual = rt.struct("GrpComposeVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "solved", w: 'State', d: () => [] }, { n: "wrong", w: 'State', d: () => null }], { body: (self) => GrpComposeVisual_body(self) });
export const GrpComposeVisual_sigma = rt.lazy(() => [3, 5, 4, 1, 2]);
export const GrpComposeVisual_tau = rt.lazy(() => [2, 1, 4, 3, 5]);
export function GrpComposeVisual_stations(self) {
return (($t1) => [$t1[0], $t1[1]])(((self.choice === 0) ? [GrpComposeVisual_tau(), GrpComposeVisual_sigma()] : [GrpComposeVisual_sigma(), GrpComposeVisual_tau()]));
}
export function GrpComposeVisual_middle(self, x) {
return rt.seq.at(GrpComposeVisual_stations(self)[0], (x - 1));
}
export function GrpComposeVisual_end(self, x) {
return rt.seq.at(GrpComposeVisual_stations(self)[1], (GrpComposeVisual_middle(self, x) - 1));
}
export function GrpComposeVisual_current(self) {
let $c1, last; if (!(($c1 = rt.seq.last(self.solved), true) && $c1 != null && (last = $c1, true))) {
return 1;
}
return (rt.seq.contains(self.solved, GrpComposeVisual_end(self, last)) ? rt.seq.firstWhere(new rt.Range(1, 5, true), (($0) => (!rt.seq.contains(self.solved, $0)))) : GrpComposeVisual_end(self, last));
}
export function GrpComposeVisual_result(self) {
let text = ""; let used = rt.set([]);
$L1: for (const start of rt.iter(new rt.Range(1, 5, true))) {
 if (!((!rt.seq.contains(used, start)))) continue;
let cycle = [start];
$L2: while ((GrpComposeVisual_end(self, rt.seq.at(cycle, (rt.seq.count(cycle) - 1))) !== start)) {

(cycle = rt.seq.append(cycle, GrpComposeVisual_end(self, rt.seq.at(cycle, (rt.seq.count(cycle) - 1)))));
}
(used = rt.sets.union(used, cycle));
if ((rt.seq.count(cycle) > 1)) {
(text = (text + (("(" + rt.seq.joined(rt.seq.map(cycle, ((value) => rt.int(value))), " ")) + ")")));
}
}
return text;
}
export function GrpComposeVisual_body(self) {
let names = ((self.choice === 0) ? ["τ", "σ"] : ["σ", "τ"]);
let $__builder0$3 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\sigma \\circ \\tau\\)", "\\(\\tau \\circ \\sigma\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(222, (rt.text(("" + ("Zahlen 1 bis 5 laufen erst durch ") + rt.seq.at(names, 0) + (", dann durch ") + rt.seq.at(names, 1) + (". ")), ("" + ("Numbers 1 to 5 pass first through ") + rt.seq.at(names, 0) + (", then through ") + rt.seq.at(names, 1) + (". "))) + rt.seq.joined(rt.seq.map(rt.seq.zip(names, [GrpComposeVisual_stations(self)[0], GrpComposeVisual_stations(self)[1]]), ((name, map) => (("" + name + (": ")) + rt.seq.joined(rt.seq.map(rt.seq.enumerated(map), (($0, $1) => ("" + rt.int(($0 + 1)) + (" → ") + rt.int($1)))), ", ")))), ". ")), ((context, size) => {
let columns = [40, (size.width / 2), (size.width - 40)];
function point(column, x) {
return rt.point(rt.seq.at(columns, column), (44 + ((x - 1) * 38)));
}
Ctx_seqLabel(context, (rt.text("erst ", "first ") + rt.seq.at(names, 0)), rt.point(((rt.seq.at(columns, 0) + rt.seq.at(columns, 1)) / 2), 16), undefined, undefined, 14, true);
Ctx_seqLabel(context, (rt.text("dann ", "then ") + rt.seq.at(names, 1)), rt.point(((rt.seq.at(columns, 1) + rt.seq.at(columns, 2)) / 2), 16), undefined, undefined, 14, true);
$L1: for (const x$2 of rt.iter(rt.seq.sortedBy(new rt.Range(1, 5, true), ((a, _u) => !rt.eq(a, rt.seq.last(self.solved)))))) {

let isLast = rt.eq(x$2, rt.seq.last(self.solved));
let color = (isLast ? SeqColor_good() : (rt.seq.contains(self.solved, x$2) ? rt.alpha(SeqColor_point(), 0.55) : rt.alpha(rt.color.tertiary, 0.6)));
let width = (isLast ? 4 : 2);
Ctx_seqLine(context, point(0, x$2), point(1, GrpComposeVisual_middle(self, x$2)), color, width);
Ctx_seqLine(context, point(1, GrpComposeVisual_middle(self, x$2)), point(2, GrpComposeVisual_end(self, x$2)), color, width);
}
$L2: for (const column$2 of rt.iter(new rt.Range(0, 3, false))) {

$L3: for (const x$3 of rt.iter(new rt.Range(1, 5, true))) {

let at = point(column$2, x$3);
let isStart = ((column$2 === 0) && rt.eq(x$3, GrpComposeVisual_current(self)));
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((at.x - 14), (at.y - 14), 28, 28)), (isStart ? SeqColor_marker() : rt.color.card));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((at.x - 14), (at.y - 14), 28, 28)), rt.color.border, 1.5);
Ctx_seqLabel(context, ("" + rt.int(x$3)), at, undefined, (isStart ? rt.color.navy : rt.color.ink), 15, true);
}
}
}));
let $__builder2 = GrpKeys([...rt.iter(new rt.Range(1, 5, true))], !rt.eq(GrpComposeVisual_current(self), null), ((self$) => ((value) => GrpComposeVisual_answer(self$, value)))(self));
let $__builder3$2 = rt.v.hstack(0.5, 10, (() => {
let $__builder0$2 = GrpComposeVisual_status(self);
let $__builder1$2 = null;
if ((!rt.seq.isEmpty(self.solved))) {
let $__builder2$2 = SeqResetButton(((self$$2) => (() => GrpComposeVisual_reset(self$$2)))(self));
let $__builder3 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2);
})), self.choice, undefined, (() => GrpComposeVisual_reset(self))), "success", rt.eq(GrpComposeVisual_current(self), null), ((_u$2, now) => now));
return $__builder0$3;
}
export function GrpComposeVisual_reset(self) {
self.solved = [];
self.wrong = null;
}
export function GrpComposeVisual_answer(self, value) {
let $c1, x; if (!(($c1 = GrpComposeVisual_current(self), true) && $c1 != null && (x = $c1, true))) {
return;
}
if ((value === GrpComposeVisual_end(self, x))) {
(self.solved = rt.seq.append(self.solved, x));
self.wrong = null;
} else {
self.wrong = value;
}
}
export function GrpComposeVisual_status(self) {
let names = ((self.choice === 0) ? ["τ", "σ"] : ["σ", "τ"]);
let $c1, x; if (!(($c1 = GrpComposeVisual_current(self), true) && $c1 != null && (x = $c1, true))) {
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Fertig: ") + rt.seq.at(names, 1) + (" ◦ ") + rt.seq.at(names, 0) + (" = ") + GrpComposeVisual_result(self) + (". Vergleiche mit der anderen Reihenfolge.")), ("" + ("Done: ") + rt.seq.at(names, 1) + (" ◦ ") + rt.seq.at(names, 0) + (" = ") + GrpComposeVisual_result(self) + (". Compare with the other order."))));
}
{ let $c2, wrong; if (($c2 = self.wrong, true) && $c2 != null && (wrong = $c2, true)) {
return SeqStatus(SeqStatus_Mood.bad, ((wrong === GrpComposeVisual_middle(self, x)) ? rt.text(("" + ("Die ") + rt.int(wrong) + (" kommt nach ") + rt.seq.at(names, 0) + (" heraus. Jetzt muss sie noch durch ") + rt.seq.at(names, 1) + "."), ("" + rt.int(wrong) + (" is what comes out after ") + rt.seq.at(names, 0) + (". It still has to pass through ") + rt.seq.at(names, 1) + ".")) : rt.text(("" + ("Nicht die ") + rt.int(wrong) + (". Folge der Linie ab der ") + rt.int(x) + (" durch beide Stationen.")), ("" + ("Not ") + rt.int(wrong) + (". Follow the line from ") + rt.int(x) + (" through both stations.")))));
} }
let $c3, last; if (!(($c3 = rt.seq.last(self.solved), true) && $c3 != null && (last = $c3, true))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Wo landet die 1 am Ende? Tippe auf die Zahl.", "Where does 1 end up? Tap the number."));
}
let done = ("" + rt.int(last) + (" → ") + rt.int(GrpComposeVisual_middle(self, last)) + (" → ") + rt.int(GrpComposeVisual_end(self, last)) + (". "));
return SeqStatus(SeqStatus_Mood.neutral, (done + (rt.seq.contains(self.solved, GrpComposeVisual_end(self, last)) ? rt.text(("" + ("Der Kreis ist geschlossen. Nimm die nächste freie Zahl: Wo landet die ") + rt.int(x) + ("?")), ("" + ("The loop is closed. Take the next free number: where does ") + rt.int(x) + (" end up?"))) : rt.text(("" + ("Mach mit der ") + rt.int(x) + (" weiter. Wo landet sie?")), ("" + ("Continue with ") + rt.int(x) + (". Where does it end up?"))))));
}
