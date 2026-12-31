/**
 * Zeichnet eine interaktive Lektionsgrafik (Views/Lesson…Visuals.swift). Die Grafik selbst ist aus Swift
 * übersetzt (src/visuals/lessons), ihre Anordnung berechnet src/visuals/swift/layout.ts. Hier werden nur
 * noch fertig platzierte Teile dargestellt und Berührungen weitergereicht.
 */
import { memo, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type AccessibilityActionEvent, type StyleProp, type TextStyle, type ViewProps, type ViewStyle } from 'react-native';
import { GestureDetector, usePanGesture, useTapGesture } from 'react-native-gesture-handler';
import Svg, { ClipPath, Defs, G, Path } from 'react-native-svg';

import { Icon } from '@/components/ui';
import { haptics } from '@/features/haptics';
import { useLang } from '@/i18n';
import { monoFont } from '@/theme/mono';
import { useTheme } from '@/theme/ThemeProvider';
import { fontFamilies } from '@/theme/tokens';

import { lessonVisuals } from './lessons';
import { MathMarks, SvgWord } from './MathLabel';
import { canvasMarks, type Mark } from './swift/canvas';
import type { Color } from './swift/graphics';
import type { Item } from './swift/layout';
import type { Font } from './swift/metrics';
import { colorValue } from './swift/palette';
import { Session } from './swift/session';
import { symbols } from './swift/symbols';
import { environment } from './swift/values';
import type { A11y } from './swift/views';

type Scheme = 'light' | 'dark';
type Of<K extends Item['k']> = Extract<Item, { k: K }>;

export const hasSwiftVisual = (name: string) => name in lessonVisuals;

/** Wie überall in der App nur sparsam: Einrasten eines Reglers und „Geschafft“, nicht jeder Tipp. */
function playHaptic(kind: string) {
  if (kind === 'selection') haptics.selection();
  else if (kind === 'success') haptics.success();
}

/** Beim Umschalten auf einen anderen Schritt mit `key` neu anlegen, damit die Grafik von vorn beginnt. */
export function SwiftVisual({ name, onUsed }: { name: string; onUsed?: () => void }) {
  useInteractionReport(onUsed);
  const [width, setWidth] = useState(0);
  return (
    <View onLayout={(e) => setWidth(Math.round(e.nativeEvent.layout.width * 100) / 100)}>
      {width > 0 && <Stage name={name} width={width} />}
    </View>
  );
}

/** Regler, Auswahl und Knöpfe der Grafiken melden sich über `environment.lessonInteraction` (LessonSequenceKit.swift). */
function useInteractionReport(onUsed?: () => void) {
  const callback = useRef(onUsed);
  useEffect(() => {
    callback.current = onUsed;
  });
  useEffect(() => {
    const silent = environment.lessonInteraction;
    const reporter = { used: () => callback.current?.() };
    environment.lessonInteraction = reporter;
    return () => {
      if (environment.lessonInteraction === reporter) environment.lessonInteraction = silent;
    };
  }, []);
}

function Stage({ name, width }: { name: string; width: number }) {
  const { scheme } = useTheme();
  const english = useLang() === 'en';
  const session = useMemo(() => new Session(lessonVisuals[name]()(), playHaptic), [name]);
  const version = useSyncExternalStore(session.subscribe, session.snapshot, session.snapshot);
  // `version` mitgeben: Sonst hält der React Compiler das Ergebnis für unverändert.
  const { items, height, effects } = session.layout(width, english, version);
  useEffect(() => session.settle(effects), [session, effects]);
  return (
    <View style={{ height }}>
      <Items items={items} scheme={scheme} />
    </View>
  );
}

function Items({ items, scheme }: { items: Item[]; scheme: Scheme }) {
  return items.map((it) => <Part key={it.key} it={it} scheme={scheme} />);
}

const at = (it: Item) => ({ position: 'absolute' as const, left: it.x, top: it.y, width: it.w, height: it.h });

function Part({ it, scheme }: { it: Item; scheme: Scheme }) {
  switch (it.k) {
    case 'group':
      return <Group it={it} scheme={scheme} />;
    case 'slider':
      return <Slider it={it} scheme={scheme} />;
    case 'canvas':
      return <Canvas it={it} scheme={scheme} />;
    default:
      return <Leaf it={it} scheme={scheme} />;
  }
}

// ---------------------------------------------------------------------------
// Ruhende Teile: nur neu zeichnen, wenn sich etwas geändert hat

