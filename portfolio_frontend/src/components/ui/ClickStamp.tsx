import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, motionQueries, useGSAP } from '../../lib/gsap'

type StampVariant = 'stars' | 'dots'

interface Stamp {
  id: number
  x: number
  y: number
  rotation: number
  variant: StampVariant
}

interface ParticleSpec {
  dx: number
  dy: number
  size: number
  delay: number
  spin: number
  accent: 'primary' | 'soft'
  hollow?: boolean
}

const INTERACTIVE_SELECTOR = 'a, button, input, textarea, select, label, [role="button"], [role="link"]'
const MAX_ACTIVE_STAMPS = 15
const STAMP_VARIANTS: readonly StampVariant[] = ['stars', 'dots']

const PARTICLE_PRESETS: Record<StampVariant, readonly ParticleSpec[]> = {
  stars: [
    { dx: -46, dy: -36, size: 16, delay: 0, spin: 75, accent: 'primary' },
    { dx: 44, dy: -40, size: 13, delay: 0.03, spin: -65, accent: 'soft' },
    { dx: -56, dy: 10, size: 11, delay: 0.05, spin: 90, accent: 'soft' },
    { dx: 54, dy: 8, size: 15, delay: 0.02, spin: -80, accent: 'primary' },
    { dx: -26, dy: 46, size: 12, delay: 0.04, spin: 60, accent: 'primary' },
    { dx: 30, dy: 44, size: 14, delay: 0.06, spin: -70, accent: 'soft' },
  ],
  dots: [
    { dx: -44, dy: -38, size: 10, delay: 0, spin: 0, accent: 'primary' },
    { dx: 42, dy: -42, size: 8, delay: 0.02, spin: 0, accent: 'soft' },
    { dx: 0, dy: -54, size: 9, delay: 0.04, spin: 0, accent: 'primary', hollow: true },
    { dx: -54, dy: 12, size: 9, delay: 0.03, spin: 0, accent: 'soft' },
    { dx: 54, dy: 14, size: 11, delay: 0.01, spin: 0, accent: 'primary' },
    { dx: -30, dy: 46, size: 8, delay: 0.05, spin: 0, accent: 'primary', hollow: true },
    { dx: 32, dy: 44, size: 10, delay: 0.04, spin: 0, accent: 'soft' },
  ],
}

const dotClasses = {
  solid: { primary: 'bg-accent', soft: 'bg-accent-soft' },
  hollow: { primary: 'border-2 border-accent', soft: 'border-2 border-accent-soft' },
} as const

function StarGlyph({ size, className }: { size: number; className: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5 14.9 9.1 22.5 12l-7.6 2.9L12 22.5l-2.9-7.6L1.5 12l7.6-2.9Z" />
    </svg>
  )
}

function StampMark({ stamp, onDone }: { stamp: Stamp; onDone: (id: number) => void }) {
  const scope = useRef<HTMLDivElement>(null)
  const particles = PARTICLE_PRESETS[stamp.variant]

  useGSAP(
    () => {
      const timeline = gsap.timeline({ onComplete: () => onDone(stamp.id) })

      if (stamp.variant === 'stars') {
        timeline
          .fromTo(
            '[data-stamp-logo]',
            { scale: 2.1, y: -14, autoAlpha: 0, rotation: stamp.rotation - 10 },
            { scale: 0.9, y: 0, autoAlpha: 0.92, rotation: stamp.rotation, duration: 0.14, ease: 'power3.in' },
          )
          .to('[data-stamp-logo]', { scale: 1, duration: 0.24, ease: 'back.out(2.6)' })
      } else {
        timeline
          .fromTo(
            '[data-stamp-logo]',
            { scaleX: 1.5, scaleY: 0.65, y: -10, autoAlpha: 0, rotation: stamp.rotation + 8 },
            { scaleX: 0.9, scaleY: 1.12, y: 0, autoAlpha: 0.92, rotation: stamp.rotation, duration: 0.15, ease: 'power2.out' },
          )
          .to('[data-stamp-logo]', { scaleX: 1, scaleY: 1, duration: 0.32, ease: 'elastic.out(1, 0.5)' })
          .fromTo(
            '[data-stamp-ring]',
            { scale: 0.45, autoAlpha: 0.75 },
            { scale: 1.9, autoAlpha: 0, duration: 0.5, ease: 'power2.out' },
            0.08,
          )
      }

      gsap.utils.toArray<HTMLElement>('[data-stamp-particle]').forEach((particle, index) => {
        const spec = particles[index]
        timeline
          .fromTo(
            particle,
            { x: 0, y: 0, scale: 0, autoAlpha: 0, rotation: 0 },
            {
              x: spec.dx,
              y: spec.dy,
              scale: 1.1,
              autoAlpha: 1,
              rotation: spec.spin,
              duration: 0.45,
              ease: 'power3.out',
            },
            0.08 + spec.delay,
          )
          .to(
            particle,
            {
              x: spec.dx * 1.18,
              y: spec.dy * 1.18,
              scale: 0.4,
              autoAlpha: 0,
              duration: 0.35,
              ease: 'power2.in',
            },
            0.42 + spec.delay,
          )
      })

      timeline.to('[data-stamp-logo]', { autoAlpha: 0, scale: 0.92, duration: 0.5, delay: 2.3, ease: 'power2.out' })
    },
    { scope },
  )

  return (
    <div ref={scope} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: stamp.x, top: stamp.y }}>
      {stamp.variant === 'dots' && (
        <span data-stamp-ring className="absolute top-1/2 left-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent opacity-0" />
      )}

      {particles.map((spec, index) => (
        <span key={index} data-stamp-particle className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0">
          {stamp.variant === 'stars' ? (
            <StarGlyph size={spec.size} className={spec.accent === 'primary' ? 'text-accent' : 'text-accent-soft'} />
          ) : (
            <span
              className={`block rounded-full ${dotClasses[spec.hollow ? 'hollow' : 'solid'][spec.accent]}`}
              style={{ width: spec.size, height: spec.size }}
            />
          )}
        </span>
      ))}

      <div
        data-stamp-logo
        className="relative aspect-[282/258] w-14 bg-accent opacity-0"
        style={{
          WebkitMaskImage: "url('/logo.svg')",
          maskImage: "url('/logo.svg')",
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
        }}
      />
    </div>
  )
}

/**
 * Stamps the SVG logo in the accent color wherever the user clicks outside
 * links and interactive controls, alternating between star and dot burst animations.
 */
export function ClickStamp() {
  const [stamps, setStamps] = useState<Stamp[]>([])
  const nextId = useRef(0)

  const removeStamp = useCallback((id: number) => {
    setStamps((current) => current.filter((stamp) => stamp.id !== id))
  }, [])

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.detail === 0 || window.matchMedia(motionQueries.reduceMotion).matches) return
      const target = event.target as HTMLElement | null
      if (!target || target.closest(INTERACTIVE_SELECTOR)) return

      const id = ++nextId.current
      const variant = STAMP_VARIANTS[(id - 1) % STAMP_VARIANTS.length]
      const rotation = Math.round(Math.random() * 24 - 12)
      setStamps((current) => {
        if (current.length >= MAX_ACTIVE_STAMPS) return current
        return [...current, { id, x: event.pageX, y: event.pageY, rotation, variant }]
      })
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  if (stamps.length === 0) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {stamps.map((stamp) => (
        <StampMark key={stamp.id} stamp={stamp} onDone={removeStamp} />
      ))}
    </div>
  )
}
