/** Text mit Formeln in der App-Schrift. Ohne Formeln und Auszeichnung reicht ein nativer Text (ExerciseText). */
import { useMemo } from 'react';
import { Text } from 'react-native';

import { MathView } from '@/math/MathView';
import { appFont } from '@/theme/tokens';

import { exerciseTextHtml, isPlainText } from './html';
import { useExerciseHtmlColors } from './useExerciseHtmlColors';

export function ExerciseText({
  text,
  size,
  bold = false,
  header = false,
  onRendered,
}: {
  text: string;
  size: number;
  bold?: boolean;
  /** Überschrift für Bildschirmleser */
  header?: boolean;
  onRendered?: () => void;
}) {
  const colors = useExerciseHtmlColors();
  const plain = isPlainText(text);
  const html = useMemo(() => (plain ? '' : exerciseTextHtml(text, size, bold, colors)), [plain, text, size, bold, colors]);
  if (plain) {
    return (
      <Text
        style={[appFont(size, bold ? 'bold' : 'regular'), { color: colors.ink, lineHeight: size * (bold ? 1.3 : 1.5) }]}
        accessibilityRole={header ? 'header' : undefined}
        onLayout={onRendered}>
        {text}
      </Text>
    );
  }
  // Grobe Startschätzung wie in iOS, damit die Seite beim Laden wenig springt.
  const lines = text.length / 42 + text.split('\n').length;
  return <MathView html={html} estimatedHeight={Math.max(24, lines * size * 1.5)} onRendered={onRendered} />;
}
