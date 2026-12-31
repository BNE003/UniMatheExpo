/**
 * Zusammenfassung eines Themas (Views/TopicDetailView.swift): blauer Kopf mit vollständigem Titel, darunter
 * eine Karte je Abschnitt auf Rasterpapier.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GridPattern, HomeCard } from '@/components/home';
import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import { findTopic, loadSummary } from '@/content/load';
import { catalogTile } from '@/domain/catalog';
import { topicSummaryHtml } from '@/features/summary/html';
import { GRID_SPACING, HEADER_BLUE, HEADER_GRID, paper } from '@/features/summary/palette';
import { useReviewActivity } from '@/features/review';
import { useLang, useT } from '@/i18n';
import { MathView } from '@/math/MathView';
import { useRendered } from '@/math/useRendered';
import { useHomeColors } from '@/theme/homeStyle';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont, displayFont, withAlpha } from '@/theme/tokens';

export default function SummaryScreen() {
  const { topicId } = useLocalSearchParams<{ topicId: string }>();
  const c = useHomeColors();
  const { scheme } = useTheme();
  const lang = useLang();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  useReviewActivity('reading');

  const summary = loadSummary(lang, topicId);
  // `cardTitle` enthält weiche Trennstellen, lange Wörter brechen dadurch sauber um.
  const title = catalogTile(topicId)?.cardTitle?.[lang] ?? findTopic(topicId)?.topic.title[lang] ?? summary?.title ?? '';
  const html = useMemo(() => (summary?.html ? topicSummaryHtml(summary.html, lang, scheme) : ''), [summary, lang, scheme]);
  const { rendered, onRendered } = useRendered(html);

  return (
    <View style={[styles.flex, { backgroundColor: paper[scheme].background }]}>
      {/* Der Kopf und der Streifen unter der Statusleiste sind in beiden Farbschemata blau. */}
      <StatusBar style="light" />
      <GridPattern color={paper[scheme].grid} spacing={GRID_SPACING} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 48 }}>
        <View style={[styles.header, { paddingTop: insets.top + 6 }]}>
          <GridPattern color={HEADER_GRID} spacing={GRID_SPACING} />
          <View style={styles.column}>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.back()}
              hitSlop={4}
              style={({ pressed }) => [styles.back, { backgroundColor: withAlpha(c.navy, 0.3), opacity: pressed ? 0.7 : 1 }]}>
              <Icon name={icons.chevronLeft} size={15} color="#FFFFFF" />
              <Text style={[appFont(16, 'semibold'), styles.white]}>{t('summary.back')}</Text>
            </Pressable>
            <Text style={[displayFont(width >= 700 ? 42 : 32), styles.title]} accessibilityRole="header">
              {title}
            </Text>
            <Text style={[appFont(15, 'bold'), styles.label, { color: c.navy, backgroundColor: c.yellow }]}>{t('summary.label')}</Text>
          </View>
        </View>

        <View style={[styles.column, styles.content]}>
          {html ? (
            <>
              <MathView html={html} estimatedHeight={800} onRendered={onRendered} />
              {!rendered && <ActivityIndicator color={c.accentText} size="large" style={styles.spinner} />}
            </>
          ) : (
            <HomeCard radius={20} style={styles.plain}>
              <Text style={[appFont(16), styles.plainText, { color: c.ink }]}>{summary?.description ?? t('common.loadError')}</Text>
            </HomeCard>
          )}
        </View>
      </ScrollView>
      {/* Gescrollter Inhalt verschwindet unter der Statusleiste; am Seitenanfang geht der Streifen im Kopf auf. */}
      <View pointerEvents="none" style={[styles.statusBar, { height: insets.top }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    backgroundColor: HEADER_BLUE,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },
  column: { width: '100%', maxWidth: 760, alignSelf: 'center' },
  back: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 8, minHeight: 44, paddingHorizontal: 16, borderRadius: 22 },
  title: { color: '#FFFFFF', letterSpacing: -0.8, marginTop: 16 },
  label: { alignSelf: 'flex-start', marginTop: 10, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 7, overflow: 'hidden' },
  content: { paddingHorizontal: 12, paddingTop: 15 },
  spinner: { position: 'absolute', top: 60, alignSelf: 'center' },
  plain: { padding: 18 },
  plainText: { lineHeight: 24 },
  statusBar: { position: 'absolute', top: 0, left: 0, right: 0, backgroundColor: HEADER_BLUE },
});
