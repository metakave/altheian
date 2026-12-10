"use client";

export interface Leaning {
  label: "left" | "center" | "right";
  score: number; // -1 (left) .. +1 (right)
  sample_size: number;
  blind_spot?: "left" | "right" | null;
}

interface LeaningMeterProps {
  leaning?: Leaning | null;
  lang: "en" | "bn" | "bilingual";
}

const LABELS = {
  left: { en: "Left", bn: "বাম" },
  center: { en: "Center", bn: "মধ্য" },
  right: { en: "Right", bn: "ডান" },
};

export default function LeaningMeter({ leaning, lang }: LeaningMeterProps) {
  if (!leaning) return null;

  // Map score (-1..1) to a 0..100% marker position.
  const pos = Math.min(100, Math.max(0, ((leaning.score + 1) / 2) * 100));
  const active = LABELS[leaning.label];
  const name =
    lang === "bilingual" ? `${active.en} / ${active.bn}` : lang === "bn" ? active.bn : active.en;
  const noData = leaning.sample_size === 0;

  return (
    <div className="mb-4" aria-label={`Political leaning: ${active.en}`}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">
          {lang === "bn" ? "রাজনৈতিক অবস্থান:" : "Political Leaning:"}
        </span>
        <span
          className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
            leaning.label === "left"
              ? "bg-blue-100 text-blue-950 border-blue-300"
              : leaning.label === "right"
                ? "bg-rose-100 text-rose-950 border-rose-300"
                : "bg-stone-100 text-stone-900 border-stone-300"
          }`}
        >
          {name}
          {noData ? (lang === "bn" ? " (অপর্যাপ্ত তথ্য)" : " (limited data)") : ""}
        </span>
      </div>

      <div className="relative h-2.5 w-full rounded-full overflow-hidden flex border border-[#130f40]/10">
        <div className="h-full w-1/3 bg-blue-500" />
        <div className="h-full w-1/3 bg-stone-300" />
        <div className="h-full w-1/3 bg-rose-500" />
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-stone-900 shadow-sm"
          style={{ left: `${pos}%` }}
        />
      </div>

      {leaning.blind_spot && (
        <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-0.5 rounded-md border bg-amber-100 text-amber-950 border-amber-300">
          <span aria-hidden="true">⚠</span>
          <span>
            {leaning.blind_spot === "left"
              ? lang === "bn"
                ? "ব্লাইন্ড স্পট: বাম-ঘেঁষা কোনো প্রতিবেদন নেই"
                : "Blind spot: no Left-leaning coverage"
              : lang === "bn"
                ? "ব্লাইন্ড স্পট: ডান-ঘেঁষা কোনো প্রতিবেদন নেই"
                : "Blind spot: no Right-leaning coverage"}
          </span>
        </div>
      )}

      <div className="flex justify-between text-[10px] font-semibold text-stone-500 mt-1">
        <span>{lang === "bn" ? "বাম" : "Left"}</span>
        <span>{lang === "bn" ? "মধ্য" : "Center"}</span>
        <span>{lang === "bn" ? "ডান" : "Right"}</span>
      </div>
    </div>
  );
}
