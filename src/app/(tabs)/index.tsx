/**
 * Startseite (Views/HomeScreen.swift): Kopf mit Rasterpapier, Lernplan-Karte und die Kurse als Kacheln.
 */
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { useTabBarInset } from '@/components/FloatingTabBar';
import {
  ChevronCircle,
  CourseGlyph,
  HomeCard,
  HomeColumn,
  HomeHeader,
  HomePageBackground,
  StatusBarFade,
} from '@/components/home';
import { Icon, PressableScale } from '@/components/ui';
import { icons } from '@/content/icons';
import { manifest } from '@/content/load';
import type { CourseEntry } from '@/content/types';
import { HomePlanCard } from '@/features/plan/HomePlanCard';
import { useLang, useT } from '@/i18n';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont } from '@/theme/tokens';

const openCourse = (course: CourseEntry) => router.push({ pathname: '/course/[courseId]', params: { courseId: course.id } });

export default function HomeScreen() {
  const c = useHomeColors();
  const t = useT();
  const tabBarInset = useTabBarInset();
  const { width } = useWindowDimensions();
  const wide = width >= 700;
  const [first, ...rest] = manifest.courses;
  const columns = wide ? 3 : 2;

  return (
    <View style={styles.flex}>
      <HomePageBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: tabBarInset + 20 }}>
        <HomeHeader>
          <Text style={[appFont(15, 'semibold'), { color: c.secondary }]}>{t('home.app')}</Text>
          <Text style={[displayFont(wide ? 52 : 44), styles.title, { color: c.ink }]} accessibilityRole="header">
            {t('home.title')}
          </Text>
          <View style={styles.planCard}>
            <HomePlanCard />
          </View>
        </HomeHeader>

        <HomeColumn style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={[appFont(24, 'bold'), { color: c.ink }]} accessibilityRole="header">
              {t('home.topics')}
            </Text>
            <Text style={[appFont(14, 'semibold'), { color: c.secondary }]}>{t('home.courses', { n: manifest.courses.length })}</Text>
          </View>

          {first && <WideCourseCard course={first} />}

          <View style={styles.grid}>
            {rest.map((course) => (
              <View key={course.id} style={[styles.cell, { width: `${100 / columns}%` }]}>
                <CourseTile course={course} />
              </View>
            ))}
          </View>
        </HomeColumn>
      </ScrollView>
      <StatusBarFade />
    </View>
  );
}

/** Breite Karte für den ersten Kurs (WideCourseCard). */
function WideCourseCard({ course }: { course: CourseEntry }) {
  const c = useHomeColors();
  const lang = useLang();
  return (
    <PressableScale accessibilityRole="button" onPress={() => openCourse(course)}>
      <HomeCard style={styles.wide}>
        <CourseGlyph area={course.id} icon={course.icon} size={56} />
        <View style={styles.flexText}>
          <Text style={[appFont(18, 'bold'), { color: c.ink }]}>{course.title[lang]}</Text>
          <Text style={[appFont(14.5), { color: c.secondary }]} numberOfLines={2}>
            {course.description[lang]}
          </Text>
        </View>
        <ChevronCircle />
      </HomeCard>
    </PressableScale>
  );
}

/** Kachel für die übrigen Kurse (CourseTile). */
function CourseTile({ course }: { course: CourseEntry }) {
  const c = useHomeColors();
  const lang = useLang();
  return (
    <PressableScale accessibilityRole="button" onPress={() => openCourse(course)} style={styles.flex}>
      <HomeCard style={styles.tile}>
        <View style={styles.tileHead}>
          <CourseGlyph area={course.id} icon={course.icon} size={50} />
          <Icon name={icons.arrowUpRight} size={14} color={c.secondary} />
        </View>
        <View style={styles.tileText}>
          <Text style={[appFont(17, 'bold'), { color: c.ink }]} numberOfLines={2}>
            {course.title[lang]}
          </Text>
          <Text style={[appFont(13.5), { color: c.secondary }]} numberOfLines={3}>
            {course.description[lang]}
          </Text>
        </View>
      </HomeCard>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  title: { marginTop: 4 },
  planCard: { marginTop: 20 },
  section: { paddingTop: 30, paddingHorizontal: 20, gap: 14 },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  wide: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 18 },
  flexText: { flex: 1, gap: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', margin: -7 },
  cell: { padding: 7 },
  tile: { flex: 1, minHeight: 190, padding: 16, justifyContent: 'space-between', gap: 16 },
  tileHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  tileText: { gap: 4 },
});
