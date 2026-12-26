"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Palette, Check, Sparkles } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

interface FooterProps {
  lang?: "en" | "bn" | "bilingual";
}

export default function Footer({ lang = "bn" }: FooterProps) {
  const { theme, setTheme } = useTheme();

  return (
    <footer className="mt-20 border-t border-[#ded5c5] bg-[#ece6da] text-[#1c1917] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Color Palette Switcher Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/70 border border-[#ded5c5] mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              theme === "blue" ? "bg-[#dceff8] text-[#003060]" : "bg-[#ded5c5] text-stone-800"
            }`}>
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-sm text-stone-900">
                  {lang === "bn" ? "রঙের থিম নির্বাচন করুন" : "Color Palette Switcher"}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[#0b82c6] text-white border border-[#096da6] uppercase tracking-wide">
                  {theme === "blue"
                    ? lang === "bn"
                      ? "আলথিয়ান ব্লু"
                      : "Altheian Blue"
                    : lang === "bn"
                      ? "ক্লাসিক পেপার"
                      : "Classic Paper"}
                </span>
              </div>
              <p className="text-xs text-stone-600 mt-0.5 font-sans">
                {lang === "bn" 
                  ? "মূল ক্লাসিক পেপার থিম অথবা লোগো ভিত্তিক আধুনিক ব্লুইশ থিমে ব্রাউজ করুন" 
                  : "Switch between tactile Classic Newsprint and official Altheian Blue palette"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#ece6db] p-1 rounded-xl border border-[#ded5c5] text-xs self-stretch sm:self-auto justify-center">
            {/* Classic Paper Button */}
            <button
              onClick={() => setTheme("paper")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-medium transition-all ${
                theme === "paper"
                  ? "bg-[#ffffff] text-stone-900 shadow-xs font-bold"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <span className="w-3 h-3 rounded-full bg-[#f7f4ee] border border-stone-400 shrink-0"></span>
              <span>{lang === "bn" ? "ক্লাসিক পেপার" : "Classic Paper"}</span>
              {theme === "paper" && <Check className="w-3.5 h-3.5 text-emerald-700 ml-0.5" />}
            </button>

            {/* Altheian Blue Button */}
            <button
              onClick={() => setTheme("blue")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-medium transition-all ${
                theme === "blue"
                  ? "bg-[#ffffff] text-[#003060] shadow-xs font-bold"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <span className="w-3 h-3 rounded-full bg-[#0b82c6] shrink-0"></span>
              <span>{lang === "bn" ? "আলথিয়ান ব্লু" : "Altheian Blue"}</span>
              {theme === "blue" && <Check className="w-3.5 h-3.5 text-[#003060] ml-0.5" />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand & Purpose with Official Logo */}
          <div className="md:col-span-2 space-y-3.5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center p-1.5 shadow-xs transition-transform group-hover:scale-105 ${
                theme === "blue" 
                  ? "bg-[#dceff8] border border-[#bcdbf0]" 
                  : "bg-[#ded5c5] border border-[#cdc3b2]"
              }`}>
                <Image
                  src="/altheian-logo.svg"
                  alt="Altheian Official Symbol"
                  width={14}
                  height={28}
                  className="h-6 w-auto object-contain"
                />
              </div>
              <div className="flex items-center">
                <Image
                  src="/logo-navy.png"
                  alt="ALTHEIAN"
                  width={125}
                  height={18}
                  className="h-4 sm:h-[18px] w-auto object-contain"
                />
              </div>
            </Link>

            <p className="text-sm text-stone-600 max-w-md leading-relaxed font-sans">
              {lang === "bn"
                ? "বাংলাদেশের সংবাদমাধ্যমের বহুভাষিক ও বহুমাত্রিক তুলনা প্ল্যাটফর্ম। দলীয় বয়ান ও চটকদার শিরোনাম এড়িয়ে ঘটনার সত্যতা ও নিরপেক্ষতা যাচাইয়ের নাগরিক মাধ্যম।"
                : "Bangladesh's multi-source news comparison and framing analysis engine. Decoding competing media narratives to reveal verified facts, coverage gaps, and editorial tendencies."}
            </p>

            <div className="text-xs text-stone-500 font-mono pt-1">
              {lang === "bn" ? "স্বাধীন • অদলীয় • অনুসন্ধানী নাগরিক রূপরেখা" : "Independent • Non-Partisan • Public Interest Mandate"}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-stone-900 mb-4">
              {lang === "bn" ? "প্ল্যাটফর্ম" : "Platform"}
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-600">
              <li>
                <Link href="/" className="hover:text-emerald-900 transition-colors">
                  {lang === "bn" ? "সংবাদ ফিড" : "Topic Feed"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-900 transition-colors">
                  {lang === "bn" ? "আমাদের সম্পর্কে" : "About Us"}
                </Link>
              </li>
              <li>
                <Link href="/methodology" className="hover:text-emerald-900 transition-colors">
                  {lang === "bn" ? "পদ্ধতি ও মানদণ্ড" : "Methodology"}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-emerald-900 font-semibold text-emerald-950 flex items-center gap-1 transition-colors">
                  {lang === "bn" ? "সাধারণ জিজ্ঞাসা (FAQ)" : "FAQ & Answers"}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Editorial & Accountability */}
          <div>
            <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-stone-900 mb-4">
              {lang === "bn" ? "সম্পাদকীয় ও জবাবদিহিতা" : "Editorial & Scrutiny"}
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-600">
              <li>
                <Link href="/admin" className="hover:text-emerald-900 transition-colors">
                  {lang === "bn" ? "সম্পাদকীয় সিএমএস" : "Editorial CMS"}
                </Link>
              </li>
              <li>
                <Link href="/methodology#safeguards" className="hover:text-emerald-900 transition-colors">
                  {lang === "bn" ? "পক্ষপাতমুক্ত নীতিমালা" : "Bias Safeguards"}
                </Link>
              </li>
              <li>
                <Link href="/about#principles" className="hover:text-emerald-900 transition-colors">
                  {lang === "bn" ? "অলঙ্ঘনীয় শর্তাবলি" : "Non-Negotiable Charter"}
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#ded5c5] flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-3">
          <p>
            {lang === "bn"
              ? `© ${new Date().getFullYear().toLocaleString("bn-BD", { useGrouping: false })} আলথিয়ান ইন্টেলিজেন্স • সর্বস্বত্ব সংরক্ষিত।`
              : `© ${new Date().getFullYear()} Altheian Intelligence • All Rights Reserved.`}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/faq" className="hover:underline">
              {lang === "bn" ? "সাধারণ জিজ্ঞাসা" : "FAQ"}
            </Link>
            <span>•</span>
            <Link href="/methodology" className="hover:underline">
              {lang === "bn" ? "পদ্ধতি" : "Methodology"}
            </Link>
            <span>•</span>
            <Link href="/about" className="hover:underline">
              {lang === "bn" ? "পরিচিতি" : "About"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
