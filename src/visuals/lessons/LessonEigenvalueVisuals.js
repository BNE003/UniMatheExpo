// Erzeugt mit `npm run port-visuals` aus LessonEigenvalueVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const EigvVector = rt.struct("EigvVector", 'plain', [{ n: "x" }, { n: "y" }]);
export function EigvVector_init(x, y) {
const self = { v: EigvVector.raw() };
self.v = rt.w(self.v, "x", x);
self.v = rt.w(self.v, "y", y);
return self.v;
return self.v;
}
export function EigvVector_init_2(degrees, length = 1) {
const self = { v: EigvVector.raw() };
let angle = ((degrees * Math.PI) / 180);
self.v = EigvVector_init((length * Math.cos(angle)), (length * Math.sin(angle)));
return self.v;
return self.v;
}
export function EigvVector_$17(a, b) {
return EigvVector_init((a.x + b.x), (a.y + b.y));
}
export function EigvVector_$16(s, a) {
return EigvVector_init((s * a.x), (s * a.y));
}
export function EigvVector_length(self) {
return Math.sqrt(((self.x * self.x) + (self.y * self.y)));
}
export const EigvMatrix = rt.struct("EigvMatrix", 'plain', [{ n: "a" }, { n: "b" }, { n: "c" }, { n: "d" }]);
export function EigvMatrix_apply(self, v) {
return EigvVector_init(((self.a * v.x) + (self.b * v.y)), ((self.c * v.x) + (self.d * v.y)));
}
export const EigvPlane = rt.struct("EigvPlane", 'plain', [{ n: "origin" }, { n: "unit" }]);
export function EigvPlane_point(self, v) {
return rt.point((self.origin.x + (self.unit * v.x)), (self.origin.y - (self.unit * v.y)));
}
export function eigvTex(value) {
return rt.seqNumber(value, 3).replaceAll(",", "{,}").replaceAll("−", "-");
}
export function Ctx_eigvArrow(self, a, b, color, width = 3, head = 11) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 2))) {
return;
}
let size = Math.min(head, (length * 0.6));
let ux = (dx / length); let uy = (dy / length);
let neck = rt.point((b.x - (ux * size)), (b.y - (uy * size)));
Ctx_seqLine(self, a, neck, color, width);
let half = (size * 0.5);
let tip = rt.paths.empty();
(tip = rt.paths.lines(tip, [b, rt.point((neck.x - (uy * half)), (neck.y + (ux * half))), rt.point((neck.x + (uy * half)), (neck.y - (ux * half)))]));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export function Ctx_eigvChosenArrow(self, a, b) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 3))) {
return;
}
Ctx_eigvArrow(self, a, b, rt.alpha(rt.color.navy, 0.75), 5.5, 15);
Ctx_eigvArrow(self, a, rt.point((b.x - ((2.5 * dx) / length)), (b.y - ((2.5 * dy) / length))), SeqColor_marker(), 3, 11);
}
export function Ctx_eigvAxes(self, plane, rect) {
let color = rt.alpha(rt.color.tertiary, 0.7);
Ctx_seqLine(self, rt.point(rect.x, plane.origin.y), rt.point(((r) => r.x + r.width)(rect), plane.origin.y), color, 1.2);
Ctx_seqLine(self, rt.point(plane.origin.x, rect.y), rt.point(plane.origin.x, ((r) => r.y + r.height)(rect)), color, 1.2);
}
export function Ctx_eigvLine(self, plane, v, color, width = 2, dashed = false) {
if (!((EigvVector_length(v) > 1e-9))) {
return;
}
let far = EigvVector_$16((30 / EigvVector_length(v)), v);
Ctx_seqLine(self, EigvPlane_point(plane, EigvVector_$16((-1), far)), EigvPlane_point(plane, far), color, width, dashed);
}
export function Ctx_eigvTipLabel(self, text, a, b, color, distance = 14) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.max(1, Math.sqrt(((dx * dx) + (dy * dy))));
Ctx_seqLabel(self, text, rt.point((b.x + ((distance * dx) / length)), (b.y + ((distance * dy) / length))), undefined, color, 13, true);
}
export const EigvPlantsVisual = rt.struct("EigvPlantsVisual", 'view', [{ n: "young", w: 'State', d: () => 1.0 }, { n: "old", w: 'State', d: () => 0.0 }, { n: "years", w: 'State', d: () => 0 }], { body: (self) => EigvPlantsVisual_body(self) });
export const EigvPlantsVisual_maxYears = rt.lazy(() => 6);
export function EigvPlantsVisual_stock(self, start, years) {
let rows = [start];
let now = start;
$L2: for (const $i1 of rt.iter(new rt.Range(0, Math.max(0, years), false))) {

now = [(2 * now[1]), (now[0] + now[1])];
(rows = rt.seq.append(rows, now));
}
return rows;
}
export function EigvPlantsVisual_body(self) {
let start = [Math.trunc(self.young), Math.trunc(self.old)];
let rows = EigvPlantsVisual_stock(self, start, self.years);
let empty = ((start[0] + start[1]) === 0);
let steady = ((!empty) && (start[0] === start[1]));
let $__builder0$6 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.text(rt.text("Ableger", "Plantlets")), rt.color.accentText);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.text(rt.text("große Pflanzen", "Grown plants")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), rt.appFont(14, "bold"));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, EigvPlantsVisual_maxYears(), true), (($k1) => $k1), ((year) => {
let $__builder0$3 = EigvPlantsVisual_row(self, year, (rt.seq.contains(rt.seq.indices(rows), year) ? rt.seq.at(rows, year) : null), steady);
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder2$2 = SeqSlider(rt.text("Ableger am Anfang", "Plantlets at the start"), ("" + rt.int(start[0])), ({ get: (() => self.young), set: (($0) => {
self.young = $0;
self.years = 0;
}) }), new rt.Range(0, 4, true));
let $__builder3 = SeqSlider(rt.text("Große Pflanzen am Anfang", "Grown plants at the start"), ("" + rt.int(start[1])), ({ get: (() => self.old), set: (($0$2) => {
self.old = $0$2;
self.years = 0;
}) }), new rt.Range(0, 4, true));
let $__builder4 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqButton(rt.text("Ein Jahr weiter", "One year on"), "leaf.fill", ((!empty) && (self.years < EigvPlantsVisual_maxYears())), (() => self.years = Math.min((self.years + 1), EigvPlantsVisual_maxYears())));
let $__builder1$3 = null;
if ((self.years > 0)) {
let $__builder2$3 = SeqResetButton((() => self.years = 0));
let $__builder3$2 = $__builder2$3;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$5, $__builder1$3);
}));
let $__builder5 = SeqStatus(((steady && (self.years >= 2)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), EigvPlantsVisual_status(self, empty, steady));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3, $__builder4, $__builder5);
})), "light", self.years);
return $__builder0$6;
}
export function EigvPlantsVisual_row(self, year, value, steady) {
let total = ((rt.opt(value, ($o1) => $o1[0]) ?? 0) + (rt.opt(value, ($o2) => $o2[1]) ?? 0));
let share = ((total > 0) ? ((rt.opt(value, ($o3) => $o3[0]) ?? 0) / total) : 0);
return rt.v.a11yHidden(rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Jahr ") + rt.int(year)), ("" + ("Year ") + rt.int(year)))), rt.appFont(13, "semibold")), rt.color.secondary), 46, undefined, rt.al.leading);
let $__builder1 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label((rt.opt(value, (($0) => ("" + rt.int($0[0])))) ?? "")), rt.appFont(14, "bold"))), rt.color.accentText), 32, undefined, rt.al.trailing);
let $__builder2$2 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$3 = rt.v.clip(rt.v.zstack(rt.al.leading, (() => {
let $__builder0$2 = rt.v.fill(rt.v.rounded(6), rt.alpha(rt.color.tertiary, ((total > 0) ? 0.4 : 0.12)));
let $__builder1$2 = null;
if ((total > 0)) {
let $__builder2 = rt.v.frame(rt.v.fill(rt.v.rectangle(), SeqColor_point()), (geo.size.width * share));
let $__builder3 = rt.v.offset(rt.v.frame(rt.v.fill(rt.v.rectangle(), (steady ? SeqColor_good() : SeqColor_marker())), 4), Math.min((geo.size.width - 4), Math.max(0, ((geo.size.width * share) - 2))));
let $__builder4 = rt.v.block($__builder2, $__builder3);
$__builder1$2 = rt.v.maybe($__builder4);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
})), rt.v.rounded(6));
return $__builder0$3;
})), undefined, 22);
let $__builder3$2 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label((rt.opt(value, (($0$2) => ("" + rt.int($0$2[1])))) ?? "")), rt.appFont(14, "bold"))), rt.color.ink), 32, undefined, rt.al.leading);
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2);
})), "ignore"), (rt.opt(value, (($0$3) => rt.text(("" + ("Jahr ") + rt.int(year) + (": ") + rt.int($0$3[0]) + (" Ableger, ") + rt.int($0$3[1]) + (" große Pflanzen")), ("" + ("Year ") + rt.int(year) + (": ") + rt.int($0$3[0]) + (" plantlets, ") + rt.int($0$3[1]) + (" grown plants"))))) ?? "")), rt.eq(value, null));
}
export function EigvPlantsVisual_status(self, empty, steady) {
if (empty) {
return rt.text("Auf einem leeren Fensterbrett wächst nichts. Nimm mindestens eine Pflanze.", "Nothing grows on an empty window sill. Take at least one plant.");
}
if ((self.years === 0)) {
return rt.text("Stell einen Anfang ein und lass die Jahre vergehen. Beobachte die Grenze im Balken.", "Choose a start and let the years go by. Watch the border inside the bar.");
}
if (steady) {
return ((self.years < 2) ? rt.text("Beide Zahlen haben sich verdoppelt. Bleibt das so?", "Both numbers have doubled. Will it stay that way?") : rt.text("Die Grenze steht still. Jedes Jahr gibt es von beiden genau doppelt so viele.", "The border stands still. Every year there are exactly twice as many of both."));
}
return ((self.years < 4) ? rt.text("Die Grenze springt hin und her, die Mischung ist jedes Jahr eine andere.", "The border jumps back and forth, the mixture differs every year.") : rt.text("Die Sprünge werden kleiner. Findest du einen Anfang ganz ohne Sprünge?", "The jumps are getting smaller. Can you find a start with no jumps at all?"));
}
export const EigvSearchVisual = rt.struct("EigvSearchVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "angle", w: 'State', d: () => 0.0 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => EigvSearchVisual_body(self) });
export const EigvSearchVisual_Item = rt.struct("EigvSearchVisual_Item", 'plain', [{ n: "name" }, { n: "title" }, { n: "matrix" }, { n: "directions" }]);
export const EigvSearchVisual_items = rt.lazy(() => [EigvSearchVisual_Item("G", "\\(G = \\begin{pmatrix} 0 & 2 \\\\ 1 & 1 \\end{pmatrix}\\)", EigvMatrix(0, 2, 1, 1), [[45, EigvVector_init(1, 1), 2, "(1, 1)"], [153, EigvVector_init((-2), 1), (-1), "(−2, 1)"]]), EigvSearchVisual_Item("A", "\\(A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}\\)", EigvMatrix(2, 1, 1, 2), [[45, EigvVector_init(1, 1), 3, "(1, 1)"], [135, EigvVector_init((-1), 1), 1, "(−1, 1)"]])]);
export function EigvSearchVisual_hit(self, degrees, item) {
return rt.seq.firstIndexWhere(item.directions, (($0) => (Math.abs(($0[0] - degrees)) < 0.5)));
}
export function EigvSearchVisual_body(self) {
let item = rt.seq.at(EigvSearchVisual_items(), self.choice);
let match = EigvSearchVisual_hit(self, self.angle, item);
let known = rt.seq.sorted(rt.seq.filterSet(self.found, (($0) => rt.seq.contains(rt.seq.indices(item.directions), $0))));
let v = (rt.opt(match, (($0$2) => EigvVector_$16((1 / EigvVector_length(rt.seq.at(item.directions, $0$2)[1])), rt.seq.at(item.directions, $0$2)[1]))) ?? EigvVector_init_2(self.angle));
let image = EigvMatrix_apply(item.matrix, v);
let cross = Math.abs(((v.x * image.y) - (v.y * image.x))); let dot = Math.abs(((v.x * image.x) + (v.y * image.y)));
let gap = ((Math.atan2(cross, dot) * 180) / Math.PI);
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(EigvSearchVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$3) => rt.kp($kp$, $0$3)); })()), ({ get: (() => self.choice), set: (($0$4) => {
self.choice = $0$4;
self.angle = 0;
self.found = rt.set([]);
}) }));
let $__builder1 = SeqPlot(250, rt.text(("" + ("Pfeil v bei ") + rt.int(Math.trunc(self.angle)) + (" Grad und sein Bild")), ("" + ("Arrow v at ") + rt.int(Math.trunc(self.angle)) + (" degrees and its image"))), ((context, size) => {
let plane = EigvPlane(rt.point((size.width / 2), (size.height / 2)), 37);
Ctx_eigvAxes(context, plane, ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size));
$L2: for (const index of rt.iter(known)) {

Ctx_eigvLine(context, plane, rt.seq.at(item.directions, index)[1], rt.alpha(SeqColor_good(), 0.75), 3);
}
if (rt.eq(match, null)) {
Ctx_eigvLine(context, plane, v, rt.alpha(rt.color.secondary, 0.5), 1.5, true);
}
let circle = rt.rect((plane.origin.x - plane.unit), (plane.origin.y - plane.unit), (2 * plane.unit), (2 * plane.unit));
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), circle), rt.alpha(rt.color.tertiary, 0.5), 1);
let tip = EigvPlane_point(plane, image);
Ctx_eigvArrow(context, plane.origin, tip, SeqColor_point(), (rt.eq(match, null) ? 3.5 : 8), (rt.eq(match, null) ? 12 : 18));
let side = EigvVector_init((-v.y), v.x);
if (rt.eq(match, null)) {
Ctx_eigvTipLabel(context, (item.name + "v"), plane.origin, tip, SeqColor_point(), 17);
} else {
let flipped = (((v.x * image.x) + (v.y * image.y)) < 0);
Ctx_seqLabel(context, (item.name + "v"), EigvPlane_point(plane, EigvVector_$17(image, EigvVector_$16((flipped ? 0.5 : (-0.5)), side))), undefined, SeqColor_point(), 13, true);
}
Ctx_eigvChosenArrow(context, plane.origin, EigvPlane_point(plane, v));
Ctx_seqLabel(context, "v", EigvPlane_point(plane, EigvVector_$17(EigvVector_$16(0.75, v), EigvVector_$16(0.38, side))), undefined, rt.color.ink, 14, true);
}));
let $__builder2 = SeqSlider(rt.text("Richtung von v", "Direction of v"), ("" + rt.int(Math.trunc(self.angle)) + ("°")), ({ get: (() => self.angle), set: (($0$5) => {
self.angle = $0$5;
{ let $c3, index$2; if (($c3 = EigvSearchVisual_hit(self, $0$5, rt.seq.at(EigvSearchVisual_items(), self.choice)), true) && $c3 != null && (index$2 = $c3, true)) {
(($t4) => (self.found = $t4[0], $t4[1]))(rt.sets.insert(self.found, index$2));
} }
}) }), new rt.Range(0, 177, true), 3);
let $__builder3;
{ let $c5, match$2; if (($c5 = match, true) && $c5 != null && (match$2 = $c5, true)) {
let direction = rt.seq.at(item.directions, match$2);
let $__builder4 = SeqStatus(SeqStatus_Mood.good, (rt.text(("" + ("Treffer in Richtung ") + (direction[3]) + (": Das Bild liegt auf derselben Geraden, der Faktor ist ") + rt.seqNumber(direction[2]) + "."), ("" + ("A hit in direction ") + (direction[3]) + (": the image lies on the same line, the factor is ") + rt.seqNumber(direction[2]) + ".")) + ((rt.seq.count(known) === 2) ? rt.text(" Damit hast du beide.", " Now you have both.") : "")));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, ((rt.seq.count(known) === 2) ? rt.text(("" + ("Zwischen den beiden grünen Geraden kippt jeder Pfeil. Hier sind es ") + rt.seqNumber(gap, 0) + ("°.")), ("" + ("Between the two green lines every arrow tilts. Here it is ") + rt.seqNumber(gap, 0) + ("°."))) : rt.text(("" + ("Das Bild weicht um ") + rt.seqNumber(gap, 0) + ("° von der Geraden durch v ab. Dreh weiter, bis es darauf liegt.")), ("" + ("The image is ") + rt.seqNumber(gap, 0) + ("° off the line through v. Keep turning until it lies on it.")))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
} }
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", rt.seq.count(self.found), ((old, new$) => (new$ > old)));
return $__builder0$2;
}
export const EigvStretchVisual = rt.struct("EigvStretchVisual", 'view', [{ n: "task", w: 'State', d: () => 0 }, { n: "factor", w: 'State', d: () => 1.5 }], { body: (self) => EigvStretchVisual_body(self) });
export function EigvStretchVisual_tasks(self) {
return [[2, rt.text("Mach den Pfeil doppelt so lang, auf derselben Seite.", "Make the arrow twice as long, on the same side."), rt.text("λ = 2 verdoppelt die Länge und lässt die Seite gleich.", "λ = 2 doubles the length and keeps the side.")], [(-0.5), rt.text("Klapp ihn um und mach ihn halb so lang.", "Flip it and make it half as long."), rt.text("λ = −0,5: Das Minus klappt um, der Betrag halbiert die Länge.", "λ = −0.5: the minus flips it, the absolute value halves the length.")], [0, rt.text("Schick ihn auf den Nullvektor.", "Send it to the zero vector."), rt.text("Bei λ = 0 verschwindet das Bild. v selbst ist trotzdem ein Eigenvektor.", "At λ = 0 the image vanishes. v itself is still an eigenvector.")], [1, rt.text("Lass ihn genau so, wie er ist.", "Leave it exactly as it is."), rt.text("λ = 1 verändert auf dieser Geraden nichts. So war es bei den Leihrädern.", "λ = 1 changes nothing on this line. That was the case with the rental bikes.")]];
}
export function EigvStretchVisual_body(self) {
let all = EigvStretchVisual_tasks(self);
let index = Math.min(Math.max(self.task, 0), (rt.seq.count(all) - 1));
let current = rt.seq.at(all, index);
let lambda = self.factor;
let solved = (Math.abs((lambda - current[0])) < 1e-9);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(0, 4, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Auftrag ") + rt.int((index + 1)) + (" von ") + rt.int(rt.seq.count(all))), ("" + ("Task ") + rt.int((index + 1)) + (" of ") + rt.int(rt.seq.count(all))))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(current[1]), rt.appFont(16, "semibold")), rt.color.ink), false, true);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqPlot(190, rt.text(("" + ("Pfeil v und sein Bild, ") + rt.seqNumber(lambda) + (" mal v")), ("" + ("Arrow v and its image, ") + rt.seqNumber(lambda) + (" times v"))), ((context, size) => {
let plane = EigvPlane(rt.point((size.width / 2), (size.height / 2)), 27);
Ctx_eigvAxes(context, plane, ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size));
let v = EigvVector_init(2, 1);
let normal = EigvVector_$16((0.2 / EigvVector_length(v)), EigvVector_init((-1), 2));
Ctx_eigvLine(context, plane, v, (solved ? SeqColor_good() : rt.alpha(rt.color.secondary, 0.5)), (solved ? 3 : 1.5), (!solved));
let shift = EigvVector_$16((-1), normal);
let start = EigvPlane_point(plane, shift); let end = EigvPlane_point(plane, EigvVector_$17(EigvVector_$16(lambda, v), shift));
Ctx_eigvArrow(context, start, end, SeqColor_point(), 4, 13);
if ((lambda === 0)) {
Ctx_seqDot(context, plane.origin, SeqColor_point(), 6);
}
Ctx_seqLabel(context, "Av", ((lambda === 0) ? EigvPlane_point(plane, EigvVector_init(0.35, (-0.7))) : EigvPlane_point(plane, EigvVector_$17(EigvVector_$16((0.75 * lambda), v), EigvVector_init(0.35, (-0.7))))), undefined, SeqColor_point(), 14, true);
Ctx_eigvChosenArrow(context, EigvPlane_point(plane, normal), EigvPlane_point(plane, EigvVector_$17(v, normal)));
Ctx_seqLabel(context, "v", EigvPlane_point(plane, EigvVector_$17(EigvVector_$16(0.6, v), EigvVector_init((-0.35), 0.65))), undefined, rt.color.ink, 14, true);
}));
let $__builder2 = SeqSlider(rt.text("Faktor λ", "Factor λ"), ("λ = " + rt.seqNumber(lambda, 1)), rt.binding(self, "factor"), new rt.Range((-2.5), 2.5, true), 0.5);
let $__builder3;
if (solved) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, current[2]);
let $__builder5;
if (((index + 1) < rt.seq.count(all))) {
let $__builder6 = SeqButton(rt.text("Nächster Auftrag", "Next task"), "arrow.right", undefined, (() => self.task = Math.min((index + 1), (rt.seq.count(all) - 1))));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqButton(rt.text("Noch einmal", "Once more"), "arrow.counterclockwise", undefined, (() => {
self.task = 0;
self.factor = 1.5;
}));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(1, $__builder9);
}
let $__builder10 = rt.v.block($__builder4, $__builder5);
$__builder3 = rt.v.either(0, $__builder10);
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.neutral, (rt.text(("" + ("Gerade gilt Av = ") + rt.seqNumber(lambda, 1) + (" · v. ")), ("" + ("Right now Av = ") + rt.seqNumber(lambda, 1) + (" · v. "))) + EigvStretchVisual_hint(self, lambda, current[0])));
let $__builder12 = $__builder11;
$__builder3 = rt.v.either(1, $__builder12);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3);
})), "success", solved, ((_u, now) => now));
return $__builder0$3;
}
export function EigvStretchVisual_hint(self, lambda, target) {
if ((!rt.eq(target, 0) && ((lambda * target) < 0))) {
return rt.text("Der Pfeil liegt auf der falschen Seite.", "The arrow is on the wrong side.");
}
if ((lambda === 0)) {
return rt.text("Der Pfeil ist ganz verschwunden.", "The arrow has vanished completely.");
}
return ((Math.abs(lambda) > Math.abs(target)) ? rt.text("Der Pfeil ist noch zu lang.", "The arrow is still too long.") : rt.text("Der Pfeil ist noch zu kurz.", "The arrow is still too short."));
}
export const EigvGalleryVisual = rt.struct("EigvGalleryVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "tested", w: 'State', d: () => rt.set([]) }, { n: "active", w: 'State', d: () => null }], { body: (self) => EigvGalleryVisual_body(self) });
export const EigvGalleryVisual_angles = rt.lazy(() => [0, 45, 90, 135]);
export const EigvGalleryVisual_matrices = rt.lazy(() => [EigvMatrix(0, 1, 1, 0), EigvMatrix(1, 0, 0, 0), EigvMatrix(1, 1, 0, 1), EigvMatrix(0, (-1), 1, 0), EigvMatrix(2, 0, 0, 2)]);
export function EigvGalleryVisual_titles(self) {
return [rt.text("Spiegelung an y = x", "Reflection in y = x"), rt.text("Projektion auf die x-Achse", "Projection onto the x-axis"), rt.text("Scherung", "Shear"), rt.text("Drehung um 90°", "Rotation by 90°"), rt.text("Verdoppeln", "Doubling")];
}
export function EigvGalleryVisual_factor(self, matrix, index) {
let v = EigvVector_init_2(rt.seq.at(EigvGalleryVisual_angles(), index));
let w = EigvMatrix_apply(matrix, v);
let cross = ((v.x * w.y) - (v.y * w.x));
return ((Math.abs(cross) < 1e-9) ? ((v.x * w.x) + (v.y * w.y)) : null);
}
export function EigvGalleryVisual_body(self) {
let matrix = rt.seq.at(EigvGalleryVisual_matrices(), self.choice);
let done = rt.seq.sorted(rt.seq.filterSet(self.tested, (($0) => rt.seq.contains(rt.seq.indices(EigvGalleryVisual_angles()), $0))));
let shown = self.active;
let stays = rt.seq.count(rt.seq.filter(done, (($0$2) => !rt.eq(EigvGalleryVisual_factor(self, matrix, $0$2), null))));
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(EigvGalleryVisual_titles(self), ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.tested = rt.set([]);
self.active = null;
}) }));
let $__builder1 = SeqPlot(236, rt.text(("" + ("Vier Geraden durch den Ursprung, ") + rt.int(rt.seq.count(done)) + (" getestet")), ("" + ("Four lines through the origin, ") + rt.int(rt.seq.count(done)) + (" tested"))), ((context, size) => {
let plane = EigvPlane(rt.point((size.width / 2), (size.height / 2)), 34);
$L1: for (const index of rt.iter(rt.seq.indices(EigvGalleryVisual_angles()))) {

let v = EigvVector_init_2(rt.seq.at(EigvGalleryVisual_angles(), index));
let isDone = rt.seq.contains(done, index);
let keeps = !rt.eq(EigvGalleryVisual_factor(self, matrix, index), null);
Ctx_eigvLine(context, plane, v, ((!isDone) ? rt.color.tertiary : (keeps ? SeqColor_good() : rt.alpha(SeqColor_bad(), 0.7))), (isDone ? 3 : 1.5), (isDone && (!keeps)));
}
{ let $c2, shown$2; if (($c2 = shown, true) && $c2 != null && (shown$2 = $c2, true) && rt.seq.contains(rt.seq.indices(EigvGalleryVisual_angles()), shown$2)) {
let v$2 = EigvVector_init_2(rt.seq.at(EigvGalleryVisual_angles(), shown$2), 1.5);
let image = EigvMatrix_apply(matrix, v$2);
let tip = EigvPlane_point(plane, image);
Ctx_eigvArrow(context, plane.origin, tip, SeqColor_point(), (rt.eq(EigvGalleryVisual_factor(self, matrix, shown$2), null) ? 4 : 8), (rt.eq(EigvGalleryVisual_factor(self, matrix, shown$2), null) ? 13 : 18));
if ((EigvVector_length(image) < 1e-9)) {
Ctx_seqDot(context, plane.origin, SeqColor_point(), 7);
}
Ctx_eigvChosenArrow(context, plane.origin, EigvPlane_point(plane, v$2));
} }
}));
let $__builder2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$4 = rt.v.each(rt.seq.indices(EigvGalleryVisual_angles()), (($k3) => $k3), ((index$2) => {
let isDone$2 = rt.seq.contains(done, index$2);
let keeps$2 = !rt.eq(EigvGalleryVisual_factor(self, matrix, index$2), null);
let $__builder0$3 = rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => {
(($t4) => (self.tested = $t4[0], $t4[1]))(rt.sets.insert(self.tested, index$2));
self.active = index$2;
}))), (() => {
let $__builder0$2 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(Math.trunc(rt.seq.at(EigvGalleryVisual_angles(), index$2))) + ("°"))), rt.appFont(16, "bold")), (isDone$2 ? rt.color.white : rt.color.ink)), undefined, undefined, Infinity, 44), rt.v.fill(rt.v.rounded(12), ((!isDone$2) ? rt.color.background : (keeps$2 ? SeqColor_good() : SeqColor_bad())))), rt.v.stroke(rt.v.rounded(12), (rt.eq(shown, index$2) ? rt.color.ink : rt.color.clear), 2));
return $__builder0$2;
})), rt.text(("" + ("Gerade bei ") + rt.int(Math.trunc(rt.seq.at(EigvGalleryVisual_angles(), index$2))) + (" Grad testen")), ("" + ("Test the line at ") + rt.int(Math.trunc(rt.seq.at(EigvGalleryVisual_angles(), index$2))) + (" degrees"))));
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder3 = SeqStatus((rt.opt(shown, (($0$4) => (!rt.eq(EigvGalleryVisual_factor(self, matrix, $0$4), null) ? SeqStatus_Mood.good : SeqStatus_Mood.bad))) ?? SeqStatus_Mood.neutral), EigvGalleryVisual_status(self, rt.opt(shown, (($0$5) => [$0$5, EigvGalleryVisual_factor(self, matrix, $0$5)])), rt.seq.count(done), stays));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", rt.seq.count(self.tested));
return $__builder0$5;
}
export function EigvGalleryVisual_status(self, result, count, stays) {
let $c1, result$2; if (!(($c1 = result, true) && $c1 != null && (result$2 = $c1, true))) {
return rt.text("Welche der vier Geraden fallen auf sich selbst? Tippe zum Testen auf einen Winkel.", "Which of the four lines are mapped to themselves? Tap an angle to test it.");
}
let text;
$W3: { const $s2 = result$2[1];
if ($s2 == null) {
text = rt.text("Der blaue Pfeil liegt auf einer anderen Geraden. Kein Eigenvektor.", "The blue arrow lies on a different line. Not an eigenvector.");
break $W3; }
{ let value; if ($s2 != null && (value = $s2, true)) {
text = rt.text("Alles landet auf dem Nullpunkt. Das ist das 0-Fache, also Eigenwert 0.", "Everything lands on the origin. That is 0 times the vector, so the eigenvalue is 0.");
break $W3; } }
{ let value$2; if ($s2 != null && (value$2 = $s2, true)) {
text = rt.text(("" + ("Die Gerade bleibt. Eigenwert ") + rt.seqNumber(value$2) + "."), ("" + ("The line stays. Eigenvalue ") + rt.seqNumber(value$2) + "."));
break $W3; } }
}
if ((count === rt.seq.count(EigvGalleryVisual_angles()))) {
(text = (text + (" " + ((stays === 0) ? rt.text("Von den vier bleibt keine.", "None of the four stays.") : ((stays === 1) ? rt.text("Von den vier bleibt nur eine.", "Only one of the four stays.") : ((stays === 4) ? rt.text("Alle vier bleiben.", "All four stay.") : rt.text("Von den vier bleiben zwei.", "Two of the four stay.")))))));
}
return text;
}
export const EigvCollapseVisual = rt.struct("EigvCollapseVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "lambda", w: 'State', d: () => 0.0 }, { n: "low", w: 'State', d: () => 0.0 }, { n: "high", w: 'State', d: () => 0.0 }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => EigvCollapseVisual_body(self) });
export const EigvCollapseVisual_Item = rt.struct("EigvCollapseVisual_Item", 'plain', [{ n: "name" }, { n: "matrix" }, { n: "range" }, { n: "ticks" }, { n: "roots" }]);
export const EigvCollapseVisual_items = rt.lazy(() => [EigvCollapseVisual_Item("G", EigvMatrix(0, 2, 1, 1), new rt.Range((-2), 3, true), [(-2), (-1), 0, 1, 2, 3], [[(-1), EigvVector_init((-2), 1), "(−2, 1)"], [2, EigvVector_init(1, 1), "(1, 1)"]]), EigvCollapseVisual_Item("A", EigvMatrix(2, 1, 1, 2), new rt.Range(0, 4, true), [0, 1, 2, 3, 4], [[1, EigvVector_init((-1), 1), "(−1, 1)"], [3, EigvVector_init(1, 1), "(1, 1)"]])]);
export function EigvCollapseVisual_body(self) {
let item = rt.seq.at(EigvCollapseVisual_items(), self.choice);
let t = Math.min(Math.max(self.lambda, item.range.lowerBound), item.range.upperBound);
let from = Math.min(t, Math.max(self.low, item.range.lowerBound)); let to = Math.max(t, Math.min(self.high, item.range.upperBound));
let det = (($0) => (((item.matrix.a - $0) * (item.matrix.d - $0)) - (item.matrix.b * item.matrix.c)));
let value = det(t);
let root = rt.seq.firstWhere(item.roots, (($0$2) => (Math.abs(($0$2[0] - t)) < 1e-6)));
let known = rt.seq.filter(rt.seq.indices(item.roots), (($0$3) => rt.seq.contains(self.found, $0$3)));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(G = \\begin{pmatrix} 0 & 2 \\\\ 1 & 1 \\end{pmatrix}\\)", "\\(A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}\\)"], ({ get: (() => self.choice), set: (($0$4) => {
self.choice = $0$4;
self.lambda = 0;
self.low = 0;
self.high = 0;
self.found = rt.set([]);
}) }));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Parallelogramm der Spalten mit der Fläche ") + rt.seqNumber(value) + (" und Kurve der Determinante")), ("" + ("Parallelogram of the columns with area ") + rt.seqNumber(value) + (" and graph of the determinant"))), ((context, size) => {
let half = (size.width / 2);
let left = context;
(left = rt.ctx.clip(left, rt.paths.rect(rt.paths.empty(), rt.rect(0, 0, (half - 4), size.height))));
let plane = EigvPlane(rt.point(((half / 2) - 2), ((size.height / 2) + 14)), 17);
Ctx_eigvAxes(left, plane, rt.rect(0, 24, half, (size.height - 24)));
let first = EigvVector_init((item.matrix.a - t), item.matrix.c); let second = EigvVector_init(item.matrix.b, (item.matrix.d - t));
let tint = (!rt.eq(root, null) ? SeqColor_good() : ((value > 0) ? SeqColor_point() : SeqColor_bad()));
{ let $c1, root$2; if (($c1 = root, true) && $c1 != null && (root$2 = $c1, true)) {
Ctx_eigvLine(left, plane, root$2[1], rt.alpha(SeqColor_good(), 0.8), 2, true);
} }
let area = rt.paths.empty();
(area = rt.paths.lines(area, [plane.origin, EigvPlane_point(plane, first), EigvPlane_point(plane, EigvVector_$17(first, second)), EigvPlane_point(plane, second)]));
(area = rt.paths.close(area));
rt.ctx.fill(left, area, rt.alpha(tint, 0.28));
rt.ctx.stroke(left, area, tint, rt.strokeStyle(1.5, undefined, "round"));
Ctx_eigvArrow(left, plane.origin, EigvPlane_point(plane, first), rt.color.ink, 2.5, 10);
Ctx_eigvArrow(left, plane.origin, EigvPlane_point(plane, second), rt.color.ink, 2.5, 10);
Ctx_seqLabel(left, rt.text(("" + ("Spalten von ") + item.name + (" − λE")), ("" + ("Columns of ") + item.name + (" − λE"))), rt.point(8, 13), rt.unit.leading, undefined, undefined, true);
Ctx_seqLine(context, rt.point(half, 8), rt.point(half, (size.height - 8)), rt.alpha(rt.color.tertiary, 0.5), 1);
let right = context;
(right = rt.ctx.translate(right, half, 0));
let scale = SeqScale(new rt.Range((item.range.lowerBound - 0.2), (item.range.upperBound + 0.2), true), new rt.Range((-2.8), 5.2, true), rt.size(half, size.height), 24);
Ctx_seqAxes(right, scale, item.ticks, [(-2), 0, 2, 4], 0);
Ctx_seqLine(right, SeqScale_point(scale, (item.range.lowerBound - 0.2), 0), SeqScale_point(scale, (item.range.upperBound + 0.2), 0), rt.color.secondary, 1.5);
if (((to - from) > 1e-6)) {
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(new rt.Range(0, 60, true), ((step) => {
let x = (from + (((to - from) * step) / 60));
return SeqScale_point(scale, x, det(x));
}))));
rt.ctx.stroke(right, curve, SeqColor_point(), rt.strokeStyle(3, "round", "round"));
}
$L2: for (const index of rt.iter(known)) {

Ctx_seqDot(right, SeqScale_point(scale, rt.seq.at(item.roots, index)[0], 0), SeqColor_good(), 5, true);
}
let dot = SeqScale_point(scale, t, value);
Ctx_seqDot(right, dot, rt.alpha(rt.color.navy, 0.75), 7);
Ctx_seqDot(right, dot, SeqColor_marker(), 5);
Ctx_seqLabel(right, "det", rt.point((scale.left + 4), 13), rt.unit.leading, undefined, undefined, true);
}));
let $__builder2 = SeqSlider(rt.text("Wert von λ", "Value of λ"), ((("λ = " + rt.seqNumber(t)) + ",  det = ") + rt.seqNumber(value)), ({ get: (() => t), set: ((new$) => {
self.lambda = new$;
self.low = Math.min(self.low, new$);
self.high = Math.max(self.high, new$);
{ let $c3, index$2; if (($c3 = rt.seq.firstIndexWhere(rt.seq.at(EigvCollapseVisual_items(), self.choice).roots, (($0$5) => (Math.abs(($0$5[0] - new$)) < 1e-6))), true) && $c3 != null && (index$2 = $c3, true)) {
(($t4) => (self.found = $t4[0], $t4[1]))(rt.sets.insert(self.found, index$2));
} }
}) }), item.range, 0.25);
let $__builder3;
{ let $c5, root$3; if (($c5 = root, true) && $c5 != null && (root$3 = $c5, true)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Zusammengeklappt: λ = ") + rt.seqNumber(root$3[0]) + (" ist ein Eigenwert. Die Richtung ") + (root$3[2]) + (", hier gestrichelt, fällt auf null.")), ("" + ("Collapsed: λ = ") + rt.seqNumber(root$3[0]) + (" is an eigenvalue. The direction ") + (root$3[2]) + (", shown dashed, falls to zero."))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, ((rt.seq.count(known) === rt.seq.count(item.roots)) ? rt.text("Beide Eigenwerte sind gefunden. Überall sonst hat das Parallelogramm eine Fläche.", "Both eigenvalues are found. Everywhere else the parallelogram has an area.") : ((value > 0) ? rt.text("Das Parallelogramm ist offen, nur der Nullvektor geht auf null. Schiebe λ weiter.", "The parallelogram is open, only the zero vector goes to zero. Keep moving λ.") : rt.text("Das Minus heißt nur, dass die Orientierung umgedreht ist. Zusammengeklappt ist hier nichts. Schiebe λ weiter.", "The minus only means that the orientation is reversed. Nothing has collapsed here. Keep moving λ."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
} }
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "success", rt.seq.count(self.found), ((old, new$$2) => (new$$2 > old)));
return $__builder0$2;
}
export const EigvVanishVisual = rt.struct("EigvVanishVisual", 'view', [{ n: "c", w: 'State', d: () => 1.0 }], { body: (self) => EigvVanishVisual_body(self) });
export function EigvVanishVisual_body(self) {
let value = self.c;
let matrix = EigvMatrix(1, 1, value, 1);
let root = ((value >= 0) ? Math.sqrt(value) : null);
let exact = ((value === 1) || (value === 0.25));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text(("" + ("Pfeile und ihre Bilder für c gleich ") + rt.seqNumber(value) + (", daneben die Parabel")), ("" + ("Arrows and their images for c equal to ") + rt.seqNumber(value) + (", next to the parabola"))), ((context, size) => {
let half = (size.width / 2);
let left = context;
(left = rt.ctx.clip(left, rt.paths.rect(rt.paths.empty(), rt.rect(0, 0, (half - 4), size.height))));
let plane = EigvPlane(rt.point(((half / 2) - 2), ((size.height / 2) + 8)), 36);
Ctx_eigvAxes(left, plane, rt.rect(0, 24, half, (size.height - 24)));
$L1: for (const step of rt.iter(new rt.Range(0, 16, false))) {

let v = EigvVector_init_2((step * 22.5));
let from = EigvPlane_point(plane, v); let to = EigvPlane_point(plane, EigvMatrix_apply(matrix, v));
Ctx_seqLine(left, plane.origin, from, rt.alpha(rt.color.tertiary, 0.7), 1);
Ctx_eigvArrow(left, from, to, rt.alpha(SeqColor_point(), 0.65), 1.5, 6);
}
{ let $c2, root$2; if (($c2 = root, true) && $c2 != null && (root$2 = $c2, true)) {
Ctx_eigvLine(left, plane, EigvVector_init(1, root$2), SeqColor_good(), 3.5);
Ctx_eigvLine(left, plane, EigvVector_init(1, (-root$2)), SeqColor_good(), 3.5);
} }
Ctx_seqLabel(left, rt.text("Von v nach Av", "From v to Av"), rt.point(8, 13), rt.unit.leading, undefined, undefined, true);
Ctx_seqLine(context, rt.point(half, 8), rt.point(half, (size.height - 8)), rt.alpha(rt.color.tertiary, 0.5), 1);
let right = context;
(right = rt.ctx.translate(right, half, 0));
let scale = SeqScale(new rt.Range((-0.7), 2.7, true), new rt.Range((-1.4), 3.4, true), rt.size(half, size.height), 24);
Ctx_seqAxes(right, scale, [0, 1, 2], [(-1), 0, 1, 2, 3], 0);
Ctx_seqLine(right, SeqScale_point(scale, (-0.7), 0), SeqScale_point(scale, 2.7, 0), rt.color.secondary, 1.5);
let curve = rt.paths.empty();
let points = rt.seq.compactMap(new rt.Range(0, 80, true), ((step$2) => {
let x = ((-0.7) + ((3.4 * step$2) / 80));
let y = (((1 - x) * (1 - x)) - value);
return ((y <= 3.4) ? SeqScale_point(scale, x, y) : null);
}));
(curve = rt.paths.lines(curve, points));
rt.ctx.stroke(right, curve, ((value < 0) ? SeqColor_bad() : SeqColor_point()), rt.strokeStyle(3, "round", "round"));
{ let $c3, root$3; if (($c3 = root, true) && $c3 != null && (root$3 = $c3, true)) {
Ctx_seqDot(right, SeqScale_point(scale, (1 - root$3), 0), SeqColor_good(), 5, true);
Ctx_seqDot(right, SeqScale_point(scale, (1 + root$3), 0), SeqColor_good(), 5, true);
} }
Ctx_seqLabel(right, "det(A − λE)", rt.point(((half / 2) + 8), 13), undefined, undefined, undefined, true);
}));
let $__builder1$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.math(("" + ("\\(A = \\begin{pmatrix} 1 & 1 \\\\ ") + eigvTex(value) + (" & 1 \\end{pmatrix}\\)")), 17), rt.color.ink);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((rt.opt(root, (($0) => (($0 === 0) ? "λ = 1" : ((((exact ? "λ = " : "λ ≈ ") + rt.seqNumber((1 - $0))) + rt.text(" und ", " and ")) + rt.seqNumber((1 + $0)))))) ?? rt.text("kein reelles λ", "no real λ"))), rt.appFont(15, "bold")), (rt.eq(root, null) ? SeqColor_bad() : rt.color.success));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Eintrag c", "Entry c"), ("c = " + rt.seqNumber(value)), rt.binding(self, "c"), new rt.Range((-1), 1, true), 0.25);
let $__builder3 = SeqStatus(((value > 0) ? SeqStatus_Mood.neutral : ((value === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), ((value > 0) ? rt.text("Zwei Eigengeraden, zwei Nullstellen. Mach c kleiner und sieh zu, wie sie sich nähern.", "Two eigenlines, two zeros. Make c smaller and watch them approach each other.") : ((value === 0) ? rt.text("Die Scherung: Beide Geraden sind zu einer verschmolzen, die Parabel berührt die Achse nur noch.", "The shear: both lines have merged into one, the parabola only touches the axis.") : rt.text("Jetzt kippt jeder Pfeil. Die Parabel liegt ganz über der Achse, es gibt keinen reellen Eigenwert.", "Now every arrow tilts. The parabola lies entirely above the axis, there is no real eigenvalue."))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "selection", value);
return $__builder0$3;
}
export const EigvOpsVisual = rt.struct("EigvOpsVisual", 'view', [{ n: "goal", w: 'State', d: () => 0 }, { n: "steps", w: 'State', d: () => [] }], { body: (self) => EigvOpsVisual_body(self) });
export const EigvOpsVisual_Step = rt.enum("EigvOpsVisual_Step", [{ n: "plus" }, { n: "minus" }, { n: "square" }, { n: "inverse" }]);
export const EigvOpsVisual_goals = rt.lazy(() => [[0, 2], [0, 8], [0.5, 0.25]]);
export const EigvOpsVisual_maxSteps = rt.lazy(() => 5);
export function EigvOpsVisual_run(self, steps) {
let p = 1.0; let q = 3.0; let name = "A"; let isSum = false;
$L1: for (const step of rt.iter(steps)) {

let base = (isSum ? (("(" + name) + ")") : name);
$W3: { const $s2 = step;
if (rt.is($s2, "plus")) {
(p = (p + 1));
(q = (q + 1));
(name = (name + " + E"));
isSum = true;
break $W3; }
if (rt.is($s2, "minus")) {
(p = (p - 1));
(q = (q - 1));
(name = (name + " - E"));
isSum = true;
break $W3; }
if (rt.is($s2, "square")) {
(p = (p * p));
(q = (q * q));
name = (((isSum || !rt.eq(name, "A")) ? (("(" + name) + ")") : base) + "^2");
isSum = false;
break $W3; }
if (rt.is($s2, "inverse")) {
if (!((Math.abs(p) > 1e-9) && (Math.abs(q) > 1e-9))) {
continue $L1;
}
p = (1 / p);
q = (1 / q);
name = (((isSum || !rt.eq(name, "A")) ? (("(" + name) + ")") : base) + "^{-1}");
isSum = false;
break $W3; }
}
}
return [p, q, name];
}
export function EigvOpsVisual_body(self) {
let round = Math.min(Math.max(self.goal, 0), (rt.seq.count(EigvOpsVisual_goals()) - 1));
let target = rt.seq.at(EigvOpsVisual_goals(), round);
let now = EigvOpsVisual_run(self, self.steps);
let singular = ((Math.abs(now[0]) < 1e-9) || (Math.abs(now[1]) < 1e-9));
let solved = ((Math.abs((now[0] - target[0])) < 1e-6) && (Math.abs((now[1] - target[1])) < 1e-6));
let open = ((!solved) && (rt.seq.count(self.steps) < EigvOpsVisual_maxSteps()));
let large = (Math.max(Math.abs(now[0]), Math.abs(now[1])) > 30);
let $__builder0$6 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Ziel ") + rt.int((round + 1)) + (" von 3")), ("" + ("Goal ") + rt.int((round + 1)) + (" of 3")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((((rt.text("Eigenwerte ", "Eigenvalues ") + rt.seqNumber(target[0])) + rt.text(" und ", " and ")) + rt.seqNumber(target[1]))), rt.appFont(15, "bold")), rt.color.success);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = SeqPlot(124, rt.text(("" + ("Zahlengerade mit den Eigenwerten ") + rt.seqNumber(now[0]) + (" und ") + rt.seqNumber(now[1])), ("" + ("Number line with the eigenvalues ") + rt.seqNumber(now[0]) + (" and ") + rt.seqNumber(now[1]))), ((context, size) => {
let left = 20; let width = (size.width - 40);
let position = (($0) => (left + (width * ((Math.min(10.4, Math.max((-2.4), $0)) + 2) / 12))));
let y = 78;
Ctx_seqLine(context, rt.point(6, y), rt.point((size.width - 6), y), rt.color.secondary, 1.5);
$L1: for (const tick of rt.iter(rt.seq.stride((-2), 10, 1, true))) {

let x = position(tick);
Ctx_seqLine(context, rt.point(x, (y - 4)), rt.point(x, (y + 4)), rt.color.secondary, 1.2);
if (((tick % 2) === 0)) {
Ctx_seqLabel(context, rt.seqNumber(tick), rt.point(x, (y + 24)));
}
}
$L2: for (const value of rt.iter([target[0], target[1]])) {

let x$2 = position(value);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((x$2 - 11), (y - 11), 22, 22)), SeqColor_good(), 3);
}
let a = position(now[0]); let b = position(now[1]);
Ctx_seqDot(context, rt.point(a, y), SeqColor_point(), 6);
Ctx_seqDot(context, rt.point(b, y), SeqColor_point(), 6);
let equal = (Math.abs((now[0] - now[1])) < 1e-9);
let near = (Math.abs((a - b)) < 34);
Ctx_seqLabel(context, ("(−1, 1): " + EigvOpsVisual_shown(self, now[0])), rt.point(Math.min((size.width - 50), Math.max(50, a)), ((near || equal) ? 18 : 34)), undefined, SeqColor_point(), 13, true);
Ctx_seqLabel(context, ("(1, 1): " + EigvOpsVisual_shown(self, now[1])), rt.point(Math.min((size.width - 50), Math.max(50, b)), ((near || equal) ? 40 : (34 - ((Math.abs((a - b)) < 104) ? 18 : 0)))), undefined, SeqColor_point(), 13, true);
}));
let $__builder2$2 = rt.v.color(rt.v.math(("" + ("\\(") + (now[2]) + (" ") + (EigvOpsVisual_isExact(self, now[0], now[1]) ? "=" : "\\approx") + (" ") + EigvOpsVisual_matrix(self, now[0], now[1]) + ("\\)")), 16), rt.color.ink);
let $__builder3$2 = rt.v.vstack(undefined, 8, (() => {
let $__builder0$4 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$3 = SeqButton("+ E", undefined, open, (() => EigvOpsVisual_add(self, EigvOpsVisual_Step.plus)));
let $__builder1$3 = SeqButton("− E", undefined, open, (() => EigvOpsVisual_add(self, EigvOpsVisual_Step.minus)));
let $__builder2$3 = null;
if ((!rt.seq.isEmpty(self.steps))) {
let $__builder3 = SeqResetButton((() => self.steps = []));
let $__builder4 = $__builder3;
$__builder2$3 = rt.v.maybe($__builder4);
} else {
$__builder2$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3, $__builder2$3);
}));
let $__builder1$5 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$5 = SeqButton(rt.text("Quadrieren", "Square"), undefined, (open && (!large)), (() => {
if ((!large)) {
EigvOpsVisual_add(self, EigvOpsVisual_Step.square);
}
}));
let $__builder1$4 = SeqButton(rt.text("Invertieren", "Invert"), undefined, (open && (!singular)), (() => {
if ((!singular)) {
EigvOpsVisual_add(self, EigvOpsVisual_Step.inverse);
}
}));
return rt.v.block($__builder0$5, $__builder1$4);
}));
return rt.v.block($__builder0$4, $__builder1$5);
}));
let $__builder4$2;
if (solved) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Getroffen mit ") + ((rt.seq.count(self.steps) === 1) ? "einem Schritt" : ("" + rt.int(rt.seq.count(self.steps)) + (" Schritten"))) + (". Die Eigenvektoren sind immer noch (−1, 1) und (1, 1).")), ("" + ("Reached in ") + ((rt.seq.count(self.steps) === 1) ? "one step" : ("" + rt.int(rt.seq.count(self.steps)) + (" steps"))) + (". The eigenvectors are still (−1, 1) and (1, 1)."))));
let $__builder6;
if (((round + 1) < rt.seq.count(EigvOpsVisual_goals()))) {
let $__builder7 = SeqButton(rt.text("Nächstes Ziel", "Next goal"), "arrow.right", undefined, (() => {
self.goal = Math.min((round + 1), (rt.seq.count(EigvOpsVisual_goals()) - 1));
self.steps = [];
}));
let $__builder8 = $__builder7;
$__builder6 = rt.v.either(0, $__builder8);
} else {
let $__builder9 = SeqButton(rt.text("Von vorn", "Start over"), "arrow.counterclockwise", undefined, (() => {
self.goal = 0;
self.steps = [];
}));
let $__builder10 = $__builder9;
$__builder6 = rt.v.either(1, $__builder10);
}
let $__builder11 = rt.v.block($__builder5, $__builder6);
$__builder4$2 = rt.v.either(0, rt.v.either(0, $__builder11));
} else if ((rt.seq.count(self.steps) >= EigvOpsVisual_maxSteps())) {
let $__builder12 = SeqStatus(SeqStatus_Mood.bad, rt.text("Das waren fünf Schritte. Jedes Ziel geht mit höchstens zwei. Fang neu an.", "That was five steps. Every goal takes at most two. Start again."));
let $__builder13 = $__builder12;
$__builder4$2 = rt.v.either(0, rt.v.either(1, $__builder13));
} else if (singular) {
let $__builder14 = SeqStatus(SeqStatus_Mood.bad, rt.text("0 ist gerade ein Eigenwert. Diese Matrix kann man nicht invertieren.", "0 is an eigenvalue right now. This matrix cannot be inverted."));
let $__builder15 = $__builder14;
$__builder4$2 = rt.v.either(1, rt.v.either(0, $__builder15));
} else {
let $__builder16 = SeqStatus(SeqStatus_Mood.neutral, (rt.seq.isEmpty(self.steps) ? rt.text("Beide Eigenwerte machen jeden Schritt gleichzeitig mit. Bring sie in die grünen Ringe.", "Both eigenvalues take every step at the same time. Bring them into the green rings.") : rt.text(("" + ("Jetzt sind es ") + EigvOpsVisual_shown(self, now[0]) + (" und ") + EigvOpsVisual_shown(self, now[1]) + "."), ("" + ("Now they are ") + EigvOpsVisual_shown(self, now[0]) + (" and ") + EigvOpsVisual_shown(self, now[1]) + "."))));
let $__builder17 = $__builder16;
$__builder4$2 = rt.v.either(1, rt.v.either(1, $__builder17));
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4$2);
})), "success", solved, ((_u, now$2) => now$2));
return $__builder0$6;
}
export function EigvOpsVisual_add(self, step) {
if (!((rt.seq.count(self.steps) < EigvOpsVisual_maxSteps()))) {
return;
}
(self.steps = rt.seq.append(self.steps, step));
}
export function EigvOpsVisual_isExact(self, low, high) {
return rt.seq.every([((high + low) / 2), ((high - low) / 2)], (($0) => (Math.abs((($0 * 1000) - rt.round(($0 * 1000)))) < 1e-6)));
}
export function EigvOpsVisual_shown(self, value) {
let hundredfold = (value * 100);
return (((Math.abs((hundredfold - rt.round(hundredfold))) < 1e-6) ? "" : "≈ ") + rt.seqNumber(value));
}
export function EigvOpsVisual_matrix(self, low, high) {
let a = eigvTex(((high + low) / 2)); let b = eigvTex(((high - low) / 2));
return ("" + ("\\begin{pmatrix} ") + a + (" & ") + b + (" \\\\ ") + b + (" & ") + a + (" \\end{pmatrix}"));
}
export const EigvMixVisual = rt.struct("EigvMixVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "year", w: 'State', d: () => 0.0 }], { body: (self) => EigvMixVisual_body(self) });
export const EigvMixVisual_starts = rt.lazy(() => [["(3, 0)", 1, (-1)], ["(0, 3)", 2, 1], ["(2, 2)", 2, 0]]);
export function EigvMixVisual_body(self) {
let start = rt.seq.at(EigvMixVisual_starts(), self.choice);
let k = Math.trunc(self.year);
let sign = (((k % 2) === 0) ? 1 : (-1));
let power = Math.pow(2, k);
let main = EigvVector_$16(start[1], EigvVector_init(1, 1));
let rest = EigvVector_$16(((start[2] * sign) / power), EigvVector_init((-2), 1));
let young = ((start[1] * power) - ((2 * start[2]) * sign)); let old = ((start[1] * power) + (start[2] * sign));
let share = (((young + old) > 0) ? ((100 * young) / (young + old)) : 0);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(EigvMixVisual_starts(), (() => { let $kp$ = (($k1) => $k1[0]); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.year = 0;
}) }));
let $__builder1 = SeqPlot(236, rt.text(("" + ("Bestand nach ") + rt.int(k) + (" Jahren als Summe zweier Eigenvektoren")), ("" + ("Stock after ") + rt.int(k) + (" years as a sum of two eigenvectors"))), ((context, size) => {
let plane = EigvPlane(rt.point((size.width * 0.3), (size.height - 62)), 48);
Ctx_eigvAxes(context, plane, ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size));
Ctx_eigvLine(context, plane, EigvVector_init(1, 1), rt.alpha(SeqColor_good(), 0.35), 2);
let middle = EigvPlane_point(plane, main); let tip = EigvPlane_point(plane, EigvVector_$17(main, rest));
Ctx_eigvArrow(context, plane.origin, middle, SeqColor_good(), 5, 15);
Ctx_eigvArrow(context, middle, tip, SeqColor_bad(), 4, 13);
Ctx_eigvArrow(context, plane.origin, tip, SeqColor_point(), 3, 12);
Ctx_seqDot(context, tip, SeqColor_point(), 5);
Ctx_seqLabel(context, rt.text("Ableger", "Plantlets"), rt.point((size.width - 8), (plane.origin.y + 12)), rt.unit.trailing);
Ctx_seqLabel(context, rt.text("große Pflanzen", "Grown plants"), rt.point((plane.origin.x - 6), 12), rt.unit.trailing);
}));
let $__builder2$2 = rt.v.vstack(0, 5, (() => {
let $__builder0$2 = EigvMixVisual_legend(self, SeqColor_good(), rt.text("Anteil zu (1, 1), Faktor 2", "Part along (1, 1), factor 2"));
let $__builder1$2 = EigvMixVisual_legend(self, SeqColor_bad(), rt.text("Anteil zu (−2, 1), Faktor −1", "Part along (−2, 1), factor −1"));
let $__builder2 = EigvMixVisual_legend(self, SeqColor_point(), rt.text("Bestand, geteilt durch 2ᵏ", "Stock, divided by 2ᵏ"));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = rt.v.hstack("first", undefined, (() => {
let $__builder0$3 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + rt.seqNumber(young, 0) + (" Ableger, ") + rt.seqNumber(old, 0) + (" große")), ("" + rt.seqNumber(young, 0) + (" plantlets, ") + rt.seqNumber(old, 0) + (" grown")))), rt.appFont(16, "bold")), rt.color.ink);
let $__builder1$3 = rt.v.spacer();
let $__builder2$3 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + rt.seqNumber(share, 1) + (" % Ableger")), ("" + rt.seqNumber(share, 1) + (" % plantlets")))), rt.appFont(14, "semibold")), rt.color.secondary);
return rt.v.block($__builder0$3, $__builder1$3, $__builder2$3);
}));
let $__builder4 = SeqSlider(rt.text("Jahre k", "Years k"), ("" + ("k = ") + rt.int(k)), rt.binding(self, "year"), new rt.Range(0, 8, true));
let $__builder5 = SeqStatus((((start[2] === 0) || (k >= 5)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((start[2] === 0) ? rt.text("Dieser Anfang hat gar keinen orangen Anteil. Nichts pendelt, die Mischung stimmt von Anfang an.", "This start has no orange part at all. Nothing swings, the mixture is right from the beginning.") : ((k === 0) ? rt.text("Der Anfang ist grün plus orange. Schiebe die Jahre weiter: Welcher Teil bleibt?", "The start is green plus orange. Move the years on: which part stays?") : ((k < 5) ? rt.text("Der orange Anteil hat die Seite gewechselt und ist nur noch halb so groß wie im Jahr davor.", "The orange part has switched sides and is only half as large as the year before.") : rt.text("Vom orangen Anteil ist fast nichts mehr zu sehen. Übrig bleibt die Richtung (1, 1).", "Almost nothing is left of the orange part. What remains is the direction (1, 1).")))));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4, $__builder5);
})), "selection", k);
return $__builder0$4;
}
export function EigvMixVisual_legend(self, color, text) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.fill(rt.v.capsule(), color), 18, 5);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(13, "medium")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1);
})), "combine");
}
