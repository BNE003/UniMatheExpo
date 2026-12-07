/**
 * Fragen des Onboardings (Views/OnboardingScreens.swift):
 * 2 · Welche Klausur? · 4 · Wann? · 5 · Wie fit? · 6 · Was bremst dich? · 8 · Ziel · 9 · Zeit pro Tag
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View, type GestureResponderEvent, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { appFont, displayFont } from '@/theme/tokens';
import { haptics } from '@/features/haptics';

import { Checkmark, ChoiceRow, IconTile, NavyNote, OB, OnboardingPage, OnboardingTitle, PressCard, PrimaryButton, useOnboarding } from '../kit';
import {
  DAILY_OPTIONS,
  GOALS,
  GOAL_KEYS,
  HURDLES,
  HURDLE_KEYS,
  SUBJECTS,
  TIMINGS,
  TIMING_KEYS,
  fitnessBucket,
  fitnessEnds,
  fitnessLabel,
  isSubjectKey,
  practiceSummary,
} from '../profile';

/** Zwei Spalten wie LazyVGrid mit zwei flexiblen Spalten. */
function TwoColumns({ children }: { children: ReactNode[] }) {
  const rows: ReactNode[][] = [];
  children.forEach((child, i) => (i % 2 === 0 ? rows.push([child]) : rows[rows.length - 1].push(child)));
  return (
    <View style={styles.grid}>
      {rows.map((row, i) => (
        <View key={i} style={styles.gridRow}>
          {row.map((cell, k) => (
            <View key={k} style={styles.flex}>
              {cell}
            </View>
          ))}
          {row.length === 1 && <View style={styles.flex} />}
        </View>
      ))}
    </View>
  );
}

// ---------------------------------------------------------------------------
// 2 · Welche Klausur?

export function ExamSelectionScreen() {
  const { lang, answers, update, next, t } = useOnboarding();
  return (
    <OnboardingPage footer={<PrimaryButton title={t('Weiter', 'Continue')} enabled={isSubjectKey(answers.examKey)} onPress={next} />}>
      <View style={styles.gap22}>
        <OnboardingTitle
          title={t('Welche Klausur schreibst du?', 'Which exam are you taking?')}
          subtitle={t('Wir zeigen dir passende Klausuren und Inhalte.', "We'll show you matching exams and content.")}
        />
        <TwoColumns>
          {SUBJECTS.map((subject) => {
            const selected = answers.examKey === subject.key;
            return (
              <PressCard
                key={subject.key}
                onPress={() => {
                  haptics.selection();
                  update({ examKey: subject.key });
                }}
                fill={selected ? OB.yellow : '#FFFFFF'}
                accessibilityRole="radio"
                selected={selected}
                accessibilityLabel={subject.title[lang]}
                style={styles.subjectTile}>
                <View style={styles.tileTop}>
                  <IconTile icon={subject.icon} selected={selected} size={40} />
                  <Checkmark selected={selected} />
                </View>
                <Text style={[appFont(16, 'bold'), { color: OB.navy }]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.8}>
                  {subject.title[lang]}
                </Text>
              </PressCard>
            );
          })}
        </TwoColumns>
      </View>
    </OnboardingPage>
  );
}

// ---------------------------------------------------------------------------
// 4 · Wann ist deine Klausur?

export function ExamTimingScreen() {
  const { lang, answers, update, next, t } = useOnboarding();
  return (
    <OnboardingPage footer={<PrimaryButton title={t('Weiter', 'Continue')} enabled={answers.timing !== null} onPress={next} />}>
      <View style={styles.gap22}>
        <OnboardingTitle title={t('Wann ist deine Klausur?', 'When is your exam?')} subtitle={t('Daran richten wir deinen Plan aus.', "We'll build your plan around it.")} />
        <View style={styles.gap14}>
          {TIMING_KEYS.map((timing) => (
            <ChoiceRow
              key={timing}
              icon={TIMINGS[timing].icon}
              title={TIMINGS[timing].title[lang]}
              subtitle={TIMINGS[timing].subtitle[lang]}
              selected={answers.timing === timing}
              onPress={() => {
                haptics.selection();
                update({ timing });
              }}
            />
          ))}
        </View>
      </View>
    </OnboardingPage>
  );
}

