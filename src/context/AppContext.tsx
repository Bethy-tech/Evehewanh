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
  SupportService,
  VerificationStatus,
} from "@/types/shecanreach";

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
    if (lang === "en" || lang === "am") {
      setLanguageState(lang);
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
