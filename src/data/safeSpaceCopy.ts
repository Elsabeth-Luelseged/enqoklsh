import type { VerificationStatus } from './supportDirectory';

export type AppLang = 'am' | 'om' | 'ti' | 'en';
export type SafeLang = AppLang;
export type ChatVoiceLang = AppLang;

export interface SafeCopy {
  brandName: string;
  topBarHubTitle: string;
  topBarDirectoryTitle: string;
  topBarChatTitle: string;
  zeroTrace: string;
  shakeExit: string;
  desktopLabel: string;
  mobileLabel: string;
  hubHeading: string;
  hubWelcome: string;
  hubSubtext: string;
  emotionPrefix: string;
  languageSwitchLabel: string;
  selectRegionLabel: string;
  allEthiopiaOption: string;
  addisAllOption: string;
  addisSubCitiesGroup: string;
  regionsGroup: string;
  shareFeelingsTitle: string;
  shareFeelingsSub: string;
  shareFeelingsBody: string;
  talkNowBtn: string;
  findSupportTitle: string;
  findSupportSub: string;
  findSupportBodyPrefix: string;
  findSupportBodySuffix: string;
  yourRegionFallback: string;
  findSupportBtn: string;
  quickExitTitle: string;
  quickExitBody: string;
  dirEyebrow: string;
  dirTitle: string;
  dirSubtitle: string;
  dirSearchLabel: string;
  dirSearchPlaceholder: string;
  dirRegionLabel: string;
  findNearbyBtn: string;
  nearbyOnBtn: string;
  locatingBtn: string;
  clearLabel: string;
  geoUnsupported: string;
  geoSortedMsg: string;
  geoDeniedMsg: string;
  emergencyStripTitle: string;
  emergencyStripSubtitle: string;
  fullDetailsBtn: string;
  hideBtn: string;
  showBtn: string;
  categoriesLabel: string;
  viewAllServicesBtn: string;
  foundServicesLabel: string;
  showAllRegionsBtn: string;
  emptyTitle: string;
  emptyBody: string;
  callNowLabel: string;
  directionsLabel: string;
  coverageLabel: string;
  hoursFallbackText: string;
  sourceToggleLabel: string;
  officialSourceLabel: string;
  cityZoneLabel: string;
  gpsLabel: string;
  lastVerifiedLabel: string;
  statusLabel: string;
  pendingVerificationText: string;
  chatSubHeaderEphemeral: string;
  chatDirectoryBtn: string;
  chatPlaceholder: string;
  chatQuickPrompts: string[];
  sidebarFeelingLabel: string;
  sidebarFeelingNote: string;
  sidebarBreathLabel: string;
  sidebarBreathBody: string;
  sidebarShortcutsLabel: string;
  sidebarOpenDirBtn: string;
  sidebarPrivacyTitle: string;
  sidebarPrivacyBody: string;
  verificationLabels: Record<VerificationStatus, string>;
}

