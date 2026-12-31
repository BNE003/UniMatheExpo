/**
 * „Neu in UniMathe 2.0“ (WhatsNewView.swift): erscheint einmal für alle, die das Onboarding schon hinter sich haben,
 * und lässt sich über `useOpenWhatsNew` erneut öffnen. Rahmen wie im Onboarding, oben eine Szene, die sich von Seite
 * zu Seite verwandelt. Die Android-Zurück-Taste geht eine Seite zurück und schließt auf der ersten.
 */
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { BackHandler, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, FadeIn, FadeInDown, FadeInRight, FadeOut, ZoomIn, useAnimatedStyle, useDerivedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/ui';
import { manifest } from '@/content/load';
import type { Lang } from '@/content/types';
import { archivedTiles } from '@/domain/catalog';
import { Appear, Card, GridBackground, HighlightTitle, OB, OnboardingHeader, PrimaryButton, obIcon } from '@/features/onboarding/kit';
import { allTopics } from '@/features/onboarding/profile';
import { useLang } from '@/i18n';
import { ForcedScheme } from '@/theme/ThemeProvider';
import { appFont } from '@/theme/tokens';

import { ExerciseStack } from './ExerciseStack';
import { Mountain } from './Mountain';
import { TopicSphere } from './TopicSphere';
import { VideoCarousel } from './VideoCarousel';
import { keepRows, pageText, whatsNewPages, type BallState } from './rules';

export function WhatsNewScreen({ onClose }: { onClose: () => void }) {
  const lang = useLang();
  const insets = useSafeAreaInsets();
  const t = (de: string, en: string) => (lang === 'en' ? en : de);
  const pages = whatsNewPages(lang);
  const topics = useMemo(() => allTopics(manifest.courses), []);
  const [index, setIndex] = useState(0);
  const [ball, setBall] = useState<BallState>('idle');

  const page = pages[index];
  const showsMountains = page === 'intro' || page === 'ball';
  const isLast = index === pages.length - 1;
  const text = pageText(page, lang, ball, topics.length);

  const go = (target: number) => {
    setBall('idle');
    setIndex(target);
  };

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (index > 0) {
        setBall('idle');
        setIndex(index - 1);
      } else {
        onClose();
      }
      return true;
    });
    return () => sub.remove();
  }, [index, onClose]);

  // Das Gebirge bleibt über die ersten beiden Seiten dasselbe.
  const visible = useDerivedValue(() => withTiming(showsMountains ? 1 : 0, { duration: 420, easing: Easing.out(Easing.cubic) }), [showsMountains]);
  const mountainStyle = useAnimatedStyle(() => ({ opacity: visible.get(), transform: [{ scale: 0.6 + 0.4 * visible.get() }] }));

  const buttonTitle =
    index === 0 ? t('Zeig mir, was neu ist', "Show me what's new") : isLast ? t('Jetzt entdecken', 'Start exploring') : t('Weiter', 'Continue');

  return (
    <ForcedScheme scheme="light">
      <StatusBar style="light" />
      <View style={styles.root} accessibilityViewIsModal>
        <GridBackground />
        <View style={[styles.column, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
          <View style={styles.topBar}>
            <View style={styles.flex}>
              <OnboardingHeader progress={(index + 1) / pages.length} showsBack={index > 0} onBack={() => go(index - 1)} lang={lang} />
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('Schließen', 'Close')}
              onPress={onClose}
              hitSlop={6}
              style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
              <Icon name={obIcon('xmark')} size={19} color="#FFFFFF" />
            </Pressable>
          </View>

          <View style={styles.stage}>
            <Animated.View
              style={[StyleSheet.absoluteFill, mountainStyle]}
              pointerEvents={showsMountains ? 'auto' : 'none'}
              importantForAccessibility={showsMountains ? 'auto' : 'no-hide-descendants'}>
              <Mountain
                active={showsMountains}
                canDrop={page === 'ball'}
                onRelease={() => setBall('rolling')}
                onLanded={(deepest) => setBall(deepest ? 'deepest' : 'other')}
                label={t('Drehbares Gebirge in 3D', 'Rotatable mountains in 3D')}
                dropLabel={t('Kugel loslassen', 'Drop a ball')}
              />
            </Animated.View>
            {page === 'topics' && (
              <Animated.View entering={ZoomIn.duration(420)} exiting={FadeOut.duration(180)} style={StyleSheet.absoluteFill}>
                <TopicSphere topics={topics} lang={lang} label={t('Drehbare Kugel mit allen Themen', 'Rotatable globe with all topics')} />
              </Animated.View>
            )}
            {page === 'exercises' && (
              <Animated.View entering={FadeInDown.duration(420)} exiting={FadeOut.duration(180)} style={StyleSheet.absoluteFill}>
                <ExerciseStack />
              </Animated.View>
            )}
            {page === 'videos' && (
              <Animated.View entering={ZoomIn.duration(420)} exiting={FadeOut.duration(180)} style={StyleSheet.absoluteFill}>
                <VideoCarousel lang={lang} />
              </Animated.View>
            )}
            {page === 'keep' && (
              <Animated.View entering={FadeIn.duration(300)} exiting={FadeOut.duration(180)} style={StyleSheet.absoluteFill}>
                <KeepList lang={lang} />
              </Animated.View>
            )}
          </View>

          <View style={styles.bottom}>
            <Animated.View key={index} entering={FadeInRight.duration(320)} style={styles.text}>
              <HighlightTitle line1={text.line1} line2={text.line2} size={text.size} />
              <Text style={[appFont(16, 'medium'), styles.copy, page === 'ball' && styles.ballCopy]} accessibilityLiveRegion={page === 'ball' ? 'polite' : 'none'}>
                {text.copy}
              </Text>
            </Animated.View>
            <PrimaryButton title={buttonTitle} onPress={() => (isLast ? onClose() : go(index + 1))} />
          </View>
        </View>
      </View>
    </ForcedScheme>
  );
}

