"use client";

import { useState, useEffect, useMemo, use } from "react";
import Link from "next/link";
import { fetchTopicBySlug, fetchTopics, Topic, TopicCard } from "@/lib/api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EvidenceBox from "@/components/EvidenceBox";
import DiscrepancyMatrix from "@/components/DiscrepancyMatrix";
import SourceComparisonTable from "@/components/SourceComparisonTable";
import TransparentSourceList from "@/components/TransparentSourceList";
import LeaningBar from "@/components/LeaningBar";
import MissingVoices from "@/components/MissingVoices";
import PublicInterestQuestions from "@/components/PublicInterestQuestions";
import CoverageGaps from "@/components/CoverageGaps";
import { classifyTendency, AXIS_META, LeaningAxis } from "@/lib/leaning";
import { formatNumber, localizeOutletName } from "@/lib/bn";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Eye,
  BookOpen,
  Sliders,
  Sparkles,
  AlertTriangle,
  Newspaper,
} from "lucide-react";

const CATEGORY_LABELS: Record<string, { en: string; bn: string }> = {
  politics: { en: "Politics", bn: "রাজনীতি" },
  economy: { en: "Economy", bn: "অর্থনীতি" },
  local: { en: "Local & Crime", bn: "স্থানীয় ও অপরাধ" },
  foreign_affairs: { en: "Foreign Affairs", bn: "কূটনীতি" },
};

