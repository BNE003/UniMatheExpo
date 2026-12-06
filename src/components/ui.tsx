/**
 * Kleine gemeinsame Bausteine, nachgebaut aus der iOS-App.
 */
import { SymbolView } from 'expo-symbols';
import type { ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

import type { IconName } from '@/content/icons';
import { useTheme } from '@/theme/ThemeProvider';

/** Symbol: SF Symbol auf iOS, Material Symbol auf Android. */
export function Icon({ name, size = 22, color }: { name: IconName; size?: number; color: string }) {
  return <SymbolView name={{ ios: name.ios, android: name.android, web: name.android }} size={size} tintColor={color} />;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * PressableCardStyle (SubTopicsView.swift:745): leichtes Eindrücken auf 98 %.
 * Der Stil (inkl. flex/Breite) liegt direkt auf dem Pressable, damit Layout wie bei einer View greift.
 */
export function PressableScale({
  children,
  style,
  ...props
}: Omit<PressableProps, 'style'> & { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
  return (
    <AnimatedPressable
      // Android: Eindrücken erst nach kurzer Verzögerung, damit Karten beim Scrollen nicht zucken
      unstable_pressDelay={Platform.OS === 'android' ? 90 : undefined}
      {...props}
      style={[style, animated]}
      onPressIn={(e) => {
        scale.set(withTiming(0.98, { duration: 150 }));
        props.onPressIn?.(e);
      }}
      onPressOut={(e) => {
        scale.set(withTiming(1, { duration: 150 }));
        props.onPressOut?.(e);
      }}>
      {children}
    </AnimatedPressable>
  );
}

/** Kreis mit Akzentverlauf für Themen-Symbole (TopicCard / SubTopicCard). */
export function GradientCircle({ size, children }: { size: number; children: ReactNode }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.circleShadow, { width: size, height: size, borderRadius: size / 2, shadowColor: colors.accent }]}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="circle" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={colors.accent} />
            <Stop offset="1" stopColor={colors.accent} stopOpacity={0.8} />
          </LinearGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill="url(#circle)" />
      </Svg>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  circleShadow: {
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
});
