# AlkaraTech — 6-step build & git commits

Open the site with any static server (e.g. `npx serve .`) or double-click `index.html`.

## Steps overview

| Step | Folder | What you add |
|------|--------|----------------|
| 1 | `steps/01-foundation` | Folders, `robots.txt`, `sitemap.xml`, `site.webmanifest`, CSS tokens + reset |
| 2 | `steps/02-seo-shell` | Full `<head>` SEO, JSON-LD, header, hero, trust strip |
| 3 | `steps/03-services-process` | Services (4 groups), How it works, Tech stack |
| 4 | `steps/04-styles` | Complete `css/styles.css` (components + sections) |
| 5 | `steps/05-interactivity` | FAQ, contact, footer, `js/main.js` |
| 6 | `steps/06-launch` | `llms.txt`, assets, README, final root sync |

After each step, copy that step’s files into the **project root** and commit.

### Step 1

```powershell
cd "C:\Users\Ägaren\Desktop\my vision\FrontendLaxicon\AlkaraTech"
Copy-Item -Recurse -Force steps\01-foundation\* .
git add .
git commit -m "Step 1: project foundation, SEO files, CSS tokens"
```

### Step 2

```powershell
Copy-Item -Force steps\02-seo-shell\index.html .
git add index.html
git commit -m "Step 2: SEO head, structured data, hero and header"
```

### Step 3

```powershell
Copy-Item -Force steps\03-services-process\index.html .
git add index.html
git commit -m "Step 3: services, process, and technology sections"
```

### Step 4

```powershell
Copy-Item -Force steps\04-styles\css\styles.css css\styles.css
git add css/styles.css
git commit -m "Step 4: full responsive stylesheet"
```

### Step 5

```powershell
Copy-Item -Force steps\05-interactivity\index.html .
Copy-Item -Force steps\05-interactivity\js\main.js js\main.js
git add index.html js/main.js
git commit -m "Step 5: FAQ, contact form, vanilla JS"
```

### Step 6 (complete site)

```powershell
Copy-Item -Recurse -Force steps\06-launch\* .
git add .
git commit -m "Step 6: llms.txt, README, launch assets"
```

The project **root** already contains the full Step 6 site so you can preview immediately.