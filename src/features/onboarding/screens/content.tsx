/**
 * Inhalte des Onboardings (Views/OnboardingScreens.swift):
 * 3 · „Mathematik I? Haben wir.“ · 7 · So lösen wir deine Hürden · 10 · Alles in einer App
 */
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
  type EntryExitAnimationFunction,
} from 'react-native-reanimated';

import { TopicSymbol } from '@/components/home';
import { Icon } from '@/components/ui';
import { manifest } from '@/content/load';
import { appFont } from '@/theme/tokens';
import { haptics } from '@/features/haptics';

import { Appear, Card, HighlightTitle, IconTile, Lead, NavyNote, OB, OnboardingPage, PrimaryButton, obIcon, useOnboarding } from '../kit';
import { BRIDGE_COURSE_KEY, HURDLES, OTHER_SUBJECT_KEY, allTopics, findSubject, subjectExams, subjectTopics, type Hurdle, type OnboardingTopic } from '../profile';

const easeOut = Easing.out(Easing.cubic);

/** Ruhiges Hereingleiten von unten, ohne Nachfedern. */
const cardEntering =
  (index: number): EntryExitAnimationFunction =>
  () => {
    'worklet';
    const delay = 120 + index * 110;
    const timing = { easing: easeOut, reduceMotion: ReduceMotion.System };
    return {
      initialValues: { opacity: 0, transform: [{ translateY: 22 }] },
      animations: {
        opacity: withDelay(delay, withTiming(1, { ...timing, duration: 320 })),
        transform: [{ translateY: withDelay(delay, withTiming(0, { ...timing, duration: 460 })) }],
      },
    };
  };

/** Häkchen „In der App“: kurzes, sanftes Aufploppen mit einem kleinen Überschwinger statt Federn. */
const badgeEntering: EntryExitAnimationFunction = () => {
  'worklet';
  const pop = { easing: Easing.out(Easing.back(1.4)), reduceMotion: ReduceMotion.System };
  return {
    initialValues: { opacity: 0, transform: [{ scale: 0.82 }] },
    animations: {
      opacity: withDelay(550, withTiming(1, { duration: 200, easing: easeOut, reduceMotion: ReduceMotion.System })),
      transform: [{ scale: withDelay(550, withTiming(1, { ...pop, duration: 340 })) }],
    },
  };
};

/** Karte gleitet gefächert und leicht gedreht herein (FannedCard). */
function Fanned({ index, children }: { index: number; children: ReactNode }) {
  const rotation = [-1.8, 1.4, -0.9][index % 3];
  const x = [0, 10, -6][index % 3];
  return (
    <Animated.View entering={cardEntering(index)}>
      <View style={{ transform: [{ translateX: x }, { rotate: `${rotation}deg` }] }}>{children}</View>
    </Animated.View>
  );
}