function formatDateTime(raw?: string, lang: "en" | "bn" | "bilingual" = "bn") {
  if (!raw) return "";
  try {
    const d = new Date(raw);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export default function TopicDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [relatedTopics, setRelatedTopics] = useState<TopicCard[]>([]);
  const [lang, setLang] = useState<"en" | "bn" | "bilingual">("bn");
  const [viewMode, setViewMode] = useState<"reader" | "deep">("deep");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTopic() {
      setLoading(true);
      const [data, all] = await Promise.all([
        fetchTopicBySlug(resolvedParams.slug),
        fetchTopics("all"),
      ]);
      setTopic(data);
      const others = (all || []).filter((t) => t.slug !== resolvedParams.slug);
      setRelatedTopics(others.slice(0, 4));
      setLoading(false);
    }
    loadTopic();
  }, [resolvedParams.slug]);

  // Compute exact leaning breakdown from topic.articles (matches TransparentSourceList 100%)
  const breakdown = useMemo(() => {
    const groups: Record<LeaningAxis, string[]> = {
      left: [],
      center: [],
      right: [],
      untracked: [],
    };
    (topic?.articles || []).forEach((ta) => {
      const axis = classifyTendency(ta.tendency);
      const outletName = ta.article?.outlet?.name || "Outlet";
      groups[axis].push(outletName);
    });
    const total = topic?.articles?.length || 0;
    const ratedTotal = groups.left.length + groups.center.length + groups.right.length;
    return {
      groups,
      total,
      ratedTotal,
      leftPct: ratedTotal ? Math.round((groups.left.length / ratedTotal) * 100) : 0,
      centerPct: ratedTotal ? Math.round((groups.center.length / ratedTotal) * 100) : 0,
      rightPct: ratedTotal ? Math.round((groups.right.length / ratedTotal) * 100) : 0,
    };
  }, [topic]);

  const getCategoryLabel = (cat: string) => {
    const entry = CATEGORY_LABELS[cat];
    if (entry) return lang === "bn" ? entry.bn : entry.en;
    return cat.replace("_", " ");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex flex-col font-sans">
        <Navbar lang={lang} setLang={setLang} />
        <div className="flex-1 flex items-center justify-center text-sm font-semibold text-stone-700">
          {lang === "bn" ? "তুলনামূলক বিশ্লেষণ লোড হচ্ছে..." : "Loading comparative analysis..."}
        </div>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex flex-col font-sans">
        <Navbar lang={lang} setLang={setLang} />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
          <h2 className="text-xl font-serif font-bold text-stone-900">
            {lang === "bn" ? "সংবাদ পাওয়া যায়নি" : "Topic Not Found"}
          </h2>
          <p className="text-sm text-stone-600 mt-2 font-sans">
            {lang === "bn"
              ? "অনুরোধকৃত সংবাদ বিশ্লেষণটি খুঁজে পাওয়া যায়নি।"
              : "The requested news analysis could not be located."}
          </p>
          <Link
            href="/"
            className="mt-4 px-4 py-2 rounded-lg bg-[#003060] text-white text-xs font-semibold hover:opacity-90"
          >
            {lang === "bn" ? "সংবাদের তালিকায় ফিরুন" : "Return to Topics Feed"}
          </Link>
        </div>
      </div>
    );
  }

  const firstTimelineItem = topic.timeline?.[0];
  const dominantAxis: LeaningAxis =
    breakdown.ratedTotal === 0
      ? "untracked"
      : breakdown.leftPct >= breakdown.centerPct && breakdown.leftPct >= breakdown.rightPct
        ? "left"
        : breakdown.rightPct >= breakdown.centerPct && breakdown.rightPct >= breakdown.leftPct
          ? "right"
          : "center";
  const dominantPct =
    dominantAxis === "left"
      ? breakdown.leftPct
      : dominantAxis === "right"
        ? breakdown.rightPct
        : dominantAxis === "center"
          ? breakdown.centerPct
          : 0;

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-stone-900 flex flex-col font-sans transition-colors">
      <Navbar lang={lang} setLang={setLang} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        {/* Top Back Navigation & Reader/Deep Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-800 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lang === "bn" ? "সংবাদের তালিকায় ফিরুন" : "Back to Topics"}</span>
          </Link>

          <div className="flex items-center gap-1 bg-[#ffffff] p-1 rounded-lg border border-[#ded5c5] text-xs">
            <button
              onClick={() => setViewMode("reader")}
              className={`px-3 py-1 rounded-md font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === "reader"
                  ? "bg-emerald-50 text-emerald-950 border border-emerald-200"
                  : "text-stone-600 hover:bg-[#ede6da]"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "রিডার মোড" : "Reader Mode"}</span>
            </button>
            <button
              onClick={() => setViewMode("deep")}
              className={`px-3 py-1 rounded-md font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === "deep"
                  ? "bg-[#003060] text-white"
                  : "text-stone-600 hover:bg-[#ede6da]"
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "গভীর বিশ্লেষণ" : "Deep Analysis"}</span>
            </button>
          </div>
        </div>

        {/* Unified Ground News-Style 2-Column Editorial Sheet (NO Left Sidebar, NO Photos) */}
        <div className="rounded-xl border border-[#ded5c5] bg-[#ffffff] overflow-hidden">
          <div className="flex flex-col lg:flex-row items-stretch">
            {/* MAIN ARTICLE COLUMN (~68%) */}
            <div className="flex-1 min-w-0 p-6 sm:p-8 lg:p-10 space-y-8">
              {/* Article Header Block */}
              <header className="pb-6 border-b border-[#ded5c5]">
                {/* Kicker / freshness meta row */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500 font-medium mb-3">
                  <span className="font-bold uppercase tracking-wider text-emerald-800 whitespace-nowrap">
                    {getCategoryLabel(topic.category)}
                  </span>
                  <span className="hidden sm:inline" aria-hidden="true">•</span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    {lang === "bn" ? "প্রকাশ:" : "Published"}{" "}
                    {formatDateTime(topic.published_at || topic.created_at, lang)}
                  </span>
                  {topic.updated_at && topic.updated_at !== topic.published_at && (
                    <>
                      <span className="hidden sm:inline" aria-hidden="true">•</span>
                      <span className="whitespace-nowrap">
                        {lang === "bn" ? "আপডেট:" : "Updated"}{" "}
                        {formatDateTime(topic.updated_at, lang)}
                      </span>
                    </>
                  )}
                  <span className="hidden sm:inline" aria-hidden="true">•</span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <Eye className="w-3.5 h-3.5 shrink-0" />
                    {formatNumber(topic.view_count, lang)} {lang === "bn" ? "পাঠক" : "reads"}
                  </span>
                </div>

                {/* Headline */}
                <h1 className="text-2xl sm:text-[36px] font-serif font-extrabold text-stone-900 leading-[1.15] tracking-tight mb-3">
                  {lang === "bn" ? topic.neutral_headline_bn : topic.neutral_headline_en}
                </h1>

                {lang === "bilingual" && (
                  <p className="text-lg font-serif font-semibold text-stone-600 leading-snug mb-4">
                    {topic.neutral_headline_bn}
                  </p>
                )}

                {/* Ground News-style Summary Block (flush on white canvas, clean bullet takeaways) */}
                <div className="mt-5 pt-4 border-t border-[#eee8db]">
                  <p
                    className={`text-stone-800 leading-relaxed font-sans ${
                      lang === "bn" ? "text-[16.5px]" : "text-[15.5px]"
                    }`}
                  >
                    {lang === "bn" ? topic.neutral_summary_bn : topic.neutral_summary_en}
                  </p>

                  {lang === "bilingual" && (
                    <p className="text-[15px] text-stone-600 mt-2.5 leading-relaxed font-sans">
                      {topic.neutral_summary_bn}
                    </p>
                  )}

                  {/* Quick confirmed bullet takeaways */}
                  {topic.evidence_box?.known && topic.evidence_box.known.length > 0 && (
                    <ul className="mt-4 space-y-2 text-[14.5px] text-stone-800">
                      {topic.evidence_box.known.slice(0, 4).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 leading-snug">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-stone-900 shrink-0" />
                          <span>{lang === "bn" ? item.bn : item.en}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-stone-500">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                      {lang === "bn"
                        ? "আলথিয়ান নিরপেক্ষ বহু-উৎস সারসংক্ষেপ"
                        : "Altheian Multi-Source Comparative Summary"}
                    </span>
                    <span>
                      {formatNumber(breakdown.total, lang)}{" "}
                      {lang === "bn" ? "টি উৎসের ভিত্তিতে" : "sources synthesized"}
                    </span>
                  </div>
                </div>
              </header>

              {/* Source List with Ground News Underline Filter Tabs & Bias Pills */}
              <TransparentSourceList articles={topic.articles} lang={lang} />

              {/* Evidence Box: Known / Claimed / Unclear */}
              <div className="pt-4 border-t border-[#ded5c5]">
                <EvidenceBox data={topic.evidence_box} lang={lang} />
              </div>

              {/* Discrepancy Detection */}
              {topic.discrepancies?.length > 0 && (
                <div className="pt-4 border-t border-[#ded5c5]">
                  <DiscrepancyMatrix discrepancies={topic.discrepancies} lang={lang} />
                </div>
              )}

              {/* Deep Analysis Mode Sections */}
              {viewMode === "deep" && (
                <div className="space-y-8 pt-4 border-t border-[#ded5c5]">
                  <SourceComparisonTable articles={topic.articles} lang={lang} />

                  {topic.missing_voices && topic.missing_voices.length > 0 && (
                    <MissingVoices missingVoices={topic.missing_voices} lang={lang} />
                  )}

                  {topic.coverage_gaps?.length > 0 && (
                    <CoverageGaps gaps={topic.coverage_gaps} lang={lang} />
                  )}

                  {topic.public_interest_questions && topic.public_interest_questions.length > 0 && (
                    <PublicInterestQuestions questions={topic.public_interest_questions} lang={lang} />
                  )}
                </div>
              )}
            </div>

            {/* RIGHT COVERAGE DETAILS SIDEBAR (~32%) */}
            <aside className="w-full lg:w-[360px] xl:w-[380px] shrink-0 border-t lg:border-t-0 lg:border-l border-[#ded5c5] bg-[#fbf9f5]/40 p-6 sm:p-7 divide-y divide-[#ded5c5]">
              {/* 1. Coverage Details Key-Value Table (Ground News-style, NO paywalled items) */}
              <section className="pb-6">
                <h2 className="text-base font-serif font-extrabold text-stone-900 mb-3">
                  {lang === "bn" ? "কভারেজ বিবরণ" : "Coverage Details"}
                </h2>
                <dl className="space-y-2.5 text-[13px]">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-stone-600">
                      {lang === "bn" ? "মোট সংবাদ উৎস" : "Total News Sources"}
                    </dt>
                    <dd className="font-bold font-mono text-stone-900">
                      {formatNumber(breakdown.total, lang)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-stone-600">
                      {lang === "bn" ? "বাম-ঘেঁষা" : "Leaning Left"}
                    </dt>
                    <dd className="font-bold font-mono text-black">
                      {formatNumber(breakdown.groups.left.length, lang)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-stone-600">
                      {lang === "bn" ? "মধ্যপন্থী" : "Center"}
                    </dt>
                    <dd className="font-bold font-mono text-stone-800">
                      {formatNumber(breakdown.groups.center.length, lang)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-stone-600">
                      {lang === "bn" ? "ডান-ঘেঁষা" : "Leaning Right"}
                    </dt>
                    <dd className="font-bold font-mono text-[#0b82c6]">
                      {formatNumber(breakdown.groups.right.length, lang)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-stone-600">
                      {lang === "bn" ? "অশ্রেণিভুক্ত" : "Untracked"}
                    </dt>
                    <dd className="font-bold font-mono text-stone-500">
                      {formatNumber(breakdown.groups.untracked.length, lang)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#eee8db]">
                    <dt className="text-stone-600">
                      {lang === "bn" ? "চিহ্নিত অসঙ্গতি" : "Discrepancies"}
                    </dt>
                    <dd className="font-bold font-mono text-amber-800">
                      {formatNumber(topic.discrepancies?.length || 0, lang)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-stone-600">
                      {lang === "bn" ? "সর্বশেষ আপডেট" : "Last Updated"}
                    </dt>
                    <dd className="font-semibold text-stone-900">
                      {formatDateTime(topic.updated_at || topic.published_at, lang)}
                    </dd>
                  </div>
                </dl>
              </section>

              {/* 2. Bias Distribution Stacked Bar & Grouped Outlets */}
              <section className="py-6">
                <h2 className="text-base font-serif font-extrabold text-stone-900 mb-2">
                  {lang === "bn" ? "পক্ষপাত ও বয়ান বিন্যাস" : "Bias Distribution"}
                </h2>

                {breakdown.ratedTotal > 0 ? (
                  <>
                    <p className="text-[12.5px] text-stone-600 mb-3">
                      •{" "}
                      {lang === "bn" ? (
                        <>
                          রেটেড উৎসগুলোর মধ্যে{" "}
                          <strong className="text-stone-900">
                            {formatNumber(dominantPct, lang)}% {AXIS_META[dominantAxis].bn}
                          </strong>{" "}
                          ({formatNumber(breakdown.ratedTotal, lang)} টি রেটেড উৎস)
                        </>
                      ) : (
                        <>
                          <strong className="text-stone-900">
                            {dominantPct}% of rated sources
                          </strong>{" "}
                          lean {AXIS_META[dominantAxis].en.replace("Lean ", "")} (
                          {breakdown.ratedTotal} rated)
                        </>
                      )}
                    </p>

                    <div className="flex h-6 w-full overflow-hidden rounded-[4px] gap-[1.5px] bg-white/80 font-bold text-[10.5px] mb-4">
                      {breakdown.leftPct > 0 && (
                        <div
                          className="flex items-center justify-center bg-[#003060] text-white truncate px-1"
                          style={{ width: `${breakdown.leftPct}%` }}
                        >
                          {breakdown.leftPct >= 16
                            ? `${lang === "bn" ? "বাম" : "L"} ${formatNumber(breakdown.leftPct, lang)}%`
                            : ""}
                        </div>
                      )}
                      {breakdown.centerPct > 0 && (
                        <div
                          className="flex items-center justify-center bg-[#fef08a] text-black truncate px-1"
                          style={{ width: `${breakdown.centerPct}%` }}
                        >
                          {breakdown.centerPct >= 16
                            ? `${lang === "bn" ? "মধ্য" : "C"} ${formatNumber(breakdown.centerPct, lang)}%`
                            : ""}
                        </div>
                      )}
                      {breakdown.rightPct > 0 && (
                        <div
                          className="flex items-center justify-center bg-[#bae6fd] text-[#002040] truncate px-1"
                          style={{ width: `${breakdown.rightPct}%` }}
                        >
                          {breakdown.rightPct >= 16
                            ? `${lang === "bn" ? "ডান" : "R"} ${formatNumber(breakdown.rightPct, lang)}%`
                            : ""}
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <p className="text-[12.5px] text-stone-600 mb-3">
                    {lang === "bn"
                      ? "এই প্রতিবেদনে থাকা উৎসগুলো মূলত বিশ্লেষণমূলক বা সরকারি-সূত্র-নির্ভর (অশ্রেণিভুক্ত)।"
                      : "Sources in this story are primarily analytical or wire reports (untracked on the L/C/R axis)."}
                  </p>
                )}

                {/* Grouped outlet badges by axis */}
                <div className="space-y-3">
                  {(["left", "center", "right", "untracked"] as LeaningAxis[]).map((axis) => {
                    const list = breakdown.groups[axis];
                    if (list.length === 0) return null;
                    return (
                      <div key={axis}>
                        <div className="text-[10.5px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                          {lang === "bn" ? AXIS_META[axis].bn : AXIS_META[axis].en} (
                          {formatNumber(list.length, lang)})
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {list.map((outlet, i) => (
                            <span
                              key={`${axis}-${i}`}
                              className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#0b82c6] border border-[#096da6] text-white"
                            >
                              {localizeOutletName(outlet, lang)}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 3. Blindspot Callout (Only shown when blind_spot is present) */}
              {topic.leaning?.blind_spot && (
                <section className="py-6">
                  <div
                    className={`rounded-lg p-1.5 ${
                      topic.leaning.blind_spot === "left" ? "bg-[#003060]" : "bg-[#bae6fd]"
                    }`}
                  >
                    <div className="rounded-md bg-white p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-stone-900 mb-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        <span>
                          {lang === "bn" ? "ব্লাইন্ড স্পট সতর্কতা" : "Blindspot Alert"}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {topic.leaning.blind_spot === "left"
                          ? lang === "bn"
                            ? "এই ঘটনায় বাম-ঘেঁষা কোনো গণমাধ্যমের প্রতিবেদন পাওয়া যায়নি।"
                            : "No Left-leaning coverage was found for this story."
                          : lang === "bn"
                            ? "এই ঘটনায় ডান-ঘেঁষা কোনো গণমাধ্যমের প্রতিবেদন পাওয়া যায়নি।"
                            : "No Right-leaning coverage was found for this story."}
                      </p>
                    </div>
                  </div>
                </section>
              )}

              {/* 4. First Reported & Compact Timeline */}
              {topic.timeline && topic.timeline.length > 0 && (
                <section className="py-6">
                  <h2 className="text-base font-serif font-extrabold text-stone-900 mb-2">
                    {lang === "bn" ? "সংবাদ প্রবাহ ও সময়রেখা" : "Reporting Timeline"}
                  </h2>
                  {firstTimelineItem && (
                    <p className="text-[12.5px] text-stone-700 leading-relaxed mb-3">
                      <strong>{localizeOutletName(firstTimelineItem.outlet, lang)}</strong>{" "}
                      {lang === "bn" ? "প্রথম প্রতিবেদন প্রকাশ করে" : "first reported at"}{" "}
                      <span className="font-mono text-xs">{firstTimelineItem.time}</span>.
                    </p>
                  )}
                  <ol className="space-y-2.5 border-l-2 border-[#ded5c5] pl-3 ml-1">
                    {topic.timeline.map((ev, idx) => (
                      <li key={idx} className="text-[12px] leading-snug">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-stone-500">
                          <span>{ev.time}</span>
                          <span>•</span>
                          <span className="font-sans font-bold text-stone-800">
                            {localizeOutletName(ev.outlet, lang)}
                          </span>
                        </div>
                        <p className="text-stone-700 mt-0.5 line-clamp-2">{ev.headline}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {/* 5. Related Stories ("More stories like this", NO photos) */}
              {relatedTopics.length > 0 && (
                <section className="pt-6">
                  <h2 className="text-base font-serif font-extrabold text-stone-900 mb-3 flex items-center gap-1.5">
                    <Newspaper className="w-4 h-4 text-emerald-800" />
                    <span>{lang === "bn" ? "আরও তুলনামূলক সংবাদ" : "More Stories Like This"}</span>
                  </h2>
                  <div className="divide-y divide-[#eee8db]">
                    {relatedTopics.map((rel) => (
                      <article key={rel.id} className="py-3 first:pt-0 last:pb-0 group">
                        <div className="text-[10.5px] font-semibold text-stone-500 uppercase tracking-wider mb-1">
                          {getCategoryLabel(rel.category)}
                        </div>
                        <Link
                          href={`/topic/${rel.slug}`}
                          className="block text-[13.5px] font-serif font-extrabold text-stone-900 leading-snug group-hover:underline line-clamp-2 mb-2"
                        >
                          {lang === "bn" ? rel.neutral_headline_bn : rel.neutral_headline_en}
                        </Link>
                        <LeaningBar
                          leaning={rel.leaning}
                          sourceCount={rel.source_count || rel.outlets?.length || 0}
                          lang={lang}
                          variant="compact"
                        />
                      </article>
                    ))}
                  </div>
                  <Link
                    href="/"
                    className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-[#ded5c5] bg-white text-xs font-bold text-stone-800 hover:bg-[#ede6da] transition-colors"
                  >
                    <span>{lang === "bn" ? "সব সংবাদ দেখুন" : "View All Stories"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </section>
              )}
            </aside>
          </div>
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
