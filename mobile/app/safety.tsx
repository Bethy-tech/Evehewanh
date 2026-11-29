import { useRouter } from 'expo-router';
import { AlertCircle, Hand, LogOut, ShieldCheck } from 'lucide-react-native';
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

export default function SafetyGuideScreen() {
  const router = useRouter();
  const { settings, t, triggerQuickExit } = useAppState();
  const lang = settings.language;

  return (
    <SafeAreaView style={styles.safe}>
      <SafeHeader
        title={t.safety.title}
        showBack
        onBack={() => router.back()}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.card, Shadows.card]}>
          <View style={styles.iconRow}>
            <View style={styles.iconBox}>
              <LogOut size={20} color={Palette.coralDark} />
            </View>
            <Text
              style={[
                getScaledTextStyle(16, lang, settings.fontScale, 'bold'),
                { color: Palette.plum, flex: 1 },
              ]}
            >
              {t.safety.quickExitExplanationTitle}
            </Text>
          </View>
          <Text
            style={[
              getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
              { color: Palette.inkSecondary, marginTop: Spacing.sm },
            ]}
          >
            {t.safety.quickExitExplanationBody}
          </Text>
        </View>

        <View style={[styles.card, Shadows.card]}>
          <View style={styles.iconRow}>
            <View style={[styles.iconBox, { backgroundColor: Palette.lavenderSoft }]}>
              <Hand size={20} color={Palette.plum} />
            </View>
            <Text
              style={[
                getScaledTextStyle(16, lang, settings.fontScale, 'bold'),
                { color: Palette.plum, flex: 1 },
              ]}
            >
              {t.safety.doubleTapTitle}
            </Text>
          </View>
          <Text
            style={[
              getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
              { color: Palette.inkSecondary, marginTop: Spacing.sm },
            ]}
          >
            {t.safety.doubleTapBody}
          </Text>
        </View>

        <View style={styles.warnCard}>
          <View style={styles.iconRow}>
            <AlertCircle size={20} color={Palette.amber} />
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                { color: Palette.amber, flex: 1 },
              ]}
            >
              {t.safety.limitationsTitle}
            </Text>
          </View>
          {t.safety.limitationsBullets.map((bullet, idx) => (
            <Text
              key={idx}
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                { color: Palette.inkSecondary, marginTop: Spacing.sm },
              ]}
            >
              • {bullet}
            </Text>
          ))}
        </View>

        <Pressable onPress={triggerQuickExit} style={styles.testBtn}>
          <ShieldCheck size={18} color={Palette.white} />
          <Text
            style={[
              getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
              { color: Palette.white },
            ]}
          >
            {t.safety.testQuickExitButton}
          </Text>
        </Pressable>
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
  card: {
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: Palette.coralSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  warnCard: {
    backgroundColor: Palette.amberSoft,
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: '#F2D5A0',
  },
  testBtn: {
    backgroundColor: Palette.coralDark,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md + 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
});
