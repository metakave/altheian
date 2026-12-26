export type LeaningAxis = "left" | "center" | "right" | "untracked";

const LEFT_TENDENCIES = new Set([
  "left-leaning",
  "centre-left",
  "center-left",
  "progressive",
  "opposition-friendly",
]);

const RIGHT_TENDENCIES = new Set([
  "right-leaning",
  "centre-right",
  "center-right",
  "conservative",
  "nationalist",
  "religious-political",
  "government-friendly",
  "state-aligned",
]);

const CENTER_TENDENCIES = new Set([
  "centrist",
  "center",
  "neutral",
  "balanced",
]);

/**
 * Classifies an article's tendency string onto the Left / Center / Right axis.
 * Off-axis categories (e.g., analytical, official-source-heavy, investigative, unclear)
 * are transparently marked as "untracked" rather than silently dropped.
 */
export function classifyTendency(tendency?: string | null): LeaningAxis {
  if (!tendency) return "untracked";
  const key = tendency.trim().toLowerCase();
  if (LEFT_TENDENCIES.has(key)) return "left";
  if (RIGHT_TENDENCIES.has(key)) return "right";
  if (CENTER_TENDENCIES.has(key)) return "center";
  return "untracked";
}

export const AXIS_META: Record<
  LeaningAxis,
  {
    en: string;
    bn: string;
    pillClass: string;
    barColor: string;
  }
> = {
  left: {
    en: "Lean Left",
    bn: "বাম-ঘেঁষা",
    pillClass: "leaning-left",
    barColor: "leaning-left",
  },
  center: {
    en: "Center",
    bn: "মধ্যপন্থী",
    pillClass: "leaning-center",
    barColor: "leaning-center",
  },
  right: {
    en: "Lean Right",
    bn: "ডান-ঘেঁষা",
    pillClass: "leaning-right",
    barColor: "leaning-right",
  },
  untracked: {
    en: "Untracked",
    bn: "অশ্রেণিভুক্ত",
    pillClass: "bg-[#0b82c6] text-white border-[#096da6]",
    barColor: "bg-stone-400",
  },
};
