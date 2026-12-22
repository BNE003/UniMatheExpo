/**
 * Tägliche Abfrage im Vollbild (FlashcardReviewView.swift): Frage, aufdeckbare Antwort und vier
 * Bewertungsknöpfe mit dem nächsten Abstand; die letzte Bewertung lässt sich zurücknehmen.
 */
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ExamCircleButton } from '@/components/exam';
import { HomeCard, HomePageBackground } from '@/components/home';
import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import { CARD_RATINGS, type CardRating, intervalLabel, labelUntil } from '@/domain/flashcards';
import { FlashcardFace } from '@/features/flashcards/FlashcardFace';
import { FlashcardPrimaryButton } from '@/features/flashcards/FlashcardPrimaryButton';
import { useReviewSession } from '@/features/flashcards/sessions';
import { useLang, useT } from '@/i18n';
import { previewRating, stateFor } from '@/storage/flashcards';
import { phaseColors, useFlashcardColors, useHomeColors } from '@/theme/homeStyle';
import { appFont, displayFont, withAlpha } from '@/theme/tokens';
import { haptics, useSuccessHaptic } from '@/features/haptics';
import { reviewSessionEarnsReview } from '@/domain/reviewPrompt';
import { recordLearningActivity } from '@/features/memeReview';
import { requestReview } from '@/features/review';

