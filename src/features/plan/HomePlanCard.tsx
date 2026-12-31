/**
 * Blaue Lernplan-Karte der Startseite (HomePlanCard in Views/HomeScreen.swift): ohne Plan
 * „Plan erstellen“ mit den Schritten 1 → 2 → 3, mit Plan dessen Name, Fortschritt und das nächste Thema.
 */
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { BlueGridCard, HomeActionButton, SegmentedProgressBar } from '@/components/home';
import { findTopic } from '@/content/load';
import { findTemplate, nextTopicId, topicProgress } from '@/domain/learningPlan';
import { useLang, useT } from '@/i18n';
import { nextTopicPartial, planMissingTopics, useLearningPlan } from '@/storage/learningPlan';
import { useLessonProgress } from '@/storage/lessonProgress';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont } from '@/theme/tokens';

const openPlan = () => router.push('/plan');

export function HomePlanCard() {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const plan = useLearningPlan();
  // Neben dem Knopf ist auf schmalen Geräten wenig Platz; bei großer Schrift entfällt die Zierde.
  const { width, fontScale } = useWindowDimensions();
  const compact = width < 400;
  const showSteps = fontScale <= (compact ? 1.1 : 1.3);
  const partial = nextTopicPartial(plan, lang, useLessonProgress());
  const hasPlan = !!plan && (plan.module !== null || plan.selectedTopicIds.length > 0);
  const title = hasPlan ? (findTemplate(plan.templateId)?.title[lang] ?? plan.module?.title ?? t('plan.myPlan')) : t('plan.yourPlan');

  const planContent = () => {
    const progress = topicProgress(plan);
    const nextId = nextTopicId(plan);
    const next = nextId ? findTopic(nextId)?.topic : undefined;
    const doneText = progress.total === 0 ? 'plan.comingSoon' : planMissingTopics(plan).length === 0 ? 'plan.allDone' : 'plan.allAvailableDone';
    return (
      <>
        <Text style={[appFont(15, 'medium'), styles.white92, styles.top8]}>
          {t('plan.progress', { done: progress.completed, total: progress.total })}
        </Text>
        <View style={styles.top12}>
          <SegmentedProgressBar
            completed={progress.completed}
            total={progress.total}
            partial={partial}
            fill="#FFFFFF"
            track="rgba(255, 255, 255, 0.25)"
          />
        </View>
        <View style={[styles.row, styles.top18]}>
          {next ? (
            <>
              <HomeActionButton
                title={t(progress.completed === 0 && partial === 0 ? 'plan.start' : 'plan.continue')}
                accessibilityHint={next.title[lang]}
                onPress={() => router.push({ pathname: '/lesson/[topicId]', params: { topicId: next.id } })}
              />
              <View style={styles.flex}>
                <Text style={[appFont(12, 'semibold'), styles.white75]}>
                  {partial > 0 ? t('plan.inProgress', { percent: Math.round(partial * 100) }) : t('plan.upNext')}
                </Text>
                <Text style={[appFont(15, 'bold'), styles.white]} numberOfLines={2}>
                  {next.title[lang]}
                </Text>
              </View>
            </>
          ) : (
            <>
              <HomeActionButton title={t('plan.view')} onPress={openPlan} />
              <Text style={[appFont(15, 'bold'), styles.white, styles.flex]}>{t(doneText)}</Text>
            </>
          )}
        </View>
      </>
    );
  };

  const emptyContent = () => (
    <>
      <Text style={[appFont(16, 'medium'), styles.white95, styles.top10]}>{t('plan.emptyText')}</Text>
      <View style={[styles.row, styles.between, styles.top18]}>
        <HomeActionButton title={t('plan.create')} onPress={openPlan} />
        {/* 1 → 2 → 3: Themen wählen, Plan erstellen, lernen */}
        {showSteps && (
          <View style={styles.steps} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {[1, 2, 3].map((step) => (
              <View key={step} style={styles.stepWrap}>
                {step > 1 && <View style={[styles.stepLine, compact && styles.stepLineCompact]} />}
                <View
                  style={[
                    styles.step,
                    compact && styles.stepCompact,
                    step === 1 ? { backgroundColor: c.yellow, borderColor: c.yellow } : styles.stepOpen,
                  ]}>
                  <Text style={[appFont(compact ? 12 : 13, 'bold'), { color: step === 1 ? c.navy : '#FFFFFF' }]}>{step}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </View>
    </>
  );

  return (
    // Tipp neben die Knöpfe öffnet den Lernplan wie „Öffnen“; für TalkBack genügt der Knopf.
    <Pressable accessible={false} onPress={openPlan}>
      <BlueGridCard style={styles.card}>
        <View style={[styles.row, styles.between]}>
          <Text
            style={[appFont(hasPlan ? 24 : 20, 'bold'), styles.white, styles.flex]}
            numberOfLines={plan?.module ? 2 : 1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
            accessibilityRole="header">
            {title}
          </Text>
          <Pressable accessibilityRole="button" accessibilityLabel={`${title}: ${t('plan.open')}`} onPress={openPlan} hitSlop={6}>
            {({ pressed }) => <Text style={[appFont(14, 'semibold'), styles.white, styles.openPill, pressed && styles.pressed]}>{t('plan.open')}</Text>}
          </Pressable>
        </View>
        {hasPlan ? planContent() : emptyContent()}
      </BlueGridCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: { padding: 20 },
  white: { color: '#FFFFFF' },
  white95: { color: 'rgba(255, 255, 255, 0.95)' },
  white92: { color: 'rgba(255, 255, 255, 0.92)' },
  white75: { color: 'rgba(255, 255, 255, 0.75)' },
  top8: { marginTop: 8 },
  top10: { marginTop: 10 },
  top12: { marginTop: 12 },
  top18: { marginTop: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  between: { justifyContent: 'space-between' },
  openPill: {
    paddingHorizontal: 14,
    height: 32,
    lineHeight: 32,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  pressed: { opacity: 0.7 },
  steps: { flexDirection: 'row', alignItems: 'center' },
  stepWrap: { flexDirection: 'row', alignItems: 'center' },
  stepLine: { width: 10, height: 1.5, backgroundColor: 'rgba(255, 255, 255, 0.6)' },
  stepLineCompact: { width: 5 },
  step: { width: 30, height: 30, borderRadius: 15, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  stepCompact: { width: 24, height: 24, borderRadius: 12 },
  stepOpen: { borderColor: 'rgba(255, 255, 255, 0.75)' },
});
