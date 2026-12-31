// Erzeugt mit `npm run port-visuals` aus LessonKernelImageVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const KerVector = rt.struct("KerVector", 'plain', [{ n: "x" }, { n: "y" }, { n: "z" }]);
export function KerVector_init(x, y, z = 0) {
const self = { v: KerVector.raw() };
self.v = rt.w(self.v, "x", x);
self.v = rt.w(self.v, "y", y);
self.v = rt.w(self.v, "z", z);
return self.v;
return self.v;
}
export function KerVector_$17(a, b) {
return KerVector_init((a.x + b.x), (a.y + b.y), (a.z + b.z));
}
export function KerVector_$19(a, b) {
return KerVector_init((a.x - b.x), (a.y - b.y), (a.z - b.z));
}
export function KerVector_$16(s, a) {
return KerVector_init((s * a.x), (s * a.y), (s * a.z));
}
export function KerVector_dot(self, o) {
return (((self.x * o.x) + (self.y * o.y)) + (self.z * o.z));
}
export function KerVector_length(self) {
return Math.sqrt(KerVector_dot(self, self));
}
export const KerCamera = rt.struct("KerCamera", 'plain', [{ n: "origin" }, { n: "unit" }, { n: "turn" }, { n: "tilt" }]);
export function KerCamera_point(self, p) {
let a = ((self.turn * Math.PI) / 180); let e = ((self.tilt * Math.PI) / 180);
let right = (((-p.x) * Math.sin(a)) + (p.y * Math.cos(a)));
let front = ((p.x * Math.cos(a)) + (p.y * Math.sin(a)));
let up = ((p.z * Math.cos(e)) - (front * Math.sin(e)));
return rt.point((self.origin.x + (self.unit * right)), (self.origin.y - (self.unit * up)));
}
export function Ctx_kerArrow(self, a, b, color, width = 3, head = 10) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 2))) {
return;
}
let size = Math.min(head, (length * 0.6));
let ux = (dx / length); let uy = (dy / length);
let neck = rt.point((b.x - (ux * size)), (b.y - (uy * size)));
Ctx_seqLine(self, a, neck, color, width);
let tip = rt.paths.empty();
(tip = rt.paths.lines(tip, [b, rt.point((neck.x - ((uy * size) * 0.5)), (neck.y + ((ux * size) * 0.5))), rt.point((neck.x + ((uy * size) * 0.5)), (neck.y - ((ux * size) * 0.5)))]));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export function Ctx_kerChosenDot(self, p, radius = 7) {
Ctx_seqDot(self, p, rt.alpha(rt.color.navy, 0.8), (radius + 1.8));
Ctx_seqDot(self, p, SeqColor_marker(), radius);
}
export function Ctx_kerField(self, camera, x, y) {
let x0 = x.lowerBound; let x1 = x.upperBound; let y0 = y.lowerBound; let y1 = y.upperBound;
let ground = rt.paths.empty();
(ground = rt.paths.lines(ground, [KerCamera_point(camera, KerVector_init(x0, y0)), KerCamera_point(camera, KerVector_init(x1, y0)), KerCamera_point(camera, KerVector_init(x1, y1)), KerCamera_point(camera, KerVector_init(x0, y1))]));
(ground = rt.paths.close(ground));
rt.ctx.fill(self, ground, rt.alpha(SeqColor_good(), 0.1));
$L1: for (const k of rt.iter(x)) {

Ctx_seqLine(self, KerCamera_point(camera, KerVector_init(k, y0)), KerCamera_point(camera, KerVector_init(k, y1)), rt.alpha(rt.color.tertiary, ((k === 0) ? 0.95 : 0.35)), ((k === 0) ? 1.5 : 1));
}
$L2: for (const k$2 of rt.iter(y)) {

Ctx_seqLine(self, KerCamera_point(camera, KerVector_init(x0, k$2)), KerCamera_point(camera, KerVector_init(x1, k$2)), rt.alpha(rt.color.tertiary, ((k$2 === 0) ? 0.95 : 0.35)), ((k$2 === 0) ? 1.5 : 1));
}
$L3: for (const k$3 of rt.iter(x)) {
 if (!(((k$3 % 4) === 0))) continue;
let edge = KerCamera_point(camera, KerVector_init(k$3, y0));
Ctx_seqLabel(self, rt.seqNumber(k$3, 0), rt.point((edge.x - 2), (edge.y + 9)));
}
$L4: for (const k$4 of rt.iter(y)) {
 if (!(((k$4 % 4) === 0))) continue;
let edge$2 = KerCamera_point(camera, KerVector_init(x1, k$4));
Ctx_seqLabel(self, rt.seqNumber(k$4, 0), rt.point((edge$2.x + 9), (edge$2.y + 3)));
}
}
export function Ctx_kerCompass(self, camera, spot) {
let zero = KerCamera_point(camera, KerVector_init(0, 0));
function tip(v) {
let p = KerCamera_point(camera, v);
return rt.point(((spot.x + p.x) - zero.x), ((spot.y + p.y) - zero.y));
}
let east = tip(KerVector_init(1.7, 0)); let north = tip(KerVector_init(0, 1.9)); let up = tip(KerVector_init(0, 0, 1.4));
Ctx_kerArrow(self, spot, east, rt.color.secondary, 1.8, 7);
Ctx_kerArrow(self, spot, north, rt.color.secondary, 1.8, 7);
Ctx_kerArrow(self, spot, up, rt.color.secondary, 1.8, 7);
Ctx_seqLabel(self, rt.text("Ost", "East"), rt.point((east.x + 4), (east.y + 9)), undefined, undefined, undefined, true);
Ctx_seqLabel(self, rt.text("Nord", "North"), rt.point((north.x + 4), (north.y - 9)), rt.unit.leading, undefined, undefined, true);
Ctx_seqLabel(self, rt.text("Höhe", "Height"), rt.point(up.x, (up.y - 9)), undefined, undefined, undefined, true);
}
export function Ctx_kerShade(self, p, color) {
rt.ctx.fill(self, rt.paths.ellipse(rt.paths.empty(), rt.rect((p.x - 8), (p.y - 4), 16, 8)), color);
}
export function Ctx_kerSun(self, p, label = null) {
$L1: for (const k of rt.iter(new rt.Range(0, 8, false))) {

let angle = ((k * Math.PI) / 4);
let ux = Math.cos(angle); let uy = Math.sin(angle);
Ctx_seqLine(self, rt.point((p.x + (11 * ux)), (p.y + (11 * uy))), rt.point((p.x + (15 * ux)), (p.y + (15 * uy))), SeqColor_bad(), 2);
}
Ctx_seqDot(self, p, SeqColor_bad(), 8);
{ let $c2, label$2; if (($c2 = label, true) && $c2 != null && (label$2 = $c2, true)) {
Ctx_seqLabel(self, label$2, rt.point(p.x, (p.y + 24)), undefined, undefined, undefined, true);
} }
}
export function Ctx_kerBalloon(self, camera, p, chosen) {
let spot = KerCamera_point(camera, p);
if ((p.z > 0)) {
let foot = KerCamera_point(camera, KerVector_init(p.x, p.y));
Ctx_seqLine(self, spot, foot, rt.alpha(rt.color.secondary, 0.7), 1.3, true);
Ctx_seqDot(self, foot, rt.alpha(rt.color.secondary, 0.7), 2);
}
if (chosen) {
Ctx_kerChosenDot(self, spot, 7.5);
} else {
Ctx_seqDot(self, spot, SeqColor_point(), 8.5);
}
}
export const KerReadout = rt.struct("KerReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => KerReadout_body(self) });
export function KerReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary), false, true);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(16, "bold")), self.color)), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function kerList(values) {
let whole = rt.seq.every(values, (($0) => (Math.abs(($0 - rt.round($0))) < 1e-9)));
return (("(" + rt.seq.joined(rt.seq.map(values, (($0$2) => rt.seqNumber($0$2))), (whole ? ", " : rt.text("; ", ", ")))) + ")");
}
export function kerEvening(p) {
return KerVector_init((p.x + (2 * p.z)), (p.y - p.z));
}
export function kerMorning(p) {
return KerVector_init((p.x - p.z), p.y);
}
export const KerShadowVisual = rt.struct("KerShadowVisual", 'view', [{ n: "east", w: 'State', d: () => 4.0 }, { n: "north", w: 'State', d: () => 3.0 }, { n: "up", w: 'State', d: () => 1.0 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => KerShadowVisual_body(self) });
export const KerShadowVisual_first = rt.lazy(() => KerVector_init(2, 2, 1));
export const KerShadowVisual_goals = rt.lazy(() => [[4, 1, 0], [0, 3, 2], [(-2), 4, 3]]);
export function KerShadowVisual_body(self) {
let mine = KerVector_init(self.east, self.north, self.up);
let shade = kerEvening(mine);
let hit = rt.eq(shade, KerVector_init(4, 1));
let places = self.found;
let $__builder0$2 = rt.v.haptic(rt.v.change(SeqCard((() => {
let $__builder0 = SeqPlot(248, rt.text(("" + ("Dein Ballon bei ") + kerList([self.east, self.north, self.up]) + (", sein Schatten bei ") + kerList([shade.x, shade.y]) + (". Gesucht ist der Schatten (4, 1).")), ("" + ("Your balloon at ") + kerList([self.east, self.north, self.up]) + (", its shadow at ") + kerList([shade.x, shade.y]) + (". The wanted shadow is (4, 1)."))), ((context, _u) => {
let camera = KerCamera(rt.point(74, 168), 22, (-60), 24);
Ctx_kerField(context, camera, new rt.Range((-2), 10, true), new rt.Range((-2), 4, true));
Ctx_kerCompass(context, camera, rt.point(252, 70));
let target = KerVector_init(4, 1); let sunward = KerVector_init((-2), 1, 1);
if ((rt.seq.count(places) === rt.seq.count(KerShadowVisual_goals()))) {
Ctx_seqLine(context, KerCamera_point(camera, target), KerCamera_point(camera, KerVector_$17(target, KerVector_$16(3.75, sunward))), rt.alpha(SeqColor_bad(), 0.55), 7);
}
Ctx_kerSun(context, KerCamera_point(camera, KerVector_$17(target, KerVector_$16(4.15, sunward))));
let goal = KerCamera_point(camera, target);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((goal.x - 14), (goal.y - 8), 28, 16)), SeqColor_good(), 3);
Ctx_kerShade(context, goal, rt.alpha(rt.color.secondary, 0.7));
Ctx_seqLine(context, KerCamera_point(camera, KerShadowVisual_first()), goal, rt.alpha(SeqColor_point(), 0.6), 1.5, true);
Ctx_kerBalloon(context, camera, KerShadowVisual_first(), false);
$L1: for (const place of rt.iter(KerShadowVisual_goals())) {
 if (!(rt.seq.contains(places, place))) continue;
Ctx_seqDot(context, KerCamera_point(camera, KerVector_init(rt.seq.at(place, 0), rt.seq.at(place, 1), rt.seq.at(place, 2))), SeqColor_good(), 6);
}
let mark = KerCamera_point(camera, shade);
Ctx_kerShade(context, mark, rt.color.secondary);
Ctx_seqLine(context, KerCamera_point(camera, mine), mark, (hit ? SeqColor_good() : SeqColor_bad()), 2, (!hit));
Ctx_kerBalloon(context, camera, mine, true);
}));
let $__builder1 = KerReadout(rt.text("Dein Schatten, Ziel (4, 1)", "Your shadow, goal (4, 1)"), kerList([shade.x, shade.y]), (hit ? SeqColor_good() : rt.color.ink));
let $__builder2 = SeqSlider(rt.text("Ost", "East"), rt.seqNumber(self.east, 0), rt.binding(self, "east"), new rt.Range((-2), 4, true));
let $__builder3 = SeqSlider(rt.text("Nord", "North"), rt.seqNumber(self.north, 0), rt.binding(self, "north"), new rt.Range(1, 4, true));
let $__builder4 = SeqSlider(rt.text("Höhe", "Height"), rt.seqNumber(self.up, 0), rt.binding(self, "up"), new rt.Range(0, 3, true));
let $__builder5 = KerShadowVisual_status(self, hit, rt.eq(mine, KerShadowVisual_first()));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), [self.east, self.north, self.up], undefined, ((_u$2, now) => {
let place$2 = rt.seq.map(now, (($0) => Math.trunc(rt.round($0))));
if (rt.seq.contains(KerShadowVisual_goals(), place$2)) {
(($t2) => (self.found = $t2[0], $t2[1]))(rt.sets.insert(self.found, place$2));
}
})), "success", rt.seq.count(self.found));
return $__builder0$2;
}
export function KerShadowVisual_status(self, hit, same) {
if ((rt.seq.count(self.found) === rt.seq.count(KerShadowVisual_goals()))) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Alle gefunden. Die vier Orte liegen auf einer Geraden, und sie zeigt genau zur Sonne.", "All found. The four places lie on one line, and it points straight at the sun."));
}
if (same) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Hier hängt schon der blaue Ballon. Suche einen anderen Ort mit demselben Schatten.", "The blue balloon is already here. Look for another place with the same shadow."));
}
if (hit) {
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Gleicher Schatten, anderer Ort. Gefunden: ") + rt.int(rt.seq.count(self.found)) + (" von 3.")), ("" + ("Same shadow, different place. Found: ") + rt.int(rt.seq.count(self.found)) + (" of 3."))));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Der Schatten liegt woanders. Gefunden: ") + rt.int(rt.seq.count(self.found)) + (" von 3. Wähle eine Höhe und schiebe dann den Schatten ins Ziel.")), ("" + ("The shadow is somewhere else. Found: ") + rt.int(rt.seq.count(self.found)) + (" of 3. Pick a height, then move the shadow onto the goal."))));
}
export const KerFibersVisual = rt.struct("KerFibersVisual", 'view', [{ n: "first", w: 'State', d: () => 2.0 }, { n: "second", w: 'State', d: () => 1.0 }], { body: (self) => KerFibersVisual_body(self) });
export function KerFibersVisual_body(self) {
let w1 = self.first; let w2 = self.second;
let hit = (w1 === w2);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0 = KerFibersVisual_panel(self, rt.text("Start: wer landet dort?", "Start: who lands there?"), (hit ? rt.text(("" + ("Gerade x + y = ") + rt.seqNumber(w1, 0)), ("" + ("Line x + y = ") + rt.seqNumber(w1, 0))) : rt.text("Keine Punkte", "No points")), (hit ? w1 : null), ((context, center, unit) => {
function p(x, y) {
return rt.point((center.x + (unit * x)), (center.y - (unit * y)));
}
Ctx_seqLine(context, p((-5), 5), p(5, (-5)), rt.alpha(SeqColor_bad(), ((hit && (w1 === 0)) ? 1 : 0.55)), ((hit && (w1 === 0)) ? 5 : 3));
Ctx_seqLabel(context, rt.text("Kern", "Kernel"), ((hit && (w1 < 0)) ? p((-1.9), 3.05) : p((-2.7), 1.5)), undefined, SeqColor_bad(), 12, true);
if (hit) {
if (!rt.eq(w1, 0)) {
Ctx_seqLine(context, p((w1 - 6), 6), p((w1 + 6), (-6)), SeqColor_point(), 4);
}
$L1: for (const k of rt.iter(new rt.Range((-3), 3, true))) {
 if (!((Math.abs((w1 - k)) <= 3))) continue;
Ctx_seqDot(context, p(k, (w1 - k)), ((w1 === 0) ? SeqColor_bad() : SeqColor_point()), 4.5);
}
}
}));
let $__builder1 = KerFibersVisual_panel(self, rt.text("Ziel: dein w", "Target: your w"), rt.text(("" + ("w bei ") + kerList([w1, w2]) + (", das Bild ist die Diagonale")), ("" + ("w at ") + kerList([w1, w2]) + (", the image is the diagonal"))), undefined, ((context$2, center$2, unit$2) => {
function p$2(x$2, y$2) {
return rt.point((center$2.x + (unit$2 * x$2)), (center$2.y - (unit$2 * y$2)));
}
Ctx_seqLine(context$2, p$2((-5), (-5)), p$2(5, 5), rt.alpha(SeqColor_good(), 0.75), 4);
Ctx_seqLabel(context$2, rt.text("Bild", "Image"), p$2((-1.6), (-3.05)), undefined, SeqColor_good(), 12, true);
Ctx_kerChosenDot(context$2, p$2(w1, w2), 6);
}));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqSlider(rt.text("Erster Eintrag von w", "First entry of w"), rt.seqNumber(w1, 0), rt.binding(self, "first"), new rt.Range((-3), 3, true));
let $__builder2 = SeqSlider(rt.text("Zweiter Eintrag von w", "Second entry of w"), rt.seqNumber(w2, 0), rt.binding(self, "second"), new rt.Range((-3), 3, true));
let $__builder3;
if ((!hit)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Auf ") + kerList([w1, w2]) + (" landet niemand, denn beide Einträge des Ergebnisses sind immer gleich. w liegt nicht im Bild.")), ("" + ("Nobody lands on ") + kerList([w1, w2]) + (", because both entries of the result are always equal. w is not in the image."))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((w1 === 0)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Auf (0, 0) landet eine ganze Gerade durch null. Das ist der Kern.", "A whole line through zero lands on (0, 0). This is the kernel."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Alle Punkte mit x + y = ") + rt.seqNumber(w1, 0) + (" landen auf ") + kerList([w1, w2]) + (". Vergleiche die blaue Gerade mit dem Kern.")), ("" + ("All points with x + y = ") + rt.seqNumber(w1, 0) + (" land on ") + kerList([w1, w2]) + (". Compare the blue line with the kernel."))));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
})), "selection", [self.first, self.second]);
return $__builder0$3;
}
export function KerFibersVisual_panel(self, title, label, covered = null, draw) {
return rt.v.vstack(0, 6, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary), 1), 0.8);
let $__builder1 = SeqPlot(158, label, ((context, size) => {
let center = rt.point((size.width / 2), (size.height / 2));
let unit = 21;
Ctx_seqLine(context, rt.point(0, center.y), rt.point(size.width, center.y), rt.alpha(rt.color.tertiary, 0.7), 1.2);
Ctx_seqLine(context, rt.point(center.x, 0), rt.point(center.x, size.height), rt.alpha(rt.color.tertiary, 0.7), 1.2);
$L1: for (const k of rt.iter([(-2), 2])) {
 if (!(!rt.eq(k, covered))) continue;
Ctx_seqLabel(context, rt.seqNumber(k, 0), rt.point((center.x + (unit * k)), (center.y + 10)));
}
draw(context, center, unit);
}));
return rt.v.block($__builder0, $__builder1);
}));
}
export const KerColumnsVisual = rt.struct("KerColumnsVisual", 'view', [{ n: "chosen", w: 'State', d: () => rt.set([]) }], { body: (self) => KerColumnsVisual_body(self) });
export const KerColumnsVisual_original = rt.lazy(() => [[1, 2, 1], [2, 4, 2], [1, 3, 2], [0, 1, 1]]);
export const KerColumnsVisual_reduced = rt.lazy(() => [[1, 0, 0], [2, 0, 0], [0, 1, 0], [(-1), 1, 0]]);
export const KerColumnsVisual_names = rt.lazy(() => ["c₁", "c₂", "c₃", "c₄"]);
export function KerColumnsVisual_rank(self) {
return (rt.seq.isEmpty(self.chosen) ? 0 : ((rt.sets.isSubset(self.chosen, [0, 1]) || (rt.seq.count(self.chosen) === 1)) ? 1 : 2));
}
export function KerColumnsVisual_body(self) {
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$3 = rt.v.haptic(rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((index) => {
let $__builder0 = KerColumnsVisual_column(self, index);
return $__builder0;
}));
return $__builder0$2;
})), "selection", self.chosen);
let $__builder1$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$4 = rt.v.color(rt.v.font(rt.v.text(rt.text("oben: Matrix C, unten: ihre Stufenform", "top: matrix C, bottom: its echelon form")), rt.appFont(13, "medium")), rt.color.secondary);
let $__builder1 = rt.v.spacer(0);
return rt.v.block($__builder0$4, $__builder1);
}));
let $__builder2 = KerColumnsVisual_status(self);
return rt.v.block($__builder0$3, $__builder1$2, $__builder2);
})), "success", ((KerColumnsVisual_rank(self) === 2) && (rt.seq.count(self.chosen) === 2)), ((_u, now) => now));
return $__builder0$5;
}
export function KerColumnsVisual_column(self, index) {
let isOn = rt.seq.contains(self.chosen, index);
return rt.v.a11yTraits(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => (() => { if (isOn) {
return (($t1) => (self.chosen = $t1[0], $t1[1]))(rt.sets.remove(self.chosen, index));
} else {
return (($t2) => (self.chosen = $t2[0], $t2[1]))(rt.sets.insert(self.chosen, index));
} })()))), (() => {
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.pad(rt.v.pad(rt.v.vstack(undefined, 6, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.seq.at(KerColumnsVisual_names(), index)), rt.appFont(15, "bold")), (isOn ? rt.color.navy : rt.color.secondary));
let $__builder1 = KerColumnsVisual_numbers(self, rt.seq.at(KerColumnsVisual_original(), index), rt.color.card, null);
let $__builder2 = rt.v.color(rt.v.font(rt.v.icon("arrow.down"), rt.systemFont(12, "bold")), (isOn ? rt.color.navy : rt.color.tertiary));
let $__builder3 = KerColumnsVisual_numbers(self, rt.seq.at(KerColumnsVisual_reduced(), index), rt.color.accentSoft, ((index === 0) ? 0 : ((index === 2) ? 1 : null)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "vertical", 9), "horizontal", 6), undefined, undefined, Infinity), rt.v.fill(rt.v.rounded(14), (isOn ? rt.color.brandYellow : rt.color.background)));
return $__builder0$2;
})), rt.text(("" + ("Spalte ") + rt.int((index + 1)) + (": ") + rt.seq.joined(rt.seq.map(rt.seq.at(KerColumnsVisual_original(), index), ((value) => rt.int(value))), ", ") + (", in der Stufenform ") + rt.seq.joined(rt.seq.map(rt.seq.at(KerColumnsVisual_reduced(), index), ((value$2) => rt.int(value$2))), ", ")), ("" + ("Column ") + rt.int((index + 1)) + (": ") + rt.seq.joined(rt.seq.map(rt.seq.at(KerColumnsVisual_original(), index), ((value$3) => rt.int(value$3))), ", ") + (", in echelon form ") + rt.seq.joined(rt.seq.map(rt.seq.at(KerColumnsVisual_reduced(), index), ((value$4) => rt.int(value$4))), ", ")))), (isOn ? "selected" : []));
}
export function KerColumnsVisual_numbers(self, values, fill, pivot) {
return rt.v.background(rt.v.background(rt.v.vstack(undefined, 2, (() => {
let $__builder0$2 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((row) => {
let $__builder0 = rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(rt.seq.at(values, row), 0)), rt.appFont(17, "bold"))), (rt.eq(pivot, row) ? SeqColor_good() : rt.color.ink)), undefined, undefined, Infinity, 27);
return $__builder0;
}));
return $__builder0$2;
})), rt.v.fill(rt.v.rounded(9), fill)), rt.v.fill(rt.v.rounded(9), rt.color.card));
}
export function KerColumnsVisual_status(self) {
$W2: { const $s1 = [rt.seq.count(self.chosen), KerColumnsVisual_rank(self)];
if (rt.eq(0, $s1[0])) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Tippe Spalten an, bis du eine Basis des Bildes hast. Grün sind die Pivots.", "Tap columns until you have a basis of the image. Pivots are green."));
break $W2; }
if (rt.eq(1, $s1[0])) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Eine Spalte spannt nur eine Gerade auf. Es gibt Spalten, die nicht darauf liegen.", "One column spans only a line. Some columns do not lie on it."));
break $W2; }
if (rt.eq(2, $s1[0]) && rt.eq(1, $s1[1])) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("c₂ = 2c₁, die zweite Spalte bringt nichts Neues. In der Stufenform siehst du dieselbe Beziehung: 2 ist das Doppelte von 1.", "c₂ = 2c₁, the second column adds nothing new. The echelon form shows the same relation: 2 is twice 1."));
break $W2; }
if (rt.eq(2, $s1[0])) {
return (rt.eq(self.chosen, rt.set([0, 2])) ? SeqStatus(SeqStatus_Mood.good, rt.text("Eine Basis des Bildes: genau die Spalten, unter denen ein Pivot steht.", "A basis of the image: exactly the columns with a pivot below them.")) : SeqStatus(SeqStatus_Mood.good, rt.text("Auch das ist eine Basis des Bildes. Sicher findest du eine immer mit den Pivotspalten c₁ und c₃.", "This is a basis of the image, too. The pivot columns c₁ and c₃ always give you one.")));
break $W2; }
{
let relation;
if (rt.sets.isSubset(rt.set([0, 1]), self.chosen)) {
relation = "c₂ = 2c₁";
} else if (rt.seq.contains(self.chosen, 0)) {
relation = "c₄ = c₃ − c₁";
} else {
relation = "c₄ = c₃ − ½c₂";
}
if ((rt.seq.count(self.chosen) === 4)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Zu viele. Es ist c₂ = 2c₁ und c₄ = c₃ − c₁, in der Matrix und in der Stufenform. Zwei Spalten sind überflüssig.", "Too many. We have c₂ = 2c₁ and c₄ = c₃ − c₁, in the matrix and in the echelon form. Two columns are superfluous."));
}
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Zu viele. Es ist ") + relation + (", in der Matrix und in der Stufenform. Eine Spalte ist überflüssig.")), ("" + ("Too many. We have ") + relation + (", in the matrix and in the echelon form. One column is superfluous."))));
break $W2; }
}
}
export const KerBalanceVisual = rt.struct("KerBalanceVisual", 'view', [{ n: "images", w: 'State', d: () => [1, 1, 2] }, { n: "seen", w: 'State', d: () => rt.set([2]) }], { body: (self) => KerBalanceVisual_body(self) });
export const KerBalanceVisual_options = rt.lazy(() => [["0", KerVector_init(0, 0, 0)], ["u", KerVector_init(1, 0, 0)], ["v", KerVector_init(0, 1, 0)], ["u+v", KerVector_init(1, 1, 0)], ["w", KerVector_init(0, 0, 1)]]);
export const KerBalanceVisual_indexNames = rt.lazy(() => ["₁", "₂", "₃"]);
export function KerBalanceVisual_frame(vectors) {
let out = [];
$L1: for (const v of rt.iter(vectors)) {

let rest = v;
$L2: for (const q of rt.iter(out)) {

rest = KerVector_$19(rest, KerVector_$16(KerVector_dot(rest, q), q));
}
if ((KerVector_length(rest) > 1e-9)) {
(out = rt.seq.append(out, KerVector_$16((1 / KerVector_length(rest)), rest)));
}
}
return out;
}
export function KerBalanceVisual_spaces(picks) {
let c = rt.seq.map(picks, (($0) => rt.seq.at(KerBalanceVisual_options(), $0)[1]));
let rows = KerBalanceVisual_frame([KerVector_init(rt.seq.at(c, 0).x, rt.seq.at(c, 1).x, rt.seq.at(c, 2).x), KerVector_init(rt.seq.at(c, 0).y, rt.seq.at(c, 1).y, rt.seq.at(c, 2).y), KerVector_init(rt.seq.at(c, 0).z, rt.seq.at(c, 1).z, rt.seq.at(c, 2).z)]);
let full = KerBalanceVisual_frame(rt.seq.concat(rows, [KerVector_init(1, 0, 0), KerVector_init(0, 1, 0), KerVector_init(0, 0, 1)]));
return [[...rt.iter(rt.seq.dropFirst(full, rt.seq.count(rows)))], KerBalanceVisual_frame(c)];
}
export function KerBalanceVisual_body(self) {
let picks = self.images;
let now = KerBalanceVisual_spaces(picks);
let $__builder0$8 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0 = KerBalanceVisual_panel(self, rt.text(("" + ("Kern: ") + KerBalanceVisual_shape(self, rt.seq.count(now[0]))), ("" + ("Kernel: ") + KerBalanceVisual_shape(self, rt.seq.count(now[0])))), now[0], ["e₁", "e₂", "e₃"], SeqColor_bad());
let $__builder1 = KerBalanceVisual_panel(self, rt.text(("" + ("Bild: ") + KerBalanceVisual_shape(self, rt.seq.count(now[1]))), ("" + ("Image: ") + KerBalanceVisual_shape(self, rt.seq.count(now[1])))), now[1], ["u", "v", "w"], SeqColor_good());
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), (($0) => {
let $__builder0$3 = KerBalanceVisual_row(self, $0, picks);
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder2$2 = rt.v.hstack(undefined, 7, (() => {
let $__builder0$7 = rt.v.each([0, 1, 2, 3], (($k2) => $k2), ((rank) => {
let isNow = (rank === rt.seq.count(now[1])); let done = rt.seq.contains(self.seen, rank);
let $__builder0$6 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.overlay(rt.v.background(rt.v.flex(rt.v.font(rt.v.hstack(undefined, 3, (() => {
let $__builder0$5 = rt.v.color(rt.v.label(("" + rt.int((3 - rank)))), ((isNow || done) ? SeqColor_bad() : rt.color.tertiary));
let $__builder1$3 = rt.v.color(rt.v.label("+"), rt.color.secondary);
let $__builder2 = rt.v.color(rt.v.label(("" + rt.int(rank))), ((isNow || done) ? SeqColor_good() : rt.color.tertiary));
return rt.v.block($__builder0$5, $__builder1$3, $__builder2);
})), rt.appFont(16, "bold")), undefined, undefined, Infinity, 36), rt.v.fill(rt.v.rounded(10), rt.color.background)), rt.v.stroke(rt.v.rounded(10), (isNow ? rt.color.accent : rt.color.clear), 2)), "ignore"), (rt.text(("" + ("Kern ") + rt.int((3 - rank)) + (", Bild ") + rt.int(rank)), ("" + ("Kernel ") + rt.int((3 - rank)) + (", image ") + rt.int(rank))) + (done ? rt.text(", gefunden", ", found") : "")));
return $__builder0$6;
}));
return $__builder0$7;
}));
let $__builder3;
if ((rt.seq.count(self.seen) === 4)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle vier Fälle gefunden. Andere gibt es nicht: Die Dimensionen von Kern und Bild ergeben zusammen immer 3.", "All four cases found. There are no others: the dimensions of kernel and image always add up to 3."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Kern ") + rt.int(rt.seq.count(now[0])) + (", Bild ") + rt.int(rt.seq.count(now[1])) + (". Gefunden: ") + rt.int(rt.seq.count(self.seen)) + (" von 4 Fällen. Schaffst du auch Kern 1 und Bild 1?")), ("" + ("Kernel ") + rt.int(rt.seq.count(now[0])) + (", image ") + rt.int(rt.seq.count(now[1])) + (". Found: ") + rt.int(rt.seq.count(self.seen)) + (" of 4 cases. Can you also get kernel 1 and image 1?"))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3);
})), "selection", self.images);
return $__builder0$8;
}
export function KerBalanceVisual_shape(self, dimension) {
$W2: { const $s1 = dimension;
if (rt.eq(0, $s1)) {
return rt.text("nur 0", "only 0");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Gerade", "line");
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Ebene", "plane");
break $W2; }
{
return rt.text("ganzer Raum", "whole space");
break $W2; }
}
}
export function KerBalanceVisual_row(self, index, picks) {
return rt.v.hstack(undefined, 6, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.label(("" + "f(e" + rt.seq.at(KerBalanceVisual_indexNames(), index) + (") ="))), rt.appFont(15, "semibold")), rt.color.ink), 60, undefined, rt.al.leading);
let $__builder1 = rt.v.each(rt.seq.indices(KerBalanceVisual_options()), (($k1) => $k1), ((option) => {
let isOn = (rt.seq.at(picks, index) === option);
let $__builder0$3 = rt.v.a11yTraits(rt.v.a11yLabel(rt.v.button((() => {
let next = self.images;
next = rt.setAt(next, index, option);
self.images = next;
(($t2) => (self.seen = $t2[0], $t2[1]))(rt.sets.insert(self.seen, rt.seq.count(KerBalanceVisual_spaces(next)[1])));
}), (() => {
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.color(rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(rt.seq.at(KerBalanceVisual_options(), option)[0]), rt.appFont(15, "bold")), 1), 0.8), (isOn ? rt.color.navy : rt.color.ink)), undefined, undefined, Infinity, 40), rt.v.fill(rt.v.rounded(10), (isOn ? rt.color.brandYellow : rt.color.background)));
return $__builder0$2;
})), (("" + "f(e" + rt.int((index + 1)) + (") = ")) + rt.seq.at(KerBalanceVisual_options(), option)[0])), (isOn ? "selected" : []));
return $__builder0$3;
}));
return rt.v.block($__builder0, $__builder1);
}));
}
export function KerBalanceVisual_panel(self, title, basis, axes, color) {
return rt.v.vstack(0, 6, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "bold")), color), 1), 0.8);
let $__builder1 = SeqPlot(142, title, ((context, size) => {
let camera = KerCamera(rt.point((size.width / 2), ((size.height / 2) + 6)), 42, 32, 24);
let zero = KerCamera_point(camera, KerVector_init(0, 0, 0));
let unitVectors = [KerVector_init(1, 0, 0), KerVector_init(0, 1, 0), KerVector_init(0, 0, 1)];
if ((rt.seq.count(basis) === 3)) {
let r = 0.8;
$L1: for (const axis of rt.iter(new rt.Range(0, 3, false))) {

$L2: for (const side of rt.iter([(-r), r])) {

let a = rt.seq.at(unitVectors, ((axis + 1) % 3)); let b = rt.seq.at(unitVectors, ((axis + 2) % 3)); let c = KerVector_$16(side, rt.seq.at(unitVectors, axis));
rt.ctx.fill(context, KerBalanceVisual_patch(self, camera, c, KerVector_$16(r, a), KerVector_$16(r, b)), rt.alpha(color, 0.13));
}
}
} else if ((rt.seq.count(basis) === 2)) {
let area = KerBalanceVisual_patch(self, camera, KerVector_init(0, 0, 0), KerVector_$16(1.05, rt.seq.at(basis, 0)), KerVector_$16(1.05, rt.seq.at(basis, 1)));
rt.ctx.fill(context, area, rt.alpha(color, 0.3));
rt.ctx.stroke(context, area, rt.alpha(color, 0.7), 1.5);
}
$L4: for (const $i3 of rt.iter(rt.seq.enumerated(unitVectors))) {
if (!(true)) continue; let index = $i3[0]; let v = $i3[1];
let tip = KerCamera_point(camera, KerVector_$16(1.15, v)); let far = KerCamera_point(camera, KerVector_$16(1.42, v));
Ctx_seqLine(context, KerCamera_point(camera, KerVector_$16((-1.15), v)), tip, rt.color.tertiary, 1.2);
Ctx_seqLabel(context, rt.seq.at(axes, index), far, undefined, undefined, 12, true);
}
if ((rt.seq.count(basis) === 1)) {
Ctx_seqLine(context, KerCamera_point(camera, KerVector_$16((-1.45), rt.seq.at(basis, 0))), KerCamera_point(camera, KerVector_$16(1.45, rt.seq.at(basis, 0))), color, 5);
}
Ctx_seqDot(context, zero, (rt.seq.isEmpty(basis) ? color : rt.color.ink), (rt.seq.isEmpty(basis) ? 7 : 3));
}));
return rt.v.block($__builder0, $__builder1);
}));
}
export function KerBalanceVisual_patch(self, camera, center, a, b) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, [KerCamera_point(camera, KerVector_$17(KerVector_$17(center, a), b)), KerCamera_point(camera, KerVector_$19(KerVector_$17(center, a), b)), KerCamera_point(camera, KerVector_$19(KerVector_$19(center, a), b)), KerCamera_point(camera, KerVector_$17(KerVector_$19(center, a), b))]));
(path = rt.paths.close(path));
return path;
}
export const KerTwoShadowsVisual = rt.struct("KerTwoShadowsVisual", 'view', [{ n: "height", w: 'State', d: () => 0.5 }], { body: (self) => KerTwoShadowsVisual_body(self) });
export function KerTwoShadowsVisual_body(self) {
let h = self.height;
let place = KerVector_init((4 - (2 * h)), (1 + h), h);
let morning = kerMorning(place);
let hit = (Math.abs((h - 2)) < 1e-9);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(262, rt.text(("" + ("Ballon bei ") + kerList([place.x, place.y, place.z]) + (", Morgenschatten bei ") + kerList([morning.x, morning.y]) + (", gesucht (−2, 3)")), ("" + ("Balloon at ") + kerList([place.x, place.y, place.z]) + (", morning shadow at ") + kerList([morning.x, morning.y]) + (", wanted (−2, 3)"))), ((context, _u) => {
let camera = KerCamera(rt.point(128, 196), 25, (-60), 24);
Ctx_kerField(context, camera, new rt.Range((-5), 6, true), new rt.Range(0, 4, true));
Ctx_kerCompass(context, camera, rt.point(252, 70));
let evening = KerVector_init(4, 1); let first = KerVector_init((-2), 3);
Ctx_seqLine(context, KerCamera_point(camera, evening), KerCamera_point(camera, KerVector_$17(evening, KerVector_$16(3.2, KerVector_init((-2), 1, 1)))), rt.alpha(SeqColor_bad(), 0.5), 5);
let eveningSpot = KerCamera_point(camera, evening); let morningSpot = KerCamera_point(camera, first);
Ctx_kerShade(context, eveningSpot, rt.color.secondary);
Ctx_seqLabel(context, rt.text("abends", "evening"), rt.point((eveningSpot.x + 33), (eveningSpot.y - 2)), undefined, rt.color.ink, 12, true);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((morningSpot.x - 14), (morningSpot.y - 8), 28, 16)), SeqColor_good(), 3);
Ctx_kerShade(context, morningSpot, rt.alpha(rt.color.secondary, 0.4));
Ctx_seqLabel(context, rt.text("morgens", "morning"), rt.point((morningSpot.x - 6), (morningSpot.y + 17)), undefined, SeqColor_good(), 12, true);
let mark = KerCamera_point(camera, morning);
Ctx_seqLine(context, KerCamera_point(camera, place), mark, (hit ? SeqColor_good() : SeqColor_point()), (hit ? 4 : 2), (!hit));
Ctx_kerShade(context, mark, rt.alpha(SeqColor_point(), 0.85));
Ctx_kerBalloon(context, camera, place, true);
}));
let $__builder1 = KerReadout(rt.text("Ort des Ballons", "Place of the balloon"), kerList([place.x, place.y, place.z]));
let $__builder2 = KerReadout(rt.text("Sein Schatten am Morgen", "Its shadow in the morning"), kerList([morning.x, morning.y]), (hit ? SeqColor_good() : rt.color.ink));
let $__builder3 = SeqSlider(rt.text("Höhe auf dem Abendstrahl", "Height on the evening ray"), rt.seqNumber(h, 2), rt.binding(self, "height"), new rt.Range(0, 3, true), 0.25);
let $__builder4;
if (hit) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Beide Schatten passen. Der Ballon hängt bei (0, 3, 2), und nur dort.", "Both shadows fit. The balloon hangs at (0, 3, 2), and only there."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Der Abendschatten stimmt auf dem ganzen orangen Strahl. Der Morgenschatten (blau) liegt noch ") + ((h < 2) ? "zu weit östlich" : "zu weit westlich") + "."), ("" + ("The evening shadow is right on the whole orange ray. The morning shadow (blue) is still ") + ((h < 2) ? "too far east" : "too far west") + ".")));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", hit, ((_u$2, now) => now)), "selection", self.height);
return $__builder0$2;
}
export const KerDerivativeVisual = rt.struct("KerDerivativeVisual", 'view', [{ n: "twice", w: 'State', d: () => 0 }, { n: "a", w: 'State', d: () => 1.0 }, { n: "b", w: 'State', d: () => 0.0 }, { n: "c", w: 'State', d: () => 0.0 }], { body: (self) => KerDerivativeVisual_body(self) });
export const KerDerivativeVisual_base = rt.lazy(() => [(-1), 1, 0.5]);
export function KerDerivativeVisual_image(p, twice) {
return (twice ? [(2 * rt.seq.at(p, 2)), 0, 0] : [rt.seq.at(p, 1), (2 * rt.seq.at(p, 2)), 0]);
}
export function KerDerivativeVisual_text(p) {
let out = "";
$L2: for (const $i1 of rt.iter(rt.seq.zip(p, ["", "x", "x²"]))) {
if (!(true)) continue; let value = $i1[0]; let unit = $i1[1]; if (!((Math.abs(value) > 1e-9))) continue;
let size = Math.abs(value);
let number = (((unit === "") || (Math.abs((size - 1)) > 1e-9)) ? rt.seqNumber(size) : "");
(out = (out + ((out === "") ? ((value < 0) ? "−" : "") : ((value < 0) ? " − " : " + "))));
(out = (out + (number + unit)));
}
return ((out === "") ? "0" : out);
}
export function KerDerivativeVisual_body(self) {
let mode = (self.twice === 1);
let p = [self.a, self.b, self.c];
let mine = KerDerivativeVisual_image(p, mode); let goal = KerDerivativeVisual_image(KerDerivativeVisual_base(), mode);
let hit = rt.seq.every(rt.seq.zip(mine, goal), (($0, $1) => (Math.abs(($0 - $1)) < 1e-9)));
let difference = rt.seq.map(rt.seq.zip(p, KerDerivativeVisual_base()), (($0$2, $1$2) => ($0$2 - $1$2)));
let same = rt.seq.every(difference, (($0$3) => (Math.abs($0$3) < 1e-9)));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("einmal ableiten", "first derivative"), rt.text("zweimal", "second")], rt.binding(self, "twice"));
let $__builder1 = KerDerivativeVisual_plot(self, rt.text("p und p₀ (grau)", "p and p₀ (gray)"), 158, new rt.Range((-4.2), 5.2, true), [(-4), (-2), 0, 2, 4], p, KerDerivativeVisual_base(), SeqColor_point());
let $__builder2 = KerDerivativeVisual_plot(self, rt.text("Bild von p und von p₀ (grau)", "Image of p and of p₀ (gray)"), 118, new rt.Range((-4.2), 5.2, true), [(-3), 0, 3], mine, goal, (hit ? SeqColor_good() : SeqColor_bad()));
let $__builder3 = SeqSlider(rt.text("a (ohne x)", "a (without x)"), ("a = " + rt.seqNumber(self.a, 0)), rt.binding(self, "a"), new rt.Range((-2), 2, true));
let $__builder4 = SeqSlider(rt.text("b (vor x)", "b (with x)"), ("b = " + rt.seqNumber(self.b, 0)), rt.binding(self, "b"), new rt.Range((-2), 2, true));
let $__builder5 = SeqSlider(rt.text("c (vor x²)", "c (with x²)"), ("c = " + rt.seqNumber(self.c, 1)), rt.binding(self, "c"), new rt.Range((-1), 1, true), 0.5);
let $__builder6;
if (same) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Das ist p₀ selbst. Findest du ein anderes Polynom mit demselben Bild?", "This is p₀ itself. Can you find a different polynomial with the same image?"));
let $__builder8 = $__builder7;
$__builder6 = rt.v.either(0, rt.v.either(0, $__builder8));
} else if (hit) {
let $__builder9 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Gleiches Bild, anderes Polynom. Die Differenz p − p₀ = ") + KerDerivativeVisual_text(difference) + (" wird zu 0, sie liegt im Kern.")), ("" + ("Same image, different polynomial. The difference p − p₀ = ") + KerDerivativeVisual_text(difference) + (" becomes 0, it lies in the kernel."))));
let $__builder10 = $__builder9;
$__builder6 = rt.v.either(0, rt.v.either(1, $__builder10));
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("p hat das Bild ") + KerDerivativeVisual_text(mine) + (", p₀ hat das Bild ") + KerDerivativeVisual_text(goal) + "."), ("" + ("p has the image ") + KerDerivativeVisual_text(mine) + (", p₀ has the image ") + KerDerivativeVisual_text(goal) + ".")));
let $__builder12 = $__builder11;
$__builder6 = rt.v.either(1, $__builder12);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "success", (hit && (!same)), ((_u, now) => now));
return $__builder0$2;
}
export function KerDerivativeVisual_plot(self, title, height, y, ticks, mine, goal, color) {
return rt.v.vstack(0, 5, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = SeqPlot(height, ((((title + ": ") + KerDerivativeVisual_text(mine)) + rt.text(" und ", " and ")) + KerDerivativeVisual_text(goal)), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.6), 2.6, true), y, size);
Ctx_seqAxes(context, scale, [(-2), (-1), 0, 1, 2], ticks, 0);
function curve(q) {
let path = rt.paths.empty();
$L1: for (const step of rt.iter(new rt.Range(0, 52, true))) {

let x = ((-2.6) + (step * 0.1));
let value = ((rt.seq.at(q, 0) + (rt.seq.at(q, 1) * x)) + ((rt.seq.at(q, 2) * x) * x));
let spot = SeqScale_point(scale, x, value);
if ((step === 0)) {
(path = rt.paths.move(path, spot));
} else {
(path = rt.paths.line(path, spot));
}
}
return path;
}
rt.ctx.stroke(context, curve(goal), rt.alpha(rt.color.secondary, 0.65), rt.strokeStyle(5, "round"));
rt.ctx.stroke(context, curve(mine), color, rt.strokeStyle(2.5, "round"));
}));
return rt.v.block($__builder0, $__builder1);
}));
}
