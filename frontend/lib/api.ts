export interface Outlet {
  id: number;
  name: string;
  slug: string;
  domain: string;
  default_language: string;
}

export interface Article {
  id: number;
  title: string;
  original_url: string;
  author?: string;
  published_at?: string;
  article_type?: string; // news, opinion, editorial, interview, agency
  summary?: string;
  outlet?: Outlet;
}

export interface TopicArticle {
  id: number;
  article_id: number;
  article?: Article;
  emphasis_en?: string;
  emphasis_bn?: string;
  framing_analysis_en?: string;
  framing_analysis_bn?: string;
  tone: string;
  tendency: string;
  tendency_reasoning_en?: string;
  tendency_reasoning_bn?: string;
  confidence_level: string;
  reported_claims?: string[];
  quoted_entities?: string[];
  relied_on_official_statements?: boolean;
  included_independent_voices?: string[];
  quotes_featured: string[];
  omissions: string[];
}

export interface EvidenceItem {
  en: string;
  bn: string;
}

export interface EvidenceBoxData {
  known: EvidenceItem[];
  claimed: EvidenceItem[];
  unclear: EvidenceItem[];
}

export interface CompetingClaim {
  outlet: string;
  claim: string;
}

export interface Discrepancy {
  title_en: string;
  title_bn: string;
  description_en: string;
  description_bn: string;
  is_unresolved?: boolean;
  unresolved_reasoning_en?: string;
  unresolved_reasoning_bn?: string;
  competing_claims: CompetingClaim[];
}

export interface CoverageGap {
  gap_en: string;
  gap_bn: string;
  category: string;
}

export interface MissingVoice {
  voice_category: string;
  description_en: string;
  description_bn: string;
  significance?: string;
}

export interface PublicInterestQuestion {
  question_en: string;
  question_bn: string;
  target_institution?: string;
  rationale_en?: string;
  rationale_bn?: string;
}

export interface TimelineEvent {
  time: string;
  outlet: string;
  headline: string;
  tone?: string;
}

export interface Topic {
  id: number;
  slug: string;
  category: string;
  status: string;
  leaning?: { label: "left" | "center" | "right"; score: number; sample_size: number; blind_spot?: "left" | "right" | null } | null;
  neutral_headline_en: string;
  neutral_headline_bn: string;
  neutral_summary_en: string;
  neutral_summary_bn: string;
  evidence_box: EvidenceBoxData;
  discrepancies: Discrepancy[];
  coverage_gaps: CoverageGap[];
  missing_voices?: MissingVoice[];
  public_interest_questions?: PublicInterestQuestion[];
  timeline: TimelineEvent[];
  is_featured: boolean;
  view_count: number;
  published_at?: string;
  created_at: string;
  updated_at: string;
  articles: TopicArticle[];
}

export interface TopicCard {
  id: number;
  slug: string;
  category: string;
  status: string;
  neutral_headline_en: string;
  neutral_headline_bn: string;
  neutral_summary_en: string;
  neutral_summary_bn: string;
  is_featured: boolean;
  view_count: number;
  published_at?: string;
  source_count: number;
  discrepancy_count: number;
  outlets: string[];
  leaning?: { label: "left" | "center" | "right"; score: number; sample_size: number; blind_spot?: "left" | "right" | null } | null;
}

const API_BASE = typeof window !== "undefined"
  ? (process.env.NEXT_PUBLIC_API_URL || "/api")
  : (process.env.INTERNAL_API_URL || "http://backend:8080/api");

export async function fetchTopics(category?: string): Promise<TopicCard[]> {
  try {
    const url = category && category !== "all" 
      ? `${API_BASE}/topics?category=${encodeURIComponent(category)}`
      : `${API_BASE}/topics`;
    const res = await fetch(url, { next: { revalidate: 30 } });
    if (!res.ok) throw new Error("Failed to fetch topics");
    return await res.json();
  } catch (error) {
    console.warn("Backend unavailable, using static fallback for build:", error);
    return getFallbackTopics();
  }
}

export async function fetchTopicBySlug(slug: string): Promise<Topic | null> {
  try {
    const res = await fetch(`${API_BASE}/topics/${slug}`, { next: { revalidate: 30 } });
    if (!res.ok) throw new Error("Topic not found");
    return await res.json();
  } catch (error) {
    console.warn("Backend unavailable, using static fallback for build:", error);
    const fallbacks = getFallbackTopicsDetails();
    return fallbacks.find((t) => t.slug === slug) || fallbacks[0] || null;
  }
}

