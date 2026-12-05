import { useRouter } from 'expo-router';
import {
  BookOpen,
  FilePlus2,
  Home as HomeIcon,
  Mic,
  UserRound,
} from 'lucide-react-native';
import React from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeHeader } from '@/components/common/SafeHeader';
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';

export default function HomeScreen() {
  const router = useRouter();
  const { settings, t } = useAppState();
  const lang = settings.language;

  return (
    <SafeAreaView style={styles.safe}>
      <SafeHeader showBrand />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Navigation Row: Profile icon on left + Home beside it */}
        <View style={styles.topNavRow}>
          <Pressable
            onPress={() => router.push('/(tabs)/profile')}
            style={({ pressed }) => [styles.topNavPill, pressed && { opacity: 0.8 }]}
          >
            <View style={styles.profileCircle}>
              <UserRound size={18} color={Palette.plum} />
            </View>
            <Text
              style={[
                getScaledTextStyle(14, lang, settings.fontScale, 'semibold'),
                { color: Palette.plum },
              ]}
            >
              {t.tabs.profile}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.replace('/(tabs)')}
            style={({ pressed }) => [styles.topNavHomePill, pressed && { opacity: 0.85 }]}
          >
            <HomeIcon size={17} color={Palette.white} />
            <Text
              style={[
                getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                { color: Palette.white },
              ]}
            >
              {t.tabs.home}
            </Text>
          </Pressable>
        </View>

        {/* Peaceful Welcome Heading */}
        <View style={styles.introBox}>
          <Text
            style={[
              getScaledTextStyle(22, lang, settings.fontScale, 'bold'),
              { color: Palette.plum },
            ]}
          >
            {t.brand.name}
          </Text>
          <Text
            style={[
              getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
              { color: Palette.inkSecondary, marginTop: 4 },
            ]}
          >
            {t.brand.tagline}
          </Text>
        </View>

        {/* Middle Section: Two large, rounded, side-by-side action buttons (REPORT & TALK TO US) */}
        <View style={styles.sideBySideRow}>
          <Pressable
            onPress={() => router.push('/(tabs)/report')}
            style={({ pressed }) => [
              styles.halfCard,
              styles.reportCard,
              Shadows.card,
              pressed && { transform: [{ scale: 0.98 }], opacity: 0.92 },
            ]}
          >
            <View style={[styles.bigIconCircle, { backgroundColor: Palette.plum }]}>
              <FilePlus2 size={28} color={Palette.white} />
            </View>
            <Text
              style={[
                getScaledTextStyle(17, lang, settings.fontScale, 'bold'),
                { color: Palette.plum, textAlign: 'center' },
              ]}
            >
              {t.home.cards.reportTitle}
            </Text>
            <Text
              style={[
                getScaledTextStyle(12, lang, settings.fontScale, 'regular'),
                { color: Palette.inkSecondary, textAlign: 'center' },
              ]}
            >
              {t.home.cards.reportSubtitle}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/(tabs)/mimi')}
            style={({ pressed }) => [
              styles.halfCard,
              styles.talkCard,
              Shadows.card,
              pressed && { transform: [{ scale: 0.98 }], opacity: 0.92 },
            ]}
          >
            <View style={[styles.bigIconCircle, { backgroundColor: Palette.coralDark }]}>
              <Mic size={28} color={Palette.white} />
            </View>
            <Text
              style={[
                getScaledTextStyle(17, lang, settings.fontScale, 'bold'),
                { color: Palette.plum, textAlign: 'center' },
              ]}
            >
              {t.home.cards.mimiTitle}
            </Text>
            <Text
              style={[
                getScaledTextStyle(12, lang, settings.fontScale, 'regular'),
                { color: Palette.inkSecondary, textAlign: 'center' },
              ]}
            >
              {t.home.cards.mimiSubtitle}
            </Text>
          </Pressable>
        </View>

        {/* Bottom Section: One large, prominent LEARN ABOUT GBV button */}
        <Pressable
          onPress={() => router.push('/(tabs)/learn')}
          style={({ pressed }) => [
            styles.learnFullCard,
            Shadows.elevated,
            pressed && { transform: [{ scale: 0.99 }], opacity: 0.94 },
          ]}
        >
          <View style={styles.learnIconWrap}>
            <BookOpen size={30} color={Palette.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={[
                getScaledTextStyle(18, lang, settings.fontScale, 'bold'),
                { color: Palette.white },
              ]}
            >
              {t.home.cards.learnTitle}
            </Text>
            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                { color: Palette.lavenderSoft, marginTop: 3 },
              ]}
            >
              {t.home.cards.learnSubtitle}
            </Text>
          </View>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.white,
  },
  scroll: {
    padding: Spacing.lg,
    gap: Spacing.lg,
    paddingBottom: Spacing.xxxl,
  },
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  topNavPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Palette.lavenderSoft,
    paddingRight: Spacing.md + 2,
    paddingLeft: 6,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  profileCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topNavHomePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Palette.plum,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 10,
    borderRadius: Radii.pill,
  },
  introBox: {
    paddingHorizontal: 2,
  },
  sideBySideRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  halfCard: {
    flex: 1,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 190,
    gap: Spacing.sm + 2,
    borderWidth: 1,
  },
  reportCard: {
    backgroundColor: Palette.lavenderSoft,
    borderColor: Palette.lavenderBorder,
  },
  talkCard: {
    backgroundColor: Palette.creamWarm,
    borderColor: Palette.lavenderBorder,
  },
  bigIconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
  learnFullCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    backgroundColor: Palette.plum,
    borderRadius: Radii.xl,
    padding: Spacing.xl + 2,
  },
  learnIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: Palette.plumLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
