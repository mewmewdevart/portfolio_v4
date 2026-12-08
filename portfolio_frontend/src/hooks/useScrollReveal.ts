import type { RefObject } from 'react'
import { gsap, motionQueries, ScrollTrigger, useGSAP } from '../lib/gsap'

/**
 * Fades and lifts every `[data-reveal]` element inside `scope` when it enters
 * the viewport. Elements entering together are staggered.
 * Does nothing when the user prefers reduced motion.
 */
export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      if (!scope.current) return
      const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]', scope.current)
      if (targets.length === 0) return

      const mm = gsap.matchMedia()

      mm.add(motionQueries.allowMotion, () => {
        gsap.set(targets, { opacity: 0, y: 24 })

        ScrollTrigger.batch(targets, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: 'power3.out',
              stagger: 0.06,
              clearProps: 'transform,opacity',
            }),
        })
      })

      return () => mm.revert()
    },
    { scope },
  )
}