export default function FlashcardReviewScreen() {
  const c = useHomeColors();
  const f = useFlashcardColors();
  const lang = useLang();
  const t = useT();
  const insets = useSafeAreaInsets();
  const session = useReviewSession(lang);
  const [revealed, setRevealed] = useState(false);
  // Zeitpunkt für die Beschriftungen; wird beim Aufdecken neu gesetzt.
  const [now, setNow] = useState(Date.now);
  useSuccessHaptic(session.isFinished, () => {
    recordLearningActivity();
    if (reviewSessionEarnsReview(session.total)) requestReview('flashcardsCompleted');
  });
  const reveal = () => {
    if (revealed) return;
    haptics.selection();
    setNow(Date.now());
    setRevealed(true);
  };

  const phaseTitle = (phase: 'new' | 'learning' | 'review') => t(`cards.phase.${phase}`);
  const ratingColors: Record<CardRating, { fill: string; text: string; border: string }> = {
    again: { fill: f.redSoft, text: f.redText, border: f.redBorder },
    hard: { fill: f.yellowSoft, text: f.yellowText, border: f.yellowBorder },
    good: { fill: f.greenSoft, text: f.greenText, border: f.greenBorder },
    easy: { fill: f.blueSoft, text: f.blueText, border: f.blueBorder },
  };

  const rate = (rating: CardRating) => {
    if (rating === 'again') haptics.rigid();
    else haptics.light();
    setRevealed(false);
    session.rate(rating);
  };
  const undo = () => {
    haptics.light();
    setRevealed(false);
    session.undo();
  };

  const card = session.current;
  const cardState = card ? stateFor(card) : null;
  const shownPhase = cardState ? (cardState.phase === 'relearning' ? 'learning' : cardState.phase) : 'new';

  return (
    <View style={[styles.flex, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 8 }]}>
      <HomePageBackground />
      <View style={styles.column}>
        {/* Kopfzeile */}
        <View style={styles.topBar}>
          <ExamCircleButton icon={icons.close} label={t('card.close')} onPress={() => router.back()} />
          <View style={styles.flex}>
            <View style={styles.progressHead}>
              <Text style={[appFont(16, 'bold'), { color: c.ink }]}>{t('review.title')}</Text>
              <Text style={[appFont(13, 'semibold'), { color: c.secondary }]}>
                {t('review.progress', { done: session.done, total: session.total })}
              </Text>
            </View>
            <View style={[styles.track, { backgroundColor: c.border }]}>
              <View style={[styles.bar, { backgroundColor: c.accent, width: `${(100 * session.done) / Math.max(session.total, 1)}%` }]} />
            </View>
          </View>
          {session.canUndo && (
            <Animated.View entering={ZoomIn.duration(200)}>
              <ExamCircleButton icon={icons.undo} label={t('review.undo')} onPress={undo} />
            </Animated.View>
          )}
        </View>

        {!session.isFinished && (
          <View style={styles.chips}>
            {(['new', 'learning', 'review'] as const).map((phase) => {
              const colors = phaseColors(phase, f);
              return (
                <Text key={phase} style={[appFont(13, 'bold'), styles.chip, { color: colors.text, backgroundColor: colors.fill }]}>
                  {phaseTitle(phase)} {session.counts[phase]}
                </Text>
              );
            })}
          </View>
        )}

        {/* Karte */}
        <View style={styles.cardArea}>
          {card && cardState ? (
            <FlashcardFace
              card={card}
              revealed={revealed}
              onReveal={reveal}
              badge={phaseTitle(shownPhase)}
              badgeColor={phaseColors(cardState.phase, f).text}
              showsLeechHint={cardState.isLeech}
            />
          ) : (
            <Animated.View entering={ZoomIn.springify().damping(18)} style={styles.flex}>
              <HomeCard radius={30} style={styles.finished}>
                <View style={[styles.checkCircle, { backgroundColor: c.success, boxShadow: `0 6px 14px ${withAlpha(c.success, 0.35)}` }]}>
                  <Icon name={icons.check} size={34} color="#FFFFFF" />
                </View>
                <Text style={[displayFont(34), { color: c.ink }]}>{t('review.finished')}</Text>
                <Text style={[appFont(16), styles.center, { color: c.secondary }]}>
                  {session.total === 1 ? t('review.reviewedOne') : t('review.reviewedMany', { n: session.total })}
                </Text>
                <Text style={[appFont(15), styles.center, { color: c.tertiary }]}>
                  {session.nextLearningDue !== null
                    ? t('review.learningBack', { time: labelUntil(session.nextLearningDue, now, lang) })
                    : t('review.tomorrow')}
                </Text>
              </HomeCard>
            </Animated.View>
          )}
        </View>

        {/* Knöpfe unten */}
        <View style={styles.bottom}>
          {session.isFinished ? (
            <FlashcardPrimaryButton title={t('review.done')} onPress={() => router.back()} />
          ) : card && revealed ? (
            <Animated.View entering={FadeIn.duration(180)} style={styles.ratings}>
              {CARD_RATINGS.map((rating) => {
                const colors = ratingColors[rating];
                return (
                  <Pressable
                    key={rating}
                    accessibilityRole="button"
                    onPress={() => rate(rating)}
                    style={({ pressed }) => [
                      styles.rating,
                      { backgroundColor: colors.fill, borderColor: colors.border, opacity: pressed ? 0.75 : 1 },
                    ]}>
                    <Text style={[appFont(16, 'bold'), { color: colors.text }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
                      {t(`review.${rating}`)}
                    </Text>
                    <Text style={[appFont(12, 'semibold'), { color: colors.text, opacity: 0.85 }]} numberOfLines={1}>
                      {intervalLabel(previewRating(card, rating, now), now, lang)}
                    </Text>
                  </Pressable>
                );
              })}
            </Animated.View>
          ) : (
            <FlashcardPrimaryButton title={t('card.showAnswer')} onPress={reveal} />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { textAlign: 'center' },
  column: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: 16 },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  progressHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  track: { height: 6, borderRadius: 3, overflow: 'hidden' },
  bar: { height: 6, borderRadius: 3 },
  chips: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 16 },
  chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14, overflow: 'hidden', fontVariant: ['tabular-nums'] },
  cardArea: { flex: 1, marginTop: 14 },
  finished: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, padding: 24 },
  checkCircle: { width: 84, height: 84, borderRadius: 42, alignItems: 'center', justifyContent: 'center' },
  bottom: { marginTop: 16 },
  ratings: { flexDirection: 'row', gap: 8 },
  rating: { flex: 1, height: 62, borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center', gap: 3, paddingHorizontal: 4 },
});
