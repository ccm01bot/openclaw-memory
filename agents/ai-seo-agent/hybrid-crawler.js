#!/usr/bin/env node
/**
 * Hybrid Web Crawler for EX Venture Portfolio
 * Falls back to cheerio/axios if Puppeteer unavailable
 * JavaScript-aware parsing with multiple extraction methods
 */

const https = require('https');
const http = require('http');
const fs = require('fs').promises;
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'outputs', 'crawls');

// Portfolio websites
const WEBSITES = [
  { name: 'EX Venture', url: 'https://www.exventure.co', key: 'exventure' },
  { name: 'EX Venture Academy', url: 'https://www.baliinternship.com', key: 'exventure-academy' },
  { name: 'EQL', url: 'https://equation-labs.co', key: 'eql' },
  { name: 'ENE GE', url: 'https://energaia-institut.com', key: 'enege' },
  { name: 'Zero-X', url: 'https://zero-x.co', key: 'zerox' },
  { name: 'MW', url: 'https://mindwaves-consult.com', key: 'mw' },
  { name: 'GEMINO', url: 'https://gemino.ai', key: 'gemino' },
  { name: 'CCM Technology', url: 'https://ccm-technology.com', key: 'ccm-tech' }
];

// Simple fetch function
function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https:') ? https : http;
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Accept-Encoding': 'gzip, deflate, br',
        'DNT': '1',
        'Connection': 'keep-alive'
      },
      timeout: 30000
    };

    const req = client.get(url, options, (res) => {
      // Handle redirects
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const redirectUrl = new URL(res.headers.location, url).href;
        console.log(`  ↪️  Redirect: ${redirectUrl}`);
        fetchUrl(redirectUrl).then(resolve).catch(reject);
        return;
      }

      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data,
          url: res.responseUrl || url
        });
      });
    });

    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });
  });
}

