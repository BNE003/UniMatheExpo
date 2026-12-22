import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import * as SystemUI from 'expo-system-ui';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { startAccessChecks } from '@/features/access';
import { MemeReviewLayer } from '@/features/memeReview/MemeReviewLayer';
import { OnboardingRestartContext } from '@/features/onboarding/control';
import { OnboardingFlow } from '@/features/onboarding/OnboardingFlow';
import { registerLaunch } from '@/features/review';
import { LanguageProvider } from '@/i18n';
import { preloadMathRenderer } from '@/math/MathView';
import { isOnboardingComplete, resetOnboarding } from '@/storage/onboarding';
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
  // Ersten Start merken: Die Bewertungsabfrage kommt nur nach Erfolgserlebnissen (ReviewPrompter.swift).
  useEffect(() => {
    registerLaunch();
  }, []);
  // Zugang (Bestandsnutzer, Käufe) prüfen, auch bei jeder Rückkehr in die App.
  useEffect(() => startAccessChecks(), []);
  // Onboarding beim ersten Öffnen (bis es abgeschlossen ist) und nach dem Zurücksetzen in den Einstellungen.
  const [onboardingDone, setOnboardingDone] = useState(isOnboardingComplete);
  const restartOnboarding = useCallback(() => {
    resetOnboarding();
    setOnboardingDone(false);
  }, []);
  if (!fontsReady) return null;
  if (!onboardingDone) return <OnboardingFlow onDone={() => setOnboardingDone(true)} />;
  return (
    <OnboardingRestartContext.Provider value={restartOnboarding}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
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
          <Stack.Screen name="summary/[topicId]" />
          <Stack.Screen name="exam/[examKey]" />
          <Stack.Screen name="exercises/[topicId]" />
          <Stack.Screen name="exercise/[topicId]/[exerciseId]" />
          {/* Lektion als Vollbild ohne Kopf- und Tab-Leiste (InteractiveLearningView) */}
          <Stack.Screen name="lesson/[topicId]" options={{ headerShown: false, animation: 'fade_from_bottom' }} />
          {/* Lernvideo im Vollbild quer (dreht selbst, siehe src/app/video.tsx) */}
          <Stack.Screen name="video" options={{ headerShown: false, animation: 'fade', contentStyle: { backgroundColor: '#000' } }} />
        </Stack>
      </MemeReviewLayer>
    </OnboardingRestartContext.Provider>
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
