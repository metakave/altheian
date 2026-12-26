"use client";

import { GitCompare, AlertTriangle, HelpCircle } from "lucide-react";
import { Discrepancy } from "@/lib/api";
import { formatNumber, localizeOutletName } from "@/lib/bn";

interface DiscrepancyMatrixProps {
  discrepancies: Discrepancy[];
  lang: "en" | "bn" | "bilingual";
}

export default function DiscrepancyMatrix({ discrepancies, lang }: DiscrepancyMatrixProps) {
  if (!discrepancies || discrepancies.length === 0) return null;

  return (
    <section className="bg-[#ffffff] rounded-2xl border border-[#130f40]/20 p-6 shadow-xs">
      <div className="flex items-start gap-3 mb-5 pb-3 border-b border-[#130f40]/20">
        <div className="p-2 rounded-xl bg-amber-100 text-amber-950 border border-amber-300 shrink-0 mt-0.5">
          <AlertTriangle className="w-5 h-5 text-amber-700" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5">
            <h3 className="text-[19px] sm:text-[21px] font-serif font-bold text-[#130f40] leading-snug">
              {lang === "bn" ? "সংবাদ মাধ্যমের তথ্যে অসঙ্গতি ও বিরোধ" : "Discrepancy Detection"}
            </h3>
            <span className="self-start sm:self-auto whitespace-nowrap text-[13px] sm:text-[14px] px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 font-bold border border-amber-300">
              {formatNumber(discrepancies.length, lang)} {lang === "bn" ? "টি চিহ্নিত অমিল" : "Divergences Flagged"}
            </span>
          </div>
          <p className="text-[14.5px] text-[#130f40]/85 font-medium mt-1">
            {lang === "bn" ? "একই ঘটনার বর্ণনায় বিভিন্ন গণমাধ্যমের তথ্যের বৈসাদৃশ্য ও অমীমাংসিত প্রশ্ন" : "Direct contradictions in figures, timelines, claims, or official assertions"}
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {discrepancies.map((disc, idx) => (
          <div 
            key={idx} 
            className="rounded-xl border border-[#130f40]/20 bg-[#faf6ee] p-5 transition-all hover:border-[#130f40]/40"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h4 className="font-serif font-bold text-[18.5px] text-[#130f40] flex items-center gap-2">
                <GitCompare className="w-4 h-4 text-amber-800 shrink-0" />
                <span>{lang === "bn" ? <span className="text-[20px]">{disc.title_bn}</span> : disc.title_en}</span>
              </h4>

              {disc.is_unresolved !== false && (
                <span className="inline-flex items-center gap-1 text-[13px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300">
                  <HelpCircle className="w-3.5 h-3.5 text-amber-800" />
                  {lang === "bn" ? "অমীমাংসিত অসঙ্গতি" : "Unresolved Contradiction"}
                </span>
              )}
            </div>

            {lang === "bilingual" && (
              <p className="text-[17px] text-[#130f40]/85 font-semibold sm:ml-6 mt-0.5 mb-2 leading-relaxed">{disc.title_bn}</p>
            )}

            <p className={`sm:ml-6 mb-4 leading-relaxed font-sans font-medium text-[#130f40] ${lang === "bn" ? "text-[17.5px] sm:text-[18.5px]" : "text-[16.5px]"}`}>
              {lang === "bn" ? disc.description_bn : disc.description_en}
            </p>

            {/* Competing Claims Cards */}
            <div className="sm:ml-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
              {disc.competing_claims?.map((claim, cIdx) => (
                <div 
                  key={cIdx} 
                  className="bg-[#ffffff] rounded-lg p-3.5 border border-[#130f40]/20 shadow-xs flex flex-col justify-between"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
                    <span className="font-bold text-[14.5px] px-2 py-0.5 rounded bg-[#f2ece0] text-[#130f40] border border-[#130f40]/20">
                      {localizeOutletName(claim.outlet, lang)}
                    </span>
                    <span className="text-[12.5px] uppercase font-bold text-[#130f40]/70 whitespace-nowrap">
                      {lang === "bn" ? "প্রকাশিত দাবি" : "Reported Claim"}
                    </span>
                  </div>
                  <p className="text-[14.5px] text-[#130f40] leading-relaxed font-semibold">
                    &ldquo;{claim.claim}&rdquo;
                  </p>
                </div>
              ))}
            </div>

            {/* Unresolved Reasoning Note (Per Mandate: model must not force conclusion) */}
            {(disc.unresolved_reasoning_en || disc.unresolved_reasoning_bn) && (
              <div className="sm:ml-6 mt-3 p-3.5 rounded-lg bg-amber-50 border border-amber-200/80 text-[14.5px] text-amber-950">
                <span className="font-bold block mb-0.5">
                  {lang === "bn" ? "কেন এটি অমীমাংসিত:" : "Why this remains unresolved:"}
                </span>
                <p className="font-medium leading-relaxed">
                  {lang === "bn" && disc.unresolved_reasoning_bn ? disc.unresolved_reasoning_bn : disc.unresolved_reasoning_en}
                </p>
              </div>
            )}

          </div>
        ))}
      </div>
    </section>
  );
}
