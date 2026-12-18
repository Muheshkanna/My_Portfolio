# Muhesh Kanna — Portfolio

Vite + React + TypeScript + Tailwind. A profile switcher (ML engineer / Software developer) that changes the whole design: ML is a dark research-lab look with a live embedding-space hero; Software developer is a bold light product-builder look with browser-window project cards. It also reorders projects, swaps skills and the resume download.

## Edit
- **All text, links, projects, skills:** `src/content.ts`
- **Layout:** `src/pages/Index.tsx`
- **Colors and fonts per profile:** the `[data-theme="ml"]` and `[data-theme="sde"]` blocks in `src/index.css`
- **Resumes:** replace the PDFs in `public/` (keep the same file names, or update `src/content.ts`)
- Share a targeted link: `https://muheshkanna30.vercel.app/?role=ml` or `?role=sde`

## Run
```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # outputs dist/
```

## Deploy (Vercel)
Push to GitHub, import the repo in Vercel (framework: Vite). No settings needed.
