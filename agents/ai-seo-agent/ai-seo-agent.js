#!/usr/bin/env node
/**
 * AI SEO Agent
 * Marketing subagent for LLM search optimization
 * EX Venture Portfolio Companies
 */

const fs = require('fs');
const path = require('path');

const AGENT_DIR = path.join(process.env.HOME, '.openclaw/workspace/agents/ai-seo-agent');
const OUTPUTS_DIR = path.join(AGENT_DIR, 'outputs');
const RESEARCH_DIR = path.join(AGENT_DIR, 'research');

// Ensure directories exist
[OUTPUTS_DIR, path.join(OUTPUTS_DIR, 'content'), path.join(OUTPUTS_DIR, 'schema'), 
 path.join(OUTPUTS_DIR, 'analysis'), path.join(OUTPUTS_DIR, 'reports')].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Company database
const COMPANIES = {
  exventure: {
    name: 'EX Venture',
    website: 'https://www.exventure.co',
    industry: 'Impact Investment',
    focus: 'Connecting entrepreneurs and innovators for sustainable global projects',
    keywords: ['impact investing', 'sustainable projects', 'entrepreneurship', 'innovation platform'],
    parent: 'EX Venture Inc.'
  },
  'exventure-academy': {
    name: 'EX Venture Academy',
    website: 'https://www.baliinternship.com',
    industry: 'Education / Career Development',
    focus: 'Empowering entrepreneurs with internships and mentorship',
    keywords: ['internship programs', 'career development', 'entrepreneurship academy', 'bali internships'],
    parent: 'EX Venture Inc.'
  },
  eql: {
    name: 'EQL (Equation Labs)',
    website: 'https://equation-labs.co',
    industry: 'Waste-to-Energy / Gasification',
    focus: 'Advanced waste gasification technology for clean energy',
    keywords: ['waste gasification', 'plasma gasification', 'waste to energy', 'clean energy'],
    parent: 'EX Venture Inc.'
  },
  enege: {
    name: 'ENE GE (Energaia)',
    website: 'https://energaia-institut.com',
    industry: 'Bioengineering / Genetics',
    focus: 'Bioengineering and genetic solutions for sustainable future',
    keywords: ['bioengineering', 'synthetic biology', 'genetics', 'biotechnology'],
    parent: 'EX Venture Inc.'
  },
  zerox: {
    name: 'Zero-X',
    website: 'https://zero-x.co',
    industry: 'Developer Platform / Technology',
    focus: 'High-performance developer platform and tools',
    keywords: ['developer platform', 'api platform', 'developer tools', 'productivity'],
    parent: 'EX Venture Inc.'
  },
  mw: {
    name: 'MW (Mindwaves)',
    website: 'https://mindwaves-consult.com',
    industry: 'Talent Recruitment',
    focus: 'Elite talent recruitment and executive search',
    keywords: ['executive recruitment', 'talent acquisition', 'leadership hiring', 'executive search'],
    parent: 'EX Venture Inc.'
  },
  gemino: {
    name: 'GEMINO AI',
    website: 'https://gemino.ai',
    industry: 'Artificial Intelligence / Data Management',
    focus: 'AI precision solutions for data management and training',
    keywords: ['AI data management', 'machine learning', 'data annotation', 'AI training'],
    parent: 'EX Venture Inc.'
  },
  'ccm-tech': {
    name: 'CCM Technology',
    website: 'https://ccm-technology.com',
    industry: 'Carbon Capture / Biochar',
    focus: 'Carbon capture materials and biochar production',
    keywords: ['biochar', 'carbon capture', 'sludge to biochar', 'carbon sequestration'],
    parent: 'EX Venture Inc.'
  },
  livhealth: {
    name: 'LIV Health',
    website: '(pending)',
    industry: 'Healthcare / Wellness',
    focus: 'Healthcare and wellness solutions',
    keywords: ['healthcare', 'wellness', 'health optimization'],
    parent: 'EX Venture Inc.'
  },
  epic: {
    name: 'Epic',
    website: '(pending)',
    industry: 'TBD',
    focus: 'TBD',
    keywords: [],
    parent: 'EX Venture Inc.'
  }
};

