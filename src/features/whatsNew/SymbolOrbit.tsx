/**
 * Startszene von „Neu in UniMathe 2.0“: Mathe-Symbole kreisen auf zwei Bahnen um das Logo.
 *
 * Bewusst nur Views mit Transformationen: Das frühere 3D-Gebirge war sehr wahrscheinlich der Auslöser dafür, dass
 * 2.0.0 auf Android beim Start in react-native-svg abstürzte. Bei reduzierter Bewegung stehen die Symbole still.
 */
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, ReduceMotion, cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withTiming, type SharedValue } from 'react-native-reanimated';

import { Card, OB, hardShadow } from '@/features/onboarding/kit';
import { serifItalic } from '@/theme/tokens';

const TURN = 2 * Math.PI;
const SECONDS_PER_TURN = 48;
const LOGO = 104;

interface Orbiter {
  symbol: string;
  size: number;
  yellow?: boolean;
}

/** Innen drei, außen fünf Symbole, jeweils gleichmäßig verteilt. */
const INNER: readonly Orbiter[] = [{ symbol: 'π', size: 46 }, { symbol: '√', size: 46, yellow: true }, { symbol: 'λ', size: 46 }];
const OUTER: readonly Orbiter[] = [
  { symbol: '∫', size: 58, yellow: true },
  { symbol: '∞', size: 50 },
  { symbol: 'Σ', size: 56 },
  { symbol: '∂', size: 50, yellow: true },
  { symbol: 'Δ', size: 52 },
];

export function SymbolOrbit({ label }: { label: string }) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const turn = useSharedValue(0);
  useEffect(() => {
    turn.set(withRepeat(withTiming(TURN, { duration: SECONDS_PER_TURN * 1000, easing: Easing.linear, reduceMotion: ReduceMotion.System }), -1, false));
    return () => cancelAnimation(turn);
  }, [turn]);

  // Auch die größte Karte bleibt auf der äußeren Bahn ganz im Bild.
  const outer = Math.min(size.width, size.height) / 2 - 36;
  const inner = outer * 0.58;
  // Auf kleinen Displays schrumpfen die Karten mit, sonst überlappen sie sich.
  const scale = Math.min(1, outer / 140);

  return (
    <View
      style={StyleSheet.absoluteFill}
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      onLayout={(e) => setSize({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
      {outer > 0 && (
        <View style={[styles.center, { left: size.width / 2, top: size.height / 2 }]} importantForAccessibility="no-hide-descendants">
          <Ring radius={outer} />
          <Ring radius={inner} />
          {OUTER.map((item, i) => (
            <OrbitSymbol key={item.symbol} item={item} turn={turn} direction={1} start={(i / OUTER.length) * TURN - 1} radius={outer} scale={scale} />
          ))}
          {INNER.map((item, i) => (
            <OrbitSymbol key={item.symbol} item={item} turn={turn} direction={-1} start={(i / INNER.length) * TURN + 0.4} radius={inner} scale={scale} />
          ))}
          <Logo size={LOGO * scale} />
        </View>
      )}
    </View>
  );
}

function Ring({ radius }: { radius: number }) {
  return <View style={[styles.ring, { left: -radius, top: -radius, width: 2 * radius, height: 2 * radius, borderRadius: radius }]} />;
}

function Logo({ size }: { size: number }) {
  return (
    <View style={[styles.logo, { left: -size / 2, top: -size / 2, width: size, height: size, borderRadius: size * 0.24 }]}>
      <Image source={require('@/assets/images/onboarding/logo-square.png')} style={{ width: size, height: size, borderRadius: size * 0.24 }} accessibilityIgnoresInvertColors />
    </View>
  );
}

function OrbitSymbol({
  item,
  turn,
  direction,
  start,
  radius,
  scale,
}: {
  item: Orbiter;
  turn: SharedValue<number>;
  direction: 1 | -1;
  start: number;
  radius: number;
  scale: number;
}) {
  const { symbol, yellow } = item;
  const size = item.size * scale;
  const place = useAnimatedStyle(() => {
    const angle = start + direction * turn.get();
    return { transform: [{ translateX: radius * Math.cos(angle) }, { translateY: radius * Math.sin(angle) }] };
  });
  return (
    <Animated.View style={[styles.symbol, { left: -size / 2, top: -size / 2, width: size, height: size }, place]}>
      <Card fill={yellow ? OB.yellow : undefined} radius={size * 0.3} depth={3} style={[styles.card, { width: size, height: size }]}>
        <Text style={[serifItalic(size * 0.5), styles.sign]} allowFontScaling={false}>
          {symbol}
        </Text>
      </Card>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  center: { position: 'absolute', width: 0, height: 0 },
  ring: { position: 'absolute', borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.28)' },
  logo: { position: 'absolute', backgroundColor: '#FFFFFF', boxShadow: hardShadow(5) },
  symbol: { position: 'absolute' },
  card: { alignItems: 'center', justifyContent: 'center' },
  sign: { color: OB.navy, fontStyle: 'normal' },
});
