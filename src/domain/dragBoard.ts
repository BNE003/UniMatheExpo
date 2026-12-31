/**
 * Belegung der Felder einer Zieh-Aufgabe (DragBoard in LessonDragTask.swift), unveränderlich:
 * Jeder Zug liefert ein neues Brett.
 */
import type { LessonTask, LessonTaskHint } from '@/content/types';

export interface DragBoard {
  /** Richtiges Feld je Kachel, −1 für überzählige Kacheln. */
  readonly targets: readonly number[];
  /** Körbe nehmen mehrere Kacheln auf, Lücken nur eine. */
  readonly sharesTargets: boolean;
  readonly targetCount: number;
  /** Kachel → Feld */
  readonly placed: ReadonlyMap<number, number>;
  readonly locked: ReadonlySet<number>;
  readonly wrong: ReadonlySet<number>;
}

export function newBoard(task: LessonTask): DragBoard {
  const targets = task.targets ?? [];
  const sharesTargets = task.layout === 'baskets';
  return {
    targets,
    sharesTargets,
    targetCount: sharesTargets ? (task.baskets ?? []).length : targets.filter((t) => t >= 0).length,
    placed: new Map(),
    locked: new Set(),
    wrong: new Set(),
  };
}

export const isSolved = (b: DragBoard) => b.locked.size === b.targets.filter((t) => t >= 0).length;
export const isReady = (b: DragBoard) => b.placed.size === (b.sharesTargets ? b.targets.length : b.targetCount);
export const tilesIn = (b: DragBoard, target: number) => [...b.placed].filter(([, t]) => t === target).map(([tile]) => tile).sort((x, y) => x - y);
export function nextFree(b: DragBoard): number | null {
  const taken = new Set(b.placed.values());
  for (let t = 0; t < b.targetCount; t++) if (!taken.has(t)) return t;
  return null;
}

export function place(b: DragBoard, tile: number, target: number): DragBoard {
  if (b.locked.has(tile) || target < 0 || target >= b.targetCount) return b;
  const placed = new Map(b.placed);
  if (!b.sharesTargets) {
    const old = tilesIn(b, target)[0];
    if (old !== undefined) {
      if (b.locked.has(old)) return b;
      placed.delete(old);
    }
  }
  placed.set(tile, target);
  const wrong = new Set(b.wrong);
  wrong.delete(tile);
  return { ...b, placed, wrong };
}

export function remove(b: DragBoard, tile: number): DragBoard {
  if (b.locked.has(tile) || !b.placed.has(tile)) return b;
  const placed = new Map(b.placed);
  placed.delete(tile);
  return { ...b, placed };
}

export interface Mistake {
  tile: number;
  target: number;
}

/** Richtige Kacheln bleiben fest liegen, falsche springen zurück. */
export function check(b: DragBoard): { board: DragBoard; mistakes: Mistake[] } {
  const placed = new Map(b.placed);
  const locked = new Set(b.locked);
  const mistakes: Mistake[] = [];
  for (const [tile, target] of [...b.placed].sort((x, y) => x[1] - y[1] || x[0] - y[0])) {
    if (b.targets[tile] === target) locked.add(tile);
    else {
      mistakes.push({ tile, target });
      placed.delete(tile);
    }
  }
  return { board: { ...b, placed, locked, wrong: new Set(mistakes.map((m) => m.tile)) }, mistakes };
}

/** Höchstens zwei gezielte Hinweise; `null`, wenn keiner passt. */
export function hintFor(mistakes: readonly Mistake[], hints: readonly LessonTaskHint[] = []): string | null {
  const texts: string[] = [];
  for (const m of mistakes) {
    const hint = hints.find((h) => h.tile === m.tile && h.target === m.target) ?? hints.find((h) => h.tile === m.tile && h.target === undefined);
    if (hint && !texts.includes(hint.text)) texts.push(hint.text);
  }
  return texts.length ? texts.slice(0, 2).join('\n\n') : null;
}