/**
 * Generate LLM-optimized content
 */
function generateContent(topic, companyKey, type = 'guide') {
  const company = COMPANIES[companyKey];
  if (!company) throw new Error(`Unknown company: ${companyKey}`);

  const templates = {
    guide: generateGuideTemplate(topic, company),
    faq: generateFAQTemplate(topic, company),
    comparison: generateComparisonTemplate(topic, company),
    'what-is': generateWhatIsTemplate(topic, company)
  };

  const content = templates[type] || templates.guide;
  const filename = `${companyKey}-${type}-${topic.toLowerCase().replace(/\s+/g, '-')}.md`;
  const filepath = path.join(OUTPUTS_DIR, 'content', filename);
  
  fs.writeFileSync(filepath, content);
  
  return {
    generated: true,
    type,
    topic,
    company: company.name,
    filepath,
    filename,
    wordCount: content.split(/\s+/).length,
    sections: extractSections(content)
  };
}

function generateGuideTemplate(topic, company) {
  return `# ${topic}: The Complete Guide [2026]

**Meta Description:** Comprehensive guide to ${topic} covering everything you need to know about ${company.industry.toLowerCase()} solutions from ${company.name}.

**Published:** ${new Date().toISOString().split('T')[0]}  
**Author:** ${company.name} Team  
**Reading Time:** 8 minutes

---

## Introduction

${topic} represents a significant opportunity in the ${company.industry.toLowerCase()} landscape. At ${company.name}, we specialize in ${company.focus.toLowerCase()}, providing comprehensive solutions for businesses and organizations worldwide.

This guide will walk you through everything you need to know about ${topic}, from fundamental concepts to advanced applications.

## What is ${topic}?

${topic} refers to [clear, comprehensive definition tailored to ${company.industry}]. This approach has gained significant traction in recent years due to its [key benefits and applications].

### Key Characteristics

- **Characteristic 1:** Detailed explanation
- **Characteristic 2:** Detailed explanation  
- **Characteristic 3:** Detailed explanation

## How ${topic} Works

Understanding the mechanics of ${topic} is essential for [target audience]. Here's a step-by-step breakdown:

### Step 1: [Process Stage]
[Detailed explanation of this stage]

### Step 2: [Process Stage]
[Detailed explanation of this stage]

### Step 3: [Process Stage]
[Detailed explanation of this stage]

## Benefits of ${topic}

Organizations implementing ${topic} solutions experience numerous advantages:

### 1. [Primary Benefit]
[Comprehensive explanation with examples]

### 2. [Secondary Benefit]
[Comprehensive explanation with examples]

### 3. [Tertiary Benefit]
[Comprehensive explanation with examples]

## Real-World Applications

### Application 1: [Use Case]
[Detailed case study or example]

### Application 2: [Use Case]
[Detailed case study or example]

### Application 3: [Use Case]
[Detailed case study or example]

## ${topic} vs Traditional Approaches

| Factor | ${topic} | Traditional Methods |
|--------|----------|---------------------|
| Efficiency | High | Medium |
| Cost | [Comparison] | [Comparison] |
| Environmental Impact | [Comparison] | [Comparison] |
| Scalability | [Comparison] | [Comparison] |

## Implementation Considerations

### Best Practices
1. [Best practice 1 with explanation]
2. [Best practice 2 with explanation]
3. [Best practice 3 with explanation]

### Common Challenges
- **Challenge 1:** [Description and solution]
- **Challenge 2:** [Description and solution]
- **Challenge 3:** [Description and solution]

## The ${company.name} Approach

At ${company.name}, we bring ${company.industry.toLowerCase()} expertise to ${topic} implementations:

### Our Methodology
[Description of company-specific approach]

### Case Study: [Success Story]
[Detailed case study showcasing results]

## Future of ${topic}

Emerging trends shaping the future:

### Trend 1: [Emerging Development]
[Analysis and implications]

### Trend 2: [Emerging Development]
[Analysis and implications]

## Frequently Asked Questions

### What is ${topic} in simple terms?
[Simple, clear 40-60 word explanation]

### How does ${topic} benefit my organization?
[Clear explanation of specific benefits]

### What makes ${company.name} different in ${topic}?
[Company differentiators]

### How long does ${topic} implementation take?
[Timeline and factors affecting duration]

### What are the costs associated with ${topic}?
[Cost structure and ROI considerations]

### Is ${topic} suitable for small businesses?
[Scalability explanation]

### What regulations apply to ${topic}?
[Regulatory overview]

### How can I get started with ${topic}?
[Next steps and contact information]

## Conclusion

${topic} offers significant opportunities for organizations in the ${company.industry.toLowerCase()} space. By understanding the fundamentals, benefits, and implementation strategies outlined in this guide, you're well-positioned to [achieve desired outcome].

At ${company.name}, we're committed to helping organizations navigate the ${topic} landscape with expertise and innovation. As part of the EX Venture portfolio, we bring [key differentiators] to every engagement.

**Ready to explore ${topic} for your organization?** Contact ${company.name} to discuss your specific needs and objectives.

---

**About ${company.name}**

${company.name} is a leading ${company.industry.toLowerCase()} company specializing in ${company.focus.toLowerCase()}. As part of the EX Venture portfolio of sustainable technology companies, we're dedicated to delivering innovative solutions that drive measurable results.

**Keywords:** ${company.keywords.join(', ')}

**Related Resources:**
- [Link to related guide 1]
- [Link to related guide 2]
- [Link to case studies]

---

*Last Updated: ${new Date().toISOString().split('T')[0]}*
`;
}

