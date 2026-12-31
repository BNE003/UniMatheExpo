/**
 * Schritt-für-Schritt-Lektion (InteractiveLearningView, ContentView.swift:1560).
 * Alle Schritte sind frei zugänglich (iOS: Paywall ab Schritt 9 – entfällt auf Android).
 * Die System-Zurück-Taste schließt die Lektion; einen Schritt zurück geht es über den Zurück-Knopf.
 * Der aktuelle Schritt wird gespeichert: Beim nächsten Öffnen geht es dort weiter, nach „Fertig“ von vorn.
 * Mit `archive=1` öffnet sich die frühere Fassung aus dem Lektionsarchiv, mit eigenem Lernstand.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { findDeckTopic, loadArchiveLesson, loadLesson } from '@/content/load';
import { catalogTile, lessonStepIds, plainText } from '@/domain/catalog';
import { lessonChapters } from '@/domain/lesson';
import { ChapterSheet, LessonFooter, ProgressHeader, ResumeHint } from '@/features/lesson/LessonChrome';
import { StepContent } from '@/features/lesson/StepContent';
import { useLang, useT } from '@/i18n';
import {
  finishArchiveLesson,
  finishLesson,
  recordArchiveStep,
  recordLessonStep,
  resumeArchiveStep,
  resumeLessonStep,
  useKnownChapters,
} from '@/storage/lessonProgress';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont } from '@/theme/tokens';
import { recordLearningActivity } from '@/features/memeReview';
import { useLessonReview } from '@/features/review';
import { getPlan } from '@/storage/learningPlan';

export default function LessonScreen() {
  const { topicId, archive } = useLocalSearchParams<{ topicId: string; archive?: string }>();
  const isArchive = archive === '1';
  const { colors } = useTheme();
  const lang = useLang();
  const t = useT();
  const lesson = useMemo(() => (isArchive ? loadArchiveLesson : loadLesson)(lang, topicId), [isArchive, lang, topicId]);
  const tile = catalogTile(topicId);
  const title = tile ? plainText(tile.title, lang) : (findDeckTopic(topicId)?.topic.title[lang] ?? lesson?.topic ?? '');
  const chapters = useMemo(() => (lesson ? lessonChapters(lesson.steps) : []), [lesson]);

  // Das erste Video einer Lektion ist nur die Einführung.
  const introVideoId = useMemo(() => lesson?.steps.find((s) => s.video)?.video?.id, [lesson]);

  const known = useKnownChapters(topicId);
  const knownStarts = useMemo(() => {
    const ids = isArchive ? [] : lessonStepIds(topicId, lang);
    return new Set(known.map((c) => ids.indexOf(c.firstStep)).filter((i) => i >= 0));
  }, [known, isArchive, topicId, lang]);

  const [step, setStep] = useState(() =>
    lesson ? Math.min((isArchive ? resumeArchiveStep : resumeLessonStep)(lang, topicId) ?? 0, lesson.steps.length - 1) : 0,
  );
  /** Hinweis „Weiter bei Schritt …“ in den ersten Sekunden nach dem Fortsetzen */
  const [resumed, setResumed] = useState(step > 0 ? step : null);
  const [showProgress, setShowProgress] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  // Ohne Lektion bleibt die Liste leer und nichts wird gezählt.
  const tracker = useLessonReview(
    () => ({
      id: `${isArchive ? 'archive/' : ''}${topicId}`,
      steps: lesson?.steps.map((s) => s.id) ?? [],
      chapters,
      planned: !isArchive && (getPlan()?.selectedTopicIds.includes(topicId) ?? false),
    }),
    step,
  );

  // Fortschrittsbalken nach kurzer Verzögerung einblenden (iOS: .delay(0.3))
  useEffect(() => {
    const timer = setTimeout(() => setShowProgress(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setResumed(null), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (!lesson) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={[appFont(16), { color: colors.text }]}>{t('common.loadError')}</Text>
      </View>
    );
  }

  const total = lesson.steps.length;
  const goTo = (target: number) => {
    if (target < 0 || target >= total || target === step) return;
    setStep(target);
    // Der letzte Schritt schließt die Lektion ab, auch im Lernplan (InteractiveLearningView.onChange(of: currentStep)).
    (isArchive ? recordArchiveStep : recordLessonStep)(lang, topicId, target);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };
  const finish = () => {
    (isArchive ? finishArchiveLesson : finishLesson)(lang, topicId);
    recordLearningActivity();
    router.back();
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ProgressHeader
        topicTitle={title}
        chapters={chapters}
        currentStep={step}
        totalSteps={total}
        showProgress={showProgress}
        onClose={() => router.back()}
        onShowChapters={() => setChaptersOpen(true)}
      />
      <View style={styles.flex}>
        <ScrollView ref={scrollRef} style={styles.flex} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Bewusst ohne key: Die Formel-WebViews bleiben über alle Schritte geladen und bekommen nur neuen Inhalt */}
        <StepContent step={lesson.steps[step]} stepNumber={step + 1} introVideoId={introVideoId} tracker={tracker} />
        </ScrollView>
        {resumed !== null && (
          <ResumeHint
            step={resumed + 1}
            total={total}
            onRestart={() => {
              setResumed(null);
              goTo(0);
            }}
          />
        )}
      </View>
      <LessonFooter
        currentStep={step}
        totalSteps={total}
        onBack={() => goTo(step - 1)}
        onNext={() => goTo(step + 1)}
        onFinish={finish}
      />
      <ChapterSheet
        visible={chaptersOpen}
        chapters={chapters}
        knownStarts={knownStarts}
        currentStep={step}
        onSelect={goTo}
        onClose={() => setChaptersOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  scroll: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 40 },
});
