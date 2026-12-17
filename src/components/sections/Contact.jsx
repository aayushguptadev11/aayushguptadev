import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import PropTypes from 'prop-types'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, X, Mail, User, Phone, MessageSquare, Send, Loader2 } from 'lucide-react'
import contactImg from '../../assets/images/contact.webp'
import ImageWithSkeleton from '../ui/ImageWithSkeleton'
import { CONTACT_PAGE } from '../../config/contactdata.js'
import { useModalA11y, useScrollLock } from '../../hooks/useModal'


// Env variables — with validation
const getEnv = (key) => {
    const value = import.meta.env[key]
    if (!value && import.meta.env.DEV) {
        console.warn(`[Portfolio] Missing env variable: ${key}`)
    }
    return value || ''
}

const SHEETDB_URL = getEnv('VITE_SHEETDB_URL')
const EMAILJS_SERVICE_ID = getEnv('VITE_EMAILJS_SERVICE_ID')
const EMAILJS_TEMPLATE_ID = getEnv('VITE_EMAILJS_TEMPLATE_ID')
const EMAILJS_PUBLIC_KEY = getEnv('VITE_EMAILJS_PUBLIC_KEY')

// Rate limiting — 30 seconds cooldown between submissions.
// sessionStorage (not localStorage) so a fresh visit is never blocked by an old timestamp.
const COOLDOWN_KEY = 'contact_last_submit'
const COOLDOWN_SECONDS = 30
const MESSAGE_MAX_LENGTH = 500
const VALIDATION = CONTACT_PAGE.validation
const FORM_TEXTS = CONTACT_PAGE.form

