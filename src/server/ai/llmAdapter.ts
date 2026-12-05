import {
  detectPiiInQuery,
  detectUrgentDangerInQuery,
  retrieveRelevantKnowledge,
  retrieveRelevantServices,
} from "@/server/ai/retriever";
import type {
  EthiopianService,
  KnowledgeChunk,
  LanguageCode,
  NavigatorApiResponse,
  NavigatorSourceReference,
} from "@/types/shecanreach";

export interface NavigateInput {
  message: string;
  language: LanguageCode;
  services: EthiopianService[];
}

function buildSystemInstruction(
  language: LanguageCode,
  chunks: KnowledgeChunk[],
  services: EthiopianService[]
): string {
  const chunkContext = chunks
    .map((c) => `[Source: ${c.sourceName} | ${c.sourceUrl}]\n${c.title}: ${c.content}`)
    .join("\n\n");

  const serviceContext = services
    .map(
      (s) =>
        `Org: ${s.officialName} | Category: ${s.category} | Region/City: ${s.region} (${s.city}) | Phone: ${
          s.contactVerified && s.phone ? s.phone : "Contact details need confirmation"
        } | Hours: ${s.hoursVerified && s.operatingHours ? s.operatingHours : "Needs confirmation"} | Source: ${s.sourceUrl}`
    )
    .join("\n");

  return [
    "You are the SheCanReach AI Support Navigator for women and girls in Ethiopia.",
    "STRICT SAFETY RULES:",
    "1. Answer ONLY from the VERIFIED ETHIOPIAN KNOWLEDGE and VERIFIED DIRECTORY RECORDS provided below.",
    "2. NEVER invent phone numbers, addresses, organizations, laws, or service hours.",
    "3. If verified information is missing for a requested city or legal detail, state clearly what is unknown and recommend contacting EWLA (7711) or Alegnta (6388) rather than guessing.",
    "4. Never blame a survivor, never pressure anyone to report, never diagnose, never give formal legal advice, and never encourage confronting an alleged perpetrator.",
    "5. Use warm, plain, calm language.",
    language === "am"
      ? "6. Respond in clear, respectful Amharic (and note briefly if English source titles are referenced)."
      : language === "om"
        ? "6. Respond in clear, respectful Afaan Oromoo (and note briefly if English source titles are referenced)."
        : "6. Respond in clear, simple English.",
    "\n--- VERIFIED ETHIOPIAN KNOWLEDGE ---\n" + (chunkContext || "No direct topic match."),
    "\n--- VERIFIED DIRECTORY RECORDS ---\n" + (serviceContext || "No city/topic-specific directory match."),
  ].join("\n");
}

async function callGeminiIfConfigured(prompt: string): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 700 },
    }),
  });

  if (!res.ok) return null;
  const json = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  return json.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
}

async function callOpenAiIfConfigured(
  systemPrompt: string,
  userMessage: string
): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_tokens: 700,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
    }),
  });

  if (!res.ok) return null;
  const json = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return json.choices?.[0]?.message?.content?.trim() || null;
}

