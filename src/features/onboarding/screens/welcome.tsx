/**
 * 1 · Willkommen (WelcomeOnboardingView): Logo, schwebende Collage aus App-Karten, gelb hinterlegte
 * Überschrift und „Los geht's“.
 */
import { Image } from 'expo-image';
import { useEffect, type ReactNode } from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useSharedValue, withRepeat, withTiming, type SharedValue } from 'react-native-reanimated';

import { Icon } from '@/components/ui';
import { appFont, displayFont, serifItalic } from '@/theme/tokens';

import { Appear, Card, HighlightTitle, OB, PrimaryButton, obIcon, useLayout, useOnboarding } from '../kit';

export function WelcomeScreen() {
  const { next, t } = useOnboarding();
  const { compact } = useLayout();
  // Sanftes Schweben der Collage (−6 … +6 pt), bei reduzierter Bewegung aus.
  const drift = useSharedValue(-6);
  useEffect(() => {
    drift.set(withRepeat(withTiming(6, { duration: 2800, easing: Easing.inOut(Easing.ease), reduceMotion: ReduceMotion.System }), -1, true));
  }, [drift]);

  return (
    <View style={styles.page}>
      <Appear style={styles.brand}>
        <Image source={require('@/assets/images/onboarding/logo-square.png')} style={styles.logo} accessibilityIgnoresInvertColors />
        <Text style={[appFont(20, 'bold'), styles.white]}>UniMathe</Text>
      </Appear>

      <View style={styles.spacer} />
      <Appear delay={0.1}>
        <Collage height={compact ? 250 : 330} drift={drift} />
      </Appear>
      <View style={styles.spacer} />

      <Appear delay={0.2}>
        <HighlightTitle line1={t('Mathe an der Uni,', 'University math,')} line2={t('endlich verstehen.', 'finally understood.')} size={compact ? 34 : 40} />
      </Appear>
      <Appear delay={0.28} style={styles.top14}>
        <Text style={[appFont(16, 'medium'), styles.lead]}>
          {t(
            'Erklärvideos, Aufgaben mit Lösungsweg und echte Probeklausuren – in einem Plan, der zu dir passt.',
            'Explainer videos, exercises with worked solutions and real practice exams – in a plan that fits you.',
          )}
        </Text>
      </Appear>
      <Appear delay={0.36} style={{ marginTop: compact ? 20 : 28 }}>
        <PrimaryButton title={t("Los geht's", "Let's go")} onPress={next} />
      </Appear>
      <Appear delay={0.42}>
        <Text style={[appFont(13, 'semibold'), styles.hint]}>{t('In 1 Minute zu deinem persönlichen Lernplan', 'Your personal study plan in 1 minute')}</Text>
      </Appear>
    </View>
  );
}

/** Element mittig platziert, um (x, y) verschoben, gedreht und mit dem Schweben (Faktor) bewegt. */
function Placed({
  x,
  y,
  rotate,
  factor,
  width,
  drift,
  children,
}: {
  x: number;
  y: number;
  rotate: number;
  factor: number;
  width?: number;
  drift: SharedValue<number>;
  children: ReactNode;
}) {
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x }, { translateY: y + drift.get() * factor }, { rotate: `${rotate}deg` }] }));
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]} pointerEvents="none">
      <Animated.View style={[width ? { width } : null, style]}>{children}</Animated.View>
    </View>
  );
}

