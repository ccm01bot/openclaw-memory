#!/usr/bin/env node
/**
 * JavaScript-Aware Web Crawler for EX Venture Portfolio
 * Uses Puppeteer to crawl JavaScript-heavy websites
 * Extracts comprehensive SEO and content data
 */

const puppeteer = require('puppeteer');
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

class JSCrawler {
  constructor() {
    this.browser = null;
    this.results = [];
  }

  async init() {
    this.browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    console.log('🚀 Browser initialized');
  }

  async crawlWebsite(site) {
    console.log(`\n🔍 Crawling: ${site.name} (${site.url})`);
    
    const page = await this.browser.newPage();
    
    try {
      // Set viewport and user agent
      await page.setViewport({ width: 1920, height: 1080 });
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');

      // Navigate and wait for full load
      const response = await page.goto(site.url, {
        waitUntil: 'networkidle2',
        timeout: 60000
      });

      // Wait for JavaScript to render
      await page.waitForTimeout(3000);

      // Extract comprehensive data
      const data = await page.evaluate(() => {
        // Helper to get text safely
        const getText = (selector) => {
          const el = document.querySelector(selector);
          return el ? el.textContent.trim() : null;
        };

        // Helper to get meta content
        const getMeta = (name) => {
          const el = document.querySelector(`meta[name="${name}"], meta[property="og:${name}"], meta[property="${name}"]`);
          return el ? el.getAttribute('content') : null;
        };

        // Extract all headings
        const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map(h => ({
          level: parseInt(h.tagName[1]),
          text: h.textContent.trim(),
          id: h.id || null
        }));

        // Extract all links
        const links = Array.from(document.querySelectorAll('a[href]')).map(a => ({
          text: a.textContent.trim().substring(0, 100),
          href: a.href,
          isExternal: !a.href.includes(window.location.hostname),
          hasTarget: a.target === '_blank'
        }));

        // Extract all images
        const images = Array.from(document.querySelectorAll('img')).map(img => ({
          src: img.src,
          alt: img.alt || '',
          width: img.width,
          height: img.height,
          loading: img.loading || 'eager'
        }));

        // Extract scripts
        const scripts = Array.from(document.querySelectorAll('script[src]')).map(s => ({
          src: s.src,
          type: s.type || 'text/javascript',
          async: s.async,
          defer: s.defer
        }));

        // Extract stylesheets
        const stylesheets = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map(s => ({
          href: s.href,
          media: s.media || 'all'
        }));

        // Extract structured data (JSON-LD)
        const structuredData = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(script => {
          try {
            return JSON.parse(script.textContent);
          } catch {
            return { raw: script.textContent.substring(0, 500) };
          }
        });

        // Extract semantic elements
        const semanticElements = {
          article: document.querySelectorAll('article').length,
          section: document.querySelectorAll('section').length,
          nav: document.querySelectorAll('nav').length,
          header: document.querySelectorAll('header').length,
          footer: document.querySelectorAll('footer').length,
          aside: document.querySelectorAll('aside').length,
          main: document.querySelectorAll('main').length
        };

        // Extract forms
        const forms = Array.from(document.querySelectorAll('form')).map(form => ({
          action: form.action,
          method: form.method,
          id: form.id,
          inputCount: form.querySelectorAll('input, select, textarea').length
        }));

        // Extract all text content
        const bodyText = document.body.innerText || '';
        const wordCount = bodyText.split(/\s+/).filter(w => w.length > 0).length;

        // Check for specific frameworks
        const frameworks = {
          react: !!window.React || !!document.querySelector('[data-reactroot]'),
          vue: !!window.Vue || !!document.querySelector('[data-v-]'),
          angular: !!window.angular || !!document.querySelector('[ng-]'),
          nextjs: document.querySelector('script#__NEXT_DATA__') !== null,
          gatsby: document.querySelector('script[id="___gatsby"]') !== null,
          wordpress: document.querySelector('meta[name="generator"][content*="WordPress"]') !== null,
          shopify: document.querySelector('script[src*="shopify"]') !== null,
          webflow: document.querySelector('meta[name="generator"][content*="Webflow"]') !== null
        };

        // SEO-specific data
        const seo = {
          title: document.title,
          description: getMeta('description'),
          keywords: getMeta('keywords'),
          author: getMeta('author'),
          robots: getMeta('robots'),
          viewport: getMeta('viewport'),
          canonical: document.querySelector('link[rel="canonical"]')?.href,
          ogTitle: getMeta('og:title') || getMeta('title'),
          ogDescription: getMeta('og:description') || getMeta('description'),
          ogImage: getMeta('og:image'),
          ogUrl: getMeta('og:url'),
          twitterCard: getMeta('twitter:card'),
          twitterTitle: getMeta('twitter:title'),
          twitterDescription: getMeta('twitter:description'),
          twitterImage: getMeta('twitter:image')
        };

        // Performance metrics (if available)
        const performance = window.performance ? {
          loadTime: window.performance.timing?.loadEventEnd - window.performance.timing?.navigationStart,
          domContentLoaded: window.performance.timing?.domContentLoadedEventEnd - window.performance.timing?.navigationStart
        } : null;

        return {
          title: document.title,
          url: window.location.href,
          headings,
          links: links.slice(0, 100), // Limit to first 100
          images: images.slice(0, 50), // Limit to first 50
          scripts: scripts.slice(0, 30),
          stylesheets: stylesheets.slice(0, 20),
          structuredData,
          semanticElements,
          forms,
          wordCount,
          charCount: bodyText.length,
          frameworks,
          seo,
          performance,
          hasIframe: document.querySelectorAll('iframe').length > 0,
          hasVideo: document.querySelectorAll('video').length > 0,
          hasCanvas: document.querySelectorAll('canvas').length > 0,
          hasSVG: document.querySelectorAll('svg').length > 0,
          language: document.documentElement.lang || 'en'
        };
      });

      // Additional page metrics
      const metrics = await page.metrics();
      
      // Screenshot (optional, saved separately)
      const screenshotPath = path.join(OUTPUT_DIR, 'screenshots', `${site.key}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });

      const result = {
        site: site.name,
        url: site.url,
        key: site.key,
        crawledAt: new Date().toISOString(),
        status: response.status(),
        statusText: response.statusText(),
        contentType: response.headers()['content-type'],
        data,
        metrics: {
          jsHeapSize: metrics.JSHeapUsedSize,
          jsTotalSize: metrics.JSHeapTotalSize,
          eventCount: metrics.EventCount
        },
        screenshot: screenshotPath
      };

      console.log(`  ✅ Crawled: ${data.wordCount} words, ${data.headings.length} headings, ${data.links.length} links`);
      console.log(`  📸 Screenshot saved: ${screenshotPath}`);
      
      await page.close();
      return result;

    } catch (error) {
      console.log(`  ❌ Error: ${error.message}`);
      await page.close();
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
    const reportPath = path.join(OUTPUT_DIR, `crawl-report-${timestamp}.json`);
    
    // Save full JSON report
    await fs.writeFile(reportPath, JSON.stringify(results, null, 2));
    console.log(`\n📄 Full report saved: ${reportPath}`);

    // Generate markdown summary
    const mdReport = this.generateMarkdownReport(results);
    const mdPath = path.join(OUTPUT_DIR, `crawl-report-${timestamp}.md`);
    await fs.writeFile(mdPath, mdReport);
    console.log(`📝 Markdown report saved: ${mdPath}`);

    return { json: reportPath, markdown: mdPath };
  }

  generateMarkdownReport(results) {
    let md = `# JavaScript Web Crawl Report - EX Venture Portfolio\n\n`;
    md += `**Date:** ${new Date().toISOString()}  \n`;
    md += `**Sites Crawled:** ${results.length}  \n`;
    md += `**Crawler:** Puppeteer (JavaScript-aware)\n\n`;
    md += `---\n\n`;

    results.forEach(result => {
      md += `## ${result.site}\n\n`;
      md += `**URL:** ${result.url}  \n`;
      md += `**Status:** ${result.status || 'Failed'}  \n`;
      
      if (result.error) {
        md += `**Error:** ${result.error}\n\n`;
        return;
      }

      const d = result.data;
      md += `**Word Count:** ${d.wordCount.toLocaleString()}  \n`;
      md += `**Headings:** ${d.headings.length}  \n`;
      md += `**Links:** ${d.links.length}  \n`;
      md += `**Images:** ${d.images.length}  \n`;
      md += `**Language:** ${d.language}\n\n`;

      // Frameworks detected
      const activeFrameworks = Object.entries(d.frameworks)
        .filter(([_, v]) => v)
        .map(([k]) => k);
      if (activeFrameworks.length > 0) {
        md += `**Frameworks Detected:** ${activeFrameworks.join(', ')}  \n\n`;
      }

      // Semantic HTML
      md += `### Semantic HTML Structure\n\n`;
      md += `- Articles: ${d.semanticElements.article}  \n`;
      md += `- Sections: ${d.semanticElements.section}  \n`;
      md += `- Navigation: ${d.semanticElements.nav}  \n`;
      md += `- Headers: ${d.semanticElements.header}  \n`;
      md += `- Footers: ${d.semanticElements.footer}  \n`;
      md += `- Main content: ${d.semanticElements.main}\n\n`;

      // SEO
      md += `### SEO Metadata\n\n`;
      md += `**Title:** ${d.seo.title || 'Not set'}  \n`;
      md += `**Description:** ${d.seo.description ? d.seo.description.substring(0, 150) + '...' : 'Not set'}  \n`;
      md += `**Canonical:** ${d.seo.canonical || 'Not set'}  \n`;
      md += `**OG Image:** ${d.seo.ogImage ? '✅ Set' : '❌ Missing'}  \n`;
      md += `**Twitter Card:** ${d.seo.twitterCard || 'Not set'}\n\n`;

      // Headings
      md += `### Headings Structure\n\n`;
      d.headings.slice(0, 10).forEach(h => {
        md += `${'  '.repeat(h.level - 1)}- H${h.level}: ${h.text.substring(0, 80)}\n`;
      });
      if (d.headings.length > 10) {
        md += `\n*... and ${d.headings.length - 10} more headings*\n`;
      }
      md += `\n`;

      // Structured Data
      if (d.structuredData.length > 0) {
        md += `### Structured Data (Schema.org)\n\n`;
        d.structuredData.forEach((schema, i) => {
          const type = schema['@type'] || 'Unknown';
          md += `${i + 1}. **${type}**\n`;
        });
        md += `\n`;
      }

      // Links summary
      const externalLinks = d.links.filter(l => l.isExternal).length;
      md += `### Links Summary\n\n`;
      md += `- Internal: ${d.links.length - externalLinks}  \n`;
      md += `- External: ${externalLinks}\n\n`;

      // Images summary
      const imagesWithAlt = d.images.filter(i => i.alt && i.alt.length > 0).length;
      md += `### Images Summary\n\n`;
      md += `- Total: ${d.images.length}  \n`;
      md += `- With alt text: ${imagesWithAlt} (${Math.round(imagesWithAlt / d.images.length * 100)}%)  \n`;
      md += `- Without alt: ${d.images.length - imagesWithAlt}\n\n`;

      // Recommendations
      md += `### Recommendations\n\n`;
      
      if (!d.seo.description) {
        md += `- ⚠️ **Add meta description**\n`;
      }
      if (!d.seo.ogImage) {
        md += `- ⚠️ **Add Open Graph image**\n`;
      }
      if (d.images.length > d.images.filter(i => i.alt).length) {
        md += `- ⚠️ **Add alt text to ${d.images.length - imagesWithAlt} images**\n`;
      }
      if (d.semanticElements.main === 0) {
        md += `- ⚠️ **Add semantic <main> element**\n`;
      }
      if (d.structuredData.length === 0) {
        md += `- ⚠️ **Add Schema.org structured data**\n`;
      }
      if (d.headings.filter(h => h.level === 1).length !== 1) {
        md += `- ⚠️ **Should have exactly one H1 (found ${d.headings.filter(h => h.level === 1).length})**\n`;
      }

      md += `\n---\n\n`;
    });

    return md;
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      console.log('\n🔒 Browser closed');
    }
  }
}

// Main execution
async function main() {
  // Ensure output directories exist
  await fs.mkdir(path.join(OUTPUT_DIR, 'screenshots'), { recursive: true });

  const crawler = new JSCrawler();
  
  try {
    await crawler.init();
    
    // Crawl all websites
    const results = [];
    for (const site of WEBSITES) {
      const result = await crawler.crawlWebsite(site);
      results.push(result);
    }

    // Generate reports
    const reports = await crawler.generateReport(results);

    // Summary
    console.log('\n' + '='.repeat(60));
    console.log('CRAWL SUMMARY');
    console.log('='.repeat(60));
    console.log(`Total sites: ${results.length}`);
    console.log(`Successful: ${results.filter(r => !r.error).length}`);
    console.log(`Failed: ${results.filter(r => r.error).length}`);
    console.log(`\nReports saved:`);
    console.log(`  - JSON: ${reports.json}`);
    console.log(`  - Markdown: ${reports.markdown}`);
    console.log('='.repeat(60));

  } catch (error) {
    console.error('Crawler error:', error);
  } finally {
    await crawler.close();
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { JSCrawler, WEBSITES };
