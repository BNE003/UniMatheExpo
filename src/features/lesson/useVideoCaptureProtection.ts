/**
 * Sperrt auf Android Screenshots und Bildschirmaufnahmen (FLAG_SECURE), solange der Lernvideoplayer
 * sichtbar ist (Gegenstück zum Aufnahmeschutz in ProtectedVideoPlayer.swift).
 *
 * An den Fokus des Bildschirms gebunden statt an Mount/Unmount: Der Schutz endet, sobald der Player
 * verlassen oder verdeckt wird, und greift beim Zurückkehren wieder. Danach sind Screenshots
 * im Rest der App wieder möglich.
 *
 * Nur die Sperre wird genutzt, keine Screenshot-Erkennung: Die bräuchte auf Android 13
 * READ_MEDIA_IMAGES, die app.json deshalb blockiert (expo.android.blockedPermissions).
 */
import { useFocusEffect } from 'expo-router';
import { allowScreenCaptureAsync, preventScreenCaptureAsync } from 'expo-screen-capture';
import { useCallback } from 'react';
import { Platform } from 'react-native';

const KEY = 'lesson-video';

export function useVideoCaptureProtection() {
  useFocusEffect(
    useCallback(() => {
      if (Platform.OS !== 'android') return undefined;
      preventScreenCaptureAsync(KEY).catch(() => undefined);
      return () => {
        allowScreenCaptureAsync(KEY).catch(() => undefined);
      };
    }, []),
  );
}
