import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import * as SystemUI from 'expo-system-ui';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { startAccessChecks } from '@/features/access';
import { OnboardingLaunch } from '@/features/celebration/OnboardingLaunch';
import { MemeReviewLayer } from '@/features/memeReview/MemeReviewLayer';
import { OnboardingRestartContext } from '@/features/onboarding/control';
import { OnboardingFlow } from '@/features/onboarding/OnboardingFlow';
import { REVIEW_CONFIG } from '@/config/review';
import { reviewManager, startReviewManager, useReviewPresenter } from '@/features/review';
import { WhatsNewContext } from '@/features/whatsNew/control';
import { WhatsNewScreen } from '@/features/whatsNew/WhatsNewScreen';
import { LanguageProvider } from '@/i18n';
import { preloadMathRenderer } from '@/math/MathView';
import { isOnboardingComplete, resetOnboarding } from '@/storage/onboarding';
import { isWhatsNewPending, markWhatsNewSeen } from '@/storage/whatsNew';
import { useAppFonts } from '@/theme/fonts';
import { ThemeProvider, useTheme } from '@/theme/ThemeProvider';
import { fontFamilies } from '@/theme/tokens';

SplashScreen.preventAutoHideAsync();

function RootStack() {
  const { scheme, colors } = useTheme();
  const fontsReady = useAppFonts();
  useEffect(() => {
    if (fontsReady) SplashScreen.hideAsync();
  }, [fontsReady]);
  useEffect(() => {
    preloadMathRenderer();
  }, []);
  // Fensterhintergrund in der Themenfarbe: Beim Zurückgehen blitzt sonst Weiß hinter den Seiten auf.
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background);
  }, [colors.background]);
  // Sitzungen und Lernzeit für die Bewertungsanfrage
  useEffect(() => startReviewManager(), []);
  // Zugang (Bestandsnutzer, Käufe) prüfen, auch bei jeder Rückkehr in die App.
  useEffect(() => startAccessChecks(), []);
  // Onboarding beim ersten Öffnen (bis es abgeschlossen ist) und nach dem Zurücksetzen in den Einstellungen.
  const [onboardingDone, setOnboardingDone] = useState(isOnboardingComplete);
  const restartOnboarding = useCallback(() => {
    resetOnboarding();
    setOnboardingDone(false);
  }, []);
  // „Neu in UniMathe 2.0“ einmal beim Start vor der App; aus den Einstellungen liegt es später über ihr.
  const [whatsNew, setWhatsNew] = useState<'start' | 'again' | null>(() => (isWhatsNewPending() ? 'start' : null));
  // Schon beim Anzeigen merken, nicht erst beim Schließen: Ein Absturz auf diesem Screen käme sonst bei jedem Start wieder.
  const showsWhatsNewAtStart = fontsReady && onboardingDone && whatsNew === 'start';
  useEffect(() => {
    if (showsWhatsNewAtStart) markWhatsNewSeen();
  }, [showsWhatsNewAtStart]);
  const openWhatsNew = useCallback(() => setWhatsNew('again'), []);
  const closeWhatsNew = useCallback(() => {
    markWhatsNewSeen();
    reviewManager.pause(REVIEW_CONFIG.updatePause);
    setWhatsNew(null);
  }, []);
  // Übergangsanimation nach dem Onboarding; unter ihr entsteht die App.
  const [launching, setLaunching] = useState(false);
  if (!fontsReady) return null;

  const covered = launching || whatsNew === 'again';
  const app = (
    <WhatsNewContext.Provider value={openWhatsNew}>
      <OnboardingRestartContext.Provider value={restartOnboarding}>
        <StatusBar style={scheme === 'dark' || covered ? 'light' : 'dark'} />
        <AppStack />
      </OnboardingRestartContext.Provider>
    </WhatsNewContext.Provider>
  );
  return (
    // Beobachtet Berührungen nur, ohne sie aufzuhalten: Wer weitermacht, wird nicht nach einer Bewertung gefragt.
    <View style={styles.flex} onTouchStart={() => reviewManager.userTouched()}>
      <View style={styles.flex} importantForAccessibility={covered ? 'no-hide-descendants' : 'auto'}>
        {!onboardingDone ? <OnboardingFlow onDone={() => setLaunching(true)} /> : whatsNew === 'start' ? <WhatsNewScreen onClose={closeWhatsNew} /> : app}
      </View>
      {whatsNew === 'again' && <WhatsNewScreen onClose={closeWhatsNew} />}
      {launching && <OnboardingLaunch onCovered={() => setOnboardingDone(true)} onFinished={() => setLaunching(false)} />}
    </View>
  );
}

function AppStack() {
  useReviewPresenter();
  const { colors } = useTheme();
  return (
    <MemeReviewLayer>
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerTitleStyle: { fontFamily: fontFamilies.semibold },
          contentStyle: { backgroundColor: colors.background },
          // Androids eigener Seitenübergang (Material, ab Android 13 wie die Systemeinstellungen)
          animation: 'default',
          // Nur der Pfeil, kein Titel der vorherigen Seite (sonst erscheint „(tabs)“)
          headerBackButtonDisplayMode: 'minimal',
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* Kurs- und Themenseite mit eigenem Kopf (Rasterpapier, Zurück-Kapsel) wie iOS */}
        <Stack.Screen name="course/[courseId]" options={{ headerShown: false }} />
        <Stack.Screen name="topic/[topicId]" options={{ headerShown: false }} />
        {/* Karteikarten: Stapelansicht, Abfrage und Lernrunde (Vollbild wie fullScreenCover) */}
        <Stack.Screen name="flashcards/[topicId]" options={{ headerShown: false }} />
        <Stack.Screen name="flashcards/review" options={{ headerShown: false, animation: 'fade_from_bottom' }} />
        <Stack.Screen name="flashcards/round/[topicId]" options={{ headerShown: false, animation: 'fade_from_bottom' }} />
        {/* Lernplan: Themenauswahl und Übersicht mit eigenem Kopf (LearningPlanView) */}
        <Stack.Screen name="plan" options={{ headerShown: false }} />
        {/* Zusammenfassung und Übungen mit eigenem Kopf */}
        <Stack.Screen name="summary/[topicId]" options={{ headerShown: false }} />
        <Stack.Screen name="exam/[examKey]" />
        <Stack.Screen name="exercises/[topicId]" options={{ headerShown: false }} />
        <Stack.Screen name="exercise/[topicId]/[exerciseId]" options={{ headerShown: false }} />
        {/* Lektion als Vollbild ohne Kopf- und Tab-Leiste (InteractiveLearningView) */}
        <Stack.Screen name="lesson/[topicId]" options={{ headerShown: false, animation: 'fade_from_bottom' }} />
        {/* Lernvideo im Vollbild quer (dreht selbst, siehe src/app/video.tsx) */}
        <Stack.Screen name="video" options={{ headerShown: false, animation: 'fade', contentStyle: { backgroundColor: '#000' } }} />
      </Stack>
    </MemeReviewLayer>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <LanguageProvider>
          <ThemeProvider>
            <RootStack />
          </ThemeProvider>
        </LanguageProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({ flex: { flex: 1 } });
