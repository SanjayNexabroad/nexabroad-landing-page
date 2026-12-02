# Nexabroad Corporate Landing Page (`nexabroad.com`)

Clean, `$0/mo` static B2B website for **Nexabroad** — organized around **one clean executive homepage** plus **two cleanly segregated sub-pages** (`Study Abroad` and `K–12 Schools`).

## Folder Structure

```text
src/
├── index.html                  # Clean Executive Router Hub + Help Desk Triage
├── consultancies.html          # Track 01: Study-Abroad Consultancies (AI Helpdesk, Calculator, Training, CRM)
├── k12.html                    # Track 02: K–12 Schools (5 Classroom Fluency Offerings, 3 Packages, Zero-Bloat Scope)
├── founder.html                # About Sanjay Rai
├── nexa-ai.html / services.html # Legacy fallback pages routing cleanly to the 2 segregated sub-pages
├── privacy-policy.html         # B2B SaaS Privacy Policy
├── terms-and-conditions.html   # B2B SaaS Terms & Conditions
├── affiliate-disclosure.html   # Partner Tools Commercial Disclosure
├── widget.css / widget.js      # Nexa Help Desk Widget (routes to Study-Abroad or K–12 AI Counsellor)
├── styles/main.css             # Unified Brand Design System (#1A2B4C / #00A896 / #F8FAFC)
├── js/site.js                  # Navigation, Track-Aware Express Modal & Revenue Calculator
├── assets/images/              # Web-optimized logo & founder portrait
├── .htaccess / _redirects      # 301 redirects for legacy URLs (Hostinger & Render)
└── sitemap.xml / robots.txt
```

## Deploy ($0/mo)

- **Render Static Site:** Connect GitHub repo → **Build Command:** *(leave empty)* → **Publish Directory:** `src`
- **Hostinger:** Upload contents of `src/` directly into `public_html/`.

## Segregating Legacy Backup Files

Run `.\segregate-workspace.ps1` from this folder to extract `countrymatch/`, `sop/`, SQL table references for `visa-readiness` & `university-finder`, and legacy/admin archives from `legacy-raw/` into your sibling `C:\Projects\` folders.
