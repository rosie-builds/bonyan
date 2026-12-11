# Bonyan Software — بنيان للبرمجيات

A corporate website for a fictional Egyptian software house: custom business systems, mobile apps, web platforms and automation. Arabic-first with a full English version, built with Next.js App Router as a static export and deployed to GitHub Pages.

**Live:** https://rosie-builds.github.io/bonyan/

## What's inside

- **18 static pages** in two languages: home, services index + 5 service pages, work index + 3 case studies, about, careers, insights index + 3 articles, contact, plus a bilingual 404 and an offline page.
- **Arabic-first:** `/<lang>/` routes, `dir` and `lang` set per locale at build time, logical CSS properties throughout, Arabic and Latin typefaces self-hosted.
- **PWA:** web manifest, generated icons, service worker with an offline fallback.
- **Motion:** framer-motion reveals, staggered cards, counters and hero parallax, all gated on `prefers-reduced-motion`. Content is server-rendered visible, so it never depends on JS to appear.
- **Forms** (contact, job application) return a demo reference number client-side; there is no backend.

## Screenshots

Captured from the live site at 1440×900 (desktop) and 390×844 (mobile), in Arabic and English.

**Home page, Arabic (RTL) — desktop**

![Arabic home page at 1440px](screenshots/01-ar-desktop-home.png)

*Right-to-left layout with the Arabic typeface, hero positioning, client band and the five-service index.*

**Home page, English — desktop**

![English home page at 1440px](screenshots/02-en-desktop-home.png)

*The same page in English: mirrored navigation, Latin typeface, identical structure and content.*

**Case study, Arabic — desktop**

![Wadi Foods case study page](screenshots/03-ar-case-study.png)

*A case study page: breadcrumb, sector eyebrow, headline, project image and the meta row for client, sector, service and year.*

**Careers, Arabic — desktop**

![Careers page with role list](screenshots/04-ar-careers.png)

*Role list with team, location, contract type and experience, each with an apply dialog; benefits in the side column.*

**Insights index, English — desktop**

![Insights index page](screenshots/05-en-insights.png)

*Article index with category, title, excerpt, date and reading time.*

**Home page, Arabic — mobile (390px)**

![Arabic home page on mobile](screenshots/06-ar-mobile-home.png)

*Mobile layout: collapsed navigation, stacked hero, and no horizontal overflow at 390px.*

**Services index, English — mobile (390px)**

![English services index on mobile](screenshots/07-en-mobile-services.png)

*Services index on a 390px viewport, cards stacked to one column.*

## Verified

- 40 page loads checked (10 routes × 2 viewports × 2 languages): no horizontal overflow, no broken images, no console or request errors.
- Click-through on the live site: home → services → service detail → case study → careers (apply dialog returns a reference) → contact (form validates and returns a reference).
- Language switch keeps the current page (`/ar/contact/` → `/en/contact/`) and flips `lang` and `dir`.

## Stack

Next.js 15 (App Router, `output: 'export'`), React 18, framer-motion 11, hand-written CSS with design tokens, IBM Plex Sans / IBM Plex Sans Arabic self-hosted.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000/bonyan/ar
npm run build    # static export into out/
```

The site is served under the `/bonyan` base path, so a local static preview needs that prefix:

```bash
mkdir -p /tmp/serve && ln -s "$PWD/out" /tmp/serve/bonyan
cd /tmp/serve && python3 -m http.server 8099
# http://localhost:8099/bonyan/ar/
```

## Deploy

`npm run build`, add `out/.nojekyll`, then publish the contents of `out/` to the `gh-pages` branch. GitHub Pages serves it at `https://rosie-builds.github.io/bonyan/`.

## Demo notice

The company, clients, people, figures and case studies are invented for presentation. No real company, client or certification is represented.
