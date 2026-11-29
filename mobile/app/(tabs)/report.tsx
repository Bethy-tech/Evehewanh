import * as DocumentPicker from 'expo-document-picker';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import {
  Activity,
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Gavel,
  Hand,
  HeartHandshake,
  Home as HomeIcon,
  Lock,
  MapPin,
  MessageCircle,
  Paperclip,
  Phone,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Trash2,
} from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import {
  Linking,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeHeader } from '@/components/common/SafeHeader';
import { SafeTextInput } from '@/components/common/SafeTextInput';
import { ServiceCard } from '@/components/common/ServiceCard';
import { ETHIOPIA_REGIONS } from '@/constants/regions';
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';
import { matchServicesForSupportNeeds } from '@/services/support/directoryService';
import type {
  IncidentCategory,
  IncidentReport,
  IncidentWhen,
  ReportAttachment,
  SafetyStatus,
  SupportNeed,
} from '@/types';

const CATEGORY_CARDS: Array<{ id: IncidentCategory; icon: typeof ShieldAlert }> = [
  { id: 'sexual_violence', icon: HeartHandshake },
  { id: 'domestic_violence', icon: HomeIcon },
  { id: 'physical_violence', icon: Activity },
  { id: 'emotional_abuse', icon: MessageCircle },
  { id: 'sexual_harassment', icon: Hand },
  { id: 'child_forced_marriage', icon: Scale },
  { id: 'online_harassment', icon: Smartphone },
  { id: 'other', icon: Sparkles },
];

const WHEN_OPTIONS: IncidentWhen[] = [
  'today',
  'recently',
  'earlier',
  'not_sure',
  'prefer_not_to_say',
];

const SAFETY_OPTIONS: SafetyStatus[] = [
  'safe_now',
  'unsafe_now',
  'not_sure',
  'prefer_not_to_say',
];

const SUPPORT_NEED_CARDS: Array<{ id: SupportNeed; icon: typeof Stethoscope }> = [
  { id: 'medical', icon: Stethoscope },
  { id: 'legal', icon: Gavel },
  { id: 'psychosocial', icon: Sparkles },
  { id: 'safe_accommodation', icon: HomeIcon },
  { id: 'reporting_guidance', icon: FileText },
  { id: 'someone_to_talk_to', icon: MessageCircle },
  { id: 'not_sure_yet', icon: ShieldCheck },
];

