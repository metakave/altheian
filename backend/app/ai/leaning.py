from typing import Any, Dict, Iterable, Optional

# Position of each source tendency on the Left (-1) .. Right (+1) axis.
# Tendencies not on this axis (e.g. analytical, official-source-heavy,
# government-friendly) are ignored for the meter.
SPECTRUM_WEIGHTS = {
    "left-leaning": -1.0,
    "centre-left": -0.5,
    "centrist": 0.0,
    "centre-right": 0.5,
    "right-leaning": 1.0,
}

# Score thresholds for the label shown on the meter.
LEFT_THRESHOLD = -0.25
RIGHT_THRESHOLD = 0.25


def compute_leaning(tendencies: Iterable[Optional[str]]) -> Dict[str, Any]:
    """Aggregate per-source tendencies into one topic-level leaning meter.

    Returns: {"label": "left"|"center"|"right", "score": float in [-1, 1],
              "sample_size": int}. score is None-safe: with no spectrum
    labels the meter reads center with sample_size 0.
    """
    weights = []
    for t in tendencies:
        key = (t or "").strip().lower()
        if key in SPECTRUM_WEIGHTS:
            weights.append(SPECTRUM_WEIGHTS[key])

    if not weights:
        return {"label": "center", "score": 0.0, "sample_size": 0, "blind_spot": None}

    score = round(sum(weights) / len(weights), 3)
    if score <= LEFT_THRESHOLD:
        label = "left"
    elif score >= RIGHT_THRESHOLD:
        label = "right"
    else:
        label = "center"

    # Blind spot: at least two Left/Right-rated sources, all from one side.
    left_n = sum(1 for w in weights if w < 0)
    right_n = sum(1 for w in weights if w > 0)
    blind_spot = None
    if left_n + right_n >= 2:
        if left_n == 0:
            blind_spot = "left"   # no Left-leaning coverage
        elif right_n == 0:
            blind_spot = "right"  # no Right-leaning coverage

    return {"label": label, "score": score, "sample_size": len(weights), "blind_spot": blind_spot}
