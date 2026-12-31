/**
 * Kacheln ziehen: in Lücken, in Körbe oder in die richtige Reihenfolge (LessonDragTask.swift).
 * Antippen geht genauso: In Lücken springt die Kachel ins nächste freie Feld, bei Körben tippt man
 * erst die Kachel und dann den Korb an. Rückmeldung und Lösung stehen darunter in der WebView.
 */
import { useMemo, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GestureDetector, useExclusiveGestures, usePanGesture, useTapGesture } from 'react-native-gesture-handler';
import Animated, { LinearTransition, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';

import { Icon } from '@/components/ui';
import type { LessonTask } from '@/content/types';
import { check, hintFor, isReady, isSolved, newBoard, nextFree, place, remove, tilesIn, type DragBoard } from '@/domain/dragBoard';
import { haptics } from '@/features/haptics';
import { useLang } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont, withAlpha } from '@/theme/tokens';
import { MathLabel } from '@/visuals/MathLabel';
import { layoutMath, spokenMath, type MathLayout } from '@/visuals/swift/math';

const LINE_SIZE = 18;
const TILE_SIZE = 17;
const EMPTY_GAP = { w: 64, h: 46 };
const GAP_MARGIN = 3;

interface Face {
  label: MathLayout;
  w: number;
  h: number;
}
function tileFace(text: string, width: number): Face {
  const label = layoutMath(text, Math.max(20, width - 28), { size: TILE_SIZE });
  return { label, w: Math.min(width, Math.max(48, label.width + 28)), h: Math.max(46, label.height + 18) };
}

type ViewRef = ComponentRef<typeof View>;
interface Frame {
  x: number;
  y: number;
  width: number;
  height: number;
}
const measure = (view: ViewRef | null | undefined) =>
  new Promise<Frame | null>((done) => (view ? view.measureInWindow((x, y, width, height) => done({ x, y, width, height })) : done(null)));

/** Großzügig: Das Feld gilt auch knapp daneben, bei mehreren das nächste. */
function targetAt(frames: Map<number, Frame>, x: number, y: number): number | null {
  let best: number | null = null;
  let distance = Infinity;
  for (const [index, f] of frames) {
    if (x < f.x - 18 || x > f.x + f.width + 18 || y < f.y - 18 || y > f.y + f.height + 18) continue;
    const d = Math.hypot(f.x + f.width / 2 - x, f.y + f.height / 2 - y);
    if (d < distance) [best, distance] = [index, d];
  }
  return best;
}

export interface DragMessage {
  solved: boolean;
  text: string;
}

