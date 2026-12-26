import httpx
import logging
import re
import time
import asyncio
import xml.etree.ElementTree as ET
from bs4 import BeautifulSoup
from typing import List, Dict, Any, Optional
from datetime import datetime

import html

logger = logging.getLogger("altheian.feeds")

# In-memory cache for fast responsive delivery
FEED_CACHE: Dict[str, Any] = {"timestamp": 0, "data": {}}

# Bengali outlet names for editorial briefs
BN_OUTLET_NAMES = {
    "The Daily Star": "দ্য ডেইলি স্টার",
    "Prothom Alo": "প্রথম আলো",
    "Dhaka Tribune": "ঢাকা ট্রিবিউন",
    "Bangla Tribune": "বাংলা ট্রিবিউন",
    "Daily Ittefaq": "দৈনিক ইত্তেফাক",
    "Channel 24": "চ্যানেল ২৪",
    "Star News": "স্টার নিউজ",
    "News 24": "নিউজ ২৪",
    "Ekattor TV": "একাত্তর টিভি",
    "Somoy TV": "সময় টিভি",
    "Independent TV": "ইন্ডিপেন্ডেন্ট টিভি",
    "DBC News": "ডিবিসি নিউজ",
    "Amar Desh": "আমার দেশ",
}

# Bangladeshi Newspapers + TV News Channel Direct Feeds
FEED_CONFIGS = [
    {
        "name": "The Daily Star",
        "slug": "the-daily-star",
        "domain": "thedailystar.net",
        "type": "rss",
        "source_type": "newspaper",
        "category": "politics",
        "url": "https://www.thedailystar.net/taxonomy/term/283525/rss.xml",
    },
    {
        "name": "Prothom Alo",
        "slug": "prothom-alo",
        "domain": "prothomalo.com",
        "type": "rss",
        "source_type": "newspaper",
        "category": "national",
        "url": "https://www.prothomalo.com/feed",
    },
    {
        "name": "Dhaka Tribune",
        "slug": "dhaka-tribune",
        "domain": "dhakatribune.com",
        "type": "news_sitemap",
        "source_type": "newspaper",
        "category": "politics",
        "url": "https://www.dhakatribune.com/news-sitemap.xml",
    },
    {
        "name": "Bangla Tribune",
        "slug": "bangla-tribune",
        "domain": "banglatribune.com",
        "type": "news_sitemap",
        "source_type": "newspaper",
        "category": "politics",
        "url": "https://www.banglatribune.com/news-sitemap.xml",
    },
    {
        "name": "Daily Ittefaq",
        "slug": "daily-ittefaq",
        "domain": "ittefaq.com.bd",
        "type": "news_sitemap",
        "source_type": "newspaper",
        "category": "national",
        "url": "https://www.ittefaq.com.bd/news-sitemap.xml",
    },
    # --- TV News Channels (verified public feeds) ---
    {
        "name": "Channel 24",
        "slug": "channel-24",
        "domain": "channel24bd.tv",
        "type": "news_sitemap",
        "source_type": "tv",
        "category": "national",
        "url": "https://www.channel24bd.tv/news-sitemap.xml",
    },
    {
        "name": "Star News",
        "slug": "star-news",
        "domain": "starnews.com.bd",
        "type": "news_sitemap",
        "source_type": "tv",
        "category": "national",
        "url": "https://starnews.com.bd/news-sitemap.xml",
    },
    {
        "name": "News 24",
        "slug": "news-24",
        "domain": "news24bd.tv",
        "type": "rss",
        "source_type": "tv",
        "category": "national",
        "url": "https://www.news24bd.tv/rss.xml",
    },
    {
        "name": "Independent TV",
        "slug": "independent-tv",
        "domain": "itvbd.com",
        "type": "news_sitemap",
        "source_type": "tv",
        "category": "national",
        "url": "https://www.itvbd.com/news-sitemap.xml",
    },
    {
        "name": "Ekattor TV",
        "slug": "ekattor-tv",
        "domain": "ekattor.tv",
        "type": "news_sitemap",
        "source_type": "tv",
        "category": "national",
        "url": "https://ekattor.tv/sitemap.php",
    },
    {
        "name": "Amar Desh",
        "slug": "amar-desh",
        "domain": "dailyamardesh.com",
        "type": "news_sitemap",
        "source_type": "newspaper",
        "category": "national",
        "url": "https://www.dailyamardesh.com/news-sitemap.xml",
    },
]

