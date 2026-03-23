# AI SEO Agent

**Specialized marketing subagent for LLM (Large Language Model) SEO optimization.**

---

## Overview

**Agent Name:** AI SEO Agent  
**Type:** Marketing Subagent  
**Focus:** LLM Search Optimization (ChatGPT, Claude, Perplexity, Google SGE)  
**Status:** Active  
**Scope:** All EX Venture Portfolio Companies

---

## Mission

Optimize EX Venture portfolio company websites for visibility in AI-powered search engines and LLM responses.

**The Goal:** Become the authoritative source that AI systems cite when answering user queries about our industries.

---

## Capabilities

### 1. LLM-Optimized Content Generation
- Create comprehensive "What is" guides (2,000+ words)
- Generate FAQ sections optimized for AI parsing
- Build comparison tables and matrices
- Produce citation-worthy statistics and insights

### 2. Schema Markup Generation
- Organization schema
- Article schema
- FAQPage schema
- Product/Service schema
- Custom entity schemas

### 3. Website Analysis
- AI search readiness audit
- Schema markup validation
- Content comprehensiveness scoring
- Entity authority assessment

### 4. Content Strategy
- Keyword research for LLM visibility
- Topic clustering for authority building
- Content calendar generation
- Competitive gap analysis

### 5. Monitoring & Reporting
- Brand mention tracking in AI responses
- Citation frequency analysis
- LLM visibility scoring
- Monthly performance reports

---

## Commands

```bash
# Generate LLM-optimized content
cd ~/.openclaw/workspace/agents/ai-seo-agent
node ai-seo-agent.js content '{"topic":"impact investing","company":"exventure","type":"guide"}'

# Generate schema markup
node ai-seo-agent.js schema '{"type":"organization","company":"eql"}'

# Generate FAQ section
node ai-seo-agent.js faq '{"topic":"waste gasification","count":10}'

# Analyze website for AI readiness
node ai-seo-agent.js analyze '{"url":"https://equation-labs.co"}'

# Generate complete content package
node ai-seo-agent.js package '{"topic":"biochar","company":"ccm"}'

# Get agent info
node ai-seo-agent.js info
```

---

## Integration

### Mission Control Commands
```bash
# Generate content via Mission Control
node mission-control.js mc_ai_seo_content '{"topic":"impact investing","company":"exventure"}'

# Generate schema
node mission-control.js mc_ai_seo_schema '{"type":"faq","company":"eql"}'

# Analyze website
node mission-control.js mc_ai_seo_analyze '{"company":"zerox"}'

# Generate full package
node mission-control.js mc_ai_seo_package '{"topic":"developer platforms","company":"zerox"}'

# Get status
node mission-control.js mc_ai_seo_info
```

---

## Research Database

The agent maintains research on:
- LLM ranking factors
- Schema markup best practices
- AI search behavior patterns
- Content optimization frameworks
- Entity authority building

Location: `agents/ai-seo-agent/research/`

---

## Outputs

All generated content saved to:
- `agents/ai-seo-agent/outputs/content/` - Articles and guides
- `agents/ai-seo-agent/outputs/schema/` - JSON-LD markup
- `agents/ai-seo-agent/outputs/analysis/` - Website audits
- `agents/ai-seo-agent/outputs/reports/` - Performance reports

---

## Portfolio Coverage

| Company | Website | Priority | Status |
|---------|---------|----------|--------|
| EX Venture | exventure.co | High | Active |
| EX Venture Academy | baliinternship.com | High | Active |
| EQL | equation-labs.co | High | Active |
| ENE GE | energaia-institut.com | High | Active |
| Zero-X | zero-x.co | High | Active |
| MW | mindwaves-consult.com | Medium | Active |
| GEMINO | gemino.ai | Medium | Active |
| CCM Tech | ccm-technology.com | High | Active |
| LIV Health | (pending) | Low | Pending |
| Epic | (pending) | Low | Pending |

---

## Dashboard

Access the AI SEO Dashboard at:
http://localhost:3000/ai-seo

Features:
- Portfolio overview
- Content generation tools
- Schema markup generator
- Analysis reports
- Performance metrics

---

## API Integration

### OpenAI Client
Uses `lib/openai-client.js` for content generation with specialized LLM SEO prompts.

### Content Generator
Uses `lib/content-generator.js` for website-specific content creation.

---

## Success Metrics

- **Content Score:** Comprehensiveness, structure, AI-optimization
- **Schema Coverage:** % of pages with proper markup
- **Entity Authority:** Knowledge Graph presence, citations
- **AI Visibility:** Brand mentions in ChatGPT/Claude/Perplexity
- **Traffic Impact:** Organic traffic growth from AI search

---

## Best Practices

1. **Always validate schema** before implementation
2. **Check comprehensiveness** - aim for 2,000+ words
3. **Include FAQs** - minimum 5-10 per page
4. **Add author credentials** - name, title, bio
5. **Use entity relationships** - link to parent org (EX Venture)
6. **Monitor citations** - track AI brand mentions
7. **Update quarterly** - refresh content with new data

---

## Resources

### Research Documents
- `research/LLM-SEO-Deep-Research.md` - Full research report
- `research/LLM-SEO-Action-Plan.md` - Implementation roadmap
- `research/LLM-SEO-Quick-Reference.md` - Daily reference

### Templates
- `templates/guide-template.md` - Article structure
- `templates/faq-template.json` - FAQ schema template
- `templates/schema-templates/` - Schema markup library

---

**Agent Version:** 1.0.0  
**Created:** 2026-03-09  
**Maintained by:** Franz (Website SEO Specialist)
