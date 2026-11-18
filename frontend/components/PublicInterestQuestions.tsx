"use client";

import { HelpCircle, Building2, AlertTriangle, ArrowRight } from "lucide-react";
import { PublicInterestQuestion } from "@/lib/api";

interface PublicInterestQuestionsProps {
  questions?: PublicInterestQuestion[];
  lang: "en" | "bn" | "bilingual";
}

export default function PublicInterestQuestions({ questions, lang }: PublicInterestQuestionsProps) {
  if (!questions || questions.length === 0) return null;

  return (
    <section className="bg-[#ffffff] rounded-2xl border border-[#130f40]/15 p-6 shadow-xs">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#130f40]/10">
        <div>
          <h3 className="text-base font-serif font-bold text-[#130f40] flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-700" />
            <span>{lang === "bn" ? "জনস্বার্থ ও জবাবদিহিমূলক প্রশ্নমালা" : "Public-Interest & Accountability Questions"}</span>
          </h3>
          <p className="text-xs text-[#130f40]/75 font-medium mt-0.5">
            {lang === "bn"
              ? "নাগরিক, গণমাধ্যম ও আইনপ্রণেতাদের পক্ষ থেকে সংশ্লিষ্ট প্রতিষ্ঠানগুলোর কাছে যে প্রশ্নগুলো উত্থাপন করা আবশ্যক"
              : "Unanswered oversight questions citizens, researchers, and lawmakers should direct to accountable institutions"}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-amber-200 bg-amber-50/50 flex flex-col md:flex-row md:items-start justify-between gap-4"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-900 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <h4 className="text-sm font-bold text-[#130f40] leading-snug">
                  {lang === "bn" && q.question_bn ? q.question_bn : q.question_en}
                </h4>
              </div>

              {lang === "bilingual" && q.question_bn && (
                <p className="text-xs text-[#130f40]/80 font-medium pl-7 mb-2">
                  {q.question_bn}
                </p>
              )}

              {(q.rationale_en || q.rationale_bn) && (
                <div className="pl-7 text-xs text-[#130f40]/85 font-medium flex items-start gap-1.5 mt-1">
                  <span className="font-bold text-amber-900 shrink-0">
                    {lang === "bn" ? "নাগরিক তাৎপর্য:" : "Public Rationale:"}
                  </span>
                  <span>{lang === "bn" && q.rationale_bn ? q.rationale_bn : (q.rationale_en || q.rationale_bn)}</span>
                </div>
              )}
            </div>

            {q.target_institution && (
              <div className="md:w-56 shrink-0 bg-white p-3 rounded-lg border border-amber-200 flex flex-col justify-center">
                <span className="text-[10px] font-bold text-[#130f40]/60 uppercase tracking-wider flex items-center gap-1 mb-1">
                  <Building2 className="w-3 h-3 text-amber-800" />
                  {lang === "bn" ? "জবাবদিহি প্রতিষ্ঠান" : "Accountable Body"}
                </span>
                <span className="text-xs font-bold text-[#130f40]">
                  {q.target_institution}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
