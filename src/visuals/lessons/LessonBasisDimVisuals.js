// Erzeugt mit `npm run port-visuals` aus LessonBasisDimVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const BasisPlane = rt.struct("BasisPlane", 'plain', [{ n: "size" }, { n: "center" }, { n: "unit" }]);
export function BasisPlane_init(size, x, y) {
const self = { v: BasisPlane.raw() };
self.v = rt.w(self.v, "size", size);
let spanX = (x.upperBound - x.lowerBound);
let spanY = (y.upperBound - y.lowerBound);
self.v = rt.w(self.v, "unit", Math.min((size.width / spanX), (size.height / spanY)));
self.v = rt.w(self.v, "center", rt.point(((x.lowerBound + x.upperBound) / 2), ((y.lowerBound + y.upperBound) / 2)));
return self.v;
return self.v;
}
export function BasisPlane_at(self, x, y) {
return rt.point(((self.size.width / 2) + ((x - self.center.x) * self.unit)), ((self.size.height / 2) - ((y - self.center.y) * self.unit)));
}
export function BasisPlane_at_2(self, p) {
return BasisPlane_at(self, p.x, p.y);
}
export function basisSum(a, u, b, w) {
return rt.point(((a * u.x) + (b * w.x)), ((a * u.y) + (b * w.y)));
}
export const basisAllee = rt.lazy(() => rt.point(2, 1));
export const basisGasse = rt.lazy(() => rt.point(1, 2));
export function Ctx_basisLines(self, plane, direction, shift, color) {
$L1: for (const k of rt.iter(new rt.Range((-14), 14, true))) {

let a = basisSum(k, shift, (-20), direction);
let b = basisSum(k, shift, 20, direction);
Ctx_seqLine(self, BasisPlane_at_2(plane, a), BasisPlane_at_2(plane, b), color, 1);
}
}
export function Ctx_basisArrow(self, plane, a, b, color, width = 3.5) {
let start = BasisPlane_at_2(plane, a); let end = BasisPlane_at_2(plane, b);
let dx = (end.x - start.x); let dy = (end.y - start.y);
let length = Math.sqrt(((dx * dx) + (dy * dy)));
if (!((length > 2))) {
return;
}
let ux = (dx / length); let uy = (dy / length);
let head = Math.min(11, (length * 0.6));
let base = rt.point((end.x - (ux * head)), (end.y - (uy * head)));
Ctx_seqLine(self, start, base, color, width);
let tip = rt.paths.empty();
(tip = rt.paths.move(tip, end));
(tip = rt.paths.line(tip, rt.point((base.x - ((uy * head) * 0.55)), (base.y + ((ux * head) * 0.55)))));
(tip = rt.paths.line(tip, rt.point((base.x + ((uy * head) * 0.55)), (base.y - ((ux * head) * 0.55)))));
(tip = rt.paths.close(tip));
rt.ctx.fill(self, tip, color);
}
export function Ctx_basisTag(self, text, point, color, anchor = rt.unit.center) {
let resolved = rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(12, "bold")), color);
let size = rt.measure(resolved, rt.size(200, 40));
let rect = rt.rect((point.x - (size.width * anchor.x)), (point.y - (size.height * anchor.y)), size.width, size.height);
rt.ctx.fill(self, rt.paths.rounded(rt.paths.empty(), rt.rects.inset(rect, (-4), (-1)), 5), rt.alpha(rt.color.card, 0.88));
rt.ctx.textIn(self, resolved, rect);
}
export function basisPair(a, b) {
let gap = rt.text("; ", ", ");
let whole = ((a === rt.round(a)) && (b === rt.round(b)));
return (((("(" + rt.seqNumber(a, 1)) + (whole ? ", " : gap)) + rt.seqNumber(b, 1)) + ")");
}
export const BasisCityVisual = rt.struct("BasisCityVisual", 'view', [{ n: "built", w: 'State', d: () => [true, false, false] }, { n: "found", w: 'State', d: () => rt.set([]) }, { n: "cafe", fixed: true, d: () => rt.point(4, 5) }], { body: (self) => BasisCityVisual_body(self) });
export const BasisCityVisual_directions = rt.lazy(() => [basisAllee(), basisGasse(), rt.point(3, 3)]);
export const BasisCityVisual_colors = rt.lazy(() => [SeqColor_point(), rt.color.ink, SeqColor_bad()]);
export function BasisCityVisual_names(self) {
return [rt.text("Allee", "Avenue"), rt.text("Gasse", "Lane"), rt.text("Boulevard", "Boulevard")];
}
export const BasisCityVisual_addresses = rt.lazy(() => [[0, 1, 1], [(-1), 0, 2], [1, 2, 0]]);
export function BasisCityVisual_route(self, address) {
let parts = [];
let here = rt.point();
$L1: for (const i of rt.iter([2, 0, 1])) {
 if (!(!rt.eq(rt.seq.at(address, i), 0))) continue;
let d = rt.seq.at(BasisCityVisual_directions(), i);
let next = rt.point((here.x + (rt.seq.at(address, i) * d.x)), (here.y + (rt.seq.at(address, i) * d.y)));
(parts = rt.seq.append(parts, [i, here, next]));
here = next;
}
return parts;
}
export function BasisCityVisual_toggle(self, i) {
(self.built = rt.setAt(self.built, i, !rt.seq.at(self.built, i)));
{ let $c1, missing; if ((rt.seq.count(rt.seq.filter(self.built, (($0) => $0))) === 2) && ($c1 = rt.seq.firstIndex(self.built, false), true) && $c1 != null && (missing = $c1, true)) {
(($t2) => (self.found = $t2[0], $t2[1]))(rt.sets.insert(self.found, missing));
} }
}
export function BasisCityVisual_body(self) {
let active = rt.seq.filter(new rt.Range(0, 3, false), (($0) => rt.seq.at(self.built, $0)));
let streets = (rt.seq.isEmpty(active) ? rt.text("keine Straßen", "no streets") : rt.seq.joined(rt.seq.map(active, (($0$2) => rt.seq.at(BasisCityVisual_names(self), $0$2))), ", "));
let $__builder0$5 = rt.v.haptic(rt.v.haptic(SeqCard((() => {
let $__builder0$3 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((i) => {
let $__builder0 = BasisCityVisual_street(self, i);
return $__builder0;
}));
return $__builder0$2;
}));
let $__builder1 = SeqPlot(280, rt.text(("" + ("Stadtplan, gebaut sind: ") + streets), ("" + ("City map, built so far: ") + streets)), ((context, size) => {
let plane = BasisPlane_init(size, new rt.Range((-1.6), 7.8, true), new rt.Range((-1.4), 6.8, true));
if ((rt.seq.count(active) >= 2)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size)), rt.alpha(SeqColor_good(), 0.13));
$L2: for (const i$2 of rt.iter(active)) {

let shift = rt.seq.at(BasisCityVisual_directions(), (rt.seq.firstWhere(active, (($0$3) => ($0$3 !== i$2))) ?? 0));
Ctx_basisLines(context, plane, rt.seq.at(BasisCityVisual_directions(), i$2), shift, rt.alpha(rt.seq.at(BasisCityVisual_colors(), i$2), 0.28));
}
} else { let $c3, only; if (($c3 = rt.seq.first(active), true) && $c3 != null && (only = $c3, true)) {
let d = rt.seq.at(BasisCityVisual_directions(), only);
Ctx_seqLine(context, BasisPlane_at(plane, ((-9) * d.x), ((-9) * d.y)), BasisPlane_at(plane, (9 * d.x), (9 * d.y)), rt.alpha(SeqColor_good(), 0.3), 12);
Ctx_seqLine(context, BasisPlane_at(plane, ((-9) * d.x), ((-9) * d.y)), BasisPlane_at(plane, (9 * d.x), (9 * d.y)), rt.seq.at(BasisCityVisual_colors(), only), 2);
} }
let shown = ((rt.seq.count(active) === 3) ? [2, 0] : ((rt.seq.count(active) === 2) ? rt.seq.filter(new rt.Range(0, 3, false), (($0$4) => (!rt.seq.contains(active, $0$4)))) : []));
$L4: for (const plan of rt.iter(shown)) {

$L5: for (const part of rt.iter(BasisCityVisual_route(self, rt.seq.at(BasisCityVisual_addresses(), plan)))) {

Ctx_basisArrow(context, plane, part[1], part[2], rt.seq.at(BasisCityVisual_colors(), part[0]));
}
}
Ctx_seqDot(context, BasisPlane_at(plane, 0, 0), rt.color.secondary, 5);
Ctx_basisTag(context, rt.text("Marktplatz", "Market square"), rt.point((BasisPlane_at(plane, 0, 0).x + 4), (BasisPlane_at(plane, 0, 0).y + 17)), rt.color.secondary);
let reached = (rt.seq.count(active) >= 2);
Ctx_seqDot(context, BasisPlane_at_2(plane, self.cafe), (reached ? SeqColor_good() : SeqColor_bad()), 6, true);
Ctx_basisTag(context, "Café", rt.point((BasisPlane_at_2(plane, self.cafe).x - 15), (BasisPlane_at_2(plane, self.cafe).y - 12)), (reached ? SeqColor_good() : SeqColor_bad()), rt.unit.trailing);
}));
let $__builder2$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$4 = rt.v.color(rt.v.font(rt.v.text(rt.text("Adresse des Cafés", "Address of the café")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(BasisCityVisual_address(self, active)), rt.appFont(17, "bold")), ((rt.seq.count(active) === 2) ? rt.color.success : SeqColor_bad())), 1), 0.8);
return rt.v.block($__builder0$4, $__builder1$2, $__builder2);
}));
let $__builder3 = BasisCityVisual_status(self, active);
return rt.v.block($__builder0$3, $__builder1, $__builder2$2, $__builder3);
})), "selection", self.built), "success", rt.seq.count(self.found));
return $__builder0$5;
}
export function BasisCityVisual_address(self, active) {
if ((rt.seq.count(active) < 2)) {
return rt.text("keine", "none");
}
if ((rt.seq.count(active) === 3)) {
return rt.text("unendlich viele", "infinitely many");
}
let numbers = rt.seq.at(BasisCityVisual_addresses(), (rt.seq.firstIndex(self.built, false) ?? 0));
return rt.seq.joined(rt.seq.map(active, (($0) => ("" + rt.seq.at(BasisCityVisual_names(self), $0) + (" ") + rt.seqNumber(rt.seq.at(numbers, $0), 0)))), ", ");
}
export function BasisCityVisual_status(self, active) {
let $__builder0;
if (rt.seq.isEmpty(active)) {
let $__builder1 = SeqStatus(SeqStatus_Mood.bad, rt.text("Ohne Straßen kommst du vom Marktplatz nicht weg.", "Without streets you cannot leave the market square."));
let $__builder2 = $__builder1;
$__builder0 = rt.v.either(0, rt.v.either(0, rt.v.either(0, $__builder2)));
} else if ((rt.seq.count(active) === 1)) {
let $__builder3 = SeqStatus(SeqStatus_Mood.bad, rt.text("Zu wenig: Vom Marktplatz aus erreichst du nur die Orte auf dieser einen Linie. Baue noch etwas.", "Too little: from the market square you only reach the places on this one line. Build something more."));
let $__builder4 = $__builder3;
$__builder0 = rt.v.either(0, rt.v.either(0, rt.v.either(1, $__builder4)));
} else if ((rt.seq.count(active) === 3)) {
let $__builder5 = SeqStatus(SeqStatus_Mood.bad, rt.text("Zu viel: Ein Block Boulevard ersetzt einen Block Allee und einen Block Gasse. Zwei Wege siehst du im Bild, es gibt beliebig viele.", "Too much: one block of boulevard replaces one block of avenue and one block of lane. You see two routes in the picture, and there are as many as you like."));
let $__builder6 = $__builder5;
$__builder0 = rt.v.either(0, rt.v.either(1, rt.v.either(0, $__builder6)));
} else if ((rt.seq.count(self.found) === 3)) {
let $__builder7 = SeqStatus(SeqStatus_Mood.good, rt.text("Alle drei guten Pläne gefunden. Jeder hat genau zwei Richtungen. Ob das Zufall ist?", "You found all three good plans. Each has exactly two directions. Is that a coincidence?"));
let $__builder8 = $__builder7;
$__builder0 = rt.v.either(0, rt.v.either(1, rt.v.either(1, $__builder8)));
} else {
let $__builder9 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Guter Plan: Jeder Ort ist erreichbar und hat genau eine Adresse. ") + rt.int(rt.seq.count(self.found)) + (" von 3 guten Plänen gefunden.")), ("" + ("Good plan: every place can be reached and has exactly one address. ") + rt.int(rt.seq.count(self.found)) + (" of 3 good plans found."))));
let $__builder10 = $__builder9;
$__builder0 = rt.v.either(1, $__builder10);
}
return $__builder0;
}
export function BasisCityVisual_street(self, i) {
let on = rt.seq.at(self.built, i);
let pair = basisPair(rt.seq.at(BasisCityVisual_directions(), i).x, rt.seq.at(BasisCityVisual_directions(), i).y);
return rt.v.a11yTraits(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => BasisCityVisual_toggle(self, i)))), (() => {
let $__builder0$3 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.pad(rt.v.vstack(undefined, 3, (() => {
let $__builder0$2 = rt.v.color(rt.v.hstack(undefined, 4, (() => {
let $__builder0 = rt.v.font(rt.v.icon((on ? "checkmark.circle.fill" : "circle")), rt.systemFont(13, "bold"));
let $__builder1 = rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(rt.seq.at(BasisCityVisual_names(self), i)), rt.appFont(14, "bold")), 1), 0.75);
return rt.v.block($__builder0, $__builder1);
})), (on ? rt.seq.at(BasisCityVisual_colors(), i) : rt.color.secondary));
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.text(pair), rt.appFont(13, "semibold")), rt.color.secondary);
return rt.v.block($__builder0$2, $__builder1$2);
})), "horizontal", 6), undefined, undefined, Infinity, 54), rt.v.fill(rt.v.rounded(13), (on ? rt.color.accentSoft : rt.color.background))), rt.v.stroke(rt.v.rounded(13), (on ? rt.seq.at(BasisCityVisual_colors(), i) : rt.color.border), (on ? 2 : 1)));
return $__builder0$3;
})), ((rt.seq.at(BasisCityVisual_names(self), i) + " ") + pair)), (on ? "selected" : []));
}
export const BasisGridsVisual = rt.struct("BasisGridsVisual", 'view', [{ n: "grid", w: 'State', d: () => 1 }, { n: "a", w: 'State', d: () => 1.0 }, { n: "b", w: 'State', d: () => 2.0 }], { body: (self) => BasisGridsVisual_body(self) });
export function BasisGridsVisual_body(self) {
let place = basisSum(self.a, basisAllee(), self.b, basisGasse());
let corner = ((self.grid === 0) ? rt.point(place.x, 0) : basisSum(self.a, basisAllee(), 0, basisGasse()));
let same = ((place.x === self.a) && (place.y === self.b));
let origin = ((self.a === 0) && (self.b === 0));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("gerades Gitter", "straight grid"), rt.text("schräges Gitter", "slanted grid")], rt.binding(self, "grid"));
let $__builder1 = SeqPlot(290, rt.text(("" + ("Der Ort ") + basisPair(place.x, place.y) + (" hat im schrägen Gitter die Koordinaten ") + basisPair(self.a, self.b)), ("" + ("The place ") + basisPair(place.x, place.y) + (" has the coordinates ") + basisPair(self.a, self.b) + (" in the slanted grid"))), ((context, size) => {
let plane = BasisPlane_init(size, new rt.Range((-6.8), 6.8, true), new rt.Range((-6.6), 6.6, true));
let line = rt.alpha(rt.color.tertiary, 0.45);
if ((self.grid === 0)) {
Ctx_basisLines(context, plane, rt.point(1, 0), rt.point(0, 1), line);
Ctx_basisLines(context, plane, rt.point(0, 1), rt.point(1, 0), line);
} else {
Ctx_basisLines(context, plane, basisAllee(), basisGasse(), line);
Ctx_basisLines(context, plane, basisGasse(), basisAllee(), line);
}
Ctx_basisArrow(context, plane, rt.point(), corner, SeqColor_point());
Ctx_basisArrow(context, plane, corner, place, rt.color.ink);
Ctx_seqDot(context, BasisPlane_at(plane, 0, 0), rt.color.secondary, 4.5);
Ctx_seqDot(context, BasisPlane_at_2(plane, place), SeqColor_marker(), 6.5);
}));
let $__builder2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = BasisGridsVisual_reading(self, rt.text("gerade", "straight"), basisPair(place.x, place.y), (self.grid === 0));
let $__builder1$2 = BasisGridsVisual_reading(self, rt.text("schräg", "slanted"), basisPair(self.a, self.b), (self.grid === 1));
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Allee", "Avenue"), rt.seqNumber(self.a, 0), rt.binding(self, "a"), new rt.Range((-2), 2, true));
let $__builder4 = SeqSlider(rt.text("Gasse", "Lane"), rt.seqNumber(self.b, 0), rt.binding(self, "b"), new rt.Range((-2), 2, true));
let $__builder5;
if (origin) {
let $__builder6 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Am Marktplatz stimmen die Zahlen in jedem Gitter überein. Suche noch einen anderen Ort.", "At the market square the numbers agree in every grid. Look for another place."));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if (same) {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Gefunden: Hier heißt der Ort in beiden Gittern ") + basisPair(self.a, self.b) + (". Das passiert nur auf einer einzigen Geraden.")), ("" + ("Found it: here the place is called ") + basisPair(self.a, self.b) + (" in both grids. That happens on a single line only."))));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Derselbe Ort, zwei Beschreibungen: ") + basisPair(place.x, place.y) + (" im geraden und ") + basisPair(self.a, self.b) + (" im schrägen Gitter.")), ("" + ("The same place, two descriptions: ") + basisPair(place.x, place.y) + (" in the straight grid and ") + basisPair(self.a, self.b) + (" in the slanted one."))));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", (same && (!origin)), ((_u, now) => now));
return $__builder0$3;
}
export function BasisGridsVisual_reading(self, title, value, active) {
return rt.v.a11yChildren(rt.v.background(rt.v.pad(rt.v.flex(rt.v.vstack(undefined, 2, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(12, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(value), rt.appFont(22, "display")), (active ? rt.color.accentText : rt.color.ink));
return rt.v.block($__builder0, $__builder1);
})), undefined, undefined, Infinity), "vertical", 7), rt.v.fill(rt.v.rounded(12), (active ? rt.color.accentSoft : rt.color.background))), "combine");
}
export const BasisExchangeVisual = rt.struct("BasisExchangeVisual", 'view', [{ n: "team", w: 'State', d: () => [0, 1, 2] }, { n: "round", w: 'State', d: () => 0 }, { n: "wrong", w: 'State', d: () => null }], { body: (self) => BasisExchangeVisual_body(self) });
export const BasisExchangeVisual_names = rt.lazy(() => ["e₁", "e₂", "e₃", "u₁", "u₂", "u₃"]);
export const BasisExchangeVisual_vectors = rt.lazy(() => [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [0, 1, 1], [1, 0, 1]]);
export function BasisExchangeVisual_det(a, b, c) {
let first = (rt.seq.at(a, 0) * ((rt.seq.at(b, 1) * rt.seq.at(c, 2)) - (rt.seq.at(b, 2) * rt.seq.at(c, 1))));
let second = (rt.seq.at(b, 0) * ((rt.seq.at(a, 1) * rt.seq.at(c, 2)) - (rt.seq.at(a, 2) * rt.seq.at(c, 1))));
let third = (rt.seq.at(c, 0) * ((rt.seq.at(a, 1) * rt.seq.at(b, 2)) - (rt.seq.at(a, 2) * rt.seq.at(b, 1))));
return ((first - second) + third);
}
export function BasisExchangeVisual_numbers(self, new$) {
let v = rt.seq.map(self.team, (($0) => rt.seq.at(BasisExchangeVisual_vectors(), $0)));
let u = rt.seq.at(BasisExchangeVisual_vectors(), new$);
let d = BasisExchangeVisual_det(rt.seq.at(v, 0), rt.seq.at(v, 1), rt.seq.at(v, 2));
if (!((d !== 0))) {
return [0, 0, 0];
}
return [Math.trunc(BasisExchangeVisual_det(u, rt.seq.at(v, 1), rt.seq.at(v, 2)) / d), Math.trunc(BasisExchangeVisual_det(rt.seq.at(v, 0), u, rt.seq.at(v, 2)) / d), Math.trunc(BasisExchangeVisual_det(rt.seq.at(v, 0), rt.seq.at(v, 1), u) / d)];
}
export function BasisExchangeVisual_list(self, index) {
return (("(" + rt.seq.joined(rt.seq.map(rt.seq.at(BasisExchangeVisual_vectors(), index), ((value) => rt.int(value))), ", ")) + ")");
}
export function BasisExchangeVisual_equation(self, new$, c) {
let text = (rt.seq.at(BasisExchangeVisual_names(), new$) + " = ");
$L1: for (const i of rt.iter(new rt.Range(0, 3, false))) {

let size = (("" + rt.int(Math.abs(rt.seq.at(c, i))) + (" · ")) + rt.seq.at(BasisExchangeVisual_names(), rt.seq.at(self.team, i)));
(text = (text + ((i === 0) ? (((rt.seq.at(c, i) < 0) ? "−" : "") + size) : (((rt.seq.at(c, i) < 0) ? " − " : " + ") + size))));
}
return text;
}
export function BasisExchangeVisual_body(self) {
let finished = (self.round >= 3);
let new$ = (3 + Math.min(self.round, 2));
let c = (finished ? [0, 0, 0] : BasisExchangeVisual_numbers(self, new$));
let $__builder0$5 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0;
if (finished) {
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(rt.text("Alle Plätze sind neu besetzt", "Every place has been refilled")), rt.appFont(16, "bold")), rt.color.ink);
let $__builder2 = $__builder1;
$__builder0 = rt.v.either(0, $__builder2);
} else {
let $__builder3 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Runde ") + rt.int((self.round + 1)) + (" von 3")), ("" + ("Round ") + rt.int((self.round + 1)) + (" of 3")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2$2 = rt.v.background(rt.v.pad(rt.v.pad(rt.v.color(rt.v.font(rt.v.text(((rt.seq.at(BasisExchangeVisual_names(), new$) + " = ") + BasisExchangeVisual_list(self, new$))), rt.appFont(16, "bold")), rt.color.navy), "horizontal", 12), "vertical", 6), rt.v.fill(rt.v.rounded(10), rt.color.brandYellow));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
}));
let $__builder4 = rt.v.background(rt.v.pad(rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(BasisExchangeVisual_equation(self, new$, c)), rt.appFont(18, "bold")), rt.color.ink), 1), 0.7), undefined, undefined, Infinity), "vertical", 10), rt.v.fill(rt.v.rounded(12), rt.color.background));
let $__builder5 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Wen ersetzt ") + rt.seq.at(BasisExchangeVisual_names(), new$) + ("? Tippe auf einen Platz.")), ("" + ("Whom does ") + rt.seq.at(BasisExchangeVisual_names(), new$) + (" replace? Tap a place.")))), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder6 = rt.v.block($__builder3, $__builder4, $__builder5);
$__builder0 = rt.v.either(1, $__builder6);
}
let $__builder7 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, 3, false), (($k1) => $k1), ((place) => {
let $__builder0$3 = BasisExchangeVisual_slot(self, place);
return $__builder0$3;
}));
return $__builder0$4;
}));
let $__builder8 = BasisExchangeVisual_status(self, c, finished, new$);
let $__builder9 = null;
if ((self.round > 0)) {
let $__builder10 = SeqButton(rt.text("Von vorn, mit anderem Tausch", "Start over with other swaps"), "arrow.counterclockwise", undefined, (() => {
self.team = [0, 1, 2];
self.round = 0;
self.wrong = null;
}));
let $__builder11 = $__builder10;
$__builder9 = rt.v.maybe($__builder11);
} else {
$__builder9 = rt.v.maybe(null);
}
return rt.v.block($__builder0, $__builder7, $__builder8, $__builder9);
})), "success", self.round), "error", self.wrong, ((_u, now) => !rt.eq(now, null)));
return $__builder0$5;
}
export function BasisExchangeVisual_replace(self, place) {
if (!((self.round < 3))) {
return;
}
let new$ = (3 + self.round);
let allowed = ((rt.seq.at(self.team, place) < 3) && (rt.seq.at(BasisExchangeVisual_numbers(self, new$), place) !== 0));
rt.animate(null, (() => {
if (allowed) {
self.team = rt.setAt(self.team, place, new$);
(self.round = (self.round + 1));
self.wrong = null;
} else {
self.wrong = place;
}
}));
}
export function BasisExchangeVisual_slot(self, place) {
let member = rt.seq.at(self.team, place);
let isNew = (member >= 3);
return rt.v.a11yLabel(rt.v.button((() => BasisExchangeVisual_replace(self, place)), (() => {
let $__builder0$2 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.vstack(undefined, 4, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.seq.at(BasisExchangeVisual_names(), member)), rt.appFont(24, "display")), (isNew ? rt.color.success : rt.color.accentText));
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(BasisExchangeVisual_list(self, member)), rt.appFont(14, "semibold")), rt.color.ink);
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((isNew ? rt.text("neu", "new") : rt.text("alt", "old"))), rt.appFont(12, "semibold")), rt.color.secondary);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), undefined, undefined, Infinity, 92), rt.v.fill(rt.v.rounded(14), (isNew ? rt.alpha(rt.color.success, 0.13) : rt.color.accentSoft))), rt.v.stroke(rt.v.rounded(14), (rt.eq(self.wrong, place) ? SeqColor_bad() : rt.color.border), (rt.eq(self.wrong, place) ? 3 : 1)));
return $__builder0$2;
})), ((((rt.seq.at(BasisExchangeVisual_names(), member) + ", ") + BasisExchangeVisual_list(self, member)) + ", ") + (isNew ? rt.text("neu", "new") : rt.text("alt", "old"))));
}
export function BasisExchangeVisual_status(self, c, finished, new$) {
let n = rt.seq.at(BasisExchangeVisual_names(), new$);
let $__builder0;
if (finished) {
let $__builder1 = SeqStatus(SeqStatus_Mood.good, rt.text("u₁, u₂, u₃ erzeugen jetzt den ganzen ℝ³. Käme ein vierter Vektor, wäre er aus den dreien baubar. Mehr als drei unabhängige gibt es hier also nicht.", "u₁, u₂, u₃ now span all of ℝ³. A fourth vector could be built from these three. So there are never more than three independent vectors here."));
let $__builder2 = $__builder1;
$__builder0 = rt.v.either(0, rt.v.either(0, $__builder2));
} else { let $c1, wrong; if (($c1 = self.wrong, true) && $c1 != null && (wrong = $c1, true)) {
let name = rt.seq.at(BasisExchangeVisual_names(), rt.seq.at(self.team, wrong));
let $__builder3;
if ((rt.seq.at(self.team, wrong) >= 3)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + name + (" ist selbst neu und soll bleiben. Suche einen Alten, der gehen kann.")), ("" + name + (" is new itself and should stay. Find an old one that can leave."))));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Vor ") + name + (" steht 0. Aus ") + n + (" und den anderen bekommst du ") + name + (" nicht zurück, und der ℝ³ wäre nicht mehr ganz erreichbar.")), ("" + name + (" has the coefficient 0. You cannot recover ") + name + (" from ") + n + (" and the others, so part of ℝ³ would be lost."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
let $__builder8 = $__builder3;
$__builder0 = rt.v.either(0, rt.v.either(1, $__builder8));
} else if ((self.round === 0)) {
let $__builder9 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Überlege: Wessen Aufgabe kann ") + n + (" übernehmen?")), ("" + ("Think: whose job can ") + n + (" take over?"))));
let $__builder10 = $__builder9;
$__builder0 = rt.v.either(1, rt.v.either(0, $__builder10));
} else {
let $__builder11 = SeqStatus(SeqStatus_Mood.good, rt.text(("" + ("Der Tausch klappt, die drei erzeugen weiter alles. Jetzt kommt ") + n + (". Wieder gibt es einen Alten, vor dem keine 0 steht.")), ("" + ("The swap works, the three still span everything. Now ") + n + (" comes. Again there is an old one whose coefficient is not 0."))));
let $__builder12 = $__builder11;
$__builder0 = rt.v.either(1, rt.v.either(1, $__builder12));
} }
return $__builder0;
}
export const BasisSieveVisual = rt.struct("BasisSieveVisual", 'view', [{ n: "reversed", w: 'State', d: () => false }, { n: "position", w: 'State', d: () => 0 }, { n: "kept", w: 'State', d: () => [] }, { n: "mistake", w: 'State', d: () => false }], { body: (self) => BasisSieveVisual_body(self) });
export const BasisSieveVisual_vectors = rt.lazy(() => [rt.point(2, 1), rt.point((-4), (-2)), rt.point(1, 2), rt.point(3, 3)]);
export function BasisSieveVisual_order(self) {
return (self.reversed ? [3, 2, 1, 0] : [0, 1, 2, 3]);
}
export function BasisSieveVisual_isNew(self, index) {
if ((rt.seq.count(self.kept) >= 2)) {
return false;
}
let $c1, first; if (!(($c1 = rt.seq.first(self.kept), true) && $c1 != null && (first = $c1, true))) {
return true;
}
let u = rt.seq.at(BasisSieveVisual_vectors(), first); let w = rt.seq.at(BasisSieveVisual_vectors(), index);
return !rt.eq(((u.x * w.y) - (u.y * w.x)), 0);
}
export function BasisSieveVisual_name(self, index) {
return basisPair(rt.seq.at(BasisSieveVisual_vectors(), index).x, rt.seq.at(BasisSieveVisual_vectors(), index).y);
}
export function BasisSieveVisual_decide(self, keep) {
if (!(rt.seq.contains(rt.seq.indices(BasisSieveVisual_order(self)), self.position))) {
return;
}
let index = rt.seq.at(BasisSieveVisual_order(self), self.position);
if (!((keep === BasisSieveVisual_isNew(self, index)))) {
self.mistake = true;
return;
}
self.mistake = false;
if (keep) {
(self.kept = rt.seq.append(self.kept, index));
}
(self.position = (self.position + 1));
}
export function BasisSieveVisual_body(self) {
let finished = (self.position >= 4);
let current = (finished ? null : rt.seq.at(BasisSieveVisual_order(self), self.position));
let kept = self.kept;
let dropped = rt.seq.filter(rt.seq.prefix(BasisSieveVisual_order(self), self.position), (($0) => (!rt.seq.contains(kept, $0))));
let keptNames = (rt.seq.isEmpty(kept) ? rt.text("noch keine Vektoren", "no vectors yet") : rt.seq.joined(rt.seq.map(kept, ((self$) => ((index) => BasisSieveVisual_name(self$, index)))(self)), rt.text(" und ", " and ")));
let $__builder0$5 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0$3 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$2 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((i) => {
let $__builder0 = BasisSieveVisual_chip(self, i);
return $__builder0;
}));
return $__builder0$2;
}));
let $__builder1 = SeqPlot(270, rt.text(("" + ("Behalten sind ") + keptNames), ("" + ("Kept so far: ") + keptNames)), ((context, size) => {
let plane = BasisPlane_init(size, new rt.Range((-5.4), 5.4, true), new rt.Range((-4.4), 4.4, true));
if ((rt.seq.count(kept) >= 2)) {
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), ((o, s) => rt.rect(o.x, o.y, s.width, s.height))(rt.point(), size)), rt.alpha(SeqColor_good(), 0.2));
} else { let $c2, first; if (($c2 = rt.seq.first(kept), true) && $c2 != null && (first = $c2, true)) {
let v = rt.seq.at(BasisSieveVisual_vectors(), first);
Ctx_seqLine(context, BasisPlane_at(plane, ((-6) * v.x), ((-6) * v.y)), BasisPlane_at(plane, (6 * v.x), (6 * v.y)), rt.alpha(SeqColor_good(), 0.35), 12);
} }
Ctx_seqLine(context, BasisPlane_at(plane, (-9), 0), BasisPlane_at(plane, 9, 0), rt.alpha(rt.color.tertiary, 0.6), 1);
Ctx_seqLine(context, BasisPlane_at(plane, 0, (-9)), BasisPlane_at(plane, 0, 9), rt.alpha(rt.color.tertiary, 0.6), 1);
$L3: for (const index$2 of rt.iter(dropped)) {

Ctx_basisArrow(context, plane, rt.point(), rt.seq.at(BasisSieveVisual_vectors(), index$2), rt.color.tertiary, 2.5);
}
$L4: for (const index$3 of rt.iter(kept)) {

Ctx_basisArrow(context, plane, rt.point(), rt.seq.at(BasisSieveVisual_vectors(), index$3), SeqColor_point());
}
{ let $c5, current$2; if (($c5 = current, true) && $c5 != null && (current$2 = $c5, true)) {
Ctx_basisArrow(context, plane, rt.point(), rt.seq.at(BasisSieveVisual_vectors(), current$2), rt.color.navy, 6);
Ctx_basisArrow(context, plane, rt.point(), rt.seq.at(BasisSieveVisual_vectors(), current$2), SeqColor_marker(), 3.5);
} }
Ctx_seqDot(context, BasisPlane_at(plane, 0, 0), rt.color.secondary, 4);
}));
let $__builder2 = null;
if (finished) {
let $__builder3 = SeqStatus(SeqStatus_Mood.good, (rt.text(("" + ("Basis: ") + keptNames + (". Das sind 2 Vektoren.")), ("" + ("Basis: ") + keptNames + (". That is 2 vectors."))) + (self.reversed ? rt.text(" Andere Vektoren als vorher, aber wieder zwei.", " Other vectors than before, but two again.") : rt.text(" Was passiert, wenn du hinten anfängst?", " What happens if you start from the back?"))));
let $__builder4 = SeqButton((self.reversed ? rt.text("Alte Reihenfolge", "Original order") : rt.text("Reihenfolge umdrehen", "Reverse the order")), "arrow.left.arrow.right", undefined, (() => {
(self.reversed = !self.reversed);
self.position = 0;
self.kept = [];
self.mistake = false;
}));
let $__builder5 = rt.v.block($__builder3, $__builder4);
$__builder2 = rt.v.maybe(rt.v.either(0, $__builder5));
} else { let $c6, current$3; if (($c6 = current, true) && $c6 != null && (current$3 = $c6, true)) {
let $__builder6 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$4 = SeqButton(rt.text("Behalten", "Keep"), "plus", undefined, (() => BasisSieveVisual_decide(self, true)));
let $__builder1$2 = SeqButton(rt.text("Streichen", "Drop"), "minus", undefined, (() => BasisSieveVisual_decide(self, false)));
return rt.v.block($__builder0$4, $__builder1$2);
}));
let $__builder7;
if (self.mistake) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, (BasisSieveVisual_isNew(self, current$3) ? (rt.seq.isEmpty(kept) ? rt.text(("" + ("Noch ist nichts da, und ") + BasisSieveVisual_name(self, current$3) + (" ist nicht der Nullvektor. Er bringt eine erste Richtung.")), ("" + ("Nothing is there yet, and ") + BasisSieveVisual_name(self, current$3) + (" is not the zero vector. It brings a first direction."))) : rt.text(("" + BasisSieveVisual_name(self, current$3) + (" liegt nicht auf der grünen Geraden. Ohne ihn fehlt diese Richtung.")), ("" + BasisSieveVisual_name(self, current$3) + (" is not on the green line. Without it this direction is missing.")))) : rt.text(("" + BasisSieveVisual_name(self, current$3) + (" liegt schon im grünen Bereich. Er ist aus den behaltenen Vektoren baubar, also überflüssig.")), ("" + BasisSieveVisual_name(self, current$3) + (" already lies in the green region. It can be built from the kept vectors, so it is redundant.")))));
let $__builder9 = $__builder8;
$__builder7 = rt.v.either(0, $__builder9);
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, (rt.seq.isEmpty(kept) ? rt.text(("" + ("Der erste Kandidat ist ") + BasisSieveVisual_name(self, current$3) + (". Behalten oder streichen?")), ("" + ("The first candidate is ") + BasisSieveVisual_name(self, current$3) + (". Keep it or drop it?"))) : ((rt.seq.count(kept) === 1) ? rt.text(("" + ("Erreichbar ist bisher die grüne Gerade. Bringt ") + BasisSieveVisual_name(self, current$3) + (" etwas Neues?")), ("" + ("So far you can reach the green line. Does ") + BasisSieveVisual_name(self, current$3) + (" add anything new?"))) : rt.text(("" + ("Jetzt ist die ganze Ebene erreichbar. Was heißt das für ") + BasisSieveVisual_name(self, current$3) + ("?")), ("" + ("Now the whole plane is within reach. What does that mean for ") + BasisSieveVisual_name(self, current$3) + ("?"))))));
let $__builder11 = $__builder10;
$__builder7 = rt.v.either(1, $__builder11);
}
let $__builder12 = rt.v.block($__builder6, $__builder7);
$__builder2 = rt.v.maybe(rt.v.either(1, $__builder12));
} else {
$__builder2 = rt.v.maybe(null);
} }
return rt.v.block($__builder0$3, $__builder1, $__builder2);
})), "selection", self.position), "error", self.mistake, ((_u, now) => now));
return $__builder0$5;
}
export function BasisSieveVisual_chip(self, i) {
let index = rt.seq.at(BasisSieveVisual_order(self), i);
let keeps = rt.seq.contains(self.kept, index); let passed = (i < self.position);
let fill = ((i === self.position) ? rt.color.brandYellow : (keeps ? rt.color.accentSoft : rt.color.background));
let ink = ((i === self.position) ? rt.color.navy : (keeps ? rt.color.accentText : (passed ? rt.color.tertiary : rt.color.ink)));
return rt.v.background(rt.v.flex(rt.v.color(rt.v.minScale(rt.v.lineLimit(rt.v.strike(rt.v.font(rt.v.text(BasisSieveVisual_name(self, index)), rt.appFont(14, "bold")), (passed && (!keeps))), 1), 0.7), ink), undefined, undefined, Infinity, 34), rt.v.fill(rt.v.rounded(10), fill));
}
export const BasisCountVisual = rt.struct("BasisCountVisual", 'view', [{ n: "dimU", w: 'State', d: () => 3.0 }, { n: "dimW", w: 'State', d: () => 4.0 }, { n: "dimS", w: 'State', d: () => 3.0 }], { body: (self) => BasisCountVisual_body(self) });
export function BasisCountVisual_body(self) {
let u = Math.trunc(self.dimU); let w = Math.trunc(self.dimW);
let s = Math.min(Math.trunc(self.dimS), Math.min(u, w));
let total = ((u + w) - s);
let least = Math.max(0, ((u + w) - 5));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(150, rt.text(("" + ("U hat Dimension ") + rt.int(u) + (", W hat Dimension ") + rt.int(w) + (", der Schnitt ") + rt.int(s) + (", die Summe ") + rt.int(total)), ("" + ("U has dimension ") + rt.int(u) + (", W has dimension ") + rt.int(w) + (", the intersection ") + rt.int(s) + (", the sum ") + rt.int(total))), ((context, size) => {
let step = Math.min(38, ((size.width - 36) / 8));
let left = 18;
let middle = (size.height / 2);
function x(i) {
return (left + (step * (i + 0.5)));
}
let frame = rt.rect((left - 4), (middle - 24), ((5 * step) + 8), 48);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), frame, 14), rt.color.card);
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), frame, 14), rt.color.tertiary, 2);
Ctx_seqLabel(context, rt.text("5 Plätze im ℝ⁵", "5 places in ℝ⁵"), rt.point((size.width - 10), (size.height - 12)), rt.unit.trailing);
$L1: for (const i$2 of rt.iter(new rt.Range(0, Math.max(5, total), false))) {

let point = rt.point(x(i$2), middle);
if ((i$2 >= total)) {
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - 9), (point.y - 9), 18, 18)), rt.alpha(rt.color.tertiary, 0.6), rt.strokeStyle(1.5, undefined, undefined, undefined, [3, 3]));
} else {
let color = ((i$2 >= u) ? SeqColor_good() : ((i$2 >= (u - s)) ? SeqColor_marker() : SeqColor_point()));
Ctx_seqDot(context, point, color, 10);
if ((i$2 >= 5)) {
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - 14), (point.y - 14), 28, 28)), SeqColor_bad(), 3);
}
}
}
BasisCountVisual_bracket(self, context, (x(0) - 12), (x((u - 1)) + 12), (middle - 36), true, SeqColor_point(), ("" + ("U: ") + rt.int(u)));
BasisCountVisual_bracket(self, context, (x((u - s)) - 12), (x((total - 1)) + 12), (middle + 36), false, SeqColor_good(), ("" + ("W: ") + rt.int(w)));
}));
let $__builder1 = rt.v.flex(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label(("" + "dim(U + W) = " + rt.int(u) + (" + ") + rt.int(w) + (" − ") + rt.int(s) + (" = ") + rt.int(total))), rt.appFont(18, "bold"))), ((total > 5) ? SeqColor_bad() : rt.color.ink)), undefined, undefined, Infinity);
let $__builder2 = SeqSlider("dim (U ∩ W)", ("" + rt.int(s)), ({ get: (() => s), set: (($0) => self.dimS = $0) }), new rt.Range(0, Math.min(u, w), true));
let $__builder3 = SeqSlider("dim U", ("" + rt.int(u)), rt.binding(self, "dimU"), new rt.Range(1, 4, true));
let $__builder4 = SeqSlider("dim W", ("" + rt.int(w)), rt.binding(self, "dimW"), new rt.Range(1, 4, true));
let $__builder5;
if ((total > 5)) {
let $__builder6 = SeqStatus(SeqStatus_Mood.bad, rt.text(("" + ("Das geht nicht: ") + rt.int(total) + (" unabhängige Vektoren passen nicht in den ℝ⁵. Der Schnitt muss mindestens Dimension ") + rt.int(least) + (" haben.")), ("" + ("Impossible: ") + rt.int(total) + (" independent vectors do not fit into ℝ⁵. The intersection must have dimension at least ") + rt.int(least) + ".")));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if ((s === least)) {
let $__builder8 = SeqStatus(SeqStatus_Mood.good, ((s === 0) ? rt.text(("" + ("Der Schnitt darf {0} sein, denn ") + rt.int(u) + (" + ") + rt.int(w) + (" = ") + rt.int((u + w)) + (" passt in den ℝ⁵. Die Summe ist dann direkt.")), ("" + ("The intersection may be {0}, because ") + rt.int(u) + (" + ") + rt.int(w) + (" = ") + rt.int((u + w)) + (" fits into ℝ⁵. The sum is then direct."))) : rt.text("Kleiner geht der Schnitt nicht. U + W füllt schon alle 5 Plätze.", "The intersection cannot get any smaller. U + W already fills all 5 places.")));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Das ist möglich, U + W hat Dimension ") + rt.int(total) + (". Kann der Schnitt noch kleiner werden?")), ("" + ("This is possible, U + W has dimension ") + rt.int(total) + (". Can the intersection get even smaller?"))));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", total);
return $__builder0$2;
}
export function BasisCountVisual_bracket(self, context, a, b, y, up, color, text) {
let tick = (up ? 6 : (-6));
let path = rt.paths.empty();
(path = rt.paths.move(path, rt.point(a, (y + tick))));
(path = rt.paths.line(path, rt.point(a, y)));
(path = rt.paths.line(path, rt.point(b, y)));
(path = rt.paths.line(path, rt.point(b, (y + tick))));
rt.ctx.stroke(context, path, color, rt.strokeStyle(2.5, "round", "round"));
Ctx_seqLabel(context, text, rt.point(((a + b) / 2), (y + (up ? (-12) : 12))), undefined, color, 13, true);
}
