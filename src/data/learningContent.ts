export interface LearningTopic {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
}

export interface LearningCategory {
  id: string;
  title: string;
  topics: LearningTopic[];
}

export const LEARNING_CATEGORIES: LearningCategory[] = [
  {
    id: "gbv",
    title: "Understanding GBV",
    topics: [
      {
        id: "meaning",
        question: "What is gender-based violence?",
        answer:
          "Gender-based violence (GBV) is harm directed at someone because of their gender, or harm that affects people of a particular gender disproportionately. It can happen in different settings and take different forms. The person who causes the harm is responsible; it is not the survivor's fault.",
        keywords: ["what is gbv", "gbv", "gender based violence", "gender-based violence"],
      },
      {
        id: "responsibility",
        question: "Is violence ever the survivor's fault?",
        answer:
          "No. Responsibility for violence belongs to the person who chooses to use it. A survivor does not have to explain, prove, or report what happened to deserve care and support.",
        keywords: ["my fault", "survivor's fault", "survivors fault", "blame", "is it my fault"],
      },
    ],
  },
  {
    id: "types",
    title: "Types of GBV",
    topics: [
      {
        id: "forms",
        question: "What forms can GBV take?",
        answer:
          "GBV can include physical harm, sexual violence, emotional or psychological abuse, economic control, and abuse using phones or online services. These examples are not a complete checklist, and a person does not need to choose a label before asking for support.",
        keywords: ["types of gbv", "forms of gbv", "forms of abuse", "types of violence"],
      },
      {
        id: "digital-abuse",
        question: "What is digital abuse?",
        answer:
          "Digital abuse can include unwanted monitoring, harassment, threats, or sharing private images through a phone or online account. If a device may be monitored, consider whether it is safe to keep browsing; this website cannot remove activity from browser history.",
        keywords: ["digital abuse", "online abuse", "phone abuse", "online harassment"],
      },
    ],
  },
  {
    id: "rights",
    title: "Know Your Rights",
    topics: [
      {
        id: "general-rights",
        question: "What should I know about my rights?",
        answer:
          "You can seek information and consider your options without deciding to report. This is general information, not legal advice; specific legal rights and processes depend on your circumstances and current local law. A qualified local legal professional can explain those details.",
        keywords: ["my rights", "rights", "legal rights", "know your rights"],
      },
      {
        id: "no-report",
        question: "Can I seek support without reporting?",
        answer:
          "You can look for information and ask about support options without making a report through this website. The choice to report is yours. EVE is a prototype and does not submit reports or contact authorities.",
        keywords: ["without reporting", "not report", "don't want to report", "do not want to report", "reporting options"],
      },
    ],
  },
  {
    id: "consent",
    title: "Consent and Boundaries",
    topics: [
      {
        id: "consent-meaning",
        question: "What does consent mean?",
        answer:
          "Consent means a freely made, clear agreement to something. Pressure, fear, or being unable to choose freely are not agreement. Consent to one thing does not automatically mean consent to something else.",
        keywords: ["what is consent", "consent", "agree", "agreement"],
      },
      {
        id: "changing-mind",
        question: "Can someone change their mind?",
        answer:
          "Yes. A person can change their mind or set a boundary at any time. A respectful response is to stop, listen, and accept their choice without pressure.",
        keywords: ["change my mind", "change their mind", "boundaries", "say no", "withdraw consent"],
      },
    ],
  },
  {
    id: "wellbeing",
    title: "Emotional Wellbeing",
    topics: [
      {
        id: "grounding",
        question: "What can I try if I feel overwhelmed?",
        answer:
          "If it feels comfortable, pause and notice a few things around you: what you can see, hear, and feel under your hands or feet. You can stop at any time. This is a simple grounding idea, not medical care; a qualified support person may help if you want more support.",
        keywords: ["feel overwhelmed", "overwhelmed", "grounding", "calm down", "emotional wellbeing"],
      },
      {
        id: "ask-for-help",
        question: "Is it okay to ask someone for support?",
        answer:
          "Yes. You can choose someone you trust and share only what feels safe to share. You can ask them to listen or help you explore options; you do not have to make a decision right away.",
        keywords: ["ask for help", "need help", "talk to someone", "support me"],
      },
    ],
  },
  {
    id: "support",
    title: "Finding Support",
    topics: [
      {
        id: "support-types",
        question: "What kinds of support can exist?",
        answer:
          "Support may include healthcare, emotional or psychosocial support, legal information, protection, or community-based help. What is available varies by place. EVE's Support Directory currently contains demonstration listings, not a live or verified referral service.",
        keywords: ["types of support", "support options", "find support", "kinds of help", "available services"],
      },
      {
        id: "directory-status",
        question: "Are EVE's directory listings real services?",
        answer:
          "No. The listings in this prototype are demonstration entries and should not be treated as real providers, verified contact details, or an emergency directory.",
        keywords: ["directory real", "real services", "real providers", "are listings real", "directory listings"],
      },
    ],
  },
  {
    id: "digital",
    title: "Digital Safety",
    topics: [
      {
        id: "shared-device",
        question: "What should I consider on a shared device?",
        answer:
          "Other people with access to a shared device may be able to see browser history or account activity. Quick Exit changes the page but does not erase browser history. Use a device or account only if it feels safe for you.",
        keywords: ["shared device", "browser history", "quick exit", "digital safety", "private browsing"],
      },
      {
        id: "account-safety",
        question: "How can I think about account safety?",
        answer:
          "If it is safe, consider whether someone else can access your device, messages, or accounts. Changing settings or passwords can sometimes be noticed, so choose steps that fit your situation. EVE cannot check whether a device or account is being monitored.",
        keywords: ["account safety", "phone monitored", "monitoring my phone", "password safety", "device monitored"],
      },
    ],
  },
  {
    id: "supporting",
    title: "Supporting Someone Else",
    topics: [
      {
        id: "listening",
        question: "How can I support someone I care about?",
        answer:
          "Listen without blaming or pressing for details. Ask what kind of support they want, respect their choices, and avoid taking action or confronting someone on their behalf without their agreement. You can offer to explore options together.",
        keywords: ["support a friend", "helping someone", "help a friend", "someone i care about", "support someone"],
      },
      {
        id: "what-to-say",
        question: "What can I say to someone who shares something difficult?",
        answer:
          "You might say, “I’m glad you told me,” “I’m here to listen,” or “What would feel helpful right now?” Avoid blaming questions or pressuring them to report.",
        keywords: ["what should i say", "what can i say", "friend told me", "listen to someone"],
      },
    ],
  },
];

export const LEARNING_TOPICS = LEARNING_CATEGORIES.flatMap((category) =>
  category.topics.map((topic) => ({ ...topic, categoryId: category.id }))
);
