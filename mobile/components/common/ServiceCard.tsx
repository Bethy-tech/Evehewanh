import { CheckCircle2, MapPin, Phone, ShieldCheck, AlertCircle } from 'lucide-react-native';
import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';
import type { VerifiedService } from '@/types';

export function ServiceCard({ service }: { service: VerifiedService }) {
  const { settings, t } = useAppState();
  const lang = settings.language;
  const isVerified = service.verificationStatus !== 'needs_confirmation';

  return (
    <View style={[styles.card, Shadows.card]}>
      <View style={styles.topRow}>
        <View style={styles.categoryPill}>
          <Text
            style={[
              getScaledTextStyle(11, lang, settings.fontScale, 'semibold'),
              { color: Palette.plum },
            ]}
          >
            {t.learn.serviceCategories[service.category]}
          </Text>
        </View>
        <View style={[styles.verifyPill, !isVerified && styles.verifyPillWarn]}>
          {isVerified ? (
            <ShieldCheck size={12} color={Palette.sage} />
          ) : (
            <AlertCircle size={12} color={Palette.amber} />
          )}
          <Text
            style={{
              fontSize: 11,
              fontWeight: '600',
              color: isVerified ? Palette.sage : Palette.amber,
            }}
          >
            {isVerified ? t.common.verifiedBadge : t.common.needsConfirmationBadge}
          </Text>
        </View>
      </View>

      <Text
        style={[
          getScaledTextStyle(16, lang, settings.fontScale, 'bold'),
          { color: Palette.plum, marginTop: Spacing.sm },
        ]}
      >
        {service.officialName[lang]}
      </Text>

      <Text
        style={[
          getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
          { color: Palette.inkSecondary, marginTop: Spacing.xs },
        ]}
      >
        {service.description[lang]}
      </Text>

      <View style={styles.metaRow}>
        <MapPin size={14} color={Palette.lavender} />
        <Text
          style={[
            getScaledTextStyle(12, lang, settings.fontScale, 'medium'),
            { color: Palette.inkSecondary, flex: 1 },
          ]}
        >
          {service.region} • {service.city}
        </Text>
      </View>

      {service.costPolicy === 'free' && (
        <View style={styles.freeTag}>
          <CheckCircle2 size={13} color={Palette.sage} />
          <Text style={{ fontSize: 12, fontWeight: '600', color: Palette.sage }}>
            {t.learn.freeLabel}
          </Text>
        </View>
      )}

      {service.contactVerified && service.phone ? (
        <Pressable
          onPress={() => Linking.openURL(`tel:${service.phone}`).catch(() => {})}
          style={({ pressed }) => [styles.callButton, pressed && { opacity: 0.85 }]}
        >
          <Phone size={15} color={Palette.white} />
          <Text
            style={[
              getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
              { color: Palette.white },
            ]}
          >
            {t.common.callNow}: {service.phone}
          </Text>
        </Pressable>
      ) : (
        <View style={styles.pendingContactBox}>
          <Text
            style={[
              getScaledTextStyle(12, lang, settings.fontScale, 'medium'),
              { color: Palette.amber },
            ]}
          >
            {t.learn.contactNeedsConfirmation}
          </Text>
        </View>
      )}

      {!service.hoursVerified && (
        <Text
          style={[
            getScaledTextStyle(11, lang, settings.fontScale, 'regular'),
            { color: Palette.inkMuted, marginTop: Spacing.xs },
          ]}
        >
          • {t.learn.hoursNeedsConfirmation}
        </Text>
      )}

      <Text
        style={{
          fontSize: 11,
          color: Palette.inkMuted,
          marginTop: Spacing.xs,
        }}
      >
        {t.learn.lastVerifiedPrefix} {service.lastVerifiedDate} • {service.sourceName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.border,
    marginBottom: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: Spacing.xs,
  },
  categoryPill: {
    backgroundColor: Palette.lavenderSoft,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  verifyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Palette.sageSoft,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  verifyPillWarn: {
    backgroundColor: Palette.amberSoft,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: Spacing.sm,
  },
  freeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: Spacing.xs,
  },
  callButton: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Palette.plum,
    paddingVertical: Spacing.sm + 3,
    borderRadius: Radii.md,
  },
  pendingContactBox: {
    marginTop: Spacing.md,
    backgroundColor: Palette.amberSoft,
    padding: Spacing.sm + 2,
    borderRadius: Radii.md,
  },
});
