/** Abschnitte, Kacheln und die Karte „Weiterlernen“ der Kursseite (CourseOverviewView.swift). */
import { router } from 'expo-router';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { Icon, PressableScale } from '@/components/ui';
import { icons } from '@/content/icons';
import type { CatalogTile } from '@/content/types';
import { hasLesson, plainText } from '@/domain/catalog';
import type { CourseSection } from '@/domain/courseOutline';
import { useLang, useT } from '@/i18n';
import { useCourseColors, useHomeColors } from '@/theme/homeStyle';
import { appFont } from '@/theme/tokens';

import { CourseIllustration, TileFormula, useFormulaSize } from './graphics';
import { DoneMark, SectionSurface, TileArrow, TileButton, UnbrokenTitle, useCardWidth } from './ui';

const GAP = 10;
const BORDER = 1;
/** Ab dieser Schriftgröße steht je Zeile nur eine Kachel, die Zeichnungen entfallen. */
const LARGE_TEXT = 1.5;

export type IsCompleted = (tileId: string) => boolean;

/** „3 von 4 geschafft“, vor dem ersten Haken nur „4 Themen“. */
export function useCountText(isCompleted: IsCompleted) {
  const t = useT();
  return (tiles: readonly CatalogTile[]) => {
    const done = tiles.filter((tile) => isCompleted(tile.id)).length;
    return done ? t('course.doneCount', { done, total: tiles.length }) : t('course.topicCount', { n: tiles.length });
  };
}

export function CourseSectionCard({ section, isCompleted }: { section: CourseSection; isCompleted: IsCompleted }) {
  const c = useHomeColors();
  const lang = useLang();
  const { fontScale } = useWindowDimensions();
  const width = useCardWidth() - 2 * BORDER;
  const { group, tiles, allTiles } = section;
  const countText = useCountText(isCompleted)(allTiles);

  const largeText = fontScale >= LARGE_TEXT;
  const drawing = largeText ? 0 : Math.min(160, width * 0.46);
  const titleWidth = width - 16 - 14 - (drawing ? drawing + 8 : 0);
  const tileArea = width - 2 * GAP;
  const columns = largeText ? 1 : 2;
  const rows: CatalogTile[][] = [];
  for (let i = 0; i < tiles.length; i += columns) rows.push(tiles.slice(i, i + columns));

  return (
    <SectionSurface style={styles.section}>
      <View
        style={styles.head}
        accessible
        accessibilityRole="header"
        accessibilityLabel={`${plainText(group.title, lang)}, ${countText}`}>
        <View style={styles.headText}>
          <UnbrokenTitle title={group.title[lang]} width={titleWidth} kind="section" />
          <Text style={[appFont(13.5, 'medium'), { color: c.secondary }]}>{countText}</Text>
        </View>
        {drawing > 0 && <CourseIllustration name={group.illustration} width={drawing} />}
      </View>
      <View style={styles.rows}>
        {rows.map((row) => (
          <View key={row[0].id} style={styles.row}>
            {row.map((tile) => (
              <TopicCell
                key={tile.id}
                tile={tile}
                completed={isCompleted(tile.id)}
                wide={row.length === 1}
                width={row.length === 1 ? tileArea : (tileArea - GAP) / 2}
              />
            ))}
          </View>
        ))}
      </View>
    </SectionSurface>
  );
}

