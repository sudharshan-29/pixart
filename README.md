# Pixart: outdoor advertising website

React + Vite + Tailwind v4 + GSAP + Three.js (react-three-fiber).

```
npm install
npm run dev      # local dev
npm run build    # production build in /dist
```

## Where to edit things
- `src/constants/index.js`: company contact details, nav, formats, features, process steps (edit once, site updates)
- `src/lib/ads.js`: the 7 sample ad creatives (drawn in code). Swap for real client work
- `src/components/Hoarding.jsx`: the procedural 3D hoarding
- `src/components/Skyline.jsx`: the hero night skyline
- `public/mask-logo.svg`: the "pixart" wordmark used in the scroll-zoom reveal
