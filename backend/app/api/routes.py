from fastapi import APIRouter, Depends, HTTPException, Query, BackgroundTasks
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, desc, update
from typing import List, Optional, Dict, Any
from datetime import datetime
import asyncio
import re

from app.db.database import get_db
from app.db.models import Topic, Article, Outlet, TopicArticle
from app.schemas.schemas import TopicResponse, TopicListCard
from app.ingestion.gdelt_client import GDELTClient
from app.ingestion.scraper import ArticleScraper
from app.ai.gemini_analyzer import GeminiAnalyzer
from app.ai.leaning import compute_leaning

router = APIRouter()
_ingestion_lock = asyncio.Lock()


def _normalize_headline(text: Optional[str]) -> str:
    if not text:
        return ""
    cleaned = re.sub(r"[^\w\u0980-\u09FF]+", " ", text.lower()).strip()
    return cleaned


def _headlines_are_duplicate(a: str, b: str, threshold: float = 0.78) -> bool:
    if not a or not b:
        return False
    if a == b:
        return True
    toks_a = set(a.split())
    toks_b = set(b.split())
    if len(toks_a) < 4 or len(toks_b) < 4:
        return False
    overlap = len(toks_a & toks_b) / len(toks_a | toks_b)
    return overlap >= threshold


# --- Public Endpoints ---

@router.get("/topics", response_model=List[TopicListCard])
async def list_topics(
    category: Optional[str] = None,
    limit: int = 20,
    offset: int = 0,
    db: AsyncSession = Depends(get_db)
):
    """Returns published topics for public reader with strict EN/BN and near-duplicate headline deduplication."""
    query = select(Topic).where(Topic.status == "published").order_by(desc(Topic.is_featured), desc(Topic.published_at))
    if category and category != "all":
        query = query.where(Topic.category == category)
    query = query.limit(limit * 3).offset(offset)
    
    result = await db.execute(query)
    topics = result.scalars().all()
    
    output = []
    seen_en: List[str] = []
    seen_bn: List[str] = []

    for t in topics:
        norm_en = _normalize_headline(t.neutral_headline_en)
        norm_bn = _normalize_headline(t.neutral_headline_bn)

        if any(_headlines_are_duplicate(norm_en, prev) for prev in seen_en):
            continue
        if any(_headlines_are_duplicate(norm_bn, prev) for prev in seen_bn):
            continue

        if norm_en:
            seen_en.append(norm_en)
        if norm_bn:
            seen_bn.append(norm_bn)

        # Load associated outlets and counts
        art_query = (
            select(Outlet.name)
            .join(Article, Article.outlet_id == Outlet.id)
            .join(TopicArticle, TopicArticle.article_id == Article.id)
            .where(TopicArticle.topic_id == t.id)
        )
        art_res = await db.execute(art_query)
        outlets = [row[0] for row in art_res.fetchall()]

        tend_res = await db.execute(
            select(TopicArticle.tendency).where(TopicArticle.topic_id == t.id)
        )
        leaning = compute_leaning(row[0] for row in tend_res.fetchall())
        
        discrepancies = t.discrepancies if isinstance(t.discrepancies, list) else []
        
        output.append(TopicListCard(
            id=t.id,
            slug=t.slug,
            category=t.category,
            status=t.status,
            neutral_headline_en=t.neutral_headline_en,
            neutral_headline_bn=t.neutral_headline_bn,
            neutral_summary_en=t.neutral_summary_en,
            neutral_summary_bn=t.neutral_summary_bn,
            is_featured=t.is_featured,
            view_count=t.view_count,
            published_at=t.published_at,
            source_count=len(outlets),
            discrepancy_count=len(discrepancies),
            outlets=list(set(outlets)),
            leaning=leaning,
        ))
        if len(output) >= limit:
            break
    return output

