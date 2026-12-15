# Tomás Riat — Portfolio

Full stack developer portfolio, in Spanish and English: **https://tomasriat.github.io**

21 projects with case studies and 20 interactive demos you can use right inside the page. Client projects are anonymized: fictional brands and sample data, no real names or figures.

## Stack

- **Astro 7** (static output) with **React 19** islands
- **Tailwind CSS 4**
- **GSAP**, **Motion**, CSS scroll-driven animations and View Transitions, all respecting `prefers-reduced-motion`
- Native Astro i18n (`/` Spanish, `/en/` English)
- Content Collections with Zod: one bilingual YAML file per project
- `astro:assets` for responsive WebP images, self-hosted fonts
- SEO: sitemap with hreflang, JSON-LD, Open Graph
- Deployed to GitHub Pages with GitHub Actions

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3110
npm run build      # astro check + build to dist/
npm run preview
```

## Structure

```
src/content/projects/   one YAML per project (es/en)
src/components/         Hero, ProjectGrid, DemoModal, ProjectPage...
src/i18n/ui.ts          UI strings
public/demos/<slug>/    self-contained static demos with sample data
scripts/                headless Chrome checks and screenshots
```
