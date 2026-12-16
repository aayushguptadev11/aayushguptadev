import { useRef } from 'react'
import { createPortal } from 'react-dom'
import PropTypes from 'prop-types'
import { motion, AnimatePresence } from 'framer-motion'
import { X, FileText, Download } from 'lucide-react'
import { useModalA11y, useScrollLock } from '../../hooks/useModal'
import { RESUME_MODAL_TEXTS } from '../../config/modals.js'
import CV from '../../assets/pdf/Resume.pdf'

// The PDF toolbar and side panes are hidden so visitors can only read.
// The scrollbar stays visible so users know there is more content below.
const READ_ONLY_PDF = `${CV}#toolbar=0&navpanes=0&view=FitH`

const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const modal = {
  hidden: { opacity: 0, scale: 0.94, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', damping: 26, stiffness: 300 },
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    y: 30,
    transition: { duration: 0.2 },
  },
}

/**
 * ResumeModal — Read-only resume PDF viewer in a centered popup.
 * Has a download button next to the close button.
 *
 * @param {Object}   props
 * @param {boolean}  props.isOpen   - Controls visibility
 * @param {Function} props.onClose  - Called when modal should close
 * @param {boolean}  props.darkMode - Dark mode toggle
 */
const ResumeModal = ({ isOpen, onClose, darkMode }) => {
  const texts = RESUME_MODAL_TEXTS
  const cardRef = useRef(null)
  const titleId = 'resume-modal-title'

  useScrollLock(isOpen)
  useModalA11y({ isOpen, onClose, contentRef: cardRef })

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key='resume-modal-backdrop'
          variants={backdrop}
          initial='hidden'
          animate='visible'
          exit='exit'
          onClick={onClose}
          className='fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 safe-top safe-bottom'
          style={{ backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
        >
          <motion.div
            key='resume-modal-card'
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
            onContextMenu={(e) => e.preventDefault()}
            className={`relative w-full max-w-4xl max-h-[92dvh] sm:h-[90dvh] flex flex-col rounded-2xl shadow-2xl overflow-y-auto sm:overflow-hidden text-left outline-none ${
              darkMode
                ? 'bg-gray-900 border border-white/10'
                : 'bg-white border border-gray-200'
            }`}
          >
            {/* ── Header ──────────────────────────────────── */}
            <div className='relative flex items-center justify-between gap-2 sm:gap-3 px-4 sm:px-6 py-3.5 sm:py-4 bg-linear-to-r from-blue-500 via-cyan-500 to-blue-600 shrink-0'>
              <div className='flex items-center gap-3 min-w-0'>
                <div className='w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0'>
                  <FileText className='w-4 h-4 text-white' />
                </div>
                <div className='min-w-0'>
                  <h2 id={titleId} className='text-base sm:text-lg font-bold text-white truncate'>
                    {texts.title}
                  </h2>
                  <p className='text-[11px] sm:text-xs text-white/80 truncate'>
                    {texts.subtitle}
                  </p>
                </div>
              </div>

              <div className='flex items-center gap-2 shrink-0'>
                <a
                  href={CV}
                  download={texts.downloadFileName}
                  className='inline-flex items-center gap-1.5 h-9 px-3 sm:px-4 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-white/70 transition-colors'
                  aria-label='Download resume PDF'
                >
                  <Download className='w-4 h-4' />
                  <span>{texts.downloadLabel}</span>
                </a>

                <button
                  type='button'
                  onClick={onClose}
                  className='w-9 h-9 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center hover:bg-black/40 focus-visible:ring-2 focus-visible:ring-white/70 transition-colors shrink-0'
                  aria-label={texts.closeLabel}
                >
                  <X className='w-4 h-4 text-white' />
                </button>
              </div>
            </div>

            {/* ── PDF Viewer (read-only) ──────────────────── */}
            <div
              className={`sm:flex-1 sm:min-h-0 p-2 sm:p-3 ${
                darkMode ? 'bg-gray-950' : 'bg-gray-100'
              }`}
            >
              {/* Mobile: A4 aspect box hugs the page (no empty space). Desktop: fill the card. */}
              <iframe
                src={READ_ONLY_PDF}
                title={texts.frameTitle}
                className='w-full aspect-[210/297] sm:aspect-auto sm:h-full rounded-xl border-0 bg-white'
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

ResumeModal.propTypes = {
  /** Whether the modal is open */
  isOpen: PropTypes.bool.isRequired,
  /** Function to close the modal */
  onClose: PropTypes.func.isRequired,
  /** Whether dark mode is active */
  darkMode: PropTypes.bool.isRequired,
}

export default ResumeModal
