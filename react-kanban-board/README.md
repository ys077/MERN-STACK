# React Kanban Board

A responsive Kanban task management board built with React, HTML, CSS, and JavaScript without any external UI, routing, or state libraries.

## Features

- **Three Workflow Columns**: `To Do`, `In Progress`, and `Done` with live task counts.
- **Full Task CRUD**: Create, edit, and delete tasks with title, description, priority (`High`, `Medium`, `Low`), and due date via an accessible modal dialog.
- **Drag-and-Drop + Accessible Move Controls**: Drag cards between columns using the HTML5 Drag and Drop API, or use the per-card move buttons for keyboard and touch accessibility.
- **Search & Priority Filtering**: Filter tasks in real time by title/description keyword and priority level.
- **Persistent State**: Automatically saves and restores tasks using the custom `useLocalStorage()` hook.
- **Performance Optimized**: Uses `React.memo`, `useCallback`, `useMemo`, and a dedicated `BoardProvider` + `useBoard()` hook to avoid unnecessary re-renders.

## Tech Stack

- React 19 (Vite)
- Plain CSS3 (CSS custom properties, Grid, Flexbox)
- Vanilla JavaScript (ES Modules, HTML5 Drag and Drop API, Web Storage API)

## Setup & Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```
