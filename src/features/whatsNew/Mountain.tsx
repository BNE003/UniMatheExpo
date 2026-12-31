/**
 * Drehbares Gebirge auf einer runden Scheibe (WhatsNewSurfaceScene). Ziehen dreht, Antippen lässt eine Kugel los,
 * die dem negativen Gradienten folgt. Rechnen und Pfade: terrain.ts; die Bilder entstehen im UI-Thread.
 *
 * Bei reduzierter Bewegung hebt und dreht sich nichts von selbst; Ziehen und Kugel bleiben wie in iOS.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { GestureDetector, usePanGesture, useExclusiveGestures, useTapGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedProps, useFrameCallback, useReducedMotion, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, Path, RadialGradient, Stop } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

import { haptics } from '@/features/haptics';
import { OB } from '@/features/onboarding/kit';

import { SLOTS, START_TURN, buildMesh, descent, drawBall, drawTerrain, endsInDeepestValley, pickPoint, type Point, type TerrainFrame } from './terrain';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const EMPTY: TerrainFrame = { under: '', disc: '', rimBack: '', wall: '', rimFront: '', slots: [] };
/** 30 Bilder pro Sekunde reichen für die langsame Drehung und schonen den Akku. */
const FRAME_SECONDS = 1 / 31;
const TURN_PER_POINT = 0.009;
const BALL_RADIUS = 11;

type Outline = Exclude<keyof TerrainFrame, 'slots'>;

interface BallFrame {
  trail: string;
  x: number;
  y: number;
}

export interface MountainProps {
  /** Läuft nur, solange die Szene zu sehen ist */
  active: boolean;
  /** Nimmt Antippen an (zweite Seite) */
  canDrop: boolean;
  onRelease: () => void;
  onLanded: (deepest: boolean) => void;
  label: string;
  dropLabel: string;
}

