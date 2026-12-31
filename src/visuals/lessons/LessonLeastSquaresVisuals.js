// Erzeugt mit `npm run port-visuals` aus LessonLeastSquaresVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const lsqTankLevels = rt.lazy(() => [12, 9, 8, 5]);
export function lsqFixed(value, digits = 1) {
let factor = Math.pow(10.0, digits);
let rounded = (rt.round((value * factor)) / factor);
return rt.seqNumber(((rounded === 0) ? 0 : rounded), digits, true);
}
export function lsqPair(x, y, digits = 1) {
return ("" + "(" + lsqFixed(x, digits) + ("; ") + lsqFixed(y, digits) + (")"));
}
export const LsqValue = rt.struct("LsqValue", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => LsqValue_body(self) });
export function LsqValue_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.vstack(undefined, 2, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(18, "bold"))), self.color);
return rt.v.block($__builder0, $__builder1);
})), 1), 0.7), undefined, undefined, Infinity), "vertical", 8), rt.v.fill(rt.v.rounded(12), rt.color.headerTint)), "combine");
return $__builder0$2;
}
export function Ctx_lsqArrow(self, a, b, color, width = 3.5) {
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
export function Ctx_lsqTag(self, text, point, anchor = rt.unit.center, color, size = 13) {
let resolved = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(size, "bold")), color);
let box = rt.measure(resolved, rt.size(220, 40));
let origin = rt.point((point.x - (box.width * anchor.x)), (point.y - (box.height * anchor.y)));
let frame = rt.rects.inset(((o, s) => rt.rect(o.x, o.y, s.width, s.height))(origin, box), (-3), (-1));
rt.ctx.fill(self, rt.paths.rounded(rt.paths.empty(), frame, 4), rt.alpha(rt.color.card, 0.85));
rt.ctx.text(self, resolved, point, anchor);
}
export function Ctx_lsqRightAngle(self, p, u, v, color, size = 10) {
let path = rt.paths.empty();
(path = rt.paths.move(path, rt.point((p.x + (u.dx * size)), (p.y + (u.dy * size)))));
(path = rt.paths.line(path, rt.point((p.x + ((u.dx + v.dx) * size)), (p.y + ((u.dy + v.dy) * size)))));
(path = rt.paths.line(path, rt.point((p.x + (v.dx * size)), (p.y + (v.dy * size)))));
rt.ctx.stroke(self, path, color, 2);
}
export const LsqPlane = rt.struct("LsqPlane", 'plain', [{ n: "origin" }, { n: "unit" }]);
export function LsqPlane_callAsFunction(self, x, y) {
return rt.point((self.origin.x + (self.unit * x)), (self.origin.y - (self.unit * y)));
}
export function LsqPlane_drawAxes(self, context, size) {
Ctx_seqLine(context, rt.point(6, self.origin.y), rt.point((size.width - 6), self.origin.y), rt.alpha(rt.color.tertiary, 0.7), 1.5);
Ctx_seqLine(context, rt.point(self.origin.x, 6), rt.point(self.origin.x, (size.height - 6)), rt.alpha(rt.color.tertiary, 0.7), 1.5);
}
export const LsqTankVisual = rt.struct("LsqTankVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }], { body: (self) => LsqTankVisual_body(self) });
export const LsqTankVisual_pairs = rt.lazy(() => [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]);
export function LsqTankVisual_body(self) {
let pair = rt.seq.at(LsqTankVisual_pairs(), Math.min(Math.max(self.choice, 0), (rt.seq.count(LsqTankVisual_pairs()) - 1)));
let first = rt.seq.at(lsqTankLevels(), pair[0]); let second = rt.seq.at(lsqTankLevels(), pair[1]);
let slope = ((second - first) / (pair[1] - pair[0]));
let start = (first - (slope * pair[0]));
let empty = ((-start) / slope);
let enough = (empty >= 5);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Gerade durch die Messungen der Wochen", "Line through the readings of weeks")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips(rt.seq.map(LsqTankVisual_pairs(), (($0) => rt.text(("" + rt.int($0[0]) + (" und ") + rt.int($0[1])), ("" + rt.int($0[0]) + (" and ") + rt.int($0[1]))))), rt.binding(self, "choice"));
let $__builder2 = SeqPlot(undefined, rt.text(("" + ("Vier Messungen und eine Gerade durch zwei davon. Sie erreicht null in Woche ") + lsqFixed(empty) + "."), ("" + ("Four readings and a line through two of them. It reaches zero in week ") + lsqFixed(empty) + ".")), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.3), 10.6, true), new rt.Range(0, 14.5, true), size);
Ctx_seqAxes(context, scale, [0, 2, 4, 6, 8, 10], [0, 5, 10], 0);
Ctx_seqLine(context, SeqScale_point(scale, 5, 0), SeqScale_point(scale, 5, 13), SeqColor_good(), undefined, true);
Ctx_lsqTag(context, rt.text("Schiff", "Ship"), rt.point(SeqScale_x_2(scale, 5), SeqScale_y_2(scale, 13.4)), undefined, SeqColor_good());
Ctx_seqLine(context, SeqScale_point(scale, 0, start), SeqScale_point(scale, empty, 0), SeqColor_marker(), 3.5);
$L1: for (const week of rt.iter(rt.seq.indices(lsqTankLevels()))) {

let used = ((week === pair[0]) || (week === pair[1]));
Ctx_seqDot(context, SeqScale_point(scale, week, rt.seq.at(lsqTankLevels(), week)), SeqColor_point(), 5, used);
}
Ctx_seqDot(context, SeqScale_point(scale, empty, 0), (enough ? SeqColor_good() : SeqColor_bad()), 6);
}));
let $__builder3 = SeqStatus((enough ? SeqStatus_Mood.good : SeqStatus_Mood.bad), (enough ? rt.text(("" + ("Diese Gerade sagt: leer in Woche ") + lsqFixed(empty) + (". Das Schiff käme rechtzeitig.")), ("" + ("This line says: empty in week ") + lsqFixed(empty) + (". The ship would arrive in time."))) : rt.text(("" + ("Diese Gerade sagt: leer schon in Woche ") + lsqFixed(empty) + (". Das Schiff käme zu spät.")), ("" + ("This line says: empty as early as week ") + lsqFixed(empty) + (". The ship would be too late.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export const LsqSquaresVisual = rt.struct("LsqSquaresVisual", 'view', [{ n: "start", w: 'State', d: () => 11.0 }, { n: "slope", w: 'State', d: () => (-1.5) }], { body: (self) => LsqSquaresVisual_body(self) });
export function LsqSquaresVisual_body(self) {
let c0 = (rt.round((self.start * 10)) / 10);
let c1 = (rt.round((self.slope * 10)) / 10);
let residuals = rt.seq.map(rt.seq.indices(lsqTankLevels()), (($0) => ((rt.seq.at(lsqTankLevels(), $0) - c0) - (c1 * $0))));
let sum = rt.seq.reduce(residuals, 0, (($0$2, $1) => ($0$2 + ($1 * $1))));
let best = (sum < 0.805);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Vier Messpunkte, eine Gerade und auf jedem Residuum ein Quadrat. Summe der Quadrate ") + lsqFixed(sum, 2) + "."), ("" + ("Four data points, a line and a square on each residual. Sum of squares ") + lsqFixed(sum, 2) + ".")), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.6), 3.9, true), new rt.Range(2.5, 13.6, true), size);
Ctx_seqAxes(context, scale, [0, 1, 2, 3], [4, 6, 8, 10, 12], 0);
$L1: for (const week of rt.iter(rt.seq.indices(residuals))) {

let t = week;
let data = SeqScale_point(scale, t, rt.seq.at(lsqTankLevels(), week));
let model = SeqScale_point(scale, t, (c0 + (c1 * t)));
let side = Math.abs((data.y - model.y));
let square = rt.rect(data.x, Math.min(data.y, model.y), side, side);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), square), rt.alpha(SeqColor_bad(), 0.28));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), square), SeqColor_bad(), 1.5);
}
Ctx_seqLine(context, SeqScale_point(scale, (-0.4), (c0 - (0.4 * c1))), SeqScale_point(scale, 3.6, (c0 + (3.6 * c1))), SeqColor_marker(), 3.5);
$L2: for (const week$2 of rt.iter(rt.seq.indices(lsqTankLevels()))) {

Ctx_seqDot(context, SeqScale_point(scale, week$2, rt.seq.at(lsqTankLevels(), week$2)), SeqColor_point(), 5);
}
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Orange Fläche S", "Orange area S")), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(lsqFixed(sum, 2)), rt.appFont(24, "display"))), (best ? rt.color.success : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Höhe am Anfang", "Level at the start"), ("c₀ = " + lsqFixed(c0)), rt.binding(self, "start"), new rt.Range(10, 13, true), 0.1);
let $__builder3 = SeqSlider(rt.text("Änderung pro Woche", "Change per week"), ("c₁ = " + lsqFixed(c1)), rt.binding(self, "slope"), new rt.Range((-3.5), (-1), true), 0.1);
let $__builder4;
if (best) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Kleiner geht es nicht: S = 0,8. Die Gerade geht durch keinen der vier Punkte.", "It cannot get smaller: S = 0.8. The line passes through none of the four points."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((sum < 1)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Unter 1, sehr gut. Es geht noch etwas besser. Hilft ein Regler allein nicht mehr, verstelle beide um einen Schritt.", "Below 1, very good. It can still get a little better. If one slider alone no longer helps, move both by one step."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Verändere immer nur einen Regler, bis S nicht mehr fällt. Dann den anderen, dann wieder den ersten.", "Move one slider until S stops falling. Then the other one, then the first again."));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "success", best, ((_u, now) => now));
return $__builder0$3;
}
export const LsqFloorVisual = rt.struct("LsqFloorVisual", 'view', [{ n: "first", w: 'State', d: () => 0.5 }, { n: "second", w: 'State', d: () => 0.5 }], { body: (self) => LsqFloorVisual_body(self) });
export function LsqFloorVisual_floor(c0, c1) {
return [((c0 + c1) * Math.sqrt(3.0)), (c1 * Math.sqrt(2.0))];
}
export function LsqFloorVisual_screen(u, v, h) {
let x = ((24 + (25 * u)) + (16 * v));
let y = ((192 - (33 * v)) - (46 * h));
return rt.point(x, y);
}
export function LsqFloorVisual_body(self) {
let c0 = self.first; let c1 = self.second;
let dot1 = ((9 - (3 * c0)) - (3 * c1));
let dot2 = ((11 - (3 * c0)) - (5 * c1));
let r = [(1 - c0), ((5 - c0) - c1), ((3 - c0) - (2 * c1))];
let length = Math.sqrt((((rt.seq.at(r, 0) * rt.seq.at(r, 0)) + (rt.seq.at(r, 1) * rt.seq.at(r, 1))) + (rt.seq.at(r, 2) * rt.seq.at(r, 2))));
let hit = ((Math.abs(dot1) < 0.01) && (Math.abs(dot2) < 0.01));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Der Spaltenraum als Ebene, darüber schwebt b. Abstand ") + lsqFixed(length, 2) + "."), ("" + ("The column space as a plane with b floating above it. Distance ") + lsqFixed(length, 2) + ".")), ((context, _u) => {
let plane = rt.paths.empty();
(plane = rt.paths.lines(plane, [LsqFloorVisual_screen((-0.4), (-0.5), 0), LsqFloorVisual_screen(9.8, (-0.5), 0), LsqFloorVisual_screen(9.8, 3.1, 0), LsqFloorVisual_screen((-0.4), 3.1, 0)]));
(plane = rt.paths.close(plane));
rt.ctx.fill(context, plane, rt.alpha(SeqColor_point(), 0.16));
rt.ctx.stroke(context, plane, rt.alpha(SeqColor_point(), 0.5), 1.5);
let zero = LsqFloorVisual_screen(0, 0, 0);
let a1 = LsqFloorVisual_floor(1, 0); let a2 = LsqFloorVisual_floor(0, 1); let at = LsqFloorVisual_floor(c0, c1); let foot = LsqFloorVisual_floor(2, 1);
let tip1 = LsqFloorVisual_screen(a1[0], a1[1], 0); let tip2 = LsqFloorVisual_screen(a2[0], a2[1], 0);
Ctx_lsqArrow(context, zero, tip1, SeqColor_point());
Ctx_lsqArrow(context, zero, tip2, SeqColor_point());
Ctx_seqLabel(context, "a₁", rt.point((tip1.x + 2), (tip1.y + 13)), undefined, SeqColor_point(), 13, true);
Ctx_seqLabel(context, "a₂", rt.point((tip2.x + 2), (tip2.y - 12)), undefined, SeqColor_point(), 13, true);
let top = LsqFloorVisual_screen(foot[0], foot[1], Math.sqrt(6.0));
let point = LsqFloorVisual_screen(at[0], at[1], 0);
Ctx_seqLine(context, point, top, (hit ? SeqColor_good() : SeqColor_bad()), 4);
if (hit) {
Ctx_lsqRightAngle(context, point, ({ dx: 1, dy: 0 }), ({ dx: 0, dy: (-1) }), SeqColor_good(), 13);
}
Ctx_seqDot(context, top, SeqColor_point(), 6);
Ctx_seqLabel(context, "b", rt.point(top.x, (top.y - 16)), undefined, SeqColor_point(), 15, true);
Ctx_seqDot(context, point, rt.color.navy, 7.5);
Ctx_seqDot(context, point, SeqColor_marker(), 6);
}));
let $__builder1 = SeqSlider(rt.text("Anteil von a₁", "Amount of a₁"), ("c₀ = " + lsqFixed(c0, 2)), rt.binding(self, "first"), new rt.Range(0, 3.5, true), 0.25);
let $__builder2 = SeqSlider(rt.text("Anteil von a₂", "Amount of a₂"), ("c₁ = " + lsqFixed(c1, 2)), rt.binding(self, "second"), new rt.Range(0, 2, true), 0.25);
let $__builder3 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = LsqValue(rt.text("Länge von r", "Length of r"), lsqFixed(length, 2), (hit ? rt.color.success : rt.color.orange));
let $__builder1$2 = LsqValue("⟨a₁, r⟩", rt.seqNumber(dot1), ((Math.abs(dot1) < 0.01) ? rt.color.success : rt.color.ink));
let $__builder2$2 = LsqValue("⟨a₂, r⟩", rt.seqNumber(dot2), ((Math.abs(dot2) < 0.01) ? rt.color.success : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder4;
if (hit) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Kürzer geht es nicht. Beide Skalarprodukte sind null: r steht senkrecht auf dem ganzen Boden.", "It cannot get shorter. Both dot products are zero: r is perpendicular to the whole floor."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if (((Math.abs(dot1) < 0.01) || (Math.abs(dot2) < 0.01))) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Ein Skalarprodukt ist null, das andere nicht. r steht erst auf einer der beiden Spalten senkrecht.", "One dot product is zero, the other is not. So far r is perpendicular to only one of the columns."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Schiebe den gelben Punkt, bis das orange Stück möglichst kurz ist. Beobachte dabei die beiden Skalarprodukte.", "Move the yellow point until the orange segment is as short as possible. Watch the two dot products."));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", hit, ((_u$2, now) => now));
return $__builder0$3;
}
export const LsqModelsVisual = rt.struct("LsqModelsVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }], { body: (self) => LsqModelsVisual_body(self) });
export const LsqModelsVisual_data = rt.lazy(() => [12, 15, 18, 19, 20.5, 20]);
export const LsqModelsVisual_models = rt.lazy(() => [[[(209.0 / 12)], 54.208], [[13.309524, 1.642857], 6.976], [[11.910714, 3.741071, (-0.419643)], 0.402], [[11.962302, 3.721561, (-0.565972), 0.081019, (-0.010417)], 0.358], [[12, (-0.691667), 7.020833, (-4.229167), 0.979167, (-0.079167)], 0]]);
export function LsqModelsVisual_value(coefficients, t) {
return rt.seq.reduce(rt.seq.reversed(coefficients), 0, (($0, $1) => (($0 * t) + $1)));
}
export function LsqModelsVisual_body(self) {
let index = Math.min(Math.max(self.choice, 0), (rt.seq.count(LsqModelsVisual_models()) - 1));
let model = rt.seq.at(LsqModelsVisual_models(), index);
let forecast = LsqModelsVisual_value(model[0], 6);
let $__builder0$3 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Konstante", "Constant"), rt.text("Gerade", "Line"), rt.text("Parabel", "Parabola"), rt.text("Grad 4", "Degree 4"), rt.text("Grad 5", "Degree 5")], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Sechs Temperaturen von 10 bis 15 Uhr mit Ausgleichskurve. Vorhersage für 16 Uhr: ") + lsqFixed(forecast) + (" Grad.")), ("" + ("Six temperatures from 10 to 15 o'clock with a fitted curve. Forecast for 16 o'clock: ") + lsqFixed(forecast) + (" degrees."))), ((context, size) => {
let scale = SeqScale(new rt.Range(9.7, 16.5, true), new rt.Range((-1), 26, true), size);
Ctx_seqAxes(context, scale, [10, 11, 12, 13, 14, 15, 16], [0, 10, 20], 0);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, 15.5), 0, (size.width - SeqScale_x_2(scale, 15.5)), (size.height - 20))), rt.alpha(rt.color.tertiary, 0.14));
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.stride(0.0, 6.0, 0.05, true), (($0) => SeqScale_point(scale, (10 + $0), LsqModelsVisual_value(model[0], $0))))));
rt.ctx.stroke(context, curve, SeqColor_marker(), rt.strokeStyle(3.5, "round", "round"));
$L1: for (const hour of rt.iter(rt.seq.indices(LsqModelsVisual_data()))) {

Ctx_seqDot(context, SeqScale_point(scale, (10 + hour), rt.seq.at(LsqModelsVisual_data(), hour)), SeqColor_point(), 5);
}
let end = SeqScale_point(scale, 16, forecast);
Ctx_seqDot(context, end, ((forecast < 10) ? SeqColor_bad() : SeqColor_good()), 6);
}));
let $__builder2$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = LsqValue(rt.text("Parameter", "Parameters"), ("" + rt.int(rt.seq.count(model[0]))));
let $__builder1$2 = LsqValue("S", lsqFixed(model[1], 2));
let $__builder2 = LsqValue(rt.text("Um 16 Uhr", "At 16:00"), (lsqFixed(forecast) + " °C"), ((forecast < 10) ? rt.color.orange : rt.color.ink));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = LsqModelsVisual_status(self, index);
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3);
}));
return $__builder0$3;
}
export function LsqModelsVisual_status(self, index) {
$W2: { const $s1 = index;
if (rt.eq(0, $s1)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Der Mittelwert. Er sieht nicht einmal, dass es wärmer wird.", "The mean. It does not even notice that it is getting warmer."));
break $W2; }
if (rt.eq(1, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Schon viel besser. Aber die Punkte biegen sich, die Gerade nicht. Sie steigt immer weiter.", "Much better. But the points bend and the line does not. It keeps rising."));
break $W2; }
if (rt.eq(2, $s1)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Drei Parameter, und S ist fast weg. Die Vorhersage klingt vernünftig.", "Three parameters and S has almost vanished. The forecast sounds reasonable."));
break $W2; }
if (rt.eq(3, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Zwei Parameter mehr, aber S fällt kaum noch. Der Aufwand lohnt sich nicht.", "Two more parameters, yet S hardly drops. Not worth it."));
break $W2; }
{
return SeqStatus(SeqStatus_Mood.bad, rt.text("S ist null, jeder Punkt getroffen. Und um 16 Uhr friert es fast. Glaubst du das?", "S is zero, every point is hit. And at 16:00 it is almost freezing. Do you believe that?"));
break $W2; }
}
}
export const LsqDigitsVisual = rt.struct("LsqDigitsVisual", 'view', [{ n: "exponent", w: 'State', d: () => 1.0 }], { body: (self) => LsqDigitsVisual_body(self) });
export function LsqDigitsVisual_power(n) {
return ("10" + rt.seq.joined(rt.seq.map(rt.int(n), (($0) => (rt.dictGet(rt.dict([["0", "⁰"], ["1", "¹"], ["2", "²"], ["3", "³"], ["4", "⁴"], ["5", "⁵"], ["6", "⁶"], ["7", "⁷"], ["8", "⁸"], ["9", "⁹"]]), $0) ?? "")))));
}
export function LsqDigitsVisual_body(self) {
let k = Math.trunc(self.exponent);
let direct = Math.max(0, (16 - k)); let normal = Math.max(0, (16 - (2 * k)));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.background(rt.v.padAll(rt.v.vstack(0, 14, (() => {
let $__builder0 = LsqDigitsVisual_row(self, rt.text("Direkt mit A", "Directly with A"), LsqDigitsVisual_power(k), direct);
let $__builder1 = LsqDigitsVisual_row(self, rt.text("Über AᵀA", "Via AᵀA"), LsqDigitsVisual_power((2 * k)), normal);
return rt.v.block($__builder0, $__builder1);
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder1$2 = SeqSlider(rt.text("Kondition von A", "Condition of A"), ("κ₂(A) = " + LsqDigitsVisual_power(k)), rt.binding(self, "exponent"), new rt.Range(0, 12, true));
let $__builder2;
if ((normal === 0)) {
let $__builder3 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Über AᵀA ist keine Ziffer mehr sicher. Der direkte Weg hat noch etwa ") + rt.int(direct) + "."), ("" + ("Via AᵀA no digit is reliable any more. The direct route still has about ") + rt.int(direct) + ".")));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, rt.v.either(0, $__builder4));
} else if ((k === 0)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Kondition 1, das ist der beste Fall. Beide Wege behalten alle Ziffern.", "Condition 1 is the best case. Both routes keep all digits."));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(0, rt.v.either(1, $__builder6));
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Der direkte Weg verliert etwa ") + rt.int(k) + (" von 16 Ziffern, der Weg über AᵀA etwa ") + rt.int((2 * k)) + "."), ("" + ("The direct route loses about ") + rt.int(k) + (" of 16 digits, the route via AᵀA about ") + rt.int((2 * k)) + ".")));
let $__builder8 = $__builder7;
$__builder2 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
})), "selection", k);
return $__builder0$3;
}
export function LsqDigitsVisual_row(self, title, condition, digits) {
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.vstack(0, 6, (() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(15, "bold")), rt.color.ink);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((rt.text("Kondition ", "condition ") + condition)), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = rt.v.hstack(undefined, 3, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 16, false), (($k1) => $k1), ((index) => {
let $__builder0$3 = rt.v.frame(rt.v.fill(rt.v.rounded(3), ((index < digits) ? SeqColor_good() : rt.alpha(SeqColor_bad(), 0.3))), undefined, 26);
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder2$2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("etwa ") + rt.int(digits) + (" richtige Ziffern")), ("" + ("about ") + rt.int(digits) + (" correct digits")))), rt.appFont(13, "semibold")), ((digits === 0) ? rt.color.orange : rt.color.secondary));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
})), "ignore"), rt.text(("" + title + (": etwa ") + rt.int(digits) + (" von 16 Ziffern")), ("" + title + (": about ") + rt.int(digits) + (" of 16 digits"))));
}
export const LsqTurnVisual = rt.struct("LsqTurnVisual", 'view', [{ n: "degrees", w: 'State', d: () => 0.0 }], { body: (self) => LsqTurnVisual_body(self) });
export function LsqTurnVisual_body(self) {
let exact = Math.atan2(3, 4);
let hit = (Math.trunc(rt.round(self.degrees)) === 37);
let angle = (hit ? exact : ((self.degrees * Math.PI) / 180));
let c = Math.cos(angle); let s = Math.sin(angle);
let a = [((4 * c) + (3 * s)), ((3 * c) - (4 * s))];
let b = [((4.5 * c) + (6.5 * s)), ((6.5 * c) - (4.5 * s))];
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Zwei Pfeile, um ") + rt.int(Math.trunc(self.degrees)) + (" Grad gedreht: a = ") + lsqPair(a[0], a[1]) + (", b = ") + lsqPair(b[0], b[1]) + "."), ("" + ("Two arrows turned by ") + rt.int(Math.trunc(self.degrees)) + (" degrees: a = ") + lsqPair(a[0], a[1]) + (", b = ") + lsqPair(b[0], b[1]) + ".")), ((context, size) => {
let plane = LsqPlane(rt.point(26, 206), 28);
LsqPlane_drawAxes(plane, context, size);
let along = LsqPlane_callAsFunction(plane, (a[0] * 1.9), (a[1] * 1.9));
Ctx_seqLine(context, LsqPlane_callAsFunction(plane, 0, 0), along, rt.alpha(SeqColor_point(), 0.35), 2, true);
let tipA = LsqPlane_callAsFunction(plane, a[0], a[1]); let tipB = LsqPlane_callAsFunction(plane, b[0], b[1]);
if (hit) {
Ctx_seqLine(context, LsqPlane_callAsFunction(plane, b[0], 0), tipB, SeqColor_bad(), 4);
Ctx_lsqTag(context, rt.text("2,5", "2.5"), rt.point((tipB.x + 6), ((tipB.y + LsqPlane_callAsFunction(plane, b[0], 0).y) / 2)), rt.unit.leading, SeqColor_bad());
Ctx_lsqTag(context, rt.text("7,5", "7.5"), rt.point(LsqPlane_callAsFunction(plane, b[0], 0).x, (LsqPlane_callAsFunction(plane, 0, 0).y + 14)), undefined, SeqColor_good());
Ctx_lsqTag(context, "5", rt.point(tipA.x, (tipA.y + 14)), undefined, SeqColor_point());
}
Ctx_lsqArrow(context, LsqPlane_callAsFunction(plane, 0, 0), tipB, rt.color.ink);
Ctx_lsqArrow(context, LsqPlane_callAsFunction(plane, 0, 0), tipA, SeqColor_point(), 4.5);
Ctx_lsqTag(context, "b", rt.point((tipB.x - 6), (tipB.y - 13)), undefined, rt.color.ink, 15);
Ctx_lsqTag(context, "a", rt.point((tipA.x + ((a[1] < (-0.05)) ? 10 : (-8))), (tipA.y - 15)), undefined, SeqColor_point(), 15);
}));
let $__builder1 = SeqSlider(rt.text("Drehung im Uhrzeigersinn", "Clockwise turn"), ("" + rt.int(Math.trunc(self.degrees)) + ("°")), rt.binding(self, "degrees"), new rt.Range(0, 50, true));
let $__builder2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = LsqValue(rt.text("a, Länge 5", "a, length 5"), lsqPair(a[0], a[1]), (hit ? rt.color.success : SeqColor_point()));
let $__builder1$2 = LsqValue(rt.text(("" + ("b, Länge ") + lsqFixed(Math.sqrt(62.5))), ("" + ("b, length ") + lsqFixed(Math.sqrt(62.5)))), lsqPair(b[0], b[1]));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3;
if (hit) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("Jetzt kannst du es ablesen: 5x = 7,5 ergibt x = 1,5. Die 2,5 nach oben erreicht kein Vielfaches von a.", "Now you can read it off: 5x = 7.5 gives x = 1.5. No multiple of a reaches the 2.5 above."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((self.degrees < 37)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Die Koordinaten ändern sich, die Längen nicht. Dreh weiter, bis a waagerecht liegt.", "The coordinates change, the lengths do not. Keep turning until a is horizontal."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Zu weit, a zeigt schon nach unten. Die Längen sind trotzdem noch dieselben.", "Too far, a already points downwards. Still, the lengths are unchanged."));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", hit, ((_u, now) => now));
return $__builder0$3;
}
export const LsqLossVisual = rt.struct("LsqLossVisual", 'view', [{ n: "step", w: 'State', d: () => 0.0 }, { n: "twice", w: 'State', d: () => false }], { body: (self) => LsqLossVisual_body(self) });
export const LsqLossVisual_cases = rt.lazy(() => [[1, [0.64, (-0.48)]], [0.5, [0.32, (-0.24)]], [0.2, [0.13, (-0.1)]], [0.1, [0.06, (-0.05)]], [0.05, [0.03, (-0.02)]], [0.03, [0.02, (-0.02)]], [0.01, [0, (-0.01)]]]);
export function LsqLossVisual_body(self) {
let index = Math.min(Math.max(Math.trunc(self.step), 0), (rt.seq.count(LsqLossVisual_cases()) - 1));
let item = rt.seq.at(LsqLossVisual_cases(), index);
let again = self.twice;
let shadow = ((0.6 * item[1][0]) + (0.8 * item[1][1]));
let restX = (again ? (item[1][0] - (0.6 * shadow)) : item[1][0]);
let restY = (again ? (item[1][1] - (0.8 * shadow)) : item[1][1]);
let length = Math.max(Math.sqrt(((restX * restX) + (restY * restY))), 1e-9);
let q = [(restX / length), (restY / length)];
let cosine = Math.min(1, Math.max((-1), ((0.6 * q[0]) + (0.8 * q[1]))));
let angle = ((Math.acos(cosine) * 180) / Math.PI);
let good = (Math.abs((angle - 90)) < 0.5);
let fineBefore = (Math.abs(shadow) < 1e-9);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(240, rt.text(("" + ("Pfeile q1 und q2 der Länge 1, Winkel ") + rt.int(Math.trunc(rt.round(angle))) + (" Grad")), ("" + ("Arrows q1 and q2 of length 1, angle ") + rt.int(Math.trunc(rt.round(angle))) + (" degrees"))), ((context, size) => {
let plane = LsqPlane(rt.point((size.width * 0.42), 118), 92);
LsqPlane_drawAxes(plane, context, size);
Ctx_seqLine(context, LsqPlane_callAsFunction(plane, 0, 0), LsqPlane_callAsFunction(plane, 0.8, (-0.6)), SeqColor_good(), 2.5, true);
Ctx_lsqArrow(context, LsqPlane_callAsFunction(plane, 0, 0), LsqPlane_callAsFunction(plane, 0.6, 0.8), SeqColor_point());
Ctx_lsqArrow(context, LsqPlane_callAsFunction(plane, 0, 0), LsqPlane_callAsFunction(plane, q[0], q[1]), (good ? SeqColor_good() : SeqColor_bad()));
let from = Math.atan2(0.8, 0.6); let to = (from - ((angle * Math.PI) / 180));
let arc = rt.paths.empty();
(arc = rt.paths.lines(arc, rt.seq.map(new rt.Range(0, 30, true), ((i) => {
let phi = (from + (((to - from) * i) / 30));
return LsqPlane_callAsFunction(plane, (0.28 * Math.cos(phi)), (0.28 * Math.sin(phi)));
}))));
rt.ctx.stroke(context, arc, (good ? SeqColor_good() : SeqColor_bad()), 2);
let middle = (from - ((angle * Math.PI) / 360));
Ctx_lsqTag(context, ("" + rt.int(Math.trunc(rt.round(angle))) + ("°")), LsqPlane_callAsFunction(plane, (0.47 * Math.cos(middle)), (0.47 * Math.sin(middle))), undefined, (good ? SeqColor_good() : SeqColor_bad()), 14);
Ctx_lsqTag(context, "q₁", LsqPlane_callAsFunction(plane, (0.6 + 0.12), (0.8 + 0.02)), undefined, SeqColor_point(), 15);
Ctx_lsqTag(context, "q₂", LsqPlane_callAsFunction(plane, (q[0] * 1.15), (q[1] * 1.15)), undefined, (good ? SeqColor_good() : SeqColor_bad()), 15);
if ((!good)) {
Ctx_lsqTag(context, rt.text("so wäre es richtig", "this would be correct"), LsqPlane_callAsFunction(plane, 0.86, (-0.6)), rt.unit.leading, SeqColor_good(), 12);
}
}));
let $__builder1 = SeqSlider(rt.text("Unterschied der Spalten", "Difference of the columns"), ("ε = " + rt.seqNumber(item[0])), rt.binding(self, "step"), new rt.Range(0, (rt.seq.count(LsqLossVisual_cases()) - 1), true));
let $__builder2 = SeqChips([rt.text("einmal abziehen", "subtract once"), rt.text("zweimal abziehen", "subtract twice")], ({ get: (() => (self.twice ? 1 : 0)), set: (($0) => self.twice = ($0 === 1)) }));
let $__builder3;
if ((again && fineBefore)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("Hier war der Winkel schon nach einmal Abziehen richtig. Der zweite Durchgang ändert nichts. Mach ε kleiner.", "Here the angle was already right after subtracting once. The second pass changes nothing. Make ε smaller."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if (again) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Der zweite Durchgang entfernt den Schatten, den die Rundung übrig gelassen hat. Jetzt sind es wieder 90°.", "The second pass removes the shadow that rounding left behind. Now it is 90° again."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else if (good) {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text("Noch ist der Winkel in Ordnung. Schiebe weiter, a₂ rückt dann näher an a₁.", "The angle is still fine. Keep sliding, a₂ moves closer to a₁."));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, rt.v.either(0, $__builder9));
} else {
let $__builder10 = SeqStatus(((angle > 100) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((angle > 100) ? rt.text(("" + rt.int(Math.trunc(rt.round(angle))) + ("° statt 90°. Vom Rest sind fast nur Rundungsfehler übrig. Probiere jetzt „zweimal abziehen“.")), ("" + rt.int(Math.trunc(rt.round(angle))) + ("° instead of 90°. Almost nothing but rounding errors is left. Now try “subtract twice”."))) : rt.text(("" + ("Der Winkel ist schon ") + rt.int(Math.trunc(rt.round(angle))) + ("°. Die vorderen Ziffern löschen sich aus.")), ("" + ("The angle is already ") + rt.int(Math.trunc(rt.round(angle))) + ("°. The leading digits cancel.")))));
let $__builder11 = $__builder10;
$__builder3 = rt.v.either(1, rt.v.either(1, $__builder11));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export const LsqMirrorVisual = rt.struct("LsqMirrorVisual", 'view', [{ n: "degrees", w: 'State', d: () => 80.0 }], { body: (self) => LsqMirrorVisual_body(self) });
export function LsqMirrorVisual_body(self) {
let turn = Math.trunc(rt.round(self.degrees));
let half = (Math.atan2(4, 3) / 2);
let right = (turn === 27); let left = (turn === 117);
let theta = (right ? half : (left ? (half + (Math.PI / 2)) : ((self.degrees * Math.PI) / 180)));
let c2 = Math.cos((2 * theta)); let s2 = Math.sin((2 * theta));
let image = [((3 * c2) + (4 * s2)), ((3 * s2) - (4 * c2))];
let v = [(3 - image[0]), (4 - image[1])];
let hit = (right || left);
let onMirror = (((v[0] * v[0]) + (v[1] * v[1])) < 2);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(270, rt.text(("" + ("Pfeil w = (3, 4), Spiegel bei ") + rt.int(turn) + (" Grad, Spiegelbild ") + lsqPair(image[0], image[1])), ("" + ("Arrow w = (3, 4), mirror at ") + rt.int(turn) + (" degrees, image ") + lsqPair(image[0], image[1]))), ((context, size) => {
let plane = LsqPlane(rt.point((size.width / 2), 135), 21);
LsqPlane_drawAxes(plane, context, size);
let zero = LsqPlane_callAsFunction(plane, 0, 0);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((zero.x - 105), (zero.y - 105), 210, 210)), rt.alpha(rt.color.tertiary, 0.35), rt.strokeStyle(1, undefined, undefined, undefined, [3, 4]));
Ctx_seqLine(context, LsqPlane_callAsFunction(plane, ((-5.2) * Math.cos(theta)), ((-5.2) * Math.sin(theta))), LsqPlane_callAsFunction(plane, (5.2 * Math.cos(theta)), (5.2 * Math.sin(theta))), rt.color.secondary, 5);
Ctx_lsqArrow(context, LsqPlane_callAsFunction(plane, image[0], image[1]), LsqPlane_callAsFunction(plane, 3, 4), SeqColor_marker(), 3);
Ctx_lsqArrow(context, zero, LsqPlane_callAsFunction(plane, 3, 4), SeqColor_point());
Ctx_lsqArrow(context, zero, LsqPlane_callAsFunction(plane, image[0], image[1]), (hit ? SeqColor_good() : SeqColor_bad()));
Ctx_lsqTag(context, "w", LsqPlane_callAsFunction(plane, 3.45, 4.35), undefined, SeqColor_point(), 15);
if ((((v[0] * v[0]) + (v[1] * v[1])) > 9)) {
let along = 0.3;
Ctx_lsqTag(context, "v", LsqPlane_callAsFunction(plane, (image[0] + (along * v[0])), (image[1] + (along * v[1]))), undefined, rt.color.ink, 14);
}
let far = (onMirror ? 0.55 : (5.8 / 5));
Ctx_lsqTag(context, rt.text("Bild", "image"), (hit ? LsqPlane_callAsFunction(plane, (image[0] * 0.86), (-0.8)) : LsqPlane_callAsFunction(plane, (image[0] * far), (image[1] * far))), undefined, (hit ? SeqColor_good() : SeqColor_bad()));
}));
let $__builder1 = SeqSlider(rt.text("Spiegel drehen", "Turn the mirror"), ("" + rt.int(turn) + ("°")), rt.binding(self, "degrees"), new rt.Range(0, 180, true));
let $__builder2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = LsqValue(rt.text("Spiegelbild", "Image"), lsqPair(image[0], image[1]), (hit ? rt.color.success : rt.color.orange));
let $__builder1$2 = LsqValue(rt.text("v = w − Bild", "v = w − image"), lsqPair(v[0], v[1]));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3;
if (left) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text("Getroffen: Das Bild ist (−5, 0) und v = (8, 4). Diesen Spiegel nimmt der Computer. Warum, kommt gleich.", "Hit: the image is (−5, 0) and v = (8, 4). This is the mirror computers use. The reason follows soon."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if (right) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, rt.text("Getroffen: Das Bild ist (5, 0) und v = (−2, 4). Es gibt noch einen zweiten Spiegel, der auch passt.", "Hit: the image is (5, 0) and v = (−2, 4). There is a second mirror that works as well."));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else if (onMirror) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Hier liegt w fast im Spiegel. Das Bild landet nah bei w, und v ist kurz. Dreh weiter.", "Here w lies almost in the mirror. The image lands close to w and v is short. Keep turning."));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, rt.v.either(0, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Das Bild bleibt auf dem Kreis, denn die Länge 5 ändert sich nicht. Die zweite Koordinate soll null werden.", "The image stays on the circle because the length 5 never changes. The second coordinate should become zero."));
let $__builder11 = $__builder10;
$__builder3 = rt.v.either(1, rt.v.either(1, $__builder11));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", hit, ((_u, now) => now));
return $__builder0$3;
}
