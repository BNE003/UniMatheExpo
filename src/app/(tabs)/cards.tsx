/**
 * Tab „Karteikarten“ (FlashcardsView.swift): blaue Stapel-Karte mit den heute fälligen Karten und
 * die Themen zum Hinzufügen. Alle Karten sind frei zugänglich.
 */
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { useTabBarInset } from '@/components/FloatingTabBar';
import {
  CourseGlyph,
  HomeCard,
  HomeColumn,
  HomeHeader,
  HomePageBackground,
  StatusBarFade,
  areaId,
  areaTitle,
} from '@/components/home';
import { findTopic } from '@/content/load';
import { StackCard } from '@/features/flashcards/StackCard';
import { StackToggle } from '@/features/flashcards/StackToggle';
import { useLang, useT } from '@/i18n';
import { cardsForTopic, flashcardTopicIds, useFlashcardStore } from '@/storage/flashcards';
import { useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont } from '@/theme/tokens';
import { haptics } from '@/features/haptics';

export default function CardsScreen() {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const tabBarInset = useTabBarInset();
  const { width } = useWindowDimensions();
  const store = useFlashcardStore();
  const [onlyStack, setOnlyStack] = useState(false);

  const topicIds = flashcardTopicIds(lang).filter((id) => findTopic(id));
  const visible = onlyStack ? topicIds.filter((id) => store.stack.has(id)) : topicIds;

  return (
    <View style={styles.flex}>
      <HomePageBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: tabBarInset + 20 }}>
        <HomeHeader>
          <Text style={[appFont(15, 'semibold'), { color: c.secondary }]}>{t('cards.kicker')}</Text>
          <Text
            style={[displayFont(width >= 700 ? 52 : 42), styles.title, { color: c.ink }]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.7}
            accessibilityRole="header">
            {t('cards.title')}
          </Text>
          <View style={styles.stackCard}>
            <StackCard />
          </View>
        </HomeHeader>

        <HomeColumn style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={[appFont(24, 'bold'), { color: c.ink }]} accessibilityRole="header">
              {t('cards.topics')}
            </Text>
            <View style={[styles.filter, { backgroundColor: c.card, borderColor: c.border }]} accessibilityRole="tablist">
              {[false, true].map((stackOnly) => {
                const selected = onlyStack === stackOnly;
                return (
                  <Pressable
                    key={String(stackOnly)}
                    accessibilityRole="tab"
                    accessibilityState={{ selected }}
                    onPress={() => {
                      if (!selected) haptics.selection();
                      setOnlyStack(stackOnly);
                    }}
                    style={[styles.filterButton, selected && { backgroundColor: c.accent }]}>
                    <Text style={[appFont(14, 'semibold'), { color: selected ? '#FFFFFF' : c.secondary }]}>
                      {t(stackOnly ? 'cards.filterStack' : 'cards.filterAll')}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {visible.map((id) => (
            <TopicRow key={id} topicId={id} inStack={store.stack.has(id)} />
          ))}
          {visible.length === 0 && onlyStack && (
            <Text style={[appFont(15), styles.emptyText, { color: c.secondary }]}>{t('cards.stackEmptyFiltered')}</Text>
          )}
        </HomeColumn>
      </ScrollView>
      <StatusBarFade />
    </View>
  );
}

/** Zeile: Kurs-Symbol, Thema, Kartenanzahl, Hinzufügen/Im Stapel (FlashcardTopicRow). */
function TopicRow({ topicId, inStack }: { topicId: string; inStack: boolean }) {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const topic = findTopic(topicId)?.topic;
  if (!topic) return null;
  const count = cardsForTopic(lang, topicId).length;
  const area = areaTitle(areaId(topicId), lang);
  const cards = count === 1 ? t('cards.countOne') : t('cards.count', { n: count });
  return (
    <HomeCard radius={22} style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityHint={t('cards.openDeckHint')}
        onPress={() => router.push({ pathname: '/flashcards/[topicId]', params: { topicId } })}
        style={({ pressed }) => [styles.rowMain, { opacity: pressed ? 0.7 : 1 }]}>
        <CourseGlyph area={areaId(topicId)} icon={topic.icon} size={46} />
        <View style={styles.flex}>
          <Text style={[appFont(17, 'bold'), { color: c.ink }]} numberOfLines={2}>
            {topic.title[lang]}
          </Text>
          <Text style={[appFont(13), { color: c.secondary }]}>{area ? `${cards} · ${area}` : cards}</Text>
        </View>
      </Pressable>
      <StackToggle topicId={topicId} title={topic.title[lang]} inStack={inStack} />
    </HomeCard>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  title: { marginTop: 4 },
  stackCard: { marginTop: 18 },
  section: { paddingTop: 28, gap: 12 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4 },
  filter: { flexDirection: 'row', gap: 2, padding: 3, borderRadius: 19, borderWidth: 1 },
  filterButton: { height: 32, paddingHorizontal: 14, borderRadius: 16, justifyContent: 'center' },
  emptyText: { paddingHorizontal: 4, paddingTop: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  rowMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14 },
});
