"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-surface/60">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-xs text-ink-muted">
              <span
                className="h-2 w-2 rounded-full bg-sage animate-pulse-soft"
                aria-hidden="true"
              />
              <span>{siteConfig.availability}</span>
            </div>

            <h2 className="font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
              Have an ambitious product or brand in mind?{" "}
              <span className="italic text-accent">Let&apos;s craft it.</span>
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="/contact" variant="primary" size="md">
                <span>Book a discovery call</span>
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button
                href={`mailto:${siteConfig.email}`}
                external
                variant="outline"
                size="md"
              >
                <Mail className="h-4 w-4" />
                <span>{siteConfig.email}</span>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="text-ink hover:text-accent transition-colors">
                    Home
                  </Link>
                </li>
                {siteConfig.navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ink hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                Social
              </p>
              <ul className="space-y-2.5 text-sm">
                {siteConfig.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink hover:text-accent transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 space-y-3 sm:col-span-1">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                Studio
              </p>
              <p className="text-sm leading-relaxed text-ink">
                {siteConfig.location}
              </p>
              <p className="font-mono text-xs text-ink-muted">
                {siteConfig.timezone}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted">
            &copy; {new Date().getFullYear()} {siteConfig.name} ({siteConfig.founder}). All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 font-mono text-xs text-ink transition-colors hover:border-ink cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
