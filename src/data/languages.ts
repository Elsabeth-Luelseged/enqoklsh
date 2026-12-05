export type ScriptType = 'ethiopic' | 'latin';

export interface LanguageOption {
  code: string;
  shortLabel: string;
  nativeName: string;
  englishName: string;
  regionHint: string;
  script: ScriptType;
  featured?: boolean;
}

export interface LocalizedStrings {
  appSubtitle: string;
  dailyClueLabel: string;
  typeWordPlaceholder: string;
  checkWordBtn: string;
  correctFeedback: string;
  tryAgainFeedback: string;
  sessionResetToast: string;
  hubHeading: string;
  hubWelcome: string;
  hubSubtext: string;
  selectRegionLabel: string;
  shareFeelingsTitle: string;
  shareFeelingsSub: string;
  talkNowBtn: string;
  findSupportTitle: string;
  findSupportSub: string;
  findSupportBtn: string;
  directoryTitle: string;
  directorySubtitle: string;
  searchPlaceholder: string;
  chatPlaceholder: string;
  zeroTraceLabel: string;
  quickPrompts: Array<{ label: string; sendText: string }>;
  riddles: Array<{
    id: number;
    category: string;
    clue: string;
    answer: string;
    englishAnswer: string;
    scrambled: string[];
  }>;
}

