# React Todo Manager

A persistent, accessible task management application built with React JS, HTML5, CSS3, and JavaScript (no external UI, routing, or state libraries).

## Features

- **Full Task CRUD**: Add new tasks, toggle completion, delete tasks, and double-click any task title to edit inline (`Enter` or blur to save, `Escape` to cancel).
- **Immutable State Updates**: All state transitions create new arrays/objects without mutating state directly.
- **Unique Task IDs**: Uses `crypto.randomUUID()` for stable, collision-free keys.
- **Status Filtering**: Switch between `All`, `Active`, and `Completed` views.
- **Summary & Bulk Clear**: Displays pending task count and a `Clear Completed` action in `TaskSummary`.
- **localStorage Persistence**: Restores saved tasks via lazy `useState` initialization and syncs changes via `useEffect`.

## Component Structure

- `App`
- `TaskForm`
- `FilterBar`
- `TaskList` -> `TaskItem`
- `TaskSummary`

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
