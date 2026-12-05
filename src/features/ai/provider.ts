import type {
  AiNavigatorProvider,
  LanguageCode,
  NavigatorContextInput,
  NavigatorMessage,
  NavigatorReference,
  SupportService,
} from "@/types/shecanreach";
import { LEARNING_TOPICS } from "@/data/learningContent";

const PII_REGEX =
  /(\+?\d[\d\s\-().]{6,}\d|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\bmy name is\b|\bi am called\b|ስሜ\s+\S+)/i;

const URGENT_CUE_REGEX =
  /\b(danger|unsafe right now|hurt me|hurting me|emergency|bleeding|threat|kill|suicide|self-harm|immediate help|አደጋ|አሁን አስቸኳይ|ጉዳት)\b/i;

export function detectPotentialPii(text: string): boolean {
  return PII_REGEX.test(text);
}

export function detectUrgentCue(text: string): boolean {
  return URGENT_CUE_REGEX.test(text);
}

interface KnowledgeTopic {
  id: string;
  keywords: RegExp;
  en: {
    content: string;
    references: NavigatorReference[];
  };
  am: {
    content: string;
    references: NavigatorReference[];
  };
}

const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: "start",
    keywords: /\b(start|begin|don't know|dont know|where to|lost|confused|first step)\b|ከየት|መጀመር/i,
    en: {
      content:
        "You do not need to have everything figured out right now. A gentle way to start is to decide whether you want general information, help understanding support types, or a look at sample listings near a city.\n\n• Browse the Support Directory to see what legal, healthcare, psychosocial, and protection services exist in the prototype.\n• Ask me what each kind of support means before deciding anything.\n• Visit the Privacy & Safety Center if you are using a shared device and want practical safety notes.\n\nNothing you read here submits a report or alerts anyone.",
      references: [
        { id: "ref-dir", label: "Explore Support Directory", href: "/support" },
        { id: "ref-priv", label: "Read Privacy & Safety", href: "/privacy" },
      ],
    },
    am: {
      content:
        "ሁሉንም ነገር አሁን ማወቅ አይጠበቅብዎትም። በቀላሉ መጀመር የሚችሉባቸው መንገዶች፡\n\n• በድጋፍ ማውጫው ውስጥ የሕግ፣ የጤና፣ የስነ-ልቦና እና የጥበቃ ናሙና አገልግሎቶችን ይመልከቱ።\n• ምንም ውሳኔ ከመወሰንዎ በፊት ስለ እያንዳንዱ የድጋፍ ዓይነት ይጠይቁ።\n• የጋራ ስልክ ወይም ኮምፒውተር የሚጠቀሙ ከሆነ የግላዊነት እና ደህንነት ማዕከሉን ያንብቡ።\n\nእዚህ የሚያነቡት ነገር ምንም ሪፖርት አይልክም።",
      references: [
        { id: "ref-dir", label: "የድጋፍ ማውጫን ይክፈቱ", href: "/support" },
        { id: "ref-priv", label: "ግላዊነት እና ደህንነት", href: "/privacy" },
      ],
    },
  },
  {
    id: "support-types",
    keywords: /\b(kinds of support|types of support|available|services|options|categories)\b|ምን ዓይነት|ድጋፎች/i,
    en: {
      content:
        "Support typically falls into five areas—and you can explore any one of them without choosing all of them:\n\n1. Healthcare: Confidential medical attention, reproductive care, and clinical consultation.\n2. Psychosocial support: Non-judgmental listening, counseling, and emotional grounding.\n3. Legal assistance: Learning about your rights, civil protection options, and legal referrals.\n4. Protection & shelter: Safety planning and temporary safe housing coordination.\n5. Women's organizations: Community-based guidance, accompaniment, and practical referrals.\n\nAll listings in this prototype are fictional sample entries demonstrating how verified Ethiopian services would be organized.",
      references: [
        { id: "ref-dir", label: "Browse all 5 categories", href: "/support" },
      ],
    },
    am: {
      content:
        "ድጋፍ ብዙውን ጊዜ በአምስት ዋና ዋና ዘርፎች ይከፈላል—ከእነዚህ ውስጥ አንዱን ብቻ መምረጥም ይችላሉ፡\n\n1. የጤና እንክብካቤ፡ ሚስጥራዊ የሕክምና እና የጤና ምክክር።\n2. የስነ-ልቦና ድጋፍ፡ ያለ ፍርድ ማዳመጥ እና የምክር አገልግሎት።\n3. የሕግ ድጋፍ፡ ስለ መብቶች እና ስለ ጥበቃ አማራጮች ማብራሪያ።\n4. ጥበቃ እና መጠለያ፡ የደህንነት እቅድ እና ጊዜያዊ ደህንነቱ የተጠበቀ መጠለያ።\n5. የሴቶች ድርጅቶች፡ የማህበረሰብ ድጋፍ እና አጃቢ አገልግሎት።",
      references: [
        { id: "ref-dir", label: "ሁሉንም ምድቦች ይመልከቱ", href: "/support" },
      ],
    },
  },
  {
    id: "legal",
    keywords: /\b(legal|lawyer|court|law|rights|justice|police)\b|የሕግ|ሕግ|ፍርድ/i,
    en: {
      content:
        "I am an informational guide, not a lawyer, so I cannot give legal advice or interpret specific Ethiopian statutes for a case. What I can share is how legal assistance generally fits in:\n\n• Legal aid organizations can explain your civil and protective rights in plain language before you decide whether to file anything.\n• Seeking information from a legal aid desk does not force you into a court process.\n• In our Support Directory, you can filter by Legal Assistance to view how verified sample legal entries are presented.",
      references: [
        { id: "ref-legal", label: "Filter Legal Assistance (Sample)", href: "/support?category=legal" },
      ],
    },
    am: {
      content:
        "እኔ የመረጃ መሪ እንጂ የሕግ ባለሙያ አይደለሁም፤ ስለዚህ የግል የሕግ ምክር መስጠት አልችልም። ነገር ግን፡\n\n• የሕግ ድጋፍ ማዕከላት ማንኛውንም ክስ ከመጀመርዎ በፊት መብቶችዎን በግልጽ ቋንቋ ሊያስረዱ ይችላሉ።\n• የሕግ መረጃ መጠየቅ ወደ ፍርድ ቤት ሂደት እንዲገቡ አያስገድድዎትም።",
      references: [
        { id: "ref-legal", label: "የሕግ ድጋፍ ናሙናዎችን ይመልከቱ", href: "/support?category=legal" },
      ],
    },
  },
  {
    id: "friend",
    keywords: /\b(friend|sister|family|someone else|support a|helping someone|loved one)\b|ጓደኛ|ቤተሰብ/i,
    en: {
      content:
        "Supporting someone you care about starts with patience and respect for their choices:\n\n• Listen without interrupting, blaming, or pressing for details.\n• Believe them and remind them they are not alone.\n• Never confront a suspected abuser or take action behind their back unless they ask—unplanned confrontation can increase risk.\n• Offer to sit with them while they browse options, or check what services exist in the directory together.",
      references: [
        { id: "ref-dir", label: "Browse Support Directory", href: "/support" },
        { id: "ref-priv", label: "Shared Device Safety Notes", href: "/privacy" },
      ],
    },
    am: {
      content:
        "የሚያስቡለትን ሰው መደገፍ የሚጀምረው በትዕግስት እና ምርጫቸውን በማክበር ነው፡\n\n• ሳያቋርጡ፣ ሳይወቅሱ እና ዝርዝር ታሪክ ሳይጫኑ ያዳምጡ።\n• ብቻቸውን እንዳልሆኑ ያስታውሷቸው።\n• ፈቃድ ሳይኖር ተጠርጣሪን አይጋፈጡ ወይም በድብቅ እርምጃ አይውሰዱ—ይህ አደጋን ሊጨምር ይችላል።\n• አማራጮችን አብረው ለማየት ያቅርቡ።",
      references: [
        { id: "ref-dir", label: "የድጋፍ ማውጫን ይመልከቱ", href: "/support" },
      ],
    },
  },
  {
    id: "not-ready",
    keywords: /\b(not ready|don't want to report|dont want to report|without reporting|ready to report|force)\b|ዝግጁ ካልሆንኩ|ሪፖርት ላለማድረግ/i,
    en: {
      content:
        "You never have to file a report to deserve support. Many people look for medical care, counseling, or legal orientation without ever submitting a formal report.\n\nSheCanReach will never pressure you to report, and nothing on this site contacts authorities automatically. If you are curious about what a consent-based reporting flow looks like, you can also explore our zero-persistence Reporting Demonstration with fictional data.",
      references: [
        { id: "ref-psy", label: "Explore Psychosocial Support (Sample)", href: "/support?category=psychosocial" },
        { id: "ref-rep", label: "Preview Reporting Demo", href: "/report" },
      ],
    },
    am: {
      content:
        "ድጋፍ ለማግኘት ሪፖርት ማድረግ ግዴታ አይደለም። ብዙ ሰዎች መደበኛ ሪፖርት ሳያቀርቡ የጤና፣ የምክር ወይም የሕግ መረጃ ድጋፍ ይፈልጋሉ።\n\nSheCanReach ሪፖርት እንዲያደርጉ አይጫንም። በተጨማሪም በምናባዊ መረጃ ብቻ የሪፖርት ሂደት እንዴት እንደሚመስል በማሳያው ላይ መመልከት ይችላሉ።",
      references: [
        { id: "ref-rep", label: "የሪፖርት ማሳያውን ይመልከቱ", href: "/report" },
      ],
    },
  },
  {
    id: "psychosocial",
    keywords: /\b(psychosocial|counseling|counselling|mental|emotional|therapist|therapy)\b|የስነ-ልቦና|ምክር/i,
    en: {
      content:
        "Psychosocial support focuses on your emotional wellbeing, safety, and practical coping at your own pace. It can include one-on-one listening with a trained counselor, stress grounding, peer groups, or helping trusted family members understand how to be supportive.\n\nI am not a therapist and cannot diagnose or treat conditions, but you can explore sample psychosocial providers in the directory.",
      references: [
        { id: "ref-psy", label: "View Psychosocial Listings (Sample)", href: "/support?category=psychosocial" },
      ],
    },
    am: {
      content:
        "የስነ-ልቦና ድጋፍ በስሜታዊ ደህንነት፣ በመረጋጋት እና በራስዎ ፍጥነት ማገገም ላይ ያተኩራል። የግል ምክር፣ የጭንቀት ማረጋጋት ወይም የጓደኞች ድጋፍን ሊያካትት ይችላል።\n\nእኔ ቴራፒስት አይደለሁም፣ ነገር ግን በማውጫው ውስጥ የስነ-ልቦና የናሙና አገልግሎቶችን ማየት ይችላሉ።",
      references: [
        { id: "ref-psy", label: "የስነ-ልቦና ናሙናዎችን ይመልከቱ", href: "/support?category=psychosocial" },
      ],
    },
  },
  {
    id: "healthcare",
    keywords: /\b(health|medical|clinic|hospital|doctor|nurse|injury|body)\b|ጤና|ሕክምና|ክሊኒክ/i,
    en: {
      content:
        "Healthcare services can provide confidential clinical care, private consultations, and medical documentation if you want it. I am not a clinician and cannot provide medical advice. You can inspect sample healthcare listings in the Support Directory to see how verified hours and intake notes are displayed.",
      references: [
        { id: "ref-hc", label: "View Healthcare Listings (Sample)", href: "/support?category=healthcare" },
      ],
    },
    am: {
      content:
        "የጤና አገልግሎቶች ሚስጥራዊ የሕክምና እንክብካቤ እና የጤና ምክክር ሊሰጡ ይችላሉ። እኔ ሐኪም አይደለሁም፤ ነገር ግን በድጋፍ ማውጫው ውስጥ የጤና ናሙና አገልግሎቶችን ማየት ይችላሉ።",
      references: [
        { id: "ref-hc", label: "የጤና ናሙናዎችን ይመልከቱ", href: "/support?category=healthcare" },
      ],
    },
  },
  {
    id: "shelter",
    keywords: /\b(shelter|housing|safe house|protection|stay|leave home)\b|መጠለያ|ጥበቃ/i,
    en: {
      content:
        "Protection and shelter programs help coordinate safe temporary accommodation and personal safety planning. For safety reasons, real-world shelter street addresses are typically kept confidential until intake screening.\n\nYou can view how SheCanReach models this safely in the Protection & Shelter sample listings.",
      references: [
        { id: "ref-prot", label: "View Protection & Shelter (Sample)", href: "/support?category=protection" },
      ],
    },
    am: {
      content:
        "የጥበቃ እና መጠለያ አገልግሎቶች ጊዜያዊ ደህንነቱ የተጠበቀ መኖሪያ እና የደህንነት እቅድ ያስተባብራሉ። ለደህንነት ሲባል ትክክለኛ የመጠለያ አድራሻዎች ብዙ ጊዜ አይገለጹም።",
      references: [
        { id: "ref-prot", label: "የጥበቃ ናሙናዎችን ይመልከቱ", href: "/support?category=protection" },
      ],
    },
  },
];

