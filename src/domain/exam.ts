/**
 * Klausurlogik aus Views/ExamDetailView.swift: Notenschlüssel, Zeitanzeige und das Zerlegen
 * von Aufgabentexten und Lösungsschritten (ExamSolutionStep, ExamHTML).
 */

export interface GradeInfo {
  grade: string;
  pointRange: string;
  percentageRange: string;
  isPassing: boolean;
}

const GRADES = [
  { grade: '1,0', min: 95, max: 100 },
  { grade: '1,3', min: 90, max: 94 },
  { grade: '1,7', min: 85, max: 89 },
  { grade: '2,0', min: 80, max: 84 },
  { grade: '2,3', min: 75, max: 79 },
  { grade: '2,7', min: 70, max: 74 },
  { grade: '3,0', min: 65, max: 69 },
  { grade: '3,3', min: 60, max: 64 },
  { grade: '3,7', min: 55, max: 59 },
  { grade: '4,0', min: 50, max: 54 },
  { grade: '5,0', min: 0, max: 49 },
] as const;

/** getGradingScale(totalPoints:) – Punktbereiche werden wie in iOS aufgerundet. */
export function gradingScale(totalPoints: number): GradeInfo[] {
  return GRADES.map(({ grade, min, max }) => {
    const minPoints = Math.max(1, Math.ceil((totalPoints * min) / 100));
    const maxPoints = Math.ceil((totalPoints * max) / 100);
    let pointRange: string;
    if (grade === '5,0') pointRange = `0 – ${Math.floor(totalPoints * 0.49)}`;
    else if (grade === '1,0') pointRange = `${minPoints} – ${totalPoints}`;
    else pointRange = `${minPoints} – ${maxPoints}`;
    return { grade, pointRange, percentageRange: `${min} – ${max} %`, isPassing: grade !== '5,0' };
  });
}

/** formatTime: „mm:ss“ bzw. „h:mm:ss“. */
export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(s / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const two = (n: number) => String(n).padStart(2, '0');
  return hours > 0 ? `${hours}:${two(minutes)}:${two(secs)}` : `${two(minutes)}:${two(secs)}`;
}

export interface SolutionStep {
  /** „SCHRITT 2“ bzw. „TEIL B“ */
  kicker: string;
  title: string;
  body: string;
}

/** ExamSolutionStep: „Schritt 1: Teil a): Ausmultiplizieren\nText …“ → Überschrift und Inhalt. */
export function parseSolutionStep(raw: string, english: boolean): SolutionStep {
  const newline = raw.indexOf('\n');
  let headline = newline >= 0 ? raw.slice(0, newline) : raw;
  const body = newline >= 0 ? raw.slice(newline + 1).trim() : '';

  let stepNumber = '';
  const step = /^(?:Schritt|Step)\s+(\d+):\s*/.exec(headline);
  if (step) {
    stepNumber = step[1];
    headline = headline.slice(step[0].length);
  }

  let kicker: string;
  const part = /^(?:Teil|Part)\s+([a-zA-Z0-9]+)\)?:\s*/.exec(headline);
  if (part) {
    const letter = part[1].toUpperCase();
    kicker = english ? `PART ${letter}` : `TEIL ${letter}`;
    headline = headline.slice(part[0].length);
  } else {
    kicker = english ? `STEP ${stepNumber}` : `SCHRITT ${stepNumber}`;
  }
  return { kicker, title: headline.trim(), body };
}

export type DescriptionRow = { kind: 'intro'; text: string } | { kind: 'sub'; letter: string; text: string };

/** ExamHTML.description: Einleitung als Absatz, „a) …“ als Zeilen mit Buchstaben-Abzeichen. */
export function descriptionRows(text: string): DescriptionRow[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const sub = /^([a-z])\)\s*(.*)$/.exec(line);
      return sub ? { kind: 'sub', letter: sub[1], text: sub[2] } : { kind: 'intro', text: line };
    });
}

/**
 * ExamHTML.bold: Markdown-Fettschrift `**…**` außerhalb von Formeln (`$…$`) wird zu `<strong>`.
 * Bei unpaarigen Sternchen bleibt der Text unverändert.
 */
export function bold(text: string): string {
  if (!text.includes('**')) return text;
  let result = '';
  let inMath = false;
  let isBold = false;
  let previous = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '$' && previous !== '\\') {
      inMath = !inMath;
    } else if (!inMath && char === '*' && text[i + 1] === '*') {
      result += isBold ? '</strong>' : '<strong>';
      isBold = !isBold;
      previous = '*';
      i++;
      continue;
    }
    result += char;
    previous = char;
  }
  return isBold ? text : result;
}

/**
 * ExamHTML.splitTrailingFormula: Endet ein Lösungsschritt mit genau einer Formel ($…$), wird sie
 * abgesetzt im Kasten gezeigt; davor steht die Erklärung.
 */
export function splitTrailingFormula(body: string): { explanation: string; formula: string } | null {
  let text = body.trim();
  if (text.endsWith('.')) text = text.slice(0, -1);

  let explanation: string;
  let formulaPart: string;
  if (text.startsWith('$')) {
    explanation = '';
    formulaPart = text;
  } else {
    const at = text.lastIndexOf(': $');
    if (at < 0) return null;
    explanation = text.slice(0, at) + ':';
    formulaPart = text.slice(at + 2);
  }
  const dollars = [...formulaPart].filter((c) => c === '$').length;
  if (!formulaPart.endsWith('$') || formulaPart.startsWith('$$') || dollars !== 2 || formulaPart.length <= 2) return null;
  return { explanation, formula: formulaPart.slice(1, -1) };
}
