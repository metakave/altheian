"use client";

import { ExternalLink, Quote, EyeOff, Layers, BadgeCheck, Compass, CheckCircle2, XCircle, FileText } from "lucide-react";
import { TopicArticle } from "@/lib/api";
import { localizeOutletName } from "@/lib/bn";

interface SourceComparisonProps {
  articles: TopicArticle[];
  lang: "en" | "bn" | "bilingual";
}

export default function SourceComparisonTable({ articles, lang }: SourceComparisonProps) {
  if (!articles || articles.length === 0) return null;

  // Complete mapping of all 16 ideological/editorial tendencies from Nadia Islam's proposal (Section 4.E)
  const getTendencyBadge = (tendency: string) => {
    switch (tendency.toLowerCase()) {
      case "government-friendly":
        return { bg: "bg-purple-100 text-purple-950 border-purple-300", label: lang === "bn" ? "সরকারি-ঘনিষ্ঠ বয়ান" : "Government-Friendly" };
      case "state-aligned":
        return { bg: "bg-indigo-100 text-indigo-950 border-indigo-300", label: lang === "bn" ? "রাষ্ট্রীয় প্রচারমাধ্যম" : "State-Aligned" };
      case "official-source-heavy":
        return { bg: "bg-blue-100 text-blue-950 border-blue-300", label: lang === "bn" ? "মূলত সরকারি প্রেস রিলিজ" : "Official-Source-Heavy" };
      case "opposition-friendly":
        return { bg: "bg-amber-100 text-amber-950 border-amber-300", label: lang === "bn" ? "বিরোধীদল-ঘনিষ্ঠ বয়ান" : "Opposition-Friendly" };
      case "analytical":
        return { bg: "bg-emerald-100 text-emerald-950 border-emerald-300", label: lang === "bn" ? "বিশ্লেষণ ও জবাবদিহি" : "Analytical" };
      case "investigative":
        return { bg: "bg-teal-100 text-teal-950 border-teal-300", label: lang === "bn" ? "অনুসন্ধানী প্রতিবেদন" : "Investigative" };
      case "left-leaning":
        return { bg: "bg-rose-100 text-rose-950 border-rose-300", label: lang === "bn" ? "বামঘেঁষা" : "Left-Leaning" };
      case "centre-left":
        return { bg: "bg-cyan-100 text-cyan-950 border-cyan-300", label: lang === "bn" ? "মধ্যম-বাম" : "Centre-Left" };
      case "centre-right":
        return { bg: "bg-orange-100 text-orange-950 border-orange-300", label: lang === "bn" ? "মধ্যম-ডান" : "Centre-Right" };
      case "right-leaning":
        return { bg: "bg-red-100 text-red-950 border-red-300", label: lang === "bn" ? "ডানঘেঁষা" : "Right-Leaning" };
      case "nationalist":
        return { bg: "bg-amber-100 text-amber-950 border-amber-300", label: lang === "bn" ? "জাতীয়তাবাদী বয়ান" : "Nationalist" };
      case "religious-political":
        return { bg: "bg-emerald-100 text-emerald-950 border-emerald-300", label: lang === "bn" ? "ধর্মভিত্তিক রাজনৈতিক" : "Religious-Political" };
      case "corporate-interest aligned":
        return { bg: "bg-slate-100 text-slate-950 border-slate-300", label: lang === "bn" ? "কর্পোরেট স্বার্থঘনিষ্ঠ" : "Corporate-Aligned" };
      case "sensationalist":
        return { bg: "bg-rose-100 text-rose-950 border-rose-300", label: lang === "bn" ? "চটকদার / অতিরঞ্জিত" : "Sensationalist" };
      case "centrist":
        return { bg: "bg-stone-100 text-stone-900 border-stone-300", label: lang === "bn" ? "ভারসাম্যপূর্ণ / নিরপেক্ষ" : "Centrist / Factual" };
      case "unclear":
      default:
        return { bg: "bg-[#ece6db] text-[#130f40] border border-[#130f40]/20", label: lang === "bn" ? "অস্পষ্ট / মিশ্র" : "Unclear / Neutral" };
    }
  };

  // Tone badges per Nadia Islam's proposal (Section 4.D)
  const getToneBadge = (tone: string) => {
    switch (tone.toLowerCase()) {
      case "celebratory":
        return "bg-amber-100 text-amber-950 border-amber-300";
      case "positive":
        return "bg-emerald-50 text-emerald-900 border-emerald-200";
      case "negative":
        return "bg-rose-50 text-rose-900 border-rose-200";
      case "alarmist":
        return "bg-rose-100 text-rose-950 border-rose-300";
      case "analytical":
        return "bg-emerald-100 text-emerald-950 border-emerald-300";
      case "neutral":
      default:
        return "bg-[#ede6da] text-[#130f40] border border-[#130f40]/20";
    }
  };

  return (
    <section className="bg-[#ffffff] rounded-2xl border border-[#130f40]/20 p-6 shadow-xs">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#130f40]/20">
        <div>
          <h3 className="text-lg font-serif font-bold text-[#130f40] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#130f40]" />
            <span>{lang === "bn" ? "মাধ্যমভিত্তিক প্রতিবেদন ও বয়ান তুলনা" : "Source-by-Source Framing Comparison"}</span>
          </h3>
          <p className="text-xs text-[#130f40]/85 font-medium mt-0.5">
            {lang === "bn" 
              ? "কোন গণমাধ্যম কী দৃষ্টিকোণ থেকে সংবাদ পরিবেশন করেছে, কী জোর দিয়েছে, কাদের উদ্ধৃত করেছে ও কী এড়িয়ে গেছে" 
              : "Comparison of emphasis, reported claims, quoted voices, tone, ideological lean, and omissions across outlets"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((item, idx) => {
          const outlet = item.article?.outlet;
          const tendencyBadge = getTendencyBadge(item.tendency);
          const toneStyle = getToneBadge(item.tone);

          return (
            <div 
              key={idx}
              className="rounded-xl border border-[#130f40]/20 bg-[#faf6ee] p-5 flex flex-col justify-between hover:border-[#130f40]/40 transition-all shadow-2xs"
            >
              <div>
                {/* Header: Outlet name & Leaning pill */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div className="min-w-0">
                    <span className="text-base font-serif font-bold text-[#130f40] tracking-tight block">
                      {localizeOutletName(outlet?.name || "News Outlet", lang)}
                    </span>
                    <span className="block text-[11px] text-[#130f40]/75 font-mono font-bold truncate">
                      {outlet?.domain}
                    </span>
                  </div>

                  <div className="flex flex-wrap sm:flex-col items-center sm:items-end gap-1.5 sm:gap-1 shrink-0">
                    <span className={`text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full ${tendencyBadge.bg} inline-flex items-center gap-1 border whitespace-nowrap`}>
                      <Compass className="w-3 h-3 shrink-0" />
                      {tendencyBadge.label}
                    </span>
                    <span className="text-[10px] text-[#130f40] inline-flex items-center gap-0.5 font-bold whitespace-nowrap">
                      <BadgeCheck className="w-3 h-3 text-emerald-700 shrink-0" />
                      {lang === "bn" ? "নির্ভরযোগ্যতা:" : "Confidence:"}{" "}
                      {lang === "bn"
                        ? item.confidence_level === "high"
                          ? "উচ্চ"
                          : item.confidence_level === "medium"
                            ? "মাঝারি"
                            : "নিম্ন"
                        : item.confidence_level}
                    </span>
                  </div>
                </div>

                {/* Published Headline */}
                <div className="mb-3 bg-[#ffffff] p-3 rounded-lg border border-[#130f40]/15">
                  <span className="text-[10px] uppercase font-bold text-[#130f40]/60 tracking-wider block mb-1">
                    {lang === "bn" ? "প্রকাশিত শিরোনাম" : "Published Headline"}
                  </span>
                  <p className="text-sm font-bold text-[#130f40] leading-snug">
                    {item.article?.title}
                  </p>
                </div>

                {/* What the Source Emphasized (Section 4.D) */}
                {(item.emphasis_en || item.emphasis_bn) && (
                  <div className="mb-3 p-3 rounded-lg bg-blue-50/70 border border-blue-200">
                    <span className="text-[10px] uppercase font-bold text-blue-900 tracking-wider block mb-0.5">
                      {lang === "bn" ? "প্রতিবেদনে যা প্রাধান্য পেয়েছে (Emphasis)" : "What This Source Emphasized"}
                    </span>
                    <p className="text-xs font-semibold text-blue-950 leading-relaxed">
                      {lang === "bn" && item.emphasis_bn ? item.emphasis_bn : (item.emphasis_en || item.emphasis_bn)}
                    </p>
                  </div>
                )}

                {/* Framing Analysis */}
                <div className="mb-3">
                  <span className={`font-bold text-[#130f40] uppercase tracking-wide block mb-1 ${lang === "bn" ? "text-[12px]" : "text-[11px]"}`}>
                    {lang === "bn" ? "উপস্থাপনার ধরন ও বয়ান বিশ্লেষণ" : "Editorial Framing & Tone Analysis"}
                  </span>
                  <p className={`leading-relaxed font-sans font-medium text-[#130f40] ${lang === "bn" && item.framing_analysis_bn ? "text-[15px]" : "text-sm"}`}>
                    {lang === "bn" && item.framing_analysis_bn 
                      ? item.framing_analysis_bn 
                      : item.framing_analysis_en}
                  </p>
                </div>

                {/* Tendency Reasoning / Evidence Justification (Section 4.E) */}
                {(item.tendency_reasoning_en || item.tendency_reasoning_bn) && (
                  <div className="mb-3 p-2.5 rounded-lg bg-[#ffffff] border border-[#130f40]/15 text-xs text-[#130f40]">
                    <span className="font-bold text-[#130f40]/75 block mb-0.5">
                      {lang === "bn" ? "প্রবণতা নির্ধারণের কারণ (Classification Evidence):" : "Why this tendency was classified:"}
                    </span>
                    <p className="font-medium italic leading-relaxed text-[#130f40]/90">
                      &ldquo;{lang === "bn" && item.tendency_reasoning_bn ? item.tendency_reasoning_bn : (item.tendency_reasoning_en || item.tendency_reasoning_bn)}&rdquo;
                    </p>
                  </div>
                )}

                {/* Sourcing Transparency Indicators: Official reliance & Independent Voices (Section 4.D) */}
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg border ${
                    item.relied_on_official_statements 
                      ? "bg-blue-100 text-blue-900 border-blue-300" 
                      : "bg-emerald-100 text-emerald-900 border-emerald-300"
                  }`}>
                    {item.relied_on_official_statements ? (
                      <>
                        <FileText className="w-3 h-3" />
                        <span>{lang === "bn" ? "সরকারি প্রেস বিজ্ঞপ্তিনির্ভর" : "Relied on Official Statements"}</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{lang === "bn" ? "স্বাধীন অনুসন্ধানী সূত্র" : "Independent Inquiry / Scrutiny"}</span>
                      </>
                    )}
                  </span>

                  {item.included_independent_voices && item.included_independent_voices.length > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                      <span>
                        {item.included_independent_voices.includes("none") 
                          ? (lang === "bn" ? "স্বাধীন কণ্ঠস্বর নেই" : "No independent voices")
                          : (lang === "bn" ? "স্বাধীন বিশেষজ্ঞ/জনগণ অন্তর্ভুক্ত" : "Independent voices included")}
                      </span>
                    </span>
                  )}
                </div>

                {/* Quoted Entities (Section 4.D: Who it quoted) */}
                {item.quoted_entities && item.quoted_entities.length > 0 && (
                  <div className="mb-3 text-xs text-[#130f40]">
                    <span className="font-bold text-[#130f40]/70 uppercase tracking-wide text-[10px] block mb-1">
                      {lang === "bn" ? "যাঁদের বক্তব্য বা উদ্ধৃতি রয়েছে:" : "Who Was Quoted:"}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {item.quoted_entities.map((ent, eIdx) => (
                        <span key={eIdx} className="bg-white px-2 py-0.5 rounded border border-[#130f40]/15 text-[11px] font-medium">
                          {ent}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Direct Quotes (Section 4.D) */}
                {item.quotes_featured && item.quotes_featured.length > 0 && (
                  <div className="mb-3 bg-[#ffffff] p-3 rounded-lg border border-[#130f40]/15">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#130f40] mb-1">
                      <Quote className="w-3 h-3 text-[#130f40]" />
                      <span>{lang === "bn" ? "উল্লেখযোগ্য উদ্ধৃতি" : "Notable Quoted Text"}</span>
                    </div>
                    <ul className="space-y-1">
                      {item.quotes_featured.map((q, qIdx) => (
                        <li key={qIdx} className="text-[13px] text-[#130f40] italic font-medium leading-relaxed">
                          &ldquo;{q}&rdquo;
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* What This Outlet Omitted (Section 4.D & 4.G) */}
                {item.omissions && item.omissions.length > 0 && (
                  <div className="mb-3 bg-rose-50/80 p-3 rounded-lg border border-rose-200">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-950 mb-1">
                      <EyeOff className="w-3 h-3 text-rose-700" />
                      <span>{lang === "bn" ? "প্রতিবেদনে যা অনুচ্চারিত ছিল (Omissions)" : "What This Outlet Omitted"}</span>
                    </div>
                    <ul className="space-y-1">
                      {item.omissions.map((om, omIdx) => (
                        <li key={omIdx} className="text-xs text-rose-950 font-medium">
                          • {om}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Footer: Tone Badge & Original Article Link */}
              <div className="mt-4 pt-3 border-t border-[#130f40]/15 flex items-center justify-between">
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded capitalize border ${toneStyle}`}>
                  Tone: {item.tone}
                </span>

                {item.article?.original_url && (
                  <a
                    href={item.article.original_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 hover:underline"
                  >
                    <span>{lang === "bn" ? "মূল সংবাদ পড়ুন" : "Read Source Article"}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}
