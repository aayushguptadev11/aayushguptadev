import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { Download as DownloadIcon, Mail, ChevronDown } from 'lucide-react'
import linkedin from '../../assets/icons/linkedin1.webp'
import github from '../../assets/icons/github1.webp'
import hero from '../../assets/images/hero.webp'
import hi from '../../assets/hi.webp'
import ResumeModal from '../modals/ResumeModal'
import Particles from '../ui/Particles'
import TypingText from '../ui/TypingText'
import ImageWithSkeleton from '../ui/ImageWithSkeleton'
import { TYPING_WORDS } from '../../config/typingwords.js'
import { HERO_SOCIAL_ICONS } from '../../config/navigation.js'
import { PROFILE } from '../../config/profile.js'
import { HERO_CONTENT } from '../../config/herodata.js'

/**
 * Hero Section Component
 * Landing section with typing animation, social links, CTA buttons,
 * hero image, particles background, and scroll indicator.
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 */
const Hero = ({ darkMode }) => {
    const [resumeOpen, setResumeOpen] = useState(false)
    // Start hidden so small screens never flash the hint before measuring
    const [showScrollHint, setShowScrollHint] = useState(false)
    const sectionRef = useRef(null)

    // Show the scroll hint only when the hero fits in the first screen.
    // If the content is taller than the viewport, the page already scrolls.
    useEffect(() => {
        const section = sectionRef.current
        if (!section) return undefined

        const measure = () => {
            setShowScrollHint(section.offsetHeight <= window.innerHeight + 1)
        }
        measure()
        window.addEventListener('resize', measure)

        let observer
        if (typeof ResizeObserver !== 'undefined') {
            observer = new ResizeObserver(measure)
            observer.observe(section)
        }

        return () => {
            window.removeEventListener('resize', measure)
            observer?.disconnect()
        }
    }, [])

    // navigation.js se URL lo, local PNG icons map karo
    const ICON_MAP = { LinkedIn: linkedin, GitHub: github }
    const socialIcons = HERO_SOCIAL_ICONS.map(item => ({
        icon: ICON_MAP[item.alt],
        alt: item.alt,
        url: item.url,
    }))

    const darkTheme = {
        textPrimary: 'text-white',
        textSecondary: 'text-gray-300',
        buttonSecondary: `text-white border-2 border-blue-500
        hover:bg-blue-600`,
        decorativeCircle: 'bg-blue-500 opacity-10',
    };

    const lightTheme = {
        textPrimary: 'text-gray-900',
        textSecondary: 'text-gray-700',
        buttonSecondary: `text-gray-800 border-2 border-blue-500
        hover:bg-blue-500 hover:text-white`,
        decorativeCircle: 'bg-blue-400 opacity-20',
    };

    const theme = darkMode ? darkTheme : lightTheme;

    return (
        <div className='relative overflow-hidden sm:min-h-[100svh] flex flex-col'>
            <Particles darkMode={darkMode} />
            {/* No data-aos above the fold — AOS hides elements until JS runs, which
                delays the LCP element. Hero paints immediately instead. */}
            <section
                id='home'
                ref={sectionRef}
                className='body-font z-10 flex-1 flex flex-col justify-center w-full'>
                {/* Mobile grid: icons (left column) + image (top row), text below.
                    Desktop grid: icons + text in left column, image in right column. */}
                <div className='w-full max-w-7xl mx-auto grid grid-cols-[auto_1fr] lg:grid-cols-2
                items-center gap-x-4 sm:gap-x-6 gap-y-5 sm:gap-y-6 px-4 sm:px-6 lg:px-8
                pt-32 pb-10 sm:pb-32 lg:py-24'>
                    <div className='col-start-1 row-start-1 lg:col-start-1 lg:row-start-1
                        flex flex-col lg:flex-row items-center lg:justify-start
                        gap-4 sm:gap-6 justify-self-center lg:justify-self-start'>
                        {socialIcons.map((social, index) => (
                            <a
                                key={index}
                                href={social.url}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='transform hover:scale-110
                                transition-transform duration-300'>
                                <img
                                    src={social.icon}
                                    alt={social.alt}
                                    width={100}
                                    height={100}
                                    className={`w-11 h-11 sm:w-12 sm:h-12
                                    object-contain ${darkMode
                                    ? ''
                                    : 'filter brightness-75'}`} />
                            </a>
                        ))}
                    </div>
                    <div className='col-span-2 lg:col-span-1 lg:col-start-1 row-start-2 lg:row-start-2
                    w-full flex flex-col items-start text-left'>
                        <h1 className={`title-font text-3xl sm:text-4xl
                            lg:text-5xl mb-4 font-bold ${theme.textPrimary}`}
                            >
                            {PROFILE.greeting} <span className='text-blue-500'>{PROFILE.name}</span>
                        </h1>
                        <div className={`mb-2 text-xl sm:text-2xl lg:text-3xl font-semibold min-h-[2.5rem] ${theme.textSecondary}`}
                            >
                            <TypingText
                                words={TYPING_WORDS}
                                darkMode={darkMode}
                                speed={80}
                                deleteSpeed={50}
                                pauseTime={2000}
                            />
                        </div>
                        <p className={`mb-6 sm:mb-8 leading-relaxed max-w-md
                            sm:max-w-xl text-pretty ${theme.textSecondary}`}
                            >
                            {PROFILE.tagline}
                        </p>

                        {/* Buttons  */}
                        <div className='w-full'>
                            <div className='flex flex-col sm:flex-row justify-start
                            gap-3 sm:gap-4'
                                >
                                <button type='button' onClick={() => setResumeOpen(true)} className='w-full sm:w-auto
                                    inline-flex items-center justify-center text-white
                                    bg-linear-to-r from-blue-500 to-cyan-500 border-0
                                    py-3 px-6 sm:px-8 hover:shadow-[0_0_40px_rgb(59,130,246,0.7)]
                                    rounded-xl text-base sm:text-lg font-semibold transition-all
                                    duration-300 transform cursor-pointer'>
                                        <DownloadIcon className='w-4 h-4 sm:h-5 sm:w-5 mr-2' />
                                        {HERO_CONTENT.downloadCv}
                                </button>
                                <a href="#contact" className={`w-full sm:w-auto
                                    inline-flex items-center ${theme.buttonSecondary}
                                    justify-center border-0
                                    py-3 px-6 sm:px-8 hover:shadow-[0_0_40px_rgb(59,130,246,0.7)]
                                    rounded-xl text-base sm:text-lg font-semibold transition-all
                                    duration-300 transform`}>
                                        <Mail className='w-4 h-4 sm:w-5 sm:h-5 mr-2' />
                                        {HERO_CONTENT.contactMe}
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Image section: top-right on mobile, right column on desktop */}
                    <div
                        className='col-start-2 row-start-1 lg:col-start-2 lg:row-start-1 lg:row-span-2
                        w-full max-w-xs sm:max-w-md lg:max-w-lg flex justify-center justify-self-end lg:justify-self-center'
                        >
                        <div className='relative w-full sm:w-3/4 lg:w-full'>
                            <div className='relative overflow-hidden rounded-xl'>
                                <ImageWithSkeleton
                                    src={hero}
                                    alt={`${PROFILE.name}, ${PROFILE.role}`}
                                    darkMode={darkMode}
                                    width={600}
                                    height={600}
                                    eager
                                    className='w-full h-auto object-cover transform
                                    hover:scale-105 transition-transform duration-500'
                                />
                            </div>
                            <img
                                src={hi}
                                alt=""
                                aria-hidden='true'
                                width={128}
                                height={128}
                                className='absolute -top-4 -left-4 sm:top-0 sm:-left-5
                                w-14 h-14 sm:w-20 sm:h-20 object-contain
                                animate-bounce opacity-90 z-10'/>
                        </div>
                    </div>
                </div>
                <div className={`absolute -top-20 -left-20 w-40 h-40
                    sm:w-64 sm:h-64 ${theme.decorativeCircle} rounded-full
                    filter blur-3xl opacity-10
                    hidden sm:block`}>
                </div>

                {/* Scroll Indicator: hidden when the hero is taller than the viewport */}
                {showScrollHint && (
                    <a
                        href='#about'
                        className='absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:inline-flex flex-row items-center gap-3
                        opacity-60 hover:opacity-100 transition-opacity duration-300 z-10'
                    >
                        <span className={`text-xs font-medium tracking-widest uppercase
                            ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {HERO_CONTENT.scrollHint}
                        </span>
                        <div className='w-6 h-10 rounded-full border-2 flex justify-center
                            pt-2 animate-bounce'
                            style={{ borderColor: darkMode ? 'rgba(59,130,246,0.5)' : 'rgba(59,130,246,0.6)' }}
                        >
                            <ChevronDown className='w-4 h-4 text-blue-500' />
                        </div>
                    </a>
                )}
            </section>
            <ResumeModal
                isOpen={resumeOpen}
                onClose={() => setResumeOpen(false)}
                darkMode={darkMode}
            />
        </div>
    );
};

Hero.propTypes = {
  /** Whether dark mode is active */
  darkMode: PropTypes.bool.isRequired,
}

export default Hero

