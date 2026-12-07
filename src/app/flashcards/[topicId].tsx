/**
 * Stapelansicht eines Themas (FlashcardDeckView.swift): Lernrunde starten (optional gemischt),
 * Thema zum verteilten Wiederholen hinzufügen und alle Karten im Überblick. Alle Karten sind frei.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import {
  BlueGridCard,
  CourseGlyph,
  DeckMeter,
  HomeActionButton,
  HomeCard,
  HomeColumn,
  HomeHeader,
  HomePageBackground,
  HomePill,
  StatusBarFade,
  areaId,
  areaTitle,
} from '@/components/home';
import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import { findTopic } from '@/content/load';
import { kindTitle } from '@/domain/flashcards';
import { StackToggle } from '@/features/flashcards/StackToggle';
import { useLang, useT } from '@/i18n';
import { cardsForTopic, loadRoundShuffle, saveRoundShuffle, useFlashcardStore } from '@/storage/flashcards';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont } from '@/theme/tokens';
import { haptics } from '@/features/haptics';

export default function FlashcardDeckScreen() {
  const { topicId } = useLocalSearchParams<{ topicId: string }>();
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const { width } = useWindowDimensions();
  const store = useFlashcardStore();
  const [shuffle, setShuffle] = useState(loadRoundShuffle);

  const topic = findTopic(topicId)?.topic;
  const deck = cardsForTopic(lang, topicId);
  if (!topic) return <Text style={{ color: c.ink, padding: 24 }}>{t('common.loadError')}</Text>;

  const title = topic.title[lang];
  const countLabel = deck.length === 1 ? t('cards.countOne') : t('cards.count', { n: deck.length });
  const meta = [areaTitle(areaId(topicId), lang), countLabel].filter(Boolean).join(' · ');
  const inStack = store.stack.has(topicId);
  const columns = width >= 700 ? 4 : 2;

  const toggleShuffle = () => {
    haptics.selection();
    setShuffle((s) => {
      saveRoundShuffle(!s);
      return !s;
    });
  };

  const startRound = () => {
    haptics.medium();
    router.push({ pathname: '/flashcards/round/[topicId]', params: { topicId, shuffle: shuffle ? '1' : '0' } });
  };

  return (
    <View style={styles.flex}>
      <HomePageBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <HomeHeader top={12}>
          <HomePill title={t('deck.back')} onPress={() => router.back()} />
          <View style={styles.metaRow}>
            <CourseGlyph area={areaId(topicId)} icon={topic.icon} size={40} />
            <Text style={[appFont(15, 'semibold'), styles.flex, { color: c.secondary }]}>{meta}</Text>
          </View>
          <Text style={[displayFont(width >= 700 ? 44 : 34), styles.title, { color: c.ink }]} accessibilityRole="header">
            {title}
          </Text>

          {/* Blaue Karte: Umfang und Start der Lernrunde */}
          <BlueGridCard style={styles.startCard}>
            <Text style={[appFont(13, 'bold'), styles.eyebrow]}>{t('deck.eyebrow')}</Text>
            <View style={styles.countRow} accessible>
              <Text style={[displayFont(48), styles.white]}>{deck.length}</Text>
              <Text style={[appFont(17, 'bold'), styles.white, styles.flex]}>
                {t(deck.length === 1 ? 'deck.headlineOne' : 'deck.headline')}
              </Text>
            </View>
            <View style={styles.top10}>
              <DeckMeter total={deck.length} filled={deck.length} onBlue />
            </View>
            <Text style={[appFont(14, 'medium'), styles.note]}>{t('deck.note')}</Text>
            <View style={styles.buttons}>
              <HomeActionButton
                title={t('deck.learn', { cards: countLabel })}
                onPress={startRound}
                disabled={deck.length === 0}
              />
              <Pressable
                accessibilityRole="switch"
                accessibilityLabel={t('deck.shuffleA11y')}
                accessibilityState={{ checked: shuffle }}
                onPress={toggleShuffle}
                style={({ pressed }) => [
                  styles.shuffle,
                  {
                    backgroundColor: shuffle ? '#FFFFFF' : 'rgba(255, 255, 255, 0.18)',
                    borderColor: shuffle ? 'transparent' : 'rgba(255, 255, 255, 0.35)',
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}>
                <Icon name={icons.shuffle} size={14} color={shuffle ? c.navy : '#FFFFFF'} />
                <Text style={[appFont(15, 'bold'), { color: shuffle ? c.navy : '#FFFFFF' }]}>{t('deck.shuffle')}</Text>
              </Pressable>
            </View>
          </BlueGridCard>
        </HomeHeader>

        <HomeColumn style={styles.body}>
          {/* Verteiltes Wiederholen */}
          <HomeCard radius={22} style={styles.srCard}>
            <View style={[styles.srIcon, { backgroundColor: c.accentSoft }]}>
              <Icon name={icons.calendarClock} size={18} color={c.accentText} />
            </View>
            <View style={styles.flex}>
              <Text style={[appFont(16, 'bold'), { color: c.ink }]}>{t('deck.srTitle')}</Text>
              <Text style={[appFont(13), { color: c.secondary }]}>{t('deck.srText')}</Text>
            </View>
            <StackToggle topicId={topicId} title={title} inStack={inStack} />
          </HomeCard>

          {/* Karten im Stapel */}
          <View style={styles.cardsHead}>
            <Text style={[appFont(22, 'bold'), { color: c.ink }]} accessibilityRole="header">
              {t('deck.cardsTitle')}
            </Text>
          </View>
          <View style={styles.grid}>
            {deck.map((card, index) => {
              const kind = kindTitle(card.type, lang, { de: 'Karte', en: 'Card' });
              return (
                <View
                  key={card.id}
                  style={[styles.tile, { width: `${100 / columns}%` }]}
                  accessible
                  accessibilityLabel={t('deck.tileA11y', { n: index + 1, kind })}>
                  <View style={[styles.tileInner, { backgroundColor: c.card, borderColor: c.border }]}>
                    <View style={[styles.tileNumber, { backgroundColor: c.accentSoft }]}>
                      <Text style={[appFont(12, 'bold'), styles.tabular, { color: c.accentText }]}>{String(index + 1).padStart(2, '0')}</Text>
                    </View>
                    <Text style={[appFont(15, 'semibold'), styles.flex, { color: c.ink }]} numberOfLines={2}>
                      {kind}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </HomeColumn>
      </ScrollView>
      <StatusBarFade />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  tabular: { fontVariant: ['tabular-nums'] },
  scroll: { paddingBottom: 120 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 20 },
  title: { marginTop: 10 },
  startCard: { marginTop: 18, padding: 20 },
  eyebrow: { color: 'rgba(255, 255, 255, 0.85)', letterSpacing: 0.8 },
  countRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 4 },
  top10: { marginTop: 10 },
  note: { color: 'rgba(255, 255, 255, 0.88)', marginTop: 10 },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 16 },
  shuffle: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1 },
  body: { paddingTop: 24, gap: 12 },
  srCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 },
  srIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  cardsHead: { paddingHorizontal: 4, paddingTop: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5 },
  tile: { padding: 5 },
  tileInner: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingHorizontal: 10, borderRadius: 16, borderWidth: 1 },
  tileNumber: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
});
