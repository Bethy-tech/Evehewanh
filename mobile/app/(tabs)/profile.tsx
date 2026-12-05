import { useRouter } from 'expo-router';
import {
  ChevronRight,
  Clock,
  FileText,
  Globe,
  KeyRound,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Type,
  UserCheck,
  UserPlus,
  Wifi,
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeHeader } from '@/components/common/SafeHeader';
import { SafeTextInput } from '@/components/common/SafeTextInput';
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';
import { LOCKED_ETHIOPIAN_LANGUAGES, SUPPORTED_LANGUAGES } from '@/locales';
import { isSupabaseConfigured } from '@/services/support/supabaseClient';
import type { IncidentReport } from '@/types';

export default function ProfileScreen() {
  const router = useRouter();
  const {
    profile,
    settings,
    t,
    reports,
    setLanguage,
    setFontScale,
    setLowBandwidth,
    setDoubleTapExitEnabled,
    setupPin,
    disablePin,
    signInWithOptionalAccount,
    lockProfile,
    deleteAllLocalData,
  } = useAppState();

  const lang = settings.language;
  const [selectedReport, setSelectedReport] = useState<IncidentReport | null>(null);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinError, setPinError] = useState('');

  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [upgradeError, setUpgradeError] = useState('');

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletedMessage, setDeletedMessage] = useState('');

  const handleSaveNewPin = async () => {
    if (!/^\d{4}$/.test(newPin)) {
      setPinError(t.welcome.pinLengthError);
      return;
    }
    if (newPin !== confirmPin) {
      setPinError(t.welcome.pinMismatchError);
      return;
    }
    await setupPin(newPin);
    setPinModalOpen(false);
    setNewPin('');
    setConfirmPin('');
    setPinError('');
  };

  const handleUpgradeAccount = async () => {
    setUpgradeError('');
    if (!email.includes('@') || password.length < 6) {
      setUpgradeError(`${t.welcome.emailPlaceholder} / ${t.welcome.passwordPlaceholder}`);
      return;
    }
    const res = await signInWithOptionalAccount(email, password, 'signup');
    if (!res.ok) {
      setUpgradeError(res.error ?? t.common.retry);
      return;
    }
    setUpgradeModalOpen(false);
    setEmail('');
    setPassword('');
  };

  const handleDeleteAll = async () => {
    setDeleteModalOpen(false);
    setDeletedMessage(t.profile.dataDeletedToast);
    await deleteAllLocalData();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <SafeHeader title={t.profile.title} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {Boolean(deletedMessage) && (
          <View style={styles.toastBox}>
            <Text style={{ color: Palette.sage, fontWeight: '600', fontSize: 13 }}>
              {deletedMessage}
            </Text>
          </View>
        )}

        {/* User Identity & Account Status Card */}
        <View style={[styles.identityCard, Shadows.card]}>
          <View style={styles.identityHeader}>
            <View style={styles.avatarCircle}>
              <UserCheck size={24} color={Palette.plum} />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  getScaledTextStyle(19, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum },
                ]}
              >
                {profile?.userId ?? 'User'}
              </Text>
              <View style={styles.accountBadgeRow}>
                <View style={styles.statusBadge}>
                  <Text
                    style={[
                      getScaledTextStyle(11, lang, settings.fontScale, 'bold'),
                      { color: Palette.plum },
                    ]}
                  >
                    {profile?.mode === 'registered'
                      ? `${t.profile.registeredStatus}${profile.email ? ` (${profile.email})` : ''}`
                      : t.profile.anonymousStatus}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <Text
            style={[
              getScaledTextStyle(12, lang, settings.fontScale, 'regular'),
              { color: Palette.inkSecondary, marginTop: Spacing.md },
            ]}
          >
            {t.profile.anonymousVsServerNote}
          </Text>

          {profile?.mode !== 'registered' && (
            <Pressable
              onPress={() => setUpgradeModalOpen(true)}
              style={styles.upgradeBtn}
            >
              <UserPlus size={15} color={Palette.plum} />
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum },
                ]}
              >
                {t.profile.upgradeAccountCta}
              </Text>
            </Pressable>
          )}
        </View>

        {/* My Reports Section */}
        <View style={styles.sectionBlock}>
          <Text
            style={[
              getScaledTextStyle(17, lang, settings.fontScale, 'bold'),
              { color: Palette.plum },
            ]}
          >
            {t.profile.myReportsTitle} ({reports.length})
          </Text>

          <View style={styles.honestNote}>
            <ShieldCheck size={15} color={Palette.plumLight} />
            <Text
              style={[
                getScaledTextStyle(12, lang, settings.fontScale, 'regular'),
                { color: Palette.inkSecondary, flex: 1 },
              ]}
            >
              {t.profile.prototypeStatusNote}
            </Text>
          </View>

          {reports.length === 0 ? (
            <View style={[styles.emptyCard, Shadows.card]}>
              <FileText size={28} color={Palette.lavender} />
              <Text
                style={[
                  getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum, marginTop: Spacing.sm, textAlign: 'center' },
                ]}
              >
                {t.profile.reportsEmptyTitle}
              </Text>
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                  { color: Palette.inkSecondary, textAlign: 'center', marginTop: 4 },
                ]}
              >
                {t.profile.reportsEmptyBody}
              </Text>
              <Pressable
                onPress={() => router.push('/(tabs)/report')}
                style={styles.startReportBtn}
              >
                <Text
                  style={[
                    getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                    { color: Palette.white },
                  ]}
                >
                  {t.profile.startReportCta}
                </Text>
              </Pressable>
            </View>
          ) : (
            reports.map((rep) => (
              <Pressable
                key={rep.id}
                onPress={() => setSelectedReport(rep)}
                style={[styles.reportCard, Shadows.card]}
              >
                <View style={styles.reportTopRow}>
                  <Text style={styles.reportRef}>{rep.referenceNumber}</Text>
                  <View style={styles.reportStatusPill}>
                    <Text
                      style={[
                        getScaledTextStyle(11, lang, settings.fontScale, 'bold'),
                        { color: Palette.plum },
                      ]}
                    >
                      {t.profile.statuses[rep.status]}
                    </Text>
                  </View>
                </View>

                <Text
                  style={[
                    getScaledTextStyle(14, lang, settings.fontScale, 'semibold'),
                    { color: Palette.ink, marginTop: Spacing.xs },
                  ]}
                >
                  {rep.category ? t.report.categories[rep.category] : t.common.prototypeBadge}
                </Text>

                <View style={styles.reportMetaRow}>
                  <Clock size={12} color={Palette.inkMuted} />
                  <Text style={{ fontSize: 12, color: Palette.inkMuted, flex: 1 }}>
                    {t.profile.reportCreatedLabel}: {rep.createdAt.slice(0, 10)}
                  </Text>
                  <ChevronRight size={16} color={Palette.inkMuted} />
                </View>
              </Pressable>
            ))
          )}
        </View>

        {/* Settings & Privacy Controls */}
        <View style={styles.sectionBlock}>
          <Text
            style={[
              getScaledTextStyle(17, lang, settings.fontScale, 'bold'),
              { color: Palette.plum },
            ]}
          >
            {t.profile.settingsTitle}
          </Text>

          {/* Language Switcher */}
          <View style={[styles.settingCard, Shadows.card]}>
            <View style={styles.settingHeader}>
              <Globe size={18} color={Palette.plum} />
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                  { color: Palette.ink, flex: 1 },
                ]}
              >
                {t.profile.languageRowTitle}
              </Text>
            </View>
            <View style={styles.pillsRow}>
              {SUPPORTED_LANGUAGES.map((opt) => {
                const active = opt.code === lang;
                return (
                  <Pressable
                    key={opt.code}
                    onPress={() => setLanguage(opt.code)}
                    style={[styles.choiceChip, active && styles.choiceChipActive]}
                  >
                    <Text
                      style={[
                        getScaledTextStyle(12, opt.code, settings.fontScale, 'bold'),
                        { color: active ? Palette.white : Palette.plum },
                      ]}
                    >
                      {opt.nativeName}
                    </Text>
                  </Pressable>
                );
              })}
              {LOCKED_ETHIOPIAN_LANGUAGES.map((opt) => (
                <View key={opt.code} style={styles.choiceChipLocked}>
                  <Lock size={11} color={Palette.inkMuted} />
                  <Text style={{ fontSize: 12, fontWeight: '600', color: Palette.inkMuted }}>
                    {opt.nativeName}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Font Size */}
          <View style={[styles.settingCard, Shadows.card]}>
            <View style={styles.settingHeader}>
              <Type size={18} color={Palette.plum} />
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                  { color: Palette.ink, flex: 1 },
                ]}
              >
                {t.profile.fontSizeRowTitle}
              </Text>
            </View>
            <View style={styles.pillsRow}>
              <Pressable
                onPress={() => setFontScale('standard')}
                style={[
                  styles.choiceChip,
                  settings.fontScale === 'standard' && styles.choiceChipActive,
                ]}
              >
                <Text
                  style={{
                    color: settings.fontScale === 'standard' ? Palette.white : Palette.plum,
                    fontWeight: '700',
                    fontSize: 13,
                  }}
                >
                  {t.profile.fontStandard}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setFontScale('large')}
                style={[
                  styles.choiceChip,
                  settings.fontScale === 'large' && styles.choiceChipActive,
                ]}
              >
                <Text
                  style={{
                    color: settings.fontScale === 'large' ? Palette.white : Palette.plum,
                    fontWeight: '700',
                    fontSize: 13,
                  }}
                >
                  {t.profile.fontLarge}
                </Text>
              </Pressable>
            </View>
          </View>

          {/* PIN Lock */}
          <View style={[styles.settingRowCard, Shadows.card]}>
            <KeyRound size={18} color={Palette.plum} />
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                  { color: Palette.ink },
                ]}
              >
                {t.profile.pinLockRowTitle}
              </Text>
              <Text style={{ fontSize: 12, color: Palette.inkMuted }}>
                {profile?.hasPin ? t.profile.pinEnabledLabel : t.profile.pinDisabledLabel}
              </Text>
            </View>
            <Switch
              value={Boolean(profile?.hasPin)}
              onValueChange={(val) => {
                if (val) {
                  setPinModalOpen(true);
                } else {
                  disablePin();
                }
              }}
              trackColor={{ false: '#D6CEE2', true: Palette.plum }}
              thumbColor={Palette.white}
            />
          </View>

          {/* Low-Bandwidth Mode */}
          <View style={[styles.settingRowCard, Shadows.card]}>
            <Wifi size={18} color={Palette.plum} />
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                  { color: Palette.ink },
                ]}
              >
                {t.profile.lowBandwidthRowTitle}
              </Text>
              <Text
                style={[
                  getScaledTextStyle(12, lang, settings.fontScale, 'regular'),
                  { color: Palette.inkMuted },
                ]}
              >
                {t.profile.lowBandwidthSubtitle}
              </Text>
            </View>
            <Switch
              value={settings.lowBandwidth}
              onValueChange={setLowBandwidth}
              trackColor={{ false: '#D6CEE2', true: Palette.plum }}
              thumbColor={Palette.white}
            />
          </View>

          {/* Double-Tap Quick Exit Toggle */}
          <View style={[styles.settingRowCard, Shadows.card]}>
            <ShieldAlert size={18} color={Palette.coralDark} />
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                  { color: Palette.ink },
                ]}
              >
                {t.profile.doubleTapRowTitle}
              </Text>
              <Text
                style={[
                  getScaledTextStyle(12, lang, settings.fontScale, 'regular'),
                  { color: Palette.inkMuted },
                ]}
              >
                {t.profile.doubleTapSubtitle}
              </Text>
            </View>
            <Switch
              value={settings.doubleTapExitEnabled}
              onValueChange={setDoubleTapExitEnabled}
              trackColor={{ false: '#D6CEE2', true: Palette.coralDark }}
              thumbColor={Palette.white}
            />
          </View>

          {/* Safety Guide Link */}
          <Pressable
            onPress={() => router.push('/safety')}
            style={[styles.settingRowCard, Shadows.card]}
          >
            <ShieldCheck size={18} color={Palette.sage} />
            <Text
              style={[
                getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                { color: Palette.plum, flex: 1 },
              ]}
            >
              {t.profile.safetyGuideButton}
            </Text>
            <ChevronRight size={18} color={Palette.inkMuted} />
          </Pressable>

          {/* Lock / Switch Profile */}
          <Pressable onPress={lockProfile} style={[styles.settingRowCard, Shadows.card]}>
            <Lock size={18} color={Palette.plum} />
            <Text
              style={[
                getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                { color: Palette.plum, flex: 1 },
              ]}
            >
              {t.profile.signOutButton}
            </Text>
            <ChevronRight size={18} color={Palette.inkMuted} />
          </Pressable>

          {/* Delete All Local Data */}
          <Pressable
            onPress={() => setDeleteModalOpen(true)}
            style={styles.deleteBtn}
          >
            <Trash2 size={17} color={Palette.danger} />
            <Text
              style={[
                getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                { color: Palette.danger },
              ]}
            >
              {t.profile.deleteDataButton}
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Report Detail Modal */}
      <Modal
        visible={Boolean(selectedReport)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedReport(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, Shadows.elevated]}>
            {selectedReport && (
              <>
                <Text style={styles.reportRef}>{selectedReport.referenceNumber}</Text>
                <Text
                  style={[
                    getScaledTextStyle(16, lang, settings.fontScale, 'bold'),
                    { color: Palette.plum, marginTop: Spacing.xs },
                  ]}
                >
                  {selectedReport.category
                    ? t.report.categories[selectedReport.category]
                    : t.common.prototypeBadge}
                </Text>
                <Text style={{ fontSize: 12, color: Palette.inkMuted, marginTop: 4 }}>
                  {t.report.statusLabel}: {t.profile.statuses[selectedReport.status]}
                </Text>

                <View style={styles.detailBox}>
                  {selectedReport.statusHistory.map((evt, idx) => (
                    <Text key={idx} style={{ fontSize: 12, color: Palette.inkSecondary }}>
                      • {t.profile.statuses[evt.status]} — {evt.timestamp.slice(0, 10)} ({evt.note})
                    </Text>
                  ))}
                </View>

                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                    { color: Palette.plum, marginTop: Spacing.md },
                  ]}
                >
                  {t.report.selectedSupportHeader}
                </Text>
                <View style={[styles.pillsRow, { marginTop: Spacing.xs }]}>
                  {selectedReport.supportNeeds.map((n) => (
                    <View key={n} style={styles.choiceChipActive}>
                      <Text style={{ color: Palette.white, fontSize: 12, fontWeight: '600' }}>
                        {t.report.supportNeeds[n]}
                      </Text>
                    </View>
                  ))}
                </View>

                {Boolean(selectedReport.additionalNote) && (
                  <Text
                    style={{
                      fontSize: 13,
                      color: Palette.inkSecondary,
                      marginTop: Spacing.md,
                    }}
                  >
                    {selectedReport.additionalNote}
                  </Text>
                )}

                <Pressable
                  onPress={() => setSelectedReport(null)}
                  style={styles.modalCloseBtn}
                >
                  <Text style={{ color: Palette.white, fontWeight: '700' }}>
                    {t.common.close}
                  </Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Setup PIN Modal */}
      <Modal
        visible={pinModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setPinModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, Shadows.elevated]}>
            <Text
              style={[
                getScaledTextStyle(18, lang, settings.fontScale, 'bold'),
                { color: Palette.plum },
              ]}
            >
              {t.welcome.pinSetupTitle}
            </Text>
            <SafeTextInput
              value={newPin}
              onChangeText={(txt) => {
                setPinError('');
                setNewPin(txt.replace(/\D/g, '').slice(0, 4));
              }}
              keyboardType="number-pad"
              secureTextEntry
              maxLength={4}
              placeholder={t.welcome.pinInputLabel}
              style={styles.modalInput}
            />
            <SafeTextInput
              value={confirmPin}
              onChangeText={(txt) => {
                setPinError('');
                setConfirmPin(txt.replace(/\D/g, '').slice(0, 4));
              }}
              keyboardType="number-pad"
              secureTextEntry
              maxLength={4}
              placeholder={t.welcome.pinConfirmLabel}
              style={styles.modalInput}
            />
            {Boolean(pinError) && (
              <Text style={{ color: Palette.danger, fontSize: 12, marginTop: 6 }}>
                {pinError}
              </Text>
            )}
            <View style={styles.modalActions}>
              <Pressable onPress={() => setPinModalOpen(false)} style={styles.modalCancelBtn}>
                <Text style={{ color: Palette.plum, fontWeight: '600' }}>{t.common.cancel}</Text>
              </Pressable>
              <Pressable onPress={handleSaveNewPin} style={styles.modalPrimaryBtn}>
                <Text style={{ color: Palette.white, fontWeight: '700' }}>{t.common.save}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Upgrade Account Modal */}
      <Modal
        visible={upgradeModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setUpgradeModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, Shadows.elevated]}>
            <Text
              style={[
                getScaledTextStyle(18, lang, settings.fontScale, 'bold'),
                { color: Palette.plum },
              ]}
            >
              {t.profile.upgradeAccountCta}
            </Text>
            {!isSupabaseConfigured() && (
              <Text style={{ color: Palette.amber, fontSize: 12, marginTop: 6 }}>
                {t.welcome.supabaseNotConfiguredNote}
              </Text>
            )}
            <SafeTextInput
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder={t.welcome.emailPlaceholder}
              style={styles.modalInput}
            />
            <SafeTextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder={t.welcome.passwordPlaceholder}
              style={styles.modalInput}
            />
            {Boolean(upgradeError) && (
              <Text style={{ color: Palette.danger, fontSize: 12, marginTop: 6 }}>
                {upgradeError}
              </Text>
            )}
            <View style={styles.modalActions}>
              <Pressable onPress={() => setUpgradeModalOpen(false)} style={styles.modalCancelBtn}>
                <Text style={{ color: Palette.plum, fontWeight: '600' }}>{t.common.cancel}</Text>
              </Pressable>
              <Pressable onPress={handleUpgradeAccount} style={styles.modalPrimaryBtn}>
                <Text style={{ color: Palette.white, fontWeight: '700' }}>
                  {t.welcome.createAccountButton}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Delete All Data Modal */}
      <Modal
        visible={deleteModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDeleteModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, Shadows.elevated]}>
            <Text
              style={[
                getScaledTextStyle(18, lang, settings.fontScale, 'bold'),
                { color: Palette.danger },
              ]}
            >
              {t.profile.deleteModalTitle}
            </Text>
            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                { color: Palette.inkSecondary, marginTop: Spacing.sm },
              ]}
            >
              {t.profile.deleteModalBody}
            </Text>
            <View style={styles.modalActions}>
              <Pressable onPress={() => setDeleteModalOpen(false)} style={styles.modalCancelBtn}>
                <Text style={{ color: Palette.plum, fontWeight: '600' }}>{t.common.cancel}</Text>
              </Pressable>
              <Pressable
                onPress={handleDeleteAll}
                style={[styles.modalPrimaryBtn, { backgroundColor: Palette.danger }]}
              >
                <Text style={{ color: Palette.white, fontWeight: '700' }}>
                  {t.profile.deleteConfirmButton}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.cream,
  },
  scroll: {
    padding: Spacing.lg,
    gap: Spacing.lg,
    paddingBottom: Spacing.xxxl,
  },
  toastBox: {
    backgroundColor: Palette.sageSoft,
    padding: Spacing.md,
    borderRadius: Radii.md,
  },
  identityCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  identityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Palette.lavenderSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accountBadgeRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  statusBadge: {
    backgroundColor: Palette.lavenderSoft,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  upgradeBtn: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Palette.lavenderSoft,
    paddingVertical: Spacing.sm + 3,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  sectionBlock: {
    gap: Spacing.sm + 2,
  },
  honestNote: {
    flexDirection: 'row',
    gap: Spacing.sm,
    backgroundColor: Palette.lavenderSoft,
    padding: Spacing.md,
    borderRadius: Radii.md,
  },
  emptyCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    padding: Spacing.xxl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.border,
  },
  startReportBtn: {
    marginTop: Spacing.lg,
    backgroundColor: Palette.plum,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: Radii.pill,
  },
  reportCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  reportTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  reportRef: {
    fontSize: 15,
    fontWeight: '700',
    color: Palette.plum,
  },
  reportStatusPill: {
    backgroundColor: Palette.lavenderSoft,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  reportMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: Spacing.sm,
  },
  settingCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.border,
    gap: Spacing.sm,
  },
  settingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  settingRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  choiceChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.pill,
    backgroundColor: Palette.lavenderSoft,
  },
  choiceChipActive: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.pill,
    backgroundColor: Palette.plum,
  },
  choiceChipLocked: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.pill,
    backgroundColor: Palette.creamWarm,
    borderWidth: 1,
    borderColor: Palette.border,
    opacity: 0.72,
  },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Palette.dangerSoft,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md + 2,
    borderWidth: 1,
    borderColor: '#F3C7CA',
    marginTop: Spacing.xs,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(33, 27, 41, 0.5)',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  modalCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
  },
  detailBox: {
    backgroundColor: Palette.cream,
    borderRadius: Radii.md,
    padding: Spacing.md,
    marginTop: Spacing.md,
  },
  modalCloseBtn: {
    marginTop: Spacing.xl,
    backgroundColor: Palette.plum,
    paddingVertical: Spacing.md,
    borderRadius: Radii.md,
    alignItems: 'center',
  },
  modalInput: {
    marginTop: Spacing.md,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    backgroundColor: Palette.cream,
  },
  modalActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.xl,
  },
  modalCancelBtn: {
    flex: 1,
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  modalPrimaryBtn: {
    flex: 1,
    backgroundColor: Palette.plum,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
});
