/**
 * Inhalt eines Lektionsschritts (ExplanationContent, ContentView.swift:1303):
 * „SCHRITT 01“ → Text → Grafik → Video → Formel → Erklärung → Aufgabe → Merke → Verständnisfrage.
 * Eine Aufgabe steht immer allein im Schritt und teilt sich deshalb die WebView mit der Verständnisfrage;
 * nur das Brett der Zieh-Aufgabe ist nativ.
 *
 * Flüssiger Schrittwechsel: Die beiden Formel-WebViews (vor und nach der Grafik) werden einmal
 * geladen und danach nur noch mit neuem HTML gefüttert – das Neuladen des Renderers kostete pro
 * Schritt rund eine Sekunde. Der neue Schritt wird erst eingeblendet, wenn beide Teile gesetzt sind,
 * damit nichts springt oder halb leer erscheint.
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, Text, View, type GestureResponderEvent } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import type { LessonStep } from '@/content/types';
import type { LessonReviewTracker } from '@/domain/lessonReviewTracker';
import { useLang, useT } from '@/i18n';
import { MathView, type RenderInfo } from '@/math/MathView';
import { checkHtml, lessonStepSegments } from '@/math/templates';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont } from '@/theme/tokens';
import { AnimatedFigure } from '@/visuals/AnimatedFigure';
import { resolveFigure } from '@/visuals/registry';
import { hasSwiftVisual, SwiftVisual } from '@/visuals/SwiftVisual';

import { DragTask, type DragMessage } from './DragTask';
import { LessonVideoCard } from './LessonVideoCard';
import { dragFeedbackHtml, freshTask, isEvaluated, taskAction, taskHtml, type TaskState } from './taskHtml';

const GAP = 20;
/** Spätestens dann zeigen, auch wenn eine Rückmeldung des Renderers ausbleibt */
const FALLBACK_MS = 900;

/** Grobe Startschätzung der Höhe wie in LessonRichText.init, damit wenig springt. */
function estimateHeight(text: string) {
  const lines = text.length / 34 + text.split('\n').length;
  return Math.max(24, lines * 17 * 1.55);
}

/** Meldet Tipps auf die Grafik, ohne sie aufzuhalten; Wischen zählt nicht. */
function TapCounter({ onTap, children }: { onTap: () => void; children: ReactNode }) {
  const start = useRef<{ x: number; y: number } | null>(null);
  // Auch ein abgebrochener Tipp zählt: So meldet Android ihn, wenn ein Gestenerkenner ihn übernommen hat.
  const end = ({ nativeEvent: { pageX, pageY } }: GestureResponderEvent) => {
    const from = start.current;
    start.current = null;
    if (from && Math.hypot(pageX - from.x, pageY - from.y) < 6) onTap();
  };
  return (
    <View
      onTouchStart={({ nativeEvent: { pageX, pageY } }) => {
        start.current = { x: pageX, y: pageY };
      }}
      onTouchEnd={end}
      onTouchCancel={end}>
      {children}
    </View>
  );
}

