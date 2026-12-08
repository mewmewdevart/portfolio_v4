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
              className="relative -mb-1.5 h-[68px] w-[76px] shrink-0 cursor-pointer sm:-mb-2 sm:h-[88px] sm:w-[98px]"
            >
              <svg
                data-mascot-body
                viewBox="0 0 280 248"
                fill="none"
                aria-hidden="true"
                className="block size-full overflow-visible"
              >
                {/* Corpinho arredondado saindo abaixo da cabeça */}
                <path
                  d="M68 176C54 196 46 222 46 248H234C234 222 226 196 212 176Z"
                  className="fill-mascot"
                />
                {/* Bigodes */}
                <g className="stroke-mascot" strokeWidth="13" strokeLinecap="round">
                  <path d="M54 114 L16 110" />
                  <path d="M54 134 L18 144" />
                  <path d="M226 114 L264 110" />
                  <path d="M226 134 L262 144" />
                </g>
                {/* Cabeça + orelhas */}
                <path
                  d="M140 38C118 38 96 10 78 10C62 10 58 38 58 72C43 92 40 120 44 142C50 176 90 194 140 194C190 194 230 176 236 142C240 120 237 92 222 72C222 38 218 10 202 10C184 10 162 38 140 38Z"
                  className="fill-mascot"
                />
                <g data-cat-eyes="open">
                  <path
                    d="M69 106Q69 104 72 104L86 104C90 104 92 124 98 124C104 124 106 104 110 104L122 104Q125 104 125 107C126 134 114 147 97 147C80 147 68 134 69 106Z"
                    className="fill-white"
                  />
                  <path
                    d="M155 106Q155 104 158 104L170 104C174 104 176 124 182 124C188 124 190 104 194 104L208 104Q211 104 211 107C212 134 200 147 183 147C166 147 154 134 155 106Z"
                    className="fill-white"
                  />
                </g>
                <g data-cat-eyes="blink" className="opacity-0">
                  <rect x="73" y="118" width="48" height="9" rx="4.5" className="fill-white" />
                  <rect x="159" y="118" width="48" height="9" rx="4.5" className="fill-white" />
                </g>
                <g data-cat-eyes="sparkle" className="opacity-0">
                  <path
                    d="M97 100C97 112 87 122 75 122C87 122 97 132 97 144C97 132 107 122 119 122C107 122 97 112 97 100Z"
                    className="fill-white"
                  />
                  <path
                    d="M183 100C183 112 173 122 161 122C173 122 183 132 183 144C183 132 193 122 205 122C193 122 183 112 183 100Z"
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
