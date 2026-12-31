// Erzeugt mit `npm run port-visuals` aus LessonProofVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const ProofGrid_corners = rt.lazy(() => [0, 63]);
export function ProofGrid_isYellow(field) {
return (((Math.trunc(field / 8) + (field % 8)) % 2) === 0);
}
export function ProofGrid_neighbours(field) {
let row = Math.trunc(field / 8); let column = (field % 8);
let result = [];
if ((row > 0)) {
(result = rt.seq.append(result, (field - 8)));
}
if ((row < 7)) {
(result = rt.seq.append(result, (field + 8)));
}
if ((column > 0)) {
(result = rt.seq.append(result, (field - 1)));
}
if ((column < 7)) {
(result = rt.seq.append(result, (field + 1)));
}
return result;
}
export function ProofGrid_place(field, free, partner, visited) {
$L1: for (const next of rt.iter(rt.seq.shuffled(ProofGrid_neighbours(field)))) {
 if (!((rt.seq.contains(free, next) && (!rt.seq.contains(visited.v, next))))) continue;
(($t2) => (visited.v = $t2[0], $t2[1]))(rt.sets.insert(visited.v, next));
let other = rt.dictGet(partner.v, next);
if ((rt.eq(other, null) || ProofGrid_place(other, free, partner, visited))) {
partner.v = rt.dictSet(partner.v, next, field);
return true;
}
}
return false;
}
export function ProofGrid_fill(free) {
let partner = rt.dict([]);
$L1: for (const field$2 of rt.iter(rt.seq.shuffled(rt.seq.filterSet(free, (() => { let $base$ = undefined; return ((field) => ProofGrid_isYellow(field)); })())))) {

let visited = rt.set([]);
ProofGrid_place(field$2, free, rt.ref(() => partner, ($v2) => { partner = $v2; }), rt.ref(() => visited, ($v3) => { visited = $v3; }));
}
return rt.seq.map(partner, (($0) => [$0[0], $0[1]]));
}
export const ProofGrid_loop = rt.lazy(() => ((() => {
let fields = [...rt.iter(new rt.Range(0, 8, false))];
$L1: for (const row of rt.iter(new rt.Range(1, 8, false))) {

let columns = (((row % 2) === 1) ? [...rt.iter(rt.seq.reversed(new rt.Range(1, 8, false)))] : [...rt.iter(new rt.Range(1, 8, false))]);
(fields = rt.seq.concat(fields, rt.seq.map(columns, (($0) => ((row * 8) + $0)))));
}
(fields = rt.seq.concat(fields, rt.seq.map(rt.seq.reversed(new rt.Range(1, 8, false)), (($0$2) => ($0$2 * 8)))));
return fields;
}))());
export const ProofBoardScale = rt.struct("ProofBoardScale", 'plain', [{ n: "size" }]);
export function ProofBoardScale_cell(self) {
return (Math.min(self.size.width, self.size.height) / 8);
}
export function ProofBoardScale_origin(self) {
return rt.point(((self.size.width - (8 * ProofBoardScale_cell(self))) / 2), ((self.size.height - (8 * ProofBoardScale_cell(self))) / 2));
}
export function ProofBoardScale_rect(self, field) {
return rt.rect((ProofBoardScale_origin(self).x + ((field % 8) * ProofBoardScale_cell(self))), (ProofBoardScale_origin(self).y + (Math.trunc(field / 8) * ProofBoardScale_cell(self))), ProofBoardScale_cell(self), ProofBoardScale_cell(self));
}
export function ProofBoardScale_center(self, field) {
return rt.point(((r) => r.x + r.width / 2)(ProofBoardScale_rect(self, field)), ((r) => r.y + r.height / 2)(ProofBoardScale_rect(self, field)));
}
export function ProofBoardScale_field(self, point) {
let column = Math.trunc(rt.roundTo(((point.x - ProofBoardScale_origin(self).x) / ProofBoardScale_cell(self)), "down")); let row = Math.trunc(rt.roundTo(((point.y - ProofBoardScale_origin(self).y) / ProofBoardScale_cell(self)), "down"));
return ((rt.seq.contains(new rt.Range(0, 8, false), column) && rt.seq.contains(new rt.Range(0, 8, false), row)) ? ((row * 8) + column) : null);
}
export const ProofBoard = rt.struct("ProofBoard", 'view', [{ n: "label" }, { n: "holes", d: () => ProofGrid_corners() }, { n: "slabs", d: () => [] }, { n: "selected", d: () => null }, { n: "isColored", d: () => false }, { n: "showsLoop", d: () => false }, { n: "tap" }], { body: (self) => ProofBoard_body(self) });
export function ProofBoard_body(self) {
let $__builder0$2 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0 = rt.v.tapAt(SeqPlot(325, self.label, ((context, size) => {
let scale = ProofBoardScale(size);
$L1: for (const field of rt.iter(new rt.Range(0, 64, false))) {

let rect = rt.rects.inset(ProofBoardScale_rect(scale, field), 1, 1);
let path = rt.paths.rounded(rt.paths.empty(), rect, 4);
if (rt.seq.contains(self.holes, field)) {
rt.ctx.fill(context, path, rt.alpha(rt.color.tertiary, 0.25));
let post = rt.paths.ellipse(rt.paths.empty(), rt.rects.inset(rect, (rect.width * 0.24), (rect.width * 0.24)));
rt.ctx.fill(context, post, rt.color.secondary);
continue $L1;
}
rt.ctx.fill(context, path, rt.color.card);
if (self.isColored) {
rt.ctx.fill(context, path, (ProofGrid_isYellow(field) ? rt.color.brandYellow : rt.alpha(SeqColor_point(), 0.75)));
} else if (((rt.seq.isEmpty(self.slabs) === false) || (!self.showsLoop))) {
rt.ctx.stroke(context, path, rt.color.border, 1);
}
if (rt.eq(field, self.selected)) {
rt.ctx.fill(context, path, (self.isColored ? rt.alpha(rt.color.navy, 0.35) : SeqColor_marker()));
}
}
if (self.showsLoop) {
ProofBoard_drawLoop(self, context, scale);
}
$L2: for (const slab of rt.iter(self.slabs)) {

let rect$2 = rt.rects.inset(rt.rects.union(ProofBoardScale_rect(scale, rt.seq.at(slab, 0)), ProofBoardScale_rect(scale, rt.seq.at(slab, 1))), 4.5, 4.5);
let path$2 = rt.paths.rounded(rt.paths.empty(), rect$2, 7);
rt.ctx.fill(context, path$2, (self.isColored ? rt.alpha(rt.color.navy, 0.22) : rt.alpha(SeqColor_point(), 0.35)));
rt.ctx.stroke(context, path$2, (self.isColored ? rt.color.navy : SeqColor_point()), 2.5);
}
})), undefined, undefined, ((point) => {
{ let $c3, field$2; if (($c3 = ProofBoardScale_field(ProofBoardScale(geo.size), point), true) && $c3 != null && (field$2 = $c3, true)) {
self.tap(field$2);
} }
}));
return $__builder0;
})), undefined, 325);
return $__builder0$2;
}
export function ProofBoard_drawLoop(self, context, scale) {
let loop = ProofGrid_loop();
$L1: for (const index of rt.iter(rt.seq.indices(loop))) {

let a = rt.seq.at(loop, index); let b = rt.seq.at(loop, ((index + 1) % rt.seq.count(loop)));
if ((rt.seq.contains(self.holes, a) || rt.seq.contains(self.holes, b))) {
continue $L1;
}
Ctx_seqLine(context, ProofBoardScale_center(scale, a), ProofBoardScale_center(scale, b), rt.alpha(rt.color.navy, 0.6), 3);
}
}
export const ProofTilesVisual = rt.struct("ProofTilesVisual", 'view', [{ n: "slabs", w: 'State', d: () => [] }, { n: "tries", w: 'State', d: () => 0 }, { n: "selected", w: 'State', d: () => null }], { body: (self) => ProofTilesVisual_body(self) });
export function ProofTilesVisual_free(self) {
return rt.sets.subtracting(rt.sets.subtracting(rt.set(new rt.Range(0, 64, false)), ProofGrid_corners()), rt.seq.flatMap(self.slabs, (($0) => $0)));
}
export function ProofTilesVisual_isStuck(self) {
let open = ProofTilesVisual_free(self);
return (!rt.seq.some(open, ((field) => rt.seq.some(ProofGrid_neighbours(field), (($0) => rt.seq.contains(open, $0))))));
}
export function ProofTilesVisual_body(self) {
let left = rt.seq.count(ProofTilesVisual_free(self));
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = ProofBoard(rt.text(("" + ("Terrasse mit 8 mal 8 Feldern, zwei gegenüberliegende Ecken fehlen. Platten: ") + rt.int(rt.seq.count(self.slabs)) + (". Freie Felder: ") + rt.int(left) + "."), ("" + ("Terrace with 8 by 8 squares, two opposite corners are missing. Slabs: ") + rt.int(rt.seq.count(self.slabs)) + (". Free squares: ") + rt.int(left) + ".")), undefined, self.slabs, self.selected, undefined, undefined, ((self$) => ((field) => ProofTilesVisual_touch(self$, field)))(self));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Platten", "Slabs")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(rt.text(("" + rt.int(rt.seq.count(self.slabs)) + (" von 31")), ("" + rt.int(rt.seq.count(self.slabs)) + (" of 31")))), rt.appFont(17, "bold"))), rt.color.ink);
let $__builder2 = rt.v.spacer();
let $__builder3 = rt.v.color(rt.v.font(rt.v.text(rt.text("Felder frei", "Squares free")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder4 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.label(("" + rt.int(left))), rt.appFont(17, "bold"))), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3, $__builder4);
}));
let $__builder2$3 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3;
if (ProofTilesVisual_isStuck(self)) {
let $__builder1$3 = SeqButton(rt.text("Neuer Versuch", "New attempt"), "arrow.counterclockwise", undefined, (() => {
self.slabs = [];
self.selected = null;
}));
let $__builder2$2 = $__builder1$3;
$__builder0$3 = rt.v.either(0, $__builder2$2);
} else {
let $__builder3$2 = SeqButton(rt.text("Rest verlegen lassen", "Fill in the rest"), "square.grid.2x2.fill", undefined, (() => {
(self.slabs = rt.seq.concat(self.slabs, ProofGrid_fill(ProofTilesVisual_free(self))));
self.selected = null;
(self.tries = (self.tries + 1));
}));
let $__builder4$2 = null;
if ((!rt.seq.isEmpty(self.slabs))) {
let $__builder5 = SeqResetButton((() => {
self.slabs = [];
self.selected = null;
}));
let $__builder6 = $__builder5;
$__builder4$2 = rt.v.maybe($__builder6);
} else {
$__builder4$2 = rt.v.maybe(null);
}
let $__builder7 = rt.v.block($__builder3$2, $__builder4$2);
$__builder0$3 = rt.v.either(1, $__builder7);
}
return $__builder0$3;
}));
let $__builder3$3 = SeqStatus((ProofTilesVisual_isStuck(self) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ProofTilesVisual_status(self, left));
return rt.v.block($__builder0, $__builder1$2, $__builder2$3, $__builder3$3);
})), "light", rt.seq.count(self.slabs));
return $__builder0$4;
}
export function ProofTilesVisual_touch(self, field) {
if (!((!rt.seq.contains(ProofGrid_corners(), field)))) {
return;
}
{ let $c1, index; if (($c1 = rt.seq.firstIndexWhere(self.slabs, (($0) => rt.seq.contains($0, field))), true) && $c1 != null && (index = $c1, true)) {
(($t2) => (self.slabs = $t2[0], $t2[1]))(rt.seq.removeAt(self.slabs, index));
self.selected = null;
return;
} }
let $c3, first; if (!(($c3 = self.selected, true) && $c3 != null && (first = $c3, true) && rt.seq.contains(ProofGrid_neighbours(first), field))) {
self.selected = (rt.eq(self.selected, field) ? null : field);
return;
}
(self.slabs = rt.seq.append(self.slabs, [first, field]));
self.selected = null;
if (ProofTilesVisual_isStuck(self)) {
(self.tries = (self.tries + 1));
}
}
export function ProofTilesVisual_status(self, left) {
if (ProofTilesVisual_isStuck(self)) {
return ((self.tries < 3) ? rt.text(("" + rt.int(left) + (" Felder bleiben frei, und keine zwei davon liegen nebeneinander. Liegt es am Anfang, den du gewählt hast? Versuch es anders.")), ("" + rt.int(left) + (" squares stay free, and no two of them are neighbours. Was it the way you started? Try another way."))) : rt.text(("" + ("Versuch ") + rt.int(self.tries) + (", und wieder bleiben ") + rt.int(left) + (" Felder frei. Hast du damit gezeigt, dass es nicht geht?")), ("" + ("Attempt ") + rt.int(self.tries) + (", and again ") + rt.int(left) + (" squares stay free. Have you shown that it is impossible?"))));
}
if (!rt.eq(self.selected, null)) {
return rt.text("Tippe jetzt auf ein freies Feld daneben.", "Now tap a free square next to it.");
}
return (rt.seq.isEmpty(self.slabs) ? rt.text("Tippe zwei Nachbarfelder an, dann liegt eine Platte. Tippst du auf eine Platte, verschwindet sie.", "Tap two neighbouring squares to place a slab. Tap a slab to remove it.") : rt.text("Lege weiter, oder lass den Rest so gut wie möglich verlegen.", "Keep going, or have the rest filled in as well as possible."));
}
export const ProofColorVisual = rt.struct("ProofColorVisual", 'view', [{ n: "slabs", w: 'State', d: () => [] }, { n: "selected", w: 'State', d: () => null }], { body: (self) => ProofColorVisual_body(self) });
export function ProofColorVisual_free(self) {
return rt.sets.subtracting(rt.sets.subtracting(rt.set(new rt.Range(0, 64, false)), ProofGrid_corners()), rt.seq.flatMap(self.slabs, (($0) => $0)));
}
export function ProofColorVisual_isStuck(self) {
let open = ProofColorVisual_free(self);
return (!rt.seq.some(open, ((field) => rt.seq.some(ProofGrid_neighbours(field), (($0) => rt.seq.contains(open, $0))))));
}
export function ProofColorVisual_body(self) {
let yellow = rt.seq.count(rt.seq.filterSet(ProofColorVisual_free(self), ((field) => ProofGrid_isYellow(field)))); let blue = (rt.seq.count(ProofColorVisual_free(self)) - yellow);
let $__builder0$4 = rt.v.haptic(SeqCard((() => {
let $__builder0 = ProofBoard(rt.text(("" + ("Gefärbte Terrasse. Frei sind ") + rt.int(yellow) + (" gelbe und ") + rt.int(blue) + (" blaue Felder.")), ("" + ("Coloured terrace. ") + rt.int(yellow) + (" yellow and ") + rt.int(blue) + (" blue squares are free."))), undefined, self.slabs, self.selected, true, undefined, ((self$) => ((field$2) => ProofColorVisual_touch(self$, field$2)))(self));
let $__builder1$2 = rt.v.vstack(undefined, 7, (() => {
let $__builder0$2 = ProofColorVisual_bar(self, rt.text("gelb frei", "yellow free"), yellow, rt.color.brandYellow);
let $__builder1 = ProofColorVisual_bar(self, rt.text("blau frei", "blue free"), blue, rt.alpha(SeqColor_point(), 0.75));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton(rt.text("Rest verlegen lassen", "Fill in the rest"), "square.grid.2x2.fill", (!ProofColorVisual_isStuck(self)), (() => {
(self.slabs = rt.seq.concat(self.slabs, ProofGrid_fill(ProofColorVisual_free(self))));
self.selected = null;
}));
let $__builder1$3 = null;
if ((!rt.seq.isEmpty(self.slabs))) {
let $__builder2 = SeqResetButton((() => {
self.slabs = [];
self.selected = null;
}));
let $__builder3 = $__builder2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3);
}));
let $__builder3$2 = SeqStatus(((yellow === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((yellow === 0) ? rt.text("Kein gelbes Feld mehr, aber noch 2 blaue. Der Unterschied war am Anfang 2, und keine Platte kann ihn ändern.", "No yellow square left, but 2 blue ones. The difference was 2 at the start, and no slab can change it.") : (rt.seq.isEmpty(self.slabs) ? rt.text("Lege Platten und beobachte die beiden Balken. Was ändert sich, und was bleibt gleich?", "Place slabs and watch the two bars. What changes, and what stays the same?") : (ProofColorVisual_isStuck(self) ? rt.text(("" + ("Keine Platte passt mehr. Frei sind noch ") + rt.int(yellow) + (" gelbe und ") + rt.int(blue) + (" blaue Felder, der Unterschied ist immer noch ") + rt.int((blue - yellow)) + "."), ("" + ("No slab fits any more. ") + rt.int(yellow) + (" yellow and ") + rt.int(blue) + (" blue squares are free, the difference is still ") + rt.int((blue - yellow)) + ".")) : ((rt.seq.count(self.slabs) === 1) ? rt.text(("" + ("1 Platte: Ein gelbes und ein blaues Feld sind belegt. Der Unterschied ist immer noch ") + rt.int((blue - yellow)) + "."), ("" + ("1 slab: one yellow and one blue square are covered. The difference is still ") + rt.int((blue - yellow)) + ".")) : rt.text(("" + rt.int(rt.seq.count(self.slabs)) + (" Platten: ") + rt.int(rt.seq.count(self.slabs)) + (" gelbe und ") + rt.int(rt.seq.count(self.slabs)) + (" blaue Felder sind belegt. Der Unterschied ist immer noch ") + rt.int((blue - yellow)) + "."), ("" + rt.int(rt.seq.count(self.slabs)) + (" slabs: ") + rt.int(rt.seq.count(self.slabs)) + (" yellow and ") + rt.int(rt.seq.count(self.slabs)) + (" blue squares are covered. The difference is still ") + rt.int((blue - yellow)) + ".")))))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2);
})), "light", rt.seq.count(self.slabs));
return $__builder0$4;
}
export function ProofColorVisual_touch(self, field) {
if (!((!rt.seq.contains(ProofGrid_corners(), field)))) {
return;
}
{ let $c1, index; if (($c1 = rt.seq.firstIndexWhere(self.slabs, (($0) => rt.seq.contains($0, field))), true) && $c1 != null && (index = $c1, true)) {
(($t2) => (self.slabs = $t2[0], $t2[1]))(rt.seq.removeAt(self.slabs, index));
self.selected = null;
return;
} }
let $c3, first; if (!(($c3 = self.selected, true) && $c3 != null && (first = $c3, true) && rt.seq.contains(ProofGrid_neighbours(first), field))) {
self.selected = (rt.eq(self.selected, field) ? null : field);
return;
}
(self.slabs = rt.seq.append(self.slabs, [first, field]));
self.selected = null;
}
export function ProofColorVisual_bar(self, title, count, color) {
return rt.v.a11yChildren(rt.v.hstack(undefined, 10, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(14, "semibold")), rt.color.secondary), 74, undefined, rt.al.leading);
let $__builder1 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$2 = rt.v.frame(rt.v.fill(rt.v.rounded(6), color), Math.max(2, ((geo.size.width * count) / 32)));
return $__builder0$2;
})), undefined, 20);
let $__builder2 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.label(("" + rt.int(count))), rt.appFont(16, "bold"))), rt.color.ink), 28, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
}
export const ProofLoopVisual = rt.struct("ProofLoopVisual", 'view', [{ n: "holes", w: 'State', d: () => [0, 63] }, { n: "isLaid", w: 'State', d: () => false }], { body: (self) => ProofLoopVisual_body(self) });
export function ProofLoopVisual_pieces(self) {
let places = rt.seq.sorted(rt.seq.compactMap(self.holes, (($0) => rt.seq.firstIndex(ProofGrid_loop(), $0))));
if (!((rt.seq.count(places) === 2))) {
return [];
}
let inner = ((rt.seq.at(places, 1) - rt.seq.at(places, 0)) - 1);
return [inner, (62 - inner)];
}
export function ProofLoopVisual_slabs(self) {
if (!(self.isLaid && (rt.seq.count(ProofLoopVisual_pieces(self)) === 2) && ((rt.seq.at(ProofLoopVisual_pieces(self), 0) % 2) === 0))) {
return [];
}
let loop = ProofGrid_loop();
let places = rt.seq.sorted(rt.seq.compactMap(self.holes, (($0) => rt.seq.firstIndex(loop, $0))));
let result = [];
$L2: for (const $i1 of rt.iter([[(rt.seq.at(places, 0) + 1), rt.seq.at(ProofLoopVisual_pieces(self), 0)], [(rt.seq.at(places, 1) + 1), rt.seq.at(ProofLoopVisual_pieces(self), 1)]])) {
if (!(true)) continue; let start = $i1[0]; let length = $i1[1];
$L3: for (const step of rt.iter(rt.seq.stride(0, length, 2, false))) {

(result = rt.seq.append(result, [rt.seq.at(loop, ((start + step) % 64)), rt.seq.at(loop, (((start + step) + 1) % 64))]));
}
}
return result;
}
export function ProofLoopVisual_body(self) {
let isReady = (rt.seq.count(self.holes) === 2);
let fits = (isReady && !rt.eq(ProofGrid_isYellow(rt.seq.at(self.holes, 0)), ProofGrid_isYellow(rt.seq.at(self.holes, 1))));
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = rt.v.a11yAction(rt.v.a11yAdjust(rt.v.a11yHint(rt.v.a11yValue(rt.v.a11yLabel(rt.v.a11yChildren(ProofBoard(rt.text(("" + ("Gefärbte Terrasse mit einem Rundweg durch alle Felder und ") + rt.int(rt.seq.count(self.holes)) + (" Pfosten")), ("" + ("Coloured terrace with a loop through all squares and ") + rt.int(rt.seq.count(self.holes)) + (" posts"))), self.holes, ProofLoopVisual_slabs(self), undefined, true, (!self.isLaid), ((self$) => ((field) => ProofLoopVisual_touch(self$, field)))(self)), "ignore"), rt.text("Gefärbte Terrasse mit einem Rundweg durch alle Felder", "Coloured terrace with a loop through all squares")), ProofLoopVisual_spokenPosts(self)), rt.text("Nach oben oder unten wischen versetzt einen Pfosten am Rundweg entlang. Doppeltippen wechselt zum anderen Pfosten.", "Swipe up or down to move one post along the loop. Double-tap to switch to the other post.")), ((direction) => {
$W2: { const $s1 = direction;
if (rt.is($s1, "increment")) {
ProofLoopVisual_move(self, 1);
break $W2; }
if (rt.is($s1, "decrement")) {
ProofLoopVisual_move(self, (-1));
break $W2; }
{
break $W2;
break $W2; }
}
})), undefined, (() => (self.holes = rt.seq.reversed(self.holes))));
let $__builder1 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton((self.isLaid ? rt.text("Rundweg zeigen", "Show the loop") : rt.text("Am Weg entlang verlegen", "Lay along the path")), (self.isLaid ? "point.topleft.down.to.point.bottomright.curvepath" : "square.grid.2x2.fill"), fits, (() => (self.isLaid = !self.isLaid)));
return $__builder0$2;
}));
let $__builder2 = SeqStatus(((!isReady) ? SeqStatus_Mood.neutral : (fits ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), ProofLoopVisual_status(self, fits));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", self.holes);
return $__builder0$3;
}
export function ProofLoopVisual_spokenPosts(self) {
return rt.seq.joined(rt.seq.map(rt.seq.reversed(self.holes), ((field) => {
let row = (Math.trunc(field / 8) + 1); let column = ((field % 8) + 1);
return (ProofGrid_isYellow(field) ? rt.text(("" + ("Pfosten in Zeile ") + rt.int(row) + (", Spalte ") + rt.int(column) + (", gelb")), ("" + ("Post in row ") + rt.int(row) + (", column ") + rt.int(column) + (", yellow"))) : rt.text(("" + ("Pfosten in Zeile ") + rt.int(row) + (", Spalte ") + rt.int(column) + (", blau")), ("" + ("Post in row ") + rt.int(row) + (", column ") + rt.int(column) + (", blue"))));
})), ". ");
}
export function ProofLoopVisual_move(self, step) {
self.isLaid = false;
let loop = ProofGrid_loop();
let $c1, place; if (!((rt.seq.count(self.holes) === 2) && ($c1 = rt.seq.firstIndex(loop, rt.seq.at(self.holes, 1)), true) && $c1 != null && (place = $c1, true))) {
self.holes = ProofGrid_corners();
return;
}
$L2: do {

place = (((place + step) + 64) % 64);
} while ((rt.seq.at(loop, place) === rt.seq.at(self.holes, 0)));
self.holes = rt.setAt(self.holes, 1, rt.seq.at(loop, place));
}
export function ProofLoopVisual_touch(self, field) {
self.isLaid = false;
{ let $c1, index; if (($c1 = rt.seq.firstIndex(self.holes, field), true) && $c1 != null && (index = $c1, true)) {
(($t2) => (self.holes = $t2[0], $t2[1]))(rt.seq.removeAt(self.holes, index));
return;
} }
if ((rt.seq.count(self.holes) === 2)) {
(($t3) => (self.holes = $t3[0], $t3[1]))(rt.seq.removeFirst(self.holes));
}
(self.holes = rt.seq.append(self.holes, field));
}
export function ProofLoopVisual_status(self, fits) {
if (!((rt.seq.count(self.holes) === 2))) {
return rt.text("Tippe auf die Felder, auf denen die beiden Pfosten stehen sollen.", "Tap the squares where the two posts should stand.");
}
if (!(fits)) {
return (ProofGrid_isYellow(rt.seq.at(self.holes, 0)) ? rt.text("Beide Pfosten stehen auf Gelb. Übrig sind 30 gelbe und 32 blaue Felder, das geht nie auf. Versetze einen: Tippe auf ein blaues Feld.", "Both posts stand on yellow. That leaves 30 yellow and 32 blue squares, which never works out. Tap a blue square and one post moves there.") : rt.text("Beide Pfosten stehen auf Blau. Übrig sind 32 gelbe und 30 blaue Felder, das geht nie auf. Versetze einen: Tippe auf ein gelbes Feld.", "Both posts stand on blue. That leaves 32 yellow and 30 blue squares, which never works out. Tap a yellow square and one post moves there."));
}
if (self.isLaid) {
return rt.text("31 Platten, alles belegt. Versetze die Pfosten: Findest du zwei verschiedene Farben, bei denen es nicht klappt?", "31 slabs, everything is covered. Move the posts: can you find two different colours for which it fails?");
}
let small = Math.min(rt.seq.at(ProofLoopVisual_pieces(self), 0), rt.seq.at(ProofLoopVisual_pieces(self), 1)); let large = Math.max(rt.seq.at(ProofLoopVisual_pieces(self), 0), rt.seq.at(ProofLoopVisual_pieces(self), 1));
return ((small === 0) ? rt.text("Die Pfosten stehen auf dem Weg direkt nebeneinander. Übrig bleibt ein Stück mit 62 Feldern, und 62 ist gerade.", "The posts are next to each other on the path. One piece with 62 squares remains, and 62 is even.") : rt.text(("" + ("Der Rundweg zerfällt in Stücke mit ") + rt.int(small) + (" und ") + rt.int(large) + (" Feldern. Beide Zahlen sind gerade.")), ("" + ("The loop splits into pieces with ") + rt.int(small) + (" and ") + rt.int(large) + (" squares. Both numbers are even."))));
}
export const ProofHuntVisual = rt.struct("ProofHuntVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "n", w: 'State', d: () => 1.0 }], { body: (self) => ProofHuntVisual_body(self) });
export const ProofHuntVisual_Claim = rt.struct("ProofHuntVisual_Claim", 'plain', [{ n: "title" }, { n: "last" }, { n: "holds" }, { n: "line" }]);
export function ProofHuntVisual_factor(value) {
let d = 2;
$L1: while (((d * d) <= value)) {

if (((value % d) === 0)) {
return d;
}
(d = (d + 1));
}
return value;
}
export function ProofHuntVisual_claims(self) {
return [ProofHuntVisual_Claim(rt.text("\\(n^2+n+41\\) ist prim", "\\(n^2+n+41\\) is prime"), 45, (($0) => (ProofHuntVisual_factor(((($0 * $0) + $0) + 41)) === ((($0 * $0) + $0) + 41))), ((n) => {
let value = (((n * n) + n) + 41); let d = ProofHuntVisual_factor(value);
return ((d === value) ? rt.text(("" + rt.int(value) + (" ist prim")), ("" + rt.int(value) + (" is prime"))) : ("" + rt.int(value) + (" = ") + rt.int(d) + (" · ") + rt.int(Math.trunc(value / d))));
})), ProofHuntVisual_Claim("\\(2^n \\ge n^2\\)", 20, (($0$2) => ((1 << $0$2) >= ($0$2 * $0$2))), ((n$2) => ("" + rt.seqNumber((1 << n$2), 0) + (" ") + (((1 << n$2) >= (n$2 * n$2)) ? "≥" : "<") + (" ") + rt.int((n$2 * n$2))))), ProofHuntVisual_Claim(rt.text("\\(6\\) teilt \\(n^3-n\\)", "\\(6\\) divides \\(n^3-n\\)"), 45, (($0$3) => ((((($0$3 * $0$3) * $0$3) - $0$3) % 6) === 0)), ((n$3) => ("" + rt.seqNumber((((n$3 * n$3) * n$3) - n$3), 0) + (" = 6 · ") + rt.seqNumber(Math.trunc((((n$3 * n$3) * n$3) - n$3) / 6), 0))))];
}
export function ProofHuntVisual_body(self) {
let claim = rt.seq.at(ProofHuntVisual_claims(self), self.choice);
let current = Math.min(Math.trunc(self.n), claim.last);
let failures = rt.seq.filter(new rt.Range(1, current, true), (($0) => (!claim.holds($0))));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(ProofHuntVisual_claims(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), ({ get: (() => self.choice), set: (($0$3) => {
self.choice = $0$3;
self.n = 1;
}) }));
let $__builder1 = SeqPlot(((claim.last > 20) ? 172 : 76), rt.text(("" + ("Geprüft bis n = ") + rt.int(current) + (", ") + rt.int(rt.seq.count(failures)) + (" Gegenbeispiele")), ("" + ("Checked up to n = ") + rt.int(current) + (", ") + rt.int(rt.seq.count(failures)) + (" counterexamples"))), ((context, size) => {
let columns = ((claim.last > 20) ? 9 : 10);
let gap = 5; let inset = 10;
let width = (((size.width - (2 * inset)) - (gap * (columns - 1))) / columns);
let rows = Math.trunc(((claim.last + columns) - 1) / columns);
let height = (((size.height - (2 * inset)) - (gap * (rows - 1))) / rows);
$L2: for (const k of rt.iter(new rt.Range(1, claim.last, true))) {

let column = ((k - 1) % columns); let row = Math.trunc((k - 1) / columns);
let rect = rt.rect((inset + (column * (width + gap))), (inset + (row * (height + gap))), width, height);
let path = rt.paths.rounded(rt.paths.empty(), rect, 6);
let isChecked = (k <= current); let isRight = claim.holds(k);
rt.ctx.fill(context, path, ((!isChecked) ? rt.color.card : (isRight ? rt.alpha(SeqColor_good(), 0.28) : SeqColor_bad())));
if ((k === current)) {
rt.ctx.stroke(context, path, SeqColor_marker(), 3);
}
Ctx_seqLabel(context, ("" + rt.int(k)), rt.point(((r) => r.x + r.width / 2)(rect), ((r) => r.y + r.height / 2)(rect)), undefined, ((!isChecked) ? rt.color.tertiary : (isRight ? rt.color.ink : rt.color.white)), 12, isChecked);
}
}));
let $__builder2$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.label(("" + ("n = ") + rt.int(current))), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.spacer();
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(claim.line(current)), rt.appFont(21, "display")), (claim.holds(current) ? rt.color.ink : SeqColor_bad())), 1), 0.7);
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Geprüft bis", "Checked up to"), ("" + ("n = ") + rt.int(current)), rt.binding(self, "n"), new rt.Range(1, claim.last, true));
let $__builder4 = SeqStatus((rt.seq.isEmpty(failures) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad), ProofHuntVisual_status(self, current, failures, claim.last));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "warning", rt.seq.count(failures), ((old, new$) => (new$ > old)));
return $__builder0$3;
}
export function ProofHuntVisual_status(self, current, failures, last) {
{ let $c1, first; if (($c1 = rt.seq.first(failures), true) && $c1 != null && (first = $c1, true)) {
return ((self.choice === 0) ? rt.text(("" + ("Von 1 bis 39 stimmt alles, bei n = ") + rt.int(first) + (" ist Schluss: 1681 = 41 · 41. Die Behauptung ist falsch.")), ("" + ("From 1 to 39 everything is fine, at n = ") + rt.int(first) + (" it ends: 1681 = 41 · 41. The claim is false."))) : rt.text(("" + ("Bei n = ") + rt.int(first) + (" ist 8 kleiner als 9. Ein einziges n genügt, die Behauptung für alle n ist falsch.")), ("" + ("At n = ") + rt.int(first) + (", 8 is less than 9. One single n is enough, the claim for all n is false."))));
} }
if ((current === 1)) {
return rt.text("Schiebe n nach rechts. Stimmt die Behauptung für jedes n?", "Move n to the right. Does the claim hold for every n?");
}
return ((current === last) ? rt.text(("" + ("Kein Gegenbeispiel bis ") + rt.int(last) + (". Und bei ") + rt.int((last + 1)) + ("? Durch Ausprobieren erfährst du es nie für alle n.")), ("" + ("No counterexample up to ") + rt.int(last) + (". And at ") + rt.int((last + 1)) + ("? By trying alone you never know it for all n."))) : rt.text(("" + ("Bis n = ") + rt.int(current) + (" stimmt es immer. Würdest du jetzt schon darauf wetten?")), ("" + ("Up to n = ") + rt.int(current) + (" it always holds. Would you already bet on it?"))));
}
export const ProofDotsVisual = rt.struct("ProofDotsVisual", 'view', [{ n: "k", w: 'State', d: () => 3.0 }, { n: "l", w: 'State', d: () => 2.0 }, { n: "isJoined", w: 'State', d: () => false }], { body: (self) => ProofDotsVisual_body(self) });
export function ProofDotsVisual_body(self) {
let a = Math.trunc(self.k); let b = Math.trunc(self.l); let m = ((2 * a) + 1); let n = ((2 * b) + 1);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(120, rt.text(("" + ("Punktbilder von ") + rt.int(m) + (" und ") + rt.int(n) + (" in zwei Reihen, ") + (self.isJoined ? "zusammengeschoben" : "getrennt")), ("" + ("Dot pictures of ") + rt.int(m) + (" and ") + rt.int(n) + (" in two rows, ") + (self.isJoined ? "joined" : "apart"))), ((context, size) => {
let columns = ((a + b) + (self.isJoined ? 1 : 3));
let step = Math.min(30, ((size.width - 28) / 15));
let left = ((size.width - ((columns - 1) * step)) / 2);
let rows = [(((size.height / 2) - 6) - (step / 2)), (((size.height / 2) - 6) + (step / 2))];
function dot(column, row, color) {
Ctx_seqDot(context, rt.point((left + (column * step)), rt.seq.at(rows, row)), color, (step * 0.36));
}
$L1: for (const column$2 of rt.iter(new rt.Range(0, a, false))) {

dot(column$2, 0, SeqColor_point());
dot(column$2, 1, SeqColor_point());
}
let single = (self.isJoined ? SeqColor_good() : SeqColor_bad());
dot(a, 0, single);
let second = (a + (self.isJoined ? 0 : 2));
dot(second, 1, single);
$L2: for (const column$3 of rt.iter(new rt.Range(0, b, false))) {

dot(((second + 1) + column$3), 0, SeqColor_point());
dot(((second + 1) + column$3), 1, SeqColor_point());
}
let y = (size.height - 14);
if (self.isJoined) {
Ctx_seqLabel(context, ("" + rt.int(m) + (" + ") + rt.int(n) + (" = ") + rt.int((m + n))), rt.point((size.width / 2), y), undefined, rt.color.ink, 14, true);
} else {
Ctx_seqLabel(context, ("" + ("m = ") + rt.int(m)), rt.point(Math.max(34, (left + ((a * step) / 2))), y), undefined, rt.color.ink, 14, true);
Ctx_seqLabel(context, ("" + ("n = ") + rt.int(n)), rt.point(Math.min((size.width - 34), (left + ((second + (b / 2)) * step))), y), undefined, rt.color.ink, 14, true);
}
}));
let $__builder1 = SeqSlider(rt.text("Paare in m", "Pairs in m"), ("" + ("k = ") + rt.int(a)), rt.binding(self, "k"), new rt.Range(0, 6, true));
let $__builder2 = SeqSlider(rt.text("Paare in n", "Pairs in n"), ("" + ("l = ") + rt.int(b)), rt.binding(self, "l"), new rt.Range(0, 6, true));
let $__builder3 = SeqButton((self.isJoined ? rt.text("Wieder trennen", "Separate again") : rt.text("Zusammenschieben", "Push together")), (self.isJoined ? "arrow.left.and.right" : "arrow.right.and.line.vertical.and.arrow.left"), undefined, (() => (self.isJoined = !self.isJoined)));
let $__builder4 = SeqStatus((self.isJoined ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (self.isJoined ? rt.text(("" + rt.int(a) + (" Paare, ") + rt.int(b) + (" Paare und das neue Paar aus den beiden Einzelnen: ") + rt.int((m + n)) + (" = 2 · ") + rt.int(((a + b) + 1)) + (". Ändere k und l. Klappt es immer?")), ("" + rt.int(a) + (" pairs, ") + rt.int(b) + (" pairs and the new pair made of the two singles: ") + rt.int((m + n)) + (" = 2 · ") + rt.int(((a + b) + 1)) + (". Change k and l. Does it always work?"))) : rt.text("Bei jeder ungeraden Zahl bleibt ein Punkt ohne Partner. Was passiert mit den beiden, wenn du die Bilder zusammenschiebst?", "In every odd number one dot has no partner. What happens to the two when you push the pictures together?")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "light", self.isJoined);
return $__builder0$2;
}
export const ProofSquareVisual = rt.struct("ProofSquareVisual", 'view', [{ n: "n", w: 'State', d: () => 4.0 }], { body: (self) => ProofSquareVisual_body(self) });
export function ProofSquareVisual_body(self) {
let count = Math.trunc(self.n); let total = (count * count); let half = Math.trunc(total / 2);
let isOdd = ((count % 2) === 1);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(230, rt.text(("" + ("Quadrat aus ") + rt.int(count) + (" mal ") + rt.int(count) + (" Punkten")), ("" + ("Square of ") + rt.int(count) + (" by ") + rt.int(count) + (" dots"))), ((context, size) => {
let step = Math.min(32, ((size.height - 24) / count));
let left = ((size.width / 2) - (((count - 1) * step) / 2)); let top = ((size.height / 2) - (((count - 1) * step) / 2));
$L1: for (const index of rt.iter(new rt.Range(0, total, false))) {

let point = rt.point((left + ((index % count) * step)), (top + (Math.trunc(index / count) * step)));
let isMiddle = (isOdd && (index === half));
let color = (isMiddle ? SeqColor_bad() : ((index < half) ? SeqColor_point() : SeqColor_good()));
Ctx_seqDot(context, point, color, (step * 0.33), isMiddle);
}
}));
let $__builder1$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("n ist ") + (isOdd ? "ungerade" : "gerade")), ("" + ("n is ") + (isOdd ? "odd" : "even")))), rt.appFont(15, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((("" + rt.int(total) + (" = 2 · ") + rt.int(half)) + (isOdd ? " + 1" : ""))), rt.appFont(22, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Seitenlänge n", "Side length n"), ("" + ("n = ") + rt.int(count)), rt.binding(self, "n"), new rt.Range(1, 9, true));
let $__builder3 = SeqStatus((isOdd ? SeqStatus_Mood.bad : SeqStatus_Mood.good), (isOdd ? rt.text("Zwei gleich große Hälften, und in der Mitte bleibt ein Punkt übrig. Also ist auch n² ungerade.", "Two halves of equal size, and one dot in the middle is left over. So n² is odd as well.") : rt.text("Das Quadrat zerfällt in zwei gleiche Hälften, nichts bleibt übrig. Also ist auch n² gerade.", "The square splits into two equal halves, nothing is left over. So n² is even as well.")));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "selection", self.n);
return $__builder0$3;
}
export const ProofCasesVisual = rt.struct("ProofCasesVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "column", w: 'State', d: () => 0 }, { n: "seen", w: 'State', d: () => rt.set([0]) }], { body: (self) => ProofCasesVisual_body(self) });
export const ProofCasesVisual_moduli = rt.lazy(() => [2, 3, 4, 5]);
export function ProofCasesVisual_body(self) {
let m = rt.seq.at(ProofCasesVisual_moduli(), self.choice);
let rests = rt.seq.sorted([...rt.iter(rt.set(rt.seq.map(self.seen, (($0) => (($0 * $0) % m)))))]);
let isDone = (rt.seq.count(self.seen) === m);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Teilen durch", "Divide by")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips(rt.seq.map(ProofCasesVisual_moduli(), ((value) => rt.int(value))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.column = 0;
self.seen = rt.set([0]);
}) }));
let $__builder2 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$2 = rt.v.tapAt(SeqPlot(220, rt.text(("" + ("Tabelle der Quadratzahlen, in Spalten nach dem Rest von n beim Teilen durch ") + rt.int(m)), ("" + ("Table of squares, in columns by the remainder of n when divided by ") + rt.int(m))), ((context, size) => {
let width = ((size.width - 12) / m); let height = 36;
$L1: for (const r of rt.iter(new rt.Range(0, m, false))) {

let x = (6 + (r * width));
let isActive = (r === self.column); let isSeen = rt.seq.contains(self.seen, r);
let frame = rt.rect((x + 2), 6, (width - 4), (size.height - 12));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), frame, 10), (isSeen ? rt.alpha(SeqColor_good(), (isActive ? 0.3 : 0.14)) : rt.color.card));
if (isActive) {
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), frame, 10), SeqColor_marker(), 3);
}
Ctx_seqLabel(context, ((((m < 5) ? "n = " : "") + ("" + rt.int(m) + "k")) + ((r === 0) ? "" : ("" + ("+") + rt.int(r)))), rt.point((x + (width / 2)), 22), undefined, (isSeen ? rt.color.ink : rt.color.secondary), 13, true);
$L2: for (const k of rt.iter(new rt.Range(0, 4, false))) {

let n = ((m * k) + r);
Ctx_seqLabel(context, ("" + rt.int(n) + ("² = ") + rt.int((n * n))), rt.point((x + (width / 2)), (50 + (k * height))), undefined, (isSeen ? rt.color.ink : rt.color.tertiary), ((m < 5) ? 12 : 11));
if (isSeen) {
Ctx_seqLabel(context, rt.text(("" + ("Rest ") + rt.int(((n * n) % m))), ("" + ("rem. ") + rt.int(((n * n) % m)))), rt.point((x + (width / 2)), (64 + (k * height))), undefined, SeqColor_good(), 11, true);
}
}
Ctx_seqLabel(context, "…", rt.point((x + (width / 2)), (size.height - 18)), undefined, rt.color.secondary, 14, true);
}
})), undefined, undefined, ((point) => {
let index = Math.trunc(((point.x - 6) / ((geo.size.width - 12) / m)));
ProofCasesVisual_show(self, Math.min((m - 1), Math.max(0, index)));
}));
return $__builder0$2;
})), undefined, 220);
let $__builder3 = SeqButton((isDone ? rt.text("Alle Fälle geprüft", "All cases checked") : rt.text("Nächster Fall", "Next case")), (isDone ? "checkmark" : "arrow.right"), (!isDone), (() => ProofCasesVisual_show(self, (rt.seq.firstWhere(new rt.Range(0, m, false), (($0$3) => (!rt.seq.contains(self.seen, $0$3)))) ?? 0))));
let $__builder4 = SeqStatus((isDone ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((ProofCasesVisual_caseText(self, m, self.column) + " ") + (isDone ? rt.text(("" + ("Jede ganze Zahl steht in einer der ") + rt.int(m) + (" Spalten. Eine Quadratzahl lässt also nur die Reste ") + rt.seq.joined(rt.seq.map(rests, ((value$2) => rt.int(value$2))), ", ") + "."), ("" + ("Every integer is in one of the ") + rt.int(m) + (" columns. So a square only leaves the remainders ") + rt.seq.joined(rt.seq.map(rests, ((value$3) => rt.int(value$3))), ", ") + ".")) : rt.text("Das gilt für die ganze Spalte.", "This holds for the whole column."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", isDone, ((_u, now) => now));
return $__builder0$3;
}
export function ProofCasesVisual_show(self, r) {
self.column = r;
(($t1) => (self.seen = $t1[0], $t1[1]))(rt.sets.insert(self.seen, r));
}
export function ProofCasesVisual_caseText(self, m, r) {
let q = Math.trunc((r * r) / m); let s = ((r * r) % m);
if ((r === 0)) {
return ("" + "(" + rt.int(m) + ("k)² = ") + rt.int(m) + (" · ") + rt.int(m) + ("k²."));
}
let inner = (("" + rt.int(m) + ("k² + ") + rt.int((2 * r)) + "k") + ((q > 0) ? ("" + (" + ") + rt.int(q)) : ""));
return (("" + "(" + rt.int(m) + ("k + ") + rt.int(r) + (")² = ") + rt.int(m) + (" · (") + inner + (")")) + ((s > 0) ? ("" + (" + ") + rt.int(s) + ".") : "."));
}
export const ProofEuclidVisual = rt.struct("ProofEuclidVisual", 'view', [{ n: "count", w: 'State', d: () => 2.0 }], { body: (self) => ProofEuclidVisual_body(self) });
export const ProofEuclidVisual_primes = rt.lazy(() => [2, 3, 5, 7, 11, 13]);
export function ProofEuclidVisual_body(self) {
let list = [...rt.iter(rt.seq.prefix(ProofEuclidVisual_primes(), Math.trunc(self.count)))];
let number = (rt.seq.reduce(list, 1, ((lhs, rhs) => (lhs * rhs))) + 1);
let divisor = (rt.seq.firstWhere(new rt.Range(2, number, true), (($0) => ((number % $0) === 0))) ?? number);
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0$4 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(0, 8, (() => {
let $__builder0 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text((("N = " + rt.seq.joined(rt.seq.map(list, ((value) => rt.int(value))), " · ")) + " + 1")), rt.appFont(15, "semibold")), rt.color.secondary), 1), 0.7);
let $__builder1 = rt.v.color(rt.v.font(rt.v.text(("N = " + ProofEuclidVisual_plain(self, number))), rt.appFont(26, "display")), rt.color.ink);
let $__builder2$2 = rt.v.each(list, (($k1) => $k1), ((p) => {
let $__builder0$3 = rt.v.a11yChildren(rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = rt.v.background(rt.v.frame(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(p))), rt.appFont(15, "bold")), rt.color.white), 34, 26), rt.v.fill(rt.v.rounded(7), SeqColor_point()));
let $__builder1$2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.label(("" + ProofEuclidVisual_plain(self, number) + (" = ") + rt.int(p) + (" · ") + ProofEuclidVisual_plain(self, Math.trunc(number / p)))), rt.appFont(15, "medium"))), rt.color.ink);
let $__builder2 = rt.v.color(rt.v.font(rt.v.label("+ 1"), rt.appFont(15, "bold")), SeqColor_bad());
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
})), "combine");
return $__builder0$3;
}));
return rt.v.block($__builder0, $__builder1, $__builder2$2);
})), 12), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder1$3 = SeqSlider(rt.text("Primzahlen auf der Liste", "Primes on the list"), ("" + rt.int(rt.seq.count(list))), rt.binding(self, "count"), new rt.Range(1, 6, true));
let $__builder2$3 = SeqStatus(SeqStatus_Mood.good, ((divisor === number) ? rt.text(("" + ("Beim Teilen durch jede Zahl der Liste bleibt Rest 1. Hier ist ") + ProofEuclidVisual_plain(self, number) + (" selbst eine Primzahl, und sie fehlt auf der Liste.")), ("" + ("Dividing by any number on the list leaves remainder 1. Here ") + ProofEuclidVisual_plain(self, number) + (" is itself prime, and it is missing from the list."))) : rt.text(("" + ("Achtung, ") + ProofEuclidVisual_plain(self, number) + (" = ") + rt.int(divisor) + (" · ") + rt.int(Math.trunc(number / divisor)) + (" ist keine Primzahl. Aber auch die Primteiler ") + rt.int(divisor) + (" und ") + rt.int(Math.trunc(number / divisor)) + (" fehlen auf der Liste.")), ("" + ("Careful, ") + ProofEuclidVisual_plain(self, number) + (" = ") + rt.int(divisor) + (" · ") + rt.int(Math.trunc(number / divisor)) + (" is not prime. But its prime factors ") + rt.int(divisor) + (" and ") + rt.int(Math.trunc(number / divisor)) + (" are missing from the list too.")))));
return rt.v.block($__builder0$4, $__builder1$3, $__builder2$3);
})), "selection", self.count);
return $__builder0$5;
}
export function ProofEuclidVisual_plain(self, value) {
return rt.seqNumber(value, 0);
}
export const ProofStartVisual = rt.struct("ProofStartVisual", 'view', [{ n: "claim", w: 'State', d: () => 0 }, { n: "method", w: 'State', d: () => 0 }], { body: (self) => ProofStartVisual_body(self) });
export const ProofStartVisual_Start = rt.struct("ProofStartVisual_Start", 'plain', [{ n: "have" }, { n: "want" }, { n: "mood" }, { n: "text" }]);
export function ProofStartVisual_titles(self) {
return [rt.text("\\(n^2\\) gerade \\(\\Rightarrow n\\) gerade", "\\(n^2\\) even \\(\\Rightarrow n\\) even"), rt.text("\\(n\\) ungerade \\(\\Rightarrow n^2+1\\) gerade", "\\(n\\) odd \\(\\Rightarrow n^2+1\\) even"), rt.text("\\(\\sqrt{2}\\) ist irrational", "\\(\\sqrt{2}\\) is irrational")];
}
export function ProofStartVisual_starts(self) {
let nothing = rt.text("nichts zum Rechnen", "nothing to work with"); let clash = rt.text("etwas Unmögliches", "something impossible");
return [[ProofStartVisual_Start("\\(n^2 = 2m\\)", "\\(n = 2 \\cdot \\text{(…)}\\)", SeqStatus_Mood.bad, rt.text("Sackgasse: Du müsstest die Wurzel aus 2m ziehen, und über die weißt du nichts.", "Dead end: you would have to take the square root of 2m, and you know nothing about it.")), ProofStartVisual_Start("\\(n = 2k+1\\)", "\\(n^2 = 2 \\cdot \\text{(…)} + 1\\)", SeqStatus_Mood.good, rt.text("Quadrieren, 2 ausklammern, fertig. Das ist der kürzeste Weg.", "Square it, factor out 2, done. This is the shortest way.")), ProofStartVisual_Start("\\(n^2 = 2m\\), \\(n = 2k+1\\)", clash, SeqStatus_Mood.neutral, rt.text("Das klappt auch. Du rechnest dabei aber genau die Kontraposition aus und schleppst eine Annahme mehr mit.", "This works too. But you carry out exactly the contrapositive and drag along one extra assumption."))], [ProofStartVisual_Start("\\(n = 2k+1\\)", "\\(n^2+1 = 2 \\cdot \\text{(…)}\\)", SeqStatus_Mood.good, rt.text("Die Voraussetzung lässt sich sofort einsetzen: n² + 1 = 4k² + 4k + 2. Direkt ist hier am besten.", "You can plug in the assumption right away: n² + 1 = 4k² + 4k + 2. Direct is best here.")), ProofStartVisual_Start("\\(n^2+1 = 2m+1\\)", "\\(n = 2 \\cdot \\text{(…)}\\)", SeqStatus_Mood.bad, rt.text("Umständlich: Es bleibt n² = 2m, und du brauchst erst den Satz „n² gerade, also n gerade“.", "Cumbersome: you get n² = 2m and first need the theorem “n² even, so n even”.")), ProofStartVisual_Start("\\(n = 2k+1\\), \\(n^2+1 = 2m+1\\)", clash, SeqStatus_Mood.neutral, rt.text("Geht, aber die zweite Annahme brauchst du beim Rechnen nie. Dann ist es ein direkter Beweis in Verkleidung.", "It works, but you never use the second assumption in the calculation. Then it is a direct proof in disguise."))], [ProofStartVisual_Start(nothing, rt.text("\\(\\sqrt{2} \\ne \\frac{p}{q}\\) für alle Brüche", "\\(\\sqrt{2} \\ne \\frac{p}{q}\\) for all fractions"), SeqStatus_Mood.bad, rt.text("Du müsstest unendlich viele Brüche ausschließen und hast keine Gleichung, mit der du anfangen kannst.", "You would have to rule out infinitely many fractions and have no equation to start with.")), ProofStartVisual_Start(nothing, nothing, SeqStatus_Mood.bad, rt.text("Der Satz hat kein „wenn, dann“. Es gibt also nichts, was man umdrehen könnte.", "The theorem has no “if, then”. So there is nothing to turn around.")), ProofStartVisual_Start("\\(\\sqrt{2} = \\frac{p}{q}\\), \\(p^2 = 2q^2\\)", clash, SeqStatus_Mood.good, rt.text("Die Annahme schenkt dir einen konkreten Bruch, mit dem du rechnen kannst. Bei „geht nicht“ ist das der richtige Griff.", "The assumption hands you a concrete fraction to work with. For “impossible” this is the right move."))]];
}
export function ProofStartVisual_body(self) {
let start = rt.seq.at(rt.seq.at(ProofStartVisual_starts(self), self.claim), self.method);
let $__builder0$3 = SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Behauptung", "Claim")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips(ProofStartVisual_titles(self), rt.binding(self, "claim"));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Methode", "Method")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder3 = SeqChips([rt.text("direkt", "direct"), rt.text("Kontraposition", "contrapositive"), rt.text("Widerspruch", "contradiction")], rt.binding(self, "method"));
let $__builder4 = rt.v.a11yChildren(rt.v.vstack(undefined, 8, (() => {
let $__builder0$2 = ProofStartVisual_box(self, rt.text("Das hast du", "What you have"), start.have, SeqColor_point());
let $__builder1$2 = rt.v.color(rt.v.font(rt.v.icon("arrow.down"), rt.systemFont(15, "bold")), rt.color.secondary);
let $__builder2$2 = ProofStartVisual_box(self, rt.text("Da willst du hin", "Where you want to go"), start.want, SeqColor_good());
return rt.v.block($__builder0$2, $__builder1$2, $__builder2$2);
})), "combine");
let $__builder5 = SeqStatus(start.mood, start.text);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$3;
}
export function ProofStartVisual_box(self, title, content, color) {
return rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(0, 4, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(title), rt.appFont(13, "semibold")), color);
let $__builder1 = rt.v.color(rt.v.math(content, 17), rt.color.ink);
return rt.v.block($__builder0, $__builder1);
})), 12), undefined, undefined, Infinity, 66, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(14), rt.alpha(color, 0.1)));
}
