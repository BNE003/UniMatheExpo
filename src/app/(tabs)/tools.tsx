/**
 * Matrixrechner (MatrixCalculatorView.swift): Gauß/Gauß-Jordan mit Schritten, Multiplikation, Determinante.
 * Kopf mit Rasterpapier, eine Karte für Werkzeug, Größe und Verfahren, gelbe Rechenknöpfe.
 * Auf Android unbegrenzt nutzbar (iOS: eine freie Operation, danach Paywall).
 */
import { useState } from 'react';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View, useWindowDimensions } from 'react-native';

import { useTabBarInset } from '@/components/FloatingTabBar';
import {
  HomeActionButton,
  HomeCard,
  HomeColumn,
  HomeHeader,
  HomePageBackground,
  HomeSegmented,
  StatusBarFade,
} from '@/components/home';
import { Icon } from '@/components/ui';
import { icons } from '@/content/icons';
import {
  determinant,
  emptyInput,
  emptyRhs,
  equationLines,
  formatNumber,
  gaussSteps,
  highlightRows,
  inputProblem,
  multiply,
  parseMatrix,
  parseNumber,
  solutionHtml,
  solveLinearSystem,
  zeroMatrix,
  type Algorithm,
  type GaussStep,
  type Matrix,
  type RowOperation,
} from '@/domain/matrix';
import { AugmentedInput, AugmentedResult, MatrixInput, MatrixResult } from '@/features/calculator/MatrixGrids';
import { recordLearningActivity } from '@/features/memeReview';
import type { Lang } from '@/content/types';
import { useLang, useT } from '@/i18n';
import { MathView } from '@/math/MathView';
import { summaryHtml } from '@/math/templates';
import { useHomeColors } from '@/theme/homeStyle';
import { useTheme } from '@/theme/ThemeProvider';
import { appFont, displayFont, withAlpha } from '@/theme/tokens';

type Tool = 'gauss' | 'multiply' | 'determinant';
type Size = '2' | '3' | '4';

interface GaussOutput {
  steps: GaussStep[];
  result: Matrix;
  solution: string;
}

