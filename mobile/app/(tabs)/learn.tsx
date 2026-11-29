import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Activity,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Download,
  Gavel,
  Globe,
  Hand,
  Heart,
  HeartHandshake,
  Home as HomeIcon,
  MessageCircleHeart,
  Scale,
  Search,
  Shield,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Stethoscope,
  Users,
  UsersRound,
} from 'lucide-react-native';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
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
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import {
  ALL_LESSONS,
  COMMUNITY_AWARENESS_LESSONS,
  CORE_LESSONS,
} from '@/data/lessons';
import { useAppState } from '@/hooks/useAppState';
import { filterVerifiedServices } from '@/services/support/directoryService';
import type { Lesson } from '@/types';

const ICON_MAP: Record<string, typeof BookOpen> = {
  ShieldAlert,
  HeartHandshake,
  Home: HomeIcon,
  Activity,
  MessageCircleHeart,
  Hand,
  Scale,
  Smartphone,
  CheckCircle2,
  BookOpenCheck,
  Stethoscope,
  Gavel,
  Sparkles,
  ClipboardList,
  Heart,
  Users,
  Shield,
  UsersRound,
  Globe,
};

type LearnTabMode = 'categories' | 'awareness' | 'directory';

export default function LearnScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ tab?: string }>();
  const { settings, t, offlineLessonIds, saveAllLessonsOffline } = useAppState();
  const lang = settings.language;

  const [activeTab, setActiveTab] = useState<LearnTabMode>('categories');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (params.tab === 'directory' || params.tab === 'awareness' || params.tab === 'categories') {
      setActiveTab(params.tab);
    }
  }, [params.tab]);

  const allSavedOffline = offlineLessonIds.length >= ALL_LESSONS.length;

  const filteredLessons = useMemo(() => {
    const source: Lesson[] =
      activeTab === 'awareness' ? COMMUNITY_AWARENESS_LESSONS : CORE_LESSONS;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return source;
    return source.filter((lesson) => {
      const c = lesson.content[lang];
      const hay = `${c.title} ${c.subtitle} ${c.simpleExplanation} ${lesson.content.en.title}`.toLowerCase();
      return hay.includes(q);
    });
  }, [activeTab, searchQuery, lang]);

  const filteredServices = useMemo(
    () => filterVerifiedServices({ query: searchQuery, language: lang }),
    [searchQuery, lang]
  );

  const getToneColors = (tone: Lesson['accentTone']) => {
    switch (tone) {
      case 'coral':
        return { bg: Palette.coralSoft, icon: Palette.coralDark };
      case 'sage':
        return { bg: Palette.sageSoft, icon: Palette.sage };
      case 'lavender':
        return { bg: Palette.lavenderSoft, icon: Palette.lavender };
      default:
        return { bg: Palette.lavenderSoft, icon: Palette.plum };
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <SafeHeader title={t.learn.title} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {!settings.lowBandwidth && (
          <View style={[styles.bannerCard, Shadows.card]}>
            <Image
              source={require('../../assets/images/learn-haven.jpg')}
              style={styles.bannerImage}
              resizeMode="cover"
            />
            <View style={styles.bannerOverlay}>
              <Text
                style={[
                  getScaledTextStyle(18, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum },
                ]}
              >
                {t.learn.title}
              </Text>
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                  { color: Palette.inkSecondary, marginTop: 2 },
                ]}
              >
                {t.learn.subtitle}
              </Text>
            </View>
          </View>
        )}

        {/* Search Input */}
        <View style={styles.searchBox}>
          <Search size={18} color={Palette.inkMuted} />
          <SafeTextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={t.common.searchPlaceholder}
            style={{ flex: 1, paddingVertical: 4 }}
          />
        </View>

        {/* Sub-Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsRow}>
          <Pressable
            onPress={() => setActiveTab('categories')}
            style={[styles.tabPill, activeTab === 'categories' && styles.tabPillActive]}
          >
            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                { color: activeTab === 'categories' ? Palette.white : Palette.plum },
              ]}
            >
              {t.learn.categoriesTab}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('awareness')}
            style={[styles.tabPill, activeTab === 'awareness' && styles.tabPillActive]}
          >
            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                { color: activeTab === 'awareness' ? Palette.white : Palette.plum },
              ]}
            >
              {t.learn.awarenessTab}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('directory')}
            style={[styles.tabPill, activeTab === 'directory' && styles.tabPillActive]}
          >
            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                { color: activeTab === 'directory' ? Palette.white : Palette.plum },
              ]}
            >
              {t.learn.directoryTab}
            </Text>
          </Pressable>
        </ScrollView>

        {activeTab !== 'directory' ? (
          <>
            {/* Offline Download Bar */}
            <Pressable
              onPress={saveAllLessonsOffline}
              style={[styles.offlineBar, allSavedOffline && styles.offlineBarDone]}
            >
              {allSavedOffline ? (
                <CheckCircle2 size={16} color={Palette.sage} />
              ) : (
                <Download size={16} color={Palette.plum} />
              )}
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'semibold'),
                  { color: allSavedOffline ? Palette.sage : Palette.plum },
                ]}
              >
                {allSavedOffline ? t.learn.allDownloadedBadge : t.learn.downloadAllButton}
              </Text>
            </Pressable>

            {filteredLessons.length === 0 ? (
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
                  { color: Palette.inkMuted, textAlign: 'center', marginTop: Spacing.xl },
                ]}
              >
                {t.learn.noLessonsFound}
              </Text>
            ) : (
              filteredLessons.map((lesson) => {
                const IconComp = ICON_MAP[lesson.iconName] ?? BookOpen;
                const tone = getToneColors(lesson.accentTone);
                const localized = lesson.content[lang];
                const isOfflineSaved = offlineLessonIds.includes(lesson.id);

                return (
                  <Pressable
                    key={lesson.id}
                    onPress={() => router.push(`/learn/${lesson.id}` as never)}
                    style={({ pressed }) => [
                      styles.lessonCard,
                      Shadows.card,
                      pressed && { opacity: 0.92 },
                    ]}
                  >
                    <View style={[styles.lessonIconBox, { backgroundColor: tone.bg }]}>
                      <IconComp size={22} color={tone.icon} />
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text
                        style={[
                          getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                          { color: Palette.plum },
                        ]}
                      >
                        {localized.title}
                      </Text>
                      <Text
                        numberOfLines={2}
                        style={[
                          getScaledTextStyle(12, lang, settings.fontScale, 'regular'),
                          { color: Palette.inkSecondary, marginTop: 2 },
                        ]}
                      >
                        {localized.subtitle}
                      </Text>

                      <View style={styles.lessonMetaRow}>
                        <Text style={styles.metaText}>
                          {lesson.readTimeMinutes} {t.learn.readTimeSuffix}
                        </Text>
                        <Text style={styles.metaText}>
                          • {t.learn.lastVerifiedPrefix} {lesson.lastVerifiedDate}
                        </Text>
                        {isOfflineSaved && (
                          <View style={styles.savedMiniPill}>
                            <Text style={{ fontSize: 10, fontWeight: '700', color: Palette.sage }}>
                              {t.learn.offlineSavedBadge}
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>

                    <ChevronRight size={18} color={Palette.inkMuted} />
                  </Pressable>
                );
              })
            )}
          </>
        ) : (
          <View>
            <View style={styles.directoryInfoBox}>
              <Text
                style={[
                  getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                  { color: Palette.inkSecondary },
                ]}
              >
                {t.learn.directoryIntro}
              </Text>
            </View>
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </View>
        )}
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
  bannerCard: {
    borderRadius: Radii.xl,
    overflow: 'hidden',
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  bannerImage: {
    width: '100%',
    height: 120,
  },
  bannerOverlay: {
    padding: Spacing.md + 2,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  tabsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingVertical: 2,
  },
  tabPill: {
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm + 1,
    borderRadius: Radii.pill,
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  tabPillActive: {
    backgroundColor: Palette.plum,
    borderColor: Palette.plum,
  },
  offlineBar: {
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
  offlineBarDone: {
    backgroundColor: Palette.sageSoft,
    borderColor: '#C5E1D8',
  },
  lessonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  lessonIconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  metaText: {
    fontSize: 11,
    color: Palette.inkMuted,
  },
  savedMiniPill: {
    backgroundColor: Palette.sageSoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  directoryInfoBox: {
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
});