export const ETHIOPIAN_LANGUAGES: LanguageOption[] = [
  { code: 'am', shortLabel: 'አማ', nativeName: 'አማርኛ', englishName: 'Amharic', regionHint: 'Federal / Amhara / Addis Ababa', script: 'ethiopic', featured: true },
  { code: 'om', shortLabel: 'OM', nativeName: 'Afaan Oromoo', englishName: 'Afaan Oromo', regionHint: 'Oromia / Federal', script: 'latin', featured: true },
  { code: 'ti', shortLabel: 'ትግ', nativeName: 'ትግርኛ', englishName: 'Tigrinya', regionHint: 'Tigray', script: 'ethiopic', featured: true },
  { code: 'so', shortLabel: 'SO', nativeName: 'Af-Soomaali', englishName: 'Somali', regionHint: 'Somali Region / Dire Dawa', script: 'latin', featured: true },
  { code: 'aa', shortLabel: 'AA', nativeName: 'Qafar af', englishName: 'Afar', regionHint: 'Afar Region', script: 'latin', featured: true },
  { code: 'sid', shortLabel: 'SID', nativeName: 'Sidaamu Afoo', englishName: 'Sidama', regionHint: 'Sidama Region', script: 'latin', featured: true },
  { code: 'wal', shortLabel: 'WAL', nativeName: 'Wolayttattuwa', englishName: 'Wolaytta', regionHint: 'South Ethiopia', script: 'latin', featured: true },
  { code: 'en', shortLabel: 'EN', nativeName: 'English', englishName: 'English', regionHint: 'International / Ethiopia', script: 'latin', featured: true },
  { code: 'hdy', shortLabel: 'HDY', nativeName: 'Hadiyyisa', englishName: 'Hadiyya', regionHint: 'Central Ethiopia', script: 'latin' },
  { code: 'gmv', shortLabel: 'GMV', nativeName: 'Gamotso', englishName: 'Gamo', regionHint: 'South Ethiopia', script: 'latin' },
  { code: 'drs', shortLabel: 'DRS', nativeName: 'Gedeuffa', englishName: 'Gedeo', regionHint: 'South Ethiopia', script: 'latin' },
  { code: 'kbr', shortLabel: 'KBR', nativeName: 'Kafi Noonoo', englishName: 'Kafa', regionHint: 'Southwest Ethiopia', script: 'latin' },
  { code: 'sgw', shortLabel: 'ጉራ', nativeName: 'ጉራጊኛ', englishName: 'Gurage (Sebat Bet)', regionHint: 'Central Ethiopia', script: 'ethiopic' },
  { code: 'stv', shortLabel: 'ስል', nativeName: 'ስልጥኛ', englishName: "Silt'e", regionHint: 'Central Ethiopia', script: 'ethiopic' },
  { code: 'har', shortLabel: 'ሐረ', nativeName: 'ሐረሪ (Gey Sinan)', englishName: 'Harari', regionHint: 'Harari Region', script: 'ethiopic' },
  { code: 'ktb', shortLabel: 'KTB', nativeName: 'Kambaatissa', englishName: 'Kambaata', regionHint: 'Central Ethiopia', script: 'latin' },
  { code: 'dwr', shortLabel: 'DWR', nativeName: 'Dawrotsuwa', englishName: 'Dawro', regionHint: 'Southwest Ethiopia', script: 'latin' },
  { code: 'gof', shortLabel: 'GOF', nativeName: 'Gofatho', englishName: 'Gofa', regionHint: 'South Ethiopia', script: 'latin' },
  { code: 'bcq', shortLabel: 'BCQ', nativeName: 'Benchon', englishName: 'Bench', regionHint: 'Southwest Ethiopia', script: 'latin' },
  { code: 'kxc', shortLabel: 'KXC', nativeName: 'Afa Xonso', englishName: 'Konso', regionHint: 'South Ethiopia', script: 'latin' },
  { code: 'nus', shortLabel: 'NUS', nativeName: 'Thok Naath', englishName: 'Nuer', regionHint: 'Gambella Region', script: 'latin' },
  { code: 'anu', shortLabel: 'ANU', nativeName: 'Dha Anywaa', englishName: 'Anuak (Anywaa)', regionHint: 'Gambella Region', script: 'latin' },
  { code: 'mpe', shortLabel: 'MPE', nativeName: 'Majang', englishName: 'Majang', regionHint: 'Gambella / Southwest', script: 'latin' },
  { code: 'guk', shortLabel: 'GUK', nativeName: 'Gumuz', englishName: 'Gumuz', regionHint: 'Benishangul-Gumuz', script: 'latin' },
  { code: 'wti', shortLabel: 'WTI', nativeName: 'Berta (Gebeto)', englishName: 'Berta', regionHint: 'Benishangul-Gumuz', script: 'latin' },
  { code: 'awn', shortLabel: 'አው', nativeName: 'አውኛ', englishName: 'Awngi', regionHint: 'Amhara (Awi Zone)', script: 'ethiopic' },
  { code: 'xan', shortLabel: 'ኸም', nativeName: 'ኸምታኛ', englishName: 'Xamtanga', regionHint: 'Amhara (Wag Hemra)', script: 'ethiopic' },
  { code: 'gez', shortLabel: 'ግዕ', nativeName: 'ግዕዝ', englishName: "Ge'ez", regionHint: 'Classical Ethiopic', script: 'ethiopic' }
];

