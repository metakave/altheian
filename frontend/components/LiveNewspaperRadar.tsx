"use client";

import { useState, useEffect } from "react";
import { Radio, ExternalLink, RefreshCw, Rss, BookOpen, Clock } from "lucide-react";
import { fetchDirectFeeds } from "@/lib/api";

interface LiveNewspaperRadarProps {
  lang: "en" | "bn" | "bilingual";
}

const OUTLET_BN: Record<string, string> = {
  "The Daily Star": "ডেইলি স্টার",
  "Prothom Alo": "প্রথম আলো",
  "Dhaka Tribune": "ঢাকা ট্রিবিউন",
  "Bangla Tribune": "বাংলা ট্রিবিউন",
  "Daily Ittefaq": "দৈনিক ইত্তেফাক",
  "Channel 24": "চ্যানেল ২৪",
  "Star News": "স্টার নিউজ",
  "News 24": "নিউজ ২৪",
  "Ekattor TV": "একাত্তর টিভি",
  "Somoy TV": "সময় টিভি",
  "Independent TV": "ইন্ডিপেন্ডেন্ট টিভি",
  "DBC News": "ডিবিসি নিউজ",
  "Amar Desh": "আমার দেশ",
};

function isBengaliText(text?: string): boolean {
  if (!text) return false;
  return /[\u0980-\u09FF]/.test(text);
}

