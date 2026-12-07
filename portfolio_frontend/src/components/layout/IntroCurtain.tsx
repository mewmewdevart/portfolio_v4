import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../../data/site'
import { gsap, motionQueries, useGSAP } from '../../lib/gsap'

/**
 * Opening transition: locks scrolling and reveals the wordmark over two
 * charcoal panels that slide out sideways while their bottom corners curve.
 * Skipped for reduced motion.
 */
export function IntroCurtain() {
  const scope = useRef<HTMLDivElement>(null)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    if (isDone) return

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

    const root = document.documentElement
    const body = document.body
    const prevRootOverflow = root.style.overflow
    const prevBodyOverflow = body.style.overflow

    root.style.overflow = 'hidden'
    body.style.overflow = 'hidden'

    return () => {
      root.style.overflow = prevRootOverflow
      body.style.overflow = prevBodyOverflow
    }
  }, [isDone])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(motionQueries.reduceMotion, () => setIsDone(true))

      mm.add(motionQueries.allowMotion, () => {
        gsap
          .timeline({ onComplete: () => setIsDone(true) })
          .from('[data-intro-logo]', { clipPath: 'inset(0 100% 0 0)', duration: 0.65, ease: 'power2.inOut' })
          .to('[data-intro-logo]', { autoAlpha: 0, duration: 0.25, delay: 0.15 })
          .to('[data-panel="left"]', { xPercent: -101, borderBottomRightRadius: '100%', duration: 0.65, ease: 'power3.inOut' }, '<')
          .to('[data-panel="right"]', { xPercent: 101, borderBottomLeftRadius: '100%', duration: 0.65, ease: 'power3.inOut' }, '<')
      })

      return () => mm.revert()
    },
    { scope },
  )

  if (isDone) return null

  return (
    <div ref={scope} aria-hidden="true" className="fixed inset-0 z-50 flex">
      <div data-panel="left" className="h-full w-1/2 bg-ink" />
      <div data-panel="right" className="h-full w-1/2 bg-ink" />
      <span data-intro-logo className="absolute inset-0 m-auto h-fit w-fit font-script text-4xl font-semibold text-white sm:text-6xl">
        {siteConfig.shortName}.
      </span>
    </div>
  )
}
