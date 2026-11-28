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
| **2** ✅ | Tailwind theme (dark/light) + fonts | Design tokens, `data-theme`, global CSS |
| **3** ✅ | Layout: Navbar, Footer, mobile menu | `AppLayout`, React Router, composition |
| **4** ✅ | UI kit: Button, GlassCard, Pill, Modal | Reusable components + Tailwind patterns |
| **5** ✅ | Home — Hero + background FX | Port hero, cursor glow, motion preferences |
| **6** ✅ | Home — Services tabs + cards | State, tabs, feature folders |
| **7** ✅ | Home — Portfolio, Estimator, Pricing | Larger feature modules + shared data in `lib/` |
| **8** ✅ | About page + contact form | Second route, form handling, validation |
| **9** ✅ | Compare, FAQ, modals, booking drawer | Port `main.js` behaviour into hooks + context |
| **10** ✅ | SEO, assets, build, deploy notes | `public/`, meta, production build, Vercel |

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
        ├── globals.css     # Tailwind + @theme bridge + base styles
        ├── tokens.css      # Dark/light CSS variables (from css/styles.css)
        └── typography.css  # .display-head, .pill, .hl-*, etc.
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
- You should see the Step 2 theme demo on the home page (after Step 2).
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

## Step 2 — Tailwind theme + fonts (DONE)

### What we did

1. **`src/styles/tokens.css`** — copied the design-token variables from `css/styles.css` for dark and `html[data-theme="light"]`.
2. **`src/styles/typography.css`** — reused class names from the static site (`.display-head`, `.lead-sub`, `.hl-*`, `.pill`, `.wrap`).
3. **`src/styles/globals.css`** — imports Tailwind, tokens, typography; bridges tokens to utilities via `@theme` (e.g. `bg-bg`, `text-ink`, `text-cyan`).
4. **Google Fonts** in `frontend/index.html` — Plus Jakarta Sans, Space Grotesk, JetBrains Mono (same stack as static site).
5. **No flash on load** — tiny inline script reads `alkara-theme` before React paints (same pattern as root `index.html`).
6. **`src/lib/theme.js`** — shared `THEME_KEY` + browser meta colours.
7. **`ThemeProvider`** — updates `data-theme`, `localStorage`, and `<meta name="theme-color">`.
8. **`ThemeToggle`** — temporary button on pages until the Navbar in Step 3.
9. **Home demo** — swatches + headline accents so you can *see* tokens working.

### Two ways to style in this project

| Approach | When to use | Example |
|----------|-------------|---------|
| **CSS variables** | Gradients, glass, shadows, one-off surfaces | `style={{ background: 'var(--surface-card)' }}` |
| **Tailwind utilities** | Layout, spacing, responsive grids | `className="bg-bg-2 text-ink-2 p-4"` |
| **Legacy class names** | Headlines matching the static site | `className="display-head hl-indigo"` |

Tailwind colours point at `var(--bg)` etc., so when you toggle theme, **utilities update automatically**.

### How theme switching works

```
index.html script → reads localStorage → sets data-theme on <html>
        ↓
ThemeProvider → keeps React state + localStorage + meta theme-color in sync
        ↓
tokens.css → html[data-theme="light"] overrides --bg, --ink, --surface-card, …
        ↓
All components using var(--*) or Tailwind token classes re-render with new colours
```

### Files to read (in order)

1. `frontend/src/styles/tokens.css` — the palette (start with `--bg`, `--ink`, `--cyan`)
2. `frontend/src/styles/globals.css` — `@theme` bridge + body/scrollbar/selection
3. `frontend/src/app/ThemeProvider.jsx` + `frontend/src/lib/theme.js`
4. `frontend/src/components/ThemeToggle.jsx`
5. `frontend/src/pages/HomePage.jsx` — puts it together

### Try it

```powershell
cd "C:\Users\Ägaren\Desktop\my vision\FrontendLaxicon\AlkaraTech\frontend"
npm run dev
```

- Toggle **Light mode / Dark mode** — background, cards, and accent text should change.
- Open static `index.html` in another tab, toggle theme there — both apps share `alkara-theme` (they stay in sync on refresh).

### Checklist — confirm Step 2

