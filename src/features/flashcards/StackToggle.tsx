/** Kapsel „Hinzufügen“ / „Im Stapel“ (FlashcardTopicRow, FlashcardDeckView.stackToggleCard). */
import { Pressable, StyleSheet, Text } from 'react-native';

import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import { useT } from '@/i18n';
import { toggleStack } from '@/storage/flashcards';
import { useFlashcardColors, useHomeColors } from '@/theme/homeStyle';
import { appFont } from '@/theme/tokens';
import { haptics } from '@/features/haptics';

export function StackToggle({ topicId, title, inStack }: { topicId: string; title: string; inStack: boolean }) {
  const c = useHomeColors();
  const f = useFlashcardColors();
  const t = useT();
  const color = inStack ? f.greenText : '#FFFFFF';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t(inStack ? 'cards.removeA11y' : 'cards.addA11y', { topic: title })}
      hitSlop={6}
      onPress={() => {
        haptics.selection();
        toggleStack(topicId);
      }}
      style={({ pressed }) => [styles.toggle, { backgroundColor: inStack ? f.greenSoft : c.accent, opacity: pressed ? 0.75 : 1 }]}>
      <Icon name={inStack ? icons.check : icons.plus} size={12} color={color} />
      <Text style={[appFont(14, 'bold'), { color }]} numberOfLines={1}>
        {t(inStack ? 'cards.added' : 'cards.add')}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  toggle: { flexDirection: 'row', alignItems: 'center', gap: 5, height: 36, paddingHorizontal: 14, borderRadius: 18 },
});
