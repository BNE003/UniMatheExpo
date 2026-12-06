/**
 * Themenseite (ContentSelectionView in SubTopicsView.swift): Kopf mit Rasterpapier und Zurück-Kapsel,
 * darunter die drei Kacheln Lernen, Zusammenfassung und Übungen.
 */
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { HomeColumn, HomeHeader, HomePageBackground, HomePill, StatusBarFade, TopicGlyph, areaTitle } from '@/components/home';
import { LearnHeroCard, TopicActionTile } from '@/components/TopicCards';
import { PressableScale } from '@/components/ui';
import { icons } from '@/content/icons';
import { findTopic } from '@/content/load';
import { useLang, useT } from '@/i18n';
import { loadLessonStep } from '@/storage/lessonProgress';
import { useHomeColors } from '@/theme/homeStyle';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont, displayFont } from '@/theme/tokens';

export default function TopicScreen() {
  const { topicId } = useLocalSearchParams<{ topicId: string }>();
  const found = findTopic(topicId);
  const { colors } = useTheme();
  const c = useHomeColors();
  const { width } = useWindowDimensions();
  const lang = useLang();
  const t = useT();
  // Gespeicherten Lektionsschritt bei jedem Erscheinen neu lesen (auch nach Rückkehr aus der Lektion).
  const [savedStep, setSavedStep] = useState(0);
  useFocusEffect(
    useCallback(() => {
      const steps = findTopic(topicId)?.topic.stats.lessonSteps[lang] ?? 0;
      setSavedStep(loadLessonStep(lang, topicId, steps));
    }, [lang, topicId]),
  );

  if (!found) return <Text style={{ color: colors.text, padding: 24 }}>{t('common.loadError')}</Text>;
  const { course, topic } = found;
  const eyebrow = `${t('topic.position', { n: String(topic.position).padStart(2, '0') })} · ${course.title[lang]}`;
  // Kurzer Kursname für den Zurück-Knopf (z. B. „Grundlagen“)
  const backTitle = areaTitle(course.id, lang) ?? t('topic.back');

  return (
    <View style={styles.flex}>
      <HomePageBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <HomeHeader top={12} bottom={24}>
          <View style={styles.headTop}>
            <HomePill title={backTitle} onPress={() => router.back()} />
            <TopicGlyph topicId={topic.id} icon={topic.icon} lang={lang} size={56} />
          </View>
          <Text style={[appFont(14, 'semibold'), styles.eyebrow, { color: c.secondary }]} numberOfLines={1}>
            {eyebrow}
          </Text>
          <Text style={[displayFont(width >= 700 ? 46 : 36), styles.title, { color: c.ink }]} accessibilityRole="header">
            {topic.title[lang]}
          </Text>
        </HomeHeader>

        <HomeColumn style={styles.tiles}>
          <PressableScale
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/lesson/[topicId]', params: { topicId: topic.id } })}>
            <LearnHeroCard resumeStep={savedStep > 0 ? savedStep + 1 : undefined} totalSteps={topic.stats.lessonSteps[lang]} />
          </PressableScale>
          <View style={styles.row}>
            <PressableScale
              style={styles.cell}
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/summary/[topicId]', params: { topicId: topic.id } })}>
              <TopicActionTile
                icon={icons.summary}
                tint={colors.orange}
                number="02"
                title={t('topic.summary.title')}
                subtitle={t('topic.summary.subtitle')}
              />
            </PressableScale>
            <PressableScale
              style={styles.cell}
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/exercises/[topicId]', params: { topicId: topic.id } })}>
              <TopicActionTile
                icon={icons.exercises}
                tint={colors.accent}
                number="03"
                title={t('topic.exercises.title')}
                subtitle={t('topic.exercises.subtitle')}
              />
            </PressableScale>
          </View>
        </HomeColumn>
      </ScrollView>
      <StatusBarFade />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingBottom: 120 },
  headTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { marginTop: 22 },
  title: { marginTop: 4 },
  tiles: { gap: 12, paddingTop: 24 },
  row: { flexDirection: 'row', gap: 12 },
  cell: { flex: 1 },
});
