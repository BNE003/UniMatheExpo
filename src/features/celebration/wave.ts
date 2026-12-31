/**
 * Zeichnung der Übergangsanimation ohne UI (OnboardingLaunchView.drawWave in MathCelebrationScenes.swift):
 * Aus dem Einheitskreis läuft eine Sinuskurve, danach öffnet sich vom Kreis aus ein Loch bis zur App.
 *
 * iOS stanzt das Loch mit einer Maske. Hier lassen alle Pfade weg, was im Loch läge (`hole` ist dessen Radius).
 */

export interface Stage {
  width: number;
  height: number;
  cx: number;
  cy: number;
  radius: number;
  /** Lochradius, bei dem die App ganz zu sehen ist */
  fullRadius: number;
}

export function stageFor(width: number, height: number): Stage {
  const radius = Math.min(width * 0.17, height * 0.13, 105);
  const cx = 28 + radius;
  const cy = height * 0.36;
  return { width, height, cx, cy, radius, fullRadius: Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) + 12 };
}

/** Fortschritt 0…1 zwischen zwei Zeitpunkten, weich an beiden Enden. */
export function ramp(t: number, from: number, to: number): number {
  'worklet';
  const c = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return c * c * (3 - 2 * c);
}

const f = (v: number): number => {
  'worklet';
  return Math.round(v * 10) / 10;
};

/** Ganze Fläche mit kreisrundem Loch (mit Even-Odd füllen). */
export function coverPath(s: Stage, hole: number): string {
  'worklet';
  const rect = `M0 0H${s.width}V${s.height}H0Z`;
  if (hole <= 0) return rect;
  const r = f(hole);
  return `${rect}M${f(s.cx - hole)} ${s.cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
}

/** Karoraster außerhalb des Lochs. */
export function gridPath(s: Stage, hole: number, spacing: number): string {
  'worklet';
  let d = '';
  for (let x = 0; x <= s.width; x += spacing) {
    const half = Math.sqrt(Math.max(0, hole * hole - (x - s.cx) * (x - s.cx)));
    if (half <= 0) d += `M${x} 0V${s.height}`;
    else {
      if (s.cy - half > 0) d += `M${x} 0V${f(s.cy - half)}`;
      if (s.cy + half < s.height) d += `M${x} ${f(s.cy + half)}V${s.height}`;
    }
  }
  for (let y = 0; y <= s.height; y += spacing) {
    const half = Math.sqrt(Math.max(0, hole * hole - (y - s.cy) * (y - s.cy)));
    if (half <= 0) d += `M0 ${y}H${s.width}`;
    else {
      if (s.cx - half > 0) d += `M0 ${y}H${f(s.cx - half)}`;
      if (s.cx + half < s.width) d += `M${f(s.cx + half)} ${y}H${s.width}`;
    }
  }
  return d;
}

/** Zeitpunkt, ab dem der Zeiger läuft. */
const WAVE_START = 0.9;

export interface WaveFrame {
  axes: string;
  /** Gezeichneter Teil des Kreises 0…1 */
  circle: number;
  wave: string;
  pointer: string;
  link: string;
  /** Punkte an Zeiger und Kurvenanfang; außerhalb des Bildes, solange es sie nicht gibt */
  tip: [number, number];
  start: [number, number];
}

const NOWHERE: [number, number] = [-100, -100];

export function waveFrame(s: Stage, t: number, hole: number): WaveFrame {
  'worklet';
  const { cx, cy, radius, width } = s;
  const outside = (x: number, y: number) => (x - cx) * (x - cx) + (y - cy) * (y - cy) >= hole * hole;
  const grow = ramp(t, 0.2, WAVE_START);
  const arm = radius + 14;

  // Achsen in vier Armen, jeder beginnt am Rand des Lochs.
  let axes = '';
  const right = cx - arm + (width - cx + arm) * grow;
  if (hole < arm) axes += `M${f(cx - arm)} ${f(cy)}H${f(Math.min(right, cx - hole))}`;
  if (right > cx + hole) axes += `M${f(cx + hole)} ${f(cy)}H${f(right)}`;
  if (arm * grow > hole) axes += `M${f(cx)} ${f(cy + arm * grow)}V${f(cy + hole)}M${f(cx)} ${f(cy - hole)}V${f(cy - arm * grow)}`;

  const frame: WaveFrame = { axes, circle: hole > radius ? 0 : ramp(t, 0.3, 1.1), wave: '', pointer: '', link: '', tip: NOWHERE, start: NOWHERE };
  if (t <= WAVE_START) return frame;

  const angle = (t - WAVE_START) * 3.2;
  const waveX = cx + radius + 26;
  const tipX = cx + radius * Math.cos(angle);
  const tipY = cy - radius * Math.sin(angle);

  const length = Math.min(width - waveX + 10, (t - WAVE_START) * 230);
  let drawing = false;
  for (let x = 0; x <= length; x += 3) {
    const px = waveX + x;
    const py = cy - radius * Math.sin(angle - x / (radius * 0.72));
    if (!outside(px, py)) {
      drawing = false;
      continue;
    }
    frame.wave += `${drawing ? 'L' : 'M'}${f(px)} ${f(py)}`;
    drawing = true;
  }

  if (hole < radius) {
    frame.pointer = `M${f(cx + hole * Math.cos(angle))} ${f(cy - hole * Math.sin(angle))}L${f(tipX)} ${f(tipY)}`;
    frame.tip = [tipX, tipY];
  }
  // Die Verbindung liegt waagerecht: vom Loch verdeckt ist alles links von seinem Rand auf dieser Höhe.
  const edge = cx + Math.sqrt(Math.max(0, hole * hole - (tipY - cy) * (tipY - cy)));
  const from = Math.max(tipX, hole > Math.abs(tipY - cy) ? edge : tipX);
  if (from < waveX) frame.link = `M${f(from)} ${f(tipY)}H${f(waveX)}`;
  if (outside(waveX, tipY)) frame.start = [waveX, tipY];
  return frame;
}

/** Blasse Symbole, die langsam im Hintergrund schweben (FloatingSymbols). */
export const FLOATING: readonly { text: string; x: number; y: number; size: number }[] = [
  { text: 'π', x: 0.12, y: 0.12, size: 54 },
  { text: '∑', x: 0.82, y: 0.1, size: 62 },
  { text: '√', x: 0.52, y: 0.17, size: 40 },
  { text: 'λ', x: 0.92, y: 0.56, size: 48 },
  { text: '∫', x: 0.1, y: 0.76, size: 70 },
  { text: '∂', x: 0.68, y: 0.74, size: 50 },
  { text: 'Δ', x: 0.38, y: 0.86, size: 44 },
  { text: '∞', x: 0.86, y: 0.89, size: 56 },
];
