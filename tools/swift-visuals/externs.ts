/**
 * Zuordnung der Standardbibliothek und von SwiftUI zur Laufzeit in src/visuals/swift (`rt`).
 * Schlüssel ist der vereinfachte Name aus `swift-demangle --simplified --compact`.
 *
 * Rückgabe mit `MUT ` am Anfang: neuer Wert für das veränderte Objekt; mit `MUT2 `: [neuer Wert, Ergebnis].
 */
export interface ExternContext {
  isType: (type: string, name: string) => boolean;
}
type Make = (a: string[], type: string, argTypes: string[]) => string;

const list = (a: string[]) => {
  const b = [...a];
  while (b.length && (b[b.length - 1] === 'undefined' || b[b.length - 1] === undefined)) b.pop();
  return b.join(', ');
};
const fn = (name: string): Make => (a) => `rt.${name}(${list(a)})`;
const first: Make = (a) => a[0];
const isInt = (t = '') => /^\$sSi|^\$ss?u?U?Int|^\$ss5UInt|^\$ss6UInt/.test(t);

// ---------------------------------------------------------------------------
// Operatoren: „static Typ.op infix(_:_:)“

const NUMBER = /^static (?:Double|CGFloat|Float|Int|Int8|UInt8|UInt32|UInt64|FloatingPoint|FixedWidthInteger|SignedNumeric|BinaryInteger)\./;
function operator(key: string, a: string[], argTypes: string[]): string | undefined {
  const m = /([^\s.A-Za-z<>_)(]+|[.]{2}[.<]|<<|>>|<=|>=|<|>)(?:<[A-Z, ]+>)? (infix|prefix)/.exec(key);
  if (!m) return undefined;
  const [, op, kind] = m;
  const [x, y] = a;
  if (kind === 'prefix') {
    if (key.includes('Comparable....')) return `new rt.Range(-Infinity, ${x}, true)`;
    if (key.includes('Comparable...<')) return `new rt.Range(-Infinity, ${x}, false)`;
    if (op === '-' || op === '!' || op === '~') return `(${op}${x})`;
    if (op === '+') return x;
    return undefined;
  }
  if (key.includes('Comparable....')) return `new rt.Range(${x}, ${y}, true)`;
  if (key.includes('Comparable...<')) return `new rt.Range(${x}, ${y}, false)`;
  if (key.startsWith('?? ')) return `(${x} ?? ${y})`;
  if (key.startsWith('static Bool.&&')) return `(${x} && ${y})`;
  if (key.startsWith('static Bool.||')) return `(${x} || ${y})`;
  if (key.includes('RangeExpression.~=')) return `rt.seq.contains(${x}, ${y})`;
  if (op === '~=') return `rt.eq(${x}, ${y})`;
  if (NUMBER.test(key)) {
    if (/UInt32|UInt64|FixedWidthInteger/.test(key) && !isInt(argTypes[0]?.replace('$ss6UInt', '').replace('$ss5UInt', ''))) return undefined;
    if (op === '/' && key.startsWith('static Int.')) return `Math.trunc(${x} / ${y})`;
    if (op === '==') return `(${x} === ${y})`;
    if (op === '!=') return `(${x} !== ${y})`;
    if (['+', '-', '*', '/', '%', '<', '>', '<=', '>=', '&', '|', '^', '<<', '>>'].includes(op)) return `(${x} ${op} ${y})`;
    return undefined;
  }
  if (op === '==') return /^static (Bool|String|Character)\./.test(key) ? `(${x} === ${y})` : `rt.eq(${x}, ${y})`;
  if (op === '!=') return `!rt.eq(${x}, ${y})`;
  if (op === '<') return `rt.lt(${x}, ${y})`;
  if (op === '>') return `rt.lt(${y}, ${x})`;
  if (op === '+') {
    if (key.startsWith('static String.')) return `(${x} + ${y})`;
    if (/Array|RangeReplaceable/.test(key)) return `rt.seq.concat(${x}, ${y})`;
    if (key.startsWith('static Text.')) return `rt.v.joinText(${x}, ${y})`;
    if (key.includes('AttributedString')) return `rt.seq.concat(${x}, ${y})`;
  }
  return undefined;
}

// ---------------------------------------------------------------------------
// Funktionen