export const SAFE_SPACE_COPY: Record<AppLang, SafeCopy> = {
  am: {
    brandName: 'እንቆቅልሽ',
    topBarHubTitle: 'እንቆቅልሽ • ደህንነቱ የተጠበቀ ቦታ',
    topBarDirectoryTitle: 'እንቆቅልሽ • ድጋፍ ያግኙ',
    topBarChatTitle: 'እንቆቅልሽ • ሚስጥራዊ ውይይት',
    zeroTrace: 'ምንም መረጃ አይቀመጥም',
    shakeExit: 'በመንቀጥቀጥ ውጣ',
    desktopLabel: 'ዴስክቶፕ',
    mobileLabel: 'ሞባይል',
    hubHeading: 'ደህንነቱ የተጠበቀ ቦታሽን አግኚ',
    hubWelcome: 'ሰላም! እዚህ ደህና ነሽ። ዛሬ እንዴት ልንረዳሽ እንችላለን?',
    hubSubtext: 'መረጋጋትን፣ ደህንነትን እና ግልጽነትን ለመመለስ ሚስጥራዊ እና ርህሩህ ድጋፍ።',
    emotionPrefix: 'ስሜትሽ ተረድቷል',
    languageSwitchLabel: 'ቋንቋ',
    selectRegionLabel: 'ክልል ወይም ክፍለ ከተማ ይምረጡ',
    allEthiopiaOption: 'ሁሉም ኢትዮጵያ / አዲስ አበባ',
    addisAllOption: 'አዲስ አበባ — ሁሉም ክፍለ ከተሞች',
    addisSubCitiesGroup: 'የአዲስ አበባ ክፍለ ከተሞች',
    regionsGroup: 'ክልሎች እና የከተማ አስተዳደሮች',
    shareFeelingsTitle: 'ስሜትሽን አጋሪ',
    shareFeelingsSub: 'ሚስጥራዊ የውይይት ጓደኛ',
    shareFeelingsBody: 'ያለ ፍርድ እና በሚስጥር በአማርኛ በነፃነት አውሪ። ምንም የውይይት ታሪክ አይቀመጥም።',
    talkNowBtn: 'አሁን አውሪ',
    findSupportTitle: 'የአካባቢ ድጋፍ አግኚ',
    findSupportSub: 'ቀጥታ የድጋፍ አገልግሎት',
    findSupportBodyPrefix: 'በ',
    findSupportBodySuffix: ' ውስጥ የሚገኙ የህክምና፣ የአእምሮ ጤና፣ የህግ፣ የመጠለያ እና የአስቸኳይ ጊዜ ድጋፍ መስመሮችን በቀጥታ አግኚ።',
    yourRegionFallback: 'አካባቢሽ',
    findSupportBtn: 'ድጋፍ አግኝ',
    quickExitTitle: 'ፈጣን መውጫ፦',
    quickExitBody: 'ወደ ቃላት ጨዋታው በቅጽበት ለመመለስ ስልክሽን አንቀጥቅጪ ወይም «በመንቀጥቀጥ ውጣ» ተጫኚ።',
    dirEyebrow: 'የኢትዮጵያ አስቸኳይ እና ክልላዊ የድጋፍ ማውጫ',
    dirTitle: 'ድጋፍ ያግኙ',
    dirSubtitle: 'ያሉበትን ክልል ወይም ከተማ ይምረጡ፣ በስም ወይም በአገልግሎት ይፈልጉ፤ በአንድ ንካ ይደውሉ።',
    dirSearchLabel: 'ድርጅት ወይም አገልግሎት ይፈልጉ',
    dirSearchPlaceholder: 'ድርጅት፣ ሆስፒታል ወይም ቁጥር ይፈልጉ...',
    dirRegionLabel: 'ክልል ወይም ከተማ ይምረጡ',
    findNearbyBtn: 'በአቅራቢያ ፈልግ',
    nearbyOnBtn: 'አቅራቢያ በርቷል',
    locatingBtn: 'በመፈለግ ላይ...',
    clearLabel: 'አጽዳ',
    geoUnsupported: 'ይህ መተግበሪያ የአካባቢ አገልግሎትን አይደግፍም።',
    geoSortedMsg: 'በአቅራቢያ የሚገኙ ተቋማት ቅድሚያ ተሰጥተው ተደርድረዋል (ለዚህ ክፍለ ጊዜ ብቻ፣ አይቀመጥም)።',
    geoDeniedMsg: 'የአካባቢ ፈቃድ አልተሰጠም። ከታች በክልል እና በከተማ መምረጥ ይችላሉ።',
    emergencyStripTitle: 'ብሔራዊ እና አስቸኳይ ጥሪዎች',
    emergencyStripSubtitle: 'የተመረጠው ክልል ምንም ይሁን ሁልጊዜ ይታያል • የሽፋን ማስታወሻውን ያረጋግጡ',
    fullDetailsBtn: 'ሙሉ ዝርዝር',
    hideBtn: 'ደብቅ',
    showBtn: 'አሳይ',
    categoriesLabel: 'ምድቦች',
    viewAllServicesBtn: 'ሁሉንም አገልግሎቶች አሳይ',
    foundServicesLabel: 'የተገኙ አገልግሎቶች',
    showAllRegionsBtn: 'ሁሉንም ክልሎች አሳይ',
    emptyTitle: 'በዚህ ምድብ የተረጋገጠ ዝርዝር ገና አልተጨመረም',
    emptyBody: 'ሁሉንም አገልግሎቶች ይመልከቱ ወይም ከላይ ያሉትን ብሔራዊ እና አስቸኳይ ጥሪዎች ይጠቀሙ።',
    callNowLabel: 'አሁን ይደውሉ',
    directionsLabel: 'አቅጣጫ',
    coverageLabel: 'ሽፋን',
    hoursFallbackText: 'የስራ ሰዓት እና የክልል ሽፋን በኦፊሴላዊ ምንጭ ያረጋግጡ',
    sourceToggleLabel: 'የምንጭ እና ማረጋገጫ መረጃ',
    officialSourceLabel: 'ኦፊሴላዊ ምንጭ',
    cityZoneLabel: 'ከተማ / ዞን / ወረዳ',
    gpsLabel: 'አቀማመጥ',
    lastVerifiedLabel: 'መጨረሻ የተረጋገጠበት',
    statusLabel: 'ሁኔታ',
    pendingVerificationText: 'ኦፊሴላዊ ማረጋገጫ በመጠባበቅ ላይ',
    chatSubHeaderEphemeral: 'ውይይቱ አይቀመጥም',
    chatDirectoryBtn: 'ድጋፍ አግኝ',
    chatPlaceholder: 'የሚሰማሽን እዚህ ጻፊ...',
    chatQuickPrompts: [
      'ቤት ውስጥ ደህንነት አይሰማኝም',
      'ለመረጋጋት እርዳኝ',
      'የክፍለ ከተማ እርዳታ እፈልጋለሁ'
    ],
    sidebarFeelingLabel: 'የተረዳ ስሜት',
    sidebarFeelingNote: 'ጊዜሽን ውሰጂ። እዚህ የምትመርጪው እያንዳንዱ እርምጃ በእጅሽ ነው።',
    sidebarBreathLabel: 'የመረጋጋት ትንፋሽ',
    sidebarBreathBody: 'ለ 4 ሰከንድ በቀስታ አየር ሳቢ · ለ 4 ሰከንድ ያዢ · ለ 6 ሰከንድ በቀስታ አውጪ።',
    sidebarShortcutsLabel: 'ፈጣን የድጋፍ አማራጮች',
    sidebarOpenDirBtn: 'የድጋፍ ማውጫ ክፈት',
    sidebarPrivacyTitle: 'ሙሉ ሚስጥራዊነት',
    sidebarPrivacyBody: 'እዚህ የሚጻፍም ሆነ በድምጽ የሚገባ ማንኛውም ነገር አይቀመጥም። በማንኛውም ጊዜ የመውጫ ቁልፉን በመጫን ሁሉንም ወዲያውኑ ማጥፋት ትችያለሽ።',
    verificationLabels: {
      verified: 'የተረጋገጠ',
      needs_verification: 'ማረጋገጫ ያስፈልጋል',
      legacy_regional_listing: 'የቀድሞ ክልላዊ ዝርዝር • ያረጋግጡ'
    }
  },
  om: {
    brandName: 'Enqoklsh',
    topBarHubTitle: 'Enqoklsh • Bakka Nagaa',
    topBarDirectoryTitle: 'Enqoklsh • Deeggarsa Argadhu',
    topBarChatTitle: 'Enqoklsh • Marii Dhoksaa',
    zeroTrace: 'Wanti tokkoyyuu hin kuufamu',
    shakeExit: 'Raasuun Ba’i',
    desktopLabel: 'Deeskiitooppii',
    mobileLabel: 'Mobaayilii',
    hubHeading: 'Bakka Nagaa Kee Argadhu',
    hubWelcome: 'Nagaa! Asitti nagaa qabda. Har’a akkamiin si gargaaruu dandeenya?',
    hubSubtext: 'Deeggarsa dhoksaa fi mararfannoo qabu nageenyaa fi tasgabbii kee eeguuf.',
    emotionPrefix: 'Miirri kee hubatameera',
    languageSwitchLabel: 'Afaan',
    selectRegionLabel: 'Naannoo yookiin Magaalaa Filadhu',
    allEthiopiaOption: 'Itoophiyaa Hunda / Finfinnee',
    addisAllOption: 'Finfinnee — Kutaawwan Magaalaa Hunda',
    addisSubCitiesGroup: 'Kutaawwan Magaalaa Finfinnee',
    regionsGroup: 'Naannoolee fi Magaalota',
    shareFeelingsTitle: 'Miira Kee Qooddadhu',
    shareFeelingsSub: 'Dhaggeeffataa AI Dhoksaa',
    shareFeelingsBody: 'Afaan Oromootiin bilisaan fi dhoksaan dubbadhu. Seenaan marii tokkoyyuu hin kuufamu.',
    talkNowBtn: 'Amma Dubbadhu',
    findSupportTitle: 'Deeggarsa Naannoo Argadhu',
    findSupportSub: 'Galmee Deeggarsaa Kallattii',
    findSupportBodyPrefix: 'Tajaajila fayyaa, fayyaa sammuu, seeraa, bakka boqonnaa fi balaa tasaa naannoo ',
    findSupportBodySuffix: ' keessatti argadhu.',
    yourRegionFallback: 'naannoo kee',
    findSupportBtn: 'Deeggarsa Argadhu',
    quickExitTitle: 'Ariitiin Ba’i:',
    quickExitBody: 'Yeroo barbaaddetti bilbila raasi yookiin «Raasuun Ba’i» cuqaasuun gara taphaatti deebi’i.',
    dirEyebrow: 'GALMEE DEEGGARSA BALAA TASAA FI NAANNOO ITOOPHIYAA',
    dirTitle: 'Deeggarsa Argadhu',
    dirSubtitle: 'Naannoo yookiin magaalaa filadhu, maqaan yookiin tajaajilaan barbaadi, tuqaa tokkoon bilbili.',
    dirSearchLabel: 'Dhaabbata yookiin Tajaajila Barbaadi',
    dirSearchPlaceholder: 'Dhaabbata, hospitaala yookiin lakkoofsa barbaadi...',
    dirRegionLabel: 'Naannoo yookiin Magaalaa Filadhu',
    findNearbyBtn: 'Dhiyoo Barbaadi',
    nearbyOnBtn: 'Dhiyoo Banaadha',
    locatingBtn: 'Barbaadaa jira...',
    clearLabel: 'Haqi',
    geoUnsupported: 'Biraawuzariin kun tajaajila iddoo hin deeggaru.',
    geoSortedMsg: 'Dhaabbileen dhiyoo duraan tarreeffamaniiru (yeroo kana qofa, hin kuufamu).',
    geoDeniedMsg: 'Hayyamni iddoo hin kennamne. Gadiitti naannoo fi magaalaan filachuu dandeessa.',
    emergencyStripTitle: 'Lakkoofsota Balaa Tasaa Biyyaalessaa',
    emergencyStripSubtitle: 'Filannoo naannoo kamiyyuu waliin mul’ata • Yaadannoo uwwisaa mirkaneeffadhu',
    fullDetailsBtn: 'Bal’ina Guutuu',
    hideBtn: 'Dhoksi',
    showBtn: 'Agarsiisi',
    categoriesLabel: 'Ramaddiiwwan',
    viewAllServicesBtn: 'Tajaajila Hunda Agarsiisi',
    foundServicesLabel: 'Tajaajiloota Argaman',
    showAllRegionsBtn: 'Naannoolee Hunda',
    emptyTitle: 'Ramaddii kana keessatti galmeen mirkanaa’e ammaaf hin jiru',
    emptyBody: 'Tajaajiloota hunda ilaali yookiin lakkoofsota balaa tasaa olii fayyadami.',
    callNowLabel: 'Bilbili',
    directionsLabel: 'Kallattii',
    coverageLabel: 'Uwwisa',
    hoursFallbackText: 'Sa’aatii hojii fi uwwisa naannoo madda sirrii irraa mirkaneeffadhu',
    sourceToggleLabel: 'Madda fi Odeeffannoo Mirkaneeffannaa',
    officialSourceLabel: 'Madda Sirrii',
    cityZoneLabel: 'Magaalaa / Godina / Aanaa',
    gpsLabel: 'Iddoo GPS',
    lastVerifiedLabel: 'Yeroo Dhumaa Mirkanaa’e',
    statusLabel: 'Haala',
    pendingVerificationText: 'Mirkaneeffannaa sirrii eeggachaa jira',
    chatSubHeaderEphemeral: 'Mariin kun hin kuufamu',
    chatDirectoryBtn: 'Galmee Deeggarsaa',
    chatPlaceholder: 'Waan sitti dhaga’amu asitti barreessi...',
    chatQuickPrompts: [
      'Mana keessatti nageenyi natti hin dhaga’amu',
      'Akkan tasgabbaa’u na gargaari',
      'Gargaarsa naannoo barbaada'
    ],
    sidebarFeelingLabel: 'Miira Hubatame',
    sidebarFeelingNote: 'Suuta jedhi. Tarkaanfii hunda ofii keetiin murteessita.',
    sidebarBreathLabel: 'Hafuura Tasgabbii',
    sidebarBreathBody: 'Sekoondii 4f suuta ol fudhadhu · sekoondii 4f qabadhu · sekoondii 6f suuta gad baasi.',
    sidebarShortcutsLabel: 'Gargaarsa Ariifachiisaa',
    sidebarOpenDirBtn: 'Galmee Deeggarsaa Bani',
    sidebarPrivacyTitle: 'Iccitii Guutuu',
    sidebarPrivacyBody: 'Wanti barreessitu yookiin sagaleen galchitu hin kuufamu. Yeroo barbaaddetti mallattoo cufaa cuqaasuun hunda haqi.',
    verificationLabels: {
      verified: 'Mirkanaa’e',
      needs_verification: 'Mirkaneeffannaa Barbaada',
      legacy_regional_listing: 'Galmee Naannoo Durii • Mirkaneeffadhu'
    }
  },
  ti: {
    brandName: 'እንቆቅልሽ',
    topBarHubTitle: 'እንቆቅልሽ • ውሑስ ቦታ',
    topBarDirectoryTitle: 'እንቆቅልሽ • ደገፍ ርኸቡ',
    topBarChatTitle: 'እንቆቅልሽ • ምስጢራዊ ዕላል',
    zeroTrace: 'ዝኾነ ሓበሬታ ኣይዕቀብን',
    shakeExit: 'ብምንቅጥቃጥ ውጻእ',
    desktopLabel: 'ዴስክቶፕ',
    mobileLabel: 'ሞባይል',
    hubHeading: 'ውሑስ ቦታኺ ርኸቢ',
    hubWelcome: 'ሰላም! ኣብዚ ውሑስ ኢኺ። ሎሚ ብኸመይ ክንሕግዘኪ ንኽእል?',
    hubSubtext: 'ምስጢራዊን ርህሩህን ደገፍ ንሰላምን ድሕነትን።',
    emotionPrefix: 'ስምዒትኪ ተረዲኡ',
    languageSwitchLabel: 'ቋንቋ',
    selectRegionLabel: 'ክልል ወይ ከተማ ምረጹ',
    allEthiopiaOption: 'ኩላ ኢትዮጵያ / ኣዲስ ኣበባ',
    addisAllOption: 'ኣዲስ ኣበባ — ኩለን ክፍለ ከተማታት',
    addisSubCitiesGroup: 'ክፍለ ከተማታት ኣዲስ ኣበባ',
    regionsGroup: 'ክልላትን ምምሕዳራት ከተማን',
    shareFeelingsTitle: 'ስምዒትኪ ኣካፍሊ',
    shareFeelingsSub: 'ምስጢራዊ ሰማዒ ዕላል',
    shareFeelingsBody: 'ብትግርኛ ብናጽነትን ብምስጢርን ተዛረቢ። ዝኾነ ታሪኽ ዕላል ኣይዕቀብን።',
    talkNowBtn: 'ሕጂ ተዛረቢ',
    findSupportTitle: 'ናይ ከባቢ ደገፍ ርኸቢ',
    findSupportSub: 'ቀጥታዊ ኣገልግሎት ደገፍ',
    findSupportBodyPrefix: 'ኣብ ',
    findSupportBodySuffix: ' ዝርከቡ ናይ ሕክምና፡ ኣእምሮኣዊ ጥዕና፡ ሕጊ፡ መጽለሊን ህጹጽ ሓገዝን ብቐጥታ ርኸቢ።',
    yourRegionFallback: 'ከባቢኺ',
    findSupportBtn: 'ደገፍ ርኸቢ',
    quickExitTitle: 'ቅልጡፍ መውጽኢ፦',
    quickExitBody: 'ናብ ጸወታ ቃላት ብቕጽበት ንምምላስ ስልክኺ ኣንቅጥቅጢ ወይ «ብምንቅጥቃጥ ውጻእ» ጠውቒ።',
    dirEyebrow: 'ናይ ኢትዮጵያ ህጹጽን ክልላውን ዝርዝር ደገፍ',
    dirTitle: 'ደገፍ ርኸቡ',
    dirSubtitle: 'ክልል ወይ ከተማ ምረጹ፡ ብስም ወይ ኣገልግሎት ድለዩ፡ ብሓደ ምጥዋቕ ደውሉ።',
    dirSearchLabel: 'ትካል ወይ ኣገልግሎት ድለዩ',
    dirSearchPlaceholder: 'ትካል፡ ሆስፒታል ወይ ቁጽሪ ድለዩ...',
    dirRegionLabel: 'ክልል ወይ ከተማ ምረጹ',
    findNearbyBtn: 'ቀረባ ድለ',
    nearbyOnBtn: 'ቀረባ ክፉት ኣሎ',
    locatingBtn: 'ይድለ ኣሎ...',
    clearLabel: 'ኣጽሪ',
    geoUnsupported: 'እዚ ብራውዘር ኣገልግሎት ኣቀማምጣ ኣይድግፍን።',
    geoSortedMsg: 'ኣብ ቀረባ ዝርከቡ ትካላት ቅድሚት ተሰሪዖም (ንዚ እዋን ጥራይ፣ ኣይዕቀብን)።',
    geoDeniedMsg: 'ፍቓድ ኣቀማምጣ ኣይተዋህበን። ኣብ ታሕቲ ብክልልን ከተማን ክትመርጹ ትኽእሉ።',
    emergencyStripTitle: 'ሃገራውን ህጹጽን ቁጽርታት ጻውዒት',
    emergencyStripSubtitle: 'ዝተመርጸ ክልል ብዘየገድስ ኩሉ ግዜ ይርአ • ናይ ሽፋን ማስታወሻ ኣረጋግጹ',
    fullDetailsBtn: 'ሙሉእ ዝርዝር',
    hideBtn: 'ሕባእ',
    showBtn: 'ኣርኢ',
    categoriesLabel: 'ምድባት',
    viewAllServicesBtn: 'ኩሉ ኣገልግሎት ኣርኢ',
    foundServicesLabel: 'ዝተረኽቡ ኣገልግሎታት',
    showAllRegionsBtn: 'ኩሎም ክልላት',
    emptyTitle: 'ኣብዚ ምድብ ዝተረጋገጸ ዝርዝር ገና ኣይተወሰኸን',
    emptyBody: 'ኩሉ ኣገልግሎት ርኣዩ ወይ ነቶም ኣብ ላዕሊ ዘለዉ ህጹጻት ቁጽርታት ተጠቐሙ።',
    callNowLabel: 'ሕጂ ደውሉ',
    directionsLabel: 'ኣንፈት',
    coverageLabel: 'ሽፋን',
    hoursFallbackText: 'ሰዓታት ስራሕን ሽፋን ክልልን ብኦፊሴላዊ ምንጪ ኣረጋግጹ',
    sourceToggleLabel: 'ምንጭን ሓበሬታ ማረጋገጽን',
    officialSourceLabel: 'ኦፊሴላዊ ምንጪ',
    cityZoneLabel: 'ከተማ / ዞባ / ወረዳ',
    gpsLabel: 'ኣቀማምጣ',
    lastVerifiedLabel: 'መወዳእታ ዝተረጋገጸ',
    statusLabel: 'ኩነታት',
    pendingVerificationText: 'ኦፊሴላዊ ማረጋገጺ ኣብ ምጽባይ',
    chatSubHeaderEphemeral: 'ዕላል ኣይዕቀብን',
    chatDirectoryBtn: 'ደገፍ ርኸቢ',
    chatPlaceholder: 'ዝስምዓኪ ኣብዚ ጸሓፊ...',
    chatQuickPrompts: [
      'ኣብ ገዛ ድሕነት ኣይስምዓንን',
      'ንምርግጋእ ሓግዘኒ',
      'ናይ ከባቢ ሓገዝ ይደሊ'
    ],
    sidebarFeelingLabel: 'ዝተረድአ ስምዒት',
    sidebarFeelingNote: 'ግዜኺ ውሰዲ። ኣብዚ እትመርጽዮ ኩሉ ስጉምቲ ኣብ ኢድኪ እዩ።',
    sidebarBreathLabel: 'ናይ ምርግጋእ ትንፋስ',
    sidebarBreathBody: 'ን4 ሰከንድ ብህድኣት ስሓቢ · ን4 ሰከንድ ሓዝዮ · ን6 ሰከንድ ብህድኣት ኣውጽእዮ።',
    sidebarShortcutsLabel: 'ቅልጡፋት መስመራት ደገፍ',
    sidebarOpenDirBtn: 'ዝርዝር ደገፍ ክፈቲ',
    sidebarPrivacyTitle: 'ሙሉእ ምስጢራውነት',
    sidebarPrivacyBody: 'ኣብዚ ዝጸሓፍ ወይ ብድምጺ ዝኣቱ ዝኾነ ነገር ኣይዕቀብን። ብዝኾነ ግዜ መውጽኢ ብምጥዋቕ ኩሉ ብቕጽበት ይድምሰስ።',
    verificationLabels: {
      verified: 'ዝተረጋገጸ',
      needs_verification: 'ማረጋገጺ የድሊ',
      legacy_regional_listing: 'ናይ ቀደም ክልላዊ ዝርዝር • ኣረጋግጹ'
    }
  },
  en: {
    brandName: 'Enqoklsh',
    topBarHubTitle: 'Enqoklsh • Safe Sanctuary',
    topBarDirectoryTitle: 'Enqoklsh • Find Support',
    topBarChatTitle: 'Enqoklsh • Private Chat',
    zeroTrace: 'Zero-Trace • Nothing is saved',
    shakeExit: 'Shake Exit',
    desktopLabel: 'Desktop',
    mobileLabel: 'Mobile',
    hubHeading: 'Find Your Safe Space',
    hubWelcome: 'Welcome. You are safe here. How can we support you today?',
    hubSubtext: 'Compassionate, confidential support to restore calm, safety, and clarity.',
    emotionPrefix: 'Feeling recognized',
    languageSwitchLabel: 'Language',
    selectRegionLabel: 'Select Region or Sub-City',
    allEthiopiaOption: 'All Ethiopia / Addis Ababa',
    addisAllOption: 'Addis Ababa — All Sub-Cities',
    addisSubCitiesGroup: 'Addis Ababa Sub-Cities',
    regionsGroup: 'Regional States & Chartered Cities',
    shareFeelingsTitle: 'Share What You Feel',
    shareFeelingsSub: 'Confidential AI Listener',
    shareFeelingsBody: 'Speak freely in English with our gentle, non-judgmental AI listener. Zero history is ever saved.',
    talkNowBtn: 'Talk Now',
    findSupportTitle: 'Find Local Support',
    findSupportSub: 'Direct Support Directory',
    findSupportBodyPrefix: 'Connect directly with medical, mental health, legal, shelter, emergency, and regional contacts in ',
    findSupportBodySuffix: '.',
    yourRegionFallback: 'your region',
    findSupportBtn: 'Find Support',
    quickExitTitle: 'Quick Exit:',
    quickExitBody: 'Shake your phone or tap Shake Exit / X at any moment to return immediately to the word puzzle.',
    dirEyebrow: 'ETHIOPIAN EMERGENCY & REGIONAL SUPPORT DIRECTORY',
    dirTitle: 'Find Support',
    dirSubtitle: 'Select your region or city, search by organization or service, and call with one tap.',
    dirSearchLabel: 'Search Organization or Service',
    dirSearchPlaceholder: 'Search organization, hospital, service, or number...',
    dirRegionLabel: 'Select Region or City',
    findNearbyBtn: 'Find Nearby',
    nearbyOnBtn: 'Nearby On',
    locatingBtn: 'Locating...',
    clearLabel: 'Clear',
    geoUnsupported: 'Location services are not supported by this browser.',
    geoSortedMsg: 'Sorted by nearest facilities with map coordinates (session-only, never saved).',
    geoDeniedMsg: 'Location permission was not granted. You can still filter by region and city below.',
    emergencyStripTitle: 'National & Emergency Contacts',
    emergencyStripSubtitle: 'Always visible regardless of region filter • Check coverage note on each card',
    fullDetailsBtn: 'Full Details',
    hideBtn: 'Hide',
    showBtn: 'Show',
    categoriesLabel: 'Categories',
    viewAllServicesBtn: 'View All Services',
    foundServicesLabel: 'Matching Services',
    showAllRegionsBtn: 'All Regions',
    emptyTitle: 'No verified listings match this filter yet',
    emptyBody: 'View all services or use the National & Emergency Contacts above.',
    callNowLabel: 'Call',
    directionsLabel: 'Directions',
    coverageLabel: 'Coverage',
    hoursFallbackText: 'Verify operating hours and coverage from official source',
    sourceToggleLabel: 'Source & Verification Info',
    officialSourceLabel: 'Official Source',
    cityZoneLabel: 'City / Zone / Woreda',
    gpsLabel: 'GPS',
    lastVerifiedLabel: 'Last Verified',
    statusLabel: 'Status',
    pendingVerificationText: 'Pending official confirmation',
    chatSubHeaderEphemeral: 'Ephemeral Session',
    chatDirectoryBtn: 'Directory',
    chatPlaceholder: 'Share what you feel safely...',
    chatQuickPrompts: [
      'I do not feel safe at home',
      'Help me breathe and calm down',
      'I need local support contacts'
    ],
    sidebarFeelingLabel: 'Recognized Feeling',
    sidebarFeelingNote: 'Take your time. You are in control of every step you choose here.',
    sidebarBreathLabel: 'Calm Breathing',
    sidebarBreathBody: 'Inhale slowly for 4s · Hold gently for 4s · Exhale slowly for 6s.',
    sidebarShortcutsLabel: 'Immediate Support Shortcuts',
    sidebarOpenDirBtn: 'Open Support Directory',
    sidebarPrivacyTitle: 'Zero-Trace Privacy',
    sidebarPrivacyBody: 'Nothing typed or spoken here is stored in browser storage or history. Tap X at any moment to clear memory instantly.',
    verificationLabels: {
      verified: 'Verified',
      needs_verification: 'Needs Verification',
      legacy_regional_listing: 'Legacy Listing • Verify Region'
    }
  }
};

