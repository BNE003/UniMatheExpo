/**
 * Lernrunde eines Themas im Vollbild (FlashcardRoundView.swift): aufdecken, selbst einschätzen
 * („Gewusst“ / „Nochmal“), am Ende eine Auswertung. Unabhängig vom verteilten Wiederholen.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, FadeIn, ZoomIn, useAnimatedProps, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';

import { ExamCircleButton } from '@/components/exam';
import { HomeActionButton, HomeCard, HomePageBackground, SegmentedProgressBar } from '@/components/home';
import { Icon } from '@/components/ui';
import { icons, type IconName } from '@/content/icons';
import { findTopic } from '@/content/load';
import { FlashcardFace } from '@/features/flashcards/FlashcardFace';
import { FlashcardPrimaryButton } from '@/features/flashcards/FlashcardPrimaryButton';
import { useRoundSession } from '@/features/flashcards/sessions';
import { useLang, useT } from '@/i18n';
import { cardsForTopic } from '@/storage/flashcards';
import { useFlashcardColors, useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont } from '@/theme/tokens';
import { haptics, useSuccessHaptic } from '@/features/haptics';
import { roundEarnsReview } from '@/domain/reviewPrompt';
import { recordLearningActivity } from '@/features/memeReview';
import { requestReview } from '@/features/review';

export default function FlashcardRoundScreen() {
  const { topicId, shuffle } = useLocalSearchParams<{ topicId: string; shuffle?: string }>();
  const c = useHomeColors();
  const f = useFlashcardColors();
  const lang = useLang();
  const t = useT();
  const insets = useSafeAreaInsets();
  const deck = cardsForTopic(lang, topicId);
  const session = useRoundSession(deck, shuffle === '1');
  const [revealed, setRevealed] = useState(false);
  const topicTitle = findTopic(topicId)?.topic.title[lang] ?? '';

  // Nur nach einer gelungenen Runde nach einer Bewertung fragen, nicht nach einem Frust-Erlebnis.
  useSuccessHaptic(session.isFinished, () => {
    recordLearningActivity();
    if (roundEarnsReview(session.total, session.knownCount)) requestReview('flashcardsCompleted', 1.0);
  });

  const reveal = () => {
    if (revealed) return;
    haptics.selection();
    setRevealed(true);
  };
  const answer = (knew: boolean) => {
    if (knew) haptics.light();
    else haptics.rigid();
    setRevealed(false);
    session.answer(knew);
  };
  const goBack = () => {
    haptics.light();
    setRevealed(false);
    session.goBack();
  };
  const restart = (cards: typeof deck, shuffled: boolean) => {
    haptics.medium();
    setRevealed(false);
    session.restart(cards, shuffled);
  };

  const answerButton = (knew: boolean) => {
    const fill = knew ? f.greenSoft : f.redSoft;
    const text = knew ? f.greenText : f.redText;
    const border = knew ? f.greenBorder : f.redBorder;
    return (
      <Pressable
        accessibilityRole="button"
        onPress={() => answer(knew)}
        style={({ pressed }) => [styles.answer, { backgroundColor: fill, borderColor: border, opacity: pressed ? 0.75 : 1 }]}>
        <Icon name={knew ? icons.check : icons.retry} size={15} color={text} />
        <Text style={[appFont(17, 'bold'), { color: text }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
          {t(knew ? 'round.gotIt' : 'round.notYet')}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={[styles.flex, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 8 }]}>
      <HomePageBackground />
      <View style={styles.column}>
        {/* Kopfzeile */}
        <View style={styles.topBar}>
          <ExamCircleButton icon={icons.close} label={t('card.close')} onPress={() => router.back()} />
          <View style={styles.flex}>
            <View style={styles.progressHead}>
              <Text style={[appFont(16, 'bold'), styles.flex, { color: c.ink }]} numberOfLines={1}>
                {topicTitle}
              </Text>
              {session.isShuffled && (
                <View accessible accessibilityLabel={t('round.shuffled')}>
                  <Icon name={icons.shuffle} size={12} color={c.accentText} />
                </View>
              )}
              <Text
                style={[appFont(13, 'semibold'), styles.tabular, { color: c.secondary }]}
                accessibilityLabel={t('round.progressA11y', { n: session.index, total: session.total })}>
                {Math.min(session.index, session.total)}/{session.total}
              </Text>
            </View>
            <SegmentedProgressBar completed={session.index} total={session.total} />
          </View>
          {session.canGoBack && (
            <Animated.View entering={ZoomIn.duration(200)}>
              <ExamCircleButton icon={icons.undo} label={t('round.previous')} onPress={goBack} />
            </Animated.View>
          )}
        </View>

        {/* Karte oder Auswertung */}
        <View style={styles.cardArea}>
          {session.current ? (
            <FlashcardFace
              card={session.current}
              revealed={revealed}
              onReveal={reveal}
              badge={t('card.badge', { n: session.index + 1, total: session.total })}
            />
          ) : (
            <Summary
              key={session.turn}
              known={session.knownCount}
              total={session.total}
              missed={session.missedCards.length}
              topicTitle={topicTitle}
              repeat={(shuffled) => restart(session.cards, shuffled)}
              repeatMissed={() => restart(session.missedCards, session.isShuffled)}
              isShuffled={session.isShuffled}
            />
          )}
        </View>

        {/* Knöpfe unten */}
        <View style={styles.bottom}>
          {session.isFinished ? (
            <FlashcardPrimaryButton title={t('review.done')} onPress={() => router.back()} />
          ) : revealed ? (
            <Animated.View entering={FadeIn.duration(180)} style={styles.answers}>
              {answerButton(false)}
              {answerButton(true)}
            </Animated.View>
          ) : (
            <FlashcardPrimaryButton title={t('card.showAnswer')} onPress={reveal} />
          )}
        </View>
      </View>
    </View>
  );
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const RING = 118;
const STROKE = 10;
const RADIUS = (RING - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Auswertung einer Runde (FlashcardRoundSummary). */
function Summary({
  known,
  total,
  missed,
  topicTitle,
  repeat,
  repeatMissed,
  isShuffled,
}: {
  known: number;
  total: number;
  missed: number;
  topicTitle: string;
  repeat: (shuffled: boolean) => void;
  repeatMissed: () => void;
  isShuffled: boolean;
}) {
  const c = useHomeColors();
  const t = useT();
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.set(withDelay(150, withTiming(known / Math.max(total, 1), { duration: 900, easing: Easing.bezier(0.3, 0.9, 0.3, 1) })));
  }, [known, total, progress]);
  const ringProps = useAnimatedProps(() => ({ strokeDashoffset: CIRCUMFERENCE * (1 - progress.get()) }));

  const headline =
    total > 0 && known === total ? t('round.allKnown') : known * 2 >= total ? t('round.wellDone') : t('round.keepGoing');

  const secondary = (title: string, icon: IconName, onPress: () => void) => (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.secondary, { backgroundColor: c.accentSoft, opacity: pressed ? 0.75 : 1 }]}>
      <Icon name={icon} size={13} color={c.accentText} />
      <Text style={[appFont(15, 'bold'), styles.centerText, { color: c.accentText }]} numberOfLines={2}>
        {title}
      </Text>
    </Pressable>
  );

  return (
    <Animated.View entering={ZoomIn.springify().damping(18)} style={styles.flex}>
      <HomeCard radius={30} style={styles.summaryCard}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.summary}>
          <View style={styles.ring} accessible accessibilityLabel={t('round.knownA11y', { known, total })}>
            <Svg width={RING} height={RING} style={StyleSheet.absoluteFill}>
              <Circle cx={RING / 2} cy={RING / 2} r={RADIUS} stroke={c.border} strokeWidth={STROKE} fill="none" />
              <AnimatedCircle
                cx={RING / 2}
                cy={RING / 2}
                r={RADIUS}
                stroke={c.success}
                strokeWidth={STROKE}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                animatedProps={ringProps}
                transform={`rotate(-90 ${RING / 2} ${RING / 2})`}
              />
            </Svg>
            <Text style={[displayFont(30), styles.tabular, { color: c.ink }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>
              {known}/{total}
            </Text>
            <Text style={[appFont(13, 'semibold'), { color: c.secondary }]}>{t('round.known')}</Text>
          </View>

          <Text style={[displayFont(32), styles.centerText, styles.top16, { color: c.ink }]} accessibilityRole="header">
            {headline}
          </Text>
          <Text style={[appFont(16), styles.centerText, styles.top6, { color: c.secondary }]}>
            {t('round.detail', { known, total, topic: topicTitle })}
          </Text>

          <View style={styles.actions}>
            <HomeActionButton title={t('round.repeat')} showsArrow={false} blue fill onPress={() => repeat(isShuffled)} />
            <View style={styles.secondaryRow}>
              {secondary(t('round.reshuffle'), icons.shuffle, () => repeat(true))}
              {missed > 0 && missed < total && secondary(t('round.onlyMissed', { n: missed }), icons.retry, repeatMissed)}
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.dismissTo('/cards')}
            style={({ pressed }) => [styles.otherTopic, { opacity: pressed ? 0.6 : 1 }]}>
            <Icon name={icons.topicsGrid} size={14} color={c.accentText} />
            <Text style={[appFont(16, 'semibold'), { color: c.accentText }]}>{t('round.otherTopic')}</Text>
          </Pressable>
        </ScrollView>
      </HomeCard>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  tabular: { fontVariant: ['tabular-nums'] },
  centerText: { textAlign: 'center' },
  top6: { marginTop: 6 },
  top16: { marginTop: 16 },
  column: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: 16 },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  progressHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  cardArea: { flex: 1, marginTop: 14 },
  bottom: { marginTop: 16 },
  answers: { flexDirection: 'row', gap: 10 },
  answer: { flex: 1, minHeight: 58, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, borderRadius: 16, borderWidth: 1 },
  summaryCard: { flex: 1, overflow: 'hidden' },
  summary: { padding: 20, alignItems: 'center' },
  ring: { width: RING, height: RING, alignItems: 'center', justifyContent: 'center', padding: 14, marginTop: 8 },
  actions: { alignSelf: 'stretch', gap: 10, marginTop: 22 },
  secondaryRow: { flexDirection: 'row', gap: 10 },
  secondary: { flex: 1, minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 12, borderRadius: 14 },
  otherTopic: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, minHeight: 48, alignSelf: 'stretch', marginTop: 10 },
});
