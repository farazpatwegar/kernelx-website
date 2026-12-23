# KernelX OS website

Official website for [KernelX OS](https://github.com/farazpatwegar/KernalX), a lightweight Debian 13 desktop
for ARM64. Built with Next.js 14 (App Router), TypeScript and Tailwind CSS, and exported as a static site.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build

```bash
npm run build        # static files in ./out
npx serve out
```

## Edit content

All copy, commands, screenshots, environments and doc links live in `src/data/site.ts`.
Sections are in `src/components/`. Brand colors are in `tailwind.config.ts`
(graphite `#14171d`, volt `#c6f24e`), matching the OS identity.

Update `site.url` in `src/data/site.ts` to the final domain before deploying.

## Deploy

- **GitHub Pages:** publish `out/`. If the site lives at `username.github.io/KernalX`, set
  `basePath: "/KernalX"` in `next.config.mjs` first.
- **Vercel / Netlify / Cloudflare Pages:** import the repo (static export is configured).

## Assets

The logo, wordmark, environment icons and screenshots come from the KernelX OS repository (MIT licensed).
