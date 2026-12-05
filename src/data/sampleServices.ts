import type { LanguageMetadata, SupportService } from "@/types/shecanreach";

export const SUPPORTED_LANGUAGES: LanguageMetadata[] = [
  {
    code: "en",
    nativeName: "English",
    englishName: "English",
    status: "available",
    selectable: true,
    note: "Complete prototype interface",
  },
  {
    code: "am",
    nativeName: "አማርኛ",
    englishName: "Amharic",
    status: "prototype_unvalidated",
    selectable: true,
    note: "Prototype translation — not yet professionally reviewed",
  },
  {
    code: "om",
    nativeName: "Afaan Oromoo",
    englishName: "Afaan Oromoo",
    status: "available",
    selectable: true,
    note: "Available in Afaan Oromoo",
  },
  {
    code: "ti",
    nativeName: "ትግርኛ",
    englishName: "Tigrinya",
    status: "planned",
    selectable: false,
    note: "Upcoming — locked until native review is complete",
  },
  {
    code: "so",
    nativeName: "Af-Soomaali",
    englishName: "Somali",
    status: "planned",
    selectable: false,
    note: "Upcoming — locked until native review is complete",
  },
  {
    code: "sid",
    nativeName: "Sidaamu Afoo",
    englishName: "Sidama",
    status: "planned",
    selectable: false,
    note: "Upcoming — locked until native review is complete",
  },
];

/**
 * IMPORTANT ETHICAL NOTICE:
 * All listings below are FICTIONAL SAMPLE DEMONSTRATION entries created for the
 * BRUH-Enat Women's Tech Innovation Hackathon 2026 prototype.
 * They do NOT represent real Ethiopian organizations, phone numbers, addresses,
 * or live emergency services.
 */
