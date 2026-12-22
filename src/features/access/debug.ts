/** Zugangsdaten für die Zeile „Zugang prüfen“ in den Einstellungen (nur im Development-Modus). */
import { useEffect } from 'react';
import { Alert } from 'react-native';

import { ANDROID_MONETIZATION } from '@/config/monetization';

import { loadInstallDate, useAccess } from './index';

const formatDate = (time: number) => `${new Date(time).toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })} (Berlin)`;
const yesNo = (value: boolean | null) => (value === null ? 'unbekannt' : value ? 'ja' : 'nein');

export function useShowAccessDebug() {
  const access = useAccess();
  useEffect(() => {
    void loadInstallDate();
  }, []);
  return () => {
    if (!access) return Alert.alert('Zugang', 'Die Regelung gilt nur auf Android.');
    const { enabled, legacyEnd } = ANDROID_MONETIZATION;
    Alert.alert(
      'Zugang',
      [
        `Installiert: ${access.installedAt === null ? 'unbekannt' : formatDate(access.installedAt)}`,
        `Zugangsgrund: ${access.reason}`,
        `Bestandsnutzer: ${yesNo(access.isLegacyUser)}`,
        `Monetarisierung: ${enabled ? 'aktiviert' : 'deaktiviert'}`,
        `Freier Zugang für Bestandsnutzer endet: ${formatDate(legacyEnd)}${enabled ? '' : ' – gilt erst mit Monetarisierung'}`,
        `Premium: ${yesNo(access.hasPremium)}`,
      ].join('\n'),
    );
  };
}
