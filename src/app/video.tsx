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
import { useEffect } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import { useVideoCaptureProtection } from '@/features/lesson/useVideoCaptureProtection';
import { VideoWatermark } from '@/features/lesson/VideoWatermark';
import { useT } from '@/i18n';
import { appFont } from '@/theme/tokens';

export default function VideoScreen() {
  const { url, title } = useLocalSearchParams<{ url: string; title?: string }>();
  const t = useT();
  const insets = useSafeAreaInsets();
  useVideoCaptureProtection();
  const player = useVideoPlayer({ uri: url, metadata: title ? { title } : undefined }, (p) => {
    p.play();
  });
  const { status, error } = useEvent(player, 'statusChange', { status: player.status, error: undefined });

  // Am Ende automatisch zurück zur Lektion
  useEventListener(player, 'playToEnd', () => {
    if (router.canGoBack()) router.back();
  });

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