// ---------------------------------------------------------------------------
// 5 · Wie fit fühlst du dich?

export function FitnessScreen() {
  const { lang, answers, update, next, t } = useOnboarding();
  // Während des Ziehens nur lokal; gespeichert wird beim Loslassen und beim Weiter.
  const [value, setValue] = useState(answers.fitness);
  const bucket = fitnessBucket(value);
  const label = fitnessLabel(value, lang);
  const [low, high] = fitnessEnds(lang);

  // Jede neue Stufe tickt spürbar (onChange(of: bucket)), nicht schon beim Öffnen.
  const shownBucket = useRef(bucket);
  useEffect(() => {
    if (bucket !== shownBucket.current) haptics.selection();
    shownBucket.current = bucket;
  }, [bucket]);

  const scale = useSharedValue(1);
  useEffect(() => {
    scale.set(withSequence(withSpring(1.06, { duration: 120 }), withSpring(1, { duration: 250 })));
  }, [bucket, scale]);
  const faceStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return (
    <OnboardingPage
      scrolls={false}
      footer={
        <PrimaryButton
          title={t('Weiter', 'Continue')}
          onPress={() => {
            update({ fitness: value });
            next();
          }}
        />
      }>
      <View style={styles.fitness}>
        <OnboardingTitle
          title={t('Wie fit fühlst du dich gerade?', 'How prepared do you feel right now?')}
          subtitle={t('Ehrlich sein hilft. Wir passen deinen Plan an.', "Being honest helps. We'll adapt your plan.")}
        />
        <View style={styles.flexSpacer} />
        <Animated.View style={[styles.center, faceStyle]}>
          <MoodFace mood={value} size={168} />
        </Animated.View>
        <Text style={[displayFont(27), styles.moodLabel]}>{label}</Text>
        <View style={styles.flexSpacer} />
        <MoodSlider value={value} onChange={setValue} onRelease={(v) => update({ fitness: v })} label={t('Wie fit fühlst du dich?', 'How prepared do you feel?')} valueLabel={label} />
        <View style={styles.ends} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Text style={[appFont(14, 'bold'), styles.white]}>{low}</Text>
          <Text style={[appFont(14, 'bold'), styles.white]}>{high}</Text>
        </View>
      </View>
    </OnboardingPage>
  );
}

