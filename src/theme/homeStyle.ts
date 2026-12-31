/**
 * Farben des neuen App-Designs (Views/HomeStyle.swift): Rasterpapier, gelbe Aktionsknöpfe,
 * blaue Karten mit Verlauf. Baut auf den Farben des Prüfungsmodus auf (ExamStyle.swift).
 * Dazu die Farben der Karteikarten (FlashcardStyle in Views/FlashcardsView.swift).
 */
import type { CardPhase } from '@/domain/flashcards';

import { examPalettes, type ExamPalette } from './examStyle';
import { useTheme } from './ThemeProvider';
import type { ColorSchemeName } from './tokens';

const rgb = (r: number, g: number, b: number, a = 1) => (a === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${a})`);

export interface HomePalette extends ExamPalette {
  yellow: string;
  navy: string;
  glyphBlue: string;
  /** Verlauf der blauen Karten (oben links → unten rechts) */
  planGradient: readonly [string, string];
  selectedFill: string;
}

const shared = {
  yellow: rgb(252, 225, 109),
  navy: rgb(14, 24, 56),
  glyphBlue: rgb(64, 133, 244),
  planGradient: [rgb(62, 128, 242), rgb(38, 98, 216)] as const,
};

export const homePalettes: Record<ColorSchemeName, HomePalette> = {
  light: { ...examPalettes.light, ...shared, selectedFill: rgb(236, 242, 253) },
  dark: { ...examPalettes.dark, ...shared, selectedFill: rgb(46, 111, 224, 0.16) },
};

export function useHomeColors(): HomePalette {
  return homePalettes[useTheme().scheme];
}

/**
 * Farben der Kurs- und Themenseite (CoursePalette in CourseOverviewView.swift). Im Dunkelmodus sind Hintergrund
 * und Abschnitt neutral grau, nur die kleinen Kacheln sind blau und heben sich so ab wie das Weiß im hellen Design.
 */
export interface CoursePalette {
  background: string;
  section: string;
  sectionBorder: string;
  sectionGrid: string;
  tile: string;
  tileEdge: string;
  formula: string;
  arrow: string;
  continueCard: string;
}

/** Blau des Kopfs, hell wie dunkel (CourseHeaderBackdrop.blue). */
export const courseHeaderBlue = rgb(53, 101, 212);

export const coursePalettes: Record<ColorSchemeName, CoursePalette> = {
  light: {
    background: examPalettes.light.background,
    section: examPalettes.light.headerTint,
    sectionBorder: examPalettes.light.gridLine,
    sectionGrid: examPalettes.light.gridLine,
    tile: examPalettes.light.card,
    tileEdge: rgb(175, 193, 232),
    formula: examPalettes.light.accentText,
    arrow: courseHeaderBlue,
    continueCard: shared.navy,
  },
  dark: {
    background: rgb(18, 20, 24),
    section: rgb(30, 33, 39),
    sectionBorder: rgb(54, 58, 66),
    sectionGrid: rgb(40, 44, 51),
    tile: rgb(49, 64, 101),
    tileEdge: rgb(17, 25, 46),
    formula: rgb(150, 190, 255),
    arrow: rgb(74, 130, 244),
    continueCard: rgb(36, 62, 130),
  },
};

export function useCourseColors(): CoursePalette {
  return coursePalettes[useTheme().scheme];
}

export interface FlashcardPalette {
  redSoft: string;
  redText: string;
  redBorder: string;
  yellowSoft: string;
  yellowText: string;
  yellowBorder: string;
  greenSoft: string;
  greenText: string;
  greenBorder: string;
  blueSoft: string;
  blueText: string;
  blueBorder: string;
  orangeSoft: string;
  orangeText: string;
}

const flashcardPalettes: Record<ColorSchemeName, FlashcardPalette> = {
  light: {
    redSoft: rgb(253, 236, 236),
    redText: rgb(190, 40, 40),
    redBorder: rgb(246, 200, 200),
    yellowSoft: rgb(253, 243, 205),
    yellowText: rgb(140, 95, 10),
    yellowBorder: rgb(247, 224, 150),
    greenSoft: rgb(230, 246, 236),
    greenText: rgb(22, 110, 64),
    greenBorder: rgb(190, 230, 205),
    blueSoft: rgb(234, 241, 253),
    blueText: rgb(38, 98, 216),
    blueBorder: rgb(200, 218, 248),
    orangeSoft: examPalettes.light.orangeSoft,
    orangeText: examPalettes.light.orangeText,
  },
  dark: {
    redSoft: rgb(220, 80, 80, 0.18),
    redText: rgb(255, 130, 130),
    redBorder: rgb(220, 80, 80, 0.35),
    yellowSoft: rgb(214, 170, 60, 0.18),
    yellowText: rgb(240, 196, 100),
    yellowBorder: rgb(214, 170, 60, 0.4),
    greenSoft: rgb(70, 200, 120, 0.16),
    greenText: rgb(100, 215, 145),
    greenBorder: rgb(70, 200, 120, 0.35),
    blueSoft: rgb(46, 111, 224, 0.2),
    blueText: rgb(120, 170, 255),
    blueBorder: rgb(46, 111, 224, 0.45),
    orangeSoft: examPalettes.dark.orangeSoft,
    orangeText: examPalettes.dark.orangeText,
  },
};

export function useFlashcardColors(): FlashcardPalette {
  return flashcardPalettes[useTheme().scheme];
}

export function phaseColors(phase: CardPhase, f: FlashcardPalette): { fill: string; text: string } {
  switch (phase) {
    case 'new':
      return { fill: f.blueSoft, text: f.blueText };
    case 'learning':
    case 'relearning':
      return { fill: f.orangeSoft, text: f.orangeText };
    case 'review':
      return { fill: f.greenSoft, text: f.greenText };
  }
}
