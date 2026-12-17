import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import PropTypes from 'prop-types'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, ChevronDown, ExternalLink, X, ChevronLeft, ChevronRight, Download } from 'lucide-react'
import { CERTIFICATIONS, CERTIFICATIONS_SECTION } from '../../config/certificationsdata.js'
import { useModalA11y, useScrollLock } from '../../hooks/useModal'

const INITIAL_COUNT = 3

/**
 * Certifications Section Component
 * Displays certificate image cards with hover zoom, overlay details, and Show More.
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 */
const Certifications = ({ darkMode }) => {
    const [showAll, setShowAll] = useState(false)
    const [selectedCert, setSelectedCert] = useState(null)
    const visibleCerts = showAll ? CERTIFICATIONS : CERTIFICATIONS.slice(0, INITIAL_COUNT)

    const modalCardRef = useRef(null)

    const openModal = (cert) => setSelectedCert(cert)
    const closeModal = () => setSelectedCert(null)

    const navigateCert = (direction) => {
        if (!selectedCert) return
        const currentIndex = CERTIFICATIONS.findIndex(c => c.id === selectedCert.id)
        const nextIndex = direction === 'next'
            ? (currentIndex + 1) % CERTIFICATIONS.length
            : (currentIndex - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
        setSelectedCert(CERTIFICATIONS[nextIndex])
    }

    // Dialog semantics: scroll lock, focus trap, Escape + focus restore
    useScrollLock(!!selectedCert)
    useModalA11y({ isOpen: !!selectedCert, onClose: closeModal, contentRef: modalCardRef })

    // Arrow-key navigation for modal
    useEffect(() => {
        if (!selectedCert) return
        const currentIndex = CERTIFICATIONS.findIndex(c => c.id === selectedCert.id)
        const handleKey = (e) => {
            if (e.key === 'ArrowLeft') {
                const prevIdx = (currentIndex - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
                setSelectedCert(CERTIFICATIONS[prevIdx])
            }
            if (e.key === 'ArrowRight') {
                const nextIdx = (currentIndex + 1) % CERTIFICATIONS.length
                setSelectedCert(CERTIFICATIONS[nextIdx])
            }
        }
        window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    }, [selectedCert])

    // Touch swipe gestures for modal
    const touchStartX = useRef(0)
    const touchStartY = useRef(0)
    const [swipeOffset, setSwipeOffset] = useState(0)
    const [isSwiping, setIsSwiping] = useState(false)

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX
        touchStartY.current = e.touches[0].clientY
        setIsSwiping(true)
    }

    const handleTouchMove = (e) => {
        if (!isSwiping) return
        const diffX = e.touches[0].clientX - touchStartX.current
        const diffY = e.touches[0].clientY - touchStartY.current
        // Only horizontal swipe if horizontal > vertical
        if (Math.abs(diffX) > Math.abs(diffY)) {
            setSwipeOffset(diffX)
        }
    }

    const handleTouchEnd = () => {
        setIsSwiping(false)
        const offset = swipeOffset
        setSwipeOffset(0)

        if (Math.abs(offset) > 80 && selectedCert) {
            const idx = CERTIFICATIONS.findIndex(c => c.id === selectedCert.id)
            const next = offset > 0
                ? (idx - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
                : (idx + 1) % CERTIFICATIONS.length
            setSelectedCert(CERTIFICATIONS[next])
        }
    }

    return (
        <section
            id='certifications'
            className='relative py-10 sm:py-16 lg:py-20 overflow-hidden'
        >                {/* Background decoration */}
                <div
                    className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl pointer-events-none'
                    style={{ background: 'linear-gradient(to right, #3b82f6, #06b6d4)' }}
                />

                <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative'>
                {/* Section Header */}
                <div className='text-center mb-10 sm:mb-14' data-aos='fade-up'>
                    <h2
                        className='text-3xl sm:text-4xl font-bold mb-3'
                        style={{ color: darkMode ? 'white' : '#1f2937' }}
                    >
                        {CERTIFICATIONS_SECTION.heading}{' '}
                        <span
                            style={{
                                background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text',
                                color: 'transparent',
                            }}
                        >
                            {CERTIFICATIONS_SECTION.headingHighlight}
                        </span>
                    </h2>
                    <p
                        className='max-w-xl mx-auto text-base sm:text-lg'
                        style={{ color: darkMode ? '#d1d5db' : '#6b7280' }}
                    >
                        {CERTIFICATIONS_SECTION.subtitle}
                    </p>
                </div>

                {/* Cards Grid */}
                <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 mb-8'>
                    <AnimatePresence>
                        {visibleCerts.map((cert, index) => (
                            <motion.div
                                key={cert.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className='group rounded-2xl border overflow-hidden
                                transition-all duration-300 hover:-translate-y-2
                                hover:shadow-[0_12px_40px_rgba(59,130,246,0.2)]
                                active:scale-[0.99]
                                hover:border-blue-500/30'
                                style={{
                                    background: darkMode
                                        ? 'linear-gradient(135deg, #1f2937, #111827)'
                                        : 'linear-gradient(135deg, #ffffff, #f9fafb)',
                                    borderColor: darkMode ? '#374151' : '#e5e7eb',
                                }}
                            >
                                {/* Certificate Image */}
                                <div className='relative h-40 sm:h-48 lg:h-52 overflow-hidden'>
                                    <img
                                        src={cert.image}
                                        alt={`Certificate: ${cert.title}`}
                                        width={1672}
                                        height={941}
                                        loading='lazy'
                                        decoding='async'
                                        className='w-full h-full object-cover
                                        group-hover:scale-110 transition-transform duration-500 ease-out'
                                    />

                                    {/* Overlay — real button so keyboard users can open it too */}
                                    <button
                                        type='button'
                                        aria-label={`View certificate: ${cert.title}`}
                                        className='hidden sm:flex absolute inset-0 w-full items-center justify-center
                                        opacity-0 group-hover:opacity-100 focus-visible:opacity-100
                                        transition-opacity duration-500 cursor-pointer'
                                        style={{
                                            background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)',
                                        }}
                                        onClick={() => openModal(cert)}
                                    >
                                        <div className='flex gap-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500'>
                                            <span
                                                className='px-4 py-2 text-xs font-semibold text-white rounded-lg
                                                bg-white/20 backdrop-blur-sm border border-white/30
                                                flex items-center gap-1.5 pointer-events-none'
                                            >
                                                <ExternalLink className='w-3.5 h-3.5' />
                                                {CERTIFICATIONS_SECTION.viewCertificate}
                                            </span>
                                        </div>
                                    </button>

                                    {/* Gradient border bottom */}
                                    <div
                                        className={`absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r ${cert.color}`}
                                    />
                                </div>

                                {/* Card Content */}
                                <div className='p-4 sm:p-5'>
                                    {/* Title */}
                                    <h3
                                        className='text-sm sm:text-base font-bold mb-2 leading-snug
                                        group-hover:text-blue-400 transition-colors duration-300'
                                        style={{ color: darkMode ? 'white' : '#1f2937' }}
                                    >
                                        {cert.title}
                                    </h3>

                                    {/* Issuer + Date */}
                                    <div className='flex items-center gap-2'>
                                        <span
                                            className='inline-flex items-center px-2 py-0.5 text-[10px] sm:text-xs font-semibold rounded-md
                                            bg-blue-500/10 text-blue-500 border border-blue-500/20'
                                        >
                                            🏢 {cert.issuer}
                                        </span>
                                        <span
                                            className='inline-flex items-center px-2 py-0.5 text-[10px] sm:text-xs font-semibold rounded-md'
                                            style={{
                                                backgroundColor: darkMode ? '#374151' : '#f3f4f6',
                                                color: darkMode ? '#d1d5db' : '#4b5563',
                                            }}
                                        >
                                            📅 {cert.date}
                                        </span>
                                    </div>

                                    {/* View button — mobile only */}
                                    <button
                                        className='sm:hidden mt-3 w-full min-h-11 text-xs font-semibold
                                        rounded-lg flex items-center justify-center gap-1.5
                                        transition-all duration-300 active:scale-[0.98] cursor-pointer'
                                        style={{
                                            background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                                            color: 'white',
                                        }}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            openModal(cert)
                                        }}
                                    >
                                        <ExternalLink className='w-3.5 h-3.5' />
                                        {CERTIFICATIONS_SECTION.viewCertificate}
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* ═══ Certificate Modal ═══ */}
                {createPortal(
                    <AnimatePresence>
                    {selectedCert && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className='fixed inset-0 z-50 flex items-center justify-center p-4'
                            style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
                            onClick={closeModal}
                        >
                            <motion.div
                                ref={modalCardRef}
                                role='dialog'
                                aria-modal='true'
                                aria-labelledby='cert-modal-title'
                                tabIndex={-1}
                                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                                onClick={(e) => e.stopPropagation()}
                                className='relative w-full max-w-lg sm:max-w-2xl lg:max-w-3xl rounded-2xl overflow-hidden shadow-2xl
                                max-h-[85dvh] flex flex-col outline-none'
                                style={{
                                    background: darkMode
                                        ? 'linear-gradient(135deg, #1f2937, #111827)'
                                        : 'linear-gradient(135deg, #ffffff, #f9fafb)',
                                    border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                                }}
                            >
                                {/* Close button */}
                                <button
                                    type='button'
                                    onClick={closeModal}
                                    aria-label='Close certificate preview'
                                    className='absolute top-3 right-3 z-10 w-8 h-8 rounded-full
                                    flex items-center justify-center transition-all duration-300
                                    hover:scale-110 cursor-pointer'
                                    style={{
                                        backgroundColor: darkMode ? '#374151' : '#f3f4f6',
                                        color: darkMode ? 'white' : '#374151',
                                    }}
                                >
                                    <X className='w-4 h-4' />
                                </button>

                                {/* Nav arrows — bottom on mobile, sides on desktop */}
                                <button
                                    type='button'
                                    onClick={() => navigateCert('prev')}
                                    aria-label='Previous certificate'
                                    className='absolute left-2 top-1/2 -translate-y-1/2 z-10
                                    w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full flex items-center justify-center
                                    transition-all duration-300 hover:scale-110 cursor-pointer
                                    hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                                    style={{
                                        backgroundColor: darkMode ? '#374151' : '#f3f4f6',
                                        color: darkMode ? 'white' : '#374151',
                                    }}
                                >
                                    <ChevronLeft className='w-5 h-5' />
                                </button>
                                <button
                                    type='button'
                                    onClick={() => navigateCert('next')}
                                    aria-label='Next certificate'
                                    className='absolute right-2 top-1/2 -translate-y-1/2 z-10
                                    w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full flex items-center justify-center
                                    transition-all duration-300 hover:scale-110 cursor-pointer
                                    hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                                    style={{
                                        backgroundColor: darkMode ? '#374151' : '#f3f4f6',
                                        color: darkMode ? 'white' : '#374151',
                                    }}
                                >
                                    <ChevronRight className='w-5 h-5' />
                                </button>

                                {/* Scrollable content */}
                                <div className='overflow-y-auto flex-1'>
                                    {/* Certificate Image — swipeable */}
                                    <div
                                        className='relative touch-pan-y'
                                        onTouchStart={handleTouchStart}
                                        onTouchMove={handleTouchMove}
                                        onTouchEnd={handleTouchEnd}
                                    >
                                        <img
                                            src={selectedCert.image}
                                            alt={`Certificate: ${selectedCert.title}`}
                                            width={1672}
                                            height={941}
                                            className='w-full h-auto object-contain transition-transform duration-200'
                                            style={{
                                                transform: `translateX(${swipeOffset}px)`,
                                                opacity: Math.max(0.5, 1 - Math.abs(swipeOffset) / 300),
                                            }}
                                        />
                                        {/* Swipe direction indicator */}
                                        {Math.abs(swipeOffset) > 30 && (
                                            <div
                                                className='absolute top-1/2 -translate-y-1/2 text-white text-2xl font-bold
                                                pointer-events-none transition-opacity duration-200'
                                                style={{
                                                    [swipeOffset > 0 ? 'left' : 'right']: '12px',
                                                    opacity: Math.min(1, Math.abs(swipeOffset) / 80),
                                                }}
                                            >
                                                {swipeOffset > 0 ? '‹' : '›'}
                                            </div>
                                        )}
                                    </div>

                                    {/* Certificate Details */}
                                    <div className='p-4 sm:p-6'>
                                        <h3
                                            id='cert-modal-title'
                                            className='text-base sm:text-xl font-bold mb-2'
                                            style={{ color: darkMode ? 'white' : '#1f2937' }}
                                        >
                                            {selectedCert.title}
                                        </h3>
                                        <div className='flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4'>
                                            <span
                                                className='inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs font-semibold rounded-md sm:rounded-lg
                                                bg-blue-500/10 text-blue-500 border border-blue-500/20'
                                            >
                                                🏢 {selectedCert.issuer}
                                            </span>
                                            <span
                                                className='inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs font-semibold rounded-md sm:rounded-lg'
                                                style={{
                                                    backgroundColor: darkMode ? '#374151' : '#f3f4f6',
                                                    color: darkMode ? '#d1d5db' : '#4b5563',
                                                }}
                                            >
                                                📅 {selectedCert.date}
                                            </span>
                                        </div>

                                        {/* Download button */}
                                        <a
                                            href={selectedCert.image}
                                            download={`${selectedCert.title.replace(/\s+/g, '_')}.webp`}
                                            className='inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold
                                            text-white rounded-lg bg-linear-to-r from-blue-500 to-cyan-500
                                            hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300'
                                        >
                                            <Download className='w-3.5 h-3.5 sm:w-4 sm:h-4' />
                                            {CERTIFICATIONS_SECTION.downloadLabel}
                                        </a>
                                    </div>
                                </div>

                                {/* Counter — sticky bottom */}
                                <div className='px-4 sm:px-6 py-3 border-t flex items-center justify-between'
                                    style={{ borderColor: darkMode ? '#374151' : '#e5e7eb' }}>
                                    <span
                                        className='text-xs font-medium'
                                        style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}
                                    >
                                        {CERTIFICATIONS.findIndex(c => c.id === selectedCert.id) + 1} / {CERTIFICATIONS.length}
                                    </span>
                                    {/* Mobile hint */}
                                    <span className='sm:hidden text-[10px]'
                                        style={{ color: darkMode ? '#4b5563' : '#9ca3af' }}>
                                        {CERTIFICATIONS_SECTION.swipeHint}
                                    </span>
                                    {/* Desktop keyboard hint */}
                                    <span className='hidden sm:inline text-[11px]'
                                        style={{ color: darkMode ? '#4b5563' : '#9ca3af' }}>
                                        {CERTIFICATIONS_SECTION.keyboardHint}
                                    </span>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                    </AnimatePresence>,
                    document.body,
                )}

                {/* View All / Show Less Button */}
                {CERTIFICATIONS.length > INITIAL_COUNT && (
                    <div className='text-center' data-aos='fade-up' data-aos-delay='100'>
                        <motion.button
                            type='button'
                            onClick={() => setShowAll(!showAll)}
                            aria-expanded={showAll}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            className='inline-flex items-center gap-2 px-6 min-h-12
                            text-sm font-semibold text-white rounded-xl
                            bg-linear-to-r from-blue-500 to-cyan-500
                            hover:shadow-lg hover:shadow-blue-500/25
                            transition-all duration-300 cursor-pointer'
                        >
                            <Award className='w-4 h-4' />
                            <span>{showAll ? CERTIFICATIONS_SECTION.showLessLabel : CERTIFICATIONS_SECTION.viewAllLabel(CERTIFICATIONS.length - visibleCerts.length)}</span>
                            <ChevronDown
                                className={`w-4 h-4 transition-transform duration-300
                                ${showAll ? 'rotate-180' : ''}`}
                            />
                        </motion.button>
                    </div>
                )}
            </div>
        </section>
    )
}

Certifications.propTypes = {
    /** Whether dark mode is active */
    darkMode: PropTypes.bool.isRequired,
}

export default Certifications
