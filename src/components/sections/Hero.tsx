import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-accent/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-sage/8 blur-3xl"
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface-elevated px-4 py-1.5 text-xs font-medium text-ink-muted shadow-xs">
                <span
                  className="h-2 w-2 rounded-full bg-sage animate-pulse-soft"
                  aria-hidden="true"
                />
                <span>{siteConfig.availability}</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="font-serif text-4xl leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
                Designing calm, tactile{" "}
                <span className="italic text-accent">digital products</span>{" "}
                &amp; brand worlds.
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                I&apos;m {siteConfig.founder}, an independent creative director
                and front-end engineer in San Francisco. I partner with founders
                and cultural studios to shape thoughtful identities, intuitive
                interfaces, and fast Next.js experiences.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="flex flex-wrap items-center gap-3.5">
                <Button href="/work" variant="primary" size="lg">
                  <span>Explore selected work</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/contact" variant="outline" size="lg">
                  <Sparkles className="h-4 w-4 text-accent" />
                  <span>Start a conversation</span>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <dl className="grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
                {siteConfig.stats.map((stat) => (
                  <div key={stat.label} className="space-y-1">
                    <dt className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
                      {stat.value}
                    </dt>
                    <dd className="text-xs leading-snug text-ink-muted">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={140}>
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-border bg-surface shadow-2xl shadow-ink/10">
                  <Image
                    src="/images/beth-portrait.jpg"
                    alt="Bethany Vance in her sunlit San Francisco design studio"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 rounded-2xl border border-white/15 bg-black/40 p-4 text-white backdrop-blur-md">
                    <div>
                      <p className="font-serif text-lg leading-tight">
                        {siteConfig.founder}
                      </p>
                      <p className="mt-0.5 text-xs text-white/80">
                        {siteConfig.role}
                      </p>
                    </div>
                    <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest">
                      SF / Remote
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