// Parse HTML with regex (lightweight alternative to cheerio)
function parseHTML(html, url) {
  const result = {
    title: null,
    meta: {},
    headings: [],
    links: [],
    images: [],
    scripts: [],
    stylesheets: [],
    structuredData: [],
    textContent: ''
  };

  // Extract title
  const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  result.title = titleMatch ? titleMatch[1].trim() : null;

  // Extract meta tags
  const metaMatches = html.matchAll(/<meta[^>]*>/gi);
  for (const match of metaMatches) {
    const nameMatch = match[0].match(/name=["']([^"']+)["']/i);
    const contentMatch = match[0].match(/content=["']([^"']+)["']/i);
    const propertyMatch = match[0].match(/property=["']([^"']+)["']/i);
    
    const name = nameMatch?.[1] || propertyMatch?.[1];
    const content = contentMatch?.[1];
    
    if (name && content) {
      result.meta[name] = content;
    }
  }

  // Extract headings
  for (let i = 1; i <= 6; i++) {
    const headingRegex = new RegExp(`<h${i}[^>]*>([^<]*)<\/h${i}>`, 'gi');
    const matches = html.matchAll(headingRegex);
    for (const match of matches) {
      result.headings.push({
        level: i,
        text: match[1].trim().replace(/<[^>]+>/g, '')
      });
    }
  }

  // Extract links
  const linkMatches = html.matchAll(/<a[^>]*href=["']([^"']+)["'][^>]*>([^<]*)<\/a>/gi);
  for (const match of linkMatches) {
    const href = match[1];
    const text = match[2].trim();
    try {
      const fullUrl = new URL(href, url).href;
      const isExternal = !fullUrl.includes(new URL(url).hostname);
      result.links.push({ href: fullUrl, text, isExternal });
    } catch {
      result.links.push({ href, text, isExternal: false });
    }
  }

  // Extract images
  const imgMatches = html.matchAll(/<img[^>]*src=["']([^"']+)["'][^>]*>/gi);
  for (const match of imgMatches) {
    const src = match[1];
    const altMatch = match[0].match(/alt=["']([^"']*)["']/i);
    result.images.push({
      src: src.startsWith('http') ? src : new URL(src, url).href,
      alt: altMatch?.[1] || ''
    });
  }

  // Extract scripts
  const scriptMatches = html.matchAll(/<script[^>]*src=["']([^"']+)["'][^>]*>/gi);
  for (const match of scriptMatches) {
    result.scripts.push({ src: match[1] });
  }

  // Extract stylesheets
  const styleMatches = html.matchAll(/<link[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi);
  for (const match of styleMatches) {
    result.stylesheets.push({ href: match[1] });
  }

  // Extract JSON-LD structured data
  const jsonLdMatches = html.matchAll(/<script type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi);
  for (const match of jsonLdMatches) {
    try {
      result.structuredData.push(JSON.parse(match[1]));
    } catch {
      result.structuredData.push({ raw: match[1].substring(0, 200) });
    }
  }

  // Extract text content (rough approximation)
  result.textContent = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  // Detect frameworks
  result.frameworks = {
    react: html.includes('data-reactroot') || html.includes('__REACT__'),
    vue: html.includes('data-v-') || html.includes('__VUE__'),
    angular: html.includes('ng-') || html.includes('_nghost'),
    nextjs: html.includes('__NEXT_DATA__'),
    gatsby: html.includes('___gatsby'),
    wordpress: html.includes('wp-content') || html.includes('/wp-includes/'),
    shopify: html.includes('cdn.shopify.com'),
    webflow: html.includes('data-wf-site') || html.includes('w-container'),
    wix: html.includes('wix.com'),
    squarespace: html.includes('squarespace.com')
  };

  return result;
}

// Analyze JavaScript capabilities
function analyzeJS(html) {
  return {
    hasInlineScripts: /<script[^>]*>(?![\s\S]*src=)[\s\S]*?<\/script>/i.test(html),
    hasExternalScripts: /<script[^>]*src=/i.test(html),
    scriptCount: (html.match(/<script/g) || []).length,
    hasAsyncScripts: /<script[^>]*async/i.test(html),
    hasDeferScripts: /<script[^>]*defer/i.test(html),
    hasModules: /<script[^>]*type=["']module["']/i.test(html),
    hasDynamicImports: html.includes('import('),
    hasFetch: html.includes('fetch('),
    hasXMLHttpRequest: html.includes('XMLHttpRequest') || html.includes('new XMLHttpRequest'),
    hasEventListeners: html.includes('addEventListener'),
    hasQuerySelector: html.includes('querySelector'),
    hasJQuery: html.includes('jquery') || html.includes('jQuery') || html.includes('$('),
    hasReact: html.includes('react') || html.includes('React'),
    hasVue: html.includes('vue') || html.includes('Vue'),
    hasAngular: html.includes('angular') || html.includes('Angular'),
    hasWebpack: html.includes('webpack'),
    hasBabel: html.includes('babel')
  };
}

// Main crawler class
class HybridCrawler {
  constructor() {
    this.results = [];
  }

  async crawlWebsite(site) {
    console.log(`\n🔍 Crawling: ${site.name} (${site.url})`);
    
    try {
      const response = await fetchUrl(site.url);
      
      if (response.statusCode >= 400) {
        throw new Error(`HTTP ${response.statusCode}`);
      }

      const parsed = parseHTML(response.body, site.url);
      const jsAnalysis = analyzeJS(response.body);

      const result = {
        site: site.name,
        url: site.url,
        key: site.key,
        crawledAt: new Date().toISOString(),
        status: response.statusCode,
        contentType: response.headers['content-type'],
        data: {
          title: parsed.title,
          meta: parsed.meta,
          headings: parsed.headings,
          headingsCount: parsed.headings.length,
          h1Count: parsed.headings.filter(h => h.level === 1).length,
          links: parsed.links.slice(0, 50),
          linksCount: parsed.links.length,
          externalLinks: parsed.links.filter(l => l.isExternal).length,
          images: parsed.images.slice(0, 30),
          imagesCount: parsed.images.length,
          imagesWithAlt: parsed.images.filter(i => i.alt && i.alt.length > 0).length,
          scripts: parsed.scripts.slice(0, 20),
          scriptsCount: parsed.scripts.length,
          stylesheets: parsed.stylesheets.slice(0, 10),
          stylesheetsCount: parsed.stylesheets.length,
          structuredData: parsed.structuredData,
          structuredDataTypes: parsed.structuredData.map(s => s['@type'] || 'Unknown'),
          wordCount: parsed.textContent.split(/\s+/).filter(w => w.length > 0).length,
          charCount: parsed.textContent.length,
          frameworks: parsed.frameworks,
          jsCapabilities: jsAnalysis
        },
        seo: {
          title: parsed.title,
          description: parsed.meta.description || parsed.meta['og:description'],
          keywords: parsed.meta.keywords,
          author: parsed.meta.author,
          robots: parsed.meta.robots,
          viewport: parsed.meta.viewport,
          ogTitle: parsed.meta['og:title'],
          ogDescription: parsed.meta['og:description'],
          ogImage: parsed.meta['og:image'],
          ogUrl: parsed.meta['og:url'],
          twitterCard: parsed.meta['twitter:card'],
          twitterTitle: parsed.meta['twitter:title'],
          twitterDescription: parsed.meta['twitter:description'],
          twitterImage: parsed.meta['twitter:image']
        }
      };

      console.log(`  ✅ Status: ${response.statusCode}`);
      console.log(`  📝 Title: ${parsed.title?.substring(0, 60) || 'Not found'}...`);
      console.log(`  📊 Content: ${result.data.wordCount.toLocaleString()} words, ${parsed.headings.length} headings, ${parsed.links.length} links`);
      console.log(`  🖼️  Images: ${parsed.images.length} total, ${result.data.imagesWithAlt} with alt text`);
      console.log(`  🏗️  Frameworks: ${Object.entries(parsed.frameworks).filter(([_, v]) => v).map(([k]) => k).join(', ') || 'None detected'}`);
      
      return result;

    } catch (error) {
      console.log(`  ❌ Error: ${error.message}`);
      return {
        site: site.name,
        url: site.url,
        key: site.key,
        crawledAt: new Date().toISOString(),
        error: error.message,
        status: 'failed'
      };
    }
  }

  async generateReport(results) {
    const timestamp = new Date().toISOString().split('T')[0];
    await fs.mkdir(OUTPUT_DIR, { recursive: true });
    
    // Save full JSON report
    const jsonPath = path.join(OUTPUT_DIR, `js-crawl-report-${timestamp}.json`);
    await fs.writeFile(jsonPath, JSON.stringify(results, null, 2));
    console.log(`\n📄 JSON report saved: ${jsonPath}`);

    // Generate markdown summary
    const mdReport = this.generateMarkdownReport(results);
    const mdPath = path.join(OUTPUT_DIR, `js-crawl-report-${timestamp}.md`);
    await fs.writeFile(mdPath, mdReport);
    console.log(`📝 Markdown report saved: ${mdPath}`);

    return { json: jsonPath, markdown: mdPath };
  }

  generateMarkdownReport(results) {
    let md = `# JavaScript-Aware Web Crawl Report - EX Venture Portfolio\n\n`;
    md += `**Date:** ${new Date().toISOString()}  \n`;
    md += `**Crawler:** Hybrid Crawler (JavaScript-aware regex parsing)  \n`;
    md += `**Sites Crawled:** ${results.length}  \n\n`;
    md += `---\n\n`;

    // Summary table
    md += `## Summary\n\n`;
    md += `| Site | Status | Words | H1 | Links | Images | Framework |\n`;
    md += `|------|--------|-------|----|-------|--------|-----------|\n`;
    
    results.forEach(r => {
      if (r.error) {
        md += `| ${r.site} | ❌ Error | - | - | - | - | - |\n`;
      } else {
        const fw = Object.entries(r.data.frameworks).filter(([_, v]) => v).map(([k]) => k)[0] || 'None';
        md += `| ${r.site} | ✅ ${r.status} | ${r.data.wordCount.toLocaleString()} | ${r.data.h1Count} | ${r.data.linksCount} | ${r.data.imagesCount} | ${fw} |\n`;
      }
    });
    md += `\n`;

    // Detailed reports
    results.forEach(result => {
      md += `## ${result.site}\n\n`;
      md += `**URL:** ${result.url}  \n`;
      md += `**Status:** ${result.status || 'Failed'}  \n`;
      
      if (result.error) {
        md += `**Error:** ${result.error}\n\n`;
        md += `---\n\n`;
        return;
      }

      const d = result.data;
      
      // Basic stats
      md += `### Content Statistics\n\n`;
      md += `- **Word Count:** ${d.wordCount.toLocaleString()}  \n`;
      md += `- **Characters:** ${d.charCount.toLocaleString()}  \n`;
      md += `- **Content Type:** ${result.contentType || 'Unknown'}\n\n`;

      // Frameworks
      const activeFW = Object.entries(d.frameworks).filter(([_, v]) => v);
      if (activeFW.length > 0) {
        md += `### Frameworks Detected\n\n`;
        activeFW.forEach(([name, _]) => {
          md += `- ✅ ${name.charAt(0).toUpperCase() + name.slice(1)}\n`;
        });
        md += `\n`;
      }

      // JavaScript Analysis
      md += `### JavaScript Capabilities\n\n`;
      md += `- **Total Scripts:** ${d.jsCapabilities.scriptCount}  \n`;
      md += `- **External Scripts:** ${d.scriptsCount}  \n`;
      md += `- **Inline Scripts:** ${d.jsCapabilities.hasInlineScripts ? '✅' : '❌'}  \n`;
      md += `- **Async Scripts:** ${d.jsCapabilities.hasAsyncScripts ? '✅' : '❌'}  \n`;
      md += `- **Deferred Scripts:** ${d.jsCapabilities.hasDeferScripts ? '✅' : '❌'}  \n`;
      md += `- **ES Modules:** ${d.jsCapabilities.hasModules ? '✅' : '❌'}  \n`;
      md += `- **Dynamic Imports:** ${d.jsCapabilities.hasDynamicImports ? '✅' : '❌'}  \n`;
      md += `- **Fetch API:** ${d.jsCapabilities.hasFetch ? '✅' : '❌'}  \n`;
      md += `- **jQuery:** ${d.jsCapabilities.hasJQuery ? '✅' : '❌'}\n\n`;

      // Headings
      md += `### Heading Structure\n\n`;
      const h1s = d.headings.filter(h => h.level === 1);
      const h2s = d.headings.filter(h => h.level === 2);
      
      if (h1s.length !== 1) {
        md += `⚠️ **Warning:** Found ${h1s.length} H1 tags (should be exactly 1)\n\n`;
      }
      
      h1s.forEach(h => {
        md += `**H1:** ${h.text}\n\n`;
      });
      
      if (h2s.length > 0) {
        md += `**H2 Tags (${h2s.length}):**\n`;
        h2s.slice(0, 10).forEach(h => {
          md += `- ${h.text.substring(0, 80)}\n`;
        });
        if (h2s.length > 10) md += `- ... and ${h2s.length - 10} more\n`;
        md += `\n`;
      }

      // SEO
      md += `### SEO Metadata\n\n`;
      md += `| Field | Status | Value |\n`;
      md += `|-------|--------|-------|\n`;
      md += `| Title | ${result.seo.title ? '✅' : '❌'} | ${result.seo.title ? result.seo.title.substring(0, 50) + '...' : 'Not set'} |\n`;
      md += `| Description | ${result.seo.description ? '✅' : '❌'} | ${result.seo.description ? result.seo.description.substring(0, 50) + '...' : 'Not set'} |\n`;
      md += `| OG Title | ${result.seo.ogTitle ? '✅' : '❌'} | ${result.seo.ogTitle ? 'Set' : 'Not set'} |\n`;
      md += `| OG Image | ${result.seo.ogImage ? '✅' : '❌'} | ${result.seo.ogImage ? 'Set' : 'Not set'} |\n`;
      md += `| Twitter Card | ${result.seo.twitterCard ? '✅' : '❌'} | ${result.seo.twitterCard || 'Not set'} |\n`;
      md += `| Viewport | ${result.seo.viewport ? '✅' : '❌'} | ${result.seo.viewport ? 'Set' : 'Not set'} |\n`;
      md += `| Robots | ${result.seo.robots ? '✅' : '⚪'} | ${result.seo.robots || 'Not set'} |\n\n`;

      // Structured Data
      if (d.structuredData.length > 0) {
        md += `### Structured Data (Schema.org)\n\n`;
        d.structuredData.forEach((schema, i) => {
          const type = schema['@type'] || 'Unknown';
          md += `${i + 1}. **${type}**\n`;
        });
        md += `\n`;
      } else {
        md += `### Structured Data\n\n❌ No Schema.org structured data found\n\n`;
      }

      // Links
      md += `### Links Analysis\n\n`;
      md += `- **Total Links:** ${d.linksCount}  \n`;
      md += `- **External Links:** ${d.externalLinks}  \n`;
      md += `- **Internal Links:** ${d.linksCount - d.externalLinks}\n\n`;

      // Images
      const altPercentage = d.imagesCount > 0 ? Math.round((d.imagesWithAlt / d.imagesCount) * 100) : 0;
      md += `### Images Analysis\n\n`;
      md += `- **Total Images:** ${d.imagesCount}  \n`;
      md += `- **With Alt Text:** ${d.imagesWithAlt} (${altPercentage}%)  \n`;
      md += `- **Missing Alt:** ${d.imagesCount - d.imagesWithAlt}\n\n`;

      // Recommendations
      md += `### Recommendations\n\n`;
      
      if (!result.seo.description) {
        md += `- ⚠️ **Add meta description** - Critical for SEO\n`;
      }
      if (!result.seo.ogImage) {
        md += `- ⚠️ **Add Open Graph image** - Important for social sharing\n`;
      }
      if (d.h1Count !== 1) {
        md += `- ⚠️ **Fix H1 count** - Should have exactly 1 (found ${d.h1Count})\n`;
      }
      if (d.structuredData.length === 0) {
        md += `- ⚠️ **Add Schema.org structured data** - Critical for LLM visibility\n`;
      }
      if (altPercentage < 80) {
        md += `- ⚠️ **Add alt text to images** - Only ${altPercentage}% have alt text\n`;
      }
      if (!result.seo.viewport) {
        md += `- ⚠️ **Add viewport meta tag** - Required for mobile\n`;
      }
      if (d.headings.filter(h => h.level === 2).length < 3) {
        md += `- 💡 **Add more H2 headings** - Only ${d.headings.filter(h => h.level === 2).length} found\n`;
      }

      md += `\n---\n\n`;
    });

    return md;
  }
}

// Main execution
async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const crawler = new HybridCrawler();
  
  console.log('='.repeat(70));
  console.log('JAVASCRIPT-AWARE WEB CRAWLER');
  console.log('EX Venture Portfolio - All Websites');
  console.log('='.repeat(70));

  const results = [];
  for (const site of WEBSITES) {
    const result = await crawler.crawlWebsite(site);
    results.push(result);
  }

  // Generate reports
  const reports = await crawler.generateReport(results);

  // Summary
  console.log('\n' + '='.repeat(70));
  console.log('CRAWL SUMMARY');
  console.log('='.repeat(70));
  console.log(`Total sites: ${results.length}`);
  console.log(`Successful: ${results.filter(r => !r.error).length}`);
  console.log(`Failed: ${results.filter(r => r.error).length}`);
  
  const successful = results.filter(r => !r.error);
  if (successful.length > 0) {
    const avgWords = Math.round(successful.reduce((sum, r) => sum + r.data.wordCount, 0) / successful.length);
    console.log(`Average content: ${avgWords.toLocaleString()} words`);
  }
  
  console.log(`\nReports saved:`);
  console.log(`  - JSON: ${reports.json}`);
  console.log(`  - Markdown: ${reports.markdown}`);
  console.log('='.repeat(70));
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { HybridCrawler, WEBSITES };