export const SAMPLE_SUPPORT_SERVICES: SupportService[] = [
  {
    id: "sample-legal-01",
    name: "Selam Women's Legal Aid Center (Sample)",
    nameAm: "ሰላም የሴቶች የሕግ ድጋፍ ማዕከል (ናሙና)",
    category: "legal",
    shortDescription:
      "Fictional demonstration listing illustrating confidential legal rights orientation, civil protection order guidance, and court accompaniment referrals.",
    shortDescriptionAm:
      "የሕግ መብቶችን ማብራሪያ እና የፍርድ ቤት አጃቢ ድጋፍን የሚያሳይ የናሙና አገልግሎት።",
    locationVerified: true,
    city: "Addis Ababa",
    region: "Addis Ababa",
    addressNote: "Bole Sub-city (Sample Demonstration District)",
    availableSupport: [
      "Legal rights orientation",
      "Protection order information",
      "Referral to licensed legal practitioners",
    ],
    availableSupportAm: [
      "የሕግ መብቶች ማብራሪያ",
      "የጥበቃ ትዕዛዝ መረጃ",
      "ወደ ፈቃድ ያላቸው የሕግ ባለሙያዎች ማገናኘት",
    ],
    openingHoursVerified: true,
    openingHours: "Mon–Fri, 08:30–17:00 EAT (Sample)",
    contactVerified: true,
    contact: {
      phone: "+251 00 000 0101 (Demo Only)",
      email: "demo-legal@shecanreach.example",
      inPersonHoursNote: "Walk-in intake desk (Sample placeholder)",
    },
    verificationStatus: "verified_sample",
    lastVerifiedDate: "2026-11-18",
    languagesSupported: ["Amharic", "English", "Afaan Oromoo"],
    isDemonstrationEntry: true,
  },
  {
    id: "sample-health-01",
    name: "Addis Care Safe Health Clinic (Sample)",
    nameAm: "አዲስ ኬር ደህንነቱ የተጠበቀ የጤና ክሊኒክ (ናሙና)",
    category: "healthcare",
    shortDescription:
      "Fictional demonstration listing modeling trauma-informed medical care, confidential reproductive health consultation, and documentation support.",
    shortDescriptionAm:
      "ለጥንቃቄ የተዘጋጀ የሕክምና እና የጤና ምክክር አገልግሎትን የሚያሳይ የናሙና መረጃ።",
    locationVerified: true,
    city: "Addis Ababa",
    region: "Addis Ababa",
    addressNote: "Kirkos Sub-city (Sample Demonstration District)",
    availableSupport: [
      "Confidential clinical consultation",
      "Post-incident medical care information",
      "Private nurse triage",
    ],
    availableSupportAm: [
      "ሚስጥራዊ የሕክምና ምክክር",
      "ከጉዳት በኋላ የሚደረግ የጤና እንክብካቤ መረጃ",
      "የነርስ የመጀመሪያ ደረጃ ድጋፍ",
    ],
    openingHoursVerified: true,
    openingHours: "Daily, 08:00–20:00 EAT (Sample)",
    contactVerified: true,
    contact: {
      phone: "+251 00 000 0202 (Demo Only)",
      inPersonHoursNote: "Female clinician request option (Sample)",
    },
    verificationStatus: "verified_sample",
    lastVerifiedDate: "2026-11-22",
    languagesSupported: ["Amharic", "English"],
    isDemonstrationEntry: true,
  },
  {
    id: "sample-psycho-01",
    name: "Birhan Listening & Counseling Collective (Sample)",
    nameAm: "ብርሃን የስነ-ልቦና እና የምክር ማዕከል (ናሙና)",
    category: "psychosocial",
    shortDescription:
      "Fictional demonstration listing showing non-judgmental psychosocial listening, safety-first emotional grounding, and peer support circles.",
    shortDescriptionAm:
      "ያለ ፍርድ ማዳመጥ፣ የስነ-ልቦና ድጋፍ እና የምክር አገልግሎትን የሚያሳይ የናሙና መረጃ።",
    locationVerified: true,
    city: "Hawassa",
    region: "Sidama",
    addressNote: "Tabor Sub-city (Sample Demonstration District)",
    availableSupport: [
      "One-on-one counseling sessions",
      "Support guidance for friends and family",
      "Grounding and stress support workshops",
    ],
    availableSupportAm: [
      "የግል የምክር አገልግሎት",
      "ለጓደኞች እና ለቤተሰብ የድጋፍ መመሪያ",
      "የስነ-ልቦና መረጋጋት ድጋፍ",
    ],
    openingHoursVerified: true,
    openingHours: "Mon–Sat, 09:00–17:30 EAT (Sample)",
    contactVerified: true,
    contact: {
      phone: "+251 00 000 0303 (Demo Only)",
      email: "demo-counseling@shecanreach.example",
    },
    verificationStatus: "verified_sample",
    lastVerifiedDate: "2026-11-15",
    languagesSupported: ["Amharic", "Sidaamu Afoo", "English"],
    isDemonstrationEntry: true,
  },
  {
    id: "sample-protection-01",
    name: "Tsedey Safe Transition House (Sample)",
    nameAm: "ጸደይ ደህንነቱ የተጠበቀ መጠለያ (ናሙና)",
    category: "protection",
    shortDescription:
      "Fictional demonstration listing illustrating short-term safe accommodation coordination where street addresses are intentionally withheld until intake screening.",
    shortDescriptionAm:
      "አድራሻው በጥንቃቄ የሚጠበቅ ጊዜያዊ መጠለያ እና የጥበቃ ድጋፍን የሚያሳይ የናሙና መረጃ።",
    locationVerified: true,
    city: "Bahir Dar",
    region: "Amhara",
    addressNote: "City-level only (Exact address withheld for safety model)",
    availableSupport: [
      "Temporary safe shelter coordination",
      "Personal safety planning",
      "Basic essentials support",
    ],
    availableSupportAm: [
      "ጊዜያዊ ደህንነቱ የተጠበቀ መጠለያ ማስተባበር",
      "የግል ደህንነት እቅድ ድጋፍ",
      "መሰረታዊ ፍላጎቶች ድጋፍ",
    ],
    openingHoursVerified: false,
    contactVerified: true,
    contact: {
      phone: "+251 00 000 0404 (Demo Only)",
      inPersonHoursNote: "Referral-based coordination (Sample)",
    },
    verificationStatus: "verified_sample",
    lastVerifiedDate: "2026-11-20",
    languagesSupported: ["Amharic", "English"],
    isDemonstrationEntry: true,
  },
  {
    id: "sample-women-01",
    name: "Enat Community Resource & Solidarity Network (Sample)",
    nameAm: "እናት የማህበረሰብ ድጋፍ እና የሴቶች መረብ (ናሙና)",
    category: "womens-org",
    shortDescription:
      "Fictional demonstration listing representing community-based women's advocacy, rights literacy sessions, and practical referral navigation.",
    shortDescriptionAm:
      "የሴቶች መብት ግንዛቤ እና የማህበረሰብ ድጋፍ አገልግሎትን የሚያሳይ የናሙና መረጃ።",
    locationVerified: true,
    city: "Adama",
    region: "Oromia",
    addressNote: "Bole Kebele (Sample Demonstration District)",
    availableSupport: [
      "Rights literacy and community sessions",
      "Accompaniment to local services",
      "Economic independence referrals",
    ],
    availableSupportAm: [
      "የመብት ግንዛቤ እና የማህበረሰብ ውይይቶች",
      "ወደ አካባቢያዊ አገልግሎቶች አጃቢ ድጋፍ",
      "የኢኮኖሚ ራስን መቻል ድጋፍ መረጃ",
    ],
    openingHoursVerified: true,
    openingHours: "Mon–Fri, 09:00–16:30 EAT (Sample)",
    contactVerified: true,
    contact: {
      email: "demo-network@shecanreach.example",
    },
    verificationStatus: "verified_sample",
    lastVerifiedDate: "2026-11-12",
    languagesSupported: ["Afaan Oromoo", "Amharic", "English"],
    isDemonstrationEntry: true,
  },
  {
    id: "sample-pending-01",
    name: "Mekelle Regional Support Desk (Demo Placeholder)",
    nameAm: "መቐለ ክልላዊ የድጋፍ ማዕከል (በማረጋገጥ ላይ ያለ ናሙና)",
    category: "psychosocial",
    shortDescription:
      "Demonstration entry showing how SheCanReach withholds unverified contact details and opening hours until independent partner verification is completed.",
    shortDescriptionAm:
      "ያልተረጋገጡ አድራሻዎችን እና ስልክ ቁጥሮችን ከመታየታቸው በፊት እንዴት እንደሚያግድ የሚያሳይ የናሙና መረጃ።",
    locationVerified: false,
    availableSupport: [
      "Psychosocial referral directory (Verification pending)",
      "Regional partner onboarding",
    ],
    availableSupportAm: [
      "የስነ-ልቦና ድጋፍ ማገናኘት (ማረጋገጫ በመጠባበቅ ላይ)",
    ],
    openingHoursVerified: false,
    contactVerified: false,
    verificationStatus: "pending_verification",
    lastVerifiedDate: "2026-10-30",
    languagesSupported: ["Tigrinya", "Amharic", "English"],
    isDemonstrationEntry: true,
  },
];
