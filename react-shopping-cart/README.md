# React Shopping Cart

A responsive shopping cart application built with React JS, Context API, `useReducer`, HTML, CSS, and JavaScript.

## Features

- **Immutable `cartReducer`** in `src/context/cartReducer.js` supporting `add`, `decrease`, `remove`, and `clear` actions.
- **Context API + Custom Hook**: `CartProvider` and `useCart()` share cart state and actions across components.
- **Header & Live `CartBadge`** displaying total item quantity.
- **Product Storefront** (`ProductList` -> `ProductCard`) with `Add to Cart` controls and inline SVG product visuals.
- **Interactive Cart** (`Cart` -> `CartItem`) with `+`, `-`, `Remove`, and `Clear Cart` buttons plus an empty cart state.
- **Order Summary & Demo Checkout Modal** calculating Subtotal, 18% sample GST, and Grand Total in `₹`, with a simulated checkout flow (no real payment).
- **`localStorage` Persistence** across page refreshes.

## Tech Stack

- React 19 (Context API & `useReducer`)
- Vite
- Vanilla CSS3 & Semantic HTML5

## Setup & Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```