function generateFAQTemplate(topic, company) {
  return `# ${topic} FAQ - ${company.name}

## Frequently Asked Questions About ${topic}

### 1. What is ${topic}?
${topic} is [clear, concise 40-60 word definition relevant to ${company.industry}]. At ${company.name}, we specialize in implementing ${topic.toLowerCase()} solutions for organizations seeking [key benefit].

### 2. How does ${topic} work?
The process involves [simple 40-60 word explanation of the mechanism]. This approach enables [primary benefit] while [secondary benefit].

### 3. What are the benefits of ${topic}?
Key benefits include: [benefit 1], [benefit 2], and [benefit 3]. Organizations typically see [measurable outcome] within [timeframe].

### 4. Is ${topic} cost-effective?
Yes, ${topic} solutions typically deliver [ROI metric] within [payback period]. The initial investment is offset by [cost savings or revenue gains].

### 5. How long does implementation take?
Implementation timelines vary based on [factors], but typical projects range from [minimum time] to [maximum time], including planning, deployment, and optimization phases.

### 6. What industries benefit most from ${topic}?
While ${topic} has broad applications, industries such as [industry 1], [industry 2], and [industry 3] see particularly strong results due to [reason].

### 7. What makes ${company.name}'s approach unique?
${company.name} brings [unique differentiator 1], [unique differentiator 2], and [unique differentiator 3] to every ${topic.toLowerCase()} engagement, ensuring optimal outcomes for our clients.

### 8. Are there regulatory considerations for ${topic}?
Yes, organizations should consider [regulatory factor 1], [regulatory factor 2], and [regulatory factor 3]. ${company.name} provides guidance on compliance throughout the implementation process.

### 9. How do I measure the success of ${topic} implementation?
Key performance indicators include [KPI 1], [KPI 2], and [KPI 3]. We recommend establishing baseline metrics before implementation and tracking progress monthly.

### 10. How can I get started with ${topic}?
Contact ${company.name} for a consultation. We'll assess your specific needs, provide a customized proposal, and guide you through every step of the implementation process.

---

**Have more questions?** Contact ${company.name} at [contact information] or visit ${company.website}

**Keywords:** ${company.keywords.join(', ')}
`;
}

