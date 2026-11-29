import { useRouter } from 'expo-router';
import {
  ArrowRight,
  BookOpen,
  FilePlus2,
  HeartHandshake,
  MessageCircleHeart,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  UserRound,
} from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { EmergencyModal } from '@/components/common/EmergencyModal';
import { NotificationsModal } from '@/components/common/NotificationsModal';
import { SafeHeader } from '@/components/common/SafeHeader';
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';

export default function HomeScreen() {
  const router = useRouter();
  const { settings, t, profile } = useAppState();
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const lang = settings.language;

  const encouragingLine = useMemo(() => {
    const msgs = t.home.encouragingMessages;
    const idx = new Date().getDate() % msgs.length;
    return msgs[idx] ?? msgs[0];
  }, [t]);

  const featureCards = [
    {
      key: 'report',
      title: t.home.cards.reportTitle,
      subtitle: t.home.cards.reportSubtitle,
      icon: FilePlus2,
      bg: Palette.coralSoft,
      iconBg: Palette.coralDark,
      border: '#F0C7C2',
      route: '/(tabs)/report',
    },
    {
      key: 'mimi',
      title: t.home.cards.mimiTitle,
      subtitle: t.home.cards.mimiSubtitle,
      icon: MessageCircleHeart,
      bg: Palette.lavenderSoft,
      iconBg: Palette.plum,
      border: Palette.lavenderBorder,
      route: '/(tabs)/mimi',
      hasAvatar: true,
    },
    {
      key: 'learn',
      title: t.home.cards.learnTitle,
      subtitle: t.home.cards.learnSubtitle,
      icon: BookOpen,
      bg: Palette.white,
      iconBg: Palette.lavender,
      border: Palette.border,
      route: '/(tabs)/learn',
    },
    {
      key: 'profile',
      title: t.home.cards.profileTitle,
      subtitle: t.home.cards.profileSubtitle,
      icon: UserRound,
      bg: Palette.white,
      iconBg: Palette.sage,
      border: Palette.border,
      route: '/(tabs)/profile',
    },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <SafeHeader
        showBrand
        showNotifications
        onOpenNotifications={() => setNotificationsOpen(true)}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Calm Welcome Banner */}
        <View style={[styles.welcomeCard, Shadows.card]}>
          <View style={styles.welcomeTopRow}>
            <View style={styles.userBadge}>
              <ShieldCheck size={14} color={Palette.plum} />
              <Text
                style={[
                  getScaledTextStyle(12, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum },
                ]}
              >
                {profile?.userId ?? 'User'}
              </Text>
            </View>
            <Pressable
              onPress={() => router.push('/safety')}
              style={styles.safetyLinkPill}
            >
              <Text
                style={[
                  getScaledTextStyle(11, lang, settings.fontScale, 'semibold'),
                  { color: Palette.plumLight },
                ]}
              >
                {t.brand.shortExitLabel} ?
              </Text>
            </Pressable>
          </View>

          <Text
            style={[
              getScaledTextStyle(22, lang, settings.fontScale, 'bold'),
              { color: Palette.plum, marginTop: Spacing.sm },
            ]}
          >
            {t.home.greeting}
          </Text>
          <Text
            style={[
              getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
              { color: Palette.inkSecondary, marginTop: Spacing.xs },
            ]}
          >
            {encouragingLine}
          </Text>
        </View>

        {/* Immediate Safety Shortcut */}
        <Pressable
          onPress={() => setEmergencyOpen(true)}
          style={({ pressed }) => [
            styles.safetyShortcut,
            Shadows.card,
            pressed && { opacity: 0.9 },
          ]}
        >
          <View style={styles.safetyIconWrap}>
            <PhoneCall size={20} color={Palette.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                { color: Palette.coralDark },
              ]}
            >
              {t.home.safetyShortcutTitle}
            </Text>
            <Text
              style={[
                getScaledTextStyle(12, lang, settings.fontScale, 'medium'),
                { color: Palette.inkSecondary, marginTop: 2 },
              ]}
            >
              {t.home.safetyShortcutSubtitle}
            </Text>
          </View>
          <ArrowRight size={18} color={Palette.coralDark} />
        </Pressable>

        {/* Four Main Feature Cards — High clarity for low-literacy accessibility */}
        <View style={styles.cardsGrid}>
          {featureCards.map((card) => {
            const IconComp = card.icon;
            return (
              <Pressable
                key={card.key}
                onPress={() => router.push(card.route as never)}
                style={({ pressed }) => [
                  styles.featureCard,
                  { backgroundColor: card.bg, borderColor: card.border },
                  Shadows.card,
                  pressed && { transform: [{ scale: 0.985 }], opacity: 0.94 },
                ]}
              >
                <View style={styles.featureCardHeader}>
                  {card.hasAvatar && !settings.lowBandwidth ? (
                    <Image
                      source={require('../../assets/images/mimi-avatar.jpg')}
                      style={styles.mimiMiniAvatar}
                    />
                  ) : (
                    <View style={[styles.featureIconCircle, { backgroundColor: card.iconBg }]}>
                      <IconComp size={24} color={Palette.white} />
                    </View>
                  )}
                  <ArrowRight size={18} color={Palette.plumLight} />
                </View>

                <View style={styles.featureTextWrap}>
                  <Text
                    style={[
                      getScaledTextStyle(17, lang, settings.fontScale, 'bold'),
                      { color: Palette.plum },
                    ]}
                  >
                    {card.title}
                  </Text>
                  <Text
                    style={[
                      getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                      { color: Palette.inkSecondary, marginTop: 3 },
                    ]}
                  >
                    {card.subtitle}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Verified Ethiopian Directory Shortcut */}
        <Pressable
          onPress={() => router.push('/(tabs)/learn?tab=directory' as never)}
          style={({ pressed }) => [styles.directoryBanner, pressed && { opacity: 0.85 }]}
        >
          <HeartHandshake size={20} color={Palette.plum} />
          <Text
            style={[
              getScaledTextStyle(14, lang, settings.fontScale, 'semibold'),
              { color: Palette.plum, flex: 1 },
            ]}
          >
            {t.home.verifiedDirectoryCta}
          </Text>
          <ArrowRight size={16} color={Palette.plum} />
        </Pressable>

        {/* Quick Exit reminder footer */}
        <Pressable onPress={() => router.push('/safety')} style={styles.hintFooter}>
          <ShieldAlert size={14} color={Palette.inkMuted} />
          <Text
            style={[
              getScaledTextStyle(12, lang, settings.fontScale, 'medium'),
              { color: Palette.inkMuted, flex: 1 },
            ]}
          >
            {t.home.quickExitHint}
          </Text>
        </Pressable>
      </ScrollView>

      <EmergencyModal
        visible={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
      />

      <NotificationsModal
        visible={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        onNavigate={(route) => router.push(route as never)}
      />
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
    gap: Spacing.md + 2,
    paddingBottom: Spacing.xxxl,
  },
  welcomeCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  welcomeTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Palette.lavenderSoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  safetyLinkPill: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    backgroundColor: Palette.creamWarm,
  },
  safetyShortcut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Palette.coralSoft,
    borderRadius: Radii.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    borderColor: '#F1C5C0',
  },
  safetyIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Palette.coralDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardsGrid: {
    gap: Spacing.md,
  },
  featureCard: {
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    gap: Spacing.md,
  },
  featureCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  featureIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mimiMiniAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: Palette.plum,
  },
  featureTextWrap: {},
  directoryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  hintFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.xs,
    marginTop: Spacing.xs,
  },
});
