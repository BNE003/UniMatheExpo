/**
 * Klausurenliste im Prüfungsmodus (ÜbungsklausurenView.swift): Filter-Chips Alle · Mathe 1 · Mathe 2 ·
 * Themenbereiche, eine große Karte (wischen blättert) und darunter weitere Klausuren.
 * Alle Klausuren sind frei zugänglich.
 */
import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, G, LinearGradient, Mask, Path, Rect, Stop } from 'react-native-svg';

import { ExamCircleButton, ExamGlyphBadge, serifItalic } from '@/components/exam';
import { useTabBarInset } from '@/components/FloatingTabBar';
import { Icon, PressableScale, StatusBarScrim } from '@/components/ui';
import { icons } from '@/content/icons';
import { manifest } from '@/content/load';
import type { ExamEntry } from '@/content/types';
import {
  CATEGORY_FORMULA,
  CATEGORY_GLYPH,
  availableFilters,
  examCategory,
  filterIncludes,
  filterTitle,
  initialSelection,
  parseFilter,
  type ExamFilter,
} from '@/domain/examCatalog';
import { useLang, useT } from '@/i18n';
import { loadExamKey } from '@/storage/onboarding';
import {
  isInitialExamSelectionApplied,
  loadExamFilter,
  markInitialExamSelectionApplied,
  saveExamFilter,
} from '@/storage/exams';
import { examPalettes, useExamColors } from '@/theme/examStyle';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont, displayFont, withAlpha } from '@/theme/tokens';

const KEYS = manifest.exams.map((e) => e.key);

/** Gespeicherter Filter; beim allerersten Öffnen passend zum Onboarding-Fach. */
function initialState(): { filter: ExamFilter; index: number } {
  if (!isInitialExamSelectionApplied()) {
    markInitialExamSelectionApplied();
    const selection = initialSelection(KEYS, loadExamKey());
    if (selection) {
      saveExamFilter(selection.filter);
      return selection;
    }
  }
  return { filter: parseFilter(loadExamFilter()), index: 0 };
}

const openExam = (exam: ExamEntry) => router.push({ pathname: '/exam/[examKey]', params: { examKey: exam.key } });

