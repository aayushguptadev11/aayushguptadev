// Projects Data
// Projects only show a "Code" button when `github` is their real repository URL.
// Until a repo is public the field stays `null` and the button is hidden — never
// point it at the GitHub profile root, which tells the visitor nothing.
export const PROJECTS = [
  {
    id: 1,
    title: 'HG Blogs — Blogging Platform',
    desc: 'A full-stack MERN blogging platform designed to create, publish, and manage blog posts with a modern user experience.',
    fullDesc: 'HG Blogs is a full-stack blogging application built using MongoDB, Express.js, React, and Node.js. It focuses on content management, user-friendly navigation, and a seamless blogging experience.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    category: 'Full Stack',
    github: 'https://github.com/aayushguptadev11/HG-Blogs',
    live: '#',
    highlights: ['Full-stack MERN architecture', 'Blog creation and management', 'MongoDB database integration', 'Responsive user interface'],
  },
  {
    id: 2,
    title: 'Sift — Distraction-Free Learning',
    desc: 'A distraction-free YouTube learning application designed to help students focus on educational videos without unnecessary distractions.',
    fullDesc: 'Sift is a learning-focused application that creates a cleaner YouTube learning experience. It helps students organize and access educational video content in a focused environment.',
    tags: ['React', 'JavaScript', 'YouTube API', 'CSS'],
    category: 'Frontend',
    github: 'https://github.com/aayushguptadev11/Sift',
    live: '#',
    highlights: ['Distraction-free learning experience', 'YouTube learning integration', 'Clean and intuitive interface', 'Student-focused design'],
  },
  {
    id: 3,
    title: 'Star Test System — Smart Digital Examination',
    desc: 'A smart digital examination platform featuring QR-based exam access, automated evaluation, and result management.',
    fullDesc: 'Star Test System is a digital examination platform built to simplify college assessments. It uses Django and Django REST Framework with QR-based exam access, authentication, question management, automatic evaluation, and result analytics.',
    tags: ['Python', 'Django', 'DRF', 'MySQL'],
    category: 'Backend',
    github: 'https://github.com/aayushguptadev11/Star-Test-System',
    live: '#',
    highlights: ['QR-based examination access', 'Secure authentication and APIs', 'Automated evaluation system', 'Result and performance management'],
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
