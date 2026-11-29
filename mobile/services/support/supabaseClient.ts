import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { IncidentReport } from '@/types';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim() || '';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim() || '';

let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  }
  return cachedClient;
}

export interface AuthActionResult {
  ok: boolean;
  email?: string;
  remoteSynced: boolean;
  error?: string;
}

export async function signUpOptionalAccount(
  email: string,
  password: string
): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: true,
      email: email.trim().toLowerCase(),
      remoteSynced: false,
    };
  }
  const { data, error } = await client.auth.signUp({
    email: email.trim(),
    password,
  });
  if (error) {
    return { ok: false, remoteSynced: false, error: error.message };
  }
  return {
    ok: true,
    email: data.user?.email ?? email.trim(),
    remoteSynced: true,
  };
}

export async function signInOptionalAccount(
  email: string,
  password: string
): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: true,
      email: email.trim().toLowerCase(),
      remoteSynced: false,
    };
  }
  const { data, error } = await client.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) {
    return { ok: false, remoteSynced: false, error: error.message };
  }
  return {
    ok: true,
    email: data.user?.email ?? email.trim(),
    remoteSynced: true,
  };
}

export async function signOutOptionalAccount(): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;
  await client.auth.signOut().catch(() => {});
}

/**
 * Modular hook for syncing an anonymized or consented report to Supabase when configured.
 * In local-first MVP mode without credentials, returns false honestly without fabricating sync.
 */
export async function syncReportToSupabaseIfConfigured(
  report: IncidentReport
): Promise<{ synced: boolean }> {
  const client = getSupabaseClient();
  if (!client) {
    return { synced: false };
  }
  try {
    const { error } = await client.from('prototype_reports').upsert({
      id: report.id,
      reference_number: report.referenceNumber,
      user_id: report.userId,
      status: report.status,
      region: report.region ?? null,
      support_needs: report.supportNeeds,
      created_at: report.createdAt,
    });
    return { synced: !error };
  } catch {
    return { synced: false };
  }
}
