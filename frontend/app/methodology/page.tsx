"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Radar, 
  GitCompare, 
  Layers, 
  ShieldCheck, 
  Sparkles, 
  ArrowLeft, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  Scale, 
  EyeOff, 
  Database, 
  FileText, 
  Compass, 
  Search,
  SlidersHorizontal,
  Lock
} from "lucide-react";

export default function MethodologyPage() {
  const [lang, setLang] = useState<"en" | "bn" | "bilingual">("bilingual");

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#130f40] flex flex-col font-sans transition-colors">
      <Navbar lang={lang} setLang={setLang} />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-stone-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lang === "bn" ? "সংবাদের তালিকায় ফিরুন" : "Back to Topics Feed"}</span>
          </Link>
        </div>

        {/* Hero Section */}
        <section className="bg-[#ffffff] rounded-3xl border border-[#ded5c5] p-8 sm:p-12 mb-12 shadow-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 mb-4">
            <SlidersHorizontal className="w-4 h-4 text-emerald-700" />
            <span>{lang === "bn" ? "আলথিয়ানের বিশ্লেষণ পদ্ধতি ও মানদণ্ড" : "Altheian Methodology & Editorial Science"}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-stone-900 leading-tight mb-4">
            {lang === "bn" 
              ? "কীভাবে কাজ করে আলথিয়ানের সংবাদ স্ক্যানিং ও তুলনামূলক নিরীক্ষা" 
              : "How Altheian Scans, Compares, and Analyzes the News"}
          </h1>

          {lang === "bilingual" && (
            <p className="text-lg sm:text-xl font-serif font-bold text-stone-700 mb-6 leading-relaxed">
              দলীয় পক্ষপাতের ঊর্ধ্বে উঠে গণমাধ্যমের সংবাদ বিশ্লেষণ এবং প্রামাণিক সত্য উপস্থাপনের তিন-স্তর বিশিষ্ট কার্যপদ্ধতি
            </p>
          )}

          <p className="text-base sm:text-lg text-stone-700 font-medium leading-relaxed font-sans mb-6">
            {lang === "bn"
              ? "আলথিয়ান কোনো মতামত নির্মাতা বা রায় ঘোষণাকারী প্রতিষ্ঠান নয়। এটি একটি সুনির্দিষ্ট বিশ্লেষণ কাঠামো, যা প্রতিদিন বাংলাদেশের প্রধান প্রধান সংবাদপত্র ও ডিজিটাল মাধ্যমের প্রতিবেদনকে পাশাপাশি রেখে পাঠকের সামনে তুলে ধরে—কারা কী তথ্য দিল, কারা কী বাদ দিল, এবং তথ্যে কী কী অমিল রয়েছে।"
              : "Altheian is not a pundit, a clickbait aggregator, or an ideological arbiter. It is an objective analytical engine that maps real-world reporting from across Bangladesh’s journalistic ecosystem side-by-side—revealing who reported what, what perspectives were left unsaid, and where factual discrepancies lie."}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#ded5c5]">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-[#fbf9f5] border border-[#eee8db]">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 font-bold text-sm">
                ১
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-stone-900">
                  {lang === "bn" ? "বহু-উৎসীয় স্ক্যানিং" : "Multi-Source Ingestion"}
                </h4>
                <p className="text-xs text-stone-600 mt-0.5">
                  {lang === "bn" ? "সার্বক্ষণিক জাতীয় ও স্থানীয় গণমাধ্যম নজরদারি" : "Continuous scanning of major newsrooms"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-[#fbf9f5] border border-[#eee8db]">
              <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center shrink-0 font-bold text-sm">
                ২
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-stone-900">
                  {lang === "bn" ? "তুলনামূলক নিরীক্ষা" : "Cross-Source Comparison"}
                </h4>
                <p className="text-xs text-stone-600 mt-0.5">
                  {lang === "bn" ? "শিরোনাম, গুরুত্ব ও কভারেজ গ্যাপ বিশ্লেষণ" : "Headlines, slant & coverage gap detection"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-[#fbf9f5] border border-[#eee8db]">
              <div className="w-8 h-8 rounded-lg bg-stone-200 text-stone-800 flex items-center justify-center shrink-0 font-bold text-sm">
                ৩
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-stone-900">
                  {lang === "bn" ? "প্রামাণিক বিশ্লেষণ কাঠামো" : "Evidence-Based Decomposition"}
                </h4>
                <p className="text-xs text-stone-600 mt-0.5">
                  {lang === "bn" ? "তথ্য বনাম দাবি ও অসঙ্গতির ৩-স্তর বাক্স" : "3-tier evidence box & discrepancy matrix"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Step 1: The Scanning Process */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-emerald-800 text-white shadow-xs">
              <Radar className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                {lang === "bn" ? "ধাপ ১: স্বয়ংক্রিয় নজরদারি" : "Phase 1: Automated Ingestion"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                {lang === "bn" ? "১. গণমাধ্যম স্ক্যানিং কীভাবে কাজ করে" : "1. How Multi-Source News Scanning Works"}
              </h2>
            </div>
          </div>

          <div className="bg-[#ffffff] rounded-2xl border border-[#ded5c5] p-6 sm:p-8 space-y-6 shadow-xs">
            <p className="text-stone-700 leading-relaxed font-sans">
              {lang === "bn" 
                ? "আলথিয়ান কোনো নির্দিষ্ট একটি বা দুটি পত্রিকার ওপর নির্ভর করে না। আমাদের স্ক্যানিং ইঞ্জিন নিরপেক্ষভাবে বাংলাদেশের সকল প্রধান দৈনিক পত্রিকা, অনলাইন নিউজ পোর্টাল, অর্থনৈতিক গণমাধ্যম ও রাষ্ট্রীয় সংবাদ সংস্থাকে সার্বক্ষণিকভাবে নিরীক্ষণ করে।"
                : "Altheian does not rely on a curated echo chamber. Our scanning architecture continuously audits a balanced, representative cross-section of Bangladeshi media—spanning leading broadsheets, digital-native portals, business dailies, and official news agencies."}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl bg-[#fbf9f5] border border-[#ded5c5]">
                <div className="flex items-center gap-2 mb-2 text-stone-900 font-serif font-bold text-base">
                  <Database className="w-4 h-4 text-emerald-700" />
                  <h4>{lang === "bn" ? "নিরপেক্ষ ডেটা আহরণ" : "Exhaustive Metadata Capture"}</h4>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                  {lang === "bn" 
                    ? "প্রতিটি প্রতিবেদন থেকে শিরোনাম, প্রতিবেদক বা রিপোর্টারের নাম, প্রকাশের সুনির্দিষ্ট সময়, মূল টেক্সট এবং স্থায়ী ওয়েব লিংক স্বয়ংক্রিয়ভাবে সংগৃহীত হয়। কোনো সম্পাদকীয় পছন্দের ভিত্তিতে সংবাদ বাদ দেওয়া হয় না।" 
                    : "For every published report, we extract the headline, author bylines, exact publication timestamp, full journalistic text, and canonical URLs. No stories are filtered out based on editorial favoritism."}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#fbf9f5] border border-[#ded5c5]">
                <div className="flex items-center gap-2 mb-2 text-stone-900 font-serif font-bold text-base">
                  <Search className="w-4 h-4 text-emerald-700" />
                  <h4>{lang === "bn" ? "ইভেন্ট ক্লাস্টারিং ও টপিক ম্যাপিং" : "Semantic Event Clustering"}</h4>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                  {lang === "bn" 
                    ? "যখন কোনো একটি জাতীয় ঘটনা নিয়ে একাধিক পত্রিকা প্রতিবেদন প্রকাশ করে, আমাদের ক্লাস্টারিং অ্যালগরিদম ঘটনাটির স্থান, জড়িত ব্যক্তিত্ব, তারিখ ও বিষয়বস্তুর ভিত্তিতে সকল প্রতিবেদনকে একটি একক ‘টপিক’-এ সমন্বিত করে।" 
                    : "When a developing national story breaks, our semantic clustering algorithms group disparate articles around identical entities (people, places, policies, institutions) into a single cohesive narrative topic."}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
              <Lock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block mb-0.5">
                  {lang === "bn" ? "প্রাইভেসি ও নৈতিক স্ক্যানিং সুরক্ষা" : "Ethical Ingestion & Attribution Integrity"}
                </span>
                <span>
                  {lang === "bn" 
                    ? "আমরা মূল সাংবাদিকদের মেধা ও কপিরাইটকে সর্বোচ্চ সম্মান জানাই। আলথিয়ান কখনোই সংবাদপত্রের বিকল্প হওয়ার দাবি করে না; বরং সরাসরি মূল পত্রিকায় ভিজিট করার লিংক প্রদান করে।" 
                    : "We strictly uphold journalistic copyright and intellectual property. Altheian directs readers directly to primary news websites with full byline credits, never scraping behind subscription paywalls or stealing traffic."}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Step 2: The Source Comparison Process */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-teal-800 text-white shadow-xs">
              <GitCompare className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
                {lang === "bn" ? "ধাপ ২: তুলনামূলক ব্যবচ্ছেদ" : "Phase 2: Comparative Synthesis"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                {lang === "bn" ? "২. সংবাদপত্রের তুলনামূলক নিরীক্ষা কীভাবে হয়" : "2. How Cross-Source Comparison Works"}
              </h2>
            </div>
          </div>

          <div className="bg-[#ffffff] rounded-2xl border border-[#ded5c5] p-6 sm:p-8 space-y-6 shadow-xs">
            <p className="text-stone-700 leading-relaxed font-sans">
              {lang === "bn"
                ? "একই ঘটনা বিভিন্ন পত্রিকা সম্পূর্ণ ভিন্নভাবে প্রকাশ করতে পারে। আলথিয়ানের তুলনামূলক ইঞ্জিন প্রতিটি প্রতিবেদনের ভাষা, গুরুত্ব ও উপস্থাপনা নিখুঁতভাবে পরিমাপ করে।"
                : "Different newsrooms often report the exact same event through radically divergent lenses. Altheian’s comparative synthesis evaluates language choice, editorial prominence, and what is conspicuously omitted."}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 rounded-xl bg-[#fbf9f5] border border-[#ded5c5]">
                <span className="text-xs font-bold uppercase text-teal-800 tracking-wider block mb-1">
                  {lang === "bn" ? "ক. শিরোনাম ও ভাষা" : "A. Headline Slant"}
                </span>
                <h4 className="font-serif font-bold text-stone-900 text-sm mb-2">
                  {lang === "bn" ? "বয়ানের পার্থক্য চিহ্নিতকরণ" : "Framing & Active Voice"}
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {lang === "bn"
                    ? "কোন পত্রিকা সক্রিয় বাচ্য আর কোন পত্রিকা নিষ্ক্রিয় বাচ্য ব্যবহার করেছে? কে প্রশাসনকে প্রশ্নের মুখে দাঁড় করিয়েছে আর কে প্রেস রিলিজের বয়ান হুবহু ছাপিয়েছে তা চিহ্নিত করা হয়।"
                    : "Did the headline attribute responsibility directly, or use evasive passive phrasing? We contrast active vs. passive phrasing across every reporting outlet."}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#fbf9f5] border border-[#ded5c5]">
                <span className="text-xs font-bold uppercase text-teal-800 tracking-wider block mb-1">
                  {lang === "bn" ? "খ. সম্পাদকীয় গুরুত্ব" : "B. Placement & Priority"}
                </span>
                <h4 className="font-serif font-bold text-stone-900 text-sm mb-2">
                  {lang === "bn" ? "গুরুত্ব বনাম নীরবতা" : "Front Page vs. Single Brief"}
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {lang === "bn"
                    ? "কোনো পত্রিকা সংবাদটি প্রথম পাতায় বড় করে ছাপল, আর কোন পত্রিকা ভেতরের পাতায় ছোট করে প্রকাশ করল বা একেবারেই চেপে গেল, তা স্বচ্ছভাবে দেখানো হয়।"
                    : "Did an outlet lead with the topic as a top breaking banner, relegate it to an inside page single-paragraph brief, or suppress coverage altogether?"}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#fbf9f5] border border-[#ded5c5]">
                <span className="text-xs font-bold uppercase text-teal-800 tracking-wider block mb-1">
                  {lang === "bn" ? "গ. কভারেজ গ্যাপ" : "C. Missing Perspectives"}
                </span>
                <h4 className="font-serif font-bold text-stone-900 text-sm mb-2">
                  {lang === "bn" ? "অনুচ্চারিত কণ্ঠস্বর" : "Omitted Stakeholders"}
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {lang === "bn"
                    ? "প্রতিবেদনে কি ভুক্তভোগী সাধারণ মানুষ, শ্রমিক বা স্বাধীন বিশেষজ্ঞদের বক্তব্য নেওয়া হয়েছে, নাকি কেবল সরকারি মুখপাত্রের একতরফা বক্তব্য ছাপানো হয়েছে?"
                    : "Did the journalists speak to affected citizens, independent economists, and legal experts, or did they exclusively republish ministry handouts?"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Step 3: News Analysis & 3-Tier Evidence Box */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-stone-900 text-white shadow-xs">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-stone-800">
                {lang === "bn" ? "ধাপ ৩: প্রামাণিক ব্যবচ্ছেদ" : "Phase 3: Deep Analytical Rigor"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                {lang === "bn" ? "৩. প্রতিটি সংবাদের গভীর বিশ্লেষণ ও কাঠামো" : "3. How Each News Item is Analyzed"}
              </h2>
            </div>
          </div>

          <div className="bg-[#ffffff] rounded-2xl border border-[#ded5c5] p-6 sm:p-8 space-y-8 shadow-xs">
            <p className="text-stone-700 leading-relaxed font-sans">
              {lang === "bn"
                ? "আলথিয়ানের মূল শক্তি তার বহুস্তরীয় বিশ্লেষণ কাঠামো। পাঠকদের দীর্ঘ প্রতিবেদন পড়ে বিভ্রান্ত হওয়ার হাত থেকে বাঁচাতে প্রতিটি সংবাদকে ৪টি সুনির্দিষ্ট মানদণ্ডে ব্যবচ্ছেদ করা হয়:"
                : "The core engine of Altheian operates through a rigorous 4-part analytical decomposition, transforming messy, contradictory reportage into verified clarity:"}
            </p>

            {/* Pillar 1: Evidence Box */}
            <div className="p-6 rounded-2xl bg-[#fbf9f5] border border-[#ded5c5]">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-900 text-[#f7f4ee] font-serif font-bold text-xs">
                  {lang === "bn" ? "১. তিন-স্তর এভিডেন্স বক্স" : "1. Three-Tier Evidence Box"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-sans mb-4">
                {lang === "bn"
                  ? "আমরা তথ্যকে কখনো অস্পষ্ট মিশ্রণে রাখি না। প্রতিটি দাবির প্রামাণিক মূল্য আলাদা করা হয়:"
                  : "We refuse to blur verified facts with political declarations. Every piece of information is sorted into three clear tiers:"}
              </p>
              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-serif">{lang === "bn" ? "টিয়ার ১: যাচাইকৃত ঘটনা (Verified Facts) — " : "Tier 1: Confirmed Facts — "}</strong>
                    <span>{lang === "bn" ? "একাধিক স্বাধীন সংবাদপত্রের রিপোর্ট বা প্রামাণ্য নথির মাধ্যমে নিশ্চিত হওয়া মূল তথ্য।" : "Hard factual events corroborated by multiple independent outlets or public audit documentation."}</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-serif">{lang === "bn" ? "টিয়ার ২: প্রাতিষ্ঠানিক দাবি (Unverified Claims) — " : "Tier 2: Official Claims — "}</strong>
                    <span>{lang === "bn" ? "মন্ত্রী, পুলিশ বা মুখপাত্রের মৌখিক বক্তব্য, যা নিরপেক্ষভাবে প্রমাণিত হয়নি এবং যাচাই বাকি।" : "Statements, promises, and assertions by officials that lack independent corroborating verification."}</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-stone-100 border border-stone-300 text-stone-900 flex items-start gap-2">
                  <Scale className="w-4 h-4 text-stone-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-serif">{lang === "bn" ? "টিয়ার ৩: আর্থিক ও রাষ্ট্রীয় দায় (Public Liabilities) — " : "Tier 3: Sovereign Liabilities — "}</strong>
                    <span>{lang === "bn" ? "জনগণের করের টাকা, বৈদেশিক ঋণ, ভর্তুকি বা চুক্তির গোপন আর্থিক প্রভাব।" : "Hidden sovereign debts, state guarantees, foreign loans, and taxpayer liability implications."}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pillar 2: Discrepancy Matrix */}
            <div className="p-6 rounded-2xl bg-[#fbf9f5] border border-[#ded5c5]">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-md bg-amber-900 text-[#f7f4ee] font-serif font-bold text-xs">
                  {lang === "bn" ? "২. অসঙ্গতি ম্যাট্রিক্স (Discrepancy Matrix)" : "2. Discrepancy Matrix"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-sans">
                {lang === "bn"
                  ? "পত্রিকাগুলোর মাঝে সংখ্যাগত ফারাক থাকলে (যেমন হতাহতের সংখ্যা, দুর্নীতির পরিমাণ বা প্রকল্প ব্যয়ের অমিল), আলথিয়ান মনগড়া কোনো মধ্যপন্থা তৈরি করে না। বরং কোন পত্রিকা কত দাবি করেছে তা অসঙ্গতির ছকে পাশাপাশি তুলে ধরে।"
                  : "When newspapers disagree on critical figures (e.g. casualty tolls, financial loss amounts, or sequence of events), Altheian does not guess. It captures the divergence openly in a Discrepancy Matrix so citizens can see the disputed claims."}
              </p>
            </div>

            {/* Pillar 3: 16-Taxonomy Spectrum */}
            <div className="p-6 rounded-2xl bg-[#fbf9f5] border border-[#ded5c5]">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-md bg-stone-900 text-[#f7f4ee] font-serif font-bold text-xs">
                  {lang === "bn" ? "৩. ১৬-শ্রেণির সম্পাদকীয় ঝোঁক পরিমাপ" : "3. 16-Taxonomy Framing Spectrum"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-sans mb-3">
                {lang === "bn"
                  ? "আমরা সরল ‘সরকারপন্থী’ বা ‘বিরোধী দলপন্থী’ ট্যাগ দিয়ে কাউকে দাগিয়ে দিই না। আলথিয়ান ১৬টি বাস্তবমুখী সাংবাদিক ক্যাটাগরির মাধ্যমে প্রতিটি প্রতিবেদনের গভীরতা ও দৃষ্টিভঙ্গি পরিমাপ করে—যেমন:"
                  : "We discard binary, polarized labels. Altheian classifies news framing along a 16-taxonomy spectrum of real journalistic methodologies, including:"}
              </p>
              <div className="flex flex-wrap gap-1.5 text-xs font-medium text-stone-800">
                <span className="px-2.5 py-1 rounded bg-[#ece6da] border border-[#ded5c5]">Official-Source Heavy</span>
                <span className="px-2.5 py-1 rounded bg-[#ece6da] border border-[#ded5c5]">Investigative & Critical</span>
                <span className="px-2.5 py-1 rounded bg-[#ece6da] border border-[#ded5c5]">Reform & Governance</span>
                <span className="px-2.5 py-1 rounded bg-[#ece6da] border border-[#ded5c5]">Status-Quo Centrist</span>
                <span className="px-2.5 py-1 rounded bg-[#ece6da] border border-[#ded5c5]">Human Rights Centric</span>
                <span className="px-2.5 py-1 rounded bg-[#ece6da] border border-[#ded5c5]">Business & Market Slant</span>
                <span className="px-2.5 py-1 rounded bg-[#ece6da] border border-[#ded5c5]">Diplomatic & Geopolitical</span>
              </div>
            </div>

            {/* Pillar 4: Missing Voices */}
            <div className="p-6 rounded-2xl bg-[#fbf9f5] border border-[#ded5c5]">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-md bg-teal-900 text-[#f7f4ee] font-serif font-bold text-xs">
                  {lang === "bn" ? "৪. অনুচ্চারিত কণ্ঠ ও নাগরিক জবাবদিহি" : "4. Missing Voices & Public Scrutiny"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-sans">
                {lang === "bn"
                  ? "যেসব ক্ষেত্রে ক্ষতিগ্রস্ত সাধারণ মানুষ, শ্রমিক বা স্বাধীন অর্থনৈতিক বিশ্লেষকদের কণ্ঠ কোনো পত্রিকায় স্থান পায়নি, তা স্পষ্টভাবে চিহ্নিত করা হয় এবং নীতিগত প্রশ্নের সন্ধান দেওয়া হয়।"
                  : "Identifies absent stakeholder voices (affected workers, indigenous groups, opposition representatives, or environmental watchdogs) and raises essential civic accountability questions."}
              </p>
            </div>
          </div>
        </section>

        {/* Safeguards & Bias Elimination */}
        <section id="safeguards" className="mb-14 bg-stone-900 text-[#f7f4ee] rounded-3xl p-8 sm:p-12 shadow-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{lang === "bn" ? "অদলীয় ও নিরপেক্ষতার অলঙ্ঘনীয় নিশ্চয়তা" : "Strict Anti-Bias & Hallucination Guardrails"}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-serif font-bold mb-4">
            {lang === "bn" ? "কীভাবে আলথিয়ান পক্ষপাত ও ভুল তথ্যমুক্ত থাকে?" : "How Altheian Prevents AI Hallucinations & Bias"}
          </h2>

          <p className="text-stone-300 leading-relaxed text-sm sm:text-base font-sans mb-8">
            {lang === "bn"
              ? "আলথিয়ানের মডেল কোনো স্বপ্রণোদিত তথ্য সৃষ্টি করতে পারে না। আমাদের প্রণালীতে রয়েছে কঠোর গার্ডরেল যা নিশ্চিত করে প্রতিটি শব্দ যাচাইযোগ্য ও তথ্যানুগ।"
              : "Our analytical engine is strictly bounded by deterministic rules and multi-source ground truth. It operates under four non-negotiable architectural guardrails:"}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-emerald-400 font-bold block mb-1">
                {lang === "bn" ? "১. শূন্য অনুমিতি (Zero Hallucination Policy)" : "1. Zero Hallucination Corpus"}
              </span>
              <p className="text-xs sm:text-sm text-stone-300">
                {lang === "bn"
                  ? "যে তথ্য সংগৃহীত প্রতিবেদনে স্পষ্টভাবে উল্লিখিত নেই, মডেল তা কখনোই নিজে থেকে যোগ করতে পারে না।"
                  : "The AI cannot synthesize speculation. Every claim must anchor directly to an audited line in the primary articles."}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-emerald-400 font-bold block mb-1">
                {lang === "bn" ? "২. দল বা ব্যক্তিত্বের প্রশংসাহীনতা" : "2. Strict Anti-Adulation Filter"}
              </span>
              <p className="text-xs sm:text-sm text-stone-300">
                {lang === "bn"
                  ? "কোনো রাজনৈতিক নেতা বা সরকারের গুণগান ও চাটুকারিতামূলক ভাষা স্বয়ংক্রিয়ভাবে বাতিল করা হয়।"
                  : "Promotional slogans, reverent titles, and partisan applause are stripped to maintain clinical civic neutrality."}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-emerald-400 font-bold block mb-1">
                {lang === "bn" ? "৩. উন্মুক্ত অডিট ট্রেইল (Open Audit Trail)" : "3. Open Audit Trails"}
              </span>
              <p className="text-xs sm:text-sm text-stone-300">
                {lang === "bn"
                  ? "প্রতিটি বিশ্লেষণের সাথে মূল সংবাদের প্রত্যক্ষ লিংক থাকে, যাতে পাঠক নিজেই সত্যতা যাচাই করতে পারেন।"
                  : "Every analysis features direct links, publication timestamps, and headlines to ensure total auditable provenance."}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-emerald-400 font-bold block mb-1">
                {lang === "bn" ? "৪. সাংবাদিক বনাম অ্যালগরিদম সামঞ্জস্য" : "4. Human Editorial Oversight"}
              </span>
              <p className="text-xs sm:text-sm text-stone-300">
                {lang === "bn"
                  ? "স্বয়ংক্রিয় টপিক ক্লাস্টারিং এবং অসঙ্গতি বিশ্লেষণের উপর রয়েছে জ্যেষ্ঠ গবেষক ও সাংবাদিকদের নজরদারি।"
                  : "Machine classification is audited by investigative research guidelines to ensure contextual fidelity."}
              </p>
            </div>
          </div>
        </section>

      </main>

      <Footer lang={lang} />
    </div>
  );
}
