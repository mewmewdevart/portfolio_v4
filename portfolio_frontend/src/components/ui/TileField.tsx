import { useRef, useSyncExternalStore } from 'react'
import { gsap, motionQueries, useGSAP } from '../../lib/gsap'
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
  /** Minimum viewport width (px) at which this decorative field is shown; skips DOM/GSAP below it */
  minWidth?: number
  /** Starting variant offset so left, right, and footer fields show different animations */
  variantOffset?: number
  className?: string
}

function useMinWidth(minWidth?: number) {
  const query = minWidth ? `(min-width: ${minWidth}px)` : null
  return useSyncExternalStore(
    (onStoreChange) => {
      if (!query) return () => {}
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
 * Tiles reveal with a scroll-triggered stagger and loop lightweight CSS/SVG animations.
 */
export function TileField({ side, rows = 6, minWidth, variantOffset = 0, className = '' }: TileFieldProps) {
  const isVisible = useMinWidth(minWidth)
  if (!isVisible) return null

  return <TileFieldGrid side={side} rows={rows} variantOffset={variantOffset} className={className} />
}

function TileFieldGrid({ side, rows, variantOffset, className }: Required<Pick<TileFieldProps, 'side' | 'rows' | 'variantOffset' | 'className'>>) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!scope.current) return
      const tiles = gsap.utils.toArray<HTMLElement>('[data-tile]', scope.current)
      if (tiles.length === 0) return

      const mm = gsap.matchMedia()

      mm.add(motionQueries.allowMotion, () => {
        gsap.from(tiles, {
          scale: 0.6,
          autoAlpha: 0,
          duration: 0.6,
          ease: 'back.out(1.7)',
          stagger: { each: 0.03, from: side === 'left' ? 'end' : 'start' },
          scrollTrigger: { trigger: scope.current, start: 'top 90%', once: true },
        })
      })

      return () => mm.revert()
    },
    { scope },
  )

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
      <div className="grid auto-rows-[68px] grid-cols-3 gap-2.5 lg:auto-rows-[72px]">
        {tiles.map((tile) => (
          <div key={tile.key} data-tile className={tile.span === 2 ? 'col-span-2' : ''}>
            <MiniTile variant={variantOffset + tile.index} className="size-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