export const AM_BADGE_MAP: Record<string, string> = {
  'National Emergency': 'ብሔራዊ አስቸኳይ ጥሪ',
  'Secondary Emergency': 'ተጨማሪ አስቸኳይ ጥሪ',
  'Police Emergency': 'የፖሊስ አስቸኳይ ጥሪ',
  'Federal Police': 'ፌዴራል ፖሊስ',
  'Ambulance': 'አምቡላንስ',
  'Fire & Rescue': 'እሳት እና አደጋ',
  'Addis Ababa Fire': 'የአዲስ አበባ እሳት አደጋ',
  'GBV Hotline': 'የፆታዊ ጥቃት መስመር',
  'GBV Help Line': 'የፆታዊ ጥቃት እርዳታ',
  'Child Help Line': 'የህፃናት እርዳታ መስመር',
  'National PHEOC': 'ብሔራዊ የጤና አስቸኳይ ማዕከል',
  'Regional PHEOC': 'ክልላዊ የጤና አስቸኳይ ማዕከል',
  'Legacy Regional Listing': 'የቀድሞ ክልላዊ ዝርዝር',
  'Regional Health Bureau': 'የክልል ጤና ቢሮ',
  'Legacy Bureau Listing': 'የቀድሞ ቢሮ ዝርዝር',
  'Hospital': 'ሆስፒታል',
  'Referral Hospital': 'ሪፈራል ሆስፒታል',
  'Hospital & One-Stop': 'ሆስፒታል እና አንድ ማዕከል',
  'Mental Health Hospital': 'የአእምሮ ጤና ሆስፒታል',
  'Psychiatry Dept': 'የሳይካትሪ ክፍል',
  'Psychiatry & Hotline': 'ሳይካትሪ እና የጥሪ መስመር',
  'Safe Shelter & Protection': 'ጊዜያዊ መጠለያ እና ጥበቃ',
  'Medical + Legal + Police': 'ህክምና + ህግ + ፖሊስ',
  'Legal Aid': 'የህግ ድጋፍ',
  'Sub-City Desk': 'የክፍለ ከተማ ጽ/ቤት',
  'Local Protection Desk': 'የአካባቢ ጥበቃ ጽ/ቤት',
  'Women & Child Police': 'የሴቶች እና ህፃናት ፖሊስ',
  'Oromia One-Stop': 'የኦሮሚያ አንድ ማዕከል',
  'Amhara One-Stop': 'የአማራ አንድ ማዕከል',
  'Sidama One-Stop': 'የሲዳማ አንድ ማዕከል',
  'Tigray One-Stop': 'የትግራይ አንድ ማዕከል',
  'Eastern Ethiopia': 'ምስራቅ ኢትዮጵያ'
};