/**
 * Contact Section Component
 * Interactive form with floating icons, focus effects, loading state,
 * and success modal. Includes contact info cards.
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 */
const Contact = ({ darkMode }) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: '',
        website: '' // honeypot — should remain empty
    })
    const [showModal, setShowModal] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [focusedField, setFocusedField] = useState(null)
    const [errors, setErrors] = useState({})
    // Initialize cooldown from sessionStorage (lazy initializer — no useEffect needed)
    const [cooldown, setCooldown] = useState(() => {
        const lastSubmit = sessionStorage.getItem(COOLDOWN_KEY)
        if (!lastSubmit) return 0
        const elapsed = Math.floor((Date.now() - parseInt(lastSubmit)) / 1000)
        return Math.max(0, COOLDOWN_SECONDS - elapsed)
    })
    const isCoolingDown = cooldown > 0
    // Synchronous guard: state updates are async, so two Enter presses in the
    // same tick would both pass an `isSubmitting` check.
    const submittingRef = useRef(false)

    // Success dialog: scroll lock + Esc/focus management
    const successCardRef = useRef(null)
    const closeModal = () => setShowModal(false)
    useScrollLock(showModal)
    useModalA11y({ isOpen: showModal, onClose: closeModal, contentRef: successCardRef })

    // Countdown timer
    useEffect(() => {
        if (!isCoolingDown) return
        const timer = setInterval(() => {
            setCooldown((prev) => {
                if (prev <= 1) {
                    clearInterval(timer)
                    return 0
                }
                return prev - 1
            })
        }, 1000)
        return () => clearInterval(timer)
    }, [isCoolingDown])

    const validate = () => {
        const newErrors = {}
        if (!formData.firstName.trim()) newErrors.firstName = VALIDATION.firstNameRequired
        if (!formData.lastName.trim()) newErrors.lastName = VALIDATION.lastNameRequired

        if (!formData.email.trim()) {
            newErrors.email = VALIDATION.emailRequired
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = VALIDATION.emailInvalid
        }

        if (formData.phone && !/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = VALIDATION.phoneInvalid
        }

        if (!formData.message.trim()) {
            newErrors.message = VALIDATION.messageRequired
        } else if (formData.message.trim().length < 10) {
            newErrors.message = VALIDATION.messageMinLength
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        // Phone — sirf digits allow karo, max 10
        if (name === 'phone') {
            const digits = value.replace(/\D/g, '').slice(0, 10)
            setFormData({ ...formData, phone: digits })
        } else {
            setFormData({ ...formData, [name]: value })
        }
        // Clear error on typing
        if (errors[name] || errors.submit) {
            setErrors((prev) => ({ ...prev, [name]: '', submit: '' }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (submittingRef.current) return
        if (!validate()) return
        if (cooldown > 0) return

        // Check env variables
        if (!SHEETDB_URL || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
            setErrors({ submit: VALIDATION.notConfigured })
            return
        }

        // Honeypot check — bots fill this, humans don't
        if (formData.website) {
            // Silently reject bot submissions
            setShowModal(true)
            return
        }

        submittingRef.current = true
        setIsSubmitting(true)

        try {
            // Save to Google Sheet + Send email — parallel for speed.
            // EmailJS is loaded on demand so it stays out of the initial bundle.
            const { default: emailjs } = await import('@emailjs/browser')

            const payload = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phone,
                message: formData.message,
            }

            const sheetPromise = fetch(SHEETDB_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    data: { ...payload, date: new Date().toLocaleString('en-IN') }
                })
            }).then((response) => {
                if (!response.ok) {
                    throw new Error(`SheetDB request failed with status ${response.status}`)
                }
                return response
            })

            const emailPromise = emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                payload,
                EMAILJS_PUBLIC_KEY
            )

            const [sheetResult, emailResult] = await Promise.allSettled([sheetPromise, emailPromise])
            const sheetSaved = sheetResult.status === 'fulfilled'
            const emailSent = emailResult.status === 'fulfilled'

            if (!sheetSaved) console.error('SheetDB save failed:', sheetResult.reason)
            if (!emailSent) console.error('EmailJS send failed:', emailResult.reason)

            // Both channels failed: keep the form data so the visitor can retry.
            if (!sheetSaved && !emailSent) {
                setErrors({ submit: VALIDATION.submitFailed })
                return
            }

            // At least one channel succeeded. Clear the form and start the cooldown
            // so a partial success cannot become a duplicate message on retry.
            setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '', website: '' })
            sessionStorage.setItem(COOLDOWN_KEY, Date.now().toString())
            setCooldown(COOLDOWN_SECONDS)

            if (sheetSaved && emailSent) {
                setShowModal(true)
            } else {
                setErrors({
                    submit: sheetSaved ? VALIDATION.emailFailed : VALIDATION.saveFailed,
                })
            }
        } catch (error) {
            console.error('Error:', error)
            setErrors({ submit: VALIDATION.submitFailed })
        } finally {
            submittingRef.current = false
            setIsSubmitting(false)
        }
    }

    const inputClasses = `w-full pl-10 pr-4 py-2.5 rounded-xl text-base border
        transition-all duration-300 outline-none
        focus:ring-2 focus:ring-blue-500/20 focus:shadow-[0_0_15px_rgba(59,130,246,0.15)]`

    const getInputStyle = (fieldName) => ({
        backgroundColor: darkMode ? '#1f2937' : '#ffffff',
        borderColor: focusedField === fieldName ? '#3b82f6' : (darkMode ? '#374151' : '#e5e7eb'),
        color: darkMode ? 'white' : '#1f2937',
    })

    return (
        <section
            id="contact"
            className="py-10 sm:py-16 lg:py-20 overflow-hidden"
        >
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-10 md:mb-12" data-aos='fade-up'>
                    <h2
                        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3"
                        style={{ color: darkMode ? 'white' : '#1f2937' }}
                    >
                        {CONTACT_PAGE.heading} <span style={{
                            background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            color: 'transparent'
                        }}>                        {CONTACT_PAGE.headingHighlight}</span>
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl max-w-xl mx-auto"
                        style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}>
                        {CONTACT_PAGE.subtitle}
                    </p>
                </div>


                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Illustration - Visible on all sizes, stacks above form on mobile */}
                    <div className='flex lg:col-span-5 flex-col items-center gap-6 sm:gap-8' data-aos='fade-right'>
                        <div className='w-full max-w-[210px] sm:max-w-[290px] lg:max-w-sm h-auto'>
                            <ImageWithSkeleton
                                src={contactImg}
                                alt="Contact illustration"
                                darkMode={darkMode}
                                width={600}
                                height={600}
                                className='w-full h-auto object-contain'
                            />
                        </div>

                        {/* Quick contact info — useful on mobile, fills the empty desktop column */}
                        <ul className='w-full max-w-sm space-y-3'>
                            {CONTACT_PAGE.quickInfo.map(({ icon: Icon, label, value, href }) => (
                                <li
                                    key={label}
                                    className='flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors duration-300'
                                    style={{
                                        backgroundColor: darkMode ? 'rgba(31,41,55,0.55)' : 'rgba(255,255,255,0.75)',
                                        borderColor: darkMode ? '#374151' : '#e5e7eb',
                                    }}
                                >
                                    <span
                                        className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg'
                                        style={{ background: 'linear-gradient(to right, #3b82f6, #06b6d4)' }}
                                    >
                                        <Icon className='w-4 h-4 text-white' aria-hidden='true' />
                                    </span>
                                    <span className='min-w-0'>
                                        <span
                                            className='block text-[10px] font-semibold uppercase tracking-wider'
                                            style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                                        >
                                            {label}
                                        </span>
                                        {href ? (
                                            <a
                                                href={href}
                                                className='block truncate text-sm font-medium text-blue-500 hover:underline py-1 -my-1'
                                            >
                                                {value}
                                            </a>
                                        ) : (
                                            <span
                                                className='block truncate text-sm font-medium'
                                                style={{ color: darkMode ? '#e5e7eb' : '#374151' }}
                                            >
                                                {value}
                                            </span>
                                        )}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Form Card */}
                    <motion.form
                        noValidate
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{
                            background: darkMode
                                ? 'linear-gradient(135deg, rgba(31,41,55,0.8), rgba(17,24,39,0.9))'
                                : 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(249,250,251,0.95))',
                            borderColor: darkMode ? '#374151' : '#e5e7eb',
                            backdropFilter: 'blur(10px)',
                        }}
                        className='rounded-2xl p-4 sm:p-5 md:p-6 border shadow-xl lg:col-span-7
                        hover:shadow-2xl transition-shadow duration-500'
                        data-aos='fade-left'>

                        {/* Form Header */}
                        <div className='mb-5'>
                            <h3 className='text-lg font-bold mb-1'
                                style={{ color: darkMode ? 'white' : '#1f2937' }}>
                                {FORM_TEXTS.title}
                            </h3>
                            <p className='text-xs'
                                style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}>
                                {FORM_TEXTS.requiredHint}
                            </p>
                        </div>

                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5'>
                            {/* First Name */}
                            <div className='relative'>
                                <label htmlFor='firstName' className='sr-only'>{FORM_TEXTS.labels.firstName}</label>
                                <User className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4
                                    transition-colors duration-300'
                                    style={{ color: focusedField === 'firstName' ? '#3b82f6' : (darkMode ? '#6b7280' : '#9ca3af') }} />
                                <input
                                    type="text"
                                    id='firstName'
                                    name='firstName'
                                    autoComplete='given-name'
                                    placeholder={FORM_TEXTS.placeholders.firstName}
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField('firstName')}
                                    onBlur={() => setFocusedField(null)}
                                    aria-required='true'
                                    aria-invalid={!!errors.firstName}
                                    aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                                    style={{
                                        ...getInputStyle('firstName'),
                                        borderColor: errors.firstName ? '#ef4444' : getInputStyle('firstName').borderColor
                                    }}
                                    className={inputClasses}
                                />
                                {errors.firstName && <p id='firstName-error' role='alert' className='text-red-500 text-xs mt-1 ml-1'>{errors.firstName}</p>}
                            </div>

                            {/* Last Name */}
                            <div className='relative'>
                                <label htmlFor='lastName' className='sr-only'>{FORM_TEXTS.labels.lastName}</label>
                                <User className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4
                                    transition-colors duration-300'
                                    style={{ color: focusedField === 'lastName' ? '#3b82f6' : (darkMode ? '#6b7280' : '#9ca3af') }} />
                                <input
                                    type="text"
                                    id='lastName'
                                    name='lastName'
                                    autoComplete='family-name'
                                    placeholder={FORM_TEXTS.placeholders.lastName}
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField('lastName')}
                                    onBlur={() => setFocusedField(null)}
                                    aria-required='true'
                                    aria-invalid={!!errors.lastName}
                                    aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                                    style={{
                                        ...getInputStyle('lastName'),
                                        borderColor: errors.lastName ? '#ef4444' : getInputStyle('lastName').borderColor
                                    }}
                                    className={inputClasses}
                                />
                                {errors.lastName && <p id='lastName-error' role='alert' className='text-red-500 text-xs mt-1 ml-1'>{errors.lastName}</p>}
                            </div>
                        </div>

                        {/* Email */}
                        <div className='relative mb-3.5'>                                <label htmlFor='email' className='sr-only'>{FORM_TEXTS.labels.email}</label>
                            <Mail className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4
                                transition-colors duration-300'
                                style={{ color: focusedField === 'email' ? '#3b82f6' : (darkMode ? '#6b7280' : '#9ca3af') }} />
                            <input
                                type="email"
                                id='email'
                                name='email'
                                autoComplete='email'
                                inputMode='email'
                                placeholder={FORM_TEXTS.placeholders.email}
                                value={formData.email}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('email')}
                                onBlur={() => setFocusedField(null)}
                                aria-required='true'
                                aria-invalid={!!errors.email}
                                aria-describedby={errors.email ? 'email-error' : undefined}
                                style={{
                                    ...getInputStyle('email'),
                                    borderColor: errors.email ? '#ef4444' : getInputStyle('email').borderColor
                                }}
                                className={inputClasses}
                            />
                            {errors.email && <p id='email-error' role='alert' className='text-red-500 text-xs mt-1 ml-1'>{errors.email}</p>}
                        </div>

                        {/* Phone — no maxLength: it would count non-digits and silently truncate pasted numbers */}
                        <div className='relative mb-3.5'>                                <label htmlFor='phone' className='sr-only'>{FORM_TEXTS.labels.phone}</label>
                            <Phone className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4
                                transition-colors duration-300'
                                style={{ color: focusedField === 'phone' ? '#3b82f6' : (darkMode ? '#6b7280' : '#9ca3af') }} />
                            <input
                                type="tel"
                                id='phone'
                                name='phone'
                                autoComplete='tel-national'
                                placeholder={FORM_TEXTS.placeholders.phone}
                                value={formData.phone}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('phone')}
                                onBlur={() => setFocusedField(null)}
                                aria-invalid={!!errors.phone}
                                aria-describedby={errors.phone ? 'phone-error' : undefined}
                                style={{
                                    ...getInputStyle('phone'),
                                    borderColor: errors.phone ? '#ef4444' : getInputStyle('phone').borderColor
                                }}
                                className={inputClasses}
                                inputMode='numeric'
                            />
                            {errors.phone && <p id='phone-error' role='alert' className='text-red-500 text-xs mt-1 ml-1'>{errors.phone}</p>}
                        </div>

                        {/* Message */}
                        <div className='relative mb-4'>                                <label htmlFor='message' className='sr-only'>{FORM_TEXTS.labels.message}</label>
                            <MessageSquare className='absolute left-3 top-3.5 w-4 h-4
                                transition-colors duration-300'
                                style={{ color: focusedField === 'message' ? '#3b82f6' : (darkMode ? '#6b7280' : '#9ca3af') }} />
                            <textarea
                                rows='3'
                                id='message'
                                name='message'
                                placeholder={FORM_TEXTS.placeholders.message}
                                maxLength={MESSAGE_MAX_LENGTH}
                                value={formData.message}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('message')}
                                onBlur={() => setFocusedField(null)}
                                aria-required='true'
                                aria-invalid={!!errors.message}
                                aria-describedby={errors.message ? 'message-error' : undefined}
                                style={{
                                    ...getInputStyle('message'),
                                    resize: 'none',
                                    borderColor: errors.message ? '#ef4444' : getInputStyle('message').borderColor
                                }}
                                className={`${inputClasses} pl-10 pt-3 pb-6`}
                            />
                            <span className='absolute bottom-3 right-3 text-xs'
                                style={{ color: formData.message.length > MESSAGE_MAX_LENGTH - 50 ? '#3b82f6' : darkMode ? '#4b5563' : '#9ca3af' }}>
                                {formData.message.length}/{MESSAGE_MAX_LENGTH}
                            </span>
                            {errors.message && <p id='message-error' role='alert' className='text-red-500 text-xs mt-1 ml-1'>{errors.message}</p>}
                        </div>

                        {/* Honeypot — hidden from humans, visible to bots */}
                        <div
                            aria-hidden='true'
                            style={{
                                position: 'absolute',
                                left: '-9999px',
                                opacity: 0,
                                height: 0,
                                width: 0,
                                overflow: 'hidden',
                            }}
                        >
                            <label htmlFor='website'>Leave this empty</label>
                            <input
                                type='text'
                                name='website'
                                id='website'
                                tabIndex='-1'
                                autoComplete='off'
                                value={formData.website}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Pre-submit info */}
                        <p className='text-center text-xs mb-3'
                            style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}>
                            {FORM_TEXTS.confirmationNote}
                        </p>

                        {/* Submit Button */}
                        <motion.button
                            type='submit'
                            disabled={isSubmitting || isCoolingDown}
                            whileHover={{ scale: isSubmitting || isCoolingDown ? 1 : 1.02 }}
                            whileTap={{ scale: isSubmitting || isCoolingDown ? 1 : 0.98 }}
                            style={{
                                background: cooldown > 0
                                    ? (darkMode ? '#374151' : '#d1d5db')
                                    : 'linear-gradient(to right, #3b82f6, #06b6d4)',
                            }}
                            className='w-full py-3 text-white font-semibold rounded-xl text-sm sm:text-base
                            flex items-center justify-center gap-2
                            hover:shadow-lg hover:shadow-blue-500/30
                            disabled:opacity-70 disabled:cursor-not-allowed
                            transition-all duration-300 relative overflow-hidden'>
                            {isSubmitting ? (
                                <>
                                    <Loader2 className='w-4 h-4 animate-spin' />
                                    {FORM_TEXTS.sendingLabel}
                                </>
                            ) : isCoolingDown ? (
                                <>
                                    <span>{FORM_TEXTS.waitLabel(cooldown)}</span>
                                </>
                            ) : (
                                <>
                                    <Send className='w-4 h-4' />
                                    {FORM_TEXTS.submitLabel}
                                </>
                            )}
                            {/* Cooldown progress bar */}
                            {isCoolingDown && (
                                <div
                                    className='absolute bottom-0 left-0 h-1 bg-blue-500 transition-all duration-1000 ease-linear'
                                    style={{ width: `${((COOLDOWN_SECONDS - cooldown) / COOLDOWN_SECONDS) * 100}%` }}
                                />
                            )}
                        </motion.button>

                        {/* Cooldown info */}
                        {isCoolingDown && (
                            <p className='text-center text-xs mt-2'
                                style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}>
                                {FORM_TEXTS.cooldownInfo(cooldown)}
                            </p>
                        )}

                        {/* Submit error */}
                        {errors.submit && (
                            <p role='alert' className='text-center text-xs mt-3 p-2 rounded-lg'
                                style={{
                                    color: '#ef4444',
                                    backgroundColor: darkMode ? 'rgba(239,68,68,0.1)' : 'rgba(239,68,68,0.05)',
                                }}>
                                {errors.submit}
                            </p>
                        )}
                    </motion.form>
                </div>
            </div>

            {createPortal(
            <AnimatePresence>
                {showModal && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
                        onClick={closeModal}>
                        <motion.div ref={successCardRef}
                            role='dialog'
                            aria-modal='true'
                            aria-labelledby='contact-success-title'
                            tabIndex={-1}
                            initial={{ scale: 0.5, opacity: 0, y: 50 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.5, opacity: 0, y: 50 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-sm rounded-2xl p-8 text-center shadow-2xl outline-none"
                            style={{
                                background: darkMode ? 'linear-gradient(to bottom right, #1f2937, #111827)' : 'linear-gradient(to bottom right, #ffffff, #f9fafb)',
                                border: '1px solid ' + (darkMode ? '#374151' : '#e5e7eb')
                            }}>
                            <button type='button' onClick={closeModal} aria-label={CONTACT_PAGE.success.closeLabel}
                                className="absolute top-2 right-2 flex h-10 w-10 items-center justify-center rounded-full transition-colors"
                                style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}>
                                <X className="w-5 h-5" />
                            </button>

                            <div className="flex justify-center mb-6">
                                <motion.div initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                                    className="relative">
                                    <motion.div initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1.4, opacity: 0 }}
                                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                                        className="absolute inset-0 rounded-full"
                                        style={{ background: 'linear-gradient(to right, #3b82f6, #06b6d4)' }} />
                                    <div className="w-20 h-20 rounded-full flex items-center justify-center"
                                        style={{ background: 'linear-gradient(to right, #3b82f6, #06b6d4)' }}>
                                        <motion.div initial={{ pathLength: 0, opacity: 0 }}
                                            animate={{ pathLength: 1, opacity: 1 }}
                                            transition={{ delay: 0.5, duration: 0.5, ease: 'easeOut' }}>
                                            <CheckCircle className="w-10 h-10 text-white" strokeWidth={2.5} />
                                        </motion.div>
                                    </div>
                                </motion.div>
                            </div>

                            <motion.h3 id='contact-success-title' initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }} className="text-xl font-bold mb-2"
                                style={{ color: darkMode ? 'white' : '#1f2937' }}>
                                {CONTACT_PAGE.success.title}
                            </motion.h3>
                            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }} className="text-sm mb-4 leading-relaxed"
                                style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}>
                                {CONTACT_PAGE.success.message}
                            </motion.p>
                            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }} className="text-xs mb-6 leading-relaxed px-2"
                                style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}>
                                {CONTACT_PAGE.success.emailNote}
                            </motion.p>
                            <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.9 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                                onClick={closeModal}
                                className="px-8 py-2.5 text-white font-semibold rounded-xl text-sm transition-all"
                                style={{ background: 'linear-gradient(to right, #3b82f6, #06b6d4)' }}>
                                {CONTACT_PAGE.success.button}
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>,
            document.body)}
        </section>
    )
}

Contact.propTypes = {
  /** Whether dark mode is active */
  darkMode: PropTypes.bool.isRequired,
}

export default Contact