/** Kachel eines Themas: typische Aufgabe als Formel, Titel, Haken und Pfeil. Einzeln stehend über die ganze Breite. */
function TopicCell({ tile, completed, wide, width }: { tile: CatalogTile; completed: boolean; wide: boolean; width: number }) {
  const p = useCourseColors();
  const lang = useLang();
  const t = useT();
  const { fontScale } = useWindowDimensions();
  const ready = hasLesson(tile.id);
  const state = completed ? t('course.done') : ready ? null : t('course.comingSoon');
  const title = (tile.cardTitle ?? tile.title)[lang];

  // Breite Kachel: Die Formel bekommt höchstens die Hälfte, der Titel den Rest.
  const wideSpace = width - 13 - 12 - 24 - 2 * 13 - (completed ? 18 + 13 : 0);
  const formula = useFormulaSize(tile.id, wide ? wideSpace / 2 : width - 12 - 10);

  return (
    <TileButton
      accessibilityLabel={[plainText(tile.title, lang), state].filter(Boolean).join(', ')}
      onPress={() => router.push({ pathname: '/topic/[topicId]', params: { topicId: tile.id } })}
      style={styles.flex}>
      {wide ? (
        <View style={styles.wideCell}>
          <View style={styles.flex}>
            <UnbrokenTitle title={title} width={formula ? wideSpace - formula.width : wideSpace + 13} kind="tile" />
          </View>
          {completed && <DoneMark />}
          {formula && <TileFormula tileId={tile.id} color={p.formula} maxWidth={wideSpace / 2} />}
          <TileArrow ready={ready} />
        </View>
      ) : (
        <View style={styles.cell}>
          <View style={styles.formula}>{formula && <TileFormula tileId={tile.id} color={p.formula} maxWidth={width - 12 - 10} />}</View>
          {/* Einzeilige Titel stehen mittig auf der Höhe von zwei Zeilen, neben dem Pfeil. */}
          <View style={[styles.cellTitle, { minHeight: 35 * fontScale }]}>
            <UnbrokenTitle title={title} width={width - 12 - 38} kind="tile" />
          </View>
          {completed && (
            <View style={styles.cellMark}>
              <DoneMark />
            </View>
          )}
          <View style={styles.cellArrow}>
            <TileArrow ready={ready} />
          </View>
        </View>
      )}
    </TileButton>
  );
}

/** Dunkle Karte „Weiterlernen“ mit gelbem Pfeil, öffnet gleich die Lektion. */
export function CourseContinueCard({ tile, title }: { tile: CatalogTile; title: string }) {
  const p = useCourseColors();
  const c = useHomeColors();
  const lang = useLang();
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${title}: ${plainText(tile.title, lang)}`}
      onPress={() => router.push({ pathname: '/lesson/[topicId]', params: { topicId: tile.id } })}>
      <View style={[styles.continue, { backgroundColor: p.continueCard }]}>
        <View style={styles.continueText}>
          <Text style={[appFont(12.5, 'medium'), styles.white80]}>{title}</Text>
          <Text style={[appFont(16, 'bold'), styles.white]} numberOfLines={3}>
            {plainText(tile.title, lang)}
          </Text>
        </View>
        <TileFormula tileId={tile.id} color="#FFFFFF" maxWidth={110} maxHeight={38} />
        <View style={[styles.continueArrow, { backgroundColor: c.yellow }]}>
          <Icon name={icons.forward} size={20} color={c.navy} />
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  white80: { color: 'rgba(255, 255, 255, 0.8)' },
  section: { paddingBottom: GAP },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 102, paddingLeft: 16, paddingRight: 14, paddingVertical: 6 },
  headText: { flex: 1, gap: 4 },
  rows: { paddingHorizontal: GAP, gap: GAP },
  row: { flexDirection: 'row', gap: GAP },
  cell: { flexGrow: 1, minHeight: 101, paddingLeft: 12, paddingTop: 8, paddingBottom: 12, justifyContent: 'space-between', gap: 2 },
  formula: { minHeight: 44, justifyContent: 'center', alignItems: 'flex-start' },
  cellTitle: { paddingRight: 38, justifyContent: 'center' },
  cellMark: { position: 'absolute', top: 9, right: 9 },
  cellArrow: { position: 'absolute', bottom: 10, right: 10 },
  wideCell: { flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: 13, minHeight: 62, paddingLeft: 13, paddingRight: 12, paddingVertical: 8 },
  continue: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingLeft: 14, paddingRight: 13, paddingVertical: 11, borderRadius: 20 },
  continueText: { flex: 1, gap: 2 },
  continueArrow: { width: 39, height: 39, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
});
