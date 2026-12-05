"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  Banknote,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Compass,
  CircleHelp,
  ExternalLink,
  FileText,
  Heart,
  HeartHandshake,
  HeartPulse,
  Info,
  Languages,
  MapPin,
  Mic,
  MicOff,
  Phone,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  X,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  ETHIOPIAN_REPORT_REGIONS,
  GUIDED_SUPPORT_NEEDS,
  INCIDENT_CATEGORIES,
  INCIDENT_TIMEFRAMES,
  SAFETY_STATUSES,
  SUPPORT_NEEDS,
  reportCategoryStepSchema,
  reportSafetyStepSchema,
  reportSupportStepSchema,
  type GuidedSupportNeed,
  type IncidentCategory,
  type IncidentTimeframe,
  type ReportFormInput,
  type ReportFormValues,
  type SafetyStatus,
  type SupportNeed,
} from "@/features/reporting/schema";
import { Container } from "@/components/ui/Container";
import type {
  EthiopianService,
  EthiopianServiceCategory,
} from "@/types/shecanreach";

type ReportStep = 1 | 2 | 3 | 4 | 5 | 6;
type DirectoryStatus = "idle" | "loading" | "loaded" | "error";

const SUPPORT_SERVICE_CATEGORIES: Record<
  Exclude<SupportNeed, "unsure">,
  EthiopianServiceCategory[]
> = {
  emotional: ["psychosocial", "gbv-support"],
  medical: ["medical", "one-stop-centre", "gbv-support"],
  legal: ["legal", "womens-rights", "government", "gbv-support"],
  protection: ["protection-shelter", "one-stop-centre", "gbv-support"],
  options: ["legal", "psychosocial", "womens-rights", "gbv-support"],
};

const INCIDENT_SERVICE_CATEGORIES: Partial<
  Record<IncidentCategory, EthiopianServiceCategory[]>
> = {
  physical_violence: ["medical", "one-stop-centre", "protection-shelter"],
  emotional_abuse: ["psychosocial", "gbv-support"],
  sexual_violence: ["medical", "one-stop-centre", "psychosocial", "protection-shelter"],
  economic_abuse: ["legal", "womens-rights", "gbv-support"],
};

const ETHIOPIAN_SERVICE_CATEGORIES: EthiopianServiceCategory[] = [
  "legal",
  "medical",
  "psychosocial",
  "one-stop-centre",
  "protection-shelter",
  "womens-rights",
  "gbv-support",
  "government",
];

const INCIDENT_ICONS: Record<IncidentCategory, LucideIcon> = {
  physical_violence: ShieldAlert,
  emotional_abuse: Heart,
  sexual_violence: HeartPulse,
  economic_abuse: Banknote,
  other: CircleHelp,
};

const SUPPORT_ICONS: Record<SupportNeed, LucideIcon> = {
  emotional: Heart,
  medical: Stethoscope,
  legal: Scale,
  protection: ShieldCheck,
  options: Compass,
  unsure: CircleHelp,
};

const TIMEFRAME_ICONS: Record<IncidentTimeframe, LucideIcon> = {
  today: CalendarDays,
  this_week: CalendarDays,
  this_month: CalendarDays,
  earlier: Clock3,
  unsure: CircleHelp,
};

const SAFETY_ICONS: Record<SafetyStatus, LucideIcon> = {
  safe: ShieldCheck,
  need_help: ShieldAlert,
  unsure: CircleHelp,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isOptionalString(value: unknown): value is string | undefined {
  return value === undefined || typeof value === "string";
}

function isHttpUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function isEthiopianService(value: unknown): value is EthiopianService {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.officialName === "string" &&
    ETHIOPIAN_SERVICE_CATEGORIES.includes(value.category as EthiopianServiceCategory) &&
    typeof value.description === "string" &&
    isStringArray(value.servicesOffered) &&
    typeof value.region === "string" &&
    typeof value.city === "string" &&
    typeof value.locationVerified === "boolean" &&
    typeof value.contactVerified === "boolean" &&
    typeof value.hoursVerified === "boolean" &&
    typeof value.eligibility === "string" &&
    isStringArray(value.languages) &&
    isOptionalString(value.officialNameAm) &&
    isOptionalString(value.descriptionAm) &&
    isOptionalString(value.physicalAddress) &&
    isOptionalString(value.mapQuery) &&
    isOptionalString(value.phone) &&
    isOptionalString(value.officialChannel) &&
    isOptionalString(value.operatingHours) &&
    isOptionalString(value.verificationNotes) &&
    (value.servicesOfferedAm === undefined || isStringArray(value.servicesOfferedAm)) &&
    (value.website === undefined || isHttpUrl(value.website)) &&
    isHttpUrl(value.sourceUrl) &&
    typeof value.sourceName === "string" &&
    typeof value.lastVerifiedDate === "string" &&
    (value.verificationStatus === "verified_direct" ||
      value.verificationStatus === "verified_partner_source" ||
      value.verificationStatus === "needs_confirmation")
  );
}

