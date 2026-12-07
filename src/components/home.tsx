/**
 * Bausteine des neuen App-Designs (Views/HomeStyle.swift, HomeScreen.swift, FlashcardRoundView.swift):
 * Rasterpapier, getönter Kopf, gelbe/blaue Aktionsknöpfe, Kapseln, blaue Karten und Kurs-Symbole.
 */
import { useId, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, LinearGradient, Path, Pattern, Rect, Stop } from 'react-native-svg';

import { Icon, PressableScale } from '@/components/ui';
import { icons, topicIcon, type IconName } from '@/content/icons';
import type { Lang } from '@/content/types';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, fontFamilies, serifItalic, withAlpha } from '@/theme/tokens';
import { haptics } from '@/features/haptics';

/** SVG-IDs dürfen keine Doppelpunkte enthalten (useId liefert „:r1:“). */
function useSvgId(prefix: string) {
  return `${prefix}${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
}

/** Feines Raster als Hintergrund (ExamGridPattern). */
export function GridPattern({ color, spacing = 22, style }: { color: string; spacing?: number; style?: StyleProp<ViewStyle> }) {
  const id = useSvgId('grid');
  return (
    <Svg style={[StyleSheet.absoluteFill, style]} pointerEvents="none">
      <Defs>
        <Pattern id={id} width={spacing} height={spacing} patternUnits="userSpaceOnUse">
          <Path d={`M ${spacing} 0 L 0 0 L 0 ${spacing}`} fill="none" stroke={color} strokeWidth={1} />
        </Pattern>
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

/** Seitenhintergrund mit feinem Raster (HomePageBackground). */
export function HomePageBackground() {
  const c = useHomeColors();
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: c.background }]}>
      <GridPattern color={withAlpha(c.gridLine, 0.45)} />
    </View>
  );
}

/**
 * Getönter Kopfbereich mit Raster und abgerundeter Unterkante (HomeHeaderBackdrop); reicht nach oben
 * unter die Statusleiste. Der Inhalt beginnt unter der Statusleiste plus `top`.
 */
export function HomeHeader({ children, top = 24, bottom = 26 }: { children: ReactNode; top?: number; bottom?: number }) {
  const c = useHomeColors();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { backgroundColor: c.headerTint, borderColor: c.border, paddingTop: insets.top + top, paddingBottom: bottom }]}>
      <GridPattern color={c.gridLine} />
      <View style={styles.column}>{children}</View>
    </View>
  );
}

/**
 * Weicher Übergang unter der Statusleiste (MainTabView.swift): Gescrollter Inhalt verschwindet unter
 * einem Streifen in der Farbe des Kopfbereichs. Als letztes Kind über die ScrollView legen.
 */
export function StatusBarFade() {
  const c = useHomeColors();
  const insets = useSafeAreaInsets();
  const id = useSvgId('fade');
  if (insets.top <= 0) return null;
  const height = insets.top + 12;
  return (
    <Svg pointerEvents="none" style={[styles.fade, { height }]} width="100%" height={height}>
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={c.headerTint} stopOpacity={0.97} />
          <Stop offset="0.45" stopColor={c.headerTint} stopOpacity={0.94} />
          <Stop offset="1" stopColor={c.headerTint} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width="100%" height={height} fill={`url(#${id})`} />
    </Svg>
  );
}

/** Mittlere Inhaltsspalte (max. 760 pt) unter dem Kopf. */
export function HomeColumn({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.column, styles.body, style]}>{children}</View>;
}

/** Hauptknopf mit dunkler Unterkante; gelb oder blau (HomeActionButtonLabel). */
export function HomeActionButton({
  title,
  onPress,
  showsArrow = true,
  compact = false,
  blue = false,
  disabled = false,
  fill = false,
  accessibilityHint,
}: {
  title: string;
  onPress?: () => void;
  showsArrow?: boolean;
  compact?: boolean;
  blue?: boolean;
  disabled?: boolean;
  /** Ganze verfügbare Breite */
  fill?: boolean;
  accessibilityHint?: string;
}) {
  const c = useHomeColors();
  const color = blue ? '#FFFFFF' : c.navy;
  const label = (
    <View style={[styles.actionWrap, fill ? styles.stretch : styles.selfStart, { opacity: disabled ? 0.45 : 1 }]}>
      <View style={[styles.actionShadow, { backgroundColor: c.navy }]} />
      <View style={[styles.action, { height: compact ? 44 : 50, paddingHorizontal: compact ? 16 : 20, backgroundColor: blue ? c.accent : c.yellow }]}>
        <Text style={[appFont(compact ? 15 : 17, 'bold'), { color }]} numberOfLines={1}>
          {title}
        </Text>
        {showsArrow && <Icon name={icons.forward} size={compact ? 14 : 16} color={color} />}
      </View>
    </View>
  );
  if (!onPress) return label;
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={fill ? styles.stretch : styles.selfStart}>
      {label}
    </PressableScale>
  );
}

