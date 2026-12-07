import { useRef, useState } from 'react'
import { mascotMessages, siteConfig } from '../../data/site'
import { gsap, motionQueries, useGSAP } from '../../lib/gsap'

export function HeroSection() {
  const scope = useRef<HTMLElement>(null)
  const [messageIndex, setMessageIndex] = useState(0)

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(motionQueries.allowMotion, () => {
        gsap
          .timeline({ delay: 1.7 })
          .from('[data-hero-card]', { scale: 0.96, autoAlpha: 0, duration: 0.6, ease: 'power2.out' })
          // Reveal the wordmark from left to right
          .from('[data-hero-logo]', { clipPath: 'inset(0 100% 0 0)', duration: 1.6, ease: 'power2.inOut' })
          .from('[data-hero-dot]', { scale: 0, duration: 0.4, ease: 'back.out(3)' })
          .from('[data-mascot]', { yPercent: 60, scaleX: 1.2, scaleY: 0.9, duration: 0.7, ease: 'back.out(2)' }, '-=0.6')
          .from('[data-bubble]', { scale: 0.78, autoAlpha: 0, transformOrigin: 'right center', duration: 0.4, ease: 'back.out(2)' })
          .from('[data-hint]', { autoAlpha: 0, duration: 0.4 }, '<')

        // Idle "breathing" of the mascot
        gsap.to('[data-mascot-body]', { scaleX: 1.05, scaleY: 1.02, transformOrigin: 'bottom center', duration: 1.2, ease: 'sine.inOut', repeat: -1, yoyo: true })
      })

      return () => mm.revert()
    },
    { scope },
  )

  const handleMascotClick = contextSafe(() => {
    setMessageIndex((index) => (index + 1) % mascotMessages.length)
    if (window.matchMedia(motionQueries.reduceMotion).matches) return

    gsap
      .timeline()
      .to('[data-mascot]', { scaleX: 1.2, scaleY: 0.85, transformOrigin: 'bottom center', duration: 0.12 })
      .to('[data-mascot]', { y: -30, scaleX: 0.88, scaleY: 1.14, duration: 0.25, ease: 'power2.out' })
      .to('[data-mascot]', { y: 0, scaleX: 1, scaleY: 1, duration: 0.6, ease: 'bounce.out' })
    gsap.fromTo('[data-bubble]', { scale: 0.85 }, { scale: 1, duration: 0.45, ease: 'back.out(3)' })
  })

  return (
    <section ref={scope} id="inicio" aria-labelledby="hero-title">
      <div data-hero-card className="relative mx-auto grid h-[300px] max-w-[740px] place-items-center overflow-hidden rounded-card bg-page sm:h-[360px]">
        <h1 id="hero-title" className="-mt-8 font-sans text-[56px] leading-none font-semibold tracking-tight text-ink min-[420px]:text-[76px] sm:text-[120px] md:text-[136px]">
          <span data-hero-logo className="inline-block px-4">
            {siteConfig.shortName}
            <span data-hero-dot className="inline-block text-accent">.</span>
          </span>
          <span className="sr-only">
            {siteConfig.name} — {siteConfig.role}
          </span>
        </h1>

        {/* Mascot (gray placeholder). Swap it for your own illustration. */}
        <div className="absolute right-0 bottom-0 flex items-end gap-3 pr-3">
          <p
            data-bubble
            role="status"
            className="mb-10 max-w-[150px] rounded-xl bg-[#ebebeb] px-3 py-2 text-[10px] leading-relaxed font-bold text-ink sm:mb-12 sm:max-w-[260px] sm:px-4 sm:py-2.5 sm:text-xs"
          >
            {mascotMessages[messageIndex]}
          </p>
          <div className="relative flex flex-col items-end">
            <button
              type="button"
              data-mascot
              onClick={handleMascotClick}
              aria-label="Mascote: clique para trocar a mensagem"
              className="relative h-[60px] w-[88px] cursor-pointer"
            >
              <span data-mascot-body aria-hidden="true" className="absolute inset-0 rounded-t-[44px] bg-mascot">
                {/* ears */}
                <span className="absolute -top-2 left-1 size-6 rotate-[-20deg] rounded-[6px_18px_0_18px] bg-mascot" />
                <span className="absolute -top-2 right-1 size-6 rotate-[20deg] rounded-[18px_6px_18px_0] bg-mascot" />
                {/* face */}
                <span className="absolute top-6 left-6 size-1.5 rounded-full bg-white" />
                <span className="absolute top-6 right-6 size-1.5 rounded-full bg-white" />
                <span className="absolute top-8 left-1/2 h-1 w-3 -translate-x-1/2 rounded-b-full border-b-2 border-white" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