export interface ChatVoiceMeta {
  code: AppLang;
  shortLabel: string;
  label: string;
  englishName: string;
  bcp47: string;
  script: 'ethiopic' | 'latin';
  placeholder: string;
  micIdleLabel: string;
  micListeningLabel: string;
  listenLabel: string;
  stopLabel: string;
  playingLabel: string;
  privacyAudioNote: string;
  micUnsupportedMsg: string;
  micBlockedMsg: string;
  micLangFallbackMsg: string;
  ttsNoVoiceMsg: string;
  ttsUnsupportedMsg: string;
  trySampleVoiceLabel: string;
  sampleVoicePhrase: string;
  quickPrompts: string[];
}

export const CHAT_VOICE_LANGUAGES: ChatVoiceMeta[] = [
  {
    code: 'am',
    shortLabel: 'አማ',
    label: 'አማርኛ',
    englishName: 'Amharic',
    bcp47: 'am-ET',
    script: 'ethiopic',
    placeholder: 'የሚሰማሽን እዚህ ጻፊ ወይም በድምጽ ተናገሪ...',
    micIdleLabel: 'ድምጽ',
    micListeningLabel: 'እየሰማሁ ነው...',
    listenLabel: 'አዳምጥ',
    stopLabel: 'አቁም',
    playingLabel: 'እያነበበ ነው...',
    privacyAudioNote: 'ማይክሮፎን የሚጀምረው ስትጫኚ ብቻ ነው። የብራውዘር ድምጽ መለየት ውጫዊ የድምጽ አገልግሎት ሊጠቀም ይችላል፤ በማንኛውም ጊዜ በጽሑፍ በጸጥታ መቀጠል ትችያለሽ። ምንም ጽሑፍ ወይም ድምጽ አይቀመጥም።',
    micUnsupportedMsg: 'ይህ ብራውዘር የድምጽ ግብዓትን አይደግፍም። በጽሑፍ መቀጠል ወይም የሙከራ ሐረግ መጠቀም ትችያለሽ።',
    micBlockedMsg: 'የማይክሮፎን ፈቃድ ታግዷል። ፈቃድ ስጪ ወይም በጽሑፍ በጸጥታ ቀጥዪ።',
    micLangFallbackMsg: 'የአማርኛ ድምጽ መለየት በዚህ ብራውዘር ላይ ላይሰራ ይችላል። በጽሑፍ ወይም በሙከራ ሐረግ መቀጠል ትችያለሽ።',
    ttsNoVoiceMsg: 'የአማርኛ ድምጽ በዚህ መሳሪያ ላይ አልተጫነም። መልሱን በጽሑፍ በጸጥታ ማንበብ ትችያለሽ።',
    ttsUnsupportedMsg: 'ይህ ብራውዘር ድምጽ ማንበብን አይደግፍም። መልሱን በጽሑፍ አንብቢ።',
    trySampleVoiceLabel: 'የሙከራ ድምጽ ሐረግ',
    sampleVoicePhrase: 'ቤት ውስጥ ደህንነት አይሰማኝም፤ ሚስጥራዊ እርዳታ እፈልጋለሁ።',
    quickPrompts: [
      'ቤት ውስጥ ደህንነት አይሰማኝም',
      'ለመረጋጋት እርዳኝ',
      'የክፍለ ከተማ እርዳታ እፈልጋለሁ'
    ]
  },
  {
    code: 'om',
    shortLabel: 'OR',
    label: 'Afaan Oromo',
    englishName: 'Afaan Oromo',
    bcp47: 'om-ET',
    script: 'latin',
    placeholder: 'Waan sitti dhaga’amu asitti barreessi yookiin dubbadhu...',
    micIdleLabel: 'Sagalee',
    micListeningLabel: 'Dhaggeeffachaa jira...',
    listenLabel: 'Dhageeffadhu',
    stopLabel: 'Dhaabi',
    playingLabel: 'Dubbisaa jira...',
    privacyAudioNote: 'Maayikiroofooniin yeroo cuqaastu qofa jalqaba. Tajaajilli sagalee biraawuzaraa tajaajila alaa fayyadamuu danda’a; yeroo barbaaddetti barreeffamaan itti fufuu dandeessa. Wanti tokkoyyuu hin kuufamu.',
    micUnsupportedMsg: 'Biraawuzariin kun sagalee gara barreeffamaatti jijjiiruu hin deeggaru. Barreeffamaan itti fufi yookiin fakkeenya yaali.',
    micBlockedMsg: 'Hayyamni maayikiroofoonii cufameera. Hayyama bani yookiin barreeffamaan callisaan itti fufi.',
    micLangFallbackMsg: 'Sagaleen Afaan Oromoo biraawuzara kana keessatti hin deeggaramne ta’a. Barreeffamaan yookiin fakkeenya yaali.',
    ttsNoVoiceMsg: 'Sagaleen Afaan Oromoo meeshaa kana irratti hin fe’amne. Deebii barreeffamaa callisaan dubbisuu dandeessa.',
    ttsUnsupportedMsg: 'Biraawuzariin kun sagalee dubbisuu hin deeggaru. Deebii barreeffamaa dubbisi.',
    trySampleVoiceLabel: 'Fakkeenya sagalee yaali',
    sampleVoicePhrase: 'Mana keessatti nageenyi natti hin dhaga’amu, gargaarsa dhoksaa barbaada.',
    quickPrompts: [
      'Mana keessatti nageenyi natti hin dhaga’amu',
      'Akkan tasgabbaa’u na gargaari',
      'Gargaarsa naannoo barbaada'
    ]
  },
  {
    code: 'ti',
    shortLabel: 'ትግ',
    label: 'ትግርኛ',
    englishName: 'Tigrinya',
    bcp47: 'ti-ET',
    script: 'ethiopic',
    placeholder: 'ዝስምዓኪ ኣብዚ ጸሓፊ ወይ ብድምጺ ተዛረቢ...',
    micIdleLabel: 'ድምጺ',
    micListeningLabel: 'ይሰምዕ ኣለኹ...',
    listenLabel: 'ስምዒ',
    stopLabel: 'ኣቋርጽ',
    playingLabel: 'የንብብ ኣሎ...',
    privacyAudioNote: 'ማይክሮፎን ዝጅምር ምስ ጠወቕኪ ጥራይ እዩ። ናይ ብራውዘር ድምጺ ምልላይ ግዳማዊ ኣገልግሎት ክጥቀም ይኽእል፤ ብዝኾነ ግዜ ብጽሑፍ ክትቅጽሊ ትኽእሊ። ዝኾነ ጽሑፍ ወይ ድምጺ ኣይዕቀብን።',
    micUnsupportedMsg: 'እዚ ብራውዘር ናይ ድምጺ ግብኣት ኣይድግፍን። ብጽሑፍ ክትቅጽሊ ወይ ናይ ፈተነ ሓረግ ክትጥቀሚ ትኽእሊ።',
    micBlockedMsg: 'ፍቓድ ማይክሮፎን ተዓጽዩ ኣሎ። ፍቓድ ሃቢ ወይ ብጽሑፍ ብህድኣት ቀጽሊ።',
    micLangFallbackMsg: 'ናይ ትግርኛ ድምጺ ምልላይ ኣብዚ ብራውዘር ዘይክሰርሕ ይኽእል። ብጽሑፍ ወይ ናይ ፈተነ ሓረግ ቀጽሊ።',
    ttsNoVoiceMsg: 'ናይ ትግርኛ ድምጺ ኣብዚ መሳርሒ ኣይተጻዕነን። ነቲ መልሲ ብጽሑፍ ብህድኣት ኣንብቢ።',
    ttsUnsupportedMsg: 'እዚ ብራውዘር ድምጺ ምንባብ ኣይድግፍን። ነቲ መልሲ ብጽሑፍ ኣንብቢ።',
    trySampleVoiceLabel: 'ናይ ፈተነ ድምጺ ሓረግ',
    sampleVoicePhrase: 'ኣብ ገዛ ድሕነት ኣይስምዓንን፤ ምስጢራዊ ሓገዝ ይደሊ።',
    quickPrompts: [
      'ኣብ ገዛ ድሕነት ኣይስምዓንን',
      'ንምርግጋእ ሓግዘኒ',
      'ናይ ከባቢ ሓገዝ ይደሊ'
    ]
  },
  {
    code: 'en',
    shortLabel: 'EN',
    label: 'English',
    englishName: 'English',
    bcp47: 'en-US',
    script: 'latin',
    placeholder: 'Type or speak safely here...',
    micIdleLabel: 'Voice',
    micListeningLabel: 'Listening...',
    listenLabel: 'Listen',
    stopLabel: 'Stop',
    playingLabel: 'Playing...',
    privacyAudioNote: 'Microphone starts only when you tap it. Browser speech recognition may use external browser speech services—typing remains available privately anytime, and no transcripts are saved.',
    micUnsupportedMsg: 'Voice recognition is not supported in this browser. You can type safely or test with a sample phrase.',
    micBlockedMsg: 'Microphone permission was blocked. Allow microphone access or continue quietly by typing.',
    micLangFallbackMsg: 'Voice input could not capture speech right now. You can type safely or use the sample phrase.',
    ttsNoVoiceMsg: 'No matching local voice is installed on this device. The written response remains privately readable on screen.',
    ttsUnsupportedMsg: 'Audio playback is not supported in this browser. The written response remains readable on screen.',
    trySampleVoiceLabel: 'Try sample voice phrase',
    sampleVoicePhrase: 'I do not feel safe at home and need confidential support.',
    quickPrompts: [
      'I do not feel safe at home',
      'Help me breathe and calm down',
      'I need local support contacts'
    ]
  }
];

