import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react-native';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeHeader } from '@/components/common/SafeHeader';
import { ServiceCard } from '@/components/common/ServiceCard';
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { getAdjacentLessons, getLessonById } from '@/data/lessons';
import { useAppState } from '@/hooks/useAppState';
import { getServicesByIds } from '@/services/support/directoryService';

export default function LessonDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { settings, t, offlineLessonIds, saveLessonOffline } = useAppState();
  const lang = settings.language;

  const [isSpeaking, setIsSpeaking] = useState(false);

  const lesson = useMemo(() => getLessonById(id ?? ''), [id]);
  const adjacent = useMemo(() => getAdjacentLessons(id ?? ''), [id]);

  useEffect(() => {
    return () => {
      try {
        Speech.stop();
      } catch {
        // ignore
      }
    };
  }, [id]);

  if (!lesson) {
    return (
      <SafeAreaView style={styles.safe}>
        <SafeHeader title={t.learn.title} showBack onBack={() => router.back()} />
        <View style={styles.centerFallback}>
          <Text
            style={[
              getScaledTextStyle(15, lang, settings.fontScale, 'medium'),
              { color: Palette.inkMuted },
            ]}
          >
            {t.learn.noLessonsFound}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const localized = lesson.content[lang];
  const isOfflineSaved = offlineLessonIds.includes(lesson.id);
  const relatedServices = getServicesByIds(lesson.relatedServiceIds);

  const toggleReadAloud = async () => {
    if (isSpeaking) {
      await Speech.stop();
      setIsSpeaking(false);
      return;
    }

    const fullSpeechText = [
      localized.title,
      localized.simpleExplanation,
      ...localized.importantToKnow,
      ...localized.practicalGuidance,
      localized.ethiopianContext,
    ].join('. ');

    const speechLang = lang === 'am' ? 'am-ET' : lang === 'om' ? 'om-ET' : 'en-US';
    setIsSpeaking(true);
    try {
      Speech.speak(fullSpeechText, {
        language: speechLang,
        rate: 0.94,
        onDone: () => setIsSpeaking(false),
        onStopped: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false),
      });
    } catch {
      setIsSpeaking(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <SafeHeader
        title={t.learn.title}
        showBack
        onBack={() => {
          Speech.stop();
          router.back();
        }}
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <View style={[styles.heroCard, Shadows.card]}>
          <View style={styles.badgesRow}>
            <View style={styles.verifiedBadge}>
              <ShieldCheck size={13} color={Palette.sage} />
              <Text style={{ fontSize: 11, fontWeight: '700', color: Palette.sage }}>
                {t.learn.lastVerifiedPrefix} {lesson.lastVerifiedDate}
              </Text>
            </View>
            <Pressable
              onPress={() => saveLessonOffline(lesson.id)}
              style={[styles.offlinePill, isOfflineSaved && styles.offlinePillDone]}
            >
              {isOfflineSaved ? (
                <CheckCircle2 size={13} color={Palette.sage} />
              ) : (
                <Download size={13} color={Palette.plum} />
              )}
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: '700',
                  color: isOfflineSaved ? Palette.sage : Palette.plum,
                }}
              >
                {isOfflineSaved ? t.learn.offlineSavedBadge : t.learn.saveOfflineButton}
              </Text>
            </Pressable>
          </View>

          <Text
            style={[
              getScaledTextStyle(22, lang, settings.fontScale, 'bold'),
              { color: Palette.plum, marginTop: Spacing.sm },
            ]}
          >
            {localized.title}
          </Text>
          <Text
            style={[
              getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
              { color: Palette.inkSecondary, marginTop: Spacing.xs },
            ]}
          >
            {localized.subtitle}
          </Text>

          <Text style={styles.sourceMeta}>
            {lesson.verifiedSource} • {lesson.readTimeMinutes} {t.learn.readTimeSuffix}
          </Text>

          <Pressable
            onPress={toggleReadAloud}
            style={[styles.ttsBtn, isSpeaking && styles.ttsBtnActive]}
          >
            {isSpeaking ? (
              <VolumeX size={16} color={Palette.white} />
            ) : (
              <Volume2 size={16} color={Palette.plum} />
            )}
            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                { color: isSpeaking ? Palette.white : Palette.plum },
              ]}
            >
              {isSpeaking ? t.learn.stopReadingButton : t.learn.readAloudButton}
            </Text>
          </Pressable>
        </View>

        {/* Section 1: Simple Explanation */}
        <View style={[styles.sectionCard, Shadows.card]}>
          <View style={styles.sectionHeader}>
            <BookOpen size={17} color={Palette.plum} />
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                { color: Palette.plum },
              ]}
            >
              {t.learn.sections.simpleExplanation}
            </Text>
          </View>
          <Text
            style={[
              getScaledTextStyle(15, lang, settings.fontScale, 'regular'),
              { color: Palette.ink, marginTop: Spacing.sm },
            ]}
          >
            {localized.simpleExplanation}
          </Text>
        </View>

        {/* Section 2: Important Things to Know */}
        <View style={[styles.sectionCard, Shadows.card]}>
          <Text
            style={[
              getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
              { color: Palette.plum, marginBottom: Spacing.sm },
            ]}
          >
            {t.learn.sections.importantToKnow}
          </Text>
          {localized.importantToKnow.map((point, idx) => (
            <View key={idx} style={styles.bulletRow}>
              <View style={styles.bulletDot} />
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
                  { color: Palette.ink, flex: 1 },
                ]}
              >
                {point}
              </Text>
            </View>
          ))}
        </View>

        {/* Section 3: Practical Guidance */}
        <View style={[styles.sectionCard, Shadows.card]}>
          <Text
            style={[
              getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
              { color: Palette.plum, marginBottom: Spacing.sm },
            ]}
          >
            {t.learn.sections.practicalGuidance}
          </Text>
          {localized.practicalGuidance.map((step, idx) => (
            <View key={idx} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={{ color: Palette.white, fontSize: 12, fontWeight: '700' }}>
                  {idx + 1}
                </Text>
              </View>
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
                  { color: Palette.ink, flex: 1 },
                ]}
              >
                {step}
              </Text>
            </View>
          ))}
        </View>

        {/* Section 4: Relevant Ethiopian Context */}
        <View style={styles.contextCard}>
          <Text
            style={[
              getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
              { color: Palette.plum, marginBottom: Spacing.xs },
            ]}
          >
            {t.learn.sections.ethiopianContext}
          </Text>
          <Text
            style={[
              getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
              { color: Palette.inkSecondary },
            ]}
          >
            {localized.ethiopianContext}
          </Text>
        </View>

        {/* Section 5: Further Support */}
        <View style={styles.supportSection}>
          <Text
            style={[
              getScaledTextStyle(16, lang, settings.fontScale, 'bold'),
              { color: Palette.plum },
            ]}
          >
            {t.learn.sections.furtherSupport}
          </Text>
          <View style={styles.supportBulletBox}>
            {localized.furtherSupport.map((item, idx) => (
              <Text
                key={idx}
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'semibold'),
                  { color: Palette.plum },
                ]}
              >
                • {item}
              </Text>
            ))}
          </View>
          {relatedServices.map((srv) => (
            <ServiceCard key={srv.id} service={srv} />
          ))}
        </View>

        {/* Previous / Next Navigation */}
        <View style={styles.prevNextRow}>
          {adjacent.prev ? (
            <Pressable
              onPress={() => router.replace(`/learn/${adjacent.prev?.id}` as never)}
              style={styles.navCard}
            >
              <ArrowLeft size={16} color={Palette.plum} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 11, color: Palette.inkMuted }}>
                  {t.learn.previousLesson}
                </Text>
                <Text
                  numberOfLines={1}
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                    { color: Palette.plum },
                  ]}
                >
                  {adjacent.prev.content[lang].title}
                </Text>
              </View>
            </Pressable>
          ) : (
            <View style={{ flex: 1 }} />
          )}

          {adjacent.next && (
            <Pressable
              onPress={() => router.replace(`/learn/${adjacent.next?.id}` as never)}
              style={styles.navCard}
            >
              <View style={{ flex: 1, alignItems: 'flex-end' }}>
                <Text style={{ fontSize: 11, color: Palette.inkMuted }}>
                  {t.learn.nextLesson}
                </Text>
                <Text
                  numberOfLines={1}
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                    { color: Palette.plum },
                  ]}
                >
                  {adjacent.next.content[lang].title}
                </Text>
              </View>
              <ArrowRight size={16} color={Palette.plum} />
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
  centerFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  scroll: {
    padding: Spacing.lg,
    gap: Spacing.md,
    paddingBottom: Spacing.xxxl,
  },
  heroCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: Spacing.xs,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Palette.sageSoft,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  offlinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Palette.lavenderSoft,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  offlinePillDone: {
    backgroundColor: Palette.sageSoft,
  },
  sourceMeta: {
    fontSize: 12,
    color: Palette.inkMuted,
    marginTop: Spacing.sm,
  },
  ttsBtn: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Palette.lavenderSoft,
    paddingVertical: Spacing.sm + 3,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  ttsBtnActive: {
    backgroundColor: Palette.plum,
    borderColor: Palette.plum,
  },
  sectionCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm + 2,
    marginBottom: Spacing.sm,
  },
  bulletDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Palette.coralDark,
    marginTop: 8,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm + 2,
    marginBottom: Spacing.sm + 2,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Palette.plum,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  contextCard: {
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  supportSection: {
    gap: Spacing.sm,
  },
  supportBulletBox: {
    backgroundColor: Palette.coralSoft,
    borderRadius: Radii.md,
    padding: Spacing.md,
    gap: 4,
  },
  prevNextRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  navCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Palette.border,
  },
});
