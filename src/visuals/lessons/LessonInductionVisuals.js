// Erzeugt mit `npm run port-visuals` aus LessonInductionVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function induDrawTowers(context, size, pegs, total, lifted, color) {
let column = (size.width / 3);
let floor = (size.height - 26);
let height = Math.min(22, ((floor - 46) / total));
let widest = (column - 14);
let smallest = 26;
$L1: for (const p of rt.iter(new rt.Range(0, 3, false))) {

let x = (column * (p + 0.5));
Ctx_seqLine(context, rt.point(x, floor), rt.point(x, ((floor - (height * total)) - 10)), rt.alpha(rt.color.tertiary, 0.6), 5);
Ctx_seqLine(context, rt.point((x - (widest / 2)), (floor + 2)), rt.point((x + (widest / 2)), (floor + 2)), rt.color.tertiary, 4);
$L3: for (const $i2 of rt.iter(rt.seq.enumerated(rt.seq.at(pegs, p)))) {
if (!(true)) continue; let level = $i2[0]; let disc = $i2[1];
let share = ((total === 1) ? 1 : ((disc - 1) / (total - 1)));
let width = (smallest + ((widest - smallest) * share));
let isLifted = (rt.eq(lifted, p) && (level === (rt.seq.count(rt.seq.at(pegs, p)) - 1)));
let base = (floor - (height * (level + 1)));
let y = (isLifted ? 6 : base);
let rect = rt.rect((x - (width / 2)), (y + 1), width, (height - 2));
let shape = rt.paths.rounded(rt.paths.empty(), rect, ((height - 2) / 2));
rt.ctx.fill(context, shape, rt.color.card);
rt.ctx.fill(context, shape, color(disc));
}
Ctx_seqLabel(context, rt.text(("" + ("Stab ") + rt.int((p + 1))), ("" + ("Peg ") + rt.int((p + 1)))), rt.point(x, (size.height - 11)), undefined, undefined, 12, true);
}
}
export function induPower(exponent) {
return (1 << exponent);
}
export const InduReadout = rt.struct("InduReadout", 'view', [{ n: "title" }, { n: "value" }], { body: (self) => InduReadout_body(self) });
export function InduReadout_body(self) {
let $__builder0$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(22, "display")), rt.color.ink), 1), 0.6);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
return $__builder0$2;
}
export const InduTowerVisual = rt.struct("InduTowerVisual", 'view', [{ n: "discs", w: 'State', d: () => 3 }, { n: "pegs", w: 'State', d: () => [[3, 2, 1], [], []] }, { n: "moves", w: 'State', d: () => 0 }, { n: "lifted", w: 'State', d: () => null }, { n: "isIllegal", w: 'State', d: () => false }], { body: (self) => InduTowerVisual_body(self) });
export function InduTowerVisual_isDone(self) {
return (rt.seq.count(rt.seq.at(self.pegs, 2)) === self.discs);
}
export function InduTowerVisual_fewest(self) {
return (induPower(self.discs) - 1);
}
export function InduTowerVisual_reset(self, count) {
self.discs = count;
self.pegs = [[...rt.iter(rt.seq.reversed(new rt.Range(1, count, true)))], [], []];
self.moves = 0;
self.lifted = null;
self.isIllegal = false;
}
export function InduTowerVisual_tap(self, peg) {
if (!((!InduTowerVisual_isDone(self)))) {
return;
}
self.isIllegal = false;
let $c1, from; if (!(($c1 = self.lifted, true) && $c1 != null && (from = $c1, true))) {
if ((!rt.seq.isEmpty(rt.seq.at(self.pegs, peg)))) {
self.lifted = peg;
}
return;
}
self.lifted = null;
let $c2, disc; if (!((from !== peg) && ($c2 = rt.seq.last(rt.seq.at(self.pegs, from)), true) && $c2 != null && (disc = $c2, true))) {
return;
}
{ let $c3, top; if (($c3 = rt.seq.last(rt.seq.at(self.pegs, peg)), true) && $c3 != null && (top = $c3, true) && (top < disc)) {
self.isIllegal = true;
return;
} }
(($t4) => (self.pegs = rt.setAt(self.pegs, from, $t4[0]), $t4[1]))(rt.seq.removeLast(rt.seq.at(self.pegs, from)));
(self.pegs = rt.setAt(self.pegs, peg, rt.seq.append(rt.seq.at(self.pegs, peg), disc)));
(self.moves = (self.moves + 1));
}
export function InduTowerVisual_spoken(self, peg) {
if (!((!rt.seq.isEmpty(rt.seq.at(self.pegs, peg))))) {
return rt.text(("" + ("Stab ") + rt.int((peg + 1)) + (", leer")), ("" + ("Peg ") + rt.int((peg + 1)) + (", empty")));
}
let sizes = rt.seq.joined(rt.seq.map(rt.seq.at(self.pegs, peg), ((value) => rt.int(value))), ", ");
let state = (rt.eq(self.lifted, peg) ? rt.text(", oberste Scheibe angehoben", ", top disc lifted") : "");
return (rt.text(("" + ("Stab ") + rt.int((peg + 1)) + (", Scheiben von unten nach oben: ") + sizes), ("" + ("Peg ") + rt.int((peg + 1)) + (", discs from bottom to top: ") + sizes)) + state);
}
export function InduTowerVisual_body(self) {
let $__builder0$7 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(["2", "3", "4", "5"], (($0) => ($0 + rt.text(" Scheiben", " discs")))), ({ get: (() => (self.discs - 2)), set: (($0$2) => InduTowerVisual_reset(self, ($0$2 + 2))) }));
let $__builder1 = rt.v.overlayOf(SeqPlot(190, rt.text(("" + ("Türme von Hanoi mit ") + rt.int(self.discs) + (" Scheiben, ") + rt.int(self.moves) + (" Züge")), ("" + ("Towers of Hanoi with ") + rt.int(self.discs) + (" discs, ") + rt.int(self.moves) + (" moves"))), ((context, size) => induDrawTowers(context, size, self.pegs, self.discs, self.lifted, ((disc) => (InduTowerVisual_isDone(self) ? SeqColor_good() : rt.alpha(SeqColor_point(), (0.45 + ((0.55 * disc) / self.discs)))))))), undefined, (() => {
let $__builder0$5 = rt.v.hstack(undefined, 0, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((peg) => {
let $__builder0$3 = rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => InduTowerVisual_tap(self, peg)))), (() => {
let $__builder0$2 = rt.color.clear;
return $__builder0$2;
})), InduTowerVisual_spoken(self, peg));
return $__builder0$3;
}));
return $__builder0$4;
}));
return $__builder0$5;
}));
let $__builder2$2 = rt.v.hstack(undefined, 12, (() => {
let $__builder0$6 = InduReadout(rt.text("Züge", "Moves"), ("" + rt.int(self.moves)));
let $__builder1$2 = null;
if ((self.moves > 0)) {
let $__builder2 = SeqResetButton((() => InduTowerVisual_reset(self, self.discs)));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$6, $__builder1$2);
}));
let $__builder3$2 = InduTowerVisual_status(self);
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2);
})), "light", self.moves), "success", InduTowerVisual_isDone(self), ((_u, now) => now));
return $__builder0$7;
}
export function InduTowerVisual_status(self) {
if (((InduTowerVisual_isDone(self) && (self.moves === InduTowerVisual_fewest(self))) && (self.discs === 5))) {
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Geschafft in ") + rt.int(self.moves) + (" Zügen, und schneller geht es nicht. Was vermutest du für sechs Scheiben?")), ("" + ("Done in ") + rt.int(self.moves) + (" moves, and it cannot be done faster. What do you expect for six discs?"))));
}
if ((InduTowerVisual_isDone(self) && (self.moves === InduTowerVisual_fewest(self)))) {
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Geschafft in ") + rt.int(self.moves) + (" Zügen, und schneller geht es nicht. Nimm eine Scheibe mehr: Wie viele Züge werden es dann?")), ("" + ("Done in ") + rt.int(self.moves) + (" moves, and it cannot be done faster. Add one more disc: how many moves will it take then?"))));
}
if (InduTowerVisual_isDone(self)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Angekommen, mit ") + rt.int(self.moves) + (" Zügen. Es geht aber mit weniger. Versuch es noch einmal.")), ("" + ("You made it, in ") + rt.int(self.moves) + (" moves. But it can be done with fewer. Try again."))));
}
if (self.isIllegal) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Das ist verboten: Eine größere Scheibe darf nie auf einer kleineren liegen.", "Not allowed: a larger disc may never lie on a smaller one."));
}
if (!rt.eq(self.lifted, null)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Die oberste Scheibe ist angehoben. Tippe auf den Stab, auf den sie soll.", "The top disc is lifted. Tap the peg you want to move it to."));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Tippe auf einen Stab, um die oberste Scheibe zu nehmen, dann auf den Zielstab. Der ganze Turm soll auf Stab 3.", "Tap a peg to pick up its top disc, then tap the target peg. The whole tower must end up on peg 3."));
}
export const InduCircleVisual = rt.struct("InduCircleVisual", 'view', [{ n: "points", w: 'State', d: () => 1.0 }, { n: "guess", w: 'State', d: () => (-1) }], { body: (self) => InduCircleVisual_body(self) });
export const InduCircleVisual_angles = rt.lazy(() => [(-4), 125, 245, 47, 179, 297]);
export const InduCircleVisual_counts = rt.lazy(() => [1, 2, 4, 8, 16, 31]);
export const InduCircleVisual_guesses = rt.lazy(() => [30, 31, 32]);
export function InduCircleVisual_split(polygon, a, b) {
function side(p) {
let first = ((b.x - a.x) * (p.y - a.y));
let second = ((b.y - a.y) * (p.x - a.x));
return (first - second);
}
let left = []; let right = [];
$L1: for (const i of rt.iter(rt.seq.indices(polygon))) {

let p$2 = rt.seq.at(polygon, i); let q = rt.seq.at(polygon, ((i + 1) % rt.seq.count(polygon)));
let sp = side(p$2); let sq = side(q);
if ((sp >= 0)) {
(left = rt.seq.append(left, p$2));
}
if ((sp <= 0)) {
(right = rt.seq.append(right, p$2));
}
if (((sp * sq) < 0)) {
let t = (sp / (sp - sq));
let cut = rt.point((p$2.x + (t * (q.x - p$2.x))), (p$2.y + (t * (q.y - p$2.y))));
(left = rt.seq.append(left, cut));
(right = rt.seq.append(right, cut));
}
}
return rt.seq.filter([left, right], (($0) => (InduCircleVisual_area($0) > 1e-4)));
}
export function InduCircleVisual_area(p) {
if (!((rt.seq.count(p) > 2))) {
return 0;
}
let sum = 0.0;
$L1: for (const i of rt.iter(rt.seq.indices(p))) {

let q = rt.seq.at(p, ((i + 1) % rt.seq.count(p)));
(sum = (sum + ((rt.seq.at(p, i).x * q.y) - (q.x * rt.seq.at(p, i).y))));
}
return (Math.abs(sum) / 2);
}
export function InduCircleVisual_centroid(p) {
let x = 0.0; let y = 0.0; let sum = 0.0;
$L1: for (const i of rt.iter(rt.seq.indices(p))) {

let q = rt.seq.at(p, ((i + 1) % rt.seq.count(p)));
let cross = ((rt.seq.at(p, i).x * q.y) - (q.x * rt.seq.at(p, i).y));
(x = (x + ((rt.seq.at(p, i).x + q.x) * cross)));
(y = (y + ((rt.seq.at(p, i).y + q.y) * cross)));
(sum = (sum + cross));
}
return rt.point((x / (3 * sum)), (y / (3 * sum)));
}
export function InduCircleVisual_corners(n) {
return rt.seq.map(rt.seq.prefix(InduCircleVisual_angles(), n), (($0) => rt.point(Math.cos((($0 * Math.PI) / 180)), Math.sin((($0 * Math.PI) / 180)))));
}
export const InduCircleVisual_regions = rt.lazy(() => rt.seq.map(new rt.Range(1, 6, true), ((n) => {
let circle = rt.seq.map(new rt.Range(0, 120, false), ((k) => {
let angle = (((2 * Math.PI) * (k + 0.37)) / 120);
return rt.point(Math.cos(angle), Math.sin(angle));
}));
let ends = InduCircleVisual_corners(n);
let result = [circle];
$L1: for (const i of rt.iter(rt.seq.indices(ends))) {

$L2: for (const j of rt.iter(new rt.Range(0, i, false))) {

result = rt.seq.flatMap(result, (($0) => InduCircleVisual_split($0, rt.seq.at(ends, i), rt.seq.at(ends, j))));
}
}
return result;
})));
export function InduCircleVisual_body(self) {
let n = Math.trunc(self.points);
let isOpen = ((n < 6) || (self.guess >= 0));
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(280, rt.text(("" + ("Kreis mit ") + rt.int(n) + (" Punkten, alle miteinander verbunden")), ("" + ("Circle with ") + rt.int(n) + (" points, all joined"))), ((context, size) => {
let radius = 126;
let center = rt.point((size.width / 2), (size.height / 2));
function place(p) {
return rt.point((center.x + (radius * p.x)), (center.y + (radius * p.y)));
}
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(rt.seq.at(InduCircleVisual_regions(), (n - 1))))) {
if (!(true)) continue; let index = $i1[0]; let region = $i1[1];
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(region, place)));
(path = rt.paths.close(path));
rt.ctx.fill(context, path, rt.alpha(SeqColor_point(), (isOpen ? (0.12 + (0.07 * (index % 4))) : 0.12)));
rt.ctx.stroke(context, path, rt.color.card, 1.5);
if (isOpen) {
Ctx_seqLabel(context, ("" + rt.int((index + 1))), place(InduCircleVisual_centroid(region)), undefined, rt.color.ink, ((n < 5) ? 13 : 10), true);
}
}
$L3: for (const p$2 of rt.iter(InduCircleVisual_corners(n))) {

Ctx_seqDot(context, place(p$2), SeqColor_point(), 6);
}
}));
let $__builder1 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(1, 6, true), (($k4) => $k4), ((k) => {
let isKnown = ((k <= n) && ((k < 6) || isOpen));
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label((isKnown ? ("" + rt.int(rt.seq.at(InduCircleVisual_counts(), (k - 1)))) : "?")), rt.appFont(16, "bold"))), ((k === n) ? rt.color.navy : rt.color.secondary)), undefined, undefined, Infinity, 34), rt.v.fill(rt.v.rounded(9), ((k === n) ? rt.color.brandYellow : rt.color.background)));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder2 = SeqSlider(rt.text("Punkte auf dem Kreis", "Points on the circle"), ("" + ("n = ") + rt.int(n)), ({ get: (() => self.points), set: (($0) => {
self.points = $0;
self.guess = (-1);
}) }), new rt.Range(1, 6, true));
let $__builder3 = null;
if ((n === 6)) {
let $__builder4 = SeqChips(rt.seq.map(InduCircleVisual_guesses(), (($0$2) => ("" + rt.int($0$2)))), rt.binding(self, "guess"));
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
let $__builder6 = InduCircleVisual_status(self, n);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder6);
})), "selection", self.points);
return $__builder0$4;
}
export function InduCircleVisual_status(self, n) {
if ((n < 6)) {
return SeqStatus(SeqStatus_Mood.neutral, ((n < 3) ? rt.text("Füge Punkte hinzu und achte auf die Zahl der Gebiete.", "Add points and watch the number of regions.") : rt.text(("" + rt.int(rt.seq.at(InduCircleVisual_counts(), (n - 1))) + (" Gebiete. Bisher hat sich die Zahl jedes Mal verdoppelt.")), ("" + rt.int(rt.seq.at(InduCircleVisual_counts(), (n - 1))) + (" regions. So far the number has doubled every time.")))));
}
if (!((self.guess >= 0))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Sechs Punkte. Wie viele Gebiete sind es? Tippe erst, dann wird gezählt.", "Six points. How many regions are there? Guess first, then we count."));
}
return ((rt.seq.at(InduCircleVisual_guesses(), self.guess) === 31) ? SeqStatus(SeqStatus_Mood.good, rt.text("Es sind 31. Das Muster „immer das Doppelte“ hat bis zum fünften Punkt gestimmt und reißt beim sechsten.", "There are 31. The pattern “always double” held up to the fifth point and breaks at the sixth.")) : SeqStatus(SeqStatus_Mood.bad, rt.text("Zähl nach: Es sind nur 31. Fünf passende Fälle haben ein Muster vorgetäuscht, das es nicht gibt.", "Count them: there are only 31. Five matching cases suggested a pattern that does not exist.")));
}
export const InduPackageVisual = rt.struct("InduPackageVisual", 'view', [{ n: "known", w: 'State', d: () => 3.0 }, { n: "phase", w: 'State', d: () => 0 }], { body: (self) => InduPackageVisual_body(self) });
export function InduPackageVisual_body(self) {
let n = Math.trunc(self.known);
let old = (induPower(n) - 1);
let package$ = [...rt.iter(rt.seq.reversed(new rt.Range(1, n, true)))];
let pegs = rt.seq.at([[rt.seq.concat([(n + 1)], package$), [], []], [[(n + 1)], package$, []], [[], package$, [(n + 1)]], [[], [], rt.seq.concat([(n + 1)], package$)]], self.phase);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(190, rt.text(("" + ("Turm aus ") + rt.int((n + 1)) + (" Scheiben, Abschnitt ") + rt.int(self.phase) + (" von 3")), ("" + ("Tower of ") + rt.int((n + 1)) + (" discs, stage ") + rt.int(self.phase) + (" of 3"))), ((context, size) => induDrawTowers(context, size, pegs, (n + 1), null, (($0) => (($0 === (n + 1)) ? SeqColor_marker() : SeqColor_point())))));
let $__builder1$2 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$2 = InduPackageVisual_part(self, ("" + rt.int(old)), rt.text("Paket weg", "package off"), (self.phase >= 1), SeqColor_point(), rt.color.white);
let $__builder1 = rt.v.color(rt.v.font(rt.v.label("+"), rt.appFont(16, "bold")), rt.color.secondary);
let $__builder2 = InduPackageVisual_part(self, "1", rt.text("große Scheibe", "large disc"), (self.phase >= 2), SeqColor_marker(), rt.color.navy);
let $__builder3 = rt.v.color(rt.v.font(rt.v.label("+"), rt.appFont(16, "bold")), rt.color.secondary);
let $__builder4 = InduPackageVisual_part(self, ("" + rt.int(old)), rt.text("Paket drauf", "package on"), (self.phase >= 3), SeqColor_point(), rt.color.white);
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3, $__builder4);
}));
let $__builder2$2 = SeqSlider(rt.text("Scheiben im Paket", "Discs in the package"), ("" + ("n = ") + rt.int(n)), ({ get: (() => self.known), set: (($0$2) => {
self.known = $0$2;
self.phase = 0;
}) }), new rt.Range(1, 6, true));
let $__builder3$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Weiter", "Next"), "arrow.right", (self.phase < 3), (() => (self.phase = (self.phase + 1))));
let $__builder1$3 = null;
if ((self.phase > 0)) {
let $__builder2$3 = SeqResetButton((() => self.phase = 0));
let $__builder3$2 = $__builder2$3;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder4$2 = SeqStatus(((self.phase === 3) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), InduPackageVisual_status(self, n, old));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$3, $__builder4$2);
})), "light", self.phase);
return $__builder0$4;
}
export function InduPackageVisual_part(self, number, title, isOn, color, ink) {
return rt.v.a11yChildren(rt.v.background(rt.v.flex(rt.v.pad(rt.v.color(rt.v.vstack(undefined, 1, (() => {
let $__builder0 = rt.v.tabular(rt.v.font(rt.v.text(number), rt.appFont(18, "bold")));
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(title), rt.appFont(11, "semibold")), 1), 0.8);
return rt.v.block($__builder0, $__builder1);
})), (isOn ? ink : rt.color.secondary)), "horizontal", 4), undefined, undefined, Infinity, 48), rt.v.fill(rt.v.rounded(11), (isOn ? color : rt.color.background))), "combine");
}
export function InduPackageVisual_status(self, n, old) {
$W2: { const $s1 = self.phase;
if (rt.eq(0, $s1)) {
return rt.text(("" + ("Angenommen, du kannst einen Turm aus ") + rt.int(n) + (" ") + ((n === 1) ? "Scheibe" : "Scheiben") + (" schon umsetzen, in ") + rt.int(old) + (" ") + ((n === 1) ? "Zug" : "Zügen") + (". Wie schaffst du dann ") + rt.int((n + 1)) + ("?")), ("" + ("Suppose you can already move a tower of ") + rt.int(n) + (" ") + ((n === 1) ? "disc" : "discs") + (", in ") + rt.int(old) + (" ") + ((n === 1) ? "move" : "moves") + (". How do you then manage ") + rt.int((n + 1)) + ("?")));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text(("" + ("Das blaue Paket steht auf Stab 2. Das kostet ") + rt.int(old) + (" ") + ((n === 1) ? "Zug" : "Züge") + (", denn das kannst du ja schon.")), ("" + ("The blue package is on peg 2. That costs ") + rt.int(old) + (" ") + ((n === 1) ? "move" : "moves") + (", because you already know how to do it.")));
break $W2; }
if (rt.eq(2, $s1)) {
return rt.text("Die große Scheibe wandert mit einem einzigen Zug auf Stab 3.", "The large disc moves to peg 3 in a single move.");
break $W2; }
{
return rt.text(("" + ("Paket obendrauf, noch einmal ") + rt.int(old) + (" ") + ((n === 1) ? "Zug" : "Züge") + (". Zusammen ") + rt.int(old) + (" + 1 + ") + rt.int(old) + (" = ") + rt.int(((2 * old) + 1)) + (". Ändere n: Der Trick bleibt derselbe.")), ("" + ("Package on top, another ") + rt.int(old) + (" ") + ((n === 1) ? "move" : "moves") + (". Together ") + rt.int(old) + (" + 1 + ") + rt.int(old) + (" = ") + rt.int(((2 * old) + 1)) + (". Change n: the trick stays the same.")));
break $W2; }
}
}
export const InduChainVisual = rt.struct("InduChainVisual", 'view', [{ n: "start", w: 'State', d: () => 0 }, { n: "gap", w: 'State', d: () => 0.0 }], { body: (self) => InduChainVisual_body(self) });
export function InduChainVisual_first(self) {
return rt.seq.at([1, 3, null], self.start);
}
export function InduChainVisual_body(self) {
let missing = Math.trunc(self.gap);
let proven = rt.set(rt.seq.filter(new rt.Range(1, 7, true), ((k) => {
let $c1, first; if (!(($c1 = InduChainVisual_first(self), true) && $c1 != null && (first = $c1, true) && (k >= first))) {
return false;
}
return ((missing < first) || (k <= missing));
})));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Anfang bei 1", "Start at 1"), rt.text("Anfang bei 3", "Start at 3"), rt.text("kein Anfang", "no start")], rt.binding(self, "start"));
let $__builder1 = SeqPlot(120, rt.text(("" + ("Kette der Aussagen, sicher wahr: ") + rt.int(rt.seq.count(proven)) + (" von 7")), ("" + ("Chain of statements, certainly true: ") + rt.int(rt.seq.count(proven)) + (" of 7"))), ((context, size) => {
let step = ((size.width - 34) / 7);
let y = 62;
$L2: for (const k$2 of rt.iter(new rt.Range(1, 7, true))) {

let x = (8 + (step * (k$2 - 0.5)));
let isProven = rt.seq.contains(proven, k$2);
let card = rt.rect((x - 14), (y - 21), 28, 42);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), card, 7), (isProven ? SeqColor_good() : rt.color.card));
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), card, 7), (isProven ? SeqColor_good() : rt.color.tertiary), 1.5);
Ctx_seqLabel(context, ("" + rt.int(k$2)), rt.point(x, y), undefined, (isProven ? rt.color.white : rt.color.secondary), 16, true);
if (rt.eq(k$2, InduChainVisual_first(self))) {
Ctx_seqLabel(context, rt.text("Anfang", "start"), rt.point(x, (y - 34)), undefined, SeqColor_good(), 11, true);
}
let from = (x + 17);
let to = ((k$2 === 7) ? (x + 27) : ((x + step) - 17));
let isMissing = (k$2 === missing);
let middle = ((from + to) / 2);
if (isMissing) {
Ctx_seqLine(context, rt.point((middle - 4), (y - 4)), rt.point((middle + 4), (y + 4)), SeqColor_bad(), 2.5);
Ctx_seqLine(context, rt.point((middle - 4), (y + 4)), rt.point((middle + 4), (y - 4)), SeqColor_bad(), 2.5);
Ctx_seqLabel(context, rt.text("fehlt", "missing"), rt.point(middle, (y + 34)), undefined, SeqColor_bad(), 11, true);
} else {
Ctx_seqLine(context, rt.point(from, y), rt.point(to, y), SeqColor_point(), 2.5);
Ctx_seqLine(context, rt.point((to - 5), (y - 5)), rt.point(to, y), SeqColor_point(), 2.5);
Ctx_seqLine(context, rt.point((to - 5), (y + 5)), rt.point(to, y), SeqColor_point(), 2.5);
}
}
Ctx_seqLabel(context, "…", rt.point((size.width - 8), y), undefined, undefined, 16, true);
}));
let $__builder2 = SeqSlider(rt.text("Fehlender Pfeil", "Missing arrow"), ((missing === 0) ? rt.text("keiner", "none") : ("" + rt.int(missing) + (" → ") + rt.int((missing + 1)))), rt.binding(self, "gap"), new rt.Range(0, 6, true));
let $__builder3 = SeqStatus(((rt.eq(InduChainVisual_first(self), 1) && (missing === 0)) ? SeqStatus_Mood.good : (rt.eq(InduChainVisual_first(self), null) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), InduChainVisual_status(self, missing));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.gap);
return $__builder0$2;
}
export function InduChainVisual_status(self, missing) {
let $c1, first; if (!(($c1 = InduChainVisual_first(self), true) && $c1 != null && (first = $c1, true))) {
return rt.text("Ohne Anfang weißt du über keine einzige Karte etwas, egal wie viele Pfeile gelten.", "Without a start you know nothing about any card, no matter how many arrows hold.");
}
if ((missing === 0)) {
return ((first === 1) ? rt.text("Anfang und alle Pfeile: Jede Karte ist sicher wahr, auch jede, die nicht mehr ins Bild passt.", "Start and all arrows: every card is certainly true, including all those that do not fit in the picture.") : rt.text("Sicher sind alle Karten ab 3. Über 1 und 2 sagt niemand etwas, denn die Pfeile zeigen nur nach rechts.", "All cards from 3 on are certain. Nothing is said about 1 and 2, because the arrows only point to the right."));
}
if ((missing < first)) {
return rt.text(("" + ("Dieser Pfeil liegt vor dem Anfang. Für die Karten ab ") + rt.int(first) + (" wird er nicht gebraucht, sie sind alle sicher.")), ("" + ("This arrow lies before the start. The cards from ") + rt.int(first) + (" on do not need it, they are all certain.")));
}
let last = ((missing === first) ? rt.text(("" + ("Nur Karte ") + rt.int(first) + (" ist sicher.")), ("" + ("Only card ") + rt.int(first) + (" is certain."))) : rt.text(("" + ("Sicher sind nur die Karten ") + rt.int(first) + (" bis ") + rt.int(missing) + "."), ("" + ("Only cards ") + rt.int(first) + (" to ") + rt.int(missing) + (" are certain."))));
return (last + rt.text(("" + (" Ab ") + rt.int((missing + 1)) + (" kommt nichts mehr an. Ein einziger fehlender Pfeil genügt dafür.")), ("" + (" From ") + rt.int((missing + 1)) + (" on nothing arrives any more. A single missing arrow is enough."))));
}
export const InduStairsVisual = rt.struct("InduStairsVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "count", w: 'State', d: () => 4.0 }], { body: (self) => InduStairsVisual_body(self) });
export function InduStairsVisual_body(self) {
let n = Math.trunc(self.count);
let sum = Math.trunc((n * (n + 1)) / 2);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Treppe", "Stairs"), rt.text("zwei Treppen", "two stairs"), rt.text("neue Spalte", "new column")], rt.binding(self, "mode"));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Treppe mit ") + rt.int(n) + (" Spalten, ") + rt.int(sum) + (" Kästchen")), ("" + ("Stairs with ") + rt.int(n) + (" columns, ") + rt.int(sum) + (" squares"))), ((context, size) => {
let cell = 21;
let left = ((size.width - (cell * (n + 1))) / 2);
let floor = (size.height - 14);
function square(column, row, color) {
let rect = rt.rect(((left + (cell * (column - 1))) + 1), ((floor - (cell * row)) + 1), (cell - 2), (cell - 2));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, 4), color);
}
let shift = ((self.mode === 1) ? 1 : 0);
$L1: for (const k of rt.iter(new rt.Range(1, n, true))) {

$L2: for (const row$2 of rt.iter(new rt.Range(1, k, true))) {

square((k + shift), row$2, SeqColor_point());
}
}
if ((self.mode === 1)) {
$L3: for (const k$2 of rt.iter(new rt.Range(1, n, true))) {

$L4: for (const row$3 of rt.iter(new rt.Range(k$2, n, true))) {

square(k$2, row$3, rt.alpha(rt.color.tertiary, 0.7));
}
}
}
if ((self.mode === 2)) {
$L5: for (const row$4 of rt.iter(new rt.Range(1, (n + 1), true))) {

square((n + 1), row$4, SeqColor_marker());
}
}
}));
let $__builder2 = SeqSlider(rt.text("Spalten n", "Columns n"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "count"), new rt.Range(1, 8, true));
let $__builder3 = SeqStatus(((self.mode === 0) ? SeqStatus_Mood.neutral : SeqStatus_Mood.good), InduStairsVisual_status(self, n, sum));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.count);
return $__builder0$2;
}
export function InduStairsVisual_status(self, n, sum) {
let terms = ((n === 1) ? "1" : ((n === 2) ? "1 + 2" : ((n === 3) ? "1 + 2 + 3" : ("" + ("1 + 2 + … + ") + rt.int(n)))));
$W2: { const $s1 = self.mode;
if (rt.eq(0, $s1)) {
return rt.text(("" + terms + (" = ? Zähl die Kästchen, oder tippe auf „zwei Treppen“ und spar dir das Zählen.")), ("" + terms + (" = ? Count the squares, or tap “two stairs” and skip the counting.")));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text(("" + ("Zwei gleiche Treppen füllen ein Rechteck mit ") + rt.int(n) + (" mal ") + rt.int((n + 1)) + (" = ") + rt.int((n * (n + 1))) + (" Kästchen. Eine Treppe hat also ") + rt.int(sum) + "."), ("" + ("Two equal stairs fill a rectangle of ") + rt.int(n) + (" by ") + rt.int((n + 1)) + (" = ") + rt.int((n * (n + 1))) + (" squares. So one staircase has ") + rt.int(sum) + "."));
break $W2; }
{
return rt.text(("" + ("Die alte Treppe (blau, ") + rt.int(sum) + (") steckt ganz in der neuen. Dazu kommt nur eine Spalte der Höhe ") + rt.int((n + 1)) + (". Zusammen ") + rt.int(((sum + n) + 1)) + "."), ("" + ("The old staircase (blue, ") + rt.int(sum) + (") sits entirely inside the new one. Only one column of height ") + rt.int((n + 1)) + (" is added. Together ") + rt.int(((sum + n) + 1)) + "."));
break $W2; }
}
}
export const InduSquareVisual = rt.struct("InduSquareVisual", 'view', [{ n: "count", w: 'State', d: () => 3.0 }, { n: "choice", w: 'State', d: () => (-1) }], { body: (self) => InduSquareVisual_body(self) });
export function InduSquareVisual_body(self) {
let n = Math.trunc(self.count);
let offered = ((self.choice < 0) ? 0 : (((2 * n) - 1) + self.choice));
let needed = ((2 * n) + 1);
let $__builder0$2 = rt.v.haptic(rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Quadrat aus ") + rt.int(n) + (" mal ") + rt.int(n) + (" Punkten mit angelegtem Winkel")), ("" + ("Square of ") + rt.int(n) + (" by ") + rt.int(n) + (" dots with an added corner strip"))), ((context, size) => {
let step = Math.min(30, ((size.height - 34) / n));
let left = ((size.width / 2) - ((step * n) / 2));
let floor = (size.height - 18);
let radius = (step * 0.32);
function place(column, row) {
return rt.point((left + (step * column)), (floor - (step * row)));
}
$L1: for (const column$2 of rt.iter(new rt.Range(0, n, false))) {

$L2: for (const row$2 of rt.iter(new rt.Range(0, n, false))) {

Ctx_seqDot(context, place(column$2, row$2), SeqColor_point(), radius);
}
}
if (!((self.choice >= 0))) {
return;
}
let slots = rt.seq.concat(rt.seq.concat(rt.seq.map(new rt.Range(0, n, false), (($0) => [n, $0])), rt.seq.map(new rt.Range(0, n, false), (($0$2) => [$0$2, n]))), [[n, n]]);
$L4: for (const $i3 of rt.iter(rt.seq.enumerated(slots))) {
if (!(true)) continue; let index = $i3[0]; let slot = $i3[1];
let p = place(slot[0], slot[1]);
if ((index < offered)) {
Ctx_seqDot(context, p, SeqColor_marker(), radius);
} else {
let hole = rt.rect((p.x - radius), (p.y - radius), (2 * radius), (2 * radius));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), hole), SeqColor_bad(), rt.strokeStyle(2, undefined, undefined, undefined, [3, 3]));
}
}
}));
let $__builder1 = SeqSlider(rt.text("Seitenlänge n", "Side length n"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "count"), new rt.Range(1, 7, true));
let $__builder2 = SeqChips(["\\(2n - 1\\)", "\\(2n\\)", "\\(2n + 1\\)"], rt.binding(self, "choice"));
let $__builder3;
if ((self.choice < 0)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Aus dem Quadrat der Seite ") + rt.int(n) + (" soll das der Seite ") + rt.int((n + 1)) + (" werden. Wie viele Punkte musst du anlegen?")), ("" + ("The square of side ") + rt.int(n) + (" should grow to side ") + rt.int((n + 1)) + (". How many dots do you have to add?"))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, rt.v.either(0, $__builder5));
} else if ((offered < needed)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, (((needed - offered) === 1) ? rt.text(("" + rt.int(offered) + (" Punkte reichen für die beiden Seiten. Die Ecke bleibt leer.")), ("" + rt.int(offered) + (" dots are enough for the two sides. The corner stays empty."))) : rt.text(("" + rt.int(offered) + (" ") + ((offered === 1) ? "Punkt reicht" : "Punkte reichen") + (" nicht, es fehlen noch zwei.")), ("" + rt.int(offered) + (" ") + ((offered === 1) ? "dot is" : "dots are") + (" not enough, two are still missing.")))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(0, rt.v.either(1, $__builder7));
} else {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Passt: ") + rt.int(n) + (" rechts, ") + rt.int(n) + (" oben und einer in der Ecke, zusammen ") + rt.int(needed) + (". Also ") + rt.int((n * n)) + (" + ") + rt.int(needed) + (" = ") + rt.int(((n + 1) * (n + 1))) + "."), ("" + ("It fits: ") + rt.int(n) + (" on the right, ") + rt.int(n) + (" on top and one in the corner, ") + rt.int(needed) + (" in total. So ") + rt.int((n * n)) + (" + ") + rt.int(needed) + (" = ") + rt.int(((n + 1) * (n + 1))) + ".")));
let $__builder9 = $__builder8;
$__builder3 = rt.v.either(1, $__builder9);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", self.choice, ((_u, now) => (now === 2))), "selection", self.count);
return $__builder0$2;
}
export const InduDoubleVisual = rt.struct("InduDoubleVisual", 'view', [{ n: "last", w: 'State', d: () => 3.0 }], { body: (self) => InduDoubleVisual_body(self) });
export function InduDoubleVisual_body(self) {
let n = Math.trunc(self.last);
let next = induPower((n + 1));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(150, rt.text(("" + ("Balken 1 bis ") + rt.int(induPower(n)) + (" hintereinander, darunter ein Balken der Länge ") + rt.int(next)), ("" + ("Bars 1 to ") + rt.int(induPower(n)) + (" in a row, below them a bar of length ") + rt.int(next))), ((context, size) => {
let left = 14;
let unit = ((size.width - 28) / next);
let x = left;
$L1: for (const k of rt.iter(new rt.Range(0, n, true))) {

let width = (unit * induPower(k));
let rect = rt.rect((x + 0.75), 34, Math.max(1.5, (width - 1.5)), 36);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, Math.min(6, (width / 4))), rt.alpha(SeqColor_point(), (0.55 + ((0.45 * k) / Math.max(n, 1)))));
if ((width > 15)) {
Ctx_seqLabel(context, ("" + rt.int(induPower(k))), rt.point((x + (width / 2)), 52), undefined, rt.color.white, 14, true);
}
(x = (x + width));
}
let hole = rt.rect((x + 1.5), 35, Math.max(2, (unit - 3)), 34);
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), hole, Math.min(5, (unit / 4))), SeqColor_bad(), 2);
Ctx_seqLabel(context, rt.text("es fehlt 1", "1 missing"), rt.point((size.width - 14), 20), rt.unit.trailing, SeqColor_bad(), 12, true);
let bar = rt.rect((left + 0.75), 86, ((unit * next) - 1.5), 36);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), bar, 6), SeqColor_marker());
Ctx_seqLabel(context, ("" + rt.int(next)), rt.point(((r) => r.x + r.width / 2)(bar), 104), undefined, rt.color.navy, 15, true);
}));
let $__builder1 = SeqSlider(rt.text("Letzte Potenz 2ⁿ", "Last power 2ⁿ"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "last"), new rt.Range(0, 5, true));
let $__builder2 = SeqStatus(SeqStatus_Mood.neutral, ((n === 0) ? rt.text("Die Summe beginnt mit 1. Bis 2 fehlt noch 1. Schiebe n nach rechts: Wie groß wird die Lücke?", "The sum starts with 1. It is 1 short of 2. Move n to the right: how big does the gap get?") : rt.text(("" + InduDoubleVisual_terms(self, n) + (" = ") + rt.int((next - 1)) + (", eins weniger als ") + rt.int(next) + (". Wohin passt die nächste Potenz ") + rt.int(next) + (", und was fehlt danach?")), ("" + InduDoubleVisual_terms(self, n) + (" = ") + rt.int((next - 1)) + (", one less than ") + rt.int(next) + (". Where does the next power ") + rt.int(next) + (" go, and what is missing afterwards?")))));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", self.last);
return $__builder0$2;
}
export function InduDoubleVisual_terms(self, n) {
return rt.seq.joined(rt.seq.map(new rt.Range(0, n, true), (($0) => ("" + rt.int(induPower($0))))), " + ");
}
export const InduTimeVisual = rt.struct("InduTimeVisual", 'view', [{ n: "discs", w: 'State', d: () => 10.0 }], { body: (self) => InduTimeVisual_body(self) });
export const InduTimeVisual_year = rt.lazy(() => 31557600.0);
export function InduTimeVisual_marks(self) {
return [[rt.text("1 Stunde", "1 hour"), 3600], [rt.text("1 Jahr", "1 year"), InduTimeVisual_year()], [rt.text("80 Jahre", "80 years"), (80 * InduTimeVisual_year())], [rt.text("Alter des Universums", "Age of the universe"), (13.8e9 * InduTimeVisual_year())]];
}
export function InduTimeVisual_body(self) {
let n = Math.trunc(self.discs);
let moves = ((n === 64) ? (BigInt("18446744073709551615")) : ((BigInt(1) << BigInt(n)) - BigInt(1)));
let seconds = Number(moves);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = InduReadout(rt.text("Züge", "Moves"), InduTimeVisual_exact(self, moves));
let $__builder1 = InduReadout(rt.text("Dauer", "Duration"), InduTimeVisual_duration(self, seconds));
let $__builder2 = SeqPlot(150, rt.text(("" + ("Zeitachse, ") + rt.int(n) + (" Scheiben dauern ") + InduTimeVisual_duration(self, seconds)), ("" + ("Time axis, ") + rt.int(n) + (" discs take ") + InduTimeVisual_duration(self, seconds))), ((context, size) => {
let left = 16; let right = (size.width - 16); let y = 78;
function x(value) {
return (left + ((right - left) * (Math.log2(Math.max(value, 1)) / 64)));
}
Ctx_seqLine(context, rt.point(left, y), rt.point(right, y), rt.alpha(rt.color.tertiary, 0.5), 8);
Ctx_seqLine(context, rt.point(left, y), rt.point(x(seconds), y), SeqColor_point(), 8);
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(InduTimeVisual_marks(self)))) {
if (!(true)) continue; let index = $i1[0]; let mark = $i1[1];
let isPassed = (seconds > mark[1]);
let isUp = ((index % 2) === 1);
let mx = x(mark[1]);
let tint = (isPassed ? SeqColor_bad() : rt.color.secondary);
Ctx_seqLine(context, rt.point(mx, y), rt.point(mx, (isUp ? (y - 28) : (y + 28))), tint, 2);
let anchor = ((index === 3) ? rt.unit.trailing : rt.unit.center);
let lx = ((index === 3) ? Math.min(right, (mx + 20)) : mx);
Ctx_seqLabel(context, mark[0], rt.point(lx, (isUp ? (y - 38) : (y + 38))), anchor, tint, 12, true);
}
Ctx_seqDot(context, rt.point(x(seconds), y), SeqColor_marker(), 9);
}));
let $__builder3 = SeqSlider(rt.text("Scheiben", "Discs"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "discs"), new rt.Range(1, 64, true));
let $__builder4 = SeqStatus(((n === 64) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), InduTimeVisual_status(self, n));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.discs);
return $__builder0$2;
}
export function InduTimeVisual_exact(self, value) {
let formatter = ({});
formatter = rt.w(formatter, "locale", null);
formatter = rt.w(formatter, "numberStyle", null);
return (rt.grouped(value) ?? ("" + rt.int(value)));
}
export function InduTimeVisual_duration(self, seconds) {
let years = (seconds / InduTimeVisual_year());
if ((seconds < 60)) {
return (rt.seqNumber(seconds, 0) + ((seconds === 1) ? rt.text(" Sekunde", " second") : rt.text(" Sekunden", " seconds")));
}
if ((seconds < 3600)) {
return (rt.seqNumber((seconds / 60), 1) + rt.text(" Minuten", " minutes"));
}
if ((seconds < 86400)) {
return (rt.seqNumber((seconds / 3600), 1) + rt.text(" Stunden", " hours"));
}
if ((years < 1)) {
return (rt.seqNumber((seconds / 86400), 1) + rt.text(" Tage", " days"));
}
if ((years < 1e6)) {
return (rt.seqNumber(years, ((years < 100) ? 1 : 0)) + rt.text(" Jahre", " years"));
}
if ((years < 1e9)) {
return (rt.seqNumber((years / 1e6), 1) + rt.text(" Mio. Jahre", " million years"));
}
return (rt.seqNumber((years / 1e9), ((years < 1e11) ? 1 : 0)) + rt.text(" Mrd. Jahre", " billion years"));
}
export function InduTimeVisual_status(self, n) {
if ((n === 64)) {
return rt.text("Der ganze Turm: rund 585 Milliarden Jahre. Das Universum ist erst 13,8 Milliarden Jahre alt.", "The whole tower: about 585 billion years. The universe is only 13.8 billion years old.");
}
if ((n >= 59)) {
return rt.text(("" + ("Bei ") + rt.int(n) + (" Scheiben reicht das Alter des Universums nicht mehr. Schiebe bis 64.")), ("" + ("With ") + rt.int(n) + (" discs the age of the universe is no longer enough. Move on to 64.")));
}
if ((n >= 32)) {
return rt.text(("" + ("Bei ") + rt.int(n) + (" Scheiben reichen 80 Jahre nicht mehr. Jede weitere Scheibe verdoppelt die Zeit.")), ("" + ("With ") + rt.int(n) + (" discs 80 years are no longer enough. Every further disc doubles the time.")));
}
return rt.text("Ein Zug pro Sekunde. Ab wie vielen Scheiben reicht ein Leben von 80 Jahren nicht mehr?", "One move per second. From how many discs on is a life of 80 years no longer enough?");
}
export const InduHorsesVisual = rt.struct("InduHorsesVisual", 'view', [{ n: "count", w: 'State', d: () => 5.0 }], { body: (self) => InduHorsesVisual_body(self) });
export function InduHorsesVisual_drawHorse(self, context, center, s, color) {
let body = rt.rect((center.x - (11 * s)), (center.y - (5 * s)), (20 * s), (10 * s));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), body, (5 * s)), color);
$L1: for (const dx of rt.iter([(-9), (-5), 3, 7])) {

Ctx_seqLine(context, rt.point((center.x + (dx * s)), (center.y + (2 * s))), rt.point((center.x + (dx * s)), (center.y + (13 * s))), color, (2.4 * s));
}
Ctx_seqLine(context, rt.point((center.x + (6 * s)), (center.y - (2 * s))), rt.point((center.x + (11 * s)), (center.y - (11 * s))), color, (5 * s));
Ctx_seqLine(context, rt.point((center.x + (11 * s)), (center.y - (11 * s))), rt.point((center.x + (16 * s)), (center.y - (8 * s))), color, (4 * s));
Ctx_seqLine(context, rt.point((center.x + (10 * s)), (center.y - (13 * s))), rt.point((center.x + (9.5 * s)), (center.y - (16 * s))), color, (2 * s));
Ctx_seqLine(context, rt.point((center.x - (10 * s)), (center.y - (2 * s))), rt.point((center.x - (14 * s)), (center.y + (6 * s))), color, (2.4 * s));
}
export function InduHorsesVisual_body(self) {
let total = Math.trunc(self.count);
let shared = (total - 2);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(170, rt.text(("" + rt.int(total) + (" Pferde, zwei Gruppen aus je ") + rt.int((total - 1)) + (", gemeinsam ") + rt.int(shared)), ("" + rt.int(total) + (" horses, two groups of ") + rt.int((total - 1)) + (", ") + rt.int(shared) + (" in common"))), ((context, size) => {
let step = Math.min(56, ((size.width - 24) / total));
let left = ((size.width / 2) - ((step * total) / 2));
let y = 86;
function bracket(a, b, level, up, color, title) {
let x0 = ((left + (step * a)) + 5);
let x1 = ((left + (step * (b + 1))) - 5);
let tip = (up ? (level + 8) : (level - 8));
Ctx_seqLine(context, rt.point(x0, level), rt.point(x1, level), color, 3);
Ctx_seqLine(context, rt.point(x0, level), rt.point(x0, tip), color, 3);
Ctx_seqLine(context, rt.point(x1, level), rt.point(x1, tip), color, 3);
Ctx_seqLabel(context, title, rt.point((size.width / 2), (up ? (level - 13) : (level + 13))), undefined, undefined, 12, true);
}
bracket(0, (total - 2), 38, true, SeqColor_point(), rt.text("Gruppe 1: alle ohne das letzte", "Group 1: all but the last"));
bracket(1, (total - 1), 134, false, SeqColor_marker(), rt.text("Gruppe 2: alle ohne das erste", "Group 2: all but the first"));
$L1: for (const k of rt.iter(new rt.Range(0, total, false))) {

let isShared = ((k > 0) && (k < (total - 1)));
let center = rt.point(((left + (step * (k + 0.5))) - 1), y);
InduHorsesVisual_drawHorse(self, context, center, Math.min(1.15, (step / 36)), (isShared ? SeqColor_good() : rt.color.tertiary));
}
}));
let $__builder1 = SeqSlider(rt.text("Pferde n + 1", "Horses n + 1"), ("" + rt.int(total)), rt.binding(self, "count"), new rt.Range(2, 7, true));
let $__builder2;
if ((shared === 0)) {
let $__builder3 = SeqStatus(SeqStatus_Mood.bad, rt.text("Kein Pferd steht in beiden Gruppen. Nichts verbindet die zwei Farben. Hier fehlt der Pfeil von A(1) nach A(2).", "No horse is in both groups. Nothing links the two colours. The arrow from A(1) to A(2) is missing here."));
let $__builder4 = $__builder3;
$__builder2 = rt.v.either(0, $__builder4);
} else {
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, ((shared === 1) ? rt.text("Ein Pferd (grün) steht in beiden Gruppen und überträgt die Farbe. Der Schritt klappt gerade noch. Nimm noch ein Pferd weg.", "One horse (green) is in both groups and passes the colour on. The step just about works. Take away one more horse.") : rt.text(("" + rt.int(shared) + (" Pferde (grün) stehen in beiden Gruppen und übertragen die Farbe. Der Schritt klappt. Wird die Zahl kleiner, was passiert dann?")), ("" + rt.int(shared) + (" horses (green) are in both groups and pass the colour on. The step works. What happens as the number gets smaller?")))));
let $__builder6 = $__builder5;
$__builder2 = rt.v.either(1, $__builder6);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", self.count);
return $__builder0$2;
}
