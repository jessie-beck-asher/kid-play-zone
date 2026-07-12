# Kid Play Zone! 🎈

As immersive, rainforest-themed single-page React experience with a lion mascot. Created as a portfolio demonstration.

## Highlights

- **Rainforest theme** — a deep-jungle palette, swaying canopy foliage framing the hero, drifting mist, glowing fireflies, a hand-drawn lion logo, and jungle-named play zones (Canopy Climb, Cub Cove, Party Treehouse…).
- **Immersive hero** — layered mouse parallax (mist / balloons), animated foliage, and poppable balloons with a confetti burst on the main CTA.
- **100% original artwork** — every visual is hand-built inline SVG and CSS. No stock photos, no copyright risk, instant load.
- **Motion with restraint** — scroll-triggered reveals via `IntersectionObserver`, springy hover states, an animated marquee, and full `prefers-reduced-motion` support.
- **Conversion-focused IA** — pricing, parties, hours, and FAQ each answer the top questions a parent has before visiting, with a persistent "Book a Party" CTA.
- **Two-location support** — an animated location switcher in the Visit section (Orenhall / Vespara) swaps address, blurb, and hours; attraction cards carry location chips; pricing and FAQ reflect per-location differences.
- **Responsive** — fluid type with `clamp()`, a mobile drawer nav, and zero horizontal overflow at 375px.
- **Zero runtime dependencies beyond React** — no UI kit, no animation library. Ships ~53 KB gzipped JS.

## Tech

- React 18 + Vite
- Hand-rolled CSS design system (custom properties, Baloo 2 / Nunito type pairing)
- Custom `useReveal` hook for scroll entrances

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

```
src/
  App.jsx                 section composition
  hooks/useReveal.js      IntersectionObserver reveal hook
  components/
    Nav.jsx               fixed nav, scroll state, mobile drawer
    Hero.jsx              parallax scene, balloons, confetti
    Marquee.jsx           animated word ticker
    Attractions.jsx       six play-zone cards w/ custom SVG icons
    Pricing.jsx           day pass / membership / play pack
    Parties.jsx           birthday party pitch + SVG cake scene
    Visit.jsx             address, actions, hours card
    FAQ.jsx               animated accordion
    Footer.jsx            CTA band + site footer
  styles/index.css        design tokens + all styling
```

---

_Concept redesign for portfolio demonstration. Not affiliated with any existing business. Phone/email/pricing details beyond public admission info are illustrative placeholders._
# kid-play-zone
# kid-play-zone
# kid-play-zone
# kid-play-zone