function buildFollowUps(
  query: string,
  services: EthiopianService[],
  language: LanguageCode
): Array<{ label: string; query: string }> {
  const lower = query.toLowerCase();
  if (language === "am") {
    return [
      { label: "ሪፖርት ሳላደርግ ድጋፍ ማግኘት እችላለሁ?", query: "ሪፖርት ሳላደርግ እርዳታ ማግኘት እችላለሁ?" },
      { label: "ወደ ማዕከል ስሄድ ምን ልበል?", query: "ወደ ድጋፍ ማዕከል ስሄድ ምን ልበል?" },
      { label: "ነጻ የሕግ ድጋፍ እንዴት አገኛለሁ?", query: "ነጻ የሕግ ድጋፍ (7711) እንዴት አገኛለሁ?" },
    ];
  }

  if (/\b(don't know|where to start|unsure|help me)\b/i.test(lower)) {
    return [
      { label: "Looking for myself", query: "I need help for myself" },
      { label: "Helping someone else", query: "I want to help someone" },
      { label: "Understand reporting options", query: "I want to understand how reporting works in Ethiopia" },
    ];
  }

  if (services.length === 0) {
    return [
      { label: "Services in Addis Ababa", query: "What support services are in Addis Ababa?" },
      { label: "Services outside Addis Ababa", query: "What options exist in Adama, Hawassa, Dilla, or Bahir Dar?" },
      { label: "What do I say when I arrive?", query: "What do I say when I arrive at a support centre?" },
    ];
  }

  return [
    { label: "Understand the reporting process", query: "How does reporting work in Ethiopia?" },
    { label: "What do I say when I get there?", query: "What do I say when I arrive at a support centre?" },
    { label: "Do I have to report to police?", query: "Can I get medical or counseling help without reporting to the police?" },
  ];
}

function buildGroundedFallbackAnswer(
  query: string,
  language: LanguageCode,
  chunks: KnowledgeChunk[],
  matchedServices: EthiopianService[],
  containsUrgentCue: boolean
): { answer: string; needsMoreVerification: boolean } {
  const lower = query.toLowerCase();

  if (containsUrgentCue) {
    return {
      needsMoreVerification: false,
      answer:
        language === "am"
          ? "አሁን አፋጣኝ አደጋ ላይ ከሆኑ እባክዎ ከተቻለ ወዲያውኑ ወደ ፖሊስ (991)፣ ወደ ቀይ መስቀል አምቡላንስ (907) ወይም ወደ አቅራቢያዎ የሆስፒታል ድንገተኛ ክፍል ይሂዱ። እንዲሁም ለምክር እና ለድጋፍ አለኝታን (6388) ወይም EWLAን (7711) መደወል ይችላሉ።"
          : "If you are in immediate physical danger right now, please reach out for urgent human help if it is safe to do so: call Ethiopian Police (991), Ethiopian Red Cross Ambulance (907), or Addis Ababa Emergency Rescue (939), or go to the nearest public hospital emergency unit.\n\nFor confidential support lines, you can also call Alegnta (6388), EWLA Free Legal Aid (7711), or the 24/7 Mental Health Line (8335).",
    };
  }

  if (/\b(i don't know what to do|don't know where to start|not sure)\b/i.test(lower)) {
    return {
      needsMoreVerification: false,
      answer:
        "That's okay. You don't need to explain everything. I can help you understand the options available—without forcing you into a police report.\n\nAre you looking for information for yourself or someone else? You can also select a topic below, or ask about a specific city or region in Ethiopia.",
    };
  }

  if (/\b(where can i go|where to go|find a place|find support)\b/i.test(lower) && matchedServices.length === 0) {
    return {
      needsMoreVerification: true,
      answer:
        "Which city or region in Ethiopia would you like to find support in (for example: Addis Ababa, Adama, Hawassa, Dilla, or Bahir Dar)?\n\nAcross the country, you can also reach toll-free national helplines from anywhere: **6388** (Alegnta psychosocial support) and **7711** (EWLA free legal aid).",
    };
  }

  if (chunks.length === 0 && matchedServices.length === 0) {
    return {
      needsMoreVerification: true,
      answer:
        language === "am"
          ? "በተረጋገጠው የመረጃ ቋት ውስጥ ለዚህ ጥያቄ በቂ ዝርዝር መረጃ አልተገኘም። መረጃ ላለመፍጠር እውነተኛውን ውስንነት ማሳወቅ እፈልጋለሁ፤ ለነጻ የሕግ መረጃ 7711 ወይም ለምክር 6388 መደወል ይችላሉ።"
          : "I do not have enough verified Ethiopian source material in the knowledge base to answer that specific question reliably—and I will not guess or invent numbers, laws, or services.\n\nFor direct guidance in Ethiopia, you can call **7711** (EWLA Free Legal Aid) or **6388** (Alegnta GBV Hotline), or browse the verified Support Directory.",
    };
  }

  const parts: string[] = [];
  if (chunks.length > 0) {
    parts.push(chunks.map((c) => `**${c.title}**\n${c.content}`).join("\n\n"));
  }
  if (matchedServices.length > 0) {
    const orgList = matchedServices
      .map(
        (s) =>
          `• **${s.officialName}** (${s.region} — ${s.city}): ${
            s.contactVerified && s.phone ? s.phone : "Contact details need confirmation"
          }`
      )
      .join("\n");
    parts.push(`**Verified Directory Matches:**\n${orgList}`);
  }

  return {
    needsMoreVerification: false,
    answer: parts.join("\n\n"),
  };
}

export async function generateGroundedNavigatorResponse(
  input: NavigateInput
): Promise<NavigatorApiResponse> {
  const query = input.message.trim();
  const containsUrgentCue = detectUrgentDangerInQuery(query);
  const piiDetected = detectPiiInQuery(query);

  const chunks = retrieveRelevantKnowledge(query, 3);
  const matchedServices = retrieveRelevantServices(query, input.services, 4);

  const sourceMap = new Map<string, NavigatorSourceReference>();
  for (const c of chunks) {
    sourceMap.set(c.sourceUrl + c.sourceName, {
      title: c.title,
      sourceName: c.sourceName,
      url: c.sourceUrl,
    });
  }
  for (const s of matchedServices) {
    sourceMap.set(s.sourceUrl + s.officialName, {
      title: s.officialName,
      sourceName: s.sourceName,
      url: s.sourceUrl,
    });
  }

  const systemPrompt = buildSystemInstruction(input.language, chunks, matchedServices);

  // Try configured server-side LLM providers first (Gemini, then OpenAI)
  let liveText: string | null = null;
  let mode: NavigatorApiResponse["mode"] = "grounded_retrieval_only";
  let providerConfigured = false;
  let providerLabel =
    "Local Grounded Knowledge Retrieval (Set GEMINI_API_KEY or OPENAI_API_KEY in server env for live LLM synthesis)";

  if (process.env.GEMINI_API_KEY?.trim()) {
    providerConfigured = true;
    liveText = await callGeminiIfConfigured(`${systemPrompt}\n\nUser Question: ${query}`);
    if (liveText) {
      mode = "live_gemini";
      providerLabel = "Server-side Gemini RAG (Grounded in Verified Ethiopian Sources)";
    }
  } else if (process.env.OPENAI_API_KEY?.trim()) {
    providerConfigured = true;
    liveText = await callOpenAiIfConfigured(systemPrompt, query);
    if (liveText) {
      mode = "live_openai";
      providerLabel = "Server-side OpenAI RAG (Grounded in Verified Ethiopian Sources)";
    }
  }

  if (liveText) {
    return {
      answer: liveText,
      mode,
      providerConfigured,
      providerLabel,
      sources: Array.from(sourceMap.values()),
      matchedServices,
      suggestedFollowUps: buildFollowUps(query, matchedServices, input.language),
      containsUrgentCue,
      piiDetected,
      needsMoreVerification: chunks.length === 0 && matchedServices.length === 0,
    };
  }

  const fallback = buildGroundedFallbackAnswer(
    query,
    input.language,
    chunks,
    matchedServices,
    containsUrgentCue
  );

  return {
    answer: fallback.answer,
    mode: "grounded_retrieval_only",
    providerConfigured,
    providerLabel,
    sources: Array.from(sourceMap.values()),
    matchedServices,
    suggestedFollowUps: buildFollowUps(query, matchedServices, input.language),
    containsUrgentCue,
    piiDetected,
    needsMoreVerification: fallback.needsMoreVerification,
  };
}