export default function ToolsScreen() {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const tabBarInset = useTabBarInset();
  const { width } = useWindowDimensions();

  const [tool, setTool] = useState<Tool>('gauss');
  const [size, setSize] = useState<Size>('3');
  const [algorithm, setAlgorithm] = useState<Algorithm>('gauss');
  const n = Number(size);

  const [matrix, setMatrix] = useState(() => emptyInput(3));
  const [rhs, setRhs] = useState(() => emptyRhs(3));
  const [left, setLeft] = useState(() => emptyInput(3));
  const [right, setRight] = useState(() => emptyInput(3));
  const [product, setProduct] = useState<Matrix>(() => zeroMatrix(3, 3));
  const [det, setDet] = useState<number | null>(null);
  const [gauss, setGauss] = useState<GaussOutput | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  // Fehlermeldungen der letzten Berechnung (ungültige Eingaben); null = keine
  const [errors, setErrors] = useState<string[] | null>(null);

  const resetOutputs = () => {
    setGauss(null);
    setStepIndex(0);
    setShowAll(false);
    setDet(null);
    setErrors(null);
  };

  /** Meldungen für alle ungültigen Felder; leer, wenn alles Zahlen sind. */
  const check = (fields: { label: string; value: string }[]) =>
    fields.flatMap(({ label, value }) => {
      const problem = inputProblem(value);
      if (!problem) return [];
      const shown = value.trim();
      return [t(problem === 'invalid' ? 'calc.errorInvalid' : 'calc.errorDivZero', { cell: label, value: shown })];
    });
  const cells = (input: string[][], prefix = '') =>
    input.flatMap((row, r) => row.map((value, c) => ({ label: prefix + t('calc.cell', { r: r + 1, c: c + 1 }), value })));
  /** true, wenn gerechnet werden darf; sonst stehen die Meldungen in `errors`. */
  const validate = (fields: { label: string; value: string }[]) => {
    const found = check(fields);
    setErrors(found.length ? found : null);
    if (found.length > 0) return false;
    recordLearningActivity(); // Alle drei Werkzeuge rechnen direkt danach.
    return true;
  };

  // updateMatrixSize: alle Eingaben und Ergebnisse zurücksetzen
  const changeSize = (value: Size) => {
    const k = Number(value);
    setSize(value);
    setMatrix(emptyInput(k));
    setRhs(emptyRhs(k));
    setLeft(emptyInput(k));
    setRight(emptyInput(k));
    setProduct(zeroMatrix(k, k));
    resetOutputs();
  };

  const calculateGauss = () => {
    const rhsFields = rhs.map((value, r) => ({ label: t('calc.cellRhs', { r: r + 1 }), value }));
    if (!validate([...cells(matrix), ...rhsFields])) {
      setGauss(null);
      return;
    }
    const A = parseMatrix(matrix);
    const b = rhs.map(parseNumber);
    const output = gaussSteps(A, b, algorithm, lang);
    const solution = solveLinearSystem(A, b, lang);
    setGauss({ ...output, solution: solutionHtml(equationLines(output.result, lang), solution, lang) });
    setStepIndex(0);
    setShowAll(false);
  };

  const sizeOptions = (['2', '3', '4'] as const).map((s) => ({ value: s, label: `${s} × ${s}` }));

  const changeTool = (value: Tool) => {
    setTool(value);
    resetOutputs();
  };
  const changeAlgorithm = (value: Algorithm) => {
    setAlgorithm(value);
    setGauss(null);
    setStepIndex(0);
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <HomePageBackground />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: tabBarInset + 20 }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag">
        <HomeHeader>
          <Text style={[displayFont(width >= 700 ? 52 : 42), { color: c.ink }]} accessibilityRole="header">
            {t('calc.title')}
          </Text>
        </HomeHeader>

        <HomeColumn style={styles.body}>
          <MatrixCard>
            <Text style={[appFont(19, 'bold'), { color: c.ink }]}>{t('calc.tool')}</Text>
            <HomeSegmented<Tool>
              label={t('calc.tool')}
              value={tool}
              onChange={changeTool}
              options={[
                { value: 'gauss', label: t('calc.tool.gauss') },
                { value: 'multiply', label: t('calc.tool.multiply') },
                { value: 'determinant', label: t('calc.tool.determinant') },
              ]}
            />
            <View style={[styles.divider, { backgroundColor: c.border }]} />
            <Text style={[appFont(15, 'semibold'), { color: c.ink }]}>{t('calc.size')}</Text>
            <HomeSegmented<Size> label={t('calc.size')} value={size} onChange={changeSize} options={sizeOptions} />
            {tool === 'gauss' && (
              <>
                <Text style={[appFont(15, 'semibold'), { color: c.ink }]}>{t('calc.algorithm')}</Text>
                <HomeSegmented<Algorithm>
                  label={t('calc.algorithm')}
                  value={algorithm}
                  onChange={changeAlgorithm}
                  options={[
                    { value: 'gauss', label: 'Gauss' },
                    { value: 'gaussJordan', label: 'Gauss-Jordan' },
                  ]}
                />
              </>
            )}
            <Text style={[appFont(12.5), { color: c.secondary }]}>{t('calc.fractionHint')}</Text>
          </MatrixCard>

          {tool === 'gauss' && (
            <>
              <MatrixCard>
                <CardTitle>{t('calc.matrix')}</CardTitle>
                <AugmentedInput matrix={matrix} rhs={rhs} onChangeMatrix={setMatrix} onChangeRhs={setRhs} />
              </MatrixCard>
              <HomeActionButton title={t('calc.calculate')} onPress={calculateGauss} showsArrow={false} fill />
              {errors && <InputErrors messages={errors} />}

              {gauss && (
                <>
                  <MatrixCard>
                    <View style={styles.between}>
                      <CardTitle>{t('calc.steps')}</CardTitle>
                      <Text style={[appFont(12), { color: c.secondary }]}>
                        {t('calc.stepOf', { n: stepIndex + 1, total: gauss.steps.length })}
                      </Text>
                    </View>
                    <View style={styles.between}>
                      <Text style={[appFont(15), { color: c.ink }]}>{t('calc.showAll')}</Text>
                      <Switch value={showAll} onValueChange={setShowAll} trackColor={{ true: c.accent }} />
                    </View>
                    {!showAll && (
                      <View style={styles.between}>
                        <StepNavButton
                          label={t('calc.back')}
                          disabled={stepIndex === 0}
                          onPress={() => setStepIndex((i) => Math.max(0, i - 1))}
                          leading
                        />
                        <StepNavButton
                          label={t('calc.next')}
                          disabled={stepIndex >= gauss.steps.length - 1}
                          onPress={() => setStepIndex((i) => Math.min(gauss.steps.length - 1, i + 1))}
                        />
                      </View>
                    )}
                  </MatrixCard>

                  {(showAll ? gauss.steps.map((_, i) => i) : [stepIndex]).map((index) => (
                    <StepCard key={index} step={gauss.steps[index]} previous={gauss.steps[index - 1]} index={index} />
                  ))}

                  <MatrixCard>
                    <CardTitle>{t('calc.finalMatrix')}</CardTitle>
                    <AugmentedResult matrix={gauss.result} lang={lang} />
                  </MatrixCard>

                  <MatrixCard>
                    <MathView html={summaryHtml(gauss.solution)} estimatedHeight={260} />
                  </MatrixCard>
                </>
              )}
            </>
          )}

          {tool === 'multiply' && (
            <>
              <MatrixCard>
                <CardTitle>{t('calc.multiplication')}</CardTitle>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled">
                  <View style={styles.product}>
                    <MatrixInput matrix={left} onChange={setLeft} name="A" />
                    <Text style={[appFont(24, 'bold'), { color: c.accentText }]}>×</Text>
                    <MatrixInput matrix={right} onChange={setRight} name="B" />
                  </View>
                </ScrollView>
              </MatrixCard>
              <HomeActionButton
                title={t('calc.calculate')}
                showsArrow={false}
                fill
                onPress={() => {
                  if (validate([...cells(left, 'A – '), ...cells(right, 'B – ')])) setProduct(multiply(parseMatrix(left), parseMatrix(right)));
                  else setProduct(zeroMatrix(n, n));
                }}
              />
              {errors && <InputErrors messages={errors} />}
              <MatrixCard>
                <CardTitle>{t('calc.result')}</CardTitle>
                <View style={styles.centered}>
                  <MatrixResult matrix={product.length === n ? product : zeroMatrix(n, n)} lang={lang} />
                </View>
              </MatrixCard>
            </>
          )}

          {tool === 'determinant' && (
            <>
              <MatrixCard>
                <CardTitle>{t('calc.matrix')}</CardTitle>
                <MatrixInput matrix={matrix} onChange={setMatrix} />
              </MatrixCard>
              <HomeActionButton
                title={t('calc.calculateDet')}
                showsArrow={false}
                fill
                onPress={() => setDet(validate(cells(matrix)) ? determinant(parseMatrix(matrix)) : null)}
              />
              {errors && <InputErrors messages={errors} />}
              <MatrixCard>
                <CardTitle>{t('calc.determinant')}</CardTitle>
                {det === null ? (
                  <Text style={[appFont(15), { color: c.secondary }]}>{t('calc.notCalculated')}</Text>
                ) : (
                  <Text style={[appFont(22, 'bold'), styles.centerText, { color: c.accentText }]}>
                    det(A) = {formatNumber(det, lang, 4)}
                  </Text>
                )}
              </MatrixCard>
            </>
          )}
        </HomeColumn>
      </ScrollView>
      <StatusBarFade />
    </KeyboardAvoidingView>
  );
}

