# GDELT Project: Bangladesh News Extraction Plan

This document outlines a complete plan, requirements, and execution strategy to extract Bangladeshi news headlines from the GDELT Project via their DOC 2.0 API.

## 1. Overview of GDELT DOC 2.0 API
The GDELT DOC 2.0 API allows users to query a rolling 3-month window of global news coverage. It supports keyword searches, source country filtering, domain matching, and language parameters. 

**Endpoint:** `https://api.gdeltproject.org/api/v2/doc/doc`

## 2. Requirements
To execute this plan, you will need:
*   **Python 3.x** installed on your local machine.
*   **Libraries:** `requests`, `pandas`, `json`, `datetime`.
*   **Network:** An active internet connection (no API key or authentication is required).
*   **Storage:** A local directory to save the extracted `.csv` or `.json` files.

## 3. Query Strategy for Bangladeshi News
To capture "all Bangladeshi headlines from all possible sources," you need a combination of query parameters. GDELT uses FIPS 10-4 country codes for geographical data. The FIPS code for Bangladesh is **BG**.

The optimal query parameter string:
`query=(sourcecountry:bg OR domainis:bd OR sourcelang:ben)`

*   `sourcecountry:bg`: Matches news published by outlets physically located in Bangladesh.
*   `domainis:bd`: Matches any news from a `.bd` top-level domain.
*   `sourcelang:ben`: (Optional but recommended) Matches news written in Bengali, regardless of domain.

## 4. Addressing GDELT API Limitations
*   **Max Records:** The API returns a maximum of 250 records per request.
*   **Pagination:** GDELT DOC 2.0 does *not* support traditional pagination (like `page=2`). 
*   **The Workaround (Time Slicing):** To get comprehensive data without hitting the 250-article limit, you must loop your requests using small time windows (e.g., querying hour by hour using `startdatetime` and `enddatetime` parameters).

## 5. Python Implementation Guide

Here is a ready-to-use Python script to scrape headlines over a specific date range by slicing the requests into 1-hour chunks.

```python
import requests
import pandas as pd
from datetime import datetime, timedelta
import time

def fetch_gdelt_bd_news(start_date, end_date):
    url = "https://api.gdeltproject.org/api/v2/doc/doc"
    
    current_time = start_date
    all_articles = []
    
    while current_time < end_date:
        next_time = current_time + timedelta(hours=1)
        
        # Format time for GDELT API: YYYYMMDDHHMMSS
        start_str = current_time.strftime('%Y%m%d%H%M%S')
        end_str = next_time.strftime('%Y%m%d%H%M%S')
        
        params = {
            "query": "(sourcecountry:bg OR domainis:bd)",
            "mode": "ArtList",
            "maxrecords": 250,
            "format": "json",
            "startdatetime": start_str,
            "enddatetime": end_str,
            "sort": "DateDesc"
        }
        
        try:
            response = requests.get(url, params=params)
            if response.status_code == 200:
                data = response.json()
                if 'articles' in data:
                    all_articles.extend(data['articles'])
                    print(f"Fetched {len(data['articles'])} articles for {current_time}")
            elif response.status_code == 429:
                print("Rate limit hit. Waiting...")
                time.sleep(5)
                continue
        except Exception as e:
            print(f"Error fetching data: {e}")
            
        current_time = next_time
        time.sleep(1) # Be polite to the API
        
    # Convert to DataFrame and drop duplicates (if any)
    df = pd.DataFrame(all_articles)
    if not df.empty:
        df.drop_duplicates(subset=['url'], inplace=True)
        
    return df

# Example usage: Fetch the last 24 hours
end = datetime.utcnow()
start = end - timedelta(days=1)

df_news = fetch_gdelt_bd_news(start, end)
df_news.to_csv("bangladesh_gdelt_headlines.csv", index=False)
print(f"Successfully saved {len(df_news)} headlines.")
```

## 6. Going Beyond 3 Months
If you need historical data older than 3 months, the DOC 2.0 API will not work. You will need to download the raw **GDELT GKG (Global Knowledge Graph)** CSV files from the [GDELT Master File List](http://data.gdeltproject.org/gdeltv2/masterfilelist.txt), filter the rows where the source domain ends in `.bd` or mentions Bangladesh, and extract the URLs. Alternatively, querying the public GDELT BigQuery dataset is highly recommended for massive historical extraction.
