// Erzeugt mit `npm run port-visuals` aus LessonBijectiveVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const BijDiagram = rt.struct("BijDiagram", 'view', [{ n: "names" }, { n: "columns" }, { n: "maps" }, { n: "hits" }, { n: "height", d: () => 200 }, { n: "onTap" }], { body: (self) => BijDiagram_body(self) });
export const BijDiagram_radius = rt.lazy(() => 19);
export function BijDiagram_point(self, column, row, size) {
let inset = 46;
let step = ((size.width - (2 * inset)) / (rt.seq.count(self.columns) - 1));
let usable = (size.height - 34);
let y = (28 + ((usable * (row + 0.5)) / rt.seq.count(rt.seq.at(self.columns, column))));
return rt.point((inset + (step * column)), y);
}
export function BijDiagram_isReached(self, column, row) {
return ((column === 0) || rt.seq.contains(rt.seq.at(self.maps, (column - 1)), row));
}
export function BijDiagram_draw(self, context, size) {
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(self.names))) {
if (!(true)) continue; let column = $i1[0]; let name = $i1[1];
Ctx_seqLabel(context, name, rt.point(BijDiagram_point(self, column, 0, size).x, 13), undefined, rt.color.secondary, 14, true);
}
$L4: for (const $i3 of rt.iter(rt.seq.enumerated(self.maps))) {
if (!(true)) continue; let column$2 = $i3[0]; let map = $i3[1];
$L6: for (const $i5 of rt.iter(rt.seq.enumerated(map))) {
if (!(true)) continue; let row = $i5[0]; let target = $i5[1];
let a = BijDiagram_point(self, column$2, row, size); let b = BijDiagram_point(self, (column$2 + 1), target, size);
let color = (BijDiagram_isReached(self, column$2, row) ? SeqColor_point() : rt.color.tertiary);
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.max(1, Math.sqrt(((dx * dx) + (dy * dy))));
let ux = (dx / length); let uy = (dy / length);
let start = rt.point((a.x + (ux * (BijDiagram_radius() + 3))), (a.y + (uy * (BijDiagram_radius() + 3))));
let end = rt.point((b.x - (ux * (BijDiagram_radius() + 4))), (b.y - (uy * (BijDiagram_radius() + 4))));
Ctx_seqLine(context, start, end, color, 2.5);
$L7: for (const side of rt.iter([1, (-1)])) {

let tip = rt.point(((end.x - (9 * ux)) - ((side * 5.5) * uy)), ((end.y - (9 * uy)) + ((side * 5.5) * ux)));
Ctx_seqLine(context, end, tip, color, 2.5);
}
}
}
$L9: for (const $i8 of rt.iter(rt.seq.enumerated(self.columns))) {
if (!(true)) continue; let column$3 = $i8[0]; let items = $i8[1];
$L11: for (const $i10 of rt.iter(rt.seq.enumerated(items))) {
if (!(true)) continue; let row$2 = $i10[0]; let item = $i10[1];
let p = BijDiagram_point(self, column$3, row$2, size);
let isLast = (column$3 === (rt.seq.count(self.columns) - 1));
let tint = (isLast ? ((rt.seq.at(self.hits, row$2) === 1) ? SeqColor_good() : SeqColor_bad()) : (BijDiagram_isReached(self, column$3, row$2) ? SeqColor_point() : rt.color.tertiary));
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((p.x - BijDiagram_radius()), (p.y - BijDiagram_radius()), (2 * BijDiagram_radius()), (2 * BijDiagram_radius())));
rt.ctx.fill(context, circle, rt.color.card);
rt.ctx.fill(context, circle, rt.alpha(tint, 0.16));
rt.ctx.stroke(context, circle, tint, rt.strokeStyle(2, undefined, undefined, undefined, ((isLast && (rt.seq.at(self.hits, row$2) === 0)) ? [4, 4] : [])));
Ctx_seqLabel(context, item, p, undefined, rt.color.ink, 16, true);
}
}
}
export function BijDiagram_summary(self) {
return rt.seq.joined(rt.seq.map(rt.seq.enumerated(self.maps), ((column, map) => rt.seq.joined(rt.seq.map(rt.seq.enumerated(map), (($0) => ("" + rt.seq.at(rt.seq.at(self.columns, column), $0[0]) + (" → ") + rt.seq.at(rt.seq.at(self.columns, (column + 1)), $0[1])))), ", "))), "; ");
}
export function BijDiagram_body(self) {
let $__builder0$6 = rt.v.haptic(rt.v.overlayOf(SeqPlot(self.height, (rt.text("Pfeilbild: ", "Arrow diagram: ") + BijDiagram_summary(self)), ((self$) => ((context, size) => BijDiagram_draw(self$, context, size)))(self)), undefined, (() => {
let $__builder0$5 = rt.v.geometry(((geo) => {
let $__builder0$4 = rt.v.each(rt.seq.indices(self.maps), (($k1) => $k1), ((column) => {
let $__builder0$3 = rt.v.each(rt.seq.indices(rt.seq.at(self.maps, column)), (($k2) => $k2), ((row) => {
let $__builder0$2 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.position(rt.v.button((() => rt.animate(null, (() => self.onTap(column, row)))), (() => {
let $__builder0 = rt.v.frame(rt.color.clear, 52, 48);
return $__builder0;
})), BijDiagram_point(self, column, row, geo.size)), rt.text(("" + ("Pfeil von ") + rt.seq.at(rt.seq.at(self.columns, column), row) + (" verschieben")), ("" + ("Move the arrow of ") + rt.seq.at(rt.seq.at(self.columns, column), row)))), rt.seq.at(rt.seq.at(self.columns, (column + 1)), rt.seq.at(rt.seq.at(self.maps, column), row)));
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
}));
return $__builder0$5;
})), "selection", self.maps);
return $__builder0$6;
}
export function bijHits(map, count) {
return rt.seq.map(new rt.Range(0, count, false), ((y) => rt.seq.count(rt.seq.filter(map, (($0) => ($0 === y))))));
}
export function bijCurve(scale, range, value, mirrored = false) {
let path = rt.paths.empty();
let steps = 240;
$L1: for (const i of rt.iter(new rt.Range(0, steps, true))) {

let t = (range.lowerBound + (((range.upperBound - range.lowerBound) * i) / steps));
let v = Math.min(60, Math.max((-60), value(t)));
let p = (mirrored ? SeqScale_point(scale, v, t) : SeqScale_point(scale, t, v));
if ((i === 0)) {
(path = rt.paths.move(path, p));
} else {
(path = rt.paths.line(path, p));
}
}
return path;
}
export function Ctx_bijClipped(self, scale) {
let inner = self;
(inner = rt.ctx.clip(inner, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, 0, (scale.size.width - scale.left), ((scale.size.height - scale.bottom) + 4)))));
return inner;
}
export function Ctx_bijCross(self, scale) {
let color = rt.alpha(rt.color.tertiary, 0.7);
Ctx_seqLine(self, rt.point(scale.left, SeqScale_y_2(scale, 0)), rt.point((scale.size.width - 8), SeqScale_y_2(scale, 0)), color, 1.2);
Ctx_seqLine(self, rt.point(SeqScale_x_2(scale, 0), 6), rt.point(SeqScale_x_2(scale, 0), (scale.size.height - scale.bottom)), color, 1.2);
}
export const BijHallVisual = rt.struct("BijHallVisual", 'view', [{ n: "hall", w: 'State', d: () => 0 }, { n: "guess", w: 'State', d: () => (-1) }], { body: (self) => BijHallVisual_body(self) });
export const BijHallVisual_columns = rt.lazy(() => 8);
export const BijHallVisual_rows = rt.lazy(() => 3);
export const BijHallVisual_persons = rt.lazy(() => [26, 22, 24]);
export const BijHallVisual_doubled = rt.lazy(() => [rt.set([5, 18]), rt.set([]), rt.set([])]);
export const BijHallVisual_empty = rt.lazy(() => [rt.set([]), rt.set([10, 23]), rt.set([])]);
export const BijHallVisual_solution = rt.lazy(() => [0, 2, 1]);
export function BijHallVisual_seated(self) {
return (self.guess >= 0);
}
export function BijHallVisual_draw(self, context, size) {
let cell = ((size.width - 24) / BijHallVisual_columns());
let top = 112;
$L1: for (const index of rt.iter(new rt.Range(0, (BijHallVisual_columns() * BijHallVisual_rows()), false))) {

let column = (index % BijHallVisual_columns()); let row = Math.trunc(index / BijHallVisual_columns());
let center = rt.point((12 + (cell * (column + 0.5))), (top + (38 * (row + 0.5))));
let isEmpty = (BijHallVisual_seated(self) && rt.seq.contains(rt.seq.at(BijHallVisual_empty(), self.hall), index));
let isDouble = (BijHallVisual_seated(self) && rt.seq.contains(rt.seq.at(BijHallVisual_doubled(), self.hall), index));
let shape = rt.paths.rounded(rt.paths.empty(), rt.rect((center.x - 16), (center.y - 14), 32, 28), 8);
let tint = ((isEmpty || isDouble) ? SeqColor_bad() : (BijHallVisual_seated(self) ? SeqColor_good() : rt.color.tertiary));
rt.ctx.fill(context, shape, rt.color.card);
rt.ctx.fill(context, shape, rt.alpha(tint, (BijHallVisual_seated(self) ? 0.16 : 0.08)));
rt.ctx.stroke(context, shape, rt.alpha(tint, 0.8), rt.strokeStyle(((isEmpty || isDouble) ? 2.2 : 1.2), undefined, undefined, undefined, (isEmpty ? [4, 3] : [])));
if (!(BijHallVisual_seated(self) && (!isEmpty))) {
continue $L1;
}
if (isDouble) {
Ctx_seqDot(context, rt.point((center.x - 6.5), center.y), SeqColor_bad(), 6);
Ctx_seqDot(context, rt.point((center.x + 6.5), center.y), SeqColor_bad(), 6);
} else {
Ctx_seqDot(context, center, SeqColor_point(), 7);
}
}
if (BijHallVisual_seated(self)) {
let isEmpty$2 = (!rt.seq.isEmpty(rt.seq.at(BijHallVisual_empty(), self.hall))); let isDouble$2 = (!rt.seq.isEmpty(rt.seq.at(BijHallVisual_doubled(), self.hall)));
let yes = rt.text("ja", "yes"); let no = rt.text("nein", "no");
Ctx_seqLabel(context, (rt.text("Ein Stuhl leer?  ", "A chair empty?  ") + (isEmpty$2 ? yes : no)), rt.point((size.width / 2), 38), undefined, (isEmpty$2 ? SeqColor_bad() : SeqColor_good()), 16, true);
Ctx_seqLabel(context, (rt.text("Einer doppelt besetzt?  ", "One taken twice?  ") + (isDouble$2 ? yes : no)), rt.point((size.width / 2), 68), undefined, (isDouble$2 ? SeqColor_bad() : SeqColor_good()), 16, true);
} else {
$L2: for (const k of rt.iter(new rt.Range(0, rt.seq.at(BijHallVisual_persons(), self.hall), false))) {

let slot = (((k * 11) + (self.hall * 3)) % 30);
let jitterX = ((((k * 37) + (self.hall * 13)) % 17) - 8);
let jitterY = ((((k * 23) + (self.hall * 7)) % 15) - 7);
let stepX = ((size.width - 40) / 10);
let p = rt.point(((20 + (stepX * ((slot % 10) + 0.5))) + jitterX), ((26 + (28 * Math.trunc(slot / 10))) + jitterY));
Ctx_seqDot(context, p, rt.alpha(SeqColor_point(), 0.85), 7);
}
}
}
export function BijHallVisual_body(self) {
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Saal 1", "Hall 1"), rt.text("Saal 2", "Hall 2"), rt.text("Saal 3", "Hall 3")], ({ get: (() => self.hall), set: (($0) => {
self.hall = $0;
self.guess = (-1);
}) }));
let $__builder1 = SeqPlot(236, (BijHallVisual_seated(self) ? rt.text(("" + ("Alle sitzen. Leere Stühle: ") + rt.int(rt.seq.count(rt.seq.at(BijHallVisual_empty(), self.hall))) + (", doppelt besetzte: ") + rt.int(rt.seq.count(rt.seq.at(BijHallVisual_doubled(), self.hall)))), ("" + ("Everyone sits. Empty chairs: ") + rt.int(rt.seq.count(rt.seq.at(BijHallVisual_empty(), self.hall))) + (", chairs taken twice: ") + rt.int(rt.seq.count(rt.seq.at(BijHallVisual_doubled(), self.hall))))) : rt.text("Gedränge vor den Stühlen", "A crowd in front of the chairs")), ((self$) => ((context, size) => BijHallVisual_draw(self$, context, size)))(self));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Schätze: Wovon gibt es mehr?", "Guess: which are there more of?")), rt.appFont(15, "semibold")), rt.color.ink);
let $__builder3 = SeqChips([rt.text("Personen", "People"), rt.text("gleich viele", "the same"), rt.text("Stühle", "Chairs")], rt.binding(self, "guess"));
let $__builder4 = SeqStatus(((!BijHallVisual_seated(self)) ? SeqStatus_Mood.neutral : ((self.guess === rt.seq.at(BijHallVisual_solution(), self.hall)) ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), BijHallVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", self.guess, ((_u, now) => (now === rt.seq.at(BijHallVisual_solution(), self.hall))));
return $__builder0$2;
}
export function BijHallVisual_status(self) {
if (!(BijHallVisual_seated(self))) {
return rt.text("Wähle eine Antwort, dann setzen sich alle hin.", "Pick an answer, then everyone sits down.");
}
let start = ((self.guess === rt.seq.at(BijHallVisual_solution(), self.hall)) ? rt.text("Stimmt. ", "Correct. ") : rt.text("Doch nicht. ", "Not quite. "));
$W2: { const $s1 = self.hall;
if (rt.eq(0, $s1)) {
return (start + rt.text("Kein Stuhl ist leer, aber manche sind doppelt besetzt. Es gibt mehr Personen als Stühle.", "No chair is empty, but some are taken twice. There are more people than chairs."));
break $W2; }
if (rt.eq(1, $s1)) {
return (start + rt.text("Niemand teilt sich einen Stuhl, aber manche Stühle sind leer. Es gibt mehr Stühle als Personen.", "Nobody shares a chair, but some chairs are empty. There are more chairs than people."));
break $W2; }
{
return (start + rt.text("Kein Stuhl ist leer und keiner doppelt besetzt. Es sind gleich viele, und niemand hat gezählt.", "No chair is empty and none is taken twice. The numbers are equal, and nobody counted."));
break $W2; }
}
}
export const BijLineVisual = rt.struct("BijLineVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "level", w: 'State', d: () => 0.0 }, { n: "several", w: 'State', d: () => rt.set([]) }, { n: "none", w: 'State', d: () => rt.set([]) }], { body: (self) => BijLineVisual_body(self) });
export const BijLineVisual_titles = rt.lazy(() => ["\\(x^2\\)", "\\(2^x\\)", "\\(x^3-3x\\)", "\\(\\frac{1}{4}x^3\\)"]);
export function BijLineVisual_value(choice, x) {
$W2: { const $s1 = choice;
if (rt.eq(0, $s1)) {
return (x * x);
break $W2; }
if (rt.eq(1, $s1)) {
return Math.pow(2, x);
break $W2; }
if (rt.eq(2, $s1)) {
return (((x * x) * x) - (3 * x));
break $W2; }
{
return (((x * x) * x) / 4);
break $W2; }
}
}
export function BijLineVisual_solutions(choice, c) {
$W2: { const $s1 = choice;
if (rt.eq(0, $s1)) {
return ((c < 0) ? [] : ((c === 0) ? [0] : [(-Math.sqrt(c)), Math.sqrt(c)]));
break $W2; }
if (rt.eq(1, $s1)) {
return ((c > 0) ? [Math.log2(c)] : []);
break $W2; }
if (rt.eq(2, $s1)) {
if ((Math.abs(c) === 2)) {
return ((c > 0) ? [(-1), 2] : [(-2), 1]);
}
return rt.seq.compactMap([[(-3.0), (-1.0)], [(-1.0), 1.0], [1.0, 3.0]], ((lower, upper) => {
let a = lower; let b = upper;
let fa = (BijLineVisual_value(2, a) - c);
if (!(((fa * (BijLineVisual_value(2, b) - c)) < 0))) {
return null;
}
$L4: for (const $i3 of rt.iter(new rt.Range(0, 40, false))) {

let m = ((a + b) / 2);
if ((((BijLineVisual_value(2, m) - c) * fa) > 0)) {
a = m;
} else {
b = m;
}
}
return ((a + b) / 2);
}));
break $W2; }
{
return [((c < 0) ? (-Math.pow(((-4) * c), (1.0 / 3))) : Math.pow((4 * c), (1.0 / 3)))];
break $W2; }
}
}
export function BijLineVisual_body(self) {
let points = BijLineVisual_solutions(self.choice, self.level);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(BijLineVisual_titles(), ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
BijLineVisual_record(self);
}) }));
let $__builder1 = SeqPlot(240, rt.text(("" + ("Funktionsgraph mit waagerechter Gerade in der Höhe ") + rt.seqNumber(self.level, 1) + (", Schnittpunkte: ") + rt.int(rt.seq.count(points))), ("" + ("Graph with a horizontal line at height ") + rt.seqNumber(self.level, 1) + (", intersections: ") + rt.int(rt.seq.count(points)))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.2), 3.2, true), new rt.Range((-4.2), 4.2, true), size);
Ctx_seqAxes(context, scale, [(-3), (-2), (-1), 0, 1, 2, 3], [(-4), (-2), 0, 2, 4]);
Ctx_bijCross(context, scale);
let selected = self.choice;
rt.ctx.stroke(Ctx_bijClipped(context, scale), bijCurve(scale, new rt.Range((-3.2), 3.2, true), (($0$2) => BijLineVisual_value(selected, $0$2))), SeqColor_point(), rt.strokeStyle(3, "round", "round"));
Ctx_seqLine(context, rt.point(scale.left, SeqScale_y_2(scale, self.level)), rt.point((size.width - 6), SeqScale_y_2(scale, self.level)), SeqColor_marker(), 3);
$L1: for (const x of rt.iter(points)) {

Ctx_seqDot(context, SeqScale_point(scale, x, self.level), ((rt.seq.count(points) === 1) ? SeqColor_good() : SeqColor_bad()), 6);
}
}));
let $__builder2 = SeqSlider(rt.text("Höhe c", "Height c"), ("c = " + rt.seqNumber(self.level, 1)), ({ get: (() => self.level), set: (($0$3) => {
self.level = $0$3;
BijLineVisual_record(self);
}) }), new rt.Range((-4), 4, true), 0.5);
let $__builder3 = rt.v.vstack(0, 6, (() => {
let $__builder0$2 = BijLineVisual_finding(self, rt.seq.contains(self.several, self.choice), rt.text("nicht injektiv gezeigt", "shown: not injective"), rt.text("Höhe mit mehreren Treffern: noch keine", "height with several hits: none yet"));
let $__builder1$2 = BijLineVisual_finding(self, rt.seq.contains(self.none, self.choice), rt.text("nicht surjektiv gezeigt", "shown: not surjective"), rt.text("Höhe ohne Treffer: noch keine", "height without a hit: none yet"));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = SeqStatus(((rt.seq.count(points) === 1) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad), BijLineVisual_status(self, rt.seq.count(points)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.level);
return $__builder0$3;
}
export function BijLineVisual_finding(self, done, yes, no) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.icon((done ? "checkmark.circle.fill" : "circle")), rt.systemFont(15, "bold")), (done ? SeqColor_bad() : rt.color.tertiary));
let $__builder1 = rt.v.color(rt.v.font(rt.v.text((done ? yes : no)), rt.appFont(14, "semibold")), (done ? rt.color.ink : rt.color.secondary));
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
export function BijLineVisual_record(self) {
let count = rt.seq.count(BijLineVisual_solutions(self.choice, self.level));
if ((count > 1)) {
(($t1) => (self.several = $t1[0], $t1[1]))(rt.sets.insert(self.several, self.choice));
}
if ((count === 0)) {
(($t2) => (self.none = $t2[0], $t2[1]))(rt.sets.insert(self.none, self.choice));
}
}
export function BijLineVisual_status(self, count) {
let c = rt.seqNumber(self.level, 1);
$W2: { const $s1 = count;
if (rt.eq(0, $s1)) {
return rt.text(("" + ("Kein Schnittpunkt: Der Wert ") + c + (" wird nie angenommen. Als Abbildung nach ℝ ist die Funktion nicht surjektiv.")), ("" + ("No intersection: the value ") + c + (" is never attained. As a map to ℝ the function is not surjective.")));
break $W2; }
if (rt.eq(1, $s1)) {
return ((self.choice === 3) ? rt.text("Ein Treffer. Hier findest du auch sonst keine Höhe mit null oder zwei: Zu jedem c gibt es genau eine dritte Wurzel aus 4c.", "One hit. You will not find a height with none or two here: every c has exactly one cube root of 4c.") : rt.text(("" + ("Ein Treffer in der Höhe ") + c + (". Das allein beweist nichts. Wie sieht es in anderen Höhen aus?")), ("" + ("One hit at height ") + c + (". That alone proves nothing. What about other heights?"))));
break $W2; }
{
return rt.text(("" + rt.int(count) + (" Stellen haben denselben Wert ") + c + (". Die Funktion ist nicht injektiv.")), ("" + rt.int(count) + (" inputs share the value ") + c + (". The function is not injective.")));
break $W2; }
}
}
export const BijArrowsVisual = rt.struct("BijArrowsVisual", 'view', [{ n: "size", w: 'State', d: () => 1 }, { n: "map", w: 'State', d: () => [0, 0, 1] }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => BijArrowsVisual_body(self) });
export const BijArrowsVisual_letters = rt.lazy(() => ["a", "b", "c", "d"]);
export function BijArrowsVisual_count(self) {
return (self.size + 2);
}
export function BijArrowsVisual_hits(self) {
return bijHits(self.map, BijArrowsVisual_count(self));
}
export function BijArrowsVisual_injective(self) {
return rt.seq.every(BijArrowsVisual_hits(self), (($0) => ($0 <= 1)));
}
export function BijArrowsVisual_surjective(self) {
return rt.seq.every(BijArrowsVisual_hits(self), (($0) => ($0 >= 1)));
}
export function BijArrowsVisual_kind(self) {
return (BijArrowsVisual_injective(self) ? (BijArrowsVisual_surjective(self) ? 0 : 1) : (BijArrowsVisual_surjective(self) ? 2 : 3));
}
export function BijArrowsVisual_body(self) {
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map([2, 3, 4], (($0) => rt.text(("" + rt.int($0) + (" in Y")), ("" + rt.int($0) + (" in Y"))))), ({ get: (() => self.size), set: ((new$) => {
self.size = new$;
self.map = rt.seq.map(self.map, (($0$2) => Math.min($0$2, (new$ + 1))));
}) }));
let $__builder1 = BijDiagram(["X", "Y"], [["1", "2", "3"], [...rt.iter(rt.seq.at(BijArrowsVisual_letters(), new rt.Range(0, BijArrowsVisual_count(self), false)))]], [self.map], BijArrowsVisual_hits(self), 214, ((_u, row) => {
self.map = rt.setAt(self.map, row, ((rt.seq.at(self.map, row) + 1) % BijArrowsVisual_count(self)));
(($t1) => (self.found = $t1[0], $t1[1]))(rt.sets.insert(self.found, BijArrowsVisual_kind(self)));
}));
let $__builder2 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = BijArrowsVisual_badge(self, 0, rt.text("bijektiv", "bijective"));
let $__builder1$2 = BijArrowsVisual_badge(self, 1, rt.text("nur injektiv", "only injective"));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder1$4 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$4 = BijArrowsVisual_badge(self, 2, rt.text("nur surjektiv", "only surjective"));
let $__builder1$3 = BijArrowsVisual_badge(self, 3, rt.text("weder noch", "neither"));
return rt.v.block($__builder0$4, $__builder1$3);
}));
return rt.v.block($__builder0$3, $__builder1$4);
}));
let $__builder3 = SeqStatus((((rt.seq.count(self.found) === 4) || (BijArrowsVisual_kind(self) === 0)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), BijArrowsVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", rt.seq.count(self.found));
return $__builder0$5;
}
export function BijArrowsVisual_badge(self, index, title) {
let done = rt.seq.contains(self.found, index);
let shape = rt.v.rounded(12);
return rt.v.a11yValue(rt.v.a11yChildren(rt.v.overlay(rt.v.background(rt.v.flex(rt.v.pad(rt.v.hstack(undefined, 7, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.icon((done ? "checkmark.circle.fill" : "circle")), rt.systemFont(14, "bold")), (done ? SeqColor_good() : rt.color.tertiary));
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.ink);
let $__builder2 = rt.v.spacer(0);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "horizontal", 10), undefined, undefined, Infinity, 38), rt.v.fill(shape, (done ? rt.alpha(SeqColor_good(), 0.12) : rt.color.background))), rt.v.stroke(shape, ((BijArrowsVisual_kind(self) === index) ? SeqColor_marker() : rt.color.clear), 2.5)), "combine"), (done ? rt.text("geschafft", "done") : rt.text("offen", "open")));
}
export function BijArrowsVisual_status(self) {
if ((rt.seq.count(self.found) === 4)) {
return rt.text("Alle vier Sorten geschafft. Bijektiv ging nur mit drei Elementen in Y.", "All four kinds done. Bijective only worked with three elements in Y.");
}
let empty = rt.seq.joined(rt.seq.map(rt.seq.filter(rt.seq.indices(BijArrowsVisual_hits(self)), (($0) => (rt.seq.at(BijArrowsVisual_hits(self), $0) === 0))), (($0$2) => rt.seq.at(BijArrowsVisual_letters(), $0$2))), rt.text(" und ", " and "));
let shared = rt.seq.joined(rt.seq.map(rt.seq.filter(rt.seq.indices(BijArrowsVisual_hits(self)), (($0$3) => (rt.seq.at(BijArrowsVisual_hits(self), $0$3) > 1))), (($0$4) => rt.seq.at(BijArrowsVisual_letters(), $0$4))), rt.text(" und ", " and "));
$W2: { const $s1 = BijArrowsVisual_kind(self);
if (rt.eq(0, $s1)) {
return rt.text("Bijektiv: Jedes Element rechts wird genau einmal getroffen.", "Bijective: every element on the right is hit exactly once.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text(("" + ("Injektiv, denn nichts wird doppelt getroffen. Leer bleibt ") + empty + (", also nicht surjektiv.")), ("" + ("Injective, because nothing is hit twice. ") + empty + (" stays empty, so it is not surjective.")));
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text(("" + ("Surjektiv, denn nichts bleibt leer. Auf ") + shared + (" zeigt mehr als ein Pfeil, also nicht injektiv.")), ("" + ("Surjective, because nothing stays empty. More than one arrow points to ") + shared + (", so it is not injective.")));
break $W2; }
{
return rt.text(("" + ("Weder noch: ") + shared + (" wird mehrfach getroffen, und ") + empty + (" bleibt leer.")), ("" + ("Neither: ") + shared + (" is hit more than once, and ") + empty + (" stays empty.")));
break $W2; }
}
}
export const BijWindowVisual = rt.struct("BijWindowVisual", 'view', [{ n: "start", w: 'State', d: () => (-1.5) }, { n: "bottom", w: 'State', d: () => (-1.0) }], { body: (self) => BijWindowVisual_body(self) });
export function BijWindowVisual_lowest(self) {
return ((self.start <= 0) ? 0 : (self.start * self.start));
}
export function BijWindowVisual_isMap(self) {
return (self.bottom <= (BijWindowVisual_lowest(self) + 1e-9));
}
export function BijWindowVisual_injective(self) {
return (self.start >= 0);
}
export function BijWindowVisual_surjective(self) {
return (BijWindowVisual_isMap(self) && (Math.abs((self.bottom - BijWindowVisual_lowest(self))) < 1e-9));
}
export function BijWindowVisual_draw(self, context, size) {
let scale = SeqScale(new rt.Range((-2.6), 2.6, true), new rt.Range((-1.7), 4.6, true), size);
Ctx_seqAxes(context, scale, [(-2), (-1), 0, 1, 2], [(-1), 0, 1, 2, 3, 4]);
Ctx_bijCross(context, scale);
let right = (size.width - 8);
if ((Math.abs((self.bottom - BijWindowVisual_lowest(self))) > 1e-9)) {
let upper = SeqScale_y_2(scale, Math.max(self.bottom, BijWindowVisual_lowest(self))); let lower = SeqScale_y_2(scale, Math.min(self.bottom, BijWindowVisual_lowest(self)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, upper, (right - scale.left), (lower - upper))), rt.alpha(SeqColor_bad(), 0.2));
}
let inner = Ctx_bijClipped(context, scale);
rt.ctx.stroke(inner, bijCurve(scale, new rt.Range((-2.02), 2.6, true), (($0) => ($0 * $0))), rt.alpha(rt.color.tertiary, 0.6), rt.strokeStyle(2, undefined, undefined, undefined, [4, 5]));
rt.ctx.stroke(inner, bijCurve(scale, new rt.Range(self.start, 2.6, true), (($0$2) => ($0$2 * $0$2))), SeqColor_point(), rt.strokeStyle(3.5, "round"));
if ((!BijWindowVisual_injective(self))) {
let y = SeqScale_y_2(scale, (self.start * self.start));
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, self.start), y), rt.point(SeqScale_x_2(scale, (-self.start)), y), SeqColor_bad(), 2, true);
Ctx_seqDot(context, SeqScale_point(scale, self.start, (self.start * self.start)), SeqColor_bad(), 5.5);
Ctx_seqDot(context, SeqScale_point(scale, (-self.start), (self.start * self.start)), SeqColor_bad(), 5.5);
}
Ctx_seqLine(context, SeqScale_point(scale, self.start, 0), rt.point(right, SeqScale_y_2(scale, 0)), SeqColor_marker(), 6);
Ctx_seqDot(context, SeqScale_point(scale, self.start, 0), SeqColor_marker(), 6);
Ctx_seqLine(context, rt.point((scale.left + 4), SeqScale_y_2(scale, self.bottom)), rt.point((scale.left + 4), 8), SeqColor_good(), 6);
Ctx_seqDot(context, rt.point((scale.left + 4), SeqScale_y_2(scale, self.bottom)), SeqColor_good(), 6);
Ctx_seqLabel(context, rt.text("Zielmenge", "Codomain"), rt.point((scale.left + 13), 16), rt.unit.leading, SeqColor_good(), 12, true);
Ctx_seqLabel(context, rt.text("Definitionsmenge", "Domain"), rt.point((right - 2), (SeqScale_y_2(scale, 0) + 13)), rt.unit.trailing, rt.color.ink, 12, true);
}
export function BijWindowVisual_interval(self, value) {
return (("[" + rt.seqNumber(value, 2)) + rt.text("; ∞)", ", ∞)"));
}
export function BijWindowVisual_body(self) {
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Parabel x² mit Definitionsmenge ab ") + rt.seqNumber(self.start) + (" und Zielmenge ab ") + rt.seqNumber(self.bottom)), ("" + ("Parabola x² with domain from ") + rt.seqNumber(self.start) + (" and codomain from ") + rt.seqNumber(self.bottom))), ((self$) => ((context, size) => BijWindowVisual_draw(self$, context, size)))(self));
let $__builder1 = SeqSlider(rt.text("Definitionsmenge", "Domain"), BijWindowVisual_interval(self, self.start), rt.binding(self, "start"), new rt.Range((-2), 1, true), 0.5);
let $__builder2 = SeqSlider(rt.text("Zielmenge", "Codomain"), BijWindowVisual_interval(self, self.bottom), rt.binding(self, "bottom"), new rt.Range((-1.5), 1.5, true), 0.25);
let $__builder3 = SeqStatus(((BijWindowVisual_injective(self) && BijWindowVisual_surjective(self)) ? SeqStatus_Mood.good : (BijWindowVisual_isMap(self) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), BijWindowVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", (BijWindowVisual_injective(self) && BijWindowVisual_surjective(self)), ((_u, now) => now));
return $__builder0$2;
}
export function BijWindowVisual_status(self) {
let low = rt.seqNumber(BijWindowVisual_lowest(self));
if ((!BijWindowVisual_isMap(self))) {
return rt.text(("" + ("So ist es keine Abbildung: Der Wert ") + low + (" kommt vor, liegt aber nicht in der Zielmenge.")), ("" + ("This is not a map: the value ") + low + (" occurs but does not lie in the codomain.")));
}
let shared = rt.seqNumber((self.start * self.start));
let pair = rt.text(("" + rt.seqNumber(self.start) + (" und ") + rt.seqNumber((-self.start)) + (" haben beide den Wert ") + shared), ("" + rt.seqNumber(self.start) + (" and ") + rt.seqNumber((-self.start)) + (" both have the value ") + shared));
$W2: { const $s1 = [BijWindowVisual_injective(self), BijWindowVisual_surjective(self)];
if ($s1[0] && $s1[1]) {
return ((self.start === 0) ? rt.text("Bijektiv. Jeder Wert ab 0 kommt genau einmal vor. Es gibt noch andere Einstellungen.", "Bijective. Every value from 0 on occurs exactly once. There are other settings too.") : rt.text(("" + ("Bijektiv. Auch mit einem späteren Anfang passt es, wenn die Zielmenge genau bei ") + low + (" beginnt.")), ("" + ("Bijective. A later start works too, if the codomain begins exactly at ") + low + ".")));
break $W2; }
if ($s1[0] && !$s1[1]) {
return rt.text(("" + ("Injektiv, aber nicht surjektiv: Unter ") + low + (" liegt ein Stück der Zielmenge, das nie getroffen wird.")), ("" + ("Injective but not surjective: below ") + low + (" there is a piece of the codomain that is never hit.")));
break $W2; }
if (!$s1[0] && $s1[1]) {
return rt.text(("" + ("Surjektiv, aber nicht injektiv: ") + pair + "."), ("" + ("Surjective but not injective: ") + pair + "."));
break $W2; }
{
return rt.text(("" + ("Weder injektiv noch surjektiv: ") + pair + (", und unter ") + low + (" wird nichts getroffen.")), ("" + ("Neither injective nor surjective: ") + pair + (", and nothing below ") + low + (" is hit.")));
break $W2; }
}
}
export const BijChainVisual = rt.struct("BijChainVisual", 'view', [{ n: "f", w: 'State', d: () => [0, 0] }, { n: "g", w: 'State', d: () => [0, 0, 0] }], { body: (self) => BijChainVisual_body(self) });
export function BijChainVisual_composed(self) {
return rt.seq.map(self.f, (($0) => rt.seq.at(self.g, $0)));
}
export function BijChainVisual_fInjective(self) {
return (rt.seq.at(self.f, 0) !== rt.seq.at(self.f, 1));
}
export function BijChainVisual_gSurjective(self) {
return (rt.seq.count(rt.set(self.g)) === 2);
}
export function BijChainVisual_bijective(self) {
return (rt.seq.count(rt.set(BijChainVisual_composed(self))) === 2);
}
export function BijChainVisual_body(self) {
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = BijDiagram(["X", "Y", "Z"], [["1", "2"], ["a", "b", "c"], ["p", "q"]], [self.f, self.g], bijHits(BijChainVisual_composed(self), 2), 214, ((column, row) => (() => { if ((column === 0)) {
return self.f = rt.setAt(self.f, row, ((rt.seq.at(self.f, row) + 1) % 3));
} else {
return self.g = rt.setAt(self.g, row, ((rt.seq.at(self.g, row) + 1) % 2));
} })()));
let $__builder1$2 = rt.v.vstack(undefined, 0, (() => {
let $__builder0$2 = BijChainVisual_row(self, "", rt.text("injektiv", "injective"), rt.text("surjektiv", "surjective"));
let $__builder1 = BijChainVisual_check(self, "\\(f\\)", BijChainVisual_fInjective(self), false);
let $__builder2 = BijChainVisual_check(self, "\\(g\\)", false, BijChainVisual_gSurjective(self));
let $__builder3 = BijChainVisual_check(self, "\\(g \\circ f\\)", BijChainVisual_bijective(self), BijChainVisual_bijective(self), true);
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3);
}));
let $__builder2$2 = SeqStatus((BijChainVisual_bijective(self) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), BijChainVisual_status(self));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2);
})), "success", BijChainVisual_bijective(self), ((_u, now) => now));
return $__builder0$3;
}
export function BijChainVisual_row(self, name, first, second) {
return rt.v.pad(rt.v.pad(rt.v.color(rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.flex(rt.v.text(name), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
let $__builder1 = rt.v.frame(rt.v.text(first), 96);
let $__builder2 = rt.v.frame(rt.v.text(second), 96);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), rt.appFont(13, "semibold")), rt.color.secondary), "horizontal", 10), "bottom", 4);
}
export function BijChainVisual_check(self, name, first, second, strong = false) {
let spoken = (strong ? rt.text("Verkettung", "composition") : rt.seq.filter(name, (() => { let $kp$ = (($k1) => /\p{L}/u.test($k1)); return (($0) => rt.kp($kp$, $0)); })()));
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.pad(rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.flex(rt.v.color(rt.v.fixed(rt.v.math(name, 18)), rt.color.ink), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
let $__builder1 = BijChainVisual_mark(self, first);
let $__builder2 = BijChainVisual_mark(self, second);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "horizontal", 10), undefined, undefined, undefined, 34), rt.v.fill(rt.v.rounded(10), ((strong && BijChainVisual_bijective(self)) ? rt.alpha(SeqColor_good(), 0.16) : rt.color.clear))), "ignore"), rt.text(("" + spoken + (": injektiv ") + (first ? "ja" : "nein") + (", surjektiv ") + (second ? "ja" : "nein")), ("" + spoken + (": injective ") + (first ? "yes" : "no") + (", surjective ") + (second ? "yes" : "no"))));
}
export function BijChainVisual_mark(self, yes) {
return rt.v.frame(rt.v.color(rt.v.font(rt.v.text((yes ? rt.text("ja", "yes") : rt.text("nein", "no"))), rt.appFont(15, "bold")), (yes ? SeqColor_good() : SeqColor_bad())), 96);
}
export function BijChainVisual_status(self) {
if (BijChainVisual_bijective(self)) {
return rt.text("Die Verkettung ist bijektiv, obwohl f und g es nicht sind. Versuche jetzt, f nicht injektiv oder g nicht surjektiv zu machen, ohne das zu verlieren.", "The composition is bijective although f and g are not. Now try to make f not injective or g not surjective without losing this.");
}
if ((!BijChainVisual_fInjective(self))) {
return rt.text("f legt 1 und 2 auf dasselbe Element. Danach kann g sie nicht mehr trennen, egal wie du seine Pfeile stellst.", "f sends 1 and 2 to the same element. After that g cannot separate them, however you set its arrows.");
}
if ((!BijChainVisual_gSurjective(self))) {
let missing = ((rt.seq.at(self.g, 0) === 0) ? "q" : "p");
return rt.text(("" + ("g trifft ") + missing + (" nie. Dann kann auch der Umweg über f nicht dorthin führen.")), ("" + ("g never hits ") + missing + (". Then the route through f cannot lead there either.")));
}
return rt.text("f ist injektiv und g surjektiv, das reicht aber noch nicht: g legt genau die beiden Elemente zusammen, die f trifft.", "f is injective and g surjective, but that is not enough yet: g merges exactly the two elements that f hits.");
}
export const BijMirrorVisual = rt.struct("BijMirrorVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "mirrored", w: 'State', d: () => false }, { n: "place", w: 'State', d: () => 1.0 }], { body: (self) => BijMirrorVisual_body(self) });
export function BijMirrorVisual_titles() {
return [rt.text("\\(x^2\\) auf \\(\\mathbb{R}\\)", "\\(x^2\\) on \\(\\mathbb{R}\\)"), rt.text("\\(x^2\\) ab \\(0\\)", "\\(x^2\\) from \\(0\\)"), "\\(\\frac{1}{4}x^3\\)"];
}
export function BijMirrorVisual_lowest(self) {
return ((self.choice === 1) ? 0 : (-3));
}
export function BijMirrorVisual_value(choice, x) {
return ((choice === 2) ? (((x * x) * x) / 4) : (x * x));
}
export function BijMirrorVisual_values(choice, u) {
$W2: { const $s1 = choice;
if (rt.eq(0, $s1)) {
return ((u < 0) ? [] : ((u === 0) ? [0] : [Math.sqrt(u), (-Math.sqrt(u))]));
break $W2; }
if (rt.eq(1, $s1)) {
return ((u < 0) ? [] : [Math.sqrt(u)]);
break $W2; }
{
return [((u < 0) ? (-Math.pow(((-4) * u), (1.0 / 3))) : Math.pow((4 * u), (1.0 / 3)))];
break $W2; }
}
}
export function BijMirrorVisual_draw(self, context, size) {
let high = 4.6;
let unit = ((size.height - 32) / (high + 3.4));
let half = (((size.width - 46) / unit) / 2);
let scale = SeqScale(new rt.Range((0.6 - half), (0.6 + half), true), new rt.Range((-3.4), high, true), size);
Ctx_seqAxes(context, scale, [(-2), 0, 2, 4], [(-2), 0, 2, 4]);
Ctx_bijCross(context, scale);
let inner = Ctx_bijClipped(context, scale);
Ctx_seqLine(inner, SeqScale_point(scale, (-3.4), (-3.4)), SeqScale_point(scale, high, high), rt.color.tertiary, 1.5, true);
let range = new rt.Range(((self.choice === 1) ? 0.0 : (-3.2)), 3.2, true);
let selected = self.choice;
let curve = bijCurve(scale, range, (($0) => BijMirrorVisual_value(selected, $0)));
rt.ctx.stroke(inner, curve, (self.mirrored ? rt.alpha(rt.color.tertiary, 0.7) : SeqColor_point()), rt.strokeStyle((self.mirrored ? 2 : 3.5), "round"));
if (!(self.mirrored)) {
return;
}
let image = bijCurve(scale, range, (($0$2) => BijMirrorVisual_value(selected, $0$2)), true);
rt.ctx.stroke(inner, image, SeqColor_point(), rt.strokeStyle(3.5, "round"));
let hits = BijMirrorVisual_values(self.choice, self.place);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, self.place), 6), rt.point(SeqScale_x_2(scale, self.place), (size.height - scale.bottom)), SeqColor_marker(), 3);
$L1: for (const y of rt.iter(hits)) {

Ctx_seqDot(context, SeqScale_point(scale, self.place, y), ((rt.seq.count(hits) === 1) ? SeqColor_good() : SeqColor_bad()), 6);
}
}
export function BijMirrorVisual_body(self) {
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(BijMirrorVisual_titles(), ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.place = Math.max(self.place, (($0 === 1) ? 0 : (-3)));
}) }));
let $__builder1 = SeqPlot(270, (self.mirrored ? rt.text("An der Diagonalen gespiegelter Graph mit senkrechter Prüflinie", "Graph reflected in the diagonal with a vertical test line") : rt.text("Graph und Diagonale", "Graph and diagonal")), ((self$) => ((context, size) => BijMirrorVisual_draw(self$, context, size)))(self));
let $__builder2 = SeqButton((self.mirrored ? rt.text("Zurückspiegeln", "Reflect back") : rt.text("Spiegeln", "Reflect")), "arrow.left.and.right.righttriangle.left.righttriangle.right.fill", undefined, (() => (self.mirrored = !self.mirrored)));
let $__builder3 = null;
if (self.mirrored) {
let $__builder4 = SeqSlider(rt.text("Stelle in der Zielmenge", "Point in the codomain"), rt.seqNumber(self.place, 1), rt.binding(self, "place"), new rt.Range(BijMirrorVisual_lowest(self), 4, true), 0.5);
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
let $__builder6 = SeqStatus(((!self.mirrored) ? SeqStatus_Mood.neutral : (((rt.seq.count(BijMirrorVisual_values(self.choice, self.place)) === 1) && (self.choice > 0)) ? SeqStatus_Mood.good : ((rt.seq.count(BijMirrorVisual_values(self.choice, self.place)) === 1) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad))), BijMirrorVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder6);
})), "selection", self.place);
return $__builder0$2;
}
export function BijMirrorVisual_status(self) {
if (!(self.mirrored)) {
return rt.text("Waagerecht die Eingabe, senkrecht der Wert. Was passiert, wenn beide die Rollen tauschen?", "Input across, value upwards. What happens when the two swap roles?");
}
let u = rt.seqNumber(self.place, 1);
let hits = BijMirrorVisual_values(self.choice, self.place);
let sign = ((rt.opt(rt.seq.first(hits), (($0) => ($0 === rt.round($0)))) ?? false) ? "=" : "≈");
if (rt.seq.isEmpty(hits)) {
return rt.text(("" + ("An der Stelle ") + u + (" steht kein Wert. Diese Zahl wurde von x² nie getroffen.")), ("" + ("There is no value at ") + u + (". This number was never hit by x².")));
}
if ((rt.seq.count(hits) === 2)) {
return rt.text(("" + ("An der Stelle ") + u + (" stehen zwei Werte, ") + rt.seqNumber(rt.seq.at(hits, 0)) + (" und ") + rt.seqNumber(rt.seq.at(hits, 1)) + (". Das ist keine Abbildung mehr.")), ("" + ("At ") + u + (" there are two values, ") + rt.seqNumber(rt.seq.at(hits, 0)) + (" and ") + rt.seqNumber(rt.seq.at(hits, 1)) + (". This is no longer a map.")));
}
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return rt.text("Hier steht genau ein Wert. Prüfe auch Stellen links und rechts davon.", "Exactly one value here. Check the places to the left and right as well.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text(("" + ("Genau ein Wert, und das an jeder Stelle ab 0. Das Spiegelbild ist die Wurzelfunktion: √") + u + (" ") + sign + (" ") + rt.seqNumber(rt.seq.at(hits, 0)) + "."), ("" + ("Exactly one value, and that at every place from 0 on. The mirror image is the square root: √") + u + (" ") + sign + (" ") + rt.seqNumber(rt.seq.at(hits, 0)) + "."));
break $W2; }
{
return rt.text("Genau ein Wert, und das an jeder Stelle. Diese Abbildung ist umkehrbar.", "Exactly one value, and that at every place. This map is invertible.");
break $W2; }
}
}
export const BijSeatsVisual = rt.struct("BijSeatsVisual", 'view', [{ n: "group", w: 'State', d: () => 0 }, { n: "rule", w: 'State', d: () => 0 }], { body: (self) => BijSeatsVisual_body(self) });
export const BijSeatsVisual_visible = rt.lazy(() => 8);
export function BijSeatsVisual_target(rule, n) {
return rt.seq.at([n, (n + 1), (n + 3), (2 * n)], rule);
}
export const BijSeatsVisual_free = rt.lazy(() => [0, 1, 3, (-1)]);
export const BijSeatsVisual_guests = rt.lazy(() => [1, 3, (-1)]);
export function BijSeatsVisual_fits(self) {
let f = rt.seq.at(BijSeatsVisual_free(), self.rule); let g = rt.seq.at(BijSeatsVisual_guests(), self.group);
return ((f < 0) || ((g >= 0) && (f >= g)));
}
export function BijSeatsVisual_draw(self, context, size) {
let step = ((size.width - 34) / BijSeatsVisual_visible());
let top = 52; let bottom = 148;
function x(n) {
return (10 + (step * (n - 0.5)));
}
Ctx_seqLabel(context, rt.text("vorher", "before"), rt.point(12, 14), rt.unit.leading, undefined, 12, true);
Ctx_seqLabel(context, rt.text("nachher, klein darunter die Stuhlnummer", "after, with the chair number below"), rt.point(12, 192), rt.unit.leading, undefined, 12, true);
let taken = rt.set(rt.seq.map(new rt.Range(1, BijSeatsVisual_visible(), true), (($0) => BijSeatsVisual_target(self.rule, $0))));
let empty = rt.seq.filter(new rt.Range(1, BijSeatsVisual_visible(), true), (($0$2) => (!rt.seq.contains(taken, $0$2))));
let wanted = ((rt.seq.at(BijSeatsVisual_guests(), self.group) < 0) ? rt.seq.count(empty) : rt.seq.at(BijSeatsVisual_guests(), self.group));
$L1: for (const n$2 of rt.iter(new rt.Range(1, BijSeatsVisual_visible(), true))) {

let t = BijSeatsVisual_target(self.rule, n$2);
Ctx_seqLine(context, rt.point(x(n$2), (top + 17)), rt.point(x(t), (bottom - 18)), rt.alpha(SeqColor_point(), 0.45), 2);
}
$L2: for (const n$3 of rt.iter(new rt.Range(1, BijSeatsVisual_visible(), true))) {

BijSeatsVisual_seat(self, context, rt.point(x(n$3), top), ("" + rt.int(n$3)), SeqColor_point());
let place = rt.point(x(n$3), bottom);
{ let $c3, index; if (($c3 = rt.seq.firstIndex(empty, n$3), true) && $c3 != null && (index = $c3, true)) {
if ((index < wanted)) {
BijSeatsVisual_seat(self, context, place, rt.text("neu", "new"), SeqColor_good());
} else {
BijSeatsVisual_seat(self, context, place, null, rt.color.tertiary);
}
} else { let $c4, person; if (($c4 = rt.seq.firstWhere(new rt.Range(1, BijSeatsVisual_visible(), true), (($0$3) => (BijSeatsVisual_target(self.rule, $0$3) === n$3))), true) && $c4 != null && (person = $c4, true)) {
BijSeatsVisual_seat(self, context, place, ("" + rt.int(person)), SeqColor_point());
} } }
Ctx_seqLabel(context, ("" + rt.int(n$3)), rt.point(x(n$3), (bottom + 26)), undefined, undefined, 11);
}
$L5: for (const y of rt.iter([top, bottom])) {

Ctx_seqLabel(context, "…", rt.point((size.width - 12), y), undefined, rt.color.ink, 18, true);
}
}
export function BijSeatsVisual_seat(self, context, p, person, color) {
let shape = rt.paths.rounded(rt.paths.empty(), rt.rect((p.x - 15), (p.y - 15), 30, 30), 9);
rt.ctx.fill(context, shape, rt.color.card);
rt.ctx.fill(context, shape, rt.alpha(color, (rt.eq(person, null) ? 0.06 : 0.2)));
rt.ctx.stroke(context, shape, color, rt.strokeStyle(1.6, undefined, undefined, undefined, (rt.eq(person, null) ? [4, 3] : [])));
{ let $c1, person$2; if (($c1 = person, true) && $c1 != null && (person$2 = $c1, true)) {
Ctx_seqLabel(context, person$2, p, undefined, rt.color.ink, ((rt.seq.count(person$2) > 2) ? 12 : 14), true);
} }
}
export function BijSeatsVisual_body(self) {
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Neue Personen an der Tür", "Newcomers at the door")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips([rt.text("eine", "one"), rt.text("drei", "three"), rt.text("unendlich viele", "infinitely many")], rt.binding(self, "group"));
let $__builder2 = SeqPlot(206, (rt.text("Obere Reihe: volle Stühle. Untere Reihe: Stühle nach dem Umzug. ", "Upper row: full seats. Lower row: seats after the move. ") + BijSeatsVisual_status(self)), ((self$) => ((context, size) => BijSeatsVisual_draw(self$, context, size)))(self));
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(rt.text("Neuer Stuhl für die Person auf Stuhl n", "New chair for the person on chair n")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder4 = SeqChips(["\\(n\\)", "\\(n+1\\)", "\\(n+3\\)", "\\(2n\\)"], rt.binding(self, "rule"));
let $__builder5 = SeqStatus((BijSeatsVisual_fits(self) ? SeqStatus_Mood.good : ((self.rule === 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), BijSeatsVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", BijSeatsVisual_fits(self), ((_u, now) => now));
return $__builder0$2;
}
export function BijSeatsVisual_status(self) {
let f = rt.seq.at(BijSeatsVisual_free(), self.rule); let g = rt.seq.at(BijSeatsVisual_guests(), self.group);
if ((self.rule === 0)) {
return rt.text("Jeder Stuhl ist besetzt. Welche Regel macht genug Plätze frei?", "Every chair is taken. Which rule frees enough places?");
}
if ((!BijSeatsVisual_fits(self))) {
return ((g < 0) ? rt.text(("" + ("Nur ") + ((f === 1) ? "ein Stuhl wird" : "drei Stühle werden") + (" frei. Für unendlich viele Neue brauchst du unendlich viele freie Stühle.")), ("" + ("Only ") + ((f === 1) ? "one chair becomes" : "three chairs become") + (" free. For infinitely many newcomers you need infinitely many free chairs."))) : rt.text("Nur ein Stuhl wird frei, es kommen aber drei Personen.", "Only one chair becomes free, but three people are coming."));
}
if (((f === g) && (f === 1))) {
return rt.text("Stuhl 1 ist frei. Alle haben einen Platz, auch die neue Person.", "Chair 1 is free. Everyone has a seat, including the newcomer.");
}
if (((f === g) && (f === 3))) {
return rt.text("Die Stühle 1, 2 und 3 sind frei. Alle haben einen Platz.", "Chairs 1, 2 and 3 are free. Everyone has a seat.");
}
if ((g < 0)) {
return rt.text("Alle ungeraden Stühle sind frei, und das sind unendlich viele. Die k-te neue Person nimmt Stuhl 2k − 1.", "All odd chairs are free, and there are infinitely many. Newcomer number k takes chair 2k − 1.");
}
return rt.text("Es passt, und danach sind sogar noch Stühle frei.", "It works, and some chairs even stay free.");
}
export const BijFractionsVisual = rt.struct("BijFractionsVisual", 'view', [{ n: "way", w: 'State', d: () => 0 }, { n: "steps", w: 'State', d: () => 1.0 }], { body: (self) => BijFractionsVisual_body(self) });
export const BijFractionsVisual_side = rt.lazy(() => 6);
export const BijFractionsVisual_diagonal = rt.lazy(() => rt.seq.flatMap(new rt.Range(2, 7, true), ((sum) => rt.seq.map(rt.seq.stride((sum - 1), 1, (-1), true), (($0) => [$0, (sum - $0)])))));
export function BijFractionsVisual_divisor(a, b) {
return ((b === 0) ? a : BijFractionsVisual_divisor(b, (a % b)));
}
export function BijFractionsVisual_isNew(cell) {
return (BijFractionsVisual_divisor(cell[0], cell[1]) === 1);
}
export function BijFractionsVisual_count(self) {
return Math.trunc(self.steps);
}
export function BijFractionsVisual_visited(self) {
return ((self.way === 0) ? rt.seq.map(new rt.Range(1, BijFractionsVisual_count(self), true), (($0) => [$0, 1])) : [...rt.iter(rt.seq.at(BijFractionsVisual_diagonal(), new rt.Range(0, BijFractionsVisual_count(self), false)))]);
}
export function BijFractionsVisual_draw(self, context, size) {
let w = ((size.width - 40) / BijFractionsVisual_side()); let h = ((size.height - 30) / BijFractionsVisual_side());
function center(cell) {
return rt.point((12 + (w * (cell[0] - 0.5))), (8 + (h * (cell[1] - 0.5))));
}
let path = BijFractionsVisual_visited(self);
$L2: for (const $i1 of rt.iter(rt.seq.zip(path, rt.seq.dropFirst(path)))) {
if (!(true)) continue; let a = $i1[0]; let b = $i1[1];
Ctx_seqLine(context, center(a), center(b), rt.alpha(SeqColor_point(), 0.35), 3);
}
$L3: for (const q of rt.iter(new rt.Range(1, BijFractionsVisual_side(), true))) {

$L4: for (const p of rt.iter(new rt.Range(1, BijFractionsVisual_side(), true))) {

let done = rt.seq.some(path, (($0) => (($0[0] === p) && ($0[1] === q))));
let isGoal = (((p === 1) && (q === 2)) || ((p === 2) && (q === 3)));
let isCurrent = (rt.opt(rt.seq.last(path), (($0$2) => (($0$2[0] === p) && ($0$2[1] === q)))) ?? false);
let c = center([p, q]);
let repeated = (done && (!BijFractionsVisual_isNew([p, q])));
let tint = (repeated ? rt.color.tertiary : (done ? (isGoal ? SeqColor_good() : SeqColor_point()) : (isGoal ? SeqColor_marker() : rt.color.clear)));
let shape = rt.paths.rounded(rt.paths.empty(), rt.rect((c.x - 18), (c.y - 13), 36, 26), 8);
rt.ctx.fill(context, shape, rt.alpha(rt.color.card, ((done || isGoal) ? 1 : 0.5)));
rt.ctx.fill(context, shape, rt.alpha(tint, (done ? 0.25 : (isGoal ? 0.45 : 0))));
if (isCurrent) {
rt.ctx.stroke(context, shape, SeqColor_point(), 2.5);
}
Ctx_seqLabel(context, ("" + rt.int(p) + ("/") + rt.int(q)), c, undefined, (((done && (!repeated)) || isGoal) ? rt.color.ink : rt.color.secondary), 14, ((done && (!repeated)) || isGoal));
if (repeated) {
Ctx_seqLine(context, rt.point((c.x - 13), (c.y + 5)), rt.point((c.x + 13), (c.y - 5)), rt.color.secondary, 1.5);
}
}
Ctx_seqLabel(context, "…", rt.point((size.width - 14), center([1, q]).y), undefined, rt.color.secondary, 15, true);
}
$L5: for (const p$2 of rt.iter(new rt.Range(1, BijFractionsVisual_side(), true))) {

Ctx_seqLabel(context, "⋮", rt.point(center([p$2, 1]).x, (size.height - 11)), undefined, rt.color.secondary, 15, true);
}
}
export function BijFractionsVisual_list(self) {
let names = rt.seq.map(rt.seq.filter(BijFractionsVisual_visited(self), ((cell) => BijFractionsVisual_isNew(cell))), (($0) => (($0[1] === 1) ? ("" + rt.int($0[0])) : ("" + rt.int($0[0]) + ("/") + rt.int($0[1])))));
return (rt.seq.joined(names, ",  ") + ", …");
}
export function BijFractionsVisual_body(self) {
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Zeile für Zeile", "Row by row"), rt.text("Diagonalen", "Diagonals")], rt.binding(self, "way"));
let $__builder1 = SeqPlot(246, (rt.text("Gitter der positiven Brüche, besucht: ", "Grid of positive fractions, visited: ") + BijFractionsVisual_list(self)), ((self$) => ((context, size) => BijFractionsVisual_draw(self$, context, size)))(self));
let $__builder2 = SeqSlider(rt.text("Schritte", "Steps"), ("" + rt.int(BijFractionsVisual_count(self))), rt.binding(self, "steps"), new rt.Range(1, 21, true));
let $__builder3 = rt.v.fixed(rt.v.lineSpacing(rt.v.color(rt.v.font(rt.v.text((rt.text("Liste:  ", "List:  ") + BijFractionsVisual_list(self))), rt.appFont(14, "semibold")), rt.color.ink), 3), false, true);
let $__builder4 = SeqStatus((((self.way === 1) && (BijFractionsVisual_count(self) >= 9)) ? SeqStatus_Mood.good : (((self.way === 0) && (BijFractionsVisual_count(self) > 6)) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), BijFractionsVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", BijFractionsVisual_count(self));
return $__builder0$2;
}
export function BijFractionsVisual_status(self) {
if ((self.way === 0)) {
return ((BijFractionsVisual_count(self) <= 6) ? rt.text("Du läufst die erste Zeile entlang. Wann bist du damit fertig?", "You are walking along the first row. When will you be done with it?") : rt.text(("" + ("Du bist bei ") + rt.int(BijFractionsVisual_count(self)) + ("/1, längst außerhalb des Bildes. Die Zeile hört nie auf, also kommt 1/2 nie dran.")), ("" + ("You are at ") + rt.int(BijFractionsVisual_count(self)) + ("/1, far outside the picture. The row never ends, so 1/2 never gets its turn."))));
}
let cell = (rt.seq.last(BijFractionsVisual_visited(self)) ?? [1, 1]);
if ((!BijFractionsVisual_isNew(cell))) {
return rt.text(("" + rt.int(cell[0]) + ("/") + rt.int(cell[1]) + (" lässt sich kürzen und war schon da. Du überspringst es.")), ("" + rt.int(cell[0]) + ("/") + rt.int(cell[1]) + (" can be reduced and has been listed already. You skip it.")));
}
$W2: { const $s1 = BijFractionsVisual_count(self);
if (rt.eq(1, $s1) || rt.eq(2, $s1)) {
return rt.text("Die erste Diagonale ist nur 1/1. Danach kommen 2/1 und 1/2.", "The first diagonal is just 1/1. Then come 2/1 and 1/2.");
break $W2; }
if (rt.seq.contains(new rt.Range(3, 8, true), $s1)) {
return rt.text(("" + ("1/2 ist erledigt. Zähler plus Nenner ist hier ") + rt.int((cell[0] + cell[1])) + (". Laufe weiter bis 2/3.")), ("" + ("1/2 is done. Numerator plus denominator is ") + rt.int((cell[0] + cell[1])) + (" here. Go on to 2/3.")));
break $W2; }
if (rt.eq(9, $s1)) {
return rt.text("2/3 ist nach 9 Schritten dran. Jeder andere Bruch kommt genauso an die Reihe.", "2/3 comes up after 9 steps. Every other fraction gets its turn in the same way.");
break $W2; }
{
return rt.text(("" + ("Diese Diagonale hat die Summe ") + rt.int((cell[0] + cell[1])) + (" und ") + rt.int(((cell[0] + cell[1]) - 1)) + (" Felder. Sie ist endlich, also geht es immer weiter.")), ("" + ("This diagonal has the sum ") + rt.int((cell[0] + cell[1])) + (" and ") + rt.int(((cell[0] + cell[1]) - 1)) + (" cells. It is finite, so you always move on.")));
break $W2; }
}
}
export const BijDigitsVisual = rt.struct("BijDigitsVisual", 'view', [{ n: "digits", w: 'State', d: () => [4, 4, 4, 4, 4, 4] }, { n: "added", w: 'State', d: () => 0 }, { n: "rows", w: 'State', d: () => [[4, 1, 5, 9, 2, 6], [2, 5, 0, 0, 0, 0], [3, 3, 3, 3, 3, 3], [7, 1, 8, 4, 2, 8], [1, 4, 1, 4, 5, 1], [9, 0, 9, 0, 9, 0]] }], { body: (self) => BijDigitsVisual_body(self) });
export function BijDigitsVisual_clashes(self) {
return rt.seq.filter(rt.seq.indices(self.rows), (($0) => (rt.seq.at(rt.seq.at(self.rows, $0), $0) === rt.seq.at(self.digits, $0))));
}
export function BijDigitsVisual_body(self) {
let $__builder0$7 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$6 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 5, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(self.rows), (($k1) => $k1), ((row) => {
let $__builder0$2 = rt.v.a11yLabel(rt.v.a11yChildren(BijDigitsVisual_line(self, ("" + rt.int((row + 1))), ((column) => {
let isDiagonal = (row === column);
let clash = (isDiagonal && rt.seq.contains(BijDigitsVisual_clashes(self), row));
let $__builder0 = BijDigitsVisual_cell(self, ("" + rt.int(rt.seq.at(rt.seq.at(self.rows, row), column))), (clash ? SeqColor_bad() : (isDiagonal ? SeqColor_good() : null)));
return $__builder0;
})), "ignore"), ((rt.text(("" + ("Zeile ") + rt.int((row + 1)) + (": 0,")), ("" + ("Row ") + rt.int((row + 1)) + (": 0."))) + rt.seq.joined(rt.seq.map(rt.seq.at(self.rows, row), ((value) => rt.int(value))), " ")) + rt.text(("" + (", Stelle ") + rt.int((row + 1)) + (" ist ") + rt.int(rt.seq.at(rt.seq.at(self.rows, row), row))), ("" + (", digit ") + rt.int((row + 1)) + (" is ") + rt.int(rt.seq.at(rt.seq.at(self.rows, row), row))))));
return $__builder0$2;
}));
let $__builder1 = rt.v.color(rt.v.font(rt.v.label("⋮"), rt.appFont(15, "bold")), rt.color.secondary);
let $__builder2 = BijDigitsVisual_line(self, rt.text("neu", "new"), ((column$2) => {
let $__builder0$5 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => self.digits = rt.setAt(self.digits, column$2, (9 - rt.seq.at(self.digits, column$2)))))), (() => {
let $__builder0$4 = rt.v.overlay(rt.v.background(rt.v.frame(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label(("" + rt.int(rt.seq.at(self.digits, column$2)))), rt.appFont(18, "bold"))), rt.color.navy), undefined, undefined, Infinity), undefined, 42), rt.v.fill(rt.v.rounded(9), SeqColor_marker())), rt.v.stroke(rt.v.rounded(9), (rt.seq.contains(BijDigitsVisual_clashes(self), column$2) ? SeqColor_bad() : rt.color.clear), 2.5));
return $__builder0$4;
})), rt.text(("" + ("Stelle ") + rt.int((column$2 + 1)) + (" der neuen Zahl")), ("" + ("Digit ") + rt.int((column$2 + 1)) + (" of the new number")))), ("" + rt.int(rt.seq.at(self.digits, column$2))));
return $__builder0$5;
}));
return rt.v.block($__builder0$3, $__builder1, $__builder2);
})), 10), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder1$2 = SeqStatus((rt.seq.isEmpty(BijDigitsVisual_clashes(self)) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), BijDigitsVisual_status(self));
let $__builder2$2 = null;
if (rt.seq.isEmpty(BijDigitsVisual_clashes(self))) {
let $__builder3 = SeqButton(rt.text("Neue Zahl vorn in die Liste setzen", "Put the new number first in the list"), "text.insert", undefined, (() => {
self.rows = rt.seq.concat([self.digits], rt.seq.dropLast(self.rows));
(self.added = (self.added + 1));
}));
let $__builder4 = $__builder3;
$__builder2$2 = rt.v.maybe($__builder4);
} else {
$__builder2$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$6, $__builder1$2, $__builder2$2);
})), "success", rt.seq.isEmpty(BijDigitsVisual_clashes(self)), ((_u, now) => now));
return $__builder0$7;
}
export function BijDigitsVisual_line(self, title, cell) {
return rt.v.hstack(undefined, 5, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "bold")), rt.color.secondary), 28, undefined, rt.al.leading);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(rt.text("0,", "0.")), rt.appFont(17, "bold")), rt.color.ink);
let $__builder2 = rt.v.each(new rt.Range(0, 6, false), (($k1) => $k1), (($0) => {
let $__builder0$2 = cell($0);
return $__builder0$2;
}));
let $__builder3 = rt.v.color(rt.v.font(rt.v.label("…"), rt.appFont(15, "bold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
}
export function BijDigitsVisual_cell(self, text, tint) {
let shape = rt.v.rounded(8);
return rt.v.overlay(rt.v.background(rt.v.frame(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(text), rt.appFont(16, (rt.eq(tint, null) ? "medium" : "bold")))), (rt.eq(tint, null) ? rt.color.secondary : rt.color.ink)), undefined, undefined, Infinity), undefined, 30), rt.v.fill(shape, rt.alpha((tint ?? rt.color.clear), 0.18))), rt.v.stroke(shape, (tint ?? rt.color.clear), 2));
}
export function BijDigitsVisual_status(self) {
let $c1, first; if (!(($c1 = rt.seq.first(BijDigitsVisual_clashes(self)), true) && $c1 != null && (first = $c1, true))) {
return ((self.added === 0) ? rt.text("Geschafft. Deine Zahl unterscheidet sich von jeder dieser Zeilen. Mit den nächsten Stellen und Zeilen geht es genauso weiter, also fehlt sie in der Liste. Und wenn du sie einfügst?", "Done. Your number differs from each of these rows. The next digits and rows work the same way, so it is missing from the list. What if you insert it?") : rt.text("Schon wieder fehlt eine Zahl. So geht es mit jeder Liste, egal wie oft du sie ergänzt.", "Again a number is missing. This happens with every list, however often you extend it."));
}
if ((((self.added > 0) && rt.seq.contains(BijDigitsVisual_clashes(self), 0)) && rt.eq(rt.seq.at(self.rows, 0), self.digits))) {
return rt.text("Jetzt steht deine Zahl in Zeile 1. Alle anderen sind eine Zeile tiefer gerückt. Baue wieder eine Zahl, die fehlt.", "Your number is now in row 1. All others moved down by one. Build another number that is missing.");
}
return ((rt.seq.count(BijDigitsVisual_clashes(self)) === 1) ? rt.text(("" + ("In Zeile ") + rt.int((first + 1)) + (" steht an Stelle ") + rt.int((first + 1)) + (" auch eine ") + rt.int(rt.seq.at(self.digits, first)) + (". Dort muss deine Zahl anders sein.")), ("" + ("Row ") + rt.int((first + 1)) + (" also has a ") + rt.int(rt.seq.at(self.digits, first)) + (" in place ") + rt.int((first + 1)) + (". Your number must differ there."))) : rt.text("In den orangen Feldern stimmt deine Ziffer noch mit der Liste überein. Ändere sie.", "In the orange cells your digit still agrees with the list. Change it."));
}
