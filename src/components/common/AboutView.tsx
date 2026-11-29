"use client";

import { Accessibility, Globe2, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/data/sampleServices";
import { useApp } from "@/context/AppContext";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function AboutView() {
  const { t } = useApp();

  const userGroups = [
    {
      title: "Women & girls seeking support",
      body: "Designed so visitors can explore rights, care pathways, and sample directories privately without assuming disclosure or forcing a report.",
    },
    {
      title: "Friends, family & trusted supporters",
      body: "Offers plain-language guidance on listening without judgment, avoiding risky confrontations, and helping someone navigate options safely.",
    },
    {
      title: "Service providers & partner organizations",
      body: "Structures legal, healthcare, psychosocial, protection, and women's organization listings with clear verification status and review dates.",
    },
    {
      title: "Authorized directory stewards",
      body: "Maintains accurate service listings and verification metadata—with architectural separation so stewards never access survivor records.",
    },
  ];

  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-5xl">
        <div id="project" className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
            About SheCanReach &bull; BRUH-Enat Hackathon 2026
          </p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-plum sm:text-5xl">
            {t.brand.tagline}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            SheCanReach is a privacy-conscious, AI-assisted support navigation prototype created for women and girls in Ethiopia. Its central principle is simple:{" "}
            <strong className="font-semibold text-plum">
              a person should be able to reach support without being forced to explain, disclose, or report their experience.
            </strong>
          </p>
        </div>

        {/* Four User Groups */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5 text-plum">
            <Users className="h-5 w-5 text-violet" aria-hidden="true" />
            <h2 className="font-serif text-2xl sm:text-3xl">Designed for four human roles</h2>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {userGroups.map((group) => (
              <article
                key={group.title}
                className="rounded-3xl border border-border bg-surface-elevated p-6"
              >
                <h3 className="font-serif text-xl text-plum">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{group.body}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Ethiopian Context & Languages */}
        <div className="mt-14 rounded-3xl border border-border bg-surface/65 p-7 sm:p-9">
          <div className="flex items-center gap-2.5 text-plum">
            <Globe2 className="h-5 w-5 text-violet" aria-hidden="true" />
            <h2 className="font-serif text-2xl sm:text-3xl">
              Ethiopian Language &amp; Context Readiness
            </h2>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            We only mark languages as active when real translations are implemented, and we honestly disclose when translations still need professional and survivor-centered validation.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <div
                key={lang.code}
                className="rounded-2xl border border-border bg-surface-elevated p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-plum">
                    {lang.nativeName} ({lang.englishName})
                  </p>
                  <span className="rounded-full bg-lavender px-2.5 py-0.5 font-mono text-[10px] uppercase text-plum">
                    {lang.status === "available"
                      ? "Available"
                      : lang.status === "prototype_unvalidated"
                        ? "Prototype"
                        : "Architecture Ready"}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-ink-muted">{lang.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Accessibility & Low-Bandwidth Inclusion */}
        <div id="accessibility" className="mt-14 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-border bg-surface-elevated p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-plum">
              <Accessibility className="h-5 w-5 text-violet" aria-hidden="true" />
              <h2 className="font-serif text-2xl">Accessibility &amp; Comfort Controls</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Built for budget Android devices, small screens, screen readers, and full keyboard navigation. Use the settings button in the top navigation bar at any time to toggle Reduced Motion, High Contrast, or Larger Text.
            </p>
          </article>

          <article className="rounded-3xl border border-border bg-surface-elevated p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-plum">
              <ShieldCheck className="h-5 w-5 text-violet" aria-hidden="true" />
              <h2 className="font-serif text-2xl">Do-No-Harm Engineering</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              No heavy media bloat, no automatic audio, no invented real-world phone numbers, and no hidden external AI requests. Offline or USSD access are intentionally not claimed in this web prototype.
            </p>
          </article>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-plum p-7 text-white sm:p-9">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-lavender/80">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>{t.brand.coreMessage}</span>
            </p>
            <p className="mt-2 font-serif text-2xl sm:text-3xl">
              Explore the working prototype modules.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href="/support"
              variant="secondary"
              size="md"
              className="bg-white text-plum hover:bg-lavender"
            >
              {t.nav.support}
            </Button>
            <Button
              href="/navigator"
              variant="outline"
              size="md"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            >
              {t.nav.navigator}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