/** Themensymbol in einer abgerundeten Kachel. */
function TopicTile({ topic, size, active }: { topic: OnboardingTopic; size: number; active: boolean }) {
  const { lang } = useOnboarding();
  return (
    <View style={[styles.topicTile, { width: size, height: size, backgroundColor: active ? OB.navy : OB.softBlue }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <TopicSymbol topicId={topic.id} icon={topic.icon} lang={lang} size={size} color={active ? OB.yellow : OB.blue} />
    </View>
  );
}

// ---------------------------------------------------------------------------
// 3 · Vorschau

export function ExamPreviewScreen() {
  const { lang, answers, next, t } = useOnboarding();
  const subject = findSubject(answers.examKey);
  const isOther = subject.key === OTHER_SUBJECT_KEY;
  const allExams = subjectExams(manifest.exams, subject.key);
  const exams = allExams.slice(0, 3);
  const topics = subjectTopics(manifest.courses, subject.key);
  const title = subject.title[lang];

  const subtitle =
    allExams.length > 0
      ? allExams.length === 1
        ? t(`Wir haben eine echte ${title}-Probeklausur für dich vorbereitet – plus alle Themen dazu.`, `We prepared a real ${title} practice exam for you – plus all the topics.`)
        : t(`Wir haben ${allExams.length} echte ${title}-Probeklausuren für dich vorbereitet.`, `We prepared ${allExams.length} real ${title} practice exams for you.`)
      : subject.key === BRIDGE_COURSE_KEY
        ? t(`Der komplette Brückenkurs mit ${topics.length} Themen – Schritt für Schritt erklärt.`, `The complete bridge course with ${topics.length} topics – explained step by step.`)
        : t(`${topics.length} Themen von den Grundlagen bis zur Numerik – such dir aus, was du brauchst.`, `${topics.length} topics from fundamentals to numerics – pick what you need.`);
  const tip =
    allExams.length > 0
      ? t('Die meisten starten mit einer echten Klausur, um ihren Stand zu checken.', 'Most learners start with a real exam to check where they stand.')
      : t('Jedes Thema hat Erklärungen, Beispiele und Aufgaben mit Lösungsweg.', 'Every topic comes with explanations, examples and worked exercises.');

  return (
    <OnboardingPage footer={<PrimaryButton title={t('Weiter', 'Continue')} onPress={next} />}>
      <HighlightTitle
        line1={isOther ? t('Anderes Fach?', 'Other subject?') : `${title}?`}
        line2={isOther ? t('Kein Problem. 👌', 'No problem. 👌') : t('Haben wir. 👌', 'We got you. 👌')}
      />
      <Lead style={styles.top14}>{subtitle}</Lead>

      <View style={[styles.gap14, styles.top26]}>
        {exams.length === 0
          ? topics.slice(0, 3).map((topic, index) => (
              <Fanned key={topic.id} index={index}>
                <Card fill={index === 0 ? OB.yellow : '#FFFFFF'} style={styles.previewCard}>
                  <TopicTile topic={topic} size={46} active={index === 0} />
                  <View style={styles.flex}>
                    <Text style={[appFont(17, 'bold'), { color: OB.navy }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
                      {topic.title[lang]}
                    </Text>
                    <Text style={[appFont(14, 'medium'), { color: OB.muted }]}>{t('Lerneinheit · Schritt für Schritt', 'Lesson · step by step')}</Text>
                  </View>
                </Card>
              </Fanned>
            ))
          : exams.map((exam, index) => (
              <Fanned key={exam.key} index={index}>
                <Card fill={index === 0 ? OB.yellow : '#FFFFFF'} style={styles.previewCard}>
                  <IconTile icon="doc.text" selected={index === 0} size={46} />
                  <View style={styles.flex}>
                    <Text style={[appFont(16, 'bold'), { color: OB.navy }]} numberOfLines={2}>
                      {exam.subtitle[lang]}
                    </Text>
                    <Text style={[appFont(14, 'medium'), { color: OB.muted }]} numberOfLines={1}>
                      {t(`${exam.durationMinutes} Min · ${exam.questions} Aufgaben`, `${exam.durationMinutes} min · ${exam.questions} tasks`)}
                    </Text>
                  </View>
                </Card>
              </Fanned>
            ))}
      </View>

      <Appear delay={0.45} style={styles.top28}>
        <NavyNote icon="lightbulb" size={38}>
          <Text style={[appFont(15, 'semibold'), styles.white]}>{tip}</Text>
        </NavyNote>
      </Appear>
    </OnboardingPage>
  );
}

// ---------------------------------------------------------------------------
// 7 · So lösen wir deine Hürden

export function HurdleSolutionsScreen() {
  const { lang, answers, next, t } = useOnboarding();
  const [struck, setStruck] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setStruck(true), 600);
    return () => clearTimeout(timer);
  }, []);

  const hurdles: Hurdle[] = answers.hurdles.length > 0 ? answers.hurdles : ['theory', 'exercises'];
  const subject = findSubject(answers.examKey);
  const title = subject.title[lang];
  const exams = subject.key === OTHER_SUBJECT_KEY ? 0 : subjectExams(manifest.exams, subject.key).length;
  const topics = subjectTopics(manifest.courses, subject.key).length;
  const extra =
    exams === 0
      ? subject.key === BRIDGE_COURSE_KEY
        ? t(`Dein Tagesplan und ${topics} Brückenkurs-Themen mit Aufgaben`, `Your daily plan and ${topics} bridge course topics with exercises`)
        : t(`Dein Tagesplan und ${topics} Themen mit Aufgaben`, `Your daily plan and ${topics} topics with exercises`)
      : exams === 1
        ? t(`Dein Tagesplan und eine Übungsklausur zu ${title} mit Punkten`, `Your daily plan and a ${title} practice exam with scores`)
        : t(`Dein Tagesplan und ${exams} Übungsklausuren zu ${title} mit Punkten`, `Your daily plan and ${exams} ${title} practice exams with scores`);

  return (
    <OnboardingPage footer={<PrimaryButton title={t('Gleich ausprobieren', 'Try it now')} onPress={next} />}>
      <HighlightTitle line1={t('So lösen wir', "Here's how we solve")} line2={t('deine Hürden.', 'your hurdles.')} />
      <View style={[styles.gap16, styles.top24]}>
        {hurdles.map((hurdle, index) => (
          <Appear key={hurdle} delay={0.1 + index * 0.1}>
            <Card radius={22} style={styles.solution}>
              <View
                style={[styles.struckRow, { opacity: struck ? 0.8 : 1 }]}
                accessible
                accessibilityLabel={`${HURDLES[hurdle].title[lang]}: ${HURDLES[hurdle].solution[lang]}`}>
                <Icon name={obIcon('xmark.circle')} size={15} color={OB.muted} />
                <Text
                  style={[appFont(14, 'bold'), styles.flex, { color: OB.muted, textDecorationLine: struck ? 'line-through' : 'none' }]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.8}>
                  {HURDLES[hurdle].title[lang]}
                </Text>
              </View>
              <View style={styles.solutionRow} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                <IconTile icon={HURDLES[hurdle].solutionIcon} selected size={48} />
                <Text style={[appFont(18, 'bold'), styles.flex, { color: OB.navy }]}>{HURDLES[hurdle].solution[lang]}</Text>
              </View>
            </Card>
          </Appear>
        ))}
        <Appear delay={0.1 + hurdles.length * 0.1}>
          <View style={styles.extra}>
            <NavyNote icon="target" size={48}>
              <Text style={[appFont(12, 'bold'), styles.extraKicker]}>{t('DAZU', 'PLUS')}</Text>
              <Text style={[appFont(17, 'bold'), styles.white]}>{extra}</Text>
            </NavyNote>
          </View>
        </Appear>
      </View>
    </OnboardingPage>
  );
}

// ---------------------------------------------------------------------------
// 10 · Alles in einer App

const ROWS = 3;
const CHIP_W = 196;
const CHIP_H = 64;
const CHIP_GAP = 12;
const ROW_GAP = 14;
const ROW_H = CHIP_H + 4;

/**
 * Wie viele Laufreihen (höchstens ROWS) in die Fläche unter der Karte passen und wie weit sie
 * nach unten rücken: 16–32 pt Abstand zur Karte, darunter mindestens 12 pt Luft zum Knopf.
 */
function marqueeLayout(space: number): { rows: number; gap: number } {
  const fit = Math.floor((space - 16 - 12 + ROW_GAP) / (ROW_H + ROW_GAP));
  const rows = Math.max(1, Math.min(ROWS, fit));
  const height = rows * ROW_H + (rows - 1) * ROW_GAP;
  const gap = Math.round(Math.min(32, Math.max(16, (space - height - 12) * 0.3)));
  return { rows, gap };
}
const SPEED = 24; // Punkte pro Sekunde

export function TopicShowcaseScreen() {
  const { lang, answers, next, t } = useOnboarding();
  const subject = findSubject(answers.examKey);
  const isOther = subject.key === OTHER_SUBJECT_KEY;
  const topics = useMemo(() => allTopics(manifest.courses), []);
  const subjectTopicCount = subjectTopics(manifest.courses, subject.key).length;
  const examCount = isOther ? 0 : subjectExams(manifest.exams, subject.key).length;

  // Das Häkchen „In der App“ springt nach 0,55 s herein – mit Erfolgs-Feedback.
  useEffect(() => {
    const timer = setTimeout(haptics.success, 550);
    return () => clearTimeout(timer);
  }, []);

  const rows = useMemo(() => {
    if (topics.length === 0) return [];
    const perRow = Math.max(4, Math.ceil(topics.length / ROWS));
    return Array.from({ length: ROWS }, (_, row) => Array.from({ length: perRow }, (_, i) => topics[(row * perRow + i) % topics.length]));
  }, [topics]);

  const [space, setSpace] = useState<number | null>(null);
  const marquee = space === null ? null : marqueeLayout(space);

  const topicsText = t(`${subjectTopicCount} Themen`, `${subjectTopicCount} topics`);
  const detail =
    examCount === 0
      ? t(`${topicsText} mit Erklärungen und Aufgaben`, `${topicsText} with explanations and exercises`)
      : examCount === 1
        ? t(`1 echte Probeklausur · ${topicsText}`, `1 real practice exam · ${topicsText}`)
        : t(`${examCount} echte Probeklausuren · ${topicsText}`, `${examCount} real practice exams · ${topicsText}`);

  return (
    <OnboardingPage scrolls={false} footer={<PrimaryButton title={t('Weiter', 'Continue')} onPress={next} />}>
      <HighlightTitle line1={t('Alles in', 'Everything in')} line2={t('einer App.', 'one app.')} />
      <Lead style={styles.top14}>
        {t(
          `${topics.length} Themen von den Grundlagen bis zur Numerik – mit Erklärungen, Aufgaben und Probeklausuren.`,
          `${topics.length} topics from fundamentals to numerics – with explanations, exercises and practice exams.`,
        )}
      </Lead>

      <Appear delay={0.1} style={styles.top24}>
        <Card fill={OB.yellow} radius={22} depth={5} style={styles.examCard}>
          <View style={styles.examHead}>
            <Text style={[appFont(12, 'bold'), styles.examKicker]}>{isOther ? t('DEIN FACH', 'YOUR SUBJECT') : t('DEINE KLAUSUR', 'YOUR EXAM')}</Text>
            <Animated.View entering={badgeEntering} style={styles.inApp}>
              <Icon name={obIcon('checkmark')} size={12} color="#FFFFFF" />
              <Text style={[appFont(13, 'bold'), styles.white]}>{t('In der App', 'In the app')}</Text>
            </Animated.View>
          </View>
          <View style={styles.examRow}>
            <IconTile icon={subject.icon} selected size={50} />
            <View style={styles.flex}>
              <Text style={[appFont(21, 'bold'), { color: OB.navy }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
                {isOther ? t('Mathe-Grundlagen', 'Math fundamentals') : subject.title[lang]}
              </Text>
              <Text style={[appFont(14, 'medium'), { color: OB.muted }]}>{detail}</Text>
            </View>
          </View>
        </Card>
      </Appear>

      {/* Restfläche unter der Karte: so viele Laufreihen wie hineinpassen (auch auf kleinen Displays),
          mit kurzem Abstand zur Karte; übriger Platz bleibt unten. */}
      <View style={styles.flex} onLayout={(e) => setSpace(e.nativeEvent.layout.height)}>
        {marquee && (
          <Appear delay={0.25} style={{ marginTop: marquee.gap }}>
            <View
              style={styles.marquee}
              accessible
              accessibilityLabel={topics
                .slice(0, 8)
                .map((topic) => topic.title[lang])
                .join(', ')}>
              {rows.slice(0, marquee.rows).map((row, index) => (
                <MarqueeRow key={index} topics={row} movesLeft={index % 2 === 0} phase={index * 3 * SPEED} />
              ))}
            </View>
          </Appear>
        )}
      </View>
    </OnboardingPage>
  );
}

/** Endlos laufende Reihe von Themenkarten (TopicMarqueeRow). */
function MarqueeRow({ topics, movesLeft, phase }: { topics: OnboardingTopic[]; movesLeft: boolean; phase: number }) {
  const { lang } = useOnboarding();
  const cycle = topics.length * (CHIP_W + CHIP_GAP);
  const travel = useSharedValue(phase % cycle);
  useEffect(() => {
    const start = phase % cycle;
    travel.set(start);
    // Erst bis zum Ende des Zyklus, dann endlos von 0 bis cycle.
    travel.set(
      withTiming(cycle, { duration: ((cycle - start) / SPEED) * 1000, easing: Easing.linear, reduceMotion: ReduceMotion.System }, (finished) => {
        if (!finished) return;
        travel.set(0);
        travel.set(withRepeat(withTiming(cycle, { duration: (cycle / SPEED) * 1000, easing: Easing.linear, reduceMotion: ReduceMotion.System }), -1, false));
      }),
    );
  }, [cycle, phase, travel]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: movesLeft ? -travel.get() : travel.get() - cycle } ] }));

  return (
    <View style={styles.marqueeRow} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      <Animated.View style={[styles.marqueeTrack, style]}>
        {[0, 1, 2].flatMap((copy) =>
          topics.map((topic, i) => (
            <Card key={`${copy}-${i}`} radius={18} depth={4} style={styles.marqueeChip}>
              <TopicTile topic={topic} size={42} active={false} />
              <Text style={[appFont(15, 'bold'), styles.flex, { color: OB.navy }]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.85}>
                {topic.title[lang]}
              </Text>
            </Card>
          )),
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  top14: { marginTop: 14 },
  top24: { marginTop: 24 },
  top26: { marginTop: 26 },
  top28: { marginTop: 28 },
  gap14: { gap: 14 },
  gap16: { gap: 16 },
  previewCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 },
  topicTile: { borderRadius: 12, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  solution: { padding: 16, gap: 12 },
  struckRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  solutionRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  extra: { borderRadius: 22, overflow: 'hidden' },
  extraKicker: { color: OB.yellow, letterSpacing: 0.8 },
  examCard: { padding: 16, gap: 12 },
  examHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  examKicker: { color: 'rgba(14, 24, 56, 0.65)', letterSpacing: 1.3 },
  inApp: { flexDirection: 'row', alignItems: 'center', gap: 5, height: 28, paddingHorizontal: 10, borderRadius: 14, backgroundColor: OB.navy },
  examRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  marquee: { gap: ROW_GAP, marginHorizontal: -20 },
  marqueeRow: { height: CHIP_H + 4, overflow: 'hidden' },
  marqueeTrack: { flexDirection: 'row', gap: CHIP_GAP, position: 'absolute', left: 0, top: 0 },
  marqueeChip: { width: CHIP_W, height: CHIP_H, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 11 },
});
