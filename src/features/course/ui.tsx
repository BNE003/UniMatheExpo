/**
 * Bausteine der Kurs- und Themenseite (CourseOverviewView.swift): blauer Kopf mit Raster, gelbes Etikett,
 * Kacheln mit blauer Unterkante und Titel, die nie mitten im Wort umbrechen.
 */
import { useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GridPattern } from '@/components/home';
import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import { courseHeaderBlue, useCourseColors, useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont, withAlpha } from '@/theme/tokens';

import { fitTitle } from './fitTitle';

/** Größte Breite des Inhalts auf Tablets */
export const COURSE_MAX_WIDTH = 760;
const HEADER_PADDING = 16;
const PAGE_PADDING = 12;

/** Breite der Karten auf der Kurs- und Themenseite. */
export function useCardWidth() {
  return Math.min(useWindowDimensions().width, COURSE_MAX_WIDTH) - 2 * PAGE_PADDING;
}

/** Blauer Kopf mit Raster und runder Unterkante; reicht nach oben unter die Statusleiste (CourseHeaderBackdrop). */
export function CourseHeader({ children, bottom = 16 }: { children: ReactNode; bottom?: number }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top + 6, paddingBottom: bottom }]}>
      <GridPattern color="rgba(255, 255, 255, 0.09)" spacing={20} />
      <View style={styles.column}>{children}</View>
    </View>
  );
}

/**
 * Statusleiste einer Seite mit blauem Kopf: Der Streifen bleibt beim Scrollen blau, die Symbole weiß.
 * Als letztes Kind über die ScrollView legen.
 */
export function CourseStatusBar() {
  const insets = useSafeAreaInsets();
  // Nur solange die Seite vorn ist, sonst gälte der Stil auch für die Seiten darüber.
  const focused = useIsFocused();
  return (
    <>
      {focused && <StatusBar style="light" />}
      <View pointerEvents="none" style={[styles.statusBar, { height: insets.top }]} />
    </>
  );
}

/** Zurück-Kapsel im blauen Kopf. */
export function HeaderPill({ title, onPress }: { title: string; onPress: () => void }) {
  const c = useHomeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [styles.pill, { backgroundColor: withAlpha(c.navy, pressed ? 0.5 : 0.3) }]}>
      <Icon name={icons.chevronLeft} size={18} color="#FFFFFF" />
      <Text style={[appFont(16, 'semibold'), styles.white, styles.shrink]} numberOfLines={1}>
        {title}
      </Text>
    </Pressable>
  );
}

/** Gelb hinterlegte Zeile unter dem Seitentitel. */
export function YellowTag({ text, large = false }: { text: string; large?: boolean }) {
  const c = useHomeColors();
  return (
    <View style={[styles.tag, { backgroundColor: c.yellow }]}>
      <Text style={[large ? displayFont(20) : appFont(15, 'bold'), { color: c.navy, letterSpacing: large ? -0.4 : 0 }]}>{text}</Text>
    </View>
  );
}

/** Mittlere Spalte unter dem blauen Kopf. */
export function CourseColumn({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.column, styles.body, style]}>{children}</View>;
}

