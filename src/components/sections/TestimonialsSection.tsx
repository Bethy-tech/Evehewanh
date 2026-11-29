"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = testimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface-elevated p-8 sm:p-12 lg:p-16">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-3xl space-y-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <Quote className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                    Client Notes &bull; {current.project}
                  </span>
                </div>

                <blockquote className="font-serif text-2xl leading-[1.35] tracking-tight text-ink sm:text-3xl lg:text-4xl">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div>
                    <p className="font-medium text-ink">{current.author}</p>
                    <p className="text-sm text-ink-muted">
                      {current.role}, {current.company}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start lg:self-end">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg text-ink transition-colors hover:border-ink cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg text-ink transition-colors hover:border-ink cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-2 border-t border-border/70 pt-6">
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show testimonial from ${item.author}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300 cursor-pointer",
                    idx === activeIndex
                      ? "w-8 bg-accent"
                      : "w-2 bg-border hover:bg-ink-muted"
                  )}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
