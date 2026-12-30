import PropTypes from 'prop-types'
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState, useEffect, useId, useRef } from "react"
import { Sun, Moon, X, Menu, Send } from 'lucide-react';
import { NAV_LINKS, NAV_CONTENT } from '../../config/navigation.js'
import { PROFILE } from '../../config/profile.js'
import { useModalA11y, useScrollLock } from '../../hooks/useModal'
import { resolveNavbarHidden } from '../../utils/navbarVisibility'
import { motionDuration } from '../../utils/motion'

/**
 * Keeps the navbar visible for a short while. Nav-click scrolling is smooth and
 * asynchronous, so the hide-on-scroll handler ignores it while this hold is
 * armed (it re-arms on every scroll tick until scrolling settles).
 *
 * @param {Object} activeRef - Ref holding whether the hold is currently armed
 * @param {Object} timerRef - Ref holding the pending release timer id
 * @param {number} delayMs - How long to hold after the last scroll tick
 */
const holdNavbarVisible = (activeRef, timerRef, delayMs) => {
  activeRef.current = true
  window.clearTimeout(timerRef.current)
  timerRef.current = window.setTimeout(() => {
    activeRef.current = false
  }, delayMs)
}

/**
 * Navbar Component
 * Fixed floating navbar with navigation links, dark mode toggle,
 * responsive overlay menu, and scroll-based active section tracking.
 *
 * Layout note: the menu sheet is a flex child that *flows* directly beneath the
 * pill instead of using a fixed `top` offset — that keeps it visually anchored
 * to the navbar at every viewport (phone, tablet, notched devices) without
 * magic numbers that drift whenever the navbar height changes.
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 * @param {Function} props.toggleDarkMode - Function to toggle dark mode
 */
