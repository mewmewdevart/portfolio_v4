import type { ReactNode } from 'react'
import { ExternalIcon } from './ExternalLink'
import { PlaceholderImage } from './PlaceholderImage'

interface ShowcaseCardProps {
  title: string
  url: string
  imageLabel?: string
  image?: string
  /** Small text line(s) under the title */
  meta: ReactNode
}

/**
 * Full-bleed image card with the title over a dark bottom gradient.
 * Used by all showcase grid sections (Design, Web Site, OSS, Blog).
 */
export function ShowcaseCard({ title, url, imageLabel = title, image, meta }: ShowcaseCardProps) {
  return (
    <article className="group relative aspect-[443/233] overflow-hidden rounded-2xl bg-placeholder">
      <PlaceholderImage src={image} label={imageLabel} className="size-full transition-transform duration-700 ease-out group-hover:scale-105" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-3.5 text-white sm:p-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold">
            {/* Stretched link: the whole card is clickable with a single tab stop */}
            <a href={url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:content-['']">
              {title}
              <span className="sr-only"> (abre em uma nova aba)</span>
            </a>
          </h3>
          <div className="mt-1 truncate text-[10px] opacity-90">{meta}</div>
        </div>
        <ExternalIcon className="size-4 shrink-0" />
      </div>
    </article>
  )
}
