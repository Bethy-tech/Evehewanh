import type { LanguageCode, ServiceCategory, VerificationStatus } from "@/types/shecanreach";

export interface TranslationDictionary {
  brand: {
    name: string;
    tagline: string;
    coreMessage: string;
    prototypeBadge: string;
  };
  nav: {
    home: string;
    support: string;
    navigator: string;
    report: string;
    privacy: string;
    about: string;
    admin: string;
    quickExit: string;
    quickExitHint: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    accessibilityLabel: string;
  };
  accessibility: {
    title: string;
    reducedMotion: string;
    highContrast: string;
    largeText: string;
    amharicNotice: string;
  };
  home: {
    chapter00: {
      eyebrow: string;
      headline: string;
      subcopy: string;
      primaryCta: string;
      secondaryCta: string;
      scrollCue: string;
    };
    chapter01: {
      eyebrow: string;
      headline: string;
      intro: string;
      barriers: Array<{ number: string; title: string; detail: string }>;
    };
    chapter02: {
      eyebrow: string;
      headline: string;
      intro: string;
      pillars: Array<{
        id: string;
        number: string;
        title: string;
        summary: string;
        detail: string;
        cta: string;
        href: string;
      }>;
    };
    chapter03: {
      eyebrow: string;
      headline: string;
      controlNote: string;
      stages: Array<{
        step: string;
        title: string;
        subtitle: string;
        description: string;
        outcome: string;
      }>;
    };
    chapter04: {
      eyebrow: string;
      headline: string;
      intro: string;
      commitments: Array<{ title: string; body: string }>;
      cta: string;
    };
    chapter05: {
      eyebrow: string;
      headline: string;
      subcopy: string;
      cta: string;
      secondaryCta: string;
    };
  };
  support: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demoBannerTitle: string;
    demoBannerBody: string;
    searchPlaceholder: string;
    categoryFilterLabel: string;
    locationFilterLabel: string;
    statusFilterLabel: string;
    allCategories: string;
    allLocations: string;
    allStatuses: string;
    locationPending: string;
    verifiedContactHidden: string;
    hoursHidden: string;
    viewDetails: string;
    closeDetails: string;
    lastVerified: string;
    languagesLabel: string;
    availableSupportLabel: string;
    noResults: string;
    resetFilters: string;
    categories: Record<ServiceCategory, string>;
    statuses: Record<VerificationStatus, string>;
  };
  navigator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    privacyBoxTitle: string;
    privacyBoxBody: string;
    browseDirectory: string;
    clearChat: string;
    inputPlaceholder: string;
    send: string;
    suggestedLabel: string;
    suggestedQuestions: string[];
    welcomeMessage: string;
    piiWarning: string;
    localModeBadge: string;
  };
  report: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demoBanner: string;
    steps: string[];
    step1Title: string;
    step1Bullets: string[];
    consentLabel: string;
    step2Title: string;
    step2Note: string;
    step3Title: string;
    step3Note: string;
    step4Title: string;
    step5Title: string;
    step5Body: string;
    step5Disclaimer: string;
    back: string;
    next: string;
    cancel: string;
    submitDemo: string;
    startOver: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    mandatoryNotice: string;
  };
  footer: {
    aboutLink: string;
    supportLink: string;
    navigatorLink: string;
    privacyLink: string;
    accessibilityLink: string;
    contactLink: string;
    adminLink: string;
    prototypeNote: string;
  };
}

