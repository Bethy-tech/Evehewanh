import type { KnowledgeEntry } from '@/types';

/**
 * Verified Ethiopian Knowledge Base for Mimi RAG Assistant.
 * Every entry traces to verified Ethiopian law, national surveys (EDHS 2016),
 * UN agencies (UNFPA, UNICEF, UN Women, UNHCR), or verified national hotlines.
 * Never fabricates articles, organizations, or phone numbers.
 */
export const ETHIOPIAN_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: 'kb-rights-ethiopia',
    topic: 'rights',
    title: {
      am: 'በኢትዮጵያ የሴቶች ሕጋዊ መብቶች እና ጥበቃ (አዋጅ 414/2004)',
      en: 'Your Legal Rights & Protections in Ethiopia (Criminal Code 414/2004)',
      om: 'Mirgoota Seeraa fi Eegumsa Itoophiyaa Keessaa (Seera Yakkaa 414/2004)',
    },
    content: {
      am: 'የኢትዮጵያ የወንጀል ሕግ (አዋጅ ቁጥር 414/2004) በትዳር ወይም በጋራ ኑሮ ውስጥ የሚፈጸም የአካል ጥቃትን (አንቀጽ 564)፣ የሴት ልጅ ግርዛትን (አንቀጽ 565–566)፣ አስገድዶ መድፈር እና ጾታዊ ጥቃትን (አንቀጽ 620–628)፣ እንዲሁም የልጅ ወይም የግዳጅ ጋብቻን (አንቀጽ 648) በሕግ ይከለክላል። የቤተሰብ ጉዳዮች (ፍቺ፣ የልጆች አስተዳደግ እና ቀለብ) በፌዴራልና በክልል የቤተሰብ ሕጎች ይመራሉ። ነጻ እና ዝርዝር የሕግ ምክር ለማግኘት ወደ EWLA ነጻ መስመር 7711 መደወል ይችላሉ።',
      en: "Ethiopia's Criminal Code (Proclamation No. 414/2004) criminalizes domestic physical violence/inhumane treatment (Art. 564), FGM (Art. 565–566), rape and sexual violence (Art. 620–628), and early or forced marriage (Art. 648). Family matters like divorce, custody, and maintenance are governed by federal and regional family codes. For free legal advice tailored to your region, call EWLA's toll-free hotline 7711 (Amharic, Afaan Oromoo, Tigrinya).",
      om: 'Seerri Yakkaa Itoophiyaa (Labsii Lak. 414/2004) miidhaa qaamaa gaa’ela keessaa (Keewwata 564), kittaannaa dubartootaa (Keewwata 565–566), gudeeddii fi miidhaa saalaa (Keewwata 620–628), akkasumas gaa’ela dirqii ykn ijoollummaa (Keewwata 648) akka yakkaatti dhorka. Gorsa seeraa bilisaa naannoo keessaniitiif sarara bilbilaa EWLA 7711 (Afaan Amaaraa, Afaan Oromoo, Tigriffaan) bilbilaa.',
    },
    keywords: [
      'right', 'rights', 'law', 'legal', 'criminal code', '414', 'constitution', 'divorce', 'ewla', '7711',
      'መብት', 'ሕግ', 'ወንጀል', 'ፍቺ', 'ጥበቃ',
      'mirga', 'seera', 'yakka', 'hiikaa', 'abukaatoo',
    ],
    sourceName: 'Criminal Code of Ethiopia (Proclamation No. 414/2004) & EWLA',
    sourceUrl: 'https://ewla-et.org/',
    lastVerifiedDate: '2026-12-02',
    recommendedRoutes: [
      { labelKey: 'openLearnRights', route: '/learn/personal-rights' },
      { labelKey: 'openReport', route: '/(tabs)/report' },
    ],
  },
  {
    id: 'kb-how-to-report',
    topic: 'reporting',
    title: {
      am: 'ጾታዊ ወይም ቤተሰባዊ ጥቃትን በኢትዮጵያ እንዴት ሪፖርት ማድረግ ይቻላል?',
      en: 'How Reporting Gender-Based Violence Works in Ethiopia',
      om: 'Akkaataa Miidhaa Korniyaa Itoophiyaa Keessatti Gabaasuun Danda’amu',
    },
    content: {
      am: 'ሪፖርት ማድረግ አንድ መንገድ ብቻ አይደለም። መጀመሪያ የሕክምና እንክብካቤ መውሰድ፣ ከአለኝታ (6388) ወይም ከEWLA (7711) ጋር በምስጢር መነጋገር፣ ወይም ወደ ሆስፒታል አንድ ማዕከል (One-Stop Centre — ለምሳሌ በአዲስ አበባ ጋንዲ መታሰቢያ፣ አዳማ ወይም ዲላ ሆስፒታል) መሄድ ይችላሉ። አንድ ማዕከላት ሕክምናን፣ ምክርን እና የፖሊስ/ሕግ አገልግሎትን በአንድ ቦታ ያገናኛሉ። ሕክምና ወይም ምክር መውሰድ ለፖሊስ ክስ እንዲያቀርቡ አያስገድድዎትም (ሆኖም ሕጻናትን በሚመለከቱ ጉዳዮች ላይ ልዩ የሕግ ግዴታ ሊኖር ይችላል)።',
      en: 'Reporting in Ethiopia is not one single path. You can seek medical care or speak confidentially with Alegnta (6388) or EWLA (7711) before deciding on a police report. Hospital One-Stop Centres (such as Gandhi Memorial in Addis Ababa, Adama Hospital, and Dilla University Referral Hospital) provide medical treatment, counseling, and optional police/legal linkage under one roof. You can also report directly to a Police Women & Children Protection unit, or use SheCanReach’s guided prototype report tool to organize your support needs first.',
      om: 'Itoophiyaa keessatti gabaasuun karaa tokko qofa miti. Osoo poolisiitti hin himin dura yaala fayyaa fudhachuu, ykn Alegnta (6388) fi EWLA (7711) waliin iccitiin mari’achuu dandeessu. Giddugaloonni Tokkichaa Hospitaalaa (One-Stop Centres kan akka Gaandii Finfinnee, Adaamaa, fi Diillaa) yaala, gorsa fi walitti hidhamiinsa seeraa iddoo tokkotti kennu. Kutaan Eegumsa Dubartootaa fi Daa’immanii Poolisiis tajaajila kana ni kenna.',
    },
    keywords: [
      'report', 'reporting', 'police', 'one stop', 'one-stop', 'osc', 'file', 'process', 'after report',
      'ሪፖርት', 'ፖሊስ', 'ክስ', 'አንድ ማዕከል', 'ሂደት',
      'gabaasa', 'poolisii', 'himannaa', 'adeemsa', 'giddugala',
    ],
    sourceName: 'National GBV Case Management Guidelines & UNFPA Ethiopia',
    sourceUrl: 'https://ethiopia.unfpa.org/',
    lastVerifiedDate: '2026-12-02',
    recommendedRoutes: [
      { labelKey: 'openReport', route: '/(tabs)/report' },
      { labelKey: 'openLearnReporting', route: '/learn/reporting-procedures' },
    ],
  },
  {
    id: 'kb-medical-assistance',
    topic: 'medical',
    title: {
      am: 'የሕክምና እርዳታ የት እና እንዴት ማግኘት ይቻላል?',
      en: 'Where to Get Confidential Medical Assistance',
      om: 'Deeggarsa Yaalaa Iccitii Qabu Eessaa Argachuu Dandeessu',
    },
    content: {
      am: 'ለአካል ጉዳት ወይም ከጾታዊ ጥቃት በኋላ የሚሰጥ አፋጣኝ ሕክምናን (በተለይ በ72 ሰዓት ውስጥ የHIV መከላከያ መድኃኒት PEP እና የድንገተኛ የእርግዝና መከላከያን ጨምሮ) በመንግሥት ሆስፒታሎች እና በሆስፒታል አንድ ማዕከላት ማግኘት ይቻላል። አፋጣኝ የአምቡላንስ እርዳታ ከፈለጉ 907 (ቀይ መስቀል) ወይም 939 (አዲስ አበባ) ይደውሉ። ለሥነ-ተዋልዶ ጤና ምክር እና ክሊኒክ መረጃ ወደ ማሪ ስቶፕስ 8044 በነጻ መደወል ይችላሉ።',
      en: 'Confidential medical care—including injury treatment and time-sensitive care after sexual assault such as HIV post-exposure prophylaxis (PEP) and emergency contraception within 72 hours—is available at public hospitals and Hospital One-Stop Centres (e.g., Gandhi Memorial in Addis Ababa, Adama Hospital, Dilla University Referral Hospital). You do not need a police letter first to receive urgent medical treatment. For ambulance transport dial 907 (Red Cross) or 939 (Addis Ababa); for reproductive health clinic guidance call 8044 (Marie Stopes, toll-free).',
      om: 'Yaalli fayyaa iccitii qabu—miidhaa qaamaa fi yaala yeroo gabaabaa keessatti kennamu (akka qoricha ittisa HIV/PEP sa’aatii 72 keessatti fi ittisa ulfaa hatattamaa)—hospitaalota mootummaa fi Giddugaloota Tokkichaatti (Gaandii Finfinnee, Adaamaa, Diillaa) ni kennama. Yaala hatattamaa argachuuf xalayaa poolisii hin barbaachisu. Ambulaansiif 907 ykn 939, gorsa fayyaa walhormaataaf 8044 (Marie Stopes) bilisaa bilbilaa.',
    },
    keywords: [
      'medical', 'doctor', 'hospital', 'clinic', 'health', 'pep', '72', 'injury', 'ambulance', '8044', '907', 'gandhi', 'adama', 'dilla',
      'ሕክምና', 'ሆስፒታል', 'ሐኪም', 'ክሊኒክ', 'አምቡላንስ', 'ጉዳት',
      'yaala', 'hospitaala', 'doktora', 'fayyaa', 'ambulaansii',
    ],
    sourceName: 'Ministry of Health / UNFPA OSC & StepSafe Ethiopia',
    sourceUrl: 'https://www.stepsafe.org/get-help',
    lastVerifiedDate: '2026-12-02',
    recommendedRoutes: [
      { labelKey: 'openLearnMedical', route: '/learn/medical-support' },
      { labelKey: 'openReport', route: '/(tabs)/report' },
    ],
  },
  {
    id: 'kb-what-happens-after-report',
    topic: 'reporting',
    title: {
      am: 'ሪፖርት ካደረጉ በኋላ ምን ይሆናል?',
      en: 'What Happens After You Seek Help or Report',
      om: 'Erga Gabaasanii Booda Maaltu Ta’a?',
    },
    content: {
      am: 'በSheCanReach መተግበሪያ ውስጥ የሚያስገቡት ሪፖርት በዚህ ስልክ ላይ ብቻ የሚቀመጥ የሙከራ መዝገብ ነው—በራሱ ወደ ፖሊስ ወይም ሆስፒታል አይላክም። በእውነተኛ የድጋፍ ማዕከል (እንደ 6388፣ 7711 ወይም ሆስፒታል አንድ ማዕከል) ሲገናኙ ግን፦ 1) ደህንነትዎ እና አፋጣኝ የሕክምና ፍላጎትዎ ይቀድማል፣ 2) ባለሙያው ምን ዓይነት ድጋፍ (ሕክምና፣ መጠለያ፣ ምክር ወይም ሕጋዊ እርምጃ) እንደሚፈልጉ ይጠይቅዎታል፣ 3) ያለ እርስዎ ፈቃድ ወደ ሌላ ድርጅት አይተላለፍም (ሕጻናትን ከሚመለከቱ የሕግ ግዴታዎች በስተቀር)።',
      en: 'Important distinction: Reports submitted inside this SheCanReach prototype stay locally on your device to help you organize your needs—they are NOT automatically transmitted to Ethiopian police or hospitals. When you contact a real service (such as Alegnta 6388, EWLA 7711, AWSAD, or a Hospital One-Stop Centre): (1) immediate physical safety and medical stabilization come first; (2) staff explain free available options and ask what support you consent to; (3) if you open a formal police file, police record a statement and issue or coordinate medical documentation.',
      om: 'Garaagarummaa barbaachisaa: Gabaasni appii SheCanReach kana keessatti galchitan bilbila keessan qofa irratti akka ragaatti taa’a malee ofumaan gara poolisii ykn hospitaalaa hin ergamu. Yeroo dhaabbata dhugaa (6388, 7711, AWSAD ykn One-Stop Centre) qunnamtan garuu: 1) nageenyaa fi yaalli dursa argata; 2) tajaajilawwan bilisaa jiran isiniif ibsamu; 3) fedhii keessan malee gara kutaa biraatti hin dabarfamtan.',
    },
    keywords: [
      'after', 'happens', 'next', 'status', 'follow up', 'submitted',
      'በኋላ', 'ቀጥሎ', 'ሁኔታ', 'ሪፖርት ካደረግኩ',
      'booda', 'itti aansee', 'maaltu ta’a',
    ],
    sourceName: 'SheCanReach & National GBV Case Management Guidelines',
    sourceUrl: 'https://ethiopia.unfpa.org/',
    lastVerifiedDate: '2026-12-02',
    recommendedRoutes: [
      { labelKey: 'openProfile', route: '/(tabs)/profile' },
      { labelKey: 'openLearnReporting', route: '/learn/reporting-procedures' },
    ],
  },
  {
    id: 'kb-anonymous-support',
    topic: 'anonymous_support',
    title: {
      am: 'ማንነቴን ሳልገልጽ ድጋፍ ማግኘት እችላለሁ?',
      en: 'Can I Access Support Anonymously?',
      om: 'Eenyummaa Koo Osoo Hin Ibsin Deeggarsa Argachuu Nan Danda’aa?',
    },
    content: {
      am: 'አዎ። በSheCanReach መተግበሪያ ውስጥ በግል መለያ (ለምሳሌ User #4821) ኢሜይል ወይም ስልክ ቁጥር ሳይሰጡ መረጃ ማንበብና ሚሚን መጠየቅ ይችላሉ። እንዲሁም ወደ አለኝታ (6388)፣ 8335 ወይም EWLA (7711) ሲደውሉ መጀመሪያ ስምዎን ሳይናገሩ ስለ አማራጮችዎ እና ስለ ሚስጥራዊነት ገደቦች መጠየቅ ይችላሉ። የሆስፒታል ሕክምና ወይም የመጠለያ ምዝገባ ሲጀመር ግን ተቋማቱ መሰረታዊ የምዝገባ መረጃ ሊጠይቁ ይችላሉ።',
      en: 'Yes. Inside SheCanReach you can browse all lessons, ask Mimi questions, and organize support preferences using an anonymous local profile (like User #4821) without an email or phone number. When calling national helplines such as Alegnta (6388), Mental Health Line (8335), or EWLA (7711), you can ask general questions and confirm confidentiality boundaries before sharing your full name. Note that in-person hospital intake, shelter admission, or formal court filings typically require basic identification.',
      om: 'Eeyyee. Appii SheCanReach keessatti lakkoofsa iccitii dhuunfaa (akka User #4821) fayyadamuun email ykn lakkoofsa bilbilaa osoo hin kennin barnoota dubbisuu fi Mimi gaafachuu dandeessu. Bilbila gorsaa akka Alegnta (6388), 8335 ykn EWLA (7711) irrattis dursa maqaa keessan osoo hin himin gaaffii waliigalaa gaafachuu dandeessu.',
    },
    keywords: [
      'anonymous', 'private', 'privacy', 'without name', 'secret', 'confidential', 'pin',
      'ማንነት', 'ሚስጥር', 'በግል', 'ስም ሳልሰጥ',
      'iccitii', 'maqaa malee', 'dhuunfaa',
    ],
    sourceName: 'SheCanReach Privacy Architecture & Helpline Guidance',
    sourceUrl: 'https://www.stepsafe.org/get-help',
    lastVerifiedDate: '2026-12-02',
    recommendedRoutes: [
      { labelKey: 'openProfile', route: '/(tabs)/profile' },
    ],
  },
  {
    id: 'kb-not-sure-what-to-do',
    topic: 'psychosocial',
    title: {
      am: 'ምን ማድረግ እንዳለብኝ አላውቅም — ከየት ልጀምር?',
      en: "I Don't Know What to Do — Gentle First Steps",
      om: 'Maal Akka Godhu Hin Beeku — Tarkaanfii Jalqabaa Tasgabbaa’aa',
    },
    content: {
      am: 'ሁሉንም ነገር አሁን መወሰን አይጠበቅብዎትም፣ ጥፋተኛም አይደሉም። በሦስት ቀላል እርምጃዎች መጀመር ይችላሉ፦ 1) አሁን የአካል አደጋ ካለ ወደ ደህንነቱ የተጠበቀ ቦታ ይሂዱ ወይም 991 / 907 ይደውሉ። 2) በነጻና ያለ ፍርድ የሚያዳምጥ ሰው ከፈለጉ ወደ አለኝታ (6388) ወይም 8335 ይደውሉ። 3) የትኛውን ድጋፍ እንደሚፈልጉ ቀስ ብለው ለመለየት በSheCanReach ውስጥ «ሪፖርት እና ድጋፍ» ወይም «ተማር» ክፍሎችን ይመልከቱ።',
      en: "It is completely okay not to have everything figured out, and whatever happened is not your fault. You can take one small step at your own pace: (1) Check your immediate physical safety—if you are in danger right now, call 991 (Police) or 907 (Ambulance). (2) To talk calmly without judgment or pressure to file a police case, call Alegnta (6388) or the 24/7 line (8335). (3) Use the 'Learn & Understand' lessons or the step-by-step support guide here whenever you feel ready.",
      om: 'Waan hunda amma murteessuun isinirra hin jiru; badiin keessanis miti. Suuta tarkaanfii tokko fudhachuu dandeessu: 1) Nageenya qaamaa ammaa mirkaneessaa—balaa irra yoo jiraattan 991 ykn 907 bilbilaa. 2) Namni osoo hin murteessin isin dhaggeeffatu yoo barbaaddan Alegnta (6388) ykn 8335 bilbilaa. 3) Appii kana keessatti kutaa «Baradhu» ykn «Gabaasi» ilaaluun filannoowwan jiran tasgabbiin ilaalaa.',
    },
    keywords: [
      'dont know', "don't know", 'confused', 'scared', 'help me', 'guide', 'start', 'unsure', 'afraid',
      'አላውቅም', 'ምራኝ', 'ከየት', 'ፈራሁ', 'እርዳኝ',
      'hin beeku', 'na gargaari', 'sodaadhe', 'qajeelchi',
    ],
    sourceName: 'SheCanReach Survivor-Centred Guidance & Alegnta 6388',
    sourceUrl: 'https://www.stepsafe.org/get-help',
    lastVerifiedDate: '2026-12-02',
    recommendedRoutes: [
      { labelKey: 'openLearnGbv', route: '/learn/understanding-gbv' },
      { labelKey: 'openReport', route: '/(tabs)/report' },
    ],
  },
  {
    id: 'kb-shelter-protection',
    topic: 'safety_planning',
    title: {
      am: 'ደህንነቱ የተጠበቀ መጠለያ እና የቤት ውስጥ ጥቃት ደህንነት',
      en: 'Safe Accommodation (AWSAD Shelters) & Personal Safety',
      om: 'Bakka Eegumsaa Nagaa (AWSAD) fi Karoora Nageenyaa',
    },
    content: {
      am: 'ከቤት ውስጥ ጥቃት ወይም ከአደጋ ለመራቅ ጊዜያዊ ደህንነቱ የተጠበቀ መጠለያ ከፈለጉ፣ AWSAD በአዲስ አበባ፣ አዳማ፣ ሀዋሳ፣ ደሴ፣ ደብረ ብርሃን፣ ወልድያ እና ሰመራ አካባቢዎች መጠለያዎችን እና አጋር አገልግሎቶችን ያስተባብራል (+251 11 667 2290)። ለተጠለሉ ሴቶች ደህንነት ሲባል የመጠለያ ቤቶች ትክክለኛ አድራሻ በይፋ አይገለጽም። ስልክዎ ከሌላ ሰው ጋር የሚጋሩ ከሆነ Quick Exit (ፈጣን መውጫ) ወይም በማያ ገጹ ላይ ሁለት ጊዜ በፍጥነት መንካት ወደ መደበኛ የአየር ሁኔታ ገጽ ይቀይረዋል።',
      en: 'If returning home feels unsafe, AWSAD (+251 11 667 2290) coordinates safe houses, medical care, counseling, and vocational training across Addis Ababa, Adama, Hawassa, Dessie, Debre Birhan, Woldiya, and Semera. Exact shelter street addresses are kept confidential for resident safety. If you share a phone, remember Quick Exit (button or quick double-tap anywhere) switches the screen to a weather view, though it cannot erase device-level monitoring software.',
      om: 'Mana deebi’uun balaa yoo qabaate, dhaabbanni AWSAD (+251 11 667 2290) Finfinnee, Adaamaa, Hawaasaa, Dassee, Dabra Birhaan, Waldiyaa fi Samaraatti iddoo eegumsaa fi deeggarsa ni qindeessa. Nageenya jiraattotaaf teessoon mana eegumsaa iccitiin qabama. Bilbila nama biroo waliin fayyadamtan yoo ta’e, «Ba’iinsa Saffisaa» ykn iskiriinii si’a lama tuquun gara fuula haala qilleensaatti isin geessa.',
    },
    keywords: [
      'shelter', 'safe house', 'accommodation', 'awsad', 'leave', 'husband', 'home', 'stay',
      'መጠለያ', 'ቤት', 'ባል', 'ደህንነት',
      'mana eegumsaa', 'bakka nagaa', 'awsad', 'abbaa manaa',
    ],
    sourceName: 'AWSAD & Safeguarding Support Hub',
    sourceUrl: 'https://www.awsadethiopia.org',
    lastVerifiedDate: '2026-12-02',
    recommendedRoutes: [
      { labelKey: 'openLearnSafety', route: '/learn/personal-rights' },
    ],
  },
  {
    id: 'kb-digital-online-abuse',
    topic: 'digital_safety',
    title: {
      am: 'የኦንላይን ትንኮሳ እና የዲጂታል ደህንነት',
      en: 'Online Harassment, Blackmail & Digital Safety',
      om: 'Rakkina Toora Interneetii fi Nageenya Dijitaalaa',
    },
    content: {
      am: 'ያለ ፈቃድ ፎቶ ወይም ቪዲዮ ማጋራት፣ ማስፈራራት፣ ወይም በማኅበራዊ ሚዲያ መከታተል በኢትዮጵያ የጥቃት አይነት ነው። ማስረጃ (ስክሪንሾት) ማስቀመጥ የሕግ እርምጃ ለመውሰድ ሊረዳ ይችላል፣ ሆኖም ስልክዎ የሚፈተሽ ከሆነ በራስዎ ደህንነት ላይ አደጋ እንዳያስከትል በጥንቃቄ ያስቡ። የሕግ ምክር ለማግኘት ወደ 7711 (EWLA) ይደውሉ።',
      en: 'Sharing intimate images without consent, online threats, impersonation, or digital stalking are forms of violence. Preserving screenshots safely can help if you seek legal advice via EWLA (7711), but prioritize physical safety if someone monitors your phone. Use strong passwords, turn off location sharing in social apps, and review who has access to your accounts.',
      om: 'Suuraa ykn viidiyoo hayyama malee qooduun, doorsisuun ykn toora interneetiitiin hordofuun miidhaa korniyaa ti. Ragaa (screenshot) of eeggannoon qabachuun yoo deeggarsa seeraa EWLA (7711) gaafattan gargaaruu danda’a; garuu namni bilbila keessan to’atu yoo jiraate nageenya keessan dursa kennaa.',
    },
    keywords: [
      'online', 'internet', 'telegram', 'tiktok', 'facebook', 'photo', 'blackmail', 'digital', 'harassment',
      'ኦንላይን', 'ኢንተርኔት', 'ፎቶ', 'ስልክ', 'ማስፈራራት',
      'interneetii', 'suuraa', 'bilbila', 'doorsisa', 'dijitaalaa',
    ],
    sourceName: 'SheCanReach Digital Safety & EWLA',
    sourceUrl: 'https://ewla-et.org/',
    lastVerifiedDate: '2026-12-02',
    recommendedRoutes: [
      { labelKey: 'openLearnDigital', route: '/learn/digital-abuse' },
    ],
  },
];