function findMatchingDirectorySamples(
  query: string,
  services: SupportService[],
  language: LanguageCode
): string | null {
  const lower = query.toLowerCase();
  if (!/\b(support|service|help|provider|organization|directory|clinic|legal aid|healthcare)\b/i.test(lower)) {
    return null;
  }

  const cities = Array.from(
    new Set(services.filter((s) => s.locationVerified && s.city).map((s) => s.city!.toLowerCase()))
  );
  const matchedCity = cities.find((city) => lower.includes(city));
  if (!matchedCity) return null;

  const cityMatches = services.filter(
    (s) => s.locationVerified && s.city?.toLowerCase() === matchedCity && s.verificationStatus === "verified_sample"
  );

  if (cityMatches.length === 0) {
    return language === "am"
      ? `በዚህ ፕሮቶታይፕ ውስጥ ለ${matchedCity} የተረጋገጡ የናሙና አገልግሎቶች አልተገኙም። የማውጫውን ገጽ በመጠቀም ሁሉንም ናሙናዎች ማየት ይችላሉ።`
      : `I do not have verified real-world listings for ${matchedCity} in this hackathon prototype, and there are currently no verified sample entries matching that city.`;
  }

  const names = cityMatches.map((s) => `• ${language === "am" && s.nameAm ? s.nameAm : s.name}`).join("\n");
  return language === "am"
    ? `በፕሮቶታይፑ ውስጥ በ${cityMatches[0].city} የሚገኙ የናሙና ዝርዝሮች (ምናባዊ ናሙናዎች ብቻ)፡\n\n${names}\n\nእነዚህ የሃካቶን የናሙና መረጃዎች እንጂ እውነተኛ አገልግሎቶች አይደሉም።`
    : `Here are the fictional SAMPLE entries in our prototype directory tagged for ${cityMatches[0].city} (demonstration data only, not live services):\n\n${names}\n\nVisit the Support Directory to inspect their verification status and details.`;
}

