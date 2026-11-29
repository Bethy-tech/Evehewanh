import { NextResponse } from "next/server";
import { KNOWLEDGE_CHUNKS } from "@/data/ethiopianKnowledgeBase";
import { isAdminAuthConfigured } from "@/server/auth/adminAuth";
import { isPostgresConfigured } from "@/server/db/pool";
import { listServices } from "@/server/repositories/directoryRepository";

export async function GET() {
  const services = await listServices();
  const hasGemini = Boolean(process.env.GEMINI_API_KEY?.trim());
  const hasOpenAi = Boolean(process.env.OPENAI_API_KEY?.trim());

  return NextResponse.json({
    ok: true,
    database: isPostgresConfigured() ? "postgresql" : "local_json_store",
    aiProvider: hasGemini
      ? "gemini"
      : hasOpenAi
        ? "openai"
        : "not_configured_retrieval_fallback",
    adminConfigured: isAdminAuthConfigured(),
    serviceCount: services.length,
    knowledgeChunkCount: KNOWLEDGE_CHUNKS.length,
  });
}
