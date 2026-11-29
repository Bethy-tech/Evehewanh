"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertTriangle,
  CheckCircle2,
  DatabaseZap,
  Languages,
  Lock,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/data/sampleServices";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type { ServiceCategory, VerificationStatus } from "@/types/shecanreach";

const newSampleServiceSchema = z.object({
  name: z.string().min(3, "Enter a sample service name (at least 3 characters)."),
  category: z.enum([
    "legal",
    "healthcare",
    "psychosocial",
    "protection",
    "womens-org",
  ]),
  shortDescription: z.string().min(10, "Enter a concise sample description."),
  city: z.string().optional(),
  region: z.string().optional(),
  locationVerified: z.boolean(),
  openingHours: z.string().optional(),
  openingHoursVerified: z.boolean(),
  demoPhone: z.string().optional(),
  contactVerified: z.boolean(),
  verificationStatus: z.enum([
    "verified_sample",
    "pending_verification",
    "demo_placeholder",
  ]),
});

type NewSampleServiceForm = z.infer<typeof newSampleServiceSchema>;

export function AdminDashboardView() {
  const {
    services,
    addSampleService,
    removeSampleService,
    updateVerificationStatus,
    resetSampleDirectory,
    t,
  } = useApp();

  const [demoAuthorized, setDemoAuthorized] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  const form = useForm<NewSampleServiceForm>({
    resolver: zodResolver(newSampleServiceSchema),
    defaultValues: {
      name: "",
      category: "psychosocial",
      shortDescription: "",
      city: "Addis Ababa",
      region: "Addis Ababa",
      locationVerified: true,
      openingHours: "Mon–Fri, 09:00–17:00 EAT (Sample)",
      openingHoursVerified: false,
      demoPhone: "+251 00 000 0999 (Demo Only)",
      contactVerified: false,
      verificationStatus: "demo_placeholder",
    },
  });

  const handleAddSample = form.handleSubmit((data) => {
    const today = new Date().toISOString().slice(0, 10);
    const labeledName = data.name.toLowerCase().includes("sample")
      ? data.name
      : `${data.name} (Sample)`;

    addSampleService({
      name: labeledName,
      category: data.category as ServiceCategory,
      shortDescription: data.shortDescription,
      locationVerified: data.locationVerified,
      city: data.locationVerified ? data.city || "Addis Ababa" : undefined,
      region: data.locationVerified ? data.region || "Addis Ababa" : undefined,
      availableSupport: [
        "Demonstration support listing",
        "Sample intake orientation",
      ],
      openingHoursVerified: data.openingHoursVerified,
      openingHours: data.openingHoursVerified ? data.openingHours : undefined,
      contactVerified: data.contactVerified,
      contact: data.contactVerified
        ? { phone: data.demoPhone || "+251 00 000 0999 (Demo Only)" }
        : undefined,
      verificationStatus: data.verificationStatus as VerificationStatus,
      lastVerifiedDate: today,
      languagesSupported: ["Amharic", "English"],
    });

    form.reset();
    setShowAddForm(false);
  });

  const verifiedCount = services.filter(
    (s) => s.verificationStatus === "verified_sample"
  ).length;
  const pendingCount = services.filter(
    (s) => s.verificationStatus !== "verified_sample"
  ).length;

  if (!demoAuthorized) {
    return (
      <section className="py-16 sm:py-24">
        <Container className="max-w-xl">
          <div className="rounded-3xl border border-border bg-surface-elevated p-7 shadow-sm sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-lavender px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-plum">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Demonstration-Only Admin Gate</span>
            </div>

            <h1 className="mt-4 font-serif text-3xl text-plum">
              Directory Steward Console (Demo)
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              This authentication step is <strong>demonstration-only and not production-secure</strong>. It models how directory maintainers review sample service listings without ever accessing survivor case records or reporting demonstrations.
            </p>

            <div className="mt-5 rounded-2xl border border-amber-500/30 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
              <strong>Ethical Boundary:</strong> Administrators have zero access to AI Navigator chats or Reporting Demo inputs, because none are stored or exposed.
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                onClick={() => setDemoAuthorized(true)}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Enter Demo Admin Console
              </Button>
              <Button href="/support" variant="outline" size="lg">
                Return to Directory
              </Button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              Demonstration-Only Console &bull; Not Production-Secure
            </p>
            <h1 className="mt-2 font-serif text-3xl tracking-tight text-plum sm:text-4xl">
              Sample Service Directory Stewardship
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setShowAddForm((prev) => !prev)}
              variant="primary"
              size="sm"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{showAddForm ? "Close Form" : "Add Sample Listing"}</span>
            </Button>
            <Button onClick={resetSampleDirectory} variant="outline" size="sm">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Demo Data</span>
            </Button>
            <Button onClick={() => setDemoAuthorized(false)} variant="ghost" size="sm">
              Lock Demo View
            </Button>
          </div>
        </div>

        {/* Synthetic Overview Metrics */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border bg-surface-elevated p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Sample Listings (Live State)
            </p>
            <p className="mt-2 font-serif text-3xl text-plum">{services.length}</p>
            <p className="mt-1 text-xs text-ink-muted">
              {verifiedCount} verified sample &bull; {pendingCount} pending/demo
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface-elevated p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Synthetic Weekly Visits (Demo)
            </p>
            <p className="mt-2 font-serif text-3xl text-plum">1,240</p>
            <p className="mt-1 text-xs text-ink-muted">
              Synthetic prototype metric only
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface-elevated p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Directory Searches (Demo)
            </p>
            <p className="mt-2 font-serif text-3xl text-plum">68%</p>
            <p className="mt-1 text-xs text-ink-muted">
              Synthetic aggregate — zero user tracking
            </p>
          </div>

          <div className="rounded-2xl border border-plum/25 bg-lavender/70 p-5">
            <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-plum">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Survivor Case Records</span>
            </p>
            <p className="mt-2 font-serif text-3xl text-plum">0</p>
            <p className="mt-1 text-xs text-plum">
              Intentionally excluded from admin scope
            </p>
          </div>
        </div>

        {/* Add Sample Service Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddSample}
            className="mt-8 space-y-5 rounded-3xl border border-violet/30 bg-surface-elevated p-6 shadow-sm"
          >
            <div className="flex items-center gap-2 text-plum">
              <AlertTriangle className="h-4 w-4 text-violet" aria-hidden="true" />
              <p className="text-sm font-semibold">
                Add Fictional SAMPLE Service Listing (Do not enter real organizations or phone numbers)
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-ink-muted">
                  Sample Service Name *
                </label>
                <input
                  type="text"
                  {...form.register("name")}
                  placeholder="e.g., Hope Community Care (Sample)"
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm text-ink"
                />
                {form.formState.errors.name && (
                  <p className="mt-1 text-xs text-red-700">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-muted">
                  Category *
                </label>
                <select
                  {...form.register("category")}
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm text-ink"
                >
                  <option value="legal">Legal assistance</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="psychosocial">Psychosocial support</option>
                  <option value="protection">Protection &amp; shelter</option>
                  <option value="womens-org">Women&apos;s organizations</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-muted">
                Short Description *
              </label>
              <textarea
                rows={2}
                {...form.register("shortDescription")}
                placeholder="Describe this fictional sample service..."
                className="mt-1.5 w-full rounded-xl border border-border bg-bg p-3 text-sm text-ink"
              />
              {form.formState.errors.shortDescription && (
                <p className="mt-1 text-xs text-red-700">
                  {form.formState.errors.shortDescription.message}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-ink-muted">
                  Sample City
                </label>
                <input
                  type="text"
                  {...form.register("city")}
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm text-ink"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-muted">
                  Verification Status
                </label>
                <select
                  {...form.register("verificationStatus")}
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm text-ink"
                >
                  <option value="demo_placeholder">Demo Placeholder</option>
                  <option value="pending_verification">Pending Verification</option>
                  <option value="verified_sample">Verified Sample</option>
                </select>
              </div>

              <div className="flex flex-col justify-end gap-2 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    {...form.register("locationVerified")}
                    className="accent-plum"
                  />
                  <span>Mark sample location verified</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    {...form.register("contactVerified")}
                    className="accent-plum"
                  />
                  <span>Show fictional demo phone</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Add to Sample Directory
              </Button>
            </div>
          </form>
        )}

        {/* Directory Table / Cards */}
        <div className="mt-8 rounded-3xl border border-border bg-surface-elevated p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-border">
            <h2 className="flex items-center gap-2 font-serif text-2xl text-plum">
              <DatabaseZap className="h-5 w-5 text-violet" aria-hidden="true" />
              <span>SAMPLE Listings Management</span>
            </h2>
            <span className="text-xs text-ink-muted">
              Changes reflect immediately on /support
            </span>
          </div>

          <div className="mt-4 divide-y divide-border">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-plum">{service.name}</p>
                    <span className="rounded-full bg-lavender px-2.5 py-0.5 text-[10px] font-medium text-plum">
                      {t.support.categories[service.category]}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted">
                    {service.locationVerified && service.city
                      ? `${service.city}`
                      : "Location unverified"}{" "}
                    &bull; Last reviewed: {service.lastVerifiedDate}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <label className="sr-only" htmlFor={`status-${service.id}`}>
                    Verification status for {service.name}
                  </label>
                  <select
                    id={`status-${service.id}`}
                    value={service.verificationStatus}
                    onChange={(e) =>
                      updateVerificationStatus(
                        service.id,
                        e.target.value as VerificationStatus,
                        new Date().toISOString().slice(0, 10)
                      )
                    }
                    className={cn(
                      "rounded-full border border-border bg-bg px-3 py-1.5 text-xs font-medium text-ink"
                    )}
                  >
                    <option value="verified_sample">Verified Sample</option>
                    <option value="pending_verification">Pending Verification</option>
                    <option value="demo_placeholder">Demo Placeholder</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => removeSampleService(service.id)}
                    aria-label={`Remove ${service.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-ink-muted transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Language & Content Readiness Placeholder */}
        <div className="mt-8 rounded-3xl border border-border bg-surface-elevated p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl text-plum">
            <Languages className="h-5 w-5 text-violet" aria-hidden="true" />
            <span>Language &amp; Content Governance (Placeholder)</span>
          </h2>
          <p className="mt-1 text-xs text-ink-muted">
            Tracks translation readiness before any language is marked as verified for public use.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <div
                key={lang.code}
                className="rounded-2xl border border-border bg-bg p-4 text-xs"
              >
                <div className="flex items-center justify-between font-semibold text-plum">
                  <span>{lang.nativeName}</span>
                  <CheckCircle2
                    className={cn(
                      "h-4 w-4",
                      lang.selectable ? "text-sage" : "text-ink-muted/40"
                    )}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 text-ink-muted">{lang.note}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
