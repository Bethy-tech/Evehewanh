"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CalendarCheck,
  Clock,
  Globe,
  Info,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type {
  ServiceCategory,
  SupportService,
  VerificationStatus,
} from "@/types/shecanreach";

const CATEGORIES: ServiceCategory[] = [
  "legal",
  "healthcare",
  "psychosocial",
  "protection",
  "womens-org",
];

export function SupportDirectoryView() {
  const { services, language, t } = useApp();
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category");

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | "all">(
    CATEGORIES.includes(initialCategoryParam as ServiceCategory)
      ? (initialCategoryParam as ServiceCategory)
      : "all"
  );
  const [selectedLocation, setSelectedLocation] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<VerificationStatus | "all">("all");
  const [activeService, setActiveService] = useState<SupportService | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveService(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const verifiedLocations = useMemo(() => {
    const set = new Set<string>();
    services.forEach((s) => {
      if (s.locationVerified && s.city) {
        set.add(s.city);
      }
    });
    return Array.from(set).sort();
  }, [services]);

  const filteredServices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return services.filter((service) => {
      if (selectedCategory !== "all" && service.category !== selectedCategory) {
        return false;
      }
      if (selectedLocation !== "all") {
        if (!service.locationVerified || service.city !== selectedLocation) {
          return false;
        }
      }
      if (selectedStatus !== "all" && service.verificationStatus !== selectedStatus) {
        return false;
      }
      if (!normalizedQuery) return true;

      const haystack = [
        service.name,
        service.nameAm ?? "",
        service.shortDescription,
        service.shortDescriptionAm ?? "",
        t.support.categories[service.category],
        service.locationVerified ? service.city ?? "" : "",
        service.locationVerified ? service.region ?? "" : "",
        ...service.availableSupport,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [services, selectedCategory, selectedLocation, selectedStatus, query, t]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedLocation("all");
    setSelectedStatus("all");
  };

  const getLocalizedName = (s: SupportService) =>
    language === "am" && s.nameAm ? s.nameAm : s.name;

  const getLocalizedDesc = (s: SupportService) =>
    language === "am" && s.shortDescriptionAm ? s.shortDescriptionAm : s.shortDescription;

  const getLocalizedSupportList = (s: SupportService) =>
    language === "am" && s.availableSupportAm && s.availableSupportAm.length > 0
      ? s.availableSupportAm
      : s.availableSupport;

  return (
    <section className="py-12 sm:py-16">
      <Container>
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
            {t.support.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-plum sm:text-5xl">
            {t.support.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.support.subtitle}
          </p>
        </div>

        {/* Mandatory Demonstration Disclaimer */}
        <div
          role="note"
          className="mt-8 rounded-2xl border border-violet/30 bg-lavender/75 p-5 text-plum"
        >
          <div className="flex items-start gap-3.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-plum" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold">{t.support.demoBannerTitle}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink sm:text-sm">
                {t.support.demoBannerBody}
              </p>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mt-8 space-y-4 rounded-3xl border border-border bg-surface-elevated p-5 shadow-xs sm:p-6">
          <div className="grid gap-4 md:grid-cols-12">
            <div className="relative md:col-span-6">
              <label htmlFor="support-search" className="sr-only">
                {t.support.searchPlaceholder}
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="support-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.support.searchPlaceholder}
                className="w-full rounded-xl border border-border bg-bg py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted focus:border-plum focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <label htmlFor="location-filter" className="sr-only">
                {t.support.locationFilterLabel}
              </label>
              <select
                id="location-filter"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-plum focus:outline-none"
              >
                <option value="all">{t.support.allLocations}</option>
                {verifiedLocations.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="status-filter" className="sr-only">
                {t.support.statusFilterLabel}
              </label>
              <select
                id="status-filter"
                value={selectedStatus}
                onChange={(e) =>
                  setSelectedStatus(e.target.value as VerificationStatus | "all")
                }
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-plum focus:outline-none"
              >
                <option value="all">{t.support.allStatuses}</option>
                <option value="verified_sample">{t.support.statuses.verified_sample}</option>
                <option value="pending_verification">
                  {t.support.statuses.pending_verification}
                </option>
                <option value="demo_placeholder">{t.support.statuses.demo_placeholder}</option>
              </select>
            </div>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.support.categoryFilterLabel}>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                selectedCategory === "all"
                  ? "bg-plum text-white"
                  : "bg-surface text-ink-muted hover:bg-lavender hover:text-plum"
              )}
            >
              {t.support.allCategories}
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  selectedCategory === cat
                    ? "bg-plum text-white"
                    : "bg-surface text-ink-muted hover:bg-lavender hover:text-plum"
                )}
              >
                {t.support.categories[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filteredServices.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-border bg-surface-elevated p-10 text-center">
            <p className="text-base text-ink-muted">{t.support.noResults}</p>
            <Button onClick={resetFilters} variant="outline" size="md" className="mt-4">
              {t.support.resetFilters}
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const isVerifiedSample = service.verificationStatus === "verified_sample";
              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-3xl border border-border bg-surface-elevated p-6 shadow-xs transition-all duration-200 hover:border-violet/45 hover:shadow-md"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-lavender px-3 py-1 text-[11px] font-semibold text-plum">
                        {t.support.categories[service.category]}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider",
                          isVerifiedSample
                            ? "bg-sage/12 text-sage"
                            : "bg-amber-500/12 text-amber-800"
                        )}
                      >
                        {isVerifiedSample ? (
                          <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{t.support.statuses[service.verificationStatus]}</span>
                      </span>
                    </div>

                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-violet">
                      Sample Demonstration Listing
                    </p>
                    <h2 className="mt-1 font-serif text-xl leading-snug text-plum">
                      {getLocalizedName(service)}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {getLocalizedDesc(service)}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-border pt-4 text-xs text-ink">
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-violet" aria-hidden="true" />
                        <span>
                          {service.locationVerified && service.city
                            ? `${service.city}${service.region ? `, ${service.region}` : ""}`
                            : t.support.locationPending}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-violet" aria-hidden="true" />
                        <span>
                          {service.openingHoursVerified && service.openingHours
                            ? service.openingHours
                            : t.support.hoursHidden}
                        </span>
                      </p>
                      <p className="flex items-center gap-2 text-ink-muted">
                        <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-violet" aria-hidden="true" />
                        <span>
                          {t.support.lastVerified}: {service.lastVerifiedDate}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-2">
                    <Button
                      onClick={() => setActiveService(service)}
                      variant="secondary"
                      size="sm"
                      className="w-full"
                    >
                      <Info className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.support.viewDetails}</span>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Service Detail Modal */}
        {activeService && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-detail-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-plum/45 p-4 backdrop-blur-xs"
            onClick={() => setActiveService(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-surface-elevated p-6 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-lavender px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-plum">
                    Sample Demonstration Entry &bull; {t.support.statuses[activeService.verificationStatus]}
                  </span>
                  <h2
                    id="service-detail-title"
                    className="mt-3 font-serif text-2xl text-plum sm:text-3xl"
                  >
                    {getLocalizedName(activeService)}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-violet">
                    {t.support.categories[activeService.category]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label={t.support.closeDetails}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-ink hover:bg-lavender cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink sm:text-base">
                {getLocalizedDesc(activeService)}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-bg p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    {t.support.availableSupportLabel}
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-ink">
                    {getLocalizedSupportList(activeService).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 rounded-2xl border border-border bg-bg p-4 text-sm">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                      Location
                    </p>
                    <p className="mt-1 text-ink">
                      {activeService.locationVerified
                        ? `${activeService.city ?? ""}${activeService.region ? `, ${activeService.region}` : ""}${activeService.addressNote ? ` — ${activeService.addressNote}` : ""}`
                        : t.support.locationPending}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                      Hours
                    </p>
                    <p className="mt-1 text-ink">
                      {activeService.openingHoursVerified && activeService.openingHours
                        ? activeService.openingHours
                        : t.support.hoursHidden}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                      {t.support.languagesLabel}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-ink">
                      <Globe className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                      <span>{activeService.languagesSupported.join(", ")}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Box: Only shown when contactVerified is true */}
              <div className="mt-5 rounded-2xl border border-violet/25 bg-lavender/60 p-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-plum">
                  Contact Methods (Sample Only)
                </p>
                {activeService.contactVerified && activeService.contact ? (
                  <div className="mt-2 space-y-1.5 text-sm text-plum">
                    {activeService.contact.phone && (
                      <p className="flex items-center gap-2 font-medium">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>{activeService.contact.phone}</span>
                      </p>
                    )}
                    {activeService.contact.email && (
                      <p className="flex items-center gap-2">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{activeService.contact.email}</span>
                      </p>
                    )}
                    {activeService.contact.inPersonHoursNote && (
                      <p className="text-xs text-ink-muted">
                        Note: {activeService.contact.inPersonHoursNote}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="mt-1.5 text-sm text-ink-muted">
                    {t.support.verifiedContactHidden}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-ink-muted">
                <span>
                  {t.support.lastVerified}: {activeService.lastVerifiedDate}
                </span>
                <Button onClick={() => setActiveService(null)} variant="primary" size="sm">
                  {t.support.closeDetails}
                </Button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
