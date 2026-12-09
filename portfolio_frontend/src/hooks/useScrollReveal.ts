import type { RefObject } from 'react'
import { prefersReducedMotion, useIsomorphicLayoutEffect } from '../lib/motion'

/**
 * Progressive-enhancement reveal for `[data-reveal]` elements inside `scope`.
 * Content remains visible by default (`opacity: 1`) and only animates when
 * entering from the bottom edge of the viewport, preventing mid-screen restarts.
 */
export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  useIsomorphicLayoutEffect(() => {
    const root = scope.current
    if (!root || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          observer.unobserve(el)

          // Skip entrance animation if already well inside the viewport (e.g. fast scroll or anchor jump).
          if (entry.boundingClientRect.top < window.innerHeight - 48) continue

          if (typeof el.animate === 'function') {
            el.animate(
              [
                { opacity: 0.4, transform: 'translateY(16px)' },
                { opacity: 1, transform: 'translateY(0)' },
              ],
              {
                duration: 480,
                delay: (batchIndex++ % 3) * 45,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'backwards',
              },
            )
          }
        }
      },
      { rootMargin: '0px', threshold: 0 },
    )

    for (const el of targets) {
      if (el.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(el)
      }
    }

    return () => observer.disconnect()
  }, [scope])
}
