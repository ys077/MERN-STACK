# React Developer Portfolio

A clean, responsive one-page developer portfolio built with React JS, HTML5, CSS3, and modern JavaScript (no external UI, routing, or state libraries).

## Features

- **Sticky Header & Theme Toggle**: Smooth-scrolling navigation links (`#about`, `#skills`, `#projects`, `#contact`) and a light/dark theme toggle powered by React state.
- **Data-Driven Sections**: Skills and projects are stored in `src/data/portfolioData.js`, rendered with `.map()`, and passed via props to `SkillCard` and `ProjectCard`.
- **Responsive Layout**: 3-column project and skill grids on desktop, adapting cleanly to tablet (2-column) and mobile (1-column) viewports.
- **Interactive Contact Form**: Client-side validation for name, email format, and message length with accessible `aria-invalid` and `aria-live="polite"` submission feedback.

## Component Structure

- `App`
- `Header`
- `About`
- `Skills` -> `SkillCard`
- `Projects` -> `ProjectCard`
- `Contact`
- `Footer`

## Tech Stack

- React 19
- Vite
- HTML5 & CSS3 (CSS Grid, Flexbox, Custom Properties)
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
