/**
 * Schwebende, runde Tab-Leiste (wie die iOS-Tab-Leiste in MainTabView): eine Kapsel mit Abstand zum
 * Rand, leichtem Schatten und einer Markierung, die zum gewählten Tab gleitet.
 * Die Leiste liegt über dem Inhalt; Bildschirme halten unten `useTabBarInset()` frei.
 */
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { useEffect, useState } from 'react';
import { Keyboard, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/ui';
import type { IconName } from '@/content/icons';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont, withAlpha } from '@/theme/tokens';
import { haptics } from '@/features/haptics';

const BAR_HEIGHT = 64;
const SIDE = 20;
const GAP = 10;
const INSET = 6;

/**
 * Eigene Farbe der Leiste, damit sie sich von den Karten abhebt: hell ein zartes Blau mit
 * kräftigem Blau für den aktiven Tab, dunkel ein tiefes Nachtblau.
 */
const BAR_COLORS = {
  light: { background: '#E6EFFF', border: 'rgba(0, 122, 255, 0.18)', indicator: '#FFFFFF', active: '#007AFF', inactive: '#5A6B85' },
  dark: { background: '#16233A', border: 'rgba(80, 160, 255, 0.22)', indicator: 'rgba(51, 163, 255, 0.24)', active: '#5AB4FF', inactive: '#93A3BC' },
} as const;

/** Symbole der Tabs nach Routenname. */
const TAB_ICONS: Record<string, IconName> = {
  index: { ios: 'house.fill', android: 'home' },
  exams: { ios: 'doc.text.fill', android: 'description' },
  cards: { ios: 'rectangle.stack.fill', android: 'style' },
  tools: { ios: 'square.grid.3x3.fill', android: 'grid_on' },
  settings: { ios: 'gearshape.fill', android: 'settings' },
};

/** Platz, den Bildschirme unter der Tab-Leiste unten freihalten (inkl. etwas Luft). */
export function useTabBarInset() {
  const insets = useSafeAreaInsets();
  return insets.bottom + GAP + BAR_HEIGHT + 20;
}

/** Bei offener Tastatur ausblenden (sonst schwebt die Leiste über der Tastatur im Rechner). */
function useKeyboardVisible() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setVisible(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setVisible(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return visible;
}

export function FloatingTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const { colors, scheme } = useTheme();
  const insets = useSafeAreaInsets();
  const keyboard = useKeyboardVisible();
  const [width, setWidth] = useState(0);
  const count = state.routes.length;
  const itemWidth = width > 0 ? (width - INSET * 2) / count : 0;

  // Markierung gleitet ruhig zum gewählten Tab (Material: ~250 ms, ohne Nachfedern)
  const position = useSharedValue(state.index);
  useEffect(() => {
    position.set(withTiming(state.index, { duration: 260, easing: Easing.out(Easing.cubic) }));
  }, [state.index, position]);
  const indicator = useAnimatedStyle(() => ({ transform: [{ translateX: position.get() * itemWidth }] }));

  if (keyboard) return null;

  const dark = scheme === 'dark';
  return (
    <View pointerEvents="box-none" style={[styles.wrapper, { bottom: insets.bottom + GAP }]}>
      <View
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        style={[
          styles.bar,
          {
            backgroundColor: dark ? BAR_COLORS.dark.background : BAR_COLORS.light.background,
            borderColor: dark ? BAR_COLORS.dark.border : BAR_COLORS.light.border,
            shadowColor: dark ? '#000' : colors.accent,
          },
        ]}
        accessibilityRole="tablist">
        {itemWidth > 0 && (
          <Animated.View
            pointerEvents="none"
            style={[styles.indicator, { width: itemWidth, backgroundColor: dark ? BAR_COLORS.dark.indicator : BAR_COLORS.light.indicator }, indicator]}
          />
        )}
        {state.routes.map((route, index) => {
          const focused = index === state.index;
          const { options } = descriptors[route.key];
          const label = typeof options.tabBarLabel === 'string' ? options.tabBarLabel : (options.title ?? route.name);
          const palette = dark ? BAR_COLORS.dark : BAR_COLORS.light;
          const color = focused ? palette.active : palette.inactive;
          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={label}
              android_ripple={Platform.OS === 'android' ? { color: withAlpha(colors.accent, 0.12), borderless: true, radius: 36 } : undefined}
              onPress={() => {
                const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (focused || event.defaultPrevented) return;
                haptics.selection();
                navigateToTab(route.key);
              }}
              onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
              style={styles.item}>
              <Icon name={TAB_ICONS[route.name] ?? TAB_ICONS.index} size={22} color={color} />
              <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75} style={[appFont(11, focused ? 'semibold' : 'medium'), styles.label, { color }]}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', left: SIDE, right: SIDE },
  bar: {
    height: BAR_HEIGHT,
    borderRadius: BAR_HEIGHT / 2,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: INSET,
    elevation: 10,
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
  },
  indicator: { position: 'absolute', left: INSET, top: INSET, bottom: INSET, borderRadius: (BAR_HEIGHT - INSET * 2) / 2 },
  label: { paddingHorizontal: 2 },
  item: { flex: 1, height: BAR_HEIGHT - INSET * 2, alignItems: 'center', justifyContent: 'center', gap: 2 },
});
