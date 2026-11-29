import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "shecanreach_steward_session";

function getConfiguredToken(): string | null {
  const token = process.env.ADMIN_ACCESS_TOKEN?.trim();
  return token && token.length >= 12 ? token : null;
}

export function isAdminAuthConfigured(): boolean {
  return getConfiguredToken() !== null;
}

function signSessionToken(secret: string): string {
  return crypto.createHmac("sha256", secret).update("shecanreach-steward-v1").digest("hex");
}

export function verifyCandidateAccessToken(candidate: string): boolean {
  const secret = getConfiguredToken();
  if (!secret) return false;
  const a = Buffer.from(candidate.trim());
  const b = Buffer.from(secret);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createAdminCookieValue(): string | null {
  const secret = getConfiguredToken();
  if (!secret) return null;
  return signSessionToken(secret);
}

export async function isRequestAdminAuthorized(): Promise<boolean> {
  const secret = getConfiguredToken();
  if (!secret) return false;
  const store = await cookies();
  const cookieVal = store.get(ADMIN_COOKIE_NAME)?.value;
  if (!cookieVal) return false;
  const expected = signSessionToken(secret);
  const a = Buffer.from(cookieVal);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
