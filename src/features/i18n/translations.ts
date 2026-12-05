import type { LanguageCode, ServiceCategory, VerificationStatus } from "@/types/shecanreach";
import type {
  GuidedSupportNeed,
  IncidentCategory,
  IncidentTimeframe,
  SafetyStatus,
  SupportNeed,
} from "@/features/reporting/schema";

interface ReportChoiceCopy {
  label: string;
  description: string;
}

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
    learn: string;
    profile: string;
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
  eveHome: {
    profileLabel: string;
    homeLabel: string;
    subtitle: string;
    reportTitle: string;
    reportSubtitle: string;
    talkTitle: string;
    talkSubtitle: string;
    learnTitle: string;
    learnSubtitle: string;
    emergencyBanner: string;
    weatherHint: string;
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
    steps: string[];
    progressLabel: string;
    welcomeTitle: string;
    welcomeBody: string;
    privacyNote: string;
    categoryQuestion: string;
    categoryPrompt: string;
    categories: Record<IncidentCategory, ReportChoiceCopy>;
    categoryRequired: string;
    timeQuestion: string;
    timeframes: Record<IncidentTimeframe, string>;
    timeRequired: string;
    safetyQuestion: string;
    safetyOptions: Record<SafetyStatus, string>;
    safetyRequired: string;
    safetyAlertTitle: string;
    safetyAlertBody: string;
    safetyOptionsNow: string;
    supportQuestion: string;
    supportPrompt: string;
    supportOptions: Record<SupportNeed, string>;
    supportRequired: string;
    guidedTitle: string;
    guidedQuestion: string;
    guidedOptions: Record<GuidedSupportNeed, string>;
    guidedRequired: string;
    optionalSettings: string;
    regionLabel: string;
    regionNotSpecified: string;
    languageLabel: string;
    optionalNote: string;
    notePrompt: string;
    noteTooLong: string;
    notePii: string;
    photoDescriptionHint: string;
    photoDescriptionTooLong: string;
    photoDescriptionPii: string;
    evidenceTitle: string;
    evidenceDescription: string;
    evidenceConsent: string;
    photoLabel: string;
    voiceLabel: string;
    recordingStart: string;
    recordingStop: string;
    removeEvidence: string;
    mediaUnavailable: string;
    imageOnly: string;
    evidenceConsentRequired: string;
    microphoneDenied: string;
    temporaryEvidence: string;
    back: string;
    next: string;
    cancel: string;
    reviewTitle: string;
    reviewCategory: string;
    reviewWhen: string;
    reviewSafety: string;
    reviewSupport: string;
    reviewRegion: string;
    reviewLanguage: string;
    reviewNote: string;
    reviewEvidence: string;
    edit: string;
    noSubmissionNotice: string;
    seeSupport: string;
    recommendationsTitle: string;
    recommendationsIntro: string;
    recommendationsLoading: string;
    recommendationsError: string;
    retry: string;
    noMatches: string;
    serviceProvided: string;
    location: string;
    locationNotVerified: string;
    contact: string;
    contactNotVerified: string;
    hours: string;
    hoursNotVerified: string;
    eligibility: string;
    officialWebsite: string;
    source: string;
    lastChecked: string;
    urgentNextStep: string;
    generalNextSteps: string;
    learnMore: string;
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
    name: "EVE (ሄዋን)",
    tagline: "Your Rights. Your Choices. Your Support.",
    coreMessage: "You deserve to be heard. You deserve support. You deserve choices.",
    prototypeBadge: "EVE (ሄዋን) • Ethiopia Support Prototype",
  },
  nav: {
    home: "Home",
    support: "Find Support",
    navigator: "Talk to Us",
    report: "Report",
    learn: "Learn",
    profile: "Profile",
    privacy: "Privacy & Safety",
    about: "About",
    admin: "Admin Demo",
    quickExit: "Quick Exit",
    quickExitHint: "Switches immediately to the Weather screen. Does not erase browser history.",
    skipToContent: "Skip to main content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageLabel: "Language",
    accessibilityLabel: "Accessibility options",
  },
  eveHome: {
    profileLabel: "Profile",
    homeLabel: "Home",
    subtitle: "A peaceful, private space for Ethiopian women and girls to understand rights, report safely, and access support.",
    reportTitle: "REPORT",
    reportSubtitle: "Guided, consent-first reporting without forced personal details",
    talkTitle: "TALK TO US",
    talkSubtitle: "Private AI guidance and optional voice-note documentation",
    learnTitle: "LEARN ABOUT GBV",
    learnSubtitle: "Simple Ethiopian-context lessons on rights, consent, and support services",
    emergencyBanner: "Urgent Ethiopian lines: Police 991 • Ambulance 907 • Alegnta 6388 • EWLA Legal Aid 7711",
    weatherHint: "Double-tap anywhere outside text fields or click Quick Exit to switch back to Weather.",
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
      eyebrow: "EVE (ሄዋን) • Ethiopia Support Navigation Prototype",
      headline: "Sometimes, the hardest part is knowing where to turn.",
      subcopy:
        "When you need support, finding the right place to start shouldn't be another obstacle. Explore trusted options privately, at your own pace, without having to explain or disclose anything.",
      primaryCta: "Explore your options",
      secondaryCta: "How EVE (ሄዋን) works",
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
        "Select any pillar below to see how EVE (ሄዋን) supports choices without forcing disclosure.",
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
        "You remain in complete control at every step. Using EVE (ሄዋን) never automatically contacts authorities, organizations, or third parties.",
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
        "You are not required to have all the answers before reaching out for support. Every part of EVE (ሄዋን) is shaped around dignity and restraint.",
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
    steps: ["Welcome", "What happened?", "When & safety", "Support", "Review", "Next steps"],
    progressLabel: "Step {current} of 6",
    welcomeTitle: "You're not alone.",
    welcomeBody: "Let's understand what happened and find the support you need.",
    privacyNote:
      "Your answers are not submitted or shared. EVE cannot contact services or send emergency help.",
    categoryQuestion: "What happened to you?",
    categoryPrompt: "Choose the options that feel closest. You do not need to describe details.",
    categories: {
      physical_violence: {
        label: "Physical violence",
        description: "Being hit, hurt, or physically restrained.",
      },
      emotional_abuse: {
        label: "Psychological or emotional abuse",
        description: "Threats, insults, control, or repeated humiliation.",
      },
      sexual_violence: {
        label: "Sexual violence",
        description: "Unwanted sexual contact, pressure, or activity.",
      },
      economic_abuse: {
        label: "Economic abuse",
        description: "Taking money, blocking work, or controlling resources.",
      },
      other: {
        label: "Other",
        description: "Something else, or choose this if none fit.",
      },
    },
    categoryRequired: "Choose at least one option to continue.",
    timeQuestion: "When did this happen?",
    timeframes: {
      today: "Today",
      this_week: "This week",
      this_month: "This month",
      earlier: "Earlier",
      unsure: "I'm not sure",
    },
    timeRequired: "Choose a timeframe, or select that you are not sure.",
    safetyQuestion: "Are you safe right now?",
    safetyOptions: {
      safe: "Yes, I'm safe.",
      need_help: "No, I need help.",
      unsure: "I'm not sure.",
    },
    safetyRequired: "Choose an option to continue.",
    safetyAlertTitle: "Your immediate safety comes first.",
    safetyAlertBody:
      "If you are in immediate danger, move toward a safer place if you can and contact someone you trust or a local emergency service. EVE cannot send help.",
    safetyOptionsNow: "See support options now",
    supportQuestion: "What kind of support would help you?",
    supportPrompt: "Choose as many as you like. You can change these later.",
    supportOptions: {
      emotional: "Talk to someone / emotional support",
      medical: "Medical support",
      legal: "Legal information",
      protection: "Protection and a safe place",
      options: "Help understanding my options",
      unsure: "I'm not sure. Guide me.",
    },
    supportRequired: "Choose at least one option.",
    guidedTitle: "Let's narrow it down together.",
    guidedQuestion: "What would feel most helpful right now?",
    guidedOptions: {
      emotional: "Someone to listen",
      medical: "Health or medical care",
      legal: "Understand my legal options",
      protection: "A safer place",
      options: "Explore my choices",
    },
    guidedRequired: "Choose what would feel most helpful.",
    optionalSettings: "Optional: help find nearby support",
    regionLabel: "Region",
    regionNotSpecified: "Prefer not to say",
    languageLabel: "Language for support",
    optionalNote: "Optional note (you can skip this)",
    notePrompt: "Only share what feels safe. Do not include names or contact details.",
    noteTooLong: "Keep your optional note under 240 characters.",
    notePii: "Please remove phone numbers, email addresses, or personal names.",
    photoDescriptionHint: "Optional short description. Avoid names and contact details.",
    photoDescriptionTooLong: "Keep the photo description under 120 characters.",
    photoDescriptionPii: "Please remove phone numbers, email addresses, or personal names.",
    evidenceTitle: "Optional photo or voice note",
    evidenceDescription:
      "You can skip this. Any preview or recording stays in this page and is not uploaded or saved.",
    evidenceConsent: "I agree to add temporary evidence in this page.",
    photoLabel: "Choose a photo",
    voiceLabel: "Voice note",
    recordingStart: "Start recording",
    recordingStop: "Stop recording",
    removeEvidence: "Remove",
    mediaUnavailable: "Photo or voice recording is not available in this browser.",
    imageOnly: "Please choose an image file.",
    evidenceConsentRequired: "Consent is needed before adding a photo or recording.",
    microphoneDenied: "Microphone permission was not granted or recording could not start.",
    temporaryEvidence: "Evidence stays in this page only. It is not uploaded or saved.",
    back: "Back",
    next: "Continue",
    cancel: "Cancel and clear",
    reviewTitle: "Review your answers",
    reviewCategory: "What happened?",
    reviewWhen: "When?",
    reviewSafety: "Are you safe?",
    reviewSupport: "Support you want",
    reviewRegion: "Region",
    reviewLanguage: "Language",
    reviewNote: "Your note",
    reviewEvidence: "Optional evidence",
    edit: "Edit",
    noSubmissionNotice:
      "EVE does not currently submit reports. Continuing will not send or share your answers. The support directory loads separately; your answers are not included.",
    seeSupport: "See relevant support",
    recommendationsTitle: "Support and next steps",
    recommendationsIntro:
      "These options are matched to what you chose. Only directory records marked verified are shown; details can change, so confirm with the organization.",
    recommendationsLoading: "Loading support options…",
    recommendationsError: "Support options could not be loaded right now.",
    retry: "Try again",
    noMatches: "No verified matching service is listed for these choices right now.",
    serviceProvided: "What they offer",
    location: "Location",
    locationNotVerified: "Location is not verified; contact the organization before visiting.",
    contact: "Verified contact",
    contactNotVerified: "No verified contact is available.",
    hours: "Verified hours",
    hoursNotVerified: "Hours are not verified. Please confirm before visiting.",
    eligibility: "Who can access this service",
    officialWebsite: "Official website",
    source: "Source",
    lastChecked: "Source checked",
    urgentNextStep:
      "If you are in immediate danger, seek a safer place if possible and contact someone you trust or a local emergency service. EVE cannot dispatch help.",
    generalNextSteps:
      "You can explore general information about rights and options without making a report.",
    learnMore: "Learn about rights and options",
    startOver: "Start over",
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
    aboutLink: "About EVE (ሄዋን)",
    supportLink: "Find Support",
    navigatorLink: "Talk to Us",
    privacyLink: "Privacy & Safety",
    accessibilityLink: "Accessibility & Inclusion",
    contactLink: "About the Project",
    adminLink: "Admin Demo",
    prototypeNote:
      "EVE (ሄዋን) Ethiopia Support Prototype. Demonstration data only—not a live emergency service.",
  },
};

