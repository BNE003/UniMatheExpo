/**
 * Einstellungen (SettingsView.swift): Kopf mit Rasterpapier, „App anpassen“ (Sprache, Darstellung, Haptik, Onboarding),
 * „Archiv“ und „Rund um UniMathe“ (Neuerungen, Support, Feedback, Bewerten, Rechtliches) als Karten.
 * Ohne „Pro Version“ – auf Android ist alles kostenlos.
 */
import Constants from 'expo-constants';
import { router } from 'expo-router';
import { Fragment, useState, type ReactNode } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Switch, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTabBarInset } from '@/components/FloatingTabBar';
import { HomeCard, HomeColumn, HomeHeader, HomePageBackground, HomeSegmented, StatusBarFade } from '@/components/home';
import { Icon } from '@/components/ui';
import { appName, copyrightOwner, links } from '@/config/links';
import { icons, type IconName } from '@/content/icons';
import { manifest } from '@/content/load';
import type { ArchiveKind, Lang } from '@/content/types';
import { archivedTiles } from '@/domain/catalog';
import { haptics, setHapticsEnabled, useHapticsEnabled } from '@/features/haptics';
import { useRestartOnboarding } from '@/features/onboarding/control';
import { openWebPage, rateApp } from '@/features/settings/actions';
import { useOpenWhatsNew } from '@/features/whatsNew/control';
import { useLang, useSetLang, useT } from '@/i18n';
import { useHomeColors } from '@/theme/homeStyle';
import { useTheme, type AppearancePreference } from '@/theme/ThemeProvider';
import { appFont, displayFont, withAlpha } from '@/theme/tokens';

const whatsNewIcon: IconName = { ios: 'sparkles', android: 'auto_awesome' };
const ARCHIVES: { kind: ArchiveKind; icon: IconName }[] = [
  { kind: 'lessons', icon: { ios: 'book.closed', android: 'menu_book' } },
  { kind: 'exercises', icon: { ios: 'archivebox', android: 'inventory_2' } },
];

/** Abschnitt mit Überschrift und weißer Karte (SettingsView.section). */
function Section({ title, children }: { title: string; children: ReactNode }) {
  const c = useHomeColors();
  return (
    <View style={styles.section}>
      <Text style={[appFont(22, 'bold'), { color: c.ink }]} accessibilityRole="header">
        {title}
      </Text>
      <HomeCard radius={22} style={styles.sectionCard}>
        {children}
      </HomeCard>
    </View>
  );
}

function Divider() {
  const c = useHomeColors();
  return <View style={[styles.divider, { backgroundColor: c.border }]} />;
}

/** Symbol im hellblauen Kästchen und Titel (SettingsView.rowLabel). */
function RowLabel({ icon, title }: { icon: IconName; title: string }) {
  const c = useHomeColors();
  return (
    <View style={styles.rowLabel}>
      <View style={[styles.rowIcon, { backgroundColor: c.accentSoft }]} accessibilityElementsHidden importantForAccessibility="no">
        <Icon name={icon} size={17} color={c.accentText} />
      </View>
      <Text style={[appFont(16, 'semibold'), styles.flex, { color: c.ink }]}>{title}</Text>
    </View>
  );
}

/** Zeile mit Auswahl als Segmente darunter (Sprache / Darstellung). */
function ChoiceRow<T extends string>({
  icon,
  title,
  options,
  value,
  onChange,
}: {
  icon: IconName;
  title: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View style={styles.choiceRow}>
      <RowLabel icon={icon} title={title} />
      <HomeSegmented label={title} options={options} value={value} onChange={onChange} style={styles.segments} />
    </View>
  );
}

/** Zeile mit Schalter (Haptik). */
function SwitchRow({ icon, title, value, onChange }: { icon: IconName; title: string; value: boolean; onChange: (value: boolean) => void }) {
  const c = useHomeColors();
  return (
    <View style={styles.switchRow}>
      <RowLabel icon={icon} title={title} />
      <Switch
        accessibilityLabel={title}
        value={value}
        onValueChange={onChange}
        trackColor={{ false: c.border, true: c.accent }}
        thumbColor="#FFFFFF"
        ios_backgroundColor={c.border}
      />
    </View>
  );
}