@router.get("/topics/{slug}", response_model=TopicResponse)
async def get_topic_by_slug(slug: str, db: AsyncSession = Depends(get_db)):
    """Returns full comparative analysis topic payload."""
    query = select(Topic).where(Topic.slug == slug)
    result = await db.execute(query)
    topic = result.scalar_one_or_none()
    if not topic:
        raise HTTPException(status_code=404, detail="Topic not found")
        
    # Increment view count
    topic.view_count += 1
    await db.commit()
    
    # Load associated articles and outlet details
    ta_query = (
        select(TopicArticle, Article, Outlet)
        .join(Article, TopicArticle.article_id == Article.id)
        .outerjoin(Outlet, Article.outlet_id == Outlet.id)
        .where(TopicArticle.topic_id == topic.id)
    )
    ta_res = await db.execute(ta_query)
    rows = ta_res.all()
    
    articles_data = []
    for ta, art, outlet in rows:
        articles_data.append({
            "id": ta.id,
            "article_id": art.id,
            "article": {
                "id": art.id,
                "title": art.title,
                "original_url": art.original_url,
                "author": art.author,
                "published_at": art.published_at,
                "article_type": art.article_type,
                "language": art.language,
                "summary": art.summary,
                "scraped_at": art.scraped_at,
                "outlet_id": outlet.id if outlet else None,
                "outlet": {
                    "id": outlet.id,
                    "name": outlet.name,
                    "slug": outlet.slug,
                    "domain": outlet.domain,
                    "default_language": outlet.default_language,
                    "is_active": outlet.is_active,
                    "created_at": outlet.created_at
                } if outlet else None
            },
            "emphasis_en": ta.emphasis_en,
            "emphasis_bn": ta.emphasis_bn,
            "framing_analysis_en": ta.framing_analysis_en,
            "framing_analysis_bn": ta.framing_analysis_bn,
            "tone": ta.tone,
            "tendency": ta.tendency,
            "tendency_reasoning_en": ta.tendency_reasoning_en,
            "tendency_reasoning_bn": ta.tendency_reasoning_bn,
            "confidence_level": ta.confidence_level,
            "reported_claims": ta.reported_claims or [],
            "quoted_entities": ta.quoted_entities or [],
            "relied_on_official_statements": bool(ta.relied_on_official_statements),
            "included_independent_voices": ta.included_independent_voices or [],
            "quotes_featured": ta.quotes_featured or [],
            "omissions": ta.omissions or []
        })

    return TopicResponse(
        id=topic.id,
        slug=topic.slug,
        status=topic.status,
        category=topic.category,
        neutral_headline_en=topic.neutral_headline_en,
        neutral_headline_bn=topic.neutral_headline_bn,
        neutral_summary_en=topic.neutral_summary_en,
        neutral_summary_bn=topic.neutral_summary_bn,
        evidence_box=topic.evidence_box or {},
        discrepancies=topic.discrepancies or [],
        coverage_gaps=topic.coverage_gaps or [],
        missing_voices=topic.missing_voices or [],
        public_interest_questions=topic.public_interest_questions or [],
        timeline=topic.timeline or [],
        is_featured=topic.is_featured,
        view_count=topic.view_count,
        published_at=topic.published_at,
        created_at=topic.created_at,
        updated_at=topic.updated_at,
        leaning=compute_leaning(a["tendency"] for a in articles_data),
        articles=articles_data
    )

# --- Editorial CMS Endpoints ---

