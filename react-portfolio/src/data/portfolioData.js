export const PROFILE = {
  name: 'Aarav Sharma',
  role: 'Full-Stack MERN Developer',
  tagline:
    'Building fast, accessible, and user-centric web applications with modern React, Node.js, and clean architecture.',
  location: 'Bengaluru, India',
  email: 'aarav.sharma.dev@example.com',
  availability: 'Open to Full-Stack & Frontend Roles',
  bio: 'I am a software engineer focused on crafting responsive web interfaces and reliable REST APIs. I care deeply about semantic HTML, predictable state management, and maintainable component design.',
  highlights: [
    { id: 'exp', label: 'Experience', value: '2+ Years' },
    { id: 'proj', label: 'Projects Shipped', value: '18+' },
    { id: 'stack', label: 'Core Focus', value: 'MERN Stack' },
  ],
};

export const SKILLS = [
  {
    id: 'react',
    name: 'React & JavaScript',
    category: 'Frontend',
    level: 'Advanced',
    proficiency: 92,
    description:
      'Component-driven UIs, hooks, derived state, accessible forms, and performance-conscious rendering.',
  },
  {
    id: 'html-css',
    name: 'HTML5 & Modern CSS',
    category: 'Frontend',
    level: 'Advanced',
    proficiency: 90,
    description:
      'Semantic markup, CSS Grid, Flexbox, custom properties, responsive design, and WCAG contrast.',
  },
  {
    id: 'nodejs',
    name: 'Node.js & Express',
    category: 'Backend',
    level: 'Intermediate',
    proficiency: 84,
    description:
      'RESTful API design, middleware pipelines, authentication flows, and structured error handling.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB & Mongoose',
    category: 'Database',
    level: 'Intermediate',
    proficiency: 80,
    description:
      'Schema modeling, indexing, aggregation pipelines, and efficient query patterns.',
  },
  {
    id: 'git',
    name: 'Git & Tooling',
    category: 'Workflow',
    level: 'Advanced',
    proficiency: 88,
    description:
      'Version control, Vite build pipelines, linting, code reviews, and clean documentation.',
  },
  {
    id: 'testing',
    name: 'UI Accessibility & QA',
    category: 'Quality',
    level: 'Intermediate',
    proficiency: 82,
    description:
      'Keyboard navigation, ARIA attributes, form validation, and cross-device layout verification.',
  },
];

export const PROJECTS = [
  {
    id: 'bill-splitter',
    title: 'Smart INR Bill Splitter',
    summary:
      'A responsive expense-splitting calculator with preset and custom tips, validation, and real-time INR formatting.',
    techStack: ['React', 'Derived State', 'CSS Grid'],
    liveUrl: 'https://example.com/bill-splitter',
    repoUrl: 'https://github.com/example/react-bill-splitter',
    status: 'Completed',
  },
  {
    id: 'task-manager',
    title: 'Persistent Task Manager',
    summary:
      'Offline-ready to-do manager featuring inline double-click editing, status filters, and localStorage persistence.',
    techStack: ['React Hooks', 'localStorage', 'A11y'],
    liveUrl: 'https://example.com/task-manager',
    repoUrl: 'https://github.com/example/react-todo-manager',
    status: 'Completed',
  },
  {
    id: 'commerce-store',
    title: 'Storefront & Cart Engine',
    summary:
      'Product catalogue with multi-criteria filtering, cart quantity controls, and responsive mobile drawer.',
    techStack: ['React', 'JavaScript ES6+', 'CSS3'],
    liveUrl: 'https://example.com/storefront',
    repoUrl: 'https://github.com/example/react-shopping-cart',
    status: 'Completed',
  },
  {
    id: 'kanban-board',
    title: 'Sprint Kanban Board',
    summary:
      'Column-based workflow tracker for organizing sprint tasks across backlog, in-progress, and review stages.',
    techStack: ['React', 'State Patterns', 'Flexbox'],
    liveUrl: 'https://example.com/kanban',
    repoUrl: 'https://github.com/example/react-kanban-board',
    status: 'Featured',
  },
  {
    id: 'weather-pulse',
    title: 'Weather Pulse Dashboard',
    summary:
      'Clean forecast dashboard displaying current conditions, hourly trends, and unit toggles across cities.',
    techStack: ['React', 'Responsive UI', 'CSS Variables'],
    liveUrl: 'https://example.com/weather',
    repoUrl: 'https://github.com/example/react-weather-dashboard',
    status: 'Completed',
  },
  {
    id: 'expense-ledger',
    title: 'Personal Expense Ledger',
    summary:
      'Category-wise spending tracker with monthly summaries, budget alerts, and clean tabular reporting.',
    techStack: ['React', 'Form Validation', 'HTML5'],
    liveUrl: 'https://example.com/expense-ledger',
    repoUrl: 'https://github.com/example/react-expense-tracker',
    status: 'In Progress',
  },
];
