/** Farben und Stufen der Schwierigkeit (extension Difficulty in Views/ExercisesView.swift). */
import type { Difficulty } from '@/content/types';
import type { ColorSchemeName } from '@/theme/tokens';

export const DIFFICULTIES: readonly Difficulty[] = ['easy', 'medium', 'hard'];

export const difficultyLevel: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };

/** Fläche mit weißer Schrift darauf. */
export const difficultyFill: Record<Difficulty, string> = {
  easy: 'rgb(28, 132, 76)',
  medium: 'rgb(184, 96, 8)',
  hard: 'rgb(200, 56, 52)',
};

/** Schrift und Balken auf hellem oder dunklem Grund. */
export const difficultyTints: Record<ColorSchemeName, Record<Difficulty, string>> = {
  light: difficultyFill,
  dark: { easy: 'rgb(92, 208, 138)', medium: 'rgb(240, 176, 84)', hard: 'rgb(255, 128, 120)' },
};
