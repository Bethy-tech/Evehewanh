import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { webcrypto } from "node:crypto";
import { SAMPLE_SUPPORT_SERVICES, SUPPORTED_LANGUAGES } from "@/data/sampleServices";
import {
  defaultNavigatorProvider,
  detectPotentialPii,
  detectUrgentCue,
} from "@/features/ai/provider";
import { generateGroundedNavigatorResponse } from "@/server/ai/llmAdapter";
import { reportFormSchema } from "@/features/reporting/schema";
import { AppProvider } from "@/context/AppContext";
import { useApp } from "@/context/AppContext";
import { SupportDirectoryView } from "@/components/referrals/SupportDirectoryView";
import { ReportingDemoView } from "@/components/reporting/ReportingDemoView";
import { Navbar } from "@/components/navigation/Navbar";
import { LearningView } from "@/components/learning/LearningView";
import { NavigatorView } from "@/components/ai/NavigatorView";
import { WeatherDisguiseGate } from "@/components/safety/WeatherDisguiseGate";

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

  it("answers different learning questions with relevant, distinct content", async () => {
    const context = {
      language: "en" as const,
      services: SAMPLE_SUPPORT_SERVICES,
      history: [],
    };
    const gbv = await defaultNavigatorProvider.respond("What is GBV?", context);
    const consent = await defaultNavigatorProvider.respond(
      "What does consent mean?",
      context
    );

    expect(gbv.content).toMatch(/Gender-based violence/);
    expect(consent.content).toMatch(/freely made, clear agreement/);
    expect(consent.content).not.toBe(gbv.content);
    expect(gbv.references?.[0].href).toBe("/learn");
  });

  it("says when an unrelated question is outside its approved knowledge", async () => {
    const reply = await defaultNavigatorProvider.respond(
      "What is the capital of France?",
      {
        language: "en",
        services: SAMPLE_SUPPORT_SERVICES,
        history: [],
      }
    );

    expect(reply.content).toMatch(/can't verify an answer/i);
    expect(reply.content).not.toMatch(/I want to be honest about what I know/i);
  });

  it("does not add unsupported contact numbers in the API retrieval fallback", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    vi.stubEnv("OPENAI_API_KEY", "");

    try {
      const reply = await generateGroundedNavigatorResponse({
        message: "Saffron quasar zybex",
        language: "en",
        services: [],
      });

      expect(reply.needsMoreVerification).toBe(true);
      expect(reply.answer).toMatch(/will not guess/i);
      expect(reply.answer).not.toMatch(/\b\d{3,}\b/);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("does not return directory listings for unrelated city questions", async () => {
    const reply = await defaultNavigatorProvider.respond(
      "What is the weather in Addis Ababa?",
      {
        language: "en",
        services: SAMPLE_SUPPORT_SERVICES,
        history: [],
      }
    );

    expect(reply.content).not.toMatch(/fictional SAMPLE entries/i);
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

describe("Learning section", () => {
  it("opens a category and expands a topic in place", () => {
    render(<LearningView />);

    fireEvent.click(screen.getByRole("button", { name: "Understanding GBV" }));
    const topic = screen.getByRole("button", {
      name: "What is gender-based violence?",
    });

    expect(topic.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(topic);
    expect(topic.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText(/Gender-based violence \(GBV\) is harm/)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "All learning categories" }));
    expect(screen.getByRole("button", { name: "Types of GBV" })).toBeTruthy();
  });
});

describe("Global navigation", () => {
  it("keeps Home and Profile as the only navigation links", () => {
    render(
      <AppProvider>
        <Navbar />
      </AppProvider>
    );

    const navigation = screen.getByRole("navigation", {
      name: "Primary navigation",
    });
    const links = Array.from(navigation.querySelectorAll("a"));

    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/",
      "/profile",
    ]);
  });
});

describe("Talk to EVE conversation layout", () => {
  it("shrinks the microphone after the first message and retains the thread on voice failure", async () => {
    window.matchMedia = vi.fn().mockImplementation((media: string) => ({
      matches: false,
      media,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    HTMLElement.prototype.scrollIntoView = vi.fn();

    render(
      <AppProvider>
        <NavigatorView />
      </AppProvider>
    );

    const composer = screen.getByRole("textbox", { name: "Write a message..." });
    const welcomeMicrophone = screen.getByRole("button", {
      name: "Start voice input",
    });
    expect(welcomeMicrophone.className).toContain("h-32 w-32");

    fireEvent.change(composer, { target: { value: "What is GBV?" } });
    fireEvent.keyDown(composer, { key: "Enter", shiftKey: true });
    expect(screen.queryByRole("log")).toBeNull();

    fireEvent.keyDown(composer, { key: "Enter", shiftKey: false });

    const answer = await screen.findByText(/Gender-based violence \(GBV\) is harm/);
    expect(answer).toBeTruthy();

    const conversationMicrophone = screen.getByRole("button", {
      name: "Start voice input",
    });
    expect(conversationMicrophone.className).toContain("h-10 w-10");

    fireEvent.click(conversationMicrophone);
    expect(await screen.findByText(/Voice is unavailable/)).toBeTruthy();
    expect(screen.getByRole("log").textContent).toContain("What is GBV?");
  });

  it("shows a real recognition network error without adding a transcript", async () => {
    class NetworkFailingRecognition {
      lang = "";
      interimResults = false;
      continuous = false;
      onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null =
        null;
      onerror: ((event: { error: string }) => void) | null = null;
      onend: (() => void) | null = null;

      start() {
        window.setTimeout(() => this.onerror?.({ error: "network" }), 0);
      }

      stop() {}
    }

    const original = Object.getOwnPropertyDescriptor(window, "SpeechRecognition");
    Object.defineProperty(window, "SpeechRecognition", {
      configurable: true,
      value: NetworkFailingRecognition,
    });

    try {
      render(
        <AppProvider>
          <NavigatorView />
        </AppProvider>
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Start voice input" })
      );

      expect(
        await screen.findByText(/Speech recognition could not reach its service \(network\)/)
      ).toBeTruthy();
      expect(screen.queryByRole("log")).toBeNull();
    } finally {
      if (original) {
        Object.defineProperty(window, "SpeechRecognition", original);
      } else {
        Reflect.deleteProperty(window, "SpeechRecognition");
      }
    }
  });
});

async function seedTestPin() {
  const salt = Uint8Array.from({ length: 16 }, (_, index) => index);
  const saltHex = Array.from(salt, (byte) => byte.toString(16).padStart(2, "0")).join("");
  const key = await webcrypto.subtle.importKey(
    "raw",
    new TextEncoder().encode("1234"),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await webcrypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 120_000 },
    key,
    256
  );
  const hash = Array.from(new Uint8Array(bits), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
  localStorage.setItem("eve_pin_salt_v1", saltHex);
  localStorage.setItem("eve_pin_hash_v1", hash);
}

function firePointerTap(
  target: Element,
  pointerType: "mouse" | "touch",
  x = 120,
  y = 120
) {
  const eventOptions = {
    pointerId: 1,
    isPrimary: true,
    pointerType,
    button: 0,
    clientX: x,
    clientY: y,
  };
  for (const type of ["pointerdown", "pointerup"]) {
    const event = new Event(type, { bubbles: true, cancelable: true });
    Object.entries(eventOptions).forEach(([key, value]) => {
      Object.defineProperty(event, key, { value });
    });
    fireEvent(target, event);
  }
}

function HydrationStatus() {
  const { hydrated } = useApp();
  return <span>{hydrated ? "hydrated" : "loading"}</span>;
}

describe("Weather disguise double-pointer interaction", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
    sessionStorage.clear();
  });

  it("requires two taps, preserves PIN verification, and ignores controls when exiting", async () => {
    vi.stubGlobal("crypto", webcrypto);
    localStorage.clear();
    sessionStorage.clear();
    await seedTestPin();

    render(
      <AppProvider>
        <HydrationStatus />
        <WeatherDisguiseGate>
          <div>
            <button type="button">A regular control</button>
            <p>Private section</p>
          </div>
        </WeatherDisguiseGate>
      </AppProvider>
    );

    const weatherText = await screen.findByText(/Static demo forecast/);
    await screen.findByText("hydrated");

    firePointerTap(weatherText, "touch");
    expect(screen.queryByRole("heading", { name: /Enter Private PIN/ })).toBeNull();

    firePointerTap(weatherText, "touch", 122, 121);
    expect(await screen.findByRole("heading", { name: /Enter Private PIN/ })).toBeTruthy();

    const pinInput = screen.getByPlaceholderText("••••");
    fireEvent.change(pinInput, { target: { value: "0000" } });
    fireEvent.click(screen.getByRole("button", { name: /Unlock EVE/ }));
    expect(await screen.findByText("Incorrect PIN. Try again.")).toBeTruthy();
    expect(screen.queryByText("Private section")).toBeNull();

    fireEvent.change(screen.getByPlaceholderText("••••"), {
      target: { value: "1234" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Unlock EVE/ }));
    const privateSection = await screen.findByText("Private section");

    firePointerTap(privateSection, "mouse");
    expect(screen.getByText("Private section")).toBeTruthy();

    const control = screen.getByRole("button", { name: "A regular control" });
    firePointerTap(control, "mouse");
    firePointerTap(control, "mouse", 121, 120);
    expect(screen.getByText("Private section")).toBeTruthy();

    firePointerTap(privateSection, "mouse");
    firePointerTap(privateSection, "mouse", 122, 121);
    expect(await screen.findByText(/Static demo forecast/)).toBeTruthy();
  });
});

describe("Guided reporting", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const validAnswers = {
    incidentCategories: ["physical_violence"],
    incidentTimeframe: "today",
    safetyStatus: "safe",
    supportNeeds: ["emotional"],
    preferredLanguage: "en",
    note: "",
    photoDescription: "",
  };

  it("accepts complete answers without collecting identifying details or submission consent", () => {
    expect(reportFormSchema.safeParse(validAnswers).success).toBe(true);
  });

  it("requires choices but accepts the unsure and guided-support path", () => {
    expect(
      reportFormSchema.safeParse({
        ...validAnswers,
        incidentCategories: [],
        supportNeeds: ["unsure"],
        guidedNeed: "medical",
      }).success
    ).toBe(false);

    expect(
      reportFormSchema.safeParse({
        ...validAnswers,
        supportNeeds: ["unsure"],
        guidedNeed: "medical",
      }).success
    ).toBe(true);
  });

  it("requires a guided choice when the user asks for help deciding", () => {
    const result = reportFormSchema.safeParse({
      ...validAnswers,
      supportNeeds: ["unsure"],
    });
    expect(result.success).toBe(false);
  });

  it("blocks contact details in the optional note", () => {
    expect(
      reportFormSchema.safeParse({
        ...validAnswers,
        note: "Please reach me at 0911223344",
      }).success
    ).toBe(false);
  });

  it("preserves choices while navigating back and shows only verified directory records", async () => {
    const verifiedService = {
      id: "verified-clinic",
      officialName: "Verified clinic",
      category: "medical",
      description: "Medical support information from a listed source.",
      servicesOffered: ["General care"],
      region: "Addis Ababa",
      city: "Addis Ababa",
      locationVerified: false,
      contactVerified: false,
      languages: ["English"],
      eligibility: "Open to all",
      hoursVerified: false,
      costPolicy: "needs_confirmation",
      sourceName: "Listed source",
      sourceUrl: "https://example.org/source",
      lastVerifiedDate: "2026-01-01",
      verificationStatus: "verified_direct",
    };
    const unverifiedService = {
      ...verifiedService,
      id: "unverified-clinic",
      officialName: "Unverified clinic",
      verificationStatus: "needs_confirmation",
    };
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: false, status: 503 })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ services: [verifiedService, unverifiedService] }),
      });
    vi.stubGlobal("fetch", fetchMock);

    render(
      <AppProvider>
        <ReportingDemoView />
      </AppProvider>
    );
    await screen.findByRole("heading", { name: "You're not alone." });

    fireEvent.click(screen.getByRole("button", { name: /What happened to you/ }));
    fireEvent.click(screen.getByRole("button", { name: /Physical violence/ }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    fireEvent.click(screen.getByRole("button", { name: "Today" }));
    fireEvent.click(screen.getByRole("button", { name: "Yes, I'm safe." }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    fireEvent.click(screen.getByRole("button", { name: "Medical support" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getAllByRole("button", { name: /^Edit / })[0]);
    expect(
      screen.getByRole("button", { name: /Physical violence/ }).getAttribute("aria-pressed")
    ).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("button", { name: "See relevant support" }));

    expect(await screen.findByText("Support options could not be loaded right now.")).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/services",
      expect.objectContaining({ signal: expect.any(AbortSignal) })
    );
    expect(fetchMock.mock.calls[0]?.[1]?.body).toBeUndefined();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));

    expect(await screen.findByText("Verified clinic")).toBeTruthy();
    expect(screen.queryByText("Unverified clinic")).toBeNull();
    expect(screen.getByText("No verified contact is available.")).toBeTruthy();
  });

  it("shows a safety route immediately and supports guided choice without completing the form", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ services: [] }),
      })
    );
    render(
      <AppProvider>
        <ReportingDemoView />
      </AppProvider>
    );
    await screen.findByRole("heading", { name: "You're not alone." });

    fireEvent.click(screen.getByRole("button", { name: /What happened to you/ }));
    fireEvent.click(screen.getByRole("button", { name: /Other/ }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("button", { name: "Today" }));
    fireEvent.click(screen.getByRole("button", { name: "No, I need help." }));

    expect(screen.getByText(/EVE cannot send help/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "See support options now" }));
    expect(await screen.findByRole("heading", { name: "Support and next steps" })).toBeTruthy();
  });

  it("keeps multi-select choices on their step and auto-advances after a validated safety choice", async () => {
    render(
      <AppProvider>
        <ReportingDemoView />
      </AppProvider>
    );
    await screen.findByRole("heading", { name: "You're not alone." });

    fireEvent.click(screen.getByRole("button", { name: /What happened to you/ }));
    const category = screen.getByRole("button", { name: /Physical violence/ });
    fireEvent.click(category);
    expect(screen.getByRole("heading", { name: /What happened to you/ })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("button", { name: "Today" }));
    fireEvent.click(screen.getByRole("button", { name: "Yes, I'm safe." }));
    await screen.findByRole("heading", { name: /What kind of support/ });

    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("button", { name: "Today" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Yes, I'm safe." }).getAttribute("aria-pressed")).toBe("true");
  });

  it("shows the short guided support choices when the user is unsure", async () => {
    render(
      <AppProvider>
        <ReportingDemoView />
      </AppProvider>
    );
    await screen.findByRole("heading", { name: "You're not alone." });

    fireEvent.click(screen.getByRole("button", { name: /What happened to you/ }));
    fireEvent.click(screen.getByRole("button", { name: /Other/ }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("button", { name: "Today" }));
    fireEvent.click(screen.getByRole("button", { name: "Yes, I'm safe." }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("button", { name: /I'm not sure. Guide me/ }));

    expect(screen.getByText("What would feel most helpful right now?")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Understand my legal options" }));
    expect(
      await screen.findByText(/I'm not sure. Guide me. — Understand my legal options/)
    ).toBeTruthy();
  });
});

describe("Language Readiness Policy", () => {
  it("enables English, Amharic, and Afaan Oromoo while keeping Tigrinya planned", () => {
    const om = SUPPORTED_LANGUAGES.find((l) => l.code === "om");
    const ti = SUPPORTED_LANGUAGES.find((l) => l.code === "ti");
    expect(om?.selectable).toBe(true);
    expect(ti?.selectable).toBe(false);
  });
});
