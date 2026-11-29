import type { AwardItem, ProcessStep, ServiceItem } from "@/types";

export const services: ServiceItem[] = [
  {
    id: "brand-direction",
    number: "01",
    title: "Brand Identity & Art Direction",
    subtitle: "Distinctive positioning built to endure trends.",
    description:
      "From visual language and typography to photography direction, we build cohesive brand worlds that give ambitious startups and studios unmistakable presence.",
    deliverables: [
      "Positioning & Visual Strategy",
      "Logo Systems & Custom Typography",
      "Color, Motion & Art Direction",
      "Comprehensive Brand Guidelines",
    ],
    timeline: "4 – 6 weeks",
  },
  {
    id: "product-design",
    number: "02",
    title: "Product & Interface Design",
    subtitle: "Human-centered systems from zero-to-one.",
    description:
      "We partner closely with product teams to simplify complex workflows into calm, intuitive interfaces backed by scalable Figma component libraries.",
    deliverables: [
      "UX Architecture & User Flows",
      "High-Fidelity Web & Mobile UI",
      "Interactive Prototypes",
      "Tokenized Design Systems",
    ],
    timeline: "4 – 8 weeks",
  },
  {
    id: "web-engineering",
    number: "03",
    title: "Next.js & Front-End Engineering",
    subtitle: "Production code crafted with pixel-level rigor.",
    description:
      "Design shouldn't lose its soul in handoff. We engineer accessible, responsive Next.js & TypeScript websites tuned for Core Web Vitals, SEO, and fluid motion.",
    deliverables: [
      "Next.js App Router & TypeScript",
      "Tailwind CSS Design Tokens",
      "Smooth Motion & Micro-interactions",
      "Technical SEO & Vercel Deployment",
    ],
    timeline: "3 – 6 weeks",
  },
  {
    id: "advisory",
    number: "04",
    title: "Fractional Design Leadership",
    subtitle: "Senior creative partnership on retainer.",
    description:
      "Ongoing design direction, design-engineering audits, and sprint mentorship for growing teams preparing for major product launches or fundraises.",
    deliverables: [
      "Weekly Design & Code Critiques",
      "UX & Performance Audits",
      "Hiring & Team Calibration",
      "Priority Async Slack Collaboration",
    ],
    timeline: "Monthly retainer",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover & Distill",
    description:
      "Deep-dive workshops with founders to clarify audience, positioning, technical constraints, and measurable success metrics.",
  },
  {
    step: "02",
    title: "Art Direct & Prototype",
    description:
      "Rapidly explore typographic voice, layout rhythm, and interactive prototypes in real browser environments—never static guesswork.",
  },
  {
    step: "03",
    title: "Engineer & Refine",
    description:
      "Build clean, modular TypeScript components with semantic HTML, accessible motion, responsive precision, and crisp asset optimization.",
  },
  {
    step: "04",
    title: "Launch & Evolve",
    description:
      "Rigorous QA across viewports, automated Lighthouse & SEO verification, and seamless deployment to Vercel with clean documentation.",
  },
];

export const awards: AwardItem[] = [
  {
    year: "2026",
    title: "Site of the Day & Developer Award",
    organization: "Awwwards",
    project: "Kanso Studio",
  },
  {
    year: "2026",
    title: "Best Minimalist Fintech Interface",
    organization: "Communication Arts",
    project: "Aura Wealth",
  },
  {
    year: "2025",
    title: "Editorial Excellence in Data Design",
    organization: "Information is Beautiful",
    project: "Meridian Dispatch",
  },
  {
    year: "2025",
    title: "Commerce Performance Spotlight",
    organization: "Typewolf & SiteInspire",
    project: "Verdant Apothecary",
  },
];
