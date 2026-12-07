/**
 * Vorder- und Rückseite einer Karteikarte (FlashcardFace in Views/FlashcardReviewView.swift):
 * Thema, Kartenart, Frage mit Formel, aufdeckbare Antwort mit Erklärung und Link zur Lektion.
 *
 * Die beiden Formel-WebViews bleiben über alle Karten bestehen und bekommen nur neues HTML; eine neue
 * Karte wird erst eingeblendet, wenn ihre Frage gesetzt ist. Die Antwort wird schon vorab unsichtbar
 * gesetzt, damit das Aufdecken sofort geht.
 */
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { HomeCard } from '@/components/home';
import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import { findTopic } from '@/content/load';
import type { Flashcard } from '@/content/types';
import { cardTopicId, kindTitle } from '@/domain/flashcards';
import { useLang, useT } from '@/i18n';
import { MathView, type RenderInfo } from '@/math/MathView';
import { flashcardAnswerHtml, flashcardQuestionHtml, type FlashcardHtmlColors } from '@/math/templates';
import { useFlashcardColors, useHomeColors } from '@/theme/homeStyle';
import { appFont } from '@/theme/tokens';
import { haptics } from '@/features/haptics';

/** Spätestens dann zeigen, auch wenn eine Rückmeldung des Renderers ausbleibt */
const FALLBACK_MS = 900;

export function FlashcardFace({
  card,
  revealed,
  onReveal,
  badge,
  badgeColor,
  showsLeechHint = false,
}: {
  card: Flashcard;
  revealed: boolean;
  onReveal: () => void;
  /** Text rechts oben, z. B. die Lernphase oder „Karte 3 von 5“ */
  badge: string;
  badgeColor?: string;
  showsLeechHint?: boolean;
}) {
  const c = useHomeColors();
  const f = useFlashcardColors();
  const lang = useLang();
  const t = useT();
  const topic = findTopic(cardTopicId(card.id))?.topic;

  // Erklärung gehört zur Karte; beim Kartenwechsel wieder zu.
  const [explained, setExplained] = useState<string | null>(null);
  const showExplanation = explained === card.id;

  const htmlColors: FlashcardHtmlColors = useMemo(
    () => ({
      blueSoft: f.blueSoft,
      yellowSoft: f.yellowSoft,
      yellowBorder: f.yellowBorder,
      yellowText: f.yellowText,
      explanationFill: c.background,
      border: c.border,
      secondary: c.secondary,
    }),
    [f, c],
  );
  const questionHtml = useMemo(() => flashcardQuestionHtml(card, lang, htmlColors), [card, lang, htmlColors]);
  const answerHtml = useMemo(
    () => flashcardAnswerHtml(card, lang, htmlColors, showExplanation),
    [card, lang, htmlColors, showExplanation],
  );

  // Einblenden, sobald die Frage der aktuellen Karte gesetzt ist.
  const [doneQuestion, setDoneQuestion] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState<string | null>(null);
  const ready = doneQuestion === questionHtml || timedOut === card.id;
  const opacity = useSharedValue(0);
  useEffect(() => {
    if (ready) {
      opacity.set(withTiming(1, { duration: 200 }));
      return;
    }
    opacity.set(0);
    const timer = setTimeout(() => setTimedOut(card.id), FALLBACK_MS);
    return () => clearTimeout(timer);
  }, [ready, card.id, opacity]);
  const fade = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  const eyebrow = (text: string) => (
    <Text style={[appFont(12, 'bold'), styles.eyebrow, { color: c.secondary }]}>{text}</Text>
  );

  return (
    <HomeCard radius={30} style={styles.card}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View style={fade}>
          <View style={styles.topRow}>
            {topic && (
              <Text style={[appFont(13, 'bold'), styles.topicChip, { color: c.accentText, backgroundColor: c.accentSoft }]} numberOfLines={1}>
                {topic.title[lang]}
              </Text>
            )}
            <View style={styles.flex} />
            <Text style={[appFont(13, 'bold'), { color: badgeColor ?? c.secondary }]} numberOfLines={1}>
              {badge}
            </Text>
          </View>

          {showsLeechHint && (
            <View style={[styles.leech, { backgroundColor: f.redSoft }]}>
              <Icon name={icons.warning} size={13} color={f.redText} />
              <Text style={[appFont(13, 'semibold'), styles.flex, { color: f.redText }]}>{t('card.leech')}</Text>
            </View>
          )}

          <View style={styles.gap16}>
            {eyebrow(kindTitle(card.type, lang, { de: 'Frage', en: 'Question' }).toUpperCase())}
          </View>
          <MathView
            html={questionHtml}
            estimatedHeight={60}
            style={styles.gap6}
            onRendered={(info: RenderInfo) => setDoneQuestion(info.html)}
          />

          <View style={revealed ? undefined : styles.hidden} pointerEvents={revealed ? 'auto' : 'none'}>
            <View style={[styles.divider, { borderColor: c.border }]} />
            {eyebrow(t('card.answer'))}
            <MathView
              html={answerHtml}
              estimatedHeight={80}
              style={styles.gap8}
              onAction={(action) => {
                if (action !== 'explain') return;
                haptics.selection();
                setExplained(showExplanation ? null : card.id);
              }}
            />
            {topic && (
              <Pressable
                accessibilityRole="link"
                hitSlop={8}
                onPress={() => router.push({ pathname: '/lesson/[topicId]', params: { topicId: topic.id } })}
                style={({ pressed }) => [styles.lessonLink, { opacity: pressed ? 0.6 : 1 }]}>
                <Text style={[appFont(15, 'semibold'), { color: c.accentText }]}>{t('card.stepByStep')}</Text>
                <Icon name={icons.chevronRight} size={12} color={c.accentText} />
              </Pressable>
            )}
          </View>
        </Animated.View>
      </ScrollView>

      {!revealed && (
        <>
          <Text style={[appFont(13, 'medium'), styles.tapHint, { color: c.tertiary }]}>{t('card.tapHint')}</Text>
          {/* Die ganze Karte deckt auf; die Formel-WebViews würden das Tippen sonst abfangen. */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('card.showAnswer')}
            onPress={onReveal}
            style={StyleSheet.absoluteFill}
          />
        </>
      )}
    </HomeCard>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: { flex: 1, overflow: 'hidden' },
  scroll: { padding: 20 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  topicChip: { flexShrink: 1, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 14, overflow: 'hidden' },
  leech: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginTop: 12, paddingHorizontal: 12, paddingVertical: 9, borderRadius: 14 },
  eyebrow: { letterSpacing: 1.4 },
  gap16: { marginTop: 16 },
  gap6: { marginTop: 6 },
  gap8: { marginTop: 8 },
  hidden: { position: 'absolute', left: 0, right: 0, top: 0, opacity: 0 },
  divider: { borderTopWidth: 1.5, borderStyle: 'dashed', marginVertical: 20 },
  lessonLink: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 16, alignSelf: 'flex-start' },
  tapHint: { textAlign: 'center', paddingHorizontal: 20, paddingBottom: 18 },
});
