# Elon Musk's World

A professional single-page showcase website for Elon Musk's companies, Tesla ordering, membership cards, and investment programme.

## Run & Operate

- `pnpm --filter @workspace/elon-musk-world run dev` — run the frontend (port 25245)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- Required env: none for the frontend

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS v4
- Charts: Recharts
- Icons: lucide-react, react-icons/si
- Fonts: Orbitron + Inter (Google Fonts)
- No backend needed — purely static presentation

## Where things live

- Main page: `artifacts/elon-musk-world/src/pages/Home.tsx`
- Styles: `artifacts/elon-musk-world/src/index.css`
- Images: `attached_assets/` (imported via `@assets/` alias)
- Video: `artifacts/elon-musk-world/public/tesla-preview.mov`

## Architecture decisions

- Single-page app — no routing beyond the root `/`
- All images imported via `@assets/` Vite alias (not URL strings)
- Tesla car images use Unsplash URLs directly in img src (no import)
- Live New York time ticker in the dashboard bar using `Intl` API
- WhatsApp links use `https://wa.me/14155238886` throughout

## Product

- Hero with animated red/aurora background and live dashboard (TSLA price, NY time, members online)
- About Elon Musk section with personal photo
- Elon + Trump political alliance section
- Investment chart (TSLA 2019–2026) with Recharts
- Giveaway & Investment programme section (middle of page)
- Tesla section: video preview, 9 car models with images, full price + monthly below it, $2,000/mo minimum
- 6-tier membership: Standard $500 → VVIP $25,000, floating card design
- 10 reviews per major company (7 USA, 2 UK, 1 Canada)
- SpaceX, Neuralink, DOGE, X, xAI, Starlink sections
- WhatsApp 24/7 contact throughout (shows "replies immediately")
- Motivational Elon Musk quotes section
- USA flag + supporting companies footer

## User preferences

- Brand name: "Elon Musk's World" (with apostrophe-s) everywhere
- WhatsApp number: 14155238886
- Monthly payment minimum: $2,000/month
- Reviews: 7 USA, 2 UK, 1 Canada per section
- Only USA flag in footer (no other flags)
- Year 2026 throughout
- Background: dark red/aurora animated — lively, cinematic

## Gotchas

- The .mov video in public/ may not autoplay on all browsers — falls back to poster image
- Unsplash images used for Tesla models may occasionally fail to load (onError fallback to teslaLogo)
- The api-server may fail with EADDRINUSE if restarted too quickly — wait a moment before retrying

## Pointers

- See `artifacts` skill for artifact lifecycle
- See `react-vite` skill for Vite/React conventions
