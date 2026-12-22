/**
 * Abschluss des Onboardings (Views/OnboardingScreens.swift):
 * 11 · Wir bauen deinen Lernplan (Ring 0–100 % mit vier Schritten) · 12 · Dein Plan (Kacheln und drei Phasen).
 * Statt „Plan freischalten“ und Kaufseite (iOS) startet der Plan direkt – auf Android ist alles kostenlos.
 */
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { Icon } from '@/components/ui';
import { manifest } from '@/content/load';
import { appFont, displayFont } from '@/theme/tokens';
import { haptics } from '@/features/haptics';

import { Appear, Card, HighlightTitle, OB, OnboardingPage, PrimaryButton, obIcon, useOnboarding } from '../kit';
import { GOALS, OTHER_SUBJECT_KEY, TIMINGS, daysValue, findSubject, phaseLabels, subjectExams, subjectTopics } from '../profile';

// ---------------------------------------------------------------------------
// 11 · Wir bauen deinen Lernplan

const RING = 200;
const STROKE = 18;

/** Versatz der Geisterbilder in Vielfachen der Verwischung (senkrecht, in Zählrichtung). */
const GHOSTS = [-2, -1, 1, 2] as const;
/** Länge der Verwischung bei voller Unschärfe (pt) und Dauer bis zum Einrasten. */
const SMEAR = 9;
const SETTLE_MS = 300;

/**
 * Ziffer mit Bewegungsunschärfe beim Wechsel (.contentTransition(.numericText(value:))):
 * Sie rollt von unten ein und verwischt dabei senkrecht – gezeichnet als halbtransparente,
 * senkrecht versetzte Geisterbilder, das funktioniert auf allen Geräten. Beim schnellen
 * Hochzählen bleibt die Einerstelle verwischt, an den Pausen (25, 50, 75 %) und am Ende rastet
 * sie scharf ein.
 */
function BlurDigit({ digit }: { digit: string }) {
  const motion = useSharedValue(0);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    motion.set(
      withSequence(
        withTiming(1, { duration: 0 }),
        withTiming(0, { duration: SETTLE_MS, easing: Easing.out(Easing.cubic), reduceMotion: ReduceMotion.System }),
      ),
    );
  }, [digit, motion]);

  const main = useAnimatedStyle(() => ({
    opacity: 1 - 0.45 * motion.get(),
    transform: [{ translateY: motion.get() * SMEAR * 0.6 }],
  }));

  return (
    <View>
      {GHOSTS.map((step) => (
        <Ghost key={step} digit={digit} step={step} motion={motion} />
      ))}
      <Animated.Text style={[displayFont(58), styles.percent, main]}>{digit}</Animated.Text>
    </View>
  );
}

function Ghost({ digit, step, motion }: { digit: string; step: number; motion: SharedValue<number> }) {
  const style = useAnimatedStyle(() => ({
    opacity: motion.get() * (Math.abs(step) === 1 ? 0.32 : 0.16),
    transform: [{ translateY: motion.get() * SMEAR * (0.6 + step * 0.5) }],
  }));
  return (
    <Animated.Text style={[displayFont(58), styles.percent, styles.ghost, style]} aria-hidden>
      {digit}
    </Animated.Text>
  );
}

/**
 * Tempo der vier Ladeschritte: ms je Prozent und Innehalten vor dem Haken. Bewusst ungleich, damit es
 * nach echter Arbeit aussieht: Themen laden geht schnell, Aufgaben auswählen dauert am längsten.
 */
const STAGES = [
  { tick: 22, pause: 250 },
  { tick: 48, pause: 650 },
  { tick: 27, pause: 320 },
  { tick: 38, pause: 500 },
] as const;
const STAGE_SIZE = 100 / STAGES.length;

