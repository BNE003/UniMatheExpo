/**
 * Lernplan auf der Startseite (LearningPlanProgressCard): Fach, Tage bis zur Prüfung, aktueller
 * Abschnitt (Theorie → Aufgaben → Probeklausuren) und was heute dran ist, jeweils mit direktem Link.
 * Der Plan entsteht im Onboarding (Prüfungsfach und -datum) und startet mit dessen Abschluss.
 */
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon, PressableScale } from '@/components/ui';
import { icons, type IconName } from '@/content/icons';
import { findTopic, manifest } from '@/content/load';
import type { Lang } from '@/content/types';
import { examTitle, examsForSubject, itemsForToday, planStatus, planTopicIds, subjectKey, theoryTopics } from '@/features/onboarding/plan';
import { ExamDateSheet } from '@/features/onboarding/screens/exam';
import { useLang, useT } from '@/i18n';
import { loadExamDate, loadExamKey, loadPlanStart, restartPlan } from '@/storage/onboarding';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont, withAlpha } from '@/theme/tokens';

interface TodayItem {
  key: string;
  kind: string;
  title: string;
  icon: IconName;
  onPress?: () => void;
}

function todayItems(examKey: string, phase: 0 | 1 | 2, status: { dayInPhase: number; phaseLength: number }, lang: Lang, t: ReturnType<typeof useT>): TodayItem[] {
  const topics = planTopicIds(examKey).flatMap((id) => {
    const found = findTopic(id);
    return found ? [found.topic] : [];
  });
  if (phase === 2 || (topics.length === 0 && phase === 1)) {
    const exams = examsForSubject(manifest.exams, examKey);
    return itemsForToday(exams, status).map((exam) => ({
      key: exam.key,
      kind: t('plan.exam'),
      title: exam.subtitle[lang],
      icon: icons.exam,
      onPress: () => router.push({ pathname: '/exam/[examKey]', params: { examKey: exam.key } }),
    }));
  }
  if (topics.length === 0) {
    // Fach ohne Lektionen (Statistik): nur die Themenliste zum Wiederholen
    return itemsForToday(theoryTopics(examKey, lang), status).map((title) => ({ key: title, kind: t('plan.review'), title, icon: icons.lesson }));
  }
  return itemsForToday(topics, status).map((topic) =>
    phase === 0
      ? {
          key: topic.id,
          kind: t('plan.lesson'),
          title: topic.title[lang],
          icon: icons.lesson,
          onPress: () => router.push({ pathname: '/lesson/[topicId]', params: { topicId: topic.id } }),
        }
      : {
          key: topic.id,
          kind: t('plan.exercises'),
          title: topic.title[lang],
          icon: icons.exercises,
          onPress: () => router.push({ pathname: '/exercises/[topicId]', params: { topicId: topic.id } }),
        },
  );
}

