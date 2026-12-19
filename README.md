# Ayesha Muneer — Portfolio

Personal portfolio built with React, Vite and Tailwind CSS.

Live: https://ayeshamuneer-portfolio.vercel.app/

## Run it locally

```bash
npm install
npm run dev
```

## Edit the content

All text, projects, experience and skills live in `src/data/content.js`.
To add a project, copy an existing entry and fill it in.

- A link left as `''` hides its button, so no button leads nowhere.
- Screenshots go in `public/projects/` and are listed in a project's `images` array.
  Featured projects without screenshots show a drawn cover instead.
- Your photo is `public/ayesha.jpg` (the version with the code veil).
- Project screenshots are listed as `{ src, caption }` in each project's `images` array.

## Deploy

`vercel.json` tells Vercel to build with Vite (`npm run build`, output `dist`),
so pushing to the `main` branch of the GitHub repo redeploys the live site.
