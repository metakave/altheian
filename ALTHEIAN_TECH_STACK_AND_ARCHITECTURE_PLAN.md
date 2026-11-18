# Altheian: Comprehensive Tech Stack & Architectural Blueprint
**A High-Performance, Scalable News Comparison & Analytical Platform**

---

## 1. Executive Summary & Architectural Philosophy

Altheian is designed to transcend standard news aggregation by providing real-time, multi-source framing analysis, discrepancy detection, coverage gap identification, and timeline reconstruction for Bangladeshi political, economic, and public-interest news.

To deliver **sub-50ms page load speeds** under heavy concurrent visitor loads, maintain **zero database strain on public reads**, and support an **asynchronous AI ingestion and editorial verification pipeline**, the architecture is built around three foundational design rules:

1. **Strict Decoupling of Ingestion, Editorial, and Serving**: Public readers should never touch or compete with the database or background AI workloads. Public traffic is served via Edge Caching / Stale-While-Revalidate static pages.
2. **Asynchronous, Event-Driven AI Intelligence**: The GDELT polling, full-text web scraping, embedding generation, story clustering, and multi-source LLM comparative analysis run entirely in background queues.
3. **Human-in-the-Loop Editorial Verification (CMS)**: While the AI analyzes framing, discrepancies, and omissions, human editors retain complete governance to audit, refine, merge, or publish topic cards via a specialized CMS.

```
                      +-----------------------------+
                      |   GDELT DOC 2.0 API & News  |
                      +--------------+--------------+
                                     | (Time-sliced 15m polling)
                                     v
                      +-----------------------------+
                      |  Python Ingestion & Scraper |
                      | (Trafilatura, Newspaper4k)  |
                      +--------------+--------------+
                                     |
                                     v
                      +-----------------------------+
                      | Background Task Queue/Worker|
                      |   (Redis + Celery / ARQ)    |
                      +--------------+--------------+
                                     |
                                     v
                      +-----------------------------+
                      |  AI Clustering & Analysis   |
                      | (Embeddings, HDBSCAN, LLMs) |
                      +--------------+--------------+
                                     |
                                     v
                      +-----------------------------+
                      |    PostgreSQL 16 + pgvector |
                      |    (Relational & Vector DB) |
                      +--------------+--------------+
                                     |
             +-----------------------+-----------------------+
             |                                               |
             v                                               v
+-------------------------+                     +-------------------------+
|  Editorial CMS (Admin)  |                     |  Next.js Public App     |
|  - Topic Approval       |                     |  - Static / ISR (Edge)  |
|  - Diff Review & Split  |                     |  - Sub-50ms TTFB        |
+------------+------------+                     +------------+------------+
             |                                               |
             +-----------------> Cloudflare CDN <------------+
                                (Global Edge Cache)
                                         |
                                         v
                                [ End Users / Readers ]
```

---

## 2. Decoupled vs. Monolithic Architecture: The Verdict

### The Verdict: Decoupled Architecture
A decoupled architecture is non-negotiable for Altheian's specific performance and technical requirements.

| Layer | Recommended Choice | Rationale |
| :--- | :--- | :--- |
| **Public Frontend** | **Next.js (App Router, React Server Components)** | Pre-renders topic pages into static HTML using **Incremental Static Regeneration (ISR)**. Can be deployed on Vercel or Cloudflare. Provides instant edge response times without touching your backend DB. |
| **Backend API & Ingestion Engine** | **Python (FastAPI + Celery / ARQ)** | Python is the undisputed industry standard for: GDELT API integration, web scraping, Bengali NLP processing, sentence embeddings, clustering algorithms (HDBSCAN), and LLM structured prompt pipelines. |
| **Editorial CMS** | **Next.js Tailored Dashboard (or Payload CMS 3.0)** | Custom side-by-side news comparison diff viewer, bias adjustment controls, and publication workflows built directly with TypeScript, Tailwind CSS, and Shadcn UI. |
| **Database** | **PostgreSQL 16 + pgvector + Redis** | Single, robust database for structured relational news data and vector embeddings, backed by Redis for queueing and query caching. |