const Navbar = ({ darkMode, toggleDarkMode }) => {

  // A shared or reloaded /#projects link should paint that section as active
  // straight away, not flash "Home" until the observer catches up.
  const [activeSection, setActiveSection] = useState(() => {
    const hash = window.location.hash.slice(1)
    return NAV_LINKS.some((item) => item.href === `#${hash}`) ? hash : 'home'
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Navbar slides out of the way while the page is scrolling and slides back
  // in as soon as scrolling settles.
  const [isNavHidden, setIsNavHidden] = useState(false);
  const navHiddenRef = useRef(false);
  // Previous scroll offset, so each tick knows which way the page is moving.
  const lastScrollYRef = useRef(0);
  const navRef = useRef(null);
  // Only keyboard focus needs the navbar kept on screen (a focus ring sliding
  // off-screen is a real problem; a link merely left focused by a mouse click is
  // not), so track which kind of interaction the user is on.
  const pointerInteractionRef = useRef(false);
  // Nav-click smooth scrolling must not slide the navbar away — only the user's
  // own scrolling should. True while such a scroll is still in progress.
  const programmaticScrollRef = useRef(false)
  const programmaticScrollTimerRef = useRef(null)
  const prefersReducedMotion = useReducedMotion();
  // Section to scroll to *after* the overlay sheet closes (and its scroll lock releases)
  const pendingHrefRef = useRef(null);
  const menuRef = useRef(null);
  const desktopNavRef = useRef(null);
  // Set when the breakpoint closes the sheet, so focus can follow the layout.
  const focusDesktopNavRef = useRef(false);
  const menuId = useId();

  const navItems = NAV_LINKS;

  // Scroll-based active section tracking.
  // Sections are code-split, so their DOM nodes are swapped in once the chunk
  // resolves — re-connect whenever the set of section nodes actually changes
  // (checking node identity keeps this cheap even though the observer fires on
  // every mutation in the page).
  useEffect(() => {
    let observer = null
    let frame = null
    let current = []

    const connect = () => {
      const next = navItems
        .map(item => document.querySelector(item.href))
        .filter(Boolean)

      const unchanged =
        next.length === current.length && next.every((node, index) => node === current[index])
      if (unchanged) return

      current = next
      observer?.disconnect()
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id')
              if (id) setActiveSection(id)
            }
          })
        },
        {
          rootMargin: '-20% 0px -60% 0px',
          threshold: 0
        }
      )
      next.forEach((node) => observer.observe(node))
    }

    connect()

    const mutation = new MutationObserver(() => {
      if (frame !== null) return
      frame = window.requestAnimationFrame(() => {
        frame = null
        connect()
      })
    })
    mutation.observe(document.body, { childList: true, subtree: true })

    return () => {
      mutation.disconnect()
      if (frame !== null) window.cancelAnimationFrame(frame)
      observer?.disconnect()
    }
  }, [navItems])

  // Hide only while the page is actively scrolling, then bring the navbar back
  // once scrolling settles — it never stays gone.
  // Same rAF-throttled passive listener pattern as the rest of the page, so
  // scrolling never re-renders anything except this one boolean toggle.
  useEffect(() => {
    // Keep the navbar visible while the mobile sheet is open
    if (isMenuOpen) return undefined

    let frame = null
    let showTimer = null

    // The page can move while this effect is torn down and rebuilt (the mobile
    // sheet pins <body>), so start from the real offset instead of a stale one.
    lastScrollYRef.current = window.scrollY

    const reveal = () => {
      showTimer = null
      if (!navHiddenRef.current) return
      navHiddenRef.current = false
      setIsNavHidden(false)
    }

    const update = () => {
      frame = null
      const y = window.scrollY
      const prevY = lastScrollYRef.current
      lastScrollYRef.current = y

      // Nav-click scroll: keep the navbar in place and push the settle check
      // forward on every tick (smooth scrolling can stall for a few frames).
      if (programmaticScrollRef.current) {
        holdNavbarVisible(programmaticScrollRef, programmaticScrollTimerRef, 600)
        window.clearTimeout(showTimer)
        reveal()
        return
      }

      // Hide on the way down only; scrolling up (or back near the top) brings
      // it straight back, and it never leaves while it holds keyboard focus.
      const nextHidden = resolveNavbarHidden({
        prevY,
        y,
        hidden: navHiddenRef.current,
        focusHeld:
          !pointerInteractionRef.current &&
          (navRef.current?.contains(document.activeElement) ?? false),
      })

      window.clearTimeout(showTimer)

      if (!nextHidden) {
        reveal()
        return
      }

      // Actively scrolling down → slide away
      if (!navHiddenRef.current) {
        navHiddenRef.current = true
        setIsNavHidden(true)
      }

      // Scrolling settled → slide back in
      showTimer = window.setTimeout(reveal, 350)
    }

    const handleScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frame !== null) window.cancelAnimationFrame(frame)
      window.clearTimeout(showTimer)
    }
  }, [isMenuOpen])

  // A nav click arms a short hold so its own smooth scroll doesn't slide the
  // navbar away. As soon as the user scrolls themselves that hold is stale, so
  // drop it and let the navbar behave normally again.
  const clearHoldTimer = () => window.clearTimeout(programmaticScrollTimerRef.current)

  useEffect(() => {
    const releaseHold = () => {
      if (!programmaticScrollRef.current) return
      programmaticScrollRef.current = false
      clearHoldTimer()
    }

    const handleKeyDown = () => {
      pointerInteractionRef.current = false
      releaseHold()
    }
    const handlePointer = () => {
      pointerInteractionRef.current = true
    }

    window.addEventListener('wheel', releaseHold, { passive: true })
    window.addEventListener('touchstart', releaseHold, { passive: true })
    window.addEventListener('keydown', handleKeyDown, true)
    window.addEventListener('pointerdown', handlePointer, true)

    return () => {
      window.removeEventListener('wheel', releaseHold)
      window.removeEventListener('touchstart', releaseHold)
      window.removeEventListener('keydown', handleKeyDown, true)
      window.removeEventListener('pointerdown', handlePointer, true)
      clearHoldTimer()
    }
  }, [])

  // Dialog semantics for the mobile sheet: Escape close, Tab trap, focus restore
  useModalA11y({
    isOpen: isMenuOpen,
    onClose: () => setIsMenuOpen(false),
    contentRef: menuRef,
  })

  // The sheet covers a large part of the viewport, so the page behind must not scroll
  useScrollLock(isMenuOpen)

  // `aria-modal` only describes intent; the page behind the sheet also has to
  // leave the accessibility tree and the tab order while it is open.
  useEffect(() => {
    if (!isMenuOpen) return undefined
    const behind = [
      document.getElementById('main-content'),
      document.querySelector('footer'),
    ].filter(Boolean)
    behind.forEach((element) => element.setAttribute('inert', ''))
    return () => behind.forEach((element) => element.removeAttribute('inert'))
  }, [isMenuOpen])

  // Scroll only once the sheet is closed and its scroll lock released, otherwise
  // the lock's scroll restore would undo the smooth scroll.
  useEffect(() => {
    if (isMenuOpen) return undefined
    const href = pendingHrefRef.current
    if (!href) return undefined
    pendingHrefRef.current = null
    // Same rule for the scroll that follows the mobile sheet closing
    holdNavbarVisible(programmaticScrollRef, programmaticScrollTimerRef, 1500)
    const element = document.querySelector(href)
    if (element) element.scrollIntoView({ behavior: 'smooth' })
    return undefined
  }, [isMenuOpen])
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const handleChange = (event) => {
      if (!event.matches) return
      // Above `lg` there is no hamburger to return focus to, so the closing
      // sheet would hand focus back to a hidden button and drop it on <body>.
      if (isMenuOpen) focusDesktopNavRef.current = true
      setIsMenuOpen(false)
    }
    desktop.addEventListener('change', handleChange)
    return () => desktop.removeEventListener('change', handleChange)
  }, [isMenuOpen])

  // Runs after the sheet has unmounted (and its focus restore ran), so this
  // focus wins and lands on a control that is actually visible.
  useEffect(() => {
    if (isMenuOpen || !focusDesktopNavRef.current) return
    focusDesktopNavRef.current = false
    desktopNavRef.current?.querySelector('a')?.focus()
  }, [isMenuOpen])

  const lightColors = {
    navBg: 'bg-linear-to-br from-blue-200 to-white',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-gray-800',
    textActive: 'text-blue-600',
    indicator: 'from-blue-500 to-cyan-500',
    button: 'from-blue-500 to-cyan-500',
  }

  const darkColors = {
    navBg: 'bg-linear-to-br from-gray-700 to-black',
    textPrimary: 'text-white',
    textSecondary: 'text-gray-300',
    textActive: 'text-blue-400',
    indicator: 'from-blue-500 to-cyan-500',
    button: 'from-blue-500 to-cyan-500',
  }

  const colors = darkMode ? darkColors : lightColors;

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setActiveSection(item.href.slice(1));
    // Keep the URL shareable/reload-safe without letting the browser jump ahead
    // of the smooth scroll (replaceState never scrolls).
    window.history.replaceState(null, '', item.href);

    if (isMenuOpen) {
      // Sheet is open: scroll after it closes (see effect above)
      setIsMenuOpen(false);
      pendingHrefRef.current = item.href;
      return;
    }

    holdNavbarVisible(programmaticScrollRef, programmaticScrollTimerRef, 1500);
    const element = document.querySelector(item.href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex flex-col items-center pt-[calc(env(safe-area-inset-top,0px)_+_0.75rem)] sm:pt-[calc(env(safe-area-inset-top,0px)_+_1.25rem)] safe-x pointer-events-none">
      <motion.nav
        ref={navRef}
        aria-label="Primary"
        data-nav-hidden={isNavHidden ? 'true' : 'false'}
        initial={{ y: -100 }}
        animate={{ y: isNavHidden ? '-150%' : 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: 'easeInOut' }}
        className={`relative z-20 pointer-events-auto flex items-center justify-center ${colors.navBg} backdrop-blur-md rounded-2xl px-3 sm:px-4 lg:px-4 xl:px-8 py-2 shadow-lg border w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] lg:w-auto max-w-[calc(100vw-0.75rem)] ${darkMode ? 'border-white/10' : 'border-white/30'}`}>
        <div className="flex items-center justify-between w-full space-x-2 sm:space-x-4 lg:space-x-4 xl:space-x-8">

          {/* Logo */}
          <motion.a
            href={import.meta.env.BASE_URL}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`${PROFILE.logoText} - reload home`}
            className="flex items-center space-x-2 shrink-0 py-2 -my-2">
            <span className={`text-lg sm:text-xl font-bold ${colors.textPrimary}`}>
              {PROFILE.logoText} <span className="text-blue-500">.</span>
            </span>
          </motion.a>

          {/* Navigation items (desktop) */}
          <div ref={desktopNavRef} className="hidden lg:flex items-center space-x-3 xl:space-x-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className="relative"
                aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
              >
                <motion.span
                  tabIndex={-1}
                  className={`block font-medium transition-colors duration-300
                  ${activeSection === item.href.slice(1)
                      ? colors.textActive
                      : `${colors.textSecondary} hover:text-blue-500`
                    }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}>
                  {item.name}
                </motion.span>
                {activeSection === item.href.slice(1) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-linear-to-r rounded-full ${colors.indicator}`}>
                  </motion.div>
                )}
              </a>
            ))}
          </div>

          {/* Right side: Dark Toggle + Hire Me (desktop) + Hamburger (mobile) */}
          <div className="flex items-center space-x-2 sm:space-x-3 ml-auto">
            {/* Dark Toggle Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              className={`flex h-11 w-11 lg:h-10 lg:w-10 items-center justify-center rounded-full ${
                darkMode ? 'bg-gray-700' : 'bg-gray-200'
              } transition-colors`}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-300" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </motion.button>

            {/* Hire Me Button (desktop only) */}
            <motion.a
              href="#contact"
              onClick={(e) => handleNavClick(e, { name: 'Contact', href: '#contact' })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`hidden lg:block px-4 xl:px-6 py-2.5 font-semibold rounded-xl bg-linear-to-r ${colors.button} text-white shadow-md hover:shadow-lg transition-shadow`}>
              {NAV_CONTENT.hireMe}
            </motion.a>

            {/* Hamburger Button (mobile + tablet) */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                // Opening the sheet must never happen behind a hidden navbar
                navHiddenRef.current = false
                setIsNavHidden(false)
                setIsMenuOpen(!isMenuOpen)
              }}
              className={`flex lg:hidden h-11 w-11 items-center justify-center rounded-xl ${
                darkMode ? 'bg-gray-700' : 'bg-gray-200'
              }`}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls={menuId}
            >
              {isMenuOpen ? (
                <X className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-gray-700'}`} />
              ) : (
                <Menu className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-gray-700'}`} />
              )}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/*
        Menu lives OUTSIDE the nav on purpose: `backdrop-blur` on the nav makes it
        the containing block for fixed children, which would shrink the backdrop
        to the navbar box and break fixed positioning. The sheet itself is in
        normal flow so it always sits directly under the pill.
      */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              key="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: motionDuration(prefersReducedMotion, 0.2) }}
              className="fixed inset-0 z-0 lg:hidden pointer-events-auto backdrop-blur-[3px]"
              style={{ backgroundColor: darkMode ? 'rgba(3,7,18,0.62)' : 'rgba(2,6,23,0.4)' }}
              onClick={() => setIsMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="menu-sheet"
              id={menuId}
              ref={menuRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              tabIndex={-1}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className={`relative z-10 mt-3 w-[calc(100%_-_1.5rem)] max-w-md sm:max-w-xl
                max-h-[70dvh] overflow-y-auto overscroll-contain lg:hidden
                pointer-events-auto rounded-2xl shadow-2xl border backdrop-blur-xl ${
                darkMode
                  ? 'bg-gray-900/85 border-white/10'
                  : 'bg-white/85 border-gray-200/70'
              }`}
            >
              <div className="p-3 sm:p-4">
                <div className="grid grid-cols-2 gap-2">
                  {navItems.map((item, index) => {
                    const isActive = activeSection === item.href.slice(1)
                    const Icon = item.icon
                    return (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: prefersReducedMotion ? 0 : 0.05 + index * 0.03,
                          duration: motionDuration(prefersReducedMotion, 0.22),
                        }}
                        whileTap={{ scale: 0.97 }}
                        onClick={(e) => handleNavClick(e, item)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex min-h-12 items-center gap-2 rounded-xl border px-2.5
                          text-[13px] font-medium transition-colors duration-200
                          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:px-3 sm:text-sm ${
                          isActive
                            ? 'border-transparent bg-linear-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                            : darkMode
                              ? 'border-white/10 bg-white/5 text-gray-300 hover:border-white/20 hover:bg-white/10 hover:text-white'
                              : 'border-gray-200 bg-white/70 text-gray-700 hover:border-blue-300 hover:bg-white hover:text-blue-600'
                        }`}
                      >
                        {Icon && (
                          <Icon
                            aria-hidden="true"
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-white' : darkMode ? 'text-blue-400' : 'text-blue-600'
                            }`}
                          />
                        )}
                        <span className="truncate">{item.name}</span>
                      </motion.a>
                    )
                  })}
                </div>

                <motion.a
                  href="#contact"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.05 + navItems.length * 0.03,
                    duration: motionDuration(prefersReducedMotion, 0.22),
                  }}
                  whileTap={{ scale: 0.97 }}
                  onClick={(e) => handleNavClick(e, { name: 'Contact', href: '#contact' })}
                  className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl
                    bg-linear-to-r from-blue-500 to-cyan-500 font-semibold text-white
                    shadow-md transition-shadow hover:shadow-lg hover:shadow-blue-500/25
                    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  <Send aria-hidden="true" className="w-4 h-4" />
                  {NAV_CONTENT.hireMe}
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
};

Navbar.propTypes = {
  /** Whether dark mode is active */
  darkMode: PropTypes.bool.isRequired,
  /** Function to toggle dark mode */
  toggleDarkMode: PropTypes.func.isRequired,
}

export default Navbar
