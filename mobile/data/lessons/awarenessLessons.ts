import type { Lesson } from '@/types';

export const AWARENESS_LESSONS: Lesson[] = [
  {
    id: 'awareness-women-girls',
    kind: 'awareness',
    order: 15,
    iconName: 'Heart',
    accentTone: 'coral',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'UN Women Ethiopia & UNFPA',
    relatedServiceIds: ['alegnta-6388', 'ewla-hotline-7711', 'marie-stopes-8044'],
    content: {
      am: {
        title: 'ለሴቶች እና ለልጃገረዶች',
        subtitle: 'ክብርዎን ማወቅ፣ ድጋፍ መጠየቅ እና እርስ በርስ መደጋገፍ',
        simpleExplanation:
          'እያንዳንዷ ሴት እና ልጃገረድ በቤት ውስጥ፣ በትምህርት ቤት፣ በሥራ ቦታ እና በመንገድ ላይ በሰላም የመኖር መብት አላት። ምንም ዓይነት ትንኮሳ ወይም ጥቃት የእርስዎ ስህተት አይደለም።',
        importantToKnow: [
          '66.3% የሚሆኑ የኢትዮጵያ ሴቶች ጥቃት ሲደርስባቸው በፍርሃት ወይም በሐፍረት ዝም ይላሉ—ዝምታን ለመስበር የመጀመሪያው እርምጃ ለአንድ ታማኝ ሰው ወይም መስመር መናገር ነው።',
          'ድጋፍ መጠየቅ የድክመት ሳይሆን የጥንካሬ ምልክት ነው።',
        ],
        practicalGuidance: [
          'አስፈላጊ መስመሮችን (6388፣ 7711፣ 8044) ያስታውሱ።',
          'ለጓደኛዎ ያለ ፍርድ አዳምጧት፤ ምን ማድረግ እንዳለባት አታስገድዷት።',
        ],
        ethiopianContext:
          'በመላው ኢትዮጵያ የሴቶች የሕግ ባለሙያዎች፣ የአንድ ማዕከል ሐኪሞች እና የአለኝታ አማካሪዎች በነጻ ድጋፍ ይሰጣሉ።',
        furtherSupport: ['አለኝታ: 6388', 'EWLA: 7711', 'ማሪ ስቶፕስ: 8044'],
      },
      en: {
        title: 'Awareness for Women & Girls',
        subtitle: 'Your worth, your boundaries, and standing alongside one another',
        simpleExplanation:
          'Every woman and girl deserves safety, education, health, and dignity—at home, in school, at work, and online. If anyone crosses your boundaries, it is never your shame to carry.',
        importantToKnow: [
          '66.3% of survivors in Ethiopia stayed silent out of fear or stigma—you never have to stay alone with what happened.',
          'Asking questions privately is a strong, brave first step.',
        ],
        practicalGuidance: [
          'Save or memorize key toll-free numbers: 6388 (Alegnta) and 7711 (EWLA).',
          'Support friends by listening calmly without blame.',
        ],
        ethiopianContext:
          'Across Ethiopia, women-led hotlines, legal clinics, and Hospital One-Stop Centres offer confidential care free of charge.',
        furtherSupport: ['Alegnta: 6388', 'EWLA: 7711', 'Marie Stopes: 8044'],
      },
      om: {
        title: 'Hubannoo Dubartootaa fi Shamarraniif',
        subtitle: 'Kabaja keessan, daangaa keessan fi wal-deeggaruu',
        simpleExplanation:
          'Dubartoonnii fi shamarran hundi manatti, mana barumsaa, iddoo hojii fi daandii irratti nagaan jiraachuuf mirga qabu. Miidhaan isin irra gahu badii keessan miti.',
        importantToKnow: [
          'Itoophiyaa keessatti %66.3 sodaadhaan cal’isaniiru—garuu amma gorsa bilisaa argachuu dandeessu.',
          'Deeggarsa gaafachuun jabina malee dadhabina miti.',
        ],
        practicalGuidance: [
          'Lakkoofsa bilisaa 6388 fi 7711 yaadadhaa.',
          'Hiriyaa keessan osoo hin ceepha’in dhaggeeffadhaa.',
        ],
        ethiopianContext:
          'Itoophiyaa keessatti tajaajilli bilisaa dubartootaaf qophaa’e (6388, 7711, 8044) ni argama.',
        furtherSupport: ['Alegnta: 6388', 'EWLA: 7711', 'Marie Stopes: 8044'],
      },
    },
  },
  {
    id: 'awareness-men-boys',
    kind: 'awareness',
    order: 16,
    iconName: 'Users',
    accentTone: 'purple',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'UNFPA Ethiopia & National GBV Prevention',
    relatedServiceIds: ['alegnta-6388', 'mental-health-8335'],
    content: {
      am: {
        title: 'ለወንዶች እና ለወጣት ወንዶች',
        subtitle: 'መከባበር፣ ፈቃድን ማክበር እና ከጥቃት ነጻ የሆነ ወንድነት',
        simpleExplanation:
          'ወንዶችና ወጣት ወንዶች ጥቃትን በማስቆም ረገድ ወሳኝ ሚና አላቸው። እውነተኛ ጥንካሬ በማስፈራራት ወይም በመቆጣጠር ሳይሆን በአክብሮት፣ በእኩልነት እና ፈቃድን በማክበር ይታያል።',
        importantToKnow: [
          'የጓደኞች ጨዋታ የሚመስል የሴቶች ትንኮሳ እና የኦንላይን ስድብ ጉዳት ያደርሳል።',
          '«አይ» የሚለውን ቃል ሁልጊዜ ያለ ቁጣ እና ያለ ቅሬታ መቀበል አክብሮት ነው።',
        ],
        practicalGuidance: [
          'ጓደኞችዎ ሴቶችን ሲያዋክቡ ወይም ፎቶ ሲያጋሩ «ይህ ትክክል አይደለም» በማለት ይቃወሙ።',
          'ቁጣን በሰላማዊ ውይይት መፍታት ይለማመዱ፤ ጭንቀት ካለ 8335 ይደውሉ።',
        ],
        ethiopianContext:
          'በኢትዮጵያ ትምህርት ቤቶችና ወጣት ማኅበራት ውስጥ ወንዶች በንቃት ሲሳተፉ የመንገድ ላይ ትንኮሳና የቤት ውስጥ ጥቃት በእጅጉ ይቀንሳል።',
        furtherSupport: ['የአእምሮ ጤና: 8335', 'አለኝታ: 6388'],
      },
      en: {
        title: 'Awareness for Men & Boys',
        subtitle: 'Respect, consent, speaking up against harassment, and healthy masculinity',
        simpleExplanation:
          'Men and boys play a vital role in ending violence. True strength is shown through respect, self-control, fairness, and never using force, shame, or pressure against women and girls.',
        importantToKnow: [
          'Street catcalling, sharing private photos, or mocking consent hurts people deeply.',
          'Accepting “no” gracefully shows maturity and respect.',
        ],
        practicalGuidance: [
          'Challenge peers calmly when you hear sexist jokes, harassment, or victim-blaming.',
          'Never confront an abuser recklessly in a way that endangers a survivor—support her safely.',
        ],
        ethiopianContext:
          'Youth clubs and campuses across Ethiopia increasingly engage boys as allies to make transport, classrooms, and online spaces safer for everyone.',
        furtherSupport: ['Mental Health Line: 8335', 'Alegnta: 6388'],
      },
      om: {
        title: 'Hubannoo Dhiiraa fi Dargaggootaaf',
        subtitle: 'Kabaja, hayyama eeguu fi hiriyaa gaarii ta’uu',
        simpleExplanation:
          'Dhiironnii fi dargaggoonni miidhaa dhaabsisuu keessatti gahee guddaa qabu. Ciminni dhugaa kabaja, obsa fi humna fayyadamuu dhiisuu dha.',
        importantToKnow: [
          'Jeequmsi daandii irratti ykn suuraa namaa qooduun miidhaa guddaa geessisa.',
          'Jecha “lakki” jedhu kabajaan fudhachuun bilchina argisiisa.',
        ],
        practicalGuidance: [
          'Yoo hiriyoonni dubartoota jeeqan “kuni sirrii miti” jedhaa mormaa.',
          'Gorsa sammuuf 8335 bilbiluu ni danda’ama.',
        ],
        ethiopianContext:
          'Manneen barumsaa fi hawaasa Itoophiyaa keessatti hirmaannaan dargaggootaa jeequmsa hir’isuuf murteessaa dha.',
        furtherSupport: ['Fayyaa Sammuu: 8335', 'Alegnta: 6388'],
      },
    },
  },
  {
    id: 'awareness-fathers-brothers',
    kind: 'awareness',
    order: 17,
    iconName: 'Shield',
    accentTone: 'sage',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'UNICEF Ethiopia & UNFPA',
    relatedServiceIds: ['ewla-hotline-7711', 'alegnta-6388'],
    content: {
      am: {
        title: 'ለአባቶች እና ለወንድሞች',
        subtitle: 'ሴት ልጆችንና እህቶችን ከለላ፣ ትምህርት እና ያለ ፍርድ መስማት',
        simpleExplanation:
          'አባቶች እና ወንድሞች ለልጆቻቸውና ለእህቶቻቸው ደህንነት የመጀመሪያ መከታ ሊሆኑ ይችላሉ። «ቤተሰብ እንዳይሰማ» በሚል ሳይሆን የእርሷን ደህንነትና ትምህርት ማስቀደም ትልቅ ፍቅር ነው።',
        importantToKnow: [
          'ሴት ልጅ 18 ዓመት ሳይሞላት እንድታገባ መፍቀድ ሕገ-ወጥ ሲሆን ጤናዋንና ትምህርቷን ይጎዳል።',
          'ጥቃት የደረሰባት ልጅ ወይም እህት ስትናገር ማመን እና አለመውቀስ ሕይወቷን ያድናል።',
        ],
        practicalGuidance: [
          'በቤት ውስጥ ልጃገረዶች ያለ ፍርሃት ስለ ትምህርት ቤት እና መንገድ ችግሮች እንዲናገሩ በሩን ክፍት ያድርጉ።',
          'በብስጭት ወይም በበቀል እርምጃ ፈንታ 7711 (EWLA) ወይም 6388 (አለኝታ) በመደወል ደህንነቱ የተጠበቀ መፍትሔ ይጠይቁ።',
        ],
        ethiopianContext:
          'በኢትዮጵያ አባቶች የልጅ ጋብቻን እና FGMን ሲቃወሙ እና የሴት ልጆቻቸውን ትምህርት ሲደግፉ ሙሉ ማኅበረሰብ ይለወጣል።',
        furtherSupport: ['EWLA: 7711', 'አለኝታ: 6388'],
      },
      en: {
        title: 'Awareness for Fathers & Brothers',
        subtitle: 'Protecting daughters and sisters through education, trust, and calm support',
        simpleExplanation:
          'Fathers and brothers shape whether girls feel safe speaking up at home. Choosing a daughter’s safety, dignity, and schooling above gossip or premature marriage protects her entire future.',
        importantToKnow: [
          'Protecting girls from child marriage (under 18) and FGM upholds Ethiopian law and their health.',
          'When a daughter or sister confides in you, believing her without blame prevents deep lifelong harm.',
        ],
        practicalGuidance: [
          'Keep open, calm communication with daughters and sisters about school and safety.',
          'Avoid impulsive retaliation that puts everyone in danger—consult EWLA (7711) or Alegnta (6388) together.',
        ],
        ethiopianContext:
          'When Ethiopian fathers and brothers stand against early marriage and support girls finishing school, entire families thrive.',
        furtherSupport: ['EWLA Legal Aid: 7711', 'Alegnta: 6388'],
      },
      om: {
        title: 'Hubannoo Abbootii fi Obboleeyyan Dhiiraaf',
        subtitle: 'Shamarran barumsa isaanii eeguu fi sodaa malee dhaggeeffachuu',
        simpleExplanation:
          'Abbootiin fi obboleeyyan dhiiraa mana keessatti eegumsa jalqabaa ta’uu danda’u. Odeeffannoo hawaasaa sodaachuu irra nageenya fi barumsa intalaa dursa kennuun jaalala dhugaa ti.',
        importantToKnow: [
          'Intalli waggaa 18 dura akka hin heerumnee fi kittaannaan akka hin raawwatamne eeguun seeraa fi fayyaa ishee eega.',
          'Yeroo intalli ykn obboleettiin rakkoo himattu komii malee dhaggeeffadhaa.',
        ],
        practicalGuidance: [
          'Mana keessatti sodaa malee akka haasa’an haala mijeessaa.',
          'Haaloo bahuu irra EWLA (7711) ykn Alegnta (6388) bilbiluun karaa nagaa barbaadaa.',
        ],
        ethiopianContext:
          'Abbootiin Itoophiyaa gaa’ela ijoollummaa mormanii barumsa shamarranii deeggaran maatii cimaa ijaaru.',
        furtherSupport: ['EWLA: 7711', 'Alegnta: 6388'],
      },
    },
  },
  {
    id: 'awareness-families',
    kind: 'awareness',
    order: 18,
    iconName: 'UsersRound',
    accentTone: 'lavender',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'UNFPA & National GBV Case Management',
    relatedServiceIds: ['alegnta-6388', 'ewla-hotline-7711', 'awsad-shelters'],
    content: {
      am: {
        title: 'ለቤተሰቦች',
        subtitle: 'ያለ ፍርድ መደገፍ፣ ሚስጥር መጠበቅ እና ደህንነቱ የተጠበቀ ሪፈራል',
        simpleExplanation:
          'አንድ የቤተሰብ አባል ጥቃት ሲደርስበት ቤተሰብ የሚሰጠው ምላሽ ለማገገም ወሳኝ ነው። ማዳመጥ፣ ማመን፣ «ሰው ምን ይላል?» ብሎ አለመደበቅ እና ውሳኔዋን ማክበር ቁልፍ ናቸው።',
        importantToKnow: [
          'ተጎጂዋን ከፈጻሚው ጋር በግዳጅ «ታረቂ» ብሎ መጫን ለተጨማሪ አደጋ ሊዳርጋት ይችላል።',
          'ሚስጥሯን መጠበቅ እና የሕክምና ወይም የምክር ድጋፍ እንድታገኝ ማገዝ ቅድሚያ ይሰጠዋል።',
        ],
        practicalGuidance: [
          'በጋራ ሆነው 6388 (አለኝታ) ወይም 7711 (EWLA) በመደወል አማራጮችን መጠየቅ ይችላሉ።',
          'ከ72 ሰዓት በታች የሆነ ጾታዊ ጥቃት ካለ ወዲያውኑ ወደ ሆስፒታል ይውሰዷት።',
        ],
        ethiopianContext:
          'በኢትዮጵያ የቤተሰብ «ሽምግልና» በወንጀል ጉዳዮች ላይ ፍትሕን እና የሕክምና ደህንነትን እንዳያዘገይ ጥንቃቄ ያስፈልጋል።',
        furtherSupport: ['አለኝታ: 6388', 'EWLA: 7711', 'AWSAD: +251 11 667 2290'],
      },
      en: {
        title: 'Awareness for Families',
        subtitle: 'Listening without shame, protecting privacy, and supporting recovery',
        simpleExplanation:
          'How a family responds when someone experiences violence determines whether she feels safe or isolated. Calm belief, privacy, and practical care help survivors heal.',
        importantToKnow: [
          'Pressuring a survivor to “reconcile quietly” to save family reputation can place her back in danger.',
          'Never blame her, interrogate her, or force decisions she is not ready to make.',
        ],
        practicalGuidance: [
          'Accompany her to medical care quickly if injured—especially within 72 hours after sexual assault.',
          'Call Alegnta (6388) or EWLA (7711) together to learn safe options.',
        ],
        ethiopianContext:
          'While community elders are deeply respected in Ethiopia, informal mediation should never replace urgent medical care or silence criminal abuse.',
        furtherSupport: ['Alegnta: 6388', 'EWLA: 7711', 'AWSAD: +251 11 667 2290'],
      },
      om: {
        title: 'Hubannoo Maatiif',
        subtitle: 'Qaanii malee deeggaruu, iccitii eeguu fi yaala dursisiisuu',
        simpleExplanation:
          'Deebiin maatiin yeroo miidhaan mudatu kennu fayyinaaf murteessaa dha. Amanuu, iccitii eeguu fi murtoo ishee kabajuun barbaachisaa dha.',
        importantToKnow: [
          'Maqaa maatiif jecha miidhaa dhoksuun ykn “araarama” dirqisiisuun balaa dabala.',
          'Yaala fayyaa fi gorsa ariitiin argachuuf gargaaraa.',
        ],
        practicalGuidance: [
          'Yoo miidhaan saalaa sa’aatii 72 keessatti raawwatame dafaa gara hospitaalaa geessaa.',
          'Waliin ta’uun 6388 ykn 7711 bilbilaa.',
        ],
        ethiopianContext:
          'Jaarsummaan aadaa yaala fayyaa hatattamaa fi eegumsa seeraa bakka bu’uu hin qabu.',
        furtherSupport: ['Alegnta: 6388', 'EWLA: 7711', 'AWSAD: +251 11 667 2290'],
      },
    },
  },
  {
    id: 'awareness-communities',
    kind: 'awareness',
    order: 19,
    iconName: 'Globe',
    accentTone: 'purple',
    readTimeMinutes: 3,
    lastVerifiedDate: '2026-12-02',
    verifiedSource: 'MoWSA, UNFPA & UNICEF Ethiopia',
    relatedServiceIds: ['mowsa-federal', 'ewla-hotline-7711', 'alegnta-6388'],
    content: {
      am: {
        title: 'ለማኅበረሰቦች',
        subtitle: 'መገለልን ማስወገድ፣ ጎጂ ልማዶችን መቃወም እና ደህንነቱ የተጠበቀ ሰፈር መገንባት',
        simpleExplanation:
          'አንድ ማኅበረሰብ ጥቃትን «የቤት ጉዳይ ነው» ብሎ ቸል ሲል ዝምታ ይቀጥላል። ጎረቤቶች፣ እድሮች፣ ትምህርት ቤቶች እና የሃይማኖት ተቋማት የተጎጂዎችን ክብር ሲጠብቁ ሁሉም ይድናል።',
        importantToKnow: [
          '65% የኢትዮጵያ ሴቶች (15–49) በFGM ተጎድተዋል፤ 40% ደግሞ ከ18 ዓመት በፊት አግብተዋል (2016 EDHS/UNICEF)—የማኅበረሰብ ግንዛቤ እነዚህን ጎጂ ልማዶች ለማስቆም ወሳኝ ነው።',
          'ተጎጂዋን ከማግለል ይልቅ ወደ ተረጋገጠ ድጋፍ ማመላከት የሕይወት ለውጥ ያመጣል።',
        ],
        practicalGuidance: [
          'በእድር፣ በቀበሌ እና በትምህርት ቤቶች ውስጥ 6388 እና 7711ን ያስተዋውቁ።',
          'ጥቃት ሲሰሙ ወሬ ከማዛመት ይልቅ የሰላም እና የድጋፍ አጋዥ ይሁኑ።',
        ],
        ethiopianContext:
          'የሴቶችና ማኅበራዊ ጉዳይ ሚኒስቴር (MoWSA) እና የክልል ቢሮዎች ከUNFPA እና ከአገር በቀል ድርጅቶች ጋር በመተባበር ማኅበረሰብ-አቀፍ የመከላከል ሥራዎችን ይመራሉ።',
        furtherSupport: ['EWLA: 7711', 'አለኝታ: 6388', 'MoWSA: +251 11 551 7080'],
      },
      en: {
        title: 'Awareness for Communities',
        subtitle: 'Ending stigma, challenging harmful practices, and building safe neighborhoods',
        simpleExplanation:
          'Silence thrives when neighbors treat violence as “a private family matter.” When schools, iddirs, religious leaders, and communities reject stigma and support survivors, everyone is safer.',
        importantToKnow: [
          'Official UNICEF/EDHS data records ~65% FGM prevalence among women 15–49 and 40% marriage before 18—community dialogue is essential alongside law enforcement.',
          'Never spread rumors about a survivor; protect dignity and share real support channels.',
        ],
        practicalGuidance: [
          'Share verified national numbers (6388 Alegnta, 7711 EWLA, 8044 SRH) in community groups.',
          'Work with local Women & Social Affairs offices and school protection clubs.',
        ],
        ethiopianContext:
          'MoWSA and regional Women & Social Affairs bureaus collaborate with community structures, NGOs, and UN partners to strengthen prevention and One-Stop Centre referrals.',
        furtherSupport: ['EWLA: 7711', 'Alegnta: 6388', 'MoWSA: +251 11 551 7080'],
      },
      om: {
        title: 'Hubannoo Hawaasaaf',
        subtitle: 'Qaanii hambisuu, gochaawwan miidhaa mormuu fi naannoo nagaa ijaaruu',
        simpleExplanation:
          'Yeroo hawaasni miidhaa akka “dhimma dhuunfaa manaa” qofaatti ilaalu cal’isuun itti fufa. Iddirri, manneen barumsaa fi hawaasni yeroo miidhamtoota kabajan hundi nagaa argata.',
        importantToKnow: [
          'Akka ragaalee UNICEF/EDHS tti dubartoota %65 kittaannaaf, %40 gaa’ela waggaa 18 duraatiif saaxilamaniiru—jijjiiramni marii hawaasaatiin dhufa.',
          'Oduu hin facaasinaa; kabaja eegaa.',
        ],
        practicalGuidance: [
          'Bilbiloota mirkaneeffaman (6388, 7711, 8044) hawaasa keessatti beeksisaa.',
        ],
        ethiopianContext:
          'Ministeerri Dubartootaa fi Dhimma Hawaasummaa (MoWSA) biiroowwan naannoo waliin ittisaa fi deeggarsa qindeessa.',
        furtherSupport: ['EWLA: 7711', 'Alegnta: 6388', 'MoWSA: +251 11 551 7080'],
      },
    },
  },
];
