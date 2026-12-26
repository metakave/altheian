"use client";

import type { Leaning } from "./LeaningMeter";
import { formatNumber } from "@/lib/bn";

interface LeaningBarProps {
  leaning?: Leaning | null;
  sourceCount: number;
  lang: "en" | "bn" | "bilingual";
  variant?: "compact" | "callout" | "lead";
}

function getSegments(leaning?: Leaning | null) {
  // Derive honest 3-segment visual weights from the leaning score (-1..+1)
  // while avoiding fake exact percentages when sample_size is 0.
  if (!leaning || leaning.sample_size === 0) {
    return { left: 33, center: 34, right: 33, active: "center" as const, hasData: false };
  }
  const s = Math.max(-1, Math.min(1, leaning.score)); // -1 (left) .. +1 (right)
  // Smooth distribution that centers at s=0 (20 / 60 / 20) and tilts strongly as |s| -> 1
  const leftRaw = Math.max(0.05, 0.33 - s * 0.42);
  const rightRaw = Math.max(0.05, 0.33 + s * 0.42);
  const centerRaw = Math.max(0.1, 0.60 - Math.abs(s) * 0.45);
  const total = leftRaw + centerRaw + rightRaw;
  const left = Math.round((leftRaw / total) * 100);
  const right = Math.round((rightRaw / total) * 100);
  const center = Math.max(0, 100 - left - right);

  return { left, center, right, active: leaning.label, hasData: true };
}

const LABELS = {
  left: { en: "Left", bn: "বাম" },
  center: { en: "Center", bn: "মধ্য" },
  right: { en: "Right", bn: "ডান" },
};

export default function LeaningBar({
  leaning,
  sourceCount,
  lang,
  variant = "compact",
}: LeaningBarProps) {
  const seg = getSegments(leaning);
  const activeLabel = LABELS[seg.active];
  const dominantPct = seg[seg.active];
  const sampleSize = leaning?.sample_size ?? 0;

  const sourcesText =
    lang === "bn"
      ? `${formatNumber(sourceCount, lang)} টি উৎস`
      : `${sourceCount} ${sourceCount === 1 ? "source" : "sources"}`;

  if (variant === "compact") {
    return (
      <div className="flex flex-wrap items-center gap-2.5 text-[12px] text-stone-600">
        <div
          className="flex h-2 w-24 shrink-0 overflow-hidden rounded-[2px] gap-[1px] bg-white/80"
          aria-label={`Coverage leaning: ${activeLabel.en}`}
        >
          <div
            className="h-full bg-[#e05d3a] transition-all"
            style={{ width: `${seg.left}%`, opacity: seg.hasData ? 1 : 0.35 }}
          />
          <div
            className="h-full bg-[#94a3b8] transition-all"
            style={{ width: `${seg.center}%`, opacity: seg.hasData ? 1 : 0.35 }}
          />
          <div
            className="h-full bg-[#0b82c6] transition-all"
            style={{ width: `${seg.right}%`, opacity: seg.hasData ? 1 : 0.35 }}
          />
        </div>
        <span className="font-medium leading-tight">
          {seg.hasData ? (
            lang === "bn" ? (
              <>
                <span className="font-bold text-stone-900">
                  {formatNumber(dominantPct, lang)}% {activeLabel.bn}
                </span>{" "}
                ঝোঁক · {sourcesText}
                <span className="text-stone-400"> (যাচাইকৃত: {formatNumber(sampleSize, lang)})</span>
              </>
            ) : (
              <>
                <span className="font-bold text-stone-900">{dominantPct}% {activeLabel.en}</span> tilt · {sourcesText}
              </>
            )
          ) : (
            <span>
              {lang === "bn" ? `${sourcesText} · অপর্যাপ্ত তথ্য` : `${sourcesText} · Unrated`}
            </span>
          )}
        </span>
      </div>
    );
  }

  const barHeight = variant === "lead" ? "h-6" : "h-5";
  const textSize = variant === "lead" ? "text-[11px]" : "text-[10px]";

  return (
    <div className="w-full" aria-label={`Coverage leaning distribution: ${activeLabel.en}`}>
      <div
        className={`flex ${barHeight} w-full overflow-hidden rounded-[4px] gap-[1.5px] bg-white/80 font-bold text-white ${textSize} leading-none`}
      >
        <div
          className={`flex items-center justify-center px-1 truncate ${seg.hasData ? "bg-[#e05d3a]" : "bg-[#f1b6a6] text-stone-900"}`}
          style={{ width: `${seg.left}%` }}
          title={`${lang === "bn" ? LABELS.left.bn : LABELS.left.en}: ${formatNumber(seg.left, lang)}%`}
        >
          {seg.left >= 18 ? `${lang === "bn" ? "বাম" : "L"}${seg.hasData ? ` ${formatNumber(seg.left, lang)}%` : ""}` : ""}
        </div>
        <div
          className={`flex items-center justify-center px-1 truncate ${seg.hasData ? "bg-[#52606d]" : "bg-[#cbd5e1] text-stone-900"}`}
          style={{ width: `${seg.center}%` }}
          title={`${lang === "bn" ? LABELS.center.bn : LABELS.center.en}: ${formatNumber(seg.center, lang)}%`}
        >
          {seg.center >= 18 ? `${lang === "bn" ? "মধ্য" : "C"}${seg.hasData ? ` ${formatNumber(seg.center, lang)}%` : ""}` : ""}
        </div>
        <div
          className={`flex items-center justify-center px-1 truncate ${seg.hasData ? "bg-[#0b82c6]" : "bg-[#9fd0ec] text-stone-900"}`}
          style={{ width: `${seg.right}%` }}
          title={`${lang === "bn" ? LABELS.right.bn : LABELS.right.en}: ${formatNumber(seg.right, lang)}%`}
        >
          {seg.right >= 18 ? `${lang === "bn" ? "ডান" : "R"}${seg.hasData ? ` ${formatNumber(seg.right, lang)}%` : ""}` : ""}
        </div>
      </div>

      <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-stone-500">
        <span>
          {seg.hasData ? (
            lang === "bn" ? (
              <>
                <span className="font-semibold text-stone-800">{activeLabel.bn}</span>-ঘেঁষা প্রবণতা ({formatNumber(sampleSize, lang)} রেটেড উৎস)
              </>
            ) : (
              <>
                <span className="font-semibold text-stone-800">{activeLabel.en}</span>-leaning balance · based on {sampleSize} rated
              </>
            )
          ) : (
            lang === "bn" ? "অপর্যাপ্ত রেটেড উৎস (তুলনামূলক তথ্য সীমিত)" : "Limited rated leaning data"
          )}
        </span>
        <span className="font-mono font-semibold text-stone-700 shrink-0">{sourcesText}</span>
      </div>
    </div>
  );
}
