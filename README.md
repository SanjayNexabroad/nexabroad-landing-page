# NexaAbroad Landing Page (`nexabroad.com`)

Clean, `$0/mo` static B2B SaaS landing page for **NexaAbroad** — an AI-powered **Student Gap Analyzer & Counselor Cheat Sheet** built exclusively for Study Abroad Consultancies, featuring strict CRM handoff cutoff.

## Folder Structure

```text
src/
├── index.html                  # Flagship B2B Landing Page (Dual Output A/B Preview, 3-Step Workflow, Strict Cutoff)
├── founder.html                # About Sanjay Rai
├── privacy-policy.html         # Pure B2B SaaS Privacy Policy
├── terms-and-conditions.html   # Pure B2B SaaS Terms & Conditions
├── affiliate-disclosure.html   # Commercial Disclosure
├── styles/main.css             # Clean Brand Design System (#1A2B4C / #00A896 / #F8FAFC)
├── js/site.js                  # Dark/Light Theme, Interactive Dual-Output Tabs, FAQ & Early Access Modal
├── assets/images/              # Logo & founder portrait
├── .htaccess / _redirects      # 301 redirects for retired routes (Hostinger & Render)
└── sitemap.xml / robots.txt
```

## Deploy ($0/mo)

- **Render Static Site:** Connect GitHub repo → **Build Command:** *(leave empty)* → **Publish Directory:** `src`
- **Hostinger:** Upload contents of `src/` directly into `public_html/`.
