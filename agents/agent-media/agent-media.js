#!/usr/bin/env node
/**
 * Agent Media - Content Publishing Subagent
 * One-click article publishing system for venture-times.com
 * Automatic LLM-optimized SEO generation
 */

const fs = require('fs').promises;
const path = require('path');
const https = require('https');

// Paths
const AGENT_DIR = path.join(process.env.HOME, '.openclaw/workspace/agents/agent-media');
const VENTURE_TIMES_DIR = path.join(process.env.HOME, '.openclaw/workspace/venture-times');
const CONTENT_DIR = path.join(VENTURE_TIMES_DIR, 'content');
const OUTPUT_DIR = path.join(VENTURE_TIMES_DIR, 'output');

// Load OpenAI client
const { OpenAIClient } = require(path.join(process.env.HOME, '.openclaw/workspace/lib/openai-client'));

// EX Venture Portfolio Companies Database
const COMPANIES = {
  exventure: {
    name: "EX Venture",
    description: "Impact investment platform connecting entrepreneurs and innovators",
    industry: "Impact Investment",
    keywords: ["impact investing", "sustainable finance", "ESG", "venture capital"]
  },
  eql: {
    name: "EQL (Equation Labs)",
    description: "Advanced waste gasification technology for clean energy",
    industry: "CleanTech",
    keywords: ["waste gasification", "clean energy", "plasma gasification", "waste-to-energy"]
  },
  enege: {
    name: "ENE GE (Energaia)",
    description: "Bioengineering and genetic solutions for sustainability",
    industry: "BioTech",
    keywords: ["bioengineering", "synthetic biology", "genetics", "biotechnology"]
  },
  zerox: {
    name: "Zero-X",
    description: "High-performance developer platform and tools",
    industry: "AI / Developer Tools",
    keywords: ["developer platform", "API", "developer tools", "productivity"]
  },
  mw: {
    name: "MW (Mindwaves)",
    description: "Elite talent recruitment and executive search",
    industry: "Recruitment",
    keywords: ["executive recruitment", "talent acquisition", "leadership hiring"]
  },
  gemino: {
    name: "GEMINO AI",
    description: "AI precision solutions for data management",
    industry: "AI",
    keywords: ["AI data management", "machine learning", "data annotation"]
  },
  ccm: {
    name: "CCM Technology",
    description: "Carbon capture materials and biochar production",
    industry: "CleanTech",
    keywords: ["biochar", "carbon capture", "carbon sequestration"]
  }
};

// Categories
const CATEGORIES = [
  { slug: "impact-investment", name: "Impact Investment", color: "#10b981" },
  { slug: "cleantech", name: "CleanTech", color: "#0ea5e9" },
  { slug: "biotech", name: "BioTech", color: "#8b5cf6" },
  { slug: "ai", name: "AI", color: "#f59e0b" },
  { slug: "startups", name: "Startups", color: "#ec4899" },
  { slug: "sustainability", name: "Sustainability", color: "#22c55e" }
];

class AgentMedia {
  constructor() {
    this.openai = new OpenAIClient();
  }

  /**
   * Generate article from topic using OpenAI
   */
  async generateArticle(topic, options = {}) {
    const company = options.company ? COMPANIES[options.company] : null;
    const category = options.category || 'impact-investment';
    const tone = options.tone || 'professional';
    const length = options.length || 'medium'; // short, medium, long

    const wordCount = { short: 500, medium: 1000, long: 2000 }[length];

    const systemPrompt = `You are a professional tech journalist writing for Venture Times, a publication focused on impact investment, CleanTech, BioTech, and AI. 
Write engaging, informative articles that appeal to investors, entrepreneurs, and technology enthusiasts.
${company ? `This article should feature ${company.name} (${company.description}) naturally within the content.` : ''}

Key requirements:
- Use journalistic style with compelling headline
- Include specific details, data points, and examples
- Write ${wordCount}+ words
- Use subheadings (H2, H3)
- Include a compelling introduction and conclusion
- Add 3-5 FAQ questions at the end
- SEO-optimized with relevant keywords`;

    const userPrompt = `Write a comprehensive article about: ${topic}

Category: ${CATEGORIES.find(c => c.slug === category)?.name || category}
Tone: ${tone}
Target word count: ${wordCount}

Structure:
1. Compelling headline
2. Introduction (hook the reader)
3. 3-5 main sections with subheadings
4. Expert quotes or insights (you can create realistic ones)
5. Data/statistics where relevant
6. Conclusion with key takeaways
7. 3-5 FAQ questions and answers

Return the article in this format:
TITLE: [Article Title]
META_DESCRIPTION: [150-160 character description]
KEYWORDS: [comma-separated keywords]

[Article content in Markdown]

FAQ:
Q1: [Question]
A1: [Answer]
...`;

    try {
      const result = await this.openai.generateContent(userPrompt, {
        systemPrompt,
        maxTokens: 4000,
        temperature: 0.7
      });

      return this.parseGeneratedArticle(result.content, { topic, category, company });
    } catch (error) {
      return { error: error.message };
    }
  }

