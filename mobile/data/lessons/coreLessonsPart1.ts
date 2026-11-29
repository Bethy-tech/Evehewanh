import type { Lesson } from '@/types';

export const CORE_LESSONS_PART_1: Lesson[] = [
  {
    id: 'understanding-gbv',
    kind: 'category',
    order: 1,
    iconName: 'ShieldAlert',
    accentTone: 'purple',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'EDHS 2016 & UN Women Ethiopia',
    relatedServiceIds: ['alegnta-6388', 'ewla-hotline-7711', 'gandhi-memorial-osc'],
    content: {
      am: {
        title: 'ጾታዊ እና ጾታ-ተኮር ጥቃትን (GBV) መረዳት',
        subtitle: 'ጥቃት ምን ማለት እንደሆነ እና የተለያዩ መልኮቹን መለየት',
        simpleExplanation:
          'ጾታ-ተኮር ጥቃት (GBV) በአንድ ሰው ጾታ ወይም ያልተመጣጠነ ኃይል ምክንያት የሚፈጸም ማንኛውም አካላዊ፣ ጾታዊ፣ ስነ-ልቦናዊ ወይም ኢኮኖሚያዊ ጉዳት ነው። ያለ ፈቃድ የሚደረግ ማንኛውም ማስገደድ፣ መደብደብ፣ ማስፈራራት ወይም መብት መከልከል ጥቃት ነው።',
        importantToKnow: [
          'ጥቃት የአካል ጉዳት ብቻ አይደለም፤ ስድብ፣ ማግለል፣ ገንዘብ መከልከል እና በኦንላይን ማስፈራራትም ጥቃት ናቸው።',
          'የተፈጸመው በባል፣ በቤተሰብ አባል፣ በጓደኛ ወይም በሥራ አለቃ ቢሆንም ጥፋቱ የተጎጂዋ አይደለም።',
          'ድጋፍ ለማግኘት የፖሊስ ክስ መክፈት ግዴታ አይደለም።',
        ],
        practicalGuidance: [
          'የደህንነት ስጋት ሲሰማዎት ወደ ታማኝ ሰው ወይም ደህንነቱ የተጠበቀ ቦታ ይጠጉ።',
          'ማንነትዎን ሳይገልጹ ለመነጋገር አለኝታ (6388) ወይም 8335 ይደውሉ።',
          'በራስዎ ፍጥነት የሕክምና፣ የሕግ ወይም የምክር አማራጮችን ይመልከቱ።',
        ],
        ethiopianContext:
          'በ2016 የኢትዮጵያ የስነ-ሕዝብና ጤና ጥናት (EDHS) መሠረት እድሜያቸው ከ15–49 ከሆኑ ሴቶች መካከል 23% የአካል ጥቃት፣ 10% ጾታዊ ጥቃት፣ እንዲሁም 34% ያገቡ ሴቶች የትዳር አጋር ጥቃት አጋጥሟቸዋል፤ 66.3% ያህሉ ግን ለማንም አልተናገሩም።',
        furtherSupport: [
          'አለኝታ ብሔራዊ መስመር፦ 6388 (ነጻ)',
          'EWLA ነጻ የሕግ ድጋፍ፦ 7711',
          '24/7 የአእምሮ ጤና መስመር፦ 8335',
        ],
      },
      en: {
        title: 'Understanding Gender-Based Violence (GBV)',
        subtitle: 'Recognizing physical, sexual, emotional, economic, and harmful practices',
        simpleExplanation:
          'Gender-based violence (GBV) is any harm directed at a person because of their gender or unequal power. It includes physical harm, unwanted sexual acts, emotional humiliation or control, blocking access to money or school, and harmful practices like child marriage or FGM.',
        importantToKnow: [
          'Violence does not have to leave physical marks—threats, isolation, and financial control also count.',
          'Harm caused by a husband, relative, teacher, or employer is never the survivor’s fault.',
          'You can seek medical care or counseling without being forced to report to the police.',
        ],
        practicalGuidance: [
          'Prioritize immediate physical safety first.',
          'Talk safely with someone you trust or call Alegnta (6388) without pressure.',
          'Explore medical, legal, and shelter options at your own pace.',
        ],
        ethiopianContext:
          'According to the 2016 Ethiopia Demographic and Health Survey (EDHS) and UN Women analysis, 23% of Ethiopian women aged 15–49 experienced physical violence since age 15, 10% experienced sexual violence, and 34% of ever-married women experienced spousal violence—yet 66.3% never sought help or told anyone.',
        furtherSupport: [
          'Alegnta GBV Hotline: 6388 (Toll-free)',
          'EWLA Free Legal Aid: 7711 (Toll-free)',
          '24/7 Mental Health Line: 8335',
        ],
      },
      om: {
        title: 'Miidhaa Korniyaa Irratti Hundaa’e (GBV) Hubachuu',
        subtitle: 'Hiikaa fi gosoota miidhaa qaamaa, saalaa, xiinsammuu fi dinagdee',
        simpleExplanation:
          'Miidhaan korniyaa irratti hundaa’e (GBV) saala ykn wal-caalmaa humnaa irratti hundaa’uun miidhaa qaamaa, saalaa, xiinsammuu ykn dinagdee nama irra gahuudha. Hayyama malee dirqisiisuun, rukutuun, doorsisuun ykn mirga dhorkuun hundi miidhaa dha.',
        importantToKnow: [
          'Miidhaan mallattoo qaamaa qofa miti; arrabsoo, kophaa baasuu, maallaqa dhorkuu fi doorsisni interneetii miidhaa dha.',
          'Yoo abbaa manaa, fira ykn hogganaan raawwates badiin kan miidhamtuu miti.',
          'Yaala ykn gorsa argachuuf poolisiitti himachuun dirqama miti.',
        ],
        practicalGuidance: [
          'Dursa nageenya qaamaa keessanii mirkaneessaa.',
          'Nama amantan waliin haasa’aa ykn Alegnta (6388) iccitiin bilbilaa.',
          'Filannoo yaalaa, seeraa fi eegumsaa suuta qoradhaa.',
        ],
        ethiopianContext:
          'Akka qorannoo EDHS 2016 fi UN Women Itoophiyaatti, dubartoota umriin 15–49 keessaa %23 miidhaa qaamaa, %10 miidhaa saalaa, fi dubartoota heeruman keessaa %34 miidhaa abbaa manaa arganiiru; garuu %66.3 eenyuttis hin himne.',
        furtherSupport: [
          'Sarara Alegnta: 6388 (Bilisa)',
          'Deeggarsa Seeraa EWLA: 7711 (Bilisa)',
          'Fayyaa Sammuu 24/7: 8335',
        ],
      },
    },
  },
  {
    id: 'sexual-violence',
    kind: 'category',
    order: 2,
    iconName: 'HeartHandshake',
    accentTone: 'coral',
    readTimeMinutes: 4,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'Criminal Code 414/2004 & UNFPA Ethiopia OSC Guidelines',
    relatedServiceIds: ['gandhi-memorial-osc', 'adama-hospital-osc', 'alegnta-6388', 'marie-stopes-8044'],
    content: {
      am: {
        title: 'ጾታዊ ጥቃት',
        subtitle: 'አፋጣኝ የሕክምና እንክብካቤ፣ የ72 ሰዓት ጊዜ እና መብቶችዎ',
        simpleExplanation:
          'ጾታዊ ጥቃት ያለ ግልጽ እና ነጻ ፈቃድ የሚፈጸም ማንኛውም ጾታዊ ድርጊት ነው (አስገድዶ መድፈር፣ ያለ ፈቃድ መንካት ወይም በማስፈራራት/በስካር ሁኔታ ማስገደድን ይጨምራል)።',
        importantToKnow: [
          'በ72 ሰዓት ውስጥ ወደ ሆስፒታል ወይም አንድ ማዕከል (One-Stop Centre) መሄድ HIVን ለመከላከል (PEP) እና ድንገተኛ እርግዝናን ለመከላከል በጣም አስፈላጊ ነው።',
          'ለሕክምና መሄድ የፖሊስ ክስ እንዲከፍቱ አያስገድድዎትም።',
          'ጥፋቱ የፈጻሚው እንጂ የእርስዎ ወይም የለበሱት ልብስ አይደለም።',
        ],
        practicalGuidance: [
          'ከተቻለ ሳይታጠቡ ወይም ልብስ ሳይቀይሩ በአቅራቢያዎ ወዳለ የሆስፒታል አንድ ማዕከል ይሂዱ (ከታጠቡም እንኳ አሁንም የሕክምና እርዳታ ማግኘት ይችላሉ)።',
          'የድንገተኛ የሕክምና መከላከያ መድኃኒቶችን ከሐኪም ይጠይቁ።',
          'ስነ-ልቦናዊ ድጋፍ ለማግኘት 6388 (አለኝታ) ይደውሉ።',
        ],
        ethiopianContext:
          'የኢትዮጵያ የወንጀል ሕግ (አዋጅ 414/2004 አንቀጽ 620–628) አስገድዶ መድፈርን እና ጾታዊ ጥቃትን በጥብቅ ይቀጣል። በጋንዲ መታሰቢያ (አዲስ አበባ)፣ አዳማ እና ዲላ ሆስፒታሎች የአንድ ማዕከል አገልግሎት ይሰጣል።',
        furtherSupport: [
          'ጋንዲ መታሰቢያ ሆስፒታል አንድ ማዕከል (+251 91 972 1145)',
          'ማሪ ስቶፕስ 8044 • ቀይ መስቀል አምቡላንስ 907',
          'አለኝታ 6388 • EWLA 7711',
        ],
      },
      en: {
        title: 'Sexual Violence',
        subtitle: 'Time-sensitive medical care (72-hour window) and survivor rights',
        simpleExplanation:
          'Sexual violence is any sexual act attempted or committed without clear, free consent—including rape, forced sexual touching, or coercion using threats, power, or when someone cannot consent.',
        importantToKnow: [
          'Reaching a hospital or One-Stop Centre within 72 hours allows access to HIV post-exposure prophylaxis (PEP) and emergency contraception.',
          'You can receive urgent medical treatment without filing a police report first.',
          'Sexual violence is never caused by what you wore, where you walked, or staying silent.',
        ],
        practicalGuidance: [
          'Go to a Hospital One-Stop Centre or public hospital emergency desk as soon as possible—even if more than 72 hours have passed, medical care still helps.',
          'Tell the nurse discreetly: “I need confidential medical care and want to speak privately.”',
          'Call Alegnta (6388) whenever you want calm emotional support.',
        ],
        ethiopianContext:
          'Ethiopia’s Criminal Code (Proclamation No. 414/2004, Articles 620–628) criminalizes rape and sexual assault. Hospital One-Stop Centres at Gandhi Memorial (Addis Ababa), Adama Hospital, and Dilla University Referral Hospital offer integrated medical and counseling care.',
        furtherSupport: [
          'Gandhi Memorial OSC (+251 91 972 1145) & Public Hospitals',
          'Marie Stopes 8044 • Red Cross Ambulance 907',
          'Alegnta 6388 • EWLA 7711',
        ],
      },
      om: {
        title: 'Miidhaa Saalaa',
        subtitle: 'Yaala yeroo gabaabaa (sa’aatii 72 keessaa) fi mirga keessan',
        simpleExplanation:
          'Miidhaan saalaa gocha saalaa hayyama bilisaa malee humnaan, doorsisaan ykn gowwoomsaan raawwatamu kamiyyuu dha.',
        importantToKnow: [
          'Sa’aatii 72 keessatti hospitaala ykn Giddugala Tokkichaa (One-Stop Centre) deemuun qoricha ittisa HIV (PEP) fi ittisa ulfaa hatattamaa argachuuf murteessaa dha.',
          'Yaala argachuuf jalqaba poolisiitti himachuun dirqama miti.',
          'Badiin kan miidhaa raawwatee malee kan keessan miti.',
        ],
        practicalGuidance: [
          'Dafaa gara Giddugala Tokkichaa hospitaalaa ykn kutaa yaala hatattamaa deemaa.',
          'Narsii ykn doktoraan iccitiidhaan dubbachuu akka barbaaddan himaa.',
          'Gorsa xiinsammuuf Alegnta (6388) bilbilaa.',
        ],
        ethiopianContext:
          'Seerri Yakkaa Itoophiyaa (Labsii 414/2004 Keewwata 620–628) gudeeddii fi miidhaa saalaa ni adaba. Hospitaalota Gaandii (Finfinnee), Adaamaa fi Diillaatti tajaajilli Giddugala Tokkichaa ni jira.',
        furtherSupport: [
          'Giddugala Tokkichaa Gaandii (+251 91 972 1145)',
          'Marie Stopes 8044 • Ambulaansii 907',
          'Alegnta 6388 • EWLA 7711',
        ],
      },
    },
  },
  {
    id: 'domestic-violence',
    kind: 'category',
    order: 3,
    iconName: 'Home',
    accentTone: 'purple',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'Criminal Code Art. 564 & AWSAD / EDHS 2016',
    relatedServiceIds: ['awsad-shelters', 'ewla-hotline-7711', 'alegnta-6388'],
    content: {
      am: {
        title: 'የቤት ውስጥ ጥቃት',
        subtitle: 'በትዳር ወይም በቤተሰብ ውስጥ የሚፈጸም ጥቃት እና የጥበቃ መንገዶች',
        simpleExplanation:
          'የቤት ውስጥ ጥቃት በባል፣ በአጋር ወይም በቤተሰብ አባል የሚፈጸም አካላዊ፣ ስነ-ልቦናዊ፣ ጾታዊ ወይም ኢኮኖሚያዊ ጥቃት ነው። ጋብቻ ለጥቃት ፈቃድ አይሰጥም።',
        importantToKnow: [
          'በትዳር ውስጥ የሚፈጸም የአካል ጥቃት በኢትዮጵያ ሕግ (አንቀጽ 564) ወንጀል ነው።',
          'የቤተሰብ «ሚስጥር» በሚል ጉዳትን መሸፈን አደጋን ሊያባብስ ይችላል።',
          'ጊዜያዊ ደህንነቱ የተጠበቀ መጠለያ (እንደ AWSAD) አለ።',
        ],
        practicalGuidance: [
          'ግጭት ሲከሰት ከወጥ ቤት ወይም ሹል ነገር ካለበት ክፍል ወጥተው ወደ መውጫ በር ይጠጉ።',
          'አስፈላጊ ቁሳቁሶችን እና መታወቂያን በሚታመን ሰው ጋር ማስቀመጥ የደህንነት እቅድ አካል ሊሆን ይችላል።',
          'ለመጠለያ ማማከር +251 11 667 2290 (AWSAD) ወይም ለሕግ ምክር 7711 (EWLA) ይደውሉ።',
        ],
        ethiopianContext:
          'በEDHS 2016 ጥናት መሠረት 34% ያገቡ የኢትዮጵያ ሴቶች የትዳር አጋር ጥቃት ደርሶባቸዋል። የወንጀል ሕግ አንቀጽ 564 በጋብቻ ወይም በጋራ ኑሮ ውስጥ የሚደርስ የአካል ጥቃትን ይከለክላል።',
        furtherSupport: [
          'AWSAD መጠለያ እና ድጋፍ: +251 11 667 2290',
          'EWLA ነጻ የሕግ ምክር (ፍቺ፣ ቀለብ፣ ጥበቃ): 7711',
          'አለኝታ 6388',
        ],
      },
      en: {
        title: 'Domestic Violence',
        subtitle: 'Harm within marriage, relationships, or family and safe shelter options',
        simpleExplanation:
          'Domestic violence is a pattern of physical, emotional, sexual, or financial harm by a spouse, partner, or family member. Marriage never gives anyone the right to hurt or control you.',
        importantToKnow: [
          'Physical violence or inhumane treatment within marriage/cohabitation is a crime under Ethiopia’s Criminal Code (Article 564).',
          'Controlling money, locking doors, or isolating you from relatives are also warning signs.',
          'Safe sanctuaries exist if going home puts you or your children at risk.',
        ],
        practicalGuidance: [
          'Identify a safe neighbor, relative, or room with an easy exit if tension escalates.',
          'Call AWSAD (+251 11 667 2290) to ask privately about temporary shelter screening.',
          'Call EWLA (7711) to understand family-law rights around protection, divorce, and child custody.',
        ],
        ethiopianContext:
          '34% of ever-married Ethiopian women aged 15–49 reported spousal physical, sexual, or emotional violence in the 2016 EDHS. Article 564 of Proclamation No. 414/2004 explicitly applies criminal liability to violence in marriage or irregular unions.',
        furtherSupport: [
          'AWSAD Safe Houses: +251 11 667 2290',
          'EWLA Free Legal Aid: 7711',
          'Alegnta Hotline: 6388',
        ],
      },
      om: {
        title: 'Miidhaa Maatii Keessaa',
        subtitle: 'Miidhaa gaa’ela ykn maatii keessatti uumamuu fi bakka eegumsaa',
        simpleExplanation:
          'Miidhaan maatii keessaa miidhaa qaamaa, xiinsammuu, saalaa ykn dinagdee abbaa manaa, hiriyaa ykn miseensa maatiitiin raawwatamudha. Gaa’elli mirga miidhaa raawwachuu hin kennu.',
        importantToKnow: [
          'Seerri Yakkaa Itoophiyaa (Keewwata 564) miidhaa qaamaa gaa’ela keessatti raawwatamu yakka godha.',
          'Maallaqa dhorkuu, nama irraa adda baasuu fi doorsisuun mallattoo miidhaa ti.',
          'Mana deebi’uun balaa yoo qabaate bakki eegumsaa (AWSAD) ni jira.',
        ],
        practicalGuidance: [
          'Yeroo rakkoon ka’u olla amanamaa ykn iddoo balbala ba’iinsaa qabu filadhaa.',
          'Waa’ee mana eegumsaa gaafachuuf AWSAD (+251 11 667 2290) bilbilaa.',
          'Mirga seera maatii baruuf EWLA (7711) bilbilaa.',
        ],
        ethiopianContext:
          'Qorannoo EDHS 2016 irratti dubartoota heeruman keessaa %34 miidhaa abbaa manaa mudateera. Keewwanni 564 Seera Yakkaa Itoophiyaa miidhaa gaa’ela keessaa ni dhorka.',
        furtherSupport: [
          'Mana Eegumsaa AWSAD: +251 11 667 2290',
          'EWLA Seeraa: 7711',
          'Alegnta: 6388',
        ],
      },
    },
  },
  {
    id: 'physical-violence',
    kind: 'category',
    order: 4,
    iconName: 'Activity',
    accentTone: 'coral',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'Criminal Code 414/2004 & StepSafe Ethiopia',
    relatedServiceIds: ['emergency-991-907-939', 'gandhi-memorial-osc', 'ewla-hotline-7711'],
    content: {
      am: {
        title: 'የአካል ጥቃት',
        subtitle: 'ጉዳትን ማከም፣ ማስረጃ እና የሕግ ጥበቃ',
        simpleExplanation:
          'የአካል ጥቃት መምታት፣ መግፋት፣ ማነቅ፣ በእቃ መጉዳት ወይም የሕክምና እርዳታን መከልከልን ያካትታል። ማንኛውም ዓይነት «መቅጣት» ወይም ድብደባ ተቀባይነት የለውም።',
        importantToKnow: [
          'የጭንቅላት ጉዳት፣ የመተንፈስ ችግር ወይም ከባድ ደም መፍሰስ ካለ አፋጣኝ የሕክምና እርዳታ ያስፈልጋል።',
          'የሕክምና ባለሙያዎች ጉዳትዎን በምስጢር ሊመዘግቡ ይችላሉ።',
        ],
        practicalGuidance: [
          'አፋጣኝ የሕክምና እርዳታ ከፈለጉ 907 (ቀይ መስቀል) ወይም 939 (አዲስ አበባ) ይደውሉ።',
          'ፖሊስ (991) ወይም EWLA (7711) ስለ ጥበቃ አማራጮች ማናገር ይችላሉ።',
        ],
        ethiopianContext:
          'በ2016 EDHS መሠረት 23% ሴቶች የአካል ጥቃት ደርሶባቸዋል። የኢትዮጵያ የወንጀል ሕግ የአካል ጉዳት ማድረስን በሁሉም ሁኔታዎች (በቤት ውስጥም ሆነ በውጭ) ይከለክላል።',
        furtherSupport: ['አምቡላንስ: 907 / 939', 'ፖሊስ: 991', 'EWLA: 7711'],
      },
      en: {
        title: 'Physical Violence',
        subtitle: 'Treating injuries safely and documenting harm if you choose',
        simpleExplanation:
          'Physical violence includes hitting, slapping, kicking, choking, burning, using objects to hurt someone, or blocking access to medical care. No one has the right to “discipline” or harm your body.',
        importantToKnow: [
          'Head injuries, fainting, breathing difficulty, or heavy bleeding need urgent medical care.',
          'Hospitals treat injuries without requiring a police letter first.',
        ],
        practicalGuidance: [
          'Seek medical care immediately if injured—dial 907 (Red Cross) or 939 (Addis Rescue) if transport is needed.',
          'Ask a clinician if medical injury notes can be recorded confidentially.',
        ],
        ethiopianContext:
          '23% of Ethiopian women aged 15–49 experienced physical violence since age 15 (EDHS 2016). Assault and bodily injury are punishable crimes under Ethiopia’s Criminal Code.',
        furtherSupport: ['Red Cross Ambulance: 907', 'Police Emergency: 991', 'EWLA Legal Aid: 7711'],
      },
      om: {
        title: 'Miidhaa Qaamaa',
        subtitle: 'Yaala miidhaa qaamaa fi eegumsa seeraa',
        simpleExplanation:
          'Miidhaan qaamaa rukutuu, dhiibuu, hudhuu, meeshaan madeessuu ykn yaala dhorkuu dabalata. Eenyuyyuu qaama keessan miidhuuf mirga hin qabu.',
        importantToKnow: [
          'Miidhaan mataa, hafuura baafachuu dadhabuun ykn dhiigni baay’een yaala hatattamaa barbaada.',
          'Yaala hatattamaa argachuuf xalayaa poolisii hin barbaachisu.',
        ],
        practicalGuidance: [
          'Yoo miidhaan qaamaa jiraate ambulaansii 907 ykn 939 bilbilaa.',
          'Doktorri miidhaa keessan iccitiin akka galmeessu gaafachuu dandeessu.',
        ],
        ethiopianContext:
          'Akka EDHS 2016tti dubartoota %23 miidhaa qaamaa arganiiru. Seerri Yakkaa Itoophiyaa miidhaa qaamaa kamiyyuu ni adaba.',
        furtherSupport: ['Ambulaansii: 907 / 939', 'Poolisii: 991', 'EWLA: 7711'],
      },
    },
  },
  {
    id: 'emotional-abuse',
    kind: 'category',
    order: 5,
    iconName: 'MessageCircleHeart',
    accentTone: 'lavender',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'UNFPA Ethiopia & National Mental Health Support Line',
    relatedServiceIds: ['alegnta-6388', 'mental-health-8335', 'ewla-hotline-7711'],
    content: {
      am: {
        title: 'የስነ-ልቦና እና የስሜት በደል',
        subtitle: 'የማያቋርጥ ስድብ፣ ማዋረድ፣ ዛቻ እና ማግለልን መለየት',
        simpleExplanation:
          'ስሜታዊ በደል አንድን ሰው ለመቆጣጠር ወይም ዋጋ እንዳይሰማው ለማድረግ የሚደረግ የማያቋርጥ ስድብ፣ ማዋረድ፣ ከቤተሰብ ማግለል፣ ማስፈራራት እና «አንቺ እብድ ነሽ» እያሉ ማሳመን ነው።',
        importantToKnow: [
          'ምንም እንኳን ሰውነት ላይ ምልክት ባይተውም ስነ-ልቦናዊ ጉዳቱ ከባድ ነው።',
          'ስልክ መፈተሽ፣ ከወዳጅ መለየት እና ገንዘብ መከልከል የቁጥጥር ምልክቶች ናቸው።',
        ],
        practicalGuidance: [
          'ስሜትዎን የሚያዳምጥ ታማኝ ጓደኛ ወይም የምክር መስመር ያግኙ።',
          '24/7 የአእምሮ ጤና መስመር 8335 ወይም አለኝታ 6388 በነጻ ይደውሉ።',
        ],
        ethiopianContext:
          'በኢትዮጵያ የማኅበራዊ ጫናና ዝምታ ብዙ ሴቶች ስሜታዊ በደልን እንደ «የተለመደ» እንዲቀበሉት ያደርጋል። ሆኖም የአእምሮ ጤና እና የምክር መስመሮች (8335፣ 6388) በነጻ ይገኛሉ።',
        furtherSupport: ['24/7 የአእምሮ ጤና መስመር: 8335', 'አለኝታ: 6388'],
      },
      en: {
        title: 'Emotional Abuse',
        subtitle: 'Recognizing intimidation, humiliation, isolation, and coercive control',
        simpleExplanation:
          'Emotional or psychological abuse includes repeated insults, humiliation, threats to harm you or take children away, isolating you from family or friends, and making you doubt your own memory or worth.',
        importantToKnow: [
          'Emotional abuse causes deep stress, fear, and exhaustion even without physical bruises.',
          'Constant jealousy, phone monitoring, and financial control are forms of coercive control.',
        ],
        practicalGuidance: [
          'Stay connected with at least one trusted person outside the relationship when safe.',
          'Speak to a counselor via Alegnta (6388) or the 24/7 Mental Health Line (8335).',
        ],
        ethiopianContext:
          'Social stigma and fear of family judgment often push Ethiopian survivors to endure emotional abuse silently. Free, non-judgmental telephone support is available nationwide at 6388 and 8335.',
        furtherSupport: ['Mental Health Line (24/7): 8335', 'Alegnta Hotline: 6388'],
      },
      om: {
        title: 'Miidhaa Xiinsammuu fi Miiraa',
        subtitle: 'Arrabsoo, salphisuun, kophaa baasuu fi doorsisa hubachuu',
        simpleExplanation:
          'Miidhaan xiinsammuu arrabsoo itti fufiinsa qabu, salphisuu, maatii fi hiriyaa irraa adda baasuu, doorsisuu fi ofitti amanamummaa keessan cabsuu dha.',
        importantToKnow: [
          'Madaa qaamaa dhiisuu baatus miidhaa guddaa sammuu irraan gaha.',
          'Bilbila sakatta’uu fi hinaaffaa humnaa oliin to’achuun mallattoo miidhaa ti.',
        ],
        practicalGuidance: [
          'Nama amantan tokkoon walqunnamtii qabaadhaa.',
          'Gorsa bilisaa argachuuf 8335 (24/7) ykn 6388 bilbilaa.',
        ],
        ethiopianContext:
          'Itoophiyaa keessatti sodaan hawaasaa dubartoonni cal’isanii akka danda’an godha; garuu tajaajilli bilbilaa 6388 fi 8335 bilisaan ni argama.',
        furtherSupport: ['Sarara Fayyaa Sammuu 24/7: 8335', 'Alegnta: 6388'],
      },
    },
  },
  {
    id: 'sexual-harassment',
    kind: 'category',
    order: 6,
    iconName: 'Hand',
    accentTone: 'purple',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'Criminal Code 414/2004 & EWLA',
    relatedServiceIds: ['ewla-hotline-7711', 'alegnta-6388'],
    content: {
      am: {
        title: 'ጾታዊ ትንኮሳ',
        subtitle: 'በሥራ ቦታ፣ በትምህርት ቤት፣ በመጓጓዣ እና በመንገድ ላይ የሚደርስ ትንኮሳ',
        simpleExplanation:
          'ጾታዊ ትንኮሳ ያለ ፈቃድ የሚደረግ ጾታዊ ንግግር፣ አካላዊ መንካት፣ አስጸያፊ ምልክት፣ ወይም «ሥራ/ውጤት እንድታገኚ» በሚል የሚቀርብ የጾታ ግብዣ ነው።',
        importantToKnow: [
          'በመንገድ፣ በታክሲ፣ በዩኒቨርሲቲ ወይም በሥራ ቦታ የሚደርስ ትንኮሳ «ተራ ቀልድ» አይደለም።',
          'በሥራ ወይም በትምህርት ቦታ የሚሰጥ ጥቅምን ከጾታዊ ግንኙነት ጋር ማያያዝ ሕገ-ወጥ ነው።',
        ],
        practicalGuidance: [
          'የተከሰተውን ቀን፣ ቦታ እና ምስክሮች (ለራስዎ ደህንነቱ በተጠበቀ ሁኔታ) ይመዝግቡ።',
          'የተቋም የሥነ-ምግባር ወይም የሴቶች ጉዳይ ቢሮ ካለ ወይም 7711 (EWLA) ማማከር ይችላሉ።',
        ],
        ethiopianContext:
          'የኢትዮጵያ የሠራተኛ አዋጅ እና የወንጀል ሕግ በሥራ ቦታና በሕዝብ ቦታዎች የሚደርስ ጾታዊ ትንኮሳን ይከለክላሉ። EWLA (7711) በትምህርት እና በሥራ ቦታ ትንኮሳ ላይ የሕግ ምክር ይሰጣል።',
        furtherSupport: ['EWLA ነጻ የሕግ ምክር: 7711', 'አለኝታ: 6388'],
      },
      en: {
        title: 'Sexual Harassment',
        subtitle: 'Unwanted sexual advances in workplaces, schools, transport, and streets',
        simpleExplanation:
          'Sexual harassment includes unwanted sexual comments, touching, gestures, staring, or pressuring someone for sexual favors in exchange for grades, a job, or safety.',
        importantToKnow: [
          'Harassment on public transport, campuses, or offices is never “just a joke” or your fault.',
          'Pressuring a student or employee for sexual favors abuses authority and violates Ethiopian law.',
        ],
        practicalGuidance: [
          'If safe to do so, note dates, times, messages, or witnesses privately.',
          'Ask a trusted colleague, campus gender office, or EWLA (7711) about workplace or academic complaint channels.',
        ],
        ethiopianContext:
          'Ethiopian labor proclamations and criminal provisions prohibit workplace sexual harassment and abuse of authority. EWLA (7711) provides free legal advice on workplace and educational protections.',
        furtherSupport: ['EWLA Free Legal Aid: 7711', 'Alegnta Hotline: 6388'],
      },
      om: {
        title: 'Jeequmsa fi Tuqaa Saalaa',
        subtitle: 'Jeequmsa iddoo hojii, mana barumsaa, geejjibaa fi daandii irratti raawwatamu',
        simpleExplanation:
          'Jeequmsi saalaa jecha saalaa hin barbaadamne, qaama tuquu, mallattoo fokkisaa ykn hojii fi qabxii kennuuf qunnamtii saalaa gaafachuu dha.',
        importantToKnow: [
          'Taaksii, yuunivarsiitii ykn waajjira keessatti rakkoon akkasii qoosaa miti.',
          'Aangoo fayyadamanii barattuu ykn hojjettuu dirqisiisuun seeraan dhorkamaa dha.',
        ],
        practicalGuidance: [
          'Yoo nageenya keessaniif balaa hin qabaanne guyyaa, bakkaa fi ragaa barreeffamaa galmeessaa.',
          'Gorsa seeraaf EWLA (7711) bilbilaa.',
        ],
        ethiopianContext:
          'Seerri hojjetaa fi hojjechiisaa fi Seerri Yakkaa Itoophiyaa jeequmsa saalaa iddoo hojii ni dhorka. EWLA (7711) gorsa bilisaa ni kenna.',
        furtherSupport: ['EWLA Seeraa: 7711', 'Alegnta: 6388'],
      },
    },
  },
  {
    id: 'child-forced-marriage',
    kind: 'category',
    order: 7,
    iconName: 'Scale',
    accentTone: 'coral',
    readTimeMinutes: 4,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'Criminal Code Art. 648 & UNICEF Ethiopia Child Marriage Profile',
    relatedServiceIds: ['ewla-hotline-7711', 'alegnta-6388', 'awsad-shelters'],
    content: {
      am: {
        title: 'የልጅ እና የግዳጅ ጋብቻ',
        subtitle: 'ከ18 ዓመት በታች ጋብቻ እና የግዳጅ ጋብቻ በኢትዮጵያ ሕግ',
        simpleExplanation:
          'የልጅ ጋብቻ ከ18 ዓመት በታች የሆነች ልጃገረድ (ወይም ልጅ) የምታደርገው ጋብቻ ሲሆን፣ የግዳጅ ጋብቻ ደግሞ የሁለቱም ተጋቢዎች ነጻ እና ሙሉ ፈቃድ ሳይኖር የሚፈጸም ጋብቻ ነው።',
        importantToKnow: [
          'በኢትዮጵያ የቤተሰብ ሕግ መሠረት የጋብቻ ዝቅተኛው ዕድሜ 18 ዓመት ነው።',
          'የወንጀል ሕግ አንቀጽ 648 የልጅ ጋብቻን እና የግዳጅ ጋብቻን ወንጀል አድርጎ ይቀጣል።',
          'ትምህርት የመቀጠል እና የወደፊት ሕይወት የመወሰን መብት አለዎት።',
        ],
        practicalGuidance: [
          'አስገዳጅ ጋብቻ ስጋት ካለ ለሚታመን መምህር፣ የትምህርት ቤት የሴቶች ክበብ፣ ወይም የወረዳ ሴቶችና ማኅበራዊ ጉዳይ ቢሮ ያሳውቁ።',
          'ወዲያውኑ 7711 (EWLA) ወይም 6388 (አለኝታ) በመደወል እርዳታ መጠየቅ ይቻላል።',
        ],
        ethiopianContext:
          'በUNICEF Ethiopia መረጃ መሠረት 40% እድሜያቸው ከ20–24 የሆኑ ወጣት ሴቶች ከ18 ዓመት በፊት (14% ከ15 ዓመት በፊት) አግብተዋል (ከአዲስ አበባ 8% እስከ አፋር 67%)። በሕግ ግን ፈጽሞ የተከለከለ ነው።',
        furtherSupport: ['EWLA: 7711', 'አለኝታ: 6388', 'ፖሊስ: 991'],
      },
      en: {
        title: 'Child & Forced Marriage',
        subtitle: 'Ethiopia’s minimum legal age of 18 and protections against forced unions',
        simpleExplanation:
          'Child marriage is any marriage where a girl or boy is under 18. Forced marriage is any union arranged without the free, full consent of the person marrying—regardless of family pressure.',
        importantToKnow: [
          'Under Ethiopia’s Revised Family Code, the legal minimum marriage age for both girls and boys is 18.',
          'Ethiopia’s Criminal Code (Article 648) makes early/child marriage a criminal offense.',
          'Every girl has the right to stay in school and refuse a forced marriage.',
        ],
        practicalGuidance: [
          'If a child or young woman is being pressured into marriage, speak urgently with a trusted teacher, school girls’ club, or local Women & Social Affairs office.',
          'Call EWLA (7711) or Alegnta (6388) for immediate protection options.',
        ],
        ethiopianContext:
          'UNICEF Ethiopia data shows 40% of women aged 20–24 married before 18 (14% before 15), ranging from 8% in Addis Ababa to 67% in Afar and 48% in Oromia—making community awareness and legal protection critical.',
        furtherSupport: ['EWLA Free Legal Aid: 7711', 'Alegnta: 6388', 'Police Emergency: 991'],
      },
      om: {
        title: 'Gaa’ela Ijoollummaa fi Dirqii',
        subtitle: 'Umurii seeraa waggaa 18 fi eegumsa gaa’ela dirqii irraa',
        simpleExplanation:
          'Gaa’elli ijoollummaa gaa’ela namni umriin isaa waggaa 18 gadi ta’e raawwatu yoo ta’u, gaa’elli dirqii ammoo hayyama bilisaa malee dhiibbaan raawwatamudha.',
        importantToKnow: [
          'Seera maatii Itoophiyaatiin umuriin gaa’elaa inni xiqqaansaa waggaa 18 dha.',
          'Seerri Yakkaa (Keewwata 648) gaa’ela ijoollummaa fi dirqii yakka godha.',
          'Barumsa itti fufuu fi murtee mataa keessanii kennuuf mirga qabdu.',
        ],
        practicalGuidance: [
          'Barsiisaa amantan, kilabii shamarranii mana barumsaa ykn waajjira dhimma dubartootaa aanaa beeksisaa.',
          'Gorsa hatattamaaf EWLA (7711) ykn Alegnta (6388) bilbilaa.',
        ],
        ethiopianContext:
          'Akka UNICEF Itoophiyaatti dubartoota umriin 20–24 keessaa %40 waggaa 18 dura heerumaniiru (Finfinnee %8 hanga Affaar %67, Oromiyaa %48). Seeraan garuu dhorkamaa dha.',
        furtherSupport: ['EWLA: 7711', 'Alegnta: 6388', 'Poolisii: 991'],
      },
    },
  },
];
