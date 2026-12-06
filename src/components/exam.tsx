/**
 * Bausteine des Prüfungsmodus (Views/ExamStyle.swift und gemeinsame Teile von
 * ÜbungsklausurenView.swift / ExamDetailView.swift).
 */
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, Path, Pattern, Rect } from 'react-native-svg';

import { GlyphCircle } from '@/components/home';
import { Icon } from '@/components/ui';
import { icons, type IconName } from '@/content/icons';
import { gradingScale } from '@/domain/exam';
import { useT } from '@/i18n';
import { useExamColors } from '@/theme/examStyle';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, serifItalic, withAlpha } from '@/theme/tokens';

/** Kursive Serifenschrift für mathematische Zeichen (in src/theme/tokens.ts). */
export { serifItalic };

/** Feines Rasterpapier als Hintergrund (ExamGridPattern). `id` muss je Bildschirm eindeutig sein. */
export function ExamGridPattern({ id, spacing = 22, color }: { id: string; spacing?: number; color?: string }) {
  const c = useExamColors();
  return (
    <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <Pattern id={id} width={spacing} height={spacing} patternUnits="userSpaceOnUse">
          <Path d={`M ${spacing} 0 L 0 0 L 0 ${spacing}`} fill="none" stroke={color ?? c.gridLine} strokeWidth={1} />
        </Pattern>
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

/** Runder Knopf mit Symbol (Suche, Aufgabenübersicht). */
export function ExamCircleButton({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  const c = useExamColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [
        styles.circleButton,
        { backgroundColor: c.card, borderColor: c.border, boxShadow: `0 3px 8px ${c.shadow}`, opacity: pressed ? 0.7 : 1 },
      ]}>
      <Icon name={icon} size={17} color={c.ink} />
    </Pressable>
  );
}

/** Zurück-Kapsel im Kopf der Klausuransicht. */
export function ExamBackButton({ onPress }: { onPress: () => void }) {
  const c = useExamColors();
  const t = useT();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.backButton,
        { backgroundColor: c.card, borderColor: c.border, boxShadow: `0 3px 8px ${c.shadow}`, opacity: pressed ? 0.7 : 1 },
      ]}>
      <Icon name={icons.chevronLeft} size={15} color={c.accentText} />
      <Text style={[appFont(16, 'semibold'), { color: c.accentText }]}>{t('exam.back')}</Text>
    </Pressable>
  );
}

/**
 * Blauer Kreis mit Verlauf und mathematischem Zeichen (ExamGlyphBadge); `inverted`: weißer Kreis mit
 * blauem Zeichen für die blaue Karte.
 */
export function ExamGlyphBadge({ glyph, size = 48, inverted = false }: { glyph: string; size?: number; inverted?: boolean }) {
  const c = useHomeColors();
  const text = (
    <Text style={[serifItalic(size * 0.5), { color: inverted ? c.accent : '#FFFFFF', lineHeight: size * 0.62 }]} allowFontScaling={false}>
      {glyph}
    </Text>
  );
  if (!inverted) return <GlyphCircle size={size}>{text}</GlyphCircle>;
  return (
    <View
      style={[
        styles.center,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: '#FFFFFF', boxShadow: `0 ${size * 0.06}px ${size * 0.24}px rgba(0, 0, 0, 0.12)` },
      ]}>
      {text}
    </View>
  );
}

