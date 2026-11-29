"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  DEMO_CATEGORIES,
  DEMO_REGIONS,
  demoReportSchema,
  type DemoReportFormValues,
} from "@/features/reporting/schema";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

function generateDemoReferenceId(): string {
  const token = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `DEMO-2026-${token}`;
}

export function ReportingDemoView() {
  const { language, t } = useApp();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [demoRefId, setDemoRefId] = useState<string>("");

  const form = useForm<DemoReportFormValues>({
    resolver: zodResolver(demoReportSchema),
    mode: "onChange",
    defaultValues: {
      consentGiven: false,
      category: "harassment",
      preferredSupportType: "psychosocial",
      generalRegion: DEMO_REGIONS[0],
      preferredLanguage: "en",
      nonIdentifyingNote: "",
    },
  });

  const values = useWatch({ control: form.control });

  const handleCancelAndClear = () => {
    form.reset();
    setDemoRefId("");
    setStep(1);
  };

  const handleNextFromStep1 = async () => {
    const valid = await form.trigger("consentGiven");
    if (valid) setStep(2);
  };

  const handleNextFromStep2 = async () => {
    const valid = await form.trigger("category");
    if (valid) setStep(3);
  };

  const handleNextFromStep3 = async () => {
    const valid = await form.trigger([
      "preferredSupportType",
      "generalRegion",
      "preferredLanguage",
      "nonIdentifyingNote",
    ]);
    if (valid) setStep(4);
  };

  const handleCompleteDemo = form.handleSubmit(() => {
    setDemoRefId(generateDemoReferenceId());
    setStep(5);
  });

  const selectedCategoryObj = DEMO_CATEGORIES.find(
    (c) => c.value === values.category
  );

  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
          {t.report.eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-plum sm:text-5xl">
          {t.report.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          {t.report.subtitle}
        </p>

        {/* Mandatory Prototype Warning */}
        <div
          role="alert"
          className="mt-7 flex items-start gap-3 rounded-2xl border border-plum/25 bg-lavender/80 p-4 text-xs leading-relaxed text-plum sm:text-sm"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="font-medium">{t.report.demoBanner}</span>
        </div>

        {/* Stepper Progress */}
        <nav aria-label="Demonstration steps" className="mt-8">
          <ol className="grid grid-cols-5 gap-2">
            {t.report.steps.map((label, idx) => {
              const stepNum = idx + 1;
              const isCurrent = step === stepNum;
              const isDone = step > stepNum;
              return (
                <li
                  key={label}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 text-center transition-colors",
                    isCurrent
                      ? "border-plum bg-plum text-white"
                      : isDone
                        ? "border-violet/30 bg-lavender text-plum"
                        : "border-border bg-surface-elevated text-ink-muted"
                  )}
                >
                  <span className="block font-mono text-[10px]">0{stepNum}</span>
                  <span className="mt-0.5 hidden text-xs font-medium sm:block">
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Step Card */}
        <div className="mt-6 rounded-3xl border border-border bg-surface-elevated p-6 shadow-sm sm:p-9">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl text-plum sm:text-3xl">
                  {t.report.step1Title}
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
                  {t.report.step1Bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 rounded-xl bg-bg p-3.5 border border-border"
                    >
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-violet"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-violet/25 bg-lavender/45 p-4">
                <label className="flex cursor-pointer items-start gap-3 text-sm font-medium text-plum">
                  <input
                    type="checkbox"
                    {...form.register("consentGiven")}
                    className="mt-1 h-4 w-4 shrink-0 accent-plum cursor-pointer"
                  />
                  <span>{t.report.consentLabel}</span>
                </label>
                {form.formState.errors.consentGiven && (
                  <p className="mt-2 text-xs font-medium text-red-700">
                    {form.formState.errors.consentGiven.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <Button onClick={handleNextFromStep1} variant="primary" size="lg">
                  <span>{t.report.next}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl text-plum sm:text-3xl">
                  {t.report.step2Title}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">{t.report.step2Note}</p>
              </div>

              <div className="grid gap-3">
                {DEMO_CATEGORIES.map((cat) => {
                  const selected = values.category === cat.value;
                  return (
                    <label
                      key={cat.value}
                      className={cn(
                        "flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition-all",
                        selected
                          ? "border-plum bg-lavender/70 text-plum"
                          : "border-border bg-bg text-ink hover:border-violet/40"
                      )}
                    >
                      <span className="text-sm font-medium">
                        {language === "am" ? cat.labelAm : cat.label}
                      </span>
                      <input
                        type="radio"
                        value={cat.value}
                        {...form.register("category")}
                        className="h-4 w-4 accent-plum cursor-pointer"
                      />
                    </label>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex gap-2">
                  <Button onClick={() => setStep(1)} variant="outline" size="md">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{t.report.back}</span>
                  </Button>
                  <Button onClick={handleCancelAndClear} variant="ghost" size="md">
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.report.cancel}</span>
                  </Button>
                </div>
                <Button onClick={handleNextFromStep2} variant="primary" size="md">
                  <span>{t.report.next}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl text-plum sm:text-3xl">
                  {t.report.step3Title}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">{t.report.step3Note}</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="demo-support-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                  >
                    Preferred Support Focus (Sample)
                  </label>
                  <select
                    id="demo-support-type"
                    {...form.register("preferredSupportType")}
                    className="mt-2 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-plum focus:outline-none"
                  >
                    <option value="psychosocial">Psychosocial support</option>
                    <option value="legal">Legal assistance</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="protection">Protection &amp; shelter</option>
                    <option value="womens-org">Women&apos;s organization</option>
                    <option value="unsure">Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-region"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                  >
                    General Region (Sample)
                  </label>
                  <select
                    id="demo-region"
                    {...form.register("generalRegion")}
                    className="mt-2 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-plum focus:outline-none"
                  >
                    {DEMO_REGIONS.map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-language"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                >
                  Preferred Language (Sample)
                </label>
                <select
                  id="demo-language"
                  {...form.register("preferredLanguage")}
                  className="mt-2 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-plum focus:outline-none sm:max-w-xs"
                >
                  <option value="en">English</option>
                  <option value="am">አማርኛ (Amharic)</option>
                  <option value="om">Afaan Oromoo</option>
                  <option value="ti">ትግርኛ (Tigrinya)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-note"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                >
                  Optional Fictional Note (No names, phones, emails, or addresses)
                </label>
                <textarea
                  id="demo-note"
                  rows={3}
                  {...form.register("nonIdentifyingNote")}
                  placeholder="Example: Exploring how a referral preference summary appears in the demo."
                  className="mt-2 w-full rounded-xl border border-border bg-bg p-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-plum focus:outline-none"
                />
                {form.formState.errors.nonIdentifyingNote && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">
                    {form.formState.errors.nonIdentifyingNote.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex gap-2">
                  <Button onClick={() => setStep(2)} variant="outline" size="md">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{t.report.back}</span>
                  </Button>
                  <Button onClick={handleCancelAndClear} variant="ghost" size="md">
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.report.cancel}</span>
                  </Button>
                </div>
                <Button onClick={handleNextFromStep3} variant="primary" size="md">
                  <span>{t.report.next}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <form onSubmit={handleCompleteDemo} className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl text-plum sm:text-3xl">
                  {t.report.step4Title}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  Confirm these fictional demonstration selections. Completing this step will NOT transmit or store anything.
                </p>
              </div>

              <dl className="grid gap-4 rounded-2xl border border-border bg-bg p-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Demonstration Category
                  </dt>
                  <dd className="mt-1 font-medium text-plum">
                    {language === "am"
                      ? selectedCategoryObj?.labelAm
                      : selectedCategoryObj?.label}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Support Focus
                  </dt>
                  <dd className="mt-1 font-medium text-plum capitalize">
                    {values.preferredSupportType}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Sample Region
                  </dt>
                  <dd className="mt-1 font-medium text-plum">{values.generalRegion}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Preferred Language
                  </dt>
                  <dd className="mt-1 font-medium text-plum uppercase">
                    {values.preferredLanguage}
                  </dd>
                </div>
                {values.nonIdentifyingNote && (
                  <div className="sm:col-span-2">
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                      Fictional Note
                    </dt>
                    <dd className="mt-1 text-ink">{values.nonIdentifyingNote}</dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex gap-2">
                  <Button onClick={() => setStep(3)} variant="outline" size="md">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{t.report.back}</span>
                  </Button>
                  <Button onClick={handleCancelAndClear} variant="ghost" size="md">
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.report.cancel}</span>
                  </Button>
                </div>
                <Button type="submit" variant="primary" size="lg">
                  <span>{t.report.submitDemo}</span>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </form>
          )}

          {step === 5 && (
            <div className="space-y-6 py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lavender text-plum">
                <CheckCircle2 className="h-7 w-7 text-sage" aria-hidden="true" />
              </div>

              <div className="mx-auto max-w-xl">
                <h2 className="font-serif text-3xl text-plum sm:text-4xl">
                  {t.report.step5Title}
                </h2>
                <p className="mt-3 text-base font-semibold text-plum">
                  {t.report.step5Disclaimer}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {t.report.step5Body}
                </p>
              </div>

              <div className="mx-auto max-w-sm rounded-2xl border border-violet/25 bg-lavender/60 p-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Fictional Demonstration Reference ID
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-plum">
                  {demoRefId}
                </p>
                <p className="mt-1 text-[11px] text-ink-muted">
                  Not saved to any database or external server.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Button onClick={handleCancelAndClear} variant="primary" size="md">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>{t.report.startOver}</span>
                </Button>
                <Button href="/support" variant="outline" size="md">
                  <span>{t.nav.support}</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
