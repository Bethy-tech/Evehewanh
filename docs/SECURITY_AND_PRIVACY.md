# SheCanReach — Security, Privacy & Threat Model

## 1. Prototype Honest Scope
SheCanReach is a **hackathon demonstration prototype** and **not** a live emergency dispatch, encrypted case-management system, or zero-trace browsing tool.

- **No external transmission:** Navigator conversations and Reporting Demonstration inputs are never sent to external APIs, databases, or authorities.
- **No persistence for survivor-facing interactions:** Navigator chat and Reporting Demonstration data exist strictly in temporary React component memory and are discarded on cancel, clear, or page refresh.
- **No fabricated real services:** All listings in `src/data/sampleServices.ts` are explicitly labeled fictional SAMPLE entries.
- **No fake security indicators:** We intentionally avoid claiming end-to-end encryption or zero-trace browsing.

## 2. Threat Model (8 Core Risks)

| Threat Area | Risk Description | Prototype Mitigation | Honest Residual Limitation |
| --- | --- | --- | --- |
| **1. Shared devices** | Another person using the same phone or computer sees recent activity or open tabs. | Quick Exit button (`window.location.replace`) switches immediately to a neutral webpage; no account login or stored user profile. | Browser history, cache, and open device notifications are not erased by web apps. |
| **2. Unauthorized access** | Unauthorized user opens admin tools expecting survivor records. | Admin Console (`/admin`) holds zero survivor records, zero reporting submissions, and zero navigator transcripts. | Admin authentication is clearly labeled demonstration-only and not production-secure. |
| **3. Incorrect service information** | Outdated or unverified phone numbers/hours mislead someone seeking urgent help. | `contactVerified`, `openingHoursVerified`, and `locationVerified` flags suppress unverified fields in UI; all demo entries are clearly marked SAMPLE. | Production deployment would require a formal partner verification workflow. |
| **4. AI misinformation** | AI fabricates legal rules, emergency numbers, or gives unsafe advice. | `LocalSafeNavigatorProvider` uses curated structured responses only, refuses to invent providers, disclaims medical/legal credentials, and routes urgent cues safely. | Future external LLMs would require strict retrieval-grounding and human safety audits. |
| **5. Browser history** | Browsing logs expose visits to a support platform. | Mandatory safety notice displayed prominently on `/privacy` and in Quick Exit hints. | Web applications cannot delete OS-level, router-level, or browser history. |
| **6. Accidental information disclosure** | Visitor types real phone numbers, emails, or names into demo fields. | Zod schema (`demoReportSchema`) and `detectPotentialPii()` warn or block phone/email/name patterns in `/report` and `/navigator`. | Pattern matching is heuristic and cannot catch every form of free-text disclosure. |
| **7. Misleading privacy claims** | Overpromising anonymity creates false confidence and physical risk. | Explicit refusal to claim zero-trace browsing or E2EE; clear disclosures across `/privacy`, `/navigator`, and `/report`. | Visitors must still evaluate physical and device safety in their environment. |
| **8. Retaliation risks** | Confrontational advice or automatic authority alerts escalate danger. | AI Navigator explicitly advises against confronting suspected abusers; platform never automatically contacts police or third parties. | Human-mediated safety planning remains essential in real deployments. |
