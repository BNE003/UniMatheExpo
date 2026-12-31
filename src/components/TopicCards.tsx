/**
 * Karten der Themenseite (Views/SubTopicsView.swift, PreparedTopicCard in CourseOverviewView.swift):
 * „Lernen“, „Aus UniMathe 1.0“, die kleinen Kacheln und der Hinweis auf eine Lektion, die noch folgt.
 */
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { icons, type IconName } from '@/content/icons';
import type { CatalogTile } from '@/content/types';
import { catalogTile, plainText } from '@/domain/catalog';
import { curriculumTopic } from '@/domain/curriculum';
import type { LessonStatus } from '@/domain/lessonProgress';
import { CourseIllustration, TileFormula } from '@/features/course/graphics';
import { DoneMark, SectionSurface, TileArrow, TileButton, useCardWidth } from '@/features/course/ui';
import { useLang, useT } from '@/i18n';
import { setLessonCompleted, useEarlierLesson, useKnownChapters, useLessonStatus } from '@/storage/lessonProgress';
import { useCourseColors, useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont, withAlpha } from '@/theme/tokens';

import { HomeActionButton, HomeCard, SegmentedProgressBar } from './home';
import { Icon, PressableScale } from './ui';

const archiveIcon: IconName = { ios: 'archivebox', android: 'inventory_2' };

/** Große Karte „Lernen“ – öffnet die Schritt-für-Schritt-Erklärung (LearnHeroCard). */
export function LearnHeroCard({ illustration, progress, onPress }: { illustration?: string; progress?: LessonStatus; onPress: () => void }) {
  const c = useHomeColors();
  const t = useT();
  const { fontScale } = useWindowDimensions();
  const drawing = Math.min(160, useCardWidth() * 0.46);
  const inProgress = progress?.isInProgress && progress.total > 0 ? progress : undefined;
  const completed = progress?.isCompleted === true;
  const button = t(inProgress ? 'topic.learn.resume' : completed ? 'topic.learn.again' : 'topic.learn.cta');
  const steps = inProgress && t('topic.learn.steps', { done: inProgress.completedCount, total: inProgress.total });
  const state = steps ?? (completed ? t('course.done') : null);
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={[t('topic.learn.title'), t('topic.learn.subtitle'), state, button].filter(Boolean).join(', ')}
      onPress={onPress}>
      <SectionSurface style={styles.hero}>
        <View style={styles.heroHead}>
          <Text style={[displayFont(28), styles.heroTitle, { color: c.ink }]}>{t('topic.learn.title')}</Text>
          {illustration && fontScale < 1.5 && <CourseIllustration name={illustration} width={drawing} />}
        </View>
        <Text style={[appFont(15), { color: c.secondary }]}>{t('topic.learn.subtitle')}</Text>
        {inProgress ? (
          <View style={styles.heroProgress}>
            <View style={styles.between}>
              <Text style={[appFont(13, 'semibold'), { color: c.secondary }]}>{steps}</Text>
              <Text style={[appFont(13, 'semibold'), { color: c.secondary }]}>{Math.round(inProgress.fraction * 100)} %</Text>
            </View>
            <SegmentedProgressBar completed={0} total={1} partial={inProgress.fraction} track={withAlpha(c.accent, 0.2)} />
          </View>
        ) : (
          completed && (
            <View style={styles.done}>
              <DoneMark />
              <Text style={[appFont(14, 'semibold'), { color: c.ink }]}>{t('course.done')}</Text>
            </View>
          )
        )}
        <HomeActionButton title={button} />
      </SectionSurface>
    </PressableScale>
  );
}

