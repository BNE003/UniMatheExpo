/**
 * Übergang vom Onboarding in die App (OnboardingLaunchView in MathCelebrationScenes.swift): Aus dem Einheitskreis
 * läuft eine Sinuskurve, danach öffnet sich der Kreis und gibt die App frei. Antippen kürzt ab.
 *
 * Liegt über Onboarding und App. `onCovered` kommt, sobald alles verdeckt ist: Dann darf darunter die App
 * entstehen, damit sie beim Öffnen schon steht. Bei reduzierter Bewegung steht ein fertiges Bild, das ausblendet.
 *
 * Die zweite Szene der Swift-Datei (PurchaseCelebrationView) feiert einen Kauf und fehlt hier: Auf Android gibt
 * es keine Käufe.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedProps,
  useAnimatedStyle,
  useDerivedValue,
  useFrameCallback,
  useReducedMotion,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { haptics } from '@/features/haptics';
import { Appear, HighlightTitle, OB } from '@/features/onboarding/kit';
import { useLang } from '@/i18n';
import { appFont } from '@/theme/tokens';

import { FLOATING, coverPath, gridPath, ramp, stageFor, waveFrame, type Stage, type WaveFrame } from './wave';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const COVER_MS = 300;
/** So lange braucht die App darunter zum Aufbau, bevor sich der Kreis öffnen darf. */
const MOUNT_MS = 700;
const OPEN_MS = 850;
const RING_WIDTH = 10;

