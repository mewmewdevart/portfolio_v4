import { useRef } from 'react'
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
  /** Optional list of image paths mapped across tiles */
  images?: readonly string[]
  className?: string
}

/**
 * 3-column grid of decorative placeholder tiles flanking a central column.
 * Tiles reveal with a subtle scroll-triggered stagger, using static placeholder images.
 */
export function TileField({ side, rows = 6, images, className = '' }: TileFieldProps) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(motionQueries.allowMotion, () => {
        gsap.from('[data-tile]', {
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
      <div className="grid auto-rows-[72px] grid-cols-3 gap-2.5 min-[1400px]:auto-rows-[94px] min-[1400px]:gap-3.5 2xl:auto-rows-[100px]">
        {tiles.map((tile) => (
          <div key={tile.key} data-tile className={tile.span === 2 ? 'col-span-2' : ''}>
            <MiniTile src={images ? images[tile.index % images.length] : undefined} className="size-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