/** Kennzahl mit Symbol (Restzeit, Punkte, Aufgaben). */
export function ExamInfoTile({ icon, iconColor, label, value }: { icon: IconName; iconColor: string; label: string; value: ReactNode }) {
  const c = useExamColors();
  return (
    <View style={[styles.infoTile, { backgroundColor: c.card, borderColor: c.border }]}>
      <View style={styles.row5}>
        <Icon name={icon} size={12} color={iconColor} />
        <Text style={[appFont(12, 'medium'), { color: c.secondary }]} numberOfLines={1}>
          {label}
        </Text>
      </View>
      <Text style={[appFont(26, 'bold'), styles.tabular, { color: c.ink }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
        {value}
      </Text>
    </View>
  );
}

/** Karte mit Überschrift (Hinweise, Bewertungstabelle, Aufgaben). */
export function ExamSheetCard({ title, children, style }: { title: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const c = useExamColors();
  return (
    <View style={[styles.sheetCard, { backgroundColor: c.card, borderColor: c.border }, style]}>
      <Text style={[appFont(18, 'bold'), { color: c.ink }]}>{title}</Text>
      {children}
    </View>
  );
}

/** Punkte-Kapsel in Orange. */
export function PointsCapsule({ points, size = 13 }: { points: number; size?: number }) {
  const c = useExamColors();
  const t = useT();
  return (
    <Text style={[appFont(size, 'bold'), styles.capsule, { color: c.orangeText, backgroundColor: c.orangeSoft }]}>
      {points} {t('exam.pts')}
    </Text>
  );
}

/** Nummernkachel „01“ in Akzentblau. */
export function NumberTile({ n, size = 44, fontSize = 17, radius = 12 }: { n: number; size?: number; fontSize?: number; radius?: number }) {
  const c = useExamColors();
  return (
    <View style={[styles.center, { width: size, height: size, borderRadius: radius, backgroundColor: c.accentSoft }]}>
      <Text style={[appFont(fontSize, 'bold'), styles.tabular, { color: c.accentText }]}>{String(n).padStart(2, '0')}</Text>
    </View>
  );
}

function gradeTint(grade: string, c: ReturnType<typeof useExamColors>) {
  switch (grade[0]) {
    case '1':
      return c.success;
    case '2':
      return c.accentText;
    case '3':
    case '4':
      return c.orangeText;
    default:
      return c.danger;
  }
}

/** Notenschlüssel mit Bestehensgrenze (gradingTable). */
export function GradingTable({ totalPoints }: { totalPoints: number }) {
  const c = useExamColors();
  const t = useT();
  return (
    <View>
      <View style={styles.gradeRow}>
        <Text style={[appFont(13, 'semibold'), styles.colLeft, { color: c.secondary }]}>{t('exam.grade')}</Text>
        <Text style={[appFont(13, 'semibold'), styles.colCenter, { color: c.secondary }]}>{t('exam.points')}</Text>
        <Text style={[appFont(13, 'semibold'), styles.colRight, { color: c.secondary }]}>{t('exam.percentage')}</Text>
      </View>
      {gradingScale(totalPoints).map((info, index) => {
        const tint = gradeTint(info.grade, c);
        return (
          <View key={info.grade}>
            <View style={[styles.gradeRow, styles.gradeRowBody, index % 2 === 0 && { backgroundColor: c.cardHeader }]}>
              <View style={styles.colLeft}>
                <Text style={[appFont(14, 'bold'), styles.tabular, styles.gradePill, { color: tint, backgroundColor: withAlpha(tint, 0.14) }]}>
                  {info.grade}
                </Text>
              </View>
              <Text style={[appFont(14, 'medium'), styles.tabular, styles.colCenter, { color: c.ink }]}>{info.pointRange}</Text>
              <Text style={[appFont(14, 'medium'), styles.tabular, styles.colRight, { color: c.secondary }]}>{info.percentageRange}</Text>
            </View>
            {info.grade === '4,0' && (
              <View style={styles.passMark}>
                <View style={[styles.passLine, { backgroundColor: withAlpha(c.danger, 0.35) }]} />
                <Text style={[appFont(10, 'bold'), styles.passText, { color: withAlpha(c.danger, 0.8) }]}>{t('exam.passMark')}</Text>
                <View style={[styles.passLine, { backgroundColor: withAlpha(c.danger, 0.35) }]} />
              </View>
            )}
          </View>
        );
      })}
      <View style={[styles.row5, styles.passNote]}>
        <Icon name={icons.info} size={14} color={c.accentText} />
        <Text style={[appFont(12), styles.flex, { color: c.secondary }]}>{t('exam.passNote')}</Text>
      </View>
    </View>
  );
}

export const examStyles = StyleSheet.create({
  /** Kopf mit Rasterpapier und unten abgerundeten Ecken */
  header: {
    paddingHorizontal: 20,
    paddingBottom: 22,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    borderWidth: 1,
    borderTopWidth: 0,
    overflow: 'hidden',
  },
});

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center' },
  row5: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  tabular: { fontVariant: ['tabular-nums'] },
  circleButton: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  backButton: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1 },
  infoTile: { flex: 1, gap: 6, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 16, borderWidth: 1 },
  sheetCard: { gap: 12, padding: 16, borderRadius: 20, borderWidth: 1 },
  capsule: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, overflow: 'hidden' },
  gradeRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 8 },
  gradeRowBody: { paddingVertical: 5, borderRadius: 10 },
  colLeft: { flex: 1, alignItems: 'flex-start' },
  colCenter: { flex: 1, textAlign: 'center' },
  colRight: { flex: 1, textAlign: 'right' },
  gradePill: { width: 48, textAlign: 'center', paddingVertical: 5, borderRadius: 14, overflow: 'hidden' },
  passMark: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6 },
  passLine: { flex: 1, height: 1 },
  passText: { letterSpacing: 0.8 },
  passNote: { paddingTop: 10, gap: 6 },
});
