# Altheian Platform: Tech Stack & Version Specifications

This document outlines the complete technology stack, runtime environments, core architectural components, and exact dependency versions used to build and run the **Altheian** platform.

---

## 1. System Environment & Runtimes

| Component | Technology | Version | Architecture / Environment |
| :--- | :--- | :--- | :--- |
| **Operating System** | macOS (Darwin) | 26.5 (Build 25F71) | Apple Silicon (`arm64`) |
| **Python Runtime** | CPython | **3.12.14** | Homebrew / Local Virtualenv (`backend/venv`) |
| **Node.js Runtime** | Node.js | **v26.7.0** | Local Development Engine |
| **Package Manager** | npm | **11.19.0** | Node Package Manager |
| **Database Engine** | PostgreSQL | **16.15** | Homebrew Service (`localhost:5432`) |

---

## 2. Frontend Architecture (`frontend/`)

The front end is built as a high-speed, decoupled modern web application using **Next.js** with React Server Components, client-side hydration, and Tailwind CSS.

### Core Frameworks & Dependencies
| Package | Version | Purpose |
| :--- | :--- | :--- |
| **next** | `16.3.4` | Full-stack React framework with App Router & Turbopack |
| **react** | `19.2.8` | Core UI component engine |
| **react-dom** | `19.2.8` | DOM rendering layer for React 19 |
| **typescript** | `^5.x` | Strongly typed JavaScript development |
| **tailwindcss** | `^4.0.0` | Utility-first styling engine (Tailwind v4) |
| **@tailwindcss/postcss**| `^4.0.0` | PostCSS build integration for Tailwind v4 |
| **lucide-react** | `^1.41.0` | Icon set for editorial, status, and navigation badges |
| **eslint** | `^9.x` | Static code analysis and linting |
| **eslint-config-next** | `16.3.4` | Next.js-recommended ESLint rules |

### Frontend Design System & Tokens
- **Editorial Palette**: Tactile warm paper background (`#F7F4EE`), crisp white cards (`#FFFFFF`), sand borders (`#EAE4D8` / `border-[#130f40]/20`).
- **Primary Ink / Contrast Tone**: Deep midnight ink (`#130f40`) applied across all detail analysis elements, eliminating low-contrast light grays.
- **Typography**: Inter font with optical scaling (+2 points on Bengali script, +1 point on English Evidence Box headers).
- **Server Port**: `http://localhost:3001` (dev daemon).

---

## 3. Backend Architecture (`backend/`)

The backend is built with **Python 3.12** and **FastAPI**, implementing asynchronous I/O, database pooling, real-time scraping, and multi-source AI framing synthesis.

### Core Frameworks & Libraries
| Package | Version | Purpose |
| :--- | :--- | :--- |
| **fastapi** | `0.141.1` | High-performance asynchronous REST API framework |
| **starlette** | `1.6.0` | ASGI toolkit beneath FastAPI |
| **uvicorn** | `0.52.4` | Production-grade ASGI server implementation |
| **uvloop** | `0.22.1` | Fast, drop-in replacement for the default asyncio event loop |
| **httptools** | `0.8.0` | Fast C-based HTTP parsing for Uvicorn |
| **anyio** | `4.15.0` | Asynchronous concurrency and networking layer |

### Database & Object-Relational Mapping (ORM)
| Package | Version | Purpose |
| :--- | :--- | :--- |
| **SQLAlchemy** | `2.0.52` | Modern async ORM and SQL toolkit (v2.0 syntax) |
| **asyncpg** | `0.31.0` | High-speed native asynchronous PostgreSQL client driver |
| **greenlet** | `3.5.5` | Lightweight concurrent execution for SQLAlchemy async sessions |

### Data Validation & Configuration
| Package | Version | Purpose |
| :--- | :--- | :--- |
| **pydantic** | `2.13.5` | Data validation and schema enforcement (Pydantic v2) |
| **pydantic-core** | `2.46.5` | Rust-based core engine for Pydantic v2 |
| **pydantic-settings** | `2.15.0` | Environment variable and configuration parsing |
| **python-dotenv** | `1.2.3` | `.env` configuration loader |

### Scraping & Content Ingestion
| Package | Version | Purpose |
| :--- | :--- | :--- |
| **trafilatura** | `2.2.0` | State-of-the-art web body extractor (strips ads, menus, boilerplate) |
| **beautifulsoup4** | `4.15.0` | HTML/XML parsing and snippet extraction |
| **lxml** | `6.1.3` | High-performance XML/HTML parser underlying BeautifulSoup |
| **lxml_html_clean** | `0.4.5` | HTML sanitization and safety cleaner |
| **httpx** | `0.28.1` | Asynchronous HTTP client with connection pooling |
| **dateparser** | `1.4.3` | Multi-format, multi-lingual publication date parser |

### AI & Language Model Integration
| Package | Version | Purpose |
| :--- | :--- | :--- |
| **google-genai** | `2.22.0` | Official Google GenAI Python SDK |
| **google-generativeai** | `0.8.6` | Google Gemini API client library |
| **protobuf** | `5.29.6` | Protocol buffers for Google Cloud RPC interfaces |
| **grpcio** | `1.83.1` | High-performance gRPC client for Google APIs |

