/**
 * Lernplan (Views/LearningPlanView.swift): ohne Plan (oder beim Bearbeiten) die Themenauswahl mit
 * Vorlagen Mathe 1 / Mathe 2, Bereichs-Chips und Leiste unten; sonst die Übersicht mit Fortschritt
 * und den Themen in Lernreihenfolge.
 */
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, BackHandler, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CourseGlyph,
  HomeActionButton,
  HomeCard,
  HomeColumn,
  HomeHeader,
  HomePageBackground,
  HomePill,
  PlanGradientFill,
  SegmentedProgressBar,
  StatusBarFade,
} from '@/components/home';
import { Icon, PressableScale } from '@/components/ui';
import { icons } from '@/content/icons';
import { findTopic, manifest } from '@/content/load';
import type { CurriculumTopic, Lang, TopicEntry } from '@/content/types';
import { courseIdOf, courseShortTitle, isBridgeCourse } from '@/domain/catalog';
import {
  PLAN_TEMPLATES,
  findTemplate,
  isRefresherTopic,
  isTopicCompleted,
  leafTopics,
  matchingTemplate,
  nextTopicId,
  templateTopicIds,
  topicProgress,
  wasCompletedBefore,
  type PlanTemplate,
} from '@/domain/learningPlan';
import { useLang, useT } from '@/i18n';
import { deletePlan, nextTopicPartial, planMissingTopics, savePlan, useLearningPlan } from '@/storage/learningPlan';
import { lessonStatus, setLessonCompleted, useLessonProgress, type LessonStatus } from '@/storage/lessonProgress';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont, serifItalic, withAlpha } from '@/theme/tokens';
import { haptics } from '@/features/haptics';

const courses = manifest.courses;
const allTopics = leafTopics(courses);
/** Themen hinter „Alle auswählen“. Den Brückenkurs wählt man nur selbst dazu. */
const bulkTopicIds = allTopics.map((topic) => topic.id).filter((id) => !isBridgeCourse(id));
const chaptersOf = (topic: TopicEntry, lang: Lang) => topic.stats.lessonChapters?.[lang] || undefined;
const chapterTotal = (topics: readonly TopicEntry[], lang: Lang) => topics.reduce((sum, t) => sum + (chaptersOf(t, lang) ?? 0), 0);
const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

export default function LearningPlanScreen() {
  const plan = useLearningPlan();
  const [isEditing, setEditing] = useState(false);
  // Vorschlag beim ersten Öffnen: Mathe 1
  const [selected, setSelected] = useState<ReadonlySet<string>>(() =>
    plan ? new Set(plan.selectedTopicIds) : templateTopicIds(PLAN_TEMPLATES[0], courses),
  );
  const [areaFilter, setAreaFilter] = useState<string | null>(null);
  const showsBuilder = !plan || isEditing;

  // Android-Zurück beendet zuerst das Bearbeiten.
  useFocusEffect(
    useCallback(() => {
      if (!isEditing) return;
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        setEditing(false);
        return true;
      });
      return () => sub.remove();
    }, [isEditing]),
  );

  const startEditing = () => {
    setSelected(new Set(plan?.selectedTopicIds ?? []));
    setAreaFilter(null);
    setEditing(true);
  };

  return (
    <View style={styles.flex}>
      <HomePageBackground />
      {showsBuilder ? (
        <Builder
          key="builder"
          isEditing={isEditing}
          selected={selected}
          setSelected={setSelected}
          areaFilter={areaFilter}
          setAreaFilter={setAreaFilter}
          onBack={() => (isEditing ? setEditing(false) : goBack())}
          onSaved={() => setEditing(false)}
          onDeleted={() => {
            setEditing(false);
            setSelected(new Set());
            goBack();
          }}
        />
      ) : (
        <Overview key="overview" onEdit={startEditing} />
      )}
      <StatusBarFade />
    </View>
  );
}

// ---------------------------------------------------------------------------
// Themenauswahl