export const AM_DICTIONARY: TranslationDictionary = {
  brand: {
    name: "EVE (ሄዋን)",
    tagline: "መብቶችዎ። ምርጫዎችዎ። ድጋፍዎ።",
    coreMessage: "መሰማት ይገባሻል። ድጋፍ ይገባሻል። ምርጫዎች ይገባሻል።",
    prototypeBadge: "EVE (ሄዋን) • የናሙና መረጃ ብቻ",
  },
  nav: {
    home: "መነሻ",
    support: "ድጋፍ ፈልግ",
    navigator: "ያነጋግሩን",
    report: "ሪፖርት",
    learn: "ይማሩ",
    profile: "መገለጫ",
    privacy: "ግላዊነት እና ደህንነት",
    about: "ስለ ፕሮጀክቱ",
    admin: "አስተዳዳሪ (ናሙና)",
    quickExit: "በፍጥነት ውጣ",
    quickExitHint: "ወዲያውኑ ወደ አየር ሁኔታ ገጽ ይቀይራል፤ ነገር ግን የአሳሽ ታሪክን አያጠፋም።",
    skipToContent: "ወደ ዋናው ይዘት እለፍ",
    openMenu: "ዝርዝር ክፈት",
    closeMenu: "ዝርዝር ዝጋ",
    languageLabel: "ቋንቋ",
    accessibilityLabel: "የተደራሽነት አማራጮች",
  },
  eveHome: {
    profileLabel: "መገለጫ",
    homeLabel: "መነሻ",
    subtitle: "በኢትዮጵያ ለሚገኙ ሴቶች እና ልጃገረዶች መብቶችን ለመረዳት፣ በደህና ሪፖርት ለማድረግ እና ድጋፍ ለማግኘት የተዘጋጀ ሰላማዊ ቦታ።",
    reportTitle: "ሪፖርት (REPORT)",
    reportSubtitle: "የግል መረጃ ሳይገደዱ በቀላል ደረጃ ሪፖርት ያድርጉ",
    talkTitle: "ያነጋግሩን (TALK TO US)",
    talkSubtitle: "የድምጽ ማስታወሻ እና ሚስጥራዊ የAI መመሪያ",
    learnTitle: "ስለ GBV ይማሩ (LEARN ABOUT GBV)",
    learnSubtitle: "በኢትዮጵያ ሁኔታ የተዘጋጁ የመብት፣ የፈቃድ እና የድጋፍ ትምህርቶች",
    emergencyBanner: "አስቸኳይ መስመሮች፦ ፖሊስ 991 • አምቡላንስ 907 • አለኝታ 6388 • EWLA 7711",
    weatherHint: "ከጽሑፍ መጻፊያ ውጪ ሁለት ጊዜ በመንካት ወይም «በፍጥነት ውጣ» በመጫን ወደ አየር ሁኔታ ገጽ ይመለሱ።",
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
      eyebrow: "EVE (ሄዋን) • የኢትዮጵያ የድጋፍ መመሪያ ፕሮቶታይፕ",
      headline: "አንዳንድ ጊዜ፣ ከሁሉም በላይ ከባዱ ነገር ወዴት መሄድ እንዳለብን ማወቅ ነው።",
      subcopy:
        "ድጋፍ በሚያስፈልግበት ጊዜ ትክክለኛውን መነሻ ማግኘት ተጨማሪ እንቅፋት መሆን የለበትም። ያለ ጫና እና የግል መረጃ ሳይሰጡ አማራጮችን በግል ያስሱ።",
      primaryCta: "አማራጮችዎን ያስሱ",
      secondaryCta: "EVE (ሄዋን) እንዴት እንደሚሰራ",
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
      intro: "እያንዳንዱን ምሰሶ በመምረጥ EVE (ሄዋን) እንዴት ያለ ጫና እንደሚያግዝ ይመልከቱ።",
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
    steps: ["መጀመሪያ", "ምን ተፈጠረ?", "ጊዜ እና ደህንነት", "ድጋፍ", "ግምገማ", "ቀጣይ እርምጃ"],
    progressLabel: "ደረጃ {current} ከ6",
    welcomeTitle: "ብቻዎን አይደሉም።",
    welcomeBody: "ምን እንደተፈጠረ እና ምን ድጋፍ እንደሚፈልጉ እንመልከት።",
    privacyNote: "መልሶችዎ በዚህ ገጽ ላይ ብቻ ይቆያሉ፤ እንደ ሪፖርት አይላኩም። EVE አገልግሎቶችን ማግኘት ወይም አስቸኳይ እርዳታ መላክ አይችልም።",
    categoryQuestion: "ምን ደረሰብዎ?",
    categoryPrompt: "ከተሞክሮዎ ጋር የሚስማማውን ይምረጡ። ዝርዝር ማብራራት አያስፈልግም።",
    categories: {
      physical_violence: { label: "አካላዊ ጥቃት", description: "መመታት፣ መጎዳት ወይም በአካል መገደብ።" },
      emotional_abuse: { label: "ስነ-ልቦናዊ ወይም ስሜታዊ ጥቃት", description: "ዛቻ፣ ስድብ፣ ቁጥጥር ወይም ተደጋጋሚ ማዋረድ።" },
      sexual_violence: { label: "የጾታ ጥቃት", description: "ያልተፈለገ የጾታ ንክኪ፣ ግፊት ወይም ድርጊት።" },
      economic_abuse: { label: "የኢኮኖሚ ጥቃት", description: "ገንዘብን መውሰድ፣ ሥራን መከልከል ወይም ሀብትን መቆጣጠር።" },
      other: { label: "ሌላ", description: "ሌላ ነገር ከሆነ ወይም ሌሎቹ ካልተስማሙ ይምረጡ።" },
    },
    categoryRequired: "ለመቀጠል ቢያንስ አንድ ምርጫ ይምረጡ።",
    timeQuestion: "ይህ መቼ ተፈጠረ?",
    timeframes: { today: "ዛሬ", this_week: "በዚህ ሳምንት", this_month: "በዚህ ወር", earlier: "ከዚህ በፊት", unsure: "እርግጠኛ አይደለሁም" },
    timeRequired: "ጊዜ ይምረጡ ወይም እርግጠኛ እንዳልሆኑ ይምረጡ።",
    safetyQuestion: "አሁን ደህንነት ላይ ነዎት?",
    safetyOptions: { safe: "አዎ፣ ደህና ነኝ።", need_help: "አይ፣ እርዳታ እፈልጋለሁ።", unsure: "እርግጠኛ አይደለሁም።" },
    safetyRequired: "ለመቀጠል አንድ ምርጫ ይምረጡ።",
    safetyAlertTitle: "የአሁኑ ደህንነትዎ ቅድሚያ ነው።",
    safetyAlertBody: "አስቸኳይ አደጋ ካለ፣ ከቻሉ ወደ ደህንነት ወዳለበት ቦታ ይሂዱ እና የሚያምኑትን ሰው ወይም የአካባቢ የአደጋ ጊዜ አገልግሎትን ያግኙ። EVE እርዳታ መላክ አይችልም።",
    safetyOptionsNow: "የድጋፍ አማራጮችን አሁን ይመልከቱ",
    supportQuestion: "ምን ዓይነት ድጋፍ ይረዳዎታል?",
    supportPrompt: "ከአንድ በላይ መምረጥ ይችላሉ። በኋላ መቀየር ይችላሉ።",
    supportOptions: {
      emotional: "ከሰው ጋር መነጋገር / ስሜታዊ ድጋፍ",
      medical: "የሕክምና ድጋፍ",
      legal: "የሕግ መረጃ",
      protection: "ጥበቃ እና ደህንነቱ የተጠበቀ ቦታ",
      options: "አማራጮቼን ለመረዳት እርዳታ",
      unsure: "እርግጠኛ አይደለሁም። ምሩኝ።",
    },
    supportRequired: "ቢያንስ አንድ የድጋፍ አማራጭ ይምረጡ።",
    guidedTitle: "በአንድነት እንጠብበው።",
    guidedQuestion: "አሁን በጣም የሚረዳዎት ምንድን ነው?",
    guidedOptions: {
      emotional: "የሚያዳምጥዎት ሰው",
      medical: "የጤና ወይም የሕክምና እንክብካቤ",
      legal: "የሕግ አማራጮቼን መረዳት",
      protection: "ደህንነቱ የተጠበቀ ቦታ",
      options: "ምርጫዎቼን ማሰስ",
    },
    guidedRequired: "በጣም የሚረዳዎትን ይምረጡ።",
    optionalSettings: "አማራጭ፦ በአቅራቢያ ያለ ድጋፍ ለማግኘት",
    regionLabel: "ክልል",
    regionNotSpecified: "መግለጽ አልፈልግም",
    languageLabel: "የድጋፍ ቋንቋ",
    optionalNote: "አማራጭ ማስታወሻ (መዝለል ይችላሉ)",
    notePrompt: "ደህንነት የሚሰማዎትን ብቻ ይጻፉ። ስም ወይም የመገኛ መረጃ አያካትቱ።",
    noteTooLong: "አማራጭ ማስታወሻዎ ከ240 ቁምፊ እንዳይበልጥ ያድርጉ።",
    notePii: "እባክዎ ስልክ ቁጥር፣ ኢሜይል ወይም የግል ስም ያስወግዱ።",
    photoDescriptionHint: "አጭር መግለጫ አማራጭ ነው። ስም እና የመገኛ መረጃ አያካትቱ።",
    photoDescriptionTooLong: "የፎቶ መግለጫው ከ120 ቁምፊ እንዳይበልጥ ያድርጉ።",
    photoDescriptionPii: "እባክዎ ስልክ ቁጥር፣ ኢሜይል ወይም የግል ስም ያስወግዱ።",
    evidenceTitle: "አማራጭ ፎቶ ወይም የድምጽ ማስታወሻ",
    evidenceDescription: "ይህን መዝለል ይችላሉ። ቅድመ እይታው ወይም ቅጂው በዚህ ገጽ ብቻ ይቆያል፤ አይላክም ወይም አይቀመጥም።",
    evidenceConsent: "በዚህ ገጽ ውስጥ ጊዜያዊ ፎቶ ወይም ድምጽ ለመጨመር እስማማለሁ።",
    photoLabel: "ፎቶ ይምረጡ",
    voiceLabel: "የድምጽ ማስታወሻ",
    recordingStart: "ቅጂ ጀምር",
    recordingStop: "ቅጂ አቁም",
    removeEvidence: "አስወግድ",
    mediaUnavailable: "በዚህ አሳሽ ፎቶ ወይም ድምጽ መቅዳት አይቻልም።",
    imageOnly: "እባክዎ የምስል ፋይል ይምረጡ።",
    evidenceConsentRequired: "ፎቶ ወይም ቅጂ ከመጨመርዎ በፊት ፈቃድ ያስፈልጋል።",
    microphoneDenied: "የማይክሮፎን ፈቃድ አልተሰጠም ወይም ቅጂው መጀመር አልቻለም።",
    temporaryEvidence: "ማስረጃው በዚህ ገጽ ብቻ ይቆያል። አይላክም ወይም አይቀመጥም።",
    back: "ተመለስ",
    next: "ቀጥል",
    cancel: "ሰርዝ እና አጽዳ",
    reviewTitle: "መልሶችዎን ይገምግሙ",
    reviewCategory: "ምን ተፈጠረ?",
    reviewWhen: "መቼ?",
    reviewSafety: "ደህንነት ላይ ነዎት?",
    reviewSupport: "የሚፈልጉት ድጋፍ",
    reviewRegion: "ክልል",
    reviewLanguage: "ቋንቋ",
    reviewNote: "ማስታወሻዎ",
    reviewEvidence: "አማራጭ ማስረጃ",
    edit: "አስተካክል",
    noSubmissionNotice: "EVE በአሁኑ ጊዜ ሪፖርት አይልክም። መቀጠል መልሶችዎን አይልክም ወይም አያጋራም። የድጋፍ ማውጫው በተለየ ሁኔታ ይጫናል፤ መልሶችዎ አይካተቱም።",
    seeSupport: "ተዛማጅ ድጋፍ ይመልከቱ",
    recommendationsTitle: "ድጋፍ እና ቀጣይ እርምጃዎች",
    recommendationsIntro: "እነዚህ አማራጮች በመረጡት ላይ የተመሰረቱ ናቸው። በማውጫው ውስጥ እንደተረጋገጡ የተመለከቱ መዝገቦች ብቻ ይታያሉ፤ መረጃው ሊለወጥ ስለሚችል ከድርጅቱ ጋር ያረጋግጡ።",
    recommendationsLoading: "የድጋፍ አማራጮችን በመጫን ላይ…",
    recommendationsError: "የድጋፍ አማራጮችን አሁን መጫን አልተቻለም።",
    retry: "እንደገና ሞክር",
    noMatches: "አሁን ከምርጫዎችዎ ጋር የሚዛመድ የተረጋገጠ አገልግሎት አልተዘረዘረም።",
    serviceProvided: "የሚሰጡት እርዳታ",
    location: "አካባቢ",
    locationNotVerified: "አካባቢው አልተረጋገጠም፤ ከመሄድዎ በፊት ድርጅቱን ያግኙ።",
    contact: "የተረጋገጠ መገኛ",
    contactNotVerified: "የተረጋገጠ የመገኛ መረጃ የለም።",
    hours: "የተረጋገጠ የሥራ ሰዓት",
    hoursNotVerified: "የሥራ ሰዓቱ አልተረጋገጠም። ከመሄድዎ በፊት ያረጋግጡ።",
    eligibility: "ማን ሊጠቀም ይችላል",
    officialWebsite: "ይፋዊ ድረ-ገጽ",
    source: "ምንጭ",
    lastChecked: "ምንጩ የተፈተሸበት ቀን",
    urgentNextStep: "አስቸኳይ አደጋ ካለ፣ ከቻሉ ደህንነት ወዳለበት ቦታ ይሂዱ እና የሚያምኑትን ሰው ወይም የአካባቢ የአደጋ ጊዜ አገልግሎትን ያግኙ። EVE እርዳታ መላክ አይችልም።",
    generalNextSteps: "ሪፖርት ሳያደርጉ ስለ መብቶችዎ እና አማራጮችዎ አጠቃላይ መረጃ ማንበብ ይችላሉ።",
    learnMore: "ስለ መብቶች እና አማራጮች ይማሩ",
    startOver: "እንደገና ጀምር",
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
    aboutLink: "ስለ EVE (ሄዋን)",
    supportLink: "ድጋፍ ፈልግ",
    navigatorLink: "ያነጋግሩን",
    privacyLink: "ግላዊነት እና ደህንነት",
    accessibilityLink: "ተደራሽነት እና አካታችነት",
    contactLink: "ስለ ፕሮጀክቱ",
    adminLink: "አስተዳዳሪ (ናሙና)",
    prototypeNote:
      "EVE (ሄዋን) የኢትዮጵያ የድጋፍ ፕሮቶታይፕ። የናሙና መረጃ ብቻ — እውነተኛ የአደጋ ጊዜ አገልግሎት አይደለም።",
  },
};

