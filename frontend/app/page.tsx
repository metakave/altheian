"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { fetchTopics, TopicCard } from "@/lib/api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LiveNewspaperRadar from "@/components/LiveNewspaperRadar";
import LeaningBar from "@/components/LeaningBar";
import { formatNumber, localizeOutletName } from "@/lib/bn";
import { renderStyledHeadline } from "@/lib/headline";
import {
  ArrowRight,
  Layers,
  AlertTriangle,
  Search,
  ShieldCheck,
  Building2,
  TrendingUp,
  Scale,
  MapPin,
  Clock,
  Eye,
  Plus,
} from "lucide-react";

const CATEGORY_LABELS: Record<string, { en: string; bn: string }> = {
  all: { en: "All Topics", bn: "সব সংবাদ" },
  politics: { en: "Politics", bn: "রাজনীতি" },
  economy: { en: "Economy", bn: "অর্থনীতি" },
  local: { en: "Local & Crime", bn: "স্থানীয় ও অপরাধ" },
  foreign_affairs: { en: "Foreign Affairs", bn: "কূটনীতি" },
};

function formatDate(raw?: string, lang: "en" | "bn" | "bilingual" = "en") {
  if (!raw) return "";
  try {
    const d = new Date(raw);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export default function HomePage() {
  const [lang, setLang] = useState<"en" | "bn" | "bilingual">("bn");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [topics, setTopics] = useState<TopicCard[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const data = await fetchTopics(selectedCategory);
      setTopics(data);
      setLoading(false);
    }
    loadData();
  }, [selectedCategory]);

  // Strict deduplication: prevent any identical slug, EN headline, or BN headline from showing twice
  const filteredTopics = useMemo(() => {
    const seenSlugs = new Set<string>();
    const seenEn = new Set<string>();
    const seenBn = new Set<string>();
    const q = searchQuery.toLowerCase();
    const norm = (s?: string) => (s || "").toLowerCase().replace(/[^\w\u0980-\u09FF]+/g, " ").trim();

    return topics.filter((t) => {
      const matches =
        t.neutral_headline_en.toLowerCase().includes(q) ||
        t.neutral_headline_bn.toLowerCase().includes(q) ||
        t.outlets.some((o) => o.toLowerCase().includes(q));
      if (!matches) return false;

      if (t.slug && seenSlugs.has(t.slug)) return false;
      const keyEn = norm(t.neutral_headline_en);
      const keyBn = norm(t.neutral_headline_bn);
      if (keyEn && seenEn.has(keyEn)) return false;
      if (keyBn && seenBn.has(keyBn)) return false;

      if (t.slug) seenSlugs.add(t.slug);
      if (keyEn) seenEn.add(keyEn);
      if (keyBn) seenBn.add(keyBn);
      return true;
    });
  }, [topics, searchQuery]);

  // Aggregate metrics for top strip & briefing card
  const stats = useMemo(() => {
    const uniqueOutlets = new Set<string>();
    let totalDiscrepancies = 0;
    filteredTopics.forEach((t) => {
      t.outlets?.forEach((o) => uniqueOutlets.add(o));
      totalDiscrepancies += t.discrepancy_count || 0;
    });
    return {
      topicCount: filteredTopics.length,
      outletCount: uniqueOutlets.size,
      discrepancyCount: totalDiscrepancies,
    };
  }, [filteredTopics]);

  // Assign stories into Ground News-inspired editorial zones (zero duplicates across main flow)
  const leadTopic = filteredTopics[0] || null;
  const centerStreamTopics = filteredTopics.slice(1);
  const topStackTopics = filteredTopics.slice(0, 4);
  const briefingMoreTopics = filteredTopics.slice(1, 5);

  // Blindspot / high-discrepancy spotlight stories for right column
  const blindspotTopics = useMemo(() => {
    const withBlindspot = filteredTopics.filter((t) => t.leaning?.blind_spot);
    if (withBlindspot.length >= 2) return withBlindspot.slice(0, 2);
    const byDiscrepancy = [...filteredTopics].sort(
      (a, b) => (b.discrepancy_count || 0) - (a.discrepancy_count || 0)
    );
    const merged: TopicCard[] = [];
    for (const item of [...withBlindspot, ...byDiscrepancy]) {
      if (!merged.some((m) => m.id === item.id)) merged.push(item);
      if (merged.length >= 2) break;
    }
    return merged;
  }, [filteredTopics]);

  const getCategoryLabel = (cat: string) => {
    const entry = CATEGORY_LABELS[cat];
    if (entry) return lang === "bn" ? entry.bn : entry.en;
    return cat.replace("_", " ");
  };

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-stone-900 flex flex-col font-sans transition-colors">
      <Navbar lang={lang} setLang={setLang} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        {/* Top Editorial Banner (No Photos, No Left Sidebar) */}
        <section className="rounded-lg border border-[#ded5c5] bg-[#ffffff] mb-6 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Crisp Value Proposition */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 self-start px-2.5 py-1 rounded bg-[#ede6da] border border-[#ded5c5] text-stone-800 text-[11px] font-bold uppercase tracking-wider mb-3">
                <span>
                  {lang === "bn"
                    ? "দলীয় প্রচার নয় • বস্তুনিষ্ঠ তুলনা"
                    : "News Intelligence for Bangladesh"}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-tight text-stone-900 leading-[1.12] mb-3">
                {lang === "bn" ? (
                  <>
                    দলীয় প্রভাবমুক্ত{" "}
                    <span className="text-[#0b82c6]">সংবাদ তুলনা</span> ও তথ্য যাচাই
                  </>
                ) : (
                  <>
                    See every angle of{" "}
                    <span className="text-[#0b82c6]">Bangladesh news</span>
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-[15px] text-stone-600 max-w-xl leading-relaxed mb-5">
                {lang === "bn"
                  ? "একাধিক পত্রিকার ভিড় এড়িয়ে এক জায়গায় দেখুন ঘটনা কী ঘটেছিল, কে কী বয়ান দিল, কোথায় অমিল রয়েছে এবং কোন তথ্যগুলো অনুচ্চারিত থেকে গেল।"
                  : "Altheian compares reporting across Bangladeshi newsrooms, flags factual discrepancies, separates verified facts from claims, and highlights missing voices."}
              </p>

              {/* Inline Editorial Stats Strip */}
              <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 pt-4 border-t border-[#ded5c5] text-xs font-medium text-stone-600">
                <span className="whitespace-nowrap">
                  <strong className="text-stone-900 font-bold">{formatNumber(stats.topicCount, lang)}</strong>{" "}
                  {lang === "bn" ? "টি তুলনামূলক প্রতিবেদন" : "analyzed stories"}
                </span>
                <span className="hidden sm:inline text-stone-300" aria-hidden="true">•</span>
                <span className="whitespace-nowrap">
                  <strong className="text-stone-900 font-bold">{formatNumber(stats.outletCount, lang)}</strong>{" "}
                  {lang === "bn" ? "টি গণমাধ্যম" : "outlets tracked"}
                </span>
                <span className="hidden sm:inline text-stone-300" aria-hidden="true">•</span>
                <span className="whitespace-nowrap">
                  <strong className="text-stone-900 font-bold">{formatNumber(stats.discrepancyCount, lang)}</strong>{" "}
                  {lang === "bn" ? "টি চিহ্নিত অসঙ্গতি" : "discrepancies flagged"}
                </span>
              </div>
            </div>

            {/* Right: Inset Multi-Source Comparison Preview Box (Ground News-style, zero photos) */}
            <div className="lg:col-span-5 bg-[#fbf9f5] border-t lg:border-t-0 lg:border-l border-[#ded5c5] p-5 sm:p-6 flex flex-col justify-between">
              {leadTopic ? (
                <div className="rounded-lg border border-[#ded5c5] bg-[#ffffff] p-4 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-[#ded5c5]">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                        {lang === "bn" ? "শীর্ষ তুলনামূলক চিত্র" : "Multi-Source Snapshot"}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200">
                        {getCategoryLabel(leadTopic.category)}
                      </span>
                    </div>

                    <div className="space-y-2.5 mb-4">
                      {(leadTopic.outlets?.length ? leadTopic.outlets.slice(0, 3) : ["Multiple Outlets"]).map(
                        (outlet, idx) => {
                          const displayOutlet = localizeOutletName(outlet, lang);
                          return (
                            <div
                              key={`${outlet}-${idx}`}
                              className="flex items-start gap-2.5 pb-2.5 border-b border-[#eee8db] last:border-b-0 last:pb-0"
                            >
                              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#ede6da] text-[10px] font-bold text-stone-800 border border-[#ded5c5]">
                                {displayOutlet.charAt(0).toUpperCase()}
                              </span>
                              <div className="min-w-0">
                                <div className="text-[11px] font-bold text-stone-800 truncate">
                                  {displayOutlet}
                                </div>
                                <div className="text-[11.5px] text-stone-600 line-clamp-1">
                                  {lang === "bn"
                                    ? "এই ঘটনার তুলনামূলক বিশ্লেষণে অন্তর্ভুক্ত"
                                    : `Included in ${getCategoryLabel(leadTopic.category).toLowerCase()} comparison`}
                                </div>
                              </div>
                            </div>
                          );
                        }
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#ded5c5]">
                    <LeaningBar
                      leaning={leadTopic.leaning}
                      sourceCount={leadTopic.source_count || leadTopic.outlets?.length || 0}
                      lang={lang}
                      variant="callout"
                    />
                    <div className="mt-2.5 flex items-center justify-end">
                      <Link
                        href={`/topic/${leadTopic.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline"
                      >
                        <span>{lang === "bn" ? "তুলনা দেখুন" : "Read comparison"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-xs text-stone-500 py-8">
                  {lang === "bn" ? "সংবাদ লোড হচ্ছে..." : "Loading comparison snapshot..."}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Category Tabs & Search Toolbar (Replaces Left Sidebar Navigation) */}
        <section className="rounded-lg border border-[#ded5c5] bg-[#ffffff] px-4 py-3 mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {[
              { id: "all", icon: Layers },
              { id: "politics", icon: Scale },
              { id: "economy", icon: TrendingUp },
              { id: "local", icon: MapPin },
              { id: "foreign_affairs", icon: Building2 },
            ].map((cat) => {
              const Icon = cat.icon;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer border ${
                    active
                      ? "bg-[#003060] text-white border-[#003060]"
                      : "bg-transparent text-stone-700 border-transparent hover:bg-[#ede6da]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{getCategoryLabel(cat.id)}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-stone-400" />
            <input
              id="topic-search"
              name="topic-search"
              type="text"
              placeholder={lang === "bn" ? "সংবাদ বা পত্রিকা খুঁজুন..." : "Filter topics or outlets..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-md bg-[#fbf9f5] border border-[#ded5c5] text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
            />
          </div>
        </section>

        {/* Primary 3-Column Ground News-Style Editorial Sheet (NO Left Sidebar, NO Photos) */}
        <section className="rounded-lg border border-[#ded5c5] bg-[#ffffff] overflow-hidden mb-10">
          {loading ? (
            <div className="py-24 text-center text-stone-500 text-sm">
              {lang === "bn" ? "তথ্য লোড হচ্ছে..." : "Loading comparative topics..."}
            </div>
          ) : filteredTopics.length === 0 ? (
            <div className="py-20 text-center text-stone-500 text-sm">
              {lang === "bn" ? "কোনো সংবাদ পাওয়া যায়নি।" : "No topics matched your search."}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* LEFT COLUMN: Daily Briefing + Top Stories Stack */}
              <aside className="lg:col-span-3 p-5 border-b lg:border-b-0 lg:border-r border-[#ded5c5] flex flex-col gap-7 bg-[#fbf9f5]/40">
                {/* Daily Briefing Box */}
                <div>
                  <h2 className="text-lg font-serif font-extrabold text-stone-900 tracking-tight mb-1">
                    {lang === "bn" ? "আজকের সংক্ষেপ" : "Daily Briefing"}
                  </h2>
                  <p className="text-[11px] font-medium text-stone-500 mb-3 pb-2.5 border-b border-[#ded5c5]">
                    {formatNumber(stats.topicCount, lang)} {lang === "bn" ? "টি সংবাদ" : "stories"} •{" "}
                    {formatNumber(stats.outletCount, lang)} {lang === "bn" ? "টি উৎস" : "outlets"} •{" "}
                    {formatNumber(stats.discrepancyCount, lang)} {lang === "bn" ? "টি অসঙ্গতি" : "flags"}
                  </p>

                  {leadTopic && (
                    <div className="mb-3">
                      <Link
                        href={`/topic/${leadTopic.slug}`}
                        className="block font-serif font-extrabold text-[15px] leading-snug text-black hover:underline mb-1.5"
                      >
                        {renderStyledHeadline(
                          lang === "bn"
                            ? leadTopic.neutral_headline_bn
                            : leadTopic.neutral_headline_en
                        )}
                      </Link>
                      <p className="text-[12.5px] leading-relaxed text-stone-600 line-clamp-3">
                        {lang === "bn"
                          ? leadTopic.neutral_summary_bn
                          : leadTopic.neutral_summary_en}
                      </p>
                    </div>
                  )}

                  {briefingMoreTopics.length > 0 && (
                    <div className="pt-2.5 border-t border-[#eee8db]">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                        <Plus className="w-3 h-3" />
                        {lang === "bn" ? "আরও শিরোনাম" : "More in briefing"}
                      </span>
                      <ul className="space-y-1.5">
                        {briefingMoreTopics.map((t) => (
                          <li key={`brief-${t.id}`} className="text-[12px] leading-snug">
                            <Link
                              href={`/topic/${t.slug}`}
                              className="text-black hover:text-emerald-900 underline decoration-stone-300 underline-offset-2 line-clamp-2"
                            >
                              {renderStyledHeadline(
                                lang === "bn" ? t.neutral_headline_bn : t.neutral_headline_en
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Top News Stories Compact Stack */}
                <div className="pt-5 border-t border-[#ded5c5]">
                  <h2 className="text-lg font-serif font-extrabold text-stone-900 tracking-tight mb-3">
                    {lang === "bn" ? "শীর্ষ সংবাদ" : "Top Stories"}
                  </h2>
                  <div className="divide-y divide-[#eee8db]">
                    {topStackTopics.map((topic) => (
                      <article key={`stack-${topic.id}`} className="py-3.5 first:pt-0 last:pb-0 group">
                        <Link
                          href={`/topic/${topic.slug}`}
                          className="block font-serif font-extrabold text-[15px] leading-[1.22] text-black group-hover:underline line-clamp-3 mb-2"
                        >
                          {renderStyledHeadline(
                            lang === "bn"
                              ? topic.neutral_headline_bn
                              : topic.neutral_headline_en
                          )}
                        </Link>
                        <LeaningBar
                          leaning={topic.leaning}
                          sourceCount={topic.source_count || topic.outlets?.length || 0}
                          lang={lang}
                          variant="compact"
                        />
                      </article>
                    ))}
                  </div>
                </div>
              </aside>

              {/* CENTER COLUMN: Lead Story + Photo-less Wide Story Row Stack */}
              <div className="lg:col-span-6 p-5 sm:p-6">
                {/* Dominant Lead Story Card */}
                {leadTopic && (
                  <article className="pb-6 mb-2 border-b-2 border-[#ded5c5] group">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        <span className="text-emerald-800">{getCategoryLabel(leadTopic.category)}</span>
                        <span>•</span>
                        <span>{lang === "bn" ? "প্রধান বিশ্লেষণ" : "Lead Story"}</span>
                        {leadTopic.published_at && (
                          <>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1 font-medium normal-case">
                              <Clock className="w-3 h-3" />
                              {formatDate(leadTopic.published_at, lang)}
                            </span>
                          </>
                        )}
                      </div>

                      {leadTopic.discrepancy_count > 0 && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-900 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded">
                          <AlertTriangle className="w-3 h-3 text-amber-700" />
                          {formatNumber(leadTopic.discrepancy_count, lang)}{" "}
                          {lang === "bn" ? "টি অসঙ্গতি" : "Discrepancies"}
                        </span>
                      )}
                    </div>

                    <h2 className="text-2xl sm:text-[30px] font-serif font-extrabold text-black leading-[1.14] tracking-tight mb-2.5">
                      <Link href={`/topic/${leadTopic.slug}`} className="group-hover:underline">
                        {renderStyledHeadline(
                          lang === "bn"
                            ? leadTopic.neutral_headline_bn
                            : leadTopic.neutral_headline_en
                        )}
                      </Link>
                    </h2>

                    {lang === "bilingual" && (
                      <p className="text-[15px] font-medium text-black leading-snug mb-3">
                        {renderStyledHeadline(leadTopic.neutral_headline_bn)}
                      </p>
                    )}

                    <p
                      className={`text-stone-700 leading-relaxed mb-4 line-clamp-3 ${
                        lang === "bn" ? "text-[15.5px]" : "text-[14px]"
                      }`}
                    >
                      {lang === "bn"
                        ? leadTopic.neutral_summary_bn
                        : leadTopic.neutral_summary_en}
                    </p>

                    <div className="mb-4">
                      <LeaningBar
                        leaning={leadTopic.leaning}
                        sourceCount={leadTopic.source_count || leadTopic.outlets?.length || 0}
                        lang={lang}
                        variant="lead"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {leadTopic.outlets?.map((outlet, oIdx) => (
                          <span
                            key={oIdx}
                            className="text-[11px] px-2 py-0.5 rounded bg-[#f2ece0] text-stone-800 border border-[#e5dcce] font-medium"
                          >
                            {localizeOutletName(outlet, lang)}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/topic/${leadTopic.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:underline shrink-0"
                      >
                        <span>
                          {lang === "bn" ? "পূর্ণাঙ্গ বিশ্লেষণ দেখুন" : "View Comparison"}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                )}

                {/* Stacked Photo-less Wide Story Rows */}
                <div className="divide-y divide-[#ded5c5]">
                  {centerStreamTopics.map((topic) => (
                    <article key={topic.id} className="py-5 first:pt-4 last:pb-1 group">
                      {/* Kicker row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-stone-500">
                          <span className="uppercase tracking-wider text-stone-700 font-bold">
                            {getCategoryLabel(topic.category)}
                          </span>
                          <span>·</span>
                          <span>
                            {formatNumber(topic.source_count || topic.outlets?.length || 0, lang)}{" "}
                            {lang === "bn" ? "টি উৎস" : "sources"}
                          </span>
                          {topic.published_at && (
                            <>
                              <span>·</span>
                              <span>{formatDate(topic.published_at, lang)}</span>
                            </>
                          )}
                        </div>

                        {topic.discrepancy_count > 0 && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-900 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded">
                            <AlertTriangle className="w-2.5 h-2.5 text-amber-700" />
                            {formatNumber(topic.discrepancy_count, lang)}{" "}
                            {lang === "bn" ? "টি অসঙ্গতি" : "Discrepancies"}
                          </span>
                        )}
                      </div>

                      {/* Headline */}
                      <h3 className="text-[20px] sm:text-[22px] font-serif font-extrabold text-black leading-[1.18] tracking-tight mb-1.5">
                        <Link href={`/topic/${topic.slug}`} className="group-hover:underline">
                          {renderStyledHeadline(
                            lang === "bn"
                              ? topic.neutral_headline_bn
                              : topic.neutral_headline_en
                          )}
                        </Link>
                      </h3>

                      {lang === "bilingual" && (
                        <p className="text-[14px] font-medium text-black line-clamp-1 mb-2">
                          {renderStyledHeadline(topic.neutral_headline_bn)}
                        </p>
                      )}

                      {/* Summary deck */}
                      <p
                        className={`text-stone-700 leading-relaxed line-clamp-2 mb-3.5 ${
                          lang === "bn" ? "text-[15px]" : "text-[13.5px]"
                        }`}
                      >
                        {lang === "bn"
                          ? topic.neutral_summary_bn
                          : topic.neutral_summary_en}
                      </p>

                      {/* Coverage bar + CTA row */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <LeaningBar
                          leaning={topic.leaning}
                          sourceCount={topic.source_count || topic.outlets?.length || 0}
                          lang={lang}
                          variant="compact"
                        />

                        <Link
                          href={`/topic/${topic.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline shrink-0 self-start sm:self-auto"
                        >
                          <span>{lang === "bn" ? "বিশ্লেষণ" : "Compare"}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      {/* Compact outlet pills */}
                      {topic.outlets && topic.outlets.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {topic.outlets.slice(0, 5).map((outlet, oIdx) => (
                            <span
                              key={oIdx}
                              className="text-[10.5px] px-2 py-0.5 rounded bg-[#f2ece0] text-stone-700 border border-[#e5dcce] font-medium"
                            >
                              {localizeOutletName(outlet, lang)}
                            </span>
                          ))}
                          {topic.outlets.length > 5 && (
                            <span className="text-[10.5px] px-1.5 py-0.5 text-stone-500 font-medium">
                              +{formatNumber(topic.outlets.length - 5, lang)}
                            </span>
                          )}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>

              {/* RIGHT COLUMN: Framed Blindspot Callout Cards + Neutrality Charter */}
              <aside className="lg:col-span-3 p-5 border-t lg:border-t-0 lg:border-l border-[#ded5c5] flex flex-col gap-6 bg-[#fbf9f5]/40">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-lg font-serif font-extrabold text-stone-900 tracking-tight flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-emerald-800" />
                      <span>{lang === "bn" ? "ব্লাইন্ড স্পট" : "Blindspot"}</span>
                    </h2>
                  </div>

                  <p className="text-[12px] text-stone-600 leading-relaxed mb-4">
                    {lang === "bn"
                      ? "যেসব সংবাদ একতরফাভাবে কভার হয়েছে অথবা যেখানে তথ্যের বড় অসঙ্গতি ধরা পড়েছে।"
                      : "Stories with one-sided coverage or the highest number of factual discrepancies."}
                  </p>

                  <div className="space-y-4">
                    {blindspotTopics.map((topic, idx) => {
                      const bs = topic.leaning?.blind_spot;
                      const frameClass =
                        bs === "left"
                          ? "bg-[#e05d3a]"
                          : bs === "right"
                            ? "bg-[#0b82c6]"
                            : idx % 2 === 0
                              ? "bg-[#003060]"
                              : "bg-[#0b82c6]";

                      return (
                        <div
                          key={`bs-${topic.id}`}
                          className={`rounded-lg p-1.5 ${frameClass}`}
                        >
                          <div className="rounded-md bg-[#ffffff] p-3.5">
                            <div className="flex flex-wrap items-center gap-1.5 mb-2">
                              <span
                                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded text-white ${frameClass}`}
                              >
                                {bs
                                  ? lang === "bn"
                                    ? bs === "left"
                                      ? "বাম অনুপস্থিত"
                                      : "ডান অনুপস্থিত"
                                    : `${bs === "left" ? "Left" : "Right"} Blindspot`
                                  : lang === "bn"
                                    ? "অসঙ্গতি স্পটলাইট"
                                    : "Key Discrepancy"}
                              </span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#fbf9f5] text-stone-700 border border-[#ded5c5]">
                                {formatNumber(topic.source_count || topic.outlets?.length || 0, lang)}{" "}
                                {lang === "bn" ? "টি উৎস" : "Sources"}
                              </span>
                            </div>

                            <Link
                              href={`/topic/${topic.slug}`}
                              className="block font-serif font-extrabold text-[15px] leading-snug text-black hover:underline line-clamp-3 mb-3"
                            >
                              {renderStyledHeadline(
                                lang === "bn"
                                  ? topic.neutral_headline_bn
                                  : topic.neutral_headline_en
                              )}
                            </Link>

                            <LeaningBar
                              leaning={topic.leaning}
                              sourceCount={topic.source_count || topic.outlets?.length || 0}
                              lang={lang}
                              variant="callout"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <Link
                    href="/methodology"
                    className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-[#ded5c5] bg-[#ffffff] text-xs font-bold text-stone-800 hover:bg-[#ede6da] transition-colors"
                  >
                    <span>
                      {lang === "bn" ? "আমাদের পদ্ধতি জানুন" : "How Ratings Work"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Compact Neutrality Standards Box */}
                <div className="pt-5 border-t border-[#ded5c5]">
                  <div className="flex items-center gap-2 mb-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-800 shrink-0" />
                    <h3 className="text-sm font-serif font-extrabold text-stone-900">
                      {lang === "bn" ? "নিরপেক্ষতার মূলনীতি" : "Editorial Standards"}
                    </h3>
                  </div>

                  <ul className="space-y-3 text-[12px] text-stone-600 leading-relaxed">
                    <li className="pb-2.5 border-b border-[#eee8db]">
                      <strong className="block text-stone-900 font-bold mb-0.5">
                        {lang === "bn"
                          ? "১. দলীয় প্রচার বর্জন"
                          : "1. No Partisan Sloganeering"}
                      </strong>
                      {lang === "bn"
                        ? "প্রশংসা বা আক্রমণাত্মক বিশেষণ বাদ দিয়ে মূল তথ্যে গুরুত্ব দেওয়া হয়।"
                        : "Promotional or inflammatory adjectives are stripped out."}
                    </li>
                    <li className="pb-2.5 border-b border-[#eee8db]">
                      <strong className="block text-stone-900 font-bold mb-0.5">
                        {lang === "bn"
                          ? "২. তথ্য বনাম দাবি পৃথকীকরণ"
                          : "2. Facts vs. Claims"}
                      </strong>
                      {lang === "bn"
                        ? "সরকারি বা ব্যক্তিগত দাবিকে যাচাইহীন তথ্য হিসেবে দেখানো হয় না।"
                        : "Statements are attributed as claims until independently verified."}
                    </li>
                    <li>
                      <strong className="block text-stone-900 font-bold mb-0.5">
                        {lang === "bn"
                          ? "৩. অনুচ্চারিত প্রশ্ন অনুসন্ধান"
                          : "3. Missing Voices"}
                      </strong>
                      {lang === "bn"
                        ? "বাদ পড়া জবাবদিহি ও ভুক্তভোগী মানুষের মতামত চিহ্নিত করা হয়।"
                        : "Flags omitted accountability scrutiny and stakeholder voices."}
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          )}
        </section>

        {/* Full-Width Live Multi-Source Newspaper Radar */}
        <LiveNewspaperRadar lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
