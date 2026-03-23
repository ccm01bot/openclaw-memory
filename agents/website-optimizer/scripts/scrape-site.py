#!/usr/bin/env python3
"""
Crawl4AI Website Scraper for OpenClaw
Scrapes websites and saves structured data
"""

import asyncio
import sys
import json
import os
from urllib.parse import urljoin, urlparse
from crawl4ai import AsyncWebCrawler, CrawlerRunConfig, CacheMode

async def scrape_site(url, output_dir=None):
    """Scrape a website and save structured data"""
    
    # Create output directory
    if output_dir is None:
        domain = urlparse(url).netloc.replace(".", "_")
        output_dir = f"./scraped/{domain}"
    
    os.makedirs(output_dir, exist_ok=True)
    
    print(f"🕷️  Starting scrape of {url}")
    print(f"📁 Output: {output_dir}/")
    
    # Configure crawler
    config = CrawlerRunConfig(
        cache_mode=CacheMode.BYPASS,
        screenshot=False,
        pdf=False
    )
    
    all_pages = []
    base_domain = urlparse(url).netloc
    
    async with AsyncWebCrawler() as crawler:
        # Start with main page
        result = await crawler.arun(url=url, config=config)
        
        if result.success:
            print(f"✅ Scraped: {result.url}")
            
            # Extract data
            data = {
                "url": result.url,
                "title": result.metadata.get("title", ""),
                "description": result.metadata.get("description", ""),
                "keywords": result.metadata.get("keywords", ""),
                "author": result.metadata.get("author", ""),
                "markdown": result.markdown,
                "html": result.html,
                "links": {
                    "internal": [],
                    "external": []
                },
                "scraped_at": str(asyncio.get_event_loop().time())
            }
            
            # Extract links
            if result.links:
                for link in result.links.get("internal", []):
                    data["links"]["internal"].append(link.get("href", ""))
                for link in result.links.get("external", []):
                    data["links"]["external"].append(link.get("href", ""))
            
            all_pages.append(data)
            
            # Save individual page
            safe_name = "index"
            page_file = f"{output_dir}/{safe_name}.json"
            with open(page_file, "w") as f:
                json.dump(data, f, indent=2)
            
            # Create summary
            summary = {
                "source_url": url,
                "total_pages": len(all_pages),
                "scraped_at": data["scraped_at"],
                "title": data["title"],
                "description": data["description"],
                "meta_tags": {
                    "title": data["title"],
                    "description": data["description"],
                    "keywords": data["keywords"],
                    "author": data["author"]
                },
                "internal_links_count": len(data["links"]["internal"]),
                "external_links_count": len(data["links"]["external"]),
                "content_length": len(data["markdown"])
            }
            
            with open(f"{output_dir}/_summary.json", "w") as f:
                json.dump(summary, f, indent=2)
            
            # Save markdown for easy reading
            with open(f"{output_dir}/content.md", "w") as f:
                f.write(data["markdown"])
            
            print(f"✅ Scrape Complete!")
            print(f"   Pages: {len(all_pages)}")
            print(f"   Content: {len(data['markdown'])} chars")
            print(f"   Internal links: {len(data['links']['internal'])}")
            print(f"   External links: {len(data['links']['external'])}")
            print(f"   Summary: {output_dir}/_summary.json")
            
            return output_dir
        else:
            print(f"❌ Failed to scrape: {result.url}")
            return None

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 scrape-site.py <url> [output_dir]")
        print("Example: python3 scrape-site.py https://example.com ./my-site")
        sys.exit(1)
    
    url = sys.argv[1]
    output_dir = sys.argv[2] if len(sys.argv) > 2 else None
    
    result = asyncio.run(scrape_site(url, output_dir))
    
    if result:
        print(f"\n🎯 Ready! Data saved to: {result}/")
    else:
        print("\n❌ Scrape failed")
        sys.exit(1)
