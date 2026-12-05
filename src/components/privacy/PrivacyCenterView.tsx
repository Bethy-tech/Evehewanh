"use client";

import { AlertOctagon, CheckCircle2, EyeOff, Laptop, Lock, ShieldOff } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { QuickExitButton } from "@/components/accessibility/QuickExitButton";

export function PrivacyCenterView() {
  const { t } = useApp();

  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-5xl">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
            {t.privacy.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-plum sm:text-5xl">
            {t.privacy.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.privacy.subtitle}
          </p>
        </div>

        {/* Mandatory Honest Safety Notice */}
        <div
          role="alert"
          className="mt-8 rounded-3xl border-2 border-plum/30 bg-plum p-6 text-white shadow-sm sm:p-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <AlertOctagon className="mt-0.5 h-6 w-6 shrink-0 text-lavender" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender/85">
                  Important Device &amp; Browser Limitation
                </p>
                <p className="mt-2 text-base font-medium leading-relaxed text-white sm:text-lg">
                  {t.privacy.mandatoryNotice}
                </p>
              </div>
            </div>
            <QuickExitButton className="shrink-0 border-white/25 bg-white text-plum hover:bg-lavender" />
          </div>
        </div>

        {/* Breakdown Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-border bg-surface-elevated p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-plum">
              <EyeOff className="h-5 w-5 text-violet" aria-hidden="true" />
              <h2 className="font-serif text-2xl">What this prototype does NOT collect</h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
              <li>&bull; No user accounts, passwords, or survivor case profiles.</li>
              <li>&bull; No real names, phone numbers, email addresses, or home addresses.</li>
              <li>&bull; No GPS tracking or analytics; voice/photo evidence controls are temporary and are not uploaded in the demo.</li>
              <li>&bull; No analytics trackers recording what you read or type.</li>
            </ul>
          </article>

          <article className="rounded-3xl border border-border bg-surface-elevated p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-plum">
              <Lock className="h-5 w-5 text-violet" aria-hidden="true" />
              <h2 className="font-serif text-2xl">How temporary memory works</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Both the AI Support Navigator and the Confidential Reporting Demonstration run exclusively inside temporary React component memory in your browser tab. Refreshing, closing the tab, or clicking &ldquo;Clear&rdquo; discards the session without writing to a server or database.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              Browser local/session storage is used for preferences and PIN verification only. It is not encrypted cloud storage and can be inspected or cleared by someone with device access.
            </p>
          </article>

          <article className="rounded-3xl border border-border bg-surface-elevated p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-plum">
              <ShieldOff className="h-5 w-5 text-violet" aria-hidden="true" />
              <h2 className="font-serif text-2xl">What SheCanReach cannot guarantee</h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
              <li>&bull; It cannot erase your browser history, cache, or DNS/Wi-Fi router logs.</li>
              <li>&bull; It cannot protect against spyware or someone watching your screen physically.</li>
              <li>&bull; We do not claim end-to-end encryption or zero-trace browsing in this prototype.</li>
              <li>&bull; It is not an emergency dispatch system and sample listings are fictional.</li>
            </ul>
          </article>

          <article className="rounded-3xl border border-border bg-surface-elevated p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-plum">
              <Laptop className="h-5 w-5 text-violet" aria-hidden="true" />
              <h2 className="font-serif text-2xl">Using a shared or monitored device</h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
              <li>&bull; If safe, consider using private/incognito browsing—understanding it only avoids local history on that device, not network logs.</li>
              <li>&bull; Avoid typing real personal details into any prototype form or chat box.</li>
              <li>&bull; Use Quick Exit to switch to the internal weather screen. It does not erase browser history, cache, network logs, or screenshots.</li>
            </ul>
          </article>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-surface/75 p-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-plum">
                Ready to explore safely?
              </p>
              <p className="text-xs text-ink-muted">
                Browse the sample Support Directory or ask questions in the local AI Support Navigator.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/support" variant="primary" size="md">
              {t.nav.support}
            </Button>
            <Button href="/navigator" variant="outline" size="md">
              {t.nav.navigator}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
