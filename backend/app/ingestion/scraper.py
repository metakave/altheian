import httpx
import hashlib
import logging
from urllib.parse import urlparse
from typing import Optional, Dict, Any
import trafilatura

logger = logging.getLogger("altheian.scraper")

def get_url_hash(url: str) -> str:
    """Returns normalized SHA-256 hash for URL deduplication."""
    # Strip tracking parameters
    parsed = urlparse(url)
    clean_url = f"{parsed.scheme}://{parsed.netloc}{parsed.path}"
    return hashlib.sha256(clean_url.encode('utf-8')).hexdigest()

def extract_domain_name(url: str) -> str:
    """Extracts base domain from URL (e.g., 'prothomalo.com')."""
    parsed = urlparse(url)
    netloc = parsed.netloc.lower()
    if netloc.startswith("www."):
        netloc = netloc[4:]
    return netloc

class ArticleScraper:
    def __init__(self):
        self.client = httpx.AsyncClient(
            timeout=20.0,
            follow_redirects=True,
            headers={
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
                "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
                "Accept-Language": "bn-BD,bn;q=0.9,en-US;q=0.8,en;q=0.7"
            }
        )

    async def scrape_article(self, url: str) -> Optional[Dict[str, Any]]:
        """
        Fetches full HTML and uses trafilatura to extract primary content,
        author, and publish date.
        """
        try:
            response = await self.client.get(url)
            if response.status_code != 200:
                logger.warning(f"Failed to fetch {url}, status code: {response.status_code}")
                return None

            html_content = response.text
            extracted_text = trafilatura.extract(
                html_content,
                include_comments=False,
                include_tables=True,
                no_fallback=False,
                favor_recall=True
            )

            if not extracted_text or len(extracted_text.strip()) < 80:
                logger.info(f"Insufficient body text extracted from {url}")
                return None

            metadata = trafilatura.extract_metadata(html_content)

            title = metadata.title if metadata and metadata.title else ""
            author = metadata.author if metadata and metadata.author else None
            date = metadata.date if metadata and metadata.date else None

            return {
                "url": url,
                "url_hash": get_url_hash(url),
                "domain": extract_domain_name(url),
                "title": title,
                "content_text": extracted_text.strip(),
                "author": author,
                "date_str": date,
            }
        except Exception as e:
            logger.error(f"Error scraping {url}: {e}")
            return None

    async def close(self):
        await self.client.aclose()