export function Mountain({ active, canDrop, onRelease, onLanded, label, dropLabel }: MountainProps) {
  const reducedMotion = useReducedMotion();
  const mesh = useMemo(() => buildMesh(), []);
  const [size, setSize] = useState({ width: 0, height: 0 });

  const clock = useSharedValue(0);
  const userTurn = useSharedValue(0);
  const turn = useSharedValue(START_TURN);
  const drawnAt = useSharedValue(-1);
  const drawnTurn = useSharedValue(Number.NaN);
  const roll = useSharedValue<readonly Point[] | null>(null);
  const rollAge = useSharedValue(0);
  const frame = useSharedValue<TerrainFrame>(EMPTY);
  const ball = useSharedValue<BallFrame | null>(null);

  const { width, height } = size;
  const loop = useFrameCallback(({ timeSincePreviousFrame }) => {
    'worklet';
    if (width <= 0 || height <= 0) return;
    // Nach einem Ruckler nicht springen
    const dt = Math.min(0.1, (timeSincePreviousFrame ?? 0) / 1000);
    clock.set(clock.get() + dt);
    const path = roll.get();
    if (path) rollAge.set(rollAge.get() + dt);
    const now = clock.get();
    if (drawnAt.get() >= 0 && now - drawnAt.get() < FRAME_SECONDS) return;
    drawnAt.set(now);

    const nextTurn = START_TURN + userTurn.get() + (reducedMotion ? 0 : now * 0.14);
    turn.set(nextTurn);
    if (nextTurn !== drawnTurn.get()) {
      drawnTurn.set(nextTurn);
      frame.set(drawTerrain(mesh, width, height, nextTurn, reducedMotion ? 10 : now));
    }
    if (path) ball.set(drawBall(path, Math.floor(rollAge.get() * 120), width, height, nextTurn));
    else if (ball.get()) ball.set(null);
  }, false);

  useEffect(() => {
    // Neue Größe: auch bei stehendem Bild neu zeichnen
    drawnTurn.set(Number.NaN);
    loop.setActive(active);
    return () => loop.setActive(false);
  }, [active, width, height, loop, drawnTurn]);

  // Ergebnis melden, sobald die Kugel liegt. Ein neuer Wurf oder Seitenwechsel bricht das ab.
  const landing = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    return () => {
      clearTimeout(landing.current);
      roll.set(null);
    };
  }, [canDrop, roll]);

  const release = (point: Point) => {
    const path = descent(point);
    clearTimeout(landing.current);
    rollAge.set(0);
    roll.set(path);
    onRelease();
    landing.current = setTimeout(
      () => {
        const deepest = endsInDeepestValley(path);
        if (deepest) haptics.success();
        onLanded(deepest);
      },
      (path.length / 120 + 0.15) * 1000,
    );
  };
  const drop = (x: number, y: number, atTurn: number) => {
    const point = pickPoint(x, y, width, height, atTurn);
    if (point) release(point);
  };

  const dragBase = useSharedValue(0);
  const pan = usePanGesture({
    minDistance: 8,
    onActivate: (event) => {
      'worklet';
      dragBase.set(userTurn.get() - event.translationX * TURN_PER_POINT);
    },
    onUpdate: (event) => {
      'worklet';
      userTurn.set(dragBase.get() + event.translationX * TURN_PER_POINT);
    },
    onDeactivate: (event) => {
      'worklet';
      // Schwung aus der Wischbewegung (predictedEndTranslation)
      userTurn.set(withTiming(userTurn.get() + event.velocityX * 0.0005, { duration: 450, easing: Easing.out(Easing.cubic) }));
    },
  });
  const tap = useTapGesture({
    enabled: canDrop,
    maxDistance: 10,
    onActivate: (event) => {
      'worklet';
      scheduleOnRN(drop, event.x, event.y, turn.get());
    },
  });
  const gesture = useExclusiveGestures(pan, tap);

  const onLayout = (event: LayoutChangeEvent) => {
    const { width: w, height: h } = event.nativeEvent.layout;
    setSize((old) => (old.width === w && old.height === h ? old : { width: w, height: h }));
  };
  // Der Rand unten verschiebt sich beim Anheben kaum, deshalb steht der weiche Schatten still.
  const unit = Math.min(width / 7.7, height / 6.4);

  return (
    <GestureDetector gesture={gesture}>
      <View
        style={StyleSheet.absoluteFill}
        onLayout={onLayout}
        accessible
        accessibilityLabel={label}
        accessibilityActions={canDrop ? [{ name: 'activate', label: dropLabel }] : undefined}
        onAccessibilityAction={() => canDrop && release([0.9, -1.9])}>
        <Svg width={width} height={height} pointerEvents="none">
          <Defs>
            <RadialGradient id="whatsNewShadow">
              <Stop offset="0.72" stopColor={OB.navy} stopOpacity={0.4} />
              <Stop offset="1" stopColor={OB.navy} stopOpacity={0} />
            </RadialGradient>
            <RadialGradient id="whatsNewBall" cx="32.5%" cy="30%" fx="32.5%" fy="30%" r="85%">
              <Stop offset="0" stopColor="#FFFFFF" />
              <Stop offset="0.5" stopColor={OB.yellow} />
              <Stop offset="1" stopColor="#E0A91F" />
            </RadialGradient>
          </Defs>
          <Ellipse cx={width / 2} cy={height / 2 + unit * 0.55 + 16} rx={unit * 3.5} ry={unit * 2.5} fill="url(#whatsNewShadow)" />
          <OutlinePath frame={frame} part="under" fill={OB.navy} />
          <OutlinePath frame={frame} part="disc" fill="#F9F9FE" />
          {/* Der hintere Rand kommt vor die Berge, damit sie ihn verdecken. */}
          <OutlinePath frame={frame} part="rimBack" stroke={OB.navy} strokeWidth={2.5} />
          {Array.from({ length: SLOTS }, (_, index) => (
            <SlotPath key={index} frame={frame} index={index} />
          ))}
          {/* Die Vorderseite der Scheibe verdeckt, was von den Tälern nach unten ragt. */}
          <OutlinePath frame={frame} part="wall" fill={OB.navy} stroke={OB.navy} strokeWidth={0.8} />
          <OutlinePath frame={frame} part="rimFront" stroke={OB.navy} strokeWidth={1} />
          <Trail ball={ball} color={OB.navy} width={7} />
          <Trail ball={ball} color={OB.yellow} width={3.5} />
          <Ball ball={ball} />
        </Svg>
      </View>
    </GestureDetector>
  );
}

function OutlinePath({
  frame,
  part,
  fill = 'none',
  stroke,
  strokeWidth,
}: {
  frame: SharedValue<TerrainFrame>;
  part: Outline;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  const animatedProps = useAnimatedProps(() => ({ d: frame.get()[part] }));
  return <AnimatedPath animatedProps={animatedProps} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />;
}

const GRID_LINE = 'rgba(47, 107, 232, 0.38)';

function SlotPath({ frame, index }: { frame: SharedValue<TerrainFrame>; index: number }) {
  const animatedProps = useAnimatedProps(() => {
    const slot = frame.get().slots[index];
    // Der Strich in der Flächenfarbe schließt die feinen Fugen zwischen den Kacheln.
    return {
      d: slot?.d ?? '',
      fill: slot?.fill ?? 'rgba(0, 0, 0, 0)',
      stroke: slot?.fill ?? GRID_LINE,
    };
  });
  return <AnimatedPath animatedProps={animatedProps} strokeWidth={0.9} />;
}

function Trail({ ball, color, width }: { ball: SharedValue<BallFrame | null>; color: string; width: number }) {
  const animatedProps = useAnimatedProps(() => ({ d: ball.get()?.trail ?? '' }));
  return <AnimatedPath animatedProps={animatedProps} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />;
}

function Ball({ ball }: { ball: SharedValue<BallFrame | null> }) {
  const animatedProps = useAnimatedProps(() => {
    const at = ball.get();
    return { cx: at?.x ?? 0, cy: at?.y ?? 0, opacity: at ? 1 : 0 };
  });
  return <AnimatedCircle animatedProps={animatedProps} r={BALL_RADIUS} fill="url(#whatsNewBall)" stroke={OB.navy} strokeWidth={2.5} />;
}
