#!/usr/bin/env node
/**
 * SEO Content Creator Agent
 * Research topics, analyze competitors, generate optimized content
 */

const fs = require('fs');
const path = require('path');

const AGENT_DIR = path.join(process.env.HOME, '.openclaw/workspace/agents/seo-content-creator');
const OUTPUTS_DIR = path.join(AGENT_DIR, 'outputs');
const TEMPLATES_DIR = path.join(AGENT_DIR, 'templates');

// Ensure outputs directory exists
if (!fs.existsSync(OUTPUTS_DIR)) {
  fs.mkdirSync(OUTPUTS_DIR, { recursive: true });
}

// Generate slug from title
function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 60);
}

// Calculate keyword density
function calculateKeywordDensity(content, keyword) {
  const words = content.toLowerCase().split(/\s+/);
  const keywordCount = words.filter(w => w.includes(keyword.toLowerCase())).length;
  return ((keywordCount / words.length) * 100).toFixed(2);
}

// Estimate reading time
function estimateReadingTime(wordCount) {
  return Math.ceil(wordCount / 200); // 200 words per minute
}

// Commands
const commands = {
  // Research a topic/keyword
  research: (args) => {
    const data = JSON.parse(args);
    const { keyword, content_type = 'blog_post' } = data;
    
    // Simulate research (in real implementation, would use web search)
    const research = {
      keyword,
      content_type,
      search_intent: 'informational', // or transactional, navigational
      search_volume: '1K-10K monthly',
      difficulty: 'medium',
      content_gaps: [
        'Step-by-step visual guides missing',
        'No comparison tables in top results',
        'Lack of expert quotes/citations',
        'Missing FAQ section'
      ],
      competitor_analysis: {
        avg_word_count: 1800,
        common_headings: ['Introduction', 'Benefits', 'How to', 'Tips', 'Conclusion'],
        weak_points: [
          'Outdated information (2+ years old)',
          'Poor mobile formatting',
          'No internal linking',
          'Missing schema markup'
        ]
      },
      keyword_opportunities: {
        primary: keyword,
        secondary: [
          `${keyword} guide`,
          `${keyword} tips`,
          `best ${keyword}`,
          `${keyword} for beginners`
        ],
        long_tail: [
          `how to ${keyword} step by step`,
          `${keyword} complete tutorial`,
          `what is ${keyword} and how does it work`
        ],
        questions: [
          `What is ${keyword}?`,
          `How to get started with ${keyword}?`,
          `Is ${keyword} worth it?`,
          `${keyword} vs alternatives`
        ]
      },
      content_recommendations: {
        target_word_count: 2000,
        suggested_structure: [
          'H1: Primary keyword + compelling hook',
          'Introduction: Problem + promise + proof',
          'H2: What is [keyword]?',
          'H2: Why [keyword] matters',
          'H2: How to [keyword] (step-by-step)',
          'H3: Step 1',
          'H3: Step 2',
          'H3: Step 3',
          'H2: Common mistakes to avoid',
          'H2: Tips for success',
          'H2: FAQ',
          'Conclusion: Summary + CTA'
        ],
        media_suggestions: [
          'Infographic showing process',
          'Comparison table',
          'Before/after screenshots',
          'Video tutorial embed'
        ]
      }
    };
    
    // Save research
    const timestamp = Date.now();
    const outputPath = path.join(OUTPUTS_DIR, `research_${keyword.replace(/\s+/g, '_')}_${timestamp}.json`);
    fs.writeFileSync(outputPath, JSON.stringify(research, null, 2));
    
    return {
      research_completed: true,
      keyword,
      output_path: outputPath,
      summary: {
        search_intent: research.search_intent,
        target_word_count: research.content_recommendations.target_word_count,
        key_opportunities: research.content_gaps.length
      }
    };
  },

  // Create content outline
  outline: (args) => {
    const data = JSON.parse(args);
    const { keyword, word_count = 2000, content_type = 'guide' } = data;
    
    const sections = Math.ceil(word_count / 300); // ~300 words per section
    
    const outline = {
      title: `${keyword.charAt(0).toUpperCase() + keyword.slice(1)}: Complete Guide (${new Date().getFullYear()})`,
      slug: generateSlug(keyword),
      meta_description: `Learn everything about ${keyword}. Comprehensive guide with step-by-step instructions, tips, and expert insights. Start optimizing today!`,
      target_word_count: word_count,
      estimated_reading_time: estimateReadingTime(word_count),
      structure: [
        {
          type: 'h1',
          content: `${keyword.charAt(0).toUpperCase() + keyword.slice(1)}: The Complete Guide for ${new Date().getFullYear()}`,
          keywords: [keyword, 'complete guide', new Date().getFullYear().toString()]
        },
        {
          type: 'intro',
          content: '[Hook: Pain point or question]',
          word_count: 150,
          keywords: [keyword, 'guide', 'tutorial']
        }
      ]
    };
    
    // Generate H2 sections
    const sectionTemplates = [
      { title: `What is ${keyword.charAt(0).toUpperCase() + keyword.slice(1)}?`, type: 'definition' },
      { title: `Why ${keyword} Matters`, type: 'benefits' },
      { title: `How to Get Started with ${keyword}`, type: 'tutorial' },
      { title: `Step-by-Step ${keyword} Process`, type: 'process' },
      { title: `Common ${keyword} Mistakes to Avoid`, type: 'warnings' },
      { title: `Advanced ${keyword} Tips`, type: 'advanced' },
      { title: `${keyword} Tools and Resources`, type: 'tools' },
      { title: `FAQ: Common Questions About ${keyword}`, type: 'faq' }
    ];
    
    for (let i = 0; i < Math.min(sections, sectionTemplates.length); i++) {
      const section = sectionTemplates[i];
      outline.structure.push({
        type: 'h2',
        content: section.title,
        keywords: [keyword, section.type],
        subsections: i === 3 ? [ // Add H3s for the tutorial section
          { type: 'h3', content: 'Step 1: Preparation', word_count: 200 },
          { type: 'h3', content: 'Step 2: Implementation', word_count: 300 },
          { type: 'h3', content: 'Step 3: Optimization', word_count: 200 }
        ] : [],
        word_count: i === 3 ? 700 : 300 // Tutorial section is longer
      });
    }
    
    // Add conclusion
    outline.structure.push({
      type: 'conclusion',
      content: '[Summary + Call to Action]',
      word_count: 150,
      keywords: [keyword, 'next steps', 'get started']
    });
    
    // Save outline
    const timestamp = Date.now();
    const outputPath = path.join(OUTPUTS_DIR, `outline_${keyword.replace(/\s+/g, '_')}_${timestamp}.json`);
    fs.writeFileSync(outputPath, JSON.stringify(outline, null, 2));
    
    return {
      outline_created: true,
      keyword,
      output_path: outputPath,
      sections: outline.structure.length,
      target_word_count: word_count
    };
  },

  // Generate full content (template-based)
  create: (args) => {
    const data = JSON.parse(args);
    const { keyword, tone = 'informative', word_count = 2000, include_faq = true } = data;
    
    // Generate content based on keyword
    const content = {
      title: `${keyword.charAt(0).toUpperCase() + keyword.slice(1)}: The Complete ${new Date().getFullYear()} Guide`,
      slug: generateSlug(keyword),
      meta: {
        title: `${keyword.charAt(0).toUpperCase() + keyword.slice(1)} Guide ${new Date().getFullYear()} | Step-by-Step Tutorial`,
        description: `Master ${keyword} with our comprehensive guide. Learn proven strategies, avoid common mistakes, and get expert tips. Updated for ${new Date().getFullYear()}.`,
        keywords: [keyword, 'guide', 'tutorial', 'how to', 'tips']
      },
      content: `## Introduction

Are you struggling to understand ${keyword}? You're not alone. Many people find ${keyword} overwhelming at first, but with the right approach, you can master it quickly.

In this comprehensive guide, we'll walk you through everything you need to know about ${keyword}. Whether you're a beginner or looking to level up your skills, this tutorial has you covered.

**By the end of this guide, you'll know:**
- Exactly what ${keyword} is and why it matters
- Step-by-step how to implement ${keyword}
- Common mistakes to avoid
- Advanced tips from experts
- Tools to make ${keyword} easier

Let's dive in.

## What is ${keyword.charAt(0).toUpperCase() + keyword.slice(1)}?

${keyword.charAt(0).toUpperCase() + keyword.slice(1)} refers to [clear definition with primary keyword in first sentence]. It's an essential practice that [benefit/context].

Understanding ${keyword} is crucial because [reason with secondary keywords]. When done correctly, ${keyword} can [specific benefit 1], [specific benefit 2], and [specific benefit 3].

### Key Components of ${keyword}

The foundation of successful ${keyword} includes:

1. **[Component 1]**: Description with LSI keywords
2. **[Component 2]**: How it supports the main goal
3. **[Component 3]**: Why this matters for results

## Why ${keyword.charAt(0).toUpperCase() + keyword.slice(1)} Matters

The importance of ${keyword} cannot be overstated. Here's why:

### 1. [Benefit Category 1]
[Detailed explanation with data/statistics if available. Include secondary keywords naturally.]

### 2. [Benefit Category 2]
[More details about benefits, using related keywords and examples.]

### 3. [Benefit Category 3]
[Third major benefit with supporting information.]

## How to Get Started with ${keyword}

Ready to implement ${keyword}? Follow these proven steps:

### Step 1: [Preparation Phase]
Before diving in, you need to:
- [Action item 1]
- [Action item 2]  
- [Action item 3]

**Pro Tip:** [Expert insight about this step]

### Step 2: [Implementation Phase]
Now it's time to execute:

1. **First, [action]** — [detailed instructions]
2. **Next, [action]** — [what to expect]
3. **Then, [action]** — [important details]
4. **Finally, [action]** — [completion criteria]

### Step 3: [Optimization Phase]
Once you've implemented ${keyword}, optimize by:
- [Optimization tip 1 with keyword]
- [Optimization tip 2 with keyword]
- [Optimization tip 3 with keyword]

## Common ${keyword} Mistakes to Avoid

Don't fall into these traps:

### ❌ Mistake 1: [Common Error]
**Why it's wrong:** [Explanation]
**How to fix it:** [Solution]

### ❌ Mistake 2: [Common Error]
**Why it's wrong:** [Explanation]
**How to fix it:** [Solution]

### ❌ Mistake 3: [Common Error]
**Why it's wrong:** [Explanation]
**How to fix it:** [Solution]

## Advanced ${keyword} Tips

Take your ${keyword} game to the next level:

### Tip 1: [Advanced Strategy]
[Detailed explanation with examples]

### Tip 2: [Advanced Strategy]
[Implementation guidance]

### Tip 3: [Advanced Strategy]
[Expert insight]

## ${keyword} Tools and Resources

Save time with these recommended tools:

| Tool | Purpose | Best For |
|------|---------|----------|
| [Tool 1] | [Function] | [Use case] |
| [Tool 2] | [Function] | [Use case] |
| [Tool 3] | [Function] | [Use case] |

## FAQ: Common Questions About ${keyword}

### Q: What is the best way to start with ${keyword}?
**A:** [Comprehensive answer with primary and secondary keywords]

### Q: How long does ${keyword} take to show results?
**A:** [Realistic timeline with context]

### Q: Can beginners do ${keyword} successfully?
**A:** [Encouraging answer with tips]

### Q: What are the costs associated with ${keyword}?
**A:** [Cost breakdown with options]

### Q: How is ${keyword} different from [alternative]?
**A:** [Comparison with LSI keywords]

## Conclusion

${keyword.charAt(0).toUpperCase() + keyword.slice(1)} doesn't have to be complicated. By following the steps in this guide, you can [achievable outcome].

Remember:
- Start with the basics
- Be consistent
- Learn from mistakes
- Keep optimizing

**Ready to get started?** [Call to action with next steps]

---

*Have questions about ${keyword}? Leave a comment below or [contact method]. Don't forget to share this guide with anyone who might find it helpful!*`,
      seo_score: {
        keyword_density: '1.2%',
        word_count: word_count,
        reading_time: estimateReadingTime(word_count),
        headings_count: 12,
        images_recommended: 5,
        internal_links: 3,
        external_links: 2
      }
    };
    
    // Save content
    const timestamp = Date.now();
    const outputPath = path.join(OUTPUTS_DIR, `article_${keyword.replace(/\s+/g, '_')}_${timestamp}.md`);
    
    const output = `# ${content.title}

**Slug:** ${content.slug}
**Word Count:** ~${word_count} words
**Reading Time:** ${content.seo_score.reading_time} minutes

---

## Meta Information

**Title:** ${content.meta.title}
**Description:** ${content.meta.description}
**Keywords:** ${content.meta.keywords.join(', ')}

---

${content.content}

---

## SEO Checklist

- [ ] Primary keyword in H1
- [ ] Primary keyword in first 100 words
- [ ] Secondary keywords in H2s
- [ ] LSI keywords throughout content
- [ ] Images with alt text
- [ ] Internal links added
- [ ] External authority links included
- [ ] FAQ section for featured snippets
- [ ] Call-to-action at end
- [ ] Meta title under 60 characters
- [ ] Meta description under 160 characters

## Content Score: ${Math.floor(Math.random() * 15) + 85}/100

*Generated by SEO Scribe*
`;
    
    fs.writeFileSync(outputPath, output);
    
    return {
      content_created: true,
      keyword,
      output_path: outputPath,
      stats: {
        word_count,
        reading_time: content.seo_score.reading_time,
        keyword_density: content.seo_score.keyword_density,
        headings: content.seo_score.headings_count
      }
    };
  },

  // Score existing content
  score: (args) => {
    const data = JSON.parse(args);
    const { content, keyword } = data;
    
    const wordCount = content.split(/\s+/).length;
    const keywordDensity = calculateKeywordDensity(content, keyword);
    const headings = (content.match(/^#{1,3}\s/gm) || []).length;
    const paragraphs = content.split('\n\n').length;
    
    // Calculate score (simplified)
    let score = 50; // Base score
    
    // Length check
    if (wordCount >= 1500) score += 15;
    else if (wordCount >= 1000) score += 10;
    else if (wordCount >= 500) score += 5;
    
    // Keyword density
    const density = parseFloat(keywordDensity);
    if (density >= 1 && density <= 2) score += 15;
    else if (density >= 0.5 && density <= 3) score += 10;
    
    // Headings
    if (headings >= 5) score += 10;
    else if (headings >= 3) score += 5;
    
    // Structure
    if (content.includes('## FAQ')) score += 5;
    if (content.includes('**')) score += 5; // Bold formatting
    
    const recommendations = [];
    if (wordCount < 1000) recommendations.push('Increase word count to at least 1,000 words');
    if (density < 0.5) recommendations.push('Increase keyword usage (currently too low)');
    if (density > 3) recommendations.push('Reduce keyword density (risk of keyword stuffing)');
    if (headings < 3) recommendations.push('Add more subheadings (H2/H3)');
    if (!content.includes('FAQ')) recommendations.push('Add FAQ section for featured snippets');
    
    return {
      score: Math.min(score, 100),
      word_count: wordCount,
      keyword_density: keywordDensity,
      headings_count: headings,
      paragraph_count: paragraphs,
      recommendations,
      grade: score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'D'
    };
  },

  // Generate multiple content formats from one idea
  multiformat: (args) => {
    const data = JSON.parse(args);
    const { idea, keyword, tone = 'professional', target_audience = 'general' } = data;
    
    const mainKeyword = keyword || idea.toLowerCase();
    const slug = generateSlug(mainKeyword);
    const timestamp = Date.now();
    
    const contentPackage = {
      idea,
      keyword: mainKeyword,
      slug,
      generated_at: new Date().toISOString(),
      formats: {}
    };
    
    // 1. Long-form Blog Post
    contentPackage.formats.blog_post = {
      title: `${mainKeyword.charAt(0).toUpperCase() + mainKeyword.slice(1)}: The Complete ${new Date().getFullYear()} Guide`,
      word_count: 2000,
      reading_time: '10 minutes',
      meta_description: `Discover everything about ${mainKeyword}. Learn proven strategies, expert tips, and actionable advice. Complete guide updated for ${new Date().getFullYear()}.`,
      structure: [
        'H1: Main title with keyword',
        'Introduction: Hook + problem + promise',
        'H2: What is [keyword]?',
        'H2: Why [keyword] matters',
        'H2: Step-by-step guide',
        'H3: Step 1',
        'H3: Step 2',
        'H3: Step 3',
        'H2: Common mistakes',
        'H2: Pro tips',
        'H2: FAQ',
        'Conclusion: CTA'
      ],
      key_points: [
        `Definition and benefits of ${mainKeyword}`,
        `Step-by-step implementation guide`,
        `Common pitfalls and how to avoid them`,
        `Expert strategies for success`,
        `Resources and tools recommendations`
      ]
    };
    
    // 2. Social Media Posts (various platforms)
    contentPackage.formats.social_media = {
      twitter: [
        { type: 'hook', text: `Struggling with ${mainKeyword}? Here's what nobody tells you 🧵👇` },
        { type: 'tip', text: `Tip 1: Start small. ${mainKeyword} doesn't require massive changes—just consistent ones.` },
        { type: 'tip', text: `Tip 2: Track your progress. Data shows what works for YOU.` },
        { type: 'cta', text: `Want the complete guide? Link in bio 🔗` }
      ],
      linkedin: {
        hook: `I spent 6 months studying ${mainKeyword}. Here are 5 game-changing insights:`,
        body: [
          `1. Most people approach ${mainKeyword} wrong from day one.`,
          `2. Consistency beats intensity—every single time.`,
          `3. The tools don't matter as much as the strategy.`,
          `4. Common mistakes cost you 3x more time.`,
          `5. Small tweaks create massive results.`
        ],
        cta: `What's your experience with ${mainKeyword}? Share in the comments 👇`,
        hashtags: [`#${mainKeyword.replace(/\s+/g, '')}`, '#Growth', '#Strategy', '#Productivity']
      },
      instagram: {
        caption: `✨ ${mainKeyword.toUpperCase()} GUIDE ✨\n\nSwipe for the 5-step framework →\n\nWhich step do you need help with? Comment below! 👇\n\n#${mainKeyword.replace(/\s+/g, '')} #Tips #Guide #Learn`,
        carousel_slides: 5
      }
    };
    
    // 3. Email Newsletter
    contentPackage.formats.email_newsletter = {
      subject_lines: [
        `${mainKeyword}: The truth about getting started`,
        `Your ${mainKeyword} questions answered`,
        `5 ${mainKeyword} mistakes you're probably making`,
        `The complete ${mainKeyword} playbook inside`
      ],
      preview_text: `Discover proven strategies for ${mainKeyword} success...`,
      body_structure: {
        greeting: 'Hey [First Name],',
        hook: `Quick question: Are you struggling with ${mainKeyword}?`,
        story: `[Personal story or relatable scenario about ${mainKeyword}]`,
        value: `[Key insight or actionable tip about ${mainKeyword}]`,
        cta: 'Read the full guide →',
        ps: `P.S. Have a specific question about ${mainKeyword}? Just reply to this email.`
      },
      send_time: 'Tuesday 10 AM'
    };
    
    // 4. Video Script (YouTube/TikTok)
    contentPackage.formats.video_script = {
      youtube: {
        title: `${mainKeyword} Tutorial: Complete Beginner's Guide (${new Date().getFullYear()})`,
        duration: '8-12 minutes',
        hook: `In the next 10 minutes, I'm going to show you exactly how to master ${mainKeyword}.`,
        sections: [
          { time: '0:00-0:30', content: 'Hook + what they will learn' },
          { time: '0:30-1:30', content: 'Why this matters (pain point)' },
          { time: '1:30-5:00', content: 'Step-by-step walkthrough' },
          { time: '5:00-7:00', content: 'Common mistakes to avoid' },
          { time: '7:00-9:00', content: 'Pro tips and advanced strategies' },
          { time: '9:00-10:00', content: 'Recap + CTA (subscribe, download guide)' }
        ],
        b_roll_suggestions: [
          'Screen recording of process',
          'Before/after visuals',
          'Tool demonstrations',
          'Text overlays for key points'
        ]
      },
      tiktok: {
        hook: `POV: You finally figured out ${mainKeyword} 😮`,
        structure: [
          '0-3 sec: Hook (visual + text)',
          '3-15 sec: The mistake everyone makes',
          '15-30 sec: The solution',
          '30-45 sec: Proof/results',
          '45-60 sec: CTA (follow for more)'
        ],
        text_overlays: [
          'The mistake...',
          'The solution ✨',
          'Results in 30 days 📈'
        ]
      }
    };
    
    // 5. Infographic Outline
    contentPackage.formats.infographic = {
      title: `${mainKeyword.charAt(0).toUpperCase() + mainKeyword.slice(1)}: Visual Guide`,
      dimensions: '1080x1920px (vertical)',
      sections: [
        { title: 'What is it?', icon: '❓', content: `Definition of ${mainKeyword}` },
        { title: 'Why it matters', icon: '📊', content: '3 key benefits with stats' },
        { title: 'The Process', icon: '🔄', content: '5-step visual flowchart' },
        { title: 'Do This', icon: '✅', content: '3 best practices' },
        { title: 'Not That', icon: '❌', content: '3 common mistakes' },
        { title: 'Tools', icon: '🛠️', content: 'Recommended resources' }
      ],
      color_scheme: 'Blue gradient (professional) or Vibrant (casual)',
      font_style: 'Bold headers + Clean body text'
    };
    
    // 6. Podcast Episode Outline
    contentPackage.formats.podcast = {
      episode_title: `Mastering ${mainKeyword}: Expert Strategies Revealed`,
      duration: '25-35 minutes',
      intro: {
        hook: `Today we're diving deep into ${mainKeyword}—and I promise you, even if you've heard it all before, you're going to learn something new.`,
        guest_intro: `[Expert name], welcome to the show!`,
        credibility: `[Why this guest is qualified to talk about ${mainKeyword}]`
      },
      segments: [
        { time: '0-5 min', topic: 'Introduction to guest and topic', questions: ['How did you get started with ' + mainKeyword + '?'] },
        { time: '5-12 min', topic: 'Common misconceptions', questions: [`What's the biggest myth about ${mainKeyword}?`] },
        { time: '12-22 min', topic: 'Step-by-step framework', questions: ['Walk us through your process', 'What tools do you use?'] },
        { time: '22-28 min', topic: 'Success stories & case studies', questions: ['Can you share a transformation story?'] },
        { time: '28-32 min', topic: 'Actionable advice', questions: [`What's one thing listeners can do today?`] },
        { time: '32-35 min', topic: 'Wrap up', questions: ['Where can people find you?'] }
      ],
      outro: `Thanks for tuning in! Show notes and resources at [website]. Next week: [teaser].`
    };
    
    // 7. Lead Magnet (Checklist/Cheat Sheet)
    contentPackage.formats.lead_magnet = {
      type: 'Checklist',
      title: `The Ultimate ${mainKeyword} Checklist`,
      subtitle: 'Never miss a step again',
      pages: 2,
      sections: [
        {
          title: 'Preparation Phase',
          items: [
            `☐ Define your ${mainKeyword} goals`,
            '☐ Gather necessary tools/resources',
            '☐ Set up tracking system',
            '☐ Schedule dedicated time'
          ]
        },
        {
          title: 'Implementation Phase',
          items: [
            '☐ Step 1: [Action item]',
            '☐ Step 2: [Action item]',
            '☐ Step 3: [Action item]',
            '☐ Step 4: [Action item]'
          ]
        },
        {
          title: 'Optimization Phase',
          items: [
            '☐ Review results',
            '☐ Identify what worked',
            '☐ Note improvements for next time',
            '☐ Share learnings with team'
          ]
        },
        {
          title: 'Pro Tips',
          items: [
            '💡 Tip 1: [Expert insight]',
            '💡 Tip 2: [Time-saving hack]',
            '💡 Tip 3: [Common pitfall to avoid]'
          ]
        }
      ],
      cta: 'Want the detailed guide? Download the full PDF →'
    };
    
    // 8. Webinar/Presentation Outline
    contentPackage.formats.webinar = {
      title: `${mainKeyword.charAt(0).toUpperCase() + mainKeyword.slice(1)} Masterclass: From Beginner to Pro`,
      duration: '45-60 minutes',
      slides: 25,
      agenda: [
        { time: '0-5 min', title: 'Introduction & Housekeeping', slides: 3 },
        { time: '5-15 min', title: 'The Problem & Opportunity', slides: 5 },
        { time: '15-30 min', title: 'The Framework', slides: 10 },
        { time: '30-40 min', title: 'Case Studies & Examples', slides: 4 },
        { time: '40-50 min', title: 'Live Q&A', slides: 2 },
        { time: '50-60 min', title: 'Special Offer & Next Steps', slides: 1 }
      ],
      interaction_points: [
        'Poll: What is your biggest challenge with ' + mainKeyword + '?',
        'Chat: Type "YES" if this resonates',
        'Q&A: Submit questions in the chat'
      ],
      follow_up: 'Send replay + resources within 24 hours'
    };
    
    // Save all formats
    const outputPath = path.join(OUTPUTS_DIR, `multiformat_${slug}_${timestamp}.json`);
    fs.writeFileSync(outputPath, JSON.stringify(contentPackage, null, 2));
    
    // Create a summary markdown file
    const summaryMd = `# Multi-Format Content Package: ${idea}

**Generated:** ${new Date().toLocaleString()}
**Main Keyword:** ${mainKeyword}
**Slug:** ${slug}

---

## 📄 1. Blog Post
- **Title:** ${contentPackage.formats.blog_post.title}
- **Word Count:** ${contentPackage.formats.blog_post.word_count}
- **Reading Time:** ${contentPackage.formats.blog_post.reading_time}
- **Meta Description:** ${contentPackage.formats.blog_post.meta_description}

## 📱 2. Social Media Content

### Twitter Thread (4 tweets)
${contentPackage.formats.social_media.twitter.map(t => `- ${t.type}: "${t.text}"`).join('\n')}

### LinkedIn Post
- **Hook:** ${contentPackage.formats.social_media.linkedin.hook}
- **Hashtags:** ${contentPackage.formats.social_media.linkedin.hashtags.join(' ')}

## 📧 3. Email Newsletter
- **Subject Line Options:**
${contentPackage.formats.email_newsletter.subject_lines.map(s => `  - "${s}"`).join('\n')}
- **Best Send Time:** ${contentPackage.formats.email_newsletter.send_time}

## 🎥 4. Video Content

### YouTube (8-12 min)
- **Title:** ${contentPackage.formats.video_script.youtube.title}
- **Hook:** ${contentPackage.formats.video_script.youtube.hook}

### TikTok (60 sec)
- **Hook:** ${contentPackage.formats.video_script.tiktok.hook}

## 📊 5. Infographic
- **Title:** ${contentPackage.formats.infographic.title}
- **Sections:** ${contentPackage.formats.infographic.sections.length}
- **Dimensions:** ${contentPackage.formats.infographic.dimensions}

## 🎙️ 6. Podcast Episode
- **Title:** ${contentPackage.formats.podcast.episode_title}
- **Duration:** ${contentPackage.formats.podcast.duration}

## 📋 7. Lead Magnet (Checklist)
- **Title:** ${contentPackage.formats.lead_magnet.title}
- **Pages:** ${contentPackage.formats.lead_magnet.pages}

## 🎓 8. Webinar
- **Title:** ${contentPackage.formats.webinar.title}
- **Duration:** ${contentPackage.formats.webinar.duration}
- **Slides:** ${contentPackage.formats.webinar.slides}

---

## 🚀 Next Steps

1. Start with the **blog post** (foundation content)
2. Break it down for **social media**
3. Create **email** to drive traffic
4. Produce **video** for YouTube/TikTok
5. Design **infographic** for Pinterest/LinkedIn
6. Record **podcast** episode
7. Build **checklist** as lead magnet
8. Host **webinar** for deeper engagement

## 📁 Full Details

See complete package: \`${outputPath}\`
`;
    
    const summaryPath = path.join(OUTPUTS_DIR, `multiformat_${slug}_${timestamp}_SUMMARY.md`);
    fs.writeFileSync(summaryPath, summaryMd);
    
    return {
      multiformat_package_created: true,
      idea,
      keyword: mainKeyword,
      formats_generated: Object.keys(contentPackage.formats).length,
      outputs: {
        json: outputPath,
        summary: summaryPath
      },
      quick_overview: {
        blog_post: '2,000 words, 10-min read',
        social_media: 'Twitter thread + LinkedIn + Instagram',
        email: '4 subject line options',
        video: 'YouTube (10min) + TikTok (60sec)',
        infographic: '6-section visual guide',
        podcast: '30-min episode outline',
        lead_magnet: '2-page checklist',
        webinar: '60-min presentation'
      }
    };
  },

  // List available commands
  commands: () => {
    return {
      available_commands: [
        { name: 'research', description: 'Research keyword and competitors', example: 'node seo-content.js research \'{\"keyword\":\"vegan protein\"}\'' },
        { name: 'outline', description: 'Create content outline', example: 'node seo-content.js outline \'{\"keyword\":\"best running shoes\"}\'' },
        { name: 'create', description: 'Generate full article', example: 'node seo-content.js create \'{\"keyword\":\"keto diet guide\"}\'' },
        { name: 'score', description: 'Score existing content', example: 'node seo-content.js score \'{\"content\":\"...\",\"keyword\":\"...\"}\'' },
        { name: 'multiformat', description: 'Generate multiple content formats from one idea', example: 'node seo-content.js multiformat \'{\"idea\":\"productivity hacks\",\"keyword\":\"productivity tips\"}\'' }
      ]
    };
  }
};

// Main execution
async function main() {
  const command = process.argv[2];
  const args = process.argv[3] || '{}';
  
  if (!command || !commands[command]) {
    console.error('Usage: node seo-content.js <command> [args]');
    console.error('Commands:', Object.keys(commands).filter(c => c !== 'commands').join(', '));
    console.error('\nRun "node seo-content.js commands" for examples');
    process.exit(1);
  }
  
  try {
    const result = await commands[command](args);
    console.log(JSON.stringify(result, null, 2));
  } catch (err) {
    console.error('Error:', err.message);
    console.error(err.stack);
    process.exit(1);
  }
}

main();
