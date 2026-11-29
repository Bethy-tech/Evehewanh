import {
  deleteSingleReport,
  listSavedReports,
  pushNotification,
  saveReportRecord,
} from '@/services/storage/localDb';
import { syncReportToSupabaseIfConfigured } from '@/services/support/supabaseClient';
import type {
  IncidentCategory,
  IncidentReport,
  IncidentWhen,
  ReportAttachment,
  SafetyStatus,
  SupportNeed,
} from '@/types';

export interface CreateReportInput {
  userId: string;
  numericId: string;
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
}

export function generateReportReferenceNumber(numericId: string, existingCount: number): string {
  const year = new Date().getFullYear();
  const cleanId = numericId.replace(/\D/g, '').slice(-4) || '0000';
  const seq = String(existingCount + 1).padStart(2, '0');
  const suffix = Math.random().toString(36).slice(2, 4).toUpperCase();
  return `SCR-${year}-${cleanId}-${seq}${suffix}`;
}

export async function submitPrototypeReport(input: CreateReportInput): Promise<IncidentReport> {
  if (!input.consentGiven) {
    throw new Error('Explicit user consent is required before saving a report.');
  }

  const existing = await listSavedReports();
  const now = new Date().toISOString();
  const referenceNumber = generateReportReferenceNumber(input.numericId, existing.length);

  const report: IncidentReport = {
    id: `rep-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    referenceNumber,
    userId: input.userId,
    category: input.category,
    when: input.when,
    region: input.preferNotToSayLocation ? undefined : input.region,
    city: input.preferNotToSayLocation ? undefined : input.city?.trim() || undefined,
    locationDetails: input.preferNotToSayLocation
      ? undefined
      : input.locationDetails?.trim() || undefined,
    preferNotToSayLocation: input.preferNotToSayLocation,
    safetyStatus: input.safetyStatus,
    supportNeeds:
      input.supportNeeds.length > 0 ? input.supportNeeds : ['not_sure_yet'],
    additionalNote: input.additionalNote?.trim() || undefined,
    attachments: input.attachments,
    consentGiven: true,
    isPrototypeRecord: true,
    storageScope: 'local_device',
    status: 'Submitted',
    statusHistory: [
      {
        status: 'Submitted',
        timestamp: now,
        source: 'local_prototype',
        note: 'Saved privately on this device as a local prototype record.',
      },
    ],
    createdAt: now,
    updatedAt: now,
  };

  const syncResult = await syncReportToSupabaseIfConfigured(report);
  if (syncResult.synced) {
    report.storageScope = 'supabase_synced';
  }

  await saveReportRecord(report);

  await pushNotification({
    id: `notif-${report.id}`,
    title: {
      am: `መዝገብ ${referenceNumber} ተቀምጧል`,
      en: `Prototype record ${referenceNumber} saved`,
      om: `Galmeen ${referenceNumber} olkaa’ameera`,
    },
    body: {
      am: 'መዝገብዎ በዚህ ስልክ ላይ ብቻ ተቀምጧል። በቀጥታ ከተረጋገጡ የድጋፍ መስመሮች (6388 / 7711) ጋር መገናኘት ይችላሉ።',
      en: 'Saved locally on your phone only. Tap to view selected support options or call verified lines (6388 / 7711).',
      om: 'Bilbila kana qofa irratti olkaa’ameera. Deeggarsa mirkanaa’e (6388 / 7711) ilaaluuf tuqaa.',
    },
    timestamp: now,
    read: false,
    route: '/(tabs)/profile',
  });

  return report;
}

export async function getMyReports(): Promise<IncidentReport[]> {
  return listSavedReports();
}

export async function removeLocalReport(reportId: string): Promise<void> {
  return deleteSingleReport(reportId);
}