export function PlanCard() {
  const { colors } = useTheme();
  const lang = useLang();
  const t = useT();
  const [examDate, setExamDate] = useState(loadExamDate);
  const [start, setStart] = useState(loadPlanStart);
  const [dateOpen, setDateOpen] = useState(false);
  const examKey = loadExamKey();
  if (!examKey) return null;

  const status = planStatus(start, examDate);
  const { daysLeft, phase } = status;
  const passed = daysLeft !== null && daysLeft < 0;
  const headline =
    daysLeft === null
      ? t('plan.dayOf', { n: status.day, total: status.totalDays })
      : daysLeft < 0
        ? t('plan.examPassed')
        : daysLeft === 0
          ? t('plan.examToday')
          : daysLeft === 1
            ? t('plan.oneDayLeft')
            : t('plan.daysLeft', { n: daysLeft });
  const items = passed ? [] : todayItems(examKey, phase, status, lang, t);
  const phaseNames = [t('plan.phase0'), t('plan.phase1'), t('plan.phase2')];
  const progress = passed ? 1 : status.day / status.totalDays;

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, shadowColor: colors.accent }]}>
      <View style={styles.headerRow}>
        <View style={[styles.badge, { backgroundColor: withAlpha(colors.accent, 0.12) }]}>
          <Icon name={icons.target} size={20} color={colors.accent} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={[appFont(13, 'semibold'), { color: colors.textSecondary }]}>{t('plan.title')}</Text>
          <Text style={[appFont(18, 'bold'), { color: colors.text }]} numberOfLines={2}>
            {examTitle(examKey, lang)}
          </Text>
        </View>
      </View>

      <View style={{ gap: 8 }}>
        <Text style={[appFont(16, 'semibold'), { color: passed ? colors.textSecondary : colors.accent }]}>
          {headline}
          {!examDate && <Text style={[appFont(13, 'medium'), { color: colors.textSecondary }]}>{` · ${t('plan.noDate')}`}</Text>}
        </Text>
        {/* Drei Abschnitte als Balken, gefüllt bis heute */}
        <View style={styles.bars}>
          {status.ranges.map(([from, to], i) => {
            const length = to - from + 1;
            const fill = passed ? 1 : Math.max(0, Math.min(1, (status.day - from + 1) / length));
            return (
              <View key={i} style={[styles.bar, { flex: length, backgroundColor: withAlpha(colors.text, 0.08) }]}>
                <View style={[styles.barFill, { width: `${fill * 100}%`, backgroundColor: colors.accent }]} />
              </View>
            );
          })}
        </View>
        <View style={styles.between}>
          <Text style={[appFont(12, 'medium'), { color: colors.textSecondary }]}>
            {passed ? phaseNames[2] : `${t('plan.phaseOf', { n: phase + 1 })} · ${phaseNames[phase]}`}
          </Text>
          <Text style={[appFont(12, 'medium'), { color: colors.textSecondary }]} accessibilityElementsHidden>
            {Math.round(progress * 100)} %
          </Text>
        </View>
      </View>

      {items.length > 0 && (
        <View style={{ gap: 8 }}>
          <Text style={[appFont(13, 'semibold'), { color: colors.textSecondary }]}>{t('plan.today')}</Text>
          {items.map((item) => (
            <PressableScale
              key={item.key}
              disabled={!item.onPress}
              onPress={item.onPress}
              accessibilityRole={item.onPress ? 'button' : undefined}
              style={[styles.item, { backgroundColor: withAlpha(colors.accent, 0.07), borderColor: withAlpha(colors.accent, 0.18) }]}>
              <Icon name={item.icon} size={18} color={colors.accent} />
              <View style={{ flex: 1, gap: 1 }}>
                <Text style={[appFont(12, 'medium'), { color: colors.textSecondary }]}>{item.kind}</Text>
                <Text style={[appFont(15, 'semibold'), { color: colors.text }]}>{item.title}</Text>
              </View>
              {item.onPress && <Icon name={icons.chevronRight} size={16} color={colors.textSecondary} />}
            </PressableScale>
          ))}
        </View>
      )}

      <View style={styles.actions}>
        <Pressable accessibilityRole="button" hitSlop={8} onPress={() => setDateOpen(true)} style={styles.action}>
          <Icon name={icons.calendar} size={15} color={colors.accent} />
          <Text style={[appFont(14, 'semibold'), { color: colors.accent }]}>
            {passed ? t('plan.newDate') : examDate ? t('plan.changeDate') : t('plan.setDate')}
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          hitSlop={8}
          onPress={() => router.navigate({ pathname: '/exams', params: { subject: subjectKey(examKey) } })}
          style={styles.action}>
          <Text style={[appFont(14, 'semibold'), { color: colors.accent }]}>{t('plan.allExams')}</Text>
          <Icon name={icons.chevronRight} size={14} color={colors.accent} />
        </Pressable>
      </View>

      <ExamDateSheet
        lang={lang}
        visible={dateOpen}
        onClose={() => setDateOpen(false)}
        onSave={(day) => {
          restartPlan(day);
          setExamDate(day);
          setStart(loadPlanStart());
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 8,
    padding: 18,
    gap: 16,
    borderRadius: 20,
    borderWidth: 1,
    elevation: 3,
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  badge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  bars: { flexDirection: 'row', gap: 4 },
  bar: { height: 6, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: 6, borderRadius: 3 },
  between: { flexDirection: 'row', justifyContent: 'space-between' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 14, borderWidth: 1 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 },
  action: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 4 },
});
