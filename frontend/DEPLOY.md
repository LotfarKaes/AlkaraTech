# Deploying `frontend/` (Vite + React)

## Local production check

```powershell
cd frontend
npm ci
npm run build
npm run preview
```

Open the URL Vite prints (usually port 4173). Test `/`, `/about`, hash links (`/#services`), and a bad URL (404).

## Vercel (recommended)

1. Import the repo (or only the `frontend` folder as project root).
2. **Framework preset:** Vite  
3. **Root directory:** `frontend` (if the repo contains the legacy static site too).  
4. **Build command:** `npm run build`  
5. **Output:** `dist`  
6. `vercel.json` in this folder already adds SPA fallback rewrites.

Set env vars only if you add analytics or form endpoints later.

## Before go-live checklist

- [ ] Replace `[EMAIL]`, `[LINKEDIN_URL]`, `[PRICE]`, and GitHub placeholder in `src/lib/siteContact.js` and structured data.
- [ ] Confirm `SITE_ORIGIN` in `src/lib/seo.js` matches your live domain.
- [ ] Wire scope, booking, and contact forms to your provider (email, CRM, calendar).
- [ ] Add redirects from old URLs if needed (`about.html` → `/about`, `index.html` → `/`).
- [ ] Upload real `public/assets/images/og-image.jpg` if you change branding.

## Netlify / other hosts

Use the same `dist` folder. Add a single-page fallback: `/* /index.html 200`.