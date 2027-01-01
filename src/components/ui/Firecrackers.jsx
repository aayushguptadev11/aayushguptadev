import PropTypes from 'prop-types'
import { useEffect, useRef } from 'react'
import { FIRECRACKERS_CONFIG } from '../../config/firecrackersdata.js'
import { pickBurstPoint } from '../../utils/firecrackerLayout.js'

/**
 * Full-page firecracker background.
 *
 * Fixed canvas behind all content. Rockets fly up, burst into particles that
 * fall and fade. Colors follow the active light/dark theme. Tuned for smooth
 * use on phones: DPR capped at 2, fewer particles and a 30fps cap on small
 * screens, paused when the tab is hidden, off with reduced motion.
 *
 * Reusable: pass a different `config` (or edit firecrackersdata.js) to change
 * palette, density and timing for another festival.
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 * @param {Object} [props.config] - Optional config override
 */
const Firecrackers = ({ darkMode, config = FIRECRACKERS_CONFIG }) => {
  const canvasRef = useRef(null)
  const darkModeRef = useRef(darkMode)

  useEffect(() => {
    darkModeRef.current = darkMode
  }, [darkMode])

  useEffect(() => {
    if (!config.enabled) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const isSmallScreen = window.matchMedia('(max-width: 639px)').matches
    const tuning = isSmallScreen ? config.intensity.mobile : config.intensity.desktop
    const FRAME_INTERVAL = tuning.frameInterval
    // Keep bursts apart in time so two firecrackers never pop on the same beat.
    const BURST_MIN_GAP = isSmallScreen ? 220 : 120

    let animationId = null
    let width = 0
    let height = 0
    let lastFrame = 0
    let nextLaunchAt = 0
    let lastBurstAt = -Infinity
    let recentBursts = []
    let rockets = []
    let particles = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth || window.innerWidth
      height = canvas.clientHeight || window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const pickColor = () => {
      const palette = darkModeRef.current ? config.palettes.dark : config.palettes.light
      return palette[Math.floor(Math.random() * palette.length)]
    }

    const launchRocket = () => {
      if (rockets.length >= tuning.maxRockets) return
      // Burst anywhere on screen, away from recent bursts.
      const target = pickBurstPoint(width, height, recentBursts)
      const startX = target.x + (Math.random() - 0.5) * width * 0.12
      const startY = height + 8
      // Same, slower speed for every rocket so it rises calmly from the
      // bottom before it bursts. Flight time only depends on distance.
      const rocketSpeed = height * 0.3
      const flightTime = Math.hypot(target.x - startX, target.y - startY) / rocketSpeed
      rockets.push({
        startX,
        startY,
        x: startX,
        y: startY,
        prevX: startX,
        prevY: startY,
        targetX: target.x,
        targetY: target.y,
        elapsed: 0,
        duration: flightTime,
        color: pickColor(),
      })
    }

    const burst = (rocket) => {
      const count = tuning.particlesPerBurst
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35
        const speed = 50 + Math.random() * 190
        const life = 1 + Math.random() * 1
        particles.push({
          x: rocket.x,
          y: rocket.y,
          prevX: rocket.x,
          prevY: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 1.8 + 1,
          color: rocket.color,
          life,
          maxLife: life,
        })
      }
    }

    const draw = (timestamp = 0) => {
      animationId = window.requestAnimationFrame(draw)

      if (timestamp - lastFrame < FRAME_INTERVAL) return
      const dt = lastFrame === 0 ? 0.016 : Math.min((timestamp - lastFrame) / 1000, 0.05)
      lastFrame = timestamp

      // Fade the previous frame instead of clearing it, so sparks leave short
      // trails while the canvas stays transparent over the page background.
      ctx.globalCompositeOperation = 'destination-out'
      const fade = 1 - Math.exp(-dt * 4.5)
      ctx.fillStyle = `rgba(0, 0, 0, ${fade})`
      ctx.fillRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'source-over'

      if (timestamp >= nextLaunchAt) {
        launchRocket()
        nextLaunchAt = timestamp + tuning.launchGapMs * (0.6 + Math.random() * 0.8)
      }

      rockets = rockets.filter((rocket) => {
        rocket.prevX = rocket.x
        rocket.prevY = rocket.y
        rocket.elapsed += dt
        const progress = Math.min(rocket.elapsed / rocket.duration, 1)
        rocket.x = rocket.startX + (rocket.targetX - rocket.startX) * progress
        rocket.y = rocket.startY + (rocket.targetY - rocket.startY) * progress

        const canBurst = progress >= 1 && timestamp - lastBurstAt >= BURST_MIN_GAP
        if (canBurst) {
          burst(rocket)
          recentBursts = [...recentBursts, { x: rocket.x, y: rocket.y }].slice(-4)
          lastBurstAt = timestamp
          return false
        }

        // Draw a line from the last position so the rise is a smooth tail.
        ctx.beginPath()
        ctx.moveTo(rocket.prevX, rocket.prevY)
        ctx.lineTo(rocket.x, rocket.y)
        ctx.lineWidth = 2.2
        ctx.lineCap = 'round'
        ctx.strokeStyle = rocket.color
        ctx.stroke()
        return true
      })

      const gravity = 150
      particles = particles.filter((p) => {
        p.life -= dt
        if (p.life <= 0) return false
        p.prevX = p.x
        p.prevY = p.y
        p.vy += gravity * dt
        p.vx *= 0.985
        p.vy *= 0.985
        p.x += p.vx * dt
        p.y += p.vy * dt

        const alpha = Math.max(0, p.life / p.maxLife)
        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.moveTo(p.prevX, p.prevY)
        ctx.lineTo(p.x, p.y)
        ctx.lineWidth = p.size
        ctx.lineCap = 'round'
        ctx.strokeStyle = p.color
        ctx.stroke()
        return true
      })
      ctx.globalAlpha = 1
    }

    const start = () => {
      if (animationId === null) animationId = window.requestAnimationFrame(draw)
    }

    const stop = () => {
      if (animationId !== null) {
        window.cancelAnimationFrame(animationId)
        animationId = null
      }
    }

    resize()
    lastFrame = 0
    nextLaunchAt = performance.now() + 250
    start()

    const handleResize = () => resize()
    const handleVisibility = () => (document.hidden ? stop() : start())
    window.addEventListener('resize', handleResize)
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      stop()
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [config])

  if (!config.enabled) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden='true'
      className='fixed inset-0 pointer-events-none z-0 w-full h-full'
      style={{ opacity: config.opacity[darkMode ? 'dark' : 'light'] }}
    />
  )
}

Firecrackers.propTypes = {
  /** Whether dark mode is active */
  darkMode: PropTypes.bool.isRequired,
  /** Optional config override (defaults to FIRECRACKERS_CONFIG) */
  config: PropTypes.object,
}

export default Firecrackers