function Builder({
  isEditing,
  selected,
  setSelected,
  areaFilter,
  setAreaFilter,
  onBack,
  onSaved,
  onDeleted,
}: {
  isEditing: boolean;
  selected: ReadonlySet<string>;
  setSelected: (s: ReadonlySet<string>) => void;
  areaFilter: string | null;
  setAreaFilter: (id: string | null) => void;
  onBack: () => void;
  onSaved: () => void;
  onDeleted: () => void;
}) {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const insets = useSafeAreaInsets();
  const allSelected = selected.size > 0 && bulkTopicIds.every((id) => selected.has(id));
  const template = matchingTemplate(selected, courses);
  const visibleCourses = areaFilter ? courses.filter((course) => course.id === areaFilter) : courses;
  const count = selected.size;
  const chapters = chapterTotal(
    allTopics.filter((topic) => selected.has(topic.id)),
    lang,
  );

  const toggle = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  const save = () => {
    if (count === 0) return;
    haptics.success();
    savePlan(selected, template?.id ?? null);
    onSaved();
  };

  const confirmDelete = () =>
    Alert.alert(t('plan.deleteTitle'), t('plan.deleteMessage'), [
      { text: t('plan.cancel'), style: 'cancel' },
      {
        text: t('plan.deleteConfirm'),
        style: 'destructive',
        onPress: () => {
          deletePlan();
          onDeleted();
        },
      },
    ]);

  return (
    <Animated.View entering={FadeIn.duration(250)} style={styles.flex}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 + insets.bottom }}>
        <HomeHeader top={12} bottom={24}>
          <View style={styles.headTop}>
            <HomePill title={t(isEditing ? 'plan.back' : 'plan.home')} onPress={onBack} />
            <Pressable
              accessibilityRole="button"
              hitSlop={8}
              onPress={() => {
                setSelected(allSelected ? new Set() : new Set([...selected, ...bulkTopicIds]));
              }}>
              <Text style={[appFont(16, 'semibold'), { color: c.accentText }]}>{t(allSelected ? 'plan.deselectAll' : 'plan.selectAll')}</Text>
            </Pressable>
          </View>
          <Text style={[appFont(14, 'semibold'), styles.kicker, { color: c.secondary }]}>{t(isEditing ? 'plan.edit' : 'plan.new')}</Text>
          <Text style={[displayFont(36), styles.title, { color: c.ink }]} accessibilityRole="header">
            {t('plan.chooseTitle')}
          </Text>
          <Text style={[appFont(16), styles.description, { color: c.secondary }]}>{t('plan.chooseText')}</Text>
        </HomeHeader>

        <HomeColumn>
          {/* Vorlagen (Mathe 1 / Mathe 2) */}
          <View style={styles.templates}>
            <View style={styles.sectionHead}>
              <Text style={[appFont(21, 'bold'), { color: c.ink }]} accessibilityRole="header">
                {t('plan.templates')}
              </Text>
              {template && (
                <Text style={[appFont(13, 'semibold'), styles.shrink, { color: c.secondary }]} numberOfLines={1}>
                  {t('plan.templateSelected', { name: template.title[lang] })}
                </Text>
              )}
            </View>
            <View style={styles.templateRow}>
              {PLAN_TEMPLATES.map((item) => (
                <TemplateCard
                  key={item.id}
                  template={item}
                  isSelected={template?.id === item.id}
                  onPress={() => {
                    setSelected(templateTopicIds(item, courses));
                    setAreaFilter(null);
                  }}
                />
              ))}
            </View>
          </View>

          <Text style={[appFont(21, 'bold'), styles.orPick, { color: c.ink }]} accessibilityRole="header">
            {t('plan.orPick')}
          </Text>

          {/* Filter-Chips: Ein Bereich ersetzt die bisherige Auswahl; weitere Themen lassen sich dazunehmen. */}
          <View style={styles.chips}>
            <Chip title={t('plan.all')} isSelected={areaFilter === null} onPress={() => setAreaFilter(null)} />
            {courses.map((course) => (
              <Chip
                key={course.id}
                title={courseShortTitle(course.id, lang) ?? course.title[lang]}
                isSelected={areaFilter === course.id}
                onPress={() => {
                  setAreaFilter(course.id);
                  setSelected(new Set(course.topics.map((topic) => topic.id)));
                }}
              />
            ))}
          </View>

          {visibleCourses.map((course) => {
            const ids = course.topics.map((topic) => topic.id);
            const allChosen = ids.every((id) => selected.has(id));
            return (
              <View key={course.id} style={styles.area}>
                <View style={styles.areaHead}>
                  <CourseGlyph area={course.id} icon={course.icon} size={32} />
                  <Text style={[appFont(19, 'bold'), styles.flex, { color: c.ink }]} accessibilityRole="header">
                    {courseShortTitle(course.id, lang) ?? course.title[lang]}
                  </Text>
                  <Pressable
                    accessibilityRole="button"
                    hitSlop={8}
                    onPress={() => {
                      const next = new Set(selected);
                      ids.forEach((id) => (allChosen ? next.delete(id) : next.add(id)));
                      setSelected(next);
                    }}>
                    <Text style={[appFont(14, 'semibold'), { color: c.accentText }]}>
                      {t(allChosen ? 'plan.areaDeselect' : 'plan.areaSelectAll')}
                    </Text>
                  </Pressable>
                </View>
                {course.topics.map((topic) => (
                  <TopicSelectRow key={topic.id} topic={topic} isSelected={selected.has(topic.id)} onPress={() => toggle(topic.id)} />
                ))}
              </View>
            );
          })}

          {isEditing && (
            <Pressable accessibilityRole="button" onPress={confirmDelete} style={styles.delete}>
              <Text style={[appFont(15, 'semibold'), { color: c.danger }]}>{t('plan.delete')}</Text>
            </Pressable>
          )}
        </HomeColumn>
      </ScrollView>

      {/* Leiste unten */}
      <View style={[styles.bar, { backgroundColor: c.card, paddingBottom: insets.bottom + 10, boxShadow: `0 -4px 16px ${c.shadow}` }]}>
        <View style={styles.barInner}>
          <View style={styles.flex} accessibilityLiveRegion="polite">
            <Text style={[appFont(17, 'bold'), { color: c.ink }]}>
              {count === 1 ? t('plan.selectedOne') : t('plan.selectedMany', { n: count })}
            </Text>
            {chapters > 0 && <Text style={[appFont(13), { color: c.secondary }]}>{t('plan.chaptersExplain', { n: chapters })}</Text>}
          </View>
          <HomeActionButton title={t(isEditing ? 'plan.save' : 'plan.create')} onPress={save} disabled={count === 0} />
        </View>
      </View>
    </Animated.View>
  );
}