@router.get("/admin/topics")
async def list_admin_topics(
    status: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Returns all topics for CMS editorial review."""
    query = select(Topic).order_by(desc(Topic.created_at))
    if status:
        query = query.where(Topic.status == status)
    res = await db.execute(query)
    topics = res.scalars().all()
    return topics

@router.post("/admin/topics/{id}/publish")
async def toggle_topic_publish(
    id: int, 
    action: str = Query(..., regex="^(publish|unpublish)$"),
    db: AsyncSession = Depends(get_db)
):
    """Editor toggles publish state of a topic."""
    query = select(Topic).where(Topic.id == id)
    res = await db.execute(query)
    topic = res.scalar_one_or_none()
    if not topic:
        raise HTTPException(status_code=404, detail="Topic not found")
        
    topic.status = "published" if action == "publish" else "draft"
    if topic.status == "published" and not topic.published_at:
        topic.published_at = datetime.utcnow()
    await db.commit()
    return {"status": "success", "new_status": topic.status}

@router.get("/admin/stats")
async def get_cms_stats(db: AsyncSession = Depends(get_db)):
    """Returns CMS operational statistics."""
    topic_count = await db.scalar(select(func.count(Topic.id)))
    published_count = await db.scalar(select(func.count(Topic.id)).where(Topic.status == "published"))
    article_count = await db.scalar(select(func.count(Article.id)))
    outlet_count = await db.scalar(select(func.count(Outlet.id)))
    return {
        "total_topics": topic_count or 0,
        "published_topics": published_count or 0,
        "pending_review": (topic_count or 0) - (published_count or 0),
        "total_articles": article_count or 0,
        "active_outlets": outlet_count or 0
    }

# --- Ingestion Task Trigger ---

async def run_gdelt_ingestion_task():
    """Daily background worker to fetch GDELT Bangladesh headlines and run AI analysis with concurrency locking and deduplication."""
    if _ingestion_lock.locked():
        print("[GDELT Ingestion] Another ingestion task is currently active. Skipping overlapping run.")
        return

    async with _ingestion_lock:
        from app.db.database import AsyncSessionLocal
        from datetime import timedelta
        
        end_time = datetime.utcnow()
        start_time = end_time - timedelta(hours=24) # Scan full past 24 hours
        
        gdelt = GDELTClient()
        articles = await gdelt.fetch_bangladesh_news(start_time=start_time, end_time=end_time, max_records=40)
        await gdelt.close()
        
        if not articles:
            return
            
        scraper = ArticleScraper()
        scraped_docs = []
        seen_urls = set()
        
        for art in articles:
            url = art.get("url")
            if url and url not in seen_urls:
                seen_urls.add(url)
                doc = await scraper.scrape_article(url)
                if doc and len(doc.get("content_text", "")) > 150:
                    doc["domain"] = art.get("domain", "bangladesh-news")
                    scraped_docs.append(doc)
                if len(scraped_docs) >= 6: # Optimal cluster size
                    break
        await scraper.close()

        if len(scraped_docs) >= 1:
            analyzer = GeminiAnalyzer()
            analysis = await analyzer.analyze_topic_cluster(scraped_docs)
            
            target_headline = (analysis.get("neutral_headline_en") or "").strip()

            # Save to database with strict deduplication
            async with AsyncSessionLocal() as session:
                if target_headline:
                    existing_topic = await session.execute(
                        select(Topic.id).where(func.lower(Topic.neutral_headline_en) == target_headline.lower())
                    )
                    if existing_topic.scalar_one_or_none():
                        print(f"[GDELT Ingestion] Topic with headline '{target_headline}' already exists. Skipping duplicate.")
                        return

                scraped_hashes = [doc.get("url_hash") for doc in scraped_docs if doc.get("url_hash")]
                if scraped_hashes:
                    existing_art = await session.execute(
                        select(TopicArticle.topic_id).join(Article, TopicArticle.article_id == Article.id).where(Article.url_hash.in_(scraped_hashes))
                    )
                    existing_tid = existing_art.scalars().first()
                    if existing_tid:
                        print(f"[GDELT Ingestion] Topic containing these scraped articles already exists (Topic ID: {existing_tid}). Skipping duplicate.")
                        return

                slug = f"gdelt-bangladesh-news-{int(datetime.utcnow().timestamp())}"
                topic = Topic(
                    slug=slug,
                    status="published",
                    category=analysis.get("category", "politics"),
                    neutral_headline_en=analysis.get("neutral_headline_en", "Daily Bangladesh News Analysis"),
                    neutral_headline_bn=analysis.get("neutral_headline_bn", "দৈনিক বাংলাদেশ সংবাদ ও গণমাধ্যম বিশ্লেষণ"),
                    neutral_summary_en=analysis.get("neutral_summary_en", "Summary of latest Bangladeshi developments across reporting outlets."),
                    neutral_summary_bn=analysis.get("neutral_summary_bn", "বিভিন্ন গণমাধ্যমে প্রচারিত বাংলাদেশের সর্বশেষ ঘটনাবলীর নিরপেক্ষ সারসংক্ষেপ।"),
                    evidence_box=analysis.get("evidence_box", {}),
                    discrepancies=analysis.get("discrepancies", []),
                    coverage_gaps=analysis.get("coverage_gaps", []),
                    missing_voices=analysis.get("missing_voices", []),
                    public_interest_questions=analysis.get("public_interest_questions", []),
                    timeline=analysis.get("timeline", []),
                    is_featured=True,
                    published_at=datetime.utcnow()
                )
                session.add(topic)
                await session.flush()

                # Link articles & outlets
                articles_analyses = analysis.get("articles_analysis", [])
                for idx, doc in enumerate(scraped_docs):
                    domain = doc.get("domain", "bd-outlet")
                    outlet_res = await session.execute(select(Outlet).where(Outlet.domain.ilike(f"%{domain}%")))
                    outlet = outlet_res.scalar_one_or_none()
                    if not outlet:
                        clean_name = domain.replace("www.", "").split(".")[0].replace("-", " ").title()
                        outlet = Outlet(name=clean_name, slug=domain.replace(".", "-"), domain=domain)
                        session.add(outlet)
                        await session.flush()

                    art_hash = doc.get("url_hash") or f"hash-gdelt-{int(datetime.utcnow().timestamp())}-{idx}"
                    art_query = await session.execute(select(Article).where(Article.url_hash == art_hash))
                    article = art_query.scalar_one_or_none()
                    if not article:
                        article = Article(
                            outlet_id=outlet.id,
                            url_hash=art_hash,
                            original_url=doc.get("url", ""),
                            title=doc.get("title") or "GDELT Bangladesh Report",
                            author=doc.get("author") or "Staff Reporter",
                            article_type="news",
                            content_text=doc.get("content_text", "")[:3000],
                            published_at=datetime.utcnow()
                        )
                        session.add(article)
                        await session.flush()

                    analysis_data = articles_analyses[idx] if idx < len(articles_analyses) else {}
                    ta = TopicArticle(
                        topic_id=topic.id,
                        article_id=article.id,
                        emphasis_en=analysis_data.get("emphasis_en", "Reported on national developments with field coverage."),
                        emphasis_bn=analysis_data.get("emphasis_bn", "মাঠপর্যায়ের তথ্যের ওপর ভিত্তি করে জাতীয় ঘটনা প্রবাহের বিবরণ।"),
                        framing_analysis_en=analysis_data.get("framing_analysis_en", "Daily journalistic coverage of ongoing events in Bangladesh."),
                        framing_analysis_bn=analysis_data.get("framing_analysis_bn", "বাংলাদেশে চলমান ঘটনাবলীর ওপর দৈনিক সংবাদ পরিবেশন।"),
                        tone=analysis_data.get("tone", "neutral"),
                        tendency=analysis_data.get("tendency", "analytical"),
                        tendency_reasoning_en=analysis_data.get("tendency_reasoning_en", "Standard news coverage reporting on factual event developments."),
                        tendency_reasoning_bn=analysis_data.get("tendency_reasoning_bn", "ঘটনার বস্তুনিষ্ঠ বিবরণভিত্তিক প্রতিবেদন।"),
                        confidence_level=analysis_data.get("confidence_level", "medium"),
                        reported_claims=analysis_data.get("reported_claims", []),
                        quoted_entities=analysis_data.get("quoted_entities", []),
                        relied_on_official_statements=analysis_data.get("relied_on_official_statements", False),
                        included_independent_voices=analysis_data.get("included_independent_voices", []),
                        quotes_featured=analysis_data.get("quotes_featured", []),
                        omissions=analysis_data.get("omissions", [])
                    )
                    session.add(ta)

                await session.commit()

@router.post("/ingest/trigger")
async def trigger_ingestion(background_tasks: BackgroundTasks):
    """Triggers an async GDELT ingestion cycle."""
    background_tasks.add_task(run_gdelt_ingestion_task)
    return {"status": "scheduled", "message": "GDELT news harvest and AI clustering task dispatched to background."}

# --- Direct Newspaper Feed Scanning Endpoints ---

@router.get("/feeds/scan")
async def scan_direct_feeds(limit_per_source: int = 5):
    """Scans live RSS/XML feeds of top 5 Bangladeshi newspapers directly."""
    from app.ingestion.direct_feed_scanner import DirectFeedScanner
    scanner = DirectFeedScanner()
    results = await scanner.scan_all_sources(limit_per_source=limit_per_source)
    await scanner.close()
    
    total = sum(len(v) for v in results.values())
    return {
        "status": "success",
        "total_harvested": total,
        "sources_count": len(results),
        "data": results
    }

async def run_direct_feed_ingestion_task():
    """Scrapes top stories from direct newspaper feeds, clusters them, and saves to DB with concurrency locking and deduplication."""
    if _ingestion_lock.locked():
        print("[Direct Feed Ingestion] Another ingestion task is currently active. Skipping overlapping run.")
        return

    async with _ingestion_lock:
        from app.ingestion.direct_feed_scanner import DirectFeedScanner
        from app.db.database import AsyncSessionLocal
        scanner = DirectFeedScanner()
        feed_results = await scanner.scan_all_sources(limit_per_source=2)
        await scanner.close()

        scraper = ArticleScraper()
        scraped_docs = []
        for source_name, articles in feed_results.items():
            for art in articles[:1]: # Take top 1 from each source to build cross-source topic
                url = art.get("url")
                if url:
                    doc = await scraper.scrape_article(url)
                    if doc:
                        doc["domain"] = art.get("domain", source_name)
                        scraped_docs.append(doc)
        await scraper.close()

        if len(scraped_docs) >= 1:
            analyzer = GeminiAnalyzer()
            analysis = await analyzer.analyze_topic_cluster(scraped_docs)
            
            target_headline = (analysis.get("neutral_headline_en") or "").strip()

            async with AsyncSessionLocal() as session:
                if target_headline:
                    existing_topic = await session.execute(
                        select(Topic.id).where(func.lower(Topic.neutral_headline_en) == target_headline.lower())
                    )
                    if existing_topic.scalar_one_or_none():
                        print(f"[Direct Feed Ingestion] Topic with headline '{target_headline}' already exists. Skipping duplicate.")
                        return

                scraped_hashes = [doc.get("url_hash") for doc in scraped_docs if doc.get("url_hash")]
                if scraped_hashes:
                    existing_art = await session.execute(
                        select(TopicArticle.topic_id).join(Article, TopicArticle.article_id == Article.id).where(Article.url_hash.in_(scraped_hashes))
                    )
                    existing_tid = existing_art.scalars().first()
                    if existing_tid:
                        print(f"[Direct Feed Ingestion] Topic containing these scraped articles already exists (Topic ID: {existing_tid}). Skipping duplicate.")
                        return

                slug = f"live-bangladesh-politics-{int(datetime.utcnow().timestamp())}"
                topic = Topic(
                    slug=slug,
                    status="published",
                    category="politics",
                    neutral_headline_en=analysis.get("neutral_headline_en", "Latest Bangladesh Political Developments"),
                    neutral_headline_bn=analysis.get("neutral_headline_bn", "বাংলাদেশ রাজনৈতিক পরিস্থিতি ও গণমাধ্যম বিশ্লেষণ"),
                    neutral_summary_en=analysis.get("neutral_summary_en", "Summary of latest political reports."),
                    neutral_summary_bn=analysis.get("neutral_summary_bn", "সাম্প্রতিক রাজনৈতিক সংবাদসমূহের নিরপেক্ষ সারসংক্ষেপ।"),
                    evidence_box=analysis.get("evidence_box", {}),
                    discrepancies=analysis.get("discrepancies", []),
                    coverage_gaps=analysis.get("coverage_gaps", []),
                    missing_voices=analysis.get("missing_voices", []),
                    public_interest_questions=analysis.get("public_interest_questions", []),
                    timeline=analysis.get("timeline", []),
                    is_featured=True,
                    published_at=datetime.utcnow()
                )
                session.add(topic)
                await session.flush()

                # Link articles & outlets
                articles_analyses = analysis.get("articles_analysis", [])
                for idx, doc in enumerate(scraped_docs):
                    domain = doc.get("domain", "bd-outlet")
                    outlet_res = await session.execute(select(Outlet).where(Outlet.domain.ilike(f"%{domain}%")))
                    outlet = outlet_res.scalar_one_or_none()
                    if not outlet:
                        outlet = Outlet(name=domain.title(), slug=domain.replace(".", "-"), domain=domain)
                        session.add(outlet)
                        await session.flush()

                    art_hash = doc.get("url_hash") or f"hash-{int(datetime.utcnow().timestamp())}-{idx}"
                    art_query = await session.execute(select(Article).where(Article.url_hash == art_hash))
                    article = art_query.scalar_one_or_none()
                    if not article:
                        article = Article(
                            outlet_id=outlet.id,
                            url_hash=art_hash,
                            original_url=doc.get("url", ""),
                            title=doc.get("title") or "Live News Article",
                            author=doc.get("author"),
                            article_type=doc.get("article_type", "news"),
                            content_text=doc.get("content_text", "")[:3000],
                            published_at=datetime.utcnow()
                        )
                        session.add(article)
                        await session.flush()

                    analysis_data = articles_analyses[idx] if idx < len(articles_analyses) else {}
                    ta = TopicArticle(
                        topic_id=topic.id,
                        article_id=article.id,
                        emphasis_en=analysis_data.get("emphasis_en", "Direct newsroom report with live field coverage."),
                        emphasis_bn=analysis_data.get("emphasis_bn", "সরাসরি মাঠ পর্যায়ের সংবাদ প্রতিবেদন।"),
                        framing_analysis_en=analysis_data.get("framing_analysis_en", "Direct newsroom report with live field coverage."),
                        framing_analysis_bn=analysis_data.get("framing_analysis_bn", "সরাসরি মাঠ পর্যায়ের সংবাদ প্রতিবেদন।"),
                        tone=analysis_data.get("tone", "neutral"),
                        tendency=analysis_data.get("tendency", "analytical"),
                        tendency_reasoning_en=analysis_data.get("tendency_reasoning_en", "Factual reporting with direct quotes from field events."),
                        tendency_reasoning_bn=analysis_data.get("tendency_reasoning_bn", "ঘটনার প্রত্যক্ষ বিবরণ ও উদ্ধৃতি ভিত্তিক বিবরণ।"),
                        confidence_level=analysis_data.get("confidence_level", "medium"),
                        reported_claims=analysis_data.get("reported_claims", []),
                        quoted_entities=analysis_data.get("quoted_entities", []),
                        relied_on_official_statements=analysis_data.get("relied_on_official_statements", False),
                        included_independent_voices=analysis_data.get("included_independent_voices", []),
                        quotes_featured=analysis_data.get("quotes_featured", []),
                        omissions=analysis_data.get("omissions", [])
                    )
                    session.add(ta)

                await session.commit()

@router.post("/ingest/direct-feeds")
async def trigger_direct_feed_ingestion(background_tasks: BackgroundTasks):
    """Dispatches async background ingestion from the 5 newspaper XML feeds."""
    background_tasks.add_task(run_direct_feed_ingestion_task)
    return {
        "status": "scheduled",
        "message": "Harvesting live stories directly from Prothom Alo, Daily Star, Dhaka Tribune, Bangla Tribune, and Ittefaq."
    }

