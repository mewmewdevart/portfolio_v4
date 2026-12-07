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
          .from('[data-mascot]', { yPercent: 130, autoAlpha: 0, scaleX: 1.2, scaleY: 0.9, duration: 0.7, ease: 'back.out(2)' }, '-=0.6')
          .from('[data-bubble]', { scale: 0.4, x: 18, y: 10, autoAlpha: 0, transformOrigin: 'right bottom', duration: 0.45, ease: 'back.out(2.2)' })

        const breathing = gsap.to('[data-mascot-body]', {
          scaleX: 1.05,
          scaleY: 1.02,
          transformOrigin: 'bottom center',
          duration: 1.2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })

        const blink = gsap
          .timeline({ repeat: -1, repeatDelay: 3.4, delay: 2 })
          .set('[data-cat-eyes="open"]', { autoAlpha: 0 })
          .set('[data-cat-eyes="blink"]', { autoAlpha: 1 })
          .to({}, { duration: 0.12 })
          .set('[data-cat-eyes="blink"]', { autoAlpha: 0 })
          .set('[data-cat-eyes="open"]', { autoAlpha: 1 })

        ScrollTrigger.create({
          trigger: '[data-hero-card]',
          start: 'top bottom',
          end: 'bottom top',
          onEnter: () => {
            breathing.play()
            blink.play()
          },
          onEnterBack: () => {
            breathing.play()
            blink.play()
          },
          onLeave: () => {
            breathing.pause()
            blink.pause()
          },
          onLeaveBack: () => {
            breathing.pause()
            blink.pause()
          },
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
      .set('[data-cat-eyes="open"], [data-cat-eyes="blink"]', { autoAlpha: 0 })
      .set('[data-cat-eyes="sparkle"]', { autoAlpha: 1 })
      .to('[data-mascot]', { scaleX: 1.2, scaleY: 0.85, transformOrigin: 'bottom center', duration: 0.12 }, 0)
      .to('[data-mascot]', { y: -30, scaleX: 0.88, scaleY: 1.14, duration: 0.25, ease: 'power2.out' })
      .to('[data-mascot]', { y: 0, scaleX: 1, scaleY: 1, duration: 0.6, ease: 'bounce.out' })
      .set('[data-cat-eyes="sparkle"]', { autoAlpha: 0 }, '-=0.15')
      .set('[data-cat-eyes="open"]', { autoAlpha: 1 })
    gsap.fromTo('[data-bubble]', { scale: 0.82, x: 8, y: 4 }, { scale: 1, x: 0, y: 0, transformOrigin: 'right bottom', duration: 0.45, ease: 'back.out(3)' })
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

        <div className="absolute right-0 bottom-0 flex items-end gap-3.5 pr-3">
          <p
            data-bubble
            role="status"
            className="relative mb-5 max-w-[165px] rounded-control bg-bubble px-3 py-2 text-xs leading-relaxed font-bold text-ink sm:mb-6 sm:max-w-[260px] sm:px-4 sm:py-2.5"
          >
            {mascotMessages[messageIndex]}
            <svg aria-hidden="true" viewBox="0 0 12 14" className="absolute right-[-10px] bottom-2 h-3.5 w-3 fill-bubble">
              <path d="M0 0 C4 4 8 6 12 8 C7 9 3 11 0 14 Z" />
            </svg>
          </p>
          <div className="relative flex flex-col items-end">
            <button
              type="button"
              data-mascot
              onClick={handleMascotClick}
              aria-label="Mascote gato: clique para trocar a mensagem"
              className="relative -mb-4 h-[64px] w-[105px] cursor-pointer sm:-mb-5 sm:h-[72px] sm:w-[118px]"
            >
              <svg
                data-mascot-body
                viewBox="0 0 313 190"
                fill="none"
                aria-hidden="true"
                className="block size-full overflow-visible"
              >
                <ellipse cx="156.5" cy="148.574" rx="156.5" ry="130.5" className="fill-mascot" />
                <path
                  d="M124.418 31.2596C124.418 31.2596 92.1678 -1.56954 76.4519 1.63163C60.736 4.83279 67.8513 58.2844 67.8513 58.2844L124.418 31.2596Z"
                  className="fill-mascot"
                />
                <path
                  d="M188.082 32.7613C188.082 32.7613 222.439 -2.65817 236.206 0.159634C249.972 2.97744 253.082 61 253.082 61L188.112 32.7916L188.082 32.7613Z"
                  className="fill-mascot"
                />
                <path
                  d="M185.593 91.0669C183.927 90.7184 182.261 91.7637 181.857 93.4562C181.705 94.1033 180.14 99.7281 171.103 99.7281C162.066 99.7281 160.955 94.3522 160.804 93.7051C160.602 92.3611 159.541 91.4153 158.229 91.1664C158.178 91.1664 158.128 91.1166 158.077 91.1166C156.411 90.7682 154.745 91.8135 154.341 93.5059C154.19 94.153 152.625 99.7779 143.587 99.7779C134.55 99.7779 133.439 94.4019 133.338 93.7548C133.086 92.0624 131.47 90.9175 129.754 91.1664C128.037 91.4153 126.826 93.0082 127.129 94.7006C127.734 98.5832 131.975 106 143.638 106C150.555 106 154.897 103.362 157.471 100.425C159.945 103.362 164.237 105.95 171.103 105.95C182.665 105.95 187.209 98.5832 188.016 94.7006C188.37 93.058 187.259 91.4153 185.593 91.0669Z"
                  className="fill-white"
                />
                <g data-cat-eyes="open">
                  <path
                    d="M123.082 66.5C123.082 69.5376 120.172 72 116.582 72C112.992 72 110.082 69.5376 110.082 66.5C110.082 63.4624 112.992 61 116.582 61C120.172 61 123.082 63.4624 123.082 66.5Z"
                    className="fill-white"
                  />
                  <path
                    d="M203.082 66.5C203.082 69.5376 200.396 72 197.082 72C193.768 72 191.082 69.5376 191.082 66.5C191.082 63.4624 193.768 61 197.082 61C200.396 61 203.082 63.4624 203.082 66.5Z"
                    className="fill-white"
                  />
                </g>
                <g data-cat-eyes="blink" className="opacity-0">
                  <rect x="102" y="59" width="27.2827" height="8.73048" rx="4.36524" className="fill-white" />
                  <rect x="186.031" y="59" width="27.2827" height="8.73048" rx="4.36524" className="fill-white" />
                </g>
                <g data-cat-eyes="sparkle" className="opacity-0">
                  <path
                    d="M113.5 84C113.5 74.2059 104.794 65.5 95 65.5C104.794 65.5 113.5 56.7941 113.5 47C113.5 56.7941 122.206 65.5 132 65.5C122.206 65.5 113.5 74.2059 113.5 84Z"
                    className="fill-white"
                  />
                  <path
                    d="M201.5 84C201.5 74.2059 192.794 65.5 183 65.5C192.794 65.5 201.5 56.7941 201.5 47C201.5 56.7941 210.206 65.5 220 65.5C210.206 65.5 201.5 74.2059 201.5 84Z"
                    className="fill-white"
                  />
                </g>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
