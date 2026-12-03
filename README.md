# Moetaz Abdallah — Portfolio
Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion. EN/FR/AR (RTL) · 5 themes · live GitHub repos.

## Local dev
```
npm install
npm run dev
```
Copy `.env.example` to `.env.local` if you want to configure the canonical site URL, Formspree endpoint, or optional social profiles. A `NEXT_PUBLIC_GITHUB_TOKEN` is sent to the browser; never put a private or write-enabled token in that variable.

## Deploy (Vercel)
Push to GitHub → vercel.com/new → import → set `NEXT_PUBLIC_SITE_URL` and any optional integration URLs → Deploy.

## Customize
Content & translations: `lib/data.ts`. Theme colors: `app/globals.css`. Sections: `components/Site.tsx`. Profile photo: `components/profile.jpg`. CV files: `public/cv/`.

## Added
- Set `NEXT_PUBLIC_SITE_URL` to the canonical production URL for OpenGraph metadata, `sitemap.xml`, and `robots.txt`.
- Both English and French CVs are available from the hero buttons and served from `public/cv/`.
- Contact form posts to Formspree (`NEXT_PUBLIC_FORMSPREE_URL`).
- Optional Substack, YouTube, and X links appear when their `NEXT_PUBLIC_*_URL` values are set to HTTPS profile URLs.
- Vercel Analytics is included; enable Web Analytics in the Vercel project to view traffic.
- Project README previews render Markdown without allowing embedded HTML or loading remote README images.
- Prospera and Recouvra Plus case studies are linked from project cards. Add verified outcome metrics to their content when available.
