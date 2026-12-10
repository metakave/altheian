"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  fetchTopics, 
  TopicCard 
} from "@/lib/api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LiveNewspaperRadar from "@/components/LiveNewspaperRadar";
import LeaningMeter from "@/components/LeaningMeter";
import { 
  ArrowRight, 
  Layers, 
  AlertTriangle, 
  CheckCircle, 
  Search, 
  Sparkles,
  ShieldCheck,
  Building2,
  TrendingUp,
  Scale,
  MapPin
} from "lucide-react";

export default function HomePage() {
  const [lang, setLang] = useState<"en" | "bn" | "bilingual">("bilingual");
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

  const seenHeadlines = new Set<string>();
  const filteredTopics = topics.filter((t) => {
    const q = searchQuery.toLowerCase();
    const matches = (
      t.neutral_headline_en.toLowerCase().includes(q) ||
      t.neutral_headline_bn.toLowerCase().includes(q) ||
      t.outlets.some((o) => o.toLowerCase().includes(q))
    );
    if (!matches) return false;

    // Strict deduplication: prevent any identical headline or topic from showing twice
    const normKey = (t.neutral_headline_en || "").trim().toLowerCase();
    if (normKey && seenHeadlines.has(normKey)) {
      return false;
    }
    if (normKey) {
      seenHeadlines.add(normKey);
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-stone-900 flex flex-col font-sans transition-colors">
      <Navbar lang={lang} setLang={setLang} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
          <div className="flex justify-center mb-5">
            <Image
              src="/logo-badge.png"
              alt="Altheian News Comparison Engine"
              width={180}
              height={65}
              className="h-10 sm:h-12 w-auto object-contain rounded-2xl shadow-xs hover:scale-105 transition-transform"
              priority
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ede6da] border border-[#ded5c5] text-stone-800 text-xs font-semibold mb-5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-800" />
            <span>
              {lang === "bn" ? "দলীয় প্রচার নয় • বস্তুনিষ্ঠ তুলনা" : "News Intelligence for Bangladesh"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight text-stone-900 leading-tight mb-4">
            {lang === "bn" ? (
              <>দলীয় প্রভাবমুক্ত <span className="text-emerald-800 italic underline decoration-emerald-700/40">সংবাদ তুলনা</span> ও তথ্য যাচাই</>
            ) : (
              <>Understand Bangladesh News <br className="hidden sm:inline" />
              <span className="text-emerald-800 italic underline decoration-emerald-700/40">Beyond Partisan Framing</span></>
            )}
          </h1>

          <p className="text-base sm:text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed font-sans">
            {lang === "bn" 
              ? "একাধিক পত্রিকার ভিড় এড়িয়ে এক জায়গায় দেখুন ঘটনা কী ঘটেছিল, কে কী বয়ান দিল, কোথায় অমিল রয়েছে এবং কোন তথ্যগুলো অনুচ্চারিত থেকে গেল।"
              : "Altheian analyzes reporting across multiple Bangladeshi outlets, compares ideological framing, flags factual discrepancies, and separates verified facts from claims."
            }
          </p>

          {/* Core Feature Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 text-left">
            <div className="bg-[#ffffff] p-4 sm:p-5 rounded-2xl border border-[#e5dcce] shadow-xs flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-900 border border-emerald-200 shrink-0">
                <CheckCircle className="w-5 h-5 text-emerald-800" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-[15px] sm:text-[16px] text-stone-900">
                  {lang === "bn" ? "প্রমাণ বাক্স (Evidence Box)" : "Evidence-First"}
                </h4>
                <p className="text-[13px] sm:text-[13.5px] text-stone-600 mt-1 font-sans leading-snug">
                  {lang === "bn" ? "নিশ্চিত তথ্য বনাম দাবিকৃত বক্তব্য" : "Known facts clearly separated from claims"}
                </p>
              </div>
            </div>

            <div className="bg-[#ffffff] p-4 sm:p-5 rounded-2xl border border-[#e5dcce] shadow-xs flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-amber-100 text-amber-900 border border-amber-200 shrink-0">
                <AlertTriangle className="w-5 h-5 text-amber-800" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-[15px] sm:text-[16px] text-stone-900">
                  {lang === "bn" ? "অসঙ্গতি শনাক্তকরণ" : "Discrepancy Matrix"}
                </h4>
                <p className="text-[13px] sm:text-[13.5px] text-stone-600 mt-1 font-sans leading-snug">
                  {lang === "bn" ? "সংখ্যা ও তথ্যের বিরোধ চিহ্নিতকরণ" : "Highlights conflicting numbers & timelines"}
                </p>
              </div>
            </div>

            <div className="bg-[#ffffff] p-4 sm:p-5 rounded-2xl border border-[#e5dcce] shadow-xs flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-[#f0eae0] text-stone-800 border border-[#ded5c5] shrink-0">
                <Layers className="w-5 h-5 text-stone-700" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-[15px] sm:text-[16px] text-stone-900">
                  {lang === "bn" ? "অনুপস্থিত কণ্ঠ" : "Coverage Gaps"}
                </h4>
                <p className="text-[13px] sm:text-[13.5px] text-stone-600 mt-1 font-sans leading-snug">
                  {lang === "bn" ? "কী তথ্য এড়িয়ে যাওয়া হয়েছে" : "Flags omitted stakeholder scrutiny"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Live Multi-Source Newspaper Radar */}
        <LiveNewspaperRadar lang={lang} />

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-[#ded5c5]">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
            {[
              { id: "all", label_en: "All Topics", label_bn: "সব সংবাদ", icon: Layers },
              { id: "politics", label_en: "Politics", label_bn: "রাজনীতি", icon: Scale },
              { id: "economy", label_en: "Economy", label_bn: "অর্থনীতি", icon: TrendingUp },
              { id: "local", label_en: "Local", label_bn: "স্থানীয় ও অপরাধ", icon: MapPin },
              { id: "foreign_affairs", label_en: "Foreign Affairs", label_bn: "কূটনীতি", icon: Building2 },
            ].map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-all ${
                    selectedCategory === cat.id
                      ? "bg-stone-900 text-[#f7f4ee] shadow-xs"
                      : "bg-[#ffffff] text-stone-700 border border-[#ded5c5] hover:bg-[#ede6da]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{lang === "bn" ? cat.label_bn : cat.label_en}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-stone-400" />
            <input
              type="text"
              placeholder={lang === "bn" ? "সংবাদ বা পত্রিকা খুঁজুন..." : "Filter topics or outlets..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 rounded-xl bg-[#ffffff] border border-[#ded5c5] text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 shadow-2xs"
            />
          </div>

        </div>

        {/* Topics Grid */}
        {loading ? (
          <div className="py-20 text-center text-stone-500 text-sm">
            {lang === "bn" ? "তথ্য লোড হচ্ছে..." : "Loading comparative topics..."}
          </div>
        ) : filteredTopics.length === 0 ? (
          <div className="py-16 text-center text-stone-500 text-sm">
            {lang === "bn" ? "কোনো সংবাদ পাওয়া যায়নি।" : "No topics matched your search."}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTopics.map((topic) => (
              <article
                key={topic.id}
                className="rounded-2xl border border-[#e5dcce] bg-[#ffffff] p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#cbbfac] transition-all group"
              >
                <div>
                  {/* Category & Status */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#f2ece0] text-stone-700 border border-[#ded5c5]">
                      {topic.category.replace("_", " ")}
                    </span>
                    
                    {topic.is_featured && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                        {lang === "bn" ? "প্রধান সংবাদ" : "Featured"}
                      </span>
                    )}
                  </div>

                  {/* Neutral Headline */}
                  <h2 className="text-xl font-serif font-bold text-stone-900 leading-snug group-hover:text-emerald-800 transition-colors mb-2">
                    <Link href={`/topic/${topic.slug}`}>
                      {lang === "bn" ? <span className="text-[22px] leading-snug">{topic.neutral_headline_bn}</span> : topic.neutral_headline_en}
                    </Link>
                  </h2>

                  {lang === "bilingual" && (
                    <p className="text-[14.5px] text-stone-600 mb-3 line-clamp-2 font-medium leading-relaxed">
                      {topic.neutral_headline_bn}
                    </p>
                  )}

                  {/* Neutral Summary */}
                  <p className={`line-clamp-3 mb-5 leading-relaxed font-sans text-stone-700 ${lang === "bn" ? "text-[16px]" : "text-sm"}`}>
                    {lang === "bn" ? topic.neutral_summary_bn : topic.neutral_summary_en}
                  </p>

                  {/* Political leaning meter */}
                  <LeaningMeter leaning={topic.leaning} lang={lang} />

                  {/* Outlets involved badges */}
                  <div className="mb-4">
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1.5">
                      {lang === "bn" ? "তুলনাকৃত গণমাধ্যম:" : "Sources Compared:"}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {topic.outlets?.map((outlet, oIdx) => (
                        <span 
                          key={oIdx} 
                          className="text-[11px] px-2 py-0.5 rounded bg-[#f2ece0] text-stone-800 border border-[#e5dcce] font-medium"
                        >
                          {outlet}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Badges & CTA */}
                <div className="pt-4 border-t border-[#ded5c5] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {topic.discrepancy_count > 0 && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-900 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded-md">
                        <AlertTriangle className="w-3 h-3 text-amber-700" />
                        {topic.discrepancy_count} {lang === "bn" ? "অসঙ্গতি" : "Discrepancies"}
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/topic/${topic.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>{lang === "bn" ? "পূর্ণাঙ্গ বিশ্লেষণ দেখুন" : "View Comparison"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Methodology & Non-Negotiable Standards */}
        <section id="methodology" className="mt-20 pt-12 border-t border-[#ded5c5]">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <ShieldCheck className="w-8 h-8 text-emerald-800 mx-auto mb-3" />
            <h3 className="text-2xl font-serif font-bold text-stone-900">
              {lang === "bn" ? "আলথিয়ানের নিরপেক্ষতার মূলনীতি" : "Altheian Neutrality & Editorial Standards"}
            </h3>
            <p className="text-sm text-stone-600 mt-2 font-sans">
              {lang === "bn" 
                ? "আমাদের অ্যালগরিদম ও সাংবাদিক দল এই অলঙ্ঘনীয় নিয়মনীতি মেনে চলে" 
                : "Non-negotiable criteria governing our AI comparative engine and human editors"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#ffffff] border border-[#e5dcce] shadow-xs">
              <h4 className="font-serif font-bold text-[15.5px] text-stone-900 mb-2">
                {lang === "bn" ? "১. দলীয় প্রশংসা বা আক্রমণ বর্জন" : "1. No Partisan Sloganeering"}
              </h4>
              <p className="text-[13.5px] text-stone-600 leading-relaxed font-sans">
                {lang === "bn" 
                  ? "কোনো সরকার, রাজনৈতিক দল বা নেতার প্রশংসামূলক বা মর্যাদাহানিকর বিশেষণ বর্জন করা হয়।" 
                  : "We ban promotional or inflammatory language. Focus remains on facts, public money, and policy consequences."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#ffffff] border border-[#e5dcce] shadow-xs">
              <h4 className="font-serif font-bold text-[15.5px] text-stone-900 mb-2">
                {lang === "bn" ? "২. তথ্য বনাম দাবির পৃথকীকরণ" : "2. Facts Separated From Claims"}
              </h4>
              <p className="text-[13.5px] text-stone-600 leading-relaxed font-sans">
                {lang === "bn" 
                  ? "কর্মকর্তা বা প্রতিষ্ঠানের দাবিকে তথ্য হিসেবে উপস্থাপন না করে স্পষ্ট সূত্রে উল্লেখ করা হয়।" 
                  : "Official statements are labeled as claims until independently corroborated or audited."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#ffffff] border border-[#e5dcce] shadow-xs">
              <h4 className="font-serif font-bold text-[15.5px] text-stone-900 mb-2">
                {lang === "bn" ? "৩. অনুচ্চারিত প্রশ্ন অনুসন্ধান" : "3. Identifying Coverage Gaps"}
              </h4>
              <p className="text-[13.5px] text-stone-600 leading-relaxed font-sans">
                {lang === "bn" 
                  ? "আর্থিক স্বচ্ছতা, সংসদীয় জবাবদিহি ও ভুক্তভোগী মানুষের মতামত বাদ পড়লে তা চিহ্নিত করা হয়।" 
                  : "The model uncovers missing accountability questions, environmental scrutiny, and missing stakeholder voices."}
              </p>
            </div>
          </div>
        </section>

      </main>

      <Footer lang={lang} />
    </div>
  );
}
