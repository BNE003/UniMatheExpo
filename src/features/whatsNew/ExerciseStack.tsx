/**
 * Drei echte Aufgaben als Kartenstapel, je Stufe eine (WhatsNewExerciseStack). Wischen blättert weiter,
 * Antippen zeigt den Lösungsweg. Nur auf Deutsch, die neuen Aufgaben gibt es noch nicht auf Englisch.
 */
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GestureDetector, usePanGesture, useExclusiveGestures, useTapGesture } from 'react-native-gesture-handler';
import Animated, { FadeIn, FadeInDown, useAnimatedStyle, useDerivedValue, useSharedValue, withSpring } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

import { Icon } from '@/components/ui';
import { OB, hardShadow, obIcon } from '@/features/onboarding/kit';
import { appFont } from '@/theme/tokens';

import { EXERCISE_CARDS, type ExerciseCard, type Formula } from './exerciseCards';

const COUNT = EXERCISE_CARDS.length;
const SPRING = { duration: 500, dampingRatio: 0.78 } as const;

export function ExerciseStack() {
  const [top, setTop] = useState(0);
  const [showsSolution, setShowsSolution] = useState(false);
  const [height, setHeight] = useState(0);

  const show = (index: number) => {
    setTop(index);
    setShowsSolution(false);
  };

  return (
    <View style={styles.root} onLayout={(e) => setHeight(e.nativeEvent.layout.height)}>
      {height > 0 && (
        <View style={{ height: Math.min(height - 96, 310) }}>
          {EXERCISE_CARDS.map((card, index) => {
            const depth = (index - top + COUNT) % COUNT;
            return (
              <StackedCard
                key={card.level}
                card={card}
                depth={depth}
                showsSolution={depth === 0 && showsSolution}
                onToggle={() => setShowsSolution((shown) => !shown)}
                onNext={() => show((top + 1) % COUNT)}
              />
            );
          })}
        </View>
      )}
      {/* Antippen holt die passende Karte nach vorn. */}
      <View style={styles.levels}>
        {EXERCISE_CARDS.map((card, index) => (
          <Pressable key={card.level} accessibilityRole="button" accessibilityState={{ selected: index === top }} onPress={() => show(index)} style={styles.levelHit}>
            <View style={[styles.level, { backgroundColor: index === top ? OB.yellow : 'rgba(14, 24, 56, 0.3)' }]}>
              <Text style={[appFont(15, 'bold'), { color: index === top ? OB.navy : '#FFFFFF' }]}>{card.level}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function StackedCard({
  card,
  depth,
  showsSolution,
  onToggle,
  onNext,
}: {
  card: ExerciseCard;
  depth: number;
  showsSolution: boolean;
  onToggle: () => void;
  onNext: () => void;
}) {
  const isTop = depth === 0;
  const drag = useSharedValue(0);
  const place = useDerivedValue(() => withSpring(depth, SPRING), [depth]);
  const tilt = useDerivedValue(() => withSpring(depth === 0 ? 0 : depth === 1 ? 3.5 : -3.5, SPRING), [depth]);

  const pan = usePanGesture({
    enabled: isTop,
    minDistance: 10,
    onUpdate: (event) => {
      'worklet';
      drag.set(event.translationX);
    },
    onDeactivate: (event) => {
      'worklet';
      if (Math.abs(event.translationX + event.velocityX * 0.25) > 130) scheduleOnRN(onNext);
      drag.set(withSpring(0, SPRING));
    },
  });
  const tap = useTapGesture({
    enabled: isTop,
    maxDistance: 10,
    onActivate: () => {
      'worklet';
      scheduleOnRN(onToggle);
    },
  });
  const gesture = useExclusiveGestures(pan, tap);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: drag.get() },
      { translateY: place.get() * 10 },
      { rotate: `${tilt.get() + drag.get() / 22}deg` },
      { scale: 1 - 0.04 * place.get() },
    ],
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        style={[styles.card, { zIndex: COUNT - depth }, style]}
        accessible={isTop}
        accessibilityRole="button"
        accessibilityLabel={`${card.level}. ${card.title}. ${card.prompt}`}
        accessibilityHint={showsSolution ? 'Zurück zur Aufgabe' : 'Lösungsweg zeigen'}
        accessibilityActions={[{ name: 'activate' }]}
        onAccessibilityAction={onToggle}
        importantForAccessibility={isTop ? 'yes' : 'no-hide-descendants'}>
        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: OB.navy }]}>
            <Text style={[appFont(13, 'bold'), styles.white]}>{card.level}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: OB.yellow }]}>
            <Icon name={obIcon('graduationcap')} size={14} color={OB.navy} />
            <Text style={[appFont(13, 'bold'), styles.navy]}>Klausurtypisch</Text>
          </View>
        </View>
        <Text style={[appFont(20, 'bold'), styles.navy]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
          {card.title}
        </Text>
        {showsSolution ? (
          <Animated.View key="solution" entering={FadeInDown.duration(300)} style={styles.steps}>
            {card.steps.map((step, index) => (
              <View key={index} style={styles.step}>
                <View style={styles.number}>
                  <Text style={[appFont(14, 'bold'), styles.navy]}>{index + 1}</Text>
                </View>
                <View style={styles.stepText}>
                  {step.flatMap((part, k) =>
                    typeof part === 'string'
                      ? // Wortweise, damit die Zeile um die Formel herum umbricht
                        part.split(' ').map((word, w) => (
                          <Text key={`${k}-${w}`} style={[appFont(15), styles.navy]}>
                            {word}
                          </Text>
                        ))
                      : [<FormulaView key={k} formula={part} size={15} />],
                  )}
                </View>
              </View>
            ))}
          </Animated.View>
        ) : (
          <Animated.View key="task" entering={FadeIn.duration(250)} style={styles.flex}>
            <Text style={[appFont(15, 'medium'), { color: OB.muted }]}>{card.prompt}</Text>
            <View style={styles.formula}>
              <FormulaView formula={card.formula} size={25} />
            </View>
          </Animated.View>
        )}
        <View style={styles.hint}>
          <Text style={[appFont(15, 'bold'), { color: OB.blue }]}>{showsSolution ? 'Zurück zur Aufgabe' : 'Lösungsweg zeigen'}</Text>
          <Icon name={obIcon(showsSolution ? 'arrow.uturn.left' : 'arrow.right')} size={15} color={OB.blue} />
        </View>
      </Animated.View>
    </GestureDetector>
  );
}

function FormulaView({ formula, size }: { formula: Formula; size: number }) {
  return (
    <Svg width={formula.width * size} height={formula.height * size} viewBox={formula.viewBox}>
      <Path d={formula.d} fill={OB.navy} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  navy: { color: OB.navy },
  root: { flex: 1, justifyContent: 'center', gap: 34, paddingHorizontal: 24 },
  card: { ...StyleSheet.absoluteFill, padding: 18, gap: 12, borderRadius: 24, backgroundColor: '#FFFFFF', boxShadow: hardShadow(5) },
  badges: { flexDirection: 'row', gap: 8 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 28, paddingHorizontal: 10, borderRadius: 14 },
  formula: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  steps: { flex: 1, justifyContent: 'center', gap: 10 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepText: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 4 },
  number: { width: 26, height: 26, borderRadius: 13, backgroundColor: OB.yellow, alignItems: 'center', justifyContent: 'center' },
  hint: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  levels: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  levelHit: { minHeight: 44, justifyContent: 'center' },
  level: { height: 40, borderRadius: 20, paddingHorizontal: 16, justifyContent: 'center' },
});
