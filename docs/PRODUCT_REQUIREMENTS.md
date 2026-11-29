# SheCanReach — Product Requirements Document (PRD)

**Event:** BRUH-Enat Women's Tech Innovation Hackathon 2026  
**Tagline:** *A safer path to trusted support.*  
**Core Principle:** *A person should be able to reach support without being forced to explain, disclose, or report their experience.*

## 1. Product Purpose
SheCanReach is a privacy-conscious, AI-assisted support navigation prototype designed for women and girls in Ethiopia. It enables visitors to explore support categories, ask plain-language guidance questions locally, preview a consent-first reporting workflow with fictional data, and review honest privacy boundaries before taking any next step.

## 2. Target User Groups
1. **Women and girls seeking support (Primary):** May be seeking help for themselves, checking options without disclosing, navigating on budget Android devices or limited bandwidth, and preferring Amharic or other Ethiopian languages.
2. **Friends, family, and trusted supporters:** Need actionable guidance on listening without judgment, avoiding risky confrontations, and exploring services respectfully.
3. **Service providers and partner organizations:** Legal aid, healthcare, psychosocial support, protection/shelter, and women's organizations modeled through structured verification status and review dates.
4. **Authorized platform stewards (Demo Admin):** Maintain directory metadata and verification dates without accessing survivor records.

## 3. Functional Requirements
- **Storytelling Homepage (`/`):** 6-chapter scroll narrative (`00` Opening, `01` Human Problem, `02` Four Capabilities, `03` Explore → Understand → Choose → Connect, `04` Safer Way to Begin, `05` Ending) with zero gating and reduced-motion parity.
- **Support Directory (`/support`):** Searchable, filterable directory across 5 categories using fictional SAMPLE listings clearly labeled as demonstration data, withholding unverified contact details and opening hours.
- **AI Support Navigator (`/navigator`):** Constrained, local-only mock adapter with suggested questions, PII detection warnings, urgent distress boundary response, and strict refusal to fabricate providers or legal advice.
- **Confidential Reporting Demonstration (`/report`):** 5-step consent-first walkthrough operating strictly in temporary React memory using fictional data only, with Zod validation blocking PII patterns.
- **Privacy & Safety Center (`/privacy`):** Honest explanation of non-collection, local execution, Quick Exit limits, and mandatory browsing-trace notice.
- **Demo Admin Console (`/admin`):** Clearly labeled demonstration-only gate for managing SAMPLE listings and verification metadata with zero survivor case records.
