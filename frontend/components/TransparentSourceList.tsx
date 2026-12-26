"use client";

import { useState, useMemo } from "react";
import { ExternalLink, User, Calendar, Search, Newspaper } from "lucide-react";
import { TopicArticle } from "@/lib/api";
import { classifyTendency, AXIS_META, LeaningAxis } from "@/lib/leaning";
import { formatNumber, localizeOutletName } from "@/lib/bn";

interface TransparentSourceListProps {
  articles: TopicArticle[];
  lang: "en" | "bn" | "bilingual";
}

type FilterTab = "all" | LeaningAxis;

export default function TransparentSourceList({ articles, lang }: TransparentSourceListProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c: Record<FilterTab, number> = {
      all: articles?.length || 0,
      left: 0,
      center: 0,
      right: 0,
      untracked: 0,
    };
    (articles || []).forEach((ta) => {
      c[classifyTendency(ta.tendency)] += 1;
    });
    return c;
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (articles || []).filter((ta) => {
      const axis = classifyTendency(ta.tendency);
      if (activeTab !== "all" && axis !== activeTab) return false;
      if (!q) return true;
      const outlet = ta.article?.outlet?.name || "";
      const title = ta.article?.title || "";
      return outlet.toLowerCase().includes(q) || title.toLowerCase().includes(q);
    });
  }, [articles, activeTab, query]);

  if (!articles || articles.length === 0) return null;

  const getArticleTypeLabel = (type?: string) => {
    switch (type) {
      case "opinion":
        return lang === "bn" ? "মতামত" : "Opinion";
      case "editorial":
        return lang === "bn" ? "সম্পাদকীয়" : "Editorial";
      case "interview":
        return lang === "bn" ? "সাক্ষাৎকার" : "Interview";
      case "agency":
        return lang === "bn" ? "বার্তা সংস্থা" : "Wire";
      case "investigative":
        return lang === "bn" ? "অনুসন্ধানী" : "Investigative";
      case "news":
      default:
        return lang === "bn" ? "সংবাদ" : "News";
    }
  };

  const tabs: { id: FilterTab; label: string }[] = [
    { id: "all", label: lang === "bn" ? "সব" : "All" },
    { id: "left", label: lang === "bn" ? "বাম" : "Left" },
    { id: "center", label: lang === "bn" ? "মধ্য" : "Center" },
    { id: "right", label: lang === "bn" ? "ডান" : "Right" },
    { id: "untracked", label: lang === "bn" ? "অশ্রেণিভুক্ত" : "Untracked" },
  ];

  return (
    <section className="pt-2">
      {/* Ground News-style header + underline tabs + compact search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3 border-b border-[#ded5c5]">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-6">
          <h2 className="text-xl font-serif font-extrabold text-stone-900 shrink-0">
            {formatNumber(articles.length, lang)}{" "}
            {lang === "bn" ? "টি প্রতিবেদন" : articles.length === 1 ? "Article" : "Articles"}
          </h2>

          <div className="flex items-center gap-4 overflow-x-auto scrollbar-none -mb-[13px] pb-[1px]">
            {tabs.map((tab) => {
              const count = counts[tab.id];
              if (tab.id !== "all" && tab.id !== "untracked" && count === 0) {
                return null;
              }
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 pb-2.5 text-xs font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "border-stone-900 text-stone-900"
                      : "border-transparent text-stone-500 hover:text-stone-900"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[11px] font-mono ${isActive ? "text-stone-700" : "text-stone-400"}`}>
                    {formatNumber(count, lang)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact inline search */}
        <div className="relative w-full md:w-52 shrink-0">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-stone-400" />
          <input
            id="source-filter"
            name="source-filter"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "bn" ? "উৎস খুঁজুন..." : "Filter sources..."}
            className="w-full pl-8 pr-2.5 py-1.5 rounded-md bg-[#fbf9f5] border border-[#ded5c5] text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-emerald-700"
          />
        </div>
      </div>

      {/* Stacked Source Cards (No Photos, Pill Metadata Header Strip) */}
      {filtered.length === 0 ? (
        <div className="py-10 text-center text-xs text-stone-500">
          {lang === "bn" ? "এই ফিল্টারে কোনো প্রতিবেদন পাওয়া যায়নি।" : "No sources match the selected filter."}
        </div>
      ) : (
        <div className="divide-y divide-[#eee8db]">
          {filtered.map((ta, idx) => {
            const art = ta.article;
            const outlet = art?.outlet;
            const axis = classifyTendency(ta.tendency);
            const meta = AXIS_META[axis];
            const displayOutlet = localizeOutletName(outlet?.name || "News Outlet", lang);
            const framingText =
              lang === "bn"
                ? ta.framing_analysis_bn || ta.framing_analysis_en
                : ta.framing_analysis_en || ta.framing_analysis_bn;

            return (
              <article key={ta.id ?? idx} className="py-4">
                {/* Top metadata pill strip (Ground News signature) */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-md bg-[#fbf9f5] border border-[#eee8db] mb-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#ede6da] text-[10px] font-bold text-stone-800 border border-[#ded5c5]">
                      {displayOutlet.charAt(0).toUpperCase()}
                    </span>
                    <span className="font-serif font-bold text-xs text-stone-900 truncate">
                      {displayOutlet}
                    </span>
                    <span className="text-[10.5px] px-1.5 py-0.5 rounded bg-[#0b82c6] text-white border border-[#096da6] font-medium">
                      {getArticleTypeLabel(art?.article_type)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${meta.pillClass}`}
                      title={ta.tendency ? `Tendency: ${ta.tendency}` : undefined}
                    >
                      {lang === "bn" ? meta.bn : meta.en}
                    </span>
                  </div>
                </div>

                {/* Headline */}
                <h3 className="text-[17px] sm:text-[18px] font-serif font-bold text-stone-900 leading-snug mb-1.5">
                  {art?.original_url ? (
                    <a
                      href={art.original_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {art.title}
                    </a>
                  ) : (
                    art?.title
                  )}
                </h3>

                {/* Concise framing note */}
                {framingText && (
                  <p className="text-[13px] text-stone-600 leading-relaxed mb-2.5 line-clamp-2">
                    {framingText}
                  </p>
                )}

                {/* Bottom meta + Read link */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-stone-500">
                  <div className="flex flex-wrap items-center gap-3">
                    {art?.author && (
                      <span className="inline-flex items-center gap-1">
                        <User className="w-3 h-3 text-stone-400" />
                        {art.author}
                      </span>
                    )}
                    {art?.published_at && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-stone-400" />
                        {new Date(art.published_at).toLocaleDateString(
                          lang === "bn" ? "bn-BD" : "en-US",
                          { month: "short", day: "numeric", year: "numeric" }
                        )}
                      </span>
                    )}
                  </div>

                  {art?.original_url && (
                    <a
                      href={art.original_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-emerald-800 hover:underline"
                    >
                      <Newspaper className="w-3.5 h-3.5" />
                      <span>{lang === "bn" ? "মূল সংবাদ পড়ুন" : "Read Source"}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
