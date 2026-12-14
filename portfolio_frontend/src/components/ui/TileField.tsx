import { useRef, useSyncExternalStore } from 'react'
import { prefersReducedMotion, useIsomorphicLayoutEffect } from '../../lib/motion'
import { MiniTile } from './MiniTile'

type TileSpan = 1 | 2
type TileRow = readonly TileSpan[]

/** Each row sums to 3 columns so the side grids stay balanced without gaps. */
const ROW_PATTERNS: Record<'left' | 'right', readonly TileRow[]> = {
  left: [
    [2, 1],
    [1, 1, 1],
    [1, 2],
    [2, 1],
    [1, 2],
    [2, 1],
  ],
  right: [
    [2, 1],
    [1, 1, 1],
    [1, 2],
    [2, 1],
    [1, 1, 1],
    [1, 2],
  ],
}

interface TileFieldProps {
  /** Which side of the central column the field sits on (controls stagger direction and pattern) */
  side: 'left' | 'right'
  /** Number of 3-column rows to render (defaults to 6 for hero/about, 3 for footer) */
  rows?: number
  /** Minimum viewport width (px) at which this decorative field is shown; skips DOM below it */
  minWidth?: number
  /** Starting variant offset so left, right, and footer fields show different animations */
  variantOffset?: number
  /** Disable entrance and motif animations. */
  animated?: boolean
  /** Render all motif elements in dark gray instead of brand-tinted accents. */
  monochrome?: boolean
  className?: string
}

function useMinWidth(minWidth?: number) {
  const query = minWidth ? `(min-width: ${minWidth}px)` : null
  return useSyncExternalStore(
    (onStoreChange) => {
      if (!query) return () => { }
      const mq = window.matchMedia(query)
      mq.addEventListener('change', onStoreChange)
      return () => mq.removeEventListener('change', onStoreChange)
    },
    () => (query ? window.matchMedia(query).matches : true),
    () => false,
  )
}

/**
 * 3-column grid of decorative motion tiles flanking a central column.
 * Tiles stay visible by default and play a subtle scale pop when entering the viewport.
 */
export function TileField({
  side,
  rows = 6,
  minWidth,
  variantOffset = 0,
  animated = true,
  monochrome = false,
  className = '',
}: TileFieldProps) {
  const isVisible = useMinWidth(minWidth)
  if (!isVisible) return null

  return (
    <TileFieldGrid
      side={side}
      rows={rows}
      variantOffset={variantOffset}
      animated={animated}
      monochrome={monochrome}
      className={className}
    />
  )
}

function TileFieldGrid({
  side,
  rows,
  variantOffset,
  animated,
  monochrome,
  className,
}: Required<Pick<TileFieldProps, 'side' | 'rows' | 'variantOffset' | 'animated' | 'monochrome' | 'className'>>) {
  const scope = useRef<HTMLDivElement>(null)

  useIsomorphicLayoutEffect(() => {
    const root = scope.current
    if (!animated || !root || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return
    if (root.getBoundingClientRect().top < window.innerHeight) return

    const tiles = Array.from(root.querySelectorAll<HTMLElement>('[data-tile]'))
    if (tiles.length === 0) return

    const ordered = side === 'left' ? [...tiles].reverse() : tiles
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting)
        if (!entry) return
        observer.disconnect()

        if (entry.boundingClientRect.top < window.innerHeight - 64) return

        ordered.forEach((tile, index) => {
          if (typeof tile.animate === 'function') {
            tile.animate(
              [
                { transform: 'scale(0.88)', opacity: 0.6 },
                { transform: 'scale(1)', opacity: 1 },
              ],
              {
                duration: 500,
                delay: index * 22,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'backwards',
              },
            )
          }
        })
      },
      { rootMargin: '0px', threshold: 0 },
    )

    observer.observe(root)
    return () => observer.disconnect()
  }, [animated, side])

  const pattern = ROW_PATTERNS[side]
  const tiles = Array.from({ length: rows }, (_, rowIndex) => pattern[rowIndex % pattern.length])
    .flatMap((row, rowIndex) =>
      row.map((span, colIndex) => ({
        key: `${rowIndex}-${colIndex}`,
        span,
      })),
    )
    .map((tile, index) => ({ ...tile, index }))

  return (
    <div ref={scope} aria-hidden="true" className={className}>
      <div className="mt-4 grid auto-rows-[68px] grid-cols-3 gap-2.5 lg:auto-rows-[72px]">
        {tiles.map((tile) => (
          <div key={tile.key} data-tile className={tile.span === 2 ? 'col-span-2' : ''}>
            <MiniTile variant={variantOffset + tile.index} animated={animated} monochrome={monochrome} className="size-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