- [ ] Fonts look like the main site (not system default)
- [ ] Dark and light modes both look intentional (not just inverted gray)
- [ ] `text-cyan`, `bg-bg-2`, `text-ink-3` utilities work in devtools
- [ ] You can explain the difference between `tokens.css` and `@theme` in `globals.css`

---

## Step 3 — Layout: Navbar, Footer, mobile menu (DONE)

### What we did

1. **`AppLayout.jsx`** — wraps every route with `<SiteHeader />`, `<main><Outlet /></main>`, and `<Footer />`.
2. **`components/layout/SiteHeader.jsx`** — desktop glass navbar + mobile drawer (burger menu).
3. **`components/layout/Footer.jsx`** — four-column footer matching the static site copy.
4. **`components/BrandLogo.jsx`** — shared logo + gradient mark (header + footer).
5. **`styles/layout.css`** — navbar, drawer, buttons, footer (ported from `css/styles.css`).
6. **`lib/navigation.js`** — one list for nav links (`/#services`, `/about`, etc.).
7. **`hooks/useNavbarScroll.js`** — `scrolled` + hide-on-scroll-down (like `js/main.js`).
8. **`hooks/useBodyScrollLock.js`** — locks body scroll when mobile menu is open.
9. **`ThemeToggle`** — sun/moon icon in the bar; labeled variant inside the mobile drawer.

### How routing + layout fit together

```
main.jsx
  └─ ThemeProvider
       └─ BrowserRouter
            └─ Routes
                 └─ AppLayout  ←── Step 3: chrome for ALL pages
                      ├─ SiteHeader (fixed)
                      ├─ Outlet → HomePage / AboutPage / …
                      └─ Footer
```

- **`<Outlet />`** is where each **page** renders; the header/footer never unmount when you change routes.
- Links use React Router **`<Link to="…">`**, not `<a href="about.html">`.

### Active link logic

`SiteHeader` checks `useLocation()`:
- **About** is active when `pathname === '/about'`.
- **Hash links** (e.g. Services) highlight when you are on `/` with matching `location.hash` (full scroll targets come in Step 5).

### What is stubbed on purpose

- **Book a Strategy Call** / **Launch Your MVP** buttons do nothing until **Step 9** (modals + booking drawer).

### Try it

```powershell
npm run dev
```

- Resize below **1080px** → burger opens the drawer; backdrop or **Escape** closes it.
- Scroll down on the home page → navbar tucks away; scroll up → it returns.
- Visit **/about** → same header/footer, **About** link highlighted.

### Checklist — confirm Step 3

- [ ] Desktop nav links + theme toggle visible
- [ ] Mobile drawer opens/closes and locks page scroll
- [ ] Footer appears on `/` and `/about`
- [ ] You know where to edit links (`lib/navigation.js`)

---

## Step 4 — UI kit: Button, GlassCard, Pill, Modal (DONE)

### What we did

1. **`src/components/ui/`** — small, focused components:
   - `Button.jsx` — `variant` (primary / outline / ghost / violet), `size`, `shine`, icons
   - `Pill.jsx` — eyebrow badges + colour variants
   - `GlassCard.jsx` — glass surface, optional `hoverLift` and `glow` border
   - `Modal.jsx` — portal, backdrop, Escape, scroll lock (form content in Step 9)
   - `index.js` — barrel export: `import { Button, Modal } from '../components/ui'`
2. **`src/styles/ui.css`** — glass, pill variants, modal, extra button classes (`btn-ghost`, shine animation).
3. **`src/lib/cn.js`** — join class names without extra dependencies.
4. **`src/lib/icons.jsx`** — shared SVG icons (nav, footer, modal close).
5. **Refactored** `SiteHeader` and `Footer` to use `Button` + shared icons.
6. **HomePage** — live gallery: pills, buttons, glass cards, **Open modal demo**.

### Component API cheat sheet

| Component | Key props | Maps to CSS |
|-----------|-----------|-------------|
| `<Button>` | `variant`, `size`, `shine`, `iconLeft`, `iconRight`, `block` | `.btn`, `.btn-primary`, … |
| `<Pill>` | `variant`, `dot` | `.pill`, `.pill.violet`, … |
| `<GlassCard>` | `hoverLift`, `glow="c\|v\|e\|o"` | `.glass`, `.card-glow-c`, … |
| `<Modal>` | `open`, `onClose`, `title`, `subtitle` | `.modal`, `.modal-card` |