/** Weiße Karte des Rechners (MatrixCard: HomeCardBackground mit Radius 22). */
function MatrixCard({ children }: { children: ReactNode }) {
  return <HomeCard radius={22} style={styles.card}>{children}</HomeCard>;
}

function CardTitle({ children }: { children: ReactNode }) {
  const c = useHomeColors();
  return <Text style={[appFont(19, 'bold'), { color: c.ink }]}>{children}</Text>;
}

/** Hinweis bei ungültigen Eingaben statt eines falschen Ergebnisses. */
function InputErrors({ messages }: { messages: string[] }) {
  const { colors } = useTheme();
  const t = useT();
  const red = colors.difficulty.hard;
  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[styles.errors, { backgroundColor: withAlpha(red, 0.1), borderColor: withAlpha(red, 0.35) }]}>
      <View style={styles.errorTitle}>
        <Icon name={icons.warning} size={18} color={red} />
        <Text style={[appFont(15, 'semibold'), { color: red }]}>{t('calc.errorTitle')}</Text>
      </View>
      {messages.map((message) => (
        <Text key={message} style={[appFont(14), { color: colors.text }]}>
          {message}
        </Text>
      ))}
    </View>
  );
}

function StepNavButton({ label, disabled, onPress, leading }: { label: string; disabled: boolean; onPress: () => void; leading?: boolean }) {
  const c = useHomeColors();
  const color = disabled ? withAlpha(c.secondary, 0.5) : c.accentText;
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} hitSlop={10} style={styles.nav}>
      {leading && <Icon name={icons.chevronLeft} size={16} color={color} />}
      <Text style={[appFont(15, 'semibold'), { color }]}>{label}</Text>
      {!leading && <Icon name={icons.chevronRight} size={16} color={color} />}
    </Pressable>
  );
}