  /**
   * Parse generated article into structured format
   */
  parseGeneratedArticle(content, metadata) {
    const lines = content.split('\n');
    let title = '';
    let metaDescription = '';
    let keywords = '';
    let articleContent = '';
    let faqSection = '';
    let currentSection = 'header';

    for (const line of lines) {
      if (line.startsWith('TITLE:')) {
        title = line.replace('TITLE:', '').trim();
      } else if (line.startsWith('META_DESCRIPTION:')) {
        metaDescription = line.replace('META_DESCRIPTION:', '').trim();
      } else if (line.startsWith('KEYWORDS:')) {
        keywords = line.replace('KEYWORDS:', '').trim();
      } else if (line === 'FAQ:') {
        currentSection = 'faq';
      } else if (currentSection === 'faq') {
        faqSection += line + '\n';
      } else if (line && !line.startsWith('TITLE:') && !line.startsWith('META_DESCRIPTION:') && !line.startsWith('KEYWORDS:')) {
        articleContent += line + '\n';
      }
    }

    // Parse FAQ
    const faqs = [];
    const faqMatches = faqSection.matchAll(/Q(\d+):\s*(.+?)\nA\d+:\s*(.+?)(?=\nQ|$)/gs);
    for (const match of faqMatches) {
      faqs.push({
        question: match[2].trim(),
        answer: match[3].trim()
      });
    }

    return {
      title,
      metaDescription,
      keywords: keywords.split(',').map(k => k.trim()),
      content: articleContent.trim(),
      faqs,
      slug: this.slugify(title),
      ...metadata
    };
  }

  /**
   * Generate SEO-optimized HTML article
   */
  async publishArticle(articleData, options = {}) {
    const id = Date.now();
    const publishDate = new Date().toISOString();
    const slug = articleData.slug || this.slugify(articleData.title);

    // Generate HTML with full SEO
    const html = this.generateArticleHTML({
      ...articleData,
      id,
      slug,
      publishDate,
      author: options.author || 'Venture Times Staff',
      featured: options.featured || false
    });

    // Save article
    const filepath = path.join(CONTENT_DIR, 'articles', `${slug}.html`);
    await fs.writeFile(filepath, html);

    // Save metadata JSON
    const metaPath = path.join(CONTENT_DIR, 'articles', `${slug}.json`);
    await fs.writeFile(metaPath, JSON.stringify({
      id,
      title: articleData.title,
      slug,
      category: articleData.category,
      author: options.author || 'Venture Times Staff',
      publishDate,
      excerpt: articleData.metaDescription || articleData.content.substring(0, 160),
      keywords: articleData.keywords,
      featured: options.featured || false,
      status: 'published'
    }, null, 2));

    return {
      published: true,
      id,
      slug,
      title: articleData.title,
      filepath,
      url: `https://venture-times.com/article/${slug}`
    };
  }

