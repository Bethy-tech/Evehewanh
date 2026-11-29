export const siteConfig = {
  name: "Beth Studio",
  founder: "Bethany Vance",
  shortName: "Beth.",
  role: "Creative Director & Product Engineer",
  tagline:
    "Independent design & engineering studio crafting calm, tactile digital products and expressive brand worlds.",
  description:
    "Beth Studio is the independent practice of Bethany Vance — partnering with founders and cultural brands to design and ship high-craft websites, design systems, and digital flagships.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://beth-studio.vercel.app",
  email: "hello@beth.studio",
  location: "San Francisco & Remote",
  timezone: "PST (UTC-8)",
  availability: "Booking Q1 2027 collaborations",
  navLinks: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/#services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com", handle: "@bethstudio" },
    { label: "LinkedIn", href: "https://linkedin.com", handle: "in/bethanyvance" },
    { label: "Dribbble", href: "https://dribbble.com", handle: "bethstudio" },
    { label: "X / Twitter", href: "https://x.com", handle: "@beth_studio" },
  ],
  capabilitiesStrip: [
    "Brand Strategy & Identity",
    "Product & UI/UX Design",
    "Next.js & TypeScript Engineering",
    "Design Systems",
    "Interactive Web Flagships",
    "Creative Direction",
    "Performance & SEO Architecture",
  ],
  stats: [
    { value: "42+", label: "Digital Products Shipped" },
    { value: "9 yrs", label: "Design & Engineering" },
    { value: "99", label: "Avg. Lighthouse Score" },
    { value: "14", label: "Industry Recognitions" },
  ],
} as const;
