// Erzeugt mit `npm run port-visuals` aus LessonGcdVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function GcdMath_gcd(a, b) {
return ((b === 0) ? Math.abs(a) : GcdMath_gcd(b, (a % b)));
}
export function GcdMath_text(value) {
return ((value < 0) ? ("" + ("−") + rt.int((-value))) : ("" + rt.int(value)));
}
export function GcdMath_division(a, b) {
return ("" + rt.int(a) + (" = ") + rt.int(Math.trunc(a / b)) + (" · ") + rt.int(b) + (" + ") + rt.int((a % b)));
}
export const GcdFormula = rt.struct("GcdFormula", 'view', [{ n: "text" }, { n: "color", d: () => rt.color.ink }, { n: "size", d: () => 20 }], { body: (self) => GcdFormula_body(self) });
export function GcdFormula_body(self) {
let $__builder0 = rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.text), rt.appFont(self.size, "display"))), self.color), 1), 0.7), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
return $__builder0;
}
export const GcdJugsVisual = rt.struct("GcdJugsVisual", 'view', [{ n: "pair", w: 'State', d: () => 0 }, { n: "big", w: 'State', d: () => 0 }, { n: "small", w: 'State', d: () => 0 }, { n: "moves", w: 'State', d: () => 0 }, { n: "seen", w: 'State', d: () => rt.set([0]) }, { n: "solvedIn", w: 'State', d: () => null }], { body: (self) => GcdJugsVisual_body(self) });
export const GcdJugsVisual_sizes = rt.lazy(() => [[5, 3, 4], [6, 4, 3]]);
export function GcdJugsVisual_body(self) {
let size = rt.seq.at(GcdJugsVisual_sizes(), self.pair);
let isDone = ((self.big === size[2]) || (self.small === size[2]));
let $__builder0$6 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("5 und 3, Ziel 4", "5 and 3, goal 4"), rt.text("6 und 4, Ziel 3", "6 and 4, goal 3")], ({ get: (() => self.pair), set: (($0) => {
self.pair = $0;
GcdJugsVisual_reset(self);
}) }));
let $__builder1 = SeqPlot(190, rt.text(("" + ("Großer Eimer für ") + rt.int(size[0]) + (" Liter, Inhalt ") + rt.int(self.big) + (". Kleiner Eimer für ") + rt.int(size[1]) + (" Liter, Inhalt ") + rt.int(self.small) + (". Ziel ") + rt.int(size[2]) + (" Liter, Züge: ") + rt.int(self.moves) + "."), ("" + ("Large bucket for ") + rt.int(size[0]) + (" liters, content ") + rt.int(self.big) + (". Small bucket for ") + rt.int(size[1]) + (" liters, content ") + rt.int(self.small) + (". Goal ") + rt.int(size[2]) + (" liters, moves: ") + rt.int(self.moves) + ".")), ((context, canvas) => {
GcdJugsVisual_draw(self, context, (canvas.width * 0.24), (canvas.height - 34), size[0], self.big, size[2]);
GcdJugsVisual_draw(self, context, (canvas.width * 0.76), (canvas.height - 34), size[1], self.small, size[2]);
Ctx_seqLabel(context, rt.text("Züge", "Moves"), rt.point((canvas.width / 2), 22));
Ctx_seqLabel(context, ("" + rt.int(self.moves)), rt.point((canvas.width / 2), 42), undefined, rt.color.ink, 20, true);
}));
let $__builder2$3 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = rt.v.a11yLabel(SeqButton(rt.text("Füllen", "Fill"), "drop.fill", (self.big < size[0]), (() => GcdJugsVisual_move(self, size[0], self.small))), rt.text("Großen Eimer füllen", "Fill the large bucket"));
let $__builder1$2 = rt.v.a11yLabel(SeqButton(rt.text("Gießen", "Pour"), "arrow.right", ((self.big > 0) && (self.small < size[1])), (() => {
let amount = Math.min(self.big, (size[1] - self.small));
GcdJugsVisual_move(self, (self.big - amount), (self.small + amount));
})), rt.text("Vom großen in den kleinen Eimer gießen", "Pour from the large into the small bucket"));
let $__builder2 = rt.v.a11yLabel(SeqButton(rt.text("Füllen", "Fill"), "drop.fill", (self.small < size[1]), (() => GcdJugsVisual_move(self, self.big, size[1]))), rt.text("Kleinen Eimer füllen", "Fill the small bucket"));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder1$4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = rt.v.a11yLabel(SeqButton(rt.text("Leeren", "Empty"), "trash", (self.big > 0), (() => GcdJugsVisual_move(self, 0, self.small))), rt.text("Großen Eimer leeren", "Empty the large bucket"));
let $__builder1$3 = rt.v.a11yLabel(SeqButton(rt.text("Gießen", "Pour"), "arrow.left", ((self.small > 0) && (self.big < size[0])), (() => {
let amount$2 = Math.min(self.small, (size[0] - self.big));
GcdJugsVisual_move(self, (self.big + amount$2), (self.small - amount$2));
})), rt.text("Vom kleinen in den großen Eimer gießen", "Pour from the small into the large bucket"));
let $__builder2$2 = rt.v.a11yLabel(SeqButton(rt.text("Leeren", "Empty"), "trash", (self.small > 0), (() => GcdJugsVisual_move(self, self.big, 0))), rt.text("Kleinen Eimer leeren", "Empty the small bucket"));
return rt.v.block($__builder0$4, $__builder1$3, $__builder2$2);
}));
return rt.v.block($__builder0$3, $__builder1$4);
}));
let $__builder3$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$5 = rt.v.color(rt.v.font(rt.v.text(((rt.text("Schon gesehen: ", "Seen so far: ") + rt.seq.joined(rt.seq.map(rt.seq.sorted(self.seen), ((value) => rt.int(value))), ", ")) + rt.text(" Liter", " liters"))), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$5 = rt.v.spacer(8);
let $__builder2$4 = null;
if ((self.moves > 0)) {
let $__builder3 = SeqResetButton((() => GcdJugsVisual_reset(self)));
let $__builder4 = $__builder3;
$__builder2$4 = rt.v.maybe($__builder4);
} else {
$__builder2$4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$5, $__builder1$5, $__builder2$4);
}));
let $__builder4$2 = SeqStatus((isDone ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), GcdJugsVisual_status(self, size[2], isDone));
return rt.v.block($__builder0, $__builder1, $__builder2$3, $__builder3$2, $__builder4$2);
})), "success", isDone, ((_u, now) => now)), "light", self.moves);
return $__builder0$6;
}
export function GcdJugsVisual_move(self, newBig, newSmall) {
self.big = newBig;
self.small = newSmall;
(self.moves = (self.moves + 1));
(self.seen = rt.sets.union(self.seen, [newBig, newSmall]));
let goal = rt.seq.at(GcdJugsVisual_sizes(), self.pair)[2];
if ((rt.eq(self.solvedIn, null) && ((newBig === goal) || (newSmall === goal)))) {
self.solvedIn = self.moves;
}
}
export function GcdJugsVisual_reset(self) {
self.big = 0;
self.small = 0;
self.moves = 0;
self.seen = rt.set([0]);
self.solvedIn = null;
}
export function GcdJugsVisual_status(self, goal, isDone) {
if (isDone) {
return rt.text(("" + ("Geschafft, ") + rt.int(goal) + (" Liter in ") + rt.int((self.solvedIn ?? self.moves)) + (" Zügen. Versuche jetzt die andere Aufgabe.")), ("" + ("Done, ") + rt.int(goal) + (" liters in ") + rt.int((self.solvedIn ?? self.moves)) + (" moves. Now try the other task.")));
}
{ let $c1, solvedIn; if (($c1 = self.solvedIn, true) && $c1 != null && (solvedIn = $c1, true)) {
return rt.text(("" + ("Die ") + rt.int(goal) + (" Liter hattest du schon, nach ") + rt.int(solvedIn) + (" Zügen. Versuche jetzt die andere Aufgabe.")), ("" + ("You already had the ") + rt.int(goal) + (" liters, after ") + rt.int(solvedIn) + (" moves. Now try the other task.")));
} }
if ((self.moves === 0)) {
return rt.text(("" + ("Links steht der große Eimer, rechts der kleine. Bekommst du genau ") + rt.int(goal) + (" Liter in einen der beiden?")), ("" + ("The large bucket is on the left, the small one on the right. Can you get exactly ") + rt.int(goal) + (" liters into one of them?")));
}
if (((self.pair === 1) && (self.moves >= 8))) {
return rt.text("Schau dir die Mengen an, die du schon gesehen hast. Was haben sie gemeinsam?", "Look at the amounts you have seen so far. What do they have in common?");
}
return rt.text(("" + ("Noch keine ") + rt.int(goal) + (" Liter. Gieße weiter.")), ("" + ("Not ") + rt.int(goal) + (" liters yet. Keep pouring.")));
}
export function GcdJugsVisual_draw(self, context, center, floor, capacity, content, goal) {
let unit = 21;
let height = (capacity * unit);
function half(level) {
return (34 + (level * 0.09));
}
function shape(level$2) {
let path = rt.paths.empty();
(path = rt.paths.move(path, rt.point((center - half(level$2)), (floor - level$2))));
(path = rt.paths.line(path, rt.point((center - half(0)), floor)));
(path = rt.paths.line(path, rt.point((center + half(0)), floor)));
(path = rt.paths.line(path, rt.point((center + half(level$2)), (floor - level$2))));
return path;
}
let color = ((content === goal) ? SeqColor_good() : SeqColor_point());
if ((content > 0)) {
let water = shape((content * unit));
(water = rt.paths.close(water));
rt.ctx.fill(context, water, rt.alpha(color, 0.45));
Ctx_seqLabel(context, rt.text(("" + rt.int(content) + (" Liter")), ((content === 1) ? "1 liter" : ("" + rt.int(content) + (" liters")))), rt.point(center, (floor - ((content * unit) / 2))), undefined, rt.color.ink, 14, true);
}
rt.ctx.stroke(context, shape(height), rt.color.secondary, rt.strokeStyle(3, "round", "round"));
Ctx_seqLabel(context, rt.text(("" + ("fasst ") + rt.int(capacity) + (" Liter")), ("" + ("holds ") + rt.int(capacity) + (" liters"))), rt.point(center, (floor + 17)), undefined, rt.color.ink, 13, true);
}
export const GcdTilesVisual = rt.struct("GcdTilesVisual", 'view', [{ n: "side", w: 'State', d: () => 30.0 }], { body: (self) => GcdTilesVisual_body(self) });
export const GcdTilesVisual_width = rt.lazy(() => 252);
export const GcdTilesVisual_depth = rt.lazy(() => 198);
export function GcdTilesVisual_body(self) {
let s = Math.trunc(self.side);
let restX = (GcdTilesVisual_width() % s); let restY = (GcdTilesVisual_depth() % s);
let fits = ((restX === 0) && (restY === 0));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text(("" + ("Boden 252 mal 198 Zentimeter mit Fliesen der Seite ") + rt.int(s)), ("" + ("Floor of 252 by 198 centimeters with tiles of side ") + rt.int(s))), ((context, size) => {
let scale = Math.min(((size.width - 24) / GcdTilesVisual_width()), ((size.height - 20) / GcdTilesVisual_depth()));
let left = ((size.width - (GcdTilesVisual_width() * scale)) / 2);
let top = ((size.height - (GcdTilesVisual_depth() * scale)) / 2);
let floor = rt.rect(left, top, (GcdTilesVisual_width() * scale), (GcdTilesVisual_depth() * scale));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), floor), rt.alpha(SeqColor_bad(), 0.4));
let columns = Math.trunc(GcdTilesVisual_width() / s); let rows = Math.trunc(GcdTilesVisual_depth() / s);
let step = (s * scale);
let covered = rt.rect(left, top, (columns * step), (rows * step));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), covered), rt.color.card);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), covered), rt.alpha((fits ? SeqColor_good() : SeqColor_point()), 0.35));
let lines = rt.paths.empty();
$L1: for (const column of rt.iter(new rt.Range(0, columns, true))) {

(lines = rt.paths.move(lines, rt.point((left + (column * step)), top)));
(lines = rt.paths.line(lines, rt.point((left + (column * step)), ((r) => r.y + r.height)(covered))));
}
$L2: for (const row of rt.iter(new rt.Range(0, rows, true))) {

(lines = rt.paths.move(lines, rt.point(left, (top + (row * step)))));
(lines = rt.paths.line(lines, rt.point(((r) => r.x + r.width)(covered), (top + (row * step)))));
}
rt.ctx.stroke(context, lines, (fits ? SeqColor_good() : SeqColor_point()), ((s < 12) ? 0.6 : 1.2));
}));
let $__builder1$2 = rt.v.vstack(undefined, 4, (() => {
let $__builder0$2 = GcdTilesVisual_row(self, rt.text("Länge", "Length"), GcdTilesVisual_width(), s);
let $__builder1 = GcdTilesVisual_row(self, rt.text("Breite", "Width"), GcdTilesVisual_depth(), s);
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Seite der Fliese", "Side of the tile"), ("" + rt.int(s) + (" cm")), rt.binding(self, "side"), new rt.Range(6, 60, true));
let $__builder3 = SeqStatus(((s === 18) ? SeqStatus_Mood.good : (fits ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), GcdTilesVisual_status(self, s, restX, restY));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "success", fits, ((_u, now) => now));
return $__builder0$3;
}
export function GcdTilesVisual_row(self, title, total, s) {
return rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(GcdMath_division(total, s)), rt.appFont(17, "bold"))), (((total % s) === 0) ? rt.color.success : rt.color.ink));
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
}
export function GcdTilesVisual_status(self, s, restX, restY) {
if ((s === 18)) {
return rt.text("Geht auf, mit 14 mal 11 Fliesen. Findest du eine größere, die auch aufgeht?", "It fits, with 14 by 11 tiles. Can you find a larger one that fits too?");
}
if (((restX === 0) && (restY === 0))) {
return rt.text(("" + ("Geht auf, denn ") + rt.int(s) + (" teilt 252 und 198. Es gibt aber eine größere Fliese.")), ("" + ("It fits, because ") + rt.int(s) + (" divides 252 and 198. But there is a larger tile.")));
}
if ((restX === 0)) {
return rt.text(("" + ("In der Länge geht es auf, in der Breite bleiben ") + rt.int(restY) + (" cm. Beides muss passen.")), ("" + ("It fits lengthwise, but across ") + rt.int(restY) + (" cm are left. Both have to fit.")));
}
if ((restY === 0)) {
return rt.text(("" + ("In der Breite geht es auf, in der Länge bleiben ") + rt.int(restX) + (" cm. Beides muss passen.")), ("" + ("It fits across, but lengthwise ") + rt.int(restX) + (" cm are left. Both have to fit.")));
}
return rt.text(("" + ("Orange bleibt frei: ") + rt.int(restX) + (" cm in der Länge und ") + rt.int(restY) + (" cm in der Breite.")), ("" + ("The orange part stays uncovered: ") + rt.int(restX) + (" cm lengthwise and ") + rt.int(restY) + (" cm across.")));
}
export const GcdBricksVisual = rt.struct("GcdBricksVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "stones", w: 'State', d: () => [] }], { body: (self) => GcdBricksVisual_body(self) });
export const GcdBricksVisual_primes = rt.lazy(() => [2, 3, 5, 7]);
export const GcdBricksVisual_first = rt.lazy(() => [2, 1, 0, 1]);
export const GcdBricksVisual_second = rt.lazy(() => [1, 2, 1, 0]);
export function GcdBricksVisual_count(self, index) {
return rt.seq.count(rt.seq.filter(self.stones, (($0) => ($0 === index))));
}
export function GcdBricksVisual_wanted(self, index) {
return ((self.mode === 0) ? Math.min(rt.seq.at(GcdBricksVisual_first(), index), rt.seq.at(GcdBricksVisual_second(), index)) : Math.max(rt.seq.at(GcdBricksVisual_first(), index), rt.seq.at(GcdBricksVisual_second(), index)));
}
export function GcdBricksVisual_body(self) {
let counts = rt.seq.map(new rt.Range(0, 4, false), ((self$) => ((index) => GcdBricksVisual_count(self$, index)))(self));
let excess = rt.seq.firstWhere(new rt.Range(0, 4, false), (($0) => (rt.seq.at(counts, $0) > GcdBricksVisual_wanted(self, $0))));
let isDone = (rt.eq(excess, null) && rt.seq.every(new rt.Range(0, 4, false), (($0$2) => (rt.seq.at(counts, $0$2) === GcdBricksVisual_wanted(self, $0$2)))));
let product = rt.seq.reduce(self.stones, 1, (($0$3, $1) => ($0$3 * rt.seq.at(GcdBricksVisual_primes(), $1))));
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("ggT bauen", "Build the gcd"), rt.text("kgV bauen", "Build the lcm")], ({ get: (() => self.mode), set: (($0$4) => {
self.mode = $0$4;
self.stones = [];
}) }));
let $__builder1 = SeqPlot(176, rt.text(("" + ("84 besteht aus 2, 2, 3, 7. 90 besteht aus 2, 3, 3, 5. Deine Zahl ist ") + rt.int(product) + "."), ("" + ("84 consists of 2, 2, 3, 7. 90 consists of 2, 3, 3, 5. Your number is ") + rt.int(product) + ".")), ((context, size) => {
GcdBricksVisual_draw(self, context, "84", GcdBricksVisual_first(), 34, ((index$2, copy) => ((copy < rt.seq.at(counts, index$2)) ? SeqColor_good() : null)));
GcdBricksVisual_draw(self, context, "90", GcdBricksVisual_second(), 82, ((index$3, copy$2) => ((copy$2 < rt.seq.at(counts, index$3)) ? SeqColor_good() : null)));
Ctx_seqLine(context, rt.point(12, 110), rt.point((size.width - 12), 110), rt.alpha(rt.color.tertiary, 0.5), 1);
GcdBricksVisual_draw(self, context, ("" + rt.int(product)), counts, 142, ((index$4, copy$3) => ((copy$3 < GcdBricksVisual_wanted(self, index$4)) ? SeqColor_point() : SeqColor_bad())));
}));
let $__builder2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((index$5) => {
let $__builder0$2 = rt.v.a11yLabel(SeqButton(("" + ("· ") + rt.int(rt.seq.at(GcdBricksVisual_primes(), index$5))), undefined, (rt.eq(excess, null) && (!isDone)), (() => (self.stones = rt.seq.append(self.stones, index$5)))), rt.text(("" + ("Stein ") + rt.int(rt.seq.at(GcdBricksVisual_primes(), index$5)) + (" dazulegen")), ("" + ("Add a brick ") + rt.int(rt.seq.at(GcdBricksVisual_primes(), index$5)))));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder3 = null;
if ((!rt.seq.isEmpty(self.stones))) {
let $__builder4 = SeqButton(rt.text("Letzten Stein wegnehmen", "Remove the last brick"), "arrow.uturn.backward", undefined, (() => (($t2) => (self.stones = $t2[0], $t2[1]))(rt.seq.removeLast(self.stones))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
let $__builder6 = SeqStatus((isDone ? SeqStatus_Mood.good : (!rt.eq(excess, null) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), GcdBricksVisual_status(self, excess, isDone, product, counts));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder6);
})), "success", isDone, ((_u, now) => now));
return $__builder0$4;
}
export function GcdBricksVisual_status(self, excess, isDone, product, counts) {
{ let $c1, excess$2; if (($c1 = excess, true) && $c1 != null && (excess$2 = $c1, true)) {
let p = rt.seq.at(GcdBricksVisual_primes(), excess$2);
if ((self.mode === 1)) {
return rt.text(("" + ("Dieser Stein ist überflüssig. Weder 84 noch 90 braucht so oft die ") + rt.int(p) + "."), ("" + ("This brick is not needed. Neither 84 nor 90 needs the ") + rt.int(p) + (" that often.")));
}
let short$ = ((rt.seq.at(GcdBricksVisual_first(), excess$2) < rt.seq.at(counts, excess$2)) ? ((rt.seq.at(GcdBricksVisual_second(), excess$2) < rt.seq.at(counts, excess$2)) ? rt.text("beiden Zahlen", "both numbers") : "84") : "90");
return rt.text(("" + rt.int(product) + (" ist kein gemeinsamer Teiler mehr, denn in ") + short$ + (" fehlt dafür eine ") + rt.int(p) + (". Nimm den Stein wieder weg.")), ("" + rt.int(product) + (" is no longer a common divisor, because ") + short$ + (" lacks a ") + rt.int(p) + (" for it. Take the brick away again.")));
} }
if ((self.mode === 0)) {
if (isDone) {
return rt.text("Fertig: ggT(84, 90) = 6. Kein weiterer Stein steckt in beiden Zahlen.", "Done: gcd(84, 90) = 6. No further brick is part of both numbers.");
}
return (rt.seq.isEmpty(self.stones) ? rt.text("Welche Steine stecken in 84 und in 90?", "Which bricks are part of 84 and of 90?") : rt.text(("" + rt.int(product) + (" teilt beide Zahlen. Passt noch ein Stein?")), ("" + rt.int(product) + (" divides both numbers. Does another brick fit?"))));
}
if (isDone) {
return rt.text("Fertig: kgV(84, 90) = 1260. Alle Steine von 84 und alle von 90 sind da, und keiner zu viel.", "Done: lcm(84, 90) = 1260. All bricks of 84 and all of 90 are there, and none too many.");
}
return (rt.seq.isEmpty(self.stones) ? rt.text("Baue eine Zahl, in der alle Steine von 84 und alle von 90 vorkommen.", "Build a number that contains all bricks of 84 and all of 90.") : rt.text("Grün ist schon abgedeckt. Welche Steine fehlen noch?", "Green is already covered. Which bricks are still missing?"));
}
export function GcdBricksVisual_draw(self, context, title, amounts, y, color) {
Ctx_seqLabel(context, title, rt.point(52, y), rt.unit.trailing, rt.color.ink, 17, true);
Ctx_seqLabel(context, "=", rt.point(63, y), undefined, rt.color.secondary, 15);
let x = 76;
$L1: for (const index of rt.iter(new rt.Range(0, 4, false))) {

$L2: for (const copy of rt.iter(new rt.Range(0, rt.seq.at(amounts, index), false))) {

let brick = rt.paths.rounded(rt.paths.empty(), rt.rect(x, (y - 16), 31, 32), 8);
let tint = color(index, copy);
rt.ctx.fill(context, brick, (tint ?? rt.alpha(rt.color.tertiary, 0.3)));
Ctx_seqLabel(context, ("" + rt.int(rt.seq.at(GcdBricksVisual_primes(), index))), rt.point((x + 15.5), y), undefined, (rt.eq(tint, null) ? rt.color.ink : rt.color.white), 16, true);
(x = (x + 35));
}
}
if (rt.seq.every(amounts, (($0) => ($0 === 0)))) {
Ctx_seqLabel(context, rt.text("noch kein Stein", "no brick yet"), rt.point(x, y), rt.unit.leading, undefined, 13);
}
}
export const GcdCutVisual = rt.struct("GcdCutVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "cuts", w: 'State', d: () => 0 }], { body: (self) => GcdCutVisual_body(self) });
export const GcdCutVisual_sizes = rt.lazy(() => [[252, 198], [21, 13]]);
export const GcdCutVisual_Square = rt.struct("GcdCutVisual_Square", 'plain', [{ n: "x" }, { n: "y" }, { n: "side" }, { n: "level" }]);
export function GcdCutVisual_squares(width, height) {
let x = 0; let y = 0; let w = width; let h = height; let level = 0;
let result = [];
$L1: while (((w > 0) && (h > 0))) {

let side = Math.min(w, h);
{ let $c2, last; if (($c2 = rt.seq.last(result), true) && $c2 != null && (last = $c2, true) && (last.side !== side)) {
(level = (level + 1));
} }
(result = rt.seq.append(result, GcdCutVisual_Square(x, y, side, level)));
if ((w >= h)) {
(x = (x + side));
(w = (w - side));
} else {
(y = (y + side));
(h = (h - side));
}
}
return result;
}
export function GcdCutVisual_lines(a, b) {
let x = a; let y = b;
let result = [];
$L1: while ((y > 0)) {

(result = rt.seq.append(result, GcdMath_division(x, y)));
(($t2) => { x = $t2[0]; y = $t2[1]; })([y, (x % y)]);
}
return result;
}
export function GcdCutVisual_body(self) {
const $t1 = rt.seq.at(GcdCutVisual_sizes(), self.choice); let width = $t1[0]; let height = $t1[1];
let all = GcdCutVisual_squares(width, height);
let shown = [...rt.iter(rt.seq.prefix(all, self.cuts))];
let isDone = (self.cuts === rt.seq.count(all));
let next = ((self.cuts < rt.seq.count(all)) ? rt.seq.at(all, self.cuts) : null);
let finished = (isDone ? ((rt.opt(rt.seq.last(all), ($o2) => $o2.level) ?? 0) + 1) : (rt.opt(next, ($o3) => $o3.level) ?? 0));
let lines = [...rt.iter(rt.seq.prefix(GcdCutVisual_lines(width, height), finished))];
let $__builder0$5 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["252 × 198", "21 × 13"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.cuts = 0;
}) }));
let $__builder1 = SeqPlot(236, rt.text(("" + ("Rechteck ") + rt.int(width) + (" mal ") + rt.int(height) + (", ") + rt.int(self.cuts) + (" Quadrate abgeschnitten")), ("" + ("Rectangle ") + rt.int(width) + (" by ") + rt.int(height) + (", ") + rt.int(self.cuts) + (" squares cut off"))), ((context, size) => {
let scale = Math.min(((size.width - 24) / width), ((size.height - 20) / height));
let left = ((size.width - (width * scale)) / 2);
let top = ((size.height - (height * scale)) / 2);
let whole = rt.rect(left, top, (width * scale), (height * scale));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), whole), rt.alpha(SeqColor_marker(), 0.55));
$L4: for (const square of rt.iter(shown)) {

let length = (square.side * scale);
let rect = rt.rect((left + (square.x * scale)), (top + (square.y * scale)), length, length);
let isLast = (isDone && rt.eq(square.level, rt.opt(rt.seq.last(all), ($o5) => $o5.level)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect), rt.color.card);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect), (isLast ? rt.alpha(SeqColor_good(), 0.75) : rt.alpha(SeqColor_point(), (((square.level % 2) === 0) ? 0.2 : 0.42))));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), rect), (isLast ? SeqColor_good() : SeqColor_point()), 1.5);
if ((length > 17)) {
Ctx_seqLabel(context, ("" + rt.int(square.side)), rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, (isLast ? rt.color.white : rt.color.ink), ((length > 40) ? 16 : 11), true);
}
}
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), whole), rt.color.secondary, 1.5);
}));
let $__builder2 = null;
if ((!rt.seq.isEmpty(lines))) {
let $__builder3 = rt.v.vstack(0, 3, (() => {
let $__builder0$3 = rt.v.each(lines, (($k6) => $k6), ((line) => {
let $__builder0$2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(line), rt.appFont(16, "bold"))), rt.color.ink);
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe($__builder4);
} else {
$__builder2 = rt.v.maybe(null);
}
let $__builder5 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = SeqButton(rt.text("Quadrat abschneiden", "Cut off a square"), "scissors", (!isDone), (() => (self.cuts = (self.cuts + 1))));
let $__builder1$2 = null;
if ((self.cuts > 0)) {
let $__builder2$2 = SeqResetButton((() => self.cuts = 0));
let $__builder3$2 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3$2);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$2);
}));
let $__builder6 = SeqStatus((isDone ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), GcdCutVisual_status(self, next, isDone, width, height));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder5, $__builder6);
})), "success", isDone, ((_u, now) => now)), "light", self.cuts);
return $__builder0$5;
}
export function GcdCutVisual_status(self, next, isDone, width, height) {
if (isDone) {
return ((self.choice === 0) ? rt.text("Nichts bleibt übrig. Die letzten Quadrate haben die Seite 18, und 18 passt in alle größeren hinein: ggT(252, 198) = 18.", "Nothing is left. The last squares have side 18, and 18 fits into all the larger ones: gcd(252, 198) = 18.") : rt.text("Erst mit der Seite 1 geht es auf: ggT(21, 13) = 1. Die beiden Zahlen sind teilerfremd.", "It only works out with side 1: gcd(21, 13) = 1. The two numbers are coprime."));
}
let $c1, next$2; if (!(($c1 = next, true) && $c1 != null && (next$2 = $c1, true) && (self.cuts > 0))) {
return rt.text("Gelb ist noch übrig. Wie groß ist das größte Quadrat, das hineinpasst?", "Yellow is what is left. How large is the largest square that fits in?");
}
let w = (width - next$2.x); let h = (height - next$2.y);
return rt.text(("" + ("Übrig ist ein Rechteck mit ") + rt.int(Math.max(w, h)) + (" und ") + rt.int(Math.min(w, h)) + (". Das nächste Quadrat hat die Seite ") + rt.int(next$2.side) + "."), ("" + ("A rectangle with sides ") + rt.int(Math.max(w, h)) + (" and ") + rt.int(Math.min(w, h)) + (" is left. The next square has side ") + rt.int(next$2.side) + "."));
}
export const GcdWalkVisual = rt.struct("GcdWalkVisual", 'view', [{ n: "pair", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 1.0 }, { n: "y", w: 'State', d: () => 0.0 }, { n: "visited", w: 'State', d: () => rt.set([0, 5]) }], { body: (self) => GcdWalkVisual_body(self) });
export const GcdWalkVisual_pairs = rt.lazy(() => [[5, 3], [6, 4], [21, 15]]);
export function GcdWalkVisual_body(self) {
const $t1 = rt.seq.at(GcdWalkVisual_pairs(), self.pair); let a = $t1[0]; let b = $t1[1];
let m = Math.trunc(self.x); let n = Math.trunc(self.y);
let value = ((m * a) + (n * b));
let d = GcdMath_gcd(a, b);
let reach = rt.seq.at([20, 24, 66], self.pair);
let best = rt.seq.min(rt.seq.filterSet(rt.sets.union(self.visited, [value]), (($0) => ($0 > 0))));
let $__builder0$2 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(GcdWalkVisual_pairs(), (($0$2) => rt.text(("" + rt.int($0$2[0]) + (" und ") + rt.int($0$2[1])), ("" + rt.int($0$2[0]) + (" and ") + rt.int($0$2[1]))))), ({ get: (() => self.pair), set: (($0$3) => {
self.pair = $0$3;
self.x = 1;
self.y = 0;
self.visited = rt.set([0, rt.seq.at(GcdWalkVisual_pairs(), $0$3)[0]]);
}) }));
let $__builder1 = SeqPlot(170, rt.text(("" + ("Zahlengerade, du stehst bei ") + rt.int(value)), ("" + ("Number line, you are at ") + rt.int(value))), ((context, size) => {
let middle = (size.height / 2);
function position(number) {
return ((size.width / 2) + ((((size.width / 2) - 14) * number) / reach));
}
Ctx_seqLine(context, rt.point(8, middle), rt.point((size.width - 8), middle), rt.color.secondary, 1.5);
let labelStep = ((self.pair === 2) ? 20 : 5);
$L2: for (const number$2 of rt.iter(new rt.Range((-reach), reach, true))) {
 if (!(((self.pair !== 2) || ((number$2 % 5) === 0)))) continue;
let isLabelled = ((number$2 % labelStep) === 0);
let px = position(number$2); let half = (isLabelled ? 6 : 3);
Ctx_seqLine(context, rt.point(px, (middle - half)), rt.point(px, (middle + half)), rt.color.secondary, 1.2);
if (isLabelled) {
Ctx_seqLabel(context, GcdMath_text(number$2), rt.point(px, (size.height - 10)));
}
}
GcdWalkVisual_arcs(self, context, 0, ((m >= 0) ? a : (-a)), Math.abs(m), middle, true, SeqColor_point(), position);
GcdWalkVisual_arcs(self, context, (m * a), ((n >= 0) ? b : (-b)), Math.abs(n), middle, false, rt.color.secondary, position);
$L3: for (const number$3 of rt.iter(self.visited)) {
 if (!((Math.abs(number$3) <= reach))) continue;
Ctx_seqDot(context, rt.point(position(number$3), middle), rt.alpha(SeqColor_good(), 0.7), 3);
}
if ((Math.abs(value) <= reach)) {
Ctx_seqDot(context, rt.point(position(value), middle), ((value === d) ? SeqColor_good() : SeqColor_marker()), 6, true);
} else {
Ctx_seqLabel(context, ((value > 0) ? "→" : "←"), rt.point(((value > 0) ? (size.width - 14) : 14), (middle - 16)), undefined, rt.color.ink, 18, true);
}
}));
let $__builder2 = GcdFormula(((("" + GcdMath_text(m) + (" · ") + rt.int(a) + (" ")) + ((n < 0) ? ("" + ("− ") + rt.int((-n))) : ("" + ("+ ") + rt.int(n)))) + ("" + (" · ") + rt.int(b) + (" = ") + GcdMath_text(value))));
let $__builder3 = SeqSlider(rt.text(("" + ("Sprünge der Länge ") + rt.int(a)), ("" + ("Jumps of length ") + rt.int(a))), ("x = " + GcdMath_text(m)), rt.binding(self, "x"), new rt.Range((-4), 4, true));
let $__builder4 = SeqSlider(rt.text(("" + ("Sprünge der Länge ") + rt.int(b)), ("" + ("Jumps of length ") + rt.int(b))), ("y = " + GcdMath_text(n)), rt.binding(self, "y"), new rt.Range((-4), 4, true));
let $__builder5 = SeqStatus(((value === d) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), GcdWalkVisual_status(self, value, d, best));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), value, undefined, ((_u, now) => {
(($t4) => (self.visited = $t4[0], $t4[1]))(rt.sets.insert(self.visited, now));
})), "success", (value === d), ((_u$2, now$2) => now$2));
return $__builder0$2;
}
export function GcdWalkVisual_arcs(self, context, start, step, count, middle, up, color, position) {
$L1: for (const index of rt.iter(new rt.Range(0, count, false))) {

let left = position((start + (index * step))); let right = position((start + ((index + 1) * step)));
let lift = Math.min(74, (14 + (Math.abs((right - left)) * 0.9)));
let path = rt.paths.empty();
(path = rt.paths.move(path, rt.point(left, middle)));
(path = rt.paths.quad(path, rt.point(right, middle), rt.point(((left + right) / 2), (middle + (up ? (-lift) : lift)))));
rt.ctx.stroke(context, path, color, 2.2);
}
}
export function GcdWalkVisual_status(self, value, d, best) {
if ((value === d)) {
return ((d === 1) ? rt.text("Du stehst auf der 1. Mit dem doppelten, dreifachen, … Weg erreichst du also jede ganze Zahl.", "You are standing on 1. Doubling, tripling, … the path reaches every integer.") : rt.text(("" + ("Du stehst auf der ") + rt.int(d) + (". Kleiner geht es nicht, denn ") + rt.int(d) + (" teilt jeden Sprung.")), ("" + ("You are standing on ") + rt.int(d) + (". It cannot get smaller, because ") + rt.int(d) + (" divides every jump."))));
}
let $c1, best$2; if (!(($c1 = best, true) && $c1 != null && (best$2 = $c1, true))) {
return rt.text("Schiebe x und y. Ein Regler nach rechts, der andere nach links hilft.", "Move x and y. It helps to push one slider right and the other one left.");
}
if ((best$2 === d)) {
return rt.text(("" + ("Die kleinste positive Zahl bisher war ") + rt.int(best$2) + (". Geht es noch kleiner?")), ("" + ("The smallest positive number so far was ") + rt.int(best$2) + (". Can it get any smaller?")));
}
return rt.text(("" + ("Kleinste positive Zahl bisher: ") + rt.int(best$2) + (". Kommst du näher an die 0?")), ("" + ("Smallest positive number so far: ") + rt.int(best$2) + (". Can you get closer to 0?")));
}
export const GcdLineVisual = rt.struct("GcdLineVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 2.0 }], { body: (self) => GcdLineVisual_body(self) });
export const GcdLineVisual_totals = rt.lazy(() => [195, 200]);
export function GcdLineVisual_body(self) {
let c = rt.seq.at(GcdLineVisual_totals(), self.choice);
let m = Math.trunc(self.x);
let rest = (c - (24 * m));
let y = (rest / 15);
let isWhole = ((rest % 15) === 0);
let isReal = ((isWhole && (m >= 0)) && (rest >= 0));
let color = (isReal ? SeqColor_good() : (isWhole ? SeqColor_point() : SeqColor_bad()));
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["195 cm", "200 cm"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(230, rt.text(("" + ("Gerade 24x + 15y = ") + rt.int(c) + (" im Gitter, Punkt bei x = ") + rt.int(m)), ("" + ("Line 24x + 15y = ") + rt.int(c) + (" in the grid, point at x = ") + rt.int(m))), ((context, size) => {
let scale = SeqScale(new rt.Range((-5.6), 10.6, true), new rt.Range((-4.5), 22.8, true), size);
$L1: for (const column of rt.iter(new rt.Range((-5), 10, true))) {

$L2: for (const row of rt.iter(new rt.Range((-4), 22, true))) {

let isAxis = ((column === 0) || (row === 0));
Ctx_seqDot(context, SeqScale_point(scale, column, row), rt.alpha(rt.color.tertiary, (isAxis ? 0.9 : 0.45)), 1.3);
}
}
Ctx_seqLine(context, SeqScale_point(scale, (-5.6), 0), SeqScale_point(scale, 10.6, 0), rt.color.secondary, 1.2);
Ctx_seqLine(context, SeqScale_point(scale, 0, (-4.5)), SeqScale_point(scale, 0, 22.8), rt.color.secondary, 1.2);
$L3: for (const tick of rt.iter([(-5), 5, 10])) {

Ctx_seqLabel(context, GcdMath_text(tick), rt.point(SeqScale_x_2(scale, tick), (size.height - 9)));
}
$L4: for (const tick$2 of rt.iter([5, 10, 15, 20])) {

Ctx_seqLabel(context, ("" + rt.int(tick$2)), rt.point((scale.left - 8), SeqScale_y_2(scale, tick$2)), rt.unit.trailing);
}
function height(t) {
return ((c - (24 * t)) / 15);
}
Ctx_seqLine(context, SeqScale_point(scale, (-5.4), height((-5.4))), SeqScale_point(scale, 10.4, height(10.4)), SeqColor_point(), 2);
let point = SeqScale_point(scale, self.x, y);
Ctx_seqLine(context, rt.point(point.x, SeqScale_y_2(scale, 0)), point, rt.alpha(color, 0.6), 1.5, true);
Ctx_seqDot(context, point, color, 6, isWhole);
}));
let $__builder2 = GcdFormula(((("" + ("x = ") + GcdMath_text(m) + (",  y ")) + (((rest % 3) === 0) ? "= " : "≈ ")) + rt.seqNumber(y, 2)), (isReal ? rt.color.success : rt.color.ink));
let $__builder3 = GcdLineVisual_strip(self, c, m);
let $__builder4 = SeqSlider(rt.text("Lange Fliesen x", "Long tiles x"), ("x = " + GcdMath_text(m)), rt.binding(self, "x"), new rt.Range((-5), 10, true));
let $__builder5 = SeqStatus((isReal ? SeqStatus_Mood.good : (isWhole ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), GcdLineVisual_status(self, c, m, rest, isWhole, isReal));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", isWhole, ((_u, now) => now)), "selection", m);
return $__builder0$2;
}
export function GcdLineVisual_strip(self, c, m) {
return SeqPlot(48, rt.text(("" + ("Streifen mit ") + rt.int(m) + (" langen Fliesen")), ("" + ("Strip with ") + rt.int(m) + (" long tiles"))), ((context, size) => {
let unit = ((size.width - 20) / c);
let frame = rt.rect(10, 11, (c * unit), 26);
if (!((m >= 0) && ((24 * m) <= c))) {
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), frame), SeqColor_bad(), rt.strokeStyle(1.5, undefined, undefined, undefined, [5, 4]));
Ctx_seqLabel(context, ((m < 0) ? rt.text("weniger als keine Fliese geht nicht", "fewer than no tiles is impossible") : rt.text("die langen Fliesen passen nicht mehr", "the long tiles no longer fit")), rt.point((size.width / 2), (size.height / 2)), undefined, rt.color.ink, 12);
return;
}
let short$ = Math.trunc((c - (24 * m)) / 15);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), frame), rt.alpha(SeqColor_bad(), 0.7));
let start = 0;
$L1: for (const index of rt.iter(new rt.Range(0, (m + short$), false))) {

let length = ((index < m) ? 24 : 15);
let rect = rt.rect((10 + (start * unit)), 11, (length * unit), 26);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect), rt.color.card);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect), ((index < m) ? rt.alpha(SeqColor_point(), 0.65) : rt.alpha(SeqColor_good(), 0.45)));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), rect), rt.color.card, 1.5);
(start = (start + length));
}
}));
}
export function GcdLineVisual_status(self, c, m, rest, isWhole, isReal) {
let y = Math.trunc(rest / 15);
if (isReal) {
return rt.text(("" + ("Treffer: ") + rt.int(m) + (" lange und ") + rt.int(y) + (" kurze Fliesen ergeben genau 195 cm. Gibt es noch mehr Treffer?")), ("" + ("Hit: ") + rt.int(m) + (" long and ") + rt.int(y) + (" short tiles make exactly 195 cm. Are there more hits?")));
}
if (isWhole) {
return rt.text(("" + ("Beide Zahlen sind ganz, die Gleichung stimmt. Nur gibt es keine ") + GcdMath_text(Math.min(m, y)) + (" Fliesen.")), ("" + ("Both numbers are integers, the equation holds. But there is no such thing as ") + GcdMath_text(Math.min(m, y)) + (" tiles.")));
}
if (((m >= 0) && (rest >= 0))) {
return ((c === 200) ? rt.text(("" + ("Es bleiben ") + rt.int((rest % 15)) + (" cm übrig. Schiebe durch alle x: Findest du eines, bei dem es aufgeht?")), ("" + rt.int((rest % 15)) + (" cm are left. Go through all x: can you find one that works out?"))) : rt.text(("" + ("Es bleiben ") + rt.int((rest % 15)) + (" cm übrig, y ist keine ganze Zahl.")), ("" + rt.int((rest % 15)) + (" cm are left, y is not an integer."))));
}
return rt.text("y ist keine ganze Zahl. Die Gerade läuft zwischen den Gitterpunkten hindurch.", "y is not an integer. The line passes between the grid points.");
}
export const GcdClockVisual = rt.struct("GcdClockVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "jumps", w: 'State', d: () => 0.0 }], { body: (self) => GcdClockVisual_body(self) });
export const GcdClockVisual_clocks = rt.lazy(() => [[5, 3, 4], [6, 4, 3], [26, 7, 1]]);
export function GcdClockVisual_body(self) {
let clock = rt.seq.at(GcdClockVisual_clocks(), self.choice);
let k = Math.trunc(self.jumps);
let place = ((k * clock[1]) % clock[0]);
let visited = rt.set(rt.seq.map(new rt.Range(0, k, true), (($0) => (($0 * clock[1]) % clock[0]))));
let $__builder0$2 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Eimer 5 und 3", "Buckets 5 and 3"), rt.text("Eimer 6 und 4", "Buckets 6 and 4"), rt.text("26 Stunden, Sprung 7", "26 hours, jump 7")], ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.jumps = 0;
}) }));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Uhr mit ") + rt.int(clock[0]) + (" Stunden, nach ") + rt.int(k) + (" Sprüngen bei ") + rt.int(place)), ("" + ("Clock with ") + rt.int(clock[0]) + (" hours, at ") + rt.int(place) + (" after ") + rt.int(k) + (" jumps"))), ((context, size) => {
let middle = rt.point((size.width / 2), (size.height / 2));
let radius = 88;
function point(hour, distance) {
let angle = ((((2 * Math.PI) * hour) / clock[0]) - (Math.PI / 2));
return rt.point((middle.x + (distance * Math.cos(angle))), (middle.y + (distance * Math.sin(angle))));
}
let circle = rt.rect((middle.x - radius), (middle.y - radius), (2 * radius), (2 * radius));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), circle), rt.color.tertiary, 1.5);
$L1: for (const jump of rt.iter(new rt.Range(0, k, false))) {

let from = ((jump * clock[1]) % clock[0]); let to = (((jump + 1) * clock[1]) % clock[0]);
Ctx_seqLine(context, point(from, radius), point(to, radius), rt.alpha(SeqColor_point(), ((jump === (k - 1)) ? 1 : 0.35)), ((jump === (k - 1)) ? 3 : 1.5));
}
$L2: for (const hour$2 of rt.iter(new rt.Range(0, clock[0], false))) {

let color = (((hour$2 === clock[2]) && rt.seq.contains(visited, hour$2)) ? SeqColor_good() : (rt.seq.contains(visited, hour$2) ? SeqColor_point() : ((hour$2 === clock[2]) ? SeqColor_bad() : rt.color.tertiary)));
Ctx_seqDot(context, point(hour$2, radius), color, ((clock[0] > 10) ? 4 : 6));
if ((hour$2 === place)) {
let ring = point(hour$2, radius);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((ring.x - 10), (ring.y - 10), 20, 20)), SeqColor_marker(), 3.5);
}
let isGoal = (hour$2 === clock[2]);
Ctx_seqLabel(context, ("" + rt.int(hour$2)), point(hour$2, (radius + 22)), undefined, (isGoal ? (rt.seq.contains(visited, hour$2) ? SeqColor_good() : SeqColor_bad()) : rt.color.ink), ((clock[0] > 10) ? 12 : 16), (isGoal || (clock[0] < 10)));
}
}));
let $__builder2 = GcdFormula((("" + rt.int(k) + (" · ")) + GcdMath_division((k * clock[1]), clock[0]).replaceAll(("" + rt.int((k * clock[1])) + (" = ")), ("" + rt.int(clock[1]) + (" = ") + rt.int((k * clock[1])) + (" = ")))), undefined, 19);
let $__builder3 = SeqSlider(((self.choice === 2) ? rt.text("Sprünge", "Jumps") : rt.text("Füllungen des kleinen Eimers", "Fillings of the small bucket")), ("" + ("k = ") + rt.int(k)), rt.binding(self, "jumps"), new rt.Range(0, clock[0], true));
let $__builder4 = SeqStatus(((place === clock[2]) ? SeqStatus_Mood.good : (((k >= 3) && (self.choice === 1)) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), GcdClockVisual_status(self, k, place, clock[0]));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", k), "success", (place === clock[2]), ((_u, now) => now));
return $__builder0$2;
}
export function GcdClockVisual_status(self, k, place, hours) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
if ((k === 3)) {
return rt.text("4 Liter im großen Eimer. Gefüllt wurden 3 · 3 = 9 Liter, ausgeleert einmal 5.", "4 liters in the large bucket. 3 · 3 = 9 liters were filled in, 5 were emptied once.");
}
if ((k >= hours)) {
return rt.text("Jede Stunde war einmal dran, jetzt geht es von vorn los.", "Every hour had its turn, now it starts all over.");
}
return ((k === 0) ? rt.text("Der große Eimer ist leer. Nach wie vielen Füllungen steht er bei 4?", "The large bucket is empty. After how many fillings does it stand at 4?") : rt.text(("" + ("Im großen Eimer: ") + rt.int(place) + (" Liter. Gesucht sind 4.")), ("" + ("In the large bucket: ") + rt.int(place) + (" liters. We want 4."))));
break $W2; }
if (rt.eq(1, $s1)) {
if ((k >= 3)) {
return rt.text("Der Zeiger läuft im Kreis: Nur 0, 2 und 4 kommen vor. Die 3 bleibt für immer unerreicht.", "The hand goes in circles: only 0, 2 and 4 occur. The 3 is never reached.");
}
return ((k === 0) ? rt.text("Der große Eimer ist leer. Kommt die 3 jemals dran?", "The large bucket is empty. Will it ever stand at 3?") : rt.text(("" + ("Im großen Eimer: ") + rt.int(place) + (" Liter. Gesucht sind 3.")), ("" + ("In the large bucket: ") + rt.int(place) + (" liters. We want 3."))));
break $W2; }
{
if ((k === 15)) {
return rt.text("Nach 15 Sprüngen stehst du bei 1. Auf dieser Uhr macht mal 15 das Malnehmen mit 7 rückgängig.", "After 15 jumps you are at 1. On this clock, multiplying by 15 undoes multiplying by 7.");
}
return ((k > 15) ? rt.text("Die 1 war schon dran, bei 15 Sprüngen.", "The 1 already had its turn, at 15 jumps.") : rt.text(("" + ("Du stehst bei ") + rt.int(place) + (". Nach wie vielen Sprüngen landest du auf der 1?")), ("" + ("You are at ") + rt.int(place) + (". After how many jumps do you land on 1?"))));
break $W2; }
}
}
export const GcdSquaresVisual = rt.struct("GcdSquaresVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "n", w: 'State', d: () => 0.0 }], { body: (self) => GcdSquaresVisual_body(self) });
export const GcdSquaresVisual_moduli = rt.lazy(() => [3, 4, 5, 8]);
export function GcdSquaresVisual_body(self) {
let m = rt.seq.at(GcdSquaresVisual_moduli(), self.choice);
let current = Math.trunc(self.n);
let hit = rt.set(rt.seq.map(new rt.Range(0, current, true), (($0) => (($0 * $0) % m))));
let empty = rt.seq.filter(new rt.Range(0, m, false), (($0$2) => (!rt.seq.contains(hit, $0$2))));
let isComplete = (current >= (m - 1));
let $__builder0$2 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(GcdSquaresVisual_moduli(), (($0$3) => ("" + ("m = ") + rt.int($0$3)))), ({ get: (() => self.choice), set: (($0$4) => {
self.choice = $0$4;
self.n = 0;
}) }));
let $__builder1 = SeqPlot(216, rt.text(("" + ("Reste der Quadrate von 0 bis ") + rt.int(current) + (" modulo ") + rt.int(m)), ("" + ("Remainders of the squares of 0 to ") + rt.int(current) + (" modulo ") + rt.int(m))), ((context, size) => {
let gap = 5;
let width = Math.min(56, ((((size.width - 24) + gap) / m) - gap));
let left = (((size.width - (m * (width + gap))) + gap) / 2);
let floor = (size.height - 46);
let stack = rt.seq.repeat(0, m);
$L1: for (const residue of rt.iter(new rt.Range(0, m, false))) {

let isHit = rt.seq.contains(hit, residue);
let box = rt.rect((left + (residue * (width + gap))), floor, width, 34);
let color = (isHit ? SeqColor_point() : (isComplete ? SeqColor_bad() : rt.alpha(rt.color.tertiary, 0.35)));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), box, 9), color);
Ctx_seqLabel(context, ("" + rt.int(residue)), rt.point(((r) => r.x + r.width / 2)(box), ((r) => r.y + r.height / 2)(box)), undefined, ((isHit || isComplete) ? rt.color.white : rt.color.ink), 17, true);
}
$L2: for (const number of rt.iter(new rt.Range(0, current, true))) {

let residue$2 = ((number * number) % m);
let y = ((floor - 13) - (rt.seq.at(stack, residue$2) * 19));
(stack = rt.setAt(stack, residue$2, (rt.seq.at(stack, residue$2) + 1)));
let center = rt.point(((left + (residue$2 * (width + gap))) + (width / 2)), y);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect((center.x - 13), (center.y - 8.5), 26, 17), 6), ((number === current) ? SeqColor_marker() : ((number < m) ? rt.alpha(SeqColor_point(), 0.28) : rt.alpha(rt.color.tertiary, 0.22))));
Ctx_seqLabel(context, ("" + rt.int(number)), center, undefined, ((number === current) ? rt.color.navy : rt.color.ink), 12, true);
}
}));
let $__builder2 = GcdFormula((("" + rt.int(current) + ("² = ")) + GcdMath_division((current * current), m)));
let $__builder3 = SeqSlider("n", ("" + ("n = ") + rt.int(current)), rt.binding(self, "n"), new rt.Range(0, 12, true));
let $__builder4 = SeqStatus((isComplete ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (isComplete ? ((rt.text(("" + ("Von 0 bis ") + rt.int((m - 1)) + (" hatte n jeden möglichen Rest, danach wiederholt sich alles. Für immer leer: ")), ("" + ("From 0 to ") + rt.int((m - 1)) + (", n had every possible remainder, after that everything repeats. Empty forever: "))) + rt.seq.joined(rt.seq.map(empty, ((value) => rt.int(value))), ", ")) + ".") : rt.text(("" + ("n = ") + rt.int(current) + (" landet beim Rest ") + rt.int(((current * current) % m)) + (". Schiebe weiter: Welche Kästchen bleiben leer?")), ("" + ("n = ") + rt.int(current) + (" lands on remainder ") + rt.int(((current * current) % m)) + (". Keep going: which boxes stay empty?")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", current), "success", isComplete, ((_u, now) => now));
return $__builder0$2;
}