const Leaf = memo(
  function Leaf({ it, scheme }: { it: Of<'text' | 'math' | 'box' | 'path' | 'icon'>; scheme: Scheme }) {
    const paint = (c: Color) => colorValue(c, scheme);
    switch (it.k) {
      case 'text':
        return <TextBlock it={it} scheme={scheme} />;
      case 'math':
        return (
          <Svg style={[at(it), styles.overflow]} pointerEvents="none" width={it.w} height={it.h}>
            <MathMarks items={it.items} color={paint(it.color)} />
          </Svg>
        );
      case 'box':
        return (
          <View
            pointerEvents="none"
            style={[
              at(it),
              { borderRadius: Math.min(it.radius, it.w / 2, it.h / 2) },
              it.fill && { backgroundColor: paint(it.fill) },
              it.stroke && { borderWidth: it.width, borderColor: paint(it.stroke) },
            ]}
          />
        );
      case 'path':
        return (
          <Svg style={[at(it), styles.overflow]} pointerEvents="none" width={it.w} height={it.h}>
            <Path
              d={it.d}
              fill={it.fill ? paint(it.fill) : 'none'}
              stroke={it.stroke ? paint(it.stroke) : 'none'}
              strokeWidth={it.style?.lineWidth ?? 1}
              strokeLinecap={it.style?.lineCap as 'round'}
              strokeLinejoin={it.style?.lineJoin as 'round'}
              strokeDasharray={it.style?.dash.length ? [...it.style.dash] : undefined}
            />
          </Svg>
        );
      case 'icon':
        return (
          <View style={[at(it), styles.center]} pointerEvents="none">
            <Icon name={symbols[it.name] ?? symbols.circle} size={it.size} color={paint(it.color)} />
          </View>
        );
    }
  },
  (a, b) => a.scheme === b.scheme && JSON.stringify(a.it) === JSON.stringify(b.it),
);

function fontStyle(font: Font): TextStyle {
  if (font.mono) return { fontFamily: monoFont, fontWeight: font.weight === 'regular' ? '400' : '700', fontSize: font.size };
  return {
    fontFamily: fontFamilies[font.weight],
    fontSize: font.size,
    fontStyle: font.italic ? 'italic' : undefined,
    fontVariant: font.tabular ? ['tabular-nums'] : undefined,
  };
}

