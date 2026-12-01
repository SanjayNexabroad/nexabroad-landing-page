# Nexabroad Corporate Landing Page (`nexabroad.com`)

Clean, `$0/mo` static B2B website for **Nexabroad** — serving **Study-Abroad Consultancies** and **K–12 Schools**.

## Folder Structure

```text
src/
├── index.html                  # B2B Executive Homepage + Interactive Intelligence Sandbox
├── nexa-ai.html                # Nexa AI Agent SaaS Page + Lost Revenue Calculator + Pricing
├── consultancies.html          # Study-Abroad Consultancy Suite (SOP Studio, Country Match, Training)
├── k12.html                    # K–12 Schools (Assessment, Teacher PD, Whole-School Improvement)
├── services.html               # Professional Training (₹15k–₹50k) & Institutional Consulting (₹50k–₹1L+)
├── founder.html                # About Sanjay Rai
├── privacy-policy.html         # B2B SaaS Privacy Policy
├── terms-and-conditions.html   # B2B SaaS Terms & Conditions
├── affiliate-disclosure.html   # Partner Tools Commercial Disclosure
├── widget.css / widget.js      # Live Nexa AI Chat Widget (connects to nexabroad-agent-api.onrender.com)
├── styles/main.css             # Unified Brand Design System (#1A2B4C / #00A896 / #F8FAFC)
├── js/site.js                  # Navigation, Tabs, Destination Sandbox & Revenue Calculator
├── data/country-facts.json     # Public destination benchmark metrics (17 countries)
├── assets/images/              # Web-optimized logo & founder portrait
├── .htaccess / _redirects      # 301 redirects for legacy .php URLs (Hostinger & Render)
└── sitemap.xml / robots.txt
```

## Deploy ($0/mo)

- **Render Static Site:** Connect GitHub repo → **Build Command:** *(leave empty)* → **Publish Directory:** `src`
- **Hostinger:** Upload contents of `src/` directly into `public_html/`.

## Segregating Legacy Backup Files

Run `.\segregate-workspace.ps1` from this folder to extract `countrymatch/`, `sop/`, SQL table references for `visa-readiness` & `university-finder`, and legacy/admin archives from `legacy-raw/` into your sibling `C:\Projects\` folders.

## Making Destination Benchmarks 100% Live

`src/data/country-facts.json` provides a verified Dec 2026 fallback snapshot. To make the landing page pull **live** from your `countrymatch` MySQL `country_facts` table, upload [integrations/country-facts-api.php](integrations/country-facts-api.php) to `countrymatch.nexabroad.com/api/country-facts.php`.
