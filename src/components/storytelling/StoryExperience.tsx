"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Compass,
  FileCheck2,
  HeartHandshake,
  LockKeyhole,
  MessageCircleHeart,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { OrganicAtmosphere } from "@/components/storytelling/OrganicAtmosphere";

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_IDS = [
  "chapter-00",
  "chapter-01",
  "chapter-02",
  "chapter-03",
  "chapter-04",
  "chapter-05",
] as const;

export function StoryExperience() {
  const { t, accessibility } = useApp();
  const rootRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(ratio);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    CHAPTER_IDS.forEach((id, index) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            setActiveChapter(index);
          }
        },
        { threshold: 0.35 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (accessibility.reducedMotion) return;
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.utils.toArray<HTMLElement>(".story-reveal").forEach((element) => {
        gsap.from(element, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: element,
            start: "top 84%",
            once: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [accessibility.reducedMotion]);

  const pillarIcons = [Search, MessageCircleHeart, ShieldCheck, FileCheck2];
  const currentPillar =
    t.home.chapter02.pillars[activePillarIndex] ?? t.home.chapter02.pillars[0];
  const currentStage =
    t.home.chapter03.stages[activeStageIndex] ?? t.home.chapter03.stages[0];

  return (
    <div ref={rootRef} className="relative">
      {/* Subtle chapter progress rail on desktop */}
      <aside
        aria-label="Story chapters"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2.5 rounded-full border border-border/80 bg-surface-elevated/85 px-2 py-3 backdrop-blur-md xl:flex"
      >
        {CHAPTER_IDS.map((id, index) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={`Jump to Chapter 0${index}`}
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10px] transition-all",
              activeChapter === index
                ? "bg-plum text-white scale-110 shadow-sm"
                : "text-ink-muted hover:bg-lavender hover:text-plum"
            )}
          >
            0{index}
          </a>
        ))}
      </aside>

      {/* CHAPTER 00 — THE OPENING */}
      <section
        id="chapter-00"
        className="editorial-grain relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden border-b border-border bg-bg py-16 sm:py-24"
      >
        <OrganicAtmosphere scrollProgress={scrollProgress} />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-violet/25 bg-surface-elevated/90 px-4 py-1.5 text-xs font-medium text-plum shadow-xs backdrop-blur-sm">
              <span
                className="h-2 w-2 rounded-full bg-violet animate-pulse-soft"
                aria-hidden="true"
              />
              <span>{t.home.chapter00.eyebrow}</span>
            </div>

            <h1 className="hero-stagger mt-7 font-serif text-4xl leading-[1.06] tracking-tight text-plum sm:text-6xl lg:text-[4.4rem]">
              {t.home.chapter00.headline}
            </h1>

            <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-xl sm:leading-relaxed">
              {t.home.chapter00.subcopy}
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <Button href="/support" variant="primary" size="lg">
                <span>{t.home.chapter00.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#chapter-02" variant="outline" size="lg">
                <span>{t.home.chapter00.secondaryCta}</span>
              </Button>
            </div>

            <div className="hero-stagger mt-14 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-ink-muted">
              <a
                href="#chapter-01"
                className="inline-flex items-center gap-2 rounded-full px-1 py-1 transition-colors hover:text-plum"
              >
                <ArrowDown className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                <span>{t.home.chapter00.scrollCue}</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* CHAPTER 01 — THE HUMAN PROBLEM */}
      <section
        id="chapter-01"
        className="relative overflow-hidden bg-plum py-20 text-white sm:py-28"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at 82% 20%, rgba(238,232,245,0.22), transparent 50%), radial-gradient(circle at 12% 85%, rgba(116,83,143,0.45), transparent 50%)",
          }}
        />
        <Container className="relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="story-reveal lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-lavender/80">
                {t.home.chapter01.eyebrow}
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.12] tracking-tight text-white sm:text-5xl">
                {t.home.chapter01.headline}
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-lavender/85">
                {t.home.chapter01.intro}
              </p>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {t.home.chapter01.barriers.map((barrier) => (
                <article
                  key={barrier.number}
                  className="story-reveal group rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-lavender/45 hover:bg-white/[0.1] sm:p-8"
                >
                  <div className="flex items-start gap-5">
                    <span className="font-mono text-xs tracking-widest text-lavender/75 pt-1.5">
                      {barrier.number}
                    </span>
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl text-white sm:text-2xl">
                        {barrier.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-lavender/85 sm:text-base">
                        {barrier.detail}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CHAPTER 02 — A DIFFERENT KIND OF SUPPORT */}
      <section
        id="chapter-02"
        className="border-b border-border bg-bg py-20 sm:py-28"
      >
        <Container>
          <div className="story-reveal max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              {t.home.chapter02.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-plum sm:text-5xl">
              {t.home.chapter02.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {t.home.chapter02.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="space-y-3 lg:col-span-6">
              {t.home.chapter02.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx] ?? Compass;
                const active = idx === activePillarIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarIndex(idx)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer sm:p-6",
                      active
                        ? "border-plum bg-lavender/65 shadow-sm"
                        : "border-border bg-surface-elevated hover:border-violet/40 hover:bg-surface/60"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                        active ? "bg-plum text-white" : "bg-lavender text-plum"
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-violet">
                          {pillar.number}
                        </span>
                        <h3 className="font-serif text-xl text-plum">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {pillar.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-violet/25 bg-gradient-to-br from-lavender/80 via-surface-elevated to-bg p-7 shadow-sm sm:p-10">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-violet/20 bg-surface-elevated px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-plum">
                    <span>Pillar {currentPillar.number}</span>
                  </div>
                  <h3 className="mt-5 font-serif text-3xl leading-tight text-plum sm:text-4xl">
                    {currentPillar.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-ink sm:text-lg">
                    {currentPillar.detail}
                  </p>
                </div>

                <div className="mt-8 border-t border-border pt-6">
                  <Button href={currentPillar.href} variant="primary" size="lg">
                    <span>{currentPillar.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CHAPTER 03 — THE SUPPORT JOURNEY */}
      <section
        id="chapter-03"
        className="border-b border-border bg-surface/65 py-20 sm:py-28"
      >
        <Container>
          <div className="story-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                {t.home.chapter03.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-plum sm:text-5xl">
                {t.home.chapter03.headline}
              </h2>
            </div>

            <div className="max-w-md rounded-2xl border border-violet/20 bg-surface-elevated p-4 text-xs leading-relaxed text-ink sm:text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold text-plum">
                <LockKeyhole className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                Zero automatic disclosure:
              </span>{" "}
              {t.home.chapter03.controlNote}
            </div>
          </div>

          {/* Interactive 4-Stage Journey */}
          <div className="mt-12 grid gap-3 sm:grid-cols-4">
            {t.home.chapter03.stages.map((stage, idx) => {
              const active = idx === activeStageIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStageIndex(idx)}
                  aria-pressed={active}
                  className={cn(
                    "group relative flex flex-col justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer",
                    active
                      ? "border-plum bg-plum text-white shadow-md"
                      : "border-border bg-surface-elevated text-ink hover:border-violet/45"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-xs",
                        active ? "text-lavender" : "text-violet"
                      )}
                    >
                      {stage.step}
                    </span>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 transition-transform group-hover:translate-x-0.5",
                        active ? "text-lavender" : "text-ink-muted"
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-5">
                    <h3 className="font-serif text-2xl">{stage.title}</h3>
                    <p
                      className={cn(
                        "mt-1 text-xs leading-snug",
                        active ? "text-lavender/90" : "text-ink-muted"
                      )}
                    >
                      {stage.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-3xl border border-border bg-surface-elevated p-7 sm:p-9">
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet">
                  Stage {currentStage.step} &mdash; {currentStage.title}
                </p>
                <p className="mt-2 font-serif text-2xl text-plum sm:text-3xl">
                  {currentStage.subtitle}
                </p>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {currentStage.description}
                </p>
              </div>
              <div className="md:col-span-4 md:border-l md:border-border md:pl-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Control promise
                </p>
                <p className="mt-2 flex items-start gap-2 text-sm font-medium text-plum">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <span>{currentStage.outcome}</span>
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CHAPTER 04 — A SAFER WAY TO BEGIN */}
      <section
        id="chapter-04"
        className="border-b border-border bg-bg py-20 sm:py-28"
      >
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="story-reveal lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                {t.home.chapter04.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-plum sm:text-5xl">
                {t.home.chapter04.headline}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
                {t.home.chapter04.intro}
              </p>

              <div className="mt-8 space-y-5">
                {t.home.chapter04.commitments.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-border bg-surface-elevated p-5"
                  >
                    <h3 className="font-serif text-xl text-plum">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/support" variant="primary" size="lg">
                  <span>{t.home.chapter04.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/privacy" variant="outline" size="lg">
                  <span>{t.nav.privacy}</span>
                </Button>
              </div>
            </div>

            {/* Layered visual composition illustrating reaching support safely */}
            <div className="story-reveal lg:col-span-6">
              <div className="relative mx-auto max-w-lg rounded-[2rem] border border-violet/20 bg-gradient-to-b from-lavender/80 via-surface-elevated to-bg p-8 shadow-sm sm:p-12">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet">
                      Consent-First Architecture
                    </span>
                    <HeartHandshake className="h-5 w-5 text-plum" aria-hidden="true" />
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-2xl bg-surface-elevated p-4 shadow-xs border border-border">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                        Not Collected
                      </p>
                      <p className="mt-1 text-sm font-medium text-ink">
                        Real names &bull; Phone numbers &bull; Home addresses &bull; Unsolicited incident logs
                      </p>
                    </div>
                    <div className="rounded-2xl bg-plum p-5 text-white shadow-sm">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-lavender/80">
                        Always Yours
                      </p>
                      <p className="mt-1.5 font-serif text-xl leading-snug">
                        &ldquo;{t.brand.coreMessage}&rdquo;
                      </p>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-ink-muted">
                    {t.privacy.mandatoryNotice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CHAPTER 05 — THE ENDING */}
      <section
        id="chapter-05"
        className="relative overflow-hidden bg-gradient-to-b from-lavender/65 via-bg to-bg py-24 sm:py-32"
      >
        <Container className="relative z-10 text-center">
          <div className="story-reveal mx-auto max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              {t.home.chapter05.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.08] tracking-tight text-plum sm:text-6xl">
              {t.home.chapter05.headline}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {t.home.chapter05.subcopy}
            </p>
            <p className="mt-4 font-serif italic text-lg text-violet">
              {t.brand.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button href="/support" variant="primary" size="lg">
                <span>{t.home.chapter05.cta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/navigator" variant="secondary" size="lg">
                <span>{t.home.chapter05.secondaryCta}</span>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-muted">
              <Link href="/about" className="hover:text-plum transition-colors">
                {t.footer.aboutLink}
              </Link>
              <Link href="/support" className="hover:text-plum transition-colors">
                {t.footer.supportLink}
              </Link>
              <Link href="/navigator" className="hover:text-plum transition-colors">
                {t.footer.navigatorLink}
              </Link>
              <Link href="/privacy" className="hover:text-plum transition-colors">
                {t.footer.privacyLink}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
