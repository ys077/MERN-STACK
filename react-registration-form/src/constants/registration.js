export const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  college: "",
  department: "",
  cgpa: "",
  course: "",
  agree: false,
};

export const STEPS = [
  {
    id: "personal",
    label: "Personal",
    title: "Personal Information",
    subtitle: "Tell us who you are so we can reach you.",
  },
  {
    id: "academic",
    label: "Academic",
    title: "Academic Background",
    subtitle: "Share your current institution and academic standing.",
  },
  {
    id: "course",
    label: "Course Selection",
    title: "Select a Course",
    subtitle: "Choose the track that best aligns with your goals.",
  },
  {
    id: "review",
    label: "Review",
    title: "Review & Confirm",
    subtitle: "Double-check your details before submitting.",
  },
];

export const COURSES = [
  {
    id: "fullstack-mern",
    title: "Full-Stack MERN Engineering",
    duration: "12 Weeks",
    level: "Intermediate",
    description:
      "Build production web apps with MongoDB, Express, React, and Node.js.",
  },
  {
    id: "frontend-react",
    title: "Modern Frontend with React",
    duration: "8 Weeks",
    level: "Beginner–Intermediate",
    description:
      "Master component architecture, hooks, accessibility, and responsive CSS.",
  },
  {
    id: "backend-node",
    title: "Backend APIs & Databases",
    duration: "10 Weeks",
    level: "Intermediate",
    description:
      "Design RESTful APIs, authentication, and scalable data models in Node.js.",
  },
  {
    id: "cloud-devops",
    title: "Cloud Deployment & DevOps",
    duration: "6 Weeks",
    level: "Advanced",
    description:
      "Containerize apps, automate CI/CD pipelines, and monitor cloud services.",
  },
];
