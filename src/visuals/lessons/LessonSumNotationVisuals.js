// Erzeugt mit `npm run port-visuals` aus LessonSumNotationVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function sumCell(context, text, center, size, fill, ink = rt.color.ink, font = 15) {
let rect = rt.rect((center.x - (size.width / 2)), (center.y - (size.height / 2)), size.width, size.height);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, 7), fill);
Ctx_seqLabel(context, text, center, undefined, ink, font, true);
}
export const SumResultRow = rt.struct("SumResultRow", 'view', [{ n: "formula" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => SumResultRow_body(self) });
export function SumResultRow_body(self) {
let $__builder0$2 = rt.v.hstack(0.5, 10, (() => {
let $__builder0 = rt.v.color(rt.v.math(self.formula, 17), rt.color.ink);
let $__builder1 = rt.v.spacer(6);
let $__builder2 = rt.v.fixed(rt.v.lineLimit(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(24, "display")), self.color), 1));
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
return $__builder0$2;
}
export const SumJarVisual = rt.struct("SumJarVisual", 'view', [{ n: "week", w: 'State', d: () => 1.0 }], { body: (self) => SumJarVisual_body(self) });
export const SumJarVisual_goal = rt.lazy(() => 1378);
export function SumJarVisual_body(self) {
let n = Math.min(52, Math.max(1, Math.trunc(rt.round(self.week))));
let total = Math.trunc((n * (n + 1)) / 2);
let share = (total / SumJarVisual_goal());
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(200, rt.text(("" + ("Woche ") + rt.int(n) + (": ") + rt.int(total) + (" von 1378 Euro im Glas")), ("" + ("Week ") + rt.int(n) + (": ") + rt.int(total) + (" of 1378 euros in the jar"))), ((context, size) => {
let floor = (size.height - 24);
let barsLeft = 12; let barsRight = (size.width - 112);
let slot = ((barsRight - barsLeft) / 52);
$L1: for (const k of rt.iter(new rt.Range(1, 52, true))) {

let height = ((k / 52) * (floor - 16));
let rect = rt.rect((barsLeft + ((k - 1) * slot)), (floor - height), Math.max(1, (slot - 1)), height);
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rect), ((k === n) ? SeqColor_marker() : ((k < n) ? SeqColor_point() : rt.alpha(rt.color.tertiary, 0.3))));
}
$L2: for (const k$2 of rt.iter([1, 26, 52])) {

Ctx_seqLabel(context, ("" + rt.int(k$2)), rt.point((barsLeft + ((k$2 - 0.5) * slot)), (size.height - 11)));
}
let jar = rt.rect((size.width - 88), 26, 66, (floor - 26));
let level = (jar.height * share);
let inside = context;
(inside = rt.ctx.clip(inside, rt.paths.rounded(rt.paths.empty(), jar, 12)));
rt.ctx.fill(inside, rt.paths.rect(rt.paths.empty(), rt.rect(jar.x, (((r) => r.y + r.height)(jar) - level), jar.width, level)), rt.alpha(SeqColor_good(), 0.75));
rt.ctx.stroke(context, rt.paths.rounded(rt.paths.empty(), jar, 12), rt.color.secondary, 2.5);
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rt.rect((jar.x + 3), 14, (jar.width - 6), 9), 3), rt.color.secondary);
Ctx_seqLine(context, rt.point((jar.x - 6), ((r) => r.y + r.height / 2)(jar)), rt.point((((r) => r.x + r.width)(jar) + 6), ((r) => r.y + r.height / 2)(jar)), SeqColor_bad(), undefined, true);
Ctx_seqLabel(context, rt.text("halb", "half"), rt.point(((r) => r.x + r.width / 2)(jar), (size.height - 11)), undefined, SeqColor_bad(), undefined, true);
}));
let $__builder1 = SumResultRow(rt.text(("" + ("Nach ") + ((n === 1) ? "einer Woche" : ("" + rt.int(n) + (" Wochen")))), ("" + ("After ") + ((n === 1) ? "one week" : ("" + rt.int(n) + (" weeks"))))), ("" + rt.int(total) + (" €")));
let $__builder2 = SeqSlider(rt.text("Woche", "Week"), ("" + rt.int(n)), rt.binding(self, "week"), new rt.Range(1, 52, true));
let $__builder3 = SumJarVisual_status(self, n);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export function SumJarVisual_status(self, n) {
$W2: { const $s1 = n;
if (rt.seq.contains(new rt.Range(-Infinity, 26, false), $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Diese Woche ") + ((n === 1) ? "kam" : "kamen") + (" ") + rt.int(n) + (" € dazu. Bis zur orangen Linie fehlt noch viel.")), ("" + ("This week ") + rt.int(n) + (" € went in. The orange line is still far away."))));
break $W2; }
if (rt.eq(26, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Das halbe Jahr ist um. Im Glas ist aber erst gut ein Viertel der 1378 €.", "Half the year is over. Yet the jar holds only just over a quarter of the 1378 €."));
break $W2; }
if (rt.seq.contains(new rt.Range(27, 37, false), $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Diese Woche kamen ") + rt.int(n) + (" € dazu. Halb voll sind 689 €, das ist noch nicht erreicht.")), ("" + ("This week ") + rt.int(n) + (" € went in. Half full means 689 €, and we are not there yet."))));
break $W2; }
if (rt.eq(37, $s1)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Hier ist es so weit: In Woche 37 steigt das Glas von 666 € auf 703 €. Halb voll sind 689 €.", "This is it: in week 37 the jar goes from 666 € to 703 €. Half full means 689 €."));
break $W2; }
if (rt.eq(52, $s1)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Das Jahr ist um: 1378 €. Dafür hat die App 52 Zahlen addiert.", "The year is over: 1378 €. The app added 52 numbers to get there."));
break $W2; }
{
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Das Glas ist schon mehr als halb voll. In welcher Woche ist die Linie überschritten worden?", "The jar is already more than half full. In which week was the line crossed?"));
break $W2; }
}
}
export const SumMachineVisual = rt.struct("SumMachineVisual", 'view', [{ n: "term", w: 'State', d: () => 0 }, { n: "lower", w: 'State', d: () => 1.0 }, { n: "upper", w: 'State', d: () => 5.0 }], { body: (self) => SumMachineVisual_body(self) });
export const SumMachineVisual_titles = rt.lazy(() => ["\\(k\\)", "\\(k^2\\)", "\\(2k+1\\)", "\\(3\\)"]);
export const SumMachineVisual_inner = rt.lazy(() => ["k", "k^2", "(2k+1)", "3"]);
export function SumMachineVisual_value(self, k, term) {
$W2: { const $s1 = term;
if (rt.eq(0, $s1)) {
return k;
break $W2; }
if (rt.eq(1, $s1)) {
return (k * k);
break $W2; }
if (rt.eq(2, $s1)) {
return ((2 * k) + 1);
break $W2; }
{
return 3;
break $W2; }
}
}
export function SumMachineVisual_body(self) {
let choice = Math.min((rt.seq.count(SumMachineVisual_inner()) - 1), Math.max(0, self.term));
let from = Math.trunc(rt.round(self.lower)); let to = Math.max(from, Math.trunc(rt.round(self.upper)));
let indices = [...rt.iter(new rt.Range(from, to, true))];
let total = rt.seq.reduce(indices, 0, (($0, $1) => ($0 + SumMachineVisual_value(self, $1, choice))));
let $__builder0$5 = SeqCard((() => {
let $__builder0 = SeqChips(SumMachineVisual_titles(), rt.binding(self, "term"));
let $__builder1$2 = rt.v.background(rt.v.flex(rt.v.padAll(rt.v.lazyGrid(rt.seq.repeat(rt.v.gridItem(null, 6), 5), undefined, 6, undefined, (() => {
let $__builder0$4 = rt.v.each(indices, (($k1) => $k1), ((k) => {
let $__builder0$3 = rt.v.a11yChildren(rt.v.clip(rt.v.background(rt.v.vstack(undefined, 2, (() => {
let $__builder0$2 = rt.v.background(rt.v.pad(rt.v.flex(rt.v.color(rt.v.font(rt.v.label(("" + ("k = ") + rt.int(k))), rt.appFont(12, "bold")), rt.color.navy), undefined, undefined, Infinity), "vertical", 3), rt.color.brandYellow);
let $__builder1 = rt.v.pad(rt.v.color(rt.v.font(rt.v.label(("" + rt.int(SumMachineVisual_value(self, k, choice)))), rt.appFont(18, "bold")), rt.color.ink), "vertical", 5);
return rt.v.block($__builder0$2, $__builder1);
})), rt.alpha(SeqColor_point(), 0.18)), rt.v.rounded(9)), "combine");
return $__builder0$3;
}));
return $__builder0$4;
})), 10), undefined, undefined, Infinity, 132, undefined, undefined, rt.al.top), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2 = SumResultRow(("" + ("\\(\\sum_{k=") + rt.int(from) + ("}^{") + rt.int(to) + ("} ") + rt.seq.at(SumMachineVisual_inner(), choice) + ("\\)")), ("" + ("= ") + rt.int(total)), rt.color.success);
let $__builder3 = SeqSlider(rt.text("Startwert (unten)", "Start value (below)"), ("" + rt.int(from)), ({ get: (() => self.lower), set: (($0$2) => {
self.lower = $0$2;
self.upper = Math.max(self.upper, $0$2);
}) }), new rt.Range(0, 8, true));
let $__builder4 = SeqSlider(rt.text("Endwert (oben)", "End value (above)"), ("" + rt.int(to)), ({ get: (() => Math.max(self.lower, self.upper)), set: (($0$3) => {
self.upper = $0$3;
self.lower = Math.min(self.lower, $0$3);
}) }), new rt.Range(0, 8, true));
let $__builder5 = SeqStatus(SeqStatus_Mood.neutral, SumMachineVisual_message(self, from, to, choice, total));
return rt.v.block($__builder0, $__builder1$2, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$5;
}
export function SumMachineVisual_message(self, from, to, choice, total) {
let count = ((to - from) + 1);
if ((count === 1)) {
return rt.text("Start und Ende sind gleich: Es gibt genau einen Summanden.", "Start and end agree: there is exactly one summand.");
}
if ((choice === 3)) {
return rt.text(("" + ("Im Term steht kein k. Darum ist jeder der ") + rt.int(count) + (" Summanden 3, zusammen ") + rt.int(count) + (" · 3 = ") + rt.int(total) + "."), ("" + ("The term contains no k. So each of the ") + rt.int(count) + (" summands is 3, together ") + rt.int(count) + (" · 3 = ") + rt.int(total) + "."));
}
return rt.text(("" + ("Von ") + rt.int(from) + (" bis ") + rt.int(to) + (" sind es ") + rt.int(to) + (" − ") + rt.int(from) + (" + 1 = ") + rt.int(count) + (" Summanden.")), ("" + ("From ") + rt.int(from) + (" to ") + rt.int(to) + (" there are ") + rt.int(to) + (" − ") + rt.int(from) + (" + 1 = ") + rt.int(count) + (" summands.")));
}
export const SumTableVisual = rt.struct("SumTableVisual", 'view', [{ n: "mode", w: 'State', d: () => 0 }, { n: "size", w: 'State', d: () => 3.0 }], { body: (self) => SumTableVisual_body(self) });
export function SumTableVisual_body(self) {
let n = Math.min(5, Math.max(2, Math.trunc(rt.round(self.size))));
let way = self.mode;
let line = rt.seq.reduce(new rt.Range(1, n, true), 0, ((lhs, rhs) => (lhs + rhs)));
let whole = (line * line);
let diagonal = rt.seq.reduce(new rt.Range(1, n, true), 0, (($0, $1) => ($0 + ($1 * $1))));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Zeilen", "Rows"), rt.text("Spalten", "Columns"), rt.text("Diagonale", "Diagonal")], rt.binding(self, "mode"));
let $__builder1 = SeqPlot(262, rt.text(("" + ("Tafel mit ") + rt.int(n) + (" Zeilen und ") + rt.int(n) + (" Spalten, in jedem Feld Zeile mal Spalte")), ("" + ("Table with ") + rt.int(n) + (" rows and ") + rt.int(n) + (" columns, each cell row times column"))), ((context, area) => {
let step = 36;
let box = rt.size(33, 33);
let left = ((area.width / 2) - (((n + 1) * step) / 2));
let top = ((area.height / 2) - (((n + 1) * step) / 2));
function spot(row, column) {
return rt.point((left + (column * step)), (top + (row * step)));
}
Ctx_seqLabel(context, "i · j", spot(0, 0), undefined, undefined, 12, true);
$L1: for (const i of rt.iter(new rt.Range(1, n, true))) {

Ctx_seqLabel(context, ("" + rt.int(i)), spot(0, i), undefined, undefined, 14, true);
Ctx_seqLabel(context, ("" + rt.int(i)), spot(i, 0), undefined, undefined, 14, true);
$L2: for (const j of rt.iter(new rt.Range(1, n, true))) {

let strong = ((way === 0) ? (((i % 2) === 0) ? 0.42 : 0.2) : ((way === 1) ? (((j % 2) === 0) ? 0.42 : 0.2) : 0.08));
let hit = ((way === 2) && (i === j));
sumCell(context, ("" + rt.int((i * j))), spot(i, j), box, (hit ? SeqColor_marker() : rt.alpha(SeqColor_point(), strong)), (hit ? rt.color.navy : ((way === 2) ? rt.color.tertiary : rt.color.ink)));
}
if ((way === 0)) {
Ctx_seqLabel(context, ("" + rt.int((i * line))), spot(i, (n + 1)), undefined, SeqColor_good(), 16, true);
}
if ((way === 1)) {
Ctx_seqLabel(context, ("" + rt.int((i * line))), spot((n + 1), i), undefined, SeqColor_good(), 16, true);
}
}
}));
let $__builder2 = SeqSlider(rt.text("Größe der Tafel", "Size of the table"), ("" + ("n = ") + rt.int(n)), rt.binding(self, "size"), new rt.Range(2, 5, true));
let $__builder3 = SeqStatus(((way === 2) ? SeqStatus_Mood.bad : SeqStatus_Mood.good), SumTableVisual_message(self, n, way, line, whole, diagonal));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export function SumTableVisual_message(self, n, way, line, whole, diagonal) {
let sums = rt.seq.joined(rt.seq.map(new rt.Range(1, n, true), (($0) => ("" + rt.int(($0 * line))))), " + ");
let squares = rt.seq.joined(rt.seq.map(new rt.Range(1, n, true), (($0$2) => ("" + rt.int(($0$2 * $0$2))))), " + ");
let numbers = rt.seq.joined(rt.seq.map(new rt.Range(1, n, true), (($0$3) => ("" + rt.int($0$3)))), " + ");
$W2: { const $s1 = way;
if (rt.eq(0, $s1)) {
return rt.text(("" + ("Alle Zeilensummen zusammen: ") + sums + (" = ") + rt.int(whole) + "."), ("" + ("All row sums together: ") + sums + (" = ") + rt.int(whole) + "."));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text(("" + ("Alle Spaltensummen zusammen: ") + sums + (" = ") + rt.int(whole) + (". Es sind dieselben Felder wie bei den Zeilen.")), ("" + ("All column sums together: ") + sums + (" = ") + rt.int(whole) + (". These are the same cells as with the rows.")));
break $W2; }
{
return rt.text(("" + ("Die Diagonale allein ergibt ") + squares + (" = ") + rt.int(diagonal) + (". Die ganze Tafel ist (") + numbers + (")² = ") + rt.int(whole) + "."), ("" + ("The diagonal alone gives ") + squares + (" = ") + rt.int(diagonal) + (". The whole table is (") + numbers + (")² = ") + rt.int(whole) + "."));
break $W2; }
}
}
export const SumShiftVisual = rt.struct("SumShiftVisual", 'view', [{ n: "start", w: 'State', d: () => 5.0 }], { body: (self) => SumShiftVisual_body(self) });
export function SumShiftVisual_body(self) {
let first = Math.min(5, Math.max(0, Math.trunc(rt.round(self.start))));
let extra = (5 - first);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(150, rt.text(("" + ("Beträge 5 bis 9 Euro mit den Nummern ") + rt.int(first) + (" bis ") + rt.int((first + 4))), ("" + ("Amounts 5 to 9 euros with numbers ") + rt.int(first) + (" to ") + rt.int((first + 4)))), ((context, size) => {
let left = 72;
let step = (((size.width - left) - 8) / 5);
Ctx_seqLabel(context, rt.text("Betrag", "Amount"), rt.point(12, 44), rt.unit.leading, undefined, 13, true);
Ctx_seqLabel(context, rt.text("Nummer j", "Number j"), rt.point(12, 110), rt.unit.leading, undefined, 13, true);
$L1: for (const i of rt.iter(new rt.Range(0, 5, false))) {

let x = (left + ((i + 0.5) * step));
Ctx_seqLine(context, rt.point(x, 64), rt.point(x, 94), rt.color.tertiary, 2);
sumCell(context, ("" + rt.int((5 + i)) + (" €")), rt.point(x, 44), rt.size((step - 7), 42), rt.alpha(SeqColor_point(), 0.28), undefined, 16);
sumCell(context, ("" + rt.int((first + i))), rt.point(x, 110), rt.size((step - 16), 32), SeqColor_marker(), rt.color.navy, 16);
}
}));
let $__builder1 = SumResultRow(("" + ("\\(\\sum_{j=") + rt.int(first) + ("}^{") + rt.int((first + 4)) + ("} ") + ((extra === 0) ? "j" : ("" + "(j+" + rt.int(extra) + (")"))) + ("\\)")), "= 35", rt.color.success);
let $__builder2 = SeqSlider(rt.text("Erste Nummer", "First number"), ("" + rt.int(first)), rt.binding(self, "start"), new rt.Range(0, 5, true));
let $__builder3;
if ((extra === 0)) {
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Nummer und Betrag sind gleich, im Term steht nur j. Schiebe, bis die Nummern bei 1 beginnen.", "Number and amount agree, the term is just j. Slide until the numbers start at 1."));
let $__builder5 = $__builder4;
$__builder3 = rt.v.either(0, $__builder5);
} else {
let $__builder6 = SeqStatus(((first === 1) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), rt.text(("" + ("Die Grenzen sind um ") + rt.int(extra) + (" kleiner. Damit trotzdem 5 € am Anfang steht, kommt im Term ") + rt.int(extra) + (" dazu: ") + rt.int(first) + (" + ") + rt.int(extra) + (" = 5.")), ("" + ("The bounds are smaller by ") + rt.int(extra) + (". To still begin with 5 €, the term gains ") + rt.int(extra) + (": ") + rt.int(first) + (" + ") + rt.int(extra) + (" = 5."))));
let $__builder7 = $__builder6;
$__builder3 = rt.v.either(1, $__builder7);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export const SumBalanceVisual = rt.struct("SumBalanceVisual", 'view', [{ n: "values", w: 'State', d: () => [20, 35, 30, 50, 60] }, { n: "pick", w: 'State', d: () => 2 }], { body: (self) => SumBalanceVisual_body(self) });
export function SumBalanceVisual_body(self) {
let stands = rt.seq.map(self.values, (($0) => Math.trunc(rt.round($0))));
let chosen = Math.min((rt.seq.count(stands) - 1), Math.max(0, self.pick));
let changes = rt.seq.map(rt.seq.zip(rt.seq.dropFirst(stands), stands), (($0$2, $1) => ($0$2 - $1)));
let total = ((rt.seq.last(stands) ?? 0) - (rt.seq.first(stands) ?? 0));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(210, (rt.text("Kontostände: ", "Balances: ") + rt.seq.joined(rt.seq.map(stands, (($0$3) => ("" + rt.int($0$3)))), ", ")), ((context, size) => {
let count = rt.seq.count(stands);
let step = ((size.width - 24) / Math.max(1, count));
let floor = (size.height - 42);
$L2: for (const $i1 of rt.iter(rt.seq.enumerated(stands))) {
if (!(true)) continue; let i = $i1[0]; let stand = $i1[1];
let x = (12 + ((i + 0.5) * step));
let height = ((stand / 80) * (floor - 30));
let rect = rt.rect((x - 15), (floor - height), 30, Math.max(2, height));
rt.ctx.fill(context, rt.paths.rounded(rt.paths.empty(), rect, 5), ((i === chosen) ? SeqColor_marker() : rt.alpha(SeqColor_point(), (((i === 0) || (i === (count - 1))) ? 1 : 0.4))));
Ctx_seqLabel(context, ("" + rt.int(stand) + (" €")), rt.point(x, ((floor - height) - 11)), undefined, rt.color.ink, 13, true);
}
$L4: for (const $i3 of rt.iter(rt.seq.enumerated(changes))) {
if (!(true)) continue; let i$2 = $i3[0]; let change = $i3[1];
let x$2 = (12 + ((i$2 + 1) * step));
let color = ((change < 0) ? SeqColor_bad() : SeqColor_good());
Ctx_seqLabel(context, (((change < 0) ? "−" : "+") + ("" + rt.int(Math.abs(change)))), rt.point(x$2, (size.height - 14)), undefined, color, 15, true);
Ctx_seqLine(context, rt.point(((x$2 - (step / 2)) + 6), (floor + 11)), rt.point(((x$2 + (step / 2)) - 6), (floor + 11)), color, 2);
}
}));
let $__builder1 = SumResultRow(rt.text("Summe der Änderungen", "Sum of the changes"), (((total < 0) ? "−" : "") + ("" + rt.int(Math.abs(total)) + (" €"))), ((total < 0) ? SeqColor_bad() : rt.color.success));
let $__builder2 = SeqChips([rt.text("Anfang", "Start"), "1", "2", "3", rt.text("Ende", "End")], rt.binding(self, "pick"));
let $__builder3 = SeqSlider(((chosen === 0) ? rt.text("Anfangsstand", "Opening balance") : ((chosen === (rt.seq.count(stands) - 1)) ? rt.text("Endstand", "Final balance") : rt.text(("" + ("Stand nach Woche ") + rt.int(chosen)), ("" + ("Balance after week ") + rt.int(chosen))))), ("" + rt.int(rt.seq.at(stands, chosen)) + (" €")), ({ get: (() => (rt.seq.contains(rt.seq.indices(self.values), chosen) ? rt.seq.at(self.values, chosen) : 0)), set: (($0$4) => {
if (rt.seq.contains(rt.seq.indices(self.values), chosen)) {
self.values = rt.setAt(self.values, chosen, $0$4);
}
}) }), new rt.Range(0, 80, true), 5);
let $__builder4 = SeqStatus(SeqStatus_Mood.neutral, SumBalanceVisual_message(self, changes, total, ((chosen > 0) && (chosen < (rt.seq.count(stands) - 1)))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
}));
return $__builder0$2;
}
export function SumBalanceVisual_message(self, changes, total, inner) {
let terms = rt.seq.joined(rt.seq.map(rt.seq.enumerated(changes), ((i, change) => ((i === 0) ? (((change < 0) ? "−" : "") + ("" + rt.int(Math.abs(change)))) : (((change < 0) ? "− " : "+ ") + ("" + rt.int(Math.abs(change))))))), " ");
let sum = ("" + terms + (" = ") + ((total < 0) ? "−" : "") + rt.int(Math.abs(total)) + (". "));
return (sum + (inner ? rt.text("Verändere diesen Stand. Zwei Änderungen bewegen sich, ihre Summe bleibt.", "Change this balance. Two changes move, their sum stays.") : rt.text("Dieser Stand zählt: Verschiebst du ihn, ändert sich auch die Summe.", "This balance counts: move it and the sum changes too.")));
}
export const SumPairsVisual = rt.struct("SumPairsVisual", 'view', [{ n: "count", w: 'State', d: () => 10.0 }], { body: (self) => SumPairsVisual_body(self) });
export function SumPairsVisual_body(self) {
let n = Math.min(12, Math.max(2, Math.trunc(rt.round(self.count))));
let pairs = Math.trunc(n / 2);
let odd = ((n % 2) === 1);
let middle = Math.trunc((n + 1) / 2);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(200, rt.text(("" + ("Zahlen 1 bis ") + rt.int(n) + (", verbunden zu ") + rt.int(pairs) + (" Paaren mit der Summe ") + rt.int((n + 1))), ("" + ("Numbers 1 to ") + rt.int(n) + (", joined into ") + rt.int(pairs) + (" pairs with sum ") + rt.int((n + 1)))), ((context, size) => {
let step = ((size.width - 20) / n);
let base = (size.height - 24);
function x(k) {
return (10 + ((k - 0.5) * step));
}
$L1: for (const k$2 of rt.iter(new rt.Range(1, pairs, true))) {

let partner = ((n + 1) - k$2);
let level = ((base - 18) - (((pairs - k$2) + 1) * 23));
let color = rt.alpha(SeqColor_point(), (((k$2 % 2) === 1) ? 1 : 0.55));
let bracket = rt.paths.empty();
(bracket = rt.paths.move(bracket, rt.point(x(k$2), (base - 16))));
(bracket = rt.paths.line(bracket, rt.point(x(k$2), level)));
(bracket = rt.paths.line(bracket, rt.point(x(partner), level)));
(bracket = rt.paths.line(bracket, rt.point(x(partner), (base - 16))));
rt.ctx.stroke(context, bracket, color, rt.strokeStyle(2, "round", "round"));
}
$L2: for (const k$3 of rt.iter(new rt.Range(1, pairs, true))) {

let level$2 = ((base - 18) - (((pairs - k$3) + 1) * 23));
sumCell(context, ("" + rt.int((n + 1))), rt.point((size.width / 2), level$2), rt.size(Math.min(24, (step * 0.78)), 19), rt.color.card, SeqColor_good(), 14);
}
$L3: for (const k$4 of rt.iter(new rt.Range(1, n, true))) {

let alone = (odd && (k$4 === middle));
Ctx_seqLabel(context, ("" + rt.int(k$4)), rt.point(x(k$4), base), undefined, (alone ? SeqColor_bad() : rt.color.ink), 16, true);
}
}));
let $__builder1 = SumResultRow(("" + ("\\(1 + ") + ((n > 3) ? "2 + \\dots" : ((n === 3) ? "2" : "")) + ((n > 2) ? " + " : "") + rt.int(n) + ("\\)")), ("" + ("= ") + rt.int(Math.trunc((n * (n + 1)) / 2))), rt.color.success);
let $__builder2 = SeqSlider(rt.text("Letzte Zahl n", "Last number n"), ("" + rt.int(n)), rt.binding(self, "count"), new rt.Range(2, 12, true));
let $__builder3 = SeqStatus((odd ? SeqStatus_Mood.neutral : SeqStatus_Mood.good), (odd ? rt.text(("" + rt.int(pairs) + (" ") + ((pairs === 1) ? "Paar" : "Paare") + (" mit der Summe ") + rt.int((n + 1)) + (". Die ") + rt.int(middle) + (" in der Mitte bleibt allein: ") + rt.int(pairs) + (" · ") + rt.int((n + 1)) + (" + ") + rt.int(middle) + (" = ") + rt.int(Math.trunc((n * (n + 1)) / 2)) + "."), ("" + rt.int(pairs) + (" ") + ((pairs === 1) ? "pair" : "pairs") + (" with sum ") + rt.int((n + 1)) + (". The ") + rt.int(middle) + (" in the middle is left alone: ") + rt.int(pairs) + (" · ") + rt.int((n + 1)) + (" + ") + rt.int(middle) + (" = ") + rt.int(Math.trunc((n * (n + 1)) / 2)) + ".")) : rt.text(("" + rt.int(pairs) + (" ") + ((pairs === 1) ? "Paar" : "Paare") + (" mit der Summe ") + rt.int((n + 1)) + (", nichts bleibt übrig: ") + rt.int(pairs) + (" · ") + rt.int((n + 1)) + (" = ") + rt.int(Math.trunc((n * (n + 1)) / 2)) + "."), ("" + rt.int(pairs) + (" ") + ((pairs === 1) ? "pair" : "pairs") + (" with sum ") + rt.int((n + 1)) + (", nothing is left over: ") + rt.int(pairs) + (" · ") + rt.int((n + 1)) + (" = ") + rt.int(Math.trunc((n * (n + 1)) / 2)) + "."))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3);
}));
return $__builder0$2;
}
export const SumGeoVisual = rt.struct("SumGeoVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "last", w: 'State', d: () => 4.0 }, { n: "subtracted", w: 'State', d: () => false }], { body: (self) => SumGeoVisual_body(self) });
export function SumGeoVisual_power(choice, i) {
let base = ((choice === 0) ? 3 : 2);
let value = rt.seq.reduce(new rt.Range(0, Math.max(0, i), false), 1, ((product, _u) => (product * base)));
return (((choice === 2) && (i > 0)) ? ("" + ("1/") + rt.int(value)) : ("" + rt.int(value)));
}
export function SumGeoVisual_body(self) {
let kind = Math.min(2, Math.max(0, self.choice));
let n = Math.min(5, Math.max(1, Math.trunc(rt.round(self.last))));
let done = self.subtracted;
let factor = rt.seq.at(["3", "2", "½"], kind);
let upperRest = ((kind === 2) ? SeqColor_good() : SeqColor_bad());
let lowerRest = ((kind === 2) ? SeqColor_bad() : SeqColor_good());
let $__builder0$2 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(q = 3\\)", "\\(q = 2\\)", "\\(q = \\frac{1}{2}\\)"], rt.binding(self, "choice"));
let $__builder1 = SeqPlot(142, rt.text(("" + ("Obere Zeile S, untere Zeile ") + factor + (" mal S, um einen Platz verschoben")), ("" + ("Upper row S, lower row ") + factor + (" times S, shifted by one place"))), ((context, size) => {
let left = 46;
let step = (((size.width - left) - 6) / (n + 2));
let box = rt.size(Math.min(46, (step - 4)), 34);
let upper = 44; let lower = 98;
Ctx_seqLabel(context, "S", rt.point(12, upper), rt.unit.leading, rt.color.ink, 15, true);
Ctx_seqLabel(context, ("" + factor + (" · S")), rt.point(8, lower), rt.unit.leading, rt.color.ink, 15, true);
$L1: for (const i of rt.iter(new rt.Range(0, (n + 1), true))) {

let x = (left + ((i + 0.5) * step));
let text = SumGeoVisual_power(kind, i);
let shared = ((i > 0) && (i <= n));
let faded = (done && shared);
let font = ((rt.seq.count(text) > 3) ? 12 : 15);
if ((i <= n)) {
sumCell(context, text, rt.point(x, upper), box, (faded ? rt.alpha(rt.color.tertiary, 0.12) : (done ? rt.alpha(upperRest, 0.35) : rt.alpha(SeqColor_point(), 0.25))), (faded ? rt.color.tertiary : rt.color.ink), font);
}
if ((i > 0)) {
sumCell(context, text, rt.point(x, lower), box, (faded ? rt.alpha(rt.color.tertiary, 0.12) : (done ? rt.alpha(lowerRest, 0.35) : rt.alpha(SeqColor_point(), 0.25))), (faded ? rt.color.tertiary : rt.color.ink), font);
}
if (faded) {
Ctx_seqLine(context, rt.point(((x + (box.width / 2)) - 4), (upper - 14)), rt.point(((x - (box.width / 2)) + 4), (lower + 14)), rt.color.tertiary, 1.5);
}
}
}));
let $__builder2 = SeqSlider(rt.text("Letzter Exponent n", "Last exponent n"), ("" + rt.int(n)), rt.binding(self, "last"), new rt.Range(1, 5, true));
let $__builder3 = SeqButton((done ? rt.text("Beide Zeilen zeigen", "Show both rows") : rt.text("Zeilen abziehen", "Subtract the rows")), (done ? "arrow.uturn.backward" : "minus"), undefined, (() => (self.subtracted = !self.subtracted)));
let $__builder4 = SeqStatus((done ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (done ? SumGeoVisual_result(self, kind, n) : rt.text(("" + ("Jede Zahl der oberen Zeile, mal ") + factor + (", steht unten einen Platz weiter rechts. Welche Zahlen kommen in beiden Zeilen vor?")), ("" + ("Each number in the upper row, times ") + factor + (", appears below one place further right. Which numbers occur in both rows?")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "success", self.subtracted, ((_u, now) => now));
return $__builder0$2;
}
export function SumGeoVisual_result(self, kind, n) {
let base = ((kind === 0) ? 3 : 2);
let top = rt.seq.reduce(new rt.Range(0, n, true), 1, ((product, _u) => (product * base)));
$W2: { const $s1 = kind;
if (rt.eq(0, $s1)) {
return rt.text(("" + ("3 · S − S = ") + rt.int(top) + (" − 1 = ") + rt.int((top - 1)) + (". Das sind zwei S, also ist S = ") + rt.int(Math.trunc((top - 1) / 2)) + "."), ("" + ("3 · S − S = ") + rt.int(top) + (" − 1 = ") + rt.int((top - 1)) + (". That is two S, so S = ") + rt.int(Math.trunc((top - 1) / 2)) + "."));
break $W2; }
if (rt.eq(1, $s1)) {
return rt.text(("" + ("2 · S − S = ") + rt.int(top) + (" − 1. Das ist genau ein S, also ist S = ") + rt.int((top - 1)) + "."), ("" + ("2 · S − S = ") + rt.int(top) + (" − 1. That is exactly one S, so S = ") + rt.int((top - 1)) + "."));
break $W2; }
{
return rt.text(("" + ("Hier ist die obere Zeile größer: S − ½ · S = 1 − 1/") + rt.int(top) + (" = ") + rt.int((top - 1)) + ("/") + rt.int(top) + (". Das ist ein halbes S, also ist S = ") + rt.int((top - 1)) + ("/") + rt.int(Math.trunc(top / 2)) + "."), ("" + ("Here the upper row is larger: S − ½ · S = 1 − 1/") + rt.int(top) + (" = ") + rt.int((top - 1)) + ("/") + rt.int(top) + (". That is half of S, so S = ") + rt.int((top - 1)) + ("/") + rt.int(Math.trunc(top / 2)) + "."));
break $W2; }
}
}
export const SumChooseVisual = rt.struct("SumChooseVisual", 'view', [{ n: "picked", w: 'State', d: () => [] }, { n: "found", w: 'State', d: () => rt.set([]) }], { body: (self) => SumChooseVisual_body(self) });
export const SumChooseVisual_names = rt.lazy(() => ["A", "B", "C", "D", "E"]);
export const SumChooseVisual_all = rt.lazy(() => [[0, 1, 2], [0, 1, 3], [0, 1, 4], [0, 2, 3], [0, 2, 4], [0, 3, 4], [1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4]]);
export const SumChooseVisual_orders = rt.lazy(() => [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]);
export function SumChooseVisual_word(books) {
return rt.seq.joined(rt.seq.map(books, (($0) => (rt.seq.contains(rt.seq.indices(SumChooseVisual_names()), $0) ? rt.seq.at(SumChooseVisual_names(), $0) : ""))), " ");
}
export function SumChooseVisual_tap(self, book) {
if (rt.seq.contains(self.picked, book)) {
(self.picked = rt.seq.removeAllWhere(self.picked, (($0) => ($0 === book))));
} else if ((rt.seq.count(self.picked) >= 3)) {
self.picked = [book];
} else {
(self.picked = rt.seq.append(self.picked, book));
if ((rt.seq.count(self.picked) === 3)) {
(($t1) => (self.found = $t1[0], $t1[1]))(rt.sets.insert(self.found, rt.seq.sorted(self.picked)));
}
}
}
export function SumChooseVisual_body(self) {
let chosen = rt.seq.sorted(self.picked);
let full = (rt.seq.count(chosen) === 3);
let columns = rt.seq.repeat(rt.v.gridItem(null, 6), 3);
let $__builder0$11 = rt.v.hapticWhen(rt.v.haptic(SeqCard((() => {
let $__builder0$4 = rt.v.hstack(1, 8, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(SumChooseVisual_names()), (($k1) => $k1), ((book) => {
let isIn = rt.seq.contains(chosen, book);
let $__builder0$2 = rt.v.a11yTraits(rt.v.a11yLabel(rt.v.button((() => rt.animate(null, (() => SumChooseVisual_tap(self, book)))), (() => {
let $__builder0 = rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.text(rt.seq.at(SumChooseVisual_names(), book)), rt.appFont(20, "bold")), (isIn ? rt.color.navy : rt.color.ink)), undefined, undefined, Infinity, 72), rt.v.fill(rt.v.rounded(7), (isIn ? rt.color.brandYellow : rt.alpha(SeqColor_point(), 0.22))));
return $__builder0;
})), rt.text(("" + ("Buch ") + rt.seq.at(SumChooseVisual_names(), book)), ("" + ("Book ") + rt.seq.at(SumChooseVisual_names(), book)))), (isIn ? "selected" : []));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder1$2 = rt.v.background(rt.v.padAll(rt.v.vstack(0, 8, (() => {
let $__builder0$5 = rt.v.color(rt.v.font(rt.v.text(rt.text("Reihenfolgen beim Einpacken", "Orders when packing")), rt.appFont(13, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.lazyGrid(columns, undefined, 6, undefined, (() => {
let $__builder0$7 = rt.v.each(rt.seq.indices(SumChooseVisual_orders()), (($k2) => $k2), ((index) => {
let $__builder0$6 = rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.text((full ? SumChooseVisual_word(rt.seq.map(rt.seq.at(SumChooseVisual_orders(), index), (($0) => rt.seq.at(chosen, $0)))) : "?")), rt.appFont(15, "bold")), (full ? rt.color.ink : rt.color.tertiary)), undefined, undefined, Infinity, 30), rt.v.fill(rt.v.rounded(8), (full ? rt.alpha(SeqColor_point(), 0.18) : rt.alpha(rt.color.tertiary, 0.1))));
return $__builder0$6;
}));
return $__builder0$7;
}));
let $__builder2 = rt.v.pad(rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Gefundene Auswahlen: ") + rt.int(rt.seq.count(self.found)) + (" von 10")), ("" + ("Selections found: ") + rt.int(rt.seq.count(self.found)) + (" of 10")))), rt.appFont(13, "semibold")), rt.color.secondary), "top", 4);
let $__builder3 = rt.v.lazyGrid(rt.seq.repeat(rt.v.gridItem(null, 6), 5), undefined, 6, undefined, (() => {
let $__builder0$9 = rt.v.each(SumChooseVisual_all(), (($k3) => $k3), ((selection) => {
let known = rt.seq.contains(self.found, selection);
let $__builder0$8 = rt.v.background(rt.v.flex(rt.v.color(rt.v.font(rt.v.text((known ? SumChooseVisual_word(selection) : "?")), rt.appFont(14, "bold")), (known ? rt.color.ink : rt.color.tertiary)), undefined, undefined, Infinity, 28), rt.v.fill(rt.v.rounded(8), (known ? rt.alpha(SeqColor_good(), ((full && rt.eq(selection, chosen)) ? 0.45 : 0.2)) : rt.alpha(rt.color.tertiary, 0.1))));
return $__builder0$8;
}));
return $__builder0$9;
}));
return rt.v.block($__builder0$5, $__builder1, $__builder2, $__builder3);
})), 12), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$3 = rt.v.hstack(0, 10, (() => {
let $__builder0$10 = SumChooseVisual_status(self, chosen);
let $__builder1$3 = null;
if (((!rt.seq.isEmpty(self.found)) || (!rt.seq.isEmpty(self.picked)))) {
let $__builder2$2 = SeqResetButton((() => {
self.picked = [];
self.found = rt.set([]);
}));
let $__builder3$2 = $__builder2$2;
$__builder1$3 = rt.v.maybe($__builder3$2);
} else {
$__builder1$3 = rt.v.maybe(null);
}
return rt.v.block($__builder0$10, $__builder1$3);
}));
return rt.v.block($__builder0$4, $__builder1$2, $__builder2$3);
})), "selection", self.picked), "success", (rt.seq.count(self.found) === 10), ((_u, now) => now));
return $__builder0$11;
}
export function SumChooseVisual_status(self, chosen) {
if ((rt.seq.count(self.found) === 10)) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Alle 10 gefunden. Von den 60 Reihenfolgen gehören immer 6 zusammen: 60 : 6 = 10.", "All 10 found. Of the 60 orders, 6 always belong together: 60 : 6 = 10."));
}
$W2: { const $s1 = rt.seq.count(chosen);
if (rt.eq(3, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Sechs Reihenfolgen, aber derselbe Kofferinhalt. Das zählt als eine Auswahl. Tippe ein Buch an und such die nächste.", "Six orders, but the same contents. That counts as one selection. Tap a book and look for the next one."));
break $W2; }
if (rt.eq(2, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Noch ein Buch.", "One more book."));
break $W2; }
if (rt.eq(1, $s1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Noch zwei Bücher.", "Two more books."));
break $W2; }
{
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Tippe drei Bücher an.", "Tap three books."));
break $W2; }
}
}
