"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { SAMPLE_SUPPORT_SERVICES } from "@/data/sampleServices";
import { getDictionary, type TranslationDictionary } from "@/features/i18n/translations";
import type {
  AccessibilitySettings,
  LanguageCode,
  LocalReportSummary,
  SupportService,
  VerificationStatus,
  VoiceNoteEvidence,
} from "@/types/shecanreach";

const STORAGE_KEYS = {
  lang: "eve_lang_v1",
  userId: "eve_user_id_v1",
  pinHash: "eve_pin_hash_v1",
  pinSalt: "eve_pin_salt_v1",
  sessionUnlocked: "eve_session_unlocked_v1",
  voiceNotes: "eve_voice_evidence_v1",
  lessons: "eve_completed_lessons_v1",
  reports: "eve_local_reports_v1",
} as const;

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function constantTimeHexEqual(left: string, right: string): boolean {
  if (left.length !== right.length) return false;
  let mismatch = 0;
  for (let i = 0; i < left.length; i++) {
    mismatch |= left.charCodeAt(i) ^ right.charCodeAt(i);
  }
  return mismatch === 0;
}

async function derivePinHash(pin: string, saltHex: string): Promise<string | null> {
  if (!globalThis.crypto?.subtle) return null;
  const salt = new Uint8Array(
    saltHex.match(/.{1,2}/g)?.map((byte) => Number.parseInt(byte, 16)) ?? []
  );
  if (salt.length !== 16) return null;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(pin),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt,
      iterations: 120_000,
    },
    key,
    256
  );
  return bytesToHex(new Uint8Array(bits));
}