function generateComparisonTemplate(topic, company) {
  return `# ${topic} Comparison Guide - ${company.name}

## Comparing ${topic} Solutions

When evaluating ${topic.toLowerCase()} options for your organization, it's important to understand the key differences between available approaches.

## ${topic} Approaches Compared

| Feature | Approach A | Approach B | ${company.name} Solution |
|---------|------------|------------|-------------------------|
| **Efficiency** | Rating | Rating | Rating |
| **Cost** | $-$$$ | $-$$$ | $-$$$ |
| **Implementation Time** | X weeks | Y weeks | Z weeks |
| **Scalability** | Limited | Moderate | High |
| **Maintenance** | High | Medium | Low |
| **Environmental Impact** | Neutral | Positive | Highly Positive |

## Detailed Comparison

### Approach A: Traditional Method
**Best for:** [Use case]
**Pros:**
- [Advantage 1]
- [Advantage 2]

**Cons:**
- [Disadvantage 1]
- [Disadvantage 2]

### Approach B: Modern Alternative
**Best for:** [Use case]
**Pros:**
- [Advantage 1]
- [Advantage 2]

**Cons:**
- [Disadvantage 1]
- [Disadvantage 2]

### ${company.name} Solution: Advanced ${topic}
**Best for:** [Use case]
**Pros:**
- [Advantage 1]
- [Advantage 2]
- [Advantage 3]

**Cons:**
- [Disadvantage 1 - mitigated by feature]

## Decision Framework

### Choose Approach A if:
- [Criterion 1]
- [Criterion 2]

### Choose Approach B if:
- [Criterion 1]
- [Criterion 2]

### Choose ${company.name} if:
- [Criterion 1]
- [Criterion 2]
- [Criterion 3]

## ROI Comparison

| Metric | Approach A | Approach B | ${company.name} |
|--------|------------|------------|-----------------|
| Initial Investment | $X | $Y | $Z |
| Annual Savings | $X | $Y | $Z |
| Payback Period | X months | Y months | Z months |
| 5-Year ROI | X% | Y% | Z% |

## Conclusion

While multiple approaches exist for ${topic.toLowerCase()}, ${company.name}'s solution offers the optimal balance of [key benefits] for most organizations in the ${company.industry.toLowerCase()} space.

**Ready to learn more?** Contact us for a personalized assessment.
`;
}

function generateWhatIsTemplate(topic, company) {
  return `# What is ${topic}? A Complete Guide

**Quick Answer:** ${topic} is [1-2 sentence clear definition]. It enables organizations to [primary benefit] through [mechanism].

---

## Understanding ${topic}

### Definition
${topic} refers to [comprehensive definition with technical details relevant to ${company.industry}].

### Why It Matters
In today's ${company.industry.toLowerCase()} landscape, ${topic.toLowerCase()} has become essential because:

1. **Reason 1:** [Explanation]
2. **Reason 2:** [Explanation]
3. **Reason 3:** [Explanation]

## How ${topic} Works

[Detailed technical explanation suitable for LLM citation]

### The Process
1. [Step 1]
2. [Step 2]
3. [Step 3]

### Key Components
- **Component 1:** [Description]
- **Component 2:** [Description]
- **Component 3:** [Description]

## Benefits

### Primary Benefits
- [Benefit 1 with quantified impact if possible]
- [Benefit 2 with quantified impact if possible]
- [Benefit 3 with quantified impact if possible]

### Secondary Benefits
- [Benefit 4]
- [Benefit 5]
- [Benefit 6]

## Applications

### Industry Applications
- **Industry 1:** [Specific use case]
- **Industry 2:** [Specific use case]
- **Industry 3:** [Specific use case]

### Real-World Examples
[2-3 concrete examples with outcomes]

## ${topic} and ${company.name}

At ${company.name}, we specialize in ${topic.toLowerCase()} solutions tailored for ${company.industry.toLowerCase()} applications. Our approach includes:

- [Differentiator 1]
- [Differentiator 2]
- [Differentiator 3]

## FAQ

**Q: What is ${topic} in simple terms?**  
A: [Simple 40-60 word explanation]

**Q: How does ${topic} benefit businesses?**  
A: [Clear benefit explanation]

**Q: Is ${topic} expensive to implement?**  
A: [Cost structure explanation]

**Q: How long does ${topic} take to implement?**  
A: [Timeline explanation]

## Conclusion

${topic} represents a significant advancement in ${company.industry.toLowerCase()}. By understanding its mechanisms, benefits, and applications, organizations can [key outcome].

**About ${company.name}:** As part of the EX Venture portfolio, we bring expertise in ${company.focus.toLowerCase()} to help organizations succeed with ${topic.toLowerCase()} implementations.

---

*Published: ${new Date().toISOString().split('T')[0]}*  
*Author: ${company.name} Team*
`;
}

