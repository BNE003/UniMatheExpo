/**
 * Vollbild-Player für Lernvideos (LandscapePlayerController in LessonVideoView.swift):
 * dreht ins Querformat, spielt sofort ab, schließt sich am Ende selbst und kehrt danach ins
 * Hochformat zurück. Die Zurück-Taste und das X oben links schließen jederzeit.
 *
 * Schutz wie ProtectedPlayerViewController (ProtectedVideoPlayer.swift):
 * - Wasserzeichen über dem Video (VideoWatermark)
 * - Solange der Player sichtbar ist (Android, useVideoCaptureProtection), sperrt FLAG_SECURE Bildschirmaufnahmen, Screenshots, Spiegelung
 *   und die Vorschau in den letzten Apps: Dort erscheint nur Schwarz. Anders als iOS muss Android
 *   die Aufnahme dafür nicht erst erkennen. Den Ton sperrt plugins/withNoAudioPlaybackCapture.js.
 * - Kein Bild-im-Bild, weil dort weder Wasserzeichen noch Sperre gelten.
 */
import { useEvent, useEventListener } from 'expo';
import { router, useLocalSearchParams } from 'expo-router';
import * as ScreenOrientation from 'expo-screen-orientation';
import { StatusBar } from 'expo-status-bar';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useRef } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import { MEME_REVIEW_CONFIG } from '@/config/memeReview';
import { videoCountsAsActivity } from '@/domain/memeReview';
import { useVideoCaptureProtection } from '@/features/lesson/useVideoCaptureProtection';
import { recordLearningActivity } from '@/features/memeReview';
import { reviewManager } from '@/features/review';
import { VideoWatermark } from '@/features/lesson/VideoWatermark';
import { useT } from '@/i18n';
import { appFont } from '@/theme/tokens';

export default function VideoScreen() {
  const { url, title, intro } = useLocalSearchParams<{ url: string; title?: string; intro?: string }>();
  const t = useT();
  const insets = useSafeAreaInsets();
  useVideoCaptureProtection();
  const player = useVideoPlayer({ uri: url, metadata: title ? { title } : undefined }, (p) => {
    p.timeUpdateEventInterval = 0.5;
    p.play();
  });

  // Jede wirklich abgespielte Sekunde einmal zählen, auch nach dem Zurückspulen; Sprünge zählen nicht (recordPlayback).
  const watchedSeconds = useRef(new Set<number>());
  const previousTime = useRef(0);
  const activityRecorded = useRef(false);
  /** Länge für die Auswertung beim Schließen; der Player ist dann schon freigegeben. */
  const duration = useRef(0);
  const recordPlayback = (time: number) => {
    if (!Number.isFinite(time) || time < 0) return;
    duration.current = player.duration;
    const previous = previousTime.current;
    previousTime.current = time;
    if (time < previous || time - previous > 2) return;
    for (let second = Math.floor(previous); second < Math.floor(time); second++) watchedSeconds.current.add(second);
    // Schon beim Abspielen zählen: Wer nach der Hälfte schließt, erreicht das Ende nie.
    if (!activityRecorded.current && videoCountsAsActivity(MEME_REVIEW_CONFIG, watchedSeconds.current.size, player.duration, intro === '1')) {
      activityRecorded.current = true;
      recordLearningActivity();
    }
  };
  useEventListener(player, 'timeUpdate', ({ currentTime }) => recordPlayback(currentTime));
  const { status, error } = useEvent(player, 'statusChange', { status: player.status, error: undefined });

  // Am Ende automatisch zurück zur Lektion
  useEventListener(player, 'playToEnd', () => {
    recordPlayback(player.duration);
    if (router.canGoBack()) router.back();
  });

  // Am Ende wie beim vorzeitigen Schließen: Für die Bewertungsanfrage zählt, wie viel wirklich gelaufen ist.
  useEffect(() => {
    const token = {};
    const seconds = watchedSeconds.current;
    reviewManager.begin('video', token);
    return () => reviewManager.endVideo(token, url, seconds.size, duration.current);
  }, [url]);

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => undefined);
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP).catch(() => undefined);
    };
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar hidden />
      <VideoView
        player={player}
        style={StyleSheet.absoluteFill}
        contentFit="contain"
        nativeControls
        fullscreenOptions={{ enable: false }}
        allowsPictureInPicture={false}
        startsPictureInPictureAutomatically={false}
      />
      <VideoWatermark />
      {status === 'loading' && (
        <View style={styles.center} pointerEvents="none">
          <ActivityIndicator color="#FFFFFF" size="large" />
        </View>
      )}
      {status === 'error' && (
        <View style={styles.center}>
          <Text style={[appFont(16, 'semibold'), styles.white]}>{t('lesson.video.error')}</Text>
          {error?.message ? <Text style={[appFont(12), styles.dim]}>{error.message}</Text> : null}
        </View>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('lesson.close')}
        hitSlop={12}
        onPress={() => router.back()}
        style={[styles.close, { top: Math.max(insets.top, 12), left: Math.max(insets.left, 12) }]}>
        <Icon name={icons.close} size={20} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  center: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 24 },
  white: { color: '#FFFFFF', textAlign: 'center' },
  dim: { color: 'rgba(255,255,255,0.6)', textAlign: 'center' },
  close: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