function formatPubDate(rawDate?: string, lang: "en" | "bn" | "bilingual" = "en") {
  if (!rawDate) return "";
  try {
    const d = new Date(rawDate);
    if (isNaN(d.getTime())) {
      return rawDate.slice(0, 16);
    }
    if (lang === "bn") {
      return d.toLocaleDateString("bn-BD", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    }
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch {
    return rawDate.slice(0, 16);
  }
}

export default function LiveNewspaperRadar({ lang }: LiveNewspaperRadarProps) {
  const [feeds, setFeeds] = useState<Record<string, any[]> | null>(null);
  const [selectedSource, setSelectedSource] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  async function loadFeeds() {
    setLoading(true);
    const res = await fetchDirectFeeds();
    if (res && res.data) {
      setFeeds(res.data);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadFeeds();
  }, []);

  if (!feeds && !loading) return null;

  // Flatten or filter articles with strict URL & headline deduplication
  const allArticles: any[] = [];
  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  if (feeds) {
    Object.entries(feeds).forEach(([srcName, items]) => {
      if (selectedSource === "all" || selectedSource === srcName) {
        items.forEach((it) => {
          const normUrl = (it.url || "").split("#")[0].split("?")[0].replace(/\/+$/, "").toLowerCase();
          const activeTitle = lang === "bn" && it.title_bn ? it.title_bn : (it.title || "");
          const normTitle = activeTitle.toLowerCase().replace(/[^\w\u0980-\u09FF]+/g, " ").trim();
          if (normUrl && seenUrls.has(normUrl)) return;
          if (normTitle && seenTitles.has(normTitle)) return;
          if (normUrl) seenUrls.add(normUrl);
          if (normTitle) seenTitles.add(normTitle);
          allArticles.push({ ...it, source: srcName });
        });
      }
    });
  }

  const sourcesList = feeds ? ["all", ...Object.keys(feeds)] : ["all"];

  return (
    <section className="mb-10 bg-[#ffffff] rounded-lg border border-[#e5dcce] p-5 sm:p-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#ded5c5]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
            </span>
            <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200">
              {lang === "bn" ? "সরাসরি এক্সএমএল লাইভ স্ট্রিম" : "Live Direct XML Stream"}
            </span>
            <span className="text-[11px] font-sans font-semibold text-stone-700 bg-stone-100 px-2 py-0.5 rounded border border-stone-200">
              {lang === "bn" ? "সংবাদ সংক্ষেপ যুক্ত" : "With News Briefs"}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 flex items-center gap-2">
            <span>{lang === "bn" ? "শীর্ষ দৈনিক ও টিভি চ্যানেলের তাজা সংবাদ" : "Live Radar: Newspapers & TV News Channels"}</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-sans mt-1">
            {lang === "bn" 
              ? "প্রথম আলো, ডেইলি স্টার, ঢাকা ট্রিবিউন, ইত্তেফাকসহ চ্যানেল ২৪, স্টার নিউজ, নিউজ ২৪, ইন্ডিপেন্ডেন্ট ও একাত্তর টিভি থেকে সরাসরি সংগৃহীত শিরোনাম ও সারসংক্ষেপ" 
              : "Real-time stories streamed directly from official Bangladeshi newspaper and TV newsroom feeds with instant editorial briefs"}
          </p>
        </div>

        <button
          onClick={loadFeeds}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f7f4ee] hover:bg-[#ede6da] border border-[#ded5c5] text-xs font-semibold text-stone-700 transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>{lang === "bn" ? "রিফ্রেশ" : "Refresh Feeds"}</span>
        </button>
      </div>

      {/* Source Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
        {sourcesList.map((src) => (
          <button
            key={src}
            onClick={() => setSelectedSource(src)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedSource === src
                ? "bg-stone-900 text-[#f7f4ee] shadow-xs"
                : "bg-[#f7f4ee] text-stone-700 border border-[#ded5c5] hover:bg-[#eae1d1]"
            }`}
          >
            {src === "all" 
              ? (lang === "bn" ? "সব সংবাদমাধ্যম" : "All Outlets") 
              : (lang === "bn" ? OUTLET_BN[src] || src : src)}
          </button>
        ))}
      </div>

      {/* Live Articles Grid */}
      {loading && !feeds ? (
        <div className="py-12 text-center text-stone-500 text-sm font-medium animate-pulse">
          {lang === "bn" ? "লাইভ সংবাদ ও সংবাদ সংক্ষেপ লোড হচ্ছে..." : "Streaming live headlines and briefs from newsroom feeds..."}
        </div>
      ) : allArticles.length === 0 ? (
        <div className="py-8 text-center text-stone-500 text-sm">
          {lang === "bn" ? "এই উৎসের জন্য কোনো লাইভ সংবাদ পাওয়া যায়নি।" : "No live headlines available for this source."}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {allArticles.slice(0, 9).map((art, idx) => {
            const hasBengali = isBengaliText(art.title) || isBengaliText(art.snippet);
            const briefContent = art.brief || art.snippet || (
              hasBengali
                ? `${OUTLET_BN[art.source] || art.source}-এর বিশেষ প্রতিবেদনে সংশ্লিষ্ট বিষয়ের পটভূমি ও সর্বশেষ পরিস্থিতির তথ্য তুলে ধরা হয়েছে।`
                : `${art.source} reports on the key facts, official statements, and latest developments regarding this event.`
            );

            return (
              <div
                key={idx}
                className="bg-[#faf6ee] rounded-lg p-4 border border-[#ded5c5] flex flex-col justify-between hover:border-[#cbbfac] transition-all group"
              >
                <div>
                  {/* Outlet & Timestamp Meta Row */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-3 pb-2 border-b border-[#ede4d4]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse shrink-0"></span>
                      <span className="font-serif font-bold text-xs text-stone-900 bg-white/70 px-2 py-0.5 rounded border border-[#ded5c5] whitespace-nowrap">
                        {lang === "bn" ? OUTLET_BN[art.source] || art.source : art.source}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-900 bg-emerald-100/70 px-1.5 py-0.5 rounded border border-emerald-200 whitespace-nowrap">
                        {lang === "bn" ? "সংবাদ সংক্ষেপ" : "Brief"}
                      </span>
                      {art.pub_date && (
                        <span className="text-[11px] text-stone-600 font-mono inline-flex items-center gap-1 whitespace-nowrap">
                          <Clock className="w-3 h-3 text-stone-400 shrink-0" />
                          {formatPubDate(art.pub_date, lang)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Headline */}
                  <h4 className={`font-serif font-bold ${hasBengali ? "text-[16.5px] leading-snug" : "text-sm sm:text-[15.5px] leading-snug"} text-stone-900 group-hover:text-emerald-900 transition-colors mb-2.5`}>
                    <a href={art.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {lang === "bn" && art.title_bn ? art.title_bn : art.title}
                    </a>
                    {lang === "bn" && !hasBengali && !art.title_bn && (
                      <span className="ml-2 inline-block align-middle text-[10px] font-sans font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                        ইংরেজি উৎস
                      </span>
                    )}
                  </h4>

                  {/* News Brief (DhakaPapers style summary) */}
                  <div className="pl-3.5 border-l-2 border-emerald-700/40 my-3 bg-[#f5efe3]/50 py-1.5 pr-2 rounded-r-lg">
                    <p className={`${hasBengali || (lang === "bn" && art.brief_bn) ? "text-[15px] leading-relaxed" : "text-[13.5px] leading-relaxed"} text-[#130f40] font-sans`}>
                      {lang === "bn" && art.brief_bn ? art.brief_bn : briefContent}
                    </p>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="pt-3 mt-3 border-t border-[#ede4d4] flex items-center justify-between">
                  <span className="text-[11px] font-mono font-medium text-stone-600 flex items-center gap-1">
                    <Rss className="w-3 h-3 text-emerald-700" />
                    {lang === "bn" ? (OUTLET_BN[art.source] || art.source) : (art.domain || art.source)}
                  </span>
                  <a
                    href={art.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 hover:underline"
                  >
                    <span>{lang === "bn" ? "মূল প্রতিবেদন পড়ুন" : "Read Full Story"}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </section>
  );
}

