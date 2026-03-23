# Agent Media

**AI-Powered Content Publishing System for Venture Times**

---

## Overview

Agent Media is a comprehensive content generation and publishing subagent designed for **venture-times.com** - a TechTimes-inspired blog covering EX Venture portfolio companies and impact investment news.

**Key Capabilities:**
- 🤖 AI-powered article generation using OpenAI GPT
- 🏷️ Automatic LLM-optimized SEO (Schema.org, meta tags, JSON-LD)
- 🚀 One-click publishing to static HTML
- ❓ Auto-generated FAQ sections with structured data
- 🗺️ XML sitemap and RSS feed generation
- 📱 Responsive design with dark/light mode

---

## Quick Start

### Generate and Publish an Article

```bash
# Generate article about a topic
node agents/agent-media/agent-media.js generate "EQL's new waste gasification patent" --company eql --category cleantech --length medium

# Publish a custom article
node agents/agent-media/agent-media.js publish '{"title":"...","content":"..."}' "Author Name"

# Generate sitemap
node agents/agent-media/agent-media.js sitemap

# Generate RSS feed
node agents/agent-media/agent-media.js rss
```

### Via Mission Control

```bash
# Generate article
node mission-control.js mc_agent_media_generate '{"topic":"EQL patent","company":"eql","category":"cleantech"}'

# Publish article
node mission-control.js mc_agent_media_publish '{"title":"...","content":"..."}'

# Generate sitemap
node mission-control.js mc_agent_media_sitemap

# Get info
node mission-control.js mc_agent_media_info
```

---

## Supported Companies

| Company | Industry | Keywords |
|---------|----------|----------|
| EX Venture | Impact Investment | impact investing, sustainable finance, ESG |
| EQL | CleanTech | waste gasification, clean energy, plasma gasification |
| ENE GE | BioTech | bioengineering, synthetic biology, genetics |
| Zero-X | AI/Developer Tools | developer platform, API, productivity |
| MW | Recruitment | executive recruitment, talent acquisition |
| GEMINO AI | AI | AI data management, machine learning |
| CCM Technology | CleanTech | biochar, carbon capture, sequestration |

---

## Categories

- **Impact Investment** - ESG, sustainable finance, venture capital
- **CleanTech** - Renewable energy, waste management, carbon capture
- **BioTech** - Life sciences, genetics, medical innovation
- **AI** - Artificial intelligence, machine learning, developer tools
- **Startups** - Entrepreneurship, funding, growth
- **Sustainability** - Environmental, social impact, green tech

---

## SEO Features (Automatic)

Every published article includes:

### Structured Data (Schema.org)
- ✅ Article schema with author, publisher, dates
- ✅ FAQPage schema for rich snippets
- ✅ Organization schema
- ✅ BreadcrumbList schema

### Meta Tags
- ✅ Title (SEO-optimized)
- ✅ Description (150-160 chars)
- ✅ Keywords
- ✅ Canonical URL
- ✅ Open Graph (Facebook)
- ✅ Twitter Cards

### Technical SEO
- ✅ Semantic HTML5
- ✅ Proper heading hierarchy (H1 → H2 → H3)
- ✅ Internal linking
- ✅ XML sitemap
- ✅ RSS feed
- ✅ Mobile-responsive

---

## Article Structure

Generated articles follow this structure:

```
1. Compelling Headline (SEO-optimized)
2. Introduction (hook the reader)
3. 3-5 Main Sections (H2/H3 subheadings)
4. Expert Quotes/Insights
5. Data/Statistics
6. Conclusion with Key Takeaways
7. FAQ Section (3-5 questions)
8. Author Box
```

---

## Dashboard

Access the publishing dashboard at:
**http://localhost:3000/agent-media**

Features:
- Quick article generator
- Company selector
- Category management
- SEO preview
- Publishing tools

---

## File Structure

```
agents/agent-media/
├── agent-media.js      # Main subagent script
├── dashboard.html      # Publishing dashboard
└── README.md           # Documentation

venture-times/
├── templates/
│   └── index.html      # Homepage template
├── assets/
│   ├── css/
│   │   └── style.css   # Stylesheet
│   └── js/
│       └── main.js     # Frontend JS
├── content/
│   └── articles/       # Published articles
└── sitemap/
    ├── sitemap.xml     # XML sitemap
    └── feed.xml        # RSS feed
```

---

## Example Article

### Input
```bash
node agent-media.js generate "EQL receives international patent for plasma gasification" --company eql --category cleantech --length medium
```

### Output
- Full HTML article with SEO markup
- Schema.org structured data
- FAQ section
- Meta tags (title, description, OG, Twitter)
- Responsive design
- Published to: `venture-times/content/articles/{slug}.html`

---

## Integration with Mission Control

Agent Media is fully integrated with Mission Control:

```javascript
// Available commands
mc_agent_media_generate    // Generate AI article
mc_agent_media_publish     // Publish article
mc_agent_media_sitemap     // Generate sitemap
mc_agent_media_rss         // Generate RSS
mc_agent_media_info        // Get agent info
```

---

## LLM Optimization

Articles are optimized for visibility in:
- **ChatGPT** - Structured content, clear headings, comprehensive coverage
- **Claude** - Citation-ready format, authoritative tone
- **Perplexity** - FAQ sections, factual density
- **Google SGE** - Schema markup, entity relationships

### Key LLM SEO Features
- Definition-first structure
- Comprehensive coverage (1000-2000 words)
- FAQ sections (heavily weighted by AI)
- Entity relationships (EX Venture portfolio)
- Original insights and data

---

## Customization

### Modify Article Templates

Edit `agent-media.js` → `generateArticleHTML()` method:
- Change HTML structure
- Add custom components
- Modify Schema.org markup

### Add New Companies

Edit `COMPANIES` object in `agent-media.js`:

```javascript
const COMPANIES = {
  newcompany: {
    name: "New Company",
    description: "What they do",
    industry: "Industry",
    keywords: ["keyword1", "keyword2"]
  }
};
```

---

## Website Preview

The venture-times.com website includes:

### Homepage
- Hero section with featured article
- Trending news ticker
- Category navigation
- Latest articles grid
- Company showcase
- Newsletter signup

### Article Pages
- Full SEO markup
- Author attribution
- FAQ section
- Related articles
- Social sharing

### Design Features
- TechTimes-inspired layout
- Dark/light mode toggle
- Responsive design
- Fast loading
- Search functionality

---

## Deployment

To deploy venture-times.com:

1. **Static Hosting** (Recommended)
   - Copy `venture-times/` to web server
   - Configure domain (venture-times.com)
   - Set up SSL

2. **CDN** (CloudFlare, etc.)
   - Upload to CDN
   - Configure caching
   - Enable auto-minification

3. **GitHub Pages**
   - Push to GitHub repo
   - Enable GitHub Pages
   - Configure custom domain

---

## Roadmap

- [ ] Image generation integration (DALL-E)
- [ ] Article scheduling
- [ ] Analytics dashboard
- [ ] Social media auto-posting
- [ ] Email newsletter automation
- [ ] Multi-language support

---

**Version:** 1.0.0  
**Created:** 2026-03-09  
**Maintained by:** Franz (Website SEO Specialist, EX Venture)
