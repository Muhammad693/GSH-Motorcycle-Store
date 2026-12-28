# GSH store

React 19, Vite, Tailwind CSS 4 and Framer Motion.

    npm install
    npm run dev            # local development
    npm run build          # dist/         clean URLs (/bikes/gs-150)
    npm run build:static   # dist-static/  hash URLs, works in any folder on any host

`npm run build` needs the host to send unknown paths to `index.html`. `public/_redirects` (Netlify, Cloudflare Pages) and `vercel.json` already do this.

## What to edit

| File | Holds |
| --- | --- |
| `src/data/catalogue.js` | Products, prices, categories, bikes, fitment (`fits`), bike hotspots |
| `src/data/site.js` | Contact details, social links, announcements, hero slides, sample-data notice |
| `src/pages/Support.jsx` | FAQs, shipping and returns text |
| `src/index.css` | Colours, type and button styles |
| `public/images/` | `<name>-<width>.webp`. Product shots need 360 and 720; scenes 800, 1280 and 2048; banners 800 and 1280; portraits 480 and 832 |

## Before launch

1. Replace the sample products, prices, badges and fitment, then set `sampleCatalogue: false` in `site.js`.
2. Replace the AI-generated photos, above all the two bikes and the products, with real ones.
3. Fill in contact details and social links in `site.js`.
4. Write the shipping and returns terms.
5. Connect a payment provider at the "Check out" button in `src/components/Panels.jsx`.

`rating` is `null` on every product. Set it to `{ average, count }` once real reviews exist and it appears on the cards.
