3rd September 2026

**Outline for Altheian AI News Comparison Model**

**Proposed by Nadia Islam**

1. **Core vision**

Altheian will be a clutter-free news comparison and analysis platform.

The user should not need to visit multiple crowded news websites to understand one political, economic or public-interest issue. Altheian will collect reporting from several sources, summarise the core facts, compare how different outlets covered the same event, and provide clear analytical insight.

The goal is not to replace journalism, but to help readers understand:

* what happened,  
* who reported it,  
* how different outlets framed it,  
* whether there are discrepancies,  
* what is missing,  
* whether the coverage appears left-leaning, centrist, right-leaning, government-friendly, opposition-friendly, state-aligned, sensationalist, analytical or unclear,  
* and where the reader can go to read the original source.

2. **Primary use case**

A reader comes to Altheian to understand one political or economic news event.

Example:

A major Bangladesh-China agreement is reported by Prothom Alo, Kaler Kantho, Ittefaq, Janakantha, Desh Rupantar, bdnews24, Bangla Tribune and others.

Instead of opening every site separately, the reader sees one clean Altheian page containing:

* a neutral summary of the event, How do we define Neutral? How do I tell Algorithm for Netural?  
* a list of all sources that covered it,  
* a comparison of how each outlet framed it,  
* key discrepancies between reports,  
* missing questions or unexplained issues,  
* ideological or editorial tendency of the coverage,  
* links to the original articles.

**3\. Initial source focus**

The first phase should focus on Bangladeshi political, economic and public-interest news.

Possible sources include:

* Prothom Alo,  
* bdnews24,  
* Bangla Tribune,  
* Kaler Kantho,  
* Ittefaq,  
* Janakantha,  
* Desh Rupantar,  
* Daily Star Bangla,  
* Jugantor,  
* Samakal,  
* Manab Zamin,  
* Naya Diganta,  
* Dhaka Tribune,  
* UNB,  
* BSS,  
* government press releases where relevant,  
* opposition party statements where relevant,  
* civil society or rights organisation statements where relevant.  
* International examples such as BBC, CNN, Al Jazeera, Reuters and Fox News can be used later for global news comparison.

**4\. What the AI should produce for each news topic**

Each topic page should contain the following sections.

**A. Neutral headline**  
A clear headline that does not copy partisan or promotional framing.

Example:

“Bangladesh and China announce new areas of cooperation, details of financing remain unclear”

Not:

“Historic diplomatic success for Bangladesh”

**B. Short summary**  
A concise summary of the event based on multiple sources.

The summary should separate confirmed information from claims.

Example:

“Several Bangladeshi outlets reported that Bangladesh and China discussed cooperation on infrastructure, trade and regional connectivity. Officials described the visit positively, but the available reports provide limited detail on financing terms, implementation timelines or parliamentary scrutiny.”

**C. Source list**  
A simple list showing:

* source name,  
* article headline,  
* publication time, if available,  
* author, if available,  
* link to original article,  
* whether the article is news, opinion, editorial, interview or agency copy.

\[This is important for transparency and attribution.\]

**D. Source-by-source comparison**  
For each source, Altheian should show:

* what the source emphasised,  
* what claims it reported,  
* who it quoted,  
* what it omitted,  
* whether the tone was neutral, positive, negative, celebratory, alarmist or analytical,  
* whether the report relied mainly on official statements,  
* whether it included independent experts, opposition voices or affected citizens.

**E. Ideological or editorial tendency**  
The AI should classify the coverage where evidence allows.

Possible labels:

* left-leaning,  
* centre-left,  
* centrist,  
* centre-right,  
* right-leaning,  
* government-friendly,  
* opposition-friendly,  
* state-aligned,  
* corporate-interest aligned,  
* religious-political,  
* nationalist,  
* sensationalist,  
* analytical,  
* investigative,  
* official-source-heavy,  
* unclear.

The classification should always include a confidence level:

* high confidence,  
* medium confidence,  
* low confidence,  
* insufficient evidence.

Important: the model should classify the article’s framing, not permanently label the whole outlet unless there is enough evidence.

Example:

“Prothom Alo’s report appears official-source-heavy and moderately positive in tone. Confidence: medium.”

**F. Discrepancy detection**

The AI should identify differences between reports.

Examples:

* one source says 13 agreements, another says 17 MoUs,  
* one source says police fired first, another says protesters attacked first,  
* one source says the meeting lasted two hours, another says four hours,  
* one outlet describes an event as a success, another says it was controversial,  
* some outlets mention casualties, others omit them,  
* some outlets mention corruption allegations, others avoid them.

\[The model should not force a conclusion. It should say when the evidence is unresolved.\]

Example:

“Reports differ on the number of agreements signed. This may be because some outlets counted only government-level MoUs, while others included party-level or supplementary documents. The available sources do not fully clarify this.”

**G. Coverage gaps**

The AI should identify what is missing from the coverage.

Examples:

* no financial details,  
* no public copy of agreement,  
* no opposition response,  
* no expert analysis,  
* no affected community voice,  
* no environmental assessment,  
* no human rights angle,  
* no parliamentary oversight,  
* no historical comparison,  
* no data source,  
* no explanation of legal implications.

\[This is one of Altheian’s most important features.\]

**H. Timeline**

For each topic, the page should show when different outlets published their reports.

Example:

