# 玉堂 · YÙ TÁNG — Imperial Chinese Fine Dining

A luxury, Michelin-spirited website for an imaginary imperial Chinese fine-dining
house in Mayfair. Built to feel like a luxury *brand*, not a restaurant — in the
register of Aman, The Peninsula and high-end editorial fashion.

> *"This is not a restaurant. This feels like a luxury brand. I want to book a table immediately."*

## Design language

| Token | Use |
| --- | --- |
| Black lacquer `#0a0a0b` | Base canvas |
| Deep emerald `#0c2a23` | Atmospheric depth, gradients |
| Antique gold `#c5a572` | Accents, CTAs, type highlights |
| Jade `#6f9e8f` | Secondary detail, pairings |
| Bone `#efe7d8` | Primary text |

- **Display type:** Cormorant Garamond (the free luxury alternative to Canela)
- **Body type:** Inter
- Architectural minimalism, editorial storytelling, cinematic photography.
- No red-restaurant clichés, no dragons, no cheap gold gradients.

## Experience

- **Cinematic loader** with imperial mark and progress.
- **Split-screen hero** — massive editorial type + cinematic tea-pour video, dual CTAs.
- **Smooth scroll** (Lenis) + **GSAP/ScrollTrigger** parallax, text reveals, counters.
- **Section 01 · Heritage** — giant editorial vertical timeline, parallax museum imagery.
- **Section 02 · Signature Cuisine** — accordion dishes with a floating cinematic
  image that tracks the cursor.
- **Section 03 · The Experience** — draggable horizontal architecture gallery.
- **Section 04 · The Chef** — Vogue-meets-Michelin editorial layout + animated quote.
- **Menu** — interactive, filterable tasting library with dish photography & wine pairings.
- **Section 05 · Private Dining** — cinematic parallax + glass inquiry form.
- **Section 06 · Recognition** — animated counters, editorial accolades (no logo wall).
- **Reservation** — glassmorphism modal with date/time, guest stepper, preferences.
- Fully responsive, mobile-first, reduced-motion aware, SEO + structured data.

## Run

It is a static site — no build step. Open `index.html`, or serve locally:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

External dependencies (loaded via CDN at runtime): Google Fonts, GSAP +
ScrollTrigger, Lenis, and Unsplash photography. An internet connection is needed
for the full cinematic presentation.

## Structure

```
index.html      All sections + reservation modal, SEO meta, JSON-LD
css/style.css   Full design system & responsive rules
js/main.js      Loader, smooth scroll, GSAP motion, menu data, modal & forms
assets/         Favicon
```
