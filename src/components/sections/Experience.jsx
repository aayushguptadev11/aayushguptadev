import PropTypes from 'prop-types'
import { EDUCATION, EXPERIENCE_SECTION } from '../../config/educationdata.js'

/**
 * Experience / Education Timeline Section
 * Vertical timeline with alternating cards (left/right on desktop, stacked on mobile).
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 */
const Experience = ({ darkMode }) => {
    return (
        <section
            id='experience'
            className='relative py-10 sm:py-16 lg:py-20 overflow-hidden'
        >
            <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                {/* Section Header */}
                <div className='text-center mb-8 sm:mb-12 lg:mb-16' data-aos='fade-up'>
                    <h2
                        className='text-3xl sm:text-4xl font-bold mb-3'
                        style={{ color: darkMode ? 'white' : '#1f2937' }}
                    >
                        {EXPERIENCE_SECTION.heading}{' '}
                        <span
                            style={{
                                background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text',
                                color: 'transparent',
                            }}
                        >
                            {EXPERIENCE_SECTION.headingHighlight}
                        </span>
                    </h2>
                    <p
                        className='max-w-xl mx-auto text-base sm:text-lg'
                        style={{ color: darkMode ? '#d1d5db' : '#6b7280' }}
                    >
                        {EXPERIENCE_SECTION.subtitle}
                    </p>
                </div>

                {/* Timeline Container */}
                <div className='relative max-w-5xl mx-auto'>
                    {/* ── Desktop vertical line (center) ── */}
                    <div
                        className='absolute top-0 bottom-0 w-[3px] hidden lg:block'
                        style={{
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background:
                                'linear-gradient(to bottom, transparent 0%, #3b82f6 8%, #06b6d4 50%, #3b82f6 92%, transparent 100%)',
                        }}
                        data-aos='fade-in'
                        data-aos-delay='100'
                    />

                    {/* ── Mobile vertical line (left side) ── */}
                    <div
                        className='absolute top-0 bottom-0 w-0.5 lg:hidden'
                        style={{
                            left: '19px',
                            background:
                                'linear-gradient(to bottom, transparent 0%, #3b82f6 8%, #06b6d4 50%, #3b82f6 92%, transparent 100%)',
                        }}
                    />

                    {EDUCATION.map((item, index) => {
                        const Icon = item.icon
                        const isLeft = index % 2 === 0
                        const isPursuing = item.status === 'Pursuing'

                        return (
                            <div
                                key={item.id}
                                className='relative mb-8 sm:mb-12 lg:mb-16 last:mb-0'
                                data-aos={isLeft ? 'fade-right' : 'fade-left'}
                                data-aos-delay={`${Math.min(100, 50 + index * 25)}`}
                            >
                                {/* ═══════ DESKTOP LAYOUT ═══════ */}
                                <div className='hidden lg:grid' style={{ gridTemplateColumns: '1fr 80px 1fr' }}>
                                    {/* Left column */}
                                    <div className={`flex ${isLeft ? 'justify-end pr-8' : ''}`}>
                                        {isLeft && (
                                            <TimelineCard
                                                item={item}
                                                darkMode={darkMode}
                                                isPursuing={isPursuing}
                                            />
                                        )}
                                    </div>

                                    {/* Center dot */}
                                    <div className='flex flex-col items-center relative z-10'>
                                        {/* Dot */}
                                        <div
                                            className={`w-11 h-11 lg:w-13 lg:h-13 rounded-full flex items-center justify-center
                                            bg-linear-to-br ${item.color} shadow-lg
                                            ${isPursuing ? 'animate-pulse' : ''}
                                            hover:scale-110 transition-transform duration-300`}
                                            style={{
                                                boxShadow: isPursuing
                                                    ? '0 0 25px rgba(59,130,246,0.6), 0 0 50px rgba(59,130,246,0.25)'
                                                    : '0 4px 20px rgba(59,130,246,0.35)',
                                            }}
                                        >
                                            <Icon className='w-5 h-5 lg:w-6 lg:h-6 text-white' />
                                        </div>

                                        {/* Pulse ring for pursuing */}
                                        {isPursuing && (
                                            <div className='absolute top-0 left-1/2 -translate-x-1/2 w-11 h-11 lg:w-13 lg:h-13 rounded-full border-2 border-blue-500 animate-ping opacity-25' />
                                        )}
                                    </div>

                                    {/* Right column */}
                                    <div className={`flex ${!isLeft ? 'justify-start pl-8' : ''}`}>
                                        {!isLeft && (
                                            <TimelineCard
                                                item={item}
                                                darkMode={darkMode}
                                                isPursuing={isPursuing}
                                            />
                                        )}
                                    </div>
                                </div>

                                {/* ═══════ MOBILE LAYOUT ═══════ */}
                                <div className='flex lg:hidden items-start'>
                                    {/* Dot — centered on the 40px (left:19px + half dot width) */}
                                    <div className='relative z-10 flex-shrink-0 w-10 flex justify-center pt-1'>
                                        <div
                                            className={`w-9 h-9 rounded-full flex items-center justify-center
                                            bg-linear-to-br ${item.color} shadow-lg
                                            ${isPursuing ? 'animate-pulse' : ''}`}
                                            style={{
                                                boxShadow: isPursuing
                                                    ? '0 0 20px rgba(59,130,246,0.5)'
                                                    : '0 4px 15px rgba(59,130,246,0.3)',
                                            }}
                                        >
                                            <Icon className='w-4 h-4 text-white' />
                                        </div>
                                        {isPursuing && (
                                            <div className='absolute top-1 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full border-2 border-blue-500 animate-ping opacity-20' />
                                        )}
                                    </div>

                                    {/* Card */}
                                    <div className='flex-1 pl-3'>
                                        <TimelineCard
                                            item={item}
                                            darkMode={darkMode}
                                            isPursuing={isPursuing}
                                            mobile
                                        />
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

/**
 * Timeline Card Component
 */
const TimelineCard = ({ item, darkMode, isPursuing, mobile }) => {
    const Icon = item.icon

    return (
        <div
            className={`relative group rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 border w-full lg:max-w-md
            transition-all duration-300 hover:-translate-y-1
            hover:shadow-[0_8px_40px_rgba(59,130,246,0.15)]
            ${isPursuing ? 'border-blue-500/40' : ''}`}
            style={{
                background: darkMode
                    ? 'linear-gradient(135deg, #1f2937, #111827)'
                    : 'linear-gradient(135deg, #ffffff, #f9fafb)',
                borderColor: isPursuing
                    ? undefined
                    : (darkMode ? '#374151' : '#e5e7eb'),
            }}
        >
            {/* Pursuing badge */}
            {isPursuing && (
                <div className='absolute -top-2.5 right-3 sm:right-5'>
                    <span
                        className='px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-bold text-white rounded-full
                        bg-linear-to-r from-blue-500 to-cyan-500
                        shadow-lg shadow-blue-500/30'
                    >
                        {EXPERIENCE_SECTION.pursuingBadge}
                    </span>
                </div>
            )}

            {/* Card Header — icon hidden on mobile (timeline dot already shows it) */}
            <div className='flex items-start gap-2.5 sm:gap-3 mb-2 sm:mb-3'>
                {!mobile && (
                    <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center
                        bg-linear-to-br ${item.color} flex-shrink-0
                        group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                    >
                        <Icon className='w-5 h-5 text-white' />
                    </div>
                )}
                <div className='flex-1 min-w-0'>
                    <div className='flex items-center gap-2'>
                        {/* Colored dot on mobile instead of full icon */}
                        {mobile && (
                            <span
                                className={`w-2 h-2 rounded-full bg-linear-to-br ${item.color} flex-shrink-0 mt-1`}
                            />
                        )}
                        <h3
                            className='text-sm sm:text-base lg:text-lg font-bold leading-tight
                            group-hover:text-blue-400 transition-colors duration-300'
                            style={{ color: darkMode ? 'white' : '#1f2937' }}
                        >
                            {item.shortForm}
                        </h3>
                    </div>
                    <p
                        className='text-[11px] sm:text-xs lg:text-sm mt-0.5 leading-snug'
                        style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                    >
                        {item.degree}
                    </p>
                </div>
            </div>

            {/* Institution */}
            <p
                className='text-[11px] sm:text-xs lg:text-sm font-medium mb-2'
                style={{ color: darkMode ? '#d1d5db' : '#4b5563' }}
            >
                📍 {item.institution}
            </p>

            {/* Footer — Period + Detail */}
            <div className='flex flex-wrap items-center gap-1.5 sm:gap-2'>
                <span
                    className='inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-semibold rounded-md sm:rounded-lg
                    bg-blue-500/10 text-blue-500 border border-blue-500/20'
                >
                    📅 {item.period}
                </span>
                <span
                    className='inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-semibold rounded-md sm:rounded-lg'
                    style={{
                        backgroundColor: darkMode ? '#374151' : '#f3f4f6',
                        color: darkMode ? '#d1d5db' : '#4b5563',
                    }}
                >
                    {isPursuing ? '🎓' : '📊'} {item.detail}
                </span>
            </div>

            {/* Bottom accent line */}
            <div
                className='mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t'
                style={{ borderColor: darkMode ? '#374151' : '#e5e7eb' }}
            >
                <div
                    className='h-1 rounded-full w-1/4 group-hover:w-full transition-all duration-500'
                    style={{
                        background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                    }}
                />
            </div>
        </div>
    )
}

Experience.propTypes = {
    /** Whether dark mode is active */
    darkMode: PropTypes.bool.isRequired,
}

TimelineCard.propTypes = {
    item: PropTypes.object.isRequired,
    darkMode: PropTypes.bool.isRequired,
    isPursuing: PropTypes.bool.isRequired,
    mobile: PropTypes.bool,
}

export default Experience
