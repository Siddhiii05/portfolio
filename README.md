# My Portfolio

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Edit content
Everything lives in `src/data.ts` (links, projects, skills, certifications, education). Content comes from the resume only; nothing is invented.
- **LeetCode:** set `links.leetcode` to show its card in Coding Profiles.
- **Resume:** replace `public/resume.pdf`. **Photo:** replace `public/portrait.jpg` and `public/portrait.webp` (4:5 ratio works best).
- **SEO:** edit `<title>` and meta tags in `index.html`; add your deployed URL to `og:url` / canonical once live.
- **Name:** intentionally not displayed anywhere on the site. Note the resume PDF itself contains it.

## Deploy
**Vercel:** push to GitHub → Import project → framework "Vite" → Deploy (build `npm run build`, output `dist`).
**Netlify:** build command `npm run build`, publish directory `dist`.
**GitHub Pages:** `npm run build`, publish `dist/` (set `base` in `vite.config.ts` if using a repo sub-path).

## Accessibility & performance
Semantic landmarks, skip link, visible focus, alt text, WebP portrait with JPEG fallback, `prefers-reduced-motion` respected.
=======

