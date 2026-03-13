# IntelliBot Control Systems

Two complementary systems for complete AI operation visibility:

1. **Mission Control** — System/runtime monitoring (the "how")
2. **CCM (Card/Column Management)** — Kanban-style task board for conversations (the "what")

---

## 🚀 MISSION CONTROL

Monitors OpenClaw runtime, tokens, context windows, and system health.

### Commands:

```bash
# Log a session status snapshot
node mission-control.js mc_log_session '{"session_id":"agent:main:main","status_text":"...","model":"moonshot/kimi-k2.5","runtime":"direct"}'

# Get system dashboard
node mission-control.js mc_get_dashboard

# Get active alerts
node mission-control.js mc_get_alerts '{"unacknowledged_only":true}'

# Acknowledge an alert
node mission-control.js mc_ack_alert '{"alert_id":1}'

# Predict when compaction will occur
node mission-control.js mc_predict_compaction

# Get Mission Control stats
node mission-control.js mc_stats
```

### Tracks:
- Token usage (in/out)
- Context window utilization
- Compaction events
- Model usage breakdown
- System health (CPU, memory)
- Alerts for high context usage

---

## 📋 CCM (CARD/COLUMN MANAGEMENT)

**Kanban-style task board** that organizes conversations, topics, and tasks into visual columns.

### Layout:
- **Left sidebar** — Navigation sections (Dashboard, Conversations, Topics, Facts, Alerts, System)
- **Main content** — Kanban board with 3 columns:
  - 📝 To Do
  - ⚡ In Progress  
  - ✅ Done
- **Right panel** — Stats, progress bars, recent activity

### Commands:

```bash
# Log a message (auto-extracts topics, creates task cards)
node memcall.js memory_add_message '{"session_id":"...","role":"user|assistant","content":"..."}'

# Get CCM dashboard data
node memcall.js ccrm_get_dashboard

# Search cards/tasks
node memcall.js ccrm_search '{"query":"javascript"}'

# Store a fact (becomes a pinned task)
node memcall.js ccrm_add_fact '{"key":"Preference","value":"Dark mode","category":"ui"}'

# Get all facts
node memcall.js ccrm_get_facts

# Get CCM stats
node memcall.js memory_stats
```

### Visual Dashboard:

```bash
node dashboard.js   # http://localhost:3456
```

**Dashboard features:**
- Card-based task organization
- Drag-and-drop ready layout (Kanban columns)
- Priority indicators (high/normal/low)
- Topic tags on each card
- Real-time stats in right panel
- Context window progress bar
- Message volume tracking
- Recent activity feed

---

## 📁 DATABASE FILES

| System | Path | Content |
|--------|------|---------|
| Mission Control | `~/.openclaw/memory-data/mission-control.json` | Sessions, alerts, metrics |
| Mission Control Log | `~/.openclaw/memory-data/session-log.jsonl` | Time-series events |
| CCM | `~/.openclaw/memory-data/ccrm.json` | Messages, topics, facts, cards |

---

## 🔄 INTEGRATED WORKFLOW

**After every conversation turn:**

```bash
# 1. Log to CCM (creates task cards from messages)
node memcall.js memory_add_message '{"session_id":"agent:main:main","role":"user","content":"..."}'
node memcall.js memory_add_message '{"session_id":"agent:main:main","role":"assistant","content":"..."}'

# 2. Log to Mission Control (system metrics)
node mission-control.js mc_log_session '{"session_id":"agent:main:main","status_text":"...","model":"...","runtime":"..."}'
```

---

## 🎯 WHEN TO USE EACH

**Use Mission Control when:**
- Context window is filling up
- You need compaction predictions
- Tracking token usage across sessions
- Monitoring system health

**Use CCM when:**
- Visualizing conversation flow as task cards
- Tracking topics across discussions
- Managing "to do" items from conversations
- Seeing progress at a glance

---

## ⚠️ ALERT LEVELS

Mission Control generates alerts:
- **Warning** — Context > 90% (compaction imminent)
- **Critical** — Context > 95% (immediate action needed)

Acknowledge alerts with `mc_ack_alert`.

---

## 🔗 RELATIONSHIP

```
┌─────────────────────────────────────────┐
│           IntelliBot Agent              │
│                                         │
│  ┌──────────────┐  ┌──────────────┐    │
│  │   Mission    │  │     CCM      │    │
│  │   Control    │  │   (Cards)    │    │
│  │   (HOW)      │  │   (WHAT)     │    │
│  │              │  │              │    │
│  │ • Tokens     │  │ • Tasks      │    │
│  │ • Context    │  │ • Columns    │    │
│  │ • Compaction │  │ • Progress   │    │
│  │ • Health     │  │ • Topics     │    │
│  └──────────────┘  └──────────────┘    │
│                                         │
└─────────────────────────────────────────┘
```

## CCM DASHBOARD LAYOUT

```
┌──────────────┬───────────────────────────────┬──────────────┐
│              │                               │              │
│   SIDEBAR    │         KANBAN BOARD          │   DETAILS    │
│              │                               │              │
│  📊 Dashboard ┌─────────┬─────────┬────────┐  │  ┌────────┐  │
│  💬 Convos    │  TODO   │IN PROG  │  DONE  │  │  │ Stats  │  │
│  🏷️ Topics    │         │         │        │  │  └────────┘  │
│  💡 Facts     │  [Card] │  [Card] │ [Card] │  │              │
│  🔔 Alerts    │  [Card] │  [Card] │ [Card] │  │  Progress    │
│  ⚙️ System    │  [Card] │         │ [Card] │  │  Bars        │
│              │         │         │        │  │              │
│              └─────────┴─────────┴────────┘  │  Activity    │
│                                              │              │
└──────────────┴───────────────────────────────┴──────────────┘
```