  /**
   * Generate full SEO-optimized HTML article
   */
  generateArticleHTML(article) {
    const category = CATEGORIES.find(c => c.slug === article.category) || CATEGORIES[0];
    
    // Generate Schema.org structured data
    const schemaOrg = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": article.title,
      "description": article.metaDescription || article.excerpt,
      "image": article.image || "https://venture-times.com/assets/images/og-default.jpg",
      "datePublished": article.publishDate,
      "dateModified": article.publishDate,
      "author": {
        "@type": "Person",
        "name": article.author
      },
      "publisher": {
        "@type": "Organization",
        "name": "Venture Times",
        "logo": {
          "@type": "ImageObject",
          "url": "https://venture-times.com/assets/images/logo.png"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://venture-times.com/article/${article.slug}`
      }
    };

    // Generate FAQ Schema if FAQs exist
    let faqSchema = '';
    if (article.faqs && article.faqs.length > 0) {
      const faqStructuredData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": article.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      };
      faqSchema = `<script type="application/ld+json">${JSON.stringify(faqStructuredData)}</script>`;
    }

    // Generate FAQ HTML
    const faqHTML = article.faqs ? `
      <section class="faq-section">
        <h2>Frequently Asked Questions</h2>
        ${article.faqs.map(faq => `
          <div class="faq-item">
            <h3 class="faq-question">${faq.question}</h3>
            <p class="faq-answer">${faq.answer}</p>
          </div>
        `).join('')}
      </section>
    ` : '';

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${article.title} | Venture Times</title>
  <meta name="description" content="${article.metaDescription || article.excerpt}">
  <meta name="keywords" content="${article.keywords?.join(', ') || 'venture capital, impact investing, technology'}">
  
  <!-- Open Graph -->
  <meta property="og:title" content="${article.title}">
  <meta property="og:description" content="${article.metaDescription || article.excerpt}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://venture-times.com/article/${article.slug}">
  <meta property="og:image" content="${article.image || 'https://venture-times.com/assets/images/og-default.jpg'}">
  <meta property="article:published_time" content="${article.publishDate}">
  <meta property="article:author" content="${article.author}">
  <meta property="article:section" content="${category.name}">
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${article.title}">
  <meta name="twitter:description" content="${article.metaDescription || article.excerpt}">
  <meta name="twitter:image" content="${article.image || 'https://venture-times.com/assets/images/og-default.jpg'}">
  
  <!-- Canonical -->
  <link rel="canonical" href="https://venture-times.com/article/${article.slug}">
  
  <!-- Styles -->
  <link rel="stylesheet" href="/assets/css/style.css">
  
  <!-- Schema.org -->
  <script type="application/ld+json">${JSON.stringify(schemaOrg)}</script>
  ${faqSchema}
</head>
<body>
  <!-- Header (same as index) -->
  <header class="site-header">
    <div class="header-main">
      <div class="container">
        <div class="header-content">
          <a href="/" class="logo">
            <span class="logo-venture">Venture</span>
            <span class="logo-times">Times</span>
          </a>
          <nav class="main-nav">
            <ul class="nav-list">
              <li><a href="/category/impact-investment" class="nav-link">Impact Investment</a></li>
              <li><a href="/category/cleantech" class="nav-link">CleanTech</a></li>
              <li><a href="/category/biotech" class="nav-link">BioTech</a></li>
              <li><a href="/category/ai" class="nav-link">AI</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  </header>
  
  <main class="article-page">
    <article>
      <header class="article-header">
        <span class="article-category" style="background: ${category.color}">${category.name}</span>
        <h1>${article.title}</h1>
        <div class="article-meta-large">
          <span>By ${article.author}</span>
          <span>•</span>
          <time datetime="${article.publishDate}">${new Date(article.publishDate).toLocaleDateString()}</time>
        </div>
      </header>
      
      ${article.image ? `
      <figure class="article-featured-image">
        <img src="${article.image}" alt="${article.title}">
      </figure>
      ` : ''}
      
      <div class="article-content">
        ${this.markdownToHTML(article.content)}
      </div>
      
      ${faqHTML}
      
      <div class="author-box">
        <div class="author-avatar">${article.author.split(' ').map(n => n[0]).join('')}</div>
        <div class="author-info">
          <h3>${article.author}</h3>
          <p class="author-role">Staff Writer at Venture Times</p>
          <p class="author-bio">Covering impact investment, sustainable technology, and innovation.</p>
        </div>
      </div>
    </article>
  </main>
  
  <!-- Footer -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-bottom">
        <p>&copy; 2026 Venture Times. All rights reserved.</p>
      </div>
    </div>
  </footer>
  
  <script src="/assets/js/main.js"></script>
</body>
</html>`;
  }

  /**
   * Simple markdown to HTML conversion
   */
  markdownToHTML(markdown) {
    return markdown
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      .replace(/\n\n/gim, '</p><p>')
      .replace(/^/gim, '<p>')
      .replace(/$/gim, '</p>')
      .replace(/<p><h([1-6])>/gim, '<h$1>')
      .replace(/<\/h([1-6])><\/p>/gim, '</h$1>');
  }

  /**
   * Generate sitemap.xml
   */
  async generateSitemap() {
    const articlesDir = path.join(CONTENT_DIR, 'articles');
    const files = await fs.readdir(articlesDir).catch(() => []);
    
    const articleUrls = [];
    for (const file of files) {
      if (file.endsWith('.json')) {
        const meta = JSON.parse(await fs.readFile(path.join(articlesDir, file), 'utf8'));
        articleUrls.push({
          loc: `https://venture-times.com/article/${meta.slug}`,
          lastmod: meta.publishDate.split('T')[0],
          changefreq: 'weekly',
          priority: meta.featured ? '0.9' : '0.7'
        });
      }
    }

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://venture-times.com/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  ${CATEGORIES.map(cat => `
  <url>
    <loc>https://venture-times.com/category/${cat.slug}</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  `).join('')}
  ${articleUrls.map(url => `
  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>
  `).join('')}
