# React Quiz App

An interactive multiple-choice quiz application built with React JS, HTML, CSS, and JavaScript.

## Features

- **12 Curated Questions** stored in `src/data/questions.js` covering React, JavaScript, CSS, and HTML Accessibility.
- **Screen State Management** switching cleanly between Start, Quiz, and Result screens.
- **30-Second Per-Question Timer** with automatic progression when time expires and proper `clearInterval` cleanup.
- **Live Progress Bar** with accessible `progressbar` semantics.
- **Detailed Answer Review** displaying score, accuracy percentage, explicit status labels (`Correct`, `Wrong`, `Timed Out`), explanations, and a Restart button.
- **Responsive & Accessible UI** supporting mobile, tablet, and desktop viewports.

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
