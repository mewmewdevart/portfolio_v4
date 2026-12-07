const PLACEHOLDER_SRC = '/images/placeholder.svg'

interface PlaceholderImageProps {
  label: string
  src?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
  className?: string
}

/** Lazy-loaded image with fixed intrinsic dimensions to prevent layout shift. */
export function PlaceholderImage({ label, src = PLACEHOLDER_SRC, loading = 'lazy', fetchPriority = 'auto', className = '' }: PlaceholderImageProps) {
  return (
    <img
      src={src}
      alt={label}
      width={1200}
      height={800}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      className={`object-cover ${className}`}
    />
  )
}