### Why Monolithic (e.g., standard Django or Rails) Fails Here:
- News scraping, DOM parsing of 15+ news portals, and multi-step LLM analysis are long-running, blocking operations. If bundled into a standard web monolith, incoming public traffic spikes will starve AI worker threads.
- Public readers reading static topic analysis pages do not need runtime database queries. Serving public reads via edge-cached static pages completely isolates visitor spikes from ingestion and database load.

---

## 3. Recommended Technology Stack

### 3.1. Public Frontend (Presentation Layer)
* **Framework**: **Next.js 15+ (App Router)**
* **Rendering Strategy**:
  * **Incremental Static Regeneration (ISR)** (`revalidate = 300` or on-demand webhook invalidation).
  * **React Server Components (RSC)**: Delivers 0 KB client-side JavaScript for pure reading content. Fast, light, and optimized for low-bandwidth mobile connections across Bangladesh.
* **Styling**: **Vanilla CSS / Modern CSS Variables + Tailwind CSS** (with customized typography optimized for Unicode Bengali fonts like *Hind Siliguri*, *Noto Sans Bengali*, and *Kalpurush*).
* **State & Data Fetching**: Server-side data fetching with TanStack Query (React Query) only for interactive client widgets (e.g., live filters, bias map slider).
* **Target Performance**: Lighthouse Score: 98-100, Core Web Vitals: LCP < 0.8s, CLS = 0, FID/INP < 50ms.

### 3.2. Backend API & Ingestion Pipeline (Data & AI Layer)
* **Language & Framework**: **Python 3.12+ with FastAPI**
  * Asynchronous endpoints (`async def`) for ultra-high throughput I/O operations.
  * Pydantic v2 for data validation and schema serialization.
* **Worker & Job Queue**: **Celery** or **ARQ** backed by **Redis (Valkey)**.
  * Handles time-sliced GDELT polling, rate-limited HTTP fetching, full-text parsing, vector generation, and LLM inference jobs.
* **Scraping & HTML Extraction**:
  * **Trafilatura** & **Newspaper4k**: High-speed, robust main text extraction with boilerplate removal (stripping ads, navigation, and related news widgets).
  * **Playwright (Python)**: Fallback worker for dynamic client-rendered JavaScript news outlets.
  * **curl_cffi / httpx**: Asynchronous HTTP client with connection pooling, automatic retries, and browser TLS fingerprint impersonation to bypass Cloudflare anti-bot blocks on major news portals.

### 3.3. Database & Caching Layer
* **Primary Database**: **PostgreSQL 16+**
  * Structured relational data: Outlets, Articles, Topic Clusters, Source Comparisons, Framing Discrepancies, Editorial Revisions, Audit Logs.
* **Vector Search Extension**: **pgvector**
  * Stores 768-dim or 1536-dim vector embeddings directly in PostgreSQL using **HNSW (Hierarchical Navigable Small World)** indexes for cosine similarity search. Eliminates the overhead of maintaining a separate standalone vector database (like Pinecone or Milvus).
* **Full-Text Search**: PostgreSQL Full-Text Search with `pg_trgm` (trigram matching) for rapid Bengali keyword and headline search.
* **Connection Pooling**: **PgBouncer** to handle thousands of concurrent queries without connection exhaustion.
* **Caching & Queue Store**: **Redis 7.2+ (or Valkey)**
  * Queue broker for ingestion tasks.
  * Cache layer for frequently requested API summaries and hot topics.
  * Distributed locks (`Redlock`) to prevent duplicate ingestion of the same news article across workers.

### 3.4. AI & NLP Pipeline
* **Clustering Engine**:
  * **Sentence Transformers / OpenAI / Cohere Embeddings**: Generates semantic embeddings of headlines and lead paragraphs.
  * **HDBSCAN / Agglomerative Clustering**: Unsupervised clustering algorithm that automatically groups varying outlets reporting on the same event into a cohesive topic cluster without requiring a predefined cluster count $k$.
