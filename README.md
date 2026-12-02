# Nexabroad Corporate Landing Page (`nexabroad.com`)

Clean, `$0/mo` static B2B website for **Nexabroad** — serving **Study-Abroad Consultancies** and **K–12 Schools**.

## Folder Structure

```text
src/
├── index.html                  # B2B Executive Homepage + Interactive Intelligence Sandbox
├── nexa-ai.html                # Two AI Helpdesks (K-12 & Study Abroad) + Revenue Calculator + Pricing
├── consultancies.html          # Study-Abroad Consultancy Suite (AI Helpdesk, SOP Studio, Training)
├── k12.html                    # K–12 Schools (AI Helpdesk for K-12, Assessment, Teacher PD, Audits)
├── services.html               # Professional Training (₹15k–₹50k) & Institutional Consulting (₹50k–₹1L+)
├── founder.html                # About Sanjay Rai
├── privacy-policy.html         # B2B SaaS Privacy Policy
├── terms-and-conditions.html   # B2B SaaS Terms & Conditions
├── affiliate-disclosure.html   # Partner Tools Commercial Disclosure
├── widget.css / widget.js      # Nexabroad Help Desk Widget (routes to K-12 or Study-Abroad AI Counsellor)
├── styles/main.css             # Unified Brand Design System (#1A2B4C / #00A896 / #F8FAFC)
├── js/site.js                  # Navigation, Tabs, Express Trial Modal & Revenue Calculator
├── assets/images/              # Web-optimized logo & founder portrait
├── .htaccess / _redirects      # 301 redirects for legacy .php URLs (Hostinger & Render)
└── sitemap.xml / robots.txt
```

## Deploy ($0/mo)

- **Render Static Site:** Connect GitHub repo → **Build Command:** *(leave empty)* → **Publish Directory:** `src`
- **Hostinger:** Upload contents of `src/` directly into `public_html/`.

## Segregating Legacy Backup Files

Run `.\segregate-workspace.ps1` from this folder to extract `countrymatch/`, `sop/`, SQL table references for `visa-readiness` & `university-finder`, and legacy/admin archives from `legacy-raw/` into your sibling `C:\Projects\` folders.
