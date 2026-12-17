import { useState, Suspense, lazy } from 'react'
import PropTypes from 'prop-types'
import about from '../../assets/images/about.webp'
import Counter from '../ui/Counter'
import ImageWithSkeleton from '../ui/ImageWithSkeleton'
import { STATS, ABOUT_SECTION } from '../../config/aboutdata.js'
import { PROFILE } from '../../config/profile.js'

// Split out of the initial bundle — the modal is only needed after a click.
// It stays mounted once opened so the exit animation can play.
const AboutModal = lazy(() => import('../modals/AboutModal'))

/**
 * About Section Component
 * Displays bio, stats with animated counters, and learning more CTA.
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 */
const About = ({ darkMode }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [modalRequested, setModalRequested] = useState(false)

    const openModal = () => {
        setModalRequested(true)
        setIsModalOpen(true)
    }

    return (
        <section id="about" className="py-10 sm:py-16 lg:py-20 overflow-hidden">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 sm:mb-12" data-aos='fade-up'>
                <h2 className="text-3xl sm:text-4xl font-bold mb-3"
                    style={{ color: darkMode ? 'white' : '#1f2937' }}>
                    {ABOUT_SECTION.heading}{' '}
                    <span style={{
                        background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                    }}>
                        {ABOUT_SECTION.headingHighlight}
                    </span>
                </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2
            gap-5 sm:gap-12 items-center">
                <figure
                    data-aos='fade-up'
                    data-aos-delay='100'
                    className="flex flex-wrap justify-center gap-4 relative">
                    <div className="relative w-64 h-64 sm:w-75 sm:h-75 lg:w-96 lg:h-96">
                        {/* Image  */}
                        <div className="absolute -inset-4 lg:-inset-20
                        bg-linear-to-r from-[#3b82f6] via-[#60a5fa]
                        to-[#06b6d4] rotate-12 star-shape z-0"
                        data-aos='zoom-in'
                        data-aos-delay='100'>
                        </div>
                        <div className='absolute inset-0 z-10'>
                            <ImageWithSkeleton
                                src={about}
                                alt={`Portrait of ${PROFILE.name}`}
                                darkMode={darkMode}
                                width={600}
                                height={600}
                                className='w-full h-full object-cover transition-all duration-300'
                            />
                        </div>
                    </div>
                </figure>
                <article
                    data-aos='fade-left'
                    data-aos-delay='100'
                    className='text-left relative'>
                    <p className={`text-sm sm:text-base lg:text-lg
                        xl:text-xl mb-6 sm:mb-8 leading-relaxed
                        p-4 sm:p-6 rounded-xl sm:rounded-2xl
                        ${darkMode ? 'text-gray-300 bg-linear-to-r from-blue-900/10 to-blue-900/5 backdrop-blur-sm' : 'text-gray-600 bg-blue-50/50'}`}
                        data-aos='fade-up'
                        data-aos-delay='100'>
                        {ABOUT_SECTION.bio.split(ABOUT_SECTION.bioHighlight).map((part, i, arr) => (
                            <span key={i}>
                                {part}
                                {i < arr.length - 1 && <b>{ABOUT_SECTION.bioHighlight}</b>}
                            </span>
                        ))}
                    </p>
                    <div
                        className='flex flex-wrap justify-evenly sm:justify-start
                        gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8'>
                        {STATS.map((stat, index) => (
                            <div
                                key={stat.label}
                                className='text-center'
                                data-aos='zoom-in'
                                data-aos-delay={`${50 + Math.min(50, index * 25)}`}>
                                <div className='text-2xl sm:text-3xl
                                lg:text-4xl font-bold text-blue-400'>
                                    <Counter target={stat.target} suffix={stat.suffix} />
                                </div>
                                <div className={`text-xs sm:text-sm lg:text-base
                                ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                                >{stat.label}</div>
                            </div>
                        ))}
                    </div>
                    <button onClick={openModal} className={`w-full sm:w-auto border-2
                        border-blue-500 inline-flex items-center
                        justify-center py-2 px-4 sm:px-6
                        hover:shadow-[0_0_40px_rgb(59,130,246,0.7)]
                        rounded-xl text-base sm:text-lg font-semibold
                        transition-all duration-300 transform cursor-pointer
                        ${darkMode
                        ? 'text-white bg-blue-500/10'
                        : 'text-gray-800 bg-white/90'}`}
                        data-aos='fade-up'
                        data-aos-delay='100'>
                            {ABOUT_SECTION.learnMore}
                        </button>

                    {modalRequested && (
                        <Suspense fallback={null}>
                            <AboutModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} darkMode={darkMode} />
                        </Suspense>
                    )}
                </article>
            </div>
            </div>
        </section>
    );
};

About.propTypes = {
  /** Whether dark mode is active */
  darkMode: PropTypes.bool.isRequired,
}

export default About

