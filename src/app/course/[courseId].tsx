/**
 * Kursseite (SubTopicsView.swift): Kopf mit Rasterpapier, „Hier starten“-Karte und die Themen als Kacheln.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import {
  BlueGridCard,
  CourseGlyph,
  HomeActionButton,
  HomeCard,
  HomeColumn,
  HomeHeader,
  HomePageBackground,
  HomePill,
  InfoChip,
  StatusBarFade,
  TopicGlyph,
  TopicSymbol,
} from '@/components/home';
import { Icon, PressableScale } from '@/components/ui';
import { icons } from '@/content/icons';
import { findCourse } from '@/content/load';
import type { TopicEntry } from '@/content/types';
import { useLang, useT } from '@/i18n';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont } from '@/theme/tokens';

const openTopic = (topic: TopicEntry) => router.push({ pathname: '/topic/[topicId]', params: { topicId: topic.id } });

export default function CourseScreen() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();
  const course = findCourse(courseId);
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const { width } = useWindowDimensions();
  const wide = width >= 700;

  if (!course) return <Text style={{ color: c.ink, padding: 24 }}>{t('common.loadError')}</Text>;
  const first = course.topics[0];
  const columns = wide ? 3 : 2;

  return (
    <View style={styles.flex}>
      <HomePageBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <HomeHeader top={12} bottom={24}>
          <View style={styles.headTop}>
            <HomePill title={t('course.back')} onPress={() => router.back()} />
            <CourseGlyph area={course.id} icon={course.icon} size={56} />
          </View>
          <Text style={[appFont(14, 'semibold'), styles.kicker, { color: c.secondary }]}>{t('course.kicker')}</Text>
          <Text style={[displayFont(wide ? 46 : 36), styles.title, { color: c.ink }]} accessibilityRole="header">
            {course.title[lang]}
          </Text>
          {!!course.description[lang] && (
            <Text style={[appFont(16), styles.description, { color: c.secondary }]}>{course.description[lang]}</Text>
          )}
          <View style={styles.chips}>
            <InfoChip
              title={t('course.topicCount', { n: course.topics.length })}
              leading={<Icon name={icons.list} size={12} color={c.accentText} />}
            />
            <InfoChip
              title={t('course.stepByStep')}
              leading={
                <View style={[styles.one, { backgroundColor: c.yellow }]}>
                  <Text style={[appFont(11, 'bold'), { color: c.navy }]}>1</Text>
                </View>
              }
            />
          </View>
        </HomeHeader>

        <HomeColumn style={styles.body}>
          {first && (
            <PressableScale
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/lesson/[topicId]', params: { topicId: first.id } })}>
              <BlueGridCard radius={24} style={styles.start}>
                <View style={styles.startSymbol}>
                  <TopicSymbol topicId={first.id} icon={first.icon} lang={lang} size={54} color={c.accent} />
                </View>
                <View style={styles.flex}>
                  <Text style={[appFont(13, 'semibold'), styles.startKicker]} numberOfLines={1}>
                    {t('course.startHere', { n: 1 })}
                  </Text>
                  <Text style={[appFont(18, 'bold'), styles.white]} numberOfLines={2}>
                    {first.title[lang]}
                  </Text>
                </View>
                <HomeActionButton title={t('course.start')} compact />
              </BlueGridCard>
            </PressableScale>
          )}

          <View style={styles.sectionHead}>
            <Text style={[appFont(24, 'bold'), { color: c.ink }]} accessibilityRole="header">
              {t('course.topics')}
            </Text>
            <Text style={[appFont(13, 'semibold'), { color: c.secondary }]}>{t('course.tapToOpen')}</Text>
          </View>

          <View style={styles.grid}>
            {course.topics.map((topic) => (
              <View key={topic.id} style={[styles.cell, { width: `${100 / columns}%` }]}>
                <PressableScale accessibilityRole="button" onPress={() => openTopic(topic)} style={styles.flex}>
                  <HomeCard style={styles.tile}>
                    <View style={styles.tileHead}>
                      <TopicGlyph topicId={topic.id} icon={topic.icon} lang={lang} size={50} />
                      <Text style={[appFont(13, 'bold'), { color: c.secondary }]}>{String(topic.position).padStart(2, '0')}</Text>
                    </View>
                    <View style={styles.tileText}>
                      <Text style={[appFont(17, 'bold'), { color: c.ink }]} numberOfLines={3}>
                        {topic.title[lang]}
                      </Text>
                      <View style={styles.tileCta}>
                        <Text style={[appFont(13.5, 'semibold'), { color: c.accentText }]} numberOfLines={1}>
                          {t('course.tileCta')}
                        </Text>
                        <Icon name={icons.chevronRight} size={10} color={c.accentText} />
                      </View>
                    </View>
                  </HomeCard>
                </PressableScale>
              </View>
            ))}
          </View>
        </HomeColumn>
      </ScrollView>
      <StatusBarFade />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  scroll: { paddingBottom: 120 },
  headTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  kicker: { marginTop: 22 },
  title: { marginTop: 4 },
  description: { marginTop: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  one: { width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  body: { paddingTop: 24 },
  start: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 },
  startSymbol: { width: 54, height: 54, borderRadius: 15, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  startKicker: { color: 'rgba(255, 255, 255, 0.85)' },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingHorizontal: 4, marginTop: 30, marginBottom: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', margin: -7 },
  cell: { padding: 7 },
  tile: { flex: 1, minHeight: 168, padding: 16, justifyContent: 'space-between', gap: 16 },
  tileHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  tileText: { gap: 6 },
  tileCta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
});