class DirectFeedScanner:
    def __init__(self):
        self.client = httpx.AsyncClient(
            timeout=15.0,
            follow_redirects=True,
            headers={
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
                "Accept": "application/xml,text/xml,application/rss+xml,*/*;q=0.8"
            }
        )

    async def scan_all_sources(self, limit_per_source: int = 5, force_refresh: bool = False) -> Dict[str, List[Dict[str, Any]]]:
        """Scans all 5 top newspaper feeds, extracts live stories, and enriches them with editorial briefs."""
        now = time.time()
        if not force_refresh and FEED_CACHE["data"] and (now - FEED_CACHE["timestamp"] < 180):
            logger.info("Serving newspaper feeds from in-memory cache")
            # Return sliced by requested limit
            return {
                k: v[:limit_per_source] for k, v in FEED_CACHE["data"].items()
            }

        results: Dict[str, List[Dict[str, Any]]] = {}

        # 1. Harvest raw items from each feed
        for config in FEED_CONFIGS:
            source_name = config["name"]
            try:
                if config["type"] == "rss":
                    articles = await self._parse_rss_feed(config, limit_per_source)
                else:
                    articles = await self._parse_news_sitemap(config, limit_per_source)
                results[source_name] = articles
                logger.info(f"Harvested {len(articles)} stories from {source_name}")
            except Exception as e:
                logger.error(f"Error scanning feed for {source_name}: {e}")
                results[source_name] = []

        # 2. Concurrently enrich articles with rich editorial briefs (DhakaPapers style)
        all_articles = []
        for arts in results.values():
            all_articles.extend(arts)

        sem = asyncio.Semaphore(8)
        enriched_articles = await asyncio.gather(
            *(self._enrich_article_brief(art, sem) for art in all_articles),
            return_exceptions=True
        )

        # Reconstruct results with strict cross-source URL & headline deduplication
        enriched_dict: Dict[str, List[Dict[str, Any]]] = {cfg["name"]: [] for cfg in FEED_CONFIGS}
        seen_urls = set()
        seen_titles = set()
        for item in enriched_articles:
            if not (isinstance(item, dict) and "source" in item):
                continue
            raw_url = (item.get("url") or "").split("#")[0].split("?")[0].rstrip("/").lower()
            raw_title = re.sub(r"[^\w\u0980-\u09FF]+", " ", (item.get("title") or "").lower()).strip()
            if raw_url and raw_url in seen_urls:
                continue
            if raw_title and raw_title in seen_titles:
                continue
            if raw_url:
                seen_urls.add(raw_url)
            if raw_title:
                seen_titles.add(raw_title)
            enriched_dict[item["source"]].append(item)

        # Cache results
        FEED_CACHE["timestamp"] = now
        FEED_CACHE["data"] = enriched_dict

        return {k: v[:limit_per_source] for k, v in enriched_dict.items()}

    async def _enrich_article_brief(self, item: Dict[str, Any], sem: asyncio.Semaphore) -> Dict[str, Any]:
        """Ensures every article has a crisp, 1-2 sentence news brief summarizing the story."""
        existing_snippet = (item.get("snippet") or "").strip()
        if len(existing_snippet) >= 60:
            item["brief"] = existing_snippet
            return item

        async with sem:
            try:
                resp = await self.client.get(item["url"], timeout=4.0)
                if resp.status_code == 200:
                    soup = BeautifulSoup(resp.text, "html.parser")
                    # If the sitemap lacked a proper headline (e.g., numeric slug like Ekattor TV), read og:title / <title>
                    if not item.get("title") or item["title"].strip().isdigit() or len(item["title"].strip()) < 6:
                        og_title = soup.find("meta", property="og:title")
                        if og_title and og_title.get("content"):
                            clean_title = html.unescape(og_title["content"]).strip()
                            clean_title = re.sub(r'(\s*\|\s*.*|\s*-\s*(একাত্তর|Ekattor|DBC|সময়|Somoy|Channel 24|Star News|News 24|Independent)).*$', '', clean_title)
                            if clean_title:
                                item["title"] = clean_title
                        elif soup.title and soup.title.string:
                            clean_title = html.unescape(soup.title.string).strip()
                            if clean_title:
                                item["title"] = clean_title

                    og = soup.find("meta", property="og:description")
                    meta = soup.find("meta", attrs={"name": "description"})
                    desc = ""
                    if og and og.get("content") and len(og["content"].strip()) > 20:
                        desc = og["content"].strip()
                    elif meta and meta.get("content") and len(meta["content"].strip()) > 20:
                        desc = meta["content"].strip()
                    
                    if not desc or len(desc) < 30:
                        p = soup.find("p")
                        if p and len(p.get_text().strip()) > 30:
                            desc = p.get_text().strip()

                    if desc:
                        clean_desc = html.unescape(desc)
                        clean_desc = " ".join(clean_desc.split())
                        # Remove unwanted trailing site suffixes
                        clean_desc = re.sub(r'(\s*\|\s*.*|\s*-\s*(প্রথম আলো|ইত্তেফাক|ডেইলি স্টার|Daily Star|Dhaka Tribune|Bangla Tribune)).*$', '', clean_desc)
                        item["snippet"] = clean_desc
                        item["brief"] = clean_desc
            except Exception as e:
                logger.debug(f"Failed to fetch brief for {item['url']}: {e}")

        # Fallback if still empty
        if not item.get("snippet") or len(item["snippet"].strip()) < 20:
            is_bn = any('\u0980' <= c <= '\u09ff' for c in item.get("title", ""))
            if is_bn:
                bn_name = BN_OUTLET_NAMES.get(item["source"], item["source"])
                brief = f"{bn_name}-এর প্রতিবেদনে এ সংক্রান্ত ঘটনা, পটভূমি ও সর্বশেষ পরিস্থিতির তথ্য তুলে ধরা হয়েছে।"
            else:
                brief = f"{item['source']} reports on the key facts, official statements, and latest developments regarding this story."
            item["snippet"] = brief
            item["brief"] = brief

        return item

    async def _parse_rss_feed(self, config: Dict[str, Any], limit: int) -> List[Dict[str, Any]]:
        response = await self.client.get(config["url"])
        if response.status_code != 200:
            return []

        root = ET.fromstring(response.text)
        articles = []

        for item in root.findall(".//item"):
            title_node = item.find("title")
            link_node = item.find("link")
            pub_node = item.find("pubDate")
            desc_node = item.find("description")

            if title_node is None or link_node is None:
                continue

            raw_title = ET.tostring(title_node, encoding="unicode")
            clean_title = re.sub(r'<[^>]+>', '', raw_title).strip()
            link = link_node.text.strip() if link_node.text else ""

            if not clean_title or not link:
                continue

            articles.append({
                "source": config["name"],
                "slug": config["slug"],
                "domain": config["domain"],
                "title": clean_title,
                "url": link,
                "pub_date": pub_node.text.strip() if pub_node is not None and pub_node.text else "",
                "snippet": BeautifulSoup(desc_node.text or "", "html.parser").get_text().strip() if desc_node is not None and desc_node.text else ""
            })

            if len(articles) >= limit:
                break

        return articles

    async def _parse_news_sitemap(self, config: Dict[str, Any], limit: int) -> List[Dict[str, Any]]:
        response = await self.client.get(config["url"])
        if response.status_code != 200:
            return []

        root = ET.fromstring(response.text)
        articles = []

        # Support both sitemap 0.9 and legacy sitemap 0.84 namespaces (e.g. Ekattor TV)
        url_nodes = root.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}url")
        loc_tag = "{http://www.sitemaps.org/schemas/sitemap/0.9}loc"
        if not url_nodes:
            url_nodes = root.findall(".//{http://www.google.com/schemas/sitemap/0.84}url")
            loc_tag = "{http://www.google.com/schemas/sitemap/0.84}loc"

        for u in url_nodes:
            loc_node = u.find(loc_tag)
            if loc_node is None or not loc_node.text:
                continue

            link = loc_node.text.strip()
            # Skip root homepage entries
            if link.rstrip("/") == f"https://{config['domain']}" or link.rstrip("/") == f"https://www.{config['domain']}":
                continue

            # Filter for political or national stories
            is_relevant = any(k in link.lower() for k in ["politics", "bangladesh", "national", "parliament", "country", "bnp", "govt"])
            if not is_relevant and config["category"] == "politics":
                continue

            # Extract title from Google News namespace
            title_node = u.find(".//{http://www.google.com/schemas/sitemap-news/0.9}title")
            pub_node = u.find(".//{http://www.google.com/schemas/sitemap-news/0.9}publication_date")

            if title_node is not None and title_node.text:
                raw_title = title_node.text.strip()
                title = re.sub(r'<[^>]+>', '', raw_title).strip()
            else:
                # Fallback: extract slug from URL (replaced by og:title during enrichment if numeric)
                title = link.rstrip("/").split("/")[-1].replace("-", " ").title()

            articles.append({
                "source": config["name"],
                "slug": config["slug"],
                "domain": config["domain"],
                "source_type": config.get("source_type", "newspaper"),
                "title": title,
                "url": link,
                "pub_date": pub_node.text.strip() if pub_node is not None and pub_node.text else "",
                "snippet": ""
            })

            if len(articles) >= limit:
                break

        return articles

    async def close(self):
        await self.client.aclose()

