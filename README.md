# Rupal Technologies Limited — Corporate Website

Official marketing and corporate website for **Rupal Technologies Limited**, built with **Next.js (App Router, TypeScript, Tailwind CSS v4)**, sculpted shadow elevation (zero borders), dual Light/Dark mode, live GitHub portfolio syncing, and comprehensive technical SEO.

## Brand System
- **Strict 65 / 25 / 10 Palette:** Premium White `#FFFFFF`, Deep Black `#0B0B0B`, Crimson Red `#B3001B` (and close monochrome/crimson tonal relatives only)
- **Light & Dark Mode:** Native `color-scheme` + FOUC-free inline script + accessible header toggle switch (`localStorage` + cross-tab synced)
- **Founder & CEO:** Yisau David Oreoluwa ([GitHub](https://github.com/yisaudavidoreoluwa))
- **Taglines:** *Building Tomorrow. Today.* · *Technology without boundaries.* · *Engineering the Future.*

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

### Quality Checks
```bash
npm run typecheck
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in **Vercel** (Next.js is auto-detected).
3. Configure environment variables (see `.env.example`):

| Variable | Required | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Live canonical URL (e.g. `https://rupaltechnologies.com`, no trailing slash) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | Google Search Console verification meta token |
| `GITHUB_TOKEN` | Optional | Raises GitHub REST API rate limits for live repository syncing |
| `RESEND_API_KEY` | Option A | Recommended email provider for Vercel (`POST /api/contact`) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Option B | SMTP credentials (Nodemailer fallback) |
| `CONTACT_FROM_EMAIL` | Recommended | Verified sender identity |
| `CONTACT_TO_EMAIL` | Optional | Destination mailbox (defaults to `info@rupaltechnologies.com`) |

## Launch Customization Checklist

- **GitHub Projects:** Synced automatically from `github.com/yisaudavidoreoluwa` via [`src/lib/github.ts`](src/lib/github.ts), with rich showcase descriptions in [`src/data/projects.ts`](src/data/projects.ts).
- **Team Carousel:** Update member names, bios, and portrait paths in [`src/data/team.ts`](src/data/team.ts).
- **Client Reviews:** Add signed public names and company names directly in [`src/data/reviews.ts`](src/data/reviews.ts) as reviews come in via `/contact?service=client-review`.
- **Contact & Social Channels:** Edit [`src/lib/site-config.ts`](src/lib/site-config.ts) when new social pages or a street address are ready.
