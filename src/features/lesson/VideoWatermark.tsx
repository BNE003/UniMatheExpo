/**
 * Laufzeit-Wasserzeichen über den Lernvideos (VideoWatermarkView in ProtectedVideoPlayer.swift):
 * Logo, daneben „UniMathe“ und darunter „© Benedikt Held“, 38 % Deckkraft ohne Hintergrundfläche.
 *
 * - Größe und Position richten sich nach der sichtbaren 16:9-Videofläche (contentFit „contain“).
 * - Oben und unten mehr Abstand, damit die Player-Leisten frei bleiben; die Safe Area zählt mit.
 * - Alle 40–60 s wechselt es mit Überblendung zufällig zwischen oben rechts, unten links und
 *   unten rechts. Oben links bleibt frei (Schließen-Knopf).
 * - Fängt keine Touches ab und ist für Screenreader unsichtbar.
 */
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { fontFamilies } from '@/theme/tokens';

import { videoRect, watermarkPlacement, type Corner } from './watermarkLayout';

const CORNERS: Corner[] = ['topTrailing', 'bottomLeading', 'bottomTrailing'];

const OPACITY = 0.38;
const FADE_MS = 600;
const INTERVAL_MS: [number, number] = [40_000, 60_000];

const randomInterval = () => INTERVAL_MS[0] + Math.random() * (INTERVAL_MS[1] - INTERVAL_MS[0]);

export function VideoWatermark() {
  const screen = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [corner, setCorner] = useState<Corner>('topTrailing');
  const opacity = useSharedValue(1);

  // Ecke wechseln: ausblenden → neue Ecke → wieder einblenden
  useEffect(() => {
    const id = setTimeout(() => {
      // Die neue Ecke hier auf dem JS-Thread auslosen: Der Callback unten läuft als Worklet auf dem
      // UI-Thread und darf nur fertige Werte an React zurückgeben, keine JS-Funktionen aufrufen.
      const next = nextCorner(corner);
      opacity.set(
        withTiming(0, { duration: FADE_MS }, (finished) => {
          if (finished) scheduleOnRN(setCorner, next);
        }),
      );
    }, randomInterval());
    return () => clearTimeout(id);
  }, [corner, opacity]);

  useEffect(() => {
    opacity.set(withDelay(150, withTiming(1, { duration: FADE_MS })));
  }, [corner, opacity]);

  const fade = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  const side = Math.min(Math.max(videoRect(screen.width, screen.height).h * 0.075, 20), 44);
  const placement = watermarkPlacement(corner, screen, insets);

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.root, placement, fade]}>
      <View style={[styles.content, { gap: side * 0.3 }]}>
        <Image
          source={require('@/assets/images/watermark-logo.png')}
          style={{ width: side, height: side, borderRadius: side * 0.22 }}
          contentFit="contain"
        />
        <View>
          <Text allowFontScaling={false} style={[styles.text, { fontFamily: fontFamilies.semibold, fontSize: side * 0.5 }]}>
            UniMathe
          </Text>
          <Text allowFontScaling={false} style={[styles.text, { fontFamily: fontFamilies.medium, fontSize: side * 0.32, marginTop: -1 }]}>
            © Benedikt Held
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

function nextCorner(current: Corner): Corner {
  const others = CORNERS.filter((c) => c !== current);
  return others[Math.floor(Math.random() * others.length)];
}

const styles = StyleSheet.create({
  root: { position: 'absolute' },
  content: { flexDirection: 'row', alignItems: 'center', opacity: OPACITY },
  text: {
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.55)',
    textShadowRadius: 3,
    textShadowOffset: { width: 0, height: 1 },
  },
});
