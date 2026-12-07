import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { faCode } from '@fortawesome/free-solid-svg-icons/faCode'
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode'
import { faLayerGroup } from '@fortawesome/free-solid-svg-icons/faLayerGroup'
import { faPalette } from '@fortawesome/free-solid-svg-icons/faPalette'
import { faPenNib } from '@fortawesome/free-solid-svg-icons/faPenNib'
import { faTerminal } from '@fortawesome/free-solid-svg-icons/faTerminal'
import { useRef, useState } from 'react'
import { mascotMessages, siteConfig } from '../../data/site'
import { gsap, motionQueries, ScrollTrigger, useGSAP } from '../../lib/gsap'

interface BurstIconSpec {
  id: string
  icon: IconDefinition
  left: string
  top: string
  spin: number
  tilt: number
}

const BURST_ICONS: readonly BurstIconSpec[] = [
  // 3 itens à esquerda: Programação
  { id: 'code', icon: faCode, left: '20%', top: '26%', spin: 90, tilt: -14 },
  { id: 'terminal', icon: faTerminal, left: '13%', top: '50%', spin: 90, tilt: 10 },
  { id: 'laptop-code', icon: faLaptopCode, left: '22%', top: '74%', spin: 90, tilt: -10 },
  // 3 itens à direita: Design
  { id: 'pen-nib', icon: faPenNib, left: '80%', top: '26%', spin: -90, tilt: 14 },
  { id: 'palette', icon: faPalette, left: '87%', top: '50%', spin: -90, tilt: -10 },
  { id: 'layer-group', icon: faLayerGroup, left: '78%', top: '74%', spin: -90, tilt: 11 },
]

export function HeroSection() {
  const scope = useRef<HTMLElement>(null)
  const [messageIndex, setMessageIndex] = useState(0)

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(motionQueries.allowMotion, () => {
        const cardEl = scope.current?.querySelector<HTMLElement>('[data-hero-card]')
        const burstEls = gsap.utils.toArray<HTMLElement>('[data-burst-item]')
        const floatEls = gsap.utils.toArray<HTMLElement>('[data-burst-float]')

        const centerX = (cardEl?.clientWidth ?? 740) * 0.5
        const centerY = (cardEl?.clientHeight ?? 340) * 0.46

        const origins = burstEls.map((el, index) => ({
          dx: centerX - el.offsetLeft,
          dy: centerY - el.offsetTop,
          spin: BURST_ICONS[index]?.spin ?? 0,
        }))

        burstEls.forEach((el, index) => {
          const origin = origins[index]
          gsap.set(el, { x: origin.dx, y: origin.dy, scale: 0, rotation: origin.spin, autoAlpha: 0 })
        })

        const timeline = gsap
          .timeline({ delay: 1.0 })
          .from('[data-hero-card]', { scale: 0.96, autoAlpha: 0, duration: 0.5, ease: 'power2.out' })

        if (burstEls.length > 0) {
          timeline
            .to(burstEls, {
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              autoAlpha: 1,
              duration: 0.7,
              ease: 'back.out(1.7)',
              stagger: 0.045,
            })
            .fromTo(
              floatEls,
              { y: -5, rotation: -3 },
              { y: 5, rotation: 3, duration: 0.45, ease: 'sine.inOut', repeat: 1, yoyo: true, stagger: { each: 0.04, from: 'random' } },
              '-=0.2',
            )
            .to(
              burstEls,
              {
                x: (index: number) => origins[index].dx,
                y: (index: number) => origins[index].dy,
                scale: 0,
                rotation: (index: number) => origins[index].spin,
                autoAlpha: 0,
                duration: 0.42,
                ease: 'power3.in',
                stagger: 0.035,
              },
              '+=0.15',
            )
        }

        timeline
          .from('[data-hero-logo]', { clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'power2.inOut' }, '-=0.1')
          .from('[data-hero-dot]', { scale: 0, duration: 0.4, ease: 'back.out(3)' })
          .from('[data-mascot]', { yPercent: 60, scaleX: 1.2, scaleY: 0.9, duration: 0.7, ease: 'back.out(2)' }, '-=0.6')
          .from('[data-bubble]', { scale: 0.78, autoAlpha: 0, transformOrigin: 'right center', duration: 0.4, ease: 'back.out(2)' })

        const breathing = gsap.to('[data-mascot-body]', {
          scaleX: 1.05,
          scaleY: 1.02,
          transformOrigin: 'bottom center',
          duration: 1.2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })

        ScrollTrigger.create({
          trigger: '[data-hero-card]',
          start: 'top bottom',
          end: 'bottom top',
          onEnter: () => breathing.play(),
          onEnterBack: () => breathing.play(),
          onLeave: () => breathing.pause(),
          onLeaveBack: () => breathing.pause(),
        })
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
      <div data-hero-card className="relative mx-auto grid h-[280px] max-w-[740px] place-items-center overflow-hidden rounded-card bg-page sm:h-[340px] xl:h-[400px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {BURST_ICONS.map(({ id, icon, left, top, tilt }) => {
            const [width, height, , , pathData] = icon.icon
            const path = Array.isArray(pathData) ? pathData[0] : pathData
            return (
              <div key={id} data-burst-item className="absolute size-0 opacity-0" style={{ left, top }}>
                <div data-burst-float>
                  <svg
                    viewBox={`0 0 ${width} ${height}`}
                    fill="currentColor"
                    className="absolute h-8 w-auto text-ink sm:h-11 md:h-12"
                    style={{ transform: `translate(-50%, -50%) rotate(${tilt}deg)` }}
                  >
                    <path d={path} />
                  </svg>
                </div>
              </div>
            )
          })}
        </div>

        <h1 id="hero-title" className="-mt-6 font-script text-[44px] leading-none font-semibold text-ink min-[420px]:text-[54px] sm:-mt-8 sm:text-[80px] md:text-[92px]">
          <span data-hero-logo className="inline-block px-4">
            {siteConfig.shortName}
            <span data-hero-dot className="inline-block text-accent">.</span>
          </span>
          <span className="sr-only">
            {siteConfig.name} — {siteConfig.role}
          </span>
        </h1>

        <div className="absolute right-0 bottom-0 flex items-end gap-3 pr-3">
          <p
            data-bubble
            role="status"
            className="mb-10 max-w-[160px] rounded-control bg-bubble px-3 py-2 text-xs leading-relaxed font-bold text-ink sm:mb-12 sm:max-w-[260px] sm:px-4 sm:py-2.5"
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
                <span className="absolute -top-2 left-1 size-6 rotate-[-20deg] rounded-[6px_18px_0_18px] bg-mascot" />
                <span className="absolute -top-2 right-1 size-6 rotate-[20deg] rounded-[18px_6px_18px_0] bg-mascot" />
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
