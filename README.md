# HOWL — concept audio store

A fictional headphone/earbud/speaker store, designed and built as a portfolio project.
Layout inspired by a teardown of a leading audio e-commerce site; brand, products, copy and design are original.

**Stack:** Next.js (App Router) · TypeScript · plain CSS · next/image · statically generated

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy to Vercel
1. Create a new GitHub repo and push this folder:
   ```bash
   git init && git add . && git commit -m "HOWL concept store"
   git branch -M main
   git remote add origin https://github.com/<you>/howl-store.git
   git push -u origin main
   ```
2. Go to vercel.com → **Add New → Project** → import the repo.
3. Framework preset: **Next.js** (auto-detected). No env vars needed. Click **Deploy**.

Or with the CLI: `npm i -g vercel && vercel --prod`

## Structure
- `lib/products.ts` — all 12 products and categories (add a product = add one object)
- `app/page.tsx` — homepage
- `app/collections/[slug]` — collection pages (all, headphones, earbuds, gaming, speakers, sale)
- `app/products/[slug]` — product detail pages
- `app/process` — the case study page (research → brand → sitemap → wireframes → system → build)
- `components/` — header + mega menu + search, cart drawer, product card, buy box, wireframes

## Credits
Photography from Unsplash (unsplash.com, Unsplash License). Brand logos visible in source photos were removed or the photos excluded.
Fonts: Big Shoulders Display, Instrument Sans (SIL OFL, via Fontsource).