/** Mit `key` je Schritt neu anlegen. */
export function DragTask({
  task,
  onMessage,
  onChecked,
}: {
  task: LessonTask;
  onMessage: (message: DragMessage | null) => void;
  /** „Prüfen“ getippt */
  onChecked: () => void;
}) {
  const { colors } = useTheme();
  const en = useLang() === 'en';
  const tiles = useMemo(() => task.tiles ?? [], [task]);
  const [width, setWidth] = useState(0);
  const [board, setBoard] = useState(() => newBoard(task));
  const [selected, setSelected] = useState<number | null>(null);
  const [lifted, setLifted] = useState<number | null>(null);
  const [aimed, setAimed] = useState<number | null>(null);
  const solved = isSolved(board);
  const inOrder = task.layout === 'order';

  const root = useRef<ViewRef>(null);
  const targets = useRef(new Map<number, ViewRef | null>());
  const views = useRef(new Map<number, ViewRef | null>());
  // Beim Anheben einmal ausgemessen; während des Ziehens verschiebt sich nichts.
  const flight = useRef<{ frames: Map<number, Frame>; x: number; y: number } | null>(null);
  const x = useSharedValue(0);
  const y = useSharedValue(0);

  // Die Karte lässt sich schmaler nicht messen als der Inhalt: Kacheln in Lücken brauchen etwas Rand.
  const faces = useMemo(() => {
    if (!width) return [];
    const limit = task.layout === 'lines' || !task.layout ? width - 28 - 2 * GAP_MARGIN : task.layout === 'baskets' ? width - 24 : width;
    return tiles.map((text) => tileFace(text, limit));
  }, [tiles, task.layout, width]);

  const update = (next: DragBoard) => {
    setBoard(next);
    setSelected(null);
  };
  const move = (tile: number, target: number) => {
    update(place(board, tile, target));
    onMessage(null);
  };
  const tap = (tile: number) => {
    if (board.locked.has(tile)) return;
    if (board.placed.has(tile)) return update(remove(board, tile));
    if (board.sharesTargets) return setSelected(selected === tile ? null : tile);
    const free = nextFree(board);
    if (free !== null) move(tile, free);
  };
  const verify = () => {
    const { board: next, mistakes } = check(board);
    setBoard(next);
    onChecked();
    if (isSolved(next)) {
      haptics.success();
      onMessage({ solved: true, text: task.hint ?? (en ? 'Everything is in place.' : 'Alles liegt richtig.') });
    } else if (mistakes.length)
      onMessage({
        solved: false,
        text:
          hintFor(mistakes, task.hints) ??
          task.hint ??
          (en ? 'The orange tiles do not belong there. Try again.' : 'Die orangen Kacheln gehören dort nicht hin. Versuche es noch einmal.'),
      });
    else onMessage(null);
  };

  const lift = async (tile: number, startX: number, startY: number, dx: number, dy: number) => {
    const [frame, origin, ...list] = await Promise.all([
      measure(views.current.get(tile)),
      measure(root.current),
      ...Array.from({ length: board.targetCount }, async (_, i) => [i, await measure(targets.current.get(i))] as const),
    ]);
    if (!frame || !origin) return;
    flight.current = {
      frames: new Map(list.flatMap(([i, f]) => (f ? [[i, { ...f, x: f.x - origin.x, y: f.y - origin.y }] as const] : []))),
      x: frame.x - origin.x + startX,
      y: frame.y - origin.y + startY,
    };
    x.set(flight.current.x + dx);
    y.set(flight.current.y + dy);
    setLifted(tile);
  };
  const drag = (dx: number, dy: number) => {
    const f = flight.current;
    if (!f) return;
    x.set(f.x + dx);
    y.set(f.y + dy);
    setAimed(targetAt(f.frames, f.x + dx, f.y + dy));
  };
  const drop = (tile: number, dx: number, dy: number, canceled: boolean) => {
    const f = flight.current;
    flight.current = null;
    setLifted(null);
    setAimed(null);
    if (!f || canceled) return;
    const target = targetAt(f.frames, f.x + dx, f.y + dy);
    if (target !== null) move(tile, target);
    else update(remove(board, tile));
  };

  const face = (tile: number, up = false) => {
    const locked = board.locked.has(tile);
    const edge = locked
      ? colors.difficulty.easy
      : board.wrong.has(tile)
        ? colors.difficulty.medium
        : selected === tile || up
          ? colors.accent
          : withAlpha(colors.text, 0.18);
    const f = faces[tile];
    return (
      <View style={[styles.face, inOrder ? styles.stretch : { width: f.w }, { minHeight: f.h }]}>
        <View style={[styles.faceEdge, { backgroundColor: edge, top: locked ? 0 : 3, bottom: locked ? 0 : -3 }]} />
        <View style={[styles.faceEdge, { backgroundColor: colors.surfaceStrong, borderColor: edge, borderWidth: locked || selected === tile ? 2 : 1.2 }]} />
        <View>
          <MathLabel layout={f.label} color={colors.text} />
        </View>
      </View>
    );
  };

  const tileView = (tile: number) => (
    <Animated.View key={tile} layout={LinearTransition.duration(180)} style={[inOrder && styles.stretch, lifted === tile && styles.ghost]}>
      <Tile
        register={(view) => void views.current.set(tile, view)}
        enabled={!board.locked.has(tile)}
        onTap={() => tap(tile)}
        onLift={(...p) => void lift(tile, ...p)}
        onDrag={drag}
        onDrop={(...p) => drop(tile, ...p)}
        label={spokenMath(tiles[tile], en)}
        value={board.locked.has(tile) ? (en ? 'correct' : 'richtig') : undefined}
        actions={task.layout === 'baskets' && !board.locked.has(tile) ? (task.baskets ?? []).map((name) => spokenMath(name, en)) : undefined}
        onAction={(index) => move(tile, index)}>
        {face(tile)}
      </Tile>
    </Animated.View>
  );

  const slotStyle = (index: number) => [
    styles.slot,
    {
      backgroundColor: aimed === index ? withAlpha(colors.accent, 0.16) : withAlpha(colors.text, 0.03),
      borderColor: aimed === index ? colors.accent : withAlpha(colors.text, 0.3),
    },
  ];
  const registerTarget = (index: number) => (view: ViewRef | null) => void targets.current.set(index, view);
  const free = tiles.map((_, i) => i).filter((i) => !board.placed.has(i));

  const instruction =
    task.layout === 'baskets'
      ? en
        ? 'Drag each tile into a basket. Or tap a tile, then a basket.'
        : 'Ziehe jede Kachel in einen Korb. Oder tippe erst die Kachel an, dann den Korb.'
      : inOrder
        ? en
          ? 'Drag or tap the lines into the right order.'
          : 'Ziehe oder tippe die Zeilen in die richtige Reihenfolge.'
        : en
          ? 'Drag or tap the tiles into the gaps. Some are left over.'
          : 'Ziehe oder tippe die Kacheln in die Lücken. Einige bleiben übrig.';

  const fields = () => {
    if (task.layout === 'baskets')
      return (
        <View style={styles.baskets}>
          {(task.baskets ?? []).map((name, index) => {
            const isAimed = aimed === index;
            return (
              <Pressable
                key={index}
                ref={registerTarget(index)}
                accessible={false}
                onPress={() => selected !== null && move(selected, index)}
                style={[
                  styles.basket,
                  {
                    backgroundColor: isAimed || selected !== null ? withAlpha(colors.accent, isAimed ? 0.16 : 0.07) : withAlpha(colors.text, 0.04),
                    borderColor: isAimed ? colors.accent : withAlpha(colors.text, 0.14),
                  },
                ]}>
                <MathLabel layout={layoutMath(name, width - 26, { size: 15, bold: true })} color={colors.text} />
                <View style={[styles.flow, styles.basketTiles]}>{tilesIn(board, index).map(tileView)}</View>
              </Pressable>
            );
          })}
        </View>
      );
    if (inOrder)
      return (
        <View style={styles.order}>
          {Array.from({ length: board.targetCount }, (_, index) => {
            const tile = tilesIn(board, index)[0];
            return (
              <View key={index} style={styles.orderRow}>
                <Text style={[appFont(14, 'bold'), styles.orderNumber, { color: colors.accent }]}>{index + 1}</Text>
                <View ref={registerTarget(index)} collapsable={false} style={styles.flex}>
                  {tile === undefined ? <View style={[slotStyle(index), styles.orderSlot]} /> : tileView(tile)}
                </View>
              </View>
            );
          })}
        </View>
      );
    return (
      <View style={[styles.lines, { backgroundColor: withAlpha(colors.text, 0.04) }]}>
        {(task.lines ?? []).map((line, i) => (
          <GapLine
            key={i}
            line={line}
            width={width - 28}
            color={colors.text}
            sizeOf={(index) => {
              const tile = tilesIn(board, index)[0];
              return tile === undefined ? EMPTY_GAP : { w: faces[tile].w, h: faces[tile].h };
            }}
            render={(index) => {
              const tile = tilesIn(board, index)[0];
              return (
                <View
                  ref={registerTarget(index)}
                  collapsable={false}
                  accessible={tile === undefined}
                  accessibilityLabel={tile === undefined ? (en ? `Gap ${index + 1}, empty` : `Lücke ${index + 1}, leer`) : undefined}>
                  {tile === undefined ? <View style={[slotStyle(index), { width: EMPTY_GAP.w, height: EMPTY_GAP.h }]} /> : tileView(tile)}
                </View>
              );
            }}
          />
        ))}
      </View>
    );
  };

  const ready = isReady(board);
  return (
    <View ref={root} collapsable={false} style={styles.container}>
      <View style={styles.head}>
        <Icon name={{ ios: 'hand.draw', android: 'swipe' }} size={15} color={colors.accent} />
        <Text style={[appFont(12, 'bold'), styles.headText, { color: colors.accent }]}>{en ? 'YOUR TURN' : 'JETZT DU'}</Text>
      </View>
      <Text style={[appFont(14), { color: colors.textSecondary }]}>{instruction}</Text>
      <View onLayout={(e) => setWidth(Math.floor(e.nativeEvent.layout.width))}>{width > 0 && fields()}</View>
      {width > 0 && !solved && (
        <>
          <View style={inOrder ? styles.order : [styles.flow, styles.bank]}>{free.map(tileView)}</View>
          <Pressable
            onPress={verify}
            disabled={!ready}
            accessibilityRole="button"
            accessibilityState={{ disabled: !ready }}
            style={({ pressed }) => [styles.check, { backgroundColor: ready ? colors.accent : withAlpha(colors.text, 0.08), opacity: pressed ? 0.8 : 1 }]}>
            <Text style={[appFont(16, 'bold'), { color: ready ? '#FFFFFF' : colors.textSecondary }]}>{en ? 'Check' : 'Prüfen'}</Text>
          </Pressable>
        </>
      )}
      {lifted !== null && (
        <Floating x={x} y={y} face={inOrder ? { ...faces[lifted], w: Math.min(300, width) } : faces[lifted]}>
          {face(lifted, true)}
        </Floating>
      )}
    </View>
  );
}

