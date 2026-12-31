// Erzeugt mit `npm run port-visuals` aus LessonDeterminantMeaningVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const DetvVec = rt.struct("DetvVec", 'plain', [{ n: "x" }, { n: "y" }]);
export function DetvVec_init(x, y) {
const self = { v: DetvVec.raw() };
self.v = rt.w(self.v, "x", x);
self.v = rt.w(self.v, "y", y);
return self.v;
return self.v;
}
export function DetvVec_$17(a, b) {
return DetvVec_init((a.x + b.x), (a.y + b.y));
}
export function DetvVec_$16(s, a) {
return DetvVec_init((s * a.x), (s * a.y));
}
export const DetvMatrix = rt.struct("DetvMatrix", 'plain', [{ n: "u" }, { n: "v" }]);
export function DetvMatrix_det(self) {
return ((self.u.x * self.v.y) - (self.v.x * self.u.y));
}
export function DetvMatrix_image(self, p) {
return DetvVec_$17(DetvVec_$16(p.x, self.u), DetvVec_$16(p.y, self.v));
}
export function DetvMatrix_$16(a, b) {
return DetvMatrix(DetvMatrix_image(a, b.u), DetvMatrix_image(a, b.v));
}
export const DetvPlane = rt.struct("DetvPlane", 'plain', [{ n: "origin" }, { n: "unit" }]);
export function DetvPlane_point(self, p) {
return rt.point((self.origin.x + (self.unit * p.x)), (self.origin.y - (self.unit * p.y)));
}
export const DetvShape_lake = rt.lazy(() => ((() => {
let raw = rt.seq.map(new rt.Range(0, 96, false), ((k) => {
let t = (((2 * Math.PI) * k) / 96);
let r = (((1 + (0.16 * Math.cos(((2 * t) + 0.6)))) + (0.12 * Math.sin((3 * t)))) + (0.05 * Math.cos((5 * t))));
return DetvVec_init((r * Math.cos(t)), (r * Math.sin(t)));
}));
let scale = Math.sqrt((6 / DetvShape_area(raw)));
return rt.seq.map(raw, (($0) => DetvVec_$16(scale, $0)));
}))());
export const DetvShape_letter = rt.lazy(() => rt.seq.map([[0.28, 0.15], [0.42, 0.15], [0.42, 0.45], [0.64, 0.45], [0.64, 0.58], [0.42, 0.58], [0.42, 0.72], [0.74, 0.72], [0.74, 0.86], [0.28, 0.86]], (($0) => DetvVec_init($0[0], $0[1]))));
export function DetvShape_area(polygon) {
let sum = 0.0;
$L1: for (const k of rt.iter(rt.seq.indices(polygon))) {

let p = rt.seq.at(polygon, k); let q = rt.seq.at(polygon, ((k + 1) % rt.seq.count(polygon)));
(sum = (sum + ((p.x * q.y) - (q.x * p.y))));
}
return (Math.abs(sum) / 2);
}
export function DetvShape_contains(polygon, p) {
let inside = false;
$L1: for (const k of rt.iter(rt.seq.indices(polygon))) {

let a = rt.seq.at(polygon, k); let b = rt.seq.at(polygon, ((k + 1) % rt.seq.count(polygon)));
if (!rt.eq((a.y > p.y), (b.y > p.y))) {
let cross = (a.x + (((p.y - a.y) / (b.y - a.y)) * (b.x - a.x)));
if ((p.x < cross)) {
(inside = !inside);
}
}
}
return inside;
}
export function Ctx_detvArrow(self, a, b, color, width = 3, head = 11) {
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
export function Ctx_detvBoldArrow(self, a, b) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 2))) {
return;
}
Ctx_detvArrow(self, a, b, rt.alpha(rt.color.navy, 0.75), 5.5, 15);
Ctx_detvArrow(self, a, rt.point((b.x - ((2.5 * dx) / length)), (b.y - ((2.5 * dy) / length))), SeqColor_marker(), 3, 11);
}
export function Ctx_detvPolygon(self, points, color, line = null, width = 1.5, dashed = false) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, points));
(path = rt.paths.close(path));
{ let $c1, color$2; if (($c1 = color, true) && $c1 != null && (color$2 = $c1, true)) {
rt.ctx.fill(self, path, color$2);
} }
{ let $c2, line$2; if (($c2 = line, true) && $c2 != null && (line$2 = $c2, true)) {
rt.ctx.stroke(self, path, line$2, rt.strokeStyle(width, undefined, "round", undefined, (dashed ? [5, 4] : [])));
} }
}
export function Ctx_detvAxes(self, plane, size, step = 1) {
Ctx_seqLine(self, rt.point(0, plane.origin.y), rt.point(size.width, plane.origin.y), rt.alpha(rt.color.tertiary, 0.7), 1.2);
Ctx_seqLine(self, rt.point(plane.origin.x, 0), rt.point(plane.origin.x, size.height), rt.alpha(rt.color.tertiary, 0.7), 1.2);
$L1: for (const k of rt.iter(rt.seq.stride((-8), 8, step, true))) {
 if (!((k !== 0))) continue;
let onX = DetvPlane_point(plane, DetvVec_init(k, 0)); let onY = DetvPlane_point(plane, DetvVec_init(0, k));
if (((onX.x > 10) && (onX.x < (size.width - 10)))) {
Ctx_seqLabel(self, rt.seqNumber(k, 0), rt.point(onX.x, (onX.y + 10)));
}
if (((onY.y > 10) && (onY.y < (size.height - 10)))) {
Ctx_seqLabel(self, rt.seqNumber(k, 0), rt.point((onY.x - 10), onY.y));
}
}
}
export function Ctx_detvTipLabel(self, text, a, b, color) {
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.max(1, Math.sqrt(((dx * dx) + (dy * dy))));
Ctx_seqLabel(self, text, rt.point((b.x + ((14 * dx) / length)), (b.y + ((14 * dy) / length))), undefined, color, 14, true);
}
export const DetvReadout = rt.struct("DetvReadout", 'view', [{ n: "title" }, { n: "value" }], { body: (self) => DetvReadout_body(self) });
export function DetvReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary), false, true);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(16, "bold")), rt.color.ink)), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export function detvTint(det) {
return ((det < (-1e-9)) ? SeqColor_bad() : SeqColor_point());
}
export function detvFactor(value) {
return ((value < 0) ? (("(" + rt.seqNumber(value)) + ")") : rt.seqNumber(value));
}
export const DetvPhotoVisual = rt.struct("DetvPhotoVisual", 'view', [{ n: "height", w: 'State', d: () => 60.0 }, { n: "turn", w: 'State', d: () => 20.0 }], { body: (self) => DetvPhotoVisual_body(self) });
export function DetvPhotoVisual_body(self) {
let squash = Math.sin(((self.height * Math.PI) / 180));
let angle = ((self.turn * Math.PI) / 180);
let field = (4 * squash);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text(("" + ("Luftbild mit einem Acker und einem See, Kamera ") + rt.int(Math.trunc(self.height)) + (" Grad über dem Horizont")), ("" + ("Aerial photo of a field and a lake, camera ") + rt.int(Math.trunc(self.height)) + (" degrees above the horizon"))), ((context, size) => {
function photo(p) {
let x = ((p.x * Math.cos(angle)) - (p.y * Math.sin(angle)));
let y = ((p.x * Math.sin(angle)) + (p.y * Math.cos(angle)));
return rt.point(((size.width / 2) + (40 * x)), ((size.height / 2) - (40 * (y * squash))));
}
$L1: for (const k of rt.iter(new rt.Range((-3), 3, true))) {

let s = k;
Ctx_seqLine(context, photo(DetvVec_init(s, (-2))), photo(DetvVec_init(s, 2)), rt.alpha(rt.color.tertiary, 0.4), 1);
if ((Math.abs(k) < 3)) {
Ctx_seqLine(context, photo(DetvVec_init((-3), s)), photo(DetvVec_init(3, s)), rt.alpha(rt.color.tertiary, 0.4), 1);
}
}
Ctx_detvPolygon(context, rt.seq.map(DetvShape_lake(), (($0) => photo(DetvVec_$17($0, DetvVec_init((-1), 0))))), rt.alpha(SeqColor_point(), 0.75), SeqColor_point(), 2);
let corners = rt.seq.map([DetvVec_init(1, 0), DetvVec_init(2, 0), DetvVec_init(2, 1), DetvVec_init(1, 1)], photo);
Ctx_detvPolygon(context, corners, SeqColor_marker(), rt.alpha(rt.color.navy, 0.75), 2);
if ((squash > 0.3)) {
Ctx_seqLabel(context, rt.text("See", "Lake"), photo(DetvVec_init((-1), 0)), undefined, rt.color.white, 14, true);
let middle = photo(DetvVec_init(1.5, 0.5));
Ctx_seqLabel(context, rt.text("Acker", "Field"), rt.point(middle.x, (photo(DetvVec_init(1.5, 0)).y + 26)), undefined, rt.color.ink, 13, true);
}
}));
let $__builder1 = DetvReadout(rt.text("Acker auf dem Bild", "Field in the photo"), (rt.seqNumber(field) + " cm²"));
let $__builder2 = DetvReadout(rt.text("See auf dem Bild", "Lake in the photo"), (rt.seqNumber((6 * field)) + " cm²"));
let $__builder3 = DetvReadout(rt.text("See geteilt durch Acker", "Lake divided by field"), ((squash < 1e-9) ? rt.text("nicht möglich", "impossible") : "6"));
let $__builder4 = SeqSlider(rt.text("Kamera über dem Horizont", "Camera above the horizon"), ("" + rt.int(Math.trunc(self.height)) + ("°")), rt.binding(self, "height"), new rt.Range(0, 90, true), 5);
let $__builder5 = SeqSlider(rt.text("Kamera drehen", "Turn the camera"), (rt.seqNumber(self.turn, 0) + "°"), rt.binding(self, "turn"), new rt.Range((-60), 60, true), 5);
let $__builder6 = DetvPhotoVisual_status(self);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "selection", self.height);
return $__builder0$2;
}
export function DetvPhotoVisual_status(self) {
if ((self.height < 2.5)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Genau von der Seite: Acker und See sind nur noch Striche. Aus diesem Bild lässt sich keine Fläche mehr ablesen.", "Exactly from the side: field and lake are mere lines. No area can be read off this photo any more."));
}
if ((self.height > 87.5)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Genau von oben: Der Acker ist ein Quadrat, wie in Wirklichkeit. Der See ist sechsmal so groß.", "Exactly from above: the field is a square, as in reality. The lake is six times as big."));
}
return SeqStatus(SeqStatus_Mood.good, rt.text("Der Acker ist schief und kleiner, der See auch. Trotzdem ist der See immer sechsmal so groß. Findest du eine Stellung, bei der das nicht stimmt?", "The field is slanted and smaller, and so is the lake. Still the lake is always six times as big. Can you find a position where this fails?"));
}
export const DetvGridVisual = rt.struct("DetvGridVisual", 'view', [{ n: "shape", w: 'State', d: () => 0 }, { n: "fineness", w: 'State', d: () => 1.0 }], { body: (self) => DetvGridVisual_body(self) });
export const DetvGridVisual_map = rt.lazy(() => DetvMatrix(DetvVec_init(3, 1), DetvVec_init(1, 2)));
export const DetvGridVisual_shapes = rt.lazy(() => [rt.seq.map(DetvShape_lake(), (($0) => DetvVec_$17($0, DetvVec_init(2, 1.75)))), [DetvVec_init(0.3, 0.3), DetvVec_init(3.7, 0.7), DetvVec_init(1.2, 3.2)]]);
export const DetvGridVisual_widths = rt.lazy(() => [1, 0.5, 0.25, 0.125]);
export const DetvGridVisual_cells = rt.lazy(() => rt.seq.map(DetvGridVisual_shapes(), ((polygon) => rt.seq.map(DetvGridVisual_widths(), ((s) => {
let count = Math.trunc(rt.round((4 / s)));
let found = [];
$L1: for (const i of rt.iter(new rt.Range(0, count, false))) {

$L2: for (const j of rt.iter(new rt.Range(0, count, false))) {

let p = DetvVec_init((i * s), (j * s));
let probes = rt.seq.map([[0, 0], [0.5, 0], [1, 0], [1, 0.5], [1, 1], [0.5, 1], [0, 1], [0, 0.5]], (($0) => DetvVec_$17(p, DetvVec_init(($0[0] * s), ($0[1] * s)))));
if (rt.seq.every(probes, (($0$2) => DetvShape_contains(polygon, $0$2)))) {
(found = rt.seq.append(found, p));
}
}
}
return found;
})))));
export function DetvGridVisual_body(self) {
let form = Math.min(Math.max(self.shape, 0), (rt.seq.count(DetvGridVisual_shapes()) - 1));
let level = Math.min(Math.max(Math.trunc(self.fineness), 0), (rt.seq.count(DetvGridVisual_widths()) - 1));
let s = rt.seq.at(DetvGridVisual_widths(), level); let cells = rt.seq.at(rt.seq.at(DetvGridVisual_cells(), form), level); let outline = rt.seq.at(DetvGridVisual_shapes(), form);
let ground = ((rt.seq.count(cells) * s) * s);
let missing = (DetvShape_area(outline) - ground);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("See", "Lake"), rt.text("Wald", "Forest")], rt.binding(self, "shape"));
let $__builder1 = SeqPlot(196, rt.text(("" + ("Karte und Luftbild nebeneinander, ") + rt.int(rt.seq.count(cells)) + (" Kästchen liegen ganz in der Form")), ("" + ("Map and photo side by side, ") + rt.int(rt.seq.count(cells)) + (" squares lie entirely inside the shape"))), ((context, size) => {
let map = DetvPlane(rt.point(8, (size.height - 14)), 27);
let photo = DetvPlane(rt.point(134, (size.height - 14)), ((size.width - 142) / 16));
function onPhoto(p) {
return DetvPlane_point(photo, DetvMatrix_image(DetvGridVisual_map(), p));
}
$L1: for (const k of rt.iter(new rt.Range(0, 4, true))) {

let t = k;
let lines = [[DetvVec_init(t, 0), DetvVec_init(t, 4)], [DetvVec_init(0, t), DetvVec_init(4, t)]];
$L2: for (const line of rt.iter(lines)) {

Ctx_seqLine(context, DetvPlane_point(map, line[0]), DetvPlane_point(map, line[1]), rt.alpha(rt.color.tertiary, 0.45), 1);
Ctx_seqLine(context, onPhoto(line[0]), onPhoto(line[1]), rt.alpha(rt.color.tertiary, 0.45), 1);
}
}
Ctx_detvPolygon(context, rt.seq.map(outline, ((self$) => ((p$2) => DetvPlane_point(self$, p$2)))(map)), rt.alpha(SeqColor_point(), 0.16), SeqColor_point(), 2);
Ctx_detvPolygon(context, rt.seq.map(outline, onPhoto), rt.alpha(SeqColor_point(), 0.16), SeqColor_point(), 2);
let line$2 = rt.alpha(SeqColor_point(), 0.9); let inside = rt.alpha(SeqColor_point(), 0.45);
$L3: for (const p$3 of rt.iter(cells)) {

let corners = [p$3, DetvVec_$17(p$3, DetvVec_init(s, 0)), DetvVec_$17(p$3, DetvVec_init(s, s)), DetvVec_$17(p$3, DetvVec_init(0, s))];
Ctx_detvPolygon(context, rt.seq.map(corners, ((self$$2) => ((p$4) => DetvPlane_point(self$$2, p$4)))(map)), inside, line$2, 0.6);
Ctx_detvPolygon(context, rt.seq.map(corners, onPhoto), inside, line$2, 0.6);
}
if ((!rt.seq.isEmpty(cells))) {
let p$5 = rt.seq.at(cells, Math.trunc(rt.seq.count(cells) / 2));
let corners$2 = [p$5, DetvVec_$17(p$5, DetvVec_init(s, 0)), DetvVec_$17(p$5, DetvVec_init(s, s)), DetvVec_$17(p$5, DetvVec_init(0, s))];
Ctx_detvPolygon(context, rt.seq.map(corners$2, ((self$$3) => ((p$6) => DetvPlane_point(self$$3, p$6)))(map)), SeqColor_marker(), rt.color.navy, 1);
Ctx_detvPolygon(context, rt.seq.map(corners$2, onPhoto), SeqColor_marker(), rt.color.navy, 1);
}
Ctx_seqLabel(context, rt.text("Karte", "Map"), rt.point(62, 14), undefined, undefined, undefined, true);
Ctx_seqLabel(context, rt.text("Luftbild", "Photo"), rt.point(176, 14), undefined, undefined, undefined, true);
}));
let $__builder2 = DetvReadout(rt.text("Kästchen ganz im Inneren", "Squares entirely inside"), ("" + rt.int(rt.seq.count(cells))));
let $__builder3 = DetvReadout(rt.text("zusammen auf der Karte", "together on the map"), (rt.seqNumber(ground, 3) + " ha"));
let $__builder4 = DetvReadout(rt.text("zusammen auf dem Luftbild", "together in the photo"), (rt.seqNumber((5 * ground), 3) + " cm²"));
let $__builder5 = SeqSlider(rt.text("Breite der Kästchen", "Width of the squares"), (rt.seqNumber((100 * s), 1) + " m"), rt.binding(self, "fineness"), new rt.Range(0, 3, true));
let $__builder6 = DetvGridVisual_status(self, level, rt.seqNumber(missing));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "selection", self.fineness);
return $__builder0$2;
}
export function DetvGridVisual_status(self, level, missing) {
$W2: { const $s1 = level;
if (rt.eq(0, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Jedes Kästchen der Karte wird auf dem Luftbild zum gleichen Parallelogramm, 5 cm² groß. Am Rand fehlen noch ") + missing + (" ha. Nimm schmalere Kästchen.")), ("" + ("Every square of the map becomes the same parallelogram in the photo, 5 cm² in size. ") + missing + (" ha are still uncovered at the edge. Take narrower squares."))));
break $W2; }
if (rt.eq(3, $s1)) {
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Am Rand fehlen nur noch ") + missing + (" ha, und mit noch schmaleren Kästchen wird es weniger. Die Zahl auf dem Luftbild bleibt immer genau das Fünffache.")), ("" + ("Only ") + missing + (" ha are still uncovered at the edge, and even narrower squares leave less. The number for the photo always stays exactly five times as big."))));
break $W2; }
{
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Teile die Zahl vom Luftbild durch die von der Karte: Es kommt immer 5 heraus. Am Rand fehlen noch ") + missing + (" ha.")), ("" + ("Divide the number for the photo by the one for the map: you always get 5. ") + missing + (" ha are still uncovered at the edge."))));
break $W2; }
}
}
export const DetvFrameVisual = rt.struct("DetvFrameVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "removed", w: 'State', d: () => rt.set([]) }], { body: (self) => DetvFrameVisual_body(self) });
export const DetvFrameVisual_examples = rt.lazy(() => [DetvMatrix(DetvVec_init(3, 1), DetvVec_init(1, 2)), DetvMatrix(DetvVec_init(4, 1), DetvVec_init(2, 3))]);
export function DetvFrameVisual_body(self) {
let m = rt.seq.at(DetvFrameVisual_examples(), Math.min(Math.max(self.choice, 0), 1));
let a = m.u.x; let c = m.u.y; let b = m.v.x; let d = m.v.y;
let cuts = [((2 * b) * c), (a * c), (b * d)];
let gone = self.removed;
let rest = (((a + b) * (c + d)) - rt.seq.reduce(gone, 0.0, (($0, $1) => ($0 + rt.seq.at(cuts, $1)))));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\begin{pmatrix} 3 & 1 \\\\ 1 & 2 \\end{pmatrix}\\)", "\\(\\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}\\)"], ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.removed = rt.set([]);
}) }));
let $__builder1 = SeqPlot(214, rt.text(("" + ("Parallelogramm in einem Rahmen, übrig sind ") + rt.seqNumber(rest)), ("" + ("Parallelogram inside a frame, ") + rt.seqNumber(rest) + (" is left"))), ((context, size) => {
let unit = Math.min(((size.width - 70) / (a + b)), ((size.height - 46) / (c + d)));
let plane = DetvPlane(rt.point(((size.width - (unit * (a + b))) / 2), (size.height - 24)), unit);
function draw(points, group, color, text) {
let off = rt.seq.contains(gone, group);
Ctx_detvPolygon(context, rt.seq.map(points, ((self$) => ((p) => DetvPlane_point(self$, p)))(plane)), (off ? null : rt.alpha(color, 0.3)), (off ? rt.alpha(rt.color.tertiary, 0.5) : color), 1.5, off);
if (!((!off))) {
return;
}
let sum = rt.seq.reduce(points, DetvVec_init(0, 0), ((a$2, b$2) => DetvVec_$17(a$2, b$2)));
Ctx_seqLabel(context, text, DetvPlane_point(plane, DetvVec_$16((1 / rt.seq.count(points)), sum)), undefined, rt.color.ink, 13, true);
}
let small = rt.seqNumber((b * c)); let flat = rt.seqNumber(((a * c) / 2)); let steep = rt.seqNumber(((b * d) / 2));
draw([DetvVec_init(a, 0), DetvVec_init((a + b), 0), DetvVec_init((a + b), c), DetvVec_init(a, c)], 0, SeqColor_bad(), small);
draw([DetvVec_init(0, d), DetvVec_init(b, d), DetvVec_init(b, (c + d)), DetvVec_init(0, (c + d))], 0, SeqColor_bad(), small);
draw([DetvVec_init(0, 0), DetvVec_init(a, 0), DetvVec_init(a, c)], 1, SeqColor_good(), flat);
draw([DetvVec_init(b, d), DetvVec_init((a + b), (c + d)), DetvVec_init(b, (c + d))], 1, SeqColor_good(), flat);
draw([DetvVec_init(a, c), DetvVec_init((a + b), c), DetvVec_init((a + b), (c + d))], 2, rt.color.secondary, steep);
draw([DetvVec_init(0, 0), DetvVec_init(b, d), DetvVec_init(0, d)], 2, rt.color.secondary, steep);
let o = DetvPlane_point(plane, DetvVec_init(0, 0)); let u = DetvPlane_point(plane, m.u); let v = DetvPlane_point(plane, m.v);
Ctx_detvPolygon(context, [o, u, DetvPlane_point(plane, DetvVec_$17(m.u, m.v)), v], rt.alpha(SeqColor_point(), 0.3), SeqColor_point(), 2);
Ctx_detvArrow(context, o, u, SeqColor_point());
Ctx_detvArrow(context, o, v, SeqColor_point());
Ctx_seqLabel(context, ("" + rt.seqNumber((a + b))), rt.point((size.width / 2), (size.height - 11)), undefined, undefined, 13, true);
Ctx_seqLabel(context, ("" + rt.seqNumber((c + d))), rt.point((o.x - 14), DetvPlane_point(plane, DetvVec_init(0, ((c + d) / 2))).y), undefined, undefined, 13, true);
}));
let $__builder2$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = DetvFrameVisual_cut(self, 0, rt.text("Rechtecke", "Rectangles"), rt.seq.at(cuts, 0), SeqColor_bad());
let $__builder1$2 = DetvFrameVisual_cut(self, 1, rt.text("flache Dreiecke", "flat triangles"), rt.seq.at(cuts, 1), SeqColor_good());
let $__builder2 = DetvFrameVisual_cut(self, 2, rt.text("steile Dreiecke", "steep triangles"), rt.seq.at(cuts, 2), rt.color.secondary);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = DetvReadout(rt.text("Übrig", "Left"), DetvFrameVisual_calculation(self, ((a + b) * (c + d)), cuts, rest));
let $__builder4;
if ((rt.seq.count(gone) === 3)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Nur das Parallelogramm ist übrig: ") + rt.seqNumber(rest) + (". Dasselbe liefert die Rechnung ") + rt.seqNumber(a) + (" · ") + rt.seqNumber(d) + (" − ") + rt.seqNumber(b) + (" · ") + rt.seqNumber(c) + "."), ("" + ("Only the parallelogram is left: ") + rt.seqNumber(rest) + (". The calculation ") + rt.seqNumber(a) + (" · ") + rt.seqNumber(d) + (" − ") + rt.seqNumber(b) + (" · ") + rt.seqNumber(c) + (" gives the same."))));
let $__builder6 = $__builder5;
$__builder4 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Der Rahmen ist ") + rt.seqNumber((a + b)) + (" breit und ") + rt.seqNumber((c + d)) + (" hoch. Schneide alles ab, was nicht zum blauen Parallelogramm gehört.")), ("" + ("The frame is ") + rt.seqNumber((a + b)) + (" wide and ") + rt.seqNumber((c + d)) + (" high. Cut off everything that is not part of the blue parallelogram."))));
let $__builder8 = $__builder7;
$__builder4 = rt.v.either(1, $__builder8);
}
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "light", self.removed);
return $__builder0$3;
}
export function DetvFrameVisual_calculation(self, whole, cuts, rest) {
if (!((!rt.seq.isEmpty(self.removed)))) {
return rt.seqNumber(whole);
}
return (((rt.seqNumber(whole) + rt.seq.joined(rt.seq.map(rt.seq.sorted(self.removed), (($0) => (" − " + rt.seqNumber(rt.seq.at(cuts, $0))))))) + " = ") + rt.seqNumber(rest));
}
export function DetvFrameVisual_cut(self, group, title, area, color) {
let off = rt.seq.contains(self.removed, group);
return rt.v.a11yLabel(rt.v.a11yTraits(rt.v.button((() => rt.animate(null, (() => (() => { if (off) {
return (($t1) => (self.removed = $t1[0], $t1[1]))(rt.sets.remove(self.removed, group));
} else {
return (($t2) => (self.removed = $t2[0], $t2[1]))(rt.sets.insert(self.removed, group));
} })()))), (() => {
let $__builder0$2 = rt.v.background(rt.v.flex(rt.v.pad(rt.v.color(rt.v.vstack(undefined, 3, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), 1), 0.75);
let $__builder1 = rt.v.tabular(rt.v.font(rt.v.text((((off ? "✓ " : "") + "− ") + rt.seqNumber(area))), rt.appFont(16, "bold")));
return rt.v.block($__builder0, $__builder1);
})), (off ? rt.color.secondary : rt.color.ink)), "horizontal", 5), undefined, undefined, Infinity, 52), rt.v.fill(rt.v.rounded(13), rt.alpha(color, (off ? 0.08 : 0.24))));
return $__builder0$2;
})), (off ? "selected" : [])), rt.text(("" + title + (" abschneiden, minus ") + rt.seqNumber(area)), ("" + ("Cut off ") + title + (", minus ") + rt.seqNumber(area))));
}
export const DetvTurnVisual = rt.struct("DetvTurnVisual", 'view', [{ n: "angle", w: 'State', d: () => 45.0 }], { body: (self) => DetvTurnVisual_body(self) });
export function DetvTurnVisual_body(self) {
let u = DetvVec_init(3, 1);
let t = ((self.angle * Math.PI) / 180);
let shrink = Math.sqrt(0.5);
let v = DetvVec_init((shrink * ((3 * Math.cos(t)) - Math.sin(t))), (shrink * ((3 * Math.sin(t)) + Math.cos(t))));
let m = DetvMatrix(u, v);
let flat = (Math.abs(DetvMatrix_det(m)) < 1e-6);
let tint = detvTint(DetvMatrix_det(m));
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Parallelogramm aus zwei Spalten, Determinante ") + rt.seqNumber(DetvMatrix_det(m))), ("" + ("Parallelogram of two columns, determinant ") + rt.seqNumber(DetvMatrix_det(m)))), ((context, size) => {
let plane = DetvPlane(rt.point((size.width * 0.4), (size.height * 0.62)), 33);
Ctx_detvAxes(context, plane, size);
let o = DetvPlane_point(plane, DetvVec_init(0, 0)); let a = DetvPlane_point(plane, u); let b = DetvPlane_point(plane, v);
Ctx_detvPolygon(context, [o, a, DetvPlane_point(plane, DetvVec_$17(u, v)), b], rt.alpha(tint, 0.22), tint, 2);
if ((!flat)) {
Ctx_detvPolygon(context, rt.seq.map(DetvShape_letter(), (($0) => DetvPlane_point(plane, DetvMatrix_image(m, $0)))), tint);
}
Ctx_detvArrow(context, o, a, SeqColor_point());
Ctx_detvBoldArrow(context, o, b);
if ((flat && (b.x > o.x))) {
Ctx_seqLabel(context, "u", rt.point((a.x + 5), (a.y + 15)), undefined, SeqColor_point(), 14, true);
Ctx_seqLabel(context, "v", rt.point((b.x - 4), (b.y - 16)), undefined, rt.color.ink, 14, true);
} else {
Ctx_detvTipLabel(context, "u", o, a, SeqColor_point());
Ctx_detvTipLabel(context, "v", o, b, rt.color.ink);
}
}));
let $__builder1 = DetvReadout(rt.text("Determinante", "Determinant"), rt.seqNumber(DetvMatrix_det(m)));
let $__builder2 = SeqSlider(rt.text("Drehwinkel von u nach v", "Angle from u to v"), (rt.seqNumber(self.angle, 0) + "°"), rt.binding(self, "angle"), new rt.Range((-90), 180, true), 5);
let $__builder3 = DetvTurnVisual_status(self, DetvMatrix_det(m), flat);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "medium", flat, ((_u, now) => now));
return $__builder0$2;
}
export function DetvTurnVisual_status(self, det, flat) {
if (flat) {
return SeqStatus(SeqStatus_Mood.bad, ((self.angle < 90) ? rt.text("Beide Spalten zeigen in dieselbe Richtung. Das Parallelogramm ist flach gedrückt, die Determinante ist 0.", "Both columns point in the same direction. The parallelogram is squashed flat, the determinant is 0.") : rt.text("Die Spalten zeigen in entgegengesetzte Richtungen. Auch das ist eine einzige Gerade, die Determinante ist 0.", "The columns point in opposite directions. That is a single line as well, the determinant is 0.")));
}
if ((det < 0)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Die Determinante ist negativ. Schau auf das F: Es ist jetzt seitenverkehrt. Von u nach v geht es im Uhrzeigersinn.", "The determinant is negative. Look at the F: it is mirrored now. From u to v you go clockwise."));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Von u nach v geht es gegen den Uhrzeigersinn, das F ist schief, aber lesbar. Drehe v über u hinweg. Was passiert mit dem F?", "From u to v you go counterclockwise, the F is slanted but readable. Turn v past u. What happens to the F?"));
}
export const DetvSumVisual = rt.struct("DetvSumVisual", 'view', [{ n: "rise", w: 'State', d: () => 1.0 }, { n: "lean", w: 'State', d: () => (-1.0) }], { body: (self) => DetvSumVisual_body(self) });
export function DetvSumVisual_body(self) {
let u = DetvVec_init(3, 0); let v = DetvVec_init(1, 2); let w = DetvVec_init(self.lean, self.rise);
let lower = DetvMatrix_det(DetvMatrix(u, v)); let upper = DetvMatrix_det(DetvMatrix(u, w));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text("Zwei Parallelogramme mit derselben Seite u, dazu das Parallelogramm aus u und v plus w", "Two parallelograms sharing the side u, and the parallelogram of u and v plus w"), ((context, size) => {
let plane = DetvPlane(rt.point((size.width * 0.3), (size.height - 40)), 38);
let o = DetvPlane_point(plane, DetvVec_init(0, 0)); let pu = DetvPlane_point(plane, u); let pv = DetvPlane_point(plane, v); let pw = DetvPlane_point(plane, DetvVec_$17(v, w));
Ctx_detvPolygon(context, [o, pu, DetvPlane_point(plane, DetvVec_$17(u, v)), pv], rt.alpha(SeqColor_point(), 0.25), SeqColor_point());
if ((Math.abs(upper) > 1e-9)) {
Ctx_detvPolygon(context, [pv, DetvPlane_point(plane, DetvVec_$17(u, v)), DetvPlane_point(plane, DetvVec_$17(DetvVec_$17(u, v), w)), pw], rt.alpha(((upper < 0) ? SeqColor_bad() : SeqColor_marker()), 0.32), ((upper < 0) ? SeqColor_bad() : rt.alpha(rt.color.navy, 0.6)));
}
Ctx_detvPolygon(context, [o, pu, DetvPlane_point(plane, DetvVec_$17(DetvVec_$17(u, v), w)), pw], null, SeqColor_good(), 3, true);
Ctx_detvArrow(context, o, pu, SeqColor_point());
Ctx_detvArrow(context, o, pv, SeqColor_point());
Ctx_detvBoldArrow(context, pv, pw);
Ctx_seqLabel(context, "u", rt.point(((o.x + pu.x) / 2), (o.y + 14)), undefined, SeqColor_point(), 14, true);
Ctx_seqLabel(context, "v", rt.point((((o.x + pv.x) / 2) + 13), (((o.y + pv.y) / 2) + 8)), undefined, SeqColor_point(), 14, true);
let mid = rt.point(((pv.x + pw.x) / 2), ((pv.y + pw.y) / 2));
let length = Math.max(1, Math.sqrt((((pw.x - pv.x) * (pw.x - pv.x)) + ((pw.y - pv.y) * (pw.y - pv.y)))));
let side = ((pw.x > pv.x) ? 15 : (-15));
if ((length > 2)) {
Ctx_seqLabel(context, "w", rt.point((mid.x + ((side * (pw.y - pv.y)) / length)), (mid.y - ((side * (pw.x - pv.x)) / length))), undefined, rt.color.ink, 14, true);
}
}));
let $__builder1$2 = rt.v.vstack(0, 6, (() => {
let $__builder0$2 = DetvReadout("det(u, v)", rt.seqNumber(lower));
let $__builder1 = DetvReadout("det(u, w)", rt.seqNumber(upper));
let $__builder2 = DetvReadout(rt.text("det(u, v + w), grün gestrichelt", "det(u, v + w), dashed green"), rt.seqNumber(DetvMatrix_det(DetvMatrix(u, DetvVec_$17(v, w)))));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("w zur Seite", "w sideways"), rt.seqNumber(self.lean), rt.binding(self, "lean"), new rt.Range((-2), 1.5, true), 0.5);
let $__builder3 = SeqSlider(rt.text("w nach oben", "w upwards"), rt.seqNumber(self.rise), rt.binding(self, "rise"), new rt.Range((-2), 2, true), 0.5);
let $__builder4 = DetvSumVisual_status(self, lower, upper);
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4);
})), "selection", [self.rise, self.lean]);
return $__builder0$3;
}
export function DetvSumVisual_status(self, lower, upper) {
let sum = ("" + rt.seqNumber(lower) + (" + ") + detvFactor(upper) + (" = ") + rt.seqNumber((lower + upper)));
if (((Math.abs(upper) < 1e-9) && (Math.abs(self.lean) < 1e-9))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("w ist gerade der Nullvektor und ändert gar nichts. Schiebe w in irgendeine Richtung.", "w is the zero vector right now and changes nothing. Move w in any direction."));
}
if ((Math.abs(upper) < 1e-9)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("w ist parallel zu u und trägt nichts bei. Das grüne Parallelogramm ist nur gekippt, die Fläche bleibt ") + rt.seqNumber(lower) + "."), ("" + ("w is parallel to u and contributes nothing. The green parallelogram is only tilted, its area stays ") + rt.seqNumber(lower) + ".")));
}
if ((upper < 0)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("w zeigt nach unten, sein Anteil zählt negativ: ") + sum + (". Ohne Vorzeichen würde die Rechnung nicht aufgehen.")), ("" + ("w points down, its share counts as negative: ") + sum + (". Without signs the sum would not work out."))));
}
return SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Es passt: ") + sum + (". Verschiebe w zur Seite: Ändert sich etwas an den Zahlen?")), ("" + ("It works: ") + sum + (". Move w sideways: do the numbers change?"))));
}
export const DetvShearVisual = rt.struct("DetvShearVisual", 'view', [{ n: "first", w: 'State', d: () => 0.0 }, { n: "second", w: 'State', d: () => 0.0 }], { body: (self) => DetvShearVisual_body(self) });
export function DetvShearVisual_body(self) {
let u0 = DetvVec_init(3, 1); let v0 = DetvVec_init(1, 2);
let v = DetvVec_$17(v0, DetvVec_$16((self.first / 15), u0));
let u = DetvVec_$17(u0, DetvVec_$16((self.second / 15), v));
let upright = (Math.abs(v.x) < 1e-9); let level = (Math.abs(u.y) < 1e-9);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text("Parallelogramm aus den verschobenen Spalten, Determinante 5", "Parallelogram of the shifted columns, determinant 5"), ((context, size) => {
let plane = DetvPlane(rt.point((size.width * 0.27), (size.height * 0.74)), 34);
Ctx_detvAxes(context, plane, size);
let o = DetvPlane_point(plane, DetvVec_init(0, 0)); let a = DetvPlane_point(plane, u); let b = DetvPlane_point(plane, v);
Ctx_detvPolygon(context, [o, DetvPlane_point(plane, u0), DetvPlane_point(plane, DetvVec_$17(u0, v0)), DetvPlane_point(plane, v0)], null, rt.color.tertiary, 1.5, true);
let tint = ((upright && level) ? SeqColor_good() : SeqColor_point());
Ctx_detvPolygon(context, [o, a, DetvPlane_point(plane, DetvVec_$17(u, v)), b], rt.alpha(tint, 0.25), tint, 2);
Ctx_detvArrow(context, o, a, SeqColor_point());
Ctx_detvBoldArrow(context, o, b);
Ctx_detvTipLabel(context, "u", o, a, SeqColor_point());
Ctx_seqLabel(context, "v", rt.point((b.x + 7), (b.y - 16)), undefined, rt.color.ink, 14, true);
}));
let $__builder1 = DetvReadout(rt.text("Spalten", "Columns"), ("" + ("u = ") + DetvShearVisual_pair(self, u) + (",  v = ") + DetvShearVisual_pair(self, v)));
let $__builder2 = DetvReadout(rt.text("Determinante", "Determinant"), "5");
let $__builder3 = SeqSlider(rt.text("Zuerst: zu v ein Vielfaches von u", "First: add a multiple of u to v"), DetvShearVisual_fraction(self, self.first), rt.binding(self, "first"), new rt.Range((-12), 6, true));
let $__builder4 = SeqSlider(rt.text("Danach: zu u ein Vielfaches von v", "Then: add a multiple of v to u"), DetvShearVisual_fraction(self, self.second), rt.binding(self, "second"), new rt.Range((-12), 6, true));
let $__builder5 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = DetvShearVisual_status(self, upright, level);
let $__builder1$2 = null;
if ((!rt.eq(self.first, 0) || !rt.eq(self.second, 0))) {
let $__builder2$2 = SeqResetButton((() => {
self.first = 0;
self.second = 0;
}));
let $__builder3$2 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3$2);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", (upright && level), ((_u, now) => now));
return $__builder0$3;
}
export function DetvShearVisual_pair(self, p) {
return ("" + "(" + rt.seqNumber(p.x) + rt.text("; ", ", ") + rt.seqNumber(p.y) + (")"));
}
export function DetvShearVisual_fraction(self, position) {
let k = Math.trunc(rt.round(position));
if (!((k !== 0))) {
return "0";
}
let g = (((Math.abs(k) % 15) === 0) ? 15 : (((Math.abs(k) % 5) === 0) ? 5 : (((Math.abs(k) % 3) === 0) ? 3 : 1)));
let text = ((Math.trunc(15 / g) === 1) ? ("" + rt.int(Math.trunc(Math.abs(k) / g))) : ("" + rt.int(Math.trunc(Math.abs(k) / g)) + ("/") + rt.int(Math.trunc(15 / g))));
return (((k < 0) ? "−" : "") + text);
}
export function DetvShearVisual_status(self, upright, level) {
if ((upright && level)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Ein Rechteck, 3 breit und 5/3 hoch. Seine Fläche liest man ab: 3 · 5/3 = 5.", "A rectangle, 3 wide and 5/3 high. Its area can be read off: 3 · 5/3 = 5."));
}
if (upright) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("v steht jetzt senkrecht. Lege als Nächstes u mit dem zweiten Regler flach auf die waagerechte Achse.", "v is upright now. Next, use the second slider to lay u flat on the horizontal axis."));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Das Parallelogramm kippt, die Determinante bleibt 5. Stelle zuerst v senkrecht. Welches Vielfache von u brauchst du?", "The parallelogram tilts, the determinant stays 5. First make v upright. Which multiple of u do you need?"));
}
export const DetvStackVisual = rt.struct("DetvStackVisual", 'view', [{ n: "slide", w: 'State', d: () => 1.0 }, { n: "depth", w: 'State', d: () => 0.0 }, { n: "height", w: 'State', d: () => 2.0 }], { body: (self) => DetvStackVisual_body(self) });
export function DetvStackVisual_body(self) {
let slide = self.slide; let depth = self.depth; let height = self.height;
let volume = (6 * height);
let tint = detvTint(volume);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(256, rt.text(("" + ("Spat aus drei Spalten, Volumen mit Vorzeichen ") + rt.seqNumber(volume)), ("" + ("Parallelepiped of three columns, signed volume ") + rt.seqNumber(volume))), ((context, size) => {
function point(x, y, z) {
let right = (x + (0.42 * y));
let up = (z + (0.34 * y));
return rt.point(((size.width * 0.28) + (33 * right)), ((size.height * 0.62) - (33 * up)));
}
$L1: for (const k of rt.iter(new rt.Range((-1), 5, true))) {

Ctx_seqLine(context, point(k, (-1), 0), point(k, 3, 0), rt.alpha(rt.color.tertiary, 0.4), 1);
}
$L2: for (const k$2 of rt.iter(new rt.Range((-1), 3, true))) {

Ctx_seqLine(context, point((-1), k$2, 0), point(5, k$2, 0), rt.alpha(rt.color.tertiary, 0.4), 1);
}
function sheet(part) {
let x$2 = (part * slide); let y$2 = (part * depth); let z$2 = (part * height);
return [point(x$2, y$2, z$2), point((3 + x$2), y$2, z$2), point((4 + x$2), (2 + y$2), z$2), point((1 + x$2), (2 + y$2), z$2)];
}
let base = sheet(0); let lid = sheet(1);
let order = ((height < 0) ? [...rt.iter(rt.seq.reversed(new rt.Range(0, 10, true)))] : [...rt.iter(new rt.Range(0, 10, true))]);
$L3: for (const k$3 of rt.iter(order)) {

Ctx_detvPolygon(context, sheet((k$3 / 10)), rt.alpha(tint, 0.1), rt.alpha(tint, 0.35), 1);
}
$L4: for (const k$4 of rt.iter(new rt.Range(0, 4, false))) {

Ctx_seqLine(context, rt.seq.at(base, k$4), rt.seq.at(lid, k$4), rt.alpha(tint, 0.8), 1.5);
}
Ctx_detvPolygon(context, lid, null, tint, 2);
Ctx_detvPolygon(context, base, null, SeqColor_point(), 2);
Ctx_detvArrow(context, rt.seq.at(base, 0), rt.seq.at(base, 1), SeqColor_point());
Ctx_detvArrow(context, rt.seq.at(base, 0), rt.seq.at(base, 3), SeqColor_point());
Ctx_detvBoldArrow(context, rt.seq.at(base, 0), rt.seq.at(lid, 0));
Ctx_seqLabel(context, "u", rt.point(((rt.seq.at(base, 0).x * 0.15) + (rt.seq.at(base, 1).x * 0.85)), (rt.seq.at(base, 0).y + ((height < 0) ? (-12) : 13))), undefined, SeqColor_point(), 14, true);
Ctx_seqLabel(context, "v", rt.point((rt.seq.at(base, 3).x - 9), (rt.seq.at(base, 3).y - 10)), undefined, SeqColor_point(), 14, true);
if ((height === 0)) {
Ctx_seqLabel(context, "w", rt.point(rt.seq.at(lid, 0).x, (Math.max(rt.seq.at(base, 0).y, rt.seq.at(lid, 0).y) + 14)), undefined, rt.color.ink, 14, true);
} else {
Ctx_detvTipLabel(context, "w", rt.seq.at(base, 0), rt.seq.at(lid, 0), rt.color.ink);
}
}));
let $__builder1 = DetvReadout(rt.text("Grundfläche aus u und v", "Base area from u and v"), "6");
let $__builder2 = DetvReadout("det(u, v, w)", ("" + ("6 · ") + detvFactor(height) + (" = ") + rt.seqNumber(volume)));
let $__builder3 = SeqSlider(rt.text("w nach rechts", "w to the right"), rt.seqNumber(slide), rt.binding(self, "slide"), new rt.Range((-1.5), 1.5, true), 0.5);
let $__builder4 = SeqSlider(rt.text("w nach hinten", "w to the back"), rt.seqNumber(depth), rt.binding(self, "depth"), new rt.Range((-1), 1, true), 0.5);
let $__builder5 = SeqSlider(rt.text("w nach oben", "w upwards"), rt.seqNumber(height), rt.binding(self, "height"), new rt.Range((-1.5), 3, true), 0.5);
let $__builder6 = DetvStackVisual_status(self, volume);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "selection", [slide, depth, height]);
return $__builder0$2;
}
export function DetvStackVisual_status(self, volume) {
if ((Math.abs(volume) < 1e-9)) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("w liegt jetzt im Boden, in derselben Ebene wie u und v. Der Kasten ist flach, die Determinante ist 0.", "w now lies in the floor, in the same plane as u and v. The box is flat, the determinant is 0."));
}
if ((volume < 0)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("w zeigt unter den Boden. Das Volumen ist ") + rt.seqNumber((-volume)) + (", aber die Orientierung hat gewechselt, also steht ein Minus davor.")), ("" + ("w points below the floor. The volume is ") + rt.seqNumber((-volume)) + (", but the orientation has changed, so there is a minus sign."))));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Denk an einen Stapel Papier. Welche der drei Regler ändern das Volumen, und welche schieben nur die Blätter gegeneinander?", "Think of a stack of paper. Which of the three sliders change the volume, and which only slide the sheets?"));
}
export const DetvChainVisual = rt.struct("DetvChainVisual", 'view', [{ n: "first", w: 'State', d: () => 0 }, { n: "second", w: 'State', d: () => 1 }], { body: (self) => DetvChainVisual_body(self) });
export const DetvChainVisual_maps = rt.lazy(() => [DetvMatrix(DetvVec_init(2, 0), DetvVec_init(0, 1)), DetvMatrix(DetvVec_init(1, 1), DetvVec_init((-1), 1)), DetvMatrix(DetvVec_init(0, 1), DetvVec_init(1, 0)), DetvMatrix(DetvVec_init(1, 0), DetvVec_init(1, 0))]);
export function DetvChainVisual_titles(self) {
return ["\\(\\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix}\\)", "\\(\\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}\\)", "\\(\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}\\)", "\\(\\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\end{pmatrix}\\)"];
}
export function DetvChainVisual_body(self) {
let last = (rt.seq.count(DetvChainVisual_maps()) - 1);
let b = rt.seq.at(DetvChainVisual_maps(), Math.min(Math.max(self.first, 0), last)); let a = rt.seq.at(DetvChainVisual_maps(), Math.min(Math.max(self.second, 0), last));
let product = DetvMatrix_$16(a, b);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(142, rt.text(("" + ("Quadrat mit F, nach B Fläche ") + rt.seqNumber(DetvMatrix_det(b)) + (", nach B und A Fläche ") + rt.seqNumber(DetvMatrix_det(product))), ("" + ("Square with an F, area ") + rt.seqNumber(DetvMatrix_det(b)) + (" after B, area ") + rt.seqNumber(DetvMatrix_det(product)) + (" after B and A"))), ((context, size) => {
let unit = 23;
let middles = [28, (size.width * 0.41), (size.width * 0.81)];
let stages = [DetvMatrix(DetvVec_init(1, 0), DetvVec_init(0, 1)), b, product];
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(stages))) {
if (!(true)) continue; let index = $i1[0]; let m = $i1[1];
let corners = [DetvVec_init(0, 0), m.u, DetvVec_$17(m.u, m.v), m.v];
let xs = rt.seq.map(corners, (() => { let $kp$ = (($k3) => $k3.x); return (($0) => rt.kp($kp$, $0)); })()); let ys = rt.seq.map(corners, (() => { let $kp$$2 = (($k4) => $k4.y); return (($0$2) => rt.kp($kp$$2, $0$2)); })());
let cx = (((rt.seq.min(xs) ?? 0) + (rt.seq.max(xs) ?? 0)) / 2); let cy = (((rt.seq.min(ys) ?? 0) + (rt.seq.max(ys) ?? 0)) / 2);
let origin = rt.point((rt.seq.at(middles, index) - (unit * cx)), (((size.height / 2) - 10) + (unit * cy)));
let plane = DetvPlane(origin, unit);
let tint = detvTint(DetvMatrix_det(m));
Ctx_detvPolygon(context, rt.seq.map(corners, ((self$) => ((p) => DetvPlane_point(self$, p)))(plane)), rt.alpha(tint, 0.24), tint, 2);
if ((Math.abs(DetvMatrix_det(m)) > 1e-9)) {
Ctx_detvPolygon(context, rt.seq.map(DetvShape_letter(), (($0$3) => DetvPlane_point(plane, DetvMatrix_image(m, $0$3)))), tint);
}
Ctx_seqLabel(context, rt.seqNumber(DetvMatrix_det(m)), rt.point(rt.seq.at(middles, index), (size.height - 13)), undefined, rt.color.ink, 15, true);
}
Ctx_seqLabel(context, "B →", rt.point((size.width * 0.2), (size.height - 13)), undefined, undefined, 13, true);
Ctx_seqLabel(context, "A →", rt.point((size.width * 0.61), (size.height - 13)), undefined, undefined, 13, true);
}));
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(rt.text("Zuerst B", "First B")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder2 = SeqChips(DetvChainVisual_titles(self), rt.binding(self, "first"));
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(rt.text("danach A", "then A")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder4 = SeqChips(DetvChainVisual_titles(self), rt.binding(self, "second"));
let $__builder5 = DetvReadout("det A · det B", ("" + rt.seqNumber(DetvMatrix_det(a)) + (" · ") + detvFactor(DetvMatrix_det(b)) + (" = ") + rt.seqNumber((DetvMatrix_det(a) * DetvMatrix_det(b)))));
let $__builder6 = DetvChainVisual_status(self, DetvMatrix_det(a), DetvMatrix_det(b));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
}));
return $__builder0$2;
}
export function DetvChainVisual_status(self, a, b) {
if (((a === 0) || (b === 0))) {
return SeqStatus(SeqStatus_Mood.bad, rt.text("Einmal flach gedrückt, immer flach. Keine zweite Abbildung kann daraus wieder eine Fläche machen.", "Once squashed flat, always flat. No second map can turn it back into an area."));
}
if (((a < 0) && (b < 0))) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Zweimal gespiegelt: Das F ist wieder richtig herum. Minus mal Minus ist Plus.", "Mirrored twice: the F is the right way round again. Minus times minus is plus."));
}
if (((a * b) < 0)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Eine der beiden Abbildungen spiegelt, also ist das F am Ende seitenverkehrt. Was passiert, wenn beide spiegeln?", "One of the two maps mirrors, so the F ends up mirrored. What happens if both mirror?"));
}
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Aus Fläche 1 wird ") + rt.seqNumber(b) + (", und daraus ") + rt.seqNumber((a * b)) + (". Suche eine Kombination, bei der am Ende −2 herauskommt, und eine mit 0.")), ("" + ("Area 1 becomes ") + rt.seqNumber(b) + (", and then ") + rt.seqNumber((a * b)) + (". Find a combination that ends with −2, and one that ends with 0."))));
}
