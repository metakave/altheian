"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "@/lib/ThemeContext";
import { Newspaper, SlidersHorizontal, Globe, Info, Menu, X } from "lucide-react";

interface NavbarProps {
  lang: "en" | "bn" | "bilingual";
  setLang: (lang: "en" | "bn" | "bilingual") => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const pathname = usePathname();
  const { theme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: lang === "bn" ? "সংবাদসমূহ" : "Topics", icon: Newspaper },
    { href: "/methodology", label: lang === "bn" ? "পদ্ধতি ও মানদণ্ড" : "Methodology", icon: SlidersHorizontal },
    { href: "/about", label: lang === "bn" ? "আমাদের সম্পর্কে" : "About Us", icon: Info },
  ];

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors ${
        theme === "blue"
          ? "bg-white/95 border-[#e2edf6] shadow-2xs"
          : "bg-[#f7f4ee]/90 border-[#eae4d8]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0">
            <div
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center p-1 sm:p-1.5 shadow-xs group-hover:scale-105 transition-all shrink-0 ${
                theme === "blue"
                  ? "bg-[#dceff8] border border-[#bcdbf0]"
                  : "bg-[#e8e2d5] border border-[#ded5c5]"
              }`}
            >
              <Image
                src="/altheian-logo.svg"
                alt="Altheian Symbol"
                width={15}
                height={30}
                className="h-5 sm:h-6 w-auto object-contain"
                priority
              />
            </div>
            <div className="min-w-0">
              <Image
                src="/logo-navy.png"
                alt="ALTHEIAN"
                width={115}
                height={17}
                className="h-3.5 sm:h-[17px] w-auto object-contain"
                priority
              />
              <p className="hidden sm:block text-[10.5px] text-stone-500 font-medium tracking-wide truncate">
                {lang === "bn" ? "নিরপেক্ষ সংবাদ তুলনা ও বিশ্লেষণ" : "News Comparison & Framing Engine"}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    active
                      ? "text-emerald-800 font-bold border-b-2 border-emerald-700 pb-0.5"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher + Mobile Menu Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className={`flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 rounded-lg sm:rounded-xl border text-[11px] sm:text-xs ${
                theme === "blue" ? "bg-[#dceff8] border-[#bcdbf0]" : "bg-[#ebe4d7] border-[#ded5c5]"
              }`}
            >
              <Globe className="w-3.5 h-3.5 ml-1 text-stone-500 hidden sm:block" />
              <button
                onClick={() => setLang("bn")}
                className={`px-2 sm:px-2.5 py-1 rounded-md sm:rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
                  lang === "bn"
                    ? "bg-[#ffffff] text-stone-900 shadow-xs font-bold"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                বাংলা
              </button>
              <button
                onClick={() => setLang("bilingual")}
                className={`px-2 sm:px-2.5 py-1 rounded-md sm:rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
                  lang === "bilingual"
                    ? "bg-[#ffffff] text-stone-900 shadow-xs font-bold"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                {lang === "bn" ? "দ্বিভাষিক" : "Dual"}
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-2 sm:px-2.5 py-1 rounded-md sm:rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
                  lang === "en"
                    ? "bg-[#ffffff] text-stone-900 shadow-xs font-bold"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className={`md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer ${
                theme === "blue"
                  ? "bg-[#f4f8fc] border-[#d0e2f0] text-[#003060]"
                  : "bg-[#ebe4d7] border-[#ded5c5] text-stone-800"
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-t px-4 py-3 space-y-1 ${
            theme === "blue"
              ? "bg-white border-[#dbe8f3]"
              : "bg-[#f7f4ee] border-[#ded5c5]"
          }`}
        >
          <p className="text-[11px] text-stone-500 font-medium px-2 pb-2 border-b border-[#eee8db]">
            {lang === "bn" ? "নিরপেক্ষ সংবাদ তুলনা ও বিশ্লেষণ" : "News Comparison & Framing Engine"}
          </p>
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#dceff8] text-[#003060]"
                    : "text-stone-700 hover:bg-[#f4f8fc]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
