/**
 * Blaue Karte „Dein Stapel“ (FlashcardsView.swift: stackCard) mit den heute fälligen Karten je Phase
 * und dem Start der Abfrage.
 */
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { BlueGridCard, HomeActionButton } from '@/components/home';
import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import { countsTotal, labelUntil, studyDayIndex } from '@/domain/flashcards';
import { useLang, useT } from '@/i18n';
import { dueCounts, flashcardTopicIds, nextStackDueDate, stackCards, stateFor, useFlashcardStore } from '@/storage/flashcards';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont, serifItalic } from '@/theme/tokens';
import { haptics } from '@/features/haptics';

/** Jede Minute neu berechnen, damit Lernkarten und der neue Lerntag (4 Uhr) ohne Neustart erscheinen. */
export function useMinuteClock() {
  const [now, setNow] = useState(Date.now);
  useFocusEffect(useCallback(() => setNow(Date.now()), []));
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

export function StackCard() {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const store = useFlashcardStore();
  const now = useMinuteClock();

  const stackTopics = flashcardTopicIds(lang).filter((id) => store.stack.has(id));
  const cards = stackCards(lang, store);
  const counts = dueCounts(lang, now, store);
  const due = countsTotal(counts);

  /** „Nächste Karte in 8 Min“ bzw. „Nächste Wiederholung morgen / in 3 Tagen“. */
  const nextText = () => {
    const hasNew = cards.some((card) => stateFor(card, store).phase === 'new');
    const next = nextStackDueDate(lang, now, store);
    // Ohne gelernte Karten bringt der nächste Lerntag neue (Tageslimit erreicht).
    if (next === null) return hasNew ? t('cards.newTomorrow') : null;
    const days = studyDayIndex(next) - studyDayIndex(now);
    if (days <= 0) return t('cards.nextIn', { time: labelUntil(next, now, lang) });
    if (hasNew) return t('cards.newTomorrow');
    return days === 1 ? t('cards.nextTomorrow') : t('cards.nextInDays', { n: days });
  };
  const next = stackTopics.length > 0 && due === 0 ? nextText() : null;

  const chip = (count: number, label: string) => (
    <Text
      key={label}
      style={[
        appFont(12, 'bold'),
        styles.countChip,
        {
          backgroundColor: `rgba(255, 255, 255, ${count > 0 ? 0.22 : 0.1})`,
          opacity: count > 0 ? 1 : 0.7,
        },
      ]}>
      {count} {label}
    </Text>
  );

  return (
    <BlueGridCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.flex}>
          <Text style={[appFont(20, 'bold'), styles.white]}>{t('cards.stack')}</Text>
          <Text style={[appFont(14, 'semibold'), styles.white85]}>
            {t('cards.stackMeta', {
              topics: stackTopics.length,
              cards: cards.length,
            })}
          </Text>

          {stackTopics.length === 0 ? (
            <Text style={[appFont(16, 'medium'), styles.white, styles.top16]}>{t('cards.stackEmpty')}</Text>
          ) : (
            <>
              <View style={[styles.dueRow, styles.top10]}>
                <Text style={[displayFont(48), styles.white]}>{due}</Text>
                <Text style={[appFont(16, 'bold'), styles.white, styles.flex]} numberOfLines={2}>
                  {t(due === 1 ? 'cards.dueOne' : 'cards.dueMany')}
                </Text>
              </View>
              {due > 0 ? (
                <>
                  <View style={[styles.chips, styles.top8]}>
                    {chip(counts.new, t('cards.phase.new'))}
                    {chip(counts.learning, t('cards.phase.learning'))}
                    {chip(counts.review, t('cards.phase.review'))}
                  </View>
                  <View style={styles.top14}>
                    <HomeActionButton title={t('cards.startReview')} onPress={() => {
                      haptics.medium();
                      router.push('/flashcards/review');
                    }} />
                  </View>
                </>
              ) : (
                <View style={[styles.top14, styles.gap4]}>
                  <View style={styles.doneRow}>
                    <Icon name={icons.finish} size={16} color="#FFFFFF" />
                    <Text style={[appFont(15, 'semibold'), styles.white]}>{t('cards.allDone')}</Text>
                  </View>
                  {next && <Text style={[appFont(14, 'medium'), styles.white85]}>{next}</Text>}
                </View>
              )}
            </>
          )}
        </View>
        <CardStackIllustration navy={c.navy} yellow={c.yellow} />
      </View>
    </BlueGridCard>
  );
}

/** Gestapelte Karteikarten mit „i² = ?“ (CardStackIllustration). */
function CardStackIllustration({ navy, yellow }: { navy: string; yellow: string }) {
  return (
    <View style={styles.illustration} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={[styles.sheet, styles.back2]} />
      <View style={[styles.sheet, styles.back1]} />
      <View style={[styles.sheet, styles.front]}>
        <View style={styles.power}>
          <Text style={[serifItalic(20), { color: navy }]} allowFontScaling={false}>
            i
          </Text>
          <Text style={[serifItalic(11), styles.upright, { color: navy }]} allowFontScaling={false}>
            2
          </Text>
          <Text style={[serifItalic(20), styles.upright, { color: navy }]} allowFontScaling={false}>
            {' '}
            = ?
          </Text>
        </View>
        <Svg width={44} height={4}>
          <Path d="M 2 2 H 42" stroke={yellow} strokeWidth={4} strokeLinecap="round" />
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  white85: { color: 'rgba(255, 255, 255, 0.85)', marginTop: 2 },
  upright: { fontStyle: 'normal' },
  top8: { marginTop: 8 },
  top10: { marginTop: 10 },
  top14: { marginTop: 14 },
  top16: { marginTop: 16 },
  gap4: { gap: 4 },
  card: { padding: 20 },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  dueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  countChip: {
    color: '#FFFFFF',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  doneRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  illustration: {
    width: 104,
    height: 118,
    marginTop: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheet: { position: 'absolute', width: 88, height: 104, borderRadius: 14 },
  back2: {
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    transform: [{ translateX: 8 }, { translateY: 6 }, { rotate: '8deg' }],
  },
  back1: {
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    transform: [{ translateX: 4 }, { translateY: 3 }, { rotate: '4deg' }],
  },
  front: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
  },
  power: { flexDirection: 'row', alignItems: 'flex-start' },
});
