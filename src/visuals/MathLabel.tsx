/** Kurze Beschriftung mit Formeln ohne WebView (LessonMathLabel.swift), sofort da und genau ausmessbar. */
import { memo } from 'react';
import Svg, { Path, Text as SvgText, TSpan } from 'react-native-svg';

import { monoFont } from '@/theme/mono';
import { fontFamilies } from '@/theme/tokens';

import { glyphPath, movePath, type MathDraw, type MathLayout } from './swift/math';
import type { Font } from './swift/metrics';

export function SvgWord({ s, x, y, font, color }: { s: string; x: number; y: number; font: Font; color: string }) {
  return (
    <SvgText x={x} y={y} fill={color} fontFamily={font.mono ? monoFont : fontFamilies[font.weight]} fontSize={font.size} fontStyle={font.italic ? 'italic' : 'normal'}>
      <TSpan>{s}</TSpan>
    </SvgText>
  );
}

export function MathMarks({ items, color }: { items: MathDraw[]; color: string }) {
  return (
    <>
      <Path d={glyphPath(items)} fill={color} />
      {items.map((q, i) =>
        q.k === 'line' ? (
          <Path key={i} d={movePath(q.d, 0, 0)} fill="none" stroke={color} strokeWidth={q.w} strokeLinecap="round" strokeLinejoin="round" />
        ) : q.k === 'word' ? (
          <SvgWord key={i} s={q.s} x={q.x} y={q.y} font={q.font} color={color} />
        ) : null,
      )}
    </>
  );
}

/** Zeichnet eine mit `layoutMath` gesetzte Beschriftung. */
export const MathLabel = memo(function MathLabel({ layout, color }: { layout: MathLayout; color: string }) {
  return (
    <Svg width={layout.width} height={layout.height} style={{ overflow: 'visible' }} pointerEvents="none">
      <MathMarks items={layout.items} color={color} />
    </Svg>
  );
});
