/**
 * Probeklausur (Views/ExamDetailView.swift): Einführung mit Kennzahlen, Notenschlüssel, Hinweisen und
 * Aufgabenliste → Klausur mit Restzeit, Fortschrittsbalken, aufklappbaren Lösungen und Lösungsschritten,
 * „Als gelöst markieren“, Aufgabenübersicht und einklappendem Kopf.
 * Start und Lösungen sind frei (iOS: nur mit Kauf).
 * Die Restzeit rechnet mit Zeitstempeln und läuft deshalb auch im Hintergrund korrekt weiter.
 */
import { Stack, router, useLocalSearchParams, usePreventRemove } from 'expo-router';
import { memo, useCallback, useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInUp, SlideOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  ExamBackButton,
  ExamCircleButton,
  ExamGridPattern,
  ExamInfoTile,
  ExamSheetCard,
  GradingTable,
  NumberTile,
  PointsCapsule,
  examStyles,
} from '@/components/exam';
import { Icon, PressableScale } from '@/components/ui';
import { icons } from '@/content/icons';
import { loadExam } from '@/content/load';
import type { Exam, ExamExercise } from '@/content/types';
import { formatTime, parseSolutionStep } from '@/domain/exam';
import { useLang, useT } from '@/i18n';
import { MathView } from '@/math/MathView';
import { examDescriptionHtml, examStepBodyHtml } from '@/math/templates';
import { useExamColors } from '@/theme/examStyle';
import { appFont, displayFont, withAlpha } from '@/theme/tokens';
import { haptics } from '@/features/haptics';
import { MEME_REVIEW_CONFIG } from '@/config/memeReview';
import { examCountsAsActivity } from '@/domain/memeReview';
import { recordLearningActivity } from '@/features/memeReview';
import { reviewManager, useReviewActivity } from '@/features/review';

type Phase = 'intro' | 'running' | 'finished';