const DEFAULT_AM_STRINGS: LocalizedStrings = {
  appSubtitle: 'የቃላት ማረፊያ • Mindful Word Puzzle',
  dailyClueLabel: 'እንቆቅልሽ / Daily Reflection Clue',
  typeWordPlaceholder: 'ቃሉን እዚህ ይጻፉ...',
  checkWordBtn: 'አረጋግጥ • Check Word',
  correctFeedback: 'ጎበዝ! ትክክለኛ መልስ (+10 ነጥብ) • Correct!',
  tryAgainFeedback: 'እንደገና ይሞክሩ! • Try again!',
  sessionResetToast: 'ጨዋታው ታድሷል • Session Reset',
  hubHeading: 'Find Your Safe Space',
  hubWelcome: 'ሰላም! እዚህ ደህና ነሽ። ዛሬ እንዴት ልንረዳሽ እንችላለን?',
  hubSubtext: 'Compassionate, confidential support to restore calm, safety, and clarity.',
  selectRegionLabel: 'Select Region or Sub-City (ክልል ወይም ክፍለ ከተማ ይምረጡ)',
  shareFeelingsTitle: 'Share What You Feel',
  shareFeelingsSub: 'ስሜቴን ማጋራት እፈልጋለሁ',
  talkNowBtn: 'አሁን አውራ • Talk Now',
  findSupportTitle: 'Find Local Support',
  findSupportSub: 'ቀጥታ የድጋፍ አገልግሎት ያግኙ',
  findSupportBtn: 'ድጋፍ አግኝ • Find Support',
  directoryTitle: 'ድጋፍ ያግኙ • Find Support',
  directorySubtitle: 'ያሉበትን ክልል ወይም ከተማ ይምረጡ፣ በስም ወይም በአገልግሎት ይፈልጉ፤ በአንድ ንካ ይደውሉ።',
  searchPlaceholder: 'ድርጅት፣ ሆስፒታል ወይም ቁጥር ይፈልጉ...',
  chatPlaceholder: 'የሚሰማሽን እዚህ ጻፊ... (Type safely)',
  zeroTraceLabel: 'Zero-Trace • ምንም መረጃ አይቀመጥም',
  quickPrompts: [
    { label: 'ቤት ውስጥ ደህንነት አይሰማኝም', sendText: 'ቤት ውስጥ ደህንነት አይሰማኝም' },
    { label: 'ለመረጋጋት እርዳኝ', sendText: 'ለመረጋጋት እርዳኝ' },
    { label: 'የክፍለ ከተማ እርዳታ እፈልጋለሁ', sendText: 'የክፍለ ከተማ እርዳታ እፈልጋለሁ' }
  ],
  riddles: [
    {
      id: 1,
      category: 'እንስሳት (Animals)',
      clue: 'ረጅም አንገት ያለው በረሃማ ቦታ የሚኖር እንስሳ (Tall animal with a long neck)',
      answer: 'ቀጭኔ',
      englishAnswer: 'GIRAFFE',
      scrambled: ['ኔ', 'ቀ', 'ጭ', 'አ', 'ን', 'በ', 'ሳ']
    },
    {
      id: 2,
      category: 'ተፈጥሮ (Nature)',
      clue: 'በቀን ብርሃን የምትሰጥ ትልቅ ኮከብ (Gives bright light during the day)',
      answer: 'ፀሐይ',
      englishAnswer: 'SUN',
      scrambled: ['ሐ', 'ጨ', 'ፀ', 'ይ', 'ረ', 'ቃ', 'ኮ']
    },
    {
      id: 3,
      category: 'ፍራፍሬ (Fruits)',
      clue: 'ቢጫ ቀለም ያለው ጣፋጭ ፍሬ (Sweet yellow fruit)',
      answer: 'ሙዝ',
      englishAnswer: 'BANANA',
      scrambled: ['ዝ', 'ብ', 'ሙ', 'ር', 'ቱ', 'ካ', 'ን']
    }
  ]
};

