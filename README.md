# AlkaraTech

React + Vite + Tailwind marketing site.

## Develop

```powershell
npm install
npm run dev
```

## Production

```powershell
npm run build
npm run preview
```

Deploy notes: [DEPLOY.md](./DEPLOY.md)

## Layout

```
├── public/           # Static assets (icons, OG image, manifest)
├── src/
│   ├── app/          # App shell, theme, UI actions
│   ├── components/   # Layout, UI kit, overlays, SEO
│   ├── features/     # Page sections (hero, services, …)
│   ├── lib/          # Data + helpers (no JSX)
│   ├── pages/        # Route pages
│   └── styles/       # Global CSS + ported section styles
├── index.html
└── vite.config.js
```

## Content & config

| What | Where |
|------|--------|
| Service / pricing / FAQ copy | `src/lib/*Data.js` |
| Contact placeholders | `src/lib/siteContact.js` |
| SEO domain & meta | `src/lib/seo.js` |
| Navigation links | `src/lib/navigation.js` |

Replace `[EMAIL]` and set `SITE_ORIGIN` in `src/lib/seo.js`. Hourly rate: `src/lib/rates.js` (`HOURLY_RATE = 35`).