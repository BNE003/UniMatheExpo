/**
 * Inhalt eines Lektionsschritts (ExplanationContent, ContentView.swift:1303):
 * „SCHRITT 01“ → Text → Grafik → Video → Formel → Erklärung → Merke → Verständnisfrage.
 *
 * Flüssiger Schrittwechsel: Die beiden Formel-WebViews (vor und nach der Grafik) werden einmal
 * geladen und danach nur noch mit neuem HTML gefüttert – das Neuladen des Renderers kostete pro
 * Schritt rund eine Sekunde. Der neue Schritt wird erst eingeblendet, wenn beide Teile gesetzt sind,
 * damit nichts springt oder halb leer erscheint.
 */
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import type { LessonStep } from '@/content/types';
import { useLang, useT } from '@/i18n';
import { MathView, type RenderInfo } from '@/math/MathView';
import { checkHtml, lessonStepSegments } from '@/math/templates';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont } from '@/theme/tokens';
import { AnimatedFigure } from '@/visuals/AnimatedFigure';
import { resolveFigure } from '@/visuals/registry';

import { LessonVideoCard } from './LessonVideoCard';

const GAP = 20;
/** Spätestens dann zeigen, auch wenn eine Rückmeldung des Renderers ausbleibt */
const FALLBACK_MS = 900;

/** Grobe Startschätzung der Höhe wie in LessonRichText.init, damit wenig springt. */
function estimateHeight(text: string) {
  const lines = text.length / 34 + text.split('\n').length;
  return Math.max(24, lines * 17 * 1.55);
}

export function StepContent({ step, stepNumber, introVideoId }: { step: LessonStep; stepNumber: number; introVideoId?: string }) {
  const { colors } = useTheme();
  const lang = useLang();
  const t = useT();
  const segments = useMemo(() => lessonStepSegments(step, lang), [step, lang]);
  const figure = useMemo(() => (step.visual ? resolveFigure(step.visual, lang) : undefined), [step.visual, lang]);
  const afterHtml = segments.after ?? '';

  // Verständnisfrage: gewählte Antwort gehört zum Schritt; beim Schrittwechsel wieder offen.
  const [answer, setAnswer] = useState<{ stepId: string; index: number } | null>(null);
  const selected = answer?.stepId === step.id ? answer.index : null;
  const questionHtml = step.check ? checkHtml(step.check, selected, lang) : '';
  const openQuestionHtml = step.check ? checkHtml(step.check, null, lang) : '';
  const [doneCheck, setDoneCheck] = useState<string | null>(null);

  // Zuletzt fertig gesetztes HTML je WebView; der Schritt ist bereit, wenn beide zum aktuellen passen.
  const [doneBefore, setDoneBefore] = useState<string | null>(null);
  const [doneAfter, setDoneAfter] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState<string | null>(null);
  const stepKey = `${segments.before}\u0000${afterHtml}`;
  // Die Frage zählt nur in ihrer unbeantworteten Form; Antippen soll nichts ausblenden.
  const checkReady = !step.check || selected !== null || doneCheck === openQuestionHtml;
  const ready = (doneBefore === segments.before && doneAfter === afterHtml && checkReady) || timedOut === stepKey;

  useEffect(() => {
    if (ready) return;
    const timer = setTimeout(() => setTimedOut(stepKey), FALLBACK_MS);
    return () => clearTimeout(timer);
  }, [ready, stepKey]);

  // Neuer Schritt: sofort ausblenden, nach dem Setzen kurz einblenden (kein Überblenden zweier Schritte).
  const opacity = useSharedValue(0);
  const spinner = useSharedValue(0);
  useEffect(() => {
    if (ready) {
      opacity.set(withTiming(1, { duration: 160, easing: Easing.out(Easing.quad) }));
      spinner.set(0);
    } else {
      opacity.set(0);
      // Ladeanzeige nur, wenn es spürbar dauert (erstes Öffnen der Lektion)
      spinner.set(withDelay(250, withTiming(1, { duration: 150 })));
    }
  }, [ready, opacity, spinner]);
  const contentStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));
  const spinnerStyle = useAnimatedStyle(() => ({ opacity: spinner.get() }));

  return (
    <View>
      <Animated.View style={[styles.container, contentStyle]}>
        <Text style={[appFont(12, 'bold'), styles.eyebrow, { color: colors.accent }]}>
          {t('lesson.step', { n: String(stepNumber).padStart(2, '0') })}
        </Text>
        <MathView
          html={segments.before}
          estimatedHeight={estimateHeight(step.text)}
          onRendered={(info: RenderInfo) => setDoneBefore(info.html)}
        />
        {figure && <AnimatedFigure key={stepNumber} spec={figure.spec} captions={figure.captions} />}
        {step.video && <LessonVideoCard key={step.video.id} video={step.video} isIntro={step.video.id === introVideoId} />}
        {/* Immer vorhanden (bei leerem Inhalt 0 hoch), damit die WebView nicht neu geladen werden muss */}
        <MathView
          html={afterHtml}
          estimatedHeight={0}
          style={afterHtml ? undefined : styles.collapsed}
          onRendered={(info: RenderInfo) => setDoneAfter(info.html)}
        />
        {/* Ebenfalls dauerhaft geladen; Antippen einer Antwort meldet „check:<n>“ */}
        <MathView
          html={questionHtml}
          estimatedHeight={0}
          style={questionHtml ? undefined : styles.collapsed}
          onRendered={(info: RenderInfo) => setDoneCheck(info.html)}
          onAction={(value) => {
            const index = Number(value.replace('check:', ''));
            if (value.startsWith('check:') && Number.isInteger(index)) setAnswer({ stepId: step.id, index });
          }}
        />
      </Animated.View>
      <Animated.View pointerEvents="none" style={[styles.spinner, spinnerStyle]}>
        <ActivityIndicator color={colors.accent} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: GAP },
  eyebrow: { letterSpacing: 1 },
  // Hebt den Abstand der Lücke auf, solange der zweite Teil leer ist
  collapsed: { marginTop: -GAP, height: 0 },
  spinner: { position: 'absolute', top: 40, left: 0, right: 0, alignItems: 'center' },
});
