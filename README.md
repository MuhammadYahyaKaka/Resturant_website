# Zaiqa - Restaurant Website (Astro)

**Zaiqa** - "Karachi ka asli zaiqa". An original desi restaurant website built with
Astro and plain CSS. No copied brand, no trademark - Zaiqa is a made-up name for this project.

## Stack

- Astro 5 (static site, no backend)
- Plain CSS in `src/styles/global.css` - no Tailwind, no CSS framework
- Data files in plain JS (`src/data/`) - edit the menu in one place

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds static site into dist/
npm run preview    # preview the build
```

## Project structure

```
src/
  layouts/BaseLayout.astro   # <head>, SEO meta, header + footer wrapper
  components/                # Header, Footer, Hero, MenuCard, ReservationForm, ...
  data/                      # menu.js, blog.js, testimonials.js, gallery.js, faqs.js
  pages/                     # 27 page files = 27 routes (blog posts are individual files)
  styles/global.css
public/                      # favicon, robots.txt
```

## Pages (27)

Home, About, Our Story, Menu + 5 category pages (Starters, Main Course, BBQ,
Desserts, Drinks), Specials, Gallery, Reservation, Private Events, Catering,
Offers, Blog + 3 individual blog posts, Reviews, FAQ, Contact, Locations,
Careers, Privacy, Terms, 404.

## Honest limits - please read

- **No backend, no database.** This is a static front-end site.
- **Reservation / contact forms are front-end only.** They validate in the
  browser and show a success message - nothing is saved or emailed anywhere.
  For a real booking, visitors are told to call / WhatsApp.
- **No online payment.** Prices are shown for information; payment happens
  at the restaurant counter.
- Gallery uses styled colour-gradient placeholders instead of photos, so no
  image link can ever break. Replace them with real photos when available.

## Notes for whoever edits this next

- Menu prices live in `src/data/menu.js` only - pages update automatically.
- Blog posts are hand-written `.astro` files under `src/pages/blog/`, the
  listing cards come from `src/data/blog.js` (keep both in sync).
