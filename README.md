# Rizwan Qureshi — Developer Portfolio

Modern, interactive 3D developer portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber. Ready to deploy on Vercel with zero configuration.

## Quick start

```bash
# install dependencies
npm install

# run locally
npm run dev

# build for production
npm run build
```

## Structure

- `src/data/portfolio.ts` — all personal/resume data (edit here to update your portfolio)
- `src/app/layout.tsx` — root layout, SEO metadata, theme provider
- `src/app/page.tsx` — main page composing all sections
- `src/components/` — UI primitives, nav, theme toggle, 3D hero canvas, sections
- `public/` — static assets (drop your resume PDF here as `resume.pdf`)

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Import the repo in Vercel (it detects Next.js automatically — zero config).
3. Deploy.

## Customize

Edit `src/data/portfolio.ts` to update your bio, skills, experience, education, projects, and social links. Any `liveUrl` or `githubUrl` left as `""` will hide that button automatically.
