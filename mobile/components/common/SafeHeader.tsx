import { Bell, ChevronLeft, Globe, Lock, LogOut } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { BrandLogo } from '@/components/common/BrandLogo';
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';
import { LOCKED_ETHIOPIAN_LANGUAGES, SUPPORTED_LANGUAGES } from '@/locales';

interface SafeHeaderProps {
  title?: string;
  showBrand?: boolean;
  showBack?: boolean;
  onBack?: () => void;
  showNotifications?: boolean;
  onOpenNotifications?: () => void;
}

export function SafeHeader({
  title,
  showBrand = false,
  showBack = false,
  onBack,
  showNotifications = false,
  onOpenNotifications,
}: SafeHeaderProps) {
  const {
    settings,
    t,
    profile,
    unreadNotificationCount,
    setLanguage,
    triggerQuickExit,
  } = useAppState();
  const [langModalOpen, setLangModalOpen] = useState(false);

  const currentLangOption =
    SUPPORTED_LANGUAGES.find((l) => l.code === settings.language) ?? SUPPORTED_LANGUAGES[0];

  return (
    <>
      <View style={styles.container}>
        <View style={styles.leftArea}>
          {showBack && onBack ? (
            <Pressable
              onPress={onBack}
              accessibilityRole="button"
              accessibilityLabel={t.common.back}
              style={({ pressed }) => [styles.iconCircle, pressed && styles.pressed]}
            >
              <ChevronLeft size={22} color={Palette.plum} />
            </Pressable>
          ) : showBrand ? (
            <BrandLogo size={36} />
          ) : null}

          <View style={styles.titleWrap}>
            {showBrand ? (
              <>
                <Text
                  numberOfLines={1}
                  style={getScaledTextStyle(17, settings.language, settings.fontScale, 'bold')}
                >
                  <Text style={{ color: Palette.plum }}>{t.brand.name}</Text>
                </Text>
                {profile && (
                  <Text
                    numberOfLines={1}
                    style={[
                      getScaledTextStyle(11, settings.language, settings.fontScale, 'medium'),
                      { color: Palette.inkMuted },
                    ]}
                  >
                    {profile.userId}
                  </Text>
                )}
              </>
            ) : (
              <Text
                numberOfLines={1}
                style={[
                  getScaledTextStyle(17, settings.language, settings.fontScale, 'bold'),
                  { color: Palette.plum },
                ]}
              >
                {title ?? t.brand.name}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.rightArea}>
          {showNotifications && onOpenNotifications && (
            <Pressable
              onPress={onOpenNotifications}
              accessibilityRole="button"
              accessibilityLabel={t.common.notificationsTitle}
              style={({ pressed }) => [styles.bellButton, pressed && styles.pressed]}
            >
              <Bell size={18} color={Palette.plum} />
              {unreadNotificationCount > 0 && (
                <View style={styles.badgeDot}>
                  <Text style={styles.badgeText}>{unreadNotificationCount}</Text>
                </View>
              )}
            </Pressable>
          )}

          <Pressable
            onPress={() => setLangModalOpen(true)}
            accessibilityRole="button"
            accessibilityLabel={t.common.languageLabel}
            style={({ pressed }) => [styles.langPill, pressed && styles.pressed]}
          >
            <Globe size={14} color={Palette.plum} />
            <Text
              style={[
                getScaledTextStyle(12, settings.language, settings.fontScale, 'semibold'),
                { color: Palette.plum },
              ]}
            >
              {currentLangOption.shortLabel}
            </Text>
          </Pressable>

          {/* Visible Quick Exit button — single tap, zero confirmation */}
          <Pressable
            onPress={triggerQuickExit}
            accessibilityRole="button"
            accessibilityLabel="Quick Exit"
            style={({ pressed }) => [styles.quickExitButton, pressed && styles.pressed]}
          >
            <LogOut size={14} color={Palette.white} />
            <Text
              style={[
                getScaledTextStyle(12, settings.language, settings.fontScale, 'bold'),
                { color: Palette.white },
              ]}
            >
              {t.brand.shortExitLabel}
            </Text>
          </Pressable>
        </View>
      </View>

      <Modal
        visible={langModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setLangModalOpen(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setLangModalOpen(false)}
        >
          <View style={[styles.modalCard, Shadows.elevated]}>
            <Text
              style={[
                getScaledTextStyle(17, settings.language, settings.fontScale, 'bold'),
                { color: Palette.plum, marginBottom: Spacing.md },
              ]}
            >
              {t.welcome.chooseLanguage}
            </Text>
            {SUPPORTED_LANGUAGES.map((lang) => {
              const active = lang.code === settings.language;
              return (
                <Pressable
                  key={lang.code}
                  onPress={async () => {
                    await setLanguage(lang.code);
                    setLangModalOpen(false);
                  }}
                  style={[styles.langOption, active && styles.langOptionActive]}
                >
                  <View>
                    <Text
                      style={[
                        getScaledTextStyle(16, lang.code, settings.fontScale, 'bold'),
                        { color: active ? Palette.white : Palette.ink },
                      ]}
                    >
                      {lang.nativeName}
                    </Text>
                    <Text
                      style={{
                        fontSize: 12,
                        color: active ? Palette.lavenderSoft : Palette.inkMuted,
                      }}
                    >
                      {lang.englishName}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.radioDot,
                      active && { backgroundColor: Palette.coral, borderColor: Palette.coral },
                    ]}
                  />
                </Pressable>
              );
            })}

            <Text
              style={{
                fontSize: 11,
                fontWeight: '700',
                color: Palette.inkMuted,
                marginTop: Spacing.sm,
                marginBottom: 2,
              }}
            >
              Upcoming Ethiopian Languages (Locked)
            </Text>
            {LOCKED_ETHIOPIAN_LANGUAGES.map((item) => (
              <View key={item.code} style={[styles.langOption, styles.langOptionLocked]}>
                <View>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: Palette.inkMuted }}>
                    {item.nativeName}
                  </Text>
                  <Text style={{ fontSize: 11, color: Palette.inkMuted }}>
                    {item.englishName} • Upcoming
                  </Text>
                </View>
                <Lock size={15} color={Palette.inkMuted} />
              </View>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    backgroundColor: Palette.cream,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  leftArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
    paddingRight: Spacing.sm,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Palette.lavenderSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: {
    flex: 1,
  },
  rightArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
  },
  bellButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeDot: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Palette.coralDark,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: Palette.white,
    fontSize: 10,
    fontWeight: '700',
  },
  langPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: Palette.lavenderSoft,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
  },
  quickExitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Palette.coralDark,
  },
  pressed: {
    opacity: 0.78,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(33, 27, 41, 0.45)',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  modalCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    gap: Spacing.sm,
  },
  langOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderRadius: Radii.md,
    backgroundColor: Palette.cream,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  langOptionActive: {
    backgroundColor: Palette.plum,
    borderColor: Palette.plum,
  },
  langOptionLocked: {
    opacity: 0.65,
    backgroundColor: Palette.creamWarm,
  },
  radioDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Palette.lavender,
  },
});
