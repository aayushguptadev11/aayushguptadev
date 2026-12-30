import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'
import { Mail, MapPin, Send } from 'lucide-react'
import { NAV_LINKS, SOCIAL_LINKS } from '../../config/navigation.js'
import { ABOUT_MODAL_DATA } from '../../config/aboutdata.js'
import { FOOTER_CONTENT } from '../../config/footerdata.js'
import { PROFILE } from '../../config/profile.js'

/**
 * Footer Component
 * Brand info, quick links, and contact CTA.
 * Mobile: single column, no nav links.
 * Desktop: 4 columns — brand, two Quick Links columns of four links each, contact CTA.
 */
const Footer = ({ darkMode }) => {
    const currentYear = new Date().getFullYear()

    const navLinks = NAV_LINKS
    const socialLinks = SOCIAL_LINKS

    return (
        <footer
            style={{
                background: darkMode
                    ? 'linear-gradient(to bottom, #000000, #111827)'
                    : 'linear-gradient(to bottom, #f3f4f6, #e5e7eb)',
            }}
        >
            {/* Top Divider */}
            <div
                className='h-px w-full'
                style={{
                    background: 'linear-gradient(to right, transparent, ' + (darkMode ? '#374151' : '#d1d5db') + ', transparent)'
                }}
            />

            <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6'>
                {/* Grid */}
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mb-10 items-start'>

                    {/* Column 1: Brand */}
                    <div className='col-span-1 sm:col-span-2 lg:col-span-1 text-center lg:text-left'>
                        <h3 className='text-2xl font-bold mb-2'>
                            <span style={{ color: darkMode ? 'white' : '#1f2937' }}>{FOOTER_CONTENT.brand}</span>{' '}
                            <span className='text-blue-500'>{FOOTER_CONTENT.brandSuffix}</span>
                        </h3>
                        <p
                            className='text-sm mb-5 max-w-xs mx-auto lg:mx-0 leading-relaxed'
                            style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                        >
                            {ABOUT_MODAL_DATA.tagline}
                        </p>
                        <div className='flex items-center gap-3 justify-center lg:justify-start'>
                            {socialLinks.filter((social) => Boolean(social.href)).map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    title={social.label}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    whileHover={{ scale: 1.15, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className='w-11 h-11 rounded-full flex items-center
                                    justify-center transition-all duration-300
                                    hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]'
                                    style={{
                                        backgroundColor: darkMode ? '#1f2937' : '#f3f4f6',
                                        color: darkMode ? 'white' : '#374151',
                                        border: '1px solid ' + (darkMode ? '#374151' : '#e5e7eb')
                                    }}
                                >
                                    <social.icon className='w-4 h-4' aria-hidden='true' />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links (first 4) — hidden on mobile */}
                    <div className='hidden sm:flex col-span-1 flex-col items-center lg:items-start'>
                        <h4
                            className='text-sm font-semibold uppercase tracking-wider mb-4 text-center lg:text-left'
                            style={{ color: darkMode ? 'white' : '#1f2937' }}
                        >
                            {FOOTER_CONTENT.quickLinksTitle}
                        </h4>
                        <div className='flex flex-col items-center lg:items-start gap-y-2'>
                            {navLinks.slice(0, 4).map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className='text-sm transition-all duration-300
                                    hover:text-blue-500 hover:pl-1 block text-center lg:text-left'
                                    style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                                >
                                    <span className='text-blue-500 mr-1' aria-hidden='true'>›</span>{link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 3: Quick Links (last 4) — hidden on mobile */}
                    <div className='hidden sm:flex col-span-1 flex-col items-center lg:items-start'>
                        <h4
                            className='text-sm font-semibold uppercase tracking-wider mb-4 text-center lg:text-left'
                            style={{ color: darkMode ? 'white' : '#1f2937' }}
                        >
                            {FOOTER_CONTENT.quickLinksTitle}
                        </h4>
                        <div className='flex flex-col items-center lg:items-start gap-y-2'>
                            {navLinks.slice(4).map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className='text-sm transition-all duration-300
                                    hover:text-blue-500 hover:pl-1 block text-center lg:text-left'
                                    style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                                >
                                    <span className='text-blue-500 mr-1' aria-hidden='true'>›</span>{link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 4: Contact + CTA — visible on all screens */}
                    <div className='col-span-1 sm:col-span-2 lg:col-span-1 text-center lg:text-left mt-4 lg:mt-0'>
                        <h4
                            className='text-sm font-semibold uppercase tracking-wider mb-4'
                            style={{ color: darkMode ? 'white' : '#1f2937' }}
                        >
                            {FOOTER_CONTENT.getInTouchTitle}
                        </h4>
                        <div
                            className={`rounded-2xl border p-4 sm:p-0 sm:rounded-none sm:border-0 space-y-3 sm:space-y-2.5 mb-5 ${
                                darkMode
                                    ? 'bg-white/5 border-white/10 sm:bg-transparent'
                                    : 'bg-white/70 border-gray-200 sm:bg-transparent'
                            }`}
                        >
                            <div className='flex items-center gap-2 justify-center lg:justify-start'>
                                <Mail className='w-3.5 h-3.5 text-blue-500 shrink-0' />
                                <a
                                    href={`mailto:${PROFILE.email}`}
                                    className='text-sm inline-flex items-center py-1 -my-1 break-all transition-colors duration-300 hover:text-blue-500'
                                    style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                                >
                                    {PROFILE.email}
                                </a>
                            </div>
                            <div className='flex items-center gap-2 justify-center lg:justify-start'>
                                <MapPin className='w-3.5 h-3.5 text-blue-500 shrink-0' />
                                <span
                                    className='text-sm'
                                    style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                                >
                                    {PROFILE.location}
                                </span>
                            </div>
                        </div>

                        {/* CTA Button */}
                        <motion.a
                            href='#contact'
                            whileHover={{ scale: 1.03, y: -1 }}
                            whileTap={{ scale: 0.97 }}
                            className='inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3.5 sm:py-3
                            rounded-2xl sm:rounded-xl text-sm font-semibold transition-all duration-300
                            hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                            style={{
                                background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                                color: 'white'
                            }}
                        >
                            <Send className='w-3.5 h-3.5' />
                            {FOOTER_CONTENT.hireMe}
                        </motion.a>
                    </div>
                </div>

                {/* Bottom Divider */}
                <div
                    className='h-px w-full mb-6'
                    style={{
                        background: 'linear-gradient(to right, transparent, ' + (darkMode ? '#374151' : '#d1d5db') + ', transparent)'
                    }}
                />

                {/* Bottom Bar */}
                <div className='flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-3 text-center'>
                    <p
                        className='text-xs'
                        style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}
                    >
                        {FOOTER_CONTENT.copyright(currentYear)}
                    </p>
                    <p
                        className='text-xs flex items-center gap-1'
                        style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}
                    >
                        {FOOTER_CONTENT.craftedPrefix} <FaHeart className='text-red-500 text-[10px]' /> {FOOTER_CONTENT.craftedMiddle}
                        {' '}
                        <span className='text-blue-500 font-semibold'>{PROFILE.name}</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}

Footer.propTypes = {
  /** Whether dark mode is active */
  darkMode: PropTypes.bool.isRequired,
}

export default Footer