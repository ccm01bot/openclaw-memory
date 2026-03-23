# Error Log — Zero-X

## Format
```
[YYYY-MM-DD HH:MM] [P0/P1/P2/P3/P4] [ERROR TYPE]: Description
- Error message: [exact message]
- Cause: [root cause]
- Fix: [how it was resolved]
- Prevention: [how to prevent in future]
```

## Log Entries

### 2026-03-12
No errors recorded yet.

## Common Error Quick Reference

### API Errors
| Code | Meaning | Fix |
|------|---------|-----|
| 401 | Unauthorized | Check API key in credentials file |
| 403 | Forbidden | Verify permissions, check IP whitelist |
| 404 | Not Found | Verify endpoint URL |
| 429 | Rate Limited | Wait 60 seconds, reduce frequency |
| 500 | Server Error | Check status page, retry in 5 min |
| 503 | Service Unavailable | Wait, use fallback, contact support |

### Network Errors
| Issue | Fix |
|-------|-----|
| No internet | ping google.com → Check WiFi → Restart network |
| DNS fails | Check /etc/resolv.conf → Set DNS to 8.8.8.8 |
| Connection refused | Check if service is running → Restart |

### File Errors
| Issue | Fix |
|-------|-----|
| File not found | Use absolute paths → ls -la to verify |
| Permission denied | chmod 644 file → chown $USER file |
| Disk full | df -h → du -sh ~/.openclaw → delete old logs |
