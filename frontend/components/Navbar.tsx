"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "@/lib/ThemeContext";
import { Newspaper, SlidersHorizontal, LayoutDashboard, Globe, Info } from "lucide-react";

interface NavbarProps {
  lang: "en" | "bn" | "bilingual";
  setLang: (lang: "en" | "bn" | "bilingual") => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const pathname = usePathname();
  const { theme } = useTheme();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#f7f4ee]/90 border-b border-[#eae4d8] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center p-1.5 shadow-xs group-hover:scale-105 transition-all ${
              theme === "blue" 
                ? "bg-[#dceff8] border border-[#bcdbf0]" 
                : "bg-[#e8e2d5] border border-[#ded5c5]"
            }`}>
              <Image
                src="/altheian-logo.svg"
                alt="Altheian Symbol"
                width={15}
                height={30}
                className="h-6 w-auto object-contain"
                priority
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <Image
                  src="/logo-navy.png"
                  alt="ALTHEIAN"
                  width={115}
                  height={17}
                  className="h-4 sm:h-[17px] w-auto object-contain"
                  priority
                />
              </div>
              <p className="text-[10px] sm:text-[11px] text-stone-500 font-medium tracking-wide">
                {lang === "bn" ? "নিরপেক্ষ সংবাদ তুলনা ও বিশ্লেষণ" : "News Comparison & Framing Engine"}
              </p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              href="/"
              className={`flex items-center gap-1.5 transition-colors ${
                pathname === "/" 
                  ? "text-emerald-800 font-bold border-b-2 border-emerald-700 pb-0.5" 
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Newspaper className="w-4 h-4" />
              {lang === "bn" ? "সংবাদসমূহ" : "Topics"}
            </Link>

            <Link
              href="/methodology"
              className={`flex items-center gap-1.5 transition-colors ${
                pathname === "/methodology" 
                  ? "text-emerald-800 font-bold border-b-2 border-emerald-700 pb-0.5" 
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              {lang === "bn" ? "পদ্ধতি ও মানদণ্ড" : "Methodology"}
            </Link>

            <Link
              href="/about"
              className={`flex items-center gap-1.5 transition-colors ${
                pathname === "/about" 
                  ? "text-emerald-800 font-bold border-b-2 border-emerald-700 pb-0.5" 
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Info className="w-4 h-4" />
              {lang === "bn" ? "আমাদের সম্পর্কে" : "About Us"}
            </Link>

            <Link
              href="/admin"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                pathname.startsWith("/admin")
                  ? "bg-stone-900 text-[#f7f4ee] shadow-xs"
                  : "bg-[#ece6db] text-stone-800 hover:bg-[#e4ddcf] border border-[#ded5c5]"
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              {lang === "bn" ? "সম্পাদকীয় CMS" : "Editorial CMS"}
            </Link>
          </nav>

          {/* Language Switcher */}
          <div className="flex items-center gap-1 bg-[#ebe4d7] p-1 rounded-xl border border-[#ded5c5] text-xs">
            <Globe className="w-3.5 h-3.5 ml-1.5 text-stone-500" />
            <button
              onClick={() => setLang("bilingual")}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                lang === "bilingual"
                  ? "bg-[#ffffff] text-stone-900 shadow-xs font-bold"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              Bilingual
            </button>
            <button
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                lang === "en"
                  ? "bg-[#ffffff] text-stone-900 shadow-xs font-bold"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang("bn")}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                lang === "bn"
                  ? "bg-[#ffffff] text-stone-900 shadow-xs font-bold"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              বাংলা
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
