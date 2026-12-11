import { useCallback, useEffect, useRef, useState } from 'react'
import { STAMP_RAIN_EVENT } from '../../lib/consoleEasterEgg'
import { prefersReducedMotion } from '../../lib/motion'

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
    { dx: 44, dy: -40, size: 13, delay: 30, spin: -65, accent: 'soft' },
    { dx: -56, dy: 10, size: 11, delay: 50, spin: 90, accent: 'soft' },
    { dx: 54, dy: 8, size: 15, delay: 20, spin: -80, accent: 'primary' },
    { dx: -26, dy: 46, size: 12, delay: 40, spin: 60, accent: 'primary' },
    { dx: 30, dy: 44, size: 14, delay: 60, spin: -70, accent: 'soft' },
  ],
  dots: [
    { dx: -44, dy: -38, size: 10, delay: 0, spin: 0, accent: 'primary' },
    { dx: 42, dy: -42, size: 8, delay: 20, spin: 0, accent: 'soft' },
    { dx: 0, dy: -54, size: 9, delay: 40, spin: 0, accent: 'primary', hollow: true },
    { dx: -54, dy: 12, size: 9, delay: 30, spin: 0, accent: 'soft' },
    { dx: 54, dy: 14, size: 11, delay: 10, spin: 0, accent: 'primary' },
    { dx: -30, dy: 46, size: 8, delay: 50, spin: 0, accent: 'primary', hollow: true },
    { dx: 32, dy: 44, size: 10, delay: 40, spin: 0, accent: 'soft' },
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

  useEffect(() => {
    const root = scope.current
    if (!root) return

    const logo = root.querySelector<HTMLElement>('[data-stamp-logo]')
    const ring = root.querySelector<HTMLElement>('[data-stamp-ring]')
    const particleNodes = Array.from(root.querySelectorAll<HTMLElement>('[data-stamp-particle]'))

    if (!logo || typeof logo.animate !== 'function') {
      const timer = window.setTimeout(() => onDone(stamp.id), 2500)
      return () => window.clearTimeout(timer)
    }

    const logoAnim = logo.animate(
      stamp.variant === 'stars'
        ? [
            { transform: `translateY(-14px) scale(2.1) rotate(${stamp.rotation - 10}deg)`, opacity: 0, offset: 0 },
            { transform: `translateY(0) scale(0.92) rotate(${stamp.rotation}deg)`, opacity: 0.92, offset: 0.06 },
            { transform: `translateY(0) scale(1) rotate(${stamp.rotation}deg)`, opacity: 0.92, offset: 0.16 },
            { transform: `translateY(0) scale(1) rotate(${stamp.rotation}deg)`, opacity: 0.92, offset: 0.84 },
            { transform: `translateY(0) scale(0.92) rotate(${stamp.rotation}deg)`, opacity: 0, offset: 1 },
          ]
        : [
            { transform: `translateY(-10px) scaleX(1.45) scaleY(0.68) rotate(${stamp.rotation + 8}deg)`, opacity: 0, offset: 0 },
            { transform: `translateY(0) scaleX(0.92) scaleY(1.1) rotate(${stamp.rotation}deg)`, opacity: 0.92, offset: 0.07 },
            { transform: `translateY(0) scale(1) rotate(${stamp.rotation}deg)`, opacity: 0.92, offset: 0.2 },
            { transform: `translateY(0) scale(1) rotate(${stamp.rotation}deg)`, opacity: 0.92, offset: 0.84 },
            { transform: `translateY(0) scale(0.92) rotate(${stamp.rotation}deg)`, opacity: 0, offset: 1 },
          ],
      { duration: 3000, easing: 'ease-out', fill: 'forwards' },
    )

    ring?.animate(
      [
        { transform: 'translate(-50%, -50%) scale(0.45)', opacity: 0.75 },
        { transform: 'translate(-50%, -50%) scale(1.9)', opacity: 0 },
      ],
      { duration: 500, delay: 80, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
    )

    particleNodes.forEach((node, index) => {
      const spec = particles[index]
      node.animate(
        [
          { transform: 'translate(-50%, -50%) scale(0) rotate(0deg)', opacity: 0, offset: 0 },
          { transform: `translate(calc(-50% + ${spec.dx}px), calc(-50% + ${spec.dy}px)) scale(1.1) rotate(${spec.spin}deg)`, opacity: 1, offset: 0.55 },
          { transform: `translate(calc(-50% + ${spec.dx * 1.18}px), calc(-50% + ${spec.dy * 1.18}px)) scale(0.4) rotate(${spec.spin}deg)`, opacity: 0, offset: 1 },
        ],
        { duration: 750, delay: 80 + spec.delay, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
      )
    })

    logoAnim.onfinish = () => onDone(stamp.id)
    return () => {
      logoAnim.cancel()
    }
  }, [onDone, particles, stamp])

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

  const spawnStamp = useCallback((x: number, y: number) => {
    const id = ++nextId.current
    const variant = STAMP_VARIANTS[(id - 1) % STAMP_VARIANTS.length]
    const rotation = Math.round(Math.random() * 24 - 12)
    setStamps((current) => {
      if (current.length >= MAX_ACTIVE_STAMPS) return current
      return [...current, { id, x, y, rotation, variant }]
    })
  }, [])

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.detail === 0 || prefersReducedMotion()) return
      const target = event.target as HTMLElement | null
      if (!target || target.closest(INTERACTIVE_SELECTOR)) return
      spawnStamp(event.pageX, event.pageY)
    }

    const rainTimers: number[] = []
    const handleStampRain = () => {
      if (prefersReducedMotion()) return
      const padX = Math.min(80, window.innerWidth * 0.12)
      const padY = Math.min(90, window.innerHeight * 0.15)
      const spanX = Math.max(120, window.innerWidth - padX * 2)
      const spanY = Math.max(120, window.innerHeight - padY * 2)

      for (let i = 0; i < 10; i++) {
        const timer = window.setTimeout(() => {
          const x = window.scrollX + padX + Math.random() * spanX
          const y = window.scrollY + padY + Math.random() * spanY
          spawnStamp(x, y)
        }, i * 90)
        rainTimers.push(timer)
      }
    }

    document.addEventListener('click', handleClick)
    window.addEventListener(STAMP_RAIN_EVENT, handleStampRain)
    return () => {
      document.removeEventListener('click', handleClick)
      window.removeEventListener(STAMP_RAIN_EVENT, handleStampRain)
      rainTimers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [spawnStamp])

  if (stamps.length === 0) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {stamps.map((stamp) => (
        <StampMark key={stamp.id} stamp={stamp} onDone={removeStamp} />
      ))}
    </div>
  )
}
