/**
 * Archiv der Lektionen oder Übungen, die mit UniMathe 2.0 durch neue ersetzt wurden (ArchiveView.swift),
 * nach Kursen geordnet. Geöffnet aus den Einstellungen; auf Android für alle frei.
 */
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Pressable, SectionList, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HomeHeader, HomePageBackground, HomePill, SegmentedProgressBar, StatusBarFade, TopicGlyph } from '@/components/home';
import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import type { ArchiveKind, CatalogTile } from '@/content/types';
import { archivedTiles, catalogCourses, plainText } from '@/domain/catalog';
import { isArchiveInProgress, type ArchiveEntry } from '@/domain/lessonProgress';
import { useLang, useT } from '@/i18n';
import { useLessonArchive } from '@/storage/lessonProgress';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont } from '@/theme/tokens';

/** Lektion und Übungen zeigen mit `archive=1` die Fassung vor 2.0. */
function openArchived(kind: ArchiveKind, topicId: string) {
  const params = { topicId, archive: '1' };
  if (kind === 'lessons') router.push({ pathname: '/lesson/[topicId]', params });
  else router.push({ pathname: '/exercises/[topicId]', params });
}

export default function ArchiveScreen() {
  const params = useLocalSearchParams<{ kind: string }>();
  const kind: ArchiveKind = params.kind === 'exercises' ? 'exercises' : 'lessons';
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const archive = useLessonArchive();
  const tiles = archivedTiles(kind, lang);
  const sections = catalogCourses()
    .map((course) => ({ key: course.id, title: plainText(course.title, lang), data: tiles.filter((tile) => tile.course === course.id) }))
    .filter((section) => section.data.length > 0);

  return (
    <View style={styles.flex}>
      <Stack.Screen options={{ headerShown: false }} />
      <HomePageBackground />
      <SectionList
        sections={sections}
        keyExtractor={(tile) => tile.id}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
        ListHeaderComponent={
          <HomeHeader top={12} bottom={24}>
            <HomePill title={t('tab.settings')} onPress={() => router.back()} />
            <Text style={[displayFont(width >= 700 ? 46 : 36), styles.title, { color: c.ink }]} accessibilityRole="header">
              {t(`archive.${kind}.title`)}
            </Text>
            <Text style={[appFont(16), styles.summary, { color: c.secondary }]}>{t(`archive.${kind}.summary`)}</Text>
          </HomeHeader>
        }
        renderSectionHeader={({ section }) => (
          <Text style={[appFont(22, 'bold'), styles.column, styles.sectionTitle, { color: c.ink }]} accessibilityRole="header">
            {section.title}
          </Text>
        )}
        renderItem={({ item, index, section }) => (
          <ArchiveRow
            tile={item}
            entry={kind === 'lessons' ? archive[`${lang}/${item.id}`] : undefined}
            first={index === 0}
            last={index === section.data.length - 1}
            onPress={() => openArchived(kind, item.id)}
          />
        )}
      />
      <StatusBarFade />
    </View>
  );
}

/** Zeile einer Karte; erste und letzte Zeile tragen deren runde Ecken, damit die Liste virtualisiert bleibt. */
function ArchiveRow({
  tile,
  entry,
  first,
  last,
  onPress,
}: {
  tile: CatalogTile;
  entry?: ArchiveEntry;
  first: boolean;
  last: boolean;
  onPress: () => void;
}) {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const title = plainText(tile.title, lang);
  const started = entry && (entry.isCompleted || isArchiveInProgress(entry)) ? entry : undefined;
  const state =
    started && (started.isCompleted ? t('archive.completed') : t('archive.stepOf', { step: started.furthestStep + 1, total: started.total }));
  return (
    <View style={styles.column}>
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }, first && styles.first, last && styles.last]}>
        {!first && <View style={[styles.divider, { backgroundColor: c.border }]} />}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={[title, state].filter(Boolean).join(', ')}
          onPress={onPress}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
          <TopicGlyph topicId={tile.id} icon="function" lang={lang} size={40} />
          <View style={styles.text}>
            <Text style={[appFont(16, 'semibold'), { color: c.ink }]}>{title}</Text>
            {started && (
              <View style={styles.progress}>
                <Text style={[appFont(13, 'medium'), { color: c.secondary }]}>{state}</Text>
                <SegmentedProgressBar
                  completed={started.isCompleted ? 1 : 0}
                  total={1}
                  partial={(started.furthestStep + 1) / Math.max(started.total, 1)}
                  height={4}
                />
              </View>
            )}
          </View>
          <Icon name={icons.chevronRight} size={18} color={c.tertiary} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  title: { marginTop: 22 },
  summary: { marginTop: 8 },
  column: { width: '100%', maxWidth: 760, alignSelf: 'center', paddingHorizontal: 16 },
  sectionTitle: { paddingTop: 24, paddingBottom: 10 },
  card: { borderLeftWidth: 1, borderRightWidth: 1, overflow: 'hidden' },
  first: { borderTopWidth: 1, borderTopLeftRadius: 22, borderTopRightRadius: 22 },
  last: { borderBottomWidth: 1, borderBottomLeftRadius: 22, borderBottomRightRadius: 22 },
  divider: { height: StyleSheet.hairlineWidth, marginLeft: 70 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 12 },
  pressed: { opacity: 0.6 },
  text: { flex: 1, gap: 6 },
  progress: { gap: 5 },
});
