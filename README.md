# Evehewanh
EVE is an Ethiopia-focused support platform helping women and girls understand GBV, learn their rights, discover verified support services, and access reporting pathways through multilingual, privacy-focused, and offline-accessible resources.
# EVE (ሄዋን)

### A safer way to find support, understand your options, and be heard.

<p align="center">
  <strong>A privacy-conscious, accessible, and multilingual support platform designed with the needs of women and girls in Ethiopia in mind.</strong>
</p>

<p align="center">
  <em>Awareness · Support · Accessibility · Privacy</em>
</p>

---

## Explore EVE

| [About](#-about-eve) | [Features](#-key-features) | [How It Works](#-how-eve-works) | [Roadmap](#-roadmap) | [Getting Started](#-getting-started) |
|:---:|:---:|:---:|:---:|:---:|

---

## 📖 Table of Contents

<details>
<summary><strong>Click to explore the README</strong></summary>

- [About EVE](#-about-eve)
- [The Problem](#-the-problem)
- [Our Vision and Mission](#-our-vision-and-mission)
- [How EVE Works](#-how-eve-works)
- [Key Features](#-key-features)
- [User Journey](#-user-journey)
- [Who EVE Is For](#-who-eve-is-for)
- [Design Principles](#-design-principles)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Feature Status](#-feature-status)
- [Roadmap](#-roadmap)
- [Privacy and Responsible AI](#-privacy-and-responsible-ai)
- [Getting Started](#-getting-started)
- [Contributing](#-contributing)
- [Disclaimer](#-disclaimer)

</details>

---

# 🌱 About EVE

**EVE (ሄዋን)** is a digital support platform designed to help women and girls in Ethiopia access information, understand their options, and navigate support related to gender-based violence (GBV).

For many people experiencing abuse, finding help is not always straightforward. They may not know what qualifies as abuse, where to seek support, what steps to take, or whether sharing their experience is safe.

EVE aims to make that process easier.

Through one simple platform, users can:

- Learn about different forms of gender-based violence.
- Explore their experiences through a guided reporting journey.
- Ask questions through an AI-assisted conversational interface.
- Access information in their preferred language.
- Discover relevant support services and resources.
- Understand their options without being pressured to disclose personal information.

> **Our belief:** Everyone deserves access to information, dignity, and support. No one should have to navigate complicated systems just to understand their options.

---

# ⚠️ The Problem

Gender-based violence is not only a safety issue. It is also an information-access and support-navigation issue.

People experiencing GBV can face several barriers when trying to find help.

<details>
<summary><strong>01. Limited awareness</strong></summary>

Not everyone recognizes the different forms of gender-based violence.

Physical violence may be easier to identify, while psychological, emotional, sexual, and economic abuse can be harder to recognize.

</details>

<details>
<summary><strong>02. Difficulty finding support</strong></summary>

Even when someone wants help, they may not know:

- Which organization to contact.
- What services are available.
- Where to find relevant assistance.
- What options they have.
- Whether they can seek help without making a formal report.

</details>

<details>
<summary><strong>03. Fear of disclosure</strong></summary>

People may hesitate to seek assistance because of concerns about privacy, stigma, judgment, or the consequences of sharing personal information.

</details>

<details>
<summary><strong>04. Complicated reporting processes</strong></summary>

Traditional reporting processes can feel intimidating, particularly when users are expected to provide extensive information or understand unfamiliar terminology.

</details>

<details>
<summary><strong>05. Language and accessibility barriers</strong></summary>

Information may be difficult to understand when it is not available in a person's preferred language or is presented in complicated formats.

</details>

<details>
<summary><strong>06. Lack of clear guidance</strong></summary>

People may need help understanding their situation and available options before deciding what to do next.

</details>

## 💡 Our Approach

EVE brings awareness, guided reporting, conversational assistance, and support discovery into one accessible experience.

---

# 🎯 Our Vision and Mission

### Vision

A future where every woman and girl can access understandable information, explore support options, and make informed decisions without unnecessary barriers.

### Mission

To use accessible technology, responsible AI, and user-centered design to improve awareness of gender-based violence and make support pathways easier to navigate in Ethiopia.

### Core Objectives

- Improve awareness of gender-based violence.
- Make support information easier to find and understand.
- Simplify reporting and documentation journeys.
- Provide multilingual access to essential information.
- Encourage informed and user-controlled decisions.
- Prioritize privacy, dignity, accessibility, and safety.
- Connect users with verified support services where available.

---

# 🔄 How EVE Works

EVE is organized around three primary experiences.

```mermaid
flowchart TD
    A["Open EVE"] --> B["Discreet Weather Interface"]
    B --> C["PIN Access"]
    C --> D["EVE Home"]
    D --> E["REPORT"]
    D --> F["TALK TO US"]
    D --> G["LEARN ABOUT GBV"]
    E --> H["Guided Reporting"]
    F --> I["AI-Assisted Conversation"]
    G --> J["Educational Resources"]
    H --> K["Review and Support Options"]
    I --> K
    J --> K
```

### The three main experiences

| Experience | Purpose |
|---|---|
| REPORT | Explore and document an experience through guided questions |
| TALK TO US | Ask questions and understand available options |
| LEARN ABOUT GBV | Access educational information and awareness resources |

---

# ✨ Key Features

The features below describe EVE's product vision. Their implementation status is identified separately in the [Feature Status](#-feature-status) section.

## 1. 🌤️ Discreet Access and Weather Disguise

**Purpose:** Provide a discreet way to access the platform.

EVE uses a weather-themed interface designed to resemble an ordinary weather application.

<details>
<summary><strong>Explore the feature details</strong></summary>

### Core capabilities

- Weather-style landing screen.
- Familiar weather application appearance.
- Double-tap interaction to access the PIN screen.
- PIN-protected access to EVE.
- Double-tap interaction inside EVE to return to the weather interface.
- No obvious exit button on the main interface.

### Planned improvements

- Better compatibility across browsers and mobile devices.
- Improved interaction reliability.
- Clear handling of failed PIN attempts.
- Optional quick-exit behavior after careful safety review.
- Additional usability and privacy testing.

**Note:** The weather interface is a visual disguise. Its weather information is illustrative and does not represent live weather data.

</details>

## 2. 🌍 Multilingual Experience

**Purpose:** Make information accessible to users who prefer different languages.

### Planned language support

- English.
- Amharic (አማርኛ).
- Afaan Oromoo.

<details>
<summary><strong>Explore multilingual capabilities</strong></summary>

- Visible language selector.
- Translated navigation and interface labels.
- Localized educational content.
- Localized reporting questions.
- Multilingual AI-assisted conversations.
- Language-aware support resources.
- Consistent experience when switching languages.

### Future enhancements

- Human-reviewed translations.
- Native-language terminology for sensitive topics.
- Testing with speakers of each language.
- Language-specific speech recognition.
- Language-specific text-to-speech.
- Accessibility improvements for users with limited literacy.

Language selection does not automatically guarantee that every voice or AI feature supports that language reliably.

</details>

## 3. 📝 Guided Reporting

**Purpose:** Make it easier to document an experience without overwhelming the user.

Instead of displaying one large form, EVE is designed around a guided, step-by-step reporting journey.

<details>
<summary><strong>Step 1 — Welcome</strong></summary>

A short introduction explains the reporting journey.

Users can begin exploring without being required to provide identifying information.

</details>

<details>
<summary><strong>Step 2 — What happened?</strong></summary>

Users can explore the type of experience they want to document.

Planned categories:

- Physical violence.
- Psychological or emotional abuse.
- Sexual violence.
- Economic abuse.
- Other forms of abuse or harmful experiences.

</details>

<details>
<summary><strong>Step 3 — When did it happen?</strong></summary>

Users can choose an approximate timeframe:

- Today.
- This week.
- This month.
- Earlier.
- Not sure.

An exact date remains optional.

</details>

<details>
<summary><strong>Step 4 — Are you safe right now?</strong></summary>

A safety check helps prioritize immediate needs.

Possible responses:

- Yes, I am safe right now.
- No, I need help.
- I am not sure.

If someone indicates immediate danger, the experience should prioritize relevant safety guidance instead of forcing them to complete the reporting process.

</details>

<details>
<summary><strong>Step 5 — What kind of support do you need?</strong></summary>

Users can explore the type of assistance they are looking for:

- Emotional support.
- Medical assistance.
- Legal information.
- Protection or safe accommodation.
- Understanding available options.
- Not sure — guide me.

</details>

<details>
<summary><strong>Step 6 — Review and next steps</strong></summary>

Users can review their answers and edit information before deciding what to do next.

Before any information is shared, EVE should explain:

- What information is collected.
- Why it is collected.
- Who may receive it.
- What happens after submission.
- Whether the action can be reversed.

</details>

### Planned reporting enhancements

- Save progress with clear privacy controls.
- Edit responses before submission.
- Optional evidence attachments with secure handling.
- Optional contact information.
- Anonymous exploration of support options.
- Explicit consent before sharing or submitting information.
- Report status tracking, if an authorized receiving organization and backend are established.

**Important:** Completing the guided journey must never automatically submit a report or transmit personal information.

## 4. 🎙️ Talk to Us — AI-Assisted Support

**Purpose:** Help users ask questions and understand their options through a simple conversational experience.

The Talk to Us experience is designed to feel natural and approachable.

<details>
<summary><strong>Explore conversational capabilities</strong></summary>

### Core capabilities

- Conversational interface.
- Text-based messaging.
- Voice input.
- Spoken responses where supported.
- Conversation history during an active session.
- Suggested questions to help users get started.
- Clear listening, processing, speaking, and error states.

### Planned AI capabilities

- Context-aware conversations.
- Multilingual responses.
- Plain-language explanations.
- Guidance through reporting and support options.
- Educational explanations of different forms of GBV.
- Context-sensitive support recommendations.
- Ability to explain unfamiliar terms.
- Clear communication when information is uncertain.

### Future enhancements

- More reliable multilingual speech recognition.
- Improved speech synthesis.
- Accessibility-focused voice controls.
- Human-reviewed knowledge base.
- Carefully evaluated referral recommendations.

### Responsible AI principles

The assistant should:

- Never blame or judge users.
- Never pressure users to disclose information.
- Never pretend to be a human counselor.
- Never claim to provide emergency response.
- Avoid inventing organizations, phone numbers, or services.
- Clearly distinguish general information from verified referrals.
- Encourage qualified human support when appropriate.

</details>

## 5. 📚 Learn About Gender-Based Violence

**Purpose:** Help users recognize, understand, and learn about GBV.

EVE's learning section is designed to make important information understandable without requiring users to read complicated material.

<details>
<summary><strong>Explore educational categories</strong></summary>

### Planned learning categories

| Category | What users learn |
|---|---|
| Physical violence | Understanding physical harm and intimidation |
| Psychological abuse | Understanding emotional and psychological harm |
| Sexual violence | Understanding sexual violence and consent |
| Economic abuse | Understanding financial control and restriction |
| Digital abuse | Understanding technology-facilitated abuse |
| Other forms of GBV | Recognizing additional harmful behaviors |

### Planned learning tools

- Short educational articles.
- Simple real-world examples.
- Frequently asked questions.
- Myth-versus-fact explanations.
- Interactive knowledge checks.
- Practical guidance.
- Localized learning material.
- Searchable educational resources.

### Future enhancements

- Audio learning content.
- Short educational videos.
- Downloadable resources.
- Interactive learning pathways.
- Community awareness materials.

</details>

## 6. 📍 Support and Resource Directory

**Purpose:** Help users discover relevant support services and understand how to access them.

Finding the right support should not require searching through dozens of unrelated websites.

<details>
<summary><strong>Explore directory capabilities</strong></summary>

### Planned service categories

- Medical and healthcare services.
- Legal assistance.
- Psychological and emotional support.
- Protection services.
- Safe accommodation.
- Women's support organizations.
- Relevant government and public services.

### Planned resource information

Each verified listing should include:

- Organization or service name.
- Description of available services.
- Physical location.
- Verified contact information.
- Operating hours, when available.
- Eligibility requirements, when known.
- Official website or contact page.
- Accessibility information, where available.

### Future enhancements

- Location-based service discovery.
- Interactive map.
- Filters by service category.
- Directions to verified locations.
- Service availability information.
- User-friendly referral pathways.
- Directory update and verification workflow.

**Trust principle:** EVE must not invent service providers, contact details, or availability. Unverified listings must never be presented as confirmed services.

</details>

## 7. 👤 Personal Profile and Preferences

**Purpose:** Give users control over their platform preferences.

<details>
<summary><strong>Explore profile capabilities</strong></summary>

### Planned capabilities

- Language preferences.
- Accessibility preferences.
- Optional account details.
- Privacy settings.
- PIN management.
- Clear session controls.
- Data-management options.

### Future enhancements

- Optional account synchronization.
- Secure backup, if appropriate.
- User-controlled data export.
- Account deletion.
- Additional accessibility settings.

EVE should not require unnecessary personal information just to access educational resources or explore support options.

</details>

## 8. 🔐 Privacy and Safety Features

**Purpose:** Treat user privacy as a core product requirement, not an optional extra.

<details>
<summary><strong>Explore privacy and security capabilities</strong></summary>

### Planned capabilities

- PIN-protected access.
- Minimal collection of personal information.
- Explicit consent before sharing data.
- Secure handling of sensitive information.
- Clear privacy explanations.
- User-controlled reporting.
- Secure session management.
- Protection against unauthorized access.
- Clear data retention policies.
- Safe handling of uploaded evidence.

### Future enhancements

- Encrypted storage and transmission.
- Carefully designed authentication.
- Role-based access controls for authorized personnel.
- Auditable access to sensitive records.
- Secure report-management workflows.
- Independent security testing.
- Privacy impact assessment.

Security features must be properly implemented and tested before being described as production-ready.

</details>

---

# 🧭 User Journey

The following diagram illustrates the intended experience.

```mermaid
flowchart TD
    A["Weather Disguise"] --> B["PIN Access"]
    B --> C["EVE Home"]

    C --> D["Report"]
    C --> E["Talk to Us"]
    C --> F["Learn About GBV"]

    D --> G["Guided Questions"]
    G --> H["Review Information"]
    H --> I["Explore Next Steps"]

    E --> J["Ask a Question"]
    J --> K["Receive Information"]
    K --> I

    F --> L["Choose a Topic"]
    L --> M["Learn and Explore"]
    M --> I

    I --> N["Explore Support Resources"]
```

### User experience principles

- No unnecessary steps.
- Simple language.
- One main question at a time.
- Clear navigation.
- Visible progress.
- Easy-to-understand controls.
- No forced disclosure.
- No automatic report submission.

---

# 👥 Who EVE Is For

| Audience | How EVE can help |
|---|---|
| Women and girls | Explore information and support options |
| Survivors of GBV | Understand available pathways to assistance |
| People unsure about their experiences | Learn about different forms of abuse |
| Friends and family | Understand how to find appropriate support information |
| Community organizations | Share accessible awareness resources |
| Support professionals | Potentially use verified referral information |

EVE is designed for people with different levels of digital literacy and different accessibility needs.

---

# 🎨 Design Principles

EVE follows a user-centered design approach.

| Principle | Design decision |
|---|---|
| Simplicity | Clear screens and short instructions |
| Privacy | Minimize unnecessary data collection |
| Accessibility | Readable typography and clear controls |
| Trust | Honest information and transparent limitations |
| Dignity | Non-judgmental language |
| Safety | User-controlled interactions |
| Inclusivity | Multilingual and accessible experiences |
| Consistency | Predictable navigation and visual patterns |

### Visual identity

- Clean, minimal interface.
- White and light-green surfaces.
- Forest-green accents.
- Rounded cards and buttons.
- Clear typography.
- Subtle visual hierarchy.
- Mobile-first responsive layouts.

**Design philosophy:** Simple is powerful. The interface should help users focus on what matters rather than overwhelm them with unnecessary elements.

---

# 🛠️ Technology Stack

The project uses a modern web development approach.

| Technology | Purpose |
|---|---|
| Next.js | React-based application framework |
| React | Component-based user interface |
| TypeScript | Type safety and maintainability |
| Tailwind CSS | Styling and responsive layouts |
| Web APIs | Browser-level functionality where appropriate |
| Git and GitHub | Version control and collaboration |
| Vercel | Deployment platform, when configured |

Additional services, databases, authentication providers, AI models, and secure storage systems may be introduced as the platform develops.

---

# 📂 Project Structure

The following is an illustrative structure. Update it to match the actual repository as development progresses.

```text
eve/
│
├── public/
│   ├── images/
│   ├── icons/
│   └── assets/
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   │
│   │   ├── report/
│   │   ├── support/
│   │   ├── learn/
│   │   └── profile/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── navigation/
│   │   ├── weather/
│   │   ├── report/
│   │   ├── ai/
│   │   └── learning/
│   │
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── types/
│   └── data/
│
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

# 📊 Feature Status

EVE is actively evolving. The following table distinguishes current implementation from planned product capabilities.

**Status legend**

- 🟢 Implemented — currently present in the application.
- 🟡 In Progress — actively being developed or tested.
- 🔵 Planned — part of the intended product.
- ⚪ Future — a longer-term enhancement.

| Feature | Status |
|---|---|
| Weather disguise interface | 🟢 Implemented |
| Double-tap access interaction | 🟢 Implemented |
| PIN access flow | 🟡 In Progress / Testing |
| Main EVE dashboard | 🟢 Implemented |
| Report interface | 🟡 In Progress |
| Guided six-step reporting | 🔵 Planned |
| Talk to Us interface | 🟢 Implemented |
| Text-based AI conversation | 🟡 In Progress |
| Voice interaction | 🟡 In Progress / Testing |
| Verified multilingual voice support | 🔵 Planned |
| Learn About GBV section | 🟡 In Progress |
| Complete educational library | 🔵 Planned |
| Support resource directory | 🔵 Planned |
| Verified organization listings | 🔵 Planned |
| Location-based service discovery | ⚪ Future |
| User profile and preferences | 🟡 In Progress |
| Secure report storage | 🔵 Planned |
| Evidence attachments | 🔵 Planned |
| Report status tracking | ⚪ Future |
| Human support integration | ⚪ Future |
| Administrative dashboard | ⚪ Future |

*Statuses should be updated whenever implementation changes. A feature being listed here does not mean it is already operational.*

---

# 🗺️ Roadmap

EVE's development is organized into progressive stages.

```mermaid
flowchart LR
    A["Phase 1<br/>Core Experience"] --> B["Phase 2<br/>Guided Support"]
    B --> C["Phase 3<br/>Verified Resources"]
    C --> D["Phase 4<br/>Security and Reliability"]
    D --> E["Phase 5<br/>Expansion"]
```

## Phase 1 — Core Experience

- [x] Establish the EVE application.
- [x] Build the main navigation experience.
- [x] Create the weather disguise interface.
- [x] Implement double-tap navigation.
- [ ] Complete and verify PIN security.
- [ ] Complete core interface testing.

## Phase 2 — Guided Support

- [ ] Complete the guided reporting journey.
- [ ] Improve AI-assisted conversations.
- [ ] Improve voice interaction reliability.
- [ ] Expand educational content.
- [ ] Improve multilingual interface support.

## Phase 3 — Verified Resources

- [ ] Research relevant Ethiopian support services.
- [ ] Establish a verification process for listings.
- [ ] Build the support resource directory.
- [ ] Add service categories and filters.
- [ ] Provide accurate contact and location information.

## Phase 4 — Security and Reliability

- [ ] Establish secure backend infrastructure.
- [ ] Define data collection and retention policies.
- [ ] Implement secure data handling.
- [ ] Evaluate optional evidence storage.
- [ ] Conduct privacy and security testing.
- [ ] Test across devices and browsers.

## Phase 5 — Expansion

- [ ] Improve accessibility.
- [ ] Expand language coverage.
- [ ] Explore verified human-support integrations.
- [ ] Develop an administrative interface for authorized organizations.
- [ ] Evaluate partnerships with relevant support organizations.
- [ ] Explore additional access methods where appropriate.

---

# 🔐 Privacy and Responsible AI

EVE deals with a sensitive subject. Privacy and user safety must influence every technical and design decision.

### Data minimization

Only collect information that is necessary for a clearly explained purpose.

### Informed consent

Users should understand what happens to their information before sharing or submitting it.

### User control

Users should be able to explore educational resources and support options without being forced to complete a report.

### Responsible AI

AI-assisted features should provide understandable information, acknowledge uncertainty, and avoid presenting guesses as facts.

### Verified information

Support services, organizations, contact details, and referral pathways must be verified before being presented as reliable.

### No false promises

EVE must not claim to provide emergency response, professional counseling, medical treatment, or legal representation.

---

# 🚀 Getting Started

Want to run EVE locally?

## Prerequisites

Make sure you have:

- Node.js installed.
- npm installed.
- Git installed.
- A code editor such as Visual Studio Code.

## Installation

**1. Clone the repository**

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

**2. Enter the project directory**

```bash
cd eve
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit:

```text
http://localhost:3000
```

The application should now be available in your browser.

> Replace the example GitHub repository address with the actual repository URL before publishing this README.

---

# ⚙️ Environment Configuration

If external services are introduced, configure them through environment variables.

Create a `.env.local` file in the project root.

Example:

```env
# Example configuration only

# AI service configuration
AI_API_KEY=

# Database configuration
DATABASE_URL=

# Authentication configuration
AUTH_SECRET=
```

Do not commit `.env.local` or real API keys to GitHub.

The variables above are examples, not confirmation that these integrations are currently configured.

---

# 🤝 Contributing

EVE is a project that can benefit from collaboration across different fields.

Contributions may include:

- Frontend development.
- Backend development.
- AI and machine learning.
- UI/UX design.
- Accessibility testing.
- Amharic translation.
- Afaan Oromoo translation.
- Educational content development.
- Research and verification of support resources.
- Security and privacy review.

### Contribution guidelines

1. Fork the repository.
2. Create a new branch.
3. Make focused changes.
4. Test your implementation.
5. Submit a pull request describing your changes.

For sensitive content, translations, or support information, accuracy and careful review are especially important.

---

# 🌱 Future Possibilities

Beyond the current roadmap, EVE may eventually explore:

- Partnerships with verified women's support organizations.
- Secure referral workflows.
- Optional human-assisted support.
- Community awareness campaigns.
- Educational workshops and resources.
- Accessible audio-first learning experiences.
- Additional Ethiopian language support.
- Research-informed improvements to the user experience.

These possibilities depend on appropriate partnerships, technical readiness, user safety, and reliable service providers.

---

# ⚠️ Disclaimer

EVE is an informational and support-navigation platform under development.

It is not a substitute for emergency services, professional medical care, qualified legal advice, or trained psychological support.

The presence of a feature in this README does not guarantee that it has been implemented, tested, or made available to users.

Any support organization or referral must be independently verified before being presented as an available service.

---

# 💚 Why EVE Matters

Technology should not only make things faster. It should make important things easier to access.

For someone who does not know where to begin, a clear explanation can matter.

For someone who is unsure what they are experiencing, understandable information can matter.

For someone looking for support, knowing where to start can matter.

EVE is built around the idea that access to information and support should be simpler, more understandable, and more respectful of individual choices.

**EVE — ሄዋን**

*Because everyone deserves to be heard, informed, and supported.*

---

<p align="center">
  <strong>Built with purpose. Designed with care.</strong>
</p>
