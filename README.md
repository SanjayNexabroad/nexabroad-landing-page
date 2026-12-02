# Nexabroad Corporate Landing Page (`nexabroad.com`)

Clean, `$0/mo` static B2B website for **Nexabroad** — helping schools improve how English teachers develop oral fluency inside ordinary classrooms.

## Folder Structure

```text
src/
├── index.html                  # Flagship Landing Page (5 Offerings, School Packages, Zero-Bloat Scope)
├── nexa-ai.html                # Nexabroad Classroom Fluency Kit (₹299/mo & School Plans ₹999–₹2,999/mo)
├── services.html               # Teacher Training (₹7,500 / ₹14,999) & Consulting (₹7,500 / ₹4,999/mo)
├── k12.html                    # For Schools & Principals (Packages & Adoption Sequence)
├── consultancies.html          # Portfolio Focus Notice & Links to School Offerings
├── founder.html                # About Sanjay Rai
├── privacy-policy.html         # B2B SaaS Privacy Policy
├── terms-and-conditions.html   # B2B SaaS Terms & Conditions
├── affiliate-disclosure.html   # Partner Tools Commercial Disclosure
├── widget.css / widget.js      # Nexabroad Help Desk Chat Widget (nexabroad-agent-api.onrender.com)
├── styles/main.css             # Unified Brand Design System (#1A2B4C / #00A896 / #F8FAFC)
├── js/site.js                  # Navigation, Tabs & School Request Modal
├── assets/images/              # Web-optimized logo & founder portrait
├── .htaccess / _redirects      # 301 redirects for legacy .php URLs (Hostinger & Render)
└── sitemap.xml / robots.txt
```

## Deploy ($0/mo)

- **Render Static Site:** Connect GitHub repo → **Build Command:** *(leave empty)* → **Publish Directory:** `src`
- **Hostinger:** Upload contents of `src/` directly into `public_html/`.

## Segregating Legacy Backup Files

Run `.\segregate-workspace.ps1` from this folder to extract `countrymatch/`, `sop/`, SQL table references for `visa-readiness` & `university-finder`, and legacy/admin archives from `legacy-raw/` into your sibling `C:\Projects\` folders.
