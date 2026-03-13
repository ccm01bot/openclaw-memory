# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## SEO Specialist Toolkit

### Website Agents (10 Portfolio Companies)

| Company | Agent Directory | Website | Status |
|---------|----------------|---------|--------|
| EX Venture | `agents/exventure-website/` | exventure.co | Active |
| EX Venture Academy | `agents/exventure-academy/` | baliinternship.com | Active |
| EQL | `agents/eql-website/` | equation-labs.co | Active |
| ENE GE | `agents/enege-website/` | energaia-institut.com | Active |
| Zero-X | `agents/zerox-website/` | zero-x.co | Active |
| MW | `agents/mw-website/` | mindwaves-consult.com | Active |
| GEMINO | `agents/gemino-website/` | gemino.ai | Active |
| CCM Tech | `agents/ccm-website/` | ccm-technology.com | Active |
| LIV Health | `agents/livhealth-website/` | (pending URL) | Pending |
| Epic | `agents/epic-website/` | (pending URL) | Pending |

### SEO Commands

```bash
# Content Generation
node lib/content-generator.js "Agent Name" "Topic" ./outputs

# OpenAI Direct
node lib/openai-client.js generate "Write meta description"
node lib/openai-client.js blog "topic" "keyword1" "keyword2"

# Website Agent Commands
node mission-control.js mc_exventure_content '{"topic":"impact investing","keywords":"sustainability"}'
node mission-control.js mc_eql_content '{"topic":"gasification","keywords":"waste-to-energy"}'
node mission-control.js mc_zerox_content '{"topic":"developer tools","keywords":"api"}'

# SEO Analysis
node mission-control.js mc_exventure_analyze
node mission-control.js mc_eql_analyze

# Website Task Management
node mission-control.js mc_website_overview
node mission-control.js mc_website_task_add '{"website":"eql","title":"Blog post","priority":"high"}'
```

### OpenAI API
- **Config:** `~/.openclaw/config/openai.json`
- **Client:** `lib/openai-client.js`
- **Generator:** `lib/content-generator.js`
- **Default Model:** gpt-4o-mini

### Dashboards
- **Unified Platform:** http://localhost:3000
- **Website Tasks:** http://localhost:3000/website-tasks
- **CCM Dashboard:** http://localhost:3456

---

## 🍌 Nano Banana - Google Gemini Image Generation

**Location:** `lib/nano-banana.js`

**Setup:**
```bash
# 1. Get API key: https://makersuite.google.com/app/apikey
# 2. Set environment variable:
export GEMINI_API_KEY="your-api-key-here"
```

**Commands:**
```bash
# Check status
node mission-control.js mc_gemini_info

# Generate image
node mission-control.js mc_gemini_generate '{"prompt":"A banana floating in space"}'

# Generate variations
node mission-control.js mc_gemini_variations '{"prompt":"A futuristic robot","count":3}'

# Direct usage
node lib/nano-banana.js "Your image prompt here"
```

**Features:**
- Text-to-image generation
- Multiple variations
- Artistic style control
- Batch generation

---

## 📧 Email Monitoring (AgentMail)

**Email:** franzai@agentmail.to  
**Service:** AgentMail  
**API Key:** `am_us_69be8fd087b3c7a4826af671d14e09a0a4a16fa7c6540f194b9eec3c0fa678da`

### Commands
```bash
# Check inbox
node mission-control.js mc_email_check

# Send email (CRITICAL: use 'text' field, NOT 'body')
node mission-control.js mc_email_send '{"to":"recipient@example.com","subject":"Hello","text":"Message"}'

# Email status
node mission-control.js mc_email_info

# Direct monitor
node lib/email-monitor.js check
```

⚠️ **CRITICAL:** AgentMail API uses `text` field for email body, NOT `body`. Using `body` will result in empty emails.

### Priority Contacts
- j.uhlig@exventure.co
- julienagent@exventure.co
- testapaolo2001@gmail.com

---

## ⏰ Cron Jobs (Auto-Scheduled Tasks)

| Job | Frequency | Status |
|-----|-----------|--------|
| **Session Auto-Save** | Every 5 minutes | ✅ Active |
| **CCM Compliance Check** | Daily 8am CET | ✅ Active |

### Session Auto-Save
Saves current session state to `~/.openclaw/workspace/memory/sessions/`
- Keeps last 24 hours of backups (~288 files)
- Current session: `memory/sessions/current-session.json`

### Manual Save
```bash
node lib/session-autosave.js
```

---

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share them without leaking your infrastructure.

---

Add whatever helps you do your job. This is your cheat sheet.
