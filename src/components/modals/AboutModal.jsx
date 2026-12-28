import { useRef } from 'react'
import { createPortal } from 'react-dom'
import PropTypes from 'prop-types'
import { motion, AnimatePresence } from 'framer-motion'
import { useModalA11y, useScrollLock } from '../../hooks/useModal'
import {
  X,
  Download,
  Briefcase,
  GraduationCap,
  Award,
  Mail,
  Calendar,
  User,
} from 'lucide-react'
import { ABOUT_MODAL_DATA, ABOUT_MODAL_TEXTS } from '../../config/aboutdata.js'
import about from '../../assets/images/about.webp'
import CV from '../../assets/resume/ayush_gupta_resume.pdf'

// ── Animation Variants ──────────────────────────────────────────
const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const modal = {
  hidden: { opacity: 0, scale: 0.92, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', damping: 25, stiffness: 300 },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: 40,
    transition: { duration: 0.25 },
  },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

// ── Section Wrapper (defined outside render) ────────────────────
const Section = ({ icon: Icon, title, darkMode, children }) => (
  <motion.div variants={fadeUp} className='mb-7 last:mb-0'>
    <div className='flex items-center gap-2.5 mb-4'>
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
          darkMode ? 'bg-blue-500/15' : 'bg-blue-100'
        }`}
      >
        <Icon className='w-4 h-4 text-blue-500' />
      </div>
      <h3
        className={`text-lg font-bold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
      </h3>
    </div>
    {children}
  </motion.div>
)

Section.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  darkMode: PropTypes.bool.isRequired,
  children: PropTypes.node.isRequired,
}

/**
 * AboutModal — Full-screen resume-style popup with animated sections.
 *
 * @param {Object}  props
 * @param {boolean} props.isOpen   - Controls visibility
 * @param {Function} props.onClose - Called when modal should close
 * @param {boolean} props.darkMode - Dark mode toggle
 */
