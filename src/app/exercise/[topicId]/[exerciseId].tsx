/**
 * Eine Aufgabe mit Lösung, die Schritt für Schritt aufgedeckt wird (Views/ExerciseDetailView.swift).
 * Alle Schritte sind frei. Mit `archive=1` aus den Übungen vor UniMathe 2.0.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  HomeActionButton,
  HomeCard,
  HomeColumn,
  HomeHeader,
  HomePageBackground,
  HomePill,
  SegmentedProgressBar,
  StatusBarFade,
} from '@/components/home';
import { loadArchiveExercises, loadExercises } from '@/content/load';
import { DifficultyBadge, ExamTypicalBadge, SolutionVideoBadge } from '@/features/exercises/Badges';
import { ExerciseText } from '@/features/exercises/ExerciseText';
import { exerciseStepsHtml } from '@/features/exercises/html';
import { useExerciseHtmlColors } from '@/features/exercises/useExerciseHtmlColors';
import { LessonVideoCard } from '@/features/lesson/LessonVideoCard';
import { recordLearningActivity } from '@/features/memeReview';
import { reviewManager, useReviewActivity } from '@/features/review';
import { useLang, useT } from '@/i18n';
import { MathView } from '@/math/MathView';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont } from '@/theme/tokens';

export default function ExerciseScreen() {
  const { topicId, exerciseId, archive } = useLocalSearchParams<{ topicId: string; exerciseId: string; archive?: string }>();
  const c = useHomeColors();
  const htmlColors = useExerciseHtmlColors();
  const lang = useLang();
  const t = useT();
  const insets = useSafeAreaInsets();
  const exercise = useMemo(
    () =>
      (archive === '1' ? loadArchiveExercises : loadExercises)(lang, topicId)?.exercises.find((e) => String(e.id) === exerciseId),
    [archive, lang, topicId, exerciseId],
  );
  /** Anzahl der aufgedeckten Lösungsschritte. */
  const [shown, setShown] = useState(0);
  // Die zweite WebView lädt erst nach der Aufgabe, aber schon vor dem ersten Schritt: Der erscheint dann sofort.
  const [taskReady, setTaskReady] = useState(false);
  const stepsHtml = useMemo(
    () => (exercise ? exerciseStepsHtml(exercise.solutionSteps, lang, shown, htmlColors) : ''),
    [exercise, lang, shown, htmlColors],
  );

  const total = exercise?.solutionSteps.length ?? 0;
  // Beim Verlassen: Mit vollständig aufgedeckter Lösung gilt die Aufgabe als bearbeitet, egal ob selbst gelöst.
  const startTime = useRef<number | null>(null);
  useReviewActivity('exercise', {
    onEnd: () => {
      const spent = reviewManager.activeTime() - (startTime.current ?? Infinity);
      if (total > 0 && shown === total && spent >= reviewManager.config.exerciseTime)
        reviewManager.record({ kind: 'exercise', id: `${archive === '1' ? 'archive/' : ''}${topicId}/${exerciseId}` });
    },
  });
  useEffect(() => {
    startTime.current ??= reviewManager.activeTime();
  }, []);
  const showNext = () => {
    const next = Math.min(total, shown + 1);
    setShown(next);
    // Lösung bis zum letzten Schritt durchgearbeitet
    if (next === total) recordLearningActivity();
  };

  return (
    <View style={styles.flex}>
      <HomePageBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 48 }}>
        <HomeHeader top={12} bottom={24}>
          <View style={styles.headTop}>
            <HomePill title={t('exercise.back')} onPress={() => router.back()} />
            {exercise && <DifficultyBadge difficulty={exercise.difficulty} />}
          </View>
          {exercise && (
            <>
              <Text style={[appFont(14, 'semibold'), styles.eyebrow, { color: c.secondary }]}>
                {t('exercise.eyebrow', { n: exercise.points })}
              </Text>
              <View style={styles.title}>
                <ExerciseText text={exercise.title} size={26} bold header />
              </View>
              {(exercise.examTypical || exercise.video) && (
                <View style={styles.badges}>
                  {exercise.examTypical && <ExamTypicalBadge />}
                  {exercise.video && <SolutionVideoBadge />}
                </View>
              )}
            </>
          )}
        </HomeHeader>

        {exercise ? (
          <HomeColumn style={styles.body}>
            <HomeCard style={styles.card}>
              <ExerciseText text={exercise.description} size={17} onRendered={() => setTaskReady(true)} />
            </HomeCard>

            {/* Zusätzlich zum Lösungsweg: dieselbe Aufgabe im Video gelöst und erklärt */}
            {exercise.video && (
              <HomeCard style={[styles.card, styles.videoCard]}>
                <View style={styles.videoHead}>
                  <Text style={[appFont(18, 'bold'), { color: c.ink }]} accessibilityRole="header">
                    {t('exercise.videoTitle')}
                  </Text>
                  <Text style={[appFont(15), { color: c.secondary }]}>{t('exercise.videoText')}</Text>
                </View>
                <LessonVideoCard video={exercise.video} isIntro={false} />
              </HomeCard>
            )}

            {shown > 0 && (
              <View style={styles.solutionHead}>
                <View style={styles.solutionRow}>
                  <Text style={[appFont(24, 'bold'), { color: c.ink }]} accessibilityRole="header">
                    {t('exercise.solution')}
                  </Text>
                  <Text style={[appFont(13, 'semibold'), { color: c.secondary }]} accessibilityLiveRegion="polite">
                    {t('exercise.progress', { n: shown, total })}
                  </Text>
                </View>
                <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                  <SegmentedProgressBar completed={shown} total={total} />
                </View>
              </View>
            )}
            {(taskReady || shown > 0) && (
              <View style={shown > 0 ? styles.steps : styles.stepsHidden}>
                <MathView html={stepsHtml} estimatedHeight={0} />
              </View>
            )}

            {shown < total && (
              <View style={styles.button}>
                <HomeActionButton
                  title={t(shown === 0 ? 'exercise.showSolution' : 'exercise.nextStep')}
                  showsArrow={shown > 0}
                  onPress={showNext}
                />
              </View>
            )}
          </HomeColumn>
        ) : (
          <Text style={[appFont(17, 'bold'), styles.error, { color: c.ink }]}>{t('exercises.loadError')}</Text>
        )}
      </ScrollView>
      <StatusBarFade />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  headTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  eyebrow: { marginTop: 22 },
  title: { marginTop: 4 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  body: { paddingTop: 24 },
  card: { padding: 18 },
  videoCard: { marginTop: 14, gap: 14 },
  videoHead: { gap: 4 },
  solutionHead: { gap: 10, paddingHorizontal: 4, marginTop: 30 },
  solutionRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 },
  /** Bis an den Rand, damit die WebView die Kartenschatten nicht abschneidet; das HTML rückt um 16 ein. */
  steps: { marginTop: 14, marginHorizontal: -16 },
  stepsHidden: { marginHorizontal: -16 },
  button: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  error: { textAlign: 'center', padding: 40 },
});
