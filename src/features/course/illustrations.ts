/**
 * Kleine Zeichnungen zu den Abschnitten der Kursseite, portiert aus CourseIllustration.swift.
 * Der Name steht im Katalog (`CatalogGroup.illustration`); für weitere Kurse hier eine Zeichnung ergänzen.
 * Reine Geometrie ohne Oberfläche: Pfade auf einer Fläche von 160 × 90.
 */
export const ILLUSTRATION_SIZE = { width: 160, height: 90 } as const;

export type IllustrationColor = 'curve' | 'axis' | 'orange' | 'yellow' | 'white';

export interface IllustrationPath {
  d: string;
  fill?: IllustrationColor;
  stroke?: IllustrationColor;
  opacity?: number;
  strokeWidth?: number;
  dash?: readonly [number, number];
}

type Point = readonly [number, number];
type Range = readonly [number, number];

const { width: W, height: H } = ILLUSTRATION_SIZE;
/** Strichstärke */
const LW = 2;
const { PI, abs, atan2, cos, exp, hypot, max, min, sin } = Math;

const n = (value: number) => String(Math.round(value * 100) / 100);
const polyline = (points: readonly Point[]) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${n(x)} ${n(y)}`).join('');
const ellipse = ([x, y]: Point, rx: number, ry = rx) =>
  `M${n(x - rx)} ${n(y)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`;

/** Koordinatensystem (x nach rechts, y nach oben) auf der Zeichenfläche. */
interface Window {
  x: Range;
  y: Range;
  at: (x: number, y: number) => Point;
}
const window = (x: Range, y: Range): Window => ({
  x,
  y,
  at: (px, py) => [((px - x[0]) / (x[1] - x[0])) * W, ((y[1] - py) / (y[1] - y[0])) * H],
});
/** Gleicher Maßstab in beiden Richtungen, damit Kreise rund bleiben. */
function evenWindow([cx, cy]: Point, height: number): Window {
  const width = (height * W) / H;
  return window([cx - width / 2, cx + width / 2], [cy - height / 2, cy + height / 2]);
}
const graph = (w: Window, [from, to]: Range, f: (x: number) => number): Point[] =>
  Array.from({ length: 161 }, (_, i) => {
    const x = from + ((to - from) * i) / 160;
    return w.at(x, f(x));
  });
const arc = (w: Window, [cx, cy]: Point, radius: number, from: number, to: number): Point[] =>
  Array.from({ length: 61 }, (_, i) => {
    const a = from + ((to - from) * i) / 60;
    return w.at(cx + radius * cos(a), cy + radius * sin(a));
  });

class Pen {
  readonly paths: IllustrationPath[] = [];

  line(points: readonly Point[], stroke: IllustrationColor, options: Omit<IllustrationPath, 'd' | 'stroke' | 'fill'> = {}) {
    this.paths.push({ d: polyline(points), stroke, strokeWidth: LW, ...options });
  }
  axes(w: Window, x: number | null, y: number | null) {
    if (x !== null) this.line([w.at(x, w.y[0]), w.at(x, w.y[1])], 'axis', { strokeWidth: LW * 0.7 });
    if (y !== null) this.line([w.at(w.x[0], y), w.at(w.x[1], y)], 'axis', { strokeWidth: LW * 0.7 });
  }
  dot(center: Point, radius: number, fill: IllustrationColor) {
    this.paths.push({ d: ellipse(center, radius), fill });
  }
  ring(center: Point) {
    const d = ellipse(center, LW * 1.9);
    this.paths.push({ d, fill: 'white' }, { d, stroke: 'orange', strokeWidth: LW });
  }
  arrow(start: Point, end: Point, color: IllustrationColor, head = LW * 3.6) {
    const angle = atan2(end[1] - start[1], end[0] - start[0]);
    const tip = (a: number): Point => [end[0] + cos(a) * head, end[1] + sin(a) * head];
    this.line([start, end], color);
    this.line([tip(angle + 2.55), end, tip(angle - 2.55)], color);
  }
  fill(points: readonly Point[], fill: IllustrationColor, opacity = 0.95) {
    this.paths.push({ d: `${polyline(points)}Z`, fill, opacity });
  }
  outline(points: readonly Point[], stroke: IllustrationColor) {
    this.paths.push({ d: `${polyline(points)}Z`, stroke, strokeWidth: LW });
  }
}

const DASH = [LW * 2, LW * 1.6] as const;

const DRAWINGS: Record<string, (pen: Pen) => void> = {
  /** Folge, die abwechselnd von oben und unten gegen ihren Grenzwert läuft. */
  sequence(pen) {
    const w = window([0, 14], [-1.05, 1.15]);
    pen.axes(w, 0.35, -0.95);
    pen.line([w.at(0.35, 0), w.at(13.8, 0)], 'orange', { opacity: 0.75, dash: [LW * 2.6, LW * 1.8] });
    for (let i = 1; i <= 13; i++) pen.dot(w.at(i + 0.5, (i % 2 ? 1 : -1) * 0.76 ** (i - 1)), LW * 1.45, 'curve');
  },
  /** sin x / x mit Lücke bei 0. */
  limit(pen) {
    const w = window([-10.6, 10.6], [-0.42, 1.18]);
    pen.axes(w, 0, 0);
    pen.line(graph(w, [-10.2, 10.2], (x) => (abs(x) < 1e-6 ? 1 : sin(x) / x)), 'curve');
    pen.ring(w.at(0, 1));
  },
  /** x³ − 3x mit Tangente. */
  tangent(pen) {
    const w = window([-2.4, 2.4], [-3.3, 3.4]);
    const f = (x: number) => x ** 3 - 3 * x;
    pen.axes(w, 0, 0);
    pen.line(graph(w, [-2.14, 2.14], f), 'curve');
    const a = -0.45;
    const slope = 3 * a * a - 3;
    pen.line([-1.28, 0.4].map((x) => w.at(x, f(a) + slope * (x - a))), 'orange');
    pen.ring(w.at(a, f(a)));
  },
  /** Fläche unter einem Graphen. */
  area(pen) {
    const w = window([-0.4, 10.4], [-0.5, 5.3]);
    // Vier Stützpunkte mit Steigung, dazwischen kubisch verbunden.
    const knots = [
      { x: 0, y: 1.15, m: 1.35 },
      { x: 2.5, y: 2.95, m: 0 },
      { x: 5.8, y: 1.75, m: 0 },
      { x: 10, y: 5, m: 0.9 },
    ];
    const f = (x: number) => {
      const i = min(max(knots.filter((k) => k.x <= x).length - 1, 0), knots.length - 2);
      const [a, b] = [knots[i], knots[i + 1]];
      const h = b.x - a.x;
      const t = (x - a.x) / h;
      return (
        a.y * (2 * t ** 3 - 3 * t * t + 1) +
        a.m * h * (t ** 3 - 2 * t * t + t) +
        b.y * (3 * t * t - 2 * t ** 3) +
        b.m * h * (t ** 3 - t * t)
      );
    };
    const [left, right] = [2, 8];
    pen.fill([w.at(left, 0), ...graph(w, [left, right], f), w.at(right, 0)], 'yellow');
    pen.axes(w, 0, 0);
    for (const x of [left, right]) pen.line([w.at(x, 0), w.at(x, f(x))], 'orange');
    pen.line(graph(w, [0, 10], f), 'curve');
  },
  /** Höhenlinien mit Gradient. */
  contours(pen) {
    const ry = H * 0.45;
    const rx = min(ry * 1.41, W * 0.42);
    const [cx, cy] = [W * 0.44, H * 0.53];
    for (const scale of [1, 0.75, 0.5, 0.26]) {
      const d = ellipse([cx, cy], rx * scale, ry * scale);
      pen.paths.push({ d, fill: 'curve', opacity: 0.08 }, { d, stroke: 'curve', strokeWidth: LW });
    }
    const start: Point = [cx + rx * 0.37, cy - ry * 0.34];
    pen.arrow(start, [cx + rx * 0.79, max(cy - ry * 1.09, LW)], 'orange', LW * 4.2);
    pen.dot(start, LW * 1.7, 'orange');
  },
  /** Rechteckschwingung und ihre dritte Fourier-Näherung. */
  fourier(pen) {
    const w = window([-0.25, 12.75], [-1.35, 1.35]);
    pen.axes(w, 0, 0);
    const flat = PI / 4;
    const square: Point[] = [w.at(0, flat)];
    for (let k = 1; k <= 4; k++) {
      const sign = k % 2 ? 1 : -1;
      square.push(w.at(k * PI, sign * flat));
      if (k < 4) square.push(w.at(k * PI, -sign * flat));
    }
    pen.line(square, 'orange', { opacity: 0.8, dash: DASH });
    pen.line(graph(w, [0, 4 * PI], (x) => sin(x) + sin(3 * x) / 3 + sin(5 * x) / 5), 'curve');
  },
  /** Fallende Dominosteine. */
  dominoes(pen) {
    const w = evenWindow([0, 1.05], 2.7);
    const half = ((w.x[1] - w.x[0]) / 2) * 0.86;
    pen.line([w.at(-half, 0), w.at(half, 0)], 'axis', { strokeWidth: LW * 0.7 });
    const tilts = [1.02, 0.86, 0.62, 0.3, 0, 0, 0];
    tilts.forEach((tilt, i) => {
      // Drehpunkt ist die rechte untere Kante.
      const x = -half * 0.93 + ((half * 1.9) / tilts.length) * i + 0.24;
      const top = [sin(tilt) * 1.75, cos(tilt) * 1.75];
      const thick = [cos(tilt) * 0.24, -sin(tilt) * 0.24];
      const points = [w.at(x, 0), w.at(x + top[0], top[1]), w.at(x + top[0] - thick[0], top[1] - thick[1]), w.at(x - thick[0], -thick[1])];
      pen.fill(points, i === 3 ? 'yellow' : 'white', i === 3 ? 0.95 : 0.85);
      pen.outline(points, i === 3 ? 'orange' : 'curve');
    });
  },
  /** Zwei Mengen mit Schnittmenge. */
  venn(pen) {
    const r = H * 0.4;
    const d = r * 0.62;
    const [cx, cy] = [W / 2, H / 2];
    const h = Math.sqrt(r * r - d * d);
    pen.paths.push(
      { d: `M${n(cx)} ${n(cy - h)}A${n(r)} ${n(r)} 0 0 1 ${n(cx)} ${n(cy + h)}A${n(r)} ${n(r)} 0 0 1 ${n(cx)} ${n(cy - h)}Z`, fill: 'yellow', opacity: 0.95 },
      { d: ellipse([cx - d, cy], r), stroke: 'curve', strokeWidth: LW },
      { d: ellipse([cx + d, cy], r), stroke: 'orange', strokeWidth: LW },
    );
  },
  /** Quadrat der binomischen Formel. */
  square(pen) {
    const w = evenWindow([0.5, 0.5], 1.16);
    const a = 0.64;
    const box = ([x0, x1]: Range, [y0, y1]: Range) => [w.at(x0, y0), w.at(x1, y0), w.at(x1, y1), w.at(x0, y1)];
    pen.fill(box([0, a], [1 - a, 1]), 'curve', 0.14);
    pen.fill(box([a, 1], [0, 1 - a]), 'yellow');
    pen.line([w.at(a, 0), w.at(a, 1)], 'orange');
    pen.line([w.at(0, 1 - a), w.at(1, 1 - a)], 'orange');
    pen.outline(box([0, 1], [0, 1]), 'curve');
  },
  /** Zeiger auf dem Einheitskreis. */
  complexPlane(pen) {
    const w = evenWindow([0, 0], 2.5);
    const angle = 0.85;
    pen.axes(w, 0, 0);
    pen.line(arc(w, [0, 0], 1, 0, 2 * PI), 'curve');
    pen.line(arc(w, [0, 0], 0.4, 0, angle), 'orange');
    pen.line([w.at(0, 0), w.at(cos(angle), sin(angle))], 'orange');
    pen.ring(w.at(cos(angle), sin(angle)));
  },
  /** Dreieck, das auf sich selbst gedreht wird. */
  symmetry(pen) {
    const w = evenWindow([0, 0.02], 2.5);
    const corners = [90, 210, 330].map((deg) => w.at(0.95 * cos((deg * PI) / 180), 0.95 * sin((deg * PI) / 180) - 0.1));
    pen.fill(corners, 'curve', 0.1);
    pen.outline(corners, 'curve');
    const turn = arc(w, [0, -0.1], 1.12, 0.5, 1.35);
    pen.line(turn, 'orange');
    pen.arrow(turn[turn.length - 3], turn[turn.length - 1], 'orange');
    corners.forEach((corner, i) => pen.dot(corner, LW * 1.6, i === 0 ? 'orange' : 'curve'));
  },
  /** Summe zweier Vektoren. */
  vectors(pen) {
    const w = evenWindow([1.55, 0.95], 2.4);
    const [o, a, b, sum] = [w.at(0, 0), w.at(2.1, 0.45), w.at(0.85, 1.35), w.at(2.95, 1.8)];
    pen.line([a, sum], 'axis', { dash: DASH });
    pen.line([b, sum], 'axis', { dash: DASH });
    pen.arrow(o, a, 'curve');
    pen.arrow(o, b, 'curve');
    pen.arrow(o, sum, 'orange');
  },
  /** Zeilenstufenform. */
  staircase(pen) {
    const w = evenWindow([0, 0], 3.5);
    const half = 2.1;
    for (const side of [-1, 1]) {
      pen.line([w.at(side * (half - 0.3), 1.4), w.at(side * half, 1.4), w.at(side * half, -1.4), w.at(side * (half - 0.3), -1.4)], 'curve');
    }
    for (let row = 0; row < 3; row++) {
      for (let column = 0; column < 4; column++) {
        const p = w.at(-1.35 + column * 0.9, 0.9 - row * 0.9);
        if (column < row) pen.dot(p, LW * 0.8, 'axis');
        else if (column === row) pen.ring(p);
        else pen.dot(p, LW * 1.5, 'curve');
      }
    }
  },
  /** Gitter, das von einer linearen Abbildung verzerrt wird. */
  shear(pen) {
    const w = evenWindow([0.55, 0], 2.7);
    const map = (x: number, y: number) => w.at(x + 0.55 + 0.45 * y, y);
    const thin = { opacity: 0.45, strokeWidth: LW * 0.7 };
    for (let k = -3; k <= 3; k++) pen.line([map(k * 0.55, -1.1), map(k * 0.55, 1.1)], 'curve', thin);
    for (let k = -2; k <= 2; k++) pen.line([map(-1.65, k * 0.55), map(1.65, k * 0.55)], 'curve', thin);
    pen.arrow(map(0, 0), map(1.1, 0), 'curve');
    pen.arrow(map(0, 0), map(0, 1.1), 'orange');
  },
  /** Fläche, die zwei Spalten aufspannen. */
  parallelogram(pen) {
    const w = evenWindow([1.6, 0.8], 2.1);
    const [o, a, b, c] = [w.at(0, 0), w.at(2.2, 0.35), w.at(0.95, 1.3), w.at(3.15, 1.65)];
    pen.fill([o, a, c, b], 'yellow');
    pen.line([a, c, b], 'axis', { strokeWidth: LW * 0.8 });
    pen.arrow(o, a, 'curve');
    pen.arrow(o, b, 'orange');
  },
  /** Ellipse mit ihren Achsen als Eigenrichtungen. */
  eigen(pen) {
    const w = evenWindow([0, 0], 2.6);
    const t = 0.42;
    const at = (u: number, v: number) => w.at(u * cos(t) - v * sin(t), u * sin(t) + v * cos(t));
    pen.line(arc(w, [0, 0], 0.72, 0, 2 * PI), 'axis', { strokeWidth: LW * 0.8 });
    pen.line(Array.from({ length: 121 }, (_, i) => at(1.7 * cos((i / 60) * PI), 0.72 * sin((i / 60) * PI))), 'curve');
    pen.arrow(at(0, 0), at(1.7, 0), 'orange');
    pen.arrow(at(0, 0), at(0, 0.72), 'curve');
  },
  /** Senkrechte Projektion auf eine Gerade. */
  projection(pen) {
    const w = evenWindow([1.35, 0.85], 2.3);
    const t = 0.2;
    const foot = [2.1 * cos(t), 2.1 * sin(t)] as const;
    const tip = [foot[0] - 1.35 * sin(t), foot[1] + 1.35 * cos(t)] as const;
    pen.line([w.at(-0.5 * cos(t), -0.5 * sin(t)), w.at(3.3 * cos(t), 3.3 * sin(t))], 'axis');
    pen.line([w.at(...tip), w.at(...foot)], 'orange', { dash: DASH });
    pen.arrow(w.at(0, 0), w.at(...foot), 'orange');
    pen.arrow(w.at(0, 0), w.at(...tip), 'curve');
    const s = 0.2;
    const [ux, uy, vx, vy] = [s * cos(t), s * sin(t), -s * sin(t), s * cos(t)];
    pen.line([w.at(foot[0] - ux, foot[1] - uy), w.at(foot[0] - ux + vx, foot[1] - uy + vy), w.at(foot[0] + vx, foot[1] + vy)], 'axis', {
      strokeWidth: LW * 0.7,
    });
  },
  /** Gleitkommazahlen: Die Abstände werden nach rechts größer. */
  floats(pen) {
    const w = window([-0.4, 8.6], [-1, 1]);
    pen.line([w.at(0, 0), w.at(8.3, 0)], 'axis');
    [1, 2, 4].forEach((start, block) => {
      for (let k = 0; k < 4; k++) {
        const x = start * (1 + k / 4);
        pen.line([w.at(x, -0.42), w.at(x, 0.42)], block === 1 ? 'orange' : 'curve');
      }
    });
    pen.line([w.at(8, -0.62), w.at(8, 0.62)], 'curve');
    pen.line([w.at(0, -0.62), w.at(0, 0.62)], 'axis');
  },
  /** Näherungen laufen zwischen zwei Geraden auf den Schnittpunkt zu. */
  iteration(pen) {
    const w = evenWindow([0.35, 0.2], 3);
    const first = (y: number) => -0.7 * y; // Gerade 1, nach x aufgelöst
    const second = (x: number) => 0.7 * x; // Gerade 2, nach y aufgelöst
    pen.line([w.at(first(1.6), 1.6), w.at(first(-1.2), -1.2)], 'curve');
    pen.line([w.at(-1.7, second(-1.7)), w.at(2.2, second(2.2))], 'curve');
    let x = 1.9;
    const path = [w.at(x, second(x))];
    for (let i = 0; i < 5; i++) {
      const y = second(x);
      x = first(y);
      path.push(w.at(x, y), w.at(x, second(x)));
    }
    pen.line(path, 'orange');
    pen.ring(w.at(0, 0));
  },
  /** Tangente führt zur nächsten Näherung. */
  newton(pen) {
    const w = window([-0.2, 3.4], [-0.9, 3.2]);
    const f = (x: number) => 0.45 * x * x - 0.75;
    pen.axes(w, null, 0);
    pen.line(graph(w, [0, 2.95], f), 'curve');
    const a = 2.65;
    const slope = 0.9 * a;
    const next = a - f(a) / slope;
    pen.line([w.at(a, 0), w.at(a, f(a))], 'axis', { dash: DASH });
    pen.line([w.at(next - 0.25, -0.25 * slope), w.at(a + 0.12, f(a) + 0.12 * slope)], 'orange');
    pen.dot(w.at(a, f(a)), LW * 1.6, 'curve');
    pen.ring(w.at(next, 0));
  },
  /** Glatte Kurve durch Messpunkte. */
  interpolation(pen) {
    const w = window([-0.4, 6.4], [-1.5, 1.6]);
    const f = (x: number) => sin(1.25 * x) * 0.95 + 0.12 * (x - 3);
    pen.axes(w, null, -1.35);
    pen.line(graph(w, [0, 6], f), 'curve');
    for (const x of [0, 1.2, 2.4, 3.6, 4.8, 6]) pen.dot(w.at(x, f(x)), LW * 1.7, 'orange');
  },
  /** Richtungsfeld von y′ = y(1 − y) mit einer Lösung. */
  directionField(pen) {
    const w = window([-3.6, 3.6], [-0.25, 1.35]);
    const [sx, sy] = [W / 7.2, H / 1.6];
    for (let i = -3; i <= 3; i++) {
      for (let j = 0; j <= 4; j++) {
        const y = j * 0.29;
        const [px, py] = w.at(i * 1.1, y);
        const dy = -sy * y * (1 - y);
        const r = min(sx * 0.33, sy * 0.13) / hypot(sx, dy);
        pen.line([[px - sx * r, py - dy * r], [px + sx * r, py + dy * r]], 'axis', { strokeWidth: LW * 0.8 });
      }
    }
    pen.line(graph(w, [-3.4, 3.4], (x) => 1 / (1 + exp(-x))), 'curve');
    pen.ring(w.at(0, 0.5));
  },
  /** Bruchteile eines Kreises. */
  fractions(pen) {
    const w = evenWindow([0, 0], 2.4);
    const top = PI / 2;
    pen.fill([w.at(0, 0), ...arc(w, [0, 0], 1, top, top - (2 * PI * 3) / 8)], 'yellow');
    for (let k = 0; k < 8; k++) {
      const a = top - (k * PI) / 4;
      const edge = k === 0 || k === 3;
      pen.line([w.at(0, 0), w.at(cos(a), sin(a))], edge ? 'orange' : 'curve', edge ? {} : { opacity: 0.5, strokeWidth: LW * 0.7 });
    }
    pen.line(arc(w, [0, 0], 1, 0, 2 * PI), 'curve');
  },
  /** Waage im Gleichgewicht. */
  balance(pen) {
    const w = evenWindow([0, 0.85], 2.4);
    const foot = [w.at(-0.32, -0.15), w.at(0.32, -0.15), w.at(0, 0.55)];
    pen.fill(foot, 'yellow');
    pen.outline(foot, 'orange');
    pen.line([w.at(-1.75, 0.55), w.at(1.75, 0.55)], 'curve');
    for (const [x, side] of [[-1.6, 0.8], [0.55, 0.34], [0.98, 0.34], [1.41, 0.34]]) {
      const box = [w.at(x, 0.6), w.at(x + side, 0.6), w.at(x + side, 0.6 + side), w.at(x, 0.6 + side)];
      pen.fill(box, 'white', 0.85);
      pen.outline(box, 'curve');
    }
  },
  /** Sinuskurve mit markiertem Punkt. */
  wave(pen) {
    const w = window([-0.3, 6.8], [-1.35, 1.35]);
    const x = PI / 4;
    pen.axes(w, 0, 0);
    pen.line(graph(w, [0, 6.6], sin), 'curve');
    pen.line([w.at(x, 0), w.at(x, sin(x))], 'orange', { dash: DASH });
    pen.ring(w.at(x, sin(x)));
  },
  /** Rechtwinkliges Dreieck mit Winkel. */
  rightTriangle(pen) {
    const w = evenWindow([1.25, 0.75], 2);
    const angle = atan2(1.5, 2.5);
    const triangle = [w.at(0, 0), w.at(2.5, 0), w.at(2.5, 1.5)];
    const corner = arc(w, [0, 0], 0.75, 0, angle);
    pen.fill(triangle, 'curve', 0.1);
    pen.fill([w.at(0, 0), ...corner], 'yellow');
    pen.line(corner, 'orange');
    pen.line([w.at(2.28, 0), w.at(2.28, 0.22), w.at(2.5, 0.22)], 'curve', { strokeWidth: LW * 0.7 });
    pen.outline(triangle, 'curve');
  },
};

const cache = new Map<string, readonly IllustrationPath[]>();

/** Pfade einer Zeichnung; undefined bei unbekanntem Namen. */
export function illustrationPaths(name: string): readonly IllustrationPath[] | undefined {
  const cached = cache.get(name);
  if (cached) return cached;
  if (!Object.hasOwn(DRAWINGS, name)) return undefined;
  const pen = new Pen();
  DRAWINGS[name](pen);
  cache.set(name, pen.paths);
  return pen.paths;
}
