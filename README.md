# Creator website

A static RTL React + Vite website for a creator who makes handmade jewelry and art objects, and leads mushroom foraging tours. It uses HashRouter, so routes work on static hosting without server configuration. It has no cart, payment, database, backend, login, CMS, or admin panel.

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS is recommended).
2. In this project folder, run `npm install`.
3. Run `npm run dev`.
4. Open the local address shown in the terminal (normally `http://localhost:5173`).

## Build for deployment

Run `npm run build`. The deployable static site is created in `dist`.

## Where to edit content

- Creator/brand name, homepage text, about text, contact text, Instagram link, and WhatsApp number: `src/config/siteConfig.js`
- Jewelry products: `src/data/products.js`
- Art items: `src/data/artItems.js`
- Foraging tours: `src/data/tours.js`
- WhatsApp message/link logic: `src/utils/whatsapp.js`
- Product and art images: add files in `public/images`, then set their path in the matching data file, for example `/images/jewelry-1.jpg`.
- Colors and layout: `src/styles/global.css`

Missing product/art photos display a designed “תמונה בקרוב” placeholder automatically.

## Components

- `src/pages/` contains the home, jewelry, art, tours, and contact pages.
- `Header`, `Hero`, `AboutCreator`, and `Footer` are shared components.
- `ProductGrid` and `ProductCard` render jewelry; `ArtItemsSection` reuses `ProductCard` for art objects.
- `ToursSection` and `TourCard` render upcoming foraging tours.

## Routes

- `/#/` — home
- `/#/jewelry` — jewelry
- `/#/art` — art objects
- `/#/tours` — foraging tours
- `/#/contact` — about and contact