</urlset>`;

    const sitemapPath = path.join(VENTURE_TIMES_DIR, 'sitemap', 'sitemap.xml');
    await fs.writeFile(sitemapPath, sitemap);

    return {
      generated: true,
      filepath: sitemapPath,
      urlCount: articleUrls.length + 1 + CATEGORIES.length
    };
  }

  /**
   * Generate RSS feed
   */
  async generateRSS() {
    const articlesDir = path.join(CONTENT_DIR, 'articles');
    const files = await fs.readdir(articlesDir).catch(() => []);
    
    const items = [];
    for (const file of files.slice(0, 20)) {
      if (file.endsWith('.json')) {
        const meta = JSON.parse(await fs.readFile(path.join(articlesDir, file), 'utf8'));
        items.push(`
    <item>
      <title>${this.escapeXml(meta.title)}</title>
      <link>https://venture-times.com/article/${meta.slug}</link>
      <guid>https://venture-times.com/article/${meta.slug}</guid>
      <pubDate>${new Date(meta.publishDate).toUTCString()}</pubDate>
      <description>${this.escapeXml(meta.excerpt)}</description>
      <category>${meta.category}</category>
    </item>`);
      }
    }

    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Venture Times</title>
    <link>https://venture-times.com</link>
    <description>Your source for Impact Investment, CleanTech, BioTech, and AI news</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="https://venture-times.com/feed.xml" rel="self" type="application/rss+xml"/>
    ${items.join('')}
  </channel>
</rss>`;

    const rssPath = path.join(VENTURE_TIMES_DIR, 'sitemap', 'feed.xml');
    await fs.writeFile(rssPath, rss);

    return {
      generated: true,
      filepath: rssPath,
      itemCount: items.length
    };
  }

  /**
   * Helper: Create URL-friendly slug
   */
  slugify(text) {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^\w\-]+/g, '')
      .replace(/\-\-+/g, '-');
  }

  /**
   * Helper: Escape XML special characters
   */
  escapeXml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  /**
   * Get agent info
   */
  getInfo() {
    return {
      agent: 'Agent Media',
      version: '1.0.0',
      description: 'Content publishing system for venture-times.com',
      capabilities: [
        { command: 'generate', description: 'Generate article from topic using AI', example: 'node agent-media.js generate "Topic" --company eql --category cleantech' },
        { command: 'publish', description: 'Publish article to website', example: 'node agent-media.js publish <article-data>' },
        { command: 'sitemap', description: 'Generate sitemap.xml', example: 'node agent-media.js sitemap' },
        { command: 'rss', description: 'Generate RSS feed', example: 'node agent-media.js rss' }
      ],
      companies: Object.keys(COMPANIES),
      categories: CATEGORIES.map(c => c.slug)
    };
  }
}

// CLI Interface
async function main() {
  const agent = new AgentMedia();
  const command = process.argv[2];

  switch (command) {
    case 'generate': {
      const topic = process.argv[3];
      if (!topic) {
        console.log('Usage: node agent-media.js generate "Topic" --company eql --category cleantech');
        process.exit(1);
      }
      
      const options = {};
      const args = process.argv.slice(4);
      for (let i = 0; i < args.length; i += 2) {
        if (args[i].startsWith('--')) {
          options[args[i].replace('--', '')] = args[i + 1];
        }
      }
      
      console.log(`Generating article about: ${topic}...`);
      const result = await agent.generateArticle(topic, options);
      console.log(JSON.stringify(result, null, 2));
      break;
    }

    case 'publish': {
      const articleData = JSON.parse(process.argv[3] || '{}');
      const result = await agent.publishArticle(articleData, {
        author: process.argv[4] || 'Venture Times Staff',
        featured: process.argv.includes('--featured')
      });
      console.log(JSON.stringify(result, null, 2));
      break;
    }

    case 'sitemap': {
      const result = await agent.generateSitemap();
      console.log(JSON.stringify(result, null, 2));
      break;
    }

    case 'rss': {
      const result = await agent.generateRSS();
      console.log(JSON.stringify(result, null, 2));
      break;
    }

    case 'info':
    default: {
      console.log(JSON.stringify(agent.getInfo(), null, 2));
    }
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { AgentMedia, COMPANIES, CATEGORIES };
