"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { processSteps, services } from "@/data/services";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesSection() {
  const [openId, setOpenId] = useState<string>(services[0].id);

  return (
    <section
      id="services"
      className="border-y border-border bg-surface/50 py-20 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities & Process"
            title="One studio from strategy through shipped code."
            description="Every engagement pairs senior creative direction with production TypeScript engineering so nothing gets lost between Figma and launch."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-4 lg:col-span-7">
            {services.map((service) => {
              const isOpen = openId === service.id;
              return (
                <div
                  key={service.id}
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-colors duration-200",
                    isOpen
                      ? "border-ink/25 bg-surface-elevated shadow-sm"
                      : "border-border bg-surface-elevated/60 hover:border-ink/20"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : service.id)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left cursor-pointer sm:p-7"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs text-accent">
                        {service.number}
                      </span>
                      <div>
                        <h3 className="font-serif text-xl text-ink sm:text-2xl">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-sm text-ink-muted">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-ink-muted transition-transform duration-300",
                        isOpen && "rotate-180 text-accent"
                      )}
                    />
                  </button>

                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-5 border-t border-border/70 px-6 pb-7 pt-5 sm:px-7 sm:pl-16">
                        <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                          {service.description}
                        </p>

                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-center gap-2 text-sm text-ink"
                            >
                              <Check className="h-4 w-4 shrink-0 text-sage" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-1">
                          <Badge variant="accent">
                            Typical timeline: {service.timeline}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <div className="rounded-3xl border border-border bg-surface-elevated p-7 sm:p-9">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  How We Work
                </p>
                <h3 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
                  A calm, transparent four-step cadence.
                </h3>

                <ol className="mt-8 space-y-6">
                  {processSteps.map((item) => (
                    <li
                      key={item.step}
                      className="relative flex gap-4 border-b border-border/70 pb-6 last:border-none last:pb-0"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface font-mono text-xs font-medium text-ink">
                        {item.step}
                      </span>
                      <div className="space-y-1">
                        <h4 className="font-medium text-ink">{item.title}</h4>
                        <p className="text-sm leading-relaxed text-ink-muted">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
