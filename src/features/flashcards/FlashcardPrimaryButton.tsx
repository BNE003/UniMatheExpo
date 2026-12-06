/** Breiter blauer Knopf unter der Karte („Antwort zeigen“, „Fertig“). */
import { StyleSheet, Text } from 'react-native';

import { PressableScale } from '@/components/ui';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, withAlpha } from '@/theme/tokens';

export function FlashcardPrimaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  const c = useHomeColors();
  return (
    <PressableScale
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.button, { backgroundColor: c.accent, boxShadow: `0 6px 14px ${withAlpha(c.accent, 0.35)}` }]}>
      <Text style={[appFont(17, 'bold'), styles.text]}>{title}</Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  text: { color: '#FFFFFF', textAlign: 'center' },
});