interface AppContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDictionary;
  accessibility: AccessibilitySettings;
  toggleReducedMotion: () => void;
  toggleHighContrast: () => void;
  toggleLargeText: () => void;
  services: SupportService[];
  addSampleService: (service: Omit<SupportService, "id" | "isDemonstrationEntry">) => void;
  updateSampleService: (id: string, patch: Partial<SupportService>) => void;
  removeSampleService: (id: string) => void;
  updateVerificationStatus: (id: string, status: VerificationStatus, date: string) => void;
  resetSampleDirectory: () => void;
  // EVE Privacy, Weather Disguise, PIN, Evidence & Learning State
  hydrated: boolean;
  isWeatherDisguised: boolean;
  hasPin: boolean;
  userId: string;
  enterWeatherDisguise: () => void;
  unlockSession: () => void;
  verifyPin: (pin: string) => Promise<boolean>;
  setupPin: (pin: string) => Promise<boolean>;
  disablePin: () => void;
  resetAnonymousIdentity: () => void;
  voiceEvidence: VoiceNoteEvidence[];
  addVoiceEvidence: (note: VoiceNoteEvidence) => void;
  removeVoiceEvidence: (id: string) => void;
  completedLessonIds: string[];
  toggleLessonCompleted: (lessonId: string) => void;
  savedReports: LocalReportSummary[];
  addLocalReport: (report: LocalReportSummary) => void;
  clearAllLocalProfileData: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function prefersReducedMotionOnClient(): boolean {
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  return false;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("en");
  const [services, setServices] = useState<SupportService[]>(SAMPLE_SUPPORT_SERVICES);
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(() => ({
    reducedMotion: prefersReducedMotionOnClient(),
    highContrast: false,
    largeText: false,
  }));

  const [hydrated, setHydrated] = useState(false);
  const [isWeatherDisguised, setIsWeatherDisguised] = useState(true);
  const [hasPin, setHasPin] = useState(false);
  const [userId, setUserId] = useState("User #4821");
  const [voiceEvidence, setVoiceEvidence] = useState<VoiceNoteEvidence[]>([]);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [savedReports, setSavedReports] = useState<LocalReportSummary[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    queueMicrotask(() => {
      try {
        const savedLang = localStorage.getItem(STORAGE_KEYS.lang) as LanguageCode | null;
        if (savedLang === "en" || savedLang === "am" || savedLang === "om") {
          setLanguageState(savedLang);
        }

        let storedUid = localStorage.getItem(STORAGE_KEYS.userId);
        if (!storedUid) {
          storedUid = `User #${Math.floor(1000 + Math.random() * 9000)}`;
          localStorage.setItem(STORAGE_KEYS.userId, storedUid);
        }
        setUserId(storedUid);

        const storedPinHash = localStorage.getItem(STORAGE_KEYS.pinHash);
        const storedPinSalt = localStorage.getItem(STORAGE_KEYS.pinSalt);
        if (storedPinHash && !storedPinSalt) {
          localStorage.removeItem(STORAGE_KEYS.pinHash);
        }
        setHasPin(Boolean(storedPinHash && storedPinSalt));

        const rawNotes = localStorage.getItem(STORAGE_KEYS.voiceNotes);
        if (rawNotes) setVoiceEvidence(JSON.parse(rawNotes) as VoiceNoteEvidence[]);

        const rawLessons = localStorage.getItem(STORAGE_KEYS.lessons);
        if (rawLessons) setCompletedLessonIds(JSON.parse(rawLessons) as string[]);

        const rawReports = localStorage.getItem(STORAGE_KEYS.reports);
        if (rawReports) setSavedReports(JSON.parse(rawReports) as LocalReportSummary[]);
      } catch {
        // ignore storage errors in restricted environments
      } finally {
        setHydrated(true);
      }
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => {
      setAccessibility((prev) => ({ ...prev, reducedMotion: event.matches }));
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.classList.toggle("reduce-motion", accessibility.reducedMotion);
    root.classList.toggle("high-contrast", accessibility.highContrast);
    root.classList.toggle("large-text", accessibility.largeText);
  }, [language, accessibility]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    if (lang === "en" || lang === "am" || lang === "om") {
      setLanguageState(lang);
      try {
        localStorage.setItem(STORAGE_KEYS.lang, lang);
      } catch {
        // ignore
      }
    }
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setAccessibility((prev) => ({ ...prev, reducedMotion: !prev.reducedMotion }));
  }, []);

  const toggleHighContrast = useCallback(() => {
    setAccessibility((prev) => ({ ...prev, highContrast: !prev.highContrast }));
  }, []);

  const toggleLargeText = useCallback(() => {
    setAccessibility((prev) => ({ ...prev, largeText: !prev.largeText }));
  }, []);

  const addSampleService = useCallback(
    (input: Omit<SupportService, "id" | "isDemonstrationEntry">) => {
      const id = `sample-custom-${Math.random().toString(36).slice(2, 8)}`;
      setServices((prev) => [{ ...input, id, isDemonstrationEntry: true }, ...prev]);
    },
    []
  );

  const updateSampleService = useCallback((id: string, patch: Partial<SupportService>) => {
    setServices((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  }, []);

  const removeSampleService = useCallback((id: string) => {
    setServices((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateVerificationStatus = useCallback(
    (id: string, verificationStatus: VerificationStatus, lastVerifiedDate: string) => {
      setServices((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, verificationStatus, lastVerifiedDate }
            : item
        )
      );
    },
    []
  );

  const resetSampleDirectory = useCallback(() => {
    setServices(SAMPLE_SUPPORT_SERVICES);
  }, []);

  const enterWeatherDisguise = useCallback(() => {
    setIsWeatherDisguised(true);
    try {
      sessionStorage.removeItem(STORAGE_KEYS.sessionUnlocked);
      window.history.replaceState({}, "", "/");
    } catch {
      // ignore
    }
  }, []);

  const unlockSession = useCallback(() => {
    setIsWeatherDisguised(false);
  }, []);

  const verifyPin = useCallback(async (pin: string): Promise<boolean> => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.pinHash);
      const salt = localStorage.getItem(STORAGE_KEYS.pinSalt);
      if (!stored || !salt) return false;
      const derived = await derivePinHash(pin, salt);
      return derived !== null && constantTimeHexEqual(derived, stored);
    } catch {
      return false;
    }
  }, []);

  const setupPin = useCallback(async (pin: string): Promise<boolean> => {
    if (!/^\d{4}$/.test(pin) || !globalThis.crypto?.getRandomValues || !globalThis.crypto?.subtle) {
      return false;
    }
    try {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const saltHex = bytesToHex(salt);
      const hash = await derivePinHash(pin, saltHex);
      if (!hash) return false;
      localStorage.setItem(STORAGE_KEYS.pinSalt, saltHex);
      localStorage.setItem(STORAGE_KEYS.pinHash, hash);
      setHasPin(true);
      return true;
    } catch {
      return false;
    }
  }, []);

  const disablePin = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEYS.pinHash);
      localStorage.removeItem(STORAGE_KEYS.pinSalt);
      setHasPin(false);
    } catch {
      // ignore
    }
  }, []);

  const resetAnonymousIdentity = useCallback(() => {
    const freshUid = `User #${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      localStorage.removeItem(STORAGE_KEYS.pinHash);
      localStorage.removeItem(STORAGE_KEYS.pinSalt);
      localStorage.setItem(STORAGE_KEYS.userId, freshUid);
    } catch {
      // ignore
    }
    setUserId(freshUid);
    setHasPin(false);
    setIsWeatherDisguised(true);
  }, []);

  const addVoiceEvidence = useCallback((note: VoiceNoteEvidence) => {
    setVoiceEvidence((prev) => {
      const next = [note, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.voiceNotes, JSON.stringify(next));
      } catch {
        // ignore quota limits
      }
      return next;
    });
  }, []);

  const removeVoiceEvidence = useCallback((id: string) => {
    setVoiceEvidence((prev) => {
      const next = prev.filter((n) => n.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.voiceNotes, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const toggleLessonCompleted = useCallback((lessonId: string) => {
    setCompletedLessonIds((prev) => {
      const next = prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      try {
        localStorage.setItem(STORAGE_KEYS.lessons, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const addLocalReport = useCallback((report: LocalReportSummary) => {
    setSavedReports((prev) => {
      const next = [report, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const clearAllLocalProfileData = useCallback(() => {
    try {
      Object.values(STORAGE_KEYS).forEach((k) => {
        localStorage.removeItem(k);
        sessionStorage.removeItem(k);
      });
    } catch {
      // ignore
    }
    const freshUid = `User #${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      localStorage.setItem(STORAGE_KEYS.userId, freshUid);
    } catch {
      // ignore
    }
    setUserId(freshUid);
    setHasPin(false);
    setVoiceEvidence([]);
    setCompletedLessonIds([]);
    setSavedReports([]);
    setIsWeatherDisguised(true);
  }, []);

  const t = useMemo(() => getDictionary(language), [language]);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      setLanguage,
      t,
      accessibility,
      toggleReducedMotion,
      toggleHighContrast,
      toggleLargeText,
      services,
      addSampleService,
      updateSampleService,
      removeSampleService,
      updateVerificationStatus,
      resetSampleDirectory,
      hydrated,
      isWeatherDisguised,
      hasPin,
      userId,
      enterWeatherDisguise,
      unlockSession,
      verifyPin,
      setupPin,
      disablePin,
      resetAnonymousIdentity,
      voiceEvidence,
      addVoiceEvidence,
      removeVoiceEvidence,
      completedLessonIds,
      toggleLessonCompleted,
      savedReports,
      addLocalReport,
      clearAllLocalProfileData,
    }),
    [
      language,
      setLanguage,
      t,
      accessibility,
      toggleReducedMotion,
      toggleHighContrast,
      toggleLargeText,
      services,
      addSampleService,
      updateSampleService,
      removeSampleService,
      updateVerificationStatus,
      resetSampleDirectory,
      hydrated,
      isWeatherDisguised,
      hasPin,
      userId,
      enterWeatherDisguise,
      unlockSession,
      verifyPin,
      setupPin,
      disablePin,
      resetAnonymousIdentity,
      voiceEvidence,
      addVoiceEvidence,
      removeVoiceEvidence,
      completedLessonIds,
      toggleLessonCompleted,
      savedReports,
      addLocalReport,
      clearAllLocalProfileData,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
