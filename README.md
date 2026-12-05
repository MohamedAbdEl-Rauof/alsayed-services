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
pnpm images       # download placeholder photos into /public (see public/README.md)
pnpm blur         # regenerate blurDataURL map (lib/placeholders.ts)
```

## Editing content (no CMS)
All copy lives as typed objects in `content/`:
- `site.ts` — brand name, tagline, **phone numbers**, hours, cities, map pin (single source of truth)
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
- **Photos** — Unsplash placeholders; replace per `public/README.md`.
- **Reviews** — sample testimonials + `aggregateRating` placeholder in `app/layout.tsx`.
- **Social links** — Instagram / TikTok are `#` in `content/site.ts`.
- **Map pin** — Mecca–Jeddah midpoint placeholder (`site.mapQuery`).
- **Analytics** — `lib/analytics.ts` is a stub; wire a provider.
- **Domain** — update `site.url` for correct canonical / sitemap / OG URLs.

## Deploy
Target: Vercel. Fully static — home + service pages prerender (SSG); no server routes.