/** Kleine Kachel (Zusammenfassung / Übungen). */
export function TopicActionTile({ icon, title, subtitle, onPress }: { icon: IconName; title: string; subtitle: string; onPress: () => void }) {
  const c = useHomeColors();
  const p = useCourseColors();
  return (
    <TileButton accessibilityLabel={`${title}, ${subtitle}`} onPress={onPress} style={styles.flex}>
      <View style={styles.tile}>
        <View style={styles.between}>
          <Icon name={icon} size={24} color={p.formula} />
          <TileArrow />
        </View>
        <View style={styles.tileText}>
          <Text style={[appFont(15, 'bold'), { color: c.ink }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>
            {title}
          </Text>
          <Text style={[appFont(13), { color: c.secondary }]}>{subtitle}</Text>
        </View>
      </View>
    </TileButton>
  );
}

/**
 * Was der Nutzer zu diesem Thema aus UniMathe 1.0 mitbringt; fehlt, wenn es nichts zu sagen gibt.
 * Der alte Stand zählt nicht in den neuen; wer den Stoff kann, hakt das Thema hier selbst ab.
 */
export function EarlierProgressCard({ topicId }: { topicId: string }) {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const earlier = useEarlierLesson(topicId);
  const known = useKnownChapters(topicId).length;
  const completed = useLessonStatus(topicId)?.isCompleted === true;
  if (!earlier) return null;

  const title = plainText(earlier.title, lang);
  const { entry } = earlier;
  const before = entry.isCompleted
    ? t('topic.earlier.completed', { title })
    : t('topic.earlier.reached', { title, step: entry.furthestStep + 1, total: entry.total });
  const since = known > 0 ? t('topic.earlier.known', { known, count: catalogTile(topicId)?.chapters.length ?? known }) : t('topic.earlier.rewritten');

  const action = (label: string, icon: IconName, onPress: () => void) => (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.action, pressed && styles.pressed]}>
      <Icon name={icon} size={20} color={c.accentText} />
      <Text style={[appFont(14, 'semibold'), styles.flex, { color: c.accentText }]}>{label}</Text>
    </Pressable>
  );
  return (
    <HomeCard radius={22} style={styles.earlier}>
      <Text style={[appFont(15, 'bold'), { color: c.ink }]} accessibilityRole="header">
        {t('topic.earlier.title')}
      </Text>
      <Text style={[appFont(14), { color: c.secondary }]}>{`${before} ${since}`}</Text>
      <View>
        {earlier.isArchived &&
          action(t('topic.earlier.open'), archiveIcon, () =>
            router.push({ pathname: '/lesson/[topicId]', params: { topicId: earlier.topicId, archive: '1' } }),
          )}
        {action(t(completed ? 'topic.earlier.markOpen' : 'topic.earlier.markDone'), completed ? icons.undo : icons.finish, () =>
          setLessonCompleted(lang, topicId, !completed),
        )}
      </View>
    </HomeCard>
  );
}

/** Seite einer Kachel, deren Lektion noch entsteht: was sie behandeln wird. */
export function PreparedTopicCard({ tile }: { tile: CatalogTile }) {
  const c = useHomeColors();
  const p = useCourseColors();
  const lang = useLang();
  const t = useT();
  return (
    <View style={[styles.prepared, { backgroundColor: p.tile, borderColor: p.sectionBorder }]}>
      <TileFormula tileId={tile.id} color={p.formula} />
      <View style={styles.preparedText}>
        <Text style={[appFont(20, 'bold'), { color: c.ink }]}>{t('topic.prepared.title')}</Text>
        <Text style={[appFont(15), { color: c.secondary }]}>{t('topic.prepared.text')}</Text>
      </View>
      {tile.topicIds.map((id) => {
        const topic = curriculumTopic(id);
        return (
          topic && (
            <View key={id} style={styles.done}>
              <Icon name={icons.clockOutline} size={18} color={c.ink} />
              <Text style={[appFont(15, 'semibold'), styles.flex, { color: c.ink }]}>{topic[lang]}</Text>
            </View>
          )
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  pressed: { opacity: 0.6 },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  hero: { padding: 16, gap: 14 },
  heroHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  heroTitle: { flex: 1, letterSpacing: -0.5 },
  heroProgress: { gap: 8 },
  done: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tile: { flexGrow: 1, minHeight: 130, padding: 14, justifyContent: 'space-between', gap: 20 },
  tileText: { gap: 4 },
  earlier: { padding: 16, paddingBottom: 6, gap: 10 },
  action: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48 },
  prepared: { padding: 20, gap: 14, borderRadius: 22, borderWidth: 1 },
  preparedText: { gap: 6 },
});