const F: Record<string, Make> = {
  // Zahlen
  'CGFloat.init(_:)': first,
  'CGFloat.init<A>(_:)': first,
  'Double.init(_:)': (a, _t, at) => (/UInt64/.test(at[0] ?? '') ? `Number(${a[0]})` : a[0]),
  'Double.init<A>(_:)': (a, _t, at) => (/UInt64/.test(at[0] ?? '') ? `Number(${a[0]})` : /^\$sSS|^\$ss9Substring/.test(at[0]) ? `rt.parseDouble(${a[0]})` : a[0]),
  'Float.init(_:)': (a) => `Math.fround(${a[0]})`,
  'Float.init<A>(_:)': (a) => `Math.fround(${a[0]})`,
  'Int.init(_:)': (a, _t, at) => (/^\$sS[df]|CGFloat/.test(at[0] ?? '') ? `Math.trunc(${a[0]})` : /^\$sSS|^\$ss9Substring/.test(at[0] ?? '') ? `rt.parseInteger(${a[0]})` : a[0]),
  'Int.init<A>(_:)': (a, _t, at) => (/^\$sS[df]|CGFloat/.test(at[0] ?? '') ? `Math.trunc(${a[0]})` : a[0]),
  'FixedWidthInteger.init<A>(_:radix:)': (a) => `parseInt(${a[0]}, ${a[1]})`,
  'FloatingPoint.rounded()': fn('round'),
  'FloatingPoint.rounded(_:)': fn('roundTo'),
  'FloatingPoint.squareRoot()': (a) => `Math.sqrt(${a[0]})`,
  'FloatingPoint.truncatingRemainder(dividingBy:)': (a) => `(${a[0]} % ${a[1]})`,
  'abs<A>(_:)': (a) => `Math.abs(${a[0]})`,
  'max<A>(_:_:)': (a) => `Math.max(${a.join(', ')})`,
  'min<A>(_:_:)': (a) => `Math.min(${a.join(', ')})`,
  'max<A>(_:_:_:_:)': (a) => `Math.max(${a.map((x) => (x.startsWith('[') ? `...${x}` : x)).join(', ')})`,
  'min<A>(_:_:_:_:)': (a) => `Math.min(${a.map((x) => (x.startsWith('[') ? `...${x}` : x)).join(', ')})`,
  'static Bool.random()': () => '(Math.random() < 0.5)',
  'static Int.random(in:)': (a) => `rt.seq.shuffled(${a[0]})[0]`,
  'c:@F@tgamma': fn('gamma'),
  'c:@F@lgamma': fn('gammaLn'),
  'stride<A>(from:through:by:)': (a) => `rt.seq.stride(${a.join(', ')}, true)`,
  'stride<A>(from:to:by:)': (a) => `rt.seq.stride(${a.join(', ')}, false)`,
  'zip<A, B>(_:_:)': fn('seq.zip'),

  // Text
  'String.init(_:)': (a, _t, at) => str(a[0], at[0]),
  'String.init<A>(_:)': (a, _t, at) => (/^\$sSa|Slice|Reversed|DropFirst/.test(at[0] ?? '') ? `rt.seq.joined(${a[0]})` : str(a[0], at[0])),
  'String.init(repeating:count:)': (a) => `${a[0]}.repeat(${a[1]})`,
  'String.init(format:_:)': (a) => `rt.format(${a[0]}, ...${a[1] ?? '[]'})`,
  'String.hasPrefix(_:)': (a) => `${a[0]}.startsWith(${a[1]})`,
  'String.hasSuffix(_:)': (a) => `${a[0]}.endsWith(${a[1]})`,
  'Substring.uppercased()': (a) => `${a[0]}.toUpperCase()`,
  'Substring.lowercased()': (a) => `${a[0]}.toLowerCase()`,
  'String.uppercased()': (a) => `${a[0]}.toUpperCase()`,
  'String.lowercased()': (a) => `${a[0]}.toLowerCase()`,
  'Character.init(_:)': first,
  'StringProtocol.replacingOccurrences<A, B>(of:with:options:range:)': (a) => `${a[0]}.replaceAll(${a[1]}, ${a[2]})`,
  'BidirectionalCollection<>.joined(separator:)': fn('seq.joined'),
  'Sequence<>.joined()': fn('seq.flat'),
  'LocalizedStringKey.init(_:)': first,
  'LocalizedStringKey.init(stringLiteral:)': first,
  'AttributedString.init(_:attributes:)': (a) => `[{ s: ${a[0]} }]`,

  // Folgen
  'Array.init()': () => '[]',
  'Array.init(repeating:count:)': fn('seq.repeat'),
  'Array.init<A>(_:)': (a) => `[...rt.iter(${a[0]})]`,
  'Array.subscript(_:)': fn('seq.at'),
  'MutableCollection.subscript<A>(_:)': fn('seq.at'),
  'Collection.subscript<A>(_:)': fn('seq.at'),
  'Array.append(_:)': (a) => `MUT rt.seq.append(${list(a)})`,
  'Array.append<A>(contentsOf:)': (a) => `MUT rt.seq.concat(${list(a)})`,
  'Array.remove(at:)': (a) => `MUT2 rt.seq.removeAt(${list(a)})`,
  'Array.reserveCapacity(_:)': (a) => `MUT ${a[0]}`,
  'Array.insert(_:at:)': (a) => `MUT [...${a[0]}.slice(0, ${a[2]}), ${a[1]}, ...${a[0]}.slice(${a[2]})]`,
  'RangeReplaceableCollection.removeFirst()': (a) => `MUT2 rt.seq.removeFirst(${a[0]})`,
  'RangeReplaceableCollection<>.removeLast()': (a) => `MUT2 rt.seq.removeLast(${a[0]})`,
  'RangeReplaceableCollection<>.popLast()': (a) => `MUT2 rt.seq.removeLast(${a[0]})`,
  'RangeReplaceableCollection<>.removeAll(where:)': (a) => `MUT rt.seq.removeAllWhere(${list(a)})`,
  'MutableCollection.swapAt(_:_:)': (a) => `MUT rt.seq.swapAt(${list(a)})`,
  'MutableCollection<>.reverse()': (a) => `MUT rt.seq.reversed(${a[0]})`,
  'MutableCollection<>.sort(by:)': (a) => `MUT rt.seq.sortedBy(${list(a)})`,
  'BidirectionalCollection.reversed()': fn('seq.reversed'),
  'BidirectionalCollection.suffix(_:)': fn('seq.suffix'),
  'BidirectionalCollection.last(where:)': fn('seq.lastWhere'),
  'BidirectionalCollection.lastIndex(where:)': fn('seq.lastIndexWhere'),
  'Collection.dropFirst(_:)': fn('seq.dropFirst'),
  'Sequence.dropFirst(_:)': fn('seq.dropFirst'),
  'Collection.dropLast(_:)': fn('seq.dropLast'),
  'Collection.prefix(_:)': fn('seq.prefix'),
  'Collection.prefix(while:)': fn('seq.prefixWhile'),
  'Sequence.prefix(while:)': fn('seq.prefixWhile'),
  'Collection.firstIndex(where:)': fn('seq.firstIndexWhere'),
  'Collection<>.firstIndex(of:)': fn('seq.firstIndex'),
  'Collection<>.split(separator:maxSplits:omittingEmptySubsequences:)': (a) => `rt.seq.split(${a[0]}, ${a[1]})`,
  'Collection.map<A, B>(_:)': fn('seq.map'),
  'Sequence.map<A, B>(_:)': fn('seq.map'),
  'Sequence.compactMap<A>(_:)': fn('seq.compactMap'),
  'Sequence.flatMap<A>(_:)': fn('seq.flatMap'),
  'Sequence.filter(_:)': fn('seq.filter'),
  '_ArrayProtocol.filter(_:)': fn('seq.filter'),
  'RangeReplaceableCollection.filter(_:)': (a, _t, at) => (at.length && /SS/.test(at[0] ?? '') ? `rt.seq.joined(rt.seq.filter(${list(a)}))` : `rt.seq.filter(${list(a)})`),
  'Set.filter(_:)': fn('seq.filterSet'),
  'Sequence.reduce<A>(_:_:)': fn('seq.reduce'),
  'Sequence.reduce<A>(into:_:)': fn('seq.reduceInto'),
  'Sequence.allSatisfy(_:)': fn('seq.every'),
  'Sequence.contains(where:)': fn('seq.some'),
  'Sequence<>.contains(_:)': fn('seq.contains'),
  'ClosedRange.contains(_:)': fn('seq.contains'),
  'Range.contains(_:)': fn('seq.contains'),
  'Set.contains(_:)': fn('seq.contains'),
  'Sequence.count<A>(where:)': fn('seq.countWhere'),
  'Sequence.first(where:)': fn('seq.firstWhere'),
  'Sequence.enumerated()': fn('seq.enumerated'),
  'Sequence.max(by:)': fn('seq.maxBy'),
  'Sequence.min(by:)': fn('seq.minBy'),
  'Sequence<>.max()': fn('seq.max'),
  'Sequence<>.min()': fn('seq.min'),
  'Sequence.sorted(by:)': fn('seq.sortedBy'),
  'Sequence<>.sorted()': fn('seq.sorted'),
  'Sequence.shuffled()': fn('seq.shuffled'),
  'Sequence.forEach(_:)': fn('seq.map'),
  'Optional.map<A, B>(_:)': fn('opt'),
  'Optional.flatMap<A, B>(_:)': fn('opt'),
  'Optional.some<A>(_:)': first,

  // Mengen und Wörterbücher
  'Set.init<A>(_:)': fn('set'),
  'Set.init()': () => 'rt.set([])',
  'Set.insert(_:)': (a) => `MUT2 rt.sets.insert(${list(a)})`,
  'Set.remove(_:)': (a) => `MUT2 rt.sets.remove(${list(a)})`,
  'Set.formUnion<A>(_:)': (a) => `MUT rt.sets.union(${list(a)})`,
  'Set.subtract<A>(_:)': (a) => `MUT rt.sets.subtracting(${list(a)})`,
  'Set.union<A>(_:)': fn('sets.union'),
  'Set.intersection(_:)': fn('sets.intersection'),
  'Set.subtracting(_:)': fn('sets.subtracting'),
  'Set.subtracting<A>(_:)': fn('sets.subtracting'),
  'Set.isSubset(of:)': fn('sets.isSubset'),
  'Set.isSubset<A>(of:)': fn('sets.isSubset'),
  'Set.isSuperset<A>(of:)': (a) => `rt.sets.isSubset(rt.set(${a[1]}), ${a[0]})`,
  'Dictionary.subscript(_:)': fn('dictGet'),
  'SetAlgebra<>.init(arrayLiteral:)': (a) => `[${a.join(', ')}]`,

  // Geometrie
  'CGPoint.init(x:y:)': fn('point'),
  'CGSize.init(width:height:)': fn('size'),
  'CGVector.init(dx:dy:)': (a) => `({ dx: ${a[0]}, dy: ${a[1]} })`,
  'CGRect.init(x:y:width:height:)': fn('rect'),
  'CGRect.init(origin:size:)': (a) => `((o, s) => rt.rect(o.x, o.y, s.width, s.height))(${a[0]}, ${a[1]})`,
  'CGRect.insetBy(dx:dy:)': fn('rects.inset'),
  'CGRect.union(_:)': fn('rects.union'),
  'CGRect.contains(_:)': fn('rects.contains'),
  'static Angle.degrees(_:)': (a) => `(${a[0]} * Math.PI / 180)`,
  'static Angle.radians(_:)': first,
  'CGAffineTransform.init(a:b:c:d:tx:ty:)': (a) => `[${a.join(', ')}]`,

  // Pfade
  'Path.init()': () => 'rt.paths.empty()',
  'Path.init(_:)': (a, _t, at) => (/CGRect/.test(at[0] ?? '') ? `rt.paths.rect(rt.paths.empty(), ${a[0]})` : `rt.paths.build(${a[0]})`),
  'Path.init(ellipseIn:)': (a) => `rt.paths.ellipse(rt.paths.empty(), ${a[0]})`,
  'Path.init(roundedRect:cornerRadius:style:)': (a) => `rt.paths.rounded(rt.paths.empty(), ${a[0]}, ${a[1]})`,
  'Path.move(to:)': (a) => `MUT rt.paths.move(${list(a)})`,
  'Path.addLine(to:)': (a) => `MUT rt.paths.line(${list(a)})`,
  'Path.addLines(_:)': (a) => `MUT rt.paths.lines(${list(a)})`,
  'Path.addQuadCurve(to:control:)': (a) => `MUT rt.paths.quad(${list(a)})`,
  'Path.addCurve(to:control1:control2:)': (a) => `MUT rt.paths.curve(${list(a)})`,
  'Path.addArc(center:radius:startAngle:endAngle:clockwise:transform:)': (a) => `MUT rt.paths.arc(${a.slice(0, 6).join(', ')})`,
  'Path.addEllipse(in:transform:)': (a) => `MUT rt.paths.ellipse(${a[0]}, ${a[1]})`,
  'Path.addRect(_:transform:)': (a) => `MUT rt.paths.rect(${a[0]}, ${a[1]})`,
  'Path.addRoundedRect(in:cornerSize:style:transform:)': (a) => `MUT rt.paths.rounded(${a[0]}, ${a[1]}, (${a[2]}).width)`,
  'Path.addPath(_:transform:)': (a) => `MUT rt.paths.append(${a[0]}, ${a[1]})`,
  'Path.closeSubpath()': (a) => `MUT rt.paths.close(${a[0]})`,
  'Path.applying(_:)': fn('paths.transform'),
  'RoundedRectangle.path(in:)': fn('v.shapePath'),
  'StrokeStyle.init(lineWidth:lineCap:lineJoin:miterLimit:dash:dashPhase:)': fn('strokeStyle'),
  'FillStyle.init(eoFill:antialiased:)': (a) => `({ evenOdd: ${a[0] === 'undefined' ? 'false' : a[0]} })`,

  // Zeichenfläche
  'GraphicsContext.fill(_:with:style:)': fn('ctx.fill'),
  'GraphicsContext.stroke(_:with:lineWidth:)': fn('ctx.stroke'),
  'GraphicsContext.stroke(_:with:style:)': fn('ctx.stroke'),
  'GraphicsContext.draw(_:at:anchor:)': fn('ctx.text'),
  'GraphicsContext.draw(_:in:)': fn('ctx.textIn'),
  'GraphicsContext.resolve(_:)': (a) => a[1],
  'GraphicsContext.ResolvedText.measure(in:)': fn('measure'),
  'GraphicsContext.clip(to:style:options:)': (a) => `MUT rt.ctx.clip(${list(a)})`,
  'GraphicsContext.translateBy(x:y:)': (a) => `MUT rt.ctx.translate(${list(a)})`,
  'GraphicsContext.rotate(by:)': (a) => `MUT rt.ctx.rotate(${list(a)})`,
  'GraphicsContext.scaleBy(x:y:)': (a) => `MUT rt.ctx.scale(${list(a)})`,
  'GraphicsContext.drawLayer(content:)': fn('ctx.layer'),
  'static GraphicsContext.Shading.color(_:)': first,

  // Farben und Schrift
  'Color.opacity(_:)': fn('alpha'),
  'Color.init(_:red:green:blue:opacity:)': (a) => `rt.rgb(${list(a.slice(1))})`,
  'static Font.app(_:weight:relativeTo:)': (a) => `rt.appFont(${list(a.slice(0, 2))})`,
  'static Font.appDisplay(_:relativeTo:)': (a) => `rt.appFont(${a[0]}, "display")`,
  'static Font.system(size:weight:design:)': fn('systemFont'),
  'Font.weight(_:)': (a) => `({ ...${a[0]}, weight: ${a[1]} })`,

  // ViewBuilder
  'static ViewBuilder.buildExpression<A>(_:)': first,
  'static ViewBuilder.buildBlock()': () => 'rt.v.empty()',
  'static ViewBuilder.buildBlock<A>(_:)': first,
  'static ViewBuilder.buildBlock<each A>(_:)': (a) => `rt.v.block(${a.length === 1 && a[0].startsWith('[') ? a[0].slice(1, -1) : a.join(', ')})`,
  'static ViewBuilder.buildIf<A>(_:)': fn('v.maybe'),
  'static ViewBuilder.buildEither<A, B>(first:)': (a) => `rt.v.either(0, ${a[0]})`,
  'static ViewBuilder.buildEither<A, B>(second:)': (a) => `rt.v.either(1, ${a[0]})`,
  'AnyView.init<A>(_:)': first,

  // Behälter
  'HStack.init(alignment:spacing:content:)': fn('v.hstack'),
  'VStack.init(alignment:spacing:content:)': fn('v.vstack'),
  'ZStack.init(alignment:content:)': fn('v.zstack'),
  'Grid.init(alignment:horizontalSpacing:verticalSpacing:content:)': fn('v.grid'),
  'GridRow.init(alignment:content:)': fn('v.gridRow'),
  'GridItem.init(_:spacing:alignment:)': fn('v.gridItem'),
  'GridItem.Size.flexible(_:)': () => 'null',
  'static GridItem.Size.flexible(minimum:maximum:)': () => 'null',
  'LazyVGrid.init(columns:alignment:spacing:pinnedViews:content:)': fn('v.lazyGrid'),
  'Group<A>.init(content:)': fn('v.group'),
  'ViewThatFits.init(in:content:)': fn('v.fits'),
  'GeometryReader.init(content:)': fn('v.geometry'),
  'ForEach<>.init(_:content:)': (a) => `rt.v.each(${a[0]}, undefined, ${a[1]})`,
  'ForEach<>.init(_:id:content:)': fn('v.each'),
  'Layout.callAsFunction<A>(_:)': fn('v.layout'),

  // Inhalte
  'Text.init(_:)': (a, _t, at) => (/AttributedString/.test(at[0] ?? '') ? `rt.v.attributed(${a[0]})` : `rt.v.text(${a[0]})`),
  'Text.init<A>(_:)': fn('v.text'),
  'Text.init(verbatim:)': fn('v.text'),
  'Text.init(_:tableName:bundle:comment:)': (a) => `rt.v.label(${a[0]})`,
  'Label<>.init<A>(_:systemImage:)': fn('v.iconLabel'),
  'Label<>.init(_:systemImage:)': fn('v.iconLabel'),
  'Image.init(systemName:)': fn('v.icon'),
  'Spacer.init(minLength:)': fn('v.spacer'),
  'Divider.init()': fn('v.divider'),
  'EmptyView.init()': fn('v.empty'),
  'Canvas<>.init(opaque:colorMode:rendersAsynchronously:renderer:)': fn('v.canvas'),
  'Button.init(action:label:)': fn('v.button'),
  'Button<>.init<A>(_:action:)': fn('v.textButton'),
  'Button<>.init(_:action:)': fn('v.textButton'),
  'Slider<>.init<A>(value:in:step:onEditingChanged:)': fn('v.slider'),

  // Formen
  'RoundedRectangle.init(cornerRadius:style:)': (a) => `rt.v.rounded(${a[0]})`,
  'Capsule.init(style:)': () => 'rt.v.capsule()',
  'Circle.init()': fn('v.circle'),
  'Ellipse.init()': fn('v.ellipse'),
  'Rectangle.init()': fn('v.rectangle'),
  'Shape.fill<A>(_:style:)': (a) => `rt.v.fill(${a[0]}, ${a[1]})`,
  'Shape.stroke<A>(_:lineWidth:antialiased:)': (a) => `rt.v.stroke(${list(a.slice(0, 3))})`,
  'Shape.stroke<A>(_:style:antialiased:)': (a) => `rt.v.stroke(${list(a.slice(0, 3))})`,
  'InsettableShape.strokeBorder<A>(_:lineWidth:antialiased:)': (a) => `rt.v.strokeBorder(${list(a.slice(0, 3))})`,

  // Modifikatoren
  'Text.font(_:)': fn('v.font'),
  'View.font(_:)': fn('v.font'),
  'Text.fontWeight(_:)': fn('v.fontWeight'),
  'Text.foregroundColor(_:)': fn('v.color'),
  'Text.foregroundStyle<A>(_:)': fn('v.color'),
  'View.foregroundColor(_:)': fn('v.color'),
  'View.foregroundStyle<A>(_:)': fn('v.color'),
  'Text.italic()': fn('v.italic'),
  'Text.monospacedDigit()': fn('v.tabular'),
  'View.monospacedDigit()': fn('v.tabular'),
  'Text.strikethrough(_:color:)': (a) => `rt.v.strike(${list(a.slice(0, 2))})`,
  'View.strikethrough(_:pattern:color:)': (a) => `rt.v.strike(${list(a.slice(0, 2))})`,
  'View.lineLimit(_:)': fn('v.lineLimit'),
  'View.lineSpacing(_:)': fn('v.lineSpacing'),
  'View.minimumScaleFactor(_:)': fn('v.minScale'),
  'View.multilineTextAlignment(_:)': fn('v.textAlign'),
  'View.tint<A>(_:)': fn('v.tint'),
  'View.disabled(_:)': fn('v.disabled'),
  'View.frame(width:height:alignment:)': fn('v.frame'),
  'View.frame(minWidth:idealWidth:maxWidth:minHeight:idealHeight:maxHeight:alignment:)': fn('v.flex'),
  'View.padding(_:)': (a, _t, at) => (/EdgeInsets/.test(at[0] ?? '') ? 'null' : `rt.v.padAll(${a.join(', ')})`),
  'View.padding(_:_:)': fn('v.pad'),
  'View.offset(x:y:)': fn('v.offset'),
  'View.offset(_:)': fn('v.offsetSize'),
  'View.position(_:)': fn('v.position'),
  'View.position(x:y:)': (a) => `rt.v.position(${a[0]}, { x: ${a[1]}, y: ${a[2]} })`,
  'View.fixedSize()': fn('v.fixed'),
  'View.fixedSize(horizontal:vertical:)': fn('v.fixed'),
  'View.aspectRatio(_:contentMode:)': fn('v.aspect'),
  'View.background<A>(_:alignment:)': fn('v.background'),
  'View.background<A>(_:ignoresSafeAreaEdges:)': (a) => `rt.v.background(${a[0]}, ${a[1]})`,
  'View.background<A>(alignment:content:)': fn('v.backgroundOf'),
  'View.overlay<A>(_:alignment:)': fn('v.overlay'),
  'View.overlay<A>(alignment:content:)': fn('v.overlayOf'),
  'View.opacity(_:)': fn('v.opacity'),
  'View.clipShape<A>(_:style:)': (a) => `rt.v.clip(${a[0]}, ${a[1]})`,
  'View.cornerRadius(_:antialiased:)': (a) => `rt.v.corner(${a[0]}, ${a[1]})`,
  'View.rotationEffect(_:anchor:)': fn('v.rotate'),
  'View.scaleEffect(_:anchor:)': fn('v.scale'),
  'View.scaleEffect(x:y:anchor:)': fn('v.scaleXY'),
  'View.allowsHitTesting(_:)': fn('v.hit'),
  'View.onTapGesture(count:perform:)': fn('v.tap'),
  'View.onTapGesture<A>(count:coordinateSpace:perform:)': fn('v.tapAt'),
  'View.gesture<A>(_:including:)': (a) => `rt.v.gesture(${a[0]}, ${a[1]})`,
  'DragGesture.init<A>(minimumDistance:coordinateSpace:)': (a) => `rt.v.drag(${list(a.slice(0, 1))})`,
  'Gesture<>.onChanged(_:)': fn('v.dragChanged'),
  'Gesture.onEnded(_:)': fn('v.dragEnded'),
  'View.onChange<A>(of:initial:_:)': fn('v.change'),
  'View.sensoryFeedback<A>(_:trigger:)': fn('v.haptic'),
  'View.sensoryFeedback<A>(_:trigger:condition:)': fn('v.hapticWhen'),
  'View.task<A>(id:priority:_:)': (a) => `rt.v.task(${a[0]}, ${a[1]}, ${a[3]})`,
  'View.id<A>(_:)': fn('v.id'),
  'static SensoryFeedback.impact(weight:intensity:)': (a) => (a[0] === '"medium"' ? '"medium"' : '"light"'),
  'static Task<>.sleep(nanoseconds:)': fn('sleep'),

  // Bedienungshilfen
  'View.accessibilityElement(children:)': fn('v.a11yChildren'),
  'ModifiedContent<>.accessibilityHint<A>(_:)': fn('v.a11yHint'),
  'ModifiedContent<>.accessibilityAdjustableAction(_:)': fn('v.a11yAdjust'),
  'ModifiedContent<>.accessibilityAction(_:_:)': fn('v.a11yAction'),
  'View.accessibilityActions<A>(_:)': (a) => a[0],
  'ModifiedContent<>.accessibilityRemoveTraits(_:)': (a) => a[0],

  // Ganze Zahlen über 2^53
  'static FixedWidthInteger.<< infix<A>(_:_:)': (a, _t, at) => (/UInt64/.test(at[0] ?? '') ? `(BigInt(${a[0]}) << BigInt(${a[1]}))` : `(${a[0]} << ${a[1]})`),
  'static UInt64.- infix(_:_:)': (a) => `(${a[0]} - BigInt(${a[1]}))`,
  'UnsignedInteger<>.init<A>(_:)': first,
  'UInt64.init(_:)': first,
  'Locale.init(identifier:)': () => 'null',
  'c:objc(cs)NSObject(im)init': () => '({})',
  'c:objc(cs)NSNumber(im)initWithUnsignedLongLong:': first,
  'c:objc(cs)NSNumberFormatter(im)stringFromNumber:': (a) => `rt.grouped(${a[1]})`,
  'Unicode.Scalar.init(_:)': (a) => `String.fromCodePoint(${a[0]})`,

  // Bindungen
  'State.init(wrappedValue:)': first,
  'State.init(initialValue:)': first,
  'Environment.init(_:)': () => 'null',
  'Bool.toggle()': (a) => `MUT !${a[0]}`,
  'Binding.init(get:set:)': (a) => `({ get: ${a[0]}, set: ${a[1]} })`,
  'Binding.animation(_:)': first,

  'withAnimation<A>(_:_:)': fn('animate'),
  'withTransaction<A>(_:_:)': fn('plainly'),
  '_hashValue<A>(for:)': () => '0',
};
const MATH = 'cos sin tan acos asin atan atan2 sinh cosh tanh asinh exp log log10 log2 log1p expm1 pow sqrt cbrt hypot floor ceil'.split(' ');
for (const name of MATH) {
  F[`c:@F@${name}`] = (a) => `Math.${name}(${a.join(', ')})`;
  for (const sig of ['(_:)', '(_:_:)', '<A>(_:)']) F[`${name}${sig}`] = F[`c:@F@${name}`];
}
for (const name of ['Label', 'Value', 'Hidden', 'AddTraits'])
  for (const owner of ['View', 'ModifiedContent<>'])
    for (const generic of ['', '<A>'])
      F[`${owner}.accessibility${name}${generic}(_:)`] = fn(`v.a11y${name === 'AddTraits' ? 'Traits' : name}`);