/** Wartezeit bis zum nächsten Prozentwert; leicht schwankend (±40 %), damit der Ring nicht gleichförmig läuft. */
function delayBefore(percent: number): number {
  const { tick, pause } = STAGES[Math.ceil(percent / STAGE_SIZE) - 1];
  return percent % STAGE_SIZE === 0 ? pause : tick * (0.6 + Math.random() * 0.8);
}

export function BuildingPlanScreen() {
  const { lang, answers, next, t } = useOnboarding();
  const subject = findSubject(answers.examKey);
  const timing = answers.timing ?? 'noDate';
  const days = TIMINGS[timing].days;
  const hasExams = subjectExams(manifest.exams, subject.key).length > 0;
  const [progress, setProgress] = useState(0);
  const advanced = useRef(false);

  const advance = () => {
    if (advanced.current) return;
    advanced.current = true;
    next();
  };
  const advanceRef = useRef(advance);
  useEffect(() => {
    advanceRef.current = advance;
  });

  // Jeder Schritt läuft in eigenem Tempo (STAGES) und hält vor seinem Haken kurz inne; danach automatisch weiter.
  useEffect(() => {
    let step = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      step += 1;
      setProgress(step);
      if (step === 100) haptics.success();
      if (step < 100) timer = setTimeout(tick, delayBefore(step + 1));
      else timer = setTimeout(() => advanceRef.current(), 900);
    };
    timer = setTimeout(tick, delayBefore(1));
    return () => clearTimeout(timer);
  }, []);

  const planStep =
    days === null
      ? t('Wochenplan berechnet', 'Weekly plan calculated')
      : days < 14
        ? t(`Tagesplan für ${days} Tage berechnet`, `Daily plan for ${days} days calculated`)
        : t(`Tagesplan für ${Math.floor(days / 7)} Wochen berechnet`, `Daily plan for ${Math.floor(days / 7)} weeks calculated`);
  const steps = [
    t(`Klausurthemen für ${subject.title[lang]} geladen`, `Exam topics for ${subject.title[lang]} loaded`),
    t('Aufgaben passend zu deinem Stand gewählt', 'Exercises matched to your level'),
    planStep,
    hasExams ? t('Probeklausuren werden eingeplant', 'Scheduling practice exams') : t('Wiederholungen werden eingeplant', 'Scheduling reviews'),
  ];
  const finished = progress >= 100;
  const r = (RING - STROKE) / 2;
  const circumference = 2 * Math.PI * r;

  return (
    <OnboardingPage scrolls={false} footer={<PrimaryButton title={t('Plan ansehen', 'View plan')} enabled={finished} onPress={advance} />}>
      <Text style={[displayFont(32), styles.buildTitle]} accessibilityRole="header">
        {t('Wir bauen deinen Lernplan', 'Building your study plan')}
      </Text>
      <View style={styles.spacer} />
      <View
        style={styles.ring}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={t('Fortschritt', 'Progress')}
        accessibilityValue={{ min: 0, max: 100, now: progress }}>
        <Svg width={RING} height={RING} style={StyleSheet.absoluteFill}>
          <Circle cx={RING / 2} cy={RING / 2} r={r} stroke="rgba(255, 255, 255, 0.3)" strokeWidth={STROKE} fill="none" />
          <Circle
            cx={RING / 2}
            cy={RING / 2}
            r={r}
            stroke={OB.yellow}
            strokeWidth={STROKE}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={circumference * (1 - progress / 100)}
            transform={`rotate(-90 ${RING / 2} ${RING / 2})`}
          />
        </Svg>
        <View style={styles.percentRow}>
          {/* Von rechts gezählt, damit die Einerstelle beim Sprung von 9 auf 10 dieselbe bleibt. */}
          {String(progress)
            .split('')
            .map((digit, index, all) => (
              <BlurDigit key={all.length - index} digit={digit} />
            ))}
          <Text style={[displayFont(58), styles.percent]}>%</Text>
        </View>
      </View>
      <View style={styles.spacer} />
      <Card radius={24} depth={5} style={styles.steps}>
        {steps.map((text, index) => {
          const done = progress >= ((index + 1) / steps.length) * 100;
          const active = !done && progress >= (index / steps.length) * 100;
          return (
            <View key={index} style={styles.stepRow} accessible accessibilityLabel={text} accessibilityState={{ checked: done, busy: active }}>
              <View style={styles.stepIcon}>
                {done ? (
                  <View style={styles.stepDone}>
                    <Icon name={obIcon('checkmark')} size={14} color={OB.yellow} />
                  </View>
                ) : (
                  <>
                    <View style={styles.stepOpen} />
                    {active && <SpinningArc />}
                  </>
                )}
              </View>
              <Text style={[appFont(16, done ? 'bold' : 'semibold'), styles.flex, { color: done ? OB.navy : OB.muted }]}>{text}</Text>
            </View>
          );
        })}
      </Card>
      <View style={styles.smallSpacer} />
    </OnboardingPage>
  );
}

