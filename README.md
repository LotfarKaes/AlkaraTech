# AlkaraTech

Single-page marketing site for **AlkaraTech** — plain HTML, CSS, and vanilla JavaScript (no build step).

## Structure

```
├── index.html          # Page content and JSON-LD
├── css/styles.css      # Design tokens + components (dark glass theme)
├── js/main.js          # Nav, scroll, form validation
├── assets/
│   ├── icons/icon.svg
│   └── images/og-image.jpg
├── robots.txt
├── sitemap.xml
├── llms.txt
├── site.webmanifest
├── BUILD-GUIDE.md      # Six git commit steps
└── steps/              # Snapshots for incremental commits
```

## Edit content

| What | Where |
|------|--------|
| Brand, hero, services copy | `index.html` |
| Placeholders `[EMAIL]`, `[PRICE]`, `[LINKEDIN_URL]` | `index.html`, `llms.txt`, JSON-LD in `index.html` |
| Domain / canonical / OG URLs | `index.html`, `sitemap.xml`, `robots.txt` |
| Colours and layout | `css/styles.css` (`:root` tokens) |
| Interactions | `js/main.js` |
| AI crawler summary | `llms.txt` |

Replace `https://alkaratech.com` with your live domain before launch.

## Local preview

```powershell
cd "C:\Users\Ägaren\Desktop\my vision\FrontendLaxicon\AlkaraTech"
npx --yes serve .
```

Open the URL shown (usually http://localhost:3000).

## Launch checklist

- [ ] Replace `[EMAIL]`, `[PRICE]`, `[LINKEDIN_URL]`, and domain URLs
- [ ] Upload to production host (HTTPS)
- [ ] [Google Search Console](https://search.google.com/search-console) — verify domain, submit `sitemap.xml`
- [ ] [Bing Webmaster Tools](https://www.bing.com/webmasters) — verify and submit sitemap
- [ ] [Rich Results Test](https://search.google.com/test/rich-results) — FAQ + Organization JSON-LD
- [ ] [PageSpeed Insights](https://pagespeed.web.dev/) — mobile 95+ target
- [ ] Confirm `robots.txt` and `llms.txt` are reachable at site root
- [ ] Wire contact form to your backend (Formspree, API, etc.)

## Six-step git history

See [BUILD-GUIDE.md](./BUILD-GUIDE.md) for copying each `steps/0X-*` folder into the root and committing.