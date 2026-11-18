"use client";

import { ExternalLink, User, Calendar, Newspaper, ShieldCheck } from "lucide-react";
import { TopicArticle } from "@/lib/api";

interface TransparentSourceListProps {
  articles: TopicArticle[];
  lang: "en" | "bn" | "bilingual";
}

export default function TransparentSourceList({ articles, lang }: TransparentSourceListProps) {
  if (!articles || articles.length === 0) return null;

  const getArticleTypeBadge = (type?: string) => {
    switch (type) {
      case "opinion":
        return { label: lang === "bn" ? "মতামত" : "Opinion", style: "bg-purple-100 text-purple-900 border-purple-200" };
      case "editorial":
        return { label: lang === "bn" ? "সম্পাদকীয়" : "Editorial", style: "bg-blue-100 text-blue-900 border-blue-200" };
      case "interview":
        return { label: lang === "bn" ? "সাক্ষাৎকার" : "Interview", style: "bg-amber-100 text-amber-900 border-amber-200" };
      case "agency":
        return { label: lang === "bn" ? "বার্তা সংস্থা" : "Agency Wire", style: "bg-stone-100 text-stone-800 border-stone-200" };
      case "investigative":
        return { label: lang === "bn" ? "অনুসন্ধানী" : "Investigative", style: "bg-emerald-100 text-emerald-900 border-emerald-200" };
      case "news":
      default:
        return { label: lang === "bn" ? "সংবাদ প্রতিবেদন" : "News Report", style: "bg-emerald-50 text-emerald-800 border-emerald-200" };
    }
  };

  return (
    <section className="bg-[#ffffff] rounded-2xl border border-[#130f40]/15 p-6 shadow-xs">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#130f40]/10">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-700" />
          <h3 className="text-base font-serif font-bold text-[#130f40]">
            {lang === "bn" ? "উৎস স্বচ্ছতা ও মূল প্রতিবেদন তালিকা" : "Transparent Source Attribution List"}
          </h3>
        </div>
        <span className="text-xs font-mono font-bold text-[#130f40]/70">
          {articles.length} {lang === "bn" ? "টি উৎস পর্যালোচনা করা হয়েছে" : "Sources Reviewed"}
        </span>
      </div>

      <div className="divide-y divide-[#130f40]/10">
        {articles.map((ta, idx) => {
          const art = ta.article;
          const outlet = art?.outlet;
          const typeBadge = getArticleTypeBadge(art?.article_type);

          return (
            <div key={idx} className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-serif font-bold text-sm text-[#130f40]">
                    {outlet?.name || "News Outlet"}
                  </span>
                  <span className="text-[11px] font-mono text-[#130f40]/60">
                    ({outlet?.domain})
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${typeBadge.style}`}>
                    {typeBadge.label}
                  </span>
                </div>

                <h4 className="text-sm font-semibold text-[#130f40] leading-snug line-clamp-2">
                  {art?.title}
                </h4>

                <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#130f40]/70 mt-1.5 font-medium">
                  {art?.author && (
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3 text-[#130f40]/60" />
                      {art.author}
                    </span>
                  )}
                  {art?.published_at && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#130f40]/60" />
                      {new Date(art.published_at).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>

              {art?.original_url && (
                <a
                  href={art.original_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#faf6ee] text-[#130f40] text-xs font-bold border border-[#130f40]/20 hover:bg-[#130f40] hover:text-[#f7f4ee] transition-all shrink-0 self-start sm:self-center"
                >
                  <Newspaper className="w-3.5 h-3.5" />
                  <span>{lang === "bn" ? "মূল সংবাদ পড়ুন" : "Read Source"}</span>
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