export function getChatVoiceMeta(code: AppLang): ChatVoiceMeta {
  return (
    CHAT_VOICE_LANGUAGES.find((item) => item.code === code) ||
    CHAT_VOICE_LANGUAGES[0]
  );
}

export interface PureRiddle {
  id: number;
  category: string;
  clue: string;
  answer: string;
  scrambled: string[];
}

export interface PureGameCopy {
  brandTitle: string;
  subtitle: string;
  scoreLabel: string;
  dailyClueLabel: string;
  hintPrefix: string;
  hintSuffix: string;
  inputPlaceholder: string;
  checkWordBtn: string;
  correctFeedback: string;
  tryAgainFeedback: string;
  sessionResetToast: string;
  nextPuzzleAria: string;
  hintTitle: string;
  clearLetterTitle: string;
  resetWordTitle: string;
  switchLanguageLabel: string;
  officialSiteLinkLabel: string;
  riddles: PureRiddle[];
}

export const PURE_GAME_COPY: Record<AppLang, PureGameCopy> = {
  am: {
    brandTitle: 'እንቆቅልሽ',
    subtitle: 'የቃላት ማረፊያ ጨዋታ',
    scoreLabel: 'ነጥብ',
    dailyClueLabel: 'የዕለቱ እንቆቅልሽ',
    hintPrefix: 'ፍንጭ፦ መልሱ በ «',
    hintSuffix: '» ይጀምራል',
    inputPlaceholder: 'ቃሉን እዚህ ይጻፉ...',
    checkWordBtn: 'አረጋግጥ',
    correctFeedback: 'ጎበዝ! ትክክለኛ መልስ (+10 ነጥብ)',
    tryAgainFeedback: 'እንደገና ይሞክሩ!',
    sessionResetToast: 'ጨዋታው ታድሷል',
    nextPuzzleAria: 'ቀጣይ እንቆቅልሽ',
    hintTitle: 'ፍንጭ',
    clearLetterTitle: 'ፊደል አጥፋ',
    resetWordTitle: 'ቃሉን አጽዳ',
    switchLanguageLabel: 'ቋንቋ',
    officialSiteLinkLabel: 'ኦፊሴላዊ ድረ-ገጽ ክፈት',
    riddles: [
      {
        id: 1,
        category: 'እንስሳት',
        clue: 'ረጅም አንገት ያለው በረሃማ ቦታ የሚኖር እንስሳ',
        answer: 'ቀጭኔ',
        scrambled: ['ኔ', 'ቀ', 'ጭ', 'አ', 'ን', 'በ', 'ሳ']
      },
      {
        id: 2,
        category: 'ተፈጥሮ',
        clue: 'በቀን ብርሃን የምትሰጥ ትልቅ ኮከብ',
        answer: 'ፀሐይ',
        scrambled: ['ሐ', 'ጨ', 'ፀ', 'ይ', 'ረ', 'ቃ', 'ኮ']
      },
      {
        id: 3,
        category: 'ፍራፍሬ',
        clue: 'ቢጫ ቀለም ያለው ጣፋጭ ፍሬ',
        answer: 'ሙዝ',
        scrambled: ['ዝ', 'ብ', 'ሙ', 'ር', 'ቱ', 'ካ', 'ን']
      }
    ]
  },
  om: {
    brandTitle: 'Enqoklsh',
    subtitle: 'Hiibboo Jechootaa Guyyaa',
    scoreLabel: 'QABXII',
    dailyClueLabel: 'Hiibboo Guyyaa',
    hintPrefix: 'Qajeelfama: deebiin "',
    hintSuffix: '..." jalqaba',
    inputPlaceholder: 'Jecha asitti barreessaa...',
    checkWordBtn: 'Mirkaneeffadhu',
    correctFeedback: 'Baay’ee gaarii! Deebii sirrii (+10)',
    tryAgainFeedback: 'Irra deebi’ii yaali!',
    sessionResetToast: 'Taphichi haara’eera',
    nextPuzzleAria: 'Hiibboo Itti Aanu',
    hintTitle: 'Qajeelfama',
    clearLetterTitle: 'Qubee Haqi',
    resetWordTitle: 'Jecha Haqi',
    switchLanguageLabel: 'Afaan',
    officialSiteLinkLabel: 'Weebsaayitii sirrii bani',
    riddles: [
      {
        id: 1,
        category: 'Bineensota',
        clue: 'Bineensa morma dheeraa qabu',
        answer: 'SATTAAWWAA',
        scrambled: ['S', 'A', 'T', 'T', 'A', 'W', 'A']
      },
      {
        id: 2,
        category: 'Uumama',
        clue: 'Ifa guyyaa samii irraa nuuf kennitu',
        answer: 'ADUU',
        scrambled: ['U', 'A', 'D', 'U', 'B', 'I', 'F']
      },
      {
        id: 3,
        category: 'Fuduraa',
        clue: 'Fuduraa mi’aawaa halluu keelloo qabu',
        answer: 'MUUZII',
        scrambled: ['Z', 'M', 'U', 'U', 'I', 'I', 'B']
      }
    ]
  },
  ti: {
    brandTitle: 'እንቆቅልሽ',
    subtitle: 'ዕለታዊ ጸወታ ቃላት',
    scoreLabel: 'ነጥቢ',
    dailyClueLabel: 'እንቆቅልሽ ዕለት',
    hintPrefix: 'መርሓ፦ መልሲ ብ «',
    hintSuffix: '» ይጅምር',
    inputPlaceholder: 'ቃል ኣብዚ ጸሓፉ...',
    checkWordBtn: 'ኣረጋግጽ',
    correctFeedback: 'ንፉዕ! ቅኑዕ መልሲ (+10 ነጥቢ)',
    tryAgainFeedback: 'ደጊምኩም ፈትኑ!',
    sessionResetToast: 'ጸወታ ተሓዲሱ',
    nextPuzzleAria: 'ቀጻሊ እንቆቅልሽ',
    hintTitle: 'መርሓ',
    clearLetterTitle: 'ፊደል ኣጥፍእ',
    resetWordTitle: 'ቃል ኣጽሪ',
    switchLanguageLabel: 'ቋንቋ',
    officialSiteLinkLabel: 'ኦፊሴላዊ መርበብ ሓበሬታ ክፈት',
    riddles: [
      {
        id: 1,
        category: 'እንስሳታት',
        clue: 'ነዊሕ ክሳድ ዘለዋ እንስሳ',
        answer: 'ዘራፍ',
        scrambled: ['ፍ', 'ዘ', 'ራ', 'ኣ', 'ን', 'በ', 'ሳ']
      },
      {
        id: 2,
        category: 'ተፈጥሮ',
        clue: 'ብመዓልቲ ብርሃን እትህብ ዓባይ ኮኾብ',
        answer: 'ጸሓይ',
        scrambled: ['ሓ', 'ወ', 'ጸ', 'ይ', 'ር', 'ሒ', 'ኮ']
      },
      {
        id: 3,
        category: 'ፍረታት',
        clue: 'ብጫ ሕብሪ ዘለዎ ጥዑም ፍረ',
        answer: 'ባናና',
        scrambled: ['ና', 'ባ', 'ና', 'ፍ', 'ረ', 'ሙ', 'ዝ']
      }
    ]
  },
  en: {
    brandTitle: 'Enqoklsh',
    subtitle: 'Mindful Word Puzzle',
    scoreLabel: 'BALANCE SCORE',
    dailyClueLabel: 'Daily Reflection Clue',
    hintPrefix: 'Hint: starts with "',
    hintSuffix: '..."',
    inputPlaceholder: 'Type your word here...',
    checkWordBtn: 'Check Word',
    correctFeedback: 'Well done! Correct answer (+10 points)',
    tryAgainFeedback: 'Try again!',
    sessionResetToast: 'Session Reset',
    nextPuzzleAria: 'Next Puzzle',
    hintTitle: 'Gentle Hint',
    clearLetterTitle: 'Clear Letter',
    resetWordTitle: 'Reset Word',
    switchLanguageLabel: 'Language',
    officialSiteLinkLabel: 'Open official website',
    riddles: [
      {
        id: 1,
        category: 'Animals',
        clue: 'Tall animal with a long neck found in East Africa',
        answer: 'GIRAFFE',
        scrambled: ['F', 'G', 'R', 'I', 'A', 'E', 'F']
      },
      {
        id: 2,
        category: 'Nature',
        clue: 'Bright star that gives warm daylight every morning',
        answer: 'SUN',
        scrambled: ['N', 'S', 'U', 'R', 'A', 'Y', 'S']
      },
      {
        id: 3,
        category: 'Fruits',
        clue: 'Sweet yellow fruit enjoyed across Ethiopia',
        answer: 'BANANA',
        scrambled: ['N', 'B', 'A', 'N', 'A', 'A', 'M']
      }
    ]
  }
};

