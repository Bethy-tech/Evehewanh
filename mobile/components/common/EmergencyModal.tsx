import { Phone, ShieldAlert, X } from 'lucide-react-native';
import React from 'react';
import {
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getScaledTextStyle, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';

const VERIFIED_HOTLINES = [
  {
    number: '991',
    title: { am: 'የኢትዮጵያ ፖሊስ (ድንገተኛ)', en: 'Ethiopian Police Emergency', om: 'Poolisii Hatattamaa' },
    detail: { am: 'አፋጣኝ የአካል አደጋ', en: 'Immediate physical danger (24/7)', om: 'Balaa qaamaa hatattamaa (24/7)' },
    urgent: true,
  },
  {
    number: '907',
    title: { am: 'ቀይ መስቀል አምቡላንስ', en: 'Ethiopian Red Cross Ambulance', om: 'Ambulaansii Fannoo Diimaa' },
    detail: { am: 'ብሔራዊ የአምቡላንስ እርዳታ', en: 'Nationwide emergency ambulance', om: 'Ambulaansii biyyaalessaa' },
    urgent: true,
  },
  {
    number: '6388',
    title: { am: 'አለኝታ ብሔራዊ የድጋፍ መስመር', en: 'Alegnta National GBV Hotline', om: 'Sarara Alegnta GBV' },
    detail: { am: 'ነጻ የስነ-ልቦና ምክር እና ሪፈራል', en: 'Toll-free psychosocial counseling & referrals', om: 'Gorsa xiinsammuu bilisaa' },
    urgent: false,
  },
  {
    number: '7711',
    title: { am: 'EWLA ነጻ የሕግ ድጋፍ መስመር', en: 'EWLA Free Legal Aid Hotline', om: 'Deeggarsa Seeraa EWLA' },
    detail: { am: 'አማርኛ • አፋን ኦሮሞ • ትግርኛ', en: 'Amharic • Afaan Oromoo • Tigrinya', om: 'Afaan Oromoo • Amaaraa • Tigriffaa' },
    urgent: false,
  },
  {
    number: '8335',
    title: { am: 'ብሔራዊ የአእምሮ ጤና መስመር', en: 'National Mental Health Line', om: 'Sarara Fayyaa Sammuu' },
    detail: { am: '24/7 ነጻ የስልክ ድጋፍ', en: '24/7 free emotional support', om: 'Deeggarsa miiraa bilisaa 24/7' },
    urgent: false,
  },
  {
    number: '8044',
    title: { am: 'ማሪ ስቶፕስ ኢትዮጵያ (SRH)', en: 'Marie Stopes Reproductive Health', om: 'Marie Stopes Fayyaa Walhormaataa' },
    detail: { am: 'ነጻ የሥነ-ተዋልዶ ጤና መረጃ', en: 'Toll-free SRH & clinic info', om: 'Odeeffannoo fayyaa walhormaataa' },
    urgent: false,
  },
];

export function EmergencyModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const { settings, t } = useAppState();
  const lang = settings.language;

  const dial = (num: string) => {
    Linking.openURL(`tel:${num}`).catch(() => {});
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.sheet, Shadows.elevated]}>
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <ShieldAlert size={22} color={Palette.coralDark} />
              <Text
                style={[
                  getScaledTextStyle(18, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum, flex: 1 },
                ]}
              >
                {t.home.emergencySheetTitle}
              </Text>
            </View>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={Palette.inkSecondary} />
            </Pressable>
          </View>

          <Text
            style={[
              getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
              { color: Palette.inkSecondary, marginBottom: Spacing.md },
            ]}
          >
            {t.home.emergencySheetIntro}
          </Text>

          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            {VERIFIED_HOTLINES.map((line) => (
              <Pressable
                key={line.number}
                onPress={() => dial(line.number)}
                style={({ pressed }) => [
                  styles.lineCard,
                  line.urgent && styles.lineCardUrgent,
                  pressed && { opacity: 0.8 },
                ]}
              >
                <View style={styles.lineTextWrap}>
                  <Text
                    style={[
                      getScaledTextStyle(15, lang, settings.fontScale, 'bold'),
                      { color: Palette.ink },
                    ]}
                  >
                    {line.title[lang]}
                  </Text>
                  <Text
                    style={[
                      getScaledTextStyle(12, lang, settings.fontScale, 'regular'),
                      { color: Palette.inkSecondary, marginTop: 2 },
                    ]}
                  >
                    {line.detail[lang]}
                  </Text>
                </View>

                <View style={[styles.callPill, line.urgent && styles.callPillUrgent]}>
                  <Phone size={14} color={Palette.white} />
                  <Text style={styles.callNumber}>{line.number}</Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>

          <Pressable onPress={onClose} style={styles.doneBtn}>
            <Text
              style={[
                getScaledTextStyle(15, lang, settings.fontScale, 'semibold'),
                { color: Palette.plum },
              ]}
            >
              {t.common.close}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(33, 27, 41, 0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Palette.cream,
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    padding: Spacing.xl,
    maxHeight: '82%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Palette.border,
  },
  list: {
    marginBottom: Spacing.md,
  },
  lineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Palette.border,
    gap: Spacing.sm,
  },
  lineCardUrgent: {
    backgroundColor: Palette.coralSoft,
    borderColor: '#F1C5C0',
  },
  lineTextWrap: {
    flex: 1,
  },
  callPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Palette.plum,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.pill,
  },
  callPillUrgent: {
    backgroundColor: Palette.coralDark,
  },
  callNumber: {
    color: Palette.white,
    fontWeight: '700',
    fontSize: 15,
  },
  doneBtn: {
    backgroundColor: Palette.lavenderSoft,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
});
