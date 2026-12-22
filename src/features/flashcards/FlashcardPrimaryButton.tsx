/** Breiter blauer Knopf unter der Karte („Antwort zeigen“, „Fertig“), auf Wunsch mit Symbol vor dem Text. */
import { StyleSheet, Text } from 'react-native';

import { Icon, PressableScale } from '@/components/ui';
import type { IconName } from '@/content/icons';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, withAlpha } from '@/theme/tokens';

export function FlashcardPrimaryButton({
  title,
  onPress,
  icon,
  fontSize = 17,
}: {
  title: string;
  onPress: () => void;
  icon?: IconName;
  fontSize?: number;
}) {
  const c = useHomeColors();
  return (
    <PressableScale
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.button, { backgroundColor: c.accent, boxShadow: `0 6px 14px ${withAlpha(c.accent, 0.35)}` }]}>
      {icon && <Icon name={icon} size={fontSize + 4} color="#FFFFFF" />}
      <Text style={[appFont(fontSize, 'bold'), styles.text]}>{title}</Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: { flexDirection: 'row', gap: 8, minHeight: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  text: { color: '#FFFFFF', textAlign: 'center', flexShrink: 1 },
});