export interface EmotionLabel {
  am: string;
  om: string;
  ti: string;
  en: string;
}

export const STRICT_TRIGGER_WORDS: Record<AppLang, Record<string, EmotionLabel>> = {
  am: {
    'ፍርሃት': { am: 'ፍርሃት', om: 'Soda', ti: 'ፍርሒ', en: 'Fear' },
    'ጭንቀት': { am: 'ጭንቀት', om: 'Yaaddoo', ti: 'ጭንቀት', en: 'Anxiety' },
    'እርዳታ': { am: 'እርዳታ', om: 'Gargaarsa', ti: 'ሓገዝ', en: 'Help' },
    'ህመም': { am: 'ህመም', om: 'Dhukkubbii', ti: 'ቃንዛ', en: 'Pain' },
    'ጥቃት': { am: 'ጥቃት', om: 'Miidhaa', ti: 'መጥቃዕቲ', en: 'Abuse' },
    'ብቸኝነት': { am: 'ብቸኝነት', om: 'Kophaa', ti: 'ጽምዋ', en: 'Loneliness' }
  },
  om: {
    soda: { am: 'ፍርሃት', om: 'Soda', ti: 'ፍርሒ', en: 'Fear' },
    yaaddoo: { am: 'ጭንቀት', om: 'Yaaddoo', ti: 'ጭንቀት', en: 'Anxiety' },
    gargaarsa: { am: 'እርዳታ', om: 'Gargaarsa', ti: 'ሓገዝ', en: 'Help' },
    dhukkubbii: { am: 'ህመም', om: 'Dhukkubbii', ti: 'ቃንዛ', en: 'Pain' },
    miidhaa: { am: 'ጥቃት', om: 'Miidhaa', ti: 'መጥቃዕቲ', en: 'Abuse' },
    nagaa: { am: 'ሰላም', om: 'Nagaa', ti: 'ሰላም', en: 'Safe Space' }
  },
  ti: {
    'ፍርሒ': { am: 'ፍርሃት', om: 'Soda', ti: 'ፍርሒ', en: 'Fear' },
    'ጭንቀት': { am: 'ጭንቀት', om: 'Yaaddoo', ti: 'ጭንቀት', en: 'Anxiety' },
    'ሓገዝ': { am: 'እርዳታ', om: 'Gargaarsa', ti: 'ሓገዝ', en: 'Help' },
    'ቃንዛ': { am: 'ህመም', om: 'Dhukkubbii', ti: 'ቃንዛ', en: 'Pain' },
    'መጥቃዕቲ': { am: 'ጥቃት', om: 'Miidhaa', ti: 'መጥቃዕቲ', en: 'Abuse' },
    'ሰላም': { am: 'ሰላም', om: 'Nagaa', ti: 'ሰላም', en: 'Safe Space' }
  },
  en: {
    calm: { am: 'መረጋጋት', om: 'Tasgabbii', ti: 'ህድኣት', en: 'Calm' },
    peace: { am: 'ሰላም', om: 'Nagaa', ti: 'ሰላም', en: 'Peace' },
    anxiety: { am: 'ጭንቀት', om: 'Yaaddoo', ti: 'ጭንቀት', en: 'Anxiety' },
    help: { am: 'እርዳታ', om: 'Gargaarsa', ti: 'ሓገዝ', en: 'Help' },
    pain: { am: 'ህመም', om: 'Dhukkubbii', ti: 'ቃንዛ', en: 'Pain' },
    abuse: { am: 'ጥቃት', om: 'Miidhaa', ti: 'መጥቃዕቲ', en: 'Abuse' },
    lonely: { am: 'ብቸኝነት', om: 'Kophaa', ti: 'ጽምዋ', en: 'Loneliness' }
  }
};

