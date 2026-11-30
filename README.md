# cpcsyemen.org — CPCS Digital Monitoring Platform (Prototype)

This repository contains a working prototype of the **digital monitoring platform and interactive map** requested in the CPCS job posting
"الاحتياج الى خدمات برمجية" (Need for Programming Services) — Project "مناصرة 2: تعزيز الصمود الرقمي للنساء ومكافحة العنف الرقمي في اليمن".

It was built to support a proposal/application for the 30-day web-development contract (Dec 12, 2026 – Jan 30, 2027). The prototype serves as
both a proof of concept and a portfolio sample ("نماذج أو روابط لأعمال سابقة ذات صلة") required in the application.

> **Application deadline:** December 4, 2026. Apply via: https://forms.gle/VryS8DU878HGk377A

---

## What the platform implements (per the TOR)

- **Incident documentation platform** — entry form to document digital-violence cases, classify by type/source/severity/location, attach notes and files.
- **Search, filter, classification** and management of duplicate/incomplete cases.
- **Internal dashboards/reports** (indicators, trends, targeting sources) separated from the public view.
- **User management control panel** — system administrator, data entry, reviewer, viewer.
- **Bilingual Arabic/English responsive interface** (Arabic-first, RTL), light and suitable for weak internet and mobile devices.
- **Interactive map** integrated with the platform via automatic, secure synchronization (Leaflet + GeoJSON API).
- **Privacy & digital security** — victim anonymity by default, reporter data access-restricted, audit log, privacy/data-retention settings.
- **User guide / settings** area for privacy and data-retention policies.

## Roles and default accounts (seed data)

| Role | Username | Password |
|------|----------|----------|
| System Administrator | `admin` | `Admin123!` |
| Data Entry | `data_entry` | `Entry123!` |
| Reviewer | `reviewer` | `Review123!` |
| Viewer | `viewer` | `View123!` |

## Quick start

```bash
# Clone / open this repository
cd /home/user/cpcsyemen.org

# Create and activate a virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# (Optional) seed sample incidents
python monitor/seeds.py

# Run the platform
python monitor/run.py
# Open: http://localhost:8000
```

The app binds to `0.0.0.0:8000`. SQLite database file: `monitor/cpcs_platform.db` (created automatically on first run).

## Repository layout

```
monitor/            # FastAPI platform (backend + Jinja2 templates + static assets)
  app.py            # Application + all routes (pages, auth, incidents, map, users, settings, APIs)
  database.py       # SQLAlchemy SQLite setup
  models.py         # User, Incident, AuditLog, Setting models
  auth.py           # JWT auth, password hashing, role-based access, default-user seeding
  schemas.py        # Pydantic request/response schemas
  seeds.py          # Sample data + default accounts
  run.py            # Uvicorn entry point
  static/css/style.css
  static/js/app.js  # Leaflet map + frontend helpers
  templates/*.html  # Bilingual (Arabic/English) RTL pages
proposal/           # Application documents to win the contract
  technical_proposal_ar.md
  technical_proposal_en.md
  financial_proposal_usd.md
  application_checklist.md
```

## Application documents (Arabic, per the CPCS announcement)

See `proposal/application_checklist.md` for what to submit via the Google Form:
1. Technical proposal (signed/stamped) — `proposal/technical_proposal_ar.md`
2. Financial proposal in USD — `proposal/financial_proposal_usd.md`
3. Updated CV (you provide)
4. Previous work samples — point to this running prototype
5. Copy of personal ID (you provide)

The technical proposal explicitly lists the ten commitments/guarantees required by the announcement.

---

Built as a prototype to support a proposal to CPCS. Ownership of deliverables transfers to CPCS upon contract award per the announcement terms.
