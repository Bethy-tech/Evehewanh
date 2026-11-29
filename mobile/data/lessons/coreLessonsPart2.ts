import type { Lesson } from '@/types';

export const CORE_LESSONS_PART_2: Lesson[] = [
  {
    id: 'digital-abuse',
    kind: 'category',
    order: 8,
    iconName: 'Smartphone',
    accentTone: 'purple',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'EWLA & SheCanReach Digital Safety Guidance',
    relatedServiceIds: ['ewla-hotline-7711', 'alegnta-6388'],
    content: {
      am: {
        title: 'የዲጂታል እና የኦንላይን ጥቃት',
        subtitle: 'በቴሌግራም፣ ቲክቶክ እና ፌስቡክ የሚደርስ ማስፈራራት እና ደህንነት',
        simpleExplanation:
          'የዲጂታል ጥቃት በስልክ ወይም በኢንተርኔት የሚፈጸም ትንኮሳ፣ ያለ ፈቃድ ፎቶ ወይም ቪዲዮ ማጋራት፣ የውሸት አካውንት መክፈት፣ ወይም በፓስዎርድና በጂፒኤስ መከታተል ነው።',
        importantToKnow: [
          'ፎቶ ወይም ቪዲዮ በማጋራት ገንዘብ ወይም ጾታዊ ግንኙነት መጠየቅ (Sextortion) ወንጀል ነው።',
          'ለደረሰብዎ የኦንላይን ዛቻ ጥፋተኛው እርስዎ አይደሉም።',
        ],
        practicalGuidance: [
          'የአካውንትዎን የይለፍ ቃል (Password) እና ባለ-ሁለት ደረጃ ጥበቃ (2FA) ያዘጋጁ።',
          'ስልክዎ የማይፈተሽ ከሆነ የዛቻ መልዕክቶችን ስክሪንሾት ያስቀምጡ።',
          'የሕግ ምክር ለማግኘት 7711 (EWLA) ይደውሉ።',
        ],
        ethiopianContext:
          'በኢትዮጵያ የማኅበራዊ ሚዲያ አጠቃቀም እየጨመረ ሲመጣ በወጣት ሴቶች ላይ የሚደርስ የፎቶ ዛቻ እና ስም ማጥፋት እየተስፋፋ ነው። የኮምፒውተር ወንጀል ሕጎች እና የወንጀል ሕግ ከሕግ ጥበቃ ጋር ይያያዛሉ።',
        furtherSupport: ['EWLA ነጻ የሕግ ድጋፍ: 7711', 'አለኝታ: 6388'],
      },
      en: {
        title: 'Digital Abuse',
        subtitle: 'Online harassment, non-consensual photo sharing, and phone safety',
        simpleExplanation:
          'Digital abuse includes online threats, sharing private photos or videos without permission, impersonation, cyberstalking, or demanding access to your phone passwords and location.',
        importantToKnow: [
          'Threatening to leak private images unless you comply (sextortion) is abuse—not a personal mistake you must hide alone.',
          'You always have the right to privacy in your messages and social accounts.',
        ],
        practicalGuidance: [
          'Turn on two-factor authentication (2FA) and change passwords from a safe device.',
          'Save screenshots of threats only if storing them on your phone will not endanger you.',
          'Block abusive accounts and consult EWLA (7711) on legal remedies.',
        ],
        ethiopianContext:
          'As mobile connectivity grows across Ethiopia, online harassment and image-based threats increasingly target female students and young women. EWLA (7711) offers legal guidance on responding safely.',
        furtherSupport: ['EWLA Legal Aid: 7711', 'Alegnta Hotline: 6388'],
      },
      om: {
        title: 'Miidhaa Dijitaalaa fi Toora Interneetii',
        subtitle: 'Doorsisa suuraa, hordoffii bilbilaa fi nageenya toora interneetii',
        simpleExplanation:
          'Miidhaan dijitaalaa bilbila ykn interneetiin doorsisuu, suuraa ykn viidiyoo dhuunfaa hayyama malee maxxansuu, maqaa sobaan banuu ykn iccitii bilbilaa to’achuu dha.',
        importantToKnow: [
          'Suuraa maxxansuun doorsisuun yakka malee dogoggora keessan kophaa dhokfattan miti.',
          'Bilbila fi ergaa keessan iccitiin qabachuuf mirga qabdu.',
        ],
        practicalGuidance: [
          'Jecha darbii (password) fi eegumsa 2FA jijjiiraa.',
          'Yoo nageenya keessaniif hin sodaachisne ergaa doorsisaa screenshot qabadhaa.',
          'Gorsa seeraaf EWLA (7711) bilbilaa.',
        ],
        ethiopianContext:
          'Itoophiyaa keessatti itti fayyadama interneetii waliin miidhaan suuraa fi doorsisni toora miidiyaa dabalaa jira; EWLA (7711) gorsa seeraa ni kenna.',
        furtherSupport: ['EWLA Seeraa: 7711', 'Alegnta: 6388'],
      },
    },
  },
  {
    id: 'understanding-consent',
    kind: 'category',
    order: 9,
    iconName: 'CheckCircle2',
    accentTone: 'sage',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'UNFPA & StepSafe Ethiopia',
    relatedServiceIds: ['alegnta-6388', 'marie-stopes-8044'],
    content: {
      am: {
        title: 'ፈቃድን (Consent) መረዳት',
        subtitle: 'ግልጽ፣ ነጻ እና ያለ ጫና የሚሰጥ ስምምነት ምን ማለት ነው?',
        simpleExplanation:
          'ፈቃድ ማለት ያለ ፍርሃት፣ ያለ ማስገደድ፣ ያለ ስካር ወይም ማታለል በግልጽ «አዎ» ማለት ነው። ዝምታ ወይም «አይ» ለማለት መፍራት ፈቃድ አይደለም።',
        importantToKnow: [
          'በማንኛውም ሰዓት ሐሳብዎን መቀየር እና «አቁም» ማለት ይችላሉ።',
          'ከዚህ በፊት መስማማት ለወደፊት ሁልጊዜ ፈቃድ አይሆንም።',
          'ትዳር ወይም የፍቅር ግንኙነት የግል ፈቃድን አያጠፋም።',
        ],
        practicalGuidance: [
          'ፈቃድዎ ካልተከበረ ያለ ፍርሃት ወደ ታማኝ ሰው ወይም 6388 (አለኝታ) ይደውሉ።',
        ],
        ethiopianContext:
          'በብዙ ማኅበረሰቦች ውስጥ ዝምታ እንደ ስምምነት ቢታይም፣ ሰብዓዊ ክብርና ጤናማ ግንኙነት በግልጽ እና በእኩል ፈቃድ ላይ የተመሠረተ ነው።',
        furtherSupport: ['አለኝታ: 6388', 'ማሪ ስቶፕስ ኢትዮጵያ: 8044'],
      },
      en: {
        title: 'Understanding Consent',
        subtitle: 'Clear, freely given, reversible agreement in every relationship',
        simpleExplanation:
          'Consent means a clear, voluntary, enthusiastic “yes” given freely without fear, pressure, threats, or deception. Silence, freezing out of fear, or being unable to respond is NOT consent.',
        importantToKnow: [
          'You can change your mind and say “stop” at any moment.',
          'Agreeing once—or being married or in a relationship—does not erase your right to say no.',
          'Someone who is intoxicated, asleep, or pressured cannot give free consent.',
        ],
        practicalGuidance: [
          'Healthy relationships respect boundaries immediately without anger or guilt-tripping.',
          'If your boundaries were crossed, talk confidentially with Alegnta (6388).',
        ],
        ethiopianContext:
          'Social norms sometimes pressure women to stay silent to keep peace; understanding consent affirms that every woman and girl owns decisions over her body and dignity.',
        furtherSupport: ['Alegnta: 6388', 'Marie Stopes Ethiopia: 8044'],
      },
      om: {
        title: 'Hayyama (Consent) Hubachuu',
        subtitle: 'Waliigaltee bilisaa, ifaa fi yeroo kamiyyuu jijjiiramuu danda’u',
        simpleExplanation:
          'Hayyamni jechuun sodaan, dirqiin ykn gowwoomsaan osoo hin jiraatin bilisaan “eeyyee” jechuu dha. Cal’isuun ykn sodaa irraa kan ka’e dubbachuu dadhabuun hayyama miti.',
        importantToKnow: [
          'Yeroo barbaaddanitti yaada keessan jijjiiruu fi “dhaabi” jechuu dandeessu.',
          'Kanaan dura waliigaluun yeroo hundaaf hayyama miti.',
          'Gaa’elli ykn jaalalli mirga “lakki” jechuu hin haqu.',
        ],
        practicalGuidance: [
          'Walitti dhufeenyi nagaa daangaa keessan ni kabaja.',
          'Yoo daangaan keessan cabsame Alegnta (6388) iccitiin haasofsiisaa.',
        ],
        ethiopianContext:
          'Hubannoon hayyamaa dubartoonnii fi shamarran qaamaa fi kabaja isaanii irratti murtoo mataa isaanii akka qabaatan mirkaneessa.',
        furtherSupport: ['Alegnta: 6388', 'Marie Stopes: 8044'],
      },
    },
  },
  {
    id: 'personal-rights',
    kind: 'category',
    order: 10,
    iconName: 'BookOpenCheck',
    accentTone: 'purple',
    readTimeMinutes: 4,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'FDRE Constitution & Criminal Code 414/2004',
    relatedServiceIds: ['ewla-hotline-7711', 'mowsa-federal'],
    content: {
      am: {
        title: 'የግል እና የሕግ መብቶችን መረዳት',
        subtitle: 'በኢትዮጵያ ሕግ የሴቶች እኩልነት፣ ደህንነት እና ንብረት መብቶች',
        simpleExplanation:
          'በኢትዮጵያ ሕግ ሴቶች ከጥቃት ነጻ የመሆን፣ እኩል የንብረት እና የትምህርት መብት፣ የፍቺና የልጆች ቀለብ የመጠየቅ እንዲሁም ፍትሕ የማግኘት ሙሉ መብት አላቸው።',
        importantToKnow: [
          'አዋጅ 414/2004 የቤት ውስጥ ጥቃትን (አንቀጽ 564)፣ የሴት ልጅ ግርዛትን (አንቀጽ 565–566)፣ ጾታዊ ጥቃትን (620–628) እና ያለ ዕድሜ ጋብቻን (648) ይከለክላል።',
          'የቤተሰብ ሕግ በፍቺ ጊዜ እኩል የንብረት ክፍፍል እና የልጆች ደህንነት ይጠብቃል።',
        ],
        practicalGuidance: [
          'የግል ሰነዶችዎን (መታወቂያ፣ የጋብቻ ወረቀት፣ የልደት ምስክር ወረቀት) በደህና ቦታ ያስቀምጡ።',
          'ለማንኛውም የሕግ ጥያቄ ወደ EWLA 7711 በነጻ ይደውሉ።',
        ],
        ethiopianContext:
          'የኢትዮጵያ ሕገ-መንግሥት፣ የወንጀል ሕግ (2004) እና የተሻሻለው የቤተሰብ ሕግ የሴቶችን መብት ይደነግጋሉ። የክልል ቤተሰብ ሕጎች በዝርዝር ስለሚለያዩ በ7711 ማረጋገጥ ይመከራል።',
        furtherSupport: ['EWLA ነጻ የሕግ መስመር: 7711', 'MoWSA: +251 11 551 7080'],
      },
      en: {
        title: 'Understanding Personal Rights',
        subtitle: 'Constitutional equality, protection from violence, and family law in Ethiopia',
        simpleExplanation:
          'Under Ethiopian law, every woman and girl has the right to live free from bodily harm, make free marriage choices, share marital property fairly, request child support, and access justice equally.',
        importantToKnow: [
          'Criminal Code Proclamation No. 414/2004 prohibits domestic physical violence (Art. 564), FGM (Art. 565–566), sexual violence (Art. 620–628), and early marriage (Art. 648).',
          'Family laws protect custody, maintenance, and property rights—regional details vary across Ethiopia.',
        ],
        practicalGuidance: [
          'Know your key documents (kebele ID, marriage/birth certificates) and keep copies safely.',
          'Call EWLA (7711) for free orientation in Amharic, Afaan Oromoo, or Tigrinya.',
        ],
        ethiopianContext:
          'Ethiopia’s legal framework provides strong statutory protections, while EWLA and public university legal aid clinics help bridge access gaps across regions.',
        furtherSupport: ['EWLA Free Legal Aid: 7711', 'Tsigereda TCO: +251 97 401 2755'],
      },
      om: {
        title: 'Mirga Dhuunfaa fi Seeraa Hubachuu',
        subtitle: 'Walqixxummaa, nageenya qaamaa fi mirga maatii seera Itoophiyaa keessatti',
        simpleExplanation:
          'Seera Itoophiyaa jalatti dubartoonnii fi shamarran miidhaa irraa bilisa ta’uu, gaa’ela bilisaan filachuu, qabeenya walqixa qooddachuu fi haqa argachuuf mirga guutuu qabu.',
        importantToKnow: [
          'Seerri Yakkaa (414/2004) miidhaa gaa’elaa (564), kittaannaa (565–566), miidhaa saalaa (620–628) fi gaa’ela ijoollummaa (648) ni dhorka.',
          'Seerri maatii mirga hiikaa, qabeenyaa fi kunuunsa daa’immanii ni eega.',
        ],
        practicalGuidance: [
          'Waraqaa eenyummaa fi ragaalee barbaachisoo iddoo nagaatti qabadhaa.',
          'Gorsa seeraa bilisaa Afaan Oromoon argachuuf EWLA (7711) bilbilaa.',
        ],
        ethiopianContext:
          'Seerri Itoophiyaa mirga dubartootaa ni kabaja; EWLA (7711) Afaan Oromoo, Amaaraa fi Tigriffaan gorsa bilisaa ni kenna.',
        furtherSupport: ['EWLA: 7711', 'MoWSA: +251 11 551 7080'],
      },
    },
  },
  {
    id: 'medical-support',
    kind: 'category',
    order: 11,
    iconName: 'Stethoscope',
    accentTone: 'coral',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'UNFPA OSC & StepSafe Ethiopia',
    relatedServiceIds: ['gandhi-memorial-osc', 'adama-hospital-osc', 'dilla-hospital-osc', 'marie-stopes-8044'],
    content: {
      am: {
        title: 'የሕክምና ድጋፍ እንዴት ማግኘት ይቻላል?',
        subtitle: 'ሆስፒታሎች፣ አንድ ማዕከላት (OSC) እና የአምቡላንስ አገልግሎት',
        simpleExplanation:
          'ማንኛውንም የአካል ጉዳት ወይም ከጾታዊ ጥቃት በኋላ የሚያስፈልግ ሕክምናን በመንግሥት ሆስፒታሎች፣ በአንድ ማዕከላት እና በሥነ-ተዋልዶ ጤና ክሊኒኮች በምስጢር ማግኘት ይችላሉ።',
        importantToKnow: [
          'ለአስቸኳይ ሕክምና የፖሊስ ወረቀት መጠየቅ አያስፈልግም።',
          'ሴት ሐኪም ወይም ነርስ እንዲያዩዎት እና በግል ክፍል እንዲነጋገሩ መጠየቅ ይችላሉ።',
        ],
        practicalGuidance: [
          'በመግቢያ ላይ «ሚስጥራዊ የሕክምና ድጋፍ እፈልጋለሁ፤ በግል መነጋገር እችላለሁ?» ይበሉ።',
          'ከአደጋ በኋላ በ72 ሰዓት ውስጥ ከሆነ PEP እና የድንገተኛ መከላከያ ይጠይቁ።',
        ],
        ethiopianContext:
          'ጋንዲ መታሰቢያ ሆስፒታል (አዲስ አበባ)፣ አዳማ ሆስፒታል እና ዲላ ዩኒቨርሲቲ ሪፈራል ሆስፒታል የተቀናጀ የአንድ ማዕከል አገልግሎት አላቸው።',
        furtherSupport: ['አምቡላንስ: 907 / 939', 'ማሪ ስቶፕስ: 8044', 'ጋንዲ OSC: +251 91 972 1145'],
      },
      en: {
        title: 'Accessing Medical Support',
        subtitle: 'Public hospitals, One-Stop Centres, and confidential clinical care',
        simpleExplanation:
          'You can receive private physical treatment, reproductive healthcare, and emergency prevention medications at public hospitals, One-Stop Centres, and reproductive health clinics.',
        importantToKnow: [
          'Urgent medical treatment does not require a police letter first.',
          'You may request a private room and a female clinician when available.',
        ],
        practicalGuidance: [
          'Say quietly at triage: “I need confidential medical care and would like to speak privately.”',
          'If sexual assault happened within 72 hours, ask immediately about HIV PEP and emergency contraception.',
        ],
        ethiopianContext:
          'UNFPA-supported Hospital One-Stop Centres—including Gandhi Memorial Hospital (Addis Ababa), Adama Hospital, and Dilla University Referral Hospital—combine clinical care with counseling.',
        furtherSupport: ['Red Cross Ambulance: 907', 'Marie Stopes: 8044', 'Gandhi OSC: +251 91 972 1145'],
      },
      om: {
        title: 'Deeggarsa Yaalaa Argachuu',
        subtitle: 'Hospitaalota mootummaa, Giddugaloota Tokkichaa fi ambulaansii',
        simpleExplanation:
          'Yaala miidhaa qaamaa, fayyaa walhormaataa fi qoricha ittisa hatattamaa hospitaalota mootummaa fi Giddugaloota Tokkichaatti iccitiin argachuu dandeessu.',
        importantToKnow: [
          'Yaala hatattamaa argachuuf xalayaa poolisii hin barbaachisu.',
          'Kutaa dhuunfaa fi doktora dubartii gaafachuu dandeessu.',
        ],
        practicalGuidance: [
          'Yeroo seentan “Yaala fayyaa iccitii qabu barbaada; kophaa dubbachuu nan danda’aa?” jedhaa.',
          'Sa’aatii 72 keessatti yoo ta’e qoricha HIV (PEP) gaafadhaa.',
        ],
        ethiopianContext:
          'Hospitaalota Gaandii (Finfinnee), Adaamaa fi Diillaatti Giddugaloonni Tokkichaa yaala fi gorsa iddoo tokkotti kennu.',
        furtherSupport: ['Ambulaansii: 907 / 939', 'Marie Stopes: 8044', 'Gaandii OSC: +251 91 972 1145'],
      },
    },
  },
  {
    id: 'legal-support',
    kind: 'category',
    order: 12,
    iconName: 'Gavel',
    accentTone: 'purple',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'EWLA Official Directory',
    relatedServiceIds: ['ewla-hotline-7711', 'tsigereda-tco', 'unhcr-ethiopia-gbv'],
    content: {
      am: {
        title: 'የሕግ ድጋፍ እንዴት ማግኘት ይቻላል?',
        subtitle: 'ነጻ የሕግ ምክር፣ የፍርድ ቤት ሰነድ ዝግጅት እና የውክልና አገልግሎት',
        simpleExplanation:
          'የሕግ ድጋፍ ማለት ስለ መብትዎ መጠየቅ፣ ማመልከቻ ማዘጋጀት ወይም ጠበቃ ማግኘት ነው። ክስ ለመክፈት ሳይወስኑም መረጃ መጠየቅ ይችላሉ።',
        importantToKnow: [
          'EWLA (7711) በአማርኛ፣ በአፋን ኦሮሞ እና በትግርኛ ነጻ የሕግ ምክር ይሰጣል።',
          'የመንግሥት ዩኒቨርሲቲ የነጻ ሕግ ድጋፍ ማዕከላትም በብዙ ክልሎች አሉ።',
        ],
        practicalGuidance: [
          '7711 ደውለው በክልልዎ ያለውን የEWLA ቅርንጫፍ (አዳማ፣ ሀዋሳ፣ ባህር ዳር፣ ጋምቤላ፣ ድሬዳዋ ወዘተ) ይጠይቁ።',
          'ስደተኛ ከሆኑ UNHCR (+251 905 012 823) ነጻ የሕግ ድጋፍ ያገናኛል።',
        ],
        ethiopianContext:
          'የኢትዮጵያ የሕግ ባለሙያ ሴቶች ማኅበር (EWLA) ከአዲስ አበባ ዋና ቢሮ በተጨማሪ በ8 ክልላዊ ከተሞች ቅርንጫፎች አሉት።',
        furtherSupport: ['EWLA ነጻ መስመር: 7711', 'TCO: +251 97 401 2755', 'UNHCR: +251 905 012 823'],
      },
      en: {
        title: 'Accessing Legal Support',
        subtitle: 'Free legal counseling, petition drafting, and representation across Ethiopia',
        simpleExplanation:
          'Legal support helps you understand your rights, prepare court petitions, or obtain legal representation—without forcing you to open a lawsuit just for asking questions.',
        importantToKnow: [
          'EWLA’s toll-free line (7711) provides free orientation in Amharic, Afaan Oromoo, and Tigrinya.',
          'Refugees and asylum seekers can reach free legal aid via UNHCR (+251 905 012 823).',
        ],
        practicalGuidance: [
          'Call 7711 to ask about EWLA regional branches (Adama, Hawassa, Bahir Dar, Gambella, Assosa, Jigjiga, Semera, Dire Dawa).',
          'You can also ask about public university free legal aid clinics in your town.',
        ],
        ethiopianContext:
          'EWLA is Ethiopia’s longest-standing women’s legal aid network offering free legal counseling and court support for survivors and disadvantaged women.',
        furtherSupport: ['EWLA Free Hotline: 7711', 'Tsigereda TCO: +251 97 401 2755', 'UNHCR: +251 905 012 823'],
      },
      om: {
        title: 'Deeggarsa Seeraa Argachuu',
        subtitle: 'Gorsa seeraa bilisaa, qophii iyyannoo fi bakka bu’ummaa',
        simpleExplanation:
          'Deeggarsi seeraa osoo himannaa hin banin dura mirga keessan hubachuu, galmee qopheessuu fi gargaarsa abukaatoo argachuuf gargaara.',
        importantToKnow: [
          'Sararri bilisaa EWLA (7711) Afaan Oromoo, Amaaraa fi Tigriffaan ni hojjeta.',
          'Baqattoonni UNHCR (+251 905 012 823) bilbiluu dandeessu.',
        ],
        practicalGuidance: [
          '7711 bilbiluun damee EWLA naannoo keessanii (Adaamaa, Hawaasaa, Baahir Daar, Dirre Dhawaa fi kkf) gaafadhaa.',
        ],
        ethiopianContext:
          'EWLA n dhaabbata mirga dubartootaa Itoophiyaa keessatti gorsa seeraa bilisaa kennu dha.',
        furtherSupport: ['EWLA: 7711', 'TCO: +251 97 401 2755', 'UNHCR: +251 905 012 823'],
      },
    },
  },
  {
    id: 'psychological-support',
    kind: 'category',
    order: 13,
    iconName: 'Sparkles',
    accentTone: 'lavender',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'StepSafe Ethiopia & Alegnta / Setaweet',
    relatedServiceIds: ['alegnta-6388', 'mental-health-8335', 'unhcr-ethiopia-gbv'],
    content: {
      am: {
        title: 'የስነ-ልቦና ድጋፍ እንዴት ማግኘት ይቻላል?',
        subtitle: 'ሚስጥራዊ የምክር አገልግሎት፣ የጭንቀት እፎይታ እና የማዳመጥ ድጋፍ',
        simpleExplanation:
          'ከአስቸጋሪ ሁኔታ በኋላ ፍርሃት፣ ድንጋጤ፣ የእንቅልፍ ማጣት ወይም ሀዘን መሰማት የተለመደ ነው። የስነ-ልቦና ድጋፍ ያለ ፍርድ የሚያዳምጥ እና መረጋጋትን የሚረዳ ባለሙያ ማግኘት ነው።',
        importantToKnow: [
          'ከአለኝታ (6388) ወይም 8335 ጋር ለመነጋገር የሕክምና ወይም የፖሊስ ወረቀት አያስፈልግም።',
          'የሚመችዎትን ያህል ብቻ መናገር እና በማንኛውም ጊዜ ውይይቱን ማቆም ይችላሉ።',
        ],
        practicalGuidance: [
          'ጸጥታ እና ግላዊነት ባለበት ሰዓት 6388 ወይም 8335 (24 ሰዓት) ይደውሉ።',
        ],
        ethiopianContext:
          'በኢትዮጵያ የአለኝታ ብሔራዊ መስመር (6388) እና የ24 ሰዓት የአእምሮ ጤና መስመር (8335) ነጻ የስነ-ልቦና ድጋፍ ይሰጣሉ።',
        furtherSupport: ['አለኝታ: 6388', '24/7 አእምሮ ጤና: 8335'],
      },
      en: {
        title: 'Accessing Psychological Support',
        subtitle: 'Trauma-informed counseling and non-judgmental emotional care',
        simpleExplanation:
          'Feeling shocked, numb, anxious, angry, or unable to sleep after trauma is a normal response. Psychosocial counselors listen with empathy and help you feel grounded at your own pace.',
        importantToKnow: [
          'You do not need medical or police paperwork to call Alegnta (6388) or 8335.',
          'You decide how much to share and can pause or hang up anytime.',
        ],
        practicalGuidance: [
          'Call when you have a quiet, private moment: 6388 (Alegnta) or 8335 (24/7 Mental Health Line).',
        ],
        ethiopianContext:
          'Setaweet’s Alegnta hotline (6388) and Ethiopia’s 24/7 Mental Health Line (8335) offer free phone counseling without judgment.',
        furtherSupport: ['Alegnta GBV Hotline: 6388', 'Mental Health Line (24/7): 8335'],
      },
      om: {
        title: 'Deeggarsa Xiinsammuu Argachuu',
        subtitle: 'Gorsa miiraa fi tasgabbii sammuu bilisaa',
        simpleExplanation:
          'Erga miidhaan mudatee booda sodaan, dhiphinni ykn hirriba dhabuun ni uumama. Gorsaan xiinsammuu osoo hin murteessin isin dhaggeeffata.',
        importantToKnow: [
          '6388 ykn 8335 bilbiluuf xalayaa poolisii ykn hospitaalaa hin barbaachisu.',
          'Waan isinitti tolu qofa dubbachuu fi yeroo barbaaddanitti dhaabuu dandeessu.',
        ],
        practicalGuidance: [
          'Bakka tasgabbaa’aa irraa 6388 (Alegnta) ykn 8335 (24/7) bilbilaa.',
        ],
        ethiopianContext:
          'Itoophiyaa keessatti Alegnta (6388) fi sararri fayyaa sammuu 24/7 (8335) deeggarsa bilisaa ni kennu.',
        furtherSupport: ['Alegnta: 6388', 'Fayyaa Sammuu 24/7: 8335'],
      },
    },
  },
  {
    id: 'reporting-procedures',
    kind: 'category',
    order: 14,
    iconName: 'ClipboardList',
    accentTone: 'sage',
    readTimeMinutes: 4,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'National GBV Case Management Guidelines & EWLA',
    relatedServiceIds: ['gandhi-memorial-osc', 'ewla-hotline-7711', 'emergency-991-907-939'],
    content: {
      am: {
        title: 'የሪፖርት አቀራረብ ሂደቶችን መረዳት',
        subtitle: 'ሆስፒታል አንድ ማዕከል፣ ፖሊስ እና የሕግ ድጋፍ እንዴት እንደሚሰሩ',
        simpleExplanation:
          'ሪፖርት ማድረግ ማለት ወደ አንድ ተቋም መሄድ ብቻ አይደለም። በሆስፒታል አንድ ማዕከል፣ በፖሊስ የሴቶችና ሕጻናት ክፍል ወይም በEWLA በኩል በተለያየ መንገድ መጀመር ይችላሉ።',
        importantToKnow: [
          'በሆስፒታል አንድ ማዕከል (OSC) መጀመሪያ ሕክምና እና ምክር ይሰጣል፤ የፖሊስ ክስ መክፈት በእርስዎ ፈቃድ ይሆናል (ከሕጻናት ጉዳይ በስተቀር)።',
          'ፖሊስ ጣቢያ ሲሄዱ የሴቶችና ሕጻናት ጥበቃ ክፍልን መጠየቅ እና የመዝገብ ቁጥርዎን መያዝ ይችላሉ።',
        ],
        practicalGuidance: [
          'ከመሄድዎ በፊት ወደ ቤት መመለስ አደጋ ካለው መጀመሪያ 7711 (EWLA) ወይም AWSAD (+251 11 667 2290) ያማክሩ።',
          'የመዝገብ ቁጥሩን እና የኃላፊውን ስም/ስልክ ይጠይቁ።',
        ],
        ethiopianContext:
          'በኢትዮጵያ ብሔራዊ የGBV ጉዳይ አያያዝ መመሪያ መሠረት የአንድ ማዕከላት (ጋንዲ፣ አዳማ፣ ዲላ) ተጎጂዋ ተደጋጋሚ ጥያቄ እንዳይጠየቅ የተቀናጀ አገልግሎት ይሰጣሉ።',
        furtherSupport: ['EWLA: 7711', 'ጋንዲ OSC: +251 91 972 1145', 'ፖሊስ: 991'],
      },
      en: {
        title: 'Understanding Reporting Procedures',
        subtitle: 'What happens at One-Stop Centres, police units, and legal aid desks',
        simpleExplanation:
          'Reporting in Ethiopia has multiple entry points. You can start at a Hospital One-Stop Centre, a Police Women & Children Protection unit, or by calling EWLA (7711) to plan safely first.',
        importantToKnow: [
          'At an OSC, clinical care comes first; staff explain optional police/prosecutor linkage without forcing repeated storytelling.',
          'At a police station, ask for the Women & Children unit and request a file reference number.',
          'Note: Cases involving minors may trigger mandatory legal child-protection duties.',
        ],
        practicalGuidance: [
          'If reporting could risk retaliation at home, consult EWLA (7711) or AWSAD shelter (+251 11 667 2290) beforehand.',
          'Bring a trusted supporter if it helps you feel calm.',
        ],
        ethiopianContext:
          'Under Ethiopia’s National GBV Case Management Guidelines, One-Stop Centres reduce survivor trauma by coordinating health, counseling, and legal aid in one private space.',
        furtherSupport: ['EWLA Legal Aid: 7711', 'Gandhi OSC: +251 91 972 1145', 'Police: 991'],
      },
      om: {
        title: 'Adeemsa Gabaasaa Hubachuu',
        subtitle: 'Tajaajila Giddugala Tokkichaa (OSC), poolisii fi deeggarsa seeraa',
        simpleExplanation:
          'Itoophiyaa keessatti karaa adda addaan gabaasuun ni danda’ama: Giddugala Tokkichaa hospitaalaa, Kutaa Eegumsa Dubartootaa fi Daa’immanii Poolisii ykn EWLA (7711) bilbiluun.',
        importantToKnow: [
          'Giddugala Tokkichaatti dursa yaalli kennama; walitti hidhamiinsi poolisii fedhii keessaniin ta’a.',
          'Waajjira poolisiitti kutaa dubartootaa fi daa’immanii gaafadhaa, lakkoofsa galmee fudhadhaa.',
        ],
        practicalGuidance: [
          'Mana deebi’uun balaa yoo qabaate dura EWLA (7711) ykn AWSAD (+251 11 667 2290) mari’adhaa.',
        ],
        ethiopianContext:
          'Akka Qajeelfama Biyyaalessaa Itoophiyaatti Giddugaloonni Tokkichaa yaala, gorsa fi seera bakka tokkotti qindeessu.',
        furtherSupport: ['EWLA: 7711', 'Gaandii OSC: +251 91 972 1145', 'Poolisii: 991'],
      },
    },
  },
];
