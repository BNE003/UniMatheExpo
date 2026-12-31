/** Farben der Zusammenfassung (CoursePalette, CourseHeaderBackdrop und SummaryHTML in SwiftUI). */
import type { ColorSchemeName } from '@/theme/tokens';

/** Blauer Kopf mit Raster, in beiden Farbschemata gleich. */
export const HEADER_BLUE = 'rgb(53, 101, 212)';
export const HEADER_GRID = 'rgba(255, 255, 255, 0.09)';
export const GRID_SPACING = 20;

/** Rasterpapier hinter den Karten, auch im Dunkelmodus. */
export const paper: Record<ColorSchemeName, { background: string; grid: string }> = {
  light: { background: 'rgb(242, 243, 246)', grid: 'rgba(46, 111, 224, 0.1)' },
  dark: { background: 'rgb(18, 20, 24)', grid: 'rgb(40, 44, 51)' },
};

export const summaryCss: Record<ColorSchemeName, Record<'text' | 'primary' | 'card' | 'line' | 'box' | 'formula' | 'formulaInBox', string>> = {
  light: { text: '#15171A', primary: '#2E6FE0', card: '#FFFFFF', line: '#E5E7EC', box: '#E8F0FD', formula: '#F4F6FA', formulaInBox: '#FFFFFF' },
  dark: {
    text: '#FFFFFF',
    primary: '#609EFF',
    card: '#24272D',
    line: 'rgba(255,255,255,0.08)',
    box: '#2A3854',
    formula: '#2D3139',
    formulaInBox: '#1F2A40',
  },
};