export const EN_DICTIONARY: TranslationDictionary = {
  brand: {
    name: "SheCanReach",
    tagline: "A safer path to trusted support.",
    coreMessage: "You deserve to be heard. You deserve support. You deserve choices.",
    prototypeBadge: "Hackathon Prototype • Demonstration Data Only",
  },
  nav: {
    home: "Story",
    support: "Find Support",
    navigator: "Navigator",
    report: "Reporting Demo",
    privacy: "Privacy & Safety",
    about: "About",
    admin: "Admin Demo",
    quickExit: "Quick Exit",
    quickExitHint: "Leaves this site immediately. Does not erase browser history.",
    skipToContent: "Skip to main content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageLabel: "Language",
    accessibilityLabel: "Accessibility options",
  },
  accessibility: {
    title: "Reading & Comfort",
    reducedMotion: "Reduced motion",
    highContrast: "High contrast",
    largeText: "Larger text",
    amharicNotice: "Prototype Amharic translation — awaiting professional review.",
  },
  home: {
    chapter00: {
      eyebrow: "SheCanReach • Ethiopia Support Navigation Prototype",
      headline: "Sometimes, the hardest part is knowing where to turn.",
      subcopy:
        "When you need support, finding the right place to start shouldn't be another obstacle. Explore trusted options privately, at your own pace, without having to explain or disclose anything.",
      primaryCta: "Explore your options",
      secondaryCta: "How SheCanReach works",
      scrollCue: "Scroll to begin the story",
    },
    chapter01: {
      eyebrow: "Chapter 01 — The Human Problem",
      headline: "Getting help should never feel impossible.",
      intro:
        "Before a person ever reaches a counselor, clinic, or legal aid desk, silence and uncertainty often stand in the way.",
      barriers: [
        {
          number: "01",
          title: "Not knowing where to go",
          detail:
            "Support services exist across legal, health, and community spaces, yet reliable entry points are fragmented and hard to navigate.",
        },
        {
          number: "02",
          title: "Not knowing whom to trust",
          detail:
            "Without clear verification markers, people cannot easily tell which listings are active, confidential, or appropriate for their situation.",
        },
        {
          number: "03",
          title: "Fear of sharing personal information",
          detail:
            "Many platforms demand names, phone numbers, or full accounts of trauma before offering even basic information.",
        },
        {
          number: "04",
          title: "Not understanding available options",
          detail:
            "Legal aid, psychosocial care, healthcare, and protection services serve different needs—and knowing the difference shouldn't require specialized language.",
        },
        {
          number: "05",
          title: "Difficulty accessing services",
          detail:
            "Shared devices, limited data, language barriers, and overwhelming interfaces can turn a search for information into an exhausting hurdle.",
        },
      ],
    },
    chapter02: {
      eyebrow: "Chapter 02 — A Different Kind of Support",
      headline: "One place to understand your options.",
      intro:
        "Select any pillar below to see how SheCanReach supports choices without forcing disclosure.",
      pillars: [
        {
          id: "find",
          number: "01",
          title: "Find support",
          summary: "Filter verified sample listings by support category and region.",
          detail:
            "Browse legal assistance, healthcare, psychosocial support, protection, and women's organizations. Unverified contact details stay hidden until verified.",
          cta: "Open Support Directory",
          href: "/support",
        },
        {
          id: "ask",
          number: "02",
          title: "Ask for guidance",
          summary: "Plain-language support navigation powered locally in your browser.",
          detail:
            "Explore questions like how to support a friend or what happens if you do not want to report—without sending personal messages to external AI services.",
          cta: "Open AI Navigator",
          href: "/navigator",
        },
        {
          id: "understand",
          number: "03",
          title: "Understand your options",
          summary: "Clear explanations of rights, care pathways, and privacy limits.",
          detail:
            "Learn what each type of service does, how to prepare on a shared device, and what privacy protections a web browser can and cannot provide.",
          cta: "Read Privacy & Safety",
          href: "/privacy",
        },
        {
          id: "explore-report",
          number: "04",
          title: "Explore a confidential reporting process",
          summary: "Preview how consent-first reporting works using fictional data only.",
          detail:
            "Walk through a zero-persistence demonstration that shows what a safe reporting workflow asks—and intentionally refuses to ask—before anything is shared.",
          cta: "Try Reporting Demo",
          href: "/report",
        },
      ],
    },
    chapter03: {
      eyebrow: "Chapter 03 — The Support Journey",
      headline: "Explore. Understand. Choose. Connect.",
      controlNote:
        "You remain in complete control at every step. Using SheCanReach never automatically contacts authorities, organizations, or third parties.",
      stages: [
        {
          step: "01",
          title: "Explore",
          subtitle: "Look around without identifying yourself",
          description:
            "Read calmly on any phone or browser. Nothing asks for your name, phone number, or story before showing how support works.",
          outcome: "No login, no forced intake form.",
        },
        {
          step: "02",
          title: "Understand",
          subtitle: "Compare options in clear language",
          description:
            "Use the AI Support Navigator or directory categories to distinguish medical care, psychosocial counseling, legal guidance, and protection.",
          outcome: "Clarity without pressure or jargon.",
        },
        {
          step: "03",
          title: "Choose",
          subtitle: "Decide what fits your safety and readiness",
          description:
            "Whether you are seeking care for yourself, helping a friend, or simply learning, you decide whether to pause, leave, or take a next step.",
          outcome: "Choice respected, including the choice to wait.",
        },
        {
          step: "04",
          title: "Connect",
          subtitle: "Reach verified channels on your own terms",
          description:
            "When ready, view verified service hours, supported languages, and contact pathways—or preview how confidential reporting works first.",
          outcome: "Direct human support when you choose it.",
        },
      ],
    },
    chapter04: {
      eyebrow: "Chapter 04 — A Safer Way to Begin",
      headline: "You choose what happens next.",
      intro:
        "You are not required to have all the answers before reaching out for support. Every part of SheCanReach is shaped around dignity and restraint.",
      commitments: [
        {
          title: "Explicit consent first",
          body: "Interactive flows explain what they do and require clear consent before moving forward.",
        },
        {
          title: "Information minimization",
          body: "We intentionally avoid collecting names, addresses, or incident accounts in this prototype.",
        },
        {
          title: "Freedom to leave anytime",
          body: "You can close, clear, or step back from any tool mid-way without completing a process.",
        },
      ],
      cta: "Explore support options",
    },
    chapter05: {
      eyebrow: "Chapter 05 — Within Reach",
      headline: "Reaching out is a choice. Support should be within reach.",
      subcopy:
        "Designed for women, girls, and trusted supporters across Ethiopia—built for clarity, dignity, and low-bandwidth accessibility.",
      cta: "Find a place to start",
      secondaryCta: "Ask the Navigator",
    },
  },
  support: {
    eyebrow: "Support Directory • Sample Prototype",
    title: "Find trusted support pathways.",
    subtitle:
      "Search and filter fictional demonstration listings to explore how verified Ethiopian support services would be presented.",
    demoBannerTitle: "Demonstration Data Only — Not Real Emergency Services",
    demoBannerBody:
      "All listings below are fictional SAMPLE entries for the BRUH-Enat Hackathon 2026 prototype. Phone numbers and addresses are synthetic placeholders. Unverified contact details are intentionally withheld.",
    searchPlaceholder: "Search by service name, support type, or city...",
    categoryFilterLabel: "Category",
    locationFilterLabel: "Location",
    statusFilterLabel: "Verification",
    allCategories: "All categories",
    allLocations: "All locations",
    allStatuses: "All statuses",
    locationPending: "Location pending verification",
    verifiedContactHidden: "Contact methods hidden until verification is complete.",
    hoursHidden: "Opening hours not yet verified.",
    viewDetails: "View details",
    closeDetails: "Close",
    lastVerified: "Last reviewed",
    languagesLabel: "Languages",
    availableSupportLabel: "Available support",
    noResults: "No sample listings match your current filters.",
    resetFilters: "Reset filters",
    categories: {
      legal: "Legal assistance",
      healthcare: "Healthcare",
      psychosocial: "Psychosocial support",
      protection: "Protection & shelter",
      "womens-org": "Women's organizations",
    },
    statuses: {
      verified_sample: "Verified Sample",
      pending_verification: "Pending Verification",
      demo_placeholder: "Demo Placeholder",
    },
  },
  navigator: {
    eyebrow: "AI Support Navigator • Local Safe Mode",
    title: "A calm space to ask questions and understand your options.",
    subtitle:
      "Ask about available types of support, how to help a friend, or what happens if you are not ready to report. No external AI service receives your messages.",
    privacyBoxTitle: "How this navigator protects your privacy",
    privacyBoxBody:
      "Responses run locally in your browser using structured sample knowledge. Conversations are kept only in temporary memory and disappear when cleared or refreshed. Please do not enter real names, phone numbers, or addresses.",
    browseDirectory: "Browse Support Directory",
    clearChat: "Clear conversation",
    inputPlaceholder: "Ask a general question about options or support...",
    send: "Ask",
    suggestedLabel: "Suggested starting questions",
    suggestedQuestions: [
      "I don't know where to start.",
      "What kinds of support are available?",
      "How can I find legal assistance?",
      "How can I support a friend?",
      "What if I don't feel ready to report?",
      "What does psychosocial support mean?",
    ],
    welcomeMessage:
      "Welcome. You do not need to share personal details or explain what happened. I can explain the kinds of support available, help you understand your choices, or point you to sample listings in the Support Directory.",
    piiWarning:
      "It looks like your message may include contact details or identifying information. For your safety in this prototype, avoid sharing real phone numbers, email addresses, or personal names.",
    localModeBadge: "Local Safe Adapter • Zero External API Calls",
  },
  report: {
    eyebrow: "Confidential Reporting Demonstration",
    title: "Explore how consent-based reporting works—safely.",
    subtitle:
      "This multi-step walkthrough uses fictional example inputs only. Nothing is transmitted, saved to a server, or stored in browser storage.",
    demoBanner:
      "PROTOTYPE DEMONSTRATION ONLY: Do NOT enter real names, phone numbers, locations, or real incident details. Nothing submitted here reaches police, clinics, or support organizations.",
    steps: ["Introduction", "Category", "General Info", "Review", "Complete"],
    step1Title: "Before you explore this demonstration",
    step1Bullets: [
      "What it does: Shows how a calm, consent-first reporting flow can be structured without forcing unnecessary details.",
      "What it requests: Only broad fictional demonstration categories, preferred support type, and region.",
      "What it does NOT collect: Real names, phone numbers, emails, home addresses, photos, recordings, or real incident accounts.",
      "Zero transmission: All demonstration inputs remain strictly in temporary page memory and are discarded on cancel, reset, or refresh.",
    ],
    consentLabel:
      "I understand this is a fictional demonstration only, no real report will be submitted, and I will use non-identifying sample data only.",
    step2Title: "Select a demonstration category",
    step2Note:
      "These are demonstration categories to illustrate the workflow—not a request to disclose a real experience.",
    step3Title: "General, non-identifying demonstration details",
    step3Note:
      "Please select broad sample preferences. Never enter names, phone numbers, emails, or street addresses.",
    step4Title: "Review your fictional demonstration summary",
    step5Title: "Your demonstration is complete.",
    step5Body:
      "This screen demonstrates how a respectful confirmation state feels—giving clear next-step choices without pressure.",
    step5Disclaimer: "No real report has been submitted, stored, or shared.",
    back: "Back",
    next: "Continue",
    cancel: "Cancel & clear",
    submitDemo: "Complete demonstration",
    startOver: "Start a new demonstration",
  },
  privacy: {
    eyebrow: "Privacy & Safety Center",
    title: "Honest boundaries, zero exaggerated promises.",
    subtitle:
      "Trust begins with telling the truth about what technology can protect—and where human and device risks remain.",
    mandatoryNotice:
      "Leaving this page does not guarantee that your browsing activity has been erased. Browser history, device monitoring, network records, and other traces may still exist.",
  },
  footer: {
    aboutLink: "About SheCanReach",
    supportLink: "Find Support",
    navigatorLink: "Support Navigator",
    privacyLink: "Privacy & Safety",
    accessibilityLink: "Accessibility & Inclusion",
    contactLink: "About the Project",
    adminLink: "Admin Demo",
    prototypeNote:
      "BRUH-Enat Women's Tech Innovation Hackathon 2026 Prototype. Demonstration data only—not a live emergency service.",
  },
};

