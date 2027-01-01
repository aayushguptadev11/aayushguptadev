import { lazy, Suspense, useEffect, useRef, useState } from "react"
import PropTypes from 'prop-types'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import ErrorBoundary from "./components/feedback/ErrorBoundary"
import Navbar from "./components/layout/Navbar"
import SectionPlaceholder from "./components/layout/SectionPlaceholder"
import Hero from "./components/sections/Hero"
import About from "./components/sections/About"
import CustomCursor from "./components/ui/CustomCursor"
import Firecrackers from "./components/ui/Firecrackers"
import WhatsAppButton from "./components/ui/WhatsAppButton"
import NotFound from "./components/feedback/NotFound"
import { scrollToHashTarget } from "./utils/hashScroll"

/**
 * Below-the-fold sections are code-split so the first paint only downloads the
 * navbar + hero (the LCP candidates). Vite emits one small chunk per key and the
 * browser fetches them in parallel once React renders the section tree.
 */
const SECTION_LOADERS = {
  skills: () => import('./components/sections/Skills'),
  experience: () => import('./components/sections/Experience'),
  projects: () => import('./components/sections/Projects'),
  testimonials: () => import('./components/sections/Testimonials'),
  certifications: () => import('./components/sections/Certifications'),
  contact: () => import('./components/sections/Contact'),
  footer: () => import('./components/layout/Footer'),
}

const Skills = lazy(SECTION_LOADERS.skills)
const Experience = lazy(SECTION_LOADERS.experience)
const Projects = lazy(SECTION_LOADERS.projects)
const Testimonials = lazy(SECTION_LOADERS.testimonials)
const Certifications = lazy(SECTION_LOADERS.certifications)
const Contact = lazy(SECTION_LOADERS.contact)
const Footer = lazy(SECTION_LOADERS.footer)

/**
 * Suspense wrapper for a lazily loaded section.
 *
 * The placeholder keeps the section `id` (so anchor links and the navbar's
 * section observer keep resolving) and reserves height so the page doesn't jump
 * when the real section streams in.
 */
const LazySection = ({ id, children }) => (
  <Suspense fallback={<SectionPlaceholder id={id} />}>
    {children}
  </Suspense>
)

LazySection.propTypes = {
  /** Section id the placeholder should keep reserved (matches the real section) */
  id: PropTypes.string,
  children: PropTypes.node.isRequired,
}

const App = () => {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
  const currentPath = window.location.pathname.replace(/\/index\.html$/, '/')
  const isNotFound = currentPath !== `${basePath}/`

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : true
  })
  const [showScrollTop, setShowScrollTop] = useState(false)
  const progressBarRef = useRef(null)
  const scrollTopVisibleRef = useRef(false)

  // Scroll-driven UI is written straight to the DOM (rAF throttled) so that
  // scrolling never re-renders the whole page.
  useEffect(() => {
    let frame = null

    const update = () => {
      frame = null
      const y = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      const progress = total > 0 ? (y / total) * 100 : 0
      if (progressBarRef.current) progressBarRef.current.style.width = `${progress}%`

      const shouldShow = y > 300
      if (shouldShow !== scrollTopVisibleRef.current) {
        scrollTopVisibleRef.current = shouldShow
        setShowScrollTop(shouldShow)
      }
    }

    const handleScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    update()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isSmallScreen = window.matchMedia('(max-width: 639px)').matches

    AOS.init({
      // Short enough that a jump (navbar/#anchor) doesn't land on blank content.
      duration: isSmallScreen ? 150 : 200,
      once: true,
      offset: 0,
      throttleDelay: 50,
      disable: prefersReducedMotion,
    })
  }, []);

  // A cold load of /#contact resolves the fragment before the lazy section has
  // mounted, so retry until the target has real height.
  useEffect(() => {
    scrollToHashTarget(window.location.hash)
  }, [])

  // Sync html class with theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', darkMode ? '#0d182e' : '#f9fafb')
  }, [darkMode])

  useEffect(() => {
    AOS.refresh()
  }, [darkMode])

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  if (isNotFound) {
    return (
      <ErrorBoundary>
        <div className={
          darkMode
          ? 'bg-linear-to-br from-gray-900 via-[#0d182e] to-gray-900 min-h-screen'
          : 'bg-linear-to-br from-gray-50 to-blue-50 min-h-screen'
        }>
          <NotFound darkMode={darkMode} />
        </div>
      </ErrorBoundary>
    )
  }

  return (
    <ErrorBoundary>
    <div className={
      darkMode
      ? 'relative isolate bg-linear-to-br from-gray-900 via-[#0d182e] to-gray-900 min-h-screen'
      : 'relative isolate bg-linear-to-br from-gray-50 to-blue-50 min-h-screen'
    }>
      <Firecrackers darkMode={darkMode} />
      <div className='relative z-10'>
      <Navbar darkMode = {darkMode} toggleDarkMode = {toggleDarkMode}/>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-blue-500 focus:text-white focus:font-semibold"
      >
        Skip to content
      </a>
      {/* Single <main> landmark — Lighthouse `landmark-one-main` + skip link target */}
      <main id="main-content">
      <Hero darkMode = {darkMode} />
      <About darkMode = {darkMode} />
      <LazySection id='skills'>
        <Skills darkMode = {darkMode} />
      </LazySection>
      <LazySection id='experience'>
        <Experience darkMode = {darkMode} />
      </LazySection>
      <LazySection id='projects'>
        <Projects darkMode = {darkMode} />
      </LazySection>
      <LazySection id='testimonials'>
        <Testimonials darkMode = {darkMode} />
      </LazySection>
      <LazySection id='certifications'>
        <Certifications darkMode = {darkMode} />
      </LazySection>
      <LazySection id='contact'>
        <Contact darkMode = {darkMode} />
      </LazySection>
      </main>
      {/* Footer stays outside <main> so `contentinfo` remains a top-level landmark */}
      <LazySection>
        <Footer darkMode = {darkMode} />
      </LazySection>

      <CustomCursor darkMode={darkMode} />

      {/* Floating WhatsApp button — sits directly above the scroll-to-top button */}
      <WhatsAppButton />

      {/* Scroll Progress Bar */}
      <div className='fixed top-0 left-0 w-full h-1 z-[100] pointer-events-none'>
        <div
          ref={progressBarRef}
          className='h-full w-0 bg-linear-to-r from-blue-500 via-cyan-400 to-blue-500 transition-[width] duration-150 ease-out'
        />
      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
            className={`fixed right-5 sm:right-6 z-50 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-all hover:scale-110 hover:shadow-blue-500/40 ${
              darkMode
                ? 'bg-gray-800 text-blue-400 border border-gray-700'
                : 'bg-white text-blue-500 border border-gray-200'
            }`}
            aria-label='Scroll to top'
          >
            <ArrowUp className='w-5 h-5' />
          </motion.button>
        )}
      </AnimatePresence>
      </div>
    </div>
    </ErrorBoundary>
  )
}

export default App
