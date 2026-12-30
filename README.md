# Rupal Technologies Limited — Corporate Website

Official corporate website for **Rupal Technologies Limited**, built with **Next.js (App Router, TypeScript, Tailwind CSS v4)**, sculpted shadow elevation (zero borders), dual Light/Dark mode, private + public project portfolio syncing (displaying live site links only), and direct verified collaboration channels.

## Brand System
- **Strict 65 / 25 / 10 Palette:** Premium White `#FFFFFF`, Deep Black `#0B0B0B`, Crimson Red `#B3001B` (and close monochrome/crimson tonal relatives only)
- **Light & Dark Mode:** Native `color-scheme` + FOUC-free inline script + accessible header toggle switch (`localStorage` + cross-tab synced)
- **Founder & CEO:** Yisau David Oreoluwa
- **Taglines:** *Building Tomorrow. Today.* · *Technology without boundaries.* · *Engineering the Future.*

## Verified Contact Channels
- **Mobile:** `+234 703 145 2351`
- **WhatsApp:** `https://wa.me/2347031452351`
- **Email:** `rupalinvestor@gmail.com`

## Local Development

```bash
npm install
npm run dev
```

### Quality Checks
```bash
npm run typecheck
npm run lint
npm run build
```

## Deploying to Vercel

1. Push to GitHub and import into **Vercel** (Next.js is auto-detected).
2. Optional environment variables (see `.env.example`):

| Variable | Description |
| :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Live canonical domain (no trailing slash) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification token |
| `GITHUB_TOKEN` | Read-only token enabling automatic sync of **private + public** project live site URLs (source code links are never displayed publicly) |

## Customization Files
- **All Projects (Private + Public, live links only):** [`src/data/projects.ts`](src/data/projects.ts) and [`src/lib/github.ts`](src/lib/github.ts)
- **Leadership & Divisions:** [`src/data/team.ts`](src/data/team.ts)
- **Contact Details & Social Channels:** [`src/lib/site-config.ts`](src/lib/site-config.ts)
