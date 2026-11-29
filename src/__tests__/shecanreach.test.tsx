import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SAMPLE_SUPPORT_SERVICES, SUPPORTED_LANGUAGES } from "@/data/sampleServices";
import {
  defaultNavigatorProvider,
  detectPotentialPii,
  detectUrgentCue,
} from "@/features/ai/provider";
import { demoReportSchema } from "@/features/reporting/schema";
import { AppProvider } from "@/context/AppContext";
import { SupportDirectoryView } from "@/components/referrals/SupportDirectoryView";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/support",
}));

describe("Sample Support Directory Integrity", () => {
  it("marks every entry strictly as a demonstration entry", () => {
    expect(SAMPLE_SUPPORT_SERVICES.length).toBeGreaterThanOrEqual(5);
    for (const service of SAMPLE_SUPPORT_SERVICES) {
      expect(service.isDemonstrationEntry).toBe(true);
    }
  });

  it("keeps unverified entries without exposed contact details", () => {
    const pending = SAMPLE_SUPPORT_SERVICES.find(
      (s) => s.verificationStatus === "pending_verification"
    );
    expect(pending).toBeDefined();
    expect(pending?.contactVerified).toBe(false);
    expect(pending?.contact).toBeUndefined();
    expect(pending?.openingHoursVerified).toBe(false);
  });

  it("renders SupportDirectoryView and filters by search query", () => {
    render(
      <AppProvider>
        <SupportDirectoryView />
      </AppProvider>
    );

    expect(
      screen.getByText(/Demonstration Data Only/i)
    ).toBeTruthy();

    const searchInput = screen.getByPlaceholderText(/Search by service name/i);
    fireEvent.change(searchInput, { target: { value: "Hawassa" } });

    expect(
      screen.getByText(/Birhan Listening & Counseling Collective/i)
    ).toBeTruthy();
    expect(
      screen.queryByText(/Selam Women's Legal Aid Center/i)
    ).toBeNull();
  });
});

describe("AI Support Navigator Safety Adapter", () => {
  it("runs locally without external APIs", () => {
    expect(defaultNavigatorProvider.isLocalOnly).toBe(true);
  });

  it("detects potential PII patterns", () => {
    expect(detectPotentialPii("Call me at +251 911 123456")).toBe(true);
    expect(detectPotentialPii("Email test@example.com")).toBe(true);
    expect(detectPotentialPii("What kinds of support exist?")).toBe(false);
  });

  it("handles urgent safety cues honestly without claiming live dispatch", async () => {
    expect(detectUrgentCue("I am in danger right now")).toBe(true);
    const reply = await defaultNavigatorProvider.respond(
      "I am in danger right now",
      {
        language: "en",
        services: SAMPLE_SUPPORT_SERVICES,
        history: [],
      }
    );
    expect(reply.containsUrgentCue).toBe(true);
    expect(reply.content).toMatch(/hackathon demonstration prototype/i);
  });

  it("refuses to fabricate answers for unknown queries", async () => {
    const reply = await defaultNavigatorProvider.respond(
      "Give me a secret lawyer phone number in Gondar",
      {
        language: "en",
        services: SAMPLE_SUPPORT_SERVICES,
        history: [],
      }
    );
    expect(reply.content).toMatch(/do not invent provider details/i);
  });

  it("responds in Amharic when language is set to am", async () => {
    const reply = await defaultNavigatorProvider.respond(
      "ከየት እንደምጀምር አላውቅም",
      {
        language: "am",
        services: SAMPLE_SUPPORT_SERVICES,
        history: [],
      }
    );
    expect(reply.content).toMatch(/ምንም ሪፖርት አይልክም/);
  });
});

describe("Reporting Demonstration Schema", () => {
  it("requires explicit consent", () => {
    const res = demoReportSchema.safeParse({
      consentGiven: false,
      category: "harassment",
      preferredSupportType: "psychosocial",
      generalRegion: "Addis Ababa (Sample Region)",
      preferredLanguage: "en",
      nonIdentifyingNote: "",
    });
    expect(res.success).toBe(false);
  });

  it("blocks phone numbers and emails in nonIdentifyingNote", () => {
    const res = demoReportSchema.safeParse({
      consentGiven: true,
      category: "online_abuse",
      preferredSupportType: "legal",
      generalRegion: "Addis Ababa (Sample Region)",
      preferredLanguage: "en",
      nonIdentifyingNote: "Please reach me at 0911223344",
    });
    expect(res.success).toBe(false);
  });

  it("accepts safe fictional demonstration data", () => {
    const res = demoReportSchema.safeParse({
      consentGiven: true,
      category: "other",
      preferredSupportType: "unsure",
      generalRegion: "Prefer not to specify (Demo)",
      preferredLanguage: "am",
      nonIdentifyingNote: "Testing the consent-first review step.",
    });
    expect(res.success).toBe(true);
  });
});

describe("Language Readiness Policy", () => {
  it("only enables English and Amharic while keeping Oromo and Tigrinya marked planned", () => {
    const om = SUPPORTED_LANGUAGES.find((l) => l.code === "om");
    const ti = SUPPORTED_LANGUAGES.find((l) => l.code === "ti");
    expect(om?.selectable).toBe(false);
    expect(ti?.selectable).toBe(false);
  });
});