const AboutModal = ({ isOpen, onClose, darkMode }) => {
    const data = ABOUT_MODAL_DATA
  const texts = ABOUT_MODAL_TEXTS

  const cardRef = useRef(null)
  const titleId = 'about-modal-title'

  // Reference-counted scroll lock + dialog semantics (focus trap, Esc, restore)
  useScrollLock(isOpen)
  useModalA11y({ isOpen, onClose, contentRef: cardRef })

  // The scroll lock has to be released before jumping to a section
  const goToContact = (event) => {
    event.preventDefault()
    onClose()
    window.setTimeout(() => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
  }

  // Rendered through a portal so AOS/app transforms can never break `position: fixed`
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key='about-modal-backdrop'
          variants={backdrop}
          initial='hidden'
          animate='visible'
          exit='exit'
          onClick={onClose}
          className='fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-4 pt-8 sm:pt-12 md:pt-16 overflow-y-auto modal-scroll'
          style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)' }}
        >
          {/* ─── Modal Card ────────────────────────────────── */}
          <motion.div
            key='about-modal-card'
            ref={cardRef}
            role='dialog'
            aria-modal='true'
            aria-labelledby={titleId}
            tabIndex={-1}
            variants={modal}
            initial='hidden'
            animate='visible'
            exit='exit'
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl shadow-2xl text-left outline-none ${
              darkMode
                ? 'bg-gray-900 border border-white/10'
                : 'bg-white border border-gray-200'
            }`}
          >
            {/* ── Gradient Header ──────────────────────────── */}
            <div className='relative bg-linear-to-r from-blue-500 via-cyan-500 to-blue-600 overflow-hidden'>
              {/* Decorative circles */}
              <div className='absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10' />
              <div className='absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white/10' />
              <div className='absolute top-6 right-20 w-16 h-16 rounded-full bg-white/5' />

              {/* Close Button */}
              <button
                onClick={onClose}
                className='absolute top-3 right-3 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center hover:bg-black/40 transition-colors z-10'
                aria-label={texts.closeLabel}
              >
                <X className='w-4 h-4 text-white' />
              </button>

              {/* Header Content: Image left + Name/Title right on mobile, original layout on desktop */}
              <div className='relative p-4 sm:p-6'>
                <div className='flex flex-row items-center sm:items-start gap-3 sm:gap-5 text-left'>
                  <div className='w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-4 border-white shadow-lg shrink-0'>
                    <img
                      src={about}
                      alt={`Portrait of ${data.name}`}
                      width={600}
                      height={600}
                      className='w-full h-full object-cover'
                    />
                  </div>
                  <div className='flex flex-col justify-center items-start min-w-0 px-2 flex-1'>
                    <h2 id={titleId} className='text-xl sm:text-2xl font-bold text-white truncate w-full'>
                      {data.name}
                    </h2>
                    <p className='text-white/90 font-semibold text-sm sm:text-base mt-0.5 w-full'>
                      {data.title}
                    </p>
                    <p className='hidden sm:block text-white/70 text-sm mt-1 italic w-full whitespace-normal'>
                      {data.tagline}
                    </p>
                  </div>
                </div>
                <p className='sm:hidden text-white/70 text-xs mt-3 italic px-2 whitespace-normal text-left'>
                  {data.tagline}
                </p>
              </div>
            </div>

            {/* ── Body ─────────────────────────────────────── */}
            <div className='px-5 sm:px-7 md:px-9 pt-6 sm:pt-7 pb-7 sm:pb-9'>


              {/* Quick Info Row */}
              <motion.div
                variants={fadeUp}
                className={`grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-7 sm:mb-9 p-4 sm:p-5 rounded-xl ${
                  darkMode ? 'bg-white/5' : 'bg-gray-50'
                }`}
              >
                {data.quickInfo.map((info) => (
                  <div key={info.label} className='text-center'>
                    <p
                      className={`text-xs uppercase tracking-wider mb-1 ${
                        darkMode ? 'text-gray-500' : 'text-gray-400'
                      }`}
                    >
                      {info.label}
                    </p>
                    <p
                      className={`text-sm font-semibold ${
                        info.value === 'Open to Work'
                          ? 'text-green-400'
                          : darkMode
                            ? 'text-white'
                            : 'text-gray-900'
                      }`}
                    >
                      {info.value}
                    </p>
                  </div>
                ))}
              </motion.div>

              {/* Animated Sections */}
              <motion.div
                variants={stagger}
                initial='hidden'
                animate='visible'
              >
                {/* About */}
                <Section icon={User} title={texts.sections.about} darkMode={darkMode}>
                  <p
                    className={`text-sm leading-relaxed ${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}
                  >
                    {data.about}
                  </p>
                </Section>

                {/* Experience */}
                <Section icon={Briefcase} title={texts.sections.experience} darkMode={darkMode}>
                  {data.experience.map((exp) => (
                    <div
                      key={exp.role}
                      className={`p-4 sm:p-5 rounded-xl ${
                        darkMode ? 'bg-white/5' : 'bg-gray-50'
                      }`}
                    >
                      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2.5 gap-1'>
                        <div>
                          <p
                            className={`font-semibold ${
                              darkMode ? 'text-white' : 'text-gray-900'
                            }`}
                          >
                            {exp.role}
                          </p>
                          <p className='text-blue-500 text-sm font-medium'>
                            {exp.company}
                          </p>
                        </div>
                        <div className='flex items-center gap-1 mt-1 sm:mt-0'>
                          <Calendar className='w-3 h-3 text-gray-400' />
                          <span
                            className={`text-xs ${
                              darkMode ? 'text-gray-400' : 'text-gray-500'
                            }`}
                          >
                            {exp.period}
                          </span>
                        </div>
                      </div>
                      <ul className='mt-3 space-y-1.5'>
                        {exp.highlights.map((h, i) => (
                          <li
                            key={i}
                            className={`flex items-start gap-2 text-xs ${
                              darkMode ? 'text-gray-300' : 'text-gray-600'
                            }`}
                          >
                            <span className='mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0' />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </Section>

                {/* Education */}
                <Section icon={GraduationCap} title={texts.sections.education} darkMode={darkMode}>
                  <div className='space-y-4'>
                    {data.education.map((edu, idx) => (
                      <div
                        key={edu.degree}
                        className={`relative flex gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl ${
                          darkMode ? 'bg-white/5' : 'bg-gray-50'
                        }`}
                      >
                        {/* Timeline dot */}
                        <div className='flex flex-col items-center pt-1'>
                          <div
                            className={`w-3 h-3 rounded-full shrink-0 ${
                              edu.status === 'Pursuing'
                                ? 'bg-blue-500 animate-pulse'
                                : 'bg-green-500'
                            }`}
                          />
                          {idx < data.education.length - 1 && (
                            <div
                              className={`w-0.5 flex-1 mt-2 rounded-full ${
                                darkMode ? 'bg-white/10' : 'bg-gray-200'
                              }`}
                            />
                          )}
                        </div>

                        {/* Content */}
                        <div className='flex-1 min-w-0'>
                          <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2'>
                            <p
                              className={`font-semibold text-sm sm:text-base ${
                                darkMode ? 'text-white' : 'text-gray-900'
                              }`}
                            >
                              {edu.degree}
                            </p>
                            <span
                              className={`text-xs px-2.5 py-1 rounded-full font-medium w-fit ${
                                edu.status === 'Pursuing'
                                  ? darkMode
                                    ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                                    : 'bg-blue-50 text-blue-600 border border-blue-200'
                                  : darkMode
                                    ? 'bg-green-500/15 text-green-400 border border-green-500/20'
                                    : 'bg-green-50 text-green-600 border border-green-200'
                              }`}
                            >
                              {edu.status}
                            </span>
                          </div>
                          <p
                            className={`text-sm mt-1 ${
                              darkMode ? 'text-gray-400' : 'text-gray-500'
                            }`}
                          >
                            {edu.school}
                          </p>
                          <div className='flex flex-wrap items-center gap-2 mt-3'>
                            <span
                              className={`text-xs px-2.5 py-1 rounded-full ${
                                darkMode
                                  ? 'bg-white/10 text-gray-300'
                                  : 'bg-gray-200 text-gray-600'
                              }`}
                            >
                              {edu.year}
                            </span>
                            {edu.detail && (
                              <span
                                className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                                  darkMode
                                    ? 'bg-blue-500/10 text-blue-400'
                                    : 'bg-blue-50 text-blue-600'
                                }`}
                              >
                                {edu.detail}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Section>

                {/* Certifications */}
                <Section icon={Award} title={texts.sections.certifications} darkMode={darkMode}>
                  <div className='flex flex-wrap gap-2.5'>
                    {data.certifications.map((cert) => (
                      <span
                        key={cert}
                        className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium ${
                          darkMode
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            : 'bg-blue-50 text-blue-600 border border-blue-200'
                        }`}
                      >
                        <span className='w-1.5 h-1.5 rounded-full bg-blue-500' />
                        {cert}
                      </span>
                    ))}
                  </div>
                </Section>
              </motion.div>

              {/* ── Footer Actions ───────────────────────── */}
              <motion.div
                variants={fadeUp}
                className='flex flex-col sm:flex-row gap-3 mt-7 sm:mt-9 pt-6 sm:pt-7 border-t border-gray-200/10'
              >
                <a
                  href={CV}
                  download='ayush_gupta_resume.pdf'
                  className='flex-1 inline-flex items-center justify-center gap-2 py-3 sm:py-3.5 px-5 sm:px-6 bg-linear-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold text-sm hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all duration-300'
                >
                  <Download className='w-4 h-4' />
                  {texts.downloadResume}
                </a>
                <a
                  href='#contact'
                  onClick={goToContact}
                  className={`flex-1 inline-flex items-center justify-center gap-2 py-3 sm:py-3.5 px-5 sm:px-6 border-2 border-blue-500 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    darkMode
                      ? 'text-white hover:bg-blue-500/10'
                      : 'text-gray-800 hover:bg-blue-50'
                  }`}
                >
                  <Mail className='w-4 h-4' />
                  {texts.getInTouch}
                </a>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

AboutModal.propTypes = {
  /** Whether the modal is open */
  isOpen: PropTypes.bool.isRequired,
  /** Function to close the modal */
  onClose: PropTypes.func.isRequired,
  /** Whether dark mode is active */
  darkMode: PropTypes.bool.isRequired,
}

export default AboutModal
