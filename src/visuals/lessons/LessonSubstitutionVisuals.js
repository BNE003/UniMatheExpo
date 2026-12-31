// Erzeugt mit `npm run port-visuals` aus LessonSubstitutionVisuals.swift. Nicht von Hand ändern.
/* eslint-disable */
import { rt } from '../swift/runtime';
import { Ctx_seqAxes, Ctx_seqDot, Ctx_seqLabel, Ctx_seqLine, SeqCard, SeqChips, SeqColor_bad, SeqColor_good, SeqColor_marker, SeqColor_point, SeqPlot, SeqScale, SeqScale_point, SeqSlider, SeqStatus, SeqStatus_Mood } from './LessonSequenceKit';

export function substSteps(from, to, count = 80) {
return rt.seq.map(new rt.Range(0, count, true), (($0) => (from + (((to - from) * $0) / count))));
}
export const SubstFrame = rt.struct("SubstFrame", 'plain', [{ n: "origin" }, { n: "unitX" }, { n: "unitY" }]);
export function SubstFrame_point(self, x, y) {
return rt.point((self.origin.x + (self.unitX * x)), (self.origin.y - (self.unitY * y)));
}
export function Ctx_substCurve(self, frame, xs, color, width = 3, dashed = false, f) {
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.map(xs, (($0) => SubstFrame_point(frame, $0, f($0))))));
rt.ctx.stroke(self, path, color, rt.strokeStyle(width, "round", "round", undefined, (dashed ? [6, 5] : [])));
}
export function Ctx_substArea(self, frame, a, b, color, opacity = 0.3, f) {
if (!((Math.abs((b - a)) > 1e-9))) {
return;
}
let path = rt.paths.empty();
(path = rt.paths.lines(path, rt.seq.concat(rt.seq.concat([SubstFrame_point(frame, a, 0)], rt.seq.map(substSteps(a, b), (($0) => SubstFrame_point(frame, $0, f($0))))), [SubstFrame_point(frame, b, 0)])));
(path = rt.paths.close(path));
rt.ctx.fill(self, path, rt.alpha(color, opacity));
}
export function Ctx_substAxis(self, frame, a, b, ticks, name) {
Ctx_seqLine(self, SubstFrame_point(frame, a, 0), SubstFrame_point(frame, b, 0), rt.color.tertiary, 1.5);
$L1: for (const value of rt.iter(ticks)) {

let p = SubstFrame_point(frame, value, 0);
Ctx_seqLine(self, rt.point(p.x, (p.y - 3)), rt.point(p.x, (p.y + 3)), rt.color.tertiary, 1.5);
Ctx_seqLabel(self, rt.seqNumber(value, 1), rt.point(p.x, ((value < 0) ? (p.y - 12) : (p.y + 12))));
}
let end = SubstFrame_point(frame, b, 0);
Ctx_seqLabel(self, name, rt.point((end.x + 5), (end.y - 9)), rt.unit.leading, rt.color.ink, 14, true);
}
export const SubstReadout = rt.struct("SubstReadout", 'view', [{ n: "title" }, { n: "value" }, { n: "color", d: () => rt.color.ink }], { body: (self) => SubstReadout_body(self) });
export function SubstReadout_body(self) {
let $__builder0$2 = rt.v.a11yChildren(rt.v.hstack("first", undefined, (() => {
let $__builder0 = rt.v.color(rt.v.font(rt.v.text(self.title), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1 = rt.v.spacer(8);
let $__builder2 = rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(self.value), rt.appFont(20, "display")), self.color));
return rt.v.block($__builder0, $__builder1, $__builder2);
})), "combine");
return $__builder0$2;
}
export const SubstFilmVisual = rt.struct("SubstFilmVisual", 'view', [{ n: "time", w: 'State', d: () => 0.6 }, { n: "mode", w: 'State', d: () => 0 }], { body: (self) => SubstFilmVisual_body(self) });
export function SubstFilmVisual_body(self) {
let x = self.time; let u = (x * x);
let real = ((6 * u) - ((u * u) / 2));
let film = ((self.mode === 0) ? ((6 * x) - (((x * x) * x) / 3)) : real);
let height = (($0) => ((self.mode === 0) ? (6 - ($0 * $0)) : (((6 - ($0 * $0)) * 2) * $0)));
let filmColor = ((self.mode === 0) ? SeqColor_bad() : SeqColor_good());
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips([rt.text("Nur Anzeige", "Display only"), rt.text("Anzeige mal Tempo", "Display times speed")], rt.binding(self, "mode"));
let $__builder1 = SeqPlot(322, rt.text(("" + ("Fläche im Film ") + rt.seqNumber(film, 1) + (", echte Menge ") + rt.seqNumber(real, 1) + (" Milliliter")), ("" + ("Area in the film ") + rt.seqNumber(film, 1) + (", real amount ") + rt.seqNumber(real, 1) + (" millilitres"))), ((context, size) => {
let unit = (((size.width - 24) - 30) / 4);
let top = SubstFrame(rt.point(24, 172), unit, 13);
let low = SubstFrame(rt.point(24, 298), unit, 13);
Ctx_seqLine(context, SubstFrame_point(top, x, 0), SubstFrame_point(low, u, 0), rt.alpha(rt.color.tertiary, 0.6), 1.5, true);
Ctx_substArea(context, top, 0, x, filmColor, undefined, height);
Ctx_substCurve(context, top, substSteps(0, 2), filmColor, undefined, undefined, height);
Ctx_substAxis(context, top, 0, 2, [0, 1, 2], "x");
Ctx_seqLine(context, SubstFrame_point(top, x, 0), SubstFrame_point(top, x, height(x)), SeqColor_marker(), 4);
Ctx_substArea(context, low, 0, u, SeqColor_point(), undefined, (($0$2) => (6 - $0$2)));
Ctx_substCurve(context, low, [0, 4], SeqColor_point(), undefined, undefined, (($0$3) => (6 - $0$3)));
Ctx_substAxis(context, low, 0, 4, [0, 1, 2, 3, 4], "u");
Ctx_seqLine(context, SubstFrame_point(low, u, 0), SubstFrame_point(low, u, (6 - u)), SeqColor_marker(), 4);
let right = (size.width - 14);
Ctx_seqLabel(context, rt.text("Im Film", "In the film"), rt.point(right, 22), rt.unit.trailing, rt.color.ink, 14, true);
Ctx_seqLabel(context, (("x = " + rt.seqNumber(x, 1)) + " s"), rt.point(right, 42), rt.unit.trailing, undefined, 13);
Ctx_seqLabel(context, (rt.text("Tempo 2x = ", "Speed 2x = ") + rt.seqNumber((2 * x), 1)), rt.point(right, 60), rt.unit.trailing, undefined, 13);
Ctx_seqLabel(context, rt.text("In Wirklichkeit", "In reality"), rt.point(right, 200), rt.unit.trailing, rt.color.ink, 14, true);
Ctx_seqLabel(context, (("u = x² = " + rt.seqNumber(u, 2)) + " s"), rt.point(right, 219), rt.unit.trailing, undefined, 13);
}));
let $__builder2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = SubstReadout(rt.text("Fläche im Film", "Area in the film"), rt.seqNumber(film, 1, true), filmColor);
let $__builder1$2 = SubstReadout(rt.text("Echte Menge", "Real amount"), (rt.seqNumber(real, 1, true) + " ml"), SeqColor_point());
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Filmzeit x", "Film time x"), (rt.seqNumber(x, 1, true) + " s"), rt.binding(self, "time"), new rt.Range(0, 2, true), 0.1);
let $__builder4 = SubstFilmVisual_status(self, x);
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4);
})), "selection", self.time);
return $__builder0$3;
}
export function SubstFilmVisual_status(self, x) {
if ((x < 0.05)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Der Film beginnt. Schiebe die Filmzeit nach rechts.", "The film starts. Move the film time to the right."));
}
if ((self.mode === 1)) {
return SeqStatus(SeqStatus_Mood.good, ((x > 1.95) ? rt.text("Beide Flächen sind gleich groß: 16 ml. Der Faktor Tempo macht aus der Filmfläche die echte Menge.", "Both areas are equal: 16 ml. The factor speed turns the film area into the real amount.") : rt.text("Beide Flächen sind gleich groß, zu jeder Filmzeit. Der Faktor Tempo gleicht aus, dass die Breiten verschieden sind.", "Both areas are equal at every film time. The factor speed makes up for the different widths.")));
}
return SeqStatus(SeqStatus_Mood.bad, ((x < 1.05) ? rt.text("Der Film zählt zu viel: Die Zeitlupe vom Anfang dauert im Film lange, in Wirklichkeit ist kaum Zeit vergangen.", "The film counts too much: the slow motion at the start lasts long in the film, while hardly any real time has passed.") : rt.text("Der Film zählt zu wenig: Im Zeitraffer passt viel echte Zeit in eine kurze Filmsekunde.", "The film counts too little: in fast motion a lot of real time fits into one short film second.")));
}
export const SubstStretchVisual = rt.struct("SubstStretchVisual", 'view', [{ n: "start", w: 'State', d: () => 0.2 }, { n: "choice", w: 'State', d: () => 0 }], { body: (self) => SubstStretchVisual_body(self) });
export const SubstStretchVisual_widths = rt.lazy(() => [0.5, 0.2, 0.05]);
export function SubstStretchVisual_body(self) {
let h = rt.seq.at(SubstStretchVisual_widths(), self.choice); let x = self.start;
let image = (((x + h) * (x + h)) - (x * x));
let factor = (image / h);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SubstStretchVisual_widths(), (($0) => (rt.text("Breite ", "Width ") + rt.seqNumber($0)))), rt.binding(self, "choice"));
let $__builder1 = SeqPlot(190, rt.text(("" + ("Streifen von ") + rt.seqNumber(x) + (" bis ") + rt.seqNumber((x + h)) + (" landet auf ") + rt.seqNumber((x * x), 3) + (" bis ") + rt.seqNumber(((x + h) * (x + h)), 3)), ("" + ("Strip from ") + rt.seqNumber(x) + (" to ") + rt.seqNumber((x + h)) + (" lands on ") + rt.seqNumber((x * x), 3) + (" to ") + rt.seqNumber(((x + h) * (x + h)), 3))), ((context, size) => {
let unit = (((size.width - 24) - 30) / 4);
let top = SubstFrame(rt.point(24, 44), unit, 1);
let low = SubstFrame(rt.point(24, 160), unit, 1);
$L1: for (const value of rt.iter(substSteps(0, 2, 20))) {

Ctx_seqLine(context, SubstFrame_point(top, value, 0), SubstFrame_point(low, (value * value), 0), rt.alpha(rt.color.tertiary, 0.45), 1);
}
let beam = rt.paths.empty();
(beam = rt.paths.lines(beam, [SubstFrame_point(top, x, 0), SubstFrame_point(top, (x + h), 0), SubstFrame_point(low, ((x + h) * (x + h)), 0), SubstFrame_point(low, (x * x), 0)]));
(beam = rt.paths.close(beam));
rt.ctx.fill(context, beam, rt.alpha(SeqColor_marker(), 0.35));
Ctx_seqLine(context, SubstFrame_point(top, 0, 0), SubstFrame_point(top, 2, 0), rt.color.tertiary, 2);
Ctx_seqLine(context, SubstFrame_point(low, 0, 0), SubstFrame_point(low, 4, 0), rt.color.tertiary, 2);
$L2: for (const value$2 of rt.iter([0.0, 1, 2])) {

Ctx_seqLabel(context, rt.seqNumber(value$2), rt.point(SubstFrame_point(top, value$2, 0).x, 22));
}
$L3: for (const value$3 of rt.iter([0.0, 1, 2, 3, 4])) {

Ctx_seqLabel(context, rt.seqNumber(value$3), rt.point(SubstFrame_point(low, value$3, 0).x, 178));
}
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SubstFrame_point(top, x, 0).x, 39, (unit * h), 10)), SeqColor_marker());
rt.ctx.fill(context, rt.paths.rect(rt.paths.empty(), rt.rect(SubstFrame_point(low, (x * x), 0).x, 155, Math.max(1.5, (unit * image)), 10)), SeqColor_point());
Ctx_seqLabel(context, "x", rt.point((SubstFrame_point(top, 2, 0).x + 12), 44), rt.unit.leading, rt.color.ink, 14, true);
Ctx_seqLabel(context, "u", rt.point((SubstFrame_point(low, 4, 0).x + 12), 160), rt.unit.leading, rt.color.ink, 14, true);
Ctx_seqLabel(context, "u = x²", rt.point((size.width - 12), 84), rt.unit.trailing, rt.color.ink, 14, true);
}));
let $__builder2$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = SubstReadout(rt.text("Breite auf der u-Achse", "Width on the u-axis"), rt.seqNumber(image, 4), SeqColor_point());
let $__builder1$2 = SubstReadout(rt.text("Dehnung (neu : alt)", "Stretch (new : old)"), rt.seqNumber(factor, 2, true));
let $__builder2 = SubstReadout(rt.text("Ableitung 2x", "Derivative 2x"), rt.seqNumber((2 * x), 2, true));
return rt.v.block($__builder0$2, $__builder1$2, $__builder2);
}));
let $__builder3 = SeqSlider(rt.text("Linker Rand x", "Left edge x"), ("x = " + rt.seqNumber(x, 2, true)), rt.binding(self, "start"), new rt.Range(0, 1.5, true), 0.05);
let $__builder4 = SubstStretchVisual_status(self, x, h, factor);
return rt.v.block($__builder0, $__builder1, $__builder2$2, $__builder3, $__builder4);
})), "selection", self.start);
return $__builder0$3;
}
export function SubstStretchVisual_status(self, x, h, factor) {
if ((Math.abs((factor - 1)) < ((h < 0.1) ? 0.051 : 0.026))) {
return SeqStatus(SeqStatus_Mood.good, ((h < 0.1) ? rt.text("Fast unverändert: Bei x = 0,5 ist 2x = 1. Links davon wird gestaucht, rechts gestreckt.", "Almost unchanged: at x = 0.5 we have 2x = 1. To the left strips shrink, to the right they stretch.") : rt.text("Hier bleibt die Breite gleich. Das 2x passt aber noch nicht genau. Mach den Streifen schmaler.", "Here the width stays the same. But 2x does not match exactly yet. Make the strip narrower.")));
}
if ((h < 0.1)) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Beim schmalen Streifen stimmt die Dehnung fast mit 2x überein. Der Unterschied ist nur noch 0,05.", "For the narrow strip the stretch almost equals 2x. The difference is only 0.05."));
}
return SeqStatus(SeqStatus_Mood.neutral, ((factor < 1) ? rt.text("Der Streifen wird schmaler. Wo behält er seine Breite?", "The strip gets narrower. Where does it keep its width?") : rt.text(("" + ("Der Streifen wird ") + rt.seqNumber(factor, 1) + ("-mal so breit. Wo behält er seine Breite?")), ("" + ("The strip gets ") + rt.seqNumber(factor, 1) + (" times as wide. Where does it keep its width?")))));
}
export const SubstSpotVisual = rt.struct("SubstSpotVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "candidate", w: 'State', d: () => (-1) }], { body: (self) => SubstSpotVisual_body(self) });
export const SubstSpotVisual_Candidate = rt.struct("SubstSpotVisual_Candidate", 'plain', [{ n: "u" }, { n: "du" }, { n: "result" }, { n: "works" }, { n: "text" }]);
export const SubstSpotVisual_Item = rt.struct("SubstSpotVisual_Item", 'plain', [{ n: "integrand" }, { n: "candidates" }]);
export function SubstSpotVisual_items(self) {
return [SubstSpotVisual_Item("x^2\\sqrt{x^3+1}", [SubstSpotVisual_Candidate("x^2", "2x\\,dx", "\\int \\frac{1}{2}x\\sqrt{x^3+1}\\,du", false, rt.text("Es ist noch x übrig, sogar unter der Wurzel. Diese Wahl vereinfacht nichts.", "There is still x left, even under the root. This choice simplifies nothing.")), SubstSpotVisual_Candidate("x^3+1", "3x^2\\,dx", "\\frac{1}{3}\\int \\sqrt{u}\\,du", true, rt.text("Kein x mehr da. Das x² ist in du aufgegangen, die fehlende 3 gleicht 1/3 aus.", "No x left. The x² went into du, and 1/3 makes up for the missing 3.")), SubstSpotVisual_Candidate("\\sqrt{x^3+1}", "\\frac{3x^2}{2\\sqrt{x^3+1}}\\,dx", "\\frac{2}{3}\\int u^2\\,du", true, rt.text("Geht auch. Aus u² = x³ + 1 folgt 2u du = 3x² dx, und kein x bleibt übrig.", "Works too. From u² = x³ + 1 we get 2u du = 3x² dx, and no x is left."))]), SubstSpotVisual_Item("\\sin^2 x \\cos x", [SubstSpotVisual_Candidate("\\cos x", "-\\sin x\\,dx", "-\\int u \\sin x\\,du", false, rt.text("Ein sin x ist übrig. Die Ableitung von cos x kommt zu oft vor.", "One sin x is left over. The derivative of cos x appears once too often.")), SubstSpotVisual_Candidate("\\sin^2 x", "2\\sin x \\cos x\\,dx", "\\int \\frac{1}{2}\\sin x\\,du", false, rt.text("Ein sin x ist übrig. Nimm nur das, was quadriert wird, also sin x ohne das Quadrat.", "One sin x is left over. Take only what is being squared, so sin x without the square.")), SubstSpotVisual_Candidate("\\sin x", "\\cos x\\,dx", "\\int u^2\\,du", true, rt.text("Passt genau: cos x ist die Ableitung von sin x und verschwindet in du.", "A perfect fit: cos x is the derivative of sin x and disappears into du."))]), SubstSpotVisual_Item("\\frac{\\ln x}{x}", [SubstSpotVisual_Candidate("\\ln x", "\\frac{1}{x}\\,dx", "\\int u\\,du", true, rt.text("Passt genau: 1/x ist die Ableitung von ln x und verschwindet in du.", "A perfect fit: 1/x is the derivative of ln x and disappears into du.")), SubstSpotVisual_Candidate("\\frac{1}{x}", "-\\frac{1}{x^2}\\,dx", "-\\int x \\ln x\\,du", false, rt.text("Es ist x · ln x übrig. Das ist schwerer als vorher.", "x · ln x is left over. That is harder than before."))]), SubstSpotVisual_Item("e^{x^2}", [SubstSpotVisual_Candidate("x^2", "2x\\,dx", "\\int \\frac{1}{2x}e^u\\,du", false, rt.text("Es bleibt 1/(2x) übrig, denn der Faktor 2x fehlt im Integral.", "1/(2x) is left over, because the factor 2x is missing in the integral.")), SubstSpotVisual_Candidate("e^{x^2}", "2x\\,e^{x^2}\\,dx", "\\int \\frac{1}{2x}\\,du", false, rt.text("Wieder bleibt 1/(2x) übrig. Ohne einen Faktor x im Integral hilft hier keine Wahl.", "Again 1/(2x) is left over. Without a factor x in the integral no choice helps here."))])];
}
export function SubstSpotVisual_body(self) {
let item = rt.seq.at(SubstSpotVisual_items(self), self.choice);
let chosen = (rt.seq.contains(rt.seq.indices(item.candidates), self.candidate) ? rt.seq.at(item.candidates, self.candidate) : null);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(rt.seq.map(SubstSpotVisual_items(self), (($0) => ("" + ("\\(") + $0.integrand + ("\\)")))), ({ get: (() => self.choice), set: (($0$2) => {
self.choice = $0$2;
self.candidate = (-1);
}) }));
let $__builder1$2 = rt.v.background(rt.v.color(rt.v.padAll(rt.v.vstack(0, 12, (() => {
let $__builder0$2 = rt.v.flex(rt.v.flex(rt.v.fixed(rt.v.math(("" + ("\\(\\int ") + item.integrand + ("\\,dx\\)")), 21, true)), undefined, undefined, Infinity), undefined, undefined, undefined, 50);
let $__builder1 = null;
{ let $c1, chosen$2; if (($c1 = chosen, true) && $c1 != null && (chosen$2 = $c1, true)) {
let $__builder2 = SubstSpotVisual_row(self, "\\(du\\)", ("" + ("\\(") + chosen$2.du + ("\\)")));
let $__builder3 = SubstSpotVisual_row(self, rt.text("Neu", "New"), ("" + ("\\(") + chosen$2.result + ("\\)")), (chosen$2.works ? SeqColor_good() : SeqColor_bad()));
let $__builder4 = rt.v.block($__builder2, $__builder3);
$__builder1 = rt.v.maybe($__builder4);
} else {
$__builder1 = rt.v.maybe(null);
} }
return rt.v.block($__builder0$2, $__builder1);
})), 12), rt.color.ink), rt.v.fill(rt.v.rounded(16), rt.color.headerTint));
let $__builder2$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Wähle u:", "Choose u:")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder3$2 = SeqChips(rt.seq.map(item.candidates, (($0$3) => ("" + ("\\(") + $0$3.u + ("\\)")))), rt.binding(self, "candidate"));
let $__builder4$2;
{ let $c2, chosen$3; if (($c2 = chosen, true) && $c2 != null && (chosen$3 = $c2, true)) {
let $__builder5 = SeqStatus((chosen$3.works ? SeqStatus_Mood.good : SeqStatus_Mood.bad), chosen$3.text);
let $__builder6 = $__builder5;
$__builder4$2 = rt.v.either(0, $__builder6);
} else {
let $__builder7 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Welche innere Funktion hat ihre Ableitung als Faktor neben sich?", "Which inner function has its derivative next to it as a factor?"));
let $__builder8 = $__builder7;
$__builder4$2 = rt.v.either(1, $__builder8);
} }
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3$2, $__builder4$2);
})), "success", (rt.opt(chosen, ($o3) => $o3.works) ?? false), ((_u, now) => now));
return $__builder0$3;
}
export function SubstSpotVisual_row(self, title, formula, color = rt.color.ink) {
return rt.v.flex(rt.v.hstack(undefined, 12, (() => {
let $__builder0 = rt.v.frame(rt.v.color(rt.v.fixed(rt.v.math(title, 15, true)), rt.color.secondary), 42, undefined, rt.al.leading);
let $__builder1 = rt.v.color(rt.v.fixed(rt.v.math(formula, 18, true)), color);
let $__builder2 = rt.v.spacer(0);
return rt.v.block($__builder0, $__builder1, $__builder2);
})), undefined, undefined, undefined, 36);
}
export const SubstRewindVisual = rt.struct("SubstRewindVisual", 'view', [{ n: "a", w: 'State', d: () => (-1.0) }, { n: "b", w: 'State', d: () => 2.0 }], { body: (self) => SubstRewindVisual_body(self) });
export function SubstRewindVisual_amount(self, u) {
return ((6 * u) - ((u * u) / 2));
}
export function SubstRewindVisual_body(self) {
let ua = (self.a * self.a); let ub = (self.b * self.b);
let total = (SubstRewindVisual_amount(self, ub) - SubstRewindVisual_amount(self, ua));
let isZero = (Math.abs(total) < 1e-6);
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqPlot(330, rt.text(("" + ("Integral von ") + rt.seqNumber(self.a, 1) + (" bis ") + rt.seqNumber(self.b, 1) + (" gleich ") + rt.seqNumber(total, 2)), ("" + ("Integral from ") + rt.seqNumber(self.a, 1) + (" to ") + rt.seqNumber(self.b, 1) + (" equals ") + rt.seqNumber(total, 2))), ((context, size) => {
let unit = (((size.width - 24) - 30) / 4);
let top = SubstFrame(rt.point((24 + (2 * unit)), 98), unit, 7);
let low = SubstFrame(rt.point(24, 280), unit, 11);
let h = (($0) => ((2 * $0) * (6 - ($0 * $0))));
Ctx_substArea(context, top, self.a, 0, SeqColor_bad(), undefined, h);
Ctx_substArea(context, top, 0, self.b, SeqColor_good(), undefined, h);
Ctx_substCurve(context, top, substSteps((-2), 2), rt.color.tertiary, 2, undefined, h);
Ctx_substCurve(context, top, substSteps(self.a, 0), SeqColor_bad(), undefined, undefined, h);
Ctx_substCurve(context, top, substSteps(0, self.b), SeqColor_good(), undefined, undefined, h);
Ctx_substAxis(context, top, (-2), 2, [(-2), (-1), 1, 2], "x");
Ctx_seqLabel(context, rt.text("zurückspulen", "rewinding"), rt.point(SubstFrame_point(top, (-1), 0).x, 20), undefined, SeqColor_bad(), 13, true);
Ctx_seqLabel(context, rt.text("vorwärts", "forward"), rt.point(SubstFrame_point(top, 1, 0).x, 180), undefined, SeqColor_good(), 13, true);
Ctx_substArea(context, low, Math.min(ua, ub), Math.max(ua, ub), ((ub >= ua) ? SeqColor_good() : SeqColor_bad()), undefined, (($0$2) => (6 - $0$2)));
Ctx_substCurve(context, low, [0, 4], SeqColor_point(), undefined, undefined, (($0$3) => (6 - $0$3)));
Ctx_substAxis(context, low, 0, 4, [0, 1, 2, 3, 4], "u");
SubstRewindVisual_arrow(self, context, SubstFrame_point(low, ua, 0), SubstFrame_point(low, 0, 0), 24, SeqColor_bad());
SubstRewindVisual_arrow(self, context, SubstFrame_point(low, 0, 0), SubstFrame_point(low, ub, 0), 36, SeqColor_good());
}));
let $__builder1$2 = rt.v.tabular(rt.v.font(rt.v.hstack(undefined, undefined, (() => {
let $__builder0$2 = rt.v.color(rt.v.text(("a² = " + rt.seqNumber(ua, 2))), SeqColor_bad());
let $__builder1 = rt.v.spacer();
let $__builder2 = rt.v.color(rt.v.text(("b² = " + rt.seqNumber(ub, 2))), SeqColor_good());
return rt.v.block($__builder0$2, $__builder1, $__builder2);
})), rt.appFont(15, "bold")));
let $__builder2$2 = SubstReadout(rt.text("Integral von a bis b", "Integral from a to b"), rt.seqNumber(total, 2), (isZero ? SeqColor_point() : ((total > 0) ? SeqColor_good() : SeqColor_bad())));
let $__builder3 = SeqSlider(rt.text("Start a", "Start a"), ("a = " + rt.seqNumber(self.a, 1, true)), rt.binding(self, "a"), new rt.Range((-2), 0, true), 0.1);
let $__builder4 = SeqSlider(rt.text("Ende b", "End b"), ("b = " + rt.seqNumber(self.b, 1, true)), rt.binding(self, "b"), new rt.Range(0, 2, true), 0.1);
let $__builder5 = SubstRewindVisual_status(self, isZero, total);
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3, $__builder4, $__builder5);
})), "success", isZero, ((_u, now) => now));
return $__builder0$3;
}
export function SubstRewindVisual_arrow(self, context, p, q, drop, color) {
if (!((Math.abs((p.x - q.x)) > 6))) {
return;
}
let end = rt.point(q.x, (q.y + drop)); let side = ((q.x > p.x) ? (-7) : 7);
Ctx_seqLine(context, rt.point(p.x, (p.y + drop)), end, color, 3);
Ctx_seqLine(context, rt.point((end.x + side), (end.y - 4)), end, color, 3);
Ctx_seqLine(context, rt.point((end.x + side), (end.y + 4)), end, color, 3);
}
export function SubstRewindVisual_status(self, isZero, total) {
if ((isZero && (self.b < 0.05))) {
return SeqStatus(SeqStatus_Mood.neutral, rt.text("Der Film hat keine Länge, also ist das Integral 0. Findest du auch eine Einstellung mit a und b ungleich 0?", "The film has no length, so the integral is 0. Can you also find a setting with a and b different from 0?"));
}
if (isZero) {
return SeqStatus(SeqStatus_Mood.good, rt.text("Alles hebt sich auf. Der Film endet zur selben echten Zeit, zu der er begonnen hat: a² = b².", "Everything cancels. The film ends at the same real time at which it began: a² = b²."));
}
return ((total > 0) ? SeqStatus(SeqStatus_Mood.neutral, rt.text("Es wird mehr abgespielt als zurückgespult. Übrig bleibt nur das Stück zwischen a² und b².", "More is played than rewound. Only the piece between a² and b² remains.")) : SeqStatus(SeqStatus_Mood.neutral, rt.text("Es wird mehr zurückgespult als abgespielt. Das Integral ist negativ, und b² liegt links von a².", "More is rewound than played. The integral is negative, and b² lies to the left of a².")));
}
export const SubstCircleVisual = rt.struct("SubstCircleVisual", 'view', [{ n: "degrees", w: 'State', d: () => 30.0 }], { body: (self) => SubstCircleVisual_body(self) });
export function SubstCircleVisual_body(self) {
let t = ((self.degrees * Math.PI) / 180);
let x = Math.sin(t); let y = Math.cos(t);
let $__builder0$3 = rt.v.haptic(SeqCard((() => {
let $__builder0 = SeqPlot(262, rt.text(("" + ("Viertelkreis, Winkel ") + rt.int(Math.trunc(self.degrees)) + (" Grad, x gleich ") + rt.seqNumber(x)), ("" + ("Quarter circle, angle ") + rt.int(Math.trunc(self.degrees)) + (" degrees, x equals ") + rt.seqNumber(x))), ((context, size) => {
let r = 212;
let frame = SubstFrame(rt.point(((size.width - r) / 2), 236), r, r);
let arc = ((from, to) => rt.seq.map(substSteps(from, to, 60), (($0) => SubstFrame_point(frame, Math.sin($0), Math.cos($0)))));
let sector = rt.paths.empty(); let triangle = rt.paths.empty(); let curve = rt.paths.empty();
(sector = rt.paths.lines(sector, rt.seq.concat([frame.origin], arc(0, t))));
(sector = rt.paths.close(sector));
(triangle = rt.paths.lines(triangle, [frame.origin, SubstFrame_point(frame, x, 0), SubstFrame_point(frame, x, y)]));
(triangle = rt.paths.close(triangle));
(curve = rt.paths.lines(curve, arc(0, (Math.PI / 2))));
rt.ctx.fill(context, sector, rt.alpha(SeqColor_point(), 0.3));
rt.ctx.fill(context, triangle, rt.alpha(SeqColor_good(), 0.3));
Ctx_seqLine(context, frame.origin, SubstFrame_point(frame, 1.08, 0), rt.color.tertiary, 1.5);
Ctx_seqLine(context, frame.origin, SubstFrame_point(frame, 0, 1.05), rt.color.tertiary, 1.5);
rt.ctx.stroke(context, curve, SeqColor_point(), 3);
Ctx_seqLine(context, frame.origin, SubstFrame_point(frame, x, y), rt.color.secondary, 2);
Ctx_seqLine(context, SubstFrame_point(frame, x, 0), SubstFrame_point(frame, x, y), SeqColor_good(), 3);
Ctx_seqLine(context, frame.origin, SubstFrame_point(frame, x, 0), SeqColor_marker(), 5);
Ctx_seqDot(context, SubstFrame_point(frame, x, y), SeqColor_point(), 6);
if ((self.degrees >= 20)) {
Ctx_seqLabel(context, "t", SubstFrame_point(frame, (0.3 * Math.sin((t / 2))), (0.3 * Math.cos((t / 2)))), undefined, SeqColor_point(), 16, true);
}
Ctx_seqLabel(context, "0", rt.point(frame.origin.x, 250));
Ctx_seqLabel(context, "1", rt.point(SubstFrame_point(frame, 1, 0).x, 250));
Ctx_seqLabel(context, "1", rt.point((frame.origin.x - 10), SubstFrame_point(frame, 0, 1).y), rt.unit.trailing);
if (((x > 0.12) && (x < 0.9))) {
Ctx_seqLabel(context, "x = sin t", rt.point(Math.min(Math.max(SubstFrame_point(frame, x, 0).x, (frame.origin.x + 40)), ((frame.origin.x + r) - 42)), 250), undefined, rt.color.ink, 12, true);
}
}));
let $__builder1$2 = rt.v.vstack(undefined, 6, (() => {
let $__builder0$2 = SubstReadout(rt.text("Sektor  t/2", "Sector  t/2"), rt.seqNumber((t / 2), 3, true), SeqColor_point());
let $__builder1 = SubstReadout(rt.text("Dreieck  ½ · sin t · cos t", "Triangle  ½ · sin t · cos t"), rt.seqNumber(((x * y) / 2), 3, true), SeqColor_good());
let $__builder2 = SubstReadout(rt.text("Fläche unter dem Bogen", "Area under the arc"), rt.seqNumber(((t / 2) + ((x * y) / 2)), 3, true));
return rt.v.block($__builder0$2, $__builder1, $__builder2);
}));
let $__builder2$2 = SeqSlider(rt.text("Winkel t", "Angle t"), (("" + rt.int(Math.trunc(self.degrees)) + ("° = ")) + rt.seqNumber(t, 2)), rt.binding(self, "degrees"), new rt.Range(0, 90, true), 5);
let $__builder3 = SeqStatus(((self.degrees > 89) ? SeqStatus_Mood.good : SeqStatus_Mood.neutral), ((self.degrees > 89) ? rt.text("Das Dreieck ist verschwunden, der Sektor ist der ganze Viertelkreis: π/4 ≈ 0,785.", "The triangle has vanished, the sector is the whole quarter circle: π/4 ≈ 0.785.") : ((self.degrees < 1) ? rt.text("Noch ist keine Fläche da. Vergrößere den Winkel.", "There is no area yet. Increase the angle.") : rt.text("Blau ist ein Stück Torte zum Winkel t, grün ein rechtwinkliges Dreieck. Was passiert bei 90°?", "Blue is a slice of pie with angle t, green a right triangle. What happens at 90°?"))));
return rt.v.block($__builder0, $__builder1$2, $__builder2$2, $__builder3);
})), "selection", self.degrees);
return $__builder0$3;
}
export const SubstMatchVisual = rt.struct("SubstMatchVisual", 'view', [{ n: "choice", w: 'State', d: () => 0 }, { n: "p", w: 'State', d: () => 0.0 }, { n: "q", w: 'State', d: () => 3.0 }], { body: (self) => SubstMatchVisual_body(self) });
export function SubstMatchVisual_body(self) {
let b = rt.seq.at([2.0, (-4.0)], self.choice); let c = rt.seq.at([5.0, 6.0], self.choice);
let shiftFits = (Math.abs(((2 * self.p) - b)) < 1e-9);
let fits = (shiftFits && (Math.abs((((self.p * self.p) + self.q) - c)) < 1e-9));
let $__builder0$3 = rt.v.hapticWhen(SeqCard((() => {
let $__builder0 = SeqChips(["\\(x^2+2x+5\\)", "\\(x^2-4x+6\\)"], ({ get: (() => self.choice), set: (($0) => {
self.choice = $0;
self.p = 0;
self.q = 3;
}) }));
let $__builder1 = SeqPlot(220, rt.text(("" + ("Zwei Glockenkurven, p gleich ") + rt.seqNumber(self.p) + (", q gleich ") + rt.seqNumber(self.q)), ("" + ("Two bell curves, p equals ") + rt.seqNumber(self.p) + (", q equals ") + rt.seqNumber(self.q))), ((context, size) => {
let scale = SeqScale(new rt.Range((-6), 6, true), new rt.Range(0, 0.56, true), size);
Ctx_seqAxes(context, scale, [(-6), (-4), (-2), 0, 2, 4, 6], [0, 0.25, 0.5]);
let xs = substSteps((-6), 6, 160);
let target = rt.paths.empty(); let own = rt.paths.empty();
(target = rt.paths.lines(target, rt.seq.map(xs, (($0$2) => SeqScale_point(scale, $0$2, (1 / ((($0$2 * $0$2) + (b * $0$2)) + c)))))));
(own = rt.paths.lines(own, rt.seq.map(xs, (($0$3) => SeqScale_point(scale, $0$3, (1 / ((($0$3 + self.p) * ($0$3 + self.p)) + self.q)))))));
rt.ctx.stroke(context, target, (fits ? SeqColor_good() : SeqColor_point()), (fits ? 5 : 3.5));
rt.ctx.stroke(context, own, (fits ? rt.color.ink : SeqColor_bad()), rt.strokeStyle(2.5, "round", undefined, undefined, [6, 5]));
}));
let $__builder2 = rt.v.vstack(0, 4, (() => {
let $__builder0$2 = rt.v.color(rt.v.font(rt.v.text(rt.text("Dein Nenner, ausmultipliziert", "Your denominator, expanded")), rt.appFont(14, "semibold")), rt.color.secondary);
let $__builder1$2 = rt.v.minScale(rt.v.lineLimit(rt.v.tabular(rt.v.color(rt.v.font(rt.v.text(((self.p === 0) ? SubstMatchVisual_expanded(self) : ((SubstMatchVisual_square(self) + " = ") + SubstMatchVisual_expanded(self)))), rt.appFont(17, "bold")), (fits ? SeqColor_good() : rt.color.ink))), 1), 0.7);
return rt.v.block($__builder0$2, $__builder1$2);
}));
let $__builder3 = SeqSlider(rt.text("Verschiebung p", "Shift p"), ("p = " + rt.seqNumber(self.p)), rt.binding(self, "p"), new rt.Range((-3), 3, true));
let $__builder4 = SeqSlider(rt.text("Zahl q", "Number q"), ("q = " + rt.seqNumber(self.q)), rt.binding(self, "q"), new rt.Range(2, 6, true));
let $__builder5;
if (fits) {
let $__builder6 = SeqStatus(SeqStatus_Mood.good, ((self.choice === 0) ? rt.text("Gefunden: (x + 1)² + 4. Hier ist a² = 4, also teilst du im arctan durch 2.", "Found it: (x + 1)² + 4. Here a² = 4, so inside the arctan you divide by 2.") : rt.text("Gefunden: (x − 2)² + 2. Hier ist a² = 2, also teilst du im arctan durch √2.", "Found it: (x − 2)² + 2. Here a² = 2, so inside the arctan you divide by √2.")));
let $__builder7 = $__builder6;
$__builder5 = rt.v.either(0, rt.v.either(0, $__builder7));
} else if (shiftFits) {
let $__builder8 = SeqStatus(SeqStatus_Mood.neutral, rt.text("Die Verschiebung stimmt, der Term mit x passt. Jetzt fehlt nur noch die Zahl hinten.", "The shift is right, the term with x fits. Now only the constant at the end is off."));
let $__builder9 = $__builder8;
$__builder5 = rt.v.either(0, rt.v.either(1, $__builder9));
} else {
let $__builder10 = SeqStatus(SeqStatus_Mood.neutral, rt.text(("" + ("Achte zuerst auf den Term mit x: Er soll ") + SubstMatchVisual_term(self, b) + (" heißen.")), ("" + ("Look at the term with x first: it should be ") + SubstMatchVisual_term(self, b) + ".")));
let $__builder11 = $__builder10;
$__builder5 = rt.v.either(1, $__builder11);
}
return rt.v.block($__builder0, $__builder1, $__builder2, $__builder3, $__builder4, $__builder5);
})), "success", fits, ((_u, now) => now));
return $__builder0$3;
}
export function SubstMatchVisual_term(self, value) {
return (rt.seqNumber(value) + "x");
}
export function SubstMatchVisual_signed(self, value, suffix = "") {
return ((value === 0) ? "" : ((((value > 0) ? " + " : " − ") + rt.seqNumber(Math.abs(value))) + suffix));
}
export function SubstMatchVisual_square(self) {
return ((self.p === 0) ? ("x²" + SubstMatchVisual_signed(self, self.q)) : ((("(x" + SubstMatchVisual_signed(self, self.p)) + ")²") + SubstMatchVisual_signed(self, self.q)));
}
export function SubstMatchVisual_expanded(self) {
return (("x²" + SubstMatchVisual_signed(self, (2 * self.p), "x")) + SubstMatchVisual_signed(self, ((self.p * self.p) + self.q)));
}
