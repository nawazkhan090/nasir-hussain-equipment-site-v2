# Nasir Hussain Equipment Trading LLC — Website

A multi-page, animated React site generated from your company profile PDF:
Home, Categories overview, individual Category pages (with every brand
listed under it), About, and Contact.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

To build a production version:

```bash
npm run build
npm run preview
```

## Adding real product / brand photos

I did not pull photos from brand websites — that's copyrighted material and
isn't something I can copy into a commercial site for you. Instead, every
brand card currently shows a generated icon placeholder.

**To swap in a real photo, just drop the image file in the right spot — no
code changes needed:**

```
public/images/brands/<category-id>/<brand-slug>.jpg
```

- `<category-id>` — the category's URL slug, e.g. `iron-mongery`, `fasteners`,
  `power-tools` (see the full list in `src/data/catalog.js`).
- `<brand-slug>` — the brand name, lowercased, spaces replaced with dashes,
  e.g. `Assa Abloy` → `assa-abloy`.

Example: a real photo for Hilti under Fasteners goes at
`public/images/brands/fasteners/hilti.jpg`. The moment that file exists,
the site shows it instead of the placeholder icon automatically.

You can get real, cleared-to-use images two ways:
1. **Official brand assets** — most of these brands (Hilti, Bosch, Fischer,
   Hafele, Makita, etc.) offer a distributor/dealer media kit. As a listed
   distributor you can usually request one directly from their marketing team.
2. **Your own photography** — product shots you take yourself of stock in
   your warehouse/showroom.

## Structure

```
src/
  data/catalog.js       — all 16 categories + brands, sourced from the PDF
  components/           — Navbar, Footer, Hero, CategoryCard, MediaFrame, etc.
  pages/                — Home, Categories, CategoryDetail, About, Contact
public/images/brands/   — drop real photos here (see above)
```

## Notes

- Fully responsive, animated with Framer Motion (page transitions, scroll
  reveals, hover states), built with Tailwind CSS.
- Contact form opens the visitor's email client addressed to
  sales@nhetrading.com — no backend required. Swap in a real form
  endpoint (Formspree, your own API, etc.) in `src/pages/Contact.jsx`
  if you want submissions collected automatically.

## Update: real photos + new features added

- 104 real brand/product photos (from your uploaded archive) are now placed
  in `public/images/brands/<category>/<brand-slug>.jpg` and show automatically
  on every category page, standardized to a clean white-background product-shot
  look. One brand (Grohe) had no source photo in a couple of categories — check
  those cards and swap in a photo the same way if you want to fill remaining gaps.
- Brand cards now have hover zoom, a "View details" overlay, a short
  description (from the PDF where available, otherwise a sensible default),
  and both a call and WhatsApp quote-request link.
- **WhatsApp button** — fixed bottom-right on every page, opens a chat to
  +971 52 104 2736 with a pre-filled message.
- **NHE Assistant chat widget** — fixed bottom-left. This is a lightweight,
  fully client-side assistant that answers from your catalog data (brands,
  categories, contact info) — no API key or backend needed, works immediately.
  If you want it upgraded to a true LLM-powered assistant later, that needs a
  backend endpoint to keep any API key private (never put an AI provider key
  directly in frontend code).

## Update: multi-photo galleries

Each brand card now shows up to 4 real photos (all usable images from your
archive, not just one) in a small gallery with left/right arrows and dot
indicators on hover. Counts per brand live in `src/data/imageManifest.js`
(auto-generated); actual files are at
`public/images/brands/<category>/<brand-slug>-<n>.jpg`.

220 total photos are now on the site, covering all 104 brands.
