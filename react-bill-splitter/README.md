# React Bill Splitter (INR)

A responsive bill and tip splitting calculator built with React JS, HTML5, CSS3, and JavaScript (no external UI, routing, or state libraries).

## Features

- **Lifted State Architecture**: `bill`, `tip`, and `people` state live in `App` and are passed down with handlers to controlled child components.
- **Preset & Custom Tips**: Quick preset buttons (`5%`, `10%`, `15%`) alongside a custom tip percentage input.
- **Derived Calculations**: `tipAmount`, `total`, and `perPerson` are computed during render rather than duplicated in React state.
- **Input Validation**: Clear inline error messages for negative bill/tip values or fewer than 1 person.
- **INR Currency Formatting**: All amounts formatted in Indian Rupees (`₹`) with two decimal places using `Intl.NumberFormat('en-IN')`.
- **One-Click Reset**: Restores default values cleanly.

## Component Structure

- `App`
- `BillInput`
- `TipSelector`
- `PeopleInput`
- `Summary`

## Tech Stack

- React 19
- Vite
- HTML5 & CSS3
- JavaScript (ES6+)

## Setup

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start development server
- `npm run lint` — Run linter (`oxlint`)
- `npm run build` — Build production bundle
