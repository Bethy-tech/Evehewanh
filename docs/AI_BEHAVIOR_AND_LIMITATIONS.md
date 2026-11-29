# AI Support Navigator — Behavior, RAG Grounding & Limitations

## 1. Grounded Retrieval-Augmented Architecture
Every query sent to `POST /api/ai/navigate` passes through a three-stage server-side pipeline:
1. **Safety & PII Pre-check:** Detects potential personal identifiers (phone numbers, emails, explicit names) to warn the user gently without storing the message, and checks for immediate physical-danger cues so urgent Ethiopian hotlines (`991`, `907`, `939`, `6388`, `7711`, `8335`) appear immediately.
2. **Local Knowledge & Directory Retrieval (`src/server/ai/retriever.ts`):** Scores and retrieves relevant chunks from the verified Ethiopian Knowledge Base (`src/data/ethiopianKnowledgeBase.ts`) plus matching verified organizations from the live directory repository (filtered by region/city/topic).
3. **Provider Execution (`src/server/ai/llmAdapter.ts`):**
   - When `GEMINI_API_KEY` or `OPENAI_API_KEY` is configured on the server, the adapter calls the external model with a strict grounding prompt containing *only* the retrieved verified facts and directory records, instructing it never to invent numbers, laws, or providers.
   - When no external LLM API key is configured, the API returns `mode: "grounded_retrieval_only"` (`providerConfigured: false`) using the retrieved verified Ethiopian knowledge chunks and live directory cards directly—**never** pretending an unconfigured LLM generated the response.

## 2. Strict Non-Negotiable AI Safety Guardrails
- Never blame a survivor or question their account.
- Never pressure a user to report to the police or take any specific legal action.
- Never request unnecessary personal details or a traumatic narrative.
- Never diagnose medical or mental health conditions or offer formal legal advice.
- Never guarantee safety, confidentiality, or legal outcomes.
- Never encourage confrontation with an alleged perpetrator.
- Never retain user conversations on the server or log prompt text.

## 3. Language Limitations
- **English (`en`)**: Verified primary copy and retrieved knowledge.
- **Amharic (`am`)**: Functional interface and key guidance phrases included, explicitly marked as **prototype translations pending fluent-speaker validation**.
- **Afaan Oromoo (`om`) & Tigrinya (`ti`)**: Type and UI scaffolding prepared; disabled until native-speaker verification is completed.
