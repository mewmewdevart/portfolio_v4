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
        const scrollTrigger = { trigger: scope.current, start: 'top 82%', once: true }

        if (effect === 'wipe') {
          gsap.set('[data-wipe-text]', { autoAlpha: 0 })
        }
        gsap.set('[data-subtitle-char]', { autoAlpha: 0, y: 6 })

        const timeline = gsap.timeline({ scrollTrigger })

        if (effect === 'roll') {
          timeline.fromTo('[data-roll]', { yPercent: 0 }, { yPercent: -50, duration: 0.7, ease: 'power3.inOut', stagger: 0.06 })
        }
        if (effect === 'wipe') {
          timeline
            .fromTo('[data-wipe-band]', { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.5, ease: 'power3.in' })
            .set('[data-wipe-text]', { autoAlpha: 1 })
            .set('[data-wipe-band]', { transformOrigin: 'right center' })
            .to('[data-wipe-band]', { scaleX: 0, duration: 0.5, ease: 'power3.out' })
        }
        if (effect === 'drop') {
          timeline.from('[data-letter]', { yPercent: -120, autoAlpha: 0, duration: 0.8, ease: 'bounce.out', stagger: 0.1 })
        }

        timeline.to('[data-subtitle-char]', { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.025 }, '-=0.3')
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
    if (effect === 'roll') {
      return letters.map((letter, index) => (
        <span key={index} className="inline-block h-[1.45em] overflow-hidden align-top">
          <span data-roll className="flex flex-col">
            <span>{letter === ' ' ? '\u00A0' : letter}</span>
            <span>{letter === ' ' ? '\u00A0' : letter}</span>
          </span>
        </span>
      ))
    }

    if (effect === 'wipe') {
      return (
        <span className="relative inline-block px-3">
          <span data-wipe-text>{title}</span>
          <span data-wipe-band className="absolute inset-0 origin-left scale-x-0 bg-ink" />
        </span>
      )
    }

    return letters.map((letter, index) => (
      <span key={index} data-letter className="inline-block">
        {letter === ' ' ? '\u00A0' : letter}
      </span>
    ))
  }

  return (
    <div ref={scope} className="mb-10 flex flex-col items-center px-4 text-center sm:mb-12">
      <h2 id={id} className="cursor-default" onMouseEnter={handleHover}>
        <span className="sr-only">{title}</span>
        {/* Negative end margin compensates for the trailing letter-spacing so the title stays centered */}
        <span aria-hidden="true" className={`-mr-[0.22em] inline-flex sm:-mr-[0.34em] md:-mr-[0.4em] ${titleClass}`}>
          {renderVisualTitle()}
        </span>
      </h2>
      <p className="mt-1.5 max-w-[34rem] text-xs font-normal tracking-[0.26em] text-ink-soft sm:tracking-[0.3em]">
        <span className="sr-only">{subtitle}</span>
        <span data-subtitle aria-hidden="true" className="flex flex-wrap justify-center gap-x-[0.35em] gap-y-0.5">
          {subtitle.split(' ').map((word, wordIndex) => (
            <span key={`${word}-${wordIndex}`} className="inline-flex whitespace-nowrap">
              {Array.from(word).map((char, charIndex) => (
                <span key={charIndex} data-subtitle-char className="inline-block">
                  {char}
                </span>
              ))}
            </span>
          ))}
        </span>
      </p>
    </div>
  )
}
