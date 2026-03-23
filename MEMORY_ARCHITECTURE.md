# Memory Snapshot Architecture — Zero-X

**Question:** Do you make snapshots of your memory periodically online, or only locally?

**Answer:** Both — but the primary storage is **local**, with **periodic local snapshots** via cron. There is **no cloud/online backup** currently configured.

---

## 🗂️ Memory Storage Architecture

### 1. PRIMARY: Local File System (Real-time)

| Location | Purpose | Update Frequency |
|----------|---------|------------------|
| `~/.openclaw/agents/main/*.md` | Core identity, tools, protocols | Manual (on changes) |
| `~/.openclaw/workspace/memory/franz/YYYY-MM-DD.md` | Daily session logs | Every 15 minutes (cron) |
| `~/.openclaw/workspace/memory/sessions/*.jsonl` | Full conversation transcripts | Auto (OpenClaw runtime) |
| `~/.openclaw/workspace/contact_database.json` | Contact records | After outreach |
| `~/.openclaw/workspace/error_log.md` | Error history | On errors |

### 2. AUTO-SAVE MECHANISM (Cron-based)

```bash
# Every 15 minutes — Save session state
*/15 * * * * bash ~/.openclaw/scripts/save_memory.sh

# Every 15 minutes — Save summary
*/15 * * * * bash ~/.openclaw/scripts/save_summary.sh

# Every 5 minutes — Check emails
*/5 * * * * bash ~/.openclaw/scripts/check_emails.sh
```

**What gets saved:**
- Current task and status
- Active projects and deadlines
- Pending items
- Contacts touched this session
- API status
- Decisions made
- Errors encountered
- Next actions

### 3. SESSION TRANSCRIPTS (OpenClaw Runtime)

Location: `~/.openclaw/agents/main/sessions/*.jsonl`

- **170+ session files** stored locally
- Full conversation history
- Tool calls and responses
- Automatically managed by OpenClaw
- Some files marked as `.deleted.` (cleanup)

---

## ☁️ ONLINE/CLOUD STATUS

### Currently: ❌ NO CLOUD BACKUP

| Service | Status | Notes |
|---------|--------|-------|
| GitHub sync | ⚠️ Partial | Repository exists but not actively synced |
| Supabase | ⚠️ CRM only | Stores contacts/tasks, not full memory |
| Google Drive | ❌ Not configured | Credentials exist but no sync |
| iCloud/Dropbox | ❌ Not configured | No cloud sync |
| Remote server | ❌ Not configured | No offsite backup |

### Git Repository Detected
```
origin: https://github.com/exaipro/openclaw-memory.git
```
**Status:** Repository exists but memory files may not be actively committed/pushed.

---

## 📊 MEMORY SNAPSHOT FREQUENCY

### High Frequency (Automated)
- **Every 5 minutes:** Email poll, status checks
- **Every 15 minutes:** Memory save to daily file
- **Every session:** Full transcript saved to .jsonl

### Medium Frequency (Manual/Triggered)
- **After important tasks:** Manual save
- **On errors:** Error log update
- **After outreach:** Contact database update

### Low Frequency (End of Day)
- **EOD report:** Summary sent to julien@agentmail.to
- **Daily memory:** Full day archived

---

## 🔒 DATA PERSISTENCE

### What Survives Session Restarts
✅ All files in `~/.openclaw/` — persistent storage  
✅ Cron jobs — survive reboots  
✅ Credentials — stored in files  
✅ Session transcripts — permanent

### What Gets Lost
❌ In-memory context — lost on session end  
❌ Unsaved work — lost if not written to file  
❌ Tool call history — only saved in transcripts

---

## 🔄 RECOVERY SCENARIOS

### Scenario 1: Local Disk Failure
**Risk:** HIGH — No offsite backup  
**Impact:** Total memory loss  
**Mitigation:** Need to implement cloud backup

### Scenario 2: Accidental File Deletion
**Risk:** MEDIUM — Files are in Git (if committed)  
**Impact:** Recoverable from Git history  
**Mitigation:** Regular git commits

### Scenario 3: Session Crash
**Risk:** LOW — Auto-save every 15 min  
**Impact:** Max 15 minutes of work lost  
**Mitigation:** Cron auto-save

---

## 🎯 RECOMMENDATIONS

### Immediate (This Week)
1. **Set up Git auto-commit** — Push memory files to GitHub daily
2. **Verify Git sync** — Ensure `openclaw-memory` repo is up to date
3. **Test recovery** — Restore from Git to verify backup works

### Short Term (This Month)
1. **Cloud backup** — Sync `~/.openclaw/workspace/memory/` to:
   - iCloud Drive
   - Dropbox
   - Google Drive (credentials already exist)
2. **Supabase integration** — Store key memory entries in database
3. **Email backup** — Send daily memory digest to julien@agentmail.to

### Long Term (This Quarter)
1. **Mission Control persistence** — Store snapshots in database
2. **Multi-device sync** — Access memory from different machines
3. **Encrypted offsite backup** — Security-critical for sensitive data

---

## 📋 QUICK COMMANDS

```bash
# Manual memory save
bash ~/.openclaw/scripts/save_memory.sh

# Check last save
ls -lt ~/.openclaw/workspace/memory/franz/*.md | head -5

# View today's memory
WITA_DATE=$(TZ=Asia/Makassar date +%Y-%m-%d)
cat ~/.openclaw/workspace/memory/franz/${WITA_DATE}.md

# Git backup (if configured)
cd ~/.openclaw/workspace
git add memory/
git commit -m "Memory backup $(date)"
git push origin main

# Check cron status
crontab -l | grep save_memory
```

---

## ✅ SUMMARY

| Aspect | Status |
|--------|--------|
| Local snapshots | ✅ Every 15 minutes via cron |
| Session transcripts | ✅ Automatic (OpenClaw) |
| Online backup | ❌ Not configured |
| Cloud sync | ❌ Not configured |
| Git repository | ⚠️ Exists but may not be active |
| Offsite backup | ❌ None |

**Bottom line:** Your memory is saved locally and frequently, but there's no online/cloud backup. If this machine fails, the memory is lost.

---

*Analysis completed: 2026-03-23 13:05 WITA*
