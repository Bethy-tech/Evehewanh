import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthConfigured, isRequestAdminAuthorized } from "@/server/auth/adminAuth";
import { listServices, upsertService } from "@/server/repositories/directoryRepository";
import type {
  EthiopianServiceCategory,
  EthiopianVerificationStatus,
} from "@/types/shecanreach";

const createServiceSchema = z.object({
  id: z.string().min(2).max(80).regex(/^[a-z0-9-]+$/).optional(),
  officialName: z.string().min(3, "Official organization name is required"),
  officialNameAm: z.string().optional(),
  category: z.enum([
    "legal",
    "medical",
    "psychosocial",
    "one-stop-centre",
    "protection-shelter",
    "womens-rights",
    "gbv-support",
    "government",
  ]),
  description: z.string().min(10, "Description must be at least 10 characters"),
  descriptionAm: z.string().optional(),
  servicesOffered: z.array(z.string().min(1)).min(1, "List at least one service"),
  region: z.string().min(2),
  city: z.string().min(2),
  physicalAddress: z.string().optional(),
  locationVerified: z.boolean(),
  mapQuery: z.string().optional(),
  phone: z.string().optional(),
  contactVerified: z.boolean(),
  website: z.string().url().optional().or(z.literal("")),
  officialChannel: z.string().optional(),
  languages: z.array(z.string().min(1)).min(1),
  eligibility: z.string().min(2),
  operatingHours: z.string().optional(),
  hoursVerified: z.boolean(),
  costPolicy: z.enum(["free", "mixed_or_sliding", "needs_confirmation"]),
  sourceName: z.string().min(2),
  sourceUrl: z.string().url("Provide a valid source URL"),
  lastVerifiedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  verificationStatus: z.enum([
    "verified_direct",
    "verified_partner_source",
    "needs_confirmation",
  ]),
  verificationNotes: z.string().optional(),
});

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q") ?? undefined;
  const category = (searchParams.get("category") ?? "all") as
    | EthiopianServiceCategory
    | "all";
  const region = searchParams.get("region") ?? "all";
  const city = searchParams.get("city") ?? "all";
  const verificationStatus = (searchParams.get("verificationStatus") ?? "all") as
    | EthiopianVerificationStatus
    | "all";

  const services = await listServices({
    q,
    category,
    region,
    city,
    verificationStatus,
  });

  return NextResponse.json({ services });
}

export async function POST(request: NextRequest) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "Server admin authentication is not configured. Set ADMIN_ACCESS_TOKEN in server environment variables.",
      },
      { status: 503 }
    );
  }

  const authorized = await isRequestAdminAuthorized();
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createServiceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const id =
    data.id ||
    `${data.officialName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40)}-${Date.now().toString(36)}`;

  const created = await upsertService({
    ...data,
    id,
    website: data.website ? data.website : undefined,
    phone: data.contactVerified ? data.phone : undefined,
    physicalAddress: data.locationVerified ? data.physicalAddress : undefined,
    operatingHours: data.hoursVerified ? data.operatingHours : undefined,
  });

  return NextResponse.json({ service: created }, { status: 201 });
}
