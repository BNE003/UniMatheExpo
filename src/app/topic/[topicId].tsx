/**
 * Themenseite (ContentSelectionView in SubTopicsView.swift) im Design der Kursseite: blauer Kopf mit der
 * typischen Formel, darunter „Lernen“, der Stand aus UniMathe 1.0, Zusammenfassung und Übungen.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EarlierProgressCard, LearnHeroCard, PreparedTopicCard, TopicActionTile } from '@/components/TopicCards';
import { icons } from '@/content/icons';
import { findTopic } from '@/content/load';
import { catalogGroup, catalogTile, courseIdOf, courseShortTitle, hasExercises, hasLesson, plainText } from '@/domain/catalog';
import { TileFormula } from '@/features/course/graphics';
import { CourseColumn, CourseHeader, CourseStatusBar, HeaderPill, HeaderTitle, YellowTag } from '@/features/course/ui';
import { useLang, useT } from '@/i18n';
import { useLessonStatus } from '@/storage/lessonProgress';
import { useCourseColors, useHomeColors } from '@/theme/homeStyle';

export default function TopicScreen() {
  const { topicId } = useLocalSearchParams<{ topicId: string }>();
  const topic = findTopic(topicId)?.topic;
  const tile = catalogTile(topicId);
  const c = useHomeColors();
  const p = useCourseColors();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const lang = useLang();
  const t = useT();
  const progress = useLessonStatus(topicId);

  if (!topic || !tile) return <Text style={{ color: c.ink, padding: 24, paddingTop: insets.top + 24 }}>{t('common.loadError')}</Text>;
  const group = catalogGroup(topicId);

  return (
    <View style={[styles.flex, { backgroundColor: p.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}>
        <CourseHeader bottom={20}>
          <View style={styles.headTop}>
            <HeaderPill title={courseShortTitle(courseIdOf(topicId), lang) ?? t('topic.back')} onPress={() => router.back()} />
            <TileFormula tileId={topicId} color="#FFFFFF" maxWidth={150} maxHeight={44} />
          </View>
          <HeaderTitle title={topic.title[lang]} size={width >= 700 ? 46 : 38} top={16} />
          {group && (
            <View style={styles.tag}>
              <YellowTag text={plainText(group.title, lang)} />
            </View>
          )}
        </CourseHeader>

        <CourseColumn style={styles.cards}>
          {hasLesson(topicId) ? (
            <>
              <LearnHeroCard
                illustration={group?.illustration}
                progress={progress}
                onPress={() => router.push({ pathname: '/lesson/[topicId]', params: { topicId } })}
              />
              <EarlierProgressCard topicId={topicId} />
              <View style={styles.row}>
                <TopicActionTile
                  icon={icons.summary}
                  title={t('topic.summary.title')}
                  subtitle={t('topic.summary.subtitle')}
                  onPress={() => router.push({ pathname: '/summary/[topicId]', params: { topicId } })}
                />
                {hasExercises(topicId) && (
                  <TopicActionTile
                    icon={icons.exercises}
                    title={t('topic.exercises.title')}
                    subtitle={t('topic.exercises.subtitle')}
                    onPress={() => router.push({ pathname: '/exercises/[topicId]', params: { topicId } })}
                  />
                )}
              </View>
            </>
          ) : (
            <PreparedTopicCard tile={tile} />
          )}
        </CourseColumn>
      </ScrollView>
      <CourseStatusBar />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  headTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  tag: { marginTop: 8 },
  cards: { gap: 12 },
  row: { flexDirection: 'row', gap: 10 },
});
