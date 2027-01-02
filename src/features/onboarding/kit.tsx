/**
 * Bausteine des Onboardings (Views/OnboardingStyle.swift): blaues Karoraster, Kopfzeile mit
 * Fortschritt, Seitengerüst mit festem Knopf, Überschriften, gelber Hauptknopf mit hartem
 * dunkelblauem Schatten, Auswahlkarten und das gestaffelte Einblenden.
 */
import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { GridPattern } from '@/components/home';
import { Icon } from '@/components/ui';
import type { IconName } from '@/content/icons';
import type { Lang } from '@/content/types';
import type { OnboardingAnswers } from '@/storage/onboarding';
import { appFont, displayFont } from '@/theme/tokens';

import { tr } from './profile';

/** Farben (OB in OnboardingStyle.swift, gleiche Palette wie die Paywall). */
export const OB = {
  blue: '#2F6BE8',
  blueDark: '#2457C9',
  navy: '#0E1838',
  yellow: '#FCE16D',
  softBlue: '#EAF0FD',
  muted: '#4D5878',
  ring: '#B4BFD8',
  line: '#D5DEF2',
  chipGray: '#EEF1F6',
} as const;

/** Größenstufe wie `geometry.size.height < 700` in Swift. */
export function useLayout() {
  const { width, height } = useWindowDimensions();
  return { width, height, compact: height < 700 };
}

// ---------------------------------------------------------------------------
// Ablauf-Kontext

export interface OnboardingContextValue {
  lang: Lang;
  answers: OnboardingAnswers;
  update: (patch: Partial<OnboardingAnswers>) => void;
  next: () => void;
  t: (de: string, en: string) => string;
}

export const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function useOnboarding(): OnboardingContextValue {
  const value = useContext(OnboardingContext);
  if (!value) throw new Error('useOnboarding außerhalb von OnboardingFlow');
  return value;
}

export const makeT = (lang: Lang) => (de: string, en: string) => tr(lang, de, en);

// ---------------------------------------------------------------------------
// Symbole (SF-Name wie in Swift → Material Symbol für Android)

const ICONS = {
  function: 'functions',
  sum: 'functions',
  'chart.bar': 'bar_chart',
  number: 'tag',
  'chart.line.uptrend.xyaxis': 'trending_up',
  'square.grid.3x3': 'grid_on',
  graduationcap: 'school',
  ellipsis: 'more_horiz',
  bolt: 'bolt',
  calendar: 'calendar_month',
  clock: 'schedule',
  'book.closed': 'book',
  'pencil.line': 'edit_note',
  scope: 'filter_center_focus',
  hourglass: 'hourglass_empty',
  'play.circle': 'play_circle',
  'doc.text.magnifyingglass': 'find_in_page',
  'flag.checkered': 'sports_score',
  timer: 'timer',
  flag: 'flag',
  'checkmark.circle': 'check_circle',
  star: 'star',
  trophy: 'emoji_events',
  'doc.text': 'description',
  lightbulb: 'lightbulb',
  'xmark.circle': 'cancel',
  target: 'track_changes',
  'chevron.left': 'chevron_left',
  'arrow.right': 'arrow_forward',
  checkmark: 'check',
  nosign: 'block',
  creditcard: 'credit_card_off',
  'lock.open': 'lock_open',
  'archivebox.fill': 'archive',
  'arrow.uturn.left': 'undo',
  xmark: 'close',
} as const satisfies Record<string, IconName['android']>;

export type ObIconName = keyof typeof ICONS;

export const obIcon = (name: string): IconName =>
  ({ ios: name, android: ICONS[name as ObIconName] ?? 'functions' }) as IconName;

// ---------------------------------------------------------------------------
// Hintergrund und Kopfzeile

/** Blaues Karoraster (OnboardingGridBackground). */
export function GridBackground() {
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: OB.blue }]} pointerEvents="none">
      <GridPattern color="rgba(255, 255, 255, 0.12)" spacing={26} />
    </View>
  );
}

