/**
 * Lebenslauf einer Grafik: Zustand, Anordnung und Nebenwirkungen (`onChange`, `sensoryFeedback`).
 * Ohne React, damit Prüfskript und App denselben Ablauf haben.
 */
import { Engine, Store, type Effect, type Item } from './layout';
import { eq, setLanguage, type Any } from './values';

export type HapticKind = 'selection' | 'light' | 'medium' | 'success' | 'error' | 'warning';

export class Session {
  private listeners = new Set<() => void>();
  private store = new Store(() => this.touch());
  private engine = new Engine(this.store);
  private seen = new Map<string, Any>();
  private version = 0;
  private cache?: { version: number; width: number; english: boolean; result: { items: Item[]; width: number; height: number; effects: Effect[] } };

  constructor(
    private view: Any,
    private haptic: (kind: string) => void = () => {},
  ) {}

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  snapshot = () => this.version;
  private touch() {
    this.version++;
    this.listeners.forEach((l) => l());
  }

  /** `_version` (aus `snapshot`) dient nur React als sichtbare Abhängigkeit. */
  layout(width: number, english: boolean, _version?: number) {
    const c = this.cache;
    if (c && c.version === this.version && c.width === width && c.english === english) return c.result;
    setLanguage(english ? 'en' : 'de');
    const result = this.engine.run(this.view, width);
    this.cache = { version: this.version, width, english, result };
    return result;
  }

  /** Nach dem Zeichnen aufrufen: meldet geänderte Werte an `onChange` und `sensoryFeedback`. */
  settle(effects: Effect[]) {
    const alive = new Set<string>();
    for (const { path, m } of effects) {
      if (m.k === 'task') continue;
      const key = `${path}|${m.k}`;
      alive.add(key);
      const first = !this.seen.has(key);
      const old = this.seen.get(key);
      this.seen.set(key, m.value);
      if (m.k === 'change') {
        if (first ? m.initial : !eq(old, m.value)) m.f(first ? m.value : old, m.value);
      } else if (!first && !eq(old, m.value) && (!m.when || m.when(old, m.value))) {
        const kind = typeof m.kind === 'function' ? m.kind(old, m.value) : m.kind;
        if (kind) this.haptic(String(kind));
      }
    }
    for (const key of this.seen.keys()) if (!alive.has(key)) this.seen.delete(key);
  }
}
