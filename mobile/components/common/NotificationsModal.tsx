import { Bell, X } from 'lucide-react-native';
import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';

export function NotificationsModal({
  visible,
  onClose,
  onNavigate,
}: {
  visible: boolean;
  onClose: () => void;
  onNavigate?: (route: string) => void;
}) {
  const { notifications, settings, t, readNotifications } = useAppState();
  const lang = settings.language;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.card, Shadows.elevated]}>
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Bell size={18} color={Palette.plum} />
              <Text
                style={[
                  getScaledTextStyle(17, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum },
                ]}
              >
                {t.common.notificationsTitle}
              </Text>
            </View>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <X size={18} color={Palette.inkSecondary} />
            </Pressable>
          </View>

          {notifications.length === 0 ? (
            <Text
              style={[
                getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
                { color: Palette.inkMuted, paddingVertical: Spacing.xl, textAlign: 'center' },
              ]}
            >
              {t.common.noNotifications}
            </Text>
          ) : (
            <>
              <ScrollView style={styles.list}>
                {notifications.map((item) => (
                  <Pressable
                    key={item.id}
                    onPress={() => {
                      onClose();
                      if (item.route && onNavigate) {
                        onNavigate(item.route);
                      }
                    }}
                    style={[styles.itemCard, !item.read && styles.itemUnread]}
                  >
                    <Text
                      style={[
                        getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                        { color: Palette.plum },
                      ]}
                    >
                      {item.title[lang]}
                    </Text>
                    <Text
                      style={[
                        getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                        { color: Palette.inkSecondary, marginTop: 3 },
                      ]}
                    >
                      {item.body[lang]}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>

              <Pressable
                onPress={readNotifications}
                style={styles.markReadBtn}
              >
                <Text
                  style={[
                    getScaledTextStyle(13, lang, settings.fontScale, 'semibold'),
                    { color: Palette.plum },
                  ]}
                >
                  {t.common.markAllRead}
                </Text>
              </Pressable>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(33, 27, 41, 0.45)',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  card: {
    backgroundColor: Palette.cream,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    maxHeight: '75%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    maxHeight: 320,
  },
  itemCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  itemUnread: {
    borderColor: Palette.coral,
    backgroundColor: Palette.lavenderSoft,
  },
  markReadBtn: {
    marginTop: Spacing.sm,
    paddingVertical: Spacing.sm + 2,
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.md,
    alignItems: 'center',
  },
});
