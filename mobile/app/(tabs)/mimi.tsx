import { useAudioRecorder, AudioModule, RecordingPresets } from 'expo-audio';
import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import {
  AlertTriangle,
  ArrowRight,
  Mic,
  MicOff,
  Phone,
  Send,
  ShieldAlert,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Linking,
  Modal,
  Platform,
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
import { useAppState } from '@/hooks/useAppState';
import { askMimi, isServerAiProxyConfigured } from '@/services/ai/mimiService';
import {
  clearMimiHistory,
  loadMimiHistory,
  saveMimiMessage,
} from '@/services/storage/localDb';
import type { MimiMessage } from '@/types';

export default function MimiScreen() {
  const router = useRouter();
  const { settings, t } = useAppState();
  const lang = settings.language;

  const [messages, setMessages] = useState<MimiMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const history = await loadMimiHistory();
      if (!mounted) return;
      if (history.length > 0) {
        setMessages(history);
      } else {
        setMessages([
          {
            id: 'mimi-greeting',
            role: 'mimi',
            text: t.mimi.welcomeGreeting,
            timestamp: new Date().toISOString(),
            language: lang,
            mode: isServerAiProxyConfigured() ? 'server_rag' : 'local_knowledge',
            providerLabel: isServerAiProxyConfigured()
              ? t.mimi.serverBadge
              : t.mimi.offlineBadge,
          },
        ]);
      }
    })();

    return () => {
      mounted = false;
      try {
        Speech.stop();
      } catch {
        // ignore
      }
    };
  }, [lang, t.mimi.offlineBadge, t.mimi.serverBadge, t.mimi.welcomeGreeting]);

  const handleSend = async (textOverride?: string) => {
    const query = (textOverride ?? inputText).trim();
    if (!query || loading) return;

    if (!textOverride) {
      setInputText('');
    }

    const userMsg: MimiMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: new Date().toISOString(),
      language: lang,
    };

    setMessages((prev) => [...prev, userMsg]);
    await saveMimiMessage(userMsg);
    setLoading(true);

    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);

    try {
      const reply = await askMimi(query, lang);
      setMessages((prev) => [...prev, reply]);
      await saveMimiMessage(reply);
    } finally {
      setLoading(false);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 120);
    }
  };

  const handleClearChat = async () => {
    await Speech.stop();
    setSpeakingMessageId(null);
    await clearMimiHistory();
    setMessages([
      {
        id: `mimi-greeting-${Date.now()}`,
        role: 'mimi',
        text: t.mimi.welcomeGreeting,
        timestamp: new Date().toISOString(),
        language: lang,
        mode: isServerAiProxyConfigured() ? 'server_rag' : 'local_knowledge',
        providerLabel: isServerAiProxyConfigured()
          ? t.mimi.serverBadge
          : t.mimi.offlineBadge,
      },
    ]);
  };

  const toggleSpeakMessage = async (msg: MimiMessage) => {
    if (speakingMessageId === msg.id) {
      await Speech.stop();
      setSpeakingMessageId(null);
      return;
    }

    await Speech.stop();
    setSpeakingMessageId(msg.id);
    const speechLang = lang === 'am' ? 'am-ET' : lang === 'om' ? 'om-ET' : 'en-US';
    try {
      Speech.speak(msg.text, {
        language: speechLang,
        rate: 0.94,
        onDone: () => setSpeakingMessageId(null),
        onStopped: () => setSpeakingMessageId(null),
        onError: () => setSpeakingMessageId(null),
      });
    } catch {
      setSpeakingMessageId(null);
    }
  };

  const handleMicPress = async () => {
    if (isRecording) {
      try {
        await audioRecorder.stop();
      } catch {
        // ignore stop errors
      }
      setIsRecording(false);
      setVoiceModalOpen(true);
      return;
    }

    if (Platform.OS === 'web') {
      const win = globalThis as unknown as {
        SpeechRecognition?: new () => {
          lang: string;
          interimResults: boolean;
          onresult: (evt: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
          onerror: () => void;
          onend: () => void;
          start: () => void;
        };
        webkitSpeechRecognition?: new () => {
          lang: string;
          interimResults: boolean;
          onresult: (evt: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
          onerror: () => void;
          onend: () => void;
          start: () => void;
        };
      };
      const Recognition = win.SpeechRecognition || win.webkitSpeechRecognition;
      if (Recognition) {
        try {
          const rec = new Recognition();
          rec.lang = lang === 'am' ? 'am-ET' : lang === 'om' ? 'om-ET' : 'en-US';
          rec.interimResults = false;
          setIsRecording(true);
          rec.onresult = (evt) => {
            const transcript = evt.results[0]?.[0]?.transcript;
            if (transcript) {
              setInputText(transcript);
            }
          };
          rec.onerror = () => {
            setIsRecording(false);
            setVoiceModalOpen(true);
          };
          rec.onend = () => setIsRecording(false);
          rec.start();
          return;
        } catch {
          setIsRecording(false);
        }
      }
      setVoiceModalOpen(true);
      return;
    }

    try {
      const perm = await AudioModule.requestRecordingPermissionsAsync();
      if (!perm.granted) {
        setVoiceModalOpen(true);
        return;
      }
      await audioRecorder.prepareToRecordAsync();
      audioRecorder.record();
      setIsRecording(true);
    } catch {
      setIsRecording(false);
      setVoiceModalOpen(true);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <SafeHeader title={t.mimi.title} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Mimi Persona Header */}
        <View style={styles.mimiBar}>
          <View style={styles.mimiIdentity}>
            <Image
              source={require('../../assets/images/mimi-avatar.jpg')}
              style={styles.mimiAvatar}
            />
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  getScaledTextStyle(14, lang, settings.fontScale, 'bold'),
                  { color: Palette.plum },
                ]}
              >
                {t.mimi.title}
              </Text>
              <Text
                numberOfLines={1}
                style={{ fontSize: 11, color: Palette.inkSecondary }}
              >
                {isServerAiProxyConfigured() ? t.mimi.serverBadge : t.mimi.offlineBadge}
              </Text>
            </View>
          </View>
          <Pressable onPress={handleClearChat} style={styles.clearBtn}>
            <Trash2 size={14} color={Palette.plum} />
            <Text style={{ fontSize: 12, fontWeight: '600', color: Palette.plum }}>
              {t.mimi.clearChat}
            </Text>
          </Pressable>
        </View>

        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.chatScroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Suggested Questions */}
          <View style={styles.suggestedSection}>
            <Text
              style={[
                getScaledTextStyle(12, lang, settings.fontScale, 'bold'),
                { color: Palette.inkMuted, marginBottom: Spacing.xs },
              ]}
            >
              {t.mimi.suggestedHeader}
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.suggestedRow}
            >
              {t.mimi.suggestedQuestions.map((q) => (
                <Pressable
                  key={q}
                  onPress={() => handleSend(q)}
                  style={({ pressed }) => [styles.suggestedChip, pressed && { opacity: 0.8 }]}
                >
                  <Text
                    style={[
                      getScaledTextStyle(12, lang, settings.fontScale, 'semibold'),
                      { color: Palette.plum },
                    ]}
                  >
                    {q}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            const speaking = speakingMessageId === msg.id;

            return (
              <View key={msg.id} style={styles.msgBlock}>
                {msg.piiDetected && (
                  <View style={styles.piiBanner}>
                    <AlertTriangle size={14} color={Palette.amber} />
                    <Text style={{ fontSize: 12, color: Palette.amber, flex: 1 }}>
                      {t.mimi.piiWarningBody}
                    </Text>
                  </View>
                )}

                {msg.containsUrgentCue && (
                  <View style={styles.urgentCard}>
                    <View style={styles.urgentHeader}>
                      <ShieldAlert size={16} color={Palette.coralDark} />
                      <Text
                        style={[
                          getScaledTextStyle(13, lang, settings.fontScale, 'bold'),
                          { color: Palette.coralDark },
                        ]}
                      >
                        {t.mimi.urgentBannerTitle}
                      </Text>
                    </View>
                    <Text
                      style={[
                        getScaledTextStyle(12, lang, settings.fontScale, 'regular'),
                        { color: Palette.ink, marginTop: 3 },
                      ]}
                    >
                      {t.mimi.urgentBannerBody}
                    </Text>
                    <View style={styles.urgentCallRow}>
                      {['991', '907', '6388', '8335'].map((num) => (
                        <Pressable
                          key={num}
                          onPress={() => Linking.openURL(`tel:${num}`).catch(() => {})}
                          style={styles.urgentDialPill}
                        >
                          <Phone size={12} color={Palette.white} />
                          <Text style={{ color: Palette.white, fontWeight: '700', fontSize: 12 }}>
                            {num}
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  </View>
                )}

                <View
                  style={[
                    styles.bubble,
                    isUser ? styles.userBubble : styles.mimiBubble,
                    !isUser && Shadows.card,
                  ]}
                >
                  <Text
                    style={[
                      getScaledTextStyle(14, lang, settings.fontScale, 'regular'),
                      { color: isUser ? Palette.white : Palette.ink },
                    ]}
                  >
                    {msg.text}
                  </Text>

                  {!isUser && (
                    <View style={styles.bubbleFooter}>
                      <Pressable
                        onPress={() => toggleSpeakMessage(msg)}
                        style={[styles.ttsPill, speaking && styles.ttsPillActive]}
                      >
                        {speaking ? (
                          <VolumeX size={13} color={Palette.white} />
                        ) : (
                          <Volume2 size={13} color={Palette.plum} />
                        )}
                        <Text
                          style={{
                            fontSize: 11,
                            fontWeight: '700',
                            color: speaking ? Palette.white : Palette.plum,
                          }}
                        >
                          {speaking ? t.mimi.stopReadingLabel : t.mimi.readAloudLabel}
                        </Text>
                      </Pressable>
                    </View>
                  )}

                  {!isUser && msg.sources && msg.sources.length > 0 && (
                    <View style={styles.sourcesBox}>
                      <Text style={{ fontSize: 11, fontWeight: '700', color: Palette.inkMuted }}>
                        {t.mimi.sourcesLabel}:
                      </Text>
                      {msg.sources.map((src, i) => (
                        <Text key={i} style={{ fontSize: 11, color: Palette.inkSecondary }}>
                          • {src.sourceName}
                        </Text>
                      ))}
                    </View>
                  )}

                  {!isUser && msg.actionLinks && msg.actionLinks.length > 0 && (
                    <View style={styles.quickLinksWrap}>
                      {msg.actionLinks.map((link) => (
                        <Pressable
                          key={link.route}
                          onPress={() => router.push(link.route as never)}
                          style={styles.quickLinkPill}
                        >
                          <Text style={{ fontSize: 12, fontWeight: '700', color: Palette.plum }}>
                            {link.label}
                          </Text>
                          <ArrowRight size={13} color={Palette.plum} />
                        </Pressable>
                      ))}
                    </View>
                  )}
                </View>

                {!isUser && msg.matchedServices && msg.matchedServices.length > 0 && (
                  <View style={{ marginTop: Spacing.sm }}>
                    {msg.matchedServices.slice(0, 2).map((srv) => (
                      <ServiceCard key={srv.id} service={srv} />
                    ))}
                  </View>
                )}
              </View>
            );
          })}

          {loading && (
            <View style={styles.loadingRow}>
              <ActivityIndicator size="small" color={Palette.plum} />
              <Text style={{ fontSize: 12, color: Palette.inkMuted }}>{t.common.loading}</Text>
            </View>
          )}

          <Text style={styles.disclaimerText}>{t.mimi.disclaimerFooter}</Text>
        </ScrollView>

        {/* Input Dock with Large, Visible Microphone Button */}
        <View style={styles.inputDock}>
          <Pressable
            onPress={handleMicPress}
            accessibilityRole="button"
            accessibilityLabel={isRecording ? t.mimi.micListeningLabel : t.mimi.micReadyLabel}
            style={({ pressed }) => [
              styles.largeMicBtn,
              isRecording && styles.largeMicBtnRecording,
              Shadows.elevated,
              pressed && { transform: [{ scale: 0.96 }] },
            ]}
          >
            {isRecording ? (
              <MicOff size={24} color={Palette.white} />
            ) : (
              <Mic size={24} color={Palette.white} />
            )}
          </Pressable>

          <SafeTextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder={
              isRecording ? t.mimi.micListeningLabel : t.mimi.inputPlaceholder
            }
            style={styles.textInput}
            onSubmitEditing={() => handleSend()}
            returnKeyType="send"
          />

          <Pressable
            onPress={() => handleSend()}
            disabled={!inputText.trim() || loading}
            style={[
              styles.sendBtn,
              (!inputText.trim() || loading) && { opacity: 0.45 },
            ]}
          >
            <Send size={18} color={Palette.white} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>

      {/* Voice Prompt Helper Modal */}
      <Modal
        visible={voiceModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setVoiceModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, Shadows.elevated]}>
            <Text
              style={[
                getScaledTextStyle(18, lang, settings.fontScale, 'bold'),
                { color: Palette.plum },
              ]}
            >
              {t.mimi.voiceModalTitle}
            </Text>
            <Text
              style={[
                getScaledTextStyle(13, lang, settings.fontScale, 'regular'),
                { color: Palette.inkSecondary, marginTop: Spacing.xs },
              ]}
            >
              {t.mimi.voiceModalBody}
            </Text>

            <View style={{ gap: Spacing.sm, marginTop: Spacing.md }}>
              {t.mimi.suggestedQuestions.slice(0, 4).map((q) => (
                <Pressable
                  key={q}
                  onPress={() => {
                    setVoiceModalOpen(false);
                    handleSend(q);
                  }}
                  style={styles.voicePromptOption}
                >
                  <Mic size={14} color={Palette.coralDark} />
                  <Text
                    style={[
                      getScaledTextStyle(13, lang, settings.fontScale, 'semibold'),
                      { color: Palette.plum, flex: 1 },
                    ]}
                  >
                    {q}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Pressable
              onPress={() => setVoiceModalOpen(false)}
              style={styles.modalCloseBtn}
            >
              <Text style={{ color: Palette.plum, fontWeight: '700' }}>{t.common.close}</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.cream,
  },
  mimiBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    backgroundColor: Palette.white,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
    gap: Spacing.sm,
  },
  mimiIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  mimiAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Palette.lavender,
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: Palette.lavenderSoft,
  },
  chatScroll: {
    padding: Spacing.lg,
    gap: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  suggestedSection: {
    marginBottom: Spacing.xs,
  },
  suggestedRow: {
    gap: Spacing.sm,
  },
  suggestedChip: {
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.pill,
    maxWidth: 260,
  },
  msgBlock: {
    gap: Spacing.xs + 2,
  },
  piiBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Palette.amberSoft,
    padding: Spacing.sm + 2,
    borderRadius: Radii.md,
  },
  urgentCard: {
    backgroundColor: Palette.coralSoft,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: '#F1C5C0',
  },
  urgentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  urgentCallRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
    marginTop: Spacing.sm,
  },
  urgentDialPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Palette.coralDark,
    paddingHorizontal: Spacing.sm + 3,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  bubble: {
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    maxWidth: '92%',
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: Palette.plum,
    borderBottomRightRadius: 6,
  },
  mimiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.border,
    borderBottomLeftRadius: 6,
  },
  bubbleFooter: {
    flexDirection: 'row',
    marginTop: Spacing.sm + 2,
  },
  ttsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Palette.lavenderSoft,
    paddingHorizontal: Spacing.sm + 3,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  ttsPillActive: {
    backgroundColor: Palette.plum,
  },
  sourcesBox: {
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Palette.border,
    gap: 2,
  },
  quickLinksWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
    marginTop: Spacing.sm,
  },
  quickLinkPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Palette.lavenderSoft,
    paddingHorizontal: Spacing.sm + 3,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  disclaimerText: {
    fontSize: 11,
    color: Palette.inkMuted,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  inputDock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    backgroundColor: Palette.white,
    borderTopWidth: 1,
    borderTopColor: Palette.border,
  },
  largeMicBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Palette.coralDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  largeMicBtnRecording: {
    backgroundColor: Palette.danger,
  },
  textInput: {
    flex: 1,
    backgroundColor: Palette.cream,
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm + 2,
    borderWidth: 1,
    borderColor: Palette.lavenderBorder,
    maxHeight: 96,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Palette.plum,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(33, 27, 41, 0.5)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: Palette.cream,
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    padding: Spacing.xl,
  },
  voicePromptOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Palette.white,
    padding: Spacing.md,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  modalCloseBtn: {
    marginTop: Spacing.lg,
    backgroundColor: Palette.lavenderSoft,
    paddingVertical: Spacing.md,
    borderRadius: Radii.md,
    alignItems: 'center',
  },
});
