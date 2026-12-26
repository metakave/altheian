"use client";

import { CheckCircle2, AlertCircle, HelpCircle } from "lucide-react";
import { EvidenceBoxData } from "@/lib/api";

interface EvidenceBoxProps {
  data: EvidenceBoxData;
  lang: "en" | "bn" | "bilingual";
}

export default function EvidenceBox({ data, lang }: EvidenceBoxProps) {
  if (!data) return null;

  const renderText = (item: { en: string; bn: string }) => {
    if (lang === "en") return <span className="text-[15.5px] leading-snug font-medium">{item.en}</span>;
    if (lang === "bn") return <span className="text-[16px] leading-relaxed font-medium">{item.bn}</span>;
    return (
      <div>
        <p className="font-bold text-[#130f40] text-[15.5px] leading-snug">{item.en}</p>
        <p className="text-[14.5px] text-[#130f40]/90 mt-1 font-medium leading-relaxed">{item.bn}</p>
      </div>
    );
  };

  return (
    <section className="bg-[#f2ece0] rounded-2xl border border-[#130f40]/15 p-6 shadow-xs">
      <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#130f40]/15">
        <div>
          <h3 className="text-base sm:text-lg font-serif font-bold text-[#130f40] flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2.5">
            <span>{lang === "bn" ? "তথ্য যাচাই ও প্রমাণ বাক্স" : "Evidence Box"}</span>
            <span className="text-xs sm:text-[13px] font-sans font-semibold text-[#130f40]/75">
              {lang === "bn" ? "কী জানা গেছে • কী দাবি করা হয়েছে • কী অস্পষ্ট" : "What We Know • What Is Claimed • What Remains Unclear"}
            </span>
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Known Facts */}
        <div className="rounded-xl bg-[#ffffff] p-5 border-t-4 border-t-emerald-700 border border-[#130f40]/15 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>{lang === "bn" ? "নিশ্চিত তথ্য (Known)" : "Confirmed Facts"}</span>
            </div>
            <ul className="space-y-3 text-[15.5px] text-[#130f40]">
              {data.known?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                  <div className="leading-snug font-medium">{renderText(item)}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-[#130f40]/10 text-[13px] text-[#130f40] font-bold">
            {lang === "bn" ? "✓ একাধিক সূত্রে যাচাইকৃত" : "✓ Verified by multiple independent reports"}
          </div>
        </div>

        {/* Claimed */}
        <div className="rounded-xl bg-[#ffffff] p-5 border-t-4 border-t-amber-600 border border-[#130f40]/15 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-3">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span>{lang === "bn" ? "দাবিকৃত বক্তব্য (Claimed)" : "Attributed Claims"}</span>
            </div>
            <ul className="space-y-3 text-[15.5px] text-[#130f40]">
              {data.claimed?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 shrink-0" />
                  <div className="leading-snug font-medium">{renderText(item)}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-[#130f40]/10 text-[13px] text-[#130f40] font-bold">
            {lang === "bn" ? "⚠ সরকারি বা প্রাতিষ্ঠানিক দাবি" : "⚠ Asserted by officials; pending independent audit"}
          </div>
        </div>

        {/* Unclear */}
        <div className="rounded-xl bg-[#ffffff] p-5 border-t-4 border-t-rose-700 border border-[#130f40]/15 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-rose-900 font-bold text-sm mb-3">
              <HelpCircle className="w-4 h-4 text-rose-700" />
              <span>{lang === "bn" ? "অস্পষ্ট বা অনুচ্চারিত (Unclear)" : "Unresolved / Unclear"}</span>
            </div>
            <ul className="space-y-3 text-[15.5px] text-[#130f40]">
              {data.unclear?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-2 shrink-0" />
                  <div className="leading-snug font-medium">{renderText(item)}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-[#130f40]/10 text-[13px] text-[#130f40] font-bold">
            {lang === "bn" ? "❓ স্বচ্ছতার ঘাটতি বা তথ্য গোপন" : "❓ Missing disclosures or withheld documentation"}
          </div>
        </div>

      </div>
    </section>
  );
}