/** Zurück-Knopf und gelber Fortschrittsbalken (OnboardingHeader). */
export function OnboardingHeader({ progress, showsBack, onBack, lang }: { progress: number; showsBack: boolean; onBack: () => void; lang: Lang }) {
  const fill = useSharedValue(progress);
  useEffect(() => {
    fill.set(withSpring(progress, { damping: 18, stiffness: 140 }));
  }, [progress, fill]);
  const barStyle = useAnimatedStyle(() => ({ width: `${Math.max(0, Math.min(1, fill.get())) * 100}%` }));
  return (
    <View style={styles.header}>
      {showsBack && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={tr(lang, 'Zurück', 'Back')}
          onPress={onBack}
          hitSlop={6}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
          <Icon name={obIcon('chevron.left')} size={20} color="#FFFFFF" />
        </Pressable>
      )}
      <View
        style={styles.track}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={tr(lang, 'Fortschritt', 'Progress')}
        accessibilityValue={{ min: 0, max: 100, now: Math.round(progress * 100) }}>
        <Animated.View style={[styles.bar, barStyle]} />
      </View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Seitengerüst

/** Inhalt (scrollbar oder fest) mit Knopf unten (OnboardingPage). */
export function OnboardingPage({ scrolls = true, children, footer }: { scrolls?: boolean; children: ReactNode; footer: ReactNode }) {
  return (
    <View style={styles.page}>
      {scrolls ? (
        <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} bounces={false}>
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.flex, styles.fixedContent]}>{children}</View>
      )}
      <View style={styles.footer}>{footer}</View>
    </View>
  );
}

/** Überschrift mit Untertitel (OnboardingTitle). */
export function OnboardingTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.titleBlock}>
      <Text style={[displayFont(33), styles.titleText]} accessibilityRole="header">
        {title}
      </Text>
      {subtitle && <Text style={[appFont(16, 'medium'), styles.subtitle]}>{subtitle}</Text>}
    </View>
  );
}

