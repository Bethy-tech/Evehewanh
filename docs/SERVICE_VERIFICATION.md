# Service Verification & Content Governance Policy

## 1. Core Rule: Never Guess Missing Fields
Every directory record in SheCanReach stores explicit boolean verification flags:
- `locationVerified`: Physical address / map coordinates are only displayed when `true`. Otherwise, the UI displays region/city only or *"Location details need confirmation."*
- `contactVerified`: `tel:` call links and email links are only rendered when `true`. Otherwise, the UI displays *"Contact details need confirmation."*
- `hoursVerified`: Operating hours are only displayed when `true`. Otherwise, the UI displays *"Operating hours need confirmation."*

## 2. Verification Lifecycle
1. **`verified_direct`**: Confirmed directly via the organization's official website, official hotline documentation, or direct steward outreach within the current review cycle.
2. **`verified_partner_source`**: Documented by an authoritative partner (UNFPA, UNHCR, StepSafe, Safeguarding Support Hub) — displayed with attribution and marked for direct confirmation where phone/hours differ across sources.
3. **`needs_confirmation`**: Organization existence and mandate are documented, but direct contact numbers, street addresses, or operating hours are not yet verified.

## 3. Safe Shelter Address Rule
For protection and safe house organizations (e.g., AWSAD), exact shelter street addresses are **intentionally omitted** even if known internally, to prevent retaliation risks against residents and staff. Only city/region presence and official intake/helpline channels are published.

## 4. Steward Review Workflow (`/admin`)
Authorized stewards authenticate against `ADMIN_ACCESS_TOKEN` (HTTP-only session cookie) to add regional organizations, update verification statuses, record `lastVerifiedDate`, and attach source URLs via `POST /api/services`, `PATCH /api/services/[id]`, and `DELETE /api/services/[id]`.
