// Erzeugt mit `npm run port-visuals` aus LessonMatrixVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const MatCity_weekday = rt.lazy(() => [[0.6, 0.1, 0.1], [0.3, 0.7, 0.3], [0.1, 0.2, 0.6]]);
export const MatCity_sunday = rt.lazy(() => [[0.3, 0.2, 0.2], [0.2, 0.4, 0.1], [0.5, 0.4, 0.7]]);
export function MatCity_names() {
return [rt.text("Bahnhof", "Station"), "Uni", rt.text("See", "Lake")];
}
export function MatCity_from() {
return [rt.text("vom Bahnhof", "from the station"), rt.text("von der Uni", "from Uni"), rt.text("vom See", "from the lake")];
}
export function MatCity_to() {
return [rt.text("zum Bahnhof", "to the station"), rt.text("zur Uni", "to Uni"), rt.text("zum See", "to the lake")];
}
export function MatCity_at() {
return [rt.text("am Bahnhof", "at the station"), rt.text("an der Uni", "at Uni"), rt.text("am See", "at the lake")];
}
export function MatCity_times(m, x) {
return rt.seq.map(m, ((row) => rt.seq.reduce(rt.seq.zip(row, x), 0, (($0, $1) => ($0 + ($1[0] * $1[1]))))));
}
export function MatCity_product(a, b) {
return rt.seq.map(a, ((row) => rt.seq.map(rt.seq.indices(rt.seq.at(b, 0)), ((j) => rt.seq.reduce(rt.seq.indices(row), 0, (($0, $1) => ($0 + (rt.seq.at(row, $1) * rt.seq.at(rt.seq.at(b, $1), j)))))))));
}
export function MatCity_power(m, n) {
let unit = rt.seq.map(rt.seq.indices(m), ((i) => rt.seq.map(rt.seq.indices(m), (($0) => ((i === $0) ? 1 : 0)))));
return rt.seq.reduce(new rt.Range(0, n, false), unit, ((result, _u) => MatCity_product(result, m)));
}
export const MatParens = rt.struct("MatParens", 'shape', [], { path: (self, rect) => MatParens_path(self, rect) });
export function MatParens_path(self, r) {
let p = rt.paths.empty();
let bow = 7;
(p = rt.paths.move(p, rt.point((r.x + bow), r.y)));
(p = rt.paths.quad(p, rt.point((r.x + bow), ((r) => r.y + r.height)(r)), rt.point((r.x - bow), ((r) => r.y + r.height / 2)(r))));
(p = rt.paths.move(p, rt.point((((r) => r.x + r.width)(r) - bow), r.y)));
(p = rt.paths.quad(p, rt.point((((r) => r.x + r.width)(r) - bow), ((r) => r.y + r.height)(r)), rt.point((((r) => r.x + r.width)(r) + bow), ((r) => r.y + r.height / 2)(r))));
return p;
}
export const MatGrid = rt.struct("MatGrid", 'view', [{ n: "entries" }, { n: "cell", d: () => rt.size(44, 32) }, { n: "fontSize", d: () => 16 }, { n: "tint", d: () => ((_u, _u$2) => null) }], { body: (self) => MatGrid_body(self) });
export function MatGrid_body(self) {
let $__builder0$5 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.overlay(rt.v.pad(rt.v.pad(rt.v.vstack(undefined, 3, (() => {
let $__builder0$4 = rt.v.each(rt.seq.indices(self.entries), (($k1) => $k1), ((i) => {
let $__builder0$3 = rt.v.hstack(undefined, 3, (() => {
let $__builder0$2 = rt.v.each(rt.seq.indices(rt.seq.at(self.entries, i)), (($k2) => $k2), ((j) => {
let color = self.tint(i, j);
let $__builder0 = rt.v.background(rt.v.frame(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.seq.at(rt.seq.at(self.entries, i), j)), rt.appFont(self.fontSize, (rt.eq(color, null) ? "semibold" : "bold")))), rt.color.ink), 1), 0.7), self.cell.width, self.cell.height), rt.v.fill(rt.v.rounded(7), rt.alpha((color ?? rt.color.clear), (rt.eq(color, SeqColor_marker()) ? 0.6 : 0.28))));
return $__builder0;
}));
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
})), "horizontal", 9), "vertical", 3), rt.v.stroke(MatParens(), rt.color.ink, rt.strokeStyle(1.8, "round"))), "ignore"), rt.seq.joined(rt.seq.map(self.entries, (($0) => rt.seq.joined($0, ", "))), "; "));
return $__builder0$5;
}
export function matArrow(context, a, b, color, width = 3) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 3))) {
return Ctx_seqDot(context, b, color, 4);
}
let ex = (dx / length); let ey = (dy / length);
let head = Math.min((6 + (1.6 * width)), (length * 0.6));
let base = rt.point((b.x - (head * ex)), (b.y - (head * ey)));
Ctx_seqLine(context, a, base, color, width);
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, b));
(tip = rt.paths.line(tip, rt.point((base.x - ((ey * head) * 0.5)), (base.y + ((ex * head) * 0.5)))));
(tip = rt.paths.line(tip, rt.point((base.x + ((ey * head) * 0.5)), (base.y - ((ex * head) * 0.5)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(context, tip, color);
}
export function matCaption(text) {
return rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(13, "semibold")), rt.color.secondary), false, true);
}
export const MatBikesVisual = rt.struct("MatBikesVisual", 'view', [{ n: "day", w: 'State', d: () => 0 }], { body: (self) => MatBikesVisual_body(self) });
export const MatBikesVisual_lastDay = rt.lazy(() => 14);
export function MatBikesVisual_counts(self, n) {
return MatCity_times(MatCity_power(MatCity_weekday(), n), [100, 0, 0]);
}
export function MatBikesVisual_whole(self, value) {
return rt.seqNumber(rt.round((value + 1e-9)), 0);
}
export function MatBikesVisual_body(self) {
let now = MatBikesVisual_counts(self, self.day);
let before = MatBikesVisual_counts(self, Math.max(0, (self.day - 1)));
let moving = rt.seq.reduce(new rt.Range(0, 3, false), 0, (($0, $1) => ($0 + (rt.seq.at(before, $1) * (1 - rt.seq.at(rt.seq.at(MatCity_weekday(), $1), $1))))));
let names = MatCity_names();
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(250, (rt.text(("" + ("Tag ") + rt.int(self.day) + (": ")), ("" + ("Day ") + rt.int(self.day) + (": "))) + rt.seq.joined(rt.seq.map(new rt.Range(0, 3, false), (($0$2) => ("" + rt.seq.at(names, $0$2) + (" ") + MatBikesVisual_whole(self, rt.seq.at(now, $0$2))))), ", ")), ((context, size) => {
let spots = [rt.point((size.width * 0.5), 52), rt.point(62, (size.height - 60)), rt.point((size.width - 62), (size.height - 60))];
if ((self.day > 0)) {
$L1: for (const j of rt.iter(new rt.Range(0, 3, false))) {

$L2: for (const i of rt.iter(new rt.Range(0, 3, false))) {
 if (!((i !== j))) continue;
let amount = (rt.seq.at(rt.seq.at(MatCity_weekday(), i), j) * rt.seq.at(before, j));
if (!((amount >= 0.5))) {
continue $L2;
}
let a = rt.seq.at(spots, j); let b = rt.seq.at(spots, i);
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
let ex = (dx / length); let ey = (dy / length);
let shift = 8;
let start = rt.point(((a.x + (45 * ex)) - (shift * ey)), ((a.y + (45 * ey)) + (shift * ex)));
let stop = rt.point(((b.x - (45 * ex)) - (shift * ey)), ((b.y - (45 * ey)) + (shift * ex)));
matArrow(context, start, stop, SeqColor_marker(), (1.5 + (amount / 7)));
let middle = rt.point((((start.x + stop.x) / 2) - (15 * ey)), (((start.y + stop.y) / 2) + (13 * ex)));
Ctx_seqLabel(context, MatBikesVisual_whole(self, amount), middle, undefined, rt.color.ink, 13, true);
}
}
}
$L3: for (const i$2 of rt.iter(new rt.Range(0, 3, false))) {

let radius = 38;
let p = rt.seq.at(spots, i$2);
let disc = rt.rect((p.x - radius), (p.y - radius), (2 * radius), (2 * radius));
rt.ctx.fill(context, rt.paths.ellipse(rt.paths.empty(), disc), rt.color.card);
let level = context;
(level = rt.ctx.clip(level, rt.paths.ellipse(rt.paths.empty(), disc)));
let height = (((2 * radius) * rt.seq.at(now, i$2)) / 100);
rt.ctx.fill(level, rt.paths.rect(rt.paths.empty(), rt.rect(disc.x, (((r) => r.y + r.height)(disc) - height), (2 * radius), height)), rt.alpha(SeqColor_point(), 0.4));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), disc), SeqColor_point(), 2.5);
Ctx_seqLabel(context, MatBikesVisual_whole(self, rt.seq.at(now, i$2)), rt.point(p.x, (p.y - 5)), undefined, rt.color.ink, 22, true);
Ctx_seqLabel(context, rt.seq.at(names, i$2), rt.point(p.x, (p.y + 15)), undefined, rt.color.ink, 12, true);
}
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(((self.day === 0) ? rt.text("Tag 0, Eröffnung", "Day 0, opening") : rt.text(("" + ("Morgen von Tag ") + rt.int(self.day)), ("" + ("Morning of day ") + rt.int(self.day))))), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = null;
if ((self.day > 0)) {
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + MatBikesVisual_whole(self, moving) + (" umgezogen")), ("" + MatBikesVisual_whole(self, moving) + (" moved")))), rt.appFont(15, "bold")), rt.color.ink);
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe($__builder4);
} else {
$__builder2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Einen Tag weiter", "Next day"), "bicycle", (self.day < MatBikesVisual_lastDay()), (() => self.day = Math.min((self.day + 1), MatBikesVisual_lastDay())));
let $__builder1$3 = null;
if ((self.day > 0)) {
let $__builder2$2 = SeqResetButton((() => self.day = 0));
let $__builder3$2 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder3$3 = SeqStatus(SeqStatus_Mood.neutral, ((self.day === 0) ? rt.text("Alle 100 Räder stehen am Bahnhof. Wird er sich ganz leeren?", "All 100 bikes are at the station. Will it empty completely?") : ((self.day < 5) ? rt.text("Die Pfeile zeigen, wie viele Räder seit gestern wohin gewandert sind. Noch ändert sich viel.", "The arrows show how many bikes have moved where since yesterday. A lot is still changing.") : ((self.day < 9) ? rt.text("Die Zahlen an den Stationen ändern sich kaum noch.", "The numbers at the stations hardly change any more.") : rt.text("Jeden Tag ziehen 35 Räder um, und trotzdem stehen an jeder Station so viele wie gestern. Wie kann das sein?", "Every day 35 bikes move, and yet every station has as many as yesterday. How can that be?")))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$3, $__builder3$3);
})), "light", self.day);
return $__builder0$4;
}
export const MatBalanceVisual = rt.struct("MatBalanceVisual", 'view', [{ n: "station", w: 'State', d: () => 50.0 }, { n: "uni", w: 'State', d: () => 30.0 }], { body: (self) => MatBalanceVisual_body(self) });
export function MatBalanceVisual_today(self) {
return [self.station, self.uni, ((100 - self.station) - self.uni)];
}
export function MatBalanceVisual_body(self) {
let x = MatBalanceVisual_today(self);
let y = MatCity_times(MatCity_weekday(), x);
let change = rt.seq.map(new rt.Range(0, 3, false), (($0) => (rt.seq.at(y, $0) - rt.seq.at(x, $0))));
let done = rt.seq.every(change, (($0$2) => (Math.abs($0$2) < 1e-9)));
let $__builder0$5 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0$3 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(0, 10, (() => {
let $__builder0$2 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((i) => {
let $__builder0 = MatBalanceVisual_row(self, i, x, rt.seq.at(y, i));
return $__builder0;
}));
return $__builder0$2;
})), 12), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder1 = SeqSlider(rt.text("Heute am Bahnhof", "Today at the station"), rt.seqNumber(rt.seq.at(x, 0), 0), ({ get: (() => self.station), set: (($0$3) => {
self.station = $0$3;
self.uni = Math.min(self.uni, (100 - $0$3));
}) }), new rt.Range(0, 100, true), 5);
let $__builder2 = SeqSlider(rt.text("Heute an der Uni", "Today at Uni"), rt.seqNumber(rt.seq.at(x, 1), 0), ({ get: (() => self.uni), set: (($0$4) => {
self.uni = $0$4;
self.station = Math.min(self.station, (100 - $0$4));
}) }), new rt.Range(0, 100, true), 5);
let $__builder3 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$4 = rt.v.color(rt.v.font(rt.v.text(rt.text("Der Rest steht am See", "The rest is at the lake")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2$2 = rt.v.color(rt.v.font(rt.v.text(rt.seqNumber(rt.seq.at(x, 2), 0)), rt.appFont(15, "bold")), rt.color.ink);
return rt.v.block($__builder0$4, $__builder1$2, $__builder2$2);
}));
let $__builder4;
if (done) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Gefunden: 20, 50 und 30. Morgen stehen an jeder Station so viele Räder wie heute, obwohl 35 umgezogen sind.", "Found it: 20, 50 and 30. Tomorrow every place has as many bikes as today, although 35 have moved."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let worst = (rt.seq.maxBy(new rt.Range(0, 3, false), (($0$5, $1) => (Math.abs(rt.seq.at(change, $0$5)) < Math.abs(rt.seq.at(change, $1))))) ?? 0);
let amount = rt.seqNumber(Math.abs(rt.seq.at(change, worst)), 1);
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, ((rt.seq.at(change, worst) > 0) ? rt.text(("" + ("Am meisten ändert sich ") + rt.seq.at(MatCity_at(), worst) + (": ") + amount + (" kommen dazu. Stell dort heute mehr Räder hin.")), ("" + ("The biggest change is ") + rt.seq.at(MatCity_at(), worst) + (": plus ") + amount + (". Put more bikes there today."))) : rt.text(("" + ("Am meisten ändert sich ") + rt.seq.at(MatCity_at(), worst) + (": ") + amount + (" gehen verloren. Stell dort heute weniger Räder hin.")), ("" + ("The biggest change is ") + rt.seq.at(MatCity_at(), worst) + (": minus ") + amount + (". Put fewer bikes there today.")))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0$3, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", done, ((_u, now) => now)), "selection", (self.station + (1000 * self.uni)));
return $__builder0$5;
}
export function MatBalanceVisual_row(self, i, x, result) {
let change = (result - rt.seq.at(x, i));
let same = (Math.abs(change) < 1e-9);
let terms = rt.seq.joined(rt.seq.map(new rt.Range(0, 3, false), (($0) => ((rt.seqNumber(rt.seq.at(rt.seq.at(MatCity_weekday(), i), $0), 1) + " · ") + rt.seqNumber(rt.seq.at(x, $0), 0)))), " + ");
return rt.v.a11yChildren(rt.v.vstack(0, 2, (() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text((rt.text("Morgen ", "Tomorrow ") + rt.seq.at(MatCity_at(), i))), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((same ? rt.text("wie heute", "as today") : (((change > 0) ? "+" : "") + rt.seqNumber(change, 1)))), rt.appFont(13, "bold")), (same ? SeqColor_good() : SeqColor_bad()));
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$3 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.hstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.color(rt.v.font(rt.v.text(terms), rt.appFont(15, "medium")), rt.color.ink);
let $__builder1$2 = rt.v.spacer(2);
let $__builder2$2 = rt.v.color(rt.v.font(rt.v.text(("= " + rt.seqNumber(result, 1))), rt.appFont(17, "bold")), rt.color.ink);
return rt.v.block($__builder0$3, $__builder1$2, $__builder2$2);
}))), 1), 0.8);
return rt.v.block($__builder0$2, $__builder1$3);
})), "combine");
}
export const MatReachVisual = rt.struct("MatReachVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "x1", w: 'State', d: () => 1.0 }, { n: "x2", w: 'State', d: () => 0.5 }], { body: (self) => MatReachVisual_body(self) });
export const MatReachVisual_Goal = rt.struct("MatReachVisual_Goal", 'plain', [{ n: "title" }, { n: "a1" }, { n: "a2" }, { n: "b" }]);
export const MatReachVisual_goals = rt.lazy(() => [MatReachVisual_Goal("\\(\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix} x = \\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix}\\)", [2, 1], [1, 2], [4, 5]), MatReachVisual_Goal("\\(\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix} x = \\begin{pmatrix} 3 \\\\ 6 \\end{pmatrix}\\)", [1, 2], [2, 4], [3, 6]), MatReachVisual_Goal("\\(\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix} x = \\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix}\\)", [1, 2], [2, 4], [4, 5])]);
export function MatReachVisual_body(self) {
let goal = rt.seq.at(MatReachVisual_goals(), self.choice);
let first = [(self.x1 * goal.a1[0]), (self.x1 * goal.a1[1])];
let tip = [(first[0] + (self.x2 * goal.a2[0])), (first[1] + (self.x2 * goal.a2[1]))];
let hit = ((Math.abs((tip[0] - goal.b[0])) < 1e-9) && (Math.abs((tip[1] - goal.b[1])) < 1e-9));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(MatReachVisual_goals(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Spitze bei ") + rt.seqNumber(tip[0]) + (" und ") + rt.seqNumber(tip[1]) + (", Ziel bei ") + rt.seqNumber(goal.b[0]) + (" und ") + rt.seqNumber(goal.b[1])), ("" + ("Tip at ") + rt.seqNumber(tip[0]) + (" and ") + rt.seqNumber(tip[1]) + (", target at ") + rt.seqNumber(goal.b[0]) + (" and ") + rt.seqNumber(goal.b[1]))), ((context, size) => {
let unit = 24;
let origin = rt.point((size.width * 0.42), (size.height - 62));
function at(p) {
return rt.point((origin.x + (unit * p[0])), (origin.y - (unit * p[1])));
}
let grey = rt.alpha(rt.color.tertiary, 0.7);
Ctx_seqLine(context, rt.point(0, origin.y), rt.point(size.width, origin.y), grey, 1.2);
Ctx_seqLine(context, rt.point(origin.x, 0), rt.point(origin.x, size.height), grey, 1.2);
$L2: for (const k of rt.iter([2, 4, 6])) {

Ctx_seqLabel(context, ("" + rt.int(k)), rt.point(at([k, 0]).x, (origin.y + 10)), undefined, undefined, 10);
Ctx_seqLabel(context, ("" + rt.int(k)), rt.point((origin.x - 6), at([0, k]).y), rt.unit.trailing, undefined, 10);
}
if ((self.choice > 0)) {
Ctx_seqLine(context, at([(-10), (-20)]), at([10, 20]), rt.alpha(SeqColor_point(), 0.22), 9);
}
let target = at(goal.b);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((target.x - 9), (target.y - 9), 18, 18)), SeqColor_good(), 3);
Ctx_seqLabel(context, "b", rt.point((target.x + 18), (target.y - 4)), undefined, SeqColor_good(), 15, true);
if (!rt.eq(self.x1, 0)) {
matArrow(context, at([0, 0]), at(first), SeqColor_point(), 4);
}
if (!rt.eq(self.x2, 0)) {
matArrow(context, at(first), at(tip), rt.alpha(SeqColor_point(), 0.55), 4);
}
Ctx_seqDot(context, at(tip), (hit ? SeqColor_good() : SeqColor_marker()), 6);
}));
let $__builder2 = SeqSlider(rt.text("Wie oft Spalte 1", "How many times column 1"), ("x₁ = " + rt.seqNumber(self.x1, 1)), rt.binding(self, "x1"), new rt.Range((-3), 3, true), 0.5);
let $__builder3 = SeqSlider(rt.text("Wie oft Spalte 2", "How many times column 2"), ("x₂ = " + rt.seqNumber(self.x2, 1)), rt.binding(self, "x2"), new rt.Range((-3), 3, true), 0.5);
let $__builder4;
if (hit) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, ((self.choice === 0) ? rt.text("Getroffen mit x₁ = 1 und x₂ = 2. Das ist die einzige Lösung.", "Hit with x₁ = 1 and x₂ = 2. That is the only solution.") : rt.text(("" + ("Getroffen mit x₁ = ") + rt.seqNumber(self.x1, 1) + (" und x₂ = ") + rt.seqNumber(self.x2, 1) + (". Such weiter: Es gibt noch andere Lösungen.")), ("" + ("Hit with x₁ = ") + rt.seqNumber(self.x1, 1) + (" and x₂ = ") + rt.seqNumber(self.x2, 1) + (". Keep looking: there are other solutions.")))));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if ((self.choice === 2)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.bad, rt.text("Beide Spalten zeigen in dieselbe Richtung. Die Spitze verlässt die helle Gerade nie, und b liegt daneben.", "Both columns point in the same direction. The tip never leaves the pale line, and b lies beside it."));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Die Spitze ist bei (") + rt.seqNumber(tip[0], 1) + ("; ") + rt.seqNumber(tip[1], 1) + ("). Bring sie in den grünen Ring.")), ("" + ("The tip is at (") + rt.seqNumber(tip[0], 1) + (", ") + rt.seqNumber(tip[1], 1) + ("). Move it into the green ring."))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, $__builder10);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", hit, ((_u, now) => now));
return $__builder0$2;
}
export const MatDetourVisual = rt.struct("MatDetourVisual", 'view', [{ n: "start", w: 'State', d: () => 0 }, { n: "goal", w: 'State', d: () => 1 }, { n: "seen", w: 'State', d: () => rt.set([3]) }], { body: (self) => MatDetourVisual_body(self) });
export function MatDetourVisual_body(self) {
let m = MatCity_weekday();
let square = MatCity_product(m, m);
let names = MatCity_names();
let ways = rt.seq.map(new rt.Range(0, 3, false), (($0) => (rt.seq.at(rt.seq.at(m, $0), self.start) * rt.seq.at(rt.seq.at(m, self.goal), $0))));
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = matCaption(rt.text("Heute steht das Rad", "Today the bike is"));
let $__builder1 = SeqChips(MatCity_at(), ({ get: (() => self.start), set: (($0$2) => {
self.start = $0$2;
(($t1) => (self.seen = $t1[0], $t1[1]))(rt.sets.insert(self.seen, ((3 * self.goal) + $0$2)));
}) }));
let $__builder2 = matCaption(rt.text("Übermorgen soll es dort stehen", "In two days it should be"));
let $__builder3 = SeqChips(MatCity_at(), ({ get: (() => self.goal), set: (($0$3) => {
self.goal = $0$3;
(($t2) => (self.seen = $t2[0], $t2[1]))(rt.sets.insert(self.seen, ((3 * $0$3) + self.start)));
}) }));
let $__builder4 = SeqPlot(190, rt.text(("" + ("Drei Wege in zwei Tagen ") + rt.seq.at(MatCity_from(), self.start) + (" ") + rt.seq.at(MatCity_to(), self.goal)), ("" + ("Three ways in two days ") + rt.seq.at(MatCity_from(), self.start) + (" ") + rt.seq.at(MatCity_to(), self.goal))), ((context, size) => {
let left = rt.point(48, ((size.height / 2) + 8)); let right = rt.point((size.width - 48), ((size.height / 2) + 8));
let middle = rt.seq.map(new rt.Range(0, 3, false), (($0$4) => rt.point((size.width / 2), (42 + ($0$4 * 58)))));
Ctx_seqLabel(context, rt.text("heute", "today"), rt.point(left.x, 11));
Ctx_seqLabel(context, rt.text("morgen", "tomorrow"), rt.point((size.width / 2), 11));
Ctx_seqLabel(context, rt.text("übermorgen", "in two days"), rt.point(right.x, 11));
$L3: for (const k of rt.iter(new rt.Range(0, 3, false))) {

let out = rt.seq.at(rt.seq.at(m, k), self.start); let back = rt.seq.at(rt.seq.at(m, self.goal), k);
Ctx_seqLine(context, left, rt.seq.at(middle, k), rt.alpha(SeqColor_point(), 0.75), (1 + (11 * out)));
Ctx_seqLine(context, rt.seq.at(middle, k), right, rt.alpha(SeqColor_point(), 0.75), (1 + (11 * back)));
let lift = ((k === 0) ? (-17) : ((k === 1) ? (-13) : 16));
let a = rt.point((left.x + (0.55 * (rt.seq.at(middle, k).x - left.x))), ((left.y + (0.55 * (rt.seq.at(middle, k).y - left.y))) + lift));
let b = rt.point((right.x + (0.55 * (rt.seq.at(middle, k).x - right.x))), ((right.y + (0.55 * (rt.seq.at(middle, k).y - right.y))) + lift));
Ctx_seqLabel(context, rt.seqNumber(out, 1), a, undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, rt.seqNumber(back, 1), b, undefined, rt.color.ink, 14, true);
}
$L5: for (const $i4 of rt.iter(rt.seq.concat([[left, rt.seq.at(names, self.start), SeqColor_marker()], [right, rt.seq.at(names, self.goal), SeqColor_marker()]], rt.seq.map(new rt.Range(0, 3, false), (($0$5) => [rt.seq.at(middle, $0$5), rt.seq.at(names, $0$5), SeqColor_point()]))))) {
if (!(true)) continue; let p = $i4[0]; let name = $i4[1]; let tint = $i4[2];
let box = rt.rect((p.x - 33), (p.y - 13), 66, 26);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), box, 9), rt.color.card);
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), box, 9), tint, 2);
Ctx_seqLabel(context, name, p, undefined, rt.color.ink, 12, true);
}
}));
let $__builder5 = rt.v.hstack(0.5, 12, (() => {
let $__builder0$4 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.vstack(0, 5, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 3, false), (($k6) => $k6), ((k$2) => {
let $__builder0$2 = rt.v.text(((((rt.seqNumber(rt.seq.at(rt.seq.at(m, self.goal), k$2), 1) + " · ") + rt.seqNumber(rt.seq.at(rt.seq.at(m, k$2), self.start), 1)) + " = ") + rt.seqNumber(rt.seq.at(ways, k$2), 2, true)));
return $__builder0$2;
}));
let $__builder1$2 = rt.v.fontWeight(rt.v.text((rt.text("zusammen ", "total ") + rt.seqNumber(rt.seq.at(rt.seq.at(square, self.goal), self.start), 2, true))), "bold");
return rt.v.block($__builder0$3, $__builder1$2);
})), rt.appFont(15, "medium"))), rt.color.ink);
let $__builder1$3 = rt.v.spacer(0);
let $__builder2$2 = MatGrid(rt.seq.map(new rt.Range(0, 3, false), ((i) => rt.seq.map(new rt.Range(0, 3, false), (($0$6) => (rt.seq.contains(self.seen, ((3 * i) + $0$6)) ? rt.seqNumber(rt.seq.at(rt.seq.at(square, i), $0$6), 2, true) : "?"))))), rt.size(42, 30), 15, ((i$2, j) => (((i$2 === self.goal) && (j === self.start)) ? SeqColor_marker() : null)));
return rt.v.block($__builder0$4, $__builder1$3, $__builder2$2);
}));
let $__builder6 = SeqStatus(((rt.seq.count(self.seen) === 9) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((rt.seq.count(self.seen) === 9) ? rt.text("Die Zwei-Tage-Tabelle ist voll. Jede Zahl entstand aus einer Zeile und einer Spalte der Ein-Tag-Tabelle.", "The two-day table is complete. Every number came from one row and one column of the one-day table.") : rt.text(("" + rt.seq.concat(rt.seq.prefix(rt.seq.at(MatCity_from(), self.start), 1).toUpperCase(), rt.seq.dropFirst(rt.seq.at(MatCity_from(), self.start))) + (" ") + rt.seq.at(MatCity_to(), self.goal) + (": ") + rt.seqNumber((100 * rt.seq.at(rt.seq.at(square, self.goal), self.start)), 0) + (" %. Fülle die Tabelle ganz. Aus welcher Zeile und welcher Spalte kommen die Faktoren?")), ("" + rt.seq.concat(rt.seq.prefix(rt.seq.at(MatCity_from(), self.start), 1).toUpperCase(), rt.seq.dropFirst(rt.seq.at(MatCity_from(), self.start))) + (" ") + rt.seq.at(MatCity_to(), self.goal) + (": ") + rt.seqNumber((100 * rt.seq.at(rt.seq.at(square, self.goal), self.start)), 0) + ("%. Fill the whole table. Which row and which column do the factors come from?")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "success", (rt.seq.count(self.seen) === 9), ((_u, now) => now));
return $__builder0$5;
}
export const MatSchemeVisual = rt.struct("MatSchemeVisual", 'view', [{ n: "step", w: 'State', d: () => 0 }, { n: "row", w: 'State', d: () => 0 }, { n: "column", w: 'State', d: () => 0 }], { body: (self) => MatSchemeVisual_body(self) });
export const MatSchemeVisual_a = rt.lazy(() => [[1, 2, 3], [4, 5, 6]]);
export const MatSchemeVisual_b = rt.lazy(() => [[1, 0], [0, 1], [1, 1]]);
export const MatSchemeVisual_order = rt.lazy(() => [[1, 0], [0, 1], [1, 1], [0, 0]]);
export function MatSchemeVisual_entry(self, i, j) {
return rt.seq.reduce(new rt.Range(0, 3, false), 0, (($0, $1) => ($0 + (rt.seq.at(rt.seq.at(MatSchemeVisual_a(), i), $1) * rt.seq.at(rt.seq.at(MatSchemeVisual_b(), $1), j)))));
}
export function MatSchemeVisual_body(self) {
let finished = (self.step >= rt.seq.count(MatSchemeVisual_order()));
let wanted = (finished ? [(-1), (-1)] : rt.seq.at(MatSchemeVisual_order(), self.step));
let right = (((!finished) && (self.row === wanted[0])) && (self.column === wanted[1]));
let found = rt.seq.prefix(MatSchemeVisual_order(), self.step);
let cell = rt.size(34, 30);
let $__builder0$8 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$4 = rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(1, 8, (() => {
let $__builder0$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.label("B"), rt.appFont(16, "bold")), rt.color.secondary);
let $__builder1 = MatGrid(rt.seq.map(MatSchemeVisual_b(), (($0) => rt.seq.map($0, ((value) => rt.int(value))))), cell, undefined, ((_u, j) => (((!finished) && (j === self.column)) ? SeqColor_marker() : null)));
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = rt.v.color(rt.v.font(rt.v.label("A"), rt.appFont(16, "bold")), rt.color.secondary);
let $__builder1$2 = MatGrid(rt.seq.map(MatSchemeVisual_a(), (($0$2) => rt.seq.map($0$2, ((value$2) => rt.int(value$2))))), cell, undefined, ((i, _u$2) => (((!finished) && (i === self.row)) ? SeqColor_marker() : null)));
let $__builder2 = MatGrid(rt.seq.map(new rt.Range(0, 2, false), ((i$2) => rt.seq.map(new rt.Range(0, 2, false), ((j$2) => ((rt.seq.some(found, (($0$3) => rt.eq($0$3, [i$2, j$2]))) || (right && rt.eq(wanted, [i$2, j$2]))) ? rt.int(MatSchemeVisual_entry(self, i$2, j$2)) : (rt.eq(wanted, [i$2, j$2]) ? "?" : "")))))), cell, undefined, ((i$3, j$3) => (rt.eq(wanted, [i$3, j$3]) ? (right ? SeqColor_good() : SeqColor_point()) : (rt.seq.some(found, (($0$4) => rt.eq($0$4, [i$3, j$3]))) ? rt.alpha(SeqColor_good(), 0.5) : null))));
return rt.v.block($__builder0$3, $__builder1$2, $__builder2);
}));
return rt.v.block($__builder0$2, $__builder1$3);
})), undefined, undefined, Infinity), "vertical", 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder1$4;
if (finished) {
let $__builder2$2 = SeqStatus(SeqStatus_Mood.good, rt.text("Fertig. Jede Zahl des Produkts steht dort, wo sich ihre Zeile und ihre Spalte kreuzen.", "Done. Every number of the product sits where its row and its column cross."));
let $__builder3 = SeqButton(rt.text("Noch einmal", "Play again"), "arrow.counterclockwise", undefined, (() => {
self.step = 0;
self.row = 0;
self.column = 0;
}));
let $__builder4 = rt.v.block($__builder2$2, $__builder3);
$__builder1$4 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = rt.v.hstack(0, 36, (() => {
let $__builder0$6 = rt.v.vstack(0, 6, (() => {
let $__builder0$5 = matCaption(rt.text("Zeile von A", "Row of A"));
let $__builder1$5 = SeqChips(["1", "2"], rt.binding(self, "row"));
return rt.v.block($__builder0$5, $__builder1$5);
}));
let $__builder1$7 = rt.v.vstack(0, 6, (() => {
let $__builder0$7 = matCaption(rt.text("Spalte von B", "Column of B"));
let $__builder1$6 = SeqChips(["1", "2"], rt.binding(self, "column"));
return rt.v.block($__builder0$7, $__builder1$6);
}));
return rt.v.block($__builder0$6, $__builder1$7);
}));
let $__builder6;
if (right) {
let terms = rt.seq.joined(rt.seq.map(new rt.Range(0, 3, false), (($0$5) => ("" + rt.int(rt.seq.at(rt.seq.at(MatSchemeVisual_a(), self.row), $0$5)) + (" · ") + rt.int(rt.seq.at(rt.seq.at(MatSchemeVisual_b(), $0$5), self.column))))), " + ");
let $__builder7 = SeqStatus(SeqStatus_Mood.good, (terms + ("" + (" = ") + rt.int(MatSchemeVisual_entry(self, self.row, self.column)))));
let $__builder8 = SeqButton(rt.text("Nächster Eintrag", "Next entry"), "arrow.right", undefined, (() => {
if ((self.step < rt.seq.count(MatSchemeVisual_order())) && rt.eq(rt.seq.at(MatSchemeVisual_order(), self.step), [self.row, self.column])) {
(self.step = (self.step + 1));
}
}));
let $__builder9 = rt.v.block($__builder7, $__builder8);
$__builder6 = rt.v.either(0, $__builder9);
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Gesucht ist der Eintrag beim Fragezeichen: Zeile ") + rt.int((wanted[0] + 1)) + (", Spalte ") + rt.int((wanted[1] + 1)) + (". Welche Zeile und welche Spalte brauchst du?")), ("" + ("We want the entry at the question mark: row ") + rt.int((wanted[0] + 1)) + (", column ") + rt.int((wanted[1] + 1)) + (". Which row and which column do you need?"))));
let $__builder11 = $__builder10;
$__builder6 = rt.v.either(1, $__builder11);
}
let $__builder12 = rt.v.block($__builder5, $__builder6);
$__builder1$4 = rt.v.either(1, $__builder12);
}
return rt.v.block($__builder0$4, $__builder1$4);
})), "success", right, ((_u$3, now) => now));
return $__builder0$8;
}
export const MatFormatsVisual = rt.struct("MatFormatsVisual", 'view', [{ n: "rows", w: 'State', d: () => 2.0 }, { n: "columns", w: 'State', d: () => 2.0 }], { body: (self) => MatFormatsVisual_body(self) });
export function MatFormatsVisual_body(self) {
let k = Math.trunc(self.rows); let p = Math.trunc(self.columns);
let ab = (k === 3); let ba = (p === 2);
let $__builder0$2 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = MatFormatsVisual_line(self, "A", [2, 3], "B", [k, p], ab);
let $__builder1 = MatFormatsVisual_line(self, "B", [k, p], "A", [2, 3], ba);
let $__builder2 = SeqSlider(rt.text("Zeilen von B", "Rows of B"), ("" + rt.int(k)), rt.binding(self, "rows"), new rt.Range(1, 4, true));
let $__builder3 = SeqSlider(rt.text("Spalten von B", "Columns of B"), ("" + rt.int(p)), rt.binding(self, "columns"), new rt.Range(1, 4, true));
let $__builder4;
if ((ab && ba)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text("Beide Produkte gibt es, aber AB ist 2 × 2 und BA ist 3 × 3. Gleich sein können sie also nie.", "Both products exist, but AB is 2 × 2 and BA is 3 × 3. So they can never be equal."));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, rt.v.either(0, $__builder6));
} else if (ab) {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("AB gibt es, BA nicht. Bei BA treffen ") + rt.int(p) + (" Spalten auf 2 Zeilen. Schaffst du beide?")), ("" + ("AB exists, BA does not. In BA, ") + rt.int(p) + (" columns meet 2 rows. Can you get both?"))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(0, rt.v.either(1, $__builder8));
} else if (ba) {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("BA gibt es, AB nicht. Bei AB treffen 3 Spalten auf ") + rt.int(k) + (" Zeilen. Schaffst du beide?")), ("" + ("BA exists, AB does not. In AB, 3 columns meet ") + rt.int(k) + (" rows. Can you get both?"))));
let $__builder10 = $__builder9;
$__builder4 = rt.v.either(1, rt.v.either(0, $__builder10));
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.bad, rt.text("Keines der beiden Produkte gibt es. Die orangen Zahlen müssten gleich sein.", "Neither product exists. The orange numbers would have to be equal."));
let $__builder12 = $__builder11;
$__builder4 = rt.v.either(1, rt.v.either(1, $__builder12));
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", ((k * 10) + p)), "success", (ab && ba), ((_u, now) => now));
return $__builder0$2;
}
export function MatFormatsVisual_line(self, left, l, right, r, fits) {
return SeqPlot(104, (("" + left + right + (": (") + rt.int(l[0]) + (" × ") + rt.int(l[1]) + (") · (") + rt.int(r[0]) + (" × ") + rt.int(r[1]) + ("), ")) + (fits ? ("" + rt.int(l[0]) + (" × ") + rt.int(r[1])) : rt.text("nicht definiert", "not defined"))), ((context, size) => {
let unit = 16;
let y = 44;
function block(cx, f, color) {
let box = rt.rect((cx - ((unit * f[1]) / 2)), (y - ((unit * f[0]) / 2)), (unit * f[1]), (unit * f[0]));
$L1: for (const i of rt.iter(new rt.Range(0, f[0], false))) {

$L2: for (const j of rt.iter(new rt.Range(0, f[1], false))) {

let square = rt.rect(((box.x + (unit * j)) + 1), ((box.y + (unit * i)) + 1), (unit - 2), (unit - 2));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), square, 3), rt.alpha(color, 0.55));
}
}
}
let x1 = (size.width * 0.17); let x2 = (size.width * 0.46); let x3 = (size.width * 0.8);
let inner = (fits ? SeqColor_good() : SeqColor_bad());
block(x1, l, SeqColor_point());
block(x2, r, SeqColor_point());
Ctx_seqLabel(context, "·", rt.point(((x1 + x2) / 2), y), undefined, rt.color.ink, 20, true);
Ctx_seqLabel(context, "=", rt.point((size.width * 0.635), y), undefined, rt.color.ink, 18, true);
function format(cx$2, f$2, c0, c1, name) {
Ctx_seqLabel(context, name, rt.point((cx$2 - 28), 91), undefined, rt.color.secondary, 13, true);
Ctx_seqLabel(context, ("" + rt.int(f$2[0])), rt.point((cx$2 - 6), 91), undefined, c0, 15, true);
Ctx_seqLabel(context, "×", rt.point((cx$2 + 6), 91), undefined, rt.color.secondary, 13);
Ctx_seqLabel(context, ("" + rt.int(f$2[1])), rt.point((cx$2 + 18), 91), undefined, c1, 15, true);
}
format(x1, l, rt.color.ink, inner, left);
format(x2, r, inner, rt.color.ink, right);
if (fits) {
block(x3, [l[0], r[1]], SeqColor_good());
format(x3, [l[0], r[1]], rt.color.ink, rt.color.ink, (left + right));
} else {
Ctx_seqLabel(context, rt.text("gibt es nicht", "does not exist"), rt.point(x3, y), undefined, SeqColor_bad(), 14, true);
}
}));
}
export const MatOrderVisual = rt.struct("MatOrderVisual", 'view', [{ n: "sequence", w: 'State', d: () => [] }, { n: "results", w: 'State', d: () => [] }], { body: (self) => MatOrderVisual_body(self) });
export function MatOrderVisual_run(self, order) {
return rt.seq.reduce(order, [100, 0, 0], (($0, $1) => MatCity_times((($1 === 0) ? MatCity_weekday() : MatCity_sunday()), $0)));
}
export function MatOrderVisual_label(self, day) {
return ((day === 0) ? rt.text("Werktag", "Weekday") : rt.text("Sonntag", "Sunday"));
}
export function MatOrderVisual_formula(self, order) {
return rt.seq.joined(rt.seq.map(rt.seq.reversed(order), (($0) => (($0 === 0) ? "M" : "S"))), " · ");
}
export function MatOrderVisual_body(self) {
let both = (rt.seq.contains(self.results, [0, 1]) && rt.seq.contains(self.results, [1, 0]));
let $__builder0$5 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = matCaption(rt.text("Start: alle 100 Räder am Bahnhof", "Start: all 100 bikes at the station"));
let $__builder1$2 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 8, (() => {
let $__builder0$2 = MatOrderVisual_header(self);
let $__builder1 = MatOrderVisual_tableRow(self, (rt.seq.isEmpty(self.sequence) ? rt.text("noch kein Tag", "no day yet") : rt.seq.joined(rt.seq.map(self.sequence, ((self$) => ((day) => MatOrderVisual_label(self$, day)))(self)), ", ")), MatOrderVisual_run(self, self.sequence), false);
let $__builder2 = rt.v.each(self.results, (($k1) => $k1), ((order) => {
let $__builder0$3 = MatOrderVisual_tableRow(self, ((rt.seq.joined(rt.seq.map(order, ((self$$2) => ((day$2) => MatOrderVisual_label(self$$2, day$2)))(self)), ", ") + "\n") + MatOrderVisual_formula(self, order)), MatOrderVisual_run(self, order), true);
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = SeqButton(MatOrderVisual_label(self, 0), "briefcase.fill", undefined, (() => MatOrderVisual_add(self, 0)));
let $__builder1$3 = SeqButton(MatOrderVisual_label(self, 1), "sun.max.fill", undefined, (() => MatOrderVisual_add(self, 1)));
let $__builder2$2 = null;
if (((!rt.seq.isEmpty(self.results)) || (!rt.seq.isEmpty(self.sequence)))) {
let $__builder3 = SeqResetButton((() => {
self.sequence = [];
self.results = [];
}));
let $__builder4 = $__builder3;
$__builder2$2 = rt.v.maybe($__builder4);
} else {
$__builder2$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$4, $__builder1$3, $__builder2$2);
}));
let $__builder3$2;
if (both) {
let $__builder4$2 = SeqStatus(SeqStatus_Mood.good, rt.text("Dieselben zwei Tage, andere Reihenfolge, anderes Ergebnis: am See 49 gegen 37. Also ist S · M nicht dasselbe wie M · S.", "The same two days, a different order, a different result: 49 versus 37 at the lake. So S · M is not the same as M · S."));
let $__builder5 = $__builder4$2;
$__builder3$2 = rt.v.either(0, rt.v.either(0, $__builder5));
} else { let $c2, last; if (($c2 = rt.seq.last(self.results), true) && $c2 != null && (last = $c2, true)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, ((rt.seq.at(last, 0) === rt.seq.at(last, 1)) ? rt.text("Zweimal derselbe Tag, da gibt es nichts zu vertauschen. Nimm einen Werktag und einen Sonntag.", "The same day twice, nothing to swap. Take one weekday and one Sunday.") : rt.text("Notiert. Was zuerst kam, steht im Produkt rechts. Probiere jetzt die andere Reihenfolge.", "Noted. What came first stands on the right in the product. Now try the other order.")));
let $__builder7 = $__builder6;
$__builder3$2 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Wähle zwei Tage nacheinander. Vermutung vorher: Ist die Reihenfolge egal?", "Pick two days in a row. Make a guess first: does the order matter?"));
let $__builder9 = $__builder8;
$__builder3$2 = rt.v.either(1, $__builder9);
} }
return rt.v.block($__builder0, $__builder1$2, $__builder2$3, $__builder3$2);
})), "success", both, ((_u, now) => now)), "selection", rt.seq.count(self.sequence));
return $__builder0$5;
}
export function MatOrderVisual_add(self, day) {
self.sequence = rt.seq.concat(self.sequence, [day]);
if (!((rt.seq.count(self.sequence) === 2))) {
return;
}
if ((!rt.seq.contains(self.results, self.sequence))) {
self.results = [...rt.iter(rt.seq.suffix(rt.seq.concat(self.results, [self.sequence]), 3))];
} else {
self.results = rt.seq.concat(rt.seq.filter(self.results, (($0) => !rt.eq($0, self.sequence))), [self.sequence]);
}
self.sequence = [];
}
export function MatOrderVisual_header(self) {
return rt.v.color(rt.v.font(rt.v.hstack(undefined, 0, (() => {
let $__builder0 = rt.v.flex(rt.v.text(rt.text("Tage", "Days")), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
let $__builder1 = rt.v.each(MatCity_names(), (($k1) => $k1), (($0) => {
let $__builder0$2 = rt.v.frame(rt.v.text($0), 60, undefined, rt.al.trailing);
return $__builder0$2;
}));
return rt.v.block($__builder0, $__builder1);
})), rt.appFont(12, "bold")), rt.color.secondary);
}
export function MatOrderVisual_tableRow(self, title, x, highlight) {
return rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.pad(rt.v.color(rt.v.hstack(undefined, 0, (() => {
let $__builder0 = rt.v.flex(rt.v.fixed(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), false, true), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
let $__builder1 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((i) => {
let $__builder0$2 = rt.v.frame(rt.v.tabular(rt.v.font(rt.v.text(rt.seqNumber(rt.seq.at(x, i), 0)), rt.appFont(18, "bold"))), 60, undefined, rt.al.trailing);
return $__builder0$2;
}));
return rt.v.block($__builder0, $__builder1);
})), rt.color.ink), "vertical", 5), "horizontal", (highlight ? 6 : 0)), rt.v.fill(rt.v.rounded(9), (highlight ? rt.alpha(SeqColor_point(), 0.14) : rt.color.clear))), "combine");
}
export const MatMirrorVisual = rt.struct("MatMirrorVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "pair", w: 'State', d: () => 0 }], { body: (self) => MatMirrorVisual_body(self) });
export const MatMirrorVisual_trips = rt.lazy(() => [[30, 3, 2], [15, 21, 6], [5, 6, 12]]);
export const MatMirrorVisual_pairs = rt.lazy(() => [[0, 1], [0, 2], [1, 2]]);
export function MatMirrorVisual_value(self, i, j) {
let f = MatMirrorVisual_trips();
return ((self.mode === 0) ? rt.seq.at(rt.seq.at(f, i), j) : ((self.mode === 1) ? rt.seq.at(rt.seq.at(f, j), i) : (rt.seq.at(rt.seq.at(f, i), j) - rt.seq.at(rt.seq.at(f, j), i))));
}
export function MatMirrorVisual_body(self) {
const $t1 = rt.seq.at(MatMirrorVisual_pairs(), self.pair); let r = $t1[0]; let c = $t1[1];
let there = MatMirrorVisual_value(self, c, r); let back = MatMirrorVisual_value(self, r, c);
let names = MatCity_names();
let $__builder0$8 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(F\\)", "\\(F^T\\)", "\\(F - F^T\\)"], rt.binding(self, "mode"));
let $__builder1$4 = rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.color(rt.v.font(rt.v.hstack(undefined, 3, (() => {
let $__builder0$2 = rt.v.frame(rt.color.clear, 76, 1);
let $__builder1 = rt.v.each(names, (($k2) => $k2), (($0) => {
let $__builder0$3 = rt.v.frame(rt.v.text($0), 58);
return $__builder0$3;
}));
return rt.v.block($__builder0$2, $__builder1);
})), rt.appFont(12, "bold")), rt.color.secondary);
let $__builder1$3 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$7 = rt.v.color(rt.v.font(rt.v.vstack(1, 3, (() => {
let $__builder0$6 = rt.v.each(names, (($k3) => $k3), (($0$2) => {
let $__builder0$5 = rt.v.frame(rt.v.text($0$2), 62, 38, rt.al.trailing);
return $__builder0$5;
}));
return $__builder0$6;
})), rt.appFont(12, "bold")), rt.color.secondary);
let $__builder1$2 = MatGrid(rt.seq.map(new rt.Range(0, 3, false), ((i) => rt.seq.map(new rt.Range(0, 3, false), (($0$3) => rt.seqNumber(MatMirrorVisual_value(self, i, $0$3), 0))))), rt.size(58, 38), 18, ((i$2, j) => ((rt.eq([i$2, j], [r, c]) || rt.eq([i$2, j], [c, r])) ? SeqColor_marker() : ((i$2 === j) ? rt.alpha(rt.color.tertiary, 0.7) : null))));
return rt.v.block($__builder0$7, $__builder1$2);
}));
return rt.v.block($__builder0$4, $__builder1$3);
})), undefined, undefined, Infinity), "vertical", 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2 = matCaption(rt.text("Spiegelpaar", "Mirror pair"));
let $__builder3 = SeqChips(rt.seq.map(MatMirrorVisual_pairs(), (($0$4) => ((rt.seq.at(names, $0$4[0]) + rt.text(" und ", " and ")) + rt.seq.at(names, $0$4[1])))), rt.binding(self, "pair"));
let $__builder4 = SeqStatus(((self.mode === 2) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), MatMirrorVisual_status(self, r, c, there, back));
return rt.v.block($__builder0, $__builder1$4, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$8;
}
export function MatMirrorVisual_status(self, r, c, there, back) {
let way = ((rt.seq.at(MatCity_from(), r) + " ") + rt.seq.at(MatCity_to(), c)); let reverse = ((rt.seq.at(MatCity_from(), c) + " ") + rt.seq.at(MatCity_to(), r));
$W2: { const $s1 = self.mode;
if (rt.eq(0, $s1)) {
return rt.text(("" + rt.int(there) + (" Räder fuhren ") + way + (", ") + rt.int(back) + (" fuhren ") + reverse + (". Welche Tabelle beschreibt den Tag, wenn alle dieselbe Strecke zurückfahren?")), ("" + rt.int(there) + (" bikes went ") + way + (", ") + rt.int(back) + (" went ") + reverse + (". Which table describes the day when everyone rides the same way back?")));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text(("" + ("Die beiden Zahlen haben die Plätze getauscht: jetzt ") + rt.int(there) + (" ") + way + (" und ") + rt.int(back) + (" ") + reverse + (". Die Diagonale bleibt stehen.")), ("" + ("The two numbers have swapped places: now ") + rt.int(there) + (" ") + way + (" and ") + rt.int(back) + (" ") + reverse + (". The diagonal stays.")));
break $W2; }
{
if ((there === 0)) {
return rt.text("Zwischen diesen beiden Stationen fuhren hin und zurück gleich viele, also steht an beiden Plätzen 0. Addiere eine Zeile: Das ist die Änderung an dieser Station.", "Between these two places as many went there as back, so both entries are 0. Add up a row: that is the change at this place.");
}
return rt.text(("" + ("Hin minus zurück: ") + rt.seqNumber(there, 0) + (" ") + way + (", und spiegelbildlich steht dieselbe Zahl mit anderem Vorzeichen. Addiere eine Zeile: Das ist die Änderung an dieser Station.")), ("" + ("There minus back: ") + rt.seqNumber(there, 0) + (" ") + way + (", and in the mirror place the same number with the other sign. Add up a row: that is the change at this place.")));
break $W2; }
}
}
export const MatPowersVisual = rt.struct("MatPowersVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "exponent", w: 'State', d: () => 1.0 }], { body: (self) => MatPowersVisual_body(self) });
export const MatPowersVisual_Sample = rt.struct("MatPowersVisual_Sample", 'plain', [{ n: "title" }, { n: "matrix" }]);
export const MatPowersVisual_samples = rt.lazy(() => [MatPowersVisual_Sample("\\(\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}\\)", [[1, 1], [0, 1]]), MatPowersVisual_Sample("\\(\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\)", [[0, (-1)], [1, 0]]), MatPowersVisual_Sample("\\(\\begin{pmatrix} 0 & 1 & 1 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}\\)", [[0, 1, 1], [0, 0, 1], [0, 0, 0]]), MatPowersVisual_Sample("\\(\\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}\\)", [[0.5, 0.5], [0.5, 0.5]])]);
export function MatPowersVisual_body(self) {
let n = Math.trunc(self.exponent);
let result = MatCity_power(rt.seq.at(MatPowersVisual_samples(), self.choice).matrix, n);
let small = (rt.seq.count(result) === 3);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(MatPowersVisual_samples(), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), rt.binding(self, "choice"));
let $__builder1$3 = rt.v.background(rt.v.flex(rt.v.color(rt.v.hstack(undefined, 12, (() => {
let $__builder0$3 = rt.v.hstack(0, 1, (() => {
let $__builder0$2 = rt.v.font(rt.v.label("A"), rt.appFont(28, "display"));
let $__builder1 = rt.v.tabular(rt.v.font(rt.v.label(("" + rt.int(n))), rt.appFont(17, "bold")));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder1$2 = rt.v.font(rt.v.label("="), rt.appFont(22, "bold"));
let $__builder2 = MatGrid(rt.seq.map(result, (($0$2) => rt.seq.map($0$2, (($0$3) => rt.seqNumber($0$3, 1))))), (small ? rt.size(44, 34) : rt.size(56, 46)), (small ? 18 : 22), ((i, j) => ((rt.seq.at(rt.seq.at(result, i), j) === 0) ? null : SeqColor_point())));
return rt.v.block($__builder0$3, $__builder1$2, $__builder2);
})), rt.color.ink), undefined, undefined, Infinity, 124), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$2 = SeqSlider(rt.text("Exponent", "Exponent"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "exponent"), new rt.Range(1, 8, true));
let $__builder3 = SeqStatus(((n >= 3) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), MatPowersVisual_status(self, n));
return rt.v.block($__builder0, $__builder1$3, $__builder2$2, $__builder3);
})), "selection", n);
return $__builder0$4;
}
export function MatPowersVisual_status(self, n) {
if ((n === 1)) {
return rt.text("Das ist A selbst. Rechne A · A im Kopf oder auf Papier, dann schiebe weiter.", "This is A itself. Work out A · A in your head or on paper, then move on.");
}
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return rt.text(("" + ("Oben rechts steht immer der Exponent, hier ") + rt.int(n) + (". Alles andere bleibt.")), ("" + ("The top right entry is always the exponent, here ") + rt.int(n) + (". Everything else stays.")));
break $W2; }
if (rt.eq(1, $s1)) {
let rest = (n % 4);
return ((rest === 0) ? rt.text("Das ist die Einheitsmatrix E. Ab hier beginnt alles von vorn.", "This is the identity matrix E. From here everything starts again.") : ((rest === 2) ? rt.text("Das ist −E. Und davon das Quadrat?", "This is −E. And the square of that?") : ((n > 4) ? rt.text(("" + ("Das kennst du schon: Es ist dieselbe Matrix wie bei n = ") + rt.int(rest) + "."), ("" + ("You know this one: it is the same matrix as for n = ") + rt.int(rest) + ".")) : rt.text("Noch einmal multiplizieren, dann bist du einmal herum.", "Multiply once more and you have come full circle."))));
break $W2; }
if (rt.eq(2, $s1)) {
return ((n === 2) ? rt.text("Die Zahlen sind in die Ecke gerückt. Was passiert beim nächsten Mal?", "The numbers have moved into the corner. What happens next?") : rt.text("Alles ist null, und das bleibt so. Dabei war A nicht null.", "Everything is zero, and it stays that way. Yet A was not zero."));
break $W2; }
{
return rt.text("Es ändert sich nichts: A · A = A, also ist auch jede höhere Potenz A.", "Nothing changes: A · A = A, so every higher power is A as well.");
break $W2; }
}
}
export const MatLongVisual = rt.struct("MatLongVisual", 'view', [{ n: "place", w: 'State', d: () => 0 }, { n: "days", w: 'State', d: () => 1.0 }], { body: (self) => MatLongVisual_body(self) });
export function MatLongVisual_body(self) {
let n = Math.trunc(self.days);
let power = MatCity_power(MatCity_weekday(), n);
let row = rt.seq.at(power, self.place);
let gap = ((rt.seq.max(row) ?? 0) - (rt.seq.min(row) ?? 0));
let settled = rt.seq.every(power, (($0) => (((rt.seq.max($0) ?? 0) - (rt.seq.min($0) ?? 0)) < 0.005)));
let $__builder0$7 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = matCaption(rt.text("Zeile: Wie viel Prozent sind nach n Tagen", "Row: what percentage is, after n days"));
let $__builder1 = SeqChips(MatCity_at(), rt.binding(self, "place"));
let $__builder2 = SeqPlot(190, rt.text(("" + ("Anteil ") + rt.seq.at(MatCity_at(), self.place) + (" nach ") + rt.int(n) + (" Tagen für drei Startorte")), ("" + ("Share ") + rt.seq.at(MatCity_at(), self.place) + (" after ") + rt.int(n) + (" days for three starting places"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.4), 12.6, true), new rt.Range(0, 104, true), size);
Ctx_seqAxes(context, scale, [0, 4, 8, 12], [0, 50, 100], 0);
let x = SeqScale_x_2(scale, n);
Ctx_seqLine(context, rt.point(x, 6), rt.point(x, (size.height - 22)), SeqColor_marker(), 4);
$L1: for (const start of rt.iter(new rt.Range(0, 3, false))) {

let points = rt.seq.map(new rt.Range(0, 12, true), (($0$2) => SeqScale_point(scale, $0$2, (100 * rt.seq.at(rt.seq.at(MatCity_power(MatCity_weekday(), $0$2), self.place), start)))));
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
rt.ctx.stroke(context, path, MatLongVisual_tint(start), rt.strokeStyle(2.5, undefined, "round", undefined, ((start === 2) ? [6, 4] : [])));
Ctx_seqDot(context, rt.seq.at(points, n), MatLongVisual_tint(start), 5);
}
}));
let $__builder3 = rt.v.hstack(undefined, 12, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 3, false), (($k2) => $k2), ((start$2) => {
let $__builder0$3 = rt.v.hstack(undefined, 5, (() => {
let $__builder0$2 = rt.v.frame(rt.v.fill(rt.v.circle(), MatLongVisual_tint(start$2)), 9, 9);
let $__builder1$2 = rt.v.fixed(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text((rt.text("Start ", "Start ") + rt.seq.at(MatCity_names(), start$2))), rt.appFont(12, "semibold")), rt.color.secondary), 1));
return rt.v.block($__builder0$2, $__builder1$2);
}));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder4 = rt.v.flex(rt.v.color(rt.v.hstack(undefined, 12, (() => {
let $__builder0$6 = rt.v.hstack(0, 1, (() => {
let $__builder0$5 = rt.v.font(rt.v.label("M"), rt.appFont(24, "display"));
let $__builder1$3 = rt.v.tabular(rt.v.font(rt.v.label(("" + rt.int(n))), rt.appFont(15, "bold")));
return rt.v.block($__builder0$5, $__builder1$3);
}));
let $__builder1$4 = rt.v.font(rt.v.label("="), rt.appFont(20, "bold"));
let $__builder2$2 = MatGrid(rt.seq.map(power, (($0$3) => rt.seq.map($0$3, (($0$4) => rt.seqNumber($0$4, 3, true))))), rt.size(62, 30), 16, ((i, _u) => ((i === self.place) ? SeqColor_marker() : null)));
return rt.v.block($__builder0$6, $__builder1$4, $__builder2$2);
})), rt.color.ink), undefined, undefined, Infinity);
let $__builder5 = SeqSlider(rt.text("Tage", "Days"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "days"), new rt.Range(0, 12, true));
let $__builder6 = SeqStatus((settled ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (settled ? rt.text(("" + ("Die drei Spalten stimmen fast überein. Nach ") + rt.int(n) + (" Tagen verrät der Ort eines Rades nicht mehr, wo es gestartet ist.")), ("" + ("The three columns almost agree. After ") + rt.int(n) + (" days the place of a bike no longer tells you where it started."))) : ((gap < 0.005) ? rt.text("In dieser Zeile sind die drei Zahlen schon fast gleich. Schau auch in die beiden anderen Zeilen.", "In this row the three numbers are already almost equal. Look at the other two rows as well.") : rt.text(("" + ("Die drei Startorte liegen hier noch ") + rt.seqNumber((100 * gap), 1) + (" Prozentpunkte auseinander. Ab wann sind die Spalten fast gleich?")), ("" + ("The three starting places are still ") + rt.seqNumber((100 * gap), 1) + (" percentage points apart. From when on are the columns almost equal?"))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "success", settled, ((_u$2, now) => now)), "selection", n);
return $__builder0$7;
}
export function MatLongVisual_tint(start) {
return rt.seq.at([SeqColor_point(), SeqColor_good(), SeqColor_bad()], start);
}
