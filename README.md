# AK Jewellery website

A bilingual (English and Tamil) website for a Tamil Nadu jeweller. Customers browse the catalogue and then enquire on WhatsApp, request a callback or book a showroom visit. There is no online payment, but the enquiry list is shaped so a checkout can be added later.

Built with React 19, Vite, Tailwind CSS 4, React Router 7, GSAP + ScrollTrigger (homepage storytelling), Lenis (smooth wheel scrolling), Motion (component animation), Zustand, React Hook Form and Zod.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # writes dist/ (also regenerates public/sitemap.xml and robots.txt)
npm run preview    # serves the production build locally
```

Node 20 or newer is required.

## Before going live

Everything business-specific comes from environment variables. Copy `.env.example` to `.env` and fill it in.

| Variable | What it controls |
| --- | --- |
| `VITE_BRAND_NAME`, `VITE_BRAND_SHORT_NAME`, `VITE_BRAND_NAME_TA`, `VITE_BRAND_TAGLINE` | Brand name in English and Tamil, and the tagline shown with the logo ("We do our best for your trust"). |
| `VITE_SITE_URL` | Canonical URLs, Open Graph, sitemap. |
| `VITE_WHATSAPP_NUMBER` | Every WhatsApp link. Digits only, with country code (`919876543210`). |
| `VITE_BUSINESS_PHONE`, `VITE_BUSINESS_EMAIL`, `VITE_ADDRESS_*` | Header, footer, contact page, showroom section. |
| `VITE_MAP_EMBED_URL`, `VITE_MAP_LAT`, `VITE_MAP_LNG` | Google Maps embed and the directions link. Paste either the embed link or the whole `<iframe>` snippet from Google Maps > Share > Embed a map. Without it a marked placeholder is shown. |
| `VITE_INSTAGRAM_URL` and the other social URLs | Social icons. Empty values hide the icon. |
| `VITE_BUSINESS_DETAILS_VERIFIED` | Set to `true` only when the address, phone and hours are real. This turns on `JewelryStore` structured data. |
| `VITE_CLAIM_BIS_HALLMARK`, `VITE_CLAIM_TRANSPARENT_PRICING`, `VITE_CLAIM_QUALITY_ASSURANCE` | Trust claims shown across the site. Set any to `false` if it does not apply. |
| `VITE_SHOW_SAMPLE_NOTICE` | "Sample data" notices. Turn off once the real catalogue is connected. |
| `VITE_API_BASE_URL` | Where forms are sent (see below). |

Opening hours are in `src/constants/business.js`.

Still to do before launch:

- Replace the sample products in `src/data/products.js` with real pieces, weights and codes.
- Replace the four sample testimonials in `src/data/story.js` with real reviews (with permission), or remove them. They are labelled "Sample review" on the page until then.
- Replace the placeholder photography (see Images).
- Have the privacy policy and terms (`src/i18n/locales/*.js`, `legal`) reviewed by a legal adviser. The pages show a "template" note until you remove `legal.draftNote`.

## Brand and design

- **Logo:** `public/brand/` holds files cut from the client's logo artwork: `mark.png` (crown and "ak" monogram, for light backgrounds), `mark-light.png` (ivory monogram, for dark backgrounds), `logo.png` and `logo-white.jpg` (full lockup with tagline), and the favicon and home-screen icons. They were made from a 447 px image. Ask the designer for an SVG or a 2000 px PNG and regenerate them for sharper results on large screens. Paths and sizes are set in `BRAND.logo` in `src/constants/business.js`.
- **Typefaces:** Bodoni Moda for headings and Jost for text, with Noto Serif Tamil and Anek Tamil for Tamil. They are loaded from Google Fonts in `index.html`.
- **Colour:** the maroon family follows the logo's red-brown, with 22K gold and sterling silver accents. Tokens are in `src/styles/index.css` (`@theme`) and mirrored in `src/constants/theme.js`. Gold buttons (`btn-gold`), metallic type (`text-metal-gold`), the gold rule (`rule-gold`) and the gold and silver gradients (`bg-gold-metal`, `bg-silver-metal`) are utilities in the same file.

## How pricing is shown

The site never shows a live gold rate or a final price it cannot guarantee.

- 22K gold pieces have `price: null` and show "Enquire for price". The product page explains each part of the price (metal at the day's rate, making charges, stones, GST) without inventing figures.
- Diamond and silver pieces can carry an indicative price, which is always labelled "Indicative price".
- Product structured data omits `offers` for the same reason.

When a backend can supply real figures, pass them to `PriceBreakdown` as `breakdown={{ metal, making, stones, gst }}`.

## Connecting a backend

- **Products:** `src/services/productService.js` is the only place that reads `src/data/products.js`. Every function already returns a Promise, so you can swap the bodies for `fetch` calls that return the same shapes. Filters live in the URL (`?category=gold,temple&purity=22K&sort=newest`), and `serializeFilters` in `src/utils/filters.js` produces query strings an API can accept.
- **Forms:** contact, callback and appointment submissions go through `src/services/enquiryService.js`. With `VITE_API_BASE_URL` set they are POSTed as JSON to `${VITE_API_BASE_URL}/enquiries`. Without it they are simulated in the browser and nothing is sent.
- **Enquiry list:** `src/store/useEnquiryStore.js` keeps `{ id, qty, addedAt }` items, ready to back a cart.

## Languages

Strings are in `src/i18n/locales/en.js` and `ta.js`, which have identical keys. Data that needs both languages (product names, categories, collections, story content) uses `{ en, ta }` objects and is read with `l(value)`. Sample product descriptions are English only; add `{ en, ta }` and they will switch automatically. The chosen language is saved in the browser and sets `<html lang>`, which also switches typography to the Noto Tamil fonts.

## Homepage storytelling

The homepage tells its story in seven chapters (`src/components/home/`):

1. Hero
2. Tamil heritage
3. Craftsmanship (sticky image sequence)
4. Collections (horizontal scroll on desktop)
5. Bridal (arch mask reveal)
6. Tradition and modernity (scroll-controlled wipe)
7. Closing (logo draw-in)

Product sections sit between the chapters.

- GSAP drives scroll-linked animation only. Motion drives components (menus, modals, toasts). They never animate the same element.
- Pinned and horizontal effects run only on wide screens with motion allowed (`MQ.desktopMotion` in `src/constants/theme.js`). Phones get simpler versions.
- With "reduce motion" switched on, Lenis is not started, nothing is pinned, and every chapter renders as a complete static layout.
- GSAP is loaded only by the homepage chunk. Other pages never download it.

## Images

Photography is served from the Unsplash CDN with automatic AVIF/WebP and responsive `srcset`. Every image is registered in `src/data/images.js` with alt text and the photographer's name (`credit`). These are placeholders under the Unsplash License. Replace them with the business's own photographs, especially product shots, which must show the actual piece. Image URLs are built in `src/utils/image.js`.

The business's own photos are served from `public/images` as pre-sized WebP files. The showroom photo is set up this way: `public/images/showroom-640.webp` up to `showroom-1448.webp`, registered in `src/data/images.js` with `id: '/images/showroom-{w}.webp'` and `widths: [640, 960, 1280, 1448]`. Add other photos the same way (one file per width, the `{w}` template as the id) and every component that uses the entry gets them responsively.

The hero image is preloaded from `index.html`. If you change the hero photo, update the id there too.

## Project structure

```
src/
  components/
    common/     Logo, SectionHeading, WhatsAppButton, WishlistButton, ShowroomDetails, ...
    home/       homepage chapters and sections
    jewellery/  ProductCard, ProductGallery, ProductFilters, forms, QuickViewModal, ...
    layout/     Layout, Header, Footer, MobileMenu, SearchOverlay, EnquiryDrawer
    ui/         Img, Modal, Drawer, Field, Accordion, Skeleton, Toaster
  constants/    business details, routes, navigation, catalogue options, theme
  data/         sample catalogue, categories, collections, story content, image registry
  hooks/        SEO, product loading, focus trap, scroll lock, media queries
  i18n/         translation setup and dictionaries
  lib/          GSAP and Lenis setup
  pages/        one file per route, each loaded on demand
  routes/       router definition
  services/     product and enquiry data access
  store/        Zustand stores (language, wishlist, enquiry list, toasts, UI)
  utils/        formatting, filters, SEO schema, validation, WhatsApp links
scripts/        sitemap generator (runs before every build)
```

## Deployment

The site is a static single-page app: deploy `dist/`. `vercel.json` (Vercel) and `public/_redirects` (Netlify) send every path to `index.html` so deep links work. Other hosts need the same fallback rule.
