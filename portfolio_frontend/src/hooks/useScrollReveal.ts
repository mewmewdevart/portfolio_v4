import { useEffect, type RefObject } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/**
 * Progressive-enhancement reveal for `[data-reveal]` elements inside `scope`.
 * Content remains visible by default (`opacity: 1`) so fast scrolling or
 * disabled JS never leaves empty gaps.
 */
export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = scope.current
    if (!root || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (targets.length === 0) return

    let batchIndex = 0
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          observer.unobserve(el)

          if (typeof el.animate === 'function') {
            el.animate(
              [
                { opacity: 0.55, transform: 'translateY(18px)' },
                { opacity: 1, transform: 'translateY(0)' },
              ],
              {
                duration: 560,
                delay: Math.min(batchIndex++, 5) * 45,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                fill: 'backwards',
              },
            )
          }
        }
        batchIndex = 0
      },
      { rootMargin: '0px 0px -32px 0px', threshold: 0.01 },
    )

    for (const el of targets) {
      const rect = el.getBoundingClientRect()
      if (rect.top > window.innerHeight) {
        observer.observe(el)
      }
    }

    return () => observer.disconnect()
  }, [scope])
}
