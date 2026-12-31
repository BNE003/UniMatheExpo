// Erzeugt mit `npm run port-visuals` aus LessonNumericalEigenVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function Ctx_nevArrow(self, a, b, color, width = 3, head = 11) {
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
export function Ctx_nevGraph(self, web, shares, size, color) {
let points = rt.seq.map(web.places, (($0) => rt.point((size.width * $0.x), (size.height * $0.y))));
let radii = rt.seq.map(shares, (($0$2) => (13 + (34 * Math.sqrt(Math.max(0, $0$2))))));
if (!((rt.seq.count(points) === rt.seq.count(radii)))) {
return;
}
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(web.links))) {
if (!(true)) continue; let from = $i1[0]; let targets = $i1[1];
$L3: for (const to of rt.iter(targets)) {
 if (!((rt.seq.contains(rt.seq.indices(points), to) && rt.seq.contains(rt.seq.indices(points), from)))) continue;
let a = rt.seq.at(points, from); let b = rt.seq.at(points, to);
let dx = (b.x - a.x); let dy = (b.y - a.y);
let length = Math.max(1, Math.sqrt(((dx * dx) + (dy * dy))));
let ux = (dx / length); let uy = (dy / length);
let side = (rt.seq.contains(rt.seq.at(web.links, to), from) ? 6 : 0);
let start = rt.point(((a.x + (ux * (rt.seq.at(radii, from) + 3))) - (uy * side)), ((a.y + (uy * (rt.seq.at(radii, from) + 3))) + (ux * side)));
let end = rt.point(((b.x - (ux * (rt.seq.at(radii, to) + 4))) - (uy * side)), ((b.y - (uy * (rt.seq.at(radii, to) + 4))) + (ux * side)));
Ctx_nevArrow(self, start, end, rt.alpha(rt.color.secondary, 0.65), 2, 9);
}
}
$L4: for (const index of rt.iter(rt.seq.indices(points))) {

let p = rt.seq.at(points, index); let r = rt.seq.at(radii, index);
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((p.x - r), (p.y - r), (2 * r), (2 * r)));
rt.ctx.fill(self, circle, color(index));
Ctx_seqLabel(self, ("" + rt.int((index + 1))), p, undefined, rt.color.white, 16, true);
}
}
export const NevWeb = rt.struct("NevWeb", 'plain', [{ n: "places" }, { n: "links" }]);
export const NevWeb_four = rt.lazy(() => NevWeb([rt.point(0.17, 0.5), rt.point(0.5, 0.2), rt.point(0.83, 0.5), rt.point(0.5, 0.8)], [[1], [2], [0, 1, 3], [1, 2]]));
export const NevWeb_six = rt.lazy(() => NevWeb([rt.point(0.12, 0.42), rt.point(0.34, 0.18), rt.point(0.56, 0.42), rt.point(0.34, 0.8), rt.point(0.66, 0.79), rt.point(0.87, 0.42)], [[1], [2], [0, 1, 3], [1, 2, 4], [5], [4]]));
export function NevWeb_click(self, x, d) {
let count = rt.seq.count(self.links);
let next = rt.seq.repeat(((1 - d) / count), rt.seq.count(self.links));
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(self.links))) {
if (!(true)) continue; let from = $i1[0]; let targets = $i1[1]; if (!((!rt.seq.isEmpty(targets)))) continue;
$L3: for (const to of rt.iter(targets)) {

(next = rt.setAt(next, to, (rt.seq.at(next, to) + ((d * rt.seq.at(x, from)) / rt.seq.count(targets)))));
}
}
return next;
}
export function NevWeb_shares(self, steps, d) {
let x = rt.seq.repeat((1 / rt.seq.count(self.links)), rt.seq.count(self.links));
$L2: for (const $i1 of rt.iter(new rt.Range(0, Math.max(0, steps), false))) {

x = NevWeb_click(self, x, d);
}
return x;
}
export function NevWeb_settled(self, d) {
let x = NevWeb_shares(self, 0, d);
$L1: for (const step of rt.iter(new rt.Range(1, 400, true))) {

let next = NevWeb_click(self, x, d);
if (rt.seq.every(rt.seq.zip(x, next), (($0, $1) => (Math.abs(($0 - $1)) < 1e-6)))) {
return step;
}
x = next;
}
return null;
}
export const NevShareBars = rt.struct("NevShareBars", 'view', [{ n: "shares" }, { n: "color" }], { body: (self) => NevShareBars_body(self) });
export function NevShareBars_body(self) {
let $__builder0$6 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$5 = rt.v.each(rt.seq.indices(self.shares), (($k1) => $k1), ((index) => {
let $__builder0$4 = rt.v.a11yChildren(rt.v.hstack(undefined, 8, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Seite ") + rt.int((index + 1))), ("" + ("Page ") + rt.int((index + 1))))), rt.appFont(13, "semibold")), rt.color.secondary), 52, undefined, rt.al.leading);
let $__builder1$2 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$3 = rt.v.zstack(rt.al.leading, (() => {
let $__builder0$2 = rt.v.fill(rt.v.rounded(5), rt.alpha(rt.color.tertiary, 0.18));
let $__builder1 = rt.v.frame(rt.v.fill(rt.v.rounded(5), self.color(index)), Math.max(3, (geo.size.width * Math.min(1, Math.max(0, (rt.seq.at(self.shares, index) / 0.6))))));
return rt.v.block($__builder0$2, $__builder1);
}));
return $__builder0$3;
})), undefined, 16);
let $__builder2 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((rt.seqNumber((rt.seq.at(self.shares, index) * 100), 1, true) + " %")), rt.appFont(13, "bold"))), rt.color.ink), 58, undefined, rt.al.trailing);
return rt.v.block($__builder0, $__builder1$2, $__builder2);
})), "combine");
return $__builder0$4;
}));
return $__builder0$5;
}));
return $__builder0$6;
}
export const NevNetVisual = rt.struct("NevNetVisual", 'view', [{ n: "guess", w: 'State', d: () => null }, { n: "clicks", w: 'State', d: () => 0 }], { body: (self) => NevNetVisual_body(self) });
export const NevNetVisual_maxClicks = rt.lazy(() => 15);
export function NevNetVisual_body(self) {
let web = NevWeb_four();
let now = Math.min(Math.max(self.clicks, 0), NevNetVisual_maxClicks());
let shares = NevWeb_shares(web, now, 1);
let picked = self.guess;
let leader = (rt.seq.maxBy(rt.seq.indices(shares), (($0, $1) => (rt.seq.at(shares, $0) < rt.seq.at(shares, $1)))) ?? 0);
let done = (now >= 10);
let paint = (($0$2) => ((done && ($0$2 === leader)) ? SeqColor_good() : SeqColor_point()));
let $__builder0$6 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(220, rt.text("Vier Seiten mit Links: 1 zu 2, 2 zu 3, 3 zu 1, 2 und 4, 4 zu 2 und 3", "Four pages with links: 1 to 2, 2 to 3, 3 to 1, 2 and 4, 4 to 2 and 3"), ((context, size) => Ctx_nevGraph(context, web, shares, size, paint)));
let $__builder1$2 = rt.v.hstack(undefined, 8, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Dein Tipp", "Your guess")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((index) => {
let $__builder0$4 = rt.v.a11yTraits(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => {
self.guess = index;
self.clicks = 0;
}))), (() => {
let $__builder0$3 = rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.label(("" + rt.int((index + 1)))), rt.appFont(16, "bold")), (rt.eq(picked, index) ? rt.color.navy : rt.color.ink)), undefined, undefined, Infinity, 44), rt.v.fill(rt.v.rounded(12), (rt.eq(picked, index) ? rt.color.brandYellow : rt.color.background)));
return $__builder0$3;
})), rt.text(("" + ("Tipp: Seite ") + rt.int((index + 1))), ("" + ("Guess: page ") + rt.int((index + 1))))), (rt.eq(picked, index) ? "selected" : []));
return $__builder0$4;
}));
return rt.v.block($__builder0$2, $__builder1);
}));
let $__builder2 = NevShareBars(shares, paint);
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqButton(rt.text("Alle klicken einmal", "Everyone clicks once"), "cursorarrow.click.2", (!rt.eq(picked, null) && (now < NevNetVisual_maxClicks())), (() => self.clicks = Math.min((self.clicks + 1), NevNetVisual_maxClicks())));
let $__builder1$3 = null;
if ((now > 0)) {
let $__builder2$2 = SeqResetButton((() => self.clicks = 0));
let $__builder3 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$5, $__builder1$3);
}));
let $__builder4 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), NevNetVisual_status(self, picked, now, leader));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3$2, $__builder4);
})), "light", self.clicks);
return $__builder0$6;
}
export function NevNetVisual_status(self, guess, clicks, leader) {
let $c1, guess$2; if (!(($c1 = guess, true) && $c1 != null && (guess$2 = $c1, true))) {
return rt.text("Wo sind am Ende die meisten Leute? Tippe zuerst auf eine Seite.", "Where will most people end up? Tap a page first.");
}
if ((clicks === 0)) {
return rt.text("Noch sind überall gleich viele, je 25 %. Lass alle klicken.", "Everywhere is still equally busy, 25 % each. Let everyone click.");
}
if ((clicks < 4)) {
return rt.text(("" + ("Klick ") + rt.int(clicks) + (": Vorn liegt Seite ") + rt.int((leader + 1)) + (". Das kann sich noch ändern.")), ("" + ("Click ") + rt.int(clicks) + (": page ") + rt.int((leader + 1)) + (" is ahead. That may still change.")));
}
if ((clicks < 10)) {
return rt.text(("" + ("Klick ") + rt.int(clicks) + (": Vorn liegt Seite ") + rt.int((leader + 1)) + (". Die Sprünge werden kleiner.")), ("" + ("Click ") + rt.int(clicks) + (": page ") + rt.int((leader + 1)) + (" is ahead. The jumps are getting smaller.")));
}
let verdict = ((guess$2 === leader) ? rt.text(" Dein Tipp stimmt.", " Your guess was right.") : rt.text(("" + (" Dein Tipp war Seite ") + rt.int((guess$2 + 1)) + "."), ("" + (" Your guess was page ") + rt.int((guess$2 + 1)) + ".")));
return (rt.text("Es hat sich beruhigt: Etwa 40 % sind auf Seite 3, 33 % auf Seite 2.", "It has settled: about 40 % are on page 3, 33 % on page 2.") + verdict);
}
export const NevWilkinsonVisual = rt.struct("NevWilkinsonVisual", 'view', [{ n: "level", w: 'State', d: () => 0.0 }], { body: (self) => NevWilkinsonVisual_body(self) });
export const NevWilkinsonVisual_roots = rt.lazy(() => [rt.seq.map(new rt.Range(1, 20, true), (($0) => [$0, 0])), [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 0], [12, 0], [12.999, 0], [14.001, 0], [14.998, 0], [16.002, 0], [16.998, 0], [18.001, 0], [19, 0], [20, 0]], [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 0], [12.002, 0], [12.994, 0], [14.013, 0], [14.979, 0], [16.024, 0], [16.981, 0], [18.01, 0], [18.997, 0], [20, 0]], [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10.001, 0], [10.995, 0], [12.02, 0], [12.942, 0], [14.152, 0], [14.787, 0], [16.264, 0], [16.774, 0], [18.093, 0], [18.968, 0], [20.004, 0]], [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [8.999, 0], [10.008, 0], [10.957, 0], [12.383, 0.109], [14.374, 0.773], [16.572, 0.883], [18.67, 0.351], [20.039, 0]], [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8.001, 0], [8.992, 0], [10.093, 0], [10.678, 0], [12.144, 0.905], [14.219, 1.579], [16.646, 1.748], [18.988, 1.081], [20.24, 0]], [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8.006, 0], [8.929, 0], [10.122, 0.601], [11.821, 1.599], [14.011, 2.449], [16.725, 2.732], [19.46, 1.874], [20.789, 0]]]);
export const NevWilkinsonVisual_names = rt.lazy(() => ["0", "10⁻¹²", "10⁻¹¹", "10⁻¹⁰", "10⁻⁹", "10⁻⁸", "10⁻⁷"]);
export function NevWilkinsonVisual_body(self) {
let index = Math.min(Math.max(Math.trunc(self.level), 0), (rt.seq.count(NevWilkinsonVisual_roots()) - 1));
let roots = rt.seq.at(NevWilkinsonVisual_roots(), index);
let complex = (2 * rt.seq.count(rt.seq.filter(roots, (($0) => ($0[1] > 0)))));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(210, rt.text(("" + ("Nullstellen in der komplexen Ebene, ") + rt.int(complex) + (" davon nicht reell")), ("" + ("Zeros in the complex plane, ") + rt.int(complex) + (" of them not real"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 21.8, true), new rt.Range((-3.4), 3.4, true), size, 30);
Ctx_seqAxes(context, scale, [1, 5, 10, 15, 20], [(-2), 0, 2], 0);
Ctx_seqLine(context, SeqScale_point(scale, 0, 0), SeqScale_point(scale, 21.8, 0), rt.color.tertiary, 1.2);
$L1: for (const n of rt.iter(new rt.Range(1, 20, true))) {

let p = SeqScale_point(scale, n, 0);
rt.ctx.stroke(context, rt.paths.ellipse(rt.paths.empty(), rt.rect((p.x - 5), (p.y - 5), 10, 10)), rt.color.tertiary, 1.5);
}
$L3: for (const $i2 of rt.iter(roots)) {
if (!(true)) continue; let re = $i2[0]; let im = $i2[1];
let off = ((im > 0) || (Math.abs((re - rt.round(re))) > 0.05));
let color = (off ? SeqColor_bad() : SeqColor_point());
Ctx_seqDot(context, SeqScale_point(scale, re, im), color, 3.8);
if ((im > 0)) {
Ctx_seqDot(context, SeqScale_point(scale, re, (-im)), color, 3.8);
}
}
Ctx_seqLabel(context, rt.text("Realteil", "Real part"), rt.point((size.width - 12), SeqScale_y_2(scale, (-3.05))), rt.unit.trailing);
Ctx_seqLabel(context, rt.text("Imaginärteil", "Imaginary part"), rt.point((scale.left + 4), 14), rt.unit.leading);
}));
let $__builder1 = SeqSlider(rt.text("Änderung an der Zahl 210", "Change to the number 210"), rt.seq.at(NevWilkinsonVisual_names(), index), rt.binding(self, "level"), new rt.Range(0, (rt.seq.count(NevWilkinsonVisual_roots()) - 1), true));
let $__builder2 = SeqStatus(((complex > 0) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), NevWilkinsonVisual_status(self, index, complex));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", self.level);
return $__builder0$2;
}
export function NevWilkinsonVisual_status(self, index, complex) {
$W2: { const $s1 = index;
if (rt.eq(0, $s1)) {
return rt.text("Ungestört sitzen alle 20 Nullstellen genau auf den Ringen. Mach die Änderung größer.", "Undisturbed, all 20 zeros sit exactly on the rings. Make the change bigger.");
break $W2; }
if (rt.eq(1, $s1) || rt.eq(2, $s1)) {
return rt.text("Mit bloßem Auge siehst du noch nichts. Geh weiter.", "Nothing is visible to the naked eye yet. Go on.");
break $W2; }
if (rt.eq(3, $s1)) {
return rt.text("Einige Nullstellen rutschen schon: Aus 16 wird 16,26. Reell sind noch alle.", "Some zeros are already slipping: 16 becomes 16.26. All are still real.");
break $W2; }
if (rt.eq(4, $s1)) {
return rt.text("Jetzt haben 8 Nullstellen einen Imaginärteil. Geändert wurde nur die neunte Stelle hinter dem Komma.", "Now 8 zeros have an imaginary part. Only the ninth decimal place was changed.");
break $W2; }
{
return rt.text(("" + rt.int(complex) + (" Nullstellen sind nicht mehr reell, und einige liegen weit daneben. Die kleinen bis 7 bewegen sich kaum.")), ("" + rt.int(complex) + (" zeros are no longer real, and some are far off. The small ones up to 7 hardly move.")));
break $W2; }
}
}
export const NevDiscsVisual = rt.struct("NevDiscsVisual", 'view', [{ n: "t", w: 'State', d: () => 0.0 }], { body: (self) => NevDiscsVisual_body(self) });
export function NevDiscsVisual_eigenvalues(t) {
let s = (t * t);
let c1 = (35 + s); let c0 = (24 + (15 * s));
let big = 8.3;
$L2: for (const $i1 of rt.iter(new rt.Range(0, 30, false))) {

let p = (((((big - 12) * big) + c1) * big) - c0);
let slope = ((((3 * big) - 24) * big) + c1);
if ((Math.abs(slope) < 1e-9)) {
break $L2;
}
(big = (big - (p / slope)));
}
let half = ((12 - big) / 2);
let product = (c0 / big);
let d = ((half * half) - product);
let root = Math.sqrt(Math.abs(d));
return (($t3) => [$t3[0], $t3[1], $t3[2]])(((d >= 0) ? [big, [(half - root), (half + root)], 0] : [big, [half, half], root]));
}
export function NevDiscsVisual_body(self) {
let now = Math.min(Math.max(self.t, 0), 1);
let discs = [[8, now], [3, (2 * now)], [1, (2 * now)]];
let values = NevDiscsVisual_eigenvalues(now);
let apart = (now < 0.499);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(200, rt.text(("" + ("Drei Kreise um 8, 3 und 1 mit den Eigenwerten bei t gleich ") + rt.seqNumber(now)), ("" + ("Three discs around 8, 3 and 1 with the eigenvalues at t equal to ") + rt.seqNumber(now))), ((context, size) => {
let unit = ((size.width - 24) / 11);
let origin = rt.point((12 + (1.4 * unit)), ((size.height / 2) - 4));
let place = (($0, $1) => rt.point((origin.x + (unit * $0)), (origin.y - (unit * $1))));
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(discs))) {
if (!(true)) continue; let index = $i1[0]; let disc = $i1[1];
let c = place(disc[0], 0); let r = (unit * disc[1]);
let color = (((index === 0) || apart) ? SeqColor_good() : SeqColor_bad());
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((c.x - r), (c.y - r), (2 * r), (2 * r)));
rt.ctx.fill(context, circle, rt.alpha(color, 0.16));
rt.ctx.stroke(context, circle, color, 2);
}
Ctx_seqLine(context, rt.point(6, origin.y), rt.point((size.width - 6), origin.y), rt.color.tertiary, 1.2);
Ctx_seqLine(context, rt.point(origin.x, 8), rt.point(origin.x, (size.height - 24)), rt.color.tertiary, 1.2);
$L3: for (const n of rt.iter([(-1), 0, 1, 3, 5, 8])) {

Ctx_seqLabel(context, ("" + rt.int(n)).replaceAll("-", "−"), rt.point(place(n, 0).x, (size.height - 11)));
}
$L4: for (const center of rt.iter([8.0, 3.0, 1.0])) {

let p = place(center, 0);
Ctx_seqLine(context, rt.point(p.x, (p.y - 5)), rt.point(p.x, (p.y + 5)), rt.color.secondary, 2);
}
Ctx_seqDot(context, place(values[0], 0), SeqColor_point(), 5);
Ctx_seqDot(context, place(values[1][0], values[2]), SeqColor_point(), 5);
Ctx_seqDot(context, place(values[1][1], (-values[2])), SeqColor_point(), 5);
}));
let $__builder1 = SeqSlider(rt.text("Aufdrehen", "Turn up"), ("t = " + rt.seqNumber(now, 2, true)), rt.binding(self, "t"), new rt.Range(0, 1, true), 0.05);
let $__builder2 = SeqStatus((apart ? SeqStatus_Mood.good : SeqStatus_Mood.bad), NevDiscsVisual_status(self, now, values[2]));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", apart);
return $__builder0$2;
}
export function NevDiscsVisual_status(self, t, imaginary) {
if ((t < 0.001)) {
return rt.text("Die Kreise sind nur Punkte, und auf jedem sitzt ein Eigenwert (blau). Dreh t auf.", "The discs are mere points, and an eigenvalue (blue) sits on each. Turn t up.");
}
if ((t < 0.499)) {
return rt.text("Drei getrennte Kreise. In jedem liegt genau ein Eigenwert, denn keiner kommt durch die Lücken.", "Three separate discs. Each contains exactly one eigenvalue, because none can cross the gaps.");
}
if ((t < 0.501)) {
return rt.text("Genau hier berühren sich zwei Kreise. Ab jetzt ist für sie nur noch die Summe sicher: zwei Eigenwerte.", "Right here two discs touch. From now on only the total is certain for them: two eigenvalues.");
}
if ((imaginary < 1e-9)) {
return rt.text("Die beiden linken Kreise hängen zusammen. In ihnen liegen zusammen zwei Eigenwerte, noch sind beide reell.", "The two left discs are joined. Together they contain two eigenvalues, both still real.");
}
return rt.text("Die beiden linken Eigenwerte sind jetzt ein komplexes Paar. Der Kreis um 8 ist weiter allein und enthält genau einen.", "The two left eigenvalues are now a complex pair. The disc around 8 is still alone and contains exactly one.");
}
export const NevTurnVisual = rt.struct("NevTurnVisual", 'view', [{ n: "angle", w: 'State', d: () => 90.0 }, { n: "steps", w: 'State', d: () => 0 }], { body: (self) => NevTurnVisual_body(self) });
export const NevTurnVisual_maxSteps = rt.lazy(() => 8);
export function NevTurnVisual_start(degrees) {
if ((Math.abs((degrees - 27)) < 0.5)) {
return [(2 / Math.sqrt(5.0)), (1 / Math.sqrt(5.0))];
}
if ((Math.abs((degrees - 117)) < 0.5)) {
return [((-1) / Math.sqrt(5.0)), (2 / Math.sqrt(5.0))];
}
return [Math.cos(((degrees * Math.PI) / 180)), Math.sin(((degrees * Math.PI) / 180))];
}
export function NevTurnVisual_path(degrees, steps) {
let list = [NevTurnVisual_start(degrees)];
$L2: for (const $i1 of rt.iter(new rt.Range(0, Math.max(0, steps), false))) {

let $c3, v; if (!(($c3 = rt.seq.last(list), true) && $c3 != null && (v = $c3, true))) {
break $L2;
}
let w = [((6 * v[0]) + (2 * v[1])), ((2 * v[0]) + (3 * v[1]))];
let length = Math.sqrt(((w[0] * w[0]) + (w[1] * w[1])));
if (!((length > 1e-12))) {
break $L2;
}
(list = rt.seq.append(list, [(w[0] / length), (w[1] / length)]));
}
return list;
}
export function NevTurnVisual_gap(v) {
let along = Math.abs(((2 * v[0]) + v[1])); let across = Math.abs((v[0] - (2 * v[1])));
return ((Math.atan2(across, along) * 180) / Math.PI);
}
export function NevTurnVisual_body(self) {
let done = Math.min(Math.max(self.steps, 0), NevTurnVisual_maxSteps());
let list = NevTurnVisual_path(self.angle, done);
let last = rt.seq.at(list, (rt.seq.count(list) - 1));
let off = NevTurnVisual_gap(last);
let stuck = (Math.abs((self.angle - 117)) < 0.5);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(250, rt.text(("" + ("Pfeil nach ") + rt.int(done) + (" Schritten, ") + rt.seqNumber(off, 1) + (" Grad neben der grünen Geraden")), ("" + ("Arrow after ") + rt.int(done) + (" steps, ") + rt.seqNumber(off, 1) + (" degrees off the green line"))), ((context, size) => {
let origin = rt.point((size.width / 2), (size.height / 2));
let unit = 100;
let place = (($0) => rt.point((origin.x + (unit * $0[0])), (origin.y - (unit * $0[1]))));
Ctx_seqLine(context, rt.point(0, origin.y), rt.point(size.width, origin.y), rt.alpha(rt.color.tertiary, 0.7), 1.2);
Ctx_seqLine(context, rt.point(origin.x, 0), rt.point(origin.x, size.height), rt.alpha(rt.color.tertiary, 0.7), 1.2);
Ctx_seqLine(context, place([(-1.5), (-0.75)]), place([1.5, 0.75]), SeqColor_good(), 3);
Ctx_seqLabel(context, "(2, 1)", place([1.4, 0.94]), undefined, SeqColor_good(), 13, true);
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(list))) {
if (!(true)) continue; let index = $i1[0]; let v = $i1[1]; if (!(((index > 0) && (index < (rt.seq.count(list) - 1))))) continue;
Ctx_nevArrow(context, origin, place(v), rt.alpha(SeqColor_point(), 0.3), 2.5);
}
if ((done > 0)) {
Ctx_nevArrow(context, origin, place(last), SeqColor_point(), 5, 15);
}
let first = place(rt.seq.at(list, 0));
Ctx_nevArrow(context, origin, first, rt.alpha(rt.color.navy, 0.75), 5.5, 15);
Ctx_nevArrow(context, origin, rt.point((first.x - (2 * rt.seq.at(list, 0)[0])), (first.y + (2 * rt.seq.at(list, 0)[1]))), SeqColor_marker(), 3, 11);
Ctx_seqLabel(context, "Start", place([(1.17 * rt.seq.at(list, 0)[0]), (1.12 * rt.seq.at(list, 0)[1])]), undefined, rt.color.ink, 12, true);
}));
let $__builder1 = SeqSlider(rt.text("Startrichtung", "Starting direction"), ("" + rt.int(Math.trunc(self.angle)) + ("°")), ({ get: (() => self.angle), set: (($0$2) => {
self.angle = $0$2;
self.steps = 0;
}) }), new rt.Range(0, 177, true), 3);
let $__builder2$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$2 = SeqButton(rt.text("Mal A", "Times A"), "arrow.triangle.2.circlepath", (done < NevTurnVisual_maxSteps()), (() => self.steps = Math.min((self.steps + 1), NevTurnVisual_maxSteps())));
let $__builder1$2 = null;
if ((done > 0)) {
let $__builder2 = SeqResetButton((() => self.steps = 0));
let $__builder3 = $__builder2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3$2 = SeqStatus(((done === 0) ? SeqStatus_Mood.neutral : (stuck ? SeqStatus_Mood.bad : ((off < 1) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral))), NevTurnVisual_status(self, done, off, stuck));
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3$2);
})), "light", self.steps);
return $__builder0$3;
}
export function NevTurnVisual_status(self, done, off, stuck) {
if ((done === 0)) {
return rt.text(("" + ("Der Start liegt ") + rt.seqNumber(off, 0) + ("° neben der grünen Geraden. Multipliziere ein paar Mal.")), ("" + ("The start is ") + rt.seqNumber(off, 0) + ("° off the green line. Multiply a few times.")));
}
if (stuck) {
return ((done < 3) ? rt.text("Der Pfeil hat sich nicht bewegt. Bleibt das so?", "The arrow has not moved. Will it stay that way?") : rt.text("Gefunden: Von hier kommt er nie zur grünen Geraden. Das ist die Richtung (−1, 2), der andere Eigenvektor.", "Found: from here it never reaches the green line. This is the direction (−1, 2), the other eigenvector."));
}
if ((off < 0.005)) {
return rt.text("Du bist praktisch auf der Eigenrichtung. A streckt nur noch.", "You are practically on the eigendirection. A only stretches.");
}
if ((off < 1)) {
return rt.text(("" + ("Nach ") + rt.int(done) + (" Schritten fehlen nur noch ") + rt.seqNumber(off, 2) + ("°. Probiere einen anderen Start.")), ("" + ("After ") + rt.int(done) + (" steps only ") + rt.seqNumber(off, 2) + ("° are missing. Try another start.")));
}
return rt.text(("" + ("Schritt ") + rt.int(done) + (": noch ") + rt.seqNumber(off, 1) + ("° bis zur grünen Geraden.")), ("" + ("Step ") + rt.int(done) + (": ") + rt.seqNumber(off, 1) + ("° left to the green line.")));
}
export const NevSpeedVisual = rt.struct("NevSpeedVisual", 'view', [{ n: "tenths", w: 'State', d: () => 95.0 }], { body: (self) => NevSpeedVisual_body(self) });
export function NevSpeedVisual_steps(q) {
if (!((q > 0) && (q < 1))) {
return 0;
}
return Math.trunc(rt.roundTo(((Math.log(1e-6) / Math.log(q)) - 1e-9), "up"));
}
export function NevSpeedVisual_body(self) {
let second = (self.tenths / 10);
let q = (second / 10);
let needed = NevSpeedVisual_steps(q);
let ok = (needed <= 50);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(210, rt.text(("" + ("Störteil über den Schritten, Faktor ") + rt.seqNumber(q) + (", nötig sind ") + rt.int(needed) + (" Schritte")), ("" + ("Disturbance over the steps, factor ") + rt.seqNumber(q) + (", ") + rt.int(needed) + (" steps needed"))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 100, true), new rt.Range((-7), 0.4, true), size, 42);
$L2: for (const $i1 of rt.iter([[0.0, "1"], [(-2.0), "10⁻²"], [(-4.0), "10⁻⁴"], [(-6.0), "10⁻⁶"]])) {
if (!(true)) continue; let value = $i1[0]; let name = $i1[1];
let y = SeqScale_y_2(scale, value);
Ctx_seqLine(context, rt.point(scale.left, y), rt.point((size.width - 8), y), ((value === (-6)) ? SeqColor_good() : rt.alpha(rt.color.tertiary, 0.3)), ((value === (-6)) ? 2.5 : 1), (value === (-6)));
Ctx_seqLabel(context, name, rt.point((scale.left - 6), y), rt.unit.trailing, ((value === (-6)) ? SeqColor_good() : rt.color.secondary), undefined, (value === (-6)));
}
$L3: for (const n of rt.iter([0, 25, 50, 75, 100])) {

Ctx_seqLabel(context, ("" + rt.int(n)), rt.point(SeqScale_x_2(scale, n), (size.height - 9)));
}
Ctx_seqLine(context, SeqScale_point(scale, 50, 0.4), SeqScale_point(scale, 50, (-7)), rt.alpha(rt.color.secondary, 0.6), 1.5, true);
let rate = Math.log10(q);
$L4: for (const k of rt.iter(new rt.Range(0, 100, true))) {

let height = (rate * k);
if ((height < (-7))) {
break $L4;
}
Ctx_seqDot(context, SeqScale_point(scale, k, height), ((height <= ((-6) + 1e-9)) ? SeqColor_good() : SeqColor_point()), 2.6);
}
}));
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.text("Waagerecht: Schritte. Senkrecht: was vom Störteil übrig ist.", "Horizontal: steps. Vertical: what is left of the disturbance.")), rt.appFont(13)), rt.color.secondary), false, true);
let $__builder2 = SeqSlider(rt.text("Zweitgrößter Betrag", "Second largest modulus"), ("λ₂ = " + rt.seqNumber(second, 1, true)), rt.binding(self, "tenths"), new rt.Range(10, 99, true));
let $__builder3 = SeqStatus((ok ? SeqStatus_Mood.good : SeqStatus_Mood.bad), NevSpeedVisual_status(self, q, needed, (self.tenths === 75)));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", ok);
return $__builder0$2;
}
export function NevSpeedVisual_status(self, q, needed, atLimit) {
let count = rt.text(("" + ("q = ") + rt.seqNumber(q) + (": Es braucht ") + rt.int(needed) + (" Schritte.")), ("" + ("q = ") + rt.seqNumber(q) + (": it takes ") + rt.int(needed) + (" steps.")));
if (atLimit) {
return (count + rt.text(" Das ist die Grenze, bei λ₂ = 7,6 sind es schon 51.", " This is the limit, at λ₂ = 7.6 it is already 51."));
}
if ((needed > 100)) {
return (count + rt.text(" Das passt nicht einmal ins Bild.", " That does not even fit in the picture."));
}
return ((needed > 50) ? (count + rt.text(" Mehr als 50. Schiebe λ₂ weiter weg von 10.", " More than 50. Move λ₂ further away from 10.")) : (count + rt.text(" Geht es auch noch mit einem größeren λ₂?", " Does it still work with a larger λ₂?")));
}
export const NevTrapVisual = rt.struct("NevTrapVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "clicks", w: 'State', d: () => 0.0 }], { body: (self) => NevTrapVisual_body(self) });
export const NevTrapVisual_dampings = rt.lazy(() => [1.0, 0.95, 0.85, 0.5, 0]);
export function NevTrapVisual_body(self) {
let d = rt.seq.at(NevTrapVisual_dampings(), Math.min(Math.max(self.choice, 0), (rt.seq.count(NevTrapVisual_dampings()) - 1)));
let count = Math.min(Math.max(Math.trunc(self.clicks), 0), 100);
let web = NevWeb_six();
let shares = NevWeb_shares(web, count, d);
let settled = NevWeb_settled(web, d);
let paint = (($0) => (($0 >= 4) ? SeqColor_bad() : SeqColor_point()));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["d = 1", rt.text("0,95", "0.95"), rt.text("0,85", "0.85"), rt.text("0,5", "0.5"), "0"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(210, rt.text("Sechs Seiten, 5 und 6 verlinken nur aufeinander", "Six pages, 5 and 6 link only to each other"), ((context, size) => Ctx_nevGraph(context, web, shares, size, paint)));
let $__builder2 = NevShareBars(shares, paint);
let $__builder3 = SeqSlider(rt.text("Klicks", "Clicks"), ("" + rt.int(count)), rt.binding(self, "clicks"), new rt.Range(0, 100, true));
let $__builder4 = SeqStatus((((d === 1) && (count >= 20)) ? SeqStatus_Mood.bad : (((d === 0.85) && (count >= 65)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), NevTrapVisual_status(self, d, count, (rt.seq.at(shares, 4) + rt.seq.at(shares, 5)), settled));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.clicks);
return $__builder0$2;
}
export function NevTrapVisual_status(self, d, count, trapped, settled) {
let share = rt.seqNumber((trapped * 100), 0);
if ((count === 0)) {
return rt.text("Alle Seiten sind gleich voll. Schiebe die Klicks nach rechts.", "All pages are equally busy. Move the clicks to the right.");
}
let $c1, settled$2; if (!(($c1 = settled, true) && $c1 != null && (settled$2 = $c1, true))) {
return ((count < 20) ? rt.text(("" + ("In der Falle sind schon ") + share + (" %. Schiebe weiter.")), ("" + ("The trap already holds ") + share + (" %. Keep going."))) : rt.text(("" + ("Rund ") + share + (" % sitzen auf 5 und 6. Schiebe um einen Klick: Die beiden tauschen für immer.")), ("" + ("About ") + share + (" % sit on 5 and 6. Move by one click: the two swap forever."))));
}
if ((d === 0)) {
return rt.text("Nur noch Zufall: Nach einem Klick hat jede Seite gleich viel, egal wer wohin verlinkt.", "Pure chance: after one click every page has the same, no matter who links where.");
}
let calm = ((count >= settled$2) ? rt.text(("" + ("Zur Ruhe gekommen, das war nach ") + rt.int(settled$2) + (" Klicks so weit.")), ("" + ("It has settled, that took ") + rt.int(settled$2) + (" clicks."))) : rt.text(("" + ("Zur Ruhe kommt es nach ") + rt.int(settled$2) + (" Klicks.")), ("" + ("It settles after ") + rt.int(settled$2) + (" clicks."))));
if ((d === 0.5)) {
return (calm + rt.text(" Sehr schnell, aber die Unterschiede sind klein.", " Very fast, but the differences are small."));
}
if ((d === 0.95)) {
return (calm + rt.text(("" + (" Die Falle hält noch ") + share + (" %.")), ("" + (" The trap still holds ") + share + (" %."))));
}
return (calm + rt.text(("" + (" Die Links zählen, und die Seiten 1 bis 4 behalten zusammen ") + rt.seqNumber(((1 - trapped) * 100), 0) + (" %.")), ("" + (" The links count, and pages 1 to 4 together keep ") + rt.seqNumber(((1 - trapped) * 100), 0) + (" %."))));
}
export const NevHillVisual = rt.struct("NevHillVisual", 'view', [{ n: "angle", w: 'State', d: () => (-20.0) }], { body: (self) => NevHillVisual_body(self) });
export const NevHillVisual_top = rt.lazy(() => ((Math.atan2(1.0, 2.0) * 180) / Math.PI));
export function NevHillVisual_quotient(degrees) {
let s = Math.sin((((degrees - NevHillVisual_top()) * Math.PI) / 180));
return (7 - ((5 * s) * s));
}
export function NevHillVisual_body(self) {
let now = self.angle;
let value = NevHillVisual_quotient(now);
let raw = Math.abs((now - NevHillVisual_top()));
let off = Math.min(raw, (180 - raw));
let error = (7 - value);
let ok = (error <= 0.1);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(210, rt.text(("" + ("Rayleigh-Quotient über dem Winkel, bei ") + rt.int(Math.trunc(now)) + (" Grad ist er ") + rt.seqNumber(value)), ("" + ("Rayleigh quotient over the angle, at ") + rt.int(Math.trunc(now)) + (" degrees it is ") + rt.seqNumber(value))), ((context, size) => {
let scale = SeqScale(new rt.Range((-90), 90, true), new rt.Range(1.6, 7.6, true), size);
Ctx_seqAxes(context, scale, [(-90), (-45), 0, 45, 90], [2, 3, 4, 5, 6, 7], 0);
let band = rt.rect(scale.left, SeqScale_y_2(scale, 7), ((size.width - scale.left) - 8), (SeqScale_y_2(scale, 6.9) - SeqScale_y_2(scale, 7)));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), band), rt.alpha(SeqColor_good(), 0.45));
let curve = rt.paths.empty();
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.stride((-90.0), 90.0, 2, true), (($0) => SeqScale_point(scale, $0, NevHillVisual_quotient($0))))));
rt.ctx.stroke(context, curve, SeqColor_point(), rt.strokeStyle(3, "round", "round"));
Ctx_seqLine(context, SeqScale_point(scale, NevHillVisual_top(), 7), SeqScale_point(scale, NevHillVisual_top(), 1.6), SeqColor_good(), 1.5, true);
Ctx_seqLabel(context, "(2, 1)", rt.point((SeqScale_x_2(scale, NevHillVisual_top()) + 6), SeqScale_y_2(scale, 1.95)), rt.unit.leading, SeqColor_good(), 12, true);
let p = SeqScale_point(scale, now, value);
Ctx_seqLine(context, rt.point(p.x, SeqScale_y_2(scale, 1.6)), p, rt.alpha(rt.color.secondary, 0.6), 1.5);
Ctx_seqDot(context, p, rt.color.navy, 8);
Ctx_seqDot(context, p, SeqColor_marker(), 6);
}));
let $__builder1$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text((rt.text("Fehler ", "Error ") + rt.seqNumber(error, 3))), rt.appFont(15, "semibold")), (ok ? rt.color.success : rt.color.secondary));
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(("r(x) = " + rt.seqNumber(value, 3, true))), rt.appFont(22, "display")), rt.color.ink);
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Richtung von x", "Direction of x"), ("" + rt.int(Math.trunc(now)) + ("°")).replaceAll("-", "−"), rt.binding(self, "angle"), new rt.Range((-90), 90, true));
let $__builder3 = SeqStatus((ok ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), NevHillVisual_status(self, off, error));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "selection", ok);
return $__builder0$3;
}
export function NevHillVisual_status(self, off, error) {
let degrees = rt.seqNumber(off, 1);
if ((off < 1)) {
return rt.text("Fast genau auf dem Eigenvektor. Dreh jetzt langsam weg: Der Wert ändert sich kaum.", "Almost exactly on the eigenvector. Now turn away slowly: the value hardly changes.");
}
if ((error <= 0.1)) {
return rt.text(("" + degrees + ("° daneben, und die Schätzung ist trotzdem auf 0,1 genau.")), ("" + degrees + ("° off, and the estimate is still accurate to 0.1.")));
}
if ((off < 12)) {
return rt.text(("" + degrees + ("° daneben: Jetzt ist der Fehler größer als 0,1. Du bist knapp aus dem grünen Streifen.")), ("" + degrees + ("° off: now the error is larger than 0.1. You are just outside the green strip.")));
}
if ((off > 88)) {
return rt.text("Ganz unten: Hier liegt der andere Eigenvektor, und r(x) ist sein Eigenwert 2.", "At the very bottom: here lies the other eigenvector, and r(x) is its eigenvalue 2.");
}
return rt.text(("" + degrees + ("° neben dem Eigenvektor (2, 1). Geh auf den Gipfel zu.")), ("" + degrees + ("° off the eigenvector (2, 1). Move towards the summit.")));
}
export const NevShiftVisual = rt.struct("NevShiftVisual", 'view', [{ n: "task", w: 'State', d: () => 0 }, { n: "tenths", w: 'State', d: () => 32.0 }], { body: (self) => NevShiftVisual_body(self) });
export const NevShiftVisual_values = rt.lazy(() => [20, 50, 60, 100]);
export function NevShiftVisual_tasks(self) {
return [rt.text("Hol den Eigenwert 5 nach vorn, mit q höchstens 0,2.", "Bring the eigenvalue 5 to the front, with q at most 0.2."), rt.text("Hol den Eigenwert 10 nach vorn, mit q höchstens 0,2.", "Bring the eigenvalue 10 to the front, with q at most 0.2."), rt.text("Finde ein μ, bei dem gar nichts konvergiert.", "Find a μ for which nothing converges at all.")];
}
export function NevShiftVisual_body(self) {
let all = NevShiftVisual_tasks(self);
let index = Math.min(Math.max(self.task, 0), (rt.seq.count(all) - 1));
let mu = Math.trunc(rt.round(self.tenths));
let order = rt.seq.sortedBy(rt.seq.map(NevShiftVisual_values(), (($0) => [$0, Math.abs(($0 - mu))])), (($0$2, $1) => rt.lt([$0$2[1], $0$2[0]], [$1[1], $1[0]])));
let near = rt.seq.at(order, 0); let next = rt.seq.at(order, 1);
let exact = (near[1] === 0);
let tie = (near[1] === next[1]);
let q = (near[1] / Math.max(next[1], 1));
let solved = ((index === 2) ? tie : ((((!exact) && (!tie)) && (near[0] === ((index === 0) ? 50 : 100))) && (q <= (0.2 + 1e-9))));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.vstack(0, 4, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Auftrag ") + rt.int((index + 1)) + (" von ") + rt.int(rt.seq.count(all))), ("" + ("Task ") + rt.int((index + 1)) + (" of ") + rt.int(rt.seq.count(all))))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(all, index)), rt.appFont(16, "semibold")), rt.color.ink), false, true);
return rt.v.block($__builder0, $__builder1);
}));
let $__builder1$2 = SeqPlot(200, rt.text(("" + ("Eigenwerte 2, 5, 6 und 10 mit Balken für die Kehrwerte, My bei ") + rt.seqNumber((mu / 10))), ("" + ("Eigenvalues 2, 5, 6 and 10 with bars for the reciprocals, mu at ") + rt.seqNumber((mu / 10)))), ((context, size) => {
let base = (size.height - 34);
let place = (($0$3) => (20 + ((size.width - 40) * ($0$3 / 110))));
Ctx_seqLine(context, rt.point(10, base), rt.point((size.width - 10), base), rt.color.secondary, 1.5);
$L1: for (const value of rt.iter(NevShiftVisual_values())) {

let distance = Math.abs((value - mu));
let height = ((distance === 0) ? 10 : Math.min(10, (10 / distance)));
let tall = Math.max(3, ((base - 22) * Math.sqrt((height / 10))));
let x = place(value);
let wins = ((value === near[0]) && (!tie));
let nudge = ((value === 50) ? (-4) : ((value === 60) ? 4 : 0));
let color = ((exact && (distance === 0)) ? SeqColor_bad() : ((tie && (distance === near[1])) ? SeqColor_bad() : (wins ? SeqColor_good() : rt.alpha(SeqColor_point(), 0.55))));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect((x - 9), (base - tall), 18, tall), 4), color);
Ctx_seqLabel(context, ((exact && (distance === 0)) ? "∞" : rt.seqNumber(height, 2)), rt.point((x + nudge), ((base - tall) - 10)), undefined, rt.color.ink, 12, true);
Ctx_seqLabel(context, ("" + rt.int(Math.trunc(value / 10))), rt.point(x, (base + 22)), undefined, rt.color.ink, 14, true);
}
let x$2 = place(mu);
let mark = rt.paths.empty();
(mark = rt.paths.lines(mark, [rt.point(x$2, (base + 1)), rt.point((x$2 - 7), (base + 13)), rt.point((x$2 + 7), (base + 13))]));
(mark = rt.paths.close(mark));
rt.ctx.fill(context, mark, SeqColor_marker());
rt.ctx.stroke(context, mark, rt.alpha(rt.color.navy, 0.75), 1.5);
}));
let $__builder2 = SeqSlider(rt.text("Shift", "Shift"), ("μ = " + rt.seqNumber((mu / 10), 1, true)), rt.binding(self, "tenths"), new rt.Range(0, 110, true));
let $__builder3 = SeqStatus((solved ? SeqStatus_Mood.good : ((exact || tie) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), NevShiftVisual_status(self, Math.trunc(near[0] / 10), Math.trunc(next[0] / 10), q, exact, tie));
let $__builder4 = null;
if (solved) {
let $__builder5;
if (((index + 1) < rt.seq.count(all))) {
let $__builder6 = SeqButton(rt.text("Nächster Auftrag", "Next task"), "arrow.right", undefined, (() => self.task = Math.min((index + 1), (rt.seq.count(all) - 1))));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, $__builder7);
} else {
let $__builder8 = SeqButton(rt.text("Noch einmal", "Once more"), "arrow.counterclockwise", undefined, (() => {
self.task = 0;
self.tenths = 32;
}));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(1, $__builder9);
}
let $__builder10 = $__builder5;
$__builder4 = rt.v.maybe($__builder10);
} else {
$__builder4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$2, $__builder2, $__builder3, $__builder4);
})), "success", solved, ((_u, now) => now));
return $__builder0$3;
}
export function NevShiftVisual_status(self, near, next, q, exact, tie) {
if (exact) {
return rt.text(("" + ("μ trifft den Eigenwert ") + rt.int(near) + (" genau. Dann hat A − μE keine Inverse, und das Gleichungssystem ist nicht lösbar wie gewohnt.")), ("" + ("μ hits the eigenvalue ") + rt.int(near) + (" exactly. Then A − μE has no inverse, and the system cannot be solved as usual.")));
}
if (tie) {
return rt.text(("" + rt.int(Math.min(near, next)) + (" und ") + rt.int(Math.max(near, next)) + (" sind gleich weit weg, q = 1. Keiner setzt sich durch.")), ("" + rt.int(Math.min(near, next)) + (" and ") + rt.int(Math.max(near, next)) + (" are equally far away, q = 1. Neither of them wins.")));
}
return rt.text(("" + ("Es gewinnt der Eigenwert ") + rt.int(near) + (", und ") + rt.int(next) + (" bremst. Faktor q ≈ ") + rt.seqNumber(q, 2) + "."), ("" + ("The eigenvalue ") + rt.int(near) + (" wins, and ") + rt.int(next) + (" slows it down. Factor q ≈ ") + rt.seqNumber(q, 2) + "."));
}
export const NevQrVisual = rt.struct("NevQrVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "step", w: 'State', d: () => 0.0 }], { body: (self) => NevQrVisual_body(self) });
export const NevQrVisual_maxStep = rt.lazy(() => 30);
export const NevQrVisual_start = rt.lazy(() => [[8, 1, (-5), 1], [2, 7, (-6), 2], [(-1), 1, 4, 1], [3, (-3), 1, 2]]);
export const NevQrVisual_runs = rt.lazy(() => [NevQrVisual_run(false), NevQrVisual_run(true)]);
export function NevQrVisual_run(shifted) {
let list = [NevQrVisual_start()];
$L2: for (const $i1 of rt.iter(new rt.Range(0, NevQrVisual_maxStep(), false))) {

let $c3, a; if (!(($c3 = rt.seq.last(list), true) && $c3 != null && (a = $c3, true))) {
break $L2;
}
(list = rt.seq.append(list, NevQrVisual_qrStep(a, (shifted ? rt.seq.at(rt.seq.at(a, 3), 3) : 0))));
}
return list;
}
export function NevQrVisual_qrStep(a, mu) {
let r = a;
let n = rt.seq.count(a);
$L1: for (const i of rt.iter(new rt.Range(0, n, false))) {

(r = rt.setAt(r, i, rt.setAt(rt.seq.at(r, i), i, (rt.seq.at(rt.seq.at(r, i), i) - mu))));
}
let turns = [];
$L2: for (const j of rt.iter(new rt.Range(0, (n - 1), false))) {

$L3: for (const i$2 of rt.iter(new rt.Range((j + 1), n, false))) {

let x = rt.seq.at(rt.seq.at(r, j), j); let y = rt.seq.at(rt.seq.at(r, i$2), j);
let length = Math.hypot(x, y);
let c = ((length < 1e-300) ? 1 : (x / length));
let s = ((length < 1e-300) ? 0 : (y / length));
$L4: for (const k of rt.iter(new rt.Range(0, n, false))) {

let up = rt.seq.at(rt.seq.at(r, j), k); let down = rt.seq.at(rt.seq.at(r, i$2), k);
r = rt.setAt(r, j, rt.setAt(rt.seq.at(r, j), k, ((c * up) + (s * down))));
r = rt.setAt(r, i$2, rt.setAt(rt.seq.at(r, i$2), k, ((c * down) - (s * up))));
}
(turns = rt.seq.append(turns, [j, i$2, c, s]));
}
}
$L6: for (const $i5 of rt.iter(turns)) {
if (!(true)) continue; let j$2 = $i5[0]; let i$3 = $i5[1]; let c$2 = $i5[2]; let s$2 = $i5[3];
$L7: for (const k$2 of rt.iter(new rt.Range(0, n, false))) {

let left = rt.seq.at(rt.seq.at(r, k$2), j$2); let right = rt.seq.at(rt.seq.at(r, k$2), i$3);
r = rt.setAt(r, k$2, rt.setAt(rt.seq.at(r, k$2), j$2, ((c$2 * left) + (s$2 * right))));
r = rt.setAt(r, k$2, rt.setAt(rt.seq.at(r, k$2), i$3, ((c$2 * right) - (s$2 * left))));
}
}
$L8: for (const i$4 of rt.iter(new rt.Range(0, n, false))) {

(r = rt.setAt(r, i$4, rt.setAt(rt.seq.at(r, i$4), i$4, (rt.seq.at(rt.seq.at(r, i$4), i$4) + mu))));
}
return r;
}
export function NevQrVisual_body(self) {
let run = rt.seq.at(NevQrVisual_runs(), Math.min(Math.max(self.choice, 0), 1));
let now = Math.min(Math.max(Math.trunc(self.step), 0), (rt.seq.count(run) - 1));
let matrix = rt.seq.at(run, now);
let below = [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [3, 2]];
let alive = rt.seq.filter(below, (($0) => (Math.abs(rt.seq.at(rt.seq.at(matrix, $0[0]), $0[1])) >= 0.005)));
let $__builder0$6 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("ohne Shift", "without shift"), rt.text("mit Shift", "with shift")], ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.step = 0;
}) }));
let $__builder1 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 6, (() => {
let $__builder0$5 = rt.v.each(new rt.Range(0, 4, false), (($k1) => $k1), ((row) => {
let $__builder0$4 = rt.v.hstack(undefined, 6, (() => {
let $__builder0$3 = rt.v.each(new rt.Range(0, 4, false), (($k2) => $k2), ((column) => {
let $__builder0$2 = NevQrVisual_cell(self, rt.seq.at(rt.seq.at(matrix, row), column), row, column);
return $__builder0$2;
}));
return $__builder0$3;
}));
return $__builder0$4;
}));
return $__builder0$5;
})), 10), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2 = SeqSlider(rt.text("QR-Schritte", "QR steps"), ("" + ("k = ") + rt.int(now)), rt.binding(self, "step"), new rt.Range(0, NevQrVisual_maxStep(), true));
let $__builder3 = SeqStatus((rt.seq.isEmpty(alive) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), NevQrVisual_status(self, now, (self.choice === 1), alive));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
})), "selection", self.step);
return $__builder0$6;
}
export function NevQrVisual_cell(self, value, row, column) {
let gone = (Math.abs(value) < 0.005);
let fillColor = ((row === column) ? SeqColor_point() : ((row < column) ? rt.color.card : (gone ? rt.alpha(SeqColor_good(), 0.25) : rt.alpha(SeqColor_bad(), (0.25 + (0.6 * Math.min(1, (Math.abs(value) / 3))))))));
return rt.v.a11yLabel(rt.v.background(rt.v.flex(rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(((gone && (row > column)) ? "0" : rt.seqNumber(value, 2, true))), rt.appFont(15, ((row === column) ? "bold" : "semibold")))), ((row === column) ? rt.color.white : ((row < column) ? rt.color.secondary : rt.color.ink))), 1), 0.7), undefined, undefined, Infinity, 42), rt.v.fill(rt.v.rounded(9), fillColor)), rt.text(("" + ("Zeile ") + rt.int((row + 1)) + (", Spalte ") + rt.int((column + 1)) + (": ") + rt.seqNumber(value)), ("" + ("Row ") + rt.int((row + 1)) + (", column ") + rt.int((column + 1)) + (": ") + rt.seqNumber(value))));
}
export function NevQrVisual_status(self, now, shifted, alive) {
if ((now === 0)) {
return rt.text("Unter der Diagonalen (orange) ist alles besetzt. Auf ihr (blau) steht noch kein Eigenwert.", "Everything below the diagonal (orange) is filled. No eigenvalue is on it (blue) yet.");
}
if (rt.seq.isEmpty(alive)) {
return rt.text("Alles unter der Diagonalen ist kleiner als 0,005. Auf ihr stehen gerundet die Eigenwerte 9, 5, 4 und 3.", "Everything below the diagonal is smaller than 0.005. On it are, rounded, the eigenvalues 9, 5, 4 and 3.");
}
let lastRow = rt.seq.some(alive, (($0) => ($0[0] === 3)));
if ((shifted && (!lastRow))) {
return rt.text("Die letzte Zeile ist fertig: Unten rechts steht fast genau der Eigenwert 3. Jetzt würde man sie abspalten.", "The last row is finished: almost exactly the eigenvalue 3 is at the bottom right. Now you would split it off.");
}
{ let $c1, one; if ((rt.seq.count(alive) === 1) && ($c1 = rt.seq.first(alive), true) && $c1 != null && (one = $c1, true)) {
return rt.text(("" + ("Nur noch ein Eintrag hält durch: Zeile ") + rt.int((one[0] + 1)) + (", Spalte ") + rt.int((one[1] + 1)) + (". Welche Eigenwerte stehen daneben?")), ("" + ("Only one entry is holding out: row ") + rt.int((one[0] + 1)) + (", column ") + rt.int((one[1] + 1)) + (". Which eigenvalues are next to it?")));
} }
return rt.text(("" + ("Unter der Diagonalen sind noch ") + rt.int(rt.seq.count(alive)) + (" von 6 Einträgen spürbar (mindestens 0,005).")), ("" + ("Below the diagonal, ") + rt.int(rt.seq.count(alive)) + (" of 6 entries are still noticeable (at least 0.005).")));
}
