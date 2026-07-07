# Brewly — Coffee Shop Mobile App

A pixel-focused React + Tailwind CSS implementation of the Coffee Shop Mobile App Figma design, covering the full order flow: Onboarding → Home → Product Detail → Checkout → Live Delivery Tracking.

## Tech stack

- **React 18** (functional components + hooks)
- **Tailwind CSS 3** (custom design tokens for the brand palette)
- **Vite** (dev server / build)
- **lucide-react** (icon set)

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL — the app is designed mobile-first and renders in a phone-sized frame on larger screens.

### Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── App.jsx                # Screen router + shared app state
├── main.jsx                # React entry point
├── index.css                # Tailwind directives + small utilities
├── data/
│   └── coffees.js           # Product catalog (mock data)
└── components/
    ├── StatusBar.jsx        # Shared iOS-style status bar
    ├── BottomNav.jsx         # Shared bottom tab bar
    ├── Onboarding.jsx        # Splash / welcome screen
    ├── Home.jsx              # Catalog, search, categories, promo banner
    ├── Detail.jsx            # Product detail + size selector
    ├── Order.jsx             # Checkout / order summary
    └── Delivery.jsx          # Live tracking screen with stylized map
```

## Design tokens

Defined in `tailwind.config.js`:

| Token | Value | Usage |
|---|---|---|
| `brand-500` | `#C17F52` | Primary CTA / accent |
| `ink-900` | `#141010` | Dark surfaces (onboarding, home header) |
| `cream` | `#F7F4F1` | App background |

## Notes

- Product photography is sourced from Unsplash placeholder URLs — swap `src/data/coffees.js` image fields for real assets in production.
- The delivery map is a lightweight stylized SVG grid (no external maps SDK) to keep the app dependency-free; swap in Google Maps / Mapbox for a production build.
- All interactive states (category filters, size selection, quantity stepper, deliver/pick-up toggle, favorite toggle) are fully wired with local component state.