export const OM_DICTIONARY: TranslationDictionary = {
  ...EN_DICTIONARY,
  brand: {
    name: "EVE (ሄዋን)",
    tagline: "Mirga Keessan. Filannoo Keessan. Deeggarsa Keessan.",
    coreMessage: "Dhageeffatamuun isiniif mala. Deeggarsi isiniif mala. Filannoon isiniif mala.",
    prototypeBadge: "EVE (ሄዋን) • Qophii Deeggarsa Itoophiyaa",
  },
  nav: {
    home: "Manneen",
    support: "Deeggarsa Barbaadi",
    navigator: "Nu Qunnamaa",
    report: "Gabaasa",
    learn: "Baradhu",
    profile: "Eenyummaa",
    privacy: "Iccitii fi Nageenya",
    about: "Waa'ee EVE",
    admin: "Bulchiinsa (Fakkeenya)",
    quickExit: "Ba'iinsa Saffisaa",
    quickExitHint: "Battalumatti gara fuula haala qilleensaatti jijjiira; seenaa biraawuzarii hin haqu.",
    skipToContent: "Gara qabiyyee guddaatti darbi",
    openMenu: "Baafata bani",
    closeMenu: "Baafata cufi",
    languageLabel: "Afaan",
    accessibilityLabel: "Filannoo salphina itti fayyadamaa",
  },
  eveHome: {
    profileLabel: "Eenyummaa",
    homeLabel: "Manneen",
    subtitle: "Dubartootaa fi shamarran Itoophiyaatiif iddoo nagaa fi iccitii mirga isaanii itti baratan, gabaasanii fi deeggarsa argatan.",
    reportTitle: "GABAASA (REPORT)",
    reportSubtitle: "Odeeffannoo dhuunfaa osoo hin dirqamin gabaasa salphaa galchaa",
    talkTitle: "NU QUNNAMAA (TALK TO US)",
    talkSubtitle: "Gorsa AI iccitii fi waraabbii sagalee fedhiidhaan",
    learnTitle: "WAA'EE GBV BARADHAA",
    learnSubtitle: "Barnoota gabaabaa haala Itoophiyaa irratti hundaa'e waa'ee mirgaa fi deeggarsaa",
    emergencyBanner: "Sararoota hatattamaa: Poolisii 991 • Ambulaansii 907 • Alegnta 6388 • EWLA 7711",
    weatherHint: "Bakka barreeffamaa ala si'a lama tuquun ykn Ba'iinsa Saffisaa cuqaasuun gara haala qilleensaatti deebi'aa.",
  },
  accessibility: {
    title: "Qindaa'ina Dubbisaafi Mijataa",
    reducedMotion: "Sochii hir'isi",
    highContrast: "Ifa cimaa",
    largeText: "Barreeffama guddaa",
    amharicNotice: "Afaan Oromoo, Amaaraa fi Ingilizii qophii dha.",
  },
  support: {
    ...EN_DICTIONARY.support,
    eyebrow: "Tarree Dhaabbilee Deeggarsaa",
    title: "Karaa deeggarsa amansiisaa argadhaa.",
    subtitle: "Tajaajiloota deeggarsa Itoophiyaa mirkaneeffamanii fi fakkeenyaa barbaadaa.",
    searchPlaceholder: "Maqaa tajaajilaa ykn magaalaan barbaadi...",
    allCategories: "Ramaddii hunda",
    allLocations: "Bakka hunda",
    allStatuses: "Haala hunda",
    viewDetails: "Bal'inaan ilaali",
    closeDetails: "Cufi",
    resetFilters: "Haqi",
    categories: {
      legal: "Deeggarsa Seeraa",
      healthcare: "Yaala Fayyaa",
      psychosocial: "Deeggarsa Xiinsammuu",
      protection: "Eegumsaa fi Mana Jireenyaa",
      "womens-org": "Dhaabbilee Dubartootaa",
    },
    statuses: {
      verified_sample: "Fakkeenya Mirkanaa'e",
      pending_verification: "Mirkaneessa Eegaa Jira",
      demo_placeholder: "Fakkeenya Agarsiisaa",
    },
  },
  navigator: {
    ...EN_DICTIONARY.navigator,
    eyebrow: "Gargaaraa AI EVE • Iccitii Qabu",
    title: "Gaaffii gaafachuuf fi filannoo keessan hubachuuf iddoo tasgabbaa'aa.",
    subtitle: "Waa'ee gosa deeggarsaa, akkamitti hiriyaa gargaaruu fi yoo gabaasuuf qophii hin taane maal akka jiru gaafadhaa.",
    browseDirectory: "Tarree Deeggarsaa Ilaali",
    clearChat: "Haasa'a haqi",
    inputPlaceholder: "Gaaffii waliigalaa waa'ee mirgaa ykn deeggarsaa gaafadhaa...",
    send: "Gaafadhu",
    suggestedLabel: "Gaaffilee jalqabaa",
    welcomeMessage: "Baga nagaan dhuftan. Odeeffannoo dhuunfaa kennuun isinirra hin jiru. Waa'ee deeggarsaa isiniif ibsuu fi gara tarree deeggarsaatti isin qajeelchuu nan danda'a.",
  },
  report: {
    steps: ["Jalqabi", "Maal ta'e?", "Yoom fi nageenya", "Deeggarsa", "Irra deebi'ii ilaali", "Itti aansuun"],
    progressLabel: "Sadarkaa {current} keessaa 6",
    welcomeTitle: "Kophaa keessan miti.",
    welcomeBody: "Maal akka ta'e haa hubannu; deeggarsa isin barbaachisu haa barbaannu.",
    privacyNote: "Deebiin keessan fuula kana qofa keessa hafa; akka gabaasaatti hin ergamu. EVE tajaajila qunnamuu yookaan gargaarsa hatattamaa erguu hin danda'u.",
    categoryQuestion: "Maal isin mudate?",
    categoryPrompt: "Waan isinitti dhihoo ta'e filadhaa. Bal'inaan ibsuun hin barbaachisu.",
    categories: {
      physical_violence: { label: "Miidhaa qaamaa", description: "Dha'amu, miidhamuu yookaan qaamaan daangeffamuu." },
      emotional_abuse: { label: "Miidhaa sammuu yookaan miiraa", description: "Doorsisa, arrabsoo, to'annoo yookaan salphisuun irra deddeebi'uu." },
      sexual_violence: { label: "Miidhaa saalaa", description: "Tuqaa, dhiibbaa yookaan gocha saalaa hin barbaadamne." },
      economic_abuse: { label: "Miidhaa dinagdee", description: "Maallaqa fudhachuu, hojii dhorkuu yookaan qabeenya to'achuu." },
      other: { label: "Kan biraa", description: "Waan biraa yookaan filannoowwan biroo hin ta'u taanaan filadhaa." },
    },
    categoryRequired: "Itti fufuuf yoo xiqqaate filannoo tokko filadhaa.",
    timeQuestion: "Kun yoom ta'e?",
    timeframes: { today: "Har'a", this_week: "Torban kana", this_month: "Ji'a kana", earlier: "Kana dura", unsure: "Hin mirkaneeffadhu" },
    timeRequired: "Yeroo filadhaa yookaan hin mirkaneeffanne filadhaa.",
    safetyQuestion: "Amma nageenya qabduu?",
    safetyOptions: { safe: "Eeyyee, nageenya qaba.", need_help: "Lakki, gargaarsa nan barbaada.", unsure: "Hin mirkaneeffadhu." },
    safetyRequired: "Itti fufuuf filannoo tokko filadhaa.",
    safetyAlertTitle: "Nageenyi keessan amma dursa qaba.",
    safetyAlertBody: "Yoo balaa hatattamaa keessa jirtan, yoo danda'ame gara bakka nageenya qabuutti deemaatii nama amanamtan yookaan tajaajila balaa hatattamaa naannoo keessanii qunnamaa. EVE gargaarsa erguu hin danda'u.",
    safetyOptionsNow: "Amma filannoowwan deeggarsaa ilaalaa",
    supportQuestion: "Deeggarsi akkamii isin gargaaruu danda'a?",
    supportPrompt: "Filannoo tokkoo ol filachuu dandeessu. Booda jijjiiruu dandeessu.",
    supportOptions: {
      emotional: "Nama waliin haasa'uu / deeggarsa miiraa",
      medical: "Deeggarsa fayyaa",
      legal: "Odeeffannoo seeraa",
      protection: "Eegumsa fi bakka nageenya qabu",
      options: "Filannoowwan koo hubachuuf gargaarsa",
      unsure: "Hin beeku. Na qajeelchi.",
    },
    supportRequired: "Yoo xiqqaate filannoo deeggarsaa tokko filadhaa.",
    guidedTitle: "Waliin haa ifoomsinu.",
    guidedQuestion: "Amma maaltu caalaatti isin gargaaruu danda'a?",
    guidedOptions: {
      emotional: "Nama na dhaggeeffatu",
      medical: "Kunuunsa fayyaa yookaan yaalaa",
      legal: "Filannoowwan seeraa koo hubachuu",
      protection: "Bakka nageenya qabu",
      options: "Filannoowwan koo qorachuu",
    },
    guidedRequired: "Waan caalaatti isin gargaaru filadhaa.",
    optionalSettings: "Filannoo: deeggarsa naannoo barbaaduuf",
    regionLabel: "Naannoo",
    regionNotSpecified: "Ibsa kennuu hin barbaadu",
    languageLabel: "Afaan deeggarsaa",
    optionalNote: "Yaadannoo filannoo (darbuu dandeessu)",
    notePrompt: "Waan nageenya isiniif fakkaatu qofa barreessaa. Maqaa yookaan odeeffannoo quunnamtii hin galchinaa.",
    noteTooLong: "Yaadannoon keessan qubee 240 hin caalin.",
    notePii: "Lakkoofsa bilbilaa, imeelii yookaan maqaa dhuunfaa haquu maaloo.",
    photoDescriptionHint: "Ibsi gabaabaan filannoo dha. Maqaa fi odeeffannoo quunnamtii hin galchinaa.",
    photoDescriptionTooLong: "Ibsi suuraa qubee 120 hin caalin.",
    photoDescriptionPii: "Lakkoofsa bilbilaa, imeelii yookaan maqaa dhuunfaa haquu maaloo.",
    evidenceTitle: "Suuraa yookaan yaadannoo sagalee filannoo",
    evidenceDescription: "Darbuu dandeessu. Agarsiisni yookaan waraabbiin fuula kana qofa keessa hafa; hin ergamu yookaan hin kuufamu.",
    evidenceConsent: "Fuula kana keessatti ragaa yeroo gabaabaaf dabaluuf nan walii gala.",
    photoLabel: "Suuraa filadhaa",
    voiceLabel: "Yaadannoo sagalee",
    recordingStart: "Waraabuu jalqabi",
    recordingStop: "Waraabuu dhaabi",
    removeEvidence: "Haqi",
    mediaUnavailable: "Suuraa yookaan sagalee waraabuun biraawzara kana keessatti hin danda'amu.",
    imageOnly: "Faayila suuraa filadhaa maaloo.",
    evidenceConsentRequired: "Suuraa yookaan waraabbii dabaluuf hayyamni barbaachisa.",
    microphoneDenied: "Hayyamni maayikirofoonii hin kennamne yookaan waraabuun hin jalqabne.",
    temporaryEvidence: "Ragaan fuula kana qofa keessa hafa. Hin ergamu yookaan hin kuufamu.",
    back: "Deebi'i",
    next: "Itti Fufi",
    cancel: "Haqi fi qulqulleessi",
    reviewTitle: "Deebii keessan irra deebi'ii ilaalaa",
    reviewCategory: "Maal ta'e?",
    reviewWhen: "Yoom?",
    reviewSafety: "Nageenya qabduu?",
    reviewSupport: "Deeggarsa barbaaddan",
    reviewRegion: "Naannoo",
    reviewLanguage: "Afaan",
    reviewNote: "Yaadannoo keessan",
    reviewEvidence: "Ragaa filannoo",
    edit: "Jijjiiri",
    noSubmissionNotice: "EVE yeroo ammaa gabaasa hin ergitu. Itti fufuun deebii keessan hin ergitu yookaan hin qoodu. Tarreen deeggarsaa adda bahee fe'ama; deebiin keessan hin dabalamu.",
    seeSupport: "Deeggarsa wal-fakkaatu ilaalaa",
    recommendationsTitle: "Deeggarsa fi tarkaanfii itti aanu",
    recommendationsIntro: "Filannoowwan kun waan filattan irratti hundaa'u. Galmeewwan akka mirkanaa'an mallatteeffaman qofa agarsiifna; odeeffannoon jijjiiramuu waan danda'uuf dhaabbata sana waliin mirkaneeffadhaa.",
    recommendationsLoading: "Filannoowwan deeggarsaa fe'aa jira…",
    recommendationsError: "Filannoowwan deeggarsaa amma fe'uun hin danda'amne.",
    retry: "Irra deebi'ii yaali",
    noMatches: "Amma tajaajilli mirkanaa'e filannoo keessan wajjin walsimu hin jiru.",
    serviceProvided: "Gargaarsa kennan",
    location: "Bakka",
    locationNotVerified: "Bakka hin mirkanoofne; osoo hin dhaqin dhaabbata qunnamaa.",
    contact: "Odeeffannoo quunnamtii mirkanaa'e",
    contactNotVerified: "Odeeffannoon quunnamtii mirkanaa'e hin jiru.",
    hours: "Sa'aatii hojii mirkanaa'e",
    hoursNotVerified: "Sa'aatiin hojii hin mirkanoofne. Osoo hin dhaqin mirkaneeffadhaa.",
    eligibility: "Eenyu fayyadamuu danda'a",
    officialWebsite: "Marsariitii ofiisaa",
    source: "Madda",
    lastChecked: "Maddi itti mirkanaa'e",
    urgentNextStep: "Yoo balaa hatattamaa keessa jirtan, yoo danda'ame gara bakka nageenya qabuutti deemaatii nama amanamtan yookaan tajaajila balaa hatattamaa naannoo qunnamaa. EVE gargaarsa erguu hin danda'u.",
    generalNextSteps: "Gabaasa osoo hin gootin waa'ee mirgaa fi filannoowwan waliigalaa barachuu dandeessu.",
    learnMore: "Waa'ee mirgaa fi filannoowwan baradhaa",
    startOver: "Irra deebi'ii jalqabi",
  },
  privacy: {
    ...EN_DICTIONARY.privacy,
    eyebrow: "Wiirtuu Iccitii fi Nageenyaa",
    title: "Daangaa dhugaa, waadaa sobaa malee.",
  },
  footer: {
    aboutLink: "Waa'ee EVE (ሄዋን)",
    supportLink: "Deeggarsa Barbaadi",
    navigatorLink: "Nu Qunnamaa",
    privacyLink: "Iccitii fi Nageenya",
    accessibilityLink: "Dhaqqabummaa",
    contactLink: "Waa'ee Pirojektichaa",
    adminLink: "Bulchiinsa",
    prototypeNote: "EVE (ሄዋን) Qophii Deeggarsa Itoophiyaa. Odeeffannoo agarsiisaa qofa — tajaajila hatattamaa kallattii miti.",
  },
};

export function getDictionary(lang: LanguageCode): TranslationDictionary {
  if (lang === "am") return AM_DICTIONARY;
  if (lang === "om") return OM_DICTIONARY;
  return EN_DICTIONARY;
}
