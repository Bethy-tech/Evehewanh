import type {
  KnowledgeChunk,
  PublishedCaseStudy,
  ResearchStatistic,
} from "@/types/shecanreach";

export const ETHIOPIA_RESEARCH_STATISTICS: ResearchStatistic[] = [
  {
    id: "edhs-2016-physical",
    figure: "23%",
    label: "of women aged 15–49 have experienced physical violence since age 15",
    population: "Women aged 15–49",
    geography: "National (Ethiopia)",
    year: "2016 (EDHS)",
    sourceName: "Central Statistical Agency (CSA) / Ethiopia DHS 2016",
    sourceUrl: "https://dhsprogram.com/publications/publication-fr328-dhs-final-reports.cfm",
    note: "2016 EDHS remains the most cited national household prevalence survey; newer nationwide prevalence surveys are pending.",
  },
  {
    id: "edhs-2016-spousal",
    figure: "34%",
    label: "of ever-married women aged 15–49 experienced spousal physical, sexual, or emotional violence",
    population: "Ever-married women aged 15–49",
    geography: "National (Ethiopia)",
    year: "2016 (EDHS)",
    sourceName: "UN Women Ethiopia / Ethiopia DHS 2016",
    sourceUrl: "https://www.unwomen.org",
  },
  {
    id: "edhs-2016-sexual",
    figure: "10%",
    label: "of women aged 15–49 have ever experienced sexual violence",
    population: "Women aged 15–49",
    geography: "National (Ethiopia)",
    year: "2016 (EDHS)",
    sourceName: "Ethiopia DHS 2016 / UN Women Analysis",
    sourceUrl: "https://dhsprogram.com/publications/publication-fr328-dhs-final-reports.cfm",
  },
  {
    id: "edhs-2016-silence",
    figure: "66.3%",
    label: "of women who experienced physical and/or sexual violence never sought help and never told anyone",
    population: "Women aged 15–49 who experienced physical/sexual violence",
    geography: "National (Ethiopia)",
    year: "2016 (EDHS Further Analysis)",
    sourceName: "UN Women Ethiopia / CSA Further Analysis of 2016 EDHS",
    sourceUrl: "https://www.unwomen.org",
    note: "Only ~22.5%–23% actively sought help, underscoring why clear, stigma-free navigation matters.",
  },
  {
    id: "unicef-child-marriage",
    figure: "40%",
    label: "of young women aged 20–24 were married before age 18 (14% before age 15)",
    population: "Young women aged 20–24",
    geography: "National (8% Addis Ababa to 67% Afar)",
    year: "2016 EDHS / UNICEF Profile",
    sourceName: "UNICEF Ethiopia Child Marriage Country Profile",
    sourceUrl: "https://www.unicef.org/ethiopia",
  },
  {
    id: "unicef-fgm",
    figure: "65%",
    label: "of women aged 15–49 in Ethiopia have undergone Female Genital Mutilation (FGM)",
    population: "Women aged 15–49",
    geography: "National (Ethiopia)",
    year: "2016 EDHS / UNICEF Synthesis",
    sourceName: "UNICEF Data — FGM Country Profile",
    sourceUrl: "https://data.unicef.org",
  },
];

export const UNFPA_CASE_STUDIES: PublishedCaseStudy[] = [
  {
    id: "unfpa-meskerem",
    title: "Financial hardship & early vulnerability (Anonymized UNFPA Account: 'Meskerem')",
    classification: "published_anonymized_account",
    publisher: "UNFPA Ethiopia",
    summary:
      "In a published UNFPA Ethiopia feature on safe-house recovery, a young woman referred to as Meskerem left Jimma because her family lacked the financial means to keep her in school. Seeking work and schooling in Addis Ababa exposed her to deception and abusive living conditions before she reached an AWSAD/UNFPA-supported safe house for shelter, medical care, and skills training.",
    barrierIllustrated:
      "Illustrates how poverty, lack of safe housing, and financial dependence make leaving abuse or seeking help extremely difficult without practical livelihood and shelter support.",
    sourceUrl: "https://ethiopia.unfpa.org/",
  },
  {
    id: "unfpa-selam",
    title: "Conflict displacement & fear (Anonymized UNFPA Account: 'Selam', age 22)",
    classification: "published_anonymized_account",
    publisher: "UNFPA Ethiopia",
    summary:
      "In UNFPA Ethiopia's conflict-response reporting, a 22-year-old displaced woman referred to as Selam described moving between places without food, income, or shelter, living in constant fear until reaching a UNFPA-supported safe house.",
    barrierIllustrated:
      "Illustrates how displacement, fear of retaliation, and social stigma prevent survivors from finding safe care unless confidential, no-cost safe spaces exist.",
    quoteOrExcerpt:
      "“I was running from place to place without food or shelter. I was in fear all the time... There was no safe place for me until I got to the safe house.” — Published by UNFPA Ethiopia",
    sourceUrl: "https://ethiopia.unfpa.org/",
  },
];

