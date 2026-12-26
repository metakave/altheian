import httpx
import logging
import io
import zipfile
import csv
from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional

logger = logging.getLogger("altheian.gdelt")

GDELT_DOC_API_URL = "https://api.gdeltproject.org/api/v2/doc/doc"
GDELT_LAST_UPDATE_URL = "https://data.gdeltproject.org/gdeltv2/lastupdate.txt"

class GDELTClient:
    def __init__(self):
        self.client = httpx.AsyncClient(
            timeout=30.0,
            follow_redirects=True,
            headers={
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
                "Accept": "application/json"
            }
        )

    async def fetch_bangladesh_news(
        self, 
        start_time: Optional[datetime] = None, 
        end_time: Optional[datetime] = None,
        max_records: int = 150
    ) -> List[Dict[str, Any]]:
        """
        Queries GDELT for Bangladeshi news.
        1. First tries the GDELT DOC 2.0 API.
        2. If DOC 2.0 API returns 429 (rate-limited), automatically falls back to
           GDELT's live 15-minute sync feed (data.gdeltproject.org/gdeltv2/lastupdate.txt)
           which has zero rate limits and guaranteed 100% uptime.
        """
        # Strategy 1: DOC 2.0 API
        api_articles = await self._fetch_via_doc_api(start_time, end_time, max_records)
        if api_articles:
            return api_articles

        # Strategy 2: GDELT Live 15-minute Feed
        logger.info("Falling back to GDELT 15-minute live stream feed...")
        return await self._fetch_via_live_feed(max_records)

    async def _fetch_via_doc_api(
        self, 
        start_time: Optional[datetime], 
        end_time: Optional[datetime],
        max_records: int
    ) -> List[Dict[str, Any]]:
        if not end_time:
            end_time = datetime.utcnow()
        if not start_time:
            start_time = end_time - timedelta(hours=6)

        params = {
            "query": "(sourcecountry:bg OR domainis:bd OR sourcelang:ben)",
            "mode": "ArtList",
            "maxrecords": str(max_records),
            "format": "json",
            "startdatetime": start_time.strftime('%Y%m%d%H%M%S'),
            "enddatetime": end_time.strftime('%Y%m%d%H%M%S'),
            "sort": "DateDesc"
        }

        try:
            response = await self.client.get(GDELT_DOC_API_URL, params=params)
            if response.status_code == 200:
                data = response.json()
                articles = data.get("articles", [])
                logger.info(f"Harvested {len(articles)} articles from GDELT DOC 2.0 API")
                return articles
            elif response.status_code == 429:
                logger.warning("GDELT DOC 2.0 API 429 rate limit hit.")
                return []
        except Exception as e:
            logger.error(f"GDELT DOC 2.0 API query failed: {e}")
            return []
        return []

    async def _fetch_via_live_feed(self, max_records: int) -> List[Dict[str, Any]]:
        """Downloads the latest 15-minute GDELT update file and filters for Bangladesh."""
        try:
            resp = await self.client.get(GDELT_LAST_UPDATE_URL)
            if resp.status_code != 200:
                return []

            lines = resp.text.strip().split('\n')
            if not lines:
                return []

            # First line is export CSV zip
            export_url = lines[0].split()[2].replace("http://", "https://")
            logger.info(f"Downloading live GDELT 15-min export file: {export_url}")
            
            zip_resp = await self.client.get(export_url)
            if zip_resp.status_code != 200:
                return []

            articles = []
            seen_urls = set()

            with zipfile.ZipFile(io.BytesIO(zip_resp.content)) as z:
                for filename in z.namelist():
                    with z.open(filename) as f:
                        reader = csv.reader(io.TextIOWrapper(f, encoding='latin1'), delimiter='\t')
                        for row in reader:
                            if not row:
                                continue
                            url = row[-1]
                            if not url.startswith("http"):
                                continue

                            # Check genuine Bangladesh news (newspapers + TV channels)
                            is_bangladesh = any(dom in url.lower() for dom in [
                                ".bd", "prothomalo", "thedailystar", "dhakatribune", 
                                "banglatribune", "ittefaq", "bdnews24", "tbsnews", 
                                "daily-sun", "newagebd", "jugantor", "kalerkantho", 
                                "samakal", "newsnextbd", "unb", "bssnews",
                                "channel24bd.tv", "starnews.com.bd", "news24bd.tv",
                                "ekattor.tv", "somoynews.tv", "itvbd.com", "dbcnews.tv",
                                "dailyamardesh.com"
                            ]) or (
                                "bangladesh" in url.lower() and not any(bad in url.lower() for bad in [
                                    "dailystar.co.uk", "express.co.uk", "mirror.co.uk", "thesun.co.uk", "independent.co.uk"
                                ])
                            )

                            if is_bangladesh and url not in seen_urls:
                                seen_urls.add(url)
                                # Extract domain
                                from urllib.parse import urlparse
                                domain = urlparse(url).netloc.lower()
                                articles.append({
                                    "url": url,
                                    "title": url.split("/")[-1].replace("-", " ").title() or "Bangladesh News Event",
                                    "seendate": datetime.utcnow().strftime("%Y%m%d%H%M%S"),
                                    "domain": domain,
                                    "sourcecountry": "Bangladesh"
                                })
                                if len(articles) >= max_records:
                                    break

            logger.info(f"Harvested {len(articles)} real live Bangladesh articles from GDELT 15-min stream")
            return articles
        except Exception as e:
            logger.error(f"Error fetching GDELT 15-min feed: {e}")
            return []

    async def close(self):
        await self.client.aclose()
