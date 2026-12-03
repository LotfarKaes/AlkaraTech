# AlkaraTech

Marketing website for **AlkaraTech** — a React single-page application for presenting services, pricing, portfolio work, and lead capture (contact, project scope, booking, MVP estimator).

## Table of contents

- [About the project](#about-the-project)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation and running](#installation-and-running)
- [Project structure](#project-structure)
- [Configuration](#configuration)
- [Forms, validation, and user feedback](#forms-validation-and-user-feedback)
- [Accessibility](#accessibility)
- [Deployment](#deployment)
- [Editing content](#editing-content)
- [Further documentation](#further-documentation)

## About the project

This is a frontend course project: a production-style company site built with **React 19**, **Vite**, and **Tailwind CSS 4**. Content lives in `src/lib/*Data.js` files so copy can be updated without touching UI components. Business logic for forms and pricing is separated from JSX in `src/lib/` for clarity and testability.

## Features

| Area | What users see |
|------|----------------|
| Home | Hero, services, portfolio, pricing, MVP estimator, FAQ, comparison table |
| About | Mission, team, contact form |
| Overlays | Project scope modal, strategy-call booking drawer |
| Global | Light/dark theme, skip link, SEO meta, JSON-LD, live chat (optional) |

## Tech stack

- **React 19** + **React Router 7** — UI and client-side routing  
- **Vite 6** — dev server and production build  
- **Tailwind CSS 4** — utility styling alongside custom CSS tokens  
- **@tawk.to/tawk-messenger-react** — optional live chat (env-based)

## Prerequisites

- **Node.js** 20 or newer (LTS recommended)  
- **npm** 10+ (comes with Node)

## Installation and running

```powershell
# Clone the repository, then:
npm install

# Development (hot reload)
npm run dev

# Production build + local preview
npm run build
npm run preview
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Project structure

```
AlkaraTech/
├── public/                 # Static files (robots.txt, sitemap, icons)
├── src/
│   ├── app/                # App root, theme, global UI actions (toasts, modals)
│   ├── components/         # Reusable UI: layout, SEO, overlays, design system
│   ├── features/           # Page sections grouped by domain (hero, pricing, about…)
│   ├── hooks/              # Shared React hooks (scroll, tilt, nav spy, …)
│   ├── layouts/            # Route layout wrapper (header, footer, main)
│   ├── lib/                # Data + pure helpers (no JSX) — edit copy here
│   ├── pages/              # Route-level pages (Home, About, 404)
│   └── styles/             # Global and section-specific CSS
├── .env.example            # Template for optional chat widget IDs
├── DEPLOY.md               # Hosting checklist (Vercel, SPA fallback)
├── index.html              # Vite HTML shell
└── vite.config.js          # Vite + React + Tailwind plugins
```

**Design rule:** UI components render; `src/lib/` holds data, validation, and calculations. See [`src/README.md`](./src/README.md) for a folder-by-folder guide.

## Configuration

Copy `.env.example` to `.env` and set Tawk.to IDs if you use live chat:

```env
VITE_TAWK_PROPERTY_ID=your_property_id
VITE_TAWK_WIDGET_ID=your_widget_id
```

Before a real launch, also update:

| Setting | File |
|---------|------|
| Public site URL / SEO | `src/lib/seo.js` (`SITE_ORIGIN`) |
| Email and social placeholders | `src/lib/siteContact.js` |
| Hourly rate for estimator | `src/lib/rates.js` (`HOURLY_RATE`) |

## Forms, validation, and user feedback

All lead forms validate on the client before showing success states:

| Form | Validation module | User feedback |
|------|-------------------|---------------|
| Contact (About) | `src/lib/contactForm.js` | Banner + inline field errors |
| Project scope modal | `src/lib/scopeForm.js` | Banner + inline field errors + toast |
| Booking drawer | `src/lib/bookingForm.js` | Banner + inline field errors + toast |
| MVP estimator email | `src/lib/estimator.js` | Toast with clear message |

Shared wording lives in **`src/lib/formMessages.js`** so notices stay consistent and friendly.

Forms are **demos until you connect a backend** (email API, calendar, CRM). Success screens say so explicitly.

## Accessibility

- Skip link to `#main` content  
- Dialogs use `role="dialog"`, `aria-modal`, and Escape to close  
- Invalid fields use `aria-invalid` and `aria-describedby` linked to error text  
- Status messages use `role="alert"` or `role="status"` as appropriate

## Deployment

See **[DEPLOY.md](./DEPLOY.md)** for Vercel settings, SPA rewrites, and a pre-launch checklist.

## Editing content

| Content type | Location |
|--------------|----------|
| Services, pricing, FAQ, portfolio | `src/lib/*Data.js` |
| Navigation labels and links | `src/lib/navigation.js` |
| About / team copy | `src/lib/aboutData.js` |

Do not hard-code long marketing strings inside JSX — keep them in `lib/` for readability and grading clarity.

## Further documentation

- [`src/README.md`](./src/README.md) — source tree and conventions  
- [`src/components/README.md`](./src/components/README.md) — UI kit and layout  
- [`src/features/README.md`](./src/features/README.md) — section components  
- [`src/hooks/README.md`](./src/hooks/README.md) — custom hooks  
- [`src/lib/README.md`](./src/lib/README.md) — data and helpers  

---

**License:** Educational / course project. Replace placeholders before commercial use.