export function StepContent({
  step,
  stepNumber,
  introVideoId,
  tracker,
}: {
  step: LessonStep;
  stepNumber: number;
  introVideoId?: string;
  /** Hält für die Bewertungsanfrage fest, was im Schritt bedient und beantwortet wurde */
  tracker: LessonReviewTracker;
}) {
  const { colors } = useTheme();
  const lang = useLang();
  const t = useT();
  const segments = useMemo(() => lessonStepSegments(step, lang), [step, lang]);
  const figure = useMemo(() => (step.visual && !hasSwiftVisual(step.visual) ? resolveFigure(step.visual, lang) : undefined), [step.visual, lang]);
  const afterHtml = segments.after ?? '';

  // Verständnisfrage: gewählte Antwort gehört zum Schritt; beim Schrittwechsel wieder offen.
  const [answer, setAnswer] = useState<{ stepId: string; index: number } | null>(null);
  const selected = answer?.stepId === step.id ? answer.index : null;
  // Aufgabe: Aufgedecktes und Rückmeldung gehören ebenso zum Schritt.
  const [work, setWork] = useState<{ stepId: string; state: TaskState; message: DragMessage | null } | null>(null);
  const current = work?.stepId === step.id ? work : { stepId: step.id, state: freshTask, message: null };
  const { task } = step;
  const isDrag = task?.type === 'drag';
  const interactiveHtml = (index: number | null, state: TaskState, message: DragMessage | null) => {
    if (step.check) return checkHtml(step.check, index, lang);
    if (!task) return '';
    return isDrag ? dragFeedbackHtml(task, state, message, lang) : taskHtml(task, state, lang);
  };
  const questionHtml = interactiveHtml(selected, current.state, current.message);
  const openQuestionHtml = interactiveHtml(null, freshTask, null);
  const touched = selected !== null || work?.stepId === step.id;
  const [doneCheck, setDoneCheck] = useState<string | null>(null);

  // Zuletzt fertig gesetztes HTML je WebView; der Schritt ist bereit, wenn beide zum aktuellen passen.
  const [doneBefore, setDoneBefore] = useState<string | null>(null);
  const [doneAfter, setDoneAfter] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState<string | null>(null);
  const stepKey = `${segments.before}\u0000${afterHtml}`;
  // Die Frage zählt nur in ihrer unbeantworteten Form; Antippen soll nichts ausblenden.
  const checkReady = !openQuestionHtml || touched || doneCheck === openQuestionHtml;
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
          estimatedHeight={segments.before ? estimateHeight(step.text) : 0}
          style={segments.before ? undefined : styles.collapsed}
          onRendered={(info: RenderInfo) => setDoneBefore(info.html)}
        />
        {step.visual && hasSwiftVisual(step.visual) && (
          <TapCounter key={step.id} onTap={() => tracker.tapped('visual')}>
            <SwiftVisual name={step.visual} onUsed={() => tracker.used('visual')} />
          </TapCounter>
        )}
        {figure && (
          <TapCounter key={stepNumber} onTap={() => tracker.tapped('visual')}>
            <AnimatedFigure spec={figure.spec} captions={figure.captions} />
          </TapCounter>
        )}
        {step.video && <LessonVideoCard key={step.video.id} video={step.video} isIntro={step.video.id === introVideoId} />}
        {/* Immer vorhanden (bei leerem Inhalt 0 hoch), damit die WebView nicht neu geladen werden muss */}
        <MathView
          html={afterHtml}
          estimatedHeight={0}
          style={afterHtml ? undefined : styles.collapsed}
          onRendered={(info: RenderInfo) => setDoneAfter(info.html)}
        />
        {/* Ebenfalls dauerhaft geladen; Antippen meldet „check:<n>“ oder „task:…“ */}
        <View
          style={
            isDrag
              ? [styles.card, { backgroundColor: colors.surfaceStrong, borderColor: colors.hairline }]
              : questionHtml
                ? undefined
                : styles.collapsed
          }>
          {task && isDrag && <DragTask key={step.id} task={task} onMessage={(message) => setWork({ ...current, message })} onChecked={() => tracker.evaluated('task')} />}
          <MathView
            html={questionHtml}
            estimatedHeight={0}
            style={questionHtml ? (isDrag ? styles.belowBoard : undefined) : styles.empty}
            onRendered={(info: RenderInfo) => setDoneCheck(info.html)}
            onAction={(value) => {
              if (value.startsWith('task:')) {
                const state = taskAction(current.state, value);
                if (task && isEvaluated(task, state)) tracker.evaluated('task');
                return setWork({ ...current, state });
              }
              const index = Number(value.replace('check:', ''));
              if (value.startsWith('check:') && Number.isInteger(index)) {
                tracker.evaluated('check');
                setAnswer({ stepId: step.id, index });
              }
            }}
          />
        </View>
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
  empty: { height: 0 },
  card: { padding: 16, borderRadius: 20, borderWidth: 1 },
  belowBoard: { marginTop: 14 },
  spinner: { position: 'absolute', top: 40, left: 0, right: 0, alignItems: 'center' },
});
