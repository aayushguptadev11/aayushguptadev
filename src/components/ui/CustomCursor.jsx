import PropTypes from 'prop-types'
import { useEffect, useState, useCallback, useRef } from 'react'
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion'

// One spring pair drives the whole cursor: a single transform per frame on one
// composited layer. The old version ran 6 springs across 3 elements.
const FOLLOW_SPRING = { damping: 24, stiffness: 300, mass: 0.45 }

/**
 * Custom Cursor — lightweight single-layer cursor with click ripple/particle burst.
 * Desktop: one composited layer (halo + dot + tooltip). Mobile: touch ripple.
 * Reduced-motion users get the native cursor instead.
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 */
const CustomCursor = ({ darkMode }) => {
    const cursorX = useMotionValue(-200)
    const cursorY = useMotionValue(-200)
    const x = useSpring(cursorX, FOLLOW_SPRING)
    const y = useSpring(cursorY, FOLLOW_SPRING)

    const [isHovering, setIsHovering] = useState(false)
    const [isClicking, setIsClicking] = useState(false)
    const [hoverType, setHoverType] = useState(null)
    const [showBadge, setShowBadge] = useState(true)
    const [ripples, setRipples] = useState([])
    const [particles, setParticles] = useState([])
    const [touchPos, setTouchPos] = useState({ x: -200, y: -200 })
    const [canHover, setCanHover] = useState(false)
    const [hasTouch, setHasTouch] = useState(false)
    const [touchRippleKey, setTouchRippleKey] = useState(0)
    const rippleId = useRef(0)
    const particleId = useRef(0)
    const timeoutIds = useRef(new Set())

    // Pointer capabilities. `canHover` mirrors the exact CSS media query that
    // hides the native cursor; reduced-motion users always keep the native one.
    useEffect(() => {
        const pointerQuery = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)')
        const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
        const check = () => {
            setCanHover(pointerQuery.matches && !reducedMotionQuery.matches)
            setHasTouch('ontouchstart' in window || navigator.maxTouchPoints > 0)
        }
        check()
        pointerQuery.addEventListener('change', check)
        reducedMotionQuery.addEventListener('change', check)
        window.addEventListener('resize', check)
        return () => {
            pointerQuery.removeEventListener('change', check)
            reducedMotionQuery.removeEventListener('change', check)
            window.removeEventListener('resize', check)
        }
    }, [])

    // Hide the native cursor only while the custom one is actually rendered.
    useEffect(() => {
        document.body.classList.toggle('has-custom-cursor', canHover)
        return () => document.body.classList.remove('has-custom-cursor')
    }, [canHover])

    // Clear every pending removal timer on unmount, not just the last one.
    useEffect(() => {
        const ids = timeoutIds.current
        return () => {
            ids.forEach((id) => window.clearTimeout(id))
            ids.clear()
        }
    }, [])

    const scheduleTimeout = useCallback((callback, delay) => {
        const id = window.setTimeout(() => {
            timeoutIds.current.delete(id)
            callback()
        }, delay)
        timeoutIds.current.add(id)
    }, [])

    const spawnRipple = useCallback((px, py) => {
        const id = rippleId.current++
        setRipples((prev) => [...prev, { id, x: px, y: py }])
        scheduleTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 700)
    }, [scheduleTimeout])

    const spawnParticles = useCallback((px, py) => {
        const count = 8
        const newParticles = Array.from({ length: count }, (_, i) => {
            const angle = (360 / count) * i + Math.random() * 20
            const rad = (angle * Math.PI) / 180
            const distance = 28 + Math.random() * 30
            return {
                id: particleId.current++,
                x: px,
                y: py,
                tx: Math.cos(rad) * distance,
                ty: Math.sin(rad) * distance,
                size: 2.5 + Math.random() * 3.5,
            }
        })
        setParticles((prev) => [...prev, ...newParticles])
        const ids = new Set(newParticles.map((p) => p.id))
        scheduleTimeout(() => setParticles((prev) => prev.filter((p) => !ids.has(p.id))), 600)
    }, [scheduleTimeout])

    // Desktop: mouse events
    useEffect(() => {
        if (!canHover) return undefined

        let animFrameId = null
        let latestPos = { x: -200, y: -200 }

        const updatePos = () => {
            cursorX.set(latestPos.x)
            cursorY.set(latestPos.y)
            animFrameId = null
        }

        const handleMouseMove = (e) => {
            latestPos = { x: e.clientX, y: e.clientY }
            if (!animFrameId) animFrameId = requestAnimationFrame(updatePos)
        }

        const handleMouseDown = (e) => {
            setIsClicking(true)
            spawnRipple(e.clientX, e.clientY)
            spawnParticles(e.clientX, e.clientY)
        }

        const handleMouseUp = () => setIsClicking(false)

        const handleMouseOver = (e) => {
            const t = e.target
            const target = t.closest('a, [role="link"], button, [role="button"], input, textarea, select, [data-cursor-hover]')
            if (!target) {
                setIsHovering(false)
                setHoverType(null)
                setShowBadge(true)
                return
            }

            // The badge floats ~36px below the pointer, so over tiny controls
            // (carousel dots, arrow buttons) or controls hugging the viewport
            // edge it covers the very thing it labels.
            const rect = target.getBoundingClientRect()
            const MARGIN = 48
            const nearEdge =
                rect.left < MARGIN || rect.top < MARGIN ||
                rect.right > window.innerWidth - MARGIN || rect.bottom > window.innerHeight - MARGIN
            setShowBadge(!nearEdge && rect.width >= 44 && rect.height >= 44)

            if (t.closest('a, [role="link"]')) {
                setIsHovering(true)
                setHoverType('link')
            } else if (t.closest('button, [role="button"]')) {
                setIsHovering(true)
                setHoverType('button')
            } else {
                setIsHovering(true)
                setHoverType('input')
            }
        }

        const handleMouseOut = (e) => {
            const rt = e.relatedTarget
            if (!rt?.closest?.('a, button, input, textarea, select, [role="button"], [role="link"], [data-cursor-hover]')) {
                setIsHovering(false)
                setHoverType(null)
                setShowBadge(true)
            }
        }

        window.addEventListener('mousemove', handleMouseMove)
        window.addEventListener('mousedown', handleMouseDown)
        window.addEventListener('mouseup', handleMouseUp)
        window.addEventListener('mouseover', handleMouseOver)
        window.addEventListener('mouseout', handleMouseOut)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('mousedown', handleMouseDown)
            window.removeEventListener('mouseup', handleMouseUp)
            window.removeEventListener('mouseover', handleMouseOver)
            window.removeEventListener('mouseout', handleMouseOut)
            if (animFrameId) cancelAnimationFrame(animFrameId)
        }
    }, [canHover, cursorX, cursorY, spawnRipple, spawnParticles])

    // Mobile: touch ripples (only when the custom cursor is not in use)
    useEffect(() => {
        if (!hasTouch || canHover) return undefined

        let frame = null
        let latestPos = null

        const handleTouchStart = (e) => {
            const touch = e.touches[0]
            setTouchRippleKey((key) => key + 1)
            setTouchPos({ x: touch.clientX, y: touch.clientY })
            spawnRipple(touch.clientX, touch.clientY)
        }

        const handleTouchMove = (e) => {
            const touch = e.touches[0]
            latestPos = { x: touch.clientX, y: touch.clientY }
            if (frame === null) {
                frame = window.requestAnimationFrame(() => {
                    frame = null
                    if (latestPos) setTouchPos(latestPos)
                })
            }
        }

        window.addEventListener('touchstart', handleTouchStart, { passive: true })
        window.addEventListener('touchmove', handleTouchMove, { passive: true })

        return () => {
            window.removeEventListener('touchstart', handleTouchStart)
            window.removeEventListener('touchmove', handleTouchMove)
            if (frame !== null) window.cancelAnimationFrame(frame)
        }
    }, [hasTouch, canHover, spawnRipple])

    // Hover-driven halo scale — a CSS transition, not a per-frame spring.
    const ringScale = !isHovering ? 1 : { link: 1.7, button: 2.0, input: 1.45 }[hoverType] || 1.7

    const glow = darkMode
        ? { ring: '0 0 24px rgba(59,130,246,0.25), inset 0 0 14px rgba(59,130,246,0.08)', dot: '0 0 14px rgba(59,130,246,0.9), 0 0 28px rgba(59,130,246,0.45)' }
        : { ring: '0 0 18px rgba(59,130,246,0.12)', dot: '0 0 10px rgba(59,130,246,0.55), 0 0 20px rgba(59,130,246,0.2)' }

    return (
        <>
            {/* DESKTOP CURSOR — one composited layer */}
            {canHover && (
                <motion.div
                    data-cursor-layer
                    className='fixed top-0 left-0 pointer-events-none z-[9999] hidden lg:block'
                    style={{ x, y, willChange: 'transform' }}
                >
                    {/* Outer halo */}
                    <div
                        className='absolute rounded-full'
                        style={{
                            width: 44,
                            height: 44,
                            left: -22,
                            top: -22,
                            border: `1.5px solid rgba(59, 130, 246, ${isHovering ? 0.6 : 0.28})`,
                            background: isHovering
                                ? 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)'
                                : 'transparent',
                            boxShadow: isHovering ? glow.ring : 'none',
                            transform: `scale(${ringScale})`,
                            transition: 'transform 0.25s cubic-bezier(0.4,0,0.2,1), border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease',
                        }}
                    />

                    {/* Inner dot */}
                    <div
                        className='absolute rounded-full'
                        style={{
                            width: 8,
                            height: 8,
                            left: -4,
                            top: -4,
                            background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                            boxShadow: glow.dot,
                            transform: `scale(${isClicking ? 0.4 : isHovering ? 0 : 1})`,
                            opacity: isHovering ? 0 : 1,
                            transition: 'transform 0.18s ease, opacity 0.18s ease',
                        }}
                    />

                    {/* Tooltip — the wrapper positions it, Framer only animates opacity */}
                    <div
                        className='absolute top-0 left-0'
                        style={{ transform: 'translate(-50%, 36px)', willChange: 'transform' }}
                    >
                        <AnimatePresence>
                            {isHovering && hoverType && showBadge && (
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
                                    className='block whitespace-nowrap text-[10px] font-bold uppercase px-2.5 py-1 rounded-full'
                                    style={{
                                        background: darkMode ? 'rgba(17,24,39,0.92)' : 'rgba(255,255,255,0.96)',
                                        color: '#3b82f6',
                                        border: '1px solid rgba(59,130,246,0.3)',
                                        boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
                                        letterSpacing: '0.08em',
                                    }}
                                >
                                    {hoverType === 'link' && '↗ Open'}
                                    {hoverType === 'button' && '✦ Click'}
                                    {hoverType === 'input' && '✎ Type'}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            )}

            {/* MOBILE TOUCH RIPPLE */}
            {!canHover && hasTouch && (
                <motion.div
                    key={`touch-ripple-${touchRippleKey}`}
                    className='fixed pointer-events-none z-[9998]'
                    style={{ left: touchPos.x - 30, top: touchPos.y - 30 }}
                    initial={{ scale: 0, opacity: 0.5 }}
                    animate={{ scale: 2.5, opacity: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                    <div
                        className='rounded-full'
                        style={{
                            width: 60,
                            height: 60,
                            border: '2px solid rgba(59, 130, 246, 0.5)',
                            background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
                        }}
                    />
                </motion.div>
            )}

            {/* CLICK RIPPLE */}
            <AnimatePresence>
                {ripples.map((ripple) => (
                    <motion.div
                        key={ripple.id}
                        className='fixed pointer-events-none z-[9998]'
                        style={{ left: ripple.x - 22, top: ripple.y - 22 }}
                        initial={{ scale: 0, opacity: 0.8 }}
                        animate={{ scale: 3.2, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.65, ease: 'easeOut' }}
                    >
                        <div
                            className='w-11 h-11 rounded-full'
                            style={{ border: '2px solid rgba(59, 130, 246, 0.55)' }}
                        />
                    </motion.div>
                ))}
            </AnimatePresence>

            {/* PARTICLE BURST */}
            <AnimatePresence>
                {particles.map((p) => (
                    <motion.div
                        key={p.id}
                        className='fixed pointer-events-none z-[9998]'
                        style={{ left: p.x, top: p.y }}
                        initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                        animate={{ x: p.tx, y: p.ty, scale: 0, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                    >
                        <div
                            className='rounded-full'
                            style={{
                                width: p.size,
                                height: p.size,
                                background: 'linear-gradient(135deg, #3b82f6, #22d3ee)',
                                boxShadow: '0 0 6px rgba(59, 130, 246, 0.8)',
                            }}
                        />
                    </motion.div>
                ))}
            </AnimatePresence>
        </>
    )
}

CustomCursor.propTypes = {
    darkMode: PropTypes.bool.isRequired,
}

export default CustomCursor
