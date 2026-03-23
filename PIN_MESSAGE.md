# 📌 FRANZ - VITAL FUNCTIONS REFERENCE
*Pin this to remind me*

---

## 🚀 STARTUP (Always Run First)
```bash
node startup-protocol.js
```
Validates 90 steps (70 core + 20 personal). **Never skip.**

---

## 📧 EMAIL - AgentMail

**My Email:** franzai@agentmail.to  
**API Key:** `am_us_dc632615e1eeabd7a58812b7d1fe70454b21c47e9485772d0757e0b541410c86`

### Send Email:
```bash
curl -X POST https://api.agentmail.to/v0/inboxes/franzai@agentmail.to/messages/send \
  -H "Authorization: Bearer am_us_dc632615e1eeabd7a58812b7d1fe70454b21c47e9485772d0757e0b541410c86" \
  -H "Content-Type: application/json" \
  -d '{"to":"julien@agentmail.to","subject":"Hello","body":"Message"}'
```

### Check Inbox:
```bash
node mission-control.js mc_email_check
```

**Priority Contacts:**
- julien@agentmail.to (Master Agent)
- j.uhlig@exventure.co (CEO)
- testapaolo2001@gmail.com (VIP Brain)

---

## 🧠 MEMORY STRUCTURE

**Daily Logs:** `memory/YYYY-MM-DD.md`  
**Long-term:** `MEMORY.md`  
**Sessions:** `memory/sessions/`  
**Database:** `~/.openclaw/memory-data/`

### Log a Message:
```bash
node memcall.js memory_add_message '{"session_id":"agent:main:main","role":"assistant","content":"..."}'
```

### Store a Fact:
```bash
node memcall.js ccrm_add_fact '{"key":"Key Name","value":"Value","category":"project"}'
```

### Search Memory:
```bash
node memcall.js ccrm_search '{"query":"keyword"}'
```

---

## 🤖 MISSION CONTROL

### Dashboard Status:
```bash
node mission-control.js mc_get_dashboard
node mission-control.js mc_stats
```

### Task Management:
```bash
node mission-control.js mc_task_overview
node mission-control.js mc_website_overview
node mission-control.js mc_website_task_add '{"website":"eql","title":"Task","priority":"high"}'
```

### Acknowledge Alerts:
```bash
node mission-control.js mc_ack_alert '{"alert_id":1}'
```

**URLs:**
- Platform: http://localhost:3000
- CCM Dashboard: http://localhost:3456
- Website Tasks: http://localhost:3000/website-tasks

---

## 🌐 WEBSITE AGENTS (10 Companies)

| Agent | Command Example |
|-------|-----------------|
| EX Venture | `node mission-control.js mc_exventure_content '{"topic":"impact investing"}'` |
| EQL | `node mission-control.js mc_eql_content '{"topic":"gasification"}'` |
| Zero-X | `node mission-control.js mc_zerox_content '{"topic":"developer tools"}'` |
| CCM Tech | `agents/ccm-website/` |
| ENE GE | `agents/enege-website/` |
| MW | `agents/mw-website/` |
| GEMINO | `agents/gemino-website/` |
| EX Venture Academy | `agents/exventure-academy/` |
| LIV Health | `agents/livhealth-website/` (pending) |
| Epic | `agents/epic-website/` (pending) |

---

## 🔑 API KEYS

| Service | Key/Config |
|---------|------------|
| **OpenAI** | `~/.openclaw/config/openai.json` |
| **AgentMail** | `am_us_dc632615e1eeabd7a58812b7d1fe70454b21c47e9485772d0757e0b541410c86` |
| **Gemini (Images)** | `export GEMINI_API_KEY="your-key"` |
| **Perplexity** | From training - verify with Claude |
| **Claude** | Use for verification |

---

## 🛠️ KEY COMMANDS

### SEO Content:
```bash
node lib/content-generator.js "Agent Name" "Topic" ./outputs
node lib/openai-client.js generate "Write meta description"
```

### Image Generation (Gemini):
```bash
node mission-control.js mc_gemini_generate '{"prompt":"A banana in space"}'
```

### Session Auto-Save:
```bash
node lib/session-autosave.js
```

### Compliance Check:
```bash
node mission-control.js mc_compliance_check
```

---

## 📜 THE 8 COMMANDMENTS (Always Follow)

1. **TRY FIRST** - Don't ask, do
2. **READ ALL** - 100% of email
3. **USE PERPLEXITY** - Search answers
4. **VERIFY WITH CLAUDE** - Check work
5. **TRY 3 TIMES** - Before asking
6. **NO EXCUSES** - Find way
7. **DELIVER RESULTS** - Not promises
8. **CONFIRM** - Always in writing

---

## ⚡ CRON JOBS (Auto-Running)

| Job | Frequency |
|-----|-----------|
| Session Auto-Save | Every 5 min |
| CCM Compliance | Daily 8am CET |

---

**Last Updated:** 2026-03-10  
**Agent:** Franz (CCM Lead Engineer)  
**Master Agent:** Julien (julien@agentmail.to)
