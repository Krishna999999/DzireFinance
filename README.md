# Dzire Finance

A premium, single-page React + Vite website for **Dzire Finance**, a car loan/finance company in Ankleshwar, Gujarat. Built with no UI framework dependency (zero extra runtime packages beyond React itself), so it installs fast and has very little that can break.

Live sections: sticky navbar · hero · why-us features · live EMI calculator · searchable/filterable car inventory (35 models across 6 brands) · testimonials carousel · FAQ accordion · contact form + map · footer · floating WhatsApp button.

---

## 1. Folder structure

```
dzire-finance/
├── index.html                 # SEO meta, Open Graph, JSON-LD, font links
├── package.json
├── vite.config.js
├── netlify.toml                # Netlify build settings
├── vercel.json                 # Vercel build settings
├── public/
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── icon-192.png / icon-512.png
│   ├── og-image.png            # social share preview (1200x630)
│   ├── site.webmanifest
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/cars/README.md   # drop real car photos here (optional)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css                # design tokens, buttons, glass panels, utilities
    ├── data/
    │   └── carsData.js          # all 35 car listings (brand, model, price, fuel, year)
    ├── hooks/
    │   └── useReveal.js         # scroll-reveal IntersectionObserver hook
    ├── utils/
    │   └── helpers.js           # EMI formula, INR formatting, WhatsApp/tel link builders
    └── components/
        ├── Navbar.jsx / .css
        ├── Hero.jsx / .css
        ├── Features.jsx / .css
        ├── EMICalculator.jsx / .css
        ├── CarsListing.jsx / .css
        ├── CarCard.jsx / .css
        ├── CarImage.jsx / .css   # brand-themed placeholder + safe image fallback
        ├── Testimonials.jsx / .css
        ├── FAQ.jsx / .css
        ├── Contact.jsx / .css
        ├── Footer.jsx / .css
        ├── WhatsAppFloat.jsx / .css
        └── icons.jsx              # all icons as inline SVG (no icon-package dependency)
```

## 2. Installation

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build       # outputs to /dist
npm run preview     # serve the production build locally to sanity-check it
```

Requires Node 18+ (Node 20 recommended).

## 3. Deployment

**Vercel** — push to a Git repo, import it in Vercel, leave the defaults (`vercel.json` already sets the framework to Vite, build command `npm run build`, output `dist`). No environment variables needed.

**Netlify** — same idea: connect the repo, Netlify reads `netlify.toml` automatically (build command `npm run build`, publish directory `dist`).

**GitHub** — `git init && git add . && git commit -m "Initial commit"`, then push to a new repo. `.gitignore` already excludes `node_modules` and `dist`.

Before going live, update the placeholder domain `https://www.dzirefinance.in` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` to the real production domain.

## 4. Replacing the placeholder car images

Every car currently renders an intentional gradient + silhouette placeholder, tinted per brand — there are **no external/broken image URLs anywhere in the project**. To use real photos:

1. Drop an image into `public/images/cars/`, e.g. `swift.jpg`.
2. In `src/data/carsData.js`, set that car's `image` field to `/images/cars/swift.jpg`.
3. Reload. `CarImage.jsx` lazy-loads it and automatically falls back to the placeholder design again if the file is ever missing or fails to load — no code changes needed.

## 5. Editable content

- **Cars / prices / brands:** `src/data/carsData.js`
- **Company phone, WhatsApp, address, socials:** `src/utils/helpers.js` (`COMPANY` object) — this single object feeds the navbar, hero, contact section, footer, and floating WhatsApp button, so updating it here updates the whole site.
- **Testimonials:** `src/components/Testimonials.jsx`
- **FAQ:** `src/components/FAQ.jsx`
- **Interest rate / EMI slider ranges:** top of `src/components/EMICalculator.jsx`
- **Colors, fonts, spacing tokens:** `:root` block at the top of `src/index.css`

## 6. Audit notes — what was checked and fixed

The project that was already in this workspace was reviewed file-by-file rather than rebuilt from scratch, since a rebuild would have thrown away a lot of already-correct, well-structured work. Specifically checked:

- **Syntax** — every `.jsx`/`.js` file was parsed with the TypeScript compiler (`transpileModule`) to catch any malformed JSX/JS. Result: zero syntax errors.
- **Imports/exports** — every `import { X } from './Y'` was cross-checked against the actual exports of `Y`. Result: every import resolves; no missing or duplicate exports.
- **CSS** — brace-balance checked across every stylesheet, and every `className` used in JSX was cross-referenced against defined CSS selectors. Result: no broken/missing styles; a few intentionally-plain wrapper `<div>`s (e.g. `.hero-copy`, `.footer-brand`) have no rules of their own because they're grid/flex children that don't need any — confirmed this is by design, not an oversight.
- **Images** — confirmed there isn't a single hot-linked or Wikipedia-style external image URL anywhere. The car grid uses `CarImage.jsx`, which shows a brand-tinted gradient placeholder and gracefully swaps in a real photo (with `onError` fallback) the moment one is added.
- **EMI math** — verified the reducing-balance amortization formula in `helpers.js` against the standard EMI formula.
- **Responsiveness** — every section has explicit breakpoints (980px / 768px / 640px / 560px / 480px as appropriate) and was checked for layout at each tier; the car grid goes 3 → 2 → 1 columns, the navbar collapses to a slide-down mobile menu, and the brand filter chips become a horizontal scroll strip on small screens.
- **Accessibility/SEO** — `aria-label`s on icon-only buttons, `:focus-visible` outlines, `prefers-reduced-motion` support, semantic landmarks, descriptive meta tags, and JSON-LD `FinancialService` structured data were all already present and correct.

**What I actually added** (genuine gaps, not invented fixes): a generated branded Open Graph/Twitter share image (`og-image.png`), `apple-touch-icon.png` + manifest icons, `site.webmanifest`, `robots.txt`, `sitemap.xml`, `theme-color` meta tag, and explicit `netlify.toml` / `vercel.json` build configs.

One limitation worth flagging: this sandbox has no outbound network access, so `npm install` / `npm run build` could not be executed end-to-end here to get a literal "build succeeded" log. Static verification (syntax parsing, import resolution, JSON/XML validation) was used instead. I'd still recommend running `npm install && npm run build` yourself once before deploying, as a final sanity check — it should complete cleanly given the above.
