/**
 * 11 · Erklärvideos und vorgerechnete Klausuraufgaben (VideosOnboardingView). In iOS steht die Seite vor der
 * Kaufseite, hier führt sie wie dort weiter zum Lernplan.
 */
import { StyleSheet } from 'react-native';

import { VideoCarousel } from '@/features/whatsNew/VideoCarousel';

import { Appear, HighlightTitle, Lead, OnboardingPage, PrimaryButton, useOnboarding } from '../kit';

export function VideosScreen() {
  const { lang, next, t } = useOnboarding();
  return (
    <OnboardingPage scrolls={false} footer={<PrimaryButton title={t('So will ich lernen', "That's how I want to learn")} onPress={next} />}>
      <HighlightTitle line1={t('Du hängst fest?', 'Feeling stuck?')} line2={t('Schau einfach zu.', 'Just watch.')} />
      {/* Lösungsvideos zu Klausuraufgaben gibt es bisher nur auf Deutsch. */}
      <Lead style={styles.lead}>
        {t(
          '16 Klausuraufgaben rechnen wir dir im Video Schritt für Schritt vor. Und über 90 Erklärvideos zeigen dir die Idee hinter der Formel.',
          'More than 90 explainer videos show you the idea behind the formulas, so the exercises finally make sense.',
        )}
      </Lead>
      <Appear delay={0.15} style={styles.carousel}>
        <VideoCarousel lang={lang} />
      </Appear>
    </OnboardingPage>
  );
}

const styles = StyleSheet.create({
  lead: { marginTop: 14 },
  carousel: { flex: 1, marginHorizontal: -20 },
});