### Why a barrel file?

```jsx
// ✅ one import line in pages
import { Button, Pill, Modal } from '../components/ui';

// ❌ avoid deep paths everywhere (harder to refactor)
import { Button } from '../components/ui/Button.jsx';
```

### Modal behaviour (preview of Step 9)

- Renders with **`createPortal(..., document.body)`** so z-index stacks above the navbar.
- **`useBodyScrollLock(open)`** — same `modal-open` body class as the static site.
- Close: **X button**, **backdrop click**, or **Escape**.

### Try it

```powershell
npm run dev
```

Open `/` → scroll to **Open modal demo** → try pill/button rows and glass cards (hover the first card).

### Checklist — confirm Step 4

- [ ] All four component files + `index.js` exist under `ui/`
- [ ] Header CTAs still look correct (now use `<Button>`)
- [ ] Modal demo opens/closes cleanly
- [ ] You can add a new button variant by extending `VARIANTS` in `Button.jsx`

---

## Step 5 — Home: Hero + background FX (DONE)

### What we did

1. **`BackgroundFx`** in `AppLayout` — orbs, noise, grid (matches root `index.html`).
2. **`useCursorSpotlight`** — sets `--mx` / `--my`, `body.has-pointer`, grid glow layer.
3. **`features/hero/HeroSection.jsx`** — copy, CTAs, trust row.
4. **`features/hero/HeroDashboard.jsx`** — 3D dashboard, chips, animated bars, sprint steps.
5. **Hooks:** `useScrollReveal`, `useTilt`, `useMagnetic`, `useCountUp`, `useHashScroll`.
6. **CSS:** `background.css`, `hero.css`, `motion.css` (reveal + tilt + skip link).
7. **`js-ready`** on `<html>` — headline line animation (same as static `main.js`).
8. **Hash nav** — temporary section placeholders + smooth scroll to `#services`, etc.

### File map

```
features/hero/
  HeroSection.jsx      ← left column + composes dashboard
  HeroDashboard.jsx    ← right column visual
hooks/
  useCursorSpotlight.js
  useScrollReveal.js
  useTilt.js
  useMagnetic.js
  useCountUp.js
  useHashScroll.js
styles/
  background.css
  hero.css
  motion.css
```

### How motion respects accessibility

Each hook checks:

- `prefers-reduced-motion: reduce` → skip animations
- `(hover: hover)` → skip tilt / magnetic / cursor on touch-only devices

### Try it

```powershell
npm run dev
```

- Move the mouse — soft cyan/violet spotlight follows the cursor.
- Hover the dashboard — 3D tilt + glare.
- Scroll down — hero elements with `.reveal` fade/slide in.
- Watch **14** count up when the dashboard enters view.
- Click **Services** in the nav — scrolls to the real services section.

### Checklist — confirm Step 5

- [ ] Hero looks close to static `index.html` (two columns, floating chips).
- [ ] Light/dark theme still updates orbs and dash surfaces.
- [ ] Magnetic CTAs nudge toward the cursor (desktop).
- [ ] You know hero code lives under `features/hero/`, not inside `HomePage.jsx`.

---

## Step 6 — Home: Services tabs + cards (DONE)

### What we did

1. **`lib/servicesData.js`** — all four tab pillars + **15 service cards** (copy from static `index.html`). Edit pricing/copy here, not in JSX.
2. **`features/services/ServicesSection.jsx`** — tablist UI with React `useState` for the active panel (replaces `js/main.js` tab click handler).
3. **`features/services/ServiceCard.jsx`** — one card layout: icon, features, badges, price, CTA button.
4. **`styles/services.css`** — tab bar, panels, `svc-grid`, `svc-card` (ported from `css/styles.css`).
5. **`hooks/useTiltGroup.js`** — re-attaches tilt on cards when you switch tabs.
6. **Keyboard** — Arrow Left/Right, Home, End move focus between tabs.
7. **`HomePage`** — `<ServicesSection id="services" />` after the hero.

### Data → UI pattern

