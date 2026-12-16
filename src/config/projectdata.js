// Projects Data
// Projects only show a "Code" button when `github` is their real repository URL.
// Until a repo is public the field stays `null` and the button is hidden — never
// point it at the GitHub profile root, which tells the visitor nothing.
export const PROJECTS = [
  {
    id: 1,
    title: 'TaskFlow — Task Management',
    desc: 'A MERN task management application with Kanban workflow, authentication, priorities, search, and real-time updates.',
    fullDesc: 'A full-stack MERN task management platform with JWT authentication, Kanban columns, priority and date controls, search, and Socket.io-powered real-time synchronization.',
    tags: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    category: 'Full Stack',
    github: null,
    live: '#',
    highlights: ['Kanban task workflow', 'JWT authentication', 'Real-time Socket.io sync', 'Search, priority & date controls'],
  },
  {
    id: 2,
    title: 'Expensio — Expense Tracker',
    desc: 'A modern personal finance PWA focused on tracking expenses with authentication, database storage, and a clean dashboard.',
    fullDesc: 'A Vite-based finance PWA using React and Supabase for authentication and database features, designed around a simple, practical expense-tracking experience.',
    tags: ['React', 'Vite', 'Supabase'],
    category: 'Frontend',
    github: null,
    live: '#',
    highlights: ['Supabase authentication', 'Expense data storage', 'PWA-ready experience', 'Clean finance dashboard'],
  },
  {
    id: 3,
    title: 'Connectly — Connection Manager',
    desc: 'A Django-based web application focused on organizing and managing personal connections through a practical interface.',
    fullDesc: 'A Django application built around connection management, with database-backed functionality and a product-minded approach to usability, organization, and maintainable backend code.',
    tags: ['Django', 'Python', 'MySQL'],
    category: 'Backend',
    github: null,
    live: '#',
    highlights: ['Django backend', 'Database-backed workflows', 'Practical user experience', 'Real-world project architecture'],
  },
  {
    id: 4,
    title: 'Study Flow — Learning PWA',
    desc: 'A student-focused progressive web app designed to organize learning resources and study sessions in one place.',
    fullDesc: 'A learning-focused PWA using browser storage and YouTube integration to help students keep study resources organized and accessible.',
    tags: ['JavaScript', 'PWA', 'LocalStorage'],
    category: 'Frontend',
    github: null,
    live: '#',
    highlights: ['Progressive web app', 'LocalStorage persistence', 'YouTube integration', 'Student-focused workflow'],
  },
  {
    id: 5,
    title: 'BCA Star Test System',
    desc: 'A QR-based examination platform built for college assessments with authentication, automatic evaluation, and result management.',
    fullDesc: 'A full-stack examination system using Django and DRF with QR-based exam access, secure authentication, question management, automatic evaluation, and result analytics. I worked on backend architecture and core system flow.',
    tags: ['Django', 'DRF', 'MySQL'],
    category: 'Full Stack',
    github: null,
    live: '#',
    highlights: ['QR-based exam access', 'Secure authentication & APIs', 'Automatic evaluation engine', 'Result and performance management'],
  },
]

// Projects Section Content
export const PROJECTS_SECTION = {
  heading: 'My',
  headingHighlight: 'Projects',
  subtitle: "A few projects I've built while learning and growing as a frontend developer.",
  viewProject: 'View Project',
  codeLabel: 'Code',
  demoLabel: 'Demo',
  viewAllLabel: (count = 0) => `View All Projects (${count})`,
  showLessLabel: 'Show Less',
}

// Project Modal UI Texts
export const PROJECT_MODAL_TEXTS = {
  closeLabel: 'Close modal',
  techStack: 'Tech Stack',
  keyFeatures: 'Key Features',
  viewCode: 'View Code',
  liveDemo: 'Live Demo',
}
