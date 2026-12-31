// Erzeugt mit `npm run port-visuals` aus LessonMathLanguageVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const LangAxis = rt.struct("LangAxis", 'plain', [{ n: "range" }, { n: "width" }, { n: "y" }, { n: "inset", d: () => 24 }]);
export function LangAxis_x(self, value) {
let share = ((value - self.range.lowerBound) / (self.range.upperBound - self.range.lowerBound));
return (self.inset + ((self.width - (2 * self.inset)) * share));
}
export function LangAxis_point(self, value) {
return rt.point(LangAxis_x(self, value), self.y);
}
export function LangAxis_draw(self, context, ticks) {
Ctx_seqLine(context, rt.point(8, self.y), rt.point((self.width - 8), self.y), rt.color.tertiary, 1.5);
$L1: for (const tick of rt.iter(ticks)) {

let px = LangAxis_x(self, tick);
Ctx_seqLine(context, rt.point(px, (self.y - 4)), rt.point(px, (self.y + 4)), rt.color.tertiary, 1.5);
Ctx_seqLabel(context, rt.seqNumber(tick, 0), rt.point(px, (self.y + 17)));
}
}
export function langEnd(context, point, closed, color) {
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - 6), (point.y - 6), 12, 12));
rt.ctx.fill(context, circle, (closed ? color : rt.color.card));
rt.ctx.stroke(context, circle, color, 2.5);
}
export const LangAnswer = rt.struct("LangAnswer", 'view', [{ n: "title" }, { n: "look" }, { n: "action" }], { body: (self) => LangAnswer_body(self) });
export const LangAnswer_Look = rt.enum("LangAnswer_Look", [{ n: "open" }, { n: "right" }, { n: "wrong" }]);
export function LangAnswer_body(self) {
let tint = (rt.eq(self.look, LangAnswer_Look.right) ? SeqColor_good() : (rt.eq(self.look, LangAnswer_Look.wrong) ? SeqColor_bad() : rt.color.accent));
let $__builder0$3 = rt.v.button(self.action, (() => {
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.pad(rt.v.hstack(undefined, 10, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.icon((rt.eq(self.look, LangAnswer_Look.right) ? "checkmark.circle.fill" : (rt.eq(self.look, LangAnswer_Look.wrong) ? "xmark.circle.fill" : "circle"))), rt.systemFont(17, "semibold")), tint);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(16, "semibold")), rt.color.ink);
let $__builder2 = rt.v.spacer(0);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "horizontal", 12), undefined, undefined, Infinity, 44), rt.v.fill(rt.v.rounded(13), (rt.eq(self.look, LangAnswer_Look.open) ? rt.color.background : rt.alpha(tint, 0.14))));
return $__builder0$2;
}));
return $__builder0$3;
}
export const LangRow = rt.struct("LangRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => LangRow_body(self) });
export function LangRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(6);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const LangStreetVisual = rt.struct("LangStreetVisual", 'view', [{ n: "clue", w: 'State', d: () => 0 }, { n: "answers", w: 'State', d: () => [(-1), (-1), (-1), (-1)] }], { body: (self) => LangStreetVisual_body(self) });
export const LangStreetVisual_correct = rt.lazy(() => [0, 2, 2, 1]);
export const LangStreetVisual_Known = rt.enum("LangStreetVisual_Known", [{ n: "yes" }, { n: "no" }, { n: "open" }]);
export function LangStreetVisual_body(self) {
let now = Math.min(Math.max(self.clue, 0), 3);
let answer = rt.seq.at(self.answers, now);
let solved = (answer === rt.seq.at(LangStreetVisual_correct(), now));
let count = rt.seq.count(rt.seq.filter(new rt.Range(0, 4, false), (($0) => (rt.seq.at(self.answers, $0) === rt.seq.at(LangStreetVisual_correct(), $0)))));
let rain = ((now === 0) ? LangStreetVisual_Known.yes : ((now === 1) ? LangStreetVisual_Known.no : (((now === 3) && solved) ? LangStreetVisual_Known.no : LangStreetVisual_Known.open)));
let wet = ((now === 2) ? LangStreetVisual_Known.yes : ((now === 3) ? LangStreetVisual_Known.no : (((now === 0) && solved) ? LangStreetVisual_Known.yes : LangStreetVisual_Known.open)));
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Was siehst du?", "What do you see?")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips([rt.text("Es regnet", "It is raining"), rt.text("Es regnet nicht", "It is not raining"), rt.text("Straße nass", "Street wet"), rt.text("Straße trocken", "Street dry")], rt.binding(self, "clue"));
let $__builder2 = SeqPlot(150, LangStreetVisual_scene(rain, wet), ((context, size) => {
LangStreetVisual_drawSky(context, size, rain);
LangStreetVisual_drawStreet(context, size, wet);
}));
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(((now < 2) ? rt.text("Was weißt du sicher über die Straße?", "What do you know for certain about the street?") : rt.text("Was weißt du sicher über den Regen?", "What do you know for certain about the rain?"))), rt.appFont(16, "bold")), rt.color.ink);
let $__builder4 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((option) => {
let $__builder0$2 = LangAnswer(rt.seq.at(LangStreetVisual_options(now), option), ((answer !== option) ? LangAnswer_Look.open : (solved ? LangAnswer_Look.right : LangAnswer_Look.wrong)), (() => self.answers = rt.setAt(self.answers, now, option)));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder5 = SeqStatus(((answer < 0) ? SeqStatus_Mood.neutral : (solved ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), LangStreetVisual_status(self, now, answer, solved, count));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", count, ((old, new$) => (new$ > old)));
return $__builder0$4;
}
export function LangStreetVisual_options(clue) {
return ((clue < 2) ? [rt.text("Sie ist nass", "It is wet"), rt.text("Sie ist trocken", "It is dry"), rt.text("Beides ist möglich", "Both are possible")] : [rt.text("Es regnet", "It is raining"), rt.text("Es regnet nicht", "It is not raining"), rt.text("Beides ist möglich", "Both are possible")]);
}
export function LangStreetVisual_scene(rain, wet) {
let sky = (rt.eq(rain, LangStreetVisual_Known.yes) ? rt.text("Es regnet.", "It is raining.") : (rt.eq(rain, LangStreetVisual_Known.no) ? rt.text("Es regnet nicht.", "It is not raining.") : rt.text("Ob es regnet, ist unbekannt.", "Whether it rains is unknown.")));
let street = (rt.eq(wet, LangStreetVisual_Known.yes) ? rt.text("Die Straße ist nass.", "The street is wet.") : (rt.eq(wet, LangStreetVisual_Known.no) ? rt.text("Die Straße ist trocken.", "The street is dry.") : rt.text("Ob die Straße nass ist, ist unbekannt.", "Whether the street is wet is unknown.")));
return ((sky + " ") + street);
}
export function LangStreetVisual_drawSky(context, size, rain) {
let cx = (size.width / 2);
if (rt.eq(rain, LangStreetVisual_Known.open)) {
Ctx_seqLabel(context, "?", rt.point(cx, 46), undefined, rt.color.secondary, 40, true);
return;
}
if (rt.eq(rain, LangStreetVisual_Known.no)) {
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((cx - 20), 24, 40, 40)), SeqColor_marker());
$L1: for (const k of rt.iter(new rt.Range(0, 8, false))) {

let angle = ((k * Math.PI) / 4);
let from = rt.point((cx + (Math.cos(angle) * 27)), (44 + (Math.sin(angle) * 27)));
let to = rt.point((cx + (Math.cos(angle) * 35)), (44 + (Math.sin(angle) * 35)));
Ctx_seqLine(context, from, to, SeqColor_marker(), 3);
}
return;
}
let cloud = rt.paths.empty();
(cloud = rt.paths.ellipse(cloud, rt.rect((cx - 48), 24, 44, 34)));
(cloud = rt.paths.ellipse(cloud, rt.rect((cx - 26), 10, 52, 48)));
(cloud = rt.paths.ellipse(cloud, rt.rect((cx + 4), 22, 46, 36)));
rt.ctx.fill(context, cloud, rt.color.tertiary);
$L2: for (const k$2 of rt.iter(new rt.Range(0, 7, false))) {

let x = ((cx - 42) + (k$2 * 14));
let y = (((k$2 % 2) === 0) ? 66 : 74);
Ctx_seqLine(context, rt.point(x, y), rt.point((x - 5), (y + 16)), SeqColor_point(), 3);
}
}
export function LangStreetVisual_drawStreet(context, size, wet) {
let band = rt.rect(0, 104, size.width, 46);
let base = (rt.eq(wet, LangStreetVisual_Known.yes) ? rt.alpha(SeqColor_point(), 0.45) : rt.alpha(rt.color.tertiary, (rt.eq(wet, LangStreetVisual_Known.no) ? 0.55 : 0.2)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), band), base);
if (rt.eq(wet, LangStreetVisual_Known.open)) {
Ctx_seqLabel(context, "?", rt.point((size.width / 2), 127), undefined, rt.color.secondary, 28, true);
return;
}
$L1: for (const k of rt.iter(new rt.Range(0, 6, false))) {

let x = (18 + ((k * (size.width - 36)) / 5.4));
Ctx_seqLine(context, rt.point(x, 127), rt.point((x + 24), 127), rt.color.card, 3);
}
if (rt.eq(wet, LangStreetVisual_Known.yes)) {
$L3: for (const $i2 of rt.iter([[0.12, 134.0, 46.0], [0.44, 109.0, 40.0], [0.72, 133.0, 52.0]])) {
if (!(true)) continue; let x$2 = $i2[0]; let y = $i2[1]; let w = $i2[2];
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((size.width * x$2), y, w, 11)), SeqColor_point());
}
}
}
export function LangStreetVisual_status(self, clue, answer, solved, count) {
if ((answer < 0)) {
return rt.text("Nimm nur den Satz beim Wort: „Wenn es regnet, ist die Straße nass.“", "Take only the sentence at its word: “If it rains, the street is wet.”");
}
if (solved) {
let text;
$W2: { const $s1 = clue;
if (rt.eq(0, $s1)) {
text = rt.text("Richtig. Genau das sagt der Satz.", "Correct. That is exactly what the sentence says.");
break $W2; }
if (rt.eq(1, $s1)) {
text = rt.text("Richtig. Über Wetter ohne Regen sagt der Satz nichts. Vielleicht war gerade die Straßenreinigung da.", "Correct. The sentence says nothing about weather without rain. Perhaps the street has just been cleaned.");
break $W2; }
if (rt.eq(2, $s1)) {
text = rt.text("Richtig. Auch die Straßenreinigung macht eine Straße nass. Der Satz verrät den Grund nicht.", "Correct. Street cleaning makes a street wet too. The sentence does not reveal the reason.");
break $W2; }
{
text = rt.text("Richtig. Würde es regnen, dann wäre sie nass. Sie ist aber trocken.", "Correct. If it were raining, it would be wet. But it is dry.");
break $W2; }
}
return ((count === 4) ? (text + rt.text(" Alle vier sind gelöst, und nur zweimal wusstest du etwas sicher.", " All four are solved, and only twice did you know something for certain.")) : text);
}
$W4: { const $s3 = clue;
if (rt.eq(0, $s3)) {
return rt.text("Lies den Satz noch einmal. Er beginnt mit „Wenn es regnet“, und es regnet.", "Read the sentence again. It starts with “If it rains”, and it is raining.");
break $W4; }
if (rt.eq(1, $s3)) {
return rt.text("Das steht nicht im Satz. Er sagt nur etwas für den Fall, dass es regnet.", "The sentence does not say that. It only speaks about the case that it rains.");
break $W4; }
if (rt.eq(2, $s3)) {
return ((answer === 0) ? rt.text("So hört man den Satz oft. Kann aber auch anders Wasser auf die Straße kommen?", "People often hear it that way. But can water get onto the street in another way?") : rt.text("Das kann sein, ist aber nicht sicher. Auch Regen macht die Straße nass.", "That may be, but it is not certain. Rain makes the street wet too."));
break $W4; }
{
return rt.text("Stell dir vor, es würde gerade regnen. Wie sähe die Straße dann aus?", "Imagine it were raining right now. What would the street look like?");
break $W4; }
}
}
export const LangRegionsVisual = rt.struct("LangRegionsVisual", 'view', [{ n: "sentence", w: 'State', d: () => 0 }, { n: "place", w: 'State', d: () => (-1) }, { n: "tested", w: 'State', d: () => rt.set([]) }], { body: (self) => LangRegionsVisual_body(self) });
export const LangRegionsVisual_inside = rt.lazy(() => [[true, true], [false, true], [false, false]]);
export function LangRegionsVisual_names() {
return [rt.text("Dom", "Cathedral"), "Berlin", "Paris"];
}
export function LangRegionsVisual_parts(sentence, place) {
let spot = rt.seq.at(LangRegionsVisual_inside(), place);
$W2: { const $s1 = sentence;
if (rt.eq(0, $s1)) {
return [spot[0], spot[1]];
break $W2; }
if (rt.eq(1, $s1)) {
return [spot[1], spot[0]];
break $W2; }
{
return [(!spot[1]), (!spot[0])];
break $W2; }
}
}
export function LangRegionsVisual_body(self) {
let current = Math.min(Math.max(self.sentence, 0), 2);
let spot = self.place;
let seen = self.tested;
let value = ((spot >= 0) ? LangRegionsVisual_parts(current, spot) : [false, false]);
let broken = (((spot >= 0) && value[0]) && (!value[1]));
let finished = (rt.seq.count(seen) === 3);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Satz", "Sentence"), rt.text("Umkehrung", "Converse"), rt.text("Kontraposition", "Contrapositive")], ({ get: (() => self.sentence), set: (($0) => {
self.sentence = $0;
self.place = (-1);
self.tested = rt.set([]);
}) }));
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(LangRegionsVisual_wording(current)), rt.appFont(17, "bold")), rt.color.ink), false, true);
let $__builder2 = SeqPlot(186, rt.text("Köln liegt als kleine Fläche ganz in Deutschland. Berlin liegt in Deutschland, aber nicht in Köln. Paris liegt außerhalb.", "Cologne is a small region entirely inside Germany. Berlin is in Germany but not in Cologne. Paris is outside."), ((context, size) => {
let outer = rt.rect(84, 12, (size.width - 98), 162);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), outer, 26), rt.alpha(SeqColor_point(), 0.16));
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), outer, 26), SeqColor_point(), 2);
Ctx_seqLabel(context, rt.text("Deutschland", "Germany"), rt.point((((r) => r.x + r.width)(outer) - 16), 30), rt.unit.trailing, SeqColor_point(), 14, true);
let inner = rt.rect(102, 60, 94, 94);
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), inner), rt.alpha(SeqColor_point(), 0.32));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), inner), SeqColor_point(), 2);
Ctx_seqLabel(context, rt.text("Köln", "Cologne"), rt.point(((r) => r.x + r.width / 2)(inner), 80), undefined, rt.color.ink, 14, true);
let pins = [rt.point(((r) => r.x + r.width / 2)(inner), 106), rt.point((size.width - 62), 92), rt.point(42, 112)];
$L1: for (const k of rt.iter(new rt.Range(0, 3, false))) {

let color = rt.color.secondary;
if (rt.seq.contains(seen, k)) {
let test = LangRegionsVisual_parts(current, k);
color = ((test[0] && (!test[1])) ? SeqColor_bad() : SeqColor_good());
}
Ctx_seqDot(context, rt.seq.at(pins, k), color, 6, (k === spot));
Ctx_seqLabel(context, rt.seq.at(LangRegionsVisual_names(), k), rt.point(rt.seq.at(pins, k).x, (rt.seq.at(pins, k).y + 20)), undefined, rt.color.ink, 13, (k === spot));
}
}));
let $__builder3 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 3, false), (($k2) => $k2), ((k$2) => {
let $__builder0$2 = SeqButton(rt.seq.at(LangRegionsVisual_names(), k$2), undefined, undefined, (() => {
self.place = k$2;
(($t3) => (self.tested = $t3[0], $t3[1]))(rt.sets.insert(self.tested, k$2));
}));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder4 = SeqStatus(((spot < 0) ? SeqStatus_Mood.neutral : (broken ? SeqStatus_Mood.bad : ((finished && (current !== 1)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral))), LangRegionsVisual_status(self, current, spot, value, finished));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.place);
return $__builder0$4;
}
export function LangRegionsVisual_wording(sentence) {
$W2: { const $s1 = sentence;
if (rt.eq(0, $s1)) {
return rt.text("Wenn du in Köln bist, dann bist du in Deutschland.", "If you are in Cologne, then you are in Germany.");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Wenn du in Deutschland bist, dann bist du in Köln.", "If you are in Germany, then you are in Cologne.");
break $W2; }
{
return rt.text("Wenn du nicht in Deutschland bist, dann bist du nicht in Köln.", "If you are not in Germany, then you are not in Cologne.");
break $W2; }
}
}
export function LangRegionsVisual_status(self, sentence, place, value, finished) {
if ((place < 0)) {
return rt.text("Tippe die Orte an. Findest du einen, der den Satz bricht?", "Tap the places. Can you find one that breaks the sentence?");
}
if ((value[0] && (!value[1]))) {
return rt.text("Hier stimmt die Voraussetzung, aber die Behauptung nicht. Dieser Ort bricht den Satz.", "Here the condition holds but the claim does not. This place breaks the sentence.");
}
if ((finished && (sentence !== 1))) {
return rt.text("Alle drei Orte sind geprüft, keiner bricht den Satz.", "All three places are checked, none breaks the sentence.");
}
return (value[0] ? rt.text("Hier stimmt beides. Der Satz hält.", "Both parts hold here. The sentence survives.") : rt.text("Hier stimmt die Voraussetzung nicht. Dann sagt der Satz nichts und ist nicht gebrochen.", "The condition does not hold here. Then the sentence says nothing and is not broken."));
}
export const LangHuntVisual = rt.struct("LangHuntVisual", 'view', [{ n: "claim", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 1.0 }], { body: (self) => LangHuntVisual_body(self) });
export const LangHuntVisual_ranges = rt.lazy(() => [new rt.Range(1, 10, true), new rt.Range((-3), 3, true), new rt.Range((-3), 3, true)]);
export const LangHuntVisual_steps = rt.lazy(() => [1.0, 0.5, 0.5]);
export function LangHuntVisual_holds(claim, x) {
$W2: { const $s1 = claim;
if (rt.eq(0, $s1)) {
return !rt.eq(x, 6);
break $W2; }
if (rt.eq(1, $s1)) {
return ((x * x) >= x);
break $W2; }
{
return (((x * x) + 1) >= (2 * x));
break $W2; }
}
}
export function LangHuntVisual_body(self) {
let index = Math.min(Math.max(self.claim, 0), 2);
let range = rt.seq.at(LangHuntVisual_ranges(), index);
let step = rt.seq.at(LangHuntVisual_steps(), index);
let x = Math.min(Math.max(self.position, range.lowerBound), range.upperBound);
let ok = LangHuntVisual_holds(index, x);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([("" + ("\\(6n-1\\) ") + rt.text("ist prim", "is prime")), "\\(x^2 \\ge x\\)", "\\(x^2 + 1 \\ge 2x\\)"], ({ get: (() => self.claim), set: (($0) => {
self.claim = $0;
self.position = rt.seq.at(LangHuntVisual_ranges(), Math.min(Math.max($0, 0), 2)).lowerBound;
}) }));
let $__builder1 = SeqPlot(96, rt.text(("" + ("Geprüfte Zahlen bis ") + rt.seqNumber(x, 1) + (". Grün: Die Behauptung stimmt. Orange: Sie stimmt nicht.")), ("" + ("Checked numbers up to ") + rt.seqNumber(x, 1) + (". Green: the claim holds. Orange: it fails."))), ((context, size) => {
let axis = LangAxis(range, size.width, 58);
LangAxis_draw(axis, context, [...rt.iter(rt.seq.stride(range.lowerBound, range.upperBound, 1, true))]);
$L1: for (const value of rt.iter(rt.seq.stride(range.lowerBound, (x + 1e-9), step, true))) {

let good = LangHuntVisual_holds(index, value);
Ctx_seqDot(context, LangAxis_point(axis, value), (good ? SeqColor_good() : SeqColor_bad()), (good ? 5 : 7));
}
Ctx_seqLine(context, rt.point(LangAxis_x(axis, x), 24), rt.point(LangAxis_x(axis, x), 46), SeqColor_marker(), 4);
}));
let $__builder2 = LangRow(rt.text("Probe", "Check"), LangHuntVisual_check(self, index, x, ok), (ok ? SeqColor_good() : SeqColor_bad()));
let $__builder3 = SeqSlider(((index === 0) ? rt.text("Zahl n", "Number n") : rt.text("Zahl x", "Number x")), (((index === 0) ? "n = " : "x = ") + rt.seqNumber(x, 1)), rt.binding(self, "position"), range, step);
let $__builder4 = SeqStatus((ok ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad), LangHuntVisual_status(self, index, x, ok));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "warning", ok, ((_u, now) => (!now)));
return $__builder0$2;
}
export function LangHuntVisual_check(self, claim, x, ok) {
$W2: { const $s1 = claim;
if (rt.eq(0, $s1)) {
let value = rt.seqNumber(((6 * x) - 1), 0);
return (ok ? (value + rt.text(" ist prim", " is prime")) : (value + " = 5 · 7"));
break $W2; }
if (rt.eq(1, $s1)) {
return ((rt.seqNumber((x * x), 2) + (ok ? " ≥ " : " < ")) + rt.seqNumber(x, 1));
break $W2; }
{
return ((rt.seqNumber(((x * x) + 1), 2) + " ≥ ") + rt.seqNumber((2 * x), 1));
break $W2; }
}
}
export function LangHuntVisual_status(self, claim, x, ok) {
if ((!ok)) {
return rt.text("Ein Gegenbeispiel. Damit ist die Behauptung „für alle“ falsch, auch wenn sie bei vielen anderen Zahlen stimmt.", "A counterexample. So the claim “for all” is false, even if it holds for many other numbers.");
}
if ((claim === 0)) {
return ((x > 6) ? rt.text("Jetzt stimmt es wieder. Das rettet die Behauptung nicht mehr.", "Now it holds again. That no longer saves the claim.") : ((x === 5) ? rt.text("Fünf Treffer in Folge. Würdest du jetzt darauf wetten?", "Five hits in a row. Would you bet on it now?") : rt.text("Bis hier stimmt es. Prüfe weiter.", "It holds up to here. Keep checking.")));
}
if ((claim === 1)) {
return ((x > 0.5) ? rt.text("Hier stimmt es wieder. Die Behauptung bleibt trotzdem falsch.", "It holds again here. The claim remains false.") : rt.text("Bis hier stimmt es. Prüfe auch die Zahlen zwischen den ganzen Zahlen.", "It holds up to here. Also check the numbers between the integers."));
}
return ((x >= 3) ? rt.text("Kein Gegenbeispiel gefunden. Gibt es keines, oder hast du es nur verpasst?", "No counterexample found. Is there none, or did you just miss it?") : ((x === 1) ? rt.text("Hier sind beide Seiten gleich, und „größer oder gleich“ stimmt noch.", "Here both sides are equal, and “greater than or equal” still holds.") : rt.text("Bis hier stimmt es. Prüfe weiter.", "It holds up to here. Keep checking.")));
}
export const LangTimesVisual = rt.struct("LangTimesVisual", 'view', [{ n: "operation", w: 'State', d: () => 0 }, { n: "start", w: 'State', d: () => 16.0 }], { body: (self) => LangTimesVisual_body(self) });
export const LangTimesVisual_Piece = rt.struct("LangTimesVisual_Piece", 'plain', [{ n: "from" }, { n: "to" }, { n: "openLeft", d: () => false }, { n: "openRight", d: () => false }]);
export function LangTimesVisual_Piece_text(self) {
return ((self.from === self.to) ? ("" + ("{") + rt.seqNumber(self.from, 0) + ("}")) : (((((self.openLeft ? "(" : "[") + rt.seqNumber(self.from, 0)) + ", ") + rt.seqNumber(self.to, 0)) + (self.openRight ? ")" : "]")));
}
export function LangTimesVisual_result(operation, b) {
$W2: { const $s1 = operation;
if (rt.eq(0, $s1)) {
let from = Math.max(14, b); let to = Math.min(18, (b + 4));
return ((from <= to) ? [LangTimesVisual_Piece(from, to)] : []);
break $W2; }
if (rt.eq(1, $s1)) {
return ((b <= 18) ? [LangTimesVisual_Piece(Math.min(14, b), Math.max(18, (b + 4)))] : [LangTimesVisual_Piece(14, 18), LangTimesVisual_Piece(b, (b + 4))]);
break $W2; }
{
if ((b === 14)) {
return [];
}
if ((b < 14)) {
return [LangTimesVisual_Piece((b + 4), 18, true)];
}
return ((b <= 18) ? [LangTimesVisual_Piece(14, b, undefined, true)] : [LangTimesVisual_Piece(14, 18)]);
break $W2; }
}
}
export function LangTimesVisual_body(self) {
let op = Math.min(Math.max(self.operation, 0), 2);
let b = self.start;
let pieces = LangTimesVisual_result(op, b);
let symbol = rt.seq.at(["A ∩ B", "A ∪ B", "A ∖ B"], op);
let text = (rt.seq.isEmpty(pieces) ? "∅" : rt.seq.joined(rt.seq.map(pieces, (() => { let $kp$ = (($k1) => LangTimesVisual_Piece_text($k1)); return (($0) => rt.kp($kp$, $0)); })()), " ∪ "));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(A \\cap B\\)", "\\(A \\cup B\\)", "\\(A \\setminus B\\)"], rt.binding(self, "operation"));
let $__builder1 = SeqPlot(196, rt.text(("" + ("A geht von 14 bis 18 Uhr, B von ") + rt.seqNumber(b, 0) + (" bis ") + rt.seqNumber((b + 4), 0) + (" Uhr. ") + symbol + (" ist ") + text + "."), ("" + ("A runs from 14 to 18, B from ") + rt.seqNumber(b, 0) + (" to ") + rt.seqNumber((b + 4), 0) + (". ") + symbol + (" is ") + text + ".")), ((context, size) => {
let axis = LangAxis(new rt.Range(11, 23, true), size.width, 168, 18);
LangAxis_draw(axis, context, [12, 14, 16, 18, 20, 22]);
function bar(piece, y, color) {
let from = rt.point(LangAxis_x(axis, piece.from), y); let to = rt.point(LangAxis_x(axis, piece.to), y);
if ((piece.from < piece.to)) {
Ctx_seqLine(context, from, to, color, 7);
}
langEnd(context, from, (!piece.openLeft), color);
if ((piece.from < piece.to)) {
langEnd(context, to, (!piece.openRight), color);
}
}
Ctx_seqLabel(context, rt.text("A: du", "A: you"), rt.point(12, 14), rt.unit.leading, SeqColor_point(), 13, true);
bar(LangTimesVisual_Piece(14, 18), 34, SeqColor_point());
Ctx_seqLabel(context, rt.text("B: Mia", "B: Mia"), rt.point(12, 62), rt.unit.leading, rt.color.ink, 13, true);
bar(LangTimesVisual_Piece(b, (b + 4)), 82, SeqColor_marker());
Ctx_seqLabel(context, symbol, rt.point(12, 110), rt.unit.leading, SeqColor_good(), 14, true);
$L2: for (const piece$2 of rt.iter(pieces)) {

bar(piece$2, 132, SeqColor_good());
}
}));
let $__builder2 = LangRow(symbol, text, SeqColor_good());
let $__builder3 = SeqSlider(rt.text("Mia hat Zeit ab", "Mia is free from"), rt.text(("" + rt.seqNumber(b, 0) + (" Uhr")), ("" + rt.seqNumber(b, 0) + (":00"))), rt.binding(self, "start"), new rt.Range(12, 19, true));
let $__builder4 = SeqStatus((rt.seq.isEmpty(pieces) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), LangTimesVisual_status(self, op, b));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.start);
return $__builder0$2;
}
export function LangTimesVisual_status(self, operation, b) {
$W2: { const $s1 = operation;
if (rt.eq(0, $s1)) {
if ((b > 18)) {
return rt.text("Kein Zeitpunkt liegt in beiden. Der Schnitt ist leer.", "No moment lies in both. The intersection is empty.");
}
if ((b === 18)) {
return rt.text("Nur ein einziger Zeitpunkt liegt in beiden: 18 Uhr.", "Only a single moment lies in both: 6 pm.");
}
return rt.text("In dieser Zeit könnt ihr beide. Schiebe Mias Zeit nach hinten, bis nichts mehr übrig ist.", "During this time you are both free. Move Mia's time later until nothing is left.");
break $W2; }
if (rt.eq(1, $s1)) {
return ((b > 18) ? rt.text("Jetzt gibt es eine Lücke. Die Vereinigung besteht aus zwei Stücken.", "Now there is a gap. The union consists of two pieces.") : rt.text("In dieser Zeit kann mindestens eine Person von euch beiden. Wann entsteht eine Lücke?", "During this time at least one of you is free. When does a gap appear?"));
break $W2; }
{
if ((b === 14)) {
return rt.text("Mia deckt deine ganze Zeit ab. Es bleibt nichts übrig.", "Mia covers your whole time. Nothing is left.");
}
if ((b > 18)) {
return rt.text("Mia nimmt dir nichts weg. Es bleibt ganz A.", "Mia takes nothing away. All of A remains.");
}
return rt.text("Hier hast nur du Zeit. Der Kreis ist leer, weil Mia genau in diesem Moment schon oder noch kann.", "Here only you are free. The circle is empty because Mia is free at exactly that moment.");
break $W2; }
}
}
export const LangCalendarVisual = rt.struct("LangCalendarVisual", 'view', [{ n: "position", w: 'State', d: () => 0.0 }, { n: "mode", w: 'State', d: () => 0 }], { body: (self) => LangCalendarVisual_body(self) });
export const LangCalendarVisual_centers = rt.lazy(() => [9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 23]);
export const LangCalendarVisual_offsets = rt.lazy(() => [(-8), (-7), (-6), (-1), 0, 1, 6, 7, 8]);
export function LangCalendarVisual_body(self) {
let slot = Math.min(Math.max(Math.trunc(self.position), 0), (rt.seq.count(LangCalendarVisual_centers()) - 1));
let m = rt.seq.at(LangCalendarVisual_centers(), slot);
let shift = (self.mode === 1);
let sum = rt.seq.reduce(LangCalendarVisual_offsets(), 0, (($0, $1) => (($0 + m) + $1)));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Zahlen", "Numbers"), rt.text("Abstand zur Mitte", "Distance to centre")], rt.binding(self, "mode"));
let $__builder1 = SeqPlot(212, rt.text(("" + ("Kalenderblatt, markiert sind neun Zahlen mit der Mitte ") + rt.int(m) + "."), ("" + ("Calendar page, nine numbers marked with centre ") + rt.int(m) + ".")), ((context, size) => {
let cell = rt.size(((size.width - 12) / 7), 35);
let names = [rt.text("Mo", "Mo"), rt.text("Di", "Tu"), rt.text("Mi", "We"), rt.text("Do", "Th"), rt.text("Fr", "Fr"), rt.text("Sa", "Sa"), rt.text("So", "Su")];
$L1: for (const k of rt.iter(new rt.Range(0, 7, false))) {

Ctx_seqLabel(context, rt.seq.at(names, k), rt.point((6 + ((k + 0.5) * cell.width)), 14), undefined, undefined, 12, true);
}
$L2: for (const day of rt.iter(new rt.Range(1, 31, true))) {

let column = ((day - 1) % 7); let row = Math.trunc((day - 1) / 7);
let box = rt.rect((6 + (column * cell.width)), (28 + (row * cell.height)), cell.width, cell.height);
let offset = (day - m);
let marked = rt.seq.contains(LangCalendarVisual_offsets(), offset);
if (marked) {
let color = ((offset === 0) ? SeqColor_marker() : rt.alpha(SeqColor_point(), 0.22));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rects.inset(box, 2, 2), 8), color);
}
let text = ("" + rt.int(day));
if (((shift && marked) && (offset !== 0))) {
text = ((offset > 0) ? ("" + ("+") + rt.int(offset)) : ("" + ("−") + rt.int((-offset))));
}
if ((shift && (offset === 0))) {
text = "m";
}
Ctx_seqLabel(context, text, rt.point(((r) => r.x + r.width / 2)(box), ((r) => r.y + r.height / 2)(box)), undefined, ((offset === 0) ? rt.color.navy : (marked ? rt.color.ink : rt.color.tertiary)), 15, marked);
}
}));
let $__builder2 = LangRow(rt.text("Summe der neun Zahlen", "Sum of the nine numbers"), ("" + rt.int(sum)));
let $__builder3 = SeqSlider(rt.text("Zahl in der Mitte", "Number in the centre"), ("" + ("m = ") + rt.int(m)), rt.binding(self, "position"), new rt.Range(0, 10, true));
let $__builder4 = SeqStatus((shift ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (shift ? rt.text(("" + ("−8 und +8 heben sich auf, ebenso −7 und +7, −6 und +6, −1 und +1. Übrig bleibt neunmal die Mitte: 9 · ") + rt.int(m) + (" = ") + rt.int(sum) + "."), ("" + ("−8 and +8 cancel, so do −7 and +7, −6 and +6, −1 and +1. What remains is nine times the centre: 9 · ") + rt.int(m) + (" = ") + rt.int(sum) + ".")) : rt.text(("" + ("Die Summe ist ") + rt.int(sum) + (", in der Mitte steht die ") + rt.int(m) + (". Wie oft passt die ") + rt.int(m) + (" in die ") + rt.int(sum) + ("?")), ("" + ("The sum is ") + rt.int(sum) + (", the centre is ") + rt.int(m) + (". How many times does ") + rt.int(m) + (" fit into ") + rt.int(sum) + ("?")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.position);
return $__builder0$2;
}
export const LangChocolateVisual = rt.struct("LangChocolateVisual", 'view', [{ n: "pieces", w: 'State', d: () => [LangChocolateVisual_Piece(0, 0, 4, 3)] }, { n: "fresh", w: 'State', d: () => [] }], { body: (self) => LangChocolateVisual_body(self) });
export const LangChocolateVisual_Piece = rt.struct("LangChocolateVisual_Piece", 'plain', [{ n: "x" }, { n: "y" }, { n: "w" }, { n: "h" }]);
export function LangChocolateVisual_next(pieces, vertical) {
return rt.seq.maxBy(rt.seq.filter(rt.seq.indices(pieces), (($0) => (vertical ? (rt.seq.at(pieces, $0).w > 1) : (rt.seq.at(pieces, $0).h > 1)))), (($0$2, $1) => ((rt.seq.at(pieces, $0$2).w * rt.seq.at(pieces, $0$2).h) < (rt.seq.at(pieces, $1).w * rt.seq.at(pieces, $1).h))));
}
export function LangChocolateVisual_split(self, vertical) {
let $c1, index; if (!(($c1 = LangChocolateVisual_next(self.pieces, vertical), true) && $c1 != null && (index = $c1, true))) {
return;
}
let p = rt.seq.at(self.pieces, index);
let cut = Math.trunc((vertical ? p.w : p.h) / 2);
let first = (vertical ? LangChocolateVisual_Piece(p.x, p.y, cut, p.h) : LangChocolateVisual_Piece(p.x, p.y, p.w, cut));
let second = (vertical ? LangChocolateVisual_Piece((p.x + cut), p.y, (p.w - cut), p.h) : LangChocolateVisual_Piece(p.x, (p.y + cut), p.w, (p.h - cut)));
(($t2) => (self.pieces = $t2[0], $t2[1]))(rt.seq.removeAt(self.pieces, index));
(self.pieces = rt.seq.concat(self.pieces, [first, second]));
self.fresh = [first, second];
}
export function LangChocolateVisual_body(self) {
let all = self.pieces; let last = self.fresh;
let breaks = (rt.seq.count(all) - 1);
let done = (rt.seq.count(all) === 12);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(178, rt.text(("" + ("Tafel Schokolade, in ") + rt.int(rt.seq.count(all)) + (" Teile gebrochen")), ("" + ("Chocolate bar broken into ") + rt.int(rt.seq.count(all)) + (" parts"))), ((context, size) => {
let side = 50;
let left = ((size.width - (4 * side)) / 2); let top = ((size.height - (3 * side)) / 2);
$L1: for (const p of rt.iter(all)) {

let box = rt.rects.inset(rt.rect((left + (p.x * side)), (top + (p.y * side)), (p.w * side), (p.h * side)), 3.5, 3.5);
let isNew = rt.seq.contains(last, p);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), box, 7), (isNew ? SeqColor_marker() : SeqColor_point()));
let groove = (isNew ? rt.alpha(rt.color.navy, 0.35) : rt.alpha(rt.color.white, 0.45));
$L2: for (const k of rt.iter(new rt.Range(0, p.w, false))) {
 if (!((k > 0))) continue;
let x = (left + ((p.x + k) * side));
Ctx_seqLine(context, rt.point(x, (box.y + 5)), rt.point(x, (((r) => r.y + r.height)(box) - 5)), groove, 1.5);
}
$L3: for (const k$2 of rt.iter(new rt.Range(0, p.h, false))) {
 if (!((k$2 > 0))) continue;
let y = (top + ((p.y + k$2) * side));
Ctx_seqLine(context, rt.point((box.x + 5), y), rt.point((((r) => r.x + r.width)(box) - 5), y), groove, 1.5);
}
}
}));
let $__builder1 = LangRow(rt.text("Brüche", "Breaks"), ("" + rt.int(breaks)));
let $__builder2 = LangRow(rt.text("Teile", "Parts"), ("" + rt.int(rt.seq.count(all))));
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("senkrecht", "vertical"), "square.split.2x1", !rt.eq(LangChocolateVisual_next(all, true), null), (() => LangChocolateVisual_split(self, true)));
let $__builder1$2 = SeqButton(rt.text("waagerecht", "horizontal"), "square.split.1x2", !rt.eq(LangChocolateVisual_next(all, false), null), (() => LangChocolateVisual_split(self, false)));
let $__builder2$2 = null;
if ((breaks > 0)) {
let $__builder3 = SeqResetButton((() => {
self.pieces = [LangChocolateVisual_Piece(0, 0, 4, 3)];
self.fresh = [];
}));
let $__builder4 = $__builder3;
$__builder2$2 = rt.v.maybe($__builder4);
} else {
$__builder2$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder4$2 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((breaks === 0) ? rt.text("Eine Tafel, noch kein Bruch. Schätze: Wie oft musst du brechen, bis alle 12 Stücke einzeln liegen?", "One bar, no break yet. Guess: how many breaks until all 12 squares lie apart?") : (done ? rt.text("11 Brüche, 12 Stücke. Fang noch einmal an und brich in anderer Reihenfolge. Geht es mit weniger?", "11 breaks, 12 squares. Start again and break in a different order. Can you do it with fewer?") : rt.text("Gelb sind die beiden Teile vom letzten Bruch. Aus einem Teil wurden zwei.", "Yellow shows the two parts from the last break. One part became two."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4$2);
})), "medium", breaks);
return $__builder0$3;
}
export const LangLargestVisual = rt.struct("LangLargestVisual", 'view', [{ n: "pick", w: 'State', d: () => 1.0 }, { n: "jumps", w: 'State', d: () => 0 }], { body: (self) => LangLargestVisual_body(self) });
export const LangLargestVisual_maxJumps = rt.lazy(() => 8);
export function LangLargestVisual_body(self) {
let count = Math.min(Math.max(self.jumps, 0), LangLargestVisual_maxJumps());
let gap = ((2 - self.pick) / Math.pow(2, count));
let g = (2 - gap);
let m = (2 - (gap / 2));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(176, rt.text(("" + ("Deine Zahl g ist ") + rt.seqNumber(g, 5) + (". Die Mitte zwischen g und 2 ist ") + rt.seqNumber(m, 5) + "."), ("" + ("Your number g is ") + rt.seqNumber(g, 5) + (". The midpoint between g and 2 is ") + rt.seqNumber(m, 5) + ".")), ((context, size) => {
let axis = LangAxis(new rt.Range((-1), 2, true), size.width, 36);
LangAxis_draw(axis, context, [(-1), 0, 1, 2]);
Ctx_seqLine(context, LangAxis_point(axis, (-1)), LangAxis_point(axis, 2), SeqColor_point(), 5);
langEnd(context, LangAxis_point(axis, (-1)), true, SeqColor_point());
langEnd(context, LangAxis_point(axis, 2), false, SeqColor_point());
Ctx_seqLine(context, rt.point(LangAxis_x(axis, g), 14), rt.point(LangAxis_x(axis, g), 42), SeqColor_marker(), 5);
let lens = rt.rect(14, 78, (size.width - 28), 84);
Ctx_seqLine(context, rt.point(LangAxis_x(axis, g), 62), rt.point((lens.x + 10), lens.y), rt.color.tertiary, 1, true);
Ctx_seqLine(context, rt.point(LangAxis_x(axis, 2), 62), rt.point((((r) => r.x + r.width)(lens) - 10), lens.y), rt.color.tertiary, 1, true);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), lens, 14), rt.color.card);
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), lens, 14), rt.color.border, 1.5);
let y = 126;
let start = rt.point((lens.x + 32), y); let end = rt.point((((r) => r.x + r.width)(lens) - 32), y);
let middle = rt.point(((start.x + end.x) / 2), y);
Ctx_seqLine(context, start, end, SeqColor_point(), 5);
langEnd(context, end, false, SeqColor_point());
Ctx_seqDot(context, start, SeqColor_marker(), 8);
Ctx_seqDot(context, middle, SeqColor_good(), 7);
Ctx_seqLabel(context, "g", rt.point(start.x, (y - 21)), undefined, rt.color.ink, 15, true);
Ctx_seqLabel(context, "m", rt.point(middle.x, (y - 21)), undefined, SeqColor_good(), 15, true);
Ctx_seqLabel(context, "2", rt.point(end.x, (y - 21)), undefined, rt.color.ink, 15, true);
Ctx_seqLabel(context, rt.text("Lupe", "Magnifier"), rt.point((lens.x + 12), (((r) => r.y + r.height)(lens) - 12)), rt.unit.leading);
}));
let $__builder1 = LangRow(rt.text("Deine Zahl g", "Your number g"), rt.seqNumber(g, 6));
let $__builder2 = LangRow(rt.text("Mitte m zwischen g und 2", "Midpoint m of g and 2"), rt.seqNumber(m, 6), SeqColor_good());
let $__builder3 = SeqSlider(rt.text("g wählen", "Choose g"), rt.seqNumber(self.pick, 1), ({ get: (() => self.pick), set: (($0) => {
self.pick = $0;
self.jumps = 0;
}) }), new rt.Range((-1), 1.9, true), 0.1);
let $__builder4 = SeqButton(rt.text("m als neues g nehmen", "Take m as the new g"), "arrow.right", (count < LangLargestVisual_maxJumps()), (() => self.jumps = Math.min((self.jumps + 1), LangLargestVisual_maxJumps())));
let $__builder5 = SeqStatus(((count >= 3) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((count === 0) ? rt.text("m liegt auch im Intervall und ist größer als dein g. Verbessere deine Wahl.", "m is also in the interval and larger than your g. Improve your choice.") : ((count < 3) ? rt.text("Wieder liegt eine Mitte zwischen g und 2. Noch einmal?", "Again there is a midpoint between g and 2. Once more?") : rt.text("Unter der Lupe sieht es jedes Mal gleich aus. Eine Mitte ist immer da, und sie ist immer größer als g.", "Under the magnifier it looks the same every time. There is always a midpoint, and it is always larger than g."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "light", self.jumps);
return $__builder0$2;
}
export const LangPageVisual = rt.struct("LangPageVisual", 'view', [{ n: "done", w: 'State', d: () => 0 }, { n: "wrong", w: 'State', d: () => false }], { body: (self) => LangPageVisual_body(self) });
export const LangPageVisual_Line = rt.struct("LangPageVisual_Line", 'plain', [{ n: "text" }, { n: "reason" }, { n: "hint" }, { n: "note" }]);
export function LangPageVisual_reasons() {
return [rt.text("Annahme", "Assumption"), rt.text("Definition", "Definition"), rt.text("Eigene Wahl", "Own choice"), rt.text("Rechnung", "Calculation"), rt.text("Schluss", "Conclusion")];
}
export function LangPageVisual_lines() {
return [LangPageVisual_Line(rt.text("Angenommen, \\(g\\) ist ein größtes Element von \\(I\\).", "Suppose \\(g\\) is a largest element of \\(I\\)."), 0, rt.text("Achte auf das erste Wort der Zeile.", "Look at the first word of the line."), rt.text("Der Beweis nimmt das Gegenteil des Satzes an. Du weißt jetzt schon: Er sucht einen Widerspruch.", "The proof assumes the opposite of the theorem. You already know: it is looking for a contradiction.")), LangPageVisual_Line(rt.text("Dann liegt \\(g\\) in \\(I\\), also ist \\(-1 \\le g < 2\\).", "Then \\(g\\) lies in \\(I\\), so \\(-1 \\le g < 2\\)."), 1, rt.text("Woher weiß man, dass g in I liegt? Denk daran, was „größtes Element“ bedeutet.", "How do we know that g lies in I? Think about what “largest element” means."), rt.text("Ein größtes Element gehört nach Definition zur Menge. Und das Intervall sagt, welche Zahlen das sind.", "By definition a largest element belongs to the set. And the interval says which numbers those are.")), LangPageVisual_Line(rt.text("Setze \\(m = \\frac{g+2}{2}\\).", "Put \\(m = \\frac{g+2}{2}\\)."), 2, rt.text("Folgt diese Zeile aus der davor, oder sucht sich hier jemand etwas aus?", "Does this line follow from the one before, or is somebody choosing something here?"), rt.text("„Setze“ kündigt eine eigene Wahl an. Genommen wird die Mitte zwischen g und 2.", "“Put” announces a choice. The midpoint of g and 2 is taken.")), LangPageVisual_Line(rt.text("Dann ist \\(g < m < 2\\).", "Then \\(g < m < 2\\)."), 3, rt.text("Hier steht etwas über die Größe von m. Wie prüfst du so etwas?", "This says something about the size of m. How do you check that?"), rt.text("Das kannst du nachrechnen. Mit g = 1 ist m = 1,5, und das liegt zwischen 1 und 2.", "You can verify this. With g = 1 you get m = 1.5, which lies between 1 and 2.")), LangPageVisual_Line(rt.text("Also liegt \\(m\\) in \\(I\\) und ist größer als \\(g\\). Bei einem größten Element ist das unmöglich.", "So \\(m\\) lies in \\(I\\) and is larger than \\(g\\). For a largest element this is impossible."), 1, rt.text("Warum ist ein größeres m ein Problem? Das steckt in der Bedeutung eines Wortes.", "Why is a larger m a problem? It lies in the meaning of a word."), rt.text("Nach Definition ist keine Zahl der Menge größer als g. Hier ist aber eine. Das ist der Widerspruch.", "By definition no number in the set is larger than g. But here is one. That is the contradiction.")), LangPageVisual_Line(rt.text("Also hat \\(I\\) kein größtes Element. \\(\\square\\)", "So \\(I\\) has no largest element. \\(\\square\\)"), 4, rt.text("Diese Zeile rechnet nichts mehr. Was macht sie mit der Annahme vom Anfang?", "This line does not calculate anything. What does it do with the assumption from the start?"), rt.text("Die Annahme war falsch, also stimmt der Satz. Du hast gerade einen ganzen Beweis gelesen.", "The assumption was false, so the theorem holds. You have just read a complete proof."))];
}
export function LangPageVisual_body(self) {
let lines = LangPageVisual_lines(); let reasons = LangPageVisual_reasons();
let current = Math.min(Math.max(self.done, 0), rt.seq.count(lines));
let finished = (current === rt.seq.count(lines));
let $__builder0$9 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$5 = rt.v.vstack(0, 4, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, rt.seq.count(lines), false), (($k1) => $k1), ((k) => {
let $__builder0$3 = rt.v.opacity(rt.v.background(rt.v.pad(rt.v.pad(rt.v.vstack(0, 4, (() => {
let $__builder0$2 = rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.label(("" + rt.int((k + 1)))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.flex(rt.v.color(rt.v.math(rt.seq.at(lines, k).text, 16), rt.color.ink), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = null;
if ((k < current)) {
let $__builder2 = rt.v.pad(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(reasons, rt.seq.at(lines, k).reason)), rt.appFont(13, "bold")), SeqColor_good()), "leading", 16);
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
})), "horizontal", 10), "vertical", 7), rt.v.fill(rt.v.rounded(12), ((k === current) ? rt.alpha(SeqColor_marker(), 0.3) : rt.color.clear))), ((k > current) ? 0.45 : 1));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder1$3;
if (finished) {
let $__builder2$2 = SeqButton(rt.text("Noch einmal lesen", "Read again"), "arrow.counterclockwise", undefined, (() => {
self.done = 0;
self.wrong = false;
}));
let $__builder3$2 = $__builder2$2;
$__builder1$3 = rt.v.either(0, $__builder3$2);
} else {
let $__builder4 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Warum darf Zeile ") + rt.int((current + 1)) + (" dastehen?")), ("" + ("Why may line ") + rt.int((current + 1)) + (" stand there?")))), rt.appFont(16, "bold")), rt.color.ink);
let $__builder5 = (((self$) => ((content) => rt.v.layout(self$, content)))(rt.v.flowLayout(8, 8)))((() => {
let $__builder0$8 = rt.v.each(new rt.Range(0, rt.seq.count(reasons), false), (($k2) => $k2), ((r) => {
let $__builder0$7 = rt.v.button((() => {
if (!((current < rt.seq.count(lines)) && (self.done === current))) {
return;
}
if ((rt.seq.at(lines, current).reason === r)) {
self.wrong = false;
self.done = (current + 1);
} else {
self.wrong = true;
}
}), (() => {
let $__builder0$6 = rt.v.background(rt.v.flex(rt.v.pad(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(reasons, r)), rt.appFont(15, "bold")), rt.color.ink), "horizontal", 14), undefined, undefined, undefined, 42), rt.v.fill(rt.v.capsule(), rt.color.background));
return $__builder0$6;
}));
return $__builder0$7;
}));
return $__builder0$8;
}));
let $__builder6 = rt.v.block($__builder4, $__builder5);
$__builder1$3 = rt.v.either(1, $__builder6);
}
let $__builder7 = SeqStatus((self.wrong ? SeqStatus_Mood.bad : ((current === 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good)), ((self.wrong && (!finished)) ? rt.seq.at(lines, current).hint : ((current === 0) ? rt.text("Lies die gelbe Zeile und tippe auf den Grund. Ein Grund darf zweimal vorkommen.", "Read the yellow line and tap the reason. A reason may occur twice.") : rt.seq.at(lines, (current - 1)).note)));
return rt.v.block($__builder0$5, $__builder1$3, $__builder7);
})), "success", self.done, ((old, new$) => (new$ > old)));
return $__builder0$9;
}