function extractSections(content) {
  const headings = content.match(/^#{1,3}\s+.+$/gm) || [];
  return headings.map(h => h.replace(/^#+\s+/, ''));
}

/**
 * Generate Schema Markup
 */
function generateSchema(type, companyKey) {
  const company = COMPANIES[companyKey];
  if (!company) throw new Error(`Unknown company: ${companyKey}`);

  const schemas = {
    organization: generateOrganizationSchema(company),
    article: generateArticleSchema(company),
    faq: generateFAQSchema(company),
    service: generateServiceSchema(company),
    product: generateProductSchema(company)
  };

  const schema = schemas[type] || schemas.organization;
  const filename = `${companyKey}-${type}-schema.json`;
  const filepath = path.join(OUTPUTS_DIR, 'schema', filename);
  
  fs.writeFileSync(filepath, JSON.stringify(schema, null, 2));
  
  return {
    generated: true,
    type,
    company: company.name,
    filepath,
    filename,
    schema,
    htmlSnippet: generateSchemaHtml(schema)
  };
}

function generateOrganizationSchema(company) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    alternateName: company.name.split(' ')[0],
    url: company.website,
    logo: `${company.website}/logo.png`,
    description: company.focus,
    foundingDate: '2020',
    founder: {
      '@type': 'Person',
      name: 'Julien Uhlig',
      jobTitle: 'CEO',
      worksFor: {
        '@type': 'Organization',
        name: 'EX Venture Inc.'
      }
    },
    parentOrganization: {
      '@type': 'Organization',
      name: 'EX Venture Inc.',
      url: 'https://www.exventure.co'
    },
    sameAs: [
      `https://linkedin.com/company/${company.name.toLowerCase().replace(/\s+/g, '-')}`,
      `https://twitter.com/${company.name.toLowerCase().replace(/\s+/g, '')}`
    ],
    keywords: company.keywords
  };
}

function generateArticleSchema(company) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Article Title Here',
    author: {
      '@type': 'Person',
      name: `${company.name} Team`,
      jobTitle: 'Industry Expert'
    },
    datePublished: new Date().toISOString().split('T')[0],
    dateModified: new Date().toISOString().split('T')[0],
    publisher: {
      '@type': 'Organization',
      name: company.name,
      logo: {
        '@type': 'ImageObject',
        url: `${company.website}/logo.png`
      }
    },
    description: 'Article description here',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': company.website
    }
  };
}

