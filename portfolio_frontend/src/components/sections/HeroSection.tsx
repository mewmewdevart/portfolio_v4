import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { faCode } from '@fortawesome/free-solid-svg-icons/faCode'
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode'
import { faLayerGroup } from '@fortawesome/free-solid-svg-icons/faLayerGroup'
import { faPalette } from '@fortawesome/free-solid-svg-icons/faPalette'
import { faPenNib } from '@fortawesome/free-solid-svg-icons/faPenNib'
import { faTerminal } from '@fortawesome/free-solid-svg-icons/faTerminal'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { mascotMessages, siteConfig } from '../../data/site'
import { prefersReducedMotion, useIsomorphicLayoutEffect } from '../../lib/motion'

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

/** Clicks within the window that make the mascot grumpy. */
const SPAM_CLICKS = 5
const SPAM_WINDOW_MS = 2000
/** How long the mascot ignores clicks while grumpy. */
const GRUMPY_MS = 4500
const GRUMPY_MESSAGE = 'Ei, calma! Não precisa apertar tantas vezes seguidas 😾'
const CALM_MESSAGE = 'Pronto, passou. Pode clicar de novo, mas com calma 😺'

const BURST_ICONS: readonly BurstIconSpec[] = [
  { id: 'code', icon: faCode, left: '20%', top: '26%', spin: 90, tilt: -14 },
  { id: 'terminal', icon: faTerminal, left: '13%', top: '50%', spin: 90, tilt: 10 },
  { id: 'laptop-code', icon: faLaptopCode, left: '22%', top: '74%', spin: 90, tilt: -10 },
  { id: 'pen-nib', icon: faPenNib, left: '80%', top: '26%', spin: -90, tilt: 14 },
  { id: 'palette', icon: faPalette, left: '87%', top: '50%', spin: -90, tilt: -10 },
  { id: 'layer-group', icon: faLayerGroup, left: '78%', top: '74%', spin: -90, tilt: 11 },
]

