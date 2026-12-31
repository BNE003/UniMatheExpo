// Erzeugt mit `npm run port-visuals` aus LessonComplexRootVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const CrootPlane = rt.struct("CrootPlane", 'plain', [{ n: "size" }, { n: "radius" }, { n: "center", d: () => CrootZ_init(0, 0) }]);
export function CrootPlane_unit(self) {
return (((Math.min(self.size.width, self.size.height) / 2) - 8) / self.radius);
}
export function CrootPlane_point(self, z) {
let x = ((self.size.width / 2) + ((z.re - self.center.re) * CrootPlane_unit(self)));
let y = ((self.size.height / 2) - ((z.im - self.center.im) * CrootPlane_unit(self)));
return rt.point(x, y);
}
export function CrootPlane_length(self, value) {
return (value * CrootPlane_unit(self));
}
export const CrootZ = rt.struct("CrootZ", 'plain', [{ n: "re" }, { n: "im" }]);
export function CrootZ_init(re, im) {
const self = { v: CrootZ.raw() };
self.v = rt.w(self.v, "re", re);
self.v = rt.w(self.v, "im", im);
return self.v;
return self.v;
}
export function CrootZ_init_2(length, degrees) {
const self = { v: CrootZ.raw() };
let angle = ((degrees * Math.PI) / 180);
self.v = rt.w(self.v, "re", (length * Math.cos(angle)));
self.v = rt.w(self.v, "im", (length * Math.sin(angle)));
return self.v;
return self.v;
}
export function CrootZ_length(self) {
return Math.sqrt(((self.re * self.re) + (self.im * self.im)));
}
export function CrootZ_$17(a, b) {
return CrootZ_init((a.re + b.re), (a.im + b.im));
}
export function CrootZ_$16(a, b) {
return CrootZ_init(((a.re * b.re) - (a.im * b.im)), ((a.re * b.im) + (a.im * b.re)));
}
export function crootText(z, digits = 2) {
let scale = Math.pow(10, digits);
let re = (rt.round((z.re * scale)) / scale);
let im = (rt.round((z.im * scale)) / scale);
if ((im === 0)) {
return rt.seqNumber(re, digits);
}
let size = ((Math.abs(im) === 1) ? "i" : (rt.seqNumber(Math.abs(im), digits) + "i"));
if ((re === 0)) {
return (((im < 0) ? "−" : "") + size);
}
return ((rt.seqNumber(re, digits) + ((im < 0) ? " − " : " + ")) + size);
}
export function crootGcd(a, b) {
return ((b === 0) ? a : crootGcd(b, (a % b)));
}
export function Ctx_crootAxes(self, plane) {
let zero = CrootPlane_point(plane, CrootZ_init(0, 0));
Ctx_seqLine(self, rt.point(0, zero.y), rt.point(plane.size.width, zero.y), rt.alpha(rt.color.tertiary, 0.6), 1.2);
Ctx_seqLine(self, rt.point(zero.x, 0), rt.point(zero.x, plane.size.height), rt.alpha(rt.color.tertiary, 0.6), 1.2);
}
export function Ctx_crootCircle(self, plane, radius, color, width = 1.5, dashed = false) {
let c = CrootPlane_point(plane, CrootZ_init(0, 0)); let r = CrootPlane_length(plane, radius);
let path = rt.paths.ellipse(rt.paths.empty(), rt.rect((c.x - r), (c.y - r), (2 * r), (2 * r)));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, undefined, undefined, undefined, (dashed ? [5, 5] : [])));
}
export function Ctx_crootArrow(self, a, b, color, width = 2.5) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 2))) {
return;
}
let ux = (dx / length); let uy = (dy / length);
let head = Math.min(10, (length * 0.5));
let back = rt.point((b.x - (ux * head)), (b.y - (uy * head)));
Ctx_seqLine(self, a, back, color, width);
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, b));
(tip = rt.paths.line(tip, rt.point((back.x - ((uy * head) * 0.5)), (back.y + ((ux * head) * 0.5)))));
(tip = rt.paths.line(tip, rt.point((back.x + ((uy * head) * 0.5)), (back.y - ((ux * head) * 0.5)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export function Ctx_crootOuterLabel(self, text, plane, z, gap = 15, color, size = 13) {
let p = CrootPlane_point(plane, z);
let l = Math.max(CrootZ_length(z), 1e-9);
Ctx_seqLabel(self, text, rt.point((p.x + ((z.re / l) * gap)), (p.y - ((z.im / l) * gap))), undefined, color, size, true);
}
export const CrootStageVisual = rt.struct("CrootStageVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "angle", w: 'State', d: () => 48.0 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => CrootStageVisual_body(self) });
export const CrootStageVisual_counts = rt.lazy(() => [3, 4, 5]);
export function CrootStageVisual_body(self) {
let n = rt.seq.at(CrootStageVisual_counts(), self.choice);
let total = (Math.trunc(self.angle) * n);
let done = ((total % 360) === 0);
let list = rt.seq.sorted(rt.sets.union(self.found, (done ? [Math.trunc(self.angle)] : [])));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(CrootStageVisual_counts(), (($0) => rt.text(("" + rt.int($0) + ("-mal")), ("" + rt.int($0) + (" times"))))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.angle = 48;
self.found = rt.set([]);
}) }));
let $__builder1 = SeqPlot(236, rt.text(("" + ("Drehbühne von oben nach ") + rt.int(n) + (" Drehungen um ") + rt.int(Math.trunc(self.angle)) + (" Grad")), ("" + ("Revolving stage from above after ") + rt.int(n) + (" turns of ") + rt.int(Math.trunc(self.angle)) + (" degrees"))), ((context, size) => {
let plane = CrootPlane(size, 1.3);
let circle = CrootPlane_point(plane, CrootZ_init(0, 0)); let r = CrootPlane_length(plane, 1);
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((circle.x - r), (circle.y - r), (2 * r), (2 * r))), rt.color.card);
Ctx_crootCircle(context, plane, 1, rt.color.tertiary, 2);
let places = rt.seq.map(new rt.Range(0, n, true), (($0$3) => CrootZ_init_2(1, (self.angle * $0$3))));
if ((self.angle > 0)) {
$L1: for (const k of rt.iter(new rt.Range(0, n, false))) {

Ctx_crootArrow(context, CrootPlane_point(plane, rt.seq.at(places, k)), CrootPlane_point(plane, rt.seq.at(places, (k + 1))), rt.alpha(SeqColor_point(), 0.45), 2);
}
}
Ctx_seqLine(context, circle, CrootPlane_point(plane, rt.seq.at(places, n)), (done ? SeqColor_good() : SeqColor_bad()), 3);
Ctx_seqDot(context, CrootPlane_point(plane, rt.seq.at(places, 0)), SeqColor_marker(), 9);
$L2: for (const k$2 of rt.iter(new rt.Range(1, n, true))) {
 if (!((self.angle > 0))) continue;
let last = (k$2 === n);
Ctx_seqDot(context, CrootPlane_point(plane, rt.seq.at(places, k$2)), (last ? (done ? SeqColor_good() : SeqColor_bad()) : SeqColor_point()), 5.5);
if ((!(last && done))) {
Ctx_crootOuterLabel(context, ("" + rt.int(k$2)), plane, rt.seq.at(places, k$2), undefined, (last ? SeqColor_bad() : SeqColor_point()));
}
}
Ctx_crootOuterLabel(context, "Start", plane, rt.seq.at(places, 0), 27, rt.color.ink);
}));
let $__builder2 = SeqSlider(rt.text("Winkel je Umbau", "Angle per change"), ("" + rt.int(Math.trunc(self.angle)) + ("°")), ({ get: (() => self.angle), set: ((new$) => {
self.angle = new$;
if ((((Math.trunc(new$) * n) % 360) === 0)) {
(($t3) => (self.found = $t3[0], $t3[1]))(rt.sets.insert(self.found, Math.trunc(new$)));
}
}) }), new rt.Range(0, 354, true), 6);
let $__builder3 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((rt.text("Gefunden: ", "Found: ") + (rt.seq.isEmpty(list) ? "–" : rt.seq.joined(rt.seq.map(list, (($0$4) => ("" + rt.int($0$4) + ("°")))), ", ")))), rt.appFont(15, "semibold"))), rt.color.ink);
let $__builder4 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.bad), CrootStageVisual_status(self, n, total, done, rt.seq.count(list)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", done, ((_u, now) => now));
return $__builder0$2;
}
export function CrootStageVisual_status(self, n, total, done, count) {
if ((!done)) {
let rest = (total % 360);
return rt.text(("" + ("Nach ") + rt.int(n) + (" Umbauten: ") + rt.int(n) + (" · ") + rt.int(Math.trunc(self.angle)) + ("° = ") + rt.int(total) + ("°. Die Bühne steht um ") + rt.int(rest) + ("° verdreht.")), ("" + ("After ") + rt.int(n) + (" changes: ") + rt.int(n) + (" · ") + rt.int(Math.trunc(self.angle)) + ("° = ") + rt.int(total) + ("°. The stage is off by ") + rt.int(rest) + ("°.")));
}
let end = ((count === n) ? rt.text(("" + (" Das sind schon ") + rt.int(n) + (" Einstellungen. Findest du noch eine?")), ("" + (" That makes ") + rt.int(n) + (" settings already. Can you find another one?"))) : "");
if ((total === 0)) {
return (rt.text("Bei 0° bewegt sich nichts. Das passt, zeigt aber immer dasselbe Bild.", "At 0° nothing moves. That works, but always shows the same set.") + end);
}
let turns = Math.trunc(total / 360);
return (((turns === 1) ? rt.text(("" + ("Passt: ") + rt.int(n) + (" · ") + rt.int(Math.trunc(self.angle)) + ("° = 360°, eine volle Runde.")), ("" + ("It works: ") + rt.int(n) + (" · ") + rt.int(Math.trunc(self.angle)) + ("° = 360°, one full turn."))) : rt.text(("" + ("Passt: ") + rt.int(n) + (" · ") + rt.int(Math.trunc(self.angle)) + ("° = ") + rt.int(total) + ("°, das sind ") + rt.int(turns) + (" volle Runden.")), ("" + ("It works: ") + rt.int(n) + (" · ") + rt.int(Math.trunc(self.angle)) + ("° = ") + rt.int(total) + ("°, which is ") + rt.int(turns) + (" full turns.")))) + end);
}
export const CrootSpiralVisual = rt.struct("CrootSpiralVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "n", w: 'State', d: () => 1.0 }], { body: (self) => CrootSpiralVisual_body(self) });
export const CrootSpiralVisual_Base = rt.struct("CrootSpiralVisual_Base", 'plain', [{ n: "title" }, { n: "length" }]);
export const CrootSpiralVisual_bases = rt.lazy(() => [CrootSpiralVisual_Base("\\(1 + i\\)", Math.sqrt(2.0)), CrootSpiralVisual_Base("\\(\\frac{1 + i}{\\sqrt{2}}\\)", 1), CrootSpiralVisual_Base("\\(\\frac{1 + i}{2}\\)", Math.sqrt(0.5))]);
export function CrootSpiralVisual_body(self) {
let base = rt.seq.at(CrootSpiralVisual_bases(), self.choice);
let last = Math.trunc(self.n);
let powers = rt.seq.map(new rt.Range(0, last, true), (($0) => CrootZ_init_2(Math.pow(base.length, $0), (45 * $0))));
let reach = Math.max(1, CrootZ_length(rt.seq.at(powers, last)));
let $__builder0$3 = SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(CrootSpiralVisual_bases(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Die Potenzen 1 bis ") + rt.int(last) + (" in der komplexen Ebene")), ("" + ("Powers 1 to ") + rt.int(last) + (" in the complex plane"))), ((context, size) => {
let plane = CrootPlane(size, (reach * 1.25));
Ctx_crootAxes(context, plane);
Ctx_crootCircle(context, plane, 1, rt.alpha(SeqColor_good(), 0.7), undefined, true);
$L2: for (const k of rt.iter(new rt.Range(0, last, false))) {

Ctx_seqLine(context, CrootPlane_point(plane, rt.seq.at(powers, k)), CrootPlane_point(plane, rt.seq.at(powers, (k + 1))), rt.alpha(SeqColor_point(), 0.4));
}
$L3: for (const k$2 of rt.iter(new rt.Range(0, last, false))) {

Ctx_seqDot(context, CrootPlane_point(plane, rt.seq.at(powers, k$2)), rt.alpha(SeqColor_point(), 0.6), 3.5);
}
Ctx_crootArrow(context, CrootPlane_point(plane, CrootZ_init(0, 0)), CrootPlane_point(plane, rt.seq.at(powers, last)), (((last % 4) === 0) ? SeqColor_good() : SeqColor_point()), 3);
Ctx_crootOuterLabel(context, ((last === 1) ? "z" : ("z" + CrootSpiralVisual_sup(self, last))), plane, rt.seq.at(powers, last), 14, rt.color.ink, 15);
}));
let $__builder2$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(((last === 1) ? "z" : ("z" + CrootSpiralVisual_sup(self, last)))), rt.appFont(17, "bold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(crootText(rt.seq.at(powers, last), ((self.choice === 2) ? 4 : 3))), rt.appFont(22, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Exponent n", "Exponent n"), ("" + ("n = ") + rt.int(last)), rt.binding(self, "n"), new rt.Range(1, 8, true));
let $__builder4 = SeqStatus((((last % 4) === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), CrootSpiralVisual_status(self, last));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
}));
return $__builder0$3;
}
export function CrootSpiralVisual_sup(self, k) {
return rt.seq.at(["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸"], k);
}
export function CrootSpiralVisual_status(self, k) {
if ((k === 4)) {
return rt.text("4 · 45° = 180°: Hier ist die Potenz zum ersten Mal reell. Probiere, ob das bei den anderen Zahlen auch bei n = 4 passiert.", "4 · 45° = 180°: here the power is real for the first time. Check whether this also happens at n = 4 for the other numbers.");
}
if ((k === 8)) {
return rt.seq.at([rt.text("Eine volle Runde, aber die Länge ist auf 16 gewachsen. Zum Start kommt diese Zahl nie zurück.", "One full turn, but the length has grown to 16. This number never returns to the start."), rt.text("Eine volle Runde, und die Länge ist noch 1. Die Potenz ist wieder am Start.", "One full turn, and the length is still 1. The power is back at the start."), rt.text("Eine volle Runde, aber die Länge ist auf 1/16 geschrumpft. Die Potenzen ziehen sich zur Null zusammen.", "One full turn, but the length has shrunk to 1/16. The powers close in on zero.")], self.choice);
}
return rt.text(("" + ("Der Winkel ist ") + rt.int(k) + (" · 45° = ") + rt.int((45 * k)) + ("°. Der grüne Kreis hat Radius 1.")), ("" + ("The angle is ") + rt.int(k) + (" · 45° = ") + rt.int((45 * k)) + ("°. The green circle has radius 1.")));
}
export const CrootSumVisual = rt.struct("CrootSumVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "n", w: 'State', d: () => 3.0 }, { n: "missing", w: 'State', d: () => false }], { body: (self) => CrootSumVisual_body(self) });
export function CrootSumVisual_body(self) {
let count = Math.trunc(self.n);
let arrows = rt.seq.map(new rt.Range(0, (self.missing ? (count - 1) : count), false), (($0) => CrootZ_init_2(1, ((360 * $0) / self.n))));
let sum = rt.seq.reduce(arrows, CrootZ_init(0, 0), ((a, b) => CrootZ_$17(a, b)));
let lost = CrootZ_init_2(1, ((360 * (count - 1)) / self.n));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("vom Mittelpunkt", "from the center"), rt.text("aneinandergehängt", "head to tail")], rt.binding(self, "mode"));
let $__builder1 = SeqPlot(236, rt.text(("" + rt.int(rt.seq.count(arrows)) + (" von ") + rt.int(count) + (" Einheitswurzeln als Pfeile")), ("" + rt.int(rt.seq.count(arrows)) + (" of ") + rt.int(count) + (" roots of unity as arrows"))), ((context, size) => {
let ring = (0.5 / Math.sin((Math.PI / self.n)));
let plane = ((self.mode === 0) ? CrootPlane(size, 1.25) : CrootPlane(size, (ring * 1.25), CrootZ_init(0.5, (0.5 / Math.tan((Math.PI / self.n))))));
let zero = CrootPlane_point(plane, CrootZ_init(0, 0));
Ctx_crootAxes(context, plane);
if ((self.mode === 0)) {
Ctx_crootCircle(context, plane, 1, rt.color.tertiary, undefined, true);
if (self.missing) {
Ctx_seqLine(context, zero, CrootPlane_point(plane, lost), rt.color.tertiary, undefined, true);
}
$L1: for (const z of rt.iter(arrows)) {

Ctx_crootArrow(context, zero, CrootPlane_point(plane, z), SeqColor_point());
}
} else {
let place = CrootZ_init(0, 0);
$L2: for (const z$2 of rt.iter(arrows)) {

Ctx_crootArrow(context, CrootPlane_point(plane, place), CrootPlane_point(plane, CrootZ_$17(place, z$2)), SeqColor_point());
place = CrootZ_$17(place, z$2);
}
}
if (self.missing) {
Ctx_crootArrow(context, zero, CrootPlane_point(plane, sum), SeqColor_bad(), 3.5);
}
Ctx_seqDot(context, zero, (self.missing ? SeqColor_marker() : SeqColor_good()), 6);
}));
let $__builder2 = SeqSlider(rt.text("Zahl der Ecken n", "Number of corners n"), ("" + ("n = ") + rt.int(count)), rt.binding(self, "n"), new rt.Range(2, 10, true));
let $__builder3 = SeqButton((self.missing ? rt.text("Pfeil zurücklegen", "Put the arrow back") : rt.text("Letzten Pfeil wegnehmen", "Remove the last arrow")), (self.missing ? "plus" : "minus"), undefined, (() => (self.missing = !self.missing)));
let $__builder4 = SeqStatus((self.missing ? SeqStatus_Mood.bad : ((self.mode === 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good)), CrootSumVisual_status(self, count, sum));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "light", self.missing);
return $__builder0$2;
}
export function CrootSumVisual_status(self, count, sum) {
if (self.missing) {
return rt.text(("" + ("Die Summe ist jetzt ") + crootText(sum) + (", der orange Pfeil. Er zeigt genau entgegengesetzt zu dem Pfeil, der fehlt. Die Bühne kippt.")), ("" + ("The sum is now ") + crootText(sum) + (", the orange arrow. It points exactly opposite to the missing arrow. The stage tips over.")));
}
return ((self.mode === 0) ? rt.text(("" + rt.int(count) + (" gleich schwere Bühnenbilder ziehen in ") + rt.int(count) + (" Richtungen. Hebt sich alles auf? Hänge die Pfeile aneinander.")), ("" + rt.int(count) + (" equally heavy sets pull in ") + rt.int(count) + (" directions. Does everything cancel? Put the arrows head to tail."))) : rt.text(("" + ("Nach ") + rt.int(count) + (" Pfeilen bist du wieder am Start. Die Summe ist 0.")), ("" + ("After ") + rt.int(count) + (" arrows you are back at the start. The sum is 0."))));
}
export const CrootStarVisual = rt.struct("CrootStarVisual", 'view', [{ n: "n", w: 'State', d: () => 6.0 }, { n: "k", w: 'State', d: () => 2.0 }], { body: (self) => CrootStarVisual_body(self) });
export function CrootStarVisual_body(self) {
let count = Math.trunc(self.n); let jump = Math.min(Math.trunc(self.k), (Math.trunc(self.n) - 1));
let visited = Math.trunc(count / crootGcd(count, jump));
let all = (visited === count);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + rt.int(count) + ("-Eck mit Sprüngen um ") + rt.int(jump) + (" Ecken")), ("" + rt.int(count) + ("-gon with jumps of ") + rt.int(jump) + (" corners"))), ((context, size) => {
let plane = CrootPlane(size, 1.3);
function corner(index) {
return CrootZ_init_2(1, ((360 * (index % count)) / count));
}
Ctx_crootCircle(context, plane, 1, rt.alpha(rt.color.tertiary, 0.6));
$L1: for (const step of rt.iter(new rt.Range(0, visited, false))) {

Ctx_crootArrow(context, CrootPlane_point(plane, corner((step * jump))), CrootPlane_point(plane, corner(((step + 1) * jump))), rt.alpha((all ? SeqColor_good() : SeqColor_point()), 0.75), 2);
}
let hit = rt.set(rt.seq.map(new rt.Range(0, visited, false), (($0) => (($0 * jump) % count))));
$L2: for (const index$2 of rt.iter(new rt.Range(0, count, false))) {

let color = ((index$2 === 0) ? SeqColor_marker() : (rt.seq.contains(hit, index$2) ? (all ? SeqColor_good() : SeqColor_point()) : SeqColor_bad()));
Ctx_seqDot(context, CrootPlane_point(plane, corner(index$2)), color, ((index$2 === 0) ? 8 : 5.5), (!rt.seq.contains(hit, index$2)));
Ctx_crootOuterLabel(context, ("" + rt.int(index$2)), plane, corner(index$2), (rt.seq.contains(hit, index$2) ? 19 : 22), (rt.seq.contains(hit, index$2) ? rt.color.ink : SeqColor_bad()));
}
}));
let $__builder1 = SeqSlider(rt.text("Zahl der Ecken n", "Number of corners n"), ("" + ("n = ") + rt.int(count)), ({ get: (() => self.n), set: (($0$2) => {
self.n = $0$2;
self.k = Math.min(self.k, ($0$2 - 1));
}) }), new rt.Range(3, 12, true));
let $__builder2 = SeqSlider(rt.text("Sprung k", "Jump k"), ("" + ("k = ") + rt.int(jump)), ({ get: (() => jump), set: (($0$3) => self.k = $0$3) }), new rt.Range(1, (count - 1), true));
let $__builder3 = SeqStatus((all ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (all ? rt.text(("" + ("Alle ") + rt.int(count) + (" Ecken werden besucht, erst dann bist du wieder am Start.")), ("" + ("All ") + rt.int(count) + (" corners are visited before you are back at the start."))) : rt.text(("" + ("Nach ") + rt.int(visited) + (" Sprüngen bist du schon wieder am Start. ") + rt.int((count - visited)) + (" Ecken bleiben unbesucht. ") + rt.int(jump) + (" und ") + rt.int(count) + (" haben den gemeinsamen Teiler ") + rt.int(crootGcd(count, jump)) + "."), ("" + ("After ") + rt.int(visited) + (" jumps you are already back at the start. ") + rt.int((count - visited)) + (" corners stay unvisited. ") + rt.int(jump) + (" and ") + rt.int(count) + (" share the divisor ") + rt.int(crootGcd(count, jump)) + "."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", jump);
return $__builder0$2;
}
export const CrootSquareVisual = rt.struct("CrootSquareVisual", 'view', [{ n: "x", w: 'State', d: () => 1.0 }, { n: "y", w: 'State', d: () => (-1.0) }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => CrootSquareVisual_body(self) });
export function CrootSquareVisual_hit(self, x, y) {
return (((x === 2) && (y === 1)) ? 1 : (((x === (-2)) && (y === (-1))) ? (-1) : null));
}
export function CrootSquareVisual_body(self) {
let z = CrootZ_init(self.x, self.y); let square = CrootZ_$16(z, z);
let side = CrootSquareVisual_hit(self, self.x, self.y);
let all = rt.sets.union(self.found, (rt.opt(side, (($0) => [$0])) ?? []));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0 = CrootSquareVisual_plane(self, ("z = " + crootText(z, 1)), 3.2, z, null);
let $__builder1 = CrootSquareVisual_plane(self, ("z² = " + crootText(square, 2)), 13.5, square, CrootZ_init(3, 4));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqSlider(rt.text("Realteil x", "Real part x"), rt.seqNumber(self.x, 1), ({ get: (() => self.x), set: (($0$2) => {
self.x = $0$2;
CrootSquareVisual_note(self);
}) }), new rt.Range((-2.5), 2.5, true), 0.5);
let $__builder2 = SeqSlider(rt.text("Imaginärteil y", "Imaginary part y"), rt.seqNumber(self.y, 1), ({ get: (() => self.y), set: (($0$3) => {
self.y = $0$3;
CrootSquareVisual_note(self);
}) }), new rt.Range((-2.5), 2.5, true), 0.5);
let $__builder3;
if (!rt.eq(side, null)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, ((rt.seq.count(all) === 2) ? rt.text("Getroffen. Beide Lösungen sind gefunden: 2 + i und −2 − i. Sie liegen genau gegenüber.", "Hit. Both solutions are found: 2 + i and −2 − i. They lie exactly opposite each other.") : rt.text("Getroffen: z² = 3 + 4i. Es gibt noch eine zweite Lösung. Wo könnte sie liegen?", "Hit: z² = 3 + 4i. There is a second solution. Where could it be?")));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Realteil x² − y² = ") + rt.seqNumber(square.re) + (", er soll 3 sein. Imaginärteil 2xy = ") + rt.seqNumber(square.im) + (", er soll 4 sein.")), ("" + ("Real part x² − y² = ") + rt.seqNumber(square.re) + (", it should be 3. Imaginary part 2xy = ") + rt.seqNumber(square.im) + (", it should be 4."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
})), "success", side, ((_u, now) => !rt.eq(now, null)));
return $__builder0$3;
}
export function CrootSquareVisual_note(self) {
{ let $c1, side; if (($c1 = CrootSquareVisual_hit(self, self.x, self.y), true) && $c1 != null && (side = $c1, true)) {
(($t2) => (self.found = $t2[0], $t2[1]))(rt.sets.insert(self.found, side));
} }
}
export function CrootSquareVisual_plane(self, title, radius, value, target) {
return rt.v.vstack(undefined, 6, (() => {
let $__builder0 = SeqPlot(150, title, ((context, size) => {
let plane = CrootPlane(size, radius);
Ctx_crootAxes(context, plane);
let unit = (rt.eq(target, null) ? 1 : 5);
$L1: for (const value$2 of rt.iter([((-2) * unit), (-unit), unit, (2 * unit)])) {

let a = CrootPlane_point(plane, CrootZ_init(value$2, 0)); let b = CrootPlane_point(plane, CrootZ_init(0, value$2));
Ctx_seqLine(context, rt.point(a.x, (a.y - 3)), rt.point(a.x, (a.y + 3)), rt.color.secondary, 1.2);
Ctx_seqLine(context, rt.point((b.x - 3), b.y), rt.point((b.x + 3), b.y), rt.color.secondary, 1.2);
}
let zero = CrootPlane_point(plane, CrootZ_init(0, 0));
let xTick = (((value.re > 0) && (value.im < 0)) ? (-unit) : unit);
let yTick = (((value.re < 0) && (value.im > 0)) ? (-unit) : unit);
let number = ((unit === 1) ? "i" : ("" + rt.int(unit) + "i"));
Ctx_seqLabel(context, rt.seqNumber(xTick, 0), rt.point(CrootPlane_point(plane, CrootZ_init(xTick, 0)).x, (zero.y + 11)));
Ctx_seqLabel(context, ((yTick < 0) ? ("−" + number) : number), rt.point((zero.x - 6), CrootPlane_point(plane, CrootZ_init(0, yTick)).y), rt.unit.trailing);
{ let $c2, target$2; if (($c2 = target, true) && $c2 != null && (target$2 = $c2, true)) {
Ctx_seqDot(context, CrootPlane_point(plane, target$2), SeqColor_good(), 5, true);
} }
Ctx_crootArrow(context, CrootPlane_point(plane, CrootZ_init(0, 0)), CrootPlane_point(plane, value), (rt.eq(target, null) ? SeqColor_marker() : SeqColor_point()), 3);
}));
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(title), rt.appFont(14, "bold"))), rt.color.ink), 1), 0.7);
return rt.v.block($__builder0, $__builder1);
}));
}
export const CrootTurnVisual = rt.struct("CrootTurnVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "degrees", w: 'State', d: () => 0.0 }], { body: (self) => CrootTurnVisual_body(self) });
export function CrootTurnVisual_body(self) {
let n = (self.choice + 2);
let total = Math.trunc(self.degrees);
let rounds = Math.trunc(total / 360);
let atStart = ((total % 360) === 0);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(z^2 = w\\)", "\\(z^3 = w\\)", "\\(z^4 = w\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.degrees = 0;
}) }));
let $__builder1 = SeqPlot(250, rt.text(("" + ("w hat sich um ") + rt.int(total) + (" Grad gedreht, die gelbe Wurzel um ") + rt.seqNumber((self.degrees / n), 1) + (" Grad")), ("" + ("w has turned by ") + rt.int(total) + (" degrees, the yellow root by ") + rt.seqNumber((self.degrees / n), 1) + (" degrees"))), ((context, size) => {
let far = 2.4;
let near = Math.pow(far, (1 / n));
let plane = CrootPlane(size, 2.85);
Ctx_crootAxes(context, plane);
Ctx_crootCircle(context, plane, far, rt.alpha(SeqColor_good(), 0.4), undefined, true);
Ctx_crootCircle(context, plane, near, rt.alpha(SeqColor_point(), 0.4), undefined, true);
$L1: for (const k of rt.iter(new rt.Range(0, n, false))) {

let home = CrootZ_init_2(near, ((360 * k) / n));
let p = CrootPlane_point(plane, home);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((p.x - 9), (p.y - 9), 18, 18)), ((k === 0) ? SeqColor_marker() : rt.color.tertiary), 2);
}
let w = CrootZ_init_2(far, self.degrees);
Ctx_seqLine(context, CrootPlane_point(plane, CrootZ_init(0, 0)), CrootPlane_point(plane, w), rt.alpha(SeqColor_good(), 0.5), 2);
$L2: for (const k$2 of rt.iter(new rt.Range(0, n, false))) {

let root = CrootZ_init_2(near, ((self.degrees + (360 * k$2)) / n));
if ((k$2 === 0)) {
Ctx_seqLine(context, CrootPlane_point(plane, CrootZ_init(0, 0)), CrootPlane_point(plane, root), SeqColor_marker(), 3);
}
Ctx_seqDot(context, CrootPlane_point(plane, root), ((k$2 === 0) ? SeqColor_marker() : SeqColor_point()), ((k$2 === 0) ? 7 : 5));
}
Ctx_seqDot(context, CrootPlane_point(plane, w), SeqColor_good(), 7);
Ctx_crootOuterLabel(context, "w", plane, w, 17, SeqColor_good(), 15);
}));
let $__builder2 = SeqSlider(rt.text("Weg von w", "Path of w"), ("" + rt.int(total) + ("°")), rt.binding(self, "degrees"), new rt.Range(0, (360 * n), true), 15);
let $__builder3 = SeqStatus(((total === 0) ? SeqStatus_Mood.neutral : (atStart ? ((rounds === n) ? SeqStatus_Mood.good : SeqStatus_Mood.bad) : SeqStatus_Mood.neutral)), CrootTurnVisual_status(self, n, total, rounds, atStart));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", rounds);
return $__builder0$2;
}
export function CrootTurnVisual_status(self, n, total, rounds, atStart) {
if ((total === 0)) {
return rt.text("Die Ringe markieren die Startplätze. Schiebe w einmal herum, bis 360°.", "The rings mark the starting places. Move w around once, up to 360°.");
}
if ((!atStart)) {
return rt.text(("" + ("w hat sich um ") + rt.int(total) + ("° gedreht, die gelbe Wurzel um ") + rt.int(total) + ("° : ") + rt.int(n) + (" = ") + rt.seqNumber((total / n), 2) + ("°.")), ("" + ("w has turned by ") + rt.int(total) + ("°, the yellow root by ") + rt.int(total) + ("° : ") + rt.int(n) + (" = ") + rt.seqNumber((total / n), 2) + ("°.")));
}
if ((rounds === n)) {
return rt.text(("" + ("Erst nach ") + rt.int(n) + (" Runden von w ist auch die gelbe Wurzel wieder zu Hause.")), ("" + ("Only after ") + rt.int(n) + (" turns of w is the yellow root back home.")));
}
return ((rounds === 1) ? rt.text(("" + ("w ist wieder am Start. Die gelbe Wurzel steht aber auf einem fremden Platz, sie hat sich nur um ") + rt.int(Math.trunc(360 / n)) + ("° gedreht.")), ("" + ("w is back at the start. But the yellow root sits in a different place, it has only turned by ") + rt.int(Math.trunc(360 / n)) + ("°."))) : rt.text(("" + rt.int(rounds) + (" Runden von w, und die gelbe Wurzel ist immer noch nicht zu Hause.")), ("" + rt.int(rounds) + (" turns of w, and the yellow root is still not home."))));
}
export const CrootWindingVisual = rt.struct("CrootWindingVisual", 'view', [{ n: "radius", w: 'State', d: () => 0.5 }, { n: "turn", w: 'State', d: () => 0.0 }], { body: (self) => CrootWindingVisual_body(self) });
export function CrootWindingVisual_p(z) {
let square = CrootZ_$16(z, z);
let cube = CrootZ_$16(square, z);
return CrootZ_init((((cube.re + square.re) + (3 * z.re)) - 5), ((cube.im + square.im) + (3 * z.im)));
}
export function CrootWindingVisual_body(self) {
let onRoot = (Math.abs((self.radius - 1)) < 0.01);
let rounds = ((self.radius < 1) ? 0 : ((self.radius < 2.236) ? 1 : 3));
let curve = rt.seq.map(new rt.Range(0, 240, true), (($0) => CrootWindingVisual_p(CrootZ_init_2(self.radius, (1.5 * $0)))));
let reach = (rt.seq.max(rt.seq.map(curve, (($0$2) => Math.max(Math.abs($0$2.re), Math.abs($0$2.im))))) ?? 1);
let z = CrootZ_init_2(self.radius, self.turn);
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$4 = rt.v.hstack(1, 10, (() => {
let $__builder0$2 = rt.v.frame(rt.v.vstack(undefined, 6, (() => {
let $__builder0 = SeqPlot(104, rt.text(("" + ("z auf dem Kreis mit Radius ") + rt.seqNumber(self.radius, 1)), ("" + ("z on the circle with radius ") + rt.seqNumber(self.radius, 1))), ((context, size) => {
let plane = CrootPlane(size, 3.2);
Ctx_crootAxes(context, plane);
Ctx_crootCircle(context, plane, self.radius, SeqColor_marker(), 2.5);
Ctx_seqDot(context, CrootPlane_point(plane, z), SeqColor_bad(), 5);
}));
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(rt.text("z läuft", "z moves")), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
})), 104);
let $__builder1$3 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$3 = SeqPlot(220, (rt.text("Bildkurve, ", "Image curve, ") + (onRoot ? rt.text("geht durch die Null", "passes through zero") : rt.text(("" + ("umrundet die Null ") + rt.int(rounds) + ("-mal")), ("" + ("winds around zero ") + rt.int(rounds) + (" times"))))), ((context$2, size$2) => {
let plane$2 = CrootPlane(size$2, (Math.max(reach, 0.5) * 1.12));
Ctx_crootAxes(context$2, plane$2);
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(curve, (($0$3) => CrootPlane_point(plane$2, $0$3)))));
rt.ctx.stroke(context$2, path, SeqColor_point(), rt.strokeStyle(2.5, undefined, "round"));
let zero = CrootPlane_point(plane$2, CrootZ_init(0, 0));
Ctx_seqLine(context$2, rt.point((zero.x - 7), (zero.y - 7)), rt.point((zero.x + 7), (zero.y + 7)), SeqColor_good(), 3.5);
Ctx_seqLine(context$2, rt.point((zero.x - 7), (zero.y + 7)), rt.point((zero.x + 7), (zero.y - 7)), SeqColor_good(), 3.5);
Ctx_seqDot(context$2, CrootPlane_point(plane$2, CrootWindingVisual_p(z)), SeqColor_bad(), 5.5);
}));
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("p(z) läuft mit", "p(z) follows")), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0$3, $__builder1$2);
}));
return rt.v.block($__builder0$2, $__builder1$3);
}));
let $__builder1$4 = SeqSlider("Radius", rt.seqNumber(self.radius, 1, true), ({ get: (() => self.radius), set: (($0$4) => self.radius = (rt.round(($0$4 * 10)) / 10)) }), new rt.Range(0.1, 3, true), 0.1);
let $__builder2 = SeqSlider(rt.text("z herumlaufen lassen", "Move z around"), ("" + rt.int(Math.trunc(self.turn)) + ("°")), rt.binding(self, "turn"), new rt.Range(0, 360, true), 5);
let $__builder3 = SeqStatus((onRoot ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), CrootWindingVisual_status(self, onRoot));
return rt.v.block($__builder0$4, $__builder1$4, $__builder2, $__builder3);
})), "success", onRoot, ((_u, now) => now));
return $__builder0$5;
}
export function CrootWindingVisual_status(self, onRoot) {
if (onRoot) {
return rt.text("Die Kurve geht genau durch die Null. Auf dem Kreis mit Radius 1 liegt also eine Nullstelle: p(1) = 0.", "The curve passes exactly through zero. So there is a root on the circle with radius 1: p(1) = 0.");
}
if ((self.radius < 1)) {
return rt.text("Umrundungen der Null: 0. Die Kurve bleibt auf einer Seite. Vergrößere den Radius.", "Turns around zero: 0. The curve stays on one side. Increase the radius.");
}
if ((self.radius < 2.236)) {
return rt.text("Umrundungen der Null: 1. Seit Radius 1 liegt die Null im Inneren der Kurve.", "Turns around zero: 1. Since radius 1, zero has been inside the curve.");
}
return rt.text("Umrundungen der Null: 3. Zwischen Radius 2,2 und 2,3 ist die Kurve zweimal gleichzeitig über die Null gelaufen.", "Turns around zero: 3. Between radius 2.2 and 2.3 the curve swept over zero twice at the same time.");
}
export const CrootCubicVisual = rt.struct("CrootCubicVisual", 'view', [{ n: "c", w: 'State', d: () => 0.0 }], { body: (self) => CrootCubicVisual_body(self) });
export function CrootCubicVisual_roots(self) {
if ((Math.abs(self.c) <= 2)) {
let start = (Math.acos(((-self.c) / 2)) / 3);
return rt.seq.sortedBy(rt.seq.map(new rt.Range(0, 3, false), (($0) => CrootZ_init((2 * Math.cos((start + (((2 * Math.PI) * $0) / 3)))), 0))), (($0$2, $1) => ($0$2.re < $1.re)));
}
let u = Math.cbrt(((Math.abs(self.c) + Math.sqrt(((self.c * self.c) - 4))) / 2));
let real = (((self.c > 0) ? (-1) : 1) * (u + (1 / u)));
let height = (Math.sqrt((((3 * real) * real) - 12)) / 2);
return [CrootZ_init(real, 0), CrootZ_init(((-real) / 2), height), CrootZ_init(((-real) / 2), (-height))];
}
export function CrootCubicVisual_body(self) {
let list = CrootCubicVisual_roots(self);
let pair = (Math.abs(self.c) > 2); let meeting = (Math.abs(self.c) === 2);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(0, 6, (() => {
let $__builder0 = CrootCubicVisual_caption(self, rt.text("Kurve y = x³ − 3x + c", "Curve y = x³ − 3x + c"));
let $__builder1 = SeqPlot(170, rt.text(("" + ("Kurve für c gleich ") + rt.seqNumber(self.c, 1)), ("" + ("Curve for c equal to ") + rt.seqNumber(self.c, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.2), 3.2, true), new rt.Range((-7), 7, true), size);
Ctx_seqAxes(context, scale, [(-3), (-2), (-1), 0, 1, 2, 3], [(-5), 5], 0);
Ctx_seqLine(context, SeqScale_point(scale, (-3.2), 0), SeqScale_point(scale, 3.2, 0), rt.color.tertiary, 1.5);
let path = rt.paths.empty();
let xs = rt.seq.map(rt.seq.stride((-3.2), 3.2, 0.04, true), (($0) => $0));
(path = rt.paths.lines(path, rt.seq.map(rt.seq.filter(rt.seq.map(xs, (($0$2) => [$0$2, (((($0$2 * $0$2) * $0$2) - (3 * $0$2)) + self.c)])), (($0$3) => (Math.abs($0$3[1]) <= 7.4))), (($0$4) => SeqScale_point(scale, $0$4[0], $0$4[1])))));
rt.ctx.stroke(context, path, SeqColor_point(), 3);
$L1: for (const root of rt.iter(list)) {
 if (!((root.im === 0))) continue;
Ctx_seqDot(context, SeqScale_point(scale, root.re, 0), SeqColor_good(), 6);
}
}));
let $__builder2 = rt.v.pad(CrootCubicVisual_caption(self, rt.text("Nullstellen in der komplexen Ebene", "Roots in the complex plane")), "top", 4);
let $__builder3 = SeqPlot(150, (rt.text("Nullstellen ", "Roots ") + rt.seq.joined(rt.seq.map(list, (($0$5) => crootText($0$5))), ", ")), ((context$2, size$2) => {
let scale$2 = SeqScale(new rt.Range((-3.2), 3.2, true), new rt.Range((-1.4), 1.4, true), size$2);
Ctx_seqAxes(context$2, scale$2, [(-3), (-2), (-1), 0, 1, 2, 3], [], 0);
$L2: for (const value of rt.iter([(-1), 1])) {

let y = SeqScale_y_2(scale$2, value);
Ctx_seqLine(context$2, rt.point(scale$2.left, y), rt.point((size$2.width - 8), y), rt.alpha(rt.color.tertiary, 0.25), 1);
Ctx_seqLabel(context$2, ((value === 1) ? "i" : "−i"), rt.point((scale$2.left - 6), y), rt.unit.trailing);
}
Ctx_seqLine(context$2, SeqScale_point(scale$2, (-3.2), 0), SeqScale_point(scale$2, 3.2, 0), rt.color.tertiary, 1.5);
if (pair) {
Ctx_seqLine(context$2, SeqScale_point(scale$2, rt.seq.at(list, 1).re, rt.seq.at(list, 1).im), SeqScale_point(scale$2, rt.seq.at(list, 2).re, rt.seq.at(list, 2).im), rt.alpha(SeqColor_bad(), 0.6), undefined, true);
}
$L3: for (const root$2 of rt.iter(list)) {

let double$ = (meeting && (Math.abs((Math.abs(root$2.re) - 1)) < 1e-6));
Ctx_seqDot(context$2, SeqScale_point(scale$2, root$2.re, root$2.im), ((root$2.im === 0) ? SeqColor_good() : SeqColor_bad()), 6.5, double$);
}
}));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
let $__builder1$2 = SeqSlider(rt.text("Konstante c", "Constant c"), ("c = " + rt.seqNumber(self.c, 1)), rt.binding(self, "c"), new rt.Range((-4), 4, true), 0.5);
let $__builder2$2 = SeqStatus((meeting ? SeqStatus_Mood.good : (pair ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), CrootCubicVisual_status(self, list, pair, meeting));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
})), "light", pair);
return $__builder0$3;
}
export function CrootCubicVisual_caption(self, text) {
return rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(13, "semibold")), rt.color.secondary);
}
export function CrootCubicVisual_status(self, list, pair, meeting) {
if (meeting) {
let place = ((self.c > 0) ? "1" : "−1");
return rt.text(("" + ("Zwei Nullstellen treffen sich bei ") + place + (". Das ist eine doppelte Nullstelle. Schiebe noch einen Schritt weiter.")), ("" + ("Two roots meet at ") + place + (". That is a double root. Move one more step.")));
}
if (pair) {
return rt.text(("" + ("Zwei haben die reelle Achse verlassen: ") + crootText(rt.seq.at(list, 1)) + (" und ") + crootText(rt.seq.at(list, 2)) + (", gerundet. Die dritte bleibt reell, etwa ") + crootText(rt.seq.at(list, 0)) + "."), ("" + ("Two have left the real axis: ") + crootText(rt.seq.at(list, 1)) + (" and ") + crootText(rt.seq.at(list, 2)) + (", rounded. The third stays real, about ") + crootText(rt.seq.at(list, 0)) + "."));
}
return rt.text("Drei reelle Nullstellen. Schiebe c, bis zwei davon sich treffen.", "Three real roots. Move c until two of them meet.");
}
