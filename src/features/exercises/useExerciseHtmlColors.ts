import { useMemo } from 'react';

import { useHomeColors } from '@/theme/homeStyle';
import { useTheme } from '@/theme/ThemeProvider';

import { difficultyTints } from './difficulty';
import type { ExerciseHtmlColors } from './html';

/** Farben des App-Designs für die HTML-Bausteine der Übungen. */
export function useExerciseHtmlColors(): ExerciseHtmlColors {
  const c = useHomeColors();
  const { scheme } = useTheme();
  return useMemo(() => ({ ...c, difficulty: difficultyTints[scheme] }), [c, scheme]);
}
