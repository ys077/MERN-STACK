export const COLUMNS = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" },
];

export const PRIORITIES = ["High", "Medium", "Low"];

export const INITIAL_TASKS = [
  {
    id: "task-1",
    title: "Design responsive registration layout",
    description: "Create mobile, tablet, and desktop breakpoints for the onboarding flow.",
    priority: "High",
    dueDate: "2026-12-10",
    status: "todo",
  },
  {
    id: "task-2",
    title: "Add keyboard navigation support",
    description: "Ensure every interactive element is reachable via Tab and Enter.",
    priority: "Medium",
    dueDate: "2026-12-12",
    status: "todo",
  },
  {
    id: "task-3",
    title: "Implement drag-and-drop handlers",
    description: "Use HTML5 Drag and Drop API with fallback move buttons on cards.",
    priority: "High",
    dueDate: "2026-12-08",
    status: "in-progress",
  },
  {
    id: "task-4",
    title: "Write project README documentation",
    description: "Document features, setup steps, and tech stack for the repository.",
    priority: "Low",
    dueDate: "2026-12-15",
    status: "in-progress",
  },
  {
    id: "task-5",
    title: "Initialize Vite React workspace",
    description: "Set up ESLint/Oxlint rules and clean folder structure.",
    priority: "Medium",
    dueDate: "2026-12-04",
    status: "done",
  },
];
