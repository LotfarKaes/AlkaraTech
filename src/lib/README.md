# lib/

Data and helpers (no JSX). Edit marketing copy here instead of scattering strings in components.

## Modules

| File / pattern | Purpose |
|----------------|---------|
| `*Data.js` | Static content (services, FAQ, portfolio, …) |
| `contactForm.js`, `scopeForm.js`, `bookingForm.js` | Form validation (pure functions) |
| `formMessages.js` | User-facing validation text (single source) |
| `estimator.js`, `rates.js` | MVP calculator and billing math |
| `seo.js`, `structuredData.js` | Meta tags and JSON-LD |
| `navigation.js`, `siteContact.js` | Nav links and contact placeholders |
| `cn.js`, `icons.jsx` | Tiny utilities |

**Rule:** If it does not need React, it belongs here — not inside a `.jsx` file.