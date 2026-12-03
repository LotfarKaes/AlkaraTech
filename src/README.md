# Source code (`src/`)

This folder contains all application source. The structure follows a **feature-based** layout used in many React projects.

## Layering (top to bottom)

1. **`main.jsx`** — Bootstraps React, router, and theme.  
2. **`app/`** — Top-level providers and the route table (`App.jsx`).  
3. **`layouts/`** — Shared chrome: header, footer, main outlet, chat, UI actions.  
4. **`pages/`** — One component per route (`HomePage`, `AboutPage`, `NotFoundPage`).  
5. **`features/`** — Large sections composed inside pages (hero, services, estimator, …).  
6. **`components/`** — Smaller reusable pieces (buttons, modals, SEO).  
7. **`hooks/`** — Reusable state/effect logic.  
8. **`lib/`** — **No JSX.** Data files, validation, SEO helpers, icons.  
9. **`styles/`** — CSS imported from `main.jsx` and section components.

## Where to put new code

| Task | Put it in |
|------|-----------|
| New marketing section on home | `features/<name>/` + import in `pages/HomePage.jsx` |
| New route | `pages/` + add route in `app/App.jsx` |
| New button or card variant | `components/ui/` |
| New copy or prices | `lib/*Data.js` or `lib/rates.js` |
| Form validation (no React) | `lib/<form>.js` + messages in `lib/formMessages.js` |

## Naming conventions

- **Components:** PascalCase (`ContactForm.jsx`).  
- **Hooks:** `use` prefix (`useScrollReveal.js`).  
- **Data modules:** camelCase + `Data` suffix (`faqData.jsx`).  
- **Form state fields:** descriptive names (`customerEmail`, not `bemail`).

## Comments

Each important module starts with a short **file-level comment** explaining its role. Functions that validate or compute business rules use **JSDoc** where types help readability (`@returns`, `@param`).