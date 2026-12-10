"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { fetchTopicBySlug, Topic } from "@/lib/api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EvidenceBox from "@/components/EvidenceBox";
import DiscrepancyMatrix from "@/components/DiscrepancyMatrix";
import SourceComparisonTable from "@/components/SourceComparisonTable";
import TransparentSourceList from "@/components/TransparentSourceList";
import BiasFramingMap from "@/components/BiasFramingMap";
import LeaningMeter from "@/components/LeaningMeter";
import MissingVoices from "@/components/MissingVoices";
import PublicInterestQuestions from "@/components/PublicInterestQuestions";
import CoverageGaps from "@/components/CoverageGaps";
import TimelineView from "@/components/TimelineView";
import { 
  ArrowLeft, 
  Eye, 
  Calendar, 
  BookOpen, 
  Sliders, 
  Sparkles,
  Layers,
  HelpCircle
} from "lucide-react";

export default function TopicDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [lang, setLang] = useState<"en" | "bn" | "bilingual">("bilingual");
  const [viewMode, setViewMode] = useState<"reader" | "deep">("deep");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTopic() {
      setLoading(true);
      const data = await fetchTopicBySlug(resolvedParams.slug);
      setTopic(data);
      setLoading(false);
    }
    loadTopic();
  }, [resolvedParams.slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex flex-col font-sans">
        <Navbar lang={lang} setLang={setLang} />
        <div className="flex-1 flex items-center justify-center text-sm font-semibold text-[#130f40]">
          Loading comparative analysis...
        </div>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex flex-col font-sans">
        <Navbar lang={lang} setLang={setLang} />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
          <h2 className="text-xl font-serif font-bold text-[#130f40]">Topic Not Found</h2>
          <p className="text-sm text-[#130f40]/80 mt-2 font-sans">The requested news analysis could not be located.</p>
          <Link href="/" className="mt-4 px-4 py-2 rounded-xl bg-[#130f40] text-[#f7f4ee] text-xs font-semibold hover:bg-[#130f40]/90">
            Return to Topics Feed
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#130f40] flex flex-col font-sans transition-colors">
      <Navbar lang={lang} setLang={setLang} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Top Navigation & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#130f40] hover:underline transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#130f40]" />
            <span>{lang === "bn" ? "সংবাদের তালিকায় ফিরুন" : "Back to Topics"}</span>
          </Link>

          {/* Mode Switcher: Reader Mode vs Deep Analysis Mode (Per Section 9.D & 9.E) */}
          <div className="flex items-center gap-1 bg-[#ffffff] p-1 rounded-xl border border-[#130f40]/20 text-xs shadow-2xs">
            <button
              onClick={() => setViewMode("reader")}
              className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                viewMode === "reader"
                  ? "bg-emerald-100 text-emerald-950 border border-emerald-300"
                  : "text-[#130f40] hover:bg-[#f2ece0]"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "রিডার মোড" : "Reader Mode"}</span>
            </button>
            <button
              onClick={() => setViewMode("deep")}
              className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                viewMode === "deep"
                  ? "bg-[#130f40] text-[#f7f4ee] shadow-xs"
                  : "text-[#130f40] hover:bg-[#f2ece0]"
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "গভীর বিশ্লেষণ মোড" : "Deep Analysis Mode"}</span>
            </button>
          </div>
        </div>

        {/* Section 4.A & 4.B: Topic Header & Neutral Synthesis */}
        <article className="bg-[#ffffff] rounded-3xl border border-[#130f40]/15 p-6 sm:p-10 mb-8 shadow-xs">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#130f40] mb-4 font-sans font-semibold">
            <span className="font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#f2ece0] text-[#130f40] border border-[#130f40]/20">
              {topic.category.replace("_", " ")}
            </span>
            <span className="flex items-center gap-1 text-[#130f40]">
              <Calendar className="w-3.5 h-3.5 text-[#130f40]" />
              {new Date(topic.published_at || topic.created_at).toLocaleDateString()}
            </span>
            <span className="flex items-center gap-1 text-[#130f40]">
              <Eye className="w-3.5 h-3.5 text-[#130f40]" />
              {topic.view_count} {lang === "bn" ? "পাঠক" : "reads"}
            </span>
          </div>

          {/* Political leaning meter */}
          <div className="max-w-md">
            <LeaningMeter leaning={topic.leaning} lang={lang} />
          </div>

          {/* Neutral Headline (Section 4.A) */}
          <h1 className="text-2xl sm:text-4xl font-serif font-extrabold text-[#130f40] leading-tight mb-3">
            {lang === "bn" ? <span className="text-[28px] sm:text-[40px] leading-tight">{topic.neutral_headline_bn}</span> : topic.neutral_headline_en}
          </h1>

          {lang === "bilingual" && (
            <p className="text-[18.5px] text-[#130f40]/85 mb-6 font-semibold leading-relaxed">
              {topic.neutral_headline_bn}
            </p>
          )}

          {/* Neutral Summary Box (Section 4.B: distinguishing confirmed facts from claims) */}
          <div className="p-5 rounded-2xl bg-[#faf6ee] border border-[#130f40]/15 mb-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#130f40] uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span className={lang === "bn" ? "text-[13.5px]" : ""}>{lang === "bn" ? "নিরপেক্ষ বহু-উৎস সারসংক্ষেপ" : "Neutral Multi-Source Summary"}</span>
            </div>
            <p className={`text-[#130f40] leading-relaxed font-medium font-sans ${lang === "bn" ? "text-[18px]" : "text-base"}`}>
              {lang === "bn" ? topic.neutral_summary_bn : topic.neutral_summary_en}
            </p>
            {lang === "bilingual" && (
              <p className="text-[16px] text-[#130f40]/90 mt-3 pt-3 border-t border-[#130f40]/15 leading-relaxed font-sans font-medium">
                {topic.neutral_summary_bn}
              </p>
            )}
          </div>
        </article>

        {/* Section 4.C: Transparent Source Attribution List (Section 4.C) */}
        <div className="mb-8">
          <TransparentSourceList articles={topic.articles} lang={lang} />
        </div>

        {/* Section 4.I: Evidence Box: Known, Claimed, Unclear */}
        <div className="mb-8">
          <EvidenceBox data={topic.evidence_box} lang={lang} />
        </div>

        {/* Section 4.F: Discrepancy Detection & Unresolved Reasoning */}
        {topic.discrepancies?.length > 0 && (
          <div className="mb-8">
            <DiscrepancyMatrix discrepancies={topic.discrepancies} lang={lang} />
          </div>
        )}

        {/* ========================================================================= */}
        {/* DEEP ANALYSIS MODE (Section 9.E): Complete Intelligence Suite              */}
        {/* ========================================================================= */}
        {viewMode === "deep" && (
          <>
            {/* Section 9.A: Bias Map / Source Framing Spectrum */}
            <div className="mb-8">
              <BiasFramingMap articles={topic.articles} lang={lang} />
            </div>

            {/* Section 4.D & 4.E: Source-by-Source Comparison */}
            <div className="mb-8">
              <SourceComparisonTable articles={topic.articles} lang={lang} />
            </div>

            {/* Section 9.C: Missing Voices (Who was not heard) */}
            {topic.missing_voices && topic.missing_voices.length > 0 && (
              <div className="mb-8">
                <MissingVoices missingVoices={topic.missing_voices} lang={lang} />
              </div>
            )}

            {/* Section 4.G: General Coverage Gaps */}
            {topic.coverage_gaps?.length > 0 && (
              <div className="mb-8">
                <CoverageGaps gaps={topic.coverage_gaps} lang={lang} />
              </div>
            )}

            {/* Section 4.H: Timeline of Coverage Across Outlets */}
            {topic.timeline?.length > 0 && (
              <div className="mb-8">
                <TimelineView 
                  timeline={topic.timeline} 
                  lang={lang} 
                  publishedAt={topic.published_at || topic.created_at} 
                />
              </div>
            )}

            {/* Section 5 & 10: Public-Interest & Accountability Questions */}
            {topic.public_interest_questions && topic.public_interest_questions.length > 0 && (
              <div className="mb-8">
                <PublicInterestQuestions questions={topic.public_interest_questions} lang={lang} />
              </div>
            )}
          </>
        )}

      </main>

      <Footer lang={lang} />
    </div>
  );
}