export interface StartSituationGuide {
  id: string;
  label: string;
  labelAm: string;
  summary: string;
  optionsAvailable: string;
  whereToGo: string;
  organizations: Array<{ name: string; channel: string; id?: string }>;
  whatToSay: string;
  whatTheyMayAsk: string;
  whatHappensNext: string;
  rightsAndChoices: string;
  ifFirstCannotHelp: string;
  alternatives: string;
}

export const WHERE_DO_I_START_GUIDES: StartSituationGuide[] = [
  {
    id: "self",
    label: "I need help for myself",
    labelAm: "ለራሴ እርዳታ እፈልጋለሁ",
    summary:
      "You can start by getting private information, speaking to a counselor by phone, or visiting a hospital One-Stop Centre—without being forced to go to the police first.",
    optionsAvailable:
      "You can seek confidential healthcare, emotional support, safe shelter referrals, legal rights information, or formal justice support. You can pick one step or pause at any time.",
    whereToGo:
      "By phone from anywhere in Ethiopia (6388 for psychosocial support; 7711 for free legal aid), or in person at a hospital One-Stop Centre (such as Gandhi Memorial Hospital in Addis Ababa, Adama Hospital, or Dilla University Referral Hospital).",
    organizations: [
      { name: "Alegnta National GBV Hotline", channel: "Call 6388 (Toll-free)", id: "alegnta-6388" },
      { name: "EWLA Free Legal Aid Hotline", channel: "Call 7711 (Toll-free)", id: "ewla-hotline-7711" },
      { name: "Gandhi Memorial Hospital One-Stop Centre", channel: "Addis Ababa (+251 91 972 1145 — confirm directly)", id: "gandhi-memorial-osc" },
    ],
    whatToSay:
      "“Hello. I need to speak with someone about a personal safety concern. I would like to understand what support is available and what my options are.”",
    whatTheyMayAsk:
      "A helpline or intake worker may ask what kind of support you want right now (medical, emotional, shelter, or legal), your general area/city, and whether you are physically safe today. You can ask what information is required before sharing personal details.",
    whatHappensNext:
      "They should explain what services they offer, whether services are free, and offer referrals if you need shelter, medical care, or legal representation. Processes vary across organizations.",
    rightsAndChoices:
      "You have the right to ask for a private conversation, ask about confidentiality limits before sharing details, and decline referrals you are not ready for.",
    ifFirstCannotHelp:
      "If a clinic or hotline cannot meet a specific need (for example, outside Addis Ababa or after hours), ask them to connect you to the nearest regional Women and Social Affairs bureau, hospital emergency desk, or EWLA regional branch.",
    alternatives:
      "If you are in immediate physical danger, call Ethiopian Police (991) or Red Cross Ambulance (907), or go to the nearest public hospital emergency department.",
  },
  {
    id: "someone-else",
    label: "I am helping someone else",
    labelAm: "ሌላ ሰውን ለመርዳት እፈልጋለሁ",
    summary:
      "Supporting a friend, sister, student, or neighbor starts with listening calmly, keeping her privacy, and letting her lead every decision.",
    optionsAvailable:
      "You can call a support hotline together, help her check clinic or One-Stop Centre locations, offer a safe phone to browse options, or accompany her if she asks.",
    whereToGo:
      "You can call Alegnta (6388) or EWLA (7711) to ask general questions about how to support someone safely without giving her name.",
    organizations: [
      { name: "Alegnta Hotline (Counseling & Referrals)", channel: "Call 6388", id: "alegnta-6388" },
      { name: "EWLA Legal Aid", channel: "Call 7711", id: "ewla-hotline-7711" },
    ],
    whatToSay:
      "“Hello. I am calling to understand support options for someone I care about. I would like to ask what services exist in our region before she decides whether to reach out.”",
    whatTheyMayAsk:
      "They may ask her general age group (adult or minor, because child-protection rules differ), her city/region, and whether she needs urgent medical care or safe housing.",
    whatHappensNext:
      "The counselor can explain local referral pathways so you can share accurate options with her calmly.",
    rightsAndChoices:
      "Do not confront the person causing harm or report behind the survivor's back unless there is an immediate life-threatening emergency or mandatory child-protection duty—unplanned confrontation can increase danger.",
    ifFirstCannotHelp:
      "If one organization does not operate in your town, contact the regional Women & Social Affairs office or nearest public hospital.",
    alternatives:
      "Let her borrow a trusted device safely, help her note down toll-free numbers (6388, 7711, 8044) under neutral names if needed, and stay patient if she needs time.",
  },
  {
    id: "reporting",
    label: "I want to understand how reporting works",
    labelAm: "ሪፖርት ማድረግ እንዴት እንደሚሰራ ማወቅ እፈልጋለሁ",
    summary:
      "Reporting in Ethiopia is not one single path. Medical care, legal advice, One-Stop Centres, and police reports each work differently.",
    optionsAvailable:
      "You can seek medical care or legal orientation first, visit a hospital One-Stop Centre (which connects medical, counseling, and police/legal support in one place), or make a police report directly.",
    whereToGo:
      "Read the full Reporting Guide (/report), call EWLA (7711) for legal clarity, or visit a hospital One-Stop Centre.",
    organizations: [
      { name: "EWLA Legal Aid Hotline", channel: "Call 7711", id: "ewla-hotline-7711" },
      { name: "Gandhi Memorial Hospital OSC", channel: "Addis Ababa", id: "gandhi-memorial-osc" },
      { name: "Adama Hospital OSC", channel: "Adama, Oromia", id: "adama-hospital-osc" },
    ],
    whatToSay:
      "“Hello. Before I decide whether to make a formal report, I would like to ask how the process works, what confidentiality applies, and what my legal options are.”",
    whatTheyMayAsk:
      "At a legal aid desk, they may ask what type of situation happened (in general terms) and which region you live in, because court and police procedures can vary.",
    whatHappensNext:
      "At a hospital One-Stop Centre, medical care comes first, and police/prosecutor linkage is typically coordinated on-site if you choose to proceed. At a police station, officers take a statement and may refer you for medical examination.",
    rightsAndChoices:
      "Seeking healthcare or talking to a counselor does not force you into a police case, though note that certain serious crimes or cases involving minors can trigger legal reporting duties depending on Ethiopian law—ask a legal aid lawyer (7711) about your specific situation.",
    ifFirstCannotHelp:
      "If you feel dismissed or unclear at a local desk, contact EWLA (7711) or the regional Justice / Women & Social Affairs bureau.",
    alternatives:
      "You can use our interactive step-by-step Reporting Guide (/report) to walk through every stage before deciding anything.",
  },
  {
    id: "medical",
    label: "I need medical support",
    labelAm: "የሕክምና ድጋፍ እፈልጋለሁ",
    summary:
      "Confidential clinical care, injury treatment, emergency contraception, and post-exposure care are available at public hospitals, One-Stop Centres, and reproductive health clinics.",
    optionsAvailable:
      "Emergency physical care, clinical management of sexual violence (including time-sensitive HIV PEP and emergency contraception), and confidential medical documentation.",
    whereToGo:
      "A hospital One-Stop Centre (Gandhi Memorial in Addis Ababa, Adama Hospital, Dilla University Referral Hospital), the nearest public hospital emergency unit, or call Marie Stopes (8044) or Red Cross Ambulance (907).",
    organizations: [
      { name: "Gandhi Memorial Hospital One-Stop Centre", channel: "Addis Ababa (+251 91 972 1145)", id: "gandhi-memorial-osc" },
      { name: "Marie Stopes Ethiopia SRH Line", channel: "Call 8044 (Toll-free)", id: "marie-stopes-8044" },
      { name: "Ethiopian Red Cross Ambulance", channel: "Call 907", id: "emergency-991-907-939" },
    ],
    whatToSay:
      "“Hello. I need confidential medical care and would like to speak privately with a nurse or doctor.”",
    whatTheyMayAsk:
      "Medical staff will ask about physical injuries, symptoms, and timing (for example, whether an assault occurred within the past 72 hours, which affects HIV post-exposure medication and emergency contraception).",
    whatHappensNext:
      "A clinician examines and treats injuries privately, offers preventive medications where appropriate, and can record medical findings.",
    rightsAndChoices:
      "You can ask for a female clinician when available, ask why each medical question is asked, and ask whether medical documentation is kept confidential unless you request it for a legal case.",
    ifFirstCannotHelp:
      "If a local health post lacks specialized sexual-assault supplies or forensic documentation, ask for an immediate referral to the nearest regional hospital or One-Stop Centre.",
    alternatives:
      "In Addis Ababa, 939 (Fire & Emergency) and 907 (Red Cross) dispatch emergency medical transport.",
  },
  {
    id: "legal",
    label: "I need legal assistance",
    labelAm: "የሕግ ድጋፍ እፈልጋለሁ",
    summary:
      "Free legal orientation, petition drafting, and court representation exist in Ethiopia—even if you are only trying to understand your rights first.",
    optionsAvailable:
      "Free legal advice, family-law guidance (marriage, custody, maintenance under Ethiopian family law), protection/criminal-law guidance (Proclamation No. 414/2004), and court representation.",
    whereToGo:
      "Call EWLA's toll-free hotline (7711) in Amharic, Afaan Oromoo, or Tigrinya, or visit EWLA's Addis Ababa HQ or regional branches (Adama, Hawassa, Bahir Dar, Gambella, Assosa, Jigjiga, Semera, Dire Dawa).",
    organizations: [
      { name: "EWLA Free Legal Aid Hotline", channel: "Call 7711", id: "ewla-hotline-7711" },
      { name: "Tsigereda Charity Organization (TCO)", channel: "+251 97 401 2755", id: "tsigereda-tco" },
      { name: "UNHCR Ethiopia (for refugees/asylum seekers)", channel: "+251 905 012 823", id: "unhcr-ethiopia-gbv" },
    ],
    whatToSay:
      "“Hello. I would like free legal information to understand my rights and options before deciding my next step.”",
    whatTheyMayAsk:
      "A legal officer may ask your region/city, whether the concern involves family matters, domestic violence, or sexual assault, and whether any urgent safety risk exists.",
    whatHappensNext:
      "They can explain applicable Ethiopian laws in plain language, help draft legal documents if you choose to file, or coordinate referrals to shelters and One-Stop Centres.",
    rightsAndChoices:
      "Getting legal information does not obligate you to file a lawsuit or criminal charge.",
    ifFirstCannotHelp:
      "If EWLA's regional desk has a waitlist, ask about university legal aid clinics (such as public university free legal aid centers) or regional Justice Bureau victim units.",
    alternatives:
      "Write down key dates or messages safely only if keeping notes will not put you at risk on a shared phone.",
  },
  {
    id: "talk",
    label: "I need someone to talk to",
    labelAm: "የማዋራው ሰው እፈልጋለሁ",
    summary:
      "Talking to a trained, non-judgmental counselor can help you feel grounded and clarify what you want—without rushing into any report.",
    optionsAvailable:
      "Free confidential phone counseling, mental health support, and safe-space psychosocial services.",
    whereToGo:
      "Call Alegnta GBV Hotline (6388) or the 24/7 National Mental Health Support Line (8335).",
    organizations: [
      { name: "Alegnta National GBV Hotline", channel: "Call 6388", id: "alegnta-6388" },
      { name: "National Mental Health Support Line", channel: "Call 8335 (24/7)", id: "mental-health-8335" },
      { name: "UNHCR Ethiopia Call Centre (refugees)", channel: "+251 905 012 823", id: "unhcr-ethiopia-gbv" },
    ],
    whatToSay:
      "“Hello. I am feeling overwhelmed and just want someone safe to talk to about what I am going through.”",
    whatTheyMayAsk:
      "They may ask what language you prefer and whether you are in a quiet, safe place to talk right now.",
    whatHappensNext:
      "A counselor listens without judgment, helps you catch your breath, and shares options only if you want them.",
    rightsAndChoices:
      "You can end the call anytime, skip questions, and decide not to share your full name if you just need initial support.",
    ifFirstCannotHelp:
      "If lines are busy, try calling back shortly or use 8335 (available 24/7).",
    alternatives:
      "You can also use the SheCanReach AI Support Navigator (/navigator) to explore calm written explanations at your own pace.",
  },
  {
    id: "unsure",
    label: "I am not sure what I need",
    labelAm: "ምን እንደሚያስፈልገኝ እርግጠኛ አይደለሁም",
    summary:
      "That is completely okay. Many women are unsure whether what happened counts as violence or where to begin.",
    optionsAvailable:
      "You can start by learning what gender-based violence includes (/understand), browsing real organizations in your region (/support), or asking plain-language questions in our AI Support Navigator (/navigator).",
    whereToGo:
      "Take your time reading SheCanReach, or call 6388 (Alegnta) just to talk things through.",
    organizations: [
      { name: "Alegnta Hotline", channel: "Call 6388", id: "alegnta-6388" },
      { name: "EWLA Legal Aid Hotline", channel: "Call 7711", id: "ewla-hotline-7711" },
    ],
    whatToSay:
      "“Hello. I am not sure what kind of support I need yet, and I would just like to ask a few general questions.”",
    whatTheyMayAsk:
      "They will usually ask if you are safe right now and what feels most urgent—your health, your safety at home, or understanding your rights.",
    whatHappensNext:
      "Together you can narrow down one small, manageable next step—or take time to think.",
    rightsAndChoices:
      "You do not need to label your experience or commit to any action before seeking information.",
    ifFirstCannotHelp:
      "Try our AI Support Navigator (/navigator) and click any topic card without typing personal details.",
    alternatives:
      "Review our Privacy & Safety page (/privacy) if you are using a shared phone.",
  },
];

