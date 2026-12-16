import { FaGithub, FaLinkedin } from 'react-icons/fa'

// Navigation Links
export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
]

// Navigation Content
export const NAV_CONTENT = {
  hireMe: 'Hire Me',
}

// Social Links
export const SOCIAL_LINKS = [
  {
    icon: FaLinkedin,
    href: import.meta.env.VITE_LINKEDIN_URL || '',
    label: 'LinkedIn',
  },
  {
    icon: FaGithub,
    href: import.meta.env.VITE_GITHUB_URL || '',
    label: 'GitHub',
  },
]

// Hero Social Icons
export const HERO_SOCIAL_ICONS = [
  { alt: 'LinkedIn', url: import.meta.env.VITE_LINKEDIN_URL || '' },
  { alt: 'GitHub', url: import.meta.env.VITE_GITHUB_URL || '' },
].filter((icon) => Boolean(icon.url))
