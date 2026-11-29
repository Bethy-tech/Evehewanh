import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthConfigured, isRequestAdminAuthorized } from "@/server/auth/adminAuth";
import {
  deleteServiceById,
  getServiceById,
  upsertService,
} from "@/server/repositories/directoryRepository";

const patchServiceSchema = z.object({
  officialName: z.string().min(3).optional(),
  description: z.string().min(10).optional(),
  region: z.string().min(2).optional(),
  city: z.string().min(2).optional(),
  physicalAddress: z.string().optional(),
  locationVerified: z.boolean().optional(),
  phone: z.string().optional(),
  contactVerified: z.boolean().optional(),
  operatingHours: z.string().optional(),
  hoursVerified: z.boolean().optional(),
  verificationStatus: z
    .enum(["verified_direct", "verified_partner_source", "needs_confirmation"])
    .optional(),
  lastVerifiedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  verificationNotes: z.string().optional(),
  sourceName: z.string().min(2).optional(),
  sourceUrl: z.string().url().optional(),
});

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const service = await getServiceById(id);
  if (!service) {
    return NextResponse.json({ error: "Service not found" }, { status: 404 });
  }
  return NextResponse.json({ service });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      { error: "ADMIN_ACCESS_TOKEN is not configured on the server." },
      { status: 503 }
    );
  }
  if (!(await isRequestAdminAuthorized())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await getServiceById(id);
  if (!existing) {
    return NextResponse.json({ error: "Service not found" }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = patchServiceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const updated = await upsertService({
    ...existing,
    ...parsed.data,
  });

  return NextResponse.json({ service: updated });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      { error: "ADMIN_ACCESS_TOKEN is not configured on the server." },
      { status: 503 }
    );
  }
  if (!(await isRequestAdminAuthorized())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const removed = await deleteServiceById(id);
  if (!removed) {
    return NextResponse.json({ error: "Service not found" }, { status: 404 });
  }

  return NextResponse.json({ deleted: true, id });
}
