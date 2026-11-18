"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  HelpCircle, 
  Scale, 
  CheckCircle2, 
  EyeOff, 
  GitCompare, 
  ArrowLeft,
  Compass,
  FileCheck,
  HeartHandshake
} from "lucide-react";

export default function AboutPage() {
  const [lang, setLang] = useState<"en" | "bn" | "bilingual">("bilingual");

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#130f40] flex flex-col font-sans transition-colors">
      <Navbar lang={lang} setLang={setLang} />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#130f40] hover:underline transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lang === "bn" ? "সংবাদের তালিকায় ফিরুন" : "Back to Topics Feed"}</span>
          </Link>
        </div>

        {/* Hero Section */}
        <section className="bg-[#ffffff] rounded-3xl border border-[#130f40]/15 p-8 sm:p-12 mb-10 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
              <Image src="/altheian-logo.svg" alt="Emblem" width={10} height={20} className="h-4 w-auto object-contain" />
              <span>{lang === "bn" ? "আলথিয়ানের মূল রূপরেখা ও দর্শন" : "The Altheian Mission & Blueprint"}</span>
            </div>
            <div className="hidden sm:block">
              <Image src="/logo-badge.png" alt="Altheian Logo" width={140} height={55} className="h-8 w-auto object-contain rounded-lg shadow-2xs" />
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#130f40] leading-tight mb-4">
            {lang === "bn" 
              ? "দলীয় বয়ানমুক্ত নিরপেক্ষ সংবাদ তুলনা ও বিশ্লেষণ"
              : "Understanding News Beyond Partisan Framing"}
          </h1>

          {lang === "bilingual" && (
            <p className="text-xl sm:text-2xl font-serif font-bold text-[#130f40]/80 mb-6 leading-relaxed">
              দলীয় বয়ান ও চটকদার শিরোনামের বাইরে গিয়ে ঘটনার মূল সত্য জানার নিরপেক্ষ মাধ্যম
            </p>
          )}

          <p className="text-base sm:text-lg text-[#130f40]/85 font-medium leading-relaxed font-sans mb-4">
            {lang === "bn"
              ? "আলথিয়ান (Altheian) একটি নিরপেক্ষ, বিজ্ঞাপনমুক্ত ও পরিচ্ছন্ন সংবাদ তুলনা এবং বিশ্লেষণ প্ল্যাটফর্ম। এটি পাঠকদের একাধিক সংবাদমাধ্যমে না ঘুরে এক জায়গায় একটি রাজনৈতিক বা অর্থনৈতিক ঘটনার বস্তুনিষ্ঠ তথ্য, বিভিন্ন মাধ্যমের দৃষ্টিভঙ্গি ও গোপন রাখা বিষয়গুলো বুঝতে সাহায্য করে।"
              : "Altheian is a clutter-free, multi-source news comparison and analytical platform. Founded on the principle that readers should not need to wade through crowded, sensationalist websites to understand public issues, Altheian synthesizes multi-outlet coverage into forensic, evidence-first intelligence."}
          </p>

          {lang === "bilingual" && (
            <p className="text-base sm:text-lg text-[#130f40]/80 font-medium leading-relaxed font-sans pt-3 border-t border-[#130f40]/10">
              আলথিয়ান (Altheian) একটি নিরপেক্ষ, বিজ্ঞাপনমুক্ত ও পরিচ্ছন্ন সংবাদ তুলনা এবং বিশ্লেষণ প্ল্যাটফর্ম। পাঠকদের একাধিক সংবাদমাধ্যমে না ঘুরে এক জায়গায় একটি ঘটনার প্রকৃত সত্য, বিভিন্ন মাধ্যমের উপস্থাপন ধরন ও অমীমাংসিত প্রশ্নগুলো স্পষ্টভাবে তুলে ধরাই এর লক্ষ্য।
            </p>
          )}
        </section>

        {/* Section 1: What Altheian Is About */}
        <section className="bg-[#ffffff] rounded-3xl border border-[#130f40]/15 p-8 sm:p-10 mb-10 shadow-xs">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#130f40]/10">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
              <Scale className="w-5 h-5 text-emerald-800" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#130f40]">
                {lang === "bn" ? "আলথিয়ান কী এবং এর লক্ষ্য কী?" : "What Altheian Is About"}
              </h2>
              <p className="text-xs text-[#130f40]/70 font-medium">
                {lang === "bn" ? "সাংবাদিকতার বিকল্প নয়, বরং বিভ্রান্তি দূরীকরণে পাঠকদের সহায়ক" : "Not replacing journalism, but helping citizens decode what truly happened"}
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#130f40]/90 font-medium font-sans">
            <p>
              {lang === "bn"
                ? "আমাদের লক্ষ্য মূলধারার সাংবাদিকতাকে প্রতিস্থাপন করা নয়। বরং একটি রাজনৈতিক, অর্থনৈতিক বা জনস্বার্থের খবর যখন বিভিন্ন গণমাধ্যম ভিন্ন ভিন্ন দৃষ্টিকোণ থেকে পরিবেশন করে, তখন সাধারণ পাঠকের পক্ষে আসল সত্য যাচাই করা কঠিন হয়ে দাঁড়ায়। আলথিয়ান প্রথম আলো, দ্য ডেইলি স্টার, বিডিনিউজ২৪, কালের কণ্ঠ, বাংলা ট্রিবিউন, ইত্তেফাকসহ জাতীয় ও আন্তর্জাতিক মাধ্যমগুলোর প্রতিবেদন সংগ্রহ করে এবং একটি সমন্বিত বিশ্লেষণ উপস্থাপন করে।"
                : "The goal of Altheian is not to replace original journalism, but to help citizens navigate competing media narratives. When major national events occur in Bangladesh—such as bilateral agreements, economic crises, or anti-corruption probes—each outlet frames the event according to its own editorial tilt, commercial ties, or political alignment. Altheian systematically collects these reports to provide clarity."}
            </p>

            <div className="bg-[#faf6ee] p-5 rounded-2xl border border-[#130f40]/10 my-6">
              <h3 className="font-serif font-bold text-base text-[#130f40] mb-3">
                {lang === "bn" ? "আলথিয়ান পাঠকদের যে ৭টি প্রশ্নের উত্তর দেয়:" : "Altheian Empowers Readers to Answer 7 Core Questions:"}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-[#130f40]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{lang === "bn" ? "১. ঘটনাটি আসলে কী ঘটেছে? (What happened?)" : "1. What actually happened? (Verified facts)"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{lang === "bn" ? "২. কারা কারা এটি রিপোর্ট করেছে? (Who reported it?)" : "2. Who reported it and who ignored it?"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{lang === "bn" ? "৩. কোন মাধ্যম কীভাবে বয়ান তৈরি করেছে? (How was it framed?)" : "3. How did different outlets frame the story?"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{lang === "bn" ? "৪. তথ্যের মধ্যে কী কী অসঙ্গতি রয়েছে? (Discrepancies)" : "4. Are there contradictions between reports?"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{lang === "bn" ? "৫. কোন কোন তথ্য ও কণ্ঠ অনুচ্চারিত ছিল? (Missing voices)" : "5. What critical perspectives were omitted?"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{lang === "bn" ? "৬. সম্পাদকীয় বা রাজনৈতিক ঝোঁক কী? (Editorial tendency)" : "6. Is the coverage official-heavy or critical?"}</span>
                </li>
                <li className="flex items-start gap-2 sm:col-span-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{lang === "bn" ? "৭. মূল সংবাদের সত্যতা যাচাইয়ে কোথায় পড়া যাবে? (Transparent links)" : "7. Direct transparent links to read the original source reports."}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 2: Why It's Different */}
        <section className="bg-[#ffffff] rounded-3xl border border-[#130f40]/15 p-8 sm:p-10 mb-10 shadow-xs">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#130f40]/10">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-900 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-800" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#130f40]">
                {lang === "bn" ? "আলথিয়ান কেন অন্যসব মাধ্যম ও এগ্রিগেটর থেকে আলাদা?" : "Why Altheian Is Different"}
              </h2>
              <p className="text-xs text-[#130f40]/70 font-medium">
                {lang === "bn" ? "সাধারণ সংবাদের তালিকা নয়—বরং তুলনামূলক বিশ্লেষণমূলক বুদ্ধিমত্তা" : "Not a simple news aggregator, but an intelligent analytical layer"}
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#130f40]/90 font-medium font-sans mb-6">
            {lang === "bn"
              ? "একটি সাধারণ নিউজ এগ্রিগেটর কেবল বিভিন্ন ওয়েবসাইটের শিরোনাম আর লিংক জড়ো করে রাখে। আলথিয়ান সেখানেই শেষ নয়—বরং সংবাদের গভীর তথ্যপ্রমাণ এবং উপস্থাপন যাচাইয়ের একটি সমন্বিত বুদ্ধিমত্তা যোগ করে:"
              : "A standard news aggregator merely lists headlines and links. Altheian adds a rigorous analytical layer that decodes the editorial choices behind each report:"}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Difference Card 1 */}
            <div className="p-5 rounded-2xl border border-[#130f40]/10 bg-[#faf6ee]">
              <div className="flex items-center gap-2 mb-2 font-serif font-bold text-base text-[#130f40]">
                <FileCheck className="w-4 h-4 text-emerald-700" />
                <span>{lang === "bn" ? "প্রমাণভিত্তিক এভিডেন্স বক্স (Evidence Box)" : "Three-Tier Evidence Box"}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#130f40]/80 font-medium leading-relaxed">
                {lang === "bn"
                  ? "আমরা তথ্যকে ৩ ভাগে ভাগ করি: নিশ্চিত তথ্য (Known Facts), সরকারি/ব্যক্তিগত দাবি (Claimed Statements), এবং অপ্রকাশিত বা অস্পষ্ট আর্থিক ও আইনি শর্তাবলী (Unclear/Omitted)।"
                  : "We systematically segregate confirmed multi-source facts from attributed official assertions and undisclosed financial or sovereign liabilities."}
              </p>
            </div>

            {/* Difference Card 2 */}
            <div className="p-5 rounded-2xl border border-[#130f40]/10 bg-[#faf6ee]">
              <div className="flex items-center gap-2 mb-2 font-serif font-bold text-base text-[#130f40]">
                <GitCompare className="w-4 h-4 text-amber-700" />
                <span>{lang === "bn" ? "তথ্যের অসঙ্গতি ও অমীমাংসিত সত্য (Discrepancies)" : "Unresolved Discrepancy Detection"}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#130f40]/80 font-medium leading-relaxed">
                {lang === "bn"
                  ? "পত্রিকাতে তথ্যের অমিল থাকলে (যেমন চুক্তির সংখ্যা ১৩ নাকি ১৭) আমরা জোর করে কোনো সিদ্ধান্ত চাপিয়ে দিই না। বরং স্পষ্ট করি কেন এটি অমীমাংসিত এবং কোন মাধ্যম কী সংখ্যা প্রকাশ করেছে।"
                  : "When newspapers report conflicting figures or timelines, our model does not force a false conclusion. It transparently explains why the dispute remains open."}
              </p>
            </div>

            {/* Difference Card 3 */}
            <div className="p-5 rounded-2xl border border-[#130f40]/10 bg-[#faf6ee]">
              <div className="flex items-center gap-2 mb-2 font-serif font-bold text-base text-[#130f40]">
                <Compass className="w-4 h-4 text-blue-700" />
                <span>{lang === "bn" ? "১৬টি সম্পাদকীয় প্রবণতা শ্রেণিবিভাগ (Tendency Spectrum)" : "16-Taxonomy Framing Classification"}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#130f40]/80 font-medium leading-relaxed">
                {lang === "bn"
                  ? "সহজ বাইনারি পক্ষপাতের বদলে আমরা ১৬টি সুনির্দিষ্ট শ্রেণিবিভাগ (যেমন: সরকারি প্রেস-বিজ্ঞপ্তিনির্ভর, অনুসন্ধানমূলক, চটকদার, নিরপেক্ষ) ব্যবহার করি এবং স্বপক্ষে প্রমাণ তুলে ধরি।"
                  : "We replace simplistic binary tags with 16 nuanced classifications (e.g. Official-Source-Heavy, Investigative, Government-Friendly, Centrist) backed by explicit evidentiary reasoning."}
              </p>
            </div>

            {/* Difference Card 4 */}
            <div className="p-5 rounded-2xl border border-[#130f40]/10 bg-[#faf6ee]">
              <div className="flex items-center gap-2 mb-2 font-serif font-bold text-base text-[#130f40]">
                <EyeOff className="w-4 h-4 text-rose-700" />
                <span>{lang === "bn" ? "অনুপস্থিত কণ্ঠস্বর ও দৃষ্টিভঙ্গি (Missing Voices)" : "Missing Voices & Public Scrutiny"}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#130f40]/80 font-medium leading-relaxed">
                {lang === "bn"
                  ? "সংবাদে কাদের কথা বাদ দেওয়া হয়েছে—শ্রমিক, শিক্ষার্থী, বিরোধী দল, স্বতন্ত্র বিশেষজ্ঞ নাকি পরিবেশবিদ—তা শনাক্ত করে জনস্বার্থমূলক জবাবদিহিমূলক প্রশ্ন উত্থাপন করা হয়।"
                  : "We identify which affected constituencies were silenced—workers, students, opposition parties, or independent economists—and ask what public institutions must clarify."}
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Values It Brings */}
        <section className="bg-[#ffffff] rounded-3xl border border-[#130f40]/15 p-8 sm:p-10 mb-10 shadow-xs">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#130f40]/10">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5 text-amber-800" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#130f40]">
                {lang === "bn" ? "আলথিয়ান যে মূল্যবোধ ও সুবিধা বয়ে আনে" : "The Core Values We Deliver"}
              </h2>
              <p className="text-xs text-[#130f40]/70 font-medium">
                {lang === "bn" ? "গণতান্ত্রিক জবাবদিহিতা, নাগরিক সময় সাশ্রয় ও তথ্যের স্বচ্ছতা" : "Preserving democratic scrutiny, saving citizens time, and honoring journalism"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-[#faf6ee] border border-[#130f40]/10">
              <div className="text-emerald-800 font-serif font-bold text-base mb-2">
                {lang === "bn" ? "১. সময় ও মানসিক শক্তির সাশ্রয়" : "1. Clutter-Free Time Savings"}
              </div>
              <p className="text-xs sm:text-sm text-[#130f40]/80 font-medium leading-relaxed">
                {lang === "bn"
                  ? "চটকদার পপ-আপ, অটো-প্লে ভিডিও বা বিজ্ঞাপনহীন একটি পরিষ্কার ইন্টারফেসে ৩ মিনিটে একটি জটিল জাতীয় ইস্যুর পূর্ণাঙ্গ সারমর্ম পাওয়া যায়।"
                  : "Zero pop-ups, zero autoplay videos, zero clickbait banners. Get a complete, multi-perspective synthesis of complex news in under 3 minutes."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#faf6ee] border border-[#130f40]/10">
              <div className="text-blue-800 font-serif font-bold text-base mb-2">
                {lang === "bn" ? "২. গণতান্ত্রিক ও আর্থিক জবাবদিহি" : "2. Democratic Oversight"}
              </div>
              <p className="text-xs sm:text-sm text-[#130f40]/80 font-medium leading-relaxed">
                {lang === "bn"
                  ? "জনগণের ট্যাক্সের টাকা, সার্বভৌম ঋণের দায় এবং প্রাতিষ্ঠানিক জবাবদিহিতা নিয়ে প্রশ্ন তোলা হয় যা দলীয় প্রচারে প্রায়শই আড়াল করা হয়।"
                  : "We interrogate sovereign debts, public funds, and legal obligations, keeping the public interest front and center."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#faf6ee] border border-[#130f40]/10">
              <div className="text-purple-800 font-serif font-bold text-base mb-2">
                {lang === "bn" ? "৩. সাংবাদিকতার প্রতি শ্রদ্ধা ও স্বচ্ছতা" : "3. Source Attribution"}
              </div>
              <p className="text-xs sm:text-sm text-[#130f40]/80 font-medium leading-relaxed">
                {lang === "bn"
                  ? "আমরা কোনো সংবাদ কপি করি না। প্রতিটি বিশ্লেষণের সাথে মূল সংবাদমাধ্যমের শিরোনাম, সাংবাদিকের নাম ও সরাসরি লিংক যুক্ত থাকে।"
                  : "We honor journalism by providing direct links, bylines, and publication timestamps for every single story reviewed."}
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Non-Negotiable Editorial Principles */}
        <section className="bg-[#130f40] text-[#f7f4ee] rounded-3xl p-8 sm:p-10 mb-8 shadow-md">
          <h2 className="text-xl sm:text-2xl font-serif font-bold mb-3 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <span>{lang === "bn" ? "আলথিয়ানের আপসহীন সম্পাদকীয় নীতি" : "Our Non-Negotiable Editorial Principles"}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#f7f4ee]/75 font-medium mb-6">
            {lang === "bn"
              ? "আমাদের কৃত্রিম বুদ্ধিমত্তা ও বিশ্লেষক দল কঠোরভাবে নিম্নলিখিত নিয়মাবলী মেনে চলে:"
              : "Our AI systems and editorial processes adhere strictly to Nadia Islam's foundational charter:"}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm font-medium">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-emerald-400 font-bold block mb-1">
                {lang === "bn" ? "✓ কখনোই তথ্য বা উৎস উদ্ভাবন করে না" : "✓ Never Invents Facts or Sources"}
              </span>
              <span className="text-[#f7f4ee]/80">
                {lang === "bn" 
                  ? "যে প্রতিবেদন বিশ্লেষণ করা হয়নি তা পড়ার দাবি করে না এবং কোনো মনগড়া বক্তব্য দেয় না।" 
                  : "We never hallucinate claims or pretend to have read articles not in our verified corpus."}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-emerald-400 font-bold block mb-1">
                {lang === "bn" ? "✓ ব্যক্তিপূজা ও প্রচারণামূলক ভাষা বর্জন" : "✓ Avoids Propaganda & Leader-Praise"}
              </span>
              <span className="text-[#f7f4ee]/80">
                {lang === "bn" 
                  ? "কোনো সরকার বা দলীয় নেতৃত্বের অহেতুক প্রশংসা করে না এবং উসকানিমূলক ভাষা এড়িয়ে চলে।" 
                  : "Our language remains calm, rigorous, and respectful, free of partisan cheerleading."}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-emerald-400 font-bold block mb-1">
                {lang === "bn" ? "✓ নিশ্চিত তথ্য ও দাবির মধ্যে সুস্পষ্ট পার্থক্য" : "✓ Separates Verified Facts from Claims"}
              </span>
              <span className="text-[#f7f4ee]/80">
                {lang === "bn" 
                  ? "সরকারি বা প্রাতিষ্ঠানিক বক্তব্যকে তখনই দাবি হিসেবে চিহ্নিত করা হয় যতক্ষণ না তা স্বাধীনভাবে প্রমাণিত।" 
                  : "Official statements are rigorously labeled as claims until proven by independent records."}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-emerald-400 font-bold block mb-1">
                {lang === "bn" ? "✓ সবসময় মূল সংবাদে যাওয়ার উন্মুক্ত লিংক" : "✓ 100% Attribution Transparency"}
              </span>
              <span className="text-[#f7f4ee]/80">
                {lang === "bn" 
                  ? "পাঠক যাতে নিজে গিয়ে মূল প্রতিবেদন পড়তে পারেন তার জন্য প্রতিটি সংবাদের লিংক উন্মুক্ত থাকে।" 
                  : "Direct links and bylines are always presented so readers can audit the primary journalism."}
              </span>
            </div>
          </div>
        </section>

      </main>

      <Footer lang={lang} />
    </div>
  );
}
