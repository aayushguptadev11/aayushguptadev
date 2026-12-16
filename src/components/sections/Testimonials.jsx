import { useState, useEffect, useCallback, useRef } from 'react'
import PropTypes from 'prop-types'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Pause, Play } from 'lucide-react'
import { FaStar } from 'react-icons/fa'
import { TESTIMONIALS, TESTIMONIALS_SECTION } from '../../config/testimonialsdata.js'

/**
 * Testimonials Section Component
 * Auto-rotating carousel with star ratings, quote styling, and navigation.
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 */
const Testimonials = ({ darkMode }) => {
    const [current, setCurrent] = useState(0)
    const [isAutoPlaying, setIsAutoPlaying] = useState(true)
    const [isHovering, setIsHovering] = useState(false)
    const [isInView, setIsInView] = useState(false)
    const total = TESTIMONIALS.length
    const sectionRef = useRef(null)

    // Only run the slideshow while it is actually on screen (and not hovered/paused)
    const isPlaying = isAutoPlaying && !isHovering && isInView

    const next = useCallback(() => {
        setCurrent((prev) => (prev + 1) % total)
    }, [total])

    const prev = useCallback(() => {
        setCurrent((prev) => (prev - 1 + total) % total)
    }, [total])

    const goTo = (index) => setCurrent(index)

    // Track visibility so the timer never burns cycles off-screen
    useEffect(() => {
        const element = sectionRef.current
        if (!element || typeof IntersectionObserver === 'undefined') {
            setIsInView(true)
            return undefined
        }
        const observer = new IntersectionObserver(
            ([entry]) => setIsInView(entry.isIntersecting),
            { threshold: 0.15 }
        )
        observer.observe(element)
        return () => observer.disconnect()
    }, [])

    // Pause on hover (desktop)
    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => setIsHovering(false)

    // Touch swipe support (mobile)
    const touchStartX = useRef(0)
    const touchEndX = useRef(0)
    const resumeTimerRef = useRef(null)

    // Drop the pending resume timer if the section unmounts
    useEffect(() => () => window.clearTimeout(resumeTimerRef.current), [])

    const handleTouchStart = (e) => {
        window.clearTimeout(resumeTimerRef.current)
        touchStartX.current = e.touches[0].clientX
        touchEndX.current = e.touches[0].clientX
        setIsHovering(true)
    }

    const handleTouchMove = (e) => {
        touchEndX.current = e.touches[0].clientX
    }

    const handleTouchEnd = () => {
        const diff = touchStartX.current - touchEndX.current
        if (Math.abs(diff) > 50) {
            if (diff > 0) next()
            else prev()
        }
        window.clearTimeout(resumeTimerRef.current)
        resumeTimerRef.current = window.setTimeout(() => setIsHovering(false), 6000)
    }

    const item = TESTIMONIALS[current]
    const prevItem = TESTIMONIALS[(current - 1 + total) % total]
    const nextItem = TESTIMONIALS[(current + 1) % total]

    // Auto-play progress + slide change.
    // The bar is written straight to the DOM so ticking never re-renders the section.
    const progressValueRef = useRef(0)
    const progressBarRef = useRef(null)

    const paintProgress = (value) => {
        if (progressBarRef.current) progressBarRef.current.style.width = `${value}%`
    }

    useEffect(() => {
        progressValueRef.current = 0
        paintProgress(0)
        if (!isPlaying) return undefined

        const TICK_MS = 100
        const DURATION_MS = 4000
        const INCREMENT = (100 / DURATION_MS) * TICK_MS

        const interval = window.setInterval(() => {
            progressValueRef.current += INCREMENT
            if (progressValueRef.current >= 100) {
                progressValueRef.current = 0
                setCurrent((p) => (p + 1) % total)
            }
            paintProgress(progressValueRef.current)
        }, TICK_MS)
        return () => window.clearInterval(interval)
    }, [isPlaying, current, total])

    return (
        <section
            id='testimonials'
            ref={sectionRef}
            className='relative py-10 sm:py-16 lg:py-20 overflow-hidden'
        >
            {/* Background decoration */}
            <div
                className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-5 blur-3xl pointer-events-none'
                style={{ background: 'linear-gradient(to right, #3b82f6, #06b6d4)' }}
            />

            <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                {/* Section Header */}
                <div className='text-center mb-10 sm:mb-14' data-aos='fade-up'>
                    <h2
                        className='text-3xl sm:text-4xl font-bold mb-3'
                        style={{ color: darkMode ? 'white' : '#1f2937' }}
                    >
                        {TESTIMONIALS_SECTION.heading}{' '}
                        <span
                            style={{
                                background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text',
                                color: 'transparent',
                            }}
                        >
                            {TESTIMONIALS_SECTION.headingHighlight}
                        </span>
                    </h2>
                    <p
                        className='max-w-xl mx-auto text-base sm:text-lg'
                        style={{ color: darkMode ? '#d1d5db' : '#6b7280' }}
                    >
                        {TESTIMONIALS_SECTION.subtitle}
                    </p>
                </div>

                {/* Carousel */}
                <div
                    className='max-w-4xl mx-auto relative'
                    role='region'
                    aria-roledescription='carousel'
                    aria-label='Testimonials'
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    data-aos='fade-up'
                    data-aos-delay='100'
                >
                    {/* Desktop peek cards — left */}
                    <div
                        className='hidden xl:block absolute top-1/2 -left-4 -translate-y-1/2
                        w-48 xl:w-56 rounded-2xl p-5 border opacity-40 scale-90 pointer-events-none'
                        style={{
                            background: darkMode
                                ? 'linear-gradient(135deg, #1f2937, #111827)'
                                : 'linear-gradient(135deg, #ffffff, #f9fafb)',
                            borderColor: darkMode ? '#374151' : '#e5e7eb',
                        }}
                    >
                        <FaStar className='w-3 h-3 text-yellow-400 mb-2' />
                        <p className='text-xs leading-relaxed line-clamp-3'
                            style={{ color: darkMode ? '#6b7280' : '#9ca3af', fontStyle: 'italic' }}>
                            "{prevItem.quote}"
                        </p>
                        <div className='flex items-center gap-2 mt-3'>
                            <img src={prevItem.image} alt={prevItem.name}
                                width={28} height={28}
                                className='w-7 h-7 rounded-full object-cover' />
                            <span className='text-[10px] font-medium'
                                style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}>
                                {prevItem.name}
                            </span>
                        </div>
                    </div>

                    {/* Desktop peek cards — right */}
                    <div
                        className='hidden xl:block absolute top-1/2 -right-4 -translate-y-1/2
                        w-48 xl:w-56 rounded-2xl p-5 border opacity-40 scale-90 pointer-events-none'
                        style={{
                            background: darkMode
                                ? 'linear-gradient(135deg, #1f2937, #111827)'
                                : 'linear-gradient(135deg, #ffffff, #f9fafb)',
                            borderColor: darkMode ? '#374151' : '#e5e7eb',
                        }}
                    >
                        <FaStar className='w-3 h-3 text-yellow-400 mb-2' />
                        <p className='text-xs leading-relaxed line-clamp-3'
                            style={{ color: darkMode ? '#6b7280' : '#9ca3af', fontStyle: 'italic' }}>
                            "{nextItem.quote}"
                        </p>
                        <div className='flex items-center gap-2 mt-3'>
                            <img src={nextItem.image} alt={nextItem.name}
                                width={28} height={28}
                                className='w-7 h-7 rounded-full object-cover' />
                            <span className='text-[10px] font-medium'
                                style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}>
                                {nextItem.name}
                            </span>
                        </div>
                    </div>

                    {/* Main Card */}
                    <div
                        className='relative rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 border lg:mx-16
                        transition-shadow duration-500'
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        style={{
                            background: darkMode
                                ? 'linear-gradient(135deg, #1f2937, #111827)'
                                : 'linear-gradient(135deg, #ffffff, #f9fafb)',
                            borderColor: darkMode ? '#374151' : '#e5e7eb',
                            boxShadow: '0 8px 40px rgba(59,130,246,0.08)',
                        }}
                    >
                        {/* Big quote icon */}
                        <div className='absolute top-4 right-6 sm:top-6 sm:right-8 opacity-10'>
                            <Quote
                                className='w-16 h-16 sm:w-24 sm:h-24'
                                style={{ color: '#3b82f6' }}
                            />
                        </div>

                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -30 }}
                                transition={{ duration: 0.4 }}
                            >
                                {/* Stars */}
                                <div className='flex gap-1 mb-4 sm:mb-6'>
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <FaStar
                                            key={i}
                                            className={`w-4 h-4 sm:w-5 sm:h-5 ${
                                                i < item.rating ? 'text-yellow-400' : 'text-gray-300'
                                            }`}
                                        />
                                    ))}
                                </div>

                                {/* Quote text — announced only when the slideshow is paused,
                                    so auto-rotation doesn't flood screen readers (WCAG 2.2.2) */}
                                <p
                                    className='text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8 relative z-10'
                                    aria-live={isAutoPlaying ? 'off' : 'polite'}
                                    aria-atomic='true'
                                    style={{
                                        color: darkMode ? '#d1d5db' : '#4b5563',
                                        fontStyle: 'italic',
                                    }}
                                >
                                    "{item.quote}"
                                </p>

                                {/* Author */}
                                <div className='flex items-center gap-3 sm:gap-4'>
                                    {/* Avatar */}
                                    <div className='relative'>
                                        <div
                                            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden
                                            ring-2 ring-blue-500/30 ring-offset-2 ${
                                                darkMode
                                                    ? '[--tw-ring-offset-color:#0d182e]'
                                                    : '[--tw-ring-offset-color:#f9fafb]'
                                            }`}
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                width={56} height={56}
                                                loading='lazy'
                                                decoding='async'
                                                className='w-full h-full object-cover'
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <h3
                                            className='font-bold text-sm sm:text-base'
                                            style={{ color: darkMode ? 'white' : '#1f2937' }}
                                        >
                                            {item.name}
                                        </h3>
                                        <p
                                            className='text-xs sm:text-sm'
                                            style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                                        >
                                            {item.role}
                                        </p>
                                        <p
                                            className='text-xs font-medium text-blue-500'
                                        >
                                            {item.company}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation Arrows — hidden on mobile */}
                    <button
                        onClick={prev}
                        className='hidden sm:flex absolute -left-4 xl:-left-16 top-1/2 -translate-y-1/2
                        w-11 h-11 lg:w-12 lg:h-12 rounded-full items-center justify-center
                        transition-all duration-300 hover:scale-110 cursor-pointer
                        hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                        style={{
                            background: darkMode ? '#1f2937' : '#ffffff',
                            border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                            color: darkMode ? 'white' : '#374151',
                        }}
                        aria-label='Previous testimonial'
                    >
                        <ChevronLeft className='w-5 h-5 lg:w-6 lg:h-6' />
                    </button>

                    <button
                        onClick={next}
                        className='hidden sm:flex absolute -right-4 xl:-right-16 top-1/2 -translate-y-1/2
                        w-11 h-11 lg:w-12 lg:h-12 rounded-full items-center justify-center
                        transition-all duration-300 hover:scale-110 cursor-pointer
                        hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                        style={{
                            background: darkMode ? '#1f2937' : '#ffffff',
                            border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                            color: darkMode ? 'white' : '#374151',
                        }}
                        aria-label='Next testimonial'
                    >
                        <ChevronRight className='w-5 h-5 lg:w-6 lg:h-6' />
                    </button>

                    {/* Dots + Counter */}
                    <div className='flex items-center justify-center gap-2 sm:gap-3 mt-5 sm:mt-8'>
                        {/* Dots — 44px tall hit area, visual dot inside */}
                        <div className='flex items-center gap-0.5 sm:gap-1'>
                            {TESTIMONIALS.map((_, index) => (
                                <button
                                    key={index}
                                    type='button'
                                    onClick={() => goTo(index)}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                    aria-current={current === index ? 'true' : undefined}
                                    className='group flex h-11 items-center px-2 cursor-pointer'
                                >
                                    <span
                                        className={`block rounded-full transition-all duration-300
                                            ${current === index
                                                ? 'w-7 sm:w-8 h-2 sm:h-2.5 bg-linear-to-r from-blue-500 to-cyan-500'
                                                : `w-2 sm:w-2.5 h-2 sm:h-2.5 ${darkMode ? 'bg-gray-600 group-hover:bg-gray-500' : 'bg-gray-300 group-hover:bg-gray-400'}`
                                            }`}
                                    />
                                </button>
                            ))}
                        </div>

                        {/* Pause / Play — required so auto-rotating content can be stopped (WCAG 2.2.2) */}
                        <button
                            type='button'
                            onClick={() => setIsAutoPlaying((playing) => !playing)}
                            aria-label={isAutoPlaying ? 'Pause testimonial slideshow' : 'Play testimonial slideshow'}
                            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 cursor-pointer
                                ${darkMode
                                    ? 'bg-gray-800 border-gray-700 text-gray-200 hover:text-white hover:border-blue-500/50'
                                    : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900 hover:border-blue-400'
                                }`}
                        >
                            {isAutoPlaying ? (
                                <Pause className='w-3.5 h-3.5' />
                            ) : (
                                <Play className='w-3.5 h-3.5' />
                            )}
                        </button>

                        {/* Counter — desktop only */}
                        <span className='hidden sm:inline text-xs font-medium'
                            style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}>
                            {current + 1} / {total}
                        </span>
                    </div>

                    {/* Auto-play progress bar — desktop only */}
                    <div className='hidden sm:block max-w-xs mx-auto mt-3'>
                        <div className='h-0.5 rounded-full overflow-hidden'
                            style={{ backgroundColor: darkMode ? '#374151' : '#e5e7eb' }}>
                            <div
                                ref={progressBarRef}
                                className='h-full w-0 rounded-full bg-linear-to-r from-blue-500 to-cyan-500 transition-[width] duration-100 ease-linear'
                            />
                        </div>
                    </div>

                    {/* Mobile swipe hint */}
                    <p className='sm:hidden text-center text-[10px] mt-3'
                        style={{ color: darkMode ? '#4b5563' : '#9ca3af' }}>
                        {TESTIMONIALS_SECTION.swipeHint}
                    </p>
                </div>
            </div>
        </section>
    )
}

Testimonials.propTypes = {
    /** Whether dark mode is active */
    darkMode: PropTypes.bool.isRequired,
}

export default Testimonials
