# Student Course Registration Form

A multi-step student course registration application built with React, HTML, CSS, and JavaScript without any external UI, routing, or state libraries.

## Features

- **4-Step Registration Flow**: Personal Information, Academic Background, Course Selection, and Review & Confirm.
- **Centralized Form State**: All fields (`name`, `email`, `phone`, `college`, `department`, `cgpa`, `course`, `agree`) live in the parent `App` component and are preserved across Next/Back navigation.
- **Step-Level & Field-Level Validation**: Blocks advancing until the current step's fields are valid and displays inline error messages next to each field.
- **Accessible & Keyboard-Friendly**: Every input is paired with a `<label htmlFor="...">`, uses `aria-invalid`, `aria-describedby`, and `role="alert"` for errors, and manages focus on step transitions and validation failures.
- **Simulated Async Submission**: Disables the submit button with a pending `"Submitting..."` state before displaying the confirmation `SuccessScreen`.
- **Responsive Design**: Adapts cleanly across mobile, tablet, and desktop viewports.

## Tech Stack

- React 19 (Vite)
- Plain CSS3 (CSS custom properties, Grid, Flexbox)
- Vanilla JavaScript (ES Modules)

## Setup & Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```
