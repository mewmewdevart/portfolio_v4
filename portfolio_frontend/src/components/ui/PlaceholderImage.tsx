export const PLACEHOLDER_SRC = '/images/placeholder.svg'

interface PlaceholderImageProps {
  /** Alt text. Use an empty string for decorative images. */
  label: string
  /** Real image path. Falls back to the gray placeholder while assets don't exist. */
  src?: string
  className?: string
  /** Load immediately (use only for above-the-fold images). */
  eager?: boolean
}

/**
 * Image with fixed intrinsic size (avoids layout shift), lazy loading and
 * object-cover. Pass `src` once the real asset is available.
 */
export function PlaceholderImage({ label, src = PLACEHOLDER_SRC, className = '', eager = false }: PlaceholderImageProps) {
  return (
    <img
      src={src}
      alt={label}
      width={1200}
      height={800}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`object-cover ${className}`}
    />
  )
}
