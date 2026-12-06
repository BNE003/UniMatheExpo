/**
 * „Welche Prüfung steht an?“ (ExamSelectionOnboardingView, Views/OnboardingScreens.swift:393).
 * Ohne Datumsabfrage: Die Wahl bestimmt nur, welche Probeklausuren der nächste Schritt zeigt.
 */
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/ui';
import { manifest } from '@/content/load';
import { topicIcon } from '@/content/icons';
import { createPlanFromOnboarding } from '@/storage/learningPlan';
import { saveExamKey } from '@/storage/onboarding';
import { withAlpha } from '@/theme/tokens';

import { ContinueButton, GlowCircle, OnboardingPage, PageTitle, cardStyle, icon, ob, obFont, useLayout, type ScreenProps } from '../kit';
import { examOptions, subjectKey } from '../subjects';

/** Android-Symbole für die SF-Namen der Prüfungsfächer, die nicht in den Inhaltsdaten vorkommen. */
const EXAM_ICONS: Record<string, string> = {
  'waveform.path.ecg': 'monitor_heart',
  'square.grid.3x3': 'grid_on',
  'book.closed': 'book',
};

export function ExamSelectScreen({ lang, step, total, next }: ScreenProps) {
  const { width, height, compact } = useLayout();
  const options = useMemo(() => examOptions(manifest.exams, lang), [lang]);
  // Wie in iOS startet die Auswahl leer; erst nach einer Wahl ist „Weiter“ aktiv.
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <OnboardingPage
      lang={lang}
      step={step}
      total={total}
      button={
        <ContinueButton
          title={lang === 'en' ? 'Continue' : 'Weiter'}
          disabled={!selected}
          onPress={() => {
            if (selected) {
              saveExamKey(selected);
              createPlanFromOnboarding(subjectKey(selected));
            }
            next();
          }}
        />
      }
      decoration={<GlowCircle size={width * 0.74} offsetY={height * 0.25} />}>
      <PageTitle
        title={lang === 'en' ? 'Which exam is coming up?' : 'Welche Prüfung steht an?'}
        subtitle={lang === 'en' ? "We'll show you matching practice exams." : 'Wir zeigen dir passende Probeklausuren.'}
      />
      <View style={{ gap: 12 }}>
        {options.map((option) => {
          const isSelected = selected === option.key;
          const symbol = EXAM_ICONS[option.icon] ? icon(option.icon, EXAM_ICONS[option.icon]) : topicIcon(option.icon);
          return (
            <Pressable
              key={option.key}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              onPress={() => {
                setSelected(option.key);
                saveExamKey(option.key);
              }}
              style={[styles.examCard, cardStyle(20, isSelected)]}>
              <View style={[styles.examIcon, { backgroundColor: isSelected ? withAlpha(ob.blue, 0.14) : withAlpha(ob.gray, 0.12) }]}>
                <Icon name={symbol} size={17} color={isSelected ? ob.blue : ob.grayStrong} />
              </View>
              <View style={{ flex: 1, gap: 4 }}>
                <Text numberOfLines={1} style={[obFont(compact ? 17 : 18, 'semibold'), { color: ob.ink }]}>
                  {option.title}
                </Text>
                <Text numberOfLines={2} style={[obFont(compact ? 13 : 14, 'medium'), { color: ob.grayStrong }]}>
                  {option.subtitle}
                </Text>
              </View>
              <Icon
                name={isSelected ? icon('checkmark.circle.fill', 'check_circle') : icon('circle', 'radio_button_unchecked')}
                size={25}
                color={isSelected ? ob.blue : withAlpha(ob.gray, 0.6)}
              />
            </Pressable>
          );
        })}
      </View>
    </OnboardingPage>
  );
}

const styles = StyleSheet.create({
  examCard: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 14, minHeight: 86 },
  examIcon: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
});