/** Zweizeilige Überschrift, zweite Zeile gelb hinterlegt (OnboardingHighlightTitle). */
export function HighlightTitle({ line1, line2, size = 36 }: { line1: string; line2?: string; size?: number }) {
  const font = [displayFont(size), { letterSpacing: -size * 0.04 }];
  return (
    <View style={styles.highlight} accessible accessibilityRole="header" accessibilityLabel={line2 ? `${line1} ${line2}` : line1}>
      <Text style={[font, styles.white]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>
        {line1}
      </Text>
      {line2 && (
        <View style={styles.highlightLine}>
          <Text style={[font, { color: OB.navy }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>
            {line2}
          </Text>
        </View>
      )}
    </View>
  );
}

/** Fließtext unter einer Überschrift. */
export function Lead({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={style}>
      <Text style={[appFont(16, 'medium'), styles.subtitle]}>{children}</Text>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Karten und Knöpfe

/** Harter dunkelblauer Schatten unter Karten (onboardingCard). */
export const hardShadow = (depth: number) => (depth > 0 ? `0px ${depth}px 0px ${OB.navy}` : undefined);

export function Card({
  fill = '#FFFFFF',
  radius = 20,
  depth = 4,
  style,
  children,
}: {
  fill?: string;
  radius?: number;
  depth?: number;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  return <View style={[{ backgroundColor: fill, borderRadius: radius, boxShadow: hardShadow(depth) }, style]}>{children}</View>;
}

/** Drückbare Fläche, die beim Drücken „eingedrückt“ wird (OnboardingPressStyle). */
export function PressCard({
  onPress,
  fill = '#FFFFFF',
  radius = 20,
  depth = 4,
  disabled,
  style,
  children,
  accessibilityRole = 'button',
  selected,
  accessibilityLabel,
}: {
  onPress: () => void;
  fill?: string;
  radius?: number;
  depth?: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
  accessibilityRole?: 'button' | 'radio' | 'checkbox';
  selected?: boolean;
  accessibilityLabel?: string;
}) {
  return (
    <Pressable
      accessibilityRole={accessibilityRole}
      accessibilityState={
        accessibilityRole === 'button' ? { disabled, selected } : { checked: !!selected, disabled }
      }
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        { backgroundColor: fill, borderRadius: radius },
        pressed
          ? { transform: [{ translateY: depth * 0.6 }], boxShadow: hardShadow(depth * 0.4) }
          : { boxShadow: hardShadow(depth) },
        style,
      ]}>
      {children}
    </Pressable>
  );
}

/** Gelber Hauptknopf (OnboardingPrimaryButton). */
export function PrimaryButton({ title, onPress, enabled = true, showsArrow = true }: { title: string; onPress: () => void; enabled?: boolean; showsArrow?: boolean }) {
  return (
    <View style={{ opacity: enabled ? 1 : 0.55 }}>
      <PressCard onPress={onPress} disabled={!enabled} fill={OB.yellow} radius={18} depth={5} style={styles.primary} accessibilityLabel={title}>
        <Text style={[appFont(19, 'bold'), { color: OB.navy }]} numberOfLines={1}>
          {title}
        </Text>
        {showsArrow && <Icon name={obIcon('arrow.right')} size={19} color={OB.navy} />}
      </PressCard>
    </View>
  );
}

/** Symbol-Kachel links in den Auswahlkarten (OnboardingIconTile). */
export function IconTile({ icon, selected = false, size = 44 }: { icon: string; selected?: boolean; size?: number }) {
  return (
    <View
      style={[styles.tile, { width: size, height: size, borderRadius: size * 0.27, backgroundColor: selected ? OB.navy : OB.softBlue }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants">
      <Icon name={obIcon(icon)} size={size * 0.46} color={selected ? OB.yellow : OB.blue} />
    </View>
  );
}

/** Auswahlkreis bzw. -kästchen (OnboardingCheckmark). */
export function Checkmark({ selected, square = false }: { selected: boolean; square?: boolean }) {
  return (
    <View
      style={[
        styles.check,
        { borderRadius: square ? 8 : 14 },
        selected ? { backgroundColor: OB.navy, borderColor: OB.navy } : { borderColor: OB.ring },
      ]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants">
      {selected && <Icon name={obIcon('checkmark')} size={14} color="#FFFFFF" />}
    </View>
  );
}

/** Listenkarte mit Symbol, Titel, Untertitel und Auswahl rechts (OnboardingChoiceRow). */
export function ChoiceRow({
  icon,
  title,
  subtitle,
  selected,
  multiSelect = false,
  onPress,
}: {
  icon: string;
  title: string;
  subtitle?: string;
  selected: boolean;
  multiSelect?: boolean;
  onPress: () => void;
}) {
  return (
    <PressCard
      onPress={onPress}
      fill={selected ? OB.yellow : '#FFFFFF'}
      accessibilityRole={multiSelect ? 'checkbox' : 'radio'}
      selected={selected}
      accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
      style={styles.choice}>
      <IconTile icon={icon} selected={selected} />
      <View style={styles.choiceText}>
        <Text style={[appFont(17, 'bold'), { color: OB.navy }]}>{title}</Text>
        {subtitle && <Text style={[appFont(14, 'medium'), { color: OB.muted }]}>{subtitle}</Text>}
      </View>
      <Checkmark selected={selected} square={multiSelect} />
    </PressCard>
  );
}

/** Blendet Inhalte nacheinander von unten ein (onboardingAppear). */
export function Appear({ delay = 0, children, style }: { delay?: number; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <Animated.View entering={FadeInDown.delay(delay * 1000).duration(450)} style={style}>
      {children}
    </Animated.View>
  );
}

/** Dunkelblaue Hinweisleiste mit gelbem Symbol (Tipp, „Dazu“, Lernzeit). */
export function NavyNote({ icon, children, size = 46 }: { icon: string; children: ReactNode; size?: number }) {
  return (
    <View style={styles.note}>
      <View style={[styles.noteIcon, { width: size, height: size, borderRadius: size * 0.28 }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Icon name={obIcon(icon)} size={size * 0.43} color={OB.yellow} />
      </View>
      <View style={styles.flex}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  pressed: { opacity: 0.7 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, height: 44 },
  back: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(14, 24, 56, 0.3)' },
  track: { flex: 1, height: 10, borderRadius: 5, backgroundColor: 'rgba(255, 255, 255, 0.3)', overflow: 'hidden' },
  bar: { height: 10, minWidth: 12, borderRadius: 5, backgroundColor: OB.yellow },
  page: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 28 },
  fixedContent: { paddingHorizontal: 20, paddingTop: 22 },
  footer: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 14 },
  titleBlock: { gap: 10 },
  titleText: { color: '#FFFFFF', letterSpacing: -1.1 },
  subtitle: { color: 'rgba(255, 255, 255, 0.92)' },
  highlight: { gap: 6, alignItems: 'flex-start' },
  highlightLine: { backgroundColor: OB.yellow, borderRadius: 10, paddingHorizontal: 10, paddingTop: 2, paddingBottom: 4, maxWidth: '100%' },
  primary: { height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  tile: { alignItems: 'center', justifyContent: 'center' },
  check: { width: 28, height: 28, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  choice: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 14, minHeight: 70 },
  choiceText: { flex: 1, gap: 3 },
  note: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: 20, backgroundColor: OB.navy },
  noteIcon: { alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255, 255, 255, 0.12)' },
});