---

## 4. Database Architecture & Schema

- **RDBMS**: PostgreSQL 16.15
- **Database Name**: `altheian_dev`
- **Connection Mode**: Asynchronous pool (`postgresql+asyncpg://...`)

### Relational Schema
1. **`outlets`**:
   - Stores publisher metadata (`name`, `slug`, `domain`, `default_language`, `is_active`).
   - Tracked outlets: *The Daily Star*, *Prothom Alo*, *Daily Ittefaq*, *Dhaka Tribune*, *Bangla Tribune*, *bdnews24*, *Kaler Kantho*.
2. **`articles`**:
   - Stores raw harvested news items (`outlet_id`, `url_hash` via SHA-256, `original_url`, `title`, `content_text`, `summary`, `published_at`, `language`, `metadata_json`).
3. **`topics`**:
   - Synthesized multi-source comparison clusters (`slug`, `category`, `status`, `is_featured`, `view_count`, `published_at`).
   - Categorization: **All Topics**, **Politics**, **Economy**, **Local** (anti-corruption, homicide, crime with national significance), **Foreign Affairs**.
   - Structured JSONB columns:
     - `evidence_box`: Confirmed facts (`known`), official claims (`claimed`), unresolved questions (`unclear`).
     - `discrepancies`: Competing claims, contradictory figures, divergence flags.
     - `coverage_gaps`: Omitted public interest perspectives and regulatory scrutiny.
     - `timeline`: Chronological reporting events with timestamps and outlet badges.
4. **`topic_articles`**:
   - Many-to-many relationship mapping articles to topics with editorial framing metrics:
     - `tendency`: *Analytical*, *Official-Source-Heavy*, *Government-Aligned*, *Sensationalist*, *Centrist*.
     - `tone`: *Neutral*, *Analytical*, *Celebratory*, *Alarmist*.
     - `confidence_level`: *High*, *Medium*, *Low*.
     - `quotes_featured`: Direct quoted excerpts.
     - `omissions`: What the outlet omitted from their report.

---

## 5. Ingestion Engine Architecture

### 1. Direct Newspaper XML Harvester ([app/ingestion/direct_feed_scanner.py](file:///Users/sadiq/antigravity/altheian/backend/app/ingestion/direct_feed_scanner.py))
Bypasses public API rate limits by directly connecting to the official XML/RSS distribution endpoints of top Bangladeshi newsrooms:
- **The Daily Star**: `https://www.thedailystar.net/taxonomy/term/283525/rss.xml` (Politics RSS)
- **Prothom Alo**: `https://www.prothomalo.com/feed` (Live XML Feed)
- **Dhaka Tribune**: `https://www.dhakatribune.com/news-sitemap.xml` (Google News XML Sitemap)
- **Bangla Tribune**: `https://www.banglatribune.com/news-sitemap.xml` (Google News XML Sitemap)
- **Daily Ittefaq**: `https://www.ittefaq.com.bd/news-sitemap.xml` (Google News XML Sitemap)

### 2. GDELT Global Harvester ([app/ingestion/gdelt_client.py](file:///Users/sadiq/antigravity/altheian/backend/app/ingestion/gdelt_client.py))
- **Query Filter**: `(sourcecountry:bg OR domainis:bd OR sourcelang:ben)`
- **Resilience Strategy**: Dual-mode client with primary DOC 2.0 API connection and automatic failover to GDELT's 15-minute global stream (`data.gdeltproject.org/gdeltv2/lastupdate.txt`) when public IP 429 rate limits are encountered.

---

## 6. AI Comparative Analysis Engine

- **Primary Engine**: Google Gemini 1.5 Flash (`gemini-1.5-flash`) via `google-genai`.
- **Methodology**: Multi-document cross-examination enforcing non-partisan journalistic guidelines:
  - Neutral headline & multi-source synthesis.
  - Strict evidence triaging into Known vs. Claimed vs. Unclear.
  - Numerical discrepancy detection (e.g. 13 vs. 17 MoUs).
  - Editorial lean & omission extraction.
- **Fallback Engine**: Deterministic comparative analyzer ensuring uninterrupted platform availability even if AI service capacity fluctuates.

---

## 7. Operational Ports & Services

| Service | Port / Protocol | Local URL | Background Command |
| :--- | :--- | :--- | :--- |
| **PostgreSQL 16** | `5432` / TCP | `localhost:5432` | `brew services start postgresql@16` |
| **FastAPI Backend** | `8000` / HTTP | `http://127.0.0.1:8000` | `uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload` |
| **Interactive Docs** | `8000` / HTTP | `http://127.0.0.1:8000/docs` | FastAPI Swagger UI |
| **Next.js Frontend** | `3001` / HTTP | `http://localhost:3001` | `npx next dev -p 3001` |
| **Editorial CMS** | `3001` / HTTP | `http://localhost:3001/admin` | Next.js Admin Route |
