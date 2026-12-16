import { useEffect, useRef } from 'react'

/**
 * Shared modal behaviour hooks.
 *
 * - useScrollLock  : reference-counted page scroll lock (works even though
 *                    `html { overflow-x: hidden }` keeps the root scroller alive).
 * - useModalA11y   : dialog semantics — initial focus, Tab trap, Escape close,
 *                    focus restore.
 *
 * Both are safe to use from several modals at the same time (stacking works).
 */

// ─── Reference-counted scroll lock ───────────────────────────────
let lockCount = 0
let savedScrollY = 0
let savedPaddingRight = ''

const lockScroll = () => {
  if (lockCount === 0) {
    const { body, documentElement } = document
    savedScrollY = window.scrollY || documentElement.scrollTop || 0

    // Compensate for the disappearing scrollbar so the layout doesn't jump
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth
    savedPaddingRight = body.style.paddingRight
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    // `html { overflow-x: hidden }` means body-only overflow:hidden is ignored,
    // so pin the body instead (the reliable cross-browser lock).
    body.style.position = 'fixed'
    body.style.top = `-${savedScrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    body.style.overflow = 'hidden'
    documentElement.style.overflowY = 'hidden'
  }
  lockCount += 1
}

const unlockScroll = () => {
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) {
    const { body, documentElement } = document
    body.style.position = ''
    body.style.top = ''
    body.style.left = ''
    body.style.right = ''
    body.style.width = ''
    body.style.overflow = ''
    body.style.paddingRight = savedPaddingRight
    documentElement.style.overflowY = ''
    // Restore instantly: a pending smooth scroll (e.g. the mobile menu's
    // `scrollIntoView('#home')`) must not be animated over by this restore.
    window.scrollTo({ top: savedScrollY, behavior: 'instant' })
  }
}

/**
 * Locks page scrolling while `isOpen` is true.
 * Also stops background scrolling when the user scrolls over the overlay.
 */
export const useScrollLock = (isOpen) => {
  useEffect(() => {
    if (!isOpen) return undefined
    lockScroll()
    return unlockScroll
  }, [isOpen])
}

// ─── Dialog stack ────────────────────────────────────────────────
// Every open dialog pushes a token; only the last one owns Escape/Tab, so a
// stacked overlay (e.g. Coming Soon over a project modal) closes the topmost
// dialog first instead of every open dialog at once.
const dialogStack = []

// ─── Focus helpers ───────────────────────────────────────────────
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const getFocusable = (node) =>
  node ? [...node.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null || el === document.activeElement) : []

/**
 * Dialog accessibility: Escape to close, Tab focus trap, focus restore.
 *
 * @param {Object}            options
 * @param {boolean}           options.isOpen      - whether the dialog is mounted/open
 * @param {Function}          options.onClose     - called on Escape (kept in a ref, so
 *                                                  re-renders don't restart the trap)
 * @param {React.RefObject}   options.contentRef  - ref to the dialog card
 */
export const useModalA11y = ({ isOpen, onClose, contentRef }) => {
  const onCloseRef = useRef(onClose)
  const previousFocusRef = useRef(null)

  // Kept in a ref so the listener identity stays stable across re-renders
  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    if (!isOpen) return undefined

    const token = {}
    dialogStack.push(token)

    previousFocusRef.current = document.activeElement
    const node = contentRef.current

    // Move focus into the dialog (first control, else the card itself)
    const focusTimer = window.setTimeout(() => {
      const [first] = getFocusable(node)
      if (first) first.focus()
      else node?.focus?.()
    }, 60)

    const handleKeyDown = (event) => {
      // Another dialog opened after this one — it owns Escape/Tab now.
      if (dialogStack[dialogStack.length - 1] !== token) return

      if (event.key === 'Escape') {
        event.stopPropagation()
        onCloseRef.current?.()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = getFocusable(node)
      if (focusable.length === 0) {
        event.preventDefault()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      } else if (!node?.contains(document.activeElement)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown, true)

    return () => {
      const stackIndex = dialogStack.indexOf(token)
      if (stackIndex !== -1) dialogStack.splice(stackIndex, 1)
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown, true)
      const previous = previousFocusRef.current
      if (previous && typeof previous.focus === 'function' && document.contains(previous)) {
        previous.focus({ preventScroll: true } )
      }
    }
  }, [isOpen, contentRef])
}

/**
 * Runs `handler` when Escape is pressed (used by non-dialog overlays
 * such as the mobile navigation sheet).
 */
export const useEscapeKey = (isActive, handler) => {
  const handlerRef = useRef(handler)

  useEffect(() => {
    handlerRef.current = handler
  }, [handler])

  useEffect(() => {
    if (!isActive) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') handlerRef.current?.()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isActive])
}
