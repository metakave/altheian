"use client";

import { SearchX, HelpCircle } from "lucide-react";
import { CoverageGap } from "@/lib/api";

interface CoverageGapsProps {
  gaps: CoverageGap[];
  lang: "en" | "bn" | "bilingual";
}

export default function CoverageGaps({ gaps, lang }: CoverageGapsProps) {
  if (!gaps || gaps.length === 0) return null;

  return (
    <section className="bg-[#ffffff] rounded-2xl border border-[#130f40]/20 p-6 shadow-xs">
      <div className="flex items-center gap-3 mb-5 pb-3 border-b border-[#130f40]/20">
        <div className="p-2 rounded-xl bg-[#f2ece0] text-[#130f40] border border-[#130f40]/20">
          <SearchX className="w-5 h-5 text-[#130f40]" />
        </div>
        <div>
          <h3 className="text-lg font-serif font-bold text-[#130f40] flex items-center gap-2">
            <span>{lang === "bn" ? <span className="text-[19px]">অনুপস্থিত কণ্ঠ ও অনুসন্ধানী ফাঁক</span> : "Coverage Gaps & Missing Voices"}</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#f2ece0] text-[#130f40] font-bold border border-[#130f40]/20">
              {lang === "bn" ? "গুরুত্বপূর্ণ বৈশিষ্ট্য" : "Core Feature"}
            </span>
          </h3>
          <p className={`text-[#130f40]/85 font-medium ${lang === "bn" ? "text-[14px]" : "text-xs"}`}>
            {lang === "bn" ? "গণমাধ্যমের প্রতিবেদনে যেসব প্রশ্ন অনুচ্চারিত রয়েছে বা যেসব ভুক্তভোগী কণ্ঠ অনুপস্থিত ছিল" : "Critical public-interest questions and stakeholder perspectives omitted across all coverage"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {gaps.map((gap, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-[#130f40]/20 bg-[#faf6ee] p-4 flex items-start gap-3"
          >
            <HelpCircle className="w-4 h-4 text-[#130f40] shrink-0 mt-0.5" />
            <div>
              <p className={`font-semibold text-[#130f40] leading-snug ${lang === "bn" ? "text-[16px]" : "text-sm"}`}>
                {lang === "bn" ? gap.gap_bn : gap.gap_en}
              </p>
              {lang === "bilingual" && (
                <p className="text-[14.5px] text-[#130f40]/85 mt-1.5 font-medium leading-relaxed">{gap.gap_bn}</p>
              )}
              <span className="inline-block mt-2 text-[10px] uppercase font-bold text-[#130f40] tracking-wider">
                Category: {gap.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