export const AM_DICTIONARY: TranslationDictionary = {
  brand: {
    name: "SheCanReach",
    tagline: "ወደ ታማኝ ድጋፍ የሚወስድ ደህንነቱ የተጠበቀ መንገድ።",
    coreMessage: "መሰማት ይገባሻል። ድጋፍ ይገባሻል። ምርጫዎች ይገባሻል።",
    prototypeBadge: "የሃካቶን ፕሮቶታይፕ • የናሙና መረጃ ብቻ (ያልተረጋገጠ ትርጉም)",
  },
  nav: {
    home: "ታሪክ",
    support: "ድጋፍ ፈልግ",
    navigator: "መሪ (AI)",
    report: "የሪፖርት ናሙና",
    privacy: "ግላዊነት እና ደህንነት",
    about: "ስለ ፕሮጀክቱ",
    admin: "አስተዳዳሪ (ናሙና)",
    quickExit: "በፍጥነት ውጣ",
    quickExitHint: "ገጹን ወዲያውኑ ይዘጋል፤ ነገር ግን የአሳሽ ታሪክን አያጠፋም።",
    skipToContent: "ወደ ዋናው ይዘት እለፍ",
    openMenu: "ዝርዝር ክፈት",
    closeMenu: "ዝርዝር ዝጋ",
    languageLabel: "ቋንቋ",
    accessibilityLabel: "የተደራሽነት አማራጮች",
  },
  accessibility: {
    title: "የንባብ እና ምቾት ማስተካከያ",
    reducedMotion: "እንቅስቃሴ ቀንስ",
    highContrast: "ከፍተኛ ንፅፅር",
    largeText: "ትልቅ ጽሑፍ",
    amharicNotice: "የአማርኛ ትርጉም የፕሮቶታይፕ ናሙና ነው — በባለሙያ ገና አልተገመገመም።",
  },
  home: {
    chapter00: {
      eyebrow: "SheCanReach • የኢትዮጵያ የድጋፍ መመሪያ ፕሮቶታይፕ",
      headline: "አንዳንድ ጊዜ፣ ከሁሉም በላይ ከባዱ ነገር ወዴት መሄድ እንዳለብን ማወቅ ነው።",
      subcopy:
        "ድጋፍ በሚያስፈልግበት ጊዜ ትክክለኛውን መነሻ ማግኘት ተጨማሪ እንቅፋት መሆን የለበትም። ያለ ጫና እና የግል መረጃ ሳይሰጡ አማራጮችን በግል ያስሱ።",
      primaryCta: "አማራጮችዎን ያስሱ",
      secondaryCta: "SheCanReach እንዴት እንደሚሰራ",
      scrollCue: "ታሪኩን ለመጀመር ወደ ታች ይውረዱ",
    },
    chapter01: {
      eyebrow: "ምዕራፍ 01 — ሰብዓዊው ችግር",
      headline: "እርዳታ ማግኘት መቼም የማይቻል መስሎ መታየት የለበትም።",
      intro:
        "አንድ ሰው ወደ ባለሙያ ከመድረሱ በፊት፣ እርግጠኛ አለመሆን እና ስጋት ብዙ ጊዜ መንገዱን ይዘጋሉ።",
      barriers: [
        {
          number: "01",
          title: "ወዴት መሄድ እንዳለብን አለማወቅ",
          detail:
            "የሕግ፣ የጤና እና የማህበረሰብ ድጋፎች ቢኖሩም፣ ታማኝ መነሻዎችን በአንድ ቦታ ማግኘት አስቸጋሪ ነው።",
        },
        {
          number: "02",
          title: "ማንን ማመን እንዳለብን አለማወቅ",
          detail:
            "ግልጽ የማረጋገጫ ምልክቶች ከሌሉ የትኞቹ አገልግሎቶች ንቁ እና ሚስጥራዊ እንደሆኑ ለመለየት ያስቸግራል።",
        },
        {
          number: "03",
          title: "የግል መረጃን የማጋራት ፍርሃት",
          detail:
            "ብዙ መድረኮች መሰረታዊ መረጃ ከመስጠታቸው በፊት ስም፣ ስልክ ቁጥር ወይም ሙሉ ታሪክ ይጠይቃሉ።",
        },
        {
          number: "04",
          title: "ያሉትን አማራጮች በግልጽ አለመረዳት",
          detail:
            "የሕግ ድጋፍ፣ የስነ-ልቦና እንክብካቤ፣ ሕክምና እና ጥበቃ የተለያዩ ፍላጎቶችን ያሟላሉ—ልዩነቱን በቀላል ቋንቋ ማወቅ ያስፈልጋል።",
        },
        {
          number: "05",
          title: "አገልግሎቶችን የማግኘት ችግር",
          detail:
            "የጋራ ስልክ፣ ውስን ኢንተርኔት እና የቋንቋ እንቅፋቶች መረጃ መፈለግን አድካሚ ሊያደርጉ ይችላሉ።",
        },
      ],
    },
    chapter02: {
      eyebrow: "ምዕራፍ 02 — የተለየ ዓይነት ድጋፍ",
      headline: "አማራጮችዎን ለመረዳት አንድ ቦታ።",
      intro: "እያንዳንዱን ምሰሶ በመምረጥ SheCanReach እንዴት ያለ ጫና እንደሚያግዝ ይመልከቱ።",
      pillars: [
        {
          id: "find",
          number: "01",
          title: "ድጋፍ ፈልግ",
          summary: "የተረጋገጡ የናሙና አገልግሎቶችን በምድብ እና በአካባቢ ይለዩ።",
          detail:
            "የሕግ፣ የጤና፣ የስነ-ልቦና፣ የጥበቃ እና የሴቶች ድርጅቶችን ናሙናዎች ያስሱ። ያልተረጋገጡ አድራሻዎች አይታዩም።",
          cta: "የድጋፍ ማውጫ ክፈት",
          href: "/support",
        },
        {
          id: "ask",
          number: "02",
          title: "መመሪያ ጠይቅ",
          summary: "መረጃን ወደ ውጭ ሳይልክ በአሳሽዎ ውስጥ የሚሰራ ቀላል መመሪያ።",
          detail:
            "ጓደኛን እንዴት መደገፍ እንደሚቻል ወይም ሪፖርት ላለማድረግ ከወሰኑ ምን አማራጮች እንዳሉ ይጠይቁ።",
          cta: "የAI መሪ ክፈት",
          href: "/navigator",
        },
        {
          id: "understand",
          number: "03",
          title: "አማራጮችዎን ይረዱ",
          summary: "ስለ መብቶች፣ የእንክብካቤ መንገዶች እና የግላዊነት ገደቦች ግልጽ ማብራሪያ።",
          detail:
            "እያንዳንዱ አገልግሎት ምን እንደሚሰጥ እና የጋራ መሳሪያ ሲጠቀሙ ምን ጥንቃቄ ማድረግ እንዳለብዎ ይረዱ።",
          cta: "ግላዊነት እና ደህንነትን ያንብቡ",
          href: "/privacy",
        },
        {
          id: "explore-report",
          number: "04",
          title: "ሚስጥራዊ የሪፖርት ሂደትን ይመልከቱ",
          summary: "በምናባዊ ናሙና መረጃ ብቻ የፍቃድ-ተኮር ሪፖርት እንዴት እንደሚሰራ ይሞክሩ።",
          detail:
            "ምንም እውነተኛ መረጃ ሳይላክ እና ሳይቀመጥ፣ አንድ ጥንቃቄ የተሞላበት የሪፖርት ሂደት ምን እንደሚመስል ይለማመዱ።",
          cta: "የሪፖርት ናሙና ይሞክሩ",
          href: "/report",
        },
      ],
    },
    chapter03: {
      eyebrow: "ምዕራፍ 03 — የድጋፍ ጉዞ",
      headline: "ያስሱ። ይረዱ። ይምረጡ። ይገናኙ።",
      controlNote:
        "በእያንዳንዱ ደረጃ ሙሉ ቁጥጥር የእርስዎ ነው። መድረኩን መጠቀም በራስ-ሰር ለፖሊስ ወይም ለማንም አካል መረጃ አይልክም።",
      stages: [
        {
          step: "01",
          title: "ያስሱ",
          subtitle: "ማንነትዎን ሳይገልጹ ይመልከቱ",
          description:
            "በማንኛውም ስልክ በእርጋታ ያንብቡ። ስም፣ ስልክ ወይም ታሪክ እንዲገልጹ አይጠየቁም።",
          outcome: "መግቢያ ወይም የግዳጅ ቅጽ የለም።",
        },
        {
          step: "02",
          title: "ይረዱ",
          subtitle: "አማራጮችን በግልጽ ቋንቋ ያነጻጽሩ",
          description:
            "በAI መሪ ወይም በማውጫው አማካኝነት የሕክምና፣ የስነ-ልቦና፣ የሕግ እና የጥበቃ ድጋፎችን ልዩነት ይወቁ።",
          outcome: "ያለ ጫና ግልጽ መረጃ።",
        },
        {
          step: "03",
          title: "ይምረጡ",
          subtitle: "ለደህንነትዎ እና ለዝግጁነትዎ የሚስማማውን ይወስኑ",
          description:
            "ለራስዎም ሆነ ለጓደኛዎ መረጃ ቢፈልጉ፣ መቆም፣ መውጣት ወይም ቀጣይ እርምጃ መውሰድ የእርስዎ ምርጫ ነው።",
          outcome: "መጠበቅም ጭምር የተከበረ ምርጫ ነው።",
        },
        {
          step: "04",
          title: "ይገናኙ",
          subtitle: "ዝግጁ ሲሆኑ ከተረጋገጡ መስመሮች ጋር ይገናኙ",
          description:
            "ዝግጁ ሲሆኑ የሥራ ሰዓቶችን እና ቋንቋዎችን ይመልከቱ ወይም መጀመሪያ የሪፖርት ናሙናውን ይሞክሩ።",
          outcome: "በራስዎ ጊዜ ወደ ሰብዓዊ ድጋፍ።",
        },
      ],
    },
    chapter04: {
      eyebrow: "ምዕራፍ 04 — ለመጀመር ደህንነቱ የተጠበቀ መንገድ",
      headline: "ቀጥሎ ምን እንደሚሆን የሚወስኑት እርስዎ ነዎት።",
      intro: "ድጋፍ ከመጠየቅዎ በፊት ሁሉንም መልስ ማወቅ አይጠበቅብዎትም።",
      commitments: [
        {
          title: "በግልጽ ፍቃድ መጀመር",
          body: "እያንዳንዱ ሂደት ከመቀጠሉ በፊት ምን እንደሚሰራ ያብራራል እና ፍቃድ ይጠይቃል።",
        },
        {
          title: "የመረጃ ቅነሳ",
          body: "በዚህ ፕሮቶታይፕ ውስጥ ስም፣ አድራሻ ወይም የግል ታሪክ አይሰበሰብም።",
        },
        {
          title: "በማንኛውም ጊዜ የመውጣት ነጻነት",
          body: "ሂደቱን ሳይጨርሱ በማንኛውም ጊዜ ማጽዳት ወይም መውጣት ይችላሉ።",
        },
      ],
      cta: "የድጋፍ አማራጮችን ያስሱ",
    },
    chapter05: {
      eyebrow: "ምዕራፍ 05 — ተደራሽ ድጋፍ",
      headline: "እርዳታ መጠየቅ ምርጫ ነው። ድጋፍም በቀላሉ የሚገኝ መሆን አለበት።",
      subcopy:
        "በኢትዮጵያ ውስጥ ላሉ ሴቶች፣ ልጃገረዶች እና ደጋፊዎች በክብር እና በዝቅተኛ ኢንተርኔት ተደራሽነት የተዘጋጀ።",
      cta: "መነሻ ቦታ ያግኙ",
      secondaryCta: "መሪውን ይጠይቁ",
    },
  },
  support: {
    eyebrow: "የድጋፍ ማውጫ • የናሙና ፕሮቶታይፕ",
    title: "ታማኝ የድጋፍ መንገዶችን ያግኙ።",
    subtitle:
      "የተረጋገጡ አገልግሎቶች እንዴት እንደሚቀርቡ ለማየት ምናባዊ የናሙና ዝርዝሮችን ይፈልጉ እና ያጣሩ።",
    demoBannerTitle: "የናሙና መረጃ ብቻ — እውነተኛ የአደጋ ጊዜ አገልግሎት አይደለም",
    demoBannerBody:
      "ከታች ያሉት ዝርዝሮች ለBRUH-Enat Hackathon 2026 የተዘጋጁ ምናባዊ ናሙናዎች ናቸው። ስልክ ቁጥሮች እና አድራሻዎች እውነተኛ አይደሉም።",
    searchPlaceholder: "በአገልግሎት ስም፣ ምድብ ወይም ከተማ ይፈልጉ...",
    categoryFilterLabel: "ምድብ",
    locationFilterLabel: "አካባቢ",
    statusFilterLabel: "ማረጋገጫ",
    allCategories: "ሁሉም ምድቦች",
    allLocations: "ሁሉም አካባቢዎች",
    allStatuses: "ሁሉም ሁኔታዎች",
    locationPending: "አካባቢው በማረጋገጥ ላይ ነው",
    verifiedContactHidden: "ማረጋገጫ እስኪጠናቀቅ የመገናኛ መረጃ ተደብቋል።",
    hoursHidden: "የሥራ ሰዓት ገና አልተረጋገጠም።",
    viewDetails: "ዝርዝር ይመልከቱ",
    closeDetails: "ዝጋ",
    lastVerified: "መጨረሻ የተገመገመበት",
    languagesLabel: "ቋንቋዎች",
    availableSupportLabel: "የሚሰጥ ድጋፍ",
    noResults: "ከፍለጋዎ ጋር የሚዛመድ የናሙና አገልግሎት አልተገኘም።",
    resetFilters: "ማጣሪያዎችን አጽዳ",
    categories: {
      legal: "የሕግ ድጋፍ",
      healthcare: "የጤና እንክብካቤ",
      psychosocial: "የስነ-ልቦና ድጋፍ",
      protection: "ጥበቃ እና መጠለያ",
      "womens-org": "የሴቶች ድርጅቶች",
    },
    statuses: {
      verified_sample: "የተረጋገጠ ናሙና",
      pending_verification: "ማረጋገጫ በመጠባበቅ ላይ",
      demo_placeholder: "የናሙና ማሳያ",
    },
  },
  navigator: {
    eyebrow: "የAI ድጋፍ መሪ • በአሳሽ ውስጥ የሚሰራ",
    title: "ጥያቄዎችን ለመጠየቅ እና አማራጮችን ለመረዳት የተረጋጋ ቦታ።",
    subtitle:
      "ስለሚገኙ ድጋፎች፣ ጓደኛን እንዴት መርዳት እንደሚቻል ወይም ሪፖርት ላለማድረግ ስለሚቻልበት ሁኔታ ይጠይቁ።",
    privacyBoxTitle: "ይህ መሪ ግላዊነትዎን እንዴት እንደሚጠብቅ",
    privacyBoxBody:
      "መልሶች በአሳሽዎ ውስጥ ካለ የተዋቀረ የናሙና እውቀት ብቻ ይመነጫሉ፤ ወደ ውጭ አይላኩም። እባክዎ እውነተኛ ስም፣ ስልክ ቁጥር ወይም አድራሻ አያስገቡ።",
    browseDirectory: "የድጋፍ ማውጫውን ይመልከቱ",
    clearChat: "ውይይቱን አጽዳ",
    inputPlaceholder: "ስለ አማራጮች ወይም ድጋፍ አጠቃላይ ጥያቄ ይጠይቁ...",
    send: "ጠይቅ",
    suggestedLabel: "ለመጀመር የታሰቡ ጥያቄዎች",
    suggestedQuestions: [
      "ከየት እንደምጀምር አላውቅም።",
      "ምን ዓይነት ድጋፎች ይገኛሉ?",
      "የሕግ ድጋፍ እንዴት ማግኘት እችላለሁ?",
      "ጓደኛዬን እንዴት መደገፍ እችላለሁ?",
      "ሪፖርት ለማድረግ ዝግጁ ካልሆንኩስ?",
      "የስነ-ልቦና ድጋፍ ማለት ምን ማለት ነው?",
    ],
    welcomeMessage:
      "እንኳን ደህና መጡ። የግል ዝርዝሮችን ማጋራት አያስፈልግዎትም። ስለሚገኙ የድጋፍ ዓይነቶች ማብራራት እና ወደ ናሙና የድጋፍ ማውጫው መምራት እችላለሁ።",
    piiWarning:
      "መልእክትዎ የግል መገኛ መረጃ ሊይዝ የሚችል ይመስላል። በዚህ ፕሮቶታይፕ ውስጥ እውነተኛ ስልክ ቁጥር፣ ኢሜይል ወይም ስም ከማስገባት ይቆጠቡ።",
    localModeBadge: "በአሳሽ ውስጥ የሚሰራ • ወደ ውጭ API አይልክም",
  },
  report: {
    eyebrow: "ሚስጥራዊ የሪፖርት ማሳያ (ናሙና)",
    title: "በፍቃድ ላይ የተመሰረተ ሪፖርት እንዴት እንደሚሰራ በደህንነት ይመልከቱ።",
    subtitle:
      "ይህ ባለብዙ ደረጃ ማሳያ ምናባዊ የናሙና ግብዓቶችን ብቻ ይጠቀማል። ምንም መረጃ አይላክም ወይም አይቀመጥም።",
    demoBanner:
      "የፕሮቶታይፕ ማሳያ ብቻ፡ እውነተኛ ስም፣ ስልክ ቁጥር፣ አድራሻ ወይም እውነተኛ ታሪክ አያስገቡ።",
    steps: ["መግቢያ", "ምድብ", "አጠቃላይ መረጃ", "ግምገማ", "ተጠናቋል"],
    step1Title: "ይህን ማሳያ ከመጀመርዎ በፊት",
    step1Bullets: [
      "ምን ያደርጋል፡ ያለ ጫና በፍቃድ ላይ የተመሰረተ የሪፖርት ሂደት እንዴት እንደሚዋቀር ያሳያል።",
      "ምን ይጠይቃል፡ ሰፋ ያሉ ምናባዊ ምድቦችን፣ የሚፈለግ የድጋፍ ዓይነት እና ክልልን ብቻ።",
      "ምን አይሰበስብም፡ እውነተኛ ስም፣ ስልክ ቁጥር፣ ኢሜይል፣ አድራሻ፣ ፎቶ ወይም እውነተኛ ታሪክ።",
      "ምንም መላክ የለም፡ ሁሉም ግብዓቶች በጊዜያዊ የገጽ ማህደረ ትውስታ ውስጥ ብቻ ይቆያሉ።",
    ],
    consentLabel:
      "ይህ ምናባዊ ማሳያ ብቻ መሆኑን እና ምንም እውነተኛ ሪፖርት እንደማይላክ ተረድቻለሁ፤ የማያሳውቅ የናሙና መረጃ ብቻ እጠቀማለሁ።",
    step2Title: "የማሳያ ምድብ ይምረጡ",
    step2Note: "እነዚህ ሂደቱን ለማሳየት የተዘጋጁ የናሙና ምድቦች ናቸው እንጂ እውነተኛ ታሪክ መጠየቂያ አይደሉም።",
    step3Title: "አጠቃላይ እና የማያሳውቁ የናሙና መረጃዎች",
    step3Note: "እባክዎ ሰፋ ያሉ ምርጫዎችን ይምረጡ። ስም፣ ስልክ ቁጥር ወይም አድራሻ አያስገቡ።",
    step4Title: "ምናባዊ የማሳያ ማጠቃለያዎን ይገምግሙ",
    step5Title: "ማሳያዎ ተጠናቋል።",
    step5Body:
      "ይህ ገጽ ያለ ጫና ግልጽ ምርጫዎችን የሚሰጥ የተከበረ የማረጋገጫ ገጽ እንዴት እንደሚመስል ያሳያል።",
    step5Disclaimer: "ምንም እውነተኛ ሪፖርት አልተላከም፣ አልተቀመጠም፣ ወይም አልተጋራም።",
    back: "ተመለስ",
    next: "ቀጥል",
    cancel: "ሰርዝ እና አጽዳ",
    submitDemo: "ማሳያውን አጠናቅቅ",
    startOver: "አዲስ ማሳያ ጀምር",
  },
  privacy: {
    eyebrow: "የግላዊነት እና ደህንነት ማዕከል",
    title: "ግልጽ ገደቦች፣ ያለ የተጋነነ ቃል ኪዳን።",
    subtitle:
      "መተማመን የሚጀምረው ቴክኖሎጂ ምን ሊጠብቅ እንደሚችል እና የመሳሪያ ስጋቶች የት እንዳሉ በሐቀኝነት በመናገር ነው።",
    mandatoryNotice:
      "ይህንን ገጽ መልቀቅ የአሰሳ እንቅስቃሴዎ መጥፋቱን አያረጋግጥም። የአሳሽ ታሪክ፣ የመሳሪያ ክትትል፣ የኔትወርክ መዝገቦች እና ሌሎች ምልክቶች አሁንም ሊኖሩ ይችላሉ።",
  },
  footer: {
    aboutLink: "ስለ SheCanReach",
    supportLink: "ድጋፍ ፈልግ",
    navigatorLink: "የድጋፍ መሪ",
    privacyLink: "ግላዊነት እና ደህንነት",
    accessibilityLink: "ተደራሽነት እና አካታችነት",
    contactLink: "ስለ ፕሮጀክቱ",
    adminLink: "አስተዳዳሪ (ናሙና)",
    prototypeNote:
      "የBRUH-Enat Hackathon 2026 ፕሮቶታይፕ። የናሙና መረጃ ብቻ — እውነተኛ የአደጋ ጊዜ አገልግሎት አይደለም።",
  },
};

export function getDictionary(lang: LanguageCode): TranslationDictionary {
  if (lang === "am") return AM_DICTIONARY;
  return EN_DICTIONARY;
}