export async function fetchAdminStats() {
  try {
    const res = await fetch(`${API_BASE}/admin/stats`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch stats");
    return await res.json();
  } catch (e) {
    return { total_topics: 2, published_topics: 2, pending_review: 0, total_articles: 6, active_outlets: 6 };
  }
}

export async function fetchAdminTopics() {
  try {
    const res = await fetch(`${API_BASE}/admin/topics`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch admin topics");
    return await res.json();
  } catch (e) {
    return getFallbackTopicsDetails();
  }
}

export async function togglePublishTopic(id: number, action: "publish" | "unpublish") {
  const res = await fetch(`${API_BASE}/admin/topics/${id}/publish?action=${action}`, {
    method: "POST",
  });
  return res.json();
}

export async function triggerIngest() {
  const res = await fetch(`${API_BASE}/ingest/trigger`, {
    method: "POST",
  });
  return res.json();
}

export async function triggerDirectFeedIngest() {
  const res = await fetch(`${API_BASE}/ingest/direct-feeds`, {
    method: "POST",
  });
  return res.json();
}

export async function fetchDirectFeeds() {
  try {
    const res = await fetch(`${API_BASE}/feeds/scan?limit_per_source=4`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to scan feeds");
    const json = await res.json();
    if (json && json.data && Object.keys(json.data).length > 0) {
      return json;
    }
    return { status: "fallback", data: getFallbackFeeds() };
  } catch (e) {
    return { status: "fallback", data: getFallbackFeeds() };
  }
}

export function getFallbackFeeds(): Record<string, any[]> {
  return {
    "The Daily Star": [
      {
        source: "The Daily Star",
        slug: "the-daily-star",
        domain: "thedailystar.net",
        title: "'Not a movement to oust govt': Porwar says ahead of long march",
        title_bn: "‘সরকার পতনের আন্দোলন নয়’: লংমার্চের আগে পরওয়ার",
        url: "https://www.thedailystar.net/news/politics/news/not-movement-oust-govt-porwar-says-ahead-long-march-4264816",
        pub_date: new Date().toISOString(),
        snippet: "Says tomorrow’s programme will be peaceful and disciplined. Returning after months of treatment abroad, the lawmaker called for national dialogue and democratic reconciliation.",
        brief: "Says tomorrow’s programme will be peaceful and disciplined. Returning after months of treatment abroad, the lawmaker called for national dialogue and democratic reconciliation.",
        brief_bn: "আগামীকালের কর্মসূচি শান্তিপূর্ণ ও সুশৃঙ্খল হবে বলে জানিয়েছেন তিনি। বিদেশে চিকিৎসা শেষে ফিরে এসে জাতীয় সংলাপ ও গণতান্ত্রিক সমঝোতার আহ্বান জানানো হয়েছে।"
      },
      {
        source: "The Daily Star",
        slug: "the-daily-star",
        domain: "thedailystar.net",
        title: "‘I have returned to the people’: Mirza Abbas's emotional return to parliament",
        title_bn: "‘জনগণের কাছে ফিরে এসেছি’: সংসদে মির্জা আব্বাসের আবেগঘন প্রত্যাবর্তন",
        url: "https://www.thedailystar.net/news/politics/news/i-have-returned-the-people-mirza-abbass-emotional-return-parliament-4264071",
        pub_date: new Date(Date.now() - 3600000).toISOString(),
        snippet: "Returning after months of medical treatment abroad, the BNP lawmaker sought prayers for strength to serve his constituency and emphasized transparent legislative oversight.",
        brief: "Returning after months of medical treatment abroad, the BNP lawmaker sought prayers for strength to serve his constituency and emphasized transparent legislative oversight.",
        brief_bn: "কয়েক মাস বিদেশে চিকিৎসা শেষে ফিরে এসে নির্বাচনী এলাকার জনগণের সেবায় সবার দোয়া চেয়েছেন এবং স্বচ্ছ সংসদীয় তদারকির ওপর জোর দিয়েছেন।"
      }
    ],
    "Prothom Alo": [
      {
        source: "Prothom Alo",
        slug: "prothom-alo",
        domain: "prothomalo.com",
        title: "যুক্তরাষ্ট্রে ডিজেলের দামে রেকর্ড",
        url: "https://www.prothomalo.com/world/usa/oe62v9eond",
        pub_date: new Date().toISOString(),
        snippet: "যুক্তরাষ্ট্রের পাম্পগুলোতে ডিজেলের দাম এযাবৎকালের সব রেকর্ড ছাড়িয়ে গেছে। মধ্যপ্রাচ্যের সংঘাতের কারণে বৈশ্বিক সরবরাহ বিঘ্নিত হওয়ায় মার্কিন নাগরিকদের ওপর বাড়তি অর্থনৈতিক চাপ তৈরি হয়েছে।",
        brief: "যুক্তরাষ্ট্রের পাম্পগুলোতে ডিজেলের দাম এযাবৎকালের সব রেকর্ড ছাড়িয়ে গেছে। মধ্যপ্রাচ্যের সংঘাতের কারণে বৈশ্বিক সরবরাহ বিঘ্নিত হওয়ায় মার্কিন নাগরিকদের ওপর বাড়তি অর্থনৈতিক চাপ তৈরি হয়েছে।"
      },
      {
        source: "Prothom Alo",
        slug: "prothom-alo",
        domain: "prothomalo.com",
        title: "সাবিনা ইয়াসমীনের সন্তানেরা কে কী করেন",
        url: "https://www.prothomalo.com/entertainment/song/gfdbitesbz",
        pub_date: new Date(Date.now() - 7200000).toISOString(),
        snippet: "বাংলা গানের ইতিহাসে এক অনন্য নাম সাবিনা ইয়াসমীন। গুণী এই শিল্পীর দুই সন্তান পেশায় ব্যস্ত নিজ নিজ জগতে। মেয়ে বাঁধন দেশে থাকেন, আর ছেলে শ্রাবণ থাকেন বিদেশে।",
        brief: "বাংলা গানের ইতিহাসে এক অনন্য নাম সাবিনা ইয়াসমীন। গুণী এই শিল্পীর দুই সন্তান পেশায় ব্যস্ত নিজ নিজ জগতে। মেয়ে বাঁধন দেশে থাকেন, আর ছেলে শ্রাবণ থাকেন বিদেশে।"
      }
    ],
    "Dhaka Tribune": [
      {
        source: "Dhaka Tribune",
        slug: "dhaka-tribune",
        domain: "dhakatribune.com",
        title: "One killed, over 50 injured in Brahmanbaria clash",
        title_bn: "ব্রাহ্মণবাড়িয়ায় সংঘর্ষে নিহত ১, আহত ৫০ জনের বেশি",
        url: "https://www.dhakatribune.com/bangladesh/crime/419112/one-killed-over-50-injured-in-brahmanbaria-clash",
        pub_date: new Date().toISOString(),
        snippet: "A man was killed and more than 50 others were injured in a violent clash between two local groups over a pond land dispute in Nasirnagar upazila of Brahmanbaria on Friday. Police rushed to the spot to bring the situation under control.",
        brief: "A man was killed and more than 50 others were injured in a violent clash between two local groups over a pond land dispute in Nasirnagar upazila of Brahmanbaria on Friday. Police rushed to the spot to bring the situation under control.",
        brief_bn: "ব্রাহ্মণবাড়িয়ার নাসিরনগরে পুকুরের জমি সংক্রান্ত বিরোধে দুই পক্ষের সংঘর্ষে একজন নিহত ও অর্ধশতাধিক আহত হয়েছেন। পরিস্থিতি নিয়ন্ত্রণে পুলিশ ঘটনাস্থলে পৌঁছেছে।"
      },
      {
        source: "Dhaka Tribune",
        slug: "dhaka-tribune",
        domain: "dhakatribune.com",
        title: "Journalists in Sylhet boycott State Minister over alleged harassment",
        title_bn: "হয়রানির অভিযোগে সিলেটে প্রতিমন্ত্রীকে বয়কট সাংবাদিকদের",
        url: "https://www.dhakatribune.com/bangladesh/419111/journalists-in-sylhet-boycott-state-minister",
        pub_date: new Date(Date.now() - 5400000).toISOString(),
        snippet: "Television journalists in Sylhet decided to boycott coverage of State Minister Humaiun Kobir after media workers faced harassment during a public shrine visit.",
        brief: "Television journalists in Sylhet decided to boycott coverage of State Minister Humaiun Kobir after media workers faced harassment during a public shrine visit.",
        brief_bn: "মাজার পরিদর্শনের সময় গণমাধ্যমকর্মীদের হয়রানির অভিযোগে সিলেটের টেলিভিশন সাংবাদিকরা প্রতিমন্ত্রী হুমায়ুন কবিরের কর্মসূচি বর্জনের সিদ্ধান্ত নিয়েছেন।"
      }
    ],
    "Bangla Tribune": [
      {
        source: "Bangla Tribune",
        slug: "bangla-tribune",
        domain: "banglatribune.com",
        title: "কারখানা সচল রাখতে সব সহায়তা দেবে সরকার: মাহদী আমিন",
        url: "https://www.banglatribune.com/national/966689",
        pub_date: new Date().toISOString(),
        snippet: "দেশে মানসম্মত কর্মসংস্থানের সুযোগ সৃষ্টির মাধ্যমে একটি টেকসই ও নিরাপদ কর্মপরিবেশ গড়ে তোলার প্রত্যয় ব্যক্ত করেছেন উপদেষ্টা মাহদী আমিন। কারখানা বন্ধ না রেখে উৎপাদন অব্যাহত রাখার নির্দেশ দেওয়া হয়েছে।",
        brief: "দেশে মানসম্মত কর্মসংস্থানের সুযোগ সৃষ্টির মাধ্যমে একটি টেকসই ও নিরাপদ কর্মপরিবেশ গড়ে তোলার প্রত্যয় ব্যক্ত করেছেন উপদেষ্টা মাহদী আমিন। কারখানা বন্ধ না রেখে উৎপাদন অব্যাহত রাখার নির্দেশ দেওয়া হয়েছে।"
      },
      {
        source: "Bangla Tribune",
        slug: "bangla-tribune",
        domain: "banglatribune.com",
        title: "‘প্রধানমন্ত্রী একজন অসাম্প্রদায়িক নেতা’, জবিতে জন্মাষ্টমীর অনুষ্ঠানে বক্তব্য",
        url: "https://www.banglatribune.com/politics/bnp/966687",
        pub_date: new Date(Date.now() - 9000000).toISOString(),
        snippet: "প্রধানমন্ত্রীর সহকারী মো. রাশেদ খাঁন বলেছেন, নির্বাচিত প্রধানমন্ত্রী দেশের সকল ধর্ম ও সম্প্রদায়ের মানুষকে সমানভাবে ধারণ করেন এবং সম্প্রীতির ঐতিহ্য রক্ষা করতে সরকার দৃঢ়প্রতিজ্ঞ।",
        brief: "প্রধানমন্ত্রীর সহকারী মো. রাশেদ খাঁন বলেছেন, নির্বাচিত প্রধানমন্ত্রী দেশের সকল ধর্ম ও সম্প্রদায়ের মানুষকে সমানভাবে ধারণ করেন এবং সম্প্রীতির ঐতিহ্য রক্ষা করতে সরকার দৃঢ়প্রতিজ্ঞ।"
      }
    ],
    "Daily Ittefaq": [
      {
        source: "Daily Ittefaq",
        slug: "daily-ittefaq",
        domain: "ittefaq.com.bd",
        title: "দুবাইয়ে থাকা সম্পদ নিয়ে ৭৩ বাংলাদেশির তথ্য চায় দুদক",
        url: "https://www.ittefaq.com.bd/808027",
        pub_date: new Date().toISOString(),
        snippet: "সংযুক্ত আরব-আমিরাতের দুবাইয়ে অর্থপাচার করে অর্জিত সম্পদ গড়ার অভিযোগে সাবেক ভূমিমন্ত্রী সাইফুজ্জামান চৌধুরীসহ ৭৩ বাংলাদেশির বিস্তারিত তথ্য চেয়ে পররাষ্ট্র মন্ত্রণালয়ের মাধ্যমে মিউচুয়াল লিগ্যাল অ্যাসিস্ট্যান্স চিঠি পাঠিয়েছে দুদক।",
        brief: "সংযুক্ত আরব-আমিরাতের দুবাইয়ে অর্থপাচার করে অর্জিত সম্পদ গড়ার অভিযোগে সাবেক ভূমিমন্ত্রী সাইফুজ্জামান চৌধুরীসহ ৭৩ বাংলাদেশির বিস্তারিত তথ্য চেয়ে পররাষ্ট্র মন্ত্রণালয়ের মাধ্যমে মিউচুয়াল লিগ্যাল অ্যাসিস্ট্যান্স চিঠি পাঠিয়েছে দুদক।"
      },
      {
        source: "Daily Ittefaq",
        slug: "daily-ittefaq",
        domain: "ittefaq.com.bd",
        title: "মাদারীপুরে ইতালি প্রবাসীর ঘরে বিকট শব্দে বিস্ফোরণ, আটক ১",
        url: "https://www.ittefaq.com.bd/808028",
        pub_date: new Date(Date.now() - 10800000).toISOString(),
        snippet: "দৈনিক ইত্তেফাক-এর প্রতিবেদনে জানা গেছে, মাদারীপুর সদর উপজেলার পেয়ারপুর গ্রামে ইতালি প্রবাসীর ঘরে বিস্ফোরণে অন্তত দুইজন আহত হয়েছেন। ঘটনাস্থল থেকে আলামতসহ একজনকে আটক করে জিজ্ঞাসাবাদ করছে পুলিশ।",
        brief: "দৈনিক ইত্তেফাক-এর প্রতিবেদনে জানা গেছে, মাদারীপুর সদর উপজেলার পেয়ারপুর গ্রামে ইতালি প্রবাসীর ঘরে বিস্ফোরণে অন্তত দুইজন আহত হয়েছেন। ঘটনাস্থল থেকে আলামতসহ একজনকে আটক করে জিজ্ঞাসাবাদ করছে পুলিশ।"
      }
    ]
  };
}

// Static fallback data for high resilience
function getFallbackTopics(): TopicCard[] {
  return [
    {
      id: 1,
      slug: "bangladesh-china-cooperation-agreements-financing-scrutiny",
      category: "foreign_affairs",
      status: "published",
      is_featured: true,
      view_count: 1420,
      published_at: new Date().toISOString(),
      source_count: 4,
      discrepancy_count: 2,
      outlets: ["The Daily Star", "Prothom Alo", "bdnews24", "Kaler Kantho"],
      neutral_headline_en: "Bangladesh and China announce new areas of cooperation; details of financing remain undisclosed",
      neutral_headline_bn: "বাংলাদেশ ও চীনের মধ্যে নতুন সহযোগিতার ক্ষেত্র ঘোষণা, অর্থায়নের শর্তাবলী এখনো অপ্রকাশিত",
      neutral_summary_en: "Several Bangladeshi outlets reported that Bangladesh and China concluded high-level talks in Beijing, signing MoUs across trade, infrastructure, and regional connectivity. Officials framed the visit positively, though available reports disclose limited details on financing terms, sovereign debt exposure, or parliamentary review.",
      neutral_summary_bn: "বেশ কয়েকটি জাতীয় গণমাধ্যমের প্রতিবেদন অনুযায়ী, বাংলাদেশ ও চীনের মধ্যে বাণিজ্য, অবকাঠামো ও আঞ্চলিক সংযোগ নিয়ে উচ্চপর্যায়ের সমঝোতা স্মারক স্বাক্ষরিত হয়েছে। সরকারি প্রতিনিধিরা আলোচনাকে ইতিবাচক হিসেবে তুলে ধরলেও, অর্থায়নের সুদের হার বা ঋণঝুঁকির সুনির্দিষ্ট বিবরণ মেলেনি।"
    },
    {
      id: 2,
      slug: "bangladesh-bank-interest-rate-hike-inflation-containment",
      category: "economy",
      status: "published",
      is_featured: false,
      view_count: 840,
      published_at: new Date(Date.now() - 86400000).toISOString(),
      source_count: 2,
      discrepancy_count: 1,
      outlets: ["The Daily Star", "Prothom Alo"],
      neutral_headline_en: "Bangladesh Bank raises policy rate to curb inflation; economists debate impact on SME growth",
      neutral_headline_bn: "মূল্যস্ফীতি নিয়ন্ত্রণে বাংলাদেশ ব্যাংকের নীতি সুদহার বৃদ্ধি, এসএমই খাতে প্রভাব নিয়ে অর্থনীতিবিদদের বিতর্ক",
      neutral_summary_en: "The central bank increased the repo rate by 50 basis points to combat double-digit food and non-food inflation. While business associations warned of escalating borrowing costs, policymakers defended the move as essential for macroeconomic stabilization.",
      neutral_summary_bn: "উচ্চ মূল্যস্ফীতি নিয়ন্ত্রণে কেন্দ্রীয় ব্যাংক পলিসি রেট ৫০ বেসিস পয়েন্ট বাড়িয়েছে। ব্যবসায়িক সংগঠনগুলো ঋণের বাড়তি ব্যয়ের সতর্কতা দিলেও, নীতি নির্ধারকেরা একে সামষ্টিক অর্থনৈতিক স্থিতিশীলতার জন্য জরুরি বলে অভিহিত করেছেন।"
    }
  ];
}

function getFallbackTopicsDetails(): Topic[] {
  return [
    {
      id: 1,
      slug: "bangladesh-china-cooperation-agreements-financing-scrutiny",
      category: "foreign_affairs",
      status: "published",
      is_featured: true,
      view_count: 1420,
      published_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      neutral_headline_en: "Bangladesh and China announce new areas of cooperation; details of financing remain undisclosed",
      neutral_headline_bn: "বাংলাদেশ ও চীনের মধ্যে নতুন সহযোগিতার ক্ষেত্র ঘোষণা, অর্থায়নের শর্তাবলী এখনো অপ্রকাশিত",
      neutral_summary_en: "Several Bangladeshi outlets reported that Bangladesh and China concluded high-level talks in Beijing, signing MoUs across trade, infrastructure, and regional connectivity. Officials framed the visit positively, though available reports disclose limited details on financing terms, sovereign debt exposure, or parliamentary review.",
      neutral_summary_bn: "বেশ কয়েকটি জাতীয় গণমাধ্যমের প্রতিবেদন অনুযায়ী, বাংলাদেশ ও চীনের মধ্যে বাণিজ্য, অবকাঠামো ও আঞ্চলিক সংযোগ নিয়ে উচ্চপর্যায়ের সমঝোতা স্মারক স্বাক্ষরিত হয়েছে। সরকারি প্রতিনিধিরা আলোচনাকে ইতিবাচক হিসেবে তুলে ধরলেও, অর্থায়নের সুদের হার বা ঋণঝুঁকির সুনির্দিষ্ট বিবরণ মেলেনি।",
      evidence_box: {
        known: [
          { en: "Official high-level delegation talks took place in Beijing between bilateral ministers.", bn: "বেইজিংয়ে দুই দেশের পররাষ্ট্রমন্ত্রী ও উচ্চপর্যায়ের প্রতিনিধিদের মধ্যে দ্বিপাক্ষিক বৈঠক অনুষ্ঠিত হয়েছে।" },
          { en: "Multiple MoUs on trade facilitation and infrastructure support were formally exchanged.", bn: "বাণিজ্য সুবিধা ও অবকাঠামো সহায়তা সংক্রান্ত একাধিক সমঝোতা স্মারক বিনিময় করা হয়েছে।" },
          { en: "Statements were officially published by the Ministry of Foreign Affairs (MoFA).", bn: "পররাষ্ট্র মন্ত্রণালয় থেকে আনুষ্ঠানিকভাবে প্রেস বিজ্ঞপ্তি প্রকাশ করা হয়েছে।" }
        ],
        claimed: [
          { en: "Officials claimed initiatives would boost Bangladesh-China trade volume by up to $5 billion.", bn: "কর্মকর্তাদের দাবি, এই উদ্যোগের ফলে দ্বিপাক্ষিক বাণিজ্য পাঁচ বিলিয়ন ডলার পর্যন্ত বৃদ্ধি পাবে।" },
          { en: "Chinese state agency reported seamless alignment with regional belt-and-road priorities.", bn: "চীনা রাষ্ট্রীয় বার্তা সংস্থা একে আঞ্চলিক অর্থনৈতিক উদ্যোগের সাথে যুগোপযোগী সংযোগ হিসেবে দাবি করেছে।" }
        ],
        unclear: [
          { en: "Exact interest rates, sovereign repayment obligations, and grace periods for infrastructure loans.", bn: "অবকাঠামো ঋণের সুনির্দিষ্ট সুদের হার, সার্বভৌম পরিশোধের দায় ও গ্রেস পিরিয়ড।" },
          { en: "Whether full texts of all 13-17 MoUs will be placed before Parliament for public scrutiny.", bn: "স্বাক্ষরিত ১৩ থেকে ১৭টি সমঝোতা স্মারকের পূর্ণাঙ্গ বয়ান জাতীয় সংসদে পর্যালোচনার জন্য উপস্থাপন করা হবে কিনা।" },
          { en: "Environmental and local labor quotas involved in proposed industrial zones.", bn: "প্রস্তাবিত শিল্পাঞ্চলসমূহে পরিবেশগত প্রভাব ও দেশীয় শ্রমিকদের জন্য সংরক্ষিত কর্মসংস্থানের অনুপাত।" }
        ]
      },
      discrepancies: [
        {
          title_en: "Contradiction in Total Count of Signed Instruments (13 vs 17 MoUs)",
          title_bn: "স্বাক্ষরিত চুক্তির সংখ্যা নিয়ে অসঙ্গতি (১৩ বনাম ১৭টি সমঝোতা স্মারক)",
          description_en: "Outlets published differing counts of signed documents. bdnews24 cited 13 government-level MoUs, while Kaler Kantho reported 17 total agreements, likely including supplementary party-to-party documents.",
          description_bn: "স্বাক্ষরিত দলিলের মোট সংখ্যা নিয়ে সংবাদমাধ্যমগুলোর প্রতিবেদনে ভিন্নতা রয়েছে। বিডিনিউজ২৪ জানিয়েছে ১৩টি সরকারি স্মারকের কথা, অন্যদিকে কালের কণ্ঠ ১৭টি দলিলের কথা উল্লেখ করেছে।",
          competing_claims: [
            { outlet: "bdnews24", claim: "13 MoUs finalized between respective ministry secretaries." },
            { outlet: "Kaler Kantho", claim: "Historic 17 bilateral documents and financial pacts signed." },
            { outlet: "The Daily Star", claim: "13 formal MoUs confirmed by MoFA, 4 supplementary letters pending cabinet review." }
          ]
        },
        {
          title_en: "Discrepancy in Meeting Duration & Depth of Geopolitical Deliberations",
          title_bn: "বৈঠকের সময়সীমা ও আলোচনার গভীরতা নিয়ে অমিল",
          description_en: "Prothom Alo noted a brief formal session of 90 minutes, whereas state news agencies depicted extensive 4-hour strategic dialogues.",
          description_bn: "প্রথম আলো ৯০ মিনিটের সংক্ষিপ্ত আনুষ্ঠানিক বৈঠকের কথা উল্লেখ করলেও রাষ্ট্রীয় বার্তা সংস্থা একে চার ঘণ্টার কৌশলগত বৈঠক হিসেবে বর্ণনা করেছে।",
          competing_claims: [
            { outlet: "Prothom Alo", claim: "Formal bilateral lasted approximately 1.5 hours before banquet." },
            { outlet: "BSS / Agency Copy", claim: "Over four hours of marathon strategic deliberation conducted." }
          ]
        }
      ],
      coverage_gaps: [
        {
          gap_en: "Absence of sovereign debt risk or financial sustainability assessments.",
          gap_bn: "সার্বভৌম ঋণঝুঁকি বা আর্থিক স্থায়িত্ব নিয়ে কোনো স্বাধীন বিশ্লেষণ নেই।",
          category: "financial_scrutiny"
        },
        {
          gap_en: "Zero reaction or statement gathered from political opposition parties.",
          gap_bn: "রাজনৈতিক বিরোধী দলসমূহের কোনো বক্তব্য বা প্রতিক্রিয়া অন্তর্ভুক্ত করা হয়নি।",
          category: "opposition_voice"
        },
        {
          gap_en: "No published independent environmental or community displacement impact analysis.",
          gap_bn: "পরিবেশগত প্রভাব বা স্থানীয় জনগোষ্ঠীর পুনর্বাসন নিয়ে কোনো তথ্য নেই।",
          category: "environmental"
        }
      ],
      timeline: [
        { time: "10:15 AM", outlet: "bdnews24", headline: "Bangladesh, China hold bilateral talks in Beijing", tone: "neutral" },
        { time: "11:20 AM", outlet: "The Daily Star", headline: "Dhaka signs 13 MoUs in Beijing; financing specifics awaited", tone: "analytical" },
        { time: "01:00 PM", outlet: "Prothom Alo", headline: "বাংলাদেশ-চীন শীর্ষ বৈঠক: অবকাঠামো ও বাণিজ্য খাতে জোর", tone: "official-source-heavy" },
        { time: "03:45 PM", outlet: "Kaler Kantho", headline: "ঐতিহাসিক সাফল্যে বেইজিং সফর: ১৭ সমঝোতা স্মারক স্বাক্ষর", tone: "celebratory" }
      ],
      articles: [
        {
          id: 1,
          article_id: 1,
          framing_analysis_en: "Analytical and cautionary. Directly highlights the lack of transparency in loan concessions and sovereign debt schedules.",
          framing_analysis_bn: "বিশ্লেষণধর্মী ও সতর্কতাযুক্ত। ঋণশর্ত ও সার্বভৌম ঋণের স্বচ্ছতার অভাবকে গুরুত্ব দিয়েছে।",
          tone: "analytical",
          tendency: "analytical",
          confidence_level: "high",
          quotes_featured: ["Details of loan financing were withheld from the initial communique.", "Independent economists urge caution on commercial interest rates."],
          omissions: ["Did not quote Chinese ambassador directly", "Omitted cultural exchange agreements"],
          article: {
            id: 1,
            title: "Dhaka signs 13 MoUs in Beijing; financing specifics awaited",
            original_url: "https://www.thedailystar.net/news/bangladesh/diplomacy/news/bangladesh-china-cooperation-beijing-368291",
            author: "Diplomatic Correspondent",
            outlet: { id: 1, name: "The Daily Star", slug: "the-daily-star", domain: "thedailystar.net", default_language: "en" }
          }
        },
        {
          id: 2,
          article_id: 2,
          framing_analysis_en: "Relies almost exclusively on Ministry of Foreign Affairs press releases. Balanced but avoids probing fiscal risks.",
          framing_analysis_bn: "মূলত পররাষ্ট্র মন্ত্রণালয়ের প্রেস বিজ্ঞপ্তির উপর নির্ভরশীল। ভারসাম্যপূর্ণ হলেও অর্থনৈতিক ঝুঁকি যাচাই এড়িয়ে গেছে।",
          tone: "neutral",
          tendency: "official-source-heavy",
          confidence_level: "high",
          quotes_featured: ["বাণিজ্য বৈষম্য কমাতে দ্বিপাক্ষিক শুল্কমুক্ত সুবিধার পরিধি বাড়ানোর বিষয়ে একমত হয়েছেন দুই নেতা।"],
          omissions: ["Omitted debt repayment timeline", "Omitted reactions from independent economists"],
          article: {
            id: 2,
            title: "বাংলাদেশ-চীন শীর্ষ বৈঠক: অবকাঠামো ও বাণিজ্য খাতে জোর",
            original_url: "https://www.prothomalo.com/bangladesh/diplomacy/article-china-bangladesh-meeting",
            author: "কূটনৈতিক প্রতিবেদক",
            outlet: { id: 2, name: "Prothom Alo", slug: "prothom-alo", domain: "prothomalo.com", default_language: "bn" }
          }
        },
        {
          id: 3,
          article_id: 3,
          framing_analysis_en: "Celebratory and promotional headline framing. Emphasizes diplomatic triumph and counts 17 total documents without distinguishing non-binding letters.",
          framing_analysis_bn: "প্রশংসাসূচক ও উচ্ছ্বাসপূর্ণ শিরোনাম। কূটনৈতিক সাফল্যকে অগ্রাধিকার দিয়েছে এবং ১৭টি দলিলের প্রকৃতি ব্যাখ্যা করেনি।",
          tone: "celebratory",
          tendency: "government-friendly",
          confidence_level: "high",
          quotes_featured: ["এই সফর দ্বিপাক্ষিক সম্পর্কের ক্ষেত্রে এক নবযুগের সূচনা করেছে।"],
          omissions: ["Omitted all critical questions regarding debt burden", "Omitted opposition criticism"],
          article: {
            id: 3,
            title: "ঐতিহাসিক সাফল্যে বেইজিং সফর: ১৭ সমঝোতা স্মারক স্বাক্ষর",
            original_url: "https://www.kalerkantho.com/online/national/china-visit-agreements",
            author: "নিজস্ব প্রতিবেদক",
            outlet: { id: 3, name: "Kaler Kantho", slug: "kaler-kantho", domain: "kalerkantho.com", default_language: "bn" }
          }
        },
        {
          id: 4,
          article_id: 4,
          framing_analysis_en: "Concise agency-style reporting. Strict factual enumeration with minimal editorial commentary.",
          framing_analysis_bn: "সংক্ষিপ্ত সংবাদ সংস্থা শৈলীর বিবরণ। সম্পাদকীয় মন্তব্যহীন কেবল ঘটনার তথ্য।",
          tone: "neutral",
          tendency: "centrist",
          confidence_level: "high",
          quotes_featured: ["The agreements cover trade, green energy, and digital economy."],
          omissions: ["Did not conduct independent fact-checking of quoted figures"],
          article: {
            id: 4,
            title: "Bangladesh, China sign 13 MoUs to bolster trade, connectivity",
            original_url: "https://bdnews24.com/bangladesh/dhaka-beijing-mou-announcement",
            author: "Staff Correspondent",
            outlet: { id: 4, name: "bdnews24", slug: "bdnews24", domain: "bdnews24.com", default_language: "bn" }
          }
        }
      ]
    }
  ];
}
