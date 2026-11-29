# Deployment & Maintenance Guide

## 1. Environment Variables
Configure `.env.local` (or hosting provider secrets) using `.env.example`:

- `DATABASE_URL` *(Optional in local dev; required for production PostgreSQL)*: PostgreSQL connection string. When set, the directory repository queries `ethiopia_services` in PostgreSQL (`db/schema.sql`). When unset, it falls back cleanly to a local server-side JSON store (`data/services.json`) seeded from verified records.
- `GEMINI_API_KEY` or `OPENAI_API_KEY` *(Required for live generative AI synthesis)*: Server-side API key for `POST /api/ai/navigate`. Never expose these in `NEXT_PUBLIC_*` variables.
- `ADMIN_ACCESS_TOKEN` *(Required to unlock `/admin` stewardship mutations)*: Server-side secret token for steward sign-in (`POST /api/admin/session`). If unset, `/admin` mutations remain locked (`503`).
- `NEXT_PUBLIC_SITE_URL`: Canonical base URL for metadata, `robots.txt`, and `sitemap.xml`.

## 2. PostgreSQL Initialization
```bash
psql "$DATABASE_URL" -f db/schema.sql
```
After schema creation, call `GET /api/services` or run the seed script (`src/server/db/seed.ts`) to populate the initial verified Ethiopian directory records idempotently.

## 3. Ongoing Maintenance Checklist
- **Quarterly Directory Audit:** Re-verify hotlines (`7711`, `6388`, `8044`, `8335`, `907`, `939`, `991`) and regional One-Stop Centre numbers via direct partner confirmation and update `lastVerifiedDate`.
- **Survey & Policy Updates:** Update EDHS 2016 figures immediately when a newer official national CSA/EPHI/MoH GBV survey is published.
- **Native Language Review:** Have fluent speakers and GBV practitioners validate Amharic, Afaan Oromoo, and Tigrinya translations before removing prototype warnings.
