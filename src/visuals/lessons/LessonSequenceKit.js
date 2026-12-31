// Erzeugt mit `npm run port-visuals` aus LessonSequenceKit.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';

export const SeqColor_point = rt.lazy(() => rt.color.accent);
export const SeqColor_good = rt.lazy(() => rt.color.success);
export const SeqColor_bad = rt.lazy(() => rt.color.orange);
export const SeqColor_marker = rt.lazy(() => rt.color.brandYellow);
export const SeqCard = rt.struct("SeqCard", 'view', [{ n: "content" }], { body: (self) => SeqCard_body(self) });
export function SeqCard_body(self) {
let $__builder0$2 = rt.v.overlay(rt.v.background(rt.v.flex(rt.v.padAll(rt.v.vstack(0, 14, (() => {
let $__builder0 = self.content;
return $__builder0;
})), 14), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading), rt.v.fill(rt.v.rounded(22), rt.color.card)), rt.v.stroke(rt.v.rounded(22), rt.color.border));
return $__builder0$2;
}
export const SeqScale = rt.struct("SeqScale", 'plain', [{ n: "x" }, { n: "y" }, { n: "size" }, { n: "left", d: () => 34 }, { n: "bottom", d: () => 22 }]);
export function SeqScale_x_2(self, value) {
return (self.left + ((((self.size.width - self.left) - 12) * (value - self.x.lowerBound)) / (self.x.upperBound - self.x.lowerBound)));
}
export function SeqScale_y_2(self, value) {
return (10 + ((((self.size.height - self.bottom) - 10) * (self.y.upperBound - value)) / (self.y.upperBound - self.y.lowerBound)));
}
export function SeqScale_point(self, n, value) {
return rt.point(SeqScale_x_2(self, n), SeqScale_y_2(self, value));
}
export function SeqScale_index(self, position) {
let raw = (self.x.lowerBound + (((position - self.left) / ((self.size.width - self.left) - 12)) * (self.x.upperBound - self.x.lowerBound)));
return Math.trunc(rt.round(Math.min(self.x.upperBound, Math.max(self.x.lowerBound, raw))));
}
export function Ctx_seqLabel(self, text, point, anchor = rt.unit.center, color = rt.color.secondary, size = 11, bold = false) {
rt.ctx.text(self, rt.v.color(rt.v.font(rt.v.text(text), rt.appFont(size, (bold ? "bold" : "medium"))), color), point, anchor);
}
export function Ctx_seqAxes(self, scale, xTicks, yTicks, digits = 2) {
$L1: for (const value of rt.iter(yTicks)) {

let y = SeqScale_y_2(scale, value);
let line = rt.paths.empty();
(line = rt.paths.move(line, rt.point(scale.left, y)));
(line = rt.paths.line(line, rt.point((scale.size.width - 8), y)));
rt.ctx.stroke(self, line, rt.alpha(rt.color.tertiary, 0.25), 1);
Ctx_seqLabel(self, rt.seqNumber(value, digits), rt.point((scale.left - 6), y), rt.unit.trailing);
}
$L2: for (const n of rt.iter(xTicks)) {

Ctx_seqLabel(self, ("" + rt.int(n)), rt.point(SeqScale_x_2(scale, n), (scale.size.height - 9)));
}
}
export function Ctx_seqDot(self, point, color, radius = 4.5, ring = false) {
let circle = rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - radius), (point.y - radius), (2 * radius), (2 * radius)));
rt.ctx.fill(self, circle, color);
if (ring) {
let r = (radius + 4);
rt.ctx.stroke(self, rt.paths.ellipse(rt.paths.empty(), rt.rect((point.x - r), (point.y - r), (2 * r), (2 * r))), color, 2);
}
}
export function Ctx_seqLine(self, a, b, color, width = 2, dashed = false) {
let path = rt.paths.empty();
(path = rt.paths.move(path, a));
(path = rt.paths.line(path, b));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", undefined, undefined, (dashed ? [5, 5] : [])));
}
export const SeqPlot = rt.struct("SeqPlot", 'view', [{ n: "height", d: () => 210 }, { n: "label" }, { n: "draw" }], { body: (self) => SeqPlot_body(self) });
export function SeqPlot_body(self) {
let $__builder0 = rt.v.a11yLabel(rt.v.a11yChildren(rt.v.clip(rt.v.background(rt.v.frame(rt.v.canvas(undefined, undefined, undefined, ((context, size) => self.draw(context.v, size))), undefined, self.height), rt.v.overlay(rt.color.headerTint, rt.v.paperGrid(20))), rt.v.rounded(16))), self.label);
return $__builder0;
}
export const SeqChips = rt.struct("SeqChips", 'view', [{ n: "titles" }, { n: "selection", w: 'Binding' }, { n: "interaction", w: 'Environment', d: () => null }], { body: (self) => SeqChips_body(self) });
export function SeqChips_body(self) {
let $__builder0$4 = rt.v.haptic((((self$) => ((content) => rt.v.layout(self$, content)))(rt.v.flowLayout(8, 8)))((() => {
let $__builder0$3 = rt.v.each(rt.seq.indices(self.titles), (($k1) => $k1), ((index) => {
let $__builder0$2 = rt.v.a11yTraits(rt.v.button((() => {
if ((self.selection !== index)) {
rt.opt(self.interaction, ($o2) => rt.used($o2));
}
rt.animate(null, (() => self.selection = index));
}), (() => {
let $__builder0 = rt.v.background(rt.v.flex(rt.v.pad(rt.v.pad(rt.v.color(rt.v.fixed(rt.v.math(rt.seq.at(self.titles, index), 15, true)), ((self.selection === index) ? rt.color.white : rt.color.ink)), "horizontal", 14), "vertical", 4), undefined, undefined, undefined, 40), rt.v.fill(rt.v.capsule(), ((self.selection === index) ? rt.color.accent : rt.color.background)));
return $__builder0;
})), ((self.selection === index) ? "selected" : []));
return $__builder0$2;
}));
return $__builder0$3;
})), "selection", self.selection);
return $__builder0$4;
}
export const SeqSlider = rt.struct("SeqSlider", 'view', [{ n: "title" }, { n: "value" }, { n: "position", w: 'Binding' }, { n: "range" }, { n: "step", d: () => 1 }, { n: "interaction", w: 'Environment', d: () => null }], { body: (self) => SeqSlider_body(self) });
export function SeqSlider_body(self) {
let $__builder0$3 = rt.v.vstack(undefined, 4, (() => {
let $__builder0$2 = rt.v.hstack(undefined, undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.background(rt.v.pad(rt.v.pad(rt.v.color(rt.v.tabular(rt.v.font(rt.v.text(self.value), rt.appFont(15, "bold"))), rt.color.navy), "horizontal", 10), "vertical", 3), rt.v.fill(rt.v.rounded(7), rt.color.brandYellow));
return rt.v.block($__builder0, $__builder1, $__builder2);
}));
let $__builder1$2 = rt.v.a11yValue(rt.v.a11yLabel(rt.v.tint(rt.v.slider(rt.binding(self, "position"), self.range, self.step, ((editing) => {
if ((!editing)) {
rt.opt(self.interaction, ($o1) => rt.used($o1));
}
})), rt.color.accent), self.title), self.value);
return rt.v.block($__builder0$2, $__builder1$2);
}));
return $__builder0$3;
}
export const SeqStatus = rt.struct("SeqStatus", 'view', [{ n: "mood" }, { n: "text" }], { body: (self) => SeqStatus_body(self) });
export const SeqStatus_Mood = rt.enum("SeqStatus_Mood", [{ n: "neutral" }, { n: "good" }, { n: "bad" }]);
export function SeqStatus_body(self) {
let tint = (rt.eq(self.mood, SeqStatus_Mood.good) ? rt.color.success : (rt.eq(self.mood, SeqStatus_Mood.bad) ? rt.color.orange : rt.color.accent));
let $__builder0$2 = rt.v.a11yChildren(rt.v.background(rt.v.padAll(rt.v.hstack("first", 9, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.icon((rt.eq(self.mood, SeqStatus_Mood.good) ? "checkmark.circle.fill" : (rt.eq(self.mood, SeqStatus_Mood.bad) ? "exclamationmark.circle.fill" : "eye.fill"))), rt.systemFont(14, "bold")), tint);
let $__builder1 = rt.v.flex(rt.v.fixed(rt.v.lineSpacing(rt.v.color(rt.v.font(rt.v.text(self.text), rt.appFont(15, "medium")), rt.color.ink), 3), false, true), undefined, undefined, Infinity, undefined, undefined, undefined, rt.al.leading);
return rt.v.block($__builder0, $__builder1);
})), 12), rt.v.fill(rt.v.rounded(14), rt.alpha(tint, 0.1))), "combine");
return $__builder0$2;
}
export const SeqButton = rt.struct("SeqButton", 'view', [{ n: "title" }, { n: "icon", d: () => null }, { n: "isEnabled", d: () => true }, { n: "action" }, { n: "interaction", w: 'Environment', d: () => null }], { body: (self) => SeqButton_body(self) });
export function SeqButton_body(self) {
let $__builder0$3 = rt.v.pad(rt.v.disabled(rt.v.button((() => {
rt.opt(self.interaction, ($o1) => rt.used($o1));
rt.animate(null, self.action);
}), (() => {
let $__builder0$2 = rt.v.opacity(rt.v.background(rt.v.background(rt.v.flex(rt.v.pad(rt.v.color(rt.v.hstack(undefined, 7, (() => {
let $__builder0 = null;
{ let $c2, icon; if (($c2 = self.icon, true) && $c2 != null && (icon = $c2, true)) {
let $__builder1 = rt.v.font(rt.v.icon(icon), rt.systemFont(14, "bold"));
let $__builder2 = $__builder1;
$__builder0 = rt.v.maybe($__builder2);
} else {
$__builder0 = rt.v.maybe(null);
} }
let $__builder3 = rt.v.minScale(rt.v.lineLimit(rt.v.font(rt.v.text(self.title), rt.appFont(15, "bold")), 1), 0.75);
return rt.v.block($__builder0, $__builder3);
})), rt.color.navy), "horizontal", 12), undefined, undefined, Infinity, 46), rt.v.fill(rt.v.rounded(14), rt.color.brandYellow)), rt.v.offset(rt.v.fill(rt.v.rounded(14), rt.alpha(rt.color.navy, 0.35)), undefined, 3)), (self.isEnabled ? 1 : 0.4));
return $__builder0$2;
})), (!self.isEnabled)), "bottom", 3);
return $__builder0$3;
}
export const SeqResetButton = rt.struct("SeqResetButton", 'view', [{ n: "action" }], { body: (self) => SeqResetButton_body(self) });
export function SeqResetButton_body(self) {
let $__builder0$2 = rt.v.a11yLabel(rt.v.button((() => rt.animate(null, self.action)), (() => {
let $__builder0 = rt.v.background(rt.v.frame(rt.v.color(rt.v.font(rt.v.icon("arrow.counterclockwise"), rt.systemFont(15, "bold")), rt.color.accentText), 46, 46), rt.v.fill(rt.v.rounded(14), rt.color.accentSoft));
return $__builder0;
})), rt.text("Von vorn", "Start over"));
return $__builder0$2;
}
