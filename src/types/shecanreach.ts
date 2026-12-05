export type LanguageCode = "en" | "am" | "om" | "ti" | "so" | "sid";

export interface VoiceNoteEvidence {
  id: string;
  label: string;
  createdAt: string;
  durationSeconds: number;
  audioDataUrl: string;
}

export interface LocalReportSummary {
  id: string;
  referenceId: string;
  category: string;
  supportType: string;
  region: string;
  createdAt: string;
}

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
  | "healthcare"
  | "psychosocial"
  | "protection"
  | "womens-org";

export type VerificationStatus =
  | "verified_sample"
  | "pending_verification"
  | "demo_placeholder";

export interface SupportService {
  id: string;
  name: string;
  nameAm?: string;
  category: ServiceCategory;
  shortDescription: string;
  shortDescriptionAm?: string;
  locationVerified: boolean;
  city?: string;
  region?: string;
  addressNote?: string;
  availableSupport: string[];
  availableSupportAm?: string[];
  openingHoursVerified: boolean;
  openingHours?: string;
  contactVerified: boolean;
  contact?: {
    phone?: string;
    email?: string;
    inPersonHoursNote?: string;
  };
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string;
  languagesSupported: string[];
  isDemonstrationEntry: boolean;
}

export type EthiopianServiceCategory =
  | "legal"
  | "medical"
  | "psychosocial"
  | "one-stop-centre"
  | "protection-shelter"
  | "womens-rights"
  | "gbv-support"
  | "government";

export type EthiopianVerificationStatus =
  | "verified_direct"
  | "verified_partner_source"
  | "needs_confirmation";

export type CostPolicy = "free" | "mixed_or_sliding" | "needs_confirmation";

export interface EthiopianService {
  id: string;
  officialName: string;
  officialNameAm?: string;
  category: EthiopianServiceCategory;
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
  verificationStatus: EthiopianVerificationStatus;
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
  id: string;
  label: string;
  href: string;
}

export interface NavigatorSourceReference {
  title: string;
  sourceName: string;
  url: string;
}

export interface NavigatorMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  piiDetected?: boolean;
  containsUrgentCue?: boolean;
  safetyNotice?: string;
  references?: NavigatorReference[];
}

export interface NavigatorContextInput {
  language: LanguageCode;
  services: SupportService[];
  history: NavigatorMessage[];
}

export interface AiNavigatorProvider {
  readonly id: string;
  readonly displayName: string;
  readonly isLocalOnly: boolean;
  respond(
    userMessage: string,
    context: NavigatorContextInput
  ): Promise<Omit<NavigatorMessage, "id" | "role" | "timestamp">>;
}

export interface NavigatorApiResponse {
  answer: string;
  mode: "live_gemini" | "live_openai" | "grounded_retrieval_only";
  providerConfigured: boolean;
  providerLabel: string;
  sources: NavigatorSourceReference[];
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