/** Gelbes Gesicht, dessen Mund mit dem Regler von traurig zu fröhlich wechselt (MoodFace). */
function MoodFace({ mood, size: s }: { mood: number; size: number }) {
  const curve = mood * 2 - 1;
  const mouthW = s * 0.34;
  const mouthH = s * 0.18;
  const left = (s - mouthW) / 2;
  const mid = s / 2 + s * 0.14;
  const eye = s * 0.085;
  const eyeGap = s * 0.24;
  const eyeY = s / 2 - s * 0.1;
  return (
    <Svg width={s} height={s * 1.035} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Circle cx={s / 2} cy={s / 2 + s * 0.035} r={s / 2} fill={OB.navy} />
      <Circle cx={s / 2} cy={s / 2} r={s / 2} fill={OB.yellow} />
      <Circle cx={s / 2 - eyeGap / 2 - eye / 2} cy={eyeY} r={eye / 2} fill={OB.navy} />
      <Circle cx={s / 2 + eyeGap / 2 + eye / 2} cy={eyeY} r={eye / 2} fill={OB.navy} />
      <Path
        d={`M ${left} ${mid} Q ${s / 2} ${mid + curve * mouthH} ${left + mouthW} ${mid}`}
        stroke={OB.navy}
        strokeWidth={s * 0.04}
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}

const THUMB = 32;

/** Regler mit gelber Füllung und weißem Knopf (MoodSlider). */
function MoodSlider({
  value,
  onChange,
  onRelease,
  label,
  valueLabel,
}: {
  value: number;
  onChange: (v: number) => void;
  onRelease: (v: number) => void;
  label: string;
  valueLabel: string;
}) {
  const [width, setWidth] = useState(0);
  const valueAt = (e: GestureResponderEvent) => Math.min(1, Math.max(0, (e.nativeEvent.locationX - THUMB / 2) / Math.max(1, width - THUMB)));
  const x = value * Math.max(0, width - THUMB);
  const step = (delta: number) => {
    const v = Math.min(1, Math.max(0, value + delta));
    onChange(v);
    onRelease(v);
  };
  return (
    <View
      style={styles.slider}
      onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(e) => onChange(valueAt(e))}
      onResponderMove={(e) => onChange(valueAt(e))}
      onResponderRelease={(e) => onRelease(valueAt(e))}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ text: valueLabel }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => step(e.nativeEvent.actionName === 'increment' ? 0.2 : -0.2)}>
      <View style={styles.sliderTrack} pointerEvents="none" />
      <View style={[styles.sliderFill, { width: x + THUMB / 2 + 8 }]} pointerEvents="none" />
      <View style={[styles.thumb, { left: x }]} pointerEvents="none">
        <View style={styles.thumbDot} />
      </View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// 6 · Was bremst dich?

export function HurdlesScreen() {
  const { lang, answers, update, next, t } = useOnboarding();
  const toggle = (hurdle: (typeof HURDLE_KEYS)[number]) => {
    const set = new Set(answers.hurdles);
    if (set.has(hurdle)) set.delete(hurdle);
    else set.add(hurdle);
    haptics.selection();
    update({ hurdles: HURDLE_KEYS.filter((h) => set.has(h)) });
  };
  return (
    <OnboardingPage footer={<PrimaryButton title={t('Weiter', 'Continue')} enabled={answers.hurdles.length > 0} onPress={next} />}>
      <View style={styles.gap22}>
        <OnboardingTitle
          title={t('Was bremst dich am meisten?', 'What holds you back the most?')}
          subtitle={t('Mehrfachauswahl möglich. Wir richten die App danach aus.', "Pick as many as you like. We'll tailor the app to it.")}
        />
        <View style={styles.gap14}>
          {HURDLE_KEYS.map((hurdle) => (
            <ChoiceRow
              key={hurdle}
              icon={HURDLES[hurdle].icon}
              title={HURDLES[hurdle].title[lang]}
              selected={answers.hurdles.includes(hurdle)}
              multiSelect
              onPress={() => toggle(hurdle)}
            />
          ))}
        </View>
      </View>
    </OnboardingPage>
  );
}

// ---------------------------------------------------------------------------
// 8 · Was ist dein Ziel?

export function GoalScreen() {
  const { lang, answers, update, next, t } = useOnboarding();
  return (
    <OnboardingPage footer={<PrimaryButton title={t('Weiter', 'Continue')} enabled={answers.goal !== null} onPress={next} />}>
      <View style={styles.gap22}>
        <OnboardingTitle title={t('Was ist dein Ziel?', "What's your goal?")} subtitle={t('Du kannst es später jederzeit ändern.', 'You can change it any time.')} />
        <View style={styles.gap14}>
          {GOAL_KEYS.map((goal) => (
            <ChoiceRow
              key={goal}
              icon={GOALS[goal].icon}
              title={GOALS[goal].title[lang]}
              subtitle={GOALS[goal].subtitle[lang]}
              selected={answers.goal === goal}
              onPress={() => {
                haptics.selection();
                update({ goal });
              }}
            />
          ))}
        </View>
      </View>
    </OnboardingPage>
  );
}

// ---------------------------------------------------------------------------
// 9 · Wie viel Zeit pro Tag?

