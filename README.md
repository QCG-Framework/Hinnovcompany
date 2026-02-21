# H INNOV LLC Holding Site

Minimal, premium one-page holding website built with Next.js App Router, TypeScript, and Tailwind.

## Getting started

```bash
npm install
```

```bash
npm run dev
```

Open `http://localhost:3000`.

## Build & run

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Create a new Vercel project and import the repo.
3. Use the defaults (Next.js auto-detected).
4. Optional: set `NEXT_PUBLIC_SITE_URL` to your production domain for sitemap/metadata.

## Content updates

- Portfolio links: update the `href` in `src/components/Card.tsx` or pass a custom `href`
  from `src/app/page.tsx`.
- Contact email: update the email string in `src/app/page.tsx` and the `CopyButton` value.

## Structure

- `src/app/page.tsx` – landing page layout and content
- `src/components` – Navbar, Section, Card, Footer, UI helpers
- `src/app/sitemap.ts` and `src/app/robots.ts` – SEO basics