export default function ExamScreen() {
  const { examKey } = useLocalSearchParams<{ examKey: string }>();
  const c = useExamColors();
  const lang = useLang();
  const t = useT();
  const exam = useMemo(() => loadExam(lang, examKey), [lang, examKey]);
  const [phase, setPhase] = useState<Phase>('intro');
  const [endsAt, setEndsAt] = useState(0);
  const solvedCount = useRef(0);
  const onSolvedCount = useCallback((count: number) => {
    solvedCount.current = count;
  }, []);

  const solutionsViewed = useRef(0);
  const onSolutionsViewed = useCallback((count: number) => {
    solutionsViewed.current = count;
  }, []);

  // Beendet und ernsthaft bearbeitet, unabhängig vom Ergebnis (ExamDetailView.recordCompletion).
  const workedOn = useRef(new Set<number>());
  const onWorkedOn = useCallback((index: number) => {
    workedOn.current.add(index);
  }, []);
  useReviewActivity('exam', {
    active: phase === 'running',
    onEnd: () => {
      if (!exam || exam.exercises.length === 0) return;
      const { examMinimumTime, examShare } = reviewManager.config;
      const duration = exam.exam.duration * 60;
      const left = (endsAt - Date.now()) / 1000;
      const elapsed = duration - left;
      const share = workedOn.current.size / exam.exercises.length;
      if ((elapsed >= examMinimumTime && share >= examShare) || elapsed >= duration * examShare) reviewManager.record({ kind: 'exam', id: examKey });
      // Abgelaufene Zeit ist kein guter Moment.
      return left > 0;
    },
  });

  const confirmEnd = useCallback(() => {
    Alert.alert(t('exam.inProgress'), t('exam.confirmEnd'), [
      { text: t('exam.continue'), style: 'cancel' },
      // Klausur beenden; der Effekt unten schließt danach die Seite (dann ohne Sperre).
      { text: t('exam.finish'), style: 'destructive', onPress: () => setPhase('finished') },
    ]);
  }, [t]);

  // Während der Klausur fragt Zurück (Knopf, Geste, Android-Taste) nach (iOS: Alert „Klausur läuft“).
  usePreventRemove(phase === 'running', confirmEnd);

  // endExam(): Klausur schließen
  useEffect(() => {
    if (phase !== 'finished') return;
    const result = { solvedCount: solvedCount.current, solutionsViewed: solutionsViewed.current, timeUp: Date.now() >= endsAt };
    if (examCountsAsActivity(MEME_REVIEW_CONFIG, result)) recordLearningActivity();
    router.back();
  }, [phase, endsAt]);

  return (
    <View style={[styles.flex, { backgroundColor: c.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      {!exam ? (
        <View style={styles.center}>
          <Icon name={icons.warningOutline} size={44} color={c.orangeText} />
          <Text style={[appFont(20, 'semibold'), { color: c.ink }]}>{t('exam.notFound')}</Text>
          <PressableScale accessibilityRole="button" onPress={() => router.back()} style={[styles.smallButton, { backgroundColor: c.accent }]}>
            <Text style={[appFont(16, 'semibold'), styles.white]}>{t('exam.goBack')}</Text>
          </PressableScale>
        </View>
      ) : phase === 'intro' ? (
        <ExamIntro
          exam={exam}
          onStart={() => {
            haptics.medium();
            setEndsAt(Date.now() + exam.exam.duration * 60_000);
            setPhase('running');
          }}
        />
      ) : (
        <ExamPaper exam={exam} endsAt={endsAt} onRequestEnd={confirmEnd} onElapsed={() => setPhase('finished')} onSolvedCount={onSolvedCount} onSolutionsViewed={onSolutionsViewed} onWorkedOn={onWorkedOn} />
      )}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Einführung (vor dem Start)

function ExamIntro({ exam, onStart }: { exam: Exam; onStart: () => void }) {
  const c = useExamColors();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 60 }}>
      <View style={styles.column}>
        <View style={[examStyles.header, { paddingTop: insets.top + 10, backgroundColor: c.headerTint, borderColor: c.border }]}>
          <ExamGridPattern id="introGrid" />
          <View style={styles.headerButtons}>
            <ExamBackButton onPress={() => router.back()} />
          </View>
          <Text style={[appFont(12, 'semibold'), styles.kicker, { color: c.accentText }]}>{t('exam.practice')}</Text>
          <Text style={[displayFont(width >= 700 ? 44 : 36), styles.examTitle, { color: c.ink }]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.7}>
            {exam.exam.title}
          </Text>
          <Text style={[appFont(15), styles.subtitleBelow, { color: c.secondary }]}>{exam.exam.subtitle}</Text>
          <View style={[styles.tiles, styles.tilesIntro]}>
            <ExamInfoTile icon={icons.clockOutline} iconColor={c.accentText} label={t('exam.duration')} value={`${exam.exam.duration} min`} />
            <ExamInfoTile icon={icons.star} iconColor={c.orangeText} label={t('exam.points')} value={exam.exam.totalPoints} />
            <ExamInfoTile icon={icons.summary} iconColor={c.success} label={t('exam.questions')} value={exam.exercises.length} />
          </View>
        </View>

        <View style={styles.introBody}>
          <ExamSheetCard title={t('exam.gradingScale')}>
            <GradingTable totalPoints={exam.exam.totalPoints} />
          </ExamSheetCard>
          <ExamSheetCard title={t('exam.instructions')}>
            <Text style={[appFont(15), styles.instructions, { color: c.secondary }]}>{exam.exam.instructions}</Text>
          </ExamSheetCard>
          <ExamSheetCard title={t('exam.questions')}>
            <View style={styles.gap8}>
              {exam.exercises.map((exercise, index) => (
                <View key={exercise.id} style={styles.introRow}>
                  <NumberTile n={index + 1} size={34} fontSize={14} radius={10} />
                  <Text style={[appFont(15, 'semibold'), styles.flex, { color: c.ink }]} numberOfLines={1}>
                    {exercise.topic}
                  </Text>
                  <PointsCapsule points={exercise.points} size={12} />
                </View>
              ))}
            </View>
          </ExamSheetCard>
          <PressableScale
            accessibilityRole="button"
            onPress={onStart}
            style={[styles.primary, styles.startButton, { backgroundColor: c.accent, boxShadow: `0 6px 14px ${withAlpha(c.accent, 0.4)}` }]}>
            <Text style={[appFont(17, 'semibold'), styles.white]}>{t('exams.start')}</Text>
            <Icon name={icons.forward} size={16} color="#FFFFFF" />
          </PressableScale>
        </View>
      </View>
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// Restzeit

function useRemainingSeconds(endsAt: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return Math.max(0, Math.ceil((endsAt - now) / 1000));
}

/** Eigene kleine Komponente, damit das sekündliche Neuzeichnen nur die Uhr betrifft. */
function RemainingTime({ endsAt, style }: { endsAt: number; style?: object }) {
  return <Text style={style}>{formatTime(useRemainingSeconds(endsAt))}</Text>;
}

/** Beendet die Klausur, sobald die Zeit abgelaufen ist (zeichnet nichts). */
function Deadline({ endsAt, onElapsed }: { endsAt: number; onElapsed: () => void }) {
  const remaining = useRemainingSeconds(endsAt);
  useEffect(() => {
    if (remaining === 0) onElapsed();
  }, [remaining, onElapsed]);
  return null;
}

// ---------------------------------------------------------------------------
// Klausurbogen

const COLLAPSE_AT = 250;

function ExamPaper({
  exam,
  endsAt,
  onRequestEnd,
  onElapsed,
  onSolvedCount,
  onSolutionsViewed,
  onWorkedOn,
}: {
  exam: Exam;
  endsAt: number;
  onRequestEnd: () => void;
  onElapsed: () => void;
  onSolvedCount: (count: number) => void;
  /** Anzahl der Aufgaben, deren Lösungsschritte alle einmal aufgeklappt waren */
  onSolutionsViewed: (count: number) => void;
  /** Lösung angesehen oder Aufgabe als gelöst markiert */
  onWorkedOn: (index: number) => void;
}) {
  const c = useExamColors();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const count = exam.exercises.length;

  const [openSolutions, setOpenSolutions] = useState<ReadonlySet<number>>(new Set());
  const [expandedSteps, setExpandedSteps] = useState<ReadonlyMap<number, ReadonlySet<number>>>(new Map());
  const [solved, setSolved] = useState<ReadonlySet<number>>(new Set());
  useEffect(() => onSolvedCount(solved.size), [solved, onSolvedCount]);
  const [current, setCurrent] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [showOverview, setShowOverview] = useState(false);

  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const listY = useRef(0);
  const cardY = useRef<number[]>([]);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y;
    const nextCollapsed = y > COLLAPSE_AT;
    if (nextCollapsed !== collapsed) setCollapsed(nextCollapsed);
    // Aktuelle Aufgabe: die letzte Karte, deren Oberkante die oberen 40 % erreicht hat
    const threshold = y + height * 0.4;
    let next = 0;
    cardY.current.forEach((top, index) => {
      if (listY.current + top < threshold) next = Math.max(next, index);
    });
    if (next !== current) setCurrent(next);
  };

  const scrollTo = (index: number) => {
    const top = listY.current + (cardY.current[index] ?? 0);
    scrollRef.current?.scrollTo({ y: Math.max(0, top - insets.top - 70), animated: true });
  };

  // Einmal aufgeklappte Schritte je Aufgabe; Zuklappen nimmt nichts zurück.
  const openedSteps = useRef(new Map<number, Set<number>>());
  const markStepOpened = useCallback(
    (index: number, step: number) => {
      const steps = openedSteps.current.get(index) ?? new Set<number>();
      openedSteps.current.set(index, steps.add(step));
      onWorkedOn(index);
      onSolutionsViewed(exam.exercises.filter((e, i) => (openedSteps.current.get(i)?.size ?? 0) >= Math.max(1, e.solutionSteps.length)).length);
    },
    [exam, onSolutionsViewed, onWorkedOn],
  );

  const toggleSolution = useCallback((index: number) => {
    markStepOpened(index, 0);
    setOpenSolutions((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
    // Beim ersten Aufklappen ist Schritt 1 offen
    setExpandedSteps((prev) => (prev.has(index) ? prev : new Map(prev).set(index, new Set([0]))));
  }, [markStepOpened]);

  const toggleStep = useCallback((index: number, step: number) => {
    markStepOpened(index, step);
    setExpandedSteps((prev) => {
      const steps = new Set(prev.get(index) ?? []);
      if (steps.has(step)) steps.delete(step);
      else steps.add(step);
      return new Map(prev).set(index, steps);
    });
  }, [markStepOpened]);

  const toggleSolved = useCallback((index: number) => {
    onWorkedOn(index);
    setSolved((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }, [onWorkedOn]);

  const onCardLayout = useCallback((index: number, y: number) => {
    cardY.current[index] = y;
  }, []);

  return (
    <View style={styles.flex}>
      <Deadline endsAt={endsAt} onElapsed={onElapsed} />
      <ScrollView
        ref={scrollRef}
        onScroll={onScroll}
        scrollEventThrottle={32}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}>
        <View style={styles.column}>
          {/* Kopf */}
          <View style={[examStyles.header, { paddingTop: insets.top + 10, backgroundColor: c.headerTint, borderColor: c.border }]}>
            <ExamGridPattern id="paperGrid" />
            <View style={styles.headerButtons}>
              <ExamBackButton onPress={() => router.back()} />
              <ExamCircleButton icon={icons.chapters} label={t('exam.overview')} onPress={() => setShowOverview(true)} />
            </View>
            <Text style={[appFont(13, 'medium'), styles.subtitleAbove, { color: c.secondary }]}>{exam.exam.subtitle}</Text>
            <Text style={[displayFont(width >= 700 ? 44 : 36), styles.examTitle, { color: c.ink }]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.7}>
              {exam.exam.title}
            </Text>
            <View style={[styles.tiles, styles.tilesPaper]}>
              <ExamInfoTile
                icon={icons.clockOutline}
                iconColor={c.accentText}
                label={t('exam.timeLeft')}
                value={<RemainingTime endsAt={endsAt} />}
              />
              <ExamInfoTile
                icon={icons.star}
                iconColor={c.orangeText}
                label={t('exam.available')}
                value={`${exam.exam.totalPoints} ${t('exam.pts')}`}
              />
            </View>
            <View style={styles.progressRow}>
              <Text style={[appFont(13, 'medium'), { color: c.secondary }]}>{t('exam.progress', { n: current + 1, total: count })}</Text>
              <Text style={[appFont(13, 'medium'), { color: c.secondary }]}>{t('exam.solvedCount', { n: solved.size, total: count })}</Text>
            </View>
            <View style={styles.segments}>
              {exam.exercises.map((exercise, index) => (
                <View
                  key={exercise.id}
                  style={[
                    styles.segment,
                    {
                      backgroundColor: solved.has(index) ? c.success : index === current ? c.accent : withAlpha(c.tertiary, 0.3),
                    },
                  ]}
                />
              ))}
            </View>
          </View>

          {/* Aufgaben */}
          <View style={styles.cards} onLayout={(e) => (listY.current = e.nativeEvent.layout.y)}>
            {exam.exercises.map((exercise, index) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                index={index}
                isOpen={openSolutions.has(index)}
                expanded={expandedSteps.get(index)}
                isSolved={solved.has(index)}
                onToggleSolution={toggleSolution}
                onToggleStep={toggleStep}
                onToggleSolved={toggleSolved}
                onLayoutY={onCardLayout}
              />
            ))}
          </View>

          <View style={styles.finishWrap}>
            <PressableScale
              accessibilityRole="button"
              onPress={onRequestEnd}
              style={[styles.primary, { backgroundColor: c.accent, boxShadow: `0 6px 12px ${withAlpha(c.accent, 0.35)}` }]}>
              <Icon name={icons.flagCheckered} size={16} color="#FFFFFF" />
              <Text style={[appFont(17, 'semibold'), styles.white]}>{t('exam.finish')}</Text>
            </PressableScale>
          </View>
        </View>
      </ScrollView>

      {collapsed && (
        <Animated.View
          entering={SlideInUp.duration(200)}
          exiting={SlideOutUp.duration(200)}
          style={[styles.compactBar, { paddingTop: insets.top + 4, backgroundColor: withAlpha(c.background, 0.97), borderBottomColor: c.border }]}>
          <View style={[styles.column, styles.compactInner]}>
            <Pressable accessibilityRole="button" accessibilityLabel={t('exam.back')} onPress={() => router.back()} style={[styles.compactCircle, { backgroundColor: c.card }]}>
              <Icon name={icons.chevronLeft} size={15} color={c.accentText} />
            </Pressable>
            <View style={styles.flex}>
              <Text style={[appFont(15, 'bold'), { color: c.ink }]} numberOfLines={1}>
                {exam.exam.title}
              </Text>
              <Text style={[appFont(12, 'medium'), { color: c.secondary }]}>{t('exam.progress', { n: current + 1, total: count })}</Text>
            </View>
            <View style={[styles.compactClock, { backgroundColor: c.card }]}>
              <Icon name={icons.clockOutline} size={12} color={c.accentText} />
              <RemainingTime endsAt={endsAt} style={[appFont(15, 'bold'), styles.tabular, { color: c.ink }]} />
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel={t('exam.overview')} onPress={() => setShowOverview(true)} style={[styles.compactCircle, { backgroundColor: c.card }]}>
              <Icon name={icons.chapters} size={14} color={c.ink} />
            </Pressable>
          </View>
        </Animated.View>
      )}

      <OverviewSheet
        visible={showOverview}
        exam={exam}
        solved={solved}
        onClose={() => setShowOverview(false)}
        onSelect={(index) => {
          setShowOverview(false);
          setTimeout(() => scrollTo(index), 350);
        }}
        onFinish={() => {
          setShowOverview(false);
          setTimeout(onRequestEnd, 400);
        }}
      />
    </View>
  );
}

// ---------------------------------------------------------------------------
// Aufgabenkarte

interface CardProps {
  exercise: ExamExercise;
  index: number;
  isOpen: boolean;
  expanded: ReadonlySet<number> | undefined;
  isSolved: boolean;
  onToggleSolution: (index: number) => void;
  onToggleStep: (index: number, step: number) => void;
  onToggleSolved: (index: number) => void;
  onLayoutY: (index: number, y: number) => void;
}

const ExerciseCard = memo(function ExerciseCard({
  exercise,
  index,
  isOpen,
  expanded,
  isSolved,
  onToggleSolution,
  onToggleStep,
  onToggleSolved,
  onLayoutY,
}: CardProps) {
  const c = useExamColors();
  const lang = useLang();
  const t = useT();
  const steps = useMemo(() => exercise.solutionSteps.map((raw) => parseSolutionStep(raw, lang === 'en')), [exercise, lang]);
  const descriptionHtml = useMemo(() => examDescriptionHtml(exercise.description), [exercise.description]);

  return (
    <View
      onLayout={(e: LayoutChangeEvent) => onLayoutY(index, e.nativeEvent.layout.y)}
      style={[styles.card, { backgroundColor: c.card, borderColor: c.border, boxShadow: `0 6px 14px ${c.shadow}` }]}>
      {/* Kopf: Nummer, Thema, Punkte */}
      <View style={[styles.cardHead, { backgroundColor: c.cardHeader, borderBottomColor: c.border }]}>
        <NumberTile n={index + 1} />
        <View style={styles.flex}>
          <Text style={[appFont(11, 'semibold'), styles.caps, { color: c.secondary }]}>{t('exam.questionCaps', { n: index + 1 })}</Text>
          <Text style={[appFont(16, 'semibold'), { color: c.accentText }]} numberOfLines={1}>
            {exercise.topic}
          </Text>
        </View>
        <PointsCapsule points={exercise.points} />
      </View>

      {/* Aufgabe */}
      <View style={styles.cardBody}>
        <Text style={[appFont(20, 'bold'), { color: c.ink }]}>{exercise.title}</Text>
        <MathView html={descriptionHtml} estimatedHeight={estimateHeight(exercise.description) + 30} />
      </View>

      {/* Lösung */}
      <View style={[styles.solution, { backgroundColor: withAlpha(c.cardHeader, 0.6), borderTopColor: c.border }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: isOpen }}
          onPress={() => onToggleSolution(index)}
          style={styles.solutionHead}>
          <View style={[styles.bulb, { backgroundColor: c.orangeSoft }]}>
            <Icon name={icons.lightbulbOutline} size={16} color={c.orangeText} />
          </View>
          <View style={styles.flex}>
            <Text style={[appFont(17, 'bold'), { color: c.ink }]}>{t('exam.solution')}</Text>
            <Text style={[appFont(13), { color: c.secondary }]}>
              {t(isOpen ? 'exam.solutionHintOpen' : 'exam.solutionHintClosed', { n: steps.length })}
            </Text>
          </View>
          <Icon name={isOpen ? icons.chevronUp : icons.chevronDown} size={14} color={c.secondary} />
        </Pressable>
        {isOpen && (
          <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(150)} style={styles.steps}>
            {steps.map((step, stepIndex) => (
              <StepRow
                key={stepIndex}
                kicker={step.kicker}
                title={step.title}
                body={step.body}
                number={stepIndex + 1}
                isLast={stepIndex === steps.length - 1}
                isExpanded={expanded?.has(stepIndex) ?? false}
                onToggle={() => onToggleStep(index, stepIndex)}
              />
            ))}
          </Animated.View>
        )}
      </View>

      {/* Als gelöst markieren */}
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: isSolved }}
        onPress={() => {
          if (!isSolved) haptics.light();
          onToggleSolved(index);
        }}
        style={[styles.solved, { borderTopColor: c.border, backgroundColor: isSolved ? c.successSoft : 'transparent' }]}>
        <Icon name={isSolved ? icons.finish : icons.circle} size={18} color={isSolved ? c.success : c.secondary} />
        <Text style={[appFont(15, 'semibold'), { color: isSolved ? c.success : c.secondary }]}>
          {t(isSolved ? 'exam.solved' : 'exam.markSolved')}
        </Text>
      </Pressable>
    </View>
  );
});

function StepRow({
  kicker,
  title,
  body,
  number,
  isLast,
  isExpanded,
  onToggle,
}: {
  kicker: string;
  title: string;
  body: string;
  number: number;
  isLast: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const c = useExamColors();
  const html = useMemo(() => examStepBodyHtml(body), [body]);
  return (
    <View style={styles.stepRow}>
      <View style={styles.stepRail}>
        <View
          style={[
            styles.stepDot,
            isExpanded ? { backgroundColor: c.accent, borderColor: 'transparent' } : { backgroundColor: c.card, borderColor: c.border },
          ]}>
          <Text style={[appFont(13, 'bold'), { color: isExpanded ? '#FFFFFF' : c.secondary }]}>{number}</Text>
        </View>
        {!isLast && <View style={[styles.stepLine, { backgroundColor: c.border }]} />}
      </View>
      <View style={[styles.flex, !isLast && styles.stepGap]}>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: isExpanded }} onPress={onToggle} style={styles.stepHead}>
          <View style={styles.flex}>
            <Text style={[appFont(11, 'bold'), styles.stepKicker, { color: c.accentText }]}>{kicker}</Text>
            {!!title && <Text style={[appFont(16, 'bold'), { color: c.ink }]}>{title}</Text>}
          </View>
          <Icon name={isExpanded ? icons.chevronUp : icons.chevronDown} size={13} color={c.secondary} />
        </Pressable>
        {isExpanded && !!body && (
          <Animated.View entering={FadeIn.duration(180)} style={styles.stepBody}>
            <MathView html={html} estimatedHeight={estimateHeight(body) + 20} />
          </Animated.View>
        )}
      </View>
    </View>
  );
}

/** estimateContentHeight: grobe Höhe vor dem ersten Messwert, damit wenig springt. */
function estimateHeight(content: string): number {
  const lines = content.split('\n').length - 1;
  const math = Math.floor(content.split('$').length / 2);
  const h = 40 + Math.floor(content.length / 40) * 22 + lines * 24 + math * 6;
  return Math.max(40, Math.min(400, h));
}

// ---------------------------------------------------------------------------
// Aufgabenübersicht

function OverviewSheet({
  visible,
  exam,
  solved,
  onClose,
  onSelect,
  onFinish,
}: {
  visible: boolean;
  exam: Exam;
  solved: ReadonlySet<number>;
  onClose: () => void;
  onSelect: (index: number) => void;
  onFinish: () => void;
}) {
  const c = useExamColors();
  const t = useT();
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={[styles.flex, { backgroundColor: c.background }]}>
        <View style={styles.sheetHandleWrap}>
          <View style={[styles.sheetHandle, { backgroundColor: withAlpha(c.tertiary, 0.5) }]} />
        </View>
        <ScrollView contentContainerStyle={[styles.sheetContent, { paddingBottom: insets.bottom + 24 }]}>
          <View style={styles.sheetTitleRow}>
            <Text style={[displayFont(28), { color: c.ink }]} accessibilityRole="header">
              {t('exam.overview')}
            </Text>
            <ExamCircleButton icon={icons.close} label={t('settings.close')} onPress={onClose} />
          </View>
          <View style={styles.gap10}>
            {exam.exercises.map((exercise, index) => (
              <PressableScale
                key={exercise.id}
                accessibilityRole="button"
                onPress={() => onSelect(index)}
                style={[styles.overviewRow, { backgroundColor: c.card, borderColor: c.border }]}>
                <NumberTile n={index + 1} size={38} fontSize={15} radius={10} />
                <View style={styles.flex}>
                  <Text style={[appFont(15, 'semibold'), { color: c.ink }]}>{exercise.topic}</Text>
                  <Text style={[appFont(13), { color: c.secondary }]} numberOfLines={1}>
                    {exercise.title}
                  </Text>
                </View>
                {solved.has(index) && <Icon name={icons.finish} size={18} color={c.success} />}
                <Text style={[appFont(12, 'bold'), { color: c.orangeText }]}>
                  {exercise.points} {t('exam.pts')}
                </Text>
              </PressableScale>
            ))}
          </View>
          <ExamSheetCard title={t('exam.instructions')}>
            <Text style={[appFont(15), styles.instructions, { color: c.secondary }]}>{exam.exam.instructions}</Text>
          </ExamSheetCard>
          <ExamSheetCard title={t('exam.gradingScale')}>
            <GradingTable totalPoints={exam.exam.totalPoints} />
          </ExamSheetCard>
          <PressableScale accessibilityRole="button" onPress={onFinish} style={[styles.sheetFinish, { backgroundColor: withAlpha(c.danger, 0.1) }]}>
            <Text style={[appFont(16, 'semibold'), { color: c.danger }]}>{t('exam.finish')}</Text>
          </PressableScale>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  tabular: { fontVariant: ['tabular-nums'] },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  smallButton: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12 },
  column: { width: '100%', maxWidth: 760, alignSelf: 'center' },
  headerButtons: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kicker: { letterSpacing: 1.4, marginTop: 22 },
  subtitleAbove: { marginTop: 22 },
  examTitle: { marginTop: 2 },
  subtitleBelow: { marginTop: 4 },
  tiles: { flexDirection: 'row' },
  tilesIntro: { gap: 10, marginTop: 18 },
  tilesPaper: { gap: 12, marginTop: 16 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  segments: { flexDirection: 'row', gap: 6, marginTop: 9 },
  segment: { flex: 1, height: 4, borderRadius: 2 },
  introBody: { paddingHorizontal: 16, paddingTop: 22, gap: 18 },
  instructions: { lineHeight: 22 },
  gap8: { gap: 8 },
  gap10: { gap: 10 },
  introRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  primary: { height: 54, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  startButton: { height: 56, marginTop: 6 },
  cards: { paddingHorizontal: 16, paddingTop: 24, gap: 22 },
  card: { borderRadius: 24, borderWidth: 1, overflow: 'hidden' },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderBottomWidth: 1 },
  caps: { letterSpacing: 1 },
  cardBody: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 12, gap: 6 },
  solution: { borderTopWidth: 1 },
  solutionHead: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  bulb: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  steps: { paddingHorizontal: 16, paddingBottom: 18 },
  stepRow: { flexDirection: 'row', gap: 12 },
  stepRail: { width: 28, alignItems: 'center', gap: 4 },
  stepDot: { width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  stepLine: { width: 2, flex: 1 },
  stepGap: { paddingBottom: 16 },
  stepHead: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 28 },
  stepKicker: { letterSpacing: 0.8 },
  stepBody: { marginTop: 8 },
  solved: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 50, borderTopWidth: 1 },
  finishWrap: { paddingHorizontal: 16, paddingTop: 28 },
  compactBar: { position: 'absolute', top: 0, left: 0, right: 0, paddingBottom: 10, borderBottomWidth: 1 },
  compactInner: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16 },
  compactCircle: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  compactClock: { flexDirection: 'row', alignItems: 'center', gap: 5, height: 34, paddingHorizontal: 12, borderRadius: 17 },
  sheetHandleWrap: { alignItems: 'center', paddingTop: 8 },
  sheetHandle: { width: 36, height: 5, borderRadius: 3 },
  sheetContent: { paddingHorizontal: 20, gap: 24 },
  sheetTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 20 },
  overviewRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 16, borderWidth: 1 },
  sheetFinish: { height: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
