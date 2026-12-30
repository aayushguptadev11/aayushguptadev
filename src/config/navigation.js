import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import {
  Award,
  Code2,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  MessageSquareQuote,
  User,
} from 'lucide-react'

// Navigation Links
export const NAV_LINKS = [
  { name: 'Home', href: '#home', icon: Home },
  { name: 'About', href: '#about', icon: User },
  { name: 'Skills', href: '#skills', icon: Code2 },
  { name: 'Education', href: '#experience', icon: GraduationCap },
  { name: 'Projects', href: '#projects', icon: FolderGit2 },
  { name: 'Testimonials', href: '#testimonials', icon: MessageSquareQuote },
  { name: 'Certifications', href: '#certifications', icon: Award },
  { name: 'Contact', href: '#contact', icon: Mail },
]

// Navigation Content
export const NAV_CONTENT = {
  hireMe: 'Hire Me',
}

// Social Links
export const SOCIAL_LINKS = [
  {
    icon: FaLinkedin,
    href: import.meta.env.LINKEDIN_URL || '',
    label: 'LinkedIn',
  },
  {
    icon: FaGithub,
    href: import.meta.env.GITHUB_URL || '',
    label: 'GitHub',
  },
]

// WhatsApp Floating Button
// Digits only (with country code) so "+91 98765 43210" works too.
const WHATSAPP_NUMBER = (import.meta.env.WHATSAPP_NUMBER || '').replace(/\D/g, '')
const WHATSAPP_MESSAGE = 'Hi Ayush, I visited your portfolio and would like to connect.'

export const WHATSAPP_CONTACT = {
  icon: FaWhatsapp,
  label: 'Chat on WhatsApp',
  href: WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
    : '',
}

// Hero Social Icons
export const HERO_SOCIAL_ICONS = [
  { alt: 'LinkedIn', url: import.meta.env.LINKEDIN_URL || '' },
  { alt: 'GitHub', url: import.meta.env.GITHUB_URL || '' },
].filter((icon) => Boolean(icon.url))
