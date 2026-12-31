/**
 * Übungen eines Themas (Views/ExercisesView.swift): Auswahl Leicht, Mittel, Schwer, darunter die Aufgaben
 * der gewählten Stufe. Alle Aufgaben sind frei. Mit `archive=1` die Übungen vor UniMathe 2.0.
 *
 * Eine Stufe hat höchstens 18 Aufgaben. Ihre Karten stehen in einer einzigen WebView, die beim Wechsel der
 * Stufe bestehen bleibt; eine WebView je Karte wäre auch in einer virtualisierten Liste teurer.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HomeColumn, HomeHeader, HomePageBackground, HomePill, StatusBarFade, TopicGlyph } from '@/components/home';
import { findDeckTopic, loadArchiveExercises, loadExercises } from '@/content/load';
import type { Difficulty } from '@/content/types';
import { DifficultyTile } from '@/features/exercises/Badges';
import { DIFFICULTIES } from '@/features/exercises/difficulty';
import { exerciseListHtml } from '@/features/exercises/html';
import { useExerciseHtmlColors } from '@/features/exercises/useExerciseHtmlColors';
import { useLang, useT } from '@/i18n';
import { MathView } from '@/math/MathView';
import { useRendered } from '@/math/useRendered';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont } from '@/theme/tokens';

export default function ExercisesScreen() {
  const { topicId, archive } = useLocalSearchParams<{ topicId: string; archive?: string }>();
  const isArchive = archive === '1';
  const c = useHomeColors();
  const htmlColors = useExerciseHtmlColors();
  const lang = useLang();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');

  const exercises = useMemo(
    () => (isArchive ? loadArchiveExercises : loadExercises)(lang, topicId)?.exercises,
    [isArchive, lang, topicId],
  );
  // Ins Archiv gehören auch abgelöste Kacheln.
  const topic = findDeckTopic(topicId)?.topic;
  const html = useMemo(
    () => exerciseListHtml((exercises ?? []).filter((e) => e.difficulty === difficulty), lang, htmlColors),
    [exercises, difficulty, lang, htmlColors],
  );
  const { rendered, onRendered } = useRendered(html);

  const open = (action: string) => {
    if (!action.startsWith('open:')) return;
    router.push({
      pathname: '/exercise/[topicId]/[exerciseId]',
      params: { topicId, exerciseId: action.slice(5), ...(isArchive && { archive: '1' }) },
    });
  };

  return (
    <View style={styles.flex}>
      <HomePageBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        <HomeHeader top={12} bottom={24}>
          <View style={styles.headTop}>
            <HomePill title={t(isArchive ? 'exercises.archiveBack' : 'exercises.back')} onPress={() => router.back()} />
            {topic && <TopicGlyph topicId={topic.id} icon={topic.icon} lang={lang} size={56} />}
          </View>
          <Text style={[appFont(14, 'semibold'), styles.eyebrow, { color: c.secondary }]} numberOfLines={2}>
            {topic?.title[lang]}
          </Text>
          <Text style={[displayFont(width >= 700 ? 46 : 36), styles.title, { color: c.ink }]} accessibilityRole="header">
            {t(isArchive ? 'exercises.archiveHeadline' : 'exercises.headline')}
          </Text>
          <View style={styles.tiles}>
            {DIFFICULTIES.map((d) => (
              <DifficultyTile
                key={d}
                difficulty={d}
                count={exercises?.filter((e) => e.difficulty === d).length ?? 0}
                selected={d === difficulty}
                onPress={() => setDifficulty(d)}
              />
            ))}
          </View>
        </HomeHeader>

        <HomeColumn style={styles.body}>
          {exercises ? (
            <View>
              {/* Bis die neue Stufe gesetzt ist, stehen noch die Karten der vorigen da. */}
              <View style={[styles.list, !rendered && styles.pending]} pointerEvents={rendered ? 'auto' : 'none'}>
                <MathView html={html} estimatedHeight={600} onRendered={onRendered} onAction={open} />
              </View>
              {!rendered && <ActivityIndicator color={c.accentText} size="large" style={styles.spinner} />}
            </View>
          ) : (
            <View style={styles.error}>
              <Text style={[appFont(17, 'bold'), styles.center, { color: c.ink }]}>{t('exercises.loadError')}</Text>
              <Text style={[appFont(15), styles.center, { color: c.secondary }]}>{t('exercises.notFound')}</Text>
            </View>
          )}
        </HomeColumn>
      </ScrollView>
      <StatusBarFade />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  headTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { marginTop: 22 },
  title: { marginTop: 4 },
  tiles: { flexDirection: 'row', gap: 10, marginTop: 18 },
  body: { paddingTop: 24 },
  /** Die WebView reicht bis an den Rand, damit sie die Kartenschatten nicht abschneidet; das HTML rückt um 16 ein. */
  list: { marginHorizontal: -16 },
  pending: { opacity: 0.35 },
  spinner: { position: 'absolute', top: 40, alignSelf: 'center' },
  error: { gap: 8, paddingTop: 40 },
  center: { textAlign: 'center' },
});
