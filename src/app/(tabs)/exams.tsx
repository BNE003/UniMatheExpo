/** Klausurliste (ÜbungsklausurenView.swift). Alle Klausuren sind frei zugänglich. */
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTabBarInset } from '@/components/FloatingTabBar';
import { Icon, PressableScale, ScreenBackground, StatusBarScrim } from '@/components/ui';
import { icons, topicIcon } from '@/content/icons';
import { manifest } from '@/content/load';
import type { ExamEntry } from '@/content/types';
import { subjectKey } from '@/features/onboarding/plan';
import { useLang, useT } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont, displayFont, withAlpha } from '@/theme/tokens';

function ExamCard({ exam }: { exam: ExamEntry }) {
  const { colors, scheme } = useTheme();
  const lang = useLang();
  const t = useT();
  const dark = scheme === 'dark';
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: dark ? 'rgb(54, 61, 74)' : colors.surface,
          borderColor: dark ? 'rgba(255,255,255,0.08)' : colors.border,
          shadowColor: exam.color,
        },
      ]}>
      <View style={[styles.iconCircle, { backgroundColor: withAlpha(exam.color, 0.12) }]}>
        <Icon name={topicIcon(exam.icon)} size={24} color={exam.color} />
      </View>
      <View style={styles.titles}>
        <Text style={[appFont(18, 'bold'), { color: colors.text }]}>{exam.title[lang]}</Text>
        <Text style={[appFont(13, 'medium'), { color: colors.textSecondary }]} numberOfLines={2}>
          {exam.subtitle[lang]}
        </Text>
      </View>
      <View style={styles.stats}>
        <View style={styles.stat}>
          <Icon name={icons.clock} size={13} color={exam.color} />
          <Text style={[appFont(12, 'medium'), { color: colors.textSecondary }]}>{exam.durationMinutes} min</Text>
        </View>
        <View style={styles.stat}>
          <Icon name={icons.question} size={13} color={exam.color} />
          <Text style={[appFont(12, 'medium'), { color: colors.textSecondary }]}>{exam.questions}</Text>
        </View>
      </View>
      <View style={styles.startRow}>
        <Text style={[appFont(13, 'semibold'), { color: exam.color }]}>{t('exams.start')}</Text>
        <Icon name={icons.startCircle} size={16} color={exam.color} />
      </View>
    </View>
  );
}

/** Fächer in der Reihenfolge der Klausurliste, je Fach ein Filter-Chip. */
function useSubjects() {
  const lang = useLang();
  return useMemo(() => {
    const seen = new Map<string, string>();
    for (const exam of manifest.exams) {
      const key = subjectKey(exam.key);
      if (!seen.has(key)) seen.set(key, exam.title[lang]);
    }
    return [...seen].map(([key, title]) => ({ key, title }));
  }, [lang]);
}

function FilterChip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? colors.accent : colors.surface,
          borderColor: selected ? colors.accent : colors.border,
        },
      ]}>
      <Text style={[appFont(14, selected ? 'semibold' : 'medium'), { color: selected ? colors.onAccent : colors.text }]}>{label}</Text>
    </Pressable>
  );
}

export default function ExamsScreen() {
  const { colors, scheme } = useTheme();
  const t = useT();
  const insets = useSafeAreaInsets();
  const subjects = useSubjects();
  const tabBarInset = useTabBarInset();
  // Die Startseite (Lernplan) kann ein Fach vorwählen: /exams?subject=analysis_1
  const params = useLocalSearchParams<{ subject?: string }>();
  const [subject, setSubject] = useState<string | null>(params.subject ?? null);
  // Neuer Parameter (Tab schon offen) → Auswahl übernehmen, ohne Effekt-Umweg
  const [lastParam, setLastParam] = useState(params.subject);
  if (params.subject !== lastParam) {
    setLastParam(params.subject);
    if (params.subject) setSubject(params.subject);
  }
  const exams = subject ? manifest.exams.filter((exam) => subjectKey(exam.key) === subject) : manifest.exams;
  return (
    <View style={styles.flex}>
      <ScreenBackground />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 24, paddingBottom: tabBarInset }]}
        showsVerticalScrollIndicator={false}>
        <Text
          style={[
            displayFont(42),
            styles.title,
            { color: scheme === 'dark' ? '#FFFFFF' : colors.accent, textShadowColor: withAlpha(colors.accent, 0.15) },
          ]}>
          {t('exams.title')}
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipScroller}
          contentContainerStyle={styles.chips}
          accessibilityRole="tablist"
          accessibilityLabel={t('exams.filterLabel')}>
          <FilterChip label={t('exams.filterAll')} selected={subject === null} onPress={() => setSubject(null)} />
          {subjects.map((s) => (
            <FilterChip key={s.key} label={s.title} selected={subject === s.key} onPress={() => setSubject(s.key)} />
          ))}
        </ScrollView>
        {/* Ohne Einflug-Animation: Die Liste steht sofort, auch beim Tab- oder Filterwechsel */}
        {exams.map((exam) => (
          <PressableScale
            key={exam.key}
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/exam/[examKey]', params: { examKey: exam.key } })}>
            <ExamCard exam={exam} />
          </PressableScale>
        ))}
      </ScrollView>
      <StatusBarScrim />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingHorizontal: 24, gap: 24 },
  title: { textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 4, lineHeight: 50 },
  card: {
    padding: 22,
    gap: 18,
    borderRadius: 18,
    borderWidth: 1,
    elevation: 4,
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  iconCircle: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  titles: { gap: 6 },
  stats: { flexDirection: 'row', gap: 24 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  startRow: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 6 },
  // Chips reichen bis an den Bildschirmrand
  chipScroller: { marginHorizontal: -24, marginTop: -8 },
  chips: { paddingHorizontal: 24, gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, borderWidth: 1 },
});