export function buildChatGreetingForVoiceLang(
  lang: AppLang,
  emotion: EmotionLabel | null
): { id: string; sender: 'bot'; text: string; lang: AppLang } {
  if (lang === 'en') {
    return {
      id: `init-en-${Date.now()}`,
      sender: 'bot',
      lang,
      text: emotion
        ? `You are safe here. I hear that you are feeling "${emotion.en}". Nothing you type or say is ever saved. Would you like to talk through what you are feeling, or open local support services?`
        : 'You are safe here. Nothing you type or say is ever saved. Would you like to talk through what you are feeling, or open local support services?'
    };
  }
  if (lang === 'om') {
    return {
      id: `init-om-${Date.now()}`,
      sender: 'bot',
      lang,
      text: emotion
        ? `Asitti nagaa qabda. "${emotion.om}" akka sitti dhaga’ame hubadheera. Wanti barreessitu yookiin dubbattu tokkoyyuu hin kuufamu. Miira kee qooddachuu barbaadda moo tajaajila deeggarsa naannoo kee ilaaluu barbaadda?`
        : 'Asitti nagaa qabda. Wanti barreessitu yookiin dubbattu tokkoyyuu hin kuufamu. Miira kee qooddachuu barbaadda moo tajaajila deeggarsa naannoo kee ilaaluu barbaadda?'
    };
  }
  if (lang === 'ti') {
    return {
      id: `init-ti-${Date.now()}`,
      sender: 'bot',
      lang,
      text: emotion
        ? `ኣብዚ ውሑስ ኢኺ። «${emotion.ti}» ከም ዝስምዓኪ ተረዲኡኒ። ዝጸሓፍክዮ ወይ ዝተዛረብክዮ ዝኾነ ነገር ኣይዕቀብን። ስምዒትኪ ከተካፍሊ ትደልዪ ዲኺ ወይስ ናይ ከባቢ ደገፍ ክትርእዪ?`
        : 'ኣብዚ ውሑስ ኢኺ። ዝጸሓፍክዮ ወይ ዝተዛረብክዮ ዝኾነ ነገር ኣይዕቀብን። ስምዒትኪ ከተካፍሊ ትደልዪ ዲኺ ወይስ ናይ ከባቢ ደገፍ ክትርእዪ?'
    };
  }
  return {
    id: `init-am-${Date.now()}`,
    sender: 'bot',
    lang: 'am',
    text: emotion
      ? `እዚህ ደህና ነሽ። «${emotion.am}» እንደተሰማሽ ተረድቻለሁ። ማንም ሊያየው አይችልም፤ የምትጽፊውም ሆነ የምትናገሪው ነገር አይቀመጥም። ስሜትሽን ማጋራት ትፈልጊያለሽ ወይስ ቀጥታ የድጋፍ አገልግሎት ማግኘት ትፈልጊያለሽ?`
      : 'እዚህ ደህና ነሽ። ማንም ሊያየው አይችልም፤ የምትጽፊውም ሆነ የምትናገሪው ነገር አይቀመጥም። ስሜትሽን ማጋራት ትፈልጊያለሽ ወይስ ቀጥታ የድጋፍ አገልግሎት ማግኘት ትፈልጊያለሽ?'
  };
}

