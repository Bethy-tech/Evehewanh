import { KNOWLEDGE_CHUNKS } from "@/data/ethiopianKnowledgeBase";
import type { EthiopianService, KnowledgeChunk } from "@/types/shecanreach";

const PII_PATTERN =
  /(\+?\d[\d\s\-().]{6,}\d|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\bmy name is\b|\bi am called\b|ስሜ\s+\S+)/i;

const URGENT_PATTERN =
  /\b(danger|unsafe right now|hurt me|hurting me|emergency|bleeding|threat|kill|suicide|self-harm|hit me|assaulted tonight|አደጋ|አሁን አስቸኳይ|ጉዳት)\b/i;

export function detectPiiInQuery(text: string): boolean {
  return PII_PATTERN.test(text);
}

export function detectUrgentDangerInQuery(text: string): boolean {
  return URGENT_PATTERN.test(text);
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2);
}

export function retrieveRelevantKnowledge(
  query: string,
  limit = 3
): KnowledgeChunk[] {
  const lower = query.toLowerCase();
  const tokens = tokenize(query);

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
    let score = 0;
    for (const kw of chunk.keywords) {
      if (lower.includes(kw.toLowerCase())) {
        score += 5;
      }
    }
    const body = `${chunk.title} ${chunk.summary} ${chunk.content}`.toLowerCase();
    for (const token of tokens) {
      if (body.includes(token)) {
        score += 1.5;
      }
    }
    return { chunk, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((item) => item.chunk);
}

export function retrieveRelevantServices(
  query: string,
  services: EthiopianService[],
  limit = 4
): EthiopianService[] {
  const lower = query.toLowerCase();
  const tokens = tokenize(query);

  const categoryHints: Array<{ match: RegExp; categories: EthiopianService["category"][] }> = [
    { match: /\b(legal|lawyer|court|divorce|rights|ewla|7711)\b|ሕግ/i, categories: ["legal", "womens-rights"] },
    { match: /\b(medical|doctor|clinic|hospital|injury|health|72|pep|contraception|8044)\b|ጤና|ሕክምና/i, categories: ["medical", "one-stop-centre"] },
    { match: /\b(one stop|one-stop|osc|gandhi|adama|dilla)\b/i, categories: ["one-stop-centre"] },
    { match: /\b(talk|counsel|psychosocial|mental|stress|6388|8335|alegnta)\b|ስነ-ልቦና|ምክር/i, categories: ["psychosocial"] },
    { match: /\b(shelter|safe house|awsad|stay|leave|protection)\b|መጠለያ/i, categories: ["protection-shelter"] },
    { match: /\b(refugee|asylum|unhcr)\b/i, categories: ["gbv-support"] },
    { match: /\b(police|emergency|ambulance|991|907|939)\b/i, categories: ["government"] },
  ];

  const hintedCategories = new Set<EthiopianService["category"]>();
  for (const hint of categoryHints) {
    if (hint.match.test(lower)) {
      hint.categories.forEach((c) => hintedCategories.add(c));
    }
  }

  const scored = services.map((service) => {
    let score = 0;
    if (hintedCategories.has(service.category)) score += 6;
    if (lower.includes(service.city.toLowerCase())) score += 8;
    if (lower.includes(service.region.toLowerCase())) score += 7;

    const hay = [
      service.officialName,
      service.description,
      service.city,
      service.region,
      ...service.servicesOffered,
    ]
      .join(" ")
      .toLowerCase();

    for (const token of tokens) {
      if (hay.includes(token)) score += 1.5;
    }

    if (service.verificationStatus === "verified_direct") score += 1;
    return { service, score };
  });

  const matching = scored
    .filter((item) => item.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.service);

  return matching;
}
