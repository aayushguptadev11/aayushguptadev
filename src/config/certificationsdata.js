import cert1 from '../assets/certificates/certificates_1.webp'
import cert2 from '../assets/certificates/certificates_2.webp'
import cert3 from '../assets/certificates/certificates_3.webp'
import cert4 from '../assets/certificates/certificates_4.webp'
import cert5 from '../assets/certificates/certificates_5.webp'

// Certifications Data
export const CERTIFICATIONS = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    issuer: 'Starverse Academy',
    date: '13 SEP 2024',
    image: cert1,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Python Development',
    issuer: 'Starverse Academy',
    date: '14 SEP 2023',
    image: cert2,
    color: 'from-blue-500 to-indigo-500',
  },
  {
    id: 3,
    title: 'MERN Stack Development',
    issuer: 'Starverse Academy',
    date: '07 JAN 2024',
    image: cert3,
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    title: 'React Development',
    issuer: 'Starverse Academy',
    date: '11 MAR 2026',
    image: cert4,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 5,
    title: 'Django Development',
    issuer: 'Starverse Academy',
    date: '07 DEC 2023',
    image: cert5,
    color: 'from-purple-500 to-pink-500',
  },
]

// Certifications Section Content
export const CERTIFICATIONS_SECTION = {
  heading: 'My',
  headingHighlight: 'Certifications',
  subtitle: 'Professional certifications that reflect my continuous learning.',
  viewCertificate: 'View Certificate',
  downloadLabel: 'Download',
  swipeHint: 'Swipe or tap arrows to navigate',
  keyboardHint: 'Use ← → arrow keys to navigate • Esc to close',
  viewAllLabel: (count = 0) => `View All (${count})`,
  showLessLabel: 'Show Less',
}
