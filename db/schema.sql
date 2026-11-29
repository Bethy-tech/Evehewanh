-- SheCanReach PostgreSQL Schema
-- Stores ONLY public verified service records, audit history, and approved knowledge metadata.
-- Intentionally contains ZERO survivor case records, user accounts, or AI chat logs.

CREATE TABLE IF NOT EXISTS ethiopia_services (
  id TEXT PRIMARY KEY,
  official_name TEXT NOT NULL,
  official_name_am TEXT,
  category TEXT NOT NULL CHECK (
    category IN (
      'legal',
      'medical',
      'psychosocial',
      'one-stop-centre',
      'protection-shelter',
      'womens-rights',
      'gbv-support',
      'government'
    )
  ),
  description TEXT NOT NULL,
  description_am TEXT,
  services_offered JSONB NOT NULL DEFAULT '[]'::jsonb,
  services_offered_am JSONB DEFAULT '[]'::jsonb,
  region TEXT NOT NULL,
  city TEXT NOT NULL,
  physical_address TEXT,
  location_verified BOOLEAN NOT NULL DEFAULT FALSE,
  map_query TEXT,
  phone TEXT,
  contact_verified BOOLEAN NOT NULL DEFAULT FALSE,
  website TEXT,
  official_channel TEXT,
  languages JSONB NOT NULL DEFAULT '[]'::jsonb,
  eligibility TEXT NOT NULL,
  operating_hours TEXT,
  hours_verified BOOLEAN NOT NULL DEFAULT FALSE,
  cost_policy TEXT NOT NULL CHECK (cost_policy IN ('free', 'mixed_or_sliding', 'needs_confirmation')),
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  last_verified_date DATE NOT NULL,
  verification_status TEXT NOT NULL CHECK (
    verification_status IN ('verified_direct', 'verified_partner_source', 'needs_confirmation')
  ),
  verification_notes TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ethiopia_services_region ON ethiopia_services (region);
CREATE INDEX IF NOT EXISTS idx_ethiopia_services_category ON ethiopia_services (category);
CREATE INDEX IF NOT EXISTS idx_ethiopia_services_status ON ethiopia_services (verification_status);

CREATE TABLE IF NOT EXISTS service_verification_audit (
  audit_id BIGSERIAL PRIMARY KEY,
  service_id TEXT NOT NULL REFERENCES ethiopia_services(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  previous_status TEXT,
  new_status TEXT NOT NULL,
  reviewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