export function DailyTimeScreen() {
  const { lang, answers, update, next, t } = useOnboarding();
  const [before, amount, after] = practiceSummary(answers.dailyMinutes, answers.timing ?? 'noDate', lang);
  return (
    <OnboardingPage footer={<PrimaryButton title={t('Weiter', 'Continue')} onPress={next} />}>
      <View style={styles.gap22}>
        <OnboardingTitle
          title={t('Wie viel Zeit hast du pro Tag?', 'How much time do you have per day?')}
          subtitle={t('Kleine Schritte reichen. Regelmäßig ist besser als viel.', 'Small steps are enough. Regular beats a lot.')}
        />
        <TwoColumns>
          {DAILY_OPTIONS.map((option) => {
            const selected = answers.dailyMinutes === option.minutes;
            return (
              <PressCard
                key={option.minutes}
                onPress={() => {
                  haptics.selection();
                  update({ dailyMinutes: option.minutes });
                }}
                fill={selected ? OB.yellow : '#FFFFFF'}
                accessibilityRole="radio"
                selected={selected}
                accessibilityLabel={`${option.minutes} ${t('Minuten', 'minutes')}, ${option.label[lang]}`}
                style={styles.minutesTile}>
                <View style={styles.tileTop}>
                  <Text
                    style={[appFont(13, 'bold'), styles.minutesLabel, { backgroundColor: selected ? 'rgba(14, 24, 56, 0.1)' : OB.chipGray }]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.75}>
                    {option.label[lang]}
                  </Text>
                  <Checkmark selected={selected} />
                </View>
                <View style={styles.minutesValue}>
                  <Text style={[displayFont(54), styles.minutesNumber]}>{option.minutes}</Text>
                  <Text style={[appFont(15, 'bold'), { color: OB.navy }]}>Min</Text>
                </View>
              </PressCard>
            );
          })}
        </TwoColumns>
        <View style={styles.top4}>
          <NavyNote icon="clock">
            <Text style={[appFont(16, 'bold'), styles.white]}>
              {before}
              <Text style={{ color: OB.yellow }}>{amount}</Text>
              {after}
            </Text>
          </NavyNote>
        </View>
      </View>
    </OnboardingPage>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  center: { alignItems: 'center' },
  gap14: { gap: 14 },
  gap22: { gap: 22 },
  top4: { marginTop: 4 },
  grid: { gap: 16 },
  gridRow: { flexDirection: 'row', gap: 12 },
  tileTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 4 },
  subjectTile: { padding: 14, minHeight: 108, justifyContent: 'space-between', gap: 12 },
  fitness: { flex: 1 },
  flexSpacer: { flex: 1, minHeight: 16 },
  moodLabel: { color: '#FFFFFF', letterSpacing: -0.8, textAlign: 'center', marginTop: 30 },
  ends: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 14, paddingBottom: 18 },
  slider: { height: THUMB + 4, justifyContent: 'center' },
  sliderTrack: { position: 'absolute', left: 0, right: 0, height: 16, borderRadius: 8, backgroundColor: 'rgba(255, 255, 255, 0.3)' },
  sliderFill: { position: 'absolute', left: 0, height: 16, borderRadius: 8, backgroundColor: OB.yellow },
  thumb: {
    position: 'absolute',
    width: THUMB,
    height: THUMB,
    borderRadius: THUMB / 2,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: `0px 3px 0px ${OB.navy}`,
  },
  thumbDot: { width: THUMB - 16, height: THUMB - 16, borderRadius: (THUMB - 16) / 2, backgroundColor: OB.blue },
  minutesTile: { padding: 14, minHeight: 142, justifyContent: 'space-between', gap: 14 },
  minutesLabel: { color: OB.navy, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, overflow: 'hidden', flexShrink: 1 },
  minutesValue: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  minutesNumber: { color: OB.navy, letterSpacing: -2.4 },
});
