# Ren — Developer Portfolio

Personal portfolio built with **Astro**, **Tailwind CSS v4**, and **self-hosted Fontsource fonts**, configured for static deployment on **Netlify**.

## Features

- Dark refined developer design with crisp charcoal surfaces and monospace metadata
- Featured **Serein** open-source section with all 7 merged upstream pull requests
- Curated Top 5 lineup with category filters (`All`, `Open Source`, `Systems / CLI`, `Full-Stack`, `Frontend`):
  - **ViceVerse-cz/Serein** (7 merged PRs)
  - **SecretScan** (Go CLI secret scanner)
  - **PesenWA** (Next.js 15 WhatsApp catalog for Yogyakarta UMKM)
  - **EventHub** (PHP 8.2 MVC + JWT + Vite / Web Components)
  - **AniVault** (Live Netlify demo)
- Custom SVG/CSS architectural previews (zero broken placeholder images)
- Progressive-enhancement **Netlify Contact Form** with honeypot spam protection
- Custom `404` page, security headers, and immutable caching for `/_astro/*`

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production output:

```bash
npm run build
npm run preview
```

## Customization

Edit two files to update all personal info and project entries:

- `src/data/site.ts` — Name, headline, bio, stack groups, GitHub/Discord links, and optional `email` / `linkedinUrl` fields
- `src/data/projects.ts` — Portfolio cards and merged PR ledger

## Deploy to Netlify

1. Push this directory to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project** and connect the repository.
   - Build settings are automatically read from `netlify.toml` (`npm run build` → `dist`).
3. **Enable Netlify Forms:** go to **Forms → Enable form detection** in your Netlify project dashboard, then trigger a redeploy so the `contact` form is registered.
4. Optionally add email/Slack/webhook notifications under **Forms → Submission notifications**.
