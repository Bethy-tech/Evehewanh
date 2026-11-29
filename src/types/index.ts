export type ProjectCategory =
  | "All"
  | "Product Design"
  | "Brand Identity"
  | "Web Engineering";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, "All">;
  services: string[];
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  liveUrl?: string;
  featured: boolean;
  metrics: ProjectMetric[];
  deliverables: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  timeline: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  project: string;
}

export interface AwardItem {
  year: string;
  title: string;
  organization: string;
  project: string;
}
