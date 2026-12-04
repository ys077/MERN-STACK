# React Expense Tracker

A responsive personal expense and income tracker built with React JS, HTML, CSS, and JavaScript.

## Features

- **Transaction Management (`useReducer`)**: Add, edit, and delete income and expense transactions (`{ id, title, amount, type, category, date }`).
- **Form Validation**: Validates title, positive amount (`> 0`), category, and date before saving, with accessible inline error messages.
- **Totals & Filtering (`useMemo` + `reduce()`)**: Computes net balance, total income, and total expenses across filtered transactions, with both Month and Category filters.
- **Pure HTML & CSS Category Chart**: Renders category-wise spending/income bar widths using percentage-based CSS widths without any external chart library.
- **Local Persistence**: Automatically saves and restores transactions in `localStorage`.

## Tech Stack

- React 19 (Hooks: `useReducer`, `useMemo`, `useState`, `useEffect`)
- Vite
- Vanilla CSS (Responsive Flexbox & CSS Grid)

## Component Structure

- `App`
  - `BalanceSummary`
  - `TransactionForm`
  - `CategoryChart`
  - `Filters`
  - `TransactionList` -> `TransactionRow`

## Setup Steps

1. Navigate to the project directory:
   ```bash
   cd react-expense-tracker
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Run linter and production build:
   ```bash
   npm run lint
   npm run build
   ```
