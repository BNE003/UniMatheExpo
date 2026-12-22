import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

import {
  ANDROID_LEGACY_PREMIUM_END,
  ANDROID_MONETIZATION,
  ANDROID_PREMIUM_CUTOFF_DATE,
  type MonetizationConfig,
} from '../src/config/monetization';
import { resolveAccess, type PurchaseStatus } from '../src/domain/access';
import { noPurchases, type PurchaseSource } from '../src/features/access/purchases';
import { createAccessStore } from '../src/features/access/store';

const enabled: MonetizationConfig = { ...ANDROID_MONETIZATION, enabled: true };
const { cutoff, legacyEnd } = enabled;
const DAY = 86_400_000;
const JANUARY = cutoff + 10 * DAY;

const reason = (install: number | 'loading' | 'error', now: number, purchase: PurchaseStatus = 'none', config = enabled) =>
  resolveAccess(config, install, purchase, now).reason;

/** Store mit einstellbarer Uhr und gezählten Lesezugriffen. */
function setup({
  config = enabled,
  isAndroid = true,
  now = JANUARY,
  read = async () => new Date(cutoff - DAY),
  purchases = noPurchases,
}: {
  config?: MonetizationConfig;
  isAndroid?: boolean;
  now?: number;
  read?: () => Promise<Date | null>;
  purchases?: PurchaseSource;
} = {}) {
  const env = { now, read, reads: 0 };
  const store = createAccessStore({
    config,
    isAndroid,
    purchases,
    now: () => env.now,
    readInstallDate: () => {
      env.reads += 1;
      return env.read();
    },
  });
  return { env, store };
}
const settle = () => new Promise((resolve) => setImmediate(resolve));

test('Konfiguration: deaktiviert, Zeitpunkte um Mitternacht in Berlin', () => {
  assert.equal(ANDROID_MONETIZATION.enabled, false);
  const berlin = (iso: string) => new Date(iso).toLocaleString('sv-SE', { timeZone: 'Europe/Berlin' });
  assert.equal(berlin(ANDROID_PREMIUM_CUTOFF_DATE), '2027-01-03 00:00:00');
  assert.equal(berlin(ANDROID_LEGACY_PREMIUM_END), '2027-03-01 00:00:00');
});

test('Deaktivierte Monetarisierung: immer frei, ohne das Installationsdatum zu lesen', async () => {
  for (const now of [cutoff - DAY, JANUARY, legacyEnd + 365 * DAY]) {
    const { env, store } = setup({ config: ANDROID_MONETIZATION, now });
    store.start();
    await settle();
    assert.equal(store.getAccess()?.reason, 'free_launch');
    assert.equal(store.getAccess()?.hasPremium, true);
    assert.equal(env.reads, 0);
  }
});

test('Vor dem Stichtag ist alles frei', () => {
  assert.equal(reason(cutoff - DAY, cutoff - 1), 'free_launch');
  assert.equal(reason('error', cutoff - 1), 'free_launch');
});

test('Installation vor, exakt am und nach dem Stichtag', () => {
  assert.equal(reason(cutoff - 1, JANUARY), 'legacy_free');
  assert.equal(reason(cutoff, JANUARY), 'free_user');
  assert.equal(reason(cutoff + 1, JANUARY), 'free_user');
  assert.equal(resolveAccess(enabled, cutoff - 1, 'none', JANUARY).isLegacyUser, true);
  assert.equal(resolveAccess(enabled, cutoff, 'none', JANUARY).isLegacyUser, false);
  assert.equal(resolveAccess(enabled, cutoff, 'none', JANUARY).hasPremium, false);
});

test('Der freie Zugang endet mit dem 28.02.2027', () => {
  assert.equal(reason(cutoff - DAY, legacyEnd - 1), 'legacy_free');
  assert.equal(reason(cutoff - DAY, legacyEnd), 'free_user');
  // Danach hilft auch ein Lesefehler nicht mehr: Das Datum spielt keine Rolle.
  assert.equal(reason('error', legacyEnd), 'free_user');
});

test('Ein Lifetime-Kauf gewährt immer Premium', () => {
  for (const install of [cutoff - DAY, cutoff + DAY, 'loading', 'error'] as const) {
    for (const now of [cutoff - DAY, JANUARY, legacyEnd + DAY]) assert.equal(reason(install, now, 'lifetime'), 'purchased');
  }
  assert.equal(reason(cutoff, JANUARY, 'lifetime', ANDROID_MONETIZATION), 'purchased');
});

test('Unbekannter Kaufstatus sperrt nichts', () => {
  for (const status of ['loading', 'error'] as const) {
    assert.equal(reason(cutoff + DAY, JANUARY, status), status);
    assert.equal(resolveAccess(enabled, cutoff + DAY, status, JANUARY).hasPremium, true);
    assert.equal(reason(cutoff - DAY, JANUARY, status), 'legacy_free');
  }
});

