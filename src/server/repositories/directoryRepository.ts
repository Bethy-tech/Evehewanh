import { promises as fs } from "node:fs";
import path from "node:path";
import { VERIFIED_ETHIOPIAN_SERVICES } from "@/data/verifiedEthiopianServices";
import { getPostgresPool } from "@/server/db/pool";
import type {
  EthiopianService,
  EthiopianServiceCategory,
  EthiopianVerificationStatus,
} from "@/types/shecanreach";

export interface DirectoryFilters {
  q?: string;
  category?: EthiopianServiceCategory | "all";
  region?: string;
  city?: string;
  verificationStatus?: EthiopianVerificationStatus | "all";
}

const LOCAL_DATA_PATH = path.join(process.cwd(), "data", "services.json");

async function readLocalServices(): Promise<EthiopianService[]> {
  try {
    const raw = await fs.readFile(LOCAL_DATA_PATH, "utf8");
    const parsed = JSON.parse(raw) as EthiopianService[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Initialize file from verified Ethiopian baseline on first read
  }
  await writeLocalServices(VERIFIED_ETHIOPIAN_SERVICES);
  return VERIFIED_ETHIOPIAN_SERVICES;
}

async function writeLocalServices(services: EthiopianService[]): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_DATA_PATH), { recursive: true });
  await fs.writeFile(LOCAL_DATA_PATH, JSON.stringify(services, null, 2), "utf8");
}

function mapPgRowToService(row: Record<string, unknown>): EthiopianService {
  return {
    id: String(row.id),
    officialName: String(row.official_name),
    officialNameAm: row.official_name_am ? String(row.official_name_am) : undefined,
    category: row.category as EthiopianServiceCategory,
    description: String(row.description),
    descriptionAm: row.description_am ? String(row.description_am) : undefined,
    servicesOffered: Array.isArray(row.services_offered)
      ? (row.services_offered as string[])
      : [],
    servicesOfferedAm: Array.isArray(row.services_offered_am)
      ? (row.services_offered_am as string[])
      : undefined,
    region: String(row.region),
    city: String(row.city),
    physicalAddress: row.physical_address ? String(row.physical_address) : undefined,
    locationVerified: Boolean(row.location_verified),
    mapQuery: row.map_query ? String(row.map_query) : undefined,
    phone: row.phone ? String(row.phone) : undefined,
    contactVerified: Boolean(row.contact_verified),
    website: row.website ? String(row.website) : undefined,
    officialChannel: row.official_channel ? String(row.official_channel) : undefined,
    languages: Array.isArray(row.languages) ? (row.languages as string[]) : [],
    eligibility: String(row.eligibility),
    operatingHours: row.operating_hours ? String(row.operating_hours) : undefined,
    hoursVerified: Boolean(row.hours_verified),
    costPolicy: row.cost_policy as EthiopianService["costPolicy"],
    sourceName: String(row.source_name),
    sourceUrl: String(row.source_url),
    lastVerifiedDate: String(row.last_verified_date).slice(0, 10),
    verificationStatus: row.verification_status as EthiopianVerificationStatus,
    verificationNotes: row.verification_notes
      ? String(row.verification_notes)
      : undefined,
  };
}

async function ensurePostgresSeeded(): Promise<void> {
  const pool = getPostgresPool();
  if (!pool) return;

  const countRes = await pool.query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM ethiopia_services"
  );
  if (Number(countRes.rows[0]?.count ?? "0") > 0) return;

  for (const s of VERIFIED_ETHIOPIAN_SERVICES) {
    await pool.query(
      `INSERT INTO ethiopia_services (
        id, official_name, official_name_am, category, description, description_am,
        services_offered, services_offered_am, region, city, physical_address,
        location_verified, map_query, phone, contact_verified, website,
        official_channel, languages, eligibility, operating_hours, hours_verified,
        cost_policy, source_name, source_url, last_verified_date,
        verification_status, verification_notes
      ) VALUES (
        $1, $2, $3, $4, $5, $6,
        $7::jsonb, $8::jsonb, $9, $10, $11,
        $12, $13, $14, $15, $16,
        $17, $18::jsonb, $19, $20, $21,
        $22, $23, $24, $25,
        $26, $27
      ) ON CONFLICT (id) DO NOTHING`,
      [
        s.id,
        s.officialName,
        s.officialNameAm ?? null,
        s.category,
        s.description,
        s.descriptionAm ?? null,
        JSON.stringify(s.servicesOffered),
        JSON.stringify(s.servicesOfferedAm ?? []),
        s.region,
        s.city,
        s.physicalAddress ?? null,
        s.locationVerified,
        s.mapQuery ?? null,
        s.phone ?? null,
        s.contactVerified,
        s.website ?? null,
        s.officialChannel ?? null,
        JSON.stringify(s.languages),
        s.eligibility,
        s.operatingHours ?? null,
        s.hoursVerified,
        s.costPolicy,
        s.sourceName,
        s.sourceUrl,
        s.lastVerifiedDate,
        s.verificationStatus,
        s.verificationNotes ?? null,
      ]
    );
  }
}

