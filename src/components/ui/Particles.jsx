import PropTypes from 'prop-types'
import { useEffect, useRef } from 'react'

/**
 * Particles Background Component
 * Canvas-based animated particle system with connecting lines.
 * - DPR aware (crisp on retina instead of upscaled/blurry)
 * - Pauses when the hero is off-screen or the tab is hidden
 * - Lighter (fewer particles, 30fps) on small screens
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 */
const Particles = ({ darkMode }) => {
    const canvasRef = useRef(null)
    const darkModeRef = useRef(darkMode)

    // Update ref when darkMode changes (no re-render needed)
    useEffect(() => {
        darkModeRef.current = darkMode
    }, [darkMode])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return undefined

        const ctx = canvas.getContext('2d')
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const isSmallScreen = window.matchMedia('(max-width: 639px)').matches

        let animationId = null
        let particles = []
        let width = 0
        let height = 0
        let lastFrame = 0

        const MAX_PARTICLES = isSmallScreen ? 24 : 48
        const FRAME_INTERVAL = isSmallScreen ? 1000 / 30 : 1000 / 60
        const LINK_DISTANCE = 110

        const resize = () => {
            // Cap DPR at 2: more pixels than that costs more than it shows
            const dpr = Math.min(window.devicePixelRatio || 1, 2)
            width = canvas.clientWidth || window.innerWidth
            height = canvas.clientHeight || window.innerHeight
            canvas.width = Math.round(width * dpr)
            canvas.height = Math.round(height * dpr)
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        }

        const createParticles = () => {
            const count = Math.min(MAX_PARTICLES, Math.max(12, Math.floor((width * height) / 18000)))
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.4,
                speedY: (Math.random() - 0.5) * 0.4,
                opacity: Math.random() * 0.5 + 0.1,
            }))
        }

        const drawParticles = (timestamp = 0) => {
            animationId = window.requestAnimationFrame(drawParticles)

            // Frame limiting keeps phones cool without stopping the animation
            if (timestamp - lastFrame < FRAME_INTERVAL) return
            lastFrame = timestamp

            ctx.clearRect(0, 0, width, height)
            const isDark = darkModeRef.current

            particles.forEach((p, i) => {
                p.x += p.speedX
                p.y += p.speedY

                if (p.x < 0) p.x = width
                if (p.x > width) p.x = 0
                if (p.y < 0) p.y = height
                if (p.y > height) p.y = 0

                ctx.beginPath()
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
                ctx.fillStyle = isDark
                    ? `rgba(59, 130, 246, ${p.opacity})`
                    : `rgba(59, 130, 246, ${p.opacity * 0.6})`
                ctx.fill()

                // Draw lines between nearby particles
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = p.x - particles[j].x
                    const dy = p.y - particles[j].y
                    const distSq = dx * dx + dy * dy
                    if (distSq < LINK_DISTANCE * LINK_DISTANCE) {
                        const dist = Math.sqrt(distSq)
                        ctx.beginPath()
                        ctx.moveTo(p.x, p.y)
                        ctx.lineTo(particles[j].x, particles[j].y)
                        ctx.strokeStyle = isDark
                            ? `rgba(59, 130, 246, ${0.08 * (1 - dist / LINK_DISTANCE)})`
                            : `rgba(59, 130, 246, ${0.05 * (1 - dist / LINK_DISTANCE)})`
                        ctx.lineWidth = 0.5
                        ctx.stroke()
                    }
                }
            })
        }

        const start = () => {
            if (animationId === null) animationId = window.requestAnimationFrame(drawParticles)
        }

        const stop = () => {
            if (animationId !== null) {
                window.cancelAnimationFrame(animationId)
                animationId = null
            }
        }

        resize()
        createParticles()

        // Reduced motion: draw a single static frame
        if (prefersReducedMotion) {
            ctx.clearRect(0, 0, width, height)
            particles.forEach((p) => {
                ctx.beginPath()
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
                ctx.fillStyle = darkModeRef.current
                    ? `rgba(59, 130, 246, ${p.opacity})`
                    : `rgba(59, 130, 246, ${p.opacity * 0.6})`
                ctx.fill()
            })
            return undefined
        }

        lastFrame = performance.now()
        start()

        const handleResize = () => {
            resize()
            createParticles()
        }
        window.addEventListener('resize', handleResize)

        // Only animate while the hero is actually visible
        let observer = null
        if (typeof IntersectionObserver !== 'undefined') {
            observer = new IntersectionObserver(
                ([entry]) => (entry.isIntersecting ? start() : stop()),
                { threshold: 0 }
            )
            observer.observe(canvas)
        }

        const handleVisibility = () => (document.hidden ? stop() : start())
        document.addEventListener('visibilitychange', handleVisibility)

        return () => {
            stop()
            observer?.disconnect()
            window.removeEventListener('resize', handleResize)
            document.removeEventListener('visibilitychange', handleVisibility)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            aria-hidden='true'
            className='absolute inset-0 pointer-events-none z-0 w-full h-full'
            style={{ opacity: 0.6 }}
        />
    )
}

Particles.propTypes = {
  /** Whether dark mode is active */
  darkMode: PropTypes.bool.isRequired,
}

export default Particles
