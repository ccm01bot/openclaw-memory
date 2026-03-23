# CCM Agent — Carbon Capture Materials GmbH

**Professional communications agent for industrial carbon capture and circular economy solutions.**

---

## Quick Start

```bash
# Check agent status
cd ~/.openclaw/workspace/agents/ccm-agent
node ccm-agent.js status

# List available templates
node ccm-agent.js list_templates

# Get tone guidance
node ccm-agent.js get_tone '{"audience":"investors"}'

# Generate an email
node ccm-agent.js generate_email '{
  "template": "initial-outreach",
  "prospect": "SteelWorks GmbH",
  "customizations": {
    "Name": "Dr. Mueller",
    "Company Name": "SteelWorks GmbH",
    "Reference Plant": "Ruhr Steel Capture Facility"
  }
}'

# Validate content before sending
node ccm-agent.js validate '{"content":"Your email text here"}'
```

---

## Templates Available

| Template | Use Case | Audience |
|----------|----------|----------|
| `initial-outreach` | Cold introduction | All (customize tone) |
| `technical-proposal` | Detailed solution offer | Engineers, Technical |
| `regulatory-compliance` | EU regulatory positioning | Regulators, Sustainability |
| `investor-pitch` | Investment opportunity | Investors, Board |
| `objection-response` | Handle pushback | All |

---

## Tone Calibration

### Audiences Supported

- `plant_operators` — Practical, efficiency-focused
- `regulators` — Compliant, data-driven
- `investors` — ROI-focused, scalable
- `engineers` — Technical specs, data
- `sustainability_officers` — Mission-driven, certified

### Brand Voice

✅ **Use:** capture, mineralize, circular, verified, scalable, compliant, carbon-negative

❌ **Avoid:** greenwashing, revolutionary, game-changing, disruptive, vague claims

---

## Email Framework (6 Parts)

Every CCM email follows this structure:

1. **Impact Hook** — CO₂ captured, cement saved, costs reduced
2. **Context** — Why now (regulatory pressure, cost savings)
3. **Solution** — CCM technology (AMR, SCM, biochar)
4. **Proof** — Numbers, certifications, case studies
5. **Ask** — Clear next step
6. **Signature** — Professional, compliant

---

## Core Technologies

| Technology | Description | Output |
|------------|-------------|--------|
| **AMR** | Aqueous Mineralization Reactor | Captures CO₂ from flue gas |
| **SCM** | Supplementary Cementitious Materials | Carbonated aggregate for concrete |
| **Biochar** | Pyrolysis of organic waste | Carbon-rich soil amendment |

---

## Pre-Send Checklist

- [ ] CO₂ claims backed by LCA/TÜV
- [ ] Regulatory references current (2024/2025)
- [ ] Technical specs match latest data
- [ ] Ask is specific and actionable
- [ ] Tone matches audience
- [ ] No greenwashing language

---

## Key Metrics to Reference

- CO₂ capture: 0.8–1.2 tonnes per tonne of product
- Capture efficiency: 85–92%
- Energy: 0.8–1.2 MWh per tonne CO₂
- Net carbon-negative: -0.6 to -0.7 tCO₂e per tonne SCM
- SCM cement replacement: 30–50%

---

## EU Regulatory Context

- **ETS:** €80–100+/tonne, free allowances phasing out
- **CBAM:** 2026 implementation, cement/steel/aluminum
- **Taxonomy:** CCM qualifies for CCM.3.4 (climate mitigation)
- **CSRD:** Verified Scope 1 reductions, audit-ready LCA

---

## Directory Structure

```
~/.openclaw/workspace/agents/ccm-agent/
├── SOUL.md                    # Agent identity & guidelines
├── ccm-agent.js              # Main agent script
├── README.md                 # This file
├── templates/                # Email templates
│   ├── initial-outreach.md
│   ├── technical-proposal.md
│   ├── regulatory-compliance.md
│   ├── investor-pitch.md
│   └── objection-response.md
├── outputs/                  # Generated emails saved here
├── skills/                   # Additional capabilities (future)
├── config/                   # Configuration files (future)
└── data/                     # LCA docs, case studies (future)
```

---

## Example Workflow

```bash
# 1. Research prospect (manual or via web search)
# 2. Determine audience type (engineers vs investors)
# 3. Get tone guidance
node ccm-agent.js get_tone '{"audience":"engineers"}'

# 4. Generate initial email
node ccm-agent.js generate_email '{
  "template": "initial-outreach",
  "prospect": "Target Company",
  "customizations": {
    "Name": "Contact Name",
    "Company Name": "Target Company",
    "Facility Name": "Their Plant Name",
    "Industry": "steel" or "cement" or "waste"
  }
}'

# 5. Validate before sending
node ccm-agent.js validate '{"content":"Generated email text"}'

# 6. Review output file and send
```

---

## The CCM Promise

> "We transform industrial CO₂ and waste streams into high-performance, carbon-negative construction materials — turning compliance costs into revenue streams."

---

**CCM Carbon Capture Materials GmbH**  
*EU Green Deal Partner | CBAM-Ready Solutions | Circular Economy Certified*
