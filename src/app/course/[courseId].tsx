/**
 * Kursseite (CourseOverviewView.swift): blauer Kopf mit Suche, „Weiterlernen“ und je Abschnitt eine Karte.
 * Abschnitte, Titel und Formeln kommen aus dem Katalog.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useDeferredValue, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { findCourse } from '@/content/load';
import { catalogCourse } from '@/domain/catalog';
import { courseSections, nextCourseTile, searchCourse } from '@/domain/courseOutline';
import { isTopicCompleted } from '@/domain/learningPlan';
import { CourseContinueCard, CourseSectionCard, useCountText } from '@/features/course/CourseSections';
import { CourseSearchField } from '@/features/course/CourseSearchField';
import { CourseColumn, CourseHeader, CourseStatusBar, HeaderPill, HeaderTitle, YellowTag } from '@/features/course/ui';
import { useLang, useT } from '@/i18n';
import { useLearningPlan } from '@/storage/learningPlan';
import { lessonStatus, useLessonProgress } from '@/storage/lessonProgress';
import { useCourseColors, useHomeColors } from '@/theme/homeStyle';
import { appFont } from '@/theme/tokens';

export default function CourseScreen() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();
  const course = findCourse(courseId);
  const c = useHomeColors();
  const p = useCourseColors();
  const lang = useLang();
  const t = useT();
  const insets = useSafeAreaInsets();
  const progress = useLessonProgress();
  const plan = useLearningPlan();
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  // Das Feld reagiert sofort, die Treffer folgen, sobald Zeit ist.
  const { own, others } = searchCourse(courseId, useDeferredValue(query), lang);

  const status = (id: string) => lessonStatus(id, lang, progress);
  const isCompleted = (id: string) => status(id)?.isCompleted === true;
  const countText = useCountText(isCompleted);

  if (!course) return <Text style={{ color: c.ink, padding: 24, paddingTop: insets.top + 24 }}>{t('common.loadError')}</Text>;

  const searching = query.trim() !== '';
  // Beim Suchen bleibt nur das Suchfeld stehen, damit die Treffer über der Tastatur Platz haben.
  const compact = searchFocused || searching;
  const tiles = courseSections(courseId).flatMap((s) => s.allTiles);
  const openPlanTiles = plan?.selectedTopicIds.filter((id) => !isTopicCompleted(plan, id)) ?? [];
  const next = searching ? undefined : nextCourseTile(courseId, status, openPlanTiles);
  const started = !!next && (status(next.id)?.isInProgress === true || tiles.some((tile) => isCompleted(tile.id)));

  return (
    <View style={[styles.flex, { backgroundColor: p.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}>
        <CourseHeader>
          <View style={styles.headTop}>
            <HeaderPill title={t('course.back')} onPress={() => router.back()} />
            <Text style={[appFont(14.5, 'semibold'), styles.count]}>{countText(tiles)}</Text>
          </View>
          {!compact && (
            <View>
              <HeaderTitle title={course.title[lang]} size={38} top={12} />
              <View style={styles.question}>
                <YellowTag text={t('course.question')} large />
              </View>
            </View>
          )}
          <CourseSearchField
            key="search"
            value={query}
            placeholder={catalogCourse(courseId)?.searchPrompt?.[lang] ?? t('course.search')}
            onChange={setQuery}
            onFocusChange={setSearchFocused}
          />
        </CourseHeader>

        <CourseColumn style={styles.body}>
          {next && <CourseContinueCard tile={next} title={t(started ? 'course.continue' : 'course.startHere')} />}
          {own.map((section) => (
            <CourseSectionCard key={section.group.id} section={section} isCompleted={isCompleted} />
          ))}
          {others.length > 0 && (
            <Text style={[appFont(16, 'bold'), styles.others, { color: c.ink }]} accessibilityRole="header">
              {t('course.otherCourses')}
            </Text>
          )}
          {others.map((section) => (
            // Abschnitte verschiedener Kurse können gleich heißen.
            <CourseSectionCard key={`${section.tiles[0].course}/${section.group.id}`} section={section} isCompleted={isCompleted} />
          ))}
          {own.length === 0 && others.length === 0 && (
            <View style={styles.empty} accessibilityLiveRegion="polite">
              <Text style={[appFont(18, 'bold'), styles.center, { color: c.ink }]}>{t('course.noResult')}</Text>
              <Text style={[appFont(15), styles.center, { color: c.secondary }]}>{t('course.noResultHint')}</Text>
            </View>
          )}
        </CourseColumn>
      </ScrollView>
      <CourseStatusBar />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { textAlign: 'center' },
  headTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  count: { color: '#FFFFFF', flexShrink: 1, textAlign: 'right' },
  question: { marginTop: 8 },
  body: { gap: 15 },
  others: { paddingHorizontal: 8 },
  empty: { alignItems: 'center', gap: 6, paddingHorizontal: 24, paddingVertical: 40 },
});