export default function ReportScreen() {
  const router = useRouter();
  const { settings, t, createReport } = useAppState();
  const lang = settings.language;

  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<IncidentCategory | undefined>(undefined);
  const [when, setWhen] = useState<IncidentWhen | undefined>(undefined);
  const [region, setRegion] = useState<string | undefined>(undefined);
  const [city, setCity] = useState('');
  const [locationDetails, setLocationDetails] = useState('');
  const [preferNotToSayLocation, setPreferNotToSayLocation] = useState(false);
  const [safetyStatus, setSafetyStatus] = useState<SafetyStatus | undefined>(undefined);
  const [supportNeeds, setSupportNeeds] = useState<SupportNeed[]>([]);
  const [additionalNote, setAdditionalNote] = useState('');
  const [attachments, setAttachments] = useState<ReportAttachment[]>([]);
  const [consentGiven, setConsentGiven] = useState(false);
  const [consentError, setConsentError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedReport, setSubmittedReport] = useState<IncidentReport | null>(null);

  const matchedServices = useMemo(() => {
    const needs = submittedReport?.supportNeeds ?? supportNeeds;
    const targetRegion = submittedReport?.region ?? region;
    return matchServicesForSupportNeeds(needs, targetRegion);
  }, [submittedReport, supportNeeds, region]);

  const toggleSupportNeed = (need: SupportNeed) => {
    setSupportNeeds((prev) =>
      prev.includes(need) ? prev.filter((item) => item !== need) : [...prev, need]
    );
  };

  const handlePickAttachment = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: false,
        multiple: false,
      });
      if (!result.canceled && result.assets?.[0]) {
        const asset = result.assets[0];
        setAttachments((prev) => [
          ...prev,
          {
            id: `att-${Date.now()}`,
            name: asset.name ?? 'attachment',
            uri: asset.uri,
            mimeType: asset.mimeType,
            size: asset.size,
          },
        ]);
      }
    } catch {
      // ignore cancelled picker
    }
  };

  const handleSubmit = async () => {
    if (!consentGiven) {
      setConsentError(t.report.consentRequiredError);
      return;
    }
    setConsentError('');
    setSubmitting(true);
    try {
      const record = await createReport({
        category,
        when,
        region,
        city,
        locationDetails,
        preferNotToSayLocation,
        safetyStatus,
        supportNeeds,
        additionalNote,
        attachments,
        consentGiven: true,
      });
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      }
      setSubmittedReport(record);
    } finally {
      setSubmitting(false);
    }
  };

  const resetWizard = () => {
    setSubmittedReport(null);
    setStep(1);
    setCategory(undefined);
    setWhen(undefined);
    setRegion(undefined);
    setCity('');
    setLocationDetails('');
    setPreferNotToSayLocation(false);
    setSafetyStatus(undefined);
    setSupportNeeds([]);
    setAdditionalNote('');
    setAttachments([]);
    setConsentGiven(false);
    setConsentError('');
  };

  if (submittedReport) {
    return (
      <SafeAreaView style={styles.safe}>
        <SafeHeader title={t.report.headerTitle} />
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={[styles.successCard, Shadows.card]}>
            <View style={styles.successIcon}>
              <CheckCircle2 size={32} color={Palette.sage} />
            </View>
            <View style={styles.protoTag}>
              <Text style={styles.protoTagText}>{t.common.prototypeBadge}</Text>
            </View>
            <Text
              style={[
                getScaledTextStyle(20, lang, settings.fontScale, 'bold'),
                { color: Palette.plum, textAlign: 'center', marginTop: Spacing.sm },
              ]}
            >
              {t.report.submittedTitle}
            </Text>
            <Text
              style={[
                getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
                { color: Palette.inkSecondary, textAlign: 'center', marginTop: Spacing.xs },
              ]}
            >
              {t.report.submittedSubtitle}
            </Text>

            <View style={styles.refBox}>
              <Text
                style={[
                  getScaledTextStyle(12, lang, settings.fontScale, 'semibold'),
                  { color: Palette.inkMuted },
                ]}
              >
                {t.report.referenceLabel}
              </Text>
              <Text style={styles.refCode}>{submittedReport.referenceNumber}</Text>
              <View style={styles.statusChip}>
                <Text
                  style={[
                    getScaledTextStyle(12, lang, settings.fontScale, 'bold'),
                    { color: Palette.plum },
                  ]}
                >
                  {t.report.statusLabel}: {t.profile.statuses[submittedReport.status]}
                </Text>
              </View>
            </View>

            <Text
              style={[
                getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                { color: Palette.plum, marginTop: Spacing.md, marginBottom: Spacing.xs },
              ]}
            >
              {t.report.selectedSupportHeader}
            </Text>
            <View style={styles.chipsWrap}>
              {submittedReport.supportNeeds.map((need) => (
                <View key={need} style={styles.needChipSelected}>
                  <Text
                    style={[
                      getScaledTextStyle(12, lang, settings.fontScale, 'semibold'),
                      { color: Palette.white },
                    ]}
                  >
                    {t.report.supportNeeds[need]}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.nextCard}>
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                { color: Palette.plum, marginBottom: Spacing.sm },
              ]}
            >
              {t.report.whatHappensNextTitle}
            </Text>
            {t.report.whatHappensNextSteps.map((line, i) => (
              <Text
                key={i}
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                  { color: Palette.inkSecondary, marginBottom: Spacing.xs },
                ]}
              >
                {i + 1}. {line}
              </Text>
            ))}
          </View>

          <Text
            style={[
              getScaledTextStyle(16, lang, settings.fontScale, 'bold'),
              { color: Palette.plum, marginTop: Spacing.xs },
            ]}
          >
            {t.report.matchedServicesTitle}
          </Text>
          {matchedServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}

          <View style={styles.actionStack}>
            <Pressable
              onPress={() => router.push('/(tabs)/profile')}
              style={styles.primaryBtn}
            >
              <Text
                style={[
                  getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                  { color: Palette.white },
                ]}
              >
                {t.report.viewMyReportsButton}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => router.push('/(tabs)/mimi')}
              style={styles.secondaryBtn}
            >
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'semibold'),
                  { color: Palette.plum },
                ]}
              >
                {t.report.askMimiButton}
              </Text>
            </Pressable>
            <Pressable onPress={resetWizard} style={styles.linkBtn}>
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'medium'),
                  { color: Palette.inkMuted },
                ]}
              >
                {t.report.newReportButton}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <SafeHeader title={t.report.headerTitle} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Honest Prototype Disclaimer Banner */}
        <View style={styles.prototypeBanner}>
          <AlertTriangle size={18} color={Palette.amber} />
          <View style={{ flex: 1 }}>
            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                { color: Palette.amber },
              ]}
            >
              {t.report.prototypeBannerTitle}
            </Text>
            <Text
              style={[
                getScaledTextStyle(12, lang, settings.fontScale, 'regular'),
                { color: Palette.inkSecondary, marginTop: 2 },
              ]}
            >
              {t.report.prototypeBannerBody}
            </Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressTop}>
            <Text
              style={[
                getScaledTextStyle(12, lang, settings.fontScale, 'bold'),
                { color: Palette.coralDark },
              ]}
            >
              {t.report.stepLabel} {step} / 7
            </Text>
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                { color: Palette.plum, flex: 1, textAlign: 'right' },
              ]}
            >
              {t.report.stepTitles[step - 1]}
            </Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${(step / 7) * 100}%` }]} />
          </View>
        </View>

        {/* STEP 1: WHAT HAPPENED */}
        {step === 1 && (
          <View style={styles.stepBody}>
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'medium'),
                { color: Palette.ink, marginBottom: Spacing.sm },
              ]}
            >
              {t.report.step1Prompt}
            </Text>
            <View style={styles.gridTwo}>
              {CATEGORY_CARDS.map((item) => {
                const Icon = item.icon;
                const active = category === item.id;
                return (
                  <Pressable
                    key={item.id}
                    onPress={() => setCategory(item.id)}
                    style={[
                      styles.categoryCard,
                      Shadows.card,
                      active && styles.optionActive,
                    ]}
                  >
                    <View
                      style={[
                        styles.catIconBox,
                        active && { backgroundColor: 'rgba(255,255,255,0.2)' },
                      ]}
                    >
                      <Icon size={22} color={active ? Palette.white : Palette.plum} />
                    </View>
                    <Text
                      style={[
                        getScaledTextStyle(13, lang, settings.fontScale, 'semibold'),
                        { color: active ? Palette.white : Palette.ink },
                      ]}
                    >
                      {t.report.categories[item.id]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}

        {/* STEP 2: WHEN DID IT HAPPEN */}
        {step === 2 && (
          <View style={styles.stepBody}>
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'medium'),
                { color: Palette.ink, marginBottom: Spacing.sm },
              ]}
            >
              {t.report.step2Prompt}
            </Text>
            {WHEN_OPTIONS.map((opt) => {
              const active = when === opt;
              return (
                <Pressable
                  key={opt}
                  onPress={() => setWhen(opt)}
                  style={[styles.listOption, active && styles.optionActive]}
                >
                  <Clock size={18} color={active ? Palette.white : Palette.plum} />
                  <Text
                    style={[
                      getScaledTextStyle(15, lang, settings.fontScale, 'semibold'),
                      { color: active ? Palette.white : Palette.ink, flex: 1 },
                    ]}
                  >
                    {t.report.whenOptions[opt]}
                  </Text>
                  {active && <Check size={18} color={Palette.white} />}
                </Pressable>
              );
            })}
          </View>
        )}

        {/* STEP 3: WHERE DID IT HAPPEN (NO GPS) */}
        {step === 3 && (
          <View style={styles.stepBody}>
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'medium'),
                { color: Palette.ink },
              ]}
            >
              {t.report.step3Prompt}
            </Text>

            <View style={styles.noGpsPill}>
              <Lock size={14} color={Palette.sage} />
              <Text
                style={[
                  getScaledTextStyle(12, lang, settings.fontScale, 'semibold'),
                  { color: Palette.sage, flex: 1 },
                ]}
              >
                {t.report.noGpsNotice}
              </Text>
            </View>

            <Pressable
              onPress={() => setPreferNotToSayLocation((v) => !v)}
              style={[
                styles.listOption,
                preferNotToSayLocation && styles.optionActive,
              ]}
            >
              <MapPin
                size={18}
                color={preferNotToSayLocation ? Palette.white : Palette.plum}
              />
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'semibold'),
                  {
                    color: preferNotToSayLocation ? Palette.white : Palette.ink,
                    flex: 1,
                  },
                ]}
              >
                {t.common.preferNotToSay}
              </Text>
              {preferNotToSayLocation && <Check size={18} color={Palette.white} />}
            </Pressable>

            {!preferNotToSayLocation && (
              <>
                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                    { color: Palette.plum, marginTop: Spacing.sm },
                  ]}
                >
                  {t.report.regionLabel}
                </Text>
                <View style={styles.chipsWrap}>
                  {ETHIOPIA_REGIONS.map((reg) => {
                    const active = region === reg.label.en;
                    return (
                      <Pressable
                        key={reg.id}
                        onPress={() => setRegion(reg.label.en)}
                        style={[styles.regionChip, active && styles.regionChipActive]}
                      >
                        <Text
                          style={[
                            getScaledTextStyle(12, lang, settings.fontScale, 'semibold'),
                            { color: active ? Palette.white : Palette.plum },
                          ]}
                        >
                          {reg.label[lang]}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                    { color: Palette.plum, marginTop: Spacing.md },
                  ]}
                >
                  {t.report.cityLabel}
                </Text>
                <SafeTextInput
                  value={city}
                  onChangeText={setCity}
                  placeholder={t.report.cityPlaceholder}
                  style={styles.inputBox}
                />

                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                    { color: Palette.plum, marginTop: Spacing.md },
                  ]}
                >
                  {t.report.locationDetailsLabel}
                </Text>
                <SafeTextInput
                  value={locationDetails}
                  onChangeText={setLocationDetails}
                  placeholder={t.report.locationDetailsPlaceholder}
                  style={styles.inputBox}
                />
              </>
            )}
          </View>
        )}

        {/* STEP 4: CURRENT SAFETY CHECK */}
        {step === 4 && (
          <View style={styles.stepBody}>
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'medium'),
                { color: Palette.ink, marginBottom: Spacing.sm },
              ]}
            >
              {t.report.step4Prompt}
            </Text>

            {SAFETY_OPTIONS.map((opt) => {
              const active = safetyStatus === opt;
              const isDangerOpt = opt === 'unsafe_now';
              return (
                <Pressable
                  key={opt}
                  onPress={() => setSafetyStatus(opt)}
                  style={[
                    styles.listOption,
                    isDangerOpt && !active && { borderColor: Palette.coral },
                    active && (isDangerOpt ? styles.optionDanger : styles.optionActive),
                  ]}
                >
                  <ShieldAlert
                    size={18}
                    color={
                      active
                        ? Palette.white
                        : isDangerOpt
                          ? Palette.coralDark
                          : Palette.plum
                    }
                  />
                  <Text
                    style={[
                      getScaledTextStyle(14, lang, settings.fontScale, 'semibold'),
                      { color: active ? Palette.white : Palette.ink, flex: 1 },
                    ]}
                  >
                    {t.report.safetyOptions[opt]}
                  </Text>
                </Pressable>
              );
            })}

            {(safetyStatus === 'unsafe_now' || safetyStatus === 'not_sure') && (
              <View style={styles.urgentBox}>
                <Text
                  style={[
                    getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                    { color: Palette.coralDark },
                  ]}
                >
                  {t.report.urgentSafetyTitle}
                </Text>
                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                    { color: Palette.ink, marginTop: 4 },
                  ]}
                >
                  {t.report.urgentSafetyBody}
                </Text>
                <View style={styles.urgentCallsRow}>
                  {['991', '907', '6388', '7711'].map((num) => (
                    <Pressable
                      key={num}
                      onPress={() => Linking.openURL(`tel:${num}`).catch(() => {})}
                      style={styles.urgentCallPill}
                    >
                      <Phone size={13} color={Palette.white} />
                      <Text style={{ color: Palette.white, fontWeight: '700', fontSize: 13 }}>
                        {num}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}
          </View>
        )}

        {/* STEP 5: SUPPORT NEEDED */}
        {step === 5 && (
          <View style={styles.stepBody}>
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'medium'),
                { color: Palette.ink, marginBottom: Spacing.sm },
              ]}
            >
              {t.report.step5Prompt}
            </Text>
            {SUPPORT_NEED_CARDS.map((item) => {
              const Icon = item.icon;
              const active = supportNeeds.includes(item.id);
              return (
                <Pressable
                  key={item.id}
                  onPress={() => toggleSupportNeed(item.id)}
                  style={[styles.listOption, active && styles.optionActive]}
                >
                  <Icon size={18} color={active ? Palette.white : Palette.plum} />
                  <Text
                    style={[
                      getScaledTextStyle(15, lang, settings.fontScale, 'semibold'),
                      { color: active ? Palette.white : Palette.ink, flex: 1 },
                    ]}
                  >
                    {t.report.supportNeeds[item.id]}
                  </Text>
                  {active && <Check size={18} color={Palette.white} />}
                </Pressable>
              );
            })}
          </View>
        )}

        {/* STEP 6: ADDITIONAL INFORMATION */}
        {step === 6 && (
          <View style={styles.stepBody}>
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'medium'),
                { color: Palette.ink },
              ]}
            >
              {t.report.step6Prompt}
            </Text>

            <View style={styles.privacyWarningBox}>
              <AlertTriangle size={17} color={Palette.coralDark} />
              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                    { color: Palette.coralDark },
                  ]}
                >
                  {t.report.sharedDeviceWarningTitle}
                </Text>
                <Text
                  style={[
                    getScaledTextStyle(12, lang, settings.fontScale, 'regular'),
                    { color: Palette.inkSecondary, marginTop: 2 },
                  ]}
                >
                  {t.report.sharedDeviceWarningBody}
                </Text>
              </View>
            </View>

            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                { color: Palette.plum },
              ]}
            >
              {t.report.noteLabel}
            </Text>
            <SafeTextInput
              value={additionalNote}
              onChangeText={setAdditionalNote}
              placeholder={t.report.notePlaceholder}
              multiline
              numberOfLines={4}
              style={[styles.inputBox, styles.textarea]}
            />

            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                { color: Palette.plum, marginTop: Spacing.sm },
              ]}
            >
              {t.report.attachmentsLabel}
            </Text>
            <Pressable onPress={handlePickAttachment} style={styles.attachBtn}>
              <Paperclip size={16} color={Palette.plum} />
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'semibold'),
                  { color: Palette.plum },
                ]}
              >
                {t.report.addAttachmentButton}
              </Text>
            </Pressable>

            {attachments.map((att) => (
              <View key={att.id} style={styles.attachmentRow}>
                <FileText size={16} color={Palette.plum} />
                <Text numberOfLines={1} style={{ flex: 1, color: Palette.ink, fontSize: 13 }}>
                  {att.name}
                </Text>
                <Pressable
                  onPress={() =>
                    setAttachments((prev) => prev.filter((item) => item.id !== att.id))
                  }
                >
                  <Trash2 size={16} color={Palette.coralDark} />
                </Pressable>
              </View>
            ))}
          </View>
        )}

        {/* STEP 7: REVIEW & CONSENT */}
        {step === 7 && (
          <View style={styles.stepBody}>
            <Text
              style={[
                getScaledTextStyle(18, lang, settings.fontScale, 'bold'),
                { color: Palette.plum },
              ]}
            >
              {t.report.step7Title}
            </Text>
            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                { color: Palette.inkSecondary },
              ]}
            >
              {t.report.step7Subtitle}
            </Text>

            <View style={[styles.reviewCard, Shadows.card]}>
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum, marginBottom: Spacing.sm },
                ]}
              >
                {t.report.storedFieldsHeader}
              </Text>

              <Text style={styles.reviewItem}>
                • {t.report.stepTitles[0]}:{' '}
                {category ? t.report.categories[category] : t.common.preferNotToSay}
              </Text>
              <Text style={styles.reviewItem}>
                • {t.report.stepTitles[1]}:{' '}
                {when ? t.report.whenOptions[when] : t.common.preferNotToSay}
              </Text>
              <Text style={styles.reviewItem}>
                • {t.report.stepTitles[2]}:{' '}
                {preferNotToSayLocation
                  ? t.common.preferNotToSay
                  : [region, city].filter(Boolean).join(' • ') || t.common.preferNotToSay}
              </Text>
              <Text style={styles.reviewItem}>
                • {t.report.stepTitles[3]}:{' '}
                {safetyStatus ? t.report.safetyOptions[safetyStatus] : t.common.preferNotToSay}
              </Text>
              <Text style={styles.reviewItem}>
                • {t.report.stepTitles[4]}:{' '}
                {supportNeeds.length > 0
                  ? supportNeeds.map((n) => t.report.supportNeeds[n]).join(', ')
                  : t.report.supportNeeds.not_sure_yet}
              </Text>
              {Boolean(additionalNote.trim()) && (
                <Text style={styles.reviewItem}>
                  • {t.report.noteLabel}: {additionalNote.trim()}
                </Text>
              )}
              {attachments.length > 0 && (
                <Text style={styles.reviewItem}>
                  • {t.report.attachmentsLabel}: {attachments.length}
                </Text>
              )}
            </View>

            <View style={styles.accessCard}>
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum },
                ]}
              >
                {t.report.whoCanAccessHeader}
              </Text>
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                  { color: Palette.inkSecondary, marginTop: 4 },
                ]}
              >
                {t.report.whoCanAccessBody}
              </Text>
            </View>

            <Pressable
              onPress={() => {
                setConsentError('');
                setConsentGiven((v) => !v);
              }}
              style={styles.consentRow}
            >
              <View style={[styles.checkbox, consentGiven && styles.checkboxChecked]}>
                {consentGiven && <Check size={14} color={Palette.white} />}
              </View>
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'medium'),
                  { color: Palette.ink, flex: 1 },
                ]}
              >
                {t.report.consentCheckboxLabel}
              </Text>
            </Pressable>

            {Boolean(consentError) && (
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'semibold'),
                  { color: Palette.danger },
                ]}
              >
                {consentError}
              </Text>
            )}
          </View>
        )}

        {/* Footer Navigation Buttons */}
        <View style={styles.navFooter}>
          {step > 1 ? (
            <Pressable
              onPress={() => setStep((s) => Math.max(1, s - 1))}
              style={styles.backBtn}
            >
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'semibold'),
                  { color: Palette.plum },
                ]}
              >
                {t.common.back}
              </Text>
            </Pressable>
          ) : (
            <View style={{ flex: 1 }} />
          )}

          {step < 7 ? (
            <Pressable
              onPress={() => setStep((s) => Math.min(7, s + 1))}
              style={styles.nextBtn}
            >
              <Text
                style={[
                  getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                  { color: Palette.white },
                ]}
              >
                {t.common.next}
              </Text>
              <ChevronRight size={18} color={Palette.white} />
            </Pressable>
          ) : (
            <Pressable
              disabled={submitting}
              onPress={handleSubmit}
              style={[styles.nextBtn, { backgroundColor: Palette.coralDark }]}
            >
              <Text
                style={[
                  getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                  { color: Palette.white },
                ]}
              >
                {t.report.submitButton}
              </Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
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
    gap: Spacing.md,
    paddingBottom: Spacing.xxxl,
  },
  prototypeBanner: {
    flexDirection: 'row',
    gap: Spacing.sm,
    backgroundColor: Palette.amberSoft,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: '#F3D6A4',
  },
  progressSection: {
    gap: Spacing.xs,
  },
  progressTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  progressTrack: {
    height: 7,
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Palette.plum,
    borderRadius: Radii.pill,
  },
  stepBody: {
    gap: Spacing.sm + 2,
    marginTop: Spacing.xs,
  },
  gridTwo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  categoryCard: {
    width: '48%',
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    borderColor: Palette.border,
    gap: Spacing.sm,
  },
  catIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Palette.lavenderSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionActive: {
    backgroundColor: Palette.plum,
    borderColor: Palette.plum,
  },
  optionDanger: {
    backgroundColor: Palette.coralDark,
    borderColor: Palette.coralDark,
  },
  listOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  noGpsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Palette.sageSoft,
    borderRadius: Radii.md,
    padding: Spacing.sm + 2,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
  },
  regionChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.pill,
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  regionChipActive: {
    backgroundColor: Palette.plum,
    borderColor: Palette.plum,
  },
  inputBox: {
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
  },
  textarea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  urgentBox: {
    backgroundColor: Palette.coralSoft,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: '#F1C5C0',
    marginTop: Spacing.xs,
  },
  urgentCallsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  urgentCallPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Palette.coralDark,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.pill,
  },
  privacyWarningBox: {
    flexDirection: 'row',
    gap: Spacing.sm,
    backgroundColor: Palette.coralSoft,
    borderRadius: Radii.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: '#F1C5C0',
  },
  attachBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  attachmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Palette.white,
    padding: Spacing.sm + 2,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  reviewCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.border,
    gap: 6,
  },
  reviewItem: {
    fontSize: 13,
    color: Palette.inkSecondary,
    lineHeight: 20,
  },
  accessCard: {
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.lg,
    padding: Spacing.md + 2,
  },
  consentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Palette.plum,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Palette.plum,
  },
  navFooter: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  backBtn: {
    flex: 1,
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md + 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  nextBtn: {
    flex: 2,
    backgroundColor: Palette.plum,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md + 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  successCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Palette.border,
    alignItems: 'center',
  },
  successIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Palette.sageSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  protoTag: {
    backgroundColor: Palette.amberSoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    marginTop: Spacing.sm,
  },
  protoTagText: {
    color: Palette.amber,
    fontSize: 11,
    fontWeight: '700',
  },
  refBox: {
    width: '100%',
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  refCode: {
    fontSize: 20,
    fontWeight: '700',
    color: Palette.plum,
    letterSpacing: 1,
    marginTop: 4,
  },
  statusChip: {
    backgroundColor: Palette.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    marginTop: Spacing.sm,
  },
  needChipSelected: {
    backgroundColor: Palette.plum,
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  nextCard: {
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
  },
  actionStack: {
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  primaryBtn: {
    backgroundColor: Palette.plum,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md + 2,
    alignItems: 'center',
  },
  secondaryBtn: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md + 2,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  linkBtn: {
    paddingVertical: Spacing.sm,
    alignItems: 'center',
  },
});