function getDefaultValues(language: string): ReportFormInput {
  return {
    incidentCategories: [],
    incidentTimeframe: "",
    safetyStatus: "",
    supportNeeds: [],
    guidedNeed: undefined,
    region: "prefer_not",
    preferredLanguage: language === "am" || language === "om" ? language : "en",
    note: "",
    photoDescription: "",
  };
}

function IconChoice({
  selected,
  children,
  onClick,
  description,
  icon,
  className = "",
}: {
  selected: boolean;
  children: React.ReactNode;
  onClick: () => void;
  description?: string;
  icon: LucideIcon;
  className?: string;
}) {
  const Icon = icon;
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum ${
        selected
          ? "report-choice--selected border-plum bg-lavender/75 text-plum shadow-sm"
          : "border-border bg-white text-ink hover:-translate-y-0.5 hover:border-plum/45 hover:bg-surface hover:shadow-sm"
      } ${className}`}
    >
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
        selected ? "bg-white text-plum" : "bg-surface text-ink-muted"
      }`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{children}</span>
        {description && (
          <span className="mt-1 block text-xs leading-relaxed text-ink-muted">
            {description}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
          selected ? "bg-plum text-white" : "border border-border text-transparent"
        }`}
      >
        <Check className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}

export function ReportingDemoView() {
  const { language, t } = useApp();
  const [step, setStep] = useState<ReportStep>(1);
  const [photoUrl, setPhotoUrl] = useState("");
  const [voiceUrl, setVoiceUrl] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [evidenceError, setEvidenceError] = useState("");
  const [evidenceConsent, setEvidenceConsent] = useState(false);
  const [services, setServices] = useState<EthiopianService[]>([]);
  const [directoryStatus, setDirectoryStatus] = useState<DirectoryStatus>("idle");
  const [directoryRetry, setDirectoryRetry] = useState(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const voiceChunksRef = useRef<Blob[]>([]);
  const discardRecordingRef = useRef(false);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const questionScrollTimerRef = useRef<number | null>(null);
  const autoAdvanceLockedRef = useRef(false);
  const safetyQuestionRef = useRef<HTMLDivElement | null>(null);

  const form = useForm<ReportFormInput, unknown, ReportFormValues>({
    mode: "onTouched",
    defaultValues: getDefaultValues(language),
  });
  const values = useWatch({ control: form.control });
  const selectedCategories = useMemo<IncidentCategory[]>(
    () => values.incidentCategories ?? [],
    [values.incidentCategories]
  );
  const selectedNeeds = useMemo<SupportNeed[]>(
    () => values.supportNeeds ?? [],
    [values.supportNeeds]
  );

  useEffect(() => {
    if (step !== 6) return;

    const controller = new AbortController();
    let active = true;

    const loadServices = async () => {
      try {
        const response = await fetch("/api/services", { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Directory request failed with status ${response.status}`);
        }

        const payload: unknown = await response.json();
        if (
          !isRecord(payload) ||
          !Array.isArray(payload.services) ||
          !payload.services.every(isEthiopianService)
        ) {
          throw new Error("Directory response did not contain valid service records");
        }

        if (active) {
          setServices(payload.services);
          setDirectoryStatus("loaded");
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        if (active) setDirectoryStatus("error");
      }
    };

    void loadServices();
    return () => {
      active = false;
      controller.abort();
    };
  }, [step, directoryRetry]);

  useEffect(() => {
    return () => {
      if (recorderRef.current?.state === "recording") {
        discardRecordingRef.current = true;
        recorderRef.current.stop();
      }
      if (photoUrl) URL.revokeObjectURL(photoUrl);
      if (voiceUrl) URL.revokeObjectURL(voiceUrl);
    };
  }, [photoUrl, voiceUrl]);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
      if (questionScrollTimerRef.current !== null) {
        window.clearTimeout(questionScrollTimerRef.current);
      }
    };
  }, []);

  const moveToStep = (nextStep: ReportStep) => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    autoAdvanceLockedRef.current = false;
    setStep(nextStep);
  };

  const autoAdvanceToStep = (nextStep: ReportStep, delay = 240) => {
    if (autoAdvanceLockedRef.current) return;
    autoAdvanceLockedRef.current = true;
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      autoAdvanceTimerRef.current = null;
      autoAdvanceLockedRef.current = false;
      setStep(nextStep);
    }, delay);
  };

  const focusSafetyQuestion = () => {
    if (questionScrollTimerRef.current !== null) {
      window.clearTimeout(questionScrollTimerRef.current);
    }
    questionScrollTimerRef.current = window.setTimeout(() => {
      questionScrollTimerRef.current = null;
      const reducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      safetyQuestionRef.current?.scrollIntoView?.({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }, 180);
  };

  const toggleCategory = (category: IncidentCategory) => {
    const next = selectedCategories.includes(category)
      ? selectedCategories.filter((item) => item !== category)
      : [...selectedCategories, category];
    form.setValue("incidentCategories", next, { shouldDirty: true });
    form.clearErrors("incidentCategories");
  };

  const toggleSupportNeed = (need: SupportNeed) => {
    const next: SupportNeed[] =
      need === "unsure"
        ? selectedNeeds.includes("unsure")
          ? []
          : ["unsure"]
        : selectedNeeds.includes(need)
          ? selectedNeeds.filter((item) => item !== need)
          : [...selectedNeeds.filter((item) => item !== "unsure"), need];
    form.setValue("supportNeeds", next, { shouldDirty: true });
    form.clearErrors("supportNeeds");
    if (!next.includes("unsure")) {
      form.setValue("guidedNeed", undefined, { shouldDirty: true });
      form.clearErrors("guidedNeed");
    }
  };

  const handlePhoto = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!evidenceConsent) {
      event.target.value = "";
      setEvidenceError(t.report.evidenceConsentRequired);
      return;
    }
    const file = event.target.files?.[0];
    setEvidenceError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      event.target.value = "";
      setEvidenceError(t.report.imageOnly);
      return;
    }
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
  };

  const removePhoto = () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl("");
    form.setValue("photoDescription", "", { shouldDirty: true });
    form.clearErrors("photoDescription");
  };

  const startVoiceEvidence = async () => {
    if (!evidenceConsent) {
      setEvidenceError(t.report.evidenceConsentRequired);
      return;
    }
    setEvidenceError("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setEvidenceError(t.report.mediaUnavailable);
      return;
    }

    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      voiceChunksRef.current = [];
      discardRecordingRef.current = false;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) voiceChunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        stream?.getTracks().forEach((track) => track.stop());
        setIsRecording(false);
        if (discardRecordingRef.current) {
          discardRecordingRef.current = false;
          voiceChunksRef.current = [];
          return;
        }
        if (voiceUrl) URL.revokeObjectURL(voiceUrl);
        const blob = new Blob(voiceChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        voiceChunksRef.current = [];
        setVoiceUrl(URL.createObjectURL(blob));
      };
      recorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      stream?.getTracks().forEach((track) => track.stop());
      setEvidenceError(t.report.microphoneDenied);
    }
  };

  const stopVoiceEvidence = () => {
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  };

  const removeVoiceEvidence = () => {
    if (isRecording && recorderRef.current?.state === "recording") {
      discardRecordingRef.current = true;
      recorderRef.current.stop();
    }
    if (voiceUrl) URL.revokeObjectURL(voiceUrl);
    setVoiceUrl("");
  };

  const cancelAndClear = () => {
    if (recorderRef.current?.state === "recording") {
      discardRecordingRef.current = true;
      recorderRef.current.stop();
    }
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    if (voiceUrl) URL.revokeObjectURL(voiceUrl);
    setPhotoUrl("");
    setVoiceUrl("");
    setIsRecording(false);
    setEvidenceError("");
    setEvidenceConsent(false);
    form.reset(getDefaultValues(language));
    setServices([]);
    setDirectoryStatus("idle");
    moveToStep(1);
  };

  const validateStep = (
    schema:
      | typeof reportCategoryStepSchema
      | typeof reportSafetyStepSchema
      | typeof reportSupportStepSchema,
    fields: Array<keyof ReportFormInput>
  ): boolean => {
    form.clearErrors(fields);
    const result = schema.safeParse(form.getValues());
    if (result.success) return true;

    result.error.issues.forEach((issue) => {
      const field = issue.path[0];
      if (typeof field === "string") {
        form.setError(field as keyof ReportFormInput, {
          type: "manual",
          message: issue.message,
        });
      }
    });
    return false;
  };

  const continueFrom = (
    schema:
      | typeof reportCategoryStepSchema
      | typeof reportSafetyStepSchema
      | typeof reportSupportStepSchema,
    fields: Array<keyof ReportFormInput>,
    nextStep: ReportStep
  ) => {
    if (validateStep(schema, fields)) moveToStep(nextStep);
  };

  const requestedServiceCategories = useMemo(() => {
    const categories = new Set<EthiopianServiceCategory>();
    const needs: SupportNeed[] = selectedNeeds.includes("unsure")
      ? values.guidedNeed
        ? [values.guidedNeed]
        : []
      : selectedNeeds;

    needs.forEach((need) => {
      if (need !== "unsure") {
        SUPPORT_SERVICE_CATEGORIES[need].forEach((category) => categories.add(category));
      }
    });

    selectedCategories.forEach((category) => {
      INCIDENT_SERVICE_CATEGORIES[category]?.forEach((serviceCategory) =>
        categories.add(serviceCategory)
      );
    });

    if (values.safetyStatus === "need_help") {
      SUPPORT_SERVICE_CATEGORIES.protection.forEach((category) =>
        categories.add(category)
      );
    }

    return categories;
  }, [selectedCategories, selectedNeeds, values.guidedNeed, values.safetyStatus]);

  const matchingServices = useMemo(() => {
    const region = values.region;
    return services
      .filter(
        (service) =>
          service.verificationStatus !== "needs_confirmation" &&
          requestedServiceCategories.has(service.category) &&
          (region === "prefer_not" ||
            !region ||
            service.region.toLowerCase().includes("national") ||
            service.region.toLowerCase() === region.toLowerCase() ||
            service.city.toLowerCase().includes(region.toLowerCase()))
      )
      .sort((left, right) => left.officialName.localeCompare(right.officialName));
  }, [services, requestedServiceCategories, values.region]);

  const languageName =
    values.preferredLanguage === "am"
      ? "አማርኛ"
      : values.preferredLanguage === "om"
        ? "Afaan Oromoo"
        : values.preferredLanguage === "ti"
          ? "ትግርኛ"
          : "English";

  const currentProgressLabel = t.report.progressLabel.replace(
    "{current}",
    String(step)
  );

  const getNoteError = () => {
    const message = form.formState.errors.note?.message;
    if (!message) return "";
    return String(message).includes("240")
      ? t.report.noteTooLong
      : t.report.notePii;
  };

  const getPhotoDescriptionError = () => {
    const message = form.formState.errors.photoDescription?.message;
    if (!message) return "";
    return String(message).includes("120")
      ? t.report.photoDescriptionTooLong
      : t.report.photoDescriptionPii;
  };

  return (
    <section className="bg-white py-8 sm:py-12">
      <Container className="max-w-3xl">
        <div className="mb-8">
          <div className="flex items-center justify-between gap-3 text-xs font-semibold text-ink-muted">
            <span>{t.nav.report}</span>
            <span aria-live="polite">{currentProgressLabel}</span>
          </div>
          <nav
            aria-label={currentProgressLabel}
            className="journey-progress relative mt-5 px-1"
          >
            <div aria-hidden="true" className="journey-progress__track">
              <div
                className="journey-progress__fill"
                style={{ width: `${((step - 1) / 5) * 100}%` }}
              />
            </div>
            <ol className="relative z-10 grid grid-cols-6">
              {t.report.steps.map((label, index) => {
                const stage = index + 1;
                const isCurrent = stage === step;
                const isComplete = stage < step;
                return (
                  <li key={label} className="flex min-w-0 flex-col items-center text-center">
                    <span
                      aria-current={isCurrent ? "step" : undefined}
                      title={label}
                      className={`flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-bold transition-all duration-300 sm:h-7 sm:w-7 sm:text-xs ${
                        isCurrent
                          ? "report-step-indicator--current border-plum bg-plum text-white"
                          : isComplete
                            ? "border-plum bg-white text-plum"
                            : "border-border bg-white text-ink-muted"
                      }`}
                    >
                      {isComplete ? <Check className="h-3.5 w-3.5" /> : stage}
                    </span>
                    <span className={`mt-2 hidden max-w-full truncate text-[10px] sm:block ${
                      isCurrent ? "font-semibold text-plum" : "text-ink-muted"
                    }`}>
                      {label}
                    </span>
                  </li>
                );
              })}
            </ol>
          </nav>
          <p className="mt-2 text-right text-[11px] font-medium text-ink-muted sm:hidden">
            {t.report.steps[step - 1]}
          </p>
        </div>

        {step === 1 && (
          <div key={step} className="report-step-enter mx-auto max-w-xl rounded-3xl border border-border bg-surface/60 p-6 sm:p-10">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-lavender text-plum">
              <HeartHandshake className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="text-center font-serif text-3xl text-plum sm:text-4xl">
              {t.report.welcomeTitle}
            </h1>
            <p className="mx-auto mt-3 max-w-md text-center text-base leading-relaxed text-ink-muted">
              {t.report.welcomeBody}
            </p>
            <p className="mt-6 rounded-2xl border border-border bg-white p-4 text-sm leading-relaxed text-ink-muted">
              <Info className="mr-2 inline h-4 w-4 text-plum" aria-hidden="true" />
              {t.report.privacyNote}
            </p>
            <button
              type="button"
              onClick={() => moveToStep(2)}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
            >
              {t.report.categoryQuestion}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div key={step} className="report-step-enter">
            <h1 className="font-serif text-3xl text-plum sm:text-4xl">
              {t.report.categoryQuestion}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {t.report.categoryPrompt}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {INCIDENT_CATEGORIES.map((category) => {
                const copy = t.report.categories[category];
                return (
                  <IconChoice
                    key={category}
                    selected={selectedCategories.includes(category)}
                    onClick={() => toggleCategory(category)}
                    description={copy.description}
                    icon={INCIDENT_ICONS[category]}
                    className="min-h-24"
                  >
                    {copy.label}
                  </IconChoice>
                );
              })}
            </div>
            {form.formState.errors.incidentCategories && (
              <p className="mt-3 text-sm text-red-700" role="alert">
                {t.report.categoryRequired}
              </p>
            )}
            <details className="mt-5 rounded-2xl border border-border bg-surface/50 p-4">
              <summary className="cursor-pointer text-sm font-semibold text-plum">
                {t.report.optionalNote}
              </summary>
              <p className="mt-2 text-xs text-ink-muted">{t.report.notePrompt}</p>
              <textarea
                rows={3}
                maxLength={240}
                {...form.register("note", {
                  onChange: () => form.clearErrors("note"),
                })}
                className="mt-3 w-full resize-y rounded-xl border border-border bg-white p-3 text-sm text-ink focus:border-plum focus:outline-none"
              />
              {getNoteError() && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {getNoteError()}
                </p>
              )}
            </details>
            <StepControls
              backLabel={t.report.back}
              continueLabel={t.report.next}
              cancelLabel={t.report.cancel}
              onBack={() => moveToStep(1)}
              onCancel={cancelAndClear}
              onContinue={() =>
                continueFrom(
                  reportCategoryStepSchema,
                  ["incidentCategories", "note"],
                  3
                )
              }
            />
          </div>
        )}

        {step === 3 && (
          <div key={step} className="report-step-enter">
            <h1 className="font-serif text-3xl text-plum sm:text-4xl">
              {t.report.timeQuestion}
            </h1>
            <div className="mt-4">
              <h2 className="text-base font-semibold text-ink">{t.report.timeQuestion}</h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {INCIDENT_TIMEFRAMES.map((timeframe) => (
                  <ChoiceButton
                    key={timeframe}
                    selected={values.incidentTimeframe === timeframe}
                    icon={TIMEFRAME_ICONS[timeframe]}
                    onClick={() => {
                      form.setValue("incidentTimeframe", timeframe, {
                        shouldDirty: true,
                      });
                      form.clearErrors("incidentTimeframe");
                      focusSafetyQuestion();
                    }}
                  >
                    {t.report.timeframes[timeframe]}
                  </ChoiceButton>
                ))}
              </div>
              {form.formState.errors.incidentTimeframe && (
                <p className="mt-2 text-sm text-red-700" role="alert">
                  {t.report.timeRequired}
                </p>
              )}
            </div>

            <div ref={safetyQuestionRef} className="mt-7 scroll-mt-24">
              <h2 className="text-base font-semibold text-ink">{t.report.safetyQuestion}</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {SAFETY_STATUSES.map((status) => (
                  <ChoiceButton
                    key={status}
                    selected={values.safetyStatus === status}
                    icon={SAFETY_ICONS[status]}
                    onClick={() => {
                      form.setValue("safetyStatus", status, {
                        shouldDirty: true,
                      });
                      if (
                        validateStep(reportSafetyStepSchema, [
                          "incidentTimeframe",
                          "safetyStatus",
                        ])
                      ) {
                        autoAdvanceToStep(4, status === "need_help" ? 420 : 240);
                      }
                    }}
                  >
                    {t.report.safetyOptions[status]}
                  </ChoiceButton>
                ))}
              </div>
              {form.formState.errors.safetyStatus && (
                <p className="mt-2 text-sm text-red-700" role="alert">
                  {t.report.safetyRequired}
                </p>
              )}
            </div>

            {values.safetyStatus === "need_help" && (
              <div className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-4" role="alert">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
                  <div>
                    <h2 className="font-semibold text-amber-950">
                      {t.report.safetyAlertTitle}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-amber-950">
                      {t.report.safetyAlertBody}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDirectoryStatus("loading");
                        moveToStep(6);
                      }}
                      className="mt-3 text-sm font-semibold text-plum underline underline-offset-2"
                    >
                      {t.report.safetyOptionsNow}
                    </button>
                  </div>
                </div>
              </div>
            )}

            <StepControls
              backLabel={t.report.back}
              continueLabel={t.report.next}
              cancelLabel={t.report.cancel}
              onBack={() => moveToStep(2)}
              onCancel={cancelAndClear}
              onContinue={() =>
                continueFrom(
                  reportSafetyStepSchema,
                  ["incidentTimeframe", "safetyStatus"],
                  4
                )
              }
            />
          </div>
        )}

        {step === 4 && (
          <div key={step} className="report-step-enter">
            <h1 className="font-serif text-3xl text-plum sm:text-4xl">
              {t.report.supportQuestion}
            </h1>
            <p className="mt-2 text-sm text-ink-muted">{t.report.supportPrompt}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {SUPPORT_NEEDS.map((need) => (
                <IconChoice
                  key={need}
                  selected={selectedNeeds.includes(need)}
                  onClick={() => toggleSupportNeed(need)}
                  icon={SUPPORT_ICONS[need]}
                >
                  {t.report.supportOptions[need]}
                </IconChoice>
              ))}
            </div>
            {form.formState.errors.supportNeeds && (
              <p className="mt-2 text-sm text-red-700" role="alert">
                {t.report.supportRequired}
              </p>
            )}

            {selectedNeeds.includes("unsure") && (
              <div className="mt-5 rounded-2xl border border-border bg-surface/60 p-4">
                <h2 className="font-semibold text-plum">{t.report.guidedTitle}</h2>
                <p className="mt-1 text-sm text-ink-muted">{t.report.guidedQuestion}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {GUIDED_SUPPORT_NEEDS.map((need: GuidedSupportNeed) => (
                    <ChoiceButton
                      key={need}
                      selected={values.guidedNeed === need}
                      icon={SUPPORT_ICONS[need]}
                      onClick={() => {
                        form.setValue("guidedNeed", need, {
                          shouldDirty: true,
                        });
                        if (
                          validateStep(reportSupportStepSchema, [
                            "supportNeeds",
                            "guidedNeed",
                            "photoDescription",
                          ])
                        ) {
                          autoAdvanceToStep(5);
                        }
                      }}
                    >
                      {t.report.guidedOptions[need]}
                    </ChoiceButton>
                  ))}
                </div>
                {form.formState.errors.guidedNeed && (
                  <p className="mt-2 text-sm text-red-700" role="alert">
                    {t.report.guidedRequired}
                  </p>
                )}
              </div>
            )}

            <details className="mt-5 rounded-2xl border border-border bg-white p-4">
              <summary className="cursor-pointer text-sm font-semibold text-plum">
                {t.report.optionalSettings}
              </summary>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-ink">
                  {t.report.regionLabel}
                  <select
                    {...form.register("region")}
                    className="mt-2 w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm"
                  >
                    <option value="prefer_not">{t.report.regionNotSpecified}</option>
                    {ETHIOPIAN_REPORT_REGIONS.map((region) => (
                      <option key={region} value={region}>{region}</option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-medium text-ink">
                  {t.report.languageLabel}
                  <select
                    {...form.register("preferredLanguage")}
                    className="mt-2 w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm"
                  >
                    <option value="en">English</option>
                    <option value="am">አማርኛ (Amharic)</option>
                    <option value="om">Afaan Oromoo</option>
                    <option value="ti">ትግርኛ (Tigrinya)</option>
                  </select>
                </label>
              </div>
            </details>

            <details className="mt-4 rounded-2xl border border-border bg-white p-4">
              <summary className="cursor-pointer text-sm font-semibold text-plum">
                {t.report.evidenceTitle}
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                {t.report.evidenceDescription}
              </p>
              <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={evidenceConsent}
                  onChange={(event) => {
                    setEvidenceError("");
                    setEvidenceConsent(event.target.checked);
                  }}
                  className="mt-1 h-4 w-4 shrink-0 accent-plum"
                />
                <span>{t.report.evidenceConsent}</span>
              </label>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-ink">
                    {t.report.photoLabel}
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      disabled={!evidenceConsent}
                      onChange={handlePhoto}
                      className="mt-2 block w-full text-xs text-ink-muted file:mr-3 file:rounded-full file:border-0 file:bg-lavender file:px-3 file:py-2 file:text-xs file:font-semibold file:text-plum disabled:opacity-50"
                    />
                  </label>
                  {photoUrl && (
                    <div className="mt-3 rounded-xl border border-border p-3">
                      {/* Browser object URL preview only; it is never uploaded. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photoUrl}
                        alt={t.report.photoLabel}
                        className="h-32 w-full rounded-lg object-cover"
                      />
                      <input
                        type="text"
                        maxLength={120}
                        {...form.register("photoDescription", {
                          onChange: () => form.clearErrors("photoDescription"),
                        })}
                        placeholder={t.report.photoDescriptionHint}
                        className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-xs"
                      />
                      {getPhotoDescriptionError() && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {getPhotoDescriptionError()}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={removePhoto}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-plum"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.report.removeEvidence}
                      </button>
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">{t.report.voiceLabel}</p>
                  <button
                    type="button"
                    onClick={isRecording ? stopVoiceEvidence : () => void startVoiceEvidence()}
                    disabled={!evidenceConsent}
                    className={`mt-2 inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 ${
                      isRecording ? "bg-red-700" : "bg-plum"
                    }`}
                  >
                    {isRecording ? (
                      <MicOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Mic className="h-4 w-4" aria-hidden="true" />
                    )}
                    {isRecording ? t.report.recordingStop : t.report.recordingStart}
                  </button>
                  {voiceUrl && (
                    <div className="mt-3">
                      <audio controls src={voiceUrl} className="w-full" />
                      <button
                        type="button"
                        onClick={removeVoiceEvidence}
                        className="mt-2 text-xs font-semibold text-plum"
                      >
                        {t.report.removeEvidence}
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                {t.report.temporaryEvidence}
              </p>
              {evidenceError && (
                <p className="mt-2 text-sm text-red-700" role="alert">
                  {evidenceError}
                </p>
              )}
            </details>
            <StepControls
              backLabel={t.report.back}
              continueLabel={t.report.next}
              cancelLabel={t.report.cancel}
              onBack={() => moveToStep(3)}
              onCancel={cancelAndClear}
              onContinue={() =>
                continueFrom(
                  reportSupportStepSchema,
                  ["supportNeeds", "guidedNeed", "photoDescription"],
                  5
                )
              }
            />
          </div>
        )}

        {step === 5 && (
          <div key={step} className="report-step-enter">
            <h1 className="font-serif text-3xl text-plum sm:text-4xl">
              {t.report.reviewTitle}
            </h1>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              <ReviewRow
                label={t.report.reviewCategory}
                value={selectedCategories.map((category) => t.report.categories[category].label).join(", ")}
                editLabel={t.report.edit}
                icon={FileText}
                onEdit={() => moveToStep(2)}
              />
              <ReviewRow
                label={t.report.reviewWhen}
                value={t.report.timeframes[values.incidentTimeframe as IncidentTimeframe]}
                editLabel={t.report.edit}
                icon={CalendarDays}
                onEdit={() => moveToStep(3)}
              />
              <ReviewRow
                label={t.report.reviewSafety}
                value={t.report.safetyOptions[values.safetyStatus as SafetyStatus]}
                editLabel={t.report.edit}
                icon={ShieldCheck}
                onEdit={() => moveToStep(3)}
              />
              <ReviewRow
                label={t.report.reviewSupport}
                value={
                  selectedNeeds.includes("unsure")
                    ? `${t.report.supportOptions.unsure}${values.guidedNeed ? ` — ${t.report.guidedOptions[values.guidedNeed]}` : ""}`
                    : selectedNeeds.map((need) => t.report.supportOptions[need]).join(", ")
                }
                editLabel={t.report.edit}
                icon={HeartHandshake}
                onEdit={() => moveToStep(4)}
              />
              {values.region !== "prefer_not" && (
                <ReviewRow
                  label={t.report.reviewRegion}
                  value={values.region ?? ""}
                  editLabel={t.report.edit}
                  icon={MapPin}
                  onEdit={() => moveToStep(4)}
                />
              )}
              <ReviewRow
                label={t.report.reviewLanguage}
                value={languageName}
                editLabel={t.report.edit}
                icon={Languages}
                onEdit={() => moveToStep(4)}
              />
              {values.note && (
                <ReviewRow
                  label={t.report.reviewNote}
                  value={values.note}
                  editLabel={t.report.edit}
                  icon={FileText}
                  onEdit={() => moveToStep(2)}
                />
              )}
              {(photoUrl || voiceUrl) && (
                <ReviewRow
                  label={t.report.reviewEvidence}
                  value={[
                    photoUrl ? t.report.photoLabel : "",
                    voiceUrl ? t.report.voiceLabel : "",
                  ].filter(Boolean).join(", ")}
                  editLabel={t.report.edit}
                  icon={CheckCircle2}
                  onEdit={() => moveToStep(4)}
                />
              )}
            </dl>
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-plum/20 bg-lavender/60 p-4 text-sm leading-relaxed text-ink">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-plum" aria-hidden="true" />
              <p>{t.report.noSubmissionNotice}</p>
            </div>
            <StepControls
              backLabel={t.report.back}
              continueLabel={t.report.seeSupport}
              cancelLabel={t.report.cancel}
              onBack={() => moveToStep(4)}
              onCancel={cancelAndClear}
              onContinue={() => {
                setDirectoryStatus("loading");
                moveToStep(6);
              }}
            />
          </div>
        )}

        {step === 6 && (
          <div key={step} className="report-step-enter">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lavender text-plum">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h1 className="font-serif text-3xl text-plum sm:text-4xl">
                  {t.report.recommendationsTitle}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {t.report.recommendationsIntro}
                </p>
              </div>
            </div>

            {values.safetyStatus === "need_help" && (
              <article className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950 shadow-sm">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="font-semibold">{t.report.safetyAlertTitle}</h2>
                  <p className="mt-1 text-sm leading-relaxed">{t.report.urgentNextStep}</p>
                </div>
              </article>
            )}

            <article className="mt-5 flex items-start gap-3 rounded-2xl border border-border bg-surface/60 p-5">
              <Compass className="mt-0.5 h-5 w-5 shrink-0 text-plum" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-ink">{t.report.generalNextSteps}</h2>
                <a href="/learn" className="mt-2 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-plum underline underline-offset-2">
                  {t.report.learnMore}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="mt-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-ink">{t.report.reviewSupport}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {selectedNeeds.includes("unsure") && values.guidedNeed
                      ? t.report.guidedOptions[values.guidedNeed]
                      : selectedNeeds.map((need) => t.report.supportOptions[need]).join(", ")}
                  </p>
                </div>
              </div>
            </article>

            {(directoryStatus === "idle" || directoryStatus === "loading") && (
              <p className="mt-5 rounded-2xl bg-surface/50 p-5 text-sm text-ink-muted" role="status">
                {t.report.recommendationsLoading}
              </p>
            )}

            {directoryStatus === "error" && (
              <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-5">
                <p className="text-sm text-red-900" role="alert">
                  {t.report.recommendationsError}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDirectoryStatus("loading");
                    setDirectoryRetry((attempt) => attempt + 1);
                  }}
                  className="mt-3 rounded-full bg-plum px-4 py-2 text-sm font-semibold text-white"
                >
                  {t.report.retry}
                </button>
              </div>
            )}

            {directoryStatus === "loaded" &&
              (matchingServices.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {matchingServices.map((service) => (
                    <ServiceRecommendation
                      key={service.id}
                      service={service}
                      language={values.preferredLanguage}
                      labels={t.report}
                    />
                  ))}
                </div>
              ) : (
                <p className="mt-5 rounded-2xl border border-border bg-surface/50 p-5 text-sm leading-relaxed text-ink-muted">
                  {t.report.noMatches}
                </p>
              ))}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => moveToStep(5)}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-plum"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t.report.back}
              </button>
              <button
                type="button"
                onClick={cancelAndClear}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-plum px-5 py-2 text-sm font-semibold text-white"
              >
                {t.report.startOver}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}

function ChoiceButton({
  selected,
  onClick,
  children,
  icon,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  icon?: LucideIcon;
}) {
  const Icon = icon;
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex min-h-12 items-center justify-center rounded-xl border px-3 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum ${
        selected
          ? "report-choice--selected border-plum bg-lavender text-plum shadow-sm"
          : "border-border bg-white text-ink hover:-translate-y-0.5 hover:border-plum/45 hover:bg-surface hover:shadow-sm"
      }`}
    >
      <span className="flex items-center justify-center gap-2">
        {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
        {children}
      </span>
    </button>
  );
}

function StepControls({
  backLabel,
  continueLabel,
  cancelLabel,
  onBack,
  onContinue,
  onCancel,
}: {
  backLabel: string;
  continueLabel: string;
  cancelLabel: string;
  onBack: () => void;
  onContinue: () => void;
  onCancel: () => void;
}) {
  return (
    <div
      className="sticky bottom-0 z-20 -mx-5 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 bg-white/95 px-5 py-3 backdrop-blur sm:static sm:mx-0 sm:mt-7 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-plum"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {backLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="min-h-10 rounded-full px-3 py-2 text-sm text-ink-muted underline underline-offset-2"
        >
          {cancelLabel}
        </button>
      </div>
      <button
        type="button"
        onClick={onContinue}
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
      >
        {continueLabel}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function ReviewRow({
  label,
  value,
  editLabel,
  onEdit,
  icon,
}: {
  label: string;
  value: string;
  editLabel: string;
  onEdit: () => void;
  icon: LucideIcon;
}) {
  const Icon = icon;
  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border bg-white p-4 shadow-sm transition-colors hover:border-plum/30 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lavender text-plum">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <dt className="text-xs font-semibold text-ink-muted">{label}</dt>
          <dd className="mt-1 break-words text-sm font-medium leading-relaxed text-ink">{value}</dd>
        </div>
      </div>
      <button
        type="button"
        onClick={onEdit}
        aria-label={`${editLabel} ${label}`}
        className="min-h-9 self-start rounded-lg px-2 text-sm font-semibold text-plum underline underline-offset-2 hover:bg-lavender"
      >
        {editLabel}
      </button>
    </div>
  );
}

function ServiceRecommendation({
  service,
  language,
  labels,
}: {
  service: EthiopianService;
  language: string;
  labels: ReturnType<typeof useApp>["t"]["report"];
}) {
  const name = language === "am" && service.officialNameAm
    ? service.officialNameAm
    : service.officialName;
  const description = language === "am" && service.descriptionAm
    ? service.descriptionAm
    : service.description;
  const servicesOffered =
    language === "am" && service.servicesOfferedAm?.length
      ? service.servicesOfferedAm
      : service.servicesOffered;
  const verifiedLocation = service.locationVerified
    ? service.physicalAddress || [service.city, service.region].filter(Boolean).join(", ")
    : "";

  return (
    <article className="rounded-3xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lavender text-sage">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-plum">{name}</h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">{description}</p>
        </div>
      </div>

      {servicesOffered.length > 0 && (
        <section className="mt-4 rounded-2xl border border-border bg-surface/50 p-4">
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-muted">
            <HeartHandshake className="h-4 w-4 text-plum" aria-hidden="true" />
            {labels.serviceProvided}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ink">
            {servicesOffered.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-2xl border border-border p-4">
          <dt className="font-semibold text-ink-muted">{labels.location}</dt>
          <dd className="mt-1 flex items-start gap-1.5 text-ink">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {verifiedLocation || labels.locationNotVerified}
          </dd>
        </div>
        <div className="rounded-2xl border border-plum/20 bg-lavender/50 p-4">
          <dt className="font-semibold text-ink-muted">{labels.contact}</dt>
          <dd className="mt-2 text-ink">
            {service.contactVerified && service.phone ? (
              <a href={`tel:${service.phone}`} className="inline-flex min-h-10 items-center gap-2 rounded-lg text-xl font-bold tracking-wide text-plum underline underline-offset-2">
                <Phone className="h-5 w-5" aria-hidden="true" />
                {service.phone}
              </a>
            ) : service.contactVerified && service.officialChannel ? (
              <span className="font-semibold text-ink">{service.officialChannel}</span>
            ) : (
              <span className="text-sm text-ink-muted">{labels.contactNotVerified}</span>
            )}
          </dd>
        </div>
        <div className="rounded-2xl border border-border p-4">
          <dt className="font-semibold text-ink-muted">{labels.hours}</dt>
          <dd className="mt-1 flex items-start gap-1.5 text-ink">
            <Clock3 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {service.hoursVerified && service.operatingHours
              ? service.operatingHours
              : labels.hoursNotVerified}
          </dd>
        </div>
        <div className="rounded-2xl border border-border p-4">
          <dt className="font-semibold text-ink-muted">{labels.eligibility}</dt>
          <dd className="mt-1 text-ink">{service.eligibility}</dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-3 text-xs">
        {service.website && (
          <a
            href={service.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1 font-semibold text-plum underline underline-offset-2"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            {labels.officialWebsite}
          </a>
        )}
        <a
          href={service.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-9 items-center gap-1 font-semibold text-plum underline underline-offset-2"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          {labels.source}: {service.sourceName}
        </a>
        <span className="text-ink-muted">
          {labels.lastChecked}: {service.lastVerifiedDate}
        </span>
      </div>
    </article>
  );
}