```
servicesData.js     ServicesSection          ServiceCard
     │                     │                      │
  tab metadata      maps tabs → buttons      maps card → article
  cards[] array     picks active panel       glow / accent / CTA
```

### Tab state (the core React idea)

```jsx
const [activeKey, setActiveKey] = useState('launch');
// Only the panel where tab.key === activeKey gets class "active" and no `hidden`
```

### Try it

```powershell
npm run dev
```

Scroll to **Four ways we can help** → click **Upgrade & Rescue** → cards swap with panel animation. Hover a card for lift + tilt.

### Checklist — confirm Step 6

- [ ] Four tabs switch panels without full page reload
- [ ] Growth & Support tab shows **3** cards in a row on wide screens (`cols-3`)
- [ ] Changing tabs still allows card tilt (desktop)
- [ ] You know to edit service text in `lib/servicesData.js`

---

## Step 7 — Home: Portfolio, Estimator, Pricing (DONE)

### What we did

1. **`lib/portfolioData.js`** — six portfolio cards + `PORTFOLIO_CASES` modal copy (from `index.html` + `js/main.js`).
2. **`lib/estimator.js`** — `ESTIMATOR_FEATURES`, `computeEstimate()`, `isValidEmail()` (same math as `main.js` `recalc`).
3. **`lib/pricingData.js`** — four productized offers with perks and CTA metadata.
4. **`features/portfolio/`** — `FolioPreview`, `FolioCard`, `PortfolioSection` + case-study `Modal`.
5. **`features/estimator/`** — feature toggles (`useState` + `Set`), live readout, email → success message.
6. **`features/pricing/`** — `PriceCard`, `PricingSection` (flagship “Most Popular” card included).
7. **`styles/portfolio.css`**, **`estimator.css`**, **`pricing.css`** — imported from `globals.css`.
8. **`HomePage`** — mounts the three sections after Services; placeholder anchors removed for `proof`, `estimator`, `pricing`.

### Feature folder pattern

```
lib/fooData.js  →  pure data + helpers (no JSX)
features/foo/   →  section + smaller presentational pieces
```

### Estimator state (React version of `.feat.on`)

```jsx
const [selected, setSelected] = useState(() => new Set(['auth', 'stripe']));
const estimate = useMemo(() => computeEstimate(selected), [selected]);
```

### Try it

```powershell
cd frontend
npm run dev
```

- Scroll to **Example Product Solutions** → click a card → modal details.
- **MVP Estimator** → toggle features; bar and days update; valid email shows the green ok message.
- **Pricing** → four cards, flagship highlight in the middle.

### Checklist — confirm Step 7

- [ ] Portfolio grid shows 6 cards with mini-browser previews
- [ ] Estimator defaults to auth + Stripe on; bundle note updates with selection count
- [ ] Pricing flagship card shows “Most Popular”
- [ ] Nav links `#proof`, `#estimator`, `#pricing` scroll to real sections
- [ ] You know portfolio/pricing copy lives in `lib/`, not scattered in JSX

---

## Step 8 — About page + contact form (DONE)

### What we did

1. **`lib/aboutData.js`** — hero KPIs, founder profile, team, mission, principles, vision copy.
2. **`lib/siteContact.js`** — `[EMAIL]`, LinkedIn, portfolio URL placeholders.
3. **`lib/contactForm.js`** — `validateContactForm()`, shared `isValidEmail` from estimator.
4. **`features/about/`** — `AboutHero`, `TeamSection`, `MissionSection`, `ContactSection`, `ContactForm`, `TiltCard`.
5. **`styles/about.css`** — about layout, team/mission grids, contact slab, `.m-form` fields.
6. **`AboutPage`** — composes all sections + `useScrollReveal`.
7. **`useHashScroll`** — works on `/about#contact` (and any route hash).
8. **Footer** — `Contact` link → `/about#contact`.

### Form pattern (controlled React state)

```jsx
const [values, setValues] = useState(CONTACT_EMPTY);
const errors = validateContactForm(values);
// submit → banner message (no API until you wire one)
```

Validation matches `js/main.js`: name, email, description required; email format check.

### Try it

```powershell
cd frontend
npm run dev
```

