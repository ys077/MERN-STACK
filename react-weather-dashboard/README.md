# React Weather Dashboard

A responsive weather dashboard built with React JS, HTML, CSS, and JavaScript using the Open-Meteo Geocoding and Forecast APIs.

## Features

- **City Search & Disambiguation**: Converts city names to geographic coordinates via the Open-Meteo Geocoding API (`count=5`). Automatically loads the top match and displays all matching locations so users can switch between them.
- **Current Weather**: Displays temperature (`temperature_2m`), relative humidity (`relative_humidity_2m`), wind speed (`wind_speed_10m`), coordinates, and timezone.
- **7-Day Forecast**: Renders daily maximum and minimum temperatures (`temperature_2m_max`, `temperature_2m_min`) in a responsive grid of forecast cards.
- **Request Cancellation**: Cancels stale or in-flight `fetch` requests using `AbortController` to prevent race conditions.
- **Status Handling**: Dedicated `StatusMessage` component for loading, network error, and city-not-found states with accessible ARIA live regions.
- **Recent Cities**: Persists the last 5 searched cities in `localStorage` for one-click reloading.

## Tech Stack

- React 19 (Hooks: `useState`, `useEffect`, `useRef`)
- Vite
- Vanilla CSS (Responsive Flexbox & CSS Grid)
- Open-Meteo Geocoding & Forecast REST APIs

## Component Structure

- `App`
  - `SearchForm`
  - `RecentCities`
  - `StatusMessage`
  - `CurrentWeather`
  - `ForecastList` -> `ForecastCard`

## Setup Steps

1. Navigate to the project directory:
   ```bash
   cd react-weather-dashboard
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