* **LLM Analysis Engine**:
  * **Primary Model**: **Claude 3.5 Sonnet / GPT-4o** for deep multi-document discrepancy analysis, nuance extraction, and coverage gap detection.
  * **Extraction & Classification Model**: **Gemini 1.5 Flash / GPT-4o-mini** for high-volume, low-cost entity extraction, initial summarization, and headline normalization.
  * **Structured Outputs**: Implemented with **Instructor** or Pydantic Function Calling to enforce strict JSON schemas matching Altheian’s analytical format.

### 3.5. Serving, Edge, & Infrastructure
* **CDN & Edge Security**: **Cloudflare** (Enterprise or Pro plan)
  * Edge Caching with `stale-while-revalidate`.
  * Cloudflare WAF, DDoS protection, and SSL termination.
  * Bengali font caching and Brotli compression.
* **Hosting / Deployment**:
  * **Frontend (Next.js)**: Vercel or Cloudflare Pages / AWS ECS.
  * **Backend & Workers (FastAPI + Celery)**: Containerized Docker on AWS ECS (Fargate) / Hetzner Dedicated / DigitalOcean Kubernetes.
  * **Database**: Managed PostgreSQL (AWS RDS / Supabase Enterprise / Neon) with automated read replicas and daily snapshots.

---

## 4. GDELT Ingestion & Full-Text Scraping Pipeline

GDELT DOC 2.0 provides URLs and metadata, but **not** full article bodies. Altheian requires full text to perform rigorous discrepancy detection, quote verification, and tone analysis.

```
+-----------------------------------------------------------------------------------+
|                        GDELT INGESTION WORKFLOW                                   |
+-----------------------------------------------------------------------------------+
  1. Cron Trigger (Every 15 minutes)
     - Slices query: query=(sourcecountry:bg OR domainis:bd OR sourcelang:ben)
     - Mode: ArtList, MaxRecords: 250, Format: JSON
  2. URL Deduplication & Filtering
     - Canonicalize URL (strip utm_*, query strings, trailing slashes)
     - Check SHA-256 URL hash in Redis Bloom Filter / Postgres articles table
  3. Async Scraping Task Dispatched to Queue
     - Worker extracts full text, author, publish timestamp, lead image via Trafilatura
     - Cleans text (removes ads, clickbait disclaimers, repeated agency footers)
  4. Deduplication & Language Verification
     - Checks content SimHash or text MinHash (filters out duplicate syndicated agency copy)
     - Generates dense vector embedding of title + first 300 words
  5. Clustering Pipeline (Topic Grouping)
     - Compares embedding against active topic clusters within the last 48-72 hours
     - If cosine similarity >= 0.82 -> assigns to existing Topic Cluster
     - If no match -> stages as potential seed for a New Topic Cluster
```

### Scraping Resiliency Strategy:
Bangladeshi news outlets (Prothom Alo, Daily Star, bdnews24, Kaler Kantho, Jugantor, etc.) frequently alter DOM structures, implement aggressive rate limiting, or utilize Cloudflare Bot Management.
* **Extraction Fallback Chain**:
  1. Primary: `Trafilatura` (ultra-fast C-based text extractor).
  2. Secondary: `Newspaper4k` with customized CSS selector overrides per recognized domain.
  3. Tertiary: Headless browser (`Playwright`) with residential proxy rotation for protected sites.

---

## 5. AI Comparative Analysis Engine

To satisfy the non-negotiable editorial requirements outlined in `initial-draft.md`, the AI pipeline runs a multi-stage prompt orchestration workflow:

