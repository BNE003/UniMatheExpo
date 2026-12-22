/**
 * Videokarte im Lektionsschritt (LessonVideoCard in LessonVideoView.swift): Vorschaubild im
 * Format 16:9 mit Abspielknopf, „Quer ansehen“ und Dauer. Antippen öffnet den Vollbild-Player
 * im Querformat (src/app/video.tsx). Lädt das Vorschaubild nicht, steht die Kernaussage darunter.
 */
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { Icon, PressableScale } from '@/components/ui';
import { icons } from '@/content/icons';
import type { LessonVideo } from '@/content/types';
import { useT } from '@/i18n';
import { MathView } from '@/math/MathView';
import { richText } from '@/math/templates';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont, withAlpha } from '@/theme/tokens';

const formatDuration = (seconds?: number) => {
  if (!seconds || seconds <= 0) return null;
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

export function LessonVideoCard({ video, isIntro }: { video: LessonVideo; isIntro: boolean }) {
  const { colors } = useTheme();
  const t = useT();
  const [posterFailed, setPosterFailed] = useState(!video.poster);
  const duration = formatDuration(video.durationSeconds);

  return (
    <View style={styles.container}>
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={t('lesson.video.play', { title: video.title })}
        onPress={() => router.push({ pathname: '/video', params: { url: video.url, title: video.title, intro: isIntro ? '1' : '0' } })}
        style={[styles.frame, { borderColor: withAlpha(colors.text, 0.08) }]}>
        <View style={[StyleSheet.absoluteFill, styles.placeholder]}>
          <Icon name={icons.videoPlaceholder} size={40} color="rgba(255,255,255,0.25)" />
        </View>
        {video.poster && !posterFailed ? (
          <Image
            source={video.poster}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            transition={150}
            cachePolicy="disk"
            onError={() => setPosterFailed(true)}
          />
        ) : null}
        <Svg style={StyleSheet.absoluteFill} preserveAspectRatio="none" viewBox="0 0 100 100" pointerEvents="none">
          <Defs>
            <LinearGradient id="videoShade" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0.5" stopColor="#000" stopOpacity={0} />
              <Stop offset="1" stopColor="#000" stopOpacity={0.45} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100" height="100" fill="url(#videoShade)" />
        </Svg>
        <View style={styles.playButton}>
          <Icon name={icons.play} size={28} color="#0F1733" />
        </View>
        <View style={styles.bottomRow}>
          <View style={styles.row}>
            <Icon name={icons.rotate} size={14} color="#FFFFFF" />
            <Text style={[appFont(12, 'semibold'), styles.white]}>{t('lesson.video.landscape')}</Text>
          </View>
          {duration && <Text style={[appFont(12, 'bold'), styles.white, styles.tabular]}>{duration}</Text>}
        </View>
      </PressableScale>

      <View style={styles.row}>
        <Icon name={icons.video} size={14} color={colors.accent} />
        <Text style={[appFont(12, 'bold'), styles.label, { color: colors.accent }]}>VIDEO</Text>
        <Text style={[appFont(13, 'semibold'), { color: colors.text, flexShrink: 1 }]} numberOfLines={2}>
          · {video.title}
        </Text>
      </View>

      {posterFailed && video.summary ? (
        <MathView html={`<div class="lesson-text small">${richText(video.summary)}</div>`} estimatedHeight={120} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12 },
  frame: { aspectRatio: 16 / 9, borderRadius: 18, overflow: 'hidden', borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  placeholder: { backgroundColor: '#0D142E', alignItems: 'center', justifyContent: 'center' },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 3,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  bottomRow: { position: 'absolute', left: 12, right: 12, bottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  white: { color: '#FFFFFF' },
  tabular: { fontVariant: ['tabular-nums'] },
  label: { letterSpacing: 1 },
});
