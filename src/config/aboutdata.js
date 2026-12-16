import { EDUCATION } from './educationdata.js'
import { CERTIFICATIONS } from './certificationsdata.js'
import { PROJECTS } from './projectdata.js'

// About Section Content
export const ABOUT_SECTION = {
  heading: 'About',
  headingHighlight: 'Me',
  // bio ke andar jo word bold dikhana hai use yahan bhi rakho (sync me edit karo)
  bioHighlight: 'ExpertsofDeals',
  bio: "I'm a Web Developer with a strong focus on building high-performance web applications. At ExpertsofDeals, I develop and maintain scalable solutions across the entire stack — from pixel-perfect frontends to robust backend systems. I thrive in fast-paced environments and enjoy turning complex problems into intuitive, elegant interfaces.",
  learnMore: 'Learn More',
}

// About Modal UI Texts
export const ABOUT_MODAL_TEXTS = {
  closeLabel: 'Close modal',
  sections: {
    about: 'About Me',
    experience: 'Experience',
    education: 'Education',
    certifications: 'Certifications',
  },
  downloadResume: 'Download Resume',
  getInTouch: 'Get In Touch',
}

// About Modal / Resume Data
export const ABOUT_MODAL_DATA = {
  name: 'Ayush Gupta',
  title: 'Web Developer',
  tagline: 'Building practical software through curiosity, code, and continuous learning.',
  about: `I'm a Web Developer and AI Agent learner who believes in learning by building. My journey has been shaped by curiosity, hands-on projects, and the constant urge to understand how things work. I enjoy taking an idea, working through the challenges step by step, and turning it into something practical. As I grow, I'm focused on learning new technologies, improving my skills, and building things that have real value.`,

  experience: [
    {
      role: 'Web Developer',
      company: 'ExpertsofDeals',
      period: 'Current',
      highlights: [
        'Building and improving web applications across frontend and backend modules',
        'Developing responsive interfaces and reusable components',
        'Supporting API integration, debugging, and feature implementation',
        'Collaborating with the team on usability, code quality, and application flow',
      ],
    },
    {
      role: 'Full Stack Development Intern',
      company: 'Unified Mentor',
      period: '3-Month Virtual Internship',
      highlights: [
        'Contributing to full stack web application development through practical project work',
        'Building responsive interfaces and improving frontend development skills',
        'Working with backend logic, APIs, debugging, and database-connected functionality',
        'Learning through project delivery, collaboration, and continuous improvement',
      ],
    },
  ],

  // Derived from the canonical arrays so the timeline and modal never drift.
  education: EDUCATION.map(({ modalDegree, degree, institution, period, status, detail }) => ({
    degree: modalDegree || degree,
    school: institution,
    year: period,
    status,
    detail,
  })),

  certifications: CERTIFICATIONS.map(({ title }) => title),

  quickInfo: [
    { label: 'Location', value: 'India' },
    { label: 'Role', value: 'Web Developer' },
    { label: 'Availability', value: 'Open to Work' },
    { label: 'Languages', value: 'English, Hindi' },
  ],
}

// Counts derive from the canonical arrays so the displayed stats can never drift.
export const STATS = [
  { target: PROJECTS.length, suffix: '+', label: 'Projects Built' },
  { target: ABOUT_MODAL_DATA.experience.length, suffix: '+', label: 'Development Experiences' },
  { target: CERTIFICATIONS.length, suffix: '+', label: 'Certificates & Activities' },
]