export function buildVoiceOfflineFallback(lang: AppLang, userText: string): string {
  const lower = userText.toLowerCase();
  const isDanger =
    lower.includes('ቤት') ||
    lower.includes('አደጋ') ||
    lower.includes('ገዛ') ||
    lower.includes('mana') ||
    lower.includes('safe') ||
    lower.includes('danger') ||
    lower.includes('home');
  const isCalm =
    lower.includes('ትንፋሽ') ||
    lower.includes('መረጋጋት') ||
    lower.includes('ምርግጋእ') ||
    lower.includes('tasgabb') ||
    lower.includes('breathe') ||
    lower.includes('calm');

  if (lang === 'om') {
    if (isDanger) {
      return 'Nageenyi qaama keetii hunda caala. Mana keessatti balaa keessa yoo jiraatte, yeroo nagaa ta’etti dafii gara 7711, 911 yookiin 6388 bilbili; yookiin galmee deeggarsaa banii tajaajila naannoo kee ilaali.';
    }
    if (isCalm) {
      return 'Waliin haa yaallu: suuta sekoondii 4f hafuura ol fudhadhu, sekoondii 4f qabadhu, sekoondii 6f suuta gad baasi. Asuma si waliin jira; wanti si ariifachiisu hin jiru.';
    }
    return 'Waan sitti dhaga’amu qooddachuu keetiif galatoomi. Wanti si mudachaa jiru balleessaa kee miti; kophaa kees miti. Suuta hafuura fudhadhu—yeroo qophii taatu dubbachuu itti fufuu yookiin deeggarsa naannoo ilaaluu dandeessa.';
  }

  if (lang === 'ti') {
    if (isDanger) {
      return 'ድሕነትኪ ካብ ኩሉ ንላዕሊ እዩ። ኣብ ገዛ ኣብ ሓደጋ እንተሃሊኺ፡ ውሑስ ምስ ዝኸውን ናብ 7711፡ 911 ወይ 6388 ደውሊ፤ ወይ ናይ ድጋፍ ዝርዝር ከፊትኪ ናይ ከባቢኺ ሓገዝ ርኸቢ።';
    }
    if (isCalm) {
      return 'ብሓባር ንፈትኖ፦ ን4 ሰከንድ ብህድኣት ኣየር ናብ ውሽጢ ስሓቢ... ን4 ሰከንድ ሓዝዮ... ን6 ሰከንድ ብህድኣት ኣውጽእዮ። ኣብዚ ምሳኺ ኣለኹ፤ ዘህውኽ የለን።';
    }
    return 'ስምዒትኪ ስለ ዘካፈልኪ የቐንየለይ። ዝወርደኪ ዘሎ ናትኪ ጌጋ ኣይኮነን፤ በይንኺ እውን ኣይኮንክን። ብህድኣት ኣስተንፍሲ—ድሉው ምስ ኮንኪ ክንዘራረብ ወይ ናይ ከባቢ ደገፍ ክንርኢ ንኽእል።';
  }

  if (lang === 'en') {
    if (isDanger) {
      return 'Your physical safety comes first. If you are in danger at home, please call 7711, 911, or 6388 as soon as it is safe, or open the Support Directory to find protection services in your region.';
    }
    if (isCalm) {
      return 'Let us do this together: inhale slowly through your nose for 4 seconds, hold gently for 4 seconds, and breathe out slowly for 6 seconds. I am right here with you, and there is no rush.';
    }
    return 'Thank you for sharing what you are going through. What is happening is not your fault, and you are not alone. Take a slow, deep breath—whenever you are ready, we can keep talking or open confidential support services in your area.';
  }

  if (isDanger) {
    return 'ደህንነትሽ ከሁሉም በላይ ቅድሚያ የሚሰጠው ጉዳይ ነው። ቤት ውስጥ አደጋ ላይ ከሆንሽ እባክሽ ደህንነቱ የተጠበቀ ሲሆን በአስቸኳይ ወደ 7711፣ 911 ወይም 6388 ደውዪ፤ ወይም የድጋፍ ማውጫውን በመክፈት የአካባቢሽን ድጋፍ አግኚ።';
  }
  if (isCalm) {
    return 'አብረን እንሞክር፦ ለ 4 ሰከንድ በአፍንጫሽ በቀስታ አየር ሳቢ... ለ 4 ሰከንድ ያዢው... ለ 6 ሰከንድ በቀስታ አውጪው። እዚህ ጋር ነኝ፤ ምንም የሚያስቸኩል ነገር የለም።';
  }
  return 'ስሜትሽን ስላጋራሽኝ አመሰግናለሁ። እየደረሰብሽ ያለው ነገር ያንቺ ጥፋት አይደለም፤ ብቻሽንም አይደለሽም። አሁን ትንሽ ረጋ ብለሽ በጥልቀት ተንፍሺ። ዝግጁ ስትሆኚ መነጋገር መቀጠል ወይም በአቅራቢያሽ ያለ የድጋፍ አገልግሎት ማየት እንችላለን።';
}
