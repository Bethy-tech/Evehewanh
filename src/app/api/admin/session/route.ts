import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  createAdminCookieValue,
  isAdminAuthConfigured,
  isRequestAdminAuthorized,
  verifyCandidateAccessToken,
} from "@/server/auth/adminAuth";

const loginSchema = z.object({
  token: z.string().min(1),
});

export async function GET() {
  const configured = isAdminAuthConfigured();
  const authorized = configured ? await isRequestAdminAuthorized() : false;
  return NextResponse.json({ configured, authorized });
}

export async function POST(request: NextRequest) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "ADMIN_ACCESS_TOKEN is not set in server environment variables. Configure it in .env.local (at least 12 characters) to enable steward sign-in.",
      },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success || !verifyCandidateAccessToken(parsed.data.token)) {
    return NextResponse.json({ error: "Invalid steward access token." }, { status: 401 });
  }

  const cookieVal = createAdminCookieValue();
  if (!cookieVal) {
    return NextResponse.json({ error: "Token signing unavailable." }, { status: 500 });
  }

  const response = NextResponse.json({ authorized: true });
  response.cookies.set(ADMIN_COOKIE_NAME, cookieVal, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 4,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authorized: false });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