/** Haptik umschalten; beim Einschalten bestätigt ein Tick, beim Ausschalten der letzte. */
function changeHaptics(on: boolean) {
  if (on) {
    setHapticsEnabled(true);
    haptics.toggle(true);
  } else {
    haptics.toggle(false);
    setHapticsEnabled(false);
  }
}

/** Zeile mit Pfeil (SettingsView.actionRow). */
function ActionRow({ icon, title, onPress }: { icon: IconName; title: string; onPress: () => void }) {
  const c = useHomeColors();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.actionRow, pressed && { backgroundColor: withAlpha(c.ink, 0.04) }]}>
      <RowLabel icon={icon} title={title} />
      <Icon name={icons.chevronRight} size={13} color={c.tertiary} />
    </Pressable>
  );
}

/** Auswahl von unten (iOS: ActionSheet „Rechtliche Informationen“). */
function LegalSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { colors } = useTheme();
  const t = useT();
  const insets = useSafeAreaInsets();
  const option = (label: string, action: () => void, emphasized = false) => (
    <Pressable
      key={label}
      accessibilityRole="button"
      onPress={() => {
        onClose();
        action();
      }}
      style={({ pressed }) => [styles.sheetOption, pressed && { backgroundColor: withAlpha(colors.text, 0.05) }]}>
      <Text style={[appFont(17, emphasized ? 'semibold' : 'regular'), { color: colors.accent }]}>{label}</Text>
    </Pressable>
  );
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent navigationBarTranslucent>
      <Pressable style={styles.scrim} onPress={onClose} accessibilityLabel={t('settings.cancel')} />
      <View style={[styles.sheet, { backgroundColor: colors.surfaceStrong, paddingBottom: insets.bottom + 8 }]}>
        <Text style={[appFont(15, 'semibold'), styles.sheetTitle, { color: colors.textSecondary }]}>{t('settings.legalTitle')}</Text>
        <Text style={[appFont(13), styles.sheetTitle, { color: colors.textSecondary }]}>{t('settings.legalMessage')}</Text>
        <View style={[styles.sheetRule, { backgroundColor: colors.hairline }]} />
        {option(t('settings.imprint'), () => openWebPage(links.imprint))}
        {option(t('settings.privacy'), () => openWebPage(links.privacy))}
        {option(t('settings.terms'), () => openWebPage(links.terms))}
        <View style={[styles.sheetRule, { backgroundColor: colors.hairline }]} />
        {option(t('settings.cancel'), () => undefined, true)}
      </View>
    </Modal>
  );
}

