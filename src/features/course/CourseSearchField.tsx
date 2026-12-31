/** Suchfeld im blauen Kopf der Kursseite. Weiß auf Blau, deshalb auch im Dunkelmodus in den hellen Farben. */
import { useEffect, useRef, type ComponentRef } from 'react';
import { Keyboard, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import { useT } from '@/i18n';
import { homePalettes } from '@/theme/homeStyle';
import { appFont } from '@/theme/tokens';

const c = homePalettes.light;

export function CourseSearchField({
  value,
  placeholder,
  onChange,
  onFocusChange,
}: {
  value: string;
  placeholder: string;
  onChange: (text: string) => void;
  onFocusChange: (focused: boolean) => void;
}) {
  const t = useT();
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  // Zurück schließt auf Android nur die Tastatur; das Feld soll dann auch den Fokus verlieren.
  useEffect(() => {
    const hidden = Keyboard.addListener('keyboardDidHide', () => input.current?.blur());
    return () => hidden.remove();
  }, []);
  return (
    <View style={styles.field}>
      <Icon name={icons.search} size={20} color={c.secondary} />
      <TextInput
        ref={input}
        value={value}
        onChangeText={onChange}
        onFocus={() => onFocusChange(true)}
        onBlur={() => onFocusChange(false)}
        placeholder={placeholder}
        placeholderTextColor={c.secondary}
        selectionColor={c.accent}
        accessibilityLabel={t('course.search')}
        returnKeyType="search"
        autoCorrect={false}
        numberOfLines={1}
        style={[appFont(15), styles.input]}
      />
      {value !== '' && (
        <Pressable accessibilityRole="button" accessibilityLabel={t('course.clearSearch')} onPress={() => onChange('')} hitSlop={6} style={styles.clear}>
          <Icon name={icons.closeCircle} size={20} color={c.tertiary} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { flexDirection: 'row', alignItems: 'center', minHeight: 48, marginTop: 12, paddingLeft: 14, paddingRight: 8, borderRadius: 14, backgroundColor: '#FFFFFF' },
  input: { flex: 1, minHeight: 48, paddingVertical: 0, paddingLeft: 8, paddingRight: 4, color: c.ink },
  clear: { width: 36, height: 44, alignItems: 'center', justifyContent: 'center' },
});
