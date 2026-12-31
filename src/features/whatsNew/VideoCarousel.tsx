/**
 * Echte Vorschaubilder der Videos auf einem Ring; das vordere zeigt nach vorn (WhatsNewVideoCarousel).
 * Läuft alle drei Sekunden weiter und lässt sich wischen. Wird auch auf der Videoseite des Onboardings gezeigt.
 */
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { FadeIn, useAnimatedStyle, useDerivedValue, withSpring } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import type { Lang } from '@/content/types';
import { OB, hardShadow } from '@/features/onboarding/kit';
import { appFont } from '@/theme/tokens';

import { CLIPS, ringOffset, type Clip } from './rules';

export function VideoCarousel({ lang }: { lang: Lang }) {
  const clips = CLIPS[lang];
  const [current, setCurrent] = useState(0);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const width = Math.max(0, Math.min(size.width * 0.74, ((size.height - 80) * 16) / 9, 420));

  const move = (step: number) => setCurrent((index) => (index + step + clips.length) % clips.length);

  // Nach jedem Wechsel beginnt die Wartezeit neu.
  useEffect(() => {
    const timer = setTimeout(() => setCurrent((index) => (index + 1) % clips.length), 3000);
    return () => clearTimeout(timer);
  }, [current, clips.length]);

  const pan = usePanGesture({
    activeOffsetX: [-15, 15],
    onDeactivate: (event) => {
      'worklet';
      scheduleOnRN(move, event.translationX < 0 ? 1 : -1);
    },
  });

  const clip = clips[current];
  const kicker = clip.isSolution ? 'KLAUSURAUFGABE' : lang === 'en' ? 'EXPLAINER VIDEO' : 'ERKLÄRVIDEO';

  return (
    <GestureDetector gesture={pan}>
      <View
        style={styles.root}
        accessible
        accessibilityLabel={clips.map((c) => c.title).join(', ')}
        onLayout={(e) => setSize({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
        {width > 0 && (
          <>
            <View style={{ width: '100%', height: (width * 9) / 16 + 24 }}>
              {clips.map((item, index) => (
                <Card key={item.url} clip={item} offset={ringOffset(index, current, clips.length)} width={width} />
              ))}
            </View>
            <Animated.View key={current} entering={FadeIn.duration(300)} style={styles.caption}>
              <Text style={[appFont(12, 'bold'), styles.kicker]}>{kicker}</Text>
              <Text style={[appFont(17, 'bold'), styles.title]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
                {clip.title}
              </Text>
            </Animated.View>
          </>
        )}
      </View>
    </GestureDetector>
  );
}

function Card({ clip, offset, width }: { clip: Clip; offset: number; width: number }) {
  // Hinter dem Rand springt eine Karte von einem Ende zum anderen; dort ist sie unsichtbar.
  const place = useDerivedValue(() => withSpring(offset, { duration: 800, dampingRatio: 0.82 }), [offset]);
  const style = useAnimatedStyle(() => {
    const x = place.get();
    const distance = Math.abs(x);
    return {
      opacity: Math.max(0, Math.min(1, 2 - distance)),
      transform: [{ translateX: x * width * 0.58 }, { perspective: 900 }, { rotateY: `${x * -42}deg` }, { scale: Math.max(0, 1 - 0.2 * distance) }],
    };
  });
  return (
    <Animated.View style={[styles.place, { zIndex: 10 - Math.abs(offset) }, style]} pointerEvents="none">
      <View style={[styles.card, { width, height: (width * 9) / 16 }]}>
        {/* Ohne Netz bleibt eine einfache Karte. */}
        <Image source={clip.url} style={styles.image} contentFit="cover" transition={200} cachePolicy="disk" accessibilityIgnoresInvertColors />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 22, overflow: 'hidden' },
  place: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  card: { borderRadius: 18, borderWidth: 4, borderColor: '#FFFFFF', backgroundColor: OB.blueDark, boxShadow: hardShadow(6), overflow: 'hidden' },
  image: { flex: 1 },
  caption: { alignItems: 'center', gap: 4, paddingHorizontal: 24 },
  kicker: { color: OB.yellow, letterSpacing: 1.6 },
  title: { color: '#FFFFFF' },
});
