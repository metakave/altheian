"use client";

import Link from "next/link";
import { ShieldCheck, ArrowUpRight } from "lucide-react";

interface FooterProps {
  lang?: "en" | "bn" | "bilingual";
}

export default function Footer({ lang = "bilingual" }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[#ded5c5] bg-[#ece6da] text-[#1c1917] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand & Purpose */}
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-900 flex items-center justify-center text-[#f7f4ee]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="font-serif font-extrabold text-xl tracking-tight text-stone-900">ALTHEIAN</span>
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
          <p>© {new Date().getFullYear()} Altheian Intelligence • All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/faq" className="hover:underline">FAQ</Link>
            <span>•</span>
            <Link href="/methodology" className="hover:underline">{lang === "bn" ? "পদ্ধতি" : "Methodology"}</Link>
            <span>•</span>
            <Link href="/about" className="hover:underline">{lang === "bn" ? "পরিচিতি" : "About"}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