/** Getönte Karte mit Raster, auf der die Kacheln eines Abschnitts liegen. */
export function SectionSurface({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const p = useCourseColors();
  return (
    <View style={[styles.section, { backgroundColor: p.section, borderColor: p.sectionBorder }]}>
      <GridPattern color={p.sectionGrid} spacing={20} />
      <View style={style}>{children}</View>
    </View>
  );
}

const TILE_EDGE = 3;
const TILE_RADIUS = 16;
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/** Kachel mit fester blauer Unterkante, die beim Tippen einsinkt (CourseTileStyle). */
export function TileButton({
  children,
  accessibilityLabel,
  onPress,
  style,
}: {
  children: ReactNode;
  accessibilityLabel: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const p = useCourseColors();
  const offset = useSharedValue(0);
  const sink = useAnimatedStyle(() => ({ transform: [{ translateY: offset.get() }] }));
  const move = (to: number) => offset.set(withTiming(to, { duration: 120, easing: Easing.out(Easing.quad) }));
  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      // Erst nach kurzer Verzögerung einsinken, damit Kacheln beim Scrollen nicht zucken
      unstable_pressDelay={Platform.OS === 'android' ? 90 : undefined}
      onPress={onPress}
      onPressIn={() => move(TILE_EDGE - 1)}
      onPressOut={() => move(0)}
      style={[styles.tile, style]}>
      <View style={[styles.tileEdge, { backgroundColor: p.tileEdge }]} />
      <Animated.View style={[styles.tileFace, { backgroundColor: p.tile, borderColor: withAlpha(p.tileEdge, 0.5) }, sink]}>{children}</Animated.View>
    </AnimatedPressable>
  );
}

/** Titel einer Kachel oder eines Abschnitts; `width` ist der Platz, den er höchstens hat. */
export function UnbrokenTitle({ title, width, kind }: { title: string; width: number; kind: 'section' | 'tile' }) {
  const c = useHomeColors();
  const { fontScale } = useWindowDimensions();
  const section = kind === 'section';
  const size = section ? 20 : 14;
  const letterSpacing = section ? -0.4 : -0.3;
  const { text, scale } = fitTitle(title, width, { size, weight: section ? 'display' : 'bold', letterSpacing }, fontScale);
  const font = section ? displayFont(size * scale) : appFont(size * scale, 'bold');
  return <Text style={[font, styles.title, { letterSpacing, color: c.ink }]}>{text}</Text>;
}

/** Großer Titel im blauen Kopf; ein zu langes Wort verkleinert die Schrift, statt umzubrechen. */
export function HeaderTitle({ title, size, top }: { title: string; size: number; top: number }) {
  const { width, fontScale } = useWindowDimensions();
  const letterSpacing = -1;
  const available = Math.min(COURSE_MAX_WIDTH, width - 2 * HEADER_PADDING);
  const { text, scale } = fitTitle(title, available, { size, weight: 'display', letterSpacing }, fontScale);
  return (
    <Text style={[displayFont(size * scale), styles.white, { letterSpacing, marginTop: top }]} accessibilityRole="header">
      {text}
    </Text>
  );
}

/** Gelber Haken für ein geschafftes Thema. */
export function DoneMark() {
  const c = useHomeColors();
  return (
    <View style={[styles.done, { backgroundColor: c.yellow }]}>
      <Icon name={icons.check} size={13} color={c.navy} />
    </View>
  );
}

/** Blauer Pfeil; solange die Lektion noch fehlt, eine graue Uhr. */
export function TileArrow({ ready = true }: { ready?: boolean }) {
  const p = useCourseColors();
  const c = useHomeColors();
  return (
    <View style={[styles.arrow, { backgroundColor: ready ? p.arrow : p.background }]}>
      <Icon name={ready ? icons.chevronRight : icons.clockOutline} size={ready ? 17 : 14} color={ready ? '#FFFFFF' : c.secondary} />
    </View>
  );
}

const styles = StyleSheet.create({
  white: { color: '#FFFFFF' },
  shrink: { flexShrink: 1 },
  header: {
    paddingHorizontal: HEADER_PADDING,
    backgroundColor: courseHeaderBlue,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },
  column: { width: '100%', maxWidth: COURSE_MAX_WIDTH, alignSelf: 'center' },
  body: { paddingHorizontal: PAGE_PADDING, paddingTop: 15 },
  statusBar: { position: 'absolute', top: 0, left: 0, right: 0, backgroundColor: courseHeaderBlue },
  pill: { flexDirection: 'row', alignItems: 'center', flexShrink: 1, gap: 6, minHeight: 44, paddingLeft: 12, paddingRight: 16, borderRadius: 22 },
  tag: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 7 },
  section: { borderRadius: 22, borderWidth: 1, overflow: 'hidden' },
  tile: { paddingBottom: TILE_EDGE },
  tileEdge: { position: 'absolute', top: TILE_EDGE, bottom: 0, left: 0, right: 0, borderRadius: TILE_RADIUS },
  tileFace: { flexGrow: 1, borderRadius: TILE_RADIUS, borderWidth: StyleSheet.hairlineWidth },
  title: { includeFontPadding: false },
  done: { width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  arrow: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