```
+-------------------------------------------------------------------------+
|                  AI COMPARATIVE ANALYSIS PIPELINE                       |
+-------------------------------------------------------------------------+
                                     |
                                     v
                       [ 3 to 15 Articles on Same Topic ]
                                     |
                                     v
                 +---------------------------------------+
                 |  Stage 1: Fact & Claim Extraction     |
                 |  - Extract key factual propositions   |
                 |  - Extract direct quotes & speakers   |
                 |  - Extract figures, dates, locations  |
                 +-------------------+-------------------+
                                     |
                                     v
                 +---------------------------------------+
                 |  Stage 2: Discrepancy Matrix Engine   |
                 |  - Compare numbers, casualties, times |
                 |  - Detect contradictory claims        |
                 |  - Flag unverified / official-only    |
                 +-------------------+-------------------+
                                     |
                                     v
                 +---------------------------------------+
                 |  Stage 3: Framing & Tendency Labeler  |
                 |  - Headline framing vs Body tone      |
                 |  - Source heavy vs Independent voices |
                 |  - Classify tendency + Confidence     |
                 +-------------------+-------------------+
                                     |
                                     v
                 +---------------------------------------+
                 |  Stage 4: Omissions & Evidence Box    |
                 |  - Missing voices & unasked questions |
                 |  - Construct "What We Know / Unclear" |
                 |  - Generate Neutral Synthesis Headline|
                 +-------------------+-------------------+
                                     |
                                     v
                         [ Structured Topic JSON ]
```

### Neutrality Algorithm Guidelines:
1. **Never Adopt Partisan Adjectives**: The headline and summary must exclude editorial adjectives ("historic", "unprecedented", "shameful", "conspiracy") unless inside a direct, attributed quote.
2. **Attribution Enforcer**: Every fact must cite the reporting outlet(s). If only one outlet reports an incident, it must be framed as *"Reported exclusively by bdnews24"* rather than established fact.
3. **Discrepancy Neutrality**: When outlets disagree (e.g., 13 agreements vs. 17 agreements), the AI must describe the divergence without prematurely declaring one correct unless an official public document is referenced.

---

## 6. Database Schema & Query Optimization

To achieve lightning-fast lookups and handle millions of page hits without lag, the relational schema is normalized, indexed with B-Tree, GIN, and HNSW indexes, and optimized for read-heavy operations.

```sql
-- Core Outlets Table
CREATE TABLE outlets (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    domain VARCHAR(150) NOT NULL,
    default_language VARCHAR(10) DEFAULT 'bn',
    editorial_profile JSONB DEFAULT '{}',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_outlets_domain ON outlets(domain);

-- Articles Harvested from GDELT & Scrapers
CREATE TABLE articles (
    id BIGSERIAL PRIMARY KEY,
    outlet_id INT REFERENCES outlets(id) ON DELETE CASCADE,
    url_hash CHAR(64) NOT NULL UNIQUE, -- SHA-256 of canonical URL
    original_url TEXT NOT NULL,
    title TEXT NOT NULL,
    author VARCHAR(150),
    published_at TIMESTAMPTZ,
    scraped_at TIMESTAMPTZ DEFAULT NOW(),
    content_text TEXT NOT NULL,
    summary TEXT,
    article_type VARCHAR(50) DEFAULT 'news', -- news, opinion, editorial, agency
    language VARCHAR(10) DEFAULT 'bn',
    embedding vector(1536), -- pgvector embedding for clustering
    metadata JSONB DEFAULT '{}'
);
CREATE INDEX idx_articles_outlet_published ON articles(outlet_id, published_at DESC);
CREATE INDEX idx_articles_embedding ON articles USING hnsw (embedding vector_cosine_ops);

-- Topic Clusters (The Core Page in Altheian)
CREATE TABLE topics (
    id BIGSERIAL PRIMARY KEY,
    slug VARCHAR(255) NOT NULL UNIQUE,
    status VARCHAR(30) DEFAULT 'draft', -- draft, ai_ready, reviewed, published, archived
    neutral_headline TEXT NOT NULL,
    neutral_summary TEXT NOT NULL,
    category VARCHAR(50) NOT NULL, -- politics, economy, foreign_affairs, judiciary, etc.
    evidence_box JSONB NOT NULL, -- { known: [], claimed: [], unclear: [] }
    discrepancies JSONB NOT NULL, -- list of detected contradictions
    coverage_gaps JSONB NOT NULL, -- list of missing voices, unanswered questions
    timeline JSONB NOT NULL, -- chronological publication timeline
    first_published_at TIMESTAMPTZ,
    last_updated_at TIMESTAMPTZ DEFAULT NOW(),
    published_at TIMESTAMPTZ,
    is_featured BOOLEAN DEFAULT FALSE,
    view_count BIGINT DEFAULT 0
);
CREATE INDEX idx_topics_published ON topics(status, published_at DESC) WHERE status = 'published';
CREATE INDEX idx_topics_featured ON topics(is_featured, published_at DESC) WHERE is_featured = TRUE;
CREATE INDEX idx_topics_slug ON topics(slug);

-- Mapping Table: Articles Belonging to a Topic
CREATE TABLE topic_articles (
    id BIGSERIAL PRIMARY KEY,
    topic_id BIGINT REFERENCES topics(id) ON DELETE CASCADE,
    article_id BIGINT REFERENCES articles(id) ON DELETE CASCADE,
    framing_analysis TEXT,
    tone VARCHAR(50), -- celebratory, neutral, critical, alarmist, analytical
    tendency VARCHAR(50), -- government-friendly, opposition-friendly, state-aligned, etc.
    confidence_level VARCHAR(20), -- high, medium, low, insufficient_evidence
    quotes_featured JSONB DEFAULT '[]',
    omissions JSONB DEFAULT '[]',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(topic_id, article_id)
);
CREATE INDEX idx_topic_articles_topic ON topic_articles(topic_id);
CREATE INDEX idx_topic_articles_article ON topic_articles(article_id);
```

