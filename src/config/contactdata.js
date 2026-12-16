import { Mail, MapPin, Clock } from 'lucide-react'
import { PROFILE } from './profile.js'

// Contact Section Content
export const CONTACT_PAGE = {
  heading: "Let's",
  headingHighlight: 'Connect',
  subtitle: "Open to freelance projects, collaborations, and opportunities. Drop me a message and I'll respond soon.",
  quickInfo: [
    { icon: Mail, label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { icon: MapPin, label: 'Location', value: PROFILE.location },
    { icon: Clock, label: 'Response Time', value: 'Usually within 24 hours' },
  ],
  form: {
    title: 'Send a Message',
    requiredHint: '* marks are required',
    labels: {
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email Address',
      phone: 'Phone Number (optional, 10 digits)',
      message: 'Your Message',
    },
    placeholders: {
      firstName: 'First Name *',
      lastName: 'Last Name *',
      email: 'Email Address *',
      phone: 'Phone Number (10 digits)',
      message: 'Your Message *',
    },
    submitLabel: 'Send Message',
    sendingLabel: 'Sending...',
    waitLabel: (seconds = 0) => `Wait ${seconds}s`,
    cooldownInfo: (seconds = 0) => `You can send another message in ${seconds} seconds`,
    confirmationNote: "💡 A confirmation email will be sent. Check your Spam/Junk folder if you don't see it.",
  },
  validation: {
    firstNameRequired: 'First name is required',
    lastNameRequired: 'Last name is required',
    emailRequired: 'Email is required',
    emailInvalid: 'Enter a valid email address',
    phoneInvalid: 'Enter a valid 10-digit number',
    messageRequired: 'Message is required',
    messageMinLength: 'Message must be at least 10 characters',
    notConfigured: 'Contact form is not configured. Please check environment variables.',
    submitFailed: 'Something went wrong. Please try again.',
    emailFailed: 'Your message was saved, but the confirmation email could not be sent.',
    saveFailed: 'Your message was emailed, but it could not be saved to the contact list.',
  },
  success: {
    title: 'Message Received!',
    message: "Thanks for reaching out! I'll get back to you within 24 hours.",
    emailNote: "📧 If you don't see a confirmation email, please check your Spam/Junk folder and mark it as 'Not Spam' so future messages arrive in your inbox.",
    button: 'OK',
    closeLabel: 'Close confirmation',
  },
}
