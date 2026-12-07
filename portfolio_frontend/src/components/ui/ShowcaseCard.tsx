import type { ReactNode } from 'react'
import { ExternalIcon, ExternalLink } from './ExternalLink'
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
    <article className="group relative aspect-[443/233] overflow-hidden rounded-tile bg-placeholder">
      <PlaceholderImage src={image} label={imageLabel} className="size-full transition-transform duration-500 ease-out group-hover:scale-105" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-white">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-sm leading-snug font-bold">
            {/* Stretched link: the whole card is clickable with a single tab stop */}
            <ExternalLink href={url} className="after:absolute after:inset-0 after:content-['']">
              {title}
            </ExternalLink>
          </h3>
          <div className="mt-1 truncate text-[11px] opacity-90">{meta}</div>
        </div>
        <ExternalIcon className="size-4 shrink-0" />
      </div>
    </article>
  )
}
