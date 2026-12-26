"use client";

import { TopicArticle } from "@/lib/api";
import { Compass, PieChart, Activity } from "lucide-react";

interface BiasFramingMapProps {
  articles: TopicArticle[];
  lang: "en" | "bn" | "bilingual";
}

export default function BiasFramingMap({ articles, lang }: BiasFramingMapProps) {
  if (!articles || articles.length === 0) return null;

  // Group articles by tendency categories per Nadia's taxonomy
  const categories = [
    {
      id: "analytical",
      label: lang === "bn" ? "বিশ্লেষণ ও অনুসন্ধান" : "Analytical / Investigative",
      color: "bg-emerald-600",
      badgeColor: "bg-emerald-100 text-emerald-950 border-emerald-300",
      filter: (t: string) => ["analytical", "investigative"].includes(t),
    },
    {
      id: "official",
      label: lang === "bn" ? "সরকারি প্রেস বিজ্ঞপ্তি নির্ভর" : "Official-Source-Heavy",
      color: "bg-blue-600",
      badgeColor: "bg-blue-100 text-blue-950 border-blue-300",
      filter: (t: string) => ["official-source-heavy", "state-aligned"].includes(t),
    },
    {
      id: "govt_friendly",
      label: lang === "bn" ? "সরকারি-ঘনিষ্ঠ বয়ান" : "Government-Friendly",
      color: "bg-purple-600",
      badgeColor: "bg-purple-100 text-purple-950 border-purple-300",
      filter: (t: string) => ["government-friendly", "nationalist"].includes(t),
    },
    {
      id: "opposition_friendly",
      label: lang === "bn" ? "বিরোধীদল-ঘনিষ্ঠ বয়ান" : "Opposition-Friendly",
      color: "bg-amber-600",
      badgeColor: "bg-amber-100 text-amber-950 border-amber-300",
      filter: (t: string) => ["opposition-friendly", "left-leaning"].includes(t),
    },
    {
      id: "centrist",
      label: lang === "bn" ? "ভারসাম্যপূর্ণ / নিরপেক্ষ" : "Centrist / Factual",
      color: "bg-stone-500",
      badgeColor: "bg-stone-100 text-stone-900 border-stone-300",
      filter: (t: string) => ["centrist", "centre-left", "centre-right"].includes(t),
    },
    {
      id: "sensationalist",
      label: lang === "bn" ? "চটকদার / অস্পষ্ট" : "Sensationalist / Unclear",
      color: "bg-rose-500",
      badgeColor: "bg-rose-100 text-rose-950 border-rose-300",
      filter: (t: string) => ["sensationalist", "unclear", "corporate-interest aligned", "religious-political", "right-leaning"].includes(t),
    },
  ];

  const total = articles.length;
  const distribution = categories.map((cat) => {
    const matched = articles.filter((a) => cat.filter(a.tendency.toLowerCase()));
    return {
      ...cat,
      count: matched.length,
      percentage: Math.round((matched.length / total) * 100),
      outlets: matched.map((a) => a.article?.outlet?.name || "Outlet"),
    };
  }).filter((c) => c.count > 0);

  return (
    <section className="bg-[#ffffff] rounded-2xl border border-[#130f40]/15 p-6 shadow-xs">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#130f40]/10">
        <div>
          <h3 className="text-base font-serif font-bold text-[#130f40] flex items-center gap-2">
            <Compass className="w-5 h-5 text-emerald-700" />
            <span>{lang === "bn" ? "গণমাধ্যমের বয়ান ও পক্ষপাত মানচিত্র" : "Source Framing & Leaning Spectrum"}</span>
          </h3>
          <p className="text-xs text-[#130f40]/75 font-medium mt-0.5">
            {lang === "bn" 
              ? "বিভিন্ন গণমাধ্যমের সম্পাদকীয় প্রবণতা ও উপস্থাপনার তুলনামূলক অনুপাত"
              : "Distribution of reporting outlets across editorial framing and political tendencies"}
          </p>
        </div>
        <span className="text-[11px] font-mono font-bold bg-[#faf6ee] px-2.5 py-1 rounded-lg border border-[#130f40]/15">
          {total} {lang === "bn" ? "টি মাধ্যম" : "Outlets"}
        </span>
      </div>

      {/* Visual Multi-Segment Bar */}
      <div className="h-4 w-full bg-stone-100 rounded-full overflow-hidden flex mb-5 border border-[#130f40]/10 p-0.5">
        {distribution.map((item, idx) => (
          <div
            key={idx}
            className={`${item.color} h-full first:rounded-l-full last:rounded-r-full transition-all duration-500`}
            style={{ width: `${item.percentage}%` }}
            title={`${item.label}: ${item.count} (${item.percentage}%)`}
          />
        ))}
      </div>

      {/* Distribution Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {distribution.map((item, idx) => (
          <div 
            key={idx}
            className="p-3.5 rounded-xl border border-[#130f40]/10 bg-[#faf6ee] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full border bg-[#0b82c6] text-white border-[#096da6]">
                  {item.label}
                </span>
                <span className="text-xs font-mono font-bold text-[#130f40]">
                  {item.percentage}%
                </span>
              </div>
              <p className="text-xs text-[#130f40]/80 font-medium">
                {item.count} {lang === "bn" ? "টি গণমাধ্যম:" : (item.count > 1 ? "outlets:" : "outlet:")}
              </p>
            </div>
            <div className="flex flex-wrap gap-1 mt-2 pt-2 border-t border-[#130f40]/10">
              {item.outlets.map((name, oIdx) => (
                <span key={oIdx} className="text-[11px] font-semibold text-white bg-[#0b82c6] px-2 py-0.5 rounded border border-[#096da6]">
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
