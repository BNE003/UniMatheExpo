/**
 * Legt die Meme-Bewertungskarte über die App: schwebende Karte mit Überschrift, Meme und blauem Knopf.
 * Dahinter wird die App abgedunkelt und (ab Android 12) weichgezeichnet. Der Witz entsteht allein aus
 * Überschrift und Bild – darum keine weiteren Texte.
 */
import { Image } from 'expo-image';
import { useEffect, useRef, type ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import { FlashcardPrimaryButton } from '@/features/flashcards/FlashcardPrimaryButton';
import { haptics } from '@/features/haptics';
import { useT } from '@/i18n';
import { useHomeColors } from '@/theme/homeStyle';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont, withAlpha } from '@/theme/tokens';

import type { DismissMethod } from './analytics';
import { memeReviewClicked, memeReviewDidHide, memeReviewDidShow, memeReviewDismissed, useMemeReviewVisible } from './index';
import { useMemeReviewTrigger } from './useMemeReviewTrigger';

const OPEN_MS = 320;
const CLOSE_MS = 200;
const BLUR = 8;
const MAX_WIDTH = 420;
const PADDING = 20;
/** Originalmaße des Bildes (425 × 310) */
const MEME_RATIO = 425 / 310;

export function MemeReviewLayer({ children }: { children: ReactNode }) {
  useMemeReviewTrigger();
  const visible = useMemeReviewVisible();
  const progress = useSharedValue(0);
  // Bleibt immer verbunden, damit nach dem Schließen sicher keine Unschärfe zurückbleibt (0 = kein Effekt).
  const blur = useAnimatedStyle(() => ({ filter: [{ blur: progress.get() * BLUR }] }));
  return (
    <>
      <Animated.View style={[styles.flex, blur]}>{children}</Animated.View>
      {visible && <MemeReviewCard progress={progress} />}
    </>
  );
}

function MemeReviewCard({ progress }: { progress: SharedValue<number> }) {
  const c = useHomeColors();
  const { scheme } = useTheme();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const reducedMotion = useReducedMotion();
  const closing = useRef(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Das Bild ist der Mittelpunkt; auf niedrigen Bildschirmen begrenzt die Höhe seine Breite.
  const cardWidth = Math.min(width * 0.88, MAX_WIDTH);
  const imageWidth = Math.min(cardWidth - 2 * PADDING, height * 0.45 * MEME_RATIO);

  useEffect(
    () => () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
      progress.set(0);
    },
    [progress],
  );

  const open = () => {
    // Reines Einblenden bleibt auch bei reduzierter Bewegung; nur das Skalieren entfällt (unten).
    progress.set(withTiming(1, { duration: OPEN_MS, easing: Easing.out(Easing.cubic), reduceMotion: ReduceMotion.Never }));
    memeReviewDidShow();
  };

  /** Läuft genau einmal, egal wie schnell mehrfach getippt wird. */
  const close = (action: () => void) => {
    if (closing.current) return;
    closing.current = true;
    action();
    progress.set(withTiming(0, { duration: CLOSE_MS, easing: Easing.in(Easing.quad), reduceMotion: ReduceMotion.Never }));
    hideTimer.current = setTimeout(memeReviewDidHide, CLOSE_MS + 20);
  };
  const dismiss = (method: DismissMethod) => close(() => memeReviewDismissed(method));
  const rate = () =>
    close(() => {
      haptics.light();
      void memeReviewClicked();
    });

  const scrim = useAnimatedStyle(() => ({ opacity: progress.get() }));
  const card = useAnimatedStyle(() => ({
    opacity: progress.get(),
    transform: [{ scale: reducedMotion ? 1 : 0.92 + 0.08 * progress.get() }],
  }));

  return (
    <Modal visible transparent animationType="none" onShow={open} onRequestClose={() => dismiss('android_back')} statusBarTranslucent navigationBarTranslucent>
      <Animated.View style={[StyleSheet.absoluteFill, styles.scrim, scrim]} />
      <Pressable style={StyleSheet.absoluteFill} onPress={() => dismiss('backdrop')} accessible={false} />
      <View pointerEvents="box-none" style={[styles.center, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 12 }]}>
        <Animated.View
          accessibilityViewIsModal
          style={[
            styles.card,
            { width: cardWidth, backgroundColor: c.card, borderColor: scheme === 'dark' ? c.border : 'transparent' },
            card,
          ]}>
          <Text style={[appFont(21, 'bold'), styles.title, { color: c.ink }]} accessibilityRole="header" maxFontSizeMultiplier={1.3}>
            {t('memeReview.title')}
          </Text>
          <Image
            source={require('@/assets/images/review/meme.jpg')}
            contentFit="contain"
            style={[styles.image, { width: imageWidth, height: imageWidth / MEME_RATIO }]}
          />
          <View style={styles.button}>
            <FlashcardPrimaryButton title={t('memeReview.rate')} icon={icons.star} fontSize={19} onPress={rate} />
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('settings.close')}
            hitSlop={10}
            onPress={() => dismiss('close_button')}
            style={({ pressed }) => [styles.close, { backgroundColor: withAlpha(c.ink, pressed ? 0.12 : 0.06) }]}>
            <Icon name={icons.close} size={16} color={c.secondary} />
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrim: { backgroundColor: 'rgba(10, 14, 24, 0.5)' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: {
    alignItems: 'center',
    gap: 18,
    padding: PADDING,
    borderRadius: 28,
    borderWidth: 1,
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.22)',
  },
  // Oben Platz für das X, damit es die Überschrift nie berührt
  title: { textAlign: 'center', lineHeight: 28, paddingTop: 26, paddingHorizontal: 4 },
  image: { borderRadius: 16 },
  button: { alignSelf: 'stretch' },
  close: { position: 'absolute', top: 12, right: 12, width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
});