export interface ReportingPathwayDetail {
  id: string;
  title: string;
  titleAm: string;
  summary: string;
  before: string[];
  atProvider: string[];
  after: string[];
  legalNote: string;
}

export const REPORTING_PATHWAY_GUIDES: ReportingPathwayDetail[] = [
  {
    id: "one-stop-centre",
    title: "Hospital One-Stop Centre (OSC)",
    titleAm: "የሆስፒታል አንድ ማዕከል (One-Stop Centre)",
    summary:
      "Co-locates medical care, psychosocial counseling, social work, and police/legal linkage under one roof to reduce repeated questioning.",
    before: [
      "Identify the nearest documented hospital OSC (e.g., Gandhi Memorial Hospital in Addis Ababa, Adama Hospital, or Dilla University Referral Hospital).",
      "If sexual assault occurred recently (especially within 72 hours), medical care is time-sensitive—prioritize reaching health care quickly.",
      "You can ask questions about confidentiality before deciding whether to open a police file.",
    ],
    atProvider: [
      "Ask reception discreetly for the One-Stop Centre or female social worker.",
      "Clinical care (injury treatment, preventive medication) comes first in a private room.",
      "Under Ethiopia's One-Stop Centre SOPs, integrated staff aim to coordinate counseling and optional police/prosecutor linkage without forcing repeated retelling.",
    ],
    after: [
      "Follow-up medical checkups and counseling appointments are scheduled with your consent.",
      "Ask the social worker for copies or reference details of referrals (e.g., AWSAD shelter or EWLA legal representation).",
      "You can ask what follow-up is medical versus legal before agreeing to each step.",
    ],
    legalNote:
      "Availability and 24/7 staffing vary by hospital and region. Contact details for several regional OSCs require direct hospital confirmation.",
  },
  {
    id: "medical-care",
    title: "Seeking Medical Care Independently",
    titleAm: "የሕክምና እንክብካቤ መፈለግ",
    summary:
      "Visiting a clinic or hospital emergency desk for physical treatment, reproductive care, or counseling without first filing a police report.",
    before: [
      "You do not need a police letter simply to receive urgent medical treatment for injuries.",
      "If you cannot travel safely, call Ethiopian Red Cross (907) or Addis Rescue (939), or call Marie Stopes (8044) for SRH clinic guidance.",
    ],
    atProvider: [
      "Tell the triage nurse: 'I need confidential medical attention and would like to speak privately.'",
      "Ask about confidentiality rules and whether forensic medical documentation is needed if you ever choose to report later.",
    ],
    after: [
      "Keep discharge instructions safe only if keeping paper records at home does not increase your risk.",
      "Ask whether the hospital has a social worker who can link you with psychosocial or legal aid.",
    ],
    legalNote:
      "Medical facilities follow Ministry of Health clinical protocols; in cases involving children/minors or certain severe crimes, staff may have legal notification duties—ask the clinician or social worker clearly.",
  },
  {
    id: "support-org",
    title: "Speaking to a Support Organization",
    titleAm: "የድጋፍ ድርጅትን ማነጋገር",
    summary:
      "Reaching NGOs and women's organizations (such as Alegnta 6388, AWSAD, Tsigereda Charity Organization, or UNHCR for refugees) for counseling, shelter, or navigation.",
    before: [
      "You can call from a safe, private location without sharing full identifying details while asking initial questions.",
      "Check our verified directory (/support) to see what each organization actually offers—not every organization runs shelters or legal representation.",
    ],
    atProvider: [
      "Ask clearly: 'Is this conversation confidential? What happens with the information I share?'",
      "Expect basic intake questions (region, safety level, immediate needs) rather than an interrogation.",
    ],
    after: [
      "Organizations may offer safe-house screening (e.g., AWSAD), counseling sessions, or warm referrals to EWLA.",
      "You decide which referrals to accept.",
    ],
    legalNote:
      "NGOs and hotlines are support bodies, not police. They do not automatically trigger criminal proceedings without your consent unless specific mandatory child-protection laws apply.",
  },
  {
    id: "legal-aid",
    title: "Seeking Legal Assistance",
    titleAm: "የሕግ ድጋፍ መጠየቅ",
    summary:
      "Consulting EWLA (7711) or legal aid lawyers to understand Ethiopian law before deciding on criminal or civil court action.",
    before: [
      "Call 7711 (toll-free in Amharic, Afaan Oromoo, or Tigrinya) to clarify whether your concern falls under Ethiopia's Criminal Code (Proclamation No. 414/2004) or Revised Family Code.",
      "Write down questions beforehand so you feel calm on the call.",
    ],
    atProvider: [
      "Legal staff explain options: criminal charges (police/prosecution), civil/family petitions (divorce, maintenance, custody), or mediation where appropriate.",
      "Ask what documents or evidence might matter in your specific region, rather than relying on rumors.",
    ],
    after: [
      "EWLA may draft petitions/affidavits or assign a pro-bono/staff lawyer if eligible.",
      "Ask directly about expected court timelines and personal safety measures during proceedings.",
    ],
    legalNote:
      "Legal requirements, evidence standards, and regional family-law rules vary depending on the incident, age, region, and applicable federal/regional family code. Always confirm specifics with a qualified Ethiopian lawyer.",
  },
  {
    id: "police-report",
    title: "Making a Police Report",
    titleAm: "ለፖሊስ ሪፖርት ማድረግ",
    summary:
      "Initiating a formal criminal complaint under Ethiopia's Criminal Code (e.g., Art. 564 domestic violence; Art. 620–628 sexual violence; Art. 565–566 FGM; Art. 648 early/forced marriage).",
    before: [
      "Consider personal safety first—if returning to the same home afterward could trigger retaliation, consult a shelter (AWSAD) or legal aid (7711) before going.",
      "If possible, bring a trusted supporter or ask EWLA/a One-Stop Centre social worker about accompaniment.",
    ],
    atProvider: [
      "Ask for the Women and Children Protection / Investigation unit where available, and ask to speak privately.",
      "Police will record an official statement and typically issue a medical examination referral letter if not already done at a One-Stop Centre.",
    ],
    after: [
      "Ask for the file/case reference number and the investigating unit's contact information.",
      "Ask how safety concerns, witness intimidation, or follow-up prosecutor steps are handled.",
    ],
    legalNote:
      "Once a formal criminal complaint enters police/prosecution channels, legal procedures follow Ethiopian criminal procedure and cannot simply be treated like a private counseling session. Speak with EWLA (7711) if you have questions beforehand.",
  },
  {
    id: "psychosocial",
    title: "Seeking Psychosocial Support",
    titleAm: "የስነ-ልቦና ድጋፍ መፈለግ",
    summary:
      "Emotional support, trauma-informed counseling, and grounding without legal pressure.",
    before: [
      "You can call 6388 (Alegnta) or 8335 (24/7 National Mental Health Line) without any prior medical or police paperwork.",
    ],
    atProvider: [
      "Ask for a quiet, private setting and share only as much as feels comfortable.",
      "Counselors focus on emotional safety, coping, and practical options at your pace.",
    ],
    after: [
      "Agree together on whether follow-up calls or peer/shelter referrals would help.",
    ],
    legalNote:
      "Psychosocial counselors do not make legal decisions on your behalf.",
  },
];