export function HeroSection() {
  const scope = useRef<HTMLElement>(null)
  const [messageIndex, setMessageIndex] = useState(0)
  const [isSparkling, setIsSparkling] = useState(false)
  const sparkleTimerRef = useRef<number | undefined>(undefined)
  const [isGrumpy, setIsGrumpy] = useState(false)
  const [overrideMessage, setOverrideMessage] = useState<string | null>(null)
  const clickTimesRef = useRef<number[]>([])
  const grumpyTimerRef = useRef<number | undefined>(undefined)
  const isTouch = useIsTouchDevice()

  useIsomorphicLayoutEffect(() => {
    const root = scope.current
    if (!root || prefersReducedMotion()) return

    const cardEl = root.querySelector<HTMLElement>('[data-hero-card]')
    const logoEl = root.querySelector<HTMLElement>('[data-hero-logo]')
    const dotEl = root.querySelector<HTMLElement>('[data-hero-dot]')
    const mascotEl = root.querySelector<HTMLElement>('[data-mascot]')
    const bubbleEl = root.querySelector<HTMLElement>('[data-bubble]')
    const hintEl = root.querySelector<HTMLElement>('[data-mascot-hint]')
    const burstEls = Array.from(root.querySelectorAll<HTMLElement>('[data-burst-item]'))
    const floatEls = Array.from(root.querySelectorAll<HTMLElement>('[data-burst-float]'))

    if (!cardEl || typeof cardEl.animate !== 'function') return

    const animations: Animation[] = []
    const centerX = cardEl.clientWidth * 0.5
    const centerY = cardEl.clientHeight * 0.46

    animations.push(
      cardEl.animate(
        [{ transform: 'scale(0.96)' }, { transform: 'scale(1)' }],
        { duration: 400, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' },
      ),
    )

    burstEls.forEach((el, index) => {
      const dx = centerX - el.offsetLeft
      const dy = centerY - el.offsetTop
      const spin = BURST_ICONS[index]?.spin ?? 0

      // 1. Burst outward with back.out(1.7) overshoot
      animations.push(
        el.animate(
          [
            { transform: `translate(${dx}px, ${dy}px) scale(0) rotate(${spin}deg)`, opacity: 0 },
            { transform: 'translate(0px, 0px) scale(1) rotate(0deg)', opacity: 1 },
          ],
          {
            duration: 500,
            delay: 80 + index * 35,
            easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            fill: 'both',
          },
        ),
      )

      // 2. Pull smoothly back into center with power3.in acceleration
      animations.push(
        el.animate(
          [
            { transform: 'translate(0px, 0px) scale(1) rotate(0deg)', opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) scale(0) rotate(${spin}deg)`, opacity: 0 },
          ],
          {
            duration: 300,
            delay: 600 + index * 20,
            easing: 'cubic-bezier(0.55, 0.055, 0.675, 0.19)',
            fill: 'forwards',
          },
        ),
      )
    })

    // Gentle mid-air hover wiggle overlapping burstOut -> burstIn
    floatEls.forEach((el, index) => {
      animations.push(
        el.animate(
          [
            { transform: 'translateY(0px) rotate(0deg)', easing: 'ease-in-out' },
            { transform: 'translateY(-5px) rotate(-3deg)', easing: 'ease-in-out' },
            { transform: 'translateY(5px) rotate(3deg)', easing: 'ease-in-out' },
            { transform: 'translateY(0px) rotate(0deg)' },
          ],
          {
            duration: 480,
            delay: 260 + index * 25,
          },
        ),
      )
    })

    if (logoEl) {
      animations.push(
        logoEl.animate(
          [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }],
          {
            duration: 700,
            delay: 650,
            easing: 'cubic-bezier(0.45, 0.05, 0.55, 0.95)',
            fill: 'backwards',
          },
        ),
      )
    }

    if (dotEl) {
      animations.push(
        dotEl.animate(
          [{ transform: 'scale(0)' }, { transform: 'scale(1)' }],
          {
            duration: 350,
            delay: 1250,
            easing: 'cubic-bezier(0.34, 1.9, 0.64, 1)',
            fill: 'backwards',
          },
        ),
      )
    }

    if (mascotEl) {
      animations.push(
        mascotEl.animate(
          [
            { transform: 'translateY(130%) scaleX(1.2) scaleY(0.9)', opacity: 0 },
            { transform: 'translateY(0%) scaleX(1) scaleY(1)', opacity: 1 },
          ],
          {
            duration: 500,
            delay: 1050,
            easing: 'cubic-bezier(0.34, 1.65, 0.64, 1)',
            fill: 'backwards',
          },
        ),
      )
    }

    if (bubbleEl) {
      animations.push(
        bubbleEl.animate(
          [
            { transform: 'translate(18px, 10px) scale(0.4)', opacity: 0 },
            { transform: 'translate(0px, 0px) scale(1)', opacity: 1 },
          ],
          {
            duration: 400,
            delay: 1350,
            easing: 'cubic-bezier(0.34, 1.72, 0.64, 1)',
            fill: 'backwards',
          },
        ),
      )
    }

    if (hintEl) {
      animations.push(
        hintEl.animate(
          [
            { transform: 'translateY(4px)', opacity: 0 },
            { transform: 'translateY(0px)', opacity: 1 },
          ],
          {
            duration: 300,
            delay: 1500,
            easing: 'ease-out',
            fill: 'backwards',
          },
        ),
      )
    }

    return () => {
      animations.forEach((anim) => anim.cancel())
    }
  }, [])

  useEffect(() => {
    return () => {
      if (sparkleTimerRef.current) window.clearTimeout(sparkleTimerRef.current)
      if (grumpyTimerRef.current) window.clearTimeout(grumpyTimerRef.current)
    }
  }, [])

  const sparkle = (durationMs = 950) => {
    setIsSparkling(true)
    if (sparkleTimerRef.current) window.clearTimeout(sparkleTimerRef.current)
    sparkleTimerRef.current = window.setTimeout(() => setIsSparkling(false), durationMs)
  }

  const animateBubblePop = (durationMs = 450) => {
    const bubbleEl = scope.current?.querySelector<HTMLElement>('[data-bubble]')
    if (prefersReducedMotion() || !bubbleEl || typeof bubbleEl.animate !== 'function') return
    bubbleEl.animate(
      [
        { transform: 'scale(0.82) translate(8px, 4px)' },
        { transform: 'scale(1) translate(0, 0)' },
      ],
      { duration: durationMs, easing: 'cubic-bezier(0.34, 1.9, 0.64, 1)' },
    )
  }

  const becomeGrumpy = () => {
    clickTimesRef.current = []
    setIsGrumpy(true)
    setIsSparkling(false)
    setOverrideMessage(GRUMPY_MESSAGE)
    animateBubblePop(550)

    const mascotEl = scope.current?.querySelector<HTMLElement>('[data-mascot]')
    if (!prefersReducedMotion() && mascotEl && typeof mascotEl.animate === 'function') {
      mascotEl.animate(
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(-7deg)' },
          { transform: 'rotate(6deg)' },
          { transform: 'rotate(-5deg)' },
          { transform: 'rotate(3deg)' },
          { transform: 'rotate(0deg)' },
        ],
        { duration: 760, easing: 'ease-in-out' },
      )
    }

    grumpyTimerRef.current = window.setTimeout(() => {
      setIsGrumpy(false)
      setOverrideMessage(CALM_MESSAGE)
      animateBubblePop(550)
      if (!prefersReducedMotion()) sparkle(1200)
    }, GRUMPY_MS)
  }

  const handleMascotClick = () => {
    // While grumpy the button stays focusable but ignores presses (aria-disabled).
    if (isGrumpy) return

    const now = performance.now()
    const recent = clickTimesRef.current.filter((t) => now - t < SPAM_WINDOW_MS)
    recent.push(now)
    clickTimesRef.current = recent
    if (recent.length >= SPAM_CLICKS) {
      becomeGrumpy()
      return
    }

    setOverrideMessage(null)
    setMessageIndex((index) => (index + 1) % mascotMessages.length)
    if (prefersReducedMotion()) return

    sparkle()

    const root = scope.current
    const mascotEl = root?.querySelector<HTMLElement>('[data-mascot]')

    if (mascotEl && typeof mascotEl.animate === 'function') {
      mascotEl.animate(
        [
          { transform: 'translateY(0) scaleX(1) scaleY(1)', offset: 0, easing: 'ease-out' },
          { transform: 'translateY(0) scaleX(1.14) scaleY(0.88)', offset: 0.14, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
          { transform: 'translateY(-24px) scaleX(0.92) scaleY(1.08)', offset: 0.44, easing: 'cubic-bezier(0.45, 0, 0.85, 0.5)' },
          { transform: 'translateY(0) scaleX(1.04) scaleY(0.96)', offset: 0.74, easing: 'ease-out' },
          { transform: 'translateY(-4px) scaleX(0.99) scaleY(1.01)', offset: 0.88, easing: 'ease-in-out' },
          { transform: 'translateY(0) scaleX(1) scaleY(1)', offset: 1 },
        ],
        { duration: 760 },
      )
    }

    animateBubblePop(450)
  }

  return (
    <section ref={scope} id="inicio" aria-label="Apresentação visual">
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

        <p className="-mt-8 font-script text-[44px] leading-none font-semibold text-ink min-[420px]:text-[54px] sm:text-[80px] md:text-[92px]">
          <span data-hero-logo className="inline-block px-4">
            {siteConfig.shortName}
            <span data-hero-dot className="inline-block text-primary">.</span>
          </span>
        </p>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-end gap-2.5 pr-2.5 pl-3 sm:gap-3.5 sm:pr-3 sm:pl-6">
          <p
            data-bubble
            role="status"
            className="relative mb-6 min-w-0 max-w-[240px] origin-bottom-right rounded-control bg-bubble px-3 py-1.5 text-xs leading-snug font-bold text-ink sm:mb-8 sm:max-w-[270px] sm:px-4 sm:py-2.5 sm:leading-relaxed"
          >
            {overrideMessage ?? mascotMessages[messageIndex]}
            <svg aria-hidden="true" viewBox="0 0 12 14" className="absolute right-[-9px] bottom-2.5 h-3 w-2.5 fill-bubble sm:right-[-10px] sm:h-3.5 sm:w-3">
              <path d="M0 0 C4 4 8 6 12 8 C7 9 3 11 0 14 Z" />
            </svg>
          </p>
          <div className="relative flex shrink-0 flex-col items-end">
            <span
              data-mascot-hint
              aria-hidden="true"
              className="mb-1 mr-1 rounded-full bg-panel/90 px-2.5 py-0.5 text-xs font-medium tracking-wide text-ink-soft"
            >
              {isTouch ? 'Toque em mim' : '~ Clique em mim'}
            </span>
            <button
              type="button"
              data-mascot
              onClick={handleMascotClick}
              aria-disabled={isGrumpy || undefined}
              aria-label={
                isGrumpy
                  ? 'Mascote gato bravo: aguarde alguns segundos para clicar de novo'
                  : 'Mascote gato: clique para trocar a mensagem'
              }
              className={`relative -mb-1 h-[62px] w-[100px] shrink-0 origin-bottom ${isGrumpy ? 'cursor-not-allowed' : 'cursor-pointer'} sm:-mb-1.5 sm:h-[76px] sm:w-[122px]`}
            >
              <svg
                data-mascot-body
                viewBox="18 20 120 74"
                fill="none"
                aria-hidden="true"
                className="mascot-breathe block size-full overflow-visible"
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
                <g className={isSparkling || isGrumpy ? 'opacity-0' : 'mascot-eyes-open'}>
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
                <g className={isSparkling || isGrumpy ? 'opacity-0' : 'mascot-eyes-blink'}>
                  <rect x="57.7" y="59.8" width="12" height="2.8" rx="1.4" className="fill-white" />
                  <rect x="86.3" y="59.8" width="12" height="2.8" rx="1.4" className="fill-white" />
                </g>
                {/* Cara de bravo: olhos semicerrados + marca de irritação */}
                <g className={isGrumpy ? 'opacity-100' : 'opacity-0'}>
                  <path d="M58.6 57.6L68.6 61.4V63.6C66.6 67 60.8 67 58.6 63.6V57.6Z" className="fill-white" />
                  <path d="M97.4 57.6L87.4 61.4V63.6C89.4 67 95.2 67 97.4 63.6V57.6Z" className="fill-white" />
                  <path
                    d="M111 30.5Q114 31 114.5 34M121.5 30.5Q118.5 31 118 34M111 41.5Q114 41 114.5 38M121.5 41.5Q118.5 41 118 38"
                    stroke="#e5484d"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </g>
                {/* Brilho ao clicar */}
                <g className={isSparkling ? 'opacity-100' : 'opacity-0'}>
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
