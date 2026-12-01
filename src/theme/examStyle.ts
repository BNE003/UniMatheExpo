/**
 * Farben des Prüfungsmodus (Views/ExamStyle.swift), für Klausurenliste und Klausuransicht.
 */
import { useTheme } from './ThemeProvider';
import type { ColorSchemeName } from './tokens';

const rgb = (r: number, g: number, b: number, a = 1) => (a === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${a})`);

export interface ExamPalette {
  background: string;
  backgroundOrb: string;
  card: string;
  cardHeader: string;
  border: string;
  ink: string;
  secondary: string;
  tertiary: string;
  accent: string;
  accentText: string;
  accentSoft: string;
  orangeSoft: string;
  orangeText: string;
  chipFill: string;
  featured: string;
  headerTint: string;
  gridLine: string;
  success: string;
  successSoft: string;
  shadow: string;
  danger: string;
}

const light: ExamPalette = {
  background: rgb(242, 243, 246),
  backgroundOrb: rgb(233, 235, 240),
  card: rgb(255, 255, 255),
  cardHeader: rgb(248, 249, 251),
  border: rgb(229, 231, 236),
  ink: rgb(21, 23, 26),
  secondary: rgb(96, 101, 110),
  tertiary: rgb(140, 145, 154),
  accent: rgb(46, 111, 224),
  accentText: rgb(46, 111, 224),
  accentSoft: rgb(232, 240, 253),
  orangeSoft: rgb(253, 242, 214),
  orangeText: rgb(176, 112, 20),
  chipFill: rgb(255, 255, 255),
  featured: rgb(42, 45, 51),
  headerTint: rgb(226, 234, 249),
  gridLine: rgb(46, 111, 224, 0.1),
  success: rgb(34, 160, 90),
  successSoft: rgb(232, 246, 237),
  shadow: rgb(0, 0, 0, 0.06),
  danger: '#FF3B30',
};

const dark: ExamPalette = {
  background: rgb(27, 30, 35),
  backgroundOrb: rgb(33, 36, 42),
  card: rgb(36, 39, 45),
  cardHeader: rgb(41, 45, 52),
  border: rgb(255, 255, 255, 0.08),
  ink: rgb(255, 255, 255),
  secondary: rgb(170, 175, 184),
  tertiary: rgb(130, 136, 146),
  accent: rgb(56, 124, 238),
  accentText: rgb(96, 158, 255),
  accentSoft: rgb(46, 111, 224, 0.2),
  orangeSoft: rgb(214, 160, 60, 0.22),
  orangeText: rgb(236, 180, 90),
  chipFill: rgb(41, 45, 52),
  featured: rgb(36, 39, 45),
  headerTint: rgb(30, 36, 48),
  gridLine: rgb(120, 160, 255, 0.1),
  success: rgb(70, 200, 120),
  successSoft: rgb(70, 200, 120, 0.14),
  shadow: rgb(0, 0, 0, 0.35),
  danger: '#FF453A',
};

export const examPalettes: Record<ColorSchemeName, ExamPalette> = { light, dark };

export function useExamColors(): ExamPalette {
  return examPalettes[useTheme().scheme];
}
