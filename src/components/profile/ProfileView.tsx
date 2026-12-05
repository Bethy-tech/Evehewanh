"use client";

import { Lock, RotateCcw, ShieldCheck, UserRound } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function ProfileView() {
  const {
    userId,
    hasPin,
    disablePin,
    clearAllLocalProfileData,
  } = useApp();

  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lavender text-plum">
            <UserRound className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-violet">EVE Profile</p>
            <h1 className="mt-1 font-serif text-3xl text-plum">{userId}</h1>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <section className="rounded-3xl border border-border bg-surface-elevated p-6">
            <div className="flex items-start gap-3">
              <Lock className="mt-0.5 h-5 w-5 text-violet" aria-hidden="true" />
              <div>
                <h2 className="font-semibold text-plum">Private PIN</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  {hasPin ? "A local PIN is currently configured for this browser session." : "No PIN is currently configured."}
                </p>
              </div>
            </div>
            {hasPin && (
              <Button onClick={disablePin} variant="outline" size="sm" className="mt-5">
                Remove PIN
              </Button>
            )}
          </section>

          <section className="rounded-3xl border border-border bg-surface-elevated p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 text-violet" aria-hidden="true" />
              <div>
                <h2 className="font-semibold text-plum">Local privacy</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Evidence and profile preferences stay in this browser unless a future secure service is configured.
                </p>
              </div>
            </div>
          </section>

          <button
            type="button"
            onClick={clearAllLocalProfileData}
            className="inline-flex items-center gap-2 rounded-full border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Clear local EVE data
          </button>
        </div>
      </div>
    </Container>
  );
}