/** Formelzeile mit Lücken `{{0}}`; die Lücken sind native Ansichten an den vorgesehenen Stellen. */
function GapLine({
  line,
  width,
  color,
  sizeOf,
  render,
}: {
  line: string;
  width: number;
  color: string;
  sizeOf: (index: number) => { w: number; h: number };
  render: (index: number) => ReactNode;
}) {
  const layout = layoutMath(line, width, {
    size: LINE_SIZE,
    slot: (index) => {
      const { w, h } = sizeOf(index);
      // Mitte der Lücke auf Höhe des Bruchstrichs (onAxis)
      return { w: w + 2 * GAP_MARGIN, h, baseline: h / 2 + LINE_SIZE * 0.28 };
    },
  });
  return (
    <View style={{ width, height: layout.height }}>
      <MathLabel layout={layout} color={color} />
      {layout.items.map((it) =>
        it.k === 'slot' ? (
          <View key={it.index} style={{ position: 'absolute', left: it.x + GAP_MARGIN, top: it.y }}>
            {render(it.index)}
          </View>
        ) : null,
      )}
    </View>
  );
}

function Floating({ x, y, face, children }: { x: SharedValue<number>; y: SharedValue<number>; face: Face; children: ReactNode }) {
  const { w, h } = face;
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() - w / 2 }, { translateY: y.get() - h / 2 }, { scale: 1.06 }] }));
  return (
    <Animated.View pointerEvents="none" style={[styles.floating, { width: w }, style]}>
      {children}
    </Animated.View>
  );
}

