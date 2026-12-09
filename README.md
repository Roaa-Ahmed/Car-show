# AURUM MOTORS — rent & buy

A cinematic, bilingual (EN / AR) automotive site for a fictional Cairo dealership. One site, two modes: **Rent** and **Buy**, each with a full detail flow.

Built with React 18 + TypeScript + Vite, Framer Motion for motion, Lenis for smooth scrolling, and Three.js for the interactive 3D vehicle configurator.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to /dist
npm run preview  # serve the build on http://localhost:4173
```

Node 18+.

---

## What is in here

```
public/
  fonts/            self-hosted woff2 (Instrument Serif, Inter, IBM Plex Sans Arabic)
  media/            licensed photography
  models/           car-concept.glb (CC BY 4.0, Khronos glTF Sample Assets)
src/
  data/site.ts      brand, locations, series, credits  ← commercial content
  data/cars.ts      the inventory: specs, prices, colours, availability
  i18n/en.ts        all English copy
  i18n/ar.ts        all Arabic copy (same shape, typed against en.ts)
  i18n/index.tsx    language context + Intl money/date formatting
  lib/              Lenis scroll, theme, date helpers
  components/       header, footer, cards, filters, 3D viewer, booking + viewing flows
  pages/            Home, Rent, RentCar, Buy, BuyCar, About, Contact, NotFound
  styles/global.css design tokens, layout, components, responsive, RTL, reduced motion
```

### Swap the content without touching a component

- **Cars, prices, colours, specs, availability** → `src/data/cars.ts`
- **Brand name, locations, series rail, credits** → `src/data/site.ts`
- **Every word of copy** → `src/i18n/en.ts` and `src/i18n/ar.ts`

Both dictionaries are typed against `typeof en`, so a missing Arabic key fails the build instead of silently falling back.

The brand wordmark is hard-coded Latin `AURUM` / `MOTORS` in the header, hero and footer, and stays Latin in the Arabic layout by design.

---

## Design and motion

- Dark cinematic base with a light theme (`data-theme` on `<html>`, persisted in `localStorage`).
- Editorial type: Instrument Serif display, Inter for UI, IBM Plex Sans Arabic in RTL.
- Motion: scroll-driven hero parallax, pinned horizontal fleet rail, expanding series rail, word-by-word heading reveals, page transitions, card hover states, Lenis smooth scrolling.
- `prefers-reduced-motion` is respected everywhere: Lenis is not started, reveals render in place, the hero stops transforming, the 3D model stops auto-rotating, and transitions collapse.
- Responsive from 320px to 1440px+; layout uses logical properties so the Arabic build mirrors correctly.

## The 3D viewer

`src/components/CarViewer3D.tsx` loads the GLB once, frames it from its bounding box, lights it with a `RoomEnvironment` IBL plus three directional lights, and recolours the model's `Paint *` materials live from the swatches. Drag to orbit, scroll or the +/− buttons to zoom, reset to return. It pauses rendering when scrolled out of view and disposes everything on unmount.

---

## Honest notes: what is demo, what is not

**Real:** the layout, the motion system, the bilingual/RTL implementation, the theme switch, the filtering and sorting, the price and date arithmetic, the interactive 3D model and its live paint switching, and the booking/viewing flows' state handling.

**Demo, not production:**
- AURUM MOTORS is a fictional brand. Cars, prices, availability, the client quote and the staff details are sample data.
- **No backend.** Reservations, viewings and the contact form never leave the browser: nothing is held, charged or sent. Every flow says so on screen.
- **Photography is licensed stock, not the actual cars.** The model names are fictional, so the photos are representative of the body style and colour, not of a specific car for sale. Photo IDs are credited in the footer.
- **One 3D model serves the whole showroom.** `car-concept.glb` is a single licensed concept car, recoloured per car. A production build would ship a scan or CAD model per vehicle. This is disclosed in the viewer caption.
- **Availability** is a fixed list of blocked dates in `cars.ts`, not a live calendar.
- Finance figures are a static illustration (20% down, 60 months, 22% APR), not an offer.
- No analytics, no CMS, no payment provider, no email delivery.

## Credits

- Photography: [Pexels](https://www.pexels.com/license/) (free for commercial use). Photo IDs are listed in the footer.
- 3D model: "Car Concept" — Khronos Group / Unity Fan, [CC BY 4.0](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept).
- Typefaces: Instrument Serif, Inter, IBM Plex Sans Arabic — SIL Open Font License.
