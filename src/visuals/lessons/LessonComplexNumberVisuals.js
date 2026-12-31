// Erzeugt mit `npm run port-visuals` aus LessonComplexNumberVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const CplxNumber = rt.struct("CplxNumber", 'plain', [{ n: "a" }, { n: "b" }]);
export function CplxNumber_$17(l, r) {
return CplxNumber((l.a + r.a), (l.b + r.b));
}
export function CplxNumber_$16(l, r) {
let real = ((l.a * r.a) - (l.b * r.b));
let imaginary = ((l.a * r.b) + (l.b * r.a));
return CplxNumber(real, imaginary);
}
export function CplxNumber_length(self) {
return Math.sqrt(((self.a * self.a) + (self.b * self.b)));
}
export function CplxNumber_text(self) {
let size = Math.abs(self.b);
let unit = (((Math.abs((size - 1)) < 1e-9) ? "" : rt.seqNumber(size, 2)) + "i");
if ((size < 1e-9)) {
return rt.seqNumber(self.a, 2);
}
if ((Math.abs(self.a) < 1e-9)) {
return (((self.b < 0) ? "−" : "") + unit);
}
return ((rt.seqNumber(self.a, 2) + ((self.b < 0) ? " − " : " + ")) + unit);
}
export function CplxNumber_bracketed(self) {
let single = (((Math.abs(self.b) < 1e-9) && (self.a >= 0)) || ((Math.abs(self.a) < 1e-9) && (self.b >= 0)));
return (single ? CplxNumber_text(self) : (("(" + CplxNumber_text(self)) + ")"));
}
export const CplxMap = rt.struct("CplxMap", 'plain', [{ n: "size" }, { n: "center" }, { n: "unit" }]);
export function CplxMap_at(self, a, b) {
return rt.point(((self.size.width / 2) + ((a - self.center.a) * self.unit)), ((self.size.height / 2) - ((b - self.center.b) * self.unit)));
}
export function CplxMap_at_2(self, z) {
return CplxMap_at(self, z.a, z.b);
}
export function Ctx_cplxArrow(self, start, end, color, width = 4, dashed = false) {
let length = Math.hypot((end.x - start.x), (end.y - start.y));
if (!((length > 2))) {
return;
}
let angle = Math.atan2((end.y - start.y), (end.x - start.x));
let head = Math.min((length * 0.45), (4 + (2.4 * width)));
Ctx_seqLine(self, start, end, color, width, dashed);
let tip = rt.paths.empty();
$L1: for (const side of rt.iter([2.6, (-2.6)])) {

(tip = rt.paths.move(tip, end));
(tip = rt.paths.line(tip, rt.point((end.x + (head * Math.cos((angle + side)))), (end.y + (head * Math.sin((angle + side)))))));
}
rt.ctx.stroke(self, tip, color, rt.strokeStyle(width, "round", "round"));
}
export function Ctx_cplxAxes(self, map, x, y, labelsX, labelsY, names = true) {
let origin = CplxMap_at(map, 0, 0);
$L1: for (const column of rt.iter(x)) {

$L2: for (const row of rt.iter(y)) {

let p = CplxMap_at(map, column, row);
rt.ctx.fill(self, rt.paths.ellipse(rt.paths.empty(), rt.rect((p.x - 1.2), (p.y - 1.2), 2.4, 2.4)), rt.alpha(rt.color.tertiary, 0.7));
}
}
Ctx_seqLine(self, rt.point(0, origin.y), rt.point(map.size.width, origin.y), rt.color.tertiary, 1.2);
Ctx_seqLine(self, rt.point(origin.x, 0), rt.point(origin.x, map.size.height), rt.color.tertiary, 1.2);
$L3: for (const value of rt.iter(labelsX)) {

Ctx_seqLabel(self, rt.seqNumber(value, 0), rt.point(CplxMap_at(map, value, 0).x, (origin.y + 13)));
}
$L4: for (const value$2 of rt.iter(labelsY)) {

Ctx_seqLabel(self, CplxNumber_text(CplxNumber(0, value$2)), rt.point((origin.x - 6), CplxMap_at(map, 0, value$2).y), rt.unit.trailing);
}
if (!(names)) {
return;
}
Ctx_seqLabel(self, "Re", rt.point((map.size.width - 8), (origin.y - 10)), rt.unit.trailing, undefined, undefined, true);
Ctx_seqLabel(self, "Im", rt.point((origin.x + 7), 11), rt.unit.leading, undefined, undefined, true);
}
export function Ctx_cplxCircle(self, map, center, radius, color, fillOpacity = 0, dashed = false) {
let middle = CplxMap_at_2(map, center);
let r = (radius * map.unit);
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((middle.x - r), (middle.y - r), (2 * r), (2 * r)));
if ((fillOpacity > 0)) {
rt.ctx.fill(self, circle, rt.alpha(color, fillOpacity));
}
rt.ctx.stroke(self, circle, color, rt.strokeStyle(2.5, undefined, undefined, undefined, (dashed ? [5, 5] : [])));
}
export function Ctx_cplxTarget(self, p, color = rt.color.seq_good) {
rt.ctx.stroke(self, rt.paths.ellipse(rt.paths.empty(), rt.rect((p.x - 10), (p.y - 10), 20, 20)), color, 3);
}
export const CplxRow = rt.struct("CplxRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => CplxRow_body(self) });
export function CplxRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 10, (() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary), false, true);
let $__builder1 = rt.v.spacer(6);
let $__builder2 = rt.v.fixed(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const CplxLegend = rt.struct("CplxLegend", 'view', [{ n: "items" }], { body: (self) => CplxLegend_body(self) });
export function CplxLegend_body(self) {
let $__builder0$4 = rt.v.a11yChildren(rt.v.hstack(undefined, 12, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(self.items), (($k1) => $k1), ((index) => {
let $__builder0$2 = rt.v.hstack(undefined, 5, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), rt.seq.at(self.items, index)[0]), 9, 9);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(self.items, index)[1]), rt.appFont(13, "medium")), rt.color.secondary), 1), 0.8);
return rt.v.block($__builder0, $__builder1);
}));
return $__builder0$2;
}));
return $__builder0$3;
})), "combine");
return $__builder0$4;
}
export const CplxTurnVisual = rt.struct("CplxTurnVisual", 'view', [{ n: "degrees", w: 'State', d: () => 0.0 }], { body: (self) => CplxTurnVisual_body(self) });
export function CplxTurnVisual_tip(self, angle) {
return CplxNumber(Math.cos(((angle * Math.PI) / 180)), Math.sin(((angle * Math.PI) / 180)));
}
export function CplxTurnVisual_message(self) {
let total = (Math.trunc((2 * self.degrees)) % 360);
$W2: { const $s1 = Math.trunc(self.degrees);
if (rt.eq(0, $s1)) {
return [SeqStatus_Mood.neutral, rt.text("Noch keine Drehung. Schiebe den Regler, bis der blaue Pfeil auf dem grünen Ziel liegt.", "No turn yet. Move the slider until the blue arrow lies on the green target.")];
break $W2; }
if (rt.eq(90, $s1)) {
return [SeqStatus_Mood.good, rt.text("Links um und noch einmal links um: genau eine Kehrtwende. Es gibt noch einen zweiten Winkel, der passt. Findest du ihn?", "Turn left and turn left again: exactly a U-turn. There is a second angle that works. Can you find it?")];
break $W2; }
if (rt.eq(180, $s1)) {
return [SeqStatus_Mood.bad, rt.text("Das ist selbst schon eine Kehrtwende. Zweimal gegeben schaut der Roboter wieder nach rechts.", "This is already a U-turn. Given twice, the robot faces right again.")];
break $W2; }
if (rt.eq(270, $s1)) {
return [SeqStatus_Mood.good, rt.text("270° nach links ist dasselbe wie rechts um. Auch zweimal rechts um ist eine Kehrtwende.", "270° to the left is the same as turning right. Turning right twice is a U-turn, too.")];
break $W2; }
{
return [SeqStatus_Mood.neutral, rt.text(("" + ("Nach zwei Befehlen steht der Pfeil bei ") + rt.int(total) + ("°. Eine Kehrtwende wäre 180°.")), ("" + ("After two commands the arrow is at ") + rt.int(total) + ("°. A U-turn would be 180°.")))];
break $W2; }
}
}
export function CplxTurnVisual_body(self) {
let hit = ((self.degrees === 90) || (self.degrees === 270));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text(("" + ("Pfeil des Roboters nach einem Befehl von ") + rt.int(Math.trunc(self.degrees)) + (" Grad und nach zwei Befehlen")), ("" + ("The robot's arrow after one command of ") + rt.int(Math.trunc(self.degrees)) + (" degrees and after two commands"))), ((context, size) => {
let map = CplxMap(size, CplxNumber(0, 0), 92);
let origin = CplxMap_at(map, 0, 0);
Ctx_seqLine(context, rt.point(0, origin.y), rt.point(size.width, origin.y), rt.color.tertiary, 1.2);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((origin.x - map.unit), (origin.y - map.unit), (2 * map.unit), (2 * map.unit))), rt.alpha(rt.color.tertiary, 0.5), 1);
Ctx_seqLabel(context, "1", rt.point((CplxMap_at(map, 1, 0).x + 14), (origin.y + 12)), undefined, undefined, 14, true);
Ctx_seqLabel(context, "−1", rt.point((CplxMap_at(map, (-1), 0).x - 18), (origin.y + 12)), undefined, SeqColor_good(), 14, true);
Ctx_cplxTarget(context, CplxMap_at(map, (-1), 0));
Ctx_cplxArrow(context, origin, CplxMap_at(map, 1, 0), rt.color.tertiary, 4);
Ctx_cplxArrow(context, origin, CplxMap_at_2(map, CplxTurnVisual_tip(self, (2 * self.degrees))), (hit ? SeqColor_good() : SeqColor_point()), 6);
Ctx_cplxArrow(context, origin, CplxMap_at_2(map, CplxTurnVisual_tip(self, self.degrees)), SeqColor_marker(), 5);
Ctx_seqDot(context, origin, rt.color.ink, 7);
}));
let $__builder1 = CplxLegend([[rt.color.tertiary, rt.text("Start", "Start")], [SeqColor_marker(), rt.text("nach 1 Befehl", "after 1 command")], [(hit ? SeqColor_good() : SeqColor_point()), rt.text("nach 2 Befehlen", "after 2 commands")]]);
let $__builder2 = SeqSlider(rt.text("Drehung je Befehl (nach links)", "Turn per command (to the left)"), ("" + rt.int(Math.trunc(self.degrees)) + ("°")), rt.binding(self, "degrees"), new rt.Range(0, 345, true), 15);
let $__builder3 = SeqStatus(CplxTurnVisual_message(self)[0], CplxTurnVisual_message(self)[1]);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", hit, ((_u, now) => now));
return $__builder0$2;
}
export const CplxRouteVisual = rt.struct("CplxRouteVisual", 'view', [{ n: "c", w: 'State', d: () => 1.0 }, { n: "d", w: 'State', d: () => 1.0 }], { body: (self) => CplxRouteVisual_body(self) });
export function CplxRouteVisual_body(self) {
let first = CplxNumber(2, 1); let second = CplxNumber(self.c, self.d); let goal = CplxNumber((-1), 3);
let end = CplxNumber_$17(first, second);
let hit = rt.eq(end, goal);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Erste Etappe zu 2 plus i, zweite Etappe ") + CplxNumber_text(second) + (", Ankunft bei ") + CplxNumber_text(end)), ("" + ("First leg to 2 plus i, second leg ") + CplxNumber_text(second) + (", arrival at ") + CplxNumber_text(end))), ((context, size) => {
let map = CplxMap(size, CplxNumber(0.6, 1.2), 32);
Ctx_cplxAxes(context, map, new rt.Range((-4), 5, true), new rt.Range((-2), 4, true), [(-4), (-2), 2, 4], [(-2), 2, 4]);
Ctx_cplxTarget(context, CplxMap_at_2(map, goal));
Ctx_seqLabel(context, rt.text("Paket", "Parcel"), rt.point((CplxMap_at_2(map, goal).x - 34), CplxMap_at_2(map, goal).y), undefined, SeqColor_good(), 13, true);
Ctx_cplxArrow(context, CplxMap_at(map, 0, 0), CplxMap_at_2(map, first), SeqColor_point(), 5);
Ctx_cplxArrow(context, CplxMap_at_2(map, first), CplxMap_at_2(map, end), SeqColor_marker(), 5);
Ctx_seqDot(context, CplxMap_at_2(map, end), (hit ? SeqColor_good() : rt.color.ink), 5.5);
}));
let $__builder1 = CplxLegend([[SeqColor_point(), rt.text("1. Etappe: 2 + i", "Leg 1: 2 + i")], [SeqColor_marker(), rt.text(("" + ("2. Etappe: ") + CplxNumber_text(second)), ("" + ("Leg 2: ") + CplxNumber_text(second)))]]);
let $__builder2 = SeqSlider(rt.text("Nach rechts (Realteil)", "To the right (real part)"), rt.seqNumber(self.c, 0), rt.binding(self, "c"), new rt.Range((-4), 3, true));
let $__builder3 = SeqSlider(rt.text("Nach oben (Imaginärteil)", "Upwards (imaginary part)"), rt.seqNumber(self.d, 0), rt.binding(self, "d"), new rt.Range((-3), 3, true));
let $__builder4 = CplxRow(rt.text("Ankunft", "Arrival"), ("" + "(2 + i) + " + CplxNumber_bracketed(second) + (" = ") + CplxNumber_text(end)), (hit ? SeqColor_good() : rt.color.ink));
let $__builder5 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (hit ? rt.text("Angekommen. Von 2 nach −1 sind es 3 Schritte nach links, von 1 nach 3 sind es 2 nach oben. Jede Richtung zählt für sich.", "Arrived. From 2 to −1 it is 3 steps left, from 1 to 3 it is 2 steps up. Each direction counts on its own.") : CplxRouteVisual_hint(self, goal, end)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", hit, ((_u, now) => now));
return $__builder0$2;
}
export function CplxRouteVisual_hint(self, goal, end) {
if ((end.a === goal.a)) {
return rt.text("Der Realteil passt. Jetzt fehlt noch die Höhe.", "The real part fits. Now adjust the height.");
}
if ((end.b === goal.b)) {
return rt.text("Die Höhe passt. Jetzt fehlt noch der Realteil.", "The height fits. Now adjust the real part.");
}
return rt.text(("" + ("Der Roboter landet bei ") + CplxNumber_text(end) + (". Das Paket liegt bei −1 + 3i.")), ("" + ("The robot ends up at ") + CplxNumber_text(end) + (". The parcel is at −1 + 3i.")));
}
export const CplxCommandVisual = rt.struct("CplxCommandVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "c", w: 'State', d: () => 1.0 }, { n: "d", w: 'State', d: () => 0.0 }], { body: (self) => CplxCommandVisual_body(self) });
export const CplxCommandVisual_goals = rt.lazy(() => [CplxNumber((-1), 2), CplxNumber(3, (-1)), CplxNumber(0, 5)]);
export function CplxCommandVisual_body(self) {
let z = CplxNumber(2, 1); let turned = CplxNumber((-1), 2); let command = CplxNumber(self.c, self.d);
let straight = CplxNumber((self.c * z.a), (self.c * z.b));
let result = CplxNumber_$16(command, z); let goal = rt.seq.at(CplxCommandVisual_goals(), self.choice);
let hit = rt.eq(result, goal);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(CplxCommandVisual_goals(), (($0) => (rt.text("Ziel ", "Target ") + CplxNumber_text($0)))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(270, rt.text(("" + ("Pfeil 2 plus i nach dem Befehl mal ") + CplxNumber_text(command) + (": ") + CplxNumber_text(result)), ("" + ("Arrow 2 plus i after the command times ") + CplxNumber_text(command) + (": ") + CplxNumber_text(result))), ((context, size) => {
let map = CplxMap(size, CplxNumber(0, 1.1), 26);
Ctx_cplxAxes(context, map, new rt.Range((-6), 6, true), new rt.Range((-4), 6, true), [(-4), (-2), 2, 4], [(-2), 4]);
let origin = CplxMap_at(map, 0, 0);
Ctx_cplxTarget(context, CplxMap_at_2(map, goal));
Ctx_cplxArrow(context, origin, CplxMap_at_2(map, z), SeqColor_point(), (rt.eq(result, z) ? 10 : 5));
Ctx_seqLabel(context, "z", rt.point((CplxMap_at_2(map, z).x + 11), (CplxMap_at_2(map, z).y - 5)), undefined, SeqColor_point(), 15, true);
Ctx_cplxArrow(context, origin, CplxMap_at_2(map, turned), rt.alpha(SeqColor_point(), 0.45), 3);
Ctx_seqLabel(context, "iz", rt.point((CplxMap_at_2(map, turned).x - 21), (CplxMap_at_2(map, turned).y - 4)), undefined, SeqColor_point(), 15, true);
if ((!rt.eq(self.d, 0) && !rt.eq(self.c, 0))) {
Ctx_seqLine(context, origin, CplxMap_at_2(map, straight), rt.color.secondary, 2, true);
Ctx_seqLine(context, CplxMap_at_2(map, straight), CplxMap_at_2(map, result), rt.color.secondary, 2, true);
}
Ctx_cplxArrow(context, origin, CplxMap_at_2(map, result), (hit ? SeqColor_good() : SeqColor_marker()), 5);
Ctx_seqDot(context, origin, rt.color.ink, 4);
}));
let $__builder2 = SeqSlider(rt.text("c, so oft der Pfeil z", "c, copies of the arrow z"), ("c = " + rt.seqNumber(self.c, 0)), rt.binding(self, "c"), new rt.Range((-2), 2, true));
let $__builder3 = SeqSlider(rt.text("d, so oft die Vierteldrehung iz", "d, copies of the quarter turn iz"), ("d = " + rt.seqNumber(self.d, 0)), rt.binding(self, "d"), new rt.Range((-1), 2, true));
let $__builder4 = CplxRow(rt.text("Befehl", "Command"), ("" + CplxNumber_bracketed(command) + (" · (2 + i) = ") + CplxNumber_text(result)), (hit ? SeqColor_good() : rt.color.ink));
let $__builder5 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (hit ? rt.seq.at([rt.text("Getroffen mit „mal i“. Null Pfeile geradeaus, eine Vierteldrehung: links um.", "Hit with “times i”. No copies straight ahead, one quarter turn: turn left."), rt.text("Getroffen mit „mal (1 − i)“. Einmal der Pfeil, dann seine Vierteldrehung andersherum.", "Hit with “times (1 − i)”. One copy of the arrow, then its quarter turn the other way round."), rt.text("Getroffen mit „mal (1 + 2i)“. Einmal der Pfeil und zweimal seine Vierteldrehung.", "Hit with “times (1 + 2i)”. One copy of the arrow and two of its quarter turn.")], self.choice) : rt.text(("" + ("Der Pfeil zeigt zu ") + CplxNumber_text(result) + (", das Ziel ist ") + CplxNumber_text(goal) + (". Baue es aus z und iz zusammen.")), ("" + ("The arrow points to ") + CplxNumber_text(result) + (", the target is ") + CplxNumber_text(goal) + (". Build it from z and iz.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", hit, ((_u, now) => now));
return $__builder0$2;
}
export const CplxPartnerVisual = rt.struct("CplxPartnerVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "t", w: 'State', d: () => 0.0 }], { body: (self) => CplxPartnerVisual_body(self) });
export const CplxPartnerVisual_numbers = rt.lazy(() => [CplxNumber(2, 1), CplxNumber(1, 2), CplxNumber(1, (-2))]);
export function CplxPartnerVisual_body(self) {
let z = rt.seq.at(CplxPartnerVisual_numbers(), self.choice); let partner = CplxNumber(z.a, self.t);
let product = CplxNumber_$16(z, partner);
let real = (Math.abs(product.b) < 1e-9);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(CplxPartnerVisual_numbers(), (($0) => (("\\(z = " + CplxNumber_text($0).replaceAll("−", "-")) + "\\)"))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(262, rt.text(("" + ("Zahl ") + CplxNumber_text(z) + (", Partner ") + CplxNumber_text(partner) + (", Produkt ") + CplxNumber_text(product)), ("" + ("Number ") + CplxNumber_text(z) + (", partner ") + CplxNumber_text(partner) + (", product ") + CplxNumber_text(product))), ((context, size) => {
let map = CplxMap(size, CplxNumber(1.6, 1), 25);
Ctx_cplxAxes(context, map, new rt.Range((-4), 7, true), new rt.Range((-4), 6, true), [(-4), (-2), 2, 4, 6], [(-4), 4]);
let origin = CplxMap_at(map, 0, 0);
if (real) {
Ctx_seqLine(context, CplxMap_at_2(map, z), CplxMap_at_2(map, partner), SeqColor_good(), 2, true);
}
Ctx_cplxArrow(context, origin, CplxMap_at_2(map, product), (real ? SeqColor_good() : SeqColor_bad()), (rt.eq(product, z) ? 10 : 4));
Ctx_cplxArrow(context, origin, CplxMap_at_2(map, partner), SeqColor_marker(), 5);
Ctx_cplxArrow(context, origin, CplxMap_at_2(map, z), SeqColor_point(), 5);
Ctx_seqDot(context, origin, rt.color.ink, 4);
}));
let $__builder2 = CplxLegend([[SeqColor_point(), "z"], [SeqColor_marker(), rt.text("Partner", "Partner")], [(real ? SeqColor_good() : SeqColor_bad()), rt.text("Produkt", "Product")]]);
let $__builder3 = SeqSlider(rt.text("Imaginärteil des Partners", "Imaginary part of the partner"), rt.seqNumber(self.t, 0), rt.binding(self, "t"), new rt.Range((-2), 2, true));
let $__builder4 = CplxRow(rt.text("Produkt", "Product"), ("" + "(" + CplxNumber_text(z) + (") · ") + CplxNumber_bracketed(partner) + (" = ") + CplxNumber_text(product)), (real ? SeqColor_good() : rt.color.ink));
let $__builder5 = SeqStatus((real ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (real ? rt.text(("" + ("Das Produkt ist ") + CplxNumber_text(product) + (", ganz ohne i. Wie liegen z und sein Partner zur waagerechten Achse? Prüfe es auch bei den anderen Zahlen.")), ("" + ("The product is ") + CplxNumber_text(product) + (", without any i. How do z and its partner lie relative to the horizontal axis? Check the other numbers, too."))) : ((self.t === z.b) ? rt.text("Partner und z sind gleich, das Produkt ist z². Es liegt nicht auf der reellen Achse.", "The partner equals z, so the product is z². It does not lie on the real axis.") : rt.text("Im Produkt steht noch ein Teil mit i. Schiebe weiter, bis der Pfeil auf der waagerechten Achse liegt.", "The product still has a part with i. Keep moving until the arrow lies on the horizontal axis."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", real, ((_u, now) => now));
return $__builder0$2;
}
export const CplxDetourVisual = rt.struct("CplxDetourVisual", 'view', [{ n: "degrees", w: 'State', d: () => 90.0 }], { body: (self) => CplxDetourVisual_body(self) });
export function CplxDetourVisual_body(self) {
let angle = ((self.degrees * Math.PI) / 180);
let end = CplxNumber((3 + (2 * Math.cos(angle))), (2 * Math.sin(angle)));
let direct = CplxNumber_length(end);
let same = ((self.degrees === 0) || (self.degrees === 360)); let back = (self.degrees === 180);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text(("" + ("Erst 3 Einheiten geradeaus, dann 2 Einheiten in Richtung ") + rt.int(Math.trunc(self.degrees)) + (" Grad")), ("" + ("First 3 units straight ahead, then 2 units in the direction ") + rt.int(Math.trunc(self.degrees)) + (" degrees"))), ((context, size) => {
let map = CplxMap(size, CplxNumber(2.35, 0), 38);
let start = CplxMap_at(map, 0, 0); let middle = CplxMap_at(map, 3, 0);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((middle.x - (2 * map.unit)), (middle.y - (2 * map.unit)), (4 * map.unit), (4 * map.unit))), rt.alpha(rt.color.tertiary, 0.6), rt.strokeStyle(1.5, undefined, undefined, undefined, [4, 4]));
Ctx_cplxArrow(context, start, middle, SeqColor_point(), 5);
Ctx_cplxArrow(context, middle, CplxMap_at_2(map, end), SeqColor_marker(), 5);
Ctx_seqLine(context, rt.point(start.x, (start.y + ((same || back) ? 9 : 0))), rt.point(CplxMap_at_2(map, end).x, (CplxMap_at_2(map, end).y + ((same || back) ? 9 : 0))), SeqColor_good(), 4, true);
Ctx_seqDot(context, start, rt.color.ink, 6);
Ctx_seqLabel(context, rt.text("Start", "Start"), rt.point((start.x - 12), start.y), rt.unit.trailing, undefined, 13, true);
}));
let $__builder1$2 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$2 = CplxDetourVisual_bar(self, rt.text("Beide Etappen", "Both legs"), [[3, SeqColor_point()], [2, SeqColor_marker()]], "3 + 2 = 5");
let $__builder1 = CplxDetourVisual_bar(self, rt.text("Direkt", "Direct"), [[direct, SeqColor_good()]], rt.seqNumber(direct, 2));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = SeqSlider(rt.text("Richtung der zweiten Etappe", "Direction of the second leg"), ("" + rt.int(Math.trunc(self.degrees)) + ("°")), rt.binding(self, "degrees"), new rt.Range(0, 360, true), 15);
let $__builder3 = SeqStatus((same ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (same ? rt.text("Beide Etappen gehen in dieselbe Richtung. Nur jetzt ist der direkte Weg genauso lang wie die gefahrene Strecke.", "Both legs go in the same direction. Only now is the direct way as long as the distance travelled.") : (back ? rt.text("Genau zurück: Es bleiben 3 − 2 = 1. Näher am Start kann der Roboter nicht landen.", "Straight back: 3 − 2 = 1 remains. The robot cannot end up any closer to the start.") : rt.text(("" + ("Der direkte Weg ist um ") + rt.seqNumber((5 - direct), 2) + (" kürzer als die gefahrene Strecke. Bei welcher Richtung verschwindet der Unterschied?")), ("" + ("The direct way is ") + rt.seqNumber((5 - direct), 2) + (" shorter than the distance travelled. For which direction does the difference vanish?"))))));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), "success", same, ((_u, now) => now));
return $__builder0$3;
}
export function CplxDetourVisual_bar(self, title, parts, value) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary), 92, undefined, rt.al.leading);
let $__builder1 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$4 = rt.v.clip(rt.v.hstack(undefined, 0, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(parts), (($k1) => $k1), ((index) => {
let $__builder0$2 = rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.seq.at(parts, index)[1]), ((geo.size.width * rt.seq.at(parts, index)[0]) / 5));
return $__builder0$2;
}));
return $__builder0$3;
})), rt.v.rounded(5));
return $__builder0$4;
})), undefined, 18);
let $__builder2 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(value), rt.appFont(14, "bold"))), rt.color.ink), 70, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
}
export const CplxRootsVisual = rt.struct("CplxRootsVisual", 'view', [{ n: "c", w: 'State', d: () => (-3.0) }], { body: (self) => CplxRootsVisual_body(self) });
export function CplxRootsVisual_roots(self) {
let root = Math.sqrt(Math.abs((1 - self.c)));
return ((self.c <= 1) ? [CplxNumber((1 - root), 0), CplxNumber((1 + root), 0)] : [CplxNumber(1, root), CplxNumber(1, (-root))]);
}
export function CplxRootsVisual_rootText(self) {
let root = Math.sqrt(Math.abs((1 - self.c)));
let whole = (Math.abs((root - rt.round(root))) < 1e-9);
if ((self.c === 1)) {
return rt.text("1 (doppelt)", "1 (double)");
}
if ((self.c < 1)) {
return ((((whole ? "" : "≈ ") + rt.seqNumber((1 - root), 2)) + rt.text(" und ", " and ")) + rt.seqNumber((1 + root), 2));
}
return ((((whole ? "" : "≈ ") + "1 ± ") + ((root === 1) ? "" : rt.seqNumber(root, 2))) + "i");
}
export function CplxRootsVisual_body(self) {
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0 = SeqPlot(150, rt.text(("" + ("Parabel zu x² − 2x + c mit c gleich ") + rt.seqNumber(self.c, 1)), ("" + ("Parabola x² − 2x + c with c equal to ") + rt.seqNumber(self.c, 1))), ((context, size) => {
let zero = 86; let unit = 38; let step = 14;
function at(x, y) {
return rt.point(((size.width / 2) + ((x - 1) * unit)), (zero - (y * step)));
}
Ctx_seqLine(context, rt.point(0, zero), rt.point(size.width, zero), rt.color.tertiary, 1.2);
$L1: for (const tick of rt.iter([(-2), (-1), 0, 1, 2, 3, 4])) {

Ctx_seqLabel(context, rt.seqNumber(tick, 0), rt.point(at(tick, 0).x, (zero + 14)));
}
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(new rt.Range(0, 120, true), ((k) => {
let x$2 = ((-3.2) + ((8.4 * k) / 120));
return at(x$2, (((x$2 * x$2) - (2 * x$2)) + self.c));
}))));
rt.ctx.stroke(context, curve, SeqColor_point(), 3);
if ((self.c <= 1)) {
$L2: for (const root of rt.iter(CplxRootsVisual_roots(self))) {

Ctx_seqDot(context, at(root.a, 0), SeqColor_good(), 6);
}
}
Ctx_seqLabel(context, "y = x² − 2x + c", rt.point((size.width - 10), (size.height - 13)), rt.unit.trailing, SeqColor_point(), 13, true);
}));
let $__builder1 = SeqPlot(200, rt.text(("" + ("Nullstellen in der Gaußschen Ebene: ") + CplxRootsVisual_rootText(self)), ("" + ("Roots in the complex plane: ") + CplxRootsVisual_rootText(self))), ((context$2, size$2) => {
let map = CplxMap(size$2, CplxNumber(1, 0), 38);
Ctx_cplxAxes(context$2, map, new rt.Range((-3), 5, true), new rt.Range((-2), 2, true), [(-2), (-1), 2, 3, 4], [(-2), (-1), 1, 2]);
Ctx_seqLabel(context$2, "1", rt.point((CplxMap_at(map, 1, 0).x - ((self.c > 1) ? 9 : 0)), (CplxMap_at(map, 1, 0).y + 13)));
if ((self.c > 1)) {
Ctx_seqLine(context$2, CplxMap_at_2(map, rt.seq.at(CplxRootsVisual_roots(self), 0)), CplxMap_at_2(map, rt.seq.at(CplxRootsVisual_roots(self), 1)), rt.alpha(SeqColor_good(), 0.6), 2, true);
}
$L3: for (const root$2 of rt.iter(CplxRootsVisual_roots(self))) {

Ctx_seqDot(context$2, CplxMap_at_2(map, root$2), SeqColor_good(), 6);
}
}));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqSlider(rt.text("Höhe c", "Height c"), ("c = " + rt.seqNumber(self.c, 1)), rt.binding(self, "c"), new rt.Range((-3), 5, true), 0.5);
let $__builder2 = CplxRow(rt.text("Nullstellen", "Roots"), CplxRootsVisual_rootText(self), SeqColor_good());
let $__builder3 = SeqStatus(((self.c > 1) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.c < 1) ? rt.text("Zwei reelle Nullstellen. Schiebe c nach rechts: Sie laufen aufeinander zu.", "Two real roots. Move c to the right: they approach each other.") : ((self.c === 1) ? rt.text("Die Parabel berührt die Achse, beide Nullstellen liegen bei 1. Was passiert, wenn sie abhebt?", "The parabola touches the axis, both roots are at 1. What happens when it lifts off?") : rt.text("Die Parabel trifft die Achse nicht mehr. Die Nullstellen gibt es weiterhin, eine über und eine unter der reellen Achse.", "The parabola no longer meets the axis. The roots still exist, one above and one below the real axis."))));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
})), "success", (self.c > 1), ((_u, now) => now));
return $__builder0$3;
}
export const CplxRangeVisual = rt.struct("CplxRangeVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 0.0 }, { n: "b", w: 'State', d: () => 0.0 }, { n: "r", w: 'State', d: () => 1.0 }], { body: (self) => CplxRangeVisual_body(self) });
export const CplxRangeVisual_Task = rt.struct("CplxRangeVisual_Task", 'plain', [{ n: "title" }, { n: "condition" }, { n: "center" }, { n: "radius" }]);
export const CplxRangeVisual_tasks = rt.lazy(() => [CplxRangeVisual_Task("\\(\\lvert z - 1 \\rvert \\le 3\\)", "|z − 1| ≤ 3", CplxNumber(1, 0), 3), CplxRangeVisual_Task("\\(\\lvert z + 2 - i \\rvert \\le 2\\)", "|z + 2 − i| ≤ 2", CplxNumber((-2), 1), 2), CplxRangeVisual_Task("\\(\\lvert 2z - 6 \\rvert \\le 4\\)", "|2z − 6| ≤ 4", CplxNumber(3, 0), 2)]);
export function CplxRangeVisual_body(self) {
let task = rt.seq.at(CplxRangeVisual_tasks(), self.choice); let center = CplxNumber(self.a, self.b);
let hit = (rt.eq(center, task.center) && (self.r === task.radius));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(CplxRangeVisual_tasks(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(256, rt.text(("" + ("Kreisscheibe um ") + CplxNumber_text(center) + (" mit Radius ") + rt.seqNumber(self.r, 0)), ("" + ("Disc around ") + CplxNumber_text(center) + (" with radius ") + rt.seqNumber(self.r, 0))), ((context, size) => {
let map = CplxMap(size, CplxNumber(0, 0), 27);
Ctx_cplxCircle(context, map, center, self.r, (hit ? SeqColor_good() : SeqColor_point()), 0.16);
Ctx_cplxAxes(context, map, new rt.Range((-5), 5, true), new rt.Range((-4), 4, true), [(-4), (-2), 2, 4], [(-4), (-2), 2, 4]);
Ctx_seqLine(context, CplxMap_at_2(map, center), CplxMap_at(map, (self.a + self.r), self.b), SeqColor_marker(), 4);
Ctx_seqDot(context, CplxMap_at_2(map, center), SeqColor_marker(), 7);
}));
let $__builder2 = SeqSlider(rt.text("Station, Realteil", "Station, real part"), rt.seqNumber(self.a, 0), rt.binding(self, "a"), new rt.Range((-3), 3, true));
let $__builder3 = SeqSlider(rt.text("Station, Imaginärteil", "Station, imaginary part"), rt.seqNumber(self.b, 0), rt.binding(self, "b"), new rt.Range((-2), 2, true));
let $__builder4 = SeqSlider(rt.text("Radius", "Radius"), rt.seqNumber(self.r, 0), rt.binding(self, "r"), new rt.Range(1, 4, true));
let $__builder5 = CplxRow(rt.text("Eingestellt", "Your disc"), ("" + ("|z − ") + CplxNumber_bracketed(center) + ("| ≤ ") + rt.seqNumber(self.r, 0)), (hit ? SeqColor_good() : rt.color.ink));
let $__builder6 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), CplxRangeVisual_status(self, task, center, hit));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "success", hit, ((_u, now) => now));
return $__builder0$2;
}
export function CplxRangeVisual_status(self, task, center, hit) {
if (hit) {
return rt.text(("" + ("Passt. Für z = ") + CplxNumber_text(center) + (" kommt im Betrag 0 heraus, dort steht die Station.")), ("" + ("Correct. For z = ") + CplxNumber_text(center) + (" the modulus is 0, and that is where the station stands.")));
}
if (rt.eq(center, task.center)) {
return ((self.choice === 2) ? rt.text("Der Mittelpunkt stimmt. Beim Radius zählt der Faktor 2 vor dem z: Teile die ganze Bedingung durch 2.", "The centre is right. For the radius the factor 2 in front of z matters: divide the whole condition by 2.") : rt.text("Der Mittelpunkt stimmt. Jetzt noch der Radius.", "The centre is right. Now adjust the radius."));
}
if (rt.eq(center, CplxNumber((-task.center.a), (-task.center.b)))) {
return rt.text(("" + ("Das Vorzeichen ist vertauscht. Setze ") + CplxNumber_text(center) + (" für z ein: Im Betrag kommt nicht 0 heraus.")), ("" + ("The sign is flipped. Put ") + CplxNumber_text(center) + (" in for z: the expression inside is not 0.")));
}
return rt.text(("" + ("Gesucht ist ") + task.condition + (". Für welche Zahl z wird das Innere des Betrags null?")), ("" + ("We want ") + task.condition + (". For which number z does the inside of the modulus become zero?")));
}
export const CplxCloserVisual = rt.struct("CplxCloserVisual", 'view', [{ n: "x", w: 'State', d: () => 0.0 }, { n: "y", w: 'State', d: () => 0.0 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => CplxCloserVisual_body(self) });
export const CplxCloserVisual_first = rt.lazy(() => CplxNumber(3, 0));
export const CplxCloserVisual_second = rt.lazy(() => CplxNumber((-1), 2));
export function CplxCloserVisual_isEqual(self, x, y) {
return (y === ((2 * x) - 1));
}
export function CplxCloserVisual_body(self) {
let p = CplxNumber(self.x, self.y);
let toFirst = CplxNumber_length(CplxNumber((self.x - CplxCloserVisual_first().a), (self.y - CplxCloserVisual_first().b)));
let toSecond = CplxNumber_length(CplxNumber((self.x - CplxCloserVisual_second().a), (self.y - CplxCloserVisual_second().b)));
let equal = CplxCloserVisual_isEqual(self, self.x, self.y); let done = (rt.seq.count(self.found) >= 3);
let $__builder0$3 = rt.v.hapticWhen(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(260, rt.text(("" + ("Roboter bei ") + CplxNumber_text(p) + (", Stationen bei 3 und bei −1 + 2i")), ("" + ("Robot at ") + CplxNumber_text(p) + (", stations at 3 and at −1 + 2i"))), ((context, size) => {
let map = CplxMap(size, CplxNumber(1, 0), 34);
Ctx_cplxAxes(context, map, new rt.Range((-3), 5, true), new rt.Range((-3), 3, true), [(-3), (-2), 1, 2, 4], [(-3), 3]);
if (done) {
Ctx_seqLine(context, CplxMap_at(map, (-1.5), (-4)), CplxMap_at(map, 2.4, 3.8), SeqColor_good(), 3);
}
let q = CplxMap_at_2(map, p);
Ctx_seqLine(context, q, CplxMap_at_2(map, CplxCloserVisual_first()), (equal ? SeqColor_good() : SeqColor_point()), 3, true);
Ctx_seqLine(context, q, CplxMap_at_2(map, CplxCloserVisual_second()), (equal ? SeqColor_good() : SeqColor_point()), 3, true);
$L1: for (const value of rt.iter(self.found)) {

Ctx_seqDot(context, CplxMap_at(map, value, ((2 * value) - 1)), SeqColor_good(), 6);
}
$L3: for (const $i2 of rt.iter([[CplxCloserVisual_first(), "3", true], [CplxCloserVisual_second(), "−1 + 2i", false]])) {
if (!(true)) continue; let station = $i2[0]; let name = $i2[1]; let below = $i2[2];
let s = CplxMap_at_2(map, station);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect((s.x - 7), (s.y - 7), 14, 14), 4), SeqColor_point());
Ctx_seqLabel(context, name, rt.point(s.x, (s.y + (below ? 17 : (-17)))), undefined, SeqColor_point(), 13, true);
}
Ctx_seqDot(context, q, SeqColor_marker(), 7, true);
}));
let $__builder1 = SeqSlider(rt.text("Roboter, Realteil", "Robot, real part"), rt.seqNumber(self.x, 0), rt.binding(self, "x"), new rt.Range((-2), 4, true));
let $__builder2 = SeqSlider(rt.text("Roboter, Imaginärteil", "Robot, imaginary part"), rt.seqNumber(self.y, 0), rt.binding(self, "y"), new rt.Range((-3), 3, true));
let $__builder3 = CplxRow(rt.text("Abstand zu 3", "Distance to 3"), rt.seqNumber(toFirst, 2), (equal ? SeqColor_good() : rt.color.ink));
let $__builder4 = CplxRow(rt.text("Abstand zu −1 + 2i", "Distance to −1 + 2i"), rt.seqNumber(toSecond, 2), (equal ? SeqColor_good() : rt.color.ink));
let $__builder5 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqStatus(((done || equal) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), CplxCloserVisual_status(self, equal, done, (toFirst < toSecond)));
let $__builder1$2 = null;
if ((!rt.seq.isEmpty(self.found))) {
let $__builder2$2 = SeqResetButton((() => {
self.found = rt.set([]);
self.x = 0;
self.y = 0;
}));
let $__builder3$2 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3$2);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), [self.x, self.y], undefined, ((_u, now) => {
if (CplxCloserVisual_isEqual(self, rt.seq.at(now, 0), rt.seq.at(now, 1))) {
(($t4) => (self.found = $t4[0], $t4[1]))(rt.sets.insert(self.found, Math.trunc(rt.seq.at(now, 0))));
}
})), "success", rt.seq.count(self.found), ((old, now$2) => (now$2 > old)));
return $__builder0$3;
}
export function CplxCloserVisual_status(self, equal, done, nearerFirst) {
if (done) {
return rt.text("Alle Fundstellen liegen auf einer Geraden. Sie läuft genau in der Mitte zwischen den Stationen hindurch.", "All the places lie on one line. It runs exactly midway between the stations.");
}
if (equal) {
return rt.text(("" + ("Gleich weit von beiden. Gefunden: ") + rt.int(rt.seq.count(self.found)) + (" von 3.")), ("" + ("Equally far from both. Found: ") + rt.int(rt.seq.count(self.found)) + (" of 3.")));
}
return (nearerFirst ? rt.text(("" + ("Hier ist die Station bei 3 näher. Gefunden: ") + rt.int(rt.seq.count(self.found)) + (" von 3.")), ("" + ("Here the station at 3 is closer. Found: ") + rt.int(rt.seq.count(self.found)) + (" of 3."))) : rt.text(("" + ("Hier ist die Station bei −1 + 2i näher. Gefunden: ") + rt.int(rt.seq.count(self.found)) + (" von 3.")), ("" + ("Here the station at −1 + 2i is closer. Found: ") + rt.int(rt.seq.count(self.found)) + (" of 3."))));
}
