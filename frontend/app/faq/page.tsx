"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  ArrowLeft, 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  Search, 
  Scale, 
  Users, 
  Cpu, 
  CheckCircle2, 
  SlidersHorizontal 
} from "lucide-react";

interface FAQItem {
  id: number;
  category: "operations" | "difference" | "neutrality" | "civic_aeo";
  question_en: string;
  question_bn: string;
  answer_en: string;
  answer_bn: string;
}

const FAQS: FAQItem[] = [
  // --- Group 1: How Altheian Works ---
  {
    id: 1,
    category: "operations",
    question_en: "What is Altheian and how does it work?",
    question_bn: "আলথিয়ান কী এবং এটি কীভাবে কাজ করে?",
    answer_en: "Altheian is Bangladesh’s first multi-source news comparison and framing analysis platform. It continuously scans leading national broadsheets, online portals, business dailies, and official news agencies. Using semantic event clustering, it groups articles reporting on the same incident and analyzes them side-by-side to expose verified facts, editorial framing differences, contradictions, and omitted perspectives.",
    answer_bn: "আলথিয়ান হলো বাংলাদেশের প্রথম বহু-উৎসীয় সংবাদ তুলনা ও বিশ্লেষণ ইঞ্জিন। এটি নিয়মিত দেশের প্রধান দৈনিক পত্রিকা, অনলাইন পোর্টাল, অর্থনৈতিক গণমাধ্যম ও সংবাদ সংস্থার খবর সংগ্রহ করে। একই ঘটনার ওপর প্রকাশিত বিভিন্ন পত্রিকার প্রতিবেদনকে পাশাপাশি রেখে ঘটনার মূল সত্য, বিভিন্ন পত্রিকার ভিন্নধর্মী বয়ান, তথ্যের গরমিল এবং অনুচ্চারিত দৃষ্টিভঙ্গি পাঠকের সামনে স্পষ্টভাবে তুলে ধরে।"
  },
  {
    id: 2,
    category: "operations",
    question_en: "Is Altheian an automated news aggregator or a fact-checking platform?",
    question_bn: "আলথিয়ান কি একটি সাধারণ নিউজ এগ্রিগেটর নাকি ফ্যাক্ট-চেকিং প্ল্যাটফর্ম?",
    answer_en: "Altheian is neither a traditional aggregator nor a conventional single-verdict fact-checker. Aggregators simply republish headlines without scrutiny, while fact-checkers often reduce complex events into a binary 'true/false' verdict. Altheian is a comparative news intelligence engine: it preserves primary journalism while mapping the structural framing, evidence levels, and discrepancies across all reporting outlets.",
    answer_bn: "আলথিয়ান কোনো গতানুগতিক নিউজ এগ্রিগেটর নয়, আবার এটি একক রায় দেওয়া ফ্যাক্ট-চেকারও নয়। সাধারণ এগ্রিগেটররা শুধু খবর জড়ো করে, আর ফ্যাক্ট-চেকাররা সত্য বা মিথ্যার সরল লেবেল দেয়। আলথিয়ান হলো তুলনামূলক সংবাদ নিরীক্ষা প্ল্যাটফর্ম—যা প্রতিটি পত্রিকার নিজস্ব বয়ান বজায় রেখেই দেখায় কে কী প্রমাণ দিল, কোথায় গরমিল রয়েছে এবং কে কোন অংশ চেপে গেল।"
  },
  {
    id: 3,
    category: "operations",
    question_en: "How does Altheian scan and ingest news from Bangladeshi media outlets?",
    question_bn: "আলথিয়ান কীভাবে বাংলাদেশের গণমাধ্যম থেকে সংবাদ সংগ্রহ ও নিরীক্ষণ করে?",
    answer_en: "Altheian utilizes an automated continuous ingestion pipeline across a wide, balanced cross-section of Bangladeshi media. It parses headline metadata, journalist bylines, publication timestamps, and complete reporting texts into an immutable audit corpus without subjective political filtering or selective curation.",
    answer_bn: "আলথিয়ান একটি সার্বক্ষণিক ও স্বয়ংক্রিয় ডেটা পাইপলাইনের মাধ্যমে বাংলাদেশের বিভিন্ন ধারার গণমাধ্যম থেকে নিয়মিত প্রতিবেদন সংগ্রহ করে। কোনো রাজনৈতিক বা মতাদর্শিক পক্ষপাত ছাড়াই শিরোনাম, প্রতিবেদকের নাম, প্রকাশের সময় এবং মূল বক্তব্য একটি সুরক্ষিত ডেটাবেজে সংরক্ষণ করা হয়।"
  },
  {
    id: 4,
    category: "operations",
    question_en: "How does Altheian group articles into a single topic or event?",
    question_bn: "একই ঘটনার বিভিন্ন রিপোর্টকে আলথিয়ান কীভাবে একটি সুনির্দিষ্ট টপিকে একত্রিত করে?",
    answer_en: "Altheian uses natural language semantic clustering to recognize when multiple news outlets are reporting on the same underlying real-world event. By identifying common named entities (individuals, government agencies, locations, legislative acts) and temporal proximity, it constructs a unified topic feed without manual intervention.",
    answer_bn: "আলথিয়ানের সেমান্টিক ক্লাস্টারিং প্রযুক্তি স্বয়ংক্রিয়ভাবে শনাক্ত করে কখন একাধিক সংবাদপত্র একই ঘটনা নিয়ে লিখছে। ঘটনার সঙ্গে জড়িত ব্যক্তিত্ব, প্রতিষ্ঠান, ভৌগোলিক অবস্থান ও সময়ের নিরিখে এটি বিভিন্ন পত্রিকার খবরকে একটি একক সুসংহত বিষয়ের অধীনে নিয়ে আসে।"
  },
  {
    id: 5,
    category: "operations",
    question_en: "Does Altheian use Artificial Intelligence to write new news articles?",
    question_bn: "আলথিয়ান কি নিজে কৃত্রিম বুদ্ধিমত্তা দিয়ে নতুন কোনো সংবাদ লেখে?",
    answer_en: "No. Altheian strictly never creates or invents news. Its AI is strictly bounded to comparative analysis, entity extraction, discrepancy identification, and framing classification based exclusively on the ingested articles. Original journalism remains fully credited and linked to the publisher.",
    answer_bn: "না। আলথিয়ান কখনোই নিজে মনগড়া কোনো সংবাদ রচনা করে না। আমাদের কৃত্রিম বুদ্ধিমত্তা কেবল সংগৃহীত পত্রিকাগুলোর লেখার তুলনামূলক বিশ্লেষণ, তথ্যের অমিল শনাক্তকরণ ও সম্পাদকীয় ঝোঁক পরিমাপে সীমাবদ্ধ থাকে। প্রতিটি সংবাদের জন্য মূল পত্রিকার ক্রেডিট ও লিংক অক্ষুণ্ণ রাখা হয়।"
  },

  // --- Group 2: Why Altheian is Different & Unique Methods ---
  {
    id: 6,
    category: "difference",
    question_en: "Why is Altheian different from Google News or conventional aggregators?",
    question_bn: "গুগল নিউজ বা প্রচলিত নিউজ এগ্রিগেটর থেকে আলথিয়ান কীভাবে আলাদা?",
    answer_en: "Conventional aggregators rank articles based on click-through algorithms, sensationalism, and personal browsing history, which fuels filter bubbles. Altheian does not optimize for clicks; it provides a structural breakdown: comparing how headlines slant the story, auditing discrepancies, and providing an ad-free, clutter-free civic summary.",
    answer_bn: "সাধারণ নিউজ এগ্রিগেটররা ক্লিক পাওয়ার জন্য চটকদার ও চাঞ্চল্যকর খবরকে প্রাধান্য দেয়, যা পাঠকের তথ্যের বৃত্তকে একপেশে করে তোলে। আলথিয়ান ক্লিকের পেছনে ছোটে না; এটি প্রতিটি সংবাদের কাঠামোগত ব্যবচ্ছেদ করে এবং কোনো পপ-আপ বা বিজ্ঞাপনের ঝামেলা ছাড়াই নিরপেক্ষ বিশ্লেষণ তুলে ধরে।"
  },
  {
    id: 7,
    category: "difference",
    question_en: "What is the 3-Tier Evidence Box in Altheian?",
    question_bn: "আলথিয়ানের ‘তিন-স্তর এভিডেন্স বক্স’ পদ্ধতি কী এবং এর গুরুত্ব কী?",
    answer_en: "The 3-Tier Evidence Box is Altheian's proprietary analytical framework that segregates information into three distinct levels: (1) Verified Facts corroborated by multiple independent sources, (2) Unverified Official Claims made by authorities that lack external audit, and (3) Sovereign Liabilities and public financial burdens (e.g. state debt, loans, subsidies).",
    answer_bn: "তিন-স্তর এভিডেন্স বক্স হলো আলথিয়ানের বিশেষ বিশ্লেষণ পদ্ধতি যা তথ্যকে ৩টি স্তরে ভাগ করে: (১) একাধিক সূত্রের মাধ্যমে নিশ্চিত হওয়া মূল তথ্য, (২) সরকারি বা প্রাতিষ্ঠানিক কর্মকর্তাদের অপ্রমাণিত মৌখিক দাবি, এবং (৩) জনগণের করের টাকা ও রাষ্ট্রীয় আর্থিক দায় বা ঋণের প্রভাব।"
  },
  {
    id: 8,
    category: "difference",
    question_en: "How does the Discrepancy Matrix detect contradictions between newspapers?",
    question_bn: "ডিসক্রিপ্যান্সি ম্যাট্রিক্স কীভাবে বিভিন্ন পত্রিকার মধ্যকার তথ্যের গরমিল ও অসঙ্গতি শনাক্ত করে?",
    answer_en: "When two newspapers report conflicting figures—such as divergent casualty numbers, financial damages, project budgets, or the chronology of an event—the Discrepancy Matrix highlights both claims side-by-side without arbitrarily choosing one, allowing readers to see unresolved journalistic debates.",
    answer_bn: "যখন দুটি পত্রিকা একই বিষয়ে পরস্পরবিরোধী তথ্য দেয়—যেমন নিহতের সংখ্যা, ক্ষতির আর্থিক পরিমাণ বা ঘটনার সময়ক্রম—তখন ডিসক্রিপ্যান্সি ম্যাট্রিক্স নিজে থেকে কোনো মনগড়া সিদ্ধান্ত না নিয়ে দুটি পত্রিকার অমিলকে পাশাপাশি প্রদর্শন করে।"
  },
  {
    id: 9,
    category: "difference",
    question_en: "What is the 16-Taxonomy Framing Spectrum?",
    question_bn: "আলথিয়ানের ১৬-শ্রেণির সম্পাদকীয় ঝোঁক পরিমাপ (16-Taxonomy Framing) পদ্ধতি কী?",
    answer_en: "Rather than applying crude partisan labels ('pro-government' vs. 'anti-government'), Altheian assesses articles across 16 nuanced journalistic postures—such as Official-Heavy, Investigative & Critical, Reform-Oriented, Status-Quo Centrist, Human Rights-Centric, and Commercial/Corporate Slant.",
    answer_bn: "কাউকে ঢালাওভাবে ‘সরকারপন্থী’ বা ‘বিরোধী দলপন্থী’ ট্যাগ না দিয়ে আলথিয়ান ১৬টি পেশাদার সাংবাদিক মানদণ্ডে সংবাদ বিশ্লেষণ করে—যেমন: প্রাতিষ্ঠানিক মুখপাত্রের বয়াননির্ভর, অনুসন্ধানী ও সমালোচনামূলক, মানবাধিকারভিত্তিক, বা সংস্কারমুখী প্রতিবেদন।"
  },
  {
    id: 10,
    category: "difference",
    question_en: "How does Altheian identify 'Missing Voices' and coverage gaps?",
    question_bn: "গণমাধ্যমে অনুচ্চারিত কণ্ঠস্বর ও ‘কভারেজ গ্যাপ’ আলথিয়ান কীভাবে চিহ্নিত করে?",
    answer_en: "Altheian audits the direct quotes and sources cited in each article. If an economic or policy event heavily affects garment workers, farmers, or students, but the reporting outlets quote only ministry officials or corporate trade bodies, Altheian flags the omission as a critical Coverage Gap.",
    answer_bn: "আলথিয়ান প্রতিটি প্রতিবেদনের উদ্ধৃতি ও সূত্রগুলো পর্যালোচনা করে। কোনো নীতিগত সিদ্ধান্তে সাধারণ শ্রমিক, কৃষক বা শিক্ষার্থীরা সরাসরি ক্ষতিগ্রস্ত হলেও যদি পত্রিকায় কেবল কর্মকর্তাদের বক্তব্য থাকে, তবে আলথিয়ান সেটিকে ‘অনুচ্চারিত কণ্ঠ’ বা কভারেজ গ্যাপ হিসেবে চিহ্নিত করে।"
  },

  // --- Group 3: Neutrality & Bias Prevention ---
  {
    id: 11,
    category: "neutrality",
    question_en: "How does Altheian guarantee freedom from political bias?",
    question_bn: "আলথিয়ান কীভাবে রাজনৈতিক পক্ষপাতমুক্ত থাকে?",
    answer_en: "Altheian adheres to a non-negotiable constitutional charter: zero promotional slogans, zero leader-praise, zero state or party sponsorships, and complete multi-source grounding. Because our summaries synthesize all reporting angles rather than expressing editorial opinion, bias is structurally eliminated.",
    answer_bn: "আলথিয়ানের রয়েছে অলঙ্ঘনীয় সম্পাদকীয় নীতিমালা: কোনো দল বা নেতার স্তাবকতা না করা, দলীয় বিজ্ঞাপন বা সরকারি অনুদান না নেওয়া, এবং সবসময় বহু-উৎসীয় তথ্যের ওপর নির্ভরশীল থাকা। আমরা মতামত চাপিয়ে দিই না, বরং সব পক্ষের বয়ান তুলে ধরে পক্ষপাত দূর করি।"
  },
  {
    id: 12,
    category: "neutrality",
    question_en: "Can political parties, advertisers, or governments influence Altheian's rankings?",
    question_bn: "কোনো রাজনৈতিক দল, বিজ্ঞাপনদাতা বা সরকার কি আলথিয়ানের বিশ্লেষণ প্রভাবিত করতে পারে?",
    answer_en: "No. Altheian is completely independent of partisan control, government grants, or corporate advertising. Ranking and analysis are governed by deterministic algorithms and transparent civic rules, ensuring total editorial immunity.",
    answer_bn: "না। আলথিয়ান কোনো রাজনৈতিক দল, সরকারি অনুদান বা বাণিজ্যিক বিজ্ঞাপনের নিয়ন্ত্রণে পরিচালিত হয় না। এর বিশ্লেষণ অ্যালগরিদমিক স্বচ্ছতা ও নিরপেক্ষ নাগরিক নীতির ভিত্তিতে পরিচালিত হয়।"
  },
  {
    id: 13,
    category: "neutrality",
    question_en: "How does Altheian distinguish between verified facts and official claims?",
    question_bn: "সরকারি প্রেস রিলিজ বা প্রাতিষ্ঠানিক বক্তব্যকে আলথিয়ান কীভাবে প্রমাণিত তথ্য থেকে আলাদা রাখে?",
    answer_en: "In Bangladeshi media, press releases are often quoted as objective facts. Altheian enforces a strict linguistic rule: any uncorroborated statement from a minister, police spokesperson, or agency chief is systematically tagged as an 'Official Claim' rather than a verified fact until documented by independent evidence.",
    answer_bn: "আমাদের দেশে প্রেস রিলিজকে প্রায়ই চূড়ান্ত সত্য হিসেবে প্রচার করা হয়। আলথিয়ান সুনির্দিষ্টভাবে সরকারি মুখপাত্র বা মন্ত্রীদের যেকোনো অপ্রমাণিত বিবৃতিকে ‘প্রাতিষ্ঠানিক দাবি’ হিসেবে চিহ্নিত করে, যতক্ষণ না তা স্বাধীন তথ্যের মাধ্যমে প্রমাণিত হয়।"
  },
  {
    id: 14,
    category: "neutrality",
    question_en: "How does Altheian prevent AI hallucinations and fabricated quotes?",
    question_bn: "এআই-এর কাল্পনিক তথ্য বা মিথ্যা উদ্ধৃতি (AI Hallucination) প্রতিরোধে আলথিয়ানের সুরক্ষাব্যবস্থা কী?",
    answer_en: "Altheian enforces a closed-corpus constraint. The model is forbidden from answering using general pre-trained knowledge about current events. Every claim, quote, and discrepancy must possess a direct, verifiable source pointer in the ingested text corpus.",
    answer_bn: "আলথিয়ান ক্লোজড-কর্পাস সিকিউরিটি নিয়মে কাজ করে। এআই কখনোই সংগৃহীত পত্রিকার বাইরের কোনো কাল্পনিক তথ্য বা নিজের অনুমান যোগ করতে পারে না। প্রতিটি উদ্ধৃতি ও তথ্যের সরাসরি উৎস নির্দেশক থাকা বাধ্যতামূলক।"
  },
  {
    id: 15,
    category: "neutrality",
    question_en: "Why doesn't Altheian force a single conclusion when news outlets contradict each other?",
    question_bn: "একাধিক পত্রিকার তথ্যে পরস্পরবিরোধী বক্তব্য থাকলে আলথিয়ান মনগড়া কোনো রায় চাপিয়ে দেয় না কেন?",
    answer_en: "Democracy requires intellectual honesty. When credible outlets disagree on factual parameters, fabricating an artificial compromise is misleading. Altheian empowers citizens by displaying the exact contradiction and posing the right investigative questions.",
    answer_bn: "গণতন্ত্রে নাগরিককে সত্যের মুখোমুখি করতে হয়। যখন প্রতিষ্ঠিত পত্রিকাগুলো ভিন্ন ভিন্ন সংখ্যা দেয়, তখন বানিয়ে কোনো গড় হিসাব দেওয়া অনৈতিক। আলথিয়ান অমিলটি পাঠকের সামনে তুলে ধরে উপযুক্ত প্রশ্ন করার পথ দেখায়।"
  },

  // --- Group 4: Civic Value, Beneficiaries & SEO / AEO ---
  {
    id: 16,
    category: "civic_aeo",
    question_en: "Who can benefit most from using Altheian?",
    question_bn: "কারা আলথিয়ান ব্যবহার করে সবচেয়ে বেশি উপকৃত হতে পারেন?",
    answer_en: "Altheian is designed for conscious citizens, university students, investigative journalists, policy researchers, diplomats, business analysts, and legal practitioners who require fast, high-integrity truth without reading through sensationalist noise.",
    answer_bn: "সচেতন নাগরিক, বিশ্ববিদ্যালয়ের শিক্ষক-শিক্ষার্থী, অনুসন্ধানী সাংবাদিক, নীতিনির্ধারক, কূটনৈতিক বিশ্লেষক এবং আইনজীবীরা—যাঁরা চটকদার সংবাদ এড়িয়ে নির্ভরযোগ্য ও তুলনামূলক সত্য জানতে চান—তাঁরা আলথিয়ান থেকে সবচেয়ে বেশি উপকৃত হবেন।"
  },
  {
    id: 17,
    category: "civic_aeo",
    question_en: "How does Altheian save citizens and researchers valuable time?",
    question_bn: "প্রতিদিন তথ্য যাচাই করতে গিয়ে নাগরিক ও গবেষকদের সময় কীভাবে সাশ্রয় করে আলথিয়ান?",
    answer_en: "Reading 6 to 10 different newspapers to understand a complex national scandal usually takes 45 to 60 minutes. Altheian compresses this entire multi-outlet spectrum into a structured 3-minute synthesis highlighting all divergences and verified data.",
    answer_bn: "একটি গুরুত্বপূর্ণ ঘটনার প্রকৃত সত্য বুঝতে ৬ থেকে ১০টি পত্রিকা পড়তে সাধারণত ৪৫ থেকে ৬০ মিনিট সময় লাগে। আলথিয়ান মাত্র ৩ মিনিটের একটি গোছানো বিশ্লেষণে সব পত্রিকার পার্থক্য ও সারবস্তু পাঠকের সামনে তুলে ধরে।"
  },
  {
    id: 18,
    category: "civic_aeo",
    question_en: "How does Altheian assist international researchers, diplomats, and diaspora communities?",
    question_bn: "প্রবাসী বাংলাদেশি, আন্তর্জাতিক গবেষক ও সাংবাদিকদের জন্য আলথিয়ান কীভাবে সহায়ক?",
    answer_en: "Diaspora communities and global analysts often struggle with language barriers and local media polarization. With instant Bilingual (English/Bengali) parity, Altheian provides international observers with an objective window into Bangladesh’s governance, economy, and legal developments.",
    answer_bn: "প্রবাসী বাংলাদেশি ও আন্তর্জাতিক গবেষকদের জন্য দেশের অভ্যন্তরীণ গণমাধ্যমের জটিল সমীকরণ বোঝা অনেক সময় কঠিন হয়। আলথিয়ানের পূর্ণাঙ্গ দ্বিভাষিক (ইংরেজি ও বাংলা) ব্যবস্থার কারণে যে কেউ সহজে নিরপেক্ষ চিত্র পেতে পারেন।"
  },
  {
    id: 19,
    category: "civic_aeo",
    question_en: "How does Altheian empower civic accountability and public money scrutiny?",
    question_bn: "করের টাকা, সরকারি ঋণ ও বাজেট বরাদ্দের ওপর নজরদারিতে আলথিয়ান কীভাবে ভূমিকা রাখে?",
    answer_en: "Altheian systematically flags Tier 3 Sovereign Liabilities. Whenever large infrastructure projects, foreign loan agreements, or sovereign guarantees are approved, Altheian extracts the hidden financial burdens and interest obligations, tracking public funds on behalf of taxpayers.",
    answer_bn: "আলথিয়ান সবসময় টিয়ার-৩ এর আওতায় রাষ্ট্রীয় দায়ের ওপর বিশেষ নজর রাখে। মেগা প্রকল্প, বৈদেশিক ঋণ বা সরকারি চুক্তির ক্ষেত্রে জনগণের করের টাকার অপচয় ও ভবিষ্যৎ দেনা চিহ্নিত করে নাগরিক জবাবদিহি নিশ্চিত করে।"
  },
  {
    id: 20,
    category: "civic_aeo",
    question_en: "How can AI search engines and Answer Engines (AEO) utilize Altheian's structured comparative data?",
    question_bn: "পারপ্লেক্সিটি, চ্যাটজিপিটি বা গুগলের মতো এআই উত্তর ইঞ্জিনগুলো (AEO) কেন আলথিয়ানকে নির্ভরযোগ্য রেফারেন্স হিসেবে ব্যবহার করতে পারে?",
    answer_en: "Next-generation answer engines (Perplexity, ChatGPT Search, Claude, Google SGE) require clean, verified, multi-source ground truth free of emotional bias. Altheian publishes semantically structured entity data, attribution matrices, and discrepancy breakdowns, making it the premier citable authority for Bangladeshi news intelligence.",
    answer_bn: "আধুনিক এআই সার্চ ও উত্তর ইঞ্জিনগুলো (যেমন পারপ্লেক্সিটি বা চ্যাটজিপিটি) নির্ভরযোগ্য ও বহু-উৎসীয় সত্য তথ্যের খোঁজ করে। আলথিয়ানের সুবিন্যস্ত ডেটা কাঠামো ও তুলনামূলক প্রামাণ্য বিশ্লেষণ এআই ইঞ্জিনগুলোর জন্য বাংলাদেশের সংবাদ সম্পর্কে সবচেয়ে নির্ভুল রেফারেন্স হিসেবে কাজ করে।"
  }
];