/** Weiße Kapsel für Zurück im Kopfbereich (HomePillLabel). */
export function HomePill({ title, icon = icons.chevronLeft, onPress }: { title: string; icon?: IconName; onPress: () => void }) {
  const c = useHomeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [
        styles.pill,
        { backgroundColor: c.card, borderColor: c.border, boxShadow: `0 3px 8px ${c.shadow}`, opacity: pressed ? 0.7 : 1 },
      ]}>
      <Icon name={icon} size={15} color={c.accentText} />
      <Text style={[appFont(16, 'semibold'), { color: c.accentText }]}>{title}</Text>
    </Pressable>
  );
}

/** Weiße Karte mit feinem Rand und weichem Schatten (HomeCardBackground). */
export function HomeCard({ children, radius = 24, style }: { children: ReactNode; radius?: number; style?: StyleProp<ViewStyle> }) {
  const c = useHomeColors();
  return (
    <View style={[{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: radius, boxShadow: `0 4px 10px ${c.shadow}` }, style]}>
      {children}
    </View>
  );
}

/** Segmentauswahl im neuen Design (Picker .segmented in Einstellungen und Matrixrechner). */
export function HomeSegmented<T extends string>({
  value,
  options,
  onChange,
  label,
  style,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  /** Name der Auswahl für Bildschirmleser */
  label: string;
  style?: StyleProp<ViewStyle>;
}) {
  const c = useHomeColors();
  return (
    <View style={[styles.picker, { backgroundColor: c.background, borderColor: c.border }, style]} accessibilityRole="radiogroup">
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLabel={`${label}: ${o.label}`}
            onPress={() => {
              if (selected) return;
              haptics.selection();
              onChange(o.value);
            }}
            style={[styles.pickerItem, selected && { backgroundColor: c.card, borderColor: c.border, boxShadow: `0 1px 3px ${c.shadow}` }]}>
            <Text
              style={[appFont(14, selected ? 'bold' : 'semibold'), { color: selected ? c.accentText : c.secondary }]}
              numberOfLines={1}
              adjustsFontSizeToFit>
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Blauer Verlauf als Hintergrund (HomeStyle.planGradient); als erstes Kind in eine View legen. */
export function PlanGradientFill({ radius }: { radius: number }) {
  const c = useHomeColors();
  const id = useSvgId('plan');
  return (
    <View style={[StyleSheet.absoluteFill, { borderRadius: radius, overflow: 'hidden' }]} pointerEvents="none">
      <Svg style={StyleSheet.absoluteFill} preserveAspectRatio="none" viewBox="0 0 100 100">
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={c.planGradient[0]} />
            <Stop offset="1" stopColor={c.planGradient[1]} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100" height="100" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

/** Blaue Karte mit Verlauf und Raster (BlueGridCardBackground / HomePlanCard). */
export function BlueGridCard({ children, radius = 26, style }: { children: ReactNode; radius?: number; style?: StyleProp<ViewStyle> }) {
  const c = useHomeColors();
  const id = useSvgId('blue');
  return (
    <View style={[{ borderRadius: radius, boxShadow: `0 10px 18px ${withAlpha(c.accent, 0.3)}` }, style]}>
      <View style={[StyleSheet.absoluteFill, { borderRadius: radius, overflow: 'hidden' }]} pointerEvents="none">
        <Svg style={StyleSheet.absoluteFill} preserveAspectRatio="none" viewBox="0 0 100 100">
          <Defs>
            <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor={c.planGradient[0]} />
              <Stop offset="1" stopColor={c.planGradient[1]} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100" height="100" fill={`url(#${id})`} />
        </Svg>
        <GridPattern color="rgba(255, 255, 255, 0.08)" />
      </View>
      {children}
    </View>
  );
}

/** Fortschrittsbalken aus einzelnen Abschnitten, bei vielen durchgehend (SegmentedProgressBar). */
export function SegmentedProgressBar({
  completed,
  total,
  fill,
  track,
  height = 6,
}: {
  completed: number;
  total: number;
  fill?: string;
  track?: string;
  height?: number;
}) {
  const c = useHomeColors();
  const on = fill ?? c.accent;
  const off = track ?? c.border;
  if (total > 0 && total <= 16) {
    return (
      <View style={styles.segments}>
        {Array.from({ length: total }, (_, i) => (
          <View key={i} style={{ flex: 1, height, borderRadius: height / 2, backgroundColor: i < completed ? on : off }} />
        ))}
      </View>
    );
  }
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: off, overflow: 'hidden' }}>
      <View style={{ width: `${(100 * completed) / Math.max(total, 1)}%`, height, borderRadius: height / 2, backgroundColor: on }} />
    </View>
  );
}

/** Ein Strich je Karte (DeckMeter): gefüllt = verfügbar bzw. geschafft. */
export function DeckMeter({ total, filled, onBlue = false, height = 8 }: { total: number; filled: number; onBlue?: boolean; height?: number }) {
  const c = useHomeColors();
  const fill = onBlue ? '#FFFFFF' : c.accent;
  const track = onBlue ? 'rgba(255, 255, 255, 0.22)' : c.border;
  if (total > 0 && total <= 40) {
    return (
      <View style={[styles.segments, { gap: total > 24 ? 2 : 3 }]}>
        {Array.from({ length: total }, (_, i) => (
          <View key={i} style={{ flex: 1, height, borderRadius: height / 2, backgroundColor: i < filled ? fill : track }} />
        ))}
      </View>
    );
  }
  return <SegmentedProgressBar completed={filled} total={Math.max(total, 1)} fill={fill} track={track} height={height} />;
}

/** Weiße Kapsel mit kleinem Symbol (CourseInfoChip). */
export function InfoChip({ title, leading }: { title: string; leading: ReactNode }) {
  const c = useHomeColors();
  return (
    <View style={[styles.infoChip, { backgroundColor: c.card, borderColor: c.border }]}>
      {leading}
      <Text style={[appFont(13.5, 'semibold'), { color: c.ink }]} numberOfLines={1}>
        {title}
      </Text>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Kurs- und Themensymbole

/** Kurze Namen der Themenbereiche (CourseArea). */
const AREA_TITLES: Record<string, Record<Lang, string>> = {
  '1': { de: 'Grundlagen', en: 'Foundations' },
  '2': { de: 'Analysis', en: 'Calculus' },
  '3': { de: 'Lineare Algebra', en: 'Linear Algebra' },
  '4': { de: 'Numerik', en: 'Numerical Analysis' },
  '0': { de: 'Brückenkurs', en: 'Bridging Course' },
};

/** Bereich eines Themas: „1.3“ → „1“. */
export const areaId = (topicId: string) => topicId.split('.')[0];
export const areaTitle = (id: string, lang: Lang): string | undefined => AREA_TITLES[id]?.[lang];

/** Blauer Kreis mit Verlauf und Schatten, Grundform aller Symbole. */
export function GlyphCircle({ size, children }: { size: number; children: ReactNode }) {
  const c = useHomeColors();
  const id = useSvgId('glyph');
  return (
    <View
      style={[
        styles.center,
        { width: size, height: size, borderRadius: size / 2, boxShadow: `0 ${size * 0.06}px ${size * 0.24}px ${withAlpha(c.accent, 0.25)}` },
      ]}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={c.glyphBlue} />
            <Stop offset="1" stopColor={c.accent} />
          </LinearGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#${id})`} />
      </Svg>
      {children}
    </View>
  );
}

/** Kleine 2×2-Einheitsmatrix mit Klammern (MatrixGlyph). */
export function MatrixGlyph({ size, color = '#FFFFFF' }: { size: number; color?: string }) {
  const w = size * 0.1;
  const h = size * 0.92;
  const stroke = Math.max(1, size * 0.05);
  const digit: TextStyle = { fontFamily: fontFamilies.medium, fontSize: size * 0.36, lineHeight: size * 0.42, color };
  const bracket = (leading: boolean) => (
    <Svg width={w} height={h}>
      <Path
        d={leading ? `M ${w} 0 H 0 V ${h} H ${w}` : `M 0 0 H ${w} V ${h} H 0`}
        stroke={color}
        strokeWidth={stroke * 2}
        fill="none"
      />
    </Svg>
  );
  return (
    <View style={[styles.matrix, { height: size, gap: size * 0.08 }]} accessibilityElementsHidden importantForAccessibility="no">
      {bracket(true)}
      <View style={{ gap: size * 0.04 }}>
        {[
          ['1', '0'],
          ['0', '1'],
        ].map((row, i) => (
          <View key={i} style={{ flexDirection: 'row', gap: size * 0.2 }}>
            {row.map((d, j) => (
              <Text key={j} style={digit} allowFontScaling={false}>
                {d}
              </Text>
            ))}
          </View>
        ))}
      </View>
      {bracket(false)}
    </View>
  );
}

type GlyphStyle = 'symbol' | 'italic' | 'upright';

/** Kurzzeichen der Themen (SubTopicSymbol.entry). */
function topicGlyph(id: string, lang: Lang): [string, GlyphStyle] | undefined {
  const en = lang === 'en';
  const table: Record<string, [string, GlyphStyle]> = {
    '1.1': ['∪', 'symbol'],
    '1.2': ['⇒', 'symbol'],
    '1.3': ['n+1', 'italic'],
    '1.4': ['(a+b)²', 'italic'],
    '1.5': [en ? 'gcd' : 'ggT', 'upright'],
    '1.6': ['(G,·)', 'italic'],
    '1.7': ['(R,+,·)', 'italic'],
    '1.8': ['ℚ', 'symbol'],
    '1.9': ['ℂ', 'symbol'],
    '2.1': ['aₙ', 'italic'],
    '2.2': ['lim', 'upright'],
    '2.3': ['f′', 'italic'],
    '2.4': ['∫', 'upright'],
    '2.5': ['∂', 'upright'],
    '3.1': ['ℝⁿ', 'symbol'],
    '3.3': ['↦', 'symbol'],
    '3.4': ['det', 'upright'],
    '3.5': ['λ', 'italic'],
    '4.1': ['0.1', 'upright'],
    '4.2': ['κ', 'italic'],
    '4.3': [en ? 'LU' : 'LR', 'upright'],
    '4.4': ['‖x‖', 'italic'],
    '4.5': ['QR', 'upright'],
    '4.6': ['x⁽ᵏ⁾', 'italic'],
    '4.7': ['f=0', 'italic'],
    '4.8': ['J⁻¹', 'italic'],
    '4.9': ['pₙ', 'italic'],
    '4.10': ['S₃', 'italic'],
    '4.11': ['∑wᵢ', 'italic'],
    '4.12': ['λₘₐₓ', 'italic'],
    '4.13': ['y′', 'italic'],
    '4.14': ['Δt', 'italic'],
    '0.1': ['1+2', 'upright'],
    '0.2': ['√x', 'symbol'],
    '0.3': ['2x+1', 'italic'],
    '0.4': ['∑∏', 'symbol'],
    '0.5': ['x=?', 'italic'],
    '0.6': ['|x|', 'italic'],
    '0.7': ['Ax=b', 'italic'],
    '0.8': ['f(x)', 'italic'],
    '0.9': ['x³', 'italic'],
    '0.10': ['eˣ', 'italic'],
    '0.11': ['sin', 'upright'],
    '0.12': ['f″', 'italic'],
    '0.13': ['∫dx', 'italic'],
    '0.14': ['(x,y)', 'italic'],
    '0.15': ['∀∃', 'symbol'],
  };
  return table[id];
}

function glyphFont(style: GlyphStyle, size: number): TextStyle {
  switch (style) {
    case 'symbol':
      return { fontFamily: fontFamilies.semibold, fontSize: size };
    case 'italic':
      return serifItalic(size);
    case 'upright':
      return { ...serifItalic(size), fontStyle: 'normal' };
  }
}

/** Mathematisches Kurzzeichen eines Themas; ohne Eintrag das Symbol aus dem Index (SubTopicSymbol). */
export function TopicSymbol({ topicId, icon, lang, size, color = '#FFFFFF' }: { topicId: string; icon: string; lang: Lang; size: number; color?: string }) {
  if (topicId === '3.2') return <MatrixGlyph size={size * 0.5} color={color} />;
  const entry = topicGlyph(topicId, lang);
  if (!entry) return <Icon name={topicIcon(icon)} size={size * 0.36} color={color} />;
  const [text, style] = entry;
  const scale = [0.46, 0.46, 0.38, 0.32, 0.27][Math.min([...text].length, 4)] ?? 0.23;
  const fontSize = size * ([...text].length > 4 ? 0.23 : scale);
  return (
    <Text
      style={[glyphFont(style, fontSize), { color, lineHeight: fontSize * 1.25, paddingHorizontal: size * 0.06 }]}
      numberOfLines={1}
      adjustsFontSizeToFit
      minimumFontScale={0.5}
      allowFontScaling={false}>
      {text}
    </Text>
  );
}

/** Rundes blaues Symbol eines Themas (SubTopicGlyph). */
export function TopicGlyph({ topicId, icon, lang, size = 50 }: { topicId: string; icon: string; lang: Lang; size?: number }) {
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <GlyphCircle size={size}>
        <TopicSymbol topicId={topicId} icon={icon} lang={lang} size={size} />
      </GlyphCircle>
    </View>
  );
}

/** Rundes blaues Symbol eines Themenbereichs: ∀, f(x), Matrix, ≈, x² (CourseGlyph). */
export function CourseGlyph({ area, icon = 'book.fill', size = 52 }: { area: string; icon?: string; size?: number }) {
  let glyph: ReactNode;
  switch (area) {
    case '1':
      glyph = <Text style={[appFont(size * 0.42, 'semibold'), styles.white]} allowFontScaling={false}>∀</Text>;
      break;
    case '2':
      glyph = <Text style={[serifItalic(size * 0.32), styles.white]} allowFontScaling={false}>f(x)</Text>;
      break;
    case '3':
      glyph = <MatrixGlyph size={size * 0.5} />;
      break;
    case '4':
      glyph = <Text style={[appFont(size * 0.46, 'semibold'), styles.white]} allowFontScaling={false}>≈</Text>;
      break;
    case '0':
      glyph = (
        <View style={styles.power}>
          <Text style={[serifItalic(size * 0.36), styles.white]} allowFontScaling={false}>x</Text>
          <Text style={[serifItalic(size * 0.2), styles.white, { fontStyle: 'normal' }]} allowFontScaling={false}>2</Text>
        </View>
      );
      break;
    default:
      glyph = <Icon name={topicIcon(icon)} size={size * 0.36} color="#FFFFFF" />;
  }
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <GlyphCircle size={size}>{glyph}</GlyphCircle>
    </View>
  );
}

/** Pfeil in einem hellen Kreis rechts an Listenkarten. */
export function ChevronCircle() {
  const c = useHomeColors();
  return (
    <View style={[styles.chevron, { backgroundColor: c.background }]}>
      <Icon name={icons.chevronRight} size={13} color={c.secondary} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  white: { color: '#FFFFFF' },
  header: {
    paddingHorizontal: 20,
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
    borderWidth: 1,
    borderTopWidth: 0,
    overflow: 'hidden',
  },
  column: { width: '100%', maxWidth: 720, alignSelf: 'center' },
  picker: { flexDirection: 'row', padding: 3, borderRadius: 12, borderWidth: 1 },
  pickerItem: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 36, paddingHorizontal: 8, borderRadius: 9, borderWidth: 1, borderColor: 'transparent' },
  body: { paddingHorizontal: 16 },
  fade: { position: 'absolute', top: 0, left: 0, right: 0 },
  selfStart: { alignSelf: 'flex-start' },
  stretch: { alignSelf: 'stretch' },
  actionWrap: { paddingBottom: 3 },
  actionShadow: { position: 'absolute', left: 0, right: 0, top: 3, bottom: 0, borderRadius: 14 },
  action: { borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 22,
    borderWidth: 1,
  },
  segments: { flexDirection: 'row', gap: 4 },
  infoChip: { flexDirection: 'row', alignItems: 'center', gap: 7, height: 34, paddingHorizontal: 13, borderRadius: 17, borderWidth: 1 },
  matrix: { flexDirection: 'row', alignItems: 'center' },
  power: { flexDirection: 'row', alignItems: 'flex-start' },
  chevron: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
});
