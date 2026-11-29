import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const leadMetric = project.metrics[0];

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface-elevated transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-xl hover:shadow-ink/5">
      <Link
        href={`/work/${project.slug}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 580px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          {leadMetric && (
            <div className="absolute bottom-4 left-4 rounded-full bg-bg/90 px-3.5 py-1.5 backdrop-blur-md">
              <span className="font-mono text-xs font-medium text-ink">
                {leadMetric.value}{" "}
                <span className="text-ink-muted">{leadMetric.label}</span>
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <Badge variant="default">{project.category}</Badge>
              <span className="font-mono text-xs text-ink-muted">
                {project.year}
              </span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <h3 className="font-serif text-2xl tracking-tight text-ink transition-colors group-hover:text-accent sm:text-3xl">
                {project.title}
              </h3>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-ink transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 border-t border-border/70 pt-4">
            {project.services.map((service) => (
              <span
                key={service}
                className="font-mono text-[11px] text-ink-muted"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
