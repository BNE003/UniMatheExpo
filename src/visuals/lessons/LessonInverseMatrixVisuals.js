// Erzeugt mit `npm run port-visuals` aus LessonInverseMatrixVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const InvKey = rt.struct("InvKey", 'plain', [{ n: "a" }, { n: "b" }, { n: "c" }, { n: "d" }]);
export function InvKey_callAsFunction(self, x, y) {
return [((self.a * x) + (self.b * y)), ((self.c * x) + (self.d * y))];
}
export function InvKey_rows(self) {
return [[self.a, self.b], [self.c, self.d]];
}
export const InvKey_s = rt.lazy(() => InvKey(2, 1, 1, 1));
export const InvKey_sInverse = rt.lazy(() => InvKey(1, (-1), (-1), 2));
export const InvKey_pInverse = rt.lazy(() => InvKey(1, (-2), 0, 1));
export const InvKey_q = rt.lazy(() => InvKey(1, 2, 2, 4));
export const InvKey_r = rt.lazy(() => InvKey(1, 2, 1, 3));
export function invLetter(n) {
let $c1, scalar; if (!(rt.seq.contains(new rt.Range(1, 26, true), n) && ($c1 = String.fromCodePoint((64 + n)), true) && $c1 != null && (scalar = $c1, true))) {
return "?";
}
return scalar;
}
export function invInt(n) {
return ((n < 0) ? ("" + ("−") + rt.int((-n))) : ("" + rt.int(n)));
}
export function invPair(p) {
return ("" + "(" + invInt(p[0]) + (", ") + invInt(p[1]) + (")"));
}
export const InvParenthesis = rt.struct("InvParenthesis", 'shape', [{ n: "opening" }], { path: (self, rect) => InvParenthesis_path(self, rect) });
export function InvParenthesis_path(self, rect) {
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
export const InvMatrix = rt.struct("InvMatrix", 'view', [{ n: "rows" }, { n: "cell", d: () => 26 }, { n: "size", d: () => 17 }, { n: "bar", d: () => null }, { n: "color", d: () => ((_u, _u$2) => rt.color.ink) }], { body: (self) => InvMatrix_body(self) });
export function InvMatrix_body(self) {
let $__builder0$7 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.fixed(rt.v.hstack(undefined, 3, (() => {
let $__builder0 = rt.v.frame(rt.v.stroke(InvParenthesis(true), rt.color.ink, 1.6), 5);
let $__builder1$3 = rt.v.overlayOf(rt.v.pad(rt.v.vstack(undefined, (self.size * 0.4), (() => {
let $__builder0$5 = rt.v.each(rt.seq.indices(self.rows), (($k1) => $k1), ((r) => {
let $__builder0$4 = rt.v.hstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(rt.seq.at(self.rows, r)), (($k2) => $k2), ((c) => {
let $__builder0$2 = null;
if (rt.eq(c, self.bar)) {
let $__builder1 = rt.v.frame(rt.color.clear, 9, 1);
let $__builder2 = $__builder1;
$__builder0$2 = rt.v.maybe($__builder2);
} else {
$__builder0$2 = rt.v.maybe(null);
}
let $__builder3 = rt.v.frame(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.at(rt.seq.at(self.rows, r), c)), rt.appFont(self.size, "bold"))), self.color(r, c)), 1), 0.6), self.cell);
return rt.v.block($__builder0$2, $__builder3);
}));
return $__builder0$3;
}));
return $__builder0$4;
}));
return $__builder0$5;
})), "vertical", 5), undefined, (() => {
let $__builder0$6 = null;
{ let $c3, bar; let $c4, columns; if (($c3 = self.bar, true) && $c3 != null && (bar = $c3, true) && ($c4 = rt.opt(rt.seq.first(self.rows), ($o5) => rt.seq.count($o5)), true) && $c4 != null && (columns = $c4, true) && (columns > bar)) {
let left = ((bar * (self.cell + 4)) + 4.5);
let total = ((columns * (self.cell + 4)) + 9);
let $__builder1$2 = rt.v.offset(rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.color.tertiary), 1.5), (left - (total / 2)));
let $__builder2$2 = $__builder1$2;
$__builder0$6 = rt.v.maybe($__builder2$2);
} else {
$__builder0$6 = rt.v.maybe(null);
} }
return $__builder0$6;
}));
let $__builder2$3 = rt.v.frame(rt.v.stroke(InvParenthesis(false), rt.color.ink, 1.6), 5);
return rt.v.block($__builder0, $__builder1$3, $__builder2$3);
}))), "ignore"), rt.seq.joined(rt.seq.map(self.rows, (($0) => rt.seq.joined($0, ", "))), "; "));
return $__builder0$7;
}
export const InvSign = rt.struct("InvSign", 'view', [{ n: "text" }], { body: (self) => InvSign_body(self) });
export function InvSign_body(self) {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.text), rt.appFont(18, "bold")), rt.color.secondary);
return $__builder0;
}
export const InvPanel = rt.struct("InvPanel", 'view', [{ n: "content" }], { body: (self) => InvPanel_body(self) });
export function InvPanel_body(self) {
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(undefined, 10, (() => {
let $__builder0 = self.content;
return $__builder0;
})), 12), undefined, undefined, Infinity), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
return $__builder0$2;
}
export function Ctx_invArrow(self, a, b, color, width = 4) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 3))) {
return;
}
let ux = (dx / length); let uy = (dy / length);
let head = Math.min((6 + (2 * width)), (length * 0.6));
let base = rt.point((b.x - (ux * head)), (b.y - (uy * head)));
Ctx_seqLine(self, a, base, color, width);
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, b));
(tip = rt.paths.line(tip, rt.point((base.x - ((uy * head) * 0.5)), (base.y + ((ux * head) * 0.5)))));
(tip = rt.paths.line(tip, rt.point((base.x + ((uy * head) * 0.5)), (base.y - ((ux * head) * 0.5)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export const InvCipherVisual = rt.struct("InvCipherVisual", 'view', [{ n: "block", w: 'State', d: () => 0 }, { n: "first", w: 'State', d: () => 1.0 }, { n: "second", w: 'State', d: () => 1.0 }], { body: (self) => InvCipherVisual_body(self) });
export const InvCipherVisual_word = rt.lazy(() => [[11, 9], [14, 15]]);
export function InvCipherVisual_body(self) {
let current = Math.min(Math.max(self.block, 0), (rt.seq.count(InvCipherVisual_word()) - 1));
let goal = InvKey_callAsFunction(InvKey_s(), rt.seq.at(InvCipherVisual_word(), current)[0], rt.seq.at(InvCipherVisual_word(), current)[1]);
let x = Math.trunc(self.first); let y = Math.trunc(self.second);
let sent = InvKey_callAsFunction(InvKey_s(), x, y);
let solved = rt.eq(sent, goal);
let $__builder0$7 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(InvCipherVisual_word()), (($k1) => $k1), ((index) => {
let open = ((index < current) || ((index === current) && solved));
let plain = rt.seq.at(InvCipherVisual_word(), index);
let $__builder0$2 = rt.v.a11yChildren(rt.v.overlay(rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 4, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text((open ? (invLetter(plain[0]) + invLetter(plain[1])) : "? ?")), rt.appFont(22, "display")), (open ? rt.color.success : rt.color.tertiary));
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(invPair(InvKey_callAsFunction(InvKey_s(), plain[0], plain[1]))), rt.appFont(14, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity), "vertical", 8), rt.v.fill(rt.v.rounded(14), rt.color.headerTint)), rt.v.stroke(rt.v.rounded(14), ((index === current) ? rt.color.accent : rt.color.clear), 2)), "combine");
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder1$3 = InvPanel((() => {
let $__builder0$6 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$5 = InvMatrix(rt.seq.map(InvKey_rows(InvKey_s()), (($0) => rt.seq.map($0, invInt))), 18);
let $__builder1$2 = InvSign("·");
let $__builder2 = InvMatrix([[("" + rt.int(x))], [("" + rt.int(y))]]);
let $__builder3 = InvSign("=");
let $__builder4 = InvMatrix([[("" + rt.int(sent[0]))], [("" + rt.int(sent[1]))]], undefined, undefined, undefined, ((row, _u) => (((row === 0) ? (sent[0] === goal[0]) : (sent[1] === goal[1])) ? SeqColor_good() : SeqColor_bad())));
return rt.v.block($__builder0$5, $__builder1$2, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$6;
}));
let $__builder2$2 = SeqSlider(rt.text("Erster Buchstabe", "First letter"), ("" + invLetter(x) + (" = ") + rt.int(x)), rt.binding(self, "first"), new rt.Range(1, 26, true));
let $__builder3$2 = SeqSlider(rt.text("Zweiter Buchstabe", "Second letter"), ("" + invLetter(y) + (" = ") + rt.int(y)), rt.binding(self, "second"), new rt.Range(1, 26, true));
let $__builder4$2 = InvCipherVisual_status(self, sent, goal, solved, (current === (rt.seq.count(InvCipherVisual_word()) - 1)));
let $__builder5 = null;
if (solved) {
let $__builder6;
if ((current < (rt.seq.count(InvCipherVisual_word()) - 1))) {
let $__builder7 = SeqButton(rt.text("Nächster Block", "Next block"), "arrow.right", undefined, (() => {
self.block = (current + 1);
self.first = 1;
self.second = 1;
}));
let $__builder8 = $__builder7;
$__builder6 = rt.v.either(0, $__builder8);
} else {
let $__builder9 = SeqButton(rt.text("Noch einmal", "Again"), "arrow.counterclockwise", undefined, (() => {
self.block = 0;
self.first = 1;
self.second = 1;
}));
let $__builder10 = $__builder9;
$__builder6 = rt.v.either(1, $__builder10);
}
let $__builder11 = $__builder6;
$__builder5 = rt.v.maybe($__builder11);
} else {
$__builder5 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$3, $__builder2$2, $__builder3$2, $__builder4$2, $__builder5);
})), "success", solved, ((_u$2, now) => now));
return $__builder0$7;
}
export function InvCipherVisual_status(self, sent, goal, solved, last) {
if (solved) {
return SeqStatus(SeqStatus_Mood.good, (last ? rt.text("Entschlüsselt: Ihr trefft euch im KINO.", "Decrypted: you meet at the KINO (cinema).") : rt.text("Beide Zahlen passen. Der erste Block heißt KI.", "Both numbers match. The first block reads KI.")));
}
if ((sent[1] === goal[1])) {
return SeqStatus(SeqStatus_Mood.neutral, ((sent[0] < goal[0]) ? rt.text("Die Summe stimmt schon. Mach den ersten Buchstaben größer und den zweiten um genauso viel kleiner.", "The sum is right. Raise the first letter and lower the second by the same amount.") : rt.text("Die Summe stimmt schon. Mach den ersten Buchstaben kleiner und den zweiten um genauso viel größer.", "The sum is right. Lower the first letter and raise the second by the same amount.")));
}
if ((sent[0] === goal[0])) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Die erste Zahl stimmt, die zweite noch nicht. Beide müssen gleichzeitig passen.", "The first number matches, the second does not yet. Both have to match at once."));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Verschickt würde ") + invPair(sent) + (". Angekommen ist ") + invPair(goal) + "."), ("" + ("This would send ") + invPair(sent) + (". What arrived is ") + invPair(goal) + ".")));
}
export const InvLostVisual = rt.struct("InvLostVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "first", w: 'State', d: () => 15.0 }, { n: "second", w: 'State', d: () => 11.0 }], { body: (self) => InvLostVisual_body(self) });
export function InvLostVisual_body(self) {
let key = ((self.choice === 0) ? InvKey_s() : InvKey_q());
let x = Math.trunc(self.first); let y = Math.trunc(self.second);
let sent = InvKey_callAsFunction(key, x, y);
let matches = rt.seq.flatMap(new rt.Range(1, 26, true), ((a) => rt.seq.compactMap(new rt.Range(1, 26, true), ((b) => (rt.eq(InvKey_callAsFunction(key, a, b), sent) ? [a, b] : null)))));
let $__builder0$7 = SeqCard((() => {
let $__builder0 = SeqChips([(rt.text("Schlüssel ", "Key ") + "\\(S\\)"), (rt.text("Schlüssel ", "Key ") + "\\(Q\\)")], rt.binding(self, "choice"));
let $__builder1$2 = InvPanel((() => {
let $__builder0$3 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = InvMatrix(rt.seq.map(InvKey_rows(key), (($0) => rt.seq.map($0, invInt))), 18);
let $__builder1 = InvSign("·");
let $__builder2 = InvMatrix([[("" + rt.int(x))], [("" + rt.int(y))]]);
let $__builder3 = InvSign("=");
let $__builder4 = InvMatrix([[("" + rt.int(sent[0]))], [("" + rt.int(sent[1]))]], 32, undefined, undefined, ((_u, _u$2) => SeqColor_point()));
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$3;
}));
let $__builder2$2 = SeqSlider(rt.text("Erster Buchstabe", "First letter"), ("" + invLetter(x) + (" = ") + rt.int(x)), rt.binding(self, "first"), new rt.Range(1, 26, true));
let $__builder3$2 = SeqSlider(rt.text("Zweiter Buchstabe", "Second letter"), ("" + invLetter(y) + (" = ") + rt.int(y)), rt.binding(self, "second"), new rt.Range(1, 26, true));
let $__builder4$2 = rt.v.flex(rt.v.vstack(0, 8, (() => {
let $__builder0$4 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Nachrichten mit dem Geheimtext ") + invPair(sent)), ("" + ("Messages with the ciphertext ") + invPair(sent)))), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$3 = (((self$) => ((content) => rt.v.layout(self$, content)))(rt.v.flowLayout(6, 6)))((() => {
let $__builder0$6 = rt.v.each(rt.seq.indices(matches), (($k1) => $k1), ((index) => {
let own = rt.eq(rt.seq.at(matches, index), [x, y]);
let $__builder0$5 = rt.v.background(rt.v.pad(rt.v.pad(rt.v.color(rt.v.font(rt.v.text((invLetter(rt.seq.at(matches, index)[0]) + invLetter(rt.seq.at(matches, index)[1]))), rt.appFont(15, "bold")), (own ? rt.color.navy : rt.color.ink)), "horizontal", 8), "vertical", 4), rt.v.fill(rt.v.rounded(8), (own ? SeqColor_marker() : rt.color.background)));
return $__builder0$5;
}));
return $__builder0$6;
}));
return rt.v.block($__builder0$4, $__builder1$3);
})), undefined, undefined, Infinity, 92, undefined, undefined, rt.al.topLeading);
let $__builder5;
if ((self.choice === 0)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Nur deine Nachricht passt. Der Empfänger kann sie zurückrechnen.", "Only your message fits. The receiver can work it out."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((rt.seq.count(matches) > 1)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + rt.int(rt.seq.count(matches)) + (" Nachrichten passen. Niemand kann sagen, welche du geschickt hast.")), ("" + rt.int(rt.seq.count(matches)) + (" messages fit. Nobody can tell which one you sent."))));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Hier passt nur eine, aber das ist Glück: Die anderen Lösungen liegen außerhalb des Alphabets.", "Only one fits here, but that is luck: the other solutions lie outside the alphabet."));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4$2, $__builder5);
}));
return $__builder0$7;
}
export const InvLandingVisual = rt.struct("InvLandingVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "first", w: 'State', d: () => 0 }, { n: "second", w: 'State', d: () => 0 }, { n: "trail", w: 'State', d: () => [] }], { body: (self) => InvLandingVisual_body(self) });
export function InvLandingVisual_land(self, i, j) {
return ((self.choice === 0) ? [((2 * i) + j), (i + (3 * j))] : [(i + (2 * j)), ((2 * i) + (4 * j))]);
}
export function InvLandingVisual_goal(self) {
return ((self.choice === 2) ? [10, 20] : [25, 35]);
}
export function InvLandingVisual_isHit(self, p) {
return ((rt.seq.count(p) === 2) && rt.eq(InvLandingVisual_land(self, rt.seq.at(p, 0), rt.seq.at(p, 1)), InvLandingVisual_goal(self)));
}
export function InvLandingVisual_move(self, i, j) {
self.first = i;
self.second = j;
if ((!rt.seq.contains(self.trail, [i, j]))) {
(self.trail = rt.seq.append(self.trail, [i, j]));
}
{ let $c1, old; if ((rt.seq.count(self.trail) > 120) && ($c1 = rt.seq.firstIndexWhere(self.trail, (($0) => (!InvLandingVisual_isHit(self, $0)))), true) && $c1 != null && (old = $c1, true)) {
(($t2) => (self.trail = $t2[0], $t2[1]))(rt.seq.removeAt(self.trail, old));
} }
}
export function InvLandingVisual_selection(self) {
return ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.first = 0;
self.second = 0;
self.trail = [];
}) });
}
export function InvLandingVisual_body(self) {
let image = InvLandingVisual_land(self, self.first, self.second);
let hits = rt.seq.filter(self.trail, ((self$) => ((p) => InvLandingVisual_isHit(self$, p)))(self));
let hit = InvLandingVisual_isHit(self, [self.first, self.second]);
let here = [self.first, self.second]; let aim = InvLandingVisual_goal(self); let showLine = ((self.choice === 2) && (rt.seq.count(hits) >= 3));
let landed = rt.seq.map(rt.seq.filter(self.trail, (($0) => (rt.seq.count($0) === 2))), (($0$2) => InvLandingVisual_land(self, rt.seq.at($0$2, 0), rt.seq.at($0$2, 1))));
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([(("\\(A\\), " + rt.text("Ziel", "goal")) + " \\((5,\\; 7)\\)"), (("\\(Q\\), " + rt.text("Ziel", "goal")) + " \\((5,\\; 7)\\)"), (("\\(Q\\), " + rt.text("Ziel", "goal")) + " \\((2,\\; 4)\\)")], InvLandingVisual_selection(self));
let $__builder1$4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Hier liegt x", "x is here")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = SeqPlot(190, rt.text(("" + ("Punkt x bei ") + InvLandingVisual_five(self, self.first) + (", ") + InvLandingVisual_five(self, self.second)), ("" + ("Point x at ") + InvLandingVisual_five(self, self.first) + (", ") + InvLandingVisual_five(self, self.second))), ((context, size) => {
let scale = SeqScale(new rt.Range((-1.4), 3.4, true), new rt.Range((-1.4), 3.4, true), size, 20);
InvLandingVisual_axes(self, context, scale, [1, 2, 3], [1, 2, 3]);
if (showLine) {
Ctx_seqLine(context, SeqScale_point(scale, (-1.4), 1.7), SeqScale_point(scale, 3.4, (-0.7)), SeqColor_good(), 2, true);
}
$L1: for (const p$2 of rt.iter(hits)) {

Ctx_seqDot(context, SeqScale_point(scale, (rt.seq.at(p$2, 0) / 5), (rt.seq.at(p$2, 1) / 5)), SeqColor_good(), 4);
}
Ctx_seqDot(context, SeqScale_point(scale, (here[0] / 5), (here[1] / 5)), SeqColor_marker(), 6, true);
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder1$3 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.color(rt.v.font(rt.v.text(((self.choice === 0) ? rt.text("Hier landet Ax", "Ax lands here") : rt.text("Hier landet Qx", "Qx lands here"))), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1$2 = SeqPlot(190, rt.text(("" + ("Bildpunkt bei ") + InvLandingVisual_five(self, image[0]) + (", ") + InvLandingVisual_five(self, image[1])), ("" + ("Image point at ") + InvLandingVisual_five(self, image[0]) + (", ") + InvLandingVisual_five(self, image[1]))), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-4), 10, true), new rt.Range((-7), 19, true), size$2, 20);
InvLandingVisual_axes(self, context$2, scale$2, [5], [5, 10, 15]);
$L2: for (const end of rt.iter(landed)) {

Ctx_seqDot(context$2, SeqScale_point(scale$2, (end[0] / 5), (end[1] / 5)), rt.alpha(SeqColor_point(), 0.35), 2.5);
}
let target = SeqScale_point(scale$2, (aim[0] / 5), (aim[1] / 5));
rt.ctx.stroke(context$2, rt.paths.ellipse(rt.paths.empty(), rt.rect((target.x - 9), (target.y - 9), 18, 18)), SeqColor_good(), 3);
Ctx_seqDot(context$2, SeqScale_point(scale$2, (image[0] / 5), (image[1] / 5)), (hit ? SeqColor_good() : SeqColor_point()), 5.5);
}));
return rt.v.block($__builder0$4, $__builder1$2);
}));
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder2 = SeqSlider("x₁", InvLandingVisual_five(self, self.first), ({ get: (() => (self.first / 5)), set: (($0$3) => InvLandingVisual_move(self, Math.trunc(rt.round(($0$3 * 5))), self.second)) }), new rt.Range((-1), 3, true), 0.2);
let $__builder3 = SeqSlider("x₂", InvLandingVisual_five(self, self.second), ({ get: (() => (self.second / 5)), set: (($0$4) => InvLandingVisual_move(self, self.first, Math.trunc(rt.round(($0$4 * 5))))) }), new rt.Range((-1), 3, true), 0.2);
let $__builder4 = InvLandingVisual_status(self, image, hit, rt.seq.count(hits));
return rt.v.block($__builder0, $__builder1$4, $__builder2, $__builder3, $__builder4);
})), "success", hit, ((_u, now) => now));
return $__builder0$5;
}
export function InvLandingVisual_axes(self, context, scale, x, y) {
let origin = SeqScale_point(scale, 0, 0);
Ctx_seqLine(context, rt.point(0, origin.y), rt.point(scale.size.width, origin.y), rt.color.tertiary, 1.2);
Ctx_seqLine(context, rt.point(origin.x, 0), rt.point(origin.x, scale.size.height), rt.color.tertiary, 1.2);
$L1: for (const n of rt.iter(x)) {

Ctx_seqLabel(context, ("" + rt.int(n)), rt.point(SeqScale_x_2(scale, n), (scale.size.height - 9)));
}
$L2: for (const n$2 of rt.iter(y)) {

Ctx_seqLabel(context, ("" + rt.int(n$2)), rt.point((scale.left - 4), SeqScale_y_2(scale, n$2)), rt.unit.trailing);
}
}
export function InvLandingVisual_five(self, n) {
return rt.seqNumber((n / 5), 1);
}
export function InvLandingVisual_status(self, image, hit, hits) {
let place = ("" + "(" + InvLandingVisual_five(self, image[0]) + ("; ") + InvLandingVisual_five(self, image[1]) + (")"));
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return (hit ? SeqStatus(SeqStatus_Mood.good, rt.text("Getroffen. Jede andere Stelle landet woanders, das hier ist die einzige Lösung.", "Got it. Every other point lands elsewhere, this is the only solution.")) : SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("x landet bei ") + place + (". Schiebe, bis der blaue Punkt im grünen Ring liegt.")), ("" + ("x lands at ") + place + (". Move until the blue point is inside the green ring.")))));
break $W2; }
if (rt.eq(1, $s1)) {
let moved = ((rt.seq.count(rt.set(rt.seq.compactMap(self.trail, (() => { let $kp$ = (($k3) => rt.seq.first($k3)); return (($0) => rt.kp($kp$, $0)); })()))) > 1) && (rt.seq.count(rt.set(rt.seq.compactMap(self.trail, (() => { let $kp$$2 = (($k4) => rt.seq.last($k4)); return (($0$2) => rt.kp($kp$$2, $0$2)); })()))) > 1));
return (((rt.seq.count(self.trail) < 8) || (!moved)) ? SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("x landet bei ") + place + (". Schiebe beide Regler und achte auf die Spur.")), ("" + ("x lands at ") + place + (". Move both sliders and watch the trail.")))) : SeqStatus(SeqStatus_Mood.bad, rt.text("Alle Bildpunkte liegen auf einer Geraden. Das Ziel liegt daneben, du triffst es nie.", "All image points lie on one line. The goal is off that line, you will never hit it.")));
break $W2; }
{
if ((hits >= 3)) {
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + rt.int(hits) + (" verschiedene Punkte landen im selben Ziel, und sie liegen alle auf der grünen Geraden. Es gibt unendlich viele.")), ("" + rt.int(hits) + (" different points land on the same goal, and all of them lie on the green line. There are infinitely many."))));
}
return SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((hits === 0) ? rt.text(("" + ("x landet bei ") + place + (". Bring den Punkt in den grünen Ring.")), ("" + ("x lands at ") + place + (". Bring the point into the green ring."))) : rt.text(("" + ("Treffer bisher: ") + rt.int(hits) + (". Gibt es noch eine andere Stelle?")), ("" + ("Hits so far: ") + rt.int(hits) + (". Is there another point?")))));
break $W2; }
}
}
export const InvNearZeroVisual = rt.struct("InvNearZeroVisual", 'view', [{ n: "d", w: 'State', d: () => 4.0 }], { body: (self) => InvNearZeroVisual_body(self) });
export function InvNearZeroVisual_body(self) {
let tenth = Math.trunc(rt.round((self.d * 10)));
let det = (((2 * tenth) - 40) / 10);
let lost = (tenth === 20);
let close = ((!lost) && (Math.abs((tenth - 20)) <= 4));
let $__builder0$4 = SeqCard((() => {
let $__builder0 = SeqPlot(200, rt.text(("" + ("Spalten (2, 4) und (1, ") + rt.seqNumber(self.d, 1) + (") als Pfeile")), ("" + ("Columns (2, 4) and (1, ") + rt.seqNumber(self.d, 1) + (") as arrows"))), ((context, size) => {
let unit = ((size.height - 34) / 4.6);
let origin = rt.point(((size.width / 2) - unit), (size.height - 20));
let at = ((x, y) => rt.point((origin.x + (unit * x)), (origin.y - (unit * y))));
Ctx_seqLine(context, rt.point(0, origin.y), rt.point(size.width, origin.y), rt.color.tertiary, 1.2);
Ctx_seqLine(context, rt.point(origin.x, 0), rt.point(origin.x, size.height), rt.color.tertiary, 1.2);
$L1: for (const n of rt.iter(new rt.Range(1, 3, true))) {

Ctx_seqLabel(context, ("" + rt.int(n)), rt.point(at(n, 0).x, (origin.y + 10)));
}
$L2: for (const n$2 of rt.iter(new rt.Range(1, 4, true))) {

Ctx_seqLabel(context, ("" + rt.int(n$2)), rt.point(14, at(0, n$2).y), rt.unit.trailing);
}
Ctx_seqLine(context, at(0, 0), at(2.25, 4.5), rt.alpha(SeqColor_point(), 0.35), 1.5, true);
Ctx_invArrow(context, at(0, 0), at(2, 4), SeqColor_point());
Ctx_invArrow(context, at(0, 0), at(1, self.d), (lost ? SeqColor_bad() : SeqColor_marker()));
Ctx_seqLabel(context, rt.text("Spalte 1", "Column 1"), rt.point((at(2, 4).x + 10), (at(2, 4).y + 4)), rt.unit.leading, SeqColor_point(), 13, true);
let label = ((self.d > 2.05) ? rt.point((origin.x - 22), (at(0, Math.min(self.d, 3.6)).y - (unit * 0.45))) : rt.point((at(1, self.d).x + 14), Math.min((at(1, self.d).y + 4), (origin.y - 12))));
Ctx_seqLabel(context, rt.text("Spalte 2", "Column 2"), label, ((self.d > 2.05) ? rt.unit.trailing : rt.unit.leading), rt.color.ink, 13, true);
}));
let $__builder1$3 = InvPanel((() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(("ad − bc = " + rt.seqNumber(det, 1))), rt.appFont(16, "bold")), (lost ? SeqColor_bad() : rt.color.ink));
let $__builder1$2 = rt.v.frame(rt.v.hstack(undefined, 8, (() => {
let $__builder0$3 = InvSign("A⁻¹ =");
let $__builder1;
if (lost) {
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("gibt es nicht", "does not exist")), rt.appFont(17, "bold")), SeqColor_bad());
let $__builder3 = $__builder2;
$__builder1 = rt.v.either(0, $__builder3);
} else {
let $__builder4 = InvMatrix(rt.seq.map([[(self.d / det), ((-1) / det)], [((-4) / det), (2 / det)]], (($0) => rt.seq.map($0, (($0$2) => rt.seqNumber($0$2, 2))))), 62, undefined, undefined, ((_u, _u$2) => (close ? SeqColor_bad() : rt.color.ink)));
let $__builder5 = $__builder4;
$__builder1 = rt.v.either(1, $__builder5);
}
return rt.v.block($__builder0$3, $__builder1);
})), undefined, 64);
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder2$2 = SeqSlider(rt.text("Eintrag d", "Entry d"), ("d = " + rt.seqNumber(self.d, 1)), rt.binding(self, "d"), new rt.Range(0, 4, true), 0.1);
let $__builder3$2;
if (lost) {
let $__builder4$2 = SeqStatus(SeqStatus_Mood.bad, rt.text("Die beiden Spalten zeigen in dieselbe Richtung. ad − bc ist 0, durch 0 kann man nicht teilen.", "Both columns point in the same direction. ad − bc is 0, and you cannot divide by 0."));
let $__builder5$2 = $__builder4$2;
$__builder3$2 = rt.v.either(0, rt.v.either(0, $__builder5$2));
} else if (close) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Es gibt eine Inverse, aber ihr größter Eintrag hat den Betrag ") + rt.seqNumber((4 / Math.abs(det)), 1) + (". Um so viel kann ein Fehler von 1 einen Buchstaben verschieben.")), ("" + ("There is an inverse, but its largest entry has absolute value ") + rt.seqNumber((4 / Math.abs(det)), 1) + (". An error of 1 can shift a letter by that much."))));
let $__builder7 = $__builder6;
$__builder3$2 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Hier ist alles ruhig. Schiebe d langsam auf 2 zu.", "All is calm here. Move d slowly towards 2."));
let $__builder9 = $__builder8;
$__builder3$2 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1$3, $__builder2$2, $__builder3$2);
}));
return $__builder0$4;
}
export const InvRowLabVisual = rt.struct("InvRowLabVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "rows", w: 'State', d: () => [[2, 1, 1, 0], [1, 1, 0, 1]] }, { n: "moves", w: 'State', d: () => 0 }], { body: (self) => InvRowLabVisual_body(self) });
export const InvRowLabVisual_keys = rt.lazy(() => [InvKey_s(), InvKey_r(), InvKey_q()]);
export const InvRowLabVisual_titles = rt.lazy(() => ["I ↔ II", "I − II", "II − I", "I − 2·II", "II − 2·I", "II · (−1)"]);
export function InvRowLabVisual_start(index) {
let key = rt.seq.at(InvRowLabVisual_keys(), Math.min(Math.max(index, 0), (rt.seq.count(InvRowLabVisual_keys()) - 1)));
return [[key.a, key.b, 1, 0], [key.c, key.d, 0, 1]];
}
export function InvRowLabVisual_result(self, move) {
if (!((rt.seq.count(self.rows) === 2))) {
return self.rows;
}
let a = rt.seq.at(self.rows, 0); let b = rt.seq.at(self.rows, 1);
$W2: { const $s1 = move;
if (rt.eq(0, $s1)) {
return [b, a];
break $W2; }
if (rt.eq(1, $s1)) {
return [rt.seq.map(rt.seq.zip(a, b), (($0, $1) => ($0 - $1))), b];
break $W2; }
if (rt.eq(2, $s1)) {
return [a, rt.seq.map(rt.seq.zip(b, a), (($0$2, $1$2) => ($0$2 - $1$2)))];
break $W2; }
if (rt.eq(3, $s1)) {
return [rt.seq.map(rt.seq.zip(a, b), (($0$3, $1$3) => ($0$3 - (2 * $1$3)))), b];
break $W2; }
if (rt.eq(4, $s1)) {
return [a, rt.seq.map(rt.seq.zip(b, a), (($0$4, $1$4) => ($0$4 - (2 * $1$4))))];
break $W2; }
{
return [a, rt.seq.map(b, (($0$5) => (-$0$5)))];
break $W2; }
}
}
export function InvRowLabVisual_reset(self, index) {
self.choice = index;
self.rows = InvRowLabVisual_start(index);
self.moves = 0;
}
export function InvRowLabVisual_body(self) {
let key = rt.seq.at(InvRowLabVisual_keys(), Math.min(Math.max(self.choice, 0), (rt.seq.count(InvRowLabVisual_keys()) - 1)));
let left = rt.seq.map(self.rows, (($0) => [...rt.iter(rt.seq.prefix($0, 2))])); let right = rt.seq.map(self.rows, (($0$2) => [...rt.iter(rt.seq.suffix($0$2, 2))]));
let done = rt.eq(left, [[1, 0], [0, 1]]);
let dead = rt.seq.contains(left, [0, 0]);
let name = rt.seq.at(["S", "R", "Q"], Math.min(Math.max(self.choice, 0), 2));
let $__builder0$11 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = SeqChips(["\\(S\\)", "\\(R\\)", "\\(Q\\)"], ({ get: (() => self.choice), set: (($0$3) => InvRowLabVisual_reset(self, $0$3)) }));
let $__builder1 = rt.v.spacer(0);
let $__builder2 = null;
if ((self.moves > 0)) {
let $__builder3 = SeqResetButton((() => InvRowLabVisual_reset(self, self.choice)));
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe($__builder4);
} else {
$__builder2 = rt.v.maybe(null);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$6 = InvPanel((() => {
let $__builder0$5 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = rt.v.color(rt.v.font(rt.v.vstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.frame(rt.v.label("I"), undefined, 24);
let $__builder1$2 = rt.v.frame(rt.v.label("II"), undefined, 24);
return rt.v.block($__builder0$3, $__builder1$2);
})), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$3 = InvMatrix(rt.seq.map(self.rows, (($0$4) => rt.seq.map($0$4, invInt))), 34, 20, 2, ((row, column) => {
if ((column >= 2)) {
return (done ? SeqColor_good() : rt.color.ink);
}
if (!(rt.seq.contains(rt.seq.indices(self.rows), row) && rt.seq.contains(rt.seq.indices(rt.seq.at(self.rows, row)), column))) {
return rt.color.ink;
}
if ((dead && rt.eq(rt.seq.at(left, row), [0, 0]))) {
return SeqColor_bad();
}
return ((rt.seq.at(rt.seq.at(self.rows, row), column) === ((row === column) ? 1 : 0)) ? SeqColor_good() : SeqColor_point());
}));
return rt.v.block($__builder0$4, $__builder1$3);
}));
let $__builder1$4 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Prüfung: rechter Block mal ") + name + (" = linker Block")), ("" + ("Check: right block times ") + name + (" = left block")))), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder2$3 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$6 = InvMatrix(rt.seq.map(right, (($0$5) => rt.seq.map($0$5, invInt))), 24, 14);
let $__builder1$5 = InvSign("·");
let $__builder2$2 = InvMatrix(rt.seq.map(InvKey_rows(key), (($0$6) => rt.seq.map($0$6, invInt))), 24, 14);
let $__builder3$2 = InvSign("=");
let $__builder4$2 = InvMatrix(rt.seq.map(left, (($0$7) => rt.seq.map($0$7, invInt))), 24, 14);
return rt.v.block($__builder0$6, $__builder1$5, $__builder2$2, $__builder3$2, $__builder4$2);
}));
return rt.v.block($__builder0$5, $__builder1$4, $__builder2$3);
}));
let $__builder2$4 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$10 = rt.v.each(new rt.Range(0, 2, false), (($k1) => $k1), ((line) => {
let $__builder0$9 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$8 = rt.v.each(new rt.Range(0, 3, false), (($k2) => $k2), ((column$2) => {
let move = ((3 * line) + column$2);
let next = InvRowLabVisual_result(self, move);
let $__builder0$7 = SeqButton(rt.seq.at(InvRowLabVisual_titles(), move), undefined, ((!done) && rt.seq.every(next, (($0$8) => rt.seq.every($0$8, (($0$9) => (Math.abs($0$9) <= 99)))))), (() => {
if (!(!rt.eq(self.rows, next))) {
return;
}
self.rows = next;
(self.moves = (self.moves + 1));
}));
return $__builder0$7;
}));
return $__builder0$8;
}));
return $__builder0$9;
}));
return $__builder0$10;
}));
let $__builder3$3;
if (done) {
let $__builder4$3 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Links steht E, rechts steht die Inverse von ") + name + (". Gebraucht: ") + rt.int(self.moves) + (" Züge.")), ("" + ("E is on the left, the inverse of ") + name + (" is on the right. Moves used: ") + rt.int(self.moves) + ".")));
let $__builder5 = $__builder4$3;
$__builder3$3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if (dead) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Links ist eine Nullzeile entstanden. Von hier kommst du nie zu E, also hat ") + name + (" keine Inverse.")), ("" + ("A zero row has appeared on the left. You can never reach E from here, so ") + name + (" has no inverse."))));
let $__builder7 = $__builder6;
$__builder3$3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, ((self.moves === 0) ? rt.text("Ziel: Links soll E stehen. Welcher Zug macht den ersten Eintrag passend?", "Goal: E on the left. Which move fixes the first entry?") : rt.text(("" + ("Züge bisher: ") + rt.int(self.moves) + (". Grüne Einträge links stimmen schon mit E überein.")), ("" + ("Moves so far: ") + rt.int(self.moves) + (". Green entries on the left already agree with E.")))));
let $__builder9 = $__builder8;
$__builder3$3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0$2, $__builder1$6, $__builder2$4, $__builder3$3);
})), "success", done, ((_u, now) => now)), "selection", self.moves);
return $__builder0$11;
}
export const InvTwoKeysVisual = rt.struct("InvTwoKeysVisual", 'view', [{ n: "steps", w: 'State', d: () => [] }], { body: (self) => InvTwoKeysVisual_body(self) });
export const InvTwoKeysVisual_names = rt.lazy(() => ["S⁻¹", "P⁻¹"]);
export function InvTwoKeysVisual_apply(step, v) {
return ((step === 0) ? InvKey_callAsFunction(InvKey_sInverse(), v[0], v[1]) : InvKey_callAsFunction(InvKey_pInverse(), v[0], v[1]));
}
export function InvTwoKeysVisual_body(self) {
let used = [...rt.iter(rt.seq.prefix(self.steps, 2))];
let values = rt.seq.reduceInto(used, [[79, 25]], ((list, step) => {
{ let $c1, last; if (($c1 = rt.seq.last(list.v), true) && $c1 != null && (last = $c1, true)) {
(list.v = rt.seq.append(list.v, InvTwoKeysVisual_apply(step, last)));
} }
}));
let final$ = (rt.seq.last(values) ?? [79, 25]);
let finished = (rt.seq.count(used) === 2);
let solved = rt.eq(final$, [4, 21]);
let $__builder0$8 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$3 = InvPanel((() => {
let $__builder0$2 = rt.v.a11yChildren(rt.v.lineLimit(rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Nachricht", "Message")), rt.appFont(15, "semibold")), rt.color.ink);
let $__builder1 = InvTwoKeysVisual_tag(self, "S", SeqColor_point());
let $__builder2 = InvTwoKeysVisual_tag(self, "P", SeqColor_point());
let $__builder3 = rt.v.color(rt.v.font(rt.v.label("(79, 25)"), rt.appFont(16, "bold")), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), 1), "combine");
return $__builder0$2;
}));
let $__builder1$4 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$4 = InvTwoKeysVisual_row(self, rt.text("Angekommen", "Received"), [79, 25], rt.color.ink);
let $__builder1$3 = rt.v.each(new rt.Range(0, 2, false), (($k2) => $k2), ((index) => {
let $__builder0$5;
if ((index < rt.seq.count(used)) && ((index + 1) < rt.seq.count(values))) {
let $__builder1$2 = InvTwoKeysVisual_row(self, (rt.text("nach ", "after ") + rt.seq.at(InvTwoKeysVisual_names(), ((rt.seq.at(used, index) === 0) ? 0 : 1))), rt.seq.at(values, (index + 1)), ((index === 1) ? (solved ? SeqColor_good() : SeqColor_bad()) : rt.color.ink));
let $__builder2$2 = $__builder1$2;
$__builder0$5 = rt.v.either(0, $__builder2$2);
} else {
let $__builder3$2 = InvTwoKeysVisual_row(self, "…", null, rt.color.tertiary);
let $__builder4 = $__builder3$2;
$__builder0$5 = rt.v.either(1, $__builder4);
}
return $__builder0$5;
}));
return rt.v.block($__builder0$4, $__builder1$3);
}));
let $__builder2$4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$7 = rt.v.each(new rt.Range(0, 2, false), (($k3) => $k3), ((step$2) => {
let $__builder0$6 = SeqButton((rt.text("mal ", "times ") + rt.seq.at(InvTwoKeysVisual_names(), step$2)), undefined, ((!finished) && (!rt.seq.contains(used, step$2))), (() => self.steps = rt.seq.concat(used, [step$2])));
return $__builder0$6;
}));
let $__builder1$5 = null;
if ((!rt.seq.isEmpty(used))) {
let $__builder2$3 = SeqResetButton((() => self.steps = []));
let $__builder3$3 = $__builder2$3;
$__builder1$5 = rt.v.maybe($__builder3$3);
} else {
$__builder1$5 = rt.v.maybe(null);
}
return rt.v.block($__builder0$7, $__builder1$5);
}));
let $__builder3$4;
if ((!finished)) {
let $__builder4$2 = SeqStatus(SeqStatus_Mood.neutral, (rt.seq.isEmpty(used) ? rt.text("Beim Verschlüsseln kam erst S, dann P. Womit fängst du an?", "Encryption used S first, then P. Where do you start?") : rt.text("Jetzt fehlt noch die andere Inverse.", "Now the other inverse is still missing.")));
let $__builder5 = $__builder4$2;
$__builder3$4 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if (solved) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("(4, 21) heißt DU. Der zuletzt benutzte Schlüssel P musste zuerst weg.", "(4, 21) reads DU. The key used last, P, had to go first."));
let $__builder7 = $__builder6;
$__builder3$4 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, rt.text("Das sind keine Buchstaben. Zwischen S⁻¹ und S steckt noch P, deshalb hebt sich nichts auf. Probiere die andere Reihenfolge.", "These are not letters. P still sits between S⁻¹ and S, so nothing cancels. Try the other order."));
let $__builder9 = $__builder8;
$__builder3$4 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0$3, $__builder1$4, $__builder2$4, $__builder3$4);
})), "success", solved, ((_u, now) => now));
return $__builder0$8;
}
export function InvTwoKeysVisual_tag(self, key, color) {
return rt.v.hstack(undefined, 4, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.icon("arrow.right"), rt.systemFont(11, "bold")), rt.color.secondary);
let $__builder1 = rt.v.background(rt.v.frame(rt.v.color(rt.v.font(rt.v.text(key), rt.appFont(15, "bold")), rt.color.white), 26, 26), rt.v.fill(rt.v.rounded(7), color));
let $__builder2 = null;
if ((key === "P")) {
let $__builder3 = rt.v.color(rt.v.font(rt.v.icon("arrow.right"), rt.systemFont(11, "bold")), rt.color.secondary);
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe($__builder4);
} else {
$__builder2 = rt.v.maybe(null);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
}
export function InvTwoKeysVisual_row(self, title, value, color) {
return rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.pad(rt.v.frame(rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = null;
{ let $c1, value$2; if (($c1 = value, true) && $c1 != null && (value$2 = $c1, true)) {
let $__builder3 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(invPair(value$2)), rt.appFont(17, "bold"))), color);
let $__builder4 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(((rt.seq.contains(new rt.Range(1, 26, true), value$2[0]) && rt.seq.contains(new rt.Range(1, 26, true), value$2[1])) ? (invLetter(value$2[0]) + invLetter(value$2[1])) : "")), rt.appFont(18, "display")), color), 44, undefined, rt.al.trailing);
let $__builder5 = rt.v.block($__builder3, $__builder4);
$__builder2 = rt.v.maybe($__builder5);
} else {
$__builder2 = rt.v.maybe(null);
} }
return rt.v.block($__builder0, $__builder1, $__builder2);
})), undefined, 26), "horizontal", 12), "vertical", 7), rt.v.fill(rt.v.rounded(12), rt.color.background)), "combine");
}
export const InvParameterVisual = rt.struct("InvParameterVisual", 'view', [{ n: "quarter", w: 'State', d: () => 4 }, { n: "foundZero", w: 'State', d: () => false }, { n: "foundTwo", w: 'State', d: () => false }], { body: (self) => InvParameterVisual_body(self) });
export function InvParameterVisual_body(self) {
let t = (self.quarter / 4);
let pivot = (t * (2 - t));
let lost = ((self.quarter === 0) || (self.quarter === 8));
let count = ((self.foundZero ? 1 : 0) + (self.foundTwo ? 1 : 0));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text(("" + ("Letzter Pivot in Abhängigkeit von t, gerade ") + rt.seqNumber(pivot, 4)), ("" + ("Last pivot depending on t, now ") + rt.seqNumber(pivot, 4))), ((context, size) => {
let scale = SeqScale(new rt.Range((-1.2), 3.2, true), new rt.Range((-3.6), 1.6, true), size);
Ctx_seqAxes(context, scale, [(-1), 0, 1, 2, 3], [(-3), (-2), (-1), 1]);
Ctx_seqLine(context, SeqScale_point(scale, (-1.2), 0), SeqScale_point(scale, 3.2, 0), rt.color.secondary, 1.6);
Ctx_seqLabel(context, "0", rt.point((scale.left - 6), SeqScale_y_2(scale, 0)), rt.unit.trailing);
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.stride((-1.05), 3.05, 0.05, true), (($0) => SeqScale_point(scale, $0, ($0 * (2 - $0)))))));
rt.ctx.stroke(context, curve, SeqColor_point(), 3);
if (self.foundZero) {
Ctx_seqDot(context, SeqScale_point(scale, 0, 0), SeqColor_bad(), 5);
}
if (self.foundTwo) {
Ctx_seqDot(context, SeqScale_point(scale, 2, 0), SeqColor_bad(), 5);
}
Ctx_seqDot(context, SeqScale_point(scale, t, pivot), (lost ? SeqColor_bad() : SeqColor_marker()), 6, true);
}));
let $__builder1$2 = InvPanel((() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text((rt.text("Stufenform für t = ", "Echelon form for t = ") + rt.seqNumber(t))), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = InvMatrix(rt.seq.map([[1, 0, t], [0, 1, (1 - (2 * t))], [0, 0, pivot]], (($0$2) => rt.seq.map($0$2, (($0$3) => rt.seqNumber($0$3, 4))))), 72, undefined, undefined, ((row, column) => {
if (!((row === column))) {
return rt.color.ink;
}
return (((row === 2) && lost) ? SeqColor_bad() : SeqColor_good());
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Regler t", "Parameter t"), ("t = " + rt.seqNumber(t)), ({ get: (() => (self.quarter / 4)), set: (($0$4) => InvParameterVisual_set(self, Math.trunc(rt.round(($0$4 * 4))))) }), new rt.Range((-1), 3, true), 0.25);
let $__builder3;
if ((self.quarter === 0)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.bad, rt.text("Nullzeile, nur zwei Pivots. WAL und WEH ergeben denselben Geheimtext (23, 59, 13).", "Zero row, only two pivots. WAL and WEH give the same ciphertext (23, 59, 13)."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((self.quarter === 8)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text("Nullzeile, nur zwei Pivots. Der Vektor (−2, 3, 1) wird auf 0 geschickt, also gibt es keine Inverse.", "Zero row, only two pivots. The vector (−2, 3, 1) is sent to 0, so there is no inverse."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(((count === 2) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (rt.text("Drei Pivots, der Schlüssel ist invertierbar.", "Three pivots, the key is invertible.") + ((count === 2) ? rt.text(" Nur t = 0 und t = 2 machen ihn kaputt.", " Only t = 0 and t = 2 break it.") : rt.text(("" + (" Kaputte Werte gefunden: ") + rt.int(count) + (" von 2.")), ("" + (" Broken values found: ") + rt.int(count) + (" of 2."))))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "light", lost, ((_u, now) => now));
return $__builder0$3;
}
export function InvParameterVisual_set(self, value) {
self.quarter = value;
if ((value === 0)) {
self.foundZero = true;
}
if ((value === 8)) {
self.foundTwo = true;
}
}