export default function ExamsScreen() {
  const c = useExamColors();
  const lang = useLang();
  const t = useT();
  const insets = useSafeAreaInsets();
  const tabBarInset = useTabBarInset();
  const { width } = useWindowDimensions();
  const wide = width >= 700;

  const [initial] = useState(initialState);
  const [filter, setFilterState] = useState<ExamFilter>(initial.filter);
  const [featuredIndex, setFeaturedIndex] = useState(initial.index);
  const [showAllMore, setShowAllMore] = useState(false);
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');

  const filters = useMemo(() => availableFilters(KEYS), []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return manifest.exams.filter(
      (exam) =>
        filterIncludes(filter, exam.key) &&
        (!q || exam.title[lang].toLowerCase().includes(q) || exam.subtitle[lang].toLowerCase().includes(q)),
    );
  }, [filter, query, lang]);

  const total = filtered.length;
  const position = Math.min(featuredIndex, Math.max(total - 1, 0));
  const stepFeatured = useCallback(
    (step: 1 | -1) => setFeaturedIndex((i) => (Math.min(i, total - 1) + step + total) % total),
    [total],
  );
  const featured = filtered[position];
  const others = featured ? filtered.filter((e) => e.key !== featured.key) : [];
  const more = showAllMore ? others : others.slice(0, 3);

  const selectFilter = (next: ExamFilter) => {
    setFilterState(next);
    saveExamFilter(next);
    setFeaturedIndex(0);
    setShowAllMore(false);
  };

  const toggleSearch = () => {
    setSearching((s) => !s);
    setQuery('');
    setFeaturedIndex(0);
  };

  return (
    <View style={[styles.flex, { backgroundColor: c.background }]}>
      {/* Großer, dezenter Kreis oben rechts */}
      <View
        pointerEvents="none"
        style={[
          styles.orb,
          { width: width * 1.1, height: width * 1.1, borderRadius: width * 0.55, left: width * 0.45, top: -width * 0.55, backgroundColor: c.backgroundOrb },
        ]}
      />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 20, paddingBottom: tabBarInset + 40 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.column}>
          {/* Kopf */}
          <View style={styles.headerRow}>
            <Text style={[appFont(13, 'semibold'), styles.kicker, { color: c.secondary }]}>{t('exams.mode')}</Text>
            <ExamCircleButton icon={searching ? icons.close : icons.search} label={t('exams.searchToggle')} onPress={toggleSearch} />
          </View>
          <Text style={[displayFont(wide ? 48 : 40), styles.title, { color: c.ink }]} accessibilityRole="header">
            {t('exams.title')}
          </Text>
          {searching && (
            <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(150)} style={[styles.search, { backgroundColor: c.card, borderColor: c.border }]}>
              <Icon name={icons.search} size={16} color={c.tertiary} />
              <TextInput
                autoFocus
                value={query}
                onChangeText={(text) => {
                  setQuery(text);
                  setFeaturedIndex(0);
                }}
                placeholder={t('exams.search')}
                placeholderTextColor={c.tertiary}
                returnKeyType="search"
                style={[appFont(16), styles.searchInput, { color: c.ink }]}
              />
            </Animated.View>
          )}

          {/* Filter */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.chipScroller}
            contentContainerStyle={styles.chips}
            accessibilityRole="tablist"
            accessibilityLabel={t('exams.filterLabel')}>
            {filters.map((f) => {
              const selected = f === filter;
              return (
                <Pressable
                  key={f}
                  accessibilityRole="tab"
                  accessibilityState={{ selected }}
                  onPress={() => selectFilter(f)}
                  style={[
                    styles.chip,
                    { backgroundColor: selected ? c.accent : c.chipFill, borderColor: selected ? 'transparent' : c.border },
                  ]}>
                  <Text style={[appFont(15, 'semibold'), { color: selected ? '#FFFFFF' : c.ink }]}>{filterTitle(f, lang)}</Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {featured ? (
            <>
              <FeaturedCard
                exam={featured}
                position={position}
                total={total}
                onStep={stepFeatured}
              />
              {more.length > 0 && (
                <View style={styles.moreSection}>
                  <View style={styles.moreHead}>
                    <Text style={[appFont(20, 'bold'), { color: c.ink }]} accessibilityRole="header">
                      {t('exams.more')}
                    </Text>
                    {total > 4 && (
                      <Pressable accessibilityRole="button" hitSlop={8} onPress={() => setShowAllMore((s) => !s)}>
                        <Text style={[appFont(16, 'semibold'), { color: c.accentText }]}>
                          {t(showAllMore ? 'exams.showLess' : 'exams.showAll')}
                        </Text>
                      </Pressable>
                    )}
                  </View>
                  {more.map((exam) => (
                    <ExamRow key={exam.key} exam={exam} />
                  ))}
                </View>
              )}
            </>
          ) : (
            <View style={styles.empty}>
              <Icon name={icons.searchEmpty} size={34} color={c.tertiary} />
              <Text style={[appFont(16, 'semibold'), { color: c.secondary }]}>{t('exams.empty')}</Text>
            </View>
          )}
        </View>
      </ScrollView>
      <StatusBarScrim color={c.background} />
    </View>
  );
}

/** Große dunkle Karte der gewählten Klausur; seitliches Wischen blättert. */
function FeaturedCard({ exam, position, total, onStep }: { exam: ExamEntry; position: number; total: number; onStep: (step: 1 | -1) => void }) {
  const { scheme } = useTheme();
  const lang = useLang();
  const t = useT();
  const c = examPalettes[scheme];
  const dark = examPalettes.dark;
  const category = examCategory(exam.key);

  // PanResponder: nur deutlich waagrechte Bewegungen übernehmen, senkrechtes Scrollen bleibt bei der Liste.
  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => total > 1 && Math.abs(g.dx) > 24 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
        onPanResponderTerminationRequest: () => false,
        onPanResponderRelease: (_, g) => {
          if (Math.abs(g.dx) > 24) onStep(g.dx < 0 ? 1 : -1);
        },
      }),
    [total, onStep],
  );

  return (
    <View
      {...pan.panHandlers}
      accessibilityHint={total > 1 ? t('exams.swipeHint') : undefined}
      style={[
        styles.featured,
        {
          backgroundColor: c.featured,
          borderColor: scheme === 'dark' ? 'rgba(255,255,255,0.1)' : 'transparent',
          boxShadow: `0 10px 18px rgba(0, 0, 0, ${scheme === 'dark' ? 0.35 : 0.18})`,
        },
      ]}>
      <FeaturedArt background={c.featured} accent={dark.accent} />
      <Animated.View key={exam.key} entering={FadeIn.duration(250)}>
        <View style={styles.featuredTop}>
          <ExamGlyphBadge glyph={CATEGORY_GLYPH[category]} size={48} accent={dark.accent} />
          <Text style={[appFont(13, 'semibold'), styles.counter]}>
            {String(position + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </Text>
        </View>
        <Text style={[serifItalic(17), styles.formula]} numberOfLines={1}>
          {CATEGORY_FORMULA[category]}
        </Text>
        <Text style={[appFont(28, 'bold'), styles.featuredTitle]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
          {exam.title[lang]}
        </Text>
        <Text style={[appFont(15), styles.featuredSubtitle]} numberOfLines={2}>
          {exam.subtitle[lang]}
        </Text>
        <View style={styles.stats}>
          <FeaturedStat value={exam.durationMinutes} label={t('exams.minutes')} />
          <View style={styles.statDivider} />
          <FeaturedStat value={exam.questions} label={t('exam.questions')} />
        </View>
        <PressableScale
          accessibilityRole="button"
          onPress={() => openExam(exam)}
          style={[styles.startButton, { backgroundColor: dark.accent, boxShadow: `0 6px 14px ${withAlpha(dark.accent, 0.45)}` }]}>
          <Text style={[appFont(17, 'semibold'), styles.white]}>{t('exams.start')}</Text>
          <Icon name={icons.forward} size={16} color="#FFFFFF" />
        </PressableScale>
      </Animated.View>
    </View>
  );
}

/** Rasterpapier mit Kurve oben rechts, zur Mitte hin ausgeblendet. */
function FeaturedArt({ background, accent }: { background: string; accent: string }) {
  const w = 230;
  const h = 170;
  const p = (x: number, y: number) => `${(x * w).toFixed(1)},${(y * h).toFixed(1)}`;
  const curve =
    `M ${p(0, 0.92)} C ${p(0.14, 0.78)} ${p(0.24, 0.4)} ${p(0.34, 0.4)} ` +
    `C ${p(0.46, 0.4)} ${p(0.56, 0.76)} ${p(0.68, 0.72)} ` +
    `C ${p(0.82, 0.68)} ${p(0.92, 0.3)} ${p(1, 0.05)}`;
  return (
    <View pointerEvents="none" style={[styles.art, { width: w, height: h }]}>
      <Svg width={w} height={h}>
        <Defs>
          <LinearGradient id="featuredFade" x1="1" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#FFFFFF" stopOpacity={1} />
            <Stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
          </LinearGradient>
          <Mask id="featuredMask" x="0" y="0" width={w} height={h} maskUnits="userSpaceOnUse">
            <Rect x="0" y="0" width={w} height={h} fill="url(#featuredFade)" />
          </Mask>
        </Defs>
        <G mask="url(#featuredMask)">
          {Array.from({ length: Math.floor(w / 24) + 1 }, (_, i) => (
            <Path key={`v${i}`} d={`M ${i * 24} 0 V ${h}`} stroke="rgba(255,255,255,0.07)" strokeWidth={1} />
          ))}
          {Array.from({ length: Math.floor(h / 24) + 1 }, (_, i) => (
            <Path key={`h${i}`} d={`M 0 ${i * 24} H ${w}`} stroke="rgba(255,255,255,0.07)" strokeWidth={1} />
          ))}
          <Path d={curve} fill="none" stroke={accent} strokeWidth={2} strokeLinecap="round" />
          <Circle cx={0.34 * w} cy={0.4 * h} r={5} fill={background} stroke={accent} strokeWidth={2} />
        </G>
      </Svg>
    </View>
  );
}

function FeaturedStat({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={[appFont(26, 'bold'), styles.white]}>{value}</Text>
      <Text style={[appFont(13), styles.statLabel]}>{label}</Text>
    </View>
  );
}

function ExamRow({ exam }: { exam: ExamEntry }) {
  const c = useExamColors();
  const lang = useLang();
  const t = useT();
  return (
    <PressableScale
      accessibilityRole="button"
      onPress={() => openExam(exam)}
      style={[styles.row, { backgroundColor: c.card, borderColor: c.border, boxShadow: `0 4px 10px ${c.shadow}` }]}>
      <ExamGlyphBadge glyph={CATEGORY_GLYPH[examCategory(exam.key)]} size={52} />
      <View style={styles.rowText}>
        <Text style={[appFont(17, 'bold'), { color: c.ink }]} numberOfLines={1}>
          {exam.title[lang]}
        </Text>
        <Text style={[appFont(14), { color: c.secondary }]} numberOfLines={1}>
          {exam.subtitle[lang]}
        </Text>
        <Text style={[appFont(12), { color: c.tertiary }]}>{t('exams.rowMeta', { min: exam.durationMinutes, n: exam.questions })}</Text>
      </View>
      <Icon name={icons.chevronRight} size={15} color={c.secondary} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  orb: { position: 'absolute' },
  content: { paddingHorizontal: 24 },
  column: { width: '100%', maxWidth: 720, alignSelf: 'center' },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  kicker: { letterSpacing: 1.6 },
  title: { marginTop: 4 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 46,
    paddingHorizontal: 16,
    borderRadius: 23,
    borderWidth: 1,
    marginTop: 16,
  },
  searchInput: { flex: 1, paddingVertical: 0 },
  // Chips reichen bis an den Bildschirmrand
  chipScroller: { marginHorizontal: -24, marginTop: 22, overflow: 'visible' },
  chips: { paddingHorizontal: 24, paddingVertical: 2, gap: 10 },
  chip: { height: 38, paddingHorizontal: 18, borderRadius: 19, borderWidth: 1, justifyContent: 'center' },
  featured: { marginTop: 18, padding: 20, borderRadius: 26, borderWidth: 1, overflow: 'hidden' },
  art: { position: 'absolute', top: 0, right: 0 },
  featuredTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  counter: { color: 'rgba(255,255,255,0.6)', letterSpacing: 1.2, marginTop: 14, fontVariant: ['tabular-nums'] },
  formula: { color: 'rgba(255,255,255,0.62)', marginTop: 26 },
  featuredTitle: { color: '#FFFFFF', marginTop: 4 },
  featuredSubtitle: { color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  stats: { flexDirection: 'row', alignItems: 'center', gap: 20, marginTop: 22 },
  stat: { gap: 2 },
  statLabel: { color: 'rgba(255,255,255,0.65)' },
  statDivider: { width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.16)' },
  startButton: {
    marginTop: 26,
    height: 54,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  moreSection: { marginTop: 34, gap: 12 },
  moreHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 22, borderWidth: 1 },
  rowText: { flex: 1, gap: 3 },
  empty: { alignItems: 'center', gap: 10, marginTop: 40 },
});
