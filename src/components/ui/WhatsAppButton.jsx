import { motion } from 'framer-motion'
import { WHATSAPP_CONTACT } from '../../config/navigation.js'

/**
 * Floating WhatsApp button.
 * Always visible on the right edge, directly above the scroll-to-top button.
 * Hidden when WHATSAPP_NUMBER is not set.
 */
const WhatsAppButton = () => {
  if (!WHATSAPP_CONTACT.href) return null

  const Icon = WHATSAPP_CONTACT.icon

  return (
    <motion.a
      href={WHATSAPP_CONTACT.href}
      target='_blank'
      rel='noopener noreferrer'
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{ bottom: 'calc(5rem + env(safe-area-inset-bottom, 0px))' }}
      className='fixed right-5 sm:right-6 z-50 w-12 h-12 rounded-xl flex items-center justify-center bg-[#25D366] text-white shadow-lg transition-shadow hover:shadow-green-500/40'
      aria-label={WHATSAPP_CONTACT.label}
      title={WHATSAPP_CONTACT.label}
    >
      {/* Light pulse rings — behind the icon, never block clicks */}
      <span
        data-whatsapp-ring
        aria-hidden='true'
        className='absolute inset-0 rounded-xl border-2 border-[#25D366] pointer-events-none motion-safe:animate-ping opacity-30'
        style={{ animationDuration: '2.4s' }}
      />
      <span
        data-whatsapp-ring
        aria-hidden='true'
        className='absolute inset-0 rounded-xl border-2 border-[#25D366] pointer-events-none motion-safe:animate-ping opacity-20'
        style={{ animationDuration: '2.4s', animationDelay: '1.2s' }}
      />
      <Icon className='relative z-10 w-6 h-6' aria-hidden='true' />
    </motion.a>
  )
}

export default WhatsAppButton
