// Erzeugt mit `npm run port-visuals` aus LessonBasisChangeVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const cobB1 = rt.lazy(() => rt.point(2, 1));
export const cobB2 = rt.lazy(() => rt.point((-1), 2));
export function cobSum(a, u, b, w) {
return rt.point(((a * u.x) + (b * w.x)), ((a * u.y) + (b * w.y)));
}
export function cobReflect(v) {
return rt.point((((3 * v.x) + (4 * v.y)) / 5), (((4 * v.x) - (3 * v.y)) / 5));
}
export function cobPair(x, y, digits = 1) {
let whole = ((x === rt.round(x)) && (y === rt.round(y)));
return (((("(" + rt.seqNumber(x, digits)) + (whole ? ", " : rt.text("; ", ", "))) + rt.seqNumber(y, digits)) + ")");
}
export function cobPair_2(p, digits = 1) {
return cobPair(p.x, p.y, digits);
}
export const CobPlane = rt.struct("CobPlane", 'plain', [{ n: "frame" }, { n: "center" }, { n: "unit" }]);
export function CobPlane_init(frame, x, y) {
const self = { v: CobPlane.raw() };
self.v = rt.w(self.v, "frame", frame);
let spanX = (x.upperBound - x.lowerBound);
let spanY = (y.upperBound - y.lowerBound);
self.v = rt.w(self.v, "unit", Math.min((frame.width / spanX), (frame.height / spanY)));
self.v = rt.w(self.v, "center", rt.point(((x.lowerBound + x.upperBound) / 2), ((y.lowerBound + y.upperBound) / 2)));
return self.v;
return self.v;
}
export function CobPlane_at(self, x, y) {
return rt.point((((r) => r.x + r.width / 2)(self.frame) + ((x - self.center.x) * self.unit)), (((r) => r.y + r.height / 2)(self.frame) - ((y - self.center.y) * self.unit)));
}
export function CobPlane_at_2(self, p) {
return CobPlane_at(self, p.x, p.y);
}
export function Ctx_cobLines(self, plane, direction, shift, color) {
$L1: for (const k of rt.iter(new rt.Range((-14), 14, true))) {

Ctx_seqLine(self, CobPlane_at_2(plane, cobSum(k, shift, (-16), direction)), CobPlane_at_2(plane, cobSum(k, shift, 16, direction)), color, 1);
}
}
export function Ctx_cobGrid(self, plane) {
let color = rt.alpha(rt.color.tertiary, 0.4);
Ctx_cobLines(self, plane, cobB1(), cobB2(), color);
Ctx_cobLines(self, plane, cobB2(), cobB1(), color);
}
export function Ctx_cobAxes(self, plane) {
let color = rt.alpha(rt.color.tertiary, 0.8);
Ctx_seqLine(self, CobPlane_at(plane, (-16), 0), CobPlane_at(plane, 16, 0), color, 1);
Ctx_seqLine(self, CobPlane_at(plane, 0, (-16)), CobPlane_at(plane, 0, 16), color, 1);
}
export function Ctx_cobArrow(self, plane, a, b, color, width = 3.5) {
Ctx_cobTip(self, CobPlane_at_2(plane, a), CobPlane_at_2(plane, b), color, width);
}
export function Ctx_cobTip(self, start, end, color, width) {
let dx = (end.x - start.x); let dy = (end.y - start.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 2))) {
return;
}
let ux = (dx / length); let uy = (dy / length);
let head = Math.min(11, (length * 0.6));
let base = rt.point((end.x - (ux * head)), (end.y - (uy * head)));
Ctx_seqLine(self, start, base, color, width);
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, end));
(tip = rt.paths.line(tip, rt.point((base.x - ((uy * head) * 0.55)), (base.y + ((ux * head) * 0.55)))));
(tip = rt.paths.line(tip, rt.point((base.x + ((uy * head) * 0.55)), (base.y - ((ux * head) * 0.55)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export function Ctx_cobTag(self, text, point, color, anchor = rt.unit.center, size = 12) {
let resolved = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(size, "bold")), color);
let box = rt.measure(resolved, rt.size(200, 40));
let rect = rt.rect((point.x - (box.width * anchor.x)), (point.y - (box.height * anchor.y)), box.width, box.height);
rt.ctx.fill(self, rt.paths.rounded(rt.paths.empty(), rt.rects.inset(rect, (-4), (-1)), 5), rt.alpha(rt.color.card, 0.88));
rt.ctx.textIn(self, resolved, rect);
}
export const CobParens = rt.struct("CobParens", 'shape', [], { path: (self, rect) => CobParens_path(self, rect) });
export function CobParens_path(self, r) {
let p = rt.paths.empty();
let bow = 7;
(p = rt.paths.move(p, rt.point((r.x + bow), r.y)));
(p = rt.paths.quad(p, rt.point((r.x + bow), ((r) => r.y + r.height)(r)), rt.point((r.x - bow), ((r) => r.y + r.height / 2)(r))));
(p = rt.paths.move(p, rt.point((((r) => r.x + r.width)(r) - bow), r.y)));
(p = rt.paths.quad(p, rt.point((((r) => r.x + r.width)(r) - bow), ((r) => r.y + r.height)(r)), rt.point((((r) => r.x + r.width)(r) + bow), ((r) => r.y + r.height / 2)(r))));
return p;
}
export const CobMatrix = rt.struct("CobMatrix", 'view', [{ n: "entries" }, { n: "cell", d: () => rt.size(58, 34) }, { n: "tint", d: () => ((_u, _u$2) => null) }], { body: (self) => CobMatrix_body(self) });
export function CobMatrix_body(self) {
let $__builder0$5 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.overlay(rt.v.pad(rt.v.pad(rt.v.vstack(undefined, 3, (() => {
let $__builder0$4 = rt.v.each(rt.seq.indices(self.entries), (($k1) => $k1), ((i) => {
let $__builder0$3 = rt.v.hstack(undefined, 3, (() => {
let $__builder0$2 = rt.v.each(rt.seq.indices(rt.seq.at(self.entries, i)), (($k2) => $k2), ((j) => {
let $__builder0 = rt.v.background(rt.v.frame(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.at(rt.seq.at(self.entries, i), j)), rt.appFont(17, "bold"))), rt.color.ink), 1), 0.7), self.cell.width, self.cell.height), rt.v.fill(rt.v.rounded(7), rt.alpha((self.tint(i, j) ?? rt.color.clear), 0.28)));
return $__builder0;
}));
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
})), "horizontal", 9), "vertical", 3), rt.v.stroke(CobParens(), rt.color.ink, rt.strokeStyle(1.8, "round"))), "ignore"), rt.seq.joined(rt.seq.map(self.entries, (($0) => rt.seq.joined($0, ", "))), "; "));
return $__builder0$5;
}
export const CobReading = rt.struct("CobReading", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }, { n: "active", d: () => false }], { body: (self) => CobReading_body(self) });
export function CobReading_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 2, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(12, "semibold")), rt.color.secondary), 1), 0.8);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(18, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity), "vertical", 8), "horizontal", 6), rt.v.fill(rt.v.rounded(12), (self.active ? rt.color.accentSoft : rt.color.background))), "combine");
return $__builder0$2;
}
export const CobGolfVisual = rt.struct("CobGolfVisual", 'view', [{ n: "course", w: 'State', d: () => 0 }, { n: "aim", w: 'State', d: () => (-8.0) }], { body: (self) => CobGolfVisual_body(self) });
export const CobGolfVisual_hole = rt.lazy(() => rt.point(1, 3));
export const CobGolfVisual_balls = rt.lazy(() => [rt.point((-4), 3), rt.point((-5), 0)]);
export const CobGolfVisual_mills = rt.lazy(() => [rt.point((-1.5), 3), rt.point((-2), 1.5)]);
export function CobGolfVisual_distance(p, start, direction) {
let square = ((direction.x * direction.x) + (direction.y * direction.y));
if (!((square > 0))) {
return [Number.MAX_VALUE, 0];
}
let wx = (p.x - start.x);
let wy = (p.y - start.y);
let t = Math.max(0, (((wx * direction.x) + (wy * direction.y)) / square));
let rx = (wx - (t * direction.x));
let ry = (wy - (t * direction.y));
return [Math.sqrt(((rx * rx) + (ry * ry))), t];
}
export function CobGolfVisual_body(self) {
let ball = rt.seq.at(CobGolfVisual_balls(), self.course); let mill = rt.seq.at(CobGolfVisual_mills(), self.course); let hole = CobGolfVisual_hole();
let mirror = cobReflect(hole);
let hit = cobSum((self.aim / 12), cobB1(), 0, cobB2());
let way = rt.point((hit.x - ball.x), (hit.y - ball.y));
let out = cobReflect(way);
let toHole = CobGolfVisual_distance(hole, hit, out);
let toMill = CobGolfVisual_distance(mill, hit, out);
let done = (toHole[0] < 0.05);
let blocked = (((!done) && (toMill[0] < 0.45)) && (toMill[1] > 0));
let end = (done ? hole : cobSum(1, hit, (blocked ? toMill[1] : 9), out));
let showMirror = (done || (self.course === 1));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Bahn ") + rt.int((self.course + 1)) + (" von 2")), ("" + ("Course ") + rt.int((self.course + 1)) + (" of 2")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Loch bei (1, 3)", "Hole at (1, 3)")), rt.appFont(14, "bold")), rt.color.success);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = SeqPlot(250, rt.text(("" + ("Minigolfbahn mit schräger Bande. Der Ball trifft die Bande bei ") + cobPair_2(hit) + (" und ") + (done ? "rollt ins Loch" : "verfehlt das Loch")), ("" + ("Mini golf course with a slanted wall. The ball hits the wall at ") + cobPair_2(hit) + (" and ") + (done ? "rolls into the hole" : "misses the hole"))), ((context, size) => {
let plane = CobPlane_init(((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size), new rt.Range((-6.2), 5.2, true), new rt.Range((-3.2), 5.2, true));
let behind = rt.paths.empty();
(behind = rt.paths.move(behind, CobPlane_at(plane, (-10), (-5))));
(behind = rt.paths.line(behind, CobPlane_at(plane, 10, 5)));
(behind = rt.paths.line(behind, CobPlane_at(plane, 10, (-9))));
(behind = rt.paths.line(behind, CobPlane_at(plane, (-10), (-9))));
(behind = rt.paths.close(behind));
rt.ctx.fill(context, behind, rt.alpha(rt.color.tertiary, 0.22));
Ctx_cobAxes(context, plane);
Ctx_seqLine(context, CobPlane_at(plane, (-10), (-5)), CobPlane_at(plane, 10, 5), rt.color.ink, 5);
if (showMirror) {
Ctx_seqLine(context, CobPlane_at_2(plane, hit), CobPlane_at_2(plane, mirror), SeqColor_good(), 2, true);
Ctx_seqDot(context, CobPlane_at_2(plane, mirror), rt.alpha(SeqColor_good(), 0.55), 7);
Ctx_cobTag(context, rt.text("Spiegelbild", "mirror image"), rt.point((CobPlane_at_2(plane, mirror).x - 12), (CobPlane_at_2(plane, mirror).y + 17)), SeqColor_good());
}
Ctx_cobArrow(context, plane, ball, hit, SeqColor_point(), 2.5);
Ctx_cobArrow(context, plane, hit, end, (done ? SeqColor_good() : SeqColor_bad()), 2.5);
let m = CobPlane_at_2(plane, mill);
let tower = rt.paths.empty();
(tower = rt.paths.move(tower, rt.point((m.x - 5), m.y)));
(tower = rt.paths.line(tower, rt.point((m.x + 5), m.y)));
(tower = rt.paths.line(tower, rt.point((m.x + 9), (m.y + 16))));
(tower = rt.paths.line(tower, rt.point((m.x - 9), (m.y + 16))));
(tower = rt.paths.close(tower));
rt.ctx.fill(context, tower, rt.color.secondary);
$L2: for (const $i1 of rt.iter([[11.0, 11.0], [11.0, (-11.0)]])) {
if (!(true)) continue; let dx = $i1[0]; let dy = $i1[1];
Ctx_seqLine(context, rt.point((m.x - dx), (m.y - dy)), rt.point((m.x + dx), (m.y + dy)), rt.color.ink, 4);
}
Ctx_seqDot(context, CobPlane_at_2(plane, hole), SeqColor_good(), 7, true);
Ctx_cobTag(context, rt.text("Loch", "hole"), rt.point((CobPlane_at_2(plane, hole).x + 17), CobPlane_at_2(plane, hole).y), SeqColor_good(), rt.unit.leading);
Ctx_seqDot(context, CobPlane_at_2(plane, ball), SeqColor_point(), 7);
Ctx_cobTag(context, rt.text("Ball", "ball"), rt.point(CobPlane_at_2(plane, ball).x, (CobPlane_at_2(plane, ball).y - 18)), rt.color.accentText);
Ctx_seqDot(context, CobPlane_at_2(plane, hit), SeqColor_marker(), 6.5);
}));
let $__builder2$2 = SeqSlider(rt.text("Auftreffpunkt auf der Bande", "Point where the ball hits"), cobPair_2(hit), rt.binding(self, "aim"), new rt.Range((-20), 12, true));
let $__builder3;
if (done) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, ((self.course === 0) ? rt.text("Drin. Verlängere den blauen Weg geradeaus durch die Bande: Er endet genau im Spiegelbild des Lochs.", "It's in. Extend the blue path straight through the wall: it ends exactly in the mirror image of the hole.") : rt.text("Drin. Anderer Ball, anderer Auftreffpunkt, aber gezielt wird auf dasselbe Spiegelbild. Es hängt nur vom Loch und von der Bande ab.", "It's in. A different ball and a different point on the wall, but the same mirror image to aim at. It depends only on the hole and the wall.")));
let $__builder5;
if ((self.course === 0)) {
let $__builder6 = SeqButton(rt.text("Zur zweiten Bahn", "On to the second course"), "arrow.right", undefined, (() => {
self.course = 1;
self.aim = 8;
}));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqButton(rt.text("Noch einmal", "Start over"), "arrow.counterclockwise", undefined, (() => {
self.course = 0;
self.aim = (-8);
}));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(1, $__builder9);
}
let $__builder10 = rt.v.block($__builder4, $__builder5);
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder10));
} else if (blocked) {
let $__builder11 = SeqStatus(SeqStatus_Mood.bad, rt.text("Der Ball prallt ab und bleibt an der Windmühle hängen. Verschiebe den Auftreffpunkt.", "The ball bounces and gets stuck at the windmill. Move the point on the wall."));
let $__builder12 = $__builder11;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder12));
} else {
let $__builder13 = SeqStatus(SeqStatus_Mood.neutral, (rt.text(("" + ("Der Ball läuft am Loch vorbei, im Abstand von ") + rt.seqNumber(toHole[0], 1) + (" Einheiten.")), ("" + ("The ball misses the hole by ") + rt.seqNumber(toHole[0], 1) + (" units."))) + ((self.course === 1) ? rt.text(" Ziele auf das Spiegelbild.", " Aim at the mirror image.") : "")));
let $__builder14 = $__builder13;
$__builder3 = rt.v.either(1, $__builder14);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3);
})), "success", done, ((_u, now) => now));
return $__builder0$3;
}
export const CobMirrorVisual = rt.struct("CobMirrorVisual", 'view', [{ n: "round", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 0.0 }, { n: "b", w: 'State', d: () => 0.0 }], { body: (self) => CobMirrorVisual_body(self) });
export const CobMirrorVisual_holes = rt.lazy(() => [[1, 1], [2, 1], [(-1), 2]]);
export function CobMirrorVisual_body(self) {
let target = rt.seq.at(CobMirrorVisual_holes(), self.round);
let hole = cobSum(target[0], cobB1(), target[1], cobB2());
let corner = cobSum(self.a, cobB1(), 0, cobB2());
let here = cobSum(self.a, cobB1(), self.b, cobB2());
let done = ((self.a === target[0]) && (self.b === (-target[1])));
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Loch ") + rt.int((self.round + 1)) + (" von 3")), ("" + ("Hole ") + rt.int((self.round + 1)) + (" of 3")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("blauer Pfeil: Anteil von b₁", "blue arrow: part along b₁")), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = SeqPlot(280, rt.text(("" + ("Schräges Gitter der Bande. Das Loch liegt bei ") + cobPair_2(hole) + (", dein Punkt bei ") + cobPair_2(here)), ("" + ("Slanted grid of the wall. The hole is at ") + cobPair_2(hole) + (", your point at ") + cobPair_2(here))), ((context, size) => {
let plane = CobPlane_init(((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size), new rt.Range((-7), 7, true), new rt.Range((-6.2), 6.2, true));
Ctx_cobGrid(context, plane);
Ctx_seqLine(context, CobPlane_at(plane, (-10), (-5)), CobPlane_at(plane, 10, 5), rt.alpha(rt.color.ink, 0.75), 4);
if (done) {
Ctx_seqLine(context, CobPlane_at_2(plane, hole), CobPlane_at_2(plane, here), SeqColor_good(), 2, true);
}
Ctx_cobArrow(context, plane, rt.point(), corner, SeqColor_point());
Ctx_cobArrow(context, plane, corner, here, rt.color.ink);
Ctx_seqDot(context, CobPlane_at_2(plane, hole), SeqColor_good(), 7, true);
Ctx_cobTag(context, rt.text("Loch", "hole"), rt.point((CobPlane_at_2(plane, hole).x + 16), (CobPlane_at_2(plane, hole).y - 4)), SeqColor_good(), rt.unit.leading);
Ctx_cobTag(context, rt.text("Bande", "wall"), CobPlane_at(plane, (-5.2), (-2.6)), rt.color.ink);
Ctx_seqDot(context, CobPlane_at_2(plane, here), SeqColor_marker(), 7);
}));
let $__builder2$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$3 = CobMirrorVisual_row(self, rt.text("Loch", "Hole"), target, hole);
let $__builder1$3 = CobMirrorVisual_row(self, rt.text("dein Punkt", "your point"), [self.a, self.b], here);
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder3 = SeqSlider(rt.text("Zahl vor b₁", "Number before b₁"), rt.seqNumber(self.a, 0), rt.binding(self, "a"), new rt.Range((-2), 2, true));
let $__builder4 = SeqSlider(rt.text("Zahl vor b₂", "Number before b₂"), rt.seqNumber(self.b, 0), rt.binding(self, "b"), new rt.Range((-2), 2, true));
let $__builder5;
if (done) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Getroffen. Bezüglich b₁, b₂ wurde aus ") + cobPair(target[0], target[1]) + (" nur ") + cobPair(self.a, self.b) + (". Gewöhnlich steht da ") + cobPair_2(hole) + (" und ") + cobPair_2(here) + "."), ("" + ("Correct. With respect to b₁, b₂, ") + cobPair(target[0], target[1]) + (" just became ") + cobPair(self.a, self.b) + (". In ordinary coordinates it reads ") + cobPair_2(hole) + (" and ") + cobPair_2(here) + ".")));
let $__builder7;
if ((self.round < 2)) {
let $__builder8 = SeqButton(rt.text("Nächstes Loch", "Next hole"), "arrow.right", undefined, (() => {
self.round = Math.min((self.round + 1), 2);
self.a = 0;
self.b = 0;
}));
let $__builder9 = $__builder8;
$__builder7 = rt.v.either(0, $__builder9);
} else {
let $__builder10 = SeqButton(rt.text("Noch einmal", "Start over"), "arrow.counterclockwise", undefined, (() => {
self.round = 0;
self.a = 0;
self.b = 0;
}));
let $__builder11 = $__builder10;
$__builder7 = rt.v.either(1, $__builder11);
}
let $__builder12 = rt.v.block($__builder6, $__builder7);
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder12));
} else if (((self.a === target[0]) && (self.b === target[1]))) {
let $__builder13 = SeqStatus(SeqStatus_Mood.bad, rt.text("Das ist das Loch selbst. Das Spiegelbild liegt auf der anderen Seite der Bande.", "That is the hole itself. The mirror image lies on the other side of the wall."));
let $__builder14 = $__builder13;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder14));
} else {
let $__builder15 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Das Loch erreichst du mit ") + cobPair(target[0], target[1]) + (". Welche der beiden Zahlen ändert sich beim Spiegeln?")), ("" + ("You reach the hole with ") + cobPair(target[0], target[1]) + (". Which of the two numbers changes in the reflection?"))));
let $__builder16 = $__builder15;
$__builder5 = rt.v.either(1, $__builder16);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3, $__builder4, $__builder5);
})), "success", done, ((_u, now) => now));
return $__builder0$4;
}
export function CobMirrorVisual_row(self, title, own, place) {
return rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.secondary), 78, undefined, rt.al.leading);
let $__builder1 = CobReading(rt.text("bezüglich b₁, b₂", "w.r.t. b₁, b₂"), cobPair(own[0], own[1]), rt.color.accentText, true);
let $__builder2 = CobReading(rt.text("gewöhnlich", "ordinary"), cobPair_2(place));
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
}
export const CobOrderVisual = rt.struct("CobOrderVisual", 'view', [{ n: "pair", w: 'State', d: () => 0 }, { n: "step", w: 'State', d: () => 0 }], { body: (self) => CobOrderVisual_body(self) });
export const CobOrderVisual_Map = rt.struct("CobOrderVisual_Map", 'plain', [{ n: "name" }, { n: "m" }]);
export function CobOrderVisual_Map_callAsFunction(self, p) {
return rt.point(((rt.seq.at(self.m, 0) * p.x) + (rt.seq.at(self.m, 1) * p.y)), ((rt.seq.at(self.m, 2) * p.x) + (rt.seq.at(self.m, 3) * p.y)));
}
export const CobOrderVisual_stretch = rt.lazy(() => CobOrderVisual_Map("D", [2, 0, 0, 1]));
export const CobOrderVisual_turn = rt.lazy(() => CobOrderVisual_Map("R", [0, (-1), 1, 0]));
export const CobOrderVisual_flip = rt.lazy(() => CobOrderVisual_Map("P", [1, 0, 0, (-1)]));
export const CobOrderVisual_pairs = rt.lazy(() => [[CobOrderVisual_stretch(), CobOrderVisual_turn()], [CobOrderVisual_turn(), CobOrderVisual_flip()], [CobOrderVisual_stretch(), CobOrderVisual_flip()]]);
export const CobOrderVisual_letter = rt.lazy(() => rt.seq.map([[0, 0], [0.35, 0], [0.35, 0.65], [0.8, 0.65], [0.8, 0.95], [0.35, 0.95], [0.35, 1.25], [1, 1.25], [1, 1.6], [0, 1.6]], (($0) => rt.point($0[0], $0[1]))));
export function CobOrderVisual_product(second, first) {
let a = second.m; let b = first.m;
return [((rt.seq.at(a, 0) * rt.seq.at(b, 0)) + (rt.seq.at(a, 1) * rt.seq.at(b, 2))), ((rt.seq.at(a, 0) * rt.seq.at(b, 1)) + (rt.seq.at(a, 1) * rt.seq.at(b, 3))), ((rt.seq.at(a, 2) * rt.seq.at(b, 0)) + (rt.seq.at(a, 3) * rt.seq.at(b, 2))), ((rt.seq.at(a, 2) * rt.seq.at(b, 1)) + (rt.seq.at(a, 3) * rt.seq.at(b, 3)))];
}
export function CobOrderVisual_label(second, first) {
let m = rt.seq.map(CobOrderVisual_product(second, first), (($0) => rt.int(Math.trunc($0))));
return ("" + ("\\(") + second.name + first.name + (" = \\begin{pmatrix} ") + rt.seq.at(m, 0) + (" & ") + rt.seq.at(m, 1) + (" \\\\ ") + rt.seq.at(m, 2) + (" & ") + rt.seq.at(m, 3) + (" \\end{pmatrix}\\)"));
}
export function CobOrderVisual_body(self) {
const $t1 = rt.seq.at(CobOrderVisual_pairs(), self.pair); let one = $t1[0]; let two = $t1[1];
let stage = self.step;
let same = rt.eq(CobOrderVisual_product(two, one), CobOrderVisual_product(one, two));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(CobOrderVisual_pairs(), (($0) => (($0[0].name + rt.text(" und ", " and ")) + $0[1].name))), ({ get: (() => self.pair), set: (($0$2) => {
self.pair = $0$2;
self.step = 0;
}) }));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = CobOrderVisual_panel(self, one, two, stage);
let $__builder1 = CobOrderVisual_panel(self, two, one, stage);
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqChips([rt.text("Start", "Start"), rt.text("nach dem 1.", "after 1st"), rt.text("nach dem 2.", "after 2nd")], rt.binding(self, "step"));
let $__builder3;
$W3: { const $s2 = stage;
if (rt.eq(0, $s2)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("In beiden Bildern steht dasselbe F. Vermute zuerst: Ist bei ") + one.name + (" und ") + two.name + (" die Reihenfolge egal?")), ("" + ("Both pictures show the same F. Guess first: does the order of ") + one.name + (" and ") + two.name + (" matter?"))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
break $W3; }
if (rt.eq(1, $s2)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Links wirkte ") + one.name + (", rechts ") + two.name + (". Jetzt kommt jeweils die andere Abbildung dazu.")), ("" + ("On the left ") + one.name + (" was applied, on the right ") + two.name + (". Now the other map follows."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
break $W3; }
{
let $__builder8;
if (same) {
let $__builder9 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Gefunden: Beide Bilder sind gleich. ") + one.name + (" ändert nur die erste Koordinate, ") + two.name + (" nur die zweite.")), ("" + ("Found it: both pictures agree. ") + one.name + (" changes only the first coordinate, ") + two.name + (" only the second."))));
let $__builder10 = $__builder9;
$__builder8 = rt.v.either(0, $__builder10);
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.bad, rt.text("Verschiedene Ergebnisse. Hier zählt die Reihenfolge, auch in den Matrizen. Was zuerst wirkte, steht rechts.", "Different results. Here the order matters, also in the matrices. What was applied first stands on the right."));
let $__builder12 = $__builder11;
$__builder8 = rt.v.either(1, $__builder12);
}
let $__builder13 = $__builder8;
$__builder3 = rt.v.either(1, $__builder13);
break $W3; }
}
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "success", (same && (self.step === 2)), ((_u, now) => now));
return $__builder0$3;
}
export function CobOrderVisual_panel(self, first, second, stage) {
return rt.v.flex(rt.v.vstack(undefined, 6, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("erst ") + first.name + (", dann ") + second.name), ("" + ("first ") + first.name + (", then ") + second.name))), rt.appFont(14, "bold")), rt.color.ink);
let $__builder1 = SeqPlot(150, rt.text(("" + ("Der Buchstabe F, erst ") + first.name + (", dann ") + second.name + (", Schritt ") + rt.int(stage)), ("" + ("The letter F, first ") + first.name + (", then ") + second.name + (", step ") + rt.int(stage))), ((context, size) => {
let plane = CobPlane_init(((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size), new rt.Range((-3.4), 2.4, true), new rt.Range((-2.2), 2.6, true));
Ctx_cobAxes(context, plane);
function shape(transform) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(CobOrderVisual_letter(), (($0) => CobPlane_at_2(plane, transform($0))))));
(path = rt.paths.close(path));
return path;
}
if ((stage > 0)) {
rt.ctx.stroke(context, shape((($0$2) => $0$2)), rt.color.tertiary, rt.strokeStyle(1.5, undefined, undefined, undefined, [4, 3]));
}
let now = shape(((p) => ((stage === 0) ? p : ((stage === 1) ? CobOrderVisual_Map_callAsFunction(first, p) : CobOrderVisual_Map_callAsFunction(second, CobOrderVisual_Map_callAsFunction(first, p))))));
rt.ctx.fill(context, now, rt.alpha(SeqColor_point(), 0.35));
rt.ctx.stroke(context, now, SeqColor_point(), 2.5);
}));
let $__builder2 = rt.v.a11yHidden(rt.v.opacity(rt.v.color(rt.v.fixed(rt.v.math(CobOrderVisual_label(second, first), 14, false)), rt.color.ink), ((stage === 2) ? 1 : 0)), (stage !== 2));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), undefined, undefined, Infinity);
}
export const CobTranslatorVisual = rt.struct("CobTranslatorVisual", 'view', [{ n: "job", w: 'State', d: () => 0 }, { n: "solved", w: 'State', d: () => false }, { n: "wrong", w: 'State', d: () => false }], { body: (self) => CobTranslatorVisual_body(self) });
export const CobTranslatorVisual_jobs = rt.lazy(() => [[rt.point(2, 1), true], [rt.point(2, (-1)), false], [rt.point((-1), 1), false], [rt.point(1, (-1)), true]]);
export function CobTranslatorVisual_body(self) {
let task = rt.seq.at(CobTranslatorVisual_jobs(), self.job);
let own = task[0];
let place = cobSum(own.x, cobB1(), own.y, cobB2());
let corner = cobSum(own.x, cobB1(), 0, cobB2());
let input = (task[1] ? own : place);
let s = cobSum(input.x, cobB1(), input.y, cobB2());
let back = rt.point((((2 * input.x) + input.y) / 5), (((2 * input.y) - input.x) / 5));
let bad = (task[1] ? back : s);
let right = self.solved;
let $__builder0$5 = rt.v.hapticWhen(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Auftrag ") + rt.int((self.job + 1)) + (" von 4")), ("" + ("Job ") + rt.int((self.job + 1)) + (" of 4")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.label("b₁ = (2, 1),  b₂ = (−1, 2)"), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$3 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$3 = CobReading((task[1] ? rt.text("gegeben: [v] bezüglich B", "given: [v] w.r.t. B") : rt.text("gegeben: Ort v", "given: place v")), cobPair_2(input), rt.color.accentText, true);
let $__builder1$2 = CobReading((task[1] ? rt.text("gesucht: Ort v", "wanted: place v") : rt.text("gesucht: [v] bezüglich B", "wanted: [v] w.r.t. B")), (right ? cobPair_2((task[1] ? place : own)) : "?"), (right ? rt.color.success : rt.color.secondary));
return rt.v.block($__builder0$3, $__builder1$2);
}));
let $__builder2$2 = SeqPlot(230, ((right || (!task[1])) ? rt.text(("" + ("Der Punkt v liegt bei ") + cobPair_2(place)), ("" + ("The point v is at ") + cobPair_2(place))) : rt.text("Schräges Gitter der Bande, der Punkt v ist noch gesucht", "Slanted grid of the wall, the point v is still to be found")), ((context, size) => {
let plane = CobPlane_init(((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size), new rt.Range((-6.4), 7, true), new rt.Range((-3.6), 5.4, true));
Ctx_cobAxes(context, plane);
if ((right || task[1])) {
Ctx_cobGrid(context, plane);
}
Ctx_cobArrow(context, plane, rt.point(), cobB1(), rt.color.secondary, 2.5);
Ctx_cobArrow(context, plane, rt.point(), cobB2(), rt.color.secondary, 2.5);
if (right) {
Ctx_cobArrow(context, plane, rt.point(), corner, SeqColor_point());
Ctx_cobArrow(context, plane, corner, place, rt.color.ink);
}
if ((right || (!task[1]))) {
Ctx_seqDot(context, CobPlane_at_2(plane, place), SeqColor_good(), 7, right);
Ctx_cobTag(context, "v", rt.point((CobPlane_at_2(plane, place).x + 16), (CobPlane_at_2(plane, place).y - 6)), SeqColor_good(), rt.unit.leading, 14);
}
Ctx_cobTag(context, "b₁", rt.point((CobPlane_at_2(plane, cobB1()).x + 4), (CobPlane_at_2(plane, cobB1()).y + 14)), rt.color.secondary);
Ctx_cobTag(context, "b₂", rt.point((CobPlane_at_2(plane, cobB2()).x - 14), (CobPlane_at_2(plane, cobB2()).y - 6)), rt.color.secondary);
}));
let $__builder3;
if (right) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, ((rt.text(("" + ("Richtig. Probe: ") + CobTranslatorVisual_check(self, own) + (" ergibt ") + cobPair_2(place) + "."), ("" + ("Correct. Check: ") + CobTranslatorVisual_check(self, own) + (" gives ") + cobPair_2(place) + ".")) + " ") + CobTranslatorVisual_rule(self, task[1])));
let $__builder5 = SeqButton(((self.job < 3) ? rt.text("Nächster Auftrag", "Next job") : rt.text("Noch einmal", "Start over")), ((self.job < 3) ? "arrow.right" : "arrow.counterclockwise"), undefined, (() => {
self.job = ((self.job < 3) ? (self.job + 1) : 0);
self.solved = false;
self.wrong = false;
}));
let $__builder6 = rt.v.block($__builder4, $__builder5);
$__builder3 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = SeqButton(rt.text("mal S", "times S"), undefined, undefined, (() => CobTranslatorVisual_choose(self, true)));
let $__builder1$4 = SeqButton(rt.text("mal S⁻¹", "times S⁻¹"), undefined, undefined, (() => CobTranslatorVisual_choose(self, false)));
return rt.v.block($__builder0$4, $__builder1$4);
}));
let $__builder8;
if (self.wrong) {
let $__builder9 = SeqStatus(SeqStatus_Mood.bad, (task[1] ? rt.text(("" + ("Damit käme ") + cobPair_2(bad) + (" heraus. S⁻¹ erwartet aber einen Ort, und du hast Zahlen vor b₁ und b₂.")), ("" + ("That would give ") + cobPair_2(bad) + (". But S⁻¹ expects a place, and you have numbers before b₁ and b₂."))) : rt.text(("" + ("Damit käme ") + cobPair_2(bad) + (" heraus. S erwartet aber Zahlen vor b₁ und b₂, und du hast den Ort selbst.")), ("" + ("That would give ") + cobPair_2(bad) + (". But S expects numbers before b₁ and b₂, and you have the place itself.")))));
let $__builder10 = $__builder9;
$__builder8 = rt.v.either(0, $__builder10);
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Was geht hinein, was soll herauskommen? In den Spalten von S stehen b₁ und b₂.", "What goes in, what should come out? The columns of S are b₁ and b₂."));
let $__builder12 = $__builder11;
$__builder8 = rt.v.either(1, $__builder12);
}
let $__builder13 = rt.v.block($__builder7, $__builder8);
$__builder3 = rt.v.either(1, $__builder13);
}
return rt.v.block($__builder0$2, $__builder1$3, $__builder2$2, $__builder3);
})), "success", self.solved, ((_u, now) => now)), "error", self.wrong, ((_u$2, now$2) => now$2));
return $__builder0$5;
}
export function CobTranslatorVisual_choose(self, s) {
if ((s === rt.seq.at(CobTranslatorVisual_jobs(), self.job)[1])) {
self.solved = true;
self.wrong = false;
} else {
self.wrong = true;
}
}
export function CobTranslatorVisual_check(self, own) {
return ((((rt.seqNumber(own.x, 0) + " · b₁ ") + ((own.y < 0) ? "− " : "+ ")) + rt.seqNumber(Math.abs(own.y), 0)) + " · b₂");
}
export function CobTranslatorVisual_rule(self, given) {
return (given ? rt.text("S führt aus B heraus.", "S leads out of B.") : rt.text("S⁻¹ führt nach B hinein.", "S⁻¹ leads into B."));
}
export const CobColumnsVisual = rt.struct("CobColumnsVisual", 'view', [{ n: "filled", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 0.0 }, { n: "b", w: 'State', d: () => 0.0 }], { body: (self) => CobColumnsVisual_body(self) });
export const CobColumnsVisual_c1 = rt.lazy(() => rt.point(1, 1));
export const CobColumnsVisual_c2 = rt.lazy(() => rt.point((-1), 2));
export const CobColumnsVisual_images = rt.lazy(() => [rt.point(1, 4), rt.point((-2), 1)]);
export const CobColumnsVisual_columns = rt.lazy(() => [[2, 1], [(-1), 1]]);
export function CobColumnsVisual_body(self) {
let done = self.filled;
let current = Math.min(done, 1);
let target = rt.seq.at(CobColumnsVisual_images(), current);
let sub = ((current === 0) ? "₁" : "₂");
let corner = cobSum(self.a, CobColumnsVisual_c1(), 0, CobColumnsVisual_c2());
let here = cobSum(self.a, CobColumnsVisual_c1(), self.b, CobColumnsVisual_c2());
let match = ((done < 2) && rt.eq(here, target));
let finished = (done === 2);
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$3 = rt.v.hstack(undefined, 14, (() => {
let $__builder0 = CobMatrix(CobColumnsVisual_matrix(self, done), rt.size(46, 34), ((_u, j) => ((j < done) ? SeqColor_good() : ((j === done) ? SeqColor_marker() : null))));
let $__builder1$2 = rt.v.vstack(0, 4, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text((finished ? rt.text("Die Matrix ist fertig", "The matrix is complete") : rt.text(("" + ("Spalte ") + rt.int((current + 1)) + (" von 2")), ("" + ("Column ") + rt.int((current + 1)) + (" of 2"))))), rt.appFont(15, "bold")), rt.color.ink);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text((finished ? rt.text("obere Zeile: c₁, untere: c₂", "upper row: c₁, lower: c₂") : ("" + "f(b" + sub + (") = ") + cobPair_2(target)))), rt.appFont(14, "semibold")), (finished ? rt.color.secondary : rt.color.success));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = rt.v.spacer(0);
return rt.v.block($__builder0, $__builder1$2, $__builder2);
}));
let $__builder1$3 = null;
if ((!finished)) {
let $__builder2$2 = SeqPlot(280, rt.text(("" + ("Das Bild von b") + sub + (" liegt bei ") + cobPair_2(target) + (", dein Punkt bei ") + cobPair_2(here)), ("" + ("The image of b") + sub + (" is at ") + cobPair_2(target) + (", your point is at ") + cobPair_2(here))), ((context, size) => {
let plane = CobPlane_init(((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size), new rt.Range((-5.6), 5.6, true), new rt.Range((-4.5), 6.4, true));
let color = rt.alpha(rt.color.tertiary, 0.4);
Ctx_cobLines(context, plane, CobColumnsVisual_c1(), CobColumnsVisual_c2(), color);
Ctx_cobLines(context, plane, CobColumnsVisual_c2(), CobColumnsVisual_c1(), color);
Ctx_cobArrow(context, plane, rt.point(), CobColumnsVisual_c1(), rt.color.secondary, 2.5);
Ctx_cobArrow(context, plane, rt.point(), CobColumnsVisual_c2(), rt.color.secondary, 2.5);
Ctx_cobArrow(context, plane, rt.point(), corner, SeqColor_point());
Ctx_cobArrow(context, plane, corner, here, rt.color.ink);
Ctx_seqDot(context, CobPlane_at_2(plane, target), SeqColor_good(), 7, true);
Ctx_cobTag(context, ("" + "f(b" + sub + (")")), rt.point((CobPlane_at_2(plane, target).x + ((current === 0) ? 17 : (-17))), CobPlane_at_2(plane, target).y), SeqColor_good(), ((current === 0) ? rt.unit.leading : rt.unit.trailing));
Ctx_cobTag(context, "c₁", rt.point((CobPlane_at_2(plane, CobColumnsVisual_c1()).x + 14), (CobPlane_at_2(plane, CobColumnsVisual_c1()).y + 6)), rt.color.secondary);
Ctx_cobTag(context, "c₂", rt.point((CobPlane_at_2(plane, CobColumnsVisual_c2()).x - 15), (CobPlane_at_2(plane, CobColumnsVisual_c2()).y - 4)), rt.color.secondary);
Ctx_seqDot(context, CobPlane_at_2(plane, here), SeqColor_marker(), 5.5);
}));
let $__builder3 = SeqSlider(rt.text("Zahl vor c₁ (blau)", "Number before c₁ (blue)"), rt.seqNumber(self.a, 0), rt.binding(self, "a"), new rt.Range((-2), 2, true));
let $__builder4 = SeqSlider(rt.text("Zahl vor c₂", "Number before c₂"), rt.seqNumber(self.b, 0), rt.binding(self, "b"), new rt.Range((-1), 2, true));
let $__builder5 = rt.v.block($__builder2$2, $__builder3, $__builder4);
$__builder1$3 = rt.v.maybe($__builder5);
} else {
$__builder1$3 = rt.v.maybe(null);
}
let $__builder6;
if (finished) {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, rt.text("Probe mit v = b₁ + b₂, also den Koordinaten (1, 1): Die Matrix ergibt (1, 2). Und 1 · c₁ + 2 · c₂ = (−1, 5) ist genau f(b₁) + f(b₂).", "Check with v = b₁ + b₂, that is, coordinates (1, 1): the matrix gives (1, 2). And 1 · c₁ + 2 · c₂ = (−1, 5) is exactly f(b₁) + f(b₂)."));
let $__builder8 = SeqButton(rt.text("Noch einmal", "Start over"), "arrow.counterclockwise", undefined, (() => {
self.filled = 0;
self.a = 0;
self.b = 0;
}));
let $__builder9 = rt.v.block($__builder7, $__builder8);
$__builder6 = rt.v.either(0, rt.v.either(0, $__builder9));
} else if (match) {
let $__builder10 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Angekommen. Die Spalte besteht aus deinen beiden Zahlen, nicht aus ") + cobPair_2(target) + "."), ("" + ("You made it. The column consists of your two numbers, not of ") + cobPair_2(target) + ".")));
let $__builder11 = SeqButton(rt.text(("" + ("Als Spalte ") + rt.int((current + 1)) + (" eintragen")), ("" + ("Enter as column ") + rt.int((current + 1)))), "square.and.pencil", undefined, (() => {
self.filled = Math.min(2, (current + 1));
self.a = 0;
self.b = 0;
}));
let $__builder12 = rt.v.block($__builder10, $__builder11);
$__builder6 = rt.v.either(0, rt.v.either(1, $__builder12));
} else {
let $__builder13 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Du bist bei ") + cobPair_2(here) + (". Wie oft brauchst du c₁, wie oft c₂?")), ("" + ("You are at ") + cobPair_2(here) + (". How many times do you need c₁, how many times c₂?"))));
let $__builder14 = $__builder13;
$__builder6 = rt.v.either(1, $__builder14);
}
return rt.v.block($__builder0$3, $__builder1$3, $__builder6);
})), "success", match, ((_u$2, now) => now));
return $__builder0$4;
}
export function CobColumnsVisual_matrix(self, done) {
let c = CobColumnsVisual_columns();
let top = rt.seq.map(new rt.Range(0, 2, false), (($0) => (($0 < done) ? rt.seqNumber(rt.seq.at(c, $0)[0], 0) : "?")));
let bottom = rt.seq.map(new rt.Range(0, 2, false), (($0$2) => (($0$2 < done) ? rt.seqNumber(rt.seq.at(c, $0$2)[1], 0) : "?")));
return [top, bottom];
}
export const CobPathVisual = rt.struct("CobPathVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "step", w: 'State', d: () => 0 }, { n: "wrong", w: 'State', d: () => null }], { body: (self) => CobPathVisual_body(self) });
export const CobPathVisual_values = rt.lazy(() => [rt.point(2, 1), rt.point(2, (-1)), rt.point(3, 4), rt.point(5, 0)]);
export const CobPathVisual_routes = rt.lazy(() => [[0, 2, 3, 1], [2, 0, 1, 3]]);
export const CobPathVisual_keys = rt.lazy(() => [[0, 1, 2], [2, 1, 0]]);
export function CobPathVisual_name(key, mode) {
return ((key === 0) ? "S" : ((key === 2) ? "S⁻¹" : ((mode === 0) ? "A" : "A′")));
}
export function CobPathVisual_body(self) {
let kind = ((self.mode === 0) ? 0 : 1);
let at = Math.min(Math.max(self.step, 0), 3);
let route = rt.seq.at(CobPathVisual_routes(), kind); let keys = rt.seq.at(CobPathVisual_keys(), kind);
let finished = (at === 3);
let product = rt.seq.joined(rt.seq.map(rt.seq.reversed(rt.seq.prefix(keys, at)), (($0) => CobPathVisual_name($0, kind))), " · ");
let $__builder0$5 = rt.v.hapticWhen(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("A′ gesucht", "find A′"), rt.text("A gesucht", "find A")], ({ get: (() => self.mode), set: (($0$2) => {
self.mode = $0$2;
self.step = 0;
self.wrong = null;
}) }));
let $__builder1 = SeqPlot(224, rt.text(("" + ("Viereck mit vier Stationen, erreicht sind ") + rt.int((at + 1)) + (" von 4. Bisheriges Produkt: ") + product), ("" + ("Square with four stations, ") + rt.int((at + 1)) + (" of 4 reached. Product so far: ") + product)), ((context, size) => {
let box = rt.size(104, 46);
let left = (14 + (box.width / 2)); let right = ((size.width - 14) - (box.width / 2));
let top = 62; let bottom = (size.height - 52);
let spots = [rt.point(left, top), rt.point(right, top), rt.point(left, bottom), rt.point(right, bottom)];
Ctx_seqLabel(context, rt.text("in der Basis B", "in the basis B"), rt.point((size.width / 2), 15), undefined, rt.color.secondary, 13, true);
Ctx_seqLabel(context, rt.text("gewöhnliche Koordinaten", "ordinary coordinates"), rt.point((size.width / 2), (size.height - 13)), undefined, rt.color.secondary, 13, true);
let y = ((kind === 0) ? top : bottom);
Ctx_seqLine(context, rt.point(((left + (box.width / 2)) + 6), y), rt.point(((right - (box.width / 2)) - 6), y), (finished ? SeqColor_good() : rt.color.tertiary), 3, (!finished));
Ctx_cobTag(context, (((kind === 0) ? "A′" : "A") + (finished ? "" : " ?")), rt.point((size.width / 2), y), (finished ? SeqColor_good() : rt.color.secondary), undefined, 15);
$L1: for (const i of rt.iter(new rt.Range(0, 3, false))) {

let from = rt.seq.at(spots, rt.seq.at(route, i)); let to = rt.seq.at(spots, rt.seq.at(route, (i + 1)));
let used = (i < at);
let color = (used ? SeqColor_point() : rt.color.tertiary);
let start; let end;
if ((from.x === to.x)) {
let sign = ((to.y > from.y) ? 1 : (-1));
start = rt.point(from.x, (from.y + (sign * ((box.height / 2) + 4))));
end = rt.point(to.x, (to.y - (sign * ((box.height / 2) + 4))));
} else {
start = rt.point(((from.x + (box.width / 2)) + 4), from.y);
end = rt.point(((to.x - (box.width / 2)) - 4), to.y);
}
Ctx_cobTip(context, start, end, color, (used ? 4 : 2));
if (used) {
Ctx_cobTag(context, CobPathVisual_name(rt.seq.at(keys, i), kind), rt.point((((start.x + end.x) / 2) - ((from.x === to.x) ? 0 : 4)), ((start.y + end.y) / 2)), rt.color.accentText, undefined, 16);
}
}
$L2: for (const i$2 of rt.iter(new rt.Range(0, 4, false))) {

let place = (rt.seq.firstIndex(route, i$2) ?? 0);
let known = (place <= at);
let rect = rt.rect((rt.seq.at(spots, i$2).x - (box.width / 2)), (rt.seq.at(spots, i$2).y - (box.height / 2)), box.width, box.height);
let shape = rt.paths.rounded(rt.paths.empty(), rect, 12);
rt.ctx.fill(context, shape, rt.color.card);
if ((place === at)) {
rt.ctx.fill(context, shape, rt.alpha(SeqColor_marker(), 0.35));
}
rt.ctx.stroke(context, shape, ((place === at) ? SeqColor_marker() : (known ? SeqColor_point() : rt.color.tertiary)), 2);
let title = rt.seq.at(["[v] bez. B", "[f(v)] bez. B", "v", "f(v)"], i$2);
let english = rt.seq.at(["[v] w.r.t. B", "[f(v)] w.r.t. B", "v", "f(v)"], i$2);
Ctx_seqLabel(context, rt.text(title, english), rt.point(rt.seq.at(spots, i$2).x, (rt.seq.at(spots, i$2).y - 11)), undefined, ((place === at) ? rt.color.ink : rt.color.secondary), 12, true);
Ctx_seqLabel(context, (known ? cobPair_2(rt.seq.at(CobPathVisual_values(), i$2)) : "?"), rt.point(rt.seq.at(spots, i$2).x, (rt.seq.at(spots, i$2).y + 9)), undefined, rt.color.ink, 17, true);
}
}));
let $__builder2$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Produkt, von rechts gelesen", "Product, read from the right")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(((product === "") ? "…" : product)), rt.appFont(19, "bold")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3;
if (finished) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, ((kind === 0) ? rt.text("Angekommen. Der Umweg ist S⁻¹ · A · S, und A′ macht dasselbe in einem Schritt: aus (2, 1) wird (2, −1).", "You made it. The detour is S⁻¹ · A · S, and A′ does the same in one step: (2, 1) becomes (2, −1).") : rt.text("Angekommen. Diesmal ist der Umweg S · A′ · S⁻¹, und A macht dasselbe in einem Schritt: aus (3, 4) wird (5, 0).", "You made it. This time the detour is S · A′ · S⁻¹, and A does the same in one step: (3, 4) becomes (5, 0).")));
let $__builder5 = SeqButton(((kind === 0) ? rt.text("Jetzt A gesucht", "Now find A") : rt.text("Noch einmal", "Start over")), ((kind === 0) ? "arrow.right" : "arrow.counterclockwise"), undefined, (() => {
self.mode = ((kind === 0) ? 1 : 0);
self.step = 0;
self.wrong = null;
}));
let $__builder6 = rt.v.block($__builder4, $__builder5);
$__builder3 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = rt.v.each([1, 2, 0], (($k3) => $k3), ((key) => {
let $__builder0$3 = SeqButton(CobPathVisual_name(key, kind), undefined, undefined, (() => CobPathVisual_choose(self, key)));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder8;
{ let $c4, wrong; if (($c4 = self.wrong, true) && $c4 != null && (wrong = $c4, true)) {
let $__builder9 = SeqStatus(SeqStatus_Mood.bad, CobPathVisual_reason(self, wrong, kind, at));
let $__builder10 = $__builder9;
$__builder8 = rt.v.either(0, rt.v.either(0, $__builder10));
} else if ((at === 0)) {
let $__builder11 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Du startest im gelben Feld. Welche Matrix kann mit diesen Zahlen etwas anfangen und bringt dich weiter?", "You start in the yellow box. Which matrix can handle these numbers and gets you further?"));
let $__builder12 = $__builder11;
$__builder8 = rt.v.either(0, rt.v.either(1, $__builder12));
} else {
let $__builder13 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Gut. Was hast du jetzt in der Hand, einen Ort oder Zahlen vor b₁ und b₂?", "Good. What do you have now, a place or numbers before b₁ and b₂?"));
let $__builder14 = $__builder13;
$__builder8 = rt.v.either(1, $__builder14);
} }
let $__builder15 = rt.v.block($__builder7, $__builder8);
$__builder3 = rt.v.either(1, $__builder15);
}
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3);
})), "success", self.step, ((_u, now) => (now === 3))), "error", self.wrong, ((_u$2, now$2) => !rt.eq(now$2, null)));
return $__builder0$5;
}
export function CobPathVisual_choose(self, key) {
let keys = rt.seq.at(CobPathVisual_keys(), ((self.mode === 0) ? 0 : 1));
if (!(rt.seq.contains(rt.seq.indices(keys), self.step))) {
return;
}
if ((rt.seq.at(keys, self.step) === key)) {
(self.step = (self.step + 1));
self.wrong = null;
} else {
self.wrong = key;
}
}
export function CobPathVisual_reason(self, key, kind, at) {
let n = CobPathVisual_name(key, kind);
let inB = (rt.seq.at(rt.seq.at(CobPathVisual_routes(), kind), at) < 2);
let wantsB = ((key === 0) || ((key === 1) && (kind === 1)));
if (!rt.eq(inB, wantsB)) {
return (wantsB ? rt.text(("" + n + (" erwartet Zahlen vor b₁ und b₂. Du hast gerade gewöhnliche Koordinaten.")), ("" + n + (" expects numbers before b₁ and b₂. Right now you have ordinary coordinates."))) : rt.text(("" + n + (" erwartet gewöhnliche Koordinaten. Du hast gerade Zahlen vor b₁ und b₂.")), ("" + n + (" expects ordinary coordinates. Right now you have numbers before b₁ and b₂."))));
}
if ((key === 1)) {
return rt.text("Abgebildet hast du schon. Ein zweites Mal wäre eine andere Abbildung.", "You have already applied the map. A second time would be a different map.");
}
return rt.text("Damit gingst du zurück zum Start. Erst muss abgebildet werden.", "That would take you back to the start. First the map has to be applied.");
}
export const CobInvariantsVisual = rt.struct("CobInvariantsVisual", 'view', [{ n: "first", w: 'State', d: () => 0.0 }, { n: "second", w: 'State', d: () => 6.0 }], { body: (self) => CobInvariantsVisual_body(self) });
export function CobInvariantsVisual_body(self) {
let t1 = ((self.first * Math.PI) / 12); let t2 = ((self.second * Math.PI) / 12);
let b1 = rt.point(Math.cos(t1), Math.sin(t1)); let b2 = rt.point(Math.cos(t2), Math.sin(t2));
let f1 = rt.point(((2 * b1.x) + b1.y), (b1.x + (2 * b1.y)));
let f2 = rt.point(((2 * b2.x) + b2.y), (b2.x + (2 * b2.y)));
let basis = !rt.eq(self.first, self.second);
let d = (basis ? ((b1.x * b2.y) - (b1.y * b2.x)) : 1);
let a = (((f1.x * b2.y) - (f1.y * b2.x)) / d);
let c = (((b1.x * f1.y) - (b1.y * f1.x)) / d);
let b = (((f2.x * b2.y) - (f2.y * b2.x)) / d);
let e = (((b1.x * f2.y) - (b1.y * f2.x)) / d);
let leftZero = (Math.abs(c) < 0.005); let rightZero = (Math.abs(b) < 0.005);
let done = ((basis && leftZero) && rightZero);
let trace = (a + e);
let number = ((a * e) - (b * c));
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(224, rt.text(("" + ("Basisvektoren bei ") + rt.seqNumber((self.first * 15), 0) + (" und ") + rt.seqNumber((self.second * 15), 0) + (" Grad und ihre Bilder")), ("" + ("Basis vectors at ") + rt.seqNumber((self.first * 15), 0) + (" and ") + rt.seqNumber((self.second * 15), 0) + (" degrees and their images"))), ((context, size) => {
let plane = CobPlane_init(((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size), new rt.Range((-3.7), 3.7, true), new rt.Range((-1.6), 3.4, true));
Ctx_cobAxes(context, plane);
$L2: for (const $i1 of rt.iter([[b1, SeqColor_point()], [b2, rt.color.ink]])) {
if (!(true)) continue; let v = $i1[0]; let color = $i1[1];
Ctx_seqLine(context, CobPlane_at(plane, ((-9) * v.x), ((-9) * v.y)), CobPlane_at(plane, (9 * v.x), (9 * v.y)), rt.alpha(color, 0.22), 1.5);
}
Ctx_cobArrow(context, plane, rt.point(), f1, rt.alpha(SeqColor_good(), 0.6), 6);
Ctx_cobArrow(context, plane, rt.point(), f2, rt.alpha(SeqColor_good(), 0.6), 6);
Ctx_cobArrow(context, plane, rt.point(), b1, SeqColor_point(), 3);
Ctx_cobArrow(context, plane, rt.point(), b2, rt.color.ink, 3);
if (basis) {
$L4: for (const $i3 of rt.iter([["f(b₁)", f1], ["f(b₂)", f2]])) {
if (!(true)) continue; let name = $i3[0]; let f = $i3[1];
let p = CobPlane_at_2(plane, f);
let length = Math.max(0.1, Math.sqrt(((f.x * f.x) + (f.y * f.y))));
Ctx_cobTag(context, name, rt.point((p.x + ((24 * f.x) / length)), (p.y - ((13 * f.y) / length))), SeqColor_good());
}
}
}));
let $__builder1 = SeqSlider(rt.text("Richtung von b₁ (blau)", "Direction of b₁ (blue)"), (rt.seqNumber((self.first * 15), 0) + "°"), rt.binding(self, "first"), new rt.Range(0, 11, true));
let $__builder2 = SeqSlider(rt.text("Richtung von b₂", "Direction of b₂"), (rt.seqNumber((self.second * 15), 0) + "°"), rt.binding(self, "second"), new rt.Range(0, 11, true));
let $__builder3 = rt.v.flex(rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label("A′ ="), rt.appFont(18, "bold")), rt.color.ink);
let $__builder1$2 = CobMatrix((basis ? [[rt.seqNumber(a), rt.seqNumber(b)], [rt.seqNumber(c), rt.seqNumber(e)]] : [["–", "–"], ["–", "–"]]), rt.size(74, 34), ((i, j) => {
if (!(basis && (i !== j))) {
return null;
}
return (((i === 0) ? rightZero : leftZero) ? SeqColor_good() : SeqColor_bad());
}));
return rt.v.block($__builder0$2, $__builder1$2);
})), undefined, undefined, Infinity);
let $__builder4 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$3 = CobReading(rt.text("Spur", "trace"), (basis ? rt.seqNumber(trace) : "–"));
let $__builder1$3 = CobReading("ad − bc", (basis ? rt.seqNumber(number) : "–"));
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder5;
if ((!basis)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text("Beide Vektoren liegen auf derselben Geraden. Das ist keine Basis, also gibt es auch keine Matrix.", "Both vectors lie on the same line. That is not a basis, so there is no matrix either."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if (done) {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text("Gefunden. Jedes Bild liegt auf der Geraden seines Basisvektors, einmal dreifach so lang, einmal gleich lang.", "Found it. Each image lies on the line of its basis vector, one three times as long, one of equal length."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else if ((leftZero || rightZero)) {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Eine Null steht schon. ") + (leftZero ? "b₁" : "b₂") + (" wird nur noch gestreckt. Drehe jetzt den anderen Vektor.")), ("" + ("One zero is there. ") + (leftZero ? "b₁" : "b₂") + (" is now only stretched. Turn the other vector."))));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, rt.v.either(0, $__builder11));
} else {
let $__builder12 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Die Einträge ändern sich. Und die beiden Zahlen darunter? Suche Richtungen, in denen Vektor und Bild auf einer Geraden liegen.", "The entries change. What about the two numbers below? Look for directions where vector and image lie on one line."));
let $__builder13 = $__builder12;
$__builder5 = rt.v.either(1, rt.v.either(1, $__builder13));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", done, ((_u, now) => now));
return $__builder0$4;
}
