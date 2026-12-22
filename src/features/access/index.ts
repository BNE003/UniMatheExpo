/**
 * Zugang zu Premium-Inhalten auf Android – die einzige Stelle, die Bildschirme danach fragen.
 * Derzeit sperrt nichts in der App: `ANDROID_MONETIZATION_ENABLED` ist false (config/monetization.ts).
 *
 * Bestandsnutzer erkennt die App am Installationsdatum, das Android selbst führt (firstInstallTime).
 * Es bleibt bei Updates gleich, ist offline lesbar und unabhängig von allem, was die App speichert.
 */
import * as Application from 'expo-application';
import { useSyncExternalStore } from 'react';
import { AppState, Platform } from 'react-native';

import { ANDROID_MONETIZATION } from '@/config/monetization';

import { noPurchases } from './purchases';
import { createAccessStore } from './store';

const store = createAccessStore({
  config: ANDROID_MONETIZATION,
  isAndroid: Platform.OS === 'android',
  readInstallDate: Application.getInstallationTimeAsync,
  purchases: noPurchases,
  now: Date.now,
});

/** Einmal in der App-Wurzel starten; gibt die Abmeldung zurück. */
export function startAccessChecks() {
  const stop = store.start();
  const subscription = AppState.addEventListener('change', (state) => {
    if (state === 'active') store.refresh();
  });
  return () => {
    stop();
    subscription.remove();
  };
}

/** Zugang samt Grund; null außerhalb von Android. */
export const useAccess = () => useSyncExternalStore(store.subscribe, store.getAccess, store.getAccess);

/** Darf der Nutzer Premium-Inhalte öffnen? Außerhalb von Android greift die Regelung nicht. */
export const useHasPremium = () => useAccess()?.hasPremium ?? true;

/** Für die Entwicklungsansicht: Installationsdatum auch dann lesen, wenn der Zugang nicht davon abhängt. */
export const loadInstallDate = store.loadInstallDate;
