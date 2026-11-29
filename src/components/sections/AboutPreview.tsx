import { ArrowRight, Award } from "lucide-react";
import { awards } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutPreview() {
  return (
    <section className="border-t border-border bg-surface/40 py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Studio Ethos & Recognition"
                title="Small by design. Obsessive about details."
                description="Beth Studio intentionally takes on only two client partnerships per quarter so every project receives principal-level attention from initial sketch to production deployment."
              />
            </Reveal>

            <Reveal delay={80}>
              <Button href="/about" variant="outline" size="md">
                <span>Read the studio story</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <div className="divide-y divide-border rounded-3xl border border-border bg-surface-elevated">
                {awards.map((award) => (
                  <div
                    key={`${award.year}-${award.title}`}
                    className="flex flex-col justify-between gap-3 p-6 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-accent">
                        <Award className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-medium text-ink">{award.title}</p>
                        <p className="text-sm text-ink-muted">
                          {award.organization} &mdash; {award.project}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-ink-muted">
                      {award.year}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
