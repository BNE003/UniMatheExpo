/** Zeichnung eines Abschnitts (CourseIllustration.swift) und gesetzte Formel einer Kachel (FormulaImage). */
import { useWindowDimensions, View } from 'react-native';
import Svg, { Path, SvgXml } from 'react-native-svg';

import { loadFormula } from '@/content/load';
import { useHomeColors } from '@/theme/homeStyle';

import { ILLUSTRATION_SIZE, illustrationPaths, type IllustrationColor } from './illustrations';

const ORANGE = 'rgb(233, 143, 58)';

export function CourseIllustration({ name, width = ILLUSTRATION_SIZE.width }: { name: string; width?: number }) {
  const c = useHomeColors();
  const paths = illustrationPaths(name);
  if (!paths) return null;
  const colors: Record<IllustrationColor, string> = { curve: c.accent, axis: c.secondary, orange: ORANGE, yellow: c.yellow, white: '#FFFFFF' };
  // Achsen sind überall gleich blass.
  const opacity = (color: IllustrationColor, own = 1) => (color === 'axis' ? 0.35 : 1) * own;
  const { width: w, height: h } = ILLUSTRATION_SIZE;
  return (
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={width} height={(width * h) / w} viewBox={`0 0 ${w} ${h}`}>
        {paths.map((p, i) =>
          p.stroke ? (
            <Path
              key={i}
              d={p.d}
              fill="none"
              stroke={colors[p.stroke]}
              strokeOpacity={opacity(p.stroke, p.opacity)}
              strokeWidth={p.strokeWidth}
              strokeDasharray={p.dash && [...p.dash]}
              strokeLinecap={p.dash ? 'butt' : 'round'}
              strokeLinejoin="round"
            />
          ) : (
            <Path key={i} d={p.d} fill={colors[p.fill!]} fillOpacity={opacity(p.fill!, p.opacity)} />
          ),
        )}
      </Svg>
    </View>
  );
}

/** Größe, in der eine Formel gezeigt wird: wächst mit der Schriftgröße, bleibt aber im erlaubten Rahmen. */
export function useFormulaSize(tileId: string, maxWidth = Infinity, maxHeight = Infinity) {
  const { fontScale } = useWindowDimensions();
  const formula = loadFormula(tileId);
  if (!formula) return undefined;
  const k = Math.max(0, Math.min(fontScale, maxWidth / formula.width, maxHeight / formula.height));
  return { svg: formula.svg, width: formula.width * k, height: formula.height * k };
}

export function TileFormula({ tileId, color, maxWidth, maxHeight }: { tileId: string; color: string; maxWidth?: number; maxHeight?: number }) {
  const formula = useFormulaSize(tileId, maxWidth, maxHeight);
  if (!formula) return null;
  return (
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <SvgXml xml={formula.svg} width={formula.width} height={formula.height} color={color} />
    </View>
  );
}