/** Abschlussseite: was beim Umstieg auf UniMathe 2.0 erhalten bleibt (WhatsNewKeepList). */
function KeepList({ lang }: { lang: Lang }) {
  const rows = keepRows(lang, archivedTiles('lessons', lang).length > 0);
  return (
    <View style={styles.keep}>
      {rows.map((row, index) => (
        <Appear key={row.icon} delay={0.1 + index * 0.15}>
          <Card>
            <View style={styles.keepRow} accessible accessibilityLabel={`${row.title}. ${row.detail}`}>
              <View style={styles.keepIcon}>
                <Icon name={obIcon(row.icon)} size={24} color={OB.navy} />
              </View>
              <View style={[styles.flex, styles.keepText]}>
                <Text style={[appFont(17, 'bold'), { color: OB.navy }]}>{row.title}</Text>
                <Text style={[appFont(14, 'medium'), { color: OB.muted }]}>{row.detail}</Text>
              </View>
            </View>
          </Card>
        </Appear>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  root: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  column: { flex: 1, width: '100%', maxWidth: 620, alignSelf: 'center' },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, paddingTop: 8 },
  close: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(14, 24, 56, 0.3)' },
  pressed: { opacity: 0.7 },
  stage: { flex: 1, minHeight: 200 },
  bottom: { gap: 22, paddingHorizontal: 20, paddingBottom: 14 },
  text: { gap: 12 },
  copy: { color: 'rgba(255, 255, 255, 0.92)' },
  // Platz für den längsten Text, damit sich das Gebirge beim Ergebnis nicht verschiebt
  ballCopy: { minHeight: 80 },
  keep: { flex: 1, justifyContent: 'center', gap: 16, paddingHorizontal: 20 },
  keepRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 },
  keepIcon: { width: 48, height: 48, borderRadius: 14, backgroundColor: OB.yellow, alignItems: 'center', justifyContent: 'center' },
  keepText: { gap: 3 },
});
