# AlkaraTech — React + Tailwind migration (10 steps)

This guide rebuilds the current **static** site (`index.html`, `about.html`, `css/styles.css`, `js/main.js`) as a **React** app with **Tailwind CSS**, in small learnable steps.

| | |
|---|---|
| **Legacy (reference)** | Project root — keep working while you learn |
| **New React app** | `frontend/` — this is what we build step by step |

---

## 10-step roadmap

| Step | Goal | You will learn |
|------|------|----------------|
| **1** ✅ | Project scaffold + folder structure | Vite, React entry, routes, where files live |
| **2** | Tailwind theme (dark/light) + fonts | Design tokens, `data-theme`, global CSS |
| **3** | Layout: Navbar, Footer, mobile menu | `AppLayout`, React Router, composition |
| **4** | UI kit: Button, GlassCard, Pill, Modal | Reusable components + Tailwind patterns |
| **5** | Home — Hero + background FX | Port hero, cursor glow, motion preferences |
| **6** | Home — Services tabs + cards | State, tabs, feature folders |
| **7** | Home — Portfolio, Estimator, Pricing | Larger feature modules + shared data in `lib/` |
| **8** | About page + contact form | Second route, form handling, validation |
| **9** | Compare, FAQ, modals, booking drawer | Port `main.js` behaviour into hooks + context |
| **10** | SEO, assets, build, deploy notes | `public/`, meta, production build, Vercel |

After each step: run the app, click around, read the changed files, then say **“Step N”** in chat to continue.

---

## Step 1 — Scaffold & folder structure (DONE)

### What we did

1. Created **`frontend/`** — a [Vite](https://vite.dev/) + React project (fast dev server, simple build).
2. Added **Tailwind CSS v4** via the official Vite plugin (`@tailwindcss/vite`).
3. Added **React Router** — routes for `/`, `/about`, and 404.
4. Added a minimal **`ThemeProvider`** (same `localStorage` key as the old site: `alkara-theme`).
5. Created a **clear `src/` layout** so you always know where new code goes.

### Folder map (read this once — it pays off)

```
frontend/
├── public/                 # Static files served as-is (favicon, og-image later)
├── index.html              # Single HTML shell — React mounts into #root
├── vite.config.js          # Vite + React + Tailwind plugins
├── package.json            # Scripts: dev, build, preview
└── src/
    ├── main.jsx            # Entry: renders React into the page
    ├── app/
    │   ├── App.jsx         # Route table only (thin file)
    │   └── ThemeProvider.jsx
    ├── layouts/
    │   └── AppLayout.jsx   # Shared chrome (nav/footer wrap pages later)
    ├── pages/
    │   ├── HomePage.jsx    # Route: /
    │   ├── AboutPage.jsx   # Route: /about
    │   └── NotFoundPage.jsx
    ├── components/       # Small reusable UI (Step 4+)
    ├── features/           # Big sections: hero, services, etc. (Step 5+)
    ├── hooks/              # Shared behaviour (Step 9+)
    ├── lib/                # Data + helpers, no JSX (Step 7+)
    └── styles/
        └── globals.css     # Tailwind import + theme tokens (expanded Step 2)
```

**Rule of thumb**

- **`pages/`** — one file per URL; mostly composes `features/`.
- **`features/`** — one folder per website section (easier to find than one giant Home file).
- **`components/`** — buttons, cards, inputs used everywhere.
- **`lib/`** — JSON-like data (portfolio cases, FAQ items, pricing copy).

### How the app starts (file flow)

1. Browser loads `index.html` → runs `src/main.jsx`.
2. `main.jsx` wraps the app with `BrowserRouter` + `ThemeProvider`.
3. `App.jsx` maps URLs to page components inside `AppLayout`.
4. Each **page** is a placeholder until later steps fill in real UI.

### Commands (run these now)

```powershell
cd "C:\Users\Ägaren\Desktop\my vision\FrontendLaxicon\AlkaraTech\frontend"
npm install
npm run dev
```

- Dev server: usually **http://localhost:5173**
- You should see **“Step 1 of 10”** on the home page.
- Visit **/about** — short placeholder (real About content comes in Step 8).

### Production build (optional check)

```powershell
npm run build
npm run preview
```

### What we did *not* change (on purpose)

- Root `index.html`, `about.html`, and `css/styles.css` are unchanged — your live reference while learning.
- No pixel-perfect migration yet — that happens Steps 2–10.

### Checklist — confirm Step 1

- [ ] `npm install` finished without errors
- [ ] `npm run dev` opens the Step 1 placeholder
- [ ] `/about` route works
- [ ] You can explain what lives in `app/`, `pages/`, `features/`, `components/`

---

## Step 2 — (next) Tailwind theme + fonts

We will port colours from `css/styles.css` into Tailwind `@theme`, load Plus Jakarta / Space Grotesk, and match dark/light mode to the current site.

**When ready, reply: `Step 2`**

---

## Steps 3–10 (preview only)

Details will be filled in as we complete each step. See the roadmap table at the top.