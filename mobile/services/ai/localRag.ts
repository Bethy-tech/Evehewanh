import { ETHIOPIAN_KNOWLEDGE_BASE } from '@/data/knowledge/ethiopianKnowledge';
import { VERIFIED_ETHIOPIAN_SERVICES } from '@/data/support/verifiedServices';
import { getTranslations } from '@/locales';
import type { KnowledgeEntry, LanguageCode, MimiMessage, VerifiedService } from '@/types';

const PII_REGEX =
  /(\+?\d[\d\s\-().]{6,}\d|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\bmy name is\b|\bi am called\b|ስሜ\s+\S+|maqaan koo\s+\S+)/i;

const URGENT_REGEX =
  /\b(danger|unsafe right now|hurt me|hurting me|emergency|bleeding|threat|kill|suicide|self-harm|hit me|assaulted tonight)\b|አደጋ|አሁን አስቸኳይ|ጉዳት|ራሴን|ደም|balaa|hatattama|na rukute|of ajjees/i;

export function detectPiiInInput(text: string): boolean {
  return PII_REGEX.test(text);
}

export function detectUrgentDangerInInput(text: string): boolean {
  return URGENT_REGEX.test(text);
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);
}

export function retrieveLocalKnowledge(query: string, limit = 2): KnowledgeEntry[] {
  const lower = query.toLowerCase();
  const tokens = tokenize(query);

  const scored = ETHIOPIAN_KNOWLEDGE_BASE.map((entry) => {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw.toLowerCase())) {
        score += 5;
      }
    }
    const searchable = [
      entry.title.en,
      entry.title.am,
      entry.title.om,
      entry.content.en,
      entry.content.am,
      entry.content.om,
    ]
      .join(' ')
      .toLowerCase();

    for (const token of tokens) {
      if (searchable.includes(token)) {
        score += 1.5;
      }
    }
    return { entry, score };
  })
    .filter((item) => item.score >= 3)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((item) => item.entry);
}

export function retrieveLocalServices(query: string, limit = 3): VerifiedService[] {
  const lower = query.toLowerCase();
  const tokens = tokenize(query);

  const categoryMatchers: Array<{ pattern: RegExp; categories: VerifiedService['category'][] }> = [
    {
      pattern: /\b(legal|lawyer|court|rights|ewla|7711|law)\b|ሕግ|መብት|ጠበቃ|seera|mirga|abukaatoo/i,
      categories: ['legal'],
    },
    {
      pattern: /\b(medical|doctor|clinic|hospital|pep|72|8044|health)\b|ሕክምና|ሆስፒታል|ጤና|yaala|hospitaala|fayyaa/i,
      categories: ['medical', 'one-stop-centre'],
    },
    {
      pattern: /\b(one stop|one-stop|osc|gandhi|adama|dilla)\b|አንድ ማዕከል|giddugala/i,
      categories: ['one-stop-centre'],
    },
    {
      pattern: /\b(talk|counsel|psychosocial|mental|6388|8335|alegnta)\b|ምክር|ስነ-ልቦና|gorsa|xiinsammuu/i,
      categories: ['psychosocial'],
    },
    {
      pattern: /\b(shelter|safe house|awsad|accommodation|home)\b|መጠለያ|mana eegumsaa/i,
      categories: ['protection-shelter'],
    },
    {
      pattern: /\b(police|emergency|ambulance|991|907|939)\b|ፖሊስ|አደጋ|poolisii|ambulaansii/i,
      categories: ['government'],
    },
  ];

  const hinted = new Set<VerifiedService['category']>();
  for (const matcher of categoryMatchers) {
    if (matcher.pattern.test(lower)) {
      matcher.categories.forEach((c) => hinted.add(c));
    }
  }

  const scored = VERIFIED_ETHIOPIAN_SERVICES.map((service) => {
    let score = 0;
    if (hinted.has(service.category)) score += 6;
    if (lower.includes(service.city.toLowerCase())) score += 8;
    if (lower.includes(service.region.toLowerCase())) score += 7;

    const hay = [
      service.officialName.en,
      service.officialName.am,
      service.officialName.om,
      service.description.en,
      service.city,
      service.region,
    ]
      .join(' ')
      .toLowerCase();

    for (const token of tokens) {
      if (hay.includes(token)) score += 1.5;
    }
    return { service, score };
  })
    .filter((entry) => entry.score >= 4)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((entry) => entry.service);
}

