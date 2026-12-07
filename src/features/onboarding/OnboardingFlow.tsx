/**
 * Ablauf des Onboardings (OnboardingCoordinator.swift, OnboardingManager.swift): dreizehn Schritte auf
 * blauem Karoraster, oben Zurück und Fortschritt (nicht auf der Willkommensseite). Statt der
 * Kaufseite zeigt der letzte Schritt, dass alles kostenlos und ohne Werbung ist; „Plan starten“
 * startet dort den Lernplan.
 * Die Android-Zurück-Taste geht einen Schritt zurück; der Ladescreen wird dabei übersprungen.
 */
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useState, type ComponentType } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import Animated, { Easing, withTiming, type EntryExitAnimationFunction } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLang } from '@/i18n';
import { createPlanFromOnboarding } from '@/storage/learningPlan';
import { completeOnboarding, loadAnswers, loadOnboardingScreen, saveAnswers, saveOnboardingScreen, type OnboardingAnswers } from '@/storage/onboarding';
import { ForcedScheme } from '@/theme/ThemeProvider';

import { GridBackground, OnboardingContext, OnboardingHeader, makeT, type OnboardingContextValue } from './kit';
import { ExamPreviewScreen, HurdleSolutionsScreen, TopicShowcaseScreen } from './screens/content';
import { FreeScreen } from './screens/free';
import { BuildingPlanScreen, PlanSummaryScreen } from './screens/plan';
import { DailyTimeScreen, ExamSelectionScreen, ExamTimingScreen, FitnessScreen, GoalScreen, HurdlesScreen } from './screens/questions';
import { WelcomeScreen } from './screens/welcome';

const SCREENS = [
  'welcome',
  'examSelection',
  'examPreview',
  'examTiming',
  'fitness',
  'hurdles',
  'hurdleSolutions',
  'goal',
  'dailyTime',
  'topicsShowcase',
  'buildingPlan',
  'planSummary',
  'free',
] as const;
type Screen = (typeof SCREENS)[number];

const COMPONENTS: Record<Exclude<Screen, 'free'>, ComponentType> = {
  welcome: WelcomeScreen,
  examSelection: ExamSelectionScreen,
  examPreview: ExamPreviewScreen,
  examTiming: ExamTimingScreen,
  fitness: FitnessScreen,
  hurdles: HurdlesScreen,
  hurdleSolutions: HurdleSolutionsScreen,
  goal: GoalScreen,
  dailyTime: DailyTimeScreen,
  topicsShowcase: TopicShowcaseScreen,
  buildingPlan: BuildingPlanScreen,
  planSummary: PlanSummaryScreen,
};

/** Fortschritt 0…1 für den Balken oben; die Willkommensseite zählt nicht mit (screenProgress). */
export const screenProgress = (index: number) => (index <= 0 ? 0 : index / SCREENS.length);

/** Gespeicherter Schritt; der Ladescreen soll nie mitten drin wieder auftauchen (loadCurrentScreen). */
function initialIndex(): number {
  const saved = loadOnboardingScreen();
  const screen = saved === 'buildingPlan' ? 'planSummary' : saved;
  const index = SCREENS.findIndex((s) => s === screen);
  return index >= 0 ? index : 0;
}

/** Zurück springt über den Ladescreen hinweg (OnboardingScreen.previous). */
const previousIndex = (index: number) => (SCREENS[index - 1] === 'buildingPlan' ? index - 2 : index - 1);

const SHIFT = 36;
const slide = (from: number): EntryExitAnimationFunction => () => {
  'worklet';
  const ease = Easing.out(Easing.cubic);
  return {
    initialValues: { opacity: 0, transform: [{ translateX: from }] },
    animations: {
      opacity: withTiming(1, { duration: 320, easing: ease }),
      transform: [{ translateX: withTiming(0, { duration: 320, easing: ease }) }],
    },
  };
};
const enterForward = slide(SHIFT);
const enterBack = slide(-SHIFT);
const exit: EntryExitAnimationFunction = () => {
  'worklet';
  return { initialValues: { opacity: 1 }, animations: { opacity: withTiming(0, { duration: 180 }) } };
};

export function OnboardingFlow({ onDone }: { onDone: () => void }) {
  const lang = useLang();
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(initialIndex);
  const [back, setBack] = useState(false);
  const [answers, setAnswers] = useState<OnboardingAnswers>(loadAnswers);
  const screen = SCREENS[index];

  const go = useCallback((target: number, isBack: boolean) => {
    setBack(isBack);
    setIndex(target);
    saveOnboardingScreen(SCREENS[target]);
  }, []);

  const finish = useCallback(() => {
    createPlanFromOnboarding(answers.examKey ?? '');
    completeOnboarding();
    onDone();
  }, [answers.examKey, onDone]);

  const next = useCallback(() => {
    if (index + 1 < SCREENS.length) go(index + 1, false);
    else finish();
  }, [index, go, finish]);

  const previous = useCallback(() => {
    if (index > 0) go(previousIndex(index), true);
  }, [index, go]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (index === 0) return false;
      previous();
      return true;
    });
    return () => sub.remove();
  }, [index, previous]);

  const update = useCallback((patch: Partial<OnboardingAnswers>) => {
    setAnswers((current) => {
      const updated = { ...current, ...patch };
      saveAnswers(updated);
      return updated;
    });
  }, []);

  const context = useMemo<OnboardingContextValue>(() => ({ lang, answers, update, next, t: makeT(lang) }), [lang, answers, update, next]);
  const Content = screen === 'free' ? null : COMPONENTS[screen];

  return (
    <ForcedScheme scheme="light">
      <StatusBar style="light" />
      <OnboardingContext.Provider value={context}>
        <View style={styles.root}>
          <GridBackground />
          <View style={[styles.flex, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            {screen !== 'welcome' && (
              <View style={styles.header}>
                <OnboardingHeader progress={screenProgress(index)} showsBack={screen !== 'buildingPlan'} onBack={previous} lang={lang} />
              </View>
            )}
            <View style={styles.flex}>
              <Animated.View key={screen} entering={back ? enterBack : enterForward} exiting={exit} style={StyleSheet.absoluteFill}>
                {Content ? <Content /> : <FreeScreen onStart={finish} />}
              </Animated.View>
            </View>
          </View>
        </View>
      </OnboardingContext.Provider>
    </ForcedScheme>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, overflow: 'hidden' },
  flex: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 8, width: '100%', maxWidth: 560, alignSelf: 'center' },
});
