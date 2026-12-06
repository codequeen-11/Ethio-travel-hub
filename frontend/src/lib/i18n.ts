import { useEffect, useState } from "react";

export type Language = "en" | "am" | "om";

const LANG_STORAGE_KEY = "ethiotravel_lang";
const LANG_CHANGE_EVENT = "ethiotravel_lang_change";

export const LANGUAGE_OPTIONS: Array<{
  code: Language;
  shortLabel: string;
  nativeLabel: string;
}> = [
  { code: "en", shortLabel: "EN", nativeLabel: "English" },
  { code: "am", shortLabel: "አማ", nativeLabel: "አማርኛ" },
  { code: "om", shortLabel: "ORO", nativeLabel: "Afaan Oromoo" },
];

export const translations = {
  en: {
    nav: {
      home: "Home",
      tours: "Tours",
      destinations: "Destinations",
      hotels: "Stays & Rides",
      guides: "Guides",
      planner: "Planner",
      about: "About",
      contact: "Contact",
      more: "More",
      login: "Login",
      getStarted: "Get Started",
      myBookings: "My Bookings",
      agencyPortal: "Agency Portal",
      adminConsole: "Admin Console",
      signOut: "Sign out",
      displayCurrency: "Display Currency",
      language: "Language",
    },
    hero: {
      badge: "Discover Ethiopia",
      exploreTours: "Explore Tours",
      planMyTrip: "Plan My Trip",
    },
    tours: {
      badge: "Explore curated journeys across Ethiopia",
      heading: "Find your next Ethiopian experience",
      subtitle:
        "Discover cultural tours, mountain adventures, wildlife escapes, and unforgettable heritage routes with trusted local agencies.",
      viewTour: "View tour",
    },
    guides: {
      badge: "Certified Ethiopian Local Guides",
      heading: "Explore Ethiopia with Trusted Local Experts",
      subtitle:
        "Connect directly with Ministry-licensed mountain leaders, cultural historians, ornithologists, and multilingual guides across Ethiopia's iconic regions.",
      requestBtn: "Request Guide",
    },
    hotels: {
      badge: "Hotels, Eco-Lodges & 4x4 Transport",
      heading: "Curated Ethiopian Stays & Expedition Vehicles",
      subtitle:
        "Reserve cliffside eco-lodges, lakeside resorts, airport transfers, and driver-equipped 4x4 Land Cruisers vetted by our partner network.",
      staysTab: "Hotels & Eco-Lodges",
      transportTab: "4x4 & Transfers",
    },
    planner: {
      badge: "AI-Powered Ethiopian Trip Planner",
      heading: "Build Your Custom Ethiopia Itinerary in Seconds",
      subtitle:
        "Tell us your trip length, travel style, and budget. Our planner creates a realistic day-by-day route matched with bookable Ethiopian tour packages and certified local guides.",
      generateBtn: "Generate My Ethiopia Plan",
    },
    footer: {
      tagline:
        "Discover Ethiopia through trusted local travel agencies, unique destinations, and seamless booking experiences.",
      explore: "Explore",
      partners: "For partners",
      support: "Support",
    },
    pwa: {
      installPrompt: "Install EthioTravel Hub for quick offline-ready access",
      installBtn: "Install App",
      dismiss: "Dismiss",
    },
  },
  am: {
    nav: {
      home: "መነሻ",
      tours: "ጉዞዎች",
      destinations: "መዳረሻዎች",
      hotels: "ሆቴል እና ትራንስፖርት",
      guides: "አስጎብኚዎች",
      planner: "የጉዞ እቅድ",
      about: "ስለ እኛ",
      contact: "ያግኙን",
      more: "ተጨማሪ",
      login: "ግባ",
      getStarted: "ይጀምሩ",
      myBookings: "የእኔ ቦታ ማስያዣዎች",
      agencyPortal: "የኤጀንሲ ፖርታል",
      adminConsole: "አስተዳዳሪ",
      signOut: "ውጣ",
      displayCurrency: "ምንዛሬ",
      language: "ቋንቋ",
    },
    hero: {
      badge: "ኢትዮጵያን ይጎብኙ",
      exploreTours: "ጉዞዎችን ይመልከቱ",
      planMyTrip: "ጉዞዬን አቅድ",
    },
    tours: {
      badge: "በኢትዮጵያ ዙሪያ የተመረጡ ጉዞዎች",
      heading: "ቀጣዩን የኢትዮጵያ ጉዞዎን ያግኙ",
      subtitle:
        "ከታመኑ የሀገር ውስጥ የጉዞ ወኪሎች ጋር የባህል፣ የተራራ፣ የዱር እንስሳት እና የታሪክ ጉዞዎችን ያግኙ።",
      viewTour: "ዝርዝር ይመልከቱ",
    },
    guides: {
      badge: "የተመሰከረላቸው የኢትዮጵያ አስጎብኚዎች",
      heading: "ኢትዮጵያን ከታመኑ የሀገር ውስጥ ባለሙያዎች ጋር ያስሱ",
      subtitle:
        "በቱሪዝም ሚኒስቴር ፈቃድ ካላቸው የተራራ መሪዎች፣ የታሪክ ባለሙያዎች እና ብዙ ቋንቋ ተናጋሪ አስጎብኚዎች ጋር በቀጥታ ይገናኙ።",
      requestBtn: "አስጎብኚ ይጠይቁ",
    },
    hotels: {
      badge: "ሆቴሎች፣ ኢኮ-ሎጆች እና 4x4 ትራንስፖርት",
      heading: "የተመረጡ የኢትዮጵያ ማረፊያዎች እና የጉዞ ተሽከርካሪዎች",
      subtitle:
        "በአጋሮቻችን የተረጋገጡ ኢኮ-ሎጆችን፣ ሪዞርቶችን፣ የአውሮፕላን ማረፊያ ትራንስፈሮችን እና ከሹፌር ጋር የቀረቡ 4x4 ላንድ ክሩዘሮችን ያስይዙ።",
      staysTab: "ሆቴሎች እና ሎጆች",
      transportTab: "4x4 እና ትራንስፖርት",
    },
    planner: {
      badge: "በAI የታገዘ የኢትዮጵያ የጉዞ እቅድ አውጪ",
      heading: "የግል የኢትዮጵያ የጉዞ መርሃ ግብርዎን በሰከንዶች ይፍጠሩ",
      subtitle:
        "የጉዞ ቀናትዎን፣ የጉዞ ዘይቤዎን እና በጀትዎን ይምረጡ። እቅድ አውጪው ከታመኑ ጉዞዎች እና አስጎብኚዎች ጋር የተጣጣመ ዕለታዊ እቅድ ያዘጋጃል።",
      generateBtn: "የኢትዮጵያ እቅዴን አዘጋጅ",
    },
    footer: {
      tagline:
        "ኢትዮጵያን በታመኑ የሀገር ውስጥ የጉዞ ወኪሎች፣ ልዩ መዳረሻዎች እና ቀላል የቦታ ማስያዣ ስርዓት ያግኙ።",
      explore: "ያስሱ",
      partners: "ለአጋሮች",
      support: "ድጋፍ",
    },
    pwa: {
      installPrompt: "ፈጣን መዳረሻ ለማግኘት EthioTravel Hubን ይጫኑ",
      installBtn: "መተግበሪያውን ጫን",
      dismiss: "ዝጋ",
    },
  },
  om: {
    nav: {
      home: "Fuullee",
      tours: "Imala",
      destinations: "Bakkawwan",
      hotels: "Hoteela fi Geejjiba",
      guides: "Daaw'achiistota",
      planner: "Karoora Imalaa",
      about: "Waa'ee Keenya",
      contact: "Nu Quunnamaa",
      more: "Dabalata",
      login: "Seeni",
      getStarted: "Jalqabi",
      myBookings: "Qabannoo Koo",
      agencyPortal: "Ejansii",
      adminConsole: "Bulchaa",
      signOut: "Ba'i",
      displayCurrency: "Maallaqa",
      language: "Afaan",
    },
    hero: {
      badge: "Itoophiyaa Daawwadhaa",
      exploreTours: "Imalawwan Ilaali",
      planMyTrip: "Imala Koo Karoorsi",
    },
    tours: {
      badge: "Imalawwan filatamoo Itoophiyaa keessaa",
      heading: "Muuxannoo imalaa keessan itti aanu Itoophiyaatti argadhaa",
      subtitle:
        "Ejansiiwwan imalaa amanamoo biyya keessaa waliin imala aadaa, gaarreen, bineensota bosonaa fi seenaa argadhaa.",
      viewTour: "Bal'inaan Ilaali",
    },
    guides: {
      badge: "Daaw'achiistota Hayyama Qaban",
      heading: "Ogeeyyii Biyya Keessaa Amanamoo Waliin Itoophiyaa Daawwadhaa",
      subtitle:
        "Hoggantoota gaarreen, ogeeyyii seenaa fi daaw'achiistota afaanota hedduu dubbatan hayyama Ministeera Turizimii qaban waliin kallattiin wal quunnamaa.",
      requestBtn: "Daaw'achiisaa Gaafadhu",
    },
    hotels: {
      badge: "Hoteelota, Ikoo-Loojii fi Geejjiba 4x4",
      heading: "Bakka Bultii fi Konkolaattota Imalaa Itoophiyaa Filatamoo",
      subtitle:
        "Ikoo-loojiiwwan, riizoortota, geejjiba buufata xiyyaaraa fi konkolaattota 4x4 konkolaachisaa waliin qabatan qabadhaa.",
      staysTab: "Hoteelota fi Loojii",
      transportTab: "4x4 fi Geejjiba",
    },
    planner: {
      badge: "Karoora Imalaa Itoophiyaa AI'n Deeggarame",
      heading: "Karoora Imalaa Itoophiyaa Keessanii Sekondii Keessatti Uumaa",
      subtitle:
        "Turtii guyyaa, haala imalaa fi baajata keessan filadhaa. Karoorichi daandii guyyaa guyyaan imalawwan qabamanii fi daaw'achiistota waliin walqabatan qopheessa.",
      generateBtn: "Karoora Itoophiyaa Koo Qopheessi",
    },
    footer: {
      tagline:
        "Ejansiiwwan imalaa amanamoo, bakkawwan hawwatoo fi sirna qabannoo salphaadhaan Itoophiyaa daawwadhaa.",
      explore: "Sakatta'i",
      partners: "Michootaaf",
      support: "Deeggarsa",
    },
    pwa: {
      installPrompt: "Fayyadama saffisaa argachuuf EthioTravel Hub fe'adhaa",
      installBtn: "Appii Fe'i",
      dismiss: "Cufi",
    },
  },
} as const;

export type TranslationBundle = (typeof translations)[Language];

export function getStoredLanguage(): Language {
  if (typeof window === "undefined") return "en";
  const stored = localStorage.getItem(LANG_STORAGE_KEY);
  if (stored === "am" || stored === "om") return stored;
  return "en";
}

export function setStoredLanguage(lang: Language): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(LANG_STORAGE_KEY, lang);
  document.documentElement.lang = lang;
  window.dispatchEvent(new CustomEvent(LANG_CHANGE_EVENT, { detail: lang }));
}

export function useLanguage(): {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationBundle;
} {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const initial = getStoredLanguage();
    setLanguageState(initial);
    document.documentElement.lang = initial;

    const handleChange = (e: Event) => {
      const customEvent = e as CustomEvent<Language>;
      if (customEvent.detail) {
        setLanguageState(customEvent.detail);
      }
    };

    window.addEventListener(LANG_CHANGE_EVENT, handleChange);
    return () => {
      window.removeEventListener(LANG_CHANGE_EVENT, handleChange);
    };
  }, []);

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
    setStoredLanguage(newLang);
  };

  return {
    language,
    setLanguage,
    t: translations[language],
  };
}