test('Keine Paywall beim Laden; das Datum wird je Sitzung nur einmal gelesen', async () => {
  const { env, store } = setup({ read: async () => new Date(cutoff + DAY) });
  store.start();
  store.refresh();
  assert.equal(store.getAccess()?.reason, 'loading');
  assert.equal(store.getAccess()?.hasPremium, true);
  await settle();
  assert.equal(store.getAccess()?.reason, 'free_user');
  store.refresh();
  await settle();
  assert.equal(env.reads, 1);
});

test('Lesefehler: Zugang bleibt offen, die nächste Rückkehr versucht es erneut', async () => {
  const failures: (() => Promise<Date | null>)[] = [
    () => Promise.reject(new Error('ERR_APPLICATION_PACKAGE_NAME_NOT_FOUND')),
    async () => null,
    async () => new Date(NaN),
    async () => new Date(0),
  ];
  for (const read of failures) {
    const { env, store } = setup({ read });
    store.start();
    await settle();
    assert.equal(store.getAccess()?.reason, 'error');
    assert.equal(store.getAccess()?.hasPremium, true);
    assert.equal(store.getAccess()?.isLegacyUser, null);
    env.read = async () => new Date(cutoff + DAY);
    store.refresh();
    await settle();
    assert.equal(store.getAccess()?.reason, 'free_user');
  }
});

test('Rückkehr in den Vordergrund prüft Stichtag und Ablauf neu', async () => {
  const { env, store } = setup({ now: cutoff - 1 });
  let changes = 0;
  store.subscribe(() => (changes += 1));
  store.start();
  assert.equal(store.getAccess()?.reason, 'free_launch');
  env.now = cutoff;
  store.refresh();
  await settle();
  assert.equal(store.getAccess()?.reason, 'legacy_free');
  env.now = legacyEnd;
  store.refresh();
  assert.equal(store.getAccess()?.reason, 'free_user');
  const before = changes;
  store.refresh();
  assert.equal(changes, before);
});

test('App-Update: alte Version ohne diese Funktion, direkt auf die monetarisierte Version', async () => {
  // Es gibt keinerlei gespeicherte Daten; Android liefert weiterhin das ursprüngliche Datum.
  const { store } = setup({ read: async () => new Date('2026-10-01T12:00:00+02:00') });
  store.start();
  await settle();
  assert.equal(store.getAccess()?.reason, 'legacy_free');
});

test('Ein neuer Kauf wirkt sofort', async () => {
  let status: PurchaseStatus = 'none';
  let notify = () => {};
  const purchases: PurchaseSource = {
    getStatus: () => status,
    subscribe: (listener) => {
      notify = listener;
      return () => {};
    },
  };
  const { store } = setup({ read: async () => new Date(cutoff + DAY), purchases });
  store.start();
  await settle();
  assert.equal(store.getAccess()?.reason, 'free_user');
  status = 'lifetime';
  notify();
  assert.equal(store.getAccess()?.reason, 'purchased');
});

test('iOS: Die Regelung greift nicht und liest nichts', async () => {
  const { env, store } = setup({ isAndroid: false, now: legacyEnd + DAY });
  store.start();
  store.refresh();
  await store.loadInstallDate();
  assert.equal(store.getAccess(), null);
  assert.equal(env.reads, 0);
});

test('Onboarding zurücksetzen löscht nur den Onboarding-Ablauf und ändert den Zugang nicht', async () => {
  const data = new Map([
    ['onboarding.flowState', 'completed'],
    ['onboarding.currentScreen', 'free'],
    ['onboarding.examKey', 'mathematik_1'],
    ['learningPlan', '{"topics":["1.1"]}'],
    ['memeReviewShown', 'true'],
    ['purchase', 'lifetime'],
  ]);
  // Echtes resetOnboarding() mit einem Speicher im Arbeitsspeicher statt expo-sqlite
  const require = createRequire(__filename);
  const path = require.resolve('expo-sqlite/kv-store');
  const Storage = {
    getItemSync: (key: string) => data.get(key) ?? null,
    setItemSync: (key: string, value: string) => void data.set(key, value),
    removeItemSync: (key: string) => void data.delete(key),
  };
  require.cache[path] = { id: path, filename: path, loaded: true, exports: { __esModule: true, default: Storage } } as unknown as NodeJS.Module;
  const { isOnboardingComplete, resetOnboarding } = require('../src/storage/onboarding') as typeof import('../src/storage/onboarding');

  const { env, store } = setup();
  store.start();
  await settle();
  const before = store.getAccess();
  assert.equal(isOnboardingComplete(), true);
  resetOnboarding();
  assert.equal(isOnboardingComplete(), false);
  assert.deepEqual(Object.fromEntries(data), {
    'onboarding.flowState': 'notStarted',
    'onboarding.examKey': 'mathematik_1',
    learningPlan: '{"topics":["1.1"]}',
    memeReviewShown: 'true',
    purchase: 'lifetime',
  });
  store.refresh();
  await settle();
  assert.deepEqual(store.getAccess(), before);
  assert.equal(env.reads, 1);
});
