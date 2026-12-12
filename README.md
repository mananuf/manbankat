# manbankat

Personal portfolio + résumé of **Bankat Mananaf Tokkes**, Backend & Protocol Engineer diversifying into AI & ML.

Live: https://manbankat.onrender.com

## Stack
Next.js 16 (static export) · React 19 · Tailwind v4 · shadcn/ui · Motion.
Based on [dillionverma/portfolio](https://github.com/dillionverma/portfolio) (MIT).

## Editing content
Everything lives in **`src/data/resume.tsx`**. The home page and the printable `/cv`
page both render from it, so update it once and both follow.

## Develop
```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static site → ./out
```

## CV / PDF
Open `/cv` and click **Download PDF** (browser print → Save as PDF). The print
stylesheet produces a clean A4 document.

## Deploy (Render)
Static Site. Build command `npx --yes pnpm@9.15.1 install --frozen-lockfile && npx --yes pnpm@9.15.1 build`,
publish directory `out` (see `render.yaml`).

## Social / favicon images
`src/app/icon.png`, `apple-icon.png` and `opengraph-image.png` are static PNGs (static
export + Render need real `.png` extensions to serve the correct content type). If you
change your name, headline or avatar, regenerate the preview card.