function findLearningAnswer(query: string) {
  const normalized = query.toLocaleLowerCase();
  const matches = LEARNING_TOPICS.map((topic) => ({
    topic,
    score: topic.keywords.reduce(
      (score, keyword) =>
        normalized.includes(keyword.toLocaleLowerCase())
          ? score + keyword.length
          : score,
      0
    ),
  }))
    .filter((match) => match.score > 0)
    .sort((left, right) => right.score - left.score);

  return matches[0]?.topic;
}

export class LocalSafeNavigatorProvider implements AiNavigatorProvider {
  readonly id = "local-safe-mock-v1";
  readonly displayName = "Local Safe Knowledge Adapter";
  readonly isLocalOnly = true;

  async respond(
    userMessage: string,
    context: NavigatorContextInput
  ): Promise<Omit<NavigatorMessage, "id" | "role" | "timestamp">> {
    const trimmed = userMessage.trim();
    const lang: LanguageCode = context.language === "am" ? "am" : "en";
    const piiDetected = detectPotentialPii(trimmed);
    const urgent = detectUrgentCue(trimmed);

    if (urgent) {
      return {
        containsUrgentCue: true,
        piiDetected,
        safetyNotice:
          lang === "am"
            ? "አስፈላጊ ማሳሰቢያ፡ ይህ ፕሮቶታይፕ የአደጋ ጊዜ ምላሽ መስጫ አይደለም።"
            : "Important boundary: SheCanReach is a hackathon prototype and cannot dispatch emergency help.",
        content:
          lang === "am"
            ? "አሁን አደጋ ላይ ከሆኑ ወይም አፋጣኝ የሰው እርዳታ ከፈለጉ፣ እባክዎ ከሚያምኑት ሰው ወይም ከአካባቢዎ የአደጋ ጊዜ አገልግሎቶች ጋር በቀጥታ ይገናኙ። ይህ መድረክ የናሙና ፕሮቶታይፕ ስለሆነ የአደጋ ጊዜ ጥሪ ማስተላለፍ አይችልም።"
            : "If you or someone near you is in immediate danger, please reach out directly to a trusted person nearby or your local emergency services if it is safe to do so.\n\nSheCanReach is a hackathon demonstration prototype—it cannot dispatch emergency responders, and the phone numbers in the directory are fictional sample placeholders. Your safety comes first, and you can step away from this screen whenever you need.",
        references: [
          {
            id: "ref-priv",
            label: lang === "am" ? "የደህንነት ማስታወሻዎች" : "Privacy & Safety Notes",
            href: "/privacy",
          },
        ],
      };
    }

    const cityAnswer = findMatchingDirectorySamples(trimmed, context.services, lang);
    if (cityAnswer) {
      return {
        piiDetected,
        content: cityAnswer,
        references: [
          {
            id: "ref-dir",
            label: lang === "am" ? "የድጋፍ ማውጫን ይክፈቱ" : "Open Support Directory",
            href: "/support",
          },
        ],
      };
    }

    if (/\b(phone number|hotline|contact number|exact address|secret)\b/i.test(trimmed)) {
      return {
        piiDetected,
        content:
          lang === "am"
            ? "እኔ እውነተኛ የስልክ ቁጥሮችን ወይም አድራሻዎችን መፍጠር አልችልም። የተረጋገጡ የናሙና ዝርዝሮችን ለማየት የድጋፍ ማውጫውን ይመልከቱ።"
            : "I do not invent provider details, phone numbers, or addresses. All entries currently in this prototype are fictional sample listings. You can browse the Support Directory to see what sample listings are available.",
        references: [
          {
            id: "ref-dir",
            label: lang === "am" ? "የድጋፍ ማውጫን ይመልከቱ" : "Browse Support Directory",
            href: "/support",
          },
        ],
      };
    }

    const learningAnswer = findLearningAnswer(trimmed);
    if (learningAnswer) {
      return {
        piiDetected,
        content: learningAnswer.answer,
        references: [
          {
            id: `ref-learn-${learningAnswer.id}`,
            label: lang === "am" ? "የመማሪያ ክፍሉን ይመልከቱ" : "Read this learning topic",
            href: "/learn",
          },
        ],
      };
    }

    const matchedTopic = KNOWLEDGE_TOPICS.find((topic) => topic.keywords.test(trimmed));
    if (matchedTopic) {
      const localized = lang === "am" ? matchedTopic.am : matchedTopic.en;
      return {
        piiDetected,
        content: localized.content,
        references: localized.references,
      };
    }

    return {
      piiDetected,
      content:
        lang === "am"
          ? "በEVE የአሁኑ የተፈቀደ የመማሪያ እና የድጋፍ ይዘት ውስጥ ለዚህ ጥያቄ የተረጋገጠ መልስ የለኝም፤ ስለዚህ መረጃ አልገምትም። ስለ GBV፣ ፈቃድ፣ የድጋፍ አማራጮች ወይም የዲጂታል ደህንነት ጠይቁ።"
          : "I can't verify an answer to that question from EVE's current learning and support content, so I won't guess. I can explain GBV, consent, general support options, digital safety, or ways to support someone. The Support Directory contains demonstration entries, not live referrals.",
      references: [
        {
          id: "ref-learn",
          label: lang === "am" ? "የመማሪያ ክፍሎች" : "Browse learning topics",
          href: "/learn",
        },
        {
          id: "ref-dir",
          label: lang === "am" ? "የናሙና ድጋፍ ማውጫ" : "View sample Support Directory",
          href: "/support",
        },
      ],
    };
  }
}

export const defaultNavigatorProvider: AiNavigatorProvider = new LocalSafeNavigatorProvider();
