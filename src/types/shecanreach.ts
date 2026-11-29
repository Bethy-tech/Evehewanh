export type LanguageCode = "en" | "am" | "om" | "ti";

export type LanguageStatus = "available" | "prototype_unvalidated" | "planned";

export interface LanguageMetadata {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  status: LanguageStatus;
  selectable: boolean;
  note: string;
}

export type ServiceCategory =
  | "legal"
  | "medical"
  | "psychosocial"
  | "one-stop-centre"
  | "protection-shelter"
  | "womens-rights"
  | "gbv-support"
  | "government";

export type VerificationStatus =
  | "verified_direct"
  | "verified_partner_source"
  | "needs_confirmation";

export type CostPolicy = "free" | "mixed_or_sliding" | "needs_confirmation";

export interface EthiopianService {
  id: string;
  officialName: string;
  officialNameAm?: string;
  category: ServiceCategory;
  description: string;
  descriptionAm?: string;
  servicesOffered: string[];
  servicesOfferedAm?: string[];
  region: string;
  city: string;
  physicalAddress?: string;
  locationVerified: boolean;
  mapQuery?: string;
  phone?: string;
  contactVerified: boolean;
  website?: string;
  officialChannel?: string;
  languages: string[];
  eligibility: string;
  operatingHours?: string;
  hoursVerified: boolean;
  costPolicy: CostPolicy;
  sourceName: string;
  sourceUrl: string;
  lastVerifiedDate: string;
  verificationStatus: VerificationStatus;
  verificationNotes?: string;
}

export interface ResearchStatistic {
  id: string;
  figure: string;
  label: string;
  population: string;
  geography: string;
  year: string;
  sourceName: string;
  sourceUrl: string;
  note?: string;
}

export interface PublishedCaseStudy {
  id: string;
  title: string;
  classification: "published_anonymized_account";
  publisher: string;
  summary: string;
  barrierIllustrated: string;
  quoteOrExcerpt?: string;
  sourceUrl: string;
}

export interface KnowledgeChunk {
  id: string;
  topic:
    | "gbv-concepts"
    | "ethiopian-law"
    | "reporting-pathways"
    | "what-to-say"
    | "supporting-someone"
    | "medical-care"
    | "legal-aid"
    | "psychosocial"
    | "one-stop-centres"
    | "safety-planning";
  title: string;
  summary: string;
  content: string;
  keywords: string[];
  sourceName: string;
  sourceUrl: string;
}

export interface NavigatorReference {
  title: string;
  sourceName: string;
  url: string;
}

export interface NavigatorApiResponse {
  answer: string;
  mode: "live_gemini" | "live_openai" | "grounded_retrieval_only";
  providerConfigured: boolean;
  providerLabel: string;
  sources: NavigatorReference[];
  matchedServices: EthiopianService[];
  suggestedFollowUps: Array<{ label: string; query: string }>;
  containsUrgentCue: boolean;
  piiDetected: boolean;
  needsMoreVerification: boolean;
}

export interface AccessibilitySettings {
  reducedMotion: boolean;
  highContrast: boolean;
  largeText: boolean;
}
