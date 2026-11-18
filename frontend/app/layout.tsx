import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Altheian • Multi-Source News Comparison & Framing Engine",
  description: "Objective, multi-source news comparison and analysis platform for Bangladesh. Detects discrepancies, framing biases, and coverage gaps across major news outlets.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#f7f4ee] text-[#1c1917] font-sans">
        {children}
      </body>
    </html>
  );
}
