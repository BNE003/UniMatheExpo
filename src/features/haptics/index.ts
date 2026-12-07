/**
 * Haptisches Feedback wie in der iOS-App (UISelectionFeedbackGenerator, UIImpactFeedbackGenerator,
 * UINotificationFeedbackGenerator).
 *
 * Android: über die Haptik-Engine des Geräts (View.performHapticFeedback) statt über den Vibrationsmotor –
 * das fühlt sich knackiger an und hält sich an die Systemeinstellung „Haptisches Feedback“.
 * Neuere Konstanten (Android 11 / 14) fallen auf älteren Geräten auf passende ältere zurück.
 * In der App lässt sich die Haptik zusätzlich in den Einstellungen abschalten.
 */
import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { loadHapticsEnabled, saveHapticsEnabled } from '@/storage/settings';

const ANDROID_11 = 30;
const ANDROID_14 = 34;
const apiLevel = Platform.OS === 'android' ? Number(Platform.Version) : 0;
const pick = (minApi: number, modern: Haptics.AndroidHaptics, fallback: Haptics.AndroidHaptics) =>
  apiLevel >= minApi ? modern : fallback;

let enabled = loadHapticsEnabled();
const listeners = new Set<() => void>();

export function setHapticsEnabled(value: boolean) {
  enabled = value;
  saveHapticsEnabled(value);
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const useHapticsEnabled = () => useSyncExternalStore(subscribe, () => enabled);

type Kind = 'selection' | 'light' | 'medium' | 'rigid' | 'success' | 'toggleOn' | 'toggleOff';

function androidType(kind: Kind): Haptics.AndroidHaptics {
  const A = Haptics.AndroidHaptics;
  switch (kind) {
    case 'selection':
      return pick(ANDROID_14, A.Segment_Tick, A.Clock_Tick);
    case 'light':
      return A.Context_Click;
    case 'medium':
      return A.Virtual_Key;
    case 'rigid':
      return pick(ANDROID_11, A.Reject, A.Long_Press);
    case 'success':
      return pick(ANDROID_11, A.Confirm, A.Virtual_Key);
    case 'toggleOn':
      return pick(ANDROID_14, A.Toggle_On, A.Context_Click);
    case 'toggleOff':
      return pick(ANDROID_14, A.Toggle_Off, A.Clock_Tick);
  }
}

function iosFeedback(kind: Kind): Promise<void> {
  switch (kind) {
    case 'selection':
    case 'toggleOff':
      return Haptics.selectionAsync();
    case 'light':
    case 'toggleOn':
      return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    case 'medium':
      return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    case 'rigid':
      return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid);
    case 'success':
      return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }
}

function play(kind: Kind) {
  if (!enabled) return;
  const result = Platform.OS === 'android' ? Haptics.performAndroidHapticsAsync(androidType(kind)) : iosFeedback(kind);
  // Haptik ist Zugabe: ein Gerät ohne Haptik-Engine darf nie einen Fehler auslösen.
  result.catch(() => {});
}

export const haptics = {
  /** Auswahl geändert: Chips, Segmente, Tabs, Antworten im Onboarding (UISelectionFeedbackGenerator). */
  selection: () => play('selection'),
  /** Leichter Tipp: Lösung aufdecken, Zurück, Aufgabe abhaken (Impact .light). */
  light: () => play('light'),
  /** Etwas Größeres beginnt: Runde, Wiederholung oder Klausur starten (Impact .medium). */
  medium: () => play('medium'),
  /** „Wusste ich nicht“ / „Nochmal“ (Impact .rigid). */
  rigid: () => play('rigid'),
  /** Geschafft: Runde beendet, Plan gespeichert (Notification .success). */
  success: () => play('success'),
  /** Schalter an oder aus. */
  toggle: (on: boolean) => play(on ? 'toggleOn' : 'toggleOff'),
};

/**
 * Erfolgs-Feedback, sobald `finished` von false auf true wechselt – nicht schon beim Öffnen
 * (onChange(of: isFinished)). `onFinished` läuft im selben Moment, z. B. für die Bewertungsabfrage.
 */
export function useSuccessHaptic(finished: boolean, onFinished?: () => void) {
  const previous = useRef(finished);
  const callback = useRef(onFinished);
  useEffect(() => {
    callback.current = onFinished;
  });
  useEffect(() => {
    if (finished && !previous.current) {
      haptics.success();
      callback.current?.();
    }
    previous.current = finished;
  }, [finished]);
}
