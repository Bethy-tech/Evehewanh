import { z } from "zod";
import { detectPotentialPii } from "@/features/ai/provider";

export const INCIDENT_CATEGORIES = [
  "physical_violence",
  "emotional_abuse",
  "sexual_violence",
  "economic_abuse",
  "other",
] as const;

export const INCIDENT_TIMEFRAMES = [
  "today",
  "this_week",
  "this_month",
  "earlier",
  "unsure",
] as const;

export const SAFETY_STATUSES = ["safe", "need_help", "unsure"] as const;

export const SUPPORT_NEEDS = [
  "emotional",
  "medical",
  "legal",
  "protection",
  "options",
  "unsure",
] as const;

export const GUIDED_SUPPORT_NEEDS = [
  "emotional",
  "medical",
  "legal",
  "protection",
  "options",
] as const;

export type IncidentCategory = (typeof INCIDENT_CATEGORIES)[number];
export type IncidentTimeframe = (typeof INCIDENT_TIMEFRAMES)[number];
export type SafetyStatus = (typeof SAFETY_STATUSES)[number];
export type SupportNeed = (typeof SUPPORT_NEEDS)[number];
export type GuidedSupportNeed = (typeof GUIDED_SUPPORT_NEEDS)[number];

export const ETHIOPIAN_REPORT_REGIONS = [
  "Addis Ababa",
  "Afar",
  "Amhara",
  "Benishangul-Gumuz",
  "Central Ethiopia",
  "Dire Dawa",
  "Gambella",
  "Harari",
  "Oromia",
  "Sidama",
  "Somali",
  "South Ethiopia",
  "South West Ethiopia",
  "Tigray",
] as const;

const incidentCategoriesSchema = z.array(z.enum(INCIDENT_CATEGORIES)).min(1, {
  message: "Choose at least one option, or choose Other.",
});
const incidentTimeframeSchema = z
  .enum(["", ...INCIDENT_TIMEFRAMES])
  .refine((value) => value !== "", {
    message: "Choose a timeframe or select that you are not sure.",
  });
const safetyStatusSchema = z
  .enum(["", ...SAFETY_STATUSES])
  .refine((value) => value !== "", {
    message: "Choose an option to continue.",
  });
const supportNeedsSchema = z.array(z.enum(SUPPORT_NEEDS)).min(1, {
  message: "Choose at least one support option.",
});
const guidedNeedSchema = z.enum(GUIDED_SUPPORT_NEEDS).optional();
const noteSchema = z
  .string()
  .max(240, "Keep your optional note under 240 characters.")
  .refine((value) => !detectPotentialPii(value), {
    message:
      "Please remove phone numbers, email addresses, or personal names from this optional note.",
  });
const photoDescriptionSchema = z
  .string()
  .max(120, "Keep the photo description under 120 characters.")
  .refine((value) => !detectPotentialPii(value), {
    message:
      "Please remove phone numbers, email addresses, or personal names from the photo description.",
  });

const guidedSupportSchema = z
  .object({
    supportNeeds: supportNeedsSchema,
    guidedNeed: guidedNeedSchema,
  })
  .superRefine((values, context) => {
    if (values.supportNeeds.includes("unsure") && !values.guidedNeed) {
      context.addIssue({
        code: "custom",
        path: ["guidedNeed"],
        message: "Choose what would feel most helpful.",
      });
    }
  });

export const reportCategoryStepSchema = z.object({
  incidentCategories: incidentCategoriesSchema,
  note: noteSchema,
});
export const reportSafetyStepSchema = z.object({
  incidentTimeframe: incidentTimeframeSchema,
  safetyStatus: safetyStatusSchema,
});
export const reportSupportStepSchema = guidedSupportSchema.extend({
  photoDescription: photoDescriptionSchema,
});

export const reportFormSchema = z.object({
  incidentCategories: incidentCategoriesSchema,
  incidentTimeframe: incidentTimeframeSchema,
  safetyStatus: safetyStatusSchema,
  supportNeeds: supportNeedsSchema,
  guidedNeed: guidedNeedSchema,
  region: z.enum(["prefer_not", ...ETHIOPIAN_REPORT_REGIONS]).optional(),
  preferredLanguage: z.enum(["en", "am", "om", "ti"]),
  note: noteSchema,
  photoDescription: photoDescriptionSchema,
}).superRefine((values, context) => {
  if (values.supportNeeds.includes("unsure") && !values.guidedNeed) {
    context.addIssue({
      code: "custom",
      path: ["guidedNeed"],
      message: "Choose what would feel most helpful.",
    });
  }
});

export type ReportFormInput = z.input<typeof reportFormSchema>;
export type ReportFormValues = z.output<typeof reportFormSchema>;