export default function SettingsScreen() {
  const { preference, setPreference } = useTheme();
  const c = useHomeColors();
  const lang = useLang();
  const setLang = useSetLang();
  const t = useT();
  const tabBarInset = useTabBarInset();
  const { width } = useWindowDimensions();
  const [legalOpen, setLegalOpen] = useState(false);
  const restartOnboarding = useRestartOnboarding();
  const openWhatsNew = useOpenWhatsNew();
  const hapticsEnabled = useHapticsEnabled();
  // Nur, was in dieser Sprache schon ersetzt wurde.
  const archives = ARCHIVES.filter(({ kind }) => archivedTiles(kind, lang).length > 0);
  const confirmResetOnboarding = () =>
    Alert.alert(t('settings.resetOnboardingTitle'), t('settings.resetOnboardingMessage'), [
      { text: t('settings.cancel'), style: 'cancel' },
      { text: t('settings.resetOnboardingConfirm'), style: 'destructive', onPress: restartOnboarding },
    ]);

  const languages: { value: Lang; label: string }[] = [
    { value: 'de', label: 'Deutsch' },
    { value: 'en', label: 'English' },
  ];
  const appearances: { value: AppearancePreference; label: string }[] = [
    { value: 'system', label: t('settings.systemShort') },
    { value: 'light', label: t('settings.lightShort') },
    { value: 'dark', label: t('settings.darkShort') },
  ];
  const version = Constants.expoConfig?.version ?? '';
  const content = `${manifest.source.commit.slice(0, 7)}${manifest.source.dirty ? '+' : ''}`;

  return (
    <View style={styles.flex}>
      <HomePageBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: tabBarInset + 20 }}>
        <HomeHeader>
          <Text style={[displayFont(width >= 700 ? 52 : 42), { color: c.ink }]} accessibilityRole="header">
            {t('tab.settings')}
          </Text>
        </HomeHeader>

        <HomeColumn style={styles.body}>
          <Section title={t('settings.preferences')}>
            <ChoiceRow icon={icons.globe} title={t('settings.language')} options={languages} value={lang} onChange={setLang} />
            <Divider />
            <ChoiceRow
              icon={icons.moon}
              title={t('settings.appearance')}
              options={appearances}
              value={preference}
              onChange={setPreference}
            />
            <Divider />
            <SwitchRow icon={icons.haptics} title={t('settings.haptics')} value={hapticsEnabled} onChange={changeHaptics} />
            <Divider />
            <ActionRow icon={icons.restart} title={t('settings.resetOnboarding')} onPress={confirmResetOnboarding} />
          </Section>

          {archives.length > 0 && (
            <Section title={t('archive.section')}>
              {archives.map(({ kind, icon }, i) => (
                <Fragment key={kind}>
                  {i > 0 && <Divider />}
                  <ActionRow
                    icon={icon}
                    title={t(`archive.${kind}.title`)}
                    onPress={() => router.push({ pathname: '/archive/[kind]', params: { kind } })}
                  />
                </Fragment>
              ))}
            </Section>
          )}

          <Section title={t('settings.about')}>
            <ActionRow icon={whatsNewIcon} title={t('settings.whatsNew')} onPress={openWhatsNew} />
            <Divider />
            <ActionRow icon={icons.question} title={t('settings.support')} onPress={() => openWebPage(links.support)} />
            <Divider />
            <ActionRow icon={icons.feedback} title={t('settings.feedback')} onPress={() => openWebPage(links.feedback)} />
            <Divider />
            <ActionRow icon={icons.star} title={t('settings.rate')} onPress={rateApp} />
            <Divider />
            <ActionRow icon={icons.legal} title={t('settings.legal')} onPress={() => setLegalOpen(true)} />
          </Section>

          <View style={styles.footer}>
            <Text style={[appFont(20, 'bold'), { color: c.accentText }]}>{appName}</Text>
            <Text style={[appFont(13, 'semibold'), { color: c.secondary }]}>{t('settings.free')}</Text>
            <Text style={[appFont(12), styles.center, { color: c.tertiary }]}>
              {t('settings.copyright', { year: String(new Date().getFullYear()), owner: copyrightOwner })}
            </Text>
            <Text style={[appFont(12), { color: c.tertiary }]}>{t('settings.version', { version, content })}</Text>
          </View>
        </HomeColumn>
      </ScrollView>
      <StatusBarFade />

      <LegalSheet visible={legalOpen} onClose={() => setLegalOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { textAlign: 'center' },
  body: { paddingTop: 24, gap: 24 },
  section: { gap: 10 },
  sectionCard: { overflow: 'hidden' },
  divider: { height: StyleSheet.hairlineWidth, marginLeft: 60 },
  rowLabel: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowIcon: { width: 32, height: 32, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  choiceRow: { paddingHorizontal: 16, paddingVertical: 12, gap: 10 },
  segments: { marginLeft: 44 },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 16, paddingRight: 14, paddingVertical: 10, minHeight: 56 },
  actionRow: { flexDirection: 'row', alignItems: 'center', paddingLeft: 16, paddingRight: 18, paddingVertical: 12, minHeight: 56 },
  footer: { alignItems: 'center', gap: 4, paddingTop: 4 },
  scrim: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' },
  sheet: { borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: 16 },
  sheetTitle: { textAlign: 'center', paddingHorizontal: 24, marginBottom: 4 },
  sheetRule: { height: StyleSheet.hairlineWidth, marginTop: 8 },
  sheetOption: { paddingVertical: 16, alignItems: 'center' },
});
