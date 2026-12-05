"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  Info,
  MapPin,
  Mic,
  MicOff,
  ShieldAlert,
  X,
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
  className = "",
}: {
  selected: boolean;
  children: React.ReactNode;
  onClick: () => void;
  description?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum ${
        selected
          ? "border-plum bg-lavender/75 text-plum"
          : "border-border bg-white text-ink hover:border-plum/45 hover:bg-surface"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
          selected ? "border-plum bg-plum text-white" : "border-ink-muted/50 bg-white"
        }`}
      >
        {selected && <Check className="h-3.5 w-3.5" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{children}</span>
        {description && (
          <span className="mt-1 block text-xs leading-relaxed text-ink-muted">
            {description}
          </span>
        )}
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
    setStep(1);
  };

  const continueFrom = (
    schema:
      | typeof reportCategoryStepSchema
      | typeof reportSafetyStepSchema
      | typeof reportSupportStepSchema,
    fields: Array<keyof ReportFormInput>,
    nextStep: ReportStep
  ) => {
    form.clearErrors(fields);
    const result = schema.safeParse(form.getValues());
    if (result.success) {
      setStep(nextStep);
      return;
    }

    result.error.issues.forEach((issue) => {
      const field = issue.path[0];
      if (typeof field === "string") {
        form.setError(field as keyof ReportFormInput, {
          type: "manual",
          message: issue.message,
        });
      }
    });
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
          <nav aria-label={currentProgressLabel} className="mt-3">
            <ol className="grid grid-cols-6 gap-1.5 sm:gap-2">
              {t.report.steps.map((label, index) => {
                const stage = index + 1;
                const isCurrent = stage === step;
                const isComplete = stage < step;
                return (
                  <li
                    key={label}
                    aria-current={isCurrent ? "step" : undefined}
                    title={label}
                    className={`h-1.5 rounded-full ${
                      isCurrent || isComplete ? "bg-plum" : "bg-lavender"
                    }`}
                  />
                );
              })}
            </ol>
          </nav>
          <span className="sr-only">{t.report.steps[step - 1]}</span>
        </div>

        {step === 1 && (
          <div className="mx-auto max-w-xl rounded-3xl border border-border bg-surface/60 p-6 sm:p-10">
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
              onClick={() => setStep(2)}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
            >
              {t.report.categoryQuestion}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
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
              onBack={() => setStep(1)}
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
          <div>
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
                    onClick={() => {
                      form.setValue("incidentTimeframe", timeframe, {
                        shouldDirty: true,
                      });
                      form.clearErrors("incidentTimeframe");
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

            <div className="mt-7">
              <h2 className="text-base font-semibold text-ink">{t.report.safetyQuestion}</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {SAFETY_STATUSES.map((status) => (
                  <ChoiceButton
                    key={status}
                    selected={values.safetyStatus === status}
                    onClick={() => {
                      form.setValue("safetyStatus", status, {
                        shouldDirty: true,
                      });
                      form.clearErrors("safetyStatus");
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
                        setStep(6);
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
              onBack={() => setStep(2)}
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
          <div>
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
                      onClick={() => {
                        form.setValue("guidedNeed", need, {
                          shouldDirty: true,
                        });
                        form.clearErrors("guidedNeed");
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
              onBack={() => setStep(3)}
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
          <div>
            <h1 className="font-serif text-3xl text-plum sm:text-4xl">
              {t.report.reviewTitle}
            </h1>
            <div className="mt-5 divide-y divide-border rounded-2xl border border-border bg-white px-4 sm:px-6">
              <ReviewRow
                label={t.report.reviewCategory}
                value={selectedCategories.map((category) => t.report.categories[category].label).join(", ")}
                editLabel={t.report.edit}
                onEdit={() => setStep(2)}
              />
              <ReviewRow
                label={t.report.reviewWhen}
                value={t.report.timeframes[values.incidentTimeframe as IncidentTimeframe]}
                editLabel={t.report.edit}
                onEdit={() => setStep(3)}
              />
              <ReviewRow
                label={t.report.reviewSafety}
                value={t.report.safetyOptions[values.safetyStatus as SafetyStatus]}
                editLabel={t.report.edit}
                onEdit={() => setStep(3)}
              />
              <ReviewRow
                label={t.report.reviewSupport}
                value={
                  selectedNeeds.includes("unsure")
                    ? `${t.report.supportOptions.unsure}${values.guidedNeed ? ` — ${t.report.guidedOptions[values.guidedNeed]}` : ""}`
                    : selectedNeeds.map((need) => t.report.supportOptions[need]).join(", ")
                }
                editLabel={t.report.edit}
                onEdit={() => setStep(4)}
              />
              {values.region !== "prefer_not" && (
                <ReviewRow
                  label={t.report.reviewRegion}
                  value={values.region ?? ""}
                  editLabel={t.report.edit}
                  onEdit={() => setStep(4)}
                />
              )}
              <ReviewRow
                label={t.report.reviewLanguage}
                value={languageName}
                editLabel={t.report.edit}
                onEdit={() => setStep(4)}
              />
              {values.note && (
                <ReviewRow
                  label={t.report.reviewNote}
                  value={values.note}
                  editLabel={t.report.edit}
                  onEdit={() => setStep(2)}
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
                  onEdit={() => setStep(4)}
                />
              )}
            </div>
            <div className="mt-5 rounded-2xl border border-border bg-surface/60 p-4 text-sm leading-relaxed text-ink">
              <Info className="mr-2 inline h-4 w-4 text-plum" aria-hidden="true" />
              {t.report.noSubmissionNotice}
            </div>
            <StepControls
              backLabel={t.report.back}
              continueLabel={t.report.seeSupport}
              cancelLabel={t.report.cancel}
              onBack={() => setStep(4)}
              onCancel={cancelAndClear}
              onContinue={() => {
                setDirectoryStatus("loading");
                setStep(6);
              }}
            />
          </div>
        )}

        {step === 6 && (
          <div>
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
              <p className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
                <ShieldAlert className="mr-2 inline h-4 w-4" aria-hidden="true" />
                {t.report.urgentNextStep}
              </p>
            )}

            <p className="mt-5 rounded-2xl border border-border bg-surface/60 p-4 text-sm leading-relaxed text-ink">
              {t.report.generalNextSteps}{" "}
              <a href="/learn" className="font-semibold text-plum underline underline-offset-2">
                {t.report.learnMore}
              </a>
            </p>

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
                onClick={() => setStep(5)}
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
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex min-h-12 items-center justify-center rounded-xl border px-3 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum ${
        selected
          ? "border-plum bg-lavender text-plum"
          : "border-border bg-white text-ink hover:border-plum/45 hover:bg-surface"
      }`}
    >
      {children}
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
    <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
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
}: {
  label: string;
  value: string;
  editLabel: string;
  onEdit: () => void;
}) {
  return (
    <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <dt className="text-xs font-semibold text-ink-muted">{label}</dt>
        <dd className="mt-1 break-words text-sm text-ink">{value}</dd>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="shrink-0 self-start text-sm font-semibold text-plum underline underline-offset-2"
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
    <article className="rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-plum">{name}</h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">{description}</p>
        </div>
      </div>

      {servicesOffered.length > 0 && (
        <div className="mt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {labels.serviceProvided}
          </h3>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-ink">
            {servicesOffered.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      )}

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-ink-muted">{labels.location}</dt>
          <dd className="mt-1 flex items-start gap-1.5 text-ink">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {verifiedLocation || labels.locationNotVerified}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-ink-muted">{labels.contact}</dt>
          <dd className="mt-1 text-ink">
            {service.contactVerified && service.phone ? (
              <a href={`tel:${service.phone}`} className="font-semibold text-plum underline underline-offset-2">
                {service.phone}
              </a>
            ) : service.contactVerified && service.officialChannel ? (
              service.officialChannel
            ) : (
              labels.contactNotVerified
            )}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-ink-muted">{labels.hours}</dt>
          <dd className="mt-1 flex items-start gap-1.5 text-ink">
            <Clock3 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {service.hoursVerified && service.operatingHours
              ? service.operatingHours
              : labels.hoursNotVerified}
          </dd>
        </div>
        <div>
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
            className="font-semibold text-plum underline underline-offset-2"
          >
            {labels.officialWebsite}
          </a>
        )}
        <a
          href={service.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-plum underline underline-offset-2"
        >
          {labels.source}: {service.sourceName}
        </a>
        <span className="text-ink-muted">
          {labels.lastChecked}: {service.lastVerifiedDate}
        </span>
      </div>
    </article>
  );
}
