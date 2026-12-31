// Erzeugt mit `npm run port-visuals` aus LessonFloatingVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqButton, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqResetButton, SeqScale, SeqScale_point, SeqScale_x_2, SeqScale_y_2, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function flPower(n) {
let table = rt.dict([["-", "⁻"], ["0", "⁰"], ["1", "¹"], ["2", "²"], ["3", "³"], ["4", "⁴"], ["5", "⁵"], ["6", "⁶"], ["7", "⁷"], ["8", "⁸"], ["9", "⁹"]]);
return rt.seq.joined(rt.seq.map(rt.int(n), (($0) => (rt.dictGet(table, $0) ?? ""))));
}
export function flComma(text) {
return text.replaceAll(".", rt.text(",", "."));
}
export function flParts(value, digits) {
if (!(Number.isFinite(value) && !rt.eq(value, 0))) {
return null;
}
let text = rt.format(("" + ("%.") + rt.int(Math.max(0, (digits - 1))) + "e"), ...[value]);
let parts = rt.seq.split(text, "e");
let $c1, exponent; if (!((rt.seq.count(parts) === 2) && ($c1 = parseInt(rt.seq.at(parts, 1), undefined), true) && $c1 != null && (exponent = $c1, true))) {
return null;
}
return [flComma(rt.seq.at(parts, 0)), exponent];
}
export function flScientific(value, digits = 2) {
let $c1, parts; if (!(($c1 = flParts(value, digits), true) && $c1 != null && (parts = $c1, true))) {
return "0";
}
return ((parts[1] === 0) ? parts[0] : ((parts[0] + " · 10") + flPower(parts[1])));
}
export const FlDigit = rt.struct("FlDigit", 'view', [{ n: "text" }, { n: "color" }, { n: "filled", d: () => true }, { n: "width", d: () => 32 }], { body: (self) => FlDigit_body(self) });
export function FlDigit_body(self) {
let $__builder0 = rt.v.background(rt.v.frame(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.text), rt.appFont(19, "bold"))), (self.filled ? rt.color.white : self.color)), self.width, 38), rt.v.fill(rt.v.rounded(8), (self.filled ? self.color : rt.alpha(self.color, 0.14))));
return $__builder0;
}
export const FlRow = rt.struct("FlRow", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => FlRow_body(self) });
export function FlRow_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(17, "bold"))), self.color), 1), 0.7);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const FlGongVisual = rt.struct("FlGongVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "count", w: 'State', d: () => 0 }], { body: (self) => FlGongVisual_body(self) });
export const FlGongVisual_steps = rt.lazy(() => [0.1, 0.2, 0.25, 0.125]);
export function FlGongVisual_sum(step, count) {
let total = 0.0;
$L2: for (const $i1 of rt.iter(new rt.Range(0, Math.max(0, count), false))) {

(total = (total + step));
}
return total;
}
export function FlGongVisual_limit(step) {
let exact = Math.trunc(rt.round((1 / step)));
return ((FlGongVisual_sum(step, exact) === 1) ? exact : (exact + 1));
}
export function FlGongVisual_body(self) {
let step = rt.seq.at(FlGongVisual_steps(), Math.min(Math.max(self.choice, 0), (rt.seq.count(FlGongVisual_steps()) - 1)));
let limit = FlGongVisual_limit(step);
let now = Math.min(Math.max(self.count, 0), limit);
let value = FlGongVisual_sum(step, now);
let rings = (value === 1);
let stepText = rt.seqNumber(step, 3);
let $__builder0$4 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(FlGongVisual_steps(), (($0) => ("+ " + rt.seqNumber($0, 3)))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.count = 0;
}) }));
let $__builder1 = SeqPlot(92, (rt.text("Zeitstrahl von 0 bis 1, der Zähler steht bei ", "Timeline from 0 to 1, the counter shows ") + flComma(("" + rt.dbl(value)))), ((context, size) => {
let scale = SeqScale(new rt.Range(0, 1.25, true), new rt.Range(0, 1, true), size, 18);
let y = (size.height * 0.52);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 0), y), rt.point(SeqScale_x_2(scale, 1.25), y), rt.color.tertiary, 3);
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 1), (y - 24)), rt.point(SeqScale_x_2(scale, 1), (y + 14)), SeqColor_good(), 3);
Ctx_seqLabel(context, "Gong", rt.point(SeqScale_x_2(scale, 1), 12), undefined, SeqColor_good(), 13, true);
Ctx_seqLabel(context, "0", rt.point(SeqScale_x_2(scale, 0), (size.height - 14)), undefined, undefined, 13);
Ctx_seqLabel(context, "1", rt.point(SeqScale_x_2(scale, 1), (size.height - 14)), undefined, undefined, 13);
$L1: for (const n of rt.iter(new rt.Range(0, now, true))) {

let x = SeqScale_x_2(scale, FlGongVisual_sum(step, n));
Ctx_seqDot(context, rt.point(x, y), ((n === now) ? (rings ? SeqColor_good() : SeqColor_marker()) : SeqColor_point()), ((n === now) ? 7 : 4));
}
}));
let $__builder2 = rt.v.a11yChildren(rt.v.vstack(0, 2, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Zähler nach ") + rt.int(now) + (" Schritten")), ("" + ("Counter after ") + rt.int(now) + (" steps")))), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.minScale(rt.v.lineLimit(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(((now === 0) ? "0" : flComma(("" + rt.dbl(value))))), rt.appFont(26, "display"))), (rings ? rt.color.success : rt.color.ink)), 1), 0.6);
return rt.v.block($__builder0$2, $__builder1$2);
})), "combine");
let $__builder3$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$3 = SeqButton((("+ " + stepText) + " s"), "timer", (now < limit), (() => self.count = Math.min((now + 1), limit)));
let $__builder1$3 = SeqButton(rt.text("Durchlaufen", "Run"), "forward.fill", (now < limit), (() => self.count = limit));
let $__builder2$2 = null;
if ((now > 0)) {
let $__builder3 = SeqResetButton((() => self.count = 0));
let $__builder4 = $__builder3;
$__builder2$2 = rt.v.maybe($__builder4);
} else {
$__builder2$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$3, $__builder2$2);
}));
let $__builder4$2 = SeqStatus((rings ? SeqStatus_Mood.good : ((now === limit) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), (rings ? rt.text(("" + ("Gong. Mit ") + stepText + (" trifft der Zähler genau die 1.")), ("" + ("Gong. With ") + stepText + (" the counter hits exactly 1."))) : ((now === limit) ? rt.text("Kein Gong. Nach zehn Schritten stand dort 0,9999999999999999, und jetzt ist die 1 vorbei.", "No gong. After ten steps it read 0.9999999999999999, and now the 1 has passed.") : (((self.choice === 0) && (now === 3)) ? rt.text("Schau auf die letzte Stelle: Woher kommt die 4?", "Look at the last digit: where does the 4 come from?") : rt.text("Der Gong klingt nur, wenn der Zähler genau 1 zeigt. Lass ihn laufen und probiere alle vier Schritte.", "The gong only sounds if the counter shows exactly 1. Let it run and try all four steps.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2, $__builder4$2);
})), "success", rings, ((_u, on) => on));
return $__builder0$4;
}
export const FlRoundVisual = rt.struct("FlRoundVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "digits", w: 'State', d: () => 3.0 }], { body: (self) => FlRoundVisual_body(self) });
export const FlRoundVisual_Item = rt.struct("FlRoundVisual_Item", 'plain', [{ n: "title" }, { n: "plain" }, { n: "digits" }, { n: "exponent" }, { n: "value" }]);
export const FlRoundVisual_items = rt.lazy(() => [FlRoundVisual_Item("\\(\\pi\\)", "π", 31415926, 0, Math.PI), FlRoundVisual_Item("\\(1234\\)", "1234", 12340000, 3, 1234), FlRoundVisual_Item("\\(0{,}012345\\)", "0,012345", 12345000, (-2), 0.012345), FlRoundVisual_Item("\\(\\frac{2}{3}\\)", "2/3", 66666666, (-1), (2.0 / 3.0))]);
export function FlRoundVisual_rounded(item, t) {
let unit = 1;
$L2: for (const $i1 of rt.iter(new rt.Range(0, (8 - t), false))) {

(unit = (unit * 10));
}
let kept = Math.trunc((item.digits + Math.trunc(unit / 2)) / unit);
return [kept, item.exponent];
}
export function FlRoundVisual_errors(item, t) {
let r = FlRoundVisual_rounded(item, t);
let value = (r[0] * Math.pow(10, ((r[1] - t) + 1)));
let difference = Math.abs((value - item.value));
let absolute = ((difference < (1e-12 * item.value)) ? 0 : difference);
return [absolute, (absolute / item.value)];
}
export function FlRoundVisual_body(self) {
let index = Math.min(Math.max(self.choice, 0), (rt.seq.count(FlRoundVisual_items()) - 1));
let item = rt.seq.at(FlRoundVisual_items(), index);
let t = Math.min(Math.max(Math.trunc(self.digits), 1), 6);
let all = rt.seq.map(FlRoundVisual_items(), (($0) => FlRoundVisual_errors($0, t)));
let error = rt.seq.at(all, index);
let shown = rt.seq.map(rt.int(item.digits), ((c) => c));
let text = rt.int(FlRoundVisual_rounded(item, t)[0]);
let mantissa = ((t === 1) ? text : rt.seq.concat(rt.seq.concat(rt.seq.prefix(text, 1), rt.text(",", ".")), rt.seq.dropFirst(text)));
let eps = (0.5 * Math.pow(10, (1 - t)));
let $__builder0$4 = SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(FlRoundVisual_items(), (() => { let $kp$ = (($k1) => $k1.title); return (($0$2) => rt.kp($kp$, $0$2)); })()), rt.binding(self, "choice"));
let $__builder1$2 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.flex(rt.v.hstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(shown), (($k2) => $k2), ((i) => {
let $__builder0$2 = FlDigit(rt.seq.at(shown, i), ((i < t) ? SeqColor_point() : SeqColor_bad()), (i < t), 30);
let $__builder1 = null;
if ((i === 0)) {
let $__builder2 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(rt.text(",", ".")), rt.appFont(20, "bold")), rt.color.ink), 5);
let $__builder3 = $__builder2;
$__builder1 = rt.v.maybe($__builder3);
} else {
$__builder1 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1);
}));
return $__builder0$3;
})), undefined, undefined, Infinity), "ignore"), rt.text(("" + ("Mantisse, ") + rt.int(t) + (" Ziffern werden gespeichert")), ("" + ("Mantissa, ") + rt.int(t) + (" digits are stored"))));
let $__builder2$2 = FlRow((("rd(" + ((index === 2) ? rt.seqNumber(0.012345, 6) : item.plain)) + ")"), ((mantissa + " · 10") + flPower(item.exponent)), SeqColor_point());
let $__builder3$2 = SeqPlot(128, rt.text(("" + ("Absoluter Fehler ") + flScientific(error[0]) + (", relativer Fehler ") + flScientific(error[1])), ("" + ("Absolute error ") + flScientific(error[0]) + (", relative error ") + flScientific(error[1]))), ((context, size) => {
let scale = SeqScale(new rt.Range((-8), 3, true), new rt.Range(0, 1, true), size, 62);
let top = 30; let low = 78;
$L3: for (const k of rt.iter([(-8), (-6), (-4), (-2), 0, 2])) {

let x = SeqScale_x_2(scale, k);
Ctx_seqLine(context, rt.point(x, 10), rt.point(x, (size.height - 22)), rt.alpha(rt.color.tertiary, 0.25), 1);
Ctx_seqLabel(context, ("10" + flPower(k)), rt.point(x, (size.height - 11)));
}
Ctx_seqLabel(context, rt.text("absolut", "absolute"), rt.point(8, top), rt.unit.leading, undefined, 13, true);
Ctx_seqLabel(context, rt.text("relativ", "relative"), rt.point(8, low), rt.unit.leading, undefined, 13, true);
let bound = SeqScale_x_2(scale, Math.log10(eps));
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(scale.left, (low - 20), Math.max(0, (bound - scale.left)), 40)), rt.alpha(SeqColor_good(), 0.18));
Ctx_seqLine(context, rt.point(bound, (low - 20)), rt.point(bound, (low + 20)), SeqColor_good(), 2);
$L4: for (const order of rt.iter(rt.seq.concat(rt.seq.filter(rt.seq.indices(all), (($0$3) => ($0$3 !== index))), [index]))) {

let e = rt.seq.at(all, order); let active = (order === index);
if (!((e[0] > 0))) {
continue $L4;
}
let color = (active ? SeqColor_bad() : rt.color.tertiary);
Ctx_seqDot(context, rt.point(SeqScale_x_2(scale, Math.log10(e[0])), top), color, (active ? 7 : 4.5));
Ctx_seqDot(context, rt.point(SeqScale_x_2(scale, Math.log10(e[1])), low), color, (active ? 7 : 4.5));
}
}));
let $__builder4 = FlRow(rt.text("Absoluter Fehler", "Absolute error"), flScientific(error[0]));
let $__builder5 = FlRow(rt.text("Relativer Fehler", "Relative error"), flScientific(error[1]), SeqColor_bad());
let $__builder6 = SeqSlider(rt.text("Gespeicherte Ziffern t", "Stored digits t"), ("" + ("t = ") + rt.int(t)), rt.binding(self, "digits"), new rt.Range(1, 6, true));
let $__builder7 = SeqStatus(((error[0] === 0) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((error[0] === 0) ? rt.text(("" + ("Kein Fehler: Mit ") + rt.int(t) + (" Ziffern ist diese Zahl eine Maschinenzahl.")), ("" + ("No error: with ") + rt.int(t) + (" digits this number is a machine number."))) : rt.text("Graue Punkte sind die anderen Zahlen. Oben liegen sie weit verstreut, unten bleiben alle im grünen Bereich.", "Grey dots are the other numbers. On top they are widely scattered, below they all stay in the green area.")));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4, $__builder5, $__builder6, $__builder7);
}));
return $__builder0$4;
}
export const FlLineVisual = rt.struct("FlLineVisual", 'view', [{ n: "measure", w: 'State', d: () => 0 }, { n: "x", w: 'State', d: () => 1.4 }], { body: (self) => FlLineVisual_body(self) });
export function FlLineVisual_gap(x) {
return ((x < 2) ? 0.25 : ((x < 4) ? 0.5 : 1));
}
export function FlLineVisual_nearest(x) {
return (rt.round((x / FlLineVisual_gap(x))) * FlLineVisual_gap(x));
}
export function FlLineVisual_error(x, relative) {
let e = Math.abs((FlLineVisual_nearest(x) - x));
return (relative ? (e / x) : e);
}
export const FlLineVisual_machine = rt.lazy(() => [1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8]);
export function FlLineVisual_body(self) {
let relative = (self.measure === 1);
let now = Math.min(Math.max(self.x, 1), 8);
let near = FlLineVisual_nearest(now); let gap = FlLineVisual_gap(now);
let absolute = Math.abs((near - now)); let share = (absolute / now);
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqPlot(236, rt.text(("" + ("Zahlenstrahl von 1 bis 8, x gleich ") + rt.seqNumber(now) + (" wird auf ") + rt.seqNumber(near) + (" gerundet")), ("" + ("Number line from 1 to 8, x equal to ") + rt.seqNumber(now) + (" is rounded to ") + rt.seqNumber(near))), ((context, size) => {
let scale = SeqScale(new rt.Range(0.8, 8.2, true), new rt.Range(0, 1, true), size);
let line = 50; let bottom = (size.height - 24); let top = 116;
$L1: for (const value of rt.iter([1.0, 2, 4, 8])) {

Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, value), line), rt.point(SeqScale_x_2(scale, value), bottom), rt.alpha(rt.color.tertiary, 0.45), 1, true);
Ctx_seqLabel(context, rt.seqNumber(value), rt.point(SeqScale_x_2(scale, value), (size.height - 11)), undefined, undefined, 13, true);
}
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, 1), line), rt.point(SeqScale_x_2(scale, 8), line), rt.color.tertiary, 2);
$L2: for (const value$2 of rt.iter(FlLineVisual_machine())) {

Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, value$2), (line - 9)), rt.point(SeqScale_x_2(scale, value$2), (line + 9)), SeqColor_point(), 3);
}
Ctx_seqLine(context, rt.point(SeqScale_x_2(scale, now), line), rt.point(SeqScale_x_2(scale, near), line), SeqColor_bad(), 6);
Ctx_seqDot(context, rt.point(SeqScale_x_2(scale, near), line), SeqColor_good(), 7);
Ctx_seqDot(context, rt.point(SeqScale_x_2(scale, now), line), SeqColor_marker(), 6);
Ctx_seqLabel(context, "x", rt.point(SeqScale_x_2(scale, now), (line - 22)), undefined, rt.color.ink, 15, true);
let peak = (relative ? 0.15 : 0.6);
function height(e) {
return (bottom - ((bottom - top) * (e / peak)));
}
Ctx_seqLabel(context, (relative ? rt.text("relativer Fehler", "relative error") : rt.text("absoluter Fehler", "absolute error")), rt.point(scale.left, 92), rt.unit.leading, undefined, 13, true);
$L3: for (const tick of rt.iter((relative ? [0, 0.125] : [0, 0.25, 0.5]))) {

let y = height(tick);
Ctx_seqLine(context, rt.point(scale.left, y), rt.point((size.width - 8), y), ((relative && (tick > 0)) ? SeqColor_good() : rt.alpha(rt.color.tertiary, 0.3)), ((relative && (tick > 0)) ? 2 : 1), (relative && (tick > 0)));
Ctx_seqLabel(context, rt.seqNumber(tick, 3), rt.point((scale.left - 4), y), rt.unit.trailing, undefined, 10);
}
if (relative) {
Ctx_seqLabel(context, "eps", rt.point((size.width - 14), (height(0.125) - 10)), rt.unit.trailing, SeqColor_good(), 13, true);
}
let curve = rt.paths.empty();
$L4: for (const k of rt.iter(new rt.Range(0, 700, true))) {

let v = (1 + (k / 100));
let p = rt.point(SeqScale_x_2(scale, v), height(FlLineVisual_error(v, relative)));
if ((k === 0)) {
(curve = rt.paths.move(curve, p));
} else {
(curve = rt.paths.line(curve, p));
}
}
rt.ctx.stroke(context, curve, SeqColor_bad(), rt.strokeStyle(2, undefined, "round"));
Ctx_seqDot(context, rt.point(SeqScale_x_2(scale, now), height(FlLineVisual_error(now, relative))), SeqColor_marker(), 6);
}));
let $__builder1 = SeqChips([rt.text("absolut", "absolute"), rt.text("relativ", "relative")], rt.binding(self, "measure"));
let $__builder2 = SeqSlider(rt.text("Zahl x", "Number x"), ("x = " + rt.seqNumber(now, 2, true)), rt.binding(self, "x"), new rt.Range(1, 8, true), 0.05);
let $__builder3 = FlRow("rd(x)", rt.seqNumber(near), SeqColor_good());
let $__builder4 = FlRow(rt.text("Fehler", "Error"), ((((rt.text("absolut ", "absolute ") + rt.seqNumber(absolute)) + rt.text(", relativ ", ", relative ")) + rt.seqNumber((share * 100), 1)) + " %"), SeqColor_bad());
let $__builder5 = SeqStatus((relative ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), (relative ? rt.text("Relativ wiederholt sich in jedem Abschnitt dasselbe Bild. Kein Zacken überschreitet eps = 0,125.", "In relative terms the same picture repeats in every section. No spike exceeds eps = 0.125.") : rt.text(("" + ("Die Lücke ist hier ") + rt.seqNumber(gap) + (". In jedem Abschnitt verdoppelt sie sich, und mit ihr der größte absolute Fehler.")), ("" + ("The gap here is ") + rt.seqNumber(gap) + (". It doubles in every section, and so does the largest absolute error.")))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
export const FlDoubleVisual = rt.struct("FlDoubleVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "count", w: 'State', d: () => 0 }], { body: (self) => FlDoubleVisual_body(self) });
export const FlDoubleVisual_Item = rt.struct("FlDoubleVisual_Item", 'plain', [{ n: "title" }, { n: "top" }, { n: "bottom" }, { n: "result" }]);
export const FlDoubleVisual_items = rt.lazy(() => [FlDoubleVisual_Item("\\(0{,}375\\)", 3, 8, "\\((0{,}011)_2\\)"), FlDoubleVisual_Item("\\(0{,}1\\)", 1, 10, "\\((0{,}0\\overline{0011})_2\\)"), FlDoubleVisual_Item("\\(0{,}7\\)", 7, 10, "\\((0{,}1\\overline{0110})_2\\)"), FlDoubleVisual_Item("\\(\\frac{1}{3}\\)", 1, 3, "\\((0{,}\\overline{01})_2\\)")]);
export const FlDoubleVisual_Row = rt.struct("FlDoubleVisual_Row", 'plain', [{ n: "start" }, { n: "digit" }, { n: "rest" }]);
export function FlDoubleVisual_rows(item) {
let out = []; let seen = rt.set([]); let rest = item.top;
$L1: while ((rest !== 0) && (!rt.seq.contains(seen, rest)) && (rt.seq.count(out) < 12)) {

(($t2) => (seen = $t2[0], $t2[1]))(rt.sets.insert(seen, rest));
let doubled = (2 * rest);
(out = rt.seq.append(out, FlDoubleVisual_Row(rest, Math.trunc(doubled / item.bottom), (doubled % item.bottom))));
rest = (doubled % item.bottom);
}
return out;
}
export function FlDoubleVisual_text(top, bottom) {
if (((top % bottom) === 0)) {
return ("" + rt.int(Math.trunc(top / bottom)));
}
return ((bottom === 3) ? ("" + rt.int(top) + ("/3")) : rt.seqNumber((top / bottom), 4));
}
export function FlDoubleVisual_body(self) {
let item = rt.seq.at(FlDoubleVisual_items(), Math.min(Math.max(self.choice, 0), (rt.seq.count(FlDoubleVisual_items()) - 1)));
let rows = FlDoubleVisual_rows(item);
let shown = [...rt.iter(rt.seq.prefix(rows, Math.max(0, self.count)))];
let done = (rt.seq.count(shown) === rt.seq.count(rows));
let finite = rt.eq(rt.opt(rt.seq.last(rows), ($o1) => $o1.rest), 0);
let again = ((done && (!finite)) ? rt.opt(rt.seq.last(rows), ($o2) => $o2.rest) : null);
let $__builder0$9 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(FlDoubleVisual_items(), (() => { let $kp$ = (($k3) => $k3.title); return (($0) => rt.kp($kp$, $0)); })()), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.count = 0;
}) }));
let $__builder1$2 = rt.v.a11yChildren(rt.v.hstack(undefined, 5, (() => {
let $__builder0$2 = FlDigit(("0" + rt.text(",", ".")), rt.color.tertiary, false, 34);
let $__builder1 = rt.v.each(rt.seq.indices(shown), (($k4) => $k4), ((i) => {
let $__builder0$3 = FlDigit(("" + rt.int(rt.seq.at(shown, i).digit)), SeqColor_point(), undefined, 34);
return $__builder0$3;
}));
let $__builder2 = null;
if ((!done)) {
let $__builder3 = FlDigit("?", SeqColor_marker(), false, 34);
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe($__builder4);
} else {
$__builder2 = rt.v.maybe(null);
}
let $__builder5 = null;
if (!rt.eq(again, null)) {
let $__builder6 = rt.v.color(rt.v.font(rt.v.label("…"), rt.appFont(20, "bold")), SeqColor_bad());
let $__builder7 = $__builder6;
$__builder5 = rt.v.maybe($__builder7);
} else {
$__builder5 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1, $__builder2, $__builder5);
})), "combine");
let $__builder2$2 = null;
if ((!rt.seq.isEmpty(shown))) {
let $__builder3$3 = rt.v.background(rt.v.padAll(rt.v.vstack(undefined, 6, (() => {
let $__builder0$6 = rt.v.each(rt.seq.indices(shown), (($k5) => $k5), ((i$2) => {
let row = rt.seq.at(shown, i$2);
let $__builder0$5 = rt.v.a11yChildren(rt.v.tabular(rt.v.font(rt.v.hstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.color(rt.v.text(("2 · " + FlDoubleVisual_text(row.start, item.bottom))), (rt.eq(row.start, again) ? SeqColor_bad() : rt.color.ink));
let $__builder1$3 = rt.v.color(rt.v.text(("= " + FlDoubleVisual_text((2 * row.start), item.bottom))), rt.color.ink);
let $__builder2$3 = rt.v.spacer(4);
let $__builder3$2 = rt.v.color(rt.v.text(rt.text(("" + ("Ziffer ") + rt.int(row.digit)), ("" + ("digit ") + rt.int(row.digit)))), SeqColor_point());
let $__builder4$2 = rt.v.frame(rt.v.color(rt.v.text(("Rest ".replaceAll("Rest", rt.text("Rest", "rest")) + FlDoubleVisual_text(row.rest, item.bottom))), (rt.eq(row.rest, again) ? SeqColor_bad() : rt.color.secondary)), 84, undefined, rt.al.trailing);
return rt.v.block($__builder0$4, $__builder1$3, $__builder2$3, $__builder3$2, $__builder4$2);
})), rt.appFont(16, "semibold"))), "combine");
return $__builder0$5;
}));
return $__builder0$6;
})), 12), rt.v.fill(rt.v.rounded(14), rt.color.headerTint));
let $__builder4$3 = $__builder3$3;
$__builder2$2 = rt.v.maybe($__builder4$3);
} else {
$__builder2$2 = rt.v.maybe(null);
}
let $__builder5$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0$7 = SeqButton(rt.text("Rest verdoppeln", "Double the rest"), "multiply", (!done), (() => self.count = Math.min((rt.seq.count(shown) + 1), rt.seq.count(rows))));
let $__builder1$4 = null;
if ((!rt.seq.isEmpty(shown))) {
let $__builder2$4 = SeqResetButton((() => self.count = 0));
let $__builder3$4 = $__builder2$4;
$__builder1$4 = rt.v.maybe($__builder3$4);
} else {
$__builder1$4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$7, $__builder1$4);
}));
let $__builder6$2 = null;
if (done) {
let $__builder7$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0$8 = rt.v.color(rt.v.font(rt.v.text(rt.text("Ergebnis", "Result")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$5 = rt.v.spacer();
let $__builder2$5 = rt.v.color(rt.v.math(item.result, 19, true), rt.color.ink);
return rt.v.block($__builder0$8, $__builder1$5, $__builder2$5);
}));
let $__builder8 = $__builder7$2;
$__builder6$2 = rt.v.maybe($__builder8);
} else {
$__builder6$2 = rt.v.maybe(null);
}
let $__builder9 = SeqStatus(((!done) ? SeqStatus_Mood.neutral : (finite ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), ((!done) ? rt.text("Verdopple den Rest. Die Ziffer vor dem Komma wandert in die Reihe.", "Double the rest. The digit before the point moves into the row.") : (finite ? rt.text("Rest 0: Die Entwicklung hört auf. Diese Zahl passt exakt in den Speicher.", "Rest 0: the expansion stops. This number fits into memory exactly.") : rt.text(("" + ("Der Rest ") + FlDoubleVisual_text((again ?? 0), item.bottom) + (" war schon einmal da. Ab hier läuft alles im Kreis, für immer.")), ("" + ("The rest ") + FlDoubleVisual_text((again ?? 0), item.bottom) + (" has appeared before. From here on everything goes in circles, forever."))))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder5$2, $__builder6$2, $__builder9);
})), "light", self.count);
return $__builder0$9;
}
export const FlBitsVisual = rt.struct("FlBitsVisual", 'view', [{ n: "task", w: 'State', d: () => 0 }, { n: "bits", w: 'State', d: () => rt.seq.repeat(false, 8) }], { body: (self) => FlBitsVisual_body(self) });
export const FlBitsVisual_targets = rt.lazy(() => [1.0, 13.0, 0.3]);
export const FlBitsVisual_best = rt.lazy(() => [1.0, 13.0, 0.296875]);
export const FlBitsVisual_neededExponent = rt.lazy(() => [3, 6, 1]);
export function FlBitsVisual_number(bits) {
return rt.seq.reduce(bits, 0, (($0, $1) => ((2 * $0) + ($1 ? 1 : 0))));
}
export function FlBitsVisual_body(self) {
let round = Math.min(Math.max(self.task, 0), (rt.seq.count(FlBitsVisual_targets()) - 1));
let now = ((rt.seq.count(self.bits) === 8) ? self.bits : rt.seq.repeat(false, 8));
let negative = rt.seq.at(now, 0);
let stored = FlBitsVisual_number(rt.seq.at(now, new rt.Range(1, 3, true))); let fraction = FlBitsVisual_number(rt.seq.at(now, new rt.Range(4, 7, true)));
let digits = rt.seq.joined(rt.seq.map(rt.seq.at(now, new rt.Range(4, 7, true)), (($0) => ($0 ? "1" : "0"))));
let special = (stored === 7); let small = (stored === 0);
let exponent = (small ? (-2) : (stored - 3));
let size = (((small ? 0 : 1) + (fraction / 16)) * Math.pow(2, exponent));
let value = (negative ? (-size) : size);
let solved = ((!special) && (value === rt.seq.at(FlBitsVisual_best(), round)));
let $__builder0$5 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(rt.text(("" + ("Aufgabe ") + rt.int((round + 1)) + (" von 3")), ("" + ("Task ") + rt.int((round + 1)) + (" of 3")))), rt.appFont(13, "bold")), rt.color.secondary);
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.font(rt.v.text((((round === 2) ? rt.text("So nah wie möglich an ", "As close as possible to ") : rt.text("Stell ein: ", "Set: ")) + rt.seqNumber(rt.seq.at(FlBitsVisual_targets(), round)))), rt.appFont(16, "bold")), rt.color.ink);
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$3 = rt.v.flex(rt.v.hstack(0, 9, (() => {
let $__builder0$3 = FlBitsVisual_group(self, new rt.Range(0, 0, true), "s", SeqColor_bad(), now);
let $__builder1$2 = FlBitsVisual_group(self, new rt.Range(1, 3, true), "E", SeqColor_point(), now);
let $__builder2$2 = FlBitsVisual_group(self, new rt.Range(4, 7, true), "f", SeqColor_good(), now);
return rt.v.block($__builder0$3, $__builder1$2, $__builder2$2);
})), undefined, undefined, Infinity);
let $__builder2$3 = rt.v.a11yChildren(rt.v.vstack(0, 4, (() => {
let $__builder0$4 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text((special ? "E = 111" : (((((((negative ? "−" : "+") + " (") + (small ? "0" : "1")) + rt.text(",", ".")) + digits) + ")₂ · 2") + flPower(exponent)))), rt.appFont(17, "semibold"))), rt.color.secondary);
let $__builder1$4 = rt.v.color(rt.v.font(rt.v.text((special ? ((fraction === 0) ? (negative ? "−Inf" : "Inf") : "NaN") : ("= " + rt.seqNumber(value, 7)))), rt.appFont(26, "display")), (solved ? rt.color.success : rt.color.ink));
return rt.v.block($__builder0$4, $__builder1$4);
})), "combine");
let $__builder3 = SeqStatus((solved ? SeqStatus_Mood.good : (special ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral)), FlBitsVisual_message(self, round, value, special, small, stored, solved));
let $__builder4 = null;
if (solved) {
let $__builder5 = SeqButton(((round < 2) ? rt.text("Nächste Aufgabe", "Next task") : rt.text("Noch einmal", "Play again")), ((round < 2) ? "arrow.right" : "arrow.counterclockwise"), undefined, (() => {
self.task = ((round < 2) ? (round + 1) : 0);
self.bits = rt.seq.repeat(false, 8);
}));
let $__builder6 = $__builder5;
$__builder4 = rt.v.maybe($__builder6);
} else {
$__builder4 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1$3, $__builder2$3, $__builder3, $__builder4);
})), "success", solved, ((_u, on) => on));
return $__builder0$5;
}
export function FlBitsVisual_message(self, round, value, special, small, stored, solved) {
if (solved) {
return ((round === 2) ? rt.text("Näher geht es nicht. Der nächste Nachbar ist 0,3125 und liegt weiter weg.", "You cannot get closer. The next neighbour is 0.3125 and lies further away.") : rt.text("Stimmt. Die 1 vor dem Komma hast du nie eingestellt, sie ist das versteckte Bit.", "Correct. You never set the 1 before the point, it is the hidden bit."));
}
if (special) {
return rt.text("E = 111 ist reserviert: für unendlich (Inf) und für NaN, „keine Zahl“.", "E = 111 is reserved: for infinity (Inf) and for NaN, “not a number”.");
}
if (small) {
return rt.text("E = 000 ist reserviert: für die Null und für sehr kleine Zahlen mit einer 0 vor dem Komma. Schalte E ein.", "E = 000 is reserved: for zero and for very small numbers with a 0 before the point. Switch on E.");
}
if ((value < 0)) {
return rt.text("Das Vorzeichenbit s steht auf 1, die Zahl ist negativ.", "The sign bit s is 1, so the number is negative.");
}
if ((stored === rt.seq.at(FlBitsVisual_neededExponent(), round))) {
return rt.text(("" + ("E passt schon: Der Exponent ist ") + rt.int(stored) + (" − 3 = ") + rt.int((stored - 3)) + (". Nur die Ziffern hinter dem Komma stimmen noch nicht.")), ("" + ("E is right: the exponent is ") + rt.int(stored) + (" − 3 = ") + rt.int((stored - 3)) + (". Only the digits after the point are not right yet.")));
}
let target = rt.seq.at(FlBitsVisual_targets(), round);
return ((value > target) ? rt.text(("" + ("Zu groß. E ist ") + rt.int(stored) + (", der Exponent also ") + rt.int(stored) + (" − 3 = ") + rt.int((stored - 3)) + "."), ("" + ("Too large. E is ") + rt.int(stored) + (", so the exponent is ") + rt.int(stored) + (" − 3 = ") + rt.int((stored - 3)) + ".")) : rt.text(("" + ("Zu klein. E ist ") + rt.int(stored) + (", der Exponent also ") + rt.int(stored) + (" − 3 = ") + rt.int((stored - 3)) + "."), ("" + ("Too small. E is ") + rt.int(stored) + (", so the exponent is ") + rt.int(stored) + (" − 3 = ") + rt.int((stored - 3)) + ".")));
}
export function FlBitsVisual_group(self, range, name, color, now) {
return rt.v.vstack(undefined, 5, (() => {
let $__builder0$4 = rt.v.hstack(undefined, 4, (() => {
let $__builder0$3 = rt.v.each([...rt.iter(range)], (($k1) => $k1), ((i) => {
let $__builder0$2 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.button((() => {
if (!(rt.seq.contains(rt.seq.indices(self.bits), i))) {
return;
}
(self.bits = rt.setAt(self.bits, i, !rt.seq.at(self.bits, i)));
}), (() => {
let $__builder0 = rt.v.frame(FlDigit((rt.seq.at(now, i) ? "1" : "0"), color, rt.seq.at(now, i), 33), undefined, 44);
return $__builder0;
})), rt.text(("" + ("Bit ") + rt.int(((i - range.lowerBound) + 1)) + (" von ") + name), ("" + ("Bit ") + rt.int(((i - range.lowerBound) + 1)) + (" of ") + name))), (rt.seq.at(now, i) ? "1" : "0"));
return $__builder0$2;
}));
return $__builder0$3;
}));
let $__builder1 = rt.v.a11yHidden(rt.v.color(rt.v.font(rt.v.text(name), rt.appFont(14, "bold")), rt.color.secondary), true);
return rt.v.block($__builder0$4, $__builder1);
}));
}
export const FlSumVisual = rt.struct("FlSumVisual", 'view', [{ n: "picked", w: 'State', d: () => [] }], { body: (self) => FlSumVisual_body(self) });
export const FlSumVisual_smallCount = rt.lazy(() => 5);
export function FlSumVisual_rounded(n) {
return ((n < 1000) ? n : (Math.trunc((n + 5) / 10) * 10));
}
export const FlSumVisual_Row = rt.struct("FlSumVisual_Row", 'plain', [{ n: "before" }, { n: "add" }, { n: "exact" }, { n: "after" }]);
export function FlSumVisual_body(self) {
let order = [...rt.iter(rt.seq.prefix(self.picked, (FlSumVisual_smallCount() + 1)))];
let rows = FlSumVisual_rows(order);
let current = (rt.opt(rt.seq.last(rows), ($o1) => $o1.after) ?? (rt.seq.first(order) ?? 0));
let smallLeft = Math.max(0, (FlSumVisual_smallCount() - rt.seq.count(rt.seq.filter(order, (($0) => ($0 === 4))))));
let bigLeft = (!rt.seq.contains(order, 1000));
let done = (rt.seq.count(order) === (FlSumVisual_smallCount() + 1));
let $__builder0$7 = rt.v.haptic(SeqCard((() => {
let $__builder0$2 = rt.v.hstack(undefined, 10, (() => {
let $__builder0 = SeqButton((bigLeft ? "1000" : rt.text("1000 ist drin", "1000 is in")), (bigLeft ? "plus" : "checkmark"), bigLeft, (() => FlSumVisual_add(self, 1000)));
let $__builder1 = SeqButton(rt.text(("" + ("4  (noch ") + rt.int(smallLeft) + (")")), ("" + ("4  (") + rt.int(smallLeft) + (" left)"))), "plus", (smallLeft > 0), (() => FlSumVisual_add(self, 4)));
let $__builder2 = null;
if ((!rt.seq.isEmpty(order))) {
let $__builder3 = SeqResetButton((() => self.picked = []));
let $__builder4 = $__builder3;
$__builder2 = rt.v.maybe($__builder4);
} else {
$__builder2 = rt.v.maybe(null);
}
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = null;
{ let $c2, first; if (($c2 = rt.seq.first(order), true) && $c2 != null && (first = $c2, true)) {
let $__builder2$3 = rt.v.background(rt.v.padAll(rt.v.flex(rt.v.tabular(rt.v.font(rt.v.vstack(0, 6, (() => {
let $__builder0$3 = rt.v.color(rt.v.text(rt.text(("" + ("Start mit ") + rt.int(first)), ("" + ("Start with ") + rt.int(first)))), rt.color.secondary);
let $__builder1$4 = rt.v.each(rt.seq.indices(rows), (($k3) => $k3), ((i) => {
let row = rt.seq.at(rows, i);
let $__builder0$5 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 6, (() => {
let $__builder0$4 = rt.v.color(rt.v.text(("" + rt.int(row.before) + (" + ") + rt.int(row.add) + (" = ") + rt.int(row.exact))), rt.color.ink);
let $__builder1$3 = rt.v.spacer(4);
let $__builder2$2 = rt.v.color(rt.v.font(rt.v.icon("arrow.right"), rt.systemFont(12, "bold")), rt.color.tertiary);
let $__builder3$2 = rt.v.frame(rt.v.color(rt.v.text(("" + rt.int(row.after))), ((row.after === row.exact) ? SeqColor_point() : SeqColor_bad())), 52, undefined, rt.al.trailing);
return rt.v.block($__builder0$4, $__builder1$3, $__builder2$2, $__builder3$2);
})), "ignore"), rt.text(("" + rt.int(row.before) + (" plus ") + rt.int(row.add) + (" ist ") + rt.int(row.exact) + (", gerundet ") + rt.int(row.after)), ("" + rt.int(row.before) + (" plus ") + rt.int(row.add) + (" is ") + rt.int(row.exact) + (", rounded ") + rt.int(row.after))));
return $__builder0$5;
}));
return rt.v.block($__builder0$3, $__builder1$4);
})), rt.appFont(16, "semibold"))), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), 12), rt.v.fill(rt.v.rounded(14), rt.color.headerTint));
let $__builder3$3 = $__builder2$3;
$__builder1$2 = rt.v.maybe($__builder3$3);
} else {
$__builder1$2 = rt.v.maybe(null);
} }
let $__builder4$2 = rt.v.hstack("first", undefined, (() => {
let $__builder0$6 = rt.v.color(rt.v.font(rt.v.text(rt.text("Zwischenstand", "So far")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$5 = rt.v.spacer();
let $__builder2$4 = rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(("" + rt.int(current))), rt.appFont(26, "display"))), ((done && (current === 1020)) ? rt.color.success : rt.color.ink));
return rt.v.block($__builder0$6, $__builder1$5, $__builder2$4);
}));
let $__builder5 = SeqStatus(((!done) ? SeqStatus_Mood.neutral : ((current === 1020) ? SeqStatus_Mood.good : SeqStatus_Mood.bad)), ((!done) ? ((rt.opt(rt.seq.last(rows), (($0$2) => (($0$2.after === $0$2.before) && ($0$2.add === 4)))) ?? false) ? rt.text(("" + ("Die 4 ist verschluckt: ") + rt.int((rt.opt(rt.seq.last(rows), ($o4) => $o4.exact) ?? 0)) + (" wird auf ") + rt.int(current) + (" gerundet.")), ("" + ("The 4 is swallowed: ") + rt.int((rt.opt(rt.seq.last(rows), ($o5) => $o5.exact) ?? 0)) + (" is rounded to ") + rt.int(current) + ".")) : rt.text("Orange heißt: Hier wurde gerundet. Welche Reihenfolge verliert am wenigsten?", "Orange means: rounding happened here. Which order loses the least?")) : ((current === 1020) ? rt.text("Genau 1020. Die kleinen Zahlen waren zusammen groß genug, um gezählt zu werden.", "Exactly 1020. Together the small numbers were big enough to count.") : rt.text(("" + ("Es fehlen ") + rt.int((1020 - current)) + (" bis zur richtigen Summe 1020. Geht es mit einer anderen Reihenfolge besser?")), ("" + rt.int((1020 - current)) + (" is missing from the correct sum 1020. Does another order do better?"))))));
return rt.v.block($__builder0$2, $__builder1$2, $__builder4$2, $__builder5);
})), "light", rt.seq.count(self.picked));
return $__builder0$7;
}
export function FlSumVisual_add(self, value) {
if (!((rt.seq.count(self.picked) <= FlSumVisual_smallCount()))) {
return;
}
if ((value === 1000) && rt.seq.contains(self.picked, 1000)) {
return;
}
if ((value === 4) && (rt.seq.count(rt.seq.filter(self.picked, (($0) => ($0 === 4)))) >= FlSumVisual_smallCount())) {
return;
}
(self.picked = rt.seq.append(self.picked, value));
}
export function FlSumVisual_rows(order) {
let $c1, sum; if (!(($c1 = rt.seq.first(order), true) && $c1 != null && (sum = $c1, true))) {
return [];
}
return rt.seq.map(rt.seq.dropFirst(order), ((value) => {
const $d2 = [];
try {
let exact = (sum + value); let after = FlSumVisual_rounded(exact);
$d2.push(() => {
sum = after;
});
return FlSumVisual_Row(sum, value, exact, after);
} finally {
while ($d2.length) $d2.pop()();
}
}));
}
export const FlCancelVisual = rt.struct("FlCancelVisual", 'view', [{ n: "equal", w: 'State', d: () => 1.0 }], { body: (self) => FlCancelVisual_body(self) });
export const FlCancelVisual_a = rt.lazy(() => 271828);
export const FlCancelVisual_partners = rt.lazy(() => [135914, 231742, 270465, 271302, 271811, 271825]);
export function FlCancelVisual_body(self) {
let k = Math.min(Math.max(Math.trunc(self.equal), 0), (rt.seq.count(FlCancelVisual_partners()) - 1));
let b = rt.seq.at(FlCancelVisual_partners(), k);
let difference = (FlCancelVisual_a() - b);
let result = rt.seq.map(rt.int(difference), ((c) => c));
let missing = (6 - rt.seq.count(result));
let safe = (rt.seq.count(result) - 1);
let share = (1.0 / difference);
let $__builder0$5 = SeqCard((() => {
let $__builder0$4 = rt.v.vstack(0, 8, (() => {
let $__builder0 = FlCancelVisual_line(self, "a", rt.seq.map(rt.int(FlCancelVisual_a()), ((c$2) => c$2)), k);
let $__builder1 = FlCancelVisual_line(self, "b", rt.seq.map(rt.int(b), ((c$3) => c$3)), k);
let $__builder2 = rt.v.frame(rt.v.fill(rt.v.rectangle(), rt.color.tertiary), undefined, 2);
let $__builder3$2 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 4, (() => {
let $__builder0$2 = rt.v.frame(rt.v.color(rt.v.font(rt.v.label("a − b"), rt.appFont(15, "bold")), rt.color.secondary), 44, undefined, rt.al.leading);
let $__builder1$3 = rt.v.each(new rt.Range(0, 6, false), (($k1) => $k1), ((i) => {
let position = (i - missing);
let $__builder0$3 = FlDigit((rt.seq.contains(rt.seq.indices(result), position) ? rt.seq.at(result, position) : "0"), ((position < 0) ? rt.color.tertiary : ((i === 5) ? SeqColor_bad() : SeqColor_good())), (position >= 0), 34);
let $__builder1$2 = null;
if ((i === 0)) {
let $__builder2$2 = FlCancelVisual_comma(self);
let $__builder3 = $__builder2$2;
$__builder1$2 = rt.v.maybe($__builder3);
} else {
$__builder1$2 = rt.v.maybe(null);
}
return rt.v.block($__builder0$3, $__builder1$2);
}));
return rt.v.block($__builder0$2, $__builder1$3);
})), "ignore"), rt.text(("" + ("Differenz ") + rt.seqNumber((difference / 100000), 5)), ("" + ("Difference ") + rt.seqNumber((difference / 100000), 5))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3$2);
}));
let $__builder1$4 = FlRow(rt.text("Computer speichert", "Computer stores"), flScientific((difference / 100000), 6));
let $__builder2$3 = FlRow(rt.text("Sichere Ziffern", "Reliable digits"), ("" + rt.int(safe)), ((safe >= 4) ? SeqColor_good() : SeqColor_bad()));
let $__builder3$3 = FlRow(rt.text("Relativer Fehler bis zu", "Relative error up to"), ((share < 0.001) ? (flScientific((share * 100)) + " %") : (rt.seqNumber((share * 100), 1) + " %")), SeqColor_bad());
let $__builder4 = SeqSlider(rt.text("Gleiche Ziffern vorn", "Equal leading digits"), ("" + rt.int(k)), rt.binding(self, "equal"), new rt.Range(0, 5, true));
let $__builder5 = SeqStatus(((k >= 4) ? SeqStatus_Mood.bad : SeqStatus_Mood.neutral), ((k === 5) ? rt.text("Nur noch die unsichere letzte Ziffer ist übrig. Die Nullen dahinter sind aufgefüllt und bedeuten nichts.", "Only the uncertain last digit is left. The zeros behind it are padding and mean nothing.") : rt.text(("" + ("Grau hebt sich weg. Orange ist die unsichere letzte Ziffer. Sicher bleiben ") + rt.int(safe) + (" von 5.")), ("" + ("Grey cancels. Orange is the uncertain last digit. ") + rt.int(safe) + (" of 5 remain reliable.")))));
return rt.v.block($__builder0$4, $__builder1$4, $__builder2$3, $__builder3$3, $__builder4, $__builder5);
}));
return $__builder0$5;
}
export function FlCancelVisual_comma(self) {
return rt.v.frame(rt.v.color(rt.v.font(rt.v.text(rt.text(",", ".")), rt.appFont(20, "bold")), rt.color.ink), 5);
}
export function FlCancelVisual_line(self, name, digits, k) {
return rt.v.a11yLabel(rt.v.a11yChildren(rt.v.hstack(undefined, 4, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.font(rt.v.text(name), rt.appFont(17, "bold")), rt.color.secondary), 44, undefined, rt.al.leading);
let $__builder1$2 = rt.v.each(rt.seq.indices(digits), (($k1) => $k1), ((i) => {
let $__builder0$2 = FlDigit(rt.seq.at(digits, i), ((i < k) ? rt.color.tertiary : ((i === 5) ? SeqColor_bad() : SeqColor_point())), (i >= k), 34);
let $__builder1 = null;
if ((i === 0)) {
let $__builder2 = FlCancelVisual_comma(self);
let $__builder3 = $__builder2;
$__builder1 = rt.v.maybe($__builder3);
} else {
$__builder1 = rt.v.maybe(null);
}
return rt.v.block($__builder0$2, $__builder1);
}));
return rt.v.block($__builder0, $__builder1$2);
})), "ignore"), (((("" + name + (" = ")) + rt.seq.joined(rt.seq.prefix(digits, 1))) + rt.text(",", ".")) + rt.seq.joined(rt.seq.dropFirst(digits))));
}
export const FlRescueVisual = rt.struct("FlRescueVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "power", w: 'State', d: () => 2.0 }], { body: (self) => FlRescueVisual_body(self) });
export const FlRescueVisual_last = rt.lazy(() => [16, 9]);
export function FlRescueVisual_values(choice, k) {
if ((choice === 0)) {
let x = Math.pow(10, k);
let a = Math.sqrt((x + 1)); let b = Math.sqrt(x);
return [(a - b), (1 / (a + b))];
}
let x$2 = Math.pow(10, (-k));
let s = Math.sin((x$2 / 2));
return [(1 - Math.cos(x$2)), ((2 * s) * s)];
}
export function FlRescueVisual_correct(choice, k) {
let v = FlRescueVisual_values(choice, k);
if (!((v[1] > 0))) {
return 0;
}
let relative = (Math.abs((v[0] - v[1])) / v[1]);
return ((relative === 0) ? 16 : Math.min(16, Math.max(0, (-Math.log10(relative)))));
}
export function FlRescueVisual_body(self) {
let kind = ((self.choice === 0) ? 0 : 1);
let last = rt.seq.at(FlRescueVisual_last(), kind);
let k = Math.min(Math.max(Math.trunc(self.power), 0), last);
let v = FlRescueVisual_values(kind, k);
let digits = FlRescueVisual_correct(kind, k);
let good = Math.trunc((digits + 0.5));
let $__builder0$2 = SeqCard((() => {
let $__builder0 = SeqChips(["\\(\\sqrt{x+1}-\\sqrt{x}\\)", "\\(1-\\cos x\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.power = 0;
}) }));
let $__builder1 = SeqPlot(190, rt.text(("" + ("Richtige Ziffern der direkten Formel: ") + rt.int(good) + (", der umgeformten rund 16")), ("" + ("Correct digits of the direct formula: ") + rt.int(good) + (", of the rewritten one about 16"))), ((context, size) => {
let scale = SeqScale(new rt.Range((-0.4), (last + 0.4), true), new rt.Range((-0.8), 17.6, true), size);
Ctx_seqAxes(context, scale, [], [0, 4, 8, 12, 16], 0);
$L1: for (const n of rt.iter(rt.seq.stride(0, last, ((kind === 0) ? 4 : 2), true))) {

Ctx_seqLabel(context, ("10" + flPower(((kind === 0) ? n : (-n)))), rt.point(SeqScale_x_2(scale, n), (size.height - 9)));
}
$L2: for (const n$2 of rt.iter(new rt.Range(0, k, true))) {

Ctx_seqDot(context, SeqScale_point(scale, n$2, 16), SeqColor_good(), ((n$2 === k) ? 6 : 4));
let value = FlRescueVisual_correct(kind, n$2);
if ((value < 15.95)) {
Ctx_seqDot(context, SeqScale_point(scale, n$2, value), SeqColor_bad(), ((n$2 === k) ? 6 : 4), (n$2 === k));
}
}
Ctx_seqLabel(context, rt.text("richtige Ziffern", "correct digits"), rt.point((scale.left + 4), SeqScale_y_2(scale, 1.4)), rt.unit.leading, undefined, 12, true);
}));
let $__builder2 = FlRow(rt.text("Direkt", "Direct"), flScientific(v[0], 11), ((good >= 11) ? rt.color.ink : SeqColor_bad()));
let $__builder3 = FlRow(rt.text("Umgeformt", "Rewritten"), flScientific(v[1], 11), SeqColor_good());
let $__builder4 = SeqSlider("x", ("x = 10" + flPower(((kind === 0) ? k : (-k)))), rt.binding(self, "power"), new rt.Range(0, last, true));
let $__builder5 = SeqStatus(((good >= 8) ? SeqStatus_Mood.neutral : SeqStatus_Mood.bad), ((v[0] === 0) ? rt.text("Die direkte Formel sagt 0. Keine einzige Ziffer stimmt.", "The direct formula says 0. Not a single digit is correct.") : ((good === 1) ? rt.text("Direkt stimmt nur noch ungefähr eine Ziffer, umgeformt rund 16.", "Directly only about one digit is correct, rewritten about 16.") : ((good === 0) ? rt.text("Bei der direkten Formel stimmt keine Ziffer mehr. Umgeformt sind es weiterhin rund 16.", "The direct formula has no correct digit left. Rewritten there are still about 16.") : rt.text(("" + ("Direkt stimmen ungefähr ") + rt.int(good) + (" Ziffern, umgeformt rund 16. Schiebe weiter.")), ("" + ("Directly about ") + rt.int(good) + (" digits are correct, rewritten about 16. Keep sliding.")))))));
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
}));
return $__builder0$2;
}
