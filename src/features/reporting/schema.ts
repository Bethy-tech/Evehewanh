import { z } from "zod";
import { detectPotentialPii } from "@/features/ai/provider";

export const DEMO_CATEGORIES = [
  {
    value: "physical_violence",
    label: "Physical violence (Demo Category)",
    labelAm: "አካላዊ ጥቃት (የማሳያ ምድብ)",
  },
  {
    value: "emotional_abuse",
    label: "Emotional or psychological abuse (Demo Category)",
    labelAm: "ስሜታዊ ወይም የስነ-ልቦና ጥቃት (የማሳያ ምድብ)",
  },
  {
    value: "harassment",
    label: "Harassment (Demo Category)",
    labelAm: "ትንኮሳ (የማሳያ ምድብ)",
  },
  {
    value: "online_abuse",
    label: "Online abuse (Demo Category)",
    labelAm: "የበይነመረብ ጥቃት (የማሳያ ምድብ)",
  },
  {
    value: "other",
    label: "Other (Demo Category)",
    labelAm: "ሌላ (የማሳያ ምድብ)",
  },
] as const;

export const DEMO_REGIONS = [
  "Addis Ababa (Sample Region)",
  "Oromia (Sample Region)",
  "Amhara (Sample Region)",
  "Sidama (Sample Region)",
  "Tigray (Sample Region)",
  "Prefer not to specify (Demo)",
] as const;

export const demoReportSchema = z.object({
  consentGiven: z.boolean().refine((val) => val === true, {
    message: "Explicit demonstration consent is required before continuing.",
  }),
  category: z.enum([
    "physical_violence",
    "emotional_abuse",
    "harassment",
    "online_abuse",
    "other",
  ]),
  preferredSupportType: z.enum([
    "legal",
    "healthcare",
    "psychosocial",
    "protection",
    "womens-org",
    "unsure",
  ]),
  generalRegion: z.string().min(1, "Please select a general sample region."),
  preferredLanguage: z.enum(["en", "am", "om", "ti"]),
  nonIdentifyingNote: z
    .string()
    .max(240, "Keep your demonstration note under 240 characters.")
    .refine((val) => !detectPotentialPii(val), {
      message:
        "For your safety, do not enter phone numbers, email addresses, or personal names in this demonstration.",
    }),
});

export type DemoReportFormValues = z.infer<typeof demoReportSchema>;
