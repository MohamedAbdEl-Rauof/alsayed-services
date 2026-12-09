# مؤسسة السيد للخدمات الفنية — Marketing Website

موقع تسويقي عربي (RTL) لمؤسسة خدمات فنية في مكة المكرمة وجدة (دهانات، سيراميك، جبس بورد،
كهرباء، سباكة، عزل، ترميمات، تركيبات). مبني على Next.js 15 + Tailwind v4 + Framer Motion.

## Stack
- **Next.js 15** (App Router, TypeScript strict)
- **Tailwind CSS v4** (CSS-first tokens in `app/globals.css`)
- **Framer Motion** (scroll reveals, hero parallax, micro-interactions)
- **Radix UI** primitives (accordion, dialog) + **lucide-react** icons
- `next/font` (Tajawal + IBM Plex Sans Arabic), `next/image` (local photos + blur)

## Development
```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build (must stay green)
pnpm start        # serve the production build
pnpm lint
```

### Images
```bash
pnpm images       # download placeholder photos into /public (see docs/IMAGES.md)
pnpm og           # regenerate the link-preview card (app/opengraph-image.png)
pnpm blur         # regenerate blurDataURL map (lib/placeholders.ts)
```

## Editing content (no CMS)
All copy lives as typed objects in `content/`:
- `site.ts` — brand name, tagline, **phone numbers**, cities, map pin (single source of truth)
- `services.ts` — 8 services (titles, descriptions, bullets) → power the grid + `/services/[slug]` pages
- `districts.ts` — coverage chips · `faq.ts` · `testimonials.ts` · `gallery.ts`

WhatsApp links are built by `lib/waLink.ts` from the primary number in `site.ts`.

## Structure
- `app/` — layout (fonts, RTL, LocalBusiness JSON-LD), home page, `services/[slug]`,
  `api/lead`, `opengraph-image`, `sitemap`, `robots`
- `components/layout` — Header, Footer, WhatsAppFab, Container, Section
- `components/home` — the page sections · `components/ui` — Button, Card, BeforeAfter, etc.

## What's stubbed (hand-off checklist)
- **Contact** — the site has no lead form; visitors reach the business directly via WhatsApp and
  phone (`content/site.ts`). No backend needed.
- **Photos** — Unsplash stock placeholders, including the before/after pairs and the three
  "projects" (`content/projects.ts`); replace with real job photos per `docs/IMAGES.md`.
- **Reviews** — `content/testimonials.ts` holds sample testimonials; replace with real ones.
- **Analytics** — `lib/analytics.ts` is a stub; wire a provider.

## Deploy
Target: Vercel. Fully static — home + service pages prerender (SSG); no server routes.

1. In Vercel: **Add New → Project**, import this GitHub repo, keep the detected Next.js settings.
2. Deploy. Every push to `main` redeploys.

**Site address.** Canonical links, `sitemap.xml`, `robots.txt`, the share image and JSON-LD are
built from `site.url` (`content/site.ts`), which resolves in this order:

1. `NEXT_PUBLIC_SITE_URL` — optional; set it in Vercel (Settings → Environment Variables) to pin
   an address, e.g. `https://example.com`. Redeploy after changing it.
2. `VERCEL_PROJECT_PRODUCTION_URL` — provided by Vercel: the project's production domain
   (the `*.vercel.app` address, or the custom domain once one is attached).
3. `http://localhost:3000` — local development.

After the first deploy, open the live page source and check that
`<link rel="canonical">` shows the live address.
