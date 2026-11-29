export type LanguageCode = 'am' | 'en' | 'om';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  shortLabel: string;
  isDefault?: boolean;
}

export type ProfileMode = 'anonymous' | 'registered';

export interface UserProfile {
  userId: string; // e.g., "User #4821"
  numericId: string; // e.g., "4821"
  mode: ProfileMode;
  email?: string;
  hasPin: boolean;
  createdAt: string;
  lastActiveAt: string;
}

export type FontScaleMode = 'standard' | 'large';

export interface AppSettings {
  language: LanguageCode;
  fontScale: FontScaleMode;
  lowBandwidth: boolean;
  doubleTapExitEnabled: boolean;
  hasCompletedOnboarding: boolean;
}

export type IncidentCategory =
  | 'sexual_violence'
  | 'domestic_violence'
  | 'physical_violence'
  | 'emotional_abuse'
  | 'sexual_harassment'
  | 'child_forced_marriage'
  | 'online_harassment'
  | 'other';

export type IncidentWhen =
  | 'today'
  | 'recently'
  | 'earlier'
  | 'not_sure'
  | 'prefer_not_to_say';

export type SafetyStatus =
  | 'safe_now'
  | 'unsafe_now'
  | 'not_sure'
  | 'prefer_not_to_say';

export type SupportNeed =
  | 'medical'
  | 'legal'
  | 'psychosocial'
  | 'safe_accommodation'
  | 'reporting_guidance'
  | 'someone_to_talk_to'
  | 'not_sure_yet';

export type ReportStatus =
  | 'Submitted'
  | 'Received'
  | 'Under review'
  | 'Referred'
  | 'Resolved';

export interface ReportAttachment {
  id: string;
  name: string;
  uri: string;
  mimeType?: string;
  size?: number;
}

export interface ReportStatusEvent {
  status: ReportStatus;
  timestamp: string;
  source: 'local_prototype' | 'verified_backend';
  note: string;
}

export interface IncidentReport {
  id: string;
  referenceNumber: string;
  userId: string;
  category?: IncidentCategory;
  when?: IncidentWhen;
  region?: string;
  city?: string;
  locationDetails?: string;
  preferNotToSayLocation: boolean;
  safetyStatus?: SafetyStatus;
  supportNeeds: SupportNeed[];
  additionalNote?: string;
  attachments: ReportAttachment[];
  consentGiven: boolean;
  isPrototypeRecord: true;
  storageScope: 'local_device' | 'supabase_synced';
  status: ReportStatus;
  statusHistory: ReportStatusEvent[];
  createdAt: string;
  updatedAt: string;
}

export type ServiceCategory =
  | 'legal'
  | 'medical'
  | 'psychosocial'
  | 'one-stop-centre'
  | 'protection-shelter'
  | 'womens-rights'
  | 'gbv-support'
  | 'government';

export type VerificationStatus =
  | 'verified_direct'
  | 'verified_partner_source'
  | 'needs_confirmation';

export interface VerifiedService {
  id: string;
  officialName: Record<LanguageCode, string>;
  category: ServiceCategory;
  description: Record<LanguageCode, string>;
  servicesOffered: Record<LanguageCode, string[]>;
  region: string;
  city: string;
  physicalAddress?: string;
  locationVerified: boolean;
  phone?: string;
  contactVerified: boolean;
  website?: string;
  officialChannel?: string;
  languages: string[];
  eligibility: Record<LanguageCode, string>;
  operatingHours?: string;
  hoursVerified: boolean;
  costPolicy: 'free' | 'mixed_or_sliding' | 'needs_confirmation';
  sourceName: string;
  sourceUrl: string;
  lastVerifiedDate: string;
  verificationStatus: VerificationStatus;
  verificationNotes?: Record<LanguageCode, string>;
}

export interface KnowledgeEntry {
  id: string;
  topic:
    | 'rights'
    | 'reporting'
    | 'medical'
    | 'legal'
    | 'psychosocial'
    | 'one_stop_centre'
    | 'safety_planning'
    | 'gbv_understanding'
    | 'digital_safety'
    | 'anonymous_support';
  title: Record<LanguageCode, string>;
  content: Record<LanguageCode, string>;
  keywords: string[];
  sourceName: string;
  sourceUrl: string;
  lastVerifiedDate: string;
  recommendedRoutes?: Array<{ labelKey: string; route: string }>;
}

export interface MimiMessage {
  id: string;
  role: 'user' | 'mimi';
  text: string;
  timestamp: string;
  language: LanguageCode;
  mode?: 'server_rag' | 'local_knowledge';
  providerLabel?: string;
  sources?: Array<{ title: string; sourceName: string; url?: string }>;
  matchedServices?: VerifiedService[];
  actionLinks?: Array<{ label: string; route: string }>;
  containsUrgentCue?: boolean;
  piiDetected?: boolean;
  suggestedFollowUps?: string[];
}

export type LessonKind = 'category' | 'awareness';

export interface LocalizedLessonFields {
  title: string;
  subtitle: string;
  simpleExplanation: string;
  importantToKnow: string[];
  practicalGuidance: string[];
  ethiopianContext: string;
  furtherSupport: string[];
}

export interface Lesson {
  id: string;
  kind: LessonKind;
  order: number;
  iconName: string;
  accentTone: 'purple' | 'coral' | 'lavender' | 'sage';
  readTimeMinutes: number;
  lastVerifiedDate: string;
  verifiedSource: string;
  relatedServiceIds: string[];
  content: Record<LanguageCode, LocalizedLessonFields>;
}

export interface NotificationItem {
  id: string;
  title: Record<LanguageCode, string>;
  body: Record<LanguageCode, string>;
  timestamp: string;
  read: boolean;
  route?: string;
}
