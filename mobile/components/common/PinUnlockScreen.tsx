import { Lock, LogOut, RotateCcw } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { BrandLogo } from '@/components/common/BrandLogo';
import { SafeTextInput } from '@/components/common/SafeTextInput';
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';

export function PinUnlockScreen() {
  const {
    profile,
    settings,
    t,
    unlockWithPin,
    resetAnonymousProfile,
    triggerQuickExit,
  } = useAppState();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const lang = settings.language;

  const handleUnlock = async () => {
    if (pin.trim().length !== 4) {
      setError(t.welcome.pinLengthError);
      return;
    }
    const ok = await unlockWithPin(pin.trim());
    if (!ok) {
      setError(t.welcome.pinIncorrectError);
      setPin('');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <View style={styles.idPill}>
          <Text
            style={[
              getScaledTextStyle(12, lang, settings.fontScale, 'semibold'),
              { color: Palette.plum },
            ]}
          >
            {profile?.userId}
          </Text>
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

      <View style={styles.centerBox}>
        <BrandLogo size={64} />
        <View style={[styles.card, Shadows.card]}>
          <View style={styles.lockBadge}>
            <Lock size={22} color={Palette.plum} />
          </View>
          <Text
            style={[
              getScaledTextStyle(20, lang, settings.fontScale, 'bold'),
              { color: Palette.plum, textAlign: 'center' },
            ]}
          >
            {t.welcome.pinUnlockTitle}
          </Text>
          <Text
            style={[
              getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
              { color: Palette.inkSecondary, textAlign: 'center', marginTop: Spacing.xs },
            ]}
          >
            {t.welcome.pinUnlockSubtitle}
          </Text>

          <SafeTextInput
            value={pin}
            onChangeText={(txt) => {
              setError('');
              setPin(txt.replace(/\D/g, '').slice(0, 4));
            }}
            keyboardType="number-pad"
            secureTextEntry
            maxLength={4}
            placeholder="••••"
            style={styles.pinInput}
            onSubmitEditing={handleUnlock}
          />

          {Boolean(error) && (
            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'medium'),
                { color: Palette.danger, textAlign: 'center', marginBottom: Spacing.sm },
              ]}
            >
              {error}
            </Text>
          )}

          <Pressable onPress={handleUnlock} style={styles.unlockBtn}>
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                { color: Palette.white },
              ]}
            >
              {t.common.confirm}
            </Text>
          </Pressable>

          <Pressable onPress={resetAnonymousProfile} style={styles.resetLink}>
            <RotateCcw size={14} color={Palette.inkMuted} />
            <Text
              style={[
                getScaledTextStyle(12, lang, settings.fontScale, 'medium'),
                { color: Palette.inkMuted },
              ]}
            >
              {t.welcome.pinForgotReset}
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.cream,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  idPill: {
    backgroundColor: Palette.lavenderSoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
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
  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.xl,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    padding: Spacing.xxl,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  lockBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Palette.lavenderSoft,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  pinInput: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1.5,
    borderColor: Palette.lavenderBorder,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    textAlign: 'center',
    fontSize: 24,
    letterSpacing: 10,
    backgroundColor: Palette.cream,
  },
  unlockBtn: {
    backgroundColor: Palette.plum,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md + 2,
    alignItems: 'center',
  },
  resetLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: Spacing.lg,
  },
});
