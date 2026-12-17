import { useEffect } from 'react'
import PropTypes from 'prop-types'
import { NOT_FOUND } from '../../config/errors.js'
import { PROFILE } from '../../config/profile.js'

/**
 * 404 page for unknown paths. Vercel serves 404.html with HTTP 404, and the
 * app decides whether to render the real content or this page client-side.
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 */
const NotFound = ({ darkMode }) => {
    useEffect(() => {
        const previousTitle = document.title
        document.title = 'Page not found | Ayush Gupta'
        return () => {
            document.title = previousTitle
        }
    }, [])

    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
    const homePath = `${basePath}/`

    return (
        <section className='relative min-h-screen flex items-center justify-center px-4 sm:px-6 overflow-hidden'>
            {/* Decorative gradient blobs */}
            <div className='absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl pointer-events-none' />
            <div className='absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none' />

            <div className='relative text-center max-w-lg w-full'>
                <a
                    href={homePath}
                    className='inline-flex items-center mb-8 sm:mb-10 text-xl sm:text-2xl font-bold'
                    style={{ color: darkMode ? 'white' : '#1f2937' }}
                >
                    {PROFILE.logoText} <span className='text-blue-500'>.</span>
                </a>

                <p className='text-[96px] sm:text-[140px] leading-none font-extrabold bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent'>
                    {NOT_FOUND.code}
                </p>

                <h1
                    className='mt-2 text-2xl sm:text-3xl font-bold'
                    style={{ color: darkMode ? 'white' : '#1f2937' }}
                >
                    {NOT_FOUND.title}
                </h1>

                <p
                    className='mt-3 text-sm sm:text-base leading-relaxed'
                    style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                >
                    {NOT_FOUND.message}
                </p>

                <div className='mt-8 flex flex-col sm:flex-row gap-3 justify-center'>
                    <a
                        href={homePath}
                        className='inline-flex items-center justify-center min-h-12 px-6 rounded-xl font-semibold text-white
                        bg-linear-to-r from-blue-500 to-cyan-500 hover:shadow-lg hover:shadow-blue-500/25 transition-shadow'
                    >
                        {NOT_FOUND.homeLabel}
                    </a>
                    <a
                        href={`${homePath}#contact`}
                        className='inline-flex items-center justify-center min-h-12 px-6 rounded-xl font-semibold border-2 border-blue-500
                        text-blue-500 hover:bg-blue-500 hover:text-white transition-colors'
                    >
                        {NOT_FOUND.contactLabel}
                    </a>
                </div>
            </div>
        </section>
    )
}

NotFound.propTypes = {
    /** Whether dark mode is active */
    darkMode: PropTypes.bool.isRequired,
}

export default NotFound
