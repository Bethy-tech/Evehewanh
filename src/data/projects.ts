import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "aura-wealth",
    title: "Aura Wealth",
    client: "Aura Financial Technologies",
    year: "2026",
    category: "Product Design",
    services: ["Product Design", "Design System", "Web Engineering"],
    tagline: "Calm personal finance for mindful long-term builders.",
    summary:
      "Reimagined wealth management as a serene daily ritual, pairing clear cash-flow forecasting with warm editorial typography and zero visual noise.",
    challenge:
      "Traditional wealth platforms overwhelm users with blinking tickers and dense tables, creating financial anxiety rather than clarity for independent founders.",
    solution:
      "We crafted a warm-ivory and terracotta design language anchored by progressive disclosure, natural-language goal projections, and a unified multi-platform token architecture.",
    outcome:
      "Adopted by 85,000+ members within six months of launch, lifting weekly active engagement by 64% and reducing onboarding drop-off by nearly half.",
    image: "/images/project-aura.jpg",
    imageAlt:
      "Aura Wealth desktop and mobile interfaces displayed on a warm travertine desk",
    accentColor: "#C85A32",
    liveUrl: "https://example.com/aura",
    featured: true,
    metrics: [
      { label: "Weekly Active Lift", value: "+64%" },
      { label: "Onboarding Drop-Off", value: "-47%" },
      { label: "Member NPS", value: "74" },
    ],
    deliverables: [
      "End-to-End Product Architecture",
      "Cross-Platform Token System",
      "Interactive Forecast Components",
      "Next.js Marketing & Web App Shell",
    ],
  },
  {
    slug: "kanso-architecture",
    title: "Kanso Studio",
    client: "Kanso Spatial Architects",
    year: "2026",
    category: "Brand Identity",
    services: ["Brand Identity", "Art Direction", "Web Engineering"],
    tagline: "Tactile identity and digital archive for a Kyoto-SF architectural practice.",
    summary:
      "A quiet, grid-driven identity system and responsive portfolio showcase that translates raw limestone, cedar, and daylight into digital rhythm.",
    challenge:
      "Kanso needed a digital presence that felt as deliberate and spatially balanced as their residential commissions, without sacrificing mobile speed.",
    solution:
      "Inspired by Swiss editorial grids and Japanese spatial ma (negative space), we built a custom variable-type system, bespoke tactile print collateral, and an image-first web archive.",
    outcome:
      "Featured in Typewolf and Awwwards Developer Site of the Day, driving a 3x increase in qualified residential and cultural commission inquiries.",
    image: "/images/project-kanso.jpg",
    imageAlt:
      "Kanso architectural brand stationery, monograph, and tablet showcase on limestone",
    accentColor: "#4A6B5D",
    liveUrl: "https://example.com/kanso",
    featured: true,
    metrics: [
      { label: "Qualified Inquiries", value: "3.1x" },
      { label: "Avg. Session Time", value: "4m 18s" },
      { label: "Core Web Vitals", value: "100/100" },
    ],
    deliverables: [
      "Visual Identity & Wordmark",
      "Print & Monograph Art Direction",
      "Custom Portfolio CMS Architecture",
      "Sub-second Image Pipeline",
    ],
  },
  {
    slug: "verdant-botanicals",
    title: "Verdant Apothecary",
    client: "Verdant Skincare Co.",
    year: "2025",
    category: "Web Engineering",
    services: ["Web Engineering", "Creative Direction", "E-Commerce UX"],
    tagline: "High-converting headless storefront for small-batch botanical skincare.",
    summary:
      "Built a tactile, sensory e-commerce flagship with bespoke formulation guides, refill subscriptions, and silky page transitions.",
    challenge:
      "Verdant's previous template store suffered from sluggish 4.2-second mobile load times and failed to communicate the provenance of their cold-pressed ingredients.",
    solution:
      "We engineered a custom Next.js App Router storefront with edge-cached product pages, interactive ritual builders, and atmospheric studio art direction.",
    outcome:
      "Cut mobile Largest Contentful Paint to 0.9 seconds, lifted checkout conversion from 2.1% to 3.9%, and doubled repeat refill subscriptions.",
    image: "/images/project-verdant.jpg",
    imageAlt:
      "Verdant Botanicals minimalist e-commerce storefront beside ceramic apothecary bottles",
    accentColor: "#8A6542",
    liveUrl: "https://example.com/verdant",
    featured: true,
    metrics: [
      { label: "Conversion Rate", value: "3.9%" },
      { label: "Mobile LCP", value: "0.9s" },
      { label: "Refill Retention", value: "2.2x" },
    ],
    deliverables: [
      "Headless Next.js Storefront",
      "Interactive Ritual Finder",
      "Art Direction & Packaging Pairing",
      "SEO Schema & Edge Caching",
    ],
  },
  {
    slug: "meridian-climate",
    title: "Meridian Dispatch",
    client: "Meridian Climate Research",
    year: "2025",
    category: "Product Design",
    services: ["Product Design", "Data Visualization", "Web Engineering"],
    tagline: "Interactive climate-tech intelligence and long-form data journalism.",
    summary:
      "Designed and engineered a flagship publication platform turning complex grid-storage telemetry into readable, shareable visual stories.",
    challenge:
      "Policy analysts and clean-tech investors struggled to parse dense PDF reports and fragmented datasets across regional energy markets.",
    solution:
      "We paired authoritative serif editorial layouts with responsive canvas charts, filterable project maps, and scrollytelling essays built for instant sharing.",
    outcome:
      "Reached 120,000 monthly institutional readers and became a primary citation hub for clean-energy policy briefings.",
    image: "/images/project-meridian.jpg",
    imageAlt:
      "Meridian Climate Dispatch interactive data journalism dashboard on a studio monitor",
    accentColor: "#2C4A52",
    liveUrl: "https://example.com/meridian",
    featured: true,
    metrics: [
      { label: "Monthly Readers", value: "120k" },
      { label: "Report Downloads", value: "+185%" },
      { label: "Accessibility Score", value: "100/100" },
    ],
    deliverables: [
      "Editorial Design System",
      "Interactive Data Visualization Suite",
      "MDX Publishing Pipeline",
      "WCAG AAA Contrast & Keyboard UX",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
