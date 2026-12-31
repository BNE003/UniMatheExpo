/** Alles, was die erzeugten Dateien in ../lessons brauchen, unter dem Namen `rt`. */
import * as g from './graphics';
import { measureText } from './layout';
import { spokenMath } from './math';
import * as val from './values';
import { alignments, appFont, systemFont, v } from './views';

/** Läuft gerade eine Änderung mit `withAnimation`? Fragt SwiftVisual beim Neuzeichnen ab. */
export const animation = { pending: false };

export const rt = {
  ...val,
  ...g,
  enum: val.enumeration,
  v,
  al: alignments,
  appFont,
  systemFont,
  measure: measureText,
  spoken: (s: string) => spokenMath(s, val.lang() === 'english'),
  used: (reporter: { used: () => void } | null) => reporter?.used(),
  animate: (_animation: unknown, body: () => unknown) => {
    animation.pending = true;
    return body();
  },
  plainly: (_transaction: unknown, body: () => unknown) => body(),
  sleep: (ns: number) => new Promise<void>((done) => setTimeout(done, ns / 1e6)),
  unit: {
    center: { x: 0.5, y: 0.5 },
    leading: { x: 0, y: 0.5 },
    trailing: { x: 1, y: 0.5 },
    top: { x: 0.5, y: 0 },
    bottom: { x: 0.5, y: 1 },
    topLeading: { x: 0, y: 0 },
    topTrailing: { x: 1, y: 0 },
    bottomLeading: { x: 0, y: 1 },
    bottomTrailing: { x: 1, y: 1 },
  } as Record<string, { x: number; y: number }>,
};