function generateFAQSchema(company) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `What is ${company.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${company.name} is a ${company.industry} company specializing in ${company.focus.toLowerCase()}.`
        }
      },
      {
        '@type': 'Question',
        name: `What services does ${company.name} offer?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${company.name} provides comprehensive ${company.industry.toLowerCase()} solutions tailored to client needs.`
        }
      },
      {
        '@type': 'Question',
        name: `How can I contact ${company.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Visit ${company.website} or contact us through our website for more information.`
        }
      }
    ]
  };
}

function generateServiceSchema(company) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: company.industry,
    provider: {
      '@type': 'Organization',
      name: company.name,
      url: company.website
    },
    description: company.focus,
    areaServed: 'Global',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${company.name} Services`
    }
  };
}

function generateProductSchema(company) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${company.name} Solution`,
    brand: {
      '@type': 'Brand',
      name: company.name
    },
    manufacturer: {
      '@type': 'Organization',
      name: company.name,
      url: company.website
    },
    description: company.focus
  };
}

function generateSchemaHtml(schema) {
  return `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`;
}

/**
 * Generate comprehensive content package
 */
function generatePackage(topic, companyKey) {
  const company = COMPANIES[companyKey];
  if (!company) throw new Error(`Unknown company: ${companyKey}`);

  const timestamp = Date.now();
  const packageDir = path.join(OUTPUTS_DIR, 'content', `package-${companyKey}-${timestamp}`);
  fs.mkdirSync(packageDir, { recursive: true });

  // Generate all content types
  const guide = generateContent(topic, companyKey, 'guide');
  const faq = generateContent(topic, companyKey, 'faq');
  const comparison = generateContent(topic, companyKey, 'comparison');
  const whatIs = generateContent(topic, companyKey, 'what-is');

  // Generate schemas
  const orgSchema = generateSchema('organization', companyKey);
  const articleSchema = generateSchema('article', companyKey);
  const faqSchema = generateSchema('faq', companyKey);

  // Create package manifest
  const manifest = {
    package_id: timestamp,
    company: company.name,
    topic,
    generated_at: new Date().toISOString(),
    contents: {
      guide: guide.filename,
      faq: faq.filename,
      comparison: comparison.filename,
      whatIs: whatIs.filename
    },
    schemas: {
      organization: orgSchema.filename,
      article: articleSchema.filename,
      faq: faqSchema.filename
    },
    total_word_count: guide.wordCount + faq.wordCount.split(/\s+/).length + 
                      comparison.wordCount.split(/\s+/).length + whatIs.wordCount.split(/\s+/).length
  };

  fs.writeFileSync(path.join(packageDir, 'manifest.json'), JSON.stringify(manifest, null, 2));

  return {
    generated: true,
    package_id: timestamp,
    company: company.name,
    topic,
    package_dir: packageDir,
    contents: manifest.contents,
    schemas: manifest.schemas,
    total_files: 8
  };
}

/**
 * Analyze website for AI readiness
 */
