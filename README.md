# One West Kitchen — website

Cinematic restaurant site for **One West Kitchen**, 501 W First St, downtown Reno (Riverwalk District).
Built by [Nexora Digital](https://www.nexoradigital.live).

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Motion for React · Lenis · Embla Carousel · Lucide icons · Vercel Analytics

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Deploy (GitHub → Vercel)

```bash
git init && git add . && git commit -m "One West Kitchen website"
git branch -M main
git remote add origin https://github.com/<your-account>/onewestkitchen.git
git push -u origin main
```

Then in Vercel: **Add New → Project → import `onewestkitchen`** (framework auto-detects as Next.js).
Add the environment variables from `.env.example` (at minimum `NEXT_PUBLIC_SITE_URL` once the domain is known).

## Editing content (no code changes)

| What | File |
| --- | --- |
| Menu items, prices, photos, badges, sold-out | `data/menu.json` |
| Address, phone, hours, holiday hours, links, announcement bar, price note | `data/restaurant.json` |
| Hero slides (words, headlines, colors, images) | `data/hero-slides.json` |
| Signature dishes section | `data/signature.json` |
| Chef / Our Story copy (draft — have Walter review) | `data/story.json` |
| Gallery photos & videos | `data/gallery.json` + files in `public/gallery`, `public/videos` |
| Verified customer reviews (only real ones, with permission) | `data/reviews.json` |

- `price: null` hides a price. `settings.showPrices: false` hides every price site-wide.
- `available: false` shows a **Sold Out** overlay.
- Holiday hours only affect the live open/closed badge when `"confirmed": true`.

### Owner dashboard (`/admin`)

Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` (e.g. `openssl rand -hex 32`) in Vercel. The dashboard is protected by middleware **and** a server-side check, uses an HTTP-only signed cookie, and is `noindex`.
It edits menu items, prices, sold-out, specials, hours, holiday hours, announcement and links, then exports `menu.json` / `restaurant.json`. Upload those to `data/` on GitHub and Vercel redeploys.
(Vercel's filesystem is read-only, so instant publishing needs a database — Supabase is the planned next step.)

### Live Google reviews

Set `GOOGLE_PLACES_API_KEY` + `GOOGLE_PLACE_ID` to pull reviews from the official Places API (cached 6 h). Without them the section shows the rating and links to Google/Yelp. No reviews are ever generated.

## Ordering

All order buttons go to the DoorDash pickup page (`links.order`). The menu's "order list" is a **demo** planner stored in the visitor's browser — it never submits orders or collects payment.
`lib/ordering.ts` is the seam for future direct ordering (Stripe Checkout + kitchen notifications) once the restaurant approves it.

**QR menu:** point a QR code at `https://<domain>/menu` (works on any phone; categories deep-link, e.g. `/menu#burgers`).

## Before launch — needs restaurant approval

- [ ] Prices — taken from the DoorDash pickup menu (Dec 2026). The in-store board may differ.
- [ ] Items without a confirmed price: Chicken Philly, Thai Chili Wings, French Fries, Flan, Iced Tea.
- [ ] Descriptions for JJ's Chicken Sando, BLT and Shrimp Alfredo.
- [ ] Confirm descriptions written from the kitchen photos (Dec 2026): French Dip, Reuben, Wally's Sando, Blackened Chicken, Penne, Fiesta Salad.
- [ ] Gallery: is the chicken saltado on the menu (or a special)? Who is in the storefront selfie (`storefront-open.webp`)? Confirm we can feature him.
- [ ] Google rating (4.8 / 31) — then set `ratings.google.verified: true` to publish it in structured data.
- [ ] `data/story.json` — chef story draft.
- [ ] Weekly special (Italian Sandwich Combo $16 + tax) — still current?
- [ ] Hero photos for Saltado, Burger, Philly, Alfredo and Loaded fries are styled commercial images; swap for kitchen photos when available.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the final domain; submit `/sitemap.xml` in Google Search Console.

## Structure

```
app/            pages (home, menu, about, gallery, contact, privacy, accessibility, admin) + sitemap/robots
components/     CinematicHero, FloatingIngredients, SignatureDishes, InteractiveMenu, MenuCard, ChefStory,
                FoodGallery, Reviews, LocationHours, FinalCTA, Navbar, MobileOrderBar, LoadingScreen, Footer …
data/           all editable content (JSON)
lib/            data access, business hours (Pacific Time), ordering, structured data, admin auth
public/         branding, hero cutouts, menu photos, gallery, videos, og.jpg
```

Accessibility: keyboard navigable, skip link, focus styles, alt text, pausable hero slideshow; `prefers-reduced-motion` turns off the intro, smooth scrolling, parallax and autoplay.