export function OnboardingLaunch({ onCovered, onFinished }: { onCovered: () => void; onFinished: () => void }) {
  const lang = useLang();
  const reducedMotion = useReducedMotion();
  const window = useWindowDimensions();
  // Die Fläche selbst zählt: Je nach Gerät gehört die Navigationsleiste nicht zu den Fenstermaßen.
  const [measured, setMeasured] = useState<{ width: number; height: number } | null>(null);
  const { width, height } = measured ?? window;
  const stage = useMemo(() => stageFor(width, height), [width, height]);

  /** Sekunden seit dem Start; bei reduzierter Bewegung ein festes Bild. */
  const time = useSharedValue(reducedMotion ? 3 : 0);
  const shown = useSharedValue(0);
  /** 0 = geschlossen, 1 = die App ist ganz zu sehen. */
  const opening = useSharedValue(0);
  const hole = useDerivedValue(() => (reducedMotion ? 0 : opening.get() * stage.fullRadius));
  const frame = useDerivedValue(() => waveFrame(stage, time.get(), hole.get()));

  useFrameCallback(({ timeSincePreviousFrame }) => {
    'worklet';
    // Während darunter die App entsteht, kann ein Bild ausfallen: nicht springen.
    time.set(time.get() + Math.min(0.05, (timeSincePreviousFrame ?? 0) / 1000));
  }, !reducedMotion);

  const callbacks = useRef({ onCovered, onFinished });
  useEffect(() => {
    callbacks.current = { onCovered, onFinished };
  });
  const reveal = useRef<() => void>(() => {});
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const after = (ms: number, run: () => void) => timers.push(setTimeout(run, ms));
    const fade = { reduceMotion: ReduceMotion.Never, easing: Easing.inOut(Easing.ease) };
    let coveredAt = 0;
    let revealing = false;

    shown.set(withTiming(1, { ...fade, duration: COVER_MS }));
    after(COVER_MS + 100, () => {
      coveredAt = Date.now();
      callbacks.current.onCovered();
    });
    reveal.current = () => {
      if (revealing || !coveredAt) return;
      revealing = true;
      after(Math.max(0, coveredAt + MOUNT_MS - Date.now()), () => {
        haptics.light();
        opening.set(withTiming(1, { ...fade, duration: OPEN_MS }));
        after(OPEN_MS + 50, () => callbacks.current.onFinished());
      });
    };
    after(reducedMotion ? 2000 : 3600, () => reveal.current());

    // Zurück führt hier nirgendwohin
    const back = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => {
      timers.forEach(clearTimeout);
      back.remove();
    };
  }, [opening, shown, reducedMotion]);

  const rootStyle = useAnimatedStyle(() => ({ opacity: reducedMotion ? shown.get() * (1 - opening.get()) : shown.get() }));
  // Was nicht zu den Pfaden gehört, ist verschwunden, bevor das Loch es erreicht.
  const textStyle = useAnimatedStyle(() => ({ opacity: reducedMotion ? 1 : 1 - ramp(opening.get(), 0.02, 0.18) }));

  const title: [string, string] = lang === 'en' ? ['Your plan is set.', "Let's go!"] : ['Dein Plan steht.', "Los geht's!"];
  const detail = lang === 'en' ? 'From here on, math runs in your favor.' : 'Ab jetzt läuft Mathe rund.';
  const waveTop = Math.floor(stage.cy - stage.radius - 24);
  const waveHeight = Math.ceil(2 * stage.radius + 48);

  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, styles.root, rootStyle]}
      accessibilityViewIsModal
      onLayout={(e) => setMeasured({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
      <Pressable style={StyleSheet.absoluteFill} onPress={() => reveal.current()} accessible accessibilityLabel={`${title[0]} ${title[1]} ${detail}`}>
        {/* Ändert sich nur, während sich das Loch öffnet. */}
        <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
          <Cover stage={stage} hole={hole} />
        </Svg>
        <Animated.View style={[StyleSheet.absoluteFill, textStyle]} pointerEvents="none" importantForAccessibility="no-hide-descendants">
          {FLOATING.map((item, index) => (
            <FloatingSymbol key={item.text} index={index} time={time} width={width} height={height} />
          ))}
          <View style={[styles.text, { paddingTop: stage.cy + stage.radius + 44 }]}>
            <Appear delay={reducedMotion ? 0 : 0.9}>
              <HighlightTitle line1={title[0]} line2={title[1]} size={40} />
            </Appear>
            <Appear delay={reducedMotion ? 0 : 1.3}>
              <Text style={[appFont(17, 'medium'), styles.detail]}>{detail}</Text>
            </Appear>
          </View>
        </Animated.View>
        <Svg width={width} height={waveHeight} viewBox={`0 ${waveTop} ${width} ${waveHeight}`} style={[styles.wave, { top: waveTop }]} pointerEvents="none">
          <Wave stage={stage} frame={frame} />
        </Svg>
        <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
          <Ring stage={stage} hole={hole} />
        </Svg>
      </Pressable>
    </Animated.View>
  );
}

function Cover({ stage, hole }: { stage: Stage; hole: SharedValue<number> }) {
  const cover = useAnimatedProps(() => ({ d: coverPath(stage, hole.get()) }));
  const grid = useAnimatedProps(() => ({ d: gridPath(stage, hole.get(), 26) }));
  return (
    <>
      <AnimatedPath animatedProps={cover} fill={OB.blue} fillRule="evenodd" />
      <AnimatedPath animatedProps={grid} fill="none" stroke="rgba(255, 255, 255, 0.12)" strokeWidth={1} />
    </>
  );
}

/** Gelber Rand der Öffnung. */
function Ring({ stage, hole }: { stage: Stage; hole: SharedValue<number> }) {
  const ring = useAnimatedProps(() => ({ r: hole.get(), opacity: hole.get() > 0 ? 1 : 0 }));
  return <AnimatedCircle animatedProps={ring} cx={stage.cx} cy={stage.cy} fill="none" stroke={OB.yellow} strokeWidth={RING_WIDTH} />;
}

function Wave({ stage, frame }: { stage: Stage; frame: SharedValue<WaveFrame> }) {
  const circumference = 2 * Math.PI * stage.radius;
  const axes = useAnimatedProps(() => ({ d: frame.get().axes }));
  const circle = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - frame.get().circle),
    opacity: frame.get().circle > 0 ? 1 : 0,
  }));
  const wave = useAnimatedProps(() => ({ d: frame.get().wave }));
  const pointer = useAnimatedProps(() => ({ d: frame.get().pointer }));
  const link = useAnimatedProps(() => ({ d: frame.get().link }));
  const tip = useAnimatedProps(() => ({ cx: frame.get().tip[0], cy: frame.get().tip[1] }));
  const start = useAnimatedProps(() => ({ cx: frame.get().start[0], cy: frame.get().start[1] }));
  const dot = { r: 8, fill: OB.yellow, stroke: OB.navy, strokeWidth: 3 };
  return (
    <>
      <AnimatedPath animatedProps={axes} fill="none" stroke="rgba(255, 255, 255, 0.4)" strokeWidth={1.5} />
      <AnimatedCircle
        animatedProps={circle}
        cx={stage.cx}
        cy={stage.cy}
        r={stage.radius}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={[circumference, circumference]}
      />
      <AnimatedPath animatedProps={wave} fill="none" stroke={OB.yellow} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <AnimatedPath animatedProps={pointer} fill="none" stroke={OB.navy} strokeWidth={4} strokeLinecap="round" />
      <AnimatedPath animatedProps={link} fill="none" stroke="rgba(255, 255, 255, 0.8)" strokeWidth={2} strokeDasharray={[5, 5]} />
      <AnimatedCircle animatedProps={tip} {...dot} />
      <AnimatedCircle animatedProps={start} {...dot} />
    </>
  );
}

function FloatingSymbol({ index, time, width, height }: { index: number; time: SharedValue<number>; width: number; height: number }) {
  const item = FLOATING[index];
  const phase = index * 1.7;
  const style = useAnimatedStyle(() => {
    const t = time.get();
    return {
      opacity: 0.17 * ramp(t, 0.1 + index * 0.08, 0.8 + index * 0.08),
      transform: [
        { translateX: 8 * Math.sin(t * 0.7 + phase) },
        { translateY: 12 * Math.cos(t * 0.6 + phase) },
        { rotate: `${0.14 * Math.sin(t * 0.5 + phase)}rad` },
      ],
    };
  });
  return (
    <Animated.View style={[styles.symbol, { left: width * item.x - 60, top: height * item.y - 60 }, style]}>
      <Text style={[styles.symbolText, { fontSize: item.size }]} allowFontScaling={false}>
        {item.text}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { zIndex: 1, overflow: 'hidden' },
  wave: { position: 'absolute', left: 0 },
  text: { gap: 14, paddingHorizontal: 28, maxWidth: 576 },
  detail: { color: 'rgba(255, 255, 255, 0.92)' },
  symbol: { position: 'absolute', width: 120, height: 120, alignItems: 'center', justifyContent: 'center' },
  symbolText: { color: '#FFFFFF', fontFamily: Platform.select({ ios: 'Georgia', default: 'serif' }) },
});
