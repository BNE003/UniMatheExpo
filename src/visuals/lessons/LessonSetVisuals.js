// Erzeugt mit `npm run port-visuals` aus LessonSetVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const SetsToggle = rt.struct("SetsToggle", 'view', [{ n: "title" }, { n: "isOn" }, { n: "action" }], { body: (self) => SetsToggle_body(self) });
export function SetsToggle_body(self) {
let $__builder0$2 = rt.v.a11yTraits(rt.v.button((() => rt.animate(null, self.action)), (() => {
let $__builder0 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.pad(rt.v.color(rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(self.title), rt.appFont(15, "bold")), 1), 0.7), (self.isOn ? rt.color.navy : rt.color.ink)), "horizontal", 6), undefined, undefined, Infinity, 44), rt.v.fill(rt.v.rounded(12), (self.isOn ? rt.color.brandYellow : rt.color.background))), rt.v.stroke(rt.v.rounded(12), rt.color.border));
return $__builder0;
})), (self.isOn ? "selected" : []));
return $__builder0$2;
}
export const SetsCircles = rt.struct("SetsCircles", 'plain', [{ n: "frame" }, { n: "radius" }, { n: "left" }, { n: "right" }]);
export function SetsCircles_init(frame, radius) {
const self = { v: SetsCircles.raw() };
self.v = rt.w(self.v, "frame", frame);
self.v = rt.w(self.v, "radius", radius);
let shift = (radius * 0.6);
self.v = rt.w(self.v, "left", rt.point((((r) => r.x + r.width / 2)(frame) - shift), ((r) => r.y + r.height / 2)(frame)));
self.v = rt.w(self.v, "right", rt.point((((r) => r.x + r.width / 2)(frame) + shift), ((r) => r.y + r.height / 2)(frame)));
return self.v;
return self.v;
}
export function SetsCircles_circle(self, center) {
return rt.paths.ellipse(rt.paths.empty(), rt.rect((center.x - self.radius), (center.y - self.radius), (2 * self.radius), (2 * self.radius)));
}
export function SetsCircles_field(self, point) {
let inLeft = (Math.hypot((point.x - self.left.x), (point.y - self.left.y)) <= self.radius);
let inRight = (Math.hypot((point.x - self.right.x), (point.y - self.right.y)) <= self.radius);
return (inLeft ? (inRight ? 1 : 0) : (inRight ? 2 : 3));
}
export function SetsCircles_center(self, field) {
$W2: { const $s1 = field;
if (rt.eq(0, $s1)) {
return rt.point((((r) => r.x + r.width / 2)(self.frame) - (self.radius * 1.0)), ((r) => r.y + r.height / 2)(self.frame));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.point(((r) => r.x + r.width / 2)(self.frame), ((r) => r.y + r.height / 2)(self.frame));
break $W2; }
if (rt.eq(2, $s1)) {
return rt.point((((r) => r.x + r.width / 2)(self.frame) + (self.radius * 1.0)), ((r) => r.y + r.height / 2)(self.frame));
break $W2; }
{
return rt.point((((r) => r.x + r.width)(self.frame) - 20), (((r) => r.y + r.height)(self.frame) - 16));
break $W2; }
}
}
export function SetsCircles_draw(self, context, fields, color) {
let a = SetsCircles_circle(self, self.left); let b = SetsCircles_circle(self, self.right); let box = rt.paths.rounded(rt.paths.empty(), self.frame, 12);
$L1: for (const field of rt.iter(fields)) {

let part = context;
(part = rt.ctx.clip(part, box));
(part = rt.ctx.clip(part, a, undefined, (((field === 0) || (field === 1)) ? [] : "inverse")));
(part = rt.ctx.clip(part, b, undefined, (((field === 1) || (field === 2)) ? [] : "inverse")));
rt.ctx.fill(part, box, color);
}
rt.ctx.stroke(context, box, rt.color.tertiary, 1.5);
rt.ctx.stroke(context, a, rt.color.ink, 2);
rt.ctx.stroke(context, b, rt.color.ink, 2);
}
export const SetsGateVisual = rt.struct("SetsGateVisual", 'view', [{ n: "free", w: 'State', d: () => rt.set([]) }], { body: (self) => SetsGateVisual_body(self) });
export function SetsGateVisual_people(self) {
return [["M", "Mia", 8, rt.text("geht in die Grundschule", "goes to primary school"), true, false], ["J", "Jonas", 22, rt.text("studiert Physik", "studies physics"), false, true], ["E", "Emil", 13, rt.text("studiert schon Mathematik", "already studies maths"), true, true], ["W", rt.text("Frau Weber", "Ms Weber"), 45, rt.text("arbeitet im Büro", "works in an office"), false, false]];
}
export function SetsGateVisual_body(self) {
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.background(rt.v.pad(rt.v.pad(rt.v.flex(rt.v.fixed(rt.v.textAlign(rt.v.color(rt.v.font(rt.v.text(rt.text("Freier Eintritt für Kinder und Studierende", "Free entry for children and students")), rt.appFont(16, "bold")), rt.color.navy), 0.5), false, true), undefined, undefined, Infinity), "vertical", 12), "horizontal", 10), rt.v.fill(rt.v.rounded(12), rt.color.brandYellow));
let $__builder1 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(SetsGateVisual_people(self)), (($k1) => $k1), ((index) => {
let $__builder0$2 = SetsGateVisual_row(self, index);
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder2 = SeqStatus(SetsGateVisual_verdict(self)[0], SetsGateVisual_verdict(self)[1]);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "success", self.free, ((_u, now) => rt.eq(now, rt.set([0, 1, 2]))));
return $__builder0$4;
}
export function SetsGateVisual_row(self, index) {
let person = rt.seq.at(SetsGateVisual_people(self), index);
let isFree = rt.seq.contains(self.free, index);
return rt.v.a11yTraits(rt.v.a11yChildren(rt.v.button((() => rt.animate(null, (() => (() => { if (isFree) {
return (($t1) => (self.free = $t1[0], $t1[1]))(rt.sets.remove(self.free, index));
} else {
return (($t2) => (self.free = $t2[0], $t2[1]))(rt.sets.insert(self.free, index));
} })()))), (() => {
let $__builder0$3 = rt.v.background(rt.v.padAll(rt.v.hstack(undefined, 10, (() => {
let $__builder0 = rt.v.background(rt.v.frame(rt.v.color(rt.v.font(rt.v.text(person[0]), rt.appFont(16, "bold")), rt.color.white), 36, 36), rt.v.fill(rt.v.circle(), SeqColor_point()));
let $__builder1$2 = rt.v.vstack(0, 1, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label(("" + (person[1]) + (", ") + rt.int(person[2]))), rt.appFont(15, "bold")), rt.color.ink);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(person[3]), rt.appFont(13)), rt.color.secondary);
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = rt.v.spacer(4);
let $__builder3 = rt.v.background(rt.v.frame(rt.v.color(rt.v.font(rt.v.text((isFree ? rt.text("frei", "free") : rt.text("zahlt", "pays"))), rt.appFont(14, "bold")), (isFree ? rt.color.navy : rt.color.secondary)), 58, 30), rt.v.fill(rt.v.capsule(), (isFree ? rt.color.brandYellow : rt.color.background)));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3);
})), 10), rt.v.fill(rt.v.rounded(14), rt.color.headerTint));
return $__builder0$3;
})), "combine"), (isFree ? "selected" : []));
}
export function SetsGateVisual_verdict(self) {
if (rt.seq.isEmpty(self.free)) {
return [SeqStatus_Mood.neutral, rt.text("Tippe an, wen du kostenlos hineinlässt.", "Tap everyone you let in for free.")];
}
if (rt.seq.contains(self.free, 3)) {
return [SeqStatus_Mood.bad, rt.text("Frau Weber ist kein Kind und studiert nicht. Für sie gilt das Schild nicht.", "Ms Weber is not a child and does not study. The sign does not apply to her.")];
}
if (rt.eq(self.free, rt.set([2]))) {
return [SeqStatus_Mood.bad, rt.text("Das ist die strenge Lesart: nur wer beides zugleich ist. Dann müsste die achtjährige Mia zahlen. Meint das Schild das?", "This is the strict reading: only those who are both at once. Then eight-year-old Mia would have to pay. Is that what the sign means?")];
}
if (rt.eq(self.free, rt.set([0, 1]))) {
return [SeqStatus_Mood.bad, rt.text("Und Emil? Er ist Kind und studiert. Muss er zahlen, weil er doppelt passt?", "What about Emil? He is a child and a student. Does he have to pay because he fits twice?")];
}
if (rt.eq(self.free, rt.set([0, 1, 2]))) {
return [SeqStatus_Mood.good, rt.text("So meint es das Schild: Frei ist, wer mindestens eines von beiden ist.", "That is what the sign means: free entry for everyone who is at least one of the two.")];
}
return [SeqStatus_Mood.neutral, rt.text("Fehlt noch jemand? Geh das Schild für jede Person einzeln durch.", "Is anyone missing? Check the sign for each person separately.")];
}
export const SetsThing = rt.enum("SetsThing", [{ n: "number", p: 1 }, { n: "box", p: 1 }]);
export function SetsThing_name(self) {
$W2: { const $s1 = self;
{ let value; if (rt.is($s1, "number") && (value = $s1.p[0], true)) {
return ("" + rt.int(value));
break $W2; } }
{ let parts; if (rt.is($s1, "box") && (parts = $s1.p[0], true)) {
return (rt.seq.isEmpty(parts) ? "∅" : (("{" + rt.seq.joined(rt.seq.map(parts, (() => { let $kp$ = (($k3) => SetsThing_name($k3)); return (($0) => rt.kp($kp$, $0)); })()), ", ")) + "}"));
break $W2; } }
}
}
export function SetsThing_size(self) {
$W2: { const $s1 = self;
if (rt.is($s1, "number")) {
return rt.size(32, 32);
break $W2; }
{ let parts; if (rt.is($s1, "box") && (parts = $s1.p[0], true)) {
let widths = rt.seq.reduce(parts, 0, (($0, $1) => ($0 + SetsThing_size($1).width)));
let gaps = ((Math.max(rt.seq.count(parts), 1) + 1) * 8);
let tallest = (rt.seq.max(rt.seq.map(parts, (() => { let $kp$ = (($k3) => SetsThing_size($k3).height); return (($0$2) => rt.kp($kp$, $0$2)); })())) ?? 24);
return rt.size(Math.max(44, (widths + gaps)), (tallest + 14));
break $W2; } }
}
}
export function SetsThing_draw(self, context, center, color, dashed = false) {
let rect = rt.rect((center.x - (SetsThing_size(self).width / 2)), (center.y - (SetsThing_size(self).height / 2)), SetsThing_size(self).width, SetsThing_size(self).height);
$W2: { const $s1 = self;
{ let value; if (rt.is($s1, "number") && (value = $s1.p[0], true)) {
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rect), color);
Ctx_seqLabel(context, ("" + rt.int(value)), center, undefined, rt.color.white, 16, true);
break $W2; } }
{ let parts; if (rt.is($s1, "box") && (parts = $s1.p[0], true)) {
let shape = rt.paths.rounded(rt.paths.empty(), rect, 8);
rt.ctx.fill(context, shape, rt.alpha(color, 0.14));
rt.ctx.stroke(context, shape, color, rt.strokeStyle(2.5, undefined, undefined, undefined, (dashed ? [5, 5] : [])));
let x = (rect.x + 8);
$L3: for (const part of rt.iter(parts)) {

SetsThing_draw(part, context, rt.point((x + (SetsThing_size(part).width / 2)), center.y), color);
(x = (x + (SetsThing_size(part).width + 8)));
}
break $W2; } }
}
}
export const SetsUnpackVisual = rt.struct("SetsUnpackVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "mode", w: 'State', d: () => 0 }], { body: (self) => SetsUnpackVisual_body(self) });
export const SetsUnpackVisual_whole = rt.lazy(() => [SetsThing.number(1), SetsThing.number(2), SetsThing.box([SetsThing.number(2)])]);
export const SetsUnpackVisual_candidates = rt.lazy(() => [SetsThing.number(2), SetsThing.box([SetsThing.number(1)]), SetsThing.box([SetsThing.number(2)]), SetsThing.box([SetsThing.box([SetsThing.number(2)])]), SetsThing.box([]), SetsThing.box([SetsThing.box([SetsThing.number(1)])])]);
export const SetsUnpackVisual_titles = rt.lazy(() => ["\\(2\\)", "\\(\\{1\\}\\)", "\\(\\{2\\}\\)", "\\(\\{\\{2\\}\\}\\)", "\\(\\emptyset\\)", "\\(\\{\\{1\\}\\}\\)"]);
export function SetsUnpackVisual_candidate(self) {
return rt.seq.at(SetsUnpackVisual_candidates(), self.choice);
}
export function SetsUnpackVisual_pieces(self) {
let $c1, parts; if (!((self.mode === 1) && ($c1 = SetsUnpackVisual_candidate(self), true) && rt.is($c1, "box") && (parts = $c1.p[0], true))) {
return [SetsUnpackVisual_candidate(self)];
}
return parts;
}
export function SetsUnpackVisual_body(self) {
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(SetsUnpackVisual_titles(), rt.binding(self, "choice"));
let $__builder1 = SeqChips([rt.text("∈ als Ganzes suchen", "∈ search as a whole"), rt.text("⊆ auspacken", "⊆ unpack")], rt.binding(self, "mode"));
let $__builder2 = SeqPlot(226, rt.text(("" + ("Karton M mit den Elementen 1, 2 und {2}, darunter der Kandidat ") + SetsThing_name(SetsUnpackVisual_candidate(self))), ("" + ("Box M with the elements 1, 2 and {2}, below it the candidate ") + SetsThing_name(SetsUnpackVisual_candidate(self)))), ((context, size) => SetsUnpackVisual_draw(self, context, size)));
let $__builder3 = SeqStatus(SetsUnpackVisual_verdict(self)[0], SetsUnpackVisual_verdict(self)[1]);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export function SetsUnpackVisual_draw(self, context, size) {
let box = rt.rect(36, 14, (size.width - 52), 82);
let shape = rt.paths.rounded(rt.paths.empty(), box, 14);
rt.ctx.fill(context, shape, rt.color.card);
rt.ctx.stroke(context, shape, rt.color.ink, 2.5);
Ctx_seqLabel(context, "M", rt.point(19, ((r) => r.y + r.height / 2)(box)), undefined, rt.color.ink, 17, true);
let slots = rt.seq.map(new rt.Range(0, 3, false), (($0) => rt.point((box.x + ((box.width * ($0 + 0.5)) / 3)), ((r) => r.y + r.height / 2)(box))));
let isNumber = ((self.mode === 1) && (self.choice === 0));
let matches = (isNumber ? [null] : rt.seq.map(SetsUnpackVisual_pieces(self), (($0$2) => rt.seq.firstIndex(SetsUnpackVisual_whole(), $0$2))));
let unpacked = ((self.mode === 1) && (!isNumber));
let center = rt.point((size.width / 2), 172);
let spots = rt.seq.map(rt.seq.indices(SetsUnpackVisual_pieces(self)), (($0$3) => rt.point((center.x + (($0$3 - ((rt.seq.count(SetsUnpackVisual_pieces(self)) - 1) / 2)) * 70)), center.y)));
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(matches))) {
if (!(true)) continue; let index = $i1[0]; let match = $i1[1];
let $c3, match$2; if (!(($c3 = match, true) && $c3 != null && (match$2 = $c3, true))) {
continue $L2;
}
let start = rt.point(rt.seq.at(spots, index).x, ((rt.seq.at(spots, index).y - (SetsThing_size(rt.seq.at(SetsUnpackVisual_pieces(self), index)).height / 2)) - 3));
let end = rt.point(rt.seq.at(slots, match$2).x, ((rt.seq.at(slots, match$2).y + (SetsThing_size(rt.seq.at(SetsUnpackVisual_whole(), match$2)).height / 2)) + 3));
Ctx_seqLine(context, start, end, SeqColor_good(), 2.5, true);
}
$L4: for (const index$2 of rt.iter(rt.seq.indices(SetsUnpackVisual_whole()))) {

SetsThing_draw(rt.seq.at(SetsUnpackVisual_whole(), index$2), context, rt.seq.at(slots, index$2), (rt.seq.contains(matches, index$2) ? SeqColor_good() : SeqColor_point()));
}
if (unpacked) {
let open = rt.rect((center.x - 60), (center.y - 36), 120, 72);
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), open, 12), rt.color.tertiary, rt.strokeStyle(2, undefined, undefined, undefined, [5, 5]));
Ctx_seqLabel(context, rt.text("ausgepackt", "unpacked"), rt.point((((r) => r.x + r.width)(open) + 8), center.y), rt.unit.leading, undefined, 12);
}
$L5: for (const index$3 of rt.iter(rt.seq.indices(SetsUnpackVisual_pieces(self)))) {

let color = (isNumber ? rt.color.tertiary : (rt.eq(rt.seq.at(matches, index$3), null) ? SeqColor_bad() : SeqColor_good()));
SetsThing_draw(rt.seq.at(SetsUnpackVisual_pieces(self), index$3), context, rt.seq.at(spots, index$3), color);
}
if (rt.seq.isEmpty(SetsUnpackVisual_pieces(self))) {
Ctx_seqLabel(context, rt.text("nichts drin", "nothing inside"), center, undefined, undefined, 13);
}
}
export function SetsUnpackVisual_verdict(self) {
let name = SetsThing_name(SetsUnpackVisual_candidate(self));
if ((self.mode === 0)) {
if (rt.seq.contains(SetsUnpackVisual_whole(), SetsUnpackVisual_candidate(self))) {
return [SeqStatus_Mood.good, rt.text(("" + ("Genau dieses Ding liegt in M. Also ") + name + (" ∈ M.")), ("" + ("Exactly this thing lies in M. So ") + name + (" ∈ M.")))];
}
$W2: { const $s1 = self.choice;
if (rt.eq(1, $s1)) {
return [SeqStatus_Mood.bad, rt.text("Einen Karton mit einer 1 darin gibt es in M nicht, nur die lose 1. Also {1} ∉ M. Pack ihn jetzt aus.", "There is no box with a 1 inside in M, only the loose 1. So {1} ∉ M. Now unpack it.")];
break $W2; }
if (rt.eq(4, $s1)) {
return [SeqStatus_Mood.bad, rt.text("Ein leerer Karton liegt nicht in M. Also ∅ ∉ M.", "There is no empty box in M. So ∅ ∉ M.")];
break $W2; }
if (rt.eq(5, $s1)) {
return [SeqStatus_Mood.bad, rt.text("In M liegen nur 1, 2 und {2}. Also {{1}} ∉ M. Hilft hier das Auspacken?", "M contains only 1, 2 and {2}. So {{1}} ∉ M. Does unpacking help here?")];
break $W2; }
{
return [SeqStatus_Mood.bad, rt.text(("" + ("In M liegen nur 1, 2 und {2}. Dieses Paket hat eine Hülle mehr. Also ") + name + (" ∉ M.")), ("" + ("M contains only 1, 2 and {2}. This parcel has one more layer. So ") + name + (" ∉ M.")))];
break $W2; }
}
}
if ((self.choice === 0)) {
return [SeqStatus_Mood.neutral, rt.text("2 ist eine Zahl. Da gibt es nichts auszupacken. Links von ⊆ steht immer eine Menge.", "2 is a number. There is nothing to unpack. A set always stands to the left of ⊆.")];
}
if (rt.seq.isEmpty(SetsUnpackVisual_pieces(self))) {
return [SeqStatus_Mood.good, rt.text("Es kommt nichts heraus. Also gibt es auch kein Teil, das in M fehlt: ∅ ⊆ M.", "Nothing comes out. So there is no part that is missing in M: ∅ ⊆ M.")];
}
let inside = rt.seq.joined(rt.seq.map(SetsUnpackVisual_pieces(self), (() => { let $kp$ = (($k3) => SetsThing_name($k3)); return (($0) => rt.kp($kp$, $0)); })()), ", ");
return (rt.seq.every(SetsUnpackVisual_pieces(self), ((self$) => ((element) => rt.seq.contains(self$, element)))(SetsUnpackVisual_whole())) ? [SeqStatus_Mood.good, rt.text(("" + ("Heraus kommt ") + inside + (", und ") + inside + (" liegt in M. Also ") + name + (" ⊆ M.")), ("" + ("Out comes ") + inside + (", and ") + inside + (" lies in M. So ") + name + (" ⊆ M.")))] : [SeqStatus_Mood.bad, rt.text(("" + ("Heraus kommt ") + inside + (", und ") + inside + (" liegt nicht in M. Also ist ") + name + (" keine Teilmenge von M.")), ("" + ("Out comes ") + inside + (", and ") + inside + (" does not lie in M. So ") + name + (" is not a subset of M.")))]);
}
export const SetsSwitchVisual = rt.struct("SetsSwitchVisual", 'view', [{ n: "current", w: 'State', d: () => 0 }, { n: "found", w: 'State', d: () => rt.set([0]) }], { body: (self) => SetsSwitchVisual_body(self) });
export const SetsSwitchVisual_column = rt.lazy(() => [0.5, 0.18, 0.5, 0.18, 0.82, 0.5, 0.82, 0.5]);
export function SetsSwitchVisual_name(self, mask) {
return ((mask === 0) ? "∅" : (("{" + rt.seq.joined(rt.seq.map(rt.seq.filter(new rt.Range(0, 3, false), (($0) => (((mask >> $0) & 1) === 1))), (($0$2) => ("" + rt.int(($0$2 + 1))))), ", ")) + "}"));
}
export function SetsSwitchVisual_body(self) {
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((bit) => {
let isOn = (((self.current >> bit) & 1) === 1);
let $__builder0 = SetsToggle((("" + rt.int((bit + 1)) + (" ")) + (isOn ? rt.text("an", "on") : rt.text("aus", "off"))), isOn, (() => {
(self.current = (self.current ^ (1 << bit)));
(($t2) => (self.found = $t2[0], $t2[1]))(rt.sets.insert(self.found, self.current));
}));
return $__builder0;
}));
return $__builder0$2;
}));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Netz der Teilmengen, ") + rt.int(rt.seq.count(self.found)) + (" von 8 gefunden, gerade ") + SetsSwitchVisual_name(self, self.current)), ("" + ("Network of subsets, ") + rt.int(rt.seq.count(self.found)) + (" of 8 found, currently ") + SetsSwitchVisual_name(self, self.current))), ((context, size) => {
function spot(mask) {
return rt.point((size.width * rt.seq.at(SetsSwitchVisual_column(), mask)), ((size.height - 30) - (([...(mask).toString(2)].filter((c) => c === "1").length * (size.height - 60)) / 3)));
}
$L3: for (const mask$2 of rt.iter(new rt.Range(0, 8, false))) {

$L4: for (const bit$2 of rt.iter(new rt.Range(0, 3, false))) {
 if (!((((mask$2 >> bit$2) & 1) === 0))) continue;
let next = (mask$2 | (1 << bit$2));
let both = (rt.seq.contains(self.found, mask$2) && rt.seq.contains(self.found, next));
Ctx_seqLine(context, spot(mask$2), spot(next), (both ? rt.alpha(SeqColor_point(), 0.55) : rt.alpha(rt.color.tertiary, 0.4)), (both ? 2.5 : 1.5));
}
}
$L5: for (const mask$3 of rt.iter(new rt.Range(0, 8, false))) {

let isFound = rt.seq.contains(self.found, mask$3); let isCurrent = (mask$3 === self.current);
let center = spot(mask$3);
let shape = rt.paths.rounded(rt.paths.empty(), rt.rect((center.x - 36), (center.y - 16), 72, 32), 16);
rt.ctx.fill(context, shape, rt.color.card);
rt.ctx.fill(context, shape, (isCurrent ? rt.color.brandYellow : (isFound ? SeqColor_point() : rt.alpha(rt.color.tertiary, 0.18))));
Ctx_seqLabel(context, (isFound ? SetsSwitchVisual_name(self, mask$3) : "?"), center, undefined, (isCurrent ? rt.color.navy : (isFound ? rt.color.white : rt.color.secondary)), ((mask$3 === 0) ? 21 : 15), true);
}
}));
let $__builder2$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$4 = rt.v.color(rt.v.font(rt.v.text(rt.text("Gefunden", "Found")), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + rt.int(rt.seq.count(self.found)) + (" von 8")), ("" + rt.int(rt.seq.count(self.found)) + (" of 8")))), rt.appFont(22, "display")), rt.color.ink);
let $__builder3 = null;
if ((rt.seq.count(self.found) > 1)) {
let $__builder4 = SeqResetButton((() => {
self.current = 0;
self.found = rt.set([0]);
}));
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$2, $__builder2, $__builder3);
}));
let $__builder3$2 = SeqStatus(((rt.seq.count(self.found) === 8) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), SetsSwitchVisual_status(self));
return rt.v.block($__builder0$3, $__builder1, $__builder2$2, $__builder3$2);
})), "success", rt.seq.count(self.found), ((_u, now) => (now === 8)));
return $__builder0$5;
}
export function SetsSwitchVisual_status(self) {
if ((rt.seq.count(self.found) === 8)) {
return rt.text("Alle acht. Nach Größe sortiert sind es 1, 3, 3 und 1.", "All eight. Sorted by size there are 1, 3, 3 and 1.");
}
if ((rt.seq.count(self.found) === 1)) {
return rt.text("Alle Schalter sind aus. Auch das ist eine Teilmenge, nämlich ∅. Schalte weiter.", "All switches are off. That is a subset too, namely ∅. Keep switching.");
}
if ((rt.seq.count(self.found) < 6)) {
return rt.text(("" + ("Gerade gewählt: ") + SetsSwitchVisual_name(self, self.current) + (". Jeder Schritt im Netz ändert genau einen Schalter.")), ("" + ("Currently chosen: ") + SetsSwitchVisual_name(self, self.current) + (". Each step in the network changes exactly one switch.")));
}
let missing = rt.seq.filter(new rt.Range(0, 8, false), (($0) => (!rt.seq.contains(self.found, $0))));
let sizes = rt.seq.joined(rt.seq.map(rt.seq.sorted(rt.set(rt.seq.map(missing, (() => { let $kp$ = (($k1) => [...($k1).toString(2)].filter((c) => c === "1").length); return (($0$2) => rt.kp($kp$, $0$2)); })()))), ((value) => rt.int(value))), rt.text(" und ", " and "));
return rt.text(("" + ("Fast fertig. Es ") + ((rt.seq.count(missing) === 1) ? "fehlt" : "fehlen") + (" noch ") + rt.int(rt.seq.count(missing)) + (" mit so vielen Elementen: ") + sizes + "."), ("" + ("Almost done. Still missing: ") + rt.int(rt.seq.count(missing)) + (", with this many elements: ") + sizes + "."));
}
export const SetsVennVisual = rt.struct("SetsVennVisual", 'view', [{ n: "task", w: 'State', d: () => 0 }, { n: "picked", w: 'State', d: () => rt.set([]) }], { body: (self) => SetsVennVisual_body(self) });
export const SetsVennVisual_titles = rt.lazy(() => ["\\(A \\cap B\\)", "\\(A \\cup B\\)", "\\(A \\setminus B\\)", "\\((A \\cup B)^c\\)", "\\(A \\triangle B\\)"]);
export const SetsVennVisual_solutions = rt.lazy(() => [rt.set([1]), rt.set([0, 1, 2]), rt.set([0]), rt.set([3]), rt.set([0, 2])]);
export const SetsVennVisual_numbers = rt.lazy(() => [[1, 2], [3, 4], [5, 6], [7, 8]]);
export const SetsVennVisual_radius = rt.lazy(() => 70);
export function SetsVennVisual_names(self) {
return [rt.text("nur A", "only A"), rt.text("beide", "both"), rt.text("nur B", "only B"), rt.text("außen", "outside")];
}
export function SetsVennVisual_circles(self, size) {
return SetsCircles_init(rt.rect(10, 10, (size.width - 20), (size.height - 20)), SetsVennVisual_radius());
}
export function SetsVennVisual_toggle(self, field) {
if (rt.seq.contains(self.picked, field)) {
(($t1) => (self.picked = $t1[0], $t1[1]))(rt.sets.remove(self.picked, field));
} else {
(($t2) => (self.picked = $t2[0], $t2[1]))(rt.sets.insert(self.picked, field));
}
}
export function SetsVennVisual_body(self) {
let isRight = rt.eq(self.picked, rt.seq.at(SetsVennVisual_solutions(), self.task));
let $__builder0$5 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(SetsVennVisual_titles(), ({ get: (() => self.task), set: (($0) => {
self.task = $0;
self.picked = rt.set([]);
}) }));
let $__builder1 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$2 = rt.v.tapAt(SeqPlot(200, (rt.text("Venn-Diagramm, ausgewählt: ", "Venn diagram, selected: ") + rt.seq.joined(rt.seq.map(rt.seq.sorted(self.picked), (($0$2) => rt.seq.at(SetsVennVisual_names(self), $0$2))), ", ")), ((context, size) => {
let venn = SetsVennVisual_circles(self, size);
SetsCircles_draw(venn, context, self.picked, (isRight ? rt.alpha(SeqColor_good(), 0.4) : rt.alpha(rt.color.brandYellow, 0.75)));
$L1: for (const field of rt.iter(new rt.Range(0, 4, false))) {

let center = SetsCircles_center(venn, field);
let label = rt.seq.joined(rt.seq.map(rt.seq.at(SetsVennVisual_numbers(), field), ((value) => rt.int(value))), "  ");
let onYellow = (rt.seq.contains(self.picked, field) && (!isRight));
Ctx_seqLabel(context, label, ((field === 3) ? rt.point((center.x - 6), (center.y - 4)) : center), undefined, (onYellow ? rt.color.navy : rt.color.ink), 17, true);
}
Ctx_seqLabel(context, "A", rt.point((venn.left.x - 60), 26), undefined, rt.color.ink, 16, true);
Ctx_seqLabel(context, "B", rt.point((venn.right.x + 60), 26), undefined, rt.color.ink, 16, true);
Ctx_seqLabel(context, "U", rt.point(24, 26), undefined, rt.color.secondary, 14, true);
})), undefined, undefined, ((point) => rt.animate(null, (() => SetsVennVisual_toggle(self, SetsCircles_field(SetsVennVisual_circles(self, geo.size), point))))));
return $__builder0$2;
})), undefined, 200);
let $__builder2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 4, false), (($k2) => $k2), ((field$2) => {
let $__builder0$3 = SetsToggle(rt.seq.at(SetsVennVisual_names(self), field$2), rt.seq.contains(self.picked, field$2), (() => SetsVennVisual_toggle(self, field$2)));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder3 = SeqStatus((isRight ? SeqStatus_Mood.good : (rt.seq.isEmpty(self.picked) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad)), SetsVennVisual_status(self, isRight));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", isRight, ((_u, now) => now)), "selection", self.picked);
return $__builder0$5;
}
export function SetsVennVisual_rules(self) {
return [rt.text("Hinein darf, was in A und in B liegt.", "Allowed is what lies in A and in B."), rt.text("Hinein darf, was in A oder in B liegt, auch in beiden.", "Allowed is what lies in A or in B, or in both."), rt.text("Hinein darf, was in A liegt und nicht in B.", "Allowed is what lies in A and not in B."), rt.text("Hinein darf, was nicht in A ∪ B liegt.", "Allowed is what does not lie in A ∪ B."), rt.text("Hinein darf, was in genau einer der beiden Mengen liegt.", "Allowed is what lies in exactly one of the two sets.")];
}
export function SetsVennVisual_status(self, isRight) {
if (rt.seq.isEmpty(self.picked)) {
return rt.text("Tippe die Felder an, die zu dieser Menge gehören.", "Tap the fields that belong to this set.");
}
let elements = rt.seq.joined(rt.seq.map(rt.seq.sorted(rt.seq.flatMap(self.picked, (($0) => rt.seq.at(SetsVennVisual_numbers(), $0)))), ((value) => rt.int(value))), ", ");
if (isRight) {
return (rt.text(("" + ("Stimmt, das ist {") + elements + ("}. ")), ("" + ("Correct, this is {") + elements + ("}. "))) + rt.seq.at(SetsVennVisual_rules(self), self.task));
}
let solution = rt.seq.at(SetsVennVisual_solutions(), self.task);
{ let $c1, extra; if (($c1 = rt.seq.min(rt.sets.subtracting(self.picked, solution)), true) && $c1 != null && (extra = $c1, true)) {
return ((rt.text(("" + ("Prüfe die ") + rt.int(rt.seq.at(rt.seq.at(SetsVennVisual_numbers(), extra), 0)) + (". ")), ("" + ("Check ") + rt.int(rt.seq.at(rt.seq.at(SetsVennVisual_numbers(), extra), 0)) + (". "))) + rt.seq.at(SetsVennVisual_rules(self), self.task)) + rt.text(" Trifft das auf sie zu?", " Is that true for it?"));
} }
return rt.text(("" + ("Bis jetzt {") + elements + ("}, das passt. Es fehlt aber noch etwas.")), ("" + ("So far {") + elements + ("}, that fits. But something is still missing.")));
}
export const SetsDeMorganVisual = rt.struct("SetsDeMorganVisual", 'view', [{ n: "left", w: 'State', d: () => 0 }, { n: "right", w: 'State', d: () => 0 }], { body: (self) => SetsDeMorganVisual_body(self) });
export const SetsDeMorganVisual_leftTitles = rt.lazy(() => ["\\((K \\cup S)^c\\)", "\\((K \\cap S)^c\\)"]);
export const SetsDeMorganVisual_rightTitles = rt.lazy(() => ["\\(K^c \\cup S^c\\)", "\\(K^c \\cap S^c\\)"]);
export const SetsDeMorganVisual_leftFields = rt.lazy(() => [rt.set([3]), rt.set([0, 2, 3])]);
export const SetsDeMorganVisual_rightFields = rt.lazy(() => [rt.set([0, 2, 3]), rt.set([3])]);
export const SetsDeMorganVisual_initials = rt.lazy(() => ["M", "E", "J", "W"]);
export function SetsDeMorganVisual_body(self) {
let a = rt.seq.at(SetsDeMorganVisual_leftFields(), self.left); let b = rt.seq.at(SetsDeMorganVisual_rightFields(), self.right);
let isEqual = rt.eq(a, b);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SetsDeMorganVisual_picker(self, rt.text("Bild links", "Left picture"), SetsDeMorganVisual_leftTitles(), rt.binding(self, "left"));
let $__builder1 = SetsDeMorganVisual_picker(self, rt.text("Bild rechts", "Right picture"), SetsDeMorganVisual_rightTitles(), rt.binding(self, "right"));
let $__builder2 = SeqPlot(156, (rt.text("Zwei Venn-Diagramme, sie sind ", "Two Venn diagrams, they are ") + (isEqual ? rt.text("gleich", "equal") : rt.text("verschieden", "different"))), ((context, size) => {
let width = ((size.width - 44) / 2);
let frames = [rt.rect(8, 24, width, (size.height - 34)), rt.rect(((size.width - 8) - width), 24, width, (size.height - 34))];
$L2: for (const $i1 of rt.iter(rt.seq.zip(frames, [a, b]))) {
if (!(true)) continue; let frame = $i1[0]; let fields = $i1[1];
let venn = SetsCircles_init(frame, 37);
SetsCircles_draw(venn, context, fields, rt.alpha(SeqColor_point(), 0.32));
Ctx_seqLabel(context, "K", rt.point((venn.left.x - 22), 13), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, "S", rt.point((venn.right.x + 22), 13), undefined, rt.color.ink, 14, true);
$L3: for (const field of rt.iter(new rt.Range(0, 4, false))) {

let differs = !rt.eq(rt.seq.contains(a, field), rt.seq.contains(b, field));
let spot = SetsCircles_center(venn, field);
if ((field === 3)) {
spot = rt.point((((r) => r.x + r.width)(frame) - 14), (((r) => r.y + r.height)(frame) - 13));
}
if (differs) {
Ctx_seqDot(context, spot, SeqColor_bad(), 11);
}
Ctx_seqLabel(context, rt.seq.at(SetsDeMorganVisual_initials(), field), spot, undefined, (differs ? rt.color.white : rt.color.ink), 14, true);
}
}
Ctx_seqLabel(context, (isEqual ? "=" : "≠"), rt.point((size.width / 2), ((r) => r.y + r.height / 2)(rt.seq.at(frames, 0))), undefined, (isEqual ? SeqColor_good() : SeqColor_bad()), 24, true);
}));
let $__builder3 = SeqStatus((isEqual ? SeqStatus_Mood.good : SeqStatus_Mood.bad), SetsDeMorganVisual_status(self));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", isEqual, ((_u, now) => now));
return $__builder0$2;
}
export function SetsDeMorganVisual_picker(self, title, titles, selection) {
return rt.v.hstack(undefined, 10, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.secondary), 78, undefined, rt.al.leading);
let $__builder1 = SeqChips(titles, selection);
return rt.v.block($__builder0, $__builder1);
}));
}
export function SetsDeMorganVisual_status(self) {
$W2: { const $s1 = [self.left, self.right];
if (rt.eq(0, $s1[0]) && rt.eq(0, $s1[1])) {
return rt.text("Mia und Jonas verraten es: Links zahlen sie nicht, rechts schon. Mia studiert ja nicht, und Jonas ist kein Kind.", "Mia and Jonas give it away: on the left they do not pay, on the right they do. Mia is not a student, and Jonas is not a child.");
break $W2; }
if (rt.eq(0, $s1[0]) && rt.eq(1, $s1[1])) {
return rt.text("Dieselben Leute. Zahlen muss nur Frau Weber, denn nur ihr fehlt beides. Und zu (K ∩ S)ᶜ?", "The same people. Only Ms Weber has to pay, because only she lacks both. And for (K ∩ S)ᶜ?");
break $W2; }
if (rt.eq(1, $s1[0]) && rt.eq(0, $s1[1])) {
return rt.text("Dieselben Leute. Nur Emil ist beides, allen anderen fehlt mindestens eines.", "The same people. Only Emil is both, everyone else lacks at least one.");
break $W2; }
{
return rt.text("Mia und Jonas sind nicht beides, also sind sie links dabei. Rechts müsste ihnen beides fehlen.", "Mia and Jonas are not both, so they are included on the left. On the right they would have to lack both.");
break $W2; }
}
}
export const SetsGridVisual = rt.struct("SetsGridVisual", 'view', [{ n: "a", w: 'State', d: () => 4.0 }, { n: "b", w: 'State', d: () => 2.0 }], { body: (self) => SetsGridVisual_body(self) });
export function SetsGridVisual_body(self) {
let m = Math.trunc(self.a); let n = Math.trunc(self.b);
let isEqual = (((m === n) || (m === 0)) || (n === 0));
let $__builder0$3 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text("Gitter mit A mal B und B mal A", "Grid with A times B and B times A"), ((context, size) => {
let scale = SeqScale(new rt.Range(0.4, 5.6, true), new rt.Range(0.4, 5.6, true), size);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(1, 5, true))], [1, 2, 3, 4, 5], 0);
$L1: for (const x of rt.iter(new rt.Range(1, 5, true))) {

$L2: for (const y of rt.iter(new rt.Range(1, 5, true))) {

let point = SeqScale_point(scale, x, y);
let inAB = ((x <= m) && (y <= n)); let inBA = ((x <= n) && (y <= m));
if (((!inAB) && (!inBA))) {
Ctx_seqDot(context, point, rt.alpha(rt.color.tertiary, 0.4), 2);
}
if (inAB) {
Ctx_seqDot(context, point, (inBA ? SeqColor_good() : SeqColor_point()), 6);
}
if (inBA) {
let ring = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - 11), (point.y - 11), 22, 22));
rt.ctx.stroke(context, ring, (inAB ? SeqColor_good() : SeqColor_bad()), 2.5);
}
}
}
}));
let $__builder1$2 = rt.v.hstack(undefined, 14, (() => {
let $__builder0$2 = SetsGridVisual_legend(self, true, rt.text("nur A × B", "only A × B"), SeqColor_point());
let $__builder1 = SetsGridVisual_legend(self, false, rt.text("nur B × A", "only B × A"), SeqColor_bad());
let $__builder2 = SetsGridVisual_legend(self, true, rt.text("in beiden", "in both"), SeqColor_good());
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Größe von A", "Size of A"), ("A = " + SetsGridVisual_name(self, m)), rt.binding(self, "a"), new rt.Range(0, 5, true));
let $__builder3 = SeqSlider(rt.text("Größe von B", "Size of B"), ("B = " + SetsGridVisual_name(self, n)), rt.binding(self, "b"), new rt.Range(0, 5, true));
let $__builder4 = SeqStatus((isEqual ? SeqStatus_Mood.good : SeqStatus_Mood.bad), SetsGridVisual_status(self, m, n));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "success", isEqual, ((_u, now) => now)), "selection", ((m * 10) + n));
return $__builder0$3;
}
export function SetsGridVisual_name(self, count) {
return ((count === 0) ? "∅" : (("{" + rt.seq.joined(rt.seq.map(new rt.Range(1, count, true), ((value) => rt.int(value))), ", ")) + "}"));
}
export function SetsGridVisual_legend(self, filled, title, color) {
return rt.v.hstack(undefined, 5, (() => {
let $__builder0 = rt.v.frame(rt.v.overlay(rt.v.fill(rt.v.circle(), (filled ? color : rt.color.clear)), rt.v.stroke(rt.v.circle(), color, 2.5)), 11, 11);
let $__builder1 = rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "medium")), rt.color.secondary), 1);
return rt.v.block($__builder0, $__builder1);
}));
}
export function SetsGridVisual_status(self, m, n) {
if (((m === 0) && (n === 0))) {
return rt.text("Beide Mengen sind leer, also gibt es kein einziges Paar.", "Both sets are empty, so there is not a single pair.");
}
if (((m === 0) || (n === 0))) {
let empty = ((m === 0) ? "A" : "B");
return rt.text(("" + empty + (" ist leer. Jedes Paar bräuchte einen Eintrag aus ") + empty + (", also gibt es keines. Beide Produktmengen sind ∅.")), ("" + empty + (" is empty. Every pair would need an entry from ") + empty + (", so there is none. Both products are ∅.")));
}
if ((m === n)) {
return rt.text("Gleich, denn hier ist A = B. Das ist die eine Sorte. Findest du noch eine andere?", "Equal, because here A = B. That is one kind. Can you find another?");
}
let pair = ((m > n) ? ("" + "(" + rt.int(m) + (", 1)")) : ("" + "(1, " + rt.int(n) + (")")));
let entry = ((m > n) ? m : n);
let place = ((m > n) ? rt.text("vorn", "first") : rt.text("hinten", "second"));
let needed = ((m > n) ? "B" : "A");
return rt.text(("" + ("Verschieden, obwohl beide ") + rt.int((m * n)) + (" Paare haben. ") + pair + (" liegt nur in A × B: Für B × A müsste die ") + rt.int(entry) + (" ") + place + (" aus ") + needed + (" kommen.")), ("" + ("Different, although both have ") + rt.int((m * n)) + (" pairs. ") + pair + (" lies only in A × B: for B × A the ") + place + (" entry ") + rt.int(entry) + (" would have to come from ") + needed + "."));
}
export const SetsFamilyVisual = rt.struct("SetsFamilyVisual", 'view', [{ n: "family", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 30.0 }], { body: (self) => SetsFamilyVisual_body(self) });
export const SetsFamilyVisual_rows = rt.lazy(() => 10);
export function SetsFamilyVisual_contains(self, n, k) {
$W2: { const $s1 = self.family;
if (rt.eq(0, $s1)) {
return ((k > 0) && ((k * n) < 100));
break $W2; }
if (rt.eq(1, $s1)) {
return ((k * n) <= 100);
break $W2; }
{
return ((k * n) >= 100);
break $W2; }
}
}
export function SetsFamilyVisual_body(self) {
let k = Math.trunc(self.position);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([(rt.text("Schnitt", "Intersection") + " \\((0, \\frac{1}{n})\\)"), (rt.text("Schnitt", "Intersection") + " \\([0, \\frac{1}{n}]\\)"), (rt.text("Vereinigung", "Union") + " \\([\\frac{1}{n}, 1]\\)")], rt.binding(self, "family"));
let $__builder1 = SeqPlot(236, rt.text("Die ersten zehn Intervalle und die Zahl x", "The first ten intervals and the number x"), ((context, size) => {
let left = 44; let right = (size.width - 16);
function px(value) {
return (left + ((right - left) * value));
}
let rowHeight = ((size.height - 34) / SetsFamilyVisual_rows());
$L1: for (const n of rt.iter(new rt.Range(1, SetsFamilyVisual_rows(), true))) {

let y = (8 + ((n - 0.5) * rowHeight));
let edge = (1 / n);
let start = px(((self.family === 2) ? edge : 0)); let end = px(((self.family === 2) ? 1 : edge));
let color = (SetsFamilyVisual_contains(self, n, k) ? SeqColor_good() : rt.color.tertiary);
Ctx_seqLine(context, rt.point(start, y), rt.point(end, y), rt.alpha(color, (SetsFamilyVisual_contains(self, n, k) ? 1 : 0.6)), 5);
$L2: for (const x of rt.iter((((self.family === 2) && (n === 1)) ? [end] : [start, end]))) {

let dot = rt.paths.ellipse(rt.paths.empty(), rt.rect((x - 5), (y - 5), 10, 10));
rt.ctx.fill(context, dot, ((self.family === 0) ? rt.color.card : color));
rt.ctx.stroke(context, dot, color, 2);
}
if (((n === 1) || ((n % 2) === 0))) {
Ctx_seqLabel(context, ("" + ("n = ") + rt.int(n)), rt.point(5, y), rt.unit.leading, undefined, 10);
}
}
let x$2 = px((k / 100));
Ctx_seqLine(context, rt.point(x$2, 4), rt.point(x$2, (size.height - 24)), rt.color.brandYellow, 4);
Ctx_seqLine(context, rt.point(x$2, 4), rt.point(x$2, (size.height - 24)), rt.alpha(rt.color.navy, 0.5), 1);
$L3: for (const value$2 of rt.iter([0, 0.5, 1])) {

Ctx_seqLabel(context, rt.seqNumber(value$2, 1), rt.point(px(value$2), (size.height - 10)));
}
}));
let $__builder2 = SeqSlider(rt.text("Deine Zahl x", "Your number x"), ("x = " + rt.seqNumber((self.position / 100), 2)), rt.binding(self, "position"), new rt.Range(0, 100, true));
let $__builder3 = SeqStatus(SetsFamilyVisual_verdict(self, k)[0], SetsFamilyVisual_verdict(self, k)[1]);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", k);
return $__builder0$2;
}
export function SetsFamilyVisual_verdict(self, k) {
let x = rt.seqNumber((k / 100), 2);
$W2: { const $s1 = self.family;
if (rt.eq(0, $s1)) {
if ((k === 0)) {
return [SeqStatus_Mood.bad, rt.text("Die 0 liegt in keinem dieser Intervalle, denn die Klammer ist rund. Bleibt überhaupt eine Zahl übrig?", "0 lies in none of these intervals, because the bracket is round. Does any number survive at all?")];
}
let out = Math.trunc(((100 + k) - 1) / k);
return ((out === 1) ? [SeqStatus_Mood.bad, rt.text(("" + ("x = ") + x + (" liegt schon im ersten Intervall nicht.")), ("" + ("x = ") + x + (" is not even in the first interval.")))] : [SeqStatus_Mood.bad, rt.text(("" + ("x = ") + x + (" fliegt bei n = ") + rt.int(out) + (" heraus, denn 1/") + rt.int(out) + (" ist nicht mehr größer als x. Gibt es ein x, das bleibt?")), ("" + ("x = ") + x + (" drops out at n = ") + rt.int(out) + (", because 1/") + rt.int(out) + (" is no longer greater than x. Is there an x that stays?")))]);
break $W2; }
if (rt.eq(1, $s1)) {
if ((k === 0)) {
return [SeqStatus_Mood.good, rt.text("Die 0 liegt in jedem Intervall, denn die eckige Klammer nimmt sie mit. Sie überlebt als einzige.", "0 lies in every interval, because the square bracket includes it. It is the only survivor.")];
}
let out$2 = (Math.trunc(100 / k) + 1);
return [SeqStatus_Mood.bad, rt.text(("" + ("x = ") + x + (" fliegt bei n = ") + rt.int(out$2) + (" heraus, denn 1/") + rt.int(out$2) + (" ist kleiner als x. Gibt es ein x, das bleibt?")), ("" + ("x = ") + x + (" drops out at n = ") + rt.int(out$2) + (", because 1/") + rt.int(out$2) + (" is smaller than x. Is there an x that stays?")))];
break $W2; }
{
if ((k === 0)) {
return [SeqStatus_Mood.bad, rt.text("Die 0 wird nie erreicht, denn 1/n ist für jedes n größer als 0. Sie fehlt in der Vereinigung.", "0 is never reached, because 1/n is greater than 0 for every n. It is missing from the union.")];
}
let first = Math.trunc(((100 + k) - 1) / k);
return [SeqStatus_Mood.good, rt.text(("" + ("x = ") + x + (" ist ab n = ") + rt.int(first) + (" dabei. Eine Menge genügt, also liegt x in der Vereinigung. Welche Zahl wird nie erreicht?")), ("" + ("x = ") + x + (" is included from n = ") + rt.int(first) + (" on. One set is enough, so x lies in the union. Which number is never reached?")))];
break $W2; }
}
}