/** Der Umbruch steht schon fest; jede Zeile bekommt etwas Luft, damit das System nicht noch einmal umbricht. */
const SLACK = 12;
function TextBlock({ it, scheme }: { it: Of<'text'>; scheme: Scheme }) {
  const align = (['left', 'center', 'right'] as const)[Math.round(it.align * 2)];
  const left = align === 'left' ? 0 : align === 'center' ? -SLACK : -2 * SLACK;
  return (
    <View style={at(it)} pointerEvents="none">
      {it.lines.map((line, i) => (
        <Text
          key={i}
          allowFontScaling={false}
          numberOfLines={1}
          ellipsizeMode="clip"
          style={[styles.line, { top: i * (it.lineH + it.gap), left, width: it.w + 2 * SLACK, height: it.lineH, lineHeight: it.lineH, textAlign: align }]}
        >
          {line.map((r, k) => (
            <Text key={k} style={[fontStyle(r.font), { color: colorValue(r.color, scheme) }, r.strike && styles.strike]}>
              {r.s}
            </Text>
          ))}
        </Text>
      ))}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Zeichenfläche

const Canvas = memo(function Canvas({ it, scheme }: { it: Of<'canvas'>; scheme: Scheme }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const marks = useMemo(() => canvasMarks(it.ops, scheme), [it.ops, scheme]);
  const clips = new Map<string, { name: string; d: string; evenOdd: boolean }>();
  const clipName = (c: { d: string; evenOdd: boolean }) => {
    const key = `${c.evenOdd}${c.d}`;
    let found = clips.get(key);
    if (!found) clips.set(key, (found = { name: `${id}c${clips.size}`, ...c }));
    return found.name;
  };
  const drawn = marks.map((mark, i) => {
    let out: ReactNode = <MarkShape key={i} mark={mark} />;
    for (const [k, c] of (mark.clips ?? []).entries())
      out = (
        <G key={`${i}-${k}`} clipPath={`url(#${clipName(c)})`}>
          {out}
        </G>
      );
    return mark.opacity === undefined ? (
      out
    ) : (
      <G key={i} opacity={mark.opacity}>
        {out}
      </G>
    );
  });
  return (
    <Svg style={at(it)} width={it.w} height={it.h} pointerEvents="none">
      {clips.size > 0 && (
        <Defs>
          {[...clips.values()].map((c) => (
            <ClipPath key={c.name} id={c.name}>
              <Path d={c.d} clipRule={c.evenOdd ? 'evenodd' : 'nonzero'} />
            </ClipPath>
          ))}
        </Defs>
      )}
      {drawn}
    </Svg>
  );
});

function MarkShape({ mark }: { mark: Mark }) {
  const transform = mark.m ? `matrix(${mark.m.map((v) => +v.toFixed(5)).join(' ')})` : undefined;
  if (mark.k === 'text') {
    const words = mark.words.map((w, i) => <SvgWord key={i} {...w} />);
    return transform ? <G transform={transform}>{words}</G> : words;
  }
  return mark.k === 'fill' ? (
    <Path
      d={mark.d}
      fill={mark.color}
      fillRule={mark.evenOdd ? 'evenodd' : 'nonzero'}
      stroke={mark.stroke?.color}
      strokeWidth={mark.stroke?.width}
      strokeLinecap={mark.stroke?.cap as 'round'}
      strokeLinejoin={mark.stroke?.join as 'round'}
      transform={transform}
    />
  ) : (
    <Path
      d={mark.d}
      fill="none"
      stroke={mark.color}
      strokeWidth={mark.width}
      strokeLinecap={mark.cap as 'round'}
      strokeLinejoin={mark.join as 'round'}
      strokeDasharray={mark.dash}
      transform={transform}
    />
  );
}

// ---------------------------------------------------------------------------
// Bedienung

function accessibility(a: A11y | undefined, disabled?: boolean): ViewProps {
  if (!a) return {};
  if (a.hidden) return { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' };
  const adjust = a.adjust;
  const action = a.action;
  const actions = [...(adjust ? [{ name: 'increment' }, { name: 'decrement' }] : []), ...(action ? [{ name: 'activate' }] : [])];
  const alone = a.children === 'ignore' || a.children === 'combine' || a.role === 'button' || a.role === 'adjustable' || (a.label !== undefined && a.children !== 'contain');
  return {
    accessible: alone || undefined,
    accessibilityLabel: a.label,
    accessibilityHint: a.hint,
    accessibilityValue: a.value === undefined ? undefined : { text: a.value },
    accessibilityRole: a.role,
    accessibilityState: a.selected || disabled ? { selected: a.selected, disabled } : undefined,
    accessibilityActions: actions.length ? actions : undefined,
    onAccessibilityAction: actions.length
      ? (e: AccessibilityActionEvent) => {
          if (e.nativeEvent.actionName === 'activate') action?.();
          else adjust?.(e.nativeEvent.actionName === 'increment' ? 'increment' : 'decrement');
        }
      : undefined,
  };
}

function Group({ it, scheme }: { it: Of<'group'>; scheme: Scheme }) {
  const style: StyleProp<ViewStyle> = [
    at(it),
    it.opacity !== undefined && { opacity: it.opacity },
    it.clip !== undefined && { overflow: 'hidden' as const, borderRadius: Math.min(it.clip, it.w / 2, it.h / 2) },
    (it.rotate !== undefined || it.scale !== undefined) && {
      transform: [...(it.rotate ? [{ rotate: `${it.rotate}rad` }] : []), ...(it.scale ? [{ scaleX: it.scale[0] }, { scaleY: it.scale[1] }] : [])],
      transformOrigin: it.anchor ? [it.anchor.x * it.w, it.anchor.y * it.h, 0] : undefined,
    },
  ];
  const inner = <Items items={it.children} scheme={scheme} />;
  const a11y = accessibility(it.a11y, it.disabled);
  if (it.tap)
    return (
      <Pressable {...a11y} disabled={it.disabled} onPress={it.tap} style={({ pressed }) => [style, pressed && styles.pressed]}>
        {inner}
      </Pressable>
    );
  if (it.drag && !it.disabled) {
    const Area = it.drag.min < 0 ? TapArea : DragArea;
    return (
      <Area drag={it.drag}>
        <View {...a11y} collapsable={false} style={style}>
          {inner}
        </View>
      </Area>
    );
  }
  return (
    <View {...a11y} style={style} pointerEvents={it.passive ? 'none' : 'box-none'}>
      {inner}
    </View>
  );
}

type DragSpec = NonNullable<Of<'group'>['drag']>;

/** `.onTapGesture { ort in … }` */
function TapArea({ drag, children }: { drag: DragSpec; children: ReactNode }) {
  const tap = useTapGesture({
    runOnJS: true,
    onActivate: (e) => {
      const p = { x: e.x, y: e.y };
      drag.ended?.({ location: p, startLocation: p, translation: { width: 0, height: 0 } });
    },
  });
  return <GestureDetector gesture={tap}>{children}</GestureDetector>;
}

/** `DragGesture(minimumDistance:)`: Mit 0 zählt schon das Auflegen, die Seite scrollt dann nicht mit. */
function DragArea({ drag, children }: { drag: DragSpec; children: ReactNode }) {
  const immediate = drag.min <= 0;
  const touch = useRef({ x: 0, y: 0, dx: 0, dy: 0, on: false });
  const value = () => {
    const { x, y, dx, dy } = touch.current;
    return { location: { x: x + dx, y: y + dy }, startLocation: { x, y }, translation: { width: dx, height: dy } };
  };
  const pan = usePanGesture({
    runOnJS: true,
    maxPointers: 1,
    minDistance: Math.max(0, drag.min),
    shouldCancelWhenOutside: false,
    onBegin: (e) => {
      touch.current = { x: e.x, y: e.y, dx: 0, dy: 0, on: immediate };
      if (immediate) drag.changed?.(value());
    },
    onActivate: () => {
      touch.current.on = true;
    },
    onUpdate: (e) => {
      touch.current.dx = e.x - touch.current.x;
      touch.current.dy = e.y - touch.current.y;
      drag.changed?.(value());
    },
    onFinalize: () => {
      if (touch.current.on) drag.ended?.(value());
      touch.current.on = false;
    },
  });
  return <GestureDetector gesture={pan}>{children}</GestureDetector>;
}

const KNOB = 26;
function Slider({ it, scheme }: { it: Of<'slider'>; scheme: Scheme }) {
  // Der Wert steckt hinter `it.value.get()`; der React Compiler würde ihn sich merken.
  'use no memo';
  const [low, high] = it.range;
  const span = Math.max(1e-9, it.w - KNOB);
  const value = it.value.get() as number;
  const share = Math.min(1, Math.max(0, (value - low) / (high - low || 1)));
  const start = useRef(0);
  const set = (f: number) => {
    const raw = low + Math.min(1, Math.max(0, f)) * (high - low);
    const next = it.step ? Math.min(high, low + Math.round((raw - low) / it.step) * it.step) : raw;
    // Rundungsreste wie 0,30000000000000004 vermeiden
    const clean = Math.abs(next) < 1e-12 ? 0 : Number(next.toPrecision(12));
    if (clean !== it.value.get()) it.value.set(clean);
  };
  const pan = usePanGesture({
    runOnJS: true,
    maxPointers: 1,
    // Waagerecht gehört dem Regler, senkrecht der Seite
    activeOffsetX: [-3, 3],
    failOffsetY: [-14, 14],
    shouldCancelWhenOutside: false,
    hitSlop: { top: 8, bottom: 8 },
    onActivate: () => {
      start.current = share;
      it.onEditing?.(true);
    },
    onUpdate: (e) => set(start.current + e.translationX / span),
    onDeactivate: () => it.onEditing?.(false),
  });
  const nudge = (it.step || (high - low) / 20) / (high - low || 1);
  return (
    <GestureDetector gesture={pan}>
      <View
        collapsable={false}
        style={at(it)}
        accessible
        accessibilityRole="adjustable"
        accessibilityValue={{ text: String(value).replace('.', ',') }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => set(share + (e.nativeEvent.actionName === 'increment' ? nudge : -nudge))}
      >
        <View style={[styles.track, { backgroundColor: scheme === 'dark' ? 'rgba(120, 120, 128, 0.36)' : 'rgba(120, 120, 120, 0.2)' }]} />
        <View style={[styles.track, { right: undefined, width: KNOB / 2 + share * span, backgroundColor: colorValue(it.tint, scheme) }]} />
        <View style={[styles.knob, { left: share * span }]} />
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  overflow: { overflow: 'visible' },
  center: { alignItems: 'center', justifyContent: 'center' },
  line: { position: 'absolute', includeFontPadding: false },
  strike: { textDecorationLine: 'line-through' },
  pressed: { opacity: 0.75 },
  track: { position: 'absolute', left: 0, right: 0, top: 13, height: 4, borderRadius: 2 },
  knob: {
    position: 'absolute',
    top: 2,
    width: KNOB,
    height: KNOB,
    borderRadius: KNOB / 2,
    backgroundColor: '#FFFFFF',
    boxShadow: '0px 1px 4px rgba(0, 0, 0, 0.28)',
  },
});
