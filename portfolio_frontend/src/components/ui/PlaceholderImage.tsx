import { getProjectImageSrcSet } from '../../lib/images'

const PLACEHOLDER_SRC = '/images/placeholder.svg'

interface PlaceholderImageProps {
  label: string
  src?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
  sizes?: string
  className?: string
}

/** Image with fixed intrinsic dimensions, lazy loading by default, and responsive WebP srcset. */
export function PlaceholderImage({
  label,
  src = PLACEHOLDER_SRC,
  loading = 'lazy',
  fetchPriority = 'auto',
  sizes = '(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) calc(50vw - 2.5rem), 460px',
  className = '',
}: PlaceholderImageProps) {
  const srcSet = getProjectImageSrcSet(src)

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={label}
      width={1200}
      height={630}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      className={`object-cover ${className}`}
    />
  )
}