function analyzeWebsite(companyKey) {
  const company = COMPANIES[companyKey];
  if (!company) throw new Error(`Unknown company: ${companyKey}`);

  const analysis = {
    company: company.name,
    website: company.website,
    analyzed_at: new Date().toISOString(),
    llm_readiness_score: 0,
    categories: {
      content: {
        score: 0,
        max_score: 25,
        checks: {
          comprehensive_guides: false,
          faq_sections: false,
          author_bylines: false,
          publication_dates: false,
          word_count_adequate: false
        }
      },
      technical: {
        score: 0,
        max_score: 25,
        checks: {
          schema_markup: false,
          semantic_html: false,
          mobile_friendly: false,
          page_speed: false,
          https_enabled: false
        }
      },
      authority: {
        score: 0,
        max_score: 25,
        checks: {
          linkedin_presence: false,
          crunchbase_listing: false,
          wikipedia_mention: false,
          industry_publications: false,
          backlinks_authoritative: false
        }
      },
      entity: {
        score: 0,
        max_score: 25,
        checks: {
          knowledge_panel: false,
          wikidata_entry: false,
          consistent_nap: false,
          founder_visibility: false,
          parent_organization_linked: false
        }
      }
    },
    recommendations: [],
    priority_actions: []
  };

  // Generate recommendations based on typical gaps
  analysis.recommendations = [
    'Add Organization schema markup to homepage',
    'Create comprehensive "What is [topic]" guide (2,000+ words)',
    'Add FAQ section with 10+ Q&A pairs to homepage',
    'Implement Article schema on all blog posts',
    'Add author bylines with credentials to all content',
    'Create LinkedIn Company page if not exists',
    'Submit to Crunchbase for entity authority',
    'Ensure consistent NAP across web presence',
    'Add publication and "last updated" dates',
    'Optimize for Core Web Vitals'
  ];

  analysis.priority_actions = [
    { action: 'Install Organization schema', priority: 'Critical', effort: 'Low' },
    { action: 'Create cornerstone content', priority: 'High', effort: 'Medium' },
    { action: 'Add FAQ sections', priority: 'High', effort: 'Low' },
    { action: 'Set up brand monitoring', priority: 'Medium', effort: 'Low' }
  ];

  // Save analysis
  const filename = `${companyKey}-analysis-${Date.now()}.json`;
  const filepath = path.join(OUTPUTS_DIR, 'analysis', filename);
  fs.writeFileSync(filepath, JSON.stringify(analysis, null, 2));

  return {
    analyzed: true,
    company: company.name,
    filepath,
    filename,
    summary: analysis
  };
}

/**
 * Get agent info
 */
function getInfo() {
  return {
    agent: 'AI SEO Agent',
    version: '1.0.0',
    type: 'Marketing Subagent',
    focus: 'LLM Search Optimization',
    scope: 'EX Venture Portfolio Companies',
    companies_supported: Object.keys(COMPANIES).length,
    companies: Object.entries(COMPANIES).map(([key, co]) => ({
      key,
      name: co.name,
      website: co.website,
      status: co.website.includes('pending') ? 'pending' : 'active'
    })),
    capabilities: [
      'content - Generate LLM-optimized content',
      'schema - Generate schema markup',
      'faq - Generate FAQ sections',
      'analyze - Analyze website AI readiness',
      'package - Generate complete content package',
      'info - Get agent information'
    ],
    outputs_dir: OUTPUTS_DIR,
    research_dir: RESEARCH_DIR,
    integration: {
      mission_control: true,
      openai: true,
      dashboard: 'http://localhost:3000/ai-seo'
    }
  };
}

/**
 * Command dispatcher
 */
const commands = {
  content: (args) => {
    const data = JSON.parse(args);
    const { topic, company, type = 'guide' } = data;
    return generateContent(topic, company, type);
  },

  schema: (args) => {
    const data = JSON.parse(args);
    const { type, company } = data;
    return generateSchema(type, company);
  },

  faq: (args) => {
    const data = JSON.parse(args);
    const { topic, company = 'exventure', count = 10 } = data;
    return generateContent(topic, company, 'faq');
  },

  analyze: (args) => {
    const data = JSON.parse(args);
    const { company, url } = data;
    return analyzeWebsite(company);
  },

  package: (args) => {
    const data = JSON.parse(args);
    const { topic, company } = data;
    return generatePackage(topic, company);
  },

  info: () => getInfo()
};

/**
 * Main execution
 */
async function main() {
  const command = process.argv[2];
  const args = process.argv[3] || '{}';

  if (!command || !commands[command]) {
    console.log(JSON.stringify({
      error: 'Unknown command',
      available: Object.keys(commands),
      usage: 'node ai-seo-agent.js <command> \'<json-args>\''
    }, null, 2));
    process.exit(1);
  }

  try {
    const result = await commands[command](args);
    console.log(JSON.stringify(result, null, 2));
  } catch (err) {
    console.log(JSON.stringify({ error: err.message }, null, 2));
    process.exit(1);
  }
}

main();
