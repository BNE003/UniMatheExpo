import { useCallback, useEffect, useState } from 'react';

import type { RenderInfo } from './MathView';

/** Spätestens dann gilt der Inhalt als fertig, auch wenn die Rückmeldung des Renderers ausbleibt. */
const FALLBACK_MS = 4000;

/** Ob eine MathView genau dieses HTML schon gesetzt hat; `onRendered` an die MathView geben. */
export function useRendered(html: string): { rendered: boolean; onRendered: (info: RenderInfo) => void } {
  const [done, setDone] = useState<string | null>(null);
  const rendered = done === html;
  useEffect(() => {
    if (rendered) return;
    const timer = setTimeout(() => setDone(html), FALLBACK_MS);
    return () => clearTimeout(timer);
  }, [rendered, html]);
  const onRendered = useCallback((info: RenderInfo) => setDone(info.html), []);
  return { rendered, onRendered };
}
