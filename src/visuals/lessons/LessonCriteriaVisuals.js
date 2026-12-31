// Erzeugt mit `npm run port-visuals` aus LessonCriteriaVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export const CritValueRow = rt.struct("CritValueRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }, { n: "large", d: () => false }], { body: (self) => CritValueRow_body(self) });
export function CritValueRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", 8, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), (self.large ? rt.appFont(24, "display") : rt.appFont(16, "bold")))), self.color);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const CritCardVisual = rt.struct("CritCardVisual", 'view', [{ n: "tariff", w: 'State', d: () => 0 }, { n: "position", w: 'State', d: () => 0.0 }], { body: (self) => CritCardVisual_body(self) });
export const CritCardVisual_days = rt.lazy(() => [1, 2, 3, 5, 10, 30, 100, 365, 1000, 3650, 12367, 20000]);
export const CritCardVisual_sums = rt.lazy(() => ((() => {
let fees = [(($0) => (1 / ($0 * $0))), (($0$2) => (1 / $0$2)), (($0$3) => ($0$3 / Math.pow(2, $0$3)))];
return rt.seq.map(fees, ((fee) => {
let total = 0.0; let result = [];
$L1: for (const k of rt.iter(new rt.Range(1, 20000, true))) {

(total = (total + fee(k)));
if (rt.seq.contains(CritCardVisual_days(), k)) {
(result = rt.seq.append(result, total));
}
}
return result;
}));
}))());
export function CritCardVisual_body(self) {
let index = Math.trunc(self.position);
let day = rt.seq.at(CritCardVisual_days(), index);
let spent = rt.seq.at(rt.seq.at(CritCardVisual_sums(), self.tariff), index);
let empty = (spent > 10);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\text{A: } \\frac{1}{k^2}\\)", "\\(\\text{B: } \\frac{1}{k}\\)", "\\(\\text{C: } \\frac{k}{2^k}\\)"], rt.binding(self, "tariff"));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Abgebuchter Betrag bis Tag ") + rt.int(day) + (": ") + rt.seqNumber(spent, 2) + (" Euro von 10 Euro")), ("" + ("Amount charged up to day ") + rt.int(day) + (": ") + rt.seqNumber(spent, 2) + (" of 10 euros"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.5), 11.5, true), new rt.Range(0, 12, true), size);
Ctx_seqAxes(context, scale, [], [0, 5, 10], 0);
$L2: for (const $i1 of rt.iter([[0, "1"], [4, "10"], [6, "100"], [8, "1000"], [11, rt.text("20.000", "20,000")]])) {
if (!(true)) continue; let i = $i1[0]; let text = $i1[1];
Ctx_seqLabel(context, text, rt.point((SeqScale_x_2(scale, i) - ((i === 11) ? 6 : 0)), (size.height - 9)));
}
Ctx_seqLine(context, SeqScale_point(scale, (-0.5), 10), rt.point((size.width - 8), SeqScale_y_2(scale, 10)), SeqColor_bad(), undefined, true);
Ctx_seqLabel(context, rt.text("Guthaben 10 €", "Credit €10"), rt.point((scale.left + 8), (SeqScale_y_2(scale, 10) + 11)), rt.unit.leading, SeqColor_bad(), undefined, true);
let width = ((SeqScale_x_2(scale, 1) - SeqScale_x_2(scale, 0)) * 0.62);
$L3: for (const i$2 of rt.iter(new rt.Range(0, index, true))) {

let value = rt.seq.at(rt.seq.at(CritCardVisual_sums(), self.tariff), i$2); let top = SeqScale_y_2(scale, value);
let bar = rt.rect((SeqScale_x_2(scale, i$2) - (width / 2)), top, width, (SeqScale_y_2(scale, 0) - top));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), bar, 4), rt.alpha(((value > 10) ? SeqColor_bad() : SeqColor_point()), ((i$2 === index) ? 1 : 0.4)));
}
}));
let $__builder2 = CritValueRow(rt.text("abgebucht", "charged"), (rt.seqNumber(spent, 2, true) + " €"));
let $__builder3 = CritValueRow(rt.text("noch auf der Karte", "left on the card"), (rt.seqNumber(Math.max(0, (10 - spent)), 2, true) + " €"), (empty ? SeqColor_bad() : rt.color.ink), true);
let $__builder4 = SeqSlider(rt.text("Tag", "Day"), rt.seqNumber(day, 0), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(CritCardVisual_days()) - 1), true));
let $__builder5 = SeqStatus((empty ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), CritCardVisual_status(self, index, empty));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "selection", self.position);
return $__builder0$2;
}
export function CritCardVisual_status(self, index, empty) {
if ((index < 4)) {
return rt.text("Schiebe den Tag nach rechts. Reicht das Guthaben?", "Move the day to the right. Will the credit last?");
}
if ((self.tariff === 1)) {
if (empty) {
return rt.text("Leer. Die Karte hat fast 34 Jahre gehalten, bis Tag 12.367.", "Empty. The card lasted almost 34 years, until day 12,367.");
}
return ((index === 9) ? rt.text("Nach zehn Jahren sind noch 1,22 € da, und die Abbuchung liegt weit unter einem Cent. Reicht das für immer?", "After ten years €1.22 is left, and the daily charge is far below one cent. Will that last forever?") : rt.text("Die Abbuchungen werden winzig, aber der Betrag klettert weiter.", "The charges get tiny, but the total keeps climbing."));
}
return ((index < 11) ? rt.text("Der Betrag bewegt sich kaum noch. Schiebe weiter.", "The total hardly moves any more. Keep going.") : rt.text("Auch nach 20.000 Tagen sind noch rund 8 € da. Das sieht gut aus, bewiesen ist damit nichts.", "Even after 20,000 days about €8 is left. That looks good, but it proves nothing."));
}
export const CritShopVisual = rt.struct("CritShopVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "budget", w: 'State', d: () => 8.0 }], { body: (self) => CritShopVisual_body(self) });
export function CritShopVisual_items(self) {
return [[rt.text("Käse", "Cheese"), 2.79], [rt.text("Milch", "Milk"), 1.49], [rt.text("Müsli", "Cereal"), 3.19], [rt.text("Apfel", "Apple"), 0.89]];
}
export function CritShopVisual_body(self) {
let up = (self.mode === 0);
let total = (up ? 10.0 : 6.0);
let proves = (up ? (self.budget >= total) : (self.budget < total));
let $__builder0$5 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("aufrunden", "round up"), rt.text("abrunden", "round down")], rt.binding(self, "mode"));
let $__builder1$3 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 8, (() => {
let $__builder0$4 = rt.v.each(CritShopVisual_items(self), (($k1) => $k1[0]), ((item) => {
let $__builder0$3 = rt.v.a11yChildren(rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(item[0]), rt.appFont(15, "medium")), rt.color.ink);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((rt.seqNumber(item[1], 2, true) + " €")), rt.appFont(15, "medium"))), rt.color.secondary);
let $__builder3 = rt.v.frame(rt.v.color(rt.v.font(rt.v.icon((up ? "arrow.up.right" : "arrow.down.right")), rt.systemFont(12, "bold")), rt.color.tertiary), 26);
let $__builder4 = rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((rt.seqNumber((up ? rt.roundTo(item[1], "up") : rt.roundTo(item[1], "down")), 0) + " €")), rt.appFont(16, "bold"))), rt.color.ink), 40, undefined, rt.al.trailing);
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3, $__builder4);
})), "combine");
return $__builder0$3;
}));
let $__builder1$2 = rt.v.divider();
let $__builder2$2 = CritValueRow((up ? rt.text("aufgerundet zusammen", "rounded up, in total") : rt.text("abgerundet zusammen", "rounded down, in total")), (rt.seqNumber(total, 0) + " €"), SeqColor_point(), true);
return rt.v.block($__builder0$4, $__builder1$2, $__builder2$2);
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$3 = SeqSlider(rt.text("Geld im Portemonnaie", "Money in your wallet"), (rt.seqNumber(self.budget, 0) + " €"), rt.binding(self, "budget"), new rt.Range(4, 12, true));
let $__builder3$2 = SeqStatus((proves ? (up ? SeqStatus_Mood.good : SeqStatus_Mood.bad) : SeqStatus_Mood.neutral), (up ? (proves ? rt.text("Sogar der aufgerundete Preis passt. Der echte ist kleiner, also reicht das Geld sicher.", "Even the rounded-up price fits. The real one is smaller, so the money is certainly enough.") : rt.text("Aufgerundet ist es zu viel. Der echte Preis ist aber kleiner. Ob er passt, weißt du so nicht.", "Rounded up it is too much. But the real price is smaller. This does not tell you whether it fits.")) : (proves ? rt.text("Schon der abgerundete Preis ist zu hoch. Der echte ist noch höher, also reicht das Geld sicher nicht.", "Even the rounded-down price is too high. The real one is higher still, so the money is certainly not enough.") : rt.text("Abgerundet passt es. Der echte Preis ist aber höher. Ob er passt, weißt du so nicht.", "Rounded down it fits. But the real price is higher. This does not tell you whether it fits."))));
return rt.v.block($__builder0, $__builder1$3, $__builder2$3, $__builder3$2);
})), "selection", self.budget);
return $__builder0$5;
}
export const CritPartnerVisual = rt.struct("CritPartnerVisual", 'view', [{ n: "series", w: 'State', d: () => 0 }, { n: "partner", w: 'State', d: () => 1 }], { body: (self) => CritPartnerVisual_body(self) });
export function CritPartnerVisual_own(self, k) {
return ((self.series === 0) ? (1 / ((k * k) + 1)) : (1 / Math.sqrt(k)));
}
export function CritPartnerVisual_other(self, k) {
return rt.seq.at([(1 / (k * k)), (1 / k), Math.pow(3, (-k))], self.partner);
}
export function CritPartnerVisual_body(self) {
let larger = ((self.series === 0) && (self.partner < 2));
let converges = (self.partner !== 1);
let proves = (larger === converges);
let tint = (proves ? SeqColor_good() : SeqColor_bad());
let $__builder0$2 = SeqCard((() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text("Deine Reihe", "Your series")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = SeqChips(["\\(\\sum \\frac{1}{k^2 + 1}\\)", "\\(\\sum \\frac{1}{\\sqrt{k}}\\)"], rt.binding(self, "series"));
let $__builder2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Vergleichsreihe", "Series to compare with")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder3 = SeqChips(["\\(\\sum \\frac{1}{k^2}\\)", "\\(\\sum \\frac{1}{k}\\)", "\\(\\sum \\frac{1}{3^k}\\)"], rt.binding(self, "partner"));
let $__builder4 = SeqPlot(190, rt.text("Summanden der eigenen Reihe und der Vergleichsreihe für k von 1 bis 8", "Terms of your series and of the comparison series for k from 1 to 8"), ((context, size) => {
let scale = SeqScale(new rt.Range(0.4, 8.6, true), new rt.Range(0, 1.08, true), size);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(1, 8, true))], [0, 0.5, 1]);
let width = ((SeqScale_x_2(scale, 2) - SeqScale_x_2(scale, 1)) * 0.36);
$L1: for (const k of rt.iter(new rt.Range(1, 8, true))) {

$L3: for (const $i2 of rt.iter([[CritPartnerVisual_own(self, k), SeqColor_point(), (-1.0)], [CritPartnerVisual_other(self, k), tint, 0.0]])) {
if (!(true)) continue; let value = $i2[0]; let color = $i2[1]; let shift = $i2[2];
let top = Math.min(SeqScale_y_2(scale, value), (SeqScale_y_2(scale, 0) - 2));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect(((SeqScale_x_2(scale, k) + (shift * width)) + ((shift === 0) ? 1 : (-1))), top, width, (SeqScale_y_2(scale, 0) - top)), 3), color);
}
}
let x = (size.width - 14);
Ctx_seqLabel(context, rt.text("deine Reihe", "your series"), rt.point(x, 18), rt.unit.trailing, SeqColor_point(), 12, true);
Ctx_seqLabel(context, rt.text("Vergleichsreihe", "comparison"), rt.point(x, 34), rt.unit.trailing, tint, 12, true);
}));
let $__builder5 = CritValueRow(rt.text("Die Vergleichsreihe ist", "The comparison series is"), (larger ? rt.text("größer", "larger") : rt.text("kleiner", "smaller")));
let $__builder6 = CritValueRow(rt.text("und sie ist", "and it is"), (converges ? rt.text("konvergent", "convergent") : rt.text("divergent", "divergent")));
let $__builder7 = SeqStatus((proves ? SeqStatus_Mood.good : SeqStatus_Mood.bad), CritPartnerVisual_status(self, larger, converges));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6, $__builder7);
}));
return $__builder0$2;
}
export function CritPartnerVisual_status(self, larger, converges) {
$W2: { const $s1 = [larger, converges];
if ($s1[0] && $s1[1]) {
return rt.text("Das beweist etwas: Unter einer endlichen Summe hat auch deine Reihe eine endliche Summe. Sie konvergiert.", "This proves something: below a finite sum, your series has a finite sum too. It converges.");
break $W2; }
if (!$s1[0] && !$s1[1]) {
return rt.text("Das beweist etwas: Schon das Kleinere wächst über jede Grenze, deine Reihe also erst recht. Sie divergiert.", "This proves something: even the smaller one grows beyond every bound, so yours does too. It diverges.");
break $W2; }
if ($s1[0] && !$s1[1]) {
return rt.text("Das sagt nichts. Kleiner als unendlich kann alles sein, endlich oder unendlich.", "This says nothing. Less than infinity can be anything, finite or infinite.");
break $W2; }
{
return rt.text("Das sagt nichts. Größer als etwas Endliches kann alles sein, endlich oder unendlich.", "This says nothing. More than something finite can be anything, finite or infinite.");
break $W2; }
}
}
export const CritIntegralVisual = rt.struct("CritIntegralVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "mode", w: 'State', d: () => 0 }, { n: "last", w: 'State', d: () => 4.0 }], { body: (self) => CritIntegralVisual_body(self) });
export const CritIntegralVisual_exponents = rt.lazy(() => [0.5, 1, 1.5, 2]);
export function CritIntegralVisual_body(self) {
let p = rt.seq.at(CritIntegralVisual_exponents(), self.choice);
let n = Math.trunc(self.last);
let above = (self.mode === 1);
let f = (($0) => Math.pow($0, (-p)));
let primitive = (($0$2) => ((p === 1) ? Math.log($0$2) : ((Math.pow($0$2, (1 - p)) - 1) / (1 - p))));
let sum = rt.seq.reduce((above ? new rt.Range(1, n, true) : new rt.Range(2, n, true)), 0, (($0$3, $1) => ($0$3 + f($1))));
let area = primitive((above ? (n + 1) : n));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(p = 0{,}5\\)", "\\(p = 1\\)", "\\(p = 1{,}5\\)", "\\(p = 2\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqChips([rt.text("unter der Kurve", "below the curve"), rt.text("über die Kurve", "above the curve")], rt.binding(self, "mode"));
let $__builder2 = SeqPlot(200, rt.text(("" + ("Kurve 1 durch x hoch ") + rt.seqNumber(p, 1) + (" mit Rechtecken der Breite 1 bis n = ") + rt.int(n)), ("" + ("Curve 1 over x to the ") + rt.seqNumber(p, 1) + (" with rectangles of width 1 up to n = ") + rt.int(n))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 11.2, true), new rt.Range(0, 1.25, true), size);
Ctx_seqAxes(context, scale, [...rt.iter(new rt.Range(0, 11, true))], [0, 0.5, 1]);
$L1: for (const k of rt.iter(new rt.Range(1, n, true))) {

let value = f(k); let left = (above ? k : (k - 1));
let box = rt.rects.inset(rt.rect(SeqScale_x_2(scale, left), SeqScale_y_2(scale, value), (SeqScale_x_2(scale, 1) - SeqScale_x_2(scale, 0)), (SeqScale_y_2(scale, 0) - SeqScale_y_2(scale, value))), 1, 0);
let color = (((!above) && (k === 1)) ? rt.color.tertiary : SeqColor_point());
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), box), rt.alpha(color, 0.32));
rt.ctx.stroke(context, rt.paths.rect(rt.paths.empty(), box), color, 1.2);
}
let end = (above ? (n + 1) : n);
let region = rt.paths.empty(); let curve = rt.paths.empty();
(region = rt.paths.lines(region, rt.seq.concat(rt.seq.concat([SeqScale_point(scale, 1, 0)], rt.seq.map(rt.seq.stride(1, end, 0.05, true), (($0$4) => SeqScale_point(scale, $0$4, f($0$4))))), [SeqScale_point(scale, end, 0)])));
rt.ctx.fill(context, region, rt.alpha(SeqColor_good(), 0.22));
(curve = rt.paths.lines(curve, rt.seq.map(rt.seq.filter(rt.seq.stride(0.6, 11.2, 0.05, true), (($0$5) => (f($0$5) <= 1.25))), (($0$6) => SeqScale_point(scale, $0$6, f($0$6))))));
rt.ctx.stroke(context, curve, SeqColor_good(), 2.8);
}));
let $__builder3 = CritValueRow((above ? rt.text(("" + ("blaue Rechtecke, k = 1 bis ") + rt.int(n)), ("" + ("blue rectangles, k = 1 to ") + rt.int(n))) : rt.text(("" + ("blaue Rechtecke, k = 2 bis ") + rt.int(n)), ("" + ("blue rectangles, k = 2 to ") + rt.int(n)))), rt.seqNumber(sum, 3, true), SeqColor_point());
let $__builder4 = CritValueRow((above ? rt.text(("" + ("Fläche von 1 bis ") + rt.int((n + 1))), ("" + ("area from 1 to ") + rt.int((n + 1)))) : rt.text(("" + ("Fläche von 1 bis ") + rt.int(n)), ("" + ("area from 1 to ") + rt.int(n)))), rt.seqNumber(area, 3, true), SeqColor_good());
let $__builder5 = SeqSlider("n", ("" + ("n = ") + rt.int(n)), rt.binding(self, "last"), new rt.Range(2, 10, true));
let $__builder6 = SeqStatus((above ? ((p <= 1) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral) : ((p > 1) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral)), CritIntegralVisual_status(self, p, above));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
}));
return $__builder0$2;
}
export function CritIntegralVisual_status(self, p, above) {
let total = ((p === 2) ? 1 : 2);
$W2: { const $s1 = [above, (p > 1)];
if (!$s1[0] && $s1[1]) {
return rt.text(("" + ("Die blauen Rechtecke passen unter die Kurve. Die ganze Fläche rechts von 1 ist nur ") + rt.int(total) + (" groß. Also ist die Summe endlich.")), ("" + ("The blue rectangles fit below the curve. The whole area to the right of 1 is only ") + rt.int(total) + (". So the sum is finite.")));
break $W2; }
if (!$s1[0] && !$s1[1]) {
return rt.text("Die Rechtecke passen unter die Kurve, aber die Fläche nach rechts ist unendlich groß. So eine Decke hilft nicht. Wähle die andere Lage.", "The rectangles fit below the curve, but the area to the right is infinite. Such a ceiling does not help. Choose the other position.");
break $W2; }
if ($s1[0] && !$s1[1]) {
return rt.text("Die Rechtecke überdecken die Fläche. Die Fläche nach rechts ist unendlich groß, also ist es die Summe auch.", "The rectangles cover the area. The area to the right is infinite, so the sum is infinite too.");
break $W2; }
if ($s1[0] && $s1[1]) {
return rt.text("Die Rechtecke überdecken eine endliche Fläche. Daraus folgt nichts. Wähle die andere Lage.", "The rectangles cover a finite area. Nothing follows from that. Choose the other position.");
break $W2; }
}
}
export const CritBoundVisual = rt.struct("CritBoundVisual", 'view', [{ n: "bound", w: 'State', d: () => 3.0 }], { body: (self) => CritBoundVisual_body(self) });
export function CritBoundVisual_value(k) {
let x = k;
return (((((2 * x) * x) * x) + ((5 * x) * x)) / (((x * x) * x) + 1));
}
export function CritBoundVisual_body(self) {
let works = (self.bound > (2 + 1e-9));
let start = (works ? ((rt.seq.lastWhere(new rt.Range(1, 300, true), (($0) => (CritBoundVisual_value($0) > (self.bound + 1e-9)))) ?? 0) + 1) : 0);
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(undefined, rt.text("Summand mal k Quadrat mit verschiebbarer Linie C", "Term times k squared with a movable line C"), ((context, size) => {
let scale = SeqScale(new rt.Range(0.3, 30.5, true), new rt.Range(0, 4.8, true), size);
Ctx_seqAxes(context, scale, [1, 10, 20, 30], [0, 1, 2, 3, 4]);
Ctx_seqLine(context, SeqScale_point(scale, 0.3, 2), rt.point((size.width - 8), SeqScale_y_2(scale, 2)), rt.color.tertiary, 1.5, true);
Ctx_seqLabel(context, rt.text("Grenzwert 2", "limit 2"), rt.point(SeqScale_x_2(scale, 10), (SeqScale_y_2(scale, 2) + 21)), undefined, undefined, undefined, true);
Ctx_seqLine(context, SeqScale_point(scale, 0.3, self.bound), rt.point((size.width - 8), SeqScale_y_2(scale, self.bound)), SeqColor_marker(), 4);
Ctx_seqLabel(context, "C", rt.point((size.width - 18), (SeqScale_y_2(scale, self.bound) + ((self.bound < 2.3) ? 13 : (-12)))), undefined, rt.color.ink, 14, true);
$L1: for (const k of rt.iter(new rt.Range(1, 30, true))) {

let inside = (CritBoundVisual_value(k) <= (self.bound + 1e-9));
Ctx_seqDot(context, SeqScale_point(scale, k, CritBoundVisual_value(k)), (inside ? SeqColor_good() : SeqColor_bad()), 4, ((k === start) && (start > 1)));
}
}));
let $__builder1 = SeqSlider(rt.text("Deine Konstante C", "Your constant C"), rt.seqNumber(self.bound, 1, true), rt.binding(self, "bound"), new rt.Range(1.8, 4.5, true), 0.1);
let $__builder2 = SeqStatus((works ? SeqStatus_Mood.good : SeqStatus_Mood.bad), ((!works) ? rt.text("Zu knapp. Alle Punkte bleiben über 2, kein einziger liegt unter deiner Linie.", "Too tight. All points stay above 2, not a single one lies below your line.") : ((start === 1) ? rt.text("Passt ab k = 1. Mit diesem C gilt die Abschätzung für jeden Summanden.", "Works from k = 1. With this C the estimate holds for every term.") : rt.text(("" + ("Passt ab k = ") + rt.int(start) + (". Das genügt: Endlich viele Summanden am Anfang ändern nichts an der Konvergenz.")), ("" + ("Works from k = ") + rt.int(start) + (". That is enough: finitely many terms at the start do not affect convergence."))))));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "selection", self.bound);
return $__builder0$2;
}
export const CritRatioVisual = rt.struct("CritRatioVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "bound", w: 'State', d: () => 0.8 }], { body: (self) => CritRatioVisual_body(self) });
export function CritRatioVisual_quotient(self, k) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return ((k + 1) / (2 * k));
break $W2; }
if (rt.eq(1, $s1)) {
return (2 / (k + 1));
break $W2; }
if (rt.eq(2, $s1)) {
return (k / (k + 1));
break $W2; }
{
return ((k + 1) / 10);
break $W2; }
}
}
export function CritRatioVisual_start(self) {
$W2: { const $s1 = self.choice;
if (rt.eq(0, $s1)) {
return ((self.bound > (0.5 + 1e-9)) ? Math.max(1, Math.trunc(rt.roundTo(((1 / ((2 * self.bound) - 1)) - 1e-9), "up"))) : null);
break $W2; }
if (rt.eq(1, $s1)) {
return Math.max(1, Math.trunc(rt.roundTo((((2 / self.bound) - 1) - 1e-9), "up")));
break $W2; }
{
return null;
break $W2; }
}
}
export function CritRatioVisual_body(self) {
let start = CritRatioVisual_start(self);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\frac{k}{2^k}\\)", "\\(\\frac{2^k}{k!}\\)", "\\(\\frac{1}{k}\\)", "\\(\\frac{k!}{10^k}\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Quotienten aufeinanderfolgender Summanden mit Schranke q = ") + rt.seqNumber(self.bound, 2)), ("" + ("Ratios of consecutive terms with bound q = ") + rt.seqNumber(self.bound, 2))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.4, 15.5, true), new rt.Range(0, 1.75, true), size);
Ctx_seqAxes(context, scale, [1, 5, 10, 15], [0, 0.5, 1, 1.5]);
Ctx_seqLine(context, SeqScale_point(scale, 0.4, 1), rt.point((size.width - 8), SeqScale_y_2(scale, 1)), rt.color.secondary, 2);
Ctx_seqLine(context, SeqScale_point(scale, 0.4, self.bound), rt.point((size.width - 8), SeqScale_y_2(scale, self.bound)), SeqColor_marker(), 4);
Ctx_seqLabel(context, "q", rt.point((scale.left + 7), (SeqScale_y_2(scale, self.bound) + 13)), undefined, rt.color.ink, 14, true);
$L1: for (const k of rt.iter(new rt.Range(1, 15, true))) {

let value = CritRatioVisual_quotient(self, k);
Ctx_seqDot(context, SeqScale_point(scale, k, value), ((value <= (self.bound + 1e-9)) ? SeqColor_good() : SeqColor_bad()), 4.4, rt.eq(k, start));
}
}));
let $__builder2 = SeqSlider(rt.text("Deine Schranke q", "Your bound q"), rt.seqNumber(self.bound, 2, true), rt.binding(self, "bound"), new rt.Range(0.3, 0.99, true), 0.01);
let $__builder3 = SeqStatus((!rt.eq(start, null) ? SeqStatus_Mood.good : SeqStatus_Mood.bad), CritRatioVisual_status(self, start));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export function CritRatioVisual_status(self, start) {
{ let $c1, start$2; if (($c1 = start, true) && $c1 != null && (start$2 = $c1, true)) {
return rt.text(("" + ("Ab k = ") + rt.int(start$2) + (" ist jeder Summand höchstens das ") + rt.seqNumber(self.bound, 2) + ("-Fache des vorigen. Darüber liegt eine geometrische Reihe, also konvergiert die Reihe.")), ("" + ("From k = ") + rt.int(start$2) + (" on, every term is at most ") + rt.seqNumber(self.bound, 2) + (" times the previous one. A geometric series lies above it, so the series converges.")));
} }
$W3: { const $s2 = self.choice;
if (rt.eq(0, $s2)) {
return rt.text("So tief kommen die Quotienten nie, sie bleiben über 0,5. Das macht nichts: Irgendein q unter 1 genügt. Schiebe q nach oben.", "The ratios never get that low, they stay above 0.5. That is fine: any q below 1 will do. Move q up.");
break $W3; }
if (rt.eq(2, $s2)) {
let first = (Math.trunc(rt.roundTo(((self.bound / (1 - self.bound)) + 1e-9), "down")) + 1);
return rt.text(("" + ("Ab k = ") + rt.int(first) + (" liegen alle Quotienten über q. Jeder ist kleiner als 1, aber keine feste Schranke unter 1 hält.")), ("" + ("From k = ") + rt.int(first) + (" on, all ratios lie above q. Each is less than 1, but no fixed bound below 1 holds.")));
break $W3; }
{
return rt.text("Am Anfang schrumpfen die Summanden. Ab k = 10 ist jeder Quotient größer als 1, dann wachsen sie. Die Reihe divergiert.", "At first the terms shrink. From k = 10 on, every ratio is greater than 1 and they grow. The series diverges.");
break $W3; }
}
}
export const CritLeibnizVisual = rt.struct("CritLeibnizVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "last", w: 'State', d: () => 3.0 }], { body: (self) => CritLeibnizVisual_body(self) });
export function CritLeibnizVisual_body(self) {
let n = Math.trunc(self.last);
let term = (($0) => ((self.choice === 0) ? (1 / $0) : (1 / ($0 * $0))));
let limit = ((self.choice === 0) ? Math.log(2) : ((Math.PI * Math.PI) / 12));
let sums = rt.seq.reduceInto(new rt.Range(1, 25, true), [], (($0$2, $1) => ($0$2.v = rt.seq.append($0$2.v, ((rt.seq.last($0$2.v) ?? 0) + (((($1 % 2) === 1) ? 1 : (-1)) * term($1)))))));
let $__builder0$2 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(["\\(1 - \\frac{1}{2} + \\frac{1}{3} - \\dots\\)", "\\(1 - \\frac{1}{4} + \\frac{1}{9} - \\dots\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Partialsummen bis n = ") + rt.int(n) + (" springen um den Grenzwert ") + rt.seqNumber(limit, 3)), ("" + ("Partial sums up to n = ") + rt.int(n) + (" jump around the limit ") + rt.seqNumber(limit, 3))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.3, 25.5, true), new rt.Range(0.4, 1.08, true), size);
Ctx_seqAxes(context, scale, [1, 5, 10, 15, 20, 25], [0.5, 0.75, 1]);
let high = Math.max(rt.seq.at(sums, (n - 1)), rt.seq.at(sums, n)); let low = Math.min(rt.seq.at(sums, (n - 1)), rt.seq.at(sums, n));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SeqScale_x_2(scale, n), SeqScale_y_2(scale, high), ((size.width - 8) - SeqScale_x_2(scale, n)), (SeqScale_y_2(scale, low) - SeqScale_y_2(scale, high)))), rt.alpha(SeqColor_good(), 0.24));
Ctx_seqLine(context, SeqScale_point(scale, 0.3, limit), rt.point((size.width - 8), SeqScale_y_2(scale, limit)), SeqColor_good(), 2, true);
$L1: for (const k of rt.iter(new rt.Range(1, (n + 1), false))) {

Ctx_seqLine(context, SeqScale_point(scale, k, rt.seq.at(sums, (k - 1))), SeqScale_point(scale, (k + 1), rt.seq.at(sums, k)), ((k === n) ? SeqColor_bad() : rt.alpha(SeqColor_point(), 0.45)), ((k === n) ? 2.6 : 1.6), (k === n));
}
$L2: for (const k$2 of rt.iter(new rt.Range(1, n, true))) {

Ctx_seqDot(context, SeqScale_point(scale, k$2, rt.seq.at(sums, (k$2 - 1))), SeqColor_point(), ((k$2 === n) ? 5.5 : 4));
}
Ctx_seqDot(context, SeqScale_point(scale, (n + 1), rt.seq.at(sums, n)), SeqColor_bad(), 4);
Ctx_seqLabel(context, (rt.text("Grenzwert ≈ ", "limit ≈ ") + rt.seqNumber(limit, 3)), rt.point((size.width - 14), 20), rt.unit.trailing, SeqColor_good(), 13, true);
}));
let $__builder2 = CritValueRow(rt.text(("" + ("Summe der ersten ") + rt.int(n)), ("" + ("sum of the first ") + rt.int(n))), rt.seqNumber(rt.seq.at(sums, (n - 1)), 4, true), SeqColor_point());
let $__builder3 = CritValueRow(rt.text("Abstand zum Grenzwert", "distance to the limit"), rt.seqNumber(Math.abs((rt.seq.at(sums, (n - 1)) - limit)), 4, true));
let $__builder4 = CritValueRow(rt.text("nächster Summand", "next term"), rt.seqNumber(term((n + 1)), 4, true), SeqColor_bad());
let $__builder5 = SeqSlider("n", ("" + ("n = ") + rt.int(n)), rt.binding(self, "last"), new rt.Range(1, 24, true));
let $__builder6 = SeqStatus(((n > 8) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((n > 8) ? rt.text("Der Abstand zum Grenzwert ist jedes Mal kleiner als der nächste Summand. Der grüne Streifen zieht sich um den Grenzwert zusammen.", "The distance to the limit is always smaller than the next term. The green strip closes in on the limit.") : rt.text("Der nächste Sprung (orange) geht über den Grenzwert hinweg. Vergleiche den Abstand mit dem nächsten Summanden.", "The next jump (orange) goes across the limit. Compare the distance with the next term.")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5, $__builder6);
})), "selection", self.last);
return $__builder0$2;
}
export const CritDriftVisual = rt.struct("CritDriftVisual", 'view', [{ n: "position", w: 'State', d: () => 1.0 }], { body: (self) => CritDriftVisual_body(self) });
export const CritDriftVisual_counts = rt.lazy(() => [2, 10, 100, 1000, 10000, 100000]);
export const CritDriftVisual_totals = rt.lazy(() => ((() => {
let plus = 0.0; let minus = 0.0; let result = [];
$L1: for (const k of rt.iter(new rt.Range(1, 100000, true))) {

if (((k % 2) === 1)) {
(plus = (plus + (1 / k)));
} else {
(minus = (minus + (1 / (k * k))));
}
if (rt.seq.contains(CritDriftVisual_counts(), k)) {
(result = rt.seq.append(result, [plus, minus]));
}
}
return result;
}))());
export function CritDriftVisual_body(self) {
let index = Math.trunc(self.position);
let total = rt.seq.at(CritDriftVisual_totals(), index);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = CritDriftVisual_bar(self, "1 + 1/3 + 1/5 + …", "+", total[0], SeqColor_point());
let $__builder1 = CritDriftVisual_bar(self, "1/4 + 1/16 + 1/36 + …", "−", total[1], SeqColor_bad());
let $__builder2 = CritValueRow(rt.text("Partialsumme", "partial sum"), rt.seqNumber((total[0] - total[1]), 3, true), undefined, true);
let $__builder3 = SeqSlider(rt.text("Anzahl der Summanden", "Number of terms"), rt.seqNumber(rt.seq.at(CritDriftVisual_counts(), index), 0), rt.binding(self, "position"), new rt.Range(0, (rt.seq.count(CritDriftVisual_counts()) - 1), true));
let $__builder4 = SeqStatus(((index > 2) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((index > 2) ? rt.text("Die Minus-Summanden kommen nicht über 0,42 hinaus. Die Plus-Summanden wachsen immer weiter. Die Partialsummen laufen davon.", "The minus terms never get beyond 0.42. The plus terms keep growing. The partial sums run away.") : rt.text("Plus- und Minus-Summanden sind getrennt gesammelt. Halten sie sich auf Dauer die Waage?", "Plus and minus terms are collected separately. Do they balance in the long run?")));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export function CritDriftVisual_bar(self, title, sign, value, color) {
return rt.v.vstack(0, 5, (() => {
let $__builder0 = CritValueRow(title, ((sign + " ") + rt.seqNumber(value, 3, true)), color);
let $__builder1$2 = rt.v.frame(rt.v.geometry(((geo) => {
let $__builder0$3 = rt.v.zstack(rt.al.leading, (() => {
let $__builder0$2 = rt.v.fill(rt.v.rounded(7), rt.color.headerTint);
let $__builder1 = rt.v.frame(rt.v.fill(rt.v.rounded(7), color), Math.max(4, ((geo.size.width * value) / 7)));
return rt.v.block($__builder0$2, $__builder1);
}));
return $__builder0$3;
})), undefined, 26);
return rt.v.block($__builder0, $__builder1$2);
}));
}
export const CritRearrangeVisual = rt.struct("CritRearrangeVisual", 'view', [{ n: "target", w: 'State', d: () => 1.5 }, { n: "count", w: 'State', d: () => 12.0 }], { body: (self) => CritRearrangeVisual_body(self) });
export function CritRearrangeVisual_plan(self) {
let odd = 1; let even = 2; let total = 0.0; let terms = []; let sums = [];
$L2: for (const $i1 of rt.iter(new rt.Range(0, 60, false))) {

if ((total <= (self.target + 1e-12))) {
(total = (total + (1 / odd)));
(terms = rt.seq.append(terms, odd));
(odd = (odd + 2));
} else {
(total = (total - (1 / even)));
(terms = rt.seq.append(terms, (-even)));
(even = (even + 2));
}
(sums = rt.seq.append(sums, total));
}
return [terms, sums];
}
export function CritRearrangeVisual_body(self) {
let plan = CritRearrangeVisual_plan(self);
let shown = Math.trunc(self.count);
let usual = (Math.abs((self.target - 0.7)) < 0.01);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqSlider(rt.text("Dein Ziel", "Your target"), rt.seqNumber(self.target, 1, true), rt.binding(self, "target"), new rt.Range(0, 2, true), 0.1);
let $__builder1 = SeqPlot(undefined, rt.text(("" + ("Umgeordnete Partialsummen, Ziel ") + rt.seqNumber(self.target, 1)), ("" + ("Rearranged partial sums, target ") + rt.seqNumber(self.target, 1))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 61, true), new rt.Range((-0.3), 2.35, true), size);
Ctx_seqAxes(context, scale, [1, 20, 40, 60], [0, 1, 2]);
Ctx_seqLine(context, SeqScale_point(scale, 0, self.target), rt.point((size.width - 8), SeqScale_y_2(scale, self.target)), SeqColor_marker(), 4);
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(new rt.Range(0, shown, false), (($0) => SeqScale_point(scale, ($0 + 1), rt.seq.at(plan[1], $0))))));
rt.ctx.stroke(context, path, rt.alpha(SeqColor_point(), 0.4), 1.5);
$L1: for (const i of rt.iter(new rt.Range(0, shown, false))) {

Ctx_seqDot(context, SeqScale_point(scale, (i + 1), rt.seq.at(plan[1], i)), ((rt.seq.at(plan[0], i) > 0) ? SeqColor_point() : SeqColor_bad()), 3.2);
}
}));
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text((rt.seq.joined(rt.seq.map(rt.seq.enumerated(rt.seq.prefix(plan[0], Math.min(shown, 8))), ((i$2, t) => (((t < 0) ? "− " : ((i$2 === 0) ? "" : "+ ")) + ((t === 1) ? "1" : ("" + ("1/") + rt.int(Math.abs(t))))))), " ") + ((shown > 8) ? " …" : ""))), rt.appFont(15, "semibold")), rt.color.ink), 1), 0.6);
let $__builder3 = SeqSlider(rt.text("Anzahl der Summanden", "Number of terms"), ("" + rt.int(shown)), rt.binding(self, "count"), new rt.Range(1, 60, true));
let $__builder4 = CritValueRow(rt.text("Summe bis hier", "sum so far"), rt.seqNumber(rt.seq.at(plan[1], (shown - 1)), 3, true), undefined, true);
let $__builder5 = SeqStatus((((shown > 39) && (!usual)) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (((shown > 39) && usual) ? rt.text("Dein Ziel liegt fast genau bei 0,693. Darum kommt hier noch die gewohnte Reihenfolge heraus: plus, minus, plus, minus. Wähle ein anderes Ziel.", "Your target is almost exactly 0.693. That is why you still get the usual order here: plus, minus, plus, minus. Choose another target.") : ((shown > 39) ? rt.text("Die Ausschläge um dein Ziel werden auf Dauer immer kleiner. Dieselben Summanden, eine andere Reihenfolge, ein anderer Wert als 0,693.", "In the long run the swings around your target keep shrinking. Same terms, different order, a value other than 0.693.") : rt.text("Liegt die Summe nicht über dem Ziel, kommt der nächste positive Summand (blau), sonst der nächste negative (orange). Schiebe nach rechts.", "While the sum is not above the target, the next positive term follows (blue), otherwise the next negative one (orange). Move to the right."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
export const CritDecideVisual = rt.struct("CritDecideVisual", 'view', [{ n: "choice", w: 'State', d: () => 1 }, { n: "stage", w: 'State', d: () => 0 }, { n: "isWrong", w: 'State', d: () => false }], { body: (self) => CritDecideVisual_body(self) });
export const CritDecideVisual_Item = rt.struct("CritDecideVisual_Item", 'plain', [{ n: "title" }, { n: "answers" }, { n: "hints" }, { n: "result" }]);
export function CritDecideVisual_questions(self) {
return [rt.text("Gehen die Summanden gegen 0?", "Do the terms tend to 0?"), rt.text("Wechselt das Vorzeichen?", "Does the sign alternate?"), rt.text("Steht k in einem Exponenten oder gibt es eine Fakultät?", "Is k in an exponent, or is there a factorial?")];
}
export function CritDecideVisual_items(self) {
return [CritDecideVisual_Item("\\(\\sum \\frac{5k}{k + 1}\\)", [false], [rt.text("Oben und unten steht k mit derselben Potenz. Wogegen geht dann der Bruch?", "Top and bottom have the same power of k. What does the fraction tend to?")], rt.text("Nullfolgentest: Die Summanden gehen gegen 5. Die Reihe divergiert, und du bist nach einer Zeile fertig.", "Null sequence test: the terms tend to 5. The series diverges, and you are done after one line.")), CritDecideVisual_Item("\\(\\sum \\frac{k^2}{2^k}\\)", [true, false, true], [rt.text("Eine Potenz gegen eine Exponentialfunktion: Wer wächst schneller?", "A power against an exponential: which one grows faster?"), rt.text("Alle Summanden sind positiv.", "All terms are positive."), rt.text("Schau in den Nenner: Dort steht k im Exponenten.", "Look at the denominator: k is in the exponent there.")], rt.text("Quotientenkriterium: Der Quotient geht gegen 1/2. Die Reihe konvergiert.", "Ratio test: the ratio tends to 1/2. The series converges.")), CritDecideVisual_Item("\\(\\sum \\frac{(-1)^k}{\\sqrt{k}}\\)", [true, true], [rt.text("Der Zähler bleibt bei −1 und 1, der Nenner wächst.", "The numerator stays at −1 and 1 while the denominator grows."), rt.text("(−1)ᵏ ist abwechselnd −1 und 1.", "(−1)ᵏ is alternately −1 and 1.")], rt.text("Erst die Beträge: Die Summe von 1/√k divergiert. Dann Leibniz: 1/√k fällt gegen 0. Die Reihe konvergiert bedingt.", "First the absolute values: the sum of 1/√k diverges. Then Leibniz: 1/√k decreases to 0. The series converges conditionally.")), CritDecideVisual_Item("\\(\\sum \\frac{k + 1}{k^3 + 2}\\)", [true, false, false], [rt.text("Vergleiche die höchsten Potenzen oben und unten.", "Compare the highest powers on top and bottom."), rt.text("Alle Summanden sind positiv.", "All terms are positive."), rt.text("Hier stehen nur feste Potenzen von k. Der Quotient ginge gegen 1.", "There are only fixed powers of k. The ratio would tend to 1.")], rt.text("Vergleichen: Die Größenordnung ist 1/⁠k². Mit einer Majorante der Form C/⁠k² konvergiert die Reihe.", "Compare: the size is about 1/k². With an upper series of the form C/k² the series converges."))];
}
export function CritDecideVisual_body(self) {
let item = rt.seq.at(CritDecideVisual_items(self), self.choice);
let done = (self.stage >= rt.seq.count(item.answers));
let $__builder0$6 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(CritDecideVisual_items(self), (() => { let $kp$ = (($k1) => $k1.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.stage = 0;
self.isWrong = false;
}) }));
let $__builder1$2 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(0, 10, (() => {
let $__builder0$4 = rt.v.each(new rt.Range(0, Math.min((self.stage + 1), rt.seq.count(item.answers)), false), (($k2) => $k2), ((index) => {
let $__builder0$3 = rt.v.a11yChildren(rt.v.hstack("first", 10, (() => {
let $__builder0$2 = rt.v.background(rt.v.frame(rt.v.color(rt.v.font(rt.v.label(("" + rt.int((index + 1)))), rt.appFont(14, "bold")), rt.color.white), 24, 24), rt.v.fill(rt.v.circle(), rt.color.accent));
let $__builder1 = rt.v.fixed(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(CritDecideVisual_questions(self), index)), rt.appFont(16, "semibold")), rt.color.ink), false, true);
let $__builder2 = rt.v.spacer(4);
let $__builder3 = null;
if ((index < self.stage)) {
let $__builder4 = rt.v.color(rt.v.font(rt.v.text((rt.seq.at(item.answers, index) ? rt.text("Ja", "Yes") : rt.text("Nein", "No"))), rt.appFont(15, "bold")), SeqColor_good());
let $__builder5 = $__builder4;
$__builder3 = rt.v.maybe($__builder5);
} else {
$__builder3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder3);
})), "combine");
return $__builder0$3;
}));
return $__builder0$4;
})), 12), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$2;
if (done) {
let $__builder3$2 = SeqStatus(SeqStatus_Mood.good, item.result);
let $__builder4$2 = SeqButton(rt.text("Nächste Reihe", "Next series"), "arrow.right", undefined, (() => {
self.choice = ((self.choice + 1) % rt.seq.count(CritDecideVisual_items(self)));
self.stage = 0;
self.isWrong = false;
}));
let $__builder5$2 = rt.v.block($__builder3$2, $__builder4$2);
$__builder2$2 = rt.v.either(0, $__builder5$2);
} else {
let $__builder6 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$5 = SeqButton(rt.text("Ja", "Yes"), undefined, undefined, (() => CritDecideVisual_answer(self, true)));
let $__builder1$3 = SeqButton(rt.text("Nein", "No"), undefined, undefined, (() => CritDecideVisual_answer(self, false)));
return rt.v.block($__builder0$5, $__builder1$3);
}));
let $__builder7;
if (self.isWrong) {
let $__builder8 = SeqStatus(SeqStatus_Mood.bad, (rt.text("Noch einmal hinschauen. ", "Look again. ") + rt.seq.at(item.hints, self.stage)));
let $__builder9 = $__builder8;
$__builder7 = rt.v.either(0, $__builder9);
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Beantworte die Fragen. Sie führen dich zum passenden Kriterium.", "Answer the questions. They lead you to the right test."));
let $__builder11 = $__builder10;
$__builder7 = rt.v.either(1, $__builder11);
}
let $__builder12 = rt.v.block($__builder6, $__builder7);
$__builder2$2 = rt.v.either(1, $__builder12);
}
return rt.v.block($__builder0, $__builder1$2, $__builder2$2);
})), "success", done, ((_u, now) => now));
return $__builder0$6;
}
export function CritDecideVisual_answer(self, value) {
let answers = rt.seq.at(CritDecideVisual_items(self), self.choice).answers;
if (!((self.stage < rt.seq.count(answers)))) {
return;
}
if ((value === rt.seq.at(answers, self.stage))) {
(self.stage = (self.stage + 1));
self.isWrong = false;
} else {
self.isWrong = true;
}
}
