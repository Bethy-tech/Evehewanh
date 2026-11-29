import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { generateGroundedNavigatorResponse } from "@/server/ai/llmAdapter";
import { listServices } from "@/server/repositories/directoryRepository";
import type { LanguageCode } from "@/types/shecanreach";

const navigateSchema = z.object({
  message: z.string().trim().min(1).max(1000),
  language: z.enum(["en", "am", "om", "ti"]).default("en"),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = navigateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please provide a valid question under 1000 characters." },
      { status: 400 }
    );
  }

  const services = await listServices();
  const result = await generateGroundedNavigatorResponse({
    message: parsed.data.message,
    language: parsed.data.language as LanguageCode,
    services,
  });

  return NextResponse.json(result);
}