/** Drehender Bogen im aktiven Schritt (SpinningArc). */
function SpinningArc() {
  const angle = useSharedValue(0);
  useEffect(() => {
    angle.set(withRepeat(withTiming(360, { duration: 800, easing: Easing.linear, reduceMotion: ReduceMotion.System }), -1, false));
  }, [angle]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${angle.get()}deg` }] }));
  const r = 12.5;
  const c = 2 * Math.PI * r;
  return (
    <Animated.View style={[StyleSheet.absoluteFill, style]}>
      <Svg width={28} height={28}>
        <Circle cx={14} cy={14} r={r} stroke={OB.blue} strokeWidth={3} strokeLinecap="round" fill="none" strokeDasharray={`${c * 0.3} ${c}`} />
      </Svg>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// 12 · Dein Plan

export function PlanSummaryScreen() {
  const { lang, answers, next, t } = useOnboarding();
  const subject = findSubject(answers.examKey);
  const timing = answers.timing ?? 'noDate';
  const goal = GOALS[answers.goal ?? 'good'];
  const examCount = subject.key === OTHER_SUBJECT_KEY ? 0 : subjectExams(manifest.exams, subject.key).length;
  const topicCount = subjectTopics(manifest.courses, subject.key).length;
  const [daysText, daysCaption] = daysValue(timing, lang);
  const labels = phaseLabels(timing, lang);

  const first = answers.hurdles.includes('theory')
    ? t(`Erklärvideos zu ${subject.focus.de}, Schritt für Schritt`, `Explainer videos on ${subject.focus.en}, step by step`)
    : t(`Erklärungen und Videos zu ${subject.focus.de}`, `Explanations and videos on ${subject.focus.en}`);
  const third: [string, string] =
    examCount > 0
      ? [t('Probeklausuren', 'Practice exams'), t('Echte Klausuren unter Zeitdruck, mit Punkten', 'Real exams under time pressure, with scores')]
      : [t('Wiederholen & festigen', 'Review & consolidate'), t('Karteikarten und gemischte Aufgaben', 'Flashcards and mixed exercises')];
  const phases = [
    { title: `${labels[0]}: ${t('Grundlagen klären', 'Clear up the basics')}`, detail: first },
    { title: `${labels[1]}: ${t('Aufgaben üben', 'Practice exercises')}`, detail: t('Aufgaben nach Thema, mit Lösungsweg', 'Exercises by topic, with worked solutions') },
    { title: `${labels[2]}: ${third[0]}`, detail: third[1] },
  ];

  const tile = (value: string, caption: string, fill: string, ink: string) => (
    <Card fill={fill} radius={20} depth={fill === OB.navy ? 0 : 4} style={styles.stat}>
      <View accessible accessibilityLabel={`${value} ${caption}`} style={styles.statInner}>
        <Text style={[displayFont(25), styles.statValue, { color: ink }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>
          {value}
        </Text>
        <Text style={[appFont(12, 'bold'), { color: ink }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
          {caption}
        </Text>
      </View>
    </Card>
  );

  return (
    <OnboardingPage footer={<PrimaryButton title={t('Weiter', 'Continue')} onPress={next} />}>
      <Appear>
        <HighlightTitle line1={t('Dein Plan für', 'Your plan for')} line2={`${subject.title[lang]}.`} />
      </Appear>
      <Appear delay={0.05} style={styles.top14}>
        <Text style={[appFont(16, 'medium'), styles.lead]}>
          {goal.short[lang]} · {TIMINGS[timing].summary[lang]}
        </Text>
      </Appear>
      <Appear delay={0.12} style={[styles.stats, styles.top22]}>
        {tile(daysText, daysCaption, '#FFFFFF', OB.navy)}
        {tile(`${answers.dailyMinutes} Min`, t('pro Tag', 'per day'), OB.yellow, OB.navy)}
        {tile(
          String(examCount > 0 ? examCount : topicCount),
          examCount > 0 ? (examCount === 1 ? t('Probeklausur', 'Practice exam') : t('Probeklausuren', 'Practice exams')) : t('Themen', 'Topics'),
          OB.navy,
          '#FFFFFF',
        )}
      </Appear>
      <Appear delay={0.2} style={styles.top22}>
        <Card radius={26} depth={5} style={styles.phases}>
          {phases.map((phase, index) => {
            const isLast = index === phases.length - 1;
            return (
              <View key={index} style={[styles.phase, !isLast && styles.phaseGap]} accessible accessibilityLabel={`${phase.title}. ${phase.detail}`}>
                {!isLast && <View style={styles.phaseLine} />}
                <View style={styles.phaseNumber}>
                  <Text style={[appFont(14, 'bold'), { color: OB.yellow }]}>{index + 1}</Text>
                </View>
                <View style={[styles.flex, styles.phaseText]}>
                  <Text style={[appFont(17, 'bold'), { color: OB.navy }]}>{phase.title}</Text>
                  <Text style={[appFont(14.5, 'medium'), { color: OB.muted }]}>{phase.detail}</Text>
                </View>
              </View>
            );
          })}
        </Card>
      </Appear>
    </OnboardingPage>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  top14: { marginTop: 14 },
  top22: { marginTop: 22 },
  lead: { color: 'rgba(255, 255, 255, 0.92)' },
  spacer: { flex: 1, minHeight: 16 },
  smallSpacer: { flex: 1, minHeight: 12, maxHeight: 40 },
  buildTitle: { color: '#FFFFFF', letterSpacing: -1, textAlign: 'center' },
  ring: { width: RING, height: RING, alignSelf: 'center', alignItems: 'center', justifyContent: 'center' },
  percentRow: { flexDirection: 'row', alignItems: 'center' },
  ghost: { position: 'absolute', left: 0, top: 0 },
  percent: { color: '#FFFFFF', letterSpacing: -2, fontVariant: ['tabular-nums'] },
  steps: { padding: 18, gap: 16 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepIcon: { width: 28, height: 28 },
  stepDone: { width: 28, height: 28, borderRadius: 14, backgroundColor: OB.navy, alignItems: 'center', justifyContent: 'center' },
  stepOpen: { width: 28, height: 28, borderRadius: 14, borderWidth: 3, borderColor: OB.line },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, minHeight: 78, justifyContent: 'center', paddingHorizontal: 8 },
  statInner: { alignItems: 'center', gap: 2 },
  statValue: { letterSpacing: -0.8 },
  phases: { padding: 20 },
  phase: { flexDirection: 'row', alignItems: 'flex-start', gap: 14 },
  phaseGap: { paddingBottom: 20 },
  phaseLine: { position: 'absolute', left: 13.5, top: 34, bottom: 2, width: 3, backgroundColor: OB.line },
  phaseNumber: { width: 30, height: 30, borderRadius: 15, backgroundColor: OB.navy, alignItems: 'center', justifyContent: 'center' },
  phaseText: { gap: 4, paddingTop: 3 },
});