/** Vorlagenkarte (Mathe 1 / Mathe 2); ausgewählt blau mit gelbem Haken. */
function TemplateCard({ template, isSelected, onPress }: { template: PlanTemplate; isSelected: boolean; onPress: () => void }) {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const count = templateTopicIds(template, courses).size;
  return (
    <PressableScale
      accessibilityRole="radio"
      accessibilityState={{ checked: isSelected }}
      onPress={onPress}
      style={[
        styles.templateCard,
        isSelected
          ? { boxShadow: `0 6px 12px ${withAlpha(c.accent, 0.3)}` }
          : { backgroundColor: c.card, borderColor: c.border, borderWidth: 1, boxShadow: `0 4px 10px ${c.shadow}` },
      ]}>
      {isSelected && <PlanGradientFill radius={20} />}
      <View style={styles.templateTop}>
        <View style={[styles.numeral, { backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.2)' : c.glyphBlue }]}>
          <Text style={[serifItalic(20), styles.upright, styles.white]} allowFontScaling={false}>
            {template.numeral}
          </Text>
        </View>
        {isSelected && (
          <View style={[styles.checkCircle, { backgroundColor: c.yellow }]}>
            <Icon name={icons.check} size={13} color={c.navy} />
          </View>
        )}
      </View>
      <Text
        style={[appFont(18, 'bold'), styles.top12, { color: isSelected ? '#FFFFFF' : c.ink }]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}>
        {template.title[lang]}
      </Text>
      <Text style={[appFont(13, 'medium'), styles.top3, { color: isSelected ? 'rgba(255, 255, 255, 0.9)' : c.secondary }]} numberOfLines={3}>
        {t('plan.templateMeta', { subtitle: template.subtitle[lang], n: count })}
      </Text>
    </PressableScale>
  );
}

function Chip({ title, isSelected, onPress }: { title: string; isSelected: boolean; onPress: () => void }) {
  const c = useHomeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        { backgroundColor: isSelected ? c.accent : c.chipFill, borderColor: isSelected ? c.accent : c.border, opacity: pressed ? 0.8 : 1 },
      ]}>
      <Text style={[appFont(15, 'semibold'), { color: isSelected ? '#FFFFFF' : c.ink }]}>{title}</Text>
    </Pressable>
  );
}