// Ohne Entsprechung oder schon durch die Laufzeit erledigt
for (const key of [
  'View.contentShape<A>(_:eoFill:)',
  'View.contentTransition(_:)',
  'View.buttonStyle<A>(_:)',
  'View.animation<A>(_:value:)',
  'View.transition<A>(_:)',
  'View.shadow(color:radius:x:y:)',
])
  F[key] = first;

const str = (code: string, type = '') => (/^\$sSd|CGFloat|^\$sSf/.test(type) ? `rt.dbl(${code})` : /^\$sSS|^\$sSJ|Substring|^\$sSs/.test(type) ? code : isInt(type) ? `rt.int(${code})` : `rt.str(${code})`);

export function externCall(key: string, args: string[], _ctx: ExternContext, type = '', argTypes: string[] = []): string | undefined {
  const make = F[key];
  if (make) return make(args, type, argTypes);
  if (/ (infix|prefix)/.test(key)) return operator(key, args, argTypes);
  if (/^static Animation\./.test(key) || key === 'Animation.delay(_:)' || /^static ContentTransition/.test(key)) return 'null';
  return undefined;
}

// ---------------------------------------------------------------------------
// Eigenschaften und feste Werte

const V: Record<string, (base: string, type: string) => string> = {
  'Array.count': count,
  'Collection.count': count,
  'String.count': count,
  'Set.count': count,
  'Dictionary.count': count,
  'Collection.isEmpty': (b) => `rt.seq.isEmpty(${b})`,
  'Set.isEmpty': (b) => `rt.seq.isEmpty(${b})`,
  'String.isEmpty': (b) => `(${b} === "")`,
  'Collection.first': (b) => `rt.seq.first(${b})`,
  'BidirectionalCollection.last': (b) => `rt.seq.last(${b})`,
  'RandomAccessCollection<>.indices': (b) => `rt.seq.indices(${b})`,
  'ClosedRange.lowerBound': (b) => `${b}.lowerBound`,
  'ClosedRange.upperBound': (b) => `${b}.upperBound`,
  'Double.isFinite': (b) => `Number.isFinite(${b})`,
  'CGFloat.isFinite': (b) => `Number.isFinite(${b})`,
  'Character.wholeNumberValue': (b) => `rt.parseInteger(${b})`,
  'static UnsignedInteger<>.max': () => '(BigInt("18446744073709551615"))',
  'c:@E@NSNumberFormatterStyle@NSNumberFormatterDecimalStyle': () => 'null',
  'Character.isLetter': (b) => `/\\p{L}/u.test(${b})`,
  'Int.nonzeroBitCount': (b) => `[...(${b}).toString(2)].filter((c) => c === "1").length`,
  'CGRect.minX': (b) => `${b}.x`,
  'CGRect.minY': (b) => `${b}.y`,
  'CGRect.width': (b) => `${b}.width`,
  'CGRect.height': (b) => `${b}.height`,
  'CGRect.maxX': (b) => `((r) => r.x + r.width)(${b})`,
  'CGRect.maxY': (b) => `((r) => r.y + r.height)(${b})`,
  'CGRect.midX': (b) => `((r) => r.x + r.width / 2)(${b})`,
  'CGRect.midY': (b) => `((r) => r.y + r.height / 2)(${b})`,
  'c:@S@CGRect@FI@size': (b) => b,
  'GeometryProxy.size': (b) => `${b}.size`,
  'DragGesture.Value.location': (b) => `${b}.location`,
  'DragGesture.Value.startLocation': (b) => `${b}.startLocation`,
  'DragGesture.Value.translation': (b) => `${b}.translation`,
  'Binding.wrappedValue': (b) => `${b}.get()`,
  'Binding.projectedValue': (b) => b,
  'EnvironmentValues.lessonInteraction': (b) => `${b}.lessonInteraction`,
  'UnitPoint.x': (b) => `${b}.x`,
  'UnitPoint.y': (b) => `${b}.y`,
  'static GraphicsContext.ClipOptions.inverse': () => '"inverse"',
  'c:@E@CGLineCap@kCGLineCapRound': () => '"round"',
  'c:@E@CGLineCap@kCGLineCapButt': () => '"butt"',
  'c:@E@CGLineJoin@kCGLineJoinRound': () => '"round"',
  'c:@macro@M_E': () => 'Math.E',
  'static SensoryFeedback.impact': () => '"light"',
  'static Double.greatestFiniteMagnitude': () => 'Number.MAX_VALUE',
  'static CGPoint.zero': () => 'rt.point()',
  'static CGSize.zero': () => 'rt.size()',
  'static PrimitiveButtonStyle<>.plain': () => 'null',
  'static Transition<>.opacity': () => 'null',
  'static AccessibilityTraits.isButton': () => '"button"',
  'static AccessibilityTraits.isImage': () => '"image"',
  'static AccessibilityTraits.isSelected': () => '"selected"',
  'static AccessibilityTraits.isHeader': () => '"header"',
  'static VerticalAlignment.firstTextBaseline': () => '"first"',
  'static Axis.Set.horizontal': () => 'null',
};
function count(b: string) {
  return `rt.seq.count(${b})`;
}

