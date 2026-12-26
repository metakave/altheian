export type LangMode = "en" | "bn" | "bilingual";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBnDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

export function formatNumber(value: number, lang: LangMode): string {
  return lang === "bn" ? toBnDigits(value) : String(value);
}

export function hasBengali(text?: string): boolean {
  if (!text) return false;
  return /[\u0980-\u09FF]/.test(text);
}

export const OUTLET_BN_MAP: Record<string, string> = {
  "the daily star": "ডেইলি স্টার",
  "daily star": "ডেইলি স্টার",
  "prothom alo": "প্রথম আলো",
  "dhaka tribune": "ঢাকা ট্রিবিউন",
  "bangla tribune": "বাংলা ট্রিবিউন",
  "daily ittefaq": "দৈনিক ইত্তেফাক",
  "ittefaq": "দৈনিক ইত্তেফাক",
  "bdnews24": "বিডিনিউজ২৪",
  "bdnews24.com": "বিডিনিউজ২৪",
  "kaler kantho": "কালের কণ্ঠ",
  "samakal": "সমকাল",
  "jugantor": "যুগান্তর",
  "janakantha": "জনকণ্ঠ",
  "naya diganta": "নয়া দিগন্ত",
  "bonik barta": "বণিক বার্তা",
  "the business standard": "বিজনেস স্ট্যান্ডার্ড",
  "business standard": "বিজনেস স্ট্যান্ডার্ড",
  "tbs": "বিজনেস স্ট্যান্ডার্ড",
  "financial express": "ফিন্যান্সিয়াল এক্সপ্রেস",
  "the financial express": "ফিন্যান্সিয়াল এক্সপ্রেস",
  "manabzamin": "মানবজমিন",
  "desh rupantor": "দেশ রূপান্তর",
  "inqilab": "দৈনিক ইনকিলাব",
  "daily inqilab": "দৈনিক ইনকিলাব",
  "new age": "নিউ এজ",
  "risingbd": "রাইজিংবিডি",
  "jagonews24": "জাগোনিউজ২৪",
  "somoy tv": "সময় টিভি",
  "somoy television": "সময় টিভি",
  "somoynews.tv": "সময় টিভি",
  "channel 24": "চ্যানেল ২৪",
  "channel 24 news": "চ্যানেল ২৪",
  "channel24bd.tv": "চ্যানেল ২৪",
  "star news": "স্টার নিউজ",
  "starnews.com.bd": "স্টার নিউজ",
  "news 24": "নিউজ ২৪",
  "news24": "নিউজ ২৪",
  "news24bd.tv": "নিউজ ২৪",
  "ekattor tv": "একাত্তর টিভি",
  "ekattor.tv": "একাত্তর টিভি",
  "independent tv": "ইন্ডিপেন্ডেন্ট টিভি",
  "independent television": "ইন্ডিপেন্ডেন্ট টিভি",
  "itvbd.com": "ইন্ডিপেন্ডেন্ট টিভি",
  "dbc": "ডিবিসি নিউজ",
  "dbc news": "ডিবিসি নিউজ",
  "dbcnews.tv": "ডিবিসি নিউজ",
  "amar desh": "আমার দেশ",
  "daily amar desh": "আমার দেশ",
  "dailyamardesh.com": "আমার দেশ",
  "channel i": "চ্যানেল আই",
  "bbc bangla": "বিবিসি বাংলা",
  "bss": "বাসস",
  "unb": "ইউএনবি",
  "multiple outlets": "একাধিক গণমাধ্যম",
};

export function localizeOutletName(name: string, lang: LangMode): string {
  if (lang !== "bn" || !name) return name;
  const key = name.trim().toLowerCase();
  if (OUTLET_BN_MAP[key]) return OUTLET_BN_MAP[key];
  // Partial match fallback
  for (const [en, bn] of Object.entries(OUTLET_BN_MAP)) {
    if (key.includes(en)) return bn;
  }
  return name;
}