/** Auswählbare Themenzeile mit Kästchen und Kapitelanzahl. */
function TopicSelectRow({ topic, isSelected, onPress }: { topic: TopicEntry; isSelected: boolean; onPress: () => void }) {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const chapters = chaptersOf(topic, lang);
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: isSelected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.selectRow,
        {
          backgroundColor: isSelected ? c.selectedFill : c.card,
          borderColor: isSelected ? c.accent : c.border,
          borderWidth: isSelected ? 1.5 : 1,
          boxShadow: isSelected ? undefined : `0 2px 6px ${c.shadow}`,
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      <View style={[styles.checkbox, isSelected ? { backgroundColor: c.accent, borderColor: c.accent } : { borderColor: c.tertiary }]}>
        {isSelected && <Icon name={icons.check} size={13} color="#FFFFFF" />}
      </View>
      <View style={styles.flexText}>
        <Text style={[appFont(16, 'bold'), { color: c.ink }]}>{topic.title[lang]}</Text>
        <Text style={[appFont(13.5), { color: c.secondary }]} numberOfLines={2}>
          {topic.description[lang]}
        </Text>
      </View>
      {chapters !== undefined && <Text style={[appFont(12.5, 'semibold'), { color: c.secondary }]}>{t('plan.chapters', { n: chapters })}</Text>}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// Übersicht

function Overview({ onEdit }: { onEdit: () => void }) {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const plan = useLearningPlan();
  const topics = (plan?.selectedTopicIds ?? []).map((id) => findTopic(id)?.topic).filter((topic): topic is TopicEntry => !!topic);
  const progress = topicProgress(plan);
  const lessons = useLessonProgress();
  const module = plan?.module;
  const missing = planMissingTopics(plan);
  const nextId = nextTopicId(plan);
  const chapters = chapterTotal(topics, lang);
  const title = findTemplate(plan?.templateId)?.title[lang] ?? module?.title ?? t('plan.yourPlan');

  /** Lange drücken: als erledigt bzw. offen markieren (contextMenu). */
  const markMenu = (topic: TopicEntry, done: boolean) =>
    Alert.alert(topic.title[lang], undefined, [
      { text: t('plan.cancel'), style: 'cancel' },
      { text: t(done ? 'plan.markOpen' : 'plan.markDone'), onPress: () => {
          if (!done) haptics.success();
          setLessonCompleted(lang, topic.id, !done);
        },
      },
    ]);

  return (
    <Animated.View entering={FadeIn.duration(250)} style={styles.flex}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.overviewScroll}>
        <HomeHeader top={12} bottom={24}>
          <View style={styles.headTop}>
            <HomePill title={t('plan.home')} onPress={goBack} />
            <HomePill title={t('plan.editTopics')} icon={icons.pencil} onPress={onEdit} />
          </View>
          <Text style={[appFont(14, 'semibold'), styles.kicker, { color: c.secondary }]}>{module ? [module.university, module.lecturer].filter(Boolean).join(' · ') : t('home.title')}</Text>
          <Text style={[displayFont(module ? 30 : 36), styles.title, { color: c.ink }]} accessibilityRole="header">
            {title}
          </Text>
          <HomeCard radius={20} style={styles.progressCard}>
            <View style={styles.sectionHead}>
              <Text style={[appFont(16, 'bold'), styles.shrink, { color: c.ink }]}>
                {t('plan.progress', { done: progress.completed, total: progress.total })}
              </Text>
              {chapters > 0 && <Text style={[appFont(13, 'semibold'), { color: c.secondary }]}>{t('plan.chapters', { n: chapters })}</Text>}
            </View>
            <SegmentedProgressBar completed={progress.completed} total={progress.total} partial={nextTopicPartial(plan, lang, lessons)} />
          </HomeCard>
        </HomeHeader>

        <HomeColumn style={styles.overviewBody}>
          {topics.length > 0 && (
            <View style={[styles.sectionHead, styles.inset]}>
              <Text style={[appFont(22, 'bold'), { color: c.ink }]} accessibilityRole="header">
                {t('home.topics')}
              </Text>
              <Text style={[appFont(13, 'semibold'), { color: c.secondary }]}>{t('plan.topicCount', { n: topics.length })}</Text>
            </View>
          )}
          {topics.map((topic, index) => {
            const done = isTopicCompleted(plan, topic.id);
            return (
              <PlanTopicRow
                key={topic.id}
                number={index + 1}
                topic={topic}
                isCompleted={done}
                isNext={topic.id === nextId}
                isRefresher={!!plan && isRefresherTopic(plan, topic.id)}
                wasDoneBefore={wasCompletedBefore(plan, topic.id)}
                lesson={lessonStatus(topic.id, lang, lessons)}
                onPress={() => router.push({ pathname: '/lesson/[topicId]', params: { topicId: topic.id } })}
                onLongPress={() => markMenu(topic, done)}
              />
            );
          })}
          {missing.length > 0 && <UpcomingSection topics={missing} isFirst={topics.length === 0} />}
        </HomeColumn>
      </ScrollView>
    </Animated.View>
  );
}

/** Themen des Moduls, zu denen es noch keine Lektion gibt. */
function UpcomingSection({ topics, isFirst }: { topics: CurriculumTopic[]; isFirst: boolean }) {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  return (
    <View style={[styles.upcoming, !isFirst && styles.top18]}>
      <View style={[styles.inset, styles.upcomingHead]}>
        <View style={styles.sectionHead}>
          <Text style={[appFont(22, 'bold'), { color: c.ink }]} accessibilityRole="header">
            {t('plan.later')}
          </Text>
          <Text style={[appFont(13, 'semibold'), { color: c.secondary }]}>
            {topics.length === 1 ? t('plan.topicCountOne') : t('plan.topicCount', { n: topics.length })}
          </Text>
        </View>
        <Text style={[appFont(14), { color: c.secondary }]}>{t('plan.laterText')}</Text>
      </View>
      <HomeCard radius={22}>
        {topics.map((topic, index) => (
          <View key={topic.id}>
            {index > 0 && <View style={[styles.divider, { backgroundColor: c.border }]} />}
            <View style={styles.upcomingRow} accessible>
              <View style={[styles.clock, { backgroundColor: c.background }]}>
                <Icon name={icons.clockOutline} size={15} color={c.secondary} />
              </View>
              <Text style={[appFont(15.5, 'semibold'), styles.flex, { color: c.secondary }]}>{topic[lang]}</Text>
            </View>
          </View>
        ))}
      </HomeCard>
    </View>
  );
}

/** Zeile der Plan-Übersicht: Nummer, Bereich, Titel, Kapitel. */
function PlanTopicRow({
  number,
  topic,
  isCompleted,
  isNext,
  isRefresher,
  wasDoneBefore,
  lesson,
  onPress,
  onLongPress,
}: {
  number: number;
  topic: TopicEntry;
  isCompleted: boolean;
  isNext: boolean;
  isRefresher: boolean;
  /** In UniMathe 1.0 abgehakt, zählt hier nicht mit */
  wasDoneBefore: boolean;
  lesson: LessonStatus | undefined;
  onPress: () => void;
  onLongPress: () => void;
}) {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  // Mit zwei Schildchen bleibt für den Kursnamen kein Platz.
  const area = isNext && isRefresher ? undefined : courseShortTitle(courseIdOf(topic.id), lang);
  const started = !isCompleted && lesson?.isInProgress ? lesson : undefined;
  const chapters = chaptersOf(topic, lang);
  const meta = isCompleted
    ? t('plan.completed')
    : started
      ? t('plan.stepsSeen', { done: started.completedCount, total: started.total, percent: Math.round(started.fraction * 100) })
      : chapters !== undefined
      ? `${t('plan.chapters', { n: chapters })} · ${t('plan.kind')}`
      : t('plan.kind');

  const badge = isCompleted ? (
    <View style={[styles.badge, { backgroundColor: c.success }]}>
      <Icon name={icons.check} size={18} color="#FFFFFF" />
    </View>
  ) : isNext ? (
    <View style={[styles.badge, { boxShadow: `0 4px 10px ${withAlpha(c.accent, 0.45)}` }]}>
      <PlanGradientFill radius={13} />
      <Text style={[appFont(18, 'bold'), styles.white]}>{number}</Text>
    </View>
  ) : (
    <View style={[styles.badge, { backgroundColor: c.accentSoft }]}>
      <Text style={[appFont(18, 'bold'), { color: c.accentText }]}>{number}</Text>
    </View>
  );

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${number}. ${topic.title[lang]}, ${meta}${isNext ? `, ${t('plan.upNext')}` : ''}${isRefresher ? `, ${t('plan.refresher')}` : ''}${wasDoneBefore ? `, ${t('plan.doneBefore')}` : ''}`}
      accessibilityHint={t(isCompleted ? 'plan.markOpen' : 'plan.markDone')}
      accessibilityActions={[{ name: 'longpress', label: t(isCompleted ? 'plan.markOpen' : 'plan.markDone') }]}
      onAccessibilityAction={onLongPress}
      onPress={onPress}
      onLongPress={onLongPress}>
      <HomeCard radius={22} style={[styles.planRow, isCompleted && styles.faded]}>
        {badge}
        <View style={styles.flexText}>
          <View style={styles.rowMeta}>
            {area && <Text style={[appFont(12.5, 'bold'), { color: c.accentText }]}>{area}</Text>}
            {isNext && (
              <Text style={[appFont(11, 'bold'), styles.nextPill, { color: c.navy, backgroundColor: c.yellow }]}>{t('plan.upNext')}</Text>
            )}
            {isRefresher && (
              <Text style={[appFont(11, 'bold'), styles.nextPill, { color: c.accentText, backgroundColor: c.accentSoft }]}>{t('plan.refresher')}</Text>
            )}
          </View>
          <Text style={[appFont(17, 'bold'), { color: c.ink }]}>{topic.title[lang]}</Text>
          <Text style={[appFont(13), { color: c.secondary }]} numberOfLines={1}>
            {meta}
          </Text>
          {wasDoneBefore && (
            <View style={styles.doneBefore}>
              <Icon name={icons.check} size={13} color={c.accentText} />
              <Text style={[appFont(12.5, 'semibold'), styles.shrink, { color: c.accentText }]} numberOfLines={1}>
                {t('plan.doneBefore')}
              </Text>
            </View>
          )}
          {started && (
            <View style={styles.top5}>
              <SegmentedProgressBar completed={0} total={1} height={4} partial={started.fraction} />
            </View>
          )}
        </View>
        <View style={[styles.chevron, { backgroundColor: c.background }]}>
          <Icon name={icons.chevronRight} size={13} color={c.secondary} />
        </View>
      </HomeCard>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  flexText: { flex: 1, gap: 2 },
  shrink: { flexShrink: 1 },
  white: { color: '#FFFFFF' },
  upright: { fontStyle: 'normal' },
  top3: { marginTop: 3 },
  top5: { marginTop: 5 },
  top12: { marginTop: 12 },
  top18: { marginTop: 18 },
  inset: { paddingHorizontal: 4 },
  headTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  kicker: { marginTop: 26 },
  title: { marginTop: 4 },
  description: { marginTop: 8 },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 },
  templates: { marginTop: 26, gap: 12 },
  templateRow: { flexDirection: 'row', gap: 10 },
  templateCard: { flex: 1, minHeight: 138, padding: 14, borderRadius: 20 },
  templateTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  numeral: { width: 40, height: 40, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  checkCircle: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  orPick: { marginTop: 30 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  chip: { height: 38, paddingHorizontal: 16, borderRadius: 19, borderWidth: 1, justifyContent: 'center' },
  area: { marginTop: 26, gap: 10 },
  areaHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 4 },
  selectRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 13, borderRadius: 18 },
  checkbox: { width: 24, height: 24, borderRadius: 7, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  delete: { marginTop: 28, height: 44, alignItems: 'center', justifyContent: 'center' },
  bar: { position: 'absolute', left: 0, right: 0, bottom: 0, borderTopLeftRadius: 26, borderTopRightRadius: 26, paddingTop: 14 },
  barInner: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, width: '100%', maxWidth: 760, alignSelf: 'center' },
  progressCard: { marginTop: 18, padding: 16, gap: 12 },
  overviewScroll: { paddingBottom: 120 },
  overviewBody: { paddingTop: 24, gap: 12 },
  planRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 },
  faded: { opacity: 0.75 },
  badge: { width: 46, height: 46, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  rowMeta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  nextPill: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 9, overflow: 'hidden' },
  doneBefore: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  upcoming: { gap: 12 },
  upcomingHead: { gap: 4 },
  upcomingRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 14, paddingVertical: 11 },
  clock: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  divider: { height: StyleSheet.hairlineWidth, marginLeft: 60 },
  chevron: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
});
