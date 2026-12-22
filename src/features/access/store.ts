/**
 * Hält den aktuellen Zugang außerhalb von React. Ohne React-Native-Importe, damit er testbar ist;
 * verdrahtet wird er in index.ts.
 */
import type { MonetizationConfig } from '@/config/monetization';
import { needsInstallDate, resolveAccess, type Access, type InstallDate } from '@/domain/access';

import type { PurchaseSource } from './purchases';

interface Dependencies {
  config: MonetizationConfig;
  isAndroid: boolean;
  readInstallDate: () => Promise<Date | null>;
  purchases: PurchaseSource;
  now: () => number;
}

export function createAccessStore({ config, isAndroid, readInstallDate, purchases, now }: Dependencies) {
  const listeners = new Set<() => void>();
  let install: InstallDate = 'loading';
  let pending: Promise<void> | null = null;
  /** null außerhalb von Android: Dort gilt diese Regelung nicht. */
  let access: Access | null = isAndroid ? resolveAccess(config, install, purchases.getStatus(), now()) : null;

  function update() {
    if (!access) return;
    const next = resolveAccess(config, install, purchases.getStatus(), now());
    if (next.reason === access.reason && next.installedAt === access.installedAt) return;
    access = next;
    listeners.forEach((listener) => listener());
  }

  async function readInstall() {
    try {
      const time = (await readInstallDate())?.getTime() ?? NaN;
      install = time > 0 ? time : 'error';
    } catch {
      install = 'error';
    }
    pending = null;
    update();
  }

  /** Liest das Installationsdatum höchstens einmal erfolgreich je Sitzung; nach einem Fehler erneut. */
  function loadInstallDate(): Promise<void> {
    if (!isAndroid || typeof install === 'number') return Promise.resolve();
    pending ??= readInstall();
    return pending;
  }

  /** Beim Start und bei jeder Rückkehr in den Vordergrund: Zeiträume neu prüfen, Fehlversuch wiederholen. */
  function refresh() {
    update();
    if (needsInstallDate(config, now())) void loadInstallDate();
  }

  return {
    getAccess: () => access,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    loadInstallDate,
    refresh,
    /** Startet die Prüfung und verfolgt Käufe; gibt die Abmeldung zurück. */
    start: () => {
      if (!isAndroid) return () => {};
      refresh();
      return purchases.subscribe(update);
    },
  };
}