export const LOCALIZED_UI: Record<string, LocalizedStrings> = {
  am: DEFAULT_AM_STRINGS,
  om: {
    appSubtitle: 'Hiibboo Jechootaa • Mindful Word Puzzle',
    dailyClueLabel: 'Hiibboo / Daily Reflection Clue',
    typeWordPlaceholder: 'Jecha asitti barreessaa...',
    checkWordBtn: 'Mirkaneeffadhu • Check Word',
    correctFeedback: 'Baay’ee gaarii! Deebii sirrii (+10) • Correct!',
    tryAgainFeedback: 'Irra deebi’ii yaali! • Try again!',
    sessionResetToast: 'Taphichi haara’eera • Session Reset',
    hubHeading: 'Bakka Nagaa Kee Argadhu',
    hubWelcome: 'Nagaa! Asitti nagaa qabda. Har’a akkamiin si gargaaruu dandeenya?',
    hubSubtext: 'Deeggarsa dhoksaa fi mararfannoo qabu nageenya kee eeguuf.',
    selectRegionLabel: 'Naannoo yookiin Magaalaa Filadhu (Select Region or City)',
    shareFeelingsTitle: 'Miira Kee Qooddadhu',
    shareFeelingsSub: 'Waan natti dhaga’amu dubbachuun barbaada',
    talkNowBtn: 'Amma Dubbadhu • Talk Now',
    findSupportTitle: 'Deeggarsa Naannoo Argadhu',
    findSupportSub: 'Tajaajila deeggarsaa kallattiin argadhu',
    findSupportBtn: 'Deeggarsa Argadhu • Find Support',
    directoryTitle: 'Deeggarsa Argadhu • Find Support',
    directorySubtitle: 'Naannoo yookiin magaalaa kee filadhu, maqaan barbaadi, tuqaa tokkoon bilbili.',
    searchPlaceholder: 'Dhaabbata, hospitaala yookiin lakkoofsa barbaadi...',
    chatPlaceholder: 'Waan sitti dhaga’amu asitti barreessi... (Type safely)',
    zeroTraceLabel: 'Zero-Trace • Wanti tokkoyyuu hin kuufamu',
    quickPrompts: [
      { label: 'Mana keessatti nageenyi natti hin dhaga’amu', sendText: 'Mana keessatti nageenyi natti hin dhaga’amu (not safe at home)' },
      { label: 'Akkan tasgabbaa’u na gargaari', sendText: 'Akkan tasgabbaa’u na gargaari (help me breathe)' },
      { label: 'Gargaarsa naannoo barbaada', sendText: 'Gargaarsa naannoo barbaada' }
    ],
    riddles: [
      {
        id: 1,
        category: 'Bineensota (Animals)',
        clue: 'Bineensa morma dheeraa qabu (Tall animal with a long neck)',
        answer: 'SATTAAWWAA',
        englishAnswer: 'GIRAFFE',
        scrambled: ['S', 'A', 'T', 'T', 'A', 'W', 'A']
      },
      {
        id: 2,
        category: 'Uumama (Nature)',
        clue: 'Ifa guyyaa samii irraa nuuf kennitu (Gives bright light during the day)',
        answer: 'ADUU',
        englishAnswer: 'SUN',
        scrambled: ['U', 'A', 'D', 'U', 'B', 'I', 'F']
      },
      {
        id: 3,
        category: 'Fuduraa (Fruits)',
        clue: 'Fuduraa mi’aawaa halluu keelloo qabu (Sweet yellow fruit)',
        answer: 'MUUZII',
        englishAnswer: 'BANANA',
        scrambled: ['Z', 'M', 'U', 'U', 'I', 'I', 'B']
      }
    ]
  },
  ti: {
    appSubtitle: 'እንቆቅልሽ ቃላት • Mindful Word Puzzle',
    dailyClueLabel: 'እንቆቅልሽ / Daily Reflection Clue',
    typeWordPlaceholder: 'ቃል ኣብዚ ጸሓፉ...',
    checkWordBtn: 'ኣረጋግጽ • Check Word',
    correctFeedback: 'ንፉዕ! ቅኑዕ መልሲ (+10 ነጥቢ) • Correct!',
    tryAgainFeedback: 'ደጊምኩም ፈትኑ! • Try again!',
    sessionResetToast: 'ጸወታ ተሓዲሱ • Session Reset',
    hubHeading: 'ውሑስ ቦታኺ ርኸቢ',
    hubWelcome: 'ሰላም! ኣብዚ ውሑስ ኢኺ። ሎሚ ብኸመይ ክንሕግዘኪ ንኽእል?',
    hubSubtext: 'ምስጢራዊን ርህሩህን ደገፍ ንሰላምን ድሕነትን።',
    selectRegionLabel: 'ክልል ወይ ከተማ ምረጹ (Select Region or City)',
    shareFeelingsTitle: 'ስምዒትኪ ኣካፍሊ',
    shareFeelingsSub: 'ዝስምዓኒ ከካፍል ይደሊ',
    talkNowBtn: 'ሕጂ ተዛረቢ • Talk Now',
    findSupportTitle: 'ናይ ከባቢ ደገፍ ርኸቢ',
    findSupportSub: 'ቀጥታዊ ኣገልግሎት ደገፍ ርኸቢ',
    findSupportBtn: 'ደገፍ ርኸቢ • Find Support',
    directoryTitle: 'ደገፍ ርኸቡ • Find Support',
    directorySubtitle: 'ክልል ወይ ከተማ ምረጹ፣ ብስም ወይ ኣገልግሎት ድለዩ፣ ብሓደ ጠውቒ ደውሉ።',
    searchPlaceholder: 'ትካል፣ ሆስፒታል ወይ ቁጽሪ ድለዩ...',
    chatPlaceholder: 'ዝስምዓኪ ኣብዚ ጸሓፊ... (Type safely)',
    zeroTraceLabel: 'Zero-Trace • ዝኾነ ሓበሬታ ኣይዕቀብን',
    quickPrompts: [
      { label: 'ኣብ ገዛ ድሕነት ኣይስምዓንን', sendText: 'ኣብ ገዛ ድሕነት ኣይስምዓንን (not safe at home)' },
      { label: 'ንምርግጋእ ሓግዘኒ', sendText: 'ንምርግጋእ ሓግዘኒ (help me breathe)' },
      { label: 'ናይ ከባቢ ሓገዝ ይደሊ', sendText: 'ናይ ከባቢ ሓገዝ ይደሊ' }
    ],
    riddles: [
      {
        id: 1,
        category: 'እንስሳታት (Animals)',
        clue: 'ነዊሕ ክሳድ ዘለዋ እንስሳ (Tall animal with a long neck)',
        answer: 'ዘራፍ',
        englishAnswer: 'GIRAFFE',
        scrambled: ['ፍ', 'ዘ', 'ራ', 'ኣ', 'ን', 'በ', 'ሳ']
      },
      {
        id: 2,
        category: 'ተፈጥሮ (Nature)',
        clue: 'ብመዓልቲ ብርሃን እትህብ ዓባይ ኮኾብ (Gives bright light during the day)',
        answer: 'ጸሓይ',
        englishAnswer: 'SUN',
        scrambled: ['ሓ', 'ወ', 'ጸ', 'ይ', 'ር', 'ሒ', 'ኮ']
      },
      {
        id: 3,
        category: 'ፍረታት (Fruits)',
        clue: 'ብጫ ሕብሪ ዘለዎ ጥዑም ፍረ (Sweet yellow fruit)',
        answer: 'ባናና',
        englishAnswer: 'BANANA',
        scrambled: ['ና', 'ባ', 'ና', 'ፍ', 'ረ', 'ሙ', 'ዝ']
      }
    ]
  },
  so: {
    appSubtitle: 'Halxiraale Erayo • Mindful Word Puzzle',
    dailyClueLabel: 'Halxiraale / Daily Reflection Clue',
    typeWordPlaceholder: 'Halkan ku qor erayga...',
    checkWordBtn: 'Hubi • Check Word',
    correctFeedback: 'Waa sax! (+10 dhibcood) • Correct!',
    tryAgainFeedback: 'Mar kale isku day! • Try again!',
    sessionResetToast: 'Ciyaarta waa la cusboonaysiiyay • Session Reset',
    hubHeading: 'Hel Goobtaada Ammaan',
    hubWelcome: 'Salaan! Halkan waad ku ammaan tahay. Sideen kuu caawin karnaa maanta?',
    hubSubtext: 'Taageero qarsoodi ah oo naxariis leh si aad u hesho xasillooni iyo ammaan.',
    selectRegionLabel: 'Dooro Gobolka ama Magaalada (Select Region or City)',
    shareFeelingsTitle: 'La Wadaag Dareenkaaga',
    shareFeelingsSub: 'Waxaan rabaa inaan ka hadlo dareenkayga',
    talkNowBtn: 'Hadda Hadal • Talk Now',
    findSupportTitle: 'Hel Taageero Maxalli ah',
    findSupportSub: 'Si toos ah ula xiriir adeegyada taageerada',
    findSupportBtn: 'Hel Taageero • Find Support',
    directoryTitle: 'Hel Taageero • Find Support',
    directorySubtitle: 'Dooro gobolkaaga ama magaaladaada, raadi adeegga, oo wac hal taabasho.',
    searchPlaceholder: 'Raadi hay’ad, isbitaal ama lambar...',
    chatPlaceholder: 'Halkan si ammaan ah ugu qor... (Type safely)',
    zeroTraceLabel: 'Zero-Trace • Xog lama kaydiyo',
    quickPrompts: [
      { label: 'Guriga kuma ammaan ahi', sendText: 'Guriga kuma ammaan ahi (not safe at home)' },
      { label: 'Iga caawi inaan neefsado oo dego', sendText: 'Iga caawi inaan neefsado oo dego (help me breathe)' },
      { label: 'Waxaan u baahanahay taageero deegaan', sendText: 'Waxaan u baahanahay taageero deegaan' }
    ],
    riddles: [
      {
        id: 1,
        category: 'Xayawaanka (Animals)',
        clue: 'Xayawaan qoorta dheer leh (Tall animal with a long neck)',
        answer: 'GERI',
        englishAnswer: 'GIRAFFE',
        scrambled: ['R', 'G', 'I', 'E', 'A', 'L', 'N']
      },
      {
        id: 2,
        category: 'Dabeecadda (Nature)',
        clue: 'Xiddig weyn oo iftiin maalintii bixisa (Gives bright light during the day)',
        answer: 'QORRAX',
        englishAnswer: 'SUN',
        scrambled: ['X', 'Q', 'R', 'O', 'A', 'R', 'I']
      },
      {
        id: 3,
        category: 'Miraha (Fruits)',
        clue: 'Miro macaan oo jaalle ah (Sweet yellow fruit)',
        answer: 'MUUS',
        englishAnswer: 'BANANA',
        scrambled: ['S', 'M', 'U', 'U', 'C', 'A', 'N']
      }
    ]
  },
  aa: {
    appSubtitle: 'Qangoora Qasri • Mindful Word Puzzle',
    dailyClueLabel: 'Qasri / Daily Reflection Clue',
    typeWordPlaceholder: 'Qangara akkel uktub...',
    checkWordBtn: 'Asmata • Check Word',
    correctFeedback: 'Meqe! (+10) • Correct!',
    tryAgainFeedback: 'Qagitaak gibbat! • Try again!',
    sessionResetToast: 'Digir qusba yekke • Session Reset',
    hubHeading: 'Amni Araca Gey',
    hubWelcome: 'Salaam! Akkel amnit tan. Asaa mannal koo qokolna?',
    hubSubtext: 'Sirri qokol kee amni geytuh.',
    selectRegionLabel: 'Rakaakay hinnay Magaala Doorit (Select Region or City)',
    shareFeelingsTitle: 'Koo Ciggiltaam Uktub',
    shareFeelingsSub: 'Yoo ciggiltaam warsam faxa',
    talkNowBtn: 'Away Yaab • Talk Now',
    findSupportTitle: 'Dariifa Qokol Gey',
    findSupportSub: 'Qokol ayyunta luk angaaraw',
    findSupportBtn: 'Qokol Gey • Find Support',
    directoryTitle: 'Qokol Gey • Find Support',
    directorySubtitle: 'Rakaakay doorit, essero ab, inki xukuk sek.',
    searchPlaceholder: 'Hospitaal hinnay loowo gorris...',
    chatPlaceholder: 'Koo ciggiltaam akkel uktub... (Type safely)',
    zeroTraceLabel: 'Zero-Trace • Tuu ma daqarsima',
    quickPrompts: [
      { label: 'Buxal amni mayyu', sendText: 'Buxal amni mayyu (not safe at home)' },
      { label: 'Nafsi gacaah yoo qokol', sendText: 'Nafsi gacaah yoo qokol (help me breathe)' },
      { label: 'Dariifa qokol faxa', sendText: 'Dariifa qokol faxa' }
    ],
    riddles: DEFAULT_AM_STRINGS.riddles
  },
  sid: {
    appSubtitle: 'Qaallate Hedo • Mindful Word Puzzle',
    dailyClueLabel: 'Hedo / Daily Reflection Clue',
    typeWordPlaceholder: 'Qaale kawiinni borreessi...',
    checkWordBtn: 'Buuxi • Check Word',
    correctFeedback: 'Dancha! (+10) • Correct!',
    tryAgainFeedback: 'Marro wo’naali! • Try again!',
    sessionResetToast: 'Godo’le haaroo’mitino • Session Reset',
    hubHeading: 'Keeru Bayicho Afiri',
    hubWelcome: 'Keere! Kawiinni keere nootto. Techo ma garinni kaa’lineemmohe?',
    hubSubtext: 'Maaxamino kaa’lo keerenna fooliishsho afi’rate.',
    selectRegionLabel: 'Qoqqowo woy Quchuma Doori (Select Region or City)',
    shareFeelingsTitle: 'Macciishshamannoheha Kuli',
    shareFeelingsSub: 'Macciishshaminoeha hasaawa hasi’reemmo',
    talkNowBtn: 'Xa Hasaawi • Talk Now',
    findSupportTitle: 'Qooxeessu Kaa’lo Afiri',
    findSupportSub: 'Kaa’lote owaante afi’ri',
    findSupportBtn: 'Kaa’lo Afiri • Find Support',
    directoryTitle: 'Kaa’lo Afiri • Find Support',
    directorySubtitle: 'Qoqqowo woy quchuma doori, su’munni hasi, mitteenni woshshi.',
    searchPlaceholder: 'Hospitaale woy kiiro hasi...',
    chatPlaceholder: 'Keerunni kawiinni borreessi... (Type safely)',
    zeroTraceLabel: 'Zero-Trace • Ayirrado maaxantanno, di-suuqantanno',
    quickPrompts: [
      { label: 'Mine keere di-macciishshama', sendText: 'Mine keere di-macciishshama (not safe at home)' },
      { label: 'Fooliishshi’rate kaa’lie', sendText: 'Fooliishshi’rate kaa’lie (help me breathe)' },
      { label: 'Qooxeessu kaa’lo hasi’reemmo', sendText: 'Qooxeessu kaa’lo hasi’reemmo' }
    ],
    riddles: DEFAULT_AM_STRINGS.riddles
  },
  wal: {
    appSubtitle: 'Qaalaa Kaassaa • Mindful Word Puzzle',
    dailyClueLabel: 'Kaassaa / Daily Reflection Clue',
    typeWordPlaceholder: 'Qaalaa haan xaafa...',
    checkWordBtn: 'Shaakka • Check Word',
    correctFeedback: 'Lo’o! (+10) • Correct!',
    tryAgainFeedback: 'Zaara mala! • Try again!',
    sessionResetToast: 'Kaassay oorattis • Session Reset',
    hubHeading: 'Saro Sohuwaa Demma',
    hubWelcome: 'Saro! Haan saro de’aasa. Hachchi waatidi nena maaddanee?',
    hubSubtext: 'Xoonettida qotta maaduwaa sarotettaassi.',
    selectRegionLabel: 'Killiliyaa woy Katamaa Doora (Select Region or City)',
    shareFeelingsTitle: 'Neessi Siyettiyaabaa Oda',
    shareFeelingsSub: 'Taassi siyettiyaabaa haasayana koyays',
    talkNowBtn: 'Ha’i Haasaya • Talk Now',
    findSupportTitle: 'Heeraa Maaduwaa Demma',
    findSupportSub: 'Maaduwaa oosuwaa demma',
    findSupportBtn: 'Maaduwaa Demma • Find Support',
    directoryTitle: 'Maaduwaa Demma • Find Support',
    directorySubtitle: 'Killiliyaa woy katamaa doora, sunttan koya, issitoo xeesa.',
    searchPlaceholder: 'Hospitaaliyaa woy payduwaa koya...',
    chatPlaceholder: 'Saruwan haan xaafa... (Type safely)',
    zeroTraceLabel: 'Zero-Trace • Aybinne minjjettenna',
    quickPrompts: [
      { label: 'Soo giddon sarotetti baawa', sendText: 'Soo giddon sarotetti baawa (not safe at home)' },
      { label: 'Woppanau tana maadda', sendText: 'Woppanau tana maadda (help me breathe)' },
      { label: 'Heeraa maaduwaa koyays', sendText: 'Heeraa maaduwaa koyays' }
    ],
    riddles: DEFAULT_AM_STRINGS.riddles
  },
  en: {
    appSubtitle: 'Mindful Word Puzzle • Enqoklsh',
    dailyClueLabel: 'Daily Reflection Clue',
    typeWordPlaceholder: 'Type your word here...',
    checkWordBtn: 'Check Word',
    correctFeedback: 'Well done! Correct answer (+10 pts)',
    tryAgainFeedback: 'Try again!',
    sessionResetToast: 'Session Reset',
    hubHeading: 'Find Your Safe Space',
    hubWelcome: 'Welcome. You are safe here. How can we support you today?',
    hubSubtext: 'Compassionate, confidential support to restore calm, safety, and clarity.',
    selectRegionLabel: 'Select Region or Sub-City',
    shareFeelingsTitle: 'Share What You Feel',
    shareFeelingsSub: 'Confidential AI Listener',
    talkNowBtn: 'Talk Now',
    findSupportTitle: 'Find Local Support',
    findSupportSub: 'Emergency & Regional Directory',
    findSupportBtn: 'Find Support',
    directoryTitle: 'Find Support • Ethiopian Directory',
    directorySubtitle: 'Choose your region or city, search by organization or service, and call with one tap.',
    searchPlaceholder: 'Search organization, hospital, service, or number...',
    chatPlaceholder: 'Share what you feel safely...',
    zeroTraceLabel: 'Zero-Trace • Nothing is saved on this device',
    quickPrompts: [
      { label: 'I do not feel safe at home', sendText: 'I do not feel safe at home' },
      { label: 'Help me breathe and calm down', sendText: 'Help me breathe and calm down' },
      { label: 'I need local support contacts', sendText: 'I need local support contacts' }
    ],
    riddles: [
      {
        id: 1,
        category: 'Animals',
        clue: 'Tall animal with a long neck found in East Africa',
        answer: 'GIRAFFE',
        englishAnswer: 'GIRAFFE',
        scrambled: ['F', 'G', 'R', 'I', 'A', 'E', 'F']
      },
      {
        id: 2,
        category: 'Nature',
        clue: 'Bright star that gives warm daylight every morning',
        answer: 'SUN',
        englishAnswer: 'SUN',
        scrambled: ['N', 'S', 'U', 'R', 'A', 'Y', 'S']
      },
      {
        id: 3,
        category: 'Fruits',
        clue: 'Sweet yellow fruit enjoyed across Ethiopia',
        answer: 'BANANA',
        englishAnswer: 'BANANA',
        scrambled: ['N', 'B', 'A', 'N', 'A', 'A', 'M']
      }
    ]
  }
};

export function getLocalizedStrings(code: string): LocalizedStrings {
  return LOCALIZED_UI[code] || DEFAULT_AM_STRINGS;
}