export const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  {
    id: "kb-gbv-definition",
    topic: "gbv-concepts",
    title: "What Gender-Based Violence (GBV) Means in Ethiopia",
    summary: "Plain-language explanation of physical, sexual, emotional, economic abuse, and harmful practices.",
    content:
      "Gender-based violence (GBV) is harm directed against a person because of their gender or unequal power. It includes physical violence (hitting, pushing, injuring), sexual violence (unwanted sexual acts, coercion, or assault), emotional or psychological abuse (threats, humiliation, isolation), economic abuse (controlling money, blocking work or education), and harmful practices such as child marriage and female genital mutilation (FGM). According to the 2016 EDHS, 23% of Ethiopian women aged 15–49 experienced physical violence since age 15, 10% experienced sexual violence, and 34% of ever-married women experienced spousal violence, while 66.3% never sought help or told anyone.",
    keywords: ["what is gbv", "definition", "forms of violence", "abuse", "rights", "counts as", "meaning"],
    sourceName: "EDHS 2016 & UN Women Ethiopia",
    sourceUrl: "https://dhsprogram.com/publications/publication-fr328-dhs-final-reports.cfm",
  },
  {
    id: "kb-ethiopian-law",
    topic: "ethiopian-law",
    title: "Ethiopian Criminal Code Protections (Proclamation No. 414/2004)",
    summary: "Key articles covering domestic violence, sexual violence, FGM, and early marriage.",
    content:
      "Ethiopia's Criminal Code (Proclamation No. 414/2004) criminalizes physical violence or inhumane treatment within marriage or cohabitation (Article 564), rape and sexual violence offenses (Articles 620–628), Female Genital Mutilation (Articles 565–566), and early/forced marriage (Article 648). Family matters such as divorce, custody, and maintenance are governed by federal and regional family codes. Because exact legal procedures, evidence rules, and regional variations depend on each person's situation, always consult free legal aid such as EWLA (toll-free 7711) for guidance specific to your circumstances.",
    keywords: ["law", "legal", "rights", "criminal code", "414/2004", "article", "court", "divorce", "protection order"],
    sourceName: "Criminal Code of Ethiopia (Proclamation No. 414/2004)",
    sourceUrl: "https://ewla-et.org/",
  },
  {
    id: "kb-one-stop-centres",
    topic: "one-stop-centres",
    title: "How One-Stop Centres (OSCs) Work in Ethiopia",
    summary: "Integrated medical, psychosocial, and police/legal services inside Ethiopian hospitals.",
    content:
      "One-Stop Centres (OSCs) in Ethiopia are integrated units inside public and referral hospitals—such as Gandhi Memorial Hospital in Addis Ababa, Adama Hospital Medical College in Oromia, and Dilla University Referral Hospital—that bring medical treatment, mental health and psychosocial support, social workers, and police/legal linkage together in one private space so survivors do not have to travel between separate offices repeatedly. Under Ethiopia's National GBV Case Management Guidelines and OSC SOPs, care is free and prioritizes medical stabilization and informed consent.",
    keywords: ["one stop", "one-stop", "osc", "hospital", "gandhi", "adama", "dilla", "centre", "center"],
    sourceName: "UNFPA Ethiopia & Ministry of Justice / OSC Documentation",
    sourceUrl: "https://ethiopia.unfpa.org/",
  },
  {
    id: "kb-reporting-options",
    topic: "reporting-pathways",
    title: "Understanding Reporting Options Without Pressure",
    summary: "Difference between seeking healthcare/counseling vs making a formal police report.",
    content:
      "You do not have to decide everything right now, and seeking medical care or calling a counselor (such as Alegnta 6388 or EWLA 7711) does not force you to file a police report. In Ethiopia, medical clinics treat injuries and offer time-sensitive care (such as HIV PEP within 72 hours after sexual assault) independently of police filings, though specific legal reporting duties can apply in cases involving minors. When considering a police report, speaking first with EWLA (7711) or a shelter like AWSAD (+251 11 667 2290) can help you plan for safety against retaliation.",
    keywords: ["report", "reporting", "police", "evidence", "not ready", "without police", "file a case"],
    sourceName: "National GBV Case Management Guidelines & EWLA",
    sourceUrl: "https://ewla-et.org/",
  },
  {
    id: "kb-what-to-say",
    topic: "what-to-say",
    title: "What to Say When Arriving at a Support Centre or Calling",
    summary: "Simple everyday opening phrases that protect your privacy.",
    content:
      "You do not need special legal words or a complete story to ask for help. When arriving at a support centre or calling a hotline, you can say: 'Hello. I need to speak with someone about a personal safety concern. I would like to understand what support is available and what my options are.' You can also ask: 'Can we speak in a private room?' and 'What information do I need to share before learning about my options?'",
    keywords: ["what to say", "say when", "arrive", "how to ask", "afraid to explain", "embarrassed", "words"],
    sourceName: "SheCanReach Survivor-Centred Guidance",
    sourceUrl: "https://ethiopia.unfpa.org/",
  },
  {
    id: "kb-help-someone",
    topic: "supporting-someone",
    title: "How to Support a Friend, Student, or Family Member",
    summary: "Non-judgmental listening, avoiding risky confrontation, and sharing verified pathways.",
    content:
      "If someone you care about may be experiencing violence: listen calmly without blaming or pressing for details; believe her; respect her choices and pace; and never confront the alleged perpetrator or report without her consent unless there is an immediate life-threatening danger—unplanned confrontation can escalate retaliation. You can call Alegnta (6388) or EWLA (7711) together or ask general questions on her behalf without sharing her name.",
    keywords: ["friend", "sister", "daughter", "student", "someone else", "help someone", "family", "teacher"],
    sourceName: "UNFPA Ethiopia & National GBV Case Management Principles",
    sourceUrl: "https://ethiopia.unfpa.org/",
  },
  {
    id: "kb-safety-planning",
    topic: "safety-planning",
    title: "Personal & Digital Safety When Afraid of Retaliation",
    summary: "Practical steps on shared devices, emergency numbers, and shelter pathways.",
    content:
      "If you are afraid of the person responsible or share a phone/device: remember that leaving a website or clicking Quick Exit switches your screen to a neutral webpage, but does NOT erase browser history, router records, or device monitoring. If you need safe housing away from home, organizations like AWSAD (+251 11 667 2290) operate shelters across Addis Ababa, Adama, Hawassa, and regional corridors (exact shelter street addresses are kept confidential for safety). In immediate danger, dial 991 (Police) or 907 (Red Cross Ambulance).",
    keywords: ["afraid", "retaliation", "scared", "shelter", "safe house", "shared phone", "husband", "partner"],
    sourceName: "AWSAD & StepSafe Ethiopia",
    sourceUrl: "https://www.stepsafe.org/get-help",
  },
];
