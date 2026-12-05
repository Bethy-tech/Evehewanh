import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Platform } from 'react-native';
import { ALL_LESSONS } from '@/data/lessons';
import { getTranslations } from '@/locales';
import type { AppTranslations } from '@/locales/types';
import {
  submitPrototypeReport,
  type CreateReportInput,
} from '@/services/reports/reportService';
import {
  DEFAULT_SETTINGS,
  eraseAllLocalDatabaseData,
  listOfflineLessonIds,
  listSavedReports,
  loadAppSettings,
  loadNotifications,
  markAllNotificationsRead,
  markLessonsSavedOffline,
  pushNotification,
  saveAppSettings,
} from '@/services/storage/localDb';
import {
  clearAllSecureCredentials,
  createOrSaveProfile,
  generateAnonymousId,
  loadStoredProfile,
  removePrivatePin,
  savePrivatePin,
  verifyPrivatePin,
} from '@/services/storage/secureStorage';
import {
  signInOptionalAccount,
  signOutOptionalAccount,
  signUpOptionalAccount,
} from '@/services/support/supabaseClient';
import type {
  AppSettings,
  FontScaleMode,
  IncidentReport,
  LanguageCode,
  NotificationItem,
  UserProfile,
} from '@/types';

interface AppStateContextValue {
  isReady: boolean;
  settings: AppSettings;
  t: AppTranslations;
  profile: UserProfile | null;
  isUnlocked: boolean;
  isQuickExited: boolean;
  reports: IncidentReport[];
  offlineLessonIds: string[];
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  // Typing guard for Double-Tap Quick Exit
  registerTypingFocus: (focused: boolean) => void;
  notifyTypingActivity: () => void;
  canTriggerDoubleTapExit: () => boolean;
  // Actions
  setLanguage: (lang: LanguageCode) => Promise<void>;
  setFontScale: (scale: FontScaleMode) => Promise<void>;
  setLowBandwidth: (enabled: boolean) => Promise<void>;
  setDoubleTapExitEnabled: (enabled: boolean) => Promise<void>;
  continuePrivately: (optionalPin?: string) => Promise<UserProfile>;
  signInWithOptionalAccount: (
    email: string,
    password: string,
    mode: 'signin' | 'signup'
  ) => Promise<{ ok: boolean; error?: string; remoteSynced: boolean }>;
  setupPin: (pin: string) => Promise<void>;
  disablePin: () => Promise<void>;
  unlockWithPin: (pin: string) => Promise<boolean>;
  lockProfile: () => void;
  resetAnonymousProfile: () => Promise<void>;
  triggerQuickExit: () => void;
  returnFromQuickExit: () => void;
  createReport: (input: Omit<CreateReportInput, 'userId' | 'numericId'>) => Promise<IncidentReport>;
  refreshReports: () => Promise<void>;
  saveLessonOffline: (lessonId: string) => Promise<void>;
  saveAllLessonsOffline: () => Promise<void>;
  readNotifications: () => Promise<void>;
  deleteAllLocalData: () => Promise<void>;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  // Start on the neutral Weather screen on launch; double-tap anywhere to enter PIN/app
  const [isQuickExited, setIsQuickExited] = useState(true);
  const [reports, setReports] = useState<IncidentReport[]>([]);
  const [offlineLessonIds, setOfflineLessonIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const isTypingFocusedRef = useRef(false);
  const lastTypingAtRef = useRef(0);

  useEffect(() => {
    let mounted = true;
    const readyTimeout = setTimeout(() => {
      if (mounted) setIsReady(true);
    }, 1500);
    (async () => {
      try {
        const [loadedSettings, loadedProfile, loadedReports, loadedLessons, loadedNotifs] =
          await Promise.all([
            loadAppSettings(),
            loadStoredProfile(),
            listSavedReports(),
            listOfflineLessonIds(),
            loadNotifications(),
          ]);

        if (!mounted) return;
        setSettings(loadedSettings);
        setProfile(loadedProfile);
        setIsUnlocked(Boolean(loadedProfile && !loadedProfile.hasPin));
        setReports(loadedReports);
        setOfflineLessonIds(loadedLessons);
        setNotifications(loadedNotifs);

        // Seed all core lessons offline silently on first load if empty so low-bandwidth users have immediate access
        if (loadedNotifs.length === 0) {
          const welcomeNotif: NotificationItem = {
            id: 'notif-welcome-privacy',
            title: {
              am: 'ደህንነቱ የተጠበቀ የግል መዳረሻ',
              en: 'Private Local-First Space Ready',
              om: 'Iddoo Iccitii Qophii Dha',
            },
            body: {
              am: 'መብቶችዎን ያንብቡ፣ ሚሚን ይጠይቁ ወይም ፈጣን መውጫውን (ውጣ / 2x መንካት) ይጠቀሙ።',
              en: 'Read Ethiopian rights lessons offline, ask Mimi, or use Quick Exit (button or 2x tap) anytime.',
              om: 'Barnoota offline dubbisaa, Mimi gaafadhaa ykn Ba’iinsa Saffisaa (si’a 2 tuqaa) fayyadamaa.',
            },
            timestamp: new Date().toISOString(),
            read: false,
            route: '/(tabs)/learn',
          };
          await pushNotification(welcomeNotif);
          if (mounted) {
            setNotifications([welcomeNotif]);
          }
        }
      } finally {
        clearTimeout(readyTimeout);
        if (mounted) setIsReady(true);
      }
    })();

    return () => {
      mounted = false;
      clearTimeout(readyTimeout);
    };
  }, []);

  const updateSettings = useCallback(async (patch: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveAppSettings(next);
      return next;
    });
  }, []);

  const setLanguage = useCallback(
    async (language: LanguageCode) => {
      await updateSettings({ language });
    },
    [updateSettings]
  );

  const setFontScale = useCallback(
    async (fontScale: FontScaleMode) => {
      await updateSettings({ fontScale });
    },
    [updateSettings]
  );

  const setLowBandwidth = useCallback(
    async (lowBandwidth: boolean) => {
      await updateSettings({ lowBandwidth });
    },
    [updateSettings]
  );

  const setDoubleTapExitEnabled = useCallback(
    async (doubleTapExitEnabled: boolean) => {
      await updateSettings({ doubleTapExitEnabled });
    },
    [updateSettings]
  );

  const continuePrivately = useCallback(
    async (optionalPin?: string): Promise<UserProfile> => {
      const ids = generateAnonymousId();
      const now = new Date().toISOString();
      let newProfile: UserProfile = {
        userId: ids.userId,
        numericId: ids.numericId,
        mode: 'anonymous',
        hasPin: false,
        createdAt: now,
        lastActiveAt: now,
      };
      await createOrSaveProfile(newProfile);
      if (optionalPin && /^\d{4}$/.test(optionalPin)) {
        newProfile = await savePrivatePin(optionalPin, newProfile);
      }
      setProfile(newProfile);
      setIsUnlocked(true);
      await updateSettings({ hasCompletedOnboarding: true });
      return newProfile;
    },
    [updateSettings]
  );

  const signInWithOptionalAccount = useCallback(
    async (
      email: string,
      password: string,
      mode: 'signin' | 'signup'
    ): Promise<{ ok: boolean; error?: string; remoteSynced: boolean }> => {
      const res =
        mode === 'signup'
          ? await signUpOptionalAccount(email, password)
          : await signInOptionalAccount(email, password);
      if (!res.ok) {
        return { ok: false, error: res.error, remoteSynced: false };
      }

      const ids = profile
        ? { userId: profile.userId, numericId: profile.numericId }
        : generateAnonymousId();
      const now = new Date().toISOString();
      const updatedProfile: UserProfile = {
        userId: ids.userId,
        numericId: ids.numericId,
        mode: 'registered',
        email: res.email,
        hasPin: profile?.hasPin ?? false,
        createdAt: profile?.createdAt ?? now,
        lastActiveAt: now,
      };
      await createOrSaveProfile(updatedProfile);
      setProfile(updatedProfile);
      setIsUnlocked(true);
      await updateSettings({ hasCompletedOnboarding: true });
      return { ok: true, remoteSynced: res.remoteSynced };
    },
    [profile, updateSettings]
  );

  const setupPin = useCallback(
    async (pin: string) => {
      if (!profile) return;
      const updated = await savePrivatePin(pin, profile);
      setProfile(updated);
      setIsUnlocked(true);
    },
    [profile]
  );

  const disablePin = useCallback(async () => {
    if (!profile) return;
    const updated = await removePrivatePin(profile);
    setProfile(updated);
  }, [profile]);

  const unlockWithPin = useCallback(
    async (pin: string): Promise<boolean> => {
      if (!profile) return false;
      const valid = await verifyPrivatePin(pin, profile.numericId);
      if (valid) {
        setIsUnlocked(true);
      }
      return valid;
    },
    [profile]
  );

  const lockProfile = useCallback(() => {
    if (profile?.hasPin) {
      setIsUnlocked(false);
    } else {
      setProfile(null);
      setIsUnlocked(false);
      updateSettings({ hasCompletedOnboarding: false });
    }
  }, [profile, updateSettings]);

  const resetAnonymousProfile = useCallback(async () => {
    await clearAllSecureCredentials();
    const ids = generateAnonymousId();
    const now = new Date().toISOString();
    const fresh: UserProfile = {
      userId: ids.userId,
      numericId: ids.numericId,
      mode: 'anonymous',
      hasPin: false,
      createdAt: now,
      lastActiveAt: now,
    };
    await createOrSaveProfile(fresh);
    setProfile(fresh);
    setIsUnlocked(true);
    await updateSettings({ hasCompletedOnboarding: true });
  }, [updateSettings]);

  const registerTypingFocus = useCallback((focused: boolean) => {
    isTypingFocusedRef.current = focused;
    if (focused) {
      lastTypingAtRef.current = Date.now();
    }
  }, []);

  const notifyTypingActivity = useCallback(() => {
    lastTypingAtRef.current = Date.now();
  }, []);

  const canTriggerDoubleTapExit = useCallback(() => {
    if (!settings.doubleTapExitEnabled) return false;
    if (isQuickExited) return false;
    if (isTypingFocusedRef.current) return false;
    if (Date.now() - lastTypingAtRef.current < 1500) return false;
    return true;
  }, [settings.doubleTapExitEnabled, isQuickExited]);

  const triggerQuickExit = useCallback(() => {
    try {
      Speech.stop();
    } catch {
      // ignore if speech engine isn't active
    }
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    setIsQuickExited(true);
  }, []);

  const returnFromQuickExit = useCallback(() => {
    setIsQuickExited(false);
    if (profile?.hasPin) {
      setIsUnlocked(false);
    }
  }, [profile]);

  const refreshReports = useCallback(async () => {
    const loaded = await listSavedReports();
    setReports(loaded);
  }, []);

  const createReport = useCallback(
    async (
      input: Omit<CreateReportInput, 'userId' | 'numericId'>
    ): Promise<IncidentReport> => {
      const uid = profile?.userId ?? 'User #0000';
      const numId = profile?.numericId ?? '0000';
      const created = await submitPrototypeReport({
        ...input,
        userId: uid,
        numericId: numId,
      });
      const [nextReports, nextNotifs] = await Promise.all([
        listSavedReports(),
        loadNotifications(),
      ]);
      setReports(nextReports);
      setNotifications(nextNotifs);
      return created;
    },
    [profile]
  );

  const saveLessonOffline = useCallback(async (lessonId: string) => {
    const next = await markLessonsSavedOffline([lessonId]);
    setOfflineLessonIds(next);
  }, []);

  const saveAllLessonsOffline = useCallback(async () => {
    const allIds = ALL_LESSONS.map((l) => l.id);
    const next = await markLessonsSavedOffline(allIds);
    setOfflineLessonIds(next);
  }, []);

  const readNotifications = useCallback(async () => {
    await markAllNotificationsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const deleteAllLocalData = useCallback(async () => {
    try {
      Speech.stop();
    } catch {
      // ignore
    }
    await Promise.all([
      eraseAllLocalDatabaseData(),
      clearAllSecureCredentials(),
      signOutOptionalAccount(),
    ]);
    setProfile(null);
    setReports([]);
    setOfflineLessonIds([]);
    setNotifications([]);
    setIsUnlocked(false);
    setSettings((prev) => ({
      ...DEFAULT_SETTINGS,
      language: prev.language,
      hasCompletedOnboarding: false,
    }));
  }, []);

  const t = useMemo(() => getTranslations(settings.language), [settings.language]);
  const unreadNotificationCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const value = useMemo<AppStateContextValue>(
    () => ({
      isReady,
      settings,
      t,
      profile,
      isUnlocked,
      isQuickExited,
      reports,
      offlineLessonIds,
      notifications,
      unreadNotificationCount,
      registerTypingFocus,
      notifyTypingActivity,
      canTriggerDoubleTapExit,
      setLanguage,
      setFontScale,
      setLowBandwidth,
      setDoubleTapExitEnabled,
      continuePrivately,
      signInWithOptionalAccount,
      setupPin,
      disablePin,
      unlockWithPin,
      lockProfile,
      resetAnonymousProfile,
      triggerQuickExit,
      returnFromQuickExit,
      createReport,
      refreshReports,
      saveLessonOffline,
      saveAllLessonsOffline,
      readNotifications,
      deleteAllLocalData,
    }),
    [
      isReady,
      settings,
      t,
      profile,
      isUnlocked,
      isQuickExited,
      reports,
      offlineLessonIds,
      notifications,
      unreadNotificationCount,
      registerTypingFocus,
      notifyTypingActivity,
      canTriggerDoubleTapExit,
      setLanguage,
      setFontScale,
      setLowBandwidth,
      setDoubleTapExitEnabled,
      continuePrivately,
      signInWithOptionalAccount,
      setupPin,
      disablePin,
      unlockWithPin,
      lockProfile,
      resetAnonymousProfile,
      triggerQuickExit,
      returnFromQuickExit,
      createReport,
      refreshReports,
      saveLessonOffline,
      saveAllLessonsOffline,
      readNotifications,
      deleteAllLocalData,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}
