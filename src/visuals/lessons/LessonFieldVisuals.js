// Erzeugt mit `npm run port-visuals` aus LessonFieldVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function FieldMath_inverse(a, n) {
return rt.seq.firstWhere(new rt.Range(1, Math.max(2, n), false), (($0) => (((a * $0) % n) === 1)));
}
export function FieldMath_ring(n) {
return ("" + ("ℤ/⁠") + rt.int(n));
}
export function FieldMath_name(p) {
return ("𝔽" + rt.seq.joined(rt.seq.map(rt.seq.compactMap(rt.int(p), (($0) => rt.parseInteger($0))), (($0$2) => rt.seq.at(["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"], $0$2)))));
}
export function FieldMath_isPrime(n) {
return ((n >= 2) && (!rt.seq.some(new rt.Range(2, Math.max(3, n), false), (($0) => (($0 < n) && ((n % $0) === 0))))));
}
export function FieldMath_power(a, k, n) {
return rt.seq.reduce(new rt.Range(0, k, false), 1, ((value, _u) => ((value * a) % n)));
}
export function FieldMath_divisor(n) {
return (rt.seq.firstWhere(new rt.Range(2, n, true), (($0) => ((n % $0) === 0))) ?? n);
}
export function fieldCirclePoint(index, count, center, radius) {
let angle = ((((2 * Math.PI) * index) / count) - (Math.PI / 2));
return rt.point((center.x + (radius * Math.cos(angle))), (center.y + (radius * Math.sin(angle))));
}
export function Ctx_fieldArrow(self, a, b, inset, color, width = 2.5) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.max(1, Math.sqrt(((dx * dx) + (dy * dy))));
let ux = (dx / length); let uy = (dy / length);
let start = rt.point((a.x + (ux * inset)), (a.y + (uy * inset)));
let end = rt.point((b.x - (ux * inset)), (b.y - (uy * inset)));
let neck = rt.point((end.x - (ux * 8)), (end.y - (uy * 8)));
Ctx_seqLine(self, start, neck, color, width);
let head = rt.paths.empty();
(head = rt.paths.move(head, end));
(head = rt.paths.line(head, rt.point((neck.x - (uy * 5)), (neck.y + (ux * 5)))));
(head = rt.paths.line(head, rt.point((neck.x + (uy * 5)), (neck.y - (ux * 5)))));
(head = rt.paths.close(head));
rt.ctx.fill(self, head, color);
}
export function Ctx_fieldStop(self, text, point, radius, color, textColor, border = null, size = 13) {
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - radius), (point.y - radius), (2 * radius), (2 * radius)));
rt.ctx.fill(self, circle, rt.color.card);
rt.ctx.fill(self, circle, color);
{ let $c1, border$2; if (($c1 = border, true) && $c1 != null && (border$2 = $c1, true)) {
rt.ctx.stroke(self, circle, border$2, 3);
} }
Ctx_seqLabel(self, text, point, undefined, textColor, size, true);
}
export const FieldStagesVisual = rt.struct("FieldStagesVisual", 'view', [{ n: "clock", w: 'State', d: () => 0 }, { n: "length", w: 'State', d: () => 1.0 }, { n: "weekSeen", w: 'State', d: () => rt.set([2]) }, { n: "clockSeen", w: 'State', d: () => rt.set([2]) }], { body: (self) => FieldStagesVisual_body(self) });
export function FieldStagesVisual_count(self) {
return ((self.clock === 0) ? 7 : 12);
}
export function FieldStagesVisual_seen(self) {
return ((self.clock === 0) ? self.weekSeen : self.clockSeen);
}
export function FieldStagesVisual_name(self, index) {
if ((self.clock === 1)) {
return ((index === 0) ? "12" : ("" + rt.int(index)));
}
return rt.text(rt.seq.at(["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"], index), rt.seq.at(["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], index));
}
export function FieldStagesVisual_visit(self) {
let target = ((2 * Math.trunc(self.length)) % FieldStagesVisual_count(self));
if ((self.clock === 0)) {
(($t1) => (self.weekSeen = $t1[0], $t1[1]))(rt.sets.insert(self.weekSeen, target));
} else {
(($t2) => (self.clockSeen = $t2[0], $t2[1]))(rt.sets.insert(self.clockSeen, target));
}
}
export function FieldStagesVisual_body(self) {
let step = Math.trunc(self.length);
let isWeek = (self.clock === 0); let stations = FieldStagesVisual_count(self); let reachedStops = FieldStagesVisual_seen(self);
let names = rt.seq.map(new rt.Range(0, stations, false), (($0) => FieldStagesVisual_name(self, $0)));
let middle = (step % stations); let target = ((2 * step) % stations);
let done = (rt.seq.count(FieldStagesVisual_seen(self)) === ((self.clock === 0) ? 7 : 6));
let $__builder0$2 = rt.v.haptic(rt.v.change(rt.v.change(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("7 Wochentage", "7 weekdays"), rt.text("12 Stunden", "12 hours")], ({ get: (() => self.clock), set: (($0$2) => {
self.clock = $0$2;
self.length = 1;
}) }));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Kreis mit ") + rt.int(FieldStagesVisual_count(self)) + (" Stationen, Start bei ") + FieldStagesVisual_name(self, 0) + (", Ziel bei ") + FieldStagesVisual_name(self, target)), ("" + ("Circle with ") + rt.int(FieldStagesVisual_count(self)) + (" stops, start at ") + FieldStagesVisual_name(self, 0) + (", target at ") + FieldStagesVisual_name(self, target))), ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2));
let radius = 96; let stop = (isWeek ? 19 : 16);
let ring = rt.rect((center.x - radius), (center.y - radius), (2 * radius), (2 * radius));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), ring), rt.alpha(rt.color.tertiary, 0.35), 2);
let points = rt.seq.map(new rt.Range(0, stations, false), (($0$3) => fieldCirclePoint($0$3, stations, center, radius)));
if ((middle !== 0)) {
Ctx_fieldArrow(context, rt.seq.at(points, 0), rt.seq.at(points, middle), (stop + 3), SeqColor_point());
let shift = ((target === 0) ? 8 : 0);
let from = rt.point((rt.seq.at(points, middle).x + shift), rt.seq.at(points, middle).y);
let to = rt.point((rt.seq.at(points, target).x + shift), rt.seq.at(points, target).y);
Ctx_fieldArrow(context, from, to, (stop + 3), rt.alpha(SeqColor_point(), 0.6));
}
$L1: for (const index of rt.iter(new rt.Range(0, stations, false))) {

let reached = rt.seq.contains(reachedStops, index);
let fill = (reached ? SeqColor_good() : rt.alpha(rt.color.tertiary, 0.22));
let border = ((index === target) ? SeqColor_point() : ((index === 0) ? SeqColor_marker() : null));
Ctx_fieldStop(context, rt.seq.at(names, index), rt.seq.at(points, index), stop, fill, (reached ? rt.color.white : rt.color.secondary), border);
}
}));
let $__builder2 = SeqSlider(rt.text("Länge einer Etappe", "Length of one stage"), ((self.clock === 0) ? rt.text(((step === 1) ? "1 Tag" : ("" + rt.int(step) + (" Tage"))), ((step === 1) ? "1 day" : ("" + rt.int(step) + (" days")))) : rt.text(((step === 1) ? "1 Stunde" : ("" + rt.int(step) + (" Stunden"))), ((step === 1) ? "1 hour" : ("" + rt.int(step) + (" hours"))))), rt.binding(self, "length"), new rt.Range(1, FieldStagesVisual_count(self), true));
let $__builder3 = SeqStatus((done ? ((self.clock === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.bad) : SeqStatus_Mood.neutral), FieldStagesVisual_status(self, step, target, done));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), self.length, undefined, (() => FieldStagesVisual_visit(self))), self.clock, undefined, (() => FieldStagesVisual_visit(self))), "selection", self.length);
return $__builder0$2;
}
export function FieldStagesVisual_status(self, step, target, done) {
let total = (2 * step);
let unitDe = ((self.clock === 0) ? "Tage" : "Stunden"); let unitEn = ((self.clock === 0) ? "days" : "hours");
let sum = rt.text(("" + rt.int(step) + (" + ") + rt.int(step) + (" = ") + rt.int(total) + (" ") + unitDe + (", Ziel: ") + FieldStagesVisual_name(self, target) + "."), ("" + rt.int(step) + (" + ") + rt.int(step) + (" = ") + rt.int(total) + (" ") + unitEn + (", target: ") + FieldStagesVisual_name(self, target) + "."));
if (done) {
return (sum + ((self.clock === 0) ? rt.text(" Alle 7 Ziele sind erreichbar, jedes mit genau einer Länge.", " All 7 targets can be reached, each with exactly one length.") : rt.text(" Mehr als diese 6 geht nicht. Die ungeraden Stunden bleiben für immer grau.", " There are never more than these 6. The odd hours stay gray forever.")));
}
return (sum + rt.text(("" + (" Erreicht: ") + rt.int(rt.seq.count(FieldStagesVisual_seen(self))) + (" von ") + rt.int(FieldStagesVisual_count(self)) + (". Probiere alle Längen.")), ("" + (" Reached: ") + rt.int(rt.seq.count(FieldStagesVisual_seen(self))) + (" of ") + rt.int(FieldStagesVisual_count(self)) + (". Try all lengths."))));
}
export const FieldTestVisual = rt.struct("FieldTestVisual", 'view', [{ n: "n", w: 'State', d: () => 4.0 }, { n: "tested", w: 'State', d: () => rt.set([4]) }], { body: (self) => FieldTestVisual_body(self) });
export function FieldTestVisual_body(self) {
let size = Math.trunc(self.n);
let missing = rt.seq.filter(new rt.Range(1, size, false), (($0) => rt.eq(FieldMath_inverse($0, size), null)));
let all = (rt.seq.count(self.tested) === 12);
let $__builder0$6 = rt.v.hapticWhen(rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Zahl a, darunter ihr Inverses in ") + FieldMath_ring(size)), ("" + ("Number a, below it its inverse in ") + FieldMath_ring(size)))), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.flex(rt.v.lazyGrid(rt.seq.repeat(rt.v.gridItem(null, 6), 6), undefined, 6, undefined, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(1, size, false), (($k1) => $k1), ((a) => {
let $__builder0$2 = FieldTestVisual_cell(self, a, FieldMath_inverse(a, size));
return $__builder0$2;
}));
return $__builder0$3;
})), undefined, undefined, undefined, 118, undefined, undefined, rt.al.top);
let $__builder2 = SeqSlider(rt.text("Anzahl der Stunden n", "Number of hours n"), ("" + ("n = ") + rt.int(size)), rt.binding(self, "n"), new rt.Range(2, 13, true));
let $__builder3 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 4, (() => {
let $__builder0$5 = rt.v.each(new rt.Range(2, 13, true), (($k2) => $k2), ((k) => {
let known = rt.seq.contains(self.tested, k); let good = FieldMath_isPrime(k);
let $__builder0$4 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label(("" + rt.int(k))), rt.appFont(12, "bold"))), (known ? rt.color.white : rt.color.secondary)), undefined, undefined, Infinity, 26), rt.v.fill(rt.v.rounded(7), (known ? (good ? SeqColor_good() : SeqColor_bad()) : rt.alpha(rt.color.tertiary, 0.2)))), rt.v.stroke(rt.v.rounded(7), ((k === size) ? rt.color.ink : rt.color.clear), 2));
return $__builder0$4;
}));
return $__builder0$5;
})), "ignore"), (rt.text("Getestet: ", "Tested: ") + rt.seq.joined(rt.seq.map(rt.seq.sorted(self.tested), (($0$2) => (("" + rt.int($0$2) + (" ")) + (FieldMath_isPrime($0$2) ? rt.text("Körper", "field") : rt.text("kein Körper", "no field"))))), ", ")));
let $__builder4 = SeqStatus((rt.seq.isEmpty(missing) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (FieldTestVisual_status(self, size, missing) + (all ? rt.text(" Die Reihe ist voll: Welche Zahlen sind grün?", " The row is complete: which numbers are green?") : "")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), self.n, undefined, (() => {
(($t3) => (self.tested = $t3[0], $t3[1]))(rt.sets.insert(self.tested, Math.trunc(self.n)));
})), "selection", self.n), "success", all, ((_u, now) => now));
return $__builder0$6;
}
export function FieldTestVisual_status(self, size, missing) {
if (rt.seq.isEmpty(missing)) {
return rt.text(("" + ("Jede Zahl außer 0 hat ein Inverses. ") + FieldMath_ring(size) + (" ist ein Körper.")), ("" + ("Every number except 0 has an inverse. ") + FieldMath_ring(size) + (" is a field.")));
}
let a = FieldMath_divisor(size);
return rt.text(("" + ("Kein Körper. ") + ((rt.seq.count(missing) === 1) ? "Eine Zahl hat" : ("" + rt.int(rt.seq.count(missing)) + (" Zahlen haben"))) + (" kein Inverses, und es ist ") + rt.int(a) + (" · ") + rt.int(Math.trunc(size / a)) + (" = ") + rt.int(size) + (" = 0.")), ("" + ("Not a field. ") + ((rt.seq.count(missing) === 1) ? "One number has" : ("" + rt.int(rt.seq.count(missing)) + (" numbers have"))) + (" no inverse, and ") + rt.int(a) + (" · ") + rt.int(Math.trunc(size / a)) + (" = ") + rt.int(size) + (" = 0.")));
}
export function FieldTestVisual_cell(self, a, inverse) {
let tint = (rt.eq(inverse, null) ? SeqColor_bad() : SeqColor_good());
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.tabular(rt.v.vstack(undefined, 1, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(a))), rt.appFont(17, "bold")), rt.color.ink);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text((rt.opt(inverse, (($0) => ("" + rt.int($0)))) ?? rt.text("fehlt", "none"))), rt.appFont(13, "bold")), tint);
return rt.v.block($__builder0, $__builder1);
}))), undefined, undefined, Infinity, 54), rt.v.fill(rt.v.rounded(11), rt.alpha(tint, 0.14))), "ignore"), (rt.opt(inverse, (($0$2) => rt.text(("" + rt.int(a) + (", Inverses ") + rt.int($0$2)), ("" + rt.int(a) + (", inverse ") + rt.int($0$2))))) ?? rt.text(("" + rt.int(a) + (", kein Inverses")), ("" + rt.int(a) + (", no inverse")))));
}
export const FieldLinesVisual = rt.struct("FieldLinesVisual", 'view', [{ n: "a", w: 'State', d: () => 2.0 }, { n: "c", w: 'State', d: () => 2.0 }], { body: (self) => FieldLinesVisual_body(self) });
export function FieldLinesVisual_body(self) {
let slope = Math.trunc(self.a); let right = Math.trunc(self.c);
let points = rt.seq.map(new rt.Range(0, 25, false), (($0) => [($0 % 5), Math.trunc($0 / 5)]));
let common = rt.seq.filter(points, (($0$2) => (((($0$2[0] + (2 * $0$2[1])) % 5) === 3) && ((((slope * $0$2[0]) + $0$2[1]) % 5) === right))));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 14, (() => {
let $__builder0 = FieldLinesVisual_legend(self, "x + 2y = 3", SeqColor_point());
let $__builder1 = FieldLinesVisual_legend(self, FieldLinesVisual_equation(self, slope, right), SeqColor_marker());
let $__builder2 = rt.v.spacer(0);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = SeqPlot(250, rt.text(("" + ("Gitter mit 25 Punkten, ") + rt.int(rt.seq.count(common)) + (" gemeinsame Punkte")), ("" + ("Grid with 25 points, ") + rt.int(rt.seq.count(common)) + (" common points"))), ((context, size) => {
let cell = 44;
let left = (((size.width - (4 * cell)) / 2) + 6);
let bottom = (size.height - 42);
$L1: for (const k of rt.iter(new rt.Range(0, 5, false))) {

Ctx_seqLabel(context, ("" + rt.int(k)), rt.point((left + (k * cell)), (size.height - 14)), undefined, undefined, 12, true);
Ctx_seqLabel(context, ("" + rt.int(k)), rt.point((left - 32), (bottom - (k * cell))), undefined, undefined, 12, true);
}
Ctx_seqLabel(context, "x", rt.point(((left + (4 * cell)) + 32), (size.height - 14)), undefined, undefined, 13, true);
Ctx_seqLabel(context, "y", rt.point((left - 54), (bottom - (4 * cell))), undefined, undefined, 13, true);
$L2: for (const point of rt.iter(points)) {

let position = rt.point((left + (point[0] * cell)), (bottom - (point[1] * cell)));
let blue = (((point[0] + (2 * point[1])) % 5) === 3);
let yellow = ((((slope * point[0]) + point[1]) % 5) === right);
if ((blue && yellow)) {
Ctx_seqDot(context, position, SeqColor_good(), 11, true);
} else if ((blue || yellow)) {
Ctx_seqDot(context, position, (blue ? SeqColor_point() : SeqColor_marker()), 9);
} else {
Ctx_seqDot(context, position, rt.alpha(rt.color.tertiary, 0.45), 3.5);
}
}
}));
let $__builder2$2 = SeqSlider("a", ("" + ("a = ") + rt.int(slope)), rt.binding(self, "a"), new rt.Range(0, 4, true));
let $__builder3 = SeqSlider("c", ("" + ("c = ") + rt.int(right)), rt.binding(self, "c"), new rt.Range(0, 4, true));
let $__builder4 = SeqStatus(((rt.seq.count(common) === 1) ? SeqStatus_Mood.neutral : (rt.seq.isEmpty(common) ? SeqStatus_Mood.bad : SeqStatus_Mood.good)), FieldLinesVisual_status(self, common));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "selection", ((Math.trunc(self.a) * 5) + Math.trunc(self.c)));
return $__builder0$3;
}
export function FieldLinesVisual_equation(self, slope, right) {
return (((slope === 0) ? "" : ((slope === 1) ? "x + " : ("" + rt.int(slope) + ("x + ")))) + ("" + ("y = ") + rt.int(right)));
}
export function FieldLinesVisual_status(self, common) {
if (rt.seq.isEmpty(common)) {
return rt.text("Kein gemeinsamer Punkt: Das System hat keine Lösung. Verändere c, bis die Geraden aufeinanderliegen.", "No common point: the system has no solution. Change c until the lines coincide.");
}
if ((rt.seq.count(common) === 5)) {
return rt.text("Alle fünf Punkte sind gemeinsam. Es ist zweimal dieselbe Gerade, und das System hat genau 5 Lösungen.", "All five points are shared. It is the same line twice, and the system has exactly 5 solutions.");
}
return rt.text(("" + ("Genau ein gemeinsamer Punkt: x = ") + rt.int(rt.seq.at(common, 0)[0]) + (", y = ") + rt.int(rt.seq.at(common, 0)[1]) + (". Ändert sich das bei anderen a?")), ("" + ("Exactly one common point: x = ") + rt.int(rt.seq.at(common, 0)[0]) + (", y = ") + rt.int(rt.seq.at(common, 0)[1]) + (". Does that change for other values of a?")));
}
export function FieldLinesVisual_legend(self, text, color) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.circle(), color), 12, 12);
let $__builder1 = rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(15, "bold")), rt.color.ink));
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
export const FieldSquaresVisual = rt.struct("FieldSquaresVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "c", w: 'State', d: () => 3.0 }], { body: (self) => FieldSquaresVisual_body(self) });
export const FieldSquaresVisual_primes = rt.lazy(() => [5, 7, 11, 13]);
export function FieldSquaresVisual_body(self) {
let p = rt.seq.at(FieldSquaresVisual_primes(), self.choice);
let level = Math.min(Math.trunc(self.c), (p - 1));
let hits = rt.seq.filter(new rt.Range(0, p, false), (($0) => ((($0 * $0) % p) === level)));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(FieldSquaresVisual_primes(), (($0$2) => ("" + ("\\(\\mathbb{F}_{") + rt.int($0$2) + ("}\\)")))), ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.c = Math.min(self.c, (rt.seq.at(FieldSquaresVisual_primes(), $0$3) - 1));
}) }));
let $__builder1 = SeqPlot(240, rt.text(("" + ("Quadrate aller Elemente von 0 bis ") + rt.int((p - 1)) + (", Linie bei c gleich ") + rt.int(level)), ("" + ("Squares of all elements from 0 to ") + rt.int((p - 1)) + (", line at c equal to ") + rt.int(level))), ((context, size) => {
let top = (p - 0.4);
let scale = SeqScale(new rt.Range((-0.6), top, true), new rt.Range((-0.6), top, true), size);
let ticks = rt.seq.filter(new rt.Range(0, p, false), (($0$4) => ((p < 8) || (($0$4 % 2) === 0))));
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(0, p, false))], rt.seq.map(ticks, ((v) => v)), 0);
let y = SeqScale_y_2(scale, level);
Ctx_seqLine(context, rt.point(scale.left, y), rt.point((size.width - 8), y), SeqColor_marker(), 4);
$L1: for (const x of rt.iter(new rt.Range(0, p, false))) {

let hit = rt.seq.contains(hits, x);
Ctx_seqDot(context, SeqScale_point(scale, x, ((x * x) % p)), (hit ? SeqColor_good() : SeqColor_point()), (hit ? 6.5 : 5), hit);
}
}));
let $__builder2 = SeqSlider(rt.text("Gesucht: x² = c", "Wanted: x² = c"), ("" + ("c = ") + rt.int(level)), rt.binding(self, "c"), new rt.Range(0, (p - 1), true));
let $__builder3 = SeqStatus((rt.seq.isEmpty(hits) ? SeqStatus_Mood.bad : SeqStatus_Mood.good), FieldSquaresVisual_status(self, hits, level, p));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.c);
return $__builder0$2;
}
export function FieldSquaresVisual_status(self, hits, level, p) {
let squares = Math.trunc((p + 1) / 2);
if (rt.seq.isEmpty(hits)) {
return rt.text(("" + ("Keine Lösung: ") + rt.int(level) + (" ist in ") + FieldMath_name(p) + (" kein Quadrat. Quadrate sind hier nur ") + rt.int(squares) + (" der ") + rt.int(p) + (" Zahlen.")), ("" + ("No solution: ") + rt.int(level) + (" is not a square in ") + FieldMath_name(p) + (". Only ") + rt.int(squares) + (" of the ") + rt.int(p) + (" numbers are squares here.")));
}
if ((rt.seq.count(hits) === 1)) {
return rt.text("Nur x = 0. Das ist der einzige Fall mit genau einer Lösung.", "Only x = 0. This is the only case with exactly one solution.");
}
return rt.text(("" + ("Zwei Lösungen: x = ") + rt.int(rt.seq.at(hits, 0)) + (" und x = ") + rt.int(rt.seq.at(hits, 1)) + (". Zusammen ergeben sie ") + rt.int(p) + (", also 0. Es sind x und −x.")), ("" + ("Two solutions: x = ") + rt.int(rt.seq.at(hits, 0)) + (" and x = ") + rt.int(rt.seq.at(hits, 1)) + (". Together they make ") + rt.int(p) + (", so 0. They are x and −x.")));
}
export const FieldWitnessVisual = rt.struct("FieldWitnessVisual", 'view', [{ n: "n", w: 'State', d: () => 7.0 }], { body: (self) => FieldWitnessVisual_body(self) });
export function FieldWitnessVisual_body(self) {
let size = Math.trunc(self.n);
let rests = rt.seq.map(new rt.Range(1, size, false), (($0) => FieldMath_power($0, (size - 1), size)));
let witnesses = rt.seq.filter(new rt.Range(1, size, false), (($0$2) => (rt.seq.at(rests, ($0$2 - 1)) !== 1)));
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Zahl a, darunter der Rest von a hoch ") + rt.int((size - 1)) + (" modulo ") + rt.int(size)), ("" + ("Number a, below it a to the power ") + rt.int((size - 1)) + (" modulo ") + rt.int(size)))), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.flex(rt.v.lazyGrid(rt.seq.repeat(rt.v.gridItem(null, 5), 6), undefined, 5, undefined, (() => {
let $__builder0$3 = rt.v.each([...rt.iter(rt.seq.enumerated(rests))], (($k1) => $k1[0]), ((item) => {
let $__builder0$2 = FieldWitnessVisual_cell(self, (item[0] + 1), item[1]);
return $__builder0$2;
}));
return $__builder0$3;
})), undefined, undefined, undefined, 220, undefined, undefined, rt.al.top);
let $__builder2 = SeqSlider(rt.text("Zu prüfende Zahl n", "Number n to be tested"), ("" + ("n = ") + rt.int(size)), rt.binding(self, "n"), new rt.Range(3, 31, true));
let $__builder3 = SeqStatus((rt.seq.isEmpty(witnesses) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), FieldWitnessVisual_status(self, size, rests, witnesses));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.n);
return $__builder0$4;
}
export function FieldWitnessVisual_status(self, size, rests, witnesses) {
let $c1, first; if (!(($c1 = rt.seq.first(witnesses), true) && $c1 != null && (first = $c1, true))) {
return rt.text(("" + ("Alle Reste sind 1. Keine Zahl a widerspricht, und ") + rt.int(size) + (" ist wirklich eine Primzahl.")), ("" + ("All remainders are 1. No number a objects, and ") + rt.int(size) + (" really is a prime.")));
}
let quiet = rt.seq.filter(new rt.Range(2, size, false), (($0) => (rt.seq.at(rests, ($0 - 1)) === 1)));
let list = rt.seq.joined(rt.seq.map(quiet, ((value) => rt.int(value))), ", ");
return (rt.text(("" + ("Verraten: a = ") + rt.int(first) + (" ergibt den Rest ") + rt.int(rt.seq.at(rests, (first - 1))) + (" statt 1. Also ist ") + rt.int(size) + (" keine Primzahl.")), ("" + ("Caught: a = ") + rt.int(first) + (" gives the remainder ") + rt.int(rt.seq.at(rests, (first - 1))) + (" instead of 1. So ") + rt.int(size) + (" is not a prime."))) + (rt.seq.isEmpty(quiet) ? "" : rt.text(("" + (" Trotzdem grün außer der 1: ") + list + "."), ("" + (" Still green apart from 1: ") + list + "."))));
}
export function FieldWitnessVisual_cell(self, a, rest) {
let tint = ((rest === 1) ? SeqColor_good() : SeqColor_bad());
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.tabular(rt.v.vstack(undefined, 0, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(a))), rt.appFont(14, "bold")), rt.color.ink);
let $__builder1 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int(rest))), rt.appFont(12, "bold")), tint);
return rt.v.block($__builder0, $__builder1);
}))), undefined, undefined, Infinity, 40), rt.v.fill(rt.v.rounded(9), rt.alpha(tint, 0.14))), "ignore"), rt.text(("" + ("a gleich ") + rt.int(a) + (", Rest ") + rt.int(rest)), ("" + ("a equal to ") + rt.int(a) + (", remainder ") + rt.int(rest))));
}
export const FieldRectangleVisual = rt.struct("FieldRectangleVisual", 'view', [{ n: "n", w: 'State', d: () => 6.0 }], { body: (self) => FieldRectangleVisual_body(self) });
export function FieldRectangleVisual_body(self) {
let count = Math.trunc(self.n);
let prime = FieldMath_isPrime(count);
let rows = (prime ? 1 : FieldMath_divisor(count));
let columns = Math.trunc(count / rows);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text(("" + rt.int(count) + (" Einsen in ") + rt.int(rows) + (" Reihen zu je ") + rt.int(columns)), ("" + rt.int(count) + (" ones in ") + rt.int(rows) + (" rows of ") + rt.int(columns))), ((context, size) => {
let step = Math.min(38, ((size.width - (prime ? 24 : 90)) / columns));
let side = (step - 5);
let centered = ((size.width - (columns * step)) / 2);
let left = (prime ? centered : Math.max((centered + 14), 76));
let top = (((size.height - (rows * step)) / 2) + (prime ? 0 : 12));
$L1: for (const row of rt.iter(new rt.Range(0, rows, false))) {

$L2: for (const column of rt.iter(new rt.Range(0, columns, false))) {

let box = rt.rect((left + (column * step)), (top + (row * step)), side, side);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), box, (side * 0.25)), (prime ? SeqColor_good() : SeqColor_point()));
Ctx_seqLabel(context, "1", rt.point(((r) => r.x + r.width / 2)(box), ((r) => r.y + r.height / 2)(box)), undefined, rt.color.white, Math.min(16, (side * 0.6)), true);
}
}
if ((!prime)) {
Ctx_seqLabel(context, rt.text(("" + rt.int(columns) + (" Einsen")), ("" + rt.int(columns) + (" ones"))), rt.point((left + ((columns * step) / 2)), (top - 13)), undefined, SeqColor_bad(), 13, true);
Ctx_seqLabel(context, rt.text(("" + rt.int(rows) + (" Reihen")), ("" + rt.int(rows) + (" rows"))), rt.point((left - 8), (top + ((rows * step) / 2))), rt.unit.trailing, SeqColor_bad(), 13, true);
}
}));
let $__builder1 = SeqSlider(rt.text("Angenommen, char(K) ist", "Suppose char(K) is"), ("" + ("n = ") + rt.int(count)), rt.binding(self, "n"), new rt.Range(2, 13, true));
let $__builder2 = SeqStatus((prime ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (prime ? rt.text(("" + ("Es geht nur eine einzige Reihe oder Spalte. Kein Widerspruch: ") + FieldMath_name(count) + (" hat wirklich die Charakteristik ") + rt.int(count) + "."), ("" + ("Only a single row or column works. No contradiction: ") + FieldMath_name(count) + (" really has characteristic ") + rt.int(count) + ".")) : rt.text(("" + "(" + rt.int(rows) + (" Einsen) mal (") + rt.int(columns) + (" Einsen) = ") + rt.int(count) + (" Einsen = 0. Das wären Nullteiler, und die gibt es in keinem Körper. Also ist ") + rt.int(count) + (" unmöglich.")), ("" + "(" + rt.int(rows) + (" ones) times (") + rt.int(columns) + (" ones) = ") + rt.int(count) + (" ones = 0. These would be zero divisors, and no field has any. So ") + rt.int(count) + (" is impossible.")))));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", self.n);
return $__builder0$2;
}