Open **http://localhost:5173/about** → scroll to contact, or use **Contact Us** in the hero.

### Checklist — confirm Step 8

- [ ] `/about` shows hero, team, mission blocks, and contact form
- [ ] Submit empty form shows the same guidance as the static site
- [ ] Valid submit clears fields and shows success banner (no network call yet)
- [ ] `/#services` from About still jumps home to Services
- [ ] Copy edits belong in `lib/aboutData.js`

---

## Step 9 — Compare, FAQ, modals, booking, toast (DONE)

### What we did

1. **`UiActionsProvider`** — global `showToast`, `openScope`, `openBooking` (replaces `data-open` / `toast()` in `main.js`).
2. **`ScopeModal`** + **`BookingDrawer`** — port scope form and strategy-call drawer with the same validation messages.
3. **`Toast`** — bottom status banner (3.4s auto-hide).
4. **`ActionButton`** — `open="scope" | "booking" | "toast"` on hero, nav, services, pricing, compare, footer.
5. **`CompareSection`**, **`FaqSection`** (accordion), **`FinalCtaSection`** — home page complete through FAQ + CTA band.
6. **`useActiveNavSection`** — scroll-spy highlights nav links on `/`.
7. **Removed** placeholder `SectionAnchors` + dev `UiKitShowcase` from `HomePage`.

### Context pattern

```jsx
const { openScope, openBooking, showToast } = useUiActions();
```

Any button can open layers without prop-drilling through the tree — provider lives in `AppLayout`.

### Try it

```powershell
cd frontend
npm run dev
```

- **Launch Your MVP** → scope modal → submit empty → toast errors; valid → success panel.
- **Book a Strategy Call** → drawer → pick slot + email.
- **Ask About the Kit** → toast only.
- FAQ accordion — one panel open at a time.

### Checklist — confirm Step 9

- [ ] Compare table scrolls horizontally on small screens
- [ ] FAQ toggles with plus icon rotation
- [ ] Toast appears for estimator email validation
- [ ] Nav link highlights while scrolling home sections
- [ ] You know overlay state is centralized in `UiActionsProvider`

---

## Step 10 — SEO, assets, build, deploy (DONE)

### What we did

1. **`public/assets/`** — brand `icon.svg` and `og-image.jpg` copied from the legacy site.
2. **`public/site.webmanifest`**, **`robots.txt`**, **`sitemap.xml`** — PWA + crawler hints.
3. **`index.html`** — default home meta (works before React hydrates).
4. **`lib/seo.js`** + **`PageMeta`** — per-route title, description, canonical, Open Graph, Twitter.
5. **`lib/structuredData.js`** + **`JsonLd`** — FAQ + organization JSON-LD on home.
6. **`vercel.json`** + **`DEPLOY.md`** — SPA rewrites and go-live checklist.

### Route SEO

| Route | Source |
|-------|--------|
| `/` | `HomePage` + `PAGE_SEO.home` |
| `/about` | `AboutPage` + `PAGE_SEO.about` |
| `*` | `NotFoundPage` → `noindex` |

Edit copy in **`lib/seo.js`**. Change **`SITE_ORIGIN`** before production.

### Production build

```powershell
cd frontend
npm run build
npm run preview
```

Inspect `dist/` — you should see `assets/images/og-image.jpg`, `assets/icons/icon.svg`, and hashed JS/CSS.

### Deploy (Vercel)

- Project root: **`frontend/`**
- Build: `npm run build` → output **`dist`**
- See **`frontend/DEPLOY.md`** for redirects, placeholders, and form wiring.

### Checklist — confirm Step 10

- [ ] View page source on `/` — title + description present in `index.html`
- [ ] Navigate to `/about` — `document.title` updates in DevTools
- [ ] `dist/assets/images/og-image.jpg` exists after build
- [ ] You know where to set live domain (`lib/seo.js`) and deploy steps (`DEPLOY.md`)

---

## Migration complete

You now have a full React + Tailwind port in **`frontend/`**, while the original static site remains at the repo root for reference.

**Suggested next steps (outside this guide):** connect forms, replace `[PRICE]` / contact placeholders, point DNS to Vercel, add `about.html` → `/about` redirects, then retire the static `index.html` when ready.