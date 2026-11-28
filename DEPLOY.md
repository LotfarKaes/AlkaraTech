# Deploying (Vite + React)

## Local production check

```powershell
npm ci
npm run build
npm run preview
```

Test `/`, `/about`, hash links (`/#services`), and a bad URL (404).

## Vercel

1. Import this repository (repo root = Vite project).
2. **Framework preset:** Vite
3. **Build command:** `npm run build`
4. **Output:** `dist`
5. `vercel.json` includes SPA fallback rewrites.

## Before go-live

- [ ] Replace placeholders in `src/lib/siteContact.js` and structured data.
- [ ] Set `SITE_ORIGIN` in `src/lib/seo.js`.
- [ ] Wire scope, booking, and contact forms to your backend.
- [ ] Add redirects if you had old URLs (`about.html` → `/about`).

## Other hosts

Serve the `dist` folder with a single-page fallback: `/* → /index.html` (200).