export function generateLocalGroundedMimiResponse(
  query: string,
  language: LanguageCode
): MimiMessage {
  const t = getTranslations(language);
  const piiDetected = detectPiiInInput(query);
  const containsUrgentCue = detectUrgentDangerInInput(query);
  const matchedChunks = retrieveLocalKnowledge(query, 2);
  const matchedServices = retrieveLocalServices(query, 3);

  const actionLinks: Array<{ label: string; route: string }> = [];
  const addedRoutes = new Set<string>();

  for (const chunk of matchedChunks) {
    for (const rec of chunk.recommendedRoutes ?? []) {
      if (!addedRoutes.has(rec.route)) {
        addedRoutes.add(rec.route);
        const key = rec.labelKey as keyof typeof t.mimi.quickLinks;
        actionLinks.push({
          label: t.mimi.quickLinks[key] ?? t.mimi.quickLinks.openReport,
          route: rec.route,
        });
      }
    }
  }

  let answerText = '';

  if (containsUrgentCue) {
    if (language === 'am') {
      answerText =
        'አሁን አፋጣኝ የአካል አደጋ ላይ ከሆኑ እባክዎ ከተቻለ ወዲያውኑ ወደ ደህንነቱ የተጠበቀ ቦታ ይሂዱ። ለአፋጣኝ የሰው እርዳታ ወደ ፖሊስ (991)፣ ቀይ መስቀል አምቡላንስ (907) ወይም የአዲስ አበባ አደጋ መስመር (939) ይደውሉ።\n\nሚስጥራዊ ምክር እና ድጋፍ ከፈለጉ አለኝታ (6388)፣ EWLA የሕግ ድጋፍ (7711) ወይም 24/7 የአእምሮ ጤና መስመር (8335) ይገኛሉ።';
    } else if (language === 'om') {
      answerText =
        'Yeroo ammaa balaa qaamaa hatattamaa irra yoo jiraattan, yoo danda’ame dafaa gara iddoo nagaa deemaa. Gargaarsa ariifataaf Poolisii (991), Ambulaansii Fannoo Diimaa (907) ykn Finfinneetti 939 bilbilaa.\n\nGorsa iccitii fi deeggarsaaf Alegnta (6388), EWLA (7711) ykn sarara 24/7 (8335) bilbiluu dandeessu.';
    } else {
      answerText =
        'If you are in immediate physical danger right now, please move to a safe space if you can and call Ethiopian Police (991), Red Cross Ambulance (907), or Addis Emergency Rescue (939), or go to the nearest hospital emergency unit.\n\nFor confidential support lines, you can also call Alegnta (6388), EWLA Free Legal Aid (7711), or the 24/7 Mental Health Line (8335).';
    }
  } else if (matchedChunks.length === 0 && matchedServices.length === 0) {
    if (language === 'am') {
      answerText =
        'ስለዚህ ልዩ ጥያቄ በተረጋገጠው የኢትዮጵያ የመረጃ ቋት ውስጥ በቂ መረጃ የለኝም፤ ያልተረጋገጠ ሕግ፣ ስልክ ቁጥር ወይም ድርጅት ግን በግምት አልናገርም።\n\nበቀጥታ ትክክለኛ መረጃ ለማግኘት ወደ EWLA ነጻ የሕግ መስመር (7711) ወይም ወደ አለኝታ የድጋፍ መስመር (6388) መደወል፣ ወይም «ተማር እና ይረዱ» ውስጥ ያለውን የተረጋገጡ ድርጅቶች ዝርዝር መመልከት ይችላሉ።';
    } else if (language === 'om') {
      answerText =
        'Gaaffii addaa kanaaf odeeffannoon mirkanaa’e kuusaa beekumsaa keessa hin jiru—odeeffannoo hin mirkanoofne, seera ykn lakkoofsa bilbilaa tilmaamaan hin kennu.\n\nDeebii sirrii argachuuf kallattiin EWLA (7711) ykn Alegnta (6388) bilbilaa, ykn kutaa «Baradhu» keessatti tarree dhaabbilee mirkaneeffaman ilaalaa.';
    } else {
      answerText =
        'I do not have enough verified Ethiopian source information in my knowledge base to answer that specific question reliably—and I will never guess or invent laws, phone numbers, or service availability.\n\nFor accurate human guidance in Ethiopia, please call EWLA Free Legal Aid (7711) or Alegnta (6388), or browse the Verified Support Directory inside Learn & Understand.';
    }
    actionLinks.push({ label: t.mimi.quickLinks.openDirectory, route: '/(tabs)/learn?tab=directory' });
  } else {
    answerText = matchedChunks
      .map((chunk) => `${chunk.title[language]}\n\n${chunk.content[language]}`)
      .join('\n\n──────────\n\n');

    if (!answerText && matchedServices.length > 0) {
      answerText = matchedServices
        .map(
          (s) =>
            `• ${s.officialName[language]} (${s.city}): ${
              s.contactVerified && s.phone ? s.phone : t.learn.contactNeedsConfirmation
            }`
        )
        .join('\n');
    }
  }

  const sources = matchedChunks.map((c) => ({
    title: c.title[language],
    sourceName: c.sourceName,
    url: c.sourceUrl,
  }));

  return {
    id: `mimi-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    role: 'mimi',
    text: answerText,
    timestamp: new Date().toISOString(),
    language,
    mode: 'local_knowledge',
    providerLabel: t.mimi.offlineBadge,
    sources,
    matchedServices,
    actionLinks,
    containsUrgentCue,
    piiDetected,
    suggestedFollowUps: t.mimi.suggestedQuestions.slice(0, 3),
  };
}