function Tile({
  children,
  register,
  enabled,
  onTap,
  onLift,
  onDrag,
  onDrop,
  label,
  value,
  actions,
  onAction,
}: {
  children: ReactNode;
  register: (view: ViewRef | null) => void;
  enabled: boolean;
  onTap: () => void;
  onLift: (startX: number, startY: number, dx: number, dy: number) => void;
  onDrag: (dx: number, dy: number) => void;
  onDrop: (dx: number, dy: number, canceled: boolean) => void;
  label: string;
  value?: string;
  /** Körbe als Aktionen für Vorleseprogramme */
  actions?: string[];
  onAction: (index: number) => void;
}) {
  const pan = usePanGesture({
    runOnJS: true,
    enabled,
    maxPointers: 1,
    // Kleiner als die Schwelle der Seite, damit die Kachel und nicht das Scrollen gewinnt
    minDistance: 5,
    shouldCancelWhenOutside: false,
    onActivate: (e) => onLift(e.x - e.translationX, e.y - e.translationY, e.translationX, e.translationY),
    onUpdate: (e) => onDrag(e.translationX, e.translationY),
    onDeactivate: (e) => onDrop(e.translationX, e.translationY, e.canceled),
  });
  const press = useTapGesture({ runOnJS: true, enabled, onActivate: onTap });
  return (
    <GestureDetector gesture={useExclusiveGestures(pan, press)}>
      <View
        ref={register}
        collapsable={false}
        accessible
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityValue={value ? { text: value } : undefined}
        accessibilityActions={[{ name: 'activate' }, ...(actions ?? []).map((name, i) => ({ name: `basket${i}`, label: name }))]}
        onAccessibilityAction={(e) => {
          const basket = /^basket(\d+)$/.exec(e.nativeEvent.actionName);
          if (basket) onAction(Number(basket[1]));
          else onTap();
        }}>
        {children}
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { gap: 14 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  headText: { letterSpacing: 1 },
  lines: { gap: 14, padding: 14, borderRadius: 14 },
  baskets: { gap: 10 },
  basket: { gap: 10, padding: 12, borderRadius: 14, borderWidth: 1, borderStyle: 'dashed' },
  basketTiles: { minHeight: 46, gap: 8 },
  flow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  bank: { gap: 10, justifyContent: 'center' },
  order: { gap: 8 },
  orderRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  orderNumber: { width: 20, textAlign: 'center' },
  orderSlot: { height: 48 },
  slot: { borderRadius: 12, borderWidth: 1.5, borderStyle: 'dashed' },
  face: { paddingHorizontal: 14, paddingVertical: 9, justifyContent: 'center', marginBottom: 3 },
  faceEdge: { ...StyleSheet.absoluteFill, borderRadius: 12 },
  stretch: { alignSelf: 'stretch' },
  ghost: { opacity: 0.25 },
  floating: { position: 'absolute', left: 0, top: 0, zIndex: 10, boxShadow: '0px 5px 14px rgba(0, 0, 0, 0.25)', borderRadius: 12 },
  check: { minHeight: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
