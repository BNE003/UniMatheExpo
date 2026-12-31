/** Auswahlfelder und Kapseln der Übungen (DifficultyTile, DifficultyBars, … in Views/ExercisesView.swift). */
import { StyleSheet, Text, View } from 'react-native';

import { Icon, PressableScale } from '@/components/ui';
import { icons, topicIcon, type IconName } from '@/content/icons';
import type { Difficulty } from '@/content/types';
import { useLang, useT } from '@/i18n';
import { useHomeColors } from '@/theme/homeStyle';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont, withAlpha } from '@/theme/tokens';

import { difficultyFill, difficultyLevel, difficultyTints } from './difficulty';
import { exerciseLabels } from './html';

/** Ein, zwei oder drei gefüllte Balken. */
function DifficultyBars({ difficulty, color, height }: { difficulty: Difficulty; color: string; height: number }) {
  return (
    <View style={[styles.bars, { gap: height * 0.18 }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {[1, 2, 3].map((level) => (
        <View
          key={level}
          style={{
            width: height * 0.3,
            height: height * (0.4 + 0.2 * level),
            borderRadius: height * 0.15,
            backgroundColor: color,
            opacity: level <= difficultyLevel[difficulty] ? 1 : 0.28,
          }}
        />
      ))}
    </View>
  );
}

/** Auswahlfeld einer Schwierigkeit im Kopf der Übungsseite. */
export function DifficultyTile({
  difficulty,
  count,
  selected,
  onPress,
}: {
  difficulty: Difficulty;
  count: number;
  selected: boolean;
  onPress: () => void;
}) {
  const c = useHomeColors();
  const { scheme } = useTheme();
  const lang = useLang();
  const t = useT();
  const title = exerciseLabels[lang][difficulty];
  const countLabel = t('exercises.count', { n: count });
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${countLabel}`}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={styles.tile}>
      <View style={[styles.tileEdge, { backgroundColor: selected ? c.navy : c.border }]} />
      <View
        style={[
          styles.tileFace,
          { backgroundColor: selected ? difficultyFill[difficulty] : c.card, borderColor: selected ? difficultyFill[difficulty] : c.border },
        ]}>
        <DifficultyBars difficulty={difficulty} color={selected ? '#FFFFFF' : difficultyTints[scheme][difficulty]} height={18} />
        <Text
          style={[appFont(17, 'bold'), styles.top10, { color: selected ? '#FFFFFF' : c.ink }]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.75}>
          {title}
        </Text>
        <Text
          style={[appFont(12.5, 'medium'), styles.top2, { color: selected ? '#FFFFFF' : c.secondary }]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.75}>
          {countLabel}
        </Text>
      </View>
    </PressableScale>
  );
}

/** Kleine Kapsel mit Balken und Schwierigkeit. */
export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const { scheme } = useTheme();
  const lang = useLang();
  const tint = difficultyTints[scheme][difficulty];
  return (
    <View style={[styles.badge, { backgroundColor: withAlpha(tint, 0.12) }]}>
      <DifficultyBars difficulty={difficulty} color={tint} height={12} />
      <Text style={[appFont(13, 'bold'), { color: tint }]}>{exerciseLabels[lang][difficulty]}</Text>
    </View>
  );
}

function IconBadge({ icon, label, color, fill }: { icon: IconName; label: string; color: string; fill: string }) {
  return (
    <View style={[styles.badge, { backgroundColor: fill }]}>
      <Icon name={icon} size={13} color={color} />
      <Text style={[appFont(13, 'bold'), { color }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

/** Kennzeichnet Aufgaben, wie sie in Klausuren vorkommen. */
export function ExamTypicalBadge() {
  const c = useHomeColors();
  return <IconBadge icon={topicIcon('graduationcap.fill')} label={exerciseLabels[useLang()].examTypical} color={c.navy} fill={c.yellow} />;
}

/** Zeigt, dass es zur Aufgabe ein Lösungsvideo gibt. */
export function SolutionVideoBadge() {
  const c = useHomeColors();
  return <IconBadge icon={icons.play} label={exerciseLabels[useLang()].video} color={c.accentText} fill={c.accentSoft} />;
}

const styles = StyleSheet.create({
  bars: { flexDirection: 'row', alignItems: 'flex-end' },
  tile: { flex: 1, paddingBottom: 3 },
  tileEdge: { position: 'absolute', left: 0, right: 0, top: 3, bottom: 0, borderRadius: 18 },
  tileFace: { padding: 12, borderRadius: 18, borderWidth: 1, alignItems: 'flex-start' },
  top10: { marginTop: 10 },
  top2: { marginTop: 2 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 28, paddingHorizontal: 10, borderRadius: 14 },
});