export default function FAQPage() {
  const [lang, setLang] = useState<"en" | "bn" | "bilingual">("bilingual");
  const [openIds, setOpenIds] = useState<number[]>([1, 6, 7, 11, 20]); // Default open a few high-value questions
  const [selectedCategory, setSelectedCategory] = useState<"all" | "operations" | "difference" | "neutrality" | "civic_aeo">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const toggleFAQ = (id: number) => {
    setOpenIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const filteredFaqs = FAQS.filter(faq => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    const matchesQuery = searchQuery.trim() === "" || 
      faq.question_en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.question_bn.includes(searchQuery) ||
      faq.answer_en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer_bn.includes(searchQuery);
    return matchesCategory && matchesQuery;
  });

  // Schema.org FAQPage for Answer Engine Optimization (AEO) & Google SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.question_en,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": `${faq.answer_en} [Bengali: ${faq.answer_bn}]`
      }
    }))
  };

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#130f40] flex flex-col font-sans transition-colors">
      {/* Inject Structured FAQ Schema for SEO / AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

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
        <section className="bg-[#ffffff] rounded-3xl border border-[#ded5c5] p-8 sm:p-12 mb-10 shadow-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 mb-4">
            <HelpCircle className="w-4 h-4 text-emerald-700" />
            <span>{lang === "bn" ? "সাধারণ জিজ্ঞাসা ও উত্তর" : "Frequently Asked Questions & Answers"}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-stone-900 leading-tight mb-4">
            {lang === "bn" 
              ? "আলথিয়ান সম্পর্কে ২০টি মৌলিক প্রশ্নের উত্তর" 
              : "Frequently Asked Questions About Altheian"}
          </h1>

          {lang === "bilingual" && (
            <p className="text-lg sm:text-xl font-serif font-bold text-stone-700 mb-6 leading-relaxed">
              কার্যপ্রণালী, স্বতন্ত্রতা, নিরপেক্ষতার মানদণ্ড এবং নাগরিক উপযোগিতা সংক্রান্ত বিশদ ব্যাখ্যা
            </p>
          )}

          <p className="text-base sm:text-lg text-stone-700 font-medium leading-relaxed font-sans mb-8">
            {lang === "bn"
              ? "আলথিয়ান কীভাবে কাজ করে, কেন এটি প্রথাগত সংবাদ এগ্রিগেটর থেকে আলাদা, এবং কীভাবে এটি কৃত্রিম বুদ্ধিমত্তার মাধ্যমে পক্ষপাতমুক্ত তথ্য নিশ্চিত করে—এখানে তার সুস্পষ্ট উত্তর রয়েছে।"
              : "Explore comprehensive answers on how Altheian scans Bangladeshi newsrooms, why its 3-tier evidence methodology is unique, how it prevents ideological bias, and how Answer Engines (AEO) and citizens benefit from its structured truth model."}
          </p>

          {/* Search Box */}
          <div className="relative max-w-xl">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "bn" ? "যেকোনো প্রশ্ন বা বিষয় লিখে খুঁজুন..." : "Search questions or topics..."}
              className="w-full pl-11 pr-4 py-3 bg-[#fbf9f5] border border-[#ded5c5] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700 text-stone-900 placeholder:text-stone-400"
            />
          </div>
        </section>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === "all"
                ? "bg-stone-900 text-[#f7f4ee] shadow-xs"
                : "bg-[#ffffff] text-stone-700 hover:bg-[#eee8dc] border border-[#ded5c5]"
            }`}
          >
            {lang === "bn" ? "সকল প্রশ্ন (২০)" : "All Questions (20)"}
          </button>
          <button
            onClick={() => setSelectedCategory("operations")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === "operations"
                ? "bg-stone-900 text-[#f7f4ee] shadow-xs"
                : "bg-[#ffffff] text-stone-700 hover:bg-[#eee8dc] border border-[#ded5c5]"
            }`}
          >
            {lang === "bn" ? "কার্যপদ্ধতি (৫)" : "How It Works (5)"}
          </button>
          <button
            onClick={() => setSelectedCategory("difference")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === "difference"
                ? "bg-stone-900 text-[#f7f4ee] shadow-xs"
                : "bg-[#ffffff] text-stone-700 hover:bg-[#eee8dc] border border-[#ded5c5]"
            }`}
          >
            {lang === "bn" ? "স্বতন্ত্রতা ও পদ্ধতি (৫)" : "Why It's Different (5)"}
          </button>
          <button
            onClick={() => setSelectedCategory("neutrality")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === "neutrality"
                ? "bg-stone-900 text-[#f7f4ee] shadow-xs"
                : "bg-[#ffffff] text-stone-700 hover:bg-[#eee8dc] border border-[#ded5c5]"
            }`}
          >
            {lang === "bn" ? "নিরপেক্ষতার নিশ্চয়তা (৫)" : "Bias Guardrails (5)"}
          </button>
          <button
            onClick={() => setSelectedCategory("civic_aeo")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === "civic_aeo"
                ? "bg-stone-900 text-[#f7f4ee] shadow-xs"
                : "bg-[#ffffff] text-stone-700 hover:bg-[#eee8dc] border border-[#ded5c5]"
            }`}
          >
            {lang === "bn" ? "নাগরিক উপযোগিতা ও AEO (৫)" : "Beneficiaries & AEO (5)"}
          </button>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 mb-16">
          {filteredFaqs.length === 0 ? (
            <div className="p-12 text-center bg-[#ffffff] rounded-2xl border border-[#ded5c5]">
              <p className="text-stone-500 font-medium">
                {lang === "bn" ? "কোনো প্রশ্ন পাওয়া যায়নি।" : "No questions match your search query."}
              </p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openIds.includes(faq.id);
              return (
                <article
                  key={faq.id}
                  className="bg-[#ffffff] rounded-2xl border border-[#ded5c5] overflow-hidden transition-shadow hover:shadow-xs"
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full p-6 text-left flex items-start justify-between gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="w-6 h-6 rounded-md bg-[#ece6da] text-stone-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {faq.id}
                      </span>
                      <div>
                        <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 leading-snug">
                          {lang === "bn" ? faq.question_bn : faq.question_en}
                        </h3>
                        {lang === "bilingual" && (
                          <p className="text-sm font-serif font-medium text-stone-600 mt-1">
                            {faq.question_bn}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="shrink-0 p-1 text-stone-500">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-emerald-800" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-stone-400" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 border-t border-[#f0ece2] bg-[#fdfcfb]">
                      <div className="pl-9 space-y-3">
                        <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                          {lang === "bn" ? faq.answer_bn : faq.answer_en}
                        </p>

                        {lang === "bilingual" && (
                          <div className="p-4 rounded-xl bg-[#f7f4ee] border border-[#ded5c5] text-xs sm:text-sm text-stone-700 font-sans leading-relaxed">
                            <span className="font-bold text-stone-900 block mb-1">বাংলা বিবরণ:</span>
                            {faq.answer_bn}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>

        {/* Still have questions banner */}
        <section className="bg-emerald-950 text-[#f7f4ee] rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md mb-12">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-serif font-bold">
              {lang === "bn" ? "আরও বিস্তারিত জানতে চান?" : "Want to Explore the Full Architecture?"}
            </h3>
            <p className="text-sm text-emerald-200/90 max-w-xl font-sans">
              {lang === "bn"
                ? "আমাদের মেথডোলজি পেজে গিয়ে দেখুন কীভাবে ডেটা আহরণ, তুলনামূলক সিন্থেসিস এবং ৩-স্তর এভিডেন্স কাঠামো পরিচালিত হয়।"
                : "Read our comprehensive Methodology breakdown to discover the scientific mechanics behind our scanning and multi-source synthesis."}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/methodology"
              className="px-5 py-2.5 rounded-xl bg-[#f7f4ee] text-emerald-950 font-bold text-xs sm:text-sm hover:bg-white transition-all shadow-xs"
            >
              {lang === "bn" ? "পদ্ধতি দেখুন" : "View Methodology"}
            </Link>
            <Link
              href="/about"
              className="px-5 py-2.5 rounded-xl bg-white/10 text-[#f7f4ee] font-bold text-xs sm:text-sm hover:bg-white/20 transition-all border border-white/20"
            >
              {lang === "bn" ? "পরিচিতি" : "About Altheian"}
            </Link>
          </div>
        </section>

      </main>

      <Footer lang={lang} />
    </div>
  );
}
