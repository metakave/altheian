# Ground News Feature Plan for Altheian (Per News Item)

**Status:** Planned (not yet built, except where marked Done)
**Source references:** Two Ground News article pages reviewed (North Korea ballistic missile story; Houthi Red Sea ports story).
**Scope:** Features that apply to each individual news item (topic) in Altheian.

---

## 1. Already done

| Feature | Status | Where |
|---|---|---|
| Left / Center / Right political leaning meter | Done | Home topic cards and topic detail page |
| Blind spot indicator (one-sided coverage warning) | Done | Same meter component (`LeaningMeter`) |

---

## 2. Recommended features (planned)

### 2.1 Per-source leaning pills
- **What Ground does:** each source in the list carries a small "Lean Left" / "Center" / "Lean Right" pill.
- **For Altheian:** show the existing `tendency` mapping as a pill on each row in the source list (`TransparentSourceList`).
- **Effort:** Low. Data already exists per source.

### 2.2 "Untracked" label for unrated sources
- **What Ground does:** sources with no bias rating are grouped under an "Untracked bias" heading.
- **For Altheian:** sources whose tendency is off the Left/Right axis (e.g. analytical, official-source-heavy) get an "Untracked" label instead of being silently ignored.
- **Effort:** Low.

### 2.3 Leaning tabs on the source list
- **What Ground does:** All / Left / Center / Right tabs with counts; clicking filters the sources.
- **For Altheian:** same tabs on the topic detail page source list.
- **Effort:** Medium (frontend filter state + counts).

### 2.4 Distribution bar with headline percentage
- **What Ground does:** a split bar (e.g. L 50% / C 30% / R 20%) with a sentence: "50% of the sources lean Left."
- **For Altheian:** a compact version on each topic card, under the meter.
- **Effort:** Low to Medium. `BiasFramingMap` already has the data.

### 2.5 Per-story split on related stories
- **What Ground does:** similar-story cards show each story's split, e.g. "50% Right coverage: 18 sources."
- **For Altheian:** on each topic card, show the leaning split plus the number of sources behind it.
- **Effort:** Medium. Needs the topic-level split data exposed on the list endpoint.

### 2.6 Sample size shown next to every meter
- **Why:** Ground's two pages show very different mixes (45 rated vs 56 rated sources), and the total count doesn't match the rated count. Altheian should always show "based on N rated sources" beside the meter.
- **Effort:** Low. `sample_size` already exists in the API.

### 2.7 Reporting source and freshness
- **What Ground does:** names the outlet that broke the story and shows "Last Updated X minutes ago."
- **For Altheian:** show the earliest outlet (from the timeline) as "First reported by" and the last update time.
- **Effort:** Low. The timeline and `updated_at` already exist.

### 2.8 AI summary feedback link
- **What Ground does:** "Does this summary seem wrong?" under the AI summary.
- **For Altheian:** a feedback link that stores a correction request for the editorial team.
- **Effort:** Medium (needs a feedback table and admin view).

---

## 3. Gaps that need a new data source

These cannot be built from current data. They need a reviewed source or an editorial decision before any build.

### 3.1 Factuality rating per outlet
- **What Ground does:** rates each outlet's factual reporting (paywalled on Ground).
- **Gap:** Altheian has no factuality data.
- **Options:**
  - **Manual table:** editors maintain a reviewed list of outlets with a factuality rating.
  - **AI estimate:** the model rates outlets from their reporting. Faster, but unreviewed, which conflicts with Altheian's editorial rules.
- **Recommendation:** manual table, reviewed by an editor, shown with a "reviewed on" date.

### 3.2 Ownership per outlet
- **What Ground does:** shows who owns each outlet (paywalled on Ground).
- **Gap:** Altheian has no ownership data.
- **Recommendation:** same manual table as 3.1, with an ownership field and a source citation for each entry.

### 3.3 "Sources mostly out of" count
- **What Ground shows:** "Sources are mostly out of (0)" with no explanation.
- **Gap:** unclear meaning; not recommended to copy.

---

## 4. Not recommended for Altheian

- **Blind spot as an "absence" warning only:** Altheian's warning should stay tied to the two-sided rule (see the built feature), so it isn't triggered by a single source.
- **Copying paywalled data:** factuality and ownership should come from our own reviewed table, not scraped from Ground.

---

## 5. Suggested order of work

1. Sample size next to meter (2.6) and "Untracked" label (2.2): low effort, improves accuracy.
2. Per-source pills (2.1) and distribution bar (2.4).
3. Leaning tabs (2.3) and per-story split (2.5).
4. Reporting source and freshness (2.7).
5. AI summary feedback (2.8).
6. Factuality and ownership (3.1, 3.2): only after the data source is decided.

---

## 6. Open decisions

- Factuality and ownership data source: manual table or AI estimate? (Recommendation: manual table.)
- Who reviews the manual table, and how often?
