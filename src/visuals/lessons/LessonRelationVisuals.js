// Erzeugt mit `npm run port-visuals` aus LessonRelationVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const RelPair = rt.struct("RelPair", 'plain', [{ n: "a" }, { n: "b" }]);
export function RelPair_text(self) {
return ("" + "(" + rt.int(self.a) + (", ") + rt.int(self.b) + (")"));
}
export function RelPair_isLoop(self) {
return (self.a === self.b);
}
export const RelGrid = rt.struct("RelGrid", 'view', [{ n: "count" }, { n: "cell" }, { n: "isOn" }, { n: "color", d: () => ((_u) => SeqColor_point()) }, { n: "onTap", d: () => null }], { body: (self) => RelGrid_body(self) });
export function RelGrid_body(self) {
let $__builder0$7 = rt.v.vstack(undefined, 3, (() => {
let $__builder0$4 = rt.v.each(rt.seq.reversed(new rt.Range(1, self.count, true)), (($k1) => $k1), ((b) => {
let $__builder0$3 = rt.v.hstack(undefined, 3, (() => {
let $__builder0 = RelGrid_label(self, b);
let $__builder1 = rt.v.each(new rt.Range(1, self.count, true), (($k2) => $k2), ((a) => {
let $__builder0$2 = RelGrid_field(self, RelPair(a, b));
return $__builder0$2;
}));
return rt.v.block($__builder0, $__builder1);
}));
return $__builder0$3;
}));
let $__builder1$3 = rt.v.hstack(undefined, 3, (() => {
let $__builder0$5 = rt.v.frame(rt.color.clear, 16, 16);
let $__builder1$2 = rt.v.each(new rt.Range(1, self.count, true), (($k3) => $k3), ((a$2) => {
let $__builder0$6 = rt.v.frame(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(a$2))), rt.appFont(12, "bold")), rt.color.secondary), self.cell, 16);
return $__builder0$6;
}));
return rt.v.block($__builder0$5, $__builder1$2);
}));
return rt.v.block($__builder0$4, $__builder1$3);
}));
return $__builder0$7;
}
export function RelGrid_label(self, b) {
return rt.v.frame(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(b))), rt.appFont(12, "bold")), rt.color.secondary), 16);
}
export function RelGrid_field(self, pair) {
let on = self.isOn(pair);
let shape = rt.v.rounded(8);
let box = rt.v.frame(rt.v.overlayOf(rt.v.overlay(rt.v.fill(shape, (RelPair_isLoop(pair) ? rt.color.accentSoft : rt.color.card)), rt.v.stroke(shape, rt.color.border)), undefined, (() => {
let $__builder0 = null;
if (on) {
let $__builder1 = rt.v.frame(rt.v.fill(rt.v.circle(), self.color(pair)), (self.cell * 0.46), (self.cell * 0.46));
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
}
return $__builder0;
})), self.cell, self.cell);
let value = (on ? rt.text("gehört dazu", "included") : rt.text("gehört nicht dazu", "not included"));
let $__builder0$2;
{ let $c1, onTap; if (($c1 = self.onTap, true) && $c1 != null && (onTap = $c1, true)) {
let $__builder1$2 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => onTap(pair)))), (() => {
let $__builder0$3 = box;
return $__builder0$3;
})), RelPair_text(pair)), value);
let $__builder2$2 = $__builder1$2;
$__builder0$2 = rt.v.either(0, $__builder2$2);
} else {
let $__builder3 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.a11yChildren(box), RelPair_text(pair)), value);
let $__builder4 = $__builder3;
$__builder0$2 = rt.v.either(1, $__builder4);
} }
return $__builder0$2;
}
export function Ctx_relTip(self, tip, angle, color) {
let length = 9;
let path = rt.paths.empty();
(path = rt.paths.move(path, tip));
(path = rt.paths.line(path, rt.point((tip.x - (length * Math.cos((angle - 0.45)))), (tip.y - (length * Math.sin((angle - 0.45)))))));
(path = rt.paths.line(path, rt.point((tip.x - (length * Math.cos((angle + 0.45)))), (tip.y - (length * Math.sin((angle + 0.45)))))));
(path = rt.paths.close(path));
rt.ctx.fill(self, path, color);
}
export function Ctx_relArrow(self, a, b, radius, shift = 0, color, width = 2) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.max(1, Math.sqrt(((dx * dx) + (dy * dy))));
let ux = (dx / length); let uy = (dy / length);
let start = rt.point(((a.x + (ux * (radius + 2))) - (uy * shift)), ((a.y + (uy * (radius + 2))) + (ux * shift)));
let end = rt.point(((b.x - (ux * (radius + 3))) - (uy * shift)), ((b.y - (uy * (radius + 3))) + (ux * shift)));
let stop = rt.point((end.x - (ux * 6)), (end.y - (uy * 6)));
Ctx_seqLine(self, start, stop, color, width);
Ctx_relTip(self, end, Math.atan2(uy, ux), color);
}
export function Ctx_relLoop(self, p, from, radius, color) {
let angle = Math.atan2((p.y - from.y), (p.x - from.x));
let r = 9;
let center = rt.point((p.x + (Math.cos(angle) * (radius + 5))), (p.y + (Math.sin(angle) * (radius + 5))));
rt.ctx.stroke(self, rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - r), (center.y - r), (2 * r), (2 * r))), color, 2);
}
export function Ctx_relNode(self, text, p, radius, color, ink = rt.color.white, ring = null) {
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((p.x - radius), (p.y - radius), (2 * radius), (2 * radius)));
rt.ctx.fill(self, circle, color);
{ let $c1, ring$2; if (($c1 = ring, true) && $c1 != null && (ring$2 = $c1, true)) {
rt.ctx.stroke(self, circle, ring$2, 2);
} }
Ctx_seqLabel(self, text, p, undefined, ink, (radius * 0.95), true);
}
export const RelArrows = rt.struct("RelArrows", 'view', [{ n: "count" }, { n: "pairs" }, { n: "height" }, { n: "marked", d: () => rt.set([]) }], { body: (self) => RelArrows_body(self) });
export function RelArrows_position(self, k, size) {
let start = ((self.count === 4) ? ((-Math.PI) * 0.75) : ((-Math.PI) / 2));
let angle = (start + ((((k - 1) * 2) * Math.PI) / self.count));
let r = ((self.count === 4) ? 57 : 50);
return rt.point(((size.width / 2) + (r * Math.cos(angle))), (((size.height / 2) + (r * Math.sin(angle))) + ((self.count === 3) ? 8 : 0)));
}
export function RelArrows_body(self) {
let $__builder0 = SeqPlot(self.height, rt.text(("" + ("Pfeilbild mit ") + rt.int(rt.seq.count(self.pairs)) + (" Pfeilen")), ("" + ("Arrow diagram with ") + rt.int(rt.seq.count(self.pairs)) + (" arrows"))), ((context, size) => {
let middle = rt.point((size.width / 2), ((size.height / 2) + ((self.count === 3) ? 8 : 0)));
$L1: for (const pair of rt.iter(self.pairs)) {

let color = (rt.seq.contains(self.marked, pair) ? SeqColor_bad() : SeqColor_point());
let a = RelArrows_position(self, pair.a, size); let b = RelArrows_position(self, pair.b, size);
if (RelPair_isLoop(pair)) {
Ctx_relLoop(context, a, middle, 13, color);
} else {
let both = rt.seq.contains(self.pairs, RelPair(pair.b, pair.a));
Ctx_relArrow(context, a, b, 13, (both ? 5 : 0), color);
}
}
$L2: for (const k of rt.iter(new rt.Range(1, self.count, true))) {

Ctx_relNode(context, ("" + rt.int(k)), RelArrows_position(self, k, size), 13, rt.color.card, rt.color.ink, rt.color.secondary);
}
}));
return $__builder0;
}
export const RelDiceVisual = rt.struct("RelDiceVisual", 'view', [{ n: "choice", w: 'State', d: () => (-1) }, { n: "seen", w: 'State', d: () => rt.set([]) }], { body: (self) => RelDiceVisual_body(self) });
export const RelDiceVisual_names = rt.lazy(() => ["A", "B", "C"]);
export const RelDiceVisual_faces = rt.lazy(() => [[2, 4, 9], [1, 6, 8], [3, 5, 7]]);
export function RelDiceVisual_answer(self, k) {
return ((k + 2) % 3);
}
export function RelDiceVisual_body(self) {
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(RelDiceVisual_names(), (($0) => (rt.text("Würfel ", "Die ") + $0))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
(($t1) => (self.seen = $t1[0], $t1[1]))(rt.sets.insert(self.seen, $0$2));
}) }));
let $__builder1$2 = rt.v.hstack(0, 12, (() => {
let $__builder0$2 = RelDiceVisual_table(self);
let $__builder1 = RelDiceVisual_circle(self);
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqStatus(((rt.seq.count(self.seen) === 3) ? SeqStatus_Mood.good : ((self.choice < 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), RelDiceVisual_status(self));
return rt.v.block($__builder0, $__builder1$2, $__builder2);
})), "selection", self.choice);
return $__builder0$3;
}
export function RelDiceVisual_status(self) {
if (!((self.choice >= 0))) {
return rt.text("Such dir den besten Würfel aus. Ich wähle danach.", "Pick the best die. I choose after you.");
}
let mine = rt.seq.at(RelDiceVisual_names(), RelDiceVisual_answer(self, self.choice)); let yours = rt.seq.at(RelDiceVisual_names(), self.choice);
if ((rt.seq.count(self.seen) === 3)) {
return rt.text("Jeder Würfel wird von einem anderen geschlagen. Die Pfeile laufen im Kreis, einen besten gibt es nicht.", "Every die is beaten by another one. The arrows run in a circle, there is no best die.");
}
return rt.text(("" + ("Du nimmst ") + yours + (", ich nehme ") + mine + (" und gewinne auf 5 von 9 Feldern. Probiere einen anderen.")), ("" + ("You take ") + yours + (", I take ") + mine + (" and win on 5 of 9 fields. Try another one.")));
}
export function RelDiceVisual_table(self) {
let yours = ((self.choice < 0) ? [] : rt.seq.at(RelDiceVisual_faces(), self.choice)); let mine = ((self.choice < 0) ? [] : rt.seq.at(RelDiceVisual_faces(), RelDiceVisual_answer(self, self.choice)));
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.pad(rt.v.vstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.hstack(undefined, 4, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(((self.choice < 0) ? "" : (rt.text("ich: ", "me: ") + rt.seq.at(RelDiceVisual_names(), RelDiceVisual_answer(self, self.choice))))), rt.appFont(12, "bold")), SeqColor_bad()), 44, 30);
let $__builder1 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((j) => {
let $__builder0$2 = rt.v.frame(rt.v.color(rt.v.font(rt.v.label(((self.choice < 0) ? "?" : ("" + rt.int(rt.seq.at(mine, j))))), rt.appFont(16, "bold")), SeqColor_bad()), 42, 30);
return $__builder0$2;
}));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$4 = rt.v.each(new rt.Range(0, 3, false), (($k2) => $k2), ((i) => {
let $__builder0$8 = rt.v.hstack(undefined, 4, (() => {
let $__builder0$5 = rt.v.pad(rt.v.frame(rt.v.color(rt.v.hstack(undefined, 5, (() => {
let $__builder0$4 = null;
if (((i === 1) && (self.choice >= 0))) {
let $__builder1$2 = rt.v.font(rt.v.text(rt.text("du", "you")), rt.appFont(12, "bold"));
let $__builder2 = $__builder1$2;
$__builder0$4 = rt.v.maybe($__builder2);
} else {
$__builder0$4 = rt.v.maybe(null);
}
let $__builder3 = rt.v.font(rt.v.label(((self.choice < 0) ? "?" : ("" + rt.int(rt.seq.at(yours, i))))), rt.appFont(16, "bold"));
return rt.v.block($__builder0$4, $__builder3);
})), SeqColor_point()), 44, 40, rt.al.trailing), "trailing", 0);
let $__builder1$3 = rt.v.each(new rt.Range(0, 3, false), (($k3) => $k3), ((j$2) => {
let isMine = ((self.choice >= 0) && (rt.seq.at(mine, j$2) > rt.seq.at(yours, i)));
let $__builder0$7 = rt.v.frame(rt.v.overlayOf(rt.v.fill(rt.v.rounded(9), ((self.choice < 0) ? rt.color.card : (isMine ? rt.alpha(SeqColor_bad(), 0.85) : SeqColor_point()))), undefined, (() => {
let $__builder0$6 = rt.v.color(rt.v.font(rt.v.text(((self.choice < 0) ? "" : (isMine ? rt.text("ich", "me") : rt.text("du", "you")))), rt.appFont(13, "bold")), rt.color.white);
return $__builder0$6;
})), 42, 40);
return $__builder0$7;
}));
return rt.v.block($__builder0$5, $__builder1$3);
}));
return $__builder0$8;
}));
return rt.v.block($__builder0$3, $__builder1$4);
})), "vertical", 8), "trailing", 8), rt.v.fill(rt.v.rounded(16), rt.color.headerTint)), "ignore"), ((self.choice < 0) ? rt.text("Noch kein Würfel gewählt", "No die chosen yet") : rt.text("Von neun Feldern gewinnst du vier und ich fünf", "Of nine fields you win four and I win five")));
}
export function RelDiceVisual_circle(self) {
return SeqPlot(178, rt.text(("" + ("Pfeil vom Sieger zum Verlierer, ") + rt.int(rt.seq.count(self.seen)) + (" von 3 Duellen gespielt")), ("" + ("Arrow from winner to loser, ") + rt.int(rt.seq.count(self.seen)) + (" of 3 duels played"))), ((context, size) => {
let spots = [rt.point((size.width / 2), 38), rt.point((size.width - 24), 116), rt.point(24, 116)];
$L1: for (const loser of rt.iter(self.seen)) {

let winner = RelDiceVisual_answer(self, loser);
Ctx_relArrow(context, rt.seq.at(spots, winner), rt.seq.at(spots, loser), 17, undefined, SeqColor_bad(), 3);
}
$L2: for (const k of rt.iter(new rt.Range(0, 3, false))) {

Ctx_relNode(context, rt.seq.at(RelDiceVisual_names(), k), rt.seq.at(spots, k), 17, ((k === self.choice) ? SeqColor_point() : rt.color.card), ((k === self.choice) ? rt.color.white : rt.color.ink), ((k === self.choice) ? null : rt.color.secondary));
}
Ctx_seqLabel(context, rt.text("Pfeil: schlägt", "arrow: beats"), rt.point((size.width / 2), (size.height - 16)), undefined, undefined, 11, true);
}));
}
export const RelViewsVisual = rt.struct("RelViewsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "marks", w: 'State', d: () => rt.set([]) }], { body: (self) => RelViewsVisual_body(self) });
export const RelViewsVisual_titles = rt.lazy(() => ["\\(a \\mid b\\)", "\\(a < b\\)", "\\(a + b = 5\\)"]);
export function RelViewsVisual_holds(self, p) {
return rt.seq.at([((p.b % p.a) === 0), (p.a < p.b), ((p.a + p.b) === 5)], self.choice);
}
export function RelViewsVisual_pairs(self) {
return rt.set(rt.seq.map(self.marks, (($0) => RelPair(Math.trunc($0 / 10), ($0 % 10)))));
}
export const RelViewsVisual_all = rt.lazy(() => rt.seq.flatMap(new rt.Range(1, 4, true), ((a) => rt.seq.map(new rt.Range(1, 4, true), (($0) => RelPair(a, $0))))));
export function RelViewsVisual_body(self) {
let pairs = RelViewsVisual_pairs(self);
let wrong = rt.seq.filter(RelViewsVisual_all(), (($0) => (rt.seq.contains(pairs, $0) && (!RelViewsVisual_holds(self, $0)))));
let missing = rt.seq.filter(RelViewsVisual_all(), (($0$2) => ((!rt.seq.contains(pairs, $0$2)) && RelViewsVisual_holds(self, $0$2))));
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(RelViewsVisual_titles(), ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.marks = rt.set([]);
}) }));
let $__builder1$2 = rt.v.hstack(0, 10, (() => {
let $__builder0$2 = RelGrid(4, 38, (($0$4) => rt.seq.contains(pairs, $0$4)), (($0$5) => (RelViewsVisual_holds(self, $0$5) ? SeqColor_point() : SeqColor_bad())), ((pair) => {
let key = ((pair.a * 10) + pair.b);
if (rt.seq.contains(self.marks, key)) {
(($t1) => (self.marks = $t1[0], $t1[1]))(rt.sets.remove(self.marks, key));
} else {
(($t2) => (self.marks = $t2[0], $t2[1]))(rt.sets.insert(self.marks, key));
}
}));
let $__builder1 = RelArrows(4, pairs, 164, rt.set(wrong));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text((("R = {" + rt.seq.joined(rt.seq.map(rt.seq.filter(RelViewsVisual_all(), (($0$6) => rt.seq.contains(pairs, $0$6))), (() => { let $kp$ = (($k3) => RelPair_text($k3)); return (($0$7) => rt.kp($kp$, $0$7)); })()), ", ")) + "}")), rt.appFont(15, "semibold")), rt.color.ink), false, true);
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqStatus((rt.seq.isEmpty(wrong) ? (rt.seq.isEmpty(missing) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral) : SeqStatus_Mood.bad), RelViewsVisual_status(self, wrong, missing));
let $__builder1$3 = null;
if ((!rt.seq.isEmpty(self.marks))) {
let $__builder2$2 = SeqResetButton((() => self.marks = rt.set([])));
let $__builder3 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3$2);
})), "selection", self.marks);
return $__builder0$4;
}
export function RelViewsVisual_status(self, wrong, missing) {
{ let $c1, bad; if (($c1 = rt.seq.first(wrong), true) && $c1 != null && (bad = $c1, true)) {
let a = bad.a; let b = bad.b;
return rt.seq.at([rt.text(("" + RelPair_text(bad) + (" gehört nicht dazu: ") + rt.int(b) + (" ist kein Vielfaches von ") + rt.int(a) + (". Achte auf die Reihenfolge.")), ("" + RelPair_text(bad) + (" does not belong: ") + rt.int(b) + (" is not a multiple of ") + rt.int(a) + (". Mind the order."))), rt.text(("" + RelPair_text(bad) + (" gehört nicht dazu, denn ") + rt.int(a) + (" ist nicht kleiner als ") + rt.int(b) + "."), ("" + RelPair_text(bad) + (" does not belong, because ") + rt.int(a) + (" is not less than ") + rt.int(b) + ".")), rt.text(("" + RelPair_text(bad) + (" gehört nicht dazu, denn ") + rt.int(a) + (" + ") + rt.int(b) + (" = ") + rt.int((a + b)) + "."), ("" + RelPair_text(bad) + (" does not belong, because ") + rt.int(a) + (" + ") + rt.int(b) + (" = ") + rt.int((a + b)) + "."))], self.choice);
} }
if (rt.seq.isEmpty(self.marks)) {
return rt.text("Das Feld über a in Höhe b steht für das Paar (a, b). Tippe alle an, die passen.", "The field above a at height b stands for the pair (a, b). Tap all that fit.");
}
if ((!rt.seq.isEmpty(missing))) {
return ((rt.seq.count(missing) === 1) ? rt.text("Bis hierher richtig. Ein Paar fehlt noch.", "Correct so far. One pair is still missing.") : rt.text(("" + ("Bis hierher richtig. Es fehlen noch ") + rt.int(rt.seq.count(missing)) + (" Paare.")), ("" + ("Correct so far. ") + rt.int(rt.seq.count(missing)) + (" pairs are still missing."))));
}
return rt.seq.at([rt.text("Vollständig, 8 Paare. Alle vier Schleifen sind dabei, denn jede Zahl teilt sich selbst.", "Complete, 8 pairs. All four loops are there, because every number divides itself."), rt.text("Vollständig, 6 Paare. Alle Punkte liegen über der Diagonalen, kein Pfeil hat einen Rückpfeil.", "Complete, 6 pairs. All points lie above the diagonal, no arrow has a reverse arrow."), rt.text("Vollständig, 4 Paare. Zu jedem Pfeil gibt es den Rückpfeil.", "Complete, 4 pairs. Every arrow has its reverse arrow.")], self.choice);
}
export const RelBuildVisual = rt.struct("RelBuildVisual", 'view', [{ n: "goal", w: 'State', d: () => 0 }, { n: "marks", w: 'State', d: () => rt.set([]) }], { body: (self) => RelBuildVisual_body(self) });
export const RelBuildVisual_all = rt.lazy(() => rt.seq.flatMap(new rt.Range(1, 3, true), ((a) => rt.seq.map(new rt.Range(1, 3, true), (($0) => RelPair(a, $0))))));
export function RelBuildVisual_pairs(self) {
return rt.set(rt.seq.map(self.marks, (($0) => RelPair(Math.trunc($0 / 10), ($0 % 10)))));
}
export const RelBuildVisual_wanted = rt.lazy(() => [[true, true, null, false], [false, true, null, true], [null, false, false, null], [true, true, true, null]]);
export function RelBuildVisual_goals(self) {
return [rt.text("reflexiv und symmetrisch, aber nicht transitiv", "reflexive and symmetric, but not transitive"), rt.text("symmetrisch und transitiv, aber nicht reflexiv", "symmetric and transitive, but not reflexive"), rt.text("weder symmetrisch noch antisymmetrisch", "neither symmetric nor antisymmetric"), rt.text("reflexiv, symmetrisch und antisymmetrisch", "reflexive, symmetric and antisymmetric")];
}
export const RelBuildVisual_Check = rt.struct("RelBuildVisual_Check", 'plain', [{ n: "name" }, { n: "holds" }, { n: "note" }, { n: "marked", d: () => [] }]);
export function RelBuildVisual_checks(self, r) {
let lonely = rt.seq.firstWhere(new rt.Range(1, 3, true), (($0) => (!rt.seq.contains(r, RelPair($0, $0)))));
let oneWay = rt.seq.firstWhere(RelBuildVisual_all(), (($0$2) => (rt.seq.contains(r, $0$2) && (!rt.seq.contains(r, RelPair($0$2.b, $0$2.a))))));
let both = rt.seq.firstWhere(RelBuildVisual_all(), (($0$3) => ((($0$3.a < $0$3.b) && rt.seq.contains(r, $0$3)) && rt.seq.contains(r, RelPair($0$3.b, $0$3.a)))));
let gap = null;
$L1: for (const p of rt.iter(RelBuildVisual_all())) {
 if (!((rt.seq.contains(r, p) && rt.eq(gap, null)))) continue;
$L2: for (const q of rt.iter(RelBuildVisual_all())) {
 if (!(((((q.a === p.b) && rt.seq.contains(r, q)) && rt.eq(gap, null)) && (!rt.seq.contains(r, RelPair(p.a, q.b)))))) continue;
gap = [p, q];
}
}
let missing = rt.text(" fehlt", " missing"); let without = rt.text(" ohne ", " without ");
return [RelBuildVisual_Check(rt.text("reflexiv", "reflexive"), rt.eq(lonely, null), (rt.opt(lonely, (($0$4) => (("" + "(" + rt.int($0$4) + (", ") + rt.int($0$4) + (")")) + missing))) ?? "")), RelBuildVisual_Check(rt.text("symmetrisch", "symmetric"), rt.eq(oneWay, null), (rt.opt(oneWay, (($0$5) => ((RelPair_text($0$5) + without) + RelPair_text(RelPair($0$5.b, $0$5.a))))) ?? "")), RelBuildVisual_Check(rt.text("antisymmetrisch", "antisymmetric"), rt.eq(both, null), (rt.opt(both, (($0$6) => rt.text(("" + RelPair_text($0$6) + (" und (") + rt.int($0$6.b) + (", ") + rt.int($0$6.a) + (")")), ("" + RelPair_text($0$6) + (" and (") + rt.int($0$6.b) + (", ") + rt.int($0$6.a) + (")"))))) ?? "")), RelBuildVisual_Check(rt.text("transitiv", "transitive"), rt.eq(gap, null), (rt.opt(gap, (($0$7) => ((((RelPair_text($0$7[0]) + rt.text(" und ", " and ")) + RelPair_text($0$7[1])) + without) + RelPair_text(RelPair($0$7[0].a, $0$7[1].b))))) ?? ""), (rt.opt(gap, (($0$8) => [$0$8[0], $0$8[1]])) ?? []))];
}
export function RelBuildVisual_body(self) {
let r = RelBuildVisual_pairs(self);
let list = RelBuildVisual_checks(self, r);
let done = rt.seq.every(rt.seq.zip(list, rt.seq.at(RelBuildVisual_wanted(), self.goal)), (($0, $1) => (rt.eq($1, null) || rt.eq($0.holds, $1))));
let $__builder0$7 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(0, 3, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Auftrag ") + rt.int((self.goal + 1)) + (" von 4")), ("" + ("Task ") + rt.int((self.goal + 1)) + (" of 4")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(RelBuildVisual_goals(self), self.goal)), rt.appFont(16, "bold")), rt.color.ink), false, true);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$3 = rt.v.hstack(0, 10, (() => {
let $__builder0$3 = RelGrid(3, 46, (($0$2) => rt.seq.contains(r, $0$2)), undefined, ((pair) => {
let key = ((pair.a * 10) + pair.b);
if (rt.seq.contains(self.marks, key)) {
(($t1) => (self.marks = $t1[0], $t1[1]))(rt.sets.remove(self.marks, key));
} else {
(($t2) => (self.marks = $t2[0], $t2[1]))(rt.sets.insert(self.marks, key));
}
}));
let $__builder1$2 = RelArrows(3, r, 150, rt.set(rt.seq.at(list, 3).marked));
return rt.v.block($__builder0$3, $__builder1$2);
}));
let $__builder2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$5 = rt.v.each(rt.seq.indices(list), (($k3) => $k3), ((index) => {
let $__builder0$4 = RelBuildVisual_row(self, rt.seq.at(list, index), rt.seq.at(rt.seq.at(RelBuildVisual_wanted(), self.goal), index));
return $__builder0$4;
}));
return $__builder0$5;
}));
let $__builder3 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (done ? RelBuildVisual_success(self, r) : rt.text("Tippe auf Felder. Bei Orange steht rechts, woran es liegt. Ein gelber Stern heißt: passt zum Auftrag.", "Tap fields. Next to orange you see the reason. A yellow star means: fits the task.")));
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$6 = SeqButton(((self.goal === 3) ? rt.text("Noch einmal", "Play again") : rt.text("Nächster Auftrag", "Next task")), ((self.goal === 3) ? "arrow.counterclockwise" : "arrow.right"), done, (() => {
self.goal = ((self.goal + 1) % 4);
if ((self.goal === 0)) {
self.marks = rt.set([]);
}
}));
let $__builder1$4 = null;
if ((!rt.seq.isEmpty(self.marks))) {
let $__builder2$2 = SeqResetButton((() => self.marks = rt.set([])));
let $__builder3$2 = $__builder2$2;
$__builder1$4 = rt.v.maybe($__builder3$2);
} else {
$__builder1$4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$6, $__builder1$4);
}));
return rt.v.block($__builder0$2, $__builder1$3, $__builder2, $__builder3, $__builder4);
})), "success", done, ((_u, now) => now)), "selection", self.marks);
return $__builder0$7;
}
export function RelBuildVisual_row(self, check, wanted) {
let fits = (rt.eq(wanted, null) || rt.eq(wanted, check.holds));
return rt.v.a11yValue(rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.a11yHidden(rt.v.color(rt.v.font(rt.v.icon((check.holds ? "checkmark.circle.fill" : "xmark.circle.fill")), rt.systemFont(15, "bold")), (check.holds ? SeqColor_good() : SeqColor_bad())), true);
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(check.name), rt.appFont(15, "semibold")), rt.color.ink));
let $__builder2 = rt.v.spacer(4);
let $__builder3 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(check.note), rt.appFont(13, "medium")), rt.color.secondary), 1), 0.7);
let $__builder4 = rt.v.a11yLabel(rt.v.color(rt.v.font(rt.v.icon((rt.eq(wanted, null) ? "minus" : (fits ? "star.fill" : "star"))), rt.systemFont(12, "bold")), ((!rt.eq(wanted, null) && fits) ? SeqColor_marker() : rt.color.tertiary)), (rt.eq(wanted, null) ? rt.text("egal", "does not matter") : (fits ? rt.text("passt zum Auftrag", "fits the task") : rt.text("passt noch nicht", "does not fit yet"))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "combine"), (check.holds ? rt.text("ja", "yes") : rt.text("nein", "no")));
}
export function RelBuildVisual_success(self, r) {
$W2: { const $s1 = self.goal;
if (rt.eq(0, $s1)) {
return rt.text("Geschafft. Orange siehst du den Umweg, zu dem die Abkürzung fehlt.", "Done. The orange arrows show the detour whose shortcut is missing.");
break $W2; }
if (rt.eq(1, $s1)) {
return (rt.seq.isEmpty(r) ? rt.text("Geschafft, sogar ganz ohne Paare. Wo nichts ist, kann keine Wenn-dann-Regel verletzt werden.", "Done, even without any pairs. Where there is nothing, no if-then rule can be violated.") : rt.text("Geschafft. Ein Element ohne jeden Pfeil genügt, und die Reflexivität ist weg.", "Done. One element without any arrow is enough to lose reflexivity."));
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Geschafft. Ein Paar hat den Rückpfeil, ein anderes nicht. Damit scheitern beide.", "Done. One pair has its reverse arrow, another does not. So both fail.");
break $W2; }
{
return rt.text("Geschafft. Das ist die Gleichheit, eine andere Lösung gibt es nicht.", "Done. This is equality, there is no other solution.");
break $W2; }
}
}
export const RelShadesVisual = rt.struct("RelShadesVisual", 'view', [{ n: "left", w: 'State', d: () => 1.0 }, { n: "right", w: 'State', d: () => 2.0 }], { body: (self) => RelShadesVisual_body(self) });
export function RelShadesVisual_shade(k) {
let t = ((k - 1) / 11);
let red = (58 + (42 * t));
let green = (124 + (50 * t));
let blue = (232 - (62 * t));
return rt.rgb((red / 255), (green / 255), (blue / 255));
}
export function RelShadesVisual_body(self) {
let a = Math.trunc(self.left); let b = Math.trunc(self.right); let gap = Math.abs((a - b));
let $__builder0$8 = rt.v.haptic(SeqCard((() => {
let $__builder0$4 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(1, 12, true), (($k1) => $k1), ((k) => {
let $__builder0$2 = rt.v.vstack(undefined, 4, (() => {
let $__builder0 = rt.v.overlay(rt.v.frame(rt.v.fill(rt.v.rounded(6), RelShadesVisual_shade(k)), undefined, 34), rt.v.stroke(rt.v.rounded(6), (((k === a) || (k === b)) ? SeqColor_marker() : rt.color.clear), 3));
let $__builder1 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(k))), rt.appFont(11, "bold")), (((k === a) || (k === b)) ? rt.color.ink : rt.color.secondary));
return rt.v.block($__builder0, $__builder1);
}));
return $__builder0$2;
}));
return $__builder0$3;
})), "ignore"), rt.text("Zwölf Farbfelder mit einem langsamen Übergang von Blau zu Blaugrün", "Twelve colour fields with a slow transition from blue to teal"));
let $__builder1$3 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.clip(rt.v.overlayOf(rt.v.overlayOf(rt.v.frame(rt.v.hstack(undefined, 0, (() => {
let $__builder0$5 = RelShadesVisual_shade(a);
let $__builder1$2 = RelShadesVisual_shade(b);
return rt.v.block($__builder0$5, $__builder1$2);
})), undefined, 96), rt.al.bottomLeading, (() => {
let $__builder0$6 = RelShadesVisual_tag(self, a);
return $__builder0$6;
})), rt.al.bottomTrailing, (() => {
let $__builder0$7 = RelShadesVisual_tag(self, b);
return $__builder0$7;
})), rt.v.rounded(16)), "ignore"), rt.text(("" + ("Feld ") + rt.int(a) + (" und Feld ") + rt.int(b) + (" nebeneinander")), ("" + ("Field ") + rt.int(a) + (" and field ") + rt.int(b) + (" side by side"))));
let $__builder2 = SeqSlider(rt.text("Linkes Feld", "Left field"), ("" + rt.int(a)), rt.binding(self, "left"), new rt.Range(1, 12, true));
let $__builder3 = SeqSlider(rt.text("Rechtes Feld", "Right field"), ("" + rt.int(b)), rt.binding(self, "right"), new rt.Range(1, 12, true));
let $__builder4 = SeqStatus(((gap >= 8) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), RelShadesVisual_status(self, gap));
return rt.v.block($__builder0$4, $__builder1$3, $__builder2, $__builder3, $__builder4);
})), "selection", ((a * 100) + b));
return $__builder0$8;
}
export function RelShadesVisual_tag(self, k) {
return rt.v.padAll(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(k))), rt.appFont(14, "bold")), rt.color.white), 10);
}
export function RelShadesVisual_status(self, gap) {
$W2: { const $s1 = gap;
if (rt.eq(0, $s1)) {
return rt.text("Zweimal dasselbe Feld. Reflexiv ist „sieht gleich aus“ auf jeden Fall.", "The same field twice. “Looks the same” is certainly reflexive.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Nachbarn: Die Grenze in der Mitte ist kaum zu erkennen. Schiebe das rechte Feld Schritt für Schritt weiter.", "Neighbours: the border in the middle is hardly visible. Move the right field on step by step.");
break $W2; }
if (rt.seq.contains(new rt.Range(2, 7, true), $s1)) {
return rt.text(("" + rt.int(gap) + (" kleine Schritte auseinander. Ab wann siehst du die Grenze?")), ("" + rt.int(gap) + (" small steps apart. When do you start to see the border?")));
break $W2; }
{
return rt.text(("" + ("Jeder einzelne Schritt war kaum zu sehen, ") + rt.int(gap) + (" zusammen sind es deutlich. „Sieht gleich aus“ ist nicht transitiv.")), ("" + ("Every single step was hardly visible, ") + rt.int(gap) + (" together are obvious. “Looks the same” is not transitive.")));
break $W2; }
}
}
export const RelColumnsVisual = rt.struct("RelColumnsVisual", 'view', [{ n: "n", w: 'State', d: () => 5.0 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => RelColumnsVisual_body(self) });
export const RelColumnsVisual_low = rt.lazy(() => (-4));
export const RelColumnsVisual_high = rt.lazy(() => 8);
export function RelColumnsVisual_body(self) {
let count = Math.trunc(self.n);
let same = (((RelColumnsVisual_high() - RelColumnsVisual_low()) % count) === 0);
let restLow = (((RelColumnsVisual_low() % count) + count) % count); let restHigh = (RelColumnsVisual_high() % count);
let $__builder0$3 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(252, rt.text(("" + ("Ganze Zahlen in Zeilen zu ") + rt.int(count) + (" Stück")), ("" + ("Integers in rows of ") + rt.int(count))), ((context, size) => {
let first = Math.trunc((RelColumnsVisual_low() - restLow) / count); let last = Math.trunc((RelColumnsVisual_high() - restHigh) / count);
let rows = ((last - first) + 1);
let columnWidth = ((size.width - 16) / count);
let rowHeight = Math.min(46, ((size.height - 58) / rows));
function x(rest) {
return (8 + (columnWidth * (rest + 0.5)));
}
function y(row) {
return (44 + (rowHeight * (row + 0.5)));
}
let font = ((count > 9) ? 13 : 15);
$L2: for (const $i1 of rt.iter([[restLow, true], [restHigh, false]])) {
if (!(true)) continue; let rest$2 = $i1[0]; let isLow = $i1[1]; if (!((!(same && isLow)))) continue;
let strip = rt.rect(((8 + (columnWidth * rest$2)) + 1), 8, (columnWidth - 2), ((36 + (rowHeight * rows)) + 4));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), strip, 9), rt.alpha((same ? SeqColor_good() : SeqColor_bad()), 0.18));
}
$L3: for (const rest$3 of rt.iter(new rt.Range(0, count, false))) {

let active = ((rest$3 === restLow) || (rest$3 === restHigh));
Ctx_seqLabel(context, ("" + ("[") + rt.int(rest$3) + ("]")), rt.point(x(rest$3), 24), undefined, (active ? (same ? SeqColor_good() : SeqColor_bad()) : rt.color.secondary), ((count > 9) ? 11 : 14), true);
}
$L4: for (const row$2 of rt.iter(new rt.Range(0, rows, false))) {

$L5: for (const rest$4 of rt.iter(new rt.Range(0, count, false))) {

let value = (((first + row$2) * count) + rest$4);
let p = rt.point(x(rest$4), y(row$2));
let special = ((value === RelColumnsVisual_low()) || (value === RelColumnsVisual_high()));
if (special) {
let r = Math.min(14, ((columnWidth / 2) - 0.5));
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((p.x - r), (p.y - r), (2 * r), (2 * r))), SeqColor_marker());
}
Ctx_seqLabel(context, rt.seqNumber(value, 0), p, undefined, (special ? rt.color.navy : rt.color.ink), (special ? (font - 1) : font), special);
}
}
}));
let $__builder1 = SeqSlider(rt.text("Zahlen pro Zeile", "Numbers per row"), ("" + ("n = ") + rt.int(count)), ({ get: (() => self.n), set: (($0) => {
self.n = $0;
if ((((RelColumnsVisual_high() - RelColumnsVisual_low()) % Math.trunc($0)) === 0)) {
(($t6) => (self.found = $t6[0], $t6[1]))(rt.sets.insert(self.found, Math.trunc($0)));
}
}) }), new rt.Range(2, 12, true));
let $__builder2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Gefunden:", "Found:")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.text((rt.seq.isEmpty(self.found) ? "–" : rt.seq.joined(rt.seq.map(rt.seq.sorted(self.found), ((value$2) => rt.int(value$2))), ", "))), rt.appFont(15, "bold")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqStatus((same ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), RelColumnsVisual_status(self, count, same, restLow, restHigh));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", count), "success", rt.seq.count(self.found), ((_u, now) => (now === 5)));
return $__builder0$3;
}
export function RelColumnsVisual_status(self, count, same, low, high) {
if ((same && (rt.seq.count(self.found) >= 5))) {
return rt.text("Das sind alle fünf: 2, 3, 4, 6 und 12. Was haben diese Zahlen gemeinsam?", "Those are all five: 2, 3, 4, 6 and 12. What do these numbers have in common?");
}
return (same ? rt.text(("" + ("Dieselbe Spalte: −4 und 8 lassen beide den Rest ") + rt.int(low) + (". Also gilt [−4] = [8] modulo ") + rt.int(count) + "."), ("" + ("Same column: −4 and 8 both leave the remainder ") + rt.int(low) + (". So [−4] = [8] modulo ") + rt.int(count) + ".")) : rt.text(("" + ("Verschiedene Spalten: −4 hat den Rest ") + rt.int(low) + (", 8 hat den Rest ") + rt.int(high) + "."), ("" + ("Different columns: −4 has remainder ") + rt.int(low) + (", 8 has remainder ") + rt.int(high) + ".")));
}
export const RelDrawersVisual = rt.struct("RelDrawersVisual", 'view', [{ n: "drawer", w: 'State', d: () => [0, 0, 0, 0, 0, 0] }, { n: "target", w: 'State', d: () => 14 }], { body: (self) => RelDrawersVisual_body(self) });
export const RelDrawersVisual_names = rt.lazy(() => ["I", "II", "III", "IV"]);
export function RelDrawersVisual_color(k) {
return rt.seq.at([SeqColor_point(), SeqColor_good(), SeqColor_bad(), rt.color.secondary], k);
}
export function RelDrawersVisual_sizes(drawer) {
return rt.seq.map(new rt.Range(0, 4, false), ((k) => rt.seq.countWhere(drawer, (($0) => ($0 === k)))));
}
export function RelDrawersVisual_pairCount(sizes) {
return rt.seq.reduce(sizes, 0, (($0, $1) => ($0 + ($1 * $1))));
}
export function RelDrawersVisual_body(self) {
let sizes = RelDrawersVisual_sizes(self.drawer);
let used = rt.seq.filter(sizes, (($0) => ($0 > 0)));
let total = RelDrawersVisual_pairCount(sizes);
let $__builder0$10 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$5 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 6, false), (($k1) => $k1), ((index) => {
let k = rt.seq.at(self.drawer, index);
let $__builder0$3 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.button((() => {
rt.animate(null, (() => self.drawer = rt.setAt(self.drawer, index, ((k + 1) % 4))));
if ((RelDrawersVisual_pairCount(RelDrawersVisual_sizes(self.drawer)) === 14)) {
self.target = 16;
}
}), (() => {
let $__builder0$2 = rt.v.background(rt.v.frame(rt.v.flex(rt.v.color(rt.v.vstack(undefined, 1, (() => {
let $__builder0 = rt.v.font(rt.v.label(("" + rt.int((index + 1)))), rt.appFont(18, "bold"));
let $__builder1 = rt.v.opacity(rt.v.font(rt.v.text(rt.seq.at(RelDrawersVisual_names(), k)), rt.appFont(11, "bold")), 0.85);
return rt.v.block($__builder0, $__builder1);
})), rt.color.white), undefined, undefined, Infinity), undefined, 50), rt.v.fill(rt.v.rounded(12), RelDrawersVisual_color(k)));
return $__builder0$2;
})), ("" + rt.int((index + 1)))), rt.text(("" + ("Schublade ") + rt.int((k + 1))), ("" + ("Drawer ") + rt.int((k + 1)))));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder1$5 = rt.v.hstack(0.5, 12, (() => {
let $__builder0$6 = rt.v.a11yLabel(rt.v.a11yChildren(RelGrid(6, 28, (($0$2) => (rt.seq.at(self.drawer, ($0$2.a - 1)) === rt.seq.at(self.drawer, ($0$2.b - 1)))), (($0$3) => RelDrawersVisual_color(rt.seq.at(self.drawer, ($0$3.a - 1))))), "ignore"), rt.text(("" + ("Gitter der Relation mit ") + rt.int(total) + (" Paaren")), ("" + ("Grid of the relation with ") + rt.int(total) + (" pairs"))));
let $__builder1$4 = rt.v.vstack(0, 6, (() => {
let $__builder0$7 = rt.v.color(rt.v.font(rt.v.text(rt.text("Paare", "Pairs")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(total))), rt.appFont(34, "display")), rt.color.ink);
let $__builder2$2 = rt.v.each(new rt.Range(0, 4, false), (($k2) => $k2), ((k$2) => {
let $__builder0$8 = null;
if ((rt.seq.at(sizes, k$2) > 0)) {
let $__builder1$3 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(rt.seq.at(sizes, k$2)) + (" · ") + rt.int(rt.seq.at(sizes, k$2)) + (" = ") + rt.int((rt.seq.at(sizes, k$2) * rt.seq.at(sizes, k$2))))), rt.appFont(14, "bold")), RelDrawersVisual_color(k$2)));
let $__builder2 = $__builder1$3;
$__builder0$8 = rt.v.maybe($__builder2);
} else {
$__builder0$8 = rt.v.maybe(null);
}
return $__builder0$8;
}));
return rt.v.block($__builder0$7, $__builder1$2, $__builder2$2);
}));
let $__builder2$3 = rt.v.spacer(0);
return rt.v.block($__builder0$6, $__builder1$4, $__builder2$3);
}));
let $__builder2$5 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$9 = SeqStatus(((total === 14) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), RelDrawersVisual_status(self, total, used));
let $__builder1$6 = null;
if (rt.seq.some(self.drawer, (($0$4) => ($0$4 > 0)))) {
let $__builder2$4 = SeqResetButton((() => self.drawer = [0, 0, 0, 0, 0, 0]));
let $__builder3 = $__builder2$4;
$__builder1$6 = rt.v.maybe($__builder3);
} else {
$__builder1$6 = rt.v.maybe(null);
}
return rt.v.block($__builder0$9, $__builder1$6);
}));
return rt.v.block($__builder0$5, $__builder1$5, $__builder2$5);
})), "success", total, ((_u, now) => (now === 14))), "selection", self.drawer);
return $__builder0$10;
}
export function RelDrawersVisual_status(self, total, used) {
if ((rt.seq.count(used) === 1)) {
return rt.text("Alles in einer Schublade: Jede Zahl ist zu jeder äquivalent. Tippe auf die Zahlen.", "Everything in one drawer: every number is equivalent to every other. Tap the numbers.");
}
if ((total === 14)) {
return rt.text("Genau 14, mit den Größen 3, 2 und 1. Versuche jetzt 16.", "Exactly 14, with sizes 3, 2 and 1. Now try 16.");
}
if ((self.target === 16)) {
return ((total > 16) ? rt.text(("" + rt.int(total) + (" Paare sind zu viele für 16. Welche Anzahl kommt als nächste darunter?")), ("" + rt.int(total) + (" pairs are too many for 16. Which number comes next below?"))) : rt.text(("" + rt.int(total) + (" Paare sind zu wenige für 16. Welche Anzahl kommt als nächste darüber?")), ("" + rt.int(total) + (" pairs are too few for 16. Which number comes next above?"))));
}
return ((total > 14) ? rt.text("Noch zu viele Paare für 14. Große Schubladen zählen quadratisch.", "Still too many pairs for 14. Large drawers count quadratically.") : rt.text("Zu wenige Paare für 14. Mach eine Schublade größer.", "Too few pairs for 14. Make one drawer bigger."));
}
export const RelFractionVisual = rt.struct("RelFractionVisual", 'view', [{ n: "top", w: 'State', d: () => 3.0 }, { n: "bottom", w: 'State', d: () => 4.0 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => RelFractionVisual_body(self) });
export function RelFractionVisual_body(self) {
let c = Math.trunc(self.top); let d = Math.trunc(self.bottom);
let isZero = ((c === 0) && (d === 0));
let same = (d === (2 * c));
let $__builder0$3 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(232, rt.text(("" + ("Punkt mit Nenner ") + rt.int(d) + (" und Zähler ") + rt.int(c) + (", Gerade der Klasse von ein halb")), ("" + ("Point with denominator ") + rt.int(d) + (" and numerator ") + rt.int(c) + (", line of the class of one half"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.4), 8.4, true), new rt.Range((-0.4), 5.4, true), size);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(0, 8, true))], [0, 1, 2, 3, 4, 5], 0);
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 8.4, 4.2), rt.alpha(SeqColor_point(), 0.55), 2.5);
if (isZero) {
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 8, (16.0 / 3)), rt.alpha(SeqColor_bad(), 0.7), 2.5);
Ctx_seqDot(context, SeqScale_point(scale, 3, 2), SeqColor_bad(), 6);
Ctx_seqLabel(context, "(2, 3)", rt.point((SeqScale_x_2(scale, 3) - 8), (SeqScale_y_2(scale, 2) - 14)), undefined, SeqColor_bad(), 13, true);
} else if (((d > 0) && (!same))) {
let slope = (c / d);
let end = Math.min(8.4, ((slope > 0) ? (5.4 / slope) : 8.4));
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, end, (slope * end)), rt.alpha(SeqColor_bad(), 0.6), 2, true);
}
$L1: for (const k of rt.iter(new rt.Range(1, 8, true))) {

$L2: for (const z of rt.iter(new rt.Range(0, 5, true))) {

Ctx_seqDot(context, SeqScale_point(scale, k, z), rt.alpha(rt.color.tertiary, 0.55), 2.2);
}
}
$L3: for (const z$2 of rt.iter(self.found)) {

Ctx_seqDot(context, SeqScale_point(scale, (2 * z$2), z$2), SeqColor_good(), 6);
}
Ctx_seqDot(context, SeqScale_point(scale, 2, 1), SeqColor_point(), 6.5);
Ctx_seqLabel(context, "(1, 2)", rt.point((SeqScale_x_2(scale, 2) + 6), (SeqScale_y_2(scale, 1) + 15)), undefined, SeqColor_point(), 13, true);
Ctx_seqDot(context, SeqScale_point(scale, d, c), ((isZero || (!same)) ? SeqColor_bad() : SeqColor_good()), 6.5, true);
}));
let $__builder1 = SeqSlider(rt.text("Zähler c", "Numerator c"), ("" + rt.int(c)), ({ get: (() => self.top), set: (($0) => {
self.top = $0;
RelFractionVisual_note(self);
}) }), new rt.Range(0, 5, true));
let $__builder2 = SeqSlider(rt.text("Nenner d", "Denominator d"), ("" + rt.int(d)), ({ get: (() => self.bottom), set: (($0$2) => {
self.bottom = $0$2;
RelFractionVisual_note(self);
}) }), new rt.Range(0, 8, true));
let $__builder3 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text((rt.text("Über Kreuz: ", "Cross products: ") + ("" + ("1 · ") + rt.int(d) + (" = ") + rt.int(d) + (",   2 · ") + rt.int(c) + (" = ") + rt.int((2 * c))))), rt.appFont(15, "bold")), rt.color.ink);
let $__builder1$2 = rt.v.spacer(0);
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder4 = SeqStatus(((isZero || (!same)) ? SeqStatus_Mood.bad : SeqStatus_Mood.good), RelFractionVisual_status(self, c, d));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", ((c * 10) + d)), "success", rt.seq.count(self.found), ((_u, now) => (now === 3)));
return $__builder0$3;
}
export function RelFractionVisual_note(self) {
let c = Math.trunc(self.top); let d = Math.trunc(self.bottom);
if (((d === (2 * c)) && (c >= 2))) {
(($t1) => (self.found = $t1[0], $t1[1]))(rt.sets.insert(self.found, c));
}
}
export function RelFractionVisual_status(self, c, d) {
if (((c === 0) && (d === 0))) {
return rt.text("(0, 0) wäre zu (1, 2) äquivalent, aber ebenso zu (2, 3), denn über Kreuz kommt immer 0 heraus. Alle Brüche wären gleich.", "(0, 0) would be equivalent to (1, 2), but also to (2, 3), because the cross products are always 0. All fractions would be equal.");
}
if ((d === 0)) {
return rt.text("Nenner 0 ist nicht erlaubt. Die Bedingung stimmt hier auch nicht.", "Denominator 0 is not allowed. The condition fails here as well.");
}
if ((d !== (2 * c))) {
return rt.text(("" + ("Nicht äquivalent: ") + rt.int(d) + (" ist nicht ") + rt.int((2 * c)) + (". Der Punkt liegt neben der blauen Geraden.")), ("" + ("Not equivalent: ") + rt.int(d) + (" is not ") + rt.int((2 * c)) + (". The point is off the blue line.")));
}
if (((c === 1) && (rt.seq.count(self.found) < 3))) {
return rt.text("Das ist (1, 2) selbst. Suche drei weitere Punkte auf der Geraden.", "This is (1, 2) itself. Look for three more points on the line.");
}
return ((rt.seq.count(self.found) >= 3) ? rt.text("Alle drei gefunden: (2, 4), (3, 6) und (4, 8). Die Gerade läuft weiter, die Klasse ist unendlich groß. Stell jetzt beide Regler auf 0.", "All three found: (2, 4), (3, 6) and (4, 8). The line goes on, the class is infinite. Now set both sliders to 0.") : rt.text(("" + ("Äquivalent: (") + rt.int(c) + (", ") + rt.int(d) + (") ist eine andere Schreibweise für ein Halb.")), ("" + ("Equivalent: (") + rt.int(c) + (", ") + rt.int(d) + (") is another way of writing one half."))));
}
export const RelWellVisual = rt.struct("RelWellVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "open", w: 'State', d: () => rt.set([]) }], { body: (self) => RelWellVisual_body(self) });
export const RelWellVisual_Rule = rt.struct("RelWellVisual_Rule", 'plain', [{ n: "title" }, { n: "from" }, { n: "to" }, { n: "square" }]);
export const RelWellVisual_rules = rt.lazy(() => [RelWellVisual_Rule("\\([a]_5 \\mapsto [a^2]_5\\)", 5, 5, true), RelWellVisual_Rule("\\([a]_5 \\mapsto [a]_{10}\\)", 5, 10, false), RelWellVisual_Rule("\\([a]_{10} \\mapsto [a]_5\\)", 10, 5, false)]);
export function RelWellVisual_member(self, k) {
let rule = rt.seq.at(RelWellVisual_rules(), self.choice);
return (((rule.from === 5) ? 2 : 7) + ((k - 1) * rule.from));
}
export function RelWellVisual_result(self, k) {
let rule = rt.seq.at(RelWellVisual_rules(), self.choice);
let value = (rule.square ? (RelWellVisual_member(self, k) * RelWellVisual_member(self, k)) : RelWellVisual_member(self, k));
return (((value % rule.to) + rule.to) % rule.to);
}
export function RelWellVisual_body(self) {
let rule = rt.seq.at(RelWellVisual_rules(), self.choice);
let results = rt.set(rt.seq.map(self.open, ((self$) => ((k) => RelWellVisual_result(self$, k)))(self)));
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(RelWellVisual_rules(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.open = rt.set([]);
}) }));
let $__builder1 = rt.v.background(rt.v.padAll(rt.v.hstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 5, false), (($k2) => $k2), ((k$2) => {
let $__builder0$2 = RelWellVisual_column(self, k$2, rule);
return $__builder0$2;
}));
return $__builder0$3;
})), 10), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2 = SeqStatus(((rt.seq.count(results) > 1) ? SeqStatus_Mood.bad : ((rt.seq.count(self.open) === 5) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), RelWellVisual_status(self, rule, results));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", self.open);
return $__builder0$4;
}
export function RelWellVisual_column(self, k, rule) {
let isOpen = rt.seq.contains(self.open, k);
let reference = RelWellVisual_result(self, (rt.seq.min(self.open) ?? k));
let tint = ((!isOpen) ? rt.color.tertiary : ((RelWellVisual_result(self, k) === reference) ? SeqColor_good() : SeqColor_bad()));
let value = RelWellVisual_member(self, k);
return rt.v.a11yValue(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => (($t1) => (self.open = $t1[0], $t1[1]))(rt.sets.insert(self.open, k))))), (() => {
let $__builder0$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0 = rt.v.background(rt.v.frame(rt.v.flex(rt.v.color(rt.v.font(rt.v.text(rt.seqNumber(value, 0)), rt.appFont(18, "bold")), rt.color.white), undefined, undefined, Infinity), undefined, 44), rt.v.fill(rt.v.rounded(12), SeqColor_point()));
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(((isOpen && rule.square) ? rt.seqNumber((value * value), 0) : " ")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder2 = rt.v.color(rt.v.font(rt.v.icon("arrow.down"), rt.systemFont(12, "bold")), rt.color.secondary);
let $__builder3 = rt.v.background(rt.v.frame(rt.v.flex(rt.v.color(rt.v.font(rt.v.label((isOpen ? ("" + ("[") + rt.int(RelWellVisual_result(self, k)) + ("]")) : "?")), rt.appFont(18, "bold")), (isOpen ? rt.color.white : rt.color.secondary)), undefined, undefined, Infinity), undefined, 44), rt.v.fill(rt.v.rounded(12), (isOpen ? tint : rt.color.card)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
})), rt.text(("" + ("Vertreter ") + rt.int(value)), ("" + ("Representative ") + rt.int(value)))), (isOpen ? rt.text(("" + ("Ergebnis Klasse ") + rt.int(RelWellVisual_result(self, k))), ("" + ("Result class ") + rt.int(RelWellVisual_result(self, k)))) : rt.text("noch nicht geprüft", "not checked yet")));
}
export function RelWellVisual_status(self, rule, results) {
if (rt.seq.isEmpty(self.open)) {
return rt.text(("" + ("Alle fünf blauen Zahlen liegen in derselben Klasse modulo ") + rt.int(rule.from) + (". Tippe sie an.")), ("" + ("All five blue numbers are in the same class modulo ") + rt.int(rule.from) + (". Tap them.")));
}
if ((rt.seq.count(results) > 1)) {
return rt.text("Zwei Vertreter, zwei verschiedene Ergebnisse. Die Vorschrift ist nicht wohldefiniert, ein solches Paar genügt.", "Two representatives, two different results. The rule is not well defined, one such pair is enough.");
}
if ((rt.seq.count(self.open) === 5)) {
return (rule.square ? rt.text("Immer dasselbe. Fünf Beispiele sind noch kein Beweis, den liefert a² − b² = (a − b)(a + b).", "Always the same. Five examples are no proof yet, a² − b² = (a − b)(a + b) provides it.") : rt.text("Immer dasselbe. Der Beweis: Was durch 10 teilbar ist, ist auch durch 5 teilbar.", "Always the same. The proof: whatever is divisible by 10 is also divisible by 5."));
}
return rt.text("Bisher kommt nur ein Ergebnis vor. Prüfe weitere Vertreter.", "Only one result so far. Check more representatives.");
}
export const RelHasseVisual = rt.struct("RelHasseVisual", 'view', [{ n: "removed", w: 'State', d: () => rt.set([]) }], { body: (self) => RelHasseVisual_body(self) });
export const RelHasseVisual_numbers = rt.lazy(() => [1, 2, 3, 4, 6, 12]);
export const RelHasseVisual_spots = rt.lazy(() => rt.dict([[1, rt.point(0.5, 0)], [2, rt.point(0.24, 1)], [3, rt.point(0.76, 1)], [4, rt.point(0.17, 2)], [6, rt.point(0.83, 2)], [12, rt.point(0.5, 3)]]));
export const RelHasseVisual_lines = rt.lazy(() => rt.seq.flatMap(RelHasseVisual_numbers(), ((a) => rt.seq.map(rt.seq.filter(RelHasseVisual_numbers(), (($0) => (($0 > a) && (($0 % a) === 0)))), (($0$2) => RelPair(a, $0$2))))));
export function RelHasseVisual_isNeeded(p) {
return (!rt.seq.some(RelHasseVisual_numbers(), (($0) => (((($0 > p.a) && ($0 < p.b)) && (($0 % p.a) === 0)) && ((p.b % $0) === 0)))));
}
export function RelHasseVisual_key(self, p) {
return ((p.a * 100) + p.b);
}
export function RelHasseVisual_body(self) {
let kept = rt.seq.filter(RelHasseVisual_lines(), (($0) => (!rt.seq.contains(self.removed, RelHasseVisual_key(self, $0)))));
let lost = rt.seq.firstWhere(RelHasseVisual_lines(), (($0$2) => (rt.seq.contains(self.removed, RelHasseVisual_key(self, $0$2)) && RelHasseVisual_isNeeded($0$2))));
let extra = rt.seq.count(rt.seq.filter(kept, (($0$3) => (!RelHasseVisual_isNeeded($0$3)))));
let $__builder0$6 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(262, rt.text(("" + ("Teiler von 12 mit ") + rt.int(rt.seq.count(kept)) + (" Linien")), ("" + ("Divisors of 12 with ") + rt.int(rt.seq.count(kept)) + (" lines"))), ((context, size) => {
function spot(k) {
let p = (rt.dictGet(RelHasseVisual_spots(), k) ?? rt.point());
return rt.point((10 + ((size.width - 20) * p.x)), ((size.height - 28) - (((size.height - 56) * p.y) / 3)));
}
$L1: for (const line of rt.iter(kept)) {

Ctx_seqLine(context, spot(line.a), spot(line.b), SeqColor_point(), 2.5);
}
{ let $c2, lost$2; if (($c2 = lost, true) && $c2 != null && (lost$2 = $c2, true)) {
Ctx_seqLine(context, spot(lost$2.a), spot(lost$2.b), SeqColor_bad(), 2.5, true);
} }
$L3: for (const k$2 of rt.iter(RelHasseVisual_numbers())) {

Ctx_relNode(context, ("" + rt.int(k$2)), spot(k$2), 17, rt.color.card, rt.color.ink, rt.color.secondary);
}
}));
let $__builder1 = rt.v.lazyGrid(rt.seq.repeat(rt.v.gridItem(null, 6), 6), undefined, 6, undefined, (() => {
let $__builder0$4 = rt.v.each(RelHasseVisual_lines(), (($k4) => $k4), ((line$2) => {
let isKept = (!rt.seq.contains(self.removed, RelHasseVisual_key(self, line$2)));
let $__builder0$3 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => (() => { if (isKept) {
return (($t5) => (self.removed = $t5[0], $t5[1]))(rt.sets.insert(self.removed, RelHasseVisual_key(self, line$2)));
} else {
return (($t6) => (self.removed = $t6[0], $t6[1]))(rt.sets.remove(self.removed, RelHasseVisual_key(self, line$2)));
} })()))), (() => {
let $__builder0$2 = rt.v.background(rt.v.frame(rt.v.flex(rt.v.color(rt.v.strike(rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.label(("" + rt.int(line$2.a) + ("–") + rt.int(line$2.b))), rt.appFont(14, "bold")), 1), 0.8), (!isKept)), (isKept ? rt.color.white : rt.color.secondary)), undefined, undefined, Infinity), undefined, 40), rt.v.fill(rt.v.rounded(10), (isKept ? SeqColor_point() : rt.color.background)));
return $__builder0$2;
})), rt.text(("" + ("Linie von ") + rt.int(line$2.a) + (" zu ") + rt.int(line$2.b)), ("" + ("Line from ") + rt.int(line$2.a) + (" to ") + rt.int(line$2.b)))), (isKept ? rt.text("eingezeichnet", "drawn") : rt.text("weggelassen", "left out")));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqStatus((!rt.eq(lost, null) ? SeqStatus_Mood.bad : ((extra === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), RelHasseVisual_status(self, lost, extra));
let $__builder1$2 = null;
if ((!rt.seq.isEmpty(self.removed))) {
let $__builder2 = SeqResetButton((() => self.removed = rt.set([])));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$5, $__builder1$2);
}));
return rt.v.block($__builder0, $__builder1, $__builder2$2);
})), "selection", self.removed), "success", (rt.eq(lost, null) && (extra === 0)), ((_u, now) => now));
return $__builder0$6;
}
export function RelHasseVisual_status(self, lost, extra) {
{ let $c1, lost$2; if (($c1 = lost, true) && $c1 != null && (lost$2 = $c1, true)) {
return rt.text(("" + ("Die Linie ") + rt.int(lost$2.a) + ("–") + rt.int(lost$2.b) + (" wird gebraucht. Dazwischen liegt nichts, man kommt also von der ") + rt.int(lost$2.a) + (" auf keinem anderen Weg nach oben zur ") + rt.int(lost$2.b) + "."), ("" + ("The line ") + rt.int(lost$2.a) + ("–") + rt.int(lost$2.b) + (" is needed. Nothing lies between them, so there is no other way up from ") + rt.int(lost$2.a) + (" to ") + rt.int(lost$2.b) + "."));
} }
if ((extra === 0)) {
return rt.text("Sieben Linien bleiben. Jede verbindet direkte Nachbarn, alles andere findest du als Weg nach oben.", "Seven lines remain. Each connects direct neighbours, everything else is a path upwards.");
}
if (rt.seq.isEmpty(self.removed)) {
return rt.text("Zwölf Linien. Zu welchen gibt es einen Umweg, der nur nach oben führt?", "Twelve lines. For which of them is there a detour that only goes up?");
}
return ((extra === 1) ? rt.text("Richtig so weit. Eine Linie ist noch überflüssig.", "Correct so far. One line is still redundant.") : rt.text(("" + ("Richtig so weit. Noch ") + rt.int(extra) + (" Linien sind überflüssig.")), ("" + ("Correct so far. ") + rt.int(extra) + (" more lines are redundant."))));
}
export const RelExtremesVisual = rt.struct("RelExtremesVisual", 'view', [{ n: "goal", w: 'State', d: () => 0 }, { n: "members", w: 'State', d: () => rt.set([1, 2, 3, 4, 6, 8, 12, 24]) }], { body: (self) => RelExtremesVisual_body(self) });
export const RelExtremesVisual_numbers = rt.lazy(() => [1, 2, 3, 4, 6, 8, 12, 24]);
export const RelExtremesVisual_spots = rt.lazy(() => rt.dict([[1, rt.point(0.52, 0)], [3, rt.point(0.82, 1)], [2, rt.point(0.38, 1)], [6, rt.point(0.68, 2)], [4, rt.point(0.24, 2)], [12, rt.point(0.54, 3)], [8, rt.point(0.10, 3)], [24, rt.point(0.40, 4)]]));
export function RelExtremesVisual_goals(self) {
return [rt.text("zwei maximale Elemente und kein größtes", "two maximal elements and no greatest one"), rt.text("ein größtes Element, aber kein kleinstes", "a greatest element, but no least one"), rt.text("jedes Element ist minimal und maximal zugleich, und es sind zwei", "every element is both minimal and maximal, and there are two")];
}
export function RelExtremesVisual_spot(k, size) {
let p = (rt.dictGet(RelExtremesVisual_spots(), k) ?? rt.point());
return rt.point((6 + ((size.width - 12) * p.x)), ((size.height - 26) - (((size.height - 52) * p.y) / 4)));
}
export function RelExtremesVisual_body(self) {
let list = rt.seq.sorted(self.members);
let minimal = rt.seq.filter(list, ((m) => (!rt.seq.some(list, (($0) => (($0 !== m) && ((m % $0) === 0)))))));
let maximal = rt.seq.filter(list, ((m$2) => (!rt.seq.some(list, (($0$2) => (($0$2 !== m$2) && (($0$2 % m$2) === 0)))))));
let least = rt.seq.firstWhere(list, ((m$3) => rt.seq.every(list, (($0$3) => (($0$3 % m$3) === 0)))));
let greatest = rt.seq.firstWhere(list, ((m$4) => rt.seq.every(list, (($0$4) => ((m$4 % $0$4) === 0)))));
let done = rt.seq.at([((rt.seq.count(maximal) === 2) && rt.eq(greatest, null)), (!rt.eq(greatest, null) && rt.eq(least, null)), ((rt.seq.count(list) === 2) && (rt.seq.count(minimal) === 2))], self.goal);
let $__builder0$8 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(0, 3, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Auftrag ") + rt.int((self.goal + 1)) + (" von 3")), ("" + ("Task ") + rt.int((self.goal + 1)) + (" of 3")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(RelExtremesVisual_goals(self), self.goal)), rt.appFont(16, "bold")), rt.color.ink), false, true);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$5 = rt.v.tapAt(SeqPlot(270, (rt.text("Hasse-Diagramm mit den Zahlen ", "Hasse diagram with the numbers ") + rt.seq.joined(rt.seq.map(list, ((value) => rt.int(value))), ", ")), ((context, size) => {
$L1: for (const a of rt.iter(list)) {

$L2: for (const b of rt.iter(list)) {
 if (!((((b > a) && ((b % a) === 0)) && (!rt.seq.some(list, (($0$5) => (((($0$5 > a) && ($0$5 < b)) && (($0$5 % a) === 0)) && ((b % $0$5) === 0)))))))) continue;
Ctx_seqLine(context, RelExtremesVisual_spot(a, size), RelExtremesVisual_spot(b, size), rt.color.secondary, 2);
}
}
$L3: for (const k of rt.iter(RelExtremesVisual_numbers())) {

let p = RelExtremesVisual_spot(k, size);
if (!(rt.seq.contains(self.members, k))) {
Ctx_relNode(context, ("" + rt.int(k)), p, 13, rt.color.headerTint, rt.color.tertiary, rt.alpha(rt.color.tertiary, 0.5));
continue $L3;
}
let isTop = rt.seq.contains(maximal, k); let isBottom = rt.seq.contains(minimal, k);
Ctx_relNode(context, ("" + rt.int(k)), p, 17, (isTop ? SeqColor_good() : (isBottom ? SeqColor_marker() : rt.color.card)), (isTop ? rt.color.white : (isBottom ? rt.color.navy : rt.color.ink)), ((isTop && isBottom) ? SeqColor_marker() : ((isTop || isBottom) ? null : rt.color.secondary)));
}
})), undefined, undefined, ((point) => RelExtremesVisual_tap(self, point, geo.size)));
return $__builder0$5;
})), undefined, 270);
let $__builder2$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$6 = RelExtremesVisual_row(self, rt.text("maximal", "maximal"), maximal, SeqColor_good());
let $__builder1$3 = RelExtremesVisual_row(self, rt.text("größtes", "greatest"), (rt.opt(greatest, (($0$6) => [$0$6])) ?? []), SeqColor_good());
let $__builder2 = RelExtremesVisual_row(self, rt.text("minimal", "minimal"), minimal, SeqColor_marker());
let $__builder3 = RelExtremesVisual_row(self, rt.text("kleinstes", "least"), (rt.opt(least, (($0$7) => [$0$7])) ?? []), SeqColor_marker());
return rt.v.block($__builder0$6, $__builder1$3, $__builder2, $__builder3);
}));
let $__builder3$2 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (done ? RelExtremesVisual_success(self, maximal, minimal) : rt.text("Tippe im Diagramm auf eine Zahl, um sie herauszunehmen oder zurückzulegen.", "Tap a number in the diagram to take it out or put it back.")));
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$7 = SeqButton(((self.goal === 2) ? rt.text("Noch einmal", "Play again") : rt.text("Nächster Auftrag", "Next task")), ((self.goal === 2) ? "arrow.counterclockwise" : "arrow.right"), done, (() => {
self.goal = ((self.goal + 1) % 3);
self.members = rt.set(RelExtremesVisual_numbers());
}));
let $__builder1$4 = null;
if ((rt.seq.count(self.members) < 8)) {
let $__builder2$3 = SeqResetButton((() => self.members = rt.set(RelExtremesVisual_numbers())));
let $__builder3$3 = $__builder2$3;
$__builder1$4 = rt.v.maybe($__builder3$3);
} else {
$__builder1$4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$7, $__builder1$4);
}));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4);
})), "success", done, ((_u, now) => now)), "selection", self.members);
return $__builder0$8;
}
export function RelExtremesVisual_tap(self, point, size) {
function distance(k) {
let p = RelExtremesVisual_spot(k, size);
return Math.hypot((p.x - point.x), (p.y - point.y));
}
let $c1, nearest; if (!(($c1 = rt.seq.minBy(RelExtremesVisual_numbers(), (($0, $1) => (distance($0) < distance($1)))), true) && $c1 != null && (nearest = $c1, true) && (distance(nearest) < 32))) {
return;
}
RelExtremesVisual_toggle(self, nearest);
}
export function RelExtremesVisual_toggle(self, k) {
rt.animate(null, (() => {
if (rt.seq.contains(self.members, k)) {
if ((rt.seq.count(self.members) > 1)) {
(($t1) => (self.members = $t1[0], $t1[1]))(rt.sets.remove(self.members, k));
}
} else {
(($t2) => (self.members = $t2[0], $t2[1]))(rt.sets.insert(self.members, k));
}
}));
}
export function RelExtremesVisual_row(self, name, values, color) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), color), 10, 10);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(name), rt.appFont(15, "semibold")), rt.color.ink);
let $__builder2 = rt.v.spacer();
let $__builder3 = rt.v.color(rt.v.font(rt.v.text((rt.seq.isEmpty(values) ? rt.text("gibt es nicht", "none") : rt.seq.joined(rt.seq.map(values, ((value) => rt.int(value))), ", "))), rt.appFont(15, "bold")), (rt.seq.isEmpty(values) ? rt.color.secondary : rt.color.ink));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "combine");
}
export function RelExtremesVisual_success(self, maximal, minimal) {
$W2: { const $s1 = self.goal;
if (rt.eq(0, $s1)) {
return rt.text(("" + ("Geschafft. Über ") + rt.int(rt.seq.at(maximal, 0)) + (" und ") + rt.int(rt.seq.at(maximal, 1)) + (" liegt nichts, aber keine der beiden liegt über der anderen.")), ("" + ("Done. Nothing lies above ") + rt.int(rt.seq.at(maximal, 0)) + (" and ") + rt.int(rt.seq.at(maximal, 1)) + (", but neither lies above the other.")));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text(("" + ("Geschafft. Unten stehen jetzt ") + rt.seq.joined(rt.seq.map(minimal, ((value) => rt.int(value))), rt.text(" und ", " and ")) + (" nebeneinander, keine teilt die andere.")), ("" + ("Done. At the bottom ") + rt.seq.joined(rt.seq.map(minimal, ((value$2) => rt.int(value$2))), " and ") + (" stand side by side, neither divides the other.")));
break $W2; }
{
return rt.text("Geschafft. Keine der beiden teilt die andere, also liegt über keiner und unter keiner etwas.", "Done. Neither divides the other, so nothing lies above or below either of them.");
break $W2; }
}
}
