/** Builds a responsive WebP srcset for project banner assets. */
export function getProjectImageSrcSet(src: string): string | undefined {
  if (!src.startsWith('/images/projects/') || !src.endsWith('.webp')) return undefined
  const base = src.slice(0, -'.webp'.length)
  return `${base}-480w.webp 480w, ${base}-800w.webp 800w, ${src} 1200w`
}