function OperationPill({ operation }: { operation: RowOperation }) {
  const c = useHomeColors();
  const lang = useLang();
  const pill = (row: number) => (
    <View style={[styles.rowPill, { backgroundColor: c.accentSoft }]}>
      <Text style={[appFont(14, 'semibold'), { color: c.accentText }]}>R{row + 1}</Text>
    </View>
  );
  return (
    <View style={[styles.operation, { backgroundColor: c.selectedFill, borderColor: withAlpha(c.accent, 0.2) }]}>
      {pill(operation.targetRow)}
      <Icon name={operation.type === 'swap' ? icons.swap : icons.forward} size={16} color={c.accentText} />
      {operation.type === 'swap' ? (
        pill(operation.sourceRow)
      ) : (
        <Text style={[appFont(14), { color: c.secondary }]}>
          {operation.type === 'scale'
            ? `R${operation.targetRow + 1} / ${formatNumber(operation.factor, lang)}`
            : `R${operation.targetRow + 1} - ${formatNumber(operation.factor, lang)} * R${operation.sourceRow + 1}`}
        </Text>
      )}
    </View>
  );
}

/** Zeile der erweiterten Matrix als Text: „[ 1   2  |  3 ]“ (rowText). */
function rowText(row: number[], lang: Lang) {
  const coefficients = row.slice(0, -1).map((x) => formatNumber(x, lang)).join('   ');
  return `[ ${coefficients}  |  ${formatNumber(row[row.length - 1] ?? 0, lang)} ]`;
}

function StepCard({ step, previous, index }: { step: GaussStep; previous?: GaussStep; index: number }) {
  const c = useHomeColors();
  const lang = useLang();
  const t = useT();
  const row = step.operation?.targetRow;
  return (
    <MatrixCard>
      <Text style={[appFont(15), { color: c.secondary }]}>{t('calc.step', { n: index + 1 })}</Text>
      {step.operation && <OperationPill operation={step.operation} />}
      {previous && row !== undefined && (
        <View style={styles.rowChange}>
          <Text style={[appFont(14), styles.tabular, { color: c.secondary }]}>
            {t('calc.rowBefore', { n: row + 1 })}   {rowText(previous.matrix[row], lang)}
          </Text>
          <Text style={[appFont(14), styles.tabular, { color: c.accentText }]}>
            {t('calc.rowAfter', { n: row + 1 })}   {rowText(step.matrix[row], lang)}
          </Text>
        </View>
      )}
      <Text style={[appFont(16, 'semibold'), { color: c.ink }]}>{step.description}</Text>
      <AugmentedResult matrix={step.matrix} highlight={highlightRows(step.operation)} lang={lang} />
    </MatrixCard>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  body: { paddingTop: 24, gap: 18 },
  card: { padding: 16, gap: 12 },
  divider: { height: StyleSheet.hairlineWidth },
  centered: { alignItems: 'center' },
  centerText: { textAlign: 'center' },
  tabular: { fontVariant: ['tabular-nums'] },
  rowChange: { gap: 4 },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nav: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 4 },
  product: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 4 },
  operation: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 10,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  rowPill: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999 },
  errors: { gap: 6, padding: 14, borderRadius: 16, borderWidth: 1 },
  errorTitle: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
