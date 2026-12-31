/**
 * Alle Themen als Symbole auf einer drehbaren Kugel; das vorderste leuchtet und zeigt seinen Namen
 * (WhatsNewTopicSphere). Bei reduzierter Bewegung dreht sie sich nur mit dem Finger.
 */
import { memo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedReaction, useAnimatedStyle, useFrameCallback, useReducedMotion, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { TopicSymbol } from '@/components/home';
import type { Lang } from '@/content/types';
import { OB, hardShadow } from '@/features/onboarding/kit';
import type { OnboardingTopic } from '@/features/onboarding/profile';
import { appFont } from '@/theme/tokens';

import { frontIndex, spherePoint } from './sphere';

const SYMBOL = 46;
const FRONT = 58;
/** Stufen für die Reihenfolge: genug, damit nahe Symbole ferne verdecken, ohne ständig umzusortieren. */
const DEPTH_LEVELS = 12;
const FRAME_SECONDS = 1 / 31;

export function TopicSphere({ topics, lang, label }: { topics: readonly OnboardingTopic[]; lang: Lang; label: string }) {
  const reducedMotion = useReducedMotion();
  const count = topics.length;
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [front, setFront] = useState(() => frontIndex(count, 0));

  const turn = useSharedValue(0);
  const pending = useSharedValue(0);
  const dragBase = useSharedValue(0);
  useFrameCallback(({ timeSincePreviousFrame }) => {
    'worklet';
    pending.set(pending.get() + Math.min(0.1, (timeSincePreviousFrame ?? 0) / 1000));
    if (pending.get() < FRAME_SECONDS) return;
    turn.set(turn.get() + pending.get() * 0.2);
    dragBase.set(dragBase.get() + pending.get() * 0.2);
    pending.set(0);
  }, !reducedMotion);

  useAnimatedReaction(
    () => frontIndex(count, turn.get()),
    (next, previous) => {
      if (next !== previous) scheduleOnRN(setFront, next);
    },
  );

  const pan = usePanGesture({
    minDistance: 4,
    onActivate: (event) => {
      'worklet';
      dragBase.set(turn.get() - event.translationX * 0.009);
    },
    onUpdate: (event) => {
      'worklet';
      turn.set(dragBase.get() + event.translationX * 0.009);
    },
  });

  const { width, height } = size;
  const radius = Math.min(width * 0.38, height * 0.35);
  const current = topics[front];

  return (
    <GestureDetector gesture={pan}>
      <View
        style={StyleSheet.absoluteFill}
        accessible
        accessibilityLabel={label}
        onLayout={(e) => setSize({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
        <View style={[styles.center, { left: width / 2, top: height * 0.43 }]} importantForAccessibility="no-hide-descendants">
          {radius > 0 &&
            topics.map((topic, index) => (
              <SphereItem key={topic.id} topic={topic} index={index} count={count} isFront={index === front} radius={radius} turn={turn} lang={lang} />
            ))}
        </View>
        {current && (
          <View style={styles.nameRow} pointerEvents="none">
            <View style={styles.name}>
              <Text style={[appFont(16, 'bold'), { color: OB.navy }]} numberOfLines={1}>
                {current.title[lang]}
              </Text>
            </View>
          </View>
        )}
      </View>
    </GestureDetector>
  );
}

const SphereItem = memo(function SphereItem({
  topic,
  index,
  count,
  isFront,
  radius,
  turn,
  lang,
}: {
  topic: OnboardingTopic;
  index: number;
  count: number;
  isFront: boolean;
  radius: number;
  turn: SharedValue<number>;
  lang: Lang;
}) {
  const place = useAnimatedStyle(() => {
    const p = spherePoint(index, count, turn.get());
    const near = (p.depth + 1) / 2;
    return {
      zIndex: isFront ? DEPTH_LEVELS + 1 : Math.round(near * DEPTH_LEVELS),
      transform: [{ translateX: p.x * radius }, { translateY: p.y * radius }, { scale: (isFront ? FRONT : 16 + 26 * near) / SYMBOL }],
    };
  });
  // Entferntes versinkt im Blau, bleibt aber deckend: Hinter dem Symbol liegt ein blauer Kreis.
  const fade = useAnimatedStyle(() => ({
    opacity: isFront ? 1 : 1 - 0.88 * (1 - (spherePoint(index, count, turn.get()).depth + 1) / 2),
  }));
  return (
    <Animated.View style={[styles.item, place]}>
      {isFront && <View style={styles.ring} />}
      <View style={styles.back} />
      <Animated.View style={[styles.symbol, fade]}>
        <TopicSymbol topicId={topic.id} icon={topic.icon} lang={lang} size={SYMBOL} color={OB.blue} />
      </Animated.View>
    </Animated.View>
  );
});

const RING = 6;

const styles = StyleSheet.create({
  center: { position: 'absolute', width: 0, height: 0 },
  item: { position: 'absolute', left: -SYMBOL / 2, top: -SYMBOL / 2, width: SYMBOL, height: SYMBOL },
  ring: {
    position: 'absolute',
    left: -RING,
    top: -RING,
    width: SYMBOL + 2 * RING,
    height: SYMBOL + 2 * RING,
    borderRadius: SYMBOL / 2 + RING,
    backgroundColor: OB.yellow,
    boxShadow: hardShadow(4),
  },
  back: { ...StyleSheet.absoluteFill, borderRadius: SYMBOL / 2, backgroundColor: OB.blue },
  symbol: { flex: 1, borderRadius: SYMBOL / 2, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  nameRow: { position: 'absolute', left: 40, right: 40, bottom: 21, alignItems: 'center' },
  name: { height: 34, paddingHorizontal: 14, borderRadius: 12, backgroundColor: '#FFFFFF', justifyContent: 'center', boxShadow: hardShadow(4) },
});
