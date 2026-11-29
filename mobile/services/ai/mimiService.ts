import { getTranslations } from '@/locales';
import {
  detectPiiInInput,
  detectUrgentDangerInInput,
  generateLocalGroundedMimiResponse,
  retrieveLocalServices,
} from '@/services/ai/localRag';
import type { LanguageCode, MimiMessage } from '@/types';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL?.trim().replace(/\/$/, '') || '';

export function isServerAiProxyConfigured(): boolean {
  return Boolean(API_BASE_URL);
}

interface RemoteNavigatorResponse {
  answer: string;
  mode: 'live_gemini' | 'live_openai' | 'grounded_retrieval_only';
  providerConfigured: boolean;
  providerLabel: string;
  sources?: Array<{ title: string; sourceName: string; url?: string }>;
  containsUrgentCue?: boolean;
  piiDetected?: boolean;
  suggestedFollowUps?: Array<{ label: string; query: string }>;
}

/**
 * Queries Mimi via the secure server-side API proxy when EXPO_PUBLIC_API_BASE_URL
 * is configured and reachable; otherwise gracefully uses on-device grounded Ethiopian RAG.
 * Never holds LLM API keys in frontend code and never claims local fallback came from a live LLM.
 */
export async function askMimi(
  query: string,
  language: LanguageCode
): Promise<MimiMessage> {
  const trimmed = query.trim();
  const t = getTranslations(language);

  if (!trimmed) {
    return generateLocalGroundedMimiResponse('', language);
  }

  if (API_BASE_URL) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const response = await fetch(`${API_BASE_URL}/api/ai/navigate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (response.ok) {
        const data = (await response.json()) as RemoteNavigatorResponse;
        // Note: Existing backend currently supports 'en' and 'am' natively;
        // if server fell back to English while user chose 'om', prefer our localized Oromo RAG unless live LLM handled it.
        const isLiveLlm = data.mode === 'live_gemini' || data.mode === 'live_openai';
        if (isLiveLlm || language !== 'om') {
          return {
            id: `mimi-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            role: 'mimi',
            text: data.answer,
            timestamp: new Date().toISOString(),
            language,
            mode: isLiveLlm ? 'server_rag' : 'local_knowledge',
            providerLabel: isLiveLlm ? t.mimi.serverBadge : t.mimi.offlineBadge,
            sources: data.sources ?? [],
            matchedServices: retrieveLocalServices(trimmed, 3),
            containsUrgentCue: data.containsUrgentCue ?? detectUrgentDangerInInput(trimmed),
            piiDetected: data.piiDetected ?? detectPiiInInput(trimmed),
            suggestedFollowUps:
              data.suggestedFollowUps?.map((f) => f.query) ??
              t.mimi.suggestedQuestions.slice(0, 3),
          };
        }
      }
    } catch {
      // Network unreachable or server offline — fall back cleanly to local grounded RAG
    }
  }

  return generateLocalGroundedMimiResponse(trimmed, language);
}
