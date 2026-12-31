// Erzeugt mit `npm run port-visuals` aus LessonExponentialBasicsVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function Ctx_expoCurve(self, scale, a, b, color, width = 3, dashed = false, f) {
if (!((b > a))) {
return;
}
let path = rt.paths.empty();
let open = false;
let count = 160;
$L1: for (const k of rt.iter(new rt.Range(0, count, true))) {

let x = (a + (((b - a) * k) / count));
let y = f(x);
if (!(Number.isFinite(y) && (y >= scale.y.lowerBound) && (y <= scale.y.upperBound))) {
open = false;
continue $L1;
}
if (open) {
(path = rt.paths.line(path, SeqScale_point(scale, x, y)));
} else {
(path = rt.paths.move(path, SeqScale_point(scale, x, y)));
open = true;
}
}
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [6, 6] : [])));
}
export function Ctx_expoTag(self, text, edge, y, trailing, color) {
let words = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(13, "bold")), color);
let size = rt.measure(words, rt.size(200, 40));
let box = rt.rect((trailing ? ((edge - size.width) - 8) : edge), ((y - (size.height / 2)) - 1), (size.width + 8), (size.height + 2));
rt.ctx.fill(self, rt.paths.rounded(rt.paths.empty(), box, 6), rt.alpha(rt.color.card, 0.92));
rt.ctx.text(self, words, rt.point(((r) => r.x + r.width / 2)(box), ((r) => r.y + r.height / 2)(box)));
}
export const ExpoReadout = rt.struct("ExpoReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => ExpoReadout_body(self) });
export function ExpoReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.flex(rt.v.vstack(0, 2, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(13, "semibold")), rt.color.secondary), 1), 0.7);
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(19, "bold"))), self.color), 1), 0.6);
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), "combine");
return $__builder0$2;
}
export const ExpoPondVisual = rt.struct("ExpoPondVisual", 'view', [{ n: "guess", w: 'State', d: () => (-1) }, { n: "day", w: 'State', d: () => 15.0 }], { body: (self) => ExpoPondVisual_body(self) });
export const ExpoPondVisual_columns = rt.lazy(() => 32);
export const ExpoPondVisual_rows = rt.lazy(() => 16);
export const ExpoPondVisual_order = rt.lazy(() => rt.seq.sortedBy(new rt.Range(0, (ExpoPondVisual_columns() * ExpoPondVisual_rows()), false), (($0, $1) => (ExpoPondVisual_distance($0) < ExpoPondVisual_distance($1)))));
export function ExpoPondVisual_distance(cell) {
let dx = ((cell % ExpoPondVisual_columns()) - 9.2); let dy = (Math.trunc(cell / ExpoPondVisual_columns()) - 6.3);
return ((dx * dx) + (dy * dy));
}
export function ExpoPondVisual_body(self) {
let today = Math.min(Math.max(Math.trunc(rt.round(self.day)), 1), 30);
let percent = (100 * Math.pow(2, (today - 30)));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Halb voll war er deiner Meinung nach an", "In your opinion it was half full on")), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips([rt.text("Tag 15", "day 15"), rt.text("Tag 22", "day 22"), rt.text("Tag 29", "day 29")], rt.binding(self, "guess"));
let $__builder2 = SeqPlot(172, rt.text(("" + ("Teich am Tag ") + rt.int(today) + (", bedeckt sind ") + ExpoPondVisual_share(self, percent)), ("" + ("Pond on day ") + rt.int(today) + (", covered: ") + ExpoPondVisual_share(self, percent))), ((context, size) => {
let side = Math.min(((size.width - 12) / ExpoPondVisual_columns()), ((size.height - 12) / ExpoPondVisual_rows()));
let left = ((size.width - (side * ExpoPondVisual_columns())) / 2);
let top = ((size.height - (side * ExpoPondVisual_rows())) / 2);
let water = rt.rect((left - 3), (top - 3), ((side * ExpoPondVisual_columns()) + 6), ((side * ExpoPondVisual_rows()) + 6));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), water, 12), rt.alpha(SeqColor_point(), 0.16));
let cells = Math.pow(2, (today - 21));
let whole = Math.max(1, Math.trunc(cells));
let shrink = ((cells < 1) ? Math.max(0.28, Math.sqrt(cells)) : 1);
$L1: for (const cell of rt.iter(rt.seq.prefix(ExpoPondVisual_order(), whole))) {

let cx = (left + (side * ((cell % ExpoPondVisual_columns()) + 0.5)));
let cy = (top + (side * (Math.trunc(cell / ExpoPondVisual_columns()) + 0.5)));
let r = ((side * 0.47) * shrink);
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((cx - r), (cy - r), (2 * r), (2 * r))), SeqColor_good());
}
}));
let $__builder3 = SeqSlider(rt.text("Tag", "Day"), rt.text(("" + ("Tag ") + rt.int(today)), ("" + ("Day ") + rt.int(today))), rt.binding(self, "day"), new rt.Range(1, 30, true));
let $__builder4 = ExpoReadout(rt.text("Bedeckter Teil des Teichs", "Covered part of the pond"), ExpoPondVisual_share(self, percent), SeqColor_good());
let $__builder5 = SeqStatus(((today === 29) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ExpoPondVisual_status(self, today, percent));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", today);
return $__builder0$2;
}
export function ExpoPondVisual_share(self, percent) {
if ((percent < 0.001)) {
return rt.text("unter 0,001 %", "under 0.001%");
}
return (rt.seqNumber(percent, 3) + rt.text(" %", "%"));
}
export function ExpoPondVisual_status(self, today, percent) {
if ((self.guess < 0)) {
return rt.text("Tippe zuerst auf deine Schätzung. Danach schiebe die Tage.", "Tap your guess first. Then move the days.");
}
if ((today < 21)) {
return rt.text(("" + ("Tag ") + rt.int(today) + (": Man sieht fast nur Wasser.")), ("" + ("Day ") + rt.int(today) + (": almost nothing but water.")));
}
if ((today < 25)) {
return rt.text("Noch nicht einmal 2 % sind bedeckt. Kaum jemand würde sich Sorgen machen.", "Not even 2% is covered. Hardly anyone would worry.");
}
if ((today < 29)) {
return rt.text(("" + ExpoPondVisual_share(self, percent) + (" am Tag ") + rt.int(today) + (". Morgen ist es doppelt so viel.")), ("" + ExpoPondVisual_share(self, percent) + (" on day ") + rt.int(today) + (". Tomorrow it will be twice as much.")));
}
if ((today === 29)) {
return ((self.guess === 2) ? rt.text("Halb voll, genau wie du geschätzt hast. Einen Tag später ist alles zu.", "Half full, just as you guessed. One day later everything is covered.") : rt.text("Erst jetzt ist er halb voll. Einen Tag später ist alles zu.", "Only now is it half full. One day later everything is covered."));
}
return rt.text("Voll. Geh einen Tag zurück: Wie viel war es gestern?", "Full. Go back one day: how much was it yesterday?");
}
export const ExpoBaseVisual = rt.struct("ExpoBaseVisual", 'view', [{ n: "base", w: 'State', d: () => 2.0 }, { n: "mirrored", w: 'State', d: () => false }], { body: (self) => ExpoBaseVisual_body(self) });
export function ExpoBaseVisual_body(self) {
let a = self.base; let twin = self.mirrored;
let flat = (Math.abs((a - 1)) < 0.01);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(246, rt.text(("" + ("Graph von ") + rt.seqNumber(a, 1) + (" hoch x durch den Punkt 0, 1")), ("" + ("Graph of ") + rt.seqNumber(a, 1) + (" to the power x through the point 0, 1"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-3.2), 3.2, true), new rt.Range((-0.6), 8.4, true), size, 14);
ExpoBaseVisual_axes(self, context, scale);
if (twin) {
Ctx_expoCurve(context, scale, (-3.2), 3.2, rt.color.tertiary, undefined, true, (($0) => Math.pow((1 / a), $0)));
}
Ctx_expoCurve(context, scale, (-3.2), 3.2, SeqColor_point(), undefined, undefined, (($0$2) => Math.pow(a, $0$2)));
Ctx_seqDot(context, SeqScale_point(scale, 0, 1), SeqColor_good(), 6);
let one = SeqScale_point(scale, 1, a);
Ctx_seqLine(context, SeqScale_point(scale, 1, 0), one, SeqColor_marker(), 2, true);
Ctx_seqDot(context, one, SeqColor_marker(), 6.5, true);
Ctx_seqLabel(context, ("" + "(1; " + rt.seqNumber(a, 1) + (")")), rt.point((one.x + 13), (one.y + ((a > 1) ? 9 : (-11)))), rt.unit.leading, rt.color.ink, 13, true);
}));
let $__builder1 = SeqSlider(rt.text("Basis a", "Base a"), ("a = " + rt.seqNumber(a, 1)), rt.binding(self, "base"), new rt.Range(0.3, 3, true), 0.1);
let $__builder2 = SeqButton((twin ? rt.text("Spiegelbild ausblenden", "Hide mirror image") : rt.text("An der y-Achse spiegeln", "Reflect in the y-axis")), "arrow.left.and.right", undefined, (() => (self.mirrored = !self.mirrored)));
let $__builder3 = SeqStatus((flat ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ExpoBaseVisual_status(self, a, twin, flat));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.base);
return $__builder0$2;
}
export function ExpoBaseVisual_axes(self, context, scale) {
let zero = SeqScale_point(scale, 0, 0);
Ctx_seqLine(context, rt.point(8, zero.y), rt.point((scale.size.width - 8), zero.y), rt.color.secondary, 1.5);
Ctx_seqLine(context, rt.point(zero.x, 8), rt.point(zero.x, (scale.size.height - 20)), rt.color.secondary, 1.5);
$L1: for (const x of rt.iter([(-3), (-2), (-1), 1, 2, 3])) {

Ctx_seqLabel(context, rt.seqNumber(x, 0), rt.point(SeqScale_x_2(scale, x), (zero.y + 13)));
}
$L2: for (const y of rt.iter([2, 4, 6, 8])) {

Ctx_seqLabel(context, ("" + rt.int(y)), rt.point((zero.x - 7), SeqScale_y_2(scale, y)), rt.unit.trailing);
}
}
export function ExpoBaseVisual_status(self, a, twin, flat) {
if (flat) {
return rt.text("1 hoch irgendetwas ist immer 1. Die Kurve ist eine waagerechte Gerade, hier wächst nichts.", "1 to any power is always 1. The curve is a horizontal line, nothing grows here.");
}
let inverse = (100 / a);
let sign = ((Math.abs((inverse - rt.round(inverse))) < 0.000001) ? "=" : "≈");
if (twin) {
return rt.text(("" + ("Gestrichelt siehst du die Basis 1 : ") + rt.seqNumber(a, 1) + (" ") + sign + (" ") + rt.seqNumber((1 / a), 2) + (". Beide Kurven gehen durch denselben grünen Punkt.")), ("" + ("The dashed curve has base 1 ÷ ") + rt.seqNumber(a, 1) + (" ") + sign + (" ") + rt.seqNumber((1 / a), 2) + (". Both curves pass through the same green point.")));
}
return ((a > 1) ? rt.text(("" + ("Ein Schritt nach rechts heißt: mal ") + rt.seqNumber(a, 1) + (". Die Kurve steigt. Bleibt der grüne Punkt stehen?")), ("" + ("One step to the right means: times ") + rt.seqNumber(a, 1) + (". The curve rises. Does the green point stay put?"))) : rt.text(("" + ("Ein Schritt nach rechts heißt: mal ") + rt.seqNumber(a, 1) + (". Es wird weniger, die Kurve fällt. Erreicht sie die 0?")), ("" + ("One step to the right means: times ") + rt.seqNumber(a, 1) + (". It gets smaller, the curve falls. Does it reach 0?"))));
}
export const ExpoSlopeVisual = rt.struct("ExpoSlopeVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 0.0 }], { body: (self) => ExpoSlopeVisual_body(self) });
export const ExpoSlopeVisual_bases = rt.lazy(() => [2, Math.E, 3]);
export function ExpoSlopeVisual_body(self) {
let kind = Math.min(Math.max(self.choice, 0), 2);
let b = rt.seq.at(ExpoSlopeVisual_bases(), kind);
let place = self.x;
let height = Math.pow(b, place);
let slope = (height * Math.log(b));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(2^x\\)", "\\(e^x\\)", "\\(3^x\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(262, rt.text(("" + ("Kurve mit Tangente an der Stelle ") + rt.seqNumber(place) + (". Höhe ") + rt.seqNumber(height) + (", Steigung ") + rt.seqNumber(slope)), ("" + ("Curve with tangent at ") + rt.seqNumber(place) + (". Height ") + rt.seqNumber(height) + (", slope ") + rt.seqNumber(slope))), ((context, size) => {
let scale = SeqScale(new rt.Range((-2.2), 2.8, true), new rt.Range(0, 11.4, true), size, 26);
Ctx_seqAxes(context, scale, [(-2), (-1), 0, 1, 2], [0, 2, 4, 6, 8, 10], 0);
Ctx_expoCurve(context, scale, (-2.2), 2.8, SeqColor_point(), undefined, undefined, (($0) => Math.pow(b, $0)));
let back = Math.min(1, (height / slope));
Ctx_seqLine(context, SeqScale_point(scale, (place - back), (height - (slope * back))), SeqScale_point(scale, (place + 1.15), (height + (slope * 1.15))), rt.color.secondary, 2);
let at = SeqScale_point(scale, place, height); let corner = SeqScale_point(scale, (place + 1), height); let up = SeqScale_point(scale, (place + 1), (height + slope));
Ctx_seqLine(context, SeqScale_point(scale, place, 0), at, SeqColor_good(), 6);
Ctx_seqLine(context, at, corner, rt.color.tertiary, 2, true);
Ctx_seqLine(context, corner, up, SeqColor_bad(), 6);
Ctx_seqLabel(context, "1", rt.point(((at.x + corner.x) / 2), (at.y + 10)), undefined, rt.color.secondary, 12, true);
Ctx_seqDot(context, at, SeqColor_marker(), 6.5, true);
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = ExpoReadout(rt.text("Höhe", "Height"), rt.seqNumber(height, 2, true), SeqColor_good());
let $__builder1$2 = ExpoReadout(rt.text("Steigung", "Slope"), rt.seqNumber(slope, 2, true), SeqColor_bad());
let $__builder2 = ExpoReadout(rt.text("Steigung : Höhe", "Slope ÷ height"), rt.seqNumber(Math.log(b), 2, true));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(place)), rt.binding(self, "x"), new rt.Range((-1), 1.5, true), 0.25);
let $__builder4 = SeqStatus(((kind === 1) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ExpoSlopeVisual_status(self, kind));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "selection", self.x);
return $__builder0$3;
}
export function ExpoSlopeVisual_status(self, kind) {
$W2: { const $s1 = kind;
if (rt.eq(0, $s1)) {
return rt.text("Der orange Balken ist kürzer als der grüne. Schiebe x: Ändert sich das Verhältnis 0,69?", "The orange bar is shorter than the green one. Move x: does the ratio 0.69 change?");
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text("Beide Balken sind gleich lang, an jeder Stelle. Die Kurve steigt genau so stark, wie sie hoch ist.", "Both bars have the same length, at every position. The curve is exactly as steep as it is high.");
break $W2; }
{
return rt.text("Jetzt ist der orange Balken länger. Die gesuchte Basis liegt also zwischen 2 und 3.", "Now the orange bar is longer. So the base we want lies between 2 and 3.");
break $W2; }
}
}
export const ExpoMirrorVisual = rt.struct("ExpoMirrorVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 1.0 }, { n: "mirrored", w: 'State', d: () => false }], { body: (self) => ExpoMirrorVisual_body(self) });
export function ExpoMirrorVisual_body(self) {
let kind = ((self.choice === 1) ? 1 : 0);
let b = ((kind === 1) ? Math.E : 2);
let place = self.x; let shown = self.mirrored;
let value = Math.pow(b, place);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(2^x\\)", "\\(e^x\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.mirrored = false;
}) }));
let $__builder1 = SeqPlot(322, rt.text((("" + ("Punkt ") + rt.seqNumber(place, 1) + ("; ") + rt.seqNumber(value) + (" auf der Kurve")) + (shown ? ("" + (", Spiegelpunkt ") + rt.seqNumber(value) + ("; ") + rt.seqNumber(place, 1)) : "")), (("" + ("Point ") + rt.seqNumber(place, 1) + ("; ") + rt.seqNumber(value) + (" on the curve")) + (shown ? ("" + (", mirror point ") + rt.seqNumber(value) + ("; ") + rt.seqNumber(place, 1)) : ""))), ((context, size) => ExpoMirrorVisual_draw(self, context, size, b, place, value, shown, kind)));
let $__builder2 = SeqSlider(rt.text("Stelle x", "Position x"), ("x = " + rt.seqNumber(place, 1)), rt.binding(self, "x"), new rt.Range((-2), 2, true), 0.5);
let $__builder3 = SeqButton((shown ? rt.text("Spiegelbild ausblenden", "Hide mirror image") : rt.text("Spiegeln", "Reflect")), "arrow.left.and.right", undefined, (() => (self.mirrored = !self.mirrored)));
let $__builder4 = SeqStatus((shown ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ExpoMirrorVisual_status(self, kind, place, value, shown));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.x);
return $__builder0$2;
}
export function ExpoMirrorVisual_draw(self, context, size, b, place, value, shown, kind) {
let scale = SeqScale(new rt.Range((-2.5), 7.7, true), new rt.Range((-2.5), 7.7, true), size, 12, 12);
let zero = SeqScale_point(scale, 0, 0);
Ctx_seqLine(context, rt.point(8, zero.y), rt.point((size.width - 8), zero.y), rt.color.secondary, 1.5);
Ctx_seqLine(context, rt.point(zero.x, 8), rt.point(zero.x, (size.height - 8)), rt.color.secondary, 1.5);
$L1: for (const n of rt.iter([2, 4, 6])) {

Ctx_seqLabel(context, ("" + rt.int(n)), rt.point(SeqScale_x_2(scale, n), (zero.y + 11)));
if (((place < 0) || (Math.abs(((value + 0.27) - n)) > 0.6))) {
Ctx_seqLabel(context, ("" + rt.int(n)), rt.point((zero.x - 7), SeqScale_y_2(scale, n)), rt.unit.trailing);
}
}
Ctx_seqLine(context, SeqScale_point(scale, (-2.4), (-2.4)), SeqScale_point(scale, 7.6, 7.6), rt.color.tertiary, 1.5, true);
Ctx_seqLabel(context, "y = x", rt.point(SeqScale_x_2(scale, 6.1), SeqScale_y_2(scale, 5.1)), undefined, rt.color.secondary, 12);
Ctx_expoCurve(context, scale, (-2.5), 7.7, SeqColor_point(), undefined, undefined, (($0) => Math.pow(b, $0)));
Ctx_seqLabel(context, ((kind === 1) ? "eˣ" : "2ˣ"), rt.point(SeqScale_x_2(scale, ((kind === 1) ? 1.35 : 2)), SeqScale_y_2(scale, 6.9)), rt.unit.trailing, SeqColor_point(), 16, true);
let point = SeqScale_point(scale, place, value);
if (shown) {
Ctx_expoCurve(context, scale, 0.02, 7.7, SeqColor_good(), undefined, undefined, (($0$2) => (Math.log($0$2) / Math.log(b))));
Ctx_seqLabel(context, ((kind === 1) ? "ln x" : "log₂ x"), SeqScale_point(scale, 5, ((kind === 1) ? 2.3 : 3.1)), undefined, SeqColor_good(), 15, true);
let twin = SeqScale_point(scale, value, place);
Ctx_seqLine(context, point, twin, rt.color.tertiary, 1.5, true);
Ctx_seqDot(context, twin, SeqColor_good(), 6);
let wide = (value > 6);
Ctx_expoTag(context, ("" + "(" + rt.seqNumber(value) + ("; ") + rt.seqNumber(place, 1) + (")")), (twin.x + 10), (twin.y + ((place >= 0) ? 25 : 2)), wide, SeqColor_good());
}
Ctx_seqDot(context, point, SeqColor_marker(), 6.5, true);
Ctx_expoTag(context, ("" + "(" + rt.seqNumber(place, 1) + ("; ") + rt.seqNumber(value) + (")")), ((place < 0) ? Math.max((point.x - 12), 6) : (point.x - 14)), (point.y - ((place < 0) ? 22 : 8)), (place >= 0), rt.color.ink);
}
export function ExpoMirrorVisual_status(self, kind, place, value, shown) {
if (!(shown)) {
return rt.text("Beim Spiegeln tauschen die beiden Zahlen des gelben Punkts die Plätze. Wo landet er? Zeig erst mit dem Finger hin, dann tippe auf „Spiegeln“.", "Reflecting swaps the two numbers of the yellow point. Where will it land? Point there first, then tap “Reflect”.");
}
let name = ((kind === 1) ? "ln" : "log₂"); let base = ((kind === 1) ? "e" : "2");
let sign = ((rt.seq.contains([(-2), (-1), 0, 1, 2], place) && (!((kind === 1) && !rt.eq(place, 0)))) ? "=" : "≈");
return rt.text(("" + base + (" hoch ") + rt.seqNumber(place, 1) + (" ") + sign + (" ") + rt.seqNumber(value) + (". Rückwärts gelesen: ") + name + (" ") + rt.seqNumber(value) + (" ") + sign + (" ") + rt.seqNumber(place, 1) + "."), ("" + base + (" to the power ") + rt.seqNumber(place, 1) + (" ") + sign + (" ") + rt.seqNumber(value) + (". Read backwards: ") + name + (" ") + rt.seqNumber(value) + (" ") + sign + (" ") + rt.seqNumber(place, 1) + "."));
}
export const ExpoHalfVisual = rt.struct("ExpoHalfVisual", 'view', [{ n: "width", w: 'State', d: () => 3.0 }, { n: "start", w: 'State', d: () => 0.0 }], { body: (self) => ExpoHalfVisual_body(self) });
export const ExpoHalfVisual_halfLife = rt.lazy(() => 5.73);
export function ExpoHalfVisual_amount(self, t) {
return (100 * Math.pow(0.5, (t / ExpoHalfVisual_halfLife())));
}
export function ExpoHalfVisual_body(self) {
let s = self.start; let w = self.width;
let first = ExpoHalfVisual_amount(self, s); let last = ExpoHalfVisual_amount(self, (s + w));
let ratio = Math.pow(0.5, (w / ExpoHalfVisual_halfLife()));
let hit = (Math.abs((ratio - 0.5)) < 0.003);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Zerfallskurve. Fenster von ") + rt.seqNumber(s, 1) + (" bis ") + rt.seqNumber((s + w), 1) + (" tausend Jahre, von ") + rt.seqNumber(first, 0) + (" auf ") + rt.seqNumber(last, 0) + (" Prozent")), ("" + ("Decay curve. Window from ") + rt.seqNumber(s, 1) + (" to ") + rt.seqNumber((s + w), 1) + (" thousand years, from ") + rt.seqNumber(first, 0) + (" to ") + rt.seqNumber(last, 0) + (" percent"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 22, true), new rt.Range(0, 108, true), size, 36);
Ctx_seqAxes(context, scale, [0, 5, 10, 15, 20], [0, 25, 50, 75, 100], 0);
let left = SeqScale_x_2(scale, s); let right = SeqScale_x_2(scale, (s + w));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(left, 8, (right - left), (SeqScale_y_2(scale, 0) - 8))), rt.alpha(SeqColor_marker(), 0.28));
Ctx_expoCurve(context, scale, 0, 22, SeqColor_point(), undefined, undefined, (($0) => ExpoHalfVisual_amount(self, $0)));
Ctx_seqLine(context, SeqScale_point(scale, s, 0), SeqScale_point(scale, s, first), SeqColor_point(), 7);
Ctx_seqLine(context, SeqScale_point(scale, (s + w), 0), SeqScale_point(scale, (s + w), last), (hit ? SeqColor_good() : SeqColor_bad()), 7);
Ctx_seqLine(context, SeqScale_point(scale, s, (first / 2)), SeqScale_point(scale, (s + w), (first / 2)), rt.color.secondary, 1.5, true);
}));
let $__builder1$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = ExpoReadout(rt.text("Anfang", "Start"), (rt.seqNumber(first, 1, true) + " %"), SeqColor_point());
let $__builder1 = ExpoReadout(rt.text("Ende", "End"), (rt.seqNumber(last, 1, true) + " %"), (hit ? SeqColor_good() : SeqColor_bad()));
let $__builder2 = ExpoReadout(rt.text("Davon bleiben", "Of that remains"), (rt.seqNumber((100 * ratio), 0) + " %"));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Breite des Fensters", "Width of the window"), ExpoHalfVisual_years(self, w), rt.binding(self, "width"), new rt.Range(1, 10, true), 0.1);
let $__builder3 = SeqSlider(rt.text("Anfang des Fensters", "Start of the window"), ExpoHalfVisual_years(self, s), rt.binding(self, "start"), new rt.Range(0, 12, true), 0.5);
let $__builder4 = SeqStatus((hit ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ExpoHalfVisual_status(self, ratio, s, hit));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "success", hit, ((_u, now) => now));
return $__builder0$3;
}
export function ExpoHalfVisual_years(self, thousands) {
return (rt.seqNumber((thousands * 1000), 0) + rt.text(" Jahre", " years"));
}
export function ExpoHalfVisual_status(self, ratio, s, hit) {
if ((hit && (s < 0.01))) {
return rt.text("Getroffen: Es bleibt die Hälfte. Jetzt verschiebe den Anfang. Passt die Breite noch?", "Got it: half remains. Now move the start. Does the width still fit?");
}
if (hit) {
return rt.text("Wieder bleibt die Hälfte, obwohl das Fenster woanders beginnt.", "Again half remains, although the window starts elsewhere.");
}
return ((ratio > 0.5) ? rt.text("Es bleibt mehr als die Hälfte. Der rechte Balken soll genau bis zur gestrichelten Linie reichen.", "More than half remains. The right bar should just reach the dashed line.") : rt.text("Es bleibt weniger als die Hälfte. Das Fenster ist zu breit.", "Less than half remains. The window is too wide."));
}
export const ExpoModelVisual = rt.struct("ExpoModelVisual", 'view', [{ n: "kind", w: 'State', d: () => 0 }, { n: "lineStart", w: 'State', d: () => 10.0 }, { n: "amount", w: 'State', d: () => 3.0 }, { n: "curveStart", w: 'State', d: () => 12.0 }, { n: "factor", w: 'State', d: () => 1.2 }, { n: "measured", w: 'State', d: () => false }], { body: (self) => ExpoModelVisual_body(self) });
export function ExpoModelVisual_body(self) {
let curved = (self.kind === 1); let open = self.measured;
let a = (curved ? self.curveStart : self.lineStart); let step = (curved ? self.factor : self.amount);
let f = ((t) => (curved ? (a * Math.pow(step, t)) : (a + (step * t))));
let one = f(1); let three = f(3); let five = f(5);
let fits = ((Math.abs((one - 12)) < 0.05) && (Math.abs((three - 27)) < 0.05));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("fester Betrag", "fixed amount"), rt.text("fester Faktor", "fixed factor")], rt.binding(self, "kind"));
let $__builder1 = SeqPlot(224, rt.text(("" + ("Messungen: Tag 1 zwölf, Tag 3 siebenundzwanzig Quadratmeter. Deine Kurve liefert ") + rt.seqNumber(one, 1) + (" und ") + rt.seqNumber(three, 1)), ("" + ("Measurements: day 1 twelve, day 3 twenty-seven square metres. Your curve gives ") + rt.seqNumber(one, 1) + (" and ") + rt.seqNumber(three, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 6, true), new rt.Range(0, 72, true), size, 32);
Ctx_seqAxes(context, scale, [0, 1, 2, 3, 4, 5, 6], [0, 20, 40, 60], 0);
Ctx_seqLabel(context, "m²", rt.point((scale.left + 6), (SeqScale_y_2(scale, 60) - 9)), rt.unit.leading);
Ctx_expoCurve(context, scale, 0, 6, (fits ? SeqColor_good() : SeqColor_point()), undefined, undefined, f);
$L2: for (const $i1 of rt.iter([[1.0, 12.0], [3.0, 27.0]])) {
if (!(true)) continue; let t$2 = $i1[0]; let value = $i1[1];
Ctx_seqDot(context, SeqScale_point(scale, t$2, value), rt.color.ink, 5.5);
Ctx_seqLabel(context, rt.seqNumber(value), rt.point((SeqScale_x_2(scale, t$2) + 10), (SeqScale_y_2(scale, value) + 11)), rt.unit.leading, rt.color.ink, 13, true);
}
if (open) {
Ctx_seqDot(context, SeqScale_point(scale, 5, 61), SeqColor_marker(), 6, true);
Ctx_seqLabel(context, "61", rt.point((SeqScale_x_2(scale, 5) - 14), (SeqScale_y_2(scale, 61) - 6)), rt.unit.trailing, rt.color.ink, 13, true);
}
}));
let $__builder2;
if (curved) {
let $__builder3 = SeqSlider(rt.text("Startwert", "Starting value"), (rt.seqNumber(a, 0) + " m²"), rt.binding(self, "curveStart"), new rt.Range(4, 14, true));
let $__builder4 = SeqSlider(rt.text("Faktor pro Tag", "Factor per day"), ("· " + rt.seqNumber(step, 1)), rt.binding(self, "factor"), new rt.Range(1, 2, true), 0.1);
let $__builder5 = rt.v.block($__builder3, $__builder4);
$__builder2 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqSlider(rt.text("Startwert", "Starting value"), (rt.seqNumber(a, 1) + " m²"), rt.binding(self, "lineStart"), new rt.Range(0, 12, true), 0.5);
let $__builder7 = SeqSlider(rt.text("Zuwachs pro Tag", "Added per day"), (("+ " + rt.seqNumber(step, 1)) + " m²"), rt.binding(self, "amount"), new rt.Range(0, 12, true), 0.5);
let $__builder8 = rt.v.block($__builder6, $__builder7);
$__builder2 = rt.v.either(1, $__builder8);
}
let $__builder9 = SeqButton(rt.text("Am Tag 5 messen", "Measure on day 5"), "ruler", (fits && (!open)), (() => self.measured = true));
let $__builder10 = SeqStatus(((!fits) ? SeqStatus_Mood.neutral : ((!open) ? SeqStatus_Mood.good : (curved ? SeqStatus_Mood.good : SeqStatus_Mood.bad))), ExpoModelVisual_status(self, curved, one, three, five, fits, open));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder9, $__builder10);
})), "success", fits, ((_u, now) => now));
return $__builder0$2;
}
export function ExpoModelVisual_status(self, curved, one, three, five, fits, open) {
if (!(fits)) {
return rt.text(("" + ("Tag 1: ") + rt.seqNumber(one, 1) + (" statt 12. Tag 3: ") + rt.seqNumber(three, 1) + (" statt 27. Stell beide Regler, bis die Linie durch beide Punkte geht.")), ("" + ("Day 1: ") + rt.seqNumber(one, 1) + (" instead of 12. Day 3: ") + rt.seqNumber(three, 1) + (" instead of 27. Set both sliders until the line passes through both points.")));
}
if ((!open)) {
return rt.text(("" + ("Passt genau. Für Tag 5 sagt dieses Modell ") + rt.seqNumber(five, 2) + (" m² voraus. Probier auch das andere Modell, bevor du misst.")), ("" + ("A perfect fit. For day 5 this model predicts ") + rt.seqNumber(five, 2) + (" m². Try the other model too before you measure.")));
}
return (curved ? rt.text(("" + ("Gemessen: 61 m². Vorhergesagt: ") + rt.seqNumber(five, 2) + (" m². Der feste Faktor passt.")), ("" + ("Measured: 61 m². Predicted: ") + rt.seqNumber(five, 2) + (" m². The fixed factor fits."))) : rt.text(("" + ("Gemessen: 61 m². Vorhergesagt: nur ") + rt.seqNumber(five, 2) + (" m². Der feste Betrag passt nicht.")), ("" + ("Measured: 61 m². Predicted: only ") + rt.seqNumber(five, 2) + (" m². The fixed amount does not fit."))));
}
