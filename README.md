# Bonyan Software — بنيان للبرمجيات

A corporate website for a fictional Egyptian software house: custom business systems, mobile apps, web platforms and automation. Arabic-first with a full English version, built with Next.js App Router as a static export and deployed to GitHub Pages.

**Live:** https://rosie-builds.github.io/bonyan/

## What's inside

- **18 static pages** in two languages: home, services index + 5 service pages, work index + 3 case studies, about, careers, insights index + 3 articles, contact, plus a bilingual 404 and an offline page.
- **Arabic-first:** `/<lang>/` routes, `dir` and `lang` set per locale at build time, logical CSS properties throughout, Arabic and Latin typefaces self-hosted.
- **PWA:** web manifest, generated icons, service worker with an offline fallback.
- **Motion:** framer-motion reveals, staggered cards, counters and hero parallax, all gated on `prefers-reduced-motion`. Content is server-rendered visible, so it never depends on JS to appear.
- **Forms** (contact, job application) return a demo reference number client-side; there is no backend.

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
