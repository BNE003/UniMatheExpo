/**
 * Reihenfolge der Onboarding-Schritte ohne UI (OnboardingScreen in OnboardingManager.swift).
 *
 * Hochschule, Modul und Lehrperson gibt es in iOS zwar im Code, sie sind dort aber abgeschaltet
 * (ModuleSelectionStore.isEnabled = false) und fehlen hier deshalb. An der Stelle der iOS-Kaufseite steht „free“.
 */
export const SCREENS = [
  'welcome',
  'examSelection',
  'examPreview',
  'examTiming',
  'fitness',
  'hurdles',
  'hurdleSolutions',
  'goal',
  'dailyTime',
  'topicsShowcase',
  'videos',
  'buildingPlan',
  'planSummary',
  'free',
] as const;

export type Screen = (typeof SCREENS)[number];

/** Fortschritt 0…1 für den Balken oben; die Willkommensseite zählt nicht mit (screenProgress). */
export const screenProgress = (index: number) => (index <= 0 ? 0 : index / SCREENS.length);

/** Gespeicherter Schritt; der Ladescreen soll nie mitten drin wieder auftauchen (loadCurrentScreen). */
export function restoredIndex(saved: string | null): number {
  const screen = saved === 'buildingPlan' ? 'planSummary' : saved;
  return Math.max(0, SCREENS.findIndex((s) => s === screen));
}

/** Zurück springt über den Ladescreen hinweg (OnboardingScreen.previous). */
export const previousIndex = (index: number) => (SCREENS[index - 1] === 'buildingPlan' ? index - 2 : index - 1);