* 10:15 am, bdnews24 first reported the event,  
* 11:05 am, Prothom Alo published a report,  
* 12:20 pm, Bangla Tribune added official reaction,  
* 3:00 pm, Kaler Kantho published a more positive version,  
* 6:30 pm, opposition reaction appeared in another outlet.

\[This helps readers understand who reported early, who followed later, and whether the framing changed over time.\]

**I. “What we know, what we do not know”**

Every major topic should have a simple evidence box.

Example:

Known:

Bangladesh and China held official talks.  
Several cooperation areas were announced.  
Multiple outlets reported MoUs or joint statements.

Claimed:

Officials claimed the visit would improve economic cooperation.  
Some analysts described it as diplomatically significant.

Unclear:

Exact financial obligations.  
Whether all documents are public.  
Whether agreements are legally binding.  
Long-term cost, debt and implementation risks.

**5\. Editorial behaviour expected from the AI**

The AI should be neutral, but not passive.

It should not praise governments, leaders, political parties or foreign powers. It should also not attack them without evidence.

The model should focus on:

* evidence,  
* public interest,  
* accountability,  
* human rights,  
* democracy,  
* transparency,  
* institutional scrutiny,  
* public money,  
* policy consequences.

It should avoid:

* propaganda language,  
* leader-centred praise,  
* nationalist rhetoric,  
* religious-political framing,  
* party slogans,  
* unverified claims,  
* sensationalism.

The tone should be calm, precise and analytical.

**6\. User experience vision**

The Altheian page should be clean, fast and readable.

The reader should see:

* the main summary first,  
* the comparison table,  
* the discrepancy analysis,  
* the source links,  
* optional deeper analysis.

The site should not feel like a typical cluttered news website.

Design principles:

* minimal visual noise,  
* no intrusive pop-ups,  
* no autoplay video,  
* no clickbait layout,  
* no excessive banners,  
* clean typography,  
* strong mobile readability,  
* simple topic pages,  
* clear source attribution,  
* visible original links.  
* If ads are used, they should be minimal, clean and preferably placed at the bottom or in a non-intrusive area. Ideally, the platform should avoid ads in the early stage and prioritise trust.

**7\. Reader value**

Altheian should save readers time and improve their understanding.

The reader should be able to answer:

* What happened?  
* Which outlets covered it?  
* Which outlets ignored it or underplayed it, if data supports that?  
* Which outlet used government language?  
* Which outlet used opposition framing?  
* Which outlet gave deeper analysis?  
* Which outlet omitted important details?  
* Are there contradictions between reports?  
* What should I still be sceptical about?  
* Where can I read the original article?

**8\. Important distinction**

Altheian is not simply a news aggregator.

A normal aggregator shows headlines and links.

Altheian should add intelligence:

* comparison,  
* framing analysis,  
* discrepancy detection,  
* editorial tendency classification,  
* omission detection,  
* timeline tracking,  
* public-interest questions,  
* accountability-focused summaries.

\[This analytical layer is the core product.\]

**9\. Possible additional features**

**A. Bias map**

For each issue, show a simple visual map of source framing.

Example:

* Government-friendly,  
* opposition-friendly,  
* neutral,  
* analytical,  
* sensationalist,  
* unclear.

**B. Source reliability notes**

Over time, Altheian may develop source profiles showing patterns such as:

* frequent official-source dependency,  
* frequent sensational headlines,  
* strong party alignment,  
* strong investigative work,  
* delayed corrections,  
* good source diversity.

This should be evidence-based, not assumed.

**C. “Missing voices” feature**

The model can identify who was not heard.

Example:

* workers,  
* students,  
* minorities,  
* women,  
* local residents,  
* opposition parties,  
* independent experts,  
* rights groups,  
* business groups,  
* environmental specialists.

**D. Reader mode**

A very simple page where users can read only:

* summary,  
* key differences,  
* original source links.

**E. Deep analysis mode**

An expanded version for journalists, researchers, students and policy readers.

This can include:

* source comparison tables,  
* framing patterns,  
* timeline,  
* quote comparison,  
* missing evidence,  
* accountability questions.

**F. Topic archive**

Each major issue can have an archive page.

Example:

“Bangladesh-China Relations”

This page can collect all related news, timelines, agreements, controversies and analysis.

**10\. Output format for each news topic**

A typical Altheian topic page may look like this:

* Headline  
* Short neutral summary  
* Key facts  
* What different sources reported  
* Comparison table  
* Discrepancies  
* Framing analysis  
* Political or editorial tendency  
* What is missing  
* Timeline of coverage  
* Public-interest questions  
* Original source links  
* Related topics

**11\. Non-negotiable requirements**

The AI must not:

* invent facts,  
* invent sources,  
* pretend to have read articles it has not accessed,  
* classify political leaning without evidence,  
* present official claims as facts,  
* copy whole articles from source websites,  
* hide original source links,  
* use inflammatory language,  
* make unsupported accusations.

The AI must:

* attribute information to sources,  
* show uncertainty,  
* link to original articles,  
* separate facts from claims,  
* identify discrepancies,  
* be transparent about limitations,  
* use clean and careful language.

**12\. Final product idea in one sentence**

Altheian should be a clean, intelligent news comparison platform that helps readers understand political and economic news across multiple sources by summarising the facts, comparing framing, detecting discrepancies and showing what remains unclear.