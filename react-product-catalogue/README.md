# React Product Catalogue

A responsive product catalogue built with React JS, HTML, CSS, and JavaScript.

## Features

- **12 Products** in `src/data/products.js` with inline SVG data-URI visuals (no external image dependencies).
- **Deferred Search** powered by React `useDeferredValue` for smooth typing across product names, categories, and descriptions.
- **Combined Filtering & Sorting**: category chips, favourites-only toggle, and price sorting (`Default`, `Price: Low to High`, `Price: High to Low`).
- **Persistent Favourites** saved in `localStorage` and synchronized across cards and the detail modal.
- **Product Details Modal** with keyboard (`Escape`) and backdrop dismissal.
- **Empty State Handling** with a `"No products found"` message and one-click filter reset.

## Tech Stack

- React 19
- Vite
- Vanilla CSS3 & Semantic HTML5

## Setup & Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```
