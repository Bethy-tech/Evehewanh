# SheCanReach — System Architecture

## 1. Framework & Runtime Stack
The workspace preserves and builds on **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, augmented with:
- **GSAP + ScrollTrigger:** Scroll-driven storytelling transitions and progressive reveals, disabled automatically when `prefers-reduced-motion` or the in-app Reduced Motion toggle is active.
- **HTML5 Canvas (`OrganicAtmosphere`):** Lightweight organic visual composition tuned for budget mobile devices with reduced-motion fallback.
- **React Hook Form + Zod:** Schema-validated inputs in `/report` and `/admin`.
- **Lucide React:** Accessible, consistent interface iconography.

## 2. Directory & Module Boundaries
```text
src/
  app/                # Route entrypoints (/, /support, /navigator, /report, /privacy, /about, /admin)
  components/
    accessibility/    # QuickExitButton, AccessibilityControls, LanguageSelector
    ai/               # NavigatorView
    admin/            # AdminDashboardView
    common/           # AboutView
    navigation/       # Navbar, Footer
    privacy/          # PrivacyCenterView
    referrals/        # SupportDirectoryView
    reporting/        # ReportingDemoView
    storytelling/     # StoryExperience, OrganicAtmosphere
    ui/               # Button, Container, Reveal
  context/            # AppContext (i18n, accessibility settings, in-memory sample directory state)
  data/               # sampleServices.ts (explicitly labeled fictional demo data)
  features/
    ai/               # AiNavigatorProvider interface + LocalSafeNavigatorProvider
    i18n/             # EN + AM dictionaries and language readiness metadata
    reporting/        # Zod schemas & PII pattern guards
  types/              # Domain TypeScript contracts
```

## 3. Replaceable AI Adapter Pattern
`src/features/ai/provider.ts` defines the `AiNavigatorProvider` interface. The prototype ships `LocalSafeNavigatorProvider`, which evaluates user queries locally inside the browser using curated safety rules and verified sample directory metadata—requiring zero API keys and making zero external network calls. Any future production LLM integration must implement the same safety adapter interface and remain strictly grounded in verified directory data.

## 4. Multilingual Readiness
- **English (`en`):** Complete.
- **Amharic (`am`):** Complete prototype translation using `Noto Sans Ethiopic`, explicitly badged as awaiting professional validation.
- **Afaan Oromoo (`om`) & Tigrinya (`ti`):** Represented in the `LanguageCode` type and `SUPPORTED_LANGUAGES` registry, intentionally disabled in the selector until real translations are implemented and reviewed.
