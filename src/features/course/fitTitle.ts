/**
 * Titel, die nie mitten im Wort umbrechen (UnbrokenTitle in CourseOverviewView.swift): Passt das längste Wort
 * nicht, trennt der Titel an den weichen Trennstellen aus dem Katalog, sonst wird die Schrift kleiner.
 * Gerechnet mit den Zeichenbreiten von Inter, damit nichts nachträglich springt.
 */
import { font, textWidth, type Weight } from '@/visuals/swift/metrics';

export interface TitleStyle {
  size: number;
  weight: Weight;
  letterSpacing: number;
}

export interface FittedTitle {
  text: string;
  /** Faktor auf die Schriftgröße (≤ 1) */
  scale: number;
}

const SOFT_HYPHEN = '\u00AD';
const MIN_SCALE = 0.5;

/** `width` und `style.size` in dp, `fontScale` ist die Schriftgröße des Systems. */
export function fitTitle(title: string, width: number, style: TitleStyle, fontScale = 1): FittedTitle {
  const f = font(style.size * fontScale, style.weight);
  // Ein Punkt Reserve für Rundung auf ganze Pixel
  const available = width - 1;
  const measure = (word: string) => textWidth(word, f) + style.letterSpacing * [...word].length;
  /** Breite des längsten Stücks, das nicht umbrechen darf; nach einem Bindestrich darf es. */
  const longest = (text: string) => Math.max(0, ...text.replaceAll('-', '- ').split(/[ \n]+/).filter(Boolean).map(measure));
  const finish = (text: string, scale: number): FittedTitle => ({
    // Das „&“ bleibt am Ende der ersten Zeile, wenn es dort noch Platz hat.
    text: text.replace(/(\S+) & /g, (all, word: string) => (measure(`${word}\u00A0&`) * scale <= available ? `${word}\u00A0& ` : all)),
    scale,
  });

  const plain = title.replaceAll(SOFT_HYPHEN, '');
  if (longest(plain) <= available) return finish(plain, 1);
  const hyphenated = title.replaceAll(SOFT_HYPHEN, '-\n');
  const scale = Math.min(1, Math.floor((available / longest(hyphenated)) * 100) / 100);
  return finish(hyphenated, Math.max(MIN_SCALE, scale));
}
