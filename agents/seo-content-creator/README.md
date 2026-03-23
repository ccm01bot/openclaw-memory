# SEO Content Creator Agent

**SEO Scribe** — Research topics, analyze competitors, generate optimized content

## Quick Start

```bash
# Navigate to agent directory
cd ~/.openclaw/workspace/agents/seo-content-creator

# See available commands
node seo-content.js commands

# Research a keyword
node seo-content.js research '{"keyword":"intermittent fasting","content_type":"guide"}'

# Create content outline
node seo-content.js outline '{"keyword":"best protein powder","word_count":2000}'

# Generate full article
node seo-content.js create '{"keyword":"mediterranean diet plan","tone":"friendly"}'

# Score existing content
node seo-content.js score '{"content":"Your content here...","keyword":"target keyword"}'
```

## Features

### 🔍 Research Module
- Search intent analysis (informational, transactional, navigational)
- Competitor content analysis
- Content gap identification
- Keyword opportunities (primary, secondary, LSI, long-tail)
- Question-based keywords for FAQ

### 📋 Outline Generator
- SEO-optimized heading structure (H1 → H2 → H3)
- Word count distribution
- Meta title & description
- Keyword placement strategy

### ✍️ Content Creator
- Full article generation with templates
- Keyword-optimized sections
- FAQ section for featured snippets
- Internal/external linking suggestions
- Reading time estimation

### 📊 Content Scorer
- Keyword density analysis
- Word count evaluation
- Heading structure check
- Content grade (A-F)
- Improvement recommendations

## Content Structure (Generated)

Every article includes:

1. **H1** — Primary keyword + compelling hook
2. **Introduction** — Problem + Promise + Proof
3. **H2: What is [keyword]?** — Clear definition
4. **H2: Why [keyword] matters** — Benefits with data
5. **H2: How to [keyword]** — Step-by-step tutorial
6. **H3 sections** — Detailed steps
7. **H2: Common mistakes** — Warnings and fixes
8. **H2: Advanced tips** — Expert strategies
9. **H2: Tools & resources** — Recommended tools
10. **H2: FAQ** — Question-based keywords
11. **Conclusion** — Summary + CTA

## SEO Best Practices Built-in

✅ **Keyword Strategy:**
- Primary: Exact match in H1, first 100 words, conclusion
- Secondary: 2-3 related keywords in H2s
- LSI: 5-7 semantic keywords throughout
- Long-tail: Question variations in FAQ

✅ **Content Quality:**
- Minimum 1,500 words for guides
- Flesch Reading Ease: 60-80
- Keyword density: 1-2% (natural)
- Short paragraphs (2-3 sentences)
- Bullet points and lists
- Bold/italic for emphasis

✅ **Technical SEO:**
- Proper heading hierarchy (H1 → H2 → H3)
- URL slug optimization
- Meta title (<60 chars)
- Meta description (<160 chars)
- Image alt text suggestions
- Internal linking placeholders

## Output Files

All content saved to `outputs/` directory:

| File Type | Extension | Content |
|-----------|-----------|---------|
| Research | `.json` | Keyword analysis, competitors, gaps |
| Outline | `.json` | Content structure, headings |
| Article | `.md` | Full markdown article |

## Example Usage

### Create a Blog Post

```bash
node seo-content.js research '{"keyword":"home workout routine"}'
# → Creates research_*.json with competitor analysis

node seo-content.js outline '{"keyword":"home workout routine","word_count":1800}'
# → Creates outline_*.json with structure

node seo-content.js create '{"keyword":"home workout routine","tone":"motivational"}'
# → Creates article_*.md with full content
```

### Score Existing Content

```bash
node seo-content.js score '{
  "content": "Your existing article content here...",
  "keyword": "digital marketing"
}'
```

**Output:**
```json
{
  "score": 87,
  "word_count": 1543,
  "keyword_density": "1.2%",
  "recommendations": [
    "Add FAQ section for featured snippets",
    "Include more external authority links"
  ],
  "grade": "B+"
}
```

## Content Templates

### Blog Post
```bash
node seo-content.js create '{
  "keyword":"your topic",
  "content_type":"blog_post",
  "word_count":1500
}'
```

### Product Review
```bash
node seo-content.js create '{
  "keyword":"product name review",
  "content_type":"review",
  "tone":"honest"
}'
```

### How-to Guide
```bash
node seo-content.js create '{
  "keyword":"how to do something",
  "content_type":"tutorial",
  "word_count":2000
}'
```

## Tips for Best Results

1. **Research first** — Always run `research` before creating content
2. **Check competitors** — Use research output to find content gaps
3. **Customize outlines** — Modify generated outlines before creating
4. **Add personal insights** — Template content + your expertise = unique value
5. **Update regularly** — Refresh content every 6-12 months

## Multi-Format Content Generation

Create **8 content formats** from a single idea:

```bash
node seo-content.js multiformat '{"idea":"morning routine for productivity","keyword":"productive morning routine"}'
```

**Generates:**
1. 📄 **Blog Post** — 2,000 word comprehensive guide
2. 📱 **Social Media** — Twitter thread + LinkedIn post + Instagram caption
3. 📧 **Email Newsletter** — 4 subject line options + body structure
4. 🎥 **Video Scripts** — YouTube (10 min) + TikTok (60 sec)
5. 📊 **Infographic** — 6-section visual outline
6. 🎙️ **Podcast Episode** — 30-min interview structure
7. 📋 **Lead Magnet** — 2-page checklist
8. 🎓 **Webinar** — 60-min presentation outline

**Workflow:**
```
One Idea → Multi-Format Package → Repurpose Everywhere
```

## Integration Workflow

```
Keyword Idea → Research → Outline → Create → Score → Publish → Monitor
     ↑___________________________________________________________|
```

## Output Location

All files saved to:
```
~/.openclaw/workspace/agents/seo-content-creator/outputs/
```

---

**SEO Scribe** — *"Content that ranks, engages, and converts"*
