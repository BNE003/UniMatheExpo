// Erzeugt mit `npm run port-visuals` aus LessonLuDecompositionVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function luInt(n) {
return ((n < 0) ? ("" + ("−") + rt.int((-n))) : ("" + rt.int(n)));
}
export const luRoman = rt.lazy(() => ["I", "II", "III"]);
export const LuParenthesis = rt.struct("LuParenthesis", 'shape', [{ n: "opening" }], { path: (self, rect) => LuParenthesis_path(self, rect) });
export function LuParenthesis_path(self, rect) {
let outer = (self.opening ? rect.x : ((r) => r.x + r.width)(rect));
let inner = (self.opening ? ((r) => r.x + r.width)(rect) : rect.x);
let bend = Math.min((rect.height * 0.3), 16);
let path = rt.paths.empty();
(path = rt.paths.move(path, rt.point(inner, rect.y)));
(path = rt.paths.quad(path, rt.point(outer, (rect.y + bend)), rt.point(outer, (rect.y + (bend * 0.35)))));
(path = rt.paths.line(path, rt.point(outer, (((r) => r.y + r.height)(rect) - bend))));
(path = rt.paths.quad(path, rt.point(inner, ((r) => r.y + r.height)(rect)), rt.point(outer, (((r) => r.y + r.height)(rect) - (bend * 0.35)))));
return path;
}
export const LuMatrix = rt.struct("LuMatrix", 'view', [{ n: "rows" }, { n: "cell", d: () => 28 }, { n: "size", d: () => 18 }, { n: "color", d: () => ((_u, _u$2) => rt.color.ink) }, { n: "mark", d: () => ((_u$3, _u$4) => null) }], { body: (self) => LuMatrix_body(self) });
export function LuMatrix_body(self) {
let $__builder0$7 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.fixed(rt.v.hstack(undefined, 3, (() => {
let $__builder0 = rt.v.frame(rt.v.stroke(LuParenthesis(true), rt.color.ink, 1.6), 5);
let $__builder1$2 = rt.v.vstack(undefined, 4, (() => {
let $__builder0$6 = rt.v.each(rt.seq.indices(self.rows), (($k1) => $k1), ((r) => {
let $__builder0$5 = rt.v.hstack(undefined, 4, (() => {
let $__builder0$4 = rt.v.each(rt.seq.indices(rt.seq.at(self.rows, r)), (($k2) => $k2), ((c) => {
let $__builder0$3 = rt.v.overlayOf(rt.v.frame(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.at(rt.seq.at(self.rows, r), c)), rt.appFont(self.size, "bold"))), self.color(r, c)), 1), 0.6), self.cell, (self.size + 10)), undefined, (() => {
let $__builder0$2 = null;
{ let $c3, tint; if (($c3 = self.mark(r, c), true) && $c3 != null && (tint = $c3, true)) {
let $__builder1 = rt.v.stroke(rt.v.rounded(7), tint, 2);
let $__builder2 = $__builder1;
$__builder0$2 = rt.v.maybe($__builder2);
} else {
$__builder0$2 = rt.v.maybe(null);
} }
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
}));
return $__builder0$5;
}));
return $__builder0$6;
}));
let $__builder2$2 = rt.v.frame(rt.v.stroke(LuParenthesis(false), rt.color.ink, 1.6), 5);
return rt.v.block($__builder0, $__builder1$2, $__builder2$2);
}))), "ignore"), rt.seq.joined(rt.seq.map(self.rows, (($0) => rt.seq.joined($0, ", "))), "; "));
return $__builder0$7;
}
export const LuPanel = rt.struct("LuPanel", 'view', [{ n: "content" }], { body: (self) => LuPanel_body(self) });
export function LuPanel_body(self) {
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(undefined, 10, (() => {
let $__builder0 = self.content;
return $__builder0;
})), 12), undefined, undefined, Infinity), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
return $__builder0$2;
}
export const LuSign = rt.struct("LuSign", 'view', [{ n: "text" }], { body: (self) => LuSign_body(self) });
export function LuSign_body(self) {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.text), rt.appFont(18, "bold")), rt.color.secondary);
return $__builder0;
}
export const LuLegend = rt.struct("LuLegend", 'view', [{ n: "color" }, { n: "text" }], { body: (self) => LuLegend_body(self) });
export function LuLegend_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack(undefined, 7, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.rounded(3), self.color), 13, 13);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.text), rt.appFont(14, "semibold"))), rt.color.ink), 1), 0.75);
return rt.v.block($__builder0, $__builder1);
})), "combine");
return $__builder0$2;
}
export const LuPuddingVisual = rt.struct("LuPuddingVisual", 'view', [{ n: "place", w: 'State', d: () => 1 }, { n: "force", w: 'State', d: () => 6.0 }, { n: "seen", w: 'State', d: () => rt.set([]) }], { body: (self) => LuPuddingVisual_body(self) });
export const LuPuddingVisual_inverse = rt.lazy(() => [[21, 10, 4], [10, 20, 8], [4, 8, 16]]);
export function LuPuddingVisual_status(self) {
if ((self.force === 0)) {
return rt.text("Ohne Kraft gibt der Pudding nicht nach. Schiebe den Regler.", "Without force the pudding does not give. Move the slider.");
}
if ((rt.seq.count(self.seen) >= 6)) {
return rt.text(("" + ("Das waren schon ") + rt.int(rt.seq.count(self.seen)) + (" verschiedene Systeme. Geändert hat sich immer nur die gelbe Seite.")), ("" + ("That was already ") + rt.int(rt.seq.count(self.seen)) + (" different systems. Only the yellow side ever changed.")));
}
$W2: { const $s1 = self.place;
if (rt.eq(0, $s1)) {
return rt.text("Du drückst nur links, trotzdem sinken alle drei Punkte ein. Welche Zahlen haben sich im System geändert?", "You press only on the left, yet all three points sink. Which numbers changed in the system?");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Du drückst nur rechts, trotzdem sinken alle drei Punkte ein. Welche Zahlen haben sich im System geändert?", "You press only on the right, yet all three points sink. Which numbers changed in the system?");
break $W2; }
{
return rt.text("Drücke auch links und rechts, mal leicht und mal fest. Achte darauf, was im System gleich bleibt.", "Press on the left and right too, gently and firmly. Watch what stays the same in the system.");
break $W2; }
}
}
export function LuPuddingVisual_body(self) {
let place = Math.min(Math.max(self.place, 0), 2);
let force = self.force;
let depth = rt.seq.map(LuPuddingVisual_inverse(), (($0) => ((rt.seq.at($0, place) * force) / 64)));
let right = rt.seq.map(new rt.Range(0, 3, false), (($0$2) => (($0$2 === place) ? Math.trunc(force) : 0)));
let $__builder0$4 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(200, rt.text(("" + ("Pudding mit drei Punkten, eingesunken um ") + rt.seq.joined(rt.seq.map(depth, (($0$3) => rt.seqNumber($0$3, 2))), "; ")), ("" + ("Pudding with three points, sunk by ") + rt.seq.joined(rt.seq.map(depth, (($0$4) => rt.seqNumber($0$4, 2))), "; "))), ((context, size) => LuPuddingVisual_draw(self, context, size, place, force, depth)));
let $__builder1 = SeqChips([rt.text("links", "left"), rt.text("Mitte", "middle"), rt.text("rechts", "right")], rt.binding(self, "place"));
let $__builder2 = SeqSlider(rt.text("Kraft des Fingers", "Force of the finger"), rt.seqNumber(force, 0), rt.binding(self, "force"), new rt.Range(0, 12, true));
let $__builder3$2 = LuPanel((() => {
let $__builder0$3 = rt.v.hstack(undefined, 7, (() => {
let $__builder0$2 = LuMatrix([["4", "−2", "0"], ["−2", "5", "−2"], ["0", "−2", "5"]]);
let $__builder1$2 = LuMatrix([["x₁"], ["x₂"], ["x₃"]], 24, undefined, ((_u, _u$2) => rt.color.secondary));
let $__builder2$2 = LuSign("=");
let $__builder3 = rt.v.background(LuMatrix(rt.seq.map(right, (($0$5) => [luInt($0$5)]))), rt.v.fill(rt.v.rounded(10), rt.alpha(SeqColor_marker(), 0.4)));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3);
}));
return $__builder0$3;
}));
let $__builder4 = SeqStatus((((rt.seq.count(self.seen) >= 6) && (force > 0)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), LuPuddingVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4);
})), right, true, ((_u$3, now) => {
if (rt.seq.some(now, (($0$6) => ($0$6 !== 0)))) {
(($t1) => (self.seen = $t1[0], $t1[1]))(rt.sets.insert(self.seen, now));
}
})), "selection", right);
return $__builder0$4;
}
export function LuPuddingVisual_draw(self, context, size, place, force, depth) {
let scale = SeqScale(new rt.Range(0, 4, true), new rt.Range((-5.6), 3, true), size);
scale = rt.w(scale, "left", 12);
let edge = [SeqScale_point(scale, 0.35, (-rt.seq.at(depth, 0))), SeqScale_point(scale, 1, (-rt.seq.at(depth, 0))), SeqScale_point(scale, 2, (-rt.seq.at(depth, 1))), SeqScale_point(scale, 3, (-rt.seq.at(depth, 2))), SeqScale_point(scale, 3.65, (-rt.seq.at(depth, 2)))];
let top = rt.paths.empty();
(top = rt.paths.move(top, rt.seq.at(edge, 0)));
$L1: for (const k of rt.iter(new rt.Range(1, rt.seq.count(edge), false))) {

let middle = ((rt.seq.at(edge, (k - 1)).x + rt.seq.at(edge, k).x) / 2);
(top = rt.paths.curve(top, rt.seq.at(edge, k), rt.point(middle, rt.seq.at(edge, (k - 1)).y), rt.point(middle, rt.seq.at(edge, k).y)));
}
let pudding = top;
(pudding = rt.paths.line(pudding, SeqScale_point(scale, 3.8, (-5.2))));
(pudding = rt.paths.line(pudding, SeqScale_point(scale, 0.2, (-5.2))));
(pudding = rt.paths.close(pudding));
rt.ctx.fill(context, pudding, rt.alpha(SeqColor_point(), 0.22));
rt.ctx.stroke(context, top, SeqColor_point(), 3);
Ctx_seqLine(context, SeqScale_point(scale, 0.05, (-5.2)), SeqScale_point(scale, 3.95, (-5.2)), rt.color.secondary, 4);
Ctx_seqLine(context, SeqScale_point(scale, 0.2, 0), SeqScale_point(scale, 3.8, 0), rt.color.tertiary, 1.5, true);
$L2: for (const k$2 of rt.iter(new rt.Range(0, 3, false))) {

let point = SeqScale_point(scale, (k$2 + 1), (-rt.seq.at(depth, k$2)));
Ctx_seqDot(context, point, SeqColor_point(), 5);
Ctx_seqLabel(context, ((rt.seq.at(["x₁", "x₂", "x₃"], k$2) + " ≈ ") + rt.seqNumber(rt.seq.at(depth, k$2), 2)), rt.point(point.x, SeqScale_y_2(scale, (-4.65))), undefined, rt.color.ink, 13, true);
}
if (!((force > 0))) {
return;
}
let tip = rt.point(SeqScale_x_2(scale, (place + 1)), (SeqScale_y_2(scale, (-rt.seq.at(depth, place))) - 9));
let length = (12 + (force * 2.4));
Ctx_seqLine(context, rt.point(tip.x, (tip.y - length)), rt.point(tip.x, (tip.y - 7)), SeqColor_marker(), 7);
let head = rt.paths.empty();
(head = rt.paths.move(head, tip));
(head = rt.paths.line(head, rt.point((tip.x - 9), (tip.y - 11))));
(head = rt.paths.line(head, rt.point((tip.x + 9), (tip.y - 11))));
(head = rt.paths.close(head));
rt.ctx.fill(context, head, SeqColor_marker());
}
export const LuSolveVisual = rt.struct("LuSolveVisual", 'view', [{ n: "system", w: 'State', d: () => 0 }, { n: "solved", w: 'State', d: () => 0 }, { n: "wrong", w: 'State', d: () => null }], { body: (self) => LuSolveVisual_body(self) });
export const LuSolveVisual_texts = rt.lazy(() => [[["y₁ = 8", "y₁ = 8", "y₁ = 8"], ["−½ · y₁ + y₂ = 2", "−½ · 8 + y₂ = 2", "y₂ = 2 + 4 = 6"], ["−½ · y₂ + y₃ = 1", "−½ · 6 + y₃ = 1", "y₃ = 1 + 3 = 4"]], [["4 · x₁ − 2 · x₂ = 8", "4 · x₁ − 2 · 2 = 8", "x₁ = (8 + 4) : 4 = 3"], ["4 · x₂ − 2 · x₃ = 6", "4 · x₂ − 2 · 1 = 6", "x₂ = (6 + 2) : 4 = 2"], ["4 · x₃ = 4", "4 · x₃ = 4", "x₃ = 4 : 4 = 1"]]]);
export const LuSolveVisual_order = rt.lazy(() => [[0, 1, 2], [2, 1, 0]]);
export function LuSolveVisual_body(self) {
let system = Math.min(Math.max(self.system, 0), 1);
let solved = Math.min(Math.max(self.solved, 0), 3);
let choice = ({ get: (() => self.system), set: (($0) => {
self.solved = 0;
self.wrong = null;
self.system = $0;
}) });
let $__builder0$4 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(Ly = b\\)", "\\(Rx = y\\)"], choice);
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(((system === 0) ? rt.text("Rechte Seite b = (8, 2, 1)", "Right-hand side b = (8, 2, 1)") : rt.text("Rechte Seite y = (8, 6, 4), das Ergebnis von vorher", "Right-hand side y = (8, 6, 4), the previous result"))), rt.appFont(14, "semibold")), rt.color.secondary), false, true);
let $__builder2 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), (($0$2) => {
let $__builder0$2 = LuSolveVisual_row(self, system, $0$2, solved);
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder3 = null;
if ((solved > 0)) {
let $__builder4 = SeqButton(rt.text("Von vorn", "Start over"), "arrow.counterclockwise", undefined, (() => {
self.solved = 0;
self.wrong = null;
}));
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
let $__builder6 = SeqStatus(((solved === 3) ? SeqStatus_Mood.good : (!rt.eq(self.wrong, null) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), LuSolveVisual_status(self, system, solved));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder6);
})), "success", (solved === 3), ((_u, now) => now)), "light", solved);
return $__builder0$4;
}
export function LuSolveVisual_row(self, system, index, solved) {
let position = (rt.seq.firstIndex(rt.seq.at(LuSolveVisual_order(), system), index) ?? 0);
let done = (position < solved);
let ready = (position === solved);
let text = rt.seq.at(rt.seq.at(rt.seq.at(LuSolveVisual_texts(), system), index), (done ? 2 : (ready ? 1 : 0)));
let bad = (rt.eq(self.wrong, index) && (!done));
return rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => LuSolveVisual_tap(self, index)))), (() => {
let $__builder0$2 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.pad(rt.v.hstack(undefined, 10, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(luRoman(), index)), rt.appFont(14, "bold")), rt.color.secondary), 24, undefined, rt.al.leading);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(text), rt.appFont(18, "bold"))), rt.color.ink), 1), 0.7);
let $__builder2 = rt.v.spacer(4);
let $__builder3 = null;
if (done) {
let $__builder4 = rt.v.color(rt.v.icon("checkmark.circle.fill"), SeqColor_good());
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "horizontal", 12), undefined, undefined, Infinity, 48), rt.v.fill(rt.v.rounded(12), (done ? rt.alpha(SeqColor_good(), 0.14) : rt.color.headerTint))), rt.v.stroke(rt.v.rounded(12), (done ? SeqColor_good() : (bad ? SeqColor_bad() : rt.color.border)), ((bad || done) ? 2 : 1)));
return $__builder0$2;
})), (((rt.text("Zeile ", "Row ") + rt.seq.at(luRoman(), index)) + ": ") + text));
}
export function LuSolveVisual_tap(self, index) {
let $c1, position; if (!(rt.seq.contains(new rt.Range(0, 1, true), self.system) && (self.solved < 3) && ($c1 = rt.seq.firstIndex(rt.seq.at(LuSolveVisual_order(), self.system), index), true) && $c1 != null && (position = $c1, true) && (position >= self.solved))) {
return;
}
if ((position === self.solved)) {
(self.solved = (self.solved + 1));
self.wrong = null;
} else {
self.wrong = index;
}
}
export function LuSolveVisual_status(self, system, solved) {
if ((solved === 3)) {
return ((system === 0) ? rt.text("Fertig: y = (8, 6, 4), von oben nach unten. Wechsle jetzt zu Rx = y.", "Done: y = (8, 6, 4), from top to bottom. Now switch to Rx = y.") : rt.text("Fertig: x = (3, 2, 1), von unten nach oben. So tief sinkt der Pudding bei der Kraft (8, 2, 1) ein.", "Done: x = (3, 2, 1), from bottom to top. This is how far the pudding sinks under the force (8, 2, 1)."));
}
{ let $c1, wrong; if (($c1 = self.wrong, true) && $c1 != null && (wrong = $c1, true) && rt.seq.contains(new rt.Range(0, 3, false), wrong)) {
let names = ((system === 0) ? ["y₁", "y₁, y₂", "y₂, y₃"] : ["x₁, x₂", "x₂, x₃", "x₃"]);
return rt.text(("" + ("In Zeile ") + rt.seq.at(luRoman(), wrong) + (" sind noch zwei Unbekannte offen: ") + rt.seq.at(names, wrong) + (". Such eine Zeile mit nur einer.")), ("" + ("Row ") + rt.seq.at(luRoman(), wrong) + (" still has two open unknowns: ") + rt.seq.at(names, wrong) + (". Look for a row with only one.")));
} }
if ((solved === 0)) {
return rt.text("In welcher Zeile steht nur eine Unbekannte? Tippe sie an.", "Which row contains only one unknown? Tap it.");
}
return rt.text("Der Wert ist schon eingesetzt. Welche Zeile ist jetzt dran?", "The value has already been filled in. Which row is next?");
}
export const LuCountVisual = rt.struct("LuCountVisual", 'view', [{ n: "n", w: 'State', d: () => 3.0 }], { body: (self) => LuCountVisual_body(self) });
export function LuCountVisual_body(self) {
let n = Math.max(2, Math.trunc(self.n));
let total = ((n * n) * n);
let count = Math.trunc((total - n) / 3);
let share = ((100 * count) / total);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Stufenpyramide aus ") + rt.int(count) + (" Würfeln in einem Kasten mit Platz für ") + rt.int(total)), ("" + ("Step pyramid of ") + rt.int(count) + (" cubes in a box with room for ") + rt.int(total))), ((context, size) => LuCountVisual_draw(self, context, size, n)));
let $__builder1$2 = rt.v.hstack(undefined, 14, (() => {
let $__builder0$2 = LuLegend(SeqColor_point(), rt.text("neue Einträge", "new entries"));
let $__builder1 = LuLegend(SeqColor_marker(), rt.text("Faktoren", "factors"));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$3 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.text(("" + rt.int(count) + (" von ") + rt.int(total) + (" Würfeln")), ("" + rt.int(count) + (" of ") + rt.int(total) + (" cubes")))), rt.appFont(15, "semibold"))), rt.color.secondary);
let $__builder1$3 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((rt.seqNumber(share, 1, true) + " %")), rt.appFont(24, "display")), rt.color.ink);
return rt.v.block($__builder0$3, $__builder1$3, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Größe der Matrix", "Size of the matrix"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "n"), new rt.Range(2, 12, true));
let $__builder4 = SeqStatus(((n >= 10) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), LuCountVisual_status(self, n));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "selection", n);
return $__builder0$4;
}
export function LuCountVisual_status(self, n) {
if ((n === 2)) {
return rt.text("Bei n = 2 gibt es einen Schritt: einmal teilen, einmal malnehmen. Schiebe n nach oben.", "For n = 2 there is one step: one division, one multiplication. Increase n.");
}
if ((n < 10)) {
return rt.text(("" + ("Jede Stufe ist ein Schritt der Elimination. Die unterste ist der erste: ") + rt.int((n - 1)) + (" Faktoren und ") + rt.int(((n - 1) * (n - 1))) + (" neue Einträge.")), ("" + ("Each layer is one elimination step. The lowest is the first: ") + rt.int((n - 1)) + (" factors and ") + rt.int(((n - 1) * (n - 1))) + (" new entries.")));
}
return rt.text("Der Anteil nähert sich einem Drittel. Darum kostet die Elimination etwa ein Drittel von n³.", "The share approaches one third. That is why elimination costs about one third of n³.");
}
export function LuCountVisual_draw(self, context, size, n) {
let unit = ((size.height - 24) / (2 * n));
let center = (size.width / 2);
function at(x, y, z) {
let across = (((x - y) * 0.866) * unit);
let down = (((x + y) * 0.5) * unit);
return rt.point((center + across), ((12 + ((n - z) * unit)) + down));
}
function face(corners, color) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, corners));
(path = rt.paths.close(path));
rt.ctx.fill(context, path, rt.color.card);
rt.ctx.fill(context, path, color);
}
function line(a, b, color$2, width, dashed = false) {
Ctx_seqLine(context, a, b, color$2, width, dashed);
}
let frame = rt.alpha(rt.color.secondary, 0.55);
$L2: for (const $i1 of rt.iter([[at(0, 0, 0), at(n, 0, 0)], [at(0, 0, 0), at(0, n, 0)], [at(0, 0, 0), at(0, 0, n)], [at(n, 0, 0), at(n, n, 0)], [at(0, n, 0), at(n, n, 0)], [at(n, 0, 0), at(n, 0, n)], [at(0, n, 0), at(0, n, n)], [at(0, 0, n), at(n, 0, n)], [at(0, 0, n), at(0, n, n)]])) {
if (!(true)) continue; let a$2 = $i1[0]; let b$2 = $i1[1];
line(a$2, b$2, frame, 1.3);
}
let grid = rt.alpha(rt.color.card, 0.75);
$L3: for (const z$2 of rt.iter(new rt.Range(0, (n - 1), false))) {

let m = ((n - 1) - z$2);
face([at(0, 0, (z$2 + 1)), at(m, 0, (z$2 + 1)), at(m, m, (z$2 + 1)), at(0, m, (z$2 + 1))], rt.alpha(SeqColor_point(), 0.55));
face([at(0, m, (z$2 + 1)), at(m, m, (z$2 + 1)), at(m, (m + 1), (z$2 + 1)), at(0, (m + 1), (z$2 + 1))], rt.alpha(SeqColor_marker(), 0.75));
face([at(m, 0, z$2), at(m, m, z$2), at(m, m, (z$2 + 1)), at(m, 0, (z$2 + 1))], rt.alpha(SeqColor_point(), 0.95));
face([at(m, m, z$2), at(m, (m + 1), z$2), at(m, (m + 1), (z$2 + 1)), at(m, m, (z$2 + 1))], SeqColor_marker());
face([at(0, (m + 1), z$2), at(m, (m + 1), z$2), at(m, (m + 1), (z$2 + 1)), at(0, (m + 1), (z$2 + 1))], rt.alpha(SeqColor_marker(), 0.9));
$L4: for (const k of rt.iter(new rt.Range(0, m, true))) {

line(at(k, 0, (z$2 + 1)), at(k, (m + 1), (z$2 + 1)), grid, 0.8);
line(at(k, (m + 1), z$2), at(k, (m + 1), (z$2 + 1)), grid, 0.8);
}
$L5: for (const k$2 of rt.iter(new rt.Range(0, (m + 1), true))) {

line(at(0, k$2, (z$2 + 1)), at(m, k$2, (z$2 + 1)), grid, 0.8);
line(at(m, k$2, z$2), at(m, k$2, (z$2 + 1)), grid, 0.8);
}
}
$L7: for (const $i6 of rt.iter([[at(n, n, 0), at(n, n, n)], [at(n, 0, n), at(n, n, n)], [at(0, n, n), at(n, n, n)]])) {
if (!(true)) continue; let a$3 = $i6[0]; let b$3 = $i6[1];
line(a$3, b$3, frame, 1.3, true);
}
}
export const LuFactorVisual = rt.struct("LuFactorVisual", 'view', [{ n: "stage", w: 'State', d: () => 0 }, { n: "factor", w: 'State', d: () => 0.0 }], { body: (self) => LuFactorVisual_body(self) });
export const LuFactorVisual_start = rt.lazy(() => [[2, 1, 1], [4, 3, 3], [8, 7, 9]]);
export const LuFactorVisual_targets = rt.lazy(() => [[1, 0], [2, 0], [2, 1]]);
export const LuFactorVisual_factors = rt.lazy(() => [2, 4, 3]);
export function LuFactorVisual_state(stage, factor) {
let left = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]; let right = LuFactorVisual_start();
$L1: for (const k of rt.iter(new rt.Range(0, 3, false))) {
 if (!((k <= stage))) continue;
let f = ((k < stage) ? rt.seq.at(LuFactorVisual_factors(), k) : factor);
let t = rt.seq.at(LuFactorVisual_targets(), k);
left = rt.setAt(left, t[0], rt.setAt(rt.seq.at(left, t[0]), t[1], f));
right = rt.setAt(right, t[0], rt.seq.map(rt.seq.zip(rt.seq.at(right, t[0]), rt.seq.at(right, t[1])), (($0, $1) => ($0 - (f * $1)))));
}
return [left, right];
}
export function LuFactorVisual_body(self) {
let stage = Math.min(Math.max(self.stage, 0), 3);
let factor = Math.trunc(self.factor);
let now = LuFactorVisual_state(stage, factor);
let target = rt.seq.at(LuFactorVisual_targets(), Math.min(stage, 2));
let done = (stage === 3);
let zero = ((!done) && (rt.seq.at(rt.seq.at(now[1], target[0]), target[1]) === 0));
let product = rt.seq.map(now[0], ((row) => rt.seq.map(new rt.Range(0, 3, false), ((c) => (((rt.seq.at(row, 0) * rt.seq.at(rt.seq.at(now[1], 0), c)) + (rt.seq.at(row, 1) * rt.seq.at(rt.seq.at(now[1], 1), c))) + (rt.seq.at(row, 2) * rt.seq.at(rt.seq.at(now[1], 2), c)))))));
let $__builder0$9 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text((done ? rt.text("Fertig: links L, rechts R.", "Done: L on the left, R on the right.") : rt.text(("" + ("Schritt ") + rt.int((stage + 1)) + (" von 3: ") + rt.seq.at(luRoman(), target[0]) + (" − Faktor · ") + rt.seq.at(luRoman(), target[1])), ("" + ("Step ") + rt.int((stage + 1)) + (" of 3: ") + rt.seq.at(luRoman(), target[0]) + (" − factor · ") + rt.seq.at(luRoman(), target[1]))))), rt.appFont(16, "bold")), rt.color.ink);
let $__builder1$7 = LuPanel((() => {
let $__builder0$5 = rt.v.hstack(undefined, 14, (() => {
let $__builder0$3 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label("L"), rt.appFont(14, "bold")), rt.color.secondary);
let $__builder1 = LuMatrix(rt.seq.map(now[0], (($0) => rt.seq.map($0, luInt))), undefined, undefined, ((r, c$2) => ((r <= c$2) ? rt.color.tertiary : rt.color.ink)), ((r$2, c$3) => ((((!done) && (r$2 === target[0])) && (c$3 === target[1])) ? SeqColor_marker() : null)));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder1$3 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.color(rt.v.font(rt.v.text((done ? "R" : rt.text("wird zu R", "becomes R"))), rt.appFont(14, "bold")), rt.color.secondary);
let $__builder1$2 = LuMatrix(rt.seq.map(now[1], (($0$2) => rt.seq.map($0$2, luInt))), 32, undefined, ((r$3, c$4) => ((done && (r$3 > c$4)) ? rt.color.tertiary : rt.color.ink)), ((r$4, c$5) => ((((!done) && (r$4 === target[0])) && (c$5 === target[1])) ? (zero ? SeqColor_good() : SeqColor_bad()) : null)));
return rt.v.block($__builder0$4, $__builder1$2);
}));
return rt.v.block($__builder0$3, $__builder1$3);
}));
let fits = rt.eq(product, LuFactorVisual_start());
let $__builder1$6 = rt.v.a11yChildren(rt.v.vstack(undefined, 3, (() => {
let $__builder0$7 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$6 = rt.v.color(rt.v.font(rt.v.text(rt.text("Links mal rechts, Zeile für Zeile:", "Left times right, row by row:")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1$4 = rt.v.color(rt.v.font(rt.v.label((fits ? "= A" : "≠ A")), rt.appFont(14, "bold")), (fits ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0$6, $__builder1$4);
}));
let $__builder1$5 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.joined(rt.seq.map(product, (($0$3) => (("(" + rt.seq.joined(rt.seq.map($0$3, luInt), ", ")) + ")"))), "   ")), rt.appFont(15, "bold"))), rt.color.ink), 1), 0.7);
return rt.v.block($__builder0$7, $__builder1$5);
})), "combine");
return rt.v.block($__builder0$5, $__builder1$6);
}));
let $__builder2;
if (done) {
let $__builder3 = SeqButton(rt.text("Noch einmal", "Start over"), "arrow.counterclockwise", undefined, (() => {
self.stage = 0;
self.factor = 0;
}));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = SeqSlider(rt.text("Dein Faktor", "Your factor"), luInt(factor), rt.binding(self, "factor"), new rt.Range((-2), 5, true));
let $__builder6 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$8 = SeqButton(rt.text("Übernehmen", "Apply"), "checkmark", zero, (() => LuFactorVisual_advance(self)));
let $__builder1$8 = null;
if ((stage > 0)) {
let $__builder2$2 = SeqResetButton((() => {
self.stage = 0;
self.factor = 0;
}));
let $__builder3$2 = $__builder2$2;
$__builder1$8 = rt.v.maybe($__builder3$2);
} else {
$__builder1$8 = rt.v.maybe(null);
}
return rt.v.block($__builder0$8, $__builder1$8);
}));
let $__builder7 = rt.v.block($__builder5, $__builder6);
$__builder2 = rt.v.either(1, $__builder7);
}
let $__builder8 = SeqStatus(((done || zero) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), LuFactorVisual_status(self, stage, factor, zero, rt.seq.at(rt.seq.at(now[1], target[0]), target[1])));
return rt.v.block($__builder0, $__builder1$7, $__builder2, $__builder8);
})), "success", zero, ((_u, now$2) => now$2)), "light", stage);
return $__builder0$9;
}
export function LuFactorVisual_advance(self) {
if (!(rt.seq.contains(new rt.Range(0, 3, false), self.stage) && (Math.trunc(self.factor) === rt.seq.at(LuFactorVisual_factors(), self.stage)))) {
return;
}
(self.stage = (self.stage + 1));
self.factor = 0;
}
export function LuFactorVisual_status(self, stage, factor, zero, value) {
if ((stage >= 3)) {
return rt.text("Unter der Diagonalen von R stehen nur Nullen, und L enthält die drei Faktoren 2, 4 und 3.", "Below the diagonal of R there are only zeros, and L contains the three factors 2, 4 and 3.");
}
if (zero) {
return rt.text(("" + ("Passt: Rechts steht die Null, links steht der Faktor ") + rt.int(factor) + (" an derselben Stelle.")), ("" + ("That works: the zero is on the right, and the factor ") + rt.int(factor) + (" is in the same place on the left.")));
}
if ((factor === 0)) {
return rt.text("Mit dem Faktor 0 passiert noch nichts. Teile die markierte Zahl durch den Pivot in ihrer Spalte.", "With factor 0 nothing happens yet. Divide the marked number by the pivot in its column.");
}
return rt.text(("" + ("Noch keine Null, dort steht ") + luInt(value) + (". Das Produkt ist trotzdem A: Was rechts fehlt, legt L wieder dazu.")), ("" + ("Not zero yet, the entry is ") + luInt(value) + (". The product is still A: L puts back whatever is missing on the right.")));
}
export const LuFramesVisual = rt.struct("LuFramesVisual", 'view', [{ n: "choice", w: 'State', d: () => 2 }, { n: "frames", w: 'State', d: () => 1.0 }], { body: (self) => LuFramesVisual_body(self) });
export const LuFramesVisual_sizes = rt.lazy(() => [30, 300, 3000]);
export const LuFramesVisual_speed = rt.lazy(() => 1e10);
export function LuFramesVisual_body(self) {
let n = rt.seq.at(LuFramesVisual_sizes(), Math.min(Math.max(self.choice, 0), (rt.seq.count(LuFramesVisual_sizes()) - 1)));
let m = Math.max(1, rt.round(self.frames));
let factorTime = (((((n * n) * n) - n) / 3) / LuFramesVisual_speed());
let solveTime = ((n * n) / LuFramesVisual_speed());
let anew = (m * (factorTime + solveTime));
let once = (factorTime + (m * solveTime));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["n = 30", "n = 300", "n = 3000"], rt.binding(self, "choice"));
let $__builder1 = LuFramesVisual_bar(self, rt.text("Jedes Mal von vorn", "From scratch every time"), anew, [[1, SeqColor_bad()]]);
let $__builder2 = LuFramesVisual_bar(self, rt.text("Einmal zerlegen, dann einsetzen", "Factor once, then substitute"), once, [[(factorTime / anew), SeqColor_point()], [((m * solveTime) / anew), SeqColor_good()]]);
let $__builder3 = rt.v.hstack(undefined, 14, (() => {
let $__builder0$2 = LuLegend(SeqColor_point(), rt.text("zerlegen", "factor"));
let $__builder1$2 = LuLegend(SeqColor_good(), rt.text("einsetzen", "substitute"));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = SeqSlider(rt.text("Zahl der Bilder", "Number of pictures"), rt.seqNumber(m, 0), rt.binding(self, "frames"), new rt.Range(1, 60, true));
let $__builder5 = SeqStatus(((m === 1) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good), LuFramesVisual_status(self, n, m, (anew / once)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", self.frames);
return $__builder0$3;
}
export function LuFramesVisual_time(self, seconds) {
if ((seconds >= 1)) {
return (rt.seqNumber(seconds, 1) + " s");
}
if ((seconds >= 1e-3)) {
return (rt.seqNumber((seconds * 1e3), ((seconds >= 0.1) ? 0 : 1)) + " ms");
}
return (rt.seqNumber((seconds * 1e6), 1) + " µs");
}
export function LuFramesVisual_bar(self, title, seconds, parts) {
return rt.v.a11yChildren(rt.v.vstack(0, 5, (() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.ink), 1), 0.75);
let $__builder1 = rt.v.spacer(6);
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(LuFramesVisual_time(self, seconds)), rt.appFont(16, "bold"))), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = rt.v.background(rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$5 = rt.v.flex(rt.v.clip(rt.v.hstack(undefined, 0, (() => {
let $__builder0$4 = rt.v.each(rt.seq.indices(parts), (($k1) => $k1), ((k) => {
let $__builder0$3 = rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.seq.at(parts, k)[1]), Math.max(1.5, (geo.size.width * Math.min(1, rt.seq.at(parts, k)[0]))));
return $__builder0$3;
}));
return $__builder0$4;
})), rt.v.rounded(4)), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
return $__builder0$5;
})), undefined, 22), rt.v.fill(rt.v.rounded(6), rt.color.headerTint));
return rt.v.block($__builder0$2, $__builder1$2);
})), "combine");
}
export function LuFramesVisual_status(self, n, m, ratio) {
if ((m === 1)) {
return rt.text("Bei einem Bild ist es genau gleich viel Arbeit. Schiebe die Zahl der Bilder nach oben.", "For one picture it is exactly the same amount of work. Increase the number of pictures.");
}
let times = rt.seqNumber(ratio, 1);
if ((m === 60) && (n === 3000)) {
return rt.text("60 Bilder sind eine Sekunde im Spiel. Von vorn dauert das fast eine Minute, mit Zerlegung nicht einmal eine Sekunde, und die geht fast ganz fürs Laden drauf.", "60 pictures are one second of the game. From scratch this takes almost a minute, with the decomposition less than a second, nearly all of it while loading.");
}
return rt.text(("" + ("Einmal zerlegen ist hier ") + times + ("-mal so schnell. Blau ist nur einmal nötig und verteilt sich auf immer mehr Bilder.")), ("" + ("Factoring once is ") + times + (" times as fast here. Blue is needed only once and is spread over more and more pictures.")));
}
export function luRound(value, digits) {
if (!(!rt.eq(value, 0) && Number.isFinite(value))) {
return value;
}
let exponent = rt.roundTo((Math.log10(Math.abs(value)) + 1e-12), "down");
let factor = Math.pow(10, ((digits - 1) - exponent));
let whole = rt.round(((Math.abs(value) * factor) + 1e-9));
return ((((value < 0) ? (-1) : 1) * whole) / factor);
}
export const LuPivotVisual = rt.struct("LuPivotVisual", 'view', [{ n: "digits", w: 'State', d: () => 0 }, { n: "power", w: 'State', d: () => 1.0 }], { body: (self) => LuPivotVisual_body(self) });
export function LuPivotVisual_solve(p, r, q, s, t) {
let l = luRound((q / p), t);
let a = luRound((1 - l), t);
let b = luRound((s - luRound((l * r), t)), t);
if (!(!rt.eq(a, 0))) {
return [0, 0];
}
let second = luRound((b / a), t);
let first = luRound((luRound((r - second), t) / p), t);
return [first, second];
}
export function LuPivotVisual_body(self) {
let t = (Math.min(Math.max(self.digits, 0), 2) + 3);
let k = Math.min(Math.max(Math.trunc(self.power), 1), 7);
let small = Math.pow(10, (-k));
let plain = LuPivotVisual_solve(small, 1, 1, 2, t);
let swapped = LuPivotVisual_solve(1, 2, small, 1, t);
let exact = [(1 / (1 - small)), ((1 - (2 * small)) / (1 - small))];
let failed = (Math.abs((plain[0] - exact[0])) > 0.5);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("3 Stellen", "3 digits"), rt.text("4 Stellen", "4 digits"), rt.text("5 Stellen", "5 digits")], rt.binding(self, "digits"));
let $__builder1 = SeqPlot(210, rt.text("Zwei Geraden mit genauer Lösung und den beiden gerundeten Ergebnissen", "Two lines with the exact solution and the two rounded results"), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.4), 1.9, true), new rt.Range(0.4, 1.6, true), size);
Ctx_seqAxes(context, scale, [0, 1], [0.5, 1, 1.5], 1);
Ctx_seqLabel(context, "x₁", rt.point((size.width - 14), (size.height - 10)), undefined, undefined, 13, true);
Ctx_seqLabel(context, "x₂", rt.point(20, 11), undefined, undefined, 13, true);
Ctx_seqLine(context, SeqScale_point(scale, (-0.35), (1 + (0.35 * small))), SeqScale_point(scale, 1.85, (1 - (1.85 * small))), rt.color.secondary, 2.5);
Ctx_seqLine(context, SeqScale_point(scale, 0.42, 1.58), SeqScale_point(scale, 1.58, 0.42), rt.color.secondary, 2.5);
Ctx_seqLabel(context, "I", rt.point(SeqScale_x_2(scale, 1.78), (SeqScale_y_2(scale, (1 - (1.78 * small))) - 12)), undefined, undefined, 14, true);
Ctx_seqLabel(context, "II", rt.point((SeqScale_x_2(scale, 0.5) + 16), SeqScale_y_2(scale, 1.5)), undefined, undefined, 14, true);
Ctx_seqDot(context, SeqScale_point(scale, exact[0], exact[1]), SeqColor_good(), 5);
LuPivotVisual_ring(self, context, SeqScale_point(scale, swapped[0], swapped[1]), 9, SeqColor_point());
LuPivotVisual_ring(self, context, SeqScale_point(scale, plain[0], plain[1]), 13, SeqColor_bad());
}));
let $__builder2$2 = rt.v.vstack(0, 6, (() => {
let $__builder0$2 = LuLegend(SeqColor_good(), (rt.text("genau: ", "exact: ") + LuPivotVisual_pair(self, exact, 6)));
let $__builder1$2 = LuLegend(SeqColor_bad(), (rt.text("ohne Tausch: ", "without swap: ") + LuPivotVisual_pair(self, plain, 5)));
let $__builder2 = LuLegend(SeqColor_point(), (rt.text("mit Tausch: ", "with swap: ") + LuPivotVisual_pair(self, swapped, 5)));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Kleiner Eintrag vorn in Zeile I", "Small first entry in row I"), rt.seqNumber(small, 7), rt.binding(self, "power"), new rt.Range(1, 7, true));
let $__builder4 = SeqStatus((failed ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), (failed ? rt.text("Ohne Tausch kommt x₁ = 0 heraus statt fast 1. Der orange Punkt liegt noch auf Gerade I, aber Gleichung II ist vergessen.", "Without the swap the result is x₁ = 0 instead of almost 1. The orange point still lies on line I, but equation II has been forgotten.") : rt.text("Noch sind beide Wege brauchbar. Mach den Eintrag kleiner und achte auf den orangen Kreis.", "Both ways are still usable. Make the entry smaller and watch the orange circle.")));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "warning", failed, ((_u, now) => now));
return $__builder0$3;
}
export function LuPivotVisual_pair(self, p, digits) {
return (((("(" + rt.seqNumber(p[0], digits)) + rt.text("; ", ", ")) + rt.seqNumber(p[1], digits)) + ")");
}
export function LuPivotVisual_ring(self, context, point, radius, color) {
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - radius), (point.y - radius), (2 * radius), (2 * radius))), color, 3);
}
export const LuSwapVisual = rt.struct("LuSwapVisual", 'view', [{ n: "stage", w: 'State', d: () => 0 }, { n: "wrong", w: 'State', d: () => null }], { body: (self) => LuSwapVisual_body(self) });
export const LuSwapVisual_Row = rt.struct("LuSwapVisual_Row", 'plain', [{ n: "origin" }, { n: "entries" }, { n: "factors" }]);
export const LuSwapVisual_states = rt.lazy(() => [[LuSwapVisual_Row(1, ["0", "4", "2"], 0), LuSwapVisual_Row(2, ["2", "−1", "4"], 0), LuSwapVisual_Row(3, ["6", "3", "0"], 0)], [LuSwapVisual_Row(3, ["6", "3", "0"], 0), LuSwapVisual_Row(2, ["2", "−1", "4"], 0), LuSwapVisual_Row(1, ["0", "4", "2"], 0)], [LuSwapVisual_Row(3, ["6", "3", "0"], 0), LuSwapVisual_Row(2, ["1/3", "−2", "4"], 1), LuSwapVisual_Row(1, ["0", "4", "2"], 1)], [LuSwapVisual_Row(3, ["6", "3", "0"], 0), LuSwapVisual_Row(1, ["0", "4", "2"], 1), LuSwapVisual_Row(2, ["1/3", "−2", "4"], 1)], [LuSwapVisual_Row(3, ["6", "3", "0"], 0), LuSwapVisual_Row(1, ["0", "4", "2"], 1), LuSwapVisual_Row(2, ["1/3", "−1/2", "5"], 2)]]);
export function LuSwapVisual_body(self) {
let stage = Math.min(Math.max(self.stage, 0), 4);
let rows = rt.seq.at(LuSwapVisual_states(), stage);
let choosing = ((stage === 0) || (stage === 2));
let $__builder0$6 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(LuSwapVisual_title(self, stage)), rt.appFont(16, "bold")), rt.color.ink), false, true);
let $__builder1 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.each([...rt.iter(rt.seq.enumerated(rows))], (($k1) => $k1[1].origin), ((index, row) => {
let $__builder0$3 = rt.v.a11yLabel(rt.v.hit(rt.v.button((() => rt.animate(null, (() => LuSwapVisual_tap(self, index)))), (() => {
let $__builder0$2 = LuSwapVisual_rowView(self, row, index, stage);
return $__builder0$2;
})), choosing), (rt.text(("" + ("Alte Zeile ") + rt.int(row.origin) + (": ")), ("" + ("Original row ") + rt.int(row.origin) + (": "))) + rt.seq.joined(row.entries, ", ")));
return $__builder0$3;
}));
return $__builder0$4;
})), 10), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2 = rt.v.hstack(undefined, 14, (() => {
let $__builder0$5 = LuLegend(SeqColor_marker(), rt.text("Faktoren", "factors"));
let $__builder1$2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((rt.text("Reihenfolge: ", "Order: ") + rt.seq.joined(rt.seq.map(rows, (($0) => ("" + rt.int($0.origin)))), ", "))), rt.appFont(14, "semibold"))), rt.color.ink);
return rt.v.block($__builder0$5, $__builder1$2);
}));
let $__builder3 = null;
if (((stage === 1) || (stage === 3))) {
let $__builder4 = SeqButton(rt.text("Nullen machen", "Create zeros"), "arrow.down", undefined, (() => {
if (((self.stage === 1) || (self.stage === 3))) {
(self.stage = (self.stage + 1));
}
}));
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe(rt.v.either(0, $__builder5));
} else if ((stage > 0)) {
let $__builder6 = SeqButton(rt.text("Von vorn", "Start over"), "arrow.counterclockwise", undefined, (() => {
self.stage = 0;
self.wrong = null;
}));
let $__builder7 = $__builder6;
$__builder3 = rt.v.maybe(rt.v.either(1, $__builder7));
} else {
$__builder3 = rt.v.maybe(null);
}
let $__builder8 = SeqStatus(((!rt.eq(self.wrong, null) && choosing) ? SeqStatus_Mood.bad : ((stage === 4) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), LuSwapVisual_status(self, stage));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder8);
})), "success", (stage === 4), ((_u, now) => now)), "light", stage);
return $__builder0$6;
}
export function LuSwapVisual_rowView(self, row, index, stage) {
let column = ((stage === 0) ? 0 : 1);
let choosing = ((stage === 0) || (stage === 2));
return rt.v.overlay(rt.v.background(rt.v.pad(rt.v.pad(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.background(rt.v.frame(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(row.origin))), rt.appFont(13, "bold")), rt.color.secondary), 24, 24), rt.v.fill(rt.v.circle(), rt.color.background));
let $__builder1$2 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((c) => {
let $__builder0$3 = rt.v.overlayOf(rt.v.background(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.at(row.entries, c)), rt.appFont(19, "bold"))), rt.color.ink), undefined, undefined, Infinity, 38), rt.v.fill(rt.v.rounded(9), ((c < row.factors) ? rt.alpha(SeqColor_marker(), 0.45) : rt.color.clear))), undefined, (() => {
let $__builder0$2 = null;
if (((choosing && (c === column)) && (index >= column))) {
let $__builder1 = rt.v.stroke(rt.v.rounded(9), rt.alpha(SeqColor_point(), 0.7), 2);
let $__builder2 = $__builder1;
$__builder0$2 = rt.v.maybe($__builder2);
} else {
$__builder0$2 = rt.v.maybe(null);
}
return $__builder0$2;
}));
return $__builder0$3;
}));
return rt.v.block($__builder0, $__builder1$2);
})), "horizontal", 8), "vertical", 4), rt.v.fill(rt.v.rounded(12), rt.color.card)), rt.v.stroke(rt.v.rounded(12), ((rt.eq(self.wrong, index) && choosing) ? SeqColor_bad() : rt.color.border), ((rt.eq(self.wrong, index) && choosing) ? 2 : 1)));
}
export function LuSwapVisual_tap(self, index) {
if (!(((self.stage === 0) || (self.stage === 2)))) {
return;
}
if ((index === 2)) {
(self.stage = (self.stage + 1));
self.wrong = null;
} else {
self.wrong = index;
}
}
export function LuSwapVisual_title(self, stage) {
$W2: { const $s1 = stage;
if (rt.eq(0, $s1)) {
return rt.text("Spalte 1: Welche Zeile soll nach oben?", "Column 1: which row should go to the top?");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Getauscht. Der Pivot ist 6.", "Swapped. The pivot is 6.");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Spalte 2: Welche Zeile soll an Platz 2?", "Column 2: which row should go to place 2?");
break $W2; }
if (rt.eq(3, $s1)) {
return rt.text("Getauscht. Der Pivot ist 4.", "Swapped. The pivot is 4.");
break $W2; }
{
return rt.text("Fertig: PA = LR", "Done: PA = LR");
break $W2; }
}
}
export function LuSwapVisual_status(self, stage) {
$W2: { const $s1 = [stage, self.wrong];
if (rt.eq(0, $s1[0]) && rt.eq(0, $s1[1])) {
return rt.text("Dort steht vorn eine 0. Durch 0 kann man nicht teilen, diese Zeile geht gar nicht.", "That row starts with 0. You cannot divide by 0, so this row does not work at all.");
break $W2; }
if (rt.eq(0, $s1[0]) && rt.eq(1, $s1[1])) {
return rt.text("Mit der 2 könnte man rechnen, aber der Faktor für die unterste Zeile wäre 6 : 2 = 3. Er soll höchstens 1 sein.", "You could use the 2, but the factor for the bottom row would be 6 : 2 = 3. It should be at most 1.");
break $W2; }
if (rt.eq(2, $s1[0]) && rt.eq(0, $s1[1])) {
return rt.text("Diese Zeile ist fertig und bleibt stehen. Verglichen wird nur noch in den blauen Rahmen.", "This row is finished and stays where it is. Only the blue frames are compared.");
break $W2; }
if (rt.eq(2, $s1[0]) && rt.eq(1, $s1[1])) {
return rt.text("Der Betrag von −2 ist 2, und 4 ist größer. Mit −2 als Pivot wäre der Faktor 4 : (−2) = −2.", "The absolute value of −2 is 2, and 4 is larger. With −2 as pivot the factor would be 4 : (−2) = −2.");
break $W2; }
if (rt.eq(0, $s1[0])) {
return rt.text("Vergleiche die drei Zahlen in den blauen Rahmen nach ihrem Betrag und tippe die Zeile an.", "Compare the three numbers in the blue frames by absolute value and tap the row.");
break $W2; }
if (rt.eq(1, $s1[0])) {
return rt.text("Die Zeilen 1 und 3 haben die Plätze gewechselt. Jetzt entstehen darunter die Nullen, und an ihrer Stelle merken wir uns die Faktoren.", "Rows 1 and 3 have changed places. Now zeros are created below, and we store the factors in their place.");
break $W2; }
if (rt.eq(2, $s1[0])) {
return rt.text("Die Faktoren 2 : 6 = 1/3 und 0 : 6 = 0 stehen gelb unter der Treppe. Welche Zeile ist jetzt dran?", "The factors 2 : 6 = 1/3 and 0 : 6 = 0 are shown in yellow below the staircase. Which row is next?");
break $W2; }
if (rt.eq(3, $s1[0])) {
return rt.text("Die gelben Faktoren 1/3 und 0 sind mit ihren Zeilen mitgewandert. Mach jetzt die letzte Null.", "The yellow factors 1/3 and 0 moved along with their rows. Now create the last zero.");
break $W2; }
{
return rt.text("Gelb ist L, dazu kommen Einsen auf der Diagonalen. Der Rest ist R mit den Pivots 6, 4 und 5. Die Reihenfolge 3, 1, 2 ist P.", "Yellow is L, together with ones on the diagonal. The rest is R with the pivots 6, 4 and 5. The order 3, 1, 2 is P.");
break $W2; }
}
}
export const LuEnergyVisual = rt.struct("LuEnergyVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "first", w: 'State', d: () => 1.0 }, { n: "second", w: 'State', d: () => 0.0 }, { n: "seen", w: 'State', d: () => rt.set([]) }], { body: (self) => LuEnergyVisual_body(self) });
export const LuEnergyVisual_Item = rt.struct("LuEnergyVisual_Item", 'plain', [{ n: "a" }, { n: "b" }, { n: "c" }, { n: "formula" }]);
export const LuEnergyVisual_items = rt.lazy(() => [LuEnergyVisual_Item(2, (-1), 1, "2x₁² − 2x₁x₂ + x₂²"), LuEnergyVisual_Item(1, 2, 1, "x₁² + 4x₁x₂ + x₂²"), LuEnergyVisual_Item(4, (-2), 1, "4x₁² − 4x₁x₂ + x₂²")]);
export function LuEnergyVisual_energy(item, x, y) {
return ((((item.a * x) * x) + (((2 * item.b) * x) * y)) + ((item.c * y) * y));
}
export function LuEnergyVisual_body(self) {
let choice = Math.min(Math.max(self.choice, 0), (rt.seq.count(LuEnergyVisual_items()) - 1));
let item = rt.seq.at(LuEnergyVisual_items(), choice);
let x = Math.trunc(self.first); let y = Math.trunc(self.second);
let value = LuEnergyVisual_energy(item, x, y);
let visited = self.seen;
let tried = rt.seq.count(rt.seq.filterSet(visited, (($0) => ((rt.seq.at($0, 0) === choice) && ((rt.seq.at($0, 1) !== 0) || (rt.seq.at($0, 2) !== 0))))));
let origin = ((x === 0) && (y === 0));
let $__builder0$5 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Matrix 1", "Matrix 1"), rt.text("Matrix 2", "Matrix 2"), rt.text("Matrix 3", "Matrix 3")], rt.binding(self, "choice"));
let $__builder1$3 = LuPanel((() => {
let $__builder0$4 = rt.v.hstack(undefined, 14, (() => {
let $__builder0$2 = LuMatrix([[luInt(item.a), luInt(item.b)], [luInt(item.b), luInt(item.c)]]);
let $__builder1$2 = rt.v.vstack(0, 4, (() => {
let $__builder0$3 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(item.formula), rt.appFont(16, "bold")), rt.color.ink), 1), 0.7);
let $__builder1 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((rt.text("Energie: ", "Energy: ") + luInt(value))), rt.appFont(18, "bold"))), (origin ? rt.color.secondary : ((value > 0) ? SeqColor_good() : SeqColor_bad())));
return rt.v.block($__builder0$3, $__builder1);
}));
return rt.v.block($__builder0$2, $__builder1$2);
}));
return $__builder0$4;
}));
let $__builder2 = SeqPlot(220, rt.text(("" + ("Ausprobierte Punkte mit ihrer Energie. Bei ") + luInt(x) + (", ") + luInt(y) + (" ist sie ") + luInt(value) + "."), ("" + ("Points tried so far with their energy. At ") + luInt(x) + (", ") + luInt(y) + (" it is ") + luInt(value) + ".")), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.6), 2.6, true), new rt.Range((-2.5), 2.5, true), size);
Ctx_seqAxes(context, scale, [(-2), (-1), 0, 1, 2], [(-2), (-1), 0, 1, 2], 0);
Ctx_seqLabel(context, "x₁", rt.point((size.width - 14), (size.height - 10)), undefined, undefined, 13, true);
Ctx_seqLabel(context, "x₂", rt.point(20, 11), undefined, undefined, 13, true);
$L1: for (const i of rt.iter(new rt.Range((-2), 2, true))) {

$L2: for (const j of rt.iter(new rt.Range((-2), 2, true))) {

let point = SeqScale_point(scale, i, j);
let here = ((i === x) && (j === y));
if (((i === 0) && (j === 0))) {
Ctx_seqDot(context, point, rt.color.secondary, 4, here);
continue $L2;
}
if (!((here || rt.seq.contains(visited, [choice, i, j])))) {
Ctx_seqDot(context, point, rt.alpha(rt.color.tertiary, 0.6), 3);
continue $L2;
}
let energy = LuEnergyVisual_energy(item, i, j);
let color = ((energy > 0) ? SeqColor_good() : SeqColor_bad());
if (here) {
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - 17), (point.y - 17), 34, 34)), SeqColor_marker());
}
Ctx_seqDot(context, point, color, 13);
Ctx_seqLabel(context, luInt(energy), point, undefined, rt.color.white, 13, true);
}
}
}));
let $__builder3 = SeqSlider(rt.text("Erster Eintrag", "First entry"), ("x₁ = " + luInt(x)), rt.binding(self, "first"), new rt.Range((-2), 2, true));
let $__builder4 = SeqSlider(rt.text("Zweiter Eintrag", "Second entry"), ("x₂ = " + luInt(y)), rt.binding(self, "second"), new rt.Range((-2), 2, true));
let $__builder5 = SeqStatus((((!origin) && (value <= 0)) ? SeqStatus_Mood.bad : (((tried >= 8) && (choice === 0)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), LuEnergyVisual_status(self, choice, origin, value, tried, x, y));
return rt.v.block($__builder0, $__builder1$3, $__builder2, $__builder3, $__builder4, $__builder5);
})), [choice, x, y], true, ((_u, now) => {
(($t3) => (self.seen = $t3[0], $t3[1]))(rt.sets.insert(self.seen, now));
})), "success", ((!origin) && (value <= 0)), ((_u$2, now$2) => now$2));
return $__builder0$5;
}
export function LuEnergyVisual_status(self, choice, origin, value, tried, x, y) {
let point = ("" + "(" + luInt(x) + (", ") + luInt(y) + (")"));
if (origin) {
return rt.text("Hier ist x = 0. Dort ist die Energie immer 0, dieser Punkt zählt nicht.", "Here x = 0. The energy is always 0 there, so this point does not count.");
}
if ((value < 0)) {
return rt.text(("" + ("Gefunden: Bei x = ") + point + (" ist die Energie negativ. Diese Matrix ist nicht positiv definit.")), ("" + ("Found: at x = ") + point + (" the energy is negative. This matrix is not positive definite.")));
}
if ((value === 0)) {
return rt.text(("" + ("Gefunden: x = ") + point + (" ist nicht null, aber die Energie ist 0. Verlangt ist mehr als 0, also nicht positiv definit.")), ("" + ("Found: x = ") + point + (" is not zero, but the energy is 0. It must be greater than 0, so this is not positive definite.")));
}
if ((choice === 0) && (tried >= 8)) {
return rt.text(("" + ("Schon ") + rt.int(tried) + (" Versuche, immer positiv. Ein Beweis ist das noch nicht, aber der kommt im nächsten Schritt.")), ("" + ("Already ") + rt.int(tried) + (" tries, always positive. That is no proof yet, but it follows in the next step.")));
}
return rt.text("Positiv. Probiere andere Richtungen, auch mit verschiedenen Vorzeichen.", "Positive. Try other directions, also with different signs.");
}
