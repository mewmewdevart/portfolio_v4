import { useRef } from 'react'
import { prefersReducedMotion, useIsomorphicLayoutEffect } from '../../lib/motion'
import type { TitleEffect } from '../../types'

interface SectionTitleProps {
  id: string
  title: string
  subtitle: string
  effect: TitleEffect
}

const titleClass =
  'text-[26px] leading-[1.45] font-light tracking-[0.22em] text-ink uppercase sm:text-[42px] sm:tracking-[0.34em] md:text-[50px] md:tracking-[0.4em]'

/** Section heading with clean accessible markup and non-blocking viewport reveal. */
export function SectionTitle({ id, title, subtitle }: SectionTitleProps) {
  const scope = useRef<HTMLDivElement>(null)

  useIsomorphicLayoutEffect(() => {
    const root = scope.current
    if (!root || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return

    if (root.getBoundingClientRect().top < window.innerHeight) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting)
        if (!entry) return
        observer.disconnect()

        if (entry.boundingClientRect.top < window.innerHeight - 48) return

        if (typeof root.animate === 'function') {
          root.animate(
            [
              { opacity: 0.45, transform: 'translateY(14px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' },
          )
        }
      },
      { rootMargin: '0px', threshold: 0 },
    )

    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={scope} className="mb-10 flex flex-col items-center px-4 text-center sm:mb-12">
      <h2 id={id} className={`-mr-[0.22em] sm:-mr-[0.34em] md:-mr-[0.4em] ${titleClass}`}>
        {title}
      </h2>
      <p className="mt-2 max-w-[38rem] text-xs font-normal tracking-[0.2em] text-ink-soft sm:text-[13px] sm:tracking-[0.24em]">
        {subtitle}
      </p>
    </div>
  )
}
