// Erzeugt mit `npm run port-visuals` aus LessonEquationBasicsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const EqnAxis = rt.struct("EqnAxis", 'plain', [{ n: "range" }, { n: "width" }, { n: "y" }, { n: "inset", d: () => 22 }]);
export function EqnAxis_x(self, value) {
let share = ((value - self.range.lowerBound) / (self.range.upperBound - self.range.lowerBound));
return (self.inset + ((self.width - (2 * self.inset)) * share));
}
export function EqnAxis_point(self, value) {
return rt.point(EqnAxis_x(self, value), self.y);
}
export function EqnAxis_draw(self, context, ticks, labels = true) {
Ctx_seqLine(context, rt.point(8, self.y), rt.point((self.width - 8), self.y), rt.color.tertiary, 1.5);
$L1: for (const tick of rt.iter(ticks)) {

let px = EqnAxis_x(self, tick);
Ctx_seqLine(context, rt.point(px, (self.y - 4)), rt.point(px, (self.y + 4)), rt.color.tertiary, 1.5);
if (labels) {
Ctx_seqLabel(context, rt.seqNumber(tick, 0), rt.point(px, (self.y + 17)));
}
}
}
export const EqnRow = rt.struct("EqnRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => EqnRow_body(self) });
export function EqnRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function eqnSigned(value) {
return ((value < 0) ? ("" + ("− ") + rt.int((-value))) : ("" + ("+ ") + rt.int(value)));
}
export const EqnLeagueVisual = rt.struct("EqnLeagueVisual", 'view', [{ n: "teams", w: 'State', d: () => 4.0 }], { body: (self) => EqnLeagueVisual_body(self) });
export const EqnLeagueVisual_goal = rt.lazy(() => 90);
export function EqnLeagueVisual_body(self) {
let n = Math.max(2, Math.trunc(self.teams));
let games = (n * (n - 1));
let tint = ((games === EqnLeagueVisual_goal()) ? SeqColor_good() : ((games > EqnLeagueVisual_goal()) ? SeqColor_bad() : SeqColor_point()));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Tabelle mit ") + rt.int(n) + (" Zeilen und ") + rt.int(n) + (" Spalten, ohne Diagonale ") + rt.int(games) + (" Spiele")), ("" + ("Table with ") + rt.int(n) + (" rows and ") + rt.int(n) + (" columns, ") + rt.int(games) + (" games without the diagonal"))), ((context, size) => {
let side = (size.height - 40);
let cell = (side / 13);
let left = (((size.width - (cell * n)) / 2) + 24);
let top = (28 + ((side - (cell * n)) / 2));
$L1: for (const row of rt.iter(new rt.Range(0, n, false))) {

$L2: for (const column of rt.iter(new rt.Range(0, n, false))) {

let rect = rt.rect(((left + (cell * column)) + 1), ((top + (cell * row)) + 1), (cell - 2), (cell - 2));
let color = ((row === column) ? rt.alpha(rt.color.tertiary, 0.35) : rt.alpha(tint, 0.85));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, 3), color);
}
}
Ctx_seqLabel(context, rt.text("zu Gast", "away"), rt.point(((size.width / 2) + 24), (top - 11)), undefined, undefined, 12, true);
Ctx_seqLabel(context, rt.text("zu Hause", "at home"), rt.point((left - 8), (top + ((cell * n) / 2))), rt.unit.trailing, undefined, 12, true);
}));
let $__builder1 = EqnRow(rt.text("Spiele", "Games"), ("" + rt.int(n) + (" · ") + rt.int((n - 1)) + (" = ") + rt.int(games)), tint);
let $__builder2 = SeqSlider(rt.text("Mannschaften", "Teams"), ("" + rt.int(n)), rt.binding(self, "teams"), new rt.Range(2, 13, true));
let $__builder3;
if ((games === EqnLeagueVisual_goal())) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("Genau 90. Jede der 10 Mannschaften hat 9 Heimspiele.", "Exactly 90. Each of the 10 teams has 9 home games."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((games > EqnLeagueVisual_goal())) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + rt.int((games - EqnLeagueVisual_goal())) + (" Spiele zu viel. So oft ist der Platz nicht frei.")), ("" + rt.int((games - EqnLeagueVisual_goal())) + (" games too many. The pitch is not free that often."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Es bleiben noch ") + rt.int((EqnLeagueVisual_goal() - games)) + (" Termine frei. Passen mehr Mannschaften hinein?")), ("" + rt.int((EqnLeagueVisual_goal() - games)) + (" slots are still free. Is there room for more teams?"))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", (games === EqnLeagueVisual_goal()), ((_u, now) => now));
return $__builder0$2;
}
export const EqnScaleVisual = rt.struct("EqnScaleVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "side", w: 'State', d: () => 0 }, { n: "load", w: 'State', d: () => EqnScaleVisual_Load(3, 2, 0, 14) }], { body: (self) => EqnScaleVisual_body(self) });
export const EqnScaleVisual_Load = rt.struct("EqnScaleVisual_Load", 'plain', [{ n: "leftBoxes" }, { n: "leftUnits" }, { n: "rightBoxes" }, { n: "rightUnits" }]);
export function EqnScaleVisual_Load_tilt(self) {
return ((((4 * self.leftBoxes) + self.leftUnits) - (4 * self.rightBoxes)) - self.rightUnits);
}
export const EqnScaleVisual_starts = rt.lazy(() => [EqnScaleVisual_Load(3, 2, 0, 14), EqnScaleVisual_Load(5, 1, 2, 13)]);
export function EqnScaleVisual_term(self, boxes, units) {
let x = ((boxes === 0) ? "" : ((boxes === 1) ? "x" : ("" + rt.int(boxes) + "x")));
if ((x === "")) {
return ("" + rt.int(units));
}
return ((units === 0) ? x : (x + ("" + (" + ") + rt.int(units))));
}
export function EqnScaleVisual_reset(self, index) {
self.choice = index;
self.side = 0;
self.load = rt.seq.at(EqnScaleVisual_starts(), Math.min(Math.max(index, 0), (rt.seq.count(EqnScaleVisual_starts()) - 1)));
}
export function EqnScaleVisual_body(self) {
let now = self.load;
let both = (self.side === 0);
let level = (EqnScaleVisual_Load_tilt(now) === 0);
let solved = (((level && (now.leftBoxes === 1)) && (now.leftUnits === 0)) && (now.rightBoxes === 0));
let canUnit = ((now.leftUnits > 0) && ((!both) || (now.rightUnits > 0)));
let canBox = ((now.leftBoxes > 1) && ((!both) || (now.rightBoxes > 0)));
let leftThirds = ((((now.leftBoxes % 3) === 0) && ((now.leftUnits % 3) === 0)) && (now.leftBoxes > 0));
let rightThirds = (((now.rightBoxes % 3) === 0) && ((now.rightUnits % 3) === 0));
let canThird = (leftThirds && ((!both) || rightThirds));
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(3x+2=14\\)", "\\(5x+1=2x+13\\)"], ({ get: (() => self.choice), set: (($0) => EqnScaleVisual_reset(self, $0)) }));
let $__builder1 = SeqPlot(210, rt.text(("" + ("Waage, links ") + EqnScaleVisual_term(self, now.leftBoxes, now.leftUnits) + (", rechts ") + EqnScaleVisual_term(self, now.rightBoxes, now.rightUnits)), ("" + ("Scale, left ") + EqnScaleVisual_term(self, now.leftBoxes, now.leftUnits) + (", right ") + EqnScaleVisual_term(self, now.rightBoxes, now.rightUnits))), ((context, size) => EqnScaleVisual_draw(now, context, size)));
let $__builder2 = rt.v.flex(rt.v.color(rt.v.font(rt.v.text(((EqnScaleVisual_term(self, now.leftBoxes, now.leftUnits) + (level ? "  =  " : "  ≠  ")) + EqnScaleVisual_term(self, now.rightBoxes, now.rightUnits))), rt.appFont(24, "display")), (level ? rt.color.ink : SeqColor_bad())), undefined, undefined, Infinity);
let $__builder3 = SeqChips([rt.text("auf beiden Seiten", "on both sides"), rt.text("nur links", "only left")], rt.binding(self, "side"));
let $__builder4 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = SeqButton("− 1", undefined, canUnit, (() => {
if (!((self.load.leftUnits > 0) && ((!both) || (self.load.rightUnits > 0)))) {
return;
}
(self.load = rt.w(self.load, "leftUnits", (self.load.leftUnits - 1)));
if (both) {
(self.load = rt.w(self.load, "rightUnits", (self.load.rightUnits - 1)));
}
}));
let $__builder1$2 = SeqButton("− x", undefined, canBox, (() => {
if (!((self.load.leftBoxes > 1) && ((!both) || (self.load.rightBoxes > 0)))) {
return;
}
(self.load = rt.w(self.load, "leftBoxes", (self.load.leftBoxes - 1)));
if (both) {
(self.load = rt.w(self.load, "rightBoxes", (self.load.rightBoxes - 1)));
}
}));
let $__builder2$2 = SeqButton(": 3", undefined, canThird, (() => {
if (!((self.load.leftBoxes > 0) && ((self.load.leftBoxes % 3) === 0) && ((self.load.leftUnits % 3) === 0) && ((!both) || (((self.load.rightBoxes % 3) === 0) && ((self.load.rightUnits % 3) === 0))))) {
return;
}
(self.load = rt.w(self.load, "leftBoxes", Math.trunc(self.load.leftBoxes / 3)));
(self.load = rt.w(self.load, "leftUnits", Math.trunc(self.load.leftUnits / 3)));
if (both) {
(self.load = rt.w(self.load, "rightBoxes", Math.trunc(self.load.rightBoxes / 3)));
(self.load = rt.w(self.load, "rightUnits", Math.trunc(self.load.rightUnits / 3)));
}
}));
let $__builder3$2 = SeqResetButton((() => EqnScaleVisual_reset(self, self.choice)));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3$2);
}));
let $__builder5;
if (solved) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Eine Kiste steht allein, die Waage ist im Gleichgewicht. Also ist x = 4.", "One box stands alone and the scale is level. So x = 4."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((!level)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text("Die Waage ist gekippt. Ab hier rechnest du mit einer anderen Aufgabe. Geh zurück auf Anfang.", "The scale has tipped. From here on you are solving a different problem. Start over."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, (canThird ? rt.text("Jetzt zerfallen beide Seiten in drei gleiche Teile. Du darfst durch 3 teilen.", "Now both sides split into three equal parts. You may divide by 3.") : rt.text("Im Gleichgewicht. Was stört noch neben den Kisten? Nimm es weg.", "Level. What else is lying next to the boxes? Take it away.")));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", solved, ((_u, done) => done)), "light", now);
return $__builder0$3;
}
export function EqnScaleVisual_draw(load, context, size) {
let middle = rt.point((size.width / 2), 158);
let arm = (size.width / 4);
let drop = ((EqnScaleVisual_Load_tilt(load) === 0) ? 0 : ((EqnScaleVisual_Load_tilt(load) > 0) ? 12 : (-12)));
let leftPan = rt.point((middle.x - arm), ((middle.y - 14) + drop));
let rightPan = rt.point((middle.x + arm), ((middle.y - 14) - drop));
let foot = rt.paths.empty();
(foot = rt.paths.move(foot, middle));
(foot = rt.paths.line(foot, rt.point((middle.x - 18), (size.height - 12))));
(foot = rt.paths.line(foot, rt.point((middle.x + 18), (size.height - 12))));
(foot = rt.paths.close(foot));
rt.ctx.fill(context, foot, rt.alpha(rt.color.tertiary, 0.6));
let beam = ((EqnScaleVisual_Load_tilt(load) === 0) ? SeqColor_good() : SeqColor_bad());
Ctx_seqLine(context, rt.point(leftPan.x, (middle.y + drop)), rt.point(rightPan.x, (middle.y - drop)), beam, 5);
$L2: for (const $i1 of rt.iter([[leftPan, load.leftBoxes, load.leftUnits], [rightPan, load.rightBoxes, load.rightUnits]])) {
if (!(true)) continue; let pan = $i1[0]; let boxes = $i1[1]; let units = $i1[2];
Ctx_seqLine(context, rt.point(pan.x, pan.y), rt.point(pan.x, (pan.y + 14)), beam, 4);
Ctx_seqLine(context, rt.point((pan.x - 67), pan.y), rt.point((pan.x + 67), pan.y), rt.color.secondary, 4);
let floor = (pan.y - 3);
if ((boxes > 0)) {
let width = 26;
let start = (pan.x - ((width * boxes) / 2));
$L3: for (const k of rt.iter(new rt.Range(0, boxes, false))) {

let rect = rt.rect(((start + (width * k)) + 1), (floor - 25), (width - 2), 24);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, 5), SeqColor_point());
Ctx_seqLabel(context, "x", rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, rt.color.white, 14, true);
}
(floor = (floor - 27));
}
let rest = units;
$L4: while ((rest > 0)) {

let row = Math.min(rest, 7);
let width$2 = 19;
let start$2 = (pan.x - ((width$2 * row) / 2));
$L5: for (const k$2 of rt.iter(new rt.Range(0, row, false))) {

let center = rt.point((start$2 + (width$2 * (k$2 + 0.5))), (floor - 9.5));
Ctx_seqDot(context, center, SeqColor_marker(), 8.5);
Ctx_seqLabel(context, "1", center, undefined, rt.color.navy, 11, true);
}
(floor = (floor - 19));
(rest = (rest - row));
}
}
}
export const EqnLostVisual = rt.struct("EqnLostVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "position", w: 'State', d: () => (-2.0) }, { n: "seen", w: 'State', d: () => rt.set([(-2)]) }], { body: (self) => EqnLostVisual_body(self) });
export const EqnLostVisual_numbers = rt.lazy(() => [...rt.iter(new rt.Range((-2), 5, true))]);
export function EqnLostVisual_before(self, x) {
return ((x * x) === (3 * x));
}
export function EqnLostVisual_after(self, x, step) {
$W2: { const $s1 = step;
if (rt.eq(0, $s1)) {
return (((x * x) - (3 * x)) === 0);
break $W2; }
if (rt.eq(1, $s1)) {
return (x === 3);
break $W2; }
{
return true;
break $W2; }
}
}
export function EqnLostVisual_numbersAfter(self, x, step) {
$W2: { const $s1 = step;
if (rt.eq(0, $s1)) {
return [((x * x) - (3 * x)), 0];
break $W2; }
if (rt.eq(1, $s1)) {
return [x, 3];
break $W2; }
{
return [0, 0];
break $W2; }
}
}
export function EqnLostVisual_body(self) {
let x = Math.min(5, Math.max((-2), Math.trunc(rt.round(self.position))));
let step = Math.min(Math.max(self.choice, 0), 2);
let tested = rt.sets.union(self.seen, [x]);
let complete = (rt.seq.count(tested) === rt.seq.count(EqnLostVisual_numbers()));
let names = ["x² − 3x = 0", "x = 3", "0 = 0"];
let pair = EqnLostVisual_numbersAfter(self, x, step);
let wasTrue = EqnLostVisual_before(self, x); let isTrue = EqnLostVisual_after(self, x, step);
let $__builder0$2 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips(["\\(-3x\\)", "\\(:x\\)", "\\(\\cdot\\, 0\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(196, rt.text("Zwei Zahlenstrahle mit den Lösungen vor und nach der Umformung", "Two number lines with the solutions before and after the step"), ((context, size) => {
$L2: for (const $i1 of rt.iter(rt.seq.enumerated([rt.text("vorher:  x² = 3x", "before:  x² = 3x"), (rt.text("nachher:  ", "after:  ") + rt.seq.at(names, step))]))) {
if (!(true)) continue; let index = $i1[0]; let title = $i1[1];
let axis = EqnAxis(new rt.Range((-2), 5, true), size.width, ((index === 0) ? 56 : 150));
Ctx_seqLabel(context, title, rt.point(14, (axis.y - 36)), rt.unit.leading, rt.color.ink, 14, true);
EqnAxis_draw(axis, context, EqnLostVisual_numbers());
$L3: for (const number of rt.iter(rt.seq.sorted(tested))) {

let first = EqnLostVisual_before(self, number); let second = EqnLostVisual_after(self, number, step);
let here = ((index === 0) ? first : second);
let point = EqnAxis_point(axis, number);
if (here) {
Ctx_seqDot(context, point, (((index === 1) && (!first)) ? SeqColor_bad() : SeqColor_good()), 7);
} else if (((index === 1) && first)) {
let hole = rt.rect((point.x - 8), (point.y - 8), 16, 16);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), hole), SeqColor_bad(), rt.strokeStyle(3, undefined, undefined, undefined, [4, 3]));
} else {
Ctx_seqDot(context, point, rt.color.tertiary, 3.5);
}
}
let mark = EqnAxis_point(axis, x);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((mark.x - 12), (mark.y - 12), 24, 24)), SeqColor_marker(), 3);
}
}));
let $__builder2 = EqnRow(rt.text("vorher", "before"), ("" + rt.seqNumber((x * x), 0) + (" ") + (wasTrue ? "=" : "≠") + (" ") + rt.seqNumber((3 * x), 0)), (wasTrue ? SeqColor_good() : rt.color.secondary));
let $__builder3 = EqnRow(rt.text("nachher", "after"), ("" + rt.seqNumber(pair[0], 0) + (" ") + (isTrue ? "=" : "≠") + (" ") + rt.seqNumber(pair[1], 0)), (!rt.eq(wasTrue, isTrue) ? SeqColor_bad() : (isTrue ? SeqColor_good() : rt.color.secondary)));
let $__builder4 = SeqSlider(rt.text("Zahl testen", "Test a number"), ("x = " + rt.seqNumber(x, 0)), rt.binding(self, "position"), new rt.Range((-2), 5, true));
let $__builder5;
if ((!complete)) {
let $__builder6 = SeqStatus(((wasTrue === isTrue) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad), ((wasTrue && (!isTrue)) ? rt.text(("" + rt.int(x) + (" löst die alte Gleichung, aber nicht die neue. Diese Lösung ist verloren.")), ("" + rt.int(x) + (" solves the old equation but not the new one. This solution is lost."))) : ((isTrue && (!wasTrue)) ? rt.text("Diese Zahl löst nur die neue Gleichung. Vorher war sie keine Lösung.", "This number only solves the new equation. It was not a solution before.") : rt.text("Teste alle Zahlen von −2 bis 5. Grün heißt Lösung.", "Test all numbers from −2 to 5. Green means solution."))));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let $__builder8;
$W5: { const $s4 = step;
if (rt.eq(0, $s4)) {
let $__builder9 = SeqStatus(SeqStatus_Mood.good, rt.text("Vorher und nachher 0 und 3. Dieser Schritt ist erlaubt.", "0 and 3, before and after. This step is allowed."));
let $__builder10 = $__builder9;
$__builder8 = rt.v.either(0, rt.v.either(0, $__builder10));
break $W5; }
if (rt.eq(1, $s4)) {
let $__builder11 = SeqStatus(SeqStatus_Mood.bad, rt.text("Die Lösung 0 ist weg. Bei x = 0 hättest du durch 0 geteilt.", "The solution 0 is gone. For x = 0 you would have divided by 0."));
let $__builder12 = $__builder11;
$__builder8 = rt.v.either(0, rt.v.either(1, $__builder12));
break $W5; }
{
let $__builder13 = SeqStatus(SeqStatus_Mood.bad, rt.text("0 = 0 stimmt immer. Die Gleichung hat alles vergessen, jede Zahl löst sie.", "0 = 0 is always true. The equation has forgotten everything, every number solves it."));
let $__builder14 = $__builder13;
$__builder8 = rt.v.either(1, $__builder14);
break $W5; }
}
let $__builder15 = $__builder8;
$__builder5 = rt.v.either(1, $__builder15);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), x, undefined, ((_u, now) => {
(($t6) => (self.seen = $t6[0], $t6[1]))(rt.sets.insert(self.seen, now));
})), "selection", x);
return $__builder0$2;
}
export const EqnCornerVisual = rt.struct("EqnCornerVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "corner", w: 'State', d: () => 0.0 }], { body: (self) => EqnCornerVisual_body(self) });
export const EqnCornerVisual_Item = rt.struct("EqnCornerVisual_Item", 'plain', [{ n: "half" }, { n: "right" }, { n: "x" }]);
export const EqnCornerVisual_items = rt.lazy(() => [EqnCornerVisual_Item(3, 16, 2), EqnCornerVisual_Item(2, 21, 3), EqnCornerVisual_Item(5, 24, 2)]);
export function EqnCornerVisual_body(self) {
let item = rt.seq.at(EqnCornerVisual_items(), Math.min(Math.max(self.choice, 0), (rt.seq.count(EqnCornerVisual_items()) - 1)));
let area = Math.min(30, Math.max(0, Math.trunc(rt.round(self.corner))));
let need = (item.half * item.half);
let fits = (area === need);
let total = (item.right + area);
let tint = (fits ? SeqColor_good() : ((area > need) ? SeqColor_bad() : SeqColor_marker()));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(EqnCornerVisual_items(), (($0) => ("" + ("\\(x^2+") + rt.int((2 * $0.half)) + ("x=") + rt.int($0.right) + ("\\)")))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.corner = 0;
}) }));
let $__builder1 = SeqPlot(236, rt.text(("" + ("Quadrat x mal x mit zwei Streifen und einer Ecke der Fläche ") + rt.int(area)), ("" + ("Square x by x with two strips and a corner of area ") + rt.int(area))), ((context, size) => {
let side = (item.x + item.half);
let unit = (176 / side);
let origin = rt.point(((size.width - 176) / 2), 32);
let inner = (unit * item.x);
let strip = (unit * item.half);
let square = rt.rect(origin.x, origin.y, inner, inner);
let rightStrip = rt.rect(((r) => r.x + r.width)(square), origin.y, strip, inner);
let lowerStrip = rt.rect(origin.x, ((r) => r.y + r.height)(square), inner, strip);
let hole = rt.rect(((r) => r.x + r.width)(square), ((r) => r.y + r.height)(square), strip, strip);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rects.inset(square, 1, 1)), SeqColor_point());
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rects.inset(rightStrip, 1, 1)), rt.alpha(SeqColor_point(), 0.45));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rects.inset(lowerStrip, 1, 1)), rt.alpha(SeqColor_point(), 0.45));
let edge = (unit * Math.sqrt(area));
if ((area > 0)) {
let piece = rt.rect(((r) => r.x + r.width)(square), ((r) => r.y + r.height)(square), edge, edge);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rects.inset(piece, 1, 1)), rt.alpha(tint, 0.85));
}
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), hole), rt.color.secondary, rt.strokeStyle(1.5, undefined, undefined, undefined, [5, 4]));
Ctx_seqLabel(context, "x²", rt.point(((r) => r.x + r.width / 2)(square), ((r) => r.y + r.height / 2)(square)), undefined, rt.color.white, 17, true);
Ctx_seqLabel(context, ("" + rt.int(item.half) + "x"), rt.point(((r) => r.x + r.width / 2)(rightStrip), ((r) => r.y + r.height / 2)(rightStrip)), undefined, rt.color.ink, 15, true);
Ctx_seqLabel(context, ("" + rt.int(item.half) + "x"), rt.point(((r) => r.x + r.width / 2)(lowerStrip), ((r) => r.y + r.height / 2)(lowerStrip)), undefined, rt.color.ink, 15, true);
Ctx_seqLabel(context, "x", rt.point(((r) => r.x + r.width / 2)(square), (origin.y - 12)), undefined, undefined, 14, true);
Ctx_seqLabel(context, ("" + rt.int(item.half)), rt.point(((r) => r.x + r.width / 2)(rightStrip), (origin.y - 12)), undefined, undefined, 14, true);
Ctx_seqLabel(context, "x", rt.point((origin.x - 12), ((r) => r.y + r.height / 2)(square)), undefined, undefined, 14, true);
Ctx_seqLabel(context, ("" + rt.int(item.half)), rt.point((origin.x - 12), ((r) => r.y + r.height / 2)(lowerStrip)), undefined, undefined, 14, true);
}));
let $__builder2 = EqnRow(rt.text("Gleichung", "Equation"), ("" + ("x² + ") + rt.int((2 * item.half)) + ("x + ") + rt.int(area) + (" = ") + rt.int(total)));
let $__builder3 = null;
if (fits) {
let $__builder4 = EqnRow(rt.text("als Quadrat", "as a square"), ("" + "(x + " + rt.int(item.half) + (")² = ") + rt.int(total)), SeqColor_good());
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
let $__builder6 = SeqSlider(rt.text("Fläche der Ecke", "Area of the corner"), ("" + rt.int(area)), rt.binding(self, "corner"), new rt.Range(0, 30, true));
let $__builder7;
if (fits) {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Passt. Ein ganzes Quadrat mit der Seite x + ") + rt.int(item.half) + (", und das x steht nur noch einmal da.")), ("" + ("It fits. A full square with side x + ") + rt.int(item.half) + (", and x appears only once."))));
let $__builder9 = $__builder8;
$__builder7 = rt.v.either(0, rt.v.either(0, $__builder9));
} else if ((area > need)) {
let $__builder10 = SeqStatus(SeqStatus_Mood.bad, rt.text("Die Ecke ragt heraus. So entsteht kein Quadrat.", "The corner sticks out. This is not a square."));
let $__builder11 = $__builder10;
$__builder7 = rt.v.either(0, rt.v.either(1, $__builder11));
} else {
let $__builder12 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Es fehlt noch ein Stück. Was du ergänzt, kommt auch rechts dazu.", "A piece is still missing. Whatever you add is also added on the right."));
let $__builder13 = $__builder12;
$__builder7 = rt.v.either(1, $__builder13);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder6, $__builder7);
})), "success", fits, ((_u, now) => now));
return $__builder0$2;
}
export const EqnDiscVisual = rt.struct("EqnDiscVisual", 'view', [{ n: "q", w: 'State', d: () => 5.0 }], { body: (self) => EqnDiscVisual_body(self) });
export function EqnDiscVisual_body(self) {
let value = Math.min(12, Math.max((-7), Math.trunc(rt.round(self.q))));
let disc = (9 - value);
let root = Math.sqrt(Math.max(0, disc));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(130, ((disc < 0) ? rt.text("Zahlenstrahl ohne Lösung", "Number line without a solution") : rt.text(("" + ("Zahlenstrahl mit den Lösungen ") + rt.seqNumber((3 - root)) + (" und ") + rt.seqNumber((3 + root))), ("" + ("Number line with the solutions ") + rt.seqNumber((3 - root)) + (" and ") + rt.seqNumber((3 + root))))), ((context, size) => {
let axis = EqnAxis(new rt.Range((-2), 8, true), size.width, 84);
EqnAxis_draw(axis, context, [...rt.iter(new rt.Range((-2), 8, true))]);
let middle = EqnAxis_point(axis, 3);
Ctx_seqLine(context, rt.point(middle.x, 30), rt.point(middle.x, 84), rt.color.secondary, 1.5, true);
Ctx_seqLabel(context, rt.text("Mitte 3", "centre 3"), rt.point(middle.x, 18), undefined, undefined, 12, true);
if ((disc > 0)) {
$L1: for (const sign of rt.iter([(-1.0), 1.0])) {

let end = EqnAxis_point(axis, (3 + (sign * root)));
Ctx_seqLine(context, rt.point(middle.x, 58), rt.point(end.x, 58), SeqColor_marker(), 4);
Ctx_seqLabel(context, ("" + ("√") + rt.int(disc)), rt.point(((middle.x + end.x) / 2), 44), undefined, rt.color.ink, 13, true);
Ctx_seqLine(context, rt.point(end.x, 58), end, SeqColor_good(), 1.5, true);
Ctx_seqDot(context, end, SeqColor_good(), 7);
}
} else if ((disc === 0)) {
Ctx_seqDot(context, middle, SeqColor_good(), 7, true);
}
}));
let $__builder1 = EqnRow(rt.text("Gleichung", "Equation"), ((value === 0) ? "x² − 6x = 0" : ("" + ("x² − 6x ") + eqnSigned(value) + (" = 0"))));
let $__builder2 = EqnRow(rt.text("umgeformt", "rewritten"), ("" + "(x − 3)² = " + rt.seqNumber(disc, 0)), ((disc < 0) ? SeqColor_bad() : rt.color.ink));
let $__builder3 = SeqSlider("q", rt.seqNumber(value, 0), rt.binding(self, "q"), new rt.Range((-7), 12, true));
let $__builder4;
if ((disc > 0)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Zwei Lösungen: 3 − √") + rt.int(disc) + (" ") + (EqnDiscVisual_isSquare(self, disc) ? "=" : "≈") + (" ") + rt.seqNumber((3 - root)) + (" und 3 + √") + rt.int(disc) + (" ") + (EqnDiscVisual_isSquare(self, disc) ? "=" : "≈") + (" ") + rt.seqNumber((3 + root)) + "."), ("" + ("Two solutions: 3 − √") + rt.int(disc) + (" ") + (EqnDiscVisual_isSquare(self, disc) ? "=" : "≈") + (" ") + rt.seqNumber((3 - root)) + (" and 3 + √") + rt.int(disc) + (" ") + (EqnDiscVisual_isSquare(self, disc) ? "=" : "≈") + (" ") + rt.seqNumber((3 + root)) + ".")));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((disc === 0)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, rt.text("Die beiden Lösungen sind zusammengestoßen. Es bleibt eine: x = 3.", "The two solutions have collided. One is left: x = 3."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Ein Quadrat müsste ") + rt.seqNumber(disc, 0) + (" sein. Das schafft keine reelle Zahl, es gibt keine Lösung.")), ("" + ("A square would have to be ") + rt.seqNumber(disc, 0) + (". No real number can do that, so there is no solution."))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", (disc === 0), ((_u, now) => now));
return $__builder0$2;
}
export function EqnDiscVisual_isSquare(self, n) {
return rt.seq.contains([1, 4, 9, 16], n);
}
export const EqnMirrorVisual = rt.struct("EqnMirrorVisual", 'view', [{ n: "position", w: 'State', d: () => (-3.0) }], { body: (self) => EqnMirrorVisual_body(self) });
export function EqnMirrorVisual_body(self) {
let x = Math.min(9, Math.max((-3), Math.trunc(rt.round(self.position))));
let root = Math.sqrt((x + 3));
let right = (x - 3);
let square = (right * right);
let same = (x === 6);
let fake = (x === 1);
let before = (same ? SeqColor_good() : rt.color.secondary);
let after = (same ? SeqColor_good() : (fake ? SeqColor_bad() : rt.color.secondary));
let rootText = (rt.seq.contains([(-3), (-2), 1, 6], x) ? ("" + rt.int(Math.trunc(root))) : ("≈ " + rt.seqNumber(root, 2)));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 16, (() => {
let $__builder0 = EqnMirrorVisual_legend(self, SeqColor_point(), rt.text("linke Seite", "left side"));
let $__builder1 = EqnMirrorVisual_legend(self, SeqColor_marker(), rt.text("rechte Seite", "right side"));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqPlot(196, rt.text(("" + ("Werte beider Seiten vor und nach dem Quadrieren für x gleich ") + rt.int(x)), ("" + ("Values of both sides before and after squaring for x equal to ") + rt.int(x))), ((context, size) => {
let upper = EqnAxis(new rt.Range((-6), 6, true), size.width, 58);
let lower = EqnAxis(new rt.Range(0, 36, true), size.width, 152);
Ctx_seqLabel(context, rt.text("vorher:  √(x + 3)  und  x − 3", "before:  √(x + 3)  and  x − 3"), rt.point(14, 18), rt.unit.leading, rt.color.ink, 14, true);
Ctx_seqLabel(context, rt.text("nachher:  x + 3  und  (x − 3)²", "after:  x + 3  and  (x − 3)²"), rt.point(14, 112), rt.unit.leading, rt.color.ink, 14, true);
EqnAxis_draw(upper, context, [(-6), (-4), (-2), 0, 2, 4, 6]);
EqnAxis_draw(lower, context, [0, 4, 9, 16, 25, 36]);
$L2: for (const $i1 of rt.iter([[upper, root, right], [lower, (x + 3), square]])) {
if (!(true)) continue; let axis = $i1[0]; let blue = $i1[1]; let yellow = $i1[2];
let a = EqnAxis_point(axis, yellow); let b = EqnAxis_point(axis, blue);
Ctx_seqDot(context, a, SeqColor_marker(), 10);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((a.x - 10), (a.y - 10), 20, 20)), rt.alpha(rt.color.navy, 0.45), 1);
Ctx_seqDot(context, b, SeqColor_point(), 5.5);
}
}));
let $__builder2 = EqnRow(rt.text("vorher", "before"), ((rootText + (same ? "  =  " : "  ≠  ")) + rt.seqNumber(right, 0)), before);
let $__builder3 = EqnRow(rt.text("nachher", "after"), ((("" + rt.int((x + 3))) + ((same || fake) ? "  =  " : "  ≠  ")) + ("" + rt.int(square))), after);
let $__builder4 = SeqSlider("x", rt.seqNumber(x, 0), rt.binding(self, "position"), new rt.Range((-3), 9, true));
let $__builder5;
if (same) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Beide Seiten sind 3, vorher schon. x = 6 ist eine echte Lösung.", "Both sides are 3, already before squaring. x = 6 is a true solution."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if (fake) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text("Vorher 2 und −2, das ist nicht gleich. Nachher zweimal 4. Das Quadrieren hat das Minus verschluckt.", "Before: 2 and −2, not equal. After: 4 twice. Squaring has swallowed the minus sign."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Vorher verschieden, nachher verschieden. Suche ein x, bei dem sich die Punkte treffen.", "Different before, different after. Look for an x where the points meet."));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", x);
return $__builder0$3;
}
export function EqnMirrorVisual_legend(self, color, text) {
return rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), color), 11, 11);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
}));
}
