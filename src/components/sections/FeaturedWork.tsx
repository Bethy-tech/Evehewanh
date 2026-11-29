"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Project, ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/sections/ProjectCard";

const categories: ProjectCategory[] = [
  "All",
  "Product Design",
  "Brand Identity",
  "Web Engineering",
];

interface FeaturedWorkProps {
  projects: Project[];
  showViewAll?: boolean;
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function FeaturedWork({
  projects,
  showViewAll = true,
  eyebrow = "Selected Case Studies",
  title = "Work shaped with clarity and measurable craft.",
  description = "A focused archive of digital flagships, identity systems, and production Next.js builds crafted for ambitious teams.",
}: FeaturedWorkProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="work" className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            action={
              showViewAll ? (
                <Button href="/work" variant="outline" size="md">
                  <span>All case studies</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : undefined
            }
          />
        </Reveal>

        <Reveal delay={80}>
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="mt-10 flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer sm:text-sm",
                    active
                      ? "border-ink bg-ink text-bg shadow-xs"
                      : "border-border bg-surface-elevated text-ink-muted hover:border-ink/40 hover:text-ink"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 70}>
              <ProjectCard project={project} priority={index < 2} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