export function externValue(key: string, base: string, type = ''): string | undefined {
  void type;
  const make = V[key];
  if (make) return make(base, type);
  let m = /^c:@S@CG\w+@FI@(\w+)$/.exec(key);
  if (m) return `${base}.${m[1]}`;
  m = /^static (\w+)(?:<.*?>)?(?:\.(\w+))?\.(\w+)$/.exec(key);
  if (m) {
    const [, owner, inner, name] = m;
    if (owner === 'Double' || owner === 'CGFloat' || owner === 'Float') return { pi: 'Math.PI', infinity: 'Infinity', nan: 'NaN' }[name];
    if (owner === 'Color' || owner === 'ShapeStyle') return `rt.color.${name}`;
    if (owner === 'UnitPoint') return `rt.unit.${name}`;
    if (owner === 'Font' && inner === 'Weight') return JSON.stringify({ heavy: 'bold', black: 'bold', light: 'regular' }[name] ?? name);
    if (owner === 'Font') return { footnote: 'rt.appFont(13)', title3: 'rt.appFont(20)', caption: 'rt.appFont(12)', body: 'rt.appFont(17)', headline: 'rt.appFont(17, "semibold")' }[name];
    if (owner === 'Edge') return JSON.stringify(name);
    if (owner === 'HorizontalAlignment') return { leading: '0', center: '0.5', trailing: '1' }[name];
    if (owner === 'VerticalAlignment') return { top: '0', center: '0.5', bottom: '1' }[name];
    if (owner === 'Alignment') return `rt.al.${name}`;
    if (owner === 'AccessibilityChildBehavior' || owner === 'SensoryFeedback') return JSON.stringify(name);
    if (owner === 'Animation' || owner === 'ContentTransition') return 'null';
  }
  // Aufzählungen ohne Werte: „Font.Design.monospaced(_:)“
  m = /^(Font\.Design|FloatingPointRoundingRule|RoundedCornerStyle|ContentMode|TextAlignment|Image\.Interpolation)\.(\w+)\(_:\)$/.exec(key);
  if (m) return m[1] === 'TextAlignment' ? { leading: '0', center: '0.5', trailing: '1' }[m[2]] : JSON.stringify(m[2]);
  if (key === '_OptionalNilComparisonType.init(nilLiteral:)') return 'null';
  return undefined;
}
