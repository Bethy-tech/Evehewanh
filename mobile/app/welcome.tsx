import { ArrowRight, KeyRound, Lock, LogOut, ShieldCheck, UserPlus } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { BrandLogo } from '@/components/common/BrandLogo';
import { SafeTextInput } from '@/components/common/SafeTextInput';
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';
import { LOCKED_ETHIOPIAN_LANGUAGES, SUPPORTED_LANGUAGES } from '@/locales';
import { isSupabaseConfigured } from '@/services/support/supabaseClient';

type EntryStep = 'landing' | 'pin_setup' | 'account_auth';

export default function WelcomeScreen() {
  const {
    settings,
    t,
    setLanguage,
    continuePrivately,
    signInWithOptionalAccount,
    triggerQuickExit,
  } = useAppState();

  const [step, setStep] = useState<EntryStep>('landing');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinError, setPinError] = useState('');

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const lang = settings.language;

  const handleSavePinAndEnter = async () => {
    if (!/^\d{4}$/.test(pin)) {
      setPinError(t.welcome.pinLengthError);
      return;
    }
    if (pin !== confirmPin) {
      setPinError(t.welcome.pinMismatchError);
      return;
    }
    setSubmitting(true);
    await continuePrivately(pin);
    setSubmitting(false);
  };

  const handleSkipPinAndEnter = async () => {
    setSubmitting(true);
    await continuePrivately();
    setSubmitting(false);
  };

  const handleAccountAuth = async () => {
    setAuthError('');
    if (!email.includes('@') || password.length < 6) {
      setAuthError(`${t.welcome.emailPlaceholder} / ${t.welcome.passwordPlaceholder}`);
      return;
    }
    setSubmitting(true);
    const res = await signInWithOptionalAccount(email, password, authMode);
    setSubmitting(false);
    if (!res.ok) {
      setAuthError(res.error ?? t.common.retry);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Top bar with Language selector & Quick Exit */}
        <View style={styles.topRow}>
          <View style={styles.brandRow}>
            <BrandLogo size={36} />
            <Text style={styles.brandName}>{t.brand.name}</Text>
          </View>
          <Pressable onPress={triggerQuickExit} style={styles.exitBtn}>
            <LogOut size={14} color={Palette.white} />
            <Text
              style={[
                getScaledTextStyle(12, lang, settings.fontScale, 'bold'),
                { color: Palette.white },
              ]}
            >
              {t.brand.shortExitLabel}
            </Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Language Pills */}
          <View style={styles.langSection}>
            <Text
              style={[
                getScaledTextStyle(12, lang, settings.fontScale, 'semibold'),
                { color: Palette.inkMuted, marginBottom: Spacing.xs },
              ]}
            >
              {t.welcome.chooseLanguage}
            </Text>
            <View style={styles.langRow}>
              {SUPPORTED_LANGUAGES.map((item) => {
                const active = item.code === lang;
                return (
                  <Pressable
                    key={item.code}
                    onPress={() => setLanguage(item.code)}
                    style={[styles.langPill, active && styles.langPillActive]}
                  >
                    <Text
                      style={[
                        getScaledTextStyle(13, item.code, settings.fontScale, 'bold'),
                        { color: active ? Palette.white : Palette.plum },
                      ]}
                    >
                      {item.nativeName}
                    </Text>
                  </Pressable>
                );
              })}
              {LOCKED_ETHIOPIAN_LANGUAGES.map((item) => (
                <View key={item.code} style={styles.langPillLocked}>
                  <Lock size={11} color={Palette.inkMuted} />
                  <Text style={{ fontSize: 12, fontWeight: '600', color: Palette.inkMuted }}>
                    {item.nativeName}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {step === 'landing' && (
            <>
              {!settings.lowBandwidth && (
                <View style={[styles.illustrationCard, Shadows.card]}>
                  <Image
                    source={require('../assets/images/welcome-ethiopia.jpg')}
                    style={styles.illustration}
                    resizeMode="cover"
                  />
                </View>
              )}

              <View style={styles.taglineBox}>
                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                    { color: Palette.coralDark, letterSpacing: 0.3 },
                  ]}
                >
                  {t.brand.tagline}
                </Text>
                <Text
                  style={[
                    getScaledTextStyle(22, lang, settings.fontScale, 'bold'),
                    { color: Palette.plum, marginTop: Spacing.xs },
                  ]}
                >
                  {t.welcome.title}
                </Text>
                <Text
                  style={[
                    getScaledTextStyle(15, lang, settings.fontScale, 'regular'),
                    { color: Palette.inkSecondary, marginTop: Spacing.sm },
                  ]}
                >
                  {t.welcome.subtitle}
                </Text>
              </View>

              {/* Anonymous access transparency notice */}
              <View style={styles.privacyCard}>
                <View style={styles.privacyHeader}>
                  <ShieldCheck size={18} color={Palette.plum} />
                  <Text
                    style={[
                      getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                      { color: Palette.plum, flex: 1 },
                    ]}
                  >
                    {t.welcome.privacySummaryTitle}
                  </Text>
                </View>
                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                    { color: Palette.inkSecondary, marginTop: Spacing.xs },
                  ]}
                >
                  {t.welcome.privacySummaryBody}
                </Text>
              </View>

              <Pressable
                onPress={() => setStep('pin_setup')}
                style={({ pressed }) => [
                  styles.primaryBtn,
                  Shadows.elevated,
                  pressed && { opacity: 0.9 },
                ]}
              >
                <Lock size={18} color={Palette.white} />
                <Text
                  style={[
                    getScaledTextStyle(16, lang, settings.fontScale, 'bold'),
                    { color: Palette.white },
                  ]}
                >
                  {t.welcome.continuePrivately}
                </Text>
                <ArrowRight size={18} color={Palette.white} />
              </Pressable>

              <Pressable
                onPress={() => setStep('account_auth')}
                style={({ pressed }) => [styles.secondaryBtn, pressed && { opacity: 0.8 }]}
              >
                <UserPlus size={16} color={Palette.plum} />
                <Text
                  style={[
                    getScaledTextStyle(14, lang, settings.fontScale, 'semibold'),
                    { color: Palette.plum },
                  ]}
                >
                  {t.welcome.optionalSignIn}
                </Text>
              </Pressable>
            </>
          )}

          {step === 'pin_setup' && (
            <View style={[styles.formCard, Shadows.card]}>
              <View style={styles.formIcon}>
                <KeyRound size={24} color={Palette.plum} />
              </View>
              <Text
                style={[
                  getScaledTextStyle(20, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum, textAlign: 'center' },
                ]}
              >
                {t.welcome.pinSetupTitle}
              </Text>
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
                  { color: Palette.inkSecondary, textAlign: 'center', marginTop: Spacing.xs },
                ]}
              >
                {t.welcome.pinSetupSubtitle}
              </Text>

              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'semibold'),
                  { color: Palette.ink, marginTop: Spacing.lg, marginBottom: Spacing.xs },
                ]}
              >
                {t.welcome.pinInputLabel}
              </Text>
              <SafeTextInput
                value={pin}
                onChangeText={(txt) => {
                  setPinError('');
                  setPin(txt.replace(/\D/g, '').slice(0, 4));
                }}
                keyboardType="number-pad"
                secureTextEntry
                maxLength={4}
                placeholder="••••"
                style={styles.pinBox}
              />

              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'semibold'),
                  { color: Palette.ink, marginTop: Spacing.md, marginBottom: Spacing.xs },
                ]}
              >
                {t.welcome.pinConfirmLabel}
              </Text>
              <SafeTextInput
                value={confirmPin}
                onChangeText={(txt) => {
                  setPinError('');
                  setConfirmPin(txt.replace(/\D/g, '').slice(0, 4));
                }}
                keyboardType="number-pad"
                secureTextEntry
                maxLength={4}
                placeholder="••••"
                style={styles.pinBox}
              />

              {Boolean(pinError) && (
                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'medium'),
                    { color: Palette.danger, marginTop: Spacing.sm },
                  ]}
                >
                  {pinError}
                </Text>
              )}

              <Pressable
                disabled={submitting}
                onPress={handleSavePinAndEnter}
                style={[styles.primaryBtn, { marginTop: Spacing.xl }]}
              >
                <Text
                  style={[
                    getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                    { color: Palette.white },
                  ]}
                >
                  {t.welcome.pinCreateButton}
                </Text>
              </Pressable>

              <Pressable
                disabled={submitting}
                onPress={handleSkipPinAndEnter}
                style={styles.secondaryBtn}
              >
                <Text
                  style={[
                    getScaledTextStyle(14, lang, settings.fontScale, 'semibold'),
                    { color: Palette.plum },
                  ]}
                >
                  {t.welcome.pinSkipButton}
                </Text>
              </Pressable>

              <Pressable onPress={() => setStep('landing')} style={styles.backLink}>
                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'medium'),
                    { color: Palette.inkMuted },
                  ]}
                >
                  {t.common.back}
                </Text>
              </Pressable>
            </View>
          )}

          {step === 'account_auth' && (
            <View style={[styles.formCard, Shadows.card]}>
              <Text
                style={[
                  getScaledTextStyle(20, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum },
                ]}
              >
                {t.welcome.signInTitle}
              </Text>
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                  { color: Palette.inkSecondary, marginTop: Spacing.xs },
                ]}
              >
                {t.welcome.signInSubtitle}
              </Text>

              {!isSupabaseConfigured() && (
                <View style={styles.noticeAmber}>
                  <Text
                    style={[
                      getScaledTextStyle(12, lang, settings.fontScale, 'medium'),
                      { color: Palette.amber },
                    ]}
                  >
                    {t.welcome.supabaseNotConfiguredNote}
                  </Text>
                </View>
              )}

              <View style={styles.modeSwitchRow}>
                <Pressable
                  onPress={() => setAuthMode('signup')}
                  style={[styles.modeChip, authMode === 'signup' && styles.modeChipActive]}
                >
                  <Text
                    style={[
                      getScaledTextStyle(13, lang, settings.fontScale, 'semibold'),
                      { color: authMode === 'signup' ? Palette.white : Palette.plum },
                    ]}
                  >
                    {t.welcome.createAccountButton}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setAuthMode('signin')}
                  style={[styles.modeChip, authMode === 'signin' && styles.modeChipActive]}
                >
                  <Text
                    style={[
                      getScaledTextStyle(13, lang, settings.fontScale, 'semibold'),
                      { color: authMode === 'signin' ? Palette.white : Palette.plum },
                    ]}
                  >
                    {t.welcome.signInButton}
                  </Text>
                </Pressable>
              </View>

              <SafeTextInput
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder={t.welcome.emailPlaceholder}
                style={styles.textField}
              />

              <SafeTextInput
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholder={t.welcome.passwordPlaceholder}
                style={styles.textField}
              />

              {Boolean(authError) && (
                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'medium'),
                    { color: Palette.danger, marginTop: Spacing.xs },
                  ]}
                >
                  {authError}
                </Text>
              )}

              <Pressable
                disabled={submitting}
                onPress={handleAccountAuth}
                style={[styles.primaryBtn, { marginTop: Spacing.lg }]}
              >
                <Text
                  style={[
                    getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                    { color: Palette.white },
                  ]}
                >
                  {authMode === 'signup' ? t.welcome.createAccountButton : t.welcome.signInButton}
                </Text>
              </Pressable>

              <Pressable onPress={() => setStep('landing')} style={styles.secondaryBtn}>
                <Text
                  style={[
                    getScaledTextStyle(14, lang, settings.fontScale, 'semibold'),
                    { color: Palette.plum },
                  ]}
                >
                  {t.welcome.backToPrivate}
                </Text>
              </Pressable>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.cream,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  brandName: {
    fontSize: 18,
    fontWeight: '700',
    color: Palette.plum,
  },
  exitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Palette.coralDark,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radii.pill,
  },
  scroll: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.lg,
  },
  langSection: {
    gap: Spacing.xs,
  },
  langRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  langPill: {
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.pill,
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  langPillActive: {
    backgroundColor: Palette.plum,
    borderColor: Palette.plum,
  },
  langPillLocked: {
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
  illustrationCard: {
    borderRadius: Radii.xl,
    overflow: 'hidden',
    backgroundColor: Palette.lavenderSoft,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  illustration: {
    width: '100%',
    height: 210,
  },
  taglineBox: {
    paddingHorizontal: 2,
  },
  privacyCard: {
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  privacyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  primaryBtn: {
    backgroundColor: Palette.plum,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md + 4,
    paddingHorizontal: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  secondaryBtn: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md + 2,
    paddingHorizontal: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
    marginTop: Spacing.sm,
  },
  formCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  formIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Palette.lavenderSoft,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  pinBox: {
    borderWidth: 1.5,
    borderColor: Palette.lavenderBorder,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    textAlign: 'center',
    fontSize: 22,
    letterSpacing: 10,
    backgroundColor: Palette.cream,
  },
  backLink: {
    marginTop: Spacing.lg,
    alignItems: 'center',
  },
  noticeAmber: {
    marginTop: Spacing.md,
    backgroundColor: Palette.amberSoft,
    padding: Spacing.md,
    borderRadius: Radii.md,
  },
  modeSwitchRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  modeChip: {
    flex: 1,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radii.md,
    backgroundColor: Palette.lavenderSoft,
    alignItems: 'center',
  },
  modeChipActive: {
    backgroundColor: Palette.plum,
  },
  textField: {
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    marginTop: Spacing.md,
    backgroundColor: Palette.cream,
  },
});