export async function listServices(
  filters: DirectoryFilters = {}
): Promise<EthiopianService[]> {
  const pool = getPostgresPool();
  let allServices: EthiopianService[];

  if (pool) {
    await ensurePostgresSeeded();
    const res = await pool.query("SELECT * FROM ethiopia_services ORDER BY official_name ASC");
    allServices = res.rows.map(mapPgRowToService);
  } else {
    allServices = await readLocalServices();
  }

  const q = filters.q?.trim().toLowerCase() ?? "";

  return allServices.filter((s) => {
    if (filters.category && filters.category !== "all" && s.category !== filters.category) {
      return false;
    }
    if (filters.region && filters.region !== "all" && s.region !== filters.region) {
      return false;
    }
    if (filters.city && filters.city !== "all" && !s.city.toLowerCase().includes(filters.city.toLowerCase())) {
      return false;
    }
    if (
      filters.verificationStatus &&
      filters.verificationStatus !== "all" &&
      s.verificationStatus !== filters.verificationStatus
    ) {
      return false;
    }
    if (!q) return true;

    const haystack = [
      s.officialName,
      s.officialNameAm ?? "",
      s.description,
      s.descriptionAm ?? "",
      s.region,
      s.city,
      s.category,
      ...s.servicesOffered,
      ...s.languages,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

export async function getServiceById(id: string): Promise<EthiopianService | null> {
  const services = await listServices();
  return services.find((s) => s.id === id) ?? null;
}

export async function upsertService(service: EthiopianService): Promise<EthiopianService> {
  const pool = getPostgresPool();
  if (pool) {
    await ensurePostgresSeeded();
    await pool.query(
      `INSERT INTO ethiopia_services (
        id, official_name, official_name_am, category, description, description_am,
        services_offered, services_offered_am, region, city, physical_address,
        location_verified, map_query, phone, contact_verified, website,
        official_channel, languages, eligibility, operating_hours, hours_verified,
        cost_policy, source_name, source_url, last_verified_date,
        verification_status, verification_notes, updated_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6,
        $7::jsonb, $8::jsonb, $9, $10, $11,
        $12, $13, $14, $15, $16,
        $17, $18::jsonb, $19, $20, $21,
        $22, $23, $24, $25,
        $26, $27, NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        official_name = EXCLUDED.official_name,
        official_name_am = EXCLUDED.official_name_am,
        category = EXCLUDED.category,
        description = EXCLUDED.description,
        services_offered = EXCLUDED.services_offered,
        region = EXCLUDED.region,
        city = EXCLUDED.city,
        physical_address = EXCLUDED.physical_address,
        location_verified = EXCLUDED.location_verified,
        map_query = EXCLUDED.map_query,
        phone = EXCLUDED.phone,
        contact_verified = EXCLUDED.contact_verified,
        website = EXCLUDED.website,
        official_channel = EXCLUDED.official_channel,
        languages = EXCLUDED.languages,
        eligibility = EXCLUDED.eligibility,
        operating_hours = EXCLUDED.operating_hours,
        hours_verified = EXCLUDED.hours_verified,
        cost_policy = EXCLUDED.cost_policy,
        source_name = EXCLUDED.source_name,
        source_url = EXCLUDED.source_url,
        last_verified_date = EXCLUDED.last_verified_date,
        verification_status = EXCLUDED.verification_status,
        verification_notes = EXCLUDED.verification_notes,
        updated_at = NOW()`,
      [
        service.id,
        service.officialName,
        service.officialNameAm ?? null,
        service.category,
        service.description,
        service.descriptionAm ?? null,
        JSON.stringify(service.servicesOffered),
        JSON.stringify(service.servicesOfferedAm ?? []),
        service.region,
        service.city,
        service.physicalAddress ?? null,
        service.locationVerified,
        service.mapQuery ?? null,
        service.phone ?? null,
        service.contactVerified,
        service.website ?? null,
        service.officialChannel ?? null,
        JSON.stringify(service.languages),
        service.eligibility,
        service.operatingHours ?? null,
        service.hoursVerified,
        service.costPolicy,
        service.sourceName,
        service.sourceUrl,
        service.lastVerifiedDate,
        service.verificationStatus,
        service.verificationNotes ?? null,
      ]
    );
    return service;
  }

  const current = await readLocalServices();
  const exists = current.some((item) => item.id === service.id);
  const next = exists
    ? current.map((item) => (item.id === service.id ? service : item))
    : [service, ...current];
  await writeLocalServices(next);
  return service;
}

export async function deleteServiceById(id: string): Promise<boolean> {
  const pool = getPostgresPool();
  if (pool) {
    const res = await pool.query("DELETE FROM ethiopia_services WHERE id = $1", [id]);
    return (res.rowCount ?? 0) > 0;
  }
  const current = await readLocalServices();
  const filtered = current.filter((item) => item.id !== id);
  if (filtered.length === current.length) return false;
  await writeLocalServices(filtered);
  return true;
}
