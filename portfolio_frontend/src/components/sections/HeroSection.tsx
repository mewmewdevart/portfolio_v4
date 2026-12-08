import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { faCode } from '@fortawesome/free-solid-svg-icons/faCode'
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode'
import { faLayerGroup } from '@fortawesome/free-solid-svg-icons/faLayerGroup'
import { faPalette } from '@fortawesome/free-solid-svg-icons/faPalette'
import { faPenNib } from '@fortawesome/free-solid-svg-icons/faPenNib'
import { faTerminal } from '@fortawesome/free-solid-svg-icons/faTerminal'
import { useRef, useState, useSyncExternalStore } from 'react'
import { mascotMessages, siteConfig } from '../../data/site'
import { gsap, motionQueries, ScrollTrigger, useGSAP } from '../../lib/gsap'

function useIsTouchDevice() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia('(pointer: coarse)')
      mq.addEventListener('change', onStoreChange)
      return () => mq.removeEventListener('change', onStoreChange)
    },
    () => window.matchMedia('(pointer: coarse)').matches,
    () => false,
  )
}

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
  const isTouch = useIsTouchDevice()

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
          .timeline({ delay: 0.45 })
          .from('[data-hero-card]', { scale: 0.96, autoAlpha: 0, duration: 0.4, ease: 'power2.out' })

        if (burstEls.length > 0) {
          timeline
            .to(burstEls, {
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              autoAlpha: 1,
              duration: 0.5,
              ease: 'back.out(1.7)',
              stagger: 0.035,
            })
            .fromTo(
              floatEls,
              { y: -5, rotation: -3 },
              { y: 5, rotation: 3, duration: 0.35, ease: 'sine.inOut', repeat: 1, yoyo: true, stagger: { each: 0.03, from: 'random' } },
              '-=0.15',
            )
            .to(
              burstEls,
              {
                x: (index: number) => origins[index].dx,
                y: (index: number) => origins[index].dy,
                scale: 0,
                rotation: (index: number) => origins[index].spin,
                autoAlpha: 0,
                duration: 0.35,
                ease: 'power3.in',
                stagger: 0.025,
              },
              '+=0.08',
            )
        }

        timeline
          .from('[data-hero-logo]', { clipPath: 'inset(0 100% 0 0)', duration: 0.95, ease: 'power2.inOut' }, '-=0.1')
          .from('[data-hero-dot]', { scale: 0, duration: 0.35, ease: 'back.out(3)' })
          .from('[data-mascot]', { yPercent: 130, autoAlpha: 0, scaleX: 1.2, scaleY: 0.9, duration: 0.55, ease: 'back.out(2)' }, '-=0.45')
          .from('[data-bubble]', { scale: 0.4, x: 18, y: 10, autoAlpha: 0, transformOrigin: 'right bottom', duration: 0.4, ease: 'back.out(2.2)' })
          .from('[data-mascot-hint]', { autoAlpha: 0, y: 4, duration: 0.3 }, '-=0.2')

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
      <div data-hero-card className="relative mx-auto grid h-[250px] max-w-[740px] place-items-center overflow-hidden rounded-card bg-page sm:h-[300px] xl:h-[325px]">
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

        <h1 id="hero-title" className="-mt-8 font-script text-[44px] leading-none font-semibold text-ink min-[420px]:text-[54px] sm:text-[80px] md:text-[92px]">
          <span data-hero-logo className="inline-block px-4">
            {siteConfig.shortName}
            <span data-hero-dot className="inline-block text-accent">.</span>
          </span>
          <span className="sr-only">
            {siteConfig.name} — {siteConfig.role}
          </span>
        </h1>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-end gap-2.5 pr-2.5 pl-3 sm:gap-3.5 sm:pr-3 sm:pl-6">
          <p
            data-bubble
            role="status"
            className="relative mb-6 min-w-0 max-w-[240px] rounded-control bg-bubble px-2.5 py-1.5 text-[11px] leading-snug font-bold text-ink sm:mb-8 sm:max-w-[270px] sm:px-4 sm:py-2.5 sm:text-xs sm:leading-relaxed"
          >
            {mascotMessages[messageIndex]}
            <svg aria-hidden="true" viewBox="0 0 12 14" className="absolute right-[-9px] bottom-2.5 h-3 w-2.5 fill-bubble sm:right-[-10px] sm:h-3.5 sm:w-3">
              <path d="M0 0 C4 4 8 6 12 8 C7 9 3 11 0 14 Z" />
            </svg>
          </p>
          <div className="relative flex shrink-0 flex-col items-end">
            <span
              data-mascot-hint
              aria-hidden="true"
              className="mb-1 mr-1 rounded-full bg-panel/85 px-2 py-0.5 text-[10px] font-medium tracking-wide text-ink-soft shadow-sm"
            >
              {isTouch ? 'Toque em mim' : 'Clique em mim'}
            </span>
            <button
              type="button"
              data-mascot
              onClick={handleMascotClick}
              aria-label="Mascote gato: clique para trocar a mensagem"
              className="relative mb-0.5 h-[66px] w-[96px] shrink-0 cursor-pointer sm:mb-1 sm:h-[82px] sm:w-[120px]"
            >
              <svg
                data-mascot-body
                viewBox="18 20 120 82"
                fill="none"
                aria-hidden="true"
                className="block size-full overflow-visible"
              >
                {/* Bigodes */}
                <path
                  d="M35.1004 66.3L23.4004 63.7M35.1004 74.1L24.7004 75.4M120.9 66.3L132.6 63.7M120.9 74.1L131.3 75.4"
                  className="stroke-mascot"
                  strokeWidth="3.64"
                  strokeLinecap="round"
                />
                {/* Cabeça + orelhas no shape do logo */}
                <path
                  d="M37.6996 83.2C32.4996 65 37.6996 49.4 45.4996 41.6C44.1996 31.2 45.4996 23.4 50.6996 23.4C55.8996 23.4 61.0996 29.9 66.2996 33.8C74.0996 31.85 81.8996 31.85 89.6996 33.8C94.8996 29.9 100.1 23.4 105.3 23.4C110.5 23.4 111.8 31.2 110.5 41.6C118.3 49.4 123.5 65 118.3 83.2C109.2 94.9 46.7996 94.9 37.6996 83.2Z"
                  className="fill-mascot"
                />
                {/* Patinhas inferiores */}
                <path
                  d="M50.7002 92.3C50.7002 94.3687 51.7959 96.3526 53.7463 97.8154C55.6967 99.2782 58.3419 100.1 61.1002 100.1C63.8584 100.1 66.5037 99.2782 68.4541 97.8154C70.4045 96.3526 71.5002 94.3687 71.5002 92.3C71.5002 90.2313 70.4045 88.2474 68.4541 86.7846C66.5037 85.3218 63.8584 84.5 61.1002 84.5C58.3419 84.5 55.6967 85.3218 53.7463 86.7846C51.7959 88.2474 50.7002 90.2313 50.7002 92.3ZM84.5002 92.3C84.5002 94.3687 85.5959 96.3526 87.5463 97.8154C89.4967 99.2782 92.1419 100.1 94.9002 100.1C97.6584 100.1 100.304 99.2782 102.254 97.8154C104.204 96.3526 105.3 94.3687 105.3 92.3C105.3 90.2313 104.204 88.2474 102.254 86.7846C100.304 85.3218 97.6584 84.5 94.9002 84.5C92.1419 84.5 89.4967 85.3218 87.5463 86.7846C85.5959 88.2474 84.5002 90.2313 84.5002 92.3Z"
                  className="fill-mascot stroke-page"
                  strokeWidth="1.4"
                />
                {/* Focinho e boquinha */}
                <path
                  d="M75.4004 69.55H80.6004L78.0004 72.41L75.4004 69.55Z"
                  className="fill-white stroke-white"
                  strokeWidth="1.56"
                  strokeLinejoin="round"
                />
                <path
                  d="M72.1504 74.36C74.1437 76.6133 76.0937 76.5266 78.0004 74.1C79.9071 76.5266 81.8571 76.6133 83.8504 74.36"
                  className="stroke-white"
                  strokeWidth="2.08"
                  strokeLinecap="round"
                />
                {/* Olhos abertos */}
                <g data-cat-eyes="open">
                  <path
                    d="M63.6996 67.21C66.3561 67.21 68.5096 64.4745 68.5096 61.1C68.5096 57.7255 66.3561 54.99 63.6996 54.99C61.0432 54.99 58.8896 57.7255 58.8896 61.1C58.8896 64.4745 61.0432 67.21 63.6996 67.21Z"
                    className="fill-white"
                  />
                  <path
                    d="M92.3002 67.21C94.9567 67.21 97.1102 64.4745 97.1102 61.1C97.1102 57.7255 94.9567 54.99 92.3002 54.99C89.6437 54.99 87.4902 57.7255 87.4902 61.1C87.4902 64.4745 89.6437 67.21 92.3002 67.21Z"
                    className="fill-white"
                  />
                </g>
                {/* Piscada */}
                <g data-cat-eyes="blink" className="opacity-0">
                  <rect x="57.7" y="59.8" width="12" height="2.8" rx="1.4" className="fill-white" />
                  <rect x="86.3" y="59.8" width="12" height="2.8" rx="1.4" className="fill-white" />
                </g>
                {/* Brilho ao clicar */}
                <g data-cat-eyes="sparkle" className="opacity-0">
                  <path
                    d="M63.7 54C63.7 57.9 60.5 61.1 56.6 61.1C60.5 61.1 63.7 64.3 63.7 68.2C63.7 64.3 66.9 61.1 70.8 61.1C66.9 61.1 63.7 57.9 63.7 54Z"
                    className="fill-white"
                  />
                  <path
                    d="M92.3 54C92.3 57.9 89.1 61.1 85.2 61.1C89.1 61.1 92.3 64.3 92.3 68.2C92.3 64.3 95.5 61.1 99.4 61.1C95.5 61.1 92.3 57.9 92.3 54Z"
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
