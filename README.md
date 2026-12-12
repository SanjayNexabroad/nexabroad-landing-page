# Nexabroad Corporate Website (`nexabroad.com`)

Clean, `$0/mo` static B2B SaaS website for **Nexabroad** — **Cheap & Best AI Agent SaaS Products**, featuring our flagship **AI Helpdesk Agent**.

## Folder Structure

```text
src/
├── index.html                  # Flagship SaaS Homepage (Value Comparison, AI Helpdesk Agent, Pricing, FAQ)
├── nexa-ai.html                # AI Helpdesk Agent Architecture, Lead Calculator & SaaS Tiers
├── founder.html                # About Sanjay Rai (Enterprise IT & SaaS Architecture)
├── privacy-policy.html         # B2B SaaS Privacy Policy
├── terms-and-conditions.html   # B2B SaaS Terms & Conditions
├── affiliate-disclosure.html   # Commercial Disclosure
├── widget.css / widget.js      # Live Nexa AI Helpdesk Chat Widget (nexabroad-agent-api.onrender.com)
├── styles/main.css             # Unified Brand Design System (#1A2B4C / #00A896 / #F8FAFC)
├── js/site.js                  # Navigation, Express 14-Day Trial Modal & Revenue Calculator
├── assets/images/              # Web-optimized logo & founder portrait
├── .htaccess / _redirects      # 301 redirects for legacy/retired URLs (Hostinger & Render)
└── sitemap.xml / robots.txt
```

## Deploy ($0/mo)

- **Render Static Site:** Connect GitHub repo → **Build Command:** *(leave empty)* → **Publish Directory:** `src`
- **Hostinger:** Upload contents of `src/` directly into `public_html/`.
