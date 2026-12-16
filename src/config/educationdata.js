import { GraduationCap, BookOpen, School, Award } from 'lucide-react'

// Education Data
export const EDUCATION = [
  {
    id: 1,
    degree: 'Bachelor of Computer Applications',
    modalDegree: 'Bachelor of Computer Applications (BCA)',
    shortForm: 'BCA',
    institution: 'Jagran College of Arts, Science and Commerce, CSJMU, Kanpur',
    period: '2023 — 2026',
    status: 'Completed',
    detail: 'BCA completed in 2026',
    icon: GraduationCap,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    degree: 'Intermediate (UP Board)',
    modalDegree: 'Intermediate (12th), UP Board',
    shortForm: '12th',
    institution: 'Christ Church Inter College, Kanpur',
    period: '2021 — 2023',
    status: 'Completed',
    detail: 'Percentage: 67%',
    icon: BookOpen,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 3,
    degree: 'High School (UP Board)',
    modalDegree: 'High School (10th), UP Board',
    shortForm: '10th',
    institution: 'Shri C.S.A Gujarati High School, Kanpur',
    period: '2020 — 2021',
    status: 'Completed',
    detail: 'Percentage: 87%',
    icon: School,
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    degree: 'Code Manthan Hackathon',
    modalDegree: 'Code Manthan Hackathon',
    shortForm: 'Hackathon',
    institution: 'Code Manthan',
    period: '2026',
    status: 'Completed',
    detail: 'Participated in a practical software-building challenge',
    icon: Award,
    color: 'from-purple-500 to-pink-500',
  },
]

// Experience / Education Section Content
export const EXPERIENCE_SECTION = {
  heading: 'My',
  headingHighlight: 'Education',
  subtitle: 'My academic journey and the foundation that shaped me as a developer.',
  pursuingBadge: '✨ Pursuing',
}
