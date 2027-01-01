/**
 * New Year firecrackers background config.
 *
 * Reuse for another festival: copy this object (or pass a `config` prop to
 * `<Firecrackers />`) with a new palette and intensity. No animation code
 * needs to change.
 */
export const FIRECRACKERS_CONFIG = {
  /** Master switch. `false` renders nothing. */
  enabled: true,
  /** Overall layer opacity per theme. */
  opacity: {
    dark: 0.85,
    light: 0.55,
  },
  /** Firework colors per theme. */
  palettes: {
    dark: ['#fbbf24', '#fef3c7', '#22d3ee', '#60a5fa', '#f472b6'],
    light: ['#2563eb', '#0d9488', '#d97706', '#0891b2', '#7c3aed'],
  },
  /** Density and speed per screen size. Lower is calmer. */
  intensity: {
    desktop: {
      maxRockets: 5,
      particlesPerBurst: 50,
      launchGapMs: 500,
      frameInterval: 1000 / 60,
    },
    mobile: {
      maxRockets: 3,
      particlesPerBurst: 25,
      launchGapMs: 500,
      frameInterval: 1000 / 30,
    },
  },
}
