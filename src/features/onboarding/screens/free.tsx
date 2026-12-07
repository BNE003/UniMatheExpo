/**
 * 13 · „Und das Beste: 100 % kostenlos.“ – letzter Schritt des Onboardings an der Stelle der
 * iOS-Kaufseite: kein Preis, keine Werbung, kein Abo. „Plan starten“ beendet das Onboarding.
 */
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, ReduceMotion, withDelay, withTiming, type EntryExitAnimationFunction } from 'react-native-reanimated';

import { haptics } from '@/features/haptics';
import { appFont, displayFont } from '@/theme/tokens';

import { Appear, Card, Checkmark, HighlightTitle, IconTile, Lead, OB, OnboardingPage, PrimaryButton, useLayout, useOnboarding } from '../kit';

const STICKER_DELAY = 520;

/** Aufkleber „Für immer“ ploppt ruhig auf, mit kleinem Überschwinger statt Federn. */
const stickerEntering: EntryExitAnimationFunction = () => {
  'worklet';
  const base = { reduceMotion: ReduceMotion.System };
  return {
    initialValues: { opacity: 0, transform: [{ scale: 0.7 }, { rotate: '0deg' }] },
    animations: {
      opacity: withDelay(STICKER_DELAY, withTiming(1, { ...base, duration: 200, easing: Easing.out(Easing.cubic) })),
      transform: [
        { scale: withDelay(STICKER_DELAY, withTiming(1, { ...base, duration: 360, easing: Easing.out(Easing.back(1.6)) })) },
        { rotate: withDelay(STICKER_DELAY, withTiming('8deg', { ...base, duration: 360, easing: Easing.out(Easing.cubic) })) },
      ],
    },
  };
};

export function FreeScreen({ onStart }: { onStart: () => void }) {
  const { lang, t } = useOnboarding();
  const { compact } = useLayout();

  useEffect(() => {
    const id = setTimeout(haptics.success, STICKER_DELAY + 160);
    return () => clearTimeout(id);
  }, []);

  const points = [
    { icon: 'nosign', title: t('Keine Werbung', 'No ads'), detail: t('Nichts unterbricht dich beim Lernen.', 'Nothing interrupts your learning.') },
    { icon: 'creditcard', title: t('Kein Abo', 'No subscription'), detail: t('Keine Testphase, keine Kündigung, keine Käufe.', 'No trial, no cancelling, no purchases.') },
    { icon: 'lock.open', title: t('Alles freigeschaltet', 'Everything unlocked'), detail: t('Jedes Video, jede Aufgabe, jede Klausur.', 'Every video, exercise and exam.') },
  ];
  const price = lang === 'de' ? '0 €' : '€0';

  return (
    <OnboardingPage footer={<PrimaryButton title={t('Plan starten', 'Start my plan')} onPress={onStart} />}>
      <Appear>
        <HighlightTitle line1={t('Und das Beste:', 'And the best part:')} line2={t('100 % kostenlos.', '100% free.')} />
      </Appear>
      <Appear delay={0.05} style={styles.top14}>
        <Lead>{t('UniMathe gehört dir ganz – ohne Werbung, ohne Abo und ohne versteckte Kosten.', 'UniMathe is all yours – no ads, no subscription and no hidden costs.')}</Lead>
      </Appear>

      <Appear delay={0.12} style={compact ? styles.top22 : styles.top30}>
        <Card fill={OB.yellow} radius={26} depth={5} style={styles.price}>
          <View style={styles.priceRow} accessible accessibilityLabel={t('Preis: 0 Euro, für immer', 'Price: 0 euros, forever')}>
            <Text style={[displayFont(compact ? 58 : 70), styles.priceValue]} numberOfLines={1}>
              {price}
            </Text>
            <View style={styles.priceText}>
              <Text style={[appFont(17, 'bold'), { color: OB.navy }]}>{t('Alles drin', 'All included')}</Text>
              <Text style={[appFont(14, 'medium'), { color: OB.muted }]}>
                {t('Videos, Aufgaben, Karteikarten und Probeklausuren', 'Videos, exercises, flashcards and practice exams')}
              </Text>
            </View>
          </View>
          <Animated.View entering={stickerEntering} style={styles.sticker} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <Text style={[appFont(14, 'bold'), { color: OB.navy }]}>{t('Für immer', 'Forever')}</Text>
          </Animated.View>
        </Card>
      </Appear>

      <View style={[styles.points, compact ? styles.top16 : styles.top22]}>
        {points.map((point, index) => (
          <Appear key={point.icon} delay={0.22 + index * 0.08}>
            <Card>
              <View style={styles.pointInner} accessible accessibilityLabel={`${point.title}. ${point.detail}`}>
                <IconTile icon={point.icon} size={compact ? 40 : 44} />
                <View style={styles.pointText}>
                  <Text style={[appFont(17, 'bold'), { color: OB.navy }]}>{point.title}</Text>
                  <Text style={[appFont(14, 'medium'), { color: OB.muted }]}>{point.detail}</Text>
                </View>
                <Checkmark selected />
              </View>
            </Card>
          </Appear>
        ))}
      </View>
    </OnboardingPage>
  );
}

const styles = StyleSheet.create({
  top14: { marginTop: 14 },
  top16: { marginTop: 16 },
  top22: { marginTop: 22 },
  top30: { marginTop: 30 },
  price: { paddingHorizontal: 20, paddingVertical: 18 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  priceValue: { color: OB.navy, letterSpacing: -2.5 },
  priceText: { flex: 1, gap: 3 },
  sticker: {
    position: 'absolute',
    top: -14,
    right: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: OB.navy,
  },
  points: { gap: 12 },
  pointInner: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 14, minHeight: 70 },
  pointText: { flex: 1, gap: 3 },
});