/** Kleine Collage aus App-Karten, die sanft schweben (WelcomeCollage). */
function Collage({ height, drift }: { height: number; drift: SharedValue<number> }) {
  const { t } = useOnboarding();
  const { width: screen } = useWindowDimensions();
  const w = Math.min(screen, 560) - 40;
  const h = height;

  const chip = (symbol: string, size: number) => (
    <Card radius={size * 0.3} depth={3} style={[styles.chip, { width: size, height: size }]}>
      <Text style={[serifItalic(size * 0.5), styles.upright, { color: OB.blue }]} allowFontScaling={false}>
        {symbol}
      </Text>
    </Card>
  );

  return (
    <View style={{ height }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Placed drift={drift} x={w * 0.36} y={-h * 0.36} rotate={10} factor={-1}>
        {chip('∫', 54)}
      </Placed>
      <Placed drift={drift} x={-w * 0.4} y={h * 0.02} rotate={-12} factor={1}>
        {chip('π', 46)}
      </Placed>
      <Placed drift={drift} x={w * 0.38} y={h * 0.34} rotate={8} factor={1}>
        {chip('Σ', 50)}
      </Placed>

      <Placed drift={drift} x={-w * 0.08} y={-h * 0.27} rotate={-5} factor={1} width={Math.min(w * 0.74, 300)}>
        <Card style={styles.lesson}>
          <View style={styles.row12}>
            <View style={styles.lessonIcon}>
              <Text style={[serifItalic(24), styles.upright, { color: OB.blue }]} allowFontScaling={false}>
                ∫
              </Text>
            </View>
            <View style={styles.flex}>
              <Text style={[appFont(16, 'bold'), { color: OB.navy }]} numberOfLines={1} adjustsFontSizeToFit>
                {t('Integralrechnung', 'Integral calculus')}
              </Text>
              <Text style={[appFont(13, 'medium'), { color: OB.muted }]} numberOfLines={1}>
                {t('Schritt 4 von 12', 'Step 4 of 12')}
              </Text>
            </View>
          </View>
          <View style={styles.lessonTrack}>
            <View style={styles.lessonFill} />
          </View>
        </Card>
      </Placed>

      <Placed drift={drift} x={w * 0.13} y={h * 0.03} rotate={5} factor={-1} width={Math.min(w * 0.6, 240)}>
        <Card fill={OB.yellow} style={styles.exam}>
          <Text style={[appFont(11, 'bold'), styles.examKicker]}>{t('PROBEKLAUSUR', 'PRACTICE EXAM')}</Text>
          <View style={styles.examScore}>
            <Text style={[displayFont(36), { color: OB.navy, letterSpacing: -1.5 }]}>86</Text>
            <Text style={[appFont(14, 'bold'), { color: OB.navy }]} numberOfLines={1}>
              {t('/ 100 Punkte', '/ 100 points')}
            </Text>
          </View>
        </Card>
      </Placed>

      <Placed drift={drift} x={-w * 0.1} y={h * 0.32} rotate={-3} factor={0.6} width={Math.min(w * 0.62, 250)}>
        <View style={styles.solved}>
          <View style={styles.solvedCheck}>
            <Icon name={obIcon('checkmark')} size={16} color={OB.navy} />
          </View>
          <View style={styles.flex}>
            <Text style={[appFont(16, 'bold'), styles.white]} numberOfLines={1} adjustsFontSizeToFit>
              {t('Aufgabe gelöst', 'Exercise solved')}
            </Text>
            <Text style={[appFont(13, 'medium'), styles.white75]} numberOfLines={1} adjustsFontSizeToFit>
              {t('mit Lösungsweg', 'with full worked solution')}
            </Text>
          </View>
        </View>
      </Placed>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  white: { color: '#FFFFFF' },
  white75: { color: 'rgba(255, 255, 255, 0.75)' },
  center: { alignItems: 'center', justifyContent: 'center' },
  page: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 20 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 12 },
  logo: { width: 40, height: 40, borderRadius: 11, borderWidth: 2, borderColor: 'rgba(255, 255, 255, 0.9)' },
  spacer: { flex: 1, minHeight: 6 },
  top14: { marginTop: 14 },
  lead: { color: 'rgba(255, 255, 255, 0.92)' },
  hint: { color: 'rgba(255, 255, 255, 0.85)', textAlign: 'center', paddingTop: 14, paddingBottom: 10 },
  upright: { fontStyle: 'normal' },
  chip: { alignItems: 'center', justifyContent: 'center' },
  row12: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  lesson: { padding: 14, gap: 10 },
  lessonIcon: { width: 42, height: 42, borderRadius: 12, backgroundColor: OB.softBlue, alignItems: 'center', justifyContent: 'center' },
  lessonTrack: { height: 6, borderRadius: 3, backgroundColor: OB.softBlue, overflow: 'hidden' },
  lessonFill: { width: '33%', height: 6, borderRadius: 3, backgroundColor: OB.blue },
  exam: { padding: 14, gap: 4 },
  examKicker: { color: 'rgba(14, 24, 56, 0.7)', letterSpacing: 0.8 },
  examScore: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  solved: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 20, backgroundColor: OB.navy },
  solvedCheck: { width: 34, height: 34, borderRadius: 17, backgroundColor: OB.yellow, alignItems: 'center', justifyContent: 'center' },
});