### Database Query Optimization Rules:
1. **No Complex Joins on Public Reads**: When a topic page is viewed, do not run live joins across 5 tables. The compiled topic presentation payload (headline, summaries, source cards, discrepancy matrix, timeline) is stored as a pre-computed JSON document in Redis or served via static ISR pages.
2. **Read-Replicas**: Configure a Primary DB for ingestion/CMS writes and a Read-Replica for API read queries.
3. **Connection Pooling**: Use PgBouncer in transaction mode with a max pool size of 200 connections.

---

## 7. Serving & Performance Strategy: Achieving Sub-50ms TTFB

To withstand heavy traffic spikes without latency or site crashes:

```
[ Reader Browser ] 
        |
        v  (Request: /topic/bangladesh-china-agreement)
[ Cloudflare Edge Cache ]  -----(Cache HIT: < 30ms)-----> [ Return Static HTML ]
        |
        | (Cache MISS / Revalidation window expired)
        v
[ Next.js Server (Edge/Origin) ]
        |
        | (Checks local cache or fetches pre-rendered ISR page)
        v
[ Redis Cache (Pre-computed Topic JSON) ]
        |
        | (Only if Redis misses, which is < 0.1% of requests)
        v
[ PostgreSQL Read Replica ]
```

### Key Performance Pillars:
1. **On-Demand ISR (Incremental Static Regeneration)**:
   - When visitors land on a topic page, they receive pre-built static HTML and CSS directly from Cloudflare's CDN edge.
   - When an editor publishes an update or the AI updates a story with new outlet reports, a webhook triggers `revalidatePath('/topic/[slug]')` in Next.js.
   - The page regenerates in the background within 200ms; users continue to receive the cached version seamlessly with zero downtime (`stale-while-revalidate`).
2. **Zero Client-Side JavaScript Hydration for Text Content**:
   - Comparison tables, discrepancy boxes, summaries, and source lists are rendered via React Server Components.
   - The client browser receives pure HTML and CSS, resulting in near-instant First Contentful Paint (FCP) even on mobile 3G/4G networks across Bangladesh.
3. **Bangladeshi Font Optimization**:
   - Bengali web fonts can be heavy (over 500 KB).
   - Use Google Fonts (`next/font`) with WOFF2 compression, `font-display: swap`, and pre-subsetting for Bengali character sets.

