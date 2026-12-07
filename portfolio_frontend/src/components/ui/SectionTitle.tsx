import { useRef } from 'react'
import { gsap, motionQueries, useGSAP } from '../../lib/gsap'
import type { TitleEffect } from '../../types'

interface SectionTitleProps {
  id: string
  title: string
  subtitle: string
  effect: TitleEffect
}

const titleClass = 'text-[26px] leading-[1.45] font-light tracking-[0.22em] text-ink uppercase sm:text-[42px] sm:tracking-[0.34em] md:text-[50px] md:tracking-[0.4em]'

export function SectionTitle({ id, title, subtitle, effect }: SectionTitleProps) {
  const scope = useRef<HTMLDivElement>(null)
  const letters = Array.from(title)

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(motionQueries.allowMotion, () => {
        const scrollTrigger = { trigger: scope.current, start: 'top 85%', once: true }
        const timeline = gsap.timeline({ scrollTrigger })

        if (effect === 'roll') {
          timeline.fromTo('[data-roll]', { yPercent: 0 }, { yPercent: -50, duration: 0.7, ease: 'power3.inOut', stagger: 0.06 })
        }
        if (effect === 'wipe') {
          timeline
            .set('[data-wipe-text]', { autoAlpha: 0 })
            .fromTo('[data-wipe-band]', { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.5, ease: 'power3.in' })
            .set('[data-wipe-text]', { autoAlpha: 1 })
            .set('[data-wipe-band]', { transformOrigin: 'right center' })
            .to('[data-wipe-band]', { scaleX: 0, duration: 0.5, ease: 'power3.out' })
        }
        if (effect === 'drop') {
          timeline.from('[data-letter]', { yPercent: -120, autoAlpha: 0, duration: 0.8, ease: 'bounce.out', stagger: 0.1 })
        }
        if (effect === 'draw') {
          timeline
            .from('[data-letter]', { autoAlpha: 0, y: 10, duration: 0.5, stagger: 0.08 })
            .fromTo('[data-draw-line]', { strokeDashoffset: 260 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, '-=0.2')
        }

        timeline.from('[data-subtitle] span', { autoAlpha: 0, y: 6, duration: 0.4, stagger: 0.03 }, '-=0.3')
      })

      return () => mm.revert()
    },
    { scope, dependencies: [effect] },
  )

  const handleHover = contextSafe(() => {
    if (effect !== 'roll' || window.matchMedia(motionQueries.reduceMotion).matches) return
    gsap.fromTo('[data-roll]', { yPercent: 0 }, { yPercent: -50, duration: 0.6, ease: 'power3.inOut', stagger: 0.05, overwrite: true })
  })

  const renderVisualTitle = () => {
    switch (effect) {
      case 'roll':
        return letters.map((letter, index) => (
          <span key={index} className="inline-block h-[1.45em] overflow-hidden align-top">
            <span data-roll className="flex flex-col">
              <span>{letter === ' ' ? ' ' : letter}</span>
              <span>{letter === ' ' ? ' ' : letter}</span>
            </span>
          </span>
        ))
      case 'wipe':
        return (
          <span className="relative inline-block px-3">
            <span data-wipe-text>{title}</span>
            <span data-wipe-band className="absolute inset-0 origin-left scale-x-0 bg-ink" />
          </span>
        )
      case 'draw':
        return (
          <span className="relative inline-block">
            {letters.map((letter, index) => (
              <span key={index} data-letter className="inline-block">
                {letter === ' ' ? ' ' : letter}
              </span>
            ))}
            <svg viewBox="0 0 240 20" className="absolute -bottom-2 left-0 h-4 w-full" fill="none" preserveAspectRatio="none">
              <path data-draw-line d="M4 12 C 50 2, 90 18, 130 10 S 200 4, 236 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="260" />
            </svg>
          </span>
        )
      default:
        return letters.map((letter, index) => <span key={index} data-letter className="inline-block">{letter === ' ' ? ' ' : letter}</span>)
    }
  }

  return (
    <div ref={scope} className="mb-10 flex flex-col items-center px-4 text-center sm:mb-12">
      <h2 id={id} className="cursor-default" onMouseEnter={handleHover}>
        <span className="sr-only">{title}</span>
        {/* The extra trailing letter-spacing is balanced with a negative margin */}
        <span aria-hidden="true" className={`-mr-[0.22em] inline-flex sm:-mr-[0.34em] md:-mr-[0.4em] ${titleClass}`}>
          {renderVisualTitle()}
        </span>
      </h2>
      <p data-subtitle className="mt-1 text-xs font-normal tracking-[0.3em] text-ink-soft">
        {Array.from(subtitle).map((char, index) => <span key={index} className="inline-block">{char === ' ' ? ' ' : char}</span>)}
      </p>
    </div>
  )
}
