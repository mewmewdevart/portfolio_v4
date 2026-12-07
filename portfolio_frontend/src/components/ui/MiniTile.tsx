import { PlaceholderImage } from './PlaceholderImage'

interface MiniTileProps {
  /** Image path for the decorative tile. Omit to use the shared placeholder image. */
  src?: string
  /** Accessible alt text. Empty by default because decorative TileFields are aria-hidden. */
  label?: string
  className?: string
}

/**
 * Small decorative placeholder tile used by TileField (hero sides and footer).
 * Shares the same PlaceholderImage component used in showcase cards.
 */
export function MiniTile({ src, label = '', className = '' }: MiniTileProps) {
  return (
    <div className={`overflow-hidden rounded-tile bg-placeholder ${className}`}>
      <PlaceholderImage src={src} label={label} className="size-full" />
    </div>
  )
}