---

## 8. Content Management System (CMS) & Editorial Architecture

Altheian is an *analytical intelligence* platform. Human oversight is essential to guarantee editorial trust, credibility, and brand authority.

### CMS Architecture:
* **Framework**: Built with **Next.js + Tailwind CSS + Shadcn UI** connected directly to the FastAPI/PostgreSQL backend via authenticated GraphQL or REST endpoints.
* **Authentication & RBAC**: NextAuth.js or Supabase Auth with granular roles:
  * `Analyst / Fact-Checker`: Can review AI topic suggestions, edit summaries, reassign or attach articles, tweak tendency tags.
  * `Senior Editor`: Can publish, unpublish, pin to homepage, and approve AI confidence ratings.
  * `Administrator`: Manages source outlets, GDELT crawler frequencies, and LLM prompt templates.

### Specialized Editorial Workflows:
1. **Topic Candidate Queue**: View incoming clusters created by the unsupervised clustering engine. Approve, merge with an existing topic, or discard.
2. **Side-by-Side Comparison Editor**: View 3-10 outlet reports side by side. Highlights differences in numbers, quotes, and framing detected by AI.
3. **Bias & Tendency Override**: If the AI tagged an article as "government-friendly" with medium confidence, the editor can adjust the label to "official-source-heavy" with high confidence.
4. **Instant Revalidation Trigger**: Clicking "Publish Changes" automatically flushes the CDN cache and revalidates the live URL in seconds.

---

## 9. Phased Implementation Plan

| Phase | Milestone | Deliverables & Tech Focus |
| :--- | :--- | :--- |
| **Phase 1** | **Ingestion & Data Pipeline** | • Python FastAPI backend setup.<br>• GDELT DOC 2.0 harvester with 15-minute time slicing.<br>• Async scraper (Trafilatura) for Bangladeshi news outlets.<br>• PostgreSQL schema + Redis Celery task queue. |
| **Phase 2** | **AI Clustering & Comparative Analysis Engine** | • Sentence embeddings (`pgvector`) for article similarity.<br>• HDBSCAN clustering module grouping articles into Topic Events.<br>• Structured LLM prompt pipeline (Neutral summary, discrepancies, framing classification, evidence box). |
| **Phase 3** | **Editorial CMS (Admin Dashboard)** | • Next.js + Shadcn UI Admin portal.<br>• Topic review, merge/split interface, and live discrepancy editor.<br>• RBAC and publishing workflow. |
| **Phase 4** | **High-Speed Public Frontend** | • Next.js 15 (App Router, RSC, ISR) public website.<br>• Mobile-first, clutter-free news comparison layouts.<br>• Sub-50ms caching strategy with Cloudflare CDN. |
| **Phase 5** | **Scalability, Testing & Launch** | • Load testing (k6 simulating 10,000+ concurrent readers).<br>• Automated Bengali NLP regression tests.<br>• Production deployment with automated backup and failover. |

---

## 10. Summary & Recommendation

| Component | Selected Technology | Why It Is The Optimal Choice |
| :--- | :--- | :--- |
| **Public Frontend** | **Next.js 15 (RSC + ISR)** | Lightning fast page loads, 0 KB JS overhead for text, edge-cacheable globally. |
| **Backend / Pipeline** | **Python (FastAPI + Celery)** | Unrivaled ecosystem for GDELT scraping, embeddings, clustering, and AI prompt pipelines. |
| **Database** | **PostgreSQL 16 + pgvector** | Robust relational integrity combined with native vector similarity search in one place. |
| **Cache & Queue** | **Redis (Valkey)** | High-throughput asynchronous task processing, rate limiting, and cache store. |
| **Serving & CDN** | **Cloudflare Edge** | Eliminates server load by serving 99% of reader traffic from edge cache. |
| **CMS** | **Tailored Next.js Dashboard** | Custom-fit for side-by-side news comparison and editorial oversight. |
