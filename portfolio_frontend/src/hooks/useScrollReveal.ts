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
      const mm = gsap.matchMedia()

      mm.add(motionQueries.allowMotion, () => {
        const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]')
        gsap.set(targets, { autoAlpha: 0, y: 96, rotation: 3, transformOrigin: 'left bottom' })

        ScrollTrigger.batch(targets, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              rotation: 0,
              duration: 0.7,
              ease: 'expo.out',
              stagger: 0.08,
            }),
        })
      })

      return () => mm.revert()
    },
    { scope },
  )
}
