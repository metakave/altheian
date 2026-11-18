"use client";

import { Clock, Radio, Calendar } from "lucide-react";
import { TimelineEvent } from "@/lib/api";

interface TimelineViewProps {
  timeline: TimelineEvent[];
  lang: "en" | "bn" | "bilingual";
  publishedAt?: string;
}

export default function TimelineView({ timeline, lang, publishedAt }: TimelineViewProps) {
  if (!timeline || timeline.length === 0) return null;

  const dateObj = publishedAt ? new Date(publishedAt) : new Date();
  const dateEn = dateObj.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const dateBn = dateObj.toLocaleDateString("bn-BD", { year: "numeric", month: "long", day: "numeric" });

  return (
    <section className="bg-[#ffffff] rounded-2xl border border-[#130f40]/20 p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#130f40]/20">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-emerald-100 text-emerald-950 border border-emerald-300">
            <Clock className="w-5 h-5 text-emerald-800" />
          </div>
          <div>
            <h3 className="text-lg font-serif font-bold text-[#130f40] flex items-center gap-2">
              <span>{lang === "bn" ? <span className="text-[19px]">সংবাদ প্রকাশের সময়ানুক্রম</span> : "Timeline of Coverage"}</span>
            </h3>
            <p className={`text-[#130f40]/85 font-medium ${lang === "bn" ? "text-[14px]" : "text-xs"}`}>
              {lang === "bn" ? "কে প্রথম সংবাদ দিল, পরবর্তীতে কীভাবে বয়ান পরিবর্তিত হলো" : "Who broke the story first, and how framing and additions evolved over time"}
            </p>
          </div>
        </div>

        {/* Prominent Date in Header */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#f2ece0] border border-[#130f40]/20 shadow-2xs">
          <Calendar className="w-4 h-4 text-emerald-800 shrink-0" />
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-1.5 font-sans">
            <span className="text-xs font-bold text-[#130f40]">
              {lang === "bn" ? dateBn : dateEn}
            </span>
            {lang === "bilingual" && (
              <span className="text-[12px] font-semibold text-[#130f40]/80">
                • {dateBn}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#130f40]/25">
        {timeline.map((event, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline node */}
            <div className="absolute -left-6 mt-1 w-5 h-5 rounded-full bg-[#ffffff] border-2 border-emerald-700 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-emerald-700" />
            </div>

            <div className="bg-[#faf6ee] rounded-xl p-4 border border-[#130f40]/20">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-950 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded">
                    {event.time}
                  </span>
                  <span className="font-serif font-bold text-sm text-[#130f40] flex items-center gap-1">
                    <Radio className="w-3.5 h-3.5 text-[#130f40]" />
                    {event.outlet}
                  </span>
                </div>

                {event.tone && (
                  <span className="text-[11px] font-bold text-[#130f40] capitalize">
                    Tone: {event.tone}
                  </span>
                )}
              </div>

              <p className="text-[15.5px] font-semibold text-[#130f40] leading-relaxed">
                {event.headline}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
