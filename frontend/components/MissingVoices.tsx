"use client";

import { Users, AlertCircle, Sparkles } from "lucide-react";
import { MissingVoice } from "@/lib/api";

interface MissingVoicesProps {
  missingVoices?: MissingVoice[];
  lang: "en" | "bn" | "bilingual";
}

export default function MissingVoices({ missingVoices, lang }: MissingVoicesProps) {
  if (!missingVoices || missingVoices.length === 0) return null;

  const getCategoryMeta = (cat: string) => {
    switch (cat.toLowerCase()) {
      case "workers":
        return { label: lang === "bn" ? "শ্রমিক ও মেহনতি মানুষ" : "Workers & Labor", style: "bg-blue-100 text-blue-900 border-blue-300" };
      case "students":
        return { label: lang === "bn" ? "শিক্ষার্থী ও যুবসমাজ" : "Students & Youth", style: "bg-cyan-100 text-cyan-900 border-cyan-300" };
      case "minorities":
        return { label: lang === "bn" ? "সংখ্যালঘু জনগোষ্ঠী" : "Minority Communities", style: "bg-violet-100 text-violet-900 border-violet-300" };
      case "women":
        return { label: lang === "bn" ? "নারী ও প্রান্তিক জনগোষ্ঠী" : "Women & Marginalized", style: "bg-pink-100 text-pink-900 border-pink-300" };
      case "local_residents":
      case "affected_citizens":
        return { label: lang === "bn" ? "স্থানীয় ও ভুক্তভোগী নাগরিক" : "Local Residents & Citizens", style: "bg-amber-100 text-amber-900 border-amber-300" };
      case "opposition":
        return { label: lang === "bn" ? "রাজনৈতিক বিরোধী দল" : "Opposition Parties", style: "bg-purple-100 text-purple-900 border-purple-300" };
      case "independent_experts":
        return { label: lang === "bn" ? "নিরপেক্ষ ও স্বাধীন বিশেষজ্ঞ" : "Independent Experts", style: "bg-emerald-100 text-emerald-900 border-emerald-300" };
      case "rights_groups":
        return { label: lang === "bn" ? "মানবাধিকার ও নাগরিক অধিকার সংস্থা" : "Rights & Civil Society", style: "bg-rose-100 text-rose-900 border-rose-300" };
      case "environmental_specialists":
        return { label: lang === "bn" ? "পরিবেশবিদ ও জলবায়ু বিশেষজ্ঞ" : "Environmental Specialists", style: "bg-teal-100 text-teal-900 border-teal-300" };
      default:
        return { label: lang === "bn" ? "অনুপস্থিত কণ্ঠস্বর" : "Omitted Voice", style: "bg-stone-100 text-stone-900 border-stone-300" };
    }
  };

  return (
    <section className="bg-[#ffffff] rounded-2xl border border-[#130f40]/15 p-6 shadow-xs">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#130f40]/10">
        <div>
          <h3 className="text-base font-serif font-bold text-[#130f40] flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-700" />
            <span>{lang === "bn" ? "অনুপস্থিত কণ্ঠস্বর (যাঁদের কথা শোনা যায়নি)" : "Missing Voices (Who Was Not Heard)"}</span>
          </h3>
          <p className="text-xs text-[#130f40]/75 font-medium mt-0.5">
            {lang === "bn"
              ? "সংবাদে যেসকল অংশীজন বা জনগোষ্ঠীর মতামত সম্পূর্ণ এড়িয়ে যাওয়া হয়েছে বা অপ্রকাশিত রয়েছে"
              : "Stakeholder constituencies and critical viewpoints systematically omitted across reporting outlets"}
          </p>
        </div>
        <span className="text-xs font-mono font-bold text-[#130f40]/70">
          {missingVoices.length} {lang === "bn" ? "টি অনুপস্থিত গোষ্ঠী" : "Omitted Groups"}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {missingVoices.map((item, idx) => {
          const meta = getCategoryMeta(item.voice_category);

          return (
            <div
              key={idx}
              className="p-4 rounded-xl border border-[#130f40]/10 bg-[#faf6ee] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full border bg-[#0b82c6] text-white border-[#096da6]">
                    {meta.label}
                  </span>
                  <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                </div>

                <p className="text-xs font-semibold text-[#130f40] leading-relaxed mb-2">
                  {lang === "bn" && item.description_bn ? item.description_bn : item.description_en}
                </p>

                {lang === "bilingual" && item.description_bn && (
                  <p className="text-[11px] text-[#130f40]/80 font-medium leading-relaxed mb-2 pt-1 border-t border-[#130f40]/10">
                    {item.description_bn}
                  </p>
                )}
              </div>

              {item.significance && (
                <div className="mt-2 pt-2 border-t border-[#130f40]/10 text-[11px] text-[#130f40]/75 font-medium">
                  <span className="font-bold text-[#130f40] block mb-0.5">
                    {lang === "bn" ? "কেন এটি গুরুত্বপূর্ণ:" : "Oversight Significance:"}
                  </span>
                  <span>{item.significance}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
