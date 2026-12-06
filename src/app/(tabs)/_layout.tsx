import { Tabs } from 'expo-router/js-tabs';

import { FloatingTabBar } from '@/components/FloatingTabBar';
import { useT } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';

/**
 * Fünf Tabs wie MainTabView.swift: Start, Klausuren, Karten, Rechner, Einstellungen – mit schwebender,
 * runder Tab-Leiste wie in iOS. Tabwechsel blenden kurz über (Material „fade through“).
 */
export default function TabsLayout() {
  const { colors } = useTheme();
  const t = useT();
  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        // Hintergrund jedes Tabs, damit beim Wechsel und Zurückgehen nie Weiß durchscheint
        sceneStyle: { backgroundColor: colors.background },
      }}>
      <Tabs.Screen name="index" options={{ title: t('tab.home') }} />
      <Tabs.Screen name="exams" options={{ title: t('tab.exams') }} />
      <Tabs.Screen name="cards" options={{ title: t('tab.cards') }} />
      <Tabs.Screen name="tools" options={{ title: t('tab.tools') }} />
      <Tabs.Screen name="settings" options={{ title: t('tab.settings') }} />
    </Tabs>
  );
